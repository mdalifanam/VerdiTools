import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { CssFormatter } from '../features/css-formatter/CssFormatter';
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

const CSS_FAQS: FAQItem[] = [
  {
    question: 'Does this CSS Formatter upload my stylesheet?',
    answer:
      'No. Formatting and minifying run locally in your browser using JavaScript. Your CSS never leaves your device.',
  },
  {
    question: 'Does minifying CSS change how my page looks?',
    answer:
      'No. Minifying only removes comments, extra spaces, line breaks, and unnecessary semicolons before closing braces while keeping every selector and property intact.',
  },
  {
    question: 'Will pseudo-classes like :hover or ::before break when formatting?',
    answer:
      'No. The formatter keeps selectors like .card:hover, ::before, and @media queries intact while neatly indenting declarations inside each rule block.',
  },
  {
    question: 'Does it support nested @media and @keyframes blocks?',
    answer:
      'Yes. Nested blocks like @media queries and @keyframes automatically indent one level deeper so the structure stays easy to read.',
  },
  {
    question: 'Is the CSS Formatter & Minifier free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no file size paywalls.',
  },
];

const CSS_MODES: Array<{ mode: string; bestFor: string }> = [
  { mode: 'Format (2 spaces)', bestFor: 'Standard readable indentation for modern stylesheets.' },
  { mode: 'Format (4 spaces)', bestFor: 'Wider spacing for deeply nested @media and @supports rules.' },
  { mode: 'Minify CSS', bestFor: 'Stripping comments and whitespace for faster production loads.' },
];

export function CssFormatterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online CSS Formatter & Minifier | VerdiTools',
      description:
        'Beautify compressed CSS with 2 or 4 spaces or minify stylesheets for faster page loads in one click. Free, fast, and private.',
      path: '/css-formatter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools CSS Formatter & Minifier',
          url: `${SITE_CONFIG.url}/css-formatter`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based CSS formatter and minifier to beautify unreadable stylesheets or compress CSS for production.',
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
              name: 'Developer Tools',
              item: `${SITE_CONFIG.url}/categories#developer`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'CSS Formatter & Minifier',
              item: `${SITE_CONFIG.url}/css-formatter`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: CSS_FAQS.map((item) => ({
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
            { label: 'Developer Tools', href: '/categories#developer' },
            { label: 'CSS Formatter & Minifier' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            CSS Formatter &amp; Minifier
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Beautify compressed stylesheets with clean indentation or minify CSS for
            faster page loads. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <CssFormatter />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="css-formatter-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Why Format or Minify CSS?</h2>
            <p className="mt-3">
              During development, clean indentation makes selectors, properties, and
              media queries easy to read and debug. Before publishing, minifying CSS
              strips comments and whitespace so browsers download smaller stylesheets
              and render pages faster.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Modes at a Glance</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Mode</th>
                    <th className={TH_CLASS}>Best For</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {CSS_MODES.map((row) => (
                    <tr key={row.mode}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">{row.mode}</td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your Stylesheet Stays Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Your CSS is never uploaded,
              logged, or stored on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Formatting HTML markup as well?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Clean, minify, or encode HTML entities right next door with the{' '}
              <Link href="/html-formatter" className={LINK_CLASS}>
                HTML Formatter &amp; Encoder
              </Link>
              .
            </p>
            <div className="mt-4">
              <Link
                href="/html-formatter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open HTML Formatter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
          <section>
            <h2 className={H2_CLASS}>When to Beautify and When to Minify CSS</h2>
            <p className="mt-4 leading-[1.75]">
              Beautify a compressed stylesheet when you need to find a rule or debug a layout. Minify a copy
              for your live site and keep the readable file for editing. Check your pages afterwards,
              especially if your CSS has text inside quotes, such as <code>content</code> values.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={CSS_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}