import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { TextDiff } from '../features/text-diff/TextDiff';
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

const TEXT_DIFF_FAQS: FAQItem[] = [
  {
    question: 'Does the Text Diff Checker upload my text to a server?',
    answer:
      'No. All comparisons happen locally in your browser using JavaScript. Your text never leaves your device, making it safe for contracts, drafts, and private code.',
  },
  {
    question: 'What do the green and red highlights mean?',
    answer:
      'Green shows text that was added in the Changed version. Red with a strikethrough (or a minus sign in line mode) shows text that was removed from the Original version.',
  },
  {
    question: 'When should I use By words vs By lines?',
    answer:
      'Use By words for articles, emails, and paragraphs so you can spot exact word changes inline. Use By lines for lists, code snippets, or configuration files.',
  },
  {
    question: 'What do Ignore case and Ignore extra spaces do?',
    answer:
      'Ignore case treats uppercase and lowercase letters as the same ("Hello" matches "hello"). Ignore extra spaces skips differences caused only by extra spaces or tabs.',
  },
  {
    question: 'Can I swap the Original and Changed texts?',
    answer:
      'Yes. Click the Swap button in the top bar to flip the two boxes instantly.',
  },
  {
    question: 'Is the Text Diff Checker free?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits.',
  },
];

const DIFF_GUIDE: Array<{ feature: string; bestFor: string }> = [
  { feature: 'By words', bestFor: 'Checking edits in articles, essays, emails, and copy.' },
  { feature: 'By lines', bestFor: 'Comparing lists, code blocks, CSV rows, and config files.' },
  { feature: 'Ignore case', bestFor: 'Focusing on actual wording changes rather than capitalization.' },
  { feature: 'Ignore extra spaces', bestFor: 'Skipping accidental double spaces or indentation shifts.' },
];

export function TextDiffPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Text Diff Checker — Compare Two Texts | VerdiTools',
      description:
        'Compare two texts side by side and highlight added or removed words and lines instantly. Free, fast, and 100% private in your browser.',
      path: '/text-diff',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Text Diff Checker',
          url: `${SITE_CONFIG.url}/text-diff`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based text diff checker to compare two texts by word or by line and highlight every addition and removal.',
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
              name: 'Text Diff Checker',
              item: `${SITE_CONFIG.url}/text-diff`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: TEXT_DIFF_FAQS.map((item) => ({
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
            { label: 'Text Diff Checker' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Text Diff Checker
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Compare two versions of text and spot every added or removed word or
            line in seconds. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <TextDiff />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="text-diff-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Is a Text Diff Checker?</h2>
            <p className="mt-3">
              A text diff checker compares two versions of a document, list, or code
              snippet and highlights exactly what changed between them. Instead of
              reading both drafts line by line, you can see every addition in green
              and every removal in red at a glance.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Comparison Modes at a Glance</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Setting</th>
                    <th className={TH_CLASS}>Best For</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {DIFF_GUIDE.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">{row.feature}</td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>How to Use It</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>Paste your first draft into <strong>Original Text</strong>.</li>
              <li>Paste your updated draft into <strong>Changed Text</strong>.</li>
              <li>Pick <strong>By words</strong> or <strong>By lines</strong>.</li>
              <li>
                Click <strong>Compare Text</strong> to see the highlighted diff, then
                copy or download it if needed.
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
              Need to tidy or sort your text before comparing?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Remove stray spaces with the{' '}
              <Link href="/text-cleaner" className={LINK_CLASS}>
                Text Cleaner &amp; Formatter
              </Link>{' '}
              or order lists with the{' '}
              <Link href="/text-sorter" className={LINK_CLASS}>
                Text Sorter &amp; Duplicate Remover
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/text-cleaner"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open Text Cleaner</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/text-sorter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open Text Sorter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
          <section>
            <h2 className={H2_CLASS}>How to Get a Clear Comparison</h2>
            <p className="mt-4 leading-[1.75]">
              Use “By words” to review edits in an essay, email or contract clause. Use “By lines” for
              lists, settings files and code, where each line is a separate item.
            </p>
            <p className="mt-3 leading-[1.75]">
              Long documents can be compared in one go, though very large texts may take a moment. If the page
              feels slow while you edit, compare one section at a time.
            </p>
            <p className="mt-3 leading-[1.75]">
              Comparing JSON? Format and sort both files in the{' '}
              <Link href="/json-formatter" className={LINK_CLASS}>JSON Formatter</Link> first, so that key
              order doesn’t create false differences.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={TEXT_DIFF_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}