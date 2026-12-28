import { useEffect } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { applyPageSeo } from '../lib/seo';
import { SITE_CONFIG } from '../lib/site';

export function ContactPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Contact — VerdiTools',
      description:
        'Contact VerdiTools to report a bug, suggest a new free online tool, or ask a question. We read every email.',
      path: '/contact',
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
            name: 'Contact',
            item: `${SITE_CONFIG.url}/contact`,
          },
        ],
      },
    });
  }, []);

  return (
    <main className="bg-white">
      <section className="mx-auto max-w-[820px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Contact' },
          ]}
        />

        <h1 className="font-display text-[clamp(2.25rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.005em] text-[#14532D]">
          Contact
        </h1>

        <p className="mt-4 max-w-xl text-[16px] leading-[1.7] text-[#6B7280]">
          Found a bug, spotted a wrong result, or want a new tool added? Send us an
          email and we will get back to you as soon as we can.
        </p>

        <div className="mt-8 border-t border-[#E5E7EB] pt-8">
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="vt-transition font-display text-2xl font-medium tracking-[0.005em] text-[#1F2937] underline decoration-[#DCFCE7] decoration-2 underline-offset-8 hover:text-[#14532D] hover:decoration-[#14532D] sm:text-3xl"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>
        <div className="mt-10 space-y-4 text-[16px] leading-[1.7] text-[#4B5563]">
          <h2 className="font-display text-[24px] font-medium text-[#14532D]">What to include in a bug report</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>The name or link of the tool.</li>
            <li>What you did, what you expected and what happened.</li>
            <li>Your browser and device.</li>
            <li>A small sample input with any private details removed.</li>
          </ul>
          <h2 className="font-display text-[24px] font-medium text-[#14532D]">Suggest a tool</h2>
          <p>Tell us the task you are trying to finish and how you do it today. That helps us build something useful.</p>
        </div>
      </section>
    </main>
  );
}