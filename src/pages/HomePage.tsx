import {useEffect} from 'react';
import {ArrowRight, Lock, Sparkles, UserCheck, Zap} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {SearchBar} from '../components/SearchBar';
import {TOOL_ICON_MAP} from '../components/ToolAppTile';
import {applyPageSeo} from '../lib/seo';
import {getAvailableTools, getToolsByCategory, TOOL_CATEGORIES} from '../lib/tools';

const HOME_FAQS: FAQItem[] = [
  {
    question: 'Are all tools on VerdiTools free to use?',
    answer: 'Yes. VerdiTools is free to use without subscriptions, trial limits, or paid tiers. Every tool works immediately in your web browser.',
  },
  {
    question: 'Do I need to create an account or sign in?',
    answer: 'No. Tap any tool and start working right away with no registration, email address, or login required.',
  },
  {
    question: 'Is my data kept private?',
    answer: 'Text and dates you enter are processed in your browser the address you enter is sent to our server, which requests it. and are not uploaded to our servers. The Redirect Checker is different: ',
  },
  {
    question: 'Does VerdiTools work well on phones and tablets?',
    answer: 'Yes. Every tool opens like a clean, fast app on desktop monitors, laptops, tablets, and mobile phones.',
  },
  {
    question: 'How do I find the right tool?',
    answer: 'Type what you want to do in the search box, such as count words or format JSON, or pick a category. On a keyboard, Ctrl+K (Cmd+K on Mac) opens search from any page.',
  },
];

const BENEFITS = [
  {title: 'Free to Use', description: 'Open any tool directly in your browser without fees or usage walls.', icon: Sparkles},
  {title: 'Fast & Simple', description: 'Clean layouts and one-click results help you finish tasks without clutter.', icon: Zap},
  {title: 'Privacy Friendly', description: 'Your text and dates are processed on your own device.', icon: Lock},
  {title: 'No Registration', description: 'Start immediately with no account creation or profile setup.', icon: UserCheck},
];

const QUICK_IDS = ['word-counter', 'case-converter', 'json-formatter', 'age-calculator'];

const BTN =
  'vt-transition inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 text-[15px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.97]';
const BTN_BRIGHT = `${BTN} bg-[#4ADE80] text-[#052E16] shadow-lg shadow-black/30 hover:bg-[#86EFAC] focus-visible:outline-white`;
const BTN_OUTLINE = `${BTN} border-2 border-[#4ADE80] text-white hover:bg-[#4ADE80] hover:text-[#052E16] focus-visible:outline-white`;

export function HomePage() {
  const liveTools = getAvailableTools();

  useEffect(() => {
    applyPageSeo({
      title: 'Free Online Tools for Text, Code & SEO | VerdiTools',
      description: 'Free online tools: Word Counter, Case Converter, JSON Formatter, Meta Tag Generator, Age Calculator and more. No sign-up needed.',
      path: '/',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {'@type': 'Answer', text: item.answer},
        })),
      },
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#021A0D] via-[#052E16] to-[#14532D]">
        <div className="mx-auto max-w-[1100px] px-4 py-14 text-center sm:px-6 sm:py-24 lg:px-8">
          <h1 className="mx-auto max-w-3xl font-display text-[clamp(2.1rem,4.8vw,3.6rem)] font-semibold leading-[1.12] text-white">
            Free online tools for text, code and SEO
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-[#DCFCE7]">
            {liveTools.length} tools that open instantly in your browser. No account, no payment.
          </p>
          <div className="mx-auto mt-8 max-w-xl">
            <SearchBar placeholder="Search: word counter, JSON, age..." />
          </div>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/all-tools" className={BTN_BRIGHT}>
              Browse all tools
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/word-counter" className={BTN_OUTLINE}>
              Count words now
            </Link>
          </div>
          <ul aria-label="Quick start" className="mt-7 flex flex-wrap justify-center gap-2">
            {QUICK_IDS.map((id) => liveTools.find((t) => t.id === id)).map(
              (tool) =>
                tool && (
                  <li key={tool.id}>
                    <Link href={tool.href} className="vt-transition inline-flex min-h-11 items-center rounded-full bg-white/10 px-4 text-sm font-semibold text-[#DCFCE7] ring-1 ring-white/20 hover:bg-white hover:text-[#052E16]">
                      {tool.name}
                    </Link>
                  </li>
                ),
            )}
          </ul>
        </div>
      </section>

      {/* Tools */}
      <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="Jump to category" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {TOOL_CATEGORIES.map((c) => (
            <a key={c.id} href={`#${c.id}`} className={`${BTN} !px-3 text-center bg-[#14532D] text-white shadow-md hover:bg-[#052E16] focus-visible:outline-[#14532D]`}>
              {c.name} ({getToolsByCategory(c.id).length})
            </a>
          ))}
        </nav>

        {TOOL_CATEGORIES.map((c) => (
          <section key={c.id} id={c.id} className="scroll-mt-20 pt-12">
            <h2 className="border-l-[5px] border-[#166534] pl-3 font-display text-[26px] font-semibold text-[#052E16]">
              {c.name}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#374151]">{c.description}</p>
            <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {getToolsByCategory(c.id).map((tool) => {
                const Icon = TOOL_ICON_MAP[tool.iconName] ?? TOOL_ICON_MAP.FileText;
                return (
                  <li key={tool.id}>
                    <Link href={tool.href} className="vt-transition group flex h-full items-center gap-3 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 shadow-md shadow-[#052E16]/10 hover:-translate-y-0.5 hover:border-[#14532D] hover:shadow-xl">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#14532D] text-white group-hover:bg-[#052E16]">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-bold text-[#052E16]">{tool.name}</span>
                        <span className="block text-sm text-[#374151]">{tool.shortLabel}</span>
                      </span>
                      <span className="vt-transition flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#052E16] group-hover:bg-[#4ADE80]">
                        <ArrowRight size={17} aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {/* Guide */}
      <section className="border-y border-[#A7D3B6] bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-display text-[26px] font-semibold text-[#052E16]">Which tool do you need?</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-5">
              <h3 className="font-bold text-[#052E16]">Writing an essay or post</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                Check length with the <Link href="/word-counter" className="font-semibold underline">Word Counter</Link>, fix capitals with the <Link href="/case-converter" className="font-semibold underline">Case Converter</Link>, and remove extra spaces with the <Link href="/text-cleaner" className="font-semibold underline">Text Cleaner</Link>.
              </p>
            </div>
            <div className="rounded-2xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-5">
              <h3 className="font-bold text-[#052E16]">Debugging code or an API</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                Validate a response in the <Link href="/json-formatter" className="font-semibold underline">JSON Formatter</Link>, read a token with the <Link href="/jwt-decoder" className="font-semibold underline">JWT Decoder</Link>, and try patterns in the <Link href="/regex-tester" className="font-semibold underline">Regex Tester</Link>.
              </p>
            </div>
            <div className="rounded-2xl border-t-4 border-[#14532D] bg-[#F0FDF4] p-5">
              <h3 className="font-bold text-[#052E16]">Publishing a web page</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                Write tags with the <Link href="/meta-tag-generator" className="font-semibold underline">Meta Tag Generator</Link>, preview them in the <Link href="/serp-preview" className="font-semibold underline">SERP Preview</Link>, then build your <Link href="/sitemap-generator" className="font-semibold underline">XML sitemap</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-[#052E16]">
        <div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="font-display text-[28px] font-semibold text-white">Why choose VerdiTools?</h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="rounded-2xl border border-[#166534] bg-[#14532D] p-5">
                  <Icon size={24} aria-hidden="true" className="text-[#4ADE80]" />
                  <h3 className="mt-3 font-display text-[19px] font-semibold text-white">{benefit.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#DCFCE7]">{benefit.description}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/all-tools" className={BTN_BRIGHT}>
              See all {liveTools.length} tools
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="home-mid-banner" />
      </div>

      {/* FAQ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[800px] px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="mb-6 text-center font-display text-[28px] font-semibold text-[#052E16]">
            Frequently asked questions
          </h2>
          <FAQ items={HOME_FAQS} defaultOpenIndex={0} />
        </div>
      </section>
    </main>
  );
}