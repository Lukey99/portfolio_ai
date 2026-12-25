import { ContactSection } from '@/components/sections';
import { portfolioData } from '@/lib/mock-data';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Contact — Kévin Nguyen',
  description: 'Contactez Kévin Nguyen, développeur front-end React / Vue / TypeScript.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <div style={{ backgroundColor: 'var(--bg)', minHeight: '100vh', paddingTop: '4rem' }}>
      <ContactSection info={portfolioData.personalInfo} />
    </div>
  );
}
