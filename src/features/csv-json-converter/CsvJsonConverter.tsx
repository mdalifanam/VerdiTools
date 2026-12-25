import React, {useMemo, useRef, useState} from 'react';
import {
  AlertCircle,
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
  convertCsvJson,
  SAMPLE_CSV_TEXT,
  SAMPLE_JSON_TEXT,
  type CsvJsonMode,
} from './csvJsonUtils';

const MODE_OPTIONS: Array<{id: CsvJsonMode; label: string}> = [
  {id: 'csv-to-json', label: 'CSV → JSON'},
  {id: 'json-to-csv', label: 'JSON → CSV'},
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function CsvJsonConverter() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<CsvJsonMode>('csv-to-json');
  const [autoType, setAutoType] = useState(true);
  const [snapshot, setSnapshot] = useState<{
    source: string;
    mode: CsvJsonMode;
    autoType: boolean;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadDone, setDownloadDone] = useState(false);
  const [emptyHint, setEmptyHint] = useState(false);

  const outputTopRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const result = useMemo(
    () =>
      snapshot
        ? convertCsvJson(snapshot.source, snapshot.mode, snapshot.autoType)
        : null,
    [snapshot],
  );

  const hasRun = result !== null;
  const hasChanges =
    hasRun &&
    (text !== snapshot.source ||
      mode !== snapshot.mode ||
      autoType !== snapshot.autoType);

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
    if (!result || !result.valid || !snapshot) return;
    const isJsonOutput = snapshot.mode === 'csv-to-json';
    const blob = new Blob([result.output], {
      type: isJsonOutput
        ? 'application/json;charset=utf-8'
        : 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = isJsonOutput
      ? 'verditools-converted.json'
      : 'verditools-converted.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  const handleRun = () => {
    if (!text.trim()) {
      setEmptyHint(true);
      editorRef.current?.focus();
      return;
    }
    setEmptyHint(false);
    setSnapshot({source: text, mode, autoType});
    requestAnimationFrame(() => {
      outputTopRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  };

  const handleReset = () => {
    setText('');
    setSnapshot(null);
    setEmptyHint(false);
    setCopiedId(null);
    setDownloadDone(false);
    setMode('csv-to-json');
    setAutoType(true);
    requestAnimationFrame(() => editorRef.current?.focus());
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      handleRun();
    }
  };

  const scrollToEditor = () => {
    editorRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    setTimeout(() => editorRef.current?.focus(), 220);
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
          <label htmlFor="cj-editor" className="font-medium text-[#1F2937]">
            {mode === 'csv-to-json' ? 'Paste your CSV' : 'Paste your JSON'}
          </label>
          {!text && (
            <>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                ·
              </span>
              <button
                type="button"
                onClick={() => {
                  setText(
                    mode === 'csv-to-json' ? SAMPLE_CSV_TEXT : SAMPLE_JSON_TEXT,
                  );
                  setEmptyHint(false);
                }}
                className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
              >
                {mode === 'csv-to-json' ? 'Try sample CSV' : 'Try sample JSON'}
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
            disabled={!text && !hasRun}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Trash2 size={13} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Textarea */}
      <textarea
        ref={editorRef}
        id="cj-editor"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          if (emptyHint && event.target.value.trim()) {
            setEmptyHint(false);
          }
        }}
        onKeyDown={handleKeyDown}
        placeholder={
          mode === 'csv-to-json'
            ? 'name,role,city\nAlif,Developer,Rangpur'
            : '[{"name": "Alif", "role": "Developer"}]'
        }
        spellCheck={false}
        className={`vt-transition block w-full resize-y border-0 bg-white px-5 py-5 font-mono text-[14px] leading-[1.65] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#166534]/20 sm:px-7 sm:py-6 ${
          hasRun ? 'min-h-[150px]' : 'min-h-[220px] sm:min-h-[250px]'
        }`}
      />

      {/* Mode Selector */}
      <div className="flex flex-wrap items-center gap-2 border-t border-[#E5E7EB] bg-white px-5 py-3.5 sm:px-7">
        {MODE_OPTIONS.map((item) => {
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setMode(item.id)}
              className={`vt-transition min-h-8 rounded-lg border px-3 py-1 text-xs font-medium ${
                active
                  ? 'border-[#14532D] bg-[#14532D] text-white'
                  : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]'
              }`}
            >
              {item.label}
            </button>
          );
        })}

        {mode === 'csv-to-json' && (
          <button
            type="button"
            aria-pressed={autoType}
            onClick={() => setAutoType((v) => !v)}
            className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
              autoType
                ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
                : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#1F2937]'
            }`}
          >
            {autoType && <Check size={12} strokeWidth={2.25} aria-hidden="true" />}
            <span>Detect numbers &amp; booleans</span>
          </button>
        )}
      </div>

      {emptyHint && (
        <div
          role="alert"
          className="border-t border-[#FEE2E2] bg-[#FEF2F2]/70 px-5 py-2.5 text-xs font-medium text-[#B91C1C] sm:px-7"
        >
          Please paste some data first, or click the sample link above.
        </div>
      )}

      {/* Footer Bar */}
      <div className="flex flex-col gap-4 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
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
                Updated — click again to refresh
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleRun}
          className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#166534] active:scale-[0.98]"
        >
          <span>
            {mode === 'csv-to-json' ? 'Convert to JSON' : 'Convert to CSV'}
          </span>
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  return (
    <div ref={outputTopRef} className="scroll-mt-24 space-y-6">
      {result && snapshot && (
        <section
          aria-label="Converted output"
          className={`vt-reveal overflow-hidden rounded-2xl border bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)] ${
            result.valid ? 'border-[#BBF7D0]/80' : 'border-[#FECACA]'
          }`}
        >
          {result.valid ? (
            <>
              <div className="flex flex-col gap-4 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div>
                  <h2 className="font-display text-[26px] font-medium leading-tight tracking-[0.005em] text-[#14532D]">
                    {snapshot.mode === 'csv-to-json' ? 'JSON Output' : 'CSV Output'}
                  </h2>
                  <p className="mt-1 text-sm tabular-nums text-[#4B5563]">
                    {result.rowCount.toLocaleString()}{' '}
                    {result.rowCount === 1 ? 'row' : 'rows'} ·{' '}
                    {result.columnCount.toLocaleString()}{' '}
                    {result.columnCount === 1 ? 'column' : 'columns'} ·{' '}
                    {formatBytes(result.outputBytes)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(result.output, 'output')}
                    className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#14532D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#166534]"
                  >
                    {copiedId === 'output' ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>Copy</span>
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
                        <span>
                          {snapshot.mode === 'csv-to-json'
                            ? 'Download JSON'
                            : 'Download CSV'}
                        </span>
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

              <div className="p-5 sm:p-7">
                <pre className="max-h-[460px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 font-mono text-[13.5px] leading-[1.65] text-[#1F2937]">
                  {result.output}
                </pre>
              </div>
            </>
          ) : (
            <div role="alert" className="bg-[#FEF2F2]/70 p-5 sm:p-7">
              <div className="flex items-start gap-3">
                <AlertCircle
                  size={20}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#B91C1C]"
                />
                <div>
                  <h2 className="font-display text-xl font-medium text-[#991B1B]">
                    Could Not Convert Input
                  </h2>
                  <p className="mt-1 font-mono text-sm text-[#7F1D1D]">
                    {result.error}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {editorCard}
    </div>
  );
}