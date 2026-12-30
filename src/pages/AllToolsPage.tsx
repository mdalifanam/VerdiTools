import {useEffect, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {Breadcrumb} from '../components/Breadcrumb';
import {Link} from '../components/Router';
import {TOOL_ICON_MAP} from '../components/ToolAppTile';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';
import {getAvailableTools, TOOL_CATEGORIES, type ToolCategoryId} from '../lib/tools';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]';

export function AllToolsPage() {
  const [category, setCategory] = useState<'all' | ToolCategoryId>('all');
  const [query, setQuery] = useState('');
  const allTools = getAvailableTools();
  const words = query.trim().toLowerCase().split(/\s+/);
  const tools = allTools.filter((tool) => {
    if (category !== 'all' && tool.categoryId !== category) return false;
    const haystack = [tool.name, tool.shortLabel, tool.description, ...tool.keywords].join(' ').toLowerCase();
    return words.every((word) => haystack.includes(word));
  });

  useEffect(() => {
    applyPageSeo({
      title: 'All Free Online Tools | VerdiTools',
      description: 'Browse all free VerdiTools: text, developer, SEO and everyday tools that work in your browser. No account needed.',
      path: '/all-tools',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: getAvailableTools().map((tool, i) => ({'@type': 'ListItem', position: i + 1, name: tool.name, url: `${SITE_CONFIG.url}${tool.href}`})),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
            {'@type': 'ListItem', position: 2, name: 'All Tools', item: `${SITE_CONFIG.url}/all-tools`},
          ],
        },
      ],
    });
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <section className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'All Tools'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">All Free Online Tools</h1>
        <p className="mt-3 text-[#374151]">{allTools.length} tools. Search or pick a category.</p>

        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tools: json, word, sitemap..." aria-label="Search tools" className="mt-6 min-h-14 w-full rounded-2xl border-2 border-[#14532D] bg-white px-5 text-base text-[#111827] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50" />

        <div role="group" aria-label="Category" className="mt-4 flex flex-wrap gap-2">
          {[{id: 'all' as const, name: 'All'}, ...TOOL_CATEGORIES].map((c) => (
            <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)} className={`${BTN} ${category === c.id ? 'bg-[#14532D] text-white' : 'border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]'}`}>
              {c.name}
            </button>
          ))}
        </div>

        <p role="status" className="sr-only">{tools.length} tools shown</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const Icon = TOOL_ICON_MAP[tool.iconName] ?? TOOL_ICON_MAP.FileText;
            return (
              <li key={tool.id}>
                <Link href={tool.href} className="vt-transition group flex h-full items-center gap-3 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 shadow-md hover:border-[#14532D] hover:shadow-xl">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#14532D] text-white"><Icon size={22} aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-bold text-[#052E16]">{tool.name}</span>
                    <span className="block text-sm text-[#374151]">{tool.shortLabel}</span>
                  </span>
                  <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-[#14532D]" />
                </Link>
              </li>
            );
          })}
        </ul>

        {tools.length === 0 && (
          <div className="mt-6 rounded-2xl border-2 border-[#A7D3B6] bg-white p-8 text-center">
            <p className="font-bold text-[#052E16]">No tool found.</p>
            <button type="button" onClick={() => { setQuery(''); setCategory('all'); }} className={`${BTN} mt-3 bg-[#14532D] text-white`}>Show all tools</button>
          </div>
        )}
      </section>
    </main>
  );
}