import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {MetaTagGenerator} from '../features/meta-tag-generator/MetaTagGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this Meta Tag Generator upload, save, or crawl my website?',
    answer:
      'No. Generating tags and analyzing pasted HTML both run 100% locally inside your browser using JavaScript. Nothing you type or paste is sent to a server or stored.',
  },
  {
    question: 'Where do I paste the generated meta tags on my website?',
    answer:
      'Paste them inside the <head>...</head> section of your HTML page. Before pasting, check whether your template or CMS already outputs <meta charset>, <meta name="viewport">, or <title>—each page should only have one of each so browsers and search engines do not get conflicting signals.',
  },
  {
    question: 'Why is there no "meta keywords" field in this generator?',
    answer:
      'Google Search explicitly documents that the meta keywords tag has zero effect on indexing or ranking, and Bing stopped using it years ago. Leaving it out keeps your HTML cleaner and avoids handing competitors a list of the phrases you are targeting.',
  },
  {
    question: 'Will Google always display the exact title and meta description I write?',
    answer:
      'No. Google treats your <title> and meta description as strong suggestions, but it frequently rewrites title links or pulls snippet text directly from page headings and body copy when that better matches a specific search query. Writing clear, accurate, unique tags for every page still makes rewrites much less likely and improves click-through rate when shown.',
  },
  {
    question: 'What is the ideal length for a title tag and meta description?',
    answer:
      'Google actually truncates by rendered pixel width rather than raw character count, so wide letters like "W" take more space than "i". As a practical guide, aim for 50–60 characters for title tags and 140–160 characters for meta descriptions—while front-loading the key benefit in the first 110–120 characters so mobile searchers still see the full pitch.',
  },
  {
    question: 'What happens if a page has two conflicting robots meta tags?',
    answer:
      'According to Google Search Central documentation, whenever two robots or googlebot meta tags conflict (for example, one says index and another says noindex), the more restrictive directive always wins. If you do not include a robots tag at all, search engines default to index, follow.',
  },
  {
    question: 'What size should my Open Graph / social share image be?',
    answer:
      'Use a 1200 × 630 pixel image (1.91:1 aspect ratio) in PNG, JPG, or WebP format served over a full https:// URL—never a relative path like /og.png. That single image works cleanly across Facebook, LinkedIn, X (Twitter) summary_large_image cards, Slack, and Discord.',
  },
  {
    question: 'What does the "Check my HTML" analyzer score mean?',
    answer:
      'The 0–100 score is a quick on-page checklist built by this tool, not an official Google ranking score. It inspects 7 essentials in your pasted HTML: Title tag length, Meta description length, Canonical link, Mobile viewport, Robots directive, Open Graph tags (og:title, og:description, og:image), and Twitter/X card tag.',
  },
  {
    question: 'Is it okay to inject or update meta tags with client-side JavaScript?',
    answer:
      'Google recommends putting core meta tags directly in the initial server-rendered or prerendered HTML whenever possible. If your site is a single-page app that updates tags via JavaScript, test important URLs in Google Search Console’s URL Inspection tool to confirm Googlebot sees the rendered tags.',
  },
  {
    question: 'Is the Meta Tag Generator & Analyzer free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits on desktop or mobile.',
  },
];

const ESSENTIAL_TAGS = [
  [
    '<title>',
    '50–60 chars',
    'Primary clickable headline in Google Search, browser tabs, and bookmarks—one of the strongest on-page signals.',
  ],
  [
    'meta name="description"',
    '140–160 chars (front-load first 110)',
    'Does not directly affect rankings, but acts as your search ad copy to earn more clicks (CTR).',
  ],
  [
    'link rel="canonical"',
    'Full absolute https:// URL',
    'Tells search engines which URL is the master copy when query parameters or trailing slashes create duplicates.',
  ],
  [
    'meta name="robots"',
    'index, follow (default)',
    'Controls whether search engines index the page or follow its links; use noindex for thank-you or internal pages.',
  ],
  [
    'meta name="viewport"',
    'width=device-width, initial-scale=1.0',
    'Ensures responsive mobile rendering and signals to Google that the page is mobile-friendly.',
  ],
  [
    'meta charset="UTF-8"',
    'UTF-8',
    'Declares Unicode character encoding so punctuation, accents, Bangla, and emojis never render as garbled text.',
  ],
  [
    'Open Graph & Twitter Cards',
    'og:title, og:description, og:image, twitter:card',
    'Controls the headline, summary, and 1200×630 preview card whenever your link is shared on social apps or chat.',
  ],
];

const ROBOTS_OPTIONS = [
  ['index, follow', 'Default for public pages', 'Allows search engines to index this page and follow its outbound links.'],
  ['noindex, follow', 'Thank-you, login, or filter pages', 'Keeps the page out of search results while still letting crawlers discover links on it.'],
  ['index, nofollow', 'Rare — untrusted link lists', 'Indexes the page itself but asks crawlers not to follow links from the page.'],
  ['noindex, nofollow', 'Private, staging, or thin utility pages', 'Blocks both indexing of the page and following any links on it.'],
];

const IGNORED_TAGS = [
  [
    'meta name="keywords"',
    'Ignored by Google & Bing',
    'Has zero effect on indexing or ranking; skip it completely.',
  ],
  [
    'meta http-equiv="refresh"',
    'Discouraged for redirects',
    'Confusing for users and inconsistent across browsers; use a server-side 301 redirect instead.',
  ],
  [
    'rel="next" and rel="prev"',
    'No longer used by Google',
    'Has no effect on indexing; rely on clean internal links and self-referencing canonicals.',
  ],
  [
    'nositelinkssearchbox',
    'Deprecated',
    'Google retired the sitelinks search box feature, so this directive is no longer needed.',
  ],
];

const ANALYZER_CHECKS = [
  ['Title Tag', 'Checks presence and ideal 30–60 character length'],
  ['Meta Description', 'Checks presence and ideal 110–160 character length'],
  ['Canonical URL', 'Confirms <link rel="canonical"> exists to prevent duplicate URLs'],
  ['Mobile Viewport', 'Confirms responsive viewport meta tag is configured'],
  ['Robots Meta', 'Checks whether indexing is allowed or flags an active noindex'],
  ['Open Graph Tags', 'Verifies og:title, og:description, and og:image are all present'],
  ['Twitter / X Card', 'Verifies twitter:card is configured for X link previews'],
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

export function MetaTagGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/meta-tag-generator`;
    applyPageSeo({
      title: 'Meta Tag Generator & HTML SEO Analyzer | VerdiTools',
      description:
        'Generate clean title, meta description, canonical, robots, Open Graph, and Twitter Card tags—or paste your HTML to run a 7-point SEO meta tag audit locally in your browser.',
      path: '/meta-tag-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Meta Tag Generator & Analyzer',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based SEO meta tag generator and HTML head analyzer for title tags, meta descriptions, canonical links, robots directives, Open Graph, and Twitter Cards.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE_CONFIG.url}/categories#seo`},
            {'@type': 'ListItem', position: 3, name: 'Meta Tag Generator & Analyzer', item: url},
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
              {label: 'SEO Tools', href: '/categories#seo'},
              {label: 'Meta Tag Generator & Analyzer'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Meta Tag Generator &amp; HTML Analyzer
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Generate ready-to-paste SEO, canonical, Open Graph, and Twitter Card tags with live length checks—or switch
            to <strong>Check my HTML</strong> to audit an existing page’s <code>&lt;head&gt;</code> in one click.
          </p>
          <MetaTagGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="meta-tag-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Are SEO Meta Tags (and Which Ones Actually Matter)?</h2>
          <p className="mt-4">
            <strong>Meta tags</strong> are small HTML snippets inside your page’s <code>&lt;head&gt;</code> that tell
            search engines, browsers, and social apps what a page is about, how it should be indexed, and how it should
            look when shared. Visitors never see them on the page itself, yet they decide whether someone clicks your
            link in Google Search or scrolls right past it.
          </p>
          <p className="mt-3">
            Modern SEO comes down to a short list of tags that actually do real work. This tool generates only the
            essential, standards-compliant tags—skipping outdated clutter like <code>meta keywords</code>—and includes a
            built-in HTML analyzer so you can verify your live pages right after publishing.
          </p>
          <Table head={['Tag', 'Target / Value', 'What it does']} rows={ESSENTIAL_TAGS} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Generate or Audit Meta Tags</h2>
          <h3 className={H3}>Option 1: Generate clean tags from scratch</h3>
          <ol className="mt-2 list-decimal space-y-2 pl-5">
            <li>
              Enter your <strong>Page title</strong> (aim for 50–60 chars) and <strong>Meta description</strong> (aim
              for 140–160 chars) while watching the live length indicator beneath each field.
            </li>
            <li>
              Add your full <strong>Page URL</strong> (used for <code>rel=&quot;canonical&quot;</code> and{' '}
              <code>og:url</code>), <strong>Site name</strong>, and 1200×630 <strong>Share image URL</strong>.
            </li>
            <li>
              Choose your <strong>Robots</strong> directive, keep <strong>Add social sharing tags</strong> ticked if you
              want Open Graph and Twitter Cards included, and click <strong>Copy tags</strong> to paste into your{' '}
              <code>&lt;head&gt;</code>.
            </li>
          </ol>

          <h3 className={H3}>Option 2: Check an existing page’s HTML</h3>
          <ol className="mt-2 list-decimal space-y-2 pl-5">
            <li>
              Open any webpage, press <code>Ctrl+U</code> (or right-click → <strong>View Page Source</strong>), and
              copy the <code>&lt;head&gt;...&lt;/head&gt;</code> block.
            </li>
            <li>
              Switch to the <strong>Check my HTML</strong> tab above and paste the markup.
            </li>
            <li>
              Review your 7-point audit report—green means pass, amber highlights length or indexing warnings (like an
              accidental <code>noindex</code>), and red flags missing essentials.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Writing Titles &amp; Meta Descriptions That Earn Clicks</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Give every URL a unique title and description:</strong> Boilerplate titles like “Home” or repeated
              descriptions across dozens of pages invite Google to rewrite them.
            </li>
            <li>
              <strong>Front-load the main topic:</strong> Put your core keyword and value proposition near the start of
              the title and within the first 110 characters of the description so mobile users see the full pitch before
              any truncation.
            </li>
            <li>
              <strong>Write for humans, not keyword lists:</strong> A natural sentence stating what the page delivers
              and who it helps outperforms a stuffed list of phrases every time.
            </li>
            <li>
              <strong>Match what is actually on the page:</strong> Clickbait titles drive quick bounces back to search
              results. Follow{' '}
              <a
                href="https://developers.google.com/search/docs/appearance/title-link"
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
              >
                Google’s title link best practices
              </a>{' '}
              and keep your <code>&lt;title&gt;</code> aligned with your visible <code>&lt;h1&gt;</code>.
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Robots Meta Directives Explained</h2>
          <p className="mt-4">
            A single misplaced <code>noindex</code> tag copied over from a staging site can keep an entire website out
            of Google Search. Pick the right directive for each page type:
          </p>
          <Table head={['Directive', 'When to use', 'Effect on search engines']} rows={ROBOTS_OPTIONS} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Meta Tags You Can Safely Ignore</h2>
          <p className="mt-4">
            Many older SEO checklists still recommend tags that search engines officially ignore or discourage. According
            to{' '}
            <a
              href="https://developers.google.com/search/docs/crawling-indexing/special-tags"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Google Search Central’s supported meta tags documentation
            </a>
            , you can leave these out:
          </p>
          <Table head={['Tag / Attribute', 'Status', 'What to do instead']} rows={IGNORED_TAGS} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>What the Built-In HTML Analyzer Checks</h2>
          <p className="mt-4">
            The <strong>Check my HTML</strong> tab scores your pasted <code>&lt;head&gt;</code> across seven core
            essentials—passing items earn full credit and warnings earn partial credit so you can spot quick wins fast:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {ANALYZER_CHECKS.map(([label, desc]) => (
              <div key={label} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{label}</h3>
                <p className="mt-1 text-sm text-[#374151]">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Complete Your Technical SEO Setup</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>See how your snippet looks on Google desktop &amp; mobile:</strong> Test pixel truncation live in
              the{' '}
              <Link href="/serp-preview" className={LINK}>
                Google SERP Snippet Preview
              </Link>
              .
            </li>
            <li>
              <strong>Fine-tune social share cards:</strong> Customize <code>og:type</code>, image dimensions, and{' '}
              <code>@handle</code> tags with live social previews in the{' '}
              <Link href="/og-twitter-generator" className={LINK}>
                Open Graph &amp; Twitter Card Generator
              </Link>
              .
            </li>
            <li>
              <strong>Add rich results structured data:</strong> Generate JSON-LD for Articles, FAQs, Products, and
              Organizations in the{' '}
              <Link href="/schema-generator" className={LINK}>
                Schema Markup Generator
              </Link>
              .
            </li>
            <li>
              <strong>Guide search engine crawlers:</strong> Build a clean{' '}
              <Link href="/robots-txt-generator" className={LINK}>
                robots.txt
              </Link>{' '}
              and{' '}
              <Link href="/sitemap-generator" className={LINK}>
                XML Sitemap
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Runs in Your Browser</h2>
          <p className="mt-4">
            Both tag generation and HTML analysis run strictly on your own device with zero server uploads. Your
            unreleased landing pages, staging HTML, and SEO copy stay private. Looking for more utilities? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Want to preview your Google search result?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              See exact desktop and mobile SERP truncation before publishing with the SERP Snippet Preview tool.
            </p>
          </div>
          <Link
            href="/serp-preview"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open SERP Preview <ArrowRight size={17} aria-hidden="true" />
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