'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { AnimatedText, Button } from '@/components/atoms';
import { useLocale } from '@/contexts/LocaleContext';
import { apps, appPath } from '@/content/apps';
import { carnetDeSeance } from '@/content/apps/carnet-de-seance';
import { assetUrl } from '@/lib/asset';
import type { PersonalInfo } from '@/types/portfolio.types';

interface HeroProps {
  info: PersonalInfo;
}

const VISUAL = carnetDeSeance.steps.overview.media!;

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export function Hero({ info }: HeroProps) {
  const { t, locale } = useLocale();
  const stats = [
    t.hero.stats.years,
    { value: String(apps.length), label: t.hero.stats.appsLabel },
    t.hero.stats.toeic,
  ];
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section id="home" ref={sectionRef} className="hero">
      {/* Orbs */}
      <div className="hero__orbs">
        <div
          className="orb orb--violet"
          style={{ width: '700px', height: '700px', top: '-10%', right: '-10%' }}
        />
        <div
          className="orb orb--cyan"
          style={{ width: '500px', height: '500px', bottom: '-10%', left: '-10%' }}
        />
        <div className="hero__dots" />
      </div>

      {/* Content — y/opacity are Framer Motion animated values, must stay inline */}
      <motion.div style={{ y, opacity }} className="hero__content">
        <div className="container--full hero__grid">
          <div className="hero__intro">
            <div className="eyebrow eyebrow--hero a-fade-left d-0">
              <div className="eyebrow__line" />
              <span className="eyebrow__label">{info.title}</span>
            </div>

            <h1 className="hero__name">
              <AnimatedText text="KÉVIN" className="block font-black" delay={0} />{' '}
              <AnimatedText text="NGUYEN" gradient className="block font-black" delay={0.1} />
            </h1>

            <p className="hero__description a-fade-up d-1">{info.description}</p>
          </div>

          <div className="hero__cta-row a-fade-up d-2">
            <Button href="/apps/" variant="primary">
              {t.hero.ctaApps}
              <ArrowIcon />
            </Button>
            <Button href="/contact" variant="secondary">
              {t.hero.ctaContact}
              <ArrowIcon />
            </Button>
          </div>

          <figure className="hero__visual a-fade d-2">
            <Link href={appPath(carnetDeSeance.slug)} className="hero__visual-link">
              {/* A plain <img>: the static export has no image optimisation */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl(VISUAL.src)}
                alt={VISUAL.alt[locale]}
                width={1600}
                height={1000}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="hero__visual-img"
              />
              <figcaption className="hero__visual-caption">{t.hero.visualCaption}</figcaption>
            </Link>
          </figure>

          <div className="hero__stats-row a-fade-up d-3">
            {stats.map(s => (
              <div key={s.label}>
                <div className="stat__value">{s.value}</div>
                <div className="stat__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="hero__scroll-indicator a-fade d-4" aria-hidden="true">
        <span className="hero__scroll-label">{t.hero.scrollLabel}</span>
        <div className="hero__scroll-line scroll-bounce" />
      </div>
    </section>
  );
}
