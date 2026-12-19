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
        'Learn about VerdiTools, our approach to clean, fast, privacy-friendly browser utilities, and what we are building next.',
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
              browser whenever possible. When you paste a draft into our Word Counter,
              your text stays on your device. No account is required, and no copy is
              uploaded to a remote server for counting or word frequency checks.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#1F2937]">
              Growing thoughtfully over time
            </h2>
            <p className="mt-3">
              VerdiTools launches with one complete, carefully tested tool: the Word
              Counter. Behind the scenes, our platform is structured so new text
              utilities, everyday calculators, image converters, PDF helpers, developer
              tools, and productivity timers can be added one by one—each held to the
              same clean design and accuracy standards.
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
