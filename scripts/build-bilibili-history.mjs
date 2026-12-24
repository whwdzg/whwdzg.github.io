/** 从 git 历史生成 B 站数据趋势 / Build Bilibili trend history from sync snapshots. */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const PROFILE_SOURCE = path.join(ROOT, 'src/data/bilibili-profile.ts');
const VIDEOS_SOURCE = path.join(ROOT, 'src/data/videos.ts');
const OUTPUT = path.join(ROOT, 'src/data/bilibili-history.ts');
const dateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function dateOf(value) {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? '' : dateFormatter.format(date);
}

function readProfile(text) {
  const match = text.match(/BILIBILI_PROFILE: BilibiliProfile = (\{[\s\S]*?\});/);
  return match ? JSON.parse(match[1]) : null;
}

function readVideos(text) {
  const match = text.match(/videos: Video\[\] = (\[[\s\S]*?\]);/);
  return match ? JSON.parse(match[1]) : [];
}

function archiveViews(videos) {
  const unique = new Map();
  for (const video of videos) {
    if (video.views == null || video.views < 0) continue;
    if (video.status !== 'public' && video.status !== 'live') continue;
    const key = video.bvid || 'id:' + video.id;
    if (!unique.has(key)) unique.set(key, video);
  }
  return [...unique.values()].reduce((sum, video) => sum + (video.views ?? 0), 0);
}

function makePoint(profile, videos, syncedAt, date) {
  return {
    date,
    syncedAt,
    fans: Number(profile.fans ?? 0),
    following: Number(profile.following ?? 0),
    likes: Number(profile.likes ?? 0),
    videos: Number(profile.videos ?? 0),
    articles: Number(profile.articles ?? 0),
    opus: Number(profile.opus ?? 0),
    views: archiveViews(videos),
  };
}

const currentProfileText = readFileSync(PROFILE_SOURCE, 'utf8');
const currentVideosText = readFileSync(VIDEOS_SOURCE, 'utf8');
const currentProfile = readProfile(currentProfileText);
if (!currentProfile) throw new Error('cannot read BILIBILI_PROFILE');
const currentSyncedAt = currentProfileText.match(/BILIBILI_PROFILE_SYNCED_AT = "([^"]+)"/)?.[1] ?? new Date().toISOString();
const points = new Map();

let commits = [];
try {
  commits = execFileSync('git', ['log', '--format=%H%x09%cI', '--', 'src/data/bilibili-profile.ts', 'src/data/videos.ts'], {
    cwd: ROOT,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  }).trim().split('\n').filter(Boolean);
} catch {
  commits = [];
}

for (const row of commits) {
  const [sha, committedAt] = row.split('\t');
  if (!sha) continue;
  const date = dateOf(committedAt);
  if (!date || points.has(date)) continue; // newest commit wins for the same Beijing day
  try {
    const profileText = execFileSync('git', ['show', sha + ':src/data/bilibili-profile.ts'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
    const videosText = execFileSync('git', ['show', sha + ':src/data/videos.ts'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
    const profile = readProfile(profileText);
    if (!profile) continue;
    const syncedAt = profileText.match(/BILIBILI_PROFILE_SYNCED_AT = "([^"]+)"/)?.[1] ?? committedAt;
    points.set(date, makePoint(profile, readVideos(videosText), syncedAt, date));
  } catch {
    // Older commits may predate the generated Bilibili data files.
  }
}

// Always include the current working tree, even on CI runs where the latest
// snapshot has not been committed yet.
points.set(dateOf(currentSyncedAt), makePoint(currentProfile, readVideos(currentVideosText), currentSyncedAt, dateOf(currentSyncedAt)));
const history = [...points.values()].sort((a, b) => a.date.localeCompare(b.date));

const content = `/* 由 scripts/build-bilibili-history.mjs 生成，请勿手动编辑。 */
export interface BilibiliHistoryPoint {
  date: string;
  syncedAt: string;
  fans: number;
  following: number;
  likes: number;
  videos: number;
  articles: number;
  opus: number;
  views: number;
}

export const BILIBILI_HISTORY: BilibiliHistoryPoint[] = ${JSON.stringify(history, null, 2)};
`;
writeFileSync(OUTPUT, content, 'utf8');
console.log('[bilibili-history] ' + history.length + ' points · ' + (history[0]?.date ?? '-') + ' → ' + (history[history.length - 1]?.date ?? '-'));
