'use client';

import Link from 'next/link';
import { useLocale } from '@/contexts/LocaleContext';

/** Top of /tech/coulisses/: title, a link to each section and back to /tech/. */
export function BehindPageIntro() {
  const { t } = useLocale();
  const toc = [
    { id: 'architecture', label: t.architecture.section.label },
    { id: 'storybook', label: t.storybook.section.title },
    { id: 'tests', label: t.tests.section.label },
    { id: 'tests-dashboard', label: t.testsDashboard.section.title },
    { id: 'api', label: t.api.section.title },
  ];

  return (
    <div className="page-hero">
      <div className="page-hero__glow" />
      <Link href="/tech/" className="page-hero__back">
        <span aria-hidden="true">← </span>
        {t.behindPage.backLink}
      </Link>
      <h1 className="page-hero__heading">{t.behindPage.title}</h1>
      <p className="page-hero__subtitle">{t.behindPage.subtitle}</p>
      <nav aria-label={t.behindPage.tocLabel} className="page-toc">
        <ol>
          {toc.map(item => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
