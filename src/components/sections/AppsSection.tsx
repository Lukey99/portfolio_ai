'use client';

import Link from 'next/link';
import { useReveal } from '@/hooks/useReveal';
import { useLocale } from '@/contexts/LocaleContext';
import { SectionTitle } from '@/components/molecules';
import { Button } from '@/components/atoms';
import { apps, appPath } from '@/content/apps';
import { assetUrl } from '@/lib/asset';

/** The apps marked `featured`, in the order of the app list. */
export const featuredApps = apps.filter(app => app.featured);

export function AppsSection() {
  const ref = useReveal();
  const { t, locale } = useLocale();
  const { allLink, ...title } = t.sections.apps;

  return (
    <section id="apps" ref={ref} className="section--fixed">
      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>
        <SectionTitle {...title} />

        <ul className="featured-apps">
          {featuredApps.map((app, i) => {
            const media = app.steps.overview.media;
            return (
              <li key={app.slug} className={`reveal reveal-s${i + 1}`}>
                <article className="glass-card featured-app">
                  {media ? (
                    // A plain <img>: the static export has no image optimisation
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={assetUrl(media.poster ?? media.src)}
                      alt={media.alt[locale]}
                      width={1600}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                      className="featured-app__img"
                    />
                  ) : (
                    <div className="featured-app__img featured-app__img--empty">
                      {t.appsPage.mediaMissing}
                    </div>
                  )}
                  <div className="featured-app__body">
                    <h3 className="featured-app__name">
                      {/* The link covers the whole card (::after) */}
                      <Link href={appPath(app.slug)} className="featured-app__link">
                        {app.name}
                      </Link>
                    </h3>
                    <p className="featured-app__tagline">{app.tagline[locale]}</p>
                    <p className="featured-app__status">
                      <span className="sr-only">{t.appsPage.statusLabel} </span>
                      {app.status[locale]}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <div className="featured-apps__more reveal">
          <Button variant="secondary" href="/apps/">
            {allLink.replace('{n}', String(apps.length))}
          </Button>
        </div>
      </div>
    </section>
  );
}
