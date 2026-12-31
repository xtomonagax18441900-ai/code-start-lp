/**
 * Join a path with Astro's configured `base` so links and public assets
 * keep working under `/code-start-lp`.
 */
export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}
