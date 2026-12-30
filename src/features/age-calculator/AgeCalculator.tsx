import {useState} from 'react';
import {Copy} from 'lucide-react';
import {buildAgeReport, calculateAgeDetails, getTodayInputValue} from './ageCalculatorUtils';

const BTN = 'vt-transition inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]';
const FIELD = 'mt-1 min-h-12 w-full rounded-xl border-2 border-[#A7D3B6] bg-white px-3 text-base text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 shadow-md';

export function AgeCalculator() {
  const [birth, setBirth] = useState('');
  const [asOf, setAsOf] = useState(getTodayInputValue);
  const [message, setMessage] = useState('');
  const {result, error} = birth ? calculateAgeDetails(birth, asOf) : {result: null, error: null};

  const copy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(buildAgeReport(result));
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Please try again.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 rounded-2xl border-2 border-[#14532D] bg-white p-5 text-sm font-bold text-[#052E16] sm:grid-cols-2">
        <label>Date of birth
          <input type="date" value={birth} max={asOf} onChange={(e) => setBirth(e.target.value)} className={FIELD} />
        </label>
        <label>Age on this date
          <input type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} className={FIELD} />
        </label>
      </div>

      {error && <p role="alert" className="rounded-xl border-2 border-[#991B1B] bg-[#FEE2E2] p-4 text-sm font-bold text-[#7F1D1D]">{error}</p>}

      {result && (
        <>
          <div aria-live="polite" className="rounded-2xl bg-[#052E16] p-6 text-center text-white">
            {result.isBirthdayToday && <p className="mb-2 font-bold text-[#86EFAC]">Happy birthday!</p>}
            <p className="font-display text-3xl font-semibold sm:text-4xl">
              {result.years} years, {result.months} months, {result.days} days
            </p>
            <p className="mt-2 text-sm text-[#DCFCE7]">Born on a {result.bornWeekday}, {result.birthDateFormatted}</p>
          </div>

          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[['Total months', result.totalMonths], ['Total weeks', result.totalWeeks], ['Total days', result.totalDays], ['Total hours', result.totalHours]].map(([label, value]) => (
              <div key={label} className={`${CARD} text-center`}>
                <dt className="text-xs font-semibold text-[#374151]">{label}</dt>
                <dd className="mt-1 break-words text-2xl font-bold text-[#052E16]">{value.toLocaleString()}</dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-4 md:grid-cols-2">
            <div className={CARD}>
              <h2 className="font-display text-lg font-semibold text-[#052E16]">Next birthday</h2>
              <p className="mt-2 text-2xl font-bold text-[#14532D]">{result.daysUntilNextBirthday} days to go</p>
              <p className="text-sm">{result.nextBirthdayWeekday}, {result.nextBirthdayDate} (turning {result.nextBirthdayAge})</p>
              <p className="mt-3 text-sm">Half birthday: {result.halfBirthdayDate}</p>
              <p className="text-sm">{result.generation} · {result.westernZodiac} · {result.chineseZodiac}</p>
            </div>
            <div className={CARD}>
              <h2 className="font-display text-lg font-semibold text-[#052E16]">Upcoming milestones</h2>
              <ul className="mt-2 divide-y divide-[#DCFCE7] text-sm">
                {result.upcomingMilestones.map((m) => (
                  <li key={m.label} className="py-2"><strong>{m.label}</strong><span className="block">{m.weekday}, {m.targetDate}</span></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={copy} className={`${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`}><Copy size={16} aria-hidden="true" /> Copy report</button>
            <button type="button" onClick={() => setBirth('')} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>Reset</button>
            <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
          </div>
        </>
      )}
    </div>
  );
}