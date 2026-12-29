export type HtmlActionMode = 'format-2' | 'format-4' | 'minify' | 'encode' | 'decode';

export interface HtmlProcessResult {
  output: string;
  lines: number;
  sizeBytes: number;
}

export const SAMPLE_HTML_TEXT = `<section class="card"><h2>VerdiTools</h2><p>Simple tools for <strong>clean &amp; fast</strong> work.</p><a href="https://tools.shavesmartly.com">Explore Tools</a></section>`;

const VOID_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

export function formatHtml(input: string, spaces: 2 | 4 = 2): string {
  const step = ' '.repeat(spaces);
  const {html, restore} = protectRaw(input);
  const compact = html.replace(/>\s+</g, '><').trim();
  const tokens = compact.match(/<!--[\s\S]*?-->|<\/?(?:"[^"]*"|'[^']*'|[^'">])+>|<|[^<]+/g) ?? [];
  const lines: string[] = [];
  let indent = 0;

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i].trim();
    if (!token) continue;

    // Keep short inline <tag>text</tag> on one line
    const next = tokens[i + 1]?.trim();
    const afterNext = tokens[i + 2]?.trim();
    if (
      token.startsWith('<') &&
      !token.startsWith('</') &&
      !token.startsWith('<!') &&
      !token.endsWith('/>') &&
      next &&
      !next.startsWith('<') &&
      next.length <= 80 &&
      afterNext?.startsWith('</')
    ) {
      const openTag = token.match(/^<([a-zA-Z0-9-]+)/)?.[1]?.toLowerCase();
      const closeTag = afterNext.match(/^<\/([a-zA-Z0-9-]+)/)?.[1]?.toLowerCase();
      if (openTag && openTag === closeTag && !VOID_TAGS.has(openTag)) {
        lines.push(`${step.repeat(indent)}${token}${next}${afterNext}`);
        i += 2;
        continue;
      }
    }

    if (token.startsWith('</')) {
      indent = Math.max(0, indent - 1);
      lines.push(`${step.repeat(indent)}${token}`);
    } else if (
      token.startsWith('<!') ||
      token.startsWith('<?') ||
      token.endsWith('/>')
    ) {
      lines.push(`${step.repeat(indent)}${token}`);
    } else if (token.startsWith('<')) {
      const tagName = token.match(/^<([a-zA-Z0-9-]+)/)?.[1]?.toLowerCase() ?? '';
      lines.push(`${step.repeat(indent)}${token}`);
      if (tagName && !VOID_TAGS.has(tagName)) {
        indent += 1;
      }
    } else {
      lines.push(`${step.repeat(indent)}${token}`);
    }
  }

  return restore(lines.join('\n'));
}

// Keep the content of these elements exactly as written
function protectRaw(input: string) {
  const blocks: string[] = [];
  const html = input.replace(
    /<(pre|textarea|script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,
    (block) => `<!vt${blocks.push(block) - 1}>`,
  );
  const restore = (value: string) => value.replace(/<!vt(\d+)>/g, (_, n) => blocks[Number(n)]);
  return {html, restore};
}

export function minifyHtml(input: string): string {
  const {html, restore} = protectRaw(input);
  return restore(html.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').trim());
}

export function encodeHtmlEntities(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function decodeHtmlEntities(input: string): string {
  const named: Record<string, string> = {quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ', amp: '&'};
  return input.replace(/&(#x[0-9a-f]+|#\d+|quot|apos|lt|gt|nbsp|amp);/gi, (match, code: string) => {
    if (code[0] !== '#') return named[code.toLowerCase()];
    const value = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return value <= 0x10ffff ? String.fromCodePoint(value) : match;
  });
}

export function processHtml(
  input: string,
  mode: HtmlActionMode,
): HtmlProcessResult {
  let output = '';

  switch (mode) {
    case 'format-2':
      output = formatHtml(input, 2);
      break;
    case 'format-4':
      output = formatHtml(input, 4);
      break;
    case 'minify':
      output = minifyHtml(input);
      break;
    case 'encode':
      output = encodeHtmlEntities(input);
      break;
    case 'decode':
      output = decodeHtmlEntities(input);
      break;
  }

  return {
    output,
    lines: output ? output.split('\n').length : 0,
    sizeBytes: new TextEncoder().encode(output).length,
  };
}