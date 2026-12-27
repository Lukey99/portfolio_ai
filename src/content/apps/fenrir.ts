import type { AppEntry } from './types';

const tags = ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'];

export const fenrir: AppEntry = {
  slug: 'fenrir',
  name: 'Fenrir',
  kind: 'web',
  tagline: { fr: 'Suivi de musculation', en: 'Strength-training tracker' },
  status: { fr: 'En pause', en: 'On hold' },
  tags: { fr: tags, en: tags },
  demoUrl: 'https://fenrir-steel.vercel.app/',
  codeUrl: 'https://github.com/Lukey99/fenrir',
  steps: {
    overview: {
      text: {
        fr: 'Une application gratuite de suivi de musculation, où chacun a son compte et suit ses propres progrès.',
        en: 'A free strength-training tracker, where everyone has their own account and follows their own progress.',
      },
      media: {
        type: 'image',
        src: '/apps/fenrir/overview.webp',
        alt: {
          fr: 'Tableau de bord de Fenrir : séances totales, activité des 14 derniers jours, profil, séance du jour et records récents.',
          en: "Fenrir's dashboard: total workouts, activity over the last 14 days, profile, today's workout and recent records.",
        },
      },
    },
    problem: {
      text: {
        fr: "Je voulais un suivi de séances complet et gratuit, que je puisse aussi ouvrir à ceux qui avaient envie de l'essayer.",
        en: 'I wanted a complete, free workout tracker that I could also open to anyone who felt like trying it.',
      },
      media: {
        type: 'image',
        src: '/apps/fenrir/problem.webp',
        alt: {
          fr: 'Deux pages de Fenrir : les records classés par groupe musculaire, et le suivi du poids de corps avec sa courbe.',
          en: 'Two Fenrir pages: records sorted by muscle group, and body-weight tracking with its curve.',
        },
      },
    },
    product: {
      text: {
        fr: {
          intro: "Deux priorités ont guidé l'appli :",
          bullets: [
            'Créer ses propres exercices et ses propres séances, plutôt que suivre un programme imposé.',
            'Saisir ses performances en temps réel, pendant la séance.',
          ],
        },
        en: {
          intro: 'Two priorities guided the app:',
          bullets: [
            'Creating your own exercises and workouts, rather than following a set programme.',
            'Logging your performance in real time, during the workout.',
          ],
        },
      },
      media: {
        type: 'image',
        src: '/apps/fenrir/product.webp',
        alt: {
          fr: "Deux pages de Fenrir : l'éditeur du programme Push Pull Legs, et une séance en cours avec les séries validées.",
          en: 'Two Fenrir pages: the editor of the Push Pull Legs programme, and a workout in progress with completed sets.',
        },
      },
    },
    tech: {
      text: {
        fr: 'Next.js, TypeScript, Prisma et PostgreSQL, avec authentification, tests Playwright et déploiement sur Vercel. Un moteur de progression estime le 1RM, la charge maximale sur une répétition.',
        en: 'Next.js, TypeScript, Prisma and PostgreSQL, with authentication, Playwright tests and deployment on Vercel. A progress engine estimates the 1RM, the maximum weight for a single rep.',
      },
      media: {
        type: 'image',
        src: '/apps/fenrir/tech.webp',
        alt: {
          fr: 'Page de progression du développé couché : 1RM estimé, meilleur poids, progression en pourcentage et courbes sur un mois.',
          en: 'Bench press progress page: estimated 1RM, best weight, percentage progress and curves over one month.',
        },
      },
    },
    role: {
      text: {
        fr: "J'ai défini l'UX et les fonctionnalités, puis guidé l'IA, qui a écrit presque tout le code. Projet en pause : en découvrant les artefacts, j'ai créé le Carnet de séance, que j'utilise aujourd'hui et que j'améliore régulièrement.",
        en: 'I defined the UX and the features, then guided the AI, which wrote almost all of the code. The project is on hold: when I discovered artifacts, I created Carnet de séance, which I use today and improve regularly.',
      },
      media: {
        type: 'image',
        src: '/apps/fenrir/role.webp',
        alt: {
          fr: 'Une séance Push en cours dans Fenrir : poids et répétitions saisis série par série.',
          en: 'A Push workout in progress in Fenrir: weights and reps logged set by set.',
        },
      },
    },
  },
};
