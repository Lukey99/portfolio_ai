import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AppCarousel } from '@/components/organisms';
import { appPath, apps, getApp } from '@/content/apps';
import { pageMetadata } from '@/lib/metadata';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const app = getApp((await params).slug);
  if (!app) return {};
  const { fr } = app.steps.overview.text;
  return pageMetadata({
    title: `${app.name} — Kévin Nguyen`,
    description: typeof fr === 'string' ? fr : app.tagline.fr,
    path: appPath(app.slug),
  });
}

export default async function AppPage({ params }: Props) {
  const app = getApp((await params).slug);
  if (!app) notFound();
  // The key resets the carousel to its first step when the app changes
  return <AppCarousel key={app.slug} app={app} />;
}
