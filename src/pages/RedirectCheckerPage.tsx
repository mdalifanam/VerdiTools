import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {RedirectChecker} from '../features/redirect-checker/RedirectChecker';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I check a redirect?', answer: 'Enter the address and press Check redirects. Each step is listed with its status code and destination.'},
  {question: 'What is the difference between 301 and 302?', answer: '301 means the page moved permanently. 302 means the move is temporary.'},
  {question: 'What is a redirect chain?', answer: 'One redirect leading to another. Point the first address straight to the final one.'},
  {question: 'Does it follow JavaScript or meta refresh redirects?', answer: 'No. It follows HTTP redirects only.'},
  {question: 'Why can a result differ from my browser?', answer: 'Some sites respond differently by country, device, login or cookies, and some block automated requests.'},
  {question: 'Is the URL sent to a server?', answer: 'Yes. In Check a URL, our server receives the address and requests it. Do not enter private links. Pasted headers stay in your browser.'},
  {question: 'Is the Redirect Checker free?', answer: 'Yes. It is free and needs no account.'},
];

const CODES = [['301', 'Moved permanently'], ['302', 'Found (temporary)'], ['307', 'Temporary, keeps the request method'], ['308', 'Permanent, keeps the request method']];

export function RedirectCheckerPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/redirect-checker`;
    applyPageSeo({
      title: 'Redirect Checker: Test 301 & 302 Redirects | VerdiTools',
      description: 'Check where a URL redirects, see every step and status code, and find chains and loops. Free, no sign-up.',
      path: '/redirect-checker',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Redirect Checker', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Redirect Checker', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'SEO Tools', href: '/categories#seo'}, {label: 'Redirect Checker'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Redirect Checker</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Follow a URL step by step and see where it really ends up.</p>
        <RedirectChecker />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="redirect-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Redirect status codes</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {CODES.map(([code, meaning]) => (
              <div key={code} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <dt className="font-mono text-lg font-bold text-[#052E16]">{code}</dt>
                <dd className="mt-1 text-sm">{meaning}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4">Google explains <a href="https://developers.google.com/search/docs/crawling-indexing/301-redirects" target="_blank" rel="noopener noreferrer" className={LINK}>redirects and search</a>. Related tools: <Link href="/sitemap-generator" className={LINK}>Sitemap Generator</Link> and <Link href="/robots-txt-generator" className={LINK}>Robots.txt Generator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}