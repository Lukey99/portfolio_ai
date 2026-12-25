import type { Metadata } from 'next';
import { OG_IMAGE } from '@/app/og.png/route';

/**
 * Title, description and link preview of a page. Next replaces a parent's
 * openGraph / twitter objects instead of merging them, so each page builds
 * the whole set here, with the shared preview image.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  /** Route path, with its trailing slash, e.g. '/tech/' */
  path: string;
}): Metadata {
  // Relative to metadataBase, which carries the production basePath
  const url = path.replace(/^\//, '');
  return {
    title,
    description,
    alternates: { canonical: url || './' },
    openGraph: {
      type: 'website',
      locale: 'fr_FR',
      alternateLocale: ['en_US'],
      siteName: 'Kévin Nguyen',
      url: url || './',
      title,
      description,
      images: [{ url: 'og.png', ...OG_IMAGE }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: 'og.png', alt: OG_IMAGE.alt }],
    },
  };
}
