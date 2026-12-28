import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { TextCleaner } from '../features/text-cleaner/TextCleaner';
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

const TEXT_CLEANER_FAQS: FAQItem[] = [
  {
    question: 'Does the Text Cleaner upload or save my text?',
    answer:
      'No. Everything runs locally in your browser using JavaScript. Your text never leaves your device, so it is safe for private notes, drafts, and client work.',
  },
  {
    question: 'How do I remove extra spaces and blank lines?',
    answer:
      'Both Remove extra spaces and Remove blank lines are already turned on by default. Just paste your text and click Clean Text.',
  },
  {
    question: 'How do I fix broken lines copied from a PDF?',
    answer:
      'Turn on Join all lines and click Clean Text. It merges broken lines into one clean paragraph with single spaces.',
  },
  {
    question: 'How does Remove duplicate lines work?',
    answer:
      'It keeps the first copy of each line and removes repeated lines below it, ignoring uppercase and lowercase differences.',
  },
  {
    question: 'Can it strip HTML tags from web copy?',
    answer:
      'Yes. Turn on Remove HTML tags to strip tags like <p>, <div>, and <a> while keeping the readable text inside.',
  },
  {
    question: 'What does Fix smart quotes do?',
    answer:
      'It converts curly quotes (“ ” ‘ ’) and long dashes (—) into plain straight quotes and hyphens so your text works cleanly in code, CSVs, and forms.',
  },
  {
    question: 'Is the Text Cleaner & Formatter free?',
    answer:
      'Yes. It is free to use with no account, no sign-up, and no usage limits on desktop or mobile.',
  },
];

const OPTION_GUIDE: Array<{ option: string; whatItDoes: string }> = [
  {
    option: 'Remove extra spaces',
    whatItDoes: 'Trims leading/trailing spaces and turns double spaces into one.',
  },
  {
    option: 'Remove blank lines',
    whatItDoes: 'Deletes empty lines between paragraphs or list items.',
  },
  {
    option: 'Join all lines',
    whatItDoes: 'Merges multiple lines into a single clean paragraph.',
  },
  {
    option: 'Remove duplicate lines',
    whatItDoes: 'Keeps only the first occurrence of each repeated line.',
  },
  {
    option: 'Remove HTML tags',
    whatItDoes: 'Strips HTML markup and decodes basic entities like &amp;.',
  },
  {
    option: 'Fix smart quotes',
    whatItDoes: 'Turns curly quotes and em-dashes into standard straight characters.',
  },
];

export function TextCleanerPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Text Cleaner & Formatter | VerdiTools',
      description:
        'Clean messy text in one click: remove extra spaces, blank lines, line breaks, duplicate lines, HTML tags, and smart quotes. Free and private.',
      path: '/text-cleaner',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Text Cleaner & Formatter',
          url: `${SITE_CONFIG.url}/text-cleaner`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based text cleaner and formatter to remove extra spaces, blank lines, duplicate lines, HTML tags, and smart quotes.',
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
              name: 'Text Tools',
              item: `${SITE_CONFIG.url}/categories`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Text Cleaner & Formatter',
              item: `${SITE_CONFIG.url}/text-cleaner`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: TEXT_CLEANER_FAQS.map((item) => ({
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
            { label: 'Text Tools', href: '/categories' },
            { label: 'Text Cleaner & Formatter' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Text Cleaner &amp; Formatter
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Remove extra spaces, blank lines, duplicate lines, and HTML tags in one
            click. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <TextCleaner />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="text-cleaner-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Is a Text Cleaner &amp; Formatter?</h2>
            <p className="mt-3">
              Copying text from PDFs, emails, or web pages often brings extra spaces,
              empty lines, broken paragraphs, or leftover HTML tags. This tool strips
              out that clutter in one click so your text is clean and ready to use.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>What Each Option Does</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Option</th>
                    <th className={TH_CLASS}>What It Does</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {OPTION_GUIDE.map((row) => (
                    <tr key={row.option}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">{row.option}</td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.whatItDoes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>How to Use It</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>Paste your text into the box above.</li>
              <li>Click the cleanup pills you want turned on.</li>
              <li>
                Click <strong>Clean Text</strong> to see the tidy version right away.
              </li>
              <li>
                Click <strong>Copy</strong> or <strong>Download TXT</strong> to save it.
              </li>
            </ol>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your Text Stays Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Nothing is uploaded, stored, or
              shared with any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Need to fix letter case or check word count next?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Convert headlines with the{' '}
              <Link href="/case-converter" className={LINK_CLASS}>
                Case Converter
              </Link>{' '}
              or check length and reading time in the{' '}
              <Link href="/word-counter" className={LINK_CLASS}>
                Word Counter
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
                href="/word-counter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open Word Counter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
          <section>
            <h2 className={H2_CLASS}>Cleaning Text Copied From PDFs, Emails and Web Pages</h2>
            <p className="mt-4 leading-[1.75]">
              Copied text often arrives with double spaces, empty lines and lines that break halfway through
              a sentence. Pick options based on where the text came from.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-[1.75]">
              <li><strong>PDF:</strong> remove extra spaces and line breaks. Clean one paragraph at a time so separate paragraphs don’t merge.</li>
              <li><strong>Web page or CMS:</strong> remove HTML tags and blank lines.</li>
              <li><strong>Word processor to code:</strong> fix smart quotes. This also turns long dashes into hyphens, so leave it off for finished prose.</li>
            </ul>
            <p className="mt-4 leading-[1.75]">
              Check the result before publishing. Tag removal can also delete ordinary text written between
              &lt; and &gt;, and it is not a security filter for untrusted HTML. To compare the cleaned copy
              with the original, use the <Link href="/text-diff" className={LINK_CLASS}>Text Diff Checker</Link>.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={TEXT_CLEANER_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}