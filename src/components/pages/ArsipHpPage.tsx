import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Cloud,
  Copy,
  Download,
  ExternalLink,
  FileJson,
  FileText,
  Film,
  FolderOpen,
  HardDrive,
  Link2,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  Smartphone,
  Subtitles,
  Trash2,
} from 'lucide-react';
import { useAppSession } from '../../contexts/AppSessionContext';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import {
  deleteUserDriveFile,
  isDriveUnauthorizedError,
  listUserDriveFiles,
  type DriveFileItem,
} from '../../lib/googleDrive';
import {
  clearAllLocalArchive,
  deleteLocalDraft,
  deleteLocalVideo,
  estimateDraftBytes,
  formatBytes,
  listLocalDrafts,
  listLocalVideos,
  type LocalDraftRecord,
  type LocalVideoRecord,
} from '../../lib/localArchive';
import { canUserWriteMediaLinks, createCloudMediaLink } from '../../lib/mediaLinks';
import { GoogleDriveButton } from '../ui/GoogleDriveButton';
import { MediaLinkEmbedSection } from '../ui/MediaLinkEmbedSection';
import { PWAInstallButton } from '../ui/PWAInstallButton';
import { NoticeBanner } from '../ui/NoticeBanner';

const TASK_LABELS: Record<string, string> = {
  perangkat_ajar: 'Perangkat Ajar',
  bank_soal: 'Bank Soal',
  pembinaan_siswa: 'Pembinaan Siswa',
  dokumen_waka: 'Dokumen Waka',
  video_storyboard: 'Storyboard Video',
  banner_osis: 'Spanduk OSIS',
  wirausaha: 'Wirausaha',
  penulisan_riset: 'Penulisan & Riset',
  ruang_gtk: 'Ruang GTK',
  tutor_umum: 'Tutor Belajar',
  umum: 'Umum',
};

function formatDateTimeShort(iso?: string): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function safeFileSlug(title: string, fallback: string): string {
  const cleaned = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 50);
  return cleaned || fallback;
}

function LocalVideoCard({
  video,
  onDelete,
}: {
  video: LocalVideoRecord;
  onDelete: (id: string) => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(video.blob);
    urlRef.current = url;
    setObjectUrl(url);
    return () => {
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current);
        urlRef.current = null;
      }
    };
  }, [video.blob]);

  function handleDownloadVideo() {
    if (!objectUrl) return;
    const a = document.createElement('a');
    a.href = objectUrl;
    a.download = `${safeFileSlug(video.title, 'video_ai_sman2')}.${video.ext}`;
    a.click();
  }

  function handleDownloadSrt() {
    if (!video.srtContent) return;
    const blob = new Blob([video.srtContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safeFileSlug(video.title, 'subtitle_video_ai')}.srt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 space-y-0.5">
          <h3 className="text-sm font-bold text-navy-900">{video.title}</h3>
          {video.subtitle && <p className="text-xs text-slate-600">{video.subtitle}</p>}
          <p className="text-[11px] text-slate-500">
            {formatDateTimeShort(video.createdAt)} · {video.aspectRatio} · {video.durationSec} detik ·{' '}
            {formatBytes(video.sizeBytes)} · {video.ext.toUpperCase()}
          </p>
        </div>
      </div>

      {objectUrl && (
        <div
          className={`overflow-hidden rounded-lg border border-slate-200 bg-black ${
            video.aspectRatio === '9:16' ? 'mx-auto max-w-[280px]' : 'w-full'
          }`}
        >
          <video src={objectUrl} controls playsInline preload="metadata" className="block h-auto w-full" />
        </div>
      )}

      {video.prompt && (
        <p className="rounded-md bg-slate-50 px-3 py-2 text-xs text-slate-600">
          <strong className="text-slate-700">Prompt:</strong> {video.prompt}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadVideo}
            disabled={!objectUrl}
            className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Unduh (.{video.ext})</span>
          </button>
          {video.srtContent && (
            <button
              type="button"
              onClick={handleDownloadSrt}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Subtitles className="h-3.5 w-3.5" />
              <span>Subtitle (.srt)</span>
            </button>
          )}
        </div>

        {confirmDelete ? (
          <div className="inline-flex items-center gap-1.5">
            <span className="text-[11px] font-medium text-red-700">Hapus video?</span>
            <button
              type="button"
              onClick={() => onDelete(video.id)}
              className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
            >
              Ya
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Batal
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Hapus</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function ArsipHpPage() {
  const { user, openLogin } = useAppSession();
  const {
    isConnected: isDriveConnected,
    userEmail,
    userName,
    rememberedEmail,
    autoSaveEnabled,
    setAutoSaveEnabled,
    authNotice,
    clearNotice,
    switchAccount,
    disconnect,
    markUnauthorized,
  } = useGoogleDrive();
  const {
    mode: deviceMode,
    folderName: deviceFolderName,
    pendingFolderPermission,
    isFolderPickerSupported,
    isConnecting: deviceConnecting,
    isReady: isDeviceReady,
    error: deviceError,
    connectFolder,
    activateSavedFolder,
    useDownloadMode,
    disconnectDevice,
    clearError: clearDeviceError,
  } = useDeviceStorage();

  const [tab, setTab] = useState<'drive' | 'videos' | 'drafts' | 'links'>('drive');
  const [videos, setVideos] = useState<LocalVideoRecord[]>([]);
  const [drafts, setDrafts] = useState<LocalDraftRecord[]>([]);
  const [loadingLocal, setLoadingLocal] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedDraftId, setExpandedDraftId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteDraftId, setConfirmDeleteDraftId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  // Google Drive files state (real API data only)
  const [driveFiles, setDriveFiles] = useState<DriveFileItem[]>([]);
  const [loadingDrive, setLoadingDrive] = useState(false);
  const [driveError, setDriveError] = useState('');
  const [driveFileToDelete, setDriveFileToDelete] = useState<DriveFileItem | null>(null);
  const [deletingDriveFile, setDeletingDriveFile] = useState(false);

  const loadArchive = useCallback(async () => {
    setLoadingLocal(true);
    const [v, d] = await Promise.all([listLocalVideos(), listLocalDrafts()]);
    setVideos(v);
    setDrafts(d);
    setLoadingLocal(false);
  }, []);

  const loadDriveFiles = useCallback(async () => {
    if (!isDriveConnected) {
      setDriveFiles([]);
      setDriveError('');
      return;
    }
    setLoadingDrive(true);
    setDriveError('');
    try {
      const files = await listUserDriveFiles();
      setDriveFiles(files);
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setDriveError(err instanceof Error ? err.message : 'Gagal memuat daftar file Google Drive.');
    } finally {
      setLoadingDrive(false);
    }
  }, [isDriveConnected, markUnauthorized]);

  useEffect(() => {
    void loadArchive();
  }, [loadArchive]);

  useEffect(() => {
    void loadDriveFiles();
  }, [loadDriveFiles]);

  const totalBytes = useMemo(() => {
    const videoSum = videos.reduce((acc, v) => acc + (v.sizeBytes || v.blob.size || 0), 0);
    const draftSum = drafts.reduce((acc, d) => acc + estimateDraftBytes(d), 0);
    return videoSum + draftSum;
  }, [videos, drafts]);

  const filteredDrafts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return drafts;
    return drafts.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.prompt.toLowerCase().includes(q) ||
        d.content.toLowerCase().includes(q) ||
        (TASK_LABELS[d.taskType] || d.taskType).toLowerCase().includes(q),
    );
  }, [drafts, searchQuery]);

  async function handleConfirmDeleteDriveFile() {
    if (!driveFileToDelete) return;
    setDeletingDriveFile(true);
    setDriveError('');
    try {
      await deleteUserDriveFile(driveFileToDelete.id);
      setDriveFiles((prev) => prev.filter((f) => f.id !== driveFileToDelete.id));
      setStatusMessage(`File "${driveFileToDelete.name}" berhasil dihapus dari Google Drive Anda.`);
      setDriveFileToDelete(null);
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setDriveError(err instanceof Error ? err.message : 'Gagal menghapus file dari Google Drive.');
    } finally {
      setDeletingDriveFile(false);
    }
  }

  async function handlePinDriveFileToMaterials(file: DriveFileItem) {
    if (!canUserWriteMediaLinks(user)) {
      setDriveError('Masuk dengan akun guru mata pelajaran terlebih dahulu untuk menyematkan link ke perangkat murid.');
      if (!user) openLogin();
      return;
    }
    const url = file.webViewLink || `https://drive.google.com/file/d/${file.id}/view`;
    try {
      await createCloudMediaLink({
        section: file.mimeType.startsWith('video/') ? 'video-pembelajaran' : 'modul-ajar',
        title: file.name.replace(/\.[^.]+$/, ''),
        notes: 'Disematkan dari Google Drive pribadi.',
        url,
      });
      setStatusMessage(`"${file.name}" berhasil disimpan ke Supabase dan langsung tampil di perangkat murid.`);
    } catch (err) {
      setDriveError(err instanceof Error ? err.message : 'Gagal menyematkan tautan file ke database sekolah.');
    }
  }

  async function handleDeleteVideo(id: string) {
    const ok = await deleteLocalVideo(id);
    if (ok) {
      setVideos((prev) => prev.filter((v) => v.id !== id));
      setStatusMessage('Video berhasil dihapus dari Arsip HP.');
    }
  }

  async function handleDeleteDraft(id: string) {
    const ok = await deleteLocalDraft(id);
    if (ok) {
      setDrafts((prev) => prev.filter((d) => d.id !== id));
      setConfirmDeleteDraftId(null);
      if (expandedDraftId === id) setExpandedDraftId(null);
      setStatusMessage('Draf berhasil dihapus dari Arsip HP.');
    }
  }

  async function handleClearAll() {
    const ok = await clearAllLocalArchive();
    if (ok) {
      setVideos([]);
      setDrafts([]);
      setConfirmClearAll(false);
      setStatusMessage('Seluruh isi Arsip HP lokal di perangkat ini telah dikosongkan.');
    }
  }

  async function handleCopyDraft(draft: LocalDraftRecord) {
    try {
      await navigator.clipboard.writeText(draft.content);
      setCopiedId(draft.id);
      setTimeout(() => setCopiedId((curr) => (curr === draft.id ? null : curr)), 1800);
    } catch {
      setStatusMessage('Tidak dapat menyalin teks ke papan klip.');
    }
  }

  function handleDownloadDraftTxt(draft: LocalDraftRecord) {
    const body = `${draft.title}\nTanggal: ${formatDateTimeShort(draft.createdAt)}\nKategori: ${TASK_LABELS[draft.taskType] || draft.taskType}\nPrompt: ${draft.prompt}\n\n${draft.content}`;
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safeFileSlug(draft.title, 'draf_ai_sman2')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleExportDraftsJson() {
    const payload = {
      app: 'Administrasi Guru SMAN 2 Buay Bahuga',
      exportedAt: new Date().toISOString(),
      totalDrafts: drafts.length,
      drafts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cadangan_draf_ai_sman2_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Header & Ringkasan */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-navy-900">
            <HardDrive className="h-6 w-6 text-gold-500" />
            <h2 className="text-2xl font-bold">Penyimpanan HP &amp; Google Drive</h2>
          </div>
          <p className="text-sm text-slate-600">
            Dokumen, notulen, surat perjanjian, draf, dan video langsung disimpan ke <strong>Google Drive pribadi</strong> dan <strong>penyimpanan HP/perangkat</strong> Anda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <PWAInstallButton showInstalledBadge />
        </div>
      </div>

      {/* Kartu Status Google Drive Pribadi */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700 border border-sky-200">
              <Cloud className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-navy-900">
                Google Drive Pribadi {isDriveConnected ? '(Terhubung)' : '(Belum Terhubung)'}
              </h3>
              {isDriveConnected ? (
                <p className="text-xs text-slate-600">
                  Terhubung sebagai <strong className="text-navy-900">{userName || userEmail}</strong>
                  {userEmail && userName ? ` (${userEmail})` : ''}. File disimpan otomatis di folder{' '}
                  <strong>Administrasi Guru SMAN 2 Buay Bahuga</strong> milik akun Google Anda sendiri.
                </p>
              ) : (
                <p className="text-xs text-slate-600 max-w-2xl">
                  Masuk dengan akun Google Anda agar setiap video dan draf AI otomatis tersimpan di <strong>Google Drive pribadi</strong> Anda sendiri. Aplikasi hanya mengakses file yang dibuat oleh aplikasi ini.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isDriveConnected ? (
              <>
                <button
                  type="button"
                  onClick={() => void switchAccount()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-sky-300 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Ganti Akun Google</span>
                </button>
                <button
                  type="button"
                  onClick={() => void disconnect()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Putuskan Drive</span>
                </button>
              </>
            ) : (
              <>
                <GoogleDriveButton
                  label={rememberedEmail ? `Sambung Lagi (${rememberedEmail})` : 'Masuk dengan Google'}
                />
                {rememberedEmail && (
                  <button
                    type="button"
                    onClick={() => void switchAccount()}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <span>Ganti Akun</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {isDriveConnected && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={autoSaveEnabled}
                onChange={(e) => setAutoSaveEnabled(e.target.checked)}
                className="accent-navy-900"
              />
              <span>Simpan otomatis setiap video &amp; draf AI baru ke Google Drive saya</span>
            </label>
            <button
              type="button"
              onClick={() => void loadDriveFiles()}
              disabled={loadingDrive}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-navy-900 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingDrive ? 'animate-spin' : ''}`} />
              <span>Muat Ulang Drive</span>
            </button>
          </div>
        )}

        {authNotice && (
          <NoticeBanner
            variant="warning"
            message={authNotice}
            action={
              <button
                type="button"
                onClick={clearNotice}
                className="rounded border border-amber-300 bg-white px-2.5 py-1 text-xs font-medium text-amber-900 cursor-pointer"
              >
                Tutup
              </button>
            }
          />
        )}
      </div>

      {/* Kartu Status Penyimpanan Ponsel / Perangkat */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Smartphone className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-navy-900">
                Penyimpanan Ponsel / Perangkat{' '}
                {deviceMode === 'folder' && deviceFolderName
                  ? `(Folder: ${deviceFolderName})`
                  : deviceMode === 'download'
                    ? '(Mode Folder Download HP)'
                    : '(Belum Terhubung)'}
              </h3>
              {deviceMode === 'folder' && deviceFolderName ? (
                <p className="text-xs text-slate-600">
                  Dokumen Word/PDF, notulen, surat perjanjian, dan video akan langsung ditulis ke folder{' '}
                  <strong className="text-navy-900">{deviceFolderName}</strong> di perangkat Anda.
                </p>
              ) : deviceMode === 'download' ? (
                <p className="text-xs text-slate-600">
                  Otomatis aktif — berkas yang Anda simpan langsung masuk ke folder <strong>Download</strong> ponsel/komputer Anda.
                </p>
              ) : (
                <p className="text-xs text-slate-600 max-w-2xl">
                  Pilih folder langsung di perangkat (jika didukung browser) atau aktifkan mode <strong>Folder Download HP</strong> agar penyimpanan selalu cepat dan mandiri.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {pendingFolderPermission && deviceFolderName && (
              <button
                type="button"
                disabled={deviceConnecting}
                onClick={() => void activateSavedFolder()}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60 cursor-pointer"
              >
                {deviceConnecting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <FolderOpen className="h-3.5 w-3.5" />}
                <span>Aktifkan Folder ({deviceFolderName})</span>
              </button>
            )}
            {isFolderPickerSupported && (
              <button
                type="button"
                disabled={deviceConnecting}
                onClick={() => void connectFolder()}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer"
              >
                {deviceConnecting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <FolderOpen className="h-3.5 w-3.5" />}
                <span>{deviceMode === 'folder' ? 'Ganti Folder Perangkat' : 'Pilih Folder di Perangkat'}</span>
              </button>
            )}
            {deviceMode !== 'download' && (
              <button
                type="button"
                onClick={useDownloadMode}
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Gunakan Folder Download HP</span>
              </button>
            )}
            {isDeviceReady && (
              <button
                type="button"
                onClick={disconnectDevice}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <span>Putuskan</span>
              </button>
            )}
          </div>
        </div>

        {deviceError && (
          <NoticeBanner
            variant="warning"
            message={deviceError}
            action={
              <button
                type="button"
                onClick={clearDeviceError}
                className="rounded border border-amber-300 bg-white px-2.5 py-1 text-xs font-medium text-amber-900 cursor-pointer"
              >
                Tutup
              </button>
            }
          />
        )}
      </div>

      {statusMessage && <NoticeBanner variant="success" message={statusMessage} />}

      {/* Kartu Ringkasan Penyimpanan */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Cloud className="h-4 w-4 text-sky-700" />
            <span>File Google Drive Saya</span>
          </div>
          <p className="mt-1.5 text-2xl font-bold text-navy-900 tabular-nums">
            {isDriveConnected ? driveFiles.length : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Smartphone className="h-4 w-4 text-emerald-700" />
            <span>Mode Penyimpanan HP</span>
          </div>
          <p className="mt-1.5 text-lg font-bold text-navy-900">
            {deviceMode === 'folder' && deviceFolderName
              ? `Folder: ${deviceFolderName}`
              : deviceMode === 'download'
                ? 'Download HP'
                : 'Belum Diatur'}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Film className="h-4 w-4 text-navy-900" />
            <span>Sisa Cache Browser Lama</span>
          </div>
          <p className="mt-1.5 text-2xl font-bold text-navy-900 tabular-nums">
            {videos.length + drafts.length === 0 ? '0 B (Bersih)' : formatBytes(totalBytes)}
          </p>
        </div>
      </div>

      {/* Tab Navigasi */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('drive')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              tab === 'drive'
                ? 'bg-navy-900 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Cloud className="h-3.5 w-3.5" />
            <span>Google Drive Saya</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('videos')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              tab === 'videos'
                ? 'bg-navy-900 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            <span>Sisa Cache Video ({videos.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('drafts')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              tab === 'drafts'
                ? 'bg-navy-900 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Sisa Cache Draf ({drafts.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('links')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              tab === 'links'
                ? 'bg-navy-900 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Link2 className="h-3.5 w-3.5" />
            <span>Link Video &amp; Materi</span>
          </button>
        </div>

        {(tab === 'videos' || tab === 'drafts') && (videos.length > 0 || drafts.length > 0) && (
          <div>
            {confirmClearAll ? (
              <div className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5">
                <span className="text-xs font-medium text-red-800">Kosongkan arsip lokal di HP?</span>
                <button
                  type="button"
                  onClick={() => void handleClearAll()}
                  className="rounded bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                >
                  Ya, Hapus
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Kosongkan Arsip HP</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Konten Tab: Google Drive Saya */}
      {tab === 'drive' && (
        <div className="space-y-4">
          {driveError && <NoticeBanner variant="error" message={driveError} />}

          {!isDriveConnected ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-4">
              <Cloud className="mx-auto h-10 w-10 text-sky-600" />
              <div className="space-y-1 max-w-md mx-auto">
                <h3 className="text-base font-bold text-navy-900">Hubungkan Google Drive Pribadi Anda</h3>
                <p className="text-xs text-slate-600">
                  Setiap guru, siswa, maupun staf yang masuk akan menyimpan video AI dan draf pembelajarannya di akun Google Drive miliknya masing-masing secara terpisah dan aman.
                </p>
              </div>
              <div className="flex justify-center">
                <GoogleDriveButton label="Masuk dengan Google" />
              </div>
            </div>
          ) : loadingDrive ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 flex items-center justify-center gap-2 text-sm text-slate-600">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Memuat file dari Google Drive Anda...</span>
            </div>
          ) : driveFiles.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
              <Cloud className="mx-auto h-8 w-8 text-slate-400" />
              <h3 className="text-sm font-bold text-navy-900">Folder Google Drive Anda masih kosong</h3>
              <p className="text-xs text-slate-600">
                Saat Anda membuat video atau draf AI baru, file akan otomatis diunggah ke folder <strong>Administrasi Guru SMAN 2 Buay Bahuga</strong> di Drive Anda.
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                    <tr>
                      <th className="px-4 py-3">Nama File</th>
                      <th className="px-4 py-3">Jenis</th>
                      <th className="px-4 py-3">Ukuran</th>
                      <th className="px-4 py-3">Tanggal</th>
                      <th className="px-4 py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {driveFiles.map((file) => (
                      <tr key={file.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-medium text-navy-900 max-w-xs truncate">{file.name}</td>
                        <td className="px-4 py-3 text-slate-600">
                          {file.mimeType.startsWith('video/')
                            ? 'Video'
                            : file.mimeType.startsWith('text/')
                              ? 'Draf / Subtitle'
                              : 'File'}
                        </td>
                        <td className="px-4 py-3 font-mono text-slate-600">
                          {file.size ? formatBytes(Number(file.size)) : '-'}
                        </td>
                        <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                          {formatDateTimeShort(file.createdTime)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => void handlePinDriveFileToMaterials(file)}
                              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 font-medium text-navy-900 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                            >
                              <Link2 className="h-3 w-3" />
                              <span>Sematkan</span>
                            </button>
                            <a
                              href={file.webViewLink || `https://drive.google.com/file/d/${file.id}/view`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 font-medium text-sky-700 hover:bg-slate-100 whitespace-nowrap"
                            >
                              <ExternalLink className="h-3 w-3" />
                              <span>Buka</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => setDriveFileToDelete(file)}
                              className="inline-flex items-center rounded border border-red-200 bg-red-50 p-1 text-red-700 hover:bg-red-100 cursor-pointer"
                              aria-label={`Hapus ${file.name} dari Google Drive`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modal Konfirmasi Hapus File Google Drive (Wajib Konfirmasi Eksplisit) */}
      {driveFileToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => !deletingDriveFile && setDriveFileToDelete(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-navy-900">Hapus File dari Google Drive?</h3>
            <p className="text-sm text-slate-700">
              Apakah Anda yakin ingin menghapus <strong>{driveFileToDelete.name}</strong> secara permanen dari Google Drive akun{' '}
              <strong>{userEmail || 'Anda'}</strong>? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                disabled={deletingDriveFile}
                onClick={() => setDriveFileToDelete(null)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deletingDriveFile}
                onClick={() => void handleConfirmDeleteDriveFile()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60 cursor-pointer"
              >
                {deletingDriveFile && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Ya, Hapus dari Drive</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Konten Tab: Video Lokal HP */}
      {tab === 'videos' &&
        (loadingLocal ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Membaca arsip lokal di perangkat...
          </div>
        ) : videos.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
            <Film className="mx-auto h-8 w-8 text-emerald-600" />
            <h3 className="text-sm font-bold text-navy-900">Bersih — tidak ada video yang disimpan di aplikasi</h3>
            <p className="text-xs text-slate-600">
              Video baru langsung disimpan ke <strong>Google Drive pribadi</strong> atau <strong>penyimpanan HP</strong> Anda, bukan di memori internal aplikasi.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {videos.map((v) => (
              <LocalVideoCard key={v.id} video={v} onDelete={(id) => void handleDeleteVideo(id)} />
            ))}
          </div>
        ))}

      {/* Konten Tab: Draf Lokal HP */}
      {tab === 'drafts' && (
        <div className="space-y-4">
          {drafts.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px] max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul, kategori, atau isi draf..."
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs focus:border-navy-900 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleExportDraftsJson}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                <FileJson className="h-3.5 w-3.5" />
                <span>Ekspor Semua Draf (.json)</span>
              </button>
            </div>
          )}

          {loadingLocal ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Membaca arsip draf di perangkat...
            </div>
          ) : drafts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
              <FileText className="mx-auto h-8 w-8 text-emerald-600" />
              <h3 className="text-sm font-bold text-navy-900">Bersih — tidak ada draf yang disimpan di aplikasi</h3>
              <p className="text-xs text-slate-600">
                Draf perangkat ajar, bank soal, notulen, maupun surat perjanjian langsung disimpan ke <strong>Google Drive pribadi</strong> atau <strong>penyimpanan HP</strong> Anda.
              </p>
            </div>
          ) : filteredDrafts.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-600">
              Tidak ditemukan draf yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredDrafts.map((draft) => {
                const isExpanded = expandedDraftId === draft.id;
                const isConfirming = confirmDeleteDraftId === draft.id;
                return (
                  <div key={draft.id} className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-navy-900">{draft.title}</h3>
                          <span className="rounded border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                            {TASK_LABELS[draft.taskType] || draft.taskType}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {formatDateTimeShort(draft.createdAt)} · {formatBytes(estimateDraftBytes(draft))}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setExpandedDraftId(isExpanded ? null : draft.id)}
                        className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                      >
                        {isExpanded ? 'Tutup Isi' : 'Baca Lengkap'}
                      </button>
                    </div>

                    {draft.prompt && (
                      <p className="text-xs text-slate-600">
                        <strong className="text-slate-700">Prompt:</strong> {draft.prompt}
                      </p>
                    )}

                    <div
                      className={`rounded-md border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed whitespace-pre-wrap text-slate-800 ${
                        isExpanded ? 'max-h-[480px] overflow-y-auto' : 'line-clamp-3'
                      }`}
                    >
                      {draft.content}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleCopyDraft(draft)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          {copiedId === draft.id ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>{copiedId === draft.id ? 'Disalin' : 'Salin'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadDraftTxt(draft)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Unduh (.txt)</span>
                        </button>
                      </div>

                      {isConfirming ? (
                        <div className="inline-flex items-center gap-1.5">
                          <span className="text-[11px] font-medium text-red-700">Hapus draf?</span>
                          <button
                            type="button"
                            onClick={() => void handleDeleteDraft(draft.id)}
                            className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                          >
                            Ya
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteDraftId(null)}
                            className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteDraftId(draft.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Hapus</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Konten Tab: Semua Link Video & Materi */}
      {tab === 'links' && (
        <MediaLinkEmbedSection
          section="video-pembelajaran"
          sectionsToDisplay={[
            'modul-ajar',
            'video-pembelajaran',
            'bank-soal',
            'ruang-murid',
            'osn-tka',
            'ekskul-osis',
            'informasi',
          ]}
          title="Semua Link Video & Materi Tersemat"
          description="Kelola semua tautan YouTube, Google Drive, Vimeo, dan referensi yang sudah ditempel di Modul Ajar, Video Pembelajaran, Ruang Murid, dan halaman lainnya."
          addedBy={userName || userEmail || undefined}
          defaultExpandedForm
        />
      )}
    </div>
  );
}
