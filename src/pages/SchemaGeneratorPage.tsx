import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {SchemaGenerator} from '../features/schema-generator/SchemaGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this Schema Markup Generator upload, store, or crawl my website?',
    answer:
      'No. Every JSON-LD snippet is generated 100% locally inside your browser using JavaScript. Your business details, product prices, and draft headlines never leave your device.',
  },
  {
    question: 'Where should I paste the generated JSON-LD <script> block on my page?',
    answer:
      'You can paste the <script type="application/ld+json">...</script> block inside either the <head> or the <body> of the exact HTML page it describes. Placing it in <head> is the most common convention because it keeps structured data neatly separated from your visible layout.',
  },
  {
    question: 'Why does Google recommend JSON-LD over Microdata and RDFa?',
    answer:
      'Google Search supports JSON-LD, Microdata, and RDFa, but recommends JSON-LD because it lives in one clean, standalone <script> block rather than scattering attributes across dozens of HTML tags. That makes it far easier to read, generate dynamically in a CMS or framework, and maintain without breaking markup during a redesign.',
  },
  {
    question: 'Does adding schema markup guarantee rich results or higher rankings?',
    answer:
      'No. Structured data is not a direct ranking lever and never guarantees a rich result. It removes ambiguity so search engines understand your entities, authorship, pricing, and business identity—making eligible pages qualify for enhanced search features when Google decides they fit the query.',
  },
  {
    question: 'Does FAQPage schema still show FAQ dropdowns in Google Search?',
    answer:
      'No—Google permanently retired FAQ rich result dropdowns in Google Search in May 2026. However, FAQPage remains valid Schema.org vocabulary and still provides clean, unambiguous Question/Answer pairs for crawlers, site search, and AI retrieval systems—as long as every question and answer is visibly shown on the page.',
  },
  {
    question: 'Can I mark up details that are not visible to visitors on the page?',
    answer:
      'No. Google’s structured data quality guidelines strictly forbid marking up hidden, irrelevant, or misleading content. Every author name, price, availability status, address, or Q&A in your JSON-LD must match what a human visitor can actually read on that URL.',
  },
  {
    question: 'How should I validate my schema before and after publishing?',
    answer:
      'Use two complementary tools: run Google’s Rich Results Test to check eligibility and errors for Google-supported rich features, and run the Schema Markup Validator (validator.schema.org) to verify broader Schema.org vocabulary compliance. After publishing, inspect the live URL in Google Search Console’s URL Inspection tool.',
  },
  {
    question: 'Can I put more than one schema type on the same page?',
    answer:
      'Yes. For example, a blog post often includes both a BlogPosting block and a BreadcrumbList block, or a homepage may include Organization alongside WebSite. You can place separate <script type="application/ld+json"> blocks on the page or combine them into a JSON array or @graph.',
  },
  {
    question: 'Why does the generated code escape "<" as "\\u003c"?',
    answer:
      'Escaping "<" as "\\u003c" inside JSON-LD is standard security practice: it prevents any text value containing "</script>" from accidentally closing the HTML script tag early while remaining 100% valid JSON for every parser.',
  },
  {
    question: 'Is the Schema Markup Generator free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits on desktop or mobile.',
  },
];

const TYPES_TABLE = [
  [
    'Article / BlogPosting / NewsArticle',
    'Blog posts, tutorials, guides, and news stories',
    'headline, description, image, mainEntityOfPage, author, publisher, datePublished',
    'Clarifies authorship, headline, and publication date for search engines.',
  ],
  [
    'FAQ Page (FAQPage)',
    'Pages with a visible Q&A section',
    'mainEntity array of Question and acceptedAnswer pairs',
    'Cleanly structures visible Q&A content for crawlers and answer engines (Google retired visual FAQ dropdowns in May 2026).',
  ],
  [
    'Organization',
    'Homepage or About page',
    'name, url, logo, email, sameAs (social profiles)',
    'Establishes brand identity and links your official social profiles across the web.',
  ],
  [
    'Local Business',
    'Shop, studio, clinic, or local office pages',
    'name, url, telephone, priceRange, PostalAddress (street, city, country)',
    'Supplies structured NAP (Name, Address, Phone) details for local discovery.',
  ],
  [
    'Product',
    'E-commerce product detail pages',
    'name, description, image, brand, offers (price, priceCurrency, availability)',
    'Enables product pricing and stock availability signals in search results.',
  ],
];

const FORMAT_COMPARE = [
  ['Where it lives', 'Standalone <script type="application/ld+json"> block', 'HTML attributes mixed into visible tags', 'HTML attributes mixed into visible tags'],
  ['Readability', 'High — clean, isolated JSON object', 'Low — scattered across page markup', 'Low — scattered across page markup'],
  ['Maintainability', 'Easy to update without touching layout CSS/HTML', 'Fragile during template redesigns', 'Complex to maintain at scale'],
  ['Google recommendation', 'Recommended format', 'Supported', 'Supported'],
];

const POLICY_RULES = [
  [
    'Match visible content',
    'Every field you include—price, stock status, author, address, or FAQ—must be clearly visible on the page itself.',
  ],
  [
    'Use full absolute URLs',
    'Always use complete https:// URLs for page links, logos, and images (never relative paths like /logo.png), and make sure images are crawlable.',
  ],
  [
    'Put markup on the page it describes',
    'Place Product schema only on individual product pages and LocalBusiness schema on the relevant location or contact page—never site-wide where it does not apply.',
  ],
  [
    'Keep dates and prices accurate',
    'Use ISO 8601 format (YYYY-MM-DD) for dates and 3-letter ISO 4217 currency codes (USD, BDT, EUR) for prices, and update them whenever the page changes.',
  ],
  [
    'Validate before deploying',
    'Test generated snippets in Google’s Rich Results Test and the Schema Markup Validator, then verify live rendering in Google Search Console.',
  ],
];

const USES = [
  [
    'Blog Posts & Editorial Guides',
    'Generate clean BlogPosting or NewsArticle JSON-LD with author, publisher, featured image, and ISO publication date in seconds.',
  ],
  [
    'Brand & Agency Homepages',
    'Publish an Organization block tying your official website, logo, contact email, and verified sameAs social links together.',
  ],
  [
    'Local Shops & Service Businesses',
    'Output structured LocalBusiness markup with your street address, city, ISO country code, phone number, and price range.',
  ],
  [
    'Online Stores & Product Pages',
    'Create Product + Offer JSON-LD with exact currency, price, brand, and live InStock / OutOfStock / PreOrder availability.',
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

export function SchemaGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/schema-generator`;
    applyPageSeo({
      title: 'Schema Markup Generator (JSON-LD) Online Free | VerdiTools',
      description:
        'Generate valid Schema.org JSON-LD markup for Article, BlogPosting, FAQPage, Organization, LocalBusiness, and Product pages with instant copy. Free and 100% private.',
      path: '/schema-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Schema Markup Generator',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based Schema.org JSON-LD generator supporting Article, BlogPosting, NewsArticle, FAQPage, Organization, LocalBusiness, and Product structured data.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE_CONFIG.url}/categories#seo`},
            {'@type': 'ListItem', position: 3, name: 'Schema Markup Generator', item: url},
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
              {label: 'Schema Markup Generator'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Schema Markup Generator (JSON-LD)
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Generate clean, ready-to-paste Schema.org JSON-LD for Article, FAQ Page, Organization, Local Business, and
            Product pages—100% locally in your browser.
          </p>
          <SchemaGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="schema-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is Schema Markup (JSON-LD)?</h2>
          <p className="mt-4">
            <strong>Schema markup</strong> (structured data built on the shared <strong>Schema.org</strong> vocabulary)
            is machine-readable metadata you add to a webpage so search engines do not have to guess what your content
            represents. Instead of inferring whether a number is a price, a phone number, or a date, structured data
            spells out the exact entity and its properties.
          </p>
          <p className="mt-3">
            This generator outputs <strong>JSON-LD</strong>—the format recommended by{' '}
            <a
              href="https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Google Search Central
            </a>
            —already wrapped in a clean <code>&lt;script type=&quot;application/ld+json&quot;&gt;</code> block with empty
            fields omitted automatically so your markup stays concise and error-free.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Generate, Add &amp; Test Schema in 4 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Select the schema type</strong> that matches your page (Article, FAQ Page, Organization, Local
              Business, or Product)—or click <strong>Try sample</strong> to inspect a complete example.
            </li>
            <li>
              <strong>Fill in only accurate, visible details</strong> from your page. Any field you leave blank is
              cleanly omitted from the JSON-LD output.
            </li>
            <li>
              <strong>Click Copy code</strong> and paste the full <code>&lt;script type=&quot;application/ld+json&quot;&gt;</code>{' '}
              block into your page’s <code>&lt;head&gt;</code> (or <code>&lt;body&gt;</code>).
            </li>
            <li>
              <strong>Validate before shipping:</strong> paste your snippet or live URL into Google’s{' '}
              <a
                href="https://search.google.com/test/rich-results"
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
              >
                Rich Results Test
              </a>{' '}
              and the{' '}
              <a
                href="https://validator.schema.org/"
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
              >
                Schema Markup Validator
              </a>{' '}
              to confirm zero syntax or policy issues.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>All 5 Supported Schema Types Explained</h2>
          <Table head={['Schema Type', 'Where to place it', 'Key properties generated', 'What it helps with']} rows={TYPES_TABLE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>JSON-LD vs. Microdata vs. RDFa</h2>
          <p className="mt-4">
            Search engines support three structured data formats, but JSON-LD is the clear standard for modern sites:
          </p>
          <Table head={['Criterion', 'JSON-LD (this tool)', 'Microdata', 'RDFa']} rows={FORMAT_COMPARE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Google Structured Data Quality Guidelines</h2>
          <p className="mt-4">
            Syntax alone is not enough—violating{' '}
            <a
              href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Google’s General Structured Data Guidelines
            </a>{' '}
            can disqualify a page from rich results or trigger a manual action. Follow these five rules on every page:
          </p>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            {POLICY_RULES.map(([title, detail]) => (
              <li key={title}>
                <strong>{title}:</strong> {detail}
              </li>
            ))}
          </ul>
          <h3 className={H3}>Rich Results Test vs. Schema Markup Validator</h3>
          <p className="mt-1.5">
            Run both tools when testing a new template: the <strong>Rich Results Test</strong> checks whether your page
            meets Google’s specific requirements for active rich result features, while the{' '}
            <strong>Schema Markup Validator</strong> validates any Schema.org type—including Organization and FAQPage
            structures that do not have dedicated Google rich result cards.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Where Site Owners &amp; SEOs Use JSON-LD</h2>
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
              <strong>Format or edit complex JSON-LD manually:</strong> Validate and pretty-print any custom JSON-LD
              object in the{' '}
              <Link href="/json-formatter" className={LINK}>
                JSON Formatter &amp; Validator
              </Link>
              .
            </li>
            <li>
              <strong>Generate matching page meta tags:</strong> Create aligned title, description, and canonical tags
              in the{' '}
              <Link href="/meta-tag-generator" className={LINK}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </li>
            <li>
              <strong>Preview your Google listing:</strong> Check desktop and mobile snippet widths in the{' '}
              <Link href="/serp-preview" className={LINK}>
                Google SERP Snippet Preview
              </Link>
              .
            </li>
            <li>
              <strong>Build social share previews:</strong> Generate Open Graph and Twitter/X cards in the{' '}
              <Link href="/og-twitter-generator" className={LINK}>
                Open Graph &amp; Twitter Card Generator
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Built in Your Browser</h2>
          <p className="mt-4">
            Your business details, product pricing, and generated JSON-LD stay strictly on your own device with zero
            server uploads. Looking for more SEO and web utilities? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need Open Graph &amp; Twitter Card tags too?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Design and preview rich link cards for Facebook, LinkedIn, and X—and copy the exact HTML in one click.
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