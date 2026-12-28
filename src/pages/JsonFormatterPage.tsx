import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { JsonFormatter } from '../features/json-formatter/JsonFormatter';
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

const JSON_FAQS: FAQItem[] = [
  {
    question: 'Is my JSON sent to a server?',
    answer:
      'No. Validation, formatting, and minifying happen locally in your browser using JavaScript. Your API payloads, tokens, and configs never leave your device.',
  },
  {
    question: 'What is the difference between formatting and minifying JSON?',
    answer:
      'Formatting adds indentation and line breaks so humans can read and debug JSON easily. Minifying removes all unnecessary spaces and line breaks to shrink the file size for APIs and production.',
  },
  {
    question: 'Why does my JSON say Invalid JSON?',
    answer:
      'Common causes are trailing commas after the last item, single quotes instead of double quotes around keys or strings, unescaped line breaks inside strings, or comments (standard JSON does not allow comments).',
  },
  {
    question: 'What does Sort keys A–Z do?',
    answer:
      'It sorts every object’s keys alphabetically—including nested objects—making it much easier to compare two JSON payloads.',
  },
  {
    question: 'Is the JSON Formatter free to use?',
    answer:
      'Yes. It is free with no sign-up, no file size paywalls, and no limits.',
  },
];

const JSON_MODES: Array<{ mode: string; bestFor: string }> = [
  { mode: 'Format (2 spaces)', bestFor: 'Standard readable indentation for JavaScript, APIs, and configs.' },
  { mode: 'Format (4 spaces)', bestFor: 'Wider indentation for deeply nested objects and documentation.' },
  { mode: 'Minify', bestFor: 'Compact single-line JSON for HTTP requests, cookies, and storage.' },
  { mode: 'Sort keys A–Z', bestFor: 'Consistent key order before running a diff between two JSON files.' },
];

export function JsonFormatterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free JSON Formatter, Validator & Minifier | VerdiTools',
      description:
        'Format, validate, minify, and sort JSON keys instantly in your browser. Spot syntax errors clearly with zero uploads.',
      path: '/json-formatter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools JSON Formatter, Validator & Minifier',
          url: `${SITE_CONFIG.url}/json-formatter`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based JSON formatter, validator, and minifier with 2/4 space indentation and optional alphabetical key sorting.',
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
              name: 'JSON Formatter, Validator & Minifier',
              item: `${SITE_CONFIG.url}/json-formatter`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: JSON_FAQS.map((item) => ({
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
            { label: 'JSON Formatter, Validator & Minifier' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            JSON Formatter, Validator &amp; Minifier
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Beautify, validate, and minify JSON in one click. Runs 100% locally in
            your browser with no uploads.
          </p>
        </div>

        <div className="mt-8">
          <JsonFormatter />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="json-formatter-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Is a JSON Formatter &amp; Validator?</h2>
            <p className="mt-3">
              API responses and config files often arrive as a single compressed line
              of JSON that is hard to read. This tool checks your JSON for syntax
              errors, formats it with clean indentation, or minifies it back into a
              compact single line when you are ready to ship.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Formatting Options at a Glance</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Option</th>
                    <th className={TH_CLASS}>Best For</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {JSON_MODES.map((row) => (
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
              Everything runs locally in your browser. Your JSON payloads are never
              uploaded, stored, or logged on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Need to compare two JSON files?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Format both files with <strong>Sort keys A–Z</strong>, then inspect
              every change in the{' '}
              <Link href="/text-diff" className={LINK_CLASS}>
                Text Diff Checker
              </Link>
              .
            </p>
            <div className="mt-4">
              <Link
                href="/text-diff"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open Text Diff Checker</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
          <section>
            <h2 className={H2_CLASS}>Is It Safe to Paste JSON Into an Online Formatter?</h2>
            <p className="mt-4 leading-[1.75]">
              It depends on where the text goes. In November 2025, researchers at watchTowr reported that
              saved and “recent” links on some popular formatting sites had exposed passwords, keys and
              other private data. This formatter parses your JSON in your browser and has no save or share
              link. You can check any tool yourself: open your browser’s developer tools, select the Network
              tab, paste some dummy data and look for requests that carry it. Whatever tool you use, remove
              live tokens and customer details first.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>How to Fix Common JSON Errors</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-[1.75]">
              <li><strong>Trailing comma:</strong> delete the comma after the last item in an object or array.</li>
              <li><strong>Single quotes:</strong> JSON strings and keys need double quotes.</li>
              <li><strong>Unquoted keys:</strong> write <code>{'"id": 1'}</code>, not <code>{'id: 1'}</code>.</li>
              <li><strong>Comments:</strong> standard JSON does not allow // or /* */.</li>
              <li><strong>undefined or NaN:</strong> use null or a real number instead.</li>
            </ul>
          </section>

          <section>
            <h2 className={H2_CLASS}>Two Things to Check Before You Copy the Output</h2>
            <p className="mt-4 leading-[1.75]">
              <strong>Very large numbers can change.</strong> This tool uses JavaScript’s JSON parser, so
              integers above 9,007,199,254,740,991 may be rounded. If an API sends long IDs, keep them as
              strings.
            </p>
            <p className="mt-3 leading-[1.75]">
              <strong>Duplicate keys are dropped.</strong> If an object repeats a key, only the last value
              is kept. Compare the original and formatted text if a field seems to be missing.
            </p>
            <p className="mt-3 leading-[1.75]">
              Working with spreadsheets or tokens? Try the{' '}
              <Link href="/csv-json-converter" className={LINK_CLASS}>CSV to JSON converter</Link> or the{' '}
              <Link href="/jwt-decoder" className={LINK_CLASS}>JWT decoder</Link>.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={JSON_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}