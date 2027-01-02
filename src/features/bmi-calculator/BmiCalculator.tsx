import {useState} from 'react';

const FIELD = 'mt-1 min-h-12 w-full rounded-xl border-2 border-[#A7D3B6] bg-white px-3 text-lg text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';
const BTN = 'vt-transition min-h-11 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]';
const on = (active: boolean) => `${BTN} ${active ? 'bg-[#14532D] text-white' : 'border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]'}`;

const standard = (bmi: number) => (bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal weight' : bmi < 30 ? 'Overweight' : 'Obesity');
const asian = (bmi: number) => (bmi < 18.5 ? 'Underweight' : bmi < 23 ? 'Acceptable risk' : bmi < 27.5 ? 'Increased risk' : 'High risk');

export function BmiCalculator() {
  const [heightUnit, setHeightUnit] = useState<'ft' | 'cm'>('ft');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');
  const [height, setHeight] = useState({ft: '', inch: '', cm: ''});
  const [weight, setWeight] = useState('');

  const metres = heightUnit === 'cm' ? Number(height.cm) / 100 : (Number(height.ft) * 12 + Number(height.inch)) * 0.0254;
  const kg = weightUnit === 'kg' ? Number(weight) : Number(weight) * 0.45359237;
  const filled = Boolean(weight && (heightUnit === 'cm' ? height.cm : height.ft));
  const valid = metres >= 1 && metres <= 2.5 && kg >= 25 && kg <= 350;
  // Categories are applied to the rounded figure that is shown
  const bmi = valid ? Math.round((kg / (metres * metres)) * 10) / 10 : null;
  const range = (limit: number) => {
    const show = (value: number) => (weightUnit === 'kg' ? value : value / 0.45359237).toFixed(1);
    return `${show(18.5 * metres * metres)} – ${show(limit * metres * metres)} ${weightUnit}`;
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-5 rounded-2xl border-2 border-[#14532D] bg-white p-5 text-sm font-bold text-[#052E16] sm:grid-cols-2">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span>Height</span>
            <span className="flex gap-2">
              {(['ft', 'cm'] as const).map((u) => <button key={u} type="button" aria-pressed={heightUnit === u} onClick={() => setHeightUnit(u)} className={on(heightUnit === u)}>{u === 'ft' ? 'ft / in' : 'cm'}</button>)}
            </span>
          </div>
          {heightUnit === 'cm' ? (
            <input type="number" inputMode="decimal" aria-label="Height in centimetres" placeholder="cm" value={height.cm} onChange={(e) => setHeight({...height, cm: e.target.value})} className={FIELD} />
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <input type="number" inputMode="numeric" aria-label="Height, feet" placeholder="feet" value={height.ft} onChange={(e) => setHeight({...height, ft: e.target.value})} className={FIELD} />
              <input type="number" inputMode="decimal" aria-label="Height, inches" placeholder="inches" value={height.inch} onChange={(e) => setHeight({...height, inch: e.target.value})} className={FIELD} />
            </div>
          )}
        </div>
        <div>
          <div className="flex items-center justify-between gap-2">
            <span>Weight</span>
            <span className="flex gap-2">
              {(['kg', 'lb'] as const).map((u) => <button key={u} type="button" aria-pressed={weightUnit === u} onClick={() => setWeightUnit(u)} className={on(weightUnit === u)}>{u}</button>)}
            </span>
          </div>
          <input type="number" inputMode="decimal" aria-label={`Weight in ${weightUnit}`} placeholder={weightUnit} value={weight} onChange={(e) => setWeight(e.target.value)} className={FIELD} />
        </div>
      </div>

      {filled && !valid && <p role="alert" className="rounded-xl border-2 border-[#92400E] bg-[#FEF3C7] p-3 text-sm font-bold text-[#78350F]">Please check the height, weight and units.</p>}

      <div aria-live="polite" className="rounded-2xl bg-[#052E16] p-6 text-center text-white">
        {bmi === null ? (
          <p className="font-display text-2xl font-semibold">Enter your height and weight</p>
        ) : (
          <>
            <p className="text-sm font-semibold text-[#86EFAC]">Your BMI</p>
            <p className="font-display text-6xl font-semibold">{bmi.toFixed(1)}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-xs text-[#DCFCE7]">WHO standard</p>
                <p className="text-lg font-bold">{standard(bmi)}</p>
                <p className="text-xs text-[#DCFCE7]">18.5–24.9 for your height: {range(24.9)}</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-xs text-[#DCFCE7]">Asian action points</p>
                <p className="text-lg font-bold">{asian(bmi)}</p>
                <p className="text-xs text-[#DCFCE7]">18.5–22.9 for your height: {range(22.9)}</p>
              </div>
            </div>
          </>
        )}
      </div>

      <p className="text-center text-sm text-[#374151]">For adults only. BMI is a screening number, not a diagnosis.</p>
      <button type="button" onClick={() => { setHeight({ft: '', inch: '', cm: ''}); setWeight(''); }} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>Clear</button>
    </div>
  );
}