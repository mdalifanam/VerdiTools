export interface JwtDecodedResult {
  valid: boolean;
  error?: string;
  header?: Record<string, unknown>;
  payload?: Record<string, unknown>;
  headerPretty?: string;
  payloadPretty?: string;
  signature?: string;
  algorithm?: string;
  tokenType?: string;
  issuedAt?: string;
  notBefore?: string;
  expiresAt?: string;
  isExpired?: boolean;
}

export const SAMPLE_JWT_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzEwMjQiLCJuYW1lIjoiV2ViIERldmVsb3BlciIsInJvbGUiOiJhZG1pbiIsImlzcyI6InZlcmRpdG9vbHMiLCJpYXQiOjE3MzUwMDAwMDAsImV4cCI6MTg5MzQ1NjAwMH0.dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk';

function decodeBase64UrlToUtf8(segment: string): string {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)) {
    throw new Error('Invalid Base64URL characters.');
  }
  const padLength = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + '='.repeat(padLength);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8', {fatal: false}).decode(bytes);
}

function formatUnixTimestamp(value: unknown): string | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return undefined;
  }
  const date = new Date(value * 1000);
  if (Number.isNaN(date.getTime())) {
    return undefined;
  }
  return date.toLocaleString();
}

export function decodeJwt(rawInput: string): JwtDecodedResult {
  const cleaned = rawInput
    .trim()
    .replace(/^Bearer\s+/i, '')
    .replace(/\s+/g, '');

  const parts = cleaned.split('.');
  if (parts.length !== 3 || !parts[0] || !parts[1]) {
    return {
      valid: false,
      error:
        'A valid JWT must have 3 dot-separated parts: header.payload.signature',
    };
  }

  try {
    const headerRaw = decodeBase64UrlToUtf8(parts[0]);
    const payloadRaw = decodeBase64UrlToUtf8(parts[1]);

    const headerParsed: unknown = JSON.parse(headerRaw);
    const payloadParsed: unknown = JSON.parse(payloadRaw);

    if (
      !headerParsed ||
      typeof headerParsed !== 'object' ||
      Array.isArray(headerParsed) ||
      !payloadParsed ||
      typeof payloadParsed !== 'object' ||
      Array.isArray(payloadParsed)
    ) {
      return {
        valid: false,
        error: 'JWT header and payload must decode into JSON objects.',
      };
    }

    const header = headerParsed as Record<string, unknown>;
    const payload = payloadParsed as Record<string, unknown>;

    const expNumber = typeof payload.exp === 'number' ? payload.exp : undefined;
    const isExpired =
      expNumber !== undefined ? expNumber * 1000 < Date.now() : undefined;

    return {
      valid: true,
      header,
      payload,
      headerPretty: JSON.stringify(header, null, 2),
      payloadPretty: JSON.stringify(payload, null, 2),
      signature: parts[2],
      algorithm: typeof header.alg === 'string' ? header.alg : undefined,
      tokenType: typeof header.typ === 'string' ? header.typ : undefined,
      issuedAt: formatUnixTimestamp(payload.iat),
      notBefore: formatUnixTimestamp(payload.nbf),
      expiresAt: formatUnixTimestamp(payload.exp),
      isExpired,
    };
  } catch {
    return {
      valid: false,
      error:
        'Could not decode JWT header or payload. Make sure the token is valid Base64URL-encoded JSON.',
    };
  }
}