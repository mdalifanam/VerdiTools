import {useMemo, useState} from 'react';
import {Copy, Download, FileText, Trash2} from 'lucide-react';
import {buildXmlSitemap, INITIAL_SITEMAP_CONFIG, SAMPLE_SITEMAP_CONFIG, type ChangeFreqOption, type PriorityOption, type SitemapConfig} from './sitemapGeneratorUtils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const FIELD = 'mt-1 w-full rounded-xl border-2 border-[#A7D3B6] bg-white p-3 text-base font-normal text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';

const FREQS: ChangeFreqOption[] = ['', 'always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never'];
const PRIORITIES: PriorityOption[] = ['', '1.0', '0.8', '0.6', '0.5', '0.3'];
const START: SitemapConfig = {...INITIAL_SITEMAP_CONFIG, includeLastmod: false};

export function SitemapGenerator() {
  const [config, setConfig] = useState<SitemapConfig>(START);
  const [message, setMessage] = useState('');
  const result = useMemo(() => buildXmlSitemap(config), [config]);
  const output = result.urlCount ? result.xml : '';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the XML and copy it manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([output], {type: 'application/xml'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap.xml';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-3 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 text-sm font-semibold text-[#052E16]">
        <label className="block">Website address
          <input value={config.baseUrl} onChange={(e) => setConfig({...config, baseUrl: e.target.value})} placeholder="https://example.com" className={FIELD} />
        </label>
        <label className="block">Page paths or URLs (one per line)
          <textarea rows={9} value={config.rawUrls} onChange={(e) => setConfig({...config, rawUrls: e.target.value})} placeholder={'/\n/about\n/contact'} spellCheck={false} className={FIELD} />
        </label>
        <label className="flex min-h-11 items-center gap-2">
          <input type="checkbox" checked={config.includeLastmod} onChange={() => setConfig({...config, includeLastmod: !config.includeLastmod})} className="h-5 w-5 accent-[#14532D]" />
          Add last modified date
        </label>
        {config.includeLastmod && (
          <input type="date" aria-label="Last modified date" value={config.lastmodDate} onChange={(e) => setConfig({...config, lastmodDate: e.target.value})} className={FIELD} />
        )}
        <div className="grid grid-cols-2 gap-3">
          <label className="block">Change frequency
            <select value={config.changefreq} onChange={(e) => setConfig({...config, changefreq: e.target.value as ChangeFreqOption})} className={FIELD}>
              {FREQS.map((f) => <option key={f} value={f}>{f || 'Leave out'}</option>)}
            </select>
          </label>
          <label className="block">Priority
            <select value={config.priority} onChange={(e) => setConfig({...config, priority: e.target.value as PriorityOption})} className={FIELD}>
              {PRIORITIES.map((p) => <option key={p} value={p}>{p || 'Leave out'}</option>)}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setConfig(SAMPLE_SITEMAP_CONFIG)} className={LIGHT}><FileText size={16} aria-hidden="true" /> Try sample</button>
          <button type="button" onClick={() => setConfig(START)} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}><Trash2 size={16} aria-hidden="true" /> Clear</button>
        </div>
      </div>

      <div className="space-y-3">
        <p role="status" className="rounded-xl bg-[#052E16] px-4 py-3 text-sm font-semibold text-white">
          {result.urlCount} URLs · {result.duplicatesRemoved} duplicates removed · {result.invalidCount} invalid
        </p>
        <textarea aria-label="Sitemap XML" readOnly value={output} placeholder="Your sitemap appears here." spellCheck={false} className="block min-h-[440px] w-full rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4] p-4 font-mono text-sm text-[#052E16]" />
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={download} disabled={!output} className={SOLID}><Download size={16} aria-hidden="true" /> Download sitemap.xml</button>
          <button type="button" onClick={copy} disabled={!output} className={LIGHT}><Copy size={16} aria-hidden="true" /> Copy</button>
        </div>
        <p className="text-sm font-semibold text-[#14532D]">{message}</p>
      </div>
    </div>
  );
}