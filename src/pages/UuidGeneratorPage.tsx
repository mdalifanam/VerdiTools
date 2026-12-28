import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { UuidGenerator } from '../features/uuid-generator/UuidGenerator';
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

const UUID_FAQS: FAQItem[] = [
  {
    question: 'How are these UUIDs generated?',
    answer:
      'Every ID is a standard RFC 4122 Version 4 UUID generated locally in your browser using the cryptographically secure Web Crypto API (crypto.randomUUID).',
  },
  {
    question: 'Are generated UUIDs ever sent to a server or logged?',
    answer:
      'No. Generation happens 100% on your own device. Nothing is transmitted, stored, or logged anywhere.',
  },
  {
    question: 'What is the difference between UUID and GUID?',
    answer:
      'They are the same 128-bit identifier format. "UUID" (Universally Unique Identifier) is the standard term across RFC 4122, PostgreSQL, JavaScript, and Python, while "GUID" (Globally Unique Identifier) is commonly used in Microsoft and .NET ecosystems.',
  },
  {
    question: 'Can two UUID v4 values ever collide?',
    answer:
      'UUID v4 has 122 random bits, giving over 5.3 × 10³⁶ possible combinations. For everyday databases, APIs, and distributed apps, the probability of a collision is practically zero.',
  },
  {
    question: 'When should I turn off hyphens or turn on UPPERCASE?',
    answer:
      'Standard UUIDs use lowercase letters with hyphens (36 characters). Turning off hyphens produces a compact 32-character hex string useful for filenames, URLs, or legacy systems, while UPPERCASE matches formats often used in Windows or SQL tools.',
  },
  {
    question: 'Is the UUID Generator free to use?',
    answer:
      'Yes. Generate as many UUIDs as you need with no sign-up and no limits.',
  },
];

const UUID_FORMATS: Array<{ format: string; example: string; length: string }> = [
  {
    format: 'Standard (lowercase, hyphens)',
    example: '550e8400-e29b-41d4-a716-446655440000',
    length: '36 chars',
  },
  {
    format: 'Uppercase with hyphens',
    example: '550E8400-E29B-41D4-A716-446655440000',
    length: '36 chars',
  },
  {
    format: 'Compact (no hyphens)',
    example: '550e8400e29b41d4a716446655440000',
    length: '32 chars',
  },
];

export function UuidGeneratorPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online UUID v4 Generator (GUID) | VerdiTools',
      description:
        'Generate random, cryptographically secure UUID v4 identifiers in bulk. Toggle uppercase or hyphens and copy in one click. Free and private.',
      path: '/uuid-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools UUID Generator',
          url: `${SITE_CONFIG.url}/uuid-generator`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based UUID v4 (GUID) generator using Web Crypto API with bulk generation, uppercase, and hyphen toggles.',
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
              name: 'UUID Generator',
              item: `${SITE_CONFIG.url}/uuid-generator`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: UUID_FAQS.map((item) => ({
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
            { label: 'UUID Generator' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            UUID Generator
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Generate cryptographically secure UUID v4 (GUID) identifiers in one
            click—single or bulk, with optional uppercase and hyphen formatting.
          </p>
        </div>

        <div className="mt-8">
          <UuidGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="uuid-generator-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Is a UUID v4?</h2>
            <p className="mt-3">
              A Version 4 UUID (Universally Unique Identifier) is a randomly
              generated 128-bit ID formatted as 32 hexadecimal characters. Developers
              use UUIDs as database primary keys, API request IDs, order numbers, and
              file names because they can be created anywhere without coordinating
              with a central server.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Supported Output Formats</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Format</th>
                    <th className={TH_CLASS}>Example</th>
                    <th className={TH_CLASS}>Length</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {UUID_FORMATS.map((row) => (
                    <tr key={row.format}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">{row.format}</td>
                      <td className="px-4 py-3 font-mono text-xs text-[#6B7280]">{row.example}</td>
                      <td className="px-4 py-3 tabular-nums text-[#6B7280]">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Generated Locally in Your Browser</h2>
            <p className="mt-3">
              Every UUID is created directly on your device using your browser’s
              Web Crypto API. Nothing is sent over the network or stored on a server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Building JSON test data with these IDs?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Validate and format your payloads in the{' '}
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
            <h2 className={H2_CLASS}>When to Use a UUID v4</h2>
            <p className="mt-4 leading-[1.75]">
              Version 4 UUIDs are random, so different systems can create IDs without asking a central
              database. They suit record IDs, file names and test data. A repeat is extremely unlikely with
              a secure random generator.
            </p>
            <p className="mt-3 leading-[1.75]">
              They do not sort by creation time, which can slow indexing in very large tables. Do not treat
              a UUID as a password or as your only access control.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={UUID_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}