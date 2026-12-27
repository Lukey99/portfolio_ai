'use client';

import { useId } from 'react';
import { appGroups, type AppEntry } from '@/content/apps';
import { useLocale } from '@/contexts/LocaleContext';
import { useDisclosure } from '@/hooks/useDisclosure';
import { AppsMenu } from './AppsMenu';

const ordered = appGroups.flatMap(group => group.apps);

/** Small screens: the menu folded behind a wide card naming the open app. */
export function AppPicker({ app }: { app: AppEntry }) {
  const { t } = useLocale();
  const { open, toggle, closeAndRefocus, containerRef, triggerRef } = useDisclosure();
  const listId = useId();

  return (
    <div className="app-picker" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className="app-picker__trigger"
        aria-expanded={open}
        aria-controls={listId}
        onClick={toggle}
      >
        <span className="app-picker__text">
          <span className="app-picker__meta">
            {t.appsPage.kinds[app.kind]} · {ordered.indexOf(app) + 1}/{ordered.length}
          </span>
          <span className="app-picker__name">{app.name}</span>
          <span className="sr-only"> — {t.appsPage.chooseApp}</span>
        </span>
        <svg
          aria-hidden="true"
          className="disclosure-chevron"
          data-open={open}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div id={listId} className="app-picker__list" hidden={!open}>
        <AppsMenu activeSlug={app.slug} onSelect={closeAndRefocus} />
      </div>
    </div>
  );
}
