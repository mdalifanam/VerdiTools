import {useDeferredValue, useMemo, useState} from 'react';
import {Copy, Download, FileText, Shuffle, Trash2} from 'lucide-react';
import {DEFAULT_SORTER_OPTIONS, SAMPLE_LIST_TEXT, sortAndDedupeText, type SortMode, type TextSorterOptions} from './textSorterUtils';

const BTN =
  'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:cursor-not-allowed disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const BOX = 'block min-h-[280px] w-full resize-y p-4 text-base leading-relaxed text-[#111827] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50';
const HEAD = 'flex justify-between gap-2 bg-[#052E16] px-4 py-3 text-sm font-semibold text-white';

const MODES: [SortMode, string][] = [
  ['az', 'A → Z'], ['za', 'Z → A'], ['shortest', 'Shortest first'],
  ['longest', 'Longest first'], ['reverse', 'Reverse'], ['shuffle', 'Shuffle'],
];
const TOGGLES: ['removeDuplicates' | 'ignoreBlankLines' | 'ignoreCase', string][] = [
  ['removeDuplicates', 'Remove duplicates'],
  ['ignoreBlankLines', 'Remove blank lines'],
  ['ignoreCase', 'Ignore case (A = a)'],
];

export function TextSorter() {
  const [text, setText] = useState('');
  const [options, setOptions] = useState<TextSorterOptions>(DEFAULT_SORTER_OPTIONS);
  const [round, setRound] = useState(0);
  const [message, setMessage] = useState('');
  const deferred = useDeferredValue(text);
  const result = useMemo(() => sortAndDedupeText(deferred, options), [deferred, options, round]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.output);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the list and copy it manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([result.output], {type: 'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-sorted-list.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4">
        <div role="group" aria-label="Sort order" className="flex flex-wrap gap-2">
          {MODES.map(([mode, label]) => (
            <button key={mode} type="button" aria-pressed={options.sortMode === mode} onClick={() => setOptions({...options, sortMode: mode})} className={options.sortMode === mode ? SOLID : LIGHT}>
              {label}
            </button>
          ))}
          {options.sortMode === 'shuffle' && (
            <button type="button" onClick={() => setRound(round + 1)} className={LIGHT}>
              <Shuffle size={16} aria-hidden="true" /> Shuffle again
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {TOGGLES.map(([key, label]) => (
            <label key={key} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border-2 border-[#A7D3B6] px-3 text-sm font-semibold text-[#052E16]">
              <input type="checkbox" checked={options[key]} onChange={() => setOptions({...options, [key]: !options[key]})} className="h-5 w-5 accent-[#14532D]" />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
          <div className={HEAD}>
            <label htmlFor="ts-input">Your list (one item per line)</label>
            <span className="text-[#86EFAC]">{text ? result.originalLines.toLocaleString() : 0} lines</span>
          </div>
          <textarea id="ts-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your list here..." className={BOX} />
        </div>
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4]">
          <div className={HEAD}>
            <label htmlFor="ts-output">Result</label>
            <span className="text-[#86EFAC]">{result.output ? result.finalLines.toLocaleString() : 0} lines</span>
          </div>
          <textarea id="ts-output" value={result.output} readOnly placeholder="Your sorted list appears here." className={`${BOX} bg-[#F0FDF4]`} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={copy} disabled={!result.output} className={SOLID}>
          <Copy size={16} aria-hidden="true" /> Copy result
        </button>
        <button type="button" onClick={download} disabled={!result.output} className={LIGHT}>
          <Download size={16} aria-hidden="true" /> Download
        </button>
        <button type="button" onClick={() => setText('')} disabled={!text} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>
          <Trash2 size={16} aria-hidden="true" /> Clear
        </button>
        {!text && (
          <button type="button" onClick={() => setText(SAMPLE_LIST_TEXT)} className={LIGHT}>
            <FileText size={16} aria-hidden="true" /> Try sample
          </button>
        )}
        <p role="status" className="text-sm font-semibold text-[#14532D]">
          {message || (text ? `${result.duplicatesRemoved} duplicates and ${result.blankLinesRemoved} blank lines removed` : '')}
        </p>
      </div>
    </div>
  );
}