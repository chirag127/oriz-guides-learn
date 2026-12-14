// Checklist items come only from a post's own list section: the first bullet list under a
// "checklist" heading (or "Before you press send"). Nothing is invented. The remark plugin in
// remark-checklist.ts removes that heading and list from the body so the kit GuideLayout shows it once.
export const CHECKLIST_HEADING = /\bchecklist\b|^before you press send$/i;

export interface Checklist {
  readonly title: string;
  readonly items: readonly string[];
}

function plain(input: string): string {
  return input
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The first checklist section of a post body, or null when the post has none. */
export function extractChecklist(markdown: string): Checklist | null {
  const lines = markdown.split(/\r?\n/);
  let title: string | null = null;
  let items: string[] = [];
  let inFence = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const heading = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (title === null) {
      if (heading?.[2] && CHECKLIST_HEADING.test(plain(heading[2]))) title = plain(heading[2]);
      continue;
    }
    if (heading) break;
    if (items.length === 0 && line.trim() !== '' && !/^[-*]\s+/.test(line)) break;
    const item = /^[-*]\s+(?:\[[ xX]\]\s+)?(.+)$/.exec(line);
    if (item?.[1]) {
      items.push(item[1]);
      continue;
    }
    if (items.length === 0) continue;
    if (/^\s+\S/.test(line)) {
      items[items.length - 1] += ` ${line.trim()}`;
      continue;
    }
    if (line.trim() === '') continue;
    break;
  }
  items = items.map(plain).filter((item) => item.length > 0);
  return title !== null && items.length > 0 ? { title, items } : null;
}
