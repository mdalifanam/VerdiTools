import React, {useRef, useState} from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Download,
  Lock,
  RotateCcw,
} from 'lucide-react';
import {
  buildAgeReport,
  calculateAgeDetails,
  getTodayInputValue,
  type AgeCalculationResult,
} from './ageCalculatorUtils';

export function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('');
  const [referenceDate, setReferenceDate] = useState(getTodayInputValue);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AgeCalculationResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const outputRef = useRef<HTMLDivElement>(null);
  const birthInputRef = useRef<HTMLInputElement>(null);

  const handleCalculate = (event?: React.FormEvent) => {
    if (event) event.preventDefault();
    const {result: computed, error: calcError} = calculateAgeDetails(
      birthDate,
      referenceDate,
    );

    if (calcError || !computed) {
      setError(calcError ?? 'Please select a valid date of birth.');
      birthInputRef.current?.focus();
      return;
    }

    setError(null);
    setResult(computed);
    setCopied(false);
    setDownloaded(false);
    requestAnimationFrame(() => {
      outputRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  };

  const handleCopyReport = async () => {
    if (!result) return;
    const text = buildAgeReport(result);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadReport = () => {
    if (!result) return;
    const text = buildAgeReport(result);
    const blob = new Blob([text], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-age-report.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  const handleReset = () => {
    setBirthDate('');
    setReferenceDate(getTodayInputValue());
    setError(null);
    setResult(null);
    setCopied(false);
    setDownloaded(false);
    requestAnimationFrame(() => birthInputRef.current?.focus());
  };

  const scrollToInputs = () => {
    birthInputRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    setTimeout(() => birthInputRef.current?.focus(), 220);
  };

  const inputCard = (
    <form
      onSubmit={handleCalculate}
      noValidate
      className={`overflow-hidden rounded-2xl border bg-white ${
        result
          ? 'border-[#E5E7EB]'
          : 'border-[#E5E7EB] shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]'
      }`}
    >
      <div className="border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3.5 sm:px-7">
        <p className="text-sm font-medium text-[#1F2937]">
          {result ? 'Change dates & recalculate' : 'Enter your date of birth'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 px-5 py-6 sm:grid-cols-2 sm:px-7 sm:py-7">
        <div>
          <label
            htmlFor="age-birth-date"
            className="block text-sm font-medium text-[#1F2937]"
          >
            Date of birth
          </label>
          <input
            ref={birthInputRef}
            id="age-birth-date"
            type="date"
            value={birthDate}
            max={referenceDate || undefined}
            onChange={(event) => {
              setBirthDate(event.target.value);
              if (error) setError(null);
            }}
            aria-invalid={Boolean(error)}
            className="vt-transition mt-2 h-12 w-full rounded-xl border border-[#E5E7EB] bg-white px-4 text-[15px] text-[#1F2937] focus:border-[#166534] focus:outline-none focus:ring-4 focus:ring-[#DCFCE7]/70"
          />
        </div>

        <div>
          <label
            htmlFor="age-reference-date"
            className="block text-sm font-medium text-[#1F2937]"
          >
            Calculate age as of
          </label>
          <input
            id="age-reference-date"
            type="date"
            value={referenceDate}
            onChange={(event) => {
              setReferenceDate(event.target.value);
              if (error) setError(null);
            }}
            className="vt-transition mt-2 h-12 w-full rounded-xl border border-[#E5E7EB] bg-white px-4 text-[15px] text-[#1F2937] focus:border-[#166534] focus:outline-none focus:ring-4 focus:ring-[#DCFCE7]/70"
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="border-t border-[#FEE2E2] bg-[#FEF2F2]/70 px-5 py-2.5 text-xs font-medium text-[#B91C1C] sm:px-7"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <span className="inline-flex items-center gap-1.5 text-xs text-[#6B7280]">
          <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
          <span>Calculated locally in your browser. Dates are never stored.</span>
        </span>

        <button
          type="submit"
          className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#166534] active:scale-[0.98]"
        >
          <span>{result ? 'Recalculate Age' : 'Calculate Age'}</span>
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </form>
  );

  return (
    <div ref={outputRef} className="scroll-mt-24 space-y-6">
      {result && (
        <section
          aria-label="Age calculation report"
          className="vt-reveal overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
        >
          {/* Report Header */}
          <div className="flex flex-col gap-4 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <p className="text-xs font-medium text-[#166534]">
                {result.isBirthdayToday
                  ? `Happy ${result.years}${result.years === 1 ? 'st' : 'th'} Birthday!`
                  : `Born on ${result.bornWeekday}, ${result.birthDateFormatted}`}
              </p>
              <h2 className="mt-1 font-display text-[clamp(2.1rem,4vw,3rem)] font-medium leading-[1.08] tracking-[0.005em] text-[#14532D] tabular-nums">
                {result.years} Years · {result.months} Months · {result.days} Days
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyReport}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#BBF7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50"
              >
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copy report</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadReport}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#BBF7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50"
              >
                {downloaded ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download size={14} aria-hidden="true" />
                    <span>Download TXT</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={scrollToInputs}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#1F2937] hover:bg-[#F9FAFB]"
              >
                <ArrowDown size={13} aria-hidden="true" />
                <span>Edit dates</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#6B7280] hover:text-[#1F2937]"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* 1. Total Time Lived Grid */}
          <div className="grid grid-cols-2 border-b border-[#E5E7EB] lg:grid-cols-3">
            {[
              {label: 'Total months', value: result.totalMonths.toLocaleString()},
              {
                label: 'Total weeks',
                value: `${result.totalWeeks.toLocaleString()} w ${result.remainingWeekDays} d`,
              },
              {label: 'Total days', value: result.totalDays.toLocaleString()},
              {label: 'Total hours', value: result.totalHours.toLocaleString()},
              {label: 'Total minutes', value: result.totalMinutes.toLocaleString()},
              {label: 'Total seconds', value: result.totalSeconds.toLocaleString()},
            ].map((item, idx) => (
              <div
                key={item.label}
                className={`border-[#E5E7EB] px-5 py-5 sm:px-7 sm:py-6 ${
                  idx % 2 === 0 ? 'border-r' : ''
                } ${idx % 3 !== 2 ? 'lg:border-r' : 'lg:border-r-0'} ${
                  idx < 4 ? 'border-b' : ''
                } ${idx >= 3 && idx < 4 ? 'lg:border-b-0' : ''}`}
              >
                <p className="text-xs font-medium text-[#6B7280]">{item.label}</p>
                <p className="mt-1.5 font-display text-[28px] font-medium tabular-nums leading-none text-[#1F2937] sm:text-[32px]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* 2. Next Birthday Countdown + Personal Birth Details */}
          <div className="grid grid-cols-1 divide-y divide-[#E5E7EB] border-b border-[#E5E7EB] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <div className="px-5 py-6 sm:px-7 sm:py-7">
              <h3 className="font-display text-[20px] font-medium tracking-[0.005em] text-[#1F2937]">
                Next Birthday Countdown
              </h3>
              <p className="mt-3 font-display text-4xl font-medium tabular-nums text-[#14532D]">
                {result.daysUntilNextBirthday.toLocaleString()}{' '}
                <span className="text-xl font-normal text-[#6B7280]">days</span>
              </p>
              <p className="mt-1.5 text-sm text-[#4B5563]">
                {result.nextBirthdayWeekday}, {result.nextBirthdayDate} · Turning{' '}
                {result.nextBirthdayAge}
              </p>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs text-[#6B7280] tabular-nums">
                  <span>Progress through current year</span>
                  <span>{result.yearProgressPercent}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
                  <div
                    className="vt-transition h-full rounded-full bg-[#14532D]"
                    style={{width: `${result.yearProgressPercent}%`}}
                  />
                </div>
              </div>

              <p className="mt-5 border-t border-[#F3F4F6] pt-3.5 text-xs text-[#6B7280]">
                Next half-birthday:{' '}
                <span className="font-medium text-[#1F2937]">
                  {result.halfBirthdayDate}
                </span>{' '}
                ({result.halfBirthdayDaysAway.toLocaleString()} days away)
              </p>
            </div>

            <div className="px-5 py-6 sm:px-7 sm:py-7">
              <h3 className="font-display text-[20px] font-medium tracking-[0.005em] text-[#1F2937]">
                Birth Details
              </h3>
              <dl className="mt-4 divide-y divide-[#F3F4F6] text-sm">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#6B7280]">Day of week born</dt>
                  <dd className="font-medium text-[#1F2937]">{result.bornWeekday}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#6B7280]">Generation</dt>
                  <dd className="font-medium text-[#1F2937]">{result.generation}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#6B7280]">Western zodiac</dt>
                  <dd className="font-medium text-[#1F2937]">{result.westernZodiac}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#6B7280]">Chinese zodiac</dt>
                  <dd className="font-medium text-[#1F2937]">{result.chineseZodiac}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#6B7280]">Leap year birth</dt>
                  <dd className="font-medium text-[#1F2937] tabular-nums">
                    {result.bornInLeapYear ? 'Yes' : 'No'} · {result.leapYearsLived} Feb
                    29s lived
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* 3. Upcoming Milestones */}
          {result.upcomingMilestones.length > 0 && (
            <div className="px-5 py-6 sm:px-7 sm:py-7">
              <h3 className="font-display text-[20px] font-medium tracking-[0.005em] text-[#1F2937]">
                Upcoming Milestones
              </h3>
              <ul className="mt-4 divide-y divide-[#F3F4F6]">
                {result.upcomingMilestones.map((milestone) => (
                  <li
                    key={milestone.label}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                  >
                    <div>
                      <span className="font-medium text-[#14532D]">
                        {milestone.label}
                      </span>
                      <span className="mx-2 text-[#D1D5DB]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#6B7280]">
                        {milestone.weekday}, {milestone.targetDate}
                      </span>
                    </div>
                    <span className="tabular-nums text-xs font-medium text-[#374151]">
                      in {milestone.daysAway.toLocaleString()} days
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {inputCard}

      {!result && (
        <p className="text-center text-xs text-[#6B7280]">
          Enter just your date of birth to see exact age, total life lived, next
          birthday countdown, weekday born, zodiac signs, generation, and upcoming
          milestones.
        </p>
      )}
    </div>
  );
}
