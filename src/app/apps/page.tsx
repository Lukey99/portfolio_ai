import { AppCarousel } from '@/components/organisms';
import { appPath, defaultApp } from '@/content/apps';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Applications — Kévin Nguyen',
  description:
    'Les applications de Kévin Nguyen : le problème de départ, les choix produit et la technique derrière chacune.',
  // Same content as the default app's own page, which is the reference address
  path: appPath(defaultApp.slug),
});

export default function AppsPage() {
  return <AppCarousel app={defaultApp} />;
}
