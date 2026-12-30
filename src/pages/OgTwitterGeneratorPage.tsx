import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {OgTwitterGenerator} from '../features/og-twitter-generator/OgTwitterGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'What are Open Graph tags?', answer: 'Meta tags that tell social apps which title, description and image to show when a link is shared.'},
  {question: 'What image size should I use?', answer: '1200 × 630 pixels is a widely used size. Keep important text away from the edges.'},
  {question: 'Why is the old image still showing?', answer: 'Platforms save previews. Use Facebook’s Sharing Debugger to request a fresh copy, or give the new image a new file name.'},
  {question: 'Is the preview exact?', answer: 'No. Each app crops and styles cards differently.'},
  {question: 'Can the image be a local file?', answer: 'No. It needs a public https address.'},
  {question: 'Is my data uploaded?', answer: 'The tags are created in your browser. To show the preview, your browser loads the image from the address you enter.'},
  {question: 'Is the tool free?', answer: 'Yes. It is free and needs no account.'},
];

export function OgTwitterGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/og-twitter-generator`;
    applyPageSeo({
      title: 'Open Graph & Twitter Card Generator | VerdiTools',
      description: 'Create Open Graph and Twitter card meta tags and preview how your link may look when shared. Free, no sign-up.',
      path: '/og-twitter-generator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Open Graph Generator', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'OG and Twitter Generator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'SEO Tools', href: '/categories#seo'}, {label: 'OG and Twitter Generator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Open Graph and Twitter Card Generator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Control how your link looks when someone shares it.</p>
        <OgTwitterGenerator />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="og-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to add social sharing tags</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Fill in your title, description, page address and image.</li>
            <li>Copy the tags into the head of your page.</li>
            <li>Publish, then check with the <a href="https://developers.facebook.com/tools/debug/" target="_blank" rel="noopener noreferrer" className={LINK}>Sharing Debugger</a>.</li>
          </ol>
          <p className="mt-4">Related tools: <Link href="/meta-tag-generator" className={LINK}>Meta Tag Generator</Link>, <Link href="/serp-preview" className={LINK}>SERP Preview</Link> and <Link href="/schema-generator" className={LINK}>Schema Generator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}