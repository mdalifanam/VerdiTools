import React, {useMemo, useRef, useState} from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Download,
  Lock,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  buildCaseReport,
  convertAllCases,
  SAMPLE_CASE_TEXT,
  type CaseFormatGroup,
} from './caseConverterUtils';

type FilterView = 'all' | CaseFormatGroup;

function countQuickStats(text: string) {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const characters = text.length;
  return {words, characters};
}

export function CaseConverter() {
  const [text, setText] = useState('');
  const [convertedSource, setConvertedSource] = useState<string | null>(null);
  const [filterView, setFilterView] = useState<FilterView>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadDone, setDownloadDone] = useState(false);
  const [emptyHint, setEmptyHint] = useState(false);

  const outputTopRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const liveStats = useMemo(() => countQuickStats(text), [text]);
  const allResults = useMemo(
    () => (convertedSource !== null ? convertAllCases(convertedSource) : []),
    [convertedSource],
  );
  const visibleResults = useMemo(() => {
    if (filterView === 'all') return allResults;
    return allResults.filter((item) => item.group === filterView);
  }, [allResults, filterView]);

  const hasConverted = convertedSource !== null;
  const hasUnconvertedChanges = hasConverted && text !== convertedSource;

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

  const handleDownloadAll = () => {
    if (!convertedSource) return;
    const report = buildCaseReport(allResults, convertedSource);
    const blob = new Blob([report], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-case-converted.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  const handleConvert = () => {
    if (!text.trim()) {
      setEmptyHint(true);
      editorRef.current?.focus();
      return;
    }
    setEmptyHint(false);
    setConvertedSource(text);
    requestAnimationFrame(() => {
      outputTopRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  };

  const handleUseResult = (value: string) => {
    setText(value);
    setConvertedSource(value);
    setEmptyHint(false);
  };

  const handleReset = () => {
    setText('');
    setConvertedSource(null);
    setEmptyHint(false);
    setCopiedId(null);
    setDownloadDone(false);
    setFilterView('all');
    requestAnimationFrame(() => editorRef.current?.focus());
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      handleConvert();
    }
  };

  const scrollToEditor = () => {
    editorRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    setTimeout(() => editorRef.current?.focus(), 220);
  };

  const editorCard = (
    <div
      className={`overflow-hidden rounded-2xl border bg-white ${
        hasConverted
          ? 'border-[#E5E7EB]'
          : 'border-[#E5E7EB] shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#4B5563]">
          <label htmlFor="cc-editor" className="font-medium text-[#1F2937]">
            {hasConverted ? 'Your text (edit & re-convert)' : 'Enter or paste your text'}
          </label>
          {!text && (
            <>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                ·
              </span>
              <button
                type="button"
                onClick={() => {
                  setText(SAMPLE_CASE_TEXT);
                  setEmptyHint(false);
                }}
                className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
              >
                Try sample text
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => copyText(text, 'original')}
            disabled={!text}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {copiedId === 'original' ? (
              <>
                <Check size={13} aria-hidden="true" className="text-[#166534]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={13} aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={!text && !hasConverted}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Trash2 size={13} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <textarea
        ref={editorRef}
        id="cc-editor"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          if (emptyHint && event.target.value.trim()) {
            setEmptyHint(false);
          }
        }}
        onKeyDown={handleKeyDown}
        placeholder="Start typing or paste your text here..."
        spellCheck
        className={`vt-transition block w-full resize-y border-0 bg-white px-5 py-5 text-[16px] leading-[1.7] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-inset focus:ring-2 focus:ring-[#166534]/20 sm:px-7 sm:py-6 ${
          hasConverted ? 'min-h-[140px]' : 'min-h-[220px] sm:min-h-[260px]'
        }`}
      />

      {emptyHint && (
        <div
          role="alert"
          className="border-t border-[#FEE2E2] bg-[#FEF2F2]/70 px-5 py-2.5 text-xs font-medium text-[#B91C1C] sm:px-7"
        >
          Please type or paste some text first, or click &ldquo;Try sample text&rdquo;
          above to convert into all 12 formats at once.
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B7280]">
          <span className="inline-flex items-center gap-1.5">
            <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
            <span>Processed locally in your browser</span>
          </span>
          <span aria-hidden="true" className="text-[#D1D5DB]">
            ·
          </span>
          <span className="tabular-nums text-[#374151]">
            {liveStats.words.toLocaleString()} {liveStats.words === 1 ? 'word' : 'words'}
            {' · '}
            {liveStats.characters.toLocaleString()}{' '}
            {liveStats.characters === 1 ? 'character' : 'characters'}
          </span>
          {hasUnconvertedChanges && (
            <>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                ·
              </span>
              <span className="font-medium text-[#B45309]">
                Text updated — click Re-convert
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleConvert}
          className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#166534] active:scale-[0.98]"
        >
          <span>{hasConverted ? 'Re-convert Text' : 'Convert Text'}</span>
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  return (
    <div ref={outputTopRef} className="scroll-mt-24 space-y-6">
      {hasConverted && (
        <section
          aria-label="Converted text formats"
          className="vt-reveal overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
        >
          {/* Output Header */}
          <div className="flex flex-col gap-4 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <h2 className="font-display text-[26px] font-medium leading-tight tracking-[0.005em] text-[#14532D]">
                Converted Results
              </h2>
              <p className="mt-1 text-sm text-[#4B5563] tabular-nums">
                {allResults.length} formats generated from your text
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  copyText(buildCaseReport(allResults, convertedSource), 'all')
                }
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#BBF7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50"
              >
                {copiedId === 'all' ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>All copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copy all</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadAll}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#BBF7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50"
              >
                {downloadDone ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download size={14} aria-hidden="true" />
                    <span>Download TXT</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={scrollToEditor}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#1F2937] hover:bg-[#F9FAFB]"
              >
                <ArrowDown size={13} aria-hidden="true" />
                <span>Edit text</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#6B7280] hover:text-[#1F2937]"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>New text</span>
              </button>
            </div>
          </div>

          {/* Interactive Filter Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white px-5 py-3 sm:px-7">
            <div
              role="tablist"
              aria-label="Filter case formats"
              className="inline-flex items-center gap-1 rounded-lg bg-[#F9FAFB] p-1"
            >
              {(
                [
                  {id: 'all', label: 'All formats'},
                  {id: 'writing', label: 'Writing'},
                  {id: 'developer', label: 'Developer'},
                ] as const
              ).map((tab) => {
                const active = filterView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilterView(tab.id)}
                    className={`vt-transition whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ${
                      active
                        ? 'bg-white text-[#14532D] shadow-sm'
                        : 'text-[#6B7280] hover:text-[#1F2937]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="hidden text-xs text-[#6B7280] tabular-nums sm:inline">
              Showing {visibleResults.length} formats
            </span>
          </div>

          {/* Format Rows */}
          <ul className="divide-y divide-[#E5E7EB]">
            {visibleResults.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <li
                  key={item.id}
                  className="px-5 py-5 transition-colors hover:bg-[#F9FAFB]/60 sm:px-7"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h3 className="font-display text-[19px] font-medium tracking-[0.005em] text-[#14532D]">
                        {item.label}
                      </h3>
                      <span className="text-xs text-[#6B7280]" aria-hidden="true">
                        ·
                      </span>
                      <p className="text-xs text-[#6B7280]">{item.description}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleUseResult(item.output)}
                        title="Replace input text with this format"
                        className="vt-transition inline-flex min-h-8 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:bg-[#F0FDF4] hover:text-[#14532D]"
                      >
                        <ArrowUp size={13} aria-hidden="true" />
                        <span>Use as input</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => copyText(item.output, item.id)}
                        className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
                      >
                        {isCopied ? (
                          <>
                            <Check
                              size={13}
                              aria-hidden="true"
                              className="text-[#166534]"
                            />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <p
                    className={`mt-3 whitespace-pre-wrap break-words rounded-xl border border-[#F3F4F6] bg-[#F9FAFB] px-4 py-3 text-[15px] leading-relaxed text-[#1F2937] ${
                      item.group === 'developer' ? 'font-mono text-[14px]' : ''
                    }`}
                  >
                    {item.output || '(empty)'}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {editorCard}

      {!hasConverted && (
        <p className="text-center text-xs text-[#6B7280]">
          One click converts your text into 12 formats at once — Sentence case, Title
          Case, upper, lower, Capitalized, inverse, alternating, camelCase, PascalCase,
          snake_case, kebab-case, and CONSTANT_CASE.
        </p>
      )}
    </div>
  );
}
