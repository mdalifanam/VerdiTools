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
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'Does this word counter store or upload my text?', answer: 'No. Counting and word frequency analysis run inside your browser, on your own device. Your text is not sent to a server or saved.'},
  {question: 'Do I need to click a button to count words?', answer: 'No. Words, characters, sentences and paragraphs update as you type or paste, and the full report appears below the editor.'},
  {question: 'How is reading time calculated?', answer: 'Reading time uses 200 words per minute and speaking time uses 130 words per minute. Treat both as estimates.'},
  {question: 'Do extra spaces and blank lines change the word count?', answer: 'No. Extra spaces, tabs and blank lines do not add words.'},
  {question: 'What is the difference between word count and character count?', answer: 'Word count is the number of words. Character count includes every letter, number, space and punctuation mark.'},
  {question: 'Why are words like “the” and “and” missing from the top words?', answer: 'Very common words say little about your topic, so they are left out to show the meaningful words you repeat.'},
  {question: 'How many words make one page?', answer: 'With standard 12-point text, about 500 words single-spaced or 250 words double-spaced.'},
  {question: 'Is the Word Counter free?', answer: 'Yes. It is free, with no account and nothing to install.'},
];

const PAGES = [
  ['250', '½', '1', '1 min', '2 min'],
  ['500', '1', '2', '3 min', '4 min'],
  ['1,000', '2', '4', '5 min', '8 min'],
  ['1,500', '3', '6', '8 min', '12 min'],
  ['2,000', '4', '8', '10 min', '15 min'],
  ['5,000', '10', '20', '25 min', '38 min'],
];

const LIMITS = [
  ['SEO title', '60 characters', 'Longer titles are often cut off'],
  ['Meta description', '160 characters', 'The short summary under your link'],
  ['X post', '280 characters', 'Limit for a standard post'],
  ['Instagram caption', '2,200 characters', 'Only the first lines show before “more”'],
  ['LinkedIn post', '3,000 characters', 'The first lines matter most'],
];

const USERS = [
  ['Students', 'Keep essays and applications within the required length while you edit.'],
  ['Bloggers and SEO writers', 'Check article, title and meta description length before publishing.'],
  ['Social media managers', 'See how close a caption is to the limit before posting.'],
  ['Speakers and teachers', 'Plan a talk by time. Five minutes is about 650 words.'],
];

function Table({head, rows}: {head: string[]; rows: string[][]}) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border-2 border-[#A7D3B6]">
      <table className="w-full min-w-[560px] text-left text-[15px]">
        <thead className="bg-[#052E16] text-white">
          <tr>{head.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-[#DCFCE7]">
          {rows.map((row) => (
            <tr key={row[0]} className="even:bg-[#F0FDF4]">
              {row.map((cell, i) => (
                <td key={i} className={`px-4 py-3 ${i === 0 ? 'font-bold text-[#052E16]' : ''}`}>{cell}</td>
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
      description: 'Count words, characters, sentences and paragraphs live, with reading time and limits for X, Instagram and SEO. Free and private.',
      path: '/word-counter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Word Counter',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Word Counter', item: url},
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}})),
        },
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <section className="border-b-2 border-[#A7D3B6]">
        <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Text Tools', href: '/categories#text'}, {label: 'Word Counter'}]} />
          <h1 className="font-display text-[clamp(2.1rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Free Online Word Counter
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Type or paste your text to count words and characters instantly, with reading time, readability and platform limits.
          </p>
          <WordCounter />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="word-counter-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to use the Word Counter</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Type in the editor or paste text from a document, email or web page.</li>
            <li>Watch words, characters, sentences and paragraphs update as you go.</li>
            <li>Press <strong>Analyze Text</strong> (or Ctrl+Enter) to jump to the full report.</li>
            <li>Copy or download the report when you need to keep it.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Word count vs character count</h2>
          <p className="mt-4">
            <strong>Word count</strong> is the usual measure for essays, articles and books. <strong>Character count</strong> matters when space is fixed, as in a headline, meta description or social post. Some translators and forms ask for characters without spaces, so check which number you need.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How many pages is that?</h2>
          <p className="mt-4">Rough figures for 12-point text, at 200 words per minute reading and 130 speaking.</p>
          <Table head={['Words', 'Single-spaced pages', 'Double-spaced pages', 'Reading', 'Speaking']} rows={PAGES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Character limits you’ll run into</h2>
          <Table head={['Where', 'Limit', 'Worth knowing']} rows={LIMITS} />
          <p className="mt-4">
            The title and description figures are guidelines. Search engines cut text by screen width. See Google’s{' '}
            <a href="https://developers.google.com/search/docs/appearance/snippet" target="_blank" rel="noopener noreferrer" className={LINK}>snippet documentation</a>.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Who uses a word counter?</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {USERS.map(([title, body]) => (
              <div key={title} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{title}</h3>
                <p className="mt-1 text-sm">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Tips for tighter writing</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>Check the top words list and replace words you repeat too often.</li>
            <li>Break very long sentences in two to make them easier to read.</li>
            <li>Cut filler such as “really”, “very” and “in order to”.</li>
            <li>Write the full idea first, then trim to your target length.</li>
          </ul>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need to fix capital letters?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">Switch to Title Case, Sentence case and more in one click.</p>
          </div>
          <Link href="/case-converter" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]">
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