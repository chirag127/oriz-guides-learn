import type { Heading, List, Root, RootContent } from 'mdast';
import { CHECKLIST_HEADING } from './checklist';

function headingText(node: Heading): string {
  return node.children
    .map((child) => ('value' in child ? String(child.value) : ''))
    .join('')
    .trim();
}

/**
 * Removes the first checklist heading and its bullet list from the rendered body. The same items
 * are shown once by the kit GuideLayout (see lib/checklist.ts), so the page has no duplicate block.
 */
export function remarkChecklist() {
  return (tree: Root): void => {
    const children = tree.children;
    const start = children.findIndex(
      (node: RootContent) =>
        node.type === 'heading' && (node.depth === 2 || node.depth === 3) && CHECKLIST_HEADING.test(headingText(node)),
    );
    if (start < 0) return;
    const next = children[start + 1];
    if (next?.type !== 'list' || (next as List).ordered === true) return;
    children.splice(start + 1, 1);
    children.splice(start, 1);
  };
}
