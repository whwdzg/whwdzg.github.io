/** 获取 App / Microsoft Store apps. */
import { OpenRegular } from '@fluentui/react-icons';
import { MICROSOFT_STORE_APPS } from '../data/apps';
import { PageIntro } from '../components/layout/PageIntro';
import { StoreAppCard } from '../components/apps/StoreAppCard';
import { Reveal } from '../components/common/Reveal';
import '../styles/apps.css';

const INSTALL_STEPS = [
  { step: '01', title: '打开 Microsoft Store', text: '点击应用卡片上的 Microsoft Store 按钮，系统会打开对应的商店详情页。' },
  { step: '02', title: '登录 Microsoft 账号', text: '首次安装需要登录 Windows 使用的 Microsoft 账号。' },
  { step: '03', title: '获取并安装', text: '点击「获取」或「安装」，等待下载完成后从开始菜单启动。' },
];

export default function AppsPage() {
  return (
    <div className="page page--apps">
      <PageIntro
        eyebrow="APPS · MICROSOFT STORE"
        title="获取 App"
        lead="水鱼 Blog、Asteria Player 与 Paligraph Canvas 已上架 Microsoft Store。可以直接安装 Windows 应用，也可以继续使用网页版。"
        meta={[
          { icon: 'download', label: `${MICROSOFT_STORE_APPS.length} 个应用` },
          { icon: 'grid', label: 'Windows 10 / 11' },
          { icon: 'external', label: 'Microsoft Store' },
        ]}
        actions={
          <a className="btn btn--primary btn--md" href={`https://apps.microsoft.com/detail/${MICROSOFT_STORE_APPS[0].productId}?hl=zh-cn&gl=CN`} target="_blank" rel="noopener noreferrer">
            打开 Microsoft Store <OpenRegular aria-hidden />
          </a>
        }
      />
      <div className="container store-page">
        <div className="store-app-grid">
          {MICROSOFT_STORE_APPS.map((app, index) => (
            <Reveal key={app.id} delay={index * 60}>
              <StoreAppCard app={app} />
            </Reveal>
          ))}
        </div>

        <Reveal as="section" className="article-card store-page-panel">
          <p className="eyebrow">INSTALL</p>
          <h2>在 Windows 上安装</h2>
          <p className="store-page-lead">
            Microsoft Store 版本适合希望从开始菜单直接启动的用户；需要跨设备或不想安装时，仍可直接打开网页版。
          </p>
          <div className="store-install-grid">
            {INSTALL_STEPS.map((item) => (
              <div className="store-install-step" key={item.step}>
                <strong>{item.step}</strong>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <p className="store-note">
            Microsoft Store 链接指向官方商店；应用详情、版本与系统要求以商店页面为准。
          </p>
        </Reveal>
      </div>
    </div>
  );
}
