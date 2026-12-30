import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {SeoSlugGenerator} from '../features/seo-slug-generator/SeoSlugGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'What is a URL slug?', answer: 'The readable last part of a web address, such as /how-to-bake-bread.'},
  {question: 'Should I use hyphens or underscores?', answer: 'Hyphens. Google recommends them to separate words in URLs.'},
  {question: 'Should I remove small words?', answer: 'Only if the slug still makes sense. Words such as “to” or “for” sometimes carry the meaning.'},
  {question: 'Can I make Bangla slugs?', answer: 'Yes. Letters from Bangla and other scripts are kept. Such addresses may look percent-encoded when copied from a browser.'},
  {question: 'Should I change the slug of a published page?', answer: 'Avoid it. If you must, add a 301 redirect from the old address.'},
  {question: 'Can I create many slugs at once?', answer: 'Yes. Put one title on each line.'},
  {question: 'Is my text uploaded?', answer: 'No. Slugs are created inside your browser.'},
];

export function SeoSlugGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/seo-slug-generator`;
    applyPageSeo({
      title: 'SEO Slug Generator: URL Slug Maker Online | VerdiTools',
      description: 'Turn page titles into clean URL slugs, one or many at a time. Supports Bangla and other scripts. Free, no sign-up.',
      path: '/seo-slug-generator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools SEO Slug Generator', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'SEO Slug Generator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'SEO Tools', href: '/categories#seo'}, {label: 'SEO Slug Generator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">SEO Slug Generator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Turn titles into short, readable web addresses.</p>
        <SeoSlugGenerator />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="slug-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What makes a good slug?</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>It describes the page in a few words.</li>
            <li>It uses hyphens between words.</li>
            <li>It avoids dates that will soon look old.</li>
          </ul>
          <div className="mt-4 rounded-xl bg-[#F0FDF4] p-4 font-mono text-sm"><p>Title: 10 Easy Bread Recipes for Beginners</p><p>Slug: 10-easy-bread-recipes-beginners</p></div>
          <p className="mt-4">See Google’s <a href="https://developers.google.com/search/docs/crawling-indexing/url-structure" target="_blank" rel="noopener noreferrer" className={LINK}>URL structure guidance</a>. Related tools: <Link href="/meta-tag-generator" className={LINK}>Meta Tag Generator</Link> and <Link href="/redirect-checker" className={LINK}>Redirect Checker</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}