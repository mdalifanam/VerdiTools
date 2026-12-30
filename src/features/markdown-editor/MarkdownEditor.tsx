import {useDeferredValue, useMemo, useState} from 'react';
import {Copy, Download, FileText, Trash2} from 'lucide-react';
import {getMarkdownStats, renderMarkdownToHtml, SAMPLE_MARKDOWN_TEXT} from './markdownEditorUtils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const HEAD = 'block bg-[#052E16] px-4 py-3 text-sm font-semibold text-white';

export function MarkdownEditor() {
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const deferred = useDeferredValue(text);
  const html = useMemo(() => renderMarkdownToHtml(deferred), [deferred]);
  const stats = getMarkdownStats(deferred);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the text and copy it manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([text], {type: 'text/markdown;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'document.md';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => copy(text)} disabled={!text} className={SOLID}><Copy size={16} aria-hidden="true" /> Copy Markdown</button>
        <button type="button" onClick={() => copy(html)} disabled={!text} className={LIGHT}><Copy size={16} aria-hidden="true" /> Copy HTML</button>
        <button type="button" onClick={download} disabled={!text} className={LIGHT}><Download size={16} aria-hidden="true" /> Download .md</button>
        <button type="button" onClick={() => setText('')} disabled={!text} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}><Trash2 size={16} aria-hidden="true" /> Clear</button>
        {!text && (
          <button type="button" onClick={() => setText(SAMPLE_MARKDOWN_TEXT)} className={LIGHT}><FileText size={16} aria-hidden="true" /> Try sample</button>
        )}
        <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
          <label htmlFor="md-input" className={HEAD}>Markdown</label>
          <textarea id="md-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="# Start writing here" className="block min-h-[420px] w-full resize-y p-4 font-mono text-sm leading-relaxed text-[#111827] focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[#4ADE80]/50" />
        </div>
        <div className="overflow-hidden rounded-2xl border-2 border-[#14532D] bg-white">
          <p className={HEAD}>Preview</p>
          {/* Safe: the renderer escapes all typed HTML */}
          {text ? (
            <div className="max-h-[600px] min-h-[420px] overflow-auto break-words p-4" dangerouslySetInnerHTML={{__html: html}} />
          ) : (
            <p className="min-h-[420px] p-4 text-sm text-[#374151]">Your formatted text appears here.</p>
          )}
        </div>
      </div>
      <p className="text-sm font-semibold text-[#052E16]">{stats.words} words · {stats.characters} characters · {stats.lines} lines</p>
    </div>
  );
}