import {useState} from 'react';
import {Copy, FileText, Trash2} from 'lucide-react';
import {DEFAULT_SLUG_OPTIONS, generateBulkSlugs, SAMPLE_SLUG_TITLES, type SlugOptions, type SlugSeparator} from './seoSlugUtils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const CHECK = 'flex min-h-11 items-center gap-2 text-sm font-semibold text-[#052E16]';

export function SeoSlugGenerator() {
  const [text, setText] = useState('');
  const [options, setOptions] = useState<SlugOptions>(DEFAULT_SLUG_OPTIONS);
  const [message, setMessage] = useState('');
  const items = generateBulkSlugs(text, options);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the slug and copy it manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
        <label htmlFor="slug-input" className="block bg-[#052E16] px-4 py-3 text-sm font-semibold text-white">Your titles (one per line)</label>
        <textarea id="slug-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="How to Write a Good Page Title" className="block min-h-[160px] w-full resize-y p-4 text-base text-[#111827] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50" />
        <div className="flex flex-wrap items-center gap-4 border-t-2 border-[#A7D3B6] bg-[#F0FDF4] p-4">
          <label className={CHECK}>Separator
            <select value={options.separator} onChange={(e) => setOptions({...options, separator: e.target.value as SlugSeparator})} className="min-h-11 rounded-xl border-2 border-[#A7D3B6] bg-white px-3">
              <option value="-">Hyphen (-)</option>
              <option value="_">Underscore (_)</option>
            </select>
          </label>
          <label className={CHECK}>Max words
            <input type="number" min={0} value={options.maxWords || ''} placeholder="All" onChange={(e) => setOptions({...options, maxWords: Math.max(0, Number(e.target.value))})} className="min-h-11 w-24 rounded-xl border-2 border-[#A7D3B6] bg-white px-3" />
          </label>
          {([['removeStopWords', 'Remove small English words'], ['lowercase', 'Lowercase']] as const).map(([key, label]) => (
            <label key={key} className={CHECK}>
              <input type="checkbox" checked={options[key]} onChange={() => setOptions({...options, [key]: !options[key]})} className="h-5 w-5 accent-[#14532D]" />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {!text && (
          <button type="button" onClick={() => setText(SAMPLE_SLUG_TITLES.join('\n'))} className={LIGHT}><FileText size={16} aria-hidden="true" /> Try sample</button>
        )}
        <button type="button" onClick={() => copy(items.map((i) => i.slug).join('\n'))} disabled={!items.length} className={SOLID}><Copy size={16} aria-hidden="true" /> Copy all slugs</button>
        <button type="button" onClick={() => setText('')} disabled={!text} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}><Trash2 size={16} aria-hidden="true" /> Clear</button>
        <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
      </div>

      {items.length > 0 && (
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li key={i} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-[#A7D3B6] bg-white p-3">
              <span className="min-w-0 flex-1 break-all">
                <span className="block text-xs text-[#374151]">{item.source}</span>
                <strong className="font-mono text-[#052E16]">{item.slug || 'No usable letters or numbers'}</strong>
                <span className="block text-xs text-[#374151]">{item.wordCount} words · {item.charCount} characters</span>
              </span>
              <button type="button" onClick={() => copy(item.slug)} disabled={!item.slug} className={LIGHT}>Copy</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}