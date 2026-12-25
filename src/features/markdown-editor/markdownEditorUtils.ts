export interface MarkdownStats {
  words: number;
  characters: number;
  lines: number;
}

export const SAMPLE_MARKDOWN_TEXT = `## Welcome to VerdiTools

Write **Markdown** on the left and see clean live HTML on the right.

## Quick Syntax Guide

- **Bold text**, *italic text*, and ~~strikethrough~~
- Inline \`code snippets\` for technical notes
- [Visit VerdiTools](https://tools.shavesmartly.com)

### Task Checklist

- [x] Runs 100% locally in your browser
- [x] Copy Markdown or rendered HTML
- [ ] Download your finished \`.md\` file

> Simple tools stay quiet, fast, and out of your way.

\`\`\`js
const site = 'VerdiTools';
console.log(\`Hello from \${site}!\`);
\`\`\`
`;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderInline(line: string): string {
  // Protect inline code spans first so formatting inside backticks is untouched
  const codeSpans: string[] = [];
  let text = line.replace(/`([^`]+)`/g, (_, code: string) => {
    const idx = codeSpans.length;
    codeSpans.push(
      `<code class="rounded bg-[#F3F4F6] px-1.5 py-0.5 font-mono text-[13px] text-[#14532D]">${escapeHtml(code)}</code>`,
    );
    return `\u0000CODE${idx}\u0000`;
  });

  text = escapeHtml(text);

  // Links: [label](https://...)
  text = text.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer" class="font-medium text-[#14532D] underline decoration-[#14532D]/35 underline-offset-2 hover:decoration-[#14532D]">$1</a>',
  );

  // Bold, italic, strikethrough
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-[#111827]">$1</strong>');
  text = text.replace(/__([^_]+)__/g, '<strong class="font-semibold text-[#111827]">$1</strong>');
  text = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  text = text.replace(/(^|[\s(])_([^_]+)_(?=[\s).,!?]|$)/g, '$1<em>$2</em>');
  text = text.replace(/~~([^~]+)~~/g, '<del class="text-[#6B7280]">$1</del>');

  // Restore inline code spans
  text = text.replace(/\u0000CODE(\d+)\u0000/g, (_, idx: string) => codeSpans[Number(idx)] ?? '');

  return text;
}

export function renderMarkdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const html: string[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      html.push('</ul>');
      inUl = false;
    }
    if (inOl) {
      html.push('</ol>');
      inOl = false;
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i];

    // Fenced code blocks
    if (raw.trim().startsWith('```')) {
      closeLists();
      if (inCodeBlock) {
        html.push(
          `<pre class="my-4 overflow-x-auto rounded-xl bg-[#1F2937] p-4 font-mono text-[13px] leading-relaxed text-[#F9FAFB]"><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`,
        );
        codeLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(raw);
      continue;
    }

    const line = raw.trim();

    if (!line) {
      closeLists();
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) {
      closeLists();
      html.push('<hr class="my-6 border-[#E5E7EB]" />');
      continue;
    }

    // Headings (# to ####)
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      closeLists();
      const level = headingMatch[1].length;
      const clsMap: Record<number, string> = {
        1: 'mt-5 mb-2.5 font-display text-[28px] font-medium leading-tight text-[#14532D] first:mt-0',
        2: 'mt-5 mb-2 font-display text-[22px] font-medium leading-snug text-[#14532D]',
        3: 'mt-4 mb-1.5 font-display text-[18px] font-medium text-[#1F2937]',
        4: 'mt-3 mb-1 font-display text-[16px] font-medium text-[#1F2937]',
      };
      html.push(`<h${level} class="${clsMap[level]}">${renderInline(headingMatch[2])}</h${level}>`);
      continue;
    }

    // Blockquote
    if (line.startsWith('>')) {
      closeLists();
      const quoteText = line.replace(/^>\s?/, '');
      html.push(
        `<blockquote class="my-3.5 border-l-4 border-[#14532D] bg-[#F0FDF4]/80 px-4 py-2.5 text-[#374151]">${renderInline(quoteText)}</blockquote>`,
      );
      continue;
    }

    // Task list item: - [x] or - [ ]
    const taskMatch = line.match(/^[-*+]\s+\[([ xX])\]\s+(.+)$/);
    if (taskMatch) {
      if (inOl) {
        html.push('</ol>');
        inOl = false;
      }
      if (!inUl) {
        html.push('<ul class="my-2.5 space-y-1.5 pl-1 list-none">');
        inUl = true;
      }
      const checked = taskMatch[1].toLowerCase() === 'x';
      const box = checked
        ? '<span class="mr-2 inline-flex h-4 w-4 items-center justify-center rounded bg-[#14532D] text-[10px] text-white">✓</span>'
        : '<span class="mr-2 inline-flex h-4 w-4 items-center justify-center rounded border border-[#D1D5DB] bg-white"></span>';
      html.push(
        `<li class="flex items-start leading-relaxed">${box}<span>${renderInline(taskMatch[2])}</span></li>`,
      );
      continue;
    }

    // Unordered list
    const ulMatch = line.match(/^[-*+]\s+(.+)$/);
    if (ulMatch) {
      if (inOl) {
        html.push('</ol>');
        inOl = false;
      }
      if (!inUl) {
        html.push('<ul class="my-2.5 list-disc space-y-1.5 pl-5">');
        inUl = true;
      }
      html.push(`<li class="leading-relaxed">${renderInline(ulMatch[1])}</li>`);
      continue;
    }

    // Ordered list
    const olMatch = line.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      if (inUl) {
        html.push('</ul>');
        inUl = false;
      }
      if (!inOl) {
        html.push('<ol class="my-2.5 list-decimal space-y-1.5 pl-5">');
        inOl = true;
      }
      html.push(`<li class="leading-relaxed">${renderInline(olMatch[1])}</li>`);
      continue;
    }

    // Paragraph
    closeLists();
    html.push(`<p class="my-2.5 leading-[1.75] text-[#374151]">${renderInline(line)}</p>`);
  }

  closeLists();
  if (inCodeBlock && codeLines.length > 0) {
    html.push(
      `<pre class="my-4 overflow-x-auto rounded-xl bg-[#1F2937] p-4 font-mono text-[13px] leading-relaxed text-[#F9FAFB]"><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`,
    );
  }

  return html.join('\n');
}

export function getMarkdownStats(text: string): MarkdownStats {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const lines = text ? text.replace(/\r\n?/g, '\n').split('\n').length : 0;
  return {
    words,
    characters: text.length,
    lines,
  };
}