/** 哔哩哔哩个人主页 / Bilibili profile hub. */
import { ArrowRightRegular, ArrowSyncRegular, CalendarLtrRegular, MoviesAndTvRegular, OpenRegular, PlayRegular, StarRegular, VideoRegular } from '@fluentui/react-icons';
import { Link } from '../lib/router';
import { BILIBILI_PROFILE, BILIBILI_PROFILE_SYNCED_AT, BILIBILI_DYNAMICS, BILIBILI_FAVORITES, BILIBILI_BANGUMI, BILIBILI_DRAMA } from '../data/bilibili-profile';
import { videos } from '../data/videos';
import { formatDate, formatDateTime, formatViews, relativeTime } from '../lib/format';
import { BilibiliTabs } from '../components/bilibili/BilibiliTabs';
import { Reveal } from '../components/common/Reveal';
import { StaleBadge, isSyncSourceStale } from '../components/common/StaleBadge';
import { BilibiliDynamicText } from '../components/bilibili/BilibiliDynamicText';
import { BilibiliHistorySection } from '../components/bilibili/BilibiliHistorySection';
import '../styles/bilibili-profile.css';

export default function BilibiliProfilePage() {
  const stale = isSyncSourceStale('bilibili');
  const profile = BILIBILI_PROFILE;
  // 同一个 BVID 可能同时被直播回放与合集卡片引用；按 BVID 去重，只统计
  // 确实有播放量且可公开访问的影像，避免把合集卡片重复计入。
  const viewedVideos = new Map<string, (typeof videos)[number]>();
  for (const video of videos) {
    if (video.views == null || video.views < 0) continue;
    if (video.status !== 'public' && video.status !== 'live') continue;
    const key = video.bvid || `id:${video.id}`;
    if (!viewedVideos.has(key)) viewedVideos.set(key, video);
  }
  const archiveViews = [...viewedVideos.values()].reduce((sum, video) => sum + (video.views ?? 0), 0);
  const stats = [
    { label: '粉丝', value: formatViews(profile.fans), note: 'B 站公开数据' },
    { label: '关注', value: formatViews(profile.following), note: 'B 站公开数据' },
    { label: '获赞', value: formatViews(profile.likes), note: 'B 站公开数据' },
    { label: '视频', value: formatViews(profile.videos), note: 'B 站投稿数' },
    { label: '动态', value: formatViews(profile.opus), note: '已发布动态' },
    { label: '专栏', value: formatViews(profile.articles), note: 'B 站专栏' },
    { label: '归档播放', value: formatViews(archiveViews), note: `${viewedVideos.size} 条影像有播放数据` },
    { label: '等级', value: `Lv.${profile.level}`, note: 'B 站账号' },
  ];
  const recentVideos = videos.slice(0, 4);

  return (
    <div className="page page--bili-profile">
      <div className="container">
        <header className="bili-profile-hero">
          <div className="bili-profile-hero__cover" aria-hidden />
          <div className="bili-profile-hero__body">
            <div className="bili-profile-avatar-wrap">
              <img className="bili-profile-avatar" src={profile.avatar} alt={`${profile.name}的头像`} width={96} height={96} />
              {profile.avatarFrame && <img className="bili-profile-avatar-frame" src={profile.avatarFrame} alt="" width={136} height={136} aria-hidden />}
            </div>
            <div className="bili-profile-identity">
              <p className="eyebrow">BILIBILI · UID {profile.uid}</p>
              <div className="bili-profile-name-row">
                <h1>{profile.name}</h1>
                {profile.nameplate?.image && <img className="bili-profile-nameplate" src={profile.nameplate.image} alt={profile.nameplate.name || 'B 站小角标'} title={profile.nameplate.name || 'B 站小角标'} width={20} height={20} />}
                {profile.vip?.active && (profile.vip.image
                  ? <img className="bili-profile-vip-label" src={profile.vip.image} alt={profile.vip.label || '大会员'} title={profile.vip.label || '大会员'} width={69} height={20} />
                  : <span className="bili-profile-vip-text">{profile.vip.label || '大会员'}</span>)}
                {profile.official?.active && <span className="bili-profile-bolt bili-profile-bolt--official" title={profile.official.title || 'B 站认证'} aria-label={profile.official.title || 'B 站认证'}>⚡</span>}
                {profile.seniorMember && <span className="bili-profile-bolt bili-profile-bolt--senior" title="硬核会员" aria-label="硬核会员">⚡</span>}
              </div>
              <p className="bili-profile-sign">{profile.sign}</p>
              <div className="bili-profile-badges">
                <span>Lv.{profile.level}</span>
                <span>{formatViews(profile.fans)} 粉丝</span>
                <span>{profile.videos} 个视频</span>
                <span>{profile.opus} 条动态</span>
              </div>
            </div>
            <a className="btn btn--primary btn--md" href="https://space.bilibili.com/588003657" target="_blank" rel="noopener noreferrer">
              打开 B 站主页 <OpenRegular aria-hidden />
            </a>
          </div>
        </header>

        <BilibiliTabs active="profile" />

        <div className="bili-profile-sync">
          <ArrowSyncRegular className="bili-profile-sync__icon" aria-hidden />
          每天同步 · {formatDateTime(BILIBILI_PROFILE_SYNCED_AT)} · {relativeTime(BILIBILI_PROFILE_SYNCED_AT)}
          <StaleBadge source="bilibili" label="B 站数据已过期" />
        </div>

        <Reveal as="section" className={`bili-stat-grid${stale ? ' is-stale' : ''}`} aria-label="个人数据">
          {stats.map((stat) => (
            <div key={stat.label} className="bili-stat-card">
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
              <small>{stat.note}</small>
            </div>
          ))}
        </Reveal>

        <div className="bili-profile-layout">
          <div className="bili-profile-main">
            <Reveal as="section" className="article-card bili-announcement">
              <div className="article-card__head">
                <div>
                  <p className="eyebrow">ANNOUNCEMENT</p>
                  <h2>公告</h2>
                </div>
                <span className="badge">个人签名</span>
              </div>
              <p className="bili-announcement__text">{profile.sign}</p>
            </Reveal>

            <Reveal as="section" className="article-card bili-live-card">
              <div className="article-card__head">
                <div>
                  <p className="eyebrow">LIVE ROOM</p>
                  <h2>直播</h2>
                </div>
                <span className={`badge ${profile.live.active ? 'badge--accent' : ''}`}>
                  {profile.live.active ? '直播中' : '当前未开播'}
                </span>
              </div>
              <div className="bili-live">
                {profile.live.cover && <img src={profile.live.cover} alt="" loading="lazy" />}
                <div>
                  <strong>{profile.live.title || '暂无直播标题'}</strong>
                  <p>{profile.live.active ? `正在直播 · ${profile.live.online} 人在线` : '最近直播标题'} · 房间号 {profile.live.roomId}</p>
                </div>
                <a className="btn btn--ghost btn--sm" href={profile.live.url || 'https://live.bilibili.com/23655191'} target="_blank" rel="noopener noreferrer">
                  进入直播间 <OpenRegular aria-hidden />
                </a>
              </div>
            </Reveal>

            <Reveal as="section" className="article-card">
              <div className="article-card__head">
                <div>
                  <p className="eyebrow">RECENT VIDEOS</p>
                  <h2>最近视频</h2>
                </div>
                <Link className="text-link" to="/bilibili/videos/">全部视频 <ArrowRightRegular aria-hidden /></Link>
              </div>
              <div className="bili-recent-videos">
                {recentVideos.map((video) => (
                  <a key={video.id} href={video.url} target="_blank" rel="noopener noreferrer">
                    <img src={video.cover} alt="" loading="lazy" />
                    <span>{video.title}</span>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal as="section" className="article-card">
              <div className="article-card__head">
                <div>
                  <p className="eyebrow">RECENT DYNAMICS</p>
                  <h2>最近动态</h2>
                </div>
                <Link className="text-link" to="/bilibili/dynamics/">全部动态 <ArrowRightRegular aria-hidden /></Link>
              </div>
              <div className="bili-recent-dynamics">
                {BILIBILI_DYNAMICS.slice(0, 3).map((dynamic) => (
                  <a key={dynamic.id} href={dynamic.url} target="_blank" rel="noopener noreferrer">
                    <BilibiliDynamicText dynamic={dynamic} />
                    {dynamic.images[0] && <img className="bili-recent-dynamics__image" src={dynamic.images[0].url} alt="" loading="lazy" data-lightbox="on" />}
                    <small>{dynamic.date ? formatDate(dynamic.date) : '发布日期未记录'} · {formatViews(dynamic.likes)} 赞 <OpenRegular aria-hidden /></small>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="bili-profile-side">
            <div className="bili-side-card">
              <p className="eyebrow">EXPLORE</p>
              <h2>内容分区</h2>
              <Link to="/bilibili/videos/" className="bili-side-link">
                <PlayRegular aria-hidden />
                <span><strong>视频</strong><small>{videos.length} 条影像归档</small></span>
                <ArrowRightRegular aria-hidden />
              </Link>
              <Link to="/bilibili/dynamics/" className="bili-side-link">
                <CalendarLtrRegular aria-hidden />
                <span><strong>动态</strong><small>{BILIBILI_DYNAMICS.length} 条近期动态</small></span>
                <ArrowRightRegular aria-hidden />
              </Link>
              <Link to="/bilibili/columns/" className="bili-side-link">
                <OpenRegular aria-hidden />
                <span><strong>专栏</strong><small>{profile.articles} 篇 B 站专栏</small></span>
                <ArrowRightRegular aria-hidden />
              </Link>
              <Link to="/bilibili/live/" className="bili-side-link">
                <VideoRegular aria-hidden />
                <span><strong>直播</strong><small>{profile.live.active ? '正在直播' : '直播间与回放'}</small></span>
                <ArrowRightRegular aria-hidden />
              </Link>
              <Link to="/bilibili/favorites/" className="bili-side-link">
                <StarRegular aria-hidden />
                <span><strong>收藏夹</strong><small>{BILIBILI_FAVORITES.length} 个公开收藏夹</small></span>
                <ArrowRightRegular aria-hidden />
              </Link>
              <Link to="/bilibili/bangumi/" className="bili-side-link">
                <MoviesAndTvRegular aria-hidden />
                <span><strong>追番</strong><small>{BILIBILI_BANGUMI.length} 部番剧</small></span>
                <ArrowRightRegular aria-hidden />
              </Link>
              <Link to="/bilibili/drama/" className="bili-side-link">
                <VideoRegular aria-hidden />
                <span><strong>追剧</strong><small>{BILIBILI_DRAMA.length} 部影视</small></span>
                <ArrowRightRegular aria-hidden />
              </Link>
            </div>
            <p className="bili-profile-note">数据来自 B 站公开接口，由 GitHub Actions 每天自动同步；播放量为公开影像按 BVID 去重后的归档合计。</p>
          </aside>
        </div>
        <BilibiliHistorySection />
      </div>
    </div>
  );
}
