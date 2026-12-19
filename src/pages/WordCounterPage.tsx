import {useEffect} from 'react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {WordCounter} from '../features/word-counter/WordCounter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const WORD_COUNTER_FAQS: FAQItem[] = [
  {
    question: 'Does this word counter store or upload what I write?',
    answer:
      'No. All counting and word frequency analysis runs directly inside your browser. Your drafts never leave your device and are never saved on a server.',
  },
  {
    question: 'How is reading time calculated?',
    answer:
      'Reading time is estimated using an average adult reading speed of 200 words per minute. Speaking time is calculated at 130 words per minute, which reflects a comfortable presentation pace.',
  },
  {
    question: 'How does the counter handle multiple spaces or line breaks?',
    answer:
      'Extra spaces, tabs, and blank lines are collapsed automatically so they are never counted as extra words. Paragraph counts ignore empty paragraphs created by extra line breaks.',
  },
  {
    question: 'Why are words like "the" and "and" missing from frequently used words?',
    answer:
      'Common English stop words appear in almost every sentence and add little insight into your topic. Excluding them lets you spot meaningful terms you may be repeating.',
  },
  {
    question: 'Can I check limits for an X post or SEO meta description?',
    answer:
      'Yes. When you click Analyze Text, VerdiTools automatically checks your text against five common limits at once: SEO Title (60 characters), Meta Description (160 characters), X Post (280 characters), Instagram Caption (2,200 characters), and LinkedIn Post (3,000 characters).',
  },
];

export function WordCounterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Word Counter — VerdiTools',
      description:
        'Count words, characters, sentences, paragraphs, reading time, and speaking time instantly. Private browser-based word counter with character limit checker.',
      path: '/word-counter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Word Counter',
          url: `${SITE_CONFIG.url}/word-counter`,
          applicationCategory: 'UtilityApplication',
          operatingSystem: 'All',
          description:
            'Count words, characters, sentences, paragraphs, reading time, and speaking time instantly inside your browser.',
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
              name: 'Word Counter',
              item: `${SITE_CONFIG.url}/word-counter`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: WORD_COUNTER_FAQS.map((item) => ({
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
      {/* Tool Header & Workspace */}
      <section className="border-b border-[#E5E7EB] bg-[#F9FAFB]/40">
        <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">
          <Breadcrumb
            items={[
              {label: 'Home', href: '/'},
              {label: 'Text Tools', href: '/categories#text'},
              {label: 'Word Counter'},
            ]}
          />

          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.005em] text-[#14532D]">
              Free Online Word Counter
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-[#6B7280]">
              Paste your text once and click Analyze Text to reveal word counts,
              readability, pacing, vocabulary insights, and platform limits.
            </p>
          </div>

          <div className="mt-9">
            <WordCounter />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="word-counter-below-tool" />
      </div>

      {/* Original Editorial SEO Content (~850 words) */}
      <article className="mx-auto max-w-[820px] px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.78] text-[#374151]">
          <section>
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              What Is a Word Counter?
            </h2>
            <p className="mt-3.5">
              A word counter is a browser-based writing tool that measures the length
              and structure of a piece of text as you type or paste it. Beyond tallying
              total words, a well-designed counter also reports character counts with
              and without spaces, sentence and paragraph totals, line counts, average
              word length, and estimated reading and speaking times.
            </p>
            <p className="mt-3.5">
              Instead of exporting a draft to a word processor just to check its
              length, you can paste plain text from an email, document, or note app and
              see clear figures immediately.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              Why Is Word Count Important?
            </h2>
            <p className="mt-3.5">
              Length shapes how easily people read and act on what you write. Academic
              assignments, scholarship essays, and editorial briefs typically specify
              exact word ranges so every writer answers the prompt with comparable
              depth. Too short, and key evidence goes missing; too long, and readers
              drift before reaching the conclusion.
            </p>
            <p className="mt-3.5">
              Online publishing relies on length discipline as well. Search snippets
              truncate page titles and meta descriptions that stretch past visual pixel
              thresholds, and social networks enforce strict character ceilings. Keeping
              an eye on both words and characters helps you communicate cleanly before
              you publish.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              How to Use VerdiTools Word Counter
            </h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 marker:font-medium marker:text-[#14532D]">
              <li>
                Type directly into the editor above or paste text from any document,
                email, or web page.
              </li>
              <li>
                Click <strong>Analyze Text</strong> (or press <code>Ctrl+Enter</code>)
                to generate the full report while your text moves neatly underneath for
                quick edits.
              </li>
              <li>
                Review core counts, reading and speaking times, readability score,
                sentence structure, unique vocabulary, and top repeated words in one
                view.
              </li>
              <li>
                Check all five SEO and social character limits simultaneously to catch
                truncation before publishing.
              </li>
              <li>
                Copy the formatted summary report, download it as a <code>.txt</code>{' '}
                file, or edit the text below and click <strong>Re-analyze Text</strong>.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              Word Count vs Character Count
            </h2>
            <p className="mt-3.5">
              Word count measures the number of distinct written units separated by
              spaces or line breaks. It is the standard measure for articles, essays,
              reports, books, and scripts, where pacing and depth matter most.
            </p>
            <p className="mt-3.5">
              Character count measures every individual letter, number, punctuation
              mark, and optionally every space. Platforms with fixed display areas rely
              on character counts because short words and long words take up very
              different amounts of space on screen. A single 12-letter word counts as
              one word, yet consumes twelve characters of a tight headline limit.
            </p>
            <p className="mt-3.5">
              The character count without spaces is useful for translation quotes,
              typography checks, and certain academic guidelines that exclude
              whitespace from their total.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              Who Needs a Word Counter?
            </h2>
            <p className="mt-3.5">
              Students use word counters to stay comfortably inside essay minimums and
              maximums while editing footnotes and introductions. Bloggers, editors,
              and SEO specialists check article depth alongside title and meta
              description limits so search listings stay crisp and complete.
            </p>
            <p className="mt-3.5">
              Copywriters and social media managers rely on exact character limits to
              craft clear headlines without last-minute cropping. Speakers, teachers,
              and podcast hosts check speaking time estimates before stepping up to a
              microphone, ensuring a five-minute talk stays close to five minutes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              Understanding Reading Time
            </h2>
            <p className="mt-3.5">
              Reading time estimates help set realistic expectations before someone
              begins an article or newsletter. VerdiTools uses a benchmark of 200 words
              per minute, which mirrors how most English-speaking adults read
              informative prose silently on a screen. A 600-word article therefore
              shows an estimated reading time of 3 minutes.
            </p>
            <p className="mt-3.5">
              Speaking time runs slower because clear verbal delivery requires natural
              pauses, emphasis, and breath. We calculate speaking time at 130 words per
              minute. A 650-word presentation script takes roughly 5 minutes to deliver
              aloud at a steady, conversational pace.
            </p>
          </section>

          <section id="faq" className="pt-2">
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              Frequently Asked Questions
            </h2>
            <div className="mt-6">
              <FAQ items={WORD_COUNTER_FAQS} defaultOpenIndex={0} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
