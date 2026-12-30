import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {RedirectChecker} from '../features/redirect-checker/RedirectChecker';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Is the URL I check sent to a server, or does it stay in my browser?',
    answer:
      'In the Check a URL tab, VerdiTools’ server receives the public URL you enter and sends HTTP requests on your behalf (up to 10 hops) so browser CORS restrictions do not block the headers. Because of that, never paste private, authenticated, or secret-token links into Check a URL. If you want 100% local analysis, run curl -sIL on your own machine and paste the headers into the Paste headers tab—that mode runs completely inside your browser.',
  },
  {
    question: 'What is the difference between a 301 and a 302 redirect for SEO?',
    answer:
      'A 301 (Moved Permanently) is a strong canonical signal telling Google to replace the old URL in search results with the new destination URL, and browsers may cache it. A 302 (Found / Temporary) tells search engines the move is temporary and generally favors keeping the original URL indexed. Always use 301 for permanent migrations, HTTP-to-HTTPS upgrades, and www/non-www consolidation.',
  },
  {
    question: 'When should I use 307 or 308 instead of 302 or 301?',
    answer:
      'Under RFC 9110, browsers may convert a POST request into a GET request when following a 301 or 302. A 307 (temporary) and 308 (permanent) guarantee that the original HTTP method and request body stay unchanged—which matters for APIs and form endpoints. For standard GET web pages, Google treats 308 the same as 301 and 307 the same as 302.',
  },
  {
    question: 'What is a redirect chain, and how many hops will Googlebot follow?',
    answer:
      'A redirect chain happens when one redirect points to another redirect before reaching the final 200 OK page (for example: http://example.com → https://example.com → https://www.example.com/page). Googlebot follows up to 10 hops by default, and every hop counts as a separate crawl request. Best practice is always a single direct hop from the old URL straight to the final canonical URL.',
  },
  {
    question: 'What is a redirect loop, and how do I fix it?',
    answer:
      'A redirect loop occurs when URL A redirects to URL B and URL B redirects back to URL A (or A redirects to itself), leaving visitors with ERR_TOO_MANY_REDIRECTS. Common culprits include conflicting Cloudflare SSL modes ("Flexible" SSL paired with a server HTTPS redirect), opposing trailing-slash rules, or overlapping .htaccess / Nginx rules. This checker stops immediately and flags "Redirect loop found" when a URL repeats.',
  },
  {
    question: 'Does this tool detect JavaScript or HTML meta refresh redirects?',
    answer:
      'No. It inspects server-side HTTP status codes (3xx) and Location headers only. Client-side redirects written in JavaScript (window.location) or <meta http-equiv="refresh"> are not executed.',
  },
  {
    question: 'Why does a site behave differently here than in my own browser?',
    answer:
      'Some websites serve different redirects depending on visitor country (GeoIP), cookies, login session, or User-Agent—and strict firewalls or bot-protection rules may block automated checkers or return 403. Our checker also blocks private/internal IPs and custom ports for security. When a site blocks automated requests, use curl -sIL locally and inspect the output in Paste headers.',
  },
  {
    question: 'How long should I keep a 301 redirect active after moving a page or domain?',
    answer:
      'Google’s site move guidance recommends keeping permanent redirects in place for at least one year—and ideally indefinitely if external sites still link to the old URL or people have it bookmarked. Removing a 301 too early drops any remaining link equity pointing at the old address.',
  },
  {
    question: 'Should I redirect deleted pages with no replacement to my homepage?',
    answer:
      'No. Bulk-redirecting unrelated deleted pages to your homepage confuses visitors, and Google may treat those redirects as soft 404s anyway. Redirect only to a genuinely equivalent page; if a page is gone for good with no close match, return a clean 404 (Not Found) or 410 (Gone).',
  },
  {
    question: 'Is the Redirect Checker free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no daily paywalls on desktop or mobile.',
  },
];

const STATUS_TABLE = [
  [
    '301 Moved Permanently',
    'Permanent',
    'Destination URL (strong signal)',
    'Yes (by default)',
    'POST may become GET',
    'Domain moves, HTTP → HTTPS, www/non-www, retired URLs',
  ],
  [
    '308 Permanent Redirect',
    'Permanent',
    'Destination URL (strong signal)',
    'Yes (by default)',
    'Method & body preserved',
    'Permanent API or form endpoint moves (SEO-equal to 301)',
  ],
  [
    '302 Found',
    'Temporary',
    'Original URL (weak signal)',
    'No (unless header set)',
    'POST may become GET',
    'Short-term promos, A/B tests, temporary maintenance',
  ],
  [
    '307 Temporary Redirect',
    'Temporary',
    'Original URL (weak signal)',
    'No (unless header set)',
    'Method & body preserved',
    'Temporary API/form moves; also seen in browser HSTS upgrades',
  ],
  [
    '303 See Other',
    'Post-submit redirect',
    'Not for moved pages',
    'No',
    'Always switches to GET',
    'Redirecting a POST form submission to a confirmation page',
  ],
];

const CHAIN_EXAMPLES = [
  [
    'Direct redirect (Ideal)',
    'http://example.com/old → (301) → https://www.example.com/new (200)',
    '1 hop — fastest for users, clean canonical signal, minimal crawl waste.',
  ],
  [
    'Redirect chain (Fix this)',
    'http://example.com → (301) → https://example.com → (301) → https://www.example.com/ (200)',
    '2+ hops — adds latency on every visit and consumes multiple Googlebot crawl requests.',
  ],
  [
    'Temporary 302 on permanent move',
    'https://example.com/old → (302) → https://example.com/new (200)',
    'Weak canonical signal — swap to 301 once you know the move is permanent.',
  ],
  [
    'Redirect loop (Broken)',
    'https://example.com/a → (301) → https://example.com/a/ → (301) → https://example.com/a',
    'Unreachable page — browsers show ERR_TOO_MANY_REDIRECTS and Google drops the URL.',
  ],
];

const MISTAKES = [
  [
    'Using 302 instead of 301 for HTTPS or domain migrations',
    'Using a temporary 302 for permanent HTTP → HTTPS or www consolidation sends weak canonical signals and slows down URL consolidation in Search Console.',
  ],
  [
    'Leaving internal links and sitemaps pointing at old URLs',
    'Even a clean 301 adds unnecessary latency if your own navigation, blog links, or sitemap.xml still point to the old address. Update internal links to hit the final HTTP 200 URL directly.',
  ],
  [
    'Stacking multiple redirects during repeated redesigns',
    'Every redesign adds another hop unless you flatten old rules so Page A redirects directly to Page C instead of A → B → C.',
  ],
  [
    'Forgetting that 301 redirects are cached by browsers',
    'Browsers cache 301 responses aggressively. When testing a brand-new redirect rule, verify with a 302 first (or test in a fresh incognito window / curl) before locking in a 301.',
  ],
  [
    'Redirecting every removed URL to the homepage',
    'Google can treat irrelevant redirects to the homepage as soft 404s. Only redirect when the destination actually satisfies the visitor’s intent.',
  ],
];

const USES = [
  [
    'Pre-Launch & Post-Migration Audits',
    'Verify that every legacy URL, HTTP variant, and www/non-www combination lands on your final HTTPS 200 page in one clean 301 hop.',
  ],
  [
    'Debugging ERR_TOO_MANY_REDIRECTS Loops',
    'Trace the exact step where two rules fight each other—such as Cloudflare SSL redirects clashing with Nginx or WordPress trailing-slash rules.',
  ],
  [
    'Inspecting Short Links & Affiliate URLs',
    'Check where a bit.ly, campaign, or tracking URL actually sends visitors and how many intermediary hops slow down the click.',
  ],
  [
    'Offline & Authenticated Header Analysis',
    'Run curl -sIL on staging servers, private environments, or strict WAF hosts and paste the headers into Paste headers for an instant local hop breakdown.',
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

export function RedirectCheckerPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/redirect-checker`;
    applyPageSeo({
      title: '301/302 Redirect Chain Analyzer & HTTP Status Checker | VerdiTools',
      description:
        'Trace HTTP 301, 302, 307, and 308 redirect chains step by step, detect redirect loops, inspect Location and Server headers, or paste curl -sIL headers locally.',
      path: '/redirect-checker',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Redirect Checker',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free HTTP redirect chain checker and header analyzer to trace 301, 302, 307, and 308 hops, detect redirect loops, and inspect final status codes.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE_CONFIG.url}/categories#seo`},
            {'@type': 'ListItem', position: 3, name: 'Redirect Checker', item: url},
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
              {label: 'Redirect Checker'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            301/302 Redirect Chain Checker
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Trace any public URL hop by hop to inspect 301, 302, 307, and 308 status codes, catch redirect chains and
            loops, or paste <code>curl -sIL</code> headers for 100% local analysis.
          </p>
          <RedirectChecker />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="redirect-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is a Redirect Checker?</h2>
          <p className="mt-4">
            When you type a URL into a browser, it silently follows every HTTP redirect behind the scenes and only shows
            you the final page—hiding whether the link bounced through three extra hops, used a temporary{' '}
            <code>302</code> instead of a permanent <code>301</code>, or redirected through an old HTTP address first.
          </p>
          <p className="mt-3">
            This <strong>Redirect Checker</strong> exposes every single hop in order: its HTTP status code, the exact{' '}
            <code>Location</code> destination, and the responding <code>Server</code> header, while flagging redirect
            loops and chains up to 10 steps. You can check any live public URL directly or paste raw{' '}
            <code>curl -sIL</code> headers for completely offline browser inspection.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Check Redirects in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Enter a public URL</strong> (such as <code>http://example.com</code> or{' '}
              <code>example.com/old-page</code>) in <strong>Check a URL</strong> and press{' '}
              <strong>Check redirects</strong>.
            </li>
            <li>
              <strong>Read the color-coded hop trail:</strong> amber cards show <code>3xx</code> redirect hops with
              their <code>→ Location</code> header, green marks the final <code>200 OK</code> page, and red flags{' '}
              <code>4xx</code>/<code>5xx</code> errors.
            </li>
            <li>
              <strong>Need to inspect a private or firewall-protected host?</strong> Switch to{' '}
              <strong>Paste headers</strong>, run <code>curl -sIL https://yourdomain.com/path</code> in your terminal,
              and paste the output to parse every hop locally in your browser.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>HTTP Redirect Status Codes Compared (301 vs. 302 vs. 307 vs. 308)</h2>
          <p className="mt-4">
            Choosing the right status code depends on two questions: is the move permanent, and must the browser keep
            the original HTTP request method (such as <code>POST</code>)? Here is how the five HTTP redirect codes
            behave under RFC 9110 and{' '}
            <a
              href="https://developers.google.com/search/docs/crawling-indexing/301-redirects"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Google Search Central’s redirect documentation
            </a>
            :
          </p>
          <Table
            head={['Code', 'Type', 'Google canonical signal', 'Cached?', 'HTTP method', 'Best used for']}
            rows={STATUS_TABLE}
          />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Healthy Redirects vs. Chains &amp; Loops</h2>
          <p className="mt-4">
            A single clean redirect is normal and healthy. Extra hops and circular loops slow down visitors, waste crawl
            budget, and trigger “Redirect error” warnings in Google Search Console:
          </p>
          <Table head={['Pattern', 'Example path', 'Impact & action']} rows={CHAIN_EXAMPLES} />
          <h3 className={H3}>Quick server examples (Apache &amp; Nginx)</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#052E16]">Apache (.htaccess)</p>
              <pre className="overflow-x-auto rounded-xl border border-[#A7D3B6] bg-[#F0FDF4] p-4 font-mono text-xs">
                {'Redirect 301 /old-page https://example.com/new-page'}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#052E16]">Nginx</p>
              <pre className="overflow-x-auto rounded-xl border border-[#A7D3B6] bg-[#F0FDF4] p-4 font-mono text-xs">
                {'location = /old-page {\n  return 301 https://example.com/new-page;\n}'}
              </pre>
            </div>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>5 Common Redirect Mistakes That Hurt SEO</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            {MISTAKES.map(([title, detail]) => (
              <li key={title}>
                <strong>{title}:</strong> {detail}
              </li>
            ))}
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>When SEOs &amp; Developers Use a Redirect Checker</h2>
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
              <strong>Keep redirecting URLs out of your sitemap:</strong> List only final HTTP 200 canonical pages in
              the{' '}
              <Link href="/sitemap-generator" className={LINK}>
                XML Sitemap Generator
              </Link>
              .
            </li>
            <li>
              <strong>Verify your crawl rules after a migration:</strong> Make sure old or new paths are not
              accidentally blocked in the{' '}
              <Link href="/robots-txt-generator" className={LINK}>
                Robots.txt Generator
              </Link>
              .
            </li>
            <li>
              <strong>Check canonical tags on the final destination:</strong> Audit <code>rel=&quot;canonical&quot;</code>{' '}
              and robots meta tags in the{' '}
              <Link href="/meta-tag-generator" className={LINK}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </li>
            <li>
              <strong>Design clean replacement slugs:</strong> Build short, permanent URLs for your new pages in the{' '}
              <Link href="/seo-slug-generator" className={LINK}>
                SEO Slug Generator
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How Privacy Works in Both Modes</h2>
          <p className="mt-4">
            To bypass browser CORS limits, <strong>Check a URL</strong> sends the public web address you enter to our
            server endpoint so it can fetch HTTP status codes and <code>Location</code> headers (private IPs and custom
            ports are blocked automatically). For sensitive URLs, staging hosts, or private tokens, switch to{' '}
            <strong>Paste headers</strong>—that tab parses <code>curl -sIL</code> output 100% locally in your browser
            with zero server requests. Explore more utilities in{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Creating new permanent URLs for a migration?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Generate clean, lowercase, hyphenated URL slugs for single titles or bulk lists in one click.
            </p>
          </div>
          <Link
            href="/seo-slug-generator"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open SEO Slug Generator <ArrowRight size={17} aria-hidden="true" />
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