import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {ImageResizer} from '../features/image-resizer/ImageResizer';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'How do I resize an image to exact pixel dimensions?',
    answer:
      'Drop or select a JPG, PNG, or WebP file (up to 30 MB), pick one of the preset buttons or type a Width or Height in pixels, click Resize and crop, and download the finished image. Nothing is uploaded to a server.',
  },
  {
    question: 'Will my photo get stretched or distorted when I change width or height?',
    answer:
      'No. Typing a new width automatically recalculates the height to match your active crop aspect ratio (and vice versa), so faces, logos, and text stay proportional instead of stretching.',
  },
  {
    question: 'How do I crop only a specific part of a photo?',
    answer:
      'Choose a shape preset (or click Full image), drag the green-bordered crop box across your photo to frame the subject, and use the Crop size slider (10%–100%) to tighten or widen the box before clicking Resize and crop.',
  },
  {
    question: 'Can I prepare a 300×300 applicant photo and a 300×80 signature here?',
    answer:
      'Yes. Both Photo 300×300 and Signature 300×80 presets are built right into the toolbar. Always check the current notice on your exam, university, or job portal for exact pixel and KB limits before submitting.',
  },
  {
    question: 'Can I enlarge a small image to 1920×1080?',
    answer:
      'Technically yes—up to 8000×8000 pixels—but upscaling cannot invent real detail that was never captured. Enlarging a small thumbnail will look soft or pixelated, so start from the highest-resolution source image you have.',
  },
  {
    question: 'Which output format should I choose: JPG, PNG, or WebP?',
    answer:
      'Choose JPG for online application forms, resumes, and universal compatibility (transparent areas fill with white). Choose WebP for modern websites and fast blog/social graphics. Choose PNG only when you need lossless crispness for diagrams or logos with transparency.',
  },
  {
    question: 'Are my photos uploaded or stored anywhere?',
    answer:
      'No. Cropping, scaling, and encoding all run 100% locally inside your browser via HTML5 Canvas. Your portraits, signatures, and client files never leave your device.',
  },
  {
    question: 'How do I reduce the file size further if my resized image is still too heavy in KB?',
    answer:
      'Download the resized image (or pick JPG/WebP) and run it through our Image Compressor, where you can fine-tune the quality slider down to hit strict 50 KB, 100 KB, or 200 KB form limits.',
  },
  {
    question: 'Why did my cropped photo lose its transparent background when saved as JPG?',
    answer:
      'The JPEG format does not support alpha transparency, so transparent regions are filled with solid white. Select WebP or PNG in the Save as dropdown to keep transparency.',
  },
  {
    question: 'Is the Image Resizer & Cropper free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no watermarks on desktop or mobile.',
  },
];

const PRESET_TABLE = [
  ['Square 1080', '1080 × 1080 px', '1:1', 'Instagram posts, brand avatars, portfolio tiles, product squares'],
  ['Photo 300×300', '300 × 300 px', '1:1', 'Online application forms, ID thumbnails, profile cards'],
  ['Signature 300×80', '300 × 80 px', '3.75:1', 'Scanned handwritten signatures on portals and forms'],
  ['HD 1920×1080', '1920 × 1080 px', '16:9', 'Full-HD banners, desktop headers, YouTube/video frames'],
  ['Story 1080×1920', '1080 × 1920 px', '9:16', 'Instagram/Facebook Stories, Reels, Shorts, mobile posters'],
];

const CHECKLIST = [
  ['Lighting & background', 'Use a plain, evenly lit background with no harsh shadows across the face or ink.'],
  ['Framing', 'Center eyes and head comfortably inside the crop box; keep signatures bold and legible.'],
  ['Format & KB cap', 'Save as JPG for most portals, then verify KB size in the Image Compressor if a strict cap applies.'],
  ['File naming', 'Use clear, safe filenames without spaces or special characters before uploading.'],
];

const USES = [
  [
    'Exam, Job & Admission Portals',
    'Snap a 300×300 applicant photo and 300×80 signature in seconds without installing desktop editors or uploading IDs to strangers.',
  ],
  [
    'Social Media & Content Creators',
    'Frame 1080×1080 squares, 1080×1920 vertical stories, and 1920×1080 widescreen headers cleanly with one drag-and-drop crop box.',
  ],
  [
    'E-Commerce & Catalog Consistency',
    'Standardize product photos to uniform dimensions so grid cards align neatly with zero layout jump.',
  ],
  [
    'Prepping OG Share Images',
    'Crop artwork to the right proportions before setting up Open Graph tags and compressing final assets for the web.',
  ],
];

function Table({head, rows}: {head: string[]; rows: string[][]}) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border-2 border-[#A7D3B6]">
      <table className="w-full min-w-[560px] text-left text-[15px]">
        <thead className="bg-[#052E16] text-white">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#DCFCE7]">
          {rows.map((row) => (
            <tr key={row[0]} className="even:bg-[#F0FDF4]">
              {row.map((cell, i) => (
                <td key={i} className={`px-4 py-3 ${i === 0 ? 'font-bold text-[#052E16]' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ImageResizerPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/image-resizer`;
    applyPageSeo({
      title: 'Image Resizer & Cropper: Resize & Crop Photos Online | VerdiTools',
      description:
        'Crop and resize JPG, PNG, and WebP images to exact pixels locally in your browser—including 300×300 photos, 300×80 signatures, 1080×1080, and 1920×1080.',
      path: '/image-resizer',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Image Resizer and Cropper',
          url,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based image resizer and cropper supporting aspect-locked dimensions, presets, drag-to-crop framing, and JPG, PNG, and WebP export.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE_CONFIG.url}/categories#image`},
            {'@type': 'ListItem', position: 3, name: 'Image Resizer & Cropper', item: url},
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {'@type': 'Answer', text: f.answer},
          })),
        },
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <section className="border-b-2 border-[#A7D3B6]">
        <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <Breadcrumb
            items={[
              {label: 'Home', href: '/'},
              {label: 'Image Tools', href: '/categories#image'},
              {label: 'Image Resizer & Cropper'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Image Resizer and Cropper
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Crop the exact region you need, lock proportions automatically, and export JPG, PNG, or WebP at your target
            pixel dimensions—100% locally in your browser.
          </p>
          <ImageResizer />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="image-resizer-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to Crop and Resize an Image</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Select or drop a JPG, PNG, or WebP file</strong> (up to 30 MB) into the upload box above.
            </li>
            <li>
              <strong>Pick a preset or keep Full image</strong>, drag the green crop box to frame your subject, and
              adjust <strong>Crop size</strong> if you want a tighter or wider cut.
            </li>
            <li>
              <strong>Fine-tune Width or Height (px)</strong>—the other side updates automatically to keep the
              proportions natural—then pick <strong>JPG</strong>, <strong>PNG</strong>, or <strong>WebP</strong>.
            </li>
            <li>
              <strong>Click Resize and crop</strong>, inspect the output dimensions and KB size, and click{' '}
              <strong>Download</strong>.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Built-In Dimension Presets</h2>
          <Table head={['Preset', 'Dimensions', 'Aspect ratio', 'Typical use']} rows={PRESET_TABLE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Photos &amp; Signatures for Online Applications</h2>
          <p className="mt-4">
            Application portals frequently enforce strict pixel boxes such as <strong>300×300</strong> for applicant
            portraits and <strong>300×80</strong> for signatures, often paired with KB file caps.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {CHECKLIST.map(([title, body]) => (
              <div key={title} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{title}</h3>
                <p className="mt-1 text-sm text-[#374151]">{body}</p>
              </div>
            ))}
          </div>
          <h3 className={H3}>Downscaling vs. upscaling</h3>
          <p className="mt-1.5">
            Shrinking a high-resolution image keeps edges crisp. Stretching a tiny image beyond its natural pixels
            softens detail, so always re-export from the sharpest original you have.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Where Creators &amp; Applicants Use This Tool</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {USES.map(([title, body]) => (
              <div key={title} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <h3 className="font-bold text-[#052E16]">{title}</h3>
                <p className="mt-1 text-sm text-[#374151]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Pair With Other Image &amp; Publishing Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Need smaller KB weights for forms or LCP speed?</strong> Batch-compress results in the{' '}
              <Link href="/image-compressor" className={LINK}>
                Image Compressor
              </Link>
              .
            </li>
            <li>
              <strong>Publishing a link on social media?</strong> Pair your image URL with{' '}
              <Link href="/og-twitter-generator" className={LINK}>
                Open Graph &amp; Twitter Card tags
              </Link>
              .
            </li>
            <li>
              <strong>Auditing page metadata?</strong> Check titles, canonicals, and robots tags in the{' '}
              <Link href="/meta-tag-generator" className={LINK}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Still over a strict KB upload limit?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Compress your cropped image to WebP or JPG in the Image Compressor without uploading.
            </p>
          </div>
          <Link
            href="/image-compressor"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open Image Compressor <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>

        <section id="faq" className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}