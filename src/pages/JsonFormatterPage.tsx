import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {JsonFormatter} from '../features/json-formatter/JsonFormatter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this JSON Formatter upload, store, or log my data?',
    answer:
      'No. Parsing, validating, formatting, sorting, and minifying all run locally inside your browser using JavaScript. Even when you click Open file to load a .json file from your computer, it is read locally on your device and never transmitted to a server.',
  },
  {
    question: 'How do I find and fix an "Invalid JSON" syntax error?',
    answer:
      'As soon as you paste invalid JSON, the red status banner displays the parser error along with the line and column number where parsing stopped. Always inspect that exact spot and the line immediately above it—most errors come from a missing comma on the previous line, a trailing comma before a closing brace, or a single quote instead of a double quote.',
  },
  {
    question: 'What is the difference between formatting (beautifying) and minifying JSON?',
    answer:
      'Formatting adds clean 2-space or 4-space indentation and line breaks so humans can read nested objects and debug API responses easily. Minifying removes all non-essential whitespace and newlines to produce the smallest possible payload for HTTP requests, cookies, and storage.',
  },
  {
    question: 'Does standard JSON allow comments or trailing commas?',
    answer:
      'No. The official JSON specification (RFC 8259) strictly forbids // single-line comments, /* */ block comments, and trailing commas after the last property or array item. Editors like VS Code support JSONC (JSON with Comments) for config files like tsconfig.json, but standard JSON parsers reject them.',
  },
  {
    question: 'What does the Sort keys checkbox do?',
    answer:
      'Ticking Sort keys sorts every object’s property names alphabetically from A to Z, recursively across all nested objects, while preserving the order of elements inside arrays. That makes it dramatically easier to compare two API responses or config files side by side in a diff tool.',
  },
  {
    question: 'Can very large numbers lose precision when formatted in the browser?',
    answer:
      'Yes. Browser JavaScript parses JSON numbers as IEEE-754 64-bit floats, which are only exact for integers up to 9,007,199,254,740,991 (Number.MAX_SAFE_INTEGER). Long 64-bit database IDs, Snowflake IDs, or financial identifiers beyond that range should always be stored as quoted strings in JSON.',
  },
  {
    question: 'What is the difference between JSON syntax validation and JSON Schema validation?',
    answer:
      'Syntax validation checks whether your text follows strict JSON grammar (quotes, commas, brackets, valid types) so any parser can read it. JSON Schema validation goes a step further to verify business rules—such as whether a required field exists or an age field is a positive integer. This tool performs fast RFC 8259 syntax validation.',
  },
  {
    question: 'Why does my JavaScript object fail JSON validation?',
    answer:
      'JavaScript object literals are much looser than JSON. In JavaScript you can write unquoted keys ({name: "Alif"}), single-quoted strings, trailing commas, undefined values, and functions. Valid JSON requires double quotes around every key and string value, and only allows the six standard JSON data types.',
  },
  {
    question: 'Can I format large .json files from my computer?',
    answer:
      'Yes. Click Open file to load a local .json file directly into the editor, inspect the line count and byte size, and click Download .json to save the formatted or minified output back to your device.',
  },
  {
    question: 'Is the JSON Formatter & Validator free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no file-size paywalls on desktop or mobile.',
  },
];

const MODES = [
  [
    '2 spaces',
    'Compact, readable indentation',
    'The default standard for JavaScript, TypeScript, REST APIs, package.json, and modern web projects.',
  ],
  [
    '4 spaces',
    'Wider visual hierarchy',
    'Helpful for deeply nested payloads, Python/Java configs, documentation examples, and presentations.',
  ],
  [
    'Minify',
    'Single-line compressed JSON',
    'Strips all extra whitespace and newlines for smaller HTTP payloads, localStorage entries, or env vars.',
  ],
  [
    'Sort keys',
    'Alphabetical keys (recursive)',
    'Normalizes key order across nested objects so two JSON files produce a clean, noise-free diff.',
  ],
];

const DATA_TYPES = [
  ['Object', '{"id": 1, "active": true}', 'Unordered key/value pairs wrapped in curly braces; keys must be double-quoted strings'],
  ['Array', '["text", "code", "seo"]', 'Ordered list of values wrapped in square brackets, separated by commas'],
  ['String', '"Hello\\nWorld"', 'Text wrapped in double quotes; special chars like quotes and newlines must be escaped'],
  ['Number', '42, -3.14, 1.5e6', 'Integers or decimals; no leading zeros, no NaN, and no Infinity'],
  ['Boolean', 'true or false', 'Must be strictly lowercase (True and FALSE are invalid)'],
  ['Null', 'null', 'Represents an explicit empty value; must be strictly lowercase'],
];

const ERRORS = [
  ['Trailing comma', '{"a": 1, "b": 2,}', '{"a": 1, "b": 2}'],
  ['Single quotes', "{'name': 'VerdiTools'}", '{"name": "VerdiTools"}'],
  ['Unquoted key', '{name: "VerdiTools"}', '{"name": "VerdiTools"}'],
  ['Comments in JSON', '{"a": 1} // inline note', '{"a": 1}'],
  ['Missing comma', '{"a": 1 "b": 2}', '{"a": 1, "b": 2}'],
  ['Unescaped newline', '{"msg": "line 1\nline 2"}', '{"msg": "line 1\\nline 2"}'],
];

const USES = [
  [
    'Debugging API Responses',
    'Paste raw single-line responses from browser DevTools, Postman, or curl to inspect nested arrays, error fields, and payload byte sizes immediately.',
  ],
  [
    'Checking Config Files Before Deploy',
    'Validate package.json, vercel.json, manifest.json, and localization files before pushing so a stray trailing comma never breaks a production build.',
  ],
  [
    'Diffing Two JSON Payloads',
    'Format both files with 2 spaces and Sort keys ticked, then paste them into a diff checker to isolate real value changes without key-order noise.',
  ],
  [
    'Minifying Payloads for Production',
    'Switch to Minify when storing JSON in environment variables, HTTP headers, cookies, or compact fixtures where every byte counts.',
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

export function JsonFormatterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/json-formatter`;
    applyPageSeo({
      title: 'JSON Formatter & Validator Online | VerdiTools',
      description:
        'Format, validate, minify, and sort JSON keys online with exact line and column error messages. Open .json files and download locally—100% private in your browser.',
      path: '/json-formatter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools JSON Formatter, Validator & Minifier',
          url,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based JSON formatter, RFC 8259 syntax validator, minifier, and alphabetical key sorter with local file upload and download.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/categories#developer`},
            {'@type': 'ListItem', position: 3, name: 'JSON Formatter, Validator & Minifier', item: url},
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
              {label: 'JSON Formatter, Validator & Minifier'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            JSON Formatter and Validator
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Paste raw JSON or open a local <code>.json</code> file to validate syntax with line/column errors, pretty
            print with 2 or 4 spaces, sort keys alphabetically, or minify—100% locally in your browser.
          </p>
          <JsonFormatter />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="json-formatter-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Is a JSON Formatter &amp; Validator?</h2>
          <p className="mt-4">
            <strong>JSON</strong> (JavaScript Object Notation) is the backbone of modern web APIs, configuration files,
            and structured data exchange. To save bandwidth, servers usually send JSON compressed onto a single dense
            line with zero spacing—great for machines, painful for humans trying to spot a missing field or debug a
            broken response.
          </p>
          <p className="mt-3">
            This <strong>JSON Formatter, Validator &amp; Minifier</strong> parses your input live against strict{' '}
            <strong>RFC 8259</strong> JSON rules. Valid JSON is immediately indented on the right along with its root
            type, line count, and exact UTF-8 byte size. Invalid JSON displays a clear red banner pinpointing the line
            and column where parsing failed so you can fix it in seconds.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Format, Validate, or Minify JSON</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Paste your JSON</strong> into the left editor, click <strong>Open file</strong> to load a local{' '}
              <code>.json</code> file, or click <strong>Try sample</strong> to test with an example payload.
            </li>
            <li>
              <strong>Check the live validation banner</strong> right above the editors. Green confirms valid JSON with
              exact key/item count and byte size; red shows the syntax error with its line and column.
            </li>
            <li>
              <strong>Pick your output style:</strong> choose <strong>2 spaces</strong>, <strong>4 spaces</strong>, or{' '}
              <strong>Minify</strong>, and tick <strong>Sort keys</strong> if you want object keys ordered A–Z.
            </li>
            <li>
              <strong>Export your result</strong> with <strong>Copy result</strong> or{' '}
              <strong>Download .json</strong>.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Formatting, Minifying &amp; Sorting Options</h2>
          <p className="mt-4">
            Switching between indentation modes or toggling <strong>Sort keys</strong> updates the output immediately
            without modifying your original input on the left:
          </p>
          <Table head={['Option', 'Output style', 'Best used for']} rows={MODES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>6 Most Common JSON Syntax Errors (and How to Fix Them)</h2>
          <p className="mt-4">
            Almost every “Unexpected token” error comes down to one of these six mistakes—especially when copying
            snippets from JavaScript, Python, or editor config files:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {ERRORS.map(([name, wrong, right]) => (
              <div key={name} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{name}</h3>
                <p className="mt-2 break-words font-mono text-sm text-[#991B1B]">Wrong: {wrong}</p>
                <p className="mt-1 break-words font-mono text-sm text-[#14532D]">Right: {right}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-[#374151]">
            <strong>Debugging tip:</strong> Fix one error at a time from top to bottom. A single missing closing brace
            or stray comma near line 10 can trigger cascading error messages further down the file.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Valid JSON Data Types (RFC 8259 Quick Reference)</h2>
          <p className="mt-4">
            Unlike JavaScript, strict JSON supports exactly six value types. Dates, regular expressions,{' '}
            <code>undefined</code>, and functions are not valid JSON types and must be serialized as strings or omitted:
          </p>
          <Table head={['Type', 'Example', 'Rule to remember']} rows={DATA_TYPES} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Syntax Validation vs. Schema Validation (and Large Numbers)</h2>
          <h3 className={H3}>Syntax validation vs. JSON Schema</h3>
          <p className="mt-1.5">
            This tool checks <strong>syntax</strong>: is the document well-formed JSON that any parser can read without
            throwing an error? If you also need to verify that an API payload matches a specific contract (required
            properties, min/max lengths, or enum values), pair syntax validation with a JSON Schema validator in your
            test suite.
          </p>
          <h3 className={H3}>Watch out for 64-bit integer precision</h3>
          <p className="mt-1.5">
            Standard JavaScript <code>JSON.parse</code> represents numbers as 64-bit floating-point values, which are
            exact up to <code>9,007,199,254,740,991</code>. If your API returns 18- or 19-digit numeric IDs (such as
            Twitter/Discord Snowflake IDs), keep them wrapped in double quotes as strings so browser parsers never round
            the last digits.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Everyday Developer Uses</h2>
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
          <h2 className={H2}>Connected Developer Workflows</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Compare two JSON files:</strong> Format both payloads here with <strong>Sort keys</strong> ticked,
              then paste them into the{' '}
              <Link href="/text-diff" className={LINK}>
                Text Diff Checker
              </Link>{' '}
              to see exact line-by-line additions and removals.
            </li>
            <li>
              <strong>Export JSON to Excel or Google Sheets:</strong> Convert JSON arrays of objects into spreadsheet
              tables with the{' '}
              <Link href="/csv-json-converter" className={LINK}>
                CSV ↔ JSON Converter
              </Link>
              .
            </li>
            <li>
              <strong>Inspect authentication tokens:</strong> Decode Base64URL headers and JSON payloads directly in the{' '}
              <Link href="/jwt-decoder" className={LINK}>
                JWT Decoder
              </Link>
              .
            </li>
            <li>
              <strong>Building SEO structured data?</strong> Generate valid JSON-LD snippets for Articles, FAQs, and
              Products in the{' '}
              <Link href="/schema-generator" className={LINK}>
                Schema Markup Generator
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Safe for API Payloads</h2>
          <p className="mt-4">
            Pasting production API responses, user records, or config files into a server-side formatter is a security
            risk. VerdiTools runs strictly in your browser with zero network requests for your data—nothing is uploaded,
            logged, or stored. Explore more browser-only utilities in{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need to turn JSON into a CSV spreadsheet?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Convert JSON arrays to CSV or CSV tables back to clean JSON in one click.
            </p>
          </div>
          <Link
            href="/csv-json-converter"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open CSV ↔ JSON Converter <ArrowRight size={17} aria-hidden="true" />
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