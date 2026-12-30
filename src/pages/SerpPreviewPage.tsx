import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {SerpPreview} from '../features/serp-preview/SerpPreview';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this SERP Preview tool upload, save, or crawl my page?',
    answer:
      'No. The preview, pixel-width meters, keyword bolding, and HTML tag output all run 100% locally inside your browser using JavaScript. Nothing you type is sent to a server or stored.',
  },
  {
    question: 'Why does this tool measure pixels instead of just counting characters?',
    answer:
      'Google truncates search titles and meta descriptions by rendered pixel width in Arial, not by a fixed character count. Wide characters like "W", "M", and ALL CAPS take roughly two to three times as much horizontal space as narrow letters like "i", "l", or "1". Two 58-character titles can look completely different in search—one fits cleanly while the other gets cut off with "…".',
  },
  {
    question: 'What are the safe pixel and character limits for Google on desktop and mobile?',
    answer:
      'For titles, aim for 50–60 characters and stay under about 580px on desktop (and ~540px on mobile). For meta descriptions, desktop usually displays up to ~920px (about 145–160 characters), while mobile cuts off much earlier at ~680px (about 110–120 characters). Front-loading your core value in the first 110 characters ensures your pitch stays intact on both devices.',
  },
  {
    question: 'How does adding a publish date affect my meta description length?',
    answer:
      'When Google displays a publication or update date in front of your snippet (such as "Dec 25, 2026 — "), that prefix takes roughly 80 to 110 pixels (around 15 to 18 characters) out of your description budget. Typing an optional date into the Date field above automatically adds that width to the Description pixel meter so you can trim accordingly.',
  },
  {
    question: 'Is this SERP preview pixel-for-pixel identical to live Google Search?',
    answer:
      'No simulator is 100% identical to every live search result. Google continuously tests font sizes, line heights, site icons, and mobile card layouts, and non-Latin scripts render with different character widths. Treat the preview and meters as a reliable safety guide—leaving a small buffer below the maximum pixel bar keeps your snippets safe.',
  },
  {
    question: 'Why does Google sometimes rewrite my title tag or meta description?',
    answer:
      'Google treats your <title> and meta description as strong suggestions, not strict commands. It often rewrites titles that are stuffed with keywords, duplicated across pages, overly long, or out of sync with your visible <h1>. For descriptions, Google frequently pulls a sentence directly from your page body if that sentence answers a specific long-tail query more directly.',
  },
  {
    question: 'Does entering a Search keyword improve my ranking?',
    answer:
      'Typing a phrase into the Search keyword field only simulates how Google bolds matching search terms inside your snippet so you can check visual scannability. Bolding draws a searcher’s eye and can lift click-through rate (CTR), though meta descriptions themselves are not a direct ranking signal.',
  },
  {
    question: 'Can I set a separate title or meta description just for mobile?',
    answer:
      'No. A webpage has one <title> tag and one <meta name="description"> tag shared across both desktop and mobile. The best approach is to toggle Mobile first (selected by default here) to confirm your main point fits inside ~680px, then toggle Desktop to verify the full line reads smoothly.',
  },
  {
    question: 'Does clicking Copy HTML tags update my live Google search result?',
    answer:
      'No. Copy HTML tags gives you clean <title>, <meta name="description">, and <link rel="canonical"> markup to paste into your page’s <head> (or copy into your CMS SEO fields). Google will update your search snippet the next time it crawls and re-indexes the page.',
  },
  {
    question: 'Is the SERP Snippet Preview tool free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits on desktop or mobile.',
  },
];

const LIMIT_TABLE = [
  ['SEO Title (Desktop)', '~580 px', '50 – 60 characters', 'Single line (~20px Arial); keep your brand name short at the end'],
  ['SEO Title (Mobile)', '~540 px', '50 – 55 characters', 'Wraps up to 2 lines (~18px Arial), but long titles still truncate'],
  ['Meta Description (Desktop)', '~920 px', '140 – 160 characters', 'Two lines (~14px Arial); drops by ~15–18 chars when a date shows'],
  ['Meta Description (Mobile)', '~680 px', '110 – 120 characters', 'Much tighter than desktop—front-load your core message early'],
];

const REWRITE_CAUSES = [
  [
    'Title exceeds pixel width',
    'Google cuts the end with “…” or swaps in your shorter <h1> heading.',
    'Keep titles under ~580px and put the main topic before the separator.',
  ],
  [
    'Title and H1 disagree',
    'Google may replace your <title> with the visible <h1> or anchor text.',
    'Align your <title> closely with your page’s main <h1> headline.',
  ],
  [
    'Keyword stuffing or repeated pipes',
    'Lists like “Shoes | Buy Shoes | Cheap Shoes” get rewritten cleanly by Google.',
    'Write one natural, descriptive phrase per page with at most one brand separator.',
  ],
  [
    'Generic or duplicate descriptions',
    'Identical boilerplate across pages causes Google to pull random body sentences.',
    'Write a specific summary for each important URL stating what visitors get.',
  ],
];

const USES = [
  [
    'Preventing Awkward Mid-Word Cuts',
    'Catch titles that cut off right before a key differentiator (“Free”, “2026”, or your brand name) before you hit publish.',
  ],
  [
    'Checking Mobile Snippets First',
    'Most searches happen on phones where descriptions only get ~680px. Previewing Mobile view first keeps your call to action visible.',
  ],
  [
    'Testing Keyword Bolding & Visual Scannability',
    'Enter your target search query to see where bold text lands in the preview and make sure the snippet stands out in a crowded results page.',
  ],
  [
    'Planning Blog Posts With Dates',
    'Add a publish date like “Dec 25, 2026” to see how much space the date prefix eats from your description on articles, reviews, and news pages.',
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

export function SerpPreviewPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/serp-preview`;
    applyPageSeo({
      title: 'Google SERP Snippet Preview Tool (Desktop & Mobile) | VerdiTools',
      description:
        'Preview how your SEO title, URL breadcrumb, date, and meta description appear on Google mobile and desktop results with live pixel-width meters and keyword bolding.',
      path: '/serp-preview',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools SERP Snippet Preview',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based Google SERP snippet preview tool with mobile and desktop views, live pixel-width meters, keyword bolding, date prefix budgeting, and HTML tag export.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE_CONFIG.url}/categories#seo`},
            {'@type': 'ListItem', position: 3, name: 'SERP Snippet Preview', item: url},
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
              {label: 'SERP Snippet Preview'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Google SERP Snippet Preview Tool
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Preview your title tag, URL breadcrumb, publish date, and meta description on mobile and desktop search
            results—with live pixel-width meters and keyword bolding.
          </p>
          <SerpPreview />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="serp-preview-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is a SERP Snippet Preview Tool?</h2>
          <p className="mt-4">
            A <strong>SERP</strong> (Search Engine Results Page) snippet is the first thing a searcher sees before they
            ever land on your website: your site name, URL breadcrumb, blue clickable title link, and two-line
            description. Even if you rank in the top three, a truncated headline or vague description leaves clicks on
            the table.
          </p>
          <p className="mt-3">
            This <strong>SERP Snippet Preview</strong> simulates how your listing appears on both{' '}
            <strong>Mobile</strong> and <strong>Desktop</strong> Google results in real time. Instead of relying on a
            rough character count alone, it estimates rendered pixel widths in Arial, accounts for an optional publish
            date, bolds your target search keyword, and lets you copy ready-to-paste HTML tags in one click.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Preview &amp; Optimize Your Snippet in 4 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Enter your SEO title, meta description, and Page URL</strong> (or click{' '}
              <strong>Try sample</strong> to see a complete listing right away).
            </li>
            <li>
              <strong>Add optional context:</strong> type your <strong>Site name</strong>, a{' '}
              <strong>Search keyword</strong> to see how Google bolds matching terms, and a <strong>Date</strong> if
              your page is a blog post or news article.
            </li>
            <li>
              <strong>Check Mobile first, then Desktop</strong> using the device toggle, and watch the green pixel bars
              to make sure neither line turns amber.
            </li>
            <li>
              <strong>Click Copy HTML tags</strong> to grab your <code>&lt;title&gt;</code>,{' '}
              <code>&lt;meta name=&quot;description&quot;&gt;</code>, and <code>&lt;link rel=&quot;canonical&quot;&gt;</code>{' '}
              tags ready for your page’s <code>&lt;head&gt;</code>.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Google Title &amp; Description Pixel Limits (Desktop vs. Mobile)</h2>
          <p className="mt-4">
            Google does not publish hard character limits—it trims snippets whenever text runs out of horizontal space
            on the screen. These pixel ranges are the reliable benchmarks built into this tool:
          </p>
          <Table head={['Element', 'Pixel budget', 'Rough character range', 'Practical tip']} rows={LIMIT_TABLE} />
          <h3 className={H3}>Why pixels beat character counts</h3>
          <p className="mt-1.5">
            In 20px Arial, a capital <code>W</code> or <code>M</code> is nearly three times wider than a lowercase{' '}
            <code>i</code> or <code>l</code>. A 58-character title written in ALL CAPS can get chopped off early, while
            a 62-character title in clean sentence case often fits with room to spare. Watching the pixel meter catches
            that difference immediately.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Why Google Rewrites Titles &amp; Descriptions (and How to Reduce It)</h2>
          <p className="mt-4">
            Even well-crafted snippets are sometimes rewritten by Google to match a specific search query—see{' '}
            <a
              href="https://developers.google.com/search/docs/appearance/snippet"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Google’s official snippet documentation
            </a>
            . Avoiding these four common triggers gives your chosen wording the best chance of appearing as written:
          </p>
          <Table head={['Common trigger', 'What Google does', 'How to fix it']} rows={REWRITE_CAUSES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Practical Tips for Higher Click-Through Rates (CTR)</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Front-load the answer or benefit:</strong> Put your primary topic in the first 35 characters of
              the title and your strongest benefit in the first 110 characters of the description so mobile truncation
              never hides your pitch.
            </li>
            <li>
              <strong>Use clean, readable URL slugs:</strong> Google turns path segments into breadcrumbs (like{' '}
              <code>example.com › guides › seo-basics</code>). Short, descriptive slugs look far more trustworthy than{' '}
              <code>?p=4821</code>.
            </li>
            <li>
              <strong>Place your brand at the end:</strong> Formatting titles as <code>Topic | Brand</code> ensures
              that if a narrow screen trims the tail, the topic still stays intact.
            </li>
            <li>
              <strong>Include concrete specifics:</strong> Real details (“Free”, “No sign-up”, “Desktop &amp; Mobile”,
              or a specific year when relevant) outperform vague filler like “Best ultimate guide ever”.
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>When to Use a SERP Snippet Preview</h2>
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
          <h2 className={H2}>Pair With Other On-Page SEO Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Need full meta + social tags?</strong> Generate viewport, robots, canonical, Open Graph, and
              Twitter tags—or audit an existing page—in the{' '}
              <Link href="/meta-tag-generator" className={LINK}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </li>
            <li>
              <strong>Craft a clean breadcrumb URL:</strong> Turn your headline into a short, keyword-friendly slug in
              the{' '}
              <Link href="/seo-slug-generator" className={LINK}>
                SEO Slug Generator
              </Link>
              .
            </li>
            <li>
              <strong>Preview Facebook, LinkedIn &amp; X share cards:</strong> Build rich social cards in the{' '}
              <Link href="/og-twitter-generator" className={LINK}>
                Open Graph &amp; Twitter Card Generator
              </Link>
              .
            </li>
            <li>
              <strong>Check keyword usage in your article:</strong> Audit 1-, 2-, and 3-word phrase frequency in the{' '}
              <Link href="/keyword-density" className={LINK}>
                Keyword Density Checker
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Runs in Your Browser</h2>
          <p className="mt-4">
            Every preview, pixel calculation, and HTML tag export runs strictly on your own device with zero server
            uploads. Draft and refine upcoming launches, client campaigns, and landing pages privately. Looking for
            more utilities? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need full Open Graph &amp; Twitter cards too?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Preview how your link looks when shared on Facebook, LinkedIn, and X—and copy the exact meta tags.
            </p>
          </div>
          <Link
            href="/og-twitter-generator"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open OG &amp; Twitter Generator <ArrowRight size={17} aria-hidden="true" />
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