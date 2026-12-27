import type { AppEntry } from './types';

export const carnetDeSeance: AppEntry = {
  slug: 'carnet-de-seance',
  name: 'Carnet de séance',
  kind: 'artifact',
  featured: true,
  tagline: { fr: 'Sport et nutrition', en: 'Training and nutrition' },
  status: { fr: 'Utilisé au quotidien', en: 'Used daily' },
  tags: {
    fr: ['JavaScript', 'Base de données partagée', 'IA intégrée'],
    en: ['JavaScript', 'Shared database', 'Built-in AI'],
  },
  steps: {
    overview: {
      text: {
        fr: "Mon carnet de musculation sur téléphone : programmes, séances, repas et progression au même endroit. C'est l'appli que j'utilise et que j'améliore le plus.",
        en: 'My strength-training log on my phone: programmes, workouts, meals and progress in one place. It is the app I use and improve the most.',
      },
      media: {
        type: 'image',
        src: '/apps/carnet-de-seance/overview.webp',
        alt: {
          fr: "Trois écrans de téléphone : l'accueil avec la séance du jour et les macros, une séance de tirage en cours avec ses séries, et la courbe de force estimée d'un exercice.",
          en: "Three phone screens: the home page with today's workout and macros, a pull workout in progress with its sets, and an exercise's estimated strength curve.",
        },
      },
    },
    problem: {
      text: {
        fr: 'Je notais mes séances dans une appli de notes, puis je recopiais tout pour suivre mes progrès. Je voulais saisir chaque série pendant la séance et voir ma progression se mettre à jour toute seule.',
        en: 'I used to write my workouts in a notes app, then copy everything out again to track my progress. I wanted to log each set during the workout and see my progress update by itself.',
      },
      media: {
        type: 'image',
        src: '/apps/carnet-de-seance/problem.webp',
        alt: {
          fr: 'Deux écrans de téléphone : la saisie des poids et des répétitions pendant une séance, puis la courbe de progression du développé incliné.',
          en: 'Two phone screens: weights and reps being logged during a workout, then the progress curve of the incline press.',
        },
      },
    },
    product: {
      text: {
        fr: {
          bullets: [
            "J'ai remplacé les repas à cocher par une saisie des macros.",
            "J'ai ajouté un deuxième profil quand j'ai commencé à coacher un ami.",
            "J'ai enrichi le bilan de fin de séance pour comprendre pourquoi la force baisse.",
          ],
        },
        en: {
          bullets: [
            'I replaced the meal checklist with macro logging.',
            'I added a second profile when I started coaching a friend.',
            'I expanded the end-of-workout review to understand why strength drops.',
          ],
        },
      },
      media: {
        type: 'image',
        src: '/apps/carnet-de-seance/product.webp',
        alt: {
          fr: "Trois écrans de téléphone : la saisie des macros du jour, l'accueil avec les séances du deuxième profil, et le bilan de fin de séance avec une fatigue estimée à 45 sur 100.",
          en: "Three phone screens: the day's macro logging, the home page with the second profile's workouts, and the end-of-workout review with fatigue estimated at 45 out of 100.",
        },
      },
    },
    tech: {
      text: {
        fr: 'JavaScript sans framework et base de données partagée. Un moteur de calcul estime la force, note la fatigue de 0 à 100 et propose les prochaines charges. Claude rédige ensuite le débrief à partir de ces résultats.',
        en: 'JavaScript without a framework, and a shared database. A calculation engine estimates strength, scores fatigue from 0 to 100 and suggests the next weights. Claude then writes the debrief from these results.',
      },
      media: {
        type: 'image',
        src: '/apps/carnet-de-seance/tech.webp',
        alt: {
          fr: 'Trois écrans de téléphone : le score de fatigue et ses facteurs, les raisons possibles d’une baisse de force, et les charges proposées pour la prochaine séance.',
          en: 'Three phone screens: the fatigue score and its factors, possible reasons for a drop in strength, and the weights suggested for the next workout.',
        },
      },
    },
    role: {
      text: {
        fr: 'Fonctionnalités et design imaginés par moi, code écrit avec Claude. Je teste à chaque séance et je décide de la suite.',
        en: 'I came up with the features and design; the code was written with Claude. I test it at every workout and decide what comes next.',
      },
      media: {
        type: 'image',
        src: '/apps/carnet-de-seance/role.webp',
        alt: {
          fr: "Deux écrans de téléphone : la liste des programmes avec leurs jours d'entraînement, et la fiche d'un exercice avec les muscles sollicités.",
          en: 'Two phone screens: the list of programmes with their training days, and an exercise sheet showing the muscles worked.',
        },
      },
    },
  },
};
