import {useDeferredValue, useMemo, useState} from 'react';
import {Copy} from 'lucide-react';
import {REGEX_FLAGS, REGEX_PRESETS, runRegexTest, type RegexFlag} from './regexTesterUtils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const BOX = 'w-full p-4 font-mono text-sm text-[#111827] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50';
const CARD = 'overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white';
const HEAD = 'block bg-[#052E16] px-4 py-3 text-sm font-semibold text-white';

export function RegexTester() {
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState<RegexFlag[]>(['g']);
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const deferred = useDeferredValue(text);
  const result = useMemo(() => runRegexTest(pattern, flags, deferred), [pattern, flags, deferred]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.matches.map((m) => m.text).join('\n'));
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the matches and copy them manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Ready patterns" className="flex flex-wrap gap-2">
        {REGEX_PRESETS.map((p) => (
          <button key={p.id} type="button" className={LIGHT} onClick={() => { setPattern(p.pattern); setFlags(p.flags); setText(p.sample); }}>
            {p.label}
          </button>
        ))}
      </div>

      <div className={CARD}>
        <label htmlFor="rx-pattern" className={HEAD}>Regular expression (without slashes)</label>
        <input id="rx-pattern" value={pattern} onChange={(e) => setPattern(e.target.value)} spellCheck={false} autoComplete="off" placeholder="\d{4}-\d{2}-\d{2}" className={BOX} />
        <div className="flex flex-wrap gap-2 border-t-2 border-[#A7D3B6] bg-[#F0FDF4] p-3">
          {REGEX_FLAGS.map((f) => {
            const on = flags.includes(f.id);
            return (
              <button key={f.id} type="button" aria-pressed={on} onClick={() => setFlags(on ? flags.filter((x) => x !== f.id) : [...flags, f.id])} className={on ? SOLID : LIGHT}>
                {f.label} · {f.hint}
              </button>
            );
          })}
        </div>
      </div>

      {!result.valid && (
        <p role="alert" className="break-words rounded-xl border-2 border-[#991B1B] bg-[#FEE2E2] p-4 text-sm font-bold text-[#7F1D1D]">{result.error}</p>
      )}

      <div className={CARD}>
        <label htmlFor="rx-text" className={HEAD}>Test text</label>
        <textarea id="rx-text" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} placeholder="Paste the text to search..." className={`${BOX} block min-h-[180px] resize-y`} />
      </div>

      {pattern && text && result.valid && (
        <section className={CARD}>
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#052E16] px-4 py-2 text-white">
            <h2 role="status" className="text-sm font-semibold">
              {result.matches.length}{result.truncated ? '+' : ''} matches
            </h2>
            <button type="button" onClick={copy} disabled={!result.matches.length} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#4ADE80] px-4 text-sm font-bold text-[#052E16] disabled:opacity-40">
              <Copy size={14} aria-hidden="true" /> {message || 'Copy matches'}
            </button>
          </div>
          <div className="max-h-[320px] overflow-auto whitespace-pre-wrap break-words p-4 font-mono text-sm leading-loose">
            {result.segments.map((s, i) => (s.isMatch ? <mark key={i} className="rounded bg-[#86EFAC] px-0.5 text-[#052E16]">{s.text}</mark> : <span key={i}>{s.text}</span>))}
          </div>
          {result.matches.length > 0 && (
            <ol className="max-h-[280px] divide-y divide-[#DCFCE7] overflow-auto border-t-2 border-[#A7D3B6] text-sm">
              {result.matches.map((m, i) => (
                <li key={i} className="break-all px-4 py-2 font-mono">
                  <strong>{i + 1}.</strong> {m.text || '(empty)'} <span className="text-[#374151]">at {m.index}</span>
                  {m.groups.length > 0 && <span className="block text-[#14532D]">Groups: {m.groups.map((g, n) => `$${n + 1}=${g}`).join('  ')}</span>}
                </li>
              ))}
            </ol>
          )}
        </section>
      )}
    </div>
  );
}