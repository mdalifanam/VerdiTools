import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {RobotsTxtGenerator} from '../features/robots-txt-generator/RobotsTxtGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this Robots.txt Generator upload, store, or inspect my website?',
    answer:
      'No. Your robots.txt file is generated 100% locally inside your browser using JavaScript. Nothing you enter is uploaded, logged, or stored on any server.',
  },
  {
    question: 'Where do I upload robots.txt, and do subdomains need their own file?',
    answer:
      'Upload the file to the top-level root directory of your domain so it loads at https://example.com/robots.txt (all lowercase). Under RFC 9309, rules apply strictly to the exact host, protocol (http vs. https), and port—so blog.example.com and shop.example.com each need their own /robots.txt, and a file placed inside a subfolder like /blog/robots.txt is ignored completely.',
  },
  {
    question: 'Does Disallow in robots.txt remove a page from Google Search?',
    answer:
      'No. Disallow stops Googlebot from crawling the URL, but if other pages link to it, Google can still index the bare URL (often showing "No information is available for this page"). To reliably keep a page out of Google Search, leave it crawlable and add a <meta name="robots" content="noindex"> tag (or X-Robots-Tag HTTP header), or put it behind a password login.',
  },
  {
    question: 'Is robots.txt a security tool for hiding private files or admin panels?',
    answer:
      'No. Robots.txt is a voluntary access preference protocol (RFC 9309), not access control. Anyone can open yoursite.com/robots.txt in a browser and read every path you listed, and malicious scrapers ignore it completely. Always protect admin dashboards, staging sites, and private downloads with real authentication.',
  },
  {
    question: 'Which AI crawlers are included when I tick "Block some AI crawlers"?',
    answer:
      'Ticking that box adds a Disallow: / group for five widely used AI crawler and training tokens: GPTBot, ChatGPT-User, CCBot (Common Crawl), ClaudeBot, and Google-Extended. Blocking Google-Extended asks Google not to use your pages for Gemini model training or grounding without affecting your standard Google Search rankings.',
  },
  {
    question: 'Why does blocking Google-Extended NOT hurt my Google Search rankings?',
    answer:
      'Google-Extended is a standalone product usage token, separate from Googlebot. Disallowing Google-Extended only opts your site out of Gemini training and Gemini Apps grounding—Googlebot still crawls and indexes your pages normally for Google Search.',
  },
  {
    question: 'Does Googlebot follow the Crawl-delay directive?',
    answer:
      'No. Googlebot ignores Crawl-delay in robots.txt (if Google is overloading your server, you adjust crawl rate through Google Search Console or return HTTP 429/503 responses). Other crawlers such as Bingbot and Yandex may still honor Crawl-delay, which is why the option is available when needed.',
  },
  {
    question: 'Should I block CSS, JavaScript, or image folders in robots.txt?',
    answer:
      'Never block CSS or JavaScript files that your pages need to render. Googlebot renders pages like a modern browser—blocking /assets/, /wp-includes/, or JS bundles prevents Google from seeing your layout, navigation, and mobile responsiveness properly, which can hurt rankings.',
  },
  {
    question: 'Why does the WordPress preset allow /wp-admin/admin-ajax.php inside a disallowed /wp-admin/ folder?',
    answer:
      'Many WordPress themes and plugins call /wp-admin/admin-ajax.php on public pages for dynamic UI features. Under RFC 9309, the most specific (longest) matching rule wins, so Disallow: /wp-admin/ blocks the admin dashboard while Allow: /wp-admin/admin-ajax.php keeps that single endpoint accessible.',
  },
  {
    question: 'How do I test my robots.txt file after uploading it?',
    answer:
      'First open https://yourdomain.com/robots.txt in your browser to confirm it returns HTTP 200 OK as plain UTF-8 text (without a Windows BOM). Then open Google Search Console → Settings → robots.txt to verify Googlebot fetched the latest copy cleanly with zero syntax warnings.',
  },
];

const DIRECTIVES = [
  [
    'User-agent:',
    'Targets a specific crawler (e.g. Googlebot, GPTBot) or * for all crawlers',
    'Every rule group must start with at least one User-agent line; a named bot follows its own group instead of *.',
  ],
  [
    'Disallow:',
    'Path prefix crawlers should not request (e.g. /admin/ or /?s=)',
    'Paths are case-sensitive and must begin with /. An empty Disallow: allows everything.',
  ],
  [
    'Allow:',
    'Overrides a broader Disallow for a more specific path inside it',
    'Supported by Googlebot, Bingbot, and RFC 9309; the longest matching path rule wins.',
  ],
  [
    'Sitemap:',
    'Full absolute https:// URL to your XML sitemap or sitemap index',
    'Helps every crawler discover your sitemap immediately; you can list multiple Sitemap lines.',
  ],
  [
    'Crawl-delay:',
    'Seconds between consecutive requests (e.g. 5 or 10)',
    'Non-standard; ignored by Googlebot, though respected by some crawlers like Bingbot.',
  ],
];

const PRESET_GUIDE = [
  [
    'Allow All',
    'Open public websites & blogs',
    'Allows all crawlers across the entire site and points them to your XML sitemap.',
  ],
  [
    'WordPress',
    'Standard WordPress sites',
    'Blocks /wp-admin/ and internal search /?s= while keeping /wp-admin/admin-ajax.php open and linking sitemap_index.xml.',
  ],
  [
    'Block AI Bots',
    'Publishers limiting AI training',
    'Keeps search engines open while disallowing GPTBot, ChatGPT-User, CCBot, ClaudeBot, and Google-Extended.',
  ],
  [
    'Block All (Staging)',
    'Dev, QA & staging hosts ONLY',
    'Outputs Disallow: / for all crawlers. Never deploy this preset to a live production site.',
  ],
];

const AI_BOTS_TABLE = [
  ['GPTBot', 'OpenAI', 'Web crawler used to collect training data for OpenAI models.'],
  ['ChatGPT-User', 'OpenAI', 'User-triggered fetcher used when ChatGPT browses or retrieves live pages.'],
  ['ClaudeBot', 'Anthropic', 'Primary crawler used to gather web data for Anthropic’s Claude models.'],
  ['CCBot', 'Common Crawl', 'Non-profit open web archive frequently used as a training dataset across AI models.'],
  ['Google-Extended', 'Google', 'Usage control token for Gemini training and grounding—does not affect Google Search.'],
];

const MISTAKES = [
  [
    'Using Disallow instead of noindex',
    'Google can still index a blocked URL from external links, and it can never see a noindex tag on a page it is blocked from crawling.',
  ],
  [
    'Blocking CSS or JavaScript assets',
    'Prevents Googlebot from rendering your page properly, hurting mobile-usability checks and search visibility.',
  ],
  [
    'Leaving staging Disallow: / on production',
    'One of the fastest ways to wipe a site’s organic traffic after a redesign or migration—always verify /robots.txt right after launch.',
  ],
  [
    'Placing robots.txt in a subdirectory',
    'Crawlers only check the root (/robots.txt) of each host, protocol, and port. Files inside /blog/robots.txt are ignored.',
  ],
  [
    'Forgetting a leading slash or saving with a BOM',
    'Paths without a leading / are invalid, and Windows UTF-8 BOM characters can break the first User-agent line. Download directly from this tool for clean UTF-8.',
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

export function RobotsTxtGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/robots-txt-generator`;
    applyPageSeo({
      title: 'Robots.txt Generator Online Free (RFC 9309 & AI Bots) | VerdiTools',
      description:
        'Generate a clean UTF-8 robots.txt file with Disallow/Allow rules, XML sitemap link, WordPress preset, and optional AI crawler blocking—100% locally in your browser.',
      path: '/robots-txt-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Robots.txt Generator',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based robots.txt generator supporting RFC 9309 User-agent, Allow, Disallow, Sitemap, Crawl-delay, WordPress preset, and optional AI bot rules.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE_CONFIG.url}/categories#seo`},
            {'@type': 'ListItem', position: 3, name: 'Robots.txt Generator', item: url},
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
              {label: 'Robots.txt Generator'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Robots.txt Generator
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Build a clean, RFC 9309–compliant <code>robots.txt</code> file with blocked paths, allow exceptions, your
            XML sitemap URL, WordPress defaults, and optional AI crawler rules—then download in one click.
          </p>
          <RobotsTxtGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="robots-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is a robots.txt File?</h2>
          <p className="mt-4">
            A <strong>robots.txt</strong> file (standardized in{' '}
            <a
              href="https://www.rfc-editor.org/info/rfc9309/"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              RFC 9309
            </a>
            ) is a plain UTF-8 text file placed at the root of your website—for example,{' '}
            <code>https://example.com/robots.txt</code>. Before search engines like Googlebot and Bingbot request your
            pages, they fetch <code>robots.txt</code> to see which paths they are allowed to crawl and where to find
            your XML sitemap.
          </p>
          <p className="mt-3">
            Its main job is managing <strong>crawler traffic and crawl budget</strong>—keeping bots out of admin areas,
            internal search results, cart URLs, and infinite filter parameters so crawlers spend their time on your
            important public pages. See{' '}
            <a
              href="https://developers.google.com/search/docs/crawling-indexing/robots/intro"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Google’s official robots.txt introduction
            </a>{' '}
            for full details.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Generate &amp; Deploy robots.txt in 4 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Start with a preset or custom rules:</strong> click <strong>Allow All</strong>,{' '}
              <strong>WordPress</strong>, <strong>Block AI Bots</strong>, or <strong>Block All (Staging)</strong>, or
              type your own blocked paths (one per line) and any allow exceptions.
            </li>
            <li>
              <strong>Add your Sitemap address:</strong> enter the full <code>https://</code> URL to your{' '}
              <code>sitemap.xml</code> (or <code>sitemap_index.xml</code>) so every crawler discovers it right away.
            </li>
            <li>
              <strong>Download or copy:</strong> click <strong>Download robots.txt</strong> (clean UTF-8 without a BOM)
              or <strong>Copy</strong>.
            </li>
            <li>
              <strong>Upload to your site root</strong> (such as <code>public_html/robots.txt</code> or your static
              site’s <code>public/</code> folder), visit <code>https://yourdomain.com/robots.txt</code> to confirm it
              loads with HTTP 200, and verify it in Google Search Console.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Core robots.txt Directives Explained</h2>
          <Table head={['Directive', 'Purpose', 'Important rule']} rows={DIRECTIVES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Built-In Presets Compared</h2>
          <p className="mt-4">
            Not sure where to start? Pick one of the four ready-made templates above and customize your sitemap URL:
          </p>
          <Table head={['Preset', 'Best for', 'What it generates']} rows={PRESET_GUIDE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Understanding the AI Crawler Tokens</h2>
          <p className="mt-4">
            If you want search engines to keep indexing your site normally while opting out of major AI training
            crawlers, ticking <strong>Block some AI crawlers</strong> adds a dedicated rule group for these five tokens:
          </p>
          <Table head={['User-agent', 'Organization', 'Role']} rows={AI_BOTS_TABLE} />
          <p className="mt-4 text-sm text-[#374151]">
            Keep in mind that <code>robots.txt</code> is voluntary—reputable AI providers honor their documented
            user-agent tokens, while unauthorized scrapers may ignore them. If you want your site cited in AI search
            answers while opting out of model training, review each provider’s latest bot list before blocking user
            fetchers.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>robots.txt vs. Meta Noindex vs. Password Protection</h2>
          <h3 className={H3}>Use robots.txt to control crawling</h3>
          <p className="mt-1.5">
            Best for admin paths (<code>/wp-admin/</code>), internal site search URLs (<code>/?s=</code>), cart/checkout
            flows, and faceted filter URLs that waste crawl budget.
          </p>
          <h3 className={H3}>Use meta robots=&quot;noindex&quot; to keep a page out of Google</h3>
          <p className="mt-1.5">
            If a page must not appear in search results (like a thank-you page or thin archive), leave it crawlable in{' '}
            <code>robots.txt</code> and add <code>&lt;meta name=&quot;robots&quot; content=&quot;noindex&quot; /&gt;</code>{' '}
            in the page’s <code>&lt;head&gt;</code>. If you block the page in <code>robots.txt</code>, Googlebot cannot
            crawl it to read the <code>noindex</code> tag.
          </p>
          <h3 className={H3}>Use authentication to protect private data</h3>
          <p className="mt-1.5">
            Never list secret URLs in <code>robots.txt</code> hoping nobody will find them—the file is public to anyone
            who types <code>/robots.txt</code>. Put private files and staging environments behind a password login or
            IP allowlist.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>5 Common robots.txt Mistakes to Avoid</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            {MISTAKES.map(([title, detail]) => (
              <li key={title}>
                <strong>{title}:</strong> {detail}
              </li>
            ))}
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Complete Your Technical SEO Files</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Create the sitemap referenced in your robots.txt:</strong> Build a valid <code>sitemap.xml</code>{' '}
              in the{' '}
              <Link href="/sitemap-generator" className={LINK}>
                XML Sitemap Generator
              </Link>
              .
            </li>
            <li>
              <strong>Set page-level index / noindex tags:</strong> Generate clean robots and canonical meta tags in the{' '}
              <Link href="/meta-tag-generator" className={LINK}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </li>
            <li>
              <strong>Verify URL redirects after a migration:</strong> Check for broken 301/302 chains or loops in the{' '}
              <Link href="/redirect-checker" className={LINK}>
                Redirect Checker
              </Link>
              .
            </li>
            <li>
              <strong>Encode non-English paths safely:</strong> If you need to disallow a non-ASCII URL path,
              percent-encode it first in the{' '}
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
            Your paths, sitemap URL, and generated <code>robots.txt</code> file never leave your device. Everything is
            assembled locally in browser JavaScript with zero uploads or tracking. Explore more SEO and developer
            utilities in{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need the XML sitemap to link inside robots.txt?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Generate a clean, standards-compliant sitemap.xml with lastmod dates and download it in one click.
            </p>
          </div>
          <Link
            href="/sitemap-generator"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open XML Sitemap Generator <ArrowRight size={17} aria-hidden="true" />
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