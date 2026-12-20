# Botlane Academy

Site personnel consacré à la botlane sur League of Legends. Construit avec Astro, alimenté par des fichiers Markdown et prévu pour être publié sur GitHub Pages.

## Stack

- Astro 7 et Content Collections
- CSS natif avec variables CSS
- Markdown pour les guides et les fiches champions
- GitHub Actions pour le déploiement vers GitHub Pages

## Prérequis

- Node.js `>=22.12.0`
- npm

## Développement local

```bash
npm install
npm run dev
```

Astro affiche l'adresse locale dans le terminal (généralement `http://localhost:4321/botlane-academy/`).

## Vérification de production

```bash
npm run build
npm run preview
```

## GitHub Pages

Le projet est configuré pour un dépôt nommé `botlane-academy` appartenant à `tlaforgue` :

- URL attendue : `https://tlaforgue.github.io/botlane-academy/`
- `site` et `base` sont configurés dans `astro.config.mjs`.
- Le workflow `.github/workflows/deploy.yml` publie automatiquement le site à chaque push sur `main`.
- Dans les paramètres GitHub du dépôt, choisir **Settings → Pages → Build and deployment → GitHub Actions**.

Si le nom du dépôt ou le propriétaire change, adapter `site` et `base` dans `astro.config.mjs`.

## Organisation

```text
src/
├── components/        # Navigation, pied de page et composants réutilisables
├── layouts/           # Squelette commun des pages
├── pages/             # Routes et pages du site
│   ├── guides/        # Liste et pages individuelles des guides
│   └── champions/     # Liste et pages individuelles des champions
├── content/           # Contenus Markdown
│   ├── botlane-guides/
│   └── champions/
├── styles/            # Variables visuelles et styles globaux
└── utils/             # Fonctions utilitaires, dont la gestion du base path
```

## Ajouter un guide

Créer un fichier `.md` dans `src/content/botlane-guides/` :

```yaml
---
title: "Titre du guide"
description: "Description courte du guide."
category: "Fondamentaux"
order: 2
updatedDate: 2026-12-20
---

# Titre du guide

Contenu du guide en Markdown.
```

## Ajouter une fiche champion

Créer un fichier `.md` dans `src/content/champions/` :

```yaml
---
name: "Jhin"
title: "The Virtuoso"
difficulty: "moyen" # facile | moyen | difficile
damageType: "physique" # physique | magique | mixte
archetypes: ["poke", "caster"]
tags: ["utilitaire", "longue portée"]
updatedDate: 2026-12-20
---

# Jhin

Contenu de la fiche en Markdown.
```
