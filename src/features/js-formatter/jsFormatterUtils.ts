import {parse, type Token} from 'acorn';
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

export function minifyJs(input: string): string {
  const src = input.replace(/\r\n?/g, '\n');
  const tokens: Token[] = [];

  const read = (sourceType: 'module' | 'script') => {
    tokens.length = 0;
    parse(src, {
      ecmaVersion: 'latest',
      sourceType,
      allowHashBang: true,
      onToken: (token) => tokens.push(token),
    });
  };

  try {
    try {
      read('script');
    } catch {
      read('module');
    }
  } catch (error) {
    return `// Could not minify: ${(error as Error).message}\n${input}`;
  }

  const wordChar = /[\p{L}\p{N}\p{M}_$#\\\u200C\u200D]/u;
  let out = src.startsWith('#!') ? `${src.split('\n')[0]}\n` : '';
  let previousEnd = -1;

  for (const token of tokens) {
    if (token.start === token.end) continue;
    const text = src.slice(token.start, token.end);

    if (previousEnd >= 0 && token.start > previousEnd) {
      const gap = src.slice(previousEnd, token.start);
      const last = out[out.length - 1];
      const first = text[0];
      if (/[\n\u2028\u2029]/.test(gap)) {
        // Keep line breaks, so code without semicolons still works
        out += '\n';
      } else if (
        (wordChar.test(last) && wordChar.test(first)) ||
        (last === '/' && (wordChar.test(first) || first === '/' || first === '*')) ||
        (last === '+' && first === '+') ||
        (last === '-' && first === '-') ||
        (last === '<' && first === '!') ||
        (/\d/.test(last) && first === '.')
      ) {
        out += ' ';
      }
    }

    out += text;
    previousEnd = token.end;
  }

  return out;
}

// Set strings, templates and regex aside so the formatter cannot change them
function protectLiterals(input: string) {
  const spans: [number, number][] = [];
  const stack: string[] = [];
  let templateStart = 0;
  try {
    parse(input, {
      ecmaVersion: 'latest',
      sourceType: 'module',
      onToken: (token) => {
        const label = token.type.label;
        const inTemplate = stack.includes('`');
        if (label === '`') {
          if (stack[stack.length - 1] === '`') {
            stack.pop();
            if (!stack.includes('`')) spans.push([templateStart, token.end]);
          } else {
            if (!inTemplate) templateStart = token.start;
            stack.push('`');
          }
        } else if (label === '{' || label === '${') stack.push('{');
        else if (label === '}') stack.pop();
        else if (!inTemplate && (label === 'regexp' || label === 'string')) spans.push([token.start, token.end]);
      },
    });
  } catch {
    return {code: input, restore: (value: string) => value};
  }
  const saved: string[] = [];
  let code = '';
  let last = 0;
  for (const [start, end] of spans) {
    code += `${input.slice(last, start)}__vt${saved.push(input.slice(start, end)) - 1}__`;
    last = end;
  }
  code += input.slice(last);
  return {code, restore: (value: string) => value.replace(/__vt(\d+)__/g, (_, n) => saved[Number(n)])};
}

export function formatJs(input: string, spaces: 2 | 4 = 2): string {
  const step = ' '.repeat(spaces);
  const {code: src, restore} = protectLiterals(input.replace(/\r\n?/g, '\n').trim());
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

  const formatted = out
    .split('\n')
    .map((line) => line.trimEnd())
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n')
    .trim();
  return restore(formatted);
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