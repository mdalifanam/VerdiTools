import {useDeferredValue, useMemo, useRef, useState, type ReactNode} from 'react';
import {ArrowDown, Copy, Download, FileText, Trash2} from 'lucide-react';
import {analyzeText, buildTextReport, SAMPLE_PASSAGE} from './wordCounterUtils';

const BTN =
  'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40';
const BTN_SOLID = `${BTN} bg-[#14532D] text-white shadow-md hover:bg-[#052E16]`;
const BTN_LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-5 shadow-md shadow-[#052E16]/10';
const H3 = 'font-display text-lg font-semibold text-[#052E16]';

function Rows({items}: {items: [string, ReactNode][]}) {
  return (
    <dl className="mt-3 divide-y divide-[#DCFCE7] text-sm">
      {items.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-3 py-2.5">
          <dt className="text-[#374151]">{label}</dt>
          <dd className="text-right font-bold tabular-nums text-[#052E16]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function WordCounter() {
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const reportRef = useRef<HTMLDivElement>(null);
  const deferred = useDeferredValue(text);
  const stats = useMemo(() => analyzeText(deferred), [deferred]);
  const hasText = text.trim().length > 0;

  const flash = (value: string) => {
    setMessage(value);
    setTimeout(() => setMessage(''), 2500);
  };

  const copy = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      flash('Copied');
    } catch {
      flash('Copy failed. Select the text and copy it manually.');
    }
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([buildTextReport(stats, deferred)], {type: 'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-analysis-report.txt';
    link.click();
    URL.revokeObjectURL(url);
    flash('Report downloaded');
  };

  const showReport = () => {
    if (!hasText) {
      flash('Type or paste some text first.');
      editorRef.current?.focus();
      return;
    }
    reportRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white shadow-xl shadow-[#052E16]/15">
        <div className="grid grid-cols-2 gap-px bg-[#166534] sm:grid-cols-4">
          {[
            ['Words', stats.words],
            ['Characters', stats.characters],
            ['Sentences', stats.sentences],
            ['Paragraphs', stats.paragraphs],
          ].map(([label, value]) => (
            <div key={label} className="bg-[#052E16] px-4 py-4 text-center">
              <p className="font-display text-3xl font-semibold tabular-nums text-white sm:text-4xl">{value.toLocaleString()}</p>
              <p className="mt-1 text-xs font-semibold text-[#86EFAC]">{label}</p>
            </div>
          ))}
        </div>

        <label htmlFor="wc-editor" className="sr-only">Enter or paste your text</label>
        <textarea
          ref={editorRef}
          id="wc-editor"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
              e.preventDefault();
              showReport();
            }
          }}
          placeholder="Start typing or paste your text here..."
          spellCheck
          className="block min-h-[280px] w-full resize-y bg-white p-5 text-base leading-relaxed text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50 sm:p-7"
        />

        <div className="flex flex-wrap items-center gap-2 border-t-2 border-[#A7D3B6] bg-[#F0FDF4] p-4">
          <button type="button" onClick={showReport} className={BTN_SOLID}>
            Analyze Text <ArrowDown size={16} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => copy(text)} disabled={!text} className={BTN_LIGHT}>
            <Copy size={16} aria-hidden="true" /> Copy
          </button>
          <button
            type="button"
            onClick={() => {
              setText('');
              editorRef.current?.focus();
            }}
            disabled={!text}
            className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B] hover:bg-[#FEE2E2]`}
          >
            <Trash2 size={16} aria-hidden="true" /> Clear
          </button>
          {!text && (
            <button type="button" onClick={() => setText(SAMPLE_PASSAGE)} className={BTN_LIGHT}>
              <FileText size={16} aria-hidden="true" /> Try sample
            </button>
          )}
          <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
        </div>
      </div>

      <p className="text-center text-sm text-[#374151]">
        Counting is live and happens in your browser. Your text is not uploaded.
      </p>

      {hasText && (
        <div ref={reportRef} className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-[#052E16]">Analysis Results</h2>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => copy(buildTextReport(stats, deferred))} className={BTN_LIGHT}>
                <Copy size={16} aria-hidden="true" /> Copy report
              </button>
              <button type="button" onClick={download} className={BTN_SOLID}>
                <Download size={16} aria-hidden="true" /> Download report
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <section className={CARD}>
              <h3 className={H3}>Time and length</h3>
              <Rows items={[
                ['Reading time', stats.readingTimeLabel],
                ['Speaking time', stats.speakingTimeLabel],
                ['Skimming time', stats.skimmingTimeLabel],
                ['Without spaces', stats.charactersNoSpaces.toLocaleString()],
                ['Lines', stats.lines.toLocaleString()],
                ['Syllables', stats.syllables.toLocaleString()],
              ]} />
            </section>

            <section className={CARD}>
              <h3 className={H3}>Readability</h3>
              <Rows items={[
                ['Reading ease', stats.readability ? `${stats.readability.score} / 100` : 'Needs 5+ words'],
                ['Level', stats.readability?.level ?? '-'],
                ['Audience', stats.readability?.audience ?? '-'],
                ['Avg. sentence', `${stats.averageSentenceLength} words`],
                ['Shortest / longest', `${stats.shortestSentenceWords} / ${stats.longestSentenceWords}`],
                ['Avg. word length', stats.averageWordLength],
              ]} />
            </section>

            <section className={CARD}>
              <h3 className={H3}>Top words</h3>
              <p className="mt-1 text-xs text-[#374151]">
                {stats.uniqueWords.toLocaleString()} unique words ({stats.lexicalVariety}%)
              </p>
              <Rows items={stats.topWords.map((w): [string, string] => [w.word, `${w.count}× · ${w.percentage}%`])} />
              {stats.longestWords.length > 0 && (
                <p className="mt-3 break-words text-xs text-[#374151]">Longest: {stats.longestWords.join(', ')}</p>
              )}
            </section>
          </div>

          <section className={CARD}>
            <h3 className={H3}>Platform and SEO character limits</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {stats.allLimitChecks.map((c) => (
                <div key={c.preset.id}>
                  <p className="text-sm font-bold text-[#052E16]">{c.preset.shortName}</p>
                  <div aria-hidden="true" className="my-2 h-2.5 overflow-hidden rounded-full bg-[#DCFCE7]">
                    <div className={`h-full ${c.isExceeded ? 'bg-[#DC2626]' : 'bg-[#14532D]'}`} style={{width: `${c.percentage}%`}} />
                  </div>
                  <p className={`text-xs tabular-nums ${c.isExceeded ? 'font-bold text-[#B91C1C]' : 'text-[#374151]'}`}>
                    {Math.abs(c.remaining).toLocaleString()} {c.isExceeded ? 'over' : 'left'} of {c.max.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}