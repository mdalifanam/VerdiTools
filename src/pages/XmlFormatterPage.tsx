import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {XmlFormatter} from '../features/xml-formatter/XmlFormatter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I format XML online?', answer: 'Paste your XML and choose 2 or 4 spaces. If it is well-formed, the indented result appears immediately.'},
  {question: 'What does well-formed mean?', answer: 'Tags are properly closed and nested, there is one root element and special characters are escaped.'},
  {question: 'Does it validate against an XSD or DTD?', answer: 'No. It checks syntax only, not your own schema rules.'},
  {question: 'What happens to comments and CDATA?', answer: 'Formatting keeps both. Minify removes comments and keeps CDATA content unchanged.'},
  {question: 'Can formatting change whitespace?', answer: 'Spacing between tags is changed. If your data depends on it, keep the original file.'},
  {question: 'Is my XML uploaded?', answer: 'No. It is processed inside your browser.'},
  {question: 'Is the tool free?', answer: 'Yes. It is free and needs no account.'},
];

const ERRORS = [
  ['Unclosed tag', '<name>Rahim', '<name>Rahim</name>'],
  ['Wrong nesting', '<a><b></a></b>', '<a><b></b></a>'],
  ['Bare ampersand', '<t>A & B</t>', '<t>A &amp; B</t>'],
  ['Unquoted attribute', '<item id=1/>', '<item id="1"/>'],
];

export function XmlFormatterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/xml-formatter`;
    applyPageSeo({
      title: 'XML Formatter & Validator Online | VerdiTools',
      description: 'Format, minify and check XML syntax online. Free, no sign-up, runs in your browser.',
      path: '/xml-formatter',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools XML Formatter', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'XML Formatter', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Developer Tools', href: '/categories#developer'}, {label: 'XML Formatter'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">XML Formatter and Validator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Indent, shrink and check the syntax of your XML.</p>
        <XmlFormatter />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="xml-formatter-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Common XML errors and fixes</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {ERRORS.map(([name, wrong, right]) => (
              <div key={name} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{name}</h3>
                <p className="mt-2 break-words font-mono text-sm text-[#991B1B]">Wrong: {wrong}</p>
                <p className="mt-1 break-words font-mono text-sm text-[#14532D]">Right: {right}</p>
              </div>
            ))}
          </div>
          <p className="mt-4">Related tools: <Link href="/json-formatter" className={LINK}>JSON Formatter</Link>, <Link href="/html-formatter" className={LINK}>HTML Formatter</Link> and <Link href="/sitemap-generator" className={LINK}>Sitemap Generator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}