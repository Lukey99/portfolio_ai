'use client';

import Link from 'next/link';
import { appGroups, appPath } from '@/content/apps';
import { useLocale } from '@/contexts/LocaleContext';

interface AppsMenuProps {
  activeSlug: string;
  /** Called when an app is chosen, before the page changes */
  onSelect?: () => void;
}

/** Every app, in its groups. The open one is highlighted. */
export function AppsMenu({ activeSlug, onSelect }: AppsMenuProps) {
  const { t, locale } = useLocale();

  return (
    <div className="apps-menu">
      {appGroups.map(({ kind, apps }) => {
        const group = t.appsPage.groups[kind];
        return (
          <div key={kind}>
            <p className="apps-menu__group">{group.title}</p>
            {group.description && <p className="apps-menu__description">{group.description}</p>}
            <ul aria-label={group.title}>
              {apps.map(app => (
                <li key={app.slug}>
                  <Link
                    href={appPath(app.slug)}
                    className="apps-menu__link"
                    aria-current={app.slug === activeSlug ? 'page' : undefined}
                    onClick={onSelect}
                  >
                    <span className="apps-menu__name">{app.name}</span>
                    <span className="apps-menu__tagline">{app.tagline[locale]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
