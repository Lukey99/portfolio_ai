import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { QualitySummarySection } from './QualitySummarySection';
import { UNIT_TOTAL, PLAYWRIGHT_TOTAL, COVERAGE_AVG } from '@/lib/generated/test-stats';

describe('QualitySummarySection', () => {
  it('lit les tests unitaires, E2E et la couverture dans les stats générées', () => {
    render(<QualitySummarySection />);
    const value = (label: string) => screen.getByText(label).nextElementSibling?.textContent;
    expect(value('Tests unitaires')).toBe(String(UNIT_TOTAL));
    expect(value('Tests E2E')).toBe(String(PLAYWRIGHT_TOTAL));
    expect(value('Couverture moyenne')).toBe(`${COVERAGE_AVG} %`);
  });

  it('date les chiffres', () => {
    render(<QualitySummarySection />);
    expect(
      screen.getByText(/^Chiffres de la dernière synchronisation des tests, le .+\.$/)
    ).toBeInTheDocument();
  });

  it('propose de creuser sur la page des coulisses', () => {
    render(<QualitySummarySection />);
    expect(screen.getByRole('heading', { name: 'Envie de creuser ?' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voir les coulisses' })).toHaveAttribute(
      'href',
      expect.stringMatching(/^\/tech\/coulisses\/?$/)
    );
  });
});
