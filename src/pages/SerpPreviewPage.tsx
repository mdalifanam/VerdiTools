import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { SerpPreview } from '../features/serp-preview/SerpPreview';
import { applyPageSeo } from '../lib/seo';
import { SITE_CONFIG } from '../lib/site';

const H2_CLASS =
  'font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]';
const LINK_CLASS =
  'font-medium text-[#14532D] underline decoration-[#14532D]/30 underline-offset-2 hover:decoration-[#14532D]';
const TABLE_WRAP_CLASS = 'mt-5 overflow-x-auto rounded-xl border border-[#E5E7EB]';
const TABLE_CLASS = 'w-full border-collapse text-left text-[15px]';
const THEAD_CLASS = 'bg-[#F9FAFB] text-[#14532D]';
const TH_CLASS = 'px-4 py-3 font-medium';
const TBODY_CLASS = 'divide-y divide-[#E5E7EB]';

const SERP_FAQS: FAQItem[] = [
  {
    question: 'Why does Google measure title and description limits in pixels instead of characters?',
    answer:
      'Letters have different widths—a capital "W" takes much more horizontal space than a lowercase "i". Checking pixel width (~580px for desktop titles and ~920px for desktop descriptions) gives a far better prediction of truncation than character count alone.',
  },
  {
    question: 'Why does the publish date reduce my available description space?',
    answer:
      'When Google displays a date prefix like "Dec 25, 2026 — " at the start of a snippet, that date takes up pixel width inside the description block, leaving slightly less room for your summary.',
  },
  {
    question: 'What does the Bold Keyword field do?',
    answer:
      'Google bolds words in your meta description that match what a user searched for. Typing your target keyword lets you preview how your snippet will stand out visually.',
  },
  {
    question: 'Will Google always use the exact title and description I write?',
    answer:
      'Not always. Google may rewrite titles or pull a different sentence from your page if it thinks that matches a specific search query better, but well-written, concise tags are used most of the time.',
  },
  {
    question: 'Is the SERP Snippet Preview tool free?',
    answer:
      'Yes. It runs 100% locally in your browser with no account, no sign-up, and no limits.',
  },
];

const SERP_LIMITS: Array<{ element: string; desktop: string; mobile: string }> = [
  { element: 'SEO Title', desktop: '~580px (50–60 chars)', mobile: '~540px (50–55 chars)' },
  { element: 'Meta Description', desktop: '~920px (140–160 chars)', mobile: '~680px (110–130 chars)' },
  { element: 'URL Breadcrumb', desktop: 'Domain + clean path', mobile: 'Truncated if very deep' },
];

export function SerpPreviewPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Google SERP Snippet Preview Tool (Desktop & Mobile) | VerdiTools',
      description:
        'Preview how your title, URL, and meta description look in Google desktop and mobile search results with live pixel-width checks. Free and private.',
      path: '/serp-preview',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools SERP Snippet Preview',
          url: `${SITE_CONFIG.url}/serp-preview`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based Google SERP snippet simulator with desktop and mobile views, pixel-width indicators, and bold keyword preview.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_CONFIG.url}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'SEO Tools',
              item: `${SITE_CONFIG.url}/categories#seo`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'SERP Snippet Preview',
              item: `${SITE_CONFIG.url}/serp-preview`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: SERP_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    });
  }, []);

  return (
    <main className="bg-white">
      <section className="mx-auto max-w-[1040px] px-4 pb-10 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'SEO Tools', href: '/categories#seo' },
            { label: 'SERP Snippet Preview' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            SERP Snippet Preview
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Preview how your page title, URL, and meta description appear on Google
            desktop and mobile search results before you publish.
          </p>
        </div>

        <div className="mt-8">
          <SerpPreview />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder
          slotId="serp-preview-mid"
          format="horizontal"
          className="my-8"
        />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Why Preview Your Search Snippet?</h2>
            <p className="mt-3">
              Ranking on page one is only half the job—people still have to choose
              your link over the results above and below it. Previewing your snippet
              helps you catch cut-off titles, tighten vague descriptions, and see how
              your target keyword stands out on both desktop and mobile screens.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Recommended Google SERP Limits</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Element</th>
                    <th className={TH_CLASS}>Desktop</th>
                    <th className={TH_CLASS}>Mobile</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {SERP_LIMITS.map((row) => (
                    <tr key={row.element}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">
                        {row.element}
                      </td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.desktop}</td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.mobile}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your Drafts Stay Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Your page titles, URLs, and
              keywords are never uploaded or stored on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Need full Open Graph and Twitter meta tags too?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Generate complete head tags or audit an existing page in the{' '}
              <Link href="/meta-tag-generator" className={LINK_CLASS}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </p>
            <div className="mt-4">
              <Link
                href="/meta-tag-generator"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open Meta Tag Generator</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Why Google May Show a Different Snippet</h2>
            <p className="mt-4 leading-[1.75]">
              A preview is an estimate. Google cuts titles by available width rather than a fixed character
              count, and it may pick other text from your page to match a search. Put the important words
              first.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={SERP_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}