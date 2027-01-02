import {useEffect} from 'react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {BmiCalculator} from '../features/bmi-calculator/BmiCalculator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How is BMI calculated?', answer: 'Weight in kilograms divided by height in metres squared. For example, 65 kg at 1.70 m gives a BMI of 22.5.'},
  {question: 'What is a normal BMI?', answer: 'The WHO standard range is 18.5 to 24.9. For many Asian populations, health risk starts to rise from 23.'},
  {question: 'Can children use this calculator?', answer: 'No. Children and teenagers are assessed with age and sex specific growth charts.'},
  {question: 'Is BMI accurate for everyone?', answer: 'No. It does not measure body fat directly and can mislead for muscular people, during pregnancy and in older age.'},
  {question: 'What should I do if my result is outside the range?', answer: 'Talk to a doctor or dietitian, who can consider your waist size, blood tests, history and overall health.'},
  {question: 'Is my data saved?', answer: 'No. The calculation happens inside your browser.'},
  {question: 'Is the BMI Calculator free?', answer: 'Yes. It is free and needs no account.'},
];

const ROWS = [
  ['Below 18.5', 'Underweight', 'Underweight'],
  ['18.5 – 22.9', 'Normal weight', 'Acceptable risk'],
  ['23 – 24.9', 'Normal weight', 'Increased risk'],
  ['25 – 27.4', 'Overweight', 'Increased risk'],
  ['27.5 – 29.9', 'Overweight', 'High risk'],
  ['30 and above', 'Obesity', 'High risk'],
];

export function BmiCalculatorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/bmi-calculator`;
    applyPageSeo({
      title: 'BMI Calculator (kg, feet & cm) for Adults | VerdiTools',
      description: 'Calculate your BMI with height in feet or cm and weight in kg or lb. See WHO and Asian categories. Free for adults.',
      path: '/bmi-calculator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools BMI Calculator', url, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'BMI Calculator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Calculators', href: '/categories#calculators'}, {label: 'BMI Calculator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">BMI Calculator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Find your body mass index using feet or centimetres, kilograms or pounds.</p>
        <BmiCalculator />
      </div>

      <div className="mx-auto max-w-[900px] px-4 sm:px-6"><AdPlaceholder slotId="bmi-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>BMI chart for adults</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border-2 border-[#A7D3B6]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#052E16] text-white"><tr><th className="px-3 py-3">BMI</th><th className="px-3 py-3">WHO standard</th><th className="px-3 py-3">Asian action points</th></tr></thead>
              <tbody className="divide-y divide-[#DCFCE7]">
                {ROWS.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i} className="px-3 py-3">{cell}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
          <p className="mt-4">The 23 and 27.5 points come from a <a href="https://pubmed.ncbi.nlm.nih.gov/14726171/" target="_blank" rel="noopener noreferrer" className={LINK}>WHO expert consultation on Asian populations</a>. Local guidance may differ.</p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>What BMI does not tell you</h2>
          <p className="mt-4">BMI uses only height and weight. It cannot show where fat is stored, how much muscle you have or how healthy you are. Use it as one piece of information.</p>
          <p className="mt-3">Related tools: <Link href="/age-calculator" className={LINK}>Age Calculator</Link> and <Link href="/percentage-calculator" className={LINK}>Percentage Calculator</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}