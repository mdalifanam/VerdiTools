import {useEffect} from 'react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {GpaCalculator} from '../features/gpa-calculator/GpaCalculator';
import {GRADES, PERCENT_RANGES} from '../features/gpa-calculator/gpaUtils';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How is GPA calculated?', answer: 'Multiply each course’s grade points by its credits, add the results and divide by the total credits.'},
  {question: 'What is the difference between GPA and CGPA?', answer: 'GPA usually covers one term. CGPA combines all completed terms, weighted by their credits.'},
  {question: 'What is a weighted GPA?', answer: 'It gives extra points to harder classes. This calculator adds 0.5 for Honors and 1.0 for AP or IB.'},
  {question: 'Can I use a 10-point or 5-point scale?', answer: 'Yes. In the CGPA tab choose 4.0, 4.3, 5.0 or 10.0 and enter each semester’s GPA on that scale.'},
  {question: 'Does every school use the same scale?', answer: 'No. Grade ranges, plus and minus values and weighting differ. Check your school’s policy.'},
  {question: 'Is this my official GPA?', answer: 'No. Your transcript is the official record.'},
  {question: 'Are my grades saved?', answer: 'No. The calculation happens inside your browser.'},
];

export function GpaCalculatorPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/gpa-calculator`;
    applyPageSeo({
      title: 'GPA & CGPA Calculator: College and High School | VerdiTools',
      description: 'Calculate college GPA, cumulative CGPA and weighted or unweighted high school GPA. Supports 4.0, 5.0 and 10 point scales. Free.',
      path: '/gpa-calculator',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools GPA and CGPA Calculator', url, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'GPA Calculator', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Calculators', href: '/categories#calculators'}, {label: 'GPA Calculator'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">GPA and CGPA Calculator</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">For college semesters, cumulative results and high school classes.</p>
        <GpaCalculator />
      </div>

      <div className="mx-auto max-w-[900px] px-4 sm:px-6"><AdPlaceholder slotId="gpa-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Letter grade to GPA scale (US 4.0)</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border-2 border-[#A7D3B6]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#052E16] text-white"><tr><th className="px-4 py-3">Letter</th><th className="px-4 py-3">Percent</th><th className="px-4 py-3">Points</th></tr></thead>
              <tbody className="divide-y divide-[#DCFCE7]">
                {GRADES.map(([letter, point], i) => (
                  <tr key={letter}><td className="px-4 py-2 font-bold">{letter}</td><td className="px-4 py-2">{PERCENT_RANGES[i]}</td><td className="px-4 py-2">{point.toFixed(1)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={CARD}>
          <h2 className={H2}>GPA example</h2>
          <p className="mt-4">A 3-credit course with an A (4.0) and a 4-credit course with a B (3.0) give (12 + 12) ÷ 7 = <strong>3.43</strong>.</p>
          <p className="mt-3">Related tools: <Link href="/percentage-calculator" className={LINK}>Percentage Calculator</Link> and <Link href="/word-counter" className={LINK}>Word Counter</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}