export interface RedirectHop {
  step: number;
  statusCode: number;
  statusText: string;
  location?: string;
  server?: string;
  category: 'success' | 'redirect' | 'client-error' | 'server-error' | 'other';
}

export interface RedirectAnalysisResult {
  hops: RedirectHop[];
  redirectCount: number;
  finalStatus: number | null;
  finalUrl: string | null;
  hasChain: boolean;
  hasLoop: boolean;
  usesTemporaryRedirect: boolean;
}

export interface LiveCheckResult {
  status: 'ok' | 'cors-blocked' | 'invalid-url';
  requestedUrl: string;
  finalUrl?: string;
  redirected?: boolean;
  httpStatus?: number;
  message: string;
  curlCommand: string;
}

export const SAMPLE_CURL_HEADERS = `HTTP/1.1 301 Moved Permanently
Location: https://tools.shavesmartly.com/word-counter
Server: Vercel

HTTP/2 302 Found
location: https://tools.shavesmartly.com/word-counter/
server: Vercel

HTTP/2 200 OK
content-type: text/html; charset=utf-8
server: Vercel`;

const STATUS_LABELS: Record<number, string> = {
  200: 'OK',
  301: 'Moved Permanently',
  302: 'Found (Temporary)',
  303: 'See Other',
  307: 'Temporary Redirect',
  308: 'Permanent Redirect',
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  410: 'Gone',
  500: 'Internal Server Error',
  502: 'Bad Gateway',
  503: 'Service Unavailable',
};

function categorizeStatus(code: number): RedirectHop['category'] {
  if (code >= 200 && code < 300) return 'success';
  if (code >= 300 && code < 400) return 'redirect';
  if (code >= 400 && code < 500) return 'client-error';
  if (code >= 500 && code < 600) return 'server-error';
  return 'other';
}

export function normalizeUrlInput(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const withProto = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    return new URL(withProto).href;
  } catch {
    return null;
  }
}

export function parseRedirectHeaders(rawHeaders: string): RedirectAnalysisResult {
  const normalized = rawHeaders.replace(/\r\n?/g, '\n').trim();
  if (!normalized) {
    return {
      hops: [],
      redirectCount: 0,
      finalStatus: null,
      finalUrl: null,
      hasChain: false,
      hasLoop: false,
      usesTemporaryRedirect: false,
    };
  }

  // Split blocks starting with HTTP/1.x or HTTP/2 or HTTP/3
  const lines = normalized.split('\n');
  const blocks: string[][] = [];
  let current: string[] = [];

  for (const line of lines) {
    if (/^HTTP\/\d(?:\.\d)?\s+\d{3}/i.test(line.trim())) {
      if (current.length > 0) blocks.push(current);
      current = [line.trim()];
    } else if (current.length > 0) {
      current.push(line);
    }
  }
  if (current.length > 0) blocks.push(current);

  const hops: RedirectHop[] = [];
  const seenLocations = new Set<string>();
  let hasLoop = false;

  for (const block of blocks) {
    const statusLine = block[0] ?? '';
    const match = statusLine.match(/^HTTP\/\d(?:\.\d)?\s+(\d{3})\s*(.*)$/i);
    if (!match) continue;

    const statusCode = Number(match[1]);
    const statusText =
      match[2]?.trim() || STATUS_LABELS[statusCode] || 'HTTP Response';

    let location: string | undefined;
    let server: string | undefined;

    for (const headerLine of block.slice(1)) {
      const colonIdx = headerLine.indexOf(':');
      if (colonIdx === -1) continue;
      const key = headerLine.slice(0, colonIdx).trim().toLowerCase();
      const value = headerLine.slice(colonIdx + 1).trim();
      if (key === 'location' && value) {
        location = value;
      } else if (key === 'server' && value) {
        server = value;
      }
    }

    if (location) {
      const normalizedLoc = location.toLowerCase();
      if (seenLocations.has(normalizedLoc)) {
        hasLoop = true;
      }
      seenLocations.add(normalizedLoc);
    }

    hops.push({
      step: hops.length + 1,
      statusCode,
      statusText,
      location,
      server,
      category: categorizeStatus(statusCode),
    });
  }

  const redirectHops = hops.filter((h) => h.category === 'redirect');
  const lastHop = hops[hops.length - 1];
  const lastLocation = [...hops].reverse().find((h) => h.location)?.location ?? null;

  return {
    hops,
    redirectCount: redirectHops.length,
    finalStatus: lastHop ? lastHop.statusCode : null,
    finalUrl: lastLocation,
    hasChain: redirectHops.length > 1,
    hasLoop,
    usesTemporaryRedirect: redirectHops.some(
      (h) => h.statusCode === 302 || h.statusCode === 307,
    ),
  };
}

export async function checkLiveUrlInBrowser(
  rawUrl: string,
): Promise<LiveCheckResult> {
  const normalized = normalizeUrlInput(rawUrl);
  if (!normalized) {
    return {
      status: 'invalid-url',
      requestedUrl: rawUrl,
      message: 'Please enter a valid URL (e.g. https://example.com).',
      curlCommand: 'curl -sIL https://example.com',
    };
  }

  const curlCommand = `curl -sIL "${normalized}"`;

  try {
    const response = await fetch(normalized, {
      method: 'GET',
      redirect: 'follow',
      mode: 'cors',
    });

    return {
      status: 'ok',
      requestedUrl: normalized,
      finalUrl: response.url || normalized,
      redirected: response.redirected,
      httpStatus: response.status,
      message: response.redirected
        ? `Redirected to ${response.url} (Final status: ${response.status}).`
        : `Reached directly with HTTP ${response.status} (no redirect detected).`,
      curlCommand,
    };
  } catch {
    return {
      status: 'cors-blocked',
      requestedUrl: normalized,
      message:
        'Browser security (CORS) blocked reading headers from this external domain. Run the curl command below and paste the output into "Analyze Headers" to inspect every hop.',
      curlCommand,
    };
  }
}