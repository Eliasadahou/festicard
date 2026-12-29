# FestiCard 🎄✨

Application web **100 % front-end** pour créer gratuitement une carte de vœux personnalisée (Noël 2026 / Nouvel An 2027), la télécharger en PNG et la partager. Aucun compte, aucun backend, aucune base de données, aucune clé secrète.

> **Vos photos restent sur votre appareil. FestiCard ne les envoie sur aucun serveur.**
> Les images sont lues par le navigateur, dessinées dans un `<canvas>` local, et ne sont jamais stockées (ni `localStorage`, ni réseau).

## Fonctionnalités

- Landing page (hero animé, choix de l'événement, galerie filtrable par catégorie, 3 étapes, footer).
- **12 modèles réellement distincts** (décor, composition, forme de photo, typographie, 3 palettes chacun) :
  Noël — Rouge & Or, Blanc & Argent, Forêt enchantée, Noël Épuré, Noël en Famille, Nuit de Bethléem (Nativité), Noël Romantique, Luxe & Champagne ;
  Nouvel An — Noir & Or, Bleu Nuit, Feux d'artifice, Studio 2027.
- Éditeur avec aperçu en direct : photo (import, glisser, pincer/molette/curseur pour zoomer, recentrer, remplacer, supprimer, cadre au choix), textes (titre, message, expéditeur, signature, messages prédéfinis, position du texte), couleurs, décorations (neige, flocons, étoiles, lumières, particules, branches, boules, confettis, feux d'artifice, bokeh).
- Formats **Post 4:5 (1080 × 1350)** et **Story 9:16 (1080 × 1920)** sans perdre la personnalisation.
- Export **PNG** généré par Canvas (pas une capture d'écran), nom `FestiCard-Noel-2026.png`.
- Partage : Web Share API (image incluse quand le navigateur le permet), WhatsApp (message prérempli + lien), téléchargement, copie du message. Instagram / Facebook / TikTok n'ont pas d'API de publication directe : l'application explique comment publier l'image téléchargée.
- PWA (manifest + service worker minimal « réseau d'abord »), SEO, Open Graph, `prefers-reduced-motion` respecté.

## Prérequis

- Node.js 20 ou plus récent (testé avec Node 22).

## Installation et lancement en local

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build de production

```bash
npm run build      # vérification TypeScript + build Vite → dossier dist/
npm run preview    # sert dist/ sur http://localhost:4173
```

## Déploiement sur Vercel

1. Pousse le dossier sur GitHub (ou GitLab / Bitbucket).
2. Sur [vercel.com/new](https://vercel.com/new), importe le dépôt. Vercel détecte Vite ; `vercel.json` fournit déjà la commande de build (`npm run build`), le dossier de sortie (`dist`) et les en-têtes de cache/sécurité.
3. Clique sur **Deploy**. Aucune variable d'environnement n'est nécessaire.

Ou en ligne de commande : `npx vercel` puis `npx vercel --prod`.

**Image de partage (Open Graph).** Les réseaux exigent une URL absolue. Sur Vercel elle est déduite automatiquement de `VERCEL_PROJECT_PRODUCTION_URL`. Avec un domaine personnalisé, définis la variable `SITE_URL` (ex. `https://festicard.example`) dans les réglages du projet.

Le routage utilise le `#` de l'URL (`/#/editor?t=noel-classique`) : aucune règle de réécriture serveur n'est requise.

## Structure du projet

```
src/
├─ main.tsx · App.tsx           Point d'entrée, routage par hash, transitions de pages
├─ types.ts                     Types partagés (modèles, état de la carte, palettes…)
├─ pages/                       HomePage, EditorPage
├─ components/                  Navbar, Footer, Logo, Snowfall, Toast, Dialog, TemplateThumb, CardCanvas…
│  └─ editor/                   TemplateRail, PhotoTool, TextTool, StyleTool, ShareDialog
├─ templates/                   Un fichier par modèle (+ index.ts : registre et catégories)
├─ lib/
│  ├─ render.ts                 Pipeline de rendu Canvas (aperçu = export)
│  ├─ draw.ts · decor.ts        Primitives de dessin et décorations
│  ├─ frames.ts · text.ts       Formes/cadres photo, mise en page du texte
│  ├─ photo.ts                  Import local des photos (validation, redimensionnement)
│  ├─ export.ts · share.ts      PNG, téléchargement, Web Share, WhatsApp, presse-papiers
│  └─ fonts.ts · presets.ts · cardState.ts · rng.ts
├─ hooks/                       useCardEditor, useHashRoute, useFontsReady, useReducedMotion
└─ styles/index.css             Tailwind + polices locales (@fontsource) + animations CSS
public/                         favicon, icônes PWA, og-image, manifest, sw.js
scripts/                        Outils facultatifs (voir ci-dessous)
```

### Ajouter un modèle

Crée `src/templates/monModele.ts` (copie un modèle existant), exporte un `TemplateDef` (palettes, décorations, cadres, styles de texte, `layout()`, `paintBackground()`…) puis ajoute-le à la liste de `src/templates/index.ts`. L'aperçu, les miniatures, la galerie et l'export le prennent en charge automatiquement.

### Outils facultatifs (`scripts/`)

Ils ne font pas partie du build. Pour les utiliser : `npm i --no-save @napi-rs/canvas tsx sharp`, puis
- `npx tsx scripts/render-test.ts <dossier> feed,story` — rend les 12 modèles en PNG hors navigateur ;
- `npx tsx scripts/make-assets.ts` — régénère les icônes PWA et l'image Open Graph.

## Choix techniques

- **Un seul moteur de rendu** : l'aperçu, les miniatures et l'export PNG appellent la même fonction `renderCard()`, avec un générateur pseudo-aléatoire déterministe : ce que tu vois est exactement ce que tu télécharges.
- **Polices locales** (`@fontsource`) : aucun appel à Google Fonts (vie privée, rapidité, fiabilité de l'export Canvas). L'export attend `document.fonts` avant de dessiner.
- **Compatibilité iPhone** : pas de `ctx.filter` ni de `letterSpacing` (non supportés par Safari) ; sur iOS, l'enregistrement passe par la feuille de partage (« Enregistrer l'image »).
- **Mémoire** : les photos sont réduites à 2400 px de côté maximum à l'import (l'orientation EXIF est ainsi appliquée une fois pour toutes).
- Animations CSS limitées à `transform`/`opacity`, désactivées si `prefers-reduced-motion`.
