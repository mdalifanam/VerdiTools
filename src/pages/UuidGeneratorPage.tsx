import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {UuidGenerator} from '../features/uuid-generator/UuidGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'What is a UUID?', answer: 'A 128-bit identifier, usually written as 36 characters with hyphens. It is also called a GUID.'},
  {question: 'What is UUID version 4?', answer: 'A UUID made mostly of random bits: 122 of them.'},
  {question: 'Can two UUIDs be the same?', answer: 'It is possible in theory but extremely unlikely with good random generation.'},
  {question: 'Can I use a UUID as a password or secret?', answer: 'It is better not to. Use a purpose-built password or token generator for secrets.'},
  {question: 'Should I store it with hyphens?', answer: 'Either works. Follow what your database or system expects.'},
  {question: 'Are the generated UUIDs saved?', answer: 'No. They are made in your browser and are gone when you leave the page.'},
  {question: 'Is the UUID Generator free?', answer: 'Yes. It is free and needs no account.'},
];

export function UuidGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/uuid-generator`;
    applyPageSeo({
      title: 'UUID Generator Online (Version 4) | VerdiTools',
      description: 'Generate random UUID v4 identifiers, one or in bulk, then copy or download them. Free, no sign-up, runs in your browser.',
      path: '/uuid-generator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools UUID Generator', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'UUID Generator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Developer Tools', href: '/categories#developer'}, {label: 'UUID Generator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">UUID Generator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Create random version 4 UUIDs, one at a time or in bulk.</p>
        <UuidGenerator />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="uuid-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Where are UUIDs used?</h2>
          <p className="mt-4">Database record IDs, file names, request tracking and test data, especially where separate systems must create IDs without asking each other.</p>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-[#F0FDF4] p-4 text-sm">{'const id = crypto.randomUUID();'}</pre>
          <p className="mt-4">The format is defined in <a href="https://www.rfc-editor.org/rfc/rfc9562" target="_blank" rel="noopener noreferrer" className={LINK}>RFC 9562</a>. Related tools: <Link href="/json-formatter" className={LINK}>JSON Formatter</Link> and <Link href="/base64-tool" className={LINK}>Base64 Encoder</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}