import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {UrlEncoder} from '../features/url-encoder/UrlEncoder';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I encode a URL?', answer: 'Use Encode value for a single parameter such as a search term. Use Encode full URL for a complete address.'},
  {question: 'What is the difference between value and full URL?', answer: 'Encode value also converts characters such as : / ? & and =. Encode full URL leaves them so the address keeps working.'},
  {question: 'Why do spaces become %20 or +?', answer: 'Spaces are not allowed in a URL. %20 is the general form; + is used in form-style query strings.'},
  {question: 'Why do I get a decoding error?', answer: 'A % must be followed by two valid hexadecimal characters that form proper text. Check for a cut-off value.'},
  {question: 'Does it work with Bangla and emoji?', answer: 'Yes. They are encoded as UTF-8 bytes and decoded back to the original text.'},
  {question: 'Is my data uploaded?', answer: 'No. It is processed inside your browser.'},
  {question: 'Is the tool free?', answer: 'Yes. It is free and needs no account.'},
];

const CODES = [['space', '%20'], ['&', '%26'], ['=', '%3D'], ['?', '%3F'], ['#', '%23'], ['/', '%2F'], [':', '%3A'], ['+', '%2B']];

export function UrlEncoderPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/url-encoder`;
    applyPageSeo({
      title: 'URL Encoder & Decoder Online | VerdiTools',
      description: 'Encode or decode URLs and query parameters online, with UTF-8 support. Free, no sign-up, runs in your browser.',
      path: '/url-encoder',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools URL Encoder Decoder', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'URL Encoder', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Developer Tools', href: '/categories#developer'}, {label: 'URL Encoder'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">URL Encoder and Decoder</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Make text safe for a web address, or turn an encoded link back into readable text.</p>
        <UrlEncoder />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="url-encoder-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Common URL encoded characters</h2>
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CODES.map(([char, code]) => (
              <div key={code} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-3 text-center font-mono">
                <dt className="font-bold text-[#052E16]">{char}</dt>
                <dd className="mt-1 text-sm">{code}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4">Related tools: <Link href="/base64-tool" className={LINK}>Base64 Encoder</Link> and <Link href="/html-formatter" className={LINK}>HTML Encoder</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}