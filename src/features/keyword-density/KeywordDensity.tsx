import {useDeferredValue, useMemo, useState} from 'react';
import {Download, FileText, Trash2} from 'lucide-react';
import {analyzeKeywordDensity, buildDensityCsv, SAMPLE_SEO_TEXT, type NgramSize} from './keywordDensityUtils';

const BTN =
  'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:cursor-not-allowed disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const INPUT = 'w-full p-4 text-base text-[#111827] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50';

export function KeywordDensity() {
  const [text, setText] = useState('');
  const [target, setTarget] = useState('');
  const [ignore, setIgnore] = useState(true);
  const [size, setSize] = useState<NgramSize>(1);
  const deferred = useDeferredValue(text);
  const result = useMemo(() => analyzeKeywordDensity(deferred, target, ignore), [deferred, target, ignore]);
  const rows = size === 1 ? result.oneWord : size === 2 ? result.twoWord : result.threeWord;
  const summary = result.targetSummary;

  const download = () => {
    const url = URL.createObjectURL(new Blob(['\uFEFF' + buildDensityCsv(rows)], {type: 'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'keyword-density.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
        <div className="flex justify-between gap-2 bg-[#052E16] px-4 py-3 text-sm font-semibold text-white">
          <label htmlFor="kd-text">Your article</label>
          <span className="text-[#86EFAC]">{result.totalWords.toLocaleString()} words · {result.uniqueWords.toLocaleString()} unique</span>
        </div>
        <textarea id="kd-text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your article here..." className={`${INPUT} block min-h-[260px] resize-y`} />
        <label htmlFor="kd-target" className="block border-t-2 border-[#A7D3B6] bg-[#F0FDF4] px-4 pt-3 text-sm font-semibold text-[#052E16]">Target keyword (optional)</label>
        <input id="kd-target" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="e.g. word counter" className={`${INPUT} bg-[#F0FDF4]`} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {([1, 2, 3] as const).map((n) => (
          <button key={n} type="button" aria-pressed={size === n} onClick={() => setSize(n)} className={size === n ? SOLID : LIGHT}>
            {n} word{n > 1 ? 's' : ''}
          </button>
        ))}
        <label className="flex min-h-11 cursor-pointer items-center gap-2 px-2 text-sm font-semibold text-[#052E16]">
          <input type="checkbox" checked={ignore} onChange={() => setIgnore(!ignore)} className="h-5 w-5 accent-[#14532D]" />
          Ignore common English words
        </label>
        {!text && (
          <button type="button" onClick={() => setText(SAMPLE_SEO_TEXT)} className={LIGHT}>
            <FileText size={16} aria-hidden="true" /> Try sample
          </button>
        )}
        <button type="button" onClick={() => { setText(''); setTarget(''); }} disabled={!text && !target} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>
          <Trash2 size={16} aria-hidden="true" /> Clear
        </button>
        <button type="button" onClick={download} disabled={!rows.length} className={LIGHT}>
          <Download size={16} aria-hidden="true" /> Download CSV
        </button>
      </div>

      {summary && (
        <p role="status" className={`rounded-xl border-2 p-4 text-sm font-bold ${summary.status === 'natural' ? 'border-[#14532D] bg-[#DCFCE7] text-[#052E16]' : 'border-[#92400E] bg-[#FEF3C7] text-[#78350F]'}`}>
          “{summary.keyword}”: {summary.count} times · {summary.density}% · {summary.label}
        </p>
      )}

      {rows.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border-2 border-[#14532D] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#052E16] text-white">
              <tr><th className="px-4 py-3">Keyword</th><th className="px-4 py-3">Count</th><th className="px-4 py-3">Density</th></tr>
            </thead>
            <tbody className="divide-y divide-[#DCFCE7]">
              {rows.map((row) => (
                <tr key={row.phrase} className="even:bg-[#F0FDF4]">
                  <td className="break-words px-4 py-2 font-semibold text-[#052E16]">{row.phrase}</td>
                  <td className="px-4 py-2">{row.count}</td>
                  <td className="px-4 py-2">{row.density}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}