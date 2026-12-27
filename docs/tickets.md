# Tickets — audit accessibilité, responsive et fonctionnel

Un ticket = un commit (Conventional Commits, comme l'historique du repo).
Ordre de commit = ordre des tickets : chaque commit compile et passe les tests seul.

| ID    | Titre                                             | Type  | Priorité | Statut             |
| ----- | ------------------------------------------------- | ----- | -------- | ------------------ |
| PF-01 | Débordement horizontal de /tech sur mobile        | fix   | P0       | ✅ Mergé `2fed81b` |
| PF-02 | Accent du « É » coupé + nom en `h1` accessible    | fix   | P0       | ✅ Mergé `ed632c4` |
| PF-03 | Préférences pointeur / mouvement réduit           | feat  | P0       | ✅ Mergé `1fedece` |
| PF-04 | Structure de page et navigation accessible        | feat  | P1       | ✅ Mergé `bf80b6e` |
| PF-05 | Contrastes WCAG AA dans les deux thèmes           | fix   | P1       | ✅ Mergé `e8fcfa9` |
| PF-06 | Resynchroniser les stats de tests du dashboard    | chore | P1       | ✅ Mergé `0bcece0` |
| PF-07 | Onglets du dashboard accessibles                  | fix   | P1       | ✅ Mergé `d8b76a9` |
| PF-08 | Zones interactives au clavier et au tactile       | fix   | P1       | ✅ Mergé `80aa8bb` |
| PF-09 | Durcir les tests e2e d'accessibilité              | test  | P1       | ✅ Mergé `b06501c`|
| PF-10 | Typographie et grilles mobiles                    | fix   | P2       | ✅ Mergé `82f0a37`|
| PF-11 | Menu mobile : fond cliquable et scroll verrouillé | feat  | P2       | ✅ Mergé `666c3bf`|
| PF-12 | Copie de l'email : annonce et gestion d'erreur    | fix   | P2       | ✅ Mergé `0ecef1d`|
| PF-13 | Métadonnées SEO et aperçu de partage              | feat  | P2       | ✅ Mergé `bac46c5`|
| PF-14 | Thème par défaut selon le système                 | feat  | P3       | ✅ Mergé `c451855`|
| PF-15 | Forcer les fins de ligne LF (`.gitattributes`)    | chore | P1       | ✅ Mergé `ad3e2b5` |
| PF-16 | Délai de démarrage du serveur e2e (5 min)         | test  | P1       | ✅ Mergé `b78cd35` |
| PF-17 | Tests de perf e2e fiables (isolés, préchauffés)   | test  | P1       | ✅ Mergé `0e1daac` |
| PF-18 | Supprimer scripts de captures, fichiers générés | chore | P2       | ✅ Mergé `7eabc87` |
| PF-19 | Compteur de tests e2e exact + stats à jour      | chore | P2       | ✅ Mergé `aacbdac` |
| PF-20 | Corriger les informations fausses ou incohérentes | fix   | P0       | ✅ Fait            |
| PF-21 | Refaire le haut de l'accueil                      | feat  | P0       | ✅ Fait            |
| PF-22 | Montrer les applis avant le parcours              | feat  | P1       | ✅ Fait            |
| PF-23 | Des expériences qui montrent un impact            | feat  | P1       | ✅ Fait            |
| PF-24 | Réduire les compétences                           | feat  | P1       | ✅ Fait            |
| PF-25 | Séparer l'essentiel et les coulisses techniques   | feat  | P1       | ✅ Fait            |
| PF-26 | Essayer le Carnet de séance (démo)                | feat  | P2       | En attente         |

---

## ✅ Tickets faits (mergés dans `main`, merge `61f174e`)

### PF-01 — Débordement horizontal de /tech sur mobile

**Problème.** À 375 px, /tech faisait 488 px de large : le bouton thème et le burger sortaient de l'écran, le menu était inaccessible. À 320 px, de longs noms de fichiers ajoutaient 20 px.

**Fichiers.** `src/styles/animations.scss` (uniquement `.page-hero { overflow: hidden }` et `.suite-card__path { overflow-wrap: anywhere }`).

**Critères d'acceptation.**

- `scrollWidth === clientWidth` sur `/`, `/tech`, `/contact` à 320, 375, 768 et 1024 px.

**Commit.** `fix(responsive): stop horizontal overflow on /tech on small screens`

### PF-02 — Accent du « É » coupé + nom en `h1` accessible

**Problème.** Le haut de l'accent de KÉVIN était rogné. Aucune page n'avait de `h1` et le nom utilisait `aria-label` sur un `span` (attribut interdit selon axe).

**Fichiers.** `src/components/atoms/AnimatedText.tsx`, `AnimatedText.test.tsx`, `src/components/sections/Hero.tsx`.

**Critères d'acceptation.**

- L'accent est entier en mobile et desktop ; le dégradé de NGUYEN reste visible.
- Le nom est un `h1` lu « KÉVIN NGUYEN » (texte `sr-only`, lettres en `aria-hidden`).

**Commit.** `fix(hero): keep the É accent visible and expose the name as an accessible h1`

### PF-03 — Préférences pointeur / mouvement réduit

**Problème.** Le curseur natif était masqué pour toute souris (`cursor: none !important`) et les animations `motion` ignoraient « réduire les animations ».

**Fichiers.** `src/components/organisms/CustomCursor.tsx`, `src/app/globals.css` (bloc `has-custom-cursor` uniquement), `src/app/providers.tsx` (nouveau), `src/app/layout.tsx` (passage à `<Providers>`).

**Critères d'acceptation.**

- Le curseur custom n'est actif qu'avec `(pointer: fine) and (prefers-reduced-motion: no-preference)` ; sinon curseur système.
- `<MotionConfig reducedMotion="user">` enveloppe l'application.

**Commit.** `feat(a11y): honour pointer and reduced-motion preferences`

### PF-04 — Structure de page et navigation accessible

**Problème.** Pas de `<main>`, pas de lien d'évitement, pas de `h1` sur /contact, `<html lang>` figé en `fr`, menu mobile déclaré en dialog modal sans en être un, burger de 35 px.

**Fichiers.** `src/app/layout.tsx` (`<main id="main-content">`), `src/app/globals.css` (`.skip-link`), `src/components/organisms/Header.tsx` + test, `src/lib/i18n/{types,fr,en}.ts`, `src/contexts/LocaleContext.tsx`, `src/components/sections/ContactSection.tsx` (`h1`, eyebrow traduit).

**Critères d'acceptation.**

- La 1re tabulation affiche « Aller au contenu » et Entrée place le focus sur `<main>`.
- `aria-current="page"` sur le lien actif ; logo nommé ; burger 44×44 px.
- Menu mobile = `<nav>` (disclosure) ; Échap le ferme et rend le focus au burger.
- `<html lang>` suit la langue choisie ; libellés du header traduits.

**Commit.** `feat(a11y): add main landmark, skip link and accessible header navigation`

### PF-05 — Contrastes WCAG AA dans les deux thèmes

**Problème.** axe relevait jusqu'à 178 contrastes insuffisants sur /tech (thème clair), 16 à 44 sur l'accueil.

**Fichiers.** `src/app/globals.css` (tokens `--fg-muted`, `--fg-subtle`, `--accent-text-mix`, accents du thème clair), `src/lib/colors.ts` (`accentText()`), `src/styles/animations.scss` (couleurs de texte), `SectionTitle.tsx` + test (filigrane en pseudo-élément), `Header.tsx` (couleur des liens inactifs), sections Tech, TestsDashboard, `ContactItem`, `error`, `not-found`.

**Critères d'acceptation.**

- 0 violation `color-contrast` sur `/`, `/tech` (5 onglets du dashboard) et `/contact`, en sombre et en clair.

**Commit.** `fix(a11y): meet WCAG AA text contrast in dark and light themes`

---

## 📋 Backlog

### PF-06 — Resynchroniser les stats de tests du dashboard ✅ `0bcece0`

Le nombre de tests a changé (nouveaux tests Header / AnimatedText / SectionTitle).

- Lancer `npm run sync-tests` et commiter `src/lib/generated/test-stats.ts`.

**Commit.** `chore(dashboard): sync test stats`

### PF-07 — Onglets du dashboard accessibles ✅ `d8b76a9`

`src/components/sections/TestsDashboardSection.tsx`

- `role="tablist"` / `role="tab"` + `aria-selected` + `aria-controls` ; panneau en `role="tabpanel"`.
- Navigation aux flèches gauche/droite, Début/Fin ; `tabIndex` itinérant.
- Libellés mobiles lisibles (aujourd'hui 7,7 px, « Pipel. », « Couve. ») : ≥ 11 px, abréviations non tronquées.

### PF-08 — Zones interactives au clavier et au tactile ✅ `80aa8bb`

Bug ancien corrigé au passage : le tooltip des cartes de score ne s'affichait jamais (portail ignoré par `AnimatePresence`, centrage écrasé par `motion`).

- Bloc JSON de la section API : zone défilante atteignable au clavier (`tabIndex={0}`, `role="region"`, `aria-label`) — règle axe `scrollable-region-focusable`.
- Tooltips du dashboard (`cursor: help`, survol uniquement) : ouverture au focus et au tap, fermeture Échap.
- Corriger le `h4` qui saute un niveau sur /tech (`heading-order`).

### PF-09 ✅ `b06501c` — Durcir les tests e2e d'accessibilité

`e2e/accessibility.spec.ts` — dépend de PF-07 et PF-08.

- Faire échouer sur `critical` **et** `serious` (aujourd'hui `critical` seulement).
- Couvrir le thème clair et chaque onglet du dashboard.
- Ajouter un test de non-débordement horizontal à 320 px.

### PF-10 — Typographie et grilles mobiles ✅ `82f0a37`

- Supprimer les tailles < 11 px (`--text-2xs` à 9,6 px, `0.5`–`0.6rem` en inline dans le dashboard et l'architecture).
- `repeat(3, 1fr)` fixes de `PipelineView` et `WhyView` → grilles qui passent en 1 colonne sur mobile.
- Grille de compétences : palier à 2 colonnes entre 600 et 900 px.

### PF-11 — Menu mobile : fond cliquable et scroll verrouillé ✅ `666c3bf`

`src/components/organisms/Header.tsx`

- Fond semi-transparent qui ferme le menu au clic.
- Bloquer le défilement de la page quand le menu est ouvert.

### PF-12 — Copie de l'email : annonce et gestion d'erreur ✅ `0ecef1d`

`src/components/sections/ContactSection.tsx`

- Région `aria-live="polite"` pour annoncer « Email copié ».
- `.catch()` sur `navigator.clipboard` : repli sur `mailto:` ou message d'erreur.
- Remplacer les `onMouseEnter`/`onMouseLeave` par du CSS (`:hover`, `:focus-visible`).

### PF-13 — Métadonnées SEO et aperçu de partage ✅ `bac46c5`

`src/app/layout.tsx`, pages

- `metadataBase`, Open Graph, Twitter card (image d'aperçu), `themeColor` via `viewport`.
- Titre du document mis à jour à la bascule FR/EN.

### PF-14 — Thème par défaut selon le système ✅ `c451855`

`src/app/layout.tsx` (script anti-flash), `src/hooks/useTheme.ts`

- Sans choix enregistré, suivre `prefers-color-scheme`.

### PF-15 — Forcer les fins de ligne LF ✅ `ad3e2b5`

Avec `core.autocrlf=true`, Git réécrivait les fichiers en CRLF et le check Prettier du hook pre-push bloquait le push.

- `.gitattributes` : `* text=auto eol=lf`, binaires déclarés.

### PF-16 — Délai de démarrage du serveur e2e ✅ `b78cd35`

`next dev` met ~85 s à démarrer sur ce disque, plus la première compilation : le `webServer` de Playwright (120 s) faisait échouer le hook.

- `playwright.config.ts` : `timeout: 300_000`.

### PF-17 — Tests de perf e2e fiables ✅ `0e1daac`

**Problème** : les seuils de perf échouaient au hasard au push (un test différent à chaque fois), car mesurés sur le serveur de dev en parallèle des autres tests, première compilation comprise.
**Fait** : projet Playwright `performance` lancé après les autres, un test à la fois, avec préchauffage des routes. Seuils inchangés.
**Vérifié** : 4 suites e2e de suite sur serveur chaud + `check-all` complet sur serveur froid, 44/44.

### PF-18 — Nettoyage e2e ✅ `7eabc87`

6 scripts `e2e/screenshot-*.spec.ts` supprimés (sans assertions). `test-results/.last-run.json`, `tsconfig.tsbuildinfo` et `next-env.d.ts` retirés du suivi (déjà ignorés).

### PF-19 — Stats de tests exactes ✅ `aacbdac`

`sync-tests` compte les tests e2e via `playwright test --list` (les tests en boucle étaient sous-comptés). Stats : 255 unitaires, 16 e2e a11y, 307 au total. Tooltip du score a11y corrigé.

---

## Rendre le portfolio plus attractif (branche `feat/portfolio-attractivite`)

Objectif : en 10 secondes, un recruteur comprend qui je suis, voit une vraie application et sait comment me contacter. Tout ce qui est affiché est exact.

### PF-20 — Corriger les informations fausses ou incohérentes ✅

- Jane Énergie : type `internship` (« Stage de fin d'études » / « Final-year internship »). Les libellés de contrat passent dans l'i18n (`experienceTypes`) : la version anglaise n'affiche plus « CDI ».
- ESIEA : « Majeure Software Engineering · diplôme obtenu en 2026 ».
- Une seule source pour les nombres de tests : `src/lib/generated/test-stats.ts`. `sync-tests` compte aussi les fichiers montrés sur la page Tech, n'invente plus de couverture si le rapport manque, et écrit les stats même si un test échoue (les échecs s'affichent alors).
- Retirés : scores Accessibilité / Performance / Densité, note globale, onglet « Score qualité », durées du pipeline (non mesurées), « 6/6 vert », « il y a 2h ». La coche d'une étape ne s'affiche que si la synchro l'a exécutée (tests unitaires et API) ; sinon, lien vers la CI.
- Démo d'API : chemin réel de l'endpoint, `basePath` compris.
- Le total du pipeline ne compte plus deux fois les tests d'API.

### PF-21 — Refaire le haut de l'accueil ✅

Hero en deux colonnes à partir de 1024 px, visuel du Carnet de séance, nouveaux textes, nombre d'applis calculé, titre « Développeur front-end orienté produit » dans les métadonnées.

### PF-22 — Montrer les applis avant le parcours ✅

Nouvelle section Applications en tête de l'accueil (champ `featured`), sections renumérotées, `CalloutCard` des projets retirée.

### PF-23 — Des expériences qui montrent un impact ✅

Nouvelles descriptions des quatre expériences et nouveau sous-titre de section.

### PF-24 — Réduire les compétences ✅

Trois groupes et 14 compétences : Front-end (Vue, Nuxt, React, Next.js, TypeScript), Design system (Storybook, Chromatic, SCSS, Tailwind CSS), Méthode / Workflow (Git, Claude Code, Cursor, Vitest, Playwright). Vitest et Playwright ajoutés à la liste du brief, validés. Les noms de groupes sont traduits ; l'API sert les mêmes données.

### PF-25 — Séparer l'essentiel et les coulisses techniques ✅

- `/tech/` : trois décisions techniques, IA et workflow, résumé qualité (tests unitaires, E2E, couverture moyenne, lus dans `test-stats.ts`), carte vers les coulisses.
- `/tech/coulisses/` : sommaire, lien de retour, architecture, bibliothèque de composants, tests, dashboard qualité, démo d'API. Métadonnées via `pageMetadata` ; le titre du document est traduit à la bascule FR/EN.
- « Tech » reste actif dans le menu sur les deux pages.
- Démos d'`ArchitectureSection` et de `StorybookSection` : vraies données (CheckMyGuest, Crédit Agricole Assurances, ESIEA, Aerin Studio) à la place d'Acme Corp, StartupXYZ et l'IUT de Bordeaux.
- E2E : dashboard testé sur `/tech/coulisses/`, nouvelle page ajoutée aux tests d'accessibilité, de contraste, de débordement à 320 px et à l'audit.

### PF-26 — Essayer le Carnet de séance

En attente du fichier HTML de l'artefact. Démo avec données fictives en mémoire, sans appel réseau.

