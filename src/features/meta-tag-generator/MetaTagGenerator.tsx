import {useState} from 'react';
import {Copy, FileText, Trash2} from 'lucide-react';
import {analyzeHtmlMetaTags, generateMetaTagsHtml, getDescriptionLengthStatus, getTitleLengthStatus, INITIAL_META_FORM, SAMPLE_HTML_HEAD, SAMPLE_META_FORM, type MetaTagFormState, type RobotsDirective} from './metaTagUtils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const FIELD = 'mt-1 w-full rounded-xl border-2 border-[#A7D3B6] bg-white p-3 text-base font-normal text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';
const CARD = 'rounded-2xl border-2 border-[#A7D3B6] bg-white p-4';

const INPUTS = [['url', 'Page URL', 'https://example.com/page'], ['siteName', 'Site name', 'Your site'], ['ogImage', 'Share image URL', 'https://example.com/image.png']] as const;
const ROBOTS: RobotsDirective[] = ['index, follow', 'noindex, follow', 'index, nofollow', 'noindex, nofollow'];
const STATUS = {pass: 'bg-[#DCFCE7] text-[#052E16]', warn: 'bg-[#FEF3C7] text-[#78350F]', missing: 'bg-[#FEE2E2] text-[#7F1D1D]'};

export function MetaTagGenerator() {
  const [tab, setTab] = useState<'generate' | 'analyze'>('generate');
  const [form, setForm] = useState<MetaTagFormState>(INITIAL_META_FORM);
  const [html, setHtml] = useState('');
  const [message, setMessage] = useState('');
  const hasForm = Boolean(form.title || form.description || form.url);
  const output = hasForm ? generateMetaTagsHtml(form) : '';
  const report = html.trim() ? analyzeHtmlMetaTags(html) : null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the code and copy it manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Choose tool" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={tab === 'generate'} onClick={() => setTab('generate')} className={tab === 'generate' ? SOLID : LIGHT}>Generate tags</button>
        <button type="button" aria-pressed={tab === 'analyze'} onClick={() => setTab('analyze')} className={tab === 'analyze' ? SOLID : LIGHT}>Check my HTML</button>
      </div>

      {tab === 'generate' ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className={`${CARD} space-y-3 text-sm font-semibold text-[#052E16]`}>
            <label className="block">Page title
              <input value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className={FIELD} />
              <span className="text-xs font-normal">{form.title.length} characters · {getTitleLengthStatus(form.title.length).label}</span>
            </label>
            <label className="block">Meta description
              <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={3} className={FIELD} />
              <span className="text-xs font-normal">{form.description.length} characters · {getDescriptionLengthStatus(form.description.length).label}</span>
            </label>
            {INPUTS.map(([key, label, hint]) => (
              <label key={key} className="block">{label}
                <input value={form[key]} placeholder={hint} onChange={(e) => setForm({...form, [key]: e.target.value})} className={FIELD} />
              </label>
            ))}
            <label className="block">Robots
              <select value={form.robots} onChange={(e) => setForm({...form, robots: e.target.value as RobotsDirective})} className={FIELD}>
                {ROBOTS.map((r) => <option key={r}>{r}</option>)}
              </select>
            </label>
            <label className="flex min-h-11 items-center gap-2">
              <input type="checkbox" checked={form.includeSocial} onChange={() => setForm({...form, includeSocial: !form.includeSocial})} className="h-5 w-5 accent-[#14532D]" />
              Add social sharing tags
            </label>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setForm(SAMPLE_META_FORM)} className={LIGHT}><FileText size={16} aria-hidden="true" /> Try sample</button>
              <button type="button" onClick={() => setForm(INITIAL_META_FORM)} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}><Trash2 size={16} aria-hidden="true" /> Clear</button>
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="meta-out" className="block rounded-xl bg-[#052E16] px-4 py-3 text-sm font-semibold text-white">Your meta tags</label>
            <textarea id="meta-out" readOnly value={output} placeholder="Fill in a title or description." spellCheck={false} className="block min-h-[420px] w-full rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4] p-4 font-mono text-sm text-[#052E16]" />
            <button type="button" onClick={copy} disabled={!output} className={SOLID}><Copy size={16} aria-hidden="true" /> Copy tags</button>
            <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className={CARD}>
            <label htmlFor="meta-html" className="text-sm font-semibold text-[#052E16]">Paste your page’s HTML</label>
            <textarea id="meta-html" value={html} onChange={(e) => setHtml(e.target.value)} spellCheck={false} className={`${FIELD} min-h-[220px] font-mono text-sm`} />
            <button type="button" onClick={() => setHtml(SAMPLE_HTML_HEAD)} className={`${LIGHT} mt-2`}>Try sample</button>
          </div>
          {report && (
            <div className={CARD}>
              <h2 role="status" className="font-display text-xl font-semibold text-[#052E16]">Score {report.score}/100 · {report.passedCount} of {report.totalChecks} passed</h2>
              <ul className="mt-3 space-y-2">
                {report.checks.map((c) => (
                  <li key={c.id} className={`break-words rounded-xl p-3 text-sm ${STATUS[c.status]}`}>
                    <strong>{c.label}: {c.status}</strong> · {c.detail}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}