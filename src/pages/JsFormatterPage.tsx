import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { JsFormatter } from '../features/js-formatter/JsFormatter';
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

const JS_FAQS: FAQItem[] = [
  {
    question: 'Does this tool execute the JavaScript I paste?',
    answer:
      'No. Your code is treated purely as plain text—it is never executed or evaluated, and it never leaves your browser.',
  },
  {
    question: 'Does minifying preserve strings and template literals?',
    answer:
      'Yes. Single-quoted, double-quoted, and backtick template strings stay intact while comments and unnecessary whitespace outside strings are removed.',
  },
  {
    question: 'When should I use Format vs Minify?',
    answer:
      'Use Format (2 or 4 spaces) when reading minified scripts or cleaning up messy indentation. Use Minify when you want a smaller script for embedding or quick production use.',
  },
  {
    question: 'Is my JavaScript code sent to any server?',
    answer:
      'No. Everything runs locally in your browser with zero uploads or logging.',
  },
  {
    question: 'Is the JavaScript Formatter & Minifier free?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no limits.',
  },
];

const JS_MODES: Array<{ mode: string; bestFor: string }> = [
  { mode: 'Format (2 spaces)', bestFor: 'Standard readable indentation for modern JS and TypeScript.' },
  { mode: 'Format (4 spaces)', bestFor: 'Wider indentation for deeply nested functions and blocks.' },
  { mode: 'Minify JS', bestFor: 'Removing comments and extra whitespace to shrink script size.' },
];

export function JsFormatterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online JavaScript Formatter & Minifier | VerdiTools',
      description:
        'Beautify compressed JavaScript with 2 or 4 spaces or strip comments and whitespace to minify scripts instantly. Free and private.',
      path: '/js-formatter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools JavaScript Formatter & Minifier',
          url: `${SITE_CONFIG.url}/js-formatter`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based JavaScript formatter and minifier to beautify unreadable scripts or compress JS locally.',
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
              name: 'JavaScript Formatter & Minifier',
              item: `${SITE_CONFIG.url}/js-formatter`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: JS_FAQS.map((item) => ({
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
            { label: 'JavaScript Formatter & Minifier' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            JavaScript Formatter &amp; Minifier
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Beautify minified scripts with clean indentation or remove comments and
            whitespace to shrink JS files. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <JsFormatter />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="js-formatter-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Why Format or Minify JavaScript?</h2>
            <p className="mt-3">
              Formatting turns dense single-line scripts into clean, indented code
              that is easy to read and debug. Minifying strips comments and extra
              whitespace to reduce file size when shipping lightweight snippets.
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
                  {JS_MODES.map((row) => (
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
            <h2 className={H2_CLASS}>Your Code Stays Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Your scripts are never
              executed, uploaded, or stored on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Working on CSS or JSON as well?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Clean stylesheets in the{' '}
              <Link href="/css-formatter" className={LINK_CLASS}>
                CSS Formatter &amp; Minifier
              </Link>{' '}
              or validate payloads in the{' '}
              <Link href="/json-formatter" className={LINK_CLASS}>
                JSON Formatter
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/css-formatter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open CSS Formatter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/json-formatter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open JSON Formatter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
          <section>
            <h2 className={H2_CLASS}>Format for Reading, Minify With Care</h2>
            <p className="mt-4 leading-[1.75]">
              Formatting helps you read compressed scripts, such as a snippet from a third-party widget.
              Minifying removes comments and extra whitespace from small scripts. Always keep the original
              file and test the minified copy before using it.
            </p>
            <p className="mt-3 leading-[1.75]">
              The minifier reads your code with a JavaScript parser and keeps line breaks where the original
              had them. It does not rename variables, so for a production app a build tool such as Vite or
              esbuild will give smaller files.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={JS_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}