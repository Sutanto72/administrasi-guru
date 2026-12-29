import { useEffect, useRef, useState } from 'react';
import { Check, Eraser, PenTool, Trash2, Upload } from 'lucide-react';

interface SignatureCaptureBoxProps {
  label: string;
  helperText?: string;
  value?: string;
  onChange: (dataUrl: string | undefined) => void;
  compact?: boolean;
  allowUpload?: boolean;
  appliedNote?: string;
}

export function SignatureCaptureBox({
  label,
  helperText,
  value,
  onChange,
  compact = false,
  allowUpload = false,
  appliedNote = 'Akan muncul rapi pada Berita Acara & Daftar Absensi PDF/Word.',
}: SignatureCaptureBoxProps) {
  const [hasStroke, setHasStroke] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  useEffect(() => {
    if (value || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    setHasStroke(false);
  }, [value]);

  function getPoint(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = e.currentTarget.width / rect.width;
    const scaleY = e.currentTarget.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const ctx = e.currentTarget.getContext('2d');
    if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    drawingRef.current = true;
    setHasStroke(true);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;
    const ctx = e.currentTarget.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function handlePointerUp() {
    drawingRef.current = false;
  }

  function handleClearCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setHasStroke(false);
  }

  function handleApplyDrawing() {
    const canvas = canvasRef.current;
    if (!canvas || !hasStroke) return;
    onChange(canvas.toDataURL('image/png'));
  }

  function handleUploadImage(file: File | null) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 480;
        const maxH = 180;
        const ratio = Math.min(1, maxW / img.width, maxH / img.height);
        const w = Math.max(1, Math.round(img.width * ratio));
        const h = Math.max(1, Math.round(img.height * ratio));
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        onChange(c.toDataURL('image/png'));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className={`rounded-lg border border-slate-200 bg-slate-50/70 ${compact ? 'p-3' : 'p-4'} space-y-2.5`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-navy-900">{label}</p>
          {helperText && <p className="text-[11px] text-slate-600">{helperText}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {allowUpload && (
            <label className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer">
              <Upload className="h-3 w-3" />
              <span>Unggah TTD</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  handleUploadImage(e.target.files?.[0] || null);
                  e.target.value = '';
                }}
              />
            </label>
          )}
          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900">
            <PenTool className="h-3 w-3" />
            <span>Gores Layar</span>
          </span>
        </div>
      </div>

      {value ? (
        <div className="flex flex-wrap items-center gap-3 rounded-md border border-emerald-200 bg-white p-2.5">
          <img
            src={value}
            alt="Pratinjau tanda tangan"
            className="h-16 max-w-[200px] rounded border border-slate-200 bg-white object-contain p-1"
          />
          <div className="flex-1 min-w-[140px]">
            <p className="text-xs font-semibold text-emerald-800">Tanda tangan siap ditempel otomatis</p>
            <p className="text-[11px] text-slate-500">{appliedNote}</p>
          </div>
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Hapus</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <canvas
            ref={canvasRef}
            width={480}
            height={170}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-32 touch-none rounded-md border border-slate-300 bg-white cursor-crosshair"
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleClearCanvas}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Eraser className="h-3.5 w-3.5" />
              <span>Bersihkan</span>
            </button>
            <button
              type="button"
              onClick={handleApplyDrawing}
              disabled={!hasStroke}
              className="inline-flex items-center gap-1 rounded-md bg-navy-900 px-3 py-1 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Gunakan Tanda Tangan</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
