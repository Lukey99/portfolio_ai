'use client';

import { useState } from 'react';
import { Badge, Button, Tag } from '@/components/atoms';
import { AppMedia, StepBar } from '@/components/molecules';
import { STEP_IDS, type AppEntry, type StepText } from '@/content/apps';
import { useLocale } from '@/contexts/LocaleContext';

function StepBody({ text }: { text: StepText }) {
  if (typeof text === 'string') return <p className="app-carousel__paragraph">{text}</p>;
  return (
    <>
      {text.intro && <p className="app-carousel__paragraph">{text.intro}</p>}
      <ul className="bullet-list bullet-list--lg">
        {text.bullets.map(item => (
          <li key={item} className="bullet-list__item">
            <span className="bullet-list__dot bullet-list__dot--cyan" />
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

/** One app, told in five steps. Its name, status, tags and links stay visible. */
export function AppCarousel({ app }: { app: AppEntry }) {
  const { t, locale } = useLocale();
  const labels = t.appsPage;
  const [current, setCurrent] = useState(0);
  const stepId = STEP_IDS[current];
  const step = app.steps[stepId];

  return (
    <article className="app-carousel">
      <header className="app-carousel__header">
        <div className="app-carousel__title">
          <h1 className="app-carousel__name">{app.name}</h1>
          <Badge variant="accent">
            <span className="sr-only">{labels.statusLabel} </span>
            {app.status[locale]}
          </Badge>
        </div>

        <ul className="sc-tags" aria-label={labels.tagsLabel}>
          {app.tags[locale].map(tag => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>

        {(app.demoUrl || app.codeUrl) && (
          <div className="app-carousel__links">
            {app.demoUrl && (
              <Button variant="primary" href={app.demoUrl} target="_blank">
                {labels.demo}
              </Button>
            )}
            {app.codeUrl && (
              <Button variant="secondary" href={app.codeUrl} target="_blank">
                {labels.code}
              </Button>
            )}
          </div>
        )}
      </header>

      <StepBar
        steps={STEP_IDS.map(id => labels.steps[id])}
        current={current}
        onChange={setCurrent}
        labels={{
          previous: labels.previousStep,
          next: labels.nextStep,
          choose: labels.chooseStep,
        }}
      />

      <div key={stepId} className="app-carousel__step">
        <AppMedia media={step.media} />
        <div className="app-carousel__text">
          <h2 className="app-carousel__step-title">{labels.steps[stepId]}</h2>
          <StepBody text={step.text[locale]} />
        </div>
      </div>
    </article>
  );
}
