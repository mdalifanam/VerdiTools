import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {SeoSlugGenerator} from '../features/seo-slug-generator/SeoSlugGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this SEO Slug Generator upload, save, or log my titles?',
    answer:
      'No. Single and bulk slug generation run 100% locally inside your browser using JavaScript. Your upcoming blog titles, product names, and site structure never leave your device.',
  },
  {
    question: 'What is a URL slug?',
    answer:
      'A URL slug is the human-readable last segment of a web address that identifies a specific page—for example, "seo-slug-generator" in https://example.com/seo-slug-generator. Clean slugs tell both visitors and search engines what the page is about before anyone clicks.',
  },
  {
    question: 'Should I use hyphens (-) or underscores (_) in URLs?',
    answer:
      'Always use hyphens (-) for web URLs. Google’s URL Structure Best Practices explicitly recommend hyphens over underscores because hyphens clearly signal word boundaries ("summer-clothing" reads as two words, whereas "summer_clothing" tends to be treated as a single joined string). Underscores are included mainly for file names, database columns, or code identifiers.',
  },
  {
    question: 'How long should an SEO-friendly URL slug be?',
    answer:
      'Aim for roughly 3 to 5 meaningful words (around 30 to 60 characters). Short, focused slugs are easier to scan in Google search breadcrumbs, less likely to get truncated when shared in chat or email, and stay timeless when you update the article later. Use the Max words box above to trim long headlines automatically.',
  },
  {
    question: 'Should I always remove small stop words like "to", "for", or "with"?',
    answer:
      'Removing filler words ("a", "an", "the", "of", "in", "for") usually makes a slug tighter without losing meaning—"the-best-guide-for-beginners" becomes "best-guide-beginners". However, keep small words when they carry essential meaning (for example, "how-to-bake-bread" reads more naturally than "how-bake-bread"). Untick Remove small English words whenever you want every word kept.',
  },
  {
    question: 'Why should URL slugs always be lowercase?',
    answer:
      'URL paths are case-sensitive under RFC 3986 and on most Linux web servers, meaning /SEO-Tips and /seo-tips can be treated as two separate URLs by Googlebot and create duplicate-content issues. Keeping Lowercase enabled guarantees consistent, predictable paths across your entire site.',
  },
  {
    question: 'Can I generate Bangla or accented European slugs?',
    answer:
      'Yes. Accented Latin characters like "café" or "naïve" are automatically normalized to clean ASCII ("cafe", "naive") so they stay easy to type and share. Non-Latin scripts like Bangla, Arabic, and Hindi are preserved intact—just remember that browsers percent-encode non-ASCII characters (like %E0%A6%...) when someone copies the URL from the address bar.',
  },
  {
    question: 'Should I put the year or number of tips (like "2026" or "10-ways") in my slug?',
    answer:
      'Avoid putting years or list counts in evergreen URLs. If you publish "/10-seo-tips-2026" and expand it to 15 tips next year, the URL immediately looks outdated—forcing you to either live with a mismatched slug or set up a 301 redirect. Use an evergreen slug like "/seo-tips" and put the year only in your title and H1.',
  },
  {
    question: 'Should I change the slugs of old pages that are already indexed?',
    answer:
      'Only if the current URL is genuinely broken or misleading. Google’s documentation makes clear that you do not need to rename already-indexed pages just to swap underscores for hyphens or strip a stop word. If you do change a live slug, always put a permanent 301 redirect from the old URL to the new one, and update internal links, canonical tags, and your XML sitemap.',
  },
  {
    question: 'Can I convert dozens of titles into slugs at the same time?',
    answer:
      'Yes. Paste your titles one per line into the box above (even straight from a Google Sheets or Excel column). Each line outputs its own clean slug along with live word and character counts, and you can copy individual slugs or click Copy all slugs to paste the full list back into your spreadsheet.',
  },
];

const OPTION_ROWS = [
  [
    'Separator (- or _)',
    'Hyphen (-)',
    'Google recommends hyphens for URLs; switch to underscore (_) only for code keys or file names.',
  ],
  [
    'Max words',
    'All (no limit)',
    'Caps each slug at N words (for example, 4 or 5) to trim long blog headlines automatically.',
  ],
  [
    'Remove small English words',
    'On by default',
    'Strips common filler stop words (a, an, the, of, for, in, on, with, to) while keeping at least one word.',
  ],
  [
    'Lowercase',
    'On by default',
    'Converts all letters to lowercase so case-sensitive servers never create duplicate URL variants.',
  ],
];

const EXAMPLES_TABLE = [
  [
    '10 Easy Bread Recipes for Beginners in 2026',
    'easy-bread-recipes-beginners',
    'Drops list count, year, and filler words for a timeless, readable URL.',
  ],
  [
    'The Best Free Word Counter & Readability Tools',
    'best-free-word-counter-readability-tools',
    'Converts "&" cleanly and strips leading "The" without losing core terms.',
  ],
  [
    'Café Menu: Crème Brûlée & Espresso Guide!',
    'cafe-menu-creme-brulee-espresso-guide',
    'Normalizes accented Latin characters (é, è, û) and removes punctuation.',
  ],
  [
    'Guest Posting Outreach Checklist for SEO Agencies',
    'guest-posting-outreach-checklist-seo-agencies',
    'Clear, descriptive keywords separated by hyphens.',
  ],
];

const GOOD_VS_BAD = [
  ['Word separator', '/summer-clothing', '/summer_clothing  or  /summerclothing', 'Hyphens mark word boundaries clearly for humans and crawlers'],
  ['Capitalization', '/seo-slug-generator', '/SEO-Slug-Generator', 'Lowercase avoids case-sensitive duplicate URLs'],
  ['Readability', '/how-to-bake-bread', '/post?id=4827&cat=9', 'Descriptive words tell visitors what to expect before clicking'],
  ['Evergreen longevity', '/best-budget-laptops', '/2026/03/top-7-best-budget-laptops-2026', 'Skipping dates and numbers lets you refresh content without redirects'],
  ['Special characters', '/coffee-and-tea', '/coffee-&-tea!?', 'Punctuation and spaces break links or turn into messy %XX codes'],
];

const RENAME_CHECKLIST = [
  [
    '1. Add a 301 permanent redirect',
    'Point the exact old URL directly to the new URL in one hop so visitors, bookmarks, and backlinks transfer cleanly.',
  ],
  [
    '2. Update all internal links',
    'Replace old links in your navigation, articles, and footer so users and Googlebot hit the new HTTP 200 URL directly.',
  ],
  [
    '3. Update self-referencing canonicals',
    'Confirm the new page’s <link rel="canonical"> points to the new URL, not the retired slug.',
  ],
  [
    '4. Refresh your XML sitemap',
    'Remove the old redirecting URL from sitemap.xml and add the new canonical URL.',
  ],
  [
    '5. Test the redirect chain',
    'Verify the old URL returns a single 301 → 200 with zero chains or loops before calling the move done.',
  ],
];

const USES = [
  [
    'WordPress, Webflow & CMS Publishing',
    'Generate tight, keyword-focused permalinks before hitting Publish instead of accepting auto-generated 12-word slugs packed with stop words.',
  ],
  [
    'Bulk Content & E-Commerce Imports',
    'Paste a whole spreadsheet column of 50 product titles or blog headlines, set Max words to 5, and click Copy all slugs to paste straight back into CSV or Sheets.',
  ],
  [
    'Programmatic SEO & Static Site Routes',
    'Create clean, lowercase, accent-free filenames and route slugs for Markdown posts, Next.js/Astro pages, and image filenames.',
  ],
  [
    'Bilingual & Multilingual Sites',
    'Normalize European accents into clean ASCII or preserve Bangla and other Unicode scripts when targeting local-language searchers.',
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

export function SeoSlugGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/seo-slug-generator`;
    applyPageSeo({
      title: 'SEO Slug Generator (Single & Bulk URL Slug Maker) | VerdiTools',
      description:
        'Convert single titles or bulk lists into clean, lowercase, hyphenated SEO URL slugs. Strips accents, punctuation, and optional stop words with max-word control—100% private.',
      path: '/seo-slug-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools SEO Slug Generator',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based single and bulk SEO URL slug generator supporting hyphens or underscores, stop-word removal, accent normalization, max word count, and Unicode scripts.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE_CONFIG.url}/categories#seo`},
            {'@type': 'ListItem', position: 3, name: 'SEO Slug Generator', item: url},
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
              {label: 'SEO Slug Generator'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            SEO Slug Generator (Single &amp; Bulk)
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Turn one headline—or a whole list of titles—into clean, lowercase, hyphenated URL slugs with automatic
            accent normalization, optional stop-word removal, and live word/character counts.
          </p>
          <SeoSlugGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="slug-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is an SEO URL Slug?</h2>
          <p className="mt-4">
            A <strong>URL slug</strong> is the readable part at the end of a web address that names a specific page—for
            example, <code>/word-counter</code> or <code>/best-espresso-grinders</code>. Compared to raw database IDs
            like <code>?p=4827</code>, a clean slug immediately tells visitors, social media apps, and search engines
            what sits behind the link.
          </p>
          <p className="mt-3">
            This <strong>SEO Slug Generator</strong> converts single titles or bulk lists line by line right inside your
            browser. It strips stray punctuation, converts accented Latin letters (<code>é</code> → <code>e</code>),
            replaces spaces with hyphens, optionally removes English stop words, and lets you cap word count so every
            slug stays concise.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Generate Clean Slugs in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Type or paste your titles</strong> into the box above—one title per line for bulk mode (or click{' '}
              <strong>Try sample</strong> to test with three headlines).
            </li>
            <li>
              <strong>Adjust options if needed:</strong> keep <strong>Hyphen (-)</strong> and{' '}
              <strong>Lowercase</strong> active for standard SEO URLs, optionally set <strong>Max words</strong> (such
              as 4 or 5), and toggle <strong>Remove small English words</strong> to taste.
            </li>
            <li>
              <strong>Copy one or all slugs:</strong> click <strong>Copy</strong> beside any row, or press{' '}
              <strong>Copy all slugs</strong> to copy the full batch in one click.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Slug Options Explained</h2>
          <Table head={['Option', 'Default', 'What it controls']} rows={OPTION_ROWS} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Before &amp; After Slug Examples</h2>
          <p className="mt-4">
            Notice how long headlines full of punctuation, accents, and filler words turn into crisp, scannable URLs:
          </p>
          <Table head={['Original title', 'Clean SEO slug', 'Why it works']} rows={EXAMPLES_TABLE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Google URL Structure Best Practices</h2>
          <p className="mt-4">
            Following{' '}
            <a
              href="https://developers.google.com/search/docs/crawling-indexing/url-structure"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Google Search Central’s URL Structure Best Practices
            </a>{' '}
            keeps your site clean, crawlable, and easy to maintain for years:
          </p>
          <Table head={['Rule', 'Use this', 'Avoid this', 'Why']} rows={GOOD_VS_BAD} />
          <h3 className={H3}>Non-English &amp; Bangla URL slugs</h3>
          <p className="mt-1.5">
            Google supports words in your audience’s own language (such as Bangla, Arabic, or Japanese) inside URLs—just
            be sure links use standard UTF-8 percent-encoding in HTML <code>href</code> attributes. If you prefer
            shorter ASCII links that stay clean when pasted into chat apps or spreadsheets, transliterate the Bangla
            title into Latin letters before generating the slug.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>When Should You Change an Existing URL Slug?</h2>
          <p className="mt-4">
            The best URL slug is a <strong>stable</strong> one. If a page is already indexed and earning traffic, leave
            its URL alone unless the old slug is genuinely broken or misleading—minor tidiness like removing a stop word
            is rarely worth the risk of temporary ranking fluctuations.
          </p>
          <p className="mt-3">When you genuinely must rename a live URL, follow this 5-step checklist every time:</p>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            {RENAME_CHECKLIST.map(([title, detail]) => (
              <li key={title}>
                <strong>{title}:</strong> {detail}
              </li>
            ))}
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Where Site Owners &amp; Developers Use This Tool</h2>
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
          <h2 className={H2}>Pair With Other On-Page &amp; Technical SEO Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>See how your new slug looks in Google breadcrumbs:</strong> Preview mobile and desktop listings in
              the{' '}
              <Link href="/serp-preview" className={LINK}>
                Google SERP Snippet Preview
              </Link>
              .
            </li>
            <li>
              <strong>Add your new URLs to your sitemap:</strong> Build a clean <code>sitemap.xml</code> in the{' '}
              <Link href="/sitemap-generator" className={LINK}>
                XML Sitemap Generator
              </Link>
              .
            </li>
            <li>
              <strong>Renamed an existing slug?</strong> Confirm your 301 redirect lands cleanly in one hop with the{' '}
              <Link href="/redirect-checker" className={LINK}>
                Redirect Checker
              </Link>
              .
            </li>
            <li>
              <strong>Encoding Bangla or non-ASCII slugs for HTML links?</strong> Percent-encode paths safely in the{' '}
              <Link href="/url-encoder" className={LINK}>
                URL Encoder &amp; Decoder
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Generated in Your Browser</h2>
          <p className="mt-4">
            Every title and generated slug stays strictly on your own device with zero server uploads. Plan upcoming
            product launches, content calendars, and site migrations privately. Looking for more utilities? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Want to preview your new URL in Google Search?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              See how your slug breadcrumb, title tag, and meta description look on mobile and desktop SERPs.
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