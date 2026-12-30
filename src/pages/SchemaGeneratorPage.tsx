import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {SchemaGenerator} from '../features/schema-generator/SchemaGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'What is schema markup?', answer: 'Structured data that describes a page’s content in a form search engines can read.'},
  {question: 'Where do I put the code?', answer: 'Paste the whole script block into the HTML of the page it describes.'},
  {question: 'Does it guarantee rich results?', answer: 'No. Google decides what to show, and some types, including FAQ, are shown very rarely.'},
  {question: 'Can I describe things not on the page?', answer: 'No. Structured data should match what visitors can actually see.'},
  {question: 'How do I test my code?', answer: 'Use Google’s Rich Results Test or the Schema Markup Validator.'},
  {question: 'Is my data uploaded?', answer: 'No. The code is created inside your browser.'},
  {question: 'Is the tool free?', answer: 'Yes. It is free and needs no account.'},
];

export function SchemaGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/schema-generator`;
    applyPageSeo({
      title: 'Schema Markup Generator (JSON-LD) Free | VerdiTools',
      description: 'Create JSON-LD for Article, FAQ, Organization, Local Business and Product pages. Free, no sign-up, runs in your browser.',
      path: '/schema-generator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Schema Generator', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Schema Generator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'SEO Tools', href: '/categories#seo'}, {label: 'Schema Generator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Schema Markup Generator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Fill in a form and get ready JSON-LD code for your page.</p>
        <SchemaGenerator />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="schema-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to add schema to your page</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Choose the type that matches your page.</li>
            <li>Fill in only true details and copy the code.</li>
            <li>Paste it into the page and test it.</li>
          </ol>
          <p className="mt-4">Test with the <a href="https://search.google.com/test/rich-results" target="_blank" rel="noopener noreferrer" className={LINK}>Rich Results Test</a>. Also set your tags with the <Link href="/meta-tag-generator" className={LINK}>Meta Tag Generator</Link> and check the look with the <Link href="/serp-preview" className={LINK}>SERP Preview</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}