// Static params for every listing and post route. Everything here runs at build time.
import { totalPageCount } from './pagination';
import { getAllPosts, postsInCategory, postsInSubcategory } from './posts';
import { PAGE_SIZE } from './site';
import { CATEGORIES } from './taxonomy';

export function extraPages(count: number): number[] {
  const total = totalPageCount(count, PAGE_SIZE);
  return Array.from({ length: Math.max(0, total - 1) }, (_, index) => index + 2);
}

/** Subcategories that have at least one post (empty ones get no page). */
export function filledSubcategories(): { category: string; sub: string }[] {
  return CATEGORIES.flatMap((category) =>
    category.subcategories
      .filter((sub) => postsInSubcategory(category.slug, sub.slug).length > 0)
      .map((sub) => ({ category: category.slug, sub: sub.slug })),
  );
}

export function homePageParams(): { n: string }[] {
  return extraPages(getAllPosts().length).map((n) => ({ n: String(n) }));
}

export function categoryPageParams(): { slug: string; n: string }[] {
  return CATEGORIES.flatMap((category) =>
    extraPages(postsInCategory(category.slug).length).map((n) => ({ slug: category.slug, n: String(n) })),
  );
}

export function subcategoryPageParams(): { slug: string; sub: string; n: string }[] {
  return filledSubcategories().flatMap(({ category, sub }) =>
    extraPages(postsInSubcategory(category, sub).length).map((n) => ({ slug: category, sub, n: String(n) })),
  );
}

export function parsePageNumber(n: string): number {
  const page = Number(n);
  if (!Number.isInteger(page) || page < 1) throw new Error(`Bad page number "${n}"`);
  return page;
}
