import {
  ArrowLeftRight,
  ArrowUpDown,
  BarChart2,
  Binary,
  Blocks,
  Bot,
  Braces,
  CalendarClock,
  CaseSensitive,
  FileCode,
  FileCode2,
  FileDiff,
  FilePenLine,
  FileText,
  Fingerprint,
  FlipHorizontal2,
  Image,
  KeyRound,
  Link as LinkIcon,
  Link2,
  Network,
  Palette,
  Regex,
  Search,
  Share2,
  Sparkles,
  Table2,
  Tags,
  Terminal,
} from 'lucide-react';

import type { ToolEntry } from '../lib/tools';
import { Link } from './Router';

export const TOOL_ICON_MAP = {
  Image,
  FileText,
  CaseSensitive,
  CalendarClock,
  Sparkles,
  ArrowUpDown,
  FileDiff,
  FlipHorizontal2,
  Braces,
  FileCode,
  Palette,
  Terminal,
  Binary,
  Link2,
  FileCode2,
  Table2,
  Fingerprint,
  Regex,
  KeyRound,
  FilePenLine,
  Tags,
  Search,
  Bot,
  Network,
  BarChart2,
  Blocks,
  Share2,
  ArrowLeftRight,
  Link: LinkIcon,
} as const;

interface ToolAppTileProps {
  tool: ToolEntry;
  showSubtitle?: boolean;
}

export function ToolAppTile({ tool, showSubtitle = true }: ToolAppTileProps) {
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
        <p className="mt-1 text-xs text-[#6B7280]">
          {tool.shortLabel}
        </p>
      )}
    </Link>
  );
}