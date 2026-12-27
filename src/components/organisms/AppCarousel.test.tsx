import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { getApp } from '@/content/apps';
import { AppCarousel } from './AppCarousel';

const next = () => fireEvent.click(screen.getByRole('button', { name: 'Étape suivante' }));

describe('AppCarousel', () => {
  it('commence à l’Aperçu', () => {
    render(<AppCarousel app={getApp('fenrir')!} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Fenrir' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Aperçu' })).toBeInTheDocument();
    expect(screen.getByText(/Une application gratuite de suivi/)).toBeInTheDocument();
  });

  it('garde nom, statut, technos et liens à chaque étape', () => {
    render(<AppCarousel app={getApp('fenrir')!} />);
    for (const step of ['Aperçu', 'Problème', 'Choix produit', 'Tech', 'Mon rôle']) {
      expect(screen.getByRole('heading', { level: 2, name: step })).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 1, name: 'Fenrir' })).toBeInTheDocument();
      expect(screen.getByText('En pause')).toBeInTheDocument();
      expect(screen.getByText('PostgreSQL')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Voir la démo' })).toHaveAttribute(
        'href',
        'https://fenrir-steel.vercel.app/'
      );
      expect(screen.getByRole('link', { name: 'Code' })).toHaveAttribute(
        'href',
        'https://github.com/Lukey99/fenrir'
      );
      next();
    }
  });

  it('n’affiche pas de bouton sans lien', () => {
    render(<AppCarousel app={getApp('invoicera')!} />);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('affiche une phrase d’introduction avant une liste', () => {
    render(<AppCarousel app={getApp('fenrir')!} />);
    next();
    next();
    expect(screen.getByText("Deux priorités ont guidé l'appli :")).toBeInTheDocument();
    expect(screen.getByText(/Saisir ses performances en temps réel/)).toBeInTheDocument();
  });
});
