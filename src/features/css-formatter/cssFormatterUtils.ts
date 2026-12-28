export type CssActionMode = 'format-2' | 'format-4' | 'minify';

export interface CssProcessResult {
  output: string;
  lines: number;
  originalBytes: number;
  outputBytes: number;
  savedPercent: number;
}

export const SAMPLE_CSS_TEXT = `/* Primary card styling */
.card{display:flex;flex-direction:column;gap:16px;padding:24px;border:1px solid #e5e7eb;border-radius:16px;background:#ffffff;transition:all 200ms ease;}.card:hover{border-color:#14532d;transform:translateY(-2px);}@media (max-width:640px){.card{padding:16px;gap:12px;}}`;

export function minifyCss(input: string): string {
  let out = '';
  let inString: string | null = null;
  let escaped = false;
  let inComment = false;

  const src = input.replace(/\r\n?/g, '\n');

  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    const next = src[i + 1];

    if (inComment) {
      if (ch === '*' && next === '/') {
        inComment = false;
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

    if (ch === '/' && next === '*') {
      inComment = true;
      i += 1;
      continue;
    }

    if (ch === '"' || ch === "'") {
      inString = ch;
      out += ch;
      continue;
    }

    if (ch === '\n' || ch === '\t' || ch === ' ') {
      if (out.length > 0 && !out.endsWith(' ')) {
        out += ' ';
      }
      continue;
    }

    out += ch;
  }

  return out
    .replace(/\s*([{};,>~])\s*/g, '$1')
    .replace(/:\s+/g, ':')
    .replace(/;}/g, '}')
    .replace(/\s+!important/g, '!important')
    .trim();
}

export function formatCss(input: string, spaces: 2 | 4 = 2): string {
  const step = ' '.repeat(spaces);
  const src = input.replace(/\r\n?/g, '\n').trim();
  if (!src) return '';

  const lines: string[] = [];
  let buffer = '';
  let indent = 0;
  let inString: string | null = null;
  let escaped = false;
  let inComment = false;
  let parenDepth = 0;

  const flushBuffer = (extraSuffix = '') => {
    const text = buffer.replace(/\s+/g, ' ').trim();
    buffer = '';
    if (!text && !extraSuffix) return;
    lines.push(`${step.repeat(indent)}${text}${extraSuffix}`);
  };

  const formatDeclaration = (raw: string): string => {
    const cleaned = raw.replace(/\s+/g, ' ').trim();
    const colonIdx = cleaned.indexOf(':');
    if (colonIdx === -1) return cleaned;
    const prop = cleaned.slice(0, colonIdx).trim();
    const val = cleaned.slice(colonIdx + 1).trim();
    return `${prop}: ${val}`;
  };

  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    const next = src[i + 1];

    if (inComment) {
      buffer += ch;
      if (ch === '*' && next === '/') {
        buffer += '/';
        i += 1;
        inComment = false;
        flushBuffer();
      }
      continue;
    }

    if (inString) {
      buffer += ch;
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === inString) {
        inString = null;
      }
      continue;
    }

    if (ch === '/' && next === '*') {
      if (buffer.trim()) {
        flushBuffer();
      }
      buffer = '/*';
      inComment = true;
      i += 1;
      continue;
    }

    if (ch === '"' || ch === "'") {
      inString = ch;
      buffer += ch;
      continue;
    }

    if (ch === '(') parenDepth += 1;
    if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);

    if (ch === '{') {
      const selector = buffer
        .replace(/\s+/g, ' ')
        .replace(/\s*,\s*/g, ', ')
        .trim();
      buffer = '';
      lines.push(`${step.repeat(indent)}${selector} {`);
      indent += 1;
    } else if (ch === '}') {
      if (buffer.trim()) {
        lines.push(`${step.repeat(indent)}${formatDeclaration(buffer)}`);
        buffer = '';
      }
      indent = Math.max(0, indent - 1);
      lines.push(`${step.repeat(indent)}}`);
      if (indent === 0) {
        lines.push('');
      }
    } else if (ch === ';' && parenDepth === 0) {
      if (buffer.trim()) {
        const lineText =
          indent > 0 && !buffer.trim().startsWith('@')
            ? formatDeclaration(buffer)
            : buffer.replace(/\s+/g, ' ').trim();
        lines.push(`${step.repeat(indent)}${lineText};`);
        buffer = '';
      }
    } else {
      buffer += ch;
    }
  }

  if (buffer.trim()) {
    flushBuffer();
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function processCss(
  input: string,
  mode: CssActionMode,
): CssProcessResult {
  const output =
    mode === 'minify'
      ? minifyCss(input)
      : formatCss(input, mode === 'format-4' ? 4 : 2);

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