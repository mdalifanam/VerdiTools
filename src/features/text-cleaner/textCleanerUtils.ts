export interface TextCleanerOptions {
  removeExtraSpaces: boolean;
  removeBlankLines: boolean;
  removeLineBreaks: boolean;
  removeDuplicateLines: boolean;
  removeHtmlTags: boolean;
  fixSmartQuotes: boolean;
}

export interface TextCleanResult {
  output: string;
  originalWords: number;
  cleanedWords: number;
  originalChars: number;
  cleanedChars: number;
  charsRemoved: number;
}

export const DEFAULT_CLEANER_OPTIONS: TextCleanerOptions = {
  removeExtraSpaces: true,
  removeBlankLines: true,
  removeLineBreaks: false,
  removeDuplicateLines: false,
  removeHtmlTags: false,
  fixSmartQuotes: false,
};

export const SAMPLE_MESSY_TEXT = `   <p>Welcome   to   VerdiTools   —   your   “simple”   workspace.</p>


   Here is   some   messy text   copied   from a PDF   or   web page.   


   Apple
   banana
   apple
   Cherry   `;

function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function stripHtml(text: string): string {
  return text
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&amp;/gi, '&');
}

function normalizeQuotes(text: string): string {
  return text
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ');
}

export function cleanText(
  input: string,
  options: TextCleanerOptions,
): TextCleanResult {
  const normalized = input.replace(/\r\n?/g, '\n');
  let result = normalized;

  if (options.removeHtmlTags) {
    result = stripHtml(result);
  }

  if (options.fixSmartQuotes) {
    result = normalizeQuotes(result);
  }

  if (options.removeExtraSpaces) {
    result = result
      .split('\n')
      .map((line) => line.trim().replace(/[ \t]{2,}/g, ' '))
      .join('\n');
  }

  if (options.removeBlankLines) {
    result = result
      .split('\n')
      .filter((line) => line.trim().length > 0)
      .join('\n');
  }

  if (options.removeDuplicateLines) {
    const seen = new Set<string>();
    const uniqueLines: string[] = [];
    for (const line of result.split('\n')) {
      if (line.trim() === '') {
        uniqueLines.push(line);
        continue;
      }
      const key = line.trim().toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        uniqueLines.push(line);
      }
    }
    result = uniqueLines.join('\n');
  }

  if (options.removeLineBreaks) {
    result = result
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .join(' ')
      .replace(/[ \t]{2,}/g, ' ');
  }

  if (options.removeExtraSpaces) {
    result = result.trim();
  }

  return {
    output: result,
    originalWords: countWords(normalized),
    cleanedWords: countWords(result),
    originalChars: normalized.length,
    cleanedChars: result.length,
    charsRemoved: Math.max(0, normalized.length - result.length),
  };
}