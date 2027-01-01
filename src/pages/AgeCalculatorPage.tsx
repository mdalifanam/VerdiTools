import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {AgeCalculator} from '../features/age-calculator/AgeCalculator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How is my age calculated?', answer: 'Full years and months are counted from your date of birth, then the remaining days.'},
  {question: 'Can I find my age on a past or future date?', answer: 'Yes. Change “Age on this date”, for example to a job application cut-off date.'},
  {question: 'What if I was born on 29 February?', answer: 'In years without that date, this tool counts the birthday on 28 February. Rules for official purposes can differ.'},
  {question: 'Does it use my time of birth?', answer: 'No. It works with dates only, so total hours are counted from whole days.'},
  {question: 'Is the Chinese zodiac exact?', answer: 'It goes by calendar year. If you were born in January or early February, your sign may be the previous year’s.'},
  {question: 'Is my date of birth uploaded?', answer: 'No. The calculation happens inside your browser.'},
  {question: 'Is the Age Calculator free?', answer: 'Yes. It is free and needs no account.'},
];

export function AgeCalculatorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/age-calculator`;
    applyPageSeo({
      title: 'Age Calculator: Exact Age in Years, Months, Days | VerdiTools',
      description: 'Calculate your exact age from date of birth in years, months and days, with total days and next birthday countdown. Free.',
      path: '/age-calculator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Age Calculator', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Age Calculator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Everyday Tools', href: '/categories#calculators'}, {label: 'Age Calculator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">
            Age Calculator by Date of Birth
          </h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Enter your date of birth to get your exact age in years, months and days.</p>
        <AgeCalculator />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="age-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>How to calculate your age</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Pick your date of birth.</li>
            <li>Keep today’s date or choose another one.</li>
            <li>Read your age, total days and next birthday.</li>
          </ol>
          <p className="mt-4"><strong>Example:</strong> born on 15 March 2000, your age on 30 December 2026 is 26 years, 9 months and 15 days.</p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Where exact age matters</h2>
          <p className="mt-4">Job and admission application forms often set an age limit on a particular date. Enter that date to check, and confirm the rule in the official notice.</p>
          <p className="mt-3">Related tools: <Link href="/word-counter" className={LINK}>Word Counter</Link> for application essays and <Link href="/case-converter" className={LINK}>Case Converter</Link> for form text.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}