import { useEffect, useState } from 'react';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { profile } from '../data/profile.js';
import { asset } from '../utils/assets.js';
import ThemeSwitcher from './ThemeSwitcher.jsx';

export default function Navbar({ active, theme, toggleTheme, accent, setAccent, links }) {
  const [open, setOpen] = useState(false);

  // Close the menu with Escape and lock page scroll while it is open.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <a href="#home" className="brand" onClick={(e) => go(e, 'home')} aria-label={`${profile.name}, back to top`}>
          <span className="brand__logo">{profile.initials}</span>
          <span className="brand__name">{profile.name}</span>
        </a>

        <nav id="primary-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          <ul className="nav__list">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`nav__link ${active === l.id ? 'is-active' : ''}`}
                  aria-current={active === l.id ? 'true' : undefined}
                  onClick={(e) => go(e, l.id)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn--outline btn--sm nav__resume" href={asset(profile.resume)} download>
            Resume <FiDownload aria-hidden="true" />
          </a>
        </nav>

        <div className="navbar__actions">
          <ThemeSwitcher theme={theme} toggleTheme={toggleTheme} accent={accent} setAccent={setAccent} />
          <button
            type="button"
            className="icon-btn navbar__toggle"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
