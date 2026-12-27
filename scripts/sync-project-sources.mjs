/**
 * 检测 Modrinth 最新数据包版本，并同步解析用源数据包。
 *
 * 当 modrinth.ts 中最新版本与 manifest 记录不一致时，下载对应数据包 zip，
 * 只解出 data/ 与 pack.mcmeta 到 scripts/project-sources/<localSlug>/，
 * 然后重新生成配方、附魔、掉落物等解析结果。CI 没有本地源码仓库与
 * Minecraft 客户端资源时，也能仅依赖已提交的源数据包重建项目数据。
 *
 * 运行：node --dns-result-order=ipv4first scripts/sync-project-sources.mjs
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';

const ROOT = path.resolve(import.meta.dirname, '..');
const SNAPSHOT = path.join(ROOT, 'src', 'data', 'projects', 'modrinth.ts');
const SOURCE_ROOT = path.join(ROOT, 'scripts', 'project-sources');
const MANIFEST = path.join(ROOT, 'scripts', 'modrinth-pack-manifest.json');
const FORCE = process.argv.includes('--force');
const HEADERS = { 'User-Agent': 'whwdzg-site/3.2 (+https://whwdzg.github.io)' };

const PROJECTS = [
  { localSlug: 'better-crafting-recipes', projectSlug: 'better-crafting-recipes' },
  { localSlug: 'better-enchantments', projectSlug: 'better-enchantment' },
  { localSlug: 'better-mob-drop', projectSlug: 'better-mob-drop' },
  { localSlug: 'magical-dye', projectSlug: 'magical_dye' },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function readJson(file, fallback) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function loadSnapshots() {
  try {
    const text = readFileSync(SNAPSHOT, 'utf8');
    const match = text.match(/MODRINTH_PROJECTS: ModrinthProjectSnapshot\[\] = (\[[\s\S]*?\]);/);
    return match ? JSON.parse(match[1]) : [];
  } catch {
    return [];
  }
}

function datapackVersion(snapshot) {
  for (const version of snapshot?.versions ?? []) {
    const files = (version.files ?? []).filter((file) =>
      file.url
      && Array.isArray(file.loaders)
      && file.loaders.includes('datapack')
      && /\.zip$/i.test(file.filename ?? '')
      && !/i18n/i.test(file.filename ?? ''));
    if (files.length) {
      return { version, file: files.find((file) => file.primary) ?? files[0] };
    }
  }
  return null;
}

function sha512(buffer) {
  return createHash('sha512').update(buffer).digest('hex');
}

async function downloadPack(file) {
  let lastError;
  const cachedFile = path.join(ROOT, '.tmp', 'pack-cache', path.basename(file.filename ?? ''));
  if (existsSync(cachedFile)) {
    const cached = readFileSync(cachedFile);
    const cacheMatches = (!file.size || cached.length === file.size) && (!file.sha512 || sha512(cached) === file.sha512);
    if (cacheMatches) {
      console.log(`[pack-sources] using local cache ${path.basename(cachedFile)}`);
      return cached;
    }
  }
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(file.url, {
        headers: HEADERS,
        signal: AbortSignal.timeout(90_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const buffer = Buffer.from(await response.arrayBuffer());
      if (!buffer.length) throw new Error('empty archive');
      if (file.size && buffer.length !== file.size) {
        throw new Error(`size mismatch: expected ${file.size}, got ${buffer.length}`);
      }
      if (file.sha512 && sha512(buffer) !== file.sha512) throw new Error('sha512 mismatch');
      return buffer;
    } catch (error) {
      lastError = error;
      if (attempt < 2) await sleep(1_200 * (attempt + 1));
    }
  }
  throw lastError;
}

async function extractPack(buffer, localSlug) {
  const zip = await JSZip.loadAsync(buffer);
  const targetDir = path.join(SOURCE_ROOT, localSlug);
  const tempDir = `${targetDir}.next`;
  mkdirSync(SOURCE_ROOT, { recursive: true });
  rmSync(tempDir, { recursive: true, force: true });
  let extracted = 0;
  try {
    for (const [entryName, entry] of Object.entries(zip.files)) {
      if (entry.dir) continue;
      const normalized = entryName.replace(/\\/g, '/').replace(/^\.\//, '');
      if (normalized !== 'pack.mcmeta' && !normalized.startsWith('data/')) continue;
      if (normalized.split('/').some((segment) => !segment || segment === '..')) throw new Error(`unsafe archive path: ${entryName}`);
      const destination = path.resolve(tempDir, normalized);
      if (!destination.startsWith(path.resolve(tempDir) + path.sep)) throw new Error(`unsafe archive path: ${entryName}`);
      mkdirSync(path.dirname(destination), { recursive: true });
      writeFileSync(destination, await entry.async('nodebuffer'));
      extracted += 1;
    }
    if (!extracted || !existsSync(path.join(tempDir, 'data'))) throw new Error('archive has no data directory');
    rmSync(targetDir, { recursive: true, force: true });
    renameSync(tempDir, targetDir);
  } catch (error) {
    rmSync(tempDir, { recursive: true, force: true });
    throw error;
  }
}

const snapshots = loadSnapshots();
const manifest = readJson(MANIFEST, { updatedAt: '', projects: {} });
if (!manifest.projects || typeof manifest.projects !== 'object') manifest.projects = {};
const changed = [];

for (const project of PROJECTS) {
  const snapshot = snapshots.find((entry) => entry.localSlug === project.localSlug || entry.slug === project.projectSlug);
  if (!snapshot) {
    console.warn(`[pack-sources] ${project.localSlug}: Modrinth snapshot missing`);
    continue;
  }
  const latest = datapackVersion(snapshot);
  if (!latest) {
    console.warn(`[pack-sources] ${project.localSlug}: latest version has no datapack zip, keep current source`);
    continue;
  }
  const previous = manifest.projects[project.localSlug];
  const targetDir = path.join(SOURCE_ROOT, project.localSlug);
  const upToDate = !FORCE
    && previous?.version === latest.version.version
    && previous?.sha512 === latest.file.sha512
    && existsSync(path.join(targetDir, 'data'));
  if (upToDate) {
    console.log(`[pack-sources] ${project.localSlug}: ${latest.version.version} unchanged`);
    continue;
  }

  console.log(`[pack-sources] ${project.localSlug}: ${previous?.version ?? 'none'} -> ${latest.version.version} (${latest.file.filename})`);
  const buffer = await downloadPack(latest.file);
  await extractPack(buffer, project.localSlug);
  manifest.projects[project.localSlug] = {
    projectSlug: project.projectSlug,
    localSlug: project.localSlug,
    version: latest.version.version,
    versionId: latest.file.versionId ?? '',
    filename: latest.file.filename,
    url: latest.file.url,
    size: latest.file.size,
    sha1: latest.file.sha1 ?? '',
    sha512: latest.file.sha512 ?? '',
    sourceDirectory: `scripts/project-sources/${project.localSlug}`,
    syncedAt: new Date().toISOString(),
  };
  changed.push(project.localSlug);
}

if (changed.length) {
  execFileSync(process.execPath, [path.join(ROOT, 'scripts/build-project-data.mjs')], { cwd: ROOT, stdio: 'inherit' });
  manifest.updatedAt = new Date().toISOString();
  writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(`[pack-sources] updated ${changed.length} project source${changed.length === 1 ? '' : 's'}: ${changed.join(', ')}`);
} else {
  console.log('[pack-sources] all project sources are up to date');
}
