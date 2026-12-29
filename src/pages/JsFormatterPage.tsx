import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {JsFormatter} from '../features/js-formatter/JsFormatter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I beautify JavaScript online?', answer: 'Paste your code and choose 2 or 4 spaces. The indented version appears immediately.'},
  {question: 'What does minifying JavaScript do?', answer: 'It removes comments and unneeded spaces. It does not rename variables, and line breaks are kept where they help code run safely.'},
  {question: 'Does it find errors in my code?', answer: 'Minify reads the code first and tells you if it cannot be parsed. Formatting is not an error check.'},
  {question: 'Can I format TypeScript or JSX?', answer: 'It is made for plain JavaScript. TypeScript and JSX may not be formatted correctly.'},
  {question: 'Does it run my code?', answer: 'No. The code is only read and rearranged.'},
  {question: 'Is my code uploaded?', answer: 'No. It is processed inside your browser.'},
  {question: 'Is the tool free?', answer: 'Yes. It is free and needs no account.'},
];

export function JsFormatterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/js-formatter`;
    applyPageSeo({
      title: 'JavaScript Formatter & Minifier Online | VerdiTools',
      description: 'Beautify or minify JavaScript online and compare file size. Free, no sign-up, runs in your browser.',
      path: '/js-formatter',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools JavaScript Formatter', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'JavaScript Formatter', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Developer Tools', href: '/categories#developer'}, {label: 'JavaScript Formatter'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">JavaScript Formatter and Minifier</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Beautify compressed code so you can read it, or minify it before publishing.</p>
        <JsFormatter />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="js-formatter-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to format or minify JavaScript</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Paste your code into the first box.</li>
            <li>Choose 2 spaces, 4 spaces or Minify.</li>
            <li>Test the result, then copy it or download script.js.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Beautify vs minify</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
              <h3 className="font-bold text-[#052E16]">Beautify</h3>
              <p className="mt-1 text-sm">For reading, debugging and reviewing code that arrived squeezed onto a few lines.</p>
            </div>
            <div className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
              <h3 className="font-bold text-[#052E16]">Minify</h3>
              <p className="mt-1 text-sm">For a smaller published file. Keep your original source and test the minified copy.</p>
            </div>
          </div>
          <p className="mt-4">Working on a web page? Use the <Link href="/html-formatter" className={LINK}>HTML Formatter</Link>, the <Link href="/css-formatter" className={LINK}>CSS Formatter</Link> and the <Link href="/json-formatter" className={LINK}>JSON Formatter</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}