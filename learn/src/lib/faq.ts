import type { FaqItem } from './jsonld';

const FAQ_HEADING = /^##\s+(?:common questions|frequently asked questions|faq)\s*$/i;
const H2_HEADING = /^##\s+/;
const H3_HEADING = /^###\s+(.+)$/;

function stripMarkdown(input: string): string {
  return input
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extracts visible Q&A pairs from a post's `## Common questions` or `## FAQ` section at build time
 * for `FAQPage` JSON-LD (only emitted when matching questions and answers are visible on the page).
 */
export function extractFaqFromMarkdown(markdown: string): FaqItem[] {
  const lines = markdown.split(/\r?\n/);
  let inFaq = false;
  let currentQuestion: string | null = null;
  let answerLines: string[] = [];
  const items: FaqItem[] = [];

  const flush = (): void => {
    if (!currentQuestion) return;
    const answer = stripMarkdown(answerLines.join('\n'));
    if (answer.length > 0) {
      items.push({ question: stripMarkdown(currentQuestion), answer });
    }
    currentQuestion = null;
    answerLines = [];
  };

  for (const line of lines) {
    if (!inFaq) {
      if (FAQ_HEADING.test(line.trim())) {
        inFaq = true;
      }
      continue;
    }

    if (H2_HEADING.test(line)) {
      flush();
      break;
    }

    const h3 = H3_HEADING.exec(line.trim());
    if (h3?.[1]) {
      flush();
      currentQuestion = h3[1].trim();
      continue;
    }

    if (currentQuestion) {
      answerLines.push(line);
    }
  }

  flush();
  return items;
}
