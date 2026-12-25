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
  const n = a.length;
  const m = b.length;

  // Guard for very large inputs so the browser stays responsive
  if (n * m > 1_600_000) {
    const parts: DiffPart[] = [];
    const maxLen = Math.max(n, m);
    for (let i = 0; i < maxLen; i += 1) {
      const left = a[i];
      const right = b[i];
      if (left !== undefined && right !== undefined) {
        if (normalizeToken(left, options) === normalizeToken(right, options)) {
          parts.push({type: 'equal', value: right});
        } else {
          parts.push({type: 'removed', value: left});
          parts.push({type: 'added', value: right});
        }
      } else if (left !== undefined) {
        parts.push({type: 'removed', value: left});
      } else if (right !== undefined) {
        parts.push({type: 'added', value: right});
      }
    }
    return parts;
  }

  // Trim shared prefix and suffix for speed
  let start = 0;
  while (
    start < n &&
    start < m &&
    normalizeToken(a[start], options) === normalizeToken(b[start], options)
  ) {
    start += 1;
  }

  let endA = n - 1;
  let endB = m - 1;
  while (
    endA >= start &&
    endB >= start &&
    normalizeToken(a[endA], options) === normalizeToken(b[endB], options)
  ) {
    endA -= 1;
    endB -= 1;
  }

  const prefix: DiffPart[] = [];
  for (let i = 0; i < start; i += 1) {
    prefix.push({type: 'equal', value: b[i]});
  }

  const midA = a.slice(start, endA + 1);
  const midB = b.slice(start, endB + 1);
  const rows = midA.length;
  const cols = midB.length;

  const dp: Uint32Array[] = Array.from(
    {length: rows + 1},
    () => new Uint32Array(cols + 1),
  );

  for (let i = rows - 1; i >= 0; i -= 1) {
    const keyA = normalizeToken(midA[i], options);
    for (let j = cols - 1; j >= 0; j -= 1) {
      if (keyA === normalizeToken(midB[j], options)) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const middle: DiffPart[] = [];
  let i = 0;
  let j = 0;
  while (i < rows && j < cols) {
    if (normalizeToken(midA[i], options) === normalizeToken(midB[j], options)) {
      middle.push({type: 'equal', value: midB[j]});
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      middle.push({type: 'removed', value: midA[i]});
      i += 1;
    } else {
      middle.push({type: 'added', value: midB[j]});
      j += 1;
    }
  }
  while (i < rows) {
    middle.push({type: 'removed', value: midA[i]});
    i += 1;
  }
  while (j < cols) {
    middle.push({type: 'added', value: midB[j]});
    j += 1;
  }

  const suffix: DiffPart[] = [];
  for (let k = endB + 1; k < m; k += 1) {
    suffix.push({type: 'equal', value: b[k]});
  }

  return [...prefix, ...middle, ...suffix];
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