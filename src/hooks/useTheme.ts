'use client';

import { useEffect, useState } from 'react';
import { LIGHT_SCHEME_QUERY } from '@/lib/theme';

function savedTheme() {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    // The inline script in <head> already applied the saved or system theme
    setTheme(document.documentElement.classList.contains('light') ? 'light' : 'dark');

    // Until the visitor picks a theme, follow the system when it changes
    const media = window.matchMedia(LIGHT_SCHEME_QUERY);
    const onChange = (e: MediaQueryListEvent) => {
      if (savedTheme()) return;
      const next = e.matches ? 'light' : 'dark';
      document.documentElement.classList.toggle('light', next === 'light');
      setTheme(next);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('light', next === 'light');
    try {
      localStorage.setItem('theme', next);
    } catch {}
  };

  return { theme, toggle };
}
