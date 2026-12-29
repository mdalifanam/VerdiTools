export type RobotsDirective =
  | 'index, follow'
  | 'noindex, follow'
  | 'index, nofollow'
  | 'noindex, nofollow';

export interface MetaTagFormState {
  title: string;
  description: string;
  url: string;
  siteName: string;
  ogImage: string;
  robots: RobotsDirective;
  includeSocial: boolean;
}

export interface MetaLengthStatus {
  label: string;
  tone: 'good' | 'warn' | 'muted';
}

export interface MetaAnalysisCheck {
  id: string;
  label: string;
  status: 'pass' | 'warn' | 'missing';
  detail: string;
  value?: string;
}

export interface MetaAnalysisResult {
  score: number;
  passedCount: number;
  totalChecks: number;
  title: string;
  description: string;
  canonical: string;
  checks: MetaAnalysisCheck[];
}

export const INITIAL_META_FORM: MetaTagFormState = {
  title: '',
  description: '',
  url: '',
  siteName: '',
  ogImage: '',
  robots: 'index, follow',
  includeSocial: true,
};

export const SAMPLE_META_FORM: MetaTagFormState = {
  title: 'VerdiTools — Free Online Text, Developer & SEO Tools',
  description:
    'Fast, privacy-friendly browser tools for writing, coding, and SEO. No sign-up, no uploads, and instant results on desktop or mobile.',
  url: 'https://tools.shavesmartly.com/',
  siteName: 'VerdiTools',
  ogImage: 'https://tools.shavesmartly.com/og-image.png',
  robots: 'index, follow',
  includeSocial: true,
};

export const SAMPLE_HTML_HEAD = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>VerdiTools — Free Online Text, Developer &amp; SEO Tools</title>
    <meta name="description" content="Fast, privacy-friendly browser tools for writing, coding, and SEO. No sign-up, no uploads, and instant results." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://tools.shavesmartly.com/" />
    <meta property="og:title" content="VerdiTools — Free Online Tools" />
    <meta property="og:description" content="Fast, privacy-friendly browser tools with zero uploads." />
    <meta property="og:image" content="https://tools.shavesmartly.com/og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
  </head>
</html>`;

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function getTitleLengthStatus(length: number): MetaLengthStatus {
  if (length === 0) return {label: 'Recommended: 50–60 chars', tone: 'muted'};
  if (length < 30) return {label: 'A bit short (aim for 50–60)', tone: 'warn'};
  if (length <= 60) return {label: 'Ideal length', tone: 'good'};
  return {label: 'May truncate in Google (>60)', tone: 'warn'};
}

export function getDescriptionLengthStatus(length: number): MetaLengthStatus {
  if (length === 0) return {label: 'Recommended: 140–160 chars', tone: 'muted'};
  if (length < 110) return {label: 'A bit short (aim for 140–160)', tone: 'warn'};
  if (length <= 160) return {label: 'Ideal length', tone: 'good'};
  return {label: 'May truncate in Google (>160)', tone: 'warn'};
}

export function generateMetaTagsHtml(form: MetaTagFormState): string {
  const title = form.title.trim();
  const description = form.description.trim();
  const url = form.url.trim();
  const siteName = form.siteName.trim();
  const ogImage = form.ogImage.trim();

  const lines: string[] = [
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
  ];

  if (title) {
    lines.push(`<title>${escapeHtmlText(title)}</title>`);
  }
  if (description) {
    lines.push(`<meta name="description" content="${escapeAttr(description)}" />`);
  }
  lines.push(`<meta name="robots" content="${escapeAttr(form.robots)}" />`);

  if (url) {
    lines.push(`<link rel="canonical" href="${escapeAttr(url)}" />`);
  }

  if (form.includeSocial && (title || description || url || ogImage || siteName)) {
    lines.push('');
    lines.push('<!-- Open Graph -->');
    lines.push('<meta property="og:type" content="website" />');
    if (siteName) {
      lines.push(`<meta property="og:site_name" content="${escapeAttr(siteName)}" />`);
    }
    if (title) {
      lines.push(`<meta property="og:title" content="${escapeAttr(title)}" />`);
    }
    if (description) {
      lines.push(
        `<meta property="og:description" content="${escapeAttr(description)}" />`,
      );
    }
    if (url) {
      lines.push(`<meta property="og:url" content="${escapeAttr(url)}" />`);
    }
    if (ogImage) {
      lines.push(`<meta property="og:image" content="${escapeAttr(ogImage)}" />`);
    }

    lines.push('');
    lines.push('<!-- Twitter Card -->');
    lines.push(
      `<meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}" />`,
    );
    if (title) {
      lines.push(`<meta name="twitter:title" content="${escapeAttr(title)}" />`);
    }
    if (description) {
      lines.push(
        `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
      );
    }
    if (ogImage) {
      lines.push(`<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`);
    }
  }

  return lines.join('\n');
}

function getAttr(tag: string, attrName: string): string {
  const regex = new RegExp(
    `\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    'i',
  );
  const match = tag.match(regex);
  if (!match) return '';
  return (match[1] ?? match[2] ?? match[3] ?? '').trim();
}

function findMetaContent(html: string, attr: 'name' | 'property', key: string): string {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const lowerKey = key.toLowerCase();
  for (const tag of tags) {
    if (getAttr(tag, attr).toLowerCase() === lowerKey) {
      return getAttr(tag, 'content');
    }
  }
  return '';
}

function findCanonical(html: string): string {
  const links = html.match(/<link\b[^>]*>/gi) ?? [];
  for (const tag of links) {
    if (getAttr(tag, 'rel').toLowerCase() === 'canonical') {
      return getAttr(tag, 'href');
    }
  }
  return '';
}

function decodeBasicEntities(text: string): string {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

export function analyzeHtmlMetaTags(html: string): MetaAnalysisResult {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeBasicEntities(titleMatch[1].replace(/\s+/g, ' ').trim()) : '';
  const description = decodeBasicEntities(findMetaContent(html, 'name', 'description'));
  const viewport = findMetaContent(html, 'name', 'viewport');
  const robots = findMetaContent(html, 'name', 'robots');
  const canonical = findCanonical(html);
  const ogTitle = decodeBasicEntities(findMetaContent(html, 'property', 'og:title'));
  const ogDescription = decodeBasicEntities(findMetaContent(html, 'property', 'og:description'));
  const ogImage = findMetaContent(html, 'property', 'og:image');
  const twitterCard = findMetaContent(html, 'name', 'twitter:card');

  const checks: MetaAnalysisCheck[] = [];

  // 1. Title
  if (!title) {
    checks.push({
      id: 'title',
      label: 'Title Tag',
      status: 'missing',
      detail: 'Missing <title> tag. Add a clear 50–60 character title.',
    });
  } else if (title.length < 30 || title.length > 60) {
    checks.push({
      id: 'title',
      label: 'Title Tag',
      status: 'warn',
      detail: `${title.length} characters (recommended: 30–60 characters).`,
      value: title,
    });
  } else {
    checks.push({
      id: 'title',
      label: 'Title Tag',
      status: 'pass',
      detail: `${title.length} characters — ideal length.`,
      value: title,
    });
  }

  // 2. Meta Description
  if (!description) {
    checks.push({
      id: 'description',
      label: 'Meta Description',
      status: 'missing',
      detail: 'Missing meta description. Aim for 140–160 characters.',
    });
  } else if (description.length < 110 || description.length > 160) {
    checks.push({
      id: 'description',
      label: 'Meta Description',
      status: 'warn',
      detail: `${description.length} characters (recommended: 110–160 characters).`,
      value: description,
    });
  } else {
    checks.push({
      id: 'description',
      label: 'Meta Description',
      status: 'pass',
      detail: `${description.length} characters — ideal length.`,
      value: description,
    });
  }

  // 3. Canonical
  checks.push(
    canonical
      ? {
          id: 'canonical',
          label: 'Canonical URL',
          status: 'pass',
          detail: 'Canonical link tag is present.',
          value: canonical,
        }
      : {
          id: 'canonical',
          label: 'Canonical URL',
          status: 'missing',
          detail: 'Missing <link rel="canonical"> to prevent duplicate URL issues.',
        },
  );

  // 4. Viewport
  checks.push(
    viewport
      ? {
          id: 'viewport',
          label: 'Mobile Viewport',
          status: 'pass',
          detail: 'Viewport meta tag is configured for mobile devices.',
          value: viewport,
        }
      : {
          id: 'viewport',
          label: 'Mobile Viewport',
          status: 'missing',
          detail: 'Missing meta viewport tag for responsive mobile rendering.',
        },
  );

  // 5. Robots
  if (!robots) {
    checks.push({
      id: 'robots',
      label: 'Robots Meta',
      status: 'warn',
      detail: 'No robots tag set (defaults to index, follow).',
    });
  } else if (robots.toLowerCase().includes('noindex')) {
    checks.push({
      id: 'robots',
      label: 'Robots Meta',
      status: 'warn',
      detail: 'Page is marked noindex — search engines will not index it.',
      value: robots,
    });
  } else {
    checks.push({
      id: 'robots',
      label: 'Robots Meta',
      status: 'pass',
      detail: 'Search engines are allowed to index this page.',
      value: robots,
    });
  }

  // 6. Open Graph
  const ogFound = [ogTitle && 'og:title', ogDescription && 'og:description', ogImage && 'og:image'].filter(Boolean);
  if (ogFound.length === 3) {
    checks.push({
      id: 'og',
      label: 'Open Graph Tags',
      status: 'pass',
      detail: 'og:title, og:description, and og:image are all set.',
    });
  } else if (ogFound.length > 0) {
    checks.push({
      id: 'og',
      label: 'Open Graph Tags',
      status: 'warn',
      detail: `Partial Open Graph found (${ogFound.join(', ')}). Add the remaining tags for rich link previews.`,
    });
  } else {
    checks.push({
      id: 'og',
      label: 'Open Graph Tags',
      status: 'missing',
      detail: 'Missing og:title, og:description, and og:image tags.',
    });
  }

  // 7. Twitter Card
  checks.push(
    twitterCard
      ? {
          id: 'twitter',
          label: 'Twitter / X Card',
          status: 'pass',
          detail: `Card type set to "${twitterCard}".`,
          value: twitterCard,
        }
      : {
          id: 'twitter',
          label: 'Twitter / X Card',
          status: 'missing',
          detail: 'Missing twitter:card tag for X link previews.',
        },
  );

  const passedCount = checks.filter((c) => c.status === 'pass').length;
  const warnCount = checks.filter((c) => c.status === 'warn').length;
  const score = Math.round(((passedCount + warnCount * 0.5) / checks.length) * 100);

  return {
    score,
    passedCount,
    totalChecks: checks.length,
    title,
    description,
    canonical,
    checks,
  };
}