export interface FrequentWord {
  word: string;
  count: number;
  percentage: number;
}

export interface ReadabilitySummary {
  score: number;
  level: string;
  audience: string;
}

export interface WordCounterStats {
  words: number;
  uniqueWords: number;
  lexicalVariety: number;
  characters: number;
  charactersNoSpaces: number;
  syllables: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingTimeLabel: string;
  speakingTimeLabel: string;
  skimmingTimeLabel: string;
  averageWordLength: number;
  averageSentenceLength: number;
  longestSentenceWords: number;
  shortestSentenceWords: number;
  longestWords: string[];
  readability: ReadabilitySummary | null;
  topWords: FrequentWord[];
  allLimitChecks: CharacterLimitResult[];
}

export interface CharacterLimitPreset {
  id: 'seo-title' | 'meta-description' | 'x-post' | 'instagram-caption' | 'linkedin-post';
  shortName: string;
  label: string;
  maxCharacters: number;
  guidance: string;
}

export interface CharacterLimitResult {
  preset: CharacterLimitPreset;
  current: number;
  max: number;
  remaining: number;
  percentage: number;
  isExceeded: boolean;
}

export const CHARACTER_LIMIT_PRESETS: CharacterLimitPreset[] = [
  {
    id: 'seo-title',
    shortName: 'SEO Title',
    label: 'SEO Title — 60 characters',
    maxCharacters: 60,
    guidance: 'Optimal headline length to avoid truncation in search results.',
  },
  {
    id: 'meta-description',
    shortName: 'Meta Description',
    label: 'Meta Description — 160 characters',
    maxCharacters: 160,
    guidance: 'Recommended summary length for search engine snippets.',
  },
  {
    id: 'x-post',
    shortName: 'X Post',
    label: 'X Post — 280 characters',
    maxCharacters: 280,
    guidance: 'Standard post length on X (formerly Twitter).',
  },
  {
    id: 'instagram-caption',
    shortName: 'Instagram Caption',
    label: 'Instagram Caption — 2,200 characters',
    maxCharacters: 2200,
    guidance: 'Maximum length for an Instagram feed caption.',
  },
  {
    id: 'linkedin-post',
    shortName: 'LinkedIn Post',
    label: 'LinkedIn Post — 3,000 characters',
    maxCharacters: 3000,
    guidance: 'Maximum length for a standard LinkedIn post.',
  },
];

const READING_WPM = 200;
const SPEAKING_WPM = 130;
const SKIMMING_WPM = 320;

const COMMON_STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'also', 'am', 'an',
  'and', 'any', 'are', 'aren', 'as', 'at', 'be', 'because', 'been', 'before',
  'being', 'below', 'between', 'both', 'but', 'by', 'can', 'cannot', 'could',
  'couldn', 'did', 'didn', 'do', 'does', 'doesn', 'doing', 'don', 'down',
  'during', 'each', 'few', 'for', 'from', 'further', 'get', 'got', 'had',
  'hadn', 'has', 'hasn', 'have', 'haven', 'having', 'he', 'her', 'here', 'hers',
  'herself', 'him', 'himself', 'his', 'how', 'i', 'if', 'in', 'into', 'is',
  'isn', 'it', 'its', 'itself', 'just', 'let', 'll', 'may', 'me', 'might',
  'more', 'most', 'must', 'my', 'myself', 'no', 'nor', 'not', 'now', 'of',
  'off', 'on', 'once', 'only', 'or', 'other', 'our', 'ours', 'ourselves', 'out',
  'over', 'own', 're', 's', 'same', 'shall', 'she', 'should', 'shouldn', 'so',
  'some', 'such', 't', 'than', 'that', 'the', 'their', 'theirs', 'them',
  'themselves', 'then', 'there', 'these', 'they', 'this', 'those', 'through',
  'to', 'too', 'under', 'until', 'up', 've', 'very', 'was', 'wasn', 'we',
  'were', 'weren', 'what', 'when', 'where', 'which', 'while', 'who', 'whom',
  'why', 'will', 'with', 'won', 'would', 'wouldn', 'you', 'your', 'yours',
  'yourself', 'yourselves', 'like', 'one', 'two', 'three', 'still', 'even',
  'much', 'many', 'well', 'back', 'make', 'made', 'way', 'use', 'used',
]);

const ABBREVIATIONS = [
  'mr', 'mrs', 'ms', 'dr', 'prof', 'sr', 'jr', 'st', 'ave', 'blvd', 'rd',
  'vs', 'etc', 'approx', 'dept', 'est', 'fig', 'gen', 'gov', 'inc', 'ltd',
  'no', 'rev', 'sen', 'rep', 'vol', 'pp', 'ed',
];

function extractWords(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) {
    return [];
  }

  const rawTokens = trimmed
    .replace(/[\u2014\u2013]/g, ' ')
    .split(/\s+/);

  const words: string[] = [];
  for (const token of rawTokens) {
    const cleaned = token
      .replace(/^[^\p{L}\p{M}\p{N}]+/gu, '')
      .replace(/[^\p{L}\p{M}\p{N}]+$/gu, '');
    if (cleaned.length > 0 && /[\p{L}\p{N}]/u.test(cleaned)) {
      words.push(cleaned);
    }
  }
  return words;
}

function splitSentences(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) {
    return [];
  }

  let normalized = trimmed
    .replace(/\r\n/g, '\n')
    .replace(/\b(e\.g|i\.e|a\.m|p\.m|u\.s|u\.k|ph\.d)\./gi, (match) =>
      match.replace(/\./g, '\u2024'),
    )
    .replace(/\b(\p{L})\.(?=\s*\p{L}\.)/gu, '$1\u2024')
    .replace(/(\d)\.(\d)/g, '$1\u2024$2')
    .replace(/\.{2,}/g, '…');

  const abbrevPattern = new RegExp(`\\b(${ABBREVIATIONS.join('|')})\\.`, 'gi');
  normalized = normalized.replace(abbrevPattern, '$1\u2024');

  return normalized
    .split(/(?:[.!?…]+(?:\s+|$)|\n{2,})/)
    .map((part) => part.replace(/\u2024/g, '.').trim())
    .filter((part) => /[\p{L}\p{N}]/u.test(part));
}

function countWordSyllables(rawWord: string): number {
  const word = rawWord.toLowerCase().replace(/[^a-z]/g, '');
  if (!word) {
    return 1;
  }
  if (word.length <= 3) {
    return 1;
  }
  const trimmed = word
    .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '')
    .replace(/^y/, '');
  const matches = trimmed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, matches ? matches.length : 1);
}

function computeReadability(
  words: number,
  sentences: number,
  syllables: number,
): ReadabilitySummary | null {
  if (words < 5 || sentences < 1) {
    return null;
  }
  const rawScore = 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words);
  const score = Math.max(0, Math.min(100, Math.round(rawScore)));

  if (score >= 90) {
    return {score, level: 'Very easy', audience: '5th grade and general readers'};
  }
  if (score >= 80) {
    return {score, level: 'Easy to read', audience: '6th grade / casual web reading'};
  }
  if (score >= 70) {
    return {score, level: 'Fairly easy', audience: '7th grade / broad audience'};
  }
  if (score >= 60) {
    return {score, level: 'Plain English', audience: '8th–9th grade / ideal for blogs'};
  }
  if (score >= 50) {
    return {score, level: 'Moderate', audience: '10th–12th grade / informative copy'};
  }
  if (score >= 30) {
    return {score, level: 'Fairly complex', audience: 'College / professional writing'};
  }
  return {score, level: 'Complex', audience: 'Academic or technical reading'};
}

function formatDuration(words: number, wpm: number): string {
  if (words === 0) {
    return '0 sec';
  }
  const totalSeconds = Math.ceil((words / wpm) * 60);
  if (totalSeconds < 60) {
    return `${totalSeconds} sec`;
  }
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (seconds === 0) {
    return `${minutes} min`;
  }
  return `${minutes} min ${seconds} sec`;
}

function getTopFrequentWords(words: string[], limit = 5): FrequentWord[] {
  if (words.length === 0) {
    return [];
  }

  const frequency = new Map<string, number>();
  for (const raw of words) {
    const normalized = raw
      .toLowerCase()
      .replace(/[\u2018\u2019']s$/u, '')
      .replace(/^[^\p{L}\p{M}]+|[^\p{L}\p{M}]+$/gu, '');

    if (
      normalized.length < 2 ||
      !/\p{L}/u.test(normalized) ||
      COMMON_STOP_WORDS.has(normalized)
    ) {
      continue;
    }

    frequency.set(normalized, (frequency.get(normalized) ?? 0) + 1);
  }

  return Array.from(frequency.entries())
    .sort((a, b) => {
      if (b[1] !== a[1]) {
        return b[1] - a[1];
      }
      return a[0].localeCompare(b[0]);
    })
    .slice(0, limit)
    .map(([word, count]) => ({
      word,
      count,
      percentage: Math.round((count / words.length) * 1000) / 10,
    }));
}

function getLongestWords(words: string[], limit = 3): string[] {
  const unique = new Map<string, string>();
  for (const word of words) {
    const cleaned = word.replace(/[^\p{L}\p{M}]/gu, '');
    if (cleaned.length < 4) continue;
    const key = cleaned.toLowerCase();
    if (!unique.has(key)) {
      unique.set(key, cleaned.toLowerCase());
    }
  }
  return Array.from(unique.values())
    .sort((a, b) => b.length - a.length || a.localeCompare(b))
    .slice(0, limit);
}

export function evaluateCharacterLimit(
  characterCount: number,
  presetId: CharacterLimitPreset['id'],
): CharacterLimitResult {
  const preset =
    CHARACTER_LIMIT_PRESETS.find((item) => item.id === presetId) ??
    CHARACTER_LIMIT_PRESETS[0];
  const remaining = preset.maxCharacters - characterCount;
  const percentage = Math.min(
    100,
    Math.round((characterCount / preset.maxCharacters) * 100),
  );

  return {
    preset,
    current: characterCount,
    max: preset.maxCharacters,
    remaining,
    percentage,
    isExceeded: characterCount > preset.maxCharacters,
  };
}

export function analyzeText(text: string): WordCounterStats {
  const wordsList = extractWords(text);
  const wordCount = wordsList.length;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s+/g, '').length;
  const sentenceSegments = splitSentences(text);
  const sentences = sentenceSegments.length;

  const uniqueWordSet = new Set(
    wordsList
      .map((word) => word.toLowerCase().replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, ''))
      .filter(Boolean),
  );
  const uniqueWords = uniqueWordSet.size;
  const lexicalVariety =
    wordCount > 0 ? Math.round((uniqueWords / wordCount) * 100) : 0;

  const syllables = wordsList.reduce((sum, word) => sum + countWordSyllables(word), 0);

  const sentenceLengths = sentenceSegments
    .map((segment) => extractWords(segment).length)
    .filter((len) => len > 0);
  const averageSentenceLength =
    sentenceLengths.length > 0
      ? Math.round(
          (sentenceLengths.reduce((sum, n) => sum + n, 0) / sentenceLengths.length) * 10,
        ) / 10
      : 0;
  const longestSentenceWords =
    sentenceLengths.length > 0 ? Math.max(...sentenceLengths) : 0;
  const shortestSentenceWords =
    sentenceLengths.length > 0 ? Math.min(...sentenceLengths) : 0;

  const normalizedLines = text.replace(/\r\n/g, '\n');
  const paragraphs = normalizedLines
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter((block) => block.length > 0).length;

  const lines = normalizedLines
    .split('\n')
    .filter((line) => line.trim().length > 0).length;

  const totalWordChars = wordsList.reduce(
    (sum, word) => sum + word.replace(/[^\p{L}\p{M}\p{N}]/gu, '').length,
    0,
  );
  const averageWordLength =
    wordCount > 0 ? Math.round((totalWordChars / wordCount) * 10) / 10 : 0;

  return {
    words: wordCount,
    uniqueWords,
    lexicalVariety,
    characters,
    charactersNoSpaces,
    syllables,
    sentences,
    paragraphs,
    lines,
    readingTimeLabel: formatDuration(wordCount, READING_WPM),
    speakingTimeLabel: formatDuration(wordCount, SPEAKING_WPM),
    skimmingTimeLabel: formatDuration(wordCount, SKIMMING_WPM),
    averageWordLength,
    averageSentenceLength,
    longestSentenceWords,
    shortestSentenceWords,
    longestWords: getLongestWords(wordsList, 3),
    readability: computeReadability(wordCount, sentences, syllables),
    topWords: getTopFrequentWords(wordsList, 5),
    allLimitChecks: CHARACTER_LIMIT_PRESETS.map((preset) =>
      evaluateCharacterLimit(characters, preset.id),
    ),
  };
}

export function buildTextReport(stats: WordCounterStats, originalText: string): string {
  const lines: string[] = [
    'VerdiTools — Word Count & Text Analysis Report',
    '==============================================',
    '',
    'CORE COUNTS',
    `- Words: ${stats.words.toLocaleString()}`,
    `- Unique words: ${stats.uniqueWords.toLocaleString()} (${stats.lexicalVariety}% variety)`,
    `- Characters (with spaces): ${stats.characters.toLocaleString()}`,
    `- Characters (without spaces): ${stats.charactersNoSpaces.toLocaleString()}`,
    `- Syllables (est.): ${stats.syllables.toLocaleString()}`,
    `- Sentences: ${stats.sentences.toLocaleString()}`,
    `- Paragraphs: ${stats.paragraphs.toLocaleString()}`,
    `- Lines: ${stats.lines.toLocaleString()}`,
    '',
    'PACING & STRUCTURE',
    `- Reading time (200 WPM): ${stats.readingTimeLabel}`,
    `- Speaking time (130 WPM): ${stats.speakingTimeLabel}`,
    `- Skimming time (320 WPM): ${stats.skimmingTimeLabel}`,
    `- Average word length: ${stats.averageWordLength} characters`,
    `- Average sentence length: ${stats.averageSentenceLength} words`,
    `- Shortest / longest sentence: ${stats.shortestSentenceWords} / ${stats.longestSentenceWords} words`,
  ];

  if (stats.readability) {
    lines.push(
      `- Readability (Flesch Reading Ease): ${stats.readability.score}/100 (${stats.readability.level} — ${stats.readability.audience})`,
    );
  }

  if (stats.topWords.length > 0) {
    lines.push('', 'TOP REPEATED WORDS');
    stats.topWords.forEach((item) => {
      lines.push(`- ${item.word}: ${item.count} (${item.percentage}%)`);
    });
  }

  lines.push('', 'PLATFORM CHARACTER LIMITS');
  stats.allLimitChecks.forEach((check) => {
    const status = check.isExceeded
      ? `${Math.abs(check.remaining)} over limit`
      : `${check.remaining} remaining`;
    lines.push(
      `- ${check.preset.shortName} (${check.max}): ${check.current}/${check.max} (${status})`,
    );
  });

  lines.push('', 'ORIGINAL TEXT', '-------------', originalText);
  return lines.join('\n');
}

export const SAMPLE_PASSAGE = `Good writing removes friction. When a sentence says exactly what it means, readers stay focused on the idea instead of working to decode the phrasing.

Whether you are drafting a blog post in London, polishing a meta description in Toronto, or tightening an X post in Sydney, knowing your length helps you edit with intention. Dr. Emily Carter often reminds her students that clear prose is built in the revision pass, not the first draft.

Cut filler words, check your rhythm, and read key paragraphs aloud. Small refinements add up quickly.`;