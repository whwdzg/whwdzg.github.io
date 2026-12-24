/**
 * 抓取 MC百科（mcmod.cn）数据包条目快照。
 *
 * MC百科没有公开 JSON API，这里只解析 class 页面上的公开信息：
 * 标题、状态、总浏览、编辑次数、最后编辑、标签。解析失败时保留旧数据。
 *
 * 运行：node --dns-result-order=ipv4first scripts/sync-mcmod.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUTPUT = path.join(ROOT, 'src/data/projects/mcmod.ts');
const MEDIA_DIR = path.join(ROOT, 'public/media/mcmod');
const ENTRIES = [
  { slug: 'better-crafting-recipes', url: 'https://www.mcmod.cn/class/17614.html' },
  { slug: 'better-enchantments', url: 'https://www.mcmod.cn/class/22543.html' },
  { slug: 'better-mob-drop', url: 'https://www.mcmod.cn/class/17769.html' },
];

const strip = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const compact = (value) => {
  if (!value) return 0;
  const number = Number.parseFloat(value);
  if (!Number.isFinite(number)) return 0;
  return value.includes('万') ? Math.round(number * 10000) : Math.round(number);
};

const CONTENT_TAGS = new Set(['p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'ins', 'a', 'span', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'code', 'pre', 'hr', 'div', 'figure', 'figcaption', 'sub', 'sup']);
const escapeAttr = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function normalizeLink(attrs) {
  const href = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const raw = String(href?.[1] ?? href?.[2] ?? '').trim();
  if (!raw) return '';
  const url = raw.startsWith('//') ? 'https:' + raw : raw.startsWith('/') ? 'https://www.mcmod.cn' + raw : raw;
  if (!/^https?:\/\//i.test(url)) return '';
  const title = attrs.match(/\btitle\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  return `<a href="${escapeAttr(url)}"${title ? ` title="${escapeAttr(title[1] ?? title[2] ?? '')}"` : ''} target="_blank" rel="noopener noreferrer">`;
}

function sanitizeContent(raw) {
  let body = raw
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');
  const images = [];
  body = body.replace(/<img\b[^>]*>/gi, (tag) => {
    const lazySrc = tag.match(/\b(?:data-src|data-original)\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const normalSrc = tag.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    let src = lazySrc?.[1] ?? lazySrc?.[2] ?? normalSrc?.[1] ?? normalSrc?.[2] ?? '';
    if (!src || /loading-colourful|loadfail\.gif/.test(src)) return '';
    if (src.startsWith('//')) src = 'https:' + src;
    if (!/^https?:\/\//i.test(src)) return '';
    const alt = tag.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const index = images.length;
    images.push({ url: src, alt: String(alt?.[1] ?? alt?.[2] ?? '') });
    return `__MCMOD_IMG_${index}__`;
  });
  body = body.replace(/<a\b([^>]*)>/gi, (tag, attrs) => normalizeLink(attrs) || '');
  body = body.replace(/<([a-z][a-z0-9]*)\b([^>]*)>/gi, (tag, name, attrs) => {
    const lower = name.toLowerCase();
    if (lower === 'img') return '';
    if (lower === 'a') return tag.startsWith('<a href="') ? tag : '';
    if (!CONTENT_TAGS.has(lower)) return '';
    if (lower === 'span') {
      const className = attrs.match(/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/i)?.[1] ?? attrs.match(/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/i)?.[2] ?? '';
      const safeClass = className.split(/\s+/).filter((value) => /^[a-z0-9_-]+$/i.test(value)).join(' ');
      return safeClass ? `<span class="${safeClass}">` : '<span>';
    }
    if (lower === 'br') return '<br>';
    return `<${lower}>`;
  });
  body = body.replace(/<\/([a-z][a-z0-9]*)>/gi, (tag, name) => (name.toLowerCase() === 'a' || CONTENT_TAGS.has(name.toLowerCase()) ? tag.toLowerCase() : ''));
  return { html: body.trim(), images };
}

function extractContent(html) {
  const marker = /<li[^>]*class="[^"]*text-area[^"]*"[^>]*>/i.exec(html);
  if (!marker) return { html: '', images: [] };
  const start = marker.index + marker[0].length;
  let end = html.indexOf('</li></ul></div></div>', start);
  if (end < 0) end = html.indexOf('</li></ul></div>', start);
  if (end < 0) return { html: '', images: [] };
  return sanitizeContent(html.slice(start, end));
}

async function cacheContentImages(content, slug) {
  if (!content.images.length) return content.html;
  mkdirSync(MEDIA_DIR, { recursive: true });
  let html = content.html;
  for (const [index, image] of content.images.entries()) {
    let src = image.url;
    try {
      const response = await fetch(image.url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36', Referer: 'https://www.mcmod.cn/' } });
      if (response.ok) {
        const extension = image.url.split('?')[0].split('.').pop()?.toLowerCase().match(/^(webp|png|jpe?g|gif)$/)?.[1] ?? 'webp';
        const filename = `${slug}-${index + 1}.${extension}`;
        writeFileSync(path.join(MEDIA_DIR, filename), Buffer.from(await response.arrayBuffer()));
        src = '/media/mcmod/' + filename;
      }
    } catch {}
    html = html.replaceAll(`__MCMOD_IMG_${index}__`, `<img src="${escapeAttr(src)}" alt="${escapeAttr(image.alt)}" loading="lazy" decoding="async" referrerPolicy="no-referrer" />`);
  }
  return html;
}

async function fetchEntry(entry) {
  const response = await fetch(entry.url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36',
      'Accept-Language': 'zh-CN,zh;q=0.9',
    },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const html = await response.text();
  const titleMatch = html.match(/<div class="class-title">[\s\S]*?<h3>([\s\S]*?)<\/h3>\s*<h4>([\s\S]*?)<\/h4>/i);
  const title = strip(titleMatch?.[1] ?? '');
  const subtitle = strip(titleMatch?.[2] ?? '');
  const status = strip(html.match(/class="class-status[^"]*"[^>]*>([\s\S]*?)<\/div>/i)?.[1] ?? '');
  const source = strip(html.match(/class="class-source[^"]*"[^>]*>([\s\S]*?)<\/div>/i)?.[1] ?? '');
  const viewsLabel = html.match(/<p class="n">([^<]+)<\/p>\s*<p class="t">总浏览<\/p>/i)?.[1] ?? '';
  const views = compact(viewsLabel);
  const info = strip(html);
  const edits = Number.parseInt(info.match(/编辑次数:\s*(\d+)/)?.[1] ?? '', 10) || 0;
  const lastEdit = info.match(/最后编辑:\s*([^ ]+)/)?.[1] ?? '';
  const tags = strip(html.match(/模组标签:\s*<ul>([\s\S]*?)<\/ul>/i)?.[1] ?? '')
    .replace(/\s+/g, ' ')
    .trim();
  const content = extractContent(html);
  const contentHtml = await cacheContentImages(content, entry.slug);
  return {
    slug: entry.slug,
    url: entry.url,
    title: title || entry.slug,
    subtitle,
    status: [status, source].filter(Boolean).join(' · '),
    views,
    viewsLabel,
    edits,
    lastEdit,
    tags,
    contentHtml,
    downloadUrl: entry.url.replace('/class/', '/download/'),
    fetchedAt: new Date().toISOString(),
  };
}

const previous = (() => {
  try {
    const text = readFileSync(OUTPUT, 'utf8');
    const match = text.match(/export const MCMOD_PROJECTS: McmodEntry\[\] = (\[[\s\S]*?\]);/);
    return match ? JSON.parse(match[1]) : [];
  } catch {
    return [];
  }
})();

const projects = [];
for (const entry of ENTRIES) {
  try {
    const data = await fetchEntry(entry);
    projects.push(data);
    console.log(`[mcmod] ${entry.slug}: ${data.title} · ${data.views} views`);
  } catch (error) {
    const old = previous.find((item) => item.slug === entry.slug);
    if (old) {
      projects.push(old);
      console.warn(`[mcmod] ${entry.slug} failed, keep previous: ${error.message}`);
    } else {
      console.warn(`[mcmod] ${entry.slug} failed: ${error.message}`);
    }
  }
}

const content = `/* 由 scripts/sync-mcmod.mjs 生成，请勿手动编辑。 */
export interface McmodEntry {
  slug: string;
  url: string;
  title: string;
  subtitle: string;
  status: string;
  views: number;
  viewsLabel: string;
  edits: number;
  lastEdit: string;
  tags: string;
  contentHtml: string;
  downloadUrl: string;
  fetchedAt: string;
}

export const MCMOD_PROJECTS: McmodEntry[] = ${JSON.stringify(projects, null, 2)};

export function mcmodProject(slug: string): McmodEntry | undefined {
  return MCMOD_PROJECTS.find((project) => project.slug === slug);
}
`;
writeFileSync(OUTPUT, content, 'utf8');
console.log(`[mcmod] ${projects.length} entries written`);
