import { vi } from 'vitest';

vi.mock('next/og', () => ({ ImageResponse: class {} }));

import { describe, it, expect } from 'vitest';
import { pageMetadata } from './metadata';

describe('pageMetadata', () => {
  const meta = pageMetadata({ title: 'Tech — Kévin Nguyen', description: 'Stack', path: '/tech/' });

  it('reprend le titre et la description de la page dans l’aperçu de partage', () => {
    expect(meta.openGraph).toMatchObject({ title: 'Tech — Kévin Nguyen', description: 'Stack' });
    expect(meta.twitter).toMatchObject({
      title: 'Tech — Kévin Nguyen',
      card: 'summary_large_image',
    });
  });

  it('URL de page et image relatives à metadataBase (qui porte le basePath)', () => {
    expect(meta.openGraph).toMatchObject({ url: 'tech/', images: [{ url: 'og.png' }] });
    expect(meta.alternates?.canonical).toBe('tech/');
  });

  it('pointe l’accueil vers la racine du site', () => {
    const home = pageMetadata({ title: 'T', description: 'D', path: '/' });
    expect(home.alternates?.canonical).toBe('./');
  });
});
