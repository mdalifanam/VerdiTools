export type JsActionMode = 'format-2' | 'format-4' | 'minify';

export interface JsProcessResult {
  output: string;
  lines: number;
  originalBytes: number;
  outputBytes: number;
  savedPercent: number;
}

export const SAMPLE_JS_TEXT = `// Greet a user and format a simple message
function greetUser(name,role){const cleanName=(name||"Guest").trim();if(!cleanName){return "Hello there!";}return \`Hello, \${cleanName}! Welcome to VerdiTools (\${role||"member"}).\`;}`;

function isWordChar(ch: string | undefined): boolean {
  return Boolean(ch && /[A-Za-z0-9_$]/.test(ch));
}

export function minifyJs(input: string): string {
  const src = input.replace(/\r\n?/g, '\n');
  let out = '';
  let inString: string | null = null;
  let escaped = false;
  let inLineComment = false;
  let inBlockComment = false;
  let pendingSpace = false;

  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    const next = src[i + 1];

    if (inLineComment) {
      if (ch === '\n') {
        inLineComment = false;
        pendingSpace = true;
      }
      continue;
    }

    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        pendingSpace = true;
        i += 1;
      }
      continue;
    }

    if (inString) {
      out += ch;
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === inString) {
        inString = null;
      }
      continue;
    }

    if (ch === '/' && next === '/') {
      inLineComment = true;
      i += 1;
      continue;
    }

    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i += 1;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === '`') {
      if (pendingSpace) {
        const prev = out[out.length - 1];
        if (isWordChar(prev)) out += ' ';
        pendingSpace = false;
      }
      inString = ch;
      out += ch;
      continue;
    }

    if (ch === ' ' || ch === '\t' || ch === '\n') {
      pendingSpace = true;
      continue;
    }

    if (pendingSpace && out.length > 0) {
      const prev = out[out.length - 1];
      const needsSpace =
        (isWordChar(prev) && isWordChar(ch)) ||
        (prev === '+' && ch === '+') ||
        (prev === '-' && ch === '-');
      if (needsSpace) {
        out += ' ';
      }
    }
    pendingSpace = false;
    out += ch;
  }

  return out.trim();
}

export function formatJs(input: string, spaces: 2 | 4 = 2): string {
  const step = ' '.repeat(spaces);
  const src = input.replace(/\r\n?/g, '\n').trim();
  if (!src) return '';

  let out = '';
  let indent = 0;
  let inString: string | null = null;
  let escaped = false;
  let inLineComment = false;
  let inBlockComment = false;
  let parenDepth = 0;

  const newlineIndent = () => `\n${step.repeat(indent)}`;

  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    const next = src[i + 1];

    if (inLineComment) {
      if (ch === '\n') {
        inLineComment = false;
        out = out.trimEnd() + newlineIndent();
      } else {
        out += ch;
      }
      continue;
    }

    if (inBlockComment) {
      out += ch;
      if (ch === '*' && next === '/') {
        out += '/';
        i += 1;
        inBlockComment = false;
        out += newlineIndent();
      }
      continue;
    }

    if (inString) {
      out += ch;
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === inString) {
        inString = null;
      }
      continue;
    }

    if (ch === '/' && next === '/') {
      inLineComment = true;
      if (out.length > 0 && !out.endsWith('\n') && !out.endsWith(' ')) {
        out += ' ';
      }
      out += '//';
      i += 1;
      continue;
    }

    if (ch === '/' && next === '*') {
      inBlockComment = true;
      if (out.length > 0 && !out.endsWith('\n') && !out.endsWith(' ')) {
        out += newlineIndent();
      }
      out += '/*';
      i += 1;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === '`') {
      inString = ch;
      out += ch;
      continue;
    }

    if (ch === '(') parenDepth += 1;
    if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);

    if (ch === '{') {
      out = out.trimEnd();
      if (out.length > 0 && !out.endsWith('(') && !out.endsWith('[')) {
        out += ' ';
      }
      indent += 1;
      out += `{${newlineIndent()}`;
    } else if (ch === '}') {
      indent = Math.max(0, indent - 1);
      out = `${out.trimEnd()}${newlineIndent()}}`;
      let lookAhead = i + 1;
      while (lookAhead < src.length && (src[lookAhead] === ' ' || src[lookAhead] === '\t')) {
        lookAhead += 1;
      }
      const nextNonSpace = src[lookAhead];
      if (
        nextNonSpace &&
        nextNonSpace !== ';' &&
        nextNonSpace !== ',' &&
        nextNonSpace !== ')' &&
        nextNonSpace !== ']' &&
        nextNonSpace !== '\n' &&
        !src.slice(lookAhead).startsWith('else') &&
        !src.slice(lookAhead).startsWith('catch') &&
        !src.slice(lookAhead).startsWith('finally')
      ) {
        out += newlineIndent();
      } else if (
        src.slice(lookAhead).startsWith('else') ||
        src.slice(lookAhead).startsWith('catch') ||
        src.slice(lookAhead).startsWith('finally')
      ) {
        out += ' ';
      }
    } else if (ch === ';' && parenDepth === 0) {
      out = `${out.trimEnd()};${newlineIndent()}`;
    } else if (ch === ',') {
      out = `${out.trimEnd()}, `;
    } else if (ch === '\n') {
      if (!out.endsWith('\n') && !out.endsWith(step)) {
        out = `${out.trimEnd()}${newlineIndent()}`;
      }
    } else if (ch === ' ' || ch === '\t') {
      if (out.length > 0 && !out.endsWith(' ') && !out.endsWith('\n')) {
        out += ' ';
      }
    } else {
      out += ch;
    }
  }

  return out
    .split('\n')
    .map((line) => line.trimEnd())
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n')
    .trim();
}

export function processJs(
  input: string,
  mode: JsActionMode,
): JsProcessResult {
  const output =
    mode === 'minify'
      ? minifyJs(input)
      : formatJs(input, mode === 'format-4' ? 4 : 2);

  const encoder = new TextEncoder();
  const originalBytes = encoder.encode(input).length;
  const outputBytes = encoder.encode(output).length;
  const savedPercent =
    originalBytes > 0 && outputBytes < originalBytes
      ? Math.round(((originalBytes - outputBytes) / originalBytes) * 100)
      : 0;

  return {
    output,
    lines: output ? output.split('\n').length : 0,
    originalBytes,
    outputBytes,
    savedPercent,
  };
}