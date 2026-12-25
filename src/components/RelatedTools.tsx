import {ArrowRight} from 'lucide-react';
import {getAvailableTools} from '../lib/tools';
import {Link} from './Router';

interface RelatedToolsProps {
  currentHref: string;
}

/**
 * Internal-linking block shown under every tool page.
 * Prioritizes tools in the same category and caps the list at 6 items
 * so pages stay clean as the tool catalog grows.
 */
export function RelatedTools({currentHref}: RelatedToolsProps) {
  const all = getAvailableTools();
  const current = all.find((tool) => tool.href === currentHref);
  const others = all.filter((tool) => tool.href !== currentHref);

  if (others.length === 0) {
    return null;
  }

  const sameCategory = current
    ? others.filter((tool) => tool.categoryId === current.categoryId)
    : [];
  const otherCategories = current
    ? others.filter((tool) => tool.categoryId !== current.categoryId)
    : others;

  const related = [...sameCategory, ...otherCategories].slice(0, 6);

  return (
    <section
      aria-labelledby="related-tools-heading"
      className="border-t border-[#E5E7EB] bg-[#F9FAFB]/60"
    >
      <div className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <h2
            id="related-tools-heading"
            className="font-display text-[24px] font-medium tracking-[0.005em] text-[#14532D]"
          >
            More free tools
          </h2>
          <Link
            href="/all-tools"
            className="vt-transition inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[#14532D] hover:text-[#166534]"
          >
            <span>View all</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {related.map((tool) => (
            <li key={tool.id}>
              <Link
                href={tool.href}
                className="vt-card-hover group flex h-full items-start justify-between gap-4 rounded-xl border border-[#E5E7EB] bg-white p-4"
              >
                <span>
                  <span className="block font-display text-[19px] font-medium text-[#1F2937] group-hover:text-[#14532D]">
                    Free Online {tool.name}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#6B7280]">
                    {tool.description}
                  </span>
                </span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="mt-1.5 shrink-0 text-[#14532D]"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}