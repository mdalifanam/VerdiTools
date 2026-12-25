export type ChangeFreqOption =
  | ''
  | 'always'
  | 'hourly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'never';

export type PriorityOption = '' | '1.0' | '0.8' | '0.6' | '0.5' | '0.3';

export interface SitemapConfig {
  baseUrl: string;
  rawUrls: string;
  includeLastmod: boolean;
  lastmodDate: string;
  changefreq: ChangeFreqOption;
  priority: PriorityOption;
}

export interface SitemapBuildResult {
  xml: string;
  urlCount: number;
  duplicatesRemoved: number;
  invalidCount: number;
  sizeBytes: number;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export const INITIAL_SITEMAP_CONFIG: SitemapConfig = {
  baseUrl: '',
  rawUrls: '',
  includeLastmod: true,
  lastmodDate: getTodayIsoDate(),
  changefreq: '',
  priority: '',
};

export const SAMPLE_SITEMAP_CONFIG: SitemapConfig = {
  baseUrl: 'https://tools.shavesmartly.com',
  rawUrls: `/
/word-counter
/case-converter
/json-formatter
/meta-tag-generator
/about
/contact`,
  includeLastmod: true,
  lastmodDate: getTodayIsoDate(),
  changefreq: 'weekly',
  priority: '0.8',
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeBaseUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function resolveEntryUrl(line: string, normalizedBase: string): string | null {
  const trimmed = line.trim();
  if (!trimmed) return null;

  try {
    if (/^https?:\/\//i.test(trimmed)) {
      return new URL(trimmed).href;
    }
    if (normalizedBase) {
      const path = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
      return new URL(path, `${normalizedBase}/`).href;
    }
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) {
      return new URL(`https://${trimmed}`).href;
    }
    return null;
  } catch {
    return null;
  }
}

export function buildXmlSitemap(config: SitemapConfig): SitemapBuildResult {
  const normalizedBase = normalizeBaseUrl(config.baseUrl);
  const lines = config.rawUrls
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const seen = new Set<string>();
  const validUrls: string[] = [];
  let duplicatesRemoved = 0;
  let invalidCount = 0;

  for (const line of lines) {
    const resolved = resolveEntryUrl(line, normalizedBase);
    if (!resolved) {
      invalidCount += 1;
      continue;
    }
    if (seen.has(resolved)) {
      duplicatesRemoved += 1;
      continue;
    }
    seen.add(resolved);
    validUrls.push(resolved);
  }

  const xmlLines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  const lastmod = config.lastmodDate.trim();

  for (const url of validUrls) {
    xmlLines.push('  <url>');
    xmlLines.push(`    <loc>${escapeXml(url)}</loc>`);
    if (config.includeLastmod && lastmod) {
      xmlLines.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`);
    }
    if (config.changefreq) {
      xmlLines.push(`    <changefreq>${config.changefreq}</changefreq>`);
    }
    if (config.priority) {
      xmlLines.push(`    <priority>${config.priority}</priority>`);
    }
    xmlLines.push('  </url>');
  }

  xmlLines.push('</urlset>');

  const xml = xmlLines.join('\n');
  return {
    xml,
    urlCount: validUrls.length,
    duplicatesRemoved,
    invalidCount,
    sizeBytes: new TextEncoder().encode(xml).length,
  };
}