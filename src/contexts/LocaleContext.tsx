'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { fr } from '@/lib/i18n/fr';
import { en } from '@/lib/i18n/en';
import type { Locale, Translations } from '@/lib/i18n/types';

interface LocaleContextValue {
  locale: Locale;
  t: Translations;
  setLocale: (l: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'fr',
  t: fr,
  setLocale: () => {},
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('fr');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('locale') as Locale | null;
      if (stored === 'en') setLocaleState('en');
    } catch {
      // localStorage not available
    }
  }, []);

  // Keep <html lang> in sync so screen readers use the right pronunciation
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // The home page title comes from static (French) metadata, and Next writes it
  // again on every client-side navigation: translate it whenever it shows up.
  useEffect(() => {
    const current = locale === 'fr' ? fr : en;
    const other = locale === 'fr' ? en : fr;
    const sync = () => {
      if (document.title === other.meta.homeTitle) document.title = current.meta.homeTitle;
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [locale]);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem('locale', l);
    } catch {
      // localStorage not available
    }
  };

  return (
    <LocaleContext.Provider value={{ locale, t: locale === 'fr' ? fr : en, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export const useLocale = () => useContext(LocaleContext);
