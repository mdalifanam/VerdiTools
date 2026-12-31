import {useState} from 'react';
import {Download, Trash2, Upload} from 'lucide-react';

type Format = 'image/jpeg' | 'image/png' | 'image/webp';
interface Result {name: string; before: number; after: number; url: string; note: string}

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const size = (bytes: number) => (bytes < 1048576 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1048576).toFixed(2)} MB`);

async function convert(file: File, format: Format, quality: number): Promise<Result> {
  const bitmap = await createImageBitmap(file, {imageOrientation: 'from-image'});
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('No canvas');
  if (format === 'image/jpeg') {
    context.fillStyle = '#FFFFFF';
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.drawImage(bitmap, 0, 0);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, format, quality / 100));
  // Some browsers silently return PNG when they cannot write the chosen format
  if (!blob || blob.type !== format) throw new Error('Format not supported');
  return {
    name: `${file.name.replace(/\.[^.]+$/, '')}.${format === 'image/jpeg' ? 'jpg' : format.split('/')[1]}`,
    before: file.size,
    after: blob.size,
    url: URL.createObjectURL(blob),
    note: `${canvas.width} × ${canvas.height}px`,
  };
}

export function ImageConverter() {
  const [files, setFiles] = useState<File[]>([]);
  const [results, setResults] = useState<Result[]>([]);
  const [format, setFormat] = useState<Format>('image/jpeg');
  const [quality, setQuality] = useState(90);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const reset = () => {
    results.forEach((r) => URL.revokeObjectURL(r.url));
    setResults([]);
  };

  const choose = (list: FileList | null) => {
    const all = Array.from(list ?? []);
    const good = all.filter((f) => /^image\/(jpeg|png|webp|gif|bmp)$/.test(f.type) && f.size <= 30 * 1048576).slice(0, 20);
    reset();
    setFiles(good);
    setMessage(good.length < all.length ? 'Some files were skipped. Use JPG, PNG, WebP, GIF or BMP, up to 30 MB and 20 files.' : '');
  };

  const run = async () => {
    reset();
    setBusy(true);
    const done: Result[] = [];
    const failed: string[] = [];
    for (const file of files) {
      try {
        done.push(await convert(file, format, quality));
      } catch {
        failed.push(file.name);
      }
    }
    setResults(done);
    setBusy(false);
    setMessage(failed.length ? `Could not convert (your browser may not support this format): ${failed.join(', ')}` : '');
  };

  return (
    <div className="space-y-4">
      <label
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          choose(e.dataTransfer.files);
        }}
        className="flex min-h-48 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-4 border-dashed border-[#14532D] bg-white p-6 text-center focus-within:ring-4 focus-within:ring-[#4ADE80]"
      >
        <Upload size={36} aria-hidden="true" className="text-[#14532D]" />
        <span className="text-lg font-bold text-[#052E16]">Choose images or drop them here</span>
        <span className="text-sm text-[#374151]">JPG, PNG, WebP, GIF or BMP · nothing is uploaded</span>
        <input type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif,image/bmp" className="sr-only" onChange={(e) => { choose(e.target.files); e.target.value = ''; }} />
      </label>

      <div className="space-y-3 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 text-sm font-bold text-[#052E16]">
        <div role="group" aria-label="Convert to" className="flex flex-wrap items-center gap-2">
          <span>Convert to:</span>
          {([['image/jpeg', 'JPG'], ['image/png', 'PNG'], ['image/webp', 'WebP']] as const).map(([id, label]) => (
            <button key={id} type="button" aria-pressed={format === id} disabled={busy} onClick={() => { reset(); setFormat(id); }} className={format === id ? SOLID : LIGHT}>
              {label}
            </button>
          ))}
        </div>
        {format !== 'image/png' && (
          <label className="block max-w-sm">Quality: {quality}%
            <input type="range" min={40} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="h-11 w-full accent-[#14532D]" />
          </label>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={run} disabled={!files.length || busy} className={`${SOLID} min-h-12`}>
          {busy ? 'Converting...' : `Convert ${files.length || ''} image${files.length === 1 ? '' : 's'}`}
        </button>
        <button type="button" onClick={() => { reset(); setFiles([]); setMessage(''); }} disabled={!files.length || busy} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>
          <Trash2 size={16} aria-hidden="true" /> Clear
        </button>
        <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
      </div>

      <ul className="space-y-3">
        {results.map((r) => (
          <li key={r.url} className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-[#A7D3B6] bg-white p-3">
            <img src={r.url} alt="" className="h-16 w-16 rounded-lg object-cover" />
            <span className="min-w-0 flex-1 break-all text-sm">
              <strong className="block text-[#052E16]">{r.name}</strong>
              {size(r.before)} → <strong>{size(r.after)}</strong>
              <span className="block text-xs text-[#374151]">{r.note}</span>
            </span>
            <a href={r.url} download={r.name} className={LIGHT}><Download size={16} aria-hidden="true" /> Download</a>
          </li>
        ))}
      </ul>
    </div>
  );
}