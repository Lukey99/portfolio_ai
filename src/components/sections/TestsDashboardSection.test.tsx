import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TestsDashboardSection } from './TestsDashboardSection';

describe('TestsDashboardSection', () => {
  it('rend sans erreur', () => {
    render(<TestsDashboardSection />);
  });

  it('affiche le titre "Dashboard qualité"', () => {
    render(<TestsDashboardSection />);
    expect(screen.getByText('Dashboard qualité')).toBeInTheDocument();
  });

  it('affiche les onglets de navigation (role tab)', () => {
    render(<TestsDashboardSection />);
    expect(screen.getByRole('tab', { name: /Vue globale/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Score qualité/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Pipeline/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Couverture/i })).toBeInTheDocument();
  });

  it('affiche la Vue globale par défaut avec les stats', () => {
    render(<TestsDashboardSection />);
    expect(screen.getByText('Tests')).toBeInTheDocument();
    expect(screen.getByText('Échecs')).toBeInTheDocument();
  });

  it('passe à la vue Score qualité', async () => {
    render(<TestsDashboardSection />);
    fireEvent.click(screen.getByRole('tab', { name: /Score qualité/i }));
    await waitFor(() => {
      expect(screen.getByText("Axes d'amélioration")).toBeInTheDocument();
    });
  });

  it('passe à la vue Pipeline', async () => {
    render(<TestsDashboardSection />);
    fireEvent.click(screen.getByRole('tab', { name: /Pipeline/i }));
    await waitFor(() => {
      expect(screen.getByText('Répartition du temps CI')).toBeInTheDocument();
    });
  });

  it('passe à la vue Couverture', async () => {
    render(<TestsDashboardSection />);
    fireEvent.click(screen.getByRole('tab', { name: /Couverture/i }));
    await waitFor(() => {
      expect(screen.getByText('Lacunes identifiées')).toBeInTheDocument();
    });
  });

  it('expose le motif ARIA tabs (tablist, aria-selected, tabpanel)', () => {
    render(<TestsDashboardSection />);
    expect(screen.getByRole('tablist')).toBeInTheDocument();
    const global = screen.getByRole('tab', { name: /Vue globale/i });
    expect(global).toHaveAttribute('aria-selected', 'true');
    expect(global).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('tab', { name: /Pipeline/i })).toHaveAttribute('tabindex', '-1');
    expect(screen.getByRole('tabpanel')).toHaveAttribute('aria-labelledby', global.id);
  });

  it('navigue entre les onglets avec les flèches, Début et Fin', () => {
    render(<TestsDashboardSection />);
    const tablist = screen.getByRole('tablist');
    fireEvent.keyDown(tablist, { key: 'ArrowRight' });
    const score = screen.getByRole('tab', { name: /Score qualité/i });
    expect(score).toHaveAttribute('aria-selected', 'true');
    expect(score).toHaveFocus();
    fireEvent.keyDown(tablist, { key: 'End' });
    expect(screen.getByRole('tab', { name: /Pourquoi/i })).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(tablist, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: /Vue globale/i })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    fireEvent.keyDown(tablist, { key: 'ArrowLeft' });
    expect(screen.getByRole('tab', { name: /Pourquoi/i })).toHaveAttribute('aria-selected', 'true');
  });

  it('expose un id "tests-dashboard" sur la section', () => {
    const { container } = render(<TestsDashboardSection />);
    expect(container.querySelector('#tests-dashboard')).toBeTruthy();
  });
});
