import {useEffect, useMemo, useState} from 'react';
import {Search, X} from 'lucide-react';
import {Breadcrumb} from '../components/Breadcrumb';
import {ToolAppTile} from '../components/ToolAppTile';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';
import {
  getAvailableTools,
  TOOL_CATEGORIES,
  type ToolCategoryId,
} from '../lib/tools';

type FilterId = 'all' | ToolCategoryId;

export function AllToolsPage() {
  const [activeCategory, setActiveCategory] = useState<FilterId>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    applyPageSeo({
      title: 'All Tools — VerdiTools',
      description:
        'Browse all free online tools on VerdiTools. Open Word Counter, Case Converter, and Age Calculator instantly in your browser.',
      path: '/all-tools',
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
            name: 'All Tools',
            item: `${SITE_CONFIG.url}/all-tools`,
          },
        ],
      },
    });
  }, []);

  const allTools = getAvailableTools();

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allTools.filter((tool) => {
      const matchesCat =
        activeCategory === 'all' || tool.categoryId === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return [tool.name, tool.shortLabel, tool.description, ...tool.keywords]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [allTools, activeCategory, query]);

  return (
    <main className="bg-white">
      <section className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumb
          items={[
            {label: 'Home', href: '/'},
            {label: 'All Tools'},
          ]}
        />

        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.005em] text-[#14532D]">
              All Tools
            </h1>
            <p className="mt-2 text-[15px] text-[#6B7280]">
              Tap any tool to open it. Everything runs free right in your browser.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter tools..."
              aria-label="Filter tools"
              className="vt-transition h-10 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-9 text-sm text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#166534] focus:outline-none focus:ring-4 focus:ring-[#DCFCE7]/70"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#6B7280] hover:text-[#1F2937]"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Clean interactive category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter by category"
          className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F9FAFB] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`vt-transition whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium ${
              activeCategory === 'all'
                ? 'bg-white text-[#14532D] shadow-sm'
                : 'text-[#6B7280] hover:text-[#1F2937]'
            }`}
          >
            All ({allTools.length})
          </button>
          {TOOL_CATEGORIES.map((category) => {
            const count = allTools.filter((t) => t.categoryId === category.id).length;
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category.id)}
                className={`vt-transition whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium ${
                  active
                    ? 'bg-white text-[#14532D] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1F2937]'
                }`}
              >
                {category.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Android-style app grid */}
        {filteredTools.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB]/60 px-6 py-12 text-center">
            <p className="text-sm text-[#6B7280]">
              No tools match &ldquo;{query.trim()}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
              }}
              className="vt-transition mt-3 text-sm font-medium text-[#14532D] underline underline-offset-4 hover:text-[#166534]"
            >
              Show all tools
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4">
            {filteredTools.map((tool) => (
              <ToolAppTile key={tool.id} tool={tool} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
