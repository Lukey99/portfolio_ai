import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { AppsSection, featuredApps } from './AppsSection';
import { apps } from '@/content/apps';

describe('AppsSection', () => {
  it('montre les trois applis mises en avant, dans l’ordre de la liste', () => {
    expect(featuredApps.map(app => app.slug)).toEqual([
      'carnet-de-seance',
      'hoc-tieng-viet',
      'invoicera',
    ]);
    render(<AppsSection />);
    expect(screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent)).toEqual([
      'Carnet de séance',
      'Học tiếng Việt',
      'Invoicera',
    ]);
  });

  it('affiche le titre, le numéro et le sous-titre de la section', () => {
    render(<AppsSection />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Ce que je construis' })
    ).toBeInTheDocument();
    expect(screen.getByText('01 — Applications')).toBeInTheDocument();
  });

  it('chaque carte a son visuel, sa phrase, son statut et un lien vers sa fiche', () => {
    render(<AppsSection />);
    for (const app of featuredApps) {
      const card = screen.getByRole('heading', { level: 3, name: app.name }).closest('article')!;
      const media = app.steps.overview.media!;
      expect(within(card).getByRole('img', { name: media.alt.fr })).toHaveAttribute(
        'src',
        media.src
      );
      expect(within(card).getByText(app.tagline.fr)).toBeInTheDocument();
      expect(within(card).getByText(app.status.fr)).toBeInTheDocument();
      expect(within(card).getByRole('link', { name: app.name })).toHaveAttribute(
        'href',
        expect.stringMatching(new RegExp(`^/apps/${app.slug}/?$`))
      );
    }
  });

  it('se termine par un lien vers toutes les applis', () => {
    render(<AppsSection />);
    expect(
      screen.getByRole('link', { name: `Voir les ${apps.length} applications` })
    ).toHaveAttribute('href', expect.stringMatching(/^\/apps\/?$/));
  });

  it('expose un id "apps" sur la section', () => {
    const { container } = render(<AppsSection />);
    expect(container.querySelector('#apps')).toBeTruthy();
  });
});
