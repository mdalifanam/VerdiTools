import {useMemo, useState} from 'react';
import {AlertCircle, Check, Copy, Lock, Trash2} from 'lucide-react';
import {decodeJwt, SAMPLE_JWT_TOKEN} from './jwtDecoderUtils';

export function JwtDecoder() {
  const [token, setToken] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const decoded = useMemo(
    () => (token.trim() ? decodeJwt(token) : null),
    [token],
  );

  const copyText = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        setCopiedId(id);
        setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
      } catch {
        setCopiedId(null);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Input Card */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#4B5563]">
            <label htmlFor="jwt-editor" className="font-medium text-[#1F2937]">
              Paste your JWT token
            </label>
            {!token && (
              <>
                <span aria-hidden="true" className="text-[#D1D5DB]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setToken(SAMPLE_JWT_TOKEN)}
                  className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
                >
                  Try sample JWT
                </button>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => copyText(token, 'token')}
              disabled={!token}
              className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {copiedId === 'token' ? (
                <>
                  <Check size={13} aria-hidden="true" className="text-[#166534]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setToken('');
                setCopiedId(null);
              }}
              disabled={!token}
              className="vt-transition inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Trash2 size={13} aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <textarea
          id="jwt-editor"
          value={token}
          onChange={(event) => setToken(event.target.value)}
          placeholder="Paste your eyJhbGci... token here (Bearer prefix is stripped automatically)"
          spellCheck={false}
          rows={4}
          className="vt-transition block w-full resize-y border-0 bg-white px-5 py-5 font-mono text-[13.5px] leading-[1.65] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#166534]/20 sm:px-7"
        />

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-3 text-xs text-[#6B7280] sm:px-7">
          <span className="inline-flex items-center gap-1.5">
            <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
            <span>Decoded locally in your browser. Never sent to any server.</span>
          </span>
          {decoded?.valid && decoded.algorithm && (
            <span className="font-mono text-[#14532D]">
              {decoded.tokenType ? `${decoded.tokenType} · ` : ''}
              alg: {decoded.algorithm}
            </span>
          )}
        </div>
      </div>

      {/* Invalid Error */}
      {decoded && !decoded.valid && (
        <div
          role="alert"
          className="vt-reveal flex items-start gap-3 rounded-2xl border border-[#FECACA] bg-[#FEF2F2]/80 p-5 sm:p-6"
        >
          <AlertCircle
            size={20}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-[#B91C1C]"
          />
          <div>
            <h2 className="font-display text-xl font-medium text-[#991B1B]">
              Invalid JWT Token
            </h2>
            <p className="mt-1 text-sm text-[#7F1D1D]">{decoded.error}</p>
          </div>
        </div>
      )}

      {/* Decoded Output */}
      {decoded && decoded.valid && (
        <div className="vt-reveal space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Header Card */}
            <section
              aria-label="Decoded JWT header"
              className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3.5">
                <h2 className="font-display text-xl font-medium text-[#14532D]">
                  Header
                </h2>
                <button
                  type="button"
                  onClick={() => copyText(decoded.headerPretty ?? '', 'header')}
                  className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
                >
                  {copiedId === 'header' ? (
                    <>
                      <Check size={13} aria-hidden="true" className="text-[#166534]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-[340px] overflow-auto whitespace-pre-wrap break-words p-5 font-mono text-[13.5px] leading-[1.65] text-[#1F2937]">
                {decoded.headerPretty}
              </pre>
            </section>

            {/* Payload Card */}
            <section
              aria-label="Decoded JWT payload"
              className="overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCFCE7] bg-[#F0FDF4]/60 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <h2 className="font-display text-xl font-medium text-[#14532D]">
                    Payload
                  </h2>
                  {decoded.isExpired !== undefined && (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        decoded.isExpired
                          ? 'bg-[#FEE2E2] text-[#991B1B]'
                          : 'bg-[#DCFCE7] text-[#14532D]'
                      }`}
                    >
                      {decoded.isExpired ? 'Expired' : 'Active'}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => copyText(decoded.payloadPretty ?? '', 'payload')}
                  className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg bg-[#14532D] px-3 py-1 text-xs font-medium text-white hover:bg-[#166534]"
                >
                  {copiedId === 'payload' ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="max-h-[340px] overflow-auto whitespace-pre-wrap break-words p-5 font-mono text-[13.5px] leading-[1.65] text-[#1F2937]">
                {decoded.payloadPretty}
              </pre>

              {(decoded.issuedAt || decoded.notBefore || decoded.expiresAt) && (
                <div className="space-y-1 border-t border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3 text-xs text-[#4B5563]">
                  {decoded.issuedAt && (
                    <p>
                      <span className="font-medium text-[#1F2937]">Issued (iat):</span>{' '}
                      {decoded.issuedAt}
                    </p>
                  )}
                  {decoded.notBefore && (
                    <p>
                      <span className="font-medium text-[#1F2937]">Not before (nbf):</span>{' '}
                      {decoded.notBefore}
                    </p>
                  )}
                  {decoded.expiresAt && (
                    <p>
                      <span className="font-medium text-[#1F2937]">Expires (exp):</span>{' '}
                      {decoded.expiresAt}
                    </p>
                  )}
                </div>
              )}
            </section>
          </div>

          {/* Signature Bar */}
          {decoded.signature && (
            <section
              aria-label="JWT signature"
              className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3">
                <h2 className="font-display text-lg font-medium text-[#1F2937]">
                  Signature (Base64URL)
                </h2>
                <button
                  type="button"
                  onClick={() => copyText(decoded.signature ?? '', 'sig')}
                  className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]"
                >
                  {copiedId === 'sig' ? (
                    <>
                      <Check size={13} aria-hidden="true" className="text-[#166534]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="break-all px-5 py-3.5 font-mono text-xs text-[#6B7280]">
                {decoded.signature}
              </p>
            </section>
          )}
        </div>
      )}
    </div>
  );
}