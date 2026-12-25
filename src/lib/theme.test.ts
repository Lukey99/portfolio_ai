import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { THEME_INIT_SCRIPT } from './theme';

const realMatchMedia = window.matchMedia;

function runScript({ saved, systemLight }: { saved: string | null; systemLight: boolean }) {
  if (saved) localStorage.setItem('theme', saved);
  window.matchMedia = ((query: string) =>
    ({
      matches: systemLight && query.includes('light'),
      media: query,
    }) as MediaQueryList) as typeof window.matchMedia;
  new Function(THEME_INIT_SCRIPT)();
  return document.documentElement.classList.contains('light');
}

describe('THEME_INIT_SCRIPT (anti-flash)', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('light');
  });
  afterEach(() => {
    window.matchMedia = realMatchMedia;
  });

  it('sans choix enregistré, suit un système en thème clair', () => {
    expect(runScript({ saved: null, systemLight: true })).toBe(true);
  });

  it('sans choix enregistré, reste sombre avec un système sombre', () => {
    expect(runScript({ saved: null, systemLight: false })).toBe(false);
  });

  it('le choix "dark" enregistré l’emporte sur un système clair', () => {
    expect(runScript({ saved: 'dark', systemLight: true })).toBe(false);
  });

  it('le choix "light" enregistré l’emporte sur un système sombre', () => {
    expect(runScript({ saved: 'light', systemLight: false })).toBe(true);
  });
});
