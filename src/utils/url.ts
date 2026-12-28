/**
 * Safely joins Astro's configured BASE_URL with an internal path.
 * Ensures switching between a GitHub Pages subpath (/jablonski-optic/)
 * and a custom domain root (/) never creates broken or double-slashed URLs.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;

  if (!path || path === '/') {
    return normalizedBase;
  }

  // Leave external links, anchors, mailto, and tel untouched
  if (/^(https?:|mailto:|tel:|#)/.test(path)) {
    return path;
  }

  const trimmedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${trimmedPath}`;
}

/**
 * Strips the configured BASE_URL from a pathname so active navigation states
 * work identically on subpath previews and on custom domains.
 */
export function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;

  let stripped = pathname;
  if (normalizedBase !== '/' && pathname.startsWith(normalizedBase.slice(0, -1))) {
    stripped = pathname.slice(normalizedBase.length - 1);
  }
  if (!stripped.startsWith('/')) {
    stripped = `/${stripped}`;
  }
  if (stripped.length > 1 && stripped.endsWith('/')) {
    stripped = stripped.slice(0, -1);
  }
  return stripped || '/';
}
