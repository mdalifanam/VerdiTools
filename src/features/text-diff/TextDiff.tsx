import React, {useMemo, useRef, useState} from 'react';
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  Check,
  Copy,
  Download,
  Lock,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  buildDiffPlainText,
  compareTexts,
  DEFAULT_DIFF_OPTIONS,
  SAMPLE_CHANGED_TEXT,
  SAMPLE_ORIGINAL_TEXT,
  type DiffMode,
  type DiffOptions,
} from './textDiffUtils';

export function TextDiff() {
  const [originalText, setOriginalText] = useState('');
  const [changedText, setChangedText] = useState('');
  const [options, setOptions] = useState<DiffOptions>(DEFAULT_DIFF_OPTIONS);
  const [snapshot, setSnapshot] = useState<{
    original: string;
    changed: string;
    options: DiffOptions;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadDone, setDownloadDone] = useState(false);
  const [emptyHint, setEmptyHint] = useState(false);

  const outputTopRef = useRef<HTMLDivElement>(null);
  const originalRef = useRef<HTMLTextAreaElement>(null);

  const result = useMemo(
    () =>
      snapshot
        ? compareTexts(snapshot.original, snapshot.changed, snapshot.options)
        : null,
    [snapshot],
  );

  const hasCompared = result !== null;
  const hasChanges =
    hasCompared &&
    (originalText !== snapshot.original ||
      changedText !== snapshot.changed ||
      JSON.stringify(options) !== JSON.stringify(snapshot.options));

  const setMode = (mode: DiffMode) => {
    setOptions((prev) => ({...prev, mode}));
  };

  const toggleOption = (key: 'ignoreCase' | 'ignoreSpaces') => {
    setOptions((prev) => ({...prev, [key]: !prev[key]}));
  };

  const handleSwap = () => {
    setOriginalText(changedText);
    setChangedText(originalText);
  };

  const handleSample = () => {
    setOriginalText(SAMPLE_ORIGINAL_TEXT);
    setChangedText(SAMPLE_CHANGED_TEXT);
    setEmptyHint(false);
  };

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
    if (!result || !snapshot) return;
    const content = buildDiffPlainText(result, snapshot.options.mode);
    const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-text-diff.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  const handleCompare = () => {
    if (!originalText.trim() && !changedText.trim()) {
      setEmptyHint(true);
      originalRef.current?.focus();
      return;
    }
    setEmptyHint(false);
    setSnapshot({
      original: originalText,
      changed: changedText,
      options: {...options},
    });
    requestAnimationFrame(() => {
      outputTopRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  };

  const handleReset = () => {
    setOriginalText('');
    setChangedText('');
    setSnapshot(null);
    setEmptyHint(false);
    setCopiedId(null);
    setDownloadDone(false);
    setOptions(DEFAULT_DIFF_OPTIONS);
    requestAnimationFrame(() => originalRef.current?.focus());
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      handleCompare();
    }
  };

  const scrollToEditor = () => {
    originalRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    setTimeout(() => originalRef.current?.focus(), 220);
  };

  const editorCard = (
    <div
      className={`overflow-hidden rounded-2xl border bg-white ${
        hasCompared
          ? 'border-[#E5E7EB]'
          : 'border-[#E5E7EB] shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]'
      }`}
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#4B5563]">
          <span className="font-medium text-[#1F2937]">
            {hasCompared ? 'Edit texts & re-compare' : 'Paste two texts to compare'}
          </span>
          {!originalText && !changedText && (
            <>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                ·
              </span>
              <button
                type="button"
                onClick={handleSample}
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
            onClick={handleSwap}
            disabled={!originalText && !changedText}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ArrowLeftRight size={13} aria-hidden="true" />
            <span>Swap</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={!originalText && !changedText && !hasCompared}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Trash2 size={13} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Dual Textareas */}
      <div className="grid grid-cols-1 divide-y divide-[#E5E7EB] md:grid-cols-2 md:divide-x md:divide-y-0">
        <div>
          <label
            htmlFor="td-original"
            className="block border-b border-[#E5E7EB] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#6B7280] sm:px-6"
          >
            Original Text
          </label>
          <textarea
            ref={originalRef}
            id="td-original"
            value={originalText}
            onChange={(event) => {
              setOriginalText(event.target.value);
              if (emptyHint) setEmptyHint(false);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Paste the original version here..."
            spellCheck={false}
            className={`vt-transition block w-full resize-y border-0 bg-white px-5 py-4 text-[15px] leading-[1.7] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#166534]/20 sm:px-6 ${
              hasCompared ? 'min-h-[150px]' : 'min-h-[210px] sm:min-h-[240px]'
            }`}
          />
        </div>

        <div>
          <label
            htmlFor="td-changed"
            className="block border-b border-[#E5E7EB] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#6B7280] sm:px-6"
          >
            Changed Text
          </label>
          <textarea
            id="td-changed"
            value={changedText}
            onChange={(event) => {
              setChangedText(event.target.value);
              if (emptyHint) setEmptyHint(false);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Paste the updated version here..."
            spellCheck={false}
            className={`vt-transition block w-full resize-y border-0 bg-white px-5 py-4 text-[15px] leading-[1.7] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#166534]/20 sm:px-6 ${
              hasCompared ? 'min-h-[150px]' : 'min-h-[210px] sm:min-h-[240px]'
            }`}
          />
        </div>
      </div>

      {/* Simple Mode & Toggle Bar */}
      <div className="flex flex-wrap items-center gap-2 border-t border-[#E5E7EB] bg-white px-5 py-3.5 sm:px-6">
        <div
          role="group"
          aria-label="Compare mode"
          className="inline-flex items-center gap-1 rounded-lg bg-[#F9FAFB] p-1"
        >
          {(
            [
              {id: 'words', label: 'By words'},
              {id: 'lines', label: 'By lines'},
            ] as const
          ).map((item) => {
            const active = options.mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(item.id)}
                className={`vt-transition rounded-md px-3 py-1 text-xs font-medium ${
                  active
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#6B7280] hover:text-[#1F2937]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={options.ignoreCase}
          onClick={() => toggleOption('ignoreCase')}
          className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
            options.ignoreCase
              ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
              : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#1F2937]'
          }`}
        >
          {options.ignoreCase && <Check size={12} strokeWidth={2.25} aria-hidden="true" />}
          <span>Ignore case</span>
        </button>

        <button
          type="button"
          aria-pressed={options.ignoreSpaces}
          onClick={() => toggleOption('ignoreSpaces')}
          className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
            options.ignoreSpaces
              ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
              : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#1F2937]'
          }`}
        >
          {options.ignoreSpaces && <Check size={12} strokeWidth={2.25} aria-hidden="true" />}
          <span>Ignore extra spaces</span>
        </button>
      </div>

      {emptyHint && (
        <div
          role="alert"
          className="border-t border-[#FEE2E2] bg-[#FEF2F2]/70 px-5 py-2.5 text-xs font-medium text-[#B91C1C] sm:px-6"
        >
          Please paste text in at least one box, or click &ldquo;Try sample text&rdquo;
          above.
        </div>
      )}

      {/* Footer Bar */}
      <div className="flex flex-col gap-4 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B7280]">
          <span className="inline-flex items-center gap-1.5">
            <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
            <span>Processed locally in your browser</span>
          </span>
          {hasChanges && (
            <>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                ·
              </span>
              <span className="font-medium text-[#B45309]">
                Updated — click Re-compare
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleCompare}
          className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#166534] active:scale-[0.98]"
        >
          <span>{hasCompared ? 'Re-compare Text' : 'Compare Text'}</span>
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  return (
    <div ref={outputTopRef} className="scroll-mt-24 space-y-6">
      {result && snapshot && (
        <section
          aria-label="Text comparison result"
          className="vt-reveal overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
        >
          {/* Output Header */}
          <div className="flex flex-col gap-4 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <h2 className="font-display text-[26px] font-medium leading-tight tracking-[0.005em] text-[#14532D]">
                Comparison Result
              </h2>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-sm tabular-nums text-[#4B5563]">
                {result.isIdentical ? (
                  <span className="font-medium text-[#166534]">
                    Both texts are identical
                  </span>
                ) : (
                  <>
                    <span className="rounded bg-[#DCFCE7] px-2 py-0.5 text-xs font-medium text-[#14532D]">
                      +{result.additions} added
                    </span>
                    <span className="rounded bg-[#FEE2E2] px-2 py-0.5 text-xs font-medium text-[#991B1B]">
                      −{result.removals} removed
                    </span>
                    <span className="text-xs text-[#6B7280]">
                      ({snapshot.options.mode === 'lines' ? 'line' : 'word'} diff)
                    </span>
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    buildDiffPlainText(result, snapshot.options.mode),
                    'diff',
                  )
                }
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#14532D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#166534]"
              >
                {copiedId === 'diff' ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copy Diff</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownload}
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
                <span>New</span>
              </button>
            </div>
          </div>

          {/* Highlighted Diff View */}
          <div className="p-5 sm:p-7">
            {snapshot.options.mode === 'words' ? (
              <div className="max-h-[460px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 font-sans text-[15px] leading-[1.8] text-[#1F2937]">
                {result.parts.map((part, idx) => {
                  if (part.type === 'added') {
                    return (
                      <ins
                        key={idx}
                        className="rounded bg-[#DCFCE7] px-0.5 text-[#14532D] no-underline"
                      >
                        {part.value}
                      </ins>
                    );
                  }
                  if (part.type === 'removed') {
                    return (
                      <del
                        key={idx}
                        className="rounded bg-[#FEE2E2] px-0.5 text-[#991B1B] line-through"
                      >
                        {part.value}
                      </del>
                    );
                  }
                  return <span key={idx}>{part.value}</span>;
                })}
              </div>
            ) : (
              <div className="max-h-[460px] overflow-auto divide-y divide-[#E5E7EB]/60 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] font-sans text-[14px] leading-[1.65]">
                {result.parts.map((part, idx) => {
                  const rowClass =
                    part.type === 'added'
                      ? 'bg-[#DCFCE7]/60 text-[#14532D]'
                      : part.type === 'removed'
                        ? 'bg-[#FEE2E2]/70 text-[#991B1B]'
                        : 'bg-white text-[#1F2937]';
                  const marker =
                    part.type === 'added' ? '+' : part.type === 'removed' ? '−' : ' ';
                  return (
                    <div key={idx} className={`flex gap-3 px-4 py-1.5 ${rowClass}`}>
                      <span
                        aria-hidden="true"
                        className="w-4 shrink-0 select-none font-mono font-semibold opacity-75"
                      >
                        {marker}
                      </span>
                      <span className="min-w-0 whitespace-pre-wrap break-words">
                        {part.value || ' '}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {editorCard}
    </div>
  );
}