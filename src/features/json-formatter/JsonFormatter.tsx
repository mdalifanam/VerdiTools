import {useDeferredValue, useMemo, useState} from 'react';
import {Copy, Download, FileText, Trash2, Upload} from 'lucide-react';
import {processJson, SAMPLE_JSON_TEXT, type JsonActionMode} from './jsonFormatterUtils';

const BTN =
  'vt-transition inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-within:outline-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:cursor-not-allowed disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const BOX = 'block min-h-[360px] w-full resize-y p-4 font-mono text-sm leading-relaxed focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50';
const HEAD = 'flex justify-between gap-2 bg-[#052E16] px-4 py-3 text-sm font-semibold text-white';

const MODES: [JsonActionMode, string][] = [
  ['format-2', '2 spaces'],
  ['format-4', '4 spaces'],
  ['minify', 'Minify'],
];

function errorText(message: string, input: string) {
  const position = message.match(/position (\d+)/);
  if (!position || message.includes('line ')) return message;
  const before = input.slice(0, Number(position[1])).split('\n');
  return `${message} (line ${before.length}, column ${before[before.length - 1].length + 1})`;
}

export function JsonFormatter() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<JsonActionMode>('format-2');
  const [sortKeys, setSortKeys] = useState(false);
  const [message, setMessage] = useState('');
  const deferred = useDeferredValue(text);
  const result = useMemo(() => processJson(deferred, mode, sortKeys), [deferred, mode, sortKeys]);
  const hasText = deferred.trim().length > 0;

  const flash = (value: string) => {
    setMessage(value);
    setTimeout(() => setMessage(''), 2500);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.output);
      flash('Copied');
    } catch {
      flash('Copy failed. Select the text and copy it manually.');
    }
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([result.output], {type: 'application/json'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'formatted.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4">
        {MODES.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={mode === id ? SOLID : LIGHT}>
            {label}
          </button>
        ))}
        <label className="flex min-h-11 cursor-pointer items-center gap-2 px-2 text-sm font-semibold text-[#052E16]">
          <input type="checkbox" checked={sortKeys} onChange={() => setSortKeys(!sortKeys)} className="h-5 w-5 accent-[#14532D]" />
          Sort keys
        </label>
        <label className={LIGHT}>
          <Upload size={16} aria-hidden="true" /> Open file
          <input
            type="file"
            accept=".json,application/json,text/plain"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) file.text().then(setText, () => flash('Could not read that file.'));
              e.target.value = '';
            }}
          />
        </label>
        {!text && (
          <button type="button" onClick={() => setText(SAMPLE_JSON_TEXT)} className={LIGHT}>
            <FileText size={16} aria-hidden="true" /> Try sample
          </button>
        )}
        <button type="button" onClick={() => setText('')} disabled={!text} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>
          <Trash2 size={16} aria-hidden="true" /> Clear
        </button>
      </div>

      {hasText && (
        <p role="status" className={`break-words rounded-xl border-2 px-4 py-3 text-sm font-bold ${result.valid ? 'border-[#14532D] bg-[#DCFCE7] text-[#052E16]' : 'border-[#991B1B] bg-[#FEE2E2] text-[#7F1D1D]'}`}>
          {result.valid
            ? `Valid JSON · ${result.rootType} · ${result.lines.toLocaleString()} lines · ${result.sizeBytes.toLocaleString()} bytes`
            : `Invalid JSON: ${errorText(result.error ?? '', deferred)}`}
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
          <div className={HEAD}><label htmlFor="json-input">Your JSON</label></div>
          <textarea id="json-input" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} placeholder='{"paste": "your JSON here"}' className={`${BOX} text-[#111827]`} />
        </div>
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4]">
          <div className={HEAD}><label htmlFor="json-output">Result</label></div>
          <textarea id="json-output" value={result.output} readOnly spellCheck={false} placeholder="Formatted JSON appears here." className={`${BOX} bg-[#F0FDF4] text-[#052E16]`} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={copy} disabled={!result.output} className={SOLID}>
          <Copy size={16} aria-hidden="true" /> Copy result
        </button>
        <button type="button" onClick={download} disabled={!result.output} className={LIGHT}>
          <Download size={16} aria-hidden="true" /> Download .json
        </button>
        <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
      </div>
    </div>
  );
}