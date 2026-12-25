import {useMemo, useState} from 'react';
import {Check, Copy, Download, Lock, Trash2} from 'lucide-react';
import {
  getMarkdownStats,
  renderMarkdownToHtml,
  SAMPLE_MARKDOWN_TEXT,
} from './markdownEditorUtils';

type ViewMode = 'split' | 'edit' | 'preview';

export function MarkdownEditor() {
  const [markdown, setMarkdown] = useState(SAMPLE_MARKDOWN_TEXT);
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadDone, setDownloadDone] = useState(false);

  const htmlOutput = useMemo(() => renderMarkdownToHtml(markdown), [markdown]);
  const stats = useMemo(() => getMarkdownStats(markdown), [markdown]);

  const copyText = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        setCopiedId(id);
        setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
      } catch {
        setCopiedId(null);
      }
    }
  };

  const handleDownload = () => {
    if (!markdown) return;
    const blob = new Blob([markdown], {type: 'text/markdown;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-document.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Editor view mode"
            className="inline-flex items-center gap-1 rounded-lg bg-white p-1 ring-1 ring-[#E5E7EB]"
          >
            {(
              [
                {id: 'split', label: 'Split'},
                {id: 'edit', label: 'Write'},
                {id: 'preview', label: 'Preview'},
              ] as const
            ).map((tab) => {
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setViewMode(tab.id)}
                  className={`vt-transition rounded-md px-2.5 py-1 text-xs font-medium ${
                    active
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#6B7280] hover:text-[#1F2937]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {!markdown && (
            <button
              type="button"
              onClick={() => setMarkdown(SAMPLE_MARKDOWN_TEXT)}
              className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
            >
              Load sample
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => copyText(markdown, 'md')}
            disabled={!markdown}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {copiedId === 'md' ? (
              <>
                <Check size={13} aria-hidden="true" className="text-[#166534]" />
                <span>Copied MD</span>
              </>
            ) : (
              <>
                <Copy size={13} aria-hidden="true" />
                <span>Copy MD</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => copyText(htmlOutput, 'html')}
            disabled={!markdown}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#14532D] px-3 py-1 text-xs font-medium text-white hover:bg-[#166534] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {copiedId === 'html' ? (
              <>
                <Check size={13} aria-hidden="true" />
                <span>Copied HTML</span>
              </>
            ) : (
              <>
                <Copy size={13} aria-hidden="true" />
                <span>Copy HTML</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={!markdown}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#BBF7D0] bg-white px-2.5 py-1 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {downloadDone ? (
              <>
                <Check size={13} aria-hidden="true" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Download size={13} aria-hidden="true" />
                <span>Download .md</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMarkdown('');
              setCopiedId(null);
            }}
            disabled={!markdown}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Trash2 size={13} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Editor & Live Preview Panes */}
      <div
        className={`grid grid-cols-1 divide-y divide-[#E5E7EB] ${
          viewMode === 'split' ? 'md:grid-cols-2 md:divide-x md:divide-y-0' : ''
        }`}
      >
        {viewMode !== 'preview' && (
          <div>
            <label
              htmlFor="md-editor"
              className="block border-b border-[#E5E7EB] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#6B7280]"
            >
              Markdown
            </label>
            <textarea
              id="md-editor"
              value={markdown}
              onChange={(event) => setMarkdown(event.target.value)}
              placeholder="# Start writing Markdown here..."
              spellCheck
              className="vt-transition block min-h-[420px] w-full resize-y border-0 bg-white p-5 font-mono text-[14px] leading-[1.7] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#166534]/20"
            />
          </div>
        )}

        {viewMode !== 'edit' && (
          <div>
            <div className="border-b border-[#E5E7EB] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#6B7280]">
              Live Preview
            </div>
            <div
              className="min-h-[420px] max-h-[640px] overflow-auto bg-[#F9FAFB]/40 p-5 text-[15px] text-[#1F2937] sm:p-6"
              dangerouslySetInnerHTML={{
                __html:
                  htmlOutput ||
                  '<p class="text-sm text-[#9CA3AF]">Your live preview will appear here...</p>',
              }}
            />
          </div>
        )}
      </div>

      {/* Footer Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-3.5 text-xs text-[#6B7280] sm:px-6">
        <span className="inline-flex items-center gap-1.5">
          <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
          <span>Rendered locally in your browser. No uploads.</span>
        </span>
        <span className="tabular-nums text-[#374151]">
          {stats.words.toLocaleString()} {stats.words === 1 ? 'word' : 'words'} ·{' '}
          {stats.characters.toLocaleString()} chars · {stats.lines.toLocaleString()}{' '}
          {stats.lines === 1 ? 'line' : 'lines'}
        </span>
      </div>
    </div>
  );
}