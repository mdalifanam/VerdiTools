import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {SitemapGenerator} from '../features/sitemap-generator/SitemapGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'What is an XML sitemap?', answer: 'A file listing the pages of your site so search engines can discover them.'},
  {question: 'Where do I put sitemap.xml?', answer: 'Upload it to the root of your site, such as https://example.com/sitemap.xml.'},
  {question: 'Does a sitemap guarantee indexing?', answer: 'No. It helps discovery. Search engines decide what to index.'},
  {question: 'How many URLs can one sitemap hold?', answer: 'Up to 50,000 URLs and 50 MB uncompressed. Larger sites split them and use a sitemap index.'},
  {question: 'Do I need priority and change frequency?', answer: 'Google ignores both. You can leave them out.'},
  {question: 'Does this crawl my website?', answer: 'No. You paste the list of pages yourself.'},
  {question: 'Is my data uploaded?', answer: 'No. The file is built inside your browser.'},
];

export function SitemapGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/sitemap-generator`;
    applyPageSeo({
      title: 'XML Sitemap Generator Online Free | VerdiTools',
      description: 'Turn a list of pages into a valid sitemap.xml and download it. Free, no sign-up, runs in your browser.',
      path: '/sitemap-generator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Sitemap Generator', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Sitemap Generator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'SEO Tools', href: '/categories#seo'}, {label: 'Sitemap Generator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">XML Sitemap Generator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Paste your page addresses and download a ready sitemap.xml.</p>
        <SitemapGenerator />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="sitemap-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to create and submit a sitemap</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Enter your website address and paste one page per line.</li>
            <li>Download sitemap.xml and upload it to your site’s root.</li>
            <li>Open Google Search Console, choose Sitemaps and submit its address.</li>
          </ol>
          <p className="mt-4">See Google’s <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" target="_blank" rel="noopener noreferrer" className={LINK}>sitemap guide</a>. Add the sitemap address to your file with the <Link href="/robots-txt-generator" className={LINK}>Robots.txt Generator</Link>, and write page tags with the <Link href="/meta-tag-generator" className={LINK}>Meta Tag Generator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}