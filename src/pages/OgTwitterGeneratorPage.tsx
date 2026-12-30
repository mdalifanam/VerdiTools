import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {OgTwitterGenerator} from '../features/og-twitter-generator/OgTwitterGenerator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const H3 = 'mt-5 font-display text-lg font-semibold text-[#052E16]';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10 sm:p-7';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2 hover:text-[#052E16]';

const FAQS: FAQItem[] = [
  {
    question: 'Does this Open Graph & Twitter Card Generator upload or save my data?',
    answer:
      'No. All meta tags are generated 100% locally inside your browser using JavaScript. To render the live card preview, your browser simply loads the image directly from the public Image URL you type in—nothing is uploaded to or stored on a VerdiTools server.',
  },
  {
    question: 'What is the best single Open Graph image size that works on every platform?',
    answer:
      'Use 1200 × 630 pixels (1.91:1 aspect ratio). That single image renders crisply across Facebook, LinkedIn, X (Twitter) large cards, Slack, Discord, WhatsApp, and iMessage. Keep headlines and logos inside the center 1080 × 600 pixel safe zone so narrow mobile feeds never trim your edges.',
  },
  {
    question: 'Which image formats and file sizes should I use for og:image?',
    answer:
      'Use JPG, PNG, or WebP—never SVG, which social crawlers ignore. Aim for under 300 KB (and definitely under 1 MB) so chat apps like WhatsApp and Slack unfurl the card without timing out. Hard platform limits are 8 MB on Facebook and 5 MB on X and LinkedIn. Use JPG for photos and optimized PNG for crisp text or flat graphics.',
  },
  {
    question: 'Why does the old preview image still appear after I updated my tags?',
    answer:
      'Social platforms cache link previews aggressively for hours or days. After deploying your updated tags, force a fresh scrape using the Meta Sharing Debugger (for Facebook) and LinkedIn Post Inspector. If a stubborn cache still shows the old graphic—especially on X or WhatsApp—rename the image file (for example, og-v2.png) or add a version parameter like ?v=2.',
  },
  {
    question: 'Why do Open Graph tags use property="" while Twitter tags use name=""?',
    answer:
      'The Open Graph Protocol is based on RDFa, which uses property="og:title", whereas X (Twitter) Cards follow standard HTML meta syntax using name="twitter:title". This generator outputs the exact attribute each crawler expects automatically.',
  },
  {
    question: 'Should I use summary_large_image or summary for twitter:card?',
    answer:
      'Choose summary_large_image (Large image) for blog posts, landing pages, tools, and product pages where you have a clean 1200 × 630 banner—it commands far more space in the feed. Choose summary (Small image) when you only have a square logo or thumbnail, or when you prefer a compact side-by-side layout.',
  },
  {
    question: 'Do I still need twitter:title and twitter:image if I already have og:title and og:image?',
    answer:
      'X can fall back to og:title, og:description, and og:image when Twitter-specific tags are missing, as long as twitter:card is set. However, emitting both og:* and twitter:* tags explicitly guarantees consistent previews and lets you tailor wording or image alt text cleanly without relying on fallback behavior.',
  },
  {
    question: 'Why is my share image not showing up when I paste my link?',
    answer:
      'Check five common causes: (1) using a relative path like /og.png instead of a full https:// URL, (2) hosting the image behind a login, firewall, or robots.txt block, (3) using an unsupported format like SVG, (4) an image smaller than 200 × 200 px or heavier than 5–8 MB, or (5) injecting meta tags only via client-side JavaScript that social scrapers do not execute.',
  },
  {
    question: 'Why should I fill in Image description (og:image:alt and twitter:image:alt)?',
    answer:
      'Image alt text makes your shared link card accessible to screen-reader users on Facebook, LinkedIn, and X—and acts as fallback context if a slow connection prevents the image from loading.',
  },
  {
    question: 'Is the Open Graph & Twitter Card Generator free to use?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no usage limits on desktop or mobile.',
  },
];

const PLATFORM_SPECS = [
  ['Universal default (recommended)', '1200 × 630 px', '1.91:1', 'Under 300 KB (max 1 MB)', 'One asset that renders cleanly across almost every platform'],
  ['Facebook / Meta', '1200 × 630 px', '1.91:1', 'Max 8 MB (min 600 × 315 for large card)', 'Drops to small thumbnail below 600 × 315; rejects under 200 × 200'],
  ['X (Twitter) Large Card', '1200 × 675 px (1200 × 630 works)', '16:9 / 1.91:1', 'Max 5 MB (min 300 × 157)', 'Set twitter:card to summary_large_image'],
  ['X (Twitter) Small Card', '1:1 square (e.g. 400 × 400 px)', '1:1', 'Max 5 MB (min 144 × 144)', 'Set twitter:card to summary for compact side thumbnail'],
  ['LinkedIn', '1200 × 627 px (1200 × 630 works)', '1.91:1', 'Max 5 MB (min 200 px wide)', 'Caches aggressively—refresh via LinkedIn Post Inspector'],
  ['WhatsApp, Slack & Discord', '1200 × 630 px', '1.91:1', 'Keep under 300 KB for WhatsApp', 'Reads standard og:title, og:description, and og:image'],
];

const TAGS_REFERENCE = [
  ['og:type', 'Open Graph', 'website, article, or product — tells platforms what kind of object the URL represents.'],
  ['og:site_name', 'Open Graph', 'Your brand or publication name shown above or beside the card headline (e.g. on Discord).'],
  ['og:title / twitter:title', 'Both', 'Card headline. Keep it under 60–65 characters so neither desktop nor mobile feeds truncate it.'],
  ['og:description / twitter:description', 'Both', 'Short 1–2 sentence summary (roughly 110–155 characters) explaining why the link is worth clicking.'],
  ['og:url', 'Open Graph', 'Canonical https:// URL of the page so shares and engagement metrics consolidate on one address.'],
  ['og:image / twitter:image', 'Both', 'Full public https:// URL to your 1200 × 630 JPG, PNG, or WebP share banner.'],
  ['og:image:alt / twitter:image:alt', 'Both', 'Plain-text description of the share image for screen readers and accessibility.'],
  ['twitter:card', 'Twitter / X', 'summary_large_image (wide hero banner) or summary (compact square thumbnail).'],
  ['twitter:site', 'Twitter / X', 'Your brand’s @handle attributed to the card (leading @ is added automatically).'],
];

const TROUBLESHOOTING = [
  [
    'Card shows no image at all',
    'Relative path (/og.png), HTTP instead of HTTPS, SVG file, or image blocked by firewall / auth.',
    'Use a public https:// JPG, PNG, or WebP URL and verify it opens in an incognito tab with HTTP 200.',
  ],
  [
    'Old image or old title keeps showing',
    'Social platforms cache scraped metadata for hours or days.',
    'Re-scrape in Meta Sharing Debugger or LinkedIn Post Inspector, or rename the image file (og-v2.png).',
  ],
  [
    'Text or logo gets clipped on mobile',
    'Content placed too close to the outer edges of the 1200 × 630 canvas.',
    'Keep headlines, faces, and logos centered inside a 1080 × 600 px safe zone.',
  ],
  [
    'Tags work in browser DevTools but not when shared',
    'Single-page app injects og:* tags with client-side JS; social bots only read initial HTML.',
    'Server-render or prerender your Open Graph and Twitter meta tags in the initial HTML response.',
  ],
];

const USES = [
  [
    'Blog Posts & Viral Guides',
    'Give every article its own custom headline, description, and 1200 × 630 banner so shares on X, Facebook, and LinkedIn stand out instead of showing a bare URL.',
  ],
  [
    'Product Launches & Landing Pages',
    'Test how your value proposition and hero graphic look together before sharing launch links in Slack communities, Discord servers, and newsletters.',
  ],
  [
    'Portfolio & Agency Links',
    'Make sure client proposals, case studies, and personal portfolio links unfurl cleanly in WhatsApp, iMessage, and LinkedIn DMs.',
  ],
  [
    'Fixing Broken or Missing Share Cards',
    'Generate a clean, standards-compliant set of og:* and twitter:* tags in seconds and drop them straight into your HTML <head>.',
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

export function OgTwitterGeneratorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/og-twitter-generator`;
    applyPageSeo({
      title: 'Open Graph & Twitter Card Generator (Live Preview) | VerdiTools',
      description:
        'Generate Open Graph (Facebook, LinkedIn, Slack, WhatsApp) and X/Twitter Card meta tags with a live 1200×630 share preview. Free, instant, and 100% private in your browser.',
      path: '/og-twitter-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Open Graph & Twitter Card Generator',
          url,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based Open Graph and Twitter/X Card meta tag generator with live 1200×630 social card preview, alt text support, and one-click HTML copy.',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE_CONFIG.url}/categories#seo`},
            {'@type': 'ListItem', position: 3, name: 'Open Graph & Twitter Card Generator', item: url},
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
              {label: 'SEO Tools', href: '/categories#seo'},
              {label: 'Open Graph & Twitter Card Generator'},
            ]}
          />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Open Graph and Twitter Card Generator
          </h1>
          <p className="mb-7 mt-3 max-w-2xl text-base leading-relaxed text-[#374151]">
            Design and preview how your link appears when shared on Facebook, LinkedIn, X (Twitter), Slack, Discord, and
            WhatsApp—then copy the exact HTML meta tags in one click.
          </p>
          <OgTwitterGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="og-below-tool" />
      </div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-12 text-base leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>What Are Open Graph &amp; Twitter Card Tags?</h2>
          <p className="mt-4">
            When someone pastes your URL into Facebook, LinkedIn, X (Twitter), WhatsApp, Slack, Discord, or iMessage,
            that app’s crawler reads special meta tags in your page’s <code>&lt;head&gt;</code> to build a rich link
            preview card. Without them, platforms guess—often pulling a random sidebar icon, awkward text, or showing a
            plain blue link that gets far fewer clicks.
          </p>
          <p className="mt-3">
            <strong>Open Graph</strong> (<code>property=&quot;og:*&quot;</code>) is the universal standard read by almost
            every social and messaging app, while <strong>Twitter / X Cards</strong> (<code>name=&quot;twitter:*&quot;</code>)
            control whether X shows a wide hero banner (<code>summary_large_image</code>) or a compact square thumbnail (
            <code>summary</code>) along with your <code>@handle</code>. This tool builds both sets together and renders
            a live preview card as you type.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>How to Generate, Add &amp; Test Your Social Tags in 4 Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Fill in your Title, Description, Page URL, and public https:// Image URL</strong> (or click{' '}
              <strong>Try sample</strong> to preview a complete card).
            </li>
            <li>
              <strong>Add optional polish:</strong> write a concise <strong>Image description</strong> for screen
              readers, enter your <strong>Site name</strong> and <strong>X handle</strong>, and choose your{' '}
              <strong>Page type</strong> and <strong>X card</strong> style.
            </li>
            <li>
              <strong>Click Copy tags</strong> and paste the generated block inside your page’s{' '}
              <code>&lt;head&gt;...&lt;/head&gt;</code> (making sure not to duplicate existing <code>og:*</code> tags).
            </li>
            <li>
              <strong>Verify your live URL</strong> after publishing with the{' '}
              <a
                href="https://developers.facebook.com/tools/debug/"
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
              >
                Meta Sharing Debugger
              </a>{' '}
              and{' '}
              <a
                href="https://www.linkedin.com/post-inspector/"
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
              >
                LinkedIn Post Inspector
              </a>{' '}
              to confirm crawlers can fetch your tags and image cleanly.
            </li>
          </ol>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Open Graph &amp; X Card Image Sizes by Platform</h2>
          <p className="mt-4">
            You do not need a separate share graphic for every network. Designing one crisp{' '}
            <strong>1200 × 630 px</strong> image with key text inside the center <strong>1080 × 600 px</strong> safe
            zone covers every major platform cleanly:
          </p>
          <Table head={['Platform', 'Recommended size', 'Ratio', 'File limit / floor', 'Notes']} rows={PLATFORM_SPECS} />
          <p className="mt-4 text-sm text-[#374151]">
            Need to resize or shrink a heavy hero banner down under 300 KB so WhatsApp and Slack unfurl it instantly?
            Run it through our{' '}
            <Link href="/image-resizer" className={LINK}>
              Image Resizer &amp; Cropper
            </Link>{' '}
            and{' '}
            <Link href="/image-compressor" className={LINK}>
              Image Compressor
            </Link>{' '}
            right in your browser.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Every Generated Meta Tag Explained</h2>
          <Table head={['Meta tag', 'Protocol', 'What it controls']} rows={TAGS_REFERENCE} />
        </section>

        <section className={CARD}>
          <h2 className={H2}>Troubleshooting Broken or Stale Link Previews</h2>
          <p className="mt-4">
            If your shared link looks wrong even after pasting the tags, one of these four issues is almost always the
            cause:
          </p>
          <Table head={['Problem', 'Common cause', 'How to fix it']} rows={TROUBLESHOOTING} />
          <h3 className={H3}>One extra tip for first-time shares</h3>
          <p className="mt-1.5">
            If you want Facebook to render your 1200 × 630 card immediately on the very first share (without waiting for
            a second scrape), you can also add <code>&lt;meta property=&quot;og:image:width&quot; content=&quot;1200&quot; /&gt;</code>{' '}
            and <code>&lt;meta property=&quot;og:image:height&quot; content=&quot;630&quot; /&gt;</code> right beneath{' '}
            <code>og:image</code>.
          </p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>When to Use Open Graph &amp; Twitter Cards</h2>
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
          <h2 className={H2}>Pair With Other SEO &amp; Image Tools</h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5">
            <li>
              <strong>Generate full page &lt;head&gt; tags or audit existing HTML:</strong> Use the{' '}
              <Link href="/meta-tag-generator" className={LINK}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </li>
            <li>
              <strong>Preview how your link looks on Google Search too:</strong> Check desktop and mobile pixel widths
              in the{' '}
              <Link href="/serp-preview" className={LINK}>
                Google SERP Snippet Preview
              </Link>
              .
            </li>
            <li>
              <strong>Resize &amp; compress your 1200 × 630 share image:</strong> Crop to exact dimensions in the{' '}
              <Link href="/image-resizer" className={LINK}>
                Image Resizer &amp; Cropper
              </Link>{' '}
              and trim file weight under 300 KB in the{' '}
              <Link href="/image-compressor" className={LINK}>
                Image Compressor
              </Link>
              .
            </li>
            <li>
              <strong>Add structured data alongside social tags:</strong> Build JSON-LD in the{' '}
              <Link href="/schema-generator" className={LINK}>
                Schema Markup Generator
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>100% Local &amp; Private — Built in Your Browser</h2>
          <p className="mt-4">
            Your titles, descriptions, URLs, and generated HTML tags stay strictly on your own device with zero server
            uploads. Looking for more SEO and web tools? Browse{' '}
            <Link href="/all-tools" className={LINK}>
              all free tools on VerdiTools
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-[#052E16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">Need to shrink your OG image under 300 KB?</h2>
            <p className="mt-1 text-sm text-[#DCFCE7]">
              Compress PNG, JPG, and WebP banners locally in your browser so social cards load instantly.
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