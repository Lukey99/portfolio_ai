import { vi } from 'vitest';

import { fr } from '@/lib/i18n/fr';
import { en } from '@/lib/i18n/en';

const current = vi.hoisted(() => ({ locale: 'fr' as 'fr' | 'en' }));

vi.mock('@/contexts/LocaleContext', () => ({
  useLocale: () => ({
    locale: current.locale,
    t: current.locale === 'fr' ? fr : en,
    setLocale: () => {},
  }),
}));

import { render, screen, within } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { TechDecisionsSection } from './TechDecisionsSection';

describe('TechDecisionsSection', () => {
  afterEach(() => {
    current.locale = 'fr';
  });

  it('affiche le titre et les trois décisions', () => {
    render(<TechDecisionsSection />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Trois décisions techniques' })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent)).toEqual([
      'Sécuriser un design system partagé (CheckMyGuest)',
      'Ne pas tout recoder (Jane Énergie)',
      'Ajouter une appli sans toucher aux composants (ce portfolio)',
    ]);
  });

  it('chaque décision dit le problème, le choix et le résultat', () => {
    render(<TechDecisionsSection />);
    for (const item of screen.getAllByRole('listitem')) {
      const terms = within(item)
        .getAllByRole('term')
        .map(dt => dt.textContent);
      expect(terms).toEqual(['Problème', 'Choix', 'Résultat']);
    }
  });

  it('expose un id "decisions" sur la section', () => {
    const { container } = render(<TechDecisionsSection />);
    expect(container.querySelector('#decisions')).toBeTruthy();
  });

  it('garde les mêmes cartes quand la langue change, pour que la révélation au scroll les voie', () => {
    const { rerender } = render(<TechDecisionsSection />);
    const before = screen.getAllByRole('listitem');
    current.locale = 'en';
    rerender(<TechDecisionsSection />);
    const after = screen.getAllByRole('listitem');
    expect(after[0]).toHaveTextContent('Problem');
    after.forEach((item, i) => expect(item).toBe(before[i]));
  });
});
