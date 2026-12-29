import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Base64Tool} from '../features/base64-tool/Base64Tool';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I encode text to Base64?', answer: 'Choose Encode and type your text. The Base64 result appears immediately.'},
  {question: 'How do I decode Base64?', answer: 'Choose Decode and paste the string. Spaces and line breaks are ignored.'},
  {question: 'Is Base64 encryption?', answer: 'No. Anyone can decode it, so do not use it to protect passwords or private data.'},
  {question: 'What is URL-safe Base64?', answer: 'It uses - and _ in place of + and /, and this tool drops the = padding, so the value fits more easily in a web address.'},
  {question: 'Why does my decoded result look like random symbols?', answer: 'The data is probably not text, for example an image or a compressed file. This tool is made for text.'},
  {question: 'Is my data uploaded?', answer: 'No. Encoding and decoding happen inside your browser.'},
  {question: 'Is the tool free?', answer: 'Yes. It is free and needs no account.'},
];

export function Base64ToolPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/base64-tool`;
    applyPageSeo({
      title: 'Base64 Encode & Decode Online | VerdiTools',
      description: 'Encode text to Base64 or decode Base64 to text, with UTF-8 and URL-safe support. Free, no sign-up, runs in your browser.',
      path: '/base64-tool',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Base64 Encoder Decoder', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Base64 Encoder Decoder', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Developer Tools', href: '/categories#developer'}, {label: 'Base64'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Base64 Encoder and Decoder</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Turn text into Base64 and back again, including Bangla, emoji and other Unicode text.</p>
        <Base64Tool />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="base64-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What is Base64?</h2>
          <p className="mt-4">Base64 writes data using 64 ordinary characters, so it can travel through systems that expect text. The result is usually about one third larger than the original.</p>
          <div className="mt-4 rounded-xl bg-[#F0FDF4] p-4 font-mono text-sm"><p>Text: Hello</p><p>Base64: SGVsbG8=</p></div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Where is it used?</h2>
          <p className="mt-4">Email attachments, data URLs, values inside JSON or configuration files, and the parts of a JSON Web Token.</p>
          <p className="mt-3">Related tools: <Link href="/jwt-decoder" className={LINK}>JWT Decoder</Link> and <Link href="/url-encoder" className={LINK}>URL Encoder</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}