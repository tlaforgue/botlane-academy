# Botlane Academy — Correction du Pool personnel

## Fichiers à intégrer

Extraire le contenu de cette archive à la racine du dépôt `botlane-academy` :

- `src/pages/pool.astro` — remplace la page Pool personnel.
- `src/scripts/pool.ts` — remplace le script de gestion du pool.

Aucune dépendance supplémentaire n'est requise.

## Corrections apportées

- Les styles des cartes sont désormais globaux afin de s'appliquer également au HTML généré dynamiquement par le script.
- Le statut apparaît sous forme de badge compact sur l'illustration du champion.
- L'illustration utilise le splash art du champion lorsqu'il est disponible.
- Suppression du niveau de maîtrise en étoiles, de l'affichage « À évaluer » et du sélecteur correspondant. Les trois catégories restent le seul indicateur de progression.
- Suppression du petit lien fléché qui apparaissait comme un bouton parasite sur la carte.
- Les anciennes données `localStorage` sont conservées : le champ `mastery` obsolète est simplement ignoré à la lecture.

## Installation

1. Extraire l'archive à la racine du projet.
2. Remplacer les deux fichiers indiqués ci-dessus.
3. Lancer `npm run dev`.
4. Vérifier `http://localhost:4321/botlane-academy/pool`.
