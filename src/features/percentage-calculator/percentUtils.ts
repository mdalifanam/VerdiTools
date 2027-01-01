export const format = (n: number) => (Number.isFinite(n) ? n.toLocaleString('en-US', {maximumFractionDigits: 2}) : '-');

export const percentOf = (percent: number, value: number) => (value * percent) / 100;
export const whatPercent = (part: number, whole: number) => (whole === 0 ? NaN : (part / whole) * 100);
export const percentChange = (from: number, to: number) => (from === 0 ? NaN : ((to - from) / Math.abs(from)) * 100);

// A second discount applies to the already reduced price; tax is added last
export function discount(price: number, first: number, second: number, tax: number) {
  const reduced = price * (1 - first / 100) * (1 - second / 100);
  const taxAmount = percentOf(tax, reduced);
  return {
    saved: price - reduced,
    tax: taxAmount,
    final: reduced + taxAmount,
    effective: price === 0 ? 0 : ((price - reduced) / price) * 100,
  };
}