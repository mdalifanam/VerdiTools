import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {FaviconGenerator} from '../features/favicon-generator/FaviconGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'What is a favicon?', answer: 'The small icon shown in a browser tab, bookmarks and some search results.'},
  {question: 'What is in the ZIP?', answer: 'favicon.ico (16, 32 and 48px), PNG icons at 16, 32, 180, 192 and 512px, and a site.webmanifest file.'},
  {question: 'Where do I put the files?', answer: 'Unzip them into the root folder of your website and paste the code into the head of your pages.'},
  {question: 'Why do I still see the old icon?', answer: 'Browsers save favicons. Try a private window or clear the cache.'},
  {question: 'What image works best?', answer: 'A simple square logo with strong contrast. Fine detail disappears at 16px.'},
  {question: 'Is my image uploaded?', answer: 'No. The icons are made inside your browser.'},
  {question: 'Is the Favicon Generator free?', answer: 'Yes. It is free and needs no account.'},
];

export function FaviconGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/favicon-generator`;
    applyPageSeo({
      title: 'Favicon Generator: ICO & PNG Icons Free | VerdiTools',
      description: 'Make a favicon from text, emoji or an image. Download favicon.ico, PNG icons and the HTML code in one ZIP. Free.',
      path: '/favicon-generator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Favicon Generator', url, applicationCategory: 'DesignApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Favicon Generator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Image Tools', href: '/categories#image'}, {label: 'Favicon Generator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Favicon Generator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Turn a letter, emoji or logo into a complete set of website icons.</p>
        <FaviconGenerator />
      </div>

      <div className="mx-auto max-w-[900px] px-4 sm:px-6"><AdPlaceholder slotId="favicon-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to add a favicon to your website</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Create your icon and download the ZIP.</li>
            <li>Unzip it and upload the files to your site’s root folder.</li>
            <li>Paste the code inside the head element and reload your site.</li>
          </ol>
          <p className="mt-4">Google has its own <a href="https://developers.google.com/search/docs/appearance/favicon-in-search" target="_blank" rel="noopener noreferrer" className={LINK}>favicon rules for search results</a>. Prepare your logo with the <Link href="/image-resizer" className={LINK}>Image Resizer</Link>, then set page tags with the <Link href="/meta-tag-generator" className={LINK}>Meta Tag Generator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}