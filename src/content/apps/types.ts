import type { Locale } from '@/lib/i18n/types';

/** One value per site language: leaving one out is a type error. */
export type Localized<T> = Record<Locale, T>;

/** 'artifact': published in Claude. 'web': a standalone web app. */
export type AppKind = 'artifact' | 'web';

/** The carousel steps, in display order. */
export const STEP_IDS = ['overview', 'problem', 'product', 'tech', 'role'] as const;
export type StepId = (typeof STEP_IDS)[number];

/** A paragraph, or a list with an optional sentence before it. */
export type StepText = string | { intro?: string; bullets: string[] };

export interface StepMedia {
  type: 'image' | 'video';
  /** Path from public/, without the basePath: '/apps/<slug>/overview.webp' */
  src: string;
  /** Still image shown until the video plays */
  poster?: string;
  alt: Localized<string>;
  /** Caption under the media. Default: "screenshots with made-up data" */
  note?: Localized<string>;
}

export interface AppStep {
  text: Localized<StepText>;
  /** Without media, the page shows a neutral placeholder */
  media?: StepMedia;
}

export interface AppEntry {
  /** Address of the page: /apps/<slug>/ */
  slug: string;
  name: string;
  kind: AppKind;
  tagline: Localized<string>;
  status: Localized<string>;
  tags: Localized<string[]>;
  /** Shown in the Applications section of the home page */
  featured?: boolean;
  /** Without a link, the matching button is not shown */
  demoUrl?: string;
  codeUrl?: string;
  steps: Record<StepId, AppStep>;
}
