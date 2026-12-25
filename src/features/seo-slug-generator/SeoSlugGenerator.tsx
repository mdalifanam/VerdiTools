import {useMemo, useState} from 'react';
import {Check, Copy, Download, Lock, Trash2} from 'lucide-react';
import {
  DEFAULT_SLUG_OPTIONS,
  generateBulkSlugs,
  SAMPLE_SLUG_TITLES,
  type SlugOptions,
  type SlugSeparator,
} from './seoSlugUtils';

const MAX_WORD_OPTIONS = [0, 4, 6, 8] as const;

export function SeoSlugGenerator() {
  const [rawInput, setRawInput] = useState(SAMPLE_SLUG_TITLES.join('\n'));
  const [baseUrl, setBaseUrl] = useState('https://tools.shavesmartly.com/');
  const [options, setOptions] = useState<SlugOptions>(DEFAULT_SLUG_OPTIONS);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadDone, setDownloadDone] = useState(false);

  const items = useMemo(
    () => generateBulkSlugs(rawInput, options),
    [rawInput, options],
  );

  const cleanBase = baseUrl.trim().replace(/\/+$/, '');
  const allSlugsText = useMemo(
    () => items.map((item) => item.slug).filter(Boolean).join('\n'),
    [items],
  );

  const copyText = async (value: string, id: string) => {
    if (!value) return;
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
    if (!allSlugsText) return;
    const blob = new Blob([allSlugsText], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'verditools-seo-slugs.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Input & Options Card */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <label htmlFor="slug-input" className="font-medium text-[#1F2937]">
              Titles or Headings (one per line)
            </label>
            {!rawInput && (
              <>
                <span aria-hidden="true" className="text-[#D1D5DB]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setRawInput(SAMPLE_SLUG_TITLES.join('\n'))}
                  className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
                >
                  Try sample titles
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setRawInput('');
              setCopiedId(null);
            }}
            disabled={!rawInput}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Trash2 size={13} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>

        <div className="space-y-4 p-5 sm:p-7">
          <textarea
            id="slug-input"
            rows={4}
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="Paste one title per line for single or bulk SEO slugs..."
            spellCheck={false}
            className="vt-transition block w-full resize-y rounded-xl border border-[#E5E7EB] bg-white p-4 text-[15px] leading-relaxed text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="slug-prefix"
                className="block text-xs font-medium text-[#4B5563]"
              >
                Domain Preview Prefix (optional)
              </label>
              <input
                id="slug-prefix"
                type="text"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="https://yourdomain.com/"
                className="vt-transition mt-1.5 block w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 font-mono text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[#4B5563]">
                Max Words
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {MAX_WORD_OPTIONS.map((limit) => {
                  const active = options.maxWords === limit;
                  return (
                    <button
                      key={limit}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setOptions((prev) => ({...prev, maxWords: limit}))
                      }
                      className={`vt-transition min-h-9 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        active
                          ? 'border-[#14532D] bg-[#14532D] text-white'
                          : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]'
                      }`}
                    >
                      {limit === 0 ? 'All' : `${limit} words`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              aria-pressed={options.removeStopWords}
              onClick={() =>
                setOptions((prev) => ({
                  ...prev,
                  removeStopWords: !prev.removeStopWords,
                }))
              }
              className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium ${
                options.removeStopWords
                  ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
                  : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              {options.removeStopWords && (
                <Check size={12} strokeWidth={2.25} aria-hidden="true" />
              )}
              <span>Remove stop words (the, and, of, to)</span>
            </button>

            <button
              type="button"
              aria-pressed={options.separator === '_'}
              onClick={() =>
                setOptions((prev) => ({
                  ...prev,
                  separator: (prev.separator === '-' ? '_' : '-') as SlugSeparator,
                }))
              }
              className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium ${
                options.separator === '_'
                  ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
                  : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              <span>Separator: {options.separator === '-' ? 'Hyphens (-)' : 'Underscores (_)'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 border-t border-[#E5E7EB] bg-[#F9FAFB]/70 px-5 py-3 text-xs text-[#6B7280] sm:px-7">
          <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
          <span>Generated locally in your browser. No uploads.</span>
        </div>
      </div>

      {/* Results Card */}
      {items.length > 0 && (
        <section
          aria-label="Generated SEO slugs"
          className="overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
        >
          <div className="flex flex-col gap-3 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#14532D]">
                Generated Slugs ({items.length})
              </h2>
              <p className="mt-0.5 text-xs text-[#4B5563]">
                Clean, ASCII-safe URL paths ready for WordPress, Next.js, or CMS.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => copyText(allSlugsText, 'all')}
                disabled={!allSlugsText}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#14532D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#166534] disabled:opacity-45"
              >
                {copiedId === 'all' ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Copied All</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copy All</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownload}
                disabled={!allSlugsText}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#BBF7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50 disabled:opacity-45"
              >
                {downloadDone ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <Download size={14} aria-hidden="true" />
                    <span>Download TXT</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="divide-y divide-[#E5E7EB] px-5 py-2 sm:px-7">
            {items.map((item, idx) => {
              const fullUrl = cleanBase ? `${cleanBase}/${item.slug}` : item.slug;
              const copyKey = `slug-${idx}`;
              const isCopied = copiedId === copyKey;

              return (
                <div
                  key={`${idx}-${item.source}`}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#6B7280]">{item.source}</p>
                    <p className="mt-1 break-all font-mono text-[14.5px] font-medium text-[#14532D]">
                      {fullUrl || '(empty)'}
                    </p>
                    <p className="mt-0.5 text-[11px] tabular-nums text-[#6B7280]">
                      {item.wordCount} {item.wordCount === 1 ? 'word' : 'words'} ·{' '}
                      {item.charCount} chars
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyText(item.slug, copyKey)}
                    disabled={!item.slug}
                    className="vt-transition inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-[#1F2937] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D] disabled:opacity-45"
                  >
                    {isCopied ? (
                      <>
                        <Check size={13} aria-hidden="true" className="text-[#166534]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span>Copy Slug</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}