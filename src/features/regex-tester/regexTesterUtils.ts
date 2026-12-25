export type RegexFlag = 'g' | 'i' | 'm';

export interface RegexMatchItem {
  index: number;
  length: number;
  text: string;
  groups: string[];
}

export interface RegexHighlightSegment {
  text: string;
  isMatch: boolean;
}

export interface RegexTestResult {
  valid: boolean;
  error?: string;
  matches: RegexMatchItem[];
  segments: RegexHighlightSegment[];
  truncated: boolean;
}

export interface RegexPreset {
  id: string;
  label: string;
  pattern: string;
  flags: RegexFlag[];
  sample: string;
}

export const REGEX_FLAGS: Array<{id: RegexFlag; label: string; hint: string}> = [
  {id: 'g', label: 'g', hint: 'Global (all matches)'},
  {id: 'i', label: 'i', hint: 'Ignore case'},
  {id: 'm', label: 'm', hint: 'Multiline (^ and $)'},
];

export const REGEX_PRESETS: RegexPreset[] = [
  {
    id: 'email',
    label: 'Emails',
    pattern: '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}',
    flags: ['g', 'i'],
    sample:
      'Reach us at hello@verditools.com or support@example.org.\nInvalid addresses like user@localhost will not match.',
  },
  {
    id: 'url',
    label: 'URLs',
    pattern: 'https?:\\/\\/[^\\s]+',
    flags: ['g', 'i'],
    sample:
      'Visit https://tools.shavesmartly.com/word-counter or http://example.com/docs for more info.',
  },
  {
    id: 'numbers',
    label: 'Numbers',
    pattern: '\\b\\d+(?:\\.\\d+)?\\b',
    flags: ['g'],
    sample:
      'Order #4021 includes 3 items totaling $49.95 with a 10% discount.',
  },
  {
    id: 'hashtags',
    label: 'Hashtags',
    pattern: '#[A-Za-z0-9_]+',
    flags: ['g'],
    sample:
      'Building fast browser tools for #webdev, #javascript, and #productivity.',
  },
];

export const SAMPLE_REGEX_PATTERN = REGEX_PRESETS[0].pattern;
export const SAMPLE_REGEX_TEXT = REGEX_PRESETS[0].sample;

const MAX_MATCHES = 500;

export function runRegexTest(
  pattern: string,
  flags: RegexFlag[],
  testText: string,
): RegexTestResult {
  if (!pattern) {
    return {
      valid: true,
      matches: [],
      segments: testText ? [{text: testText, isMatch: false}] : [],
      truncated: false,
    };
  }

  try {
    const flagStr = flags.join('');
    const regex = new RegExp(pattern, flagStr);
    const matches: RegexMatchItem[] = [];
    let truncated = false;

    if (flags.includes('g')) {
      let execResult: RegExpExecArray | null;
      while ((execResult = regex.exec(testText)) !== null) {
        if (matches.length >= MAX_MATCHES) {
          truncated = true;
          break;
        }
        matches.push({
          index: execResult.index,
          length: execResult[0].length,
          text: execResult[0],
          groups: execResult.slice(1).map((g) => g ?? ''),
        });
        if (execResult[0].length === 0) {
          regex.lastIndex += 1;
          if (regex.lastIndex > testText.length) break;
        }
      }
    } else {
      const execResult = regex.exec(testText);
      if (execResult) {
        matches.push({
          index: execResult.index,
          length: execResult[0].length,
          text: execResult[0],
          groups: execResult.slice(1).map((g) => g ?? ''),
        });
      }
    }

    const segments: RegexHighlightSegment[] = [];
    let cursor = 0;

    for (const m of matches) {
      if (m.index > cursor) {
        segments.push({text: testText.slice(cursor, m.index), isMatch: false});
      }
      if (m.length > 0) {
        segments.push({text: m.text, isMatch: true});
        cursor = m.index + m.length;
      }
    }

    if (cursor < testText.length) {
      segments.push({text: testText.slice(cursor), isMatch: false});
    }

    return {
      valid: true,
      matches,
      segments,
      truncated,
    };
  } catch (err) {
    return {
      valid: false,
      error:
        err instanceof Error ? err.message : 'Invalid regular expression.',
      matches: [],
      segments: testText ? [{text: testText, isMatch: false}] : [],
      truncated: false,
    };
  }
}