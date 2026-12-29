import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {KeywordDensity} from '../features/keyword-density/KeywordDensity';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'What is keyword density?', answer: 'The share of all words in a text taken up by a word or phrase. Ten uses of a one-word term in 1,000 words is 1%.'},
  {question: 'What is the ideal keyword density?', answer: 'There is no official target from search engines. Write for readers, and use the number only to spot unnatural repetition.'},
  {question: 'How is a two or three word phrase counted?', answer: 'Times used, multiplied by the words in the phrase, divided by total words.'},
  {question: 'Does it work with Bangla text?', answer: 'Words and phrases are counted. The common-word filter only covers English.'},
  {question: 'Can it check a web page by URL?', answer: 'No. Copy the text of your article and paste it in.'},
  {question: 'Is my text uploaded?', answer: 'No. It is analysed inside your browser.'},
  {question: 'Is the tool free?', answer: 'Yes. It is free and needs no account.'},
];

export function KeywordDensityPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/keyword-density`;
    applyPageSeo({
      title: 'Keyword Density Checker Online Free | VerdiTools',
      description: 'Check keyword density for one, two and three word phrases in your article. Free, no sign-up, runs in your browser.',
      path: '/keyword-density',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Keyword Density Checker', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Keyword Density Checker', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'SEO Tools', href: '/categories#seo'}, {label: 'Keyword Density Checker'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Keyword Density Checker</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">See which words and phrases you repeat, and how often, before you publish.</p>
        <KeywordDensity />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="keyword-density-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to check keyword density</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Paste your article and, if you like, a target keyword.</li>
            <li>Switch between 1, 2 and 3 word phrases.</li>
            <li>Rewrite sentences where a term sounds forced, then check again.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Avoid keyword stuffing</h2>
          <p className="mt-4">Repeating a phrase unnaturally makes text hard to read, and Google lists it as spam in its <a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener noreferrer" className={LINK}>spam policies</a>. Use related words and answer the reader’s question fully instead.</p>
          <p className="mt-3">Related tools: <Link href="/word-counter" className={LINK}>Word Counter</Link>, <Link href="/serp-preview" className={LINK}>SERP Preview</Link> and <Link href="/meta-tag-generator" className={LINK}>Meta Tag Generator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}