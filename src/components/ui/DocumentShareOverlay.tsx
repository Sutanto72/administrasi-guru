import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Cloud,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Link2,
  Loader2,
  Mail,
  MessageCircle,
  Share2,
  X,
} from 'lucide-react';
import { saveAs } from 'file-saver';
import { useDocumentShare } from '../../contexts/DocumentShareContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { SCHOOL_IDENTITY } from '../../lib/constants';
import {
  buildMailtoShareUrl,
  buildWhatsAppShareUrl,
  type ExportedDocumentRecord,
} from '../../lib/exportShareBridge';
import {
  enableAnyoneReadPermission,
  isDriveUnauthorizedError,
  uploadBlobToUserDrive,
} from '../../lib/googleDrive';
import { GoogleDriveButton } from './GoogleDriveButton';
import { NoticeBanner } from './NoticeBanner';

function formatBytes(bytes: number): string {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileFormatBadge(fileName: string): string {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.pdf')) return 'PDF';
  if (lower.endsWith('.docx') || lower.endsWith('.doc')) return 'WORD';
  if (lower.endsWith('.xlsx') || lower.endsWith('.xls') || lower.endsWith('.csv')) return 'EXCEL';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg') || lower.endsWith('.png')) return 'FOTO';
  return 'FILE';
}

export function DocumentShareOverlay() {
  const {
    activeDoc,
    recentDocs,
    isModalOpen,
    isToastVisible,
    openShareModal,
    closeShareModal,
    dismissToast,
  } = useDocumentShare();
  const { isConnected: isDriveConnected, userEmail: driveEmail, markUnauthorized } = useGoogleDrive();

  const [emailTo, setEmailTo] = useState('');
  const [waPhone, setWaPhone] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [makePublicLink, setMakePublicLink] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [driveCache, setDriveCache] = useState<
    Record<string, { fileId: string; url: string; isPublic: boolean }>
  >({});
  const [driveError, setDriveError] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const currentDriveInfo = activeDoc ? driveCache[activeDoc.id] : undefined;

  useEffect(() => {
    if (!activeDoc) return;
    setDriveError('');
    const lines = [
      `Yth. Bapak/Ibu,`,
      ``,
      `Berikut dokumen resmi dari ${SCHOOL_IDENTITY.schoolName}:`,
      `Judul: ${activeDoc.title}`,
      activeDoc.subtitle ? `Keterangan: ${activeDoc.subtitle}` : '',
      activeDoc.summaryText ? `Ringkasan: ${activeDoc.summaryText}` : '',
      `Nama File: ${activeDoc.fileName}`,
    ].filter(Boolean);
    setCustomNote(lines.join('\n'));
  }, [activeDoc]);

  const fullShareMessage = useMemo(() => {
    if (!activeDoc) return '';
    const parts = [customNote.trim()];
    if (currentDriveInfo?.url) {
      parts.push(`\nTautan Google Drive:\n${currentDriveInfo.url}`);
    } else {
      parts.push(`\n(File "${activeDoc.fileName}" sudah diunduh di perangkat Anda dan dapat dilampirkan langsung.)`);
    }
    return parts.join('\n');
  }, [activeDoc, customNote, currentDriveInfo]);

  const mailtoUrl = useMemo(() => {
    if (!activeDoc) return '#';
    return buildMailtoShareUrl(emailTo, `${activeDoc.title} — ${SCHOOL_IDENTITY.schoolName}`, fullShareMessage);
  }, [activeDoc, emailTo, fullShareMessage]);

  const waUrl = useMemo(() => {
    return buildWhatsAppShareUrl(waPhone, fullShareMessage);
  }, [waPhone, fullShareMessage]);

  async function handleCopy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  async function handleUploadToDrive(doc: ExportedDocumentRecord) {
    setUploading(true);
    setDriveError('');
    try {
      const lower = doc.title.toLowerCase();
      const category = lower.includes('notulen')
        ? 'notulen'
        : lower.includes('perjanjian')
          ? 'perjanjian'
          : 'dokumen';
      const uploaded = await uploadBlobToUserDrive({
        blob: doc.blob,
        fileName: doc.fileName,
        mimeType: doc.mimeType,
        category,
        description: `${doc.title}${doc.subtitle ? ` — ${doc.subtitle}` : ''} (${SCHOOL_IDENTITY.schoolName})`,
        makeAnyoneReadable: makePublicLink,
      });
      const url = uploaded.webViewLink || `https://drive.google.com/file/d/${uploaded.id}/view`;
      setDriveCache((prev) => ({
        ...prev,
        [doc.id]: { fileId: uploaded.id, url, isPublic: makePublicLink },
      }));
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setDriveError(err instanceof Error ? err.message : 'Gagal mengunggah dokumen ke Google Drive.');
    } finally {
      setUploading(false);
    }
  }

  async function handleEnablePublicOnExisting(doc: ExportedDocumentRecord) {
    const info = driveCache[doc.id];
    if (!info) return;
    setUploading(true);
    setDriveError('');
    try {
      await enableAnyoneReadPermission(info.fileId);
      setDriveCache((prev) => ({
        ...prev,
        [doc.id]: { ...info, isPublic: true },
      }));
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setDriveError(err instanceof Error ? err.message : 'Gagal memperbarui izin tautan Google Drive.');
    } finally {
      setUploading(false);
    }
  }

  if (!activeDoc) return null;

  return (
    <>
      {/* Floating Quick Share Toast after any download */}
      {isToastVisible && !isModalOpen && (
        <div className="no-print fixed bottom-4 right-4 z-40 w-[calc(100%-2rem)] max-w-sm rounded-lg border border-navy-900/20 bg-white p-3.5 shadow-xl">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">
                Dokumen Berhasil Diunduh
              </p>
              <p className="mt-0.5 truncate text-xs font-bold text-navy-900">{activeDoc.title}</p>
              <p className="truncate text-[11px] text-slate-500">
                {getFileFormatBadge(activeDoc.fileName)} · {formatBytes(activeDoc.blob.size)} · Siap dikirim
              </p>
            </div>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Tutup notifikasi bagikan"
              className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => openShareModal(activeDoc)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer whitespace-nowrap"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Kirim Email / WA / Drive</span>
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WA</span>
            </a>
            <a
              href={mailtoUrl}
              className="inline-flex items-center justify-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      )}

      {/* Full Document Share Modal */}
      {isModalOpen && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3.5">
              <div className="flex items-center gap-2 min-w-0">
                <Share2 className="h-4.5 w-4.5 text-navy-900 shrink-0" />
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-navy-900">
                    Bagikan &amp; Kirim Dokumen
                  </h3>
                  <p className="truncate text-[11px] text-slate-500">
                    Email · WhatsApp · Link Google Drive Pengguna
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeShareModal}
                aria-label="Tutup modal bagikan"
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {/* Info Dokumen Aktif */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-navy-900 text-[10px] font-bold text-white">
                    {getFileFormatBadge(activeDoc.fileName)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-navy-900">{activeDoc.title}</p>
                    <p className="truncate text-[11px] text-slate-600">
                      {activeDoc.fileName} · {formatBytes(activeDoc.blob.size)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => saveAs(activeDoc.blob, activeDoc.fileName)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh Ulang</span>
                </button>
              </div>

              {/* 1. Google Drive Pengguna */}
              <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Cloud className="h-4 w-4 text-sky-700" />
                    <h4 className="text-xs font-bold text-navy-900">
                      1. Simpan &amp; Buat Link Google Drive Pengguna
                    </h4>
                  </div>
                  {isDriveConnected && driveEmail && (
                    <span className="text-[11px] text-slate-600">Terhubung: {driveEmail}</span>
                  )}
                </div>

                {!isDriveConnected ? (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-600">
                      Hubungkan Google Drive pribadi Anda agar dokumen bisa disimpan dan dikirim sebagai tautan siap buka.
                    </p>
                    <GoogleDriveButton label="Hubungkan Google Drive" compact />
                  </div>
                ) : currentDriveInfo ? (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 rounded-md border border-emerald-200 bg-white px-3 py-2">
                      <Link2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                      <a
                        href={currentDriveInfo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-0 flex-1 truncate text-xs font-semibold text-sky-700 underline"
                      >
                        {currentDriveInfo.url}
                      </a>
                      <button
                        type="button"
                        onClick={() => void handleCopy(currentDriveInfo.url, 'drive-link')}
                        className="inline-flex items-center gap-1 rounded border border-slate-300 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-navy-900 cursor-pointer"
                      >
                        {copiedKey === 'drive-link' ? (
                          <Check className="h-3 w-3 text-emerald-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        <span>{copiedKey === 'drive-link' ? 'Disalin' : 'Salin Link'}</span>
                      </button>
                      <a
                        href={currentDriveInfo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-sky-300 bg-sky-50 px-2 py-1 text-[11px] font-semibold text-sky-900"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>Buka</span>
                      </a>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="text-slate-600">
                        {currentDriveInfo.isPublic
                          ? 'Akses: Siapa saja yang memiliki tautan dapat melihat.'
                          : 'Akses: Privat (hanya akun Google Anda).'}
                      </span>
                      {!currentDriveInfo.isPublic && (
                        <button
                          type="button"
                          disabled={uploading}
                          onClick={() => void handleEnablePublicOnExisting(activeDoc)}
                          className="font-semibold text-sky-800 underline hover:text-navy-900 cursor-pointer disabled:opacity-50"
                        >
                          Aktifkan akses lihat untuk penerima tautan
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <label className="flex items-start gap-2 text-[11px] text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={makePublicLink}
                        onChange={(e) => setMakePublicLink(e.target.checked)}
                        className="mt-0.5 rounded border-slate-300"
                      />
                      <span>
                        Izinkan siapa saja yang memiliki tautan untuk melihat file ini (centang hanya jika dokumen tidak memuat data pribadi sensitif).
                      </span>
                    </label>
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => void handleUploadToDrive(activeDoc)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer"
                    >
                      {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Cloud className="h-3.5 w-3.5" />}
                      <span>{uploading ? 'Mengunggah ke Google Drive...' : 'Simpan ke Google Drive & Buat Link'}</span>
                    </button>
                  </div>
                )}

                {driveError && <NoticeBanner variant="error" message={driveError} />}
              </div>

              {/* 2. Isi Pesan Pengantar */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  2. Pesan Pengantar (otomatis memuat tautan Drive jika sudah disimpan)
                </label>
                <textarea
                  rows={4}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-navy-800 focus:outline-none"
                />
              </div>

              {/* 3. Kirim via Email & WhatsApp */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
                    <Mail className="h-4 w-4 text-sky-700" />
                    <span>Kirim via Email</span>
                  </div>
                  <input
                    type="email"
                    value={emailTo}
                    onChange={(e) => setEmailTo(e.target.value)}
                    placeholder="Contoh: guru@sekolah.sch.id (opsional)"
                    className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                  <a
                    href={mailtoUrl}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-sky-700 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-800"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Buka Aplikasi Email</span>
                  </a>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
                    <MessageCircle className="h-4 w-4 text-emerald-700" />
                    <span>Kirim via WhatsApp</span>
                  </div>
                  <input
                    type="tel"
                    value={waPhone}
                    onChange={(e) => setWaPhone(e.target.value)}
                    placeholder="Contoh: 081234567890 (kosongkan utk grup)"
                    className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Kirim ke WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <p className="text-[11px] text-slate-500">
                  Tip: Simpan ke Google Drive terlebih dahulu agar penerima dapat langsung membuka dokumen dari tautan di Email atau WhatsApp tanpa melampirkan manual.
                </p>
                <button
                  type="button"
                  onClick={() => void handleCopy(fullShareMessage, 'full-msg')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                >
                  {copiedKey === 'full-msg' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedKey === 'full-msg' ? 'Pesan Disalin' : 'Salin Pesan Lengkap'}</span>
                </button>
              </div>

              {/* Riwayat Ekspor Sesi */}
              {recentDocs.length > 1 && (
                <div className="border-t border-slate-200 pt-3 space-y-2">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
                    <FileText className="h-3.5 w-3.5" />
                    <span>Dokumen Terakhir Diunduh (Sesi Ini)</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {recentDocs.slice(0, 6).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => openShareModal(item)}
                        className={`rounded-md border px-2.5 py-1 text-[11px] font-medium cursor-pointer truncate max-w-[230px] ${
                          item.id === activeDoc.id
                            ? 'border-navy-900 bg-navy-900 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {getFileFormatBadge(item.fileName)} · {item.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
