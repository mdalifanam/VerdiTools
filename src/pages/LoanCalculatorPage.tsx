import {useEffect} from 'react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {LoanCalculator} from '../features/loan-calculator/LoanCalculator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How is a monthly loan payment calculated?', answer: 'It uses the standard amortization formula with the loan amount, the monthly interest rate and the number of months.'},
  {question: 'What is EMI?', answer: 'Equated monthly instalment: the fixed amount paid each month, covering interest and part of the principal.'},
  {question: 'What is the difference between simple and compound interest?', answer: 'Simple interest is earned only on the starting amount. Compound interest is also earned on interest already added.'},
  {question: 'Do extra payments save money?', answer: 'Usually, because they reduce the balance sooner. Check whether your lender charges a prepayment fee.'},
  {question: 'Why might my lender’s figure differ?', answer: 'Lenders may add fees or insurance, change the rate, or count days and round differently.'},
  {question: 'Which currency does it use?', answer: 'Any. Enter the amount in your own currency and the results are in the same one.'},
  {question: 'Is this financial advice?', answer: 'No. It gives estimates. Confirm the terms with your lender or a qualified adviser.'},
];

export function LoanCalculatorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/loan-calculator`;
    applyPageSeo({
      title: 'Loan Calculator: EMI & Compound Interest | VerdiTools',
      description: 'Calculate monthly loan payments (EMI), total interest, a yearly schedule, and simple or compound interest. Free.',
      path: '/loan-calculator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Loan and Interest Calculator', url, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Loan Calculator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Calculators', href: '/categories#calculators'}, {label: 'Loan Calculator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Loan and Interest Calculator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">See your monthly payment, the total interest and how savings can grow.</p>
        <LoanCalculator />
      </div>

      <div className="mx-auto max-w-[900px] px-4 sm:px-6"><AdPlaceholder slotId="loan-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Loan and interest formulas</h2>
          <ul className="mt-4 list-disc space-y-2 break-words pl-5">
            <li><strong>Monthly payment</strong> = P × r ÷ (1 − (1 + r)<sup>−n</sup>), where r is the monthly rate and n the number of months.</li>
            <li><strong>Simple interest</strong> = P × rate × years ÷ 100</li>
            <li><strong>Compound amount</strong> = P × (1 + rate ÷ m)<sup>m × years</sup></li>
          </ul>
        </section>

        <section className={CARD}>
          <h2 className={H2}>Example</h2>
          <p className="mt-4">A loan of 10,000 at 12% a year for 12 months has a monthly payment of about <strong>888.49</strong> and total interest of about 661.85.</p>
          <p className="mt-3">Related tools: <Link href="/percentage-calculator" className={LINK}>Percentage Calculator</Link> and <Link href="/age-calculator" className={LINK}>Age Calculator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}