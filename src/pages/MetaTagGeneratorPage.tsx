import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { MetaTagGenerator } from '../features/meta-tag-generator/MetaTagGenerator';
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

const META_FAQS: FAQItem[] = [
  {
    question: 'What is the ideal length for an SEO title tag?',
    answer:
      'Aim for 50 to 60 characters. Titles longer than 60 characters are often truncated with an ellipsis in Google search results.',
  },
  {
    question: 'How long should a meta description be?',
    answer:
      'Keep meta descriptions between 140 and 160 characters so your full summary displays cleanly without getting cut off on desktop or mobile.',
  },
  {
    question: 'Why should I include Open Graph and Twitter Card tags?',
    answer:
      'Open Graph (og:title, og:description, og:image) and Twitter Card tags control how your link looks when shared on Facebook, LinkedIn, WhatsApp, Discord, and X.',
  },
  {
    question: 'Does the Meta Tag Analyzer send my HTML to a server?',
    answer:
      'No. Both generating and analyzing happen 100% locally in your browser using JavaScript. Nothing is uploaded or stored.',
  },
  {
    question: 'Is the Meta Tag Generator & Analyzer free?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits.',
  },
];

const SEO_TAG_GUIDE: Array<{ tag: string; purpose: string }> = [
  { tag: '<title>', purpose: 'Main clickable headline shown in Google search results and browser tabs.' },
  { tag: 'meta description', purpose: 'Short summary snippet shown beneath the title in search results.' },
  { tag: 'link rel="canonical"', purpose: 'Tells search engines which URL is the primary version of a page.' },
  { tag: 'meta robots', purpose: 'Controls whether search engines should index the page or follow its links.' },
  { tag: 'og:* & twitter:*', purpose: 'Sets the title, summary, and preview image for social media shares.' },
];

export function MetaTagGeneratorPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Meta Tag Generator & SEO Analyzer | VerdiTools',
      description:
        'Generate SEO meta tags, Open Graph, and Twitter Cards with a live Google search preview, or audit any HTML head in one click. Free and private.',
      path: '/meta-tag-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Meta Tag Generator & Analyzer',
          url: `${SITE_CONFIG.url}/meta-tag-generator`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based SEO meta tag generator with Google SERP preview and HTML head analyzer.',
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
              name: 'Meta Tag Generator & Analyzer',
              item: `${SITE_CONFIG.url}/meta-tag-generator`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: META_FAQS.map((item) => ({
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
            { label: 'Meta Tag Generator & Analyzer' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Meta Tag Generator &amp; Analyzer
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Build clean SEO, Open Graph, and Twitter Card meta tags with a live
            Google snippet preview—or audit any HTML <code>&lt;head&gt;</code> in
            seconds.
          </p>
        </div>

        <div className="mt-8">
          <MetaTagGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder
          slotId="meta-tag-generator-mid"
          format="horizontal"
          className="my-8"
        />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Why Meta Tags Matter for SEO</h2>
            <p className="mt-3">
              Meta tags tell search engines and social platforms what your page is
              about before anyone clicks. A crisp title, clear description, and
              canonical link improve click-through rates and keep your pages cleanly
              indexed.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Essential Head Tags at a Glance</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Tag</th>
                    <th className={TH_CLASS}>Purpose</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {SEO_TAG_GUIDE.map((row) => (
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
            <h2 className={H2_CLASS}>Your Code Stays Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Nothing is uploaded, stored, or
              logged on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Fine-tuning your headline or HTML markup?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Convert headlines to Title Case in the{' '}
              <Link href="/case-converter" className={LINK_CLASS}>
                Case Converter
              </Link>{' '}
              or tidy your page markup in the{' '}
              <Link href="/html-formatter" className={LINK_CLASS}>
                HTML Formatter &amp; Encoder
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/case-converter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open Case Converter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/html-formatter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open HTML Formatter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Writing Meta Tags People Want to Click</h2>
            <p className="mt-4 leading-[1.75]">
              Give every page its own title that says what the page does. Write a description with one clear
              benefit, and keep the promise on the page. Google may rewrite either one, and it does not use
              the meta keywords tag for ranking.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={META_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}