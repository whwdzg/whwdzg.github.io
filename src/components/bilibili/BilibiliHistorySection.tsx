/** 哔哩哔哩历史数据 / Bilibili snapshot trend section. */
import { useMemo, useState } from 'react';
import { ChevronDownRegular } from '@fluentui/react-icons';
import { BILIBILI_HISTORY, type BilibiliHistoryPoint } from '../../data/bilibili-history';
import { formatDateTime, formatViews } from '../../lib/format';

type MetricId = 'views' | 'fans' | 'likes' | 'following' | 'videos' | 'opus' | 'articles';
type RangeDays = 7 | 30 | 90 | 0;

const METRICS: Array<{ id: MetricId; label: string; color: string }> = [
  { id: 'views', label: '播放量', color: 'var(--accent)' },
  { id: 'fans', label: '粉丝', color: '#35c07a' },
  { id: 'likes', label: '获赞', color: '#e25b7a' },
  { id: 'following', label: '关注', color: '#8b5cf6' },
  { id: 'videos', label: '视频', color: '#0ea5e9' },
  { id: 'opus', label: '动态', color: '#f59e0b' },
  { id: 'articles', label: '专栏', color: '#14b8a6' },
];

const RANGES: Array<{ days: RangeDays; label: string }> = [
  { days: 7, label: '7 天' },
  { days: 30, label: '30 天' },
  { days: 90, label: '90 天' },
  { days: 0, label: '全部' },
];

function dayTime(date: string): number {
  return new Date(`${date}T00:00:00+08:00`).getTime();
}

function dateTime(date: string): string {
  return new Intl.DateTimeFormat('zh-CN', { month: '2-digit', day: '2-digit' }).format(new Date(dayTime(date)));
}

function signedDelta(value: number): string {
  if (!value) return '0';
  return `${value > 0 ? '+' : '-'}${formatViews(Math.abs(value))}`;
}

function formatAxis(value: number): string {
  if (value >= 10_000) return formatViews(value);
  return value.toLocaleString('zh-CN', { maximumFractionDigits: value >= 100 ? 1 : 2 });
}

export function BilibiliHistorySection() {
  const [metricId, setMetricId] = useState<MetricId>('views');
  const [rangeDays, setRangeDays] = useState<RangeDays>(30);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const metric = METRICS.find((item) => item.id === metricId) ?? METRICS[0];

  const allPoints = useMemo(() => {
    const sorted = [...BILIBILI_HISTORY].sort((a, b) => a.date.localeCompare(b.date));
    return sorted.map((point, index) => ({
      ...point,
      value: point[metricId],
      delta: index ? point[metricId] - sorted[index - 1][metricId] : 0,
    }));
  }, [metricId]);

  const points = useMemo(() => {
    if (!rangeDays || !allPoints.length) return allPoints;
    const latest = dayTime(allPoints[allPoints.length - 1].date);
    const cutoff = latest - (rangeDays - 1) * 86_400_000;
    return allPoints.filter((point) => dayTime(point.date) >= cutoff);
  }, [allPoints, rangeDays]);

  const changes = useMemo(() => points.filter((point) => point.delta !== 0), [points]);
  const first = points[0];
  const last = points[points.length - 1];

  const chart = useMemo(() => {
    if (!points.length) return null;
    const width = 720;
    const height = 248;
    const left = 58;
    const right = 20;
    const top = 18;
    const bottom = 30;
    const values = points.map((point) => point.value);
    const rawMin = Math.min(...values);
    const rawMax = Math.max(...values);
    const rawSpan = rawMax - rawMin;
    const padding = rawSpan > 0 ? rawSpan * 0.12 : Math.max(1, rawMax * 0.04);
    const min = Math.max(0, rawMin - padding);
    const max = rawMax + padding;
    const span = Math.max(1, max - min);
    const timeStart = dayTime(points[0].date);
    const timeEnd = dayTime(points[points.length - 1].date);
    const x = (point: BilibiliHistoryPoint) => {
      const percent = timeEnd === timeStart ? 0.5 : (dayTime(point.date) - timeStart) / (timeEnd - timeStart);
      return left + percent * (width - left - right);
    };
    const y = (value: number) => height - bottom - ((value - min) / span) * (height - top - bottom);
    const vertices = points.map((point) => ({ ...point, x: x(point), y: y(point.value) }));
    const line = vertices.map((point, index) => `${index ? 'L' : 'M'}${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ');
    const area = `${line} L${vertices[vertices.length - 1].x.toFixed(1)},${height - bottom} L${vertices[0].x.toFixed(1)},${height - bottom} Z`;
    const ticks = [0, 0.5, 1].map((ratio) => ({ value: min + span * ratio, y: y(min + span * ratio) }));
    const labels = points.length <= 2 ? points : [points[0], points[Math.floor((points.length - 1) / 2)], points[points.length - 1]];
    const delta = (last?.value ?? 0) - (first?.value ?? 0);
    return { width, height, left, right, top, bottom, line, area, vertices, ticks, labels, delta, x, y };
  }, [points, first, last]);

  if (!BILIBILI_HISTORY.length) {
    return (
      <section className="article-card bili-history" aria-labelledby="bili-history-title">
        <p className="eyebrow">DATA TRENDS</p>
        <h2 id="bili-history-title">数据趋势</h2>
        <p className="bili-history__empty">暂无历史快照，下一次同步后会开始记录。</p>
      </section>
    );
  }

  return (
    <section className="article-card bili-history" aria-labelledby="bili-history-title">
      <div className="bili-history__head">
        <div>
          <p className="eyebrow">DATA TRENDS</p>
          <h2 id="bili-history-title">数据趋势</h2>
          <p className="bili-history__intro">根据每次同步抓取到的快照绘制；选择指标与时间范围查看变化。</p>
        </div>
        <div className="bili-history__summary">
          <span>{metric.label}</span>
          <strong>{last ? formatViews(last.value) : '—'}</strong>
          <small className={(chart?.delta ?? 0) >= 0 ? 'is-up' : 'is-down'}>
            区间 {signedDelta(chart?.delta ?? 0)}
          </small>
        </div>
      </div>

      <div className="bili-history__metric-tabs" role="group" aria-label="趋势指标">
        {METRICS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chip ${metricId === item.id ? 'is-active' : ''}`}
            aria-pressed={metricId === item.id}
            onClick={() => setMetricId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="bili-history__range-row">
        <span>时间范围</span>
        <div className="bili-history__ranges" role="group" aria-label="趋势时间范围">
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
      </div>

      <div className="bili-history__chart-card">
        <div className="bili-history__chart-head">
          <strong>{metric.label}</strong>
          <span>{first?.date} → {last?.date}</span>
        </div>
        {chart && (
          <svg
            className="bili-history__chart"
            viewBox={`0 0 ${chart.width} ${chart.height}`}
            role="img"
            aria-label={`${metric.label}历史趋势，${first?.date} 至 ${last?.date}，共 ${points.length} 个快照`}
          >
            {chart.ticks.map((tick) => (
              <g key={`${tick.value}-${tick.y}`}>
                <line x1={chart.left} x2={chart.width - chart.right} y1={tick.y} y2={tick.y} className="bili-history__grid" />
                <text x={chart.left - 8} y={tick.y + 4} textAnchor="end" className="bili-history__axis-label">{formatAxis(tick.value)}</text>
              </g>
            ))}
            <path d={chart.area} fill={metric.color} opacity="0.1" />
            <path d={chart.line} fill="none" stroke={metric.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {chart.vertices.map((point) => (
              <circle key={point.date} cx={point.x} cy={point.y} r="3.2" fill={metric.color} stroke="var(--surface)" strokeWidth="1.5">
                <title>{point.date} · {metric.label} {formatViews(point.value)} · 变化 {signedDelta(point.delta)}</title>
              </circle>
            ))}
            {chart.labels.map((point) => (
              <text key={`label-${point.date}`} x={chart.x(point)} y={chart.height - 8} textAnchor="middle" className="bili-history__axis-label">
                {dateTime(point.date)}
              </text>
            ))}
          </svg>
        )}
        <div className="bili-history__chart-foot">
          <span>{points.length} 个快照</span>
          <span>最后同步 {last ? formatDateTime(last.syncedAt) : '—'}</span>
        </div>
      </div>

      <button
        type="button"
        className="bili-history__details-toggle"
        aria-expanded={detailsOpen}
        aria-controls="bili-history-details"
        onClick={() => setDetailsOpen((open) => !open)}
      >
        <span>{detailsOpen ? '收起详细数据' : '展开详细数据'} <small>{changes.length} 天有变化</small></span>
        <ChevronDownRegular aria-hidden />
      </button>
      {detailsOpen && (
        <div id="bili-history-details" className="bili-history__details">
          <div className="bili-history__details-head">
            <span>日期</span>
            <span>{metric.label}</span>
            <span>变化</span>
          </div>
          {changes.length ? (
            <div className="bili-history__detail-list">
              {changes.map((point) => (
                <div className="bili-history__detail-row" key={point.date}>
                  <span>{point.date}</span>
                  <strong>{formatViews(point.value)}</strong>
                  <span className={point.delta > 0 ? 'is-up' : 'is-down'}>{signedDelta(point.delta)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="bili-history__empty">所选范围内没有数据变化。</p>
          )}
        </div>
      )}
    </section>
  );
}
