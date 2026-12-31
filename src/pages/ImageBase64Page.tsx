import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {ImageBase64} from '../features/image-base64/ImageBase64';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I convert an image to Base64?', answer: 'Open Image to Base64, choose a file and copy the format you need.'},
  {question: 'How do I convert Base64 to an image?', answer: 'Open Base64 to Image and paste the string. The preview and download button appear.'},
  {question: 'What is a data URL?', answer: 'Base64 with a prefix such as data:image/png;base64, that tells the browser what the file is.'},
  {question: 'Why is the Base64 text bigger than the image?', answer: 'Base64 adds about one third to the size.'},
  {question: 'Should I embed large images as Base64?', answer: 'Usually not. It suits small icons; large images are better as separate files that can be cached.'},
  {question: 'Is Base64 a form of encryption?', answer: 'No. Anyone can decode it.'},
  {question: 'Are my images uploaded?', answer: 'No. Both conversions happen inside your browser.'},
];

export function ImageBase64Page() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/image-base64`;
    applyPageSeo({
      title: 'Image to Base64 & Base64 to Image Online | VerdiTools',
      description: 'Convert an image to Base64 or decode Base64 back to an image. Get data URL, HTML and CSS code. Free and private.',
      path: '/image-base64',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Image Base64 Converter', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Image to Base64', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Image Tools', href: '/categories#image'}, {label: 'Image to Base64'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Image to Base64 and Base64 to Image</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Convert in both directions, right in your browser.</p>
        <ImageBase64 />
      </div>

      <div className="mx-auto max-w-[900px] px-4 sm:px-6"><AdPlaceholder slotId="image-base64-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>When is image Base64 useful?</h2>
          <p className="mt-4">For small icons inside HTML or CSS, single-file pages, test data and APIs that send pictures as text.</p>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-[#F0FDF4] p-4 text-sm">{'<img src="data:image/png;base64,iVBORw0KGgo..." alt="Logo" />'}</pre>
          <p className="mt-4">Make the image smaller first with the <Link href="/image-compressor" className={LINK}>Image Compressor</Link>. For plain text, use the <Link href="/base64-tool" className={LINK}>Base64 Encoder</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}