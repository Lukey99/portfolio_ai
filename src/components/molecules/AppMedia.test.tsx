import { vi } from 'vitest';

vi.mock('@/contexts/LocaleContext', async () => {
  const { fr } = await import('@/lib/i18n/fr');
  return { useLocale: () => ({ locale: 'fr' as const, t: fr, setLocale: () => {} }) };
});

import { act, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, beforeEach, describe, it, expect } from 'vitest';
import type { StepMedia } from '@/content/apps/types';
import { AppMedia } from './AppMedia';

const image: StepMedia = {
  type: 'image',
  src: '/apps/x/overview.webp',
  alt: { fr: 'Un écran', en: 'A screen' },
};
const video: StepMedia = {
  type: 'video',
  src: '/apps/x/tech.mp4',
  poster: '/apps/x/tech-poster.webp',
  alt: { fr: 'Une vidéo', en: 'A video' },
  note: { fr: 'Reconstitution', en: 'Re-enactment' },
};

// happy-dom loads no image and reports each one as complete but empty, which is
// how a browser describes a broken image: say they are still loading instead.
const complete = vi.fn(() => false);
beforeEach(() => {
  complete.mockReturnValue(false);
  vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockImplementation(complete);
});
afterEach(() => vi.restoreAllMocks());

describe('AppMedia — image', () => {
  it('affiche l’image, son texte alternatif et la mention par défaut', () => {
    render(<AppMedia media={image} />);
    expect(screen.getByRole('img', { name: 'Un écran' })).toHaveAttribute('src', image.src);
    expect(screen.getByText('Captures avec des données fictives')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /vidéo/ })).toBeNull();
  });

  it('affiche un emplacement neutre sans visuel', () => {
    const { container } = render(<AppMedia />);
    expect(screen.getByText('Visuel à venir')).toBeInTheDocument();
    expect(container.querySelector('img')).toBeNull();
  });

  it('remplace une image cassée par l’emplacement neutre', () => {
    const { container } = render(<AppMedia media={image} />);
    fireEvent.error(screen.getByRole('img', { name: 'Un écran' }));
    expect(screen.getByText('Visuel à venir')).toBeInTheDocument();
    expect(container.querySelector('img')).toBeNull();
  });

  it('repère une image déjà cassée avant le démarrage de React', () => {
    complete.mockReturnValue(true);
    render(<AppMedia media={image} />);
    expect(screen.getByText('Visuel à venir')).toBeInTheDocument();
  });

  it('s’agrandit dans une fenêtre, puis se ferme', () => {
    render(<AppMedia media={image} />);
    fireEvent.click(screen.getByRole('button', { name: 'Agrandir le visuel' }));
    expect(screen.getByRole('dialog', { name: 'Visuel agrandi' })).toHaveAttribute('open');
    fireEvent.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('se ferme au clic autour du visuel, pas dessus', () => {
    render(<AppMedia media={image} />);
    fireEvent.click(screen.getByRole('button', { name: 'Agrandir le visuel' }));
    const dialog = screen.getByRole('dialog');
    fireEvent.click(dialog.querySelector('img')!);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(dialog);
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('AppMedia — vidéo', () => {
  let show: (visible: boolean) => void;
  let paused = true;
  const play = vi.fn();

  beforeEach(() => {
    paused = true;
    play.mockReset();
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback) {
          show = visible =>
            act(() =>
              callback(
                [{ isIntersecting: visible } as IntersectionObserverEntry],
                this as unknown as IntersectionObserver
              )
            );
        }
        observe() {}
        disconnect() {}
      }
    );
    vi.spyOn(HTMLMediaElement.prototype, 'paused', 'get').mockImplementation(() => paused);
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(async function (
      this: HTMLMediaElement
    ) {
      play();
      paused = false;
      fireEvent.play(this);
    });
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (
      this: HTMLMediaElement
    ) {
      paused = true;
      fireEvent.pause(this);
    });
  });

  afterEach(() => vi.unstubAllGlobals());

  it('est muette, sans préchargement, avec son image d’attente et sa mention', () => {
    render(<AppMedia media={video} />);
    const element = screen.getByLabelText('Une vidéo') as HTMLVideoElement;
    expect(element.muted).toBe(true);
    expect(element).toHaveAttribute('preload', 'none');
    expect(element).toHaveAttribute('poster', video.poster);
    expect(screen.getByText('Reconstitution')).toBeInTheDocument();
  });

  it('démarre quand elle devient visible et s’arrête quand elle sort de l’écran', () => {
    render(<AppMedia media={video} />);
    expect(play).not.toHaveBeenCalled();
    show(true);
    expect(screen.getByRole('button', { name: 'Mettre la vidéo en pause' })).toBeInTheDocument();
    show(false);
    expect(screen.getByRole('button', { name: 'Lire la vidéo' })).toBeInTheDocument();
  });

  it('ne redémarre pas seule après une pause du visiteur', () => {
    render(<AppMedia media={video} />);
    show(true);
    fireEvent.click(screen.getByRole('button', { name: 'Mettre la vidéo en pause' }));
    show(false);
    show(true);
    expect(play).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: 'Lire la vidéo' }));
    expect(play).toHaveBeenCalledTimes(2);
  });

  it('ne démarre jamais seule avec « réduire les animations »', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      query => ({ matches: query.includes('reduce'), media: query }) as MediaQueryList
    );
    render(<AppMedia media={video} />);
    show(true);
    expect(play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Lire la vidéo' }));
    expect(play).toHaveBeenCalledTimes(1);
  });

  it('se met en pause quand on l’agrandit', () => {
    render(<AppMedia media={video} />);
    show(true);
    fireEvent.click(screen.getByRole('button', { name: 'Agrandir le visuel' }));
    expect(paused).toBe(true);
    expect(screen.getByRole('dialog').querySelector('video')).toHaveAttribute('controls');
  });

  it('laisse place à son image d’attente si elle est illisible', () => {
    render(<AppMedia media={video} />);
    fireEvent.error(screen.getByLabelText('Une vidéo'));
    expect(screen.getByRole('img', { name: 'Une vidéo' })).toHaveAttribute('src', video.poster);
    expect(screen.queryByRole('button', { name: 'Lire la vidéo' })).toBeNull();
  });
});
