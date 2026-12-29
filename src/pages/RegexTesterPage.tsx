import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {RegexTester} from '../features/regex-tester/RegexTester';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'border-l-[5px] border-[#166534] pl-3 font-display text-2xl font-semibold text-[#052E16]';
const LINK = 'font-semibold text-[#14532D] underline underline-offset-2';

const FAQS: FAQItem[] = [
  {question: 'How do I test a regular expression online?', answer: 'Type the pattern without slashes, choose flags and paste your text. Matches are highlighted immediately.'},
  {question: 'Which regex flavour does this use?', answer: 'JavaScript. Some syntax from PCRE, Python or other engines behaves differently.'},
  {question: 'What do the g, i and m flags do?', answer: 'g finds every match, i ignores capital letters, and m makes ^ and $ work on each line.'},
  {question: 'Why does the page freeze on some patterns?', answer: 'Nested repeats such as (a+)+ can take a very long time on certain text. Reload and simplify the pattern.'},
  {question: 'How many matches are shown?', answer: 'Up to 500. A plus sign after the count means there are more.'},
  {question: 'Is my text uploaded?', answer: 'No. The pattern runs inside your browser.'},
  {question: 'Is the Regex Tester free?', answer: 'Yes. It is free and needs no account.'},
];

const CHEATS = [
  ['.', 'Any character except a line break'], ['\\d', 'A digit'], ['\\w', 'Letter, digit or underscore'], ['\\s', 'Space, tab or line break'],
  ['+', 'One or more'], ['*', 'Zero or more'], ['?', 'Optional'], ['{2,4}', 'Two to four times'],
  ['^ and $', 'Start and end'], ['[abc]', 'Any one of these'], ['(…)', 'Capture group'], ['a|b', 'a or b'],
];

export function RegexTesterPage() {
  useEffect(() => {
    const url = `${SITE_CONFIG.url}/regex-tester`;
    applyPageSeo({
      title: 'Regex Tester Online (JavaScript) | VerdiTools',
      description: 'Test regular expressions online with live highlighting, capture groups and a cheat sheet. Free, no sign-up, runs in your browser.',
      path: '/regex-tester',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'VerdiTools Regex Tester', url, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Regex Tester', item: url},
        ]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}}))},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Developer Tools', href: '/categories#developer'}, {label: 'Regex Tester'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Regex Tester for JavaScript</h1>
        <p className="mb-7 mt-3 max-w-2xl leading-relaxed text-[#374151]">Write a pattern and watch the matches light up in your text.</p>
        <RegexTester />
      </div>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6"><AdPlaceholder slotId="regex-tester-below-tool" /></div>

      <article className="mx-auto max-w-[860px] space-y-6 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6">
        <section className={CARD}>
          <h2 className={H2}>Regex cheat sheet</h2>
          <dl className="mt-4 grid gap-2 sm:grid-cols-2">
            {CHEATS.map(([symbol, meaning]) => (
              <div key={symbol} className="flex gap-3 rounded-xl bg-[#F0FDF4] p-3">
                <dt className="w-20 shrink-0 font-mono font-bold text-[#052E16]">{symbol}</dt>
                <dd className="text-sm">{meaning}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4">Full reference: <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions" target="_blank" rel="noopener noreferrer" className={LINK}>MDN guide to regular expressions</a>. You may also need the <Link href="/json-formatter" className={LINK}>JSON Formatter</Link> or <Link href="/text-cleaner" className={LINK}>Text Cleaner</Link>.</p>
        </section>

        <section className={CARD}>
          <h2 className={`${H2} mb-5`}>Frequently asked questions</h2>
          <FAQ items={FAQS} defaultOpenIndex={0} />
        </section>
      </article>
    </main>
  );
}