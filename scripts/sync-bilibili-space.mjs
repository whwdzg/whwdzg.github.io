/**
 * 同步 B 站空间当前公开视频到 scripts/bilibili-source.json。
 *
 * 空间投稿页的 wbi/arc/search 接口在 CI 中经常被 412 / -352 风控；
 * 这里优先使用无需 WBI 的 `x/series/recArchivesByKeywords` 投稿明细接口，
 * 它同时包含普通视频和直播回放。搜索接口只作为兜底。
 *
 * 新条目随后由 fetch-covers.mjs 补全封面 / 时长 / 播放量。
 * 运行：node --dns-result-order=ipv4first scripts/sync-bilibili-space.mjs
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createBilibiliClient } from './lib/bilibili-request.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const SOURCE = path.join(ROOT, 'scripts/bilibili-source.json');
const MID = 588003657;
const client = createBilibiliClient({ referer: 'https://space.bilibili.com/' + MID + '/video' });
const MIXIN = [
  46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13,
  37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4, 22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11, 36, 20, 34, 44, 52,
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function isoDate(timestamp) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(timestamp * 1000));
}

let mixinKey = '';
async function initWbi() {
  await client.refresh();
  const navResponse = await fetch('https://api.bilibili.com/x/web-interface/nav', {
    headers: client.headers({ Referer: 'https://www.bilibili.com/' }),
  });
  const navJson = await navResponse.json();
  const data = navJson.data ?? {};
  const img = String(data?.wbi_img?.img_url ?? '').split('/').pop()?.split('.')[0] ?? '';
  const sub = String(data?.wbi_img?.sub_url ?? '').split('/').pop()?.split('.')[0] ?? '';
  mixinKey = MIXIN.map((index) => (img + sub)[index] ?? '').join('').slice(0, 32);
  if (!mixinKey) throw new Error('WBI key unavailable');
}

function sign(params) {
  const input = { ...params, t: Math.floor(Date.now() / 1000) };
  const ordered = Object.keys(input)
    .sort()
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(String(input[key]).replace(/[!'()*]/g, ''))}`)
    .join('&');
  return `${ordered}&w_rid=${createHash('md5').update(ordered + mixinKey).digest('hex')}`;
}

async function recArchivesPage(page) {
  const query = new URLSearchParams({ mid: String(MID), keywords: '', ps: '30', pn: String(page) });
  return await client.json('https://api.bilibili.com/x/series/recArchivesByKeywords?' + query, {
    referer: 'https://space.bilibili.com/' + MID + '/video',
  }) ?? {};
}

async function seriesList() {
  return await client.json(
    'https://api.bilibili.com/x/polymer/web-space/seasons_series_list?mid=' + MID + '&page_num=1&page_size=20',
    { referer: 'https://space.bilibili.com/' + MID + '/video' },
  ) ?? {};
}

async function searchPage(page) {
  const query = sign({ search_type: 'video', keyword: '沧海水鱼', order: 'pubdate', page, page_size: 50 });
  return await client.json(`https://api.bilibili.com/x/web-interface/wbi/search/type?${query}`, { referer: 'https://search.bilibili.com/' }) ?? {};
}

const source = JSON.parse(readFileSync(SOURCE, 'utf8'));
const known = new Set(
  source
    .map((video) => String(video.href ?? '').match(/\/video\/(BV[0-9A-Za-z]+)/)?.[1])
    .filter(Boolean),
);
let maxId = source.reduce((max, video) => Math.max(max, Number(video.id) || 0), 0);

const found = new Map();
try {
  for (let page = 1; page <= 30; page += 1) {
    const data = await recArchivesPage(page);
    const archives = data.archives ?? [];
    for (const video of archives) {
      if (video.bvid) found.set(video.bvid, video);
    }
    const total = Number(data.page?.total ?? 0);
    console.log(`[bilibili] archives page ${page}: ${archives.length} results, ${found.size}/${total || '?'} own`);
    if (!archives.length || (total && found.size >= total)) break;
    await sleep(700);
  }
} catch (error) {
  console.warn('[bilibili] archive list failed, falling back to search:', error.message);
}

// 直播回放系列通常比 UGC 合集更早更新。空间合集/系列接口在 CI 中
// 可用，优先级高于受风控影响的投稿搜索。
try {
  const data = await seriesList();
  for (const series of data.items_lists?.series_list ?? []) {
    if (!/直播回放/.test(String(series.meta?.name ?? ''))) continue;
    for (const video of series.archives ?? []) {
      if (video.bvid) found.set(video.bvid, video);
    }
    console.log(`[bilibili] series ${series.meta?.name}: ${(series.archives ?? []).length} results`);
  }
} catch (error) {
  console.warn('[bilibili] series list failed:', error.message);
}

// Always merge the search index too: it catches normal uploads when the
// archive endpoint is blocked, while the series/list endpoints catch lives.
try {
  await initWbi();
  for (let page = 1; page <= 20; page += 1) {
    const data = await searchPage(page);
    const results = data.result ?? [];
    for (const video of results) {
      if (Number(video.mid) !== MID || !video.bvid) continue;
      found.set(video.bvid, video);
    }
    console.log(`[bilibili] search page ${page}: ${results.length} results, ${found.size} own`);
    if (results.length < 50) break;
    await sleep(900);
  }
} catch (error) {
  console.warn('[bilibili] search fallback failed:', error.message);
}

const added = [];
for (const video of [...found.values()].sort((a, b) => Number(b.pubdate) - Number(a.pubdate))) {
  if (known.has(video.bvid)) continue;
  maxId += 1;
  known.add(video.bvid);
  const live = /直播回放/.test(video.title ?? '') || /直播回放/.test(video.desc ?? '');
  added.push({
    id: maxId,
    title: video.title,
    img: '',
    alt: video.title,
    badge: live ? 'live' : '',
    badgeText: live ? '直播回放' : '',
    desc: video.desc || video.description || '-',
    date: isoDate(Number(video.pubdate)),
    range: '',
    count: '',
    href: `https://www.bilibili.com/video/${video.bvid}`,
    linkText: '在哔哩哔哩观看',
    disabled: false,
  });
}

added.sort((a, b) => String(b.date).localeCompare(String(a.date)) || a.id - b.id);
source.push(...added);
writeFileSync(SOURCE, `${JSON.stringify(source, null, 2)}\n`, 'utf8');
console.log(`[bilibili] found=${found.size}, added=${added.length}, source=${source.length}`);
for (const video of added.slice(0, 20)) console.log(` + ${video.id} ${video.date} ${video.title}`);
