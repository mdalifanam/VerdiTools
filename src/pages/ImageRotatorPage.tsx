import {useEffect} from 'react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {ImageRotator} from '../features/image-rotator/ImageRotator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I rotate a photo?', answer: 'Choose the image, press Rotate left or Rotate right, then Download image.'},
  {question: 'What is the difference between mirror and flip?', answer: 'Mirror swaps left and right. Flip upside down swaps top and bottom.'},
  {question: 'How do I fix a mirrored selfie?', answer: 'Open the selfie and press Mirror once.'},
  {question: 'Can I rotate by any angle?', answer: 'Yes, with the Custom angle slider. The corners it creates are white in JPG and normally transparent in PNG or WebP.'},
  {question: 'Will quality change?', answer: 'Saving as JPG or WebP re-encodes the picture, so there can be a small loss. Custom angles also resample pixels.'},
  {question: 'Are my photos uploaded?', answer: 'No. Editing happens inside your browser.'},
  {question: 'Is the tool free?', answer: 'Yes. It is free and needs no account.'},
];

export function ImageRotatorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/image-rotator`;
    applyPageSeo({
      title: 'Rotate & Flip Image Online: Mirror Photo | VerdiTools',
      description: 'Rotate a photo left or right, mirror it or flip it upside down, then download. Free, no sign-up, nothing uploaded.',
      path: '/image-rotator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Image Rotator and Flipper', url, applicationCategory: 'MultimediaApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Image Rotator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Image Tools', href: '/categories#image'}, {label: 'Image Rotator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Rotate and Flip Images</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Straighten a sideways photo or mirror a selfie in a few taps.</p>
        <ImageRotator />
      </div>

      <div className="mx-auto max-w-[900px] px-4 sm:px-6"><AdPlaceholder slotId="image-rotator-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to rotate or mirror a picture</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Choose your image or drop it into the box.</li>
            <li>Press a rotate, mirror or flip button and check the preview.</li>
            <li>Pick the format and download.</li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>When is it useful?</h2>
          <p className="mt-4">Photos of documents taken sideways, selfies with backwards text, scanned pages that are upside down and pictures that lean slightly.</p>
          <p className="mt-3">Next, crop it with the <Link href="/image-resizer" className={LINK}>Image Resizer</Link> or make it smaller with the <Link href="/image-compressor" className={LINK}>Image Compressor</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}