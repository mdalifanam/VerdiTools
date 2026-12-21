import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {Link} from '../components/Router';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

export function TermsPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Terms & Conditions — VerdiTools',
      description:
        'Review the terms and conditions governing the use of VerdiTools and its free browser-based utilities.',
      path: '/terms',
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
            name: 'Terms & Conditions',
            item: `${SITE_CONFIG.url}/terms`,
          },
        ],
      },
    });
  }, []);

  return (
    <main className="bg-white">
      <article className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumb
          items={[
            {label: 'Home', href: '/'},
            {label: 'Terms & Conditions'},
          ]}
        />

        <h1 className="font-display text-[clamp(2.25rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.005em] text-[#14532D]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-[#6B7280]">Last updated: December 21, 2026</p>

        <div className="mt-10 space-y-9 border-t border-[#E5E7EB] pt-10 text-[15px] leading-[1.78] text-[#374151]">
          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              1. Acceptance of terms
            </h2>
            <p className="mt-3">
              By accessing or using VerdiTools (<strong>tools.shavesmartly.com</strong>),
              you agree to follow these Terms &amp; Conditions. If you do not agree
              with any part of these terms, please do not use the website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              2. Permitted use
            </h2>
            <p className="mt-3">
              VerdiTools provides free online utilities for personal, educational, and
              commercial work. You agree to use the site lawfully and not to attempt to
              disrupt its availability, scrape it aggressively, or bypass technical
              safeguards.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              3. Your content
            </h2>
            <p className="mt-3">
              You retain full ownership and responsibility for any text or material you
              process using VerdiTools. Because calculations run locally in your
              browser, we do not claim any license or right over the text or dates you
              enter into the Word Counter, Case Converter or Age Calculator.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              4. Accuracy and disclaimer
            </h2>
            <p className="mt-3">
              Tools on VerdiTools are provided &ldquo;as is&rdquo; without warranties
              of any kind. While we work to keep counts, conversions, date calculations and
              estimates accurate, automated sentence segmentation, title-case rules,
              reading-time estimates and age results can differ slightly from other
              software or official records. Please verify critical figures, such as
              legal ages or strict word limits, whenever compliance is required.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              5. Limitation of liability
            </h2>
            <p className="mt-3">
              To the fullest extent permitted by applicable law, VerdiTools will not be
              liable for any indirect, incidental, or consequential damages resulting
              from the use of, or inability to use, the website or its tools.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              6. Changes to these terms
            </h2>
            <p className="mt-3">
              We may revise these Terms &amp; Conditions periodically as the platform
              evolves. Continued use of VerdiTools after updates are posted indicates
              acceptance of the revised terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              7. Questions
            </h2>
            <p className="mt-3">
              For questions regarding these terms, reach out via our{' '}
              <Link
                href="/contact"
                className="font-medium text-[#14532D] underline underline-offset-4 hover:text-[#166534]"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
