import {useDeferredValue, useMemo, useState} from 'react';
import {Copy, Download, FileText, Trash2} from 'lucide-react';
import {processUrl, SAMPLE_ENCODED_URL, SAMPLE_PLAIN_URL, type UrlActionMode} from './urlEncoderUtils';

const BTN =
  'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:cursor-not-allowed disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const BOX = 'block min-h-[340px] w-full resize-y p-4 font-mono text-sm leading-relaxed text-[#111827] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50';
const HEAD = 'flex justify-between gap-2 bg-[#052E16] px-4 py-3 text-sm font-semibold text-white';

const MODES: [UrlActionMode, string][] = [
  ['encode-component', 'Encode value'], ['decode-component', 'Decode value'],
  ['encode-uri', 'Encode full URL'], ['decode-uri', 'Decode full URL'],
];

export function UrlEncoder() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<UrlActionMode>('encode-component');
  const [plusForSpace, setPlusForSpace] = useState(false);
  const [message, setMessage] = useState('');
  const deferred = useDeferredValue(text);
  const result = useMemo(() => processUrl(deferred, mode, plusForSpace), [deferred, mode, plusForSpace]);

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
    link.download = 'url-result.txt';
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
        {mode !== 'encode-uri' && (
          <label className="flex min-h-11 cursor-pointer items-center gap-2 px-2 text-sm font-semibold text-[#052E16]">
            <input type="checkbox" checked={plusForSpace} onChange={() => setPlusForSpace(!plusForSpace)} className="h-5 w-5 accent-[#14532D]" />
            Use + for spaces
          </label>
        )}
      </div>

      {!result.valid && (
        <p role="alert" className="rounded-xl border-2 border-[#991B1B] bg-[#FEE2E2] p-4 text-sm font-bold text-[#7F1D1D]">{result.error}</p>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
          <div className={HEAD}><label htmlFor="b64-input">{mode.startsWith('encode') ? 'Your text or URL' : 'Your encoded text'}</label></div>
          <textarea id="b64-input" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} placeholder="Type or paste here..." className={BOX} />
        </div>
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4]">
          <div className={HEAD}>
            <label htmlFor="b64-output">Result</label>
            <span className="text-[#86EFAC]">{result.outputLength.toLocaleString()} characters</span>
          </div>
          <textarea id="b64-output" value={result.output} readOnly spellCheck={false} placeholder="The result appears here." className={`${BOX} bg-[#F0FDF4]`} />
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
          <button type="button" onClick={() => setText(mode.startsWith('encode') ? SAMPLE_PLAIN_URL : SAMPLE_ENCODED_URL)} className={LIGHT}>
            <FileText size={16} aria-hidden="true" /> Try sample
          </button>
        )}
        <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
      </div>
    </div>
  );
}