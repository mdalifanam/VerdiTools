import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { UrlEncoder } from '../features/url-encoder/UrlEncoder';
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

const URL_FAQS: FAQItem[] = [
  {
    question: 'Does this URL Encoder upload my links to a server?',
    answer:
      'No. Encoding and decoding run locally in your browser using JavaScript. Your URLs, API query strings, and tokens never leave your device.',
  },
  {
    question: 'What is the difference between Encode Component and Encode Full URL?',
    answer:
      'Encode Component (encodeURIComponent) encodes everything including /, ?, &, and =—making it ideal for query parameter values. Encode Full URL (encodeURI) keeps the URL structure intact while encoding spaces and special characters.',
  },
  {
    question: 'When should I use + for spaces?',
    answer:
      'HTML forms and many query strings encode spaces as + instead of %20. Turn on Use + for spaces when encoding form parameters, or Treat + as space when decoding a query string that contains plus signs.',
  },
  {
    question: 'Why did decoding fail with an invalid encoding error?',
    answer:
      'Decoding fails when a % sign is not followed by two valid hexadecimal digits (0–9, A–F), such as a stray % or a truncated %2 at the end of a link.',
  },
  {
    question: 'Is the URL Encoder & Decoder free?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits.',
  },
];

const URL_MODES: Array<{ mode: string; bestFor: string }> = [
  { mode: 'Encode Component', bestFor: 'Encoding query parameter values, redirect URLs, and special symbols.' },
  { mode: 'Decode Component', bestFor: 'Decoding %20, %2F, and %3F back into readable text.' },
  { mode: 'Encode Full URL', bestFor: 'Encoding spaces and Unicode in a full link while keeping https:// and ? intact.' },
  { mode: 'Decode Full URL', bestFor: 'Turning an encoded full link back into a human-readable URL.' },
];

export function UrlEncoderPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online URL Encoder & Decoder | VerdiTools',
      description:
        'Percent-encode query parameters or full URLs and decode %20-encoded links back into readable text in one click. Free and private.',
      path: '/url-encoder',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools URL Encoder & Decoder',
          url: `${SITE_CONFIG.url}/url-encoder`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based URL encoder and decoder supporting encodeURIComponent, encodeURI, and query-string plus spaces.',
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
              name: 'URL Encoder & Decoder',
              item: `${SITE_CONFIG.url}/url-encoder`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: URL_FAQS.map((item) => ({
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
            { label: 'URL Encoder & Decoder' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            URL Encoder &amp; Decoder
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Percent-encode query values or full URLs and decode encoded links back
            to readable text in one click. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <UrlEncoder />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="url-encoder-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Why Do URLs Need Percent-Encoding?</h2>
            <p className="mt-3">
              URLs only allow a safe subset of ASCII characters. Spaces, ampersands,
              question marks, and non-English letters must be replaced with percent
              codes (like <code>%20</code> for a space) so browsers and APIs parse
              links and query strings reliably.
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
                  {URL_MODES.map((row) => (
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
            <h2 className={H2_CLASS}>Your Links Stay Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Nothing is uploaded, logged, or
              stored on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Need Base64 encoding as well?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Encode or decode UTF-8 and URL-safe Base64 strings with the{' '}
              <Link href="/base64-tool" className={LINK_CLASS}>
                Base64 Encoder &amp; Decoder
              </Link>
              .
            </p>
            <div className="mt-4">
              <Link
                href="/base64-tool"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open Base64 Tool</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Component or Full URL: Which Should You Encode?</h2>
            <p className="mt-4 leading-[1.75]">
              Encode a component when you have one value, such as a search term containing {'&'} or =.
              Encode a full URL when you want to keep its structure, including slashes and the question
              mark. Encoding a whole link as a component turns {'https://'} into {'https%3A%2F%2F'}.
            </p>
            <p className="mt-3 leading-[1.75]">
              If you see %2520, the text was probably encoded twice. %25 is the code for the percent sign.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={URL_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}