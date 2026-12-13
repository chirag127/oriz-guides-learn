---
type: Reference
description: Decisions behind the learn hub content (taxonomy, frontmatter, MDX components, migration scope and open items).
tags: [decisions, blog, learn, content, migration]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

## Taxonomy (2026-12-11)

- Categories and subcategories follow the 16-hub research (grill round 21): exams, study-skills, english, languages, science-space, history, culture-festivals, books-reading.
- Folder path is `content/<category>/<subcategory>/<slug>.mdx`. Moving a post between subcategories does not change its URL, because the URL comes from `slug`.
- Degrees-while-working content sits in `study-skills/free-courses-and-moocs` (pillar) and `exams/*` (supporting). The taxonomy has no "higher education while working" subcategory; if one is added later, move the files and keep the slugs.

## Frontmatter contract (2026-12-11)

Every post has: `title`, `description`, `slug`, `hub` (`learn`), `category`, `subcategory`, `tags`, `type` (`pillar` or `supporting`), `tldr`, `author` (`Chirag Singhal`), `published`, `updated`, `lastChecked`, `sources` (URLs), `ymyl`, `sensitive`.

- `sensitive: true` turns ads off on that page. No learn post needs it yet.
- `tldr` is written by Claude Code at authoring time. There are no AI calls in CI (round 21).

## MDX components used (2026-12-11)

The shell stage must provide these:

- `<Callout type title>`: info box (used for "general information, last checked").
- `<Chart spec={{ type: "bar" | "line", title, xKey, yKey | series, unit, data }} />`: small data chart.
- `<ToolLink app tool label />`: link card to an oriz.in app tool. Used: money/emi, money/goal, learning/flashcards, images/compress, documents/pdf-compress, documents/pdf-merge, documents/resume, text/markdown-preview.
- Mermaid code blocks (` ```mermaid `): flowchart, gantt and timeline.
- GitHub-style task lists (`- [ ]`) and tables.

## Migration scope (2026-12-11)

- Learn-hub old items: `degrees-while-working` (29 files) and `lifetime-reading-curriculum-book-categories` (6 files) from `oriz-site/content/blog`. All 35 are recorded in `migration.json`: 3 migrated, 32 merged, 0 pending.
- No library article (`oriz-site/src/content/library`) and no `personal-finance-encyclopedia/legacy` file maps to learn. `education-learning/education-financing` goes to banking (education loans).
- Left to other hubs: `ultimate-roadmap` (careers), `100-best-teen-dramas` and `suicide-in-cinema` (leisure), `it-career-guide` (careers).
- Rewrite rules applied: personal details (employer, salary, college rank, home city) removed; generalised to "IT services employers"; fees and portal steps that could not be checked were not copied and point to the official page instead; book chapter "narration" pattern dropped for copyright.
- Old tax references (80E, scholarship exemption) are described without new-Act section numbers and link to the Tax hub map, because the 2025 Act numbers were not verified here.

## Open items

- Old URLs in `migration.json` are guesses from internal links. Redirects need a check against the live site or Search Console.
- `degrees-while-working` may also be claimed by the careers hub. One canonical home is needed; this hub holds it now.
- Not checked on official pages: IGNOU programme fees, BITS WILP and IIT eMasters fees, NPTEL exam fee for 2026, PMRF research-grant amount and current PMRF eligibility, AIU rules for foreign online degrees.
