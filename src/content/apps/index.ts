import type { AppEntry, AppKind } from './types';
import { carnetDeSeance } from './carnet-de-seance';
import { nuocMamShow } from './nuoc-mam-show';
import { hocTiengViet } from './hoc-tieng-viet';
import { fenrir } from './fenrir';
import { invoicera } from './invoicera';

export * from './types';

/** Every app, in display order inside its group. The first one opens on /apps/. */
export const apps: readonly AppEntry[] = [
  carnetDeSeance,
  nuocMamShow,
  hocTiengViet,
  fenrir,
  invoicera,
];

const GROUP_ORDER: readonly AppKind[] = ['artifact', 'web'];

/** The apps by group, in menu order; a group without apps is left out. */
export const appGroups = GROUP_ORDER.map(kind => ({
  kind,
  apps: apps.filter(app => app.kind === kind),
})).filter(group => group.apps.length > 0);

export const defaultApp = apps[0];

export const appPath = (slug: string) => `/apps/${slug}/`;

export const getApp = (slug: string) => apps.find(app => app.slug === slug);
