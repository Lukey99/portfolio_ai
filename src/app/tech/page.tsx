import { pageMetadata } from '@/lib/metadata';
import {
  AIWorkflowSection,
  QualitySummarySection,
  TechDecisionsSection,
  TechPageIntro,
} from '@/components/sections';
import { TechDivider, TECH_TINT } from '@/components/templates/TechDivider';

export const metadata = pageMetadata({
  title: 'Tech — Kévin Nguyen',
  description:
    'Trois décisions techniques, le workflow avec l’IA et la qualité du code en chiffres : tests unitaires, E2E et couverture.',
  path: '/tech/',
});

/** The essentials, readable in a minute. The detail is on /tech/coulisses/. */
export default function TechPage() {
  return (
    <div style={{ backgroundColor: 'var(--bg)', minHeight: '100vh' }}>
      <TechPageIntro />

      <TechDivider />
      <TechDecisionsSection />
      <TechDivider />
      <div style={TECH_TINT}>
        <AIWorkflowSection />
      </div>
      <TechDivider />
      <QualitySummarySection />
    </div>
  );
}
