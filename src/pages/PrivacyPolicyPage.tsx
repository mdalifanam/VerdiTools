import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {Link} from '../components/Router';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

export function PrivacyPolicyPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Privacy Policy — VerdiTools',
      description:
                'How VerdiTools handles your data. The Word Counter, Case Converter and Age Calculator run locally in your browser, and we never upload your text or dates.',
      path: '/privacy-policy',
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
            name: 'Privacy Policy',
            item: `${SITE_CONFIG.url}/privacy-policy`,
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
            {label: 'Privacy Policy'},
          ]}
        />

        <h1 className="font-display text-[clamp(2.25rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.005em] text-[#14532D]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#6B7280]">Last updated: December 21, 2026</p>

        <div className="mt-10 space-y-9 border-t border-[#E5E7EB] pt-10 text-[15px] leading-[1.78] text-[#374151]">
          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              1. Overview
            </h2>
            <p className="mt-3">
              VerdiTools (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;)
              operates <strong>tools.shavesmartly.com</strong>. This policy explains
              how information is handled when you visit the website and use our
              browser-based tools.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
                            2. Text and dates you enter into our tools
            </h2>
            <p className="mt-3">
              Every VerdiTools tool runs strictly inside your web browser. This covers
              the Word Counter (word, character, sentence and paragraph counts, reading
              time and word frequency), the Case Converter (all 12 text formats) and the
              Age Calculator (your date of birth and the dates you compare). We do not
              transmit, log, collect, or store the text or dates you enter or paste
              into these tools.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              3. Cookies and future advertising
            </h2>
            <p className="mt-3">
              VerdiTools currently operates without user accounts or third-party
              advertising trackers. In the future, we may integrate third-party
              advertising services such as Google AdSense to help keep our tools free
              to use. If advertising is enabled, those providers may use cookies or
              similar technologies in accordance with their own privacy policies and
              your regional consent choices. We will update this page before any
              advertising service is activated.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              4. Server logs and analytics
            </h2>
            <p className="mt-3">
              Like most websites, our hosting provider may automatically record basic
              technical request metadata such as browser type, referring page, date,
              and time of access for reliability and security purposes. This metadata
              is separate from any text you enter inside our tools.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              5. External links
            </h2>
            <p className="mt-3">
              Pages on VerdiTools may occasionally reference external websites for
              general context. We are not responsible for the content or privacy
              practices of third-party websites.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              6. Changes to this policy
            </h2>
            <p className="mt-3">
              As new tools and features are added to VerdiTools, we may update this
              Privacy Policy to reflect accurate practices. The &ldquo;Last
              updated&rdquo; date at the top of this page will always indicate the most
              recent revision.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              7. Contact
            </h2>
            <p className="mt-3">
              If you have questions about this Privacy Policy, please visit our{' '}
              <Link
                href="/contact"
                className="font-medium text-[#14532D] underline underline-offset-4 hover:text-[#166534]"
              >
                Contact page
              </Link>{' '}
              or email{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-medium text-[#14532D] underline underline-offset-4 hover:text-[#166534]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
