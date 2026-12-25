import {useMemo, useState} from 'react';
import {Check, Copy, Download, Lock, Trash2} from 'lucide-react';
import {
  buildXmlSitemap,
  INITIAL_SITEMAP_CONFIG,
  SAMPLE_SITEMAP_CONFIG,
  type ChangeFreqOption,
  type PriorityOption,
  type SitemapConfig,
} from './sitemapGeneratorUtils';

const CHANGEFREQ_OPTIONS: Array<{value: ChangeFreqOption; label: string}> = [
  {value: '', label: 'Do not include'},
  {value: 'daily', label: 'daily'},
  {value: 'weekly', label: 'weekly'},
  {value: 'monthly', label: 'monthly'},
  {value: 'yearly', label: 'yearly'},
  {value: 'hourly', label: 'hourly'},
  {value: 'always', label: 'always'},
  {value: 'never', label: 'never'},
];

const PRIORITY_OPTIONS: Array<{value: PriorityOption; label: string}> = [
  {value: '', label: 'Do not include'},
  {value: '1.0', label: '1.0 (Highest)'},
  {value: '0.8', label: '0.8 (High)'},
  {value: '0.6', label: '0.6 (Medium)'},
  {value: '0.5', label: '0.5 (Default)'},
  {value: '0.3', label: '0.3 (Low)'},
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function SitemapGenerator() {
  const [config, setConfig] = useState<SitemapConfig>(SAMPLE_SITEMAP_CONFIG);
  const [copied, setCopied] = useState(false);
  const [downloadDone, setDownloadDone] = useState(false);

  const result = useMemo(() => buildXmlSitemap(config), [config]);

  const updateConfig = (patch: Partial<SitemapConfig>) => {
    setConfig((prev) => ({...prev, ...patch}));
  };

  const copyXml = async () => {
    try {
      await navigator.clipboard.writeText(result.xml);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = result.xml;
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
    const blob = new Blob([result.xml], {
      type: 'application/xml;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Input Card */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <span className="font-medium text-[#1F2937]">Sitemap URLs</span>
            {!config.rawUrls && (
              <>
                <span aria-hidden="true" className="text-[#D1D5DB]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setConfig(SAMPLE_SITEMAP_CONFIG)}
                  className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
                >
                  Try sample URLs
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setConfig(INITIAL_SITEMAP_CONFIG)}
            disabled={!config.rawUrls && !config.baseUrl}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Trash2 size={13} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          {/* Base Domain */}
          <div>
            <label
              htmlFor="sm-base"
              className="block text-sm font-medium text-[#1F2937]"
            >
              Website Domain (optional if pasting full URLs)
            </label>
            <input
              id="sm-base"
              type="url"
              value={config.baseUrl}
              onChange={(e) => updateConfig({baseUrl: e.target.value})}
              placeholder="https://yourdomain.com"
              className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 font-mono text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
            />
          </div>

          {/* URLs Textarea */}
          <div>
            <label
              htmlFor="sm-urls"
              className="block text-sm font-medium text-[#1F2937]"
            >
              Page URLs or Paths (one per line)
            </label>
            <textarea
              id="sm-urls"
              rows={7}
              value={config.rawUrls}
              onChange={(e) => updateConfig({rawUrls: e.target.value})}
              placeholder={'/\n/about\n/blog/first-post\nhttps://yourdomain.com/contact'}
              spellCheck={false}
              className="vt-transition mt-2 block w-full resize-y rounded-xl border border-[#E5E7EB] bg-white p-4 font-mono text-[13.5px] leading-[1.7] text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
            />
          </div>

          {/* Optional Metadata Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="sm-lastmod"
                  className="text-sm font-medium text-[#1F2937]"
                >
                  Last Modified
                </label>
                <button
                  type="button"
                  aria-pressed={config.includeLastmod}
                  onClick={() =>
                    updateConfig({includeLastmod: !config.includeLastmod})
                  }
                  className={`vt-transition text-xs font-medium ${
                    config.includeLastmod ? 'text-[#14532D]' : 'text-[#6B7280]'
                  }`}
                >
                  {config.includeLastmod ? 'Included' : 'Hidden'}
                </button>
              </div>
              <input
                id="sm-lastmod"
                type="date"
                value={config.lastmodDate}
                disabled={!config.includeLastmod}
                onChange={(e) => updateConfig({lastmodDate: e.target.value})}
                className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#1F2937] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15 disabled:bg-[#F9FAFB] disabled:opacity-55"
              />
            </div>

            <div>
              <label
                htmlFor="sm-changefreq"
                className="block text-sm font-medium text-[#1F2937]"
              >
                Change Frequency
              </label>
              <select
                id="sm-changefreq"
                value={config.changefreq}
                onChange={(e) =>
                  updateConfig({
                    changefreq: e.target.value as ChangeFreqOption,
                  })
                }
                className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
              >
                {CHANGEFREQ_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="sm-priority"
                className="block text-sm font-medium text-[#1F2937]"
              >
                Default Priority
              </label>
              <select
                id="sm-priority"
                value={config.priority}
                onChange={(e) =>
                  updateConfig({priority: e.target.value as PriorityOption})
                }
                className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
              >
                {PRIORITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Live XML Output Card */}
      <section
        aria-label="Generated sitemap.xml"
        className="overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
      >
        <div className="flex flex-col gap-3 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#14532D]">
              Generated sitemap.xml
            </h2>
            <p className="mt-0.5 text-xs tabular-nums text-[#4B5563]">
              {result.urlCount} {result.urlCount === 1 ? 'URL' : 'URLs'} ·{' '}
              {formatBytes(result.sizeBytes)}
              {result.duplicatesRemoved > 0 && (
                <> · {result.duplicatesRemoved} duplicate skipped</>
              )}
              {result.invalidCount > 0 && (
                <span className="font-medium text-[#B45309]">
                  {' '}
                  · {result.invalidCount} invalid skipped
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyXml}
              disabled={result.urlCount === 0}
              className="vt-transition inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#14532D] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#166534] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {copied ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  <span>Copy XML</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={result.urlCount === 0}
              className="vt-transition inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#BBF7D0] bg-white px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]/50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              {downloadDone ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  <span>Downloaded</span>
                </>
              ) : (
                <>
                  <Download size={14} aria-hidden="true" />
                  <span>Download sitemap.xml</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap break-all rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 font-mono text-[13px] leading-[1.65] text-[#1F2937]">
            {result.xml}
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