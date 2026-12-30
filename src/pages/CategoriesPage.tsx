import {useEffect} from 'react';
import {Calculator, Code2, FileText, Globe, Image} from 'lucide-react';
import {Breadcrumb} from '../components/Breadcrumb';
import {Link} from '../components/Router';
import {applyPageSeo} from '../lib/seo';
import {SITE_CONFIG} from '../lib/site';
import {getToolsByCategory, TOOL_CATEGORIES} from '../lib/tools';

const ICONS = {FileText, Code2, Globe, Calculator, Image} as const;

export function CategoriesPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Tool Categories: Text, Developer, SEO & More | VerdiTools',
      description: 'Find free online tools by category: text, developer, SEO and everyday tools.',
      path: '/categories',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Categories', item: `${SITE_CONFIG.url}/categories`},
        ],
      },
    });
    // Jump to the category named in the address, such as /categories#seo
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <main className="bg-[#E8F3EC]">
      <section className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumb items={[{label: 'Home', href: '/'}, {label: 'Categories'}]} />
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[#052E16]">Tool Categories</h1>
        <p className="mt-3 text-[#374151]">Pick the kind of job you need to do.</p>

        <div className="mt-8 space-y-6">
          {TOOL_CATEGORIES.map((category) => {
            const Icon = ICONS[category.iconName];
            const tools = getToolsByCategory(category.id);
            return (
              <section key={category.id} id={category.id} className="scroll-mt-24 overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white shadow-md">
                <div className="flex items-center gap-4 bg-[#052E16] p-5 text-white">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4ADE80] text-[#052E16]"><Icon size={24} aria-hidden="true" /></span>
                  <div>
                    <h2 className="font-display text-xl font-semibold">{category.name} ({tools.length})</h2>
                    <p className="text-sm text-[#DCFCE7]">{category.description}</p>
                  </div>
                </div>
                <ul className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
                  {tools.map((tool) => (
                    <li key={tool.id}>
                      <Link href={tool.href} className="vt-transition flex h-full min-h-14 flex-col justify-center rounded-xl border-2 border-[#A7D3B6] px-4 py-3 hover:border-[#14532D] hover:bg-[#DCFCE7]">
                        <span className="text-[15px] font-bold text-[#052E16]">{tool.name}</span>
                        <span className="text-sm text-[#374151]">{tool.shortLabel}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}