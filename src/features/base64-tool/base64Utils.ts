export type Base64Mode = 'encode' | 'decode';

export interface Base64ProcessResult {
  valid: boolean;
  output: string;
  error?: string;
  inputBytes: number;
  outputBytes: number;
}

export const SAMPLE_PLAIN_TEXT = 'VerdiTools — Simple Tools. Better Work.';
export const SAMPLE_BASE64_TEXT = 'VmVyZGlUb29scyDigJQgU2ltcGxlIFRvb2xzLiBCZXR0ZXIgV29yay4=';

function encodeUtf8ToBase64(input: string, urlSafe: boolean): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const encoded = btoa(binary);
  if (!urlSafe) return encoded;
  return encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64ToUtf8(input: string): string {
  const cleaned = input.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
  if (!cleaned) return '';
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned)) {
    throw new Error('Contains invalid Base64 characters.');
  }
  const padLength = (4 - (cleaned.length % 4)) % 4;
  const padded = cleaned + '='.repeat(padLength);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8', {fatal: false}).decode(bytes);
}

export function processBase64(
  input: string,
  mode: Base64Mode,
  urlSafe: boolean,
): Base64ProcessResult {
  const encoder = new TextEncoder();
  const inputBytes = encoder.encode(input).length;

  try {
    const output =
      mode === 'encode'
        ? encodeUtf8ToBase64(input, urlSafe)
        : decodeBase64ToUtf8(input);
    return {
      valid: true,
      output,
      inputBytes,
      outputBytes: encoder.encode(output).length,
    };
  } catch {
    return {
      valid: false,
      output: '',
      error:
        'Invalid Base64 string. Make sure it only contains Base64 characters (A–Z, a–z, 0–9, +, /, -, _, =).',
      inputBytes,
      outputBytes: 0,
    };
  }
}