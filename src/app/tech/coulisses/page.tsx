import dynamic from 'next/dynamic';
import { pageMetadata } from '@/lib/metadata';
import { fr } from '@/lib/i18n/fr';
import { ApiSection, BehindPageIntro, StorybookSection, TestsSection } from '@/components/sections';
import { TechDivider, TECH_TINT } from '@/components/templates/TechDivider';

const TestsDashboardSection = dynamic(
  () =>
    import('@/components/sections/TestsDashboardSection').then(m => ({
      default: m.TestsDashboardSection,
    })),
  { loading: () => <div style={{ minHeight: '400px' }} /> }
);

const ArchitectureSection = dynamic(
  () =>
    import('@/components/sections/ArchitectureSection').then(m => ({
      default: m.ArchitectureSection,
    })),
  { loading: () => <div style={{ minHeight: '200px' }} /> }
);

export const metadata = pageMetadata({
  // Translated on the client by LocaleProvider (meta.behindTitle)
  title: fr.meta.behindTitle,
  description:
    'Comment ce site est construit, testé et documenté : architecture atomique, Storybook, tests, dashboard qualité et API.',
  path: '/tech/coulisses/',
});

export default function BehindPage() {
  return (
    <div style={{ backgroundColor: 'var(--bg)', minHeight: '100vh' }}>
      <BehindPageIntro />

      <TechDivider />
      <div style={TECH_TINT}>
        <ArchitectureSection />
      </div>
      <TechDivider />
      <StorybookSection />
      <TechDivider />
      <div style={TECH_TINT}>
        <TestsSection />
      </div>
      <TechDivider />
      <TestsDashboardSection />
      <TechDivider />
      <div style={TECH_TINT}>
        <ApiSection />
      </div>
    </div>
  );
}
