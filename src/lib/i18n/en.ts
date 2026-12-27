import type { Translations } from './types';

export const en: Translations = {
  // ── Common ──────────────────────────────────────────────────
  common: {
    switchLocale: 'FR',
    contactCta: 'Contact me',
    seeRepo: 'See repo',
    visitSite: 'Visit site',
  },

  // ── Header ──────────────────────────────────────────────────
  meta: {
    homeTitle: 'Kévin Nguyen — Product-minded front-end developer',
    behindTitle: 'Behind the portfolio — Kévin Nguyen',
  },
  header: {
    navPortfolio: 'Portfolio',
    navApps: 'Applications',
    navTech: 'Tech',
    navContact: 'Contact',
    themeLight: 'Switch to light mode',
    themeDark: 'Switch to dark mode',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    switchLocaleLabel: 'Passer en français',
    skipToContent: 'Skip to content',
    homeLabel: 'Kévin Nguyen — home',
    mobileNavLabel: 'Main navigation',
  },

  // ── Applications page ───────────────────────────────────────
  appsPage: {
    menuLabel: 'Applications',
    groups: {
      artifact: {
        title: 'Claude artifacts',
        description: 'Web applications created and published directly in Claude.',
      },
      web: { title: 'Web apps' },
    },
    kinds: { artifact: 'Claude artifact', web: 'Web app' },
    chooseApp: 'Choose an application',
    steps: {
      overview: 'Overview',
      problem: 'Problem',
      product: 'Product choices',
      tech: 'Tech',
      role: 'My role',
    },
    previousStep: 'Previous step',
    nextStep: 'Next step',
    chooseStep: 'Choose a step',
    statusLabel: 'Status:',
    tagsLabel: 'Technologies',
    demo: 'View the demo',
    code: 'Code',
    mediaNote: 'Screenshots with made-up data',
    mediaMissing: 'Visual coming soon',
    enlarge: 'Enlarge the visual',
    enlarged: 'Enlarged visual',
    close: 'Close',
    play: 'Play the video',
    pause: 'Pause the video',
  },

  // ── Tech page intro ─────────────────────────────────────────
  techPage: {
    eyebrow: 'Stack & Methodology',
    subtitle: 'Decisions · AI and workflow · Quality',
    callout: {
      title: 'Want to dig deeper?',
      text: 'Architecture, components, tests and API: the full technical detail of this site.',
      link: 'Go behind the scenes',
    },
  },

  behindPage: {
    title: 'Behind the portfolio',
    subtitle: 'How this site is built, tested and documented.',
    tocLabel: 'Contents',
    backLink: 'Back to the Tech page',
  },

  decisions: {
    section: {
      number: '01',
      label: 'Decisions',
      title: 'Three technical decisions',
      subtitle: '',
    },
    labels: { problem: 'Problem', choice: 'Choice', result: 'Result' },
    items: [
      {
        title: 'Securing a shared design system (CheckMyGuest)',
        problem: 'Changing one component could alter the display of several applications.',
        choice: 'A monorepo, Storybook, and Chromatic visual tests in CI.',
        result: 'Visual and DOM changes are caught before release.',
      },
      {
        title: 'Not rebuilding everything (Jane Énergie)',
        problem: 'The design system had to match the mockups, with little time to maintain it.',
        choice:
          'Build our own components where the design required it and keep MUI for some others.',
        result: 'Less code and fewer tests to maintain, since MUI already tests its components.',
      },
      {
        title: 'Adding an app without touching the components (this portfolio)',
        problem: 'Each new app needed a page, two languages and visuals.',
        choice: 'One typed content file per app, which generates the menu, the page and its URL.',
        result: 'A missing translation triggers a TypeScript error before release.',
      },
    ],
  },

  qualitySummary: {
    section: {
      number: '03',
      label: 'Quality',
      title: 'Tests and coverage',
      subtitle: 'Figures from the last test sync, on {date}.',
    },
    unitLabel: 'Unit tests',
    e2eLabel: 'E2E tests',
    coverageLabel: 'Average coverage',
  },

  // ── Hero ────────────────────────────────────────────────────
  hero: {
    ctaApps: 'See my apps',
    ctaContact: 'Contact me',
    stats: {
      years: { value: '3+', label: 'Years of experience' },
      appsLabel: 'Apps created',
      toeic: { value: '925', label: 'TOEIC English' },
    },
    visualCaption: 'Carnet de séance, the app I use every day',
    scrollLabel: 'Scroll',
  },

  // ── Portfolio sections ───────────────────────────────────────
  sections: {
    apps: {
      number: '01',
      label: 'Apps',
      title: 'What I build',
      subtitle: 'Apps born from real needs, from idea to prototype or daily use.',
      allLink: 'See all {n} apps',
    },
    experience: {
      number: '02',
      label: 'Experience',
      title: 'My Career',
      subtitle: 'Business tools, design systems and teams I have helped work better.',
    },
    skills: {
      number: '04',
      label: 'Skills',
      title: 'My Stack',
      subtitle: 'The tools I know well and can discuss in depth.',
    },
    projects: {
      number: '03',
      label: 'Projects',
      title: 'Entrepreneurial project',
      subtitle: 'Personal initiatives that reflect my passion for product and user experience.',
    },
    education: {
      number: '05',
      label: 'Education',
      title: 'My Studies',
      subtitle: 'A solid academic background that combines theory and practice.',
    },
    profile: {
      number: '06',
      label: 'Profile',
      title: 'About me',
      subtitle: 'Languages I speak and interests that shape my approach to work.',
    },
  },

  experienceTypes: {
    'full-time': 'Permanent',
    internship: 'Final-year internship',
    apprenticeship: 'Apprenticeship',
    entrepreneur: 'Project',
  },

  // ── Portfolio data ───────────────────────────────────────────
  data: {
    personalTitle: 'Product-minded front-end developer',
    personalDescription:
      'I imagine, design and build useful apps, with AI as part of my workflow. In companies, I have built design systems and business tools with Vue and React.',
    experiences: [
      {
        id: 'jane-energie',
        title: 'Front-End Developer',
        company: 'Jane Énergie',
        period: 'Jul 2025 — Feb 2026',
        type: 'internship',
        description: [
          'Overhauled the front end of a SaaS for managing collective solar self-consumption projects (React, TypeScript)',
          'Built the design system and reorganised the code around atomic design',
          'Developed the project creation and monitoring flows, with Mapbox maps',
          'Structured commits and pull requests, and pair-programmed with the team',
        ],
      },
      {
        id: 'checkmyguest',
        title: 'Front-End Developer',
        company: 'CheckMyGuest',
        period: '2022 — 2024',
        type: 'full-time',
        description: [
          'Built around 90% of the features of Uman, the in-house CRM for bookings, properties and owners',
          'Gradually migrated from Vue 2 to Vue 3 / Nuxt and adopted TypeScript',
          'Created a design system shared by several applications in a monorepo',
          'Added visual regression tests to the CI pipeline (Storybook, Chromatic)',
          'Front-end lead, mentoring an international team of 4 developers',
        ],
      },
      {
        id: 'credit-agricole',
        title: 'Apprentice Developer',
        company: 'Crédit Agricole Assurances',
        period: '2020 — 2022',
        type: 'apprenticeship',
        description: [
          'Migrated 3 intranet applications from Silverlight to Vue.js, used by around 3,000 employees',
          'Developed the .NET API and deployed with IIS and SharePoint',
          'Designed the interfaces and ran sessions with business teams to clarify their needs',
          'Supported branch managers, maintained the apps and wrote the documentation',
        ],
      },
      {
        id: 'ratp',
        title: 'Apprentice IoT Engineer',
        company: 'RATP',
        period: '2019 — 2020',
        type: 'apprenticeship',
        description: [
          'Installed and configured connected sensors to monitor train power supply',
          'Built ThingsBoard dashboards to follow the data in real time',
          'Wrote Python and JavaScript data collection scripts',
        ],
      },
    ],
    education: [
      {
        id: 'esiea',
        degree: 'Digital Engineering Degree',
        school: 'ESIEA Paris',
        period: '2019 — 2022',
        specialization: 'Software Engineering major · degree awarded in 2026',
      },
      {
        id: 'iut',
        degree: 'DUT Electrical Engineering and Industrial Computing',
        school: 'IUT de Créteil Vitry',
        period: '2017 — 2019',
      },
    ],
    skills: [
      {
        id: 'front-end',
        name: 'Front-end',
        icon: '⚡',
        skills: ['Vue', 'Nuxt', 'React', 'Next.js', 'TypeScript'],
      },
      {
        id: 'design-system',
        name: 'Design system',
        icon: '✦',
        skills: ['Storybook', 'Chromatic', 'SCSS', 'Tailwind CSS'],
      },
      {
        id: 'workflow',
        name: 'Workflow',
        icon: '◈',
        skills: ['Git', 'Claude Code', 'Cursor', 'Vitest', 'Playwright'],
      },
    ],
    projects: [
      {
        id: 'aerin-studio',
        title: 'Co-Founder',
        company: 'Aerin Studio',
        period: '2026 — Present',
        description: [
          'Developing and customising the Shopify e-commerce website',
          'Front-end integration and optimisation of mobile and desktop user experience',
          'Contributing to art direction and brand visual identity',
          'Retouching and editing product visuals and marketing content',
          'Collaborating on branding, visual universe and interface consistency',
        ],
        tags: ['Shopify', 'Front-End', 'Art Direction', 'Branding', 'UI/UX'],
        link: 'https://aerin-studio.com',
      },
    ],
    languages: [
      { name: 'French', level: 'Native language' },
      { name: 'English', level: 'TOEIC 925' },
      { name: 'Vietnamese', level: 'Basic knowledge' },
    ],
    interests: [
      { name: 'Music', description: 'Composer, performer', icon: '🎵' },
      { name: 'Audiovisual', description: 'Video editing and photography', icon: '📷' },
    ],
  },

  // ── Contact page ─────────────────────────────────────────────
  contact: {
    eyebrow: '01 — Contact',
    title: "Let's work together",
    emailLabel: 'My email address',
    emailCta: 'Send an email',
    emailCopied: 'Email copied!',
    emailCopyFailed: "Couldn't copy: select the address above.",
    emailItemLabel: 'Email',
    phoneItemLabel: 'Phone',
    locationItemLabel: 'Location',
    githubItemLabel: 'GitHub',
    copyright: `© ${new Date().getFullYear()} Kévin Nguyen — All rights reserved`,
    builtWith: 'Next.js · TypeScript · Framer Motion',
  },

  // ── Profile section ──────────────────────────────────────────
  profile: {
    languagesHeading: 'Languages',
    interestsHeading: 'Interests',
  },

  // ── Tech: AI Workflow ────────────────────────────────────────
  aiWorkflow: {
    section: {
      number: '02',
      label: 'AI & Workflow',
      title: 'Augmented productivity',
      subtitle:
        'I integrate Cursor and Claude Code into my daily workflow to automate repetitive tasks and focus on what creates real value.',
    },
    workflow: [
      {
        title: 'Code audits',
        desc: 'Automatic detection of bugs, anti-patterns and quality drift before every merge.',
        benefit: 'Consistent quality at every merge, without manual supervision',
      },
      {
        title: 'Writing tests',
        desc: 'Generating unit and e2e tests covering edge cases identified during the audit.',
        benefit: 'Extended coverage to edge cases, generated in seconds',
      },
      {
        title: 'Optimisations',
        desc: 'Bundle analysis, render performance and network request profiling to ship faster.',
        benefit: 'Bundle, render and network profiled at every release',
      },
      {
        title: 'Pull Requests',
        desc: 'Generated descriptions, assisted review and refactor suggestions within the PR cycle.',
        benefit: 'Auto-generated descriptions and documented merge cycle',
      },
    ],
  },

  // ── Tech: API ────────────────────────────────────────────────
  api: {
    section: {
      number: '05',
      label: 'REST API',
      title: 'API Demo',
      subtitle:
        'Next.js route handlers exposing portfolio data. Click an endpoint to run a live fetch.',
    },
    idleText: 'Select an endpoint',
    responseLabel: 'JSON response',
    errorLabel: 'Error',
    endpoints: [
      { label: 'Portfolio', desc: 'Full portfolio data.' },
      { label: 'Experiences', desc: 'List of professional experiences.' },
      { label: 'Skills', desc: 'Technical skill categories.' },
      { label: 'Education', desc: 'Academic background and degrees.' },
      { label: 'Projects', desc: 'Side projects and achievements.' },
    ],
  },

  // ── Tech: Architecture ───────────────────────────────────────
  architecture: {
    section: {
      number: '01',
      label: 'Architecture',
      title: 'Atomic Design',
      subtitle:
        'The UI follows the Atomic Design pattern — each level is independent, testable, and reusable across multiple contexts.',
    },
    layers: [
      { label: 'Atoms', description: 'Elementary building blocks — no application logic' },
      { label: 'Molecules', description: 'Combinations of atoms with a single responsibility' },
      { label: 'Organisms', description: 'Standalone sections composed of molecules' },
      { label: 'Templates', description: 'Structural layout — no hardcoded data' },
      { label: 'Pages', description: 'Next.js routes — final assembly with real data' },
    ],
    stats: [{ label: 'Atoms' }, { label: 'Molecules' }, { label: 'Organisms' }, { label: 'Pages' }],
    demoLabel: 'Interactive demo',
    demoSteps: [
      { label: 'Assembled', desc: 'The UI as the user sees it — no visible seam between levels.' },
      {
        label: 'Organism',
        desc: 'Orchestrates a list of generic items and delegates the rendering of each via a render prop.',
      },
      {
        label: 'Molecule',
        desc: 'Assembles Badge + GradientText + text from visual props — no domain coupling.',
      },
      {
        label: 'Atoms',
        desc: 'Indivisible building blocks — each lives in its own logic, reused everywhere.',
      },
    ],
  },

  // ── Tech: Storybook ──────────────────────────────────────────
  storybook: {
    section: {
      number: '02',
      label: 'Storybook',
      title: 'Component library',
      subtitle:
        'Every component is documented and isolated — variants, props, interactive states and realistic sample data.',
    },
    atomsLabel: 'Atoms',
    moleculesLabel: 'Molecules',
    exploreTitle: 'Explore the full Storybook',
    exploreLaunch: 'Run locally:',
    exploreRepoBtn: 'See repo',
    showcaseDescriptions: [
      'Primary (gradient) or secondary (outline) button; accepts href or onClick.',
      'Inline label to type content: violet accent, cyan or neutral.',
      'Technology chip used in project cards and skill grids.',
      'Span with violet → cyan gradient, used for headings and key names.',
      'Card with badge, period, title, subtitle and bullet list. Used in Timelines.',
      'Card with 3D tilt on hover, achievement list and tech tags.',
      'Education card with diploma icon, institution, title and optional detail.',
      'Contact row with icon, label and value — clickable when an href is provided.',
      'Bento card with emoji icon, category name and list of tech tags.',
    ],
  },

  // ── Tech: Tests ──────────────────────────────────────────────
  tests: {
    section: {
      number: '03',
      label: 'Tests & Quality',
      title: 'Test coverage',
      subtitle:
        'Unit tests on atoms, molecules and hooks — E2E tests on critical user flows. Run in CI on every push.',
    },
    totalLabel: 'tests total',
    filesLabel: 'test files',
    passingLabel: '% of unit tests passing',
    runnerCountTemplate: '{tests} tests · {files} files',
    passedLabel: 'passed',
    vitestLabel: 'Vitest + React Testing Library',
    playwrightLabel: 'Playwright E2E',
    ghActionsBtn: 'View GitHub Actions',
    unitSuiteTests: [
      [
        'starts in dark mode by default',
        'detects light mode from html class (anti-flash)',
        'toggle → light mode + class + localStorage',
        'toggle → dark mode, removes class',
        'two consecutive toggles return to initial state',
        'follows the system while no choice is saved',
        'ignores the system once a choice is made',
      ],
      [
        'renders an <a> when href is provided',
        'renders a <button> when href is absent',
        'btn--primary class by default',
        'btn--secondary class with secondary variant',
        'rel="noopener noreferrer" on target _blank',
        'no rel when target is not _blank',
      ],
      [
        'displays its content',
        'dim variant by default',
        'badge--accent with accent variant',
        'badge--cyan with cyan variant',
      ],
      ['displays its content', 'applies the chip class'],
      [
        'displays the watermark number as decoration',
        'displays the label with the number',
        'displays the title in h2',
        'displays the subtitle when provided',
        'does not display subtitle when absent',
      ],
      [
        'displays title, subtitle and period',
        'displays the badge passed as prop',
        'displays a different badge',
        'displays all bullet points',
      ],
      [
        'displays the label and value',
        'renders a clickable link when href provided',
        'does not render a link when href is absent',
        'displays the icon',
      ],
      [
        'GET /api/portfolio — returns 200',
        'returns the 5 main keys',
        'personalInfo contains name and email',
        'GET /api/portfolio/experiences — returns 200',
        'returns an array of 4 experiences',
        'each experience has a valid id, company and type',
        'GET /api/portfolio/skills — returns 200',
        'returns 3 categories with id, name and skills[]',
        'GET /api/portfolio/education — returns 200',
        'returns 2 education entries with id and degree',
        'GET /api/portfolio/projects — returns 200',
        'returns 1 project with tags[]',
      ],
    ],
    e2eSuiteLabels: ['Dark/light theme', 'Navigation'],
    e2eSuiteTests: [
      [
        'loads in dark mode by default',
        'toggle switches to light mode',
        'toggle switches back to dark mode',
        'theme persists after page reload',
        'localStorage contains the correct theme',
        'with no saved choice, a light system gives the light theme',
        'the saved choice wins over the system',
      ],
      [
        'header visible on load',
        'logo points to /',
        'the Experiences section exists',
        'scrolling to Experiences brings it into view',
        'email button visible and clickable on contact page',
        'header Contact me CTA → /contact/',
      ],
    ],
  },

  // ── Tech: TestsDashboard ─────────────────────────────────────
  testsDashboard: {
    section: {
      number: '04',
      label: 'Quality Report',
      title: 'Quality dashboard',
      subtitle:
        'Overall score, CI/CD pipeline and per-component coverage — a complete view of code reliability.',
    },
    tabs: [{ label: 'Overview' }, { label: 'Pipeline' }, { label: 'Coverage' }, { label: 'Why?' }],
    globalStats: [
      { label: 'Tests', sub: '{types} types · {skipped} skipped' },
      { label: 'Failures', sub: 'Unit tests, last sync' },
      { label: 'Avg. cov.', sub: 'Average 6 layers' },
    ],
    pipelineCiLabel: 'CI/CD Pipeline',
    ciLinkLabel: 'See the CI',
    stagePassedLabel: 'Passed at the last sync',
    pipelineSummaryTemplate: '{tests} tests',
    syncedTemplate: 'Last sync: {date}',
    coverageAtomicLabel: 'Coverage by atomic layer',
    coverageWeakPrefix: 'Weak point:',
    pipelineStatsLabels: ['Stages', 'Tests', 'Status'],
    pipelineDetails: [
      'TypeScript strict + ESLint — 0 errors',
      '{files} Vitest files in total · App · Atoms · Molecules · Organisms · Hooks · Service · Lib',
      '5 REST routes · {api} tests · mocked data',
      'axe-core + Playwright · dark & light mode · WCAG 2A + 2AA',
      'Playwright · navigation + page content',
      'LCP < 2.5s · CLS < 0.1 · TTFB < 500ms',
    ],
    coverageLayerLabel: 'By atomic layer',
    coverageGapsLabel: 'Identified gaps',
    coverageComponentLabel: 'By component',
    coveredLabel: 'covered',
    notCoveredLabel: 'not covered',
    componentColLabel: 'Component',
    covColLabel: 'Cov.',
    missingLabel: 'missing',
    coverageGapNotes: [
      'Unit tests covered ({unit} tests in total). E2E and benchmarks to complete for full coverage.',
      'Only covered by accessibility tests. 2-3 unit tests would be sufficient.',
      'E2E and benchmark missing. Frequently used component.',
      'Hook with no direct rendering — A11y not applicable, Bench optional.',
    ],
    priorityMeta: { high: 'Critical', medium: 'Moderate', low: 'Low' },
    whyAnglesLabel: '6 test angles',
    whyReasonItems: [
      {
        title: 'Deploy without fear',
        statSuffix: 'regression',
        statLabel: 'undetected in production',
        body: 'A green pipeline = deployable code. No more manual checks before every release: if the {unit} unit tests pass, we ship.',
      },
      {
        title: 'Fix early',
        statSuffix: '',
        statLabel: 'of unit test feedback',
        body: 'A bug caught by a test is fixed in minutes. Detected in production, it costs a hotfix, a rollback, and sometimes an all-nighter.',
      },
      {
        title: 'Living documentation',
        statSuffix: 'cases',
        statLabel: 'of specified behaviour',
        body: "Each test describes what a component should do. Unlike comments, tests don't lie: if the code changes, the test fails.",
      },
      {
        title: 'Refactor freely',
        statSuffix: 'tests',
        statLabel: 'as a safety net',
        body: 'Changing the implementation without touching the tests validates that behaviour is preserved. Tests test the what, not the how.',
      },
    ],
    whyTestItems: [
      {
        tool: 'Vitest + Testing Library',
        points: [
          'Validate each component in isolation — catch regressions without opening a browser',
          'Document expected behaviour: tests are the living spec for the component',
          'Test hooks and services without a DOM — fast feedback, no browser needed',
        ],
      },
      {
        tool: 'axe-core + Playwright',
        points: [
          'Ensure no one is excluded — 0 WCAG violation = 0 person left behind',
          'Auto-detect missing ARIA, forgotten alt texts and insufficient colour contrasts',
          "Both themes (dark/light) are validated: contrasts don't drift based on the theme",
        ],
      },
      {
        tool: 'Vitest + fetch mock',
        points: [
          'Decouple data format validation from display logic',
          'Ensure each route returns the right HTTP code and the expected exact structure',
          'Catch a schema change before it reaches the components that render it',
        ],
      },
      {
        tool: 'Playwright',
        points: [
          'Reproduce a real user journey — navigation, transitions, Next.js hydration',
          'Detect what unit tests miss: routing bugs, broken anchors, scroll issues',
          'A real Chromium, not a mock — if it passes here, it passes for the user',
        ],
      },
      {
        tool: 'PerformanceObserver + Playwright',
        points: [
          "Measure LCP, CLS and TTFB automatically — don't wait for a complaint to investigate",
          'Prevent silent regression of Core Web Vitals after every refactor',
          'API response time < 200ms validated each run: no surprises in production',
        ],
      },
      {
        tool: 'Vitest bench',
        points: [
          'Detect if a component became much slower to render — before the PR merges',
          'Compare variants objectively: reproducible numbers, not subjective impression',
          'Badge, Button, Tag, SectionTitle, TimelineCard: render time measured by benchmark',
        ],
      },
    ],
  },
};
