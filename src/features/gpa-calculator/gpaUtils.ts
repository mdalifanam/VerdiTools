// Common US letter grade scale (schools can differ)
export const GRADES: [string, number][] = [['A+', 4], ['A', 4], ['A-', 3.7], ['B+', 3.3], ['B', 3], ['B-', 2.7], ['C+', 2.3], ['C', 2], ['C-', 1.7], ['D+', 1.3], ['D', 1], ['D-', 0.7], ['F', 0]];
export const PERCENT_RANGES = ['97–100', '93–96', '90–92', '87–89', '83–86', '80–82', '77–79', '73–76', '70–72', '67–69', '63–66', '60–62', 'Below 60'];

// Credit weighted average, used for a semester GPA and for CGPA
export function weightedGpa(rows: {credit: string; point: string}[], max = 4) {
  let credits = 0;
  let total = 0;
  for (const row of rows) {
    const credit = Number(row.credit);
    if (row.point === '' || !(credit > 0)) continue;
    const point = Number(row.point);
    if (!(point >= 0 && point <= max)) return {error: `Grade points must be between 0 and ${max}.`};
    credits += credit;
    total += credit * point;
  }
  return credits ? {gpa: total / credits, credits} : {};
}

// High school: Honors adds 0.5 and AP / IB adds 1.0 to passing grades
export function highSchoolGpa(rows: {credit: string; point: string; level: string}[]) {
  const unweighted = weightedGpa(rows);
  const weighted = weightedGpa(
    rows.map((r) => ({credit: r.credit, point: r.point !== '' && Number(r.point) > 0 ? String(Number(r.point) + Number(r.level)) : r.point})),
    5,
  );
  return {unweighted: unweighted.gpa, weighted: weighted.gpa, credits: unweighted.credits};
}