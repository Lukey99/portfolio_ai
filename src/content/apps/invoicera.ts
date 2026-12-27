import type { AppEntry } from './types';

const tags = ['Next.js', 'TypeScript', 'Supabase', 'Stripe'];

export const invoicera: AppEntry = {
  slug: 'invoicera',
  name: 'Invoicera',
  kind: 'web',
  featured: true,
  tagline: { fr: 'Factures et livraisons', en: 'Invoices and deliveries' },
  status: { fr: 'Prototype', en: 'Prototype' },
  tags: { fr: tags, en: tags },
  steps: {
    overview: {
      text: {
        fr: 'Un tableau de bord qui réunit factures et livraisons pour un grossiste en prêt-à-porter.',
        en: 'A dashboard that brings invoices and deliveries together for a ready-to-wear wholesaler.',
      },
      media: {
        type: 'image',
        src: '/apps/invoicera/overview.webp',
        alt: {
          fr: "Tableau de bord d'Invoicera : chiffre d'affaires cumulé, factures payées à livrer et rappels de paiement.",
          en: "Invoicera's dashboard: cumulative revenue, paid invoices awaiting delivery and payment reminders.",
        },
      },
    },
    problem: {
      text: {
        fr: 'Le paiement est dans Stripe, la livraison ailleurs. Difficile de voir ce qui est payé, ce qui reste à livrer et qui relancer.',
        en: 'Payment is in Stripe, delivery is somewhere else. It is hard to see what has been paid, what still has to be delivered and who to chase.',
      },
      media: {
        type: 'image',
        src: '/apps/invoicera/problem.webp',
        alt: {
          fr: "Deux pages d'Invoicera superposées : la liste des factures Stripe et celle des tickets de livraison.",
          en: 'Two overlapping Invoicera pages: the list of Stripe invoices and the list of delivery tickets.',
        },
      },
    },
    product: {
      text: {
        fr: {
          bullets: [
            'Une facture payée devient une livraison depuis la liste.',
            'Un impayé de plus de 30 jours se relance depuis le tableau de bord.',
          ],
        },
        en: {
          bullets: [
            'A paid invoice becomes a delivery straight from the list.',
            'An invoice unpaid for more than 30 days can be chased from the dashboard.',
          ],
        },
      },
      media: {
        type: 'image',
        src: '/apps/invoicera/product.webp',
        alt: {
          fr: 'Liste des factures Stripe : client, montant, statut, échéance et bouton pour créer la livraison.',
          en: 'List of Stripe invoices: customer, amount, status, due date and a button to create the delivery.',
        },
      },
    },
    tech: {
      text: {
        fr: "Next.js 15, TypeScript, Supabase et Stripe. Un paiement met l'écran à jour sans recharger la page.",
        en: 'Next.js 15, TypeScript, Supabase and Stripe. A payment updates the screen without reloading the page.',
      },
      media: {
        type: 'image',
        src: '/apps/invoicera/tech.webp',
        alt: {
          fr: 'Liste des tickets de livraison : collection, statut, fournisseur, date et facture liée.',
          en: 'List of delivery tickets: collection, status, supplier, date and linked invoice.',
        },
      },
    },
    role: {
      text: {
        fr: 'Fonctionnalités et design imaginés par moi, code écrit avec Claude Code. Prototype de 2025, avec des données fictives.',
        en: 'I came up with the features and design; the code was written with Claude Code. A 2025 prototype, with made-up data.',
      },
      media: {
        type: 'image',
        src: '/apps/invoicera/role.webp',
        alt: {
          fr: "Deux pages d'Invoicera superposées : les tickets de livraison et le tableau de bord.",
          en: 'Two overlapping Invoicera pages: the delivery tickets and the dashboard.',
        },
      },
    },
  },
};
