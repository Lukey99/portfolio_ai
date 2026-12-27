import type { AppKind, StepId } from '@/content/apps/types';
import type { Experience } from '@/types/portfolio.types';

export type Locale = 'fr' | 'en';

export interface SectionTitleData {
  number: string;
  label: string;
  title: string;
  subtitle: string;
}

export interface Translations {
  // ── Common ──────────────────────────────────────────────────
  common: {
    switchLocale: string;
    contactCta: string;
    seeRepo: string;
    visitSite: string;
  };

  // ── Header ──────────────────────────────────────────────────
  meta: {
    /** Document title of the home page */
    homeTitle: string;
    /** Document title of /tech/coulisses/ (the other pages' titles are language-neutral) */
    behindTitle: string;
  };
  header: {
    navPortfolio: string;
    navApps: string;
    navTech: string;
    navContact: string;
    themeLight: string;
    themeDark: string;
    menuOpen: string;
    menuClose: string;
    switchLocaleLabel: string;
    skipToContent: string;
    homeLabel: string;
    mobileNavLabel: string;
  };

  // ── Applications page ───────────────────────────────────────
  appsPage: {
    menuLabel: string;
    groups: Record<AppKind, { title: string; description?: string }>;
    kinds: Record<AppKind, string>;
    chooseApp: string;
    steps: Record<StepId, string>;
    previousStep: string;
    nextStep: string;
    chooseStep: string;
    statusLabel: string;
    tagsLabel: string;
    demo: string;
    code: string;
    mediaNote: string;
    mediaMissing: string;
    enlarge: string;
    enlarged: string;
    close: string;
    play: string;
    pause: string;
  };

  // ── Tech page intro ─────────────────────────────────────────
  techPage: {
    eyebrow: string;
    subtitle: string;
    /** Card at the bottom of /tech/, towards /tech/coulisses/ */
    callout: { title: string; text: string; link: string };
  };

  // ── /tech/coulisses/ ────────────────────────────────────────
  behindPage: {
    title: string;
    subtitle: string;
    tocLabel: string;
    backLink: string;
  };

  // ── Tech: three decisions ───────────────────────────────────
  decisions: {
    section: SectionTitleData;
    labels: { problem: string; choice: string; result: string };
    items: { title: string; problem: string; choice: string; result: string }[];
  };

  // ── Tech: quality summary ───────────────────────────────────
  qualitySummary: {
    /** subtitle holds {date}, the date of the last `npm run sync-tests` */
    section: SectionTitleData;
    unitLabel: string;
    e2eLabel: string;
    coverageLabel: string;
  };

  // ── Hero ────────────────────────────────────────────────────
  hero: {
    ctaApps: string;
    ctaContact: string;
    /** The number of apps is computed from the app list */
    stats: {
      years: { value: string; label: string };
      appsLabel: string;
      toeic: { value: string; label: string };
    };
    /** Under the Carnet de séance visual */
    visualCaption: string;
    scrollLabel: string;
  };

  // ── Portfolio section titles ─────────────────────────────────
  sections: {
    /** allLink holds {n}, the number of apps */
    apps: SectionTitleData & { allLink: string };
    experience: SectionTitleData;
    skills: SectionTitleData;
    projects: SectionTitleData;
    education: SectionTitleData;
    profile: SectionTitleData;
  };

  /** Contract type shown on each experience card */
  experienceTypes: Record<Experience['type'], string>;

  // ── Portfolio content ────────────────────────────────────────
  data: {
    personalTitle: string;
    personalDescription: string;
    experiences: {
      id: string;
      company: string;
      title: string;
      period: string;
      type: Experience['type'];
      description: string[];
    }[];
    education: {
      id: string;
      degree: string;
      school: string;
      period: string;
      specialization?: string;
    }[];
    skills: { id: string; name: string; icon: string; skills: string[] }[];
    projects: {
      id: string;
      title: string;
      company: string;
      period: string;
      description: string[];
      tags: string[];
      link?: string;
    }[];
    languages: { name: string; level: string }[];
    interests: { name: string; description: string; icon: string }[];
  };

  // ── Contact page ─────────────────────────────────────────────
  contact: {
    eyebrow: string;
    title: string;
    emailLabel: string;
    emailCta: string;
    emailCopied: string;
    emailCopyFailed: string;
    emailItemLabel: string;
    phoneItemLabel: string;
    locationItemLabel: string;
    githubItemLabel: string;
    copyright: string;
    builtWith: string;
  };

  // ── Profile section ──────────────────────────────────────────
  profile: {
    languagesHeading: string;
    interestsHeading: string;
  };

  // ── Tech: AI Workflow ────────────────────────────────────────
  aiWorkflow: {
    section: SectionTitleData;
    workflow: { title: string; desc: string; benefit: string }[];
  };

  // ── Tech: API ────────────────────────────────────────────────
  api: {
    section: SectionTitleData;
    idleText: string;
    responseLabel: string;
    errorLabel: string;
    endpoints: { label: string; desc: string }[];
  };

  // ── Tech: Architecture ───────────────────────────────────────
  architecture: {
    section: SectionTitleData;
    layers: { label: string; description: string }[];
    stats: { label: string }[];
    demoLabel: string;
    demoSteps: { label: string; desc: string }[];
  };

  // ── Tech: Storybook ──────────────────────────────────────────
  storybook: {
    section: SectionTitleData;
    atomsLabel: string;
    moleculesLabel: string;
    exploreTitle: string;
    exploreLaunch: string;
    exploreRepoBtn: string;
    showcaseDescriptions: string[];
  };

  // ── Tech: Tests ──────────────────────────────────────────────
  tests: {
    section: SectionTitleData;
    totalLabel: string;
    filesLabel: string;
    passingLabel: string;
    /** {tests} and {files} */
    runnerCountTemplate: string;
    passedLabel: string;
    vitestLabel: string;
    playwrightLabel: string;
    ghActionsBtn: string;
    unitSuiteTests: readonly (readonly string[])[];
    e2eSuiteLabels: readonly string[];
    e2eSuiteTests: readonly (readonly string[])[];
  };

  // ── Tech: TestsDashboard ─────────────────────────────────────
  testsDashboard: {
    section: SectionTitleData;
    tabs: { label: string }[];

    // Global view
    /** `sub` may hold {types} and {skipped} */
    globalStats: { label: string; sub: string }[];
    pipelineCiLabel: string;
    /** Link to the CI runs, the only proof that the whole pipeline passed */
    ciLinkLabel: string;
    /** Read by screen readers for a stage the generated stats confirm */
    stagePassedLabel: string;
    /** {tests} */
    pipelineSummaryTemplate: string;
    /** {date}: date of the last `npm run sync-tests` */
    syncedTemplate: string;
    coverageAtomicLabel: string;
    coverageWeakPrefix: string;

    // Pipeline view
    pipelineStatsLabels: [string, string, string];
    /** May hold {files} and {api} */
    pipelineDetails: string[];

    // Coverage view
    coverageLayerLabel: string;
    coverageGapsLabel: string;
    coverageComponentLabel: string;
    coveredLabel: string;
    notCoveredLabel: string;
    componentColLabel: string;
    covColLabel: string;
    missingLabel: string;
    /** May hold {unit} */
    coverageGapNotes: string[];
    priorityMeta: { high: string; medium: string; low: string };

    // Why view
    whyAnglesLabel: string;
    whyReasonItems: {
      title: string;
      statSuffix: string;
      statLabel: string;
      /** May hold {unit} */
      body: string;
    }[];
    whyTestItems: { tool: string; points: string[] }[];
  };
}
