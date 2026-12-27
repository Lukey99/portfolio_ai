import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TestsSection, unitSuiteCount, e2eSuiteCount } from './TestsSection';
import { fr } from '@/lib/i18n/fr';
import { en } from '@/lib/i18n/en';
import { TOTAL_ALL } from '@/lib/generated/test-stats';

const UNIT_FILES = [
  'useTheme.test.ts',
  'Button.test.tsx',
  'Badge.test.tsx',
  'Tag.test.tsx',
  'SectionTitle.test.tsx',
  'TimelineCard.test.tsx',
  'ContactItem.test.tsx',
  'api.test.ts',
];
const E2E_KEYS = ['theme', 'navigation'] as const;

describe('TestsSection', () => {
  it('rend sans erreur', () => {
    render(<TestsSection />);
  });

  it('affiche un titre de section h2', () => {
    render(<TestsSection />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('contient un élément section', () => {
    const { container } = render(<TestsSection />);
    expect(container.querySelector('section')).toBeTruthy();
  });

  it('affiche le total généré par sync-tests', () => {
    render(<TestsSection />);
    expect(screen.getByText(String(TOTAL_ALL))).toBeInTheDocument();
  });

  // The names listed on the page must match the real files: a test added without
  // its name here fails this check after `npm run sync-tests`.
  it.each([
    ['fr', fr],
    ['en', en],
  ])('liste autant de noms que les fichiers réels contiennent de tests (%s)', (_, t) => {
    UNIT_FILES.forEach((file, i) => {
      expect(t.tests.unitSuiteTests[i], file).toHaveLength(unitSuiteCount(file));
    });
    E2E_KEYS.forEach((key, i) => {
      expect(t.tests.e2eSuiteTests[i], key).toHaveLength(e2eSuiteCount(key));
    });
  });
});
