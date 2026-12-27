import { afterEach, describe, it, expect, vi } from 'vitest';
import { assetUrl } from './asset';

describe('assetUrl', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('ajoute le basePath de production', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/portfolio_ai');
    expect(assetUrl('/apps/fenrir/tech.webp')).toBe('/portfolio_ai/apps/fenrir/tech.webp');
  });

  it('laisse le chemin tel quel en développement', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '');
    expect(assetUrl('/apps/fenrir/tech.webp')).toBe('/apps/fenrir/tech.webp');
  });
});
