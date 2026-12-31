import {useState} from 'react';
import {Copy, Download, Upload} from 'lucide-react';
import {parseBase64Image} from './imageBase64Utils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const AREA = 'block min-h-[220px] w-full resize-y break-all rounded-2xl border-2 border-[#14532D] p-4 font-mono text-xs text-[#111827] focus:outline-none focus:ring-4 focus:ring-[#4ADE80]/50';

export function ImageBase64() {
  const [tab, setTab] = useState<'encode' | 'decode'>('encode');
  const [source, setSource] = useState<{name: string; dataUrl: string} | null>(null);
  const [kind, setKind] = useState(0);
  const [input, setInput] = useState('');
  const [brokenInput, setBrokenInput] = useState('');
  const [message, setMessage] = useState('');

  const raw = source?.dataUrl.split(',')[1] ?? '';
  const outputs: [string, string][] = [
    ['Data URL', source?.dataUrl ?? ''],
    ['Base64 only', raw],
    ['HTML img', source ? `<img src="${source.dataUrl}" alt="" />` : ''],
    ['CSS background', source ? `background-image: url("${source.dataUrl}");` : ''],
  ];
  const output = outputs[kind][1];
  const decoded = parseBase64Image(input);
  const broken = brokenInput !== '' && brokenInput === input;

  const read = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 5 * 1048576) return setMessage('Choose an image up to 5 MB.');
    const reader = new FileReader();
    reader.onload = () => {
      setSource({name: file.name, dataUrl: String(reader.result)});
      setMessage('');
    };
    reader.onerror = () => setMessage('Could not read that file.');
    reader.readAsDataURL(file);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the text and copy it manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Direction" className="grid grid-cols-2 gap-2">
        <button type="button" aria-pressed={tab === 'encode'} onClick={() => setTab('encode')} className={`${tab === 'encode' ? SOLID : LIGHT} min-h-12`}>Image to Base64</button>
        <button type="button" aria-pressed={tab === 'decode'} onClick={() => setTab('decode')} className={`${tab === 'decode' ? SOLID : LIGHT} min-h-12`}>Base64 to Image</button>
      </div>

      {tab === 'encode' ? (
        <>
          <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); read(e.dataTransfer.files[0]); }} className="flex min-h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-4 border-dashed border-[#14532D] bg-white p-5 text-center focus-within:ring-4 focus-within:ring-[#4ADE80]">
            <Upload size={32} aria-hidden="true" className="text-[#14532D]" />
            <span className="text-lg font-bold text-[#052E16]">Choose an image or drop it here</span>
            <span className="break-all text-sm text-[#374151]">{source ? source.name : 'Up to 5 MB · nothing is uploaded'}</span>
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => { read(e.target.files?.[0]); e.target.value = ''; }} />
          </label>
          {source && (
            <>
              <img src={source.dataUrl} alt="Your selected file" className="mx-auto max-h-48 rounded-xl border-2 border-[#A7D3B6] bg-white" />
              <div className="flex flex-wrap gap-2">
                {outputs.map(([label], i) => <button key={label} type="button" aria-pressed={kind === i} onClick={() => setKind(i)} className={kind === i ? SOLID : LIGHT}>{label}</button>)}
              </div>
              <textarea aria-label="Base64 result" readOnly value={output} className={`${AREA} bg-[#F0FDF4]`} />
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={copy} className={SOLID}><Copy size={16} aria-hidden="true" /> Copy</button>
                <span className="text-sm font-semibold text-[#052E16]">{output.length.toLocaleString()} characters</span>
                <button type="button" onClick={() => setSource(null)} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>Clear</button>
              </div>
            </>
          )}
        </>
      ) : (
        <>
          <textarea aria-label="Paste Base64 here" value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} placeholder="Paste a data URL or Base64 string..." className={`${AREA} bg-white`} />
          {input.trim() && (!decoded || broken) && (
            <p role="alert" className="rounded-xl border-2 border-[#991B1B] bg-[#FEE2E2] p-3 text-sm font-bold text-[#7F1D1D]">This is not a complete image in Base64. Check that the whole string was copied.</p>
          )}
          {decoded && !broken && (
            <div className="space-y-3 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 text-center">
              <img src={decoded.dataUrl} alt="Decoded result" onError={() => setBrokenInput(input)} className="mx-auto max-h-96 max-w-full" />
              <p className="text-sm font-semibold text-[#052E16]">{decoded.type} · {Math.ceil(decoded.bytes / 1024)} KB</p>
              <a href={decoded.dataUrl} download={`image.${decoded.type === 'image/jpeg' ? 'jpg' : decoded.type === 'image/svg+xml' ? 'svg' : decoded.type.split('/')[1]}`} className={SOLID}><Download size={16} aria-hidden="true" /> Download image</a>
            </div>
          )}
          <button type="button" onClick={() => setInput('')} disabled={!input} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>Clear</button>
        </>
      )}
      <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
    </div>
  );
}