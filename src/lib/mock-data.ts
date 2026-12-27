import type { Portfolio } from '@/types/portfolio.types';

export const portfolioData: Portfolio = {
  personalInfo: {
    name: 'Kévin Nguyen',
    title: 'Développeur front-end orienté produit',
    description:
      "Développeur front-end spécialisé en création d'interfaces scalables et performantes (React / Vue), avec une forte exigence sur le pixel perfect et l'expérience utilisateur. Expérience dans la mise en place de design systems et l'amélioration des workflows d'équipe.",
    phone: '07 77 69 01 82',
    email: 'kevinngn.2802@gmail.com',
    location: 'Montlhéry, 91',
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
};
