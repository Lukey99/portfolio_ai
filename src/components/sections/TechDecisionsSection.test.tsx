import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TechDecisionsSection } from './TechDecisionsSection';

describe('TechDecisionsSection', () => {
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
});
