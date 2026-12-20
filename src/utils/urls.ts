/**
 * Construit une URL interne en tenant compte du `base` défini dans astro.config.mjs.
 * Évite notamment les doubles slashs et gère correctement la page d'accueil.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');

  if (path === '/') {
    return base === '' ? '/' : base;
  }

  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
