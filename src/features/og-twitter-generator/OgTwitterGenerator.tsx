import {useMemo, useState} from 'react';
import {Check, Copy, Download, Image as ImageIcon, Lock, Trash2} from 'lucide-react';
import {
  EMPTY_OG_FORM,
  extractDomain,
  generateOgTwitterHtml,
  SAMPLE_OG_FORM,
  type OgTwitterFormState,
  type OgType,
  type SocialPreviewTab,
  type TwitterCardType,
} from './ogTwitterUtils';

const INPUT_CLASS =
  'vt-transition mt-1.5 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15';

export function OgTwitterGenerator() {
  const [form, setForm] = useState<OgTwitterFormState>(SAMPLE_OG_FORM);
  const [previewTab, setPreviewTab] = useState<SocialPreviewTab>('facebook');
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloadDone, setDownloadDone] = useState(false);

  const generatedHtml = useMemo(() => generateOgTwitterHtml(form), [form]);
  const domain = useMemo(() => extractDomain(form.url), [form.url]);

  const previewTitle = form.title.trim() || 'Your Social Share Title';
  const previewDesc =
    form.description.trim() ||
    'Add a clear description so people know what they will find when they click your link.';
  const showImage = Boolean(form.imageUrl.trim()) && !imageError;

  const updateField = <K extends keyof OgTwitterFormState>(
    key: K,
    value: OgTwitterFormState[K],
  ) => {
    if (key === 'imageUrl') {
      setImageError(false);
    }
    setForm((prev) => ({...prev, [key]: value}));
  };

  const copyHtml = async () => {
    try {
      await navigator.clipboard.writeText(generatedHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = generatedHtml;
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

  const handleDownload = () => {
    const blob = new Blob([generatedHtml], {type: 'text/html;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-social-meta.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Live Social Preview Card */}
      <section
        aria-label="Live social share preview"
        className="overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-4 sm:px-7">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#14532D]">
              Live Social Preview
            </h2>
            <p className="mt-0.5 text-xs text-[#4B5563]">
              See how your link looks when shared on social platforms.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Preview platform"
            className="inline-flex items-center gap-1 rounded-lg bg-white p-1 ring-1 ring-[#E5E7EB]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={previewTab === 'facebook'}
              onClick={() => setPreviewTab('facebook')}
              className={`vt-transition rounded-md px-3 py-1 text-xs font-medium ${
                previewTab === 'facebook'
                  ? 'bg-[#14532D] text-white'
                  : 'text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              Facebook / LinkedIn
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={previewTab === 'twitter'}
              onClick={() => setPreviewTab('twitter')}
              className={`vt-transition rounded-md px-3 py-1 text-xs font-medium ${
                previewTab === 'twitter'
                  ? 'bg-[#14532D] text-white'
                  : 'text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              X (Twitter)
            </button>
          </div>
        </div>

        <div className="bg-[#F9FAFB]/60 p-5 sm:p-7">
          {previewTab === 'facebook' ? (
            <div className="mx-auto max-w-[520px] overflow-hidden rounded-xl border border-[#D1D5DB] bg-white">
              <div className="relative flex aspect-[1200/630] w-full items-center justify-center bg-[#F3F4F6]">
                {showImage ? (
                  <img
                    src={form.imageUrl.trim()}
                    alt={form.imageAlt.trim() || previewTitle}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1.5 text-[#9CA3AF]">
                    <ImageIcon size={28} aria-hidden="true" />
                    <span className="text-xs">1200 × 630 preview image</span>
                  </div>
                )}
              </div>
              <div className="border-t border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3">
                <p className="truncate text-[11px] font-medium uppercase tracking-[0.04em] text-[#6B7280]">
                  {domain}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[16px] font-semibold text-[#111827]">
                  {previewTitle}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-[#4B5563]">
                  {previewDesc}
                </p>
              </div>
            </div>
          ) : form.twitterCard === 'summary' ? (
            <div className="mx-auto flex max-w-[520px] overflow-hidden rounded-2xl border border-[#D1D5DB] bg-white">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center border-r border-[#E5E7EB] bg-[#F3F4F6]">
                {showImage ? (
                  <img
                    src={form.imageUrl.trim()}
                    alt={form.imageAlt.trim() || previewTitle}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImageIcon size={24} aria-hidden="true" className="text-[#9CA3AF]" />
                )}
              </div>
              <div className="min-w-0 flex-1 px-4 py-3">
                <p className="truncate text-xs text-[#6B7280]">{domain}</p>
                <p className="mt-0.5 line-clamp-1 text-[15px] font-semibold text-[#111827]">
                  {previewTitle}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-[#4B5563]">
                  {previewDesc}
                </p>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-[520px] overflow-hidden rounded-2xl border border-[#D1D5DB] bg-white">
              <div className="relative flex aspect-[1200/630] w-full items-center justify-center bg-[#F3F4F6]">
                {showImage ? (
                  <img
                    src={form.imageUrl.trim()}
                    alt={form.imageAlt.trim() || previewTitle}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1.5 text-[#9CA3AF]">
                    <ImageIcon size={28} aria-hidden="true" />
                    <span className="text-xs">1200 × 630 Twitter card image</span>
                  </div>
                )}
                <span className="absolute bottom-3 left-3 max-w-[85%] truncate rounded-md bg-black/75 px-2.5 py-1 text-xs font-medium text-white">
                  {previewTitle}
                </span>
              </div>
              <div className="border-t border-[#E5E7EB] px-4 py-2.5 text-xs text-[#6B7280]">
                From {domain}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Form Card */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <span className="font-medium text-[#1F2937]">Social Card Details</span>
            {!form.title && !form.description && (
              <>
                <span aria-hidden="true" className="text-[#D1D5DB]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setImageError(false);
                    setForm(SAMPLE_OG_FORM);
                  }}
                  className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
                >
                  Load sample
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setImageError(false);
              setForm(EMPTY_OG_FORM);
            }}
            disabled={!form.title && !form.description && !form.url && !form.imageUrl}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Trash2 size={13} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>

        <div className="space-y-4 p-5 sm:p-7">
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="og-title" className="text-sm font-medium text-[#1F2937]">
                Title
              </label>
              <span className="text-xs tabular-nums text-[#6B7280]">
                {form.title.trim().length} / 60 chars
              </span>
            </div>
            <input
              id="og-title"
              type="text"
              value={form.title}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="e.g. VerdiTools — Simple Tools. Better Work."
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="og-desc" className="text-sm font-medium text-[#1F2937]">
                Description
              </label>
              <span className="text-xs tabular-nums text-[#6B7280]">
                {form.description.trim().length} / 160 chars
              </span>
            </div>
            <textarea
              id="og-desc"
              rows={2}
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Short, compelling summary for social feeds..."
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="og-url" className="block text-sm font-medium text-[#1F2937]">
                Page URL
              </label>
              <input
                id="og-url"
                type="url"
                value={form.url}
                onChange={(e) => updateField('url', e.target.value)}
                placeholder="https://yourdomain.com/page"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="og-site" className="block text-sm font-medium text-[#1F2937]">
                Site Name (optional)
              </label>
              <input
                id="og-site"
                type="text"
                value={form.siteName}
                onChange={(e) => updateField('siteName', e.target.value)}
                placeholder="e.g. VerdiTools"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="og-image" className="block text-sm font-medium text-[#1F2937]">
                Image URL (recommended: 1200 × 630)
              </label>
              <input
                id="og-image"
                type="url"
                value={form.imageUrl}
                onChange={(e) => updateField('imageUrl', e.target.value)}
                placeholder="https://yourdomain.com/og-image.png"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="og-alt" className="block text-sm font-medium text-[#1F2937]">
                Image Alt Text (optional)
              </label>
              <input
                id="og-alt"
                type="text"
                value={form.imageAlt}
                onChange={(e) => updateField('imageAlt', e.target.value)}
                placeholder="Describe the preview image"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="og-type" className="block text-sm font-medium text-[#1F2937]">
                Open Graph Type
              </label>
              <select
                id="og-type"
                value={form.ogType}
                onChange={(e) => updateField('ogType', e.target.value as OgType)}
                className={INPUT_CLASS}
              >
                <option value="website">website</option>
                <option value="article">article</option>
                <option value="product">product</option>
              </select>
            </div>

            <div>
              <label htmlFor="tw-card" className="block text-sm font-medium text-[#1F2937]">
                Twitter Card Style
              </label>
              <select
                id="tw-card"
                value={form.twitterCard}
                onChange={(e) =>
                  updateField('twitterCard', e.target.value as TwitterCardType)
                }
                className={INPUT_CLASS}
              >
                <option value="summary_large_image">Large Image Card</option>
                <option value="summary">Small Summary Card</option>
              </select>
            </div>

            <div>
              <label htmlFor="tw-handle" className="block text-sm font-medium text-[#1F2937]">
                X / Twitter @handle (optional)
              </label>
              <input
                id="tw-handle"
                type="text"
                value={form.twitterHandle}
                onChange={(e) => updateField('twitterHandle', e.target.value)}
                placeholder="@yourbrand"
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Generated Tags Output */}
      <section
        aria-label="Generated Open Graph and Twitter Card tags"
        className="overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
      >
        <div className="flex flex-col gap-3 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#14532D]">
              Generated Social Meta Tags
            </h2>
            <p className="mt-0.5 text-xs text-[#4B5563]">
              Paste inside your HTML <code>&lt;head&gt;</code> section.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyHtml}
              className="vt-transition inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#14532D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#166534]"
            >
              {copied ? (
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
          <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 font-mono text-[13px] leading-[1.65] text-[#1F2937]">
            {generatedHtml}
          </pre>

          <div className="mt-4 flex items-center gap-1.5 text-xs text-[#6B7280]">
            <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
            <span>Generated locally in your browser. No uploads.</span>
          </div>
        </div>
      </section>
    </div>
  );
}