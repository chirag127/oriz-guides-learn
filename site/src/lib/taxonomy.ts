// Learn hub taxonomy (16-hub research, grill round 20 and 21). Category and subcategory slugs are listing URLs:
// /blog/learn/<category>/ and /blog/learn/<category>/<subcategory>/. Posts live at /blog/learn/<slug>/.

export interface Subcategory {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
}

export interface Category {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly subcategories: readonly Subcategory[];
}

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'exams',
    title: 'Exams and entrance tests',
    description: 'Board exams, entrance tests, UPSC and state PSC, SSC and banking, global tests and admissions.',
    subcategories: [
      { slug: 'school-boards', title: 'School boards', description: 'CBSE, ICSE, state boards, Class 10 and 12.' },
      {
        slug: 'engineering-medical-entrance',
        title: 'Engineering and medical entrance',
        description: 'JEE Main, JEE Advanced, NEET UG and state CETs.',
      },
      {
        slug: 'university-entrance',
        title: 'University entrance',
        description: 'CUET UG and PG, CLAT, design tests and PhD entry routes.',
      },
      {
        slug: 'upsc-and-state-psc',
        title: 'UPSC and state PSC',
        description: 'Civil services syllabus, optionals and answer writing.',
      },
      {
        slug: 'ssc-banking-railways',
        title: 'SSC, banking and railways',
        description: 'SSC CGL and CHSL, IBPS, SBI and RRB exams.',
      },
      { slug: 'global-tests', title: 'Global tests', description: 'SAT, GRE, GMAT, AP and IB, compared with India.' },
      {
        slug: 'counselling-and-admissions',
        title: 'Counselling and admissions',
        description: 'JoSAA, MCC, seat matrices, cutoffs and degree checks.',
      },
    ],
  },
  {
    slug: 'study-skills',
    title: 'Study skills and learning methods',
    description: 'How to learn, remember and plan, plus free courses and digital skills.',
    subcategories: [
      {
        slug: 'memory-and-spaced-repetition',
        title: 'Memory and spaced repetition',
        description: 'Active recall, spaced repetition and deck design.',
      },
      {
        slug: 'notes-and-planning',
        title: 'Notes and planning',
        description: 'Note systems, timetables and revision cycles.',
      },
      {
        slug: 'maths-and-reasoning',
        title: 'Maths and reasoning',
        description: 'Mental maths, aptitude and logical reasoning.',
      },
      {
        slug: 'free-courses-and-moocs',
        title: 'Free courses and MOOCs',
        description: 'SWAYAM, NPTEL, open degrees and study while working.',
      },
      {
        slug: 'typing-and-digital-skills',
        title: 'Typing and digital skills',
        description: 'Touch typing, keyboard layouts and Indic typing.',
      },
      {
        slug: 'learning-science',
        title: 'Learning science',
        description: 'Research on how people learn, myths and evidence.',
      },
    ],
  },
  {
    slug: 'english',
    title: 'English language and tests',
    description: 'Grammar, vocabulary, speaking, writing and English tests.',
    subcategories: [
      {
        slug: 'grammar-and-usage',
        title: 'Grammar and usage',
        description: 'Indian, British and American usage and common errors.',
      },
      {
        slug: 'vocabulary-and-idioms',
        title: 'Vocabulary and idioms',
        description: 'Word roots, phrasal verbs and confusable words.',
      },
      {
        slug: 'speaking-and-pronunciation',
        title: 'Speaking and pronunciation',
        description: 'Stress, intonation and the IPA.',
      },
      {
        slug: 'writing-and-business-english',
        title: 'Writing and business English',
        description: 'Emails, reports and plain English.',
      },
      {
        slug: 'english-tests',
        title: 'English tests',
        description: 'IELTS, PTE, TOEFL, Duolingo English Test and more.',
      },
      {
        slug: 'english-for-interviews-and-work',
        title: 'English for interviews and work',
        description: 'Group discussions, interviews and presentations.',
      },
    ],
  },
  {
    slug: 'languages',
    title: 'Indian and foreign languages',
    description: 'Indian languages, scripts, foreign languages for work and language tests.',
    subcategories: [
      { slug: 'indian-languages', title: 'Indian languages', description: 'Guides to learning Indian languages.' },
      {
        slug: 'scripts-and-transliteration',
        title: 'Scripts and transliteration',
        description: 'Devanagari, Brahmi-family scripts, ISO 15919 and IAST.',
      },
      {
        slug: 'foreign-languages-for-career',
        title: 'Foreign languages for work',
        description: 'German, Japanese, French, Spanish and Korean, with CEFR and JLPT levels.',
      },
      { slug: 'language-tests', title: 'Language tests', description: 'Goethe, JLPT, DELF, DELE, TOPIK and HSK.' },
      {
        slug: 'learning-methods-and-apps',
        title: 'Learning methods and apps',
        description: 'Immersion, comprehensible input and app comparisons.',
      },
      { slug: 'sign-languages', title: 'Sign languages', description: 'Indian Sign Language and ISLRTC resources.' },
    ],
  },
  {
    slug: 'science-space',
    title: 'Science and space',
    description: 'Space missions, skywatching, physics, biology, weather and how to read science.',
    subcategories: [
      { slug: 'space-missions', title: 'Space missions', description: 'ISRO, NASA, ESA and private launches.' },
      {
        slug: 'astronomy-and-skywatching',
        title: 'Astronomy and skywatching',
        description: 'Eclipses, meteor showers and the sky over India.',
      },
      {
        slug: 'physics-and-chemistry',
        title: 'Physics and chemistry',
        description: 'Explainers, Nobel prizes and everyday science.',
      },
      {
        slug: 'biology-and-life-science',
        title: 'Biology and life science',
        description: 'Genetics, evolution and biodiversity of India.',
      },
      {
        slug: 'earth-and-weather',
        title: 'Earth and weather',
        description: 'Monsoon science, earthquakes and reading IMD data.',
      },
      {
        slug: 'maths-and-computing-science',
        title: 'Maths and computing',
        description: 'Ideas and history of maths, and Indian mathematicians.',
      },
      {
        slug: 'science-myths-and-evidence',
        title: 'Science myths and evidence',
        description: 'Fact checks and how to read a study.',
      },
    ],
  },
  {
    slug: 'history',
    title: 'History',
    description: 'Ancient, medieval and modern India, world history, biographies and heritage.',
    subcategories: [
      { slug: 'ancient-india', title: 'Ancient India', description: 'Indus Valley, Vedic, Mauryan, Gupta and Sangam.' },
      {
        slug: 'medieval-india',
        title: 'Medieval India',
        description: 'Delhi Sultanate, Vijayanagara, Mughals, Marathas and regional kingdoms.',
      },
      {
        slug: 'modern-india-and-freedom-struggle',
        title: 'Modern India and the freedom struggle',
        description: 'Company rule, 1857, the national movement and Partition.',
      },
      {
        slug: 'post-independence-india',
        title: 'Post-independence India',
        description: 'Constitution making, states and reforms.',
      },
      { slug: 'world-history', title: 'World history', description: 'Ancient civilisations to the Cold War.' },
      { slug: 'biographies', title: 'Biographies', description: 'Scientists, reformers and leaders.' },
      {
        slug: 'archaeology-and-heritage',
        title: 'Archaeology and heritage',
        description: 'ASI sites, UNESCO sites in India and epigraphy.',
      },
    ],
  },
  {
    slug: 'culture-festivals',
    title: 'Culture and festivals',
    description: 'Festival calendar, religious and regional festivals, national days, arts and customs.',
    subcategories: [
      {
        slug: 'festival-calendar',
        title: 'Festival calendar',
        description: 'Month-by-month dates and why dates shift.',
      },
      {
        slug: 'religious-festivals',
        title: 'Religious festivals',
        description: 'Hindu, Muslim, Sikh, Christian, Buddhist, Jain and Parsi festivals.',
      },
      {
        slug: 'regional-and-harvest-festivals',
        title: 'Regional and harvest festivals',
        description: 'Pongal, Bihu, Onam, Baisakhi, Chhath and tribal festivals.',
      },
      {
        slug: 'national-days-and-observances',
        title: 'National days and observances',
        description: 'Republic Day, international days and UN observances.',
      },
      {
        slug: 'classical-arts',
        title: 'Classical arts',
        description: 'Dance, music, painting, architecture and crafts.',
      },
      {
        slug: 'traditions-and-customs',
        title: 'Traditions and customs',
        description: 'Rituals, etiquette and regional customs.',
      },
    ],
  },
  {
    slug: 'books-reading',
    title: 'Books and reading',
    description: 'Book lists, ideas from non-fiction, Indian and world literature, and reading methods.',
    subcategories: [
      { slug: 'book-lists', title: 'Book lists', description: 'Curated lists by topic and goal, with reasons.' },
      {
        slug: 'nonfiction-ideas',
        title: 'Ideas from non-fiction',
        description: 'Key ideas and critical analysis, not copied summaries.',
      },
      {
        slug: 'indian-literature',
        title: 'Indian literature',
        description: 'Regional classics, translations and prize winners.',
      },
      {
        slug: 'world-classics-and-fiction',
        title: 'World classics and fiction',
        description: 'Classics, genre guides and prize winners.',
      },
      {
        slug: 'reading-methods',
        title: 'Reading methods',
        description: 'Reading research, note systems and personal libraries.',
      },
      {
        slug: 'libraries-ebooks-audiobooks',
        title: 'Libraries, ebooks and audiobooks',
        description: 'NDLI, public libraries, e-readers and audiobooks.',
      },
    ],
  },
];

export function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function findSubcategory(categorySlug: string, subSlug: string): Subcategory | undefined {
  return findCategory(categorySlug)?.subcategories.find((sub) => sub.slug === subSlug);
}
