import { vi } from 'vitest';

vi.mock('next/og', () => ({
  ImageResponse: class ImageResponse {
    element: unknown;
    options: unknown;
    constructor(element: unknown, options: unknown) {
      this.element = element;
      this.options = options;
    }
  },
}));

import { describe, it, expect } from 'vitest';
import { GET, OG_IMAGE } from './route';

describe('OpenGraphImage (aperçu de partage)', () => {
  it('au format recommandé 1200×630, avec un texte alternatif', () => {
    expect(OG_IMAGE).toMatchObject({ width: 1200, height: 630 });
    expect(OG_IMAGE.alt).toContain('Kévin Nguyen');
  });

  it('retourne une ImageResponse à la taille annoncée', () => {
    const response = GET() as unknown as { options: { width: number; height: number } };
    expect(response.options).toEqual({ width: 1200, height: 630 });
  });
});
