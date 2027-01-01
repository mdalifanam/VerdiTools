export type Rgb = [number, number, number];

export const toHex = ([r, g, b]: Rgb) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();

export function toHsl([r, g, b]: Rgb) {
  const [x, y, z] = [r / 255, g / 255, b / 255];
  const max = Math.max(x, y, z);
  const min = Math.min(x, y, z);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  if (d) h = max === x ? ((y - z) / d + 6) % 6 : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
  const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  return `hsl(${Math.round(h * 60)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

// Group similar pixels and return the most common colours (transparent pixels are skipped)
export function mainColors(data: Uint8ClampedArray, count = 6): Rgb[] {
  const groups = new Map<number, [number, number, number, number]>();
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    const key = ((data[i] >> 5) << 6) | ((data[i + 1] >> 5) << 3) | (data[i + 2] >> 5);
    const group = groups.get(key) ?? [0, 0, 0, 0];
    group[0] += data[i];
    group[1] += data[i + 1];
    group[2] += data[i + 2];
    group[3] += 1;
    groups.set(key, group);
  }
  return [...groups.values()]
    .sort((a, b) => b[3] - a[3])
    .slice(0, count)
    .map(([r, g, b, n]) => [Math.round(r / n), Math.round(g / n), Math.round(b / n)]);
}