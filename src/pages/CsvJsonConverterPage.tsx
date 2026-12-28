import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { CsvJsonConverter } from '../features/csv-json-converter/CsvJsonConverter';
import { applyPageSeo } from '../lib/seo';
import { SITE_CONFIG } from '../lib/site';

const H2_CLASS =
  'font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]';
const LINK_CLASS =
  'font-medium text-[#14532D] underline decoration-[#14532D]/30 underline-offset-2 hover:decoration-[#14532D]';
const TABLE_WRAP_CLASS = 'mt-5 overflow-x-auto rounded-xl border border-[#E5E7EB]';
const TABLE_CLASS = 'w-full border-collapse text-left text-[15px]';
const THEAD_CLASS = 'bg-[#F9FAFB] text-[#14532D]';
const TH_CLASS = 'px-4 py-3 font-medium';
const TBODY_CLASS = 'divide-y divide-[#E5E7EB]';

const CSV_JSON_FAQS: FAQItem[] = [
  {
    question: 'Does this converter upload my CSV or JSON data?',
    answer:
      'No. All conversions run locally in your browser using JavaScript. Your spreadsheets, customer lists, and API payloads never leave your device.',
  },
  {
    question: 'Does CSV to JSON handle commas inside quoted values?',
    answer:
      'Yes. Values wrapped in double quotes (like "Rangpur, Bangladesh") and escaped quotes ("") are parsed accurately without splitting into extra columns.',
  },
  {
    question: 'What does Detect numbers & booleans do?',
    answer:
      'When turned on, values like 42, 4.9, true, and false become real JSON numbers and booleans instead of strings. Turn it off if you want every cell kept as a plain string.',
  },
  {
    question: 'What JSON format is needed for JSON to CSV?',
    answer:
      'Provide a JSON array of objects (or a single JSON object). Every unique key across the objects is automatically collected into the CSV header row.',
  },
  {
    question: 'Is the CSV to JSON & JSON to CSV Converter free?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no row paywalls.',
  },
];

const MODE_GUIDE: Array<{ mode: string; bestFor: string }> = [
  { mode: 'CSV → JSON', bestFor: 'Turning spreadsheet exports into clean JSON arrays for APIs and apps.' },
  { mode: 'JSON → CSV', bestFor: 'Converting API responses into CSV files ready for Excel or Google Sheets.' },
  { mode: 'Detect numbers & booleans', bestFor: 'Keeping numeric and true/false values typed properly in JSON.' },
];

export function CsvJsonConverterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free CSV to JSON & JSON to CSV Converter | VerdiTools',
      description:
        'Convert CSV tables to clean JSON arrays or turn JSON objects into spreadsheet-ready CSV in one click. Free and private in your browser.',
      path: '/csv-json-converter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools CSV to JSON & JSON to CSV Converter',
          url: `${SITE_CONFIG.url}/csv-json-converter`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based CSV to JSON and JSON to CSV converter supporting quoted cells, automatic type detection, and instant downloads.',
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
              name: 'Developer Tools',
              item: `${SITE_CONFIG.url}/categories#developer`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'CSV to JSON & JSON to CSV Converter',
              item: `${SITE_CONFIG.url}/csv-json-converter`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: CSV_JSON_FAQS.map((item) => ({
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
      <section className="mx-auto max-w-[1040px] px-4 pb-10 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Developer Tools', href: '/categories#developer' },
            { label: 'CSV to JSON & JSON to CSV Converter' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            CSV to JSON &amp; JSON to CSV Converter
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Convert CSV tables to clean JSON arrays or turn JSON objects into
            spreadsheet-ready CSV in one click. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <CsvJsonConverter />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="csv-json-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Convert Between CSV and JSON Easily</h2>
            <p className="mt-3">
              Spreadsheets like Excel and Google Sheets export CSV tables, while web
              apps and APIs expect JSON. Switch smoothly between both formats without
              installing scripts or uploading private data to third-party servers.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Options at a Glance</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Option</th>
                    <th className={TH_CLASS}>Best For</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {MODE_GUIDE.map((row) => (
                    <tr key={row.mode}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">{row.mode}</td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your Data Stays Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Nothing is uploaded, stored, or
              logged on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Need to validate or minify your JSON next?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Format, sort keys, or minify your output in the{' '}
              <Link href="/json-formatter" className={LINK_CLASS}>
                JSON Formatter, Validator &amp; Minifier
              </Link>
              .
            </p>
            <div className="mt-4">
              <Link
                href="/json-formatter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open JSON Formatter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Check Your Data Before and After Converting</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-[1.75]">
              <li><strong>Use commas:</strong> this tool reads comma-separated files. Semicolon or tab-separated exports need to be changed first.</li>
              <li><strong>Quote values with commas:</strong> write {'"Dhaka, Bangladesh"'} so it stays in one column.</li>
              <li><strong>Watch long IDs:</strong> when numbers are converted automatically, very long digit strings can be rounded.</li>
              <li><strong>Opening in a spreadsheet:</strong> cells that start with = may run as formulas, so review data from unknown sources.</li>
            </ul>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={CSV_JSON_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}