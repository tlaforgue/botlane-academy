# Botlane Academy — Mise à jour Guides Botlane

Cette archive améliore la page de bibliothèque des guides et le modèle de lecture des guides Markdown.

## Fichiers à remplacer

Copier le contenu de l'archive à la racine du projet `botlane-academy`, en conservant l'arborescence :

- `src/pages/guides/index.astro`
- `src/pages/guides/[id].astro`

Aucune dépendance supplémentaire n'est nécessaire et aucun autre fichier n'est remplacé.

## Vérification locale

Depuis le dossier du projet :

```bash
npm run dev
```

Ouvrir ensuite :

- `http://localhost:4321/botlane-academy/guides`
- `http://localhost:4321/botlane-academy/guides/archetypes-adc`

Le chemin `/botlane-academy` correspond au `base` actuellement configuré dans `astro.config.mjs`.

## Contenu

Les catégories sans guide sont volontairement affichées comme « En préparation ». Le guide existant sans métadonnée `category` est classé automatiquement dans « Fondamentaux ».
