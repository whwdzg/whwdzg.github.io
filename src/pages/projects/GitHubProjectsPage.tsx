/** GitHub 项目页 / Curated GitHub repository index. */
import { ArrowRightRegular, CodeRegular, OpenRegular, StarRegular } from '@fluentui/react-icons';
import { Link } from '../../lib/router';
import { LINKS, PROJECTS, SUBSITES } from '../../data/site';
import { GITHUB_PROFILE, GITHUB_REPOS, GITHUB_SYNCED_AT, githubRepo } from '../../data/github';
import { formatDate, formatViews } from '../../lib/format';
import { PageIntro } from '../../components/layout/PageIntro';
import { FluentIcon } from '../../components/common/FluentIcon';
import { Reveal } from '../../components/common/Reveal';
import { StaleBadge, isSyncSourceStale } from '../../components/common/StaleBadge';
import { SectionHeading } from '../../components/common/SectionHeading';
import '../../styles/projects.css';

function repoNameFromUrl(url: string): string {
  return url.split('/').filter(Boolean).pop() ?? '';
}

export default function GitHubProjectsPage() {
  const stale = isSyncSourceStale('github');
  const repos = GITHUB_REPOS;
  const datapacks = PROJECTS.map((project) => ({
    project,
    repo: githubRepo(repoNameFromUrl(project.github)),
  }));
  const subsites = SUBSITES.map((site) => ({
    site,
    repo: githubRepo(repoNameFromUrl(site.github)),
  }));
  const siteRepo = githubRepo('whwdzg.github.io');
  const usedNames = new Set([
    'whwdzg.github.io',
    ...datapacks.map(({ project }) => repoNameFromUrl(project.github).toLowerCase()),
    ...subsites.map(({ site }) => repoNameFromUrl(site.github).toLowerCase()),
  ]);
  const otherRepos = repos.filter((repo) => !usedNames.has(repo.name.toLowerCase()));

  return (
    <div className="page page--modrinth">
      <PageIntro
        eyebrow="PROJECTS · GITHUB"
        title="GitHub 项目"
        lead={`展示 GitHub 个人资料、Star / 关注数据、徽章与贡献图；下方按数据包、子站、本站与工具整理全部 ${repos.length} 个自有仓库，已排除 fork。`}
        meta={[
          { icon: 'github', label: `${repos.length} 个自有仓库` },
          { icon: 'cube', label: `${datapacks.length} 个数据包` },
          { icon: 'globe', label: `${SUBSITES.length} 个独立子站` },
          { icon: 'refresh', label: `同步 ${formatDate(GITHUB_SYNCED_AT)}` },
        ]}
        actions={
          <>
            <a className="btn btn--primary btn--md" href={LINKS.github} target="_blank" rel="noopener noreferrer">
              <CodeRegular aria-hidden /> GitHub 主页
            </a>
            <Link className="btn btn--ghost btn--md" to="/projects/modrinth/">
              Modrinth 项目 <ArrowRightRegular aria-hidden />
            </Link>
          </>
        }
        aside={
          <div className="modrinth-summary">
            <p className="eyebrow">OWNED REPOS</p>
            <div className="modrinth-summary__stats">
              <div>
                <strong>{repos.length}</strong>
                <span>自有仓库</span>
              </div>
              <div>
                <strong>{datapacks.length}</strong>
                <span>数据包</span>
              </div>
              <div>
                <strong>{SUBSITES.length}</strong>
                <span>子站</span>
              </div>
            </div>
            <p>按用途分成数据包、子站、本站与工具四组；其余 i18n、实验项目与归档仓库统一列在「本站与工具」。</p>
            <a className="text-link" href={LINKS.github} target="_blank" rel="noopener noreferrer">
              打开 GitHub 主页 <OpenRegular aria-hidden />
            </a>
          </div>
        }
      />

      <div className={`container modrinth-page${stale ? ' is-stale' : ''}`}>
        <div className="stale-row"><StaleBadge source="github" label="GitHub 数据已过期" /></div>
        <Reveal as="section" className="article-card github-profile-card" id="profile">
          <div className="github-profile-head">
            <img src={GITHUB_PROFILE.avatar} alt={`${GITHUB_PROFILE.name} 的 GitHub 头像`} width={92} height={92} loading="lazy" />
            <div className="github-profile-head__body">
              <p className="eyebrow">GITHUB · @{GITHUB_PROFILE.login}</p>
              <h2>{GITHUB_PROFILE.name}</h2>
              <p className="github-profile-bio">{GITHUB_PROFILE.bio || '这个账号还没有填写个人简介。'}</p>
              <div className="github-profile-badges" aria-label="徽章">
                <em>徽章</em>
                <span><FluentIcon name="calendar" size={13} aria-hidden /> 加入 GitHub {GITHUB_PROFILE.joined ? Math.max(1, new Date().getFullYear() - new Date(GITHUB_PROFILE.joined).getFullYear()) : '—'} 年</span>
                <span><FluentIcon name="cube" size={13} aria-hidden /> Minecraft 数据包</span>
                <span><FluentIcon name="code" size={13} aria-hidden /> 前端 / 子站</span>
                <span><FluentIcon name="github" size={13} aria-hidden /> {repos.length} 个自有仓库</span>
              </div>
            </div>
            <a className="btn btn--primary btn--md" href={LINKS.github} target="_blank" rel="noopener noreferrer">
              打开 GitHub <OpenRegular aria-hidden />
            </a>
          </div>
          <div className="github-profile-stats">
            <div><strong>{formatViews(GITHUB_PROFILE.totalStars)}</strong><span>Star</span></div>
            <div><strong>{formatViews(GITHUB_PROFILE.followers)}</strong><span>关注者</span></div>
            <div><strong>{formatViews(GITHUB_PROFILE.following)}</strong><span>关注中</span></div>
            <div><strong>{formatViews(repos.length)}</strong><span>自有仓库</span></div>
            <div><strong>{formatViews(GITHUB_PROFILE.contributions.total)}</strong><span>年度贡献</span></div>
          </div>
        </Reveal>

        <Reveal as="section" className="article-card github-contrib-card" id="contributions">
          <div className="article-card__head">
            <div>
              <p className="eyebrow">CONTRIBUTIONS</p>
              <h2>贡献图</h2>
            </div>
            <span className="badge">{GITHUB_PROFILE.contributions.total} 次贡献</span>
          </div>
          {GITHUB_PROFILE.contributions.weeks.length ? (
            <>
              <div className="github-contrib-scroll">
                <div className="github-contrib-graph" role="img" aria-label="GitHub 最近一年的贡献图">
                  {GITHUB_PROFILE.contributions.weeks.map((week, weekIndex) => (
                    <div className="github-contrib-week" key={weekIndex}>
                      {week.days.map((day) => (
                        <span
                          key={day.date}
                          className="github-contrib-day"
                          style={{ backgroundColor: day.count ? day.color : undefined }}
                          title={`${day.date} · ${day.count} 次贡献`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div className="github-contrib-legend">
                <span>少</span>
                {['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'].map((color) => <i key={color} style={{ backgroundColor: color }} />)}
                <span>多</span>
              </div>
            </>
          ) : (
            <p className="project-note">贡献图需要 GitHub Token 才能通过 GraphQL 获取；下一次 Actions 同步后显示。</p>
          )}
        </Reveal>

        <Reveal as="section" className="article-card" id="datapacks">
          <SectionHeading
            eyebrow="DATAPACKS"
            title="Minecraft 数据包"
            description={`${datapacks.length} 个数据包按用途整合，保留站内详情、GitHub 源码与 Modrinth 入口。`}
          />
          <div className="github-datapack-grid">
            {datapacks.map(({ project, repo }, index) => (
              <Reveal as="article" key={project.id} delay={Math.min(index, 6) * 45} className="github-datapack-card">
                <div className="github-datapack-card__head">
                  <img src={project.icon} alt={`${project.title}图标`} width={52} height={52} loading="lazy" />
                  <div>
                    <p>{project.subtitle}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="badge">数据包</span>
                </div>
                <p className="github-datapack-card__desc">{project.description}</p>
                <div className="github-datapack-card__tags">
                  {project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                {repo && (
                  <p className="github-datapack-card__snapshot">
                    ★ {repo.stars} · fork {repo.forks} · {repo.language || '未标注语言'} · 更新 {formatDate(repo.updatedAt)}
                    {repo.archived && <em>已归档</em>}
                  </p>
                )}
                <div className="github-datapack-card__links">
                  <Link to={project.path}>项目详情 <ArrowRightRegular aria-hidden /></Link>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub <OpenRegular aria-hidden /></a>
                  <a href={project.modrinth} target="_blank" rel="noopener noreferrer">Modrinth <OpenRegular aria-hidden /></a>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="article-card" id="subsites">
          <SectionHeading
            eyebrow="SUB-SITES"
            title="独立子站"
            description="独立代码、独立构建与 GitHub Pages 部署；主站只保留导览和入口。"
          />
          <div className="github-project-grid">
            {subsites.map(({ site, repo }, index) => (
              <Reveal as="article" className="github-project-card" key={site.id} delay={index * 60}>
                <div className="github-project-card__head">
                  <img src={site.icon} alt={`${site.title}图标`} width={56} height={56} loading="lazy" />
                  <div>
                    <p>{site.subtitle}</p>
                    <h3>{site.title}</h3>
                  </div>
                  <span className="badge">子站</span>
                </div>
                <p className="github-project-card__desc">{site.description}</p>
                {repo && (
                  <p className="github-project-card__snapshot">★ {repo.stars} · fork {repo.forks} · {repo.language || '未标注语言'} · 更新 {formatDate(repo.updatedAt)}</p>
                )}
                <div className="github-project-card__links">
                  <Link to={site.path}>
                    项目详情 <ArrowRightRegular aria-hidden />
                  </Link>
                  <a href={site.url} target="_blank" rel="noopener noreferrer">
                    打开子站 <OpenRegular aria-hidden />
                  </a>
                  <a href={site.github} target="_blank" rel="noopener noreferrer">
                    GitHub <OpenRegular aria-hidden />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="article-card" id="other">
          <SectionHeading
            eyebrow="SITE & TOOLS"
            title="本站与工具"
            description="本站源码、i18n、实验项目与归档仓库；没有单独详情页的仓库也全部列在这里。"
          />
          {siteRepo && (
            <a className="github-site-repo" href={siteRepo.url} target="_blank" rel="noopener noreferrer">
              <FluentIcon name="github" size={22} aria-hidden />
              <span>
                <strong>{siteRepo.title || siteRepo.name}</strong>
                <small>{siteRepo.description || '本站源码'} · {siteRepo.language || '未标注语言'} · ★ {siteRepo.stars} · 更新 {formatDate(siteRepo.updatedAt)}</small>
              </span>
              <span className="badge">本站</span>
              <OpenRegular aria-hidden />
            </a>
          )}
          <div className="github-repository-grid">
            {otherRepos.map((repo) => (
              <a key={repo.name} className="github-repository-card" href={repo.url} target="_blank" rel="noopener noreferrer">
                <div className="github-repository-card__head">
                  <FluentIcon name="github" size={15} aria-hidden />
                  <strong>{repo.name}</strong>
                  {repo.archived && <span className="badge">归档</span>}
                  <OpenRegular aria-hidden />
                </div>
                <p>{repo.description || '暂无仓库描述。'}</p>
                <div className="github-repository-card__meta">
                  <span><StarRegular aria-hidden /> {repo.stars}</span>
                  <span>{repo.language || '未标注语言'}</span>
                  <span>更新 {formatDate(repo.updatedAt)}</span>
                </div>
              </a>
            ))}
          </div>
          <p className="project-note">
            GitHub 数据来自公开仓库 API，最近同步 {formatDate(GITHUB_SYNCED_AT)}；共 {repos.length} 个自有仓库，fork 已排除。
          </p>
        </Reveal>
      </div>
    </div>
  );
}
