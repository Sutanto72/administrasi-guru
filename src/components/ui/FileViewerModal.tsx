import { useEffect, useRef, useState } from 'react';
import { saveAs } from 'file-saver';
import { Download, ExternalLink, Loader2, X } from 'lucide-react';

export type ViewerFile = {
  name: string;
  load?: () => Promise<Blob>;
  externalUrl?: string;
};

type Kind = 'pdf' | 'image' | 'video' | 'audio' | 'text' | 'other';

function detectKind(name: string, type: string): Kind {
  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  if (type === 'application/pdf' || ext === 'pdf') return 'pdf';
  if (type.startsWith('image/')) return 'image';
  if (type.startsWith('video/')) return 'video';
  if (type.startsWith('audio/')) return 'audio';
  if (type.startsWith('text/') || ['txt', 'srt', 'csv', 'json', 'md'].includes(ext)) return 'text';
  return 'other';
}

// Digambar ke canvas karena browser HP tidak menampilkan PDF di dalam halaman.
function PdfPages({ blob }: { blob: Blob }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState('Menampilkan PDF...');

  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | undefined;
    void (async () => {
      try {
        const pdfjs = await import('pdfjs-dist');
        const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
        const task = pdfjs.getDocument({ data: await blob.arrayBuffer() });
        destroy = () => void task.destroy();
        const doc = await task.promise;
        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n);
          const container = containerRef.current;
          if (cancelled || !container) return;
          const viewport = page.getViewport({ scale: 1.6 });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.className = 'w-full rounded border border-slate-200 bg-white';
          container.appendChild(canvas);
          await page.render({ canvas, viewport }).promise;
          setStatus('');
        }
      } catch {
        if (!cancelled) setStatus('PDF tidak dapat ditampilkan. Unduh untuk membukanya.');
      }
    })();
    return () => {
      cancelled = true;
      destroy?.();
      containerRef.current?.replaceChildren();
    };
  }, [blob]);

  return (
    <div className="space-y-3">
      {status && <p className="text-xs text-slate-600">{status}</p>}
      <div ref={containerRef} className="space-y-3" />
    </div>
  );
}

export function FileViewerModal({ file, onClose }: { file: ViewerFile; onClose: () => void }) {
  const [blob, setBlob] = useState<Blob | null>(null);
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const kind = blob ? detectKind(file.name, blob.type) : 'other';

  useEffect(() => {
    let cancelled = false;
    let objectUrl = '';
    setBlob(null);
    setText('');
    setError('');
    void file.load?.().then(
      async (loaded) => {
        const content = detectKind(file.name, loaded.type) === 'text' ? await loaded.text() : '';
        if (cancelled) return;
        objectUrl = URL.createObjectURL(loaded);
        setUrl(objectUrl);
        setText(content);
        setBlob(loaded);
      },
      (err) => !cancelled && setError(err instanceof Error ? err.message : 'File tidak dapat dibuka.'),
    );
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
    // file dibuat sekali per pembukaan
  }, [file]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3" role="dialog" aria-modal="true">
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3">
          <h3 className="min-w-0 flex-1 truncate text-sm font-bold text-navy-900">{file.name}</h3>
          {blob && (
            <button type="button" onClick={() => saveAs(blob, file.name)} className="p-1.5 text-navy-900 cursor-pointer" aria-label="Unduh">
              <Download className="h-4 w-4" />
            </button>
          )}
          {file.externalUrl && (
            <a href={file.externalUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 text-sky-700" aria-label="Buka di Google Drive">
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          <button type="button" onClick={onClose} className="p-1.5 text-slate-600 cursor-pointer" aria-label="Tutup">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="min-h-[200px] flex-1 overflow-auto bg-slate-50 p-4">
          {error ? (
            <p className="text-sm text-red-700">{error}</p>
          ) : !file.load ? (
            <p className="text-sm text-slate-700">Dokumen ini hanya bisa dibuka di Google Drive (ikon di kanan atas).</p>
          ) : !blob ? (
            <p className="flex items-center gap-2 text-sm text-slate-600">
              <Loader2 className="h-4 w-4 animate-spin" /> Membuka file...
            </p>
          ) : kind === 'pdf' ? (
            <PdfPages blob={blob} />
          ) : kind === 'image' ? (
            <img src={url} alt={file.name} className="mx-auto max-w-full" />
          ) : kind === 'video' ? (
            <video src={url} controls className="mx-auto max-w-full" />
          ) : kind === 'audio' ? (
            <audio src={url} controls className="w-full" />
          ) : kind === 'text' ? (
            <pre className="whitespace-pre-wrap text-xs text-slate-800">{text}</pre>
          ) : (
            <p className="text-sm text-slate-700">
              Jenis file ini (misalnya Word atau Excel) tidak bisa ditampilkan di dalam aplikasi. Tekan ikon unduh, lalu buka dengan aplikasi di HP.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
