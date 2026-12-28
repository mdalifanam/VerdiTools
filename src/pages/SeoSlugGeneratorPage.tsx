import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { SeoSlugGenerator } from '../features/seo-slug-generator/SeoSlugGenerator';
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

const SLUG_FAQS: FAQItem[] = [
  {
    question: 'What is an SEO slug?',
    answer:
      'A slug is the human-readable part of a URL that identifies a specific page—for example, /seo-slug-generator in https://tools.shavesmartly.com/seo-slug-generator.',
  },
  {
    question: 'Should I use hyphens or underscores in URL slugs?',
    answer:
      'Use hyphens (-). Search engines treat hyphens as word separators, whereas underscores (_) are often read as connectors rather than spaces.',
  },
  {
    question: 'Should I remove stop words like "the", "and", or "of"?',
    answer:
      'Removing filler words makes short slugs cleaner and easier to share, though keeping a stop word is fine if removing it would change the meaning of your target keyword.',
  },
  {
    question: 'Does this tool upload or store my titles?',
    answer:
      'No. All slug formatting runs locally in your browser using JavaScript. Nothing is uploaded or logged.',
  },
  {
    question: 'Is the SEO Slug Generator free?',
    answer:
      'Yes. Generate single or bulk slugs with no sign-up and no usage limits.',
  },
];

const SLUG_TIPS: Array<{ practice: string; example: string }> = [
  { practice: 'Keep it concise (3–5 words)', example: '/meta-tag-generator' },
  { practice: 'Use lowercase & hyphens', example: '/keyword-density-checker' },
  { practice: 'Strip accents & symbols', example: 'Café & SEO → cafe-and-seo' },
];

export function SeoSlugGeneratorPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free SEO Slug Generator — Clean URL Slugs (Single & Bulk) | VerdiTools',
      description:
        'Convert titles or headings into clean, SEO-friendly URL slugs with stop-word removal, word limits, and bulk export. Free and private.',
      path: '/seo-slug-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools SEO Slug Generator',
          url: `${SITE_CONFIG.url}/seo-slug-generator`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based SEO slug generator supporting single and bulk titles, stop-word removal, and word limits.',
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
              name: 'SEO Slug Generator',
              item: `${SITE_CONFIG.url}/seo-slug-generator`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: SLUG_FAQS.map((item) => ({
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
            { label: 'SEO Slug Generator' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            SEO Slug Generator
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Turn headlines and titles into clean, lowercase URL slugs—with
            optional stop-word removal, word limits, and bulk export.
          </p>
        </div>

        <div className="mt-8">
          <SeoSlugGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder
          slotId="seo-slug-generator-mid"
          format="horizontal"
          className="my-8"
        />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Why Clean URL Slugs Matter</h2>
            <p className="mt-3">
              Descriptive slugs make links easier for visitors to trust at a glance
              and give search engines clear context before a page is even crawled.
              Avoiding query strings, uppercase letters, and punctuation keeps URLs
              consistent across migrations.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Slug Best Practices</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Practice</th>
                    <th className={TH_CLASS}>Example</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {SLUG_TIPS.map((row) => (
                    <tr key={row.practice}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">
                        {row.practice}
                      </td>
                      <td className="px-4 py-3 font-mono text-sm text-[#14532D]">
                        {row.example}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Runs Locally in Your Browser</h2>
            <p className="mt-3">
              Everything runs on your own device. Your drafts and titles are never
              uploaded or stored on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Ready to write your meta tags or add URLs to a sitemap?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Build head tags in the{' '}
              <Link href="/meta-tag-generator" className={LINK_CLASS}>
                Meta Tag Generator &amp; Analyzer
              </Link>{' '}
              or export URLs in the{' '}
              <Link href="/sitemap-generator" className={LINK_CLASS}>
                XML Sitemap Generator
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
                href="/sitemap-generator"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open Sitemap Generator</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Good URL Slugs Are Short and Stable</h2>
            <p className="mt-4 leading-[1.75]">
              Keep the words that describe the page and drop filler. This tool creates slugs from Latin
              letters and numbers, so Bangla and other non-Latin text is removed. If you change the address
              of a published page, add a permanent redirect from the old one.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={SLUG_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}