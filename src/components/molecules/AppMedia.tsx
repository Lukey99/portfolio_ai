'use client';

import { useEffect, useRef, useState } from 'react';
import type { StepMedia } from '@/content/apps/types';
import { useLocale } from '@/contexts/LocaleContext';
import { assetUrl } from '@/lib/asset';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

/**
 * Visual of a carousel step: image or silent video, which can be enlarged.
 * A missing or broken file gives a neutral placeholder. Mount it with a `key`
 * per media, so that its state starts afresh.
 */
export function AppMedia({ media }: { media?: StepMedia }) {
  const { t, locale } = useLocale();
  const labels = t.appsPage;
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [enlarged, setEnlarged] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Once the visitor has pressed pause, the video no longer starts by itself
  const pausedByVisitor = useRef(false);

  const isVideo = media?.type === 'video' && !videoFailed;
  const imageSrc = media?.type === 'video' ? media.poster : media?.src;

  // The image of the static HTML may have failed before React was listening
  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0 && image.currentSrc) setImageFailed(true);
  }, []);

  // Plays only while on screen, and never by itself with reduced motion
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isVideo || enlarged) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!pausedByVisitor.current && !window.matchMedia(REDUCED_MOTION).matches) {
          video.play().catch(() => {}); // refused by the browser: the play button remains
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [isVideo, enlarged]);

  useEffect(() => {
    if (enlarged) dialogRef.current?.showModal();
  }, [enlarged]);

  if (!media || !imageSrc || (imageFailed && !isVideo)) {
    return (
      <div className="app-media app-media--empty">
        <Icon>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 16l5-5 4 4 3-3 6 6" />
        </Icon>
        <span>{labels.mediaMissing}</span>
      </div>
    );
  }

  const alt = media.alt[locale];
  const poster = media.poster && assetUrl(media.poster);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    pausedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const enlarge = () => {
    videoRef.current?.pause();
    setEnlarged(true);
  };

  return (
    <figure>
      <div className="app-media">
        {isVideo ? (
          <video
            ref={videoRef}
            src={assetUrl(media.src)}
            poster={poster}
            aria-label={alt}
            muted
            loop
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => setVideoFailed(true)}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- static export: no image optimizer
          <img
            ref={imageRef}
            src={assetUrl(imageSrc)}
            alt={alt}
            width={1600}
            height={1000}
            onError={() => setImageFailed(true)}
          />
        )}

        {/* Covers the whole visual: a click anywhere enlarges it */}
        <button
          type="button"
          className="app-media__enlarge"
          aria-label={labels.enlarge}
          aria-haspopup="dialog"
          onClick={enlarge}
        >
          <span className="app-media__icon">
            <Icon>
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </Icon>
          </span>
        </button>

        {isVideo && (
          <button
            type="button"
            className="app-media__play app-media__icon"
            aria-label={playing ? labels.pause : labels.play}
            onClick={togglePlay}
          >
            <Icon>{playing ? <path d="M9 5v14M15 5v14" /> : <path d="M7 4l13 8-13 8z" />}</Icon>
          </button>
        )}
      </div>

      <figcaption className="app-media__note">
        {media.note?.[locale] ?? labels.mediaNote}
      </figcaption>

      {enlarged && (
        <dialog
          ref={dialogRef}
          className="app-lightbox"
          aria-label={labels.enlarged}
          onClose={() => setEnlarged(false)}
          onClick={e => {
            // The dialog itself is only hit around the visual
            if (e.target === e.currentTarget) dialogRef.current?.close();
          }}
        >
          <button
            type="button"
            className="app-lightbox__close"
            aria-label={labels.close}
            onClick={() => dialogRef.current?.close()}
          >
            <Icon>
              <path d="M18 6L6 18M6 6l12 12" />
            </Icon>
          </button>
          {/* On a phone the visual is wider than the screen and scrolls sideways */}
          <div
            className="app-lightbox__scroll"
            tabIndex={0}
            role="group"
            aria-label={labels.enlarged}
          >
            {isVideo ? (
              <video
                src={assetUrl(media.src)}
                poster={poster}
                aria-label={alt}
                controls
                muted
                loop
                playsInline
                preload="none"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- static export: no image optimizer
              <img src={assetUrl(imageSrc)} alt={alt} width={1600} height={1000} />
            )}
          </div>
        </dialog>
      )}
    </figure>
  );
}
