import {useEffect} from 'react';
import {
  ArrowRight,
  Calculator,
  Code2,
  FileText,
  Globe,
  Lock,
  Sparkles,
  UserCheck,
  Zap,
} from 'lucide-react';
import {AdPlaceholder} from '../components/AdPlaceholder';
import {FAQ, type FAQItem} from '../components/FAQ';
import {Link} from '../components/Router';
import {SearchBar} from '../components/SearchBar';
import {ToolAppTile} from '../components/ToolAppTile';
import {applyPageSeo} from '../lib/seo';
import {
  getAvailableTools,
  getToolsByCategory,
  TOOL_CATEGORIES,
} from '../lib/tools';

const HOME_FAQS: FAQItem[] = [
  {
    question: 'Are all tools on VerdiTools free to use?',
    answer:
      'Yes. VerdiTools is free to use without subscriptions, trial limits, or paid tiers. Every tool works immediately in your web browser.',
  },
  {
    question: 'Do I need to create an account or sign in?',
    answer:
      'No. Tap any tool and start working right away with no registration, email address, or login required.',
  },
  {
    question: 'Is my data kept private?',
    answer:
      'Yes. Every tool runs locally in your browser using JavaScript. Your text and dates are never uploaded to or stored on a server.',
  },
  {
    question: 'Does VerdiTools work well on phones and tablets?',
    answer:
      'Yes. Every tool opens like a clean, fast app on desktop monitors, laptops, tablets, and mobile phones.',
  },
];

const BENEFITS = [
  {
    title: 'Free to Use',
    description:
      'Open any tool directly in your browser without fees or usage walls.',
    icon: Sparkles,
  },
  {
    title: 'Fast & Simple',
    description:
      'Clean layouts and one-click results help you finish tasks without clutter.',
    icon: Zap,
  },
  {
    title: 'Privacy Friendly',
    description:
      'Everything runs locally on your own device and never leaves your browser.',
    icon: Lock,
  },
  {
    title: 'No Registration',
    description:
      'Start immediately with no account creation or profile setup.',
    icon: UserCheck,
  },
];

const CATEGORY_ICON_MAP = {
  FileText,
  Code2,
  Globe,
  Calculator,
} as const;

export function HomePage() {
  const liveTools = getAvailableTools();

  useEffect(() => {
    applyPageSeo({
      title: 'VerdiTools: Free Online Text, Developer, SEO & Everyday Tools',
      description:
        'Free online tools that run locally in your browser: Word Counter, Case Converter, JSON Formatter, Meta Tag Generator, Age Calculator and more. No sign-up, no uploads.',
      path: '/',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    });
  }, []);

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E5E7EB]/80 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#F0FDF4] opacity-90 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1100px] px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166534]">
            Free Online Tools
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.005em] text-[#14532D]">
            Simple Tools. Better Work.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-[16px] leading-[1.65] text-[#6B7280]">
            Fast, private utilities that open like an app in your browser. Text
            tools, developer utilities, SEO helpers, and everyday calculators with
            no account and no uploads.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <SearchBar placeholder="What tool are you looking for?" />
          </div>
        </div>
      </section>

      {/* App-Launcher Tools Grid */}
      <section className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-[0.005em] text-[#1F2937] sm:text-[30px]">
              Tools
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Tap any tool to launch it directly.
            </p>
          </div>
          <Link
            href="/all-tools"
            className="vt-transition inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#14532D] hover:text-[#166534]"
          >
            <span>All Tools</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
          {liveTools.map((tool) => (
            <ToolAppTile key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Active Categories Only */}
      <section className="border-y border-[#E5E7EB] bg-[#F9FAFB]/60">
        <div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-[0.005em] text-[#1F2937] sm:text-[28px]">
                Categories
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Browse tools by category.
              </p>
            </div>
            <Link
              href="/categories"
              className="vt-transition inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#14532D] hover:text-[#166534]"
            >
              <span>View Categories</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {TOOL_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICON_MAP[category.iconName];
              const count = getToolsByCategory(category.id).length;
              return (
                <Link
                  key={category.id}
                  href={`/categories#${category.id}`}
                  className="vt-card-hover group flex items-center justify-between gap-5 rounded-2xl border border-[#E5E7EB] bg-white p-6 active:scale-[0.98]"
                >
                  <div className="flex items-start gap-4">
                    <div className="vt-transition inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#14532D] group-hover:bg-[#14532D] group-hover:text-white">
                      <Icon size={21} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-[22px] font-medium leading-tight tracking-[0.005em] text-[#1F2937] group-hover:text-[#14532D]">
                        {category.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#6B7280]">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-xs font-medium text-[#14532D] tabular-nums">
                    <span className="hidden sm:inline">
                      {count} {count === 1 ? 'tool' : 'tools'}
                    </span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="vt-transition group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose VerdiTools? */}
      <section className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-medium tracking-[0.005em] text-[#1F2937] sm:text-[28px]">
            Why choose VerdiTools?
          </h2>
          <p className="mt-1.5 text-[15px] text-[#6B7280]">
            Built to stay quiet, reliable, and out of your way.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-8 border-t border-[#E5E7EB] pt-9 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div key={benefit.title}>
                <Icon
                  size={20}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-[#14532D]"
                />
                <h3 className="mt-3.5 font-display text-[19px] font-medium text-[#1F2937]">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <AdPlaceholder slotId="home-mid-banner" />
      </div>

      {/* FAQ Section */}
      <section className="border-t border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-medium tracking-[0.005em] text-[#1F2937] sm:text-[28px]">
                Frequently asked questions
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                Quick answers about how VerdiTools works.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FAQ items={HOME_FAQS} defaultOpenIndex={0} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}