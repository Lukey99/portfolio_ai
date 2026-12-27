import { vi } from 'vitest';

// next/dynamic uses React.lazy under the hood; replicate that so async sections mount in tests
vi.mock('next/dynamic', async () => {
  const { default: React } = await import('react');
  return {
    default: (importFn: () => Promise<{ default: React.ComponentType }>, _opts?: unknown) => {
      const LazyComp = React.lazy(importFn);
      function Dynamic(props: Record<string, unknown>) {
        return React.createElement(
          React.Suspense,
          { fallback: null },
          React.createElement(LazyComp, props)
        );
      }
      return Dynamic;
    },
  };
});

vi.mock('@/components/sections', () => ({
  BehindPageIntro: () => <h1>Les coulisses du portfolio</h1>,
  StorybookSection: () => <section data-testid="storybook" />,
  TestsSection: () => <section data-testid="tests" />,
  ApiSection: () => <section data-testid="api" />,
}));

vi.mock('@/components/sections/TestsDashboardSection', () => ({
  TestsDashboardSection: () => <section data-testid="dashboard" />,
}));

vi.mock('@/components/sections/ArchitectureSection', () => ({
  ArchitectureSection: () => <section data-testid="architecture" />,
}));

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import BehindPage, { metadata } from './page';
import { fr } from '@/lib/i18n/fr';

describe('BehindPage (/tech/coulisses/)', () => {
  it('affiche le titre de la page', () => {
    render(<BehindPage />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Les coulisses du portfolio' })
    ).toBeInTheDocument();
  });

  it("monte le détail technique, dans l'ordre du sommaire", async () => {
    const { container } = render(<BehindPage />);
    await screen.findByTestId('architecture');
    await screen.findByTestId('dashboard');
    expect(
      [...container.querySelectorAll('[data-testid]')].map(el => el.getAttribute('data-testid'))
    ).toEqual(['architecture', 'storybook', 'tests', 'dashboard', 'api']);
  });

  it('a ses métadonnées : titre traduisible, description et adresse', () => {
    expect(metadata.title).toBe(fr.meta.behindTitle);
    expect((metadata.description ?? '').length).toBeGreaterThan(0);
    expect(metadata.alternates?.canonical).toBe('tech/coulisses/');
  });
});
