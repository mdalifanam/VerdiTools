import {useDeferredValue, useMemo, useState} from 'react';
import {Copy, Download, FileText, Trash2} from 'lucide-react';
import {reverseText, SAMPLE_REVERSE_TEXT, type ReverseMode} from './textReverserUtils';

const BTN =
  'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:cursor-not-allowed disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const BOX = 'block min-h-[240px] w-full resize-y p-4 text-base leading-relaxed text-[#111827] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50';
const HEAD = 'block bg-[#052E16] px-4 py-3 text-sm font-semibold text-white';

const MODES: [ReverseMode, string][] = [
  ['characters', 'Reverse letters'],
  ['words', 'Reverse word order'],
  ['each-word', 'Flip each word'],
  ['lines', 'Reverse line order'],
];

export function TextReverser() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<ReverseMode>('characters');
  const [message, setMessage] = useState('');
  const deferred = useDeferredValue(text);
  const result = useMemo(() => reverseText(deferred, mode), [deferred, mode]);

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
    link.download = 'verditools-reversed-text.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Reverse mode" className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {MODES.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={mode === id ? SOLID : LIGHT}>
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
          <label htmlFor="tr-input" className={HEAD}>Your text</label>
          <textarea id="tr-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste your text here..." className={BOX} />
        </div>
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4]">
          <label htmlFor="tr-output" className={HEAD}>Reversed text</label>
          <textarea id="tr-output" value={result.output} readOnly dir="auto" placeholder="The result appears here as you type." className={`${BOX} bg-[#F0FDF4]`} />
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
          <button type="button" onClick={() => setText(SAMPLE_REVERSE_TEXT)} className={LIGHT}>
            <FileText size={16} aria-hidden="true" /> Try sample
          </button>
        )}
        <p role="status" className="text-sm font-semibold text-[#14532D]">
          {message || (text ? `${result.words} words, ${result.lines} lines${result.isPalindrome ? ' · Your text is a palindrome' : ''}` : '')}
        </p>
      </div>
    </div>
  );
}