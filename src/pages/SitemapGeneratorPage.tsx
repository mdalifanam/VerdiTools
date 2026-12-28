import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { SitemapGenerator } from '../features/sitemap-generator/SitemapGenerator';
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

const SITEMAP_FAQS: FAQItem[] = [
  {
    question: 'Where should I place sitemap.xml on my website?',
    answer:
      'Upload sitemap.xml to the root folder of your site so it loads at https://yourdomain.com/sitemap.xml, then reference it in robots.txt and submit it in Google Search Console.',
  },
  {
    question: 'Does Google still use changefreq and priority tags?',
    answer:
      'Google focuses on <loc> and accurate <lastmod> dates and largely ignores <changefreq> and <priority>. Both remain valid in the sitemaps.org protocol, so you can leave them off or include them if other crawlers need them.',
  },
  {
    question: 'Can I paste relative paths like /about instead of full URLs?',
    answer:
      'Yes. Enter your Website Domain once in the top field, then paste relative paths like /about or /blog/post-1—the generator combines them into valid absolute URLs automatically.',
  },
  {
    question: 'What happens if I paste duplicate URLs?',
    answer:
      'Duplicate URLs are removed automatically so every <url> entry in your sitemap.xml is unique.',
  },
  {
    question: 'Is this XML Sitemap Generator free?',
    answer:
      'Yes. It runs 100% locally in your browser with no sign-up, no uploads, and no URL paywalls.',
  },
];

const SITEMAP_TAGS: Array<{ tag: string; role: string }> = [
  { tag: '<loc>', role: 'Required. The full canonical URL of each page (including https://).' },
  { tag: '<lastmod>', role: 'Optional. The YYYY-MM-DD date when the page was last meaningfully updated.' },
  { tag: '<changefreq>', role: 'Optional. Hint about how often the page changes (daily, weekly, monthly).' },
  { tag: '<priority>', role: 'Optional. Relative importance of the URL on your site (0.0 to 1.0).' },
];

export function SitemapGeneratorPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free XML Sitemap Generator — Create sitemap.xml Online | VerdiTools',
      description:
        'Generate a clean, valid sitemap.xml file from your page URLs or paths with automatic deduplication and lastmod dates. Free and private.',
      path: '/sitemap-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools XML Sitemap Generator',
          url: `${SITE_CONFIG.url}/sitemap-generator`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based XML sitemap generator supporting relative paths, automatic deduplication, lastmod, changefreq, and priority tags.',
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
              name: 'XML Sitemap Generator',
              item: `${SITE_CONFIG.url}/sitemap-generator`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: SITEMAP_FAQS.map((item) => ({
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
            { label: 'XML Sitemap Generator' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            XML Sitemap Generator
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Turn a list of URLs or site paths into a clean, valid{' '}
            <code>sitemap.xml</code> ready for Google Search Console and Bing.
          </p>
        </div>

        <div className="mt-8">
          <SitemapGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder
          slotId="sitemap-generator-mid"
          format="horizontal"
          className="my-8"
        />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Why Your Website Needs an XML Sitemap</h2>
            <p className="mt-3">
              An XML sitemap gives search engines a clear index of every important
              page on your site along with when it was last updated. It is especially
              helpful for new websites, landing pages, and sites that regularly
              publish fresh content.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>XML Sitemap Tags Explained</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Tag</th>
                    <th className={TH_CLASS}>Role</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {SITEMAP_TAGS.map((row) => (
                    <tr key={row.tag}>
                      <td className="px-4 py-3 font-mono text-sm font-medium text-[#14532D]">
                        {row.tag}
                      </td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Built Locally in Your Browser</h2>
            <p className="mt-3">
              Everything runs locally on your device. Your URLs are never uploaded,
              stored, or logged on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Ready to link your sitemap in robots.txt?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Generate a matching crawler file with the{' '}
              <Link href="/robots-txt-generator" className={LINK_CLASS}>
                Robots.txt Generator
              </Link>{' '}
              or validate existing XML in the{' '}
              <Link href="/xml-formatter" className={LINK_CLASS}>
                XML Formatter
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/robots-txt-generator"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open Robots.txt Generator</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/xml-formatter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open XML Formatter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>What Belongs in a Sitemap</h2>
            <p className="mt-4 leading-[1.75]">
              List the main version of each page you want in search. Leave out redirects, error pages and
              noindex pages. Change the last modified date only when the content really changes. Google
              ignores the priority and changefreq values.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={SITEMAP_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}