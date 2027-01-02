import {useState} from 'react';
import {profit, type MarginMode} from './marginUtils';

const BTN = 'vt-transition min-h-12 rounded-xl px-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]';
const FIELD = 'mt-1 min-h-12 w-full rounded-xl border-2 border-[#A7D3B6] bg-white px-3 text-lg text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';
const show = (n: number) => n.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const MODES: [MarginMode, string, string][] = [
  ['price', 'I know the price', 'Selling price per unit'],
  ['margin', 'I want a margin', 'Wanted margin %'],
  ['markup', 'I want a markup', 'Wanted markup %'],
];
const START = {cost: '', value: '', extra: '', units: '1'};

export function ProfitMarginCalculator() {
  const [mode, setMode] = useState<MarginMode>('price');
  const [form, setForm] = useState(START);
  const unitCost = Number(form.cost) + Number(form.extra);
  const units = Number(form.units);
  const filled = form.cost !== '' && form.value !== '';
  const result = filled && Number(form.cost) >= 0 && Number(form.extra) >= 0 && units > 0 ? profit(mode, unitCost, Number(form.value)) : null;
  const loss = result !== null && result.profit < 0;

  const field = (key: keyof typeof START, label: string) => (
    <label className="text-sm font-bold text-[#052E16]">{label}
      <input type="number" inputMode="decimal" min={0} value={form[key]} onChange={(e) => setForm({...form, [key]: e.target.value})} className={FIELD} />
    </label>
  );

  return (
    <div className="space-y-4">
      <div role="group" aria-label="What do you know?" className="grid grid-cols-3 gap-2">
        {MODES.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => { setMode(id); setForm({...form, value: ''}); }} className={`${BTN} ${mode === id ? 'bg-[#14532D] text-white' : 'border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]'}`}>{label}</button>
        ))}
      </div>

      <div className="grid gap-4 rounded-2xl border-2 border-[#14532D] bg-white p-5 sm:grid-cols-2">
        {field('cost', 'Cost per unit')}
        {field('value', MODES.find((m) => m[0] === mode)![2])}
        {field('extra', 'Other costs per unit (optional)')}
        {field('units', 'Number of units')}
      </div>

      {filled && !result && <p role="alert" className="rounded-xl border-2 border-[#92400E] bg-[#FEF3C7] p-3 text-sm font-bold text-[#78350F]">Cost and units must be above 0, no value can be negative, and margin must be below 100%.</p>}

      <div aria-live="polite" className="rounded-2xl bg-[#052E16] p-6 text-center text-white">
        {!result ? (
          <p className="font-display text-2xl font-semibold">Enter your cost and price</p>
        ) : (
          <>
            <p className={`text-sm font-semibold ${loss ? 'text-[#FCA5A5]' : 'text-[#86EFAC]'}`}>{loss ? 'Loss' : 'Profit'} per unit</p>
            <p className="break-words font-display text-5xl font-semibold">{show(Math.abs(result.profit))}</p>
            <dl className="mt-5 grid gap-3 sm:grid-cols-3">
              {[['Selling price', show(result.price)], ['Profit margin', result.margin === null ? '-' : `${show(result.margin)}%`], ['Markup', `${show(result.markup)}%`]].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-white/10 p-3">
                  <dt className="text-xs text-[#DCFCE7]">{label}</dt>
                  <dd className="break-words text-xl font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[#DCFCE7]">
              {show(units)} units: revenue {show(result.price * units)}, cost {show(unitCost * units)}, {loss ? 'loss' : 'profit'} {show(Math.abs(result.profit * units))}
            </p>
          </>
        )}
      </div>

      <button type="button" onClick={() => setForm(START)} className={`${BTN} border-2 border-[#991B1B] bg-white px-6 text-[#991B1B]`}>Clear</button>
    </div>
  );
}