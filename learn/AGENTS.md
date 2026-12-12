# Oriz Learn blog hub: agent instructions

Learning, science and culture guides at `oriz.in/blog/learn/`. Read `okf/index.md` first.

## Where this repo lives

- Repository `chirag127/oriz-blog-learn`, a submodule of the blog umbrella `chirag127/oriz-guides` at `hubs/oriz-blog-learn/`.
- The umbrella is inside the top umbrella `chirag127/oriz-root` (at `guides/`).
- Shared blog rules and taxonomy live in the umbrella's `okf/`. Commit and push here first, then bump the pointer in the umbrella.

## Stack

- Next.js 16.5.1 static export, `basePath: '/blog/learn'`, webpack build. MDX is compiled at build time with `@mdx-js/mdx` in `lib/mdx.ts`.
- Shell, SEO, consent and ads from oriz-kit tarballs in `vendor/` (file: dependencies).
- Cloudflare Worker `oriz-blog-learn`, assets only. workers.dev only; Finalize adds oriz.in routes.

## Commands

`pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm check:budget`. Details in `okf/site.md`.

## Rules

- Posts live at `content/<category>/<subcategory>/<slug>.mdx`; the category tree is `lib/taxonomy.ts`. The frontmatter contract is in `okf/decisions.md`.
- No runtime AI on blog pages. TL;DR, related posts and glossary are build time.
- Posts with `sensitive: true` render no ad slot.
- Heavy libraries (recharts, mermaid) load only near the viewport. JS budget 300 KB gzip per page.
- Output must stay under 19,000 files (`scripts/postbuild.ts`).
- Add nothing that uses up a free-tier limit: no new Worker, route or cron job.
- Never create `log.md`.
