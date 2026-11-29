const envBase = typeof process !== 'undefined' ? process.env?.ASTRO_BASE : undefined;
const viteBase = import.meta.env?.BASE_URL;
const rawBase =
  (viteBase && viteBase !== '/' ? viteBase : undefined) ||
  envBase ||
  viteBase ||
  '/';

export const BASE_PATH = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');

/** Prefix a root-relative path with the configured Astro `base` (no-op when `base` is `'/'`). */
export function withBase(path: string): string {
  if (!path) return BASE_PATH || '/';
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) return path;
  return `${BASE_PATH}${path}`;
}
