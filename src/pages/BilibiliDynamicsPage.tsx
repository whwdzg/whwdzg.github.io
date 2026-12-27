/** 哔哩哔哩动态 / Bilibili dynamics. */
import { useMemo, useState } from 'react';
import { CommentRegular, OpenRegular } from '@fluentui/react-icons';
import { BILIBILI_DYNAMICS, BILIBILI_PROFILE, BILIBILI_PROFILE_SYNCED_AT, type BilibiliDynamicForward } from '../data/bilibili-profile';
import { formatDate, formatDateTime, formatViews, relativeTime } from '../lib/format';
import { PageIntro } from '../components/layout/PageIntro';
import { BilibiliTabs } from '../components/bilibili/BilibiliTabs';
import { Reveal } from '../components/common/Reveal';
import { BilibiliStats } from '../components/bilibili/BilibiliStats';
import { BilibiliComments } from '../components/bilibili/BilibiliComments';
import { BilibiliDynamicText } from '../components/bilibili/BilibiliDynamicText';
import { StaleBadge, isSyncSourceStale } from '../components/common/StaleBadge';
import '../styles/bilibili-profile.css';

type DynamicFilter = 'text' | 'forward' | 'article' | 'video';

const DYNAMIC_FILTERS: Array<{ id: DynamicFilter; label: string }> = [
  { id: 'text', label: '图文' },
  { id: 'forward', label: '转发' },
  { id: 'article', label: '文章' },
  { id: 'video', label: '视频' },
];

function dynamicKind(dynamic: (typeof BILIBILI_DYNAMICS)[number]): DynamicFilter {
  if (dynamic.forward || dynamic.type === 'DYNAMIC_TYPE_FORWARD') return 'forward';
  if (dynamic.type === 'DYNAMIC_TYPE_ARTICLE') return 'article';
  if (dynamic.type === 'DYNAMIC_TYPE_AV' || dynamic.type === 'DYNAMIC_TYPE_PGC' || dynamic.type === 'DYNAMIC_TYPE_LIVE_RCMD') return 'video';
  return 'text';
}

function DynamicForward({ forward }: { forward: BilibiliDynamicForward }) {
  return (
    <div className="bili-dynamic-forward">
      <div className="bili-dynamic-forward__head">
        <a className="bili-dynamic-forward__author" href={forward.url || undefined} target="_blank" rel="noopener noreferrer">
          {forward.avatar && <img src={forward.avatar} alt="" width={22} height={22} loading="lazy" decoding="async" referrerPolicy="no-referrer" />}
          <strong>{forward.author}</strong>
        </a>
        <span className="bili-dynamic-forward__label">原动态</span>
        {forward.date && <span>{formatDate(forward.date)}</span>}
      </div>
      {forward.title && (
        <a className="bili-dynamic-forward__title" href={forward.url || undefined} target="_blank" rel="noopener noreferrer">
          {forward.title}
        </a>
      )}
      {forward.text && <BilibiliDynamicText dynamic={forward} className="bili-dynamic-forward__text" />}
      {forward.images.length > 0 && (
        <div className="bili-dynamic-forward__images">
          {forward.images.map((image, index) => (
            <a key={image.url} href={forward.url || undefined} target="_blank" rel="noopener noreferrer" aria-label={`查看原动态图片 ${index + 1}`}>
              <img src={image.url} alt="" width={image.width || 480} height={image.height || 480} loading="lazy" decoding="async" referrerPolicy="no-referrer" data-lightbox="on" />
            </a>
          ))}
        </div>
      )}
      {!forward.images.length && forward.cover && (
        <a className="bili-dynamic-forward__cover" href={forward.url || undefined} target="_blank" rel="noopener noreferrer">
          <img src={forward.cover} alt="" width={640} height={360} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
        </a>
      )}
    </div>
  );
}

export default function BilibiliDynamicsPage() {
  const stale = isSyncSourceStale('bilibili');
  const [activeFilters, setActiveFilters] = useState<Set<DynamicFilter>>(() => new Set(['text', 'forward']));
  const [openComments, setOpenComments] = useState<Set<string>>(() => new Set());
  const filterCounts = useMemo(() => {
    const counts: Record<DynamicFilter, number> = { text: 0, forward: 0, article: 0, video: 0 };
    for (const dynamic of BILIBILI_DYNAMICS) counts[dynamicKind(dynamic)] += 1;
    return counts;
  }, []);
  const filteredDynamics = useMemo(
    () => BILIBILI_DYNAMICS.filter((dynamic) => activeFilters.has(dynamicKind(dynamic))),
    [activeFilters],
  );
  const toggleFilter = (filter: DynamicFilter) => {
    setActiveFilters((current) => {
      const next = new Set(current);
      if (next.has(filter)) next.delete(filter);
      else next.add(filter);
      return next;
    });
  };
  const toggleComments = (id: string) => {
    setOpenComments((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  return (
    <div className="page page--bili-dynamics">
      <PageIntro
        eyebrow="BILIBILI · DYNAMICS"
        title="动态"
        lead="沧海水鱼在 B 站发布的近期动态。这里保留原文、三连 / 分享数据与评论快照；完整时间线请到 B 站空间查看。"
        meta={[
          { icon: 'comment', label: `${BILIBILI_DYNAMICS.length} 条近期动态` },
          { icon: 'person', label: BILIBILI_PROFILE.name },
          { icon: 'refresh', label: `同步于 ${relativeTime(BILIBILI_PROFILE_SYNCED_AT)}` },
        ]}
        actions={
          <a className="btn btn--primary btn--md" href="https://space.bilibili.com/588003657/dynamic" target="_blank" rel="noopener noreferrer">
            打开 B 站动态 <OpenRegular aria-hidden />
          </a>
        }
      />
      <div className={`container bili-subpage${stale ? ' is-stale' : ''}`}>
        <BilibiliTabs active="dynamics" />
        <div className="bili-stale-row"><StaleBadge source="bilibili" label="动态数据已过期" /></div>
        <div className="bili-dynamic-filters" role="group" aria-label="筛选动态类型">
          {DYNAMIC_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`chip ${activeFilters.has(filter.id) ? 'is-active' : ''}`}
              aria-pressed={activeFilters.has(filter.id)}
              onClick={() => toggleFilter(filter.id)}
            >
              {filter.label}
              <span>{filterCounts[filter.id]}</span>
            </button>
          ))}
          <span className="bili-dynamic-filters__count">显示 {filteredDynamics.length} / {BILIBILI_DYNAMICS.length}</span>
        </div>
        {filteredDynamics.length ? (
        <div className="bili-dynamic-list">
          {filteredDynamics.map((dynamic, index) => (
            <Reveal key={dynamic.id} delay={Math.min(index, 6) * 30}>
              <article className="bili-dynamic-card">
                <div className="bili-dynamic-card__head">
                  <div className="bili-dynamic-card__badges">
                    <a className="badge" href={dynamic.url} target="_blank" rel="noopener noreferrer">动态 #{dynamic.id}</a>
                    {dynamic.pinned && <span className="badge badge--pinned">置顶</span>}
                    {dynamic.forward && <span className="badge badge--muted bili-dynamic-card__forward-tag">转发</span>}
                  </div>
                  <span className="bili-dynamic-card__likes">{formatViews(dynamic.stats.like)} 赞</span>
                </div>
                {dynamic.text && <BilibiliDynamicText dynamic={dynamic} className="bili-dynamic-card__text" />}
                {dynamic.title && !dynamic.cover && (
                  <a className="bili-dynamic-title" href={dynamic.url} target="_blank" rel="noopener noreferrer">
                    {dynamic.title}
                  </a>
                )}
                {dynamic.cover && !dynamic.images.length && !dynamic.forward && (
                  <a className="bili-dynamic-cover" href={dynamic.url} target="_blank" rel="noopener noreferrer">
                    <img src={dynamic.cover} alt="" width={640} height={360} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                    {dynamic.title && <strong>{dynamic.title}</strong>}
                  </a>
                )}
                {dynamic.images.length > 0 && (
                  <div className="bili-dynamic-images">
                    {dynamic.images.map((image, imageIndex) => (
                      <a key={image.url} href={dynamic.url} target="_blank" rel="noopener noreferrer" aria-label={`查看动态图片 ${imageIndex + 1}`}>
                        <img src={image.url} alt="" width={image.width || 480} height={image.height || 480} loading="lazy" data-lightbox="on" referrerPolicy="no-referrer" />
                      </a>
                    ))}
                  </div>
                )}
                {dynamic.forward && <DynamicForward forward={dynamic.forward} />}
                <BilibiliStats stats={dynamic.stats} sourceUrl={dynamic.url} />
                <div className="bili-dynamic-card__foot">
                  <span>{dynamic.date ? `发布于 ${formatDate(dynamic.date)}` : '发布日期未记录'}</span>
                  <button type="button" className="bili-dynamic-card__toggle" aria-expanded={openComments.has(dynamic.id)} onClick={() => toggleComments(dynamic.id)}>
                    <CommentRegular aria-hidden />
                    {openComments.has(dynamic.id) ? '收起评论' : `查看评论 (${dynamic.stats.comment})`}
                  </button>
                </div>
                {openComments.has(dynamic.id) && (
                  <BilibiliComments comments={dynamic.comments} sourceUrl={dynamic.url} count={dynamic.stats.comment} />
                )}
              </article>
            </Reveal>
          ))}
        </div>
        ) : (
          <div className="bili-dynamic-empty">当前筛选下没有动态。</div>
        )}
        <p className="bili-subpage-note">
          <CommentRegular aria-hidden /> 动态来自 B 站公开接口快照，最近同步 {formatDateTime(BILIBILI_PROFILE_SYNCED_AT)}。共 {BILIBILI_DYNAMICS.length} 条动态。
        </p>
      </div>
    </div>
  );
}
