import {useState} from 'react';
import {Copy, Download} from 'lucide-react';
import {DEFAULT_ROBOTS_CONFIG, generateRobotsTxt, ROBOTS_PRESETS, type CrawlDelayOption, type RobotsConfig} from './robotsTxtUtils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const FIELD = 'mt-1 w-full rounded-xl border-2 border-[#A7D3B6] bg-white p-3 text-base font-normal text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';

const START: RobotsConfig = {...DEFAULT_ROBOTS_CONFIG, disallowPaths: '', sitemapUrl: ''};

export function RobotsTxtGenerator() {
  const [config, setConfig] = useState<RobotsConfig>(START);
  const [message, setMessage] = useState('');
  const output = generateRobotsTxt(config);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the text and copy it manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([output], {type: 'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'robots.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Ready settings" className="flex flex-wrap gap-2">
        {ROBOTS_PRESETS.map((p) => (
          <button key={p.id} type="button" className={LIGHT} onClick={() => setConfig({...p.config, sitemapUrl: config.sitemapUrl})}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 text-sm font-semibold text-[#052E16]">
          <label className="block">Default access
            <select value={config.defaultAccess} onChange={(e) => setConfig({...config, defaultAccess: e.target.value as RobotsConfig['defaultAccess']})} className={FIELD}>
              <option value="allow">Allow crawling</option>
              <option value="disallow">Block the whole site</option>
            </select>
          </label>
          {config.defaultAccess === 'allow' && (
            <>
              <label className="block">Blocked paths (one per line)
                <textarea rows={4} value={config.disallowPaths} onChange={(e) => setConfig({...config, disallowPaths: e.target.value})} placeholder="/admin/" className={FIELD} />
              </label>
              <label className="block">Allowed exceptions
                <textarea rows={2} value={config.allowPaths} onChange={(e) => setConfig({...config, allowPaths: e.target.value})} className={FIELD} />
              </label>
              <label className="flex min-h-11 items-center gap-2">
                <input type="checkbox" checked={config.blockAiBots} onChange={() => setConfig({...config, blockAiBots: !config.blockAiBots})} className="h-5 w-5 accent-[#14532D]" />
                Block some AI crawlers
              </label>
            </>
          )}
          <label className="block">Sitemap address
            <input value={config.sitemapUrl} onChange={(e) => setConfig({...config, sitemapUrl: e.target.value})} placeholder="https://example.com/sitemap.xml" className={FIELD} />
          </label>
          <label className="block">Crawl delay
            <select value={config.crawlDelay} onChange={(e) => setConfig({...config, crawlDelay: e.target.value as CrawlDelayOption})} className={FIELD}>
              <option value="">None</option>
              <option value="5">5 seconds</option>
              <option value="10">10 seconds</option>
              <option value="30">30 seconds</option>
            </select>
          </label>
        </div>

        <div className="space-y-3">
          {config.defaultAccess === 'disallow' && (
            <p role="alert" className="rounded-xl border-2 border-[#991B1B] bg-[#FEE2E2] p-3 text-sm font-bold text-[#7F1D1D]">
              This blocks all crawling. Do not use it on a live site.
            </p>
          )}
          <textarea aria-label="robots.txt result" readOnly value={output} className="block min-h-[360px] w-full rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4] p-4 font-mono text-sm text-[#052E16]" />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={download} className={SOLID}><Download size={16} aria-hidden="true" /> Download robots.txt</button>
            <button type="button" onClick={copy} className={LIGHT}><Copy size={16} aria-hidden="true" /> Copy</button>
          </div>
          <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
        </div>
      </div>
    </div>
  );
}