import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {CssFormatter} from '../features/css-formatter/CssFormatter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I format CSS online?', answer: 'Paste your CSS and choose 2 or 4 spaces. The indented version appears immediately.'},
  {question: 'What does minifying CSS do?', answer: 'It removes comments, line breaks and unneeded spaces so the file is smaller.'},
  {question: 'Does it check my CSS for errors?', answer: 'No. It changes layout only. Check for missing braces or wrong property names yourself.'},
  {question: 'Should I keep the original file?', answer: 'Yes. Edit the readable version and publish the minified copy.'},
  {question: 'Does it work with SCSS or Less?', answer: 'It is made for plain CSS. Preprocessor syntax, especially // comments, may not be handled correctly.'},
  {question: 'Is my code uploaded?', answer: 'No. It is processed inside your browser.'},
  {question: 'Is the tool free?', answer: 'Yes. It is free and needs no account.'},
];

export function CssFormatterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/css-formatter`;
    applyPageSeo({
      title: 'CSS Formatter & Minifier Online | VerdiTools',
      description: 'Beautify or minify CSS online and see how much smaller your stylesheet gets. Free, no sign-up, runs in your browser.',
      path: '/css-formatter',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools CSS Formatter', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'CSS Formatter', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Developer Tools', href: '/categories#developer'}, {label: 'CSS Formatter'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">CSS Formatter and Minifier</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Make a stylesheet readable again, or shrink it before you publish.</p>
        <CssFormatter />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="css-formatter-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to format or minify CSS</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Paste your stylesheet into the first box.</li>
            <li>Choose 2 spaces, 4 spaces or Minify.</li>
            <li>Copy the result or download it as style.css.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Example: before and after minifying</h2>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-[#F0FDF4] p-4 text-sm">{'.card {\n  padding: 16px;\n  color: #052e16;\n}'}</pre>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-[#DCFCE7] p-4 text-sm">{'.card{padding:16px;color:#052e16}'}</pre>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Why minify CSS?</h2>
          <p className="mt-4">A smaller stylesheet means less data to download. The gain depends on your file and on server compression, so measure your page before and after.</p>
          <p className="mt-3">Also try the <Link href="/html-formatter" className={LINK}>HTML Formatter</Link> and the <Link href="/js-formatter" className={LINK}>JavaScript Formatter</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}