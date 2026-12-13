/** Microsoft Store 应用 / Windows apps. */
export interface StoreApp {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  accent: string;
  productId: string;
  storeUrl: string;
  webUrl: string;
  kind: '本站' | '子站';
  features: string[];
}

const storeUrl = (productId: string) => `https://apps.microsoft.com/detail/${productId}?hl=zh-cn&gl=CN`;

export const MICROSOFT_STORE_APPS: StoreApp[] = [
  {
    id: 'blog',
    name: '水鱼 Blog',
    subtitle: 'Blog for Windows',
    description: '把水鱼 Blog 装进 Windows：项目、影像归档、动态、追番、追剧与站内工具。',
    icon: '/icons/logo-192.png',
    accent: '#0078d4',
    productId: '9nwwr960tq91',
    storeUrl: storeUrl('9nwwr960tq91'),
    webUrl: '/',
    kind: '本站',
    features: ['项目与工具', 'B 站影像 / 动态', '追番 / 追剧'],
  },
  {
    id: 'asteria-player',
    name: 'Asteria Player',
    subtitle: 'Music & Video Player',
    description: '本地优先的音乐 / 视频播放器，支持逐字歌词、弹幕、字幕、媒体库与移动端手势。',
    icon: '/media/projects/asteria-player.webp',
    accent: '#7c8cff',
    productId: '9nvnz4fph67l',
    storeUrl: storeUrl('9nvnz4fph67l'),
    webUrl: 'https://whwdzg.github.io/Asteria-Player/',
    kind: '子站',
    features: ['逐字歌词', '视频弹幕', 'PWA 离线'],
  },
  {
    id: 'paligraph-canvas',
    name: 'Paligraph Canvas',
    subtitle: 'Ink & Markdown Canvas',
    description: '本地优先的无限画布笔记：压感笔迹、Markdown / Obsidian 导入与 PDF 导出。',
    icon: '/media/projects/paligraph-icon.webp',
    accent: '#1f8a70',
    productId: '9phlvvv3hjjj',
    storeUrl: storeUrl('9phlvvv3hjjj'),
    webUrl: 'https://whwdzg.github.io/Paligraph-Canvas/',
    kind: '子站',
    features: ['无限画布', '压感笔迹', 'PDF 导出'],
  },
];

export function storeAppById(id: string): StoreApp | undefined {
  return MICROSOFT_STORE_APPS.find((app) => app.id === id);
}
