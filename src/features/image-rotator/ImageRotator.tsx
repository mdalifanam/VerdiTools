import {useEffect, useRef, useState} from 'react';
import {Download, FlipHorizontal2, FlipVertical2, RotateCcw, RotateCw, Upload} from 'lucide-react';

const BTN = 'vt-transition inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]';
const SOLID = `${BTN} bg-[#14532D] text-white hover:bg-[#052E16]`;
const LIGHT = `${BTN} border-2 border-[#14532D] bg-white text-[#052E16] hover:bg-[#DCFCE7]`;

export function ImageRotator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [name, setName] = useState('image');
  const [angle, setAngle] = useState(0);
  const [flipX, setFlipX] = useState(false);
  const [flipY, setFlipY] = useState(false);
  const [format, setFormat] = useState('image/jpeg');
  const [message, setMessage] = useState('');

  const reset = () => {
    setAngle(0);
    setFlipX(false);
    setFlipY(false);
  };

  const open = (file?: File) => {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 30 * 1048576) return setMessage('Use a JPG, PNG or WebP file up to 30 MB.');
    const url = URL.createObjectURL(file);
    const next = new Image();
    next.onload = () => {
      URL.revokeObjectURL(url);
      reset();
      setMessage('');
      setName(file.name.replace(/\.[^.]+$/, ''));
      setFormat(file.type);
      setImage(next);
    };
    next.onerror = () => setMessage('This image could not be opened.');
    next.src = url;
  };

  // The preview canvas is exactly the file that gets downloaded
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || !image) return;
    const radians = (angle * Math.PI) / 180;
    const sin = Math.abs(Math.sin(radians));
    const cos = Math.abs(Math.cos(radians));
    const w = image.naturalWidth;
    const h = image.naturalHeight;
    canvas.width = Math.round(w * cos + h * sin);
    canvas.height = Math.round(w * sin + h * cos);
    if (format === 'image/jpeg') {
      context.fillStyle = '#FFFFFF';
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.translate(canvas.width / 2, canvas.height / 2);
    // Flip is applied to what you see, so it comes before rotation here
    context.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    context.rotate(radians);
    context.drawImage(image, -w / 2, -h / 2);
  }, [image, angle, flipX, flipY, format]);

  // After one mirror the turning direction reverses, so correct for it
  const turn = (degrees: number) => setAngle((a) => (a + (flipX !== flipY ? -degrees : degrees) + 360) % 360);

  const download = () => {
    canvasRef.current?.toBlob((blob) => {
      if (!blob) return setMessage('The image is too large for this browser.');
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${name}-rotated.${blob.type === 'image/jpeg' ? 'jpg' : blob.type.split('/')[1]}`;
      link.click();
      URL.revokeObjectURL(url);
      setMessage(`Downloaded · ${Math.ceil(blob.size / 1024)} KB`);
    }, format, 0.92);
  };

  return (
    <div className="space-y-4">
      <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); open(e.dataTransfer.files[0]); }} className="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-4 border-dashed border-[#14532D] bg-white p-5 text-center focus-within:ring-4 focus-within:ring-[#4ADE80]">
        <Upload size={30} aria-hidden="true" className="text-[#14532D]" />
        <span className="text-lg font-bold text-[#052E16]">{image ? 'Choose another image' : 'Choose an image or drop it here'}</span>
        <span className="text-sm text-[#374151]">JPG, PNG or WebP · nothing is uploaded</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => { open(e.target.files?.[0]); e.target.value = ''; }} />
      </label>
      <p role="status" className="text-sm font-semibold text-[#14532D]">{message}</p>

      <div className={image ? 'space-y-4' : 'hidden'}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <button type="button" onClick={() => turn(-90)} className={LIGHT}><RotateCcw size={18} aria-hidden="true" /> Rotate left</button>
          <button type="button" onClick={() => turn(90)} className={LIGHT}><RotateCw size={18} aria-hidden="true" /> Rotate right</button>
          <button type="button" aria-pressed={flipX} onClick={() => setFlipX(!flipX)} className={flipX ? SOLID : LIGHT}><FlipHorizontal2 size={18} aria-hidden="true" /> Mirror</button>
          <button type="button" aria-pressed={flipY} onClick={() => setFlipY(!flipY)} className={flipY ? SOLID : LIGHT}><FlipVertical2 size={18} aria-hidden="true" /> Flip upside down</button>
        </div>

        <div className="flex justify-center rounded-2xl bg-[#052E16] p-3">
          <canvas ref={canvasRef} aria-label="Preview of the edited image" className="max-h-[480px] max-w-full" />
        </div>

        <div className="grid gap-4 rounded-2xl border-2 border-[#A7D3B6] bg-white p-4 text-sm font-bold text-[#052E16] sm:grid-cols-[1fr_160px]">
          <label>Custom angle: {angle}°
            <input type="range" min={0} max={359} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="h-11 w-full accent-[#14532D]" />
          </label>
          <label>Save as
            <select value={format} onChange={(e) => setFormat(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#A7D3B6] bg-white px-3">
              <option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={download} className={`${SOLID} flex-1`}><Download size={18} aria-hidden="true" /> Download image</button>
          <button type="button" onClick={reset} className={`${BTN} border-2 border-[#991B1B] bg-white text-[#991B1B]`}>Reset</button>
        </div>
      </div>
    </div>
  );
}