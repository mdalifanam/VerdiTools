import {useMemo, useState} from 'react';
import {Check, Copy, Download, Lock, Plus, Trash2} from 'lucide-react';
import {
  EMPTY_SCHEMA_FORM,
  formatSchemaOutput,
  SAMPLE_SCHEMA_FORM,
  SCHEMA_TYPES,
  type SchemaFormData,
  type SchemaTypeId,
} from './schemaGeneratorUtils';

const INPUT_CLASS =
  'vt-transition mt-1.5 block w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#166534]/15';

export function SchemaGenerator() {
  const [schemaType, setSchemaType] = useState<SchemaTypeId>('article');
  const [form, setForm] = useState<SchemaFormData>(SAMPLE_SCHEMA_FORM);
  const [wrapScriptTag, setWrapScriptTag] = useState(true);
  const [copied, setCopied] = useState(false);
  const [downloadDone, setDownloadDone] = useState(false);

  const output = useMemo(
    () => formatSchemaOutput(schemaType, form, wrapScriptTag),
    [schemaType, form, wrapScriptTag],
  );

  const updateField = <K extends keyof SchemaFormData>(
    key: K,
    value: SchemaFormData[K],
  ) => {
    setForm((prev) => ({...prev, [key]: value}));
  };

  const updateFaq = (index: number, field: 'question' | 'answer', value: string) => {
    setForm((prev) => ({
      ...prev,
      faqs: prev.faqs.map((item, idx) =>
        idx === index ? {...item, [field]: value} : item,
      ),
    }));
  };

  const addFaqRow = () => {
    setForm((prev) => ({
      ...prev,
      faqs: [...prev.faqs, {question: '', answer: ''}],
    }));
  };

  const removeFaqRow = (index: number) => {
    setForm((prev) => ({
      ...prev,
      faqs:
        prev.faqs.length > 1
          ? prev.faqs.filter((_, idx) => idx !== index)
          : [{question: '', answer: ''}],
    }));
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
    const ext = wrapScriptTag ? 'html' : 'json';
    const mime = wrapScriptTag
      ? 'text/html;charset=utf-8'
      : 'application/ld+json;charset=utf-8';
    const blob = new Blob([output], {type: mime});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `verditools-${schemaType}-schema.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadDone(true);
    setTimeout(() => setDownloadDone(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Schema Type Tabs */}
      <div
        role="tablist"
        aria-label="Schema markup type"
        className="flex flex-wrap items-center gap-2"
      >
        {SCHEMA_TYPES.map((item) => {
          const active = schemaType === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSchemaType(item.id)}
              className={`vt-transition min-h-9 rounded-lg border px-3.5 py-1.5 text-sm font-medium ${
                active
                  ? 'border-[#14532D] bg-[#14532D] text-white'
                  : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#bbf7d0] hover:bg-[#F0FDF4] hover:text-[#14532D]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Form Card */}
      <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_14px_38px_-26px_rgba(20,83,45,0.22)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <span className="font-medium text-[#1F2937]">Schema Details</span>
            <span aria-hidden="true" className="text-[#D1D5DB]">
              ·
            </span>
            <button
              type="button"
              onClick={() => setForm(SAMPLE_SCHEMA_FORM)}
              className="vt-transition text-xs font-medium text-[#14532D] underline decoration-[#DCFCE7] decoration-2 underline-offset-4 hover:decoration-[#14532D]"
            >
              Load sample
            </button>
          </div>

          <button
            type="button"
            onClick={() => setForm(EMPTY_SCHEMA_FORM)}
            className="vt-transition inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#6B7280] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#991B1B]"
          >
            <Trash2 size={13} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>

        <div className="space-y-4 p-5 sm:p-7">
          {schemaType === 'article' && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="sc-art-type" className="block text-sm font-medium text-[#1F2937]">
                    Article Type
                  </label>
                  <select
                    id="sc-art-type"
                    value={form.articleType}
                    onChange={(e) =>
                      updateField(
                        'articleType',
                        e.target.value as SchemaFormData['articleType'],
                      )
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="BlogPosting">BlogPosting</option>
                    <option value="Article">Article</option>
                    <option value="NewsArticle">NewsArticle</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="sc-headline" className="block text-sm font-medium text-[#1F2937]">
                    Headline
                  </label>
                  <input
                    id="sc-headline"
                    type="text"
                    value={form.headline}
                    onChange={(e) => updateField('headline', e.target.value)}
                    placeholder="Enter article headline..."
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="sc-art-desc" className="block text-sm font-medium text-[#1F2937]">
                  Short Description
                </label>
                <textarea
                  id="sc-art-desc"
                  rows={2}
                  value={form.articleDescription}
                  onChange={(e) => updateField('articleDescription', e.target.value)}
                  placeholder="Summary of the article..."
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sc-art-url" className="block text-sm font-medium text-[#1F2937]">
                    Article URL
                  </label>
                  <input
                    id="sc-art-url"
                    type="url"
                    value={form.articleUrl}
                    onChange={(e) => updateField('articleUrl', e.target.value)}
                    placeholder="https://example.com/blog/post"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-art-img" className="block text-sm font-medium text-[#1F2937]">
                    Image URL
                  </label>
                  <input
                    id="sc-art-img"
                    type="url"
                    value={form.articleImage}
                    onChange={(e) => updateField('articleImage', e.target.value)}
                    placeholder="https://example.com/cover.png"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="sc-author" className="block text-sm font-medium text-[#1F2937]">
                    Author Name
                  </label>
                  <input
                    id="sc-author"
                    type="text"
                    value={form.authorName}
                    onChange={(e) => updateField('authorName', e.target.value)}
                    placeholder="e.g. Jane Doe"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-pub" className="block text-sm font-medium text-[#1F2937]">
                    Publisher Name
                  </label>
                  <input
                    id="sc-pub"
                    type="text"
                    value={form.publisherName}
                    onChange={(e) => updateField('publisherName', e.target.value)}
                    placeholder="e.g. VerdiTools"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-date" className="block text-sm font-medium text-[#1F2937]">
                    Date Published
                  </label>
                  <input
                    id="sc-date"
                    type="date"
                    value={form.datePublished}
                    onChange={(e) => updateField('datePublished', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </>
          )}

          {schemaType === 'faq' && (
            <div className="space-y-4">
              {form.faqs.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB]/60 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6B7280]">
                      Question #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFaqRow(idx)}
                      className="vt-transition inline-flex items-center gap-1 text-xs font-medium text-[#6B7280] hover:text-[#991B1B]"
                    >
                      <Trash2 size={12} aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    value={item.question}
                    onChange={(e) => updateFaq(idx, 'question', e.target.value)}
                    placeholder="Enter question..."
                    className={INPUT_CLASS}
                  />
                  <textarea
                    rows={2}
                    value={item.answer}
                    onChange={(e) => updateFaq(idx, 'answer', e.target.value)}
                    placeholder="Enter answer..."
                    className={INPUT_CLASS}
                  />
                </div>
              ))}

              <button
                type="button"
                onClick={addFaqRow}
                className="vt-transition inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-3.5 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#DCFCE7]"
              >
                <Plus size={14} aria-hidden="true" />
                <span>Add Another Question</span>
              </button>
            </div>
          )}

          {schemaType === 'organization' && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sc-org-name" className="block text-sm font-medium text-[#1F2937]">
                    Organization Name
                  </label>
                  <input
                    id="sc-org-name"
                    type="text"
                    value={form.orgName}
                    onChange={(e) => updateField('orgName', e.target.value)}
                    placeholder="e.g. VerdiTools"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-org-url" className="block text-sm font-medium text-[#1F2937]">
                    Website URL
                  </label>
                  <input
                    id="sc-org-url"
                    type="url"
                    value={form.orgUrl}
                    onChange={(e) => updateField('orgUrl', e.target.value)}
                    placeholder="https://example.com/"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sc-org-logo" className="block text-sm font-medium text-[#1F2937]">
                    Logo URL
                  </label>
                  <input
                    id="sc-org-logo"
                    type="url"
                    value={form.orgLogo}
                    onChange={(e) => updateField('orgLogo', e.target.value)}
                    placeholder="https://example.com/logo.png"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-org-email" className="block text-sm font-medium text-[#1F2937]">
                    Contact Email (optional)
                  </label>
                  <input
                    id="sc-org-email"
                    type="email"
                    value={form.orgEmail}
                    onChange={(e) => updateField('orgEmail', e.target.value)}
                    placeholder="hello@example.com"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="sc-org-social" className="block text-sm font-medium text-[#1F2937]">
                  Social Profile URLs (optional, one per line)
                </label>
                <textarea
                  id="sc-org-social"
                  rows={3}
                  value={form.orgSocials}
                  onChange={(e) => updateField('orgSocials', e.target.value)}
                  placeholder={'https://x.com/yourbrand\nhttps://linkedin.com/company/yourbrand'}
                  className={INPUT_CLASS}
                />
              </div>
            </>
          )}

          {schemaType === 'local-business' && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sc-biz-name" className="block text-sm font-medium text-[#1F2937]">
                    Business Name
                  </label>
                  <input
                    id="sc-biz-name"
                    type="text"
                    value={form.bizName}
                    onChange={(e) => updateField('bizName', e.target.value)}
                    placeholder="e.g. Green Leaf Studio"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-biz-url" className="block text-sm font-medium text-[#1F2937]">
                    Website URL
                  </label>
                  <input
                    id="sc-biz-url"
                    type="url"
                    value={form.bizUrl}
                    onChange={(e) => updateField('bizUrl', e.target.value)}
                    placeholder="https://example.com/"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sc-biz-phone" className="block text-sm font-medium text-[#1F2937]">
                    Phone Number
                  </label>
                  <input
                    id="sc-biz-phone"
                    type="tel"
                    value={form.bizPhone}
                    onChange={(e) => updateField('bizPhone', e.target.value)}
                    placeholder="+1-555-0100"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-biz-price" className="block text-sm font-medium text-[#1F2937]">
                    Price Range
                  </label>
                  <input
                    id="sc-biz-price"
                    type="text"
                    value={form.bizPriceRange}
                    onChange={(e) => updateField('bizPriceRange', e.target.value)}
                    placeholder="$$"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="sc-biz-street" className="block text-sm font-medium text-[#1F2937]">
                    Street Address
                  </label>
                  <input
                    id="sc-biz-street"
                    type="text"
                    value={form.bizStreet}
                    onChange={(e) => updateField('bizStreet', e.target.value)}
                    placeholder="123 Main Street"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-biz-city" className="block text-sm font-medium text-[#1F2937]">
                    City
                  </label>
                  <input
                    id="sc-biz-city"
                    type="text"
                    value={form.bizCity}
                    onChange={(e) => updateField('bizCity', e.target.value)}
                    placeholder="Rangpur"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-biz-country" className="block text-sm font-medium text-[#1F2937]">
                    Country Code
                  </label>
                  <input
                    id="sc-biz-country"
                    type="text"
                    value={form.bizCountry}
                    onChange={(e) => updateField('bizCountry', e.target.value)}
                    placeholder="US or BD"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </>
          )}

          {schemaType === 'product' && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sc-prod-name" className="block text-sm font-medium text-[#1F2937]">
                    Product Name
                  </label>
                  <input
                    id="sc-prod-name"
                    type="text"
                    value={form.prodName}
                    onChange={(e) => updateField('prodName', e.target.value)}
                    placeholder="e.g. Wireless Keyboard"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-prod-brand" className="block text-sm font-medium text-[#1F2937]">
                    Brand Name
                  </label>
                  <input
                    id="sc-prod-brand"
                    type="text"
                    value={form.prodBrand}
                    onChange={(e) => updateField('prodBrand', e.target.value)}
                    placeholder="e.g. VerdiGear"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="sc-prod-desc" className="block text-sm font-medium text-[#1F2937]">
                  Description
                </label>
                <textarea
                  id="sc-prod-desc"
                  rows={2}
                  value={form.prodDescription}
                  onChange={(e) => updateField('prodDescription', e.target.value)}
                  placeholder="Short product description..."
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="sc-prod-img" className="block text-sm font-medium text-[#1F2937]">
                  Product Image URL
                </label>
                <input
                  id="sc-prod-img"
                  type="url"
                  value={form.prodImage}
                  onChange={(e) => updateField('prodImage', e.target.value)}
                  placeholder="https://example.com/product.png"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="sc-prod-price" className="block text-sm font-medium text-[#1F2937]">
                    Price
                  </label>
                  <input
                    id="sc-prod-price"
                    type="text"
                    value={form.prodPrice}
                    onChange={(e) => updateField('prodPrice', e.target.value)}
                    placeholder="49.99"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-prod-curr" className="block text-sm font-medium text-[#1F2937]">
                    Currency
                  </label>
                  <input
                    id="sc-prod-curr"
                    type="text"
                    value={form.prodCurrency}
                    onChange={(e) => updateField('prodCurrency', e.target.value)}
                    placeholder="USD"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sc-prod-avail" className="block text-sm font-medium text-[#1F2937]">
                    Availability
                  </label>
                  <select
                    id="sc-prod-avail"
                    value={form.prodAvailability}
                    onChange={(e) =>
                      updateField(
                        'prodAvailability',
                        e.target.value as SchemaFormData['prodAvailability'],
                      )
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="InStock">In Stock</option>
                    <option value="OutOfStock">Out of Stock</option>
                    <option value="PreOrder">Pre-Order</option>
                  </select>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Live JSON-LD Output */}
      <section
        aria-label="Generated JSON-LD schema markup"
        className="overflow-hidden rounded-2xl border border-[#BBF7D0]/80 bg-white shadow-[0_18px_48px_-28px_rgba(20,83,45,0.22)]"
      >
        <div className="flex flex-col gap-3 border-b border-[#E5E7EB] bg-[#F0FDF4]/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#14532D]">
              Generated JSON-LD
            </h2>
            <p className="mt-0.5 text-xs text-[#4B5563]">
              Paste inside your page <code>&lt;head&gt;</code> or <code>&lt;body&gt;</code>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={wrapScriptTag}
              onClick={() => setWrapScriptTag((v) => !v)}
              className={`vt-transition inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                wrapScriptTag
                  ? 'border-[#14532D] bg-white text-[#14532D]'
                  : 'border-[#E5E7EB] bg-white text-[#6B7280]'
              }`}
            >
              {wrapScriptTag && <Check size={12} aria-hidden="true" />}
              <span>&lt;script&gt; tag</span>
            </button>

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
                  <span>Copy Schema</span>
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
                  <span>Download</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 font-mono text-[13px] leading-[1.65] text-[#1F2937]">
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