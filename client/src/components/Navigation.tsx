import { NavLink } from 'react-router-dom';
import { strings } from '../lib/strings.ts';

const links = [
  { to: '/', icon: 'bi-house-fill', label: strings.nav.practice },
  { to: '/canciones', icon: 'bi-music-note-beamed', label: strings.nav.songs },
  { to: '/historial', icon: 'bi-clock-history', label: strings.nav.history },
  { to: '/configuracion', icon: 'bi-gear-fill', label: strings.nav.configuration },
];

export function Navigation() {
  return (
    <nav className="app-nav">
      <div className="app-brand d-none d-md-flex">
        <img src="/logo.svg" alt="" width="36" height="36" />
        <span>{strings.appName}</span>
      </div>
      {links.map(({ to, icon, label }) => (
        <NavLink key={to} to={to} className="app-link">
          <i className={`bi ${icon}`} aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
