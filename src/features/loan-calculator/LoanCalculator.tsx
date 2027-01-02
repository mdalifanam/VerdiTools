import {useState} from 'react';
import {compoundTotal, loanSchedule, simpleInterest} from './loanUtils';

type Mode = 'loan' | 'simple' | 'compound';
const BTN = 'vt-transition min-h-12 rounded-xl px-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]';
const FIELD = 'mt-1 min-h-12 w-full rounded-xl border-2 border-[#A7D3B6] bg-white px-3 text-lg text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';
const money = (n: number) => n.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const START = {amount: '', rate: '', time: '', extra: ''};

export function LoanCalculator() {
  const [mode, setMode] = useState<Mode>('loan');
  const [form, setForm] = useState(START);
  const [unit, setUnit] = useState<'years' | 'months'>('years');
  const [frequency, setFrequency] = useState(12);

  const amount = Number(form.amount);
  const rate = Number(form.rate);
  const time = Number(form.time);
  const extra = Number(form.extra);
  const months = Math.round(unit === 'years' ? time * 12 : time);
  const filled = form.amount !== '' && form.rate !== '' && form.time !== '';
  const valid = filled && amount > 0 && amount <= 1e12 && rate >= 0 && rate <= 100 && months >= 1 && months <= 600 && extra >= 0;
  const loan = valid && mode === 'loan' ? loanSchedule(amount, rate, months, extra) : null;
  const normal = loan && extra > 0 ? loanSchedule(amount, rate, months) : null;
  const total = !valid ? 0 : mode === 'simple' ? amount + simpleInterest(amount, rate, months / 12) : compoundTotal(amount, rate, months / 12, frequency);

  const field = (key: keyof typeof START, label: string) => (
    <label className="text-sm font-bold text-[#052E16]">{label}
      <input type="number" inputMode="decimal" min={0} value={form[key]} onChange={(e) => setForm({...form, [key]: e.target.value})} className={FIELD} />
    </label>
  );

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Calculator type" className="grid grid-cols-3 gap-2">
        {([['loan', 'Loan payment'], ['simple', 'Simple interest'], ['compound', 'Compound interest']] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={`${BTN} ${mode === id ? 'bg-[#14532D] text-white' : 'border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]'}`}>{label}</button>
        ))}
      </div>

      <div className="grid gap-4 rounded-2xl border-2 border-[#14532D] bg-white p-5 sm:grid-cols-2">
        {field('amount', mode === 'loan' ? 'Loan amount' : 'Starting amount')}
        {field('rate', 'Interest rate (% per year)')}
        <div className="flex gap-2">
          <div className="min-w-0 flex-1">{field('time', 'Time')}</div>
          <label className="text-sm font-bold text-[#052E16]">Unit
            <select value={unit} onChange={(e) => setUnit(e.target.value as 'years' | 'months')} className={FIELD}>
              <option value="years">Years</option><option value="months">Months</option>
            </select>
          </label>
        </div>
        {mode === 'loan' && field('extra', 'Extra monthly payment (optional)')}
        {mode === 'compound' && (
          <label className="text-sm font-bold text-[#052E16]">Compounded
            <select value={frequency} onChange={(e) => setFrequency(Number(e.target.value))} className={FIELD}>
              <option value={1}>Yearly</option><option value={2}>Half-yearly</option><option value={4}>Quarterly</option><option value={12}>Monthly</option><option value={365}>Daily</option>
            </select>
          </label>
        )}
      </div>

      {filled && !valid && <p role="alert" className="rounded-xl border-2 border-[#92400E] bg-[#FEF3C7] p-3 text-sm font-bold text-[#78350F]">Use an amount above 0, a rate from 0 to 100 and a time of 1 to 600 months.</p>}

      <div aria-live="polite" className="rounded-2xl bg-[#052E16] p-6 text-center text-white">
        {!valid ? (
          <p className="font-display text-2xl font-semibold">Enter amount, rate and time</p>
        ) : (
          <>
            <p className="text-sm font-semibold text-[#86EFAC]">{loan ? 'Monthly payment' : 'Final amount'}</p>
            <p className="break-words font-display text-4xl font-semibold sm:text-5xl">{money(loan ? loan.payment + extra : total)}</p>
            <p className="mt-3 text-[#DCFCE7]">Total interest: {money(loan ? loan.totalInterest : total - amount)}</p>
            {loan && <p className="text-[#DCFCE7]">Total paid: {money(loan.totalPaid)} over {loan.months} months</p>}
            {loan && normal && <p className="mt-2 font-bold text-[#86EFAC]">Extra payments save {money(normal.totalInterest - loan.totalInterest)} and {normal.months - loan.months} months</p>}
          </>
        )}
      </div>

      {loan && (
        <div className="max-h-[420px] overflow-auto rounded-2xl border-2 border-[#14532D] bg-white">
          <table className="w-full text-right text-sm">
            <thead className="sticky top-0 bg-[#052E16] text-white">
              <tr><th className="px-3 py-3 text-left">Year</th><th className="px-3 py-3">Principal</th><th className="px-3 py-3">Interest</th><th className="px-3 py-3">Balance</th></tr>
            </thead>
            <tbody className="divide-y divide-[#DCFCE7]">
              {loan.years.map((row) => (
                <tr key={row.year} className="even:bg-[#F0FDF4]">
                  <td className="px-3 py-2 text-left font-bold">{row.year}</td><td className="px-3 py-2">{money(row.principal)}</td><td className="px-3 py-2">{money(row.interest)}</td><td className="px-3 py-2">{money(row.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <button type="button" onClick={() => setForm(START)} className={`${BTN} border-2 border-[#991B1B] bg-white px-6 text-[#991B1B]`}>Clear</button>
    </div>
  );
}