import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {ImageConverter} from '../features/image-converter/ImageConverter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I convert PNG to JPG?', answer: 'Choose your PNG files, select JPG, press Convert and download the results.'},
  {question: 'How do I convert WebP to JPG or PNG?', answer: 'Add the WebP file and pick JPG or PNG as the output format.'},
  {question: 'Does converting JPG to PNG improve quality?', answer: 'No. It cannot restore detail that was lost, and the file usually becomes larger.'},
  {question: 'What happens to transparency?', answer: 'PNG keeps it, and WebP normally does. JPG has none, so clear areas become white.'},
  {question: 'Can it convert HEIC photos?', answer: 'No. Export the photo as JPG from your phone first.'},
  {question: 'What happens to an animated GIF?', answer: 'Only one still frame is converted.'},
  {question: 'Are my images uploaded?', answer: 'No. Conversion happens inside your browser.'},
];

const FORMATS = [
  ['JPG', 'Photos. Small files, no transparency.'],
  ['PNG', 'Logos, screenshots and transparent images. Larger files.'],
  ['WebP', 'Web pages. Usually small and can be transparent.'],
];

export function ImageConverterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/image-converter`;
    applyPageSeo({
      title: 'Image Converter: PNG, JPG & WebP Online | VerdiTools',
      description: 'Convert PNG to JPG, JPG to PNG and WebP to JPG or PNG online. Images stay in your browser. Free, no sign-up.',
      path: '/image-converter',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Image Format Converter', url, applicationCategory: 'MultimediaApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Image Converter', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Image Tools', href: '/categories#image'}, {label: 'Image Converter'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Image Format Converter</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Change images to JPG, PNG or WebP, several at once.</p>
        <ImageConverter />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="image-converter-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>JPG, PNG or WebP?</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {FORMATS.map(([name, use]) => (
              <div key={name} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <dt className="font-bold text-[#052E16]">{name}</dt>
                <dd className="mt-1 text-sm">{use}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4">Need a smaller file or a new size? Use the <Link href="/image-compressor" className={LINK}>Image Compressor</Link> or <Link href="/image-resizer" className={LINK}>Image Resizer</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}