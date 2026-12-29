import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {SerpPreview} from '../features/serp-preview/SerpPreview';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'What is a SERP preview?', answer: 'An estimate of how your page title, address and description may look in search results.'},
  {question: 'Is the preview exact?', answer: 'No. Widths are estimated and search engines change their layout. Treat it as a guide, especially for non-English text.'},
  {question: 'How long should a title be?', answer: 'Around 50–60 characters usually fits. There is no fixed limit; long titles are cut to the screen width.'},
  {question: 'Why does Google show a different description?', answer: 'Google often picks text from the page that matches the search better.'},
  {question: 'Does this tool change my search result?', answer: 'No. Add the tags to your website, then wait for the page to be crawled again.'},
  {question: 'Is my data uploaded?', answer: 'No. The preview is built inside your browser.'},
  {question: 'Is the SERP Preview free?', answer: 'Yes. It is free and needs no account.'},
];

export function SerpPreviewPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/serp-preview`;
    applyPageSeo({
      title: 'SERP Preview Tool: Google Snippet Preview | VerdiTools',
      description: 'Preview your title and meta description on mobile and desktop search results and check their length. Free, no sign-up.',
      path: '/serp-preview',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools SERP Preview', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'SERP Preview', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'SEO Tools', href: '/categories#seo'}, {label: 'SERP Preview'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">SERP Preview Tool</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">See how your title and description may appear in search before you publish.</p>
        <SerpPreview />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="serp-preview-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to improve your search snippet</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>Put the main topic near the start of the title.</li>
            <li>Make each page’s title and description different.</li>
            <li>Say what the visitor can do or learn on the page.</li>
            <li>Check the mobile view first, where space is tight.</li>
          </ul>
          <p className="mt-4">Google explains how it builds <a href="https://developers.google.com/search/docs/appearance/snippet" target="_blank" rel="noopener noreferrer" className={LINK}>snippets</a>. Create the full set of tags with the <Link href="/meta-tag-generator" className={LINK}>Meta Tag Generator</Link>, and check wording with the <Link href="/keyword-density" className={LINK}>Keyword Density Checker</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}