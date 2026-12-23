import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { CloseIcon, MenuIcon } from './Icons';
import './Navbar.css';

const NAV_ITEMS = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="#top" className="brand-link" onClick={handleLinkClick}>
          <span className="brand-monogram" aria-hidden="true">
            {PROFILE.monogram}
          </span>
          <span className="brand-meta">
            <span className="brand-name">{PROFILE.name}</span>
            <span className="brand-sub">B.Tech IT · MITS · 2029</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#contact" className="header-cta">
            Contact
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-panel" className="mobile-nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={handleLinkClick}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
