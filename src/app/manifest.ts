import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// The manifest's URLs are used as written: Next doesn't add the basePath to them
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Kévin Nguyen — Développeur front-end orienté produit',
    short_name: 'KN',
    description:
      'Portfolio de Kévin Nguyen, développeur front-end spécialisé en React / Vue et design systems.',
    start_url: `${base}/`,
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#060609',
    theme_color: '#8b5cf6',
    icons: [
      {
        src: `${base}/icon`,
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: `${base}/apple-icon`,
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
