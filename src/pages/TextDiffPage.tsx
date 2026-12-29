import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {TextDiff} from '../features/text-diff/TextDiff';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I compare two texts online?', answer: 'Paste the old version in the first box and the new version in the second, then press Compare.'},
  {question: 'What do the colours mean?', answer: 'Green text was added. Red text with a line through it was removed. Plain text is unchanged.'},
  {question: 'Should I compare by words or by lines?', answer: 'Use words for essays, emails and articles. Use lines for lists, code and settings files.'},
  {question: 'Can it ignore capital letters and spaces?', answer: 'Yes. Tick Ignore case or Ignore extra spaces before or after comparing.'},
  {question: 'Can I compare Word or PDF files?', answer: 'Not directly. Copy the text out of each file and paste it into the boxes. Formatting and images are not compared.'},
  {question: 'Is my text uploaded?', answer: 'No. The comparison runs inside your browser.'},
  {question: 'Is the Text Diff Checker free?', answer: 'Yes. It is free and needs no account.'},
];

const USES = [
  ['Writers and editors', 'See exactly what changed between two drafts before you approve them.'],
  ['Students', 'Review how your revision differs from your first draft.'],
  ['Developers', 'Compare two snippets or configuration files line by line.'],
  ['Office work', 'Check a revised agreement or notice against the old text. Read important documents in full as well.'],
];

export function TextDiffPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/text-diff`;
    applyPageSeo({
      title: 'Text Diff Checker: Compare Two Texts Online | VerdiTools',
      description: 'Compare two texts and see added and removed words or lines in colour. Free online diff checker, no sign-up, runs in your browser.',
      path: '/text-diff',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Text Diff Checker', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Text Diff Checker', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Text Tools', href: '/categories#text'}, {label: 'Text Diff Checker'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Text Diff Checker: Compare Two Texts Online</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Paste two versions and see every added and removed word or line, marked in colour.</p>
        <TextDiff />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="text-diff-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to find the difference between two texts</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Paste the original text and the changed text.</li>
            <li>Choose <strong>By words</strong> or <strong>By lines</strong>.</li>
            <li>Press <strong>Compare</strong> and read the highlighted result.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Reading the result: an example</h2>
          <p className="mt-4">The meeting is on <span className="rounded bg-[#FECACA] px-1 line-through">Monday</span> <span className="rounded bg-[#BBF7D0] px-1">Tuesday</span> at 10 am.</p>
          <p className="mt-2 text-sm">Monday was removed and Tuesday was added. The rest did not change.</p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Who uses a diff checker?</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {USES.map(([title, text]) => (
              <div key={title} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{title}</h3>
                <p className="mt-1 text-sm">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4">Tidy messy text first with the <Link href="/text-cleaner" className={LINK}>Text Cleaner</Link>, or check the length of your new draft with the <Link href="/word-counter" className={LINK}>Word Counter</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}