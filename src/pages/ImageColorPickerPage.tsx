import {useEffect} from 'react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {ImageColorPicker} from '../features/image-color-picker/ImageColorPicker';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I get a colour code from an image?', answer: 'Upload the image and click or tap the spot you want. The HEX, RGB and HSL codes appear, ready to copy.'},
  {question: 'Can I pick a colour from a screenshot?', answer: 'Yes. Take a screenshot, then paste it with Ctrl+V (Cmd+V on Mac) or choose the saved file.'},
  {question: 'What is a HEX colour code?', answer: 'A six-character code such as #14532D that gives the red, green and blue parts of a colour.'},
  {question: 'Why is the colour slightly different from the original design?', answer: 'Image compression and colour profiles can change pixel values a little. Use the original brand file when exact colour matters.'},
  {question: 'How are the main colours chosen?', answer: 'Similar pixels are grouped and the most common groups are shown. Treat them as a guide.'},
  {question: 'Is my image uploaded?', answer: 'No. It is read inside your browser.'},
  {question: 'Is the Image Color Picker free?', answer: 'Yes. It is free and needs no account.'},
];

export function ImageColorPickerPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/image-color-picker`;
    applyPageSeo({
      title: 'Image Color Picker: Get HEX Code from Image | VerdiTools',
      description: 'Pick a colour from any image or screenshot and copy its HEX, RGB or HSL code. Also see the main colours. Free.',
      path: '/image-color-picker',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Image Color Picker', url, applicationCategory: 'DesignApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Image Color Picker', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Image Tools', href: '/categories#image'}, {label: 'Image Color Picker'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Image Color Picker</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Get the HEX code of any colour in a photo, logo or screenshot.</p>
        <ImageColorPicker />
      </div>

      <div className="mx-auto max-w-[900px] px-4 sm:px-6"><AdPlaceholder slotId="color-picker-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to find a colour code from a picture</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Choose, drop or paste your image.</li>
            <li>Click the exact spot whose colour you need.</li>
            <li>Tap the HEX, RGB or HSL code to copy it.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>HEX, RGB and HSL</h2>
          <p className="mt-4"><strong>HEX</strong> is common in websites and design tools. <strong>RGB</strong> gives red, green and blue from 0 to 255. <strong>HSL</strong> describes hue, saturation and lightness, which makes lighter or darker shades easy.</p>
          <p className="mt-3">Use your colour in the <Link href="/favicon-generator" className={LINK}>Favicon Generator</Link>, or prepare the picture with the <Link href="/image-resizer" className={LINK}>Image Resizer</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}