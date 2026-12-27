import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

const pathname = vi.hoisted(() => ({ current: '/apps/' }));
vi.mock('next/navigation', () => ({ usePathname: () => pathname.current }));

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { AppsLayout } from './AppsLayout';

describe('AppsLayout', () => {
  it.each([
    ['/apps/', 'Carnet de séance'],
    ['/apps', 'Carnet de séance'],
    ['/apps/fenrir/', 'Fenrir'],
    ['/apps/inconnue/', 'Carnet de séance'],
  ])('sur %s, indique %s dans le menu et le sélecteur', (path, name) => {
    pathname.current = path;
    render(<AppsLayout>Contenu</AppsLayout>);
    expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent(name);
    expect(screen.getByRole('button', { name: /Choisir une application/ })).toHaveTextContent(name);
    expect(screen.getByText('Contenu')).toBeInTheDocument();
  });
});
