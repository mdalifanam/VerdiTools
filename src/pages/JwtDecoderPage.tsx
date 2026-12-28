import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { JwtDecoder } from '../features/jwt-decoder/JwtDecoder';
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

const JWT_FAQS: FAQItem[] = [
  {
    question: 'Is it safe to paste my JWT here?',
    answer:
      'Yes. Decoding runs 100% locally inside your browser using JavaScript. Your token is never sent to a server, stored, or logged.',
  },
  {
    question: 'Does this tool verify the JWT signature?',
    answer:
      'No. Signature verification requires your private secret or public key. This tool decodes the Base64URL header and payload so you can inspect claims, algorithms, and expiration times safely.',
  },
  {
    question: 'What if my token starts with "Bearer "?',
    answer:
      'You can paste the full Authorization header value directly—any leading "Bearer " prefix is stripped automatically before decoding.',
  },
  {
    question: 'How does the Active / Expired badge work?',
    answer:
      'If the payload includes an exp (Expiration Time) claim in Unix seconds, the decoder compares it against your device’s current clock and shows whether the token is still active or expired.',
  },
  {
    question: 'Is the JWT Decoder free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits.',
  },
];

const JWT_PARTS: Array<{ part: string; description: string }> = [
  { part: 'Header', description: 'Declares the token type (typ) and signing algorithm (alg), such as HS256 or RS256.' },
  { part: 'Payload', description: 'Holds claims like sub (subject), iss (issuer), iat (issued at), exp (expiration), and custom user data.' },
  { part: 'Signature', description: 'Cryptographic signature used by your backend to confirm the token has not been tampered with.' },
];

export function JwtDecoderPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online JWT Decoder — Inspect Header & Payload | VerdiTools',
      description:
        'Decode JSON Web Tokens (JWT) locally in your browser to inspect header, payload claims, and expiration status safely with zero uploads.',
      path: '/jwt-decoder',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools JWT Decoder',
          url: `${SITE_CONFIG.url}/jwt-decoder`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based JWT decoder to inspect JSON Web Token headers, payloads, timestamps, and expiration locally.',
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
              name: 'JWT Decoder',
              item: `${SITE_CONFIG.url}/jwt-decoder`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: JWT_FAQS.map((item) => ({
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
            { label: 'JWT Decoder' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            JWT Decoder
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Decode JSON Web Tokens instantly to inspect header, payload claims, and
            expiration times. Runs 100% locally in your browser.
          </p>
        </div>

        <div className="mt-8">
          <JwtDecoder />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="jwt-decoder-mid" format="horizontal" className="my-8" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>How Does a JWT Work?</h2>
            <p className="mt-3">
              A JSON Web Token (JWT) is a compact string made of three Base64URL
              segments separated by dots. Because the header and payload are encoded
              rather than encrypted, you can decode them right in your browser to
              debug authentication, roles, and token expiration dates.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>The 3 Parts of a JWT</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Segment</th>
                    <th className={TH_CLASS}>What It Contains</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {JWT_PARTS.map((row) => (
                    <tr key={row.part}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">{row.part}</td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your Tokens Stay Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Your tokens are never
              transmitted, stored, or logged on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Need to encode or decode Base64 strings directly?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Convert UTF-8 and URL-safe Base64 strings in the{' '}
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
            <h2 className={H2_CLASS}>Decoding a JWT Does Not Verify It</h2>
            <p className="mt-4 leading-[1.75]">
              A token’s header and payload are only encoded, so anyone holding it can read them. This tool
              shows their contents but does not check the signature. Your server must verify the signature,
              expiry, issuer and audience before trusting a token.
            </p>
            <p className="mt-3 leading-[1.75]">
              A live token can give access to an account. Use test tokens where you can, and never put
              passwords or other secrets in a payload.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={JWT_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}