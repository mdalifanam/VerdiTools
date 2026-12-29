import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {TextReverser} from '../features/text-reverser/TextReverser';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I reverse text online?', answer: 'Type or paste your text. Reverse letters is selected by default, so the backwards text appears immediately.'},
  {question: 'Can I reverse the order of words but not the letters?', answer: 'Yes. Choose Reverse word order. Each line keeps its place and its words are reordered.'},
  {question: 'Does it work with emoji and other languages?', answer: 'Letters are reversed by visible character, so emoji and accented letters stay together. Display can vary between apps and fonts.'},
  {question: 'What is a palindrome?', answer: 'Text that reads the same forwards and backwards, such as level or Madam. The tool ignores capitals, spaces and punctuation when checking.'},
  {question: 'Does this make mirrored or upside-down letters?', answer: 'No. It changes the order of characters or words. It does not flip the shape of the letters.'},
  {question: 'Is my text uploaded?', answer: 'No. Reversing happens inside your browser.'},
  {question: 'Is the Text Reverser free?', answer: 'Yes. It is free and needs no account.'},
];

const EXAMPLES = [
  ['Original', 'good morning friend'],
  ['Reverse letters', 'dneirf gninrom doog'],
  ['Reverse word order', 'friend morning good'],
  ['Flip each word', 'doog gninrom dneirf'],
];

export function TextReverserPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/text-reverser`;
    applyPageSeo({
      title: 'Text Reverser: Reverse Text & Words Online | VerdiTools',
      description: 'Reverse text backwards, reverse word order, flip each word or reverse lines. Free online text reverser with palindrome check.',
      path: '/text-reverser',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Text Reverser', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Text Reverser', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Text Tools', href: '/categories#text'}, {label: 'Text Reverser'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Text Reverser: Write Text Backwards</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Reverse letters, words or lines instantly, then copy the result.</p>
        <TextReverser />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="text-reverser-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to reverse text</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Type or paste your text into the first box.</li>
            <li>Pick one of the four modes.</li>
            <li>Press <strong>Copy result</strong> or download it.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Reverse modes with examples</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {EXAMPLES.map(([name, sample]) => (
              <div key={name} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <dt className="font-bold text-[#052E16]">{name}</dt>
                <dd className="mt-1 font-mono text-sm">{sample}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4"><strong>Reverse line order</strong> moves the last line to the top, which helps when a list or log is in the wrong order.</p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>What people use it for</h2>
          <p className="mt-4">Word puzzles and riddles, checking palindromes, playful social captions, quick test strings for programming practice, and flipping the order of a list.</p>
          <p className="mt-3">Need to order a list instead? Use the <Link href="/text-sorter" className={LINK}>Text Sorter</Link>. To change capital letters, try the <Link href="/case-converter" className={LINK}>Case Converter</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}