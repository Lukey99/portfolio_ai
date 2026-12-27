import { existsSync } from 'fs';
import { join } from 'path';
import { describe, it, expect } from 'vitest';
import { apps, appGroups, appPath, defaultApp, getApp, STEP_IDS } from './index';
import type { StepText } from './types';

const parts = (text: StepText) =>
  typeof text === 'string' ? [text] : [...(text.intro ? [text.intro] : []), ...text.bullets];

describe('contenu des applications', () => {
  it('range les applis par groupe, dans l’ordre du menu', () => {
    expect(appGroups.map(group => group.kind)).toEqual(['artifact', 'web']);
    for (const { kind, apps: grouped } of appGroups) {
      expect(grouped).toEqual(apps.filter(app => app.kind === kind));
    }
  });

  it('ouvre Carnet de séance par défaut', () => {
    expect(defaultApp.slug).toBe('carnet-de-seance');
  });

  it('n’a que des adresses uniques et valides', () => {
    const slugs = apps.map(app => app.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach(slug => expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it('retrouve une appli par son adresse', () => {
    expect(getApp('fenrir')?.name).toBe('Fenrir');
    expect(getApp('inconnue')).toBeUndefined();
    expect(appPath('fenrir')).toBe('/apps/fenrir/');
  });

  describe.each(apps.map(app => [app.slug, app] as const))('%s', (_slug, app) => {
    it('a un texte non vide par étape et par langue', () => {
      for (const id of STEP_IDS) {
        for (const locale of ['fr', 'en'] as const) {
          const texts = parts(app.steps[id].text[locale]);
          expect(texts.length, `${id} ${locale}`).toBeGreaterThan(0);
          texts.forEach(text => expect(text.trim(), `${id} ${locale}`).not.toBe(''));
        }
      }
    });

    it('a des visuels présents dans public/ et décrits dans les deux langues', () => {
      for (const id of STEP_IDS) {
        const { media } = app.steps[id];
        if (!media) continue;
        for (const file of [media.src, media.poster]) {
          if (file) expect(existsSync(join(process.cwd(), 'public', file)), file).toBe(true);
        }
        if (media.type === 'video') expect(media.poster, `poster ${id}`).toBeTruthy();
        expect(media.alt.fr.trim()).not.toBe('');
        expect(media.alt.en.trim()).not.toBe('');
      }
    });
  });
});
