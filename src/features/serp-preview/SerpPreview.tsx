import {useMemo, useState} from 'react';
import {
  Check,
  Copy,
  Globe,
  Lock,
  Monitor,
  Smartphone,
  Star,
  Trash2,
} from 'lucide-react';
import {
  buildSerpMetaSnippet,
  getDescriptionMetric,
  getTitleMetric,
  INITIAL_SERP_FORM,
  parseSerpUrl,
  SAMPLE_SERP_FORM,
  splitHighlightParts,
  type SerpDeviceView,
  type SerpFormState,
} from './serpPreviewUtils';

export function SerpPreview() {
  const [form, setForm] = useState<SerpFormState>(SAMPLE_SERP_FORM);
  const [device, setDevice] = useState<SerpDeviceView>('desktop');
  const [copied, setCopied] = useState(false);

  const titleMetric = useMemo(
    () => getTitleMetric(form.title, device),
    [form.title, device],
  );
  const descMetric = useMemo(
    () => getDescriptionMetric(form.description, form.date, device),
    [form.description, form.date, device],
  );
  const urlInfo = useMemo(() => parseSerpUrl(form.url), [form.url]);

  const previewTitle =
    form.title.trim() || 'Your Page Title Appears Right Here in Search Results';
  const previewDesc =
    form.description.trim() ||
    'Write a clear, helpful meta description so people know what your page offers before they click.';

  const descriptionParts = useMemo(
    () => splitHighlightParts(previewDesc, form.keyword),
    [previewDesc, form.keyword],
  );

  const metaSnippet = useMemo(() => buildSerpMetaSnippet(form), [form]);

  const copySnippet = async () => {
    if (!metaSnippet) return;
    try {
      await navigator.clipboard.writeText(metaSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = metaSnippet;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } catch {
        setCopied(false);
      }
    }
  };

  const toneClass = (tone: 'good' | 'warn' | 'muted') => {
    if (tone === 'good') return 'text-[#166534]';
    if (tone === 'warn') return 'text-[#B45309]';
    return 'text-[#6B7280]';
  };

  const barClass = (tone: 'good' | 'warn' | 'muted') => {
    if (tone === 'good') return 'bg-[#166534]';
    if (tone === 'warn') return 'bg-[#D97706]';
    return 'bg-[#D1D5DB]';
  };

  const titlePct = Math.min(
    100,
    Math.round((titleMetric.pixels / titleMetric.maxPixels) * 100),
  );
  const descPct = Math.min(
    100,
    Math.round((descMetric.pixels / descMetric.maxPixels) * 100),
  );

  const numericRating = Math.min(
    5,
    Math.max(0, Number.parseFloat(form.ratingValue) || 0),
  );
  const filledStars = Math.round(numericRating);

  return (
    <div className="space-y-6">
      {/* Live SERP Preview Card */}
      <section
        aria-label="Google search snippet preview"
        className="overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-4 sm:px-7">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#14532D]">
              Live Google Preview
            </h2>
            <p className="mt-0.5 text-xs text-[#4B5563]">
              Updates instantly as you edit your title, URL, and description.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Preview device"
              className="inline-flex items-center gap-1 rounded-lg bg-white p-1 ring-1 ring-[#E5E7EB]"
            >
              <button
                type="button"
                aria-pressed={device === 'desktop'}
                onClick={() => setDevice('desktop')}
                className={`vt-transition inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium ${
                  device === 'desktop'
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#6B7280] hover:text-[#1F2937]'
                }`}
              >
                <Monitor size={13} aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                aria-pressed={device === 'mobile'}
                onClick={() => setDevice('mobile')}
                className={`vt-transition inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium ${
                  device === 'mobile'
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#6B7280] hover:text-[#1F2937]'
                }`}
              >
                <Smartphone size={13} aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>

            <button
              type="button"
              onClick={copySnippet}
              disabled={!metaSnippet}
              className="vt-transition inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#14532D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#166534] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {copied ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  <span>Copied HTML</span>
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  <span>Copy Meta Tags</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Simulated Google Result */}
        <div className="bg-[#F9FAFB]/60 p-5 sm:p-7">
          <div
            className={`mx-auto rounded-xl border border-[#E5E7EB] bg-white p-5 font-sans ${
              device === 'mobile' ? 'max-w-[380px]' : 'max-w-[650px]'
            }`}
          >
            {/* Site Favicon + Name + Breadcrumb */}
            <div className="flex items-center gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-[#4B5563]">
                <Globe size={14} aria-hidden="true" />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[13px] font-medium text-[#202124]">
                  {form.siteName.trim() || urlInfo.host}
                </p>
                <p className="truncate text-[12px] text-[#4D5156]">
                  {urlInfo.breadcrumb}
                </p>
              </div>
            </div>

            {/* Clickable Title */}
            <p
              className={`mt-2 font-normal leading-[1.3] text-[#1A0DAB] ${
                device === 'mobile'
                  ? 'line-clamp-2 text-[18px]'
                  : 'truncate text-[20px]'
              }`}
            >
              {previewTitle}
            </p>

            {/* Optional Rich Rating Row */}
            {form.showRating && (
              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[13px] text-[#4D5156]">
                <span className="inline-flex items-center gap-0.5 text-[#F59E0B]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={13}
                      aria-hidden="true"
                      fill={star <= filledStars ? 'currentColor' : 'none'}
                    />
                  ))}
                </span>
                <span>Rating: {form.ratingValue || '4.9'}</span>
                {form.reviewCount.trim() && (
                  <span>· {form.reviewCount.trim()} reviews</span>
                )}
              </div>
            )}

            {/* Description Snippet */}
            <p
              className={`mt-1.5 text-[14px] leading-[1.58] text-[#4D5156] ${
                device === 'mobile' ? 'line-clamp-3' : 'line-clamp-2'
              }`}
            >
              {form.date.trim() && (
                <span className="text-[#70757A]">{form.date.trim()} — </span>
              )}
              {descriptionParts.map((part, idx) =>
                part.bold ? (
                  <strong key={idx} className="font-semibold text-[#202124]">
                    {part.text}
                  </strong>
                ) : (
                  <span key={idx}>{part.text}</span>
                ),
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Editor Card */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <span className="font-medium text-[#1F2937]">Snippet Details</span>
            {!form.title && !form.description && (
              <>
                <span aria-hidden="true" className="text-[#D1D5DB]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setForm(SAMPLE_SERP_FORM)}
                  className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
                >
                  Load sample snippet
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setForm(INITIAL_SERP_FORM)}
            disabled={!form.title && !form.description && !form.url}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Trash2 size={13} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          {/* Title Input + Pixel Bar */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="serp-title" className="text-sm font-medium text-[#1F2937]">
                SEO Title
              </label>
              <span
                className={`text-xs font-medium tabular-nums ${toneClass(titleMetric.tone)}`}
              >
                {titleMetric.chars} chars · ~{titleMetric.pixels} / {titleMetric.maxPixels}px ·{' '}
                {titleMetric.label}
              </span>
            </div>
            <input
              id="serp-title"
              type="text"
              value={form.title}
              onChange={(e) => setForm((prev) => ({...prev, title: e.target.value}))}
              placeholder="Enter your page title..."
              className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-[15px] text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
            />
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
              <div
                className={`vt-transition h-full rounded-full ${barClass(titleMetric.tone)}`}
                style={{width: `${titlePct}%`}}
              />
            </div>
          </div>

          {/* Description Input + Pixel Bar */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="serp-desc" className="text-sm font-medium text-[#1F2937]">
                Meta Description
              </label>
              <span
                className={`text-xs font-medium tabular-nums ${toneClass(descMetric.tone)}`}
              >
                {descMetric.chars} chars · ~{descMetric.pixels} / {descMetric.maxPixels}px ·{' '}
                {descMetric.label}
              </span>
            </div>
            <textarea
              id="serp-desc"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((prev) => ({...prev, description: e.target.value}))
              }
              placeholder="Enter your meta description..."
              className="vt-transition mt-2 block w-full resize-y rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-[15px] leading-relaxed text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
            />
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
              <div
                className={`vt-transition h-full rounded-full ${barClass(descMetric.tone)}`}
                style={{width: `${descPct}%`}}
              />
            </div>
          </div>

          {/* URL & Site Name */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="serp-url" className="block text-sm font-medium text-[#1F2937]">
                Page URL
              </label>
              <input
                id="serp-url"
                type="url"
                value={form.url}
                onChange={(e) => setForm((prev) => ({...prev, url: e.target.value}))}
                placeholder="https://example.com/blog/my-post"
                className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
              />
            </div>

            <div>
              <label htmlFor="serp-site" className="block text-sm font-medium text-[#1F2937]">
                Site Name (optional)
              </label>
              <input
                id="serp-site"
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

          {/* Keyword Highlight & Date */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="serp-keyword" className="block text-sm font-medium text-[#1F2937]">
                Bold Keyword (optional)
              </label>
              <input
                id="serp-keyword"
                type="text"
                value={form.keyword}
                onChange={(e) =>
                  setForm((prev) => ({...prev, keyword: e.target.value}))
                }
                placeholder="e.g. word counter"
                className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
              />
            </div>

            <div>
              <label htmlFor="serp-date" className="block text-sm font-medium text-[#1F2937]">
                Publish Date (optional)
              </label>
              <input
                id="serp-date"
                type="text"
                value={form.date}
                onChange={(e) => setForm((prev) => ({...prev, date: e.target.value}))}
                placeholder="e.g. Dec 25, 2026"
                className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
              />
            </div>
          </div>

          {/* Optional Rich Rating Toggle */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              aria-pressed={form.showRating}
              onClick={() =>
                setForm((prev) => ({...prev, showRating: !prev.showRating}))
              }
              className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium ${
                form.showRating
                  ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
                  : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              {form.showRating && (
                <Check size={12} strokeWidth={2.25} aria-hidden="true" />
              )}
              <span>Show star rating preview</span>
            </button>

            {form.showRating && (
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  aria-label="Rating score"
                  value={form.ratingValue}
                  onChange={(e) =>
                    setForm((prev) => ({...prev, ratingValue: e.target.value}))
                  }
                  placeholder="4.9"
                  className="w-16 rounded-lg border border-[#E5E7EB] px-2.5 py-1 text-xs text-[#1F2937] focus:border-[#14532D] focus:outline-none"
                />
                <input
                  type="text"
                  aria-label="Review count"
                  value={form.reviewCount}
                  onChange={(e) =>
                    setForm((prev) => ({...prev, reviewCount: e.target.value}))
                  }
                  placeholder="128"
                  className="w-20 rounded-lg border border-[#E5E7EB] px-2.5 py-1 text-xs text-[#1F2937] focus:border-[#14532D] focus:outline-none"
                />
                <span className="text-xs text-[#6B7280]">reviews</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-3.5 text-xs text-[#6B7280] sm:px-7">
          <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
          <span>Previewed locally in your browser. Nothing is uploaded.</span>
        </div>
      </div>
    </div>
  );
}