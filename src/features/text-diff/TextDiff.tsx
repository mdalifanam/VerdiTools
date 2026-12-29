import {useMemo, useState} from 'react';
import {ArrowLeftRight, Copy, FileText, GitCompare, Trash2} from 'lucide-react';
import {buildDiffPlainText, compareTexts, DEFAULT_DIFF_OPTIONS, SAMPLE_CHANGED_TEXT, SAMPLE_ORIGINAL_TEXT, type DiffOptions} from './textDiffUtils';

const BTN =
  'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:cursor-not-allowed disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const BOX = 'block min-h-[240px] w-full resize-y p-4 text-base leading-relaxed text-[#111827] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50';
const HEAD = 'block bg-[#052E16] px-4 py-3 text-sm font-semibold text-white';
const COLOR = {
  added: 'bg-[#BBF7D0] text-[#052E16]',
  removed: 'bg-[#FECACA] text-[#7F1D1D] line-through',
  equal: '',
};

export function TextDiff() {
  const [original, setOriginal] = useState('');
  const [changed, setChanged] = useState('');
  const [options, setOptions] = useState<DiffOptions>(DEFAULT_DIFF_OPTIONS);
  const [snapshot, setSnapshot] = useState<[string, string] | null>(null);
  const [message, setMessage] = useState('');
  const result = useMemo(() => (snapshot ? compareTexts(snapshot[0], snapshot[1], options) : null), [snapshot, options]);
  const stale = snapshot !== null && (snapshot[0] !== original || snapshot[1] !== changed);
  const empty = !original && !changed;

  const copy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(buildDiffPlainText(result, options.mode));
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the result and copy it manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        {([['diff-a', 'Original text', original, setOriginal], ['diff-b', 'Changed text', changed, setChanged]] as const).map(([id, label, value, set]) => (
          <div key={id} className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
            <label htmlFor={id} className={HEAD}>{label}</label>
            <textarea id={id} value={value} onChange={(e) => set(e.target.value)} placeholder={`Paste the ${label.toLowerCase()} here...`} className={BOX} />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4">
        <button type="button" onClick={() => setSnapshot([original, changed])} disabled={empty} className={SOLID}>
          <GitCompare size={16} aria-hidden="true" /> Compare
        </button>
        <button type="button" onClick={() => { setOriginal(changed); setChanged(original); }} disabled={empty} className={LIGHT}>
          <ArrowLeftRight size={16} aria-hidden="true" /> Swap
        </button>
        <button type="button" onClick={() => { setOriginal(''); setChanged(''); setSnapshot(null); }} disabled={empty} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>
          <Trash2 size={16} aria-hidden="true" /> Clear
        </button>
        {empty && (
          <button type="button" onClick={() => { setOriginal(SAMPLE_ORIGINAL_TEXT); setChanged(SAMPLE_CHANGED_TEXT); }} className={LIGHT}>
            <FileText size={16} aria-hidden="true" /> Try sample
          </button>
        )}
        {(['words', 'lines'] as const).map((mode) => (
          <button key={mode} type="button" aria-pressed={options.mode === mode} onClick={() => setOptions({...options, mode})} className={options.mode === mode ? SOLID : LIGHT}>
            {mode === 'words' ? 'By words' : 'By lines'}
          </button>
        ))}
        {([['ignoreCase', 'Ignore case'], ['ignoreSpaces', 'Ignore extra spaces']] as const).map(([key, label]) => (
          <label key={key} className="flex min-h-11 cursor-pointer items-center gap-2 px-2 text-sm font-semibold text-[#052E16]">
            <input type="checkbox" checked={options[key]} onChange={() => setOptions({...options, [key]: !options[key]})} className="h-5 w-5 accent-[#14532D]" />
            {label}
          </label>
        ))}
      </div>

      {result && (
        <section aria-live="polite" className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#052E16] px-4 py-3 text-white">
            <h2 className="text-sm font-semibold">
              {result.isIdentical ? 'No differences found' : `${result.additions} added, ${result.removals} removed`}
            </h2>
            <button type="button" onClick={copy} className="min-h-10 rounded-lg bg-[#4ADE80] px-4 text-sm font-bold text-[#052E16]">
              <Copy size={14} aria-hidden="true" className="mr-2 inline" />
              {message || 'Copy result'}
            </button>
          </div>
          {stale && <p className="bg-[#FEF3C7] px-4 py-2 text-sm font-semibold text-[#78350F]">The text changed. Press Compare again.</p>}
          <div className="max-h-[480px] overflow-auto whitespace-pre-wrap break-words p-4 leading-loose">
            {result.parts.map((part, i) =>
              options.mode === 'lines' ? (
                <div key={i} className={`px-2 ${COLOR[part.type]}`}>
                  {part.type === 'added' ? '+ ' : part.type === 'removed' ? '- ' : '  '}
                  {part.value}
                </div>
              ) : (
                <span key={i} className={COLOR[part.type]}>{part.value}</span>
              ),
            )}
          </div>
        </section>
      )}
    </div>
  );
}