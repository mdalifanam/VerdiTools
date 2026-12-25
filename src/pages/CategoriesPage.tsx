import {useEffect} from 'react';
import {Calculator, Code2, FileText, Globe} from 'lucide-react';
import {Breadcrumb} from '../components/Breadcrumb';
import {ToolAppTile} from '../components/ToolAppTile';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';
import {getToolsByCategory, TOOL_CATEGORIES} from '../lib/tools';

const CATEGORY_ICON_MAP = {
  FileText,
  Code2,
  Globe,
  Calculator,
} as const;

export function CategoriesPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Categories — VerdiTools',
      description:
        'Explore VerdiTools organized by category: Text Tools, Developer Tools, SEO Tools, and Calculators.',
      path: '/categories',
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
            name: 'Categories',
            item: `${SITE_CONFIG.url}/categories`,
          },
        ],
      },
    });
  }, []);

  return (
    <main className="bg-white">
      <section className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumb
          items={[
            {label: 'Home', href: '/'},
            {label: 'Categories'},
          ]}
        />

        <h1 className="font-display text-[clamp(2.25rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.005em] text-[#14532D]">
          Categories
        </h1>
        <p className="mt-2 text-[15px] text-[#6B7280]">
          Browse tools grouped by what you need to get done.
        </p>

        <div className="mt-12 space-y-14">
          {TOOL_CATEGORIES.map((category) => {
            const tools = getToolsByCategory(category.id);
            const Icon = CATEGORY_ICON_MAP[category.iconName];

            return (
              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-24 border-t border-[#E5E7EB] pt-9"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#14532D]">
                      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-medium tracking-[0.005em] text-[#1F2937]">
                        {category.name}
                      </h2>
                      <p className="mt-0.5 text-sm text-[#6B7280]">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs font-medium text-[#6B7280] tabular-nums">
                    {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4">
                  {tools.map((tool) => (
                    <ToolAppTile key={tool.id} tool={tool} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}