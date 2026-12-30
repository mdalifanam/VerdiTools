import {useState} from 'react';
import {Copy, FileText, Trash2} from 'lucide-react';
import {EMPTY_OG_FORM, extractDomain, generateOgTwitterHtml, SAMPLE_OG_FORM, type OgTwitterFormState, type OgType, type TwitterCardType} from './ogTwitterUtils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const FIELD = 'mt-1 w-full rounded-xl border-2 border-[#A7D3B6] bg-white p-3 text-base font-normal text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';

const FIELDS = [['title', 'Title'], ['description', 'Description'], ['url', 'Page URL'], ['imageUrl', 'Image URL'], ['imageAlt', 'Image description'], ['siteName', 'Site name'], ['twitterHandle', 'X handle (@name)']] as const;

export function OgTwitterGenerator() {
  const [form, setForm] = useState<OgTwitterFormState>(EMPTY_OG_FORM);
  const [failedImage, setFailedImage] = useState('');
  const [message, setMessage] = useState('');
  const hasContent = Boolean(form.title || form.description || form.url || form.imageUrl);
  const output = hasContent ? generateOgTwitterHtml(form) : '';
  const showImage = /^https?:\/\//i.test(form.imageUrl) && failedImage !== form.imageUrl;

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
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-3 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 text-sm font-semibold text-[#052E16]">
        {FIELDS.map(([key, label]) => (
          <label key={key} className="block">{label}
            {key === 'description' ? (
              <textarea rows={3} value={form[key]} onChange={(e) => setForm({...form, [key]: e.target.value})} className={FIELD} />
            ) : (
              <input value={form[key]} onChange={(e) => setForm({...form, [key]: e.target.value})} className={FIELD} />
            )}
          </label>
        ))}
        <div className="grid grid-cols-2 gap-3">
          <label className="block">Page type
            <select value={form.ogType} onChange={(e) => setForm({...form, ogType: e.target.value as OgType})} className={FIELD}>
              <option value="website">Website</option><option value="article">Article</option><option value="product">Product</option>
            </select>
          </label>
          <label className="block">X card
            <select value={form.twitterCard} onChange={(e) => setForm({...form, twitterCard: e.target.value as TwitterCardType})} className={FIELD}>
              <option value="summary_large_image">Large image</option><option value="summary">Small image</option>
            </select>
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setForm(SAMPLE_OG_FORM)} className={LIGHT}><FileText size={16} aria-hidden="true" /> Try sample</button>
          <button type="button" onClick={() => setForm(EMPTY_OG_FORM)} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}><Trash2 size={16} aria-hidden="true" /> Clear</button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="overflow-hidden rounded-2xl border-2 border-[#A7D3B6] bg-white">
          {showImage ? (
            <img src={form.imageUrl} alt={form.imageAlt} onError={() => setFailedImage(form.imageUrl)} className="aspect-[1200/630] w-full object-cover" />
          ) : (
            <div className="flex aspect-[1200/630] items-center justify-center bg-[#DCFCE7] p-4 text-center text-sm font-semibold text-[#052E16]">
              {form.imageUrl ? 'Image could not be loaded' : 'Your share image appears here'}
            </div>
          )}
          <div className="break-words p-4">
            <p className="text-xs uppercase text-[#4B5563]">{extractDomain(form.url)}</p>
            <p className="font-bold text-[#111827]">{form.title || 'Your title'}</p>
            <p className="line-clamp-2 text-sm text-[#4B5563]">{form.description || 'Your description'}</p>
          </div>
        </div>
        <textarea aria-label="Social meta tags" readOnly value={output} placeholder="Your tags appear here." spellCheck={false} className="block min-h-[260px] w-full rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4] p-4 font-mono text-sm text-[#052E16]" />
        <button type="button" onClick={copy} disabled={!output} className={SOLID}><Copy size={16} aria-hidden="true" /> Copy tags</button>
        <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
      </div>
    </div>
  );
}