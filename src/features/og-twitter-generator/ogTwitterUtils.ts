export type OgType = 'website' | 'article' | 'product';
export type TwitterCardType = 'summary_large_image' | 'summary';
export type SocialPreviewTab = 'facebook' | 'twitter';

export interface OgTwitterFormState {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  imageAlt: string;
  siteName: string;
  ogType: OgType;
  twitterCard: TwitterCardType;
  twitterHandle: string;
}

export const EMPTY_OG_FORM: OgTwitterFormState = {
  title: '',
  description: '',
  url: '',
  imageUrl: '',
  imageAlt: '',
  siteName: '',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterHandle: '',
};

export const SAMPLE_OG_FORM: OgTwitterFormState = {
  title: 'VerdiTools — Simple Tools. Better Work.',
  description:
    'Free, fast, privacy-friendly browser tools for writing, coding, and SEO. No sign-up, no uploads, instant results.',
  url: 'https://tools.shavesmartly.com/',
  imageUrl: 'https://tools.shavesmartly.com/og-image.png',
  imageAlt: 'VerdiTools — Simple Tools. Better Work.',
  siteName: 'VerdiTools',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterHandle: '@verditools',
};

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function normalizeHandle(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  return trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
}

export function extractDomain(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return 'example.com';
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    return new URL(withProtocol).hostname.replace(/^www\./, '');
  } catch {
    return trimmed;
  }
}

export function generateOgTwitterHtml(form: OgTwitterFormState): string {
  const title = form.title.trim();
  const description = form.description.trim();
  const url = form.url.trim();
  const imageUrl = form.imageUrl.trim();
  const imageAlt = form.imageAlt.trim();
  const siteName = form.siteName.trim();
  const handle = normalizeHandle(form.twitterHandle);

  const lines: string[] = ['<!-- Open Graph / Facebook / LinkedIn -->'];
  lines.push(`<meta property="og:type" content="${form.ogType}" />`);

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
  if (imageUrl) {
    lines.push(`<meta property="og:image" content="${escapeAttr(imageUrl)}" />`);
    lines.push('<meta property="og:image:width" content="1200" />');
    lines.push('<meta property="og:image:height" content="630" />');
    if (imageAlt) {
      lines.push(
        `<meta property="og:image:alt" content="${escapeAttr(imageAlt)}" />`,
      );
    }
  }

  lines.push('');
  lines.push('<!-- Twitter / X Card -->');
  lines.push(`<meta name="twitter:card" content="${form.twitterCard}" />`);
  if (handle) {
    lines.push(`<meta name="twitter:site" content="${escapeAttr(handle)}" />`);
  }
  if (title) {
    lines.push(`<meta name="twitter:title" content="${escapeAttr(title)}" />`);
  }
  if (description) {
    lines.push(
      `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
    );
  }
  if (imageUrl) {
    lines.push(`<meta name="twitter:image" content="${escapeAttr(imageUrl)}" />`);
    if (imageAlt) {
      lines.push(
        `<meta name="twitter:image:alt" content="${escapeAttr(imageAlt)}" />`,
      );
    }
  }

  return lines.join('\n');
}