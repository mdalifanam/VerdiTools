export type XmlActionMode = 'format-2' | 'format-4' | 'minify';

export interface XmlProcessResult {
  valid: boolean;
  output: string;
  error?: string;
  lines: number;
  originalBytes: number;
  outputBytes: number;
  savedPercent: number;
}

export const SAMPLE_XML_TEXT = `<?xml version="1.0" encoding="UTF-8"?><catalog><tool id="1"><name>VerdiTools</name><category>Developer Tools</category><free>true</free></tool><tool id="2"><name>XML Formatter</name><category>Developer Tools</category><free>true</free></tool></catalog>`;

function validateXmlSyntax(xml: string): string | null {
  if (typeof DOMParser === 'undefined') {
    return null;
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, 'application/xml');
  const errorNode = doc.querySelector('parsererror');
  if (!errorNode) {
    return null;
  }
  const rawMessage = errorNode.textContent?.replace(/\s+/g, ' ').trim();
  return rawMessage || 'Invalid XML syntax. Check for unclosed or mismatched tags.';
}

// CDATA content must stay exactly as written
function protectCdata(input: string) {
  const blocks: string[] = [];
  const xml = input.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, (block) => `<!vt${blocks.push(block) - 1}>`);
  const restore = (value: string) => value.replace(/<!vt(\d+)>/g, (_, n) => blocks[Number(n)]);
  return {xml, restore};
}

export function minifyXml(input: string): string {
  const {xml, restore} = protectCdata(input);
  return restore(xml.replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').trim());
}

export function formatXml(input: string, spaces: 2 | 4 = 2): string {
  const step = ' '.repeat(spaces);
  const {xml, restore} = protectCdata(input.replace(/\r\n?/g, '\n'));
  const compact = xml.replace(/>\s+</g, '><').trim();
  const tokens =
    compact.match(
      /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?[\s\S]*?\?>|<![\s\S]*?>|<\/?(?:"[^"]*"|'[^']*'|[^'">])+>|[^<]+/g,
    ) ?? [];

  const lines: string[] = [];
  let indent = 0;

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i].trim();
    if (!token) continue;

    // Keep short <tag>text</tag> pairs on a single line
    const next = tokens[i + 1]?.trim();
    const afterNext = tokens[i + 2]?.trim();
    if (
      token.startsWith('<') &&
      !token.startsWith('</') &&
      !token.startsWith('<?') &&
      !token.startsWith('<!') &&
      !token.endsWith('/>') &&
      next &&
      !next.startsWith('<') &&
      next.length <= 80 &&
      afterNext?.startsWith('</')
    ) {
      const openName = token.match(/^<([^\s/>]+)/)?.[1];
      const closeName = afterNext.match(/^<\/([^\s>]+)/)?.[1];
      if (openName && openName === closeName) {
        lines.push(`${step.repeat(indent)}${token}${next}${afterNext}`);
        i += 2;
        continue;
      }
    }

    if (token.startsWith('</')) {
      indent = Math.max(0, indent - 1);
      lines.push(`${step.repeat(indent)}${token}`);
    } else if (
      token.startsWith('<?') ||
      token.startsWith('<!') ||
      token.endsWith('/>')
    ) {
      lines.push(`${step.repeat(indent)}${token}`);
    } else if (token.startsWith('<')) {
      lines.push(`${step.repeat(indent)}${token}`);
      indent += 1;
    } else {
      lines.push(`${step.repeat(indent)}${token}`);
    }
  }

  return restore(lines.join('\n'));
}

export function processXml(
  input: string,
  mode: XmlActionMode,
): XmlProcessResult {
  const encoder = new TextEncoder();
  const originalBytes = encoder.encode(input).length;
  const trimmed = input.trim();

  const syntaxError = validateXmlSyntax(trimmed);
  if (syntaxError) {
    return {
      valid: false,
      output: '',
      error: syntaxError,
      lines: 0,
      originalBytes,
      outputBytes: 0,
      savedPercent: 0,
    };
  }

  const output =
    mode === 'minify'
      ? minifyXml(trimmed)
      : formatXml(trimmed, mode === 'format-4' ? 4 : 2);

  const outputBytes = encoder.encode(output).length;
  const savedPercent =
    originalBytes > 0 && outputBytes < originalBytes
      ? Math.round(((originalBytes - outputBytes) / originalBytes) * 100)
      : 0;

  return {
    valid: true,
    output,
    lines: output ? output.split('\n').length : 0,
    originalBytes,
    outputBytes,
    savedPercent,
  };
}