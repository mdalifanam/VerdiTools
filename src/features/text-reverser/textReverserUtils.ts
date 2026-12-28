export type ReverseMode = 'characters' | 'words' | 'each-word' | 'lines';

export interface ReverseResult {
  output: string;
  mode: ReverseMode;
  characters: number;
  words: number;
  lines: number;
  isPalindrome: boolean;
}

export const SAMPLE_REVERSE_TEXT = `Simple tools make everyday work faster.
Type or paste any text to reverse it instantly.`;

function reverseString(value: string): string {
  const segmenter = new Intl.Segmenter(undefined, {granularity: 'grapheme'});
  return Array.from(segmenter.segment(value), (part) => part.segment)
    .reverse()
    .join('');
}

function reverseWordOrder(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => {
      const tokens = line.match(/\S+|\s+/g);
      if (!tokens) return line;
      const words = tokens.filter((t) => !/^\s+$/.test(t)).reverse();
      let wordIndex = 0;
      return tokens
        .map((t) => (/^\s+$/.test(t) ? t : words[wordIndex++]))
        .join('');
    })
    .join('\n');
}

function reverseEachWord(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => {
      const tokens = line.match(/\S+|\s+/g);
      if (!tokens) return line;
      return tokens
        .map((t) => (/^\s+$/.test(t) ? t : reverseString(t)))
        .join('');
    })
    .join('\n');
}

function reverseLines(text: string): string {
  return text.replace(/\r\n?/g, '\n').split('\n').reverse().join('\n');
}

function checkPalindrome(text: string): boolean {
  const cleaned = Array.from(text.toLowerCase()).filter((ch) =>
    /[\p{L}\p{N}]/u.test(ch),
  );
  if (cleaned.length < 2) return false;
  return cleaned.join('') === [...cleaned].reverse().join('');
}

export function reverseText(input: string, mode: ReverseMode): ReverseResult {
  const normalized = input.replace(/\r\n?/g, '\n');
  let output = normalized;

  switch (mode) {
    case 'characters':
      output = reverseString(normalized);
      break;
    case 'words':
      output = reverseWordOrder(normalized);
      break;
    case 'each-word':
      output = reverseEachWord(normalized);
      break;
    case 'lines':
      output = reverseLines(normalized);
      break;
  }

  const trimmed = output.trim();
  return {
    output,
    mode,
    characters: Array.from(output).length,
    words: trimmed ? trimmed.split(/\s+/).length : 0,
    lines: output ? output.split('\n').length : 0,
    isPalindrome: checkPalindrome(normalized),
  };
}