import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { TextSorter } from '../features/text-sorter/TextSorter';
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

const TEXT_SORTER_FAQS: FAQItem[] = [
  {
    question: 'Does this tool upload or store my list?',
    answer:
      'No. Sorting and duplicate removal happen locally in your browser. Your list never leaves your device, so it is safe for email lists, keywords, or private notes.',
  },
  {
    question: 'How does Remove duplicates work?',
    answer:
      'It keeps the first copy of every line and removes any repeated lines below it. With Ignore case turned on, "Apple" and "apple" count as duplicates.',
  },
  {
    question: 'Does A → Z sorting handle numbers properly?',
    answer:
      'Yes. It uses natural numeric sorting, so "Item 2" appears before "Item 10" instead of sorting strictly digit by digit.',
  },
  {
    question: 'Can I sort lines by length?',
    answer:
      'Yes. Choose Shortest first or Longest first to order your list by character count.',
  },
  {
    question: 'Can I randomize or shuffle a list?',
    answer:
      'Yes. Pick Shuffle and click Sort List. Click Re-sort List again whenever you want a fresh random order.',
  },
  {
    question: 'Is there a limit on how many lines I can sort?',
    answer:
      'There is no set limit. Because it runs directly in your browser, lists with thousands of lines sort almost instantly.',
  },
  {
    question: 'Is the Text Sorter & Duplicate Remover free?',
    answer:
      'Yes. It is free to use with no sign-up, no watermarks, and no limits on desktop or mobile.',
  },
];

const SORT_MODE_GUIDE: Array<{ mode: string; description: string }> = [
  { mode: 'A → Z', description: 'Sorts lines alphabetically from A to Z (with natural number order).' },
  { mode: 'Z → A', description: 'Sorts lines in reverse alphabetical order from Z to A.' },
  { mode: 'Shortest first', description: 'Orders lines from fewest characters to most.' },
  { mode: 'Longest first', description: 'Orders lines from most characters to fewest.' },
  { mode: 'Reverse', description: 'Flips the current order of your list upside down.' },
  { mode: 'Shuffle', description: 'Randomizes the order of all lines cleanly.' },
];

export function TextSorterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Text Sorter & Duplicate Remover | VerdiTools',
      description:
        'Sort lines A–Z, Z–A, by length, reverse, or shuffle, and remove duplicate lines in one click. Free, fast, and private in your browser.',
      path: '/text-sorter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Text Sorter & Duplicate Remover',
          url: `${SITE_CONFIG.url}/text-sorter`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based tool to sort text lines alphabetically, by length, reverse, or randomly while removing duplicate and blank lines.',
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
              name: 'Text Sorter & Duplicate Remover',
              item: `${SITE_CONFIG.url}/text-sorter`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: TEXT_SORTER_FAQS.map((item) => ({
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
            { label: 'Text Sorter & Duplicate Remover' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Text Sorter &amp; Duplicate Remover
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Sort lines alphabetically, by length, or randomly, and remove duplicate
            lines in one click. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <TextSorter />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="text-sorter-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Is a Text Sorter &amp; Duplicate Remover?</h2>
            <p className="mt-3">
              Whenever you work with names, SEO keywords, email addresses, or copied
              lists, duplicates and messy ordering slow you down. This tool puts every
              line into clean order and strips out repeated entries in one click.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Sorting Options at a Glance</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Sort Mode</th>
                    <th className={TH_CLASS}>What It Does</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {SORT_MODE_GUIDE.map((row) => (
                    <tr key={row.mode}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">{row.mode}</td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>How to Use It</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>Paste your list into the box above (one item per line).</li>
              <li>Pick a sort mode such as A → Z, Shortest first, or Shuffle.</li>
              <li>Keep Remove duplicates turned on if you only want unique items.</li>
              <li>
                Click <strong>Sort List</strong>, then copy or download the result.
              </li>
            </ol>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your List Stays Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Your data is never uploaded,
              logged, or stored on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Need to clean spaces or change letter case first?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Tidy messy formatting with the{' '}
              <Link href="/text-cleaner" className={LINK_CLASS}>
                Text Cleaner &amp; Formatter
              </Link>{' '}
              or standardize capitalization with the{' '}
              <Link href="/case-converter" className={LINK_CLASS}>
                Case Converter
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
                href="/case-converter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open Case Converter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
          <section>
            <h2 className={H2_CLASS}>Tips for Sorting Email Lists, Keywords and Inventory</h2>
            <p className="mt-4 leading-[1.75]">
              Put one item on each line. “Remove duplicates” is on by default, so turn it off if repeated
              lines matter, for example in a list of orders. With “Ignore case” on, Apple and apple count as
              the same item and the first one is kept.
            </p>
            <p className="mt-3 leading-[1.75]">
              A to Z sorting places item2 before item10. It is not a full numeric sort, so negative numbers
              and decimals may not come out in mathematical order. Use a spreadsheet for those.
            </p>
            <p className="mt-3 leading-[1.75]">
              Messy list? Run it through the{' '}
              <Link href="/text-cleaner" className={LINK_CLASS}>Text Cleaner</Link> first.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={TEXT_SORTER_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}