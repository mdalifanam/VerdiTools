export type CsvJsonMode = 'csv-to-json' | 'json-to-csv';

export interface CsvJsonResult {
  valid: boolean;
  output: string;
  error?: string;
  rowCount: number;
  columnCount: number;
  outputBytes: number;
}

export const SAMPLE_CSV_TEXT = `name,category,free,rating
Word Counter,Text Tools,true,4.9
JSON Formatter,Developer Tools,true,4.8
Age Calculator,Calculators,true,4.9`;

export const SAMPLE_JSON_TEXT = `[
  {
    "name": "Word Counter",
    "category": "Text Tools",
    "free": true,
    "rating": 4.9
  },
  {
    "name": "JSON Formatter",
    "category": "Developer Tools",
    "free": true,
    "rating": 4.8
  },
  {
    "name": "Age Calculator",
    "category": "Calculators",
    "free": true,
    "rating": 4.9
  }
]`;

function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  const src = text.replace(/\r\n?/g, '\n');

  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    const next = src[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}

function parseCellValue(raw: string, autoType: boolean): string | number | boolean {
  const trimmed = raw.trim();
  if (!autoType) return trimmed;
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  // Phone numbers (+880...), leading zeros and very long IDs stay as text
  if (/^-?(0|[1-9]\d*)(\.\d+)?$/.test(trimmed) && trimmed.replace(/\D/g, '').length <= 15) {
    return Number(trimmed);
  }
  return trimmed;
}

function escapeCsvCell(value: unknown): string {
  const str =
    value === null || value === undefined
      ? ''
      : typeof value === 'object'
        ? JSON.stringify(value)
        : String(value);

  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function convertCsvToJson(input: string, autoType: boolean): CsvJsonResult {
  const rows = parseCsvRows(input.trim());
  if (rows.length < 2) {
    return {
      valid: false,
      output: '',
      error: 'CSV needs a header row and at least one data row.',
      rowCount: 0,
      columnCount: 0,
      outputBytes: 0,
    };
  }

  const seen = new Set<string>();
  const headers = rows[0].map((h, idx) => {
    const base = h.trim() || `column_${idx + 1}`;
    let name = base;
    for (let n = 2; seen.has(name); n += 1) name = `${base}_${n}`;
    seen.add(name);
    return name;
  });
  const dataRows = rows.slice(1).map((cols) => {
    const obj: Record<string, string | number | boolean> = {};
    headers.forEach((key, idx) => {
      obj[key] = parseCellValue(cols[idx] ?? '', autoType);
    });
    return obj;
  });

  const output = JSON.stringify(dataRows, null, 2);
  return {
    valid: true,
    output,
    rowCount: dataRows.length,
    columnCount: headers.length,
    outputBytes: new TextEncoder().encode(output).length,
  };
}

export function convertJsonToCsv(input: string): CsvJsonResult {
  try {
    const parsed: unknown = JSON.parse(input);
    const list = Array.isArray(parsed)
      ? parsed
      : parsed !== null && typeof parsed === 'object'
        ? [parsed]
        : null;

    if (!list || list.length === 0) {
      return {
        valid: false,
        output: '',
        error: 'JSON must be a non-empty array of objects (or a single object).',
        rowCount: 0,
        columnCount: 0,
        outputBytes: 0,
      };
    }

    const headerSet = new Set<string>();
    for (const item of list) {
      if (item !== null && typeof item === 'object' && !Array.isArray(item)) {
        for (const key of Object.keys(item as Record<string, unknown>)) {
          headerSet.add(key);
        }
      }
    }

    const headers = Array.from(headerSet);
    if (headers.length === 0) {
      return {
        valid: false,
        output: '',
        error: 'Each item in the JSON array must be an object with keys.',
        rowCount: 0,
        columnCount: 0,
        outputBytes: 0,
      };
    }

    const lines = [
      headers.map(escapeCsvCell).join(','),
      ...list.map((item) => {
        const record =
          item !== null && typeof item === 'object' && !Array.isArray(item)
            ? (item as Record<string, unknown>)
            : {};
        return headers.map((key) => escapeCsvCell(record[key])).join(',');
      }),
    ];

    const output = lines.join('\n');
    return {
      valid: true,
      output,
      rowCount: list.length,
      columnCount: headers.length,
      outputBytes: new TextEncoder().encode(output).length,
    };
  } catch (err) {
    return {
      valid: false,
      output: '',
      error: err instanceof Error ? err.message : 'Invalid JSON syntax.',
      rowCount: 0,
      columnCount: 0,
      outputBytes: 0,
    };
  }
}

export function convertCsvJson(
  input: string,
  mode: CsvJsonMode,
  autoType: boolean,
): CsvJsonResult {
  return mode === 'json-to-csv'
    ? convertJsonToCsv(input)
    : convertCsvToJson(input, autoType);
}