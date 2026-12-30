import { Cloud, Loader2, X } from 'lucide-react';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import type { AuthUser } from '../../types/app';

interface GoogleDriveFirstLoginModalProps {
  user: AuthUser | null;
}

/**
 * Penawaran opsional satu kali setelah pengguna login pertama kali.
 * - Jika pilih "Boleh, Hubungkan", cukup 1x dan aplikasi akan mengingat akun Drive.
 * - Jika pilih "Nanti Saja", pilihan disimpan sehingga tidak ditawarkan lagi saat login.
 */
export function GoogleDriveFirstLoginModal({ user }: GoogleDriveFirstLoginModalProps) {
  const {
    isChecking,
    isConnected,
    isConnecting,
    rememberedEmail,
    promptPref,
    connect,
    chooseConnectLater,
  } = useGoogleDrive();

  const shouldShow =
    Boolean(user) &&
    !isChecking &&
    !isConnected &&
    !rememberedEmail &&
    promptPref === 'unset';

  if (!shouldShow) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gdrive-first-offer-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700 border border-sky-200">
              <Cloud className="h-5 w-5" />
            </div>
            <div>
              <h3 id="gdrive-first-offer-title" className="text-base font-bold text-slate-900">
                Hubungkan Google Drive?
              </h3>
              <p className="text-xs text-slate-500">Opsional · Cukup 1 kali saja</p>
            </div>
          </div>
          <button
            type="button"
            onClick={chooseConnectLater}
            aria-label="Tutup tawaran Google Drive"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 px-5 py-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
          <p>
            Halo <strong className="text-slate-900">{user?.fullName}</strong>, Anda dapat
            menghubungkan Google Drive pribadi agar dokumen lebih mudah disimpan ke cloud.
          </p>
          <p>
            Jika memilih <strong className="text-slate-900">Nanti Saja</strong>, Anda tetap bebas
            menggunakan seluruh fitur aplikasi dan menyimpan dokumen langsung ke HP.
          </p>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 px-5 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={isConnecting}
            onClick={chooseConnectLater}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            Nanti Saja
          </button>
          <button
            type="button"
            disabled={isConnecting}
            onClick={async () => {
              const ok = await connect();
              if (!ok) {
                chooseConnectLater();
              }
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            {isConnecting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            <span>{isConnecting ? 'Menghubungkan...' : 'Boleh, Hubungkan'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
