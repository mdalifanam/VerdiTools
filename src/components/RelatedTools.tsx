import {ArrowRight} from 'lucide-react';
import {getAvailableTools} from '../lib/tools';
import {Link} from './Router';

interface RelatedToolsProps {
  currentHref: string;
}

/**
 * Internal-linking block shown under every tool page.
 * It lists the other live tools with keyword-rich anchor text.
 * Automatically grows when you add a new tool to TOOLS_REGISTRY.
 */
export function RelatedTools({currentHref}: RelatedToolsProps) {
  const others = getAvailableTools().filter((tool) => tool.href !== currentHref);
  if (others.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="related-tools-heading"
      className="border-t border-[#E5E7EB] bg-[#F9FAFB]/60"
    >
      <div className="mx-auto max-w-[820px] px-4 py-12 sm:px-6 lg:px-8">
        <h2
          id="related-tools-heading"
          className="font-display text-[24px] font-medium tracking-[0.005em] text-[#14532D]"
        >
          More free tools
        </h2>
        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {others.map((tool) => (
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