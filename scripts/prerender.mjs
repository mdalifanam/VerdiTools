/**
 * Build-time prerender.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server bundle).
 * For every URL in sitemap.xml (plus /404) it renders the real React app in a
 * virtual DOM, lets the page effects fill <title>, meta description, canonical,
 * Open Graph and JSON-LD, then saves the finished HTML.
 *
 * Result: Google, Bing and social crawlers receive full content and the correct
 * SEO tags in the very first HTML response, without having to run JavaScript.
 */
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {JSDOM} from 'jsdom';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const ORIGIN = 'https://tools.shavesmartly.com';

const templatePath = path.join(distDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found. Run "vite build" first.');
}
const template = fs.readFileSync(templatePath, 'utf8');

// --- Which routes to prerender: everything in sitemap.xml, plus the 404 page.
const sitemapPath = path.join(distDir, 'sitemap.xml');
const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
  const url = new URL(m[1].trim());
  return url.pathname === '/' ? '/' : url.pathname.replace(/\/+$/, '');
});
if (!routes.includes('/')) routes.unshift('/');
const ROUTES = [...new Set(routes)];
const NOT_FOUND_ROUTE = '/404';

// --- Virtual browser. Globals must exist BEFORE React is imported.
const dom = new JSDOM(template, {url: `${ORIGIN}/`, pretendToBeVisual: true});
const {window} = dom;

const define = (key, value) =>
  Object.defineProperty(globalThis, key, {value, configurable: true, writable: true});

for (const key of Object.getOwnPropertyNames(window)) {
  if (key in globalThis) continue; // keep Node's own fetch, URL, setTimeout, etc.
  try {
    define(key, window[key]);
  } catch {
    /* ignore non-copyable properties */
  }
}
define('window', window);
define('document', window.document);
define('navigator', window.navigator);
define('self', window);
define('IS_REACT_ACT_ENVIRONMENT', false);
window.scrollTo = () => {};
window.matchMedia =
  window.matchMedia ||
  (() => ({matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}}));

const {createElement} = await import('react');
const {createRoot} = await import('react-dom/client');
const {flushSync} = await import('react-dom');
const ssrEntry = path.join(ssrDir, 'prerender.js');
const {default: App} = await import(pathToFileURL(ssrEntry).href);

const tplDoc = new JSDOM(template).window.document;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function renderRoute(route) {
  // Fresh copy of the built index.html shell for every page.
  document.head.innerHTML = tplDoc.head.innerHTML;
  document.body.innerHTML = tplDoc.body.innerHTML;
  document.body.className = tplDoc.body.className;
  window.history.replaceState({}, '', route);

  const container = document.getElementById('root');
  const reactRoot = createRoot(container);
  flushSync(() => reactRoot.render(createElement(App)));
  await sleep(60); // let useEffect (applyPageSeo) finish

  const html = '<!doctype html>\n' + document.documentElement.outerHTML;
  reactRoot.unmount();
  return html;
}

function outputFileFor(route) {
  if (route === '/') return path.join(distDir, 'index.html');
  if (route === NOT_FOUND_ROUTE) return path.join(distDir, '404.html');
  return path.join(distDir, `${route.replace(/^\//, '')}.html`);
}

let failed = 0;
for (const route of [...ROUTES.filter((r) => r !== '/'), NOT_FOUND_ROUTE, '/']) {
  // '/' is rendered last because it overwrites the template file.
  const html = await renderRoute(route);
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  const hasCanonical = html.includes(`rel="canonical" href="${ORIGIN}${route === '/' || route === NOT_FOUND_ROUTE ? (route === '/' ? '/' : '') : route}`);
  if (h1Count !== 1) {
    console.warn(`  ! ${route}: expected exactly 1 <h1>, found ${h1Count}`);
    failed += 1;
  }
  if (route !== NOT_FOUND_ROUTE && !hasCanonical) {
    console.warn(`  ! ${route}: canonical tag does not match the URL`);
    failed += 1;
  }
  const file = outputFileFor(route);
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, html);
  console.log(`  prerendered ${route.padEnd(18)} -> ${path.relative(root, file)}  (${(html.length / 1024).toFixed(1)} kB)`);
}

fs.rmSync(ssrDir, {recursive: true, force: true});
if (failed > 0) {
  console.error(`\nPrerender finished with ${failed} warning(s). Check the lines above.`);
  process.exit(1);
}
console.log(`\nPrerender complete: ${ROUTES.length + 1} pages.`);
process.exit(0);