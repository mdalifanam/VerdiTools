import {useMemo, useState} from 'react';
import {Check, Copy, Download, Lock, RotateCcw} from 'lucide-react';
import {
  DEFAULT_ROBOTS_CONFIG,
  generateRobotsTxt,
  ROBOTS_PRESETS,
  type CrawlDelayOption,
  type RobotsConfig,
} from './robotsTxtUtils';

const CRAWL_DELAY_OPTIONS: Array<{value: CrawlDelayOption; label: string}> = [
  {value: '', label: 'None (default)'},
  {value: '5', label: '5 seconds'},
  {value: '10', label: '10 seconds'},
  {value: '30', label: '30 seconds'},
];

export function RobotsTxtGenerator() {
  const [config, setConfig] = useState<RobotsConfig>(DEFAULT_ROBOTS_CONFIG);
  const [activePreset, setActivePreset] = useState<string>('custom');
  const [copied, setCopied] = useState(false);
  const [downloadDone, setDownloadDone] = useState(false);

  const output = useMemo(() => generateRobotsTxt(config), [config]);
  const lineCount = output ? output.split('\n').length : 0;

  const updateConfig = (patch: Partial<RobotsConfig>) => {
    setActivePreset('custom');
    setConfig((prev) => ({...prev, ...patch}));
  };

  const applyPreset = (presetId: string) => {
    const preset = ROBOTS_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePreset(preset.id);
    setConfig({...preset.config});
  };

  const handleReset = () => {
    setActivePreset('custom');
    setConfig(DEFAULT_ROBOTS_CONFIG);
  };

  const copyOutput = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = output;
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
    const blob = new Blob([output], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'robots.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Configuration Card */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
        {/* Presets Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium text-[#6B7280]">Presets:</span>
            {ROBOTS_PRESETS.map((preset) => {
              const active = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => applyPreset(preset.id)}
                  className={`vt-transition min-h-8 rounded-lg border px-3 py-1 text-xs font-medium ${
                    active
                      ? 'border-[#14532D] bg-[#14532D] text-white'
                      : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:text-[#1F2937]"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        {/* Form Fields */}
        <div className="space-y-5 p-5 sm:p-7">
          {/* Default Access & Crawl Delay */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-sm font-medium text-[#1F2937]">
                Default Crawler Policy
              </span>
              <div className="mt-2 inline-flex w-full rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-1">
                <button
                  type="button"
                  aria-pressed={config.defaultAccess === 'allow'}
                  onClick={() => updateConfig({defaultAccess: 'allow'})}
                  className={`vt-transition flex-1 rounded-lg px-3 py-2 text-xs font-medium ${
                    config.defaultAccess === 'allow'
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#6B7280] hover:text-[#1F2937]'
                  }`}
                >
                  Allow Search Engines
                </button>
                <button
                  type="button"
                  aria-pressed={config.defaultAccess === 'disallow'}
                  onClick={() => updateConfig({defaultAccess: 'disallow'})}
                  className={`vt-transition flex-1 rounded-lg px-3 py-2 text-xs font-medium ${
                    config.defaultAccess === 'disallow'
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#6B7280] hover:text-[#1F2937]'
                  }`}
                >
                  Block Everything
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="rtg-delay"
                className="block text-sm font-medium text-[#1F2937]"
              >
                Crawl-Delay (optional)
              </label>
              <select
                id="rtg-delay"
                value={config.crawlDelay}
                onChange={(e) =>
                  updateConfig({crawlDelay: e.target.value as CrawlDelayOption})
                }
                className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#1F2937] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
              >
                {CRAWL_DELAY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sitemap URL */}
          <div>
            <label
              htmlFor="rtg-sitemap"
              className="block text-sm font-medium text-[#1F2937]"
            >
              Sitemap URL (optional)
            </label>
            <input
              id="rtg-sitemap"
              type="url"
              value={config.sitemapUrl}
              onChange={(e) => updateConfig({sitemapUrl: e.target.value})}
              placeholder="https://yourdomain.com/sitemap.xml"
              className="vt-transition mt-2 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 font-mono text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
            />
          </div>

          {/* Disallow & Allow Paths */}
          {config.defaultAccess === 'allow' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="rtg-disallow"
                  className="block text-sm font-medium text-[#1F2937]"
                >
                  Disallowed Paths (one per line)
                </label>
                <textarea
                  id="rtg-disallow"
                  rows={4}
                  value={config.disallowPaths}
                  onChange={(e) => updateConfig({disallowPaths: e.target.value})}
                  placeholder={'/admin/\n/private/\n/search?'}
                  spellCheck={false}
                  className="vt-transition mt-2 block w-full resize-y rounded-xl border border-[#E5E7EB] bg-white p-3.5 font-mono text-sm leading-relaxed text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="rtg-allow"
                  className="block text-sm font-medium text-[#1F2937]"
                >
                  Allowed Exceptions (optional, one per line)
                </label>
                <textarea
                  id="rtg-allow"
                  rows={4}
                  value={config.allowPaths}
                  onChange={(e) => updateConfig({allowPaths: e.target.value})}
                  placeholder="/wp-admin/admin-ajax.php"
                  spellCheck={false}
                  className="vt-transition mt-2 block w-full resize-y rounded-xl border border-[#E5E7EB] bg-white p-3.5 font-mono text-sm leading-relaxed text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15"
                />
              </div>
            </div>
          )}

          {/* Block AI Bots Toggle */}
          {config.defaultAccess === 'allow' && (
            <div>
              <button
                type="button"
                aria-pressed={config.blockAiBots}
                onClick={() => updateConfig({blockAiBots: !config.blockAiBots})}
                className={`vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium ${
                  config.blockAiBots
                    ? 'border-[#14532D] bg-[#F0FDF4] text-[#14532D]'
                    : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#1F2937]'
                }`}
              >
                {config.blockAiBots && (
                  <Check size={12} strokeWidth={2.25} aria-hidden="true" />
                )}
                <span>Block AI training bots (GPTBot, CCBot, ClaudeBot)</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Live Output Card */}
      <section
        aria-label="Generated robots.txt output"
        className="overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
      >
        <div className="flex flex-col gap-3 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#14532D]">
              Generated robots.txt
            </h2>
            <p className="mt-0.5 text-xs text-[#4B5563] tabular-nums">
              {lineCount} {lineCount === 1 ? 'line' : 'lines'} · Place in your site root
              (<code>/robots.txt</code>)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyOutput}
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
                  <span>Copy robots.txt</span>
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
                  <span>Downloaded</span>
                </>
              ) : (
                <>
                  <Download size={14} aria-hidden="true" />
                  <span>Download robots.txt</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <pre className="max-h-[380px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 font-mono text-[13.5px] leading-[1.7] text-[#1F2937]">
            {output}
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