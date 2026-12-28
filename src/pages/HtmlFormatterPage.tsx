import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { HtmlFormatter } from '../features/html-formatter/HtmlFormatter';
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

const HTML_FAQS: FAQItem[] = [
  {
    question: 'Does this HTML tool upload my code to a server?',
    answer:
      'No. All formatting, minifying, and HTML entity encoding happen locally in your browser using JavaScript. Your markup never leaves your device.',
  },
  {
    question: 'What does Minify HTML remove?',
    answer:
      'Minify removes HTML comments and collapses extra spaces and line breaks between tags so the file is smaller and loads faster.',
  },
  {
    question: 'When should I use Encode Entities?',
    answer:
      'Use Encode Entities when you want to display raw HTML code inside a blog post, tutorial, or web page without the browser rendering the tags. It converts <, >, &, ", and \' into safe entities like &lt; and &gt;.',
  },
  {
    question: 'Does Decode Entities handle numeric character codes too?',
    answer:
      'Yes. It decodes both named entities (&lt;, &gt;, &amp;, &quot;, &nbsp;) and numeric entities (like &#39; or &#x3C;).',
  },
  {
    question: 'Is this HTML Formatter free to use?',
    answer:
      'Yes. It is completely free with no sign-up, no file size paywalls, and no usage limits.',
  },
];

const MODE_GUIDE: Array<{ mode: string; bestFor: string }> = [
  { mode: 'Format (2 spaces)', bestFor: 'Clean, compact indentation for everyday HTML templates.' },
  { mode: 'Format (4 spaces)', bestFor: 'Wider indentation for deeply nested layouts.' },
  { mode: 'Minify', bestFor: 'Stripping comments and whitespace for production builds.' },
  { mode: 'Encode Entities', bestFor: 'Escaping HTML tags so code displays safely as text.' },
  { mode: 'Decode Entities', bestFor: 'Turning &lt;div&gt; entities back into normal HTML.' },
];

export function HtmlFormatterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free HTML Formatter, Minifier & Entity Encoder/Decoder | VerdiTools',
      description:
        'Format messy HTML with 2 or 4 spaces, minify markup for production, or encode and decode HTML entities in one click. Free and private.',
      path: '/html-formatter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools HTML Formatter, Minifier & Encoder/Decoder',
          url: `${SITE_CONFIG.url}/html-formatter`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based HTML formatter, minifier, and HTML entity encoder/decoder. Runs 100% locally with zero uploads.',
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
              name: 'HTML Formatter, Minifier & Encoder/Decoder',
              item: `${SITE_CONFIG.url}/html-formatter`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: HTML_FAQS.map((item) => ({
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
            { label: 'HTML Formatter, Minifier & Encoder/Decoder' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            HTML Formatter, Minifier &amp; Encoder/Decoder
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Beautify messy HTML, minify markup for faster pages, or encode and
            decode HTML entities in one click. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <HtmlFormatter />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="html-formatter-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Does This HTML Tool Do?</h2>
            <p className="mt-3">
              Whether you are inspecting a minified web page, shrinking an email
              template, or escaping HTML tags to show code inside an article, this
              tool handles formatting, minifying, and entity encoding in one simple
              workspace.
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
                  {MODE_GUIDE.map((row) => (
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
              Everything runs locally in your browser. Nothing is uploaded, stored, or
              shared with any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Working with JSON payloads too?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Validate, format, and minify JSON right next door with the{' '}
              <Link href="/json-formatter" className={LINK_CLASS}>
                JSON Formatter, Validator &amp; Minifier
              </Link>
              .
            </p>
            <div className="mt-4">
              <Link
                href="/json-formatter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open JSON Formatter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
          <section>
            <h2 className={H2_CLASS}>Before You Minify or Encode HTML</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-[1.75]">
              <li><strong>Preformatted text:</strong> minifying can change spacing inside pre and textarea elements.</li>
              <li><strong>Inline elements:</strong> removing space between two links or buttons can join them visually.</li>
              <li><strong>Showing code on a page:</strong> encode it so {'<div>'} appears as text instead of becoming an element.</li>
            </ul>
            <p className="mt-4 leading-[1.75]">Formatting does not validate or repair broken HTML.</p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={HTML_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}