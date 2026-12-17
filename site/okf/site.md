---
type: Reference
description: How the learn hub site is built, checked and deployed (Astro 7 static site, MDX content collection, assets-only Worker).
tags: [site, nextjs, mdx, cloudflare, ci]
generated:
  by: claude
  at: 2026-12-11
---

# Site

## Stack (2026-12-12)

- Astro 7 static output, `base` `/blog/learn`, `trailingSlash: always`. Output in `dist/`, then Pagefind runs on it.
- Look copies oriz-finance: shared `@chirag127/oriz-shell` header, footer and breadcrumbs, `@chirag127/oriz-design` tokens, both linked with `file:../../../../../../oriz-misc/subs/oriz-kit/packages/...`. Left sidebar is `src/components/HubSidebar.astro`.
- Posts: Astro content collection `posts` (`src/content.config.ts`, glob over `content/`, id = frontmatter slug). `src/lib/posts.ts` validates frontmatter. Remark plugins `remark-mermaid` and `remark-glossary` are set in `astro.config.mjs`.
- Charts and Mermaid are React islands with `client:visible`. Build with npm (`npm install --legacy-peer-deps`), not pnpm.

## Content rules the build enforces (`lib/posts.ts`)

- Path must be `content/<category>/<subcategory>/<file>.mdx`, and both slugs must be in `lib/taxonomy.ts`.
- The folder decides the listing. Frontmatter `category` must match the folder; frontmatter `subcategory` may differ and is ignored for listings.
- Slugs must be unique, lowercase-hyphen, not equal to a category slug and not `page`.
- Required frontmatter: title, description, slug, hub (`learn`), category, subcategory, tags, type, tldr, author, published, updated, lastChecked (YYYY-MM-DD), sources, ymyl, sensitive.

## URLs

- Home `/blog/learn/`, pages `/blog/learn/page/<n>/`.
- Category `/blog/learn/<category>/`, subcategory `/blog/learn/<category>/<sub>/`, both paginated with `/page/<n>/` (12 per page).
- Post `/blog/learn/<slug>/`. Content links written as `/blog/<slug>/` are rewritten to the in-hub URL when the slug is a post here; other `/blog/...` links stay as oriz.in links.
- Sitemap `/blog/learn/sitemap.xml`. robots.txt belongs to the oriz.in root site.

## Page features

- Breadcrumbs (visible and BreadcrumbList JSON-LD), Article JSON-LD, FAQPage JSON-LD when a `## Common questions` section exists.
- TL;DR box (frontmatter), in-content TOC, right TOC from 1280px (not sticky), key terms box, sources list, related posts (deterministic scoring in `lib/related.ts`).
- Charts: recharts loads only when a chart is near the viewport; a data table is always in the HTML. Mermaid loads the same way; the source is in the HTML until then.
- Ads: one `AdSlot` per listing and per post, never on `sensitive: true` posts. Ads stay off until `NEXT_PUBLIC_ADS_ENABLED` and `NEXT_PUBLIC_ADSENSE_CLIENT` are set at build time.
- Search: Pagefind indexes only `data-pagefind-body` (posts). Ctrl+K palette from the kit.

## Commands

| Job | Command |
| --- | --- |
| Type-check | `npm run typecheck` |
| Lint | `npm run lint` |
| Tests | `npm test` |
| Build | `npm run build` (Astro, then Pagefind) |
| Preview | `npx astro preview --port <free port>` |
| Deploy | `npm run deploy` (workers.dev only) |
