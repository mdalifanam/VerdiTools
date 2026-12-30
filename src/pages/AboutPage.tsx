import {useEffect} from 'react';
import {Breadcrumb} from '../components/Breadcrumb';
import {Link} from '../components/Router';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';
import {getAvailableTools} from '../lib/tools';

const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md sm:p-7';
const H2 = 'font-display text-xl font-semibold text-[#052E16]';
const BTN = 'inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-[15px] font-bold';

export function AboutPage() {
  const count = getAvailableTools().length;
  useEffect(() => {
    applyPageSeo({
      title: 'About VerdiTools: Free Online Tools',
      description: 'Why VerdiTools exists: many everyday text, developer and SEO tools in one easy place, made by one person.',
      path: '/about',
      jsonLd: [
        {'@context': 'https://schema.org', '@type': 'AboutPage', name: 'About VerdiTools: Free Online Tools', url: `${SITE_CONFIG.url}/about`},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'About', item: `${SITE_CONFIG.url}/about`},
        ]},
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <article className="mx-auto max-w-[860px] space-y-4 px-4 py-10 leading-relaxed text-[#1F2937] sm:px-6 sm:py-14">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'About'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">About VerdiTools</h1>
        <p className="text-lg">Many useful tools, one easy place.</p>

        <section className={CARD}>
          <h2 className={H2}>Why I built it</h2>
          <p className="mt-3">Small jobs often mean searching for a different website each time: one to count words, another to format JSON, another to check a meta tag. I made VerdiTools so that these tools can be found easily in one place.</p>
          <p className="mt-3">VerdiTools is run by one person. There are {count} tools so far, for text, development, SEO and everyday use.</p>
        </section>

        <section className={CARD}>
          <h2 className={H2}>What I try to keep true</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Free to use, with no account.</li>
            <li>Simple screens that work on a phone.</li>
            <li>What you type stays in your browser. The Redirect Checker is the exception, as explained in the <Link href="/privacy-policy" className="font-semibold underline">Privacy Policy</Link>.</li>
          </ul>
        </section>

        <section className="rounded-2xl bg-[#052E16] p-6 text-white">
          <h2 className="font-display text-xl font-semibold">Found a bug or need a tool?</h2>
          <p className="mt-2 text-[#DCFCE7]">Your message helps decide what gets fixed or added next.</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className={`${BTN} bg-[#4ADE80] text-[#052E16]`}>Contact me</Link>
            <Link href="/all-tools" className={`${BTN} border-2 border-[#4ADE80] text-white`}>See all tools</Link>
          </div>
        </section>
      </article>
    </main>
  );
}