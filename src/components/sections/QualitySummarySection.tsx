'use client';

import { useReveal } from '@/hooks/useReveal';
import { useLocale } from '@/contexts/LocaleContext';
import { SectionTitle, CalloutCard } from '@/components/molecules';
import { TEST_STATS, UNIT_TOTAL, PLAYWRIGHT_TOTAL, COVERAGE_AVG } from '@/lib/generated/test-stats';

/** The essentials of the quality report, read from the generated test stats. */
export function QualitySummarySection() {
  const ref = useReveal();
  const { t, locale } = useLocale();
  const { section, unitLabel, e2eLabel, coverageLabel } = t.qualitySummary;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(
    new Date(TEST_STATS.generatedAt)
  );
  const figures = [
    { value: String(UNIT_TOTAL), label: unitLabel },
    { value: String(PLAYWRIGHT_TOTAL), label: e2eLabel },
    { value: `${COVERAGE_AVG} %`, label: coverageLabel },
  ];

  return (
    <section id="quality" ref={ref} className="section">
      <div className="container--wide">
        <SectionTitle {...section} subtitle={section.subtitle.replace('{date}', date)} />
        <dl className="quality-summary reveal reveal-s2">
          {figures.map(f => (
            <div key={f.label} className="glass-card quality-summary__item">
              <dt className="stat__label">{f.label}</dt>
              <dd className="quality-summary__value gradient-text">{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="quality-summary__callout">
          <CalloutCard
            title={t.techPage.callout.title}
            text={t.techPage.callout.text}
            href="/tech/coulisses/"
            linkLabel={t.techPage.callout.link}
          />
        </div>
      </div>
    </section>
  );
}
