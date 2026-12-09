/** 哔哩哔哩追番 / Bilibili bangumi. */
import { useMemo, useState } from 'react';
import { ArrowRightRegular, OpenRegular, PlayRegular, StarRegular } from '@fluentui/react-icons';
import { BILIBILI_BANGUMI, BILIBILI_PROFILE_SYNCED_AT } from '../data/bilibili-profile';
import { formatViews, relativeTime } from '../lib/format';
import { PageIntro } from '../components/layout/PageIntro';
import { BilibiliTabs } from '../components/bilibili/BilibiliTabs';
import { Reveal } from '../components/common/Reveal';
import { StaleBadge, isSyncSourceStale } from '../components/common/StaleBadge';
import '../styles/bilibili-profile.css';

export default function BilibiliBangumiPage() {
  const stale = isSyncSourceStale('bilibili');
  const [activeType, setActiveType] = useState('全部');
  const types = useMemo(() => ['全部', ...Array.from(new Set(BILIBILI_BANGUMI.map((item) => item.type)))], []);
  const filtered = useMemo(
    () => (activeType === '全部' ? BILIBILI_BANGUMI : BILIBILI_BANGUMI.filter((item) => item.type === activeType)),
    [activeType],
  );
  const scored = BILIBILI_BANGUMI.filter((item) => item.score != null);
  const averageScore = scored.length
    ? scored.reduce((sum, item) => sum + (item.score ?? 0), 0) / scored.length
    : 0;

  return (
    <div className="page page--bili-bangumi">
      <PageIntro
        eyebrow="BILIBILI · BANGUMI"
        title="订阅追番"
        lead="沧海水鱼的 B 站公开追番列表。封面、类型、集数、评分与追番人数来自 B 站公开接口。"
        meta={[
          { icon: 'tv', label: `${BILIBILI_BANGUMI.length} 部追番` },
          { icon: 'star', label: averageScore ? `平均 ${averageScore.toFixed(1)} 分` : '评分整理中' },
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
              <span>{type === '全部' ? BILIBILI_BANGUMI.length : BILIBILI_BANGUMI.filter((item) => item.type === type).length}</span>
            </button>
          ))}
        </div>

        {filtered.length ? (
          <div className="bili-bangumi-grid">
            {filtered.map((item, index) => (
              <Reveal as="article" key={`${item.seasonId}-${item.mediaId}`} delay={Math.min(index, 6) * 35} className="bili-bangumi-card">
                <a className="bili-bangumi-card__cover" href={item.url} target="_blank" rel="noopener noreferrer">
                  <img src={item.cover} alt="" width={320} height={420} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                  <span className="bili-bangumi-card__type">{item.type}</span>
                  {item.score != null && <span className="bili-bangumi-card__score"><StarRegular aria-hidden /> {item.score.toFixed(1)}</span>}
                </a>
                <div className="bili-bangumi-card__body">
                  <h2>{item.title}</h2>
                  <p>{item.newEp || (item.total ? `全 ${item.total} 话` : '集数待更新')}</p>
                  <div className="bili-bangumi-card__meta">
                    <span>{item.isFinish ? '已完结' : '连载中'}</span>
                    <span>{formatViews(item.follow)} 追番</span>
                  </div>
                  <a className="bili-bangumi-card__link" href={item.url} target="_blank" rel="noopener noreferrer">
                    去 B 站观看 <PlayRegular aria-hidden />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="bili-dynamic-empty">当前类型下没有追番。</p>
        )}

        <p className="bili-subpage-note">
          <ArrowRightRegular aria-hidden /> 追番列表来自 B 站公开接口，共 {BILIBILI_BANGUMI.length} 部；点击卡片前往 B 站观看。
        </p>
      </div>
    </div>
  );
}
