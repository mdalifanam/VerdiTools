import {useMemo, useState} from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Lock,
  Trash2,
} from 'lucide-react';
import {
  checkLiveUrlInBrowser,
  parseRedirectHeaders,
  SAMPLE_CURL_HEADERS,
  type LiveCheckResult,
} from './redirectCheckerUtils';

type CheckerTab = 'headers' | 'live';

export function RedirectChecker() {
  const [activeTab, setActiveTab] = useState<CheckerTab>('headers');
  const [rawHeaders, setRawHeaders] = useState(SAMPLE_CURL_HEADERS);
  const [urlInput, setUrlInput] = useState('');
  const [liveResult, setLiveResult] = useState<LiveCheckResult | null>(null);
  const [checking, setChecking] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const analysis = useMemo(() => parseRedirectHeaders(rawHeaders), [rawHeaders]);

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

  const handleLiveCheck = async () => {
    setChecking(true);
    const res = await checkLiveUrlInBrowser(urlInput);
    setLiveResult(res);
    setChecking(false);
  };

  const badgeStyle = (category: string) => {
    if (category === 'success') return 'bg-[#DCFCE7] text-[#14532D]';
    if (category === 'redirect') return 'bg-[#FEF3C7] text-[#92400E]';
    return 'bg-[#FEE2E2] text-[#991B1B]';
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Redirect checker mode"
        className="inline-flex items-center gap-1 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'headers'}
          onClick={() => setActiveTab('headers')}
          className={`vt-transition rounded-lg px-4 py-2 text-sm font-medium ${
            activeTab === 'headers'
              ? 'bg-[#14532D] text-white shadow-sm'
              : 'text-[#6B7280] hover:text-[#1F2937]'
          }`}
        >
          Analyze Redirect Chain
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'live'}
          onClick={() => setActiveTab('live')}
          className={`vt-transition rounded-lg px-4 py-2 text-sm font-medium ${
            activeTab === 'live'
              ? 'bg-[#14532D] text-white shadow-sm'
              : 'text-[#6B7280] hover:text-[#1F2937]'
          }`}
        >
          Quick Live URL Check
        </button>
      </div>

      {activeTab === 'headers' ? (
        <div className="space-y-6">
          {/* Header Input Card */}
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3.5 sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5 text-sm">
                <label htmlFor="rc-headers" className="font-medium text-[#1F2937]">
                  Paste HTTP Headers (from <code>curl -sIL</code>)
                </label>
                {!rawHeaders && (
                  <>
                    <span aria-hidden="true" className="text-[#D1D5DB]">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => setRawHeaders(SAMPLE_CURL_HEADERS)}
                      className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
                    >
                      Try sample chain
                    </button>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => setRawHeaders('')}
                disabled={!rawHeaders}
                className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Trash2 size={13} aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>

            <textarea
              id="rc-headers"
              rows={7}
              value={rawHeaders}
              onChange={(e) => setRawHeaders(e.target.value)}
              placeholder={'HTTP/1.1 301 Moved Permanently\nLocation: https://example.com/new-url\n\nHTTP/2 200 OK'}
              spellCheck={false}
              className="vt-transition block w-full resize-y border-0 bg-white px-5 py-5 font-mono text-[13.5px] leading-[1.65] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#166534]/20 sm:px-7"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-3 text-xs text-[#6B7280] sm:px-7">
              <span className="inline-flex items-center gap-1.5">
                <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
                <span>Parsed locally in your browser</span>
              </span>
              <span>
                Tip: Run <code className="font-mono text-[#14532D]">curl -sIL https://yourdomain.com</code>
              </span>
            </div>
          </div>

          {/* Parsed Hop Chain */}
          {analysis.hops.length > 0 && (
            <section
              aria-label="Redirect hop chain"
              className="vt-reveal overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-5 sm:px-7">
                <div>
                  <h2 className="font-display text-[26px] font-medium text-[#14532D]">
                    Redirect Trace ({analysis.hops.length}{' '}
                    {analysis.hops.length === 1 ? 'hop' : 'hops'})
                  </h2>
                  <p className="mt-1 text-sm text-[#4B5563] tabular-nums">
                    {analysis.redirectCount}{' '}
                    {analysis.redirectCount === 1 ? 'redirect' : 'redirects'} · Final
                    status: HTTP {analysis.finalStatus}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {analysis.hasLoop && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FEE2E2] px-3 py-1 text-xs font-medium text-[#991B1B]">
                      <AlertCircle size={13} aria-hidden="true" />
                      <span>Redirect loop detected</span>
                    </span>
                  )}
                  {analysis.hasChain && !analysis.hasLoop && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-medium text-[#92400E]">
                      <AlertTriangle size={13} aria-hidden="true" />
                      <span>Multi-hop chain</span>
                    </span>
                  )}
                  {analysis.usesTemporaryRedirect && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-medium text-[#92400E]">
                      <span>Uses 302/307 temporary</span>
                    </span>
                  )}
                  {!analysis.hasChain &&
                    !analysis.hasLoop &&
                    analysis.finalStatus === 200 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-medium text-[#14532D]">
                        <CheckCircle2 size={13} aria-hidden="true" />
                        <span>Clean redirect</span>
                      </span>
                    )}
                </div>
              </div>

              <ol className="divide-y divide-[#E5E7EB] px-5 py-2 sm:px-7">
                {analysis.hops.map((hop) => (
                  <li key={hop.step} className="flex items-start gap-4 py-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F0FDF4] text-xs font-semibold tabular-nums text-[#14532D] ring-1 ring-[#DCFCE7]">
                      {hop.step}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${badgeStyle(
                            hop.category,
                          )}`}
                        >
                          {hop.statusCode} {hop.statusText}
                        </span>
                        {hop.server && (
                          <span className="text-xs text-[#6B7280]">
                            Server: {hop.server}
                          </span>
                        )}
                      </div>

                      {hop.location && (
                        <p className="mt-1.5 flex items-center gap-1.5 break-all font-mono text-xs text-[#374151]">
                          <ArrowRight
                            size={13}
                            aria-hidden="true"
                            className="shrink-0 text-[#14532D]"
                          />
                          <span>{hop.location}</span>
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Live Check Card */}
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
            <div className="p-5 sm:p-7">
              <label
                htmlFor="rc-live-url"
                className="block text-sm font-medium text-[#1F2937]"
              >
                Enter URL to check
              </label>
              <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
                <input
                  id="rc-live-url"
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleLiveCheck();
                  }}
                  placeholder="https://tools.shavesmartly.com"
                  className="vt-transition flex-1 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 font-mono text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
                />
                <button
                  type="button"
                  onClick={handleLiveCheck}
                  disabled={checking}
                  className="vt-transition inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#166534] disabled:opacity-60"
                >
                  <span>{checking ? 'Checking...' : 'Check URL'}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2.5 text-xs text-[#6B7280]">
                Note: Browser security (CORS) restricts reading cross-origin redirect
                headers directly. If blocked, copy the ready-made <code>curl</code>{' '}
                command below.
              </p>
            </div>
          </div>

          {liveResult && (
            <section
              aria-label="Live URL check result"
              className="vt-reveal overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-7"
            >
              <div className="flex items-start gap-3">
                {liveResult.status === 'ok' ? (
                  <CheckCircle2
                    size={20}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#166534]"
                  />
                ) : (
                  <AlertTriangle
                    size={20}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#B45309]"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[#1F2937]">
                    {liveResult.message}
                  </p>
                  {liveResult.finalUrl && (
                    <p className="mt-1.5 break-all font-mono text-xs text-[#14532D]">
                      Final URL: {liveResult.finalUrl}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3">
                    <code className="break-all font-mono text-xs text-[#1F2937]">
                      {liveResult.curlCommand}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyText(liveResult.curlCommand, 'curl')}
                      className="vt-transition inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#14532D] hover:border-[#bbf7d0] hover:bg-[#F0FDF4]"
                    >
                      {copiedId === 'curl' ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy curl</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}