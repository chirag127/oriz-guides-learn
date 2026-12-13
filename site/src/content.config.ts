import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// The entry id is the frontmatter slug, so getEntry('posts', slug) finds a post. lib/posts.ts validates the frontmatter.
const posts = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './content',
    generateId: ({ data }) => String(data.slug),
  }),
});

export const collections = { posts };
