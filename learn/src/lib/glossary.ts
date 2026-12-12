export interface GlossaryEntry {
  readonly term: string;
  readonly aliases?: readonly string[];
  readonly short: string;
  readonly definition: string;
  readonly category: string;
}

/**
 * Curated build-time glossary for the learn hub. Matched case-insensitively on word boundaries
 * during static generation to power inline glossary popovers and per-post key-term boxes.
 */
export const GLOSSARY: readonly GlossaryEntry[] = [
  {
    term: 'UGC-DEB',
    aliases: ['DEB'],
    short: 'UGC Distance Education Bureau',
    definition:
      'The Distance Education Bureau of the University Grants Commission. It regulates and publishes the yearly list of Indian universities entitled to run Open and Distance Learning (ODL) and online degrees.',
    category: 'Higher education',
  },
  {
    term: 'ODL',
    aliases: ['Open and Distance Learning'],
    short: 'Open and Distance Learning',
    definition:
      'A degree or diploma mode where you study mostly from home with printed or digital material and sit proctored exams at study centres. UGC recognises entitled ODL degrees as equal to regular degrees.',
    category: 'Higher education',
  },
  {
    term: 'SWAYAM',
    short: 'Study Webs of Active-Learning for Young Aspiring Minds',
    definition:
      'The Government of India national MOOC platform run by the Ministry of Education. Courses are free to audit; an optional proctored exam awards a certificate and transferable university credits.',
    category: 'Courses',
  },
  {
    term: 'NPTEL',
    short: 'National Programme on Technology Enhanced Learning',
    definition:
      'A joint initiative of the IITs and IISc offering free engineering, science and humanities courses and proctored certification exams through SWAYAM.',
    category: 'Courses',
  },
  {
    term: 'ABC',
    aliases: ['Academic Bank of Credits'],
    short: 'Academic Bank of Credits',
    definition:
      'A digital repository linked to DigiLocker that stores academic credits earned from recognised Indian universities and SWAYAM courses for transfer and degree accumulation.',
    category: 'Higher education',
  },
  {
    term: 'APAAR',
    aliases: ['APAAR ID'],
    short: 'Automated Permanent Academic Account Registry',
    definition:
      'A 12-digit lifelong digital student ID in India linked to DigiLocker and the Academic Bank of Credits for storing degrees, marksheets and credits.',
    category: 'Higher education',
  },
  {
    term: 'NAAC',
    short: 'National Assessment and Accreditation Council',
    definition:
      'An autonomous UGC body that grades Indian higher-education institutions on quality (for example A+, A++). High NAAC scores or NIRF ranks allow universities to offer online degrees without prior DEB approval.',
    category: 'Higher education',
  },
  {
    term: 'NIRF',
    short: 'National Institutional Ranking Framework',
    definition:
      'The Ministry of Education annual ranking of Indian colleges and universities across overall, university, engineering, management and other categories.',
    category: 'Higher education',
  },
  {
    term: 'GATE',
    short: 'Graduate Aptitude Test in Engineering',
    definition:
      'A national exam run jointly by IISc and seven IITs for postgraduate engineering and science admissions (M.Tech, PhD), AICTE scholarships and public-sector recruitment.',
    category: 'Exams',
  },
  {
    term: 'JRF',
    aliases: ['Junior Research Fellowship'],
    short: 'Junior Research Fellowship',
    definition:
      'A national research stipend (₹37,000 a month plus applicable HRA under UGC 2023 rates) awarded for the first two years of a full-time PhD via UGC-NET, CSIR-NET or equivalent tests.',
    category: 'Research',
  },
  {
    term: 'SRF',
    aliases: ['Senior Research Fellowship'],
    short: 'Senior Research Fellowship',
    definition:
      'The upgraded PhD stipend (₹42,000 a month plus applicable HRA) awarded from year three onward after a committee reviews two years of JRF research progress.',
    category: 'Research',
  },
  {
    term: 'PMRF',
    aliases: ["Prime Minister's Research Fellowship"],
    short: "Prime Minister's Research Fellowship",
    definition:
      'A competitive Government of India doctoral fellowship at IITs, IISc, IISERs and selected institutes paying ₹70,000 to ₹80,000 a month plus a yearly research grant.',
    category: 'Research',
  },
  {
    term: 'UGC-NET',
    short: 'UGC National Eligibility Test',
    definition:
      'An NTA-run exam for humanities, commerce, management and social science graduates to qualify for JRF, Assistant Professor roles and PhD admissions.',
    category: 'Exams',
  },
  {
    term: 'CSIR-NET',
    short: 'Joint CSIR-UGC NET',
    definition:
      'A national test in life, physical, chemical, mathematical and earth sciences for JRF, lectureship and PhD admissions.',
    category: 'Exams',
  },
  {
    term: 'WILP',
    short: 'Work Integrated Learning Programmes',
    definition:
      'Employer-aligned degree programmes (such as BITS Pilani WILP) designed for working professionals with weekend classes and workplace projects.',
    category: 'Higher education',
  },
  {
    term: 'AEDP',
    short: 'Apprenticeship Embedded Degree Programme',
    definition:
      'UGC-guided undergraduate degrees that build paid industry apprenticeship credits directly into the degree curriculum.',
    category: 'Higher education',
  },
  {
    term: 'AIU',
    short: 'Association of Indian Universities',
    definition:
      'The body that issues equivalence certificates for foreign school and university degrees in India. Foreign online or distance degrees often face restrictions.',
    category: 'Higher education',
  },
  {
    term: 'CEFR',
    short: 'Common European Framework of Reference for Languages',
    definition:
      'An international six-level scale (A1, A2, B1, B2, C1, C2) for describing language proficiency across listening, reading, speaking and writing.',
    category: 'Languages',
  },
  {
    term: 'IELTS',
    short: 'International English Language Testing System',
    definition:
      'A widely accepted English proficiency test scored on a 0 to 9 band scale, jointly run by the British Council, IDP and Cambridge.',
    category: 'English tests',
  },
  {
    term: 'TOEFL',
    short: 'Test of English as a Foreign Language',
    definition: 'An English proficiency test by ETS used by universities and immigration bodies worldwide.',
    category: 'English tests',
  },
  {
    term: 'PTE',
    aliases: ['PTE Academic'],
    short: 'Pearson Test of English',
    definition:
      'A computer-based English proficiency test scored from 10 to 90, accepted by universities and several migration authorities.',
    category: 'English tests',
  },
  {
    term: 'ISRO',
    short: 'Indian Space Research Organisation',
    definition:
      'India’s national space agency under the Department of Space, responsible for launch vehicles (PSLV, GSLV, LVM3), satellites and planetary missions.',
    category: 'Space',
  },
  {
    term: 'PSLV',
    short: 'Polar Satellite Launch Vehicle',
    definition:
      'ISRO’s four-stage workhorse rocket used for Earth observation satellites, Chandrayaan-1, Mangalyaan and Aditya-L1.',
    category: 'Space',
  },
  {
    term: 'GSLV',
    short: 'Geosynchronous Satellite Launch Vehicle',
    definition:
      'ISRO’s medium-lift rocket with a cryogenic upper stage used to place communication, navigation and weather satellites into transfer orbits.',
    category: 'Space',
  },
  {
    term: 'LVM3',
    aliases: ['GSLV Mk III'],
    short: 'Launch Vehicle Mark-3',
    definition:
      'ISRO’s heaviest operational rocket, which launched Chandrayaan-2, Chandrayaan-3 and is being human-rated for Gaganyaan.',
    category: 'Space',
  },
  {
    term: 'NISAR',
    short: 'NASA-ISRO Synthetic Aperture Radar',
    definition:
      'A joint NASA and ISRO dual-frequency radar Earth-observation satellite that maps land motion, ice sheets, forests and floods.',
    category: 'Space',
  },
  {
    term: 'Lagrange point',
    aliases: ['L1', 'Sun-Earth L1'],
    short: 'Gravitational balance point in space',
    definition:
      'One of five positions where the gravity of two large bodies (such as the Sun and Earth) balances orbital motion. Aditya-L1 orbits Sun-Earth L1 about 1.5 million km from Earth.',
    category: 'Space',
  },
  {
    term: 'IMD',
    short: 'India Meteorological Department',
    definition:
      'India’s official weather agency under the Ministry of Earth Sciences, issuing monsoon forecasts, cyclone warnings and rainfall normals.',
    category: 'Science',
  },
  {
    term: 'Dewey Decimal',
    aliases: ['DDC'],
    short: 'Dewey Decimal Classification',
    definition:
      'A library classification system using ten main numeric classes (000 to 999) to group books by subject on shelves.',
    category: 'Reading',
  },
  {
    term: 'BISAC',
    short: 'Book Industry Standards and Communications',
    definition:
      'The subject-heading list used by bookshops and publishers to categorise books by reader-friendly genres and topics.',
    category: 'Reading',
  },
  {
    term: 'NDLI',
    short: 'National Digital Library of India',
    definition:
      'A Ministry of Education digital library hosted by IIT Kharagpur offering free access to textbooks, papers, theses and open books.',
    category: 'Reading',
  },
  {
    term: 'Spaced repetition',
    aliases: ['SRS'],
    short: 'Spaced repetition system',
    definition:
      'A study technique that schedules flashcard reviews at growing intervals right before you are likely to forget an item.',
    category: 'Study skills',
  },
  {
    term: 'p-value',
    short: 'Probability value in hypothesis testing',
    definition:
      'The probability of seeing data at least as extreme as the observed result if the null hypothesis were true. It is not the probability that a claim is true.',
    category: 'Science',
  },
  {
    term: 'Meta-analysis',
    short: 'Statistical pooling of multiple studies',
    definition:
      'A quantitative synthesis that combines results from several independent studies on the same question to estimate an overall effect and its uncertainty.',
    category: 'Science',
  },
];

const ENTRY_MAP = new Map<string, GlossaryEntry>();
for (const entry of GLOSSARY) {
  ENTRY_MAP.set(entry.term.toLowerCase(), entry);
  for (const alias of entry.aliases ?? []) {
    ENTRY_MAP.set(alias.toLowerCase(), entry);
  }
}

export function lookupGlossaryTerm(term: string): GlossaryEntry | undefined {
  return ENTRY_MAP.get(term.trim().toLowerCase());
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Finds glossary entries that appear in the given plain text / MDX body.
 * Runs at build time so every post gets a relevant glossary list without shipping unused terms.
 */
export function extractGlossaryForText(text: string, maxItems = 12): GlossaryEntry[] {
  const matched: GlossaryEntry[] = [];
  const seen = new Set<string>();

  for (const entry of GLOSSARY) {
    if (matched.length >= maxItems) break;
    const candidates = [entry.term, ...(entry.aliases ?? [])];
    for (const candidate of candidates) {
      const pattern = new RegExp(
        `(?<![A-Za-z0-9])${escapeRegex(candidate)}(?![A-Za-z0-9])`,
        candidate.length <= 4 ? '' : 'i',
      );
      if (pattern.test(text) && !seen.has(entry.term)) {
        seen.add(entry.term);
        matched.push(entry);
        break;
      }
    }
  }

  return matched;
}
