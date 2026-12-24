/** Modrinth 项目趋势 / Interactive download & follower history. */
import { useMemo, useState } from 'react';
import { ChevronDownRegular } from '@fluentui/react-icons';
import { MODRINTH_HISTORY } from '../../data/projects/modrinth-history';
import { MODRINTH_PROJECTS } from '../../data/projects/modrinth';
import { formatViews } from '../../lib/format';
import { ModrinthTrendChart } from './ModrinthTrendChart';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';

type RangeDays = 7 | 30 | 90 | 0;

const RANGES: Array<{ days: RangeDays; label: string }> = [
  { days: 7, label: '7 天' },
  { days: 30, label: '30 天' },
  { days: 90, label: '90 天' },
  { days: 0, label: '全部' },
];

function dayTime(date: string): number {
  return new Date(`${date}T00:00:00+08:00`).getTime();
}

function signedDelta(value: number): string {
  if (!value) return '—';
  return `${value > 0 ? '+' : '-'}${formatViews(Math.abs(value))}`;
}

function filterHistory(points: ReturnType<typeof getPoints>, rangeDays: RangeDays) {
  if (!rangeDays || !points.length) return points;
  const latest = dayTime(points[points.length - 1].date);
  const cutoff = latest - (rangeDays - 1) * 86_400_000;
  return points.filter((point) => dayTime(point.date) >= cutoff);
}

function getPoints(slug: string) {
  const points = MODRINTH_HISTORY[slug] ?? [];
  return points.map((point, index) => ({
    ...point,
    downloadsDelta: index ? point.downloads - points[index - 1].downloads : 0,
    followersDelta: index ? point.followers - points[index - 1].followers : 0,
  }));
}

function TrendCard({ project, rangeDays }: { project: (typeof MODRINTH_PROJECTS)[number]; rangeDays: RangeDays }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const allPoints = useMemo(() => getPoints(project.localSlug), [project.localSlug]);
  const points = useMemo(() => filterHistory(allPoints, rangeDays), [allPoints, rangeDays]);
  const changes = points.filter((point) => point.downloadsDelta !== 0 || point.followersDelta !== 0);

  return (
    <article className="modrinth-trend-card">
      <div className="modrinth-trend-card__head">
        <img src={project.icon} alt="" width={28} height={28} loading="lazy" />
        <div>
          <strong>{project.title}</strong>
          <small>{points.length ? `${points.length} 个快照` : '等待下一次快照'}</small>
        </div>
      </div>
      {points.length > 0 ? (
        <div className="modrinth-trend-card__charts">
          <ModrinthTrendChart points={points} metric="downloads" label="下载量" />
          <ModrinthTrendChart points={points} metric="followers" label="关注量" />
        </div>
      ) : (
        <p className="project-note">趋势数据将在下一次同步后出现。</p>
      )}
      <button
        type="button"
        className="modrinth-trend-card__details-toggle"
        aria-expanded={detailsOpen}
        aria-controls={`modrinth-trend-details-${project.localSlug}`}
        onClick={() => setDetailsOpen((open) => !open)}
      >
        <span>{detailsOpen ? '收起详细数据' : '展开详细数据'} <small>{changes.length} 天有变化</small></span>
        <ChevronDownRegular aria-hidden />
      </button>
      {detailsOpen && (
        <div id={`modrinth-trend-details-${project.localSlug}`} className="modrinth-trend-details">
          <div className="modrinth-trend-details__scroll">
            <table className="modrinth-trend-details__table">
              <thead>
                <tr>
                  <th>日期</th>
                  <th>下载量</th>
                  <th>下载变化</th>
                  <th>关注量</th>
                  <th>关注变化</th>
                </tr>
              </thead>
              <tbody>
                {changes.length ? changes.map((point) => (
                  <tr key={point.date}>
                    <td>{point.date}</td>
                    <td>{formatViews(point.downloads)}</td>
                    <td className={point.downloadsDelta > 0 ? 'is-up' : point.downloadsDelta < 0 ? 'is-down' : 'is-flat'}>{signedDelta(point.downloadsDelta)}</td>
                    <td>{formatViews(point.followers)}</td>
                    <td className={point.followersDelta > 0 ? 'is-up' : point.followersDelta < 0 ? 'is-down' : 'is-flat'}>{signedDelta(point.followersDelta)}</td>
                  </tr>
                )) : (
                  <tr><td colSpan={5} className="modrinth-trend-details__empty">所选范围内没有数据变化。</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </article>
  );
}

export function ModrinthTrendsSection() {
  const [rangeDays, setRangeDays] = useState<RangeDays>(30);
  return (
    <Reveal as="section" className="article-card" id="trends">
      <SectionHeading
        eyebrow="TRENDS"
        title="下载与关注趋势"
        description="按仓库历史快照绘制的折线图；Modrinth 公开 API 不提供浏览量，因此第二张图使用公开关注量。"
      />
      <div className="modrinth-trends__range-row">
        <span>时间范围</span>
        <div className="modrinth-trends__ranges" role="group" aria-label="趋势时间范围">
          {RANGES.map((range) => (
            <button
              key={range.days}
              type="button"
              className={rangeDays === range.days ? 'is-active' : ''}
              aria-pressed={rangeDays === range.days}
              onClick={() => setRangeDays(range.days)}
            >
              {range.label}
            </button>
          ))}
        </div>
        <span className="modrinth-trends__hint">详细列表只显示发生变化的日期</span>
      </div>
      <div className="modrinth-trend-grid">
        {MODRINTH_PROJECTS.map((project) => (
          <TrendCard project={project} rangeDays={rangeDays} key={project.localSlug} />
        ))}
      </div>
      <p className="project-note">
        趋势数据来自仓库内的 Modrinth 快照；完整数据为全部快照，选择时间范围后只显示对应区间。浏览量无法通过公开 API 获取。
      </p>
    </Reveal>
  );
}
