import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { TextReverser } from '../features/text-reverser/TextReverser';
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

const TEXT_REVERSER_FAQS: FAQItem[] = [
  {
    question: 'Does the Text Reverser upload or save my text?',
    answer:
      'No. Everything runs locally in your browser using JavaScript. Your text never leaves your device.',
  },
  {
    question: 'What is the difference between Reverse words and Flip each word?',
    answer:
      'Reverse words changes the order of the words in a sentence ("Hello world" becomes "world Hello"). Flip each word keeps the word order but reverses the letters inside every word ("Hello world" becomes "olleH dlrow").',
  },
  {
    question: 'Does it work with emojis and non-English characters?',
    answer:
      'Yes. It splits text safely by Unicode characters so emojis and accented or non-Latin scripts reverse cleanly without breaking into garbled symbols.',
  },
  {
    question: 'Can I check if a word or sentence is a palindrome?',
    answer:
      'Yes. Whenever your text reads the same forwards and backwards (ignoring spaces and punctuation), a Palindrome badge appears next to the result.',
  },
  {
    question: 'Is the Text Reverser free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits on desktop or mobile.',
  },
];

const MODE_EXAMPLES: Array<{ mode: string; example: string }> = [
  { mode: 'Reverse text', example: '"Hello world" → "dlrow olleH"' },
  { mode: 'Reverse words', example: '"Hello world" → "world Hello"' },
  { mode: 'Flip each word', example: '"Hello world" → "olleH dlrow"' },
  { mode: 'Reverse lines', example: 'Moves the bottom line to the top and top line to the bottom' },
];

export function TextReverserPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Text Reverser — Reverse Text, Words & Lines | VerdiTools',
      description:
        'Reverse text backwards, flip word order, reverse each word, or flip line order in one click. Free, fast, and private in your browser.',
      path: '/text-reverser',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Text Reverser',
          url: `${SITE_CONFIG.url}/text-reverser`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based text reverser to reverse characters, reverse word order, flip each word, or reverse lines instantly.',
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
              name: 'Text Reverser',
              item: `${SITE_CONFIG.url}/text-reverser`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: TEXT_REVERSER_FAQS.map((item) => ({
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
            { label: 'Text Reverser' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Text Reverser
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Reverse text backwards, flip word order, mirror each word, or reverse
            lines in one click. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <TextReverser />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="text-reverser-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Is a Text Reverser?</h2>
            <p className="mt-3">
              A text reverser flips text backwards in seconds—whether you want to
              reverse every character, swap word order, reverse individual words, or
              flip the order of a multi-line list. It is handy for quick formatting,
              puzzles, palindromes, and developer testing.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Reverse Modes at a Glance</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Mode</th>
                    <th className={TH_CLASS}>Example</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {MODE_EXAMPLES.map((row) => (
                    <tr key={row.mode}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">{row.mode}</td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>How to Use It</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>Type or paste your text into the box above.</li>
              <li>Pick one of the four modes: Reverse text, Reverse words, Flip each word, or Reverse lines.</li>
              <li>Click <strong>Reverse Text</strong> to get the flipped output right away.</li>
              <li>Click <strong>Copy</strong> or <strong>Download TXT</strong> to save it.</li>
            </ol>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your Text Stays Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Your text is never uploaded,
              stored, or shared with any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Want to change letter case or sort lines too?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Convert text across 12 formats with the{' '}
              <Link href="/case-converter" className={LINK_CLASS}>
                Case Converter
              </Link>{' '}
              or sort and deduplicate lists with the{' '}
              <Link href="/text-sorter" className={LINK_CLASS}>
                Text Sorter &amp; Duplicate Remover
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
                href="/text-sorter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open Text Sorter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
          <section>
            <h2 className={H2_CLASS}>Practical Uses for Reversed Text</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-[1.75]">
              <li><strong>Newest first:</strong> “Reverse lines” flips a log or timeline that runs oldest to newest.</li>
              <li><strong>Puzzles and games:</strong> “Flip each word” keeps the word order but scrambles how each word reads.</li>
              <li><strong>Palindromes:</strong> words such as level or radar read the same both ways. The check ignores case, spaces and punctuation.</li>
              <li><strong>Testing:</strong> try names, accents and emoji to see how your own app handles them.</li>
            </ul>
            <p className="mt-4 leading-[1.75]">
              Reversing is not encryption. Anyone can undo it, so never use it to hide passwords or private
              information.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={TEXT_REVERSER_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}