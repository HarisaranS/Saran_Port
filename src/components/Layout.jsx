import { useState } from 'react';
import { flushSync } from 'react-dom';
import { NavLink, useLocation } from 'react-router-dom';
import { profile } from '../data/portfolioData';

const navItems = [
  { to: '/home', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/achievements', label: 'Credentials' },
  { to: '/ctf-wins', label: 'Awards' },
  { to: '/resume', label: 'About' },
  { to: '/writeups', label: 'Journal' },
];

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const isHome = pathname === '/home' || pathname === '/';
  const [light, setLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    const nextLight = !light;
    const updateTheme = () => {
      document.documentElement.setAttribute('data-theme', nextLight ? 'light' : 'dark');
      flushSync(() => setLight(nextLight));
    };

    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(updateTheme);
    } else {
      updateTheme();
    }
  };

  return (
    <div>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="top-nav">
        <div className="top-nav-inner">
          <NavLink to="/home" className="brand-lockup">
            <div className="brand-box">hs.</div>
            <div className="brand-text">
              <strong>{profile.name}</strong>
              <span>SECURITY &amp; ENGINEERING</span>
            </div>
          </NavLink>

          <nav className={`nav-center ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <button type="button" onClick={toggleTheme} className="btn-pill theme-toggle" aria-label={`Switch to ${light ? 'dark' : 'light'} theme`}>
              {light ? '☾ Dark' : '☼ Light'}
            </button>
            <a href={`mailto:${profile.email}`} className="btn-pill btn-accent contact-link">
              Let&apos;s talk <span className="contact-arrow" aria-hidden="true">↗</span>
            </a>
            <button type="button" className="menu-button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen((value) => !value)}>
              <span>{menuOpen ? 'Close' : 'Menu'}</span><i aria-hidden="true">{menuOpen ? '−' : '+'}</i>
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="page-container">
        {children}

        {!isHome && (
          <footer className="impact-footer">
            <div className="impact-top">
              <span>HAVE A CHALLENGE IN MIND?</span>
              <span>SECURITY / ENGINEERING / RESEARCH</span>
            </div>
            <a href={`mailto:${profile.email}`} className="impact-main">
              <h2>
                Let&apos;s make <br />
                <span className="serif-italic">an impact.</span>
              </h2>
              <span className="impact-arrow" aria-hidden="true">
                <svg viewBox="0 0 80 80" focusable="false">
                  <path d="M9 70 67 12M46 12h21v21" />
                </svg>
              </span>
            </a>
            <div className="impact-bottom">
              <span>© 2026 {profile.name}</span>
              <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                Back to top ↑
              </a>
            </div>
          </footer>
        )}
      </main>
    </div>
  );
}
