'use client';

import { portfolioData } from '@/lib/mock-data';
import { useLocale } from '@/contexts/LocaleContext';
import { MainLayout } from '@/components/templates/MainLayout';
import { Hero, AppsSection, ProfileSection } from '@/components/sections';
import { Timeline, BentoGrid, CardList } from '@/components/organisms';
import { TimelineCard, CredentialCard, ShowcaseCard, BentoCell } from '@/components/molecules';
import {
  toTimelineCardProps,
  toCredentialCardProps,
  toShowcaseCardProps,
  toBentoCellProps,
} from '@/adapters/portfolio';

export default function HomePage() {
  const { t } = useLocale();

  const personalInfo = {
    ...portfolioData.personalInfo,
    title: t.data.personalTitle,
    description: t.data.personalDescription,
    languages: t.data.languages,
    interests: t.data.interests,
  };

  return (
    <MainLayout
      hero={<Hero info={personalInfo} />}
      sections={[
        <AppsSection key="apps" />,
        <Timeline
          key="experience"
          sectionId="experience"
          title={t.sections.experience}
          items={t.data.experiences}
          renderItem={(exp, i) => (
            <TimelineCard {...toTimelineCardProps(exp, t.experienceTypes)} index={i} />
          )}
        />,
        <CardList
          key="projects"
          sectionId="projects"
          title={t.sections.projects}
          items={t.data.projects}
          renderItem={(proj, i) => (
            <ShowcaseCard {...toShowcaseCardProps(proj)} index={i} linkLabel={t.common.visitSite} />
          )}
        />,
        <BentoGrid
          key="skills"
          sectionId="skills"
          title={t.sections.skills}
          // Three equal columns from 900px; two below, the last one full width
          items={t.data.skills.map(data => ({ data, colSpan: 2 }))}
          renderItem={(skill, i) => <BentoCell {...toBentoCellProps(skill)} index={i} />}
        />,
        <Timeline
          key="education"
          sectionId="education"
          title={t.sections.education}
          items={t.data.education}
          renderItem={(edu, i) => <CredentialCard {...toCredentialCardProps(edu)} index={i} />}
        />,
        <ProfileSection key="profile" info={personalInfo} />,
      ]}
    />
  );
}
