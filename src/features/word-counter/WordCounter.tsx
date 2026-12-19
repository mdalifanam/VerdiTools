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
  analyzeText,
  buildTextReport,
  SAMPLE_PASSAGE,
} from './wordCounterUtils';

export function WordCounter() {
  const [text, setText] = useState('');
  const [analyzedText, setAnalyzedText] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'text' | 'report' | 'error'>('idle');
  const [downloadDone, setDownloadDone] = useState<'idle' | 'text' | 'report'>('idle');
  const [emptyHint, setEmptyHint] = useState(false);

  const outputTopRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const liveStats = useMemo(() => analyzeText(text), [text]);
  const reportStats = useMemo(
    () => (analyzedText !== null ? analyzeText(analyzedText) : null),
    [analyzedText],
  );

  const hasAnalyzed = analyzedText !== null && reportStats !== null;
  const hasUnanalyzedChanges = hasAnalyzed && text !== analyzedText;

  const copyString = async (content: string, kind: 'text' | 'report') => {
    try {
      await navigator.clipboard.writeText(content);
      setCopyStatus(kind);
      setTimeout(() => setCopyStatus('idle'), 2000);
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = content;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        setCopyStatus(kind);
        setTimeout(() => setCopyStatus('idle'), 2000);
      } catch {
        setCopyStatus('error');
        setTimeout(() => setCopyStatus('idle'), 2500);
      }
    }
  };

  const downloadFile = (
    content: string,
    filename: string,
    kind: 'text' | 'report',
  ) => {
    const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(kind);
    setTimeout(() => setDownloadDone('idle'), 2000);
  };

  const handleAnalyze = () => {
    if (!text.trim()) {
      setEmptyHint(true);
      editorRef.current?.focus();
      return;
    }
    setEmptyHint(false);
    setAnalyzedText(text);
    requestAnimationFrame(() => {
      outputTopRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      handleAnalyze();
    }
  };

  const handleReset = () => {
    setText('');
    setAnalyzedText(null);
    setEmptyHint(false);
    setCopyStatus('idle');
    setDownloadDone('idle');
    requestAnimationFrame(() => {
      editorRef.current?.focus();
    });
  };

  const scrollToEditor = () => {
    editorRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    setTimeout(() => editorRef.current?.focus(), 220);
  };

  const coreStatItems = reportStats
    ? [
        {label: 'Words', value: reportStats.words.toLocaleString(), emphasis: true},
        {label: 'Characters', value: reportStats.characters.toLocaleString(), emphasis: true},
        {
          label: 'Without spaces',
          value: reportStats.charactersNoSpaces.toLocaleString(),
          emphasis: false,
        },
        {label: 'Sentences', value: reportStats.sentences.toLocaleString(), emphasis: false},
        {label: 'Paragraphs', value: reportStats.paragraphs.toLocaleString(), emphasis: false},
        {label: 'Lines', value: reportStats.lines.toLocaleString(), emphasis: false},
        {label: 'Reading time', value: reportStats.readingTimeLabel, emphasis: false},
        {label: 'Speaking time', value: reportStats.speakingTimeLabel, emphasis: false},
      ]
    : [];

  const maxTopCount =
    reportStats && reportStats.topWords.length > 0
      ? reportStats.topWords[0].count
      : 1;

  const editorCard = (
    <div
      className={`overflow-hidden rounded-2xl border bg-white ${
        hasAnalyzed
          ? 'border-[#E5E7EB]'
          : 'border-[#E5E7EB] shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]'
      }`}
    >
      {/* Editor Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#4B5563]">
          <label htmlFor="wc-editor" className="font-medium text-[#1F2937]">
            {hasAnalyzed ? 'Your text (edit & re-analyze)' : 'Enter or paste your text'}
          </label>
          {!text && (
            <>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                ·
              </span>
              <button
                type="button"
                onClick={() => {
                  setText(SAMPLE_PASSAGE);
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
            onClick={() => copyString(text, 'text')}
            disabled={!text}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {copyStatus === 'text' ? (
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
            onClick={() => downloadFile(text, 'verditools-text.txt', 'text')}
            disabled={!text}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {downloadDone === 'text' ? (
              <>
                <Check size={13} aria-hidden="true" className="text-[#166534]" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Download size={13} aria-hidden="true" />
                <span>TXT</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={!text && !hasAnalyzed}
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
        id="wc-editor"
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
          hasAnalyzed ? 'min-h-[180px]' : 'min-h-[260px] sm:min-h-[300px]'
        }`}
      />

      {emptyHint && (
        <div
          role="alert"
          className="border-t border-[#FEE2E2] bg-[#FEF2F2]/70 px-5 py-2.5 text-xs font-medium text-[#B91C1C] sm:px-7"
        >
          Please type or paste some text first, or click &ldquo;Try sample text&rdquo;
          above to see a full breakdown.
        </div>
      )}

      {/* Action Footer */}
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
          {hasUnanalyzedChanges && (
            <>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                ·
              </span>
              <span className="font-medium text-[#B45309]">
                Text updated — click Re-analyze
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleAnalyze}
          className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#166534] active:scale-[0.98]"
        >
          <span>{hasAnalyzed ? 'Re-analyze Text' : 'Analyze Text'}</span>
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  return (
    <div ref={outputTopRef} className="scroll-mt-24 space-y-6">
      {/* When analyzed: rich Output Report appears prominently on top, input moves neatly below */}
      {hasAnalyzed && reportStats && (
        <section
          aria-label="Text analysis report"
          className="vt-reveal overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
        >
          {/* Report Header */}
          <div className="flex flex-col gap-4 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <h2 className="font-display text-[26px] font-medium leading-tight tracking-[0.005em] text-[#14532D]">
                Analysis Results
              </h2>
              <p className="mt-1 text-sm text-[#4B5563] tabular-nums">
                {reportStats.words.toLocaleString()} words ·{' '}
                {reportStats.sentences.toLocaleString()}{' '}
                {reportStats.sentences === 1 ? 'sentence' : 'sentences'} ·{' '}
                {reportStats.readingTimeLabel} read ·{' '}
                {reportStats.uniqueWords.toLocaleString()} unique words
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  copyString(buildTextReport(reportStats, analyzedText), 'report')
                }
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#BBF7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50"
              >
                {copyStatus === 'report' ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Report copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copy report</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  downloadFile(
                    buildTextReport(reportStats, analyzedText),
                    'verditools-analysis-report.txt',
                    'report',
                  )
                }
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#BBF7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50"
              >
                {downloadDone === 'report' ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download size={14} aria-hidden="true" />
                    <span>Download report</span>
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

          {/* 1. Core Statistics Grid */}
          <div className="grid grid-cols-2 border-b border-[#E5E7EB] lg:grid-cols-4">
            {coreStatItems.map((item, index) => (
              <div
                key={item.label}
                className={`border-[#E5E7EB] px-5 py-5 sm:px-7 sm:py-6 ${
                  index % 2 === 0 ? 'border-r' : ''
                } ${index !== 3 && index !== 7 ? 'lg:border-r' : 'lg:border-r-0'} ${
                  index < 6 ? 'border-b' : ''
                } ${index >= 4 && index < 6 ? 'lg:border-b-0' : ''}`}
              >
                <p className="text-xs font-medium text-[#6B7280]">{item.label}</p>
                <p
                  className={`mt-1.5 font-display tabular-nums leading-none tracking-[0.005em] ${
                    item.emphasis
                      ? 'text-[38px] font-medium text-[#14532D] sm:text-[42px]'
                      : 'text-[28px] font-medium text-[#1F2937] sm:text-[32px]'
                  }`}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* 2. Readability & Pacing + Vocabulary & Frequent Words */}
          <div className="grid grid-cols-1 divide-y divide-[#E5E7EB] border-b border-[#E5E7EB] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {/* Readability & Structure */}
            <div className="px-5 py-6 sm:px-7 sm:py-7">
              <h3 className="font-display text-[19px] font-medium tracking-[0.005em] text-[#1F2937]">
                Readability &amp; Sentence Structure
              </h3>

              {reportStats.readability ? (
                <div className="mt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-3xl font-medium tabular-nums text-[#14532D]">
                      {reportStats.readability.score}
                      <span className="text-base font-normal text-[#6B7280]"> / 100</span>
                    </span>
                    <span className="text-xs font-medium text-[#166534]">
                      {reportStats.readability.level}
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
                    <div
                      className="vt-transition h-full rounded-full bg-[#14532D]"
                      style={{width: `${reportStats.readability.score}%`}}
                    />
                  </div>
                  <p className="mt-2 text-xs text-[#6B7280]">
                    Flesch Reading Ease · {reportStats.readability.audience}
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-sm text-[#6B7280]">
                  Enter at least 5 words to estimate reading ease.
                </p>
              )}

              <dl className="mt-6 divide-y divide-[#F3F4F6] border-t border-[#F3F4F6] text-sm">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#6B7280]">Skimming time (320 WPM)</dt>
                  <dd className="font-medium tabular-nums text-[#1F2937]">
                    {reportStats.skimmingTimeLabel}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#6B7280]">Estimated syllables</dt>
                  <dd className="font-medium tabular-nums text-[#1F2937]">
                    {reportStats.syllables.toLocaleString()}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#6B7280]">Avg. sentence length</dt>
                  <dd className="font-medium tabular-nums text-[#1F2937]">
                    {reportStats.averageSentenceLength} words
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#6B7280]">Shortest / longest sentence</dt>
                  <dd className="font-medium tabular-nums text-[#1F2937]">
                    {reportStats.shortestSentenceWords} /{' '}
                    {reportStats.longestSentenceWords} words
                  </dd>
                </div>
              </dl>
            </div>

            {/* Vocabulary & Top Repeated Words */}
            <div className="px-5 py-6 sm:px-7 sm:py-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-[19px] font-medium tracking-[0.005em] text-[#1F2937]">
                  Vocabulary &amp; Top Words
                </h3>
                <span className="text-xs text-[#6B7280] tabular-nums">
                  {reportStats.lexicalVariety}% unique words
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4 border-b border-[#F3F4F6] pb-5">
                <div>
                  <p className="text-xs text-[#6B7280]">Unique words</p>
                  <p className="mt-1 font-display text-2xl font-medium tabular-nums text-[#1F2937]">
                    {reportStats.uniqueWords.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Avg. word len.</p>
                  <p className="mt-1 font-display text-2xl font-medium tabular-nums text-[#1F2937]">
                    {reportStats.averageWordLength}
                    <span className="ml-0.5 font-sans text-xs font-normal text-[#6B7280]">
                      ch
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Word variety</p>
                  <p className="mt-1 font-display text-2xl font-medium tabular-nums text-[#14532D]">
                    {reportStats.lexicalVariety}%
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs font-medium text-[#6B7280]">
                  Most frequently used words (stop words excluded)
                </p>
                {reportStats.topWords.length === 0 ? (
                  <p className="mt-2.5 text-sm text-[#6B7280]">
                    No repeated meaningful words found yet.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2.5">
                    {reportStats.topWords.map((item) => (
                      <li key={item.word} className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-[#1F2937]">{item.word}</span>
                          <span className="tabular-nums text-xs text-[#6B7280]">
                            {item.count}× · {item.percentage}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
                          <div
                            className="h-full rounded-full bg-[#166534]/80"
                            style={{
                              width: `${Math.max(8, Math.round((item.count / maxTopCount) * 100))}%`,
                            }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {reportStats.longestWords.length > 0 && (
                <p className="mt-5 border-t border-[#F3F4F6] pt-3.5 text-xs text-[#6B7280]">
                  Longest words:{' '}
                  <span className="font-medium text-[#1F2937]">
                    {reportStats.longestWords.join(', ')}
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* 3. All Platform Character Limits at Once */}
          <div className="px-5 py-6 sm:px-7 sm:py-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-[19px] font-medium tracking-[0.005em] text-[#1F2937]">
                Platform &amp; SEO Character Limits
              </h3>
              <p className="text-xs text-[#6B7280]">
                Checked automatically against your{' '}
                <span className="font-medium tabular-nums text-[#1F2937]">
                  {reportStats.characters.toLocaleString()}
                </span>{' '}
                characters
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {reportStats.allLimitChecks.map((check) => {
                const isWarning = !check.isExceeded && check.percentage >= 85;
                return (
                  <div key={check.preset.id} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-medium text-[#1F2937]">
                        {check.preset.shortName}
                      </span>
                      <span className="tabular-nums text-xs text-[#6B7280]">
                        {check.current.toLocaleString()} / {check.max.toLocaleString()}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={check.max}
                      aria-valuenow={Math.min(check.current, check.max)}
                      aria-label={`${check.preset.shortName} character usage`}
                      className="h-2 w-full overflow-hidden rounded-full bg-[#F3F4F6]"
                    >
                      <div
                        className={`vt-transition h-full rounded-full ${
                          check.isExceeded
                            ? 'bg-[#DC2626]'
                            : isWarning
                              ? 'bg-[#D97706]'
                              : 'bg-[#14532D]'
                        }`}
                        style={{width: `${check.percentage}%`}}
                      />
                    </div>
                    <p
                      className={`inline-flex items-center gap-1 text-xs tabular-nums ${
                        check.isExceeded
                          ? 'font-medium text-[#B91C1C]'
                          : isWarning
                            ? 'font-medium text-[#B45309]'
                            : 'text-[#166534]'
                      }`}
                    >
                      {check.isExceeded && (
                        <AlertCircle size={12} aria-hidden="true" className="shrink-0" />
                      )}
                      <span>
                        {check.isExceeded
                          ? `${Math.abs(check.remaining).toLocaleString()} over limit`
                          : `${check.remaining.toLocaleString()} remaining`}
                      </span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Editor: prominent at top initially, moves cleanly below once analyzed */}
      {editorCard}

      {/* Compact preview hint before analyzing */}
      {!hasAnalyzed && (
        <p className="text-center text-xs text-[#6B7280]">
          One click reveals core counts, readability score, reading &amp; speaking
          times, top repeated words, sentence structure, and 5 SEO/social limits at
          once. Press <span className="font-medium text-[#1F2937]">Ctrl+Enter</span> to
          analyze quickly.
        </p>
      )}
    </div>
  );
}
