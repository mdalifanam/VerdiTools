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
  cleanText,
  DEFAULT_CLEANER_OPTIONS,
  SAMPLE_MESSY_TEXT,
  type TextCleanerOptions,
} from './textCleanerUtils';

const OPTION_LIST: Array<{key: keyof TextCleanerOptions; label: string}> = [
  {key: 'removeExtraSpaces', label: 'Remove extra spaces'},
  {key: 'removeBlankLines', label: 'Remove blank lines'},
  {key: 'removeLineBreaks', label: 'Join all lines'},
  {key: 'removeDuplicateLines', label: 'Remove duplicate lines'},
  {key: 'removeHtmlTags', label: 'Remove HTML tags'},
  {key: 'fixSmartQuotes', label: 'Fix smart quotes'},
];

function countQuickStats(text: string) {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  return {words, characters: text.length};
}

export function TextCleaner() {
  const [text, setText] = useState('');
  const [options, setOptions] = useState<TextCleanerOptions>(DEFAULT_CLEANER_OPTIONS);
  const [snapshot, setSnapshot] = useState<{
    source: string;
    options: TextCleanerOptions;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadDone, setDownloadDone] = useState(false);
  const [emptyHint, setEmptyHint] = useState(false);

  const outputTopRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const liveStats = useMemo(() => countQuickStats(text), [text]);
  const result = useMemo(
    () => (snapshot ? cleanText(snapshot.source, snapshot.options) : null),
    [snapshot],
  );

  const hasCleaned = result !== null;
  const hasChanges =
    hasCleaned &&
    (text !== snapshot.source ||
      JSON.stringify(options) !== JSON.stringify(snapshot.options));

  const toggleOption = (key: keyof TextCleanerOptions) => {
    setOptions((prev) => ({...prev, [key]: !prev[key]}));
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
    if (!result) return;
    const blob = new Blob([result.output], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-cleaned-text.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  const handleClean = () => {
    if (!text.trim()) {
      setEmptyHint(true);
      editorRef.current?.focus();
      return;
    }
    setEmptyHint(false);
    setSnapshot({source: text, options: {...options}});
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
    setOptions(DEFAULT_CLEANER_OPTIONS);
    requestAnimationFrame(() => editorRef.current?.focus());
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      handleClean();
    }
  };

  const scrollToEditor = () => {
    editorRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    setTimeout(() => editorRef.current?.focus(), 220);
  };

  const editorCard = (
    <div
      className={`overflow-hidden rounded-2xl border bg-white ${
        hasCleaned
          ? 'border-[#E5E7EB]'
          : 'border-[#E5E7EB] shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]'
      }`}
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#4B5563]">
          <label htmlFor="tc-editor" className="font-medium text-[#1F2937]">
            {hasCleaned ? 'Your text (edit & re-clean)' : 'Enter or paste your text'}
          </label>
          {!text && (
            <>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                ·
              </span>
              <button
                type="button"
                onClick={() => {
                  setText(SAMPLE_MESSY_TEXT);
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
            disabled={!text && !hasCleaned}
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
        id="tc-editor"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          if (emptyHint && event.target.value.trim()) {
            setEmptyHint(false);
          }
        }}
        onKeyDown={handleKeyDown}
        placeholder="Paste messy text here..."
        spellCheck={false}
        className={`vt-transition block w-full resize-y border-0 bg-white px-5 py-5 text-[16px] leading-[1.7] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#166534]/20 sm:px-7 sm:py-6 ${
          hasCleaned ? 'min-h-[140px]' : 'min-h-[220px] sm:min-h-[250px]'
        }`}
      />

      {/* Simple Toggle Pills */}
      <div className="border-t border-[#E5E7EB] bg-white px-5 py-3.5 sm:px-7">
        <div className="flex flex-wrap gap-2">
          {OPTION_LIST.map((item) => {
            const active = options[item.key];
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={active}
                onClick={() => toggleOption(item.key)}
                className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                  active
                    ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
                    : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#1F2937]'
                }`}
              >
                {active && <Check size={12} strokeWidth={2.25} aria-hidden="true" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {emptyHint && (
        <div
          role="alert"
          className="border-t border-[#FEE2E2] bg-[#FEF2F2]/70 px-5 py-2.5 text-xs font-medium text-[#B91C1C] sm:px-7"
        >
          Please type or paste some text first, or click &ldquo;Try sample text&rdquo;
          above.
        </div>
      )}

      {/* Footer Bar */}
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
          {hasChanges && (
            <>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                ·
              </span>
              <span className="font-medium text-[#B45309]">
                Updated — click Re-clean
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleClean}
          className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#166534] active:scale-[0.98]"
        >
          <span>{hasCleaned ? 'Re-clean Text' : 'Clean Text'}</span>
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  return (
    <div ref={outputTopRef} className="scroll-mt-24 space-y-6">
      {result && (
        <section
          aria-label="Cleaned text result"
          className="vt-reveal overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
        >
          {/* Output Header */}
          <div className="flex flex-col gap-4 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <h2 className="font-display text-[26px] font-medium leading-tight tracking-[0.005em] text-[#14532D]">
                Cleaned Text
              </h2>
              <p className="mt-1 text-sm tabular-nums text-[#4B5563]">
                {result.cleanedWords.toLocaleString()} words ·{' '}
                {result.cleanedChars.toLocaleString()} characters
                {result.charsRemoved > 0 && (
                  <> ({result.charsRemoved.toLocaleString()} removed)</>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => copyText(result.output, 'cleaned')}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#14532D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#166534]"
              >
                {copiedId === 'cleaned' ? (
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

          {/* Output Body */}
          <div className="p-5 sm:p-7">
            <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 font-sans text-[15px] leading-[1.7] text-[#1F2937]">
              {result.output || 'Your cleaned text is empty.'}
            </pre>
          </div>
        </section>
      )}

      {editorCard}
    </div>
  );
}