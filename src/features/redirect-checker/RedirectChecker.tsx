import {useState} from 'react';
import {Search} from 'lucide-react';
import {normalizeUrlInput, parseRedirectHeaders, SAMPLE_CURL_HEADERS} from './redirectCheckerUtils';

const BTN = 'vt-transition inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const FIELD = 'w-full rounded-xl border-2 border-[#A7D3B6] bg-white p-3 text-base text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';

interface Hop {url?: string; status: number; location?: string; server?: string}

export function RedirectChecker() {
  const [tab, setTab] = useState<'url' | 'headers'>('url');
  const [url, setUrl] = useState('');
  const [raw, setRaw] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [live, setLive] = useState<{hops: Hop[]; loop?: boolean; tooMany?: boolean} | null>(null);

  const check = async () => {
    const target = normalizeUrlInput(url);
    setError('');
    setLive(null);
    if (!target) return setError('Enter a valid URL, such as example.com.');
    setBusy(true);
    try {
      const response = await fetch(`/api/redirect-check?url=${encodeURIComponent(target)}`);
      const data = await response.json();
      if (data.error) setError(data.error);
      if (data.hops?.length) setLive(data);
    } catch {
      setError('The checker is not available right now. Use the Paste headers tab.');
    } finally {
      setBusy(false);
    }
  };

  const parsed = parseRedirectHeaders(raw);
  const hops: Hop[] = tab === 'url' ? live?.hops ?? [] : parsed.hops.map((h) => ({status: h.statusCode, location: h.location, server: h.server}));
  const loop = tab === 'url' ? live?.loop : parsed.hasLoop;
  const redirects = hops.filter((h) => h.status >= 300 && h.status < 400).length;

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Input type" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={tab === 'url'} onClick={() => setTab('url')} className={tab === 'url' ? SOLID : LIGHT}>Check a URL</button>
        <button type="button" aria-pressed={tab === 'headers'} onClick={() => setTab('headers')} className={tab === 'headers' ? SOLID : LIGHT}>Paste headers</button>
      </div>

      <div className="rounded-2xl border-2 border-[#14532D] bg-white p-4">
        {tab === 'url' ? (
          <div className="flex flex-col gap-2 sm:flex-row">
            <input aria-label="URL to check" value={url} onChange={(e) => setUrl(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && !busy && check()} placeholder="example.com/old-page" inputMode="url" className={FIELD} />
            <button type="button" onClick={check} disabled={busy || !url.trim()} className={`${SOLID} shrink-0`}>
              <Search size={17} aria-hidden="true" /> {busy ? 'Checking...' : 'Check redirects'}
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-[#374151]">Run <code className="font-mono">curl -sIL https://example.com</code> and paste the output.</p>
            <textarea aria-label="Response headers" value={raw} onChange={(e) => setRaw(e.target.value)} rows={8} spellCheck={false} className={`${FIELD} font-mono text-sm`} />
            <button type="button" onClick={() => setRaw(SAMPLE_CURL_HEADERS)} className={LIGHT}>Try sample</button>
          </div>
        )}
      </div>

      {error && <p role="alert" className="rounded-xl border-2 border-[#991B1B] bg-[#FEE2E2] p-4 text-sm font-bold text-[#7F1D1D]">{error}</p>}

      {hops.length > 0 && (
        <div className="space-y-3">
          <p role="status" className="rounded-xl bg-[#052E16] p-4 text-sm font-bold text-white">
            {redirects} redirect{redirects === 1 ? '' : 's'} · last status {hops[hops.length - 1].status}
            {loop ? ' · Redirect loop found' : ''}
            {tab === 'url' && live?.tooMany ? ' · Stopped after 10 steps' : ''}
          </p>
          <ol className="space-y-2">
            {hops.map((h, i) => (
              <li key={i} className={`break-all rounded-xl border-2 p-3 text-sm ${h.status < 300 ? 'border-[#14532D] bg-[#DCFCE7]' : h.status < 400 ? 'border-[#92400E] bg-[#FEF3C7]' : 'border-[#991B1B] bg-[#FEE2E2]'}`}>
                <strong>Step {i + 1}: {h.status}</strong>
                {h.url && <span className="block">{h.url}</span>}
                {h.location && <span className="block">→ {h.location}</span>}
                {h.server && <span className="block text-[#374151]">Server: {h.server}</span>}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}