export type CaseFormatGroup = 'writing' | 'developer';

export interface CaseFormatResult {
  id: string;
  label: string;
  description: string;
  group: CaseFormatGroup;
  output: string;
}

const MINOR_TITLE_WORDS = new Set([
  'a', 'an', 'the',
  'and', 'but', 'for', 'nor', 'or', 'so', 'yet',
  'as', 'at', 'by', 'in', 'of', 'on', 'per', 'to', 'via', 'with',
]);

function splitIntoIdentifierWords(line: string): string[] {
  const spaced = line
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[_\-./]+/g, ' ')
    .replace(/[^\p{L}\p{M}\p{N}\s]+/gu, ' ')
    .trim();

  if (!spaced) {
    return [];
  }
  return spaced.split(/\s+/).filter(Boolean);
}

function capitalizeWord(word: string): string {
  if (!word) return '';
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

export function toSentenceCase(text: string): string {
  const lower = text.toLowerCase();
  let capitalizeNext = true;

  let result = '';
  for (let i = 0; i < lower.length; i += 1) {
    const ch = lower[i];
    if (capitalizeNext && /\p{L}/u.test(ch)) {
      result += ch.toUpperCase();
      capitalizeNext = false;
    } else {
      result += ch;
      if (ch === '.' || ch === '!' || ch === '?' || ch === '\n') {
        capitalizeNext = true;
      }
    }
  }
  return result;
}

export function toTitleCase(text: string): string {
  return text
    .split('\n')
    .map((line) => {
      if (!line.trim()) return line;
      const tokens = line.split(/(\s+)/);
      const wordIndices: number[] = [];
      tokens.forEach((tok, idx) => {
        if (tok.trim() && /[\p{L}\p{N}]/u.test(tok)) {
          wordIndices.push(idx);
        }
      });

      const firstWordIdx = wordIndices[0];
      const lastWordIdx = wordIndices[wordIndices.length - 1];
      let afterColonOrTerminal = false;

      return tokens
        .map((tok, idx) => {
          if (!tok.trim()) return tok;
          const match = tok.match(/^([^\p{L}\p{M}\p{N}]*)([\p{L}\p{M}\p{N}'’-]+)([^\p{L}\p{M}\p{N}]*)$/u);
          if (!match) return tok;

          const [, leading, core, trailing] = match;
          const lowerCore = core.toLowerCase();
          const isBoundary =
            idx === firstWordIdx || idx === lastWordIdx || afterColonOrTerminal;

          const converted =
            !isBoundary && MINOR_TITLE_WORDS.has(lowerCore)
              ? lowerCore
              : core
                  .split(/([-’'])/)
                  .map((part, pIdx) => {
                    if (part === '-' || part === "'" || part === '’') return part;
                    // Keep short contractions like 's or 't lowercase
                    if (pIdx > 0 && part.length <= 2) return part.toLowerCase();
                    return capitalizeWord(part);
                  })
                  .join('');

          afterColonOrTerminal = /[:.!?]$/.test(trailing);
          return `${leading}${converted}${trailing}`;
        })
        .join('');
    })
    .join('\n');
}

export function toCapitalizedCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/(^|[\s\-_/])(\p{L})/gu, (_, sep: string, letter: string) => {
      return `${sep}${letter.toUpperCase()}`;
    });
}

export function toAlternatingCase(text: string): string {
  let toggle = false;
  let result = '';
  for (const ch of text) {
    if (/\p{L}/u.test(ch)) {
      result += toggle ? ch.toUpperCase() : ch.toLowerCase();
      toggle = !toggle;
    } else {
      result += ch;
    }
  }
  return result;
}

export function toInverseCase(text: string): string {
  let result = '';
  for (const ch of text) {
    const upper = ch.toUpperCase();
    const lower = ch.toLowerCase();
    if (ch === upper && ch !== lower) {
      result += lower;
    } else if (ch === lower && ch !== upper) {
      result += upper;
    } else {
      result += ch;
    }
  }
  return result;
}

export function toCamelCase(text: string): string {
  return text
    .split('\n')
    .map((line) => {
      const words = splitIntoIdentifierWords(line);
      if (words.length === 0) return '';
      return words
        .map((w, i) => (i === 0 ? w.toLowerCase() : capitalizeWord(w)))
        .join('');
    })
    .join('\n');
}

export function toPascalCase(text: string): string {
  return text
    .split('\n')
    .map((line) => {
      const words = splitIntoIdentifierWords(line);
      return words.map(capitalizeWord).join('');
    })
    .join('\n');
}

export function toSnakeCase(text: string): string {
  return text
    .split('\n')
    .map((line) =>
      splitIntoIdentifierWords(line)
        .map((w) => w.toLowerCase())
        .join('_'),
    )
    .join('\n');
}

export function toKebabCase(text: string): string {
  return text
    .split('\n')
    .map((line) =>
      splitIntoIdentifierWords(line)
        .map((w) => w.toLowerCase())
        .join('-'),
    )
    .join('\n');
}

export function toConstantCase(text: string): string {
  return text
    .split('\n')
    .map((line) =>
      splitIntoIdentifierWords(line)
        .map((w) => w.toUpperCase())
        .join('_'),
    )
    .join('\n');
}

export function convertAllCases(text: string): CaseFormatResult[] {
  return [
    {
      id: 'sentence',
      label: 'Sentence case',
      description: 'Natural capitalization for paragraphs and everyday copy.',
      group: 'writing',
      output: toSentenceCase(text),
    },
    {
      id: 'title',
      label: 'Title Case',
      description: 'Balanced headline casing keeping short minor words lowercase.',
      group: 'writing',
      output: toTitleCase(text),
    },
    {
      id: 'lower',
      label: 'lower case',
      description: 'Converts every letter to lowercase.',
      group: 'writing',
      output: text.toLowerCase(),
    },
    {
      id: 'upper',
      label: 'UPPER CASE',
      description: 'Converts every letter to uppercase.',
      group: 'writing',
      output: text.toUpperCase(),
    },
    {
      id: 'capitalized',
      label: 'Capitalized Case',
      description: 'Capitalizes the first letter of every single word.',
      group: 'writing',
      output: toCapitalizedCase(text),
    },
    {
      id: 'inverse',
      label: 'iNVERSE cASE',
      description: 'Swaps uppercase letters to lowercase and vice versa.',
      group: 'writing',
      output: toInverseCase(text),
    },
    {
      id: 'alternating',
      label: 'aLtErNaTiNg cAsE',
      description: 'Alternates between lowercase and uppercase letters.',
      group: 'writing',
      output: toAlternatingCase(text),
    },
    {
      id: 'camel',
      label: 'camelCase',
      description: 'Common variable and property format in JavaScript.',
      group: 'developer',
      output: toCamelCase(text),
    },
    {
      id: 'pascal',
      label: 'PascalCase',
      description: 'Standard naming format for classes and React components.',
      group: 'developer',
      output: toPascalCase(text),
    },
    {
      id: 'snake',
      label: 'snake_case',
      description: 'Underscore-separated style used in Python and databases.',
      group: 'developer',
      output: toSnakeCase(text),
    },
    {
      id: 'kebab',
      label: 'kebab-case',
      description: 'Hyphen-separated format ideal for URL slugs and CSS classes.',
      group: 'developer',
      output: toKebabCase(text),
    },
    {
      id: 'constant',
      label: 'CONSTANT_CASE',
      description: 'Uppercase underscored style for constants and env vars.',
      group: 'developer',
      output: toConstantCase(text),
    },
  ];
}

export function buildCaseReport(results: CaseFormatResult[], original: string): string {
  const sections = [
    'VerdiTools — Case Converter Export',
    '==================================',
    '',
    'ORIGINAL TEXT',
    original,
    '',
  ];

  for (const item of results) {
    sections.push(`${item.label.toUpperCase()}`, item.output, '');
  }

  return sections.join('\n');
}

export const SAMPLE_CASE_TEXT =
  'simple tools for everyday work. build better habits with clean writing and clear headlines in the browser.';