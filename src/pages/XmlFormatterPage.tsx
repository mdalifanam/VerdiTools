import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { XmlFormatter } from '../features/xml-formatter/XmlFormatter';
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

const XML_FAQS: FAQItem[] = [
  {
    question: 'Does this XML Formatter upload my file to a server?',
    answer:
      'No. Validation, formatting, and minifying happen locally in your browser using JavaScript. Your XML never leaves your device.',
  },
  {
    question: 'Does it validate XML syntax before formatting?',
    answer:
      'Yes. It checks your XML with your browser’s built-in XML parser and clearly reports syntax issues like unclosed tags, mismatched tag names, or unescaped characters.',
  },
  {
    question: 'Can I format sitemap.xml, RSS feeds, and SVG files?',
    answer:
      'Yes. Any well-formed XML document—including sitemap.xml, RSS/Atom feeds, Android manifests, SOAP payloads, and SVG markup—can be formatted or minified here.',
  },
  {
    question: 'Does it preserve XML declarations and CDATA blocks?',
    answer:
      'Yes. Processing instructions like <?xml version="1.0"?>, comments, self-closing tags, and <![CDATA[...]]> sections are preserved when formatting.',
  },
  {
    question: 'Is the XML Formatter free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits.',
  },
];

const XML_MODES: Array<{ mode: string; bestFor: string }> = [
  { mode: 'Format (2 spaces)', bestFor: 'Clean, compact indentation for sitemaps, feeds, and configs.' },
  { mode: 'Format (4 spaces)', bestFor: 'Wider indentation for deeply nested XML trees.' },
  { mode: 'Minify XML', bestFor: 'Removing comments and extra whitespace for smaller payloads.' },
];

export function XmlFormatterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online XML Formatter, Validator & Minifier | VerdiTools',
      description:
        'Format, validate, and minify XML files cleanly in your browser. Great for sitemaps, RSS feeds, and API responses with zero uploads.',
      path: '/xml-formatter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools XML Formatter',
          url: `${SITE_CONFIG.url}/xml-formatter`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based XML formatter, validator, and minifier with 2 or 4 space indentation. Runs 100% locally.',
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
              name: 'XML Formatter',
              item: `${SITE_CONFIG.url}/xml-formatter`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: XML_FAQS.map((item) => ({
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
            { label: 'XML Formatter' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            XML Formatter
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Validate syntax, beautify nested tags with clean indentation, or minify
            XML in one click. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <XmlFormatter />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="xml-formatter-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Does an XML Formatter Do?</h2>
            <p className="mt-3">
              XML feeds, sitemaps, and API responses often arrive compressed onto a
              single line. This tool validates your XML for syntax errors and indents
              every nested element cleanly—or minifies it back into a compact line
              whenever you need smaller output.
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
                  {XML_MODES.map((row) => (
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
            <h2 className={H2_CLASS}>Your XML Stays Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Nothing is uploaded, logged, or
              stored on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Working with JSON or HTML too?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Format API payloads in the{' '}
              <Link href="/json-formatter" className={LINK_CLASS}>
                JSON Formatter
              </Link>{' '}
              or tidy web markup in the{' '}
              <Link href="/html-formatter" className={LINK_CLASS}>
                HTML Formatter &amp; Encoder
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/json-formatter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open JSON Formatter</span>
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
            <h2 className={H2_CLASS}>Checking Sitemaps, Feeds and API Responses</h2>
            <p className="mt-4 leading-[1.75]">
              Common XML errors include a missing closing tag, tag names with different capital letters, and
              a bare {'&'} that should be written as {'&amp;'}. A file can be well formed and still be a bad
              sitemap, so also check that it lists the correct URLs. Minifying removes comments.
            </p>
          </section>


          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={XML_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}