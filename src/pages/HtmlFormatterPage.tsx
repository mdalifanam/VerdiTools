import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {HtmlFormatter} from '../features/html-formatter/HtmlFormatter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I format HTML online?', answer: 'Paste your code and choose 2 or 4 spaces. The indented result appears immediately.'},
  {question: 'Does it fix broken HTML?', answer: 'No. It only changes layout. It is not a validator, so missing or wrong tags stay as they are.'},
  {question: 'What does encoding HTML mean?', answer: 'Characters such as < > and & are turned into entities so a browser shows them as text instead of reading them as code.'},
  {question: 'Can minifying change how a page looks?', answer: 'Spacing is collapsed to single spaces and comments are removed. Content of pre, textarea, script and style is kept as written. Test the page after minifying.'},
  {question: 'Is encoding enough to stop script injection?', answer: 'Not by itself. Safe output depends on where the value is placed. Use your framework’s escaping on the server or in the app.'},
  {question: 'Is my code uploaded?', answer: 'No. It is processed inside your browser.'},
  {question: 'Is the tool free?', answer: 'Yes. It is free and needs no account.'},
];

const ENTITIES = [['<', '&lt;'], ['>', '&gt;'], ['&', '&amp;'], ['"', '&quot;'], ["'", '&#39;']];

export function HtmlFormatterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/html-formatter`;
    applyPageSeo({
      title: 'HTML Formatter, Minifier & Encoder Online | VerdiTools',
      description: 'Beautify or minify HTML and encode or decode HTML entities online. Free, no sign-up, runs in your browser.',
      path: '/html-formatter',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools HTML Formatter', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'HTML Formatter', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Developer Tools', href: '/categories#developer'}, {label: 'HTML Formatter'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">HTML Formatter, Minifier and Encoder</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Clean up messy markup, shrink it, or convert special characters to entities and back.</p>
        <HtmlFormatter />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="html-formatter-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to use the HTML Formatter</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Paste your HTML or text into the first box.</li>
            <li>Choose Format, Minify, Encode or Decode.</li>
            <li>Check the result, then copy or download it.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Common HTML entities</h2>
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {ENTITIES.map(([char, entity]) => (
              <div key={entity} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-3 text-center font-mono">
                <dt className="text-xl font-bold text-[#052E16]">{char}</dt>
                <dd className="mt-1 text-sm">{entity}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Format or minify?</h2>
          <p className="mt-4">Format code while you read, debug or review it. Minify the copy you publish to remove extra spaces and comments, and keep your readable original.</p>
          <p className="mt-3">You may also need the <Link href="/css-formatter" className={LINK}>CSS Formatter</Link>, the <Link href="/js-formatter" className={LINK}>JavaScript Formatter</Link> or the <Link href="/meta-tag-generator" className={LINK}>Meta Tag Generator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}