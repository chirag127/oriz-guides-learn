import { describe, expect, it } from 'vitest';
import { extractFaqFromMarkdown } from '~/lib/faq';
import { extractGlossaryForText, lookupGlossaryTerm } from '~/lib/glossary';
import { pageHref, paginate, totalPageCount } from '~/lib/pagination';
import { getAllPosts, getPost, postsInCategory, postsInSubcategory } from '~/lib/posts';
import { selectRelatedPosts } from '~/lib/related';
import { CATEGORIES, findCategory, findSubcategory } from '~/lib/taxonomy';
import { resolveToolLink } from '~/lib/tools';

describe('taxonomy and posts', () => {
  it('loads all content posts with valid frontmatter and unique slugs', () => {
    const posts = getAllPosts();
    expect(posts.length).toBeGreaterThanOrEqual(5);
    for (const post of posts) {
      expect(findCategory(post.category)).toBeDefined();
      expect(findSubcategory(post.category, post.subcategory)).toBeDefined();
      expect(post.tldr.length).toBeGreaterThan(20);
      expect(post.sources.length).toBeGreaterThan(0);
      expect(getPost(post.slug)?.title).toBe(post.title);
    }
  });

  it('filters posts by category and subcategory', () => {
    const studyPosts = postsInCategory('study-skills');
    expect(studyPosts.length).toBeGreaterThan(0);
    const moocs = postsInSubcategory('study-skills', 'free-courses-and-moocs');
    expect(moocs.length).toBeGreaterThan(0);
    expect(CATEGORIES).toHaveLength(8);
  });
});

describe('build-time features', () => {
  it('ranks related posts deterministically without including the target', () => {
    const posts = getAllPosts();
    const target = getPost('degrees-while-working-india');
    expect(target).toBeDefined();
    if (!target) return;
    const related = selectRelatedPosts(target, posts, 4);
    expect(related.length).toBeGreaterThan(0);
    expect(related.some((post) => post.slug === target.slug)).toBe(false);
  });

  it('extracts glossary terms and resolves aliases', () => {
    expect(lookupGlossaryTerm('DEB')?.term).toBe('UGC-DEB');
    expect(lookupGlossaryTerm('Academic Bank of Credits')?.term).toBe('ABC');
    const entries = extractGlossaryForText('Use UGC-DEB and SWAYAM with NPTEL credits via ABC.');
    const terms = entries.map((entry) => entry.term);
    expect(terms).toContain('UGC-DEB');
    expect(terms).toContain('SWAYAM');
    expect(terms).toContain('NPTEL');
    expect(terms).toContain('ABC');
  });

  it('extracts FAQ Q&A pairs from Common questions sections', () => {
    const post = getPost('phd-fellowships-india-jrf-srf-pmrf');
    expect(post).toBeDefined();
    if (!post) return;
    const faq = extractFaqFromMarkdown(post.body);
    expect(faq.length).toBeGreaterThan(0);
    expect(faq[0]?.question).toContain('?');
    expect(faq[0]?.answer.length).toBeGreaterThan(10);
  });

  it('paginates lists and builds canonical page URLs', () => {
    expect(totalPageCount(0, 12)).toBe(1);
    expect(totalPageCount(13, 12)).toBe(2);
    const slice = paginate([1, 2, 3, 4, 5], 2, 2);
    expect(slice.items).toEqual([3, 4]);
    expect(slice.totalPages).toBe(3);
    expect(pageHref('/', 1)).toBe('/');
    expect(pageHref('/', 2)).toBe('/page/2/');
    expect(pageHref('/exams/', 1)).toBe('/exams/');
    expect(pageHref('/exams/', 3)).toBe('/exams/page/3/');
  });

  it('resolves known and fallback oriz.in tool links', () => {
    expect(resolveToolLink('documents', 'pdf-merge').href).toBe('https://oriz.in/pdf/merge/');
    expect(resolveToolLink('money', 'emi').href).toBe('https://oriz.in/money/emi/');
    expect(resolveToolLink('unknown', 'x').href).toBe('https://oriz.in/tools/');
  });
});

describe('checklist extraction', () => {
  it('reads only the first bullet list under a checklist heading', async () => {
    const { extractChecklist } = await import('~/lib/checklist');
    const md = '## Intro\n\n- not this\n\n## Quick checklist\n\n- [ ] One\n- [x] Two\n\n## Next\n\n- other';
    expect(extractChecklist(md)).toEqual({ title: 'Quick checklist', items: ['One', 'Two'] });
    expect(extractChecklist('## Intro\n\n- a\n- b')).toBeNull();
  });
});
