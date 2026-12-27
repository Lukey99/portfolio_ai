'use client';

import { useReveal } from '@/hooks/useReveal';
import { useLocale } from '@/contexts/LocaleContext';
import { SectionTitle } from '@/components/molecules';

export function TechDecisionsSection() {
  const ref = useReveal();
  const { t } = useLocale();
  const { section, labels, items } = t.decisions;

  return (
    <section id="decisions" ref={ref} className="section">
      <div className="container--wide">
        <SectionTitle {...section} />
        <ol className="decisions">
          {items.map((item, i) => (
            <li key={item.title} className={`glass-card decision reveal reveal-s${i + 1}`}>
              <h3 className="decision__title">{item.title}</h3>
              <dl className="decision__steps">
                <div>
                  <dt>{labels.problem}</dt>
                  <dd>{item.problem}</dd>
                </div>
                <div>
                  <dt>{labels.choice}</dt>
                  <dd>{item.choice}</dd>
                </div>
                <div>
                  <dt>{labels.result}</dt>
                  <dd>{item.result}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
