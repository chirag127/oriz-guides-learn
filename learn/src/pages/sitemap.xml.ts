import { pageHref } from '../lib/pagination';
import { getAllPosts } from '../lib/posts';
import { categoryPageParams, filledSubcategories, homePageParams, subcategoryPageParams } from '../lib/routes';
import { hubPath, ORIGIN_URL } from '../lib/site';
import { CATEGORIES } from '../lib/taxonomy';

export function GET(): Response {
  const paths = [
    '/',
    ...homePageParams().map(({ n }) => pageHref('/', Number(n))),
    ...CATEGORIES.map((c) => `/${c.slug}/`),
    ...categoryPageParams().map(({ slug, n }) => pageHref(`/${slug}/`, Number(n))),
    ...filledSubcategories().map(({ category, sub }) => `/${category}/${sub}/`),
    ...subcategoryPageParams().map(({ slug, sub, n }) => pageHref(`/${slug}/${sub}/`, Number(n))),
  ].map((p) => `<url><loc>${ORIGIN_URL}${hubPath(p)}</loc></url>`);
  const posts = getAllPosts().map(
    (p) => `<url><loc>${ORIGIN_URL}${hubPath(`/${p.slug}/`)}</loc><lastmod>${p.updated}</lastmod></url>`,
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...paths, ...posts].join('')}</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
