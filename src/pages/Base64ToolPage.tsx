import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { Base64Tool } from '../features/base64-tool/Base64Tool';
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

const BASE64_FAQS: FAQItem[] = [
  {
    question: 'Does this Base64 tool send my text to a server?',
    answer:
      'No. Encoding and decoding run locally in your browser using JavaScript. Your text, tokens, and strings never leave your device.',
  },
  {
    question: 'Does it support UTF-8, emojis, and non-English scripts?',
    answer:
      'Yes. It uses TextEncoder and TextDecoder so Unicode characters, Bangla, accented letters, and emojis encode and decode cleanly without garbled output.',
  },
  {
    question: 'What is URL-safe Base64?',
    answer:
      'Standard Base64 uses + and / along with = padding, which can conflict with URLs and query strings. URL-safe Base64 replaces + with -, / with _, and strips trailing = padding. Decoding automatically handles both.',
  },
  {
    question: 'Is Base64 a form of encryption?',
    answer:
      'No. Base64 is only an encoding format—anyone can decode it back to the original text instantly. Never use Base64 alone to hide passwords or secrets.',
  },
  {
    question: 'Is the Base64 Encoder & Decoder free?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits.',
  },
];

const BASE64_MODES: Array<{ mode: string; bestFor: string }> = [
  { mode: 'Encode to Base64', bestFor: 'Converting plain text, headers, or JSON snippets into ASCII Base64.' },
  { mode: 'Decode Base64', bestFor: 'Reading standard or URL-safe Base64 strings back as plain UTF-8 text.' },
  { mode: 'URL-safe (- _)', bestFor: 'Creating Base64 strings safe for URLs, filenames, and JWT segments.' },
];

export function Base64ToolPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Base64 Encoder & Decoder (UTF-8) | VerdiTools',
      description:
        'Encode plain text to Base64 or decode Base64 strings back to UTF-8 text in one click. Supports URL-safe Base64 and runs privately in your browser.',
      path: '/base64-tool',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Base64 Encoder & Decoder',
          url: `${SITE_CONFIG.url}/base64-tool`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based UTF-8 Base64 encoder and decoder with optional URL-safe output. Runs 100% locally with zero uploads.',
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
              name: 'Base64 Encoder & Decoder',
              item: `${SITE_CONFIG.url}/base64-tool`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: BASE64_FAQS.map((item) => ({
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
            { label: 'Base64 Encoder & Decoder' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Base64 Encoder &amp; Decoder
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Encode UTF-8 text to Base64 or decode Base64 strings back to readable
            text in one click. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <Base64Tool />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="base64-tool-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Is Base64 Encoding?</h2>
            <p className="mt-3">
              Base64 turns text or binary bytes into a safe set of plain ASCII
              characters so data can travel cleanly inside JSON payloads, HTTP
              headers, emails, and data URIs without getting corrupted by special
              symbols.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Modes at a Glance</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Mode</th>
                    <th className={TH_CLASS}>Best For</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {BASE64_MODES.map((row) => (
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
              Need to inspect JSON after decoding?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Paste your decoded payload into the{' '}
              <Link href="/json-formatter" className={LINK_CLASS}>
                JSON Formatter, Validator &amp; Minifier
              </Link>{' '}
              for clean indentation.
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
            <h2 className={H2_CLASS}>Base64 Is Encoding, Not Encryption</h2>
            <p className="mt-4 leading-[1.75]">
              Anyone can decode a Base64 string, so it does not protect passwords or API keys. It exists to
              carry data through systems that expect plain text. The output is usually about one third
              larger than the original.
            </p>
            <p className="mt-3 leading-[1.75]">
              Use the URL-safe option for values placed in links. This tool is made for text. Decoding an
              image or other binary file will show unreadable characters.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={BASE64_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}