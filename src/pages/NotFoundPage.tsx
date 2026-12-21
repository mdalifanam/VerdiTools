import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {Link} from '../components/Router';
import {applyPageSeo} from '../lib/seo';

export function NotFoundPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Page Not Found — VerdiTools',
      description: 'The requested page could not be found on VerdiTools.',
      path: '/404',
      noindex: true,
    });
  }, []);

  return (
    <main className="bg-white">
      <section className="mx-auto flex max-w-[640px] flex-col items-center px-4 py-28 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#166534]">
          404 Error
        </p>
        <h1 className="mt-3 font-display text-5xl font-medium tracking-[0.005em] text-[#14532D]">
          Page not found
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-[#6B7280]">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="vt-transition inline-flex min-h-11 items-center rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
          >
            Back to Home
          </Link>
          <Link
            href="/word-counter"
            className="vt-transition inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#166534]"
          >
            <span>Open Word Counter</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}