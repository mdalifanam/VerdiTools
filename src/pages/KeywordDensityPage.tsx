import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { KeywordDensity } from '../features/keyword-density/KeywordDensity';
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

const KEYWORD_DENSITY_FAQS: FAQItem[] = [
  {
    question: 'How is keyword density calculated?',
    answer:
      'For a single word, keyword density is (occurrences ÷ total words) × 100. For multi-word phrases, it accounts for the number of words in the phrase: (occurrences × phrase length ÷ total words) × 100.',
  },
  {
    question: 'What is a healthy keyword density for SEO?',
    answer:
      'There is no magic number, but most natural articles sit around 0.5% to 2.5% for a primary keyword. Above 3% can start to sound repetitive or trigger keyword-stuffing concerns.',
  },
  {
    question: 'What does Exclude stop words do?',
    answer:
      'Stop words are very common filler words like "the", "and", "is", and "of". Excluding them lets meaningful topic keywords rise to the top of your report.',
  },
  {
    question: 'Does this tool upload or save my article?',
    answer:
      'No. All text analysis happens locally in your browser using JavaScript. Your unpublished drafts never leave your device.',
  },
  {
    question: 'Is the Keyword Density Checker free?',
    answer:
      'Yes. It is completely free with no account, no word-count paywalls, and no limits.',
  },
];

const DENSITY_RANGES: Array<{ range: string; meaning: string }> = [
  { range: 'Under 0.5%', meaning: 'Light mention — fine for secondary topics, may be low for a main keyword.' },
  { range: '0.5% – 2.5%', meaning: 'Natural, readable range for most primary SEO keywords.' },
  { range: 'Over 3.0%', meaning: 'High repetition — review your draft so it still sounds natural to readers.' },
];

export function KeywordDensityPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Keyword Density Checker — 1, 2 & 3-Word Phrases | VerdiTools',
      description:
        'Check keyword frequency and density percentages for 1-word, 2-word, and 3-word phrases, test a target keyword, and export CSV. Free and private.',
      path: '/keyword-density',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Keyword Density Checker',
          url: `${SITE_CONFIG.url}/keyword-density`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based keyword density analyzer for 1-word, 2-word, and 3-word phrases with stop-word filtering and target keyword checks.',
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
              name: 'Keyword Density Checker',
              item: `${SITE_CONFIG.url}/keyword-density`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: KEYWORD_DENSITY_FAQS.map((item) => ({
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
            { label: 'Keyword Density Checker' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Keyword Density Checker
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Check top 1-word, 2-word, and 3-word phrases, inspect your target
            keyword density, and catch over-repetition before publishing.
          </p>
        </div>

        <div className="mt-8">
          <KeywordDensity />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder
          slotId="keyword-density-mid"
          format="horizontal"
          className="my-8"
        />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>Why Check Keyword Density?</h2>
            <p className="mt-3">
              A quick density check shows whether your draft stays focused on its
              core topic without repeating the same phrase awkwardly. Looking at
              2-word and 3-word phrases also reveals which secondary topics stand out
              most in your writing.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>General Keyword Density Guide</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Density Range</th>
                    <th className={TH_CLASS}>What It Usually Means</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {DENSITY_RANGES.map((row) => (
                    <tr key={row.range}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">
                        {row.range}
                      </td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your Content Stays Private</h2>
            <p className="mt-3">
              Everything runs locally in your browser. Your drafts are never
              uploaded, logged, or stored on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Checking readability or search snippet length next?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Measure reading time in the{' '}
              <Link href="/word-counter" className={LINK_CLASS}>
                Word Counter
              </Link>{' '}
              or preview your Google title and description in the{' '}
              <Link href="/serp-preview" className={LINK_CLASS}>
                SERP Snippet Preview
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/word-counter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open Word Counter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/serp-preview"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open SERP Preview</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>There Is No Perfect Keyword Density</h2>
            <p className="mt-4 leading-[1.75]">
              Use this report to spot repetition, not to reach a target percentage. If a phrase sounds forced
              when read aloud, rewrite the sentence. Cover the questions your reader has in natural language.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={KEYWORD_DENSITY_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}