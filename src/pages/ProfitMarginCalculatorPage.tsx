import {useEffect} from 'react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {ProfitMarginCalculator} from '../features/profit-margin-calculator/ProfitMarginCalculator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How is profit margin calculated?', answer: 'Subtract cost from selling price, divide by the selling price and multiply by 100.'},
  {question: 'What is the difference between margin and markup?', answer: 'Both use the same profit. Margin divides it by the selling price; markup divides it by the cost.'},
  {question: 'How do I find the price for a target margin?', answer: 'Divide the cost by 1 minus the margin as a decimal. A cost of 60 with a 40% margin needs a price of 100.'},
  {question: 'Can the margin be 100% or more?', answer: 'With a positive cost, margin stays below 100%. Markup can be above 100%.'},
  {question: 'Is this net profit?', answer: 'Only if the costs you enter include everything, such as fees, shipping, rent and tax. Otherwise it is closer to gross profit.'},
  {question: 'Which currency does it use?', answer: 'Any. Results are in the same currency as your inputs.'},
  {question: 'Are my figures saved?', answer: 'No. The calculation happens inside your browser.'},
];

const PAIRS = [['20%', '25%'], ['25%', '33.33%'], ['30%', '42.86%'], ['40%', '66.67%'], ['50%', '100%']];

export function ProfitMarginCalculatorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/profit-margin-calculator`;
    applyPageSeo({
      title: 'Profit Margin Calculator & Markup Calculator | VerdiTools',
      description: 'Calculate profit margin, markup and selling price from your cost. See profit or loss for any number of units. Free.',
      path: '/profit-margin-calculator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Profit Margin Calculator', url, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Profit Margin Calculator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Calculators', href: '/categories#calculators'}, {label: 'Profit Margin Calculator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Profit Margin Calculator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Find your margin and markup, or the price you need to charge.</p>
        <ProfitMarginCalculator />
      </div>

      <div className="mx-auto max-w-[900px] px-4 sm:px-6"><AdPlaceholder slotId="margin-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Margin and markup formulas</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li><strong>Profit</strong> = Selling price − Cost</li>
            <li><strong>Margin</strong> = Profit ÷ Selling price × 100</li>
            <li><strong>Markup</strong> = Profit ÷ Cost × 100</li>
          </ul>
          <p className="mt-4"><strong>Example:</strong> buy for 60 and sell for 100. Profit is 40, margin is 40% and markup is 66.67%.</p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Margin to markup chart</h2>
          <dl className="mt-4 grid gap-2 sm:grid-cols-2">
            {PAIRS.map(([margin, markup]) => (
              <div key={margin} className="flex justify-between rounded-xl bg-[#F0FDF4] px-4 py-2">
                <dt>{margin} margin</dt>
                <dd className="font-bold text-[#052E16]">{markup} markup</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4">Planning a sale? Check the reduced price with the <Link href="/percentage-calculator" className={LINK}>Discount Calculator</Link>. Borrowing for stock? Use the <Link href="/loan-calculator" className={LINK}>Loan Calculator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}