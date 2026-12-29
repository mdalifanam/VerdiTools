import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {TextCleaner} from '../features/text-cleaner/TextCleaner';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'Does the Text Cleaner upload or save my text?', answer: 'No. Cleaning happens inside your browser. Your text is not sent to a server or saved.'},
  {question: 'How do I remove extra spaces and blank lines?', answer: 'Paste your text. Both options are on by default, so the clean version appears immediately.'},
  {question: 'How do I fix broken lines copied from a PDF?', answer: 'Turn on Remove line breaks, then check the result and add back any paragraph breaks you need.'},
  {question: 'How does Remove duplicate lines work?', answer: 'It keeps the first copy of each repeated line. Capital letters are ignored, so Apple and apple count as the same line.'},
  {question: 'Can it remove HTML tags from web copy?', answer: 'Yes. Turn on Remove HTML tags. It is meant for tidying copied text, not for making untrusted HTML safe.'},
  {question: 'What does Fix smart quotes do?', answer: 'It turns curly quotes, long dashes and the ellipsis character into plain keyboard characters.'},
  {question: 'Is the Text Cleaner free?', answer: 'Yes. It is free, with no account and nothing to install.'},
];

const USES = [
  ['Text copied from a PDF', 'PDFs often break every line. Turn on Remove line breaks to join sentences again.'],
  ['Emails and chat messages', 'Remove double spaces and empty lines before pasting into a document.'],
  ['Web page copy', 'Strip leftover HTML tags so only the readable text stays.'],
  ['Lists and spreadsheets', 'Remove repeated names, email addresses or keywords, one per line.'],
];

export function TextCleanerPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/text-cleaner`;
    applyPageSeo({
      title: 'Text Cleaner: Remove Extra Spaces & Line Breaks | VerdiTools',
      description: 'Clean messy text online. Remove extra spaces, blank lines, line breaks, duplicate lines and HTML tags instantly. Free, no sign-up.',
      path: '/text-cleaner',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Text Cleaner', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Text Cleaner', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Text Tools', href: '/categories#text'}, {label: 'Text Cleaner'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Text Cleaner: Remove Extra Spaces and Line Breaks</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Paste messy text and get a clean copy instantly. Choose what to remove, then copy or download the result.</p>
        <TextCleaner />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="text-cleaner-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to clean text online</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Paste your text into the left box.</li>
            <li>Tick the cleaning options you need.</li>
            <li>Check the clean version, then press <strong>Copy clean text</strong>.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Before and after</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <pre className="whitespace-pre-wrap rounded-xl bg-[#FEF2F2] p-4 text-sm">{'Meeting   notes  \n\n\nSend the   report'}</pre>
            <pre className="whitespace-pre-wrap rounded-xl bg-[#DCFCE7] p-4 text-sm">{'Meeting notes\nSend the report'}</pre>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>When is a text cleaner useful?</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {USES.map(([title, body]) => (
              <div key={title} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{title}</h3>
                <p className="mt-1 text-sm">{body}</p>
              </div>
            ))}
          </div>
          <p className="mt-4">Next, count the result with the <Link href="/word-counter" className={LINK}>Word Counter</Link>, fix capitals with the <Link href="/case-converter" className={LINK}>Case Converter</Link>, or order a list with the <Link href="/text-sorter" className={LINK}>Text Sorter</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}