import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {CsvJsonConverter} from '../features/csv-json-converter/CsvJsonConverter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I convert CSV to JSON?', answer: 'Choose CSV to JSON and paste data with a header row. Each following row becomes one object.'},
  {question: 'How do I convert JSON to CSV?', answer: 'Choose JSON to CSV and paste an array of objects. The keys become column headers.'},
  {question: 'Will phone numbers and leading zeros be kept?', answer: 'Values starting with + or 0 followed by digits, and very long numbers, stay as text. Untick number detection to keep everything as text.'},
  {question: 'Does it support semicolon or tab separated files?', answer: 'No. It reads comma separated values. Export with commas first.'},
  {question: 'What happens to nested JSON?', answer: 'Nested objects and arrays are written as JSON text inside one cell.'},
  {question: 'Is it safe to open the CSV in a spreadsheet?', answer: 'Check data from untrusted sources first. Cells beginning with =, +, - or @ can be read as formulas.'},
  {question: 'Is my data uploaded?', answer: 'No. Conversion happens inside your browser.'},
];

export function CsvJsonConverterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/csv-json-converter`;
    applyPageSeo({
      title: 'CSV to JSON & JSON to CSV Converter | VerdiTools',
      description: 'Convert CSV to JSON or JSON to CSV online and download the file. Free, no sign-up, runs in your browser.',
      path: '/csv-json-converter',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools CSV JSON Converter', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'CSV JSON Converter', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Developer Tools', href: '/categories#developer'}, {label: 'CSV JSON Converter'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">CSV to JSON and JSON to CSV Converter</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Move data between spreadsheets and code in either direction.</p>
        <CsvJsonConverter />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="csv-json-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Example conversion</h2>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-[#F0FDF4] p-4 text-sm">{'name,age\nRahim,25'}</pre>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-[#DCFCE7] p-4 text-sm">{'[\n  {\n    "name": "Rahim",\n    "age": 25\n  }\n]'}</pre>
        </section>

        <section className={CARD}>
          <h2 className={H2}>When do you need it?</h2>
          <p className="mt-4">Loading spreadsheet data into an app, opening an API response in Excel, preparing test data or moving records between systems.</p>
          <p className="mt-3">Related tools: <Link href="/json-formatter" className={LINK}>JSON Formatter</Link> and <Link href="/xml-formatter" className={LINK}>XML Formatter</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}