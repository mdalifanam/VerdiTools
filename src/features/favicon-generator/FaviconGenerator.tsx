import {useEffect, useState} from 'react';
import {Copy, Download, Upload} from 'lucide-react';
import {buildIco, buildZip, HTML_SNIPPET, type IconFile} from './faviconUtils';

const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-40';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const FIELD = 'mt-1 min-h-11 w-full rounded-xl border-2 border-[#A7D3B6] bg-white px-3 text-base text-[#111827]';

function draw(size: number, image: HTMLImageElement | null, text: string, background: string, color: string, round: boolean) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const c = canvas.getContext('2d');
  if (!c) return canvas; // no canvas during prerender
  if (round) {
    c.beginPath();
    c.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    c.clip();
  }
  if (image) {
    // Centre crop to a square
    const side = Math.min(image.naturalWidth, image.naturalHeight) || size;
    c.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side, 0, 0, size, size);
  } else {
    c.fillStyle = background;
    c.fillRect(0, 0, size, size);
    c.fillStyle = color;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const length = Array.from(text).length;
    c.font = `bold ${size * (length > 1 ? 0.5 : 0.68)}px Arial, sans-serif`;
    c.fillText(text, size / 2, size * 0.54, size * 0.9);
  }
  return canvas;
}

const toBytes = (canvas: HTMLCanvasElement) =>
  new Promise<Uint8Array>((resolve, reject) =>
    canvas.toBlob(async (blob) => (blob ? resolve(new Uint8Array(await blob.arrayBuffer())) : reject(new Error('No image'))), 'image/png'),
  );

export function FaviconGenerator() {
  const [tab, setTab] = useState<'text' | 'image'>('text');
  const [text, setText] = useState('V');
  const [background, setBackground] = useState('#14532d');
  const [color, setColor] = useState('#ffffff');
  const [round, setRound] = useState(false);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [preview, setPreview] = useState('');
  const [message, setMessage] = useState('');
  const source = tab === 'image' ? image : null;
  const ready = tab === 'image' ? Boolean(image) : Boolean(text.trim());

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setPreview(ready ? draw(192, source, text, background, color, round).toDataURL() : '');
  }, [ready, source, text, background, color, round]);

  const open = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 10 * 1048576) return setMessage('Choose an image up to 10 MB.');
    const next = new Image();
    next.onload = () => {
      setImage(next);
      setMessage('');
    };
    next.onerror = () => setMessage('This image could not be opened.');
    next.src = URL.createObjectURL(file);
  };

  const download = async () => {
    try {
      const png = (size: number) => toBytes(draw(size, source, text, background, color, round));
      const names: [string, number][] = [['favicon-16x16.png', 16], ['favicon-32x32.png', 32], ['apple-touch-icon.png', 180], ['android-chrome-192x192.png', 192], ['android-chrome-512x512.png', 512]];
      const files: IconFile[] = [];
      for (const [name, size] of names) files.push({name, data: await png(size)});
      const ico = [];
      for (const size of [16, 32, 48]) ico.push({size, data: await png(size)});
      files.push({name: 'favicon.ico', data: buildIco(ico)});
      const manifest = {icons: [192, 512].map((s) => ({src: `/android-chrome-${s}x${s}.png`, sizes: `${s}x${s}`, type: 'image/png'}))};
      files.push({name: 'site.webmanifest', data: new TextEncoder().encode(JSON.stringify(manifest, null, 2))});
      const url = URL.createObjectURL(new Blob([buildZip(files) as BlobPart], {type: 'application/zip'}));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'favicon-package.zip';
      link.click();
      URL.revokeObjectURL(url);
      setMessage('ZIP downloaded');
    } catch {
      setMessage('Could not create the icons in this browser.');
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(HTML_SNIPPET);
      setMessage('Code copied');
    } catch {
      setMessage('Copy failed. Select the code and copy it manually.');
    }
  };

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Source" className="grid grid-cols-2 gap-2">
        <button type="button" aria-pressed={tab === 'text'} onClick={() => setTab('text')} className={`${tab === 'text' ? SOLID : LIGHT} min-h-12`}>From text or emoji</button>
        <button type="button" aria-pressed={tab === 'image'} onClick={() => setTab('image')} className={`${tab === 'image' ? SOLID : LIGHT} min-h-12`}>From an image</button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 text-sm font-bold text-[#052E16]">
          {tab === 'text' ? (
            <>
              <label className="block">Letter or emoji (1–2)
                <input value={text} onChange={(e) => setText(Array.from(e.target.value).slice(0, 2).join(''))} className={FIELD} />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label>Background<input type="color" value={background} onChange={(e) => setBackground(e.target.value)} className={`${FIELD} p-1`} /></label>
                <label>Letter colour<input type="color" value={color} onChange={(e) => setColor(e.target.value)} className={`${FIELD} p-1`} /></label>
              </div>
            </>
          ) : (
            <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-4 border-dashed border-[#14532D] p-4 text-center focus-within:ring-4 focus-within:ring-[#4ADE80]">
              <Upload size={28} aria-hidden="true" />
              Choose a square logo or image
              <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="sr-only" onChange={(e) => { open(e.target.files?.[0]); e.target.value = ''; }} />
            </label>
          )}
          <label className="flex min-h-11 items-center gap-2">
            <input type="checkbox" checked={round} onChange={() => setRound(!round)} className="h-5 w-5 accent-[#14532D]" />
            Round icon
          </label>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-[#14532D] bg-[#F0FDF4] p-5">
          {preview ? (
            <>
              <img src={preview} alt="Icon preview" className="h-32 w-32" />
              <div className="flex items-center gap-3 rounded-t-xl bg-white px-4 py-2 text-sm text-[#111827] shadow">
                <img src={preview} alt="" className="h-4 w-4" /> Your website
              </div>
              <div className="flex items-end gap-3">
                {[48, 32, 16].map((s) => <img key={s} src={preview} alt="" width={s} height={s} />)}
              </div>
            </>
          ) : (
            <p className="text-sm font-semibold text-[#052E16]">Your preview appears here.</p>
          )}
        </div>
      </div>

      <button type="button" onClick={download} disabled={!ready} className={`${SOLID} min-h-12 w-full text-base`}>
        <Download size={18} aria-hidden="true" /> Download favicon package (ZIP)
      </button>

      <div className="space-y-2 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4">
        <p className="text-sm font-bold text-[#052E16]">Add this inside your page’s head</p>
        <pre className="overflow-x-auto rounded-xl bg-[#F0FDF4] p-3 text-xs">{HTML_SNIPPET}</pre>
        <button type="button" onClick={copy} className={LIGHT}><Copy size={16} aria-hidden="true" /> Copy code</button>
      </div>
      <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>
    </div>
  );
}