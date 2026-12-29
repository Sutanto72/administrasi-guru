import { useCallback, useEffect, useState } from 'react';
import { BellRing, CheckCircle2, Cloud, Download, Megaphone, Smartphone, X } from 'lucide-react';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import {
  buildGuruAnnouncementsPdfBlob,
  fetchGuruAnnouncements,
  formatGuruAnnouncementDate,
  getGuruSourceBadge,
  GURU_ANN_UPDATED_EVENT,
  loadReadGuruAnnouncementIds,
  markGuruAnnouncementsRead,
  saveGuruAnnouncementsPdfToDrive,
  type GuruAnnouncement,
} from '../../lib/guruAnnouncements';
import { isDriveUnauthorizedError } from '../../lib/googleDrive';
import type { AuthUser } from '../../types/app';

interface GuruAnnouncementAlertModalProps {
  user: AuthUser | null;
  onOpenGuruAnnouncements: () => void;
}

export function GuruAnnouncementAlertModal({
  user,
  onOpenGuruAnnouncements,
}: GuruAnnouncementAlertModalProps) {
  const { isConnected: isDriveConnected, connect: connectDrive, markUnauthorized } = useGoogleDrive();
  const { saveToDevice } = useDeviceStorage();
  const [unread, setUnread] = useState<GuruAnnouncement[]>([]);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<'hp' | 'drive' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Tampilkan untuk semua guru/staf atau saat belum login (jangan ganggu akun murid murni)
  const isOnlyStudent = Boolean(
    user && user.roles.includes('murid') && !user.roles.some((r) => r !== 'murid'),
  );

  const checkUnread = useCallback(async () => {
    if (isOnlyStudent) {
      setUnread([]);
      setOpen(false);
      return;
    }
    try {
      const items = await fetchGuruAnnouncements();
      const readIds = loadReadGuruAnnouncementIds();
      const pending = items.filter((item) => !readIds.has(item.id));
      setUnread(pending);
      if (pending.length > 0) {
        setOpen(true);
      }
    } catch {
      // abaikan bila jaringan terputus sementara
    }
  }, [isOnlyStudent]);

  useEffect(() => {
    void checkUnread();
    const handler = () => void checkUnread();
    window.addEventListener(GURU_ANN_UPDATED_EVENT, handler);
    return () => window.removeEventListener(GURU_ANN_UPDATED_EVENT, handler);
  }, [checkUnread]);

  if (!open || unread.length === 0) return null;

  function handleMarkAllRead() {
    markGuruAnnouncementsRead(unread.map((i) => i.id));
    setUnread([]);
    setOpen(false);
  }

  function handleOpenPanel() {
    setOpen(false);
    onOpenGuruAnnouncements();
  }

  async function handleSaveHp() {
    setBusy('hp');
    setFeedback(null);
    try {
      const blob = buildGuruAnnouncementsPdfBlob(unread, 'PENGUMUMAN TERBARU RUANG GURU');
      const saved = await saveToDevice(
        blob,
        `Pengumuman_Ruang_Guru_Terbaru_${new Date().toISOString().slice(0, 10)}.pdf`,
        'Pengumuman Guru',
      );
      setFeedback(`Disimpan ke ${saved.locationLabel}.`);
    } catch {
      setFeedback('Gagal menyimpan PDF ke HP.');
    } finally {
      setBusy(null);
    }
  }

  async function handleSaveDrive() {
    setBusy('drive');
    setFeedback(null);
    try {
      if (!isDriveConnected) {
        const ok = await connectDrive();
        if (!ok) return;
      }
      const blob = buildGuruAnnouncementsPdfBlob(unread, 'PENGUMUMAN TERBARU RUANG GURU');
      const uploaded = await saveGuruAnnouncementsPdfToDrive(
        blob,
        `Pengumuman_Ruang_Guru_Terbaru_${new Date().toISOString().slice(0, 10)}.pdf`,
        `Pengumuman Terbaru Ruang Guru (${unread.length} informasi)`,
      );
      setFeedback(`Tersimpan di Google Drive (${uploaded.folderName}).`);
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setFeedback('Gagal menyimpan ke Google Drive.');
    } finally {
      setBusy(null);
    }
  }

  function handleDownloadPdf() {
    const blob = buildGuruAnnouncementsPdfBlob(unread, 'PENGUMUMAN TERBARU RUANG GURU');
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Pengumuman_Ruang_Guru_Terbaru_${new Date().toISOString().slice(0, 10)}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-[1px]">
      <div className="w-full max-w-xl rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-3 bg-navy-900 px-5 py-4 text-white">
          <div className="flex items-start gap-2.5">
            <BellRing className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
            <div>
              <h3 className="text-base font-bold">Informasi Terbaru Ruang Guru</h3>
              <p className="mt-0.5 text-xs text-slate-200">
                Ada <strong>{unread.length}</strong> pengumuman baru yang belum Anda baca.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Tutup pemberitahuan"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 p-2">
          {unread.slice(0, 10).map((item) => (
            <div key={item.id} className="space-y-1 p-3 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`rounded border px-2 py-0.5 text-[10px] font-bold ${getGuruSourceBadge(item.sourceUnit)}`}>
                  {item.sourceLabel}
                </span>
                {item.priority === 'penting' && (
                  <span className="rounded border border-rose-300 bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
                    Penting
                  </span>
                )}
                {item.isAuto && (
                  <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                    Otomatis
                  </span>
                )}
              </div>
              <p className="font-bold text-navy-900">{item.title}</p>
              <p className="whitespace-pre-wrap leading-relaxed text-slate-700">{item.body}</p>
              <p className="text-[11px] text-slate-500">
                {item.createdByName} · {formatGuruAnnouncementDate(item.createdAt)}
              </p>
            </div>
          ))}
        </div>

        {feedback && (
          <div className="border-t border-emerald-100 bg-emerald-50 px-5 py-2 text-[11px] font-semibold text-emerald-800">
            {feedback}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>PDF</span>
            </button>
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => void handleSaveHp()}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-50 cursor-pointer"
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Simpan HP</span>
            </button>
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => void handleSaveDrive()}
              className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-sky-900 hover:bg-sky-50 cursor-pointer"
            >
              <Cloud className="h-3.5 w-3.5" />
              <span>Google Drive</span>
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleOpenPanel}
              className="inline-flex items-center gap-1 rounded-md border border-navy-900 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
            >
              <Megaphone className="h-3.5 w-3.5" />
              <span>Buka Pengumuman</span>
            </button>
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="inline-flex items-center gap-1 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-navy-800 cursor-pointer"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Tandai Sudah Dibaca</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
