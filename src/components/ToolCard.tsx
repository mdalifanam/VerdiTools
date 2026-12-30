import {
  ArrowLeftRight,
  ArrowRight,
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
  Image,
  Fingerprint,
  FlipHorizontal2,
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

import { getCategoryById, type ToolEntry } from '../lib/tools';
import { Link } from './Router';

const TOOL_ICON_MAP = {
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

interface ToolCardProps {
  tool: ToolEntry;
  variant?: 'featured' | 'compact';
}

export function ToolCard({ tool, variant = 'compact' }: ToolCardProps) {
  const category = getCategoryById(tool.categoryId);
  const Icon = TOOL_ICON_MAP[tool.iconName] ?? FileText;

  if (variant === 'featured') {
    return (
      <article className="vt-card-hover group rounded-2xl border border-[#E5E7EB] bg-white p-7 sm:p-9">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="vt-transition inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#14532D] ring-1 ring-[#DCFCE7] group-hover:bg-[#14532D] group-hover:text-white group-hover:ring-[#14532D]">
              <Icon size={25} strokeWidth={1.75} aria-hidden="true" />
            </div>

            <div className="max-w-xl">
              <p className="text-xs text-[#6B7280]">{category?.name}</p>
              <h3 className="mt-1 font-display text-[28px] font-medium leading-tight tracking-[0.005em] text-[#14532D]">
                {tool.name}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#6B7280]">
                {tool.description}
              </p>
            </div>
          </div>

          <Link
            href={tool.href}
            className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#166534] active:scale-[0.98]"
          >
            <span>Open Tool</span>
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <Link
      href={tool.href}
      className="vt-card-hover group flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 active:scale-[0.98]"
    >
      <div>
        <div className="vt-transition inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#14532D] ring-1 ring-[#DCFCE7] group-hover:bg-[#14532D] group-hover:text-white group-hover:ring-[#14532D]">
          <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
        </div>

        <p className="mt-4 text-xs text-[#6B7280]">{category?.name}</p>

        <h3 className="mt-1 font-display text-xl font-medium tracking-[0.005em] text-[#14532D]">
          {tool.name}
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
          {tool.description}
        </p>
      </div>

      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D]">
        <span>Open</span>
        <ArrowRight
          size={15}
          strokeWidth={1.75}
          aria-hidden="true"
          className="vt-transition group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}