import {useState} from 'react';
import {Copy, Download, RefreshCw} from 'lucide-react';
import {formatUuid, generateUuidBatch, UUID_QUANTITY_OPTIONS} from './uuidGeneratorUtils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const CHECK = 'flex min-h-11 items-center gap-2 text-sm font-semibold text-[#052E16]';

export function UuidGenerator() {
  const [count, setCount] = useState(5);
  const [uuids, setUuids] = useState<string[]>([]);
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [message, setMessage] = useState('');
  const list = uuids.map((u) => formatUuid(u, {uppercase, hyphens}));

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setMessage('Copied');
    } catch {
      setMessage('Copy failed. Select the value and copy it manually.');
    }
    setTimeout(() => setMessage(''), 2500);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([list.join('\n')], {type: 'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'uuids.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3 rounded-2xl border-2 border-[#14532D] bg-white p-4">
        <div role="group" aria-label="How many" className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-[#052E16]">How many:</span>
          {UUID_QUANTITY_OPTIONS.map((n) => (
            <button key={n} type="button" aria-pressed={count === n} onClick={() => setCount(n)} className={count === n ? SOLID : LIGHT}>{n}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-4">
          <label className={CHECK}><input type="checkbox" checked={uppercase} onChange={() => setUppercase(!uppercase)} className="h-5 w-5 accent-[#14532D]" />Uppercase</label>
          <label className={CHECK}><input type="checkbox" checked={hyphens} onChange={() => setHyphens(!hyphens)} className="h-5 w-5 accent-[#14532D]" />Hyphens</label>
        </div>
        <button type="button" onClick={() => setUuids(generateUuidBatch(count))} className={`${SOLID} min-h-12 w-full text-base`}>
          <RefreshCw size={18} aria-hidden="true" /> Generate UUID
        </button>
      </div>

      {list.length > 0 && (
        <>
          <ul className="space-y-2">
            {list.map((id) => (
              <li key={id} className="flex items-center justify-between gap-3 rounded-xl border-2 border-[#A7D3B6] bg-white p-3">
                <code className="min-w-0 break-all text-sm font-bold text-[#052E16]">{id}</code>
                <button type="button" onClick={() => copy(id)} aria-label={`Copy ${id}`} className={LIGHT}><Copy size={16} aria-hidden="true" /></button>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => copy(list.join('\n'))} className={SOLID}><Copy size={16} aria-hidden="true" /> Copy all</button>
            <button type="button" onClick={download} className={LIGHT}><Download size={16} aria-hidden="true" /> Download</button>
          </div>
        </>
      )}
      <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
    </div>
  );
}