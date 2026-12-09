/** 哔哩哔哩收藏夹 / Bilibili favorites. */
import { ArrowRightRegular, OpenRegular, StarRegular } from '@fluentui/react-icons';
import { BILIBILI_FAVORITES, BILIBILI_PROFILE_SYNCED_AT } from '../data/bilibili-profile';
import { formatViews, relativeTime } from '../lib/format';
import { PageIntro } from '../components/layout/PageIntro';
import { BilibiliTabs } from '../components/bilibili/BilibiliTabs';
import { Reveal } from '../components/common/Reveal';
import { StaleBadge, isSyncSourceStale } from '../components/common/StaleBadge';
import '../styles/bilibili-profile.css';

export default function BilibiliFavoritesPage() {
  const stale = isSyncSourceStale('bilibili');
  const total = BILIBILI_FAVORITES.reduce((sum, folder) => sum + folder.count, 0);

  return (
    <div className="page page--bili-favorites">
      <PageIntro
        eyebrow="BILIBILI · FAVORITES"
        title="收藏夹"
        lead="沧海水鱼在 B 站公开的收藏夹。这里展示每个收藏夹的封面、数量与部分内容预览，完整列表可以前往 B 站查看。"
        meta={[
          { icon: 'heart', label: `${BILIBILI_FAVORITES.length} 个收藏夹` },
          { icon: 'play', label: `${formatViews(total)} 条收藏` },
          { icon: 'refresh', label: `同步于 ${relativeTime(BILIBILI_PROFILE_SYNCED_AT)}` },
        ]}
        actions={
          <a className="btn btn--primary btn--md" href="https://space.bilibili.com/588003657/favlist" target="_blank" rel="noopener noreferrer">
            打开 B 站收藏夹 <OpenRegular aria-hidden />
          </a>
        }
      />
      <div className={`container bili-subpage${stale ? ' is-stale' : ''}`}>
        <BilibiliTabs active="favorites" />
        <div className="bili-stale-row"><StaleBadge source="bilibili" label="收藏夹数据已过期" /></div>

        {BILIBILI_FAVORITES.length ? (
          <div className="bili-favorites-grid">
            {BILIBILI_FAVORITES.map((folder, index) => (
              <Reveal as="article" key={folder.id} delay={Math.min(index, 6) * 45} className="bili-favorite-card">
                <a className="bili-favorite-card__cover" href={folder.url} target="_blank" rel="noopener noreferrer">
                  {folder.cover && <img src={folder.cover} alt="" width={640} height={360} loading="lazy" decoding="async" referrerPolicy="no-referrer" />}
                  <span className="bili-favorite-card__count"><StarRegular aria-hidden /> {folder.count}</span>
                </a>
                <div className="bili-favorite-card__body">
                  <p className="eyebrow">FAVORITE · {folder.id}</p>
                  <h2>{folder.title}</h2>
                  {folder.intro && <p className="bili-favorite-card__intro">{folder.intro}</p>}
                  {folder.medias.length > 0 && (
                    <div className="bili-favorite-card__thumbs" aria-label={`${folder.title} 内容预览`}>
                      {folder.medias.slice(0, 4).map((media) => (
                        <a key={media.id} href={media.url} target="_blank" rel="noopener noreferrer" title={media.title}>
                          <img src={media.cover} alt="" width={160} height={90} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                        </a>
                      ))}
                    </div>
                  )}
                  <div className="bili-favorite-card__foot">
                    <span>{formatViews(folder.count)} 条内容</span>
                    <a href={folder.url} target="_blank" rel="noopener noreferrer">
                      在 B 站查看 <ArrowRightRegular aria-hidden />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="bili-dynamic-empty">暂时没有读取到公开收藏夹。</p>
        )}

        <p className="bili-subpage-note">
          <StarRegular aria-hidden /> 收藏夹封面与预览来自 B 站公开接口；页面只缓存前 20 条，完整内容请前往 B 站。
        </p>
      </div>
    </div>
  );
}
