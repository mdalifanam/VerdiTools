import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {SitemapGenerator} from '../features/sitemap-generator/SitemapGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this XML Sitemap Generator crawl my website or upload my URLs?',
    answer:
      'No. It does not crawl external sites and never sends your URLs to a server. You paste your page paths or full URLs, and the tool builds, deduplicates, and XML-escapes your sitemap.xml 100% locally inside your browser.',
  },
  {
    question: 'Where should I upload sitemap.xml on my website?',
    answer:
      'Upload it to the root directory of your domain so it loads at https://example.com/sitemap.xml. Unless you submit a sitemap manually through Google Search Console, a sitemap only applies to URLs inside its own directory and subdirectories—placing it at the root covers your entire site.',
  },
  {
    question: 'Do Google and Bing actually use <priority> and <changefreq>?',
    answer:
      'No. Both Google and Bing have confirmed they ignore <priority> and <changefreq> completely. You can leave both set to "Leave out" for a cleaner, smaller XML file, and only enable them if a legacy tool or client checklist specifically asks for them.',
  },
  {
    question: 'When should I include the <lastmod> date?',
    answer:
      'Google and Bing both use <lastmod> to schedule recrawls—but only when the dates are consistently and verifiably accurate. Include <lastmod> (in YYYY-MM-DD format) when it reflects a real, significant update to main content, structured data, or links. Never stamp every unchanged page with today’s date on every deploy, or search engines will stop trusting your lastmod signal.',
  },
  {
    question: 'How many URLs can a single XML sitemap contain?',
    answer:
      'Under the sitemaps.org protocol, a single sitemap file is limited to 50,000 URLs and 50 MB uncompressed (52,428,800 bytes). If your site grows past either limit, split your URLs across multiple sitemaps (such as sitemap-posts.xml and sitemap-products.xml) and list them inside a single Sitemap Index file.',
  },
  {
    question: 'Does submitting a sitemap guarantee that Google will index every URL?',
    answer:
      'No. An XML sitemap helps search engines discover your canonical URLs faster and track coverage in Search Console, but indexing still depends on content quality, internal linking, and whether each page returns HTTP 200 without a noindex tag.',
  },
  {
    question: 'Can I paste relative paths like /about and /contact instead of full URLs?',
    answer:
      'Yes. Enter your Website address (for example, https://example.com) in the top box, then paste relative paths like /, /about, and /contact one per line. The generator resolves every path into a fully-qualified absolute https:// URL, removes duplicate entries, and skips invalid lines automatically.',
  },
  {
    question: 'Which URLs should I leave OUT of my sitemap.xml?',
    answer:
      'Keep your sitemap strictly limited to clean, canonical, indexable URLs that return HTTP 200 OK. Leave out 301/302 redirecting URLs, 404/410 error pages, noindex pages, login/checkout pages, duplicate query-parameter URLs, and paths blocked in robots.txt.',
  },
  {
    question: 'Does the order of URLs inside sitemap.xml matter for SEO?',
    answer:
      'No. Google explicitly states that URL order inside an XML sitemap does not affect crawling priority or rankings. Grouping URLs logically (or splitting large sites by section) only helps you monitor indexing cleanly in Search Console.',
  },
  {
    question: 'Is the XML Sitemap Generator free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no URL-count paywalls on desktop or mobile.',
  },
];

const TAGS_TABLE = [
  [
    '<loc>',
    'Required',
    'Used by all engines',
    'Full absolute canonical URL (including https://) under 2,048 characters; special chars like & are XML-escaped.',
  ],
  [
    '<lastmod>',
    'Optional',
    'Used by Google & Bing',
    'W3C date (YYYY-MM-DD) of the last significant content update. Only include when genuinely accurate.',
  ],
  [
    '<changefreq>',
    'Optional',
    'Ignored by Google & Bing',
    'Legacy hint (daily, weekly, monthly). Safe to leave out for cleaner, smaller sitemaps.',
  ],
  [
    '<priority>',
    'Optional',
    'Ignored by Google & Bing',
    'Self-assigned 0.0–1.0 weight. Does not affect rankings or crawl order; safe to leave out.',
  ],
];

const PROTOCOL_LIMITS = [
  ['Max URLs per sitemap file', '50,000 URLs', 'Split larger sites across multiple sitemaps + a Sitemap Index'],
  ['Max uncompressed file size', '50 MB (52,428,800 bytes)', 'You can gzip-compress to sitemap.xml.gz; the 50 MB limit is uncompressed'],
  ['Character encoding', 'UTF-8', 'Required by protocol; non-ASCII URLs must be properly UTF-8 / percent-encoded'],
  ['URL format', 'Fully-qualified absolute URL', 'Always include https:// and exact canonical host (www vs. non-www)'],
  ['Sitemap Index limit', 'Up to 50,000 child sitemaps', 'Lets large sites organize sitemaps by section (blog, products, tools)'],
];

const HYGIENE_TABLE = [
  [
    'Canonical, indexable HTTP 200 pages',
    'Include',
    'Every entry should be the exact final URL you want appearing in Google Search.',
  ],
  [
    '301 / 302 redirecting URLs',
    'Exclude',
    'List only the final destination URL so crawlers do not waste hops on redirects.',
  ],
  [
    '404 / 410 broken or 5xx error pages',
    'Exclude',
    'Broken URLs in a sitemap trigger Search Console errors and waste crawl budget.',
  ],
  [
    'Pages with meta noindex or blocked by robots.txt',
    'Exclude',
    'Sends contradictory signals ("index this" in sitemap vs. "do not index" on the page).',
  ],
  [
    'Duplicate filter, sort, or UTM parameter URLs',
    'Exclude',
    'Keep only the clean canonical version without ?utm_source= or ?sort= parameters.',
  ],
];

const USES = [
  [
    'Static Sites & Custom HTML/React Projects',
    'Paste your routes (/, /about, /pricing, /tools) with your base domain and download a clean, UTF-8 sitemap.xml ready for your public/ folder.',
  ],
  [
    'New Websites Launching From Scratch',
    'Give Googlebot and Bingbot a complete map of your pages on day one—especially when your new domain has few external backlinks yet.',
  ],
  [
    'Auditing & Cleaning Existing URL Lists',
    'Drop a raw list of URLs into the box and let the tool strip duplicates, flag malformed lines, and escape XML characters like & automatically.',
  ],
  [
    'Section-Specific Child Sitemaps',
    'Build focused sitemaps for key landing pages or documentation folders so you can track their indexing rate separately in Google Search Console.',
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

export function SitemapGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/sitemap-generator`;
    applyPageSeo({
      title: 'Free XML Sitemap Generator Online (sitemap.xml) | VerdiTools',
      description:
        'Turn a list of URLs or relative paths into a clean, UTF-8 sitemap.xml with automatic deduplication, XML escaping, and optional lastmod dates. Free and 100% private in your browser.',
      path: '/sitemap-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools XML Sitemap Generator',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based XML sitemap generator that converts page paths or full URLs into a standards-compliant UTF-8 sitemap.xml with deduplication and instant download.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE_CONFIG.url}/categories#seo`},
            {'@type': 'ListItem', position: 3, name: 'XML Sitemap Generator', item: url},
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
              {label: 'XML Sitemap Generator'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Free XML Sitemap Generator
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Paste your page paths or full URLs to generate a clean, deduplicated, standards-compliant{' '}
            <code>sitemap.xml</code>—ready to download and submit to Google Search Console and Bing Webmaster Tools.
          </p>
          <SitemapGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="sitemap-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is an XML Sitemap (and Why Does It Matter)?</h2>
          <p className="mt-4">
            An <strong>XML sitemap</strong> (defined by the{' '}
            <a
              href="https://www.sitemaps.org/protocol.html"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              sitemaps.org protocol
            </a>
            ) is a structured XML file listing the canonical pages you want search engines to discover and crawl. While
            Googlebot finds most pages by following internal links, a sitemap acts as a direct roadmap—especially useful
            for new sites, large sites, deep pages with few internal links, and sites that publish or update pages
            frequently.
          </p>
          <p className="mt-3">
            Paste either relative paths (like <code>/about</code>) paired with your domain or full <code>https://</code>{' '}
            URLs above. The generator resolves each entry into an absolute URL, strips duplicates, skips invalid lines,
            escapes XML entities automatically, and builds a UTF-8 <code>sitemap.xml</code> live in your browser.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Create, Upload &amp; Submit Your Sitemap</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Enter your Website address</strong> (for example, <code>https://example.com</code>) and paste one
              page path or full URL per line (or click <strong>Try sample</strong> to preview the structure).
            </li>
            <li>
              <strong>Choose optional tags:</strong> tick <strong>Add last modified date</strong> only if the date
              accurately reflects when those pages were meaningfully updated. You can leave{' '}
              <strong>Change frequency</strong> and <strong>Priority</strong> set to <em>Leave out</em>.
            </li>
            <li>
              <strong>Download and upload:</strong> click <strong>Download sitemap.xml</strong> and upload the file to
              your site’s root folder so it is reachable at <code>https://yourdomain.com/sitemap.xml</code>.
            </li>
            <li>
              <strong>Notify search engines:</strong> add <code>Sitemap: https://yourdomain.com/sitemap.xml</code> to
              your <code>robots.txt</code> file, then submit the sitemap URL in{' '}
              <strong>Google Search Console → Sitemaps</strong> and <strong>Bing Webmaster Tools</strong>.
            </li>
          </ol>
          <p className="mt-4 text-sm text-[#374151]">
            For Google’s full specification, see{' '}
            <a
              href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Google Search Central’s Build and Submit a Sitemap guide
            </a>
            .
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>XML Sitemap Tags: What Search Engines Actually Use</h2>
          <p className="mt-4">
            Every <code>&lt;url&gt;</code> entry in the sitemaps.org protocol can hold up to four tags, but modern
            search engines only pay attention to two of them:
          </p>
          <Table head={['XML Tag', 'Protocol', 'Search engine support', 'Best practice']} rows={TAGS_TABLE} />
          <h3 className={H3}>Getting &lt;lastmod&gt; right</h3>
          <p className="mt-1.5">
            Both Google and Bing read <code>&lt;lastmod&gt;</code> when deciding what to recrawl, provided the dates are
            honest. Update <code>&lt;lastmod&gt;</code> when you change the main body copy, structured data, or key
            links—not for minor footer copyright bumps or automated site rebuilds.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Sitemap Size Limits &amp; Technical Requirements</h2>
          <Table head={['Requirement', 'Limit / Rule', 'Notes']} rows={PROTOCOL_LIMITS} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Sitemap Hygiene: What to Include vs. Exclude</h2>
          <p className="mt-4">
            A sitemap is a declaration of your <strong>canonical, indexable pages</strong>. Including broken,
            redirected, or noindexed URLs creates noisy warnings in Search Console:
          </p>
          <Table head={['URL type', 'Action', 'Why']} rows={HYGIENE_TABLE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>When to Use a Browser Sitemap Generator</h2>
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
          <h2 className={H2}>Pair With Other Technical SEO Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Reference your sitemap in robots.txt:</strong> Add the <code>Sitemap:</code> line cleanly with the{' '}
              <Link href="/robots-txt-generator" className={LINK}>
                Robots.txt Generator
              </Link>
              .
            </li>
            <li>
              <strong>Make sure listed URLs do not redirect:</strong> Check every important URL returns HTTP 200 (not
              301/302) in the{' '}
              <Link href="/redirect-checker" className={LINK}>
                Redirect Checker
              </Link>
              .
            </li>
            <li>
              <strong>Inspect or format an existing sitemap:</strong> Validate well-formedness and beautify compressed
              XML in the{' '}
              <Link href="/xml-formatter" className={LINK}>
                XML Formatter &amp; Validator
              </Link>
              .
            </li>
            <li>
              <strong>Write matching canonical &amp; meta tags:</strong> Generate aligned <code>rel=&quot;canonical&quot;</code>{' '}
              and title tags in the{' '}
              <Link href="/meta-tag-generator" className={LINK}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Built in Your Browser</h2>
          <p className="mt-4">
            Your URL list and generated <code>sitemap.xml</code> never leave your device. Everything runs locally in
            browser JavaScript with zero server uploads or tracking. Looking for more SEO and web tools? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Ready to link your sitemap in robots.txt?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Generate a clean RFC 9309 robots.txt file pointing search engines straight to your new sitemap.xml.
            </p>
          </div>
          <Link
            href="/robots-txt-generator"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open Robots.txt Generator <ArrowRight size={17} aria-hidden="true" />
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