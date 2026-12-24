/** 数据包 Modrinth 全部版本 / All Modrinth versions for a data pack project. */
import { useState } from 'react';
import { ArrowDownloadRegular, ChevronDownRegular, OpenRegular } from '@fluentui/react-icons';
import type { Project } from '../../data/site';
import { modrinthProject } from '../../data/projects/modrinth';
import { mcmodProject } from '../../data/projects/mcmod';
import { formatDate, formatViews } from '../../lib/format';
import { GitHubMarkdown } from '../comments/GitHubMarkdown';

const TYPE_LABELS: Record<string, string> = {
  release: '正式版',
  beta: '测试版',
  alpha: 'Alpha',
};

const LOADER_LABELS: Record<string, string> = {
  datapack: '数据包',
  fabric: 'Fabric',
  forge: 'Forge',
  neoforge: 'NeoForge',
  quilt: 'Quilt',
};

function mcmodDownloadUrl(project: Project): string {
  const id = project.mcmod?.match(/\/class\/(\d+)\.html/)?.[1];
  return id ? `https://www.mcmod.cn/download/${id}.html` : '';
}

export function ProjectVersionsSection({ project }: { project: Project }) {
  const snapshot = modrinthProject(project.modrinthSlug);
  const versions = snapshot?.versions ?? [];
  const [openVersion, setOpenVersion] = useState(versions[0]?.version ?? '');
  const mcmod = mcmodProject(project.id);
  const mcmodDownload = mcmod?.downloadUrl || mcmodDownloadUrl(project);
  const latestDate = versions[0]?.datePublished;

  if (!snapshot || !versions.length) return null;

  return (
    <section className="article-card project-versions" id="versions" aria-labelledby="project-versions-title">
      <div className="project-versions__head">
        <div>
          <p className="eyebrow">VERSIONS · MODRINTH</p>
          <h2 id="project-versions-title">所有版本</h2>
          <p className="project-section-lead">
            版本、更新日志、支持版本与加载器均来自 Modrinth。下载按钮{mcmodDownload ? '跳转 MC 百科对应下载页' : '前往 Modrinth 文件地址'}。
          </p>
        </div>
        <div className="project-versions__count">
          <strong>{versions.length}</strong>
          <span>个版本</span>
        </div>
      </div>

      <div className="project-versions__meta">
        <span>最后版本 {latestDate ? formatDate(latestDate) : '未知'}</span>
        <span>当前加载器：{[...new Set(versions[0]?.loaders ?? [])].map((item) => LOADER_LABELS[item] ?? item).join(' / ')}</span>
      </div>

      <div className="project-versions__list">
        {versions.map((version) => {
          const open = openVersion === version.version;
          const primaryFile = version.files.find((file) => file.primary && file.url) ?? version.files.find((file) => file.url);
          const downloadUrl = mcmodDownload || primaryFile?.url || snapshot.modrinthUrl;
          return (
            <article className={`project-version${open ? ' is-open' : ''}`} key={version.version}>
              <button
                type="button"
                className="project-version__summary"
                aria-expanded={open}
                aria-controls={`project-version-${version.version.replace(/[^a-z0-9]+/gi, '-')}`}
                onClick={() => setOpenVersion(open ? '' : version.version)}
              >
                <span className="project-version__number">v{version.version}</span>
                <span className={`badge project-version__type project-version__type--${version.versionType}`}>{TYPE_LABELS[version.versionType] ?? version.versionType}</span>
                <span className="project-version__date">{formatDate(version.datePublished)}</span>
                <span className="project-version__brief">
                  <span>{version.gameVersions.join(' · ')}</span>
                  <small>{version.loaders.map((item) => LOADER_LABELS[item] ?? item).join(' / ')}</small>
                </span>
                <ChevronDownRegular className="project-version__chevron" aria-hidden />
              </button>
              {open && (
                <div className="project-version__body" id={`project-version-${version.version.replace(/[^a-z0-9]+/gi, '-')}`}>
                  <div className="project-version__facts">
                    <div>
                      <span>支持版本</span>
                      <p>{version.gameVersions.map((item) => <span className="badge" key={item}>{item}</span>)}</p>
                    </div>
                    <div>
                      <span>加载器</span>
                      <p>{version.loaders.map((item) => <span className="badge badge--accent" key={item}>{LOADER_LABELS[item] ?? item}</span>)}</p>
                    </div>
                    <div>
                      <span>发布时间</span>
                      <p>{formatDate(version.datePublished)}</p>
                    </div>
                    <div>
                      <span>该版本下载</span>
                      <p>{formatViews(version.downloads)}</p>
                    </div>
                  </div>
                  <div className="project-version__changelog">
                    <p className="eyebrow">CHANGELOG</p>
                    <GitHubMarkdown text={version.changelog} emptyText="该版本没有更新日志。" />
                  </div>
                  <div className="project-version__actions">
                    <a className="btn btn--primary btn--sm" href={downloadUrl} target="_blank" rel="noopener noreferrer">
                      <ArrowDownloadRegular aria-hidden /> {mcmodDownload ? '前往 MC 百科下载' : '前往 Modrinth 下载'}
                    </a>
                    {mcmod && (
                      <a className="text-link" href={mcmod.url} target="_blank" rel="noopener noreferrer">
                        查看 MC 百科正文 <OpenRegular aria-hidden />
                      </a>
                    )}
                    <span className="project-version__note">对应加载器：{version.loaders.join(' / ')}</span>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
