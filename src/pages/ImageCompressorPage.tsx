import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {ImageCompressor} from '../features/image-compressor/ImageCompressor';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Are my photos uploaded to a server when I compress them?',
    answer:
      'No. Every image is decoded, resized, and re-encoded 100% locally inside your browser using the HTML5 Canvas API. Your personal photos, ID documents, product shots, and client graphics never leave your device.',
  },
  {
    question: 'How do I compress a photo under a strict size limit like 100 KB or 200 KB?',
    answer:
      'Start by lowering Max width (for example, to 800px or 400px—resizing pixels cuts file weight far faster than crushing quality alone). Then move the Quality slider down to 70% or 60% and click Compress. Repeat in seconds until the KB readout sits comfortably under your form’s limit.',
  },
  {
    question: 'Should I save compressed images as WebP or JPG?',
    answer:
      'For websites, blogs, and landing pages, choose WebP—it typically delivers 25% to 35% smaller files than JPG at the same visual quality and supports transparency. Choose JPG when uploading to government portals, job application forms, older email clients, or print services that specifically require .jpg files.',
  },
  {
    question: 'What happens to a transparent PNG when I compress it?',
    answer:
      'JPG does not support transparency, so transparent areas are filled cleanly with a solid white background. If you want to keep transparency intact while shrinking the file, select WebP in the Save as dropdown.',
  },
  {
    question: 'Does compressing remove EXIF metadata and GPS location data?',
    answer:
      'Yes—whenever an image is re-encoded through the browser Canvas, embedded EXIF metadata (camera model, timestamps, and GPS coordinates) is stripped automatically while preserving correct upright orientation. Note that if your original file is already tiny and the tool displays "Already small, original kept", the untouched original file is returned as-is.',
  },
  {
    question: 'Why did the tool say "Already small, original kept"?',
    answer:
      'If you leave Max width on Keep original and compress an image that was already heavily optimized, re-encoding at a high quality setting can occasionally produce a slightly larger file. This tool checks the byte size automatically and hands back your original file instead of ever giving you a bigger one.',
  },
  {
    question: 'How many images can I compress at once, and what is the max file size?',
    answer:
      'You can drop or select up to 20 JPG, PNG, or WebP files at once, up to 30 MB per file. Each compressed image shows its before-and-after KB/MB size, exact percentage saved, final pixel dimensions, and a one-click Download button.',
  },
  {
    question: 'Will portrait photos taken on my phone come out rotated sideways?',
    answer:
      'No. The compressor reads each photo’s embedded EXIF orientation flag before drawing it onto the canvas, so vertical smartphone photos stay upright even after metadata is stripped.',
  },
  {
    question: 'Does this tool keep animation in animated WebP files?',
    answer:
      'No. Canvas re-encoding saves a single still frame. If you need to preserve animation, keep your original animated file.',
  },
  {
    question: 'Is the Image Compressor free to use?',
    answer:
      'Yes. It is completely free with no account, no watermarks, and no daily compression caps on desktop or mobile.',
  },
];

const SETTINGS_GUIDE = [
  [
    'Website hero & blog photos',
    'WebP · 75%–80% quality · 1280px or 1920px',
    'Target 50–150 KB for hero images and 20–80 KB for in-article visuals to keep LCP fast.',
  ],
  [
    'Online forms, visas & job portals',
    'JPG · 70%–80% quality · 400px or 800px',
    'Easily hits strict 50 KB, 100 KB, or 200 KB upload limits while keeping faces and text clear.',
  ],
  [
    'Social share (OG) banners',
    'JPG or WebP · 75%–80% quality · 1280px',
    'Keeps 1200 × 630 banners well under 300 KB so WhatsApp, Slack, and X unfurl them instantly.',
  ],
  [
    'Email attachments & WhatsApp',
    'JPG · 75% quality · 1280px',
    'Turns 4 MB phone photos into ~120 KB files that send in a second on mobile data.',
  ],
];

const FORMAT_COMPARE = [
  [
    'JPG (.jpg)',
    'Lossy',
    'No (transparent areas turn white)',
    'Universal — works on every form, device, and legacy app',
    'Photos, portal uploads, email attachments',
  ],
  [
    'WebP (.webp)',
    'Lossy (modern)',
    'Yes (preserves alpha transparency)',
    'Supported by all modern browsers (~97%+)',
    'Websites, Core Web Vitals, blogs, transparent graphics',
  ],
  [
    'Original PNG (.png)',
    'Lossless',
    'Yes',
    'Universal, but files are often 3×–8× heavier than WebP',
    'Source masters; convert to WebP or JPG before publishing',
  ],
];

const CWV_TIPS = [
  [
    'Resize before compressing',
    'Shipping a 3000px-wide camera photo into a 600px blog column wastes 95% of its pixels. Combining Max width (1280px or 800px) with WebP at 75% quality routinely cuts file size by 70%–90%.',
  ],
  [
    'Protect your LCP hero image',
    'On most pages, the largest above-the-fold photo controls Google’s Largest Contentful Paint (target ≤ 2.5s). Aim for 50–150 KB in WebP, add fetchpriority="high", and never put loading="lazy" on your hero image.',
  ],
  [
    'Set explicit width and height attributes',
    'Always include width and height on every <img> tag (you can read the exact pixel dimensions right under each compressed file above) to prevent Cumulative Layout Shift (CLS).',
  ],
  [
    'Lazy-load below-the-fold images',
    'Add loading="lazy" to images further down the page so browsers prioritize above-the-fold content first.',
  ],
];

const USES = [
  [
    'Speeding Up Websites & Core Web Vitals',
    'Convert heavy PNGs and camera JPEGs into lightweight WebP files in batch so mobile visitors load pages faster and PageSpeed Insights stops flagging oversized images.',
  ],
  [
    'Meeting Strict Online Form Limits',
    'Shrink passport photos, signatures, receipts, and scanned certificates under 100 KB or 200 KB for university, bank, and government portals without uploading sensitive docs.',
  ],
  [
    'Stripping GPS & Camera Metadata',
    'Re-encoding smartphone photos before posting online automatically removes embedded GPS coordinates and camera EXIF details while keeping portrait orientation intact.',
  ],
  [
    'Batch-Optimizing Product & Social Photos',
    'Drop up to 20 e-commerce photos or blog screenshots at once, cap width at 1280px, and download clean, uniform files in seconds.',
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

export function ImageCompressorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/image-compressor`;
    applyPageSeo({
      title: 'Free Online Image Compressor (JPG, PNG & WebP) | VerdiTools',
      description:
        'Compress and resize up to 20 JPG, PNG, and WebP images locally in your browser. Convert to WebP or JPG, hit KB limits for forms, strip EXIF GPS data, and speed up your site.',
      path: '/image-compressor',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Image Compressor',
          url,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based batch image compressor for JPG, PNG, and WebP files with quality slider, max-width downscaling, WebP conversion, and zero server uploads.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE_CONFIG.url}/categories#image`},
            {'@type': 'ListItem', position: 3, name: 'Image Compressor', item: url},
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
              {label: 'Image Compressor'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Free Online Image Compressor
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Shrink JPG, PNG, and WebP photos to smaller KB sizes for websites, email, and online forms—batch up to 20
            images at once, 100% locally in your browser.
          </p>
          <ImageCompressor />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="image-compressor-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Does This Image Compressor Do?</h2>
          <p className="mt-4">
            Modern phone cameras and design exports routinely save photos at 3 MB to 8 MB—far too heavy for fast web
            pages, email attachments, or online application forms that cap uploads at 100 KB or 200 KB.
          </p>
          <p className="mt-3">
            This <strong>Image Compressor</strong> shrinks up to <strong>20 JPG, PNG, or WebP files</strong> (up to 30
            MB each) right inside your browser. You control three levers that actually cut file weight—output format (
            <strong>JPG</strong> or <strong>WebP</strong>), <strong>Quality (20%–95%)</strong>, and optional{' '}
            <strong>Max width</strong>—while a built-in safeguard guarantees the tool never returns a file larger than
            your original.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Compress Images in 3 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Drop or select your images</strong> (JPG, PNG, or WebP—up to 20 files at once). Nothing is
              uploaded to any server.
            </li>
            <li>
              <strong>Pick your settings:</strong> choose <strong>WebP</strong> for websites or <strong>JPG</strong> for
              universal compatibility, set your <strong>Quality</strong> (75% is a clean default), and optionally cap{' '}
              <strong>Max width</strong> to downscale oversized photos.
            </li>
            <li>
              <strong>Click Compress</strong>, inspect the before-and-after KB size and percentage saved on each file,
              and click <strong>Download</strong>.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Recommended Compression Settings by Goal</h2>
          <p className="mt-4">
            Not sure which combination of format, quality, and width to pick? Start with these proven presets:
          </p>
          <Table head={['Use case', 'Suggested settings', 'Target & tip']} rows={SETTINGS_GUIDE} />
          <h3 className={H3}>Quick trick for hitting exact KB limits (like 100 KB or 50 KB)</h3>
          <p className="mt-1.5">
            Always lower <strong>Max width</strong> before dropping quality below 60%. Cutting a 4000px photo down to
            800px removes 96% of excess pixels while keeping text, signatures, and faces sharp.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>JPG vs. WebP vs. PNG — Which Format Should You Pick?</h2>
          <Table head={['Format', 'Compression', 'Transparency', 'Compatibility', 'Best for']} rows={FORMAT_COMPARE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Image Optimization &amp; Core Web Vitals (LCP &amp; CLS)</h2>
          <p className="mt-4">
            Images are the single heaviest asset on most web pages—and on most landing pages, the hero image is the{' '}
            <strong>Largest Contentful Paint (LCP)</strong> element that Google uses to grade page speed. Combining
            proper sizing, WebP conversion, and 75%–80% compression is often the fastest way to move a slow mobile page
            into the green (&le; 2.5s LCP):
          </p>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            {CWV_TIPS.map(([title, detail]) => (
              <li key={title}>
                <strong>{title}:</strong> {detail}
              </li>
            ))}
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Everyday Uses for Local Image Compression</h2>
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
          <h2 className={H2}>Pair With Other Image &amp; SEO Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Need exact pixel dimensions or a specific aspect ratio?</strong> Crop to 1:1, 16:9, or custom
              width × height first in the{' '}
              <Link href="/image-resizer" className={LINK}>
                Image Resizer &amp; Cropper
              </Link>
              .
            </li>
            <li>
              <strong>Optimizing a 1200 × 630 social share banner?</strong> Add your compressed image URL to the{' '}
              <Link href="/og-twitter-generator" className={LINK}>
                Open Graph &amp; Twitter Card Generator
              </Link>
              .
            </li>
            <li>
              <strong>Checking the rest of your page’s SEO setup?</strong> Audit your meta tags in the{' '}
              <Link href="/meta-tag-generator" className={LINK}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Private — Your Photos Never Leave Your Device</h2>
          <p className="mt-4">
            Unlike cloud compressors that upload your files to remote servers, VerdiTools compresses every image locally
            inside your browser tab. That makes it safe for personal portraits, ID scans, unreleased product photos, and
            client assets. Looking for more browser utilities? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need exact pixel dimensions or a crop?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Resize to custom pixels or crop to 1:1, 16:9, 4:3, and social ratios locally in the Image Resizer.
            </p>
          </div>
          <Link
            href="/image-resizer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4ADE80] px-6 font-bold text-[#052E16] hover:bg-[#86EFAC]"
          >
            Open Image Resizer <ArrowRight size={17} aria-hidden="true" />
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