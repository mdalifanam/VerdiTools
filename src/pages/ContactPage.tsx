import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';

export function ContactPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Contact — VerdiTools',
      description: 'Contact VerdiTools by email.',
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
            {label: 'Home', href: '/'},
            {label: 'Contact'},
          ]}
        />

        <h1 className="font-display text-[clamp(2.25rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.005em] text-[#14532D]">
          Contact
        </h1>

        <div className="mt-8 border-t border-[#E5E7EB] pt-8">
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="vt-transition font-display text-2xl font-medium tracking-[0.005em] text-[#1F2937] underline decoration-[#DCFCE7] decoration-2 underline-offset-8 hover:text-[#14532D] hover:decoration-[#14532D] sm:text-3xl"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>
      </section>
    </main>
  );
}
