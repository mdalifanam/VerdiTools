import {useDeferredValue, useMemo, useState} from 'react';
import {Copy, Download, FileText, Trash2} from 'lucide-react';
import {cleanText, DEFAULT_CLEANER_OPTIONS, SAMPLE_MESSY_TEXT, type TextCleanerOptions} from './textCleanerUtils';

const BTN =
  'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:cursor-not-allowed disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const BOX = 'block min-h-[260px] w-full resize-y p-4 text-base leading-relaxed text-[#111827] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50';
const HEAD = 'flex justify-between gap-2 bg-[#052E16] px-4 py-3 text-sm font-semibold text-white';

const OPTIONS: [keyof TextCleanerOptions, string][] = [
  ['removeExtraSpaces', 'Remove extra spaces'],
  ['removeBlankLines', 'Remove blank lines'],
  ['removeLineBreaks', 'Remove line breaks'],
  ['removeDuplicateLines', 'Remove duplicate lines'],
  ['removeHtmlTags', 'Remove HTML tags'],
  ['fixSmartQuotes', 'Fix smart quotes'],
];

export function TextCleaner() {
  const [text, setText] = useState('');
  const [options, setOptions] = useState<TextCleanerOptions>(DEFAULT_CLEANER_OPTIONS);
  const [message, setMessage] = useState('');
  const deferred = useDeferredValue(text);
  const result = useMemo(() => cleanText(deferred, options), [deferred, options]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.output);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the text and copy it manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([result.output], {type: 'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-cleaned-text.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <fieldset className="rounded-2xl border-2 border-[#A7D3B6] bg-white p-4">
        <legend className="px-2 text-sm font-bold text-[#052E16]">Cleaning options</legend>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {OPTIONS.map(([key, label]) => (
            <label key={key} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border-2 px-3 text-sm font-semibold text-[#052E16] ${options[key] ? 'border-[#14532D] bg-[#DCFCE7]' : 'border-[#A7D3B6]'}`}>
              <input type="checkbox" checked={options[key]} onChange={() => setOptions({...options, [key]: !options[key]})} className="h-5 w-5 accent-[#14532D]" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
          <div className={HEAD}>
            <label htmlFor="tc-input">Your messy text</label>
            <span className="tabular-nums text-[#86EFAC]">{result.originalChars.toLocaleString()} characters</span>
          </div>
          <textarea id="tc-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your text here..." className={BOX} />
        </div>
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4]">
          <div className={HEAD}>
            <label htmlFor="tc-output">Cleaned text</label>
            <span className="tabular-nums text-[#86EFAC]">{result.cleanedChars.toLocaleString()} characters</span>
          </div>
          <textarea id="tc-output" value={result.output} readOnly placeholder="The clean version appears here as you type." className={`${BOX} bg-[#F0FDF4]`} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={copy} disabled={!result.output} className={SOLID}>
          <Copy size={16} aria-hidden="true" /> Copy clean text
        </button>
        <button type="button" onClick={download} disabled={!result.output} className={LIGHT}>
          <Download size={16} aria-hidden="true" /> Download
        </button>
        <button type="button" onClick={() => setText('')} disabled={!text} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>
          <Trash2 size={16} aria-hidden="true" /> Clear
        </button>
        {!text && (
          <button type="button" onClick={() => setText(SAMPLE_MESSY_TEXT)} className={LIGHT}>
            <FileText size={16} aria-hidden="true" /> Try sample
          </button>
        )}
        <p role="status" className="text-sm font-semibold text-[#14532D]">
          {message || (text ? `${result.charsRemoved.toLocaleString()} characters removed` : '')}
        </p>
      </div>
    </div>
  );
}