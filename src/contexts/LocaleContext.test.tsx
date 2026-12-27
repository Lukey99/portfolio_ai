import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { LocaleProvider, useLocale } from './LocaleContext';
import { fr } from '@/lib/i18n/fr';
import { en } from '@/lib/i18n/en';

function Toggle() {
  const { locale, setLocale } = useLocale();
  return <button onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}>{locale}</button>;
}

describe('LocaleProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    document.title = fr.meta.homeTitle;
  });

  it('synchronise <html lang> avec la langue', async () => {
    render(
      <LocaleProvider>
        <Toggle />
      </LocaleProvider>
    );
    fireEvent.click(screen.getByRole('button'));
    await waitFor(() => expect(document.documentElement.lang).toBe('en'));
  });

  it('traduit le titre de la page d’accueil à la bascule', async () => {
    render(
      <LocaleProvider>
        <Toggle />
      </LocaleProvider>
    );
    fireEvent.click(screen.getByRole('button'));
    await waitFor(() => expect(document.title).toBe(en.meta.homeTitle));
    fireEvent.click(screen.getByRole('button'));
    await waitFor(() => expect(document.title).toBe(fr.meta.homeTitle));
  });

  it('retraduit le titre quand Next le réécrit en français (navigation)', async () => {
    render(
      <LocaleProvider>
        <Toggle />
      </LocaleProvider>
    );
    fireEvent.click(screen.getByRole('button'));
    await waitFor(() => expect(document.title).toBe(en.meta.homeTitle));
    document.title = fr.meta.homeTitle;
    await waitFor(() => expect(document.title).toBe(en.meta.homeTitle));
  });

  it('traduit aussi le titre de la page des coulisses', async () => {
    document.title = fr.meta.behindTitle;
    render(
      <LocaleProvider>
        <Toggle />
      </LocaleProvider>
    );
    fireEvent.click(screen.getByRole('button'));
    await waitFor(() => expect(document.title).toBe(en.meta.behindTitle));
  });

  it('ne touche pas aux titres qui ne dépendent pas de la langue', async () => {
    document.title = 'Tech — Kévin Nguyen';
    render(
      <LocaleProvider>
        <Toggle />
      </LocaleProvider>
    );
    fireEvent.click(screen.getByRole('button'));
    await waitFor(() => expect(document.documentElement.lang).toBe('en'));
    expect(document.title).toBe('Tech — Kévin Nguyen');
  });
});
