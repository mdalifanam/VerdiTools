import {useMemo, useState} from 'react';
import {Copy, FileText, Trash2} from 'lucide-react';
import {decodeJwt, SAMPLE_JWT_TOKEN} from './jwtDecoderUtils';

const BTN =
  'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:cursor-not-allowed disabled:opacity-40';
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;

export function JwtDecoder() {
  const [token, setToken] = useState('');
  const [copied, setCopied] = useState('');
  const result = useMemo(() => (token.trim() ? decodeJwt(token) : null), [token]);

  const copy = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
    } catch {
      setCopied('failed');
    }
    setTimeout(() => setCopied(''), 2500);
  };

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
        <label htmlFor="jwt-input" className="block bg-[#052E16] px-4 py-3 text-sm font-semibold text-white">Paste your JWT</label>
        <textarea id="jwt-input" value={token} onChange={(e) => setToken(e.target.value)} spellCheck={false} autoComplete="off" placeholder="header.payload.signature" className="block min-h-[150px] w-full resize-y break-all p-4 font-mono text-sm text-[#111827] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50" />
        <div className="flex flex-wrap gap-2 border-t-2 border-[#A7D3B6] bg-[#F0FDF4] p-4">
          {!token && (
            <button type="button" onClick={() => setToken(SAMPLE_JWT_TOKEN)} className={LIGHT}>
              <FileText size={16} aria-hidden="true" /> Try sample
            </button>
          )}
          <button type="button" onClick={() => setToken('')} disabled={!token} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>
            <Trash2 size={16} aria-hidden="true" /> Clear
          </button>
          <p role="status" className="self-center text-sm font-semibold text-[#14532D]">
            {copied === 'failed' ? 'Copy failed. Select the text and copy it manually.' : copied ? 'Copied' : ''}
          </p>
        </div>
      </div>

      {result && !result.valid && (
        <p role="alert" className="rounded-xl border-2 border-[#991B1B] bg-[#FEE2E2] p-4 text-sm font-bold text-[#7F1D1D]">{result.error}</p>
      )}

      {result?.valid && (
        <>
          <p role="status" className={`rounded-xl border-2 p-4 text-sm font-bold ${result.isExpired ? 'border-[#991B1B] bg-[#FEE2E2] text-[#7F1D1D]' : 'border-[#14532D] bg-[#DCFCE7] text-[#052E16]'}`}>
            {result.isExpired === undefined ? 'No expiry time in this token' : result.isExpired ? `Expired on ${result.expiresAt}` : `Not expired. Expires ${result.expiresAt}`}
            {' · Signature NOT verified'}
          </p>
          <dl className="grid gap-3 sm:grid-cols-3">
            {[['Algorithm', result.algorithm], ['Issued at', result.issuedAt], ['Not before', result.notBefore]].map(([label, value]) => (
              <div key={label} className="rounded-xl border-2 border-[#A7D3B6] bg-white p-3">
                <dt className="text-xs font-semibold text-[#374151]">{label}</dt>
                <dd className="mt-1 text-sm font-bold text-[#052E16]">{value ?? 'Not set'}</dd>
              </div>
            ))}
          </dl>
          <div className="grid gap-4 lg:grid-cols-2">
            {[['Header', result.headerPretty ?? ''], ['Payload', result.payloadPretty ?? '']].map(([title, json]) => (
              <section key={title} className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
                <div className="flex items-center justify-between bg-[#052E16] px-4 py-2 text-white">
                  <h2 className="text-sm font-semibold">{title}</h2>
                  <button type="button" onClick={() => copy(json, title)} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#4ADE80] px-4 text-sm font-bold text-[#052E16]">
                    <Copy size={14} aria-hidden="true" /> Copy
                  </button>
                </div>
                <pre className="max-h-[360px] overflow-auto bg-[#F0FDF4] p-4 text-sm text-[#052E16]">{json}</pre>
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}