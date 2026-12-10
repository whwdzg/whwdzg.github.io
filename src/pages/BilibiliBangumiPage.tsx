/** 哔哩哔哩追番 / Bilibili bangumi and external Bangumi subjects. */
import { useMemo, useState } from 'react';
import { OpenRegular, PlayRegular, StarRegular } from '@fluentui/react-icons';
import { BILIBILI_BANGUMI, BILIBILI_PROFILE_SYNCED_AT } from '../data/bilibili-profile';
import { BANGUMI_EXTERNAL } from '../data/bangumi-external';
import { formatViews, relativeTime } from '../lib/format';
import { PageIntro } from '../components/layout/PageIntro';
import { BilibiliTabs } from '../components/bilibili/BilibiliTabs';
import { Reveal } from '../components/common/Reveal';
import { StaleBadge, isSyncSourceStale } from '../components/common/StaleBadge';
import '../styles/bilibili-profile.css';

interface BangumiCard {
  key: string;
  title: string;
  originalTitle: string;
  cover: string;
  url: string;
  filterType: string;
  format: string;
  score: number | null;
  total: number;
  newEp: string;
  follow: number;
  isFinish: boolean;
  external: boolean;
  rank: number | null;
}

const normalizedTitle = (value: string) => value.normalize('NFKC').toLowerCase().replace(/[\s\-_:：!！?？·・.,，。~～'"“”‘’()（）\[\]【】]/g, '');

export default function BilibiliBangumiPage() {
  const stale = isSyncSourceStale('bilibili');
  const [activeType, setActiveType] = useState('全部');
  const cards = useMemo<BangumiCard[]>(() => {
    const bili = BILIBILI_BANGUMI.map((item) => ({
      key: `bili-${item.seasonId}-${item.mediaId}`,
      title: item.title,
      originalTitle: '',
      cover: item.cover,
      url: item.url,
      filterType: item.type,
      format: item.type,
      score: item.score,
      total: item.total,
      newEp: item.newEp,
      follow: item.follow,
      isFinish: item.isFinish,
      external: false,
      rank: null,
    }));
    const biliTitles = new Set(bili.map((item) => normalizedTitle(item.title)));
    const external = BANGUMI_EXTERNAL.filter((item) => !biliTitles.has(normalizedTitle(item.title))).map((item) => ({
      key: `bgm-${item.id}`,
      title: item.title,
      originalTitle: item.originalTitle,
      cover: item.cover,
      url: item.url,
      filterType: '站外',
      format: item.type,
      score: item.score,
      total: item.total ?? 1,
      newEp: item.total ? `全 ${item.total} 话` : '',
      follow: item.votes,
      isFinish: true,
      external: true,
      rank: item.rank,
    }));
    return [...bili, ...external];
  }, []);
  const types = useMemo(
    () => ['全部', ...Array.from(new Set(cards.map((item) => item.filterType)))],
    [cards],
  );
  const filtered = useMemo(
    () => (activeType === '全部' ? cards : cards.filter((item) => item.filterType === activeType)),
    [activeType, cards],
  );
  const scored = cards.filter((item) => item.score != null);
  const averageScore = scored.length
    ? scored.reduce((sum, item) => sum + (item.score ?? 0), 0) / scored.length
    : 0;

  return (
    <div className="page page--bili-bangumi">
      <PageIntro
        eyebrow="BILIBILI · BANGUMI"
        title="追番"
        lead="B 站追番列表与站外补充条目。B 站条目显示站内评分，站外条目使用 Bangumi 的封面、评分与页面。"
        meta={[
          { icon: 'tv', label: `${BILIBILI_BANGUMI.length} 部 B 站追番` },
          { icon: 'star', label: `${cards.filter((item) => item.external).length} 部站外` },
          { icon: 'refresh', label: `同步于 ${relativeTime(BILIBILI_PROFILE_SYNCED_AT)}` },
        ]}
        actions={
          <a className="btn btn--primary btn--md" href="https://space.bilibili.com/588003657/bangumi" target="_blank" rel="noopener noreferrer">
            打开 B 站追番 <OpenRegular aria-hidden />
          </a>
        }
      />
      <div className={`container bili-subpage${stale ? ' is-stale' : ''}`}>
        <BilibiliTabs active="bangumi" />
        <div className="bili-stale-row"><StaleBadge source="bilibili" label="追番数据已过期" /></div>

        <div className="bili-bangumi-toolbar" role="group" aria-label="按类型筛选追番">
          {types.map((type) => (
            <button
              key={type}
              type="button"
              className={`chip ${activeType === type ? 'is-active' : ''}`}
              aria-pressed={activeType === type}
              onClick={() => setActiveType(type)}
            >
              {type}
              <span>{type === '全部' ? cards.length : cards.filter((item) => item.filterType === type).length}</span>
            </button>
          ))}
          <span className="bili-bangumi-average">{averageScore ? `平均 ${averageScore.toFixed(1)} 分` : ''}</span>
        </div>

        {filtered.length ? (
          <div className="bili-bangumi-grid">
            {filtered.map((item, index) => (
              <Reveal as="article" key={item.key} delay={Math.min(index, 6) * 35} className="bili-bangumi-card">
                <a className="bili-bangumi-card__cover" href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.cover ? <img src={item.cover} alt="" width={320} height={420} loading="lazy" decoding="async" referrerPolicy="no-referrer" /> : <span className="bili-bangumi-card__placeholder">Bangumi</span>}
                  <span className="bili-bangumi-card__type">{item.format}</span>
                  {item.external && <span className="bili-bangumi-card__external">站外</span>}
                  {item.score != null && (
                    <span className="bili-bangumi-card__score" title={item.external ? 'Bangumi 评分' : 'B 站评分'}>
                      <StarRegular aria-hidden /> {item.score.toFixed(1)}
                    </span>
                  )}
                </a>
                <div className="bili-bangumi-card__body">
                  <h2>{item.title}</h2>
                  {item.external && item.originalTitle && <p className="bili-bangumi-card__original">{item.originalTitle}</p>}
                  <p>{item.newEp || (item.total ? `全 ${item.total} 话` : '集数待更新')}</p>
                  <div className="bili-bangumi-card__meta">
                    <span>{item.external ? 'Bangumi' : item.isFinish ? '已完结' : '连载中'}</span>
                    <span>{formatViews(item.follow)} {item.external ? '评分人数' : '追番'}</span>
                    {item.rank != null && <span>#{item.rank}</span>}
                  </div>
                  <a className="bili-bangumi-card__link" href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.external ? '去 Bangumi 查看' : '去 B 站观看'} {item.external ? <OpenRegular aria-hidden /> : <PlayRegular aria-hidden />}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="bili-dynamic-empty">当前类型下没有追番。</p>
        )}
      </div>
    </div>
  );
}
