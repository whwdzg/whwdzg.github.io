/** Microsoft Store app card. */
import { ArrowRightRegular, OpenRegular } from '@fluentui/react-icons';
import { Link } from '../../lib/router';
import type { StoreApp } from '../../data/apps';
import { FluentIcon } from '../common/FluentIcon';
import '../../styles/apps.css';

export function StoreAppCard({ app, compact = false }: { app: StoreApp; compact?: boolean }) {
  const web = app.webUrl.startsWith('/')
    ? <Link className="store-app-card__web" to={app.webUrl}>打开网页版 <ArrowRightRegular aria-hidden /></Link>
    : <a className="store-app-card__web" href={app.webUrl} target="_blank" rel="noopener noreferrer">打开网页版 <OpenRegular aria-hidden /></a>;

  return (
    <article className={`store-app-card${compact ? ' store-app-card--compact' : ''}`} style={{ '--app-accent': app.accent } as React.CSSProperties}>
      <div className="store-app-card__head">
        <img src={app.icon} alt={`${app.name}图标`} width={56} height={56} loading="lazy" />
        <div>
          <p>{app.subtitle}</p>
          <h3>{app.name}</h3>
        </div>
        <span className="badge">{app.kind}</span>
      </div>
      <p className="store-app-card__desc">{app.description}</p>
      <ul className="store-app-card__features">
        {app.features.map((feature) => <li key={feature}>{feature}</li>)}
      </ul>
      <div className="store-app-card__actions">
        <a className="btn btn--primary btn--sm" href={app.storeUrl} target="_blank" rel="noopener noreferrer">
          <FluentIcon name="download" size={15} aria-hidden /> Microsoft Store
        </a>
        {web}
      </div>
    </article>
  );
}
