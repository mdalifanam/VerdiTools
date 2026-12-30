import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {KeywordDensity} from '../features/keyword-density/KeywordDensity';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this Keyword Density Checker upload, store, or log my article?',
    answer:
      'No. All tokenization, n-gram counting, target-keyword checks, and CSV exports run 100% locally inside your browser using JavaScript. Your unpublished drafts, client articles, and landing page copy never leave your device.',
  },
  {
    question: 'What is keyword density, and how is it calculated for multi-word phrases?',
    answer:
      'Keyword density is the percentage of total words in your draft taken up by a specific word or phrase. For single words, it is (occurrences ÷ total words) × 100. For multi-word phrases (2-word bigrams and 3-word trigrams), this tool multiplies occurrences by the number of words in the phrase before dividing by total words: (count × phrase words × 100) ÷ total words. For example, a 2-word phrase used 5 times in a 500-word draft accounts for 10 words, or 2.00%.',
  },
  {
    question: 'Is there an "ideal" keyword density percentage for ranking on Google?',
    answer:
      'No. Google does not use a target keyword density percentage to rank pages. Treat density strictly as an editorial diagnostic: a rough 0.5% to 2.5% band for a primary phrase usually reads naturally, while anything creeping above 3% is a signal to read the draft aloud and trim repetitive wording before it feels like keyword stuffing.',
  },
  {
    question: 'Why do 2-word and 3-word phrases (n-grams) matter more than single words?',
    answer:
      'Single words (unigrams) only show broad vocabulary, whereas 2-word bigrams (like "email marketing") and 3-word trigrams (like "keyword density checker") match how people actually search. Reviewing 2- and 3-word phrases quickly exposes both accidental exact-match repetition and missing subtopics.',
  },
  {
    question: 'What does "Ignore common English words" (stop words) do?',
    answer:
      'When ticked (the default), common English function words like "the", "and", "of", "in", and "to" are excluded from the 1-word list, and 2- or 3-word phrases that start or end with a stop word are filtered out. That keeps the top 20 table focused on meaningful topic terms instead of filler.',
  },
  {
    question: 'Does this checker work with Bangla and other non-English languages?',
    answer:
      'Yes. Word tokenization uses Unicode letter and mark matching, so Bangla, Arabic, Hindi, Spanish, and other scripts are counted accurately for 1-, 2-, and 3-word phrases. Note that the built-in common-word filter currently covers English stop words only.',
  },
  {
    question: 'Why is my target keyword showing "Low density" or "High — watch for over-use"?',
    answer:
      'When you enter a Target keyword, the tool flags 0 occurrences as "Not found in text", under 0.5% as "Low density", 0.5% to 3.0% as "Natural density", and above 3.0% as "High — watch for over-use". Short drafts (under 250 words) hit higher percentages very quickly, so always judge the warning alongside the actual occurrence count and how smoothly the sentences read.',
  },
  {
    question: 'Can I check a live webpage by pasting its URL?',
    answer:
      'No. Because this tool runs privately in your browser without a server-side scraper, it cannot fetch external URLs. Copy the main body text of your page (skipping navigation menus and footer boilerplate, which distort density anyway) and paste it directly into the box.',
  },
  {
    question: 'Can I export the keyword table to Excel or Google Sheets?',
    answer:
      'Yes. Click Download CSV to save the currently selected 1-, 2-, or 3-word table as keyword-density.csv. The file includes a UTF-8 BOM so Microsoft Excel and Google Sheets display English, accented characters, and Bangla cleanly.',
  },
  {
    question: 'Is the Keyword Density Checker free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no word-count limits on desktop or mobile.',
  },
];

const NGRAM_TABLE = [
  [
    '1 word (Unigrams)',
    'Single meaningful terms',
    'seo, content, density, reader',
    'Spots overused crutch words and checks core topic vocabulary.',
  ],
  [
    '2 words (Bigrams)',
    'Two-word phrases',
    'keyword density, search engines',
    'Reveals primary topic phrases and repeated exact-match wording.',
  ],
  [
    '3 words (Trigrams)',
    'Three-word phrases',
    'keyword density checker, avoid keyword stuffing',
    'Surfaces long-tail phrases, boilerplate sentences, and repetitive transitions.',
  ],
];

const DENSITY_BANDS = [
  [
    '0% (Not found)',
    'Missing from body copy',
    'If this is your primary topic, mention it naturally in the opening and where it genuinely helps the reader.',
  ],
  [
    'Under 0.5% (Low)',
    'Light mention',
    'Completely fine for long guides that use natural synonyms and variations; check that your main topic is still unmistakable.',
  ],
  [
    '0.5% – 2.5% (Natural)',
    'Comfortable editorial range',
    'Signals clear topical focus without sounding robotic or repetitive.',
  ],
  [
    'Above 3% (High)',
    'Over-use warning',
    'Read the draft aloud—swap forced exact-match repeats for pronouns, synonyms, or concrete examples.',
  ],
];

const PLACEMENT_CHECKLIST = [
  ['Title tag & H1', 'Include your primary phrase naturally once near the start so readers and search engines know the topic immediately.'],
  ['Opening 100 words', 'Confirm the reader is in the right place by introducing the topic clearly in the first paragraph.'],
  ['Subheadings (H2 / H3)', 'Use descriptive headings that answer real sub-questions instead of forcing the exact same keyword into every H2.'],
  ['Body copy & examples', 'Cover related concepts, synonyms, and practical edge cases rather than repeating one phrase mechanically.'],
  ['URL slug & meta description', 'Keep the slug short and clean, and write a plain-English description that earns clicks.'],
];

const USES = [
  [
    'Catching Accidental Keyword Stuffing',
    'Before publishing an SEO guide or landing page, spot phrases creeping past 3% and rewrite clunky repetitions into smoother, reader-first sentences.',
  ],
  [
    'Editing Out Crutch Words & Clichés',
    'Writers often repeat a favorite word (“simply”, “actually”, “powerful”) ten times in one draft. The 1-word and 2-word tables expose those habits in seconds.',
  ],
  [
    'Checking Topic Focus on Long Drafts',
    'Paste a 1,500-word article and glance at the top 10 bigrams—if the top phrases do not match what the article is supposed to be about, tighten the focus.',
  ],
  [
    'Exporting Content Audits for Clients',
    'Download the top 1-, 2-, or 3-word table as a clean UTF-8 CSV to attach to an editorial brief, content refresh report, or on-page QA checklist.',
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

export function KeywordDensityPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/keyword-density`;
    applyPageSeo({
      title: 'Free Keyword Density Checker (1–3 Word N-Grams) | VerdiTools',
      description:
        'Check 1-word, 2-word, and 3-word keyword density, test a target phrase for over-use, filter English stop words, and export CSV locally in your browser.',
      path: '/keyword-density',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Keyword Density Checker',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based keyword density checker and n-gram analyzer for 1-word, 2-word, and 3-word phrases with target keyword evaluation, stop-word filtering, and CSV export.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE_CONFIG.url}/categories#seo`},
            {'@type': 'ListItem', position: 3, name: 'Keyword Density Checker', item: url},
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
              {label: 'SEO Tools', href: '/categories#seo'},
              {label: 'Keyword Density Checker'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Keyword Density Checker (1–3 Words)
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Analyze 1-, 2-, and 3-word phrase frequency in any draft, check a target keyword for unnatural repetition,
            and export your results to CSV—100% locally in your browser.
          </p>
          <KeywordDensity />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="keyword-density-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is a Keyword Density Checker (and How Should You Use It Today)?</h2>
          <p className="mt-4">
            <strong>Keyword density</strong> measures how often a word or multi-word phrase appears in a piece of
            writing relative to its total word count. In the early days of search engines, people tried to hit a magic
            percentage. Modern search engines understand topics, synonyms, entities, and reader intent—so chasing an
            arbitrary percentage does not help you rank.
          </p>
          <p className="mt-3">
            Where a <strong>Keyword Density Checker</strong> shines today is as an <strong>editorial QA tool</strong>.
            Before you hit publish, it reveals whether you accidentally stuffed a phrase too many times, whether your
            top 2- and 3-word phrases actually match your target topic, and whether repetitive crutch words are dulling
            your prose.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Audit Your Draft in 4 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Paste your article text</strong> into the editor above (or click <strong>Try sample</strong> to
              inspect an example). Stick to the main article copy—leave out site navigation and footer text so your
              numbers stay accurate.
            </li>
            <li>
              <strong>Enter an optional Target keyword</strong> (one or more words, like <code>word counter</code>) to
              see exact occurrences, percentage share, and an instant natural vs. over-use check.
            </li>
            <li>
              <strong>Switch between 1 word, 2 words, and 3 words</strong> while keeping{' '}
              <strong>Ignore common English words</strong> ticked so filler words stay out of the top 20 table.
            </li>
            <li>
              <strong>Tighten any repetitive spots</strong> and click <strong>Download CSV</strong> if you want to save
              the frequency table for a spreadsheet or client report.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>1-Word, 2-Word &amp; 3-Word N-Grams Explained</h2>
          <p className="mt-4">
            Checking only single words misses how multi-word search queries actually work. Switching across all three
            n-gram tabs gives you a full picture of your draft:
          </p>
          <Table head={['Tab', 'What it measures', 'Example phrases', 'What it helps you spot']} rows={NGRAM_TABLE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Read Keyword Density Percentages</h2>
          <p className="mt-4">
            Use these ranges as rough editorial guardrails—never as rigid quotas. Context and draft length always come
            first:
          </p>
          <Table head={['Density range', 'Signal', 'Editorial action']} rows={DENSITY_BANDS} />
          <h3 className={H3}>Why short pages skew higher</h3>
          <p className="mt-1.5">
            In a 150-word product blurb, using a 2-word product name just three times produces a 4.0% density even if
            the paragraph reads completely naturally. Density percentages are most meaningful on articles of 500 words
            or longer.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Avoiding Keyword Stuffing (Google Spam Policies)</h2>
          <p className="mt-4">
            Google explicitly lists <strong>keyword stuffing</strong>—filling pages with unnatural lists of words or
            repeating the same phrase until it sounds awkward—as a violation of its{' '}
            <a
              href="https://developers.google.com/search/docs/essentials/spam-policies"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Spam Policies for Google Web Search
            </a>
            , enforced across standard search results and AI features alike.
          </p>
          <p className="mt-3">
            Instead of repeating an exact-match phrase over and over, put your primary topic in the places readers look
            first and cover the subject thoroughly with natural variations, clear examples, and related terminology:
          </p>
          <Table head={['Where to place it', 'Natural best practice']} rows={PLACEMENT_CHECKLIST} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>When Writers &amp; SEOs Use This Tool</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {USES.map(([title, body]) => (
              <div key={title} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{title}</h3>
                <p className="mt-1 text-sm text-[#374151]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Pair With Other Writing &amp; On-Page SEO Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Check readability &amp; sentence length:</strong> Run your draft through the{' '}
              <Link href="/word-counter" className={LINK}>
                Word Counter
              </Link>{' '}
              for Flesch Reading Ease, reading/speaking time, and social character limits.
            </li>
            <li>
              <strong>Preview your search snippet:</strong> Test your title and meta description pixel widths in the{' '}
              <Link href="/serp-preview" className={LINK}>
                Google SERP Snippet Preview
              </Link>
              .
            </li>
            <li>
              <strong>Generate clean page meta tags:</strong> Build or audit your <code>&lt;head&gt;</code> tags in the{' '}
              <Link href="/meta-tag-generator" className={LINK}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </li>
            <li>
              <strong>Create a clean URL slug:</strong> Turn your headline into a concise, hyphenated slug in the{' '}
              <Link href="/seo-slug-generator" className={LINK}>
                SEO Slug Generator
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Analyzed in Your Browser</h2>
          <p className="mt-4">
            Your text stays strictly on your own device. Every word count, n-gram table, and CSV download runs locally
            in browser JavaScript with zero server uploads. Looking for more writing and SEO tools? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Want to check readability and reading time too?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Inspect Flesch Reading Ease, sentence length, speaking time, and SEO character limits in the Word Counter.
            </p>
          </div>
          <Link
            href="/word-counter"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open Word Counter <ArrowRight size={17} aria-hidden="true" />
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