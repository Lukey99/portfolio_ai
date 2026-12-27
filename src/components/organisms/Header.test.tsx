import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

let pathname = '/';
vi.mock('next/navigation', () => ({
  usePathname: () => pathname,
}));

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={href} {...(props as Record<string, unknown>)}>
      {children}
    </a>
  ),
}));

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  afterEach(() => {
    pathname = '/';
  });

  it('garde « Tech » actif sur la page des coulisses', () => {
    pathname = '/tech/coulisses/';
    render(<Header />);
    const current = document.querySelectorAll('a[aria-current="page"]');
    expect([...current].map(a => a.textContent)).toContain('Tech');
    expect([...current].every(a => a.getAttribute('href') === '/tech')).toBe(true);
  });

  it('rend sans erreur', () => {
    render(<Header />);
  });

  it('affiche le logo avec lien vers "/"', () => {
    render(<Header />);
    const logoLink = document.querySelector('a[href="/"]');
    expect(logoLink).toBeTruthy();
    expect(logoLink?.textContent).toMatch(/KN/);
  });

  it('affiche les liens de navigation desktop', () => {
    render(<Header />);
    expect(screen.getByText('Portfolio')).toBeInTheDocument();
    const links = screen.getAllByRole('link').map(link => link.textContent);
    expect(links).toEqual(expect.arrayContaining(['Portfolio', 'Applications', 'Tech']));
    expect(links.indexOf('Applications')).toBe(links.indexOf('Portfolio') + 1);
    expect(links.indexOf('Tech')).toBe(links.indexOf('Applications') + 1);
    expect(screen.getAllByText('Contact')[0]).toBeInTheDocument();
  });

  it('affiche le bouton toggle de thème', () => {
    render(<Header />);
    const btn = screen.getByRole('button', { name: /mode/i });
    expect(btn).toBeInTheDocument();
  });

  it('affiche le bouton hamburger sur mobile', () => {
    render(<Header />);
    expect(screen.getByRole('button', { name: /ouvrir le menu/i })).toBeInTheDocument();
  });

  it('ouvre le menu mobile au clic du hamburger', async () => {
    render(<Header />);
    const hamburger = screen.getByRole('button', { name: /ouvrir le menu/i });
    fireEvent.click(hamburger);
    expect(screen.getByRole('button', { name: /fermer le menu/i })).toBeInTheDocument();
  });

  it('ferme le menu mobile au second clic', () => {
    render(<Header />);
    const hamburger = screen.getByRole('button', { name: /ouvrir le menu/i });
    fireEvent.click(hamburger);
    fireEvent.click(screen.getByRole('button', { name: /fermer le menu/i }));
    expect(screen.getByRole('button', { name: /ouvrir le menu/i })).toBeInTheDocument();
  });

  it('propose un lien d’évitement vers le contenu principal', () => {
    render(<Header />);
    const skip = screen.getByRole('link', { name: 'Aller au contenu' });
    expect(skip).toHaveAttribute('href', '#main-content');
  });

  it('marque la page courante avec aria-current', () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: 'Portfolio' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Tech' })).not.toHaveAttribute('aria-current');
  });

  it('ferme le menu avec Échap et rend le focus au bouton', () => {
    render(<Header />);
    fireEvent.click(screen.getByRole('button', { name: /ouvrir le menu/i }));
    fireEvent.keyDown(document, { key: 'Escape' });
    const hamburger = screen.getByRole('button', { name: /ouvrir le menu/i });
    expect(hamburger).toHaveFocus();
    expect(hamburger).toHaveAttribute('aria-expanded', 'false');
  });

  it('ferme le menu au clic sur le fond', () => {
    render(<Header />);
    fireEvent.click(screen.getByRole('button', { name: /ouvrir le menu/i }));
    fireEvent.click(screen.getByTestId('mobile-menu-backdrop'));
    expect(screen.getByRole('button', { name: /ouvrir le menu/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  it('bloque le défilement de la page tant que le menu est ouvert', () => {
    render(<Header />);
    const root = document.documentElement;
    expect(root.style.overflow).toBe('');
    fireEvent.click(screen.getByRole('button', { name: /ouvrir le menu/i }));
    expect(root.style.overflow).toBe('hidden');
    fireEvent.click(screen.getByRole('button', { name: /fermer le menu/i }));
    expect(root.style.overflow).toBe('');
  });
});
