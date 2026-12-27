import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BehindPageIntro } from './BehindPageIntro';

describe('BehindPageIntro', () => {
  it('affiche le titre et le sous-titre', () => {
    render(<BehindPageIntro />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Les coulisses du portfolio' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Comment ce site est construit, testé et documenté.')
    ).toBeInTheDocument();
  });

  it('a un sommaire avec un lien vers chaque section', () => {
    render(<BehindPageIntro />);
    const links = within(screen.getByRole('navigation', { name: 'Sommaire' })).getAllByRole('link');
    expect(links.map(link => link.getAttribute('href'))).toEqual([
      '#architecture',
      '#storybook',
      '#tests',
      '#tests-dashboard',
      '#api',
    ]);
  });

  it('a un lien de retour vers la page Tech', () => {
    render(<BehindPageIntro />);
    expect(screen.getByRole('link', { name: /Retour à la page Tech/ })).toHaveAttribute(
      'href',
      expect.stringMatching(/^\/tech\/?$/)
    );
  });
});
