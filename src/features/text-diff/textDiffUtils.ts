export type DiffMode = 'words' | 'lines';

export interface DiffOptions {
  mode: DiffMode;
  ignoreCase: boolean;
  ignoreSpaces: boolean;
}

export interface DiffPart {
  type: 'equal' | 'added' | 'removed';
  value: string;
}

export interface DiffResult {
  parts: DiffPart[];
  additions: number;
  removals: number;
  unchanged: number;
  isIdentical: boolean;
}

export const DEFAULT_DIFF_OPTIONS: DiffOptions = {
  mode: 'words',
  ignoreCase: false,
  ignoreSpaces: false,
};

export const SAMPLE_ORIGINAL_TEXT = `VerdiTools offers simple online tools for everyday tasks.
Every tool runs locally in your browser with no sign-up required.
Copy your result in one click and keep working faster.`;

export const SAMPLE_CHANGED_TEXT = `VerdiTools offers fast, free online tools for everyday work.
Every tool runs privately in your browser with no sign-up required.
Copy or download your result in one click and get more done.`;

function tokenizeWords(text: string): string[] {
  return text.match(/\S+|\s+/g) ?? [];
}

function tokenizeLines(text: string): string[] {
  if (!text) return [];
  return text.replace(/\r\n?/g, '\n').split('\n');
}

function normalizeToken(token: string, options: DiffOptions): string {
  let normalized = token;
  if (options.ignoreSpaces) {
    normalized = normalized.replace(/[ \t]+/g, ' ').trim();
  }
  if (options.ignoreCase) {
    normalized = normalized.toLowerCase();
  }
  return normalized;
}

function computeLcsDiff(
  a: string[],
  b: string[],
  options: DiffOptions,
): DiffPart[] {
  // Turn each token into a number so comparisons are fast
  const ids = new Map<string, number>();
  const toId = (token: string): number => {
    const key = normalizeToken(token, options);
    let id = ids.get(key);
    if (id === undefined) {
      id = ids.size;
      ids.set(key, id);
    }
    return id;
  };
  const x = a.map(toId);
  const y = b.map(toId);
  const parts: DiffPart[] = [];

  // LCS lengths for one half, keeping only two rows in memory
  const lcsRow = (
    aStart: number,
    aEnd: number,
    bStart: number,
    bEnd: number,
    backward: boolean,
  ): Uint32Array => {
    const width = bEnd - bStart;
    let prev = new Uint32Array(width + 1);
    let curr = new Uint32Array(width + 1);
    for (let i = 0; i < aEnd - aStart; i += 1) {
      const left = x[backward ? aEnd - 1 - i : aStart + i];
      for (let j = 1; j <= width; j += 1) {
        const right = y[backward ? bEnd - j : bStart + j - 1];
        curr[j] = left === right ? prev[j - 1] + 1 : Math.max(prev[j], curr[j - 1]);
      }
      [prev, curr] = [curr, prev];
    }
    return prev;
  };

  // Hirschberg's algorithm: exact diff for long texts with low memory
  const walk = (aStart: number, aEnd: number, bStart: number, bEnd: number): void => {
    // Shared beginning
    while (aStart < aEnd && bStart < bEnd && x[aStart] === y[bStart]) {
      parts.push({type: 'equal', value: b[bStart]});
      aStart += 1;
      bStart += 1;
    }
    // Shared ending (added after the middle part)
    let shared = 0;
    while (aStart < aEnd && bStart < bEnd && x[aEnd - 1] === y[bEnd - 1]) {
      aEnd -= 1;
      bEnd -= 1;
      shared += 1;
    }

    if (aStart === aEnd) {
      for (let j = bStart; j < bEnd; j += 1) parts.push({type: 'added', value: b[j]});
    } else if (bStart === bEnd) {
      for (let i = aStart; i < aEnd; i += 1) parts.push({type: 'removed', value: a[i]});
    } else if (aEnd - aStart === 1) {
      let match = bStart;
      while (match < bEnd && y[match] !== x[aStart]) match += 1;
      if (match === bEnd) {
        parts.push({type: 'removed', value: a[aStart]});
        for (let j = bStart; j < bEnd; j += 1) parts.push({type: 'added', value: b[j]});
      } else {
        for (let j = bStart; j < bEnd; j += 1) {
          parts.push({type: j === match ? 'equal' : 'added', value: b[j]});
        }
      }
    } else {
      const mid = (aStart + aEnd) >> 1;
      const head = lcsRow(aStart, mid, bStart, bEnd, false);
      const tail = lcsRow(mid, aEnd, bStart, bEnd, true);
      const width = bEnd - bStart;
      let split = 0;
      for (let j = 1; j <= width; j += 1) {
        if (head[j] + tail[width - j] > head[split] + tail[width - split]) split = j;
      }
      walk(aStart, mid, bStart, bStart + split);
      walk(mid, aEnd, bStart + split, bEnd);
    }

    for (let k = 0; k < shared; k += 1) parts.push({type: 'equal', value: b[bEnd + k]});
  };

  walk(0, a.length, 0, b.length);
  return parts;
}

function mergeAdjacentWordParts(parts: DiffPart[]): DiffPart[] {
  const merged: DiffPart[] = [];
  for (const part of parts) {
    const prev = merged[merged.length - 1];
    if (prev && prev.type === part.type) {
      prev.value += part.value;
    } else {
      merged.push({...part});
    }
  }
  return merged;
}

export function compareTexts(
  original: string,
  changed: string,
  options: DiffOptions,
): DiffResult {
  const tokensA =
    options.mode === 'lines' ? tokenizeLines(original) : tokenizeWords(original);
  const tokensB =
    options.mode === 'lines' ? tokenizeLines(changed) : tokenizeWords(changed);

  const rawParts = computeLcsDiff(tokensA, tokensB, options);

  let additions = 0;
  let removals = 0;
  let unchanged = 0;

  for (const part of rawParts) {
    if (options.mode === 'words' && /^\s+$/.test(part.value)) {
      continue;
    }
    if (part.type === 'added') additions += 1;
    else if (part.type === 'removed') removals += 1;
    else unchanged += 1;
  }

  const parts =
    options.mode === 'words' ? mergeAdjacentWordParts(rawParts) : rawParts;

  return {
    parts,
    additions,
    removals,
    unchanged,
    isIdentical: additions === 0 && removals === 0,
  };
}

export function buildDiffPlainText(result: DiffResult, mode: DiffMode): string {
  if (mode === 'lines') {
    return result.parts
      .map((part) => {
        const prefix =
          part.type === 'added' ? '+ ' : part.type === 'removed' ? '- ' : '  ';
        return `${prefix}${part.value}`;
      })
      .join('\n');
  }

  return result.parts
    .map((part) => {
      if (part.type === 'added') return `[+ ${part.value} +]`;
      if (part.type === 'removed') return `[- ${part.value} -]`;
      return part.value;
    })
    .join('');
}