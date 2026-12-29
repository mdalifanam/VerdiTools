import {useState} from 'react';
import {Copy, FileText, Trash2} from 'lucide-react';
import {buildSerpMetaSnippet, getDescriptionMetric, getTitleMetric, INITIAL_SERP_FORM, parseSerpUrl, SAMPLE_SERP_FORM, splitHighlightParts, type SerpDeviceView, type SerpFormState, type SerpMetricStatus} from './serpPreviewUtils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const FIELD = 'mt-1 w-full rounded-xl border-2 border-[#A7D3B6] bg-white p-3 text-base font-normal text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-4';

const FIELDS = [['title', 'SEO title'], ['description', 'Meta description'], ['url', 'Page URL'], ['siteName', 'Site name'], ['keyword', 'Search keyword (bolded in preview)'], ['date', 'Date (optional)']] as const;

function Meter({name, metric}: {name: string; metric: SerpMetricStatus}) {
  const warn = metric.tone === 'warn';
  return (
    <div className="text-sm text-[#052E16]">
      <p className="font-bold">{name}: {metric.chars} characters · about {metric.pixels}/{metric.maxPixels}px</p>
      <div aria-hidden="true" className="my-1 h-2.5 overflow-hidden rounded-full bg-[#DCFCE7]">
        <div className={`h-full ${warn ? 'bg-[#B45309]' : 'bg-[#14532D]'}`} style={{width: `${Math.min(100, (metric.pixels / metric.maxPixels) * 100)}%`}} />
      </div>
      <p className={warn ? 'font-semibold text-[#92400E]' : ''}>{metric.label}</p>
    </div>
  );
}

export function SerpPreview() {
  const [form, setForm] = useState<SerpFormState>(INITIAL_SERP_FORM);
  const [device, setDevice] = useState<SerpDeviceView>('mobile');
  const [message, setMessage] = useState('');
  const {host, breadcrumb} = parseSerpUrl(form.url);
  const snippet = buildSerpMetaSnippet(form);

  const marked = (value: string) =>
    splitHighlightParts(value, form.keyword).map((p, i) => (p.bold ? <strong key={i}>{p.text}</strong> : <span key={i}>{p.text}</span>));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Please try again in a different browser.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className={`${CARD} space-y-3 text-sm font-semibold text-[#052E16]`}>
        {FIELDS.map(([key, label]) => (
          <label key={key} className="block">{label}
            {key === 'description' ? (
              <textarea rows={3} value={form[key]} onChange={(e) => setForm({...form, [key]: e.target.value})} className={FIELD} />
            ) : (
              <input value={form[key]} onChange={(e) => setForm({...form, [key]: e.target.value})} className={FIELD} />
            )}
          </label>
        ))}
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setForm(SAMPLE_SERP_FORM)} className={LIGHT}><FileText size={16} aria-hidden="true" /> Try sample</button>
          <button type="button" onClick={() => setForm(INITIAL_SERP_FORM)} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}><Trash2 size={16} aria-hidden="true" /> Clear</button>
        </div>
      </div>

      <div className="space-y-4">
        <div role="group" aria-label="Device" className="flex gap-2">
          {(['mobile', 'desktop'] as const).map((d) => (
            <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)} className={device === d ? SOLID : LIGHT}>
              {d === 'mobile' ? 'Mobile' : 'Desktop'}
            </button>
          ))}
        </div>
        <div className={`${CARD} break-words ${device === 'mobile' ? 'max-w-[390px]' : 'max-w-[650px]'}`} style={{fontFamily: 'Arial, sans-serif'}}>
          <p className="text-sm text-[#202124]">{form.siteName || host}</p>
          <p className="truncate text-xs text-[#4D5156]">{breadcrumb}</p>
          <p className={`mt-1 text-[#1A0DAB] ${device === 'mobile' ? 'line-clamp-2 text-lg' : 'truncate text-xl'}`}>{marked(form.title || 'Your page title appears here')}</p>
          <p className="mt-1 line-clamp-2 text-sm text-[#4D5156]">
            {form.date && `${form.date} — `}{marked(form.description || 'Your meta description appears here.')}
          </p>
        </div>
        <div className={`${CARD} space-y-3`}>
          <Meter name="Title" metric={getTitleMetric(form.title, device)} />
          <Meter name="Description" metric={getDescriptionMetric(form.description, form.date, device)} />
        </div>
        <button type="button" onClick={copy} disabled={!snippet} className={SOLID}><Copy size={16} aria-hidden="true" /> Copy HTML tags</button>
        <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
      </div>
    </div>
  );
}