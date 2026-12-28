import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { OgTwitterGenerator } from '../features/og-twitter-generator/OgTwitterGenerator';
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

const OG_FAQS: FAQItem[] = [
  {
    question: 'What is the best image size for Open Graph and Twitter Cards?',
    answer:
      'Use 1200 × 630 pixels (1.91:1 aspect ratio) in PNG or JPG format. It renders crisply on Facebook, LinkedIn, WhatsApp, Discord, Slack, and X large-image cards.',
  },
  {
    question: 'Should I use summary_large_image or summary for Twitter / X?',
    answer:
      'summary_large_image displays a wide banner image above the title and gets much stronger visual engagement for blog posts and landing pages. Use summary for compact square-thumbnail links.',
  },
  {
    question: 'Why must og:image use a full https:// URL?',
    answer:
      'Social crawlers fetch your image from outside your website. Relative paths like /og-image.png often fail to load—always use the full absolute https:// URL.',
  },
  {
    question: 'Does this generator upload my page details?',
    answer:
      'No. Everything runs locally in your browser using JavaScript. Nothing is sent to or stored on any server.',
  },
  {
    question: 'Is the Open Graph & Twitter Card Generator free?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no limits.',
  },
];

const TAG_REFERENCE: Array<{ tag: string; purpose: string }> = [
  { tag: 'og:title / twitter:title', purpose: 'Headline shown on the shared link card.' },
  { tag: 'og:description / twitter:description', purpose: 'Short summary displayed under the title.' },
  { tag: 'og:image / twitter:image', purpose: 'Full HTTPS URL to your 1200 × 630 preview image.' },
  { tag: 'og:url', purpose: 'Canonical URL of the page being shared.' },
  { tag: 'twitter:card', purpose: 'Controls whether X shows a large banner or small thumbnail.' },
];

export function OgTwitterGeneratorPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Open Graph & Twitter Card Generator with Preview | VerdiTools',
      description:
        'Generate Open Graph (Facebook, LinkedIn, WhatsApp) and Twitter / X Card meta tags with a live social preview in one click. Free and private.',
      path: '/og-twitter-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Open Graph & Twitter Card Generator',
          url: `${SITE_CONFIG.url}/og-twitter-generator`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based Open Graph and Twitter Card meta tag generator with live Facebook, LinkedIn, and X card previews.',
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
              name: 'Open Graph & Twitter Card Generator',
              item: `${SITE_CONFIG.url}/og-twitter-generator`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: OG_FAQS.map((item) => ({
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
            { label: 'Open Graph & Twitter Card Generator' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Open Graph &amp; Twitter Card Generator
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Design clean link previews for Facebook, LinkedIn, WhatsApp, and X,
            then copy the ready-to-use HTML meta tags in one click.
          </p>
        </div>

        <div className="mt-8">
          <OgTwitterGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder
          slotId="og-twitter-generator-mid"
          format="horizontal"
          className="my-8"
        />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Why Social Meta Tags Matter</h2>
            <p className="mt-3">
              Without Open Graph and Twitter Card tags, social apps guess which
              image and text to pull when someone shares your link—often showing a
              cropped logo or blank box. Adding explicit tags ensures every share
              looks sharp and trustworthy.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Key Social Tags at a Glance</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Tag</th>
                    <th className={TH_CLASS}>Purpose</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {TAG_REFERENCE.map((row) => (
                    <tr key={row.tag}>
                      <td className="px-4 py-3 font-mono text-sm font-medium text-[#14532D]">
                        {row.tag}
                      </td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Generated Locally in Your Browser</h2>
            <p className="mt-3">
              Everything runs locally on your device. Nothing is uploaded, stored, or
              logged on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Need Google search previews or full head tags too?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Preview desktop and mobile Google results in the{' '}
              <Link href="/serp-preview" className={LINK_CLASS}>
                SERP Snippet Preview
              </Link>{' '}
              or audit existing pages in the{' '}
              <Link href="/meta-tag-generator" className={LINK_CLASS}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/serp-preview"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open SERP Preview</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/meta-tag-generator"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open Meta Tag Generator</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Getting a Clean Social Share Preview</h2>
            <p className="mt-4 leading-[1.75]">
              Use a 1200×630 image with large text and keep key details away from the edges. Give the full
              https address of the image. If an old preview still appears after an update, the platform has
              probably cached it, so use its sharing debugger where one exists.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={OG_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}