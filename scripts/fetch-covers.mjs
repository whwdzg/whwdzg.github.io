/**
 * 抓取 B 站封面与元数据 / Refresh Bilibili covers and metadata.
 *
 * 手动运行：npm run fetch:covers
 *
 * 说明：
 * - 只抓取还没有成功元数据的新条目；已有视频的播放量 / 三连 / 评论由
 *   sync-bilibili-comments.mjs 每次轮换更新 50 条；
 * - 只抓取仍然公开的视频；已私密 / 已失效会返回 62002 / 62012，脚本会保留旧封面；
 * - 封面直接请求 `@640w_360h.webp`，B 站 CDN 返回 WebP，无需本地转码；
 * - 抓取完成后自动运行 build-videos-data.mjs，重新生成 src/data/videos.ts。
 *
 * 这是一个开发期脚本，不参与 CI 构建；构建只使用已经落盘的本地资源。
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createBilibiliClient } from './lib/bilibili-request.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const SOURCE = path.join(ROOT, 'scripts/bilibili-source.json');
const CACHE = path.join(ROOT, 'scripts/bilibili-cache.json');
const COVER_DIR = path.join(ROOT, 'public/media/bilibili');
const BUILDER = path.join(ROOT, 'scripts/build-videos-data.mjs');

const client = createBilibiliClient({ referer: 'https://www.bilibili.com/' });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// 合集使用人工挑选的合集封面；id 3 的旧链接与视频不符，保留本地封面。
const KEEP_LOCAL_COVER = new Set([1, 3, 5]);
const source = JSON.parse(readFileSync(SOURCE, 'utf8'));
const cache = JSON.parse(readFileSync(CACHE, 'utf8'));

mkdirSync(COVER_DIR, { recursive: true });

function bvidOf(url = '') {
  const match = url.match(/\/video\/(BV[0-9A-Za-z]+)/);
  return match ? match[1] : '';
}

async function fetchOne(video) {
  const bvid = bvidOf(video.href || '');
  if (!bvid) return { id: video.id, skipped: 'no-bvid' };
  try {
    const detail = await client.json(
      'https://api.bilibili.com/x/web-interface/view?bvid=' + bvid,
      { referer: video.href || 'https://www.bilibili.com/' },
    );
    const staff = (detail.staff ?? []).map((member) => ({
      mid: Number(member.mid ?? 0),
      name: String(member.name ?? ''),
      role: String(member.title ?? '').trim() || '合作者',
      avatar: String(member.face ?? '').replace(/^http:/, 'https:'),
    })).filter((member) => member.mid && member.name);
    if (staff.length && detail.owner?.mid && !staff.some((member) => member.mid === Number(detail.owner.mid))) {
      staff.unshift({
        mid: Number(detail.owner.mid),
        name: String(detail.owner.name ?? ''),
        role: 'UP主',
        avatar: String(detail.owner.face ?? '').replace(/^http:/, 'https:'),
      });
    }
    const meta = {
      code: 0,
      bvid,
      file: cache[bvid]?.file ?? bvid + '.webp',
      title: detail.title,
      pubdate: detail.pubdate,
      duration: detail.duration,
      aid: detail.aid,
      view: detail.stat?.view,
      danmaku: detail.stat?.danmaku,
      stat: detail.stat ?? null,
      owner: detail.owner?.name,
      staff,
      pic: String(detail.pic).replace(/^http:/, 'https:') + '@640w_360h.webp',
    };

    const localFile = path.join(COVER_DIR, 'v' + String(video.id).padStart(2, '0') + '.webp');
    const hasLocalCover = existsSync(localFile) && statSync(localFile).size > 0;
    if (!KEEP_LOCAL_COVER.has(video.id) && !hasLocalCover) {
      const image = await client.fetchRaw(meta.pic, { referer: video.href || 'https://www.bilibili.com/' });
      const buffer = Buffer.from(await image.arrayBuffer());
      if (!buffer.length) throw new Error('empty cover');
      writeFileSync(localFile, buffer);
      meta.local = 'v' + String(video.id).padStart(2, '0') + '.webp';
    } else if (hasLocalCover) {
      meta.local = cache[bvid]?.local ?? 'v' + String(video.id).padStart(2, '0') + '.webp';
    }

    cache[bvid] = meta;
    return { id: video.id, bvid, title: detail.title, saved: meta.local ?? 'kept-local' };
  } catch (error) {
    cache[bvid] = { ...(cache[bvid] ?? {}), lastError: { message: error.message, at: new Date().toISOString() } };
    const unavailable = /^Bilibili (62002|62012)/.test(error.message);
    return unavailable
      ? { id: video.id, bvid, skipped: 'unavailable', status: error.message.match(/\d+/)?.[0] }
      : { id: video.id, bvid, error: error.message };
  }
}

// New uploads (or entries that have never had a successful snapshot) are
// fetched immediately. Existing videos are refreshed in a rotating 50-video
// batch by sync-bilibili-comments.mjs so every sync stays bounded.
const queue = source.filter((video) => {
  const bvid = bvidOf(video.href || '');
  if (!bvid) return false;
  const meta = cache[bvid];
  return !meta || meta.code !== 0 || !meta.stat;
});
const queueTotal = queue.length;
let done = 0;
const results = [];

async function worker() {
  while (queue.length) {
    const video = queue.shift();
    const result = await fetchOne(video);
    done += 1;
    results.push(result);
    console.log(`[${done}/${queueTotal}]`, JSON.stringify(result));
    await sleep(420);
  }
}

await Promise.all([worker(), worker()]);
writeFileSync(CACHE, `${JSON.stringify(cache, null, 2)}\n`, 'utf8');
console.log('[covers] 写入 scripts/bilibili-cache.json');

// 重新生成前端数据（封面路径、时长、播放量、缺失日期）。
execFileSync(process.execPath, [BUILDER], { cwd: ROOT, stdio: 'inherit' });
console.log('[covers] 完成');
