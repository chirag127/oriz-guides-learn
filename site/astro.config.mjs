// @ts-check
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { remarkChecklist } from './src/lib/remark-checklist.ts';
import { remarkGlossary } from './src/lib/remark-glossary.ts';
import { remarkMermaid } from './src/lib/remark-mermaid.ts';

// Served by an assets-only Cloudflare Worker at oriz.in/blog/learn/. base must equal assets.base_path in wrangler.jsonc.
export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/learn',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react(), mdx({ remarkPlugins: [remarkMermaid, remarkGlossary, remarkChecklist] })],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: { '~': new URL('./src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1') },
    },
  },
});
