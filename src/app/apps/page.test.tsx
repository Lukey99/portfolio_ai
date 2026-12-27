import { vi } from 'vitest';

vi.mock('@/components/organisms', () => ({
  AppCarousel: ({ app }: { app: { name: string } }) => <p data-testid="carousel">{app.name}</p>,
}));
vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NOT_FOUND');
  },
}));

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { apps } from '@/content/apps';
import AppsPage, { metadata } from './page';
import AppPage, { dynamicParams, generateMetadata, generateStaticParams } from './[slug]/page';

const props = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe('/apps/', () => {
  it('ouvre Carnet de séance', () => {
    render(<AppsPage />);
    expect(screen.getByTestId('carousel')).toHaveTextContent('Carnet de séance');
  });

  it('désigne la page de l’appli comme adresse de référence', () => {
    expect(metadata.alternates?.canonical).toBe('apps/carnet-de-seance/');
  });
});

describe('/apps/[slug]/', () => {
  it('génère toutes les applis au build, et rien d’autre', () => {
    expect(generateStaticParams().map(p => p.slug)).toEqual(apps.map(app => app.slug));
    expect(dynamicParams).toBe(false);
  });

  it('affiche l’appli demandée', async () => {
    render(await AppPage(props('fenrir')));
    expect(screen.getByTestId('carousel')).toHaveTextContent('Fenrir');
  });

  it('a des métadonnées propres à l’appli', async () => {
    const meta = await generateMetadata(props('fenrir'));
    expect(meta.title).toBe('Fenrir — Kévin Nguyen');
    expect(meta.description).toContain('suivi de musculation');
    expect(meta.alternates?.canonical).toBe('apps/fenrir/');
  });

  it('refuse une appli inconnue', async () => {
    await expect(AppPage(props('inconnue'))).rejects.toThrow('NOT_FOUND');
    expect(await generateMetadata(props('inconnue'))).toEqual({});
  });
});
