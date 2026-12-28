import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { RobotsTxtGenerator } from '../features/robots-txt-generator/RobotsTxtGenerator';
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

const ROBOTS_FAQS: FAQItem[] = [
  {
    question: 'Where should I upload my robots.txt file?',
    answer:
      'Place it directly in the root directory of your domain so it is accessible at https://yourdomain.com/robots.txt (for static sites or Vite/React apps, put it inside the /public folder).',
  },
  {
    question: 'Does Disallow in robots.txt hide a page from Google completely?',
    answer:
      'Disallow stops crawlers from visiting a URL, but if other websites link to that URL, Google can still show it in results without a snippet. To guarantee a page stays out of search results, use a meta robots noindex tag or password protection.',
  },
  {
    question: 'Should I include my Sitemap URL in robots.txt?',
    answer:
      'Yes. Adding a Sitemap: line helps Google, Bing, and other search engines discover your XML sitemap automatically.',
  },
  {
    question: 'Does Google follow the Crawl-delay directive?',
    answer:
      'Bing and Yandex respect Crawl-delay, while Google ignores it and manages crawl rate automatically. Leave Crawl-delay set to None unless your server is getting overloaded by non-Google bots.',
  },
  {
    question: 'Is this Robots.txt Generator free?',
    answer:
      'Yes. It runs 100% locally in your browser with no sign-up and no limits.',
  },
];

const DIRECTIVES_GUIDE: Array<{ directive: string; meaning: string }> = [
  { directive: 'User-agent: *', meaning: 'Applies the following rules to all search engine crawlers.' },
  { directive: 'Disallow: /admin/', meaning: 'Tells crawlers not to visit URLs starting with /admin/.' },
  { directive: 'Allow: /path', meaning: 'Permits crawling a specific file or subfolder inside a disallowed directory.' },
  { directive: 'Sitemap: https://...', meaning: 'Points crawlers directly to your XML sitemap file.' },
  { directive: 'Crawl-delay: 10', meaning: 'Asks supported bots to wait 10 seconds between requests.' },
];

export function RobotsTxtGeneratorPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Robots.txt Generator for SEO & WordPress | VerdiTools',
      description:
        'Generate a clean robots.txt file for Google, WordPress, or staging sites with one-click presets, AI bot blocking, and sitemap links. Free and private.',
      path: '/robots-txt-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Robots.txt Generator',
          url: `${SITE_CONFIG.url}/robots-txt-generator`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based robots.txt generator with presets for Allow All, WordPress, AI bot blocking, and staging sites.',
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
              name: 'Robots.txt Generator',
              item: `${SITE_CONFIG.url}/robots-txt-generator`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: ROBOTS_FAQS.map((item) => ({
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
            { label: 'Robots.txt Generator' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Robots.txt Generator
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Create a clean, valid <code>robots.txt</code> file in seconds—pick a
            preset, add disallowed paths, link your sitemap, and download.
          </p>
        </div>

        <div className="mt-8">
          <RobotsTxtGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder
          slotId="robots-txt-generator-mid"
          format="horizontal"
          className="my-8"
        />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Is a robots.txt File?</h2>
            <p className="mt-3">
              A <code>robots.txt</code> file sits at the root of your website and
              tells search engine crawlers which folders they can visit and which
              areas—like admin dashboards, internal search pages, or staging
              environments—they should skip.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Common Directives Explained</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Directive</th>
                    <th className={TH_CLASS}>What It Does</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {DIRECTIVES_GUIDE.map((row) => (
                    <tr key={row.directive}>
                      <td className="px-4 py-3 font-mono text-sm font-medium text-[#14532D]">
                        {row.directive}
                      </td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Built Locally in Your Browser</h2>
            <p className="mt-3">
              Everything runs locally on your device. Your domain paths and rules are
              never uploaded or stored on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Need to check your page meta tags or Google snippet next?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Generate head tags in the{' '}
              <Link href="/meta-tag-generator" className={LINK_CLASS}>
                Meta Tag Generator &amp; Analyzer
              </Link>{' '}
              or preview search results in the{' '}
              <Link href="/serp-preview" className={LINK_CLASS}>
                SERP Snippet Preview
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/meta-tag-generator"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open Meta Tag Generator</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/serp-preview"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open SERP Preview</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Check These Before Uploading robots.txt</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-[1.75]">
              <li>Upload it to the root of your domain, as /robots.txt.</li>
              <li>Make sure you have not blocked the whole site with “Disallow: /” by mistake.</li>
              <li>Do not use it to hide private files. Anyone can read it.</li>
              <li>Google ignores the Crawl-delay line, although some other crawlers read it.</li>
            </ul>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={ROBOTS_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}