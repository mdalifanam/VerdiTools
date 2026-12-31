const SIGNATURES: [string, RegExp][] = [
  ['image/png', /^iVBORw0KGgo/],
  ['image/jpeg', /^\/9j\//],
  ['image/gif', /^R0lGOD/],
  ['image/webp', /^UklGR.{6}XRUJQ/],
  ['image/bmp', /^Qk/],
  ['image/svg+xml', /^(PHN2Zy|PD94bWw)/],
];

// Accepts a full data URL or a bare Base64 string
export function parseBase64Image(input: string): {dataUrl: string; type: string; bytes: number} | null {
  const data = input.trim().replace(/^data:[^,]*;base64,/i, '').replace(/\s+/g, '').replace(/=+$/, '');
  if (!data || data.length % 4 === 1 || !/^[A-Za-z0-9+/]+$/.test(data)) return null;
  const type = SIGNATURES.find(([, pattern]) => pattern.test(data))?.[0];
  if (!type) return null;
  const padded = data + '='.repeat((4 - (data.length % 4)) % 4);
  return {dataUrl: `data:${type};base64,${padded}`, type, bytes: Math.floor((data.length * 3) / 4)};
}