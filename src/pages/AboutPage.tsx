import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {Breadcrumb} from '../components/Breadcrumb';
import {Link} from '../components/Router';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

export function AboutPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'About — VerdiTools',
      description:
        'About VerdiTools: free, fast, privacy-friendly browser tools including a Word Counter, Case Converter and Age Calculator, and how we build them.',
      path: '/about',
      jsonLd: {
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
            name: 'About',
            item: `${SITE_CONFIG.url}/about`,
          },
        ],
      },
    });
  }, []);

  return (
    <main className="bg-white">
      <section className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumb
          items={[
            {label: 'Home', href: '/'},
            {label: 'About'},
          ]}
        />

        <h1 className="font-display text-[clamp(2.25rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.005em] text-[#14532D]">
          About VerdiTools
        </h1>
        <p className="mt-4 text-[17px] leading-[1.65] text-[#6B7280]">
          Simple Tools. Better Work. Free online utilities built for clarity, speed,
          and everyday reliability.
        </p>

        <div className="mt-12 space-y-10 border-t border-[#E5E7EB] pt-10 text-[16px] leading-[1.78] text-[#374151]">
          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              Why we built VerdiTools
            </h2>
            <p className="mt-3">
              Many free online utility websites bury a straightforward task under
              pop-ups, cluttered toolbars, slow scripts, and confusing buttons. We
              wanted a calmer alternative—a website that opens instantly, respects your
              focus, and gets straight to the result.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              Built around privacy and simplicity
            </h2>
            <p className="mt-3">
              Every tool released on VerdiTools is designed to run locally in your web
              browser whenever possible. When you paste a draft into our Word Counter or
              enter a date of birth in our Age Calculator, it stays on your device. No
              account is required, and nothing is uploaded to a remote server for
              counting, converting or calculating.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              The tools available today
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-[#14532D]">
              <li>
                <Link href="/word-counter" className="font-medium text-[#14532D] underline underline-offset-4 hover:text-[#166534]">
                  Word Counter
                </Link>
                : words, characters, sentences, reading time, readability and character
                limits for SEO titles and social posts.
              </li>
              <li>
                <Link href="/case-converter" className="font-medium text-[#14532D] underline underline-offset-4 hover:text-[#166534]">
                  Case Converter
                </Link>
                : 12 formats including Title Case, UPPER CASE, camelCase, snake_case and
                kebab-case.
              </li>
              <li>
                <Link href="/age-calculator" className="font-medium text-[#14532D] underline underline-offset-4 hover:text-[#166534]">
                  Age Calculator
                </Link>
                : exact age in years, months and days, total days lived, birthday
                countdown and milestones.
              </li>
            </ul>
            <p className="mt-3">
              New utilities are added one at a time, and each one is tested for accuracy
              before it goes live.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              Who is behind VerdiTools
            </h2>
            <p className="mt-3">
              VerdiTools is published by the team behind{' '}
              <a
                href="https://shavesmartly.com/"
                className="font-medium text-[#14532D] underline underline-offset-4 hover:text-[#166534]"
              >
                ShaveSmartly
              </a>
              , an independent men&rsquo;s grooming and electric shaver review site. If you
              find a mistake in a tool or have an idea for a new one, we read every
              message sent to our{' '}
              <Link
                href="/contact"
                className="font-medium text-[#14532D] underline underline-offset-4 hover:text-[#166534]"
              >
                contact page
              </Link>
              .
            </p>
          </section>

          <section className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F0FDF4]/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#14532D]">
                Try the Word Counter
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Count words, characters, sentences, and reading time directly in your
                browser.
              </p>
            </div>
            <Link
              href="/word-counter"
              className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#166534]"
            >
              <span>Open Tool</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </section>
        </div>
      </section>
    </main>
  );
}