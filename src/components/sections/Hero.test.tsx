import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Hero } from './Hero';
import type { PersonalInfo } from '@/types/portfolio.types';
import { apps } from '@/content/apps';
import { carnetDeSeance } from '@/content/apps/carnet-de-seance';

const INFO: PersonalInfo = {
  name: 'Kévin Nguyen',
  title: 'Développeur front-end orienté produit',
  description: 'Interfaces scalables et performantes.',
  phone: '07 77 69 01 82',
  email: 'kevin@example.com',
  location: 'Paris, 75',
  languages: [{ name: 'Français', level: 'Maternelle' }],
  interests: [{ name: 'Musique', description: 'Piano', icon: '🎵' }],
};

describe('Hero', () => {
  it('rend sans erreur', () => {
    render(<Hero info={INFO} />);
  });

  it('affiche le titre du développeur', () => {
    render(<Hero info={INFO} />);
    expect(screen.getByText(INFO.title)).toBeInTheDocument();
  });

  it('affiche la description', () => {
    render(<Hero info={INFO} />);
    expect(screen.getByText(INFO.description)).toBeInTheDocument();
  });

  it('le CTA principal mène aux applications', () => {
    render(<Hero info={INFO} />);
    expect(screen.getByRole('link', { name: /Voir mes applications/ })).toHaveAttribute(
      'href',
      // next/link drops the trailing slash in tests (trailingSlash is a build option)
      expect.stringMatching(/^\/apps\/?$/)
    );
  });

  it('affiche le CTA "Me contacter"', () => {
    render(<Hero info={INFO} />);
    expect(screen.getAllByText('Me contacter')[0]).toBeInTheDocument();
  });

  it('affiche les statistiques clés, dont le nombre réel d’applis', () => {
    render(<Hero info={INFO} />);
    expect(screen.getByText('3+')).toBeInTheDocument();
    expect(screen.getByText('925')).toBeInTheDocument();
    expect(screen.getByText('Applis imaginées').previousSibling).toHaveTextContent(
      String(apps.length)
    );
    expect(screen.queryByText('Entreprises')).not.toBeInTheDocument();
  });

  it('montre le Carnet de séance, chargé en priorité, qui mène à sa fiche', () => {
    render(<Hero info={INFO} />);
    const media = carnetDeSeance.steps.overview.media!;
    const img = screen.getByRole('img', { name: media.alt.fr });
    expect(img).toHaveAttribute('src', media.src);
    expect(img).toHaveAttribute('width', '1600');
    expect(img).toHaveAttribute('height', '1000');
    expect(img).toHaveAttribute('fetchpriority', 'high');
    expect(img.closest('a')).toHaveAttribute(
      'href',
      expect.stringMatching(/^\/apps\/carnet-de-seance\/?$/)
    );
    expect(
      screen.getByText("Carnet de séance, l'appli que j'utilise au quotidien")
    ).toBeInTheDocument();
  });

  it('expose un id "home" sur la section', () => {
    const { container } = render(<Hero info={INFO} />);
    expect(container.querySelector('#home')).toBeTruthy();
  });
});
