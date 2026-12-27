import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { ContactSection } from './ContactSection';
import type { PersonalInfo } from '@/types/portfolio.types';

const INFO: PersonalInfo = {
  name: 'Kévin Nguyen',
  title: 'Développeur front-end orienté produit',
  description: 'Dev React / Vue spécialisé UI.',
  phone: '07 77 69 01 82',
  email: 'kevin@example.com',
  location: 'Paris, 75',
  languages: [
    { name: 'Français', level: 'Maternelle' },
    { name: 'Anglais', level: 'TOEIC 925' },
  ],
  interests: [{ name: 'Musique', description: 'Piano', icon: '🎵' }],
};

describe('ContactSection', () => {
  it('rend sans erreur', () => {
    render(<ContactSection info={INFO} />);
  });

  it('affiche le titre "Travaillons ensemble"', () => {
    render(<ContactSection info={INFO} />);
    expect(screen.getByText('Travaillons ensemble')).toBeInTheDocument();
  });

  it("affiche l'email", () => {
    render(<ContactSection info={INFO} />);
    expect(screen.getAllByText(INFO.email)[0]).toBeInTheDocument();
  });

  it('le lien mailto pointe vers le bon email', () => {
    render(<ContactSection info={INFO} />);
    const mailto = document.querySelector(`a[href="mailto:${INFO.email}"]`);
    expect(mailto).toBeTruthy();
  });

  describe('copie de l’email', () => {
    const original = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    const setClipboard = (value: unknown) =>
      Object.defineProperty(navigator, 'clipboard', { value, configurable: true });
    afterEach(() => {
      if (original) Object.defineProperty(navigator, 'clipboard', original);
      else delete (navigator as { clipboard?: unknown }).clipboard;
    });

    it('copie l’adresse et l’annonce aux lecteurs d’écran', async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      setClipboard({ writeText });
      render(<ContactSection info={INFO} />);
      fireEvent.click(screen.getByRole('button', { name: 'Envoyer un email' }));
      await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Email copié !'));
      expect(writeText).toHaveBeenCalledWith(INFO.email);
    });

    it('affiche et annonce un message si le navigateur refuse la copie', async () => {
      setClipboard({ writeText: vi.fn().mockRejectedValue(new Error('denied')) });
      render(<ContactSection info={INFO} />);
      fireEvent.click(screen.getByRole('button', { name: 'Envoyer un email' }));
      await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/Copie impossible/));
    });

    it('gère l’absence d’API presse-papier (contexte non sécurisé)', async () => {
      setClipboard(undefined);
      render(<ContactSection info={INFO} />);
      fireEvent.click(screen.getByRole('button', { name: 'Envoyer un email' }));
      await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/Copie impossible/));
    });
  });

  it('expose un id "contact" sur la section', () => {
    const { container } = render(<ContactSection info={INFO} />);
    expect(container.querySelector('#contact')).toBeTruthy();
  });
});
