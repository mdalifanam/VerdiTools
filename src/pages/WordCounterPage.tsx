import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {WordCounter} from '../features/word-counter/WordCounter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2_CLASS =
  'font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]';
const H3_CLASS = 'font-display text-[20px] font-medium text-[#14532D]';
const LINK_CLASS =
  'font-medium text-[#14532D] underline decoration-[#14532D]/30 underline-offset-2 hover:decoration-[#14532D]';
const TABLE_WRAP_CLASS = 'mt-5 overflow-x-auto rounded-xl border border-[#E5E7EB]';
const TABLE_CLASS = 'w-full border-collapse text-left text-[15px]';
const THEAD_CLASS = 'bg-[#F9FAFB] text-[#14532D]';
const TH_CLASS = 'px-4 py-3 font-medium';
const TBODY_CLASS = 'divide-y divide-[#E5E7EB]';

const WORD_COUNTER_FAQS: FAQItem[] = [
  {
    question: 'Does this word counter store or upload what I write?',
    answer:
      'No. Counting and word frequency analysis both run inside your browser, on your own device. Your text isn’t sent to a server or saved anywhere, so it’s fine to paste in drafts, essays or work documents.',
  },
  {
    question: 'How is reading time calculated?',
    answer:
      'Reading time uses an average adult reading speed of 200 words per minute. Speaking time uses 130 words per minute, which is a comfortable pace for a talk or a presentation. Real people read and speak faster or slower, so treat both numbers as a good estimate rather than an exact figure.',
  },
  {
    question: 'How does the counter handle extra spaces and line breaks?',
    answer:
      'Extra spaces, tabs and blank lines are collapsed automatically, so they never inflate your word count. Empty paragraphs created by stray line breaks are ignored in the paragraph count too.',
  },
  {
    question: 'What is the difference between word count and character count?',
    answer:
      'Word count is the number of words in your text. Character count is every letter, number and punctuation mark, with or without spaces. Essays and articles are usually measured in words. Titles, meta descriptions and social posts are usually measured in characters.',
  },
  {
    question: 'Why are words like “the” and “and” missing from the frequently used words?',
    answer:
      'Very common words such as “the”, “and” and “of” show up in nearly every sentence, so they tell you nothing about your topic. Leaving them out makes it easier to spot the meaningful words you may be repeating too often.',
  },
  {
    question: 'Can I check the limit for an X post or a meta description?',
    answer:
      'Yes. When you click Analyze Text, the tool checks your text against five common limits at once: SEO Title (60 characters), Meta Description (160 characters), X Post (280 characters), Instagram Caption (2,200 characters) and LinkedIn Post (3,000 characters).',
  },
  {
    question: 'How many words make one page?',
    answer:
      'It depends on font size and spacing, but a common rule of thumb is about 500 words for a single-spaced page and about 250 words for a double-spaced page, in a standard 12-point font.',
  },
  {
    question: 'Can I use it to check an essay against a word limit?',
    answer:
      'Yes, that’s one of the most common uses. Paste the essay, click Analyze Text, and compare the total with your limit. If your instructions say whether references and headings count, check that too, because you may need to paste the sections separately.',
  },
  {
    question: 'Is the Word Counter free?',
    answer:
      'Yes. It’s free, with no account and nothing to install. It works the same on a phone, tablet or computer.',
  },
];

const PAGE_ROWS: Array<{words: string; single: string; double: string; read: string; speak: string}> = [
  {words: '250 words', single: '½ page', double: '1 page', read: '1 min', speak: '2 min'},
  {words: '500 words', single: '1 page', double: '2 pages', read: '3 min', speak: '4 min'},
  {words: '1,000 words', single: '2 pages', double: '4 pages', read: '5 min', speak: '8 min'},
  {words: '1,500 words', single: '3 pages', double: '6 pages', read: '8 min', speak: '12 min'},
  {words: '2,000 words', single: '4 pages', double: '8 pages', read: '10 min', speak: '15 min'},
  {words: '5,000 words', single: '10 pages', double: '20 pages', read: '25 min', speak: '38 min'},
];

const LIMIT_ROWS: Array<{where: string; limit: string; note: string}> = [
  {where: 'SEO title', limit: '60 characters', note: 'Longer titles are often cut off in search results'},
  {where: 'Meta description', limit: '160 characters', note: 'The short summary shown under your link'},
  {where: 'X post', limit: '280 characters', note: 'Hard limit for a standard post'},
  {where: 'Instagram caption', limit: '2,200 characters', note: 'Only the first lines show before “more”'},
  {where: 'LinkedIn post', limit: '3,000 characters', note: 'The first lines matter most in the feed'},
];

export function WordCounterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Word Counter & Character Counter | VerdiTools',
      description:
        'Count words, characters, sentences and paragraphs, and see reading time, speaking time and limits for X, Instagram and SEO. Free and private.',
      path: '/word-counter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Word Counter',
          url: `${SITE_CONFIG.url}/word-counter`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free online word counter and character counter with reading time, speaking time, readability, repeated words and character limit checks. Runs locally in your browser.',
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

      {/* Editorial SEO content */}
      <article className="mx-auto max-w-[820px] px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.78] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Is a Word Counter?</h2>
            <p className="mt-3.5">
              A word counter tells you how long your text is. You paste or type
              something in, and it shows the number of words right away, along with
              characters, sentences, paragraphs and lines.
            </p>
            <p className="mt-3.5">
              This one goes a bit further. It also estimates how long your text takes
              to read and to say out loud, gives it a readability score, lists the
              words you use most, and checks the length against the limits for search
              results and social media. You get all of that from one click, without
              opening a word processor.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Why Word Count Matters</h2>
            <p className="mt-3.5">
              Most of us only think about length when someone gives us a number. A
              teacher asks for 1,500 words. An editor wants 800. A scholarship form
              stops accepting text at 650. Going well over or under can cost you
              marks, or the whole submission.
            </p>
            <p className="mt-3.5">
              Length also affects readers. A short, focused post gets finished. A
              long one can still work, but only if every section earns its place.
              Counting your words while you edit is a simple way to spot padding and
              to see where a draft has become too thin.
            </p>
            <p className="mt-3.5">
              And for anything online, characters matter as much as words. A title
              that runs too long gets cut off in search results, and a post that
              goes over the limit on X simply won’t send.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>How to Use the Word Counter</h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 marker:font-medium marker:text-[#14532D]">
              <li>
                Type directly into the editor above, or paste text from a document,
                email or web page.
              </li>
              <li>
                Click <strong>Analyze Text</strong>, or press <code>Ctrl+Enter</code>.
                The report appears and your text moves underneath so you can keep
                editing.
              </li>
              <li>
                Look through the results: core counts, reading and speaking time,
                readability, sentence structure, unique words and the words you
                repeat most.
              </li>
              <li>
                Check the character limits for SEO titles, meta descriptions and
                social posts to see if anything would be cut off.
              </li>
              <li>
                Copy the summary, download it as a <code>.txt</code> file, or edit
                your text and click <strong>Re-analyze Text</strong>.
              </li>
            </ol>
          </section>

          <section>
            <h2 className={H2_CLASS}>Word Count vs Character Count</h2>
            <p className="mt-3.5">
              They answer different questions, and mixing them up is a common
              mistake.
            </p>
            <p className="mt-3.5">
              <strong>Word count</strong> is how many words you wrote. It’s the
              usual measure for essays, articles, reports, books and scripts, where
              what matters is how much you have to say.
            </p>
            <p className="mt-3.5">
              <strong>Character count</strong> is every letter, number, space and
              punctuation mark. It’s what matters when there’s a fixed amount of
              room, like a headline, a meta description or a tweet. One long word
              still counts as a single word, but it can take up a lot of characters.
            </p>
            <p className="mt-3.5">
              You’ll also see <strong>characters without spaces</strong>. Some
              translators price jobs this way, and some forms and assignments ask for
              it, so it’s worth checking which number the person who set the task
              means.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>How Many Words Is That? A Quick Guide</h2>
            <p className="mt-3.5">
              People often know the length they need in pages, not words, or the other
              way round. These are rough figures for standard 12-point text. The
              reading and speaking times use the same speeds as the tool, 200 and 130
              words per minute.
            </p>
            <div className={TABLE_WRAP_CLASS}>
              <table className={`${TABLE_CLASS} min-w-[620px]`}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Words</th>
                    <th className={TH_CLASS}>Single-spaced</th>
                    <th className={TH_CLASS}>Double-spaced</th>
                    <th className={TH_CLASS}>Reading time</th>
                    <th className={TH_CLASS}>Speaking time</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {PAGE_ROWS.map((row) => (
                    <tr key={row.words}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">
                        {row.words}
                      </td>
                      <td className="px-4 py-3">{row.single}</td>
                      <td className="px-4 py-3">{row.double}</td>
                      <td className="px-4 py-3">{row.read}</td>
                      <td className="px-4 py-3">{row.speak}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              Fonts, margins and headings change the page count a lot, so use these as
              a starting point. If a page number really matters, the word count is the
              safer thing to aim for.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Character Limits You’ll Run Into</h2>
            <p className="mt-3.5">
              These are the five limits the tool checks for you every time you click
              Analyze Text.
            </p>
            <div className={TABLE_WRAP_CLASS}>
              <table className={`${TABLE_CLASS} min-w-[560px]`}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Where</th>
                    <th className={TH_CLASS}>Limit</th>
                    <th className={TH_CLASS}>Worth knowing</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {LIMIT_ROWS.map((row) => (
                    <tr key={row.where}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">
                        {row.where}
                      </td>
                      <td className="px-4 py-3">{row.limit}</td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              The 60 and 160 figures for titles and descriptions are guidelines, not
              strict rules. Search engines cut text by its width on screen, not by
              character count, so a title full of narrow letters may fit and one full
              of wide letters may not. Google explains how it builds snippets in its{' '}
              <a
                href="https://developers.google.com/search/docs/appearance/snippet"
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                Search Central documentation
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Who Uses a Word Counter?</h2>
            <h3 className={`${H3_CLASS} mt-5`}>Students</h3>
            <p className="mt-2">
              Essays, applications and assignments nearly always come with a length
              requirement. Checking as you edit saves you from a painful cut at the
              last minute, or from padding a thin answer.
            </p>
            <h3 className={`${H3_CLASS} mt-5`}>Bloggers and SEO writers</h3>
            <p className="mt-2">
              Article length, title length and meta description length all matter
              when you publish. It helps to check them in one place before the post
              goes live.
            </p>
            <h3 className={`${H3_CLASS} mt-5`}>Social media managers</h3>
            <p className="mt-2">
              Every network has its own cut-off. Knowing exactly how close you are
              means you can fine-tune a caption instead of guessing what will be
              trimmed.
            </p>
            <h3 className={`${H3_CLASS} mt-5`}>Speakers and teachers</h3>
            <p className="mt-2">
              The speaking time estimate is handy for a talk, a lesson or a podcast
              intro. If you have five minutes, you’ll want to be near 650 words, not
              1,200.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>How Reading and Speaking Time Are Worked Out</h2>
            <p className="mt-3.5">
              Reading time assumes 200 words per minute, a typical pace for an adult
              reading ordinary text on a screen. At that speed a 600-word article
              takes about three minutes.
            </p>
            <p className="mt-3.5">
              Speaking is slower, because you pause, breathe and stress words. The
              tool uses 130 words per minute for that, so a 650-word script runs for
              about five minutes at an easy pace.
            </p>
            <p className="mt-3.5">
              These are averages. A technical article, a poem, or a nervous
              presenter will all take longer. Use the numbers to plan, then time
              yourself once if it really matters.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Tips for Tightening Your Writing</h2>
            <p className="mt-3.5">
              Once you can see the numbers, a few habits make your writing cleaner.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-[#14532D]">
              <li>
                Check the <strong>most used words</strong> list. If one word keeps
                appearing in every paragraph, swap some of them out or cut the
                sentence.
              </li>
              <li>
                Look at your <strong>sentence count</strong> against your word count.
                Very long average sentences are usually harder to read, so break a
                few in two.
              </li>
              <li>
                Watch the <strong>readability score</strong> as you edit. Simpler
                words and shorter sentences generally push it in the right
                direction.
              </li>
              <li>
                Cut filler such as “really”, “very”, “in order to” and “the fact
                that”. You’ll often lose a few dozen words and lose nothing else.
              </li>
              <li>
                Aim for your target length <strong>after</strong> you’ve finished
                the idea, not before. Write first, then trim.
              </li>
            </ul>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your Writing Stays Private</h2>
            <p className="mt-3.5">
              All the counting happens inside your browser. Nothing is uploaded or
              saved, and there’s no sign-up, so you can safely check unpublished work,
              client documents or personal writing.
            </p>
            <p className="mt-3.5">
              Need to fix capitalization before you count? Try the{' '}
              <Link href="/case-converter" className={LINK_CLASS}>
                Case Converter
              </Link>
              , or browse our other{' '}
              <Link href="/categories#text" className={LINK_CLASS}>
                text tools
              </Link>{' '}
              and{' '}
              <Link href="/all-tools" className={LINK_CLASS}>
                everything on VerdiTools
              </Link>
              .
            </p>
          </section>

          <section className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F0FDF4]/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h2 className="font-display text-xl font-medium tracking-[0.005em] text-[#14532D]">
                Need to fix capital letters first?
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                The Case Converter turns your text into Title Case, Sentence case,
                camelCase, snake_case and nine other formats in one click.
              </p>
            </div>
            <Link
              href="/case-converter"
              className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#166534]"
            >
              <span>Open Case Converter</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </section>

          <section id="faq" className="pt-2">
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-6">
              <FAQ items={WORD_COUNTER_FAQS} defaultOpenIndex={0} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}