export type MarginMode = 'price' | 'margin' | 'markup';

// value is the selling price, the wanted margin % or the wanted markup %
export function profit(mode: MarginMode, cost: number, value: number) {
  if (!(cost > 0) || !Number.isFinite(value) || value < 0) return null;
  if (mode === 'margin' && value >= 100) return null;
  const price = mode === 'price' ? value : mode === 'margin' ? cost / (1 - value / 100) : cost * (1 + value / 100);
  const amount = price - cost;
  return {price, profit: amount, margin: price > 0 ? (amount / price) * 100 : null, markup: (amount / cost) * 100};
}