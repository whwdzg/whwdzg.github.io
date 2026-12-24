/** MC百科正文 / Scraped MCMod wiki body with client-side sanitization. */
import { useEffect, useState } from 'react';
import { OpenRegular } from '@fluentui/react-icons';
import type { Project } from '../../data/site';
import { mcmodProject } from '../../data/projects/mcmod';
import { formatDateTime } from '../../lib/format';

export function McmodContentSection({ project }: { project: Project }) {
  const mcmod = mcmodProject(project.id);
  const content = mcmod?.contentHtml ?? '';
  const [html, setHtml] = useState('');

  useEffect(() => {
    let cancelled = false;
    if (!content) {
      setHtml('');
      return;
    }
    void import('dompurify').then((module) => {
      if (cancelled) return;
      setHtml(module.default.sanitize(content, {
        USE_PROFILES: { html: true },
        ADD_ATTR: ['target', 'rel', 'loading', 'decoding', 'referrerpolicy', 'class'],
        FORBID_TAGS: ['style', 'script', 'iframe', 'form', 'input', 'button', 'textarea', 'select'],
        FORBID_ATTR: ['style'],
      }));
    }).catch(() => {
      if (!cancelled) setHtml('');
    });
    return () => { cancelled = true; };
  }, [content]);

  if (!mcmod || !content) return null;

  return (
    <section className="article-card mcmod-content" id="mcmod-wiki" aria-labelledby="mcmod-content-title">
      <div className="article-card__head">
        <div>
          <p className="eyebrow">MC百科 · 正文</p>
          <h2 id="mcmod-content-title">MC百科正文</h2>
        </div>
        <a className="text-link" href={mcmod.url} target="_blank" rel="noopener noreferrer">
          打开 MC百科条目 <OpenRegular aria-hidden />
        </a>
      </div>
      {html ? (
        <div className="mcmod-content__body" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <p className="project-section-lead">正在加载 MC百科正文…</p>
      )}
      <p className="project-version__note">
        正文抓取自 MC百科，最近同步：{formatDateTime(mcmod.fetchedAt)} · 原始页面：{mcmod.title}
      </p>
    </section>
  );
}
