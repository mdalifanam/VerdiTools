import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {JwtDecoder} from '../features/jwt-decoder/JwtDecoder';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I decode a JWT?', answer: 'Paste the token. The header and payload appear immediately. A leading “Bearer ” is removed for you.'},
  {question: 'Does this verify the signature?', answer: 'No. Decoding only reads the token. Your server must verify the signature, issuer, audience and expiry before trusting it.'},
  {question: 'Is a JWT encrypted?', answer: 'A normal signed JWT is not. Anyone who has it can read the payload, so do not put secrets in it.'},
  {question: 'Is my token uploaded?', answer: 'No. It is decoded inside your browser. A live token can still grant access, so be careful where you paste it.'},
  {question: 'Can it decode encrypted tokens (JWE)?', answer: 'No. Encrypted tokens have five parts and need a key.'},
  {question: 'Why does my token show as expired?', answer: 'The exp time is earlier than your device clock. Check that your clock is correct.'},
  {question: 'Is the JWT Decoder free?', answer: 'Yes. It is free and needs no account.'},
];

const CLAIMS = [
  ['iss', 'Who issued the token'],
  ['sub', 'Who or what the token is about'],
  ['aud', 'Who the token is meant for'],
  ['exp', 'Time after which it must be rejected'],
  ['nbf', 'Time before which it is not valid'],
  ['iat', 'Time it was issued'],
];

export function JwtDecoderPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/jwt-decoder`;
    applyPageSeo({
      title: 'JWT Decoder Online: Read Header & Payload | VerdiTools',
      description: 'Decode a JWT to see its header, payload, claims and expiry time. Runs in your browser. Free, no sign-up. Does not verify signatures.',
      path: '/jwt-decoder',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools JWT Decoder', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'JWT Decoder', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Developer Tools', href: '/categories#developer'}, {label: 'JWT Decoder'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">JWT Decoder</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">See what is inside a JSON Web Token: header, payload and expiry time.</p>
        <JwtDecoder />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="jwt-decoder-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What is inside a JWT?</h2>
          <p className="mt-4">A signed token has three parts separated by dots: a <strong>header</strong> naming the algorithm, a <strong>payload</strong> holding the claims, and a <strong>signature</strong>. The first two are Base64URL-encoded JSON.</p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Common JWT claims</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {CLAIMS.map(([claim, meaning]) => (
              <div key={claim} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <dt className="font-mono font-bold text-[#052E16]">{claim}</dt>
                <dd className="mt-1 text-sm">{meaning}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4">These are defined in <a href="https://www.rfc-editor.org/rfc/rfc7519" target="_blank" rel="noopener noreferrer" className={LINK}>RFC 7519</a>. Related tools: <Link href="/json-formatter" className={LINK}>JSON Formatter</Link> and <Link href="/base64-tool" className={LINK}>Base64 Encoder</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}