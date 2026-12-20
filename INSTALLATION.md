# Botlane Academy — Ajout du catalogue Champions

## Installation

1. Décompresser cette archive à la racine du dépôt `botlane-academy`.
2. Autoriser le remplacement de `src/content.config.ts` et des deux pages dans `src/pages/champions/`.
3. Vérifier que les six fichiers Markdown ont été ajoutés dans `src/content/champions/`.
4. Lancer `npm run dev`.

## Pages à vérifier

- `http://localhost:4321/botlane-academy/champions`
- `http://localhost:4321/botlane-academy/champions/smolder`
- `http://localhost:4321/botlane-academy/champions/aphelios`
- `http://localhost:4321/botlane-academy/champions/sivir`
- `http://localhost:4321/botlane-academy/champions/jhin`
- `http://localhost:4321/botlane-academy/champions/varus`
- `http://localhost:4321/botlane-academy/champions/ashe`

## Fichiers inclus

- `src/content.config.ts` : ajoute les métadonnées de description, d'illustration et d'ordre aux fiches champions.
- `src/pages/champions/index.astro` : catalogue illustré, recherche et filtres d'archétypes.
- `src/pages/champions/[id].astro` : modèle de fiche avec illustration, métadonnées et sommaire flottant.
- `src/content/champions/*.md` : premières fiches Smolder, Aphelios, Sivir, Jhin, Varus et Ashe.

## Images

Les portraits et illustrations utilisent le CDN Data Dragon de Riot Games :
- Portraits : version `16.24.1`.
- Splash arts : illustration du skin de base (`_0`).

Les images sont chargées depuis le CDN et ne sont pas copiées dans le dépôt. Elles nécessitent donc une connexion internet pour s'afficher.

## Classification

Les archétypes, niveaux de difficulté et types de dégâts sont des repères éditoriaux pour faciliter la navigation dans cette bibliothèque. Ils ne constituent pas une classification officielle Riot et restent modifiables dans le frontmatter des fichiers Markdown.

Aucune dépendance npm supplémentaire n'est nécessaire.
