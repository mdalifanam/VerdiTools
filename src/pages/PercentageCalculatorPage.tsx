import {useEffect} from 'react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {PercentageCalculator} from '../features/percentage-calculator/PercentageCalculator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I calculate a percentage?', answer: 'Divide the part by the total and multiply by 100. For example, 45 out of 60 is 75%.'},
  {question: 'How do I calculate a discount price?', answer: 'Multiply the price by the discount percent and divide by 100, then subtract it. 20% off 1,500 saves 300, so you pay 1,200.'},
  {question: 'Is 50% plus an extra 20% the same as 70% off?', answer: 'No. The extra 20% applies to the reduced price, so the total discount is 60%.'},
  {question: 'How is percentage increase calculated?', answer: 'Subtract the old value from the new value, divide by the old value and multiply by 100.'},
  {question: 'Is VAT added before or after the discount?', answer: 'This calculator adds it after the discount. Shops may price differently, so check the receipt or the offer terms.'},
  {question: 'Are my numbers saved?', answer: 'No. The calculation happens inside your browser.'},
  {question: 'Is the calculator free?', answer: 'Yes. It is free and needs no account.'},
];

const EXAMPLES = [
  ['Shopping', '15% off 2,000 → you pay 1,700'],
  ['Exam marks', '412 out of 500 → 82.4%'],
  ['Salary', '20,000 to 23,000 → 15% increase'],
];

export function PercentageCalculatorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/percentage-calculator`;
    applyPageSeo({
      title: 'Percentage Calculator & Discount Calculator | VerdiTools',
      description: 'Calculate discount price, percentage of a number, marks percentage and percentage increase or decrease. Free.',
      path: '/percentage-calculator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Percentage and Discount Calculator', url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Percentage Calculator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Calculators', href: '/categories#calculators'}, {label: 'Percentage Calculator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Percentage and Discount Calculator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Find a sale price, your marks percentage or how much a value changed.</p>
        <PercentageCalculator />
      </div>

      <div className="mx-auto max-w-[900px] px-4 sm:px-6"><AdPlaceholder slotId="percentage-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Percentage formulas</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li><strong>X% of Y</strong> = Y × X ÷ 100</li>
            <li><strong>What percent</strong> = Part ÷ Total × 100</li>
            <li><strong>Change</strong> = (New − Old) ÷ Old × 100</li>
            <li><strong>Sale price</strong> = Price × (100 − Discount) ÷ 100</li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Everyday examples</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {EXAMPLES.map(([name, text]) => (
              <div key={name} className="rounded-xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-4">
                <dt className="font-bold text-[#052E16]">{name}</dt>
                <dd className="mt-1 text-sm">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4">Also try the <Link href="/age-calculator" className={LINK}>Age Calculator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}