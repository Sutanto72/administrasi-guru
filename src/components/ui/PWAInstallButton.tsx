import React, { useState } from 'react';
import { CheckCircle2, Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

type PWAInstallButtonProps = {
  compact?: boolean;
  showInstalledBadge?: boolean;
};

export function PWAInstallButton({
  compact = false,
  showInstalledBadge = false,
}: PWAInstallButtonProps) {
  const { canInstallNatively, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    if (!showInstalledBadge) return null;
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        <span>Terpasang di Perangkat</span>
      </span>
    );
  }

  const handleClick = async () => {
    if (canInstallNatively) {
      await promptInstall();
      return;
    }
    setShowGuide(true);
  };

  if (compact && !canInstallNatively && !isIOS) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          compact
            ? 'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-900 transition hover:bg-amber-100'
            : 'inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#143058]'
        }
      >
        <Download className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        <span>{compact ? 'Pasang' : 'Pasang Aplikasi'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1F3A] text-white">
                  <Smartphone className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="pwa-guide-title"
                    className="text-base font-bold text-[#0B1F3A]"
                  >
                    Pasang di Layar Utama
                  </h3>
                  <p className="text-xs text-slate-500">
                    SMAN 2 Buay Bahuga (Aplikasi Web)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                aria-label="Tutup panduan"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-[#0B1F3A]">
                    1
                  </span>
                  <span>
                    Buka aplikasi ini menggunakan browser <strong>Safari</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-[#0B1F3A]">
                    2
                  </span>
                  <span className="inline-flex flex-wrap items-center gap-1">
                    Ketuk ikon <strong>Bagikan</strong>
                    <Share className="inline h-4 w-4 text-sky-600" /> di bagian bawah layar.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-[#0B1F3A]">
                    3
                  </span>
                  <span>
                    Pilih <strong>Tambah ke Layar Utama</strong>, lalu ketuk{' '}
                    <strong>Tambah</strong>.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-[#0B1F3A]">
                    1
                  </span>
                  <span>
                    Buka melalui <strong>Chrome</strong> (Android/Desktop) atau{' '}
                    <strong>Edge</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-[#0B1F3A]">
                    2
                  </span>
                  <span>
                    Ketuk menu <strong>⋮</strong> (titik tiga) di pojok kanan atas browser.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-[#0B1F3A]">
                    3
                  </span>
                  <span>
                    Pilih <strong>Tambahkan ke layar utama</strong> atau{' '}
                    <strong>Instal aplikasi</strong>.
                  </span>
                </li>
              </ol>
            )}

            <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
              Setelah terpasang, aplikasi dapat dibuka langsung dari layar HP seperti aplikasi biasa, dan semua video serta draf AI tersimpan di <strong>Arsip HP</strong>.
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#143058]"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
