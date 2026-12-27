/**
 * 同步 Modrinth 项目快照到 src/data/projects/modrinth.ts。
 * 图标已经转换为本地 WebP，本脚本只更新数字与版本元数据。
 *
 * 运行：node --dns-result-order=ipv4first scripts/sync-modrinth.mjs
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const SITE = path.resolve(import.meta.dirname, '..');
const headers = { 'User-Agent': 'whwdzg-site/3.2 (+https://whwdzg.github.io)' };
const LOCAL = {
  'better-crafting-recipes': { localSlug: 'better-crafting-recipes', path: '/projects/better-crafting-recipes/' },
  'better-enchantment': { localSlug: 'better-enchantments', path: '/projects/better-enchantments/' },
  'better-mob-drop': { localSlug: 'better-mob-drop', path: '/projects/better-mob-drop/' },
  'only-survival-mode': { localSlug: 'only-survival-mode', path: '/projects/only-survival-mode/' },
  glowing_players: { localSlug: 'glowing-players', path: '/projects/glowing-players/' },
  magical_dye: { localSlug: 'magical-dye', path: '/projects/magical-dye/' },
};

function groupVersions(versions) {
  const groups = new Map();
  for (const entry of versions) {
    const version = String(entry.version_number ?? '').replace(/\+mod$/, '');
    if (!version) continue;
    let group = groups.get(version);
    if (!group) {
      group = {
        version,
        name: String(entry.name ?? version),
        datePublished: String(entry.date_published ?? ''),
        versionType: String(entry.version_type ?? ''),
        gameVersions: [],
        loaders: [],
        changelog: '',
        downloads: 0,
        files: [],
      };
      groups.set(version, group);
    }
    group.name = group.name || String(entry.name ?? version);
    if (String(entry.date_published ?? '') > group.datePublished) group.datePublished = String(entry.date_published);
    group.versionType = String(entry.version_type ?? group.versionType);
    for (const gameVersion of entry.game_versions ?? []) {
      if (!group.gameVersions.includes(gameVersion)) group.gameVersions.push(gameVersion);
    }
    for (const loader of entry.loaders ?? []) {
      if (!group.loaders.includes(loader)) group.loaders.push(loader);
    }
    if (!group.changelog && entry.changelog?.trim()) group.changelog = String(entry.changelog).trim();
    group.downloads += Number(entry.downloads ?? 0);
    for (const file of entry.files ?? []) {
      group.files.push({
        versionId: String(entry.id ?? ''),
        filename: String(file.filename ?? ''),
        url: String(file.url ?? ''),
        size: Number(file.size ?? 0),
        primary: Boolean(file.primary),
        sha1: String(file.hashes?.sha1 ?? ''),
        sha512: String(file.hashes?.sha512 ?? ''),
        loaders: entry.loaders ?? [],
        versionNumber: String(entry.version_number ?? ''),
      });
    }
  }
  return [...groups.values()].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

const projects = [];
for (const [slug, local] of Object.entries(LOCAL)) {
  const [projectResponse, versionsResponse] = await Promise.all([
    fetch(`https://api.modrinth.com/v2/project/${slug}`, { headers }),
    fetch(`https://api.modrinth.com/v2/project/${slug}/version`, { headers }),
  ]);
  if (!projectResponse.ok) throw new Error(`${slug}: project ${projectResponse.status}`);
  if (!versionsResponse.ok) throw new Error(`${slug}: versions ${versionsResponse.status}`);
  const project = await projectResponse.json();
  const versions = await versionsResponse.json();
  const latest = versions[0] ?? {};
  const versionParts = String(latest.version_number ?? '').replace(/^v/, '').replace(/\+mod$/, '').split('.');
  const contentVersion = versionParts.slice(0, 3).join('.');
  const variant = versionParts.slice(3).join('.');
  const family = versions.filter((entry) => {
    const parts = String(entry.version_number ?? '').replace(/^v/, '').replace(/\+mod$/, '').split('.');
    return parts.slice(0, 3).join('.') === contentVersion;
  });
  const supportedGameVersions = [...new Set(family.flatMap((entry) => entry.game_versions ?? []))];
  const allProjectVersions = project.game_versions ?? [];
  const supportsAll = allProjectVersions.length > 0 && allProjectVersions.every((version) => supportedGameVersions.includes(version));
  const variants = [...new Map(family.map((entry) => {
    const parts = String(entry.version_number ?? '').replace(/^v/, '').replace(/\+mod$/, '').split('.');
    return [parts.slice(3).join('.'), {
      version: String(entry.version_number ?? '').replace(/\+mod$/, ''),
      variant: parts.slice(3).join('.'),
      gameVersions: entry.game_versions ?? [],
      date: entry.date_published ?? '',
    }];
  })).values()].sort((a, b) => Number(b.variant || 0) - Number(a.variant || 0));
  projects.push({
    slug,
    localSlug: local.localSlug,
    path: local.path,
    icon: `/media/projects/${local.localSlug}.webp`,
    title: project.title,
    description: project.description,
    downloads: project.downloads ?? 0,
    followers: project.followers ?? 0,
    latestVersion: String(latest.version_number ?? '').replace(/\+mod$/, ''),
    latestVersionName: String(latest.name ?? ''),
    latestVersionDate: latest.date_published ?? '',
    contentVersion,
    variant,
    supportedGameVersions,
    supportsAll,
    variants,
    versions: groupVersions(versions),
    gameVersions: project.game_versions ?? [],
    loaders: project.loaders ?? [],
    categories: project.categories ?? [],
    updated: project.updated ?? '',
    published: project.published ?? '',
    license: project.license?.id ?? '',
    sourceUrl: project.source_url ?? '',
    issuesUrl: project.issues_url ?? '',
    modrinthUrl: `https://modrinth.com/datapack/${project.slug}`,
  });
}

const totals = projects.reduce(
  (sum, project) => ({
    downloads: sum.downloads + project.downloads,
    followers: sum.followers + project.followers,
  }),
  { downloads: 0, followers: 0 },
);

const content = `/* 由 scripts/sync-modrinth.mjs 生成，请勿手动编辑。 */
export interface ModrinthVersionFile {
  versionId: string;
  filename: string;
  url: string;
  size: number;
  primary: boolean;
  sha1: string;
  sha512: string;
  loaders: string[];
  versionNumber: string;
}

export interface ModrinthVersionGroup {
  version: string;
  name: string;
  datePublished: string;
  versionType: string;
  gameVersions: string[];
  loaders: string[];
  changelog: string;
  downloads: number;
  files: ModrinthVersionFile[];
}

export interface ModrinthProjectSnapshot {
  slug: string;
  localSlug: string;
  path: string;
  icon: string;
  title: string;
  description: string;
  downloads: number;
  followers: number;
  latestVersion: string;
  latestVersionName: string;
  latestVersionDate: string;
  contentVersion: string;
  variant: string;
  supportedGameVersions: string[];
  supportsAll: boolean;
  variants: Array<{ version: string; variant: string; gameVersions: string[]; date: string }>;
  versions: ModrinthVersionGroup[];
  gameVersions: string[];
  loaders: string[];
  categories: string[];
  updated: string;
  published: string;
  license: string;
  sourceUrl: string;
  issuesUrl: string;
  modrinthUrl: string;
}

export const MODRINTH_SYNCED_AT = ${JSON.stringify(new Date().toISOString())};

export const MODRINTH_TOTALS = ${JSON.stringify(totals, null, 2)} as const;

export const MODRINTH_PROJECTS: ModrinthProjectSnapshot[] = ${JSON.stringify(projects, null, 2)};

export function modrinthProject(slug: string): ModrinthProjectSnapshot | undefined {
  return MODRINTH_PROJECTS.find((project) => project.slug === slug || project.localSlug === slug);
}
`;

writeFileSync(path.join(SITE, 'src/data/projects/modrinth.ts'), content, 'utf8');
execFileSync(process.execPath, ['--dns-result-order=ipv4first', path.join(SITE, 'scripts/sync-project-sources.mjs')], { cwd: SITE, stdio: 'inherit' });
execFileSync(process.execPath, [path.join(SITE, 'scripts/build-modrinth-history.mjs')], { cwd: SITE, stdio: 'inherit' });
console.log(`[modrinth] ${projects.length} projects, ${totals.downloads} downloads`);
