import type { Translations } from './types';

export const fr: Translations = {
  // ── Common ──────────────────────────────────────────────────
  common: {
    switchLocale: 'EN',
    contactCta: 'Me contacter',
    seeRepo: 'Voir le repo',
    visitSite: 'Voir le site',
  },

  // ── Header ──────────────────────────────────────────────────
  meta: {
    homeTitle: 'Kévin Nguyen — Développeur front-end orienté produit',
    behindTitle: 'Les coulisses du portfolio — Kévin Nguyen',
  },
  header: {
    navPortfolio: 'Portfolio',
    navApps: 'Applications',
    navTech: 'Tech',
    navContact: 'Contact',
    themeLight: 'Passer en mode clair',
    themeDark: 'Passer en mode sombre',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    switchLocaleLabel: 'Switch to English',
    skipToContent: 'Aller au contenu',
    homeLabel: 'Kévin Nguyen — accueil',
    mobileNavLabel: 'Navigation principale',
  },

  // ── Applications page ───────────────────────────────────────
  appsPage: {
    menuLabel: 'Applications',
    groups: {
      artifact: {
        title: 'Artefacts Claude',
        description: 'Applications web créées et publiées directement dans Claude.',
      },
      web: { title: 'Apps web' },
    },
    kinds: { artifact: 'Artefact Claude', web: 'App web' },
    chooseApp: 'Choisir une application',
    steps: {
      overview: 'Aperçu',
      problem: 'Problème',
      product: 'Choix produit',
      tech: 'Tech',
      role: 'Mon rôle',
    },
    previousStep: 'Étape précédente',
    nextStep: 'Étape suivante',
    chooseStep: 'Choisir une étape',
    statusLabel: 'Statut :',
    tagsLabel: 'Technos',
    demo: 'Voir la démo',
    code: 'Code',
    mediaNote: 'Captures avec des données fictives',
    mediaMissing: 'Visuel à venir',
    enlarge: 'Agrandir le visuel',
    enlarged: 'Visuel agrandi',
    close: 'Fermer',
    play: 'Lire la vidéo',
    pause: 'Mettre la vidéo en pause',
  },

  // ── Tech page intro ─────────────────────────────────────────
  techPage: {
    eyebrow: 'Stack & Méthodologie',
    subtitle: 'Décisions · IA et workflow · Qualité',
    callout: {
      title: 'Envie de creuser ?',
      text: 'Architecture, composants, tests et API : tout le détail technique de ce site.',
      link: 'Voir les coulisses',
    },
  },

  behindPage: {
    title: 'Les coulisses du portfolio',
    subtitle: 'Comment ce site est construit, testé et documenté.',
    tocLabel: 'Sommaire',
    backLink: 'Retour à la page Tech',
  },

  decisions: {
    section: {
      number: '01',
      label: 'Décisions',
      title: 'Trois décisions techniques',
      subtitle: '',
    },
    labels: { problem: 'Problème', choice: 'Choix', result: 'Résultat' },
    items: [
      {
        title: 'Sécuriser un design system partagé (CheckMyGuest)',
        problem:
          "Une modification d'un composant pouvait changer l'affichage de plusieurs applications.",
        choice: 'Un monorepo, Storybook, et des tests visuels Chromatic dans la CI.',
        result: 'Les changements visuels et de DOM sont détectés avant la mise en ligne.',
      },
      {
        title: 'Ne pas tout recoder (Jane Énergie)',
        problem:
          'Le design system devait suivre les maquettes, avec peu de temps pour le maintenir.',
        choice:
          "Créer nos composants quand le design l'exigeait et garder MUI pour certains autres.",
        result: 'Moins de code et de tests à maintenir, car MUI teste déjà ses composants.',
      },
      {
        title: 'Ajouter une appli sans toucher aux composants (ce portfolio)',
        problem: 'Chaque nouvelle appli demandait une page, deux langues et des visuels.',
        choice:
          'Un fichier de contenu typé par appli, qui génère le menu, la fiche et son adresse.',
        result: 'Une traduction oubliée provoque une erreur TypeScript avant la mise en ligne.',
      },
    ],
  },

  qualitySummary: {
    section: {
      number: '03',
      label: 'Qualité',
      title: 'Tests et couverture',
      subtitle: 'Chiffres de la dernière synchronisation des tests, le {date}.',
    },
    unitLabel: 'Tests unitaires',
    e2eLabel: 'Tests E2E',
    coverageLabel: 'Couverture moyenne',
  },

  // ── Hero ────────────────────────────────────────────────────
  hero: {
    ctaApps: 'Voir mes applications',
    ctaContact: 'Me contacter',
    stats: {
      years: { value: '3+', label: "Années d'expérience" },
      appsLabel: 'Applis imaginées',
      toeic: { value: '925', label: 'TOEIC anglais' },
    },
    visualCaption: "Carnet de séance, l'appli que j'utilise au quotidien",
    scrollLabel: 'Défiler',
  },

  // ── Portfolio sections ───────────────────────────────────────
  sections: {
    apps: {
      number: '01',
      label: 'Applications',
      title: 'Ce que je construis',
      subtitle: "Des applis nées de besoins réels, de l'idée au prototype ou à l'usage quotidien.",
      allLink: 'Voir les {n} applications',
    },
    experience: {
      number: '02',
      label: 'Expériences',
      title: 'Mon Parcours',
      subtitle:
        "Des outils métier, des design systems et des équipes que j'ai aidées à mieux travailler.",
    },
    skills: {
      number: '04',
      label: 'Compétences',
      title: 'Ma Stack',
      subtitle: 'Les outils que je maîtrise et dont je peux parler en détail.',
    },
    projects: {
      number: '03',
      label: 'Projets',
      title: 'Projet entrepreneurial',
      subtitle:
        "Des initiatives personnelles qui reflètent ma passion pour le produit et l'expérience utilisateur.",
    },
    education: {
      number: '05',
      label: 'Formation',
      title: 'Mon Cursus',
      subtitle: 'Un parcours académique solide qui allie théorie et pratique.',
    },
    profile: {
      number: '06',
      label: 'Profil',
      title: 'À propos de moi',
      subtitle: "Langues maîtrisées et centres d'intérêt qui façonnent ma vision du travail.",
    },
  },

  experienceTypes: {
    'full-time': 'CDI',
    internship: "Stage de fin d'études",
    apprenticeship: 'Alternance',
    entrepreneur: 'Projet',
  },

  // ── Portfolio data ───────────────────────────────────────────
  data: {
    personalTitle: 'Développeur front-end orienté produit',
    personalDescription:
      "J'imagine, je conçois et je développe des applis utiles, en m'appuyant sur l'IA. En entreprise, j'ai construit des design systems et des outils métier en Vue et React.",
    experiences: [
      {
        id: 'jane-energie',
        title: 'Développeur Front-End',
        company: 'Jane Énergie',
        period: 'Juil. 2025 — Févr. 2026',
        type: 'internship',
        description: [
          "Refonte du front-end d'un SaaS de pilotage de projets d'autoconsommation collective (React, TypeScript)",
          'Création du design system et réorganisation du code en atomic design',
          'Développement des parcours de création et de pilotage de projets, avec cartes Mapbox',
          "Structuration des commits et des pull requests, pair programming avec l'équipe",
        ],
      },
      {
        id: 'checkmyguest',
        title: 'Développeur Front-End',
        company: 'CheckMyGuest',
        period: '2022 — 2024',
        type: 'full-time',
        description: [
          "Développement d'environ 90 % des fonctionnalités d'Uman, le CRM interne qui réunit réservations, logements et propriétaires",
          'Migration progressive de Vue 2 vers Vue 3 / Nuxt et adoption de TypeScript',
          "Création d'un design system partagé entre plusieurs applications dans un monorepo",
          'Tests de régression visuelle intégrés à la CI (Storybook, Chromatic)',
          "Référent front-end, accompagnement d'une équipe de 4 développeurs à l'international",
        ],
      },
      {
        id: 'credit-agricole',
        title: 'Apprenti Développeur',
        company: 'Crédit Agricole Assurances',
        period: '2020 — 2022',
        type: 'apprenticeship',
        description: [
          'Migration de 3 applications intranet de Silverlight vers Vue.js, utilisées par environ 3 000 collaborateurs',
          "Développement de l'API .NET, déploiement avec IIS et SharePoint",
          'Conception des interfaces et ateliers avec les équipes métier pour préciser les besoins',
          "Support aux responsables d'agence, maintenance et documentation",
        ],
      },
      {
        id: 'ratp',
        title: 'Apprenti Ingénieur IoT',
        company: 'RATP',
        period: '2019 — 2020',
        type: 'apprenticeship',
        description: [
          "Installation et configuration de capteurs connectés pour surveiller l'alimentation des rames",
          'Création de tableaux de bord ThingsBoard pour suivre les données en temps réel',
          'Scripts Python et JavaScript de collecte de données',
        ],
      },
    ],
    education: [
      {
        id: 'esiea',
        degree: "Diplôme d'Ingénieur du Numérique",
        school: 'ESIEA Paris',
        period: '2019 — 2022',
        specialization: 'Majeure Software Engineering · diplôme obtenu en 2026',
      },
      {
        id: 'iut',
        degree: 'DUT Génie Électrique et Informatique Industrielle',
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
        name: 'Méthode',
        icon: '◈',
        skills: ['Git', 'Claude Code', 'Cursor', 'Vitest', 'Playwright'],
      },
    ],
    projects: [
      {
        id: 'aerin-studio',
        title: 'Co-Fondateur',
        company: 'Aerin Studio',
        period: '2026 — Présent',
        description: [
          'Développement et personnalisation du site e-commerce Shopify',
          "Intégration front-end et optimisation de l'expérience utilisateur mobile et desktop",
          "Participation à la direction artistique et à l'identité visuelle de la marque",
          'Retouche et montage des visuels produits et contenus marketing',
          "Collaboration sur le branding, l'univers visuel et la cohérence des interfaces",
        ],
        tags: ['Shopify', 'Front-End', 'Direction Artistique', 'Branding', 'UI/UX'],
        link: 'https://aerin-studio.com',
      },
    ],
    languages: [
      { name: 'Français', level: 'Langue maternelle' },
      { name: 'Anglais', level: 'TOEIC 925' },
      { name: 'Vietnamien', level: 'Notions' },
    ],
    interests: [
      { name: 'Musique', description: 'Compositeur, interprète', icon: '🎵' },
      { name: 'Audiovisuel', description: 'Montage vidéo et photographie', icon: '📷' },
    ],
  },

  // ── Contact page ─────────────────────────────────────────────
  contact: {
    eyebrow: '01 — Contact',
    title: 'Travaillons ensemble',
    emailLabel: 'Mon adresse email',
    emailCta: 'Envoyer un email',
    emailCopied: 'Email copié !',
    emailCopyFailed: "Copie impossible : sélectionnez l'adresse ci-dessus.",
    emailItemLabel: 'Email',
    phoneItemLabel: 'Téléphone',
    locationItemLabel: 'Localisation',
    githubItemLabel: 'GitHub',
    copyright: `© ${new Date().getFullYear()} Kévin Nguyen — Tous droits réservés`,
    builtWith: 'Next.js · TypeScript · Framer Motion',
  },

  // ── Profile section ──────────────────────────────────────────
  profile: {
    languagesHeading: 'Langues',
    interestsHeading: "Centres d'intérêt",
  },

  // ── Tech: AI Workflow ────────────────────────────────────────
  aiWorkflow: {
    section: {
      number: '02',
      label: 'IA & Workflow',
      title: 'Productivité augmentée',
      subtitle:
        "J'intègre Cursor et Claude Code dans mon workflow quotidien pour automatiser les tâches répétitives et me concentrer sur ce qui crée de la valeur.",
    },
    workflow: [
      {
        title: 'Audits de code',
        desc: 'Détection automatique des bugs, anti-patterns et dérives qualité avant chaque merge.',
        benefit: 'Qualité homogène à chaque merge, sans supervision manuelle',
      },
      {
        title: 'Rédaction de tests',
        desc: "Génération de tests unitaires et e2e couvrant les cas limites identifiés à l'audit.",
        benefit: 'Couverture étendue aux cas limites, générée en quelques secondes',
      },
      {
        title: 'Optimisations',
        desc: 'Analyse du bundle, des perfs de rendu et des requêtes réseau pour livrer plus vite.',
        benefit: 'Bundle, rendu et réseau analysés à chaque livraison',
      },
      {
        title: 'Pull Requests',
        desc: 'Descriptions générées, review assistée et suggestions de refactor dans le cycle PR.',
        benefit: 'Descriptions auto-générées et cycle de merge documenté',
      },
    ],
  },

  // ── Tech: API ────────────────────────────────────────────────
  api: {
    section: {
      number: '05',
      label: 'API REST',
      title: 'Démo API',
      subtitle:
        'Route handlers Next.js qui exposent les données du portfolio. Cliquez sur un endpoint pour exécuter un fetch en direct.',
    },
    idleText: 'Sélectionnez un endpoint',
    responseLabel: 'Réponse JSON',
    errorLabel: 'Erreur',
    endpoints: [
      { label: 'Portfolio', desc: 'Intégralité des données du portfolio.' },
      { label: 'Expériences', desc: 'Liste des expériences professionnelles.' },
      { label: 'Compétences', desc: 'Catégories de compétences techniques.' },
      { label: 'Formation', desc: 'Parcours académique et diplômes.' },
      { label: 'Projets', desc: 'Side projects et réalisations.' },
    ],
  },

  // ── Tech: Architecture ───────────────────────────────────────
  architecture: {
    section: {
      number: '01',
      label: 'Architecture',
      title: 'Design atomique',
      subtitle:
        "L'UI suit le pattern Atomic Design — chaque niveau est indépendant, testable, et réutilisable dans plusieurs contextes.",
    },
    layers: [
      { label: 'Atomes', description: 'Briques élémentaires — aucune logique applicative' },
      { label: 'Molécules', description: "Combinaisons d'atomes avec une responsabilité unique" },
      { label: 'Organismes', description: 'Sections autonomes composées de molécules' },
      { label: 'Templates', description: 'Mise en page structurelle — pas de données en dur' },
      { label: 'Pages', description: 'Routes Next.js — assemblage final avec données réelles' },
    ],
    stats: [
      { label: 'Atomes' },
      { label: 'Molécules' },
      { label: 'Organismes' },
      { label: 'Pages' },
    ],
    demoLabel: 'Démo interactive',
    demoSteps: [
      {
        label: 'Assemblé',
        desc: "L'UI telle que l'utilisateur la voit — aucune couture visible entre les niveaux.",
      },
      {
        label: 'Organisme',
        desc: "Orchestre une liste d'items génériques et délègue le rendu de chacun via une render prop.",
      },
      {
        label: 'Molécule',
        desc: 'Assemble Badge + GradientText + textes à partir de props visuelles — sans couplage au domaine.',
      },
      {
        label: 'Atomes',
        desc: 'Briques indivisibles — chacune vit dans sa propre logique, réutilisée partout.',
      },
    ],
  },

  // ── Tech: Storybook ──────────────────────────────────────────
  storybook: {
    section: {
      number: '02',
      label: 'Storybook',
      title: 'Bibliothèque de composants',
      subtitle:
        "Chaque composant est documenté et isolé — variants, props, états interactifs et données d'exemple réalistes.",
    },
    atomsLabel: 'Atomes',
    moleculesLabel: 'Molécules',
    exploreTitle: 'Explorer le Storybook complet',
    exploreLaunch: 'Lancer en local :',
    exploreRepoBtn: 'Voir le repo',
    showcaseDescriptions: [
      'Bouton primaire (gradient) ou secondaire (outline) ; accepte href ou onClick.',
      'Étiquette inline pour typer un contenu : accent violet, cyan ou neutre.',
      'Chip technologie utilisé dans les cartes de projets et compétences.',
      'Span avec dégradé violet → cyan, utilisé pour les titres et noms clés.',
      'Carte avec badge, période, titre, sous-titre et liste de points. Utilisé dans les Timelines.',
      'Carte avec tilt 3D au survol, liste de réalisations et tags technologiques.',
      'Carte de formation avec icône diplôme, institution, titre et détail optionnel.',
      'Ligne de contact avec icône, label et valeur — cliquable si un href est fourni.',
      'Bento card avec icône emoji, nom de catégorie et liste de tags technologiques.',
    ],
  },

  // ── Tech: Tests ──────────────────────────────────────────────
  tests: {
    section: {
      number: '03',
      label: 'Tests & Qualité',
      title: 'Couverture de tests',
      subtitle:
        'Tests unitaires sur les atomes, molécules et hooks — tests E2E sur les flux utilisateur critiques. Exécutés en CI à chaque push.',
    },
    totalLabel: 'tests au total',
    filesLabel: 'fichiers de tests',
    passingLabel: '% de tests unitaires réussis',
    runnerCountTemplate: '{tests} tests · {files} fichiers',
    passedLabel: 'réussi',
    vitestLabel: 'Vitest + React Testing Library',
    playwrightLabel: 'Playwright E2E',
    ghActionsBtn: 'Voir les actions GitHub',
    unitSuiteTests: [
      [
        'démarre en mode sombre par défaut',
        'détecte le mode clair depuis la classe html (anti-flash)',
        'toggle → mode clair + classe + localStorage',
        'toggle → mode sombre, supprime la classe',
        "deux toggles consécutifs reviennent à l'état initial",
        "suit le système tant qu'aucun choix n'est enregistré",
        'ignore le système une fois le choix fait',
      ],
      [
        'rend un <a> quand href est fourni',
        'rend un <button> quand href est absent',
        'classe btn--primary par défaut',
        'classe btn--secondary avec variant secondary',
        'rel="noopener noreferrer" sur target _blank',
        "pas de rel quand target n'est pas _blank",
      ],
      [
        'affiche son contenu',
        'variante dim par défaut',
        'badge--accent avec variant accent',
        'badge--cyan avec variant cyan',
      ],
      ['affiche son contenu', 'applique la classe chip'],
      [
        'affiche le numéro watermark en décoratif',
        'affiche le label avec le numéro',
        'affiche le titre en h2',
        'affiche le subtitle quand fourni',
        "n'affiche pas de subtitle quand absent",
      ],
      [
        'affiche titre, sous-titre et période',
        'affiche le badge passé en prop',
        'affiche un badge différent',
        'affiche tous les points de la liste',
      ],
      [
        'affiche le label et la valeur',
        'rend un lien cliquable quand href fourni',
        'ne rend pas de lien quand href absent',
        "affiche l'icône",
      ],
      [
        'GET /api/portfolio — retourne 200',
        'retourne les 5 clés principales',
        'personalInfo contient name et email',
        'GET /api/portfolio/experiences — retourne 200',
        'retourne un tableau de 4 expériences',
        'chaque expérience a un id, company et type valide',
        'GET /api/portfolio/skills — retourne 200',
        'retourne 3 catégories avec id, name et skills[]',
        'GET /api/portfolio/education — retourne 200',
        'retourne 2 formations avec id et degree',
        'GET /api/portfolio/projects — retourne 200',
        'retourne 1 projet avec tags[]',
      ],
    ],
    e2eSuiteLabels: ['Thème dark/light', 'Navigation'],
    e2eSuiteTests: [
      [
        'charge en mode sombre par défaut',
        'toggle passe en mode clair',
        'toggle repasse en mode sombre',
        'thème persiste après rechargement de page',
        'localStorage contient le bon thème',
        'sans choix enregistré, un système clair donne le thème clair',
        "le choix enregistré l'emporte sur le système",
      ],
      [
        'header visible dès le chargement',
        'le logo pointe vers /',
        'la section Expériences existe',
        'scroller vers Expériences la met en vue',
        'bouton email visible et cliquable sur la page contact',
        'CTA Me contacter du header → /contact/',
      ],
    ],
  },

  // ── Tech: TestsDashboard ─────────────────────────────────────
  testsDashboard: {
    section: {
      number: '04',
      label: 'Quality Report',
      title: 'Dashboard qualité',
      subtitle:
        'Score global, pipeline CI/CD et couverture par composant — vue complète de la fiabilité du code.',
    },
    tabs: [
      { label: 'Vue globale' },
      { label: 'Pipeline' },
      { label: 'Couverture' },
      { label: 'Pourquoi ?' },
    ],
    globalStats: [
      { label: 'Tests', sub: '{types} types · {skipped} ignoré' },
      { label: 'Échecs', sub: 'Tests unitaires, dernière synchro' },
      { label: 'Couv. moy', sub: 'Moyenne 6 couches' },
    ],
    pipelineCiLabel: 'Pipeline CI/CD',
    ciLinkLabel: 'Voir la CI',
    stagePassedLabel: 'Réussi à la dernière synchro',
    pipelineSummaryTemplate: '{tests} tests',
    syncedTemplate: 'Dernière synchro : {date}',
    coverageAtomicLabel: 'Couverture par couche atomique',
    coverageWeakPrefix: 'Point faible :',
    pipelineStatsLabels: ['Étapes', 'Tests', 'Statut'],
    pipelineDetails: [
      'TypeScript strict + ESLint — 0 erreur',
      '{files} fichiers Vitest au total · App · Atoms · Molecules · Organisms · Hooks · Service · Lib',
      '5 routes REST · {api} tests · données mockées',
      'axe-core + Playwright · dark & light mode · WCAG 2A + 2AA',
      'Playwright · navigation + contenu des pages',
      'LCP < 2.5s · CLS < 0.1 · TTFB < 500ms',
    ],
    coverageLayerLabel: 'Par couche atomique',
    coverageGapsLabel: 'Lacunes identifiées',
    coverageComponentLabel: 'Par composant',
    coveredLabel: 'couvert',
    notCoveredLabel: 'non couvert',
    componentColLabel: 'Composant',
    covColLabel: 'Cov.',
    missingLabel: 'manquant',
    coverageGapNotes: [
      'Tests unitaires couverts ({unit} tests au total). E2E et benchmarks à compléter pour une couverture totale.',
      'Uniquement couvert en accessibilité. 2-3 tests unitaires seraient suffisants.',
      'E2E et benchmark manquants. Composant fréquemment utilisé.',
      'Hook sans rendu direct — A11y non applicable, Bench optionnel.',
    ],
    priorityMeta: { high: 'Critique', medium: 'Modéré', low: 'Faible' },
    whyAnglesLabel: '6 angles de tir',
    whyReasonItems: [
      {
        title: 'Déployer sans peur',
        statSuffix: 'régression',
        statLabel: 'non détectée en production',
        body: 'Un pipeline vert = un code déployable. Fini les vérifications manuelles avant chaque release : si les {unit} tests unitaires passent, on ship.',
      },
      {
        title: 'Corriger au plus tôt',
        statSuffix: '',
        statLabel: 'de feedback via les tests unitaires',
        body: 'Un bug attrapé par un test se corrige en minutes. Détecté en production, il coûte un hotfix, un rollback, et parfois une nuit blanche.',
      },
      {
        title: 'Documentation vivante',
        statSuffix: 'cas',
        statLabel: 'de comportement spécifiés',
        body: "Chaque test décrit ce qu'un composant doit faire. Contrairement aux commentaires, les tests ne mentent pas : si le code change, le test échoue.",
      },
      {
        title: 'Refactoriser librement',
        statSuffix: 'tests',
        statLabel: 'de filet de sécurité',
        body: "Changer l'implémentation sans toucher les tests valide que le comportement est préservé. Les tests testent le quoi, pas le comment.",
      },
    ],
    whyTestItems: [
      {
        tool: 'Vitest + Testing Library',
        points: [
          'Valider chaque composant isolément — détecter une régression sans ouvrir le navigateur',
          'Documenter le comportement attendu : les tests sont la spec vivante du composant',
          'Tester hooks et services sans DOM — un retour rapide, sans navigateur',
        ],
      },
      {
        tool: 'axe-core + Playwright',
        points: [
          "Garantir que personne n'est exclu — 0 violation WCAG = 0 personne laissée de côté",
          'Détecter automatiquement les ARIA manquants, alt texts oubliés et contrastes insuffisants',
          'Les deux thèmes (dark/light) sont validés : les contrastes ne varient pas selon le thème',
        ],
      },
      {
        tool: 'Vitest + fetch mock',
        points: [
          "Découpler la validation du format de données de la logique d'affichage",
          "S'assurer que chaque route retourne le bon code HTTP et la structure exacte attendue",
          "Attraper un changement de schéma avant qu'il n'atteigne les composants qui l'affichent",
        ],
      },
      {
        tool: 'Playwright',
        points: [
          'Reproduire le parcours utilisateur réel — navigation, transitions, hydratation Next.js',
          "Détecter ce que les tests unitaires ne voient pas : bug de routing, d'anchor, de scroll",
          "Un vrai Chromium, pas un mock — si ça passe ici, ça passe chez l'utilisateur",
        ],
      },
      {
        tool: 'PerformanceObserver + Playwright',
        points: [
          'Mesurer LCP, CLS et TTFB automatiquement — ne pas attendre une plainte pour investiguer',
          'Éviter la régression silencieuse des Core Web Vitals après chaque refactorisation',
          'Temps de réponse API < 200ms validé à chaque run : pas de surprise en prod',
        ],
      },
      {
        tool: 'Vitest bench',
        points: [
          'Détecter si un composant est devenu bien plus lent à rendre — avant que la PR merge',
          "Comparer variantes objectivement : chiffres reproductibles, pas d'impression subjective",
          'Badge, Button, Tag, SectionTitle, TimelineCard : temps de rendu mesuré par benchmark',
        ],
      },
    ],
  },
};
