/**
 * 抓取哔哩哔哩个人主页公开数据。
 * 输出个人资料、直播房间、近期动态与专栏，供个人主页和子页使用。
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUTPUT = path.join(ROOT, 'src/data/bilibili-profile.ts');
const DYNAMIC_STATE = path.join(ROOT, 'scripts/bilibili-dynamics-comments-state.json');
const ANIME_MOVIE_WHITELIST = new Set(JSON.parse(readFileSync(path.join(ROOT, 'scripts/bilibili-anime-movies.json'), 'utf8')).map((item) => Number(item.id)));
const ALL_DYNAMIC_COMMENTS = process.argv.includes('--all-comments');
const RETRY_DYNAMIC_FAILED = process.argv.includes('--retry-failed');
const DYNAMIC_COMMENT_BATCH = 50;
const MEDIA_DIR = path.join(ROOT, 'public/media/bilibili');
mkdirSync(MEDIA_DIR, { recursive: true });
const MID = '588003657';
const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36',
  Referer: 'https://space.bilibili.com/588003657',
};
const json = async (url, referer = HEADERS.Referer) => {
  const response = await fetch(url, { headers: { ...HEADERS, Referer: referer } });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const data = await response.json();
  if (data.code !== 0) throw new Error('Bilibili ' + data.code);
  return data.data;
};
const absolute = (value) => (typeof value === 'string' && value ? value.replace(/^\/\//, 'https://') : '');
async function cacheImage(url, filename) {
  if (!url) return '';
  try {
    const response = await fetch(url, { headers: { ...HEADERS, Referer: 'https://www.bilibili.com/' } });
    if (!response.ok) return url;
    const buffer = Buffer.from(await response.arrayBuffer());
    writeFileSync(path.join(MEDIA_DIR, filename), buffer);
    return '/media/bilibili/' + filename;
  } catch {
    return url;
  }
}

const MOBILE_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36',
  Referer: 'https://www.bilibili.com/',
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function refreshCookie() {
  try {
    const spi = await (await fetch('https://api.bilibili.com/x/frontend/finger/spi', { headers: MOBILE_HEADERS })).json();
    const cookie = 'buvid3=' + (spi.data?.b_3 ?? '') + '; buvid4=' + (spi.data?.b_4 ?? '') + ';';
    MOBILE_HEADERS.Cookie = cookie;
    HEADERS.Cookie = cookie;
  } catch {}
}
await refreshCookie();

function commentEmojis(content) {
  return Object.entries(content?.emote ?? {}).map(([token, emoji]) => {
    const gif = String(emoji?.gif_url ?? '').replace(/^http:/, 'https:');
    const still = String(emoji?.url ?? '').replace(/^http:/, 'https:');
    return { token, url: gif || still, animated: Boolean(gif) };
  }).filter((emoji) => emoji.token && emoji.url);
}

function commentImages(content) {
  return (content?.pictures ?? []).map((picture) => {
    const raw = String(picture?.img_src ?? picture?.url ?? '').replace(/^http:/, 'https:');
    const format = String(picture?.img_format ?? '').toLowerCase();
    return { url: raw, width: Number(picture?.img_width ?? 0), height: Number(picture?.img_height ?? 0), animated: /gif|webp/i.test(raw) || format.includes('gif') || format.includes('webp') };
  }).filter((image) => image.url);
}

function toDynamicReply(reply) {
  const author = String(reply.member?.uname ?? 'B 站用户');
  const avatar = author === 'hxhej'
    ? '/media/avatars/hxhej.webp'
    : author === '沧海水鱼'
      ? '/media/avatars/shuiyu.webp'
      : String(reply.member?.avatar ?? '').replace(/^http:/, 'https:');
  return {
    id: String(reply.rpid ?? ''),
    author,
    avatar,
    text: String(reply.content?.message ?? '').trim(),
    likes: Number(reply.like ?? 0),
    date: reply.ctime ? new Date(reply.ctime * 1000).toISOString() : '',
    emojis: commentEmojis(reply.content),
    images: commentImages(reply.content),
  };
}

function toDynamicComment(reply) {
  const author = String(reply.member?.uname ?? 'B 站用户');
  const avatar = author === 'hxhej'
    ? '/media/avatars/hxhej.webp'
    : author === '沧海水鱼'
      ? '/media/avatars/shuiyu.webp'
      : String(reply.member?.avatar ?? '').replace(/^http:/, 'https:');
  return {
    id: String(reply.rpid ?? ''),
    author,
    avatar,
    text: String(reply.content?.message ?? '').trim(),
    likes: Number(reply.like ?? 0),
    replyCount: Number(reply.rcount ?? reply.count ?? 0),
    date: reply.ctime ? new Date(reply.ctime * 1000).toISOString() : '',
    emojis: commentEmojis(reply.content),
    images: commentImages(reply.content),
    replies: (reply.replies ?? []).map(toDynamicReply).filter((item) => item.text),
  };
}

function extractContent(detail) {
  const module = detail.modules?.find((entry) => entry.module_type === 'MODULE_TYPE_CONTENT')?.module_content;
  const paragraphs = module?.paragraphs ?? [];
  const emojis = new Map();
  const images = [];
  let text = '';
  for (const paragraph of paragraphs) {
    for (const node of paragraph.text?.nodes ?? []) {
      if (node.type === 'TEXT_NODE_TYPE_WORD') {
        text += node.word?.words ?? '';
      } else if (node.type === 'TEXT_NODE_TYPE_RICH' && node.rich) {
        const rich = node.rich;
        if (rich.type === 'RICH_TEXT_NODE_TYPE_EMOJI' && rich.emoji) {
          const token = String(rich.text ?? rich.emoji.text ?? '');
          if (token && !emojis.has(token)) {
            emojis.set(token, {
              token,
              icon: String(rich.emoji.icon_url ?? rich.icon_url ?? '').replace(/^\/\//, 'https://'),
              jump: String(rich.jump_url ?? rich.emoji.jump_url ?? '').replace(/^\/\//, 'https://'),
            });
          }
        }
        text += String(rich.text ?? '');
      }
    }
    for (const picture of paragraph.pic?.pics ?? []) {
      const url = String(picture.url ?? '').replace(/^http:/, 'https:');
      if (url) images.push({ url, width: Number(picture.width ?? 0), height: Number(picture.height ?? 0) });
    }
    text += '\n\n';
  }
  return {
    text: text.replace(/\n{3,}/g, '\n\n').trim(),
    emojis: [...emojis.values()],
    images,
  };
}

function dynamicModules(item) {
  return item?.modules && !Array.isArray(item.modules) ? item.modules : {};
}

function richTextContent(source) {
  const emojis = new Map();
  for (const node of source?.rich_text_nodes ?? []) {
    if (node.type !== 'RICH_TEXT_NODE_TYPE_EMOJI' || !node.emoji) continue;
    const token = String(node.text ?? node.emoji.text ?? '');
    if (!token || emojis.has(token)) continue;
    emojis.set(token, {
      token,
      icon: String(node.emoji.icon_url ?? node.icon_url ?? '').replace(/^\/\//, 'https://'),
      jump: String(node.jump_url ?? node.emoji.jump_url ?? '').replace(/^\/\//, 'https://'),
    });
  }
  return {
    text: String(source?.text ?? '').replace(/\n{3,}/g, '\n\n').trim(),
    emojis: [...emojis.values()],
  };
}

/** Read one dynamic in either the current web-dynamic API shape or the older opus detail shape. */
function parseDynamicContent(item) {
  const modules = dynamicModules(item);
  const dynamic = modules.module_dynamic ?? {};
  const major = dynamic.major ?? {};
  const opus = major.opus ?? {};
  const archive = major.archive ?? {};
  const article = major.article ?? {};
  const source = dynamic.desc ?? opus.summary ?? {};
  const rich = richTextContent(source);
  const text = rich.text || String(archive.desc ?? '').trim() || String(article.summary ?? '').trim();
  const images = [];
  const seen = new Set();
  const addImage = (url, width, height) => {
    const normalized = String(url ?? '').replace(/^http:/, 'https:');
    if (!normalized || seen.has(normalized)) return;
    seen.add(normalized);
    images.push({ url: normalized, width: Number(width ?? 0), height: Number(height ?? 0) });
  };
  for (const picture of opus.pics ?? []) addImage(picture.url ?? picture.src, picture.width, picture.height);
  for (const picture of draw.items ?? []) addImage(picture.src ?? picture.url, picture.width, picture.height);
  for (const picture of major.draw?.items ?? []) addImage(picture.src ?? picture.url, picture.width, picture.height);
  for (const node of source.rich_text_nodes ?? []) {
    for (const picture of node.pics ?? []) addImage(picture.url ?? picture.src, picture.width, picture.height);
  }
  const author = modules.module_author ?? {};
  const jump = opus.jump_url
    || archive.jump_url
    || article.jump_url
    || item?.basic?.jump_url
    || (item?.id_str ? '//www.bilibili.com/opus/' + item.id_str : '');
  return {
    id: String(item?.id_str ?? ''),
    type: String(item?.type ?? ''),
    url: absolute(jump),
    title: String(opus.title || archive.title || article.title || '').trim(),
    text,
    cover: String(archive.cover || article.covers?.[0]?.url || images[0]?.url || '').replace(/^http:/, 'https:'),
    date: author.pub_ts ? new Date(Number(author.pub_ts) * 1000).toISOString() : '',
    author: String(author.name ?? 'B 站用户'),
    avatar: String(author.face ?? '').replace(/^http:/, 'https:'),
    emojis: rich.emojis,
    images,
  };
}

function parseDynamicDetail(item) {
  const modules = dynamicModules(item);
  const author = modules.module_author ?? {};
  return {
    stat: modules.module_stat ?? {},
    basic: item?.basic ?? {},
    pubTs: Number(author.pub_ts ?? 0) || null,
    content: parseDynamicContent(item),
    forward: item?.orig ? parseDynamicContent(item.orig) : null,
  };
}

async function fetchOpusDetail(id) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const data = await json('https://api.bilibili.com/x/polymer/web-dynamic/v1/detail?id=' + id + '&features=itemOpusStyle,opusBigCover');
      const item = data?.item;
      if (!item) throw new Error('no dynamic item');
      return parseDynamicDetail(item);
    } catch (error) {
      lastError = error;
      await refreshCookie();
      await sleep(800 * (attempt + 1));
    }
  }
  // Older opus pages still expose a usable detail object; keep this as a fallback.
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      await refreshCookie();
      const response = await fetch('https://www.bilibili.com/opus/' + id + '?spm_id_from=333.1007.0.0', { headers: MOBILE_HEADERS });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const html = await response.text();
      const start = html.indexOf('window.__INITIAL_STATE__=');
      if (start < 0) throw new Error('no initial state');
      const end = html.indexOf(';(function()', start);
      const state = JSON.parse(html.slice(start + 'window.__INITIAL_STATE__='.length, end).trim());
      const detail = state.detail ?? state.opus?.detail;
      if (!detail) throw new Error('no opus detail');
      const moduleList = Array.isArray(detail.modules) ? detail.modules : [];
      const stat = moduleList.find((module) => module.module_type === 'MODULE_TYPE_STAT')?.module_stat;
      const author = moduleList.find((module) => module.module_type === 'MODULE_TYPE_AUTHOR')?.module_author;
      return {
        stat: stat ?? {},
        basic: detail.basic ?? {},
        pubTs: Number(author?.pub_ts ?? 0) || null,
        content: extractContent(detail),
        forward: null,
      };
    } catch (error) {
      lastError = error;
      await sleep(1500 * (attempt + 1));
    }
  }
  throw lastError;
}

async function fetchDynamicReplies(commentType, commentOid, root) {
  const list = [];
  const seen = new Set();
  let total = 0;
  for (let page = 1; page <= 10000; page += 1) {
    const url = 'https://api.bilibili.com/x/v2/reply/reply?type=' + commentType + '&oid=' + commentOid + '&root=' + root + '&pn=' + page + '&ps=20&sort=2';
    let json = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const response = await fetch(url, { headers: HEADERS });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        json = await response.json();
        if (json.code === 0) break;
        throw new Error('Bilibili ' + json.code);
      } catch (error) {
        if (attempt === 2) return list;
        await refreshCookie();
        await sleep(500 * (attempt + 1));
      }
    }
    if (!json || json.code !== 0) return list;
    total = Number(json.data?.page?.count ?? total);
    const replies = (json.data?.replies ?? []).map(toDynamicReply).filter((reply) => reply.text);
    let added = 0;
    for (const reply of replies) {
      if (seen.has(reply.id)) continue;
      seen.add(reply.id);
      list.push(reply);
      added += 1;
    }
    if (replies.length < 20 || (total && list.length >= total) || added === 0) break;
    await sleep(120);
  }
  return list;
}

async function fetchDynamicCommentPage(commentType, commentOid, page) {
  const url = 'https://api.bilibili.com/x/v2/reply?type=' + commentType + '&oid=' + commentOid + '&pn=' + page + '&ps=20&sort=2';
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(url, { headers: HEADERS });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const json = await response.json();
      if (json.code !== 0) throw new Error('Bilibili ' + json.code);
      return {
        list: (json.data?.replies ?? []).map(toDynamicComment).filter((comment) => comment.text),
        total: Number(json.data?.page?.count ?? 0),
      };
    } catch (error) {
      if (attempt === 2) throw error;
      await refreshCookie();
      await sleep(700 * (attempt + 1));
    }
  }
  throw new Error('unreachable');
}

async function fetchDynamicComments(commentType, commentOid) {
  if (!commentType || !commentOid) return [];
  const list = [];
  const seen = new Set();
  let total = 0;
  for (let page = 1; page <= 10000; page += 1) {
    const data = await fetchDynamicCommentPage(commentType, commentOid, page);
    total = data.total || total;
    let added = 0;
    for (const comment of data.list) {
      if (seen.has(comment.id)) continue;
      seen.add(comment.id);
      list.push(comment);
      added += 1;
    }
    if (data.list.length < 20 || (total && list.length >= total) || added === 0) break;
    await sleep(220);
  }
  for (const comment of list) {
    if (comment.replyCount > 0) {
      try {
        const replies = await fetchDynamicReplies(commentType, commentOid, comment.id);
        if (replies.length) comment.replies = replies;
      } catch {}
      await sleep(80);
    }
  }
  return list;
}

function favoriteMedia(media, folderId) {
  const attr = Number(media.attr ?? 0);
  const title = String(media.title ?? '').trim();
  const invalid = attr === 1 || attr === 9 || !media.bvid || /^已失效视频$/.test(title);
  return {
    id: String(media.id ?? media.bvid ?? ''),
    title: title || (invalid ? '已失效视频' : ''),
    cover: String(media.cover ?? '').replace(/^http:/, 'https:'),
    url: media.bvid ? 'https://www.bilibili.com/video/' + media.bvid : 'https://www.bilibili.com/medialist/detail/ml' + folderId,
    bvid: String(media.bvid ?? ''),
    duration: Number(media.duration ?? 0) || null,
    author: String(media.upper?.name ?? ''),
    invalid,
  };
}

async function fetchFavorites(previousFolders = []) {
  const data = await json('https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=' + MID);
  if (!Array.isArray(data?.list)) throw new Error('favorite folder list missing');
  const folders = data.list;
  const previousById = new Map(previousFolders.map((folder) => [String(folder.id), folder]));
  const result = [];
  for (const folder of folders) {
    let info = null;
    let medias = [];
    let failed = false;
    try {
      const seen = new Set();
      for (let pn = 1; pn <= 200; pn += 1) {
        const mediaData = await json('https://api.bilibili.com/x/v3/fav/resource/list?media_id=' + folder.id + '&pn=' + pn + '&ps=20&platform=web');
        if (pn === 1) info = mediaData?.info ?? null;
        const page = Array.isArray(mediaData?.medias) ? mediaData.medias : [];
        for (const raw of page) {
          const media = favoriteMedia(raw, folder.id);
          if (!media.id || !media.title) continue;
          if (seen.has(media.id)) continue;
          seen.add(media.id);
          medias.push(media);
        }
        if (!page.length || !mediaData?.has_more) break;
        await sleep(160);
      }
    } catch (error) {
      failed = true;
      console.warn('[bilibili-profile] favorite folder ' + folder.id + ' failed: ' + error.message);
    }
    const previous = previousById.get(String(folder.id));
    if (failed && previous) {
      result.push(previous);
      continue;
    }
    if (failed) {
      result.push({
        id: String(folder.id),
        fid: String(folder.fid ?? ''),
        title: String(folder.title ?? ''),
        intro: String(folder.intro ?? ''),
        count: Number(folder.media_count ?? 0),
        cover: '',
        url: 'https://www.bilibili.com/medialist/detail/ml' + folder.id,
        medias: [],
      });
      continue;
    }
    // 已失效条目（attr 1/9）继续保留；如果 B 站以后不再返回它们，
    // 也不能因为一次成功同步就把旧快照里的失效记录删掉。
    const seenIds = new Set(medias.map((media) => media.id));
    for (const old of previous?.medias ?? []) {
      if (!old.id || seenIds.has(old.id)) continue;
      if (old.invalid || /^已失效视频$/.test(old.title ?? '')) medias.push({ ...old, invalid: true });
    }
    result.push({
      id: String(folder.id),
      fid: String(folder.fid ?? ''),
      title: String(folder.title ?? ''),
      intro: String(folder.intro ?? ''),
      count: Number(folder.media_count ?? 0),
      cover: String(info?.cover ?? medias[0]?.cover ?? previous?.cover ?? '').replace(/^http:/, 'https:'),
      url: 'https://www.bilibili.com/medialist/detail/ml' + folder.id,
      medias,
    });
    await sleep(120);
  }
  return result;
}

async function fetchBangumi(type = 1) {
  const all = [];
  let total = 0;
  for (let pn = 1; pn <= 10; pn += 1) {
    const data = await json('https://api.bilibili.com/x/space/bangumi/follow/list?type=' + type + '&follow_status=0&pn=' + pn + '&ps=30&vmid=' + MID);
    if (!Array.isArray(data?.list)) throw new Error('bangumi list missing');
    const list = Array.isArray(data?.list) ? data.list : [];
    total = Number(data?.total ?? total);
    for (const item of list) {
      all.push({
        seasonId: String(item.season_id ?? ''),
        mediaId: String(item.media_id ?? ''),
        title: String(item.title ?? ''),
        cover: String(item.cover ?? '').replace(/^http:/, 'https:'),
        url: String(item.url ?? ('https://www.bilibili.com/bangumi/play/ss' + item.season_id)),
        type: String(item.season_type_name ?? '番剧'),
        badge: String(item.badge ?? ''),
        total: Number(item.total_count ?? 0),
        newEp: String(item.new_ep?.index_show ?? ''),
        score: Number(item.rating?.score ?? 0) || null,
        follow: Number(item.stat?.follow ?? 0),
        isFinish: Boolean(item.is_finish),
      });
    }
    if (!list.length || all.length >= total) break;
    await sleep(120);
  }
  if (total > 0 && all.length < total) throw new Error('bangumi list incomplete: ' + all.length + '/' + total);
  return all;
}

function previousArray(name) {
  try {
    const text = readFileSync(OUTPUT, 'utf8');
    const json = text.match(new RegExp(name + ': [A-Za-z]+\\[\\] = (\\[[\\s\\S]*?\\]);'))?.[1];
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
}

function readJson(file, fallback) {
  try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return fallback; }
}

function previousDynamics() {
  try {
    const text = readFileSync(OUTPUT, 'utf8');
    const match = text.match(/BILIBILI_DYNAMICS: BilibiliDynamic\[\] = (\[[\s\S]*?\]);/);
    return match ? JSON.parse(match[1]) : [];
  } catch {
    return [];
  }
}

const card = await json('https://api.bilibili.com/x/web-interface/card?mid=' + MID);
const nav = await json('https://api.bilibili.com/x/space/navnum?mid=' + MID);
const live = await json('https://api.live.bilibili.com/room/v1/Room/getRoomInfoOld?mid=' + MID);
const opus = await json('https://api.bilibili.com/x/polymer/web-dynamic/v1/opus/feed/space?host_mid=' + MID + '&page=1');
const article = await json('https://api.bilibili.com/x/space/article?mid=' + MID + '&pn=1&ps=10');
let favorites = [];
let bangumi = [];
let drama = [];
try { favorites = await fetchFavorites(previousArray('BILIBILI_FAVORITES')); } catch (error) { console.warn('[bilibili-profile] favorites failed: ' + error.message); favorites = previousArray('BILIBILI_FAVORITES'); }
try { bangumi = await fetchBangumi(1); } catch (error) { console.warn('[bilibili-profile] bangumi failed: ' + error.message); bangumi = previousArray('BILIBILI_BANGUMI'); }
try { drama = await fetchBangumi(2); } catch (error) { console.warn('[bilibili-profile] drama failed: ' + error.message); drama = previousArray('BILIBILI_DRAMA'); }
const animeMovies = drama.filter((item) => ANIME_MOVIE_WHITELIST.has(Number(item.seasonId))).map((item) => ({ ...item, type: '动漫电影' }));
if (animeMovies.length) {
  drama = drama.filter((item) => !ANIME_MOVIE_WHITELIST.has(Number(item.seasonId)));
  bangumi = [...bangumi, ...animeMovies];
  console.log('[bilibili-profile] moved ' + animeMovies.length + ' anime movies to bangumi');
}

async function fetchDynamicFeed(mid) {
  const base = 'https://api.bilibili.com/x/polymer/web-dynamic/desktop/v1/feed/space';
  const items = [];
  const seen = new Set();
  let offset = '';
  for (let page = 0; page < 50; page += 1) {
    let data = null;
    for (let attempt = 0; attempt < 12; attempt += 1) {
      try {
        const url = base + '?host_mid=' + mid + (offset ? '&offset=' + encodeURIComponent(offset) : '');
        data = await json(url, 'https://space.bilibili.com/' + mid + '/dynamic');
        if (data?.items?.length) break;
      } catch (error) {
        console.warn('[bilibili-profile] dynamic feed page ' + page + ' attempt ' + attempt + ': ' + error.message);
      }
      await refreshCookie(true);
      await sleep(1600);
    }
    if (!data?.items?.length) break;
    for (const item of data.items) {
      const id = String(item.id_str ?? '');
      if (!id || seen.has(id)) continue;
      seen.add(id);
      items.push(item);
    }
    console.log('[bilibili-profile] dynamic feed page ' + page + ': ' + data.items.length + ' items, total ' + items.length);
    if (!data.has_more || !data.offset) break;
    offset = String(data.offset);
    await sleep(650);
  }
  return items;
}

function desktopModule(item, type) {
  return (Array.isArray(item?.modules) ? item.modules : []).find((module) => module.module_type === type) ?? {};
}

function desktopContent(item) {
  const author = desktopModule(item, 'MODULE_TYPE_AUTHOR').module_author ?? {};
  const desc = desktopModule(item, 'MODULE_TYPE_DESC').module_desc ?? {};
  const dynamic = desktopModule(item, 'MODULE_TYPE_DYNAMIC').module_dynamic ?? {};
  const major = dynamic.major ?? {};
  const opus = dynamic.dyn_opus ?? major.opus ?? {};
  const archive = dynamic.dyn_archive ?? major.archive ?? {};
  const draw = dynamic.dyn_draw ?? major.draw ?? {};
  const article = dynamic.dyn_article ?? major.article ?? {};
  const richText = desc.text ?? opus.summary?.text ?? String(archive.desc ?? '').trim();
  const emojis = new Map();
  for (const node of [...(desc.rich_text_nodes ?? []), ...(opus.summary?.rich_text_nodes ?? [])]) {
    if (node.type !== 'RICH_TEXT_NODE_TYPE_EMOJI' || !node.emoji) continue;
    const token = String(node.text ?? node.emoji.text ?? '');
    if (!token || emojis.has(token)) continue;
    emojis.set(token, {
      token,
      icon: String(node.emoji.icon_url ?? node.icon_url ?? '').replace(/^\/\//, 'https://'),
      jump: String(node.jump_url ?? node.emoji.jump_url ?? '').replace(/^\/\//, 'https://'),
    });
  }
  const images = [];
  const seen = new Set();
  const addImage = (url, width, height) => {
    const normalized = String(url ?? '').replace(/^http:/, 'https:');
    if (!normalized || seen.has(normalized)) return;
    seen.add(normalized);
    images.push({ url: normalized, width: Number(width ?? 0), height: Number(height ?? 0) });
  };
  for (const picture of opus.pics ?? []) addImage(picture.url ?? picture.src, picture.width, picture.height);
  for (const picture of major.draw?.items ?? []) addImage(picture.src ?? picture.url, picture.width, picture.height);
  for (const node of desc.rich_text_nodes ?? []) {
    for (const picture of node.pics ?? []) addImage(picture.url ?? picture.src, picture.width, picture.height);
  }
  const jump = archive.jump_url || opus.jump_url || article.jump_url || ('//www.bilibili.com/opus/' + String(item?.id_str ?? ''));
  return {
    id: String(item?.id_str ?? ''),
    url: absolute(jump),
    title: String(opus.title || archive.title || article.title || '').trim(),
    text: String(richText).replace(/\n{3,}/g, '\n\n').trim(),
    cover: String(archive.cover || article.covers?.[0]?.url || images[0]?.url || '').replace(/^http:/, 'https:'),
    date: author.pub_ts ? new Date(Number(author.pub_ts) * 1000).toISOString() : '',
    author: String(author.user?.name ?? author.name ?? 'B 站用户'),
    avatar: String(author.user?.face ?? author.face ?? '').replace(/^http:/, 'https:'),
    emojis: [...emojis.values()],
    images,
  };
}

function fromDesktopItem(item) {
  const author = desktopModule(item, 'MODULE_TYPE_AUTHOR').module_author ?? {};
  const stat = desktopModule(item, 'MODULE_TYPE_STAT').module_stat ?? {};
  const basic = item.basic ?? {};
  const content = desktopContent(item);
  const dynamic = desktopModule(item, 'MODULE_TYPE_DYNAMIC').module_dynamic ?? {};
  const archive = dynamic.dyn_archive ?? dynamic.major?.archive ?? {};
  const archiveAid = String(archive.aid ?? archive.av_id ?? archive.avid ?? '');
  const itemType = String(item.type ?? '');
  const fallbackCommentType = archiveAid ? '1' : itemType === 'DYNAMIC_TYPE_FORWARD' || itemType === 'DYNAMIC_TYPE_WORD' ? '17' : '';
  const fallbackCommentId = archiveAid || (fallbackCommentType ? String(item.id_str ?? '') : '');
  const forwardItem = dynamic.dyn_forward?.item;
  const forward = forwardItem ? desktopContent(forwardItem) : undefined;
  const like = Number(stat.like?.count ?? 0);
  return {
    id: String(item.id_str ?? ''),
    type: String(item.type ?? ''),
    commentType: String(basic.comment_type ?? fallbackCommentType),
    commentId: String(basic.comment_id_str ?? fallbackCommentId),
    pinned: Boolean(author.is_top),
    url: content.url,
    title: content.title,
    text: content.text,
    likes: like,
    cover: content.cover,
    date: content.date,
    emojis: content.emojis,
    images: content.images,
    forward,
    stats: {
      like,
      coin: Number(stat.coin?.count ?? 0),
      favorite: Number(stat.favorite?.count ?? 0),
      share: Number(stat.forward?.count ?? 0),
      comment: Number(stat.comment?.count ?? 0),
    },
    comments: [],
  };
}

const previousDynamicList = previousDynamics();
const feedItems = await fetchDynamicFeed(MID);
const dynamics = feedItems.length
  ? feedItems.map(fromDesktopItem)
  : previousDynamicList.length
  ? previousDynamicList.map((item) => ({ ...item, comments: [] }))
  : (opus.items ?? []).map((item) => ({
      id: String(item.opus_id ?? ''),
      url: absolute(item.jump_url),
      text: String(item.content ?? '').trim(),
      likes: Number(item.stat?.like ?? 0),
      cover: absolute(item.cover ?? ''),
      date: '',
      emojis: [],
      images: [],
      stats: {
        like: Number(item.stat?.like ?? 0),
        coin: 0,
        favorite: 0,
        share: 0,
        comment: 0,
      },
      comments: [],
    }));

if (!feedItems.length) {
  console.warn('[bilibili-profile] desktop dynamic feed unavailable; using opus feed fallback');
}

const previousCommentsById = new Map(previousDynamicList.map((item) => [String(item.id), item.comments ?? []]));
const previousDynamicById = new Map(previousDynamicList.map((item) => [String(item.id), item]));
const oldDynamicState = readJson(DYNAMIC_STATE, null);
const dynamicCovered = new Set(Array.isArray(oldDynamicState?.covered) ? oldDynamicState.covered.map(String) : []);
let dynamicCursor = Number(oldDynamicState?.cursor ?? 0);
let dynamicCycle = Number(oldDynamicState?.cycle ?? 1);
let selectedDynamicIds;
const dynamicPriority = new Set(Array.isArray(oldDynamicState?.priority) ? oldDynamicState.priority.map(String) : []);
for (const item of dynamics) {
  if (!previousDynamicById.has(String(item.id))) dynamicPriority.add(String(item.id));
}

if (ALL_DYNAMIC_COMMENTS) {
  dynamicCovered.clear();
  dynamicCursor = 0;
  selectedDynamicIds = new Set(dynamics.map((item) => item.id));
  console.log('[bilibili-profile] full dynamic comment scrape: ' + dynamics.length);
} else if (RETRY_DYNAMIC_FAILED) {
  selectedDynamicIds = new Set(dynamics.filter((item) => !dynamicCovered.has(item.id)).map((item) => item.id));
  console.log('[bilibili-profile] retrying ' + selectedDynamicIds.size + ' dynamic comments');
} else {
  const allCovered = dynamics.length > 0 && dynamics.every((item) => dynamicCovered.has(item.id));
  if (allCovered) {
    dynamicCovered.clear();
    dynamicCursor = 0;
    dynamicCycle += 1;
    console.log('[bilibili-profile] dynamic comments all covered; cycle #' + dynamicCycle);
  }
  if (!Number.isFinite(dynamicCursor) || dynamicCursor < 0) dynamicCursor = 0;
  selectedDynamicIds = new Set();
  for (const id of [...dynamicPriority]) {
    if (dynamicCovered.has(id) || !dynamics.some((item) => String(item.id) === id)) dynamicPriority.delete(id);
  }
  // 新投稿 / 新动态必须进入下一轮，不等待轮换游标绕回列表开头。
  for (const id of dynamicPriority) {
    if (selectedDynamicIds.size >= DYNAMIC_COMMENT_BATCH) break;
    if (!dynamicCovered.has(id)) selectedDynamicIds.add(id);
  }
  if (dynamicPriority.size) console.log('[bilibili-profile] prioritized ' + dynamicPriority.size + ' new/queued dynamics');
  // 上一轮失败的动态优先重试，避免不支持的详情类型拖住后续轮换。
  for (const id of oldDynamicState?.failed ?? []) {
    if (selectedDynamicIds.size >= DYNAMIC_COMMENT_BATCH) break;
    if (dynamics.some((item) => item.id === String(id)) && !dynamicCovered.has(String(id))) {
      selectedDynamicIds.add(String(id));
    }
  }
  // Feed says comments exist but the local snapshot is empty: these were marked
  // covered by an earlier fallback and must be retried once routing is known.
  for (const item of dynamics) {
    if (selectedDynamicIds.size >= DYNAMIC_COMMENT_BATCH) break;
    if (Number(item.stats?.comment ?? 0) > 0 && !(previousCommentsById.get(item.id)?.length ?? 0)) {
      selectedDynamicIds.add(item.id);
    }
  }
  for (let step = 0; step < dynamics.length && selectedDynamicIds.size < DYNAMIC_COMMENT_BATCH; step += 1) {
    const item = dynamics[(dynamicCursor + step) % dynamics.length];
    if (!dynamicCovered.has(item.id)) selectedDynamicIds.add(item.id);
  }
}

for (const dynamic of dynamics) {
  const previousDynamic = previousDynamicById.get(dynamic.id);
  if (previousDynamic) {
    dynamic.text = dynamic.text || previousDynamic.text;
    dynamic.title = dynamic.title || previousDynamic.title;
    dynamic.type = dynamic.type || previousDynamic.type;
    dynamic.pinned = Boolean(dynamic.pinned || previousDynamic.pinned);
    dynamic.cover = dynamic.cover || previousDynamic.cover;
    dynamic.date = dynamic.date || previousDynamic.date;
    dynamic.commentType = dynamic.commentType || previousDynamic.commentType;
    dynamic.commentId = dynamic.commentId || previousDynamic.commentId;
    if (!dynamic.stats?.like && previousDynamic.stats) dynamic.stats = previousDynamic.stats;
    if (!dynamic.emojis.length && previousDynamic.emojis?.length) dynamic.emojis = previousDynamic.emojis;
    if (!dynamic.images.length && previousDynamic.images?.length) dynamic.images = previousDynamic.images;
    dynamic.forward = previousDynamic.forward ?? dynamic.forward;
  }
  dynamic.comments = (previousCommentsById.get(dynamic.id) ?? []).map((comment) => ({
    ...comment,
    replyCount: Number(comment.replyCount ?? 0),
    emojis: comment.emojis ?? [],
    images: comment.images ?? [],
    replies: comment.replies ?? [],
  }));

  // Only the daily comment batch needs the detail endpoint. The feed itself
  // already carries author, text, media, stats and forward originals.
  if (selectedDynamicIds.has(dynamic.id)) {
    try {
      if (dynamic.type === 'DYNAMIC_TYPE_AV') {
        // 投稿视频动态没有 opus 详情；feed 已带最新播放 / 三连，
        // 评论区路由在 basic 中：comment_type=1，comment_id 为视频 AV 号。
        if (Number(dynamic.stats.comment ?? 0) > 0) {
          if (!dynamic.commentType || !dynamic.commentId) throw new Error('missing comment route');
          dynamic.comments = await fetchDynamicComments(dynamic.commentType, dynamic.commentId);
        }
        dynamicCovered.add(dynamic.id);
        console.log('[bilibili-profile] dynamic ' + dynamic.id + ' · like ' + dynamic.stats.like + ' · AV feed stats + comments ' + dynamic.comments.length + ' · updated');
      } else {
        const detail = await fetchOpusDetail(dynamic.id);
        if (detail.pubTs) dynamic.date = new Date(detail.pubTs * 1000).toISOString();
        dynamic.stats = {
          like: Number(detail.stat.like?.count ?? dynamic.stats.like),
          coin: Number(detail.stat.coin?.count ?? 0),
          favorite: Number(detail.stat.favorite?.count ?? 0),
          share: Number(detail.stat.forward?.count ?? 0),
          comment: Number(detail.stat.comment?.count ?? dynamic.stats.comment),
        };
      if (detail.content?.text) dynamic.text = detail.content.text;
      if (detail.content?.title) dynamic.title = detail.content.title;
      if (detail.content?.cover) dynamic.cover = detail.content.cover;
      if (detail.content?.url) dynamic.url = detail.content.url;
      dynamic.emojis = [];
      for (const [index, emoji] of (detail.content?.emojis ?? []).entries()) {
        dynamic.emojis.push({ ...emoji, icon: await cacheImage(emoji.icon, 'dynamic-emoji-' + dynamic.id + '-' + index + '.png') });
      }
      dynamic.images = [];
      for (const [index, image] of (detail.content?.images ?? []).entries()) {
        dynamic.images.push({ ...image, url: await cacheImage(image.url, 'dynamic-' + dynamic.id + '-' + index + '.png') });
      }
      if (detail.forward) {
        const forward = detail.forward;
        const cachedForward = {
          ...forward,
          avatar: await cacheImage(forward.avatar, 'dynamic-forward-avatar-' + forward.id + '.webp'),
          cover: forward.cover
            ? await cacheImage(forward.cover, 'dynamic-forward-cover-' + forward.id + '.webp')
            : '',
          emojis: [],
          images: [],
        };
        for (const [index, emoji] of (forward.emojis ?? []).entries()) {
          cachedForward.emojis.push({
            ...emoji,
            icon: await cacheImage(emoji.icon, 'dynamic-forward-emoji-' + forward.id + '-' + index + '.png'),
          });
        }
        for (const [index, image] of (forward.images ?? []).entries()) {
          cachedForward.images.push({
            ...image,
            url: await cacheImage(image.url, 'dynamic-forward-' + forward.id + '-' + index + '.png'),
          });
        }
        dynamic.forward = cachedForward;
      }
        if (Number(detail.stat.comment?.count ?? 0) > 0) {
          dynamic.comments = await fetchDynamicComments(detail.basic.comment_type, detail.basic.comment_id_str);
        }
        dynamicCovered.add(dynamic.id);
        console.log('[bilibili-profile] dynamic ' + dynamic.id + ' · like ' + dynamic.stats.like + ' · comments ' + dynamic.comments.length + ' · updated');
      }
    } catch (error) {
      try {
        // 没有 opus 详情（或详情接口临时失败）时，feed 已有最新互动统计；
        // 评论区仍可用 basic 路由抓取。评论数为 0 时直接视为已完成。
        if (Number(dynamic.stats.comment ?? 0) > 0) {
          if (!dynamic.commentType || !dynamic.commentId) throw new Error('missing comment route');
          dynamic.comments = await fetchDynamicComments(dynamic.commentType, dynamic.commentId);
        }
        dynamicCovered.add(dynamic.id);
        console.warn('[bilibili-profile] dynamic ' + dynamic.id + ' detail unavailable, feed fallback updated: ' + error.message);
      } catch (fallbackError) {
        console.warn('[bilibili-profile] dynamic ' + dynamic.id + ' update failed: ' + fallbackError.message);
      }
    }
  } else {
    console.log('[bilibili-profile] dynamic ' + dynamic.id + ' · like ' + dynamic.stats.like + ' · feed cached');
  }
  await sleep(selectedDynamicIds.has(dynamic.id) ? 120 : 25);
}

if (selectedDynamicIds.size) dynamicCursor = ALL_DYNAMIC_COMMENTS ? 0 : (() => {
  let last = dynamicCursor;
  for (let index = 0; index < dynamics.length; index += 1) {
    if (selectedDynamicIds.has(dynamics[(dynamicCursor + index) % dynamics.length].id)) {
      last = (dynamicCursor + index + 1) % dynamics.length;
    }
  }
  return last;
})();
const dynamicProgress = {
  covered: dynamicCovered.size,
  total: dynamics.length,
  cycle: dynamicCycle,
  updatedAt: new Date().toISOString(),
  failed: dynamics.filter((item) => selectedDynamicIds.has(item.id) && !dynamicCovered.has(item.id)).map((item) => item.id),
};
const remainingDynamicPriority = [...dynamicPriority].filter((id) => !dynamicCovered.has(id) && dynamics.some((item) => String(item.id) === id));
writeFileSync(DYNAMIC_STATE, JSON.stringify({ ...dynamicProgress, cursor: dynamicCursor, covered: [...dynamicCovered], priority: remainingDynamicPriority }, null, 2) + '\n', 'utf8');

const articleList = (article.articles ?? []).map((item) => ({
  id: Number(item.id ?? 0),
  title: String(item.title ?? ''),
  summary: String(item.summary ?? '').replace(/\[图片\]/g, ' ').trim(),
  url: 'https://www.bilibili.com/read/cv' + item.id,
  cover: absolute(item.image_urls?.[0] ?? item.banner_url ?? ''),
  date: item.publish_time ? new Date(item.publish_time * 1000).toISOString() : '',
  views: Number(item.stats?.view ?? 0),
  likes: Number(item.stats?.like ?? 0),
  words: Number(item.words ?? 0),
}));
const articles = [];
for (const item of articleList) {
  item.cover = await cacheImage(item.cover, 'article-' + item.id + '.jpg');
  articles.push(item);
}
const avatar = await cacheImage(absolute(card.card?.face ?? ''), 'avatar.webp');
const liveCover = await cacheImage(absolute(live.cover ?? ''), 'live-cover.jpg');
const avatarFrame = await cacheImage(absolute(card.card?.pendant?.image_enhance_frame || card.card?.pendant?.image_enhance || card.card?.pendant?.image), 'avatar-frame.png');
const nameplateImage = await cacheImage(absolute(card.card?.nameplate?.image), 'nameplate.webp');
const vipLabel = card.card?.vip?.label ?? {};
const vipLabelImage = await cacheImage(absolute(vipLabel.img_label_uri_hans_static || vipLabel.path), 'vip-label.png');
const official = card.card?.Official ?? {};
const officialVerify = card.card?.official_verify ?? {};

const content = `/* 由 scripts/sync-bilibili-profile.mjs 生成，请勿手动编辑。 */
export interface BilibiliProfile {
  name: string;
  uid: string;
  avatar: string;
  sign: string;
  level: number;
  avatarFrame: string;
  nameplate: { name: string; image: string } | null;
  vip: { active: boolean; label: string; image: string; textColor: string; bgColor: string } | null;
  official: { active: boolean; role: number; title: string; desc: string } | null;
  seniorMember: boolean;
  fans: number;
  following: number;
  likes: number;
  videos: number;
  articles: number;
  opus: number;
  live: {
    active: boolean;
    roomStatus: number;
    title: string;
    cover: string;
    online: number;
    roomId: number;
    url: string;
  };
}

export interface BilibiliDynamicCommentEmoji {
  token: string;
  url: string;
  animated: boolean;
}

export interface BilibiliDynamicCommentImage {
  url: string;
  width: number;
  height: number;
  animated: boolean;
}

export interface BilibiliDynamicCommentReply {
  id: string;
  author: string;
  avatar: string;
  text: string;
  likes: number;
  date: string;
  emojis: BilibiliDynamicCommentEmoji[];
  images: BilibiliDynamicCommentImage[];
}

export interface BilibiliDynamicComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  likes: number;
  replyCount?: number;
  date: string;
  emojis: BilibiliDynamicCommentEmoji[];
  images: BilibiliDynamicCommentImage[];
  replies: BilibiliDynamicCommentReply[];
}

export interface BilibiliDynamicForward {
  id: string;
  type?: string;
  url: string;
  title: string;
  text: string;
  cover: string;
  date: string;
  author: string;
  avatar: string;
  emojis: Array<{ token: string; icon: string; jump: string }>;
  images: Array<{ url: string; width: number; height: number }>;
}

export interface BilibiliDynamic {
  id: string;
  url: string;
  text: string;
  title?: string;
  type?: string;
  commentType?: string;
  commentId?: string;
  pinned?: boolean;
  likes: number;
  cover: string;
  date: string;
  emojis: Array<{ token: string; icon: string; jump: string }>;
  images: Array<{ url: string; width: number; height: number }>;
  forward?: BilibiliDynamicForward;
  stats: {
    like: number;
    coin: number;
    favorite: number;
    share: number;
    comment: number;
  };
  comments: BilibiliDynamicComment[];
}

export interface BilibiliArticle {
  id: number;
  title: string;
  summary: string;
  url: string;
  cover: string;
  date: string;
  views: number;
  likes: number;
  words: number;
}

export interface BilibiliFavoriteMedia {
  id: string;
  title: string;
  cover: string;
  url: string;
  bvid: string;
  duration: number | null;
  author: string;
  invalid: boolean;
}

export interface BilibiliFavoriteFolder {
  id: string;
  fid: string;
  title: string;
  intro: string;
  count: number;
  cover: string;
  url: string;
  medias: BilibiliFavoriteMedia[];
}

export interface BilibiliBangumi {
  seasonId: string;
  mediaId: string;
  title: string;
  cover: string;
  url: string;
  type: string;
  badge: string;
  total: number;
  newEp: string;
  score: number | null;
  follow: number;
  isFinish: boolean;
}

export const BILIBILI_PROFILE_SYNCED_AT = "${new Date().toISOString()}";

export interface BilibiliDynamicCommentProgress {
  covered: number;
  total: number;
  cycle: number;
  updatedAt: string;
  failed?: string[];
}

export const BILIBILI_DYNAMIC_COMMENT_PROGRESS: BilibiliDynamicCommentProgress = ${JSON.stringify(dynamicProgress, null, 2)};

export const BILIBILI_PROFILE: BilibiliProfile = ${JSON.stringify({
  name: card.card?.name ?? '沧海水鱼',
  uid: String(card.card?.mid ?? MID),
  avatar,
  avatarFrame,
  nameplate: card.card?.nameplate?.image ? { name: String(card.card.nameplate.name ?? ''), image: nameplateImage } : null,
  vip: Number(card.card?.vip?.status ?? 0) === 1 ? { active: true, label: String(vipLabel.text ?? '大会员'), image: vipLabelImage, textColor: String(vipLabel.text_color ?? ''), bgColor: String(vipLabel.bg_color ?? '') } : null,
  official: (Number(official.role ?? 0) > 0 || Number(officialVerify.type ?? -1) === 0) ? { active: true, role: Number(official.role ?? 0), title: String(official.title ?? officialVerify.desc ?? ''), desc: String(official.desc ?? officialVerify.desc ?? '') } : null,
  seniorMember: Boolean(card.card?.is_senior_member),
  sign: String(card.card?.sign ?? ''),
  level: Number(card.card?.level_info?.current_level ?? 0),
  fans: Number(card.follower ?? card.card?.fans ?? 0),
  following: Number(card.card?.attention || card.following || 0),
  likes: Number(card.like_num ?? 0),
  videos: Number(nav.video ?? 0),
  articles: Number(nav.article ?? 0),
  opus: Number(nav.opus ?? 0),
  live: {
    active: Number(live.liveStatus ?? 0) === 1,
    roomStatus: Number(live.roomStatus ?? 0),
    title: String(live.title ?? ''),
    cover: liveCover,
    online: Number(live.online ?? 0),
    roomId: Number(live.roomid ?? 0),
    url: String(live.url ?? ''),
  },
}, null, 2)};

export const BILIBILI_DYNAMICS: BilibiliDynamic[] = ${JSON.stringify(dynamics, null, 2)};

export const BILIBILI_ARTICLES: BilibiliArticle[] = ${JSON.stringify(articles, null, 2)};

export const BILIBILI_FAVORITES: BilibiliFavoriteFolder[] = ${JSON.stringify(favorites, null, 2)};

export const BILIBILI_BANGUMI: BilibiliBangumi[] = ${JSON.stringify(bangumi, null, 2)};

export const BILIBILI_DRAMA: BilibiliBangumi[] = ${JSON.stringify(drama, null, 2)};
`;
writeFileSync(OUTPUT, content, 'utf8');
console.log('[bilibili-profile] ' + dynamics.length + ' dynamics, ' + articles.length + ' articles, ' + favorites.length + ' favorite folders, ' + bangumi.length + ' bangumi, ' + drama.length + ' drama');
