import {useState} from 'react';
import {Plus, Trash2} from 'lucide-react';
import {GRADES, highSchoolGpa, weightedGpa} from './gpaUtils';

type Mode = 'gpa' | 'cgpa' | 'school';
const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]';
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const FIELD = 'min-h-11 w-full min-w-0 rounded-xl border-2 border-[#A7D3B6] bg-white px-3 text-base text-[#111827] focus:border-[#14532D] focus:outline-none';
const empty = (count: number) => Array.from({length: count}, () => ({credit: '', point: '', level: '0'}));

export function GpaCalculator() {
  const [mode, setMode] = useState<Mode>('gpa');
  const [courses, setCourses] = useState(empty(5));
  const [semesters, setSemesters] = useState(empty(2));
  const [classes, setClasses] = useState(empty(6));
  const [scale, setScale] = useState(4);

  const rows = mode === 'gpa' ? courses : mode === 'cgpa' ? semesters : classes;
  const setRows = mode === 'gpa' ? setCourses : mode === 'cgpa' ? setSemesters : setClasses;
  const edit = (index: number, key: 'credit' | 'point' | 'level', value: string) => setRows(rows.map((r, i) => (i === index ? {...r, [key]: value} : r)));
  const school = highSchoolGpa(classes);
  const college = weightedGpa(rows, mode === 'cgpa' ? scale : 4);
  const result = mode === 'school' ? school.unweighted ?? null : college.gpa ?? null;
  const noun = mode === 'gpa' ? 'course' : mode === 'cgpa' ? 'semester' : 'class';

  const grades = (
    <>
      <option value="">Grade</option>
      {GRADES.map(([label, point]) => <option key={label} value={label === 'A+' ? '4.0' : point}>{label}</option>)}
    </>
  );

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Calculator type" className="grid gap-2 sm:grid-cols-3">
        {([['gpa', 'Semester GPA'], ['cgpa', 'CGPA'], ['school', 'High School GPA']] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={mode === id ? `${BTN} min-h-12 bg-[#14532D] text-white` : `${LIGHT} min-h-12`}>{label}</button>
        ))}
      </div>

      <div className="space-y-2 rounded-2xl border-2 border-[#14532D] bg-white p-4">
        {mode === 'cgpa' && (
          <label className="block text-sm font-bold text-[#052E16]">Grading scale
            <select value={scale} onChange={(e) => setScale(Number(e.target.value))} className={`${FIELD} mt-1`}>
              <option value={4}>4.0</option><option value={4.3}>4.3</option><option value={5}>5.0</option><option value={10}>10.0</option>
            </select>
          </label>
        )}
        {rows.map((row, i) => (
          <div key={`${mode}-${i}`} className={`grid gap-2 ${mode === 'school' ? 'grid-cols-[1fr_1fr_1.2fr_44px]' : 'grid-cols-[1fr_1.4fr_44px]'}`}>
            <input type="number" inputMode="decimal" aria-label={`Credits ${i + 1}`} placeholder="Credits" value={row.credit} onChange={(e) => edit(i, 'credit', e.target.value)} className={FIELD} />
            {mode === 'cgpa' ? (
              <input type="number" inputMode="decimal" step="0.01" aria-label={`GPA ${i + 1}`} placeholder="Semester GPA" value={row.point} onChange={(e) => edit(i, 'point', e.target.value)} className={FIELD} />
            ) : (
              <select aria-label={`Grade ${i + 1}`} value={row.point} onChange={(e) => edit(i, 'point', e.target.value)} className={FIELD}>{grades}</select>
            )}
            {mode === 'school' && (
              <select aria-label={`Class level ${i + 1}`} value={row.level} onChange={(e) => edit(i, 'level', e.target.value)} className={FIELD}>
                <option value="0">Regular</option><option value="0.5">Honors</option><option value="1">AP / IB</option>
              </select>
            )}
            <button type="button" aria-label={`Remove row ${i + 1}`} disabled={rows.length === 1} onClick={() => setRows(rows.filter((_, n) => n !== i))} className="flex h-11 items-center justify-center rounded-xl text-[#991B1B] hover:bg-[#FEE2E2] disabled:opacity-30"><Trash2 size={18} aria-hidden="true" /></button>
          </div>
        ))}
        <button type="button" onClick={() => setRows([...rows, ...empty(1)])} className={LIGHT}><Plus size={16} aria-hidden="true" /> Add {noun}</button>
      </div>

      {mode !== 'school' && college.error && <p role="alert" className="rounded-xl border-2 border-[#991B1B] bg-[#FEE2E2] p-3 text-sm font-bold text-[#7F1D1D]">{college.error}</p>}

      <div aria-live="polite" className="rounded-2xl bg-[#052E16] p-6 text-center text-white">
        {result === null ? (
          <p className="font-display text-2xl font-semibold">Enter credits and grades</p>
        ) : (
          <>
            <p className="text-sm font-semibold text-[#86EFAC]">Your {mode === 'cgpa' ? 'CGPA' : mode === 'school' ? 'unweighted GPA' : 'GPA'}</p>
            <p className="font-display text-6xl font-semibold">{result.toFixed(2)}</p>
            <p className="mt-2 text-sm text-[#DCFCE7]">
              {mode === 'school' ? `Weighted GPA: ${school.weighted?.toFixed(2)} · ${school.credits} credits` : `Out of ${mode === 'cgpa' ? scale.toFixed(1) : '4.0'} · ${college.credits} credits`}
            </p>
          </>
        )}
      </div>

      <button type="button" onClick={() => { setCourses(empty(5)); setSemesters(empty(2)); setClasses(empty(6)); }} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>Clear</button>
    </div>
  );
}