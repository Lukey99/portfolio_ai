'use client';

import { usePathname } from 'next/navigation';
import { AppPicker, AppsMenu } from '@/components/organisms';
import { defaultApp, getApp } from '@/content/apps';
import { useLocale } from '@/contexts/LocaleContext';

/**
 * Frame of the Applications pages. It stays mounted from one app to the next,
 * so the menu keeps the keyboard focus while the carousel starts afresh.
 */
export function AppsLayout({ children }: { children: React.ReactNode }) {
  const { t } = useLocale();
  const slug = usePathname().split('/')[2] ?? '';
  const app = getApp(slug) ?? defaultApp;

  return (
    <div className="apps-layout">
      <nav className="apps-layout__menu" aria-label={t.appsPage.menuLabel}>
        <AppsMenu activeSlug={app.slug} />
      </nav>
      <nav className="apps-layout__picker" aria-label={t.appsPage.menuLabel}>
        <AppPicker app={app} />
      </nav>
      {children}
    </div>
  );
}
