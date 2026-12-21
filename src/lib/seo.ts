import {SITE_CONFIG} from './site';

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  /** Set true for pages that must NOT appear in Google (e.g. the 404 page). */
  noindex?: boolean;
}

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

export function applyPageSeo({title, description, path, jsonLd, noindex}: PageSeoConfig): void {
  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_CONFIG.url}${normalizedPath}`;
  const imageUrl = `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`;

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag(
    'name',
    'robots',
    noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1',
  );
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
  setMetaTag('property', 'og:image:alt', `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`);

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:image', imageUrl);

  const scriptId = 'ld-page-schema';
  const existing = document.getElementById(scriptId);
  if (existing) {
    existing.remove();
  }

  if (jsonLd) {
    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }
}