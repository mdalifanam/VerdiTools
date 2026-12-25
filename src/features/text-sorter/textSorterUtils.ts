export type SortMode =
  | 'az'
  | 'za'
  | 'shortest'
  | 'longest'
  | 'reverse'
  | 'shuffle';

export interface TextSorterOptions {
  sortMode: SortMode;
  removeDuplicates: boolean;
  ignoreBlankLines: boolean;
  ignoreCase: boolean;
}

export interface TextSortResult {
  output: string;
  originalLines: number;
  finalLines: number;
  duplicatesRemoved: number;
  blankLinesRemoved: number;
}

export const DEFAULT_SORTER_OPTIONS: TextSorterOptions = {
  sortMode: 'az',
  removeDuplicates: true,
  ignoreBlankLines: true,
  ignoreCase: true,
};

export const SAMPLE_LIST_TEXT = `Banana
apple
Cherry
banana
Date
Elderberry
cherry

Fig
Apple
Grape`;

function shuffleLines(items: string[]): string[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function sortAndDedupeText(
  input: string,
  options: TextSorterOptions,
): TextSortResult {
  const normalized = input.replace(/\r\n?/g, '\n');
  const rawLines = normalized.split('\n').map((line) => line.trim());
  const originalLines = rawLines.length;

  let lines = rawLines;
  let blankLinesRemoved = 0;

  if (options.ignoreBlankLines) {
    const nonEmpty = lines.filter((line) => line.length > 0);
    blankLinesRemoved = lines.length - nonEmpty.length;
    lines = nonEmpty;
  }

  let duplicatesRemoved = 0;
  if (options.removeDuplicates) {
    const seen = new Set<string>();
    const unique: string[] = [];

    for (const line of lines) {
      if (line === '') {
        unique.push(line);
        continue;
      }
      const key = options.ignoreCase ? line.toLowerCase() : line;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(line);
      } else {
        duplicatesRemoved += 1;
      }
    }
    lines = unique;
  }

  const sensitivity = options.ignoreCase ? 'base' : 'variant';

  switch (options.sortMode) {
    case 'az':
      lines = [...lines].sort((a, b) =>
        a.localeCompare(b, undefined, {numeric: true, sensitivity}),
      );
      break;
    case 'za':
      lines = [...lines].sort((a, b) =>
        b.localeCompare(a, undefined, {numeric: true, sensitivity}),
      );
      break;
    case 'shortest':
      lines = [...lines].sort(
        (a, b) =>
          a.length - b.length ||
          a.localeCompare(b, undefined, {numeric: true, sensitivity}),
      );
      break;
    case 'longest':
      lines = [...lines].sort(
        (a, b) =>
          b.length - a.length ||
          a.localeCompare(b, undefined, {numeric: true, sensitivity}),
      );
      break;
    case 'reverse':
      lines = [...lines].reverse();
      break;
    case 'shuffle':
      lines = shuffleLines(lines);
      break;
  }

  return {
    output: lines.join('\n'),
    originalLines,
    finalLines: lines.length,
    duplicatesRemoved,
    blankLinesRemoved,
  };
}