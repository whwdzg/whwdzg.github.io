/**
 * 同步 B 站视频合集 / Sync Bilibili UGC season episodes.
 *
 * 手动运行：node --dns-result-order=ipv4first scripts/sync-bilibili-seasons.mjs
 *
 * B 站 API 没有开放 CORS，静态站不能直接在浏览器请求；这个脚本在构建前
 * 通过公开 view 接口读取合集与全部成员视频，把封面下载到本地并生成
 * src/data/bilibili-collections.ts。运行时读取的是同一份在线 API 快照。
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createBilibiliClient } from './lib/bilibili-request.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const SOURCE = path.join(ROOT, 'scripts/bilibili-source.json');
const COVER_ROOT = path.join(ROOT, 'public/media/bilibili/collections');
const OUTPUT = path.join(ROOT, 'src/data/bilibili-collections.ts');

const client = createBilibiliClient({ referer: 'https://www.bilibili.com/' });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const source = JSON.parse(readFileSync(SOURCE, 'utf8'));
const collectionEntries = source.filter((video) => video.badge === 'collection' && video.href);

function bvidOf(url = '') {
  return url.match(/\/video\/(BV[0-9A-Za-z]+)/)?.[1] ?? '';
}

function isoDate(timestamp) {
  if (!timestamp) return null;
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(timestamp * 1000));
}

async function fetchJson(url) {
  return await client.json(url, { retries: 5 });
}

async function downloadCover(url, file) {
  if (!url) return null;
  if (existsSync(file) && statSync(file).size > 0) return true;
  mkdirSync(path.dirname(file), { recursive: true });
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      const response = await client.fetchRaw(url, { retries: 4 });
      const buffer = Buffer.from(await response.arrayBuffer());
      if (!buffer.length) throw new Error('空封面');
      writeFileSync(file, buffer);
      return true;
    } catch (error) {
      if (attempt === 3) {
        console.warn(`  ! 封面失败 ${url}: ${error.message}`);
        return false;
      }
      await sleep(600 * (attempt + 1));
    }
  }
  return null;
}

async function main() {
  const collections = [];
  for (const entry of collectionEntries) {
    const videoBvid = bvidOf(entry.href);
    const data = await fetchJson(`https://api.bilibili.com/x/web-interface/view?bvid=${videoBvid}`);
    const season = data.ugc_season;
    if (!season) {
      console.warn(`! ${videoBvid} 没有 ugc_season，跳过`);
      continue;
    }

    const seasonDir = path.join(COVER_ROOT, String(season.id));
    const sections = [];
    let total = 0;
    for (const section of season.sections ?? []) {
      const episodes = [];
      for (const ep of section.episodes ?? []) {
        const episodeBvid = ep.bvid;
        const arc = ep.arc ?? {};
        const coverUrl = arc.pic ? `${String(arc.pic).replace(/^http:/, 'https:')}@640w_360h.webp` : '';
        const file = path.join(seasonDir, `${episodeBvid}.webp`);
        const localPath = `/media/bilibili/collections/${season.id}/${episodeBvid}.webp`;
        const ok = await downloadCover(coverUrl, file);
        episodes.push({
          bvid: episodeBvid,
          title: ep.title || arc.title || '未命名视频',
          cover: ok === false ? null : localPath,
          coverAlt: ep.title || arc.title || episodeBvid,
          date: isoDate(arc.pubdate),
          durationSeconds: Number(arc.duration ?? ep.page?.duration ?? 0) || null,
          views: Number(arc.stat?.view ?? 0) || null,
          section: section.title || '合集',
          url: `https://www.bilibili.com/video/${episodeBvid}/`,
        });
        total += 1;
      }
      sections.push({ title: section.title || '合集', episodes });
    }

    const localCollectionCover = '/media/bilibili/v' + String(entry.id).padStart(2, '0') + '.webp';
    const cover = existsSync(path.join(ROOT, 'public', localCollectionCover.slice(1))) ? localCollectionCover : null;
    const displayTitle = String(season.title || entry.title)
      .replace(/^Minecraft官方/, 'Minecraft 官方')
      .replace(/^Hypixel官方/, 'Hypixel 官方');
    collections.push({
      id: entry.id,
      seasonId: season.id,
      videoBvid,
      title: displayTitle,
      description: entry.desc || '',
      cover,
      coverAlt: displayTitle,
      count: total,
      fetchedAt: new Date().toISOString(),
      sections,
    });
    console.log(`✓ ${season.title} (${season.id}) · ${total} 条 · ${sections.length} 个分区`);
  }

  // B 站合集有时会延迟收录刚发布的直播回放；按标题把 live 条目补进对应日常合集。
  // 已存在于 B 站合集里的 BVID 不会重复添加，后续 B 站正式收录后自然去重。
  const sourceEntries = JSON.parse(readFileSync(SOURCE, 'utf8'));
  const cache = JSON.parse(readFileSync(path.join(ROOT, 'scripts/bilibili-cache.json'), 'utf8'));
  const collectionBvids = new Set(
    collections.flatMap((collection) => collection.sections.flatMap((section) => section.episodes.map((episode) => episode.bvid))),
  );
  for (const entry of sourceEntries) {
    if (entry.badge !== 'live') continue;
    const bvid = String(entry.href ?? '').match(/\/video\/(BV[0-9A-Za-z]+)/)?.[1];
    if (!bvid || collectionBvids.has(bvid)) continue;
    const title = String(entry.title ?? '');
    const targetId = /来福|Bingo/i.test(title) ? 255 : /Hypixel/i.test(title) ? 256 : null;
    const collection = targetId ? collections.find((item) => item.id === targetId) : null;
    if (!collection) continue;
    let section = collection.sections.find((item) => item.title === '直播回放补录');
    if (!section) {
      section = { title: '直播回放补录', episodes: [] };
      collection.sections.push(section);
    }
    const localCover = `/media/bilibili/v${String(entry.id).padStart(2, '0')}.webp`;
    const sourceCover = path.join(ROOT, 'public', localCover.slice(1));
    const collectionCover = `/media/bilibili/collections/${collection.seasonId}/${bvid}.webp`;
    const collectionCoverPath = path.join(ROOT, 'public', collectionCover.slice(1));
    if (existsSync(sourceCover) && !existsSync(collectionCoverPath)) {
      mkdirSync(path.dirname(collectionCoverPath), { recursive: true });
      copyFileSync(sourceCover, collectionCoverPath);
    }
    section.episodes.push({
      bvid,
      title,
      cover: existsSync(collectionCoverPath) ? collectionCover : null,
      coverAlt: title,
      date: entry.date || null,
      durationSeconds: Number(cache[bvid]?.duration ?? 0) || null,
      views: Number(cache[bvid]?.view ?? 0) || null,
      section: section.title,
      url: `https://www.bilibili.com/video/${bvid}/`,
    });
    collection.count += 1;
    collectionBvids.add(bvid);
    console.log(`  + 直播回放补录 ${collection.title}: ${bvid} ${title}`);
  }

  // 新的 Minecraft / Hypixel 官方短视频有时会先出现在空间投稿，但 B 站合集
  // 还没更新。按标题补进对应官方合集，避免新视频在合集里缺失；等 B 站正式
  // 收录后，上面的 collectionBvids 会自然去重。
  for (const entry of sourceEntries) {
    if (entry.badge === 'live' || entry.badge === 'collection') continue;
    const bvid = String(entry.href ?? '').match(/\/video\/(BV[0-9A-Za-z]+)/)?.[1];
    if (!bvid || collectionBvids.has(bvid)) continue;
    const title = String(entry.title ?? '');
    const targetId = /Minecraft\s*官方短视频/i.test(title) ? 1 : /Hypixel\s*官方短视频/i.test(title) ? 5 : null;
    const collection = targetId ? collections.find((item) => item.id === targetId) : null;
    if (!collection) continue;
    const sectionTitle = '官方短视频补录';
    let section = collection.sections.find((item) => item.title === sectionTitle);
    if (!section) {
      section = { title: sectionTitle, episodes: [] };
      collection.sections.push(section);
    }
    const localCover = `/media/bilibili/v${String(entry.id).padStart(2, '0')}.webp`;
    const sourceCover = path.join(ROOT, 'public', localCover.slice(1));
    const collectionCover = `/media/bilibili/collections/${collection.seasonId}/${bvid}.webp`;
    const collectionCoverPath = path.join(ROOT, 'public', collectionCover.slice(1));
    if (existsSync(sourceCover) && !existsSync(collectionCoverPath)) {
      mkdirSync(path.dirname(collectionCoverPath), { recursive: true });
      copyFileSync(sourceCover, collectionCoverPath);
    }
    section.episodes.push({
      bvid,
      title,
      cover: existsSync(collectionCoverPath) ? collectionCover : null,
      coverAlt: title,
      date: entry.date || null,
      durationSeconds: Number(cache[bvid]?.duration ?? 0) || null,
      views: Number(cache[bvid]?.view ?? 0) || null,
      section: sectionTitle,
      url: `https://www.bilibili.com/video/${bvid}/`,
    });
    collection.count += 1;
    collectionBvids.add(bvid);
    console.log(`  + 官方短视频补录 ${collection.title}: ${bvid} ${title}`);
  }

  // 内容未变化时保留旧的 fetchedAt，避免定时任务每周产生无意义提交。
  if (existsSync(OUTPUT)) {
    try {
      const old = readFileSync(OUTPUT, 'utf8');
      const oldJson = old.match(/BILIBILI_COLLECTIONS: BilibiliCollection\[\] = (\[[\s\S]*?\]);/)?.[1];
      if (oldJson) {
        const oldCollections = JSON.parse(oldJson);
        const fingerprint = (items) => JSON.stringify(items.map(({ fetchedAt, ...rest }) => rest));
        if (fingerprint(oldCollections) === fingerprint(collections)) {
          for (const collection of collections) {
            const previous = oldCollections.find((item) => item.id === collection.id);
            if (previous?.fetchedAt) collection.fetchedAt = previous.fetchedAt;
          }
        }
      }
    } catch {
      // 旧文件不可解析时直接写入新快照。
    }
  }

  const output = `/**
 * B 站视频合集数据 / Bilibili UGC season snapshot.
 *
 * 由 scripts/sync-bilibili-seasons.mjs 通过 B 站公开 view 接口生成。
 * 封面已下载到 public/media/bilibili/collections/<seasonId>/。
 * 重新生成：node --dns-result-order=ipv4first scripts/sync-bilibili-seasons.mjs
 */
export interface BilibiliCollectionEpisode {
  bvid: string;
  title: string;
  cover: string | null;
  coverAlt: string;
  date: string | null;
  durationSeconds: number | null;
  views: number | null;
  section: string;
  url: string;
}

export interface BilibiliCollectionSection {
  title: string;
  episodes: BilibiliCollectionEpisode[];
}

export interface BilibiliCollection {
  id: number;
  seasonId: number;
  videoBvid: string;
  title: string;
  description: string;
  cover: string | null;
  coverAlt: string;
  count: number;
  fetchedAt: string;
  sections: BilibiliCollectionSection[];
}

export const BILIBILI_COLLECTIONS: BilibiliCollection[] = ${JSON.stringify(collections, null, 2)};

export function collectionForBvid(bvid: string): BilibiliCollection | undefined {
  return BILIBILI_COLLECTIONS.find((collection) => collection.videoBvid === bvid);
}
`;
  writeFileSync(OUTPUT, output);
  console.log(`写入 ${path.relative(ROOT, OUTPUT)}`);
  // Collection cards live in videos.ts; rebuild them so counts/ranges match the
  // newly synced UGC season snapshot (also when run from the weekly workflow).
  execFileSync(process.execPath, [path.join(ROOT, 'scripts/build-videos-data.mjs')], { cwd: ROOT, stdio: 'inherit' });
}

await main();
