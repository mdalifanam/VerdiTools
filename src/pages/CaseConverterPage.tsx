import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {CaseConverter} from '../features/case-converter/CaseConverter';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CASE_CONVERTER_FAQS: FAQItem[] = [
  {
    question: 'Does the Case Converter upload my text to a server?',
    answer:
      'No. Every conversion runs locally inside your browser. Your text never leaves your device and is not logged or stored.',
  },
  {
    question: 'How does Title Case decide which words stay lowercase?',
    answer:
      'The converter keeps short minor words—such as articles (a, an, the), coordinating conjunctions (and, but, or), and short prepositions (in, on, of, to, with)—lowercase when they appear in the middle of a headline, while always capitalizing the first and last words and words after a colon.',
  },
  {
    question: 'Can I convert a phrase into URL slugs or variable names?',
    answer:
      'Yes. Switch to the Developer tab inside the results panel to quickly copy camelCase, PascalCase, snake_case, kebab-case (ideal for URL slugs and CSS classes), or CONSTANT_CASE.',
  },
  {
    question: 'Does converting preserve line breaks and multiple paragraphs?',
    answer:
      'Yes. Writing formats such as Sentence case, Title Case, UPPER CASE, and lower case preserve your line breaks and paragraph spacing automatically.',
  },
];

export function CaseConverterPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Case Converter — VerdiTools',
      description:
        'Convert text instantly into Sentence case, Title Case, UPPER CASE, lower case, camelCase, snake_case, kebab-case, and more in one click.',
      path: '/case-converter',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Case Converter',
          url: `${SITE_CONFIG.url}/case-converter`,
          applicationCategory: 'UtilityApplication',
          operatingSystem: 'All',
          description:
            'Convert text into 12 writing and developer letter cases locally inside your browser.',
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
              name: 'Case Converter',
              item: `${SITE_CONFIG.url}/case-converter`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: CASE_CONVERTER_FAQS.map((item) => ({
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
      <section className="border-b border-[#E5E7EB] bg-[#F9FAFB]/40">
        <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">
          <Breadcrumb
            items={[
              {label: 'Home', href: '/'},
              {label: 'Text Tools', href: '/categories#text'},
              {label: 'Case Converter'},
            ]}
          />

          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.005em] text-[#14532D]">
              Free Online Case Converter
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-[#6B7280]">
              Paste your text once and click Convert Text to generate 12 clean writing
              and developer formats immediately.
            </p>
          </div>

          <div className="mt-9">
            <CaseConverter />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="case-converter-below-tool" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="space-y-12 text-[16px] leading-[1.78] text-[#374151]">
          <section>
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              What Is a Case Converter?
            </h2>
            <p className="mt-3.5">
              A case converter transforms the capitalization and separator style of
              plain text without requiring you to retype anything. Whether you
              accidentally left Caps Lock on during a draft, need to standardize blog
              headlines, or want to turn a readable label into a clean URL slug or
              variable name, a single click delivers every version side by side.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              Writing Cases vs Developer Cases
            </h2>
            <p className="mt-3.5">
              Writing formats such as <strong>Sentence case</strong>,{' '}
              <strong>Title Case</strong>, <strong>lower case</strong>,{' '}
              <strong>UPPER CASE</strong>, and <strong>Capitalized Case</strong> are
              built for prose, emails, documents, and headlines where readability comes
              first.
            </p>
            <p className="mt-3.5">
              Developer formats remove spaces and replace them with predictable casing
              or punctuation: <strong>camelCase</strong> for JavaScript variables,{' '}
              <strong>PascalCase</strong> for classes and components,{' '}
              <strong>snake_case</strong> for Python and database columns,{' '}
              <strong>kebab-case</strong> for URL slugs and CSS classes, and{' '}
              <strong>CONSTANT_CASE</strong> for environment variables.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              How to Use VerdiTools Case Converter
            </h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 marker:font-medium marker:text-[#14532D]">
              <li>Type or paste your text into the editor above.</li>
              <li>
                Click <strong>Convert Text</strong> (or press <code>Ctrl+Enter</code>)
                to reveal all 12 converted versions on top while your original text
                moves neatly underneath.
              </li>
              <li>
                Filter by <strong>Writing</strong> or <strong>Developer</strong> to
                scan faster, then copy any single result with one click.
              </li>
              <li>
                Use <strong>Copy all</strong> or <strong>Download TXT</strong> to
                export every converted version together.
              </li>
            </ol>
          </section>

          <section className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F0FDF4]/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h2 className="font-display text-xl font-medium tracking-[0.005em] text-[#14532D]">
                Need to check word count or reading time?
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Switch over to our Word Counter for readability, sentence stats, and
                SEO character limits.
              </p>
            </div>
            <Link
              href="/word-counter"
              className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#166534]"
            >
              <span>Open Word Counter</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </section>

          <section id="faq" className="pt-2">
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              Frequently Asked Questions
            </h2>
            <div className="mt-6">
              <FAQ items={CASE_CONVERTER_FAQS} defaultOpenIndex={0} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
