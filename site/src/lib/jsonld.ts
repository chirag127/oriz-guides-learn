// Small JSON-LD builders for the build-time pages.
import { hubPath, ORIGIN_URL } from './site';

export type JsonLdObject = Record<string, unknown>;

export interface Crumb {
  readonly label: string;
  /** In-hub path such as `/exams/`, or an absolute URL. */
  readonly href: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

/** oriz.in Blog > Learn > ... trail. */
export function hubCrumbs(...rest: Crumb[]): Crumb[] {
  return [{ label: 'Blog', href: `${ORIGIN_URL}/blog/` }, { label: 'Learn', href: '/' }, ...rest];
}

/** Breadcrumb items with absolute hrefs for the shell's Breadcrumbs component. */
export function crumbItems(crumbs: readonly Crumb[]): { label: string; href: string }[] {
  return crumbs.map((crumb) => ({ label: crumb.label, href: hubPath(crumb.href) }));
}

export function breadcrumbJsonLd(crumbs: readonly Crumb[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => {
      const path = hubPath(crumb.href);
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: /^https?:/.test(path) ? path : `${ORIGIN_URL}${path}`,
      };
    }),
  };
}

export function articleJsonLd(input: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
}): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    mainEntityOfPage: input.url,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    author: { '@type': 'Person', name: input.authorName, url: `${ORIGIN_URL}/about/` },
    publisher: { '@type': 'Organization', name: 'Oriz', url: `${ORIGIN_URL}/` },
  };
}

export function faqPageJsonLd(items: readonly FaqItem[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
