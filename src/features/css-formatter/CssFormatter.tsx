import {useDeferredValue, useMemo, useState} from 'react';
import {Copy, Download, FileText, Trash2} from 'lucide-react';
import {processCss, SAMPLE_CSS_TEXT, type CssActionMode} from './cssFormatterUtils';

const BTN =
  'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:cursor-not-allowed disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const BOX = 'block min-h-[340px] w-full resize-y p-4 font-mono text-sm leading-relaxed text-[#111827] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50';
const HEAD = 'flex justify-between gap-2 bg-[#052E16] px-4 py-3 text-sm font-semibold text-white';

const MODES: [CssActionMode, string][] = [
  ['format-2', 'Format (2 spaces)'], ['format-4', 'Format (4 spaces)'], ['minify', 'Minify'],
];

export function CssFormatter() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<CssActionMode>('format-2');
  const [message, setMessage] = useState('');
  const deferred = useDeferredValue(text);
  const result = useMemo(() => processCss(deferred, mode), [deferred, mode]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.output);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the code and copy it manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([result.output], {type: 'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'style.css';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Action" className="flex flex-wrap gap-2 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4">
        {MODES.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={mode === id ? SOLID : LIGHT}>
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
          <div className={HEAD}><label htmlFor="css-input">Your CSS</label></div>
          <textarea id="css-input" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} placeholder=".card { padding: 16px; }" className={BOX} />
        </div>
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4]">
          <div className={HEAD}>
            <label htmlFor="css-output">Result</label>
            <span className="text-[#86EFAC]">{result.outputBytes.toLocaleString()} bytes{result.savedPercent > 0 ? ` · ${result.savedPercent}% smaller` : ''}</span>
          </div>
          <textarea id="css-output" value={result.output} readOnly spellCheck={false} placeholder="The result appears here." className={`${BOX} bg-[#F0FDF4]`} />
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
          <button type="button" onClick={() => setText(SAMPLE_CSS_TEXT)} className={LIGHT}>
            <FileText size={16} aria-hidden="true" /> Try sample
          </button>
        )}
        <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
      </div>
    </div>
  );
}