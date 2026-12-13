import type { Code, Root } from 'mdast';
import { visit } from 'unist-util-visit';

interface MdxJsxAttribute {
  type: 'mdxJsxAttribute';
  name: string;
  value: string;
}

interface MdxJsxFlowElement {
  type: 'mdxJsxFlowElement';
  name: string;
  attributes: MdxJsxAttribute[];
  children: [];
}

/**
 * Turns ```mermaid fenced code blocks into `<Mermaid chart="..." />` at build time so the
 * heavy mermaid runtime can be lazy-loaded on the client only when a diagram scrolls near view.
 */
export function remarkMermaid() {
  return (tree: Root): void => {
    visit(tree, 'code', (node: Code, index, parent) => {
      if (node.lang !== 'mermaid' || index === undefined || !parent) return;
      const replacement: MdxJsxFlowElement = {
        type: 'mdxJsxFlowElement',
        name: 'Mermaid',
        attributes: [{ type: 'mdxJsxAttribute', name: 'chart', value: node.value }],
        children: [],
      };
      (parent.children as unknown[])[index] = replacement;
    });
  };
}
