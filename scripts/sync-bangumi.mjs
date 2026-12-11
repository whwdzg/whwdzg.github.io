/**
 * 站外追番 / External anime subjects from Bangumi.
 *
 * 标题与 Bangumi subject id 人工整理；评分、封面与集数通过 Bangumi API 同步。
 * 这些条目不来自 B 站追番列表，页面上标记为「站外」。
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUTPUT = path.join(ROOT, 'src/data/bangumi-external.ts');
const MEDIA_DIR = path.join(ROOT, 'public/media/bilibili/bangumi');
mkdirSync(MEDIA_DIR, { recursive: true });
const USE_PROXY = process.env.BANGUMI_USE_PROXY === '1';
const USER_AGENT = 'whwdzg-site/1.0 (+https://whwdzg.github.io)';
const TARGETS = [
  { title: '库特wafter', id: 218167 },
  { title: '萤火之森', id: 12544 },
  { title: '关于我转生变成史莱姆这档事 红莲之绊篇', id: 350185 },
  { title: '回忆中的玛妮', id: 90367 },
  { title: '龙猫', id: 302 },
  { title: '魔女宅急便', id: 305 },
  { title: '天空之城', id: 298 },
  { title: '红猪', id: 307 },
  { title: '哈尔的移动城堡', id: 312 },
  { title: '风之谷', id: 295 },
  { title: '你的名字', id: 160209 },
  { title: '暗杀教室 剧场版 365天的时光', id: 186099 },
  { title: '败犬女主太多了', id: 464376 },
  { title: '我们不可能成为恋人！绝对不行', id: 524707 },
  { title: '86 不存在的战区', id: 302189 },
  { title: '86 不存在的战区-Part.2', id: 331887 },
  { title: '暗杀教室', id: 106818 },
  { title: 'DEEMO 樱之音-你弹奏的声音', id: 294752 },
  { title: '古诺希亚', id: 526448 },
  { title: '葬送的芙莉莲 第二季', id: 515759 },
  { title: '小林家的龙女仆 怕寂寞的龙', id: 514353 },
  { title: '追逐繁星的孩子', id: 9911 },
  { title: '元祖！BanG Dream酱', id: 540449 },
  { title: '利兹与青鸟', id: 216371 },
  { title: '杀老师Quest', id: 186072 },
  { title: '暗杀教室 第二季', id: 131891 },
  { title: 'Re：从零开始的异世界生活 第三季', id: 425998 },
  { title: 'Re：从零开始的异世界生活 第四季', id: 547888 },
  { title: 'Re：从零开始的异世界生活 第三季 反击篇', id: 510728 },
  { title: '恶役千金LV99 ~我是隐藏BOSS但不是魔王~', id: 425910 },
  { title: '尼古喵喵', id: 622206 },
  { title: 'FX 战士久留美', id: 622288 },
  { title: '关于我转生变成史莱姆这档事 第四季', id: 515594 },
  { title: '千与千寻', id: 311 },
  { title: 'BanG Dream！ Ave Mujica prima aurora', id: 578262 },
  { title: 'Bang Dream！ YUME∞MITA', id: 583729 },
  { title: '关于我转生变成史莱姆这档事 沧海之泪篇', id: 515595 },
  { title: '新 · 乱马 1/2 第一季', id: 489820 },
  { title: '银河特急 银河地铁', id: 545328 },
  { title: '学生会也有洞', id: 554779 },
  { title: '为美好的世界献上祝福！', id: 135275 },
  { title: '玛丽与魔女之花', id: 202256 },
  { title: '幽灵公主', id: 310 },
  { title: '东方幻想万华镜', id: 21942 },
  { title: '瑞克与莫蒂第七季', id: 441140, category: 'drama' },
  { title: '瑞克与莫蒂第八季', id: 451756, category: 'drama' },
  { title: '瑞克与莫蒂第九季', id: 451757, category: 'drama' },
  { title: '总统柯蒂斯', id: 574041, category: 'drama' },
];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchDirect(url, timeout = 12000) {
  const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(timeout) });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response;
}

async function fetchWithRetry(url, as = 'text', attempts = 7) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = USE_PROXY
        ? await fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent(url), { signal: AbortSignal.timeout(25000) })
        : await fetchDirect(url);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return as === 'json' ? await response.json() : await response.arrayBuffer();
    } catch (error) {
      lastError = error;
      await sleep(1800 + attempt * 700);
    }
  }
  throw lastError;
}

function previousSubjects() {
  try {
    const text = readFileSync(OUTPUT, 'utf8');
    const json = text.match(/export const BANGUMI_EXTERNAL: BangumiExternalSubject\[\] = (\[[\s\S]*?\]);/)?.[1];
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
}

const previous = new Map(previousSubjects().map((item) => [item.id, item]));
const results = new Map(TARGETS.map((target) => [target.id, previous.get(target.id) ?? {
  id: target.id,
  title: target.title,
  originalTitle: '',
  cover: '',
  url: 'https://bgm.tv/subject/' + target.id,
  score: null,
  rank: null,
  votes: 0,
  type: 'TV',
  total: null,
  date: '',
  category: target.category ?? 'bangumi',
}]));

for (const target of TARGETS) {
  try {
    const data = await fetchWithRetry('https://api.bgm.tv/v0/subjects/' + target.id, 'json');
    const coverUrl = String(data.images?.large || data.images?.common || '').replace(/^http:/, 'https:');
    let cover = results.get(target.id)?.cover ?? '';
    if (coverUrl) {
      try {
        const bytes = await fetchWithRetry(coverUrl, 'arrayBuffer', 4);
        const filename = 'bgm-' + target.id + '.jpg';
        writeFileSync(path.join(MEDIA_DIR, filename), Buffer.from(bytes));
        cover = '/media/bilibili/bangumi/' + filename;
      } catch {
        cover = coverUrl;
      }
    }
    results.set(target.id, {
      id: target.id,
      title: target.title,
      originalTitle: String(data.name ?? ''),
      cover,
      url: 'https://bgm.tv/subject/' + target.id,
      score: Number(data.rating?.score ?? 0) || null,
      rank: Number(data.rating?.rank ?? 0) || null,
      votes: Number(data.rating?.total ?? 0),
      type: String(data.platform || (data.eps === 1 ? '剧场版' : 'TV')),
      total: Number(data.eps ?? 0) || null,
      date: String(data.date ?? ''),
      category: target.category ?? 'bangumi',
    });
    console.log('✓', target.title, data.rating?.score ?? '—');
  } catch (error) {
    console.warn('!', target.title, error.message);
  }
  await sleep(USE_PROXY ? 900 : 350);
}
const subjects = TARGETS.map((target) => results.get(target.id));

const output = `/* 由 scripts/sync-bangumi.mjs 生成，请勿手动编辑。 */
export interface BangumiExternalSubject {
  id: number;
  title: string;
  originalTitle: string;
  cover: string;
  url: string;
  score: number | null;
  rank: number | null;
  votes: number;
  type: string;
  total: number | null;
  date: string;
  category: 'bangumi' | 'drama';
}

export const BANGUMI_EXTERNAL_SYNCED_AT = "${new Date().toISOString()}";

export const BANGUMI_EXTERNAL: BangumiExternalSubject[] = ${JSON.stringify(subjects.filter((item) => item.category !== 'drama'), null, 2)};

export const BANGUMI_DRAMA_EXTERNAL: BangumiExternalSubject[] = ${JSON.stringify(subjects.filter((item) => item.category === 'drama'), null, 2)};
`;
writeFileSync(OUTPUT, output);
console.log('[bangumi] ' + subjects.length + ' external subjects -> ' + path.relative(ROOT, OUTPUT));
