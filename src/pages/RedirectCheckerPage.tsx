import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { RedirectChecker } from '../features/redirect-checker/RedirectChecker';
import { applyPageSeo } from '../lib/seo';
import { SITE_CONFIG } from '../lib/site';

const H2_CLASS =
  'font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]';
const LINK_CLASS =
  'font-medium text-[#14532D] underline decoration-[#14532D]/30 underline-offset-2 hover:decoration-[#14532D]';
const TABLE_WRAP_CLASS = 'mt-5 overflow-x-auto rounded-xl border border-[#E5E7EB]';
const TABLE_CLASS = 'w-full border-collapse text-left text-[15px]';
const THEAD_CLASS = 'bg-[#F9FAFB] text-[#14532D]';
const TH_CLASS = 'px-4 py-3 font-medium';
const TBODY_CLASS = 'divide-y divide-[#E5E7EB]';

const REDIRECT_FAQS: FAQItem[] = [
  {
    question: 'What is the difference between a 301 and 302 redirect?',
    answer:
      'A 301 redirect signals that a page has permanently moved and passes ranking signals to the new URL. A 302 (or 307) redirect signals a temporary move, so search engines usually keep the original URL indexed.',
  },
  {
    question: 'Why are multi-hop redirect chains bad for SEO?',
    answer:
      'Each extra redirect hop adds latency for visitors and wastes crawl budget for search engines. Aim to point every old URL directly to the final 200 OK destination in a single 301 hop.',
  },
  {
    question: 'Why does the browser block some live cross-origin URL checks?',
    answer:
      'Modern browsers enforce CORS security so web pages cannot silently read private HTTP headers from other domains. Running curl -sIL in your terminal and pasting the output into Analyze Redirect Chain lets you inspect every single hop privately.',
  },
  {
    question: 'Does this tool store or log the URLs or headers I paste?',
    answer:
      'No. Header parsing runs 100% locally in your browser using JavaScript. Nothing is uploaded or logged on any server.',
  },
  {
    question: 'Is the Redirect Checker free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no limits.',
  },
];

const STATUS_CODE_GUIDE: Array<{ code: string; meaning: string }> = [
  { code: '200 OK', meaning: 'Final destination loaded normally.' },
  { code: '301 / 308', meaning: 'Permanent redirect — preferred for SEO migrations.' },
  { code: '302 / 307', meaning: 'Temporary redirect — use only for short-term moves.' },
  { code: '404 / 410', meaning: 'Broken or removed destination — fix or redirect to a live page.' },
];

export function RedirectCheckerPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Redirect Checker & HTTP Chain Analyzer (301/302) | VerdiTools',
      description:
        'Trace 301 and 302 redirect chains, spot redirect loops, and inspect HTTP status codes locally in your browser. Free and private.',
      path: '/redirect-checker',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Redirect Checker',
          url: `${SITE_CONFIG.url}/redirect-checker`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based HTTP redirect chain analyzer to inspect 301, 302, 307, 308 hops, detect loops, and check final destinations.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_CONFIG.url}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'SEO Tools',
              item: `${SITE_CONFIG.url}/categories#seo`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Redirect Checker',
              item: `${SITE_CONFIG.url}/redirect-checker`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: REDIRECT_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    });
  }, []);

  return (
    <main className="bg-white">
      <section className="mx-auto max-w-[1040px] px-4 pb-10 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'SEO Tools', href: '/categories#seo' },
            { label: 'Redirect Checker' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Redirect Checker
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Inspect 301/302 redirect hops, catch multi-hop chains and loops, and
            verify final HTTP status codes right in your browser.
          </p>
        </div>

        <div className="mt-8">
          <RedirectChecker />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder
          slotId="redirect-checker-mid"
          format="horizontal"
          className="my-8"
        />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Why Check Redirect Chains?</h2>
            <p className="mt-3">
              During site redesigns, HTTPS migrations, or URL cleanups, old redirects
              often stack on top of each other. Checking your redirect path ensures
              visitors and search engines land on the right 200 OK page in a single
              permanent hop.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Common HTTP Status Codes</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Status Code</th>
                    <th className={TH_CLASS}>SEO Meaning</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {STATUS_CODE_GUIDE.map((row) => (
                    <tr key={row.code}>
                      <td className="px-4 py-3 font-mono text-sm font-medium text-[#14532D]">
                        {row.code}
                      </td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Private by Design</h2>
            <p className="mt-3">
              Header analysis runs 100% locally in your browser. Nothing is uploaded,
              stored, or logged on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Updating your sitemap or robots.txt after a migration?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Rebuild clean URLs in the{' '}
              <Link href="/sitemap-generator" className={LINK_CLASS}>
                XML Sitemap Generator
              </Link>{' '}
              or update crawler rules in the{' '}
              <Link href="/robots-txt-generator" className={LINK_CLASS}>
                Robots.txt Generator
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/sitemap-generator"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open Sitemap Generator</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/robots-txt-generator"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open Robots.txt Generator</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Fixing Redirect Chains</h2>
            <p className="mt-4 leading-[1.75]">
              Point old addresses straight to the final page and update internal links to use it. Use 301 or
              308 for permanent moves, and 302 or 307 for temporary ones. When your browser cannot read
              another site’s headers, run the curl command shown and paste the result here.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={REDIRECT_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}