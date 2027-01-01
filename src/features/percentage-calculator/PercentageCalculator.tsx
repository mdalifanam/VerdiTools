import {useState} from 'react';
import {discount, format, percentChange, percentOf, whatPercent} from './percentUtils';

type Mode = 'discount' | 'of' | 'what' | 'change';
const MODES: [Mode, string, string[]][] = [
  ['discount', 'Discount', ['Original price', 'Discount %', 'Extra discount % (optional)', 'VAT / tax % (optional)']],
  ['of', 'X% of a number', ['Percentage %', 'Number']],
  ['what', 'What percent?', ['Part (e.g. marks obtained)', 'Total (e.g. full marks)']],
  ['change', 'Increase / decrease', ['Old value', 'New value']],
];
const BTN = 'vt-transition min-h-12 rounded-xl px-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]';

export function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>('discount');
  const [values, setValues] = useState(['', '', '', '']);
  const labels = MODES.find((m) => m[0] === mode)![2];
  const [a, b, c, d] = values.map(Number);
  const needed = mode === 'discount' ? 2 : labels.length;
  const ready = values.slice(0, needed).every((v) => v.trim() !== '');
  const invalid = mode === 'discount' && (a < 0 || b < 0 || b > 100 || c < 0 || c > 100 || d < 0);

  let main = '';
  let lines: string[] = [];
  if (ready && !invalid) {
    if (mode === 'discount') {
      const r = discount(a, b, c, d);
      main = `You pay ${format(r.final)}`;
      lines = [`You save ${format(r.saved)}`, `Total discount ${format(r.effective)}%`, ...(d ? [`Tax added ${format(r.tax)}`] : [])];
    } else if (mode === 'of') {
      main = format(percentOf(a, b));
      lines = [`${format(a)}% of ${format(b)}`, `${format(b)} + ${format(a)}% = ${format(b + percentOf(a, b))}`, `${format(b)} − ${format(a)}% = ${format(b - percentOf(a, b))}`];
    } else if (mode === 'what') {
      const r = whatPercent(a, b);
      main = Number.isFinite(r) ? `${format(r)}%` : 'Total cannot be 0';
      lines = [`${format(a)} out of ${format(b)}`];
    } else {
      const r = percentChange(a, b);
      main = Number.isFinite(r) ? `${format(Math.abs(r))}% ${r > 0 ? 'increase' : r < 0 ? 'decrease' : 'change'}` : 'Old value cannot be 0';
      lines = [`Difference ${format(b - a)}`];
    }
  }

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Calculation type" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {MODES.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => { setMode(id); setValues(['', '', '', '']); }} className={`${BTN} ${mode === id ? 'bg-[#14532D] text-white' : 'border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]'}`}>
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 rounded-2xl border-2 border-[#14532D] bg-white p-5 sm:grid-cols-2">
        {labels.map((label, i) => (
          <label key={`${mode}-${i}`} className="text-sm font-bold text-[#052E16]">
            {label}
            <input type="number" inputMode="decimal" value={values[i]} onChange={(e) => setValues(values.map((v, n) => (n === i ? e.target.value : v)))} className="mt-1 min-h-12 w-full rounded-xl border-2 border-[#A7D3B6] px-3 text-lg text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50" />
          </label>
        ))}
        {mode === 'discount' && (
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            {[5, 10, 20, 30, 50].map((p) => (
              <button key={p} type="button" onClick={() => setValues([values[0], String(p), values[2], values[3]])} className={`${BTN} min-h-11 bg-[#DCFCE7] text-[#052E16]`}>{p}% off</button>
            ))}
          </div>
        )}
      </div>

      {invalid && <p role="alert" className="rounded-xl border-2 border-[#991B1B] bg-[#FEE2E2] p-3 text-sm font-bold text-[#7F1D1D]">Use a positive price and a discount between 0 and 100.</p>}

      <div aria-live="polite" className="rounded-2xl bg-[#052E16] p-6 text-center text-white">
        <p className="break-words font-display text-3xl font-semibold sm:text-4xl">{main || 'Enter your numbers'}</p>
        {lines.map((line) => <p key={line} className="mt-2 text-[#DCFCE7]">{line}</p>)}
      </div>

      <button type="button" onClick={() => setValues(['', '', '', ''])} className={`${BTN} border-2 border-[#991B1B] bg-white px-6 text-[#991B1B]`}>Clear</button>
    </div>
  );
}