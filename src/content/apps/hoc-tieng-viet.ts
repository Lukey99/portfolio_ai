import type { AppEntry } from './types';

export const hocTiengViet: AppEntry = {
  slug: 'hoc-tieng-viet',
  name: 'Học tiếng Việt',
  kind: 'artifact',
  featured: true,
  tagline: { fr: 'Apprendre le vietnamien du Sud', en: 'Learning Southern Vietnamese' },
  status: { fr: 'Utilisé régulièrement', en: 'Used regularly' },
  tags: {
    fr: ['JavaScript', 'IA générative', 'Synthèse vocale'],
    en: ['JavaScript', 'Generative AI', 'Text-to-speech'],
  },
  steps: {
    overview: {
      text: {
        fr: 'Une appli pour apprendre le vietnamien du Sud par petites leçons, avec du son, des jeux et des révisions. Un mot, un sujet ou un domaine suffit pour créer une nouvelle leçon presque instantanément.',
        en: 'An app for learning Southern Vietnamese in small lessons, with audio, games and reviews. A word, a topic or a field is enough to create a new lesson almost instantly.',
      },
      media: {
        type: 'image',
        src: '/apps/hoc-tieng-viet/overview.webp',
        alt: {
          fr: 'Trois écrans de téléphone : le parcours de leçons, un exercice de traduction, et le coach qui crée des leçons sur mesure.',
          en: 'Three phone screens: the lesson path, a translation exercise, and the coach that creates custom lessons.',
        },
      },
    },
    problem: {
      text: {
        fr: 'Je voulais apprendre le vietnamien tel que mes parents le parlent, avec le vocabulaire du Sud, par sessions assez courtes pour tenir dans une pause.',
        en: 'I wanted to learn Vietnamese the way my parents speak it, with Southern vocabulary, in sessions short enough to fit into a break.',
      },
      media: {
        type: 'image',
        src: '/apps/hoc-tieng-viet/problem.webp',
        alt: {
          fr: 'Deux écrans de téléphone : le parcours avec les étapes « À table » et « Phrases en famille », et un exercice sur la phrase « Con ăn cơm chưa? ».',
          en: 'Two phone screens: the path with the “At the table” and “Family phrases” stages, and an exercise on the phrase “Con ăn cơm chưa?”.',
        },
      },
    },
    product: {
      text: {
        fr: {
          bullets: [
            "Plutôt qu'un programme figé, l'appli crée des leçons à la demande. Un repas de famille ou un voyage qui approche ? On tape le thème et on s'entraîne.",
            'Elle repère les tons que je confonds et me les fait retravailler.',
            "Elle s'appuie sur des phrases qu'on entend vraiment en famille.",
          ],
        },
        en: {
          bullets: [
            'Rather than a fixed syllabus, the app creates lessons on demand. A family meal or a trip coming up? Type the theme and practise.',
            'It spots the tones I mix up and makes me practise them again.',
            'It is built on phrases you really hear in a family.',
          ],
        },
      },
      media: {
        type: 'video',
        src: '/apps/hoc-tieng-viet/product.mp4',
        poster: '/apps/hoc-tieng-viet/product-poster.webp',
        alt: {
          fr: "Vidéo : le thème « À la plage » est saisi dans le coach, une nouvelle étape s'ajoute au parcours, puis la leçon commence avec les mots « biển » (la mer) et « cát » (le sable).",
          en: 'Video: the theme “At the beach” is typed into the coach, a new stage is added to the path, then the lesson starts with the words “biển” (the sea) and “cát” (sand).',
        },
        note: {
          fr: 'Reconstitution : contenu de la leçon et délai simulés',
          en: 'Re-enactment: simulated lesson content and delay',
        },
      },
    },
    tech: {
      text: {
        fr: "JavaScript, révision espacée, synthèse vocale, reconnaissance vocale et coach IA. L'IA génère le contenu d'une leçon à partir du thème, directement dans l'appli. Les 54 leçons du parcours ont été parcourues par des tests automatiques. Limite connue : la voix a souvent l'accent du Nord.",
        en: 'JavaScript, spaced repetition, text-to-speech, speech recognition and an AI coach. The AI generates the content of a lesson from its theme, right inside the app. Automated tests have run through all 54 lessons of the path. Known limitation: the voice often has a Northern accent.',
      },
      media: {
        type: 'image',
        src: '/apps/hoc-tieng-viet/tech.webp',
        alt: {
          fr: "Deux écrans de téléphone : l'alphabet du Sud à écouter lettre par lettre, et la page de révision avec les tons confondus.",
          en: 'Two phone screens: the Southern alphabet to listen to letter by letter, and the review page with the tones that get mixed up.',
        },
      },
    },
    role: {
      text: {
        fr: "Fonctionnalités et design imaginés par moi, code écrit avec Claude. Je repère les défauts en l'utilisant.",
        en: 'I came up with the features and design; the code was written with Claude. I spot the flaws by using it.',
      },
      media: {
        type: 'image',
        src: '/apps/hoc-tieng-viet/role.webp',
        alt: {
          fr: 'Deux écrans de téléphone : le coach avec la création de leçon et la conversation, et le parcours de leçons.',
          en: 'Two phone screens: the coach with lesson creation and conversation, and the lesson path.',
        },
      },
    },
  },
};
