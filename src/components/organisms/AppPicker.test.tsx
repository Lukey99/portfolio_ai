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

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { apps, getApp } from '@/content/apps';
import { AppPicker } from './AppPicker';

const fenrir = getApp('fenrir')!;
const trigger = () => screen.getByRole('button', { name: /Choisir une application/ });

describe('AppPicker', () => {
  it('affiche le nom, le type et la position, liste fermée', () => {
    render(<AppPicker app={fenrir} />);
    expect(trigger()).toHaveTextContent(`App web · ${apps.indexOf(fenrir) + 1}/${apps.length}`);
    expect(trigger()).toHaveTextContent('Fenrir');
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('ouvre la liste avec ses deux groupes', () => {
    render(<AppPicker app={fenrir} />);
    fireEvent.click(trigger());
    expect(screen.getAllByRole('list')).toHaveLength(2);
    expect(screen.getAllByRole('link')).toHaveLength(apps.length);
  });

  it('se ferme quand une appli est choisie et garde le focus', () => {
    render(<AppPicker app={fenrir} />);
    fireEvent.click(trigger());
    fireEvent.click(screen.getByRole('link', { name: /Invoicera/ }));
    expect(screen.queryByRole('link')).toBeNull();
    expect(trigger()).toHaveFocus();
  });
});
