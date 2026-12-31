import {useEffect} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {SearchBar} from '../components/SearchBar';
import {TOOL_ICON_MAP} from '../components/ToolAppTile';
import {applyPageSeo} from '../lib/seo';
import {getAvailableTools, getToolsByCategory, TOOL_CATEGORIES} from '../lib/tools';

const HOME_FAQS: FAQItem[] = [
  {question: 'Are all tools on VerdiTools free to use?', answer: 'Yes. There are no subscriptions or paid tiers. Every tool works in your web browser.'},
  {question: 'Do I need to create an account?', answer: 'No. Open a tool and start working. No email or login is needed.'},
  {question: 'Is my data kept private?', answer: 'Text, dates and images you enter are processed in your browser. The Redirect Checker is different: the address you enter is sent to our server, which requests it.'},
  {question: 'Does VerdiTools work on phones?', answer: 'Yes. The tools are designed for phones, tablets and computers.'},
  {question: 'How do I find the right tool?', answer: 'Type what you want to do in the search box or pick a category. On a keyboard, Ctrl+K (Cmd+K on Mac) opens search.'},
];

const POPULAR = ['word-counter', 'image-compressor', 'image-resizer', 'age-calculator', 'case-converter', 'json-formatter'];

const BTN = 'vt-transition inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 text-[15px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80]';
const H2 = 'font-display text-[clamp(1.6rem,3vw,2.1rem)] font-semibold text-[#052E16]';
const WRAP = 'mx-auto max-w-[1150px] px-4 sm:px-6 lg:px-8';

export function HomePage() {
  const liveTools = getAvailableTools();
  const popular = POPULAR.flatMap((id) => liveTools.filter((t) => t.id === id));

  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Tools for Text, Images, Code & SEO | VerdiTools',
      description: 'Free online tools: image compressor and resizer, word counter, JSON formatter, age calculator, SEO tools and more. No sign-up.',
      path: '/',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}})),
      },
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <section className="relative overflow-hidden bg-[#052E16]">
        {/* Soft green glow behind the heading */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] max-w-full -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#4ADE80]/25 blur-3xl" />
        <div className="relative mx-auto max-w-[900px] px-4 pb-14 pt-16 text-center sm:px-6 sm:pb-20 sm:pt-24">
          <h1 className="font-display text-[clamp(2.3rem,6vw,4.2rem)] font-semibold leading-[1.08] text-white">
            Every small task,
            <span className="block text-[#4ADE80]">one simple place</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-[#DCFCE7]">
            {liveTools.length} free online tools for text, images, code and SEO. No sign-up.
          </p>
          <div className="mx-auto mt-8 max-w-xl">
            <SearchBar placeholder="What do you want to do?" />
          </div>
          <ul aria-label="Popular tools" className="mt-6 flex flex-wrap justify-center gap-2">
            {popular.map((tool) => (
              <li key={tool.id}>
                <Link href={tool.href} className="vt-transition inline-flex min-h-11 items-center rounded-full border border-white/20 bg-white/10 px-4 text-sm font-semibold text-white hover:bg-[#4ADE80] hover:text-[#052E16]">
                  {tool.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav aria-label="Jump to category" className={`${WRAP} flex flex-wrap justify-center gap-2 py-8`}>
        {TOOL_CATEGORIES.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="vt-transition inline-flex min-h-11 items-center rounded-full border-2 border-[#14532D] bg-white px-5 text-sm font-bold text-[#052E16] hover:bg-[#14532D] hover:text-white">
            {c.name}
          </a>
        ))}
      </nav>

      <div className={`${WRAP} space-y-12 pb-16`}>
        {TOOL_CATEGORIES.map((c) => (
          <section key={c.id} id={c.id} className="scroll-mt-24">
            <h2 className={H2}>{c.name}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {getToolsByCategory(c.id).map((tool) => {
                const Icon = TOOL_ICON_MAP[tool.iconName] ?? TOOL_ICON_MAP.FileText;
                return (
                  <li key={tool.id}>
                    <Link href={tool.href} className="vt-transition group flex h-full items-center gap-3 rounded-2xl border border-[#A7D3B6] bg-white p-4 hover:-translate-y-0.5 hover:border-[#14532D] hover:shadow-lg">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#14532D] text-white"><Icon size={22} aria-hidden="true" /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-bold text-[#052E16]">{tool.name}</span>
                        <span className="block text-sm text-[#374151]">{tool.shortLabel}</span>
                      </span>
                      <ArrowRight size={18} aria-hidden="true" className="vt-transition shrink-0 text-[#14532D] group-hover:translate-x-1" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <div className={WRAP}><AdPlaceholder slotId="home-mid-banner" /></div>

      <section className="mx-auto max-w-[800px] px-4 py-14 sm:px-6">
        <h2 className={`${H2} mb-6 text-center`}>Frequently asked questions</h2>
        <FAQ items={HOME_FAQS} defaultOpenIndex={0} />
      </section>
    </main>
  );
}