/** 哔哩哔哩追剧 / Bilibili drama and film follows. */
import { useMemo, useState } from 'react';
import { OpenRegular, PlayRegular, TvRegular } from '@fluentui/react-icons';
import { BILIBILI_DRAMA, BILIBILI_PROFILE_SYNCED_AT } from '../data/bilibili-profile';
import { formatViews, relativeTime } from '../lib/format';
import { BILI_SORT_OPTIONS, compareBiliTitle, compareNullableScore, type BiliSortDirection, type BiliSortMode } from '../lib/bili-sort';
import { PageIntro } from '../components/layout/PageIntro';
import { BilibiliTabs } from '../components/bilibili/BilibiliTabs';
import { Select } from '../components/common/Select';
import { Reveal } from '../components/common/Reveal';
import { StaleBadge, isSyncSourceStale } from '../components/common/StaleBadge';
import '../styles/bilibili-profile.css';

export default function BilibiliDramaPage() {
  const stale = isSyncSourceStale('bilibili');
  const [activeType, setActiveType] = useState('全部');
  const [sortMode, setSortMode] = useState<BiliSortMode>('pinyin');
  const [sortDirection, setSortDirection] = useState<BiliSortDirection>('asc');
  const types = useMemo(() => ['全部', ...Array.from(new Set(BILIBILI_DRAMA.map((item) => item.type)))], []);
  const filtered = useMemo(
    () => (activeType === '全部' ? BILIBILI_DRAMA : BILIBILI_DRAMA.filter((item) => item.type === activeType)),
    [activeType],
  );
  const scored = BILIBILI_DRAMA.filter((item) => item.score != null);
  const averageScore = scored.length
    ? scored.reduce((sum, item) => sum + (item.score ?? 0), 0) / scored.length
    : 0;
  const sourceOrder = useMemo(() => new Map(BILIBILI_DRAMA.map((item, index) => [`${item.seasonId}-${item.mediaId}`, index])), []);
  const visible = useMemo(() => {
    const items = [...filtered];
    items.sort((a, b) => {
      if (sortMode === 'pinyin') return compareBiliTitle(a.title, b.title) * (sortDirection === 'asc' ? 1 : -1);
      if (sortMode === 'source') {
        const ai = sourceOrder.get(`${a.seasonId}-${a.mediaId}`) ?? 0;
        const bi = sourceOrder.get(`${b.seasonId}-${b.mediaId}`) ?? 0;
        return (ai - bi) * (sortDirection === 'asc' ? 1 : -1);
      }
      if (sortMode === 'bgmScore') return 0;
      return compareNullableScore(a.score, b.score, sortDirection);
    });
    return items;
  }, [filtered, sortMode, sortDirection, sourceOrder]);
  const changeSort = (mode: BiliSortMode) => {
    setSortMode(mode);
    setSortDirection(mode === 'pinyin' || mode === 'source' ? 'asc' : 'desc');
  };

  return (
    <div className="page page--bili-drama">
      <PageIntro
        eyebrow="BILIBILI · DRAMA"
        title="追剧"
        lead="B 站公开的电视剧、电影、综艺与纪录片追剧列表。封面、类型、集数与评分来自 B 站公开接口。"
        meta={[
          { icon: 'tv', label: `${BILIBILI_DRAMA.length} 部追剧` },
          { icon: 'star', label: averageScore ? `平均 ${averageScore.toFixed(1)} 分` : '评分整理中' },
          { icon: 'refresh', label: `同步于 ${relativeTime(BILIBILI_PROFILE_SYNCED_AT)}` },
        ]}
        actions={
          <a className="btn btn--primary btn--md" href="https://space.bilibili.com/588003657/bangumi" target="_blank" rel="noopener noreferrer">
            打开 B 站追剧 <OpenRegular aria-hidden />
          </a>
        }
      />
      <div className={`container bili-subpage${stale ? ' is-stale' : ''}`}>
        <BilibiliTabs active="drama" />
        <div className="bili-stale-row"><StaleBadge source="bilibili" label="追剧数据已过期" /></div>

        <div className="bili-bangumi-toolbar">
          <div className="bili-bangumi-filter select-field">
            <span>筛选</span>
            <Select
              value={activeType}
              options={types.map((type) => ({
                value: type,
                label: type === '全部' ? '全部' : type,
                count: type === '全部' ? BILIBILI_DRAMA.length : BILIBILI_DRAMA.filter((item) => item.type === type).length,
              }))}
              onChange={setActiveType}
              ariaLabel="按类型筛选追剧"
            />
          </div>
          <span className="bili-bangumi-average">{averageScore ? `平均 ${averageScore.toFixed(1)} 分` : ''}</span>
          <div className="bili-bangumi-sort">
            <label htmlFor="drama-sort">排序</label>
            <select id="drama-sort" value={sortMode} onChange={(event) => changeSort(event.target.value as BiliSortMode)}>
              {BILI_SORT_OPTIONS.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
            </select>
            <button type="button" onClick={() => setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'))} aria-label={sortDirection === 'asc' ? '切换为降序' : '切换为升序'}>
              {sortDirection === 'asc' ? '升序 ↑' : '降序 ↓'}
            </button>
          </div>
        </div>

        {visible.length ? (
          <div className="bili-bangumi-grid">
            {visible.map((item, index) => (
              <Reveal as="article" key={`${item.seasonId}-${item.mediaId}`} delay={Math.min(index, 6) * 35} className="bili-bangumi-card">
                <a className="bili-bangumi-card__cover" href={item.url} target="_blank" rel="noopener noreferrer">
                  <img src={item.cover} alt="" width={320} height={420} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                  <span className="bili-bangumi-card__type">{item.type}</span>
                  {item.score != null && <span className="bili-bangumi-card__score"><TvRegular aria-hidden /> {item.score.toFixed(1)}</span>}
                </a>
                <div className="bili-bangumi-card__body">
                  <h2>{item.title}</h2>
                  <p>{item.newEp || (item.total ? `全 ${item.total} 话` : '集数待更新')}</p>
                  <div className="bili-bangumi-card__meta">
                    <span>{item.isFinish ? '已完结' : '连载中'}</span>
                    <span>{formatViews(item.follow)} 追剧</span>
                  </div>
                  <a className="bili-bangumi-card__link" href={item.url} target="_blank" rel="noopener noreferrer">
                    去 B 站观看 <PlayRegular aria-hidden />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="bili-dynamic-empty">当前类型下没有追剧。</p>
        )}
      </div>
    </div>
  );
}
