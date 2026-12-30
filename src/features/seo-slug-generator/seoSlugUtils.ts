export type SlugSeparator = '-' | '_';

export interface SlugOptions {
  separator: SlugSeparator;
  removeStopWords: boolean;
  lowercase: boolean;
  maxWords: number; // 0 means no limit
}

export interface SlugItemResult {
  source: string;
  slug: string;
  wordCount: number;
  charCount: number;
}

export const DEFAULT_SLUG_OPTIONS: SlugOptions = {
  separator: '-',
  removeStopWords: true,
  lowercase: true,
  maxWords: 0,
};

export const SAMPLE_SLUG_TITLES = [
  'How to Write Clean Meta Tags for Better CTR in 2026',
  'The Best Free Word Counter & Readability Tools',
  'Guest Posting Outreach Checklist for SEO Agencies',
];

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'for', 'from',
  'in', 'into', 'is', 'it', 'of', 'on', 'or', 'that', 'the', 'their',
  'this', 'to', 'with', 'your',
]);

export function generateSeoSlug(
  input: string,
  options: SlugOptions = DEFAULT_SLUG_OPTIONS,
): string {
  const sep = options.separator;
  const escapedSep = sep === '-' ? '-' : '_';

  // Normalize accented Latin characters (e.g. café -> cafe)
  let normalized = input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC');

  if (options.lowercase) {
    normalized = normalized.toLowerCase();
  }

  // Replace common symbols with spaces so words stay separated
  normalized = normalized
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^\p{L}\p{M}\p{N}\s_-]+/gu, ' ')
    .replace(/[-_]+/g, ' ')
    .trim();

  let tokens = normalized.split(/\s+/).filter(Boolean);

  if (options.removeStopWords && tokens.length > 1) {
    const filtered = tokens.filter((t) => !STOP_WORDS.has(t.toLowerCase()));
    if (filtered.length > 0) {
      tokens = filtered;
    }
  }

  if (options.maxWords > 0 && tokens.length > options.maxWords) {
    tokens = tokens.slice(0, options.maxWords);
  }

  return tokens
    .join(sep)
    .replace(new RegExp(`${escapedSep}{2,}`, 'g'), sep)
    .replace(new RegExp(`^${escapedSep}+|${escapedSep}+$`, 'g'), '');
}

export function generateBulkSlugs(
  rawLines: string,
  options: SlugOptions,
): SlugItemResult[] {
  return rawLines
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((source) => {
      const slug = generateSeoSlug(source, options);
      const wordCount = slug ? slug.split(options.separator).length : 0;
      return {
        source,
        slug,
        wordCount,
        charCount: slug.length,
      };
    });
}