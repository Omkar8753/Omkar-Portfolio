import { useCallback, useEffect, useState } from 'react';

const THEME_KEY = 'portfolio-theme';
const ACCENT_KEY = 'portfolio-accent';
export const ACCENTS = [
  { id: 'cyan', label: 'Cyan', color: '#06B6D4' },
  { id: 'violet', label: 'Violet', color: '#8B5CF6' },
  { id: 'emerald', label: 'Emerald', color: '#10B981' },
  { id: 'amber', label: 'Amber', color: '#F59E0B' },
];

function read(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(() => read(THEME_KEY, 'dark'));
  const [accent, setAccent] = useState(() => read(ACCENT_KEY, 'cyan'));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage may be blocked; theme still works for this visit */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    try {
      localStorage.setItem(ACCENT_KEY, accent);
    } catch {
      /* ignore */
    }
  }, [accent]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  return { theme, toggleTheme, accent, setAccent };
}
