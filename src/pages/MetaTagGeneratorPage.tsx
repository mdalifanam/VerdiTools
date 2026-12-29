import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {MetaTagGenerator} from '../features/meta-tag-generator/MetaTagGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'What are meta tags?', answer: 'Lines in the head of a page that describe it to search engines, browsers and social apps.'},
  {question: 'How do I add the tags to my site?', answer: 'Paste them inside the head element of the page. If your site already has a title, charset or viewport tag, do not add a second one.'},
  {question: 'Will Google always show my title and description?', answer: 'No. Google may rewrite either one to suit the search.'},
  {question: 'Do meta tags improve ranking by themselves?', answer: 'Not on their own. A clear title helps people and search engines understand the page, and a good description can earn more clicks.'},
  {question: 'What size should the share image be?', answer: '1200 × 630 pixels is a widely used size. Use a full https address.'},
  {question: 'Is the score a Google score?', answer: 'No. It is a simple checklist made by this tool.'},
  {question: 'Is my data uploaded?', answer: 'No. Tags are created and checked inside your browser.'},
];

export function MetaTagGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/meta-tag-generator`;
    applyPageSeo({
      title: 'Meta Tag Generator: Title, Description & OG | VerdiTools',
      description: 'Create title, meta description, canonical, Open Graph and Twitter tags, or check the tags in your HTML. Free, no sign-up.',
      path: '/meta-tag-generator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Meta Tag Generator', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Meta Tag Generator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'SEO Tools', href: '/categories#seo'}, {label: 'Meta Tag Generator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Meta Tag Generator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Write your search and social tags, or check the ones your page already has.</p>
        <MetaTagGenerator />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="meta-tag-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Writing a good title and description</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>Give every page its own title that says what the page is about.</li>
            <li>Put the most important words first.</li>
            <li>Describe what the visitor will get, in plain language.</li>
            <li>Do not repeat keywords or promise what the page does not offer.</li>
          </ul>
          <p className="mt-4">See Google’s <a href="https://developers.google.com/search/docs/appearance/title-link" target="_blank" rel="noopener noreferrer" className={LINK}>title guidance</a>. Then preview the result in the <Link href="/serp-preview" className={LINK}>SERP Preview</Link> and build a <Link href="/sitemap-generator" className={LINK}>sitemap</Link> or <Link href="/robots-txt-generator" className={LINK}>robots.txt</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}