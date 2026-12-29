import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {JsonFormatter} from '../features/json-formatter/JsonFormatter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I format JSON online?', answer: 'Paste your JSON into the first box. If it is valid, the indented version appears immediately.'},
  {question: 'How do I find an error in my JSON?', answer: 'An invalid document shows the parser message. Some browsers include the line and column; check that spot and the line just before it.'},
  {question: 'What is the difference between formatting and minifying?', answer: 'Formatting adds line breaks and indentation for reading. Minifying removes them to make the data smaller.'},
  {question: 'Are comments allowed in JSON?', answer: 'No. Standard JSON does not allow comments or trailing commas.'},
  {question: 'Can large numbers change?', answer: 'Yes. Whole numbers beyond 9,007,199,254,740,991 can lose precision in browser JSON parsing. Keep such IDs as strings.'},
  {question: 'Is my JSON uploaded?', answer: 'No. It is processed inside your browser. Opening a file also reads it locally.'},
  {question: 'Is the JSON Formatter free?', answer: 'Yes. It is free and needs no account.'},
];

const ERRORS = [
  ['Trailing comma', '{"a": 1,}', '{"a": 1}'],
  ['Single quotes', "{'a': 1}", '{"a": 1}'],
  ['Unquoted key', '{a: 1}', '{"a": 1}'],
  ['Comment', '{"a": 1} // note', '{"a": 1}'],
];

export function JsonFormatterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/json-formatter`;
    applyPageSeo({
      title: 'JSON Formatter & Validator Online | VerdiTools',
      description: 'Format, validate and minify JSON online. See errors, sort keys, open a file and download the result. Free and runs in your browser.',
      path: '/json-formatter',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools JSON Formatter', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'JSON Formatter', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Developer Tools', href: '/categories#developer'}, {label: 'JSON Formatter'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">JSON Formatter and Validator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Paste JSON to validate it, format it or minify it, without sending it anywhere.</p>
        <JsonFormatter />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="json-formatter-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to format and validate JSON</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Paste your JSON or open a .json file.</li>
            <li>Choose 2 spaces, 4 spaces or Minify.</li>
            <li>Fix any error shown, then copy or download the result.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Common JSON errors and fixes</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {ERRORS.map(([name, wrong, right]) => (
              <div key={name} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{name}</h3>
                <p className="mt-2 break-words font-mono text-sm text-[#991B1B]">Wrong: {wrong}</p>
                <p className="mt-1 break-words font-mono text-sm text-[#14532D]">Right: {right}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>When is it useful?</h2>
          <p className="mt-4">Reading an API response, checking a configuration file before deploying, shrinking a payload, or sorting keys so two files are easier to compare.</p>
          <p className="mt-3">Compare two formatted files with the <Link href="/text-diff" className={LINK}>Text Diff Checker</Link>, turn data into a spreadsheet format with the <Link href="/csv-json-converter" className={LINK}>CSV JSON Converter</Link>, or read a token with the <Link href="/jwt-decoder" className={LINK}>JWT Decoder</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}