/**
 * 入口 / Entry point.
 *
 * CSS 顺序有意义：
 * tokens（变量）→ base（重置 / 排版）→ shell（页眉侧栏页脚）→ components（通用组件）
 * → pages（页面级样式）。页面样式也在各自 chunk 中按需加载。
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ROUTE_MAP } from './lib/routes';
import { normalizePath } from './lib/router';
import { cleanHtmlLocation } from './lib/url';
import './styles/tokens.css';
import './styles/base.css';
import './styles/shell.css';
import './styles/components.css';
import './styles/home.css';
import './styles/pages.css';
import './styles/responsive.css';
import { registerServiceWorker } from './lib/pwa';

// 旧链接 / 直链可能带 .html；在挂载 React 前改写成站内干净路径。
const cleanedLocation = cleanHtmlLocation(window.location);
if (cleanedLocation) {
  window.history.replaceState(window.history.state, '', cleanedLocation);
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-ready');
}

// Windows 安装版（含 Window Controls Overlay）给最小化 / 最大化 / 关闭
// 按钮留出右侧空间，避免页眉内容被原生标题栏盖住。
const isPwaDisplay = window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: window-controls-overlay)').matches;
if (isPwaDisplay && /Windows/i.test(navigator.userAgent)) {
  document.documentElement.classList.add('pwa-windows');
}

// WCO 的布局几何以 API 为准，并随窗口尺寸 / 缩放更新。这样页眉既给窗口
// 控件让位，又不会用硬编码宽度盖住它们；拖拽区域仍由 CSS 的 app-region 提供。
interface WindowControlsOverlayLike {
  getTitlebarAreaRect(): DOMRect;
  addEventListener(type: 'geometrychange', listener: () => void): void;
}
const windowControlsOverlay = (navigator as Navigator & { windowControlsOverlay?: WindowControlsOverlayLike }).windowControlsOverlay;
if (windowControlsOverlay) {
  const syncTitlebarGeometry = () => {
    const rect = windowControlsOverlay.getTitlebarAreaRect();
    const root = document.documentElement;
    // 部分 Windows 安装实例会让 titlebar rect 暂时返回 0；此时退回固定让位，
    // 至少保证页眉内容能显示，不能用 0 宽把页眉整条藏掉。
    const width = rect.width > 160 ? Math.floor(rect.width) : Math.max(0, window.innerWidth - 140);
    root.style.setProperty('--pwa-titlebar-x', `${Math.max(0, rect.x)}px`);
    root.style.setProperty('--pwa-titlebar-y', `${Math.max(0, rect.y)}px`);
    root.style.setProperty('--pwa-titlebar-width', `${width}px`);
    root.style.setProperty('--pwa-titlebar-height', `${Math.max(44, Math.round(rect.height || 44))}px`);
  };
  windowControlsOverlay.addEventListener('geometrychange', syncTitlebarGeometry);
  syncTitlebarGeometry();
}

// 多入口 HTML 已经确定了首屏路径；在 React 树挂载前就开始下载对应页面 chunk，
// 避免 Suspense 先渲染骨架、再等待 chunk 的往返。Rollup 会与 React.lazy 去重。
void ROUTE_MAP.get(normalizePath(window.location.pathname))?.load();

const container = document.getElementById('root');
if (!container) throw new Error('找不到 #root 容器');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

registerServiceWorker();
