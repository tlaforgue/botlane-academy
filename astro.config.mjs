import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tlaforgue.github.io',
  // À adapter si le dépôt GitHub porte un autre nom.
  base: '/botlane-academy',
  trailingSlash: 'never',
});
