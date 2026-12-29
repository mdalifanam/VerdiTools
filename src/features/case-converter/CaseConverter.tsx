import {useDeferredValue, useMemo, useRef, useState} from 'react';
import {ArrowDown, Check, Copy, Download, FileText, Trash2} from 'lucide-react';
import {buildCaseReport, convertAllCases, SAMPLE_CASE_TEXT, type CaseFormatGroup} from './caseConverterUtils';

const BTN =
  'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40';
const BTN_SOLID = `${BTN} bg-[#14532D] text-white shadow-md hover:bg-[#052E16]`;
const BTN_LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;

const FILTERS: {id: 'all' | CaseFormatGroup; label: string}[] = [
  {id: 'all', label: 'All cases'},
  {id: 'writing', label: 'Writing'},
  {id: 'developer', label: 'Developer'},
];

export function CaseConverter() {
  const [text, setText] = useState('');
  const [filter, setFilter] = useState<'all' | CaseFormatGroup>('all');
  const [copied, setCopied] = useState('');
  const [message, setMessage] = useState('');
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const deferred = useDeferredValue(text);
  const results = useMemo(() => convertAllCases(deferred), [deferred]);
  const hasText = text.trim().length > 0;
  const words = hasText ? text.trim().split(/\s+/).length : 0;

  const copy = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the text and copy it manually.');
    }
    setTimeout(() => {
      setCopied('');
      setMessage('');
    }, 2000);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([buildCaseReport(results, deferred)], {type: 'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-case-converted.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  const showResults = () => {
    if (!hasText) {
      setMessage('Type or paste some text first.');
      editorRef.current?.focus();
      return;
    }
    resultsRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white shadow-xl shadow-[#052E16]/15">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#052E16] px-5 py-3 text-white">
          <label htmlFor="cc-editor" className="font-semibold">Enter or paste your text</label>
          <span className="text-sm font-semibold tabular-nums text-[#86EFAC]">
            {words.toLocaleString()} words · {text.length.toLocaleString()} characters
          </span>
        </div>
        <textarea
          ref={editorRef}
          id="cc-editor"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setMessage('');
          }}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
              e.preventDefault();
              showResults();
            }
          }}
          placeholder="Start typing or paste your text here..."
          className="block min-h-[240px] w-full resize-y bg-white p-5 text-base leading-relaxed text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50 sm:p-7"
        />
        <div className="flex flex-wrap items-center gap-2 border-t-2 border-[#A7D3B6] bg-[#F0FDF4] p-4">
          <button type="button" onClick={showResults} className={BTN_SOLID}>
            Convert Text <ArrowDown size={16} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => copy(text, 'original')} disabled={!text} className={BTN_LIGHT}>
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
            <button type="button" onClick={() => setText(SAMPLE_CASE_TEXT)} className={BTN_LIGHT}>
              <FileText size={16} aria-hidden="true" /> Try sample
            </button>
          )}
          <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
        </div>
      </div>

      {hasText && (
        <div ref={resultsRef} className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)} className={filter === f.id ? BTN_SOLID : BTN_LIGHT}>
                  {f.label}
                </button>
              ))}
            </div>
            <button type="button" onClick={download} className={BTN_LIGHT}>
              <Download size={16} aria-hidden="true" /> Download all
            </button>
          </div>

          <ul className="grid gap-4 md:grid-cols-2">
            {results
              .filter((r) => filter === 'all' || r.group === filter)
              .map((r) => (
                <li key={r.id} className="flex flex-col rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 shadow-md shadow-[#052E16]/10">
                  <h2 className="font-display text-lg font-semibold text-[#052E16]">{r.label}</h2>
                  <p className="text-xs text-[#374151]">{r.description}</p>
                  <p className="my-3 max-h-40 flex-1 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-[#F0FDF4] p-3 text-[15px] text-[#111827]">{r.output}</p>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => copy(r.output, r.id)} className={BTN_SOLID}>
                      {copied === r.id ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                      {copied === r.id ? 'Copied' : 'Copy'}
                    </button>
                    <button type="button" onClick={() => setText(r.output)} className={BTN_LIGHT}>
                      Use as input
                    </button>
                  </div>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}