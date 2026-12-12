import type { Parent, Root, Text } from 'mdast';
import { visit } from 'unist-util-visit';
import { GLOSSARY, type GlossaryEntry } from './glossary';

interface MdxJsxAttribute {
  type: 'mdxJsxAttribute';
  name: string;
  value: string;
}

interface MdxJsxTextElement {
  type: 'mdxJsxTextElement';
  name: string;
  attributes: MdxJsxAttribute[];
  children: Text[];
}

interface Candidate {
  readonly label: string;
  readonly entry: GlossaryEntry;
  readonly caseSensitive: boolean;
}

const SKIP_PARENTS = new Set([
  'heading',
  'link',
  'linkReference',
  'inlineCode',
  'code',
  'mdxJsxTextElement',
  'mdxJsxFlowElement',
]);

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const CANDIDATES: readonly Candidate[] = GLOSSARY.flatMap((entry) =>
  [entry.term, ...(entry.aliases ?? [])].map((label) => ({
    label,
    entry,
    // Short acronyms (ABC, ODL, JRF, L1, etc.) must match exact case so ordinary words are never wrapped.
    caseSensitive: label.length <= 4 || /^[A-Z0-9-]+$/.test(label),
  })),
).sort((a, b) => b.label.length - a.label.length);

/**
 * Wraps the first occurrence of each glossary term in paragraph/list prose with `<Term term="..." id="...">`.
 * Uses native HTML popovers (0 KB client JS) and runs once per MDX file at build time.
 */
export function remarkGlossary() {
  return (tree: Root): void => {
    const used = new Set<string>();
    let counter = 0;

    visit(tree, 'text', (node: Text, index, parent: Parent | undefined) => {
      if (index === undefined || !parent || SKIP_PARENTS.has(parent.type)) return;
      if (!node.value.trim()) return;

      let best: { start: number; end: number; matchText: string; entry: GlossaryEntry } | null = null;

      for (const candidate of CANDIDATES) {
        if (used.has(candidate.entry.term)) continue;
        const regex = new RegExp(
          `(?<![A-Za-z0-9-])${escapeRegex(candidate.label)}(?![A-Za-z0-9-])`,
          candidate.caseSensitive ? '' : 'i',
        );
        const match = regex.exec(node.value);
        if (!match) continue;
        const start = match.index;
        const end = start + match[0].length;
        if (!best || start < best.start || (start === best.start && end > best.end)) {
          best = { start, end, matchText: match[0], entry: candidate.entry };
        }
      }

      if (!best) return;

      used.add(best.entry.term);
      counter += 1;
      const before = node.value.slice(0, best.start);
      const after = node.value.slice(best.end);
      const slug = best.entry.term.toLowerCase().replace(/[^a-z0-9]+/g, '-');

      const termElement: MdxJsxTextElement = {
        type: 'mdxJsxTextElement',
        name: 'Term',
        attributes: [
          { type: 'mdxJsxAttribute', name: 'term', value: best.entry.term },
          { type: 'mdxJsxAttribute', name: 'id', value: `${slug}-${counter}` },
        ],
        children: [{ type: 'text', value: best.matchText }],
      };

      const replacements: unknown[] = [];
      if (before.length > 0) replacements.push({ type: 'text', value: before });
      replacements.push(termElement);
      if (after.length > 0) replacements.push({ type: 'text', value: after });

      (parent.children as unknown[]).splice(index, 1, ...replacements);
      return index + replacements.length - (after.length > 0 ? 1 : 0);
    });
  };
}
