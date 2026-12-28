import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { RegexTester } from '../features/regex-tester/RegexTester';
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

const REGEX_FAQS: FAQItem[] = [
  {
    question: 'Which regex engine does this tester use?',
    answer:
      'It runs directly on your browser’s built-in JavaScript RegExp engine, so every match and syntax error behaves exactly as it will in modern JavaScript and TypeScript.',
  },
  {
    question: 'Why is it only highlighting the first match?',
    answer:
      'Make sure the g (global) flag is turned on. Without g, JavaScript stops after the very first match in the text.',
  },
  {
    question: 'Does this Regex Tester upload my text or patterns?',
    answer:
      'No. Everything runs locally in your browser with zero server requests, so it is safe for logs, user data, and private code.',
  },
  {
    question: 'Can I see capture groups?',
    answer:
      'Yes. When your pattern contains parentheses like (\\d+)-(\\w+), each match chip below the preview displays the captured group values.',
  },
  {
    question: 'Is the Regex Tester free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits.',
  },
];

const QUICK_CHEATSHEET: Array<{ token: string; meaning: string }> = [
  { token: '\\d / \\w / \\s', meaning: 'Any digit (0–9), word character, or whitespace' },
  { token: '. / + / * / ?', meaning: 'Any char, 1 or more, 0 or more, optional (0 or 1)' },
  { token: '^ and $', meaning: 'Start and end of string (or line with m flag)' },
  { token: '[abc] / [^abc]', meaning: 'Character set matching a, b, or c (or anything except)' },
  { token: '(...)', meaning: 'Capturing group to extract part of a match' },
  { token: '\\b', meaning: 'Word boundary for matching whole words' },
];

export function RegexTesterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Regex Tester — Live Match Highlighter | VerdiTools',
      description:
        'Test JavaScript regular expressions in real time with live match highlighting, capture groups, and g, i, m flags. Free and private.',
      path: '/regex-tester',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Regex Tester',
          url: `${SITE_CONFIG.url}/regex-tester`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based JavaScript regular expression tester with live match highlighting, flags, and example presets.',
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
              name: 'Regex Tester',
              item: `${SITE_CONFIG.url}/regex-tester`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: REGEX_FAQS.map((item) => ({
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
            { label: 'Regex Tester' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Regex Tester
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Test JavaScript regular expressions with instant match highlighting,
            capture groups, and flags. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <RegexTester />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="regex-tester-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Test Regular Expressions Live</h2>
            <p className="mt-3">
              Writing regular expressions from memory is error-prone. Paste sample
              text, type your pattern, and watch matches highlight live as you edit—no
              need to run a build or open a terminal.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Quick Regex Cheat Sheet</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Token</th>
                    <th className={TH_CLASS}>Meaning</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {QUICK_CHEATSHEET.map((row) => (
                    <tr key={row.token}>
                      <td className="px-4 py-3 font-mono text-sm font-medium text-[#14532D]">
                        {row.token}
                      </td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.meaning}</td>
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
              Working on JavaScript code as well?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Clean and format your scripts in the{' '}
              <Link href="/js-formatter" className={LINK_CLASS}>
                JavaScript Formatter &amp; Minifier
              </Link>
              .
            </p>
            <div className="mt-4">
              <Link
                href="/js-formatter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open JS Formatter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Why a Pattern May Not Match as Expected</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-[1.75]">
              <li><strong>Only one result:</strong> turn on the g flag to find every match.</li>
              <li><strong>Line anchors:</strong> use the m flag so ^ and $ work on each line.</li>
              <li><strong>Special characters:</strong> write \. to match a real dot.</li>
              <li><strong>Other languages:</strong> this tool uses JavaScript syntax, which differs in places from PCRE or Python.</li>
            </ul>
            <p className="mt-4 leading-[1.75]">
              Nested repeats such as (a+)+ can freeze a page on long input, so test them on short text.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={REGEX_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}