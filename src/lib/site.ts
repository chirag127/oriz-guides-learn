export const HUB_SLUG = 'learn' as const;
export const BASE_PATH = '/blog/learn' as const;
export const ORIGIN_URL = 'https://oriz.in' as const;
export const HUB_URL = `${ORIGIN_URL}${BASE_PATH}/` as const;

export const SITE_CONFIG = {
  name: 'Oriz Learn',
  url: HUB_URL,
  tagline: 'Exams, study skills, languages, science, space, history, culture and reading.',
  description:
    'Plain-English guides to exams, study skills, English, languages, science and space, history, culture and festivals, and books and reading on oriz.in.',
  locale: 'en_IN',
} as const;

export const PAGE_SIZE = 12;

/** Absolute site path (with the base path) for an in-hub path: `/exams/` becomes `/blog/learn/exams/`. */
export function hubPath(path: string): string {
  if (/^https?:/.test(path)) return path;
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}
