import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {HtmlFormatter} from '../features/html-formatter/HtmlFormatter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this HTML Formatter upload, log, or save my code?',
    answer:
      'No. Formatting, minifying, encoding, and decoding all run locally inside your browser using JavaScript. Your templates, email markup, and snippets never leave your device.',
  },
  {
    question: 'Will formatting or minifying break my inline <script>, <style>, or <pre> blocks?',
    answer:
      'No. The contents of <pre>, <textarea>, <script>, and <style> elements are protected and kept exactly as written in both Format and Minify modes so indentation-sensitive code, scripts, and preformatted blocks stay intact.',
  },
  {
    question: 'Does the HTML Formatter automatically fix broken or unclosed tags?',
    answer:
      'No. It reformats indentation and line breaks without rewriting your tag names, attributes, or structure. It knows HTML5 void elements like <img>, <br>, <input>, and <meta>, but if a normal tag is missing its closing tag, you should fix that in the source markup.',
  },
  {
    question: 'What does Minify HTML actually remove?',
    answer:
      'Minify strips HTML comments (<!-- ... -->) and collapses repeated spaces, tabs, and line breaks outside protected tags into single spaces. Always keep your readable source file and test the minified copy in a browser—especially if a layout depends on whitespace between inline elements.',
  },
  {
    question: 'Which characters does Encode turn into HTML entities?',
    answer:
      'Encode escapes the five reserved characters that change meaning in HTML markup: & (&amp;), < (&lt;), > (&gt;), " (&quot;), and \' (&#39;). That lets you paste raw HTML snippets into documentation, blog posts, or <code> blocks without the browser rendering the tags.',
  },
  {
    question: 'Does Decode handle numeric and hexadecimal character references too?',
    answer:
      'Yes. Decode converts common named entities (&lt;, &gt;, &amp;, &quot;, &apos;, &nbsp;) as well as decimal numeric references (such as &#39; or &#169;) and hexadecimal references (such as &#x3C; or &#x1F600;) back into normal characters.',
  },
  {
    question: 'Why does my text contain &amp;lt; or &amp;amp;?',
    answer:
      'That is called double encoding—it happens when text that already contained HTML entities was encoded a second time. Decode removes one layer of encoding per pass, so pasting &amp;lt; gives &lt;, and decoding that result once more restores <.',
  },
  {
    question: 'Is HTML entity encoding enough to prevent XSS (script injection)?',
    answer:
      'Not by itself. Escaping <, >, &, ", and \' makes plain text safe inside normal HTML body text and quoted attributes, but inserting untrusted input into <script> blocks, CSS, or href="javascript:..." URLs requires context-specific escaping and sanitization in your backend or framework.',
  },
  {
    question: 'Do I need entities for accented letters or emojis on a UTF-8 page?',
    answer:
      'No. If your page declares <meta charset="UTF-8">, accented letters, non-Latin scripts, and emojis work directly as plain UTF-8 characters—you only need entities for reserved HTML syntax characters like <, >, and &.',
  },
  {
    question: 'Is the HTML Formatter, Minifier & Encoder free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no file-size paywalls on desktop or mobile.',
  },
];

const MODES = [
  [
    'Format (2 spaces)',
    'Clean, compact indentation',
    'Modern web apps, React/Vue templates, email HTML, and everyday markup inspection.',
  ],
  [
    'Format (4 spaces)',
    'Wider nested indentation',
    'Deeply nested tables, legacy templates, and teaching examples where extra visual separation helps.',
  ],
  [
    'Minify',
    'Strips comments & extra spaces',
    'Shrinking static HTML pages, email templates, or embedded widgets before publishing.',
  ],
  [
    'Encode',
    'Escapes <, >, &, ", and \'',
    'Displaying raw HTML code inside tutorials, CMS editors, or <code> blocks without rendering it.',
  ],
  [
    'Decode',
    'Turns entities back into text',
    'Reading escaped markup from RSS feeds, CMS exports, JSON payloads, or database fields.',
  ],
];

const ENTITY_TABLE = [
  ['&', '&amp;', '&#38;', '&#x26;', 'Ampersand — starts every entity, so literal & should be escaped'],
  ['<', '&lt;', '&#60;', '&#x3C;', 'Less-than sign — opens an HTML tag'],
  ['>', '&gt;', '&#62;', '&#x3E;', 'Greater-than sign — closes an HTML tag'],
  ['"', '&quot;', '&#34;', '&#x22;', 'Double quote — delimits double-quoted HTML attributes'],
  ["'", '&#39; / &apos;', '&#39;', '&#x27;', 'Single quote / apostrophe — delimits single-quoted attributes'],
  ['(space)', '&nbsp;', '&#160;', '&#xA0;', 'Non-breaking space — prevents an automatic line wrap between words'],
];

const USES = [
  [
    'Inspecting Minified View-Source Markup',
    'Paste a single-line HTML snippet from DevTools or view-source and format it with 2 spaces so nested divs, headings, and links are easy to trace.',
  ],
  [
    'Shrinking Static Pages & HTML Emails',
    'Switch to Minify to strip comments and extra whitespace, see the exact output size in bytes, and keep your email templates under Gmail’s clipping limit.',
  ],
  [
    'Showing Code Snippets in Tutorials',
    'Use Encode to turn <button class="cta">Click</button> into safe HTML entities before dropping it inside a <pre><code> block in a blog or wiki.',
  ],
  [
    'Unescaping CMS, RSS & API Output',
    'Use Decode to turn double-escaped or entity-encoded strings like &lt;p&gt;Hello&lt;/p&gt; back into clean, editable HTML.',
  ],
];

function Table({head, rows}: {head: string[]; rows: string[][]}) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border-2 border-[#A7D3B6]">
      <table className="w-full min-w-[560px] text-left text-[15px]">
        <thead className="bg-[#052E16] text-white">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#DCFCE7]">
          {rows.map((row) => (
            <tr key={row[0]} className="even:bg-[#F0FDF4]">
              {row.map((cell, i) => (
                <td key={i} className={`px-4 py-3 ${i === 0 ? 'font-bold text-[#052E16]' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function HtmlFormatterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/html-formatter`;
    applyPageSeo({
      title: 'HTML Formatter, Minifier & Entity Encoder | VerdiTools',
      description:
        'Beautify messy HTML with 2 or 4 spaces, minify markup while preserving script/style/pre blocks, or encode and decode HTML entities live. Free and private.',
      path: '/html-formatter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools HTML Formatter, Minifier & Encoder',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based HTML formatter, minifier, and HTML entity encoder/decoder that preserves script, style, pre, and textarea blocks.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'HTML Formatter & Encoder', item: url},
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {'@type': 'Answer', text: f.answer},
          })),
        },
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <section className="border-b-2 border-[#A7D3B6]">
        <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <Breadcrumb
            items={[
              {label: 'Home', href: '/'},
              {label: 'Developer Tools', href: '/categories#developer'},
              {label: 'HTML Formatter & Encoder'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            HTML Formatter, Minifier and Encoder
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Beautify compressed HTML with clean indentation, minify markup for faster pages, or encode and decode HTML
            entities live—100% private in your browser.
          </p>
          <HtmlFormatter />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="html-formatter-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Does This HTML Tool Do?</h2>
          <p className="mt-4">
            Working with raw HTML usually means juggling three separate jobs: making compressed markup readable when
            debugging, shrinking a clean template before shipping, and escaping or unescaping special characters like{' '}
            <code>&lt;</code>, <code>&gt;</code>, and <code>&amp;</code> so code displays as text instead of rendering.
          </p>
          <p className="mt-3">
            This all-in-one <strong>HTML Formatter, Minifier &amp; Entity Encoder</strong> handles all three live in
            your browser. It recognizes HTML5 void elements (like <code>&lt;img&gt;</code>, <code>&lt;br&gt;</code>, and{' '}
            <code>&lt;meta&gt;</code>), keeps short inline tags on a single clean line, and protects{' '}
            <code>&lt;pre&gt;</code>, <code>&lt;textarea&gt;</code>, <code>&lt;script&gt;</code>, and{' '}
            <code>&lt;style&gt;</code> blocks so formatting or minifying never corrupts their contents.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Use the HTML Formatter</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Paste your HTML or text</strong> into the left box (or click <strong>Try sample</strong> to test
              with a compact HTML card snippet).
            </li>
            <li>
              <strong>Choose an action</strong> from the top bar: <strong>Format (2 spaces)</strong>,{' '}
              <strong>Format (4 spaces)</strong>, <strong>Minify</strong>, <strong>Encode</strong>, or{' '}
              <strong>Decode</strong>.
            </li>
            <li>
              <strong>Check the live result</strong> and exact output byte size on the right, then press{' '}
              <strong>Copy result</strong> or <strong>Download</strong>.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>All 5 Modes at a Glance</h2>
          <Table head={['Mode', 'What it does', 'Best used for']} rows={MODES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Before and After Examples</h2>
          <h3 className={H3}>1. Formatting compressed HTML (2 spaces)</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#991B1B]">Before (single line)</p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 font-mono text-xs">
                {'<div class="card"><h2>Hello</h2><p>Clean markup.</p></div>'}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#14532D]">After (formatted)</p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#A7D3B6] bg-[#DCFCE7] p-4 font-mono text-xs">
                {'<div class="card">\n  <h2>Hello</h2>\n  <p>Clean markup.</p>\n</div>'}
              </pre>
            </div>
          </div>

          <h3 className={H3}>2. Encoding HTML entities for display</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#991B1B]">Raw HTML tag</p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 font-mono text-xs">
                {'<a href="https://example.com">Docs & FAQ</a>'}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#14532D]">Encoded entities</p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#A7D3B6] bg-[#DCFCE7] p-4 font-mono text-xs">
                {'&lt;a href=&quot;https://example.com&quot;&gt;Docs &amp; FAQ&lt;/a&gt;'}
              </pre>
            </div>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Essential HTML Entities Reference</h2>
          <p className="mt-4">
            HTML reserves five characters for tag and attribute syntax. Whenever you want these characters to appear as
            literal text on a webpage, write them as named or numeric character references:
          </p>
          <Table head={['Char', 'Named entity', 'Decimal', 'Hex', 'Why it matters']} rows={ENTITY_TABLE} />
          <p className="mt-4 text-sm text-[#374151]">
            Notice why <strong>Encode</strong> outputs <code>&#39;</code> for single quotes instead of{' '}
            <code>&amp;apos;</code>: <code>&#39;</code> works identically across HTML4, HTML5, and XML parsers, whereas{' '}
            <code>&amp;apos;</code> was only added in HTML5. <strong>Decode</strong> handles both automatically.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Practical Best Practices (Minifying &amp; Escaping)</h2>
          <h3 className={H3}>Format in development, minify for delivery</h3>
          <p className="mt-1.5">
            Always keep a readable, indented copy of your HTML in version control and only minify the build output or
            production copy. After minifying, spot-check inline buttons or navigation links in a browser in case a
            visual space between two inline tags was intentional.
          </p>
          <h3 className={H3}>Watch out for double encoding</h3>
          <p className="mt-1.5">
            Encode text once—at the moment you insert it into HTML. Encoding already-escaped markup turns{' '}
            <code>&amp;lt;</code> into <code>&amp;amp;lt;</code>, which displays literal entity codes to your visitors.
            If you inherit double-encoded text from a CMS or database, run it through <strong>Decode</strong> twice.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Common Developer Uses</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {USES.map(([title, body]) => (
              <div key={title} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{title}</h3>
                <p className="mt-1 text-sm text-[#374151]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Related Frontend &amp; SEO Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Tidy stylesheets next:</strong> Beautify or compress CSS rules in the{' '}
              <Link href="/css-formatter" className={LINK}>
                CSS Formatter &amp; Minifier
              </Link>
              .
            </li>
            <li>
              <strong>Format inline or external scripts:</strong> Clean up minified scripts in the{' '}
              <Link href="/js-formatter" className={LINK}>
                JavaScript Formatter &amp; Minifier
              </Link>
              .
            </li>
            <li>
              <strong>Audit your page &lt;head&gt; tags:</strong> Generate or inspect SEO, Open Graph, and Twitter tags
              in the{' '}
              <Link href="/meta-tag-generator" className={LINK}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </li>
            <li>
              <strong>Strip HTML down to plain text:</strong> Need only the readable copy without any markup? Use the{' '}
              <Link href="/text-cleaner" className={LINK}>
                Text Cleaner
              </Link>{' '}
              with Remove HTML tags turned on.
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Runs in Your Browser</h2>
          <p className="mt-4">
            Every operation runs on your own device with zero server uploads. Your HTML templates, unreleased landing
            pages, and email drafts stay completely private. Looking for more utilities? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Formatting CSS stylesheets too?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Beautify compressed stylesheets or minify CSS for faster page loads in one click.
            </p>
          </div>
          <Link
            href="/css-formatter"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open CSS Formatter <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>

        <section id="faq" className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}