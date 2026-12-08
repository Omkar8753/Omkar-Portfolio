import { useEffect, useRef, useState } from 'react';
import { FiMoon, FiSun, FiDroplet } from 'react-icons/fi';
import { ACCENTS } from '../hooks/useTheme.js';

export default function ThemeSwitcher({ theme, toggleTheme, accent, setAccent }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => wrapRef.current && !wrapRef.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="theme" ref={wrapRef}>
      <button
        type="button"
        className="icon-btn"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      >
        {theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
      </button>
      <button
        type="button"
        className="icon-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Choose accent color"
      >
        <FiDroplet aria-hidden="true" />
      </button>
      {open && (
        <div className="theme__popover" role="group" aria-label="Accent color">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              className={`swatch ${accent === a.id ? 'is-active' : ''}`}
              style={{ background: a.color }}
              onClick={() => setAccent(a.id)}
              aria-label={`${a.label} accent`}
              aria-pressed={accent === a.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
