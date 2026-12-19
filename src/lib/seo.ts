import {SITE_CONFIG} from './site';

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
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

export function applyPageSeo({title, description, path, jsonLd}: PageSeoConfig): void {
  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_CONFIG.url}${normalizedPath}`;

  document.title = title;
  setMetaTag('name', 'description', description);
  setCanonical(canonicalUrl);

  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:site_name', SITE_CONFIG.name);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);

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
