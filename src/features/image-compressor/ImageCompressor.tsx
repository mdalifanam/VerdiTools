import {useState} from 'react';
import {Download, Trash2, Upload} from 'lucide-react';

type Format = 'image/jpeg' | 'image/webp';
interface Result {name: string; before: number; after: number; url: string; note: string}

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const size = (bytes: number) => (bytes < 1048576 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1048576).toFixed(2)} MB`);

async function compress(file: File, format: Format, quality: number, maxWidth: number): Promise<Result> {
  const bitmap = await createImageBitmap(file, {imageOrientation: 'from-image'});
  const scale = maxWidth && bitmap.width > maxWidth ? maxWidth / bitmap.width : 1;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext('2d');
  if (!context) throw new Error('No canvas');
  if (format === 'image/jpeg') {
    context.fillStyle = '#FFFFFF';
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, format, quality / 100));
  if (!blob) throw new Error('Too large');

  // Never hand back a file that is bigger than the original
  const keep = scale === 1 && blob.size >= file.size;
  const output = keep ? file : blob;
  const extension = output.type === 'image/jpeg' ? 'jpg' : output.type.split('/')[1];
  return {
    name: `${file.name.replace(/\.[^.]+$/, '')}-compressed.${extension}`,
    before: file.size,
    after: output.size,
    url: URL.createObjectURL(output),
    note: keep ? 'Already small, original kept' : `${canvas.width} × ${canvas.height}px`,
  };
}

export function ImageCompressor() {
  const [files, setFiles] = useState<File[]>([]);
  const [results, setResults] = useState<Result[]>([]);
  const [format, setFormat] = useState<Format>('image/jpeg');
  const [quality, setQuality] = useState(75);
  const [maxWidth, setMaxWidth] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const reset = () => {
    results.forEach((r) => URL.revokeObjectURL(r.url));
    setResults([]);
  };

  const choose = (list: FileList | null) => {
    const all = Array.from(list ?? []);
    const good = all.filter((f) => /^image\/(jpeg|png|webp)$/.test(f.type) && f.size <= 30 * 1048576).slice(0, 20);
    reset();
    setFiles(good);
    setMessage(good.length < all.length ? 'Some files were skipped. Use JPG, PNG or WebP, up to 30 MB and 20 files.' : '');
  };

  const run = async () => {
    reset();
    setBusy(true);
    const done: Result[] = [];
    const failed: string[] = [];
    for (const file of files) {
      try {
        done.push(await compress(file, format, quality, maxWidth));
      } catch {
        failed.push(file.name);
      }
    }
    setResults(done);
    setBusy(false);
    setMessage(failed.length ? `Could not compress: ${failed.join(', ')}` : '');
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
        <span className="text-sm text-[#374151]">JPG, PNG or WebP · nothing is uploaded</span>
        <input type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => { choose(e.target.files); e.target.value = ''; }} />
      </label>

      <div className="grid gap-4 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 text-sm font-bold text-[#052E16] sm:grid-cols-3">
        <label>Save as
          <select value={format} onChange={(e) => setFormat(e.target.value as Format)} className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#A7D3B6] bg-white px-3">
            <option value="image/jpeg">JPG (works everywhere)</option>
            <option value="image/webp">WebP (often smaller)</option>
          </select>
        </label>
        <label>Quality: {quality}%
          <input type="range" min={20} max={95} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="mt-1 h-11 w-full accent-[#14532D]" />
        </label>
        <label>Max width
          <select value={maxWidth} onChange={(e) => setMaxWidth(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#A7D3B6] bg-white px-3">
            <option value={0}>Keep original</option>
            {[1920, 1280, 800, 400].map((w) => <option key={w} value={w}>{w}px</option>)}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={run} disabled={!files.length || busy} className={`${SOLID} min-h-12`}>
          {busy ? 'Compressing...' : `Compress ${files.length || ''} image${files.length === 1 ? '' : 's'}`}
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
              {r.after < r.before && ` (${Math.round((1 - r.after / r.before) * 100)}% smaller)`}
              <span className="block text-xs text-[#374151]">{r.note}</span>
            </span>
            <a href={r.url} download={r.name} className={LIGHT}><Download size={16} aria-hidden="true" /> Download</a>
          </li>
        ))}
      </ul>
    </div>
  );
}