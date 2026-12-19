import {useEffect} from 'react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {AgeCalculator} from '../features/age-calculator/AgeCalculator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const AGE_FAQS: FAQItem[] = [
  {
    question: 'Does this age calculator save my date of birth?',
    answer:
      'No. All date math runs locally in your browser. Your date of birth is never uploaded, logged, or stored anywhere.',
  },
  {
    question: 'Can I calculate my age on a past or future date?',
    answer:
      'Yes. Change the "Calculate age as of" date field to any date after your birthday to see your exact age and milestones on that day.',
  },
  {
    question: 'How are leap year birthdays (February 29) handled?',
    answer:
      'For people born on February 29, non-leap years use February 28 as the annual birthday marker for countdown calculations, while accurately counting every leap day lived through.',
  },
  {
    question: 'Are total hours, minutes, and seconds exact?',
    answer:
      'They are calculated from midnight on your birth date to midnight on the selected reference date (total calendar days multiplied by 24, 1,440, and 86,400).',
  },
];

export function AgeCalculatorPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Age Calculator — VerdiTools',
      description:
        'Calculate exact age in years, months, and days, plus next birthday countdown, total days lived, zodiac signs, generation, and upcoming milestones.',
      path: '/age-calculator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Age Calculator',
          url: `${SITE_CONFIG.url}/age-calculator`,
          applicationCategory: 'UtilityApplication',
          operatingSystem: 'All',
          description:
            'Calculate exact age, birthday countdown, life totals, and milestones locally in your browser.',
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
              name: 'Calculators',
              item: `${SITE_CONFIG.url}/categories#calculators`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Age Calculator',
              item: `${SITE_CONFIG.url}/age-calculator`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: AGE_FAQS.map((item) => ({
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
        <div className="mx-auto max-w-[1100px] px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">
          <Breadcrumb
            items={[
              {label: 'Home', href: '/'},
              {label: 'Calculators', href: '/categories#calculators'},
              {label: 'Age Calculator'},
            ]}
          />

          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.005em] text-[#14532D]">
              Free Online Age Calculator
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-[#6B7280]">
              Enter your date of birth once to get your exact age, next birthday
              countdown, total time lived, zodiac details, and upcoming milestones.
            </p>
          </div>

          <div className="mt-9">
            <AgeCalculator />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="age-calculator-below-tool" />
      </div>

      <article className="mx-auto max-w-[820px] px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="space-y-11 text-[16px] leading-[1.78] text-[#374151]">
          <section>
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              How Exact Age Is Calculated
            </h2>
            <p className="mt-3.5">
              Rather than dividing total days by 365, VerdiTools calculates calendar
              years, months, and remaining days using real month lengths (28, 29, 30,
              or 31 days). That ensures exact results across leap years and matches how
              official forms, schools, and passports count age.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              What You Get from One Birthday
            </h2>
            <p className="mt-3.5">
              With a single date of birth, the report automatically shows your total
              months, weeks, days, hours, minutes, and seconds lived, the weekday you
              were born, a live countdown to your next birthday and half-birthday, your
              Western and Chinese zodiac signs, generation label, and upcoming
              milestones such as 10,000 days alive or major round birthdays.
            </p>
          </section>

          <section id="faq" className="pt-2">
            <h2 className="font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]">
              Frequently Asked Questions
            </h2>
            <div className="mt-6">
              <FAQ items={AGE_FAQS} defaultOpenIndex={0} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
