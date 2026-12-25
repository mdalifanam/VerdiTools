export type SerpDeviceView = 'desktop' | 'mobile';

export interface SerpFormState {
  title: string;
  description: string;
  url: string;
  siteName: string;
  keyword: string;
  date: string;
  showRating: boolean;
  ratingValue: string;
  reviewCount: string;
}

export interface SerpMetricStatus {
  chars: number;
  pixels: number;
  maxPixels: number;
  label: string;
  tone: 'good' | 'warn' | 'muted';
}

export const INITIAL_SERP_FORM: SerpFormState = {
  title: '',
  description: '',
  url: '',
  siteName: '',
  keyword: '',
  date: '',
  showRating: false,
  ratingValue: '4.9',
  reviewCount: '128',
};

export const SAMPLE_SERP_FORM: SerpFormState = {
  title: 'Free Online Word Counter & Character Counter | VerdiTools',
  description:
    'Count words, characters, sentences, and reading time instantly in your browser. Free, fast, and 100% private with no sign-up or uploads.',
  url: 'https://tools.shavesmartly.com/word-counter',
  siteName: 'VerdiTools',
  keyword: 'word counter',
  date: 'Dec 25, 2026',
  showRating: false,
  ratingValue: '4.9',
  reviewCount: '128',
};

/**
 * Estimates rendered text width in pixels for Google SERP fonts
 * (Title ~20px Arial, Description ~14px Arial) without needing canvas.
 */
export function estimatePixelWidth(text: string, fontSizePx: number): number {
  const scale = fontSizePx / 16;
  let total = 0;

  for (const ch of text) {
    if ('ilI1|.,!:\'"` '.includes(ch)) {
      total += 4.5 * scale;
    } else if ('fjrt()[]/\\-'.includes(ch)) {
      total += 5.5 * scale;
    } else if ('mwMW@%'.includes(ch)) {
      total += 13 * scale;
    } else if (/[A-Z]/.test(ch)) {
      total += 10.5 * scale;
    } else {
      total += 8.4 * scale;
    }
  }

  return Math.round(total);
}

export function getTitleMetric(
  title: string,
  device: SerpDeviceView,
): SerpMetricStatus {
  const trimmed = title.trim();
  const chars = trimmed.length;
  const pixels = estimatePixelWidth(trimmed, device === 'mobile' ? 18 : 20);
  const maxPixels = device === 'mobile' ? 540 : 580;

  if (chars === 0) {
    return {
      chars,
      pixels,
      maxPixels,
      label: `Aim for 50–60 chars (≤ ${maxPixels}px)`,
      tone: 'muted',
    };
  }
  if (pixels > maxPixels) {
    return {
      chars,
      pixels,
      maxPixels,
      label: 'Likely truncated in Google',
      tone: 'warn',
    };
  }
  if (chars < 30) {
    return {
      chars,
      pixels,
      maxPixels,
      label: 'A bit short',
      tone: 'warn',
    };
  }
  return {
    chars,
    pixels,
    maxPixels,
    label: 'Good length',
    tone: 'good',
  };
}

export function getDescriptionMetric(
  description: string,
  date: string,
  device: SerpDeviceView,
): SerpMetricStatus {
  const trimmed = description.trim();
  const prefix = date.trim() ? `${date.trim()} — ` : '';
  const combined = trimmed ? `${prefix}${trimmed}` : '';
  const chars = trimmed.length;
  const pixels = estimatePixelWidth(combined, 14);
  const maxPixels = device === 'mobile' ? 680 : 920;

  if (chars === 0) {
    return {
      chars,
      pixels: 0,
      maxPixels,
      label: `Aim for 140–160 chars (≤ ${maxPixels}px)`,
      tone: 'muted',
    };
  }
  if (pixels > maxPixels) {
    return {
      chars,
      pixels,
      maxPixels,
      label: 'May truncate on this device',
      tone: 'warn',
    };
  }
  if (chars < 100) {
    return {
      chars,
      pixels,
      maxPixels,
      label: 'A bit short',
      tone: 'warn',
    };
  }
  return {
    chars,
    pixels,
    maxPixels,
    label: 'Good length',
    tone: 'good',
  };
}

export function parseSerpUrl(rawUrl: string): {
  host: string;
  breadcrumb: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      host: 'example.com',
      breadcrumb: 'https://example.com › your-page',
    };
  }

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    const segments = parsed.pathname
      .split('/')
      .filter(Boolean)
      .map((seg) => decodeURIComponent(seg));
    const trail = segments.length > 0 ? ` › ${segments.join(' › ')}` : '';
    return {
      host: parsed.hostname.replace(/^www\./, ''),
      breadcrumb: `${parsed.origin}${trail}`,
    };
  } catch {
    return {
      host: trimmed,
      breadcrumb: trimmed,
    };
  }
}

export function splitHighlightParts(
  text: string,
  keyword: string,
): Array<{text: string; bold: boolean}> {
  const terms = keyword
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  if (!text || terms.length === 0) {
    return [{text, bold: false}];
  }

  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return parts
    .filter((p) => p.length > 0)
    .map((part) => ({
      text: part,
      bold: terms.some((t) => t.toLowerCase() === part.toLowerCase()),
    }));
}

export function buildSerpMetaSnippet(form: SerpFormState): string {
  const esc = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const lines: string[] = [];
  if (form.title.trim()) {
    lines.push(`<title>${esc(form.title.trim())}</title>`);
  }
  if (form.description.trim()) {
    lines.push(
      `<meta name="description" content="${esc(form.description.trim())}" />`,
    );
  }
  if (form.url.trim()) {
    lines.push(`<link rel="canonical" href="${esc(form.url.trim())}" />`);
  }
  return lines.join('\n');
}