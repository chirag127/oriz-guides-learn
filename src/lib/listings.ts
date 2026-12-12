// Props for the paginated listing pages (home, category, subcategory). Build time only.
import { type Crumb, hubCrumbs } from './jsonld';
import { getAllPosts, type PostSummary, postsInCategory, postsInSubcategory, toSummary } from './posts';
import { SITE_CONFIG } from './site';
import { CATEGORIES, findCategory, findSubcategory } from './taxonomy';

export interface ChipLink {
  label: string;
  href: string;
  count: number;
}

export interface ListingProps {
  title: string;
  description: string;
  crumbs: Crumb[];
  posts: PostSummary[];
  page: number;
  baseHref: string;
  category?: string;
  chips?: ChipLink[];
  search?: boolean;
}

export function homeProps(page: number): ListingProps {
  return {
    title: 'Learn: exams, study skills, languages, science and culture',
    description: SITE_CONFIG.description,
    crumbs: hubCrumbs(),
    posts: getAllPosts().map(toSummary),
    page,
    baseHref: '/',
    chips: CATEGORIES.map((c) => ({
      label: c.title,
      href: `/blog/learn/${c.slug}/`,
      count: postsInCategory(c.slug).length,
    })),
    search: true,
  };
}

export function categoryProps(slug: string, page: number): ListingProps {
  const category = findCategory(slug);
  if (!category) throw new Error(`Unknown category ${slug}`);
  return {
    title: category.title,
    description: category.description,
    crumbs: hubCrumbs({ label: category.title, href: `/${category.slug}/` }),
    posts: postsInCategory(slug).map(toSummary),
    page,
    baseHref: `/${slug}/`,
    category: slug,
    chips: category.subcategories.map((s) => ({
      label: s.title,
      href: `/blog/learn/${slug}/${s.slug}/`,
      count: postsInSubcategory(slug, s.slug).length,
    })),
  };
}

export function subcategoryProps(categorySlug: string, subSlug: string, page: number): ListingProps {
  const category = findCategory(categorySlug);
  const sub = findSubcategory(categorySlug, subSlug);
  if (!category || !sub) throw new Error(`Unknown subcategory ${categorySlug}/${subSlug}`);
  return {
    title: sub.title,
    description: sub.description,
    crumbs: hubCrumbs(
      { label: category.title, href: `/${category.slug}/` },
      { label: sub.title, href: `/${category.slug}/${sub.slug}/` },
    ),
    posts: postsInSubcategory(categorySlug, subSlug).map(toSummary),
    page,
    baseHref: `/${categorySlug}/${subSlug}/`,
    category: categorySlug,
  };
}
