import {CalendarClock, CaseSensitive, FileText} from 'lucide-react';
import type {ToolEntry} from '../lib/tools';
import {Link} from './Router';

const TOOL_ICON_MAP = {
  FileText,
  CaseSensitive,
  CalendarClock,
} as const;

interface ToolAppTileProps {
  tool: ToolEntry;
  showSubtitle?: boolean;
}

/**
 * Clean Android/iOS app-launcher style tile:
 * rounded icon surface + crisp tool title (+ optional compact 2-3 word hint).
 * Clicking opens the dedicated tool page directly.
 */
export function ToolAppTile({tool, showSubtitle = true}: ToolAppTileProps) {
  const Icon = TOOL_ICON_MAP[tool.iconName] ?? FileText;

  return (
    <Link
      href={tool.href}
      aria-label={`Open ${tool.name}`}
      className="vt-card-hover group flex flex-col items-center rounded-2xl border border-[#E5E7EB] bg-white px-5 py-7 text-center active:scale-[0.97] sm:px-6 sm:py-8"
    >
      <div className="vt-transition flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#F0FDF4] text-[#14532D] ring-1 ring-[#DCFCE7] group-hover:bg-[#14532D] group-hover:text-white group-hover:ring-[#14532D]">
        <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
      </div>

      <h3 className="mt-4 font-display text-[21px] font-medium leading-tight tracking-[0.005em] text-[#1F2937] group-hover:text-[#14532D]">
        {tool.name}
      </h3>

      {showSubtitle && (
        <p className="mt-1 text-xs text-[#6B7280]">{tool.shortLabel}</p>
      )}
    </Link>
  );
}
