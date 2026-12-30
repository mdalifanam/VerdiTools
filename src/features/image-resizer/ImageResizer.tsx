import {useRef, useState, type PointerEvent} from 'react';
import {Download, Upload} from 'lucide-react';

interface Box {x: number; y: number; w: number; h: number}
const BTN = 'vt-transition inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;
const FIELD = 'mt-1 min-h-11 w-full rounded-xl border-2 border-[#A7D3B6] bg-white px-3 text-base text-[#111827]';
const PRESETS: [string, number, number][] = [['Square 1080', 1080, 1080], ['Photo 300×300', 300, 300], ['Signature 300×80', 300, 80], ['HD 1920×1080', 1920, 1080], ['Story 1080×1920', 1080, 1920]];

// Largest centred area with the given shape
function fit(width: number, height: number, ratio: number): Box {
  const w = Math.min(width, height * ratio);
  const h = w / ratio;
  return {x: (width - w) / 2, y: (height - h) / 2, w, h};
}

export function ImageResizer() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [name, setName] = useState('image');
  const [crop, setCrop] = useState<Box>({x: 0, y: 0, w: 1, h: 1});
  const [out, setOut] = useState({w: 0, h: 0});
  const [format, setFormat] = useState('image/jpeg');
  const [result, setResult] = useState<{url: string; kb: number; file: string} | null>(null);
  const [error, setError] = useState('');
  const drag = useRef<{x: number; y: number; box: Box} | null>(null);

  const clearResult = () => {
    if (result) URL.revokeObjectURL(result.url);
    setResult(null);
  };

  const open = (file?: File) => {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 30 * 1048576) return setError('Use a JPG, PNG or WebP file up to 30 MB.');
    const next = new Image();
    next.onload = () => {
      setError('');
      clearResult();
      setImage(next);
      setName(file.name.replace(/\.[^.]+$/, ''));
      setCrop({x: 0, y: 0, w: next.naturalWidth, h: next.naturalHeight});
      setOut({w: next.naturalWidth, h: next.naturalHeight});
    };
    next.onerror = () => setError('This image could not be opened.');
    next.src = URL.createObjectURL(file);
  };

  const usePreset = (w: number, h: number) => {
    if (!image) return;
    clearResult();
    setCrop(fit(image.naturalWidth, image.naturalHeight, w / h));
    setOut({w, h});
  };

  // Changing one side keeps the shape of the crop, so nothing is stretched
  const setSide = (side: 'w' | 'h', value: number) => {
    clearResult();
    const ratio = crop.w / crop.h;
    setOut(side === 'w' ? {w: value, h: Math.round(value / ratio)} : {w: Math.round(value * ratio), h: value});
  };

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || !image) return;
    const scale = image.naturalWidth / (e.currentTarget.parentElement?.clientWidth || 1);
    const {box, x, y} = drag.current;
    const limit = (v: number, max: number) => Math.min(Math.max(0, v), max);
    clearResult();
    setCrop({...box, x: limit(box.x + (e.clientX - x) * scale, image.naturalWidth - box.w), y: limit(box.y + (e.clientY - y) * scale, image.naturalHeight - box.h)});
  };

  const zoom = (percent: number) => {
    if (!image) return;
    clearResult();
    const full = fit(image.naturalWidth, image.naturalHeight, crop.w / crop.h);
    const w = (full.w * percent) / 100;
    const h = (full.h * percent) / 100;
    const centre = {x: crop.x + crop.w / 2, y: crop.y + crop.h / 2};
    setCrop({w, h, x: Math.min(Math.max(0, centre.x - w / 2), image.naturalWidth - w), y: Math.min(Math.max(0, centre.y - h / 2), image.naturalHeight - h)});
  };

  const save = () => {
    if (!image) return;
    if (out.w < 1 || out.h < 1 || out.w > 8000 || out.h > 8000) return setError('Width and height must be between 1 and 8000 pixels.');
    const canvas = document.createElement('canvas');
    canvas.width = out.w;
    canvas.height = out.h;
    const context = canvas.getContext('2d');
    if (!context) return setError('Your browser could not process this image.');
    if (format === 'image/jpeg') {
      context.fillStyle = '#FFFFFF';
      context.fillRect(0, 0, out.w, out.h);
    }
    context.drawImage(image, crop.x, crop.y, crop.w, crop.h, 0, 0, out.w, out.h);
    canvas.toBlob((blob) => {
      if (!blob) return setError('The image is too large. Try a smaller size.');
      setError('');
      clearResult();
      const extension = blob.type === 'image/jpeg' ? 'jpg' : blob.type.split('/')[1];
      setResult({url: URL.createObjectURL(blob), kb: Math.ceil(blob.size / 1024), file: `${name}-${out.w}x${out.h}.${extension}`});
    }, format, 0.9);
  };

  const pct = (value: number, total: number) => `${(value / total) * 100}%`;
  const full = image ? fit(image.naturalWidth, image.naturalHeight, crop.w / crop.h) : null;

  return (
    <div className="space-y-4">
      <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); open(e.dataTransfer.files[0]); }} className="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-4 border-dashed border-[#14532D] bg-white p-5 text-center focus-within:ring-4 focus-within:ring-[#4ADE80]">
        <Upload size={30} aria-hidden="true" className="text-[#14532D]" />
        <span className="text-lg font-bold text-[#052E16]">{image ? 'Choose another image' : 'Choose an image or drop it here'}</span>
        <span className="text-sm text-[#374151]">JPG, PNG or WebP · nothing is uploaded</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => { open(e.target.files?.[0]); e.target.value = ''; }} />
      </label>
      {error && <p role="alert" className="rounded-xl border-2 border-[#991B1B] bg-[#FEE2E2] p-3 text-sm font-bold text-[#7F1D1D]">{error}</p>}

      {image && full && (
        <>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map(([label, w, h]) => <button key={label} type="button" onClick={() => usePreset(w, h)} className={LIGHT}>{label}</button>)}
            <button type="button" onClick={() => { clearResult(); setCrop({x: 0, y: 0, w: image.naturalWidth, h: image.naturalHeight}); setOut({w: image.naturalWidth, h: image.naturalHeight}); }} className={LIGHT}>Full image</button>
          </div>

          <div className="flex justify-center rounded-2xl bg-[#052E16] p-3">
            <div className="relative inline-block overflow-hidden">
              <img src={image.src} alt="Your upload" draggable={false} className="block max-h-[440px] max-w-full select-none" />
              <div
                onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = {x: e.clientX, y: e.clientY, box: crop}; }}
                onPointerMove={move}
                onPointerUp={() => { drag.current = null; }}
                onPointerCancel={() => { drag.current = null; }}
                className="absolute cursor-move touch-none border-2 border-[#4ADE80] shadow-[0_0_0_9999px_rgba(0,0,0,0.55)]"
                style={{left: pct(crop.x, image.naturalWidth), top: pct(crop.y, image.naturalHeight), width: pct(crop.w, image.naturalWidth), height: pct(crop.h, image.naturalHeight)}}
              />
            </div>
          </div>

          <div className="grid gap-4 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 text-sm font-bold text-[#052E16] sm:grid-cols-4">
            <label>Crop size
              <input type="range" min={10} max={100} value={Math.round((crop.w / full.w) * 100)} onChange={(e) => zoom(Number(e.target.value))} className="mt-1 h-11 w-full accent-[#14532D]" />
            </label>
            <label>Width (px)<input type="number" value={out.w || ''} onChange={(e) => setSide('w', Number(e.target.value))} className={FIELD} /></label>
            <label>Height (px)<input type="number" value={out.h || ''} onChange={(e) => setSide('h', Number(e.target.value))} className={FIELD} /></label>
            <label>Save as
              <select value={format} onChange={(e) => { clearResult(); setFormat(e.target.value); }} className={FIELD}>
                <option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={save} className={`${SOLID} min-h-12`}>Resize and crop</button>
            {result && (
              <>
                <a href={result.url} download={result.file} className={`${LIGHT} min-h-12`}><Download size={16} aria-hidden="true" /> Download</a>
                <p role="status" className="text-sm font-bold text-[#14532D]">{out.w} × {out.h}px · {result.kb} KB</p>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}