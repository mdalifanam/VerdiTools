import {useMemo, useState} from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Lock,
  Trash2,
} from 'lucide-react';
import {
  analyzeHtmlMetaTags,
  generateMetaTagsHtml,
  getDescriptionLengthStatus,
  getTitleLengthStatus,
  INITIAL_META_FORM,
  SAMPLE_HTML_HEAD,
  SAMPLE_META_FORM,
  type MetaTagFormState,
  type RobotsDirective,
} from './metaTagUtils';

type ActiveTab = 'generate' | 'analyze';

const ROBOTS_OPTIONS: RobotsDirective[] = [
  'index, follow',
  'noindex, follow',
  'index, nofollow',
  'noindex, nofollow',
];

function formatDisplayUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return 'https://example.com › your-page';
  try {
    const parsed = new URL(trimmed);
    const path = parsed.pathname === '/' ? '' : ` › ${parsed.pathname.replace(/^\/|\/$/g, '')}`;
    return `${parsed.origin}${path}`;
  } catch {
    return trimmed;
  }
}

export function MetaTagGenerator() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('generate');
  const [form, setForm] = useState<MetaTagFormState>(INITIAL_META_FORM);
  const [htmlInput, setHtmlInput] = useState('');
  const [analyzedHtml, setAnalyzedHtml] = useState<string | null>(null);
  const [emptyAnalyzeHint, setEmptyAnalyzeHint] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadDone, setDownloadDone] = useState(false);

  const generatedHtml = useMemo(() => generateMetaTagsHtml(form), [form]);
  const titleStatus = useMemo(
    () => getTitleLengthStatus(form.title.trim().length),
    [form.title],
  );
  const descStatus = useMemo(
    () => getDescriptionLengthStatus(form.description.trim().length),
    [form.description],
  );

  const analysis = useMemo(
    () => (analyzedHtml !== null ? analyzeHtmlMetaTags(analyzedHtml) : null),
    [analyzedHtml],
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

  const handleDownload = () => {
    const blob = new Blob([generatedHtml], {type: 'text/html;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-meta-tags.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  const handleAnalyze = () => {
    if (!htmlInput.trim()) {
      setEmptyAnalyzeHint(true);
      return;
    }
    setEmptyAnalyzeHint(false);
    setAnalyzedHtml(htmlInput);
  };

  const statusToneClass = (tone: 'good' | 'warn' | 'muted') => {
    if (tone === 'good') return 'text-[#166534]';
    if (tone === 'warn') return 'text-[#B45309]';
    return 'text-[#6B7280]';
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Meta tag tool mode"
        className="inline-flex items-center gap-1 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-1"
      >
        {(
          [
            {id: 'generate', label: 'Generate Meta Tags'},
            {id: 'analyze', label: 'Analyze HTML Head'},
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`vt-transition rounded-lg px-4 py-2 text-sm font-medium ${
                active
                  ? 'bg-[#14532D] text-white shadow-sm'
                  : 'text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'generate' ? (
        <div className="space-y-6">
          {/* Generator Form Card */}
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3.5 sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5 text-sm">
                <span className="font-medium text-[#1F2937]">Page Details</span>
                {!form.title && !form.description && (
                  <>
                    <span aria-hidden="true" className="text-[#D1D5DB]">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => setForm(SAMPLE_META_FORM)}
                      className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
                    >
                      Fill sample data
                    </button>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => setForm(INITIAL_META_FORM)}
                disabled={!form.title && !form.description && !form.url && !form.ogImage}
                className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Trash2 size={13} aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              {/* Page Title */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="mt-title" className="text-sm font-medium text-[#1F2937]">
                    Page Title
                  </label>
                  <span className={`text-xs font-medium tabular-nums ${statusToneClass(titleStatus.tone)}`}>
                    {form.title.trim().length} / 60 · {titleStatus.label}
                  </span>
                </div>
                <input
                  id="mt-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((prev) => ({...prev, title: e.target.value}))}
                  placeholder="e.g. Free Online Word Counter & Text Analyzer | VerdiTools"
                  className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-[15px] text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
                />
              </div>

              {/* Meta Description */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="mt-desc" className="text-sm font-medium text-[#1F2937]">
                    Meta Description
                  </label>
                  <span className={`text-xs font-medium tabular-nums ${statusToneClass(descStatus.tone)}`}>
                    {form.description.trim().length} / 160 · {descStatus.label}
                  </span>
                </div>
                <textarea
                  id="mt-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({...prev, description: e.target.value}))
                  }
                  placeholder="Write a concise summary of your page for Google search snippets..."
                  className="vt-transition mt-2 block w-full resize-y rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-[15px] leading-relaxed text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
                />
              </div>

              {/* URL & Site Name */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="mt-url" className="block text-sm font-medium text-[#1F2937]">
                    Canonical URL
                  </label>
                  <input
                    id="mt-url"
                    type="url"
                    value={form.url}
                    onChange={(e) => setForm((prev) => ({...prev, url: e.target.value}))}
                    placeholder="https://example.com/your-page"
                    className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
                  />
                </div>

                <div>
                  <label htmlFor="mt-site" className="block text-sm font-medium text-[#1F2937]">
                    Site Name (optional)
                  </label>
                  <input
                    id="mt-site"
                    type="text"
                    value={form.siteName}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, siteName: e.target.value}))
                    }
                    placeholder="e.g. VerdiTools"
                    className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
                  />
                </div>
              </div>

              {/* OG Image & Robots */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="mt-image" className="block text-sm font-medium text-[#1F2937]">
                    Social Share Image URL (optional)
                  </label>
                  <input
                    id="mt-image"
                    type="url"
                    value={form.ogImage}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, ogImage: e.target.value}))
                    }
                    placeholder="https://example.com/og-image.png"
                    className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
                  />
                </div>

                <div>
                  <label htmlFor="mt-robots" className="block text-sm font-medium text-[#1F2937]">
                    Robots Directive
                  </label>
                  <select
                    id="mt-robots"
                    value={form.robots}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        robots: e.target.value as RobotsDirective,
                      }))
                    }
                    className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#1F2937] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
                  >
                    {ROBOTS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Social Toggle */}
              <div>
                <button
                  type="button"
                  aria-pressed={form.includeSocial}
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      includeSocial: !prev.includeSocial,
                    }))
                  }
                  className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium ${
                    form.includeSocial
                      ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
                      : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#1F2937]'
                  }`}
                >
                  {form.includeSocial && (
                    <Check size={12} strokeWidth={2.25} aria-hidden="true" />
                  )}
                  <span>Include Open Graph &amp; Twitter Card tags</span>
                </button>
              </div>
            </div>
          </div>

          {/* Live Google SERP Preview */}
          <section
            aria-label="Google search preview"
            className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
              Google Search Preview
            </p>
            <div className="mt-3 max-w-2xl rounded-xl border border-[#E5E7EB] bg-[#F9FAFB]/60 p-4">
              <p className="truncate text-xs text-[#374151]">
                {formatDisplayUrl(form.url)}
              </p>
              <p className="mt-1 truncate text-[19px] font-medium leading-snug text-[#1A0DAB]">
                {form.title.trim() || 'Your Page Title Will Appear Here'}
              </p>
              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#4B5563]">
                {form.description.trim() ||
                  'Your meta description appears right here in search results. Keep it clear, specific, and between 140 and 160 characters.'}
              </p>
            </div>
          </section>

          {/* Generated HTML Output */}
          <section
            aria-label="Generated meta tags"
            className="overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
          >
            <div className="flex flex-col gap-3 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#14532D]">
                  Generated Meta Tags
                </h2>
                <p className="mt-0.5 text-xs text-[#4B5563]">
                  Paste inside your HTML <code>&lt;head&gt;</code> section.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyText(generatedHtml, 'generated')}
                  className="vt-transition inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#14532D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#166534]"
                >
                  {copiedId === 'generated' ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy HTML</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  className="vt-transition inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#BBF7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50"
                >
                  {downloadDone ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Download size={14} aria-hidden="true" />
                      <span>Download .html</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <pre className="max-h-[380px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 font-mono text-[13px] leading-[1.65] text-[#1F2937]">
                {generatedHtml}
              </pre>
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Analyzer Input Card */}
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3 sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5 text-sm">
                <label htmlFor="mt-analyze-input" className="font-medium text-[#1F2937]">
                  Paste HTML &lt;head&gt; code
                </label>
                {!htmlInput && (
                  <>
                    <span aria-hidden="true" className="text-[#D1D5DB]">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setHtmlInput(SAMPLE_HTML_HEAD);
                        setEmptyAnalyzeHint(false);
                      }}
                      className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
                    >
                      Try sample HTML
                    </button>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setHtmlInput('');
                  setAnalyzedHtml(null);
                  setEmptyAnalyzeHint(false);
                }}
                disabled={!htmlInput && !analyzedHtml}
                className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Trash2 size={13} aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>

            <textarea
              id="mt-analyze-input"
              value={htmlInput}
              onChange={(e) => {
                setHtmlInput(e.target.value);
                if (emptyAnalyzeHint && e.target.value.trim()) {
                  setEmptyAnalyzeHint(false);
                }
              }}
              placeholder="Paste your page's <head>...</head> HTML here to audit its SEO meta tags..."
              spellCheck={false}
              rows={8}
              className="vt-transition block w-full resize-y border-0 bg-white px-5 py-5 font-mono text-[13.5px] leading-[1.65] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#166534]/20 sm:px-7"
            />

            {emptyAnalyzeHint && (
              <div
                role="alert"
                className="border-t border-[#FEE2E2] bg-[#FEF2F2]/70 px-5 py-2.5 text-xs font-medium text-[#B91C1C] sm:px-7"
              >
                Please paste some HTML first, or click &ldquo;Try sample HTML&rdquo; above.
              </div>
            )}

            <div className="flex flex-col gap-3 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#6B7280]">
                <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
                <span>Analyzed locally in your browser</span>
              </span>
              <button
                type="button"
                onClick={handleAnalyze}
                className="vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#166534] active:scale-[0.98]"
              >
                <span>Analyze Meta Tags</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Analysis Results */}
          {analysis && (
            <section
              aria-label="Meta tag audit report"
              className="vt-reveal overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-5 sm:px-7">
                <div>
                  <h2 className="font-display text-[26px] font-medium text-[#14532D]">
                    SEO Audit Score: {analysis.score}/100
                  </h2>
                  <p className="mt-1 text-sm text-[#4B5563] tabular-nums">
                    {analysis.passedCount} of {analysis.totalChecks} checks passed
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#E5E7EB] px-5 py-2 sm:px-7">
                {analysis.checks.map((check) => {
                  const Icon =
                    check.status === 'pass'
                      ? CheckCircle2
                      : check.status === 'warn'
                        ? AlertTriangle
                        : AlertCircle;
                  const iconColor =
                    check.status === 'pass'
                      ? 'text-[#166534]'
                      : check.status === 'warn'
                        ? 'text-[#B45309]'
                        : 'text-[#B91C1C]';
                  const badgeStyle =
                    check.status === 'pass'
                      ? 'bg-[#DCFCE7] text-[#14532D]'
                      : check.status === 'warn'
                        ? 'bg-[#FEF3C7] text-[#92400E]'
                        : 'bg-[#FEE2E2] text-[#991B1B]';

                  return (
                    <div key={check.id} className="flex items-start gap-3.5 py-4">
                      <Icon
                        size={18}
                        aria-hidden="true"
                        className={`mt-0.5 shrink-0 ${iconColor}`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-[#1F2937]">
                            {check.label}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-medium uppercase ${badgeStyle}`}
                          >
                            {check.status}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#6B7280]">{check.detail}</p>
                        {check.value && (
                          <p className="mt-1.5 break-all rounded-lg bg-[#F9FAFB] px-3 py-1.5 font-mono text-xs text-[#374151]">
                            {check.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}