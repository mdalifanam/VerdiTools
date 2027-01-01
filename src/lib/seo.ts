import {SITE_CONFIG} from './site';

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  /** Set true for pages that must NOT appear in Google (e.g. the 404 page). */
  noindex?: boolean;
}

const TITLE_OVERRIDES: Record<string, string> = {
  '/age-calculator': 'Age Calculator: Find Exact Age by Date of Birth | VerdiTools',
  '/word-counter': 'Word Counter: Free Word Count Checker Online | VerdiTools',
  '/': 'Free Online Tools for Text, Images, Code & SEO | VerdiTools',
  '/html-formatter': 'HTML Formatter, Minifier & Entity Encoder | VerdiTools',
  '/jwt-decoder': 'JWT Decoder: Inspect Header & Payload | VerdiTools',
  '/keyword-density': 'Free Keyword Density Checker (1–3 Words) | VerdiTools',
  '/og-twitter-generator': 'Open Graph & Twitter Card Generator | VerdiTools',
  '/redirect-checker': '301/302 Redirect Chain Analyzer | VerdiTools',
  '/regex-tester': 'Regex Tester with Live Highlighting | VerdiTools',
  '/seo-slug-generator': 'SEO Slug Generator (Single & Bulk) | VerdiTools',
  '/serp-preview': 'Free SERP Preview Tool: Google Snippet Checker | VerdiTools',
  '/sitemap-generator': 'Free XML Sitemap Generator Online | VerdiTools',
  '/text-diff': 'Text Diff Checker: Compare Two Texts | VerdiTools',
  '/text-reverser': 'Text Reverser: Reverse Words & Lines | VerdiTools',
  '/all-tools': 'All Free Online Tools: Text, Code & SEO | VerdiTools',
  '/categories': 'Tool Categories: Text, Developer, SEO | VerdiTools',
  '/about': 'About VerdiTools: Private, Free Browser Tools',
  '/contact': 'Contact VerdiTools: Report a Bug or Request a Tool',
};

const DESCRIPTION_OVERRIDES: Record<string, string> = {
  '/age-calculator': 'Enter your date of birth to find your exact age in years, months and days, on today or any date. Free age calculator.',
  '/sitemap-generator': 'Generate an XML sitemap from your list of URLs and download sitemap.xml. Free, no sign-up, removes duplicate pages.',
  '/serp-preview': 'Free Google SERP tool: preview your title and meta description on mobile and desktop and check their length before you publish.',
  '/word-counter': 'Check your word count online as you type or paste. Free word counter for words, characters, sentences and reading time. No sign-up.',
  '/all-tools':
    'Browse free online text, developer, SEO and calculator tools. Count words, format JSON, preview search snippets and more, with no sign-up.',
  '/about':
    'Learn what VerdiTools is: free browser-based text, developer, SEO and calculator tools, built to be fast, simple and privacy friendly.',
  '/privacy-policy':
    'How VerdiTools handles your data: what our tools process in your browser, plus our approach to cookies, server logs and analytics.',
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let element = document.querySelector(`meta[${attr}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonical(url: string): void {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function applyPageSeo(config: PageSeoConfig): void {
  const {path, jsonLd, noindex} = config;
  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  const title = TITLE_OVERRIDES[normalizedPath] ?? config.title;
  const description = DESCRIPTION_OVERRIDES[normalizedPath] ?? config.description;
  const canonicalUrl = `${SITE_CONFIG.url}${normalizedPath}`;
  const imageUrl = `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`;

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1');
  setCanonical(canonicalUrl);

  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:site_name', SITE_CONFIG.name);
  setMetaTag('property', 'og:locale', SITE_CONFIG.locale);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:image', imageUrl);
  setMetaTag('property', 'og:image:width', '1200');
  setMetaTag('property', 'og:image:height', '630');
  setMetaTag('property', 'og:image:alt', `${SITE_CONFIG.name}: ${SITE_CONFIG.tagline}`);

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:image', imageUrl);

  document.getElementById('ld-page-schema')?.remove();
  if (jsonLd) {
    const script = document.createElement('script');
    script.id = 'ld-page-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }
}