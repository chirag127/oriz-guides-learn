export interface ToolDestination {
  readonly href: string;
  readonly appName: string;
  readonly description: string;
}

const TOOL_MAP: Record<string, ToolDestination> = {
  'documents/pdf-merge': {
    href: 'https://oriz.in/pdf/merge/',
    appName: 'Oriz Documents',
    description: 'Combine multiple PDFs into one file locally in your browser.',
  },
  'documents/pdf-compress': {
    href: 'https://oriz.in/pdf/compress/',
    appName: 'Oriz Documents',
    description: 'Reduce PDF file size to meet upload limits on your device.',
  },
  'documents/resume': {
    href: 'https://oriz.in/resume/',
    appName: 'Oriz Documents',
    description: 'Build an ATS-friendly resume with no sign-up required.',
  },
  'documents/invoice': {
    href: 'https://oriz.in/invoice/',
    appName: 'Oriz Documents',
    description: 'Create clean GST or plain invoices in your browser.',
  },
  'money/emi': {
    href: 'https://oriz.in/money/emi/',
    appName: 'Oriz Money',
    description: 'Calculate monthly EMIs, total interest and prepayment savings.',
  },
  'money/goal': {
    href: 'https://oriz.in/money/goal/',
    appName: 'Oriz Money',
    description: 'Plan monthly savings needed to reach a target amount by a date.',
  },
  'learning/flashcards': {
    href: 'https://oriz.in/learning/flashcards/',
    appName: 'Oriz Learning',
    description: 'Study with spaced-repetition flashcards in your browser.',
  },
  'learning/quiz': {
    href: 'https://oriz.in/learn/mock-tests/',
    appName: 'Oriz Learning',
    description: 'Practise timed quizzes and check your answers locally.',
  },
  'images/compress': {
    href: 'https://oriz.in/images/compress/',
    appName: 'Oriz Images',
    description: 'Resize and compress photos or scans to an exact KB target on your device.',
  },
  'text/markdown-preview': {
    href: 'https://oriz.in/tools/text/markdown-editor/',
    appName: 'Oriz Text',
    description: 'Write and preview Markdown notes locally without uploading anything.',
  },
  'text/readability': {
    href: 'https://oriz.in/tools/text/readability/',
    appName: 'Oriz Text',
    description: 'Check sentence length, reading grade and plain-English clarity.',
  },
};

const APP_FALLBACK: Record<string, { href: string; name: string }> = {
  documents: { href: 'https://oriz.in/pdf/', name: 'Oriz Documents' },
  money: { href: 'https://oriz.in/money/', name: 'Oriz Money' },
  learning: { href: 'https://oriz.in/learning/', name: 'Oriz Learning' },
  images: { href: 'https://oriz.in/images/', name: 'Oriz Images' },
  text: { href: 'https://oriz.in/text/', name: 'Oriz Text' },
  dev: { href: 'https://oriz.in/dev/', name: 'Oriz Dev Tools' },
  markets: { href: 'https://oriz.in/markets/', name: 'Oriz Markets' },
  cards: { href: 'https://oriz.in/cards/', name: 'Oriz Cards' },
  design: { href: 'https://oriz.in/design/', name: 'Oriz Design' },
  play: { href: 'https://oriz.in/play/', name: 'Oriz Play' },
};

export function resolveToolLink(app: string, tool?: string): ToolDestination {
  const key = tool ? `${app}/${tool}` : app;
  const direct = TOOL_MAP[key];
  if (direct) return direct;

  const fallback = APP_FALLBACK[app];
  if (fallback) {
    return {
      href: tool ? `${fallback.href}${tool}/` : fallback.href,
      appName: fallback.name,
      description: 'Free browser-only tool on oriz.in. Runs locally on your device.',
    };
  }

  return {
    href: 'https://oriz.in/tools/',
    appName: 'Oriz Tools',
    description: 'Explore free browser-only tools on oriz.in.',
  };
}
