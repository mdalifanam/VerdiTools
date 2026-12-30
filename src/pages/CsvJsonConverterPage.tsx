import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {CsvJsonConverter} from '../features/csv-json-converter/CsvJsonConverter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this CSV to JSON converter upload, store, or log my files?',
    answer:
      'No. Every conversion runs 100% locally inside your browser using JavaScript. Your customer exports, financial spreadsheets, and API payloads never leave your device.',
  },
  {
    question: 'How do I convert CSV to JSON online?',
    answer:
      'Keep CSV to JSON selected and paste comma-separated data with a header row on line 1. Each following row becomes a JSON object formatted with 2-space indentation, and you can copy or download the output as data.json.',
  },
  {
    question: 'How do I convert JSON to CSV for Excel or Google Sheets?',
    answer:
      'Click JSON to CSV and paste a JSON array of objects (or even a single JSON object). Every unique key across your objects becomes a CSV column header, missing keys become empty cells, and you can download the result directly as data.csv.',
  },
  {
    question: 'Will postal codes, phone numbers, and leading zeros be preserved?',
    answer:
      'Yes. Even with Detect numbers and true/false ticked, values that start with a leading zero (like "02101" or "007"), phone numbers starting with "+" (like "+88017..."), and long IDs over 15 digits automatically stay as text strings. If you want every single cell kept as a string, untick Detect numbers and true/false.',
  },
  {
    question: 'Does it handle commas, quotes, and line breaks inside CSV cells?',
    answer:
      'Yes. The parser follows RFC 4180 quoting rules: a cell wrapped in double quotes like "Dhaka, Bangladesh" stays a single value, doubled quotes ("") inside a quoted field unescape to a literal quote, and multi-line text inside quotes stays intact as a JSON string with escaped newlines.',
  },
  {
    question: 'What happens to nested objects or arrays when converting JSON to CSV?',
    answer:
      'CSV is a flat two-dimensional table, so nested objects and arrays cannot have their own sub-tables. In JSON to CSV mode, any nested object or array is serialized cleanly as a JSON string inside its CSV cell and properly escaped with quotes.',
  },
  {
    question: 'Does it support semicolon (;) or tab-separated (TSV) files?',
    answer:
      'This converter parses standard comma-separated CSV. European Excel exports often use semicolons because commas act as decimal separators—if your file uses semicolons or tabs, re-export it as comma-delimited UTF-8 CSV first.',
  },
  {
    question: 'What happens if my CSV has blank or duplicate column headers?',
    answer:
      'Blank headers are automatically named column_1, column_2, and so on so no data is lost. If two columns share the same header name (like two "note" columns), later copies are renamed note_2, note_3, etc., instead of silently overwriting each other.',
  },
  {
    question: 'Why does the first column header look strange when pasted from Excel?',
    answer:
      'Microsoft Excel sometimes prepends an invisible UTF-8 Byte Order Mark (BOM) at the very start of exported CSV files, which can attach to the first key name. If you notice an unexpected character before your first key, retype the first header name or save as plain UTF-8 CSV.',
  },
  {
    question: 'Is it safe to open a converted CSV from an untrusted source in Excel?',
    answer:
      'Always inspect untrusted data before opening a CSV in Excel or Google Sheets. Spreadsheet apps can execute cell values starting with =, +, -, or @ as formulas (known as CSV formula injection). Review unfamiliar payloads in a plain-text editor first.',
  },
];

const TYPE_RULES = [
  ['42  /  -3.14', '42  /  -3.14 (number)', '"42"  /  "-3.14" (string)', 'Standard integers and decimals convert cleanly when enabled'],
  ['true  /  false', 'true  /  false (boolean)', '"true"  /  "false" (string)', 'Exact lowercase booleans become native JSON booleans'],
  ['00127  /  02101', '"00127"  /  "02101" (string)', '"00127"  /  "02101" (string)', 'Leading zeros are protected so ZIP codes and SKUs never break'],
  ['+8801712345678', '"+8801712345678" (string)', '"+8801712345678" (string)', 'International phone numbers stay intact as strings'],
  ['123456789012345678', '"123456789012345678" (string)', '"123456789012345678" (string)', 'IDs longer than 15 digits stay text to avoid float precision loss'],
  ['(empty cell)', '"" (empty string)', '"" (empty string)', 'Missing or blank cells stay predictable empty strings'],
];

const EDGE_CASES = [
  [
    'Commas inside a CSV value',
    'Wrap the cell in double quotes: "Rangpur, Bangladesh"',
    'Parsed as one field instead of splitting into two columns.',
  ],
  [
    'Quotes inside a quoted cell',
    'Double the quote per RFC 4180: "He said ""hello"""',
    'Unescaped cleanly to He said "hello" in JSON.',
  ],
  [
    'Inconsistent keys across JSON objects',
    'Object 1 has {a, b}; Object 2 has {a, c}',
    'JSON to CSV collects all keys (a, b, c) and leaves missing cells empty.',
  ],
  [
    'Nested JSON objects or arrays',
    '{"name": "Alif", "tags": ["seo", "web"]}',
    'Written as a properly quoted JSON string inside the tags CSV cell.',
  ],
  [
    'Duplicate or empty CSV headers',
    'id,name,,name',
    'Auto-renamed to id, name, column_3, name_2 so zero values are overwritten.',
  ],
];

const USES = [
  [
    'Turning Spreadsheets Into API Payloads',
    'Export a table from Google Sheets or Excel as CSV and convert it into clean, typed JSON fixtures for REST APIs, MongoDB imports, or frontend prototypes.',
  ],
  [
    'Opening API Responses in Excel or Sheets',
    'Paste a JSON array from Postman, curl, or browser DevTools into JSON to CSV and download data.csv to filter, chart, and share with non-technical teammates.',
  ],
  [
    'Preparing Test Data & Config Tables',
    'Edit large datasets quickly in a spreadsheet where rows and columns are easy to scan, then convert straight to 2-space indented JSON.',
  ],
  [
    'Migrating Records Between Systems',
    'Move product catalogs, SEO URL audits, user lists, or localization tables between tools that only import CSV and apps that only export JSON.',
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

export function CsvJsonConverterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/csv-json-converter`;
    applyPageSeo({
      title: 'CSV to JSON & JSON to CSV Converter Online | VerdiTools',
      description:
        'Convert CSV to JSON or JSON to CSV online with smart number/boolean detection, leading-zero protection, and RFC 4180 quoted-field support. Free and 100% private in your browser.',
      path: '/csv-json-converter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools CSV to JSON & JSON to CSV Converter',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based bidirectional CSV to JSON and JSON to CSV converter supporting RFC 4180 quoted fields, smart type detection with leading-zero protection, and instant file downloads.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'CSV ↔ JSON Converter', item: url},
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
              {label: 'Developer Tools', href: '/categories#developer'},
              {label: 'CSV ↔ JSON Converter'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            CSV to JSON and JSON to CSV Converter
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Convert spreadsheet CSV tables into typed JSON arrays—or flatten JSON arrays into downloadable CSV files
            for Excel and Google Sheets—100% locally in your browser.
          </p>
          <CsvJsonConverter />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="csv-json-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is a CSV ↔ JSON Converter?</h2>
          <p className="mt-4">
            Spreadsheets speak <strong>CSV</strong> (Comma-Separated Values); APIs, web apps, and NoSQL databases speak{' '}
            <strong>JSON</strong> (JavaScript Object Notation). Moving records between the two usually means either
            writing a throwaway script or wrestling with broken commas and lost leading zeros.
          </p>
          <p className="mt-3">
            This two-way <strong>CSV ↔ JSON Converter</strong> handles both directions live in your browser. In{' '}
            <strong>CSV to JSON</strong> mode, your header row becomes object keys and every data row becomes a cleanly
            indented JSON object—complete with RFC 4180 quote handling and safe number/boolean detection. In{' '}
            <strong>JSON to CSV</strong> mode, any JSON array of objects (or single object) turns into a clean table you
            can copy or download as <code>data.csv</code>.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Convert CSV and JSON in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Select your direction:</strong> pick <strong>CSV to JSON</strong> or{' '}
              <strong>JSON to CSV</strong> in the top bar.
            </li>
            <li>
              <strong>Paste your data</strong> into the left box (or click <strong>Try sample</strong> to preview a
              working dataset). In CSV to JSON mode, leave <strong>Detect numbers and true/false</strong> ticked for
              native JSON types, or untick it to keep all values as strings.
            </li>
            <li>
              <strong>Check the row and column count</strong> in the Result header, then press{' '}
              <strong>Copy result</strong> or <strong>Download</strong> (saves as <code>data.json</code> or{' '}
              <code>data.csv</code>).
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Before and After Conversion Example</h2>
          <p className="mt-4">
            Notice how quoted fields containing commas stay intact, numbers and booleans convert cleanly, and leading
            zeros on postal codes stay protected as strings:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#052E16]">Input CSV</p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#A7D3B6] bg-[#F0FDF4] p-4 font-mono text-xs">
                {'name,city,zip,active,score\nRahim,"Rangpur, BD",05400,true,98.5'}
              </pre>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-[#14532D]">Output JSON</p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#A7D3B6] bg-[#DCFCE7] p-4 font-mono text-xs">
                {'[\n  {\n    "name": "Rahim",\n    "city": "Rangpur, BD",\n    "zip": "05400",\n    "active": true,\n    "score": 98.5\n  }\n]'}
              </pre>
            </div>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Smart Type Detection (Without Breaking IDs or ZIP Codes)</h2>
          <p className="mt-4">
            CSV stores every cell as plain text, so many converters either leave numbers as strings or aggressively cast
            everything—silently turning ZIP code <code>02101</code> into <code>2101</code> or rounding 18-digit order
            IDs. Here is how our <strong>Detect numbers and true/false</strong> option behaves:
          </p>
          <Table
            head={['CSV cell', 'Detection ON', 'Detection OFF', 'Why']}
            rows={TYPE_RULES}
          />
        </section>

        <section className={CARD}>
          <h2 className={H2}>How Common Edge Cases Are Handled</h2>
          <p className="mt-4">
            Real-world exports are rarely spotless. Here is how this converter handles the five trickiest CSV and JSON
            edge cases automatically:
          </p>
          <Table head={['Edge case', 'Example', 'How it is handled']} rows={EDGE_CASES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Practical Tips for Excel, Delimiters &amp; Safety</h2>
          <h3 className={H3}>1. Semicolon-separated Excel exports</h3>
          <p className="mt-1.5">
            In many European locales, Excel exports CSV files using semicolons (<code>;</code>) instead of commas. This
            tool expects standard comma-separated CSV—if every row lands under a single column, re-export using comma
            delimiters or replace the separator before pasting.
          </p>
          <h3 className={H3}>2. UTF-8 encoding &amp; Excel BOM</h3>
          <p className="mt-1.5">
            To keep Bangla, accented letters, and emojis intact, always export from Excel as{' '}
            <strong>CSV UTF-8 (Comma delimited)</strong> rather than legacy Windows-1252 CSV.
          </p>
          <h3 className={H3}>3. Watch out for CSV formula injection</h3>
          <p className="mt-1.5">
            When converting untrusted JSON to CSV before opening it in Excel or Google Sheets, glance over cells that
            begin with <code>=</code>, <code>+</code>, <code>-</code>, or <code>@</code>—spreadsheet software can
            interpret those prefixes as active formulas.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>When Developers &amp; Analysts Use CSV ↔ JSON</h2>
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
          <h2 className={H2}>Related Data &amp; Developer Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Need to minify, validate, or sort JSON keys?</strong> Paste your converted output straight into
              the{' '}
              <Link href="/json-formatter" className={LINK}>
                JSON Formatter &amp; Validator
              </Link>
              .
            </li>
            <li>
              <strong>Cleaning messy rows before converting?</strong> Remove duplicate lines or blank rows in the{' '}
              <Link href="/text-sorter" className={LINK}>
                Text Sorter &amp; Duplicate Remover
              </Link>{' '}
              or strip curly quotes in the{' '}
              <Link href="/text-cleaner" className={LINK}>
                Text Cleaner
              </Link>
              .
            </li>
            <li>
              <strong>Working with XML feeds or configs instead?</strong> Validate and format markup in the{' '}
              <Link href="/xml-formatter" className={LINK}>
                XML Formatter &amp; Validator
              </Link>
              .
            </li>
            <li>
              <strong>Comparing two exported datasets?</strong> Spot added or removed rows in the{' '}
              <Link href="/text-diff" className={LINK}>
                Text Diff Checker
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Runs in Your Browser</h2>
          <p className="mt-4">
            Every CSV and JSON conversion happens directly on your own device with zero server uploads. Your customer
            tables, internal exports, and API payloads stay completely private. Looking for more browser utilities?
            Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need to validate or minify your JSON?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Check syntax with exact line/column errors, sort object keys A–Z, or minify JSON for production.
            </p>
          </div>
          <Link
            href="/json-formatter"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open JSON Formatter <ArrowRight size={17} aria-hidden="true" />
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