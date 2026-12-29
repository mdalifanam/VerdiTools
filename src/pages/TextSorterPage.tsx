import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {TextSorter} from '../features/text-sorter/TextSorter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I sort a list alphabetically online?', answer: 'Paste your list with one item per line. A → Z is selected by default, so the sorted list appears immediately.'},
  {question: 'How do I remove duplicate lines?', answer: 'Keep Remove duplicates ticked. The first copy of each line stays and later copies are removed.'},
  {question: 'Is Apple the same as apple?', answer: 'Yes while Ignore case is ticked. Untick it to keep both as separate lines.'},
  {question: 'Are numbers sorted correctly?', answer: 'Numbers inside text are compared by value, so item 2 comes before item 10. Check negative numbers and decimals yourself.'},
  {question: 'Can I remove duplicates without changing the order?', answer: 'Not with a sort option selected. Choose Reverse to flip the original order, then paste the result back and reverse it again.'},
  {question: 'Is my list uploaded to a server?', answer: 'No. Sorting happens inside your browser.'},
  {question: 'Is the Text Sorter free?', answer: 'Yes. It is free and needs no account.'},
];

const MODES = [
  ['A → Z', 'Names, keywords, glossaries and bibliography drafts.'],
  ['Z → A', 'Reverse alphabetical order.'],
  ['Shortest first', 'Spot short keywords or titles.'],
  ['Longest first', 'Find entries that may be too long.'],
  ['Reverse', 'Put the last line first without sorting.'],
  ['Shuffle', 'Randomise names for a quiz or a casual draw.'],
];

export function TextSorterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/text-sorter`;
    applyPageSeo({
      title: 'Sort Lines & Remove Duplicates Online | VerdiTools',
      description: 'Alphabetize a list and remove duplicate lines online. Sort A to Z, Z to A, by length, reverse or shuffle. Free, no sign-up.',
      path: '/text-sorter',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Text Sorter', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Text Sorter', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Text Tools', href: '/categories#text'}, {label: 'Text Sorter'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Sort Lines and Remove Duplicates Online</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Alphabetize any list, delete repeated lines and copy the clean result. It updates as you type.</p>
        <TextSorter />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="text-sorter-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to alphabetize a list</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Put each item on its own line and paste the list into the left box.</li>
            <li>Choose a sort order and tick the cleanup options you need.</li>
            <li>Press <strong>Copy result</strong> or download it as a text file.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Example: sort and remove duplicates</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div><h3 className="mb-2 font-bold">Before</h3><pre className="rounded-xl bg-[#FEF2F2] p-4 text-sm">{'banana\nApple\n\nBanana\ncherry'}</pre></div>
            <div><h3 className="mb-2 font-bold">After (A → Z)</h3><pre className="rounded-xl bg-[#DCFCE7] p-4 text-sm">{'Apple\nbanana\ncherry'}</pre></div>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Which sort order should you use?</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {MODES.map(([name, use]) => (
              <div key={name} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <dt className="font-bold text-[#052E16]">{name}</dt>
                <dd className="mt-1 text-sm">{use}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Practical uses</h2>
          <p className="mt-4">Clean an email or invite list before sending, merge two keyword lists for SEO work, tidy a list of tags or product names, or order attendance names. Always glance over the result before using it for anything important.</p>
          <p className="mt-3">Messy copied text? Run it through the <Link href="/text-cleaner" className={LINK}>Text Cleaner</Link> first. To compare two versions of a list, use the <Link href="/text-diff" className={LINK}>Text Diff Checker</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}