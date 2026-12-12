// Build-time content loader. Runs only in server code and tests: it reads content/ from disk.
// The folder path content/<category>/<subcategory>/<file>.mdx is the source of truth for listings
// (okf/decisions.md). The URL comes from the frontmatter slug: /blog/learn/<slug>/.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { frontmatter } from 'fumadocs-core/content/md/frontmatter';
import { findCategory, findSubcategory } from './taxonomy';

export type PostType = 'pillar' | 'supporting';

export interface PostSummary {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly subcategory: string;
  /** The frontmatter subcategory, when it differs from the folder (reported, never used for listings). */
  readonly frontmatterSubcategory: string;
  readonly tags: readonly string[];
  readonly type: PostType;
  readonly tldr: string;
  readonly author: string;
  readonly published: string;
  readonly updated: string;
  readonly lastChecked: string;
  readonly sources: readonly string[];
  readonly ymyl: boolean;
  readonly sensitive: boolean;
  readonly wordCount: number;
  readonly readingMinutes: number;
  /** Path relative to the repo root, for error messages. */
  readonly file: string;
}

export interface Post extends PostSummary {
  /** MDX body without the frontmatter. */
  readonly body: string;
}

const ROOT = process.cwd();
const CONTENT_DIR = join(ROOT, 'content');
const WORDS_PER_MINUTE = 220;

function mdxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return mdxFiles(full);
    return entry.name.endsWith('.mdx') ? [full] : [];
  });
}

function fail(file: string, message: string): never {
  throw new Error(`${file}: ${message}`);
}

function text(data: Record<string, unknown>, key: string, file: string): string {
  const value = data[key];
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value !== 'string' || value.trim() === '') fail(file, `frontmatter "${key}" must be a non-empty string`);
  return value.trim();
}

function bool(data: Record<string, unknown>, key: string, file: string): boolean {
  const value = data[key];
  if (typeof value !== 'boolean') fail(file, `frontmatter "${key}" must be true or false`);
  return value;
}

function list(data: Record<string, unknown>, key: string, file: string): string[] {
  const value = data[key];
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
    fail(file, `frontmatter "${key}" must be a list of strings`);
  }
  return value as string[];
}

function date(data: Record<string, unknown>, key: string, file: string): string {
  const value = text(data, key, file);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) fail(file, `frontmatter "${key}" must be YYYY-MM-DD, got "${value}"`);
  return value;
}

/** Prose words: frontmatter, code blocks, JSX tags and URLs removed. */
export function countWords(body: string): number {
  const prose = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\(https?:[^)]*\)/g, ' ')
    .replace(/[#>*_`|[\]()-]/g, ' ');
  return prose.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

export function parsePost(source: string, file: string, category: string, subcategory: string): Post {
  const parsed = frontmatter(source);
  const data = (parsed.data ?? {}) as Record<string, unknown>;
  const type = text(data, 'type', file);
  if (type !== 'pillar' && type !== 'supporting') fail(file, `frontmatter "type" must be pillar or supporting`);
  const slug = text(data, 'slug', file);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(file, `slug "${slug}" must be lowercase words joined by hyphens`);
  if (text(data, 'hub', file) !== 'learn') fail(file, 'frontmatter "hub" must be learn');
  const fmCategory = text(data, 'category', file);
  if (fmCategory !== category) fail(file, `frontmatter category "${fmCategory}" does not match folder "${category}"`);
  if (!findCategory(category)) fail(file, `folder category "${category}" is not in lib/taxonomy.ts`);
  if (!findSubcategory(category, subcategory)) {
    fail(file, `folder subcategory "${category}/${subcategory}" is not in lib/taxonomy.ts`);
  }
  const wordCount = countWords(parsed.content);
  return {
    slug,
    title: text(data, 'title', file),
    description: text(data, 'description', file),
    category,
    subcategory,
    frontmatterSubcategory: text(data, 'subcategory', file),
    tags: list(data, 'tags', file),
    type,
    tldr: text(data, 'tldr', file),
    author: text(data, 'author', file),
    published: date(data, 'published', file),
    updated: date(data, 'updated', file),
    lastChecked: date(data, 'lastChecked', file),
    sources: list(data, 'sources', file),
    ymyl: bool(data, 'ymyl', file),
    sensitive: bool(data, 'sensitive', file),
    wordCount,
    readingMinutes: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
    file,
    body: parsed.content,
  };
}

let cache: Post[] | null = null;

/** Every post, newest update first. Throws on any invalid file or duplicate slug. */
export function getAllPosts(): Post[] {
  if (cache) return cache;
  const posts = mdxFiles(CONTENT_DIR).map((full) => {
    const file = relative(ROOT, full).replaceAll('\\', '/');
    const parts = relative(CONTENT_DIR, full).replaceAll('\\', '/').split('/');
    if (parts.length !== 3) fail(file, 'posts must live at content/<category>/<subcategory>/<file>.mdx');
    const [category = '', subcategory = ''] = parts;
    return parsePost(readFileSync(full, 'utf8'), file, category, subcategory);
  });
  const seen = new Map<string, string>();
  for (const post of posts) {
    const other = seen.get(post.slug);
    if (other) fail(post.file, `duplicate slug "${post.slug}" (also in ${other})`);
    if (findCategory(post.slug)) fail(post.file, `slug "${post.slug}" clashes with a category URL`);
    if (post.slug === 'page') fail(post.file, 'slug "page" is reserved for pagination');
    seen.set(post.slug, post.file);
  }
  posts.sort((a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title));
  cache = posts;
  return posts;
}

export function toSummary(post: Post): PostSummary {
  const { body: _body, ...summary } = post;
  return summary;
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function postsInCategory(category: string): Post[] {
  return getAllPosts().filter((post) => post.category === category);
}

export function postsInSubcategory(category: string, subcategory: string): Post[] {
  return getAllPosts().filter((post) => post.category === category && post.subcategory === subcategory);
}
