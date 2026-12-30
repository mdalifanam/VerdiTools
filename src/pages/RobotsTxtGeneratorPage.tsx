import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {RobotsTxtGenerator} from '../features/robots-txt-generator/RobotsTxtGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'What is robots.txt?', answer: 'A text file that tells crawlers which parts of a site they may request.'},
  {question: 'Where should the file go?', answer: 'At the root of the host, such as https://example.com/robots.txt. A subdomain needs its own file.'},
  {question: 'Does robots.txt hide a page from Google?', answer: 'No. A blocked address can still be listed. To keep a page out of results, use noindex and let it be crawled, or protect it with a password.'},
  {question: 'Is it a security feature?', answer: 'No. The file is public and badly behaved bots can ignore it.'},
  {question: 'Does Google follow Crawl-delay?', answer: 'No. Some other crawlers may.'},
  {question: 'Does blocking AI crawlers stop all AI use?', answer: 'No. It only asks the listed bots not to crawl.'},
  {question: 'Is my data uploaded?', answer: 'No. The file is created inside your browser.'},
];

export function RobotsTxtGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/robots-txt-generator`;
    applyPageSeo({
      title: 'Robots.txt Generator Online Free | VerdiTools',
      description: 'Create a robots.txt file with blocked paths, sitemap address and ready presets. Free, no sign-up, runs in your browser.',
      path: '/robots-txt-generator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Robots.txt Generator', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Robots.txt Generator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'SEO Tools', href: '/categories#seo'}, {label: 'Robots.txt Generator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Robots.txt Generator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Choose what crawlers may visit, then download your file.</p>
        <RobotsTxtGenerator />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="robots-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Example robots.txt</h2>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-[#F0FDF4] p-4 text-sm">{'User-agent: *\nDisallow: /admin/\n\nSitemap: https://example.com/sitemap.xml'}</pre>
          <p className="mt-4">Read Google’s <a href="https://developers.google.com/search/docs/crawling-indexing/robots/intro" target="_blank" rel="noopener noreferrer" className={LINK}>robots.txt introduction</a>. Create the sitemap itself with the <Link href="/sitemap-generator" className={LINK}>Sitemap Generator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}