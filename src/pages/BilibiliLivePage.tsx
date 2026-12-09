/** 哔哩哔哩直播 / Bilibili live. */
import { Link } from '../lib/router';
import { ArrowRightRegular, OpenRegular, PlayRegular, VideoRegular } from '@fluentui/react-icons';
import { BILIBILI_PROFILE, BILIBILI_PROFILE_SYNCED_AT } from '../data/bilibili-profile';
import { videos } from '../data/videos';
import { formatDate, formatViews, relativeTime } from '../lib/format';
import { PageIntro } from '../components/layout/PageIntro';
import { BilibiliTabs } from '../components/bilibili/BilibiliTabs';
import { Reveal } from '../components/common/Reveal';
import { StaleBadge, isSyncSourceStale } from '../components/common/StaleBadge';
import '../styles/bilibili-profile.css';

export default function BilibiliLivePage() {
  const stale = isSyncSourceStale('bilibili');
  const live = BILIBILI_PROFILE.live;
  const replays = videos
    .filter((video) => video.status === 'live')
    .sort((a, b) => String(b.date ?? '').localeCompare(String(a.date ?? '')));
  const replayViews = replays.reduce((sum, video) => sum + (video.views ?? 0), 0);

  return (
    <div className="page page--bili-live">
      <PageIntro
        eyebrow="BILIBILI · LIVE"
        title="直播"
        lead="沧海水鱼的 B 站直播间与直播回放。开播状态、房间公告和回放归档都从公开数据同步。"
        meta={[
          { icon: 'tv', label: live.active ? '正在直播' : '当前未开播' },
          { icon: 'play', label: `${replays.length} 条直播回放` },
          { icon: 'refresh', label: `同步于 ${relativeTime(BILIBILI_PROFILE_SYNCED_AT)}` },
        ]}
        actions={
          <a className="btn btn--primary btn--md" href={live.url || 'https://live.bilibili.com/23655191'} target="_blank" rel="noopener noreferrer">
            进入直播间 <OpenRegular aria-hidden />
          </a>
        }
      />
      <div className={`container bili-subpage${stale ? ' is-stale' : ''}`}>
        <BilibiliTabs active="live" />
        <div className="bili-stale-row"><StaleBadge source="bilibili" label="直播数据已过期" /></div>

        <Reveal as="section" className={`bili-live-hero${live.active ? ' is-live' : ''}`} aria-label="直播间">
          <div className="bili-live-hero__cover">
            {live.cover ? (
              <img src={live.cover} alt="" width={960} height={540} loading="eager" decoding="async" />
            ) : (
              <div className="bili-live-hero__placeholder"><VideoRegular aria-hidden /></div>
            )}
            <span className={`bili-live-state${live.active ? ' is-live' : ''}`}>
              <i aria-hidden />
              {live.active ? '正在直播' : '当前未开播'}
            </span>
          </div>
          <div className="bili-live-hero__body">
            <p className="eyebrow">LIVE ROOM · {live.roomId || '23655191'}</p>
            <h2>{live.title || '来福日常~~'}</h2>
            <p className="bili-live-hero__lead">
              {live.active
                ? `直播间正在直播，当前 ${formatViews(live.online)} 人在线。`
                : '直播间目前未开播，可以先看看直播回放，或到 B 站关注开播提醒。'}
            </p>
            <div className="bili-live-facts">
              <span><strong>{live.active ? formatViews(live.online) : '—'}</strong><small>当前在线</small></span>
              <span><strong>{replays.length}</strong><small>回放归档</small></span>
              <span><strong>{formatViews(replayViews)}</strong><small>回放播放</small></span>
            </div>
            <div className="bili-live-hero__actions">
              <a className="btn btn--primary btn--md" href={live.url || 'https://live.bilibili.com/23655191'} target="_blank" rel="noopener noreferrer">
                <PlayRegular aria-hidden /> {live.active ? '进入直播' : '打开直播间'}
              </a>
              <Link className="btn btn--ghost btn--md" to="/bilibili/videos/">
                全部影像 <ArrowRightRegular aria-hidden />
              </Link>
            </div>
          </div>
        </Reveal>

        <section className="bili-live-replays" aria-labelledby="bili-live-replay-title">
          <div className="bili-section-head">
            <div>
              <p className="eyebrow">REPLAYS</p>
              <h2 id="bili-live-replay-title">直播回放</h2>
            </div>
            <Link className="text-link" to="/bilibili/videos/">
              查看全部 <ArrowRightRegular aria-hidden />
            </Link>
          </div>
          {replays.length ? (
            <div className="bili-live-replay-grid">
              {replays.map((video, index) => (
                <Reveal key={video.id} delay={Math.min(index, 6) * 40}>
                  <Link className="bili-live-replay" to={`/bilibili/videos/?video=${video.id}`}>
                    <div className="bili-live-replay__cover">
                      <img src={video.cover} alt="" width={320} height={180} loading="lazy" decoding="async" />
                      <span><PlayRegular aria-hidden /> 回放</span>
                    </div>
                    <div className="bili-live-replay__body">
                      <p>{formatDate(video.date)} · {formatViews(video.views ?? 0)} 播放</p>
                      <h3>{video.title}</h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="bili-dynamic-empty">暂时没有收录直播回放。</p>
          )}
        </section>

        <p className="bili-subpage-note">
          <VideoRegular aria-hidden /> 直播状态来自 B 站公开接口；回放来自站内影像归档。数据每天同步。
        </p>
      </div>
    </div>
  );
}
