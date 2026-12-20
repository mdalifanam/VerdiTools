import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {Breadcrumb} from '../components/Breadcrumb';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {AgeCalculator} from '../features/age-calculator/AgeCalculator';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

const H2_CLASS =
  'font-display text-[26px] font-medium tracking-[0.005em] text-[#14532D]';
const LINK_CLASS =
  'font-medium text-[#14532D] underline decoration-[#14532D]/30 underline-offset-2 hover:decoration-[#14532D]';
const TABLE_WRAP_CLASS = 'mt-5 overflow-x-auto rounded-xl border border-[#E5E7EB]';
const TABLE_CLASS = 'w-full border-collapse text-left text-[15px]';
const THEAD_CLASS = 'bg-[#F9FAFB] text-[#14532D]';
const TH_CLASS = 'px-4 py-3 font-medium';
const TBODY_CLASS = 'divide-y divide-[#E5E7EB]';

const AGE_FAQS: FAQItem[] = [
  {
    question: 'Does this age calculator save my date of birth?',
    answer:
      'No. All the date math runs in your browser, on your own device. Your date of birth is never uploaded, logged or stored anywhere.',
  },
  {
    question: 'How do I calculate my exact age from my date of birth?',
    answer:
      'Enter your date of birth and the calculator does the rest. It counts the full years since you were born, then the full months, then the leftover days, using the real length of each month. You get the result in years, months and days.',
  },
  {
    question: 'How many days old am I?',
    answer:
      'Enter your date of birth and look at the total days lived in the results. It counts every calendar day from your birth date up to the date you’re calculating for, so leap days are included.',
  },
  {
    question: 'Can I calculate my age on a past or future date?',
    answer:
      'Yes. Change the “Calculate age as of” date to any date after your birthday and you’ll see your exact age and milestones for that day. That’s useful for forms, applications, or just working out how old you’ll be next year.',
  },
  {
    question: 'How are leap year birthdays (February 29) handled?',
    answer:
      'For people born on February 29, the countdown treats February 28 as the birthday in years that aren’t leap years. Every leap day you’ve lived through is still counted in your totals.',
  },
  {
    question: 'Are the total hours, minutes and seconds exact?',
    answer:
      'They’re calculated from midnight on your birth date to midnight on the date you’re calculating for. The tool takes the total number of calendar days and multiplies it by 24, 1,440 and 86,400. It doesn’t know your exact birth time, so treat them as very close rather than to-the-second.',
  },
  {
    question: 'What is a half birthday?',
    answer:
      'It’s the date exactly six months after your birthday. Some people use it as a small celebration, and it’s handy for working out your age in half-years, which is how parents often count a baby’s age.',
  },
  {
    question: 'Why doesn’t my age in days equal my years times 365?',
    answer:
      'Because a year isn’t exactly 365 days. Leap years add an extra day roughly every four years, so the real total is always a little higher than years times 365.',
  },
  {
    question: 'Is the Age Calculator free?',
    answer:
      'Yes. It’s free, with no account and nothing to install, and it works on phones, tablets and computers.',
  },
];

const EXAMPLE_ROWS: Array<{label: string; value: string}> = [
  {label: 'Date of birth', value: '15 March 1995'},
  {label: 'Calculated as of', value: '20 December 2026'},
  {label: 'Exact age', value: '31 years, 9 months, 5 days'},
  {label: 'Total months', value: '381'},
  {label: 'Total weeks', value: '1,657 (and 4 days)'},
  {label: 'Total days', value: '11,603'},
  {label: 'Total hours', value: '278,472'},
];

const MILESTONE_ROWS: Array<{days: string; roughly: string}> = [
  {days: '1,000 days', roughly: 'about 2 years and 9 months'},
  {days: '5,000 days', roughly: 'about 13.7 years'},
  {days: '10,000 days', roughly: 'about 27.4 years'},
  {days: '15,000 days', roughly: 'about 41.1 years'},
  {days: '20,000 days', roughly: 'about 54.8 years'},
  {days: '25,000 days', roughly: 'about 68.4 years'},
];

export function AgeCalculatorPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Free Age Calculator: Exact Age, Days Lived | VerdiTools',
      description:
        'Find your exact age in years, months and days, plus total days lived, next birthday countdown, zodiac sign and milestones. Free and private.',
      path: '/age-calculator',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'VerdiTools Age Calculator',
          url: `${SITE_CONFIG.url}/age-calculator`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any',
          description:
            'Free online age calculator that shows exact age in years, months and days, total days lived, next birthday countdown, zodiac signs and milestones. Runs locally in your browser.',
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
            <h2 className={H2_CLASS}>What Is an Age Calculator?</h2>
            <p className="mt-3.5">
              An age calculator works out how old you are from your date of birth. It
              sounds simple, but the exact answer isn’t always easy to do in your
              head. Months have different lengths, leap years sneak in extra days,
              and a form might ask for your age on a specific date rather than today.
            </p>
            <p className="mt-3.5">
              Enter your birthday here and you’ll get your age in years, months and
              days straight away. Along with it you get a few extras people tend to
              be curious about, like how many days you’ve been alive and how long
              until your next birthday.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>What You Get From One Date of Birth</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-[#14532D]">
              <li>
                Your <strong>exact age</strong> in years, months and days.
              </li>
              <li>
                Your <strong>total time lived</strong>: months, weeks, days, hours,
                minutes and seconds.
              </li>
              <li>
                The <strong>weekday</strong> you were born.
              </li>
              <li>
                A <strong>countdown</strong> to your next birthday and your next half
                birthday.
              </li>
              <li>
                Your <strong>Western and Chinese zodiac</strong> signs.
              </li>
              <li>
                Your <strong>generation</strong> label.
              </li>
              <li>
                Upcoming <strong>milestones</strong>, such as 10,000 days alive or a
                big round birthday.
              </li>
            </ul>
          </section>

          <section>
            <h2 className={H2_CLASS}>How Exact Age Is Worked Out</h2>
            <p className="mt-3.5">
              A common shortcut is to take the number of days you’ve lived and divide
              by 365. It’s close, but it’s not exact, because it ignores leap years
              and doesn’t tell you the months and days at all.
            </p>
            <p className="mt-3.5">
              This calculator uses the calendar instead. It counts full years from
              your birth date, then full months, then the remaining days, using the
              real length of each month (28, 29, 30 or 31 days). That’s the same way
              schools, passport offices and official forms count age.
            </p>
            <p className="mt-3.5">Here’s a worked example so you can see the numbers.</p>
            <div className={TABLE_WRAP_CLASS}>
              <table className={`${TABLE_CLASS} min-w-[420px]`}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>What</th>
                    <th className={TH_CLASS}>Result</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {EXAMPLE_ROWS.map((row) => (
                    <tr key={row.label}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">
                        {row.label}
                      </td>
                      <td className="px-4 py-3">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              Notice that 31 years times 365 would give 11,315 days, but the real
              total is 11,603. The difference is the eight leap days (1996, 2000,
              2004, 2008, 2012, 2016, 2020 and 2024) plus the extra months and days
              since the last birthday. If you’d like to know why leap years exist,
              the{' '}
              <a
                href="https://en.wikipedia.org/wiki/Leap_year"
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                Wikipedia page on leap years
              </a>{' '}
              explains the rule.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>How to Use the Age Calculator</h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 marker:font-medium marker:text-[#14532D]">
              <li>Enter your date of birth.</li>
              <li>
                Leave the “Calculate age as of” date on today, or change it if you
                need your age on another day.
              </li>
              <li>Run the calculation and read your results.</li>
              <li>
                Scroll down for your total time lived, birthday countdown, zodiac
                signs and milestones.
              </li>
            </ol>
          </section>

          <section>
            <h2 className={H2_CLASS}>Working Out Your Age on Another Date</h2>
            <p className="mt-3.5">
              Sometimes “how old am I today” isn’t the question. An application might
              want your age on the closing date. A school might set a cut-off for
              starting class. An insurance form might ask how old you’ll be on a
              certain day next year.
            </p>
            <p className="mt-3.5">
              For all of those, change the “as of” date. The calculator gives you the
              exact age for that day, and it works for dates in the past as well as
              the future. You can also use it to find the time between two dates by
              entering the earlier one as the birth date.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>If You Were Born on 29 February</h2>
            <p className="mt-3.5">
              A leap-day birthday only appears on the calendar once every four years,
              so what counts as your birthday in the other years? It depends on where
              you are. Some places treat it as 28 February and others as 1 March.
            </p>
            <p className="mt-3.5">
              This calculator uses 28 February for the birthday countdown in years
              that aren’t leap years. Your age in years, months and days stays
              accurate, and every leap day you’ve lived through is counted in your
              total days. If a legal form depends on the exact rule, check the
              wording of that form or the local law.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Fun Milestones to Look Forward To</h2>
            <p className="mt-3.5">
              Birthdays aren’t the only numbers worth celebrating. Counting in days
              gives you a different set of milestones, and 10,000 days is the one
              people notice most. Roughly, they land here:
            </p>
            <div className={TABLE_WRAP_CLASS}>
              <table className={`${TABLE_CLASS} min-w-[380px]`}>
                <thead className={THEAD_CLASS}>
                  <tr>
                    <th className={TH_CLASS}>Days alive</th>
                    <th className={TH_CLASS}>Roughly your age</th>
                  </tr>
                </thead>
                <tbody className={TBODY_CLASS}>
                  {MILESTONE_ROWS.map((row) => (
                    <tr key={row.days}>
                      <td className="px-4 py-3 font-medium text-[#1F2937]">
                        {row.days}
                      </td>
                      <td className="px-4 py-3">{row.roughly}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              Enter your own date of birth and the tool shows the exact date you’ll
              reach the next one.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>About the Zodiac Signs and Generation Label</h2>
            <p className="mt-3.5">
              Your Western zodiac sign comes from the date of your birthday, which
              puts it in one of twelve date ranges through the year.
            </p>
            <p className="mt-3.5">
              The Chinese zodiac works differently. Its year starts with Lunar New
              Year, which falls between late January and mid-February, not on 1
              January. So if you were born in January or early February, your animal
              sign may belong to the previous calendar year. The{' '}
              <a
                href="https://en.wikipedia.org/wiki/Chinese_zodiac"
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                Chinese zodiac page on Wikipedia
              </a>{' '}
              has more on how the cycle works.
            </p>
            <p className="mt-3.5">
              Generation labels such as Gen X, Millennial or Gen Z are conventions,
              not exact science. Different sources draw the lines a year or two apart,
              so treat the label as a rough group rather than a rule.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Not Every Country Counts Age the Same Way</h2>
            <p className="mt-3.5">
              Most of the world counts age from birth: you’re zero until your first
              birthday. That’s the system this calculator uses. Traditionally, Korea
              counted a baby as one year old at birth and added a year every 1
              January, which made people one or two years older than elsewhere.
              South Korea moved to the international system for official purposes in
              2023, so the difference matters less today, but you may still hear the
              older way in conversation.
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>Your Date of Birth Stays Private</h2>
            <p className="mt-3.5">
              Everything is calculated inside your browser. Your date of birth isn’t
              sent to a server and isn’t saved, and you don’t need an account. If
              you’re curious about our other free utilities, browse the{' '}
              <Link href="/categories#calculators" className={LINK_CLASS}>
                calculators
              </Link>{' '}
              or see{' '}
              <Link href="/all-tools" className={LINK_CLASS}>
                everything on VerdiTools
              </Link>
              .
            </p>
          </section>

          <section className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F0FDF4]/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h2 className="font-display text-xl font-medium tracking-[0.005em] text-[#14532D]">
                Looking for more free tools?
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Count words, check reading time, or change text case. Everything runs
                in your browser.
              </p>
            </div>
            <Link
              href="/all-tools"
              className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#166534]"
            >
              <span>Explore All Tools</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </section>

          <section id="faq" className="pt-2">
            <h2 className={H2_CLASS}>Frequently Asked Questions</h2>
            <div className="mt-6">
              <FAQ items={AGE_FAQS} defaultOpenIndex={0} />
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}