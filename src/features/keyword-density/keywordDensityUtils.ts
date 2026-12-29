export type NgramSize = 1 | 2 | 3;

export interface KeywordEntry {
  phrase: string;
  count: number;
  density: number;
}

export interface TargetKeywordSummary {
  keyword: string;
  count: number;
  density: number;
  status: 'none' | 'low' | 'natural' | 'high';
  label: string;
}

export interface KeywordDensityResult {
  totalWords: number;
  uniqueWords: number;
  oneWord: KeywordEntry[];
  twoWord: KeywordEntry[];
  threeWord: KeywordEntry[];
  targetSummary: TargetKeywordSummary | null;
}

export const SAMPLE_SEO_TEXT = `A keyword density checker helps writers and SEO specialists see how often specific words and phrases appear in an article. Natural keyword density keeps your writing readable for people while still giving search engines clear topic signals.

Instead of repeating a target keyword unnaturally, focus on covering the topic thoroughly with related terms and helpful examples. Aim for natural keyword usage—usually around 0.5% to 2.5% for a primary phrase—so your content reads smoothly and avoids keyword stuffing.`;

const STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and',
  'any', 'are', 'as', 'at', 'be', 'because', 'been', 'before', 'being', 'below',
  'between', 'both', 'but', 'by', 'can', 'could', 'did', 'do', 'does', 'doing',
  'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had', 'has', 'have',
  'having', 'he', 'her', 'here', 'hers', 'herself', 'him', 'himself', 'his', 'how',
  'i', 'if', 'in', 'into', 'is', 'it', 'its', 'itself', 'just', 'me', 'more', 'most',
  'my', 'myself', 'no', 'nor', 'not', 'now', 'of', 'off', 'on', 'once', 'only', 'or',
  'other', 'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same', 'she', 'should',
  'so', 'some', 'such', 'than', 'that', 'the', 'their', 'theirs', 'them', 'themselves',
  'then', 'there', 'these', 'they', 'this', 'those', 'through', 'to', 'too', 'under',
  'until', 'up', 'very', 'was', 'we', 'were', 'what', 'when', 'where', 'which', 'while',
  'who', 'whom', 'why', 'will', 'with', 'would', 'you', 'your', 'yours', 'yourself',
]);

function tokenize(text: string): string[] {
  const matches = text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+(?:['’\u200C\u200D-][\p{L}\p{M}\p{N}]+)*/gu);
  return matches ?? [];
}

function buildNgrams(
  words: string[],
  n: NgramSize,
  ignoreStopWords: boolean,
  totalWords: number,
  limit = 20,
): KeywordEntry[] {
  if (words.length < n || totalWords === 0) return [];

  const counts = new Map<string, number>();

  for (let i = 0; i <= words.length - n; i += 1) {
    const slice = words.slice(i, i + n);

    if (n === 1) {
      const w = slice[0];
      if (w.length < 2) continue;
      if (ignoreStopWords && STOP_WORDS.has(w)) continue;
    } else if (ignoreStopWords) {
      // Skip phrases that start or end with a stop word, or are all stop words
      if (STOP_WORDS.has(slice[0]) || STOP_WORDS.has(slice[slice.length - 1])) {
        continue;
      }
    }

    const phrase = slice.join(' ');
    counts.set(phrase, (counts.get(phrase) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([phrase, count]) => ({
      phrase,
      count,
      density: Number(((count * n * 100) / totalWords).toFixed(2)),
    }))
    .sort((a, b) => b.count - a.count || a.phrase.localeCompare(b.phrase))
    .slice(0, limit);
}

function evaluateTargetKeyword(
  words: string[],
  targetRaw: string,
): TargetKeywordSummary | null {
  const targetTokens = tokenize(targetRaw);
  if (targetTokens.length === 0 || words.length === 0) {
    return null;
  }

  const n = targetTokens.length;
  let count = 0;

  for (let i = 0; i <= words.length - n; i += 1) {
    let matched = true;
    for (let j = 0; j < n; j += 1) {
      if (words[i + j] !== targetTokens[j]) {
        matched = false;
        break;
      }
    }
    if (matched) count += 1;
  }

  const density = Number(((count * n * 100) / words.length).toFixed(2));
  let status: TargetKeywordSummary['status'] = 'natural';
  let label = 'Natural density';

  if (count === 0) {
    status = 'none';
    label = 'Not found in text';
  } else if (density < 0.5) {
    status = 'low';
    label = 'Low density';
  } else if (density > 3) {
    status = 'high';
    label = 'High — watch for over-use';
  }

  return {
    keyword: targetRaw.trim(),
    count,
    density,
    status,
    label,
  };
}

export function analyzeKeywordDensity(
  text: string,
  targetKeyword: string,
  ignoreStopWords: boolean,
): KeywordDensityResult {
  const words = tokenize(text);
  const totalWords = words.length;
  const uniqueWords = new Set(words).size;

  return {
    totalWords,
    uniqueWords,
    oneWord: buildNgrams(words, 1, ignoreStopWords, totalWords),
    twoWord: buildNgrams(words, 2, ignoreStopWords, totalWords),
    threeWord: buildNgrams(words, 3, ignoreStopWords, totalWords),
    targetSummary: evaluateTargetKeyword(words, targetKeyword),
  };
}

export function buildDensityCsv(entries: KeywordEntry[]): string {
  const rows = [
    'Keyword,Count,Density (%)',
    ...entries.map((item) => `"${item.phrase.replace(/"/g, '""')}",${item.count},${item.density.toFixed(2)}%`),
  ];
  return rows.join('\n');
}