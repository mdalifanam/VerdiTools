export type JsonActionMode = 'format-2' | 'format-4' | 'minify';

export interface JsonProcessResult {
  valid: boolean;
  output: string;
  error?: string;
  sizeBytes: number;
  lines: number;
  rootType?: string;
}

export const SAMPLE_JSON_TEXT = `{"name":"VerdiTools","tagline":"Simple Tools. Better Work.","free":true,"categories":["Text Tools","Developer Tools","Calculators"],"stats":{"tools":8,"uploads":0}}`;

function sortJsonKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortJsonKeys);
  }
  if (value !== null && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(record).sort((a, b) => a.localeCompare(b))) {
      sorted[key] = sortJsonKeys(record[key]);
    }
    return sorted;
  }
  return value;
}

function getRootType(value: unknown): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) return `Array (${value.length} items)`;
  if (typeof value === 'object') {
    const keys = Object.keys(value as Record<string, unknown>).length;
    return `Object (${keys} ${keys === 1 ? 'key' : 'keys'})`;
  }
  return typeof value;
}

export function processJson(
  input: string,
  mode: JsonActionMode,
  sortKeys: boolean,
): JsonProcessResult {
  try {
    const parsed: unknown = JSON.parse(input);
    const prepared = sortKeys ? sortJsonKeys(parsed) : parsed;

    const output =
      mode === 'minify'
        ? JSON.stringify(prepared)
        : JSON.stringify(prepared, null, mode === 'format-4' ? 4 : 2);

    const sizeBytes = new TextEncoder().encode(output).length;
    const lines = output ? output.split('\n').length : 0;

    return {
      valid: true,
      output,
      sizeBytes,
      lines,
      rootType: getRootType(parsed),
    };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Invalid JSON syntax.';
    return {
      valid: false,
      output: '',
      error: message,
      sizeBytes: 0,
      lines: 0,
    };
  }
}