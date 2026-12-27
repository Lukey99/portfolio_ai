# Ajouter une application

La page Applications se construit à partir de `src/content/apps/`. Aucun composant à modifier.

1. **Visuels** : dépose-les dans `public/apps/<slug>/`, un par étape, en 1600 × 1000 (16:10) :
   `overview.webp`, `problem.webp`, `product.webp`, `tech.webp`, `role.webp`.
   Une vidéo est un MP4 sans son, avec son image d'attente `<étape>-poster.webp`.
2. **Fiche** : copie une fiche existante, par exemple `src/content/apps/fenrir.ts`, sous le nom
   `<slug>.ts`, puis remplace les textes FR et EN.
3. **Liste** : importe la fiche dans `src/content/apps/index.ts` et ajoute-la à `apps`.
   L'ordre de la liste est celui du menu ; la première appli s'ouvre sur `/apps/`.
4. **Vérification** : `npx vitest run src/content` contrôle les textes et la présence des visuels.
   Lance ensuite `npm run sync-tests`, qui met à jour les stats de la page Tech, puis
   `npm run check-all`.

## Bon à savoir

- Le `slug` est l'adresse de la page (`/apps/<slug>/`) : minuscules, chiffres et tirets. Ne le
  change plus une fois le lien partagé.
- `kind` choisit le groupe : `artifact` (Artefacts Claude) ou `web` (Apps web).
- Une étape ou une langue oubliée provoque une erreur TypeScript.
- `text` est une phrase, ou `{ intro, bullets }` pour une liste (`intro` est facultatif).
- Sans `demoUrl` ou `codeUrl`, le bouton correspondant ne s'affiche pas.
- `featured: true` montre l'appli dans la section Applications de l'accueil, avec son visuel
  `overview`, son nom, sa `tagline` et son `status`. L'ordre est celui de la liste. Garde-en trois.
- Sans `media`, la page affiche un emplacement neutre. `alt` décrit le visuel pour les lecteurs
  d'écran, dans les deux langues.
- La mention sous les visuels est « Captures avec des données fictives ». `media.note` la remplace.
