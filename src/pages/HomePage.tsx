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
const BTN_BRIGHT = `${BTN} bg-[#4ADE80] text-[#052E16] hover:bg-[#86EFAC] focus-visible:outline-white`;
const BTN_OUTLINE = `${BTN} border border-white/40 text-white hover:border-white hover:bg-white/10 focus-visible:outline-white`;
const WRAP = 'mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8';
const H2 = 'font-display text-[clamp(1.6rem,3vw,2.1rem)] font-semibold leading-tight';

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
      <section className="bg-[#052E16]">
        <div className={`${WRAP} grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16 lg:py-24`}>
          <div className="min-w-0">
            <h1 className="max-w-2xl font-display text-[clamp(2.2rem,5.5vw,3.8rem)] font-semibold leading-[1.1] text-white">
              Free online tools for text, code and SEO
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#DCFCE7] sm:text-lg">
              {liveTools.length} tools that open instantly in your browser. No account, no payment.
            </p>
            <div className="mt-8 max-w-xl">
              <SearchBar placeholder="Search: word counter, JSON, age..." />
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href="/all-tools" className={BTN_BRIGHT}>
                Browse all tools
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/word-counter" className={BTN_OUTLINE}>
                Count words now
              </Link>
            </div>
          </div>
          <ul aria-label="Quick start" className="grid grid-cols-2 gap-3">
            {QUICK_IDS.map((id) => liveTools.find((t) => t.id === id)).map((tool) => {
              if (!tool) return null;
              const Icon = TOOL_ICON_MAP[tool.iconName] ?? TOOL_ICON_MAP.FileText;
              return (
                <li key={tool.id} className="min-w-0">
                  <Link href={tool.href} className="vt-transition group flex h-full min-h-28 flex-col justify-between gap-4 rounded-2xl bg-white/[0.07] p-4 text-white ring-1 ring-white/15 hover:bg-white hover:text-[#052E16] focus-visible:outline-white sm:min-h-36 sm:p-5">
                    <Icon size={28} aria-hidden="true" className="text-[#4ADE80] group-hover:text-[#166534]" />
                    <span className="text-[15px] font-bold leading-snug">{tool.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Tools */}
      <div className={`${WRAP} py-8 sm:py-12`}>
        <nav aria-label="Jump to category" className="grid grid-cols-2 gap-2 rounded-2xl bg-white p-2 ring-1 ring-[#A7D3B6] lg:grid-cols-4">
          {TOOL_CATEGORIES.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="vt-transition flex min-h-12 items-center justify-center rounded-xl px-3 py-2 text-center text-sm font-bold text-[#052E16] hover:bg-[#14532D] hover:text-white">
              {c.name} ({getToolsByCategory(c.id).length})
            </a>
          ))}
        </nav>

        {TOOL_CATEGORIES.map((c) => (
          <section key={c.id} id={c.id} className="scroll-mt-20 pt-12 sm:pt-16">
            <h2 className={`${H2} text-[#052E16]`}>{c.name}</h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#374151]">{c.description}</p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {getToolsByCategory(c.id).map((tool) => {
                const Icon = TOOL_ICON_MAP[tool.iconName] ?? TOOL_ICON_MAP.FileText;
                return (
                  <li key={tool.id} className="min-w-0">
                    <Link href={tool.href} className="vt-transition group flex h-full items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-[#C6E3D0] hover:shadow-lg hover:shadow-[#052E16]/10 hover:ring-2 hover:ring-[#166534]">
                      <span className="vt-transition flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-bold text-[#052E16]">{tool.name}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-[#4B5563]">{tool.shortLabel}</span>
                      </span>
                      <ArrowRight size={17} aria-hidden="true" className="shrink-0 text-[#166534]" />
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
        <div className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.1rem)] font-semibold text-[#052E16]">Which tool do you need?</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div className="border-t-2 border-[#14532D] pt-4">
              <h3 className="font-bold text-[#052E16]">Writing an essay or post</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                Check length with the <Link href="/word-counter" className="font-semibold underline">Word Counter</Link>, fix capitals with the <Link href="/case-converter" className="font-semibold underline">Case Converter</Link>, and remove extra spaces with the <Link href="/text-cleaner" className="font-semibold underline">Text Cleaner</Link>.
              </p>
            </div>
            <div className="border-t-2 border-[#14532D] pt-4">
              <h3 className="font-bold text-[#052E16]">Debugging code or an API</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                Validate a response in the <Link href="/json-formatter" className="font-semibold underline">JSON Formatter</Link>, read a token with the <Link href="/jwt-decoder" className="font-semibold underline">JWT Decoder</Link>, and try patterns in the <Link href="/regex-tester" className="font-semibold underline">Regex Tester</Link>.
              </p>
            </div>
            <div className="border-t-2 border-[#14532D] pt-4">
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
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.1rem)] font-semibold text-white">Why choose VerdiTools?</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="border-t border-white/20 pt-5">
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
        <div className="mx-auto grid max-w-[1100px] gap-6 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-12 lg:px-8">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.1rem)] leading-tight font-semibold text-[#052E16]">
            Frequently asked questions
          </h2>
          <div className="min-w-0">
            <FAQ items={HOME_FAQS} defaultOpenIndex={0} />
          </div>
        </div>
      </section>
    </main>
  );
}