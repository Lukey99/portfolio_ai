import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

// jsdom-like environments can't navigate: keep the click, drop the navigation
vi.mock('next/link', () => ({
  default: ({ onClick, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      {...props}
      onClick={e => {
        e.preventDefault();
        onClick?.(e);
      }}
    />
  ),
}));

import { render, screen, within, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { apps, type AppKind } from '@/content/apps';
import { AppsMenu } from './AppsMenu';

describe('AppsMenu', () => {
  it('range les applis dans deux groupes et explique le premier', () => {
    render(<AppsMenu activeSlug="fenrir" />);
    const names = (group: string) =>
      within(screen.getByRole('list', { name: group }))
        .getAllByRole('link')
        .map(link => link.getAttribute('href'));
    const paths = (kind: AppKind) =>
      apps.filter(app => app.kind === kind).map(app => `/apps/${app.slug}/`);
    expect(names('Artefacts Claude')).toEqual(paths('artifact'));
    expect(names('Apps web')).toEqual(paths('web'));
    expect(
      screen.getByText('Applications web créées et publiées directement dans Claude.')
    ).toBeInTheDocument();
  });

  it('met en évidence la seule appli ouverte', () => {
    render(<AppsMenu activeSlug="fenrir" />);
    const current = screen.getAllByRole('link').filter(l => l.hasAttribute('aria-current'));
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveTextContent('FenrirSuivi de musculation');
  });

  it('prévient quand une appli est choisie', () => {
    const onSelect = vi.fn();
    render(<AppsMenu activeSlug="fenrir" onSelect={onSelect} />);
    fireEvent.click(screen.getByRole('link', { name: /Invoicera/ }));
    expect(onSelect).toHaveBeenCalledOnce();
  });
});
