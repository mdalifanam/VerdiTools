import React, {useMemo, useRef, useState} from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Download,
  Lock,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  analyzeKeywordDensity,
  buildDensityCsv,
  SAMPLE_SEO_TEXT,
  type NgramSize,
} from './keywordDensityUtils';

const NGRAM_TABS: Array<{id: NgramSize; label: string}> = [
  {id: 1, label: '1-Word'},
  {id: 2, label: '2-Word Phrases'},
  {id: 3, label: '3-Word Phrases'},
];

function countQuickWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function KeywordDensity() {
  const [text, setText] = useState('');
  const [targetKeyword, setTargetKeyword] = useState('');
  const [ignoreStopWords, setIgnoreStopWords] = useState(true);
  const [activeTab, setActiveTab] = useState<NgramSize>(1);
  const [snapshot, setSnapshot] = useState<{
    source: string;
    targetKeyword: string;
    ignoreStopWords: boolean;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadDone, setDownloadDone] = useState(false);
  const [emptyHint, setEmptyHint] = useState(false);

  const outputTopRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const liveWords = useMemo(() => countQuickWords(text), [text]);
  const result = useMemo(
    () =>
      snapshot
        ? analyzeKeywordDensity(
            snapshot.source,
            snapshot.targetKeyword,
            snapshot.ignoreStopWords,
          )
        : null,
    [snapshot],
  );

  const hasRun = result !== null;
  const hasChanges =
    hasRun &&
    (text !== snapshot.source ||
      targetKeyword !== snapshot.targetKeyword ||
      ignoreStopWords !== snapshot.ignoreStopWords);

  const activeRows = useMemo(() => {
    if (!result) return [];
    if (activeTab === 2) return result.twoWord;
    if (activeTab === 3) return result.threeWord;
    return result.oneWord;
  }, [result, activeTab]);

  const maxDensity = useMemo(
    () => Math.max(1, ...activeRows.map((r) => r.density)),
    [activeRows],
  );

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

  const handleDownloadCsv = () => {
    if (activeRows.length === 0) return;
    const csv = buildDensityCsv(activeRows);
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `verditools-keyword-density-${activeTab}word.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  const handleAnalyze = () => {
    if (!text.trim()) {
      setEmptyHint(true);
      editorRef.current?.focus();
      return;
    }
    setEmptyHint(false);
    setSnapshot({
      source: text,
      targetKeyword,
      ignoreStopWords,
    });
    requestAnimationFrame(() => {
      outputTopRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  };

  const handleReset = () => {
    setText('');
    setTargetKeyword('');
    setSnapshot(null);
    setEmptyHint(false);
    setCopiedId(null);
    setDownloadDone(false);
    setActiveTab(1);
    setIgnoreStopWords(true);
    requestAnimationFrame(() => editorRef.current?.focus());
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      handleAnalyze();
    }
  };

  const scrollToEditor = () => {
    editorRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    setTimeout(() => editorRef.current?.focus(), 220);
  };

  const targetBadgeClass = (status: 'none' | 'low' | 'natural' | 'high') => {
    if (status === 'natural') return 'bg-[#DCFCE7] text-[#14532D]';
    if (status === 'high') return 'bg-[#FEE2E2] text-[#991B1B]';
    return 'bg-[#FEF3C7] text-[#92400E]';
  };

  const editorCard = (
    <div
      className={`overflow-hidden rounded-2xl border bg-white ${
        hasRun
          ? 'border-[#E5E7EB]'
          : 'border-[#E5E7EB] shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]'
      }`}
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#4B5563]">
          <label htmlFor="kd-editor" className="font-medium text-[#1F2937]">
            {hasRun ? 'Your content (edit & re-analyze)' : 'Paste your article or copy'}
          </label>
          {!text && (
            <>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                ·
              </span>
              <button
                type="button"
                onClick={() => {
                  setText(SAMPLE_SEO_TEXT);
                  setTargetKeyword('keyword density');
                  setEmptyHint(false);
                }}
                className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
              >
                Try sample text
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleReset}
          disabled={!text && !targetKeyword && !hasRun}
          className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Trash2 size={13} aria-hidden="true" />
          <span>Clear</span>
        </button>
      </div>

      {/* Textarea */}
      <textarea
        ref={editorRef}
        id="kd-editor"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          if (emptyHint && event.target.value.trim()) {
            setEmptyHint(false);
          }
        }}
        onKeyDown={handleKeyDown}
        placeholder="Paste your blog post, landing page copy, or draft here..."
        spellCheck
        className={`vt-transition block w-full resize-y border-0 bg-white px-5 py-5 text-[15.5px] leading-[1.7] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#166534]/20 sm:px-7 sm:py-6 ${
          hasRun ? 'min-h-[150px]' : 'min-h-[220px] sm:min-h-[250px]'
        }`}
      />

      {/* Target Keyword & Stop Words Row */}
      <div className="flex flex-col gap-3 border-t border-[#E5E7EB] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <label
            htmlFor="kd-target"
            className="shrink-0 text-xs font-medium text-[#4B5563]"
          >
            Target keyword (optional):
          </label>
          <input
            id="kd-target"
            type="text"
            value={targetKeyword}
            onChange={(e) => setTargetKeyword(e.target.value)}
            placeholder="e.g. keyword density"
            className="vt-transition min-w-[200px] flex-1 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15 sm:max-w-xs"
          />
        </div>

        <button
          type="button"
          aria-pressed={ignoreStopWords}
          onClick={() => setIgnoreStopWords((v) => !v)}
          className={`vt-transition inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
            ignoreStopWords
              ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
              : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#1F2937]'
          }`}
        >
          {ignoreStopWords && (
            <Check size={12} strokeWidth={2.25} aria-hidden="true" />
          )}
          <span>Exclude stop words (the, and, is)</span>
        </button>
      </div>

      {emptyHint && (
        <div
          role="alert"
          className="border-t border-[#FEE2E2] bg-[#FEF2F2]/70 px-5 py-2.5 text-xs font-medium text-[#B91C1C] sm:px-7"
        >
          Please paste some text first, or click &ldquo;Try sample text&rdquo; above.
        </div>
      )}

      {/* Footer Bar */}
      <div className="flex flex-col gap-4 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B7280]">
          <span className="inline-flex items-center gap-1.5">
            <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
            <span>Analyzed locally in your browser</span>
          </span>
          <span aria-hidden="true" className="text-[#D1D5DB]">
            ·
          </span>
          <span className="tabular-nums text-[#374151]">
            {liveWords.toLocaleString()} {liveWords === 1 ? 'word' : 'words'}
          </span>
          {hasChanges && (
            <>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                ·
              </span>
              <span className="font-medium text-[#B45309]">
                Updated — click Re-analyze
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleAnalyze}
          className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#166534] active:scale-[0.98]"
        >
          <span>{hasRun ? 'Re-analyze Density' : 'Analyze Density'}</span>
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  return (
    <div ref={outputTopRef} className="scroll-mt-24 space-y-6">
      {result && (
        <section
          aria-label="Keyword density results"
          className="vt-reveal overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
        >
          {/* Output Header */}
          <div className="flex flex-col gap-4 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <h2 className="font-display text-[26px] font-medium leading-tight tracking-[0.005em] text-[#14532D]">
                Keyword Density Report
              </h2>
              <p className="mt-1 text-sm tabular-nums text-[#4B5563]">
                {result.totalWords.toLocaleString()} total words ·{' '}
                {result.uniqueWords.toLocaleString()} unique words
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => copyText(buildDensityCsv(activeRows), 'csv')}
                disabled={activeRows.length === 0}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#14532D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#166534] disabled:opacity-45"
              >
                {copiedId === 'csv' ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Copied CSV</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copy CSV</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadCsv}
                disabled={activeRows.length === 0}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#BBF7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50 disabled:opacity-45"
              >
                {downloadDone ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download size={14} aria-hidden="true" />
                    <span>Download CSV</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={scrollToEditor}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#1F2937] hover:bg-[#F9FAFB]"
              >
                <ArrowDown size={13} aria-hidden="true" />
                <span>Edit</span>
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

          {/* Optional Target Keyword Highlight */}
          {result.targetSummary && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-white px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">Target Keyword</p>
                <p className="mt-0.5 text-[16px] font-semibold text-[#1F2937]">
                  &ldquo;{result.targetSummary.keyword}&rdquo;
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm tabular-nums text-[#374151]">
                  <strong className="font-semibold text-[#14532D]">
                    {result.targetSummary.count}
                  </strong>{' '}
                  {result.targetSummary.count === 1 ? 'time' : 'times'} ·{' '}
                  <strong className="font-semibold text-[#14532D]">
                    {result.targetSummary.density.toFixed(2)}%
                  </strong>
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${targetBadgeClass(
                    result.targetSummary.status,
                  )}`}
                >
                  {result.targetSummary.label}
                </span>
              </div>
            </div>
          )}

          {/* N-gram Tabs */}
          <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white px-5 py-3 sm:px-7">
            <div
              role="tablist"
              aria-label="Keyword phrase length"
              className="inline-flex items-center gap-1 rounded-lg bg-[#F9FAFB] p-1"
            >
              {NGRAM_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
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
            <span className="hidden text-xs text-[#6B7280] sm:inline">
              Top {activeRows.length} results
            </span>
          </div>

          {/* Results Table */}
          <div className="p-5 sm:p-7">
            {activeRows.length === 0 ? (
              <p className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5 text-center text-sm text-[#6B7280]">
                No matching phrases found for this tab. Try adding more text or turning
                off the stop-word filter.
              </p>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[#E5E7EB]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-[#F9FAFB] text-xs uppercase tracking-[0.05em] text-[#6B7280]">
                    <tr>
                      <th className="px-4 py-3 font-medium">Keyword / Phrase</th>
                      <th className="w-24 px-4 py-3 text-right font-medium">Count</th>
                      <th className="w-44 px-4 py-3 text-right font-medium">Density</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB]">
                    {activeRows.map((row) => {
                      const barPct = Math.min(
                        100,
                        Math.round((row.density / maxDensity) * 100),
                      );
                      return (
                        <tr key={row.phrase} className="hover:bg-[#F9FAFB]/70">
                          <td className="px-4 py-3 font-medium text-[#1F2937]">
                            {row.phrase}
                          </td>
                          <td className="px-4 py-3 text-right tabular-nums text-[#4B5563]">
                            {row.count}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-end gap-3">
                              <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-[#F3F4F6] sm:block">
                                <div
                                  className="h-full rounded-full bg-[#166534]"
                                  style={{width: `${barPct}%`}}
                                />
                              </div>
                              <span className="w-14 text-right font-medium tabular-nums text-[#14532D]">
                                {row.density.toFixed(2)}%
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      )}

      {editorCard}
    </div>
  );
}