/** Bilibili 正文视频 / Inline Bilibili embed with a minimal player chrome. */
import { useEffect, useRef, useState } from 'react';
import { FullScreenMaximizeRegular, OpenRegular, PlayRegular } from '@fluentui/react-icons';
import '../../styles/bilibili-embed.css';

interface BilibiliEmbedProps {
  bvid: string;
  title: string;
  cover: string;
  duration?: string;
  url: string;
}

function asteriaLink(url: string): string {
  const target = new URL('https://whwdzg.github.io/Asteria-Player/');
  target.searchParams.set('url', new URL(url, window.location.href).toString());
  target.searchParams.set('kind', 'video');
  return target.toString();
}

export function BilibiliEmbed({ bvid, title, cover, duration, url }: BilibiliEmbedProps) {
  const [active, setActive] = useState(false);
  const [brightness, setBrightness] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!shellRef.current) return;
    if (!document.fullscreenElement) await shellRef.current.requestFullscreen().catch(() => undefined);
    else await document.exitFullscreen().catch(() => undefined);
  };

  return (
    <div className="bili-embed" ref={shellRef}>
      <div className={`bili-embed__frame ${active ? 'is-active' : ''}`}>
        {active ? (
          <iframe
            title={title}
            src={`https://player.bilibili.com/player.html?bvid=${bvid}&page=1&high_quality=1&danmaku=1&autoplay=1`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
            style={{ filter: `brightness(${brightness})` }}
          />
        ) : (
          <button type="button" className="bili-embed__poster" onClick={() => setActive(true)} aria-label={`播放：${title}`}>
            <img src={cover} alt="" loading="lazy" />
            <span className="bili-embed__play"><PlayRegular aria-hidden /></span>
            {duration && <span className="bili-embed__duration">{duration}</span>}
          </button>
        )}
      </div>
      <div className="bili-embed__bar">
        <label className="bili-embed__brightness" title="亮度">
          <span aria-hidden>☀</span>
          <input
            type="range"
            min={0.45}
            max={1.5}
            step="0.01"
            value={brightness}
            aria-label="亮度"
            onChange={(event) => setBrightness(Number(event.currentTarget.value))}
          />
        </label>
        <button type="button" className="bili-embed__icon" aria-label={fullscreen ? '退出全屏' : '全屏'} title={fullscreen ? '退出全屏' : '全屏'} onClick={toggleFullscreen}>
          <FullScreenMaximizeRegular aria-hidden />
        </button>
        <a className="bili-embed__icon" href={url} target="_blank" rel="noopener noreferrer" aria-label="在哔哩哔哩打开" title="在哔哩哔哩打开">
          <OpenRegular aria-hidden />
        </a>
        <a className="bili-embed__icon" href={asteriaLink(url)} target="_blank" rel="noopener noreferrer" aria-label="在 Asteria Player 中打开" title="在 Asteria Player 中打开">
          <PlayRegular aria-hidden />
        </a>
      </div>
    </div>
  );
}
