import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ, type FAQItem } from '../components/FAQ';
import { Link } from '../components/Router';
import { SchemaGenerator } from '../features/schema-generator/SchemaGenerator';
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

const SCHEMA_FAQS: FAQItem[] = [
  {
    question: 'Why does this generator output JSON-LD?',
    answer:
      'JSON-LD is Google’s recommended format for structured data. Unlike Microdata or RDFa, it sits in a single clean <script type="application/ld+json"> block without cluttering your HTML tags.',
  },
  {
    question: 'Where should I paste the generated schema code?',
    answer:
      'Paste the <script type="application/ld+json"> block inside your page’s <head> section (or anywhere in <body>). After publishing, test the URL in Google’s Rich Results Test.',
  },
  {
    question: 'Does schema markup guarantee rich results in Google?',
    answer:
      'Schema makes your page eligible for rich results like product prices, breadcrumbs, and article dates, though Google decides whether to display them based on search query and page quality.',
  },
  {
    question: 'Is my business or product data uploaded anywhere?',
    answer:
      'No. Everything runs 100% locally in your browser using JavaScript. Nothing is transmitted or stored.',
  },
  {
    question: 'Is the Schema Markup Generator free?',
    answer:
      'Yes. It is completely free with no account, no sign-up, and no limits.',
  },
];

const SCHEMA_OVERVIEW: Array<{ type: string; bestFor: string }> = [
  { type: 'Article / BlogPosting', bestFor: 'Blog posts, tutorials, and news articles with author and publish dates.' },
  { type: 'FAQ Page', bestFor: 'Pages with a list of common questions and clear answers.' },
  { type: 'Organization', bestFor: 'Company homepages with official logo, email, and social profiles.' },
  { type: 'Local Business', bestFor: 'Physical shops, clinics, and agencies with address and phone details.' },
  { type: 'Product', bestFor: 'E-commerce product pages with brand, price, currency, and stock status.' },
];

export function SchemaGeneratorPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free JSON-LD Schema Markup Generator for SEO | VerdiTools',
      description:
        'Generate valid JSON-LD structured data for Article, FAQ Page, Organization, Local Business, and Product pages in one click. Free and private.',
      path: '/schema-generator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Schema Markup Generator',
          url: `${SITE_CONFIG.url}/schema-generator`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free browser-based JSON-LD Schema Markup Generator supporting Article, FAQPage, Organization, LocalBusiness, and Product types.',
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
              name: 'Schema Markup Generator',
              item: `${SITE_CONFIG.url}/schema-generator`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: SCHEMA_FAQS.map((item) => ({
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
            { label: 'Schema Markup Generator' },
          ]}
        />

        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.005em] text-[#14532D]">
            Schema Markup Generator
          </h1>
          <p className="mt-2.5 text-[16px] leading-relaxed text-[#6B7280]">
            Build clean JSON-LD structured data for articles, FAQs, organizations,
            local businesses, and products in seconds. Runs privately in your browser.
          </p>
        </div>

        <div className="mt-8">
          <SchemaGenerator />
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder
          slotId="schema-generator-mid"
          format="horizontal"
          className="my-8"
        />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.8] text-[#374151]">
          <section>
            <h2 className={H2_CLASS}>What Is Schema Markup?</h2>
            <p className="mt-3">
              Schema markup (JSON-LD) is structured data you add to a web page so
              search engines clearly understand whether the page is an article,
              product, FAQ, or business profile—helping your pages qualify for richer
              search appearances.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Supported Schema Types</h2>
            <div className={TABLE_WRAP_CLASS}>
              <table className={TABLE_CLASS}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Schema Type</th>
                    <th className={TH_CLASS}>Best For</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {SCHEMA_OVERVIEW.map((row) => (
                    <tr key={row.type}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">
                        {row.type}
                      </td>
                      <td className="px-4 py-3 text-[#6B7280]">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Generated Locally in Your Browser</h2>
            <p className="mt-3">
              Everything runs locally on your device. Nothing is uploaded, stored, or
              logged on any server.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h2 className="font-display text-[22px] font-medium text-[#14532D]">
              Need to validate JSON or generate meta tags next?
            </h2>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Validate custom JSON-LD in the{' '}
              <Link href="/json-formatter" className={LINK_CLASS}>
                JSON Formatter
              </Link>{' '}
              or build head tags in the{' '}
              <Link href="/meta-tag-generator" className={LINK_CLASS}>
                Meta Tag Generator &amp; Analyzer
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/meta-tag-generator"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
              >
                <span>Open Meta Tag Generator</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/json-formatter"
                className="vt-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
              >
                <span>Open JSON Formatter</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>Match Your Schema to What Visitors See</h2>
            <p className="mt-4 leading-[1.75]">
              Mark up only information that appears on the page, and never invent ratings or reviews. FAQ
              markup is still valid, but Google stopped showing FAQ rich results in May 2026.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-5">
              <FAQ items={SCHEMA_FAQS} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}