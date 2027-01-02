export interface YearRow {year: number; principal: number; interest: number; balance: number}

// Month by month repayment with an optional extra payment
export function loanSchedule(amount: number, annualRate: number, months: number, extra = 0) {
  const r = annualRate / 1200;
  const payment = r === 0 ? amount / months : (amount * r) / (1 - Math.pow(1 + r, -months));
  const years: YearRow[] = [];
  let balance = amount;
  let totalInterest = 0;
  let month = 0;
  while (balance > 0.005 && month < months) {
    const interest = balance * r;
    const principal = month === months - 1 ? balance : Math.min(balance, payment + extra - interest);
    balance -= principal;
    totalInterest += interest;
    if (month % 12 === 0) years.push({year: month / 12 + 1, principal: 0, interest: 0, balance: 0});
    const row = years[years.length - 1];
    row.principal += principal;
    row.interest += interest;
    row.balance = Math.max(0, balance);
    month += 1;
  }
  return {payment, totalInterest, totalPaid: amount + totalInterest, months: month, years};
}

export const simpleInterest = (amount: number, rate: number, years: number) => (amount * rate * years) / 100;

export const compoundTotal = (amount: number, rate: number, years: number, timesPerYear: number) =>
  amount * Math.pow(1 + rate / 100 / timesPerYear, timesPerYear * years);