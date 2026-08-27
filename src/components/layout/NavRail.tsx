import { NavLink } from 'react-router-dom';
import './NavRail.css';

interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
}

const items: NavItem[] = [
  {
    to: '/',
    label: 'Grid',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    to: '/map',
    label: 'Map',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9 3 3 5.5v15L9 18l6 2.5 6-2.5v-15L15 5.5 9 3Z" />
        <path d="M9 3v15" />
        <path d="M15 5.5v15" />
      </svg>
    ),
  },
  {
    to: '/watchlist',
    label: 'Watch',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    to: '/alerts',
    label: 'Alerts',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 3 2 19h20L12 3Z" />
        <path d="M12 10v4" />
        <path d="M12 17h.01" />
      </svg>
    ),
  },
];

export default function NavRail() {
  return (
    <nav className="nav-rail">
      <div className="nav-rail__mark" aria-hidden="true">
        <span>IB</span>
      </div>
      <ul className="nav-rail__list">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-rail__item${isActive ? ' is-active' : ''}`}
            >
              <span className="nav-rail__icon">{item.icon}</span>
              <span className="nav-rail__label">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="nav-rail__foot eyebrow">v0.9</div>
    </nav>
  );
}
