import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {WordCounter} from '../features/word-counter/WordCounter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this word counter store, log, or upload what I write?',
    answer:
      'No. Every count, readability calculation, and word-frequency check runs directly inside your browser on your own device. Nothing is sent to a server, logged, or saved in a database, so you can safely paste unpublished drafts, academic essays, legal notes, or client documents.',
  },
  {
    question: 'Do I need to click a button to see my word and character count?',
    answer:
      'No. Words, characters, sentences, and paragraphs update live as you type or paste. The full breakdown—reading time, readability score, top repeated words, and platform character limits—appears automatically below the editor. Pressing Analyze Text (or Ctrl+Enter) simply scrolls you straight to that report.',
  },
  {
    question: 'How are reading time, speaking time, and skimming time calculated?',
    answer:
      'Reading time uses 200 words per minute (an average adult pace on a screen). Speaking time uses 130 words per minute, which leaves room for natural pauses and emphasis during a presentation or video script. Skimming time uses 320 words per minute for quick scanning. Treat all three as practical planning estimates rather than stopwatch figures.',
  },
  {
    question: 'Do extra spaces, tabs, or blank lines inflate the word count?',
    answer:
      'No. Multiple spaces, tabs, and stray blank lines are collapsed automatically when counting words and paragraphs, so messy copy-pasted text never gives you a false total.',
  },
  {
    question: 'What is the difference between word count and character count?',
    answer:
      'Word count measures how many words are in your text and is the standard unit for essays, blog posts, reports, and books. Character count measures every letter, number, punctuation mark, and space (with a separate count excluding spaces), which is what matters for Google title tags, meta descriptions, and social media posts.',
  },
  {
    question: 'Why does my word count differ slightly from Microsoft Word or Google Docs?',
    answer:
      'Different editors handle edge cases like hyphenated compounds (for example, "well-known"), slashes ("and/or"), numbers, and em-dashes differently. One tool may count "well-known" as one word while another counts it as two. For strict academic or grant deadlines, stay 2% to 3% below the hard cap so minor counting differences never hurt your submission.',
  },
  {
    question: 'Why are words like “the” and “and” missing from the Top Words list?',
    answer:
      'Common function words such as "the", "and", "of", and "to" appear in almost every English sentence and tell you nothing about your actual topic. Filtering out these stop words brings your real subject words—and any unintentional repetition—straight to the top.',
  },
  {
    question: 'What is a good Flesch Reading Ease score for web content?',
    answer:
      'For blog posts, landing pages, and general articles, a score between 60 and 75 ("Plain English" to "Fairly easy") is the sweet spot. It reads smoothly on phones without feeling oversimplified. Technical documentation and academic papers naturally sit lower (30 to 50) because of specialized terminology.',
  },
  {
    question: 'How many words make one page?',
    answer:
      'In a standard 12-point font (such as Times New Roman or Arial) with 1-inch margins, one single-spaced page holds roughly 500 words and one double-spaced page holds roughly 250 words. Headings, bullet lists, and images reduce the word count per page.',
  },
  {
    question: 'Is there a limit on how much text I can check, and is it free?',
    answer:
      'It is completely free with no account, no sign-up, and no paywall. Because everything runs locally in your browser, you can paste anything from a single headline to a full dissertation chapter and get instant results on desktop or mobile.',
  },
];

const PAGES = [
  ['100 words', '⅕ page', '⅖ page', '30 sec', '47 sec'],
  ['250 words', '½ page', '1 page', '1 min 15 sec', '1 min 56 sec'],
  ['500 words', '1 page', '2 pages', '2 min 30 sec', '3 min 51 sec'],
  ['1,000 words', '2 pages', '4 pages', '5 min', '7 min 42 sec'],
  ['1,500 words', '3 pages', '6 pages', '7 min 30 sec', '11 min 33 sec'],
  ['2,000 words', '4 pages', '8 pages', '10 min', '15 min 24 sec'],
  ['5,000 words', '10 pages', '20 pages', '25 min', '38 min 28 sec'],
];

const CONTENT_LENGTHS = [
  ['Cover letter', '250 – 400 words', 'Long enough to show fit, short enough to scan in 60 seconds'],
  ['College admission essay', '500 – 650 words', 'Common App personal statement caps strictly at 650 words'],
  ['High school / undergrad essay', '1,000 – 2,500 words', 'Check whether titles, footnotes, and references are excluded'],
  ['Standard blog post / guide', '1,200 – 2,200 words', 'Covers a topic thoroughly without padding'],
  ['Short-form video script (1 min)', '130 – 150 words', 'Comfortable speaking pace for Reels, Shorts, and TikTok'],
  ['5-minute presentation', '600 – 700 words', 'Leaves breathing room for slides, pauses, and questions'],
  ['Short story / novella', '1,500 – 7,500+ words', 'Most literary magazines cap short fiction around 5,000 words'],
];

const LIMITS = [
  ['SEO title', '60 characters', 'Google truncates by pixel width (~580px on desktop), so 50–60 chars is safest'],
  ['Meta description', '160 characters', 'Desktop snippets usually show 140–160 chars; mobile often trims near 120'],
  ['X (Twitter) post', '280 characters', 'Hard limit for standard posts; URLs count as 23 characters'],
  ['Instagram caption', '2,200 characters', 'Only the first ~125 characters show before the “more” cut-off'],
  ['LinkedIn post', '3,000 characters', 'The opening 2–3 lines decide whether readers click “see more”'],
];

const READABILITY_BANDS = [
  ['90 – 100', 'Very easy', '5th grade and general readers', 'Short, direct sentences; ideal for quick UI copy and instructions'],
  ['80 – 89', 'Easy to read', '6th grade / casual web reading', 'Conversational emails, newsletters, and social posts'],
  ['70 – 79', 'Fairly easy', '7th grade / broad audience', 'Consumer blogs, product pages, and tutorials'],
  ['60 – 69', 'Plain English', '8th–9th grade / ideal for blogs', 'The gold standard for clear business writing and SEO articles'],
  ['50 – 59', 'Moderate', '10th–12th grade / informative copy', 'In-depth journalism, trade guides, and whitepapers'],
  ['30 – 49', 'Fairly complex', 'College / professional writing', 'University essays, technical specs, and policy drafts'],
  ['0 – 29', 'Complex', 'Academic or legal reading', 'Research papers and contracts; trim long clauses if writing for the web'],
];

const USERS = [
  [
    'Students & Applicants',
    'Stay safely inside essay, scholarship, and dissertation limits while you draft instead of cutting entire paragraphs ten minutes before a deadline.',
  ],
  [
    'SEO Writers & Bloggers',
    'Check article length, readability, top repeated terms, and title/meta character counts in one pass before hitting publish.',
  ],
  [
    'Social Media & Copywriters',
    'Verify X posts, Instagram captions, LinkedIn updates, and ad headlines against exact character limits without counting by hand.',
  ],
  [
    'Speakers, Teachers & Creators',
    'Turn a written script into a realistic speaking time so a 5-minute talk or 60-second YouTube Short lands right on schedule.',
  ],
];

function Table({head, rows}: {head: string[]; rows: string[][]}) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border-2 border-[#A7D3B6]">
      <table className="w-full min-w-[560px] text-left text-[15px]">
        <thead className="bg-[#052E16] text-white">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#DCFCE7]">
          {rows.map((row) => (
            <tr key={row[0]} className="even:bg-[#F0FDF4]">
              {row.map((cell, i) => (
                <td key={i} className={`px-4 py-3 ${i === 0 ? 'font-bold text-[#052E16]' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function WordCounterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/word-counter`;
    applyPageSeo({
      title: 'Free Online Word Counter & Character Counter | VerdiTools',
      description:
        'Count words, characters, sentences and paragraphs live, with reading time, Flesch readability score, top words and limits for X, Instagram and SEO. Free and private.',
      path: '/word-counter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Word Counter',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based word counter and character counter with live counts, reading and speaking time, Flesch Reading Ease, word frequency, and SEO/social character limits.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE_CONFIG.url}/categories#text`},
            {'@type': 'ListItem', position: 3, name: 'Word Counter', item: url},
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {'@type': 'Answer', text: f.answer},
          })),
        },
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <section className="border-b-2 border-[#A7D3B6]">
        <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <Breadcrumb
            items={[
              {label: 'Home', href: '/'},
              {label: 'Text Tools', href: '/categories#text'},
              {label: 'Word Counter'},
            ]}
          />
          <h1 className="font-display text-[clamp(2.1rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Free Word Counter &amp; Word Count Checker
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Type or paste your text to count words, characters, sentences, and paragraphs live—plus instant reading time,
            readability score, top repeated words, and platform character limits.
          </p>
          <WordCounter />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="word-counter-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Check Your Word Count Online</h2>
          <p className="mt-4">
            To check the number of words, paste your text into the box above. The word count appears at once, next to the character, sentence and paragraph counts. There is no file to upload and no button you have to press.
          </p>
          <p className="mt-3">
            It is a quick word count check for an essay with a word limit, an assignment, a blog post or a job application. Copy the text from Word, Google Docs, an email or a web page, paste it here, and edit until you reach your target.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>What This Word Counter Measures</h2>
          <p className="mt-4">
            A basic word counter only tells you how long a draft is. When you are revising an essay, a blog post, or a
            client deliverable, length is only half the story. You also want to know whether your sentences drag on,
            which words you are accidentally leaning on too hard, how long the piece takes to read aloud, and whether
            your headline or caption will get cut off.
          </p>
          <p className="mt-3">
            Paste your writing into the box above and everything updates in real time—no page reloads, no account wall,
            and no waiting. Along with live <strong>word, character, sentence, and paragraph counts</strong>, the full
            report underneath breaks down characters without spaces, lines, estimated syllables, reading/speaking/skimming
            times, your <strong>Flesch Reading Ease</strong> score, unique word variety, top repeated keywords, and five
            common SEO and social character limits.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Use the Word Counter</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Type or paste your text</strong> into the editor above—or click <strong>Try sample</strong> if
              you want to see a complete analysis right away.
            </li>
            <li>
              <strong>Watch the live counters</strong> at the top of the editor update as you edit. Extra spaces and
              blank lines are handled automatically.
            </li>
            <li>
              <strong>Jump to the full breakdown</strong> by clicking <strong>Analyze Text</strong> (or pressing{' '}
              <code>Ctrl+Enter</code> / <code>Cmd+Enter</code>) to review pacing, readability, top words, and platform
              limits.
            </li>
            <li>
              <strong>Save or share your numbers</strong> using <strong>Copy report</strong> or{' '}
              <strong>Download report</strong> to export a clean <code>.txt</code> summary along with your draft.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Word Count vs. Character Count (With &amp; Without Spaces)</h2>
          <p className="mt-4">
            People often treat words and characters as interchangeable until a form rejects their submission. They
            measure different things:
          </p>
          <h3 className={H3}>Word count</h3>
          <p className="mt-1.5">
            Counts individual words separated by spaces or line breaks. Teachers, editors, publishers, and scholarship
            committees almost always set requirements in words because word count reflects the depth and scope of your
            argument.
          </p>
          <h3 className={H3}>Characters with spaces</h3>
          <p className="mt-1.5">
            Counts every letter, digit, punctuation mark, and space. Whenever text has to fit inside a fixed box—like a
            Google title tag, meta description, SMS message, or social post—characters with spaces are what determine
            whether your message stays intact or gets truncated.
          </p>
          <h3 className={H3}>Characters without spaces</h3>
          <p className="mt-1.5">
            Counts only visible characters. Translation agencies, localization workflows, and certain academic or
            government forms still bill or cap text by characters without spaces, so you will find that exact number
            in the <strong>Time and length</strong> card below the editor.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How Many Pages Is That? Words to Pages &amp; Time Guide</h2>
          <p className="mt-4">
            If someone asks for a “three-page paper” or a “five-minute talk,” translating that into a word target saves
            guesswork. The table below uses standard 12-point text with 1-inch margins, plus the same reading (200 WPM)
            and speaking (130 WPM) speeds built into this tool.
          </p>
          <Table
            head={['Words', 'Single-spaced', 'Double-spaced', 'Reading time', 'Speaking time']}
            rows={PAGES}
          />
          <p className="mt-4 text-sm text-[#374151]">
            Keep in mind that subheadings, bullet lists, tables, and wider fonts like Verdana push text onto more pages.
            Whenever an assignment specifies both a page range and a word count, treat the word count as the safer
            target.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Ideal Word Counts by Content Type</h2>
          <p className="mt-4">
            There is no single “correct” length for good writing—a 300-word cover letter can outperform a rambling
            800-word one, while an in-depth tutorial may genuinely need 2,000 words to answer every question. These
            ranges are reliable starting points across common formats:
          </p>
          <Table head={['Format', 'Typical target', 'Practical note']} rows={CONTENT_LENGTHS} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Platform &amp; SEO Character Limits Explained</h2>
          <p className="mt-4">
            Every time you paste text above, the <strong>Platform and SEO character limits</strong> panel checks your
            draft against five everyday cut-offs at once:
          </p>
          <Table head={['Platform / Element', 'Limit', 'Worth knowing']} rows={LIMITS} />
          <p className="mt-4">
            For Google search snippets, 60 and 160 characters are practical rules of thumb rather than hard caps—Google
            actually trims by rendered pixel width, so a title packed with wide capital letters gets cut sooner than a
            lowercase one. You can read Google’s own guidance in the{' '}
            <a
              href="https://developers.google.com/search/docs/appearance/snippet"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Search Central snippet documentation
            </a>
            , or test exact desktop and mobile pixel truncation in our{' '}
            <Link href="/serp-preview" className={LINK}>
              SERP Snippet Preview
            </Link>
            .
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Understanding Readability &amp; Sentence Rhythm</h2>
          <p className="mt-4">
            The <strong>Readability</strong> card estimates your draft’s <strong>Flesch Reading Ease</strong> score on
            a 0–100 scale using two simple signals: average words per sentence and average syllables per word. Higher
            scores mean smoother, faster reading; lower scores mean denser prose.
          </p>
          <Table
            head={['Score', 'Level', 'Typical audience', 'Best suited for']}
            rows={READABILITY_BANDS}
          />
          <p className="mt-4">
            You do not need to chase a score of 90 on every document. Good readability is about removing accidental
            friction, not dumbing down ideas. Check your <strong>Avg. sentence</strong> and{' '}
            <strong>Shortest / longest</strong> sentence figures right beneath the score—mixing crisp 8-word sentences
            with occasional 22-word explanations gives your writing natural rhythm.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Using Top Words &amp; Vocabulary Variety to Edit Better</h2>
          <p className="mt-4">
            When you write fast, it is easy to overuse a single crutch word (“actually”, “important”, “solution”,
            “process”) four times in one paragraph without noticing. The <strong>Top words</strong> panel filters out
            common stop words (“the”, “and”, “of”) and highlights your five most repeated meaningful words along with
            their percentage share.
          </p>
          <p className="mt-3">
            You will also see your <strong>unique words</strong> and <strong>lexical variety percentage</strong>. Short
            passages naturally score higher (70%+), while longer articles sit lower (40%–55%) because core topic terms
            repeat. If you are optimizing a full SEO article and want 2-word and 3-word phrase breakdowns as well, try
            our{' '}
            <Link href="/keyword-density" className={LINK}>
              Keyword Density Checker
            </Link>
            .
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Who Uses an Online Word Counter?</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {USERS.map(([title, body]) => (
              <div key={title} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{title}</h3>
                <p className="mt-1 text-sm text-[#374151]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Practical Tips for Tightening Your Draft</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Write first, trim second.</strong> Watching the word counter mid-sentence kills momentum. Get the
              full idea down, then edit to your target length.
            </li>
            <li>
              <strong>Split marathon sentences.</strong> If your longest sentence is over 35 words, look for an “and”
              or “which” where it naturally breaks into two cleaner thoughts.
            </li>
            <li>
              <strong>Cut throat-clearing phrases.</strong> Swapping “in order to” for “to”, “due to the fact that” for
              “because”, and trimming “really” or “very” often shaves 10% off an essay while making it punchier.
            </li>
            <li>
              <strong>Clean messy copy before counting.</strong> If you pasted text from a PDF with broken line wraps
              or stray HTML, run it through the{' '}
              <Link href="/text-cleaner" className={LINK}>
                Text Cleaner
              </Link>{' '}
              first so paragraph and line counts stay accurate.
            </li>
            <li>
              <strong>Read key paragraphs aloud.</strong> If you run out of breath before the period, your reader’s
              eyes are getting tired too.
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Private by Design — Runs 100% in Your Browser</h2>
          <p className="mt-4">
            Everything in this Word Counter runs locally on your own device using JavaScript. Your drafts are never
            uploaded, logged, or stored on any server, and there is no account required. Working on the same draft with
            other tools? Fix capitalization in the{' '}
            <Link href="/case-converter" className={LINK}>
              Case Converter
            </Link>
            , compare two revisions in the{' '}
            <Link href="/text-diff" className={LINK}>
              Text Diff Checker
            </Link>
            , or browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need to fix capital letters?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Convert your draft to Title Case, Sentence case, camelCase, snake_case, and 8 more formats in one click.
            </p>
          </div>
          <Link
            href="/case-converter"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open Case Converter <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>

        <section id="faq" className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}