# briard-noirot-la28

Site vitrine de Chloé Briard et Vincent Noirot (équipe de France de beach rowing sprint, BRS) : présentation des rameurs, palmarès, albums photo et appel aux dons pour l’objectif Los Angeles 2028. Les dons passent par la plateforme [Soutiens ton Sportif](https://www.soutienstonsportif.fr/) de la Fondation du Sport Français : le site ne traite aucun paiement.

Construit avec [Astro](https://docs.astro.build) : le build produit du HTML/CSS statique dans `dist/`, sans cookie ni traceur.

## Prérequis

- Node.js >= 22.12

## Commandes

| Commande          | Action                                                            |
| ----------------- | ----------------------------------------------------------------- |
| `npm install`     | Installe les dépendances                                          |
| `npm run dev`     | Serveur de dev sur http://localhost:4321/                         |
| `npm run build`   | Génère le site statique dans `dist/`                              |
| `npm run preview` | Sert localement le contenu de `dist/` (relancer après un build)   |
| `npm run check`   | Vérifie les types et les composants Astro                         |

## Modifier le contenu

Tous les textes sont dans `src/data/`, séparés de la mise en page :

| Fichier                               | Contenu                                                                 |
| ------------------------------------- | ----------------------------------------------------------------------- |
| `site.ts`                             | Nom du site, titre et description de l’accueil pour les moteurs de recherche, image de partage, **e-mail de contact**, habillage de saison, menu, partenaires (accueil et pied de page), réglages des cagnottes |
| `accueil.ts`                          | Accueil : bandeau, présentation commune, projet, frise vers LA 2028, besoins, bloc « soutenir », partenaires |
| `athletes.ts`                         | Présentations, photos et encadrés des deux rameurs                      |
| `palmares.ts`                         | Résumés, résultats (`highlight: true` = affiché sur l’accueil), résultats en duo |
| `albums.ts`                           | Albums photo : ordre, textes alternatifs, légendes                      |
| `dons.ts`                             | Étapes du don, défiscalisation, mécénat/sponsoring, FAQ                 |
| `textes/mentions-legales.md`          | Mentions légales et données personnelles (Markdown)                     |

Les **actualités** sont à part : un fichier Markdown par article dans `src/content/actualites/`, écrit par Chloé et Vincent depuis Pages CMS (voir plus bas).

**Déplacer un bloc** : l’accueil (`src/pages/index.astro`) est une simple liste de sections ; changer l’ordre des lignes change l’ordre à l’écran. Les autres pages (`albums`, `palmares`, `infos`) suivent le même principe.

**Ajouter une photo** : la déposer dans `src/assets/photos/`, puis la référencer par son nom de fichier (dans `albums.ts` par exemple). Astro génère automatiquement des versions WebP redimensionnées. Un nom de fichier inconnu fait échouer le build : une faute de frappe ne peut pas partir en ligne.

**Activer une jauge de collecte** : Chloé et Vincent ont chacun leur cagnotte (la plateforme n’accepte pas de cagnotte commune). Quand la page Soutiens ton Sportif d’un athlète existe, renseigner son slug dans `site.ts` (`projectSlug` de son entrée dans `donation.projects`, la fin de l’URL `soutienstonsportif.fr/project/<slug>`). Sa jauge lit alors le montant collecté en direct ; si la plateforme ne répond pas, elle reste à son état initial et le bouton de don fonctionne toujours.

**Habillage de saison** : un halo de couleur et quelques motifs discrets en fond (feuilles en automne, flocons en hiver, pétales au printemps, reflets de soleil en été). Le navigateur change d’habillage à 0 h, heure de Paris, le jour de l’équinoxe ou du solstice : les dates sont calculées au build (`src/lib/seasons.ts`) pour les dix années suivantes, sans nouvelle mise en ligne. Pour voir une saison avant l’heure, ajouter `?saison=printemps`, `ete`, `automne` ou `hiver` à l’adresse ; pour retirer l’habillage, passer `seasonalTheme` à `false` dans `site.ts`.

**Référencement** : chaque page passe son titre et sa description à `BaseLayout` ; l’accueil décrit Chloé et Vincent en données structurées schema.org, la page Dons & infos sa FAQ. Le plan du site (`sitemap-index.xml`) est généré au build par `@astrojs/sitemap` et déclaré dans `public/robots.txt`.

## Actualités (Pages CMS)

Chloé et Vincent écrivent leurs actualités eux-mêmes sur [app.pagescms.org](https://app.pagescms.org), sans compte GitHub. Chaque enregistrement crée un commit sur `main` : le site est à jour 1 à 2 minutes plus tard. Leur mode d’emploi : [`docs/publier-une-actualite.md`](docs/publier-une-actualite.md).

| Fichier                               | Rôle                                                                    |
| ------------------------------------- | ----------------------------------------------------------------------- |
| `.pages.yml`                          | Formulaire de Pages CMS : champs, aides, limites, dossier des photos    |
| `src/content.config.ts`               | Schéma des articles, vérifié au build (garder d’accord avec `.pages.yml`) |
| `src/content/actualites/`             | Les articles (Markdown)                                                 |
| `src/assets/actualites/`              | Leurs photos, optimisées au build                                       |
| `src/pages/actualites/`               | Liste des articles et page de chaque article                            |

- **Brouillons** : un article avec `draft: true` n’est publié nulle part, mais s’affiche en local (`npm run dev`) avec un badge « Brouillon ».
- **Aucun article publié** : l’entrée « Actualités » disparaît du menu et du pied de page, la section de l’accueil aussi ; la page `/actualites/` affiche un message d’attente.
- **Garde-fous** : un champ manquant, trop long ou une photo introuvable fait échouer le build. Le site en ligne reste alors sur sa version précédente : surveiller l’onglet Actions (GitHub envoie un e-mail en cas d’échec).
- **Photos** : enregistrées par Pages CMS sous la forme `/actualites/nom.jpg` ; seul le nom de fichier compte, `src/lib/news.ts` les retrouve dans `src/assets/actualites/`.

**Mise en place (une seule fois)** :

1. Se connecter à [app.pagescms.org](https://app.pagescms.org) avec le compte GitHub propriétaire du dépôt et installer l’application GitHub Pages CMS sur `briard-noirot-la28` uniquement.
2. Ouvrir le projet, branche `main` : la collection « Actualités » apparaît (lue depuis `.pages.yml`).
3. **Collaborators → Invite collaborator** : inviter les adresses e-mail de Chloé et de Vincent. Ils se connectent ensuite par un lien reçu par e-mail.
4. Supprimer l’article d’exemple (`2026-12-20-exemple-d-actualite.md`) et ses trois photos `exemple-*` une fois qu’ils ont pris la main, ou le leur laisser comme modèle (il reste en brouillon).

## Déploiement (GitHub Pages)

1. Sur GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
2. Chaque push sur `main` déclenche `.github/workflows/deploy.yml`, qui publie le site sur https://briard-noirot-la28.fr/.

**Domaine** : `briard-noirot-la28.fr`, acheté chez IONOS et déclaré dans **Settings → Pages → Custom domain** (HTTPS forcé). DNS chez IONOS : 4 enregistrements A et 4 AAAA de GitHub Pages sur `@`, CNAME `www` vers `bastienkatus.github.io`. Pas de fichier `CNAME` dans le dépôt : un déploiement par GitHub Actions n'en a pas besoin. L'adresse `bastienkatus.github.io/briard-noirot-la28/` redirige vers le domaine.

## À compléter avant la mise en ligne

- [ ] Crédits photos, et accord des photographes (SCT Prod, Pfister Vision, FFAviron / Magaviron, World Rowing…)
- [ ] Relecture des biographies, du palmarès et de l’objectif LA 2028 par les athlètes
- [ ] Slug de la cagnotte Soutiens ton Sportif de Vincent (celle de Chloé est en place)

## Structure

```
.github/workflows/   Déploiement GitHub Pages
.pages.yml           Formulaire des actualités dans Pages CMS
docs/                Mode d’emploi des actualités pour Chloé et Vincent
public/              Fichiers servis tels quels (favicon)
src/
├── assets/photos/   Photos (optimisées au build)
├── assets/actualites/ Photos des actualités, déposées par Pages CMS
├── assets/logos/    Logos des partenaires (optimisés au build)
├── content/actualites/ Articles d’actualité (Markdown, écrits depuis Pages CMS)
├── components/      Blocs réutilisables (en-tête, galerie, jauge, contact…)
│   └── sections/    Sections de la page d’accueil
├── data/            Tous les contenus éditables
├── layouts/         Gabarit HTML commun
├── lib/             Utilitaires (liens avec le base path, chargement des photos)
├── pages/           Une page = une route (index, actualites, albums, palmares, infos)
└── styles/          Styles globaux et variables de couleur
```
