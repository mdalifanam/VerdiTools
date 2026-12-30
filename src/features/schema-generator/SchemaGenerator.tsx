import {useState} from 'react';
import {Copy, FileText, Trash2} from 'lucide-react';
import {EMPTY_SCHEMA_FORM, formatSchemaOutput, SAMPLE_SCHEMA_FORM, SCHEMA_TYPES, type SchemaFormData, type SchemaTypeId} from './schemaGeneratorUtils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const FIELD = 'mt-1 w-full rounded-xl border-2 border-[#A7D3B6] bg-white p-3 text-base font-normal text-[#111827] focus:border-[#14532D] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';

type TextKey = Exclude<keyof SchemaFormData, 'faqs' | 'articleType' | 'prodAvailability'>;
const FIELDS: Record<Exclude<SchemaTypeId, 'faq'>, [TextKey, string][]> = {
  article: [['headline', 'Headline'], ['articleDescription', 'Description'], ['articleUrl', 'Page URL'], ['articleImage', 'Image URL'], ['authorName', 'Author name'], ['publisherName', 'Publisher name'], ['datePublished', 'Date published (YYYY-MM-DD)']],
  organization: [['orgName', 'Name'], ['orgUrl', 'Website'], ['orgLogo', 'Logo URL'], ['orgEmail', 'Email'], ['orgSocials', 'Social profile links (one per line)']],
  'local-business': [['bizName', 'Business name'], ['bizUrl', 'Website'], ['bizPhone', 'Phone'], ['bizStreet', 'Street'], ['bizCity', 'City'], ['bizCountry', 'Country code (BD)'], ['bizPriceRange', 'Price range']],
  product: [['prodName', 'Product name'], ['prodDescription', 'Description'], ['prodImage', 'Image URL'], ['prodBrand', 'Brand'], ['prodPrice', 'Price'], ['prodCurrency', 'Currency (BDT, USD)']],
};

export function SchemaGenerator() {
  const [type, setType] = useState<SchemaTypeId>('article');
  const [form, setForm] = useState<SchemaFormData>(EMPTY_SCHEMA_FORM);
  const [message, setMessage] = useState('');
  const output = formatSchemaOutput(type, form, true);

  const setFaq = (index: number, key: 'question' | 'answer', value: string) =>
    setForm({...form, faqs: form.faqs.map((f, i) => (i === index ? {...f, [key]: value} : f))});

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
      <div role="group" aria-label="Schema type" className="flex flex-wrap gap-2">
        {SCHEMA_TYPES.map((t) => (
          <button key={t.id} type="button" aria-pressed={type === t.id} onClick={() => setType(t.id)} className={type === t.id ? SOLID : LIGHT}>{t.label}</button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 text-sm font-semibold text-[#052E16]">
          {type === 'article' && (
            <label className="block">Article type
              <select value={form.articleType} onChange={(e) => setForm({...form, articleType: e.target.value as SchemaFormData['articleType']})} className={FIELD}>
                <option>BlogPosting</option><option>Article</option><option>NewsArticle</option>
              </select>
            </label>
          )}
          {type === 'faq' ? (
            <>
              {form.faqs.map((faq, i) => (
                <fieldset key={i} className="rounded-xl bg-[#F0FDF4] p-3">
                  <label className="block">Question {i + 1}<input value={faq.question} onChange={(e) => setFaq(i, 'question', e.target.value)} className={FIELD} /></label>
                  <label className="mt-2 block">Answer<textarea rows={2} value={faq.answer} onChange={(e) => setFaq(i, 'answer', e.target.value)} className={FIELD} /></label>
                  {form.faqs.length > 1 && (
                    <button type="button" onClick={() => setForm({...form, faqs: form.faqs.filter((_, n) => n !== i)})} className="mt-2 min-h-11 font-bold text-[#991B1B] underline">Remove</button>
                  )}
                </fieldset>
              ))}
              <button type="button" onClick={() => setForm({...form, faqs: [...form.faqs, {question: '', answer: ''}]})} className={LIGHT}>Add question</button>
            </>
          ) : (
            FIELDS[type].map(([key, label]) => (
              <label key={key} className="block">{label}
                {key === 'orgSocials' || key.endsWith('Description') ? (
                  <textarea rows={3} value={form[key]} onChange={(e) => setForm({...form, [key]: e.target.value})} className={FIELD} />
                ) : (
                  <input value={form[key]} onChange={(e) => setForm({...form, [key]: e.target.value})} className={FIELD} />
                )}
              </label>
            ))
          )}
          {type === 'product' && (
            <label className="block">Availability
              <select value={form.prodAvailability} onChange={(e) => setForm({...form, prodAvailability: e.target.value as SchemaFormData['prodAvailability']})} className={FIELD}>
                <option value="InStock">In stock</option><option value="OutOfStock">Out of stock</option><option value="PreOrder">Pre-order</option>
              </select>
            </label>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setForm(SAMPLE_SCHEMA_FORM)} className={LIGHT}><FileText size={16} aria-hidden="true" /> Try sample</button>
            <button type="button" onClick={() => setForm(EMPTY_SCHEMA_FORM)} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}><Trash2 size={16} aria-hidden="true" /> Clear</button>
          </div>
        </div>

        <div className="space-y-2">
          <textarea aria-label="JSON-LD result" readOnly value={output} spellCheck={false} className="block min-h-[460px] w-full rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4] p-4 font-mono text-sm text-[#052E16]" />
          <button type="button" onClick={copy} className={SOLID}><Copy size={16} aria-hidden="true" /> Copy code</button>
          <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
        </div>
      </div>
    </div>
  );
}