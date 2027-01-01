import {useEffect, useRef, useState, type MouseEvent} from 'react';
import {Copy, Upload} from 'lucide-react';
import {mainColors, toHex, toHsl, type Rgb} from './colorUtils';

export function ImageColorPicker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [color, setColor] = useState<Rgb | null>(null);
  const [palette, setPalette] = useState<Rgb[]>([]);
  const [message, setMessage] = useState('');

  const open = (file?: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 20 * 1048576) return setMessage('Choose an image up to 20 MB.');
    const url = URL.createObjectURL(file);
    const next = new Image();
    next.onload = () => {
      URL.revokeObjectURL(url);
      setMessage('');
      setColor(null);
      setImage(next);
    };
    next.onerror = () => setMessage('This image could not be opened.');
    next.src = url;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', {willReadFrequently: true});
    if (!canvas || !context || !image) return;
    // Large photos are scaled down to stay fast
    const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    setPalette(mainColors(context.getImageData(0, 0, canvas.width, canvas.height).data));
  }, [image]);

  // Screenshots can be pasted with Ctrl+V
  useEffect(() => {
    const paste = (e: ClipboardEvent) => open(e.clipboardData?.files[0]);
    window.addEventListener('paste', paste);
    return () => window.removeEventListener('paste', paste);
  }, []);

  const pick = (e: MouseEvent<HTMLCanvasElement>) => {
    const canvas = e.currentTarget;
    const box = canvas.getBoundingClientRect();
    const x = Math.min(canvas.width - 1, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * canvas.width)));
    const y = Math.min(canvas.height - 1, Math.max(0, Math.floor(((e.clientY - box.top) / box.height) * canvas.height)));
    const [r, g, b, a] = canvas.getContext('2d')!.getImageData(x, y, 1, 1).data;
    if (a === 0) return setMessage('That spot is transparent.');
    setMessage('');
    setColor([r, g, b]);
  };

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(`Copied ${value}`);
    } catch {
      setMessage('Copy failed. Select the code and copy it manually.');
    }
  };

  return (
    <div className="space-y-4">
      <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); open(e.dataTransfer.files[0]); }} className="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-4 border-dashed border-[#14532D] bg-white p-5 text-center focus-within:ring-4 focus-within:ring-[#4ADE80]">
        <Upload size={30} aria-hidden="true" className="text-[#14532D]" />
        <span className="text-lg font-bold text-[#052E16]">Choose, drop or paste an image</span>
        <span className="text-sm text-[#374151]">Nothing is uploaded</span>
        <input type="file" accept="image/*" className="sr-only" onChange={(e) => { open(e.target.files?.[0]); e.target.value = ''; }} />
      </label>
      <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>

      <div className={image ? 'space-y-4' : 'hidden'}>
        <div className="flex justify-center rounded-2xl bg-[#052E16] p-3">
          <canvas ref={canvasRef} onClick={pick} aria-label="Click or tap the image to pick a colour" className="max-h-[480px] max-w-full cursor-crosshair" />
        </div>

        {color ? (
          <div className="grid gap-3 rounded-2xl border-2 border-[#14532D] bg-white p-4 sm:grid-cols-[120px_1fr]">
            <div className="min-h-24 rounded-xl border-2 border-[#A7D3B6]" style={{backgroundColor: toHex(color)}} />
            <div className="space-y-2">
              {[toHex(color), `rgb(${color.join(', ')})`, toHsl(color)].map((value) => (
                <button key={value} type="button" onClick={() => copy(value)} className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border-2 border-[#A7D3B6] px-3 font-mono text-sm font-bold text-[#052E16] hover:bg-[#DCFCE7]">
                  {value} <Copy size={16} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <p className="rounded-xl bg-[#DCFCE7] p-3 text-center text-sm font-bold text-[#052E16]">Click or tap the image to get a colour code.</p>
        )}

        <div className="rounded-2xl border-2 border-[#A7D3B6] bg-white p-4">
          <h2 className="font-display text-lg font-semibold text-[#052E16]">Main colours in this image</h2>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {palette.map((c, i) => (
              <button key={i} type="button" onClick={() => { setColor(c); copy(toHex(c)); }} className="overflow-hidden rounded-xl border-2 border-[#A7D3B6] text-xs font-bold text-[#052E16] hover:border-[#14532D]">
                <span className="block h-14" style={{backgroundColor: toHex(c)}} />
                <span className="block py-2 font-mono">{toHex(c)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}