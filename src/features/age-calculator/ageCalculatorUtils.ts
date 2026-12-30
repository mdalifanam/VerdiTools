export interface AgeMilestone {
  label: string;
  targetDate: string;
  daysAway: number;
  weekday: string;
}

export interface AgeCalculationResult {
  birthDateFormatted: string;
  referenceDateFormatted: string;
  isBirthdayToday: boolean;
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  remainingWeekDays: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  bornWeekday: string;
  bornInLeapYear: boolean;
  leapYearsLived: number;
  nextBirthdayDate: string;
  nextBirthdayWeekday: string;
  nextBirthdayAge: number;
  daysUntilNextBirthday: number;
  yearProgressPercent: number;
  halfBirthdayDate: string;
  halfBirthdayDaysAway: number;
  westernZodiac: string;
  chineseZodiac: string;
  generation: string;
  upcomingMilestones: AgeMilestone[];
}

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const CHINESE_ZODIAC = [
  'Rat',
  'Ox',
  'Tiger',
  'Rabbit',
  'Dragon',
  'Snake',
  'Horse',
  'Goat',
  'Monkey',
  'Rooster',
  'Dog',
  'Pig',
];

const MS_PER_DAY = 86_400_000;

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function daysInMonth(year: number, monthIndex: number): number {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

export function parseLocalDateInput(value: string): {
  year: number;
  month: number;
  day: number;
} | null {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (month < 0 || month > 11 || day < 1 || day > daysInMonth(year, month)) {
    return null;
  }
  return {year, month, day};
}

function toUtcTimestamp(year: number, month: number, day: number): number {
  return Date.UTC(year, month, day);
}

function formatUtcDate(timestamp: number): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(timestamp));
}

function getWeekdayName(timestamp: number): string {
  return WEEKDAYS[new Date(timestamp).getUTCDay()];
}

function getBirthdayTimestamp(year: number, month: number, day: number): number {
  // Handle Feb 29 birthdays cleanly in non-leap years as Feb 28
  const safeDay =
    month === 1 && day === 29 && !isLeapYear(year) ? 28 : day;
  return toUtcTimestamp(year, month, safeDay);
}

function getWesternZodiac(month: number, day: number): string {
  const md = (month + 1) * 100 + day;
  if (md >= 321 && md <= 419) return 'Aries';
  if (md >= 420 && md <= 520) return 'Taurus';
  if (md >= 521 && md <= 620) return 'Gemini';
  if (md >= 621 && md <= 722) return 'Cancer';
  if (md >= 723 && md <= 822) return 'Leo';
  if (md >= 823 && md <= 922) return 'Virgo';
  if (md >= 923 && md <= 1022) return 'Libra';
  if (md >= 1023 && md <= 1121) return 'Scorpio';
  if (md >= 1122 && md <= 1221) return 'Sagittarius';
  if (md >= 1222 || md <= 119) return 'Capricorn';
  if (md >= 120 && md <= 218) return 'Aquarius';
  return 'Pisces';
}

function getChineseZodiac(year: number): string {
  const index = (((year - 1900) % 12) + 12) % 12;
  return CHINESE_ZODIAC[index];
}

function getGenerationLabel(year: number): string {
  if (year >= 2025) return 'Generation Beta';
  if (year >= 2013) return 'Generation Alpha';
  if (year >= 1997) return 'Generation Z';
  if (year >= 1981) return 'Millennial';
  if (year >= 1965) return 'Generation X';
  if (year >= 1946) return 'Baby Boomer';
  if (year >= 1928) return 'Silent Generation';
  return 'Greatest Generation';
}

function countLeapDaysBetween(startMs: number, endMs: number): number {
  const startYear = new Date(startMs).getUTCFullYear();
  const endYear = new Date(endMs).getUTCFullYear();
  let count = 0;
  for (let year = startYear; year <= endYear; year += 1) {
    if (!isLeapYear(year)) continue;
    const feb29 = Date.UTC(year, 1, 29);
    if (feb29 >= startMs && feb29 <= endMs) {
      count += 1;
    }
  }
  return count;
}

export function getTodayInputValue(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateAgeDetails(
  birthDateStr: string,
  referenceDateStr: string,
): {result: AgeCalculationResult | null; error: string | null} {
  const birth = parseLocalDateInput(birthDateStr);
  const ref = parseLocalDateInput(referenceDateStr);

  if (!birth) {
    return {result: null, error: 'Please select a valid date of birth.'};
  }
  if (!ref) {
    return {result: null, error: 'Please select a valid reference date.'};
  }

  const birthMs = toUtcTimestamp(birth.year, birth.month, birth.day);
  const refMs = toUtcTimestamp(ref.year, ref.month, ref.day);

  if (birthMs > refMs) {
    return {
      result: null,
      error: 'Date of birth cannot be later than the reference date.',
    };
  }

  // Count whole months first, then the days left over (month ends are clamped)
  const monthAnchor = (count: number) => {
    const index = birth.month + count;
    const year = birth.year + Math.floor(index / 12);
    const month = index % 12;
    return toUtcTimestamp(year, month, Math.min(birth.day, daysInMonth(year, month)));
  };
  let wholeMonths = (ref.year - birth.year) * 12 + ref.month - birth.month;
  if (monthAnchor(wholeMonths) > refMs) wholeMonths -= 1;
  let years = Math.floor(wholeMonths / 12);
  let months = wholeMonths % 12;
  let days = Math.round((refMs - monthAnchor(wholeMonths)) / MS_PER_DAY);

  const totalDays = Math.floor((refMs - birthMs) / MS_PER_DAY);
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingWeekDays = totalDays % 7;
  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;
  const totalSeconds = totalMinutes * 60;

  // Previous and next birthday relative to reference date
  let nextBirthdayMs = getBirthdayTimestamp(ref.year, birth.month, birth.day);
  let lastBirthdayMs = getBirthdayTimestamp(ref.year - 1, birth.month, birth.day);
  let isBirthdayToday = false;

  if (nextBirthdayMs === refMs) {
    isBirthdayToday = true;
    // Normalize Feb 29 birthdays observed on Feb 28 in non-leap years
    if (birth.month === 1 && birth.day === 29 && !isLeapYear(ref.year)) {
      years = ref.year - birth.year;
      months = 0;
      days = 0;
    }
    lastBirthdayMs = nextBirthdayMs;
    nextBirthdayMs = getBirthdayTimestamp(ref.year + 1, birth.month, birth.day);
  } else if (nextBirthdayMs < refMs) {
    lastBirthdayMs = nextBirthdayMs;
    nextBirthdayMs = getBirthdayTimestamp(ref.year + 1, birth.month, birth.day);
  }

  const totalMonths = years * 12 + months;

  const daysUntilNextBirthday = Math.round((nextBirthdayMs - refMs) / MS_PER_DAY);
  const cycleDays = Math.max(1, Math.round((nextBirthdayMs - lastBirthdayMs) / MS_PER_DAY));
  const elapsedInYear = isBirthdayToday
    ? 100
    : Math.round(((refMs - lastBirthdayMs) / (cycleDays * MS_PER_DAY)) * 100);
  const yearProgressPercent = Math.max(0, Math.min(100, elapsedInYear));
  const nextBirthdayAge = years + 1;

  // Half birthday (6 months from birth month/day)
  const halfMonth = (birth.month + 6) % 12;
  const halfDayThisYear = Math.min(birth.day, daysInMonth(ref.year, halfMonth));
  let halfBirthdayMs = toUtcTimestamp(ref.year, halfMonth, halfDayThisYear);
  if (halfBirthdayMs < refMs) {
    const nextYear = ref.year + 1;
    halfBirthdayMs = toUtcTimestamp(
      nextYear,
      halfMonth,
      Math.min(birth.day, daysInMonth(nextYear, halfMonth)),
    );
  }
  const halfBirthdayDaysAway = Math.round((halfBirthdayMs - refMs) / MS_PER_DAY);

  // Upcoming milestones (day & age milestones)
  const candidates: Array<{label: string; ms: number}> = [];
  const ageMilestones = [18, 21, 25, 30, 40, 50, 60, 65, 70, 75, 80, 90, 100];
  for (const age of ageMilestones) {
    if (age > years) {
      candidates.push({
        label: `${age}${age % 10 === 1 ? 'st' : 'th'} birthday`,
        ms: getBirthdayTimestamp(birth.year + age, birth.month, birth.day),
      });
    }
  }

  const dayMilestones = [1000, 5000, 10000, 15000, 20000, 25000, 30000];
  for (const d of dayMilestones) {
    if (d > totalDays) {
      candidates.push({
        label: `${d.toLocaleString()} days alive`,
        ms: birthMs + d * MS_PER_DAY,
      });
    }
  }

  const billionSecDays = Math.ceil(1_000_000_000 / 86400);
  if (billionSecDays > totalDays) {
    candidates.push({
      label: '1 billion seconds alive',
      ms: birthMs + billionSecDays * MS_PER_DAY,
    });
  }

  const upcomingMilestones: AgeMilestone[] = candidates
    .sort((a, b) => a.ms - b.ms)
    .slice(0, 4)
    .map((item) => ({
      label: item.label,
      targetDate: formatUtcDate(item.ms),
      daysAway: Math.round((item.ms - refMs) / MS_PER_DAY),
      weekday: getWeekdayName(item.ms),
    }));

  return {
    error: null,
    result: {
      birthDateFormatted: formatUtcDate(birthMs),
      referenceDateFormatted: formatUtcDate(refMs),
      isBirthdayToday,
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      remainingWeekDays,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      bornWeekday: getWeekdayName(birthMs),
      bornInLeapYear: isLeapYear(birth.year),
      leapYearsLived: countLeapDaysBetween(birthMs, refMs),
      nextBirthdayDate: formatUtcDate(nextBirthdayMs),
      nextBirthdayWeekday: getWeekdayName(nextBirthdayMs),
      nextBirthdayAge,
      daysUntilNextBirthday,
      yearProgressPercent,
      halfBirthdayDate: formatUtcDate(halfBirthdayMs),
      halfBirthdayDaysAway,
      westernZodiac: getWesternZodiac(birth.month, birth.day),
      chineseZodiac: getChineseZodiac(birth.year),
      generation: getGenerationLabel(birth.year),
      upcomingMilestones,
    },
  };
}

export function buildAgeReport(result: AgeCalculationResult): string {
  const lines = [
    'VerdiTools — Age Calculator Report',
    '==================================',
    `Date of birth: ${result.birthDateFormatted} (${result.bornWeekday})`,
    `Calculated as of: ${result.referenceDateFormatted}`,
    '',
    `EXACT AGE: ${result.years} years, ${result.months} months, ${result.days} days`,
    '',
    'TIME LIVED',
    `- Total months: ${result.totalMonths.toLocaleString()}`,
    `- Total weeks: ${result.totalWeeks.toLocaleString()} weeks, ${result.remainingWeekDays} days`,
    `- Total days: ${result.totalDays.toLocaleString()}`,
    `- Total hours: ${result.totalHours.toLocaleString()}`,
    `- Total minutes: ${result.totalMinutes.toLocaleString()}`,
    `- Total seconds: ${result.totalSeconds.toLocaleString()}`,
    '',
    'NEXT BIRTHDAY',
    `- Date: ${result.nextBirthdayDate} (${result.nextBirthdayWeekday})`,
    `- Turning: ${result.nextBirthdayAge}`,
    `- Countdown: ${result.daysUntilNextBirthday.toLocaleString()} days`,
    '',
    'BIRTH DETAILS',
    `- Generation: ${result.generation}`,
    `- Western zodiac: ${result.westernZodiac}`,
    `- Chinese zodiac: ${result.chineseZodiac}`,
    `- Leap year birth: ${result.bornInLeapYear ? 'Yes' : 'No'} (leap days lived: ${result.leapYearsLived})`,
    `- Half-birthday: ${result.halfBirthdayDate}`,
  ];

  if (result.upcomingMilestones.length > 0) {
    lines.push('', 'UPCOMING MILESTONES');
    result.upcomingMilestones.forEach((m) => {
      lines.push(
        `- ${m.label}: ${m.targetDate} (${m.daysAway.toLocaleString()} days away)`,
      );
    });
  }

  return lines.join('\n');
}