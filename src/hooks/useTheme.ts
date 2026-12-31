import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'spring' | 'illusion';

const STORAGE_KEY = 'jk-theme';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'spring';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'spring' || saved === 'illusion') return saved;
  } catch {
    // ignore storage errors
  }
  return 'spring';
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'spring' ? 'illusion' : 'spring'));
  }, []);

  return { theme, setTheme, toggleTheme };
}
