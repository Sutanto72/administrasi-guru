import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Cloud,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Link2,
  Loader2,
  Play,
  RefreshCw,
  Search,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY } from '../../lib/constants';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';
import { isDriveUnauthorizedError, listUserDriveFiles, type DriveFileItem } from '../../lib/googleDrive';
import { detectMediaProvider, MEDIA_PROVIDER_LABELS } from '../../lib/mediaLinks';
import {
  buildOsisRecapPlainText,
  buildOsisReportPlainText,
  deleteOsisActivityReport,
  fetchOsisActivityReports,
  loadLocalOsisReports,
  OSIS_CATEGORY_LABELS,
  removeLocalOsisReport,
  saveOsisRecapToDrive,
  saveOsisReportToDrive,
  slugifyFilename,
  submitOsisActivityReport,
  updateOsisActivityReportStatus,
  type ActivityReportUnit,
  type OsisActivityReport,
  type OsisReportCategory,
  type OsisReportStatus,
} from '../../lib/osisReports';
import { exportRowsToExcel } from '../../lib/tableExports';
import type { AuthUser } from '../../types/app';
import { GoogleDriveButton } from '../ui/GoogleDriveButton';
import { NoticeBanner } from '../ui/NoticeBanner';

interface OsisLaporanKegiatanPanelProps {
  mode: 'murid' | 'pembina';
  unit?: ActivityReportUnit;
  user?: AuthUser | null;
  dbConnected?: boolean;
}

const STATUS_BADGE: Record<OsisReportStatus, string> = {
  'Menunggu Tinjauan': 'border-amber-200 bg-amber-50 text-amber-800',
  Diterima: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  'Perlu Perbaikan': 'border-rose-200 bg-rose-50 text-rose-800',
};

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function OsisLaporanKegiatanPanel({
  mode,
  unit = 'OSIS',
  user = null,
}: OsisLaporanKegiatanPanelProps) {
  const isPembina = mode === 'pembina';
  const unitLabel = unit === 'OSIS' ? 'OSIS' : `Ekstrakurikuler ${unit}`;
  const ruangGuruLabel = unit === 'OSIS' ? 'Ruang OSIS' : `Ekstrakurikuler ${unit}`;
  const { isConnected: isDriveConnected, markUnauthorized } = useGoogleDrive();
  const { saveToDevice, folderName: deviceFolderName, mode: deviceMode } = useDeviceStorage();

  // State Siswa (kirim laporan)
  const [studentName, setStudentName] = useState(user?.fullName || '');
  const [className, setClassName] = useState(CLASSROOM_NAMES[0] || 'X1');
  const [roleOrSection, setRoleOrSection] = useState(
    unit === 'OSIS' ? 'Sie Dokumentasi / Pengurus OSIS' : `Anggota / Sie Dokumentasi ${unit}`,
  );
  const [activityTitle, setActivityTitle] = useState('');
  const [activityDate, setActivityDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [category, setCategory] = useState<OsisReportCategory>('video');
  const [urlInput, setUrlInput] = useState('');
  const [notes, setNotes] = useState('');
  const [saveToDriveOnSubmit, setSaveToDriveOnSubmit] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Picker Google Drive (untuk siswa menempel link langsung dari Drive sendiri)
  const [showDrivePicker, setShowDrivePicker] = useState(false);
  const [driveFiles, setDriveFiles] = useState<DriveFileItem[]>([]);
  const [loadingDriveFiles, setLoadingDriveFiles] = useState(false);

  // Daftar laporan (siswa = arsip perangkat ini; pembina = seluruh laporan masuk dari server)
  const [reports, setReports] = useState<OsisActivityReport[]>(() =>
    isPembina ? [] : loadLocalOsisReports(unit),
  );
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'Semua' | OsisReportStatus>('Semua');
  const [searchText, setSearchText] = useState('');
  const [activeEmbedId, setActiveEmbedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [savingDriveId, setSavingDriveId] = useState<string | null>(null);
  const [savingRecapDrive, setSavingRecapDrive] = useState(false);

  // Review Pembina
  const [reviewDrafts, setReviewDrafts] = useState<
    Record<string, { status: OsisReportStatus; note: string }>
  >({});
  const [savingReviewId, setSavingReviewId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [notice, setNotice] = useState<{
    variant: 'success' | 'info' | 'warning' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!isPembina && user?.fullName && !studentName) {
      setStudentName(user.fullName);
    }
  }, [isPembina, user?.fullName, studentName]);

  useEffect(() => {
    setRoleOrSection(
      unit === 'OSIS' ? 'Sie Dokumentasi / Pengurus OSIS' : `Anggota / Sie Dokumentasi ${unit}`,
    );
    setActiveEmbedId(null);
    setConfirmDeleteId(null);
    setNotice(null);
  }, [unit]);

  const loadPembinaReports = useCallback(async () => {
    if (!isPembina || !user) return;
    setLoading(true);
    try {
      const data = await fetchOsisActivityReports(unit);
      setReports(data);
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : `Gagal memuat laporan kegiatan ${unit} masuk.`,
      });
    } finally {
      setLoading(false);
    }
  }, [isPembina, user, unit]);

  useEffect(() => {
    if (isPembina) {
      void loadPembinaReports();
    } else {
      setReports(loadLocalOsisReports(unit));
    }
  }, [isPembina, unit, loadPembinaReports]);

  const previewDetected = useMemo(() => {
    if (!urlInput.trim()) return null;
    return detectMediaProvider(urlInput);
  }, [urlInput]);

  const filteredReports = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return reports.filter((r) => {
      if (statusFilter !== 'Semua' && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.activityTitle.toLowerCase().includes(q) ||
        r.studentName.toLowerCase().includes(q) ||
        r.className.toLowerCase().includes(q) ||
        (r.notes || '').toLowerCase().includes(q)
      );
    });
  }, [reports, statusFilter, searchText]);

  const counts = useMemo(() => {
    return {
      total: reports.length,
      waiting: reports.filter((r) => r.status === 'Menunggu Tinjauan').length,
      accepted: reports.filter((r) => r.status === 'Diterima').length,
      revise: reports.filter((r) => r.status === 'Perlu Perbaikan').length,
    };
  }, [reports]);

  async function handleOpenDrivePicker() {
    setShowDrivePicker(true);
    setLoadingDriveFiles(true);
    setNotice(null);
    try {
      const files = await listUserDriveFiles();
      setDriveFiles(files);
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal membaca file dari Google Drive Anda.',
      });
      setShowDrivePicker(false);
    } finally {
      setLoadingDriveFiles(false);
    }
  }

  function handleSelectDriveFile(file: DriveFileItem) {
    setUrlInput(file.webViewLink || `https://drive.google.com/file/d/${file.id}/view`);
    if (!activityTitle.trim()) {
      setActivityTitle(file.name.replace(/\.[^.]+$/, ''));
    }
    setShowDrivePicker(false);
  }

  async function handleSubmitReport(e: React.FormEvent) {
    e.preventDefault();
    setNotice(null);

    if (studentName.trim().length < 2) {
      setNotice({ variant: 'warning', message: 'Isi nama lengkap siswa pelapor terlebih dahulu.' });
      return;
    }
    if (activityTitle.trim().length < 3) {
      setNotice({ variant: 'warning', message: 'Isi judul kegiatan OSIS terlebih dahulu.' });
      return;
    }
    if (!urlInput.trim()) {
      setNotice({ variant: 'warning', message: 'Tempel tautan video dokumentasi atau materi kegiatan.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitOsisActivityReport({
        unit,
        studentName: studentName.trim(),
        className,
        roleOrSection: roleOrSection.trim() || (unit === 'OSIS' ? 'Pengurus / Anggota OSIS' : `Anggota ${unit}`),
        activityTitle: activityTitle.trim(),
        activityDate,
        category,
        url: urlInput.trim(),
        notes: notes.trim() || undefined,
      });

      setReports(loadLocalOsisReports(unit));
      let driveNote = '';
      if (isDriveConnected && saveToDriveOnSubmit) {
        try {
          const uploaded = await saveOsisReportToDrive(res.data);
          driveNote = ` Arsip juga tersimpan di Google Drive (${uploaded.folderName}).`;
        } catch (err) {
          if (isDriveUnauthorizedError(err)) markUnauthorized();
          driveNote = ' (Gagal menyimpan salinan ke Google Drive; salinan tetap tersimpan di HP Anda.)';
        }
      }

      setActivityTitle('');
      setUrlInput('');
      setNotes('');
      if (res.data.embedUrl) setActiveEmbedId(res.data.id);

      setNotice({
        variant: res.source === 'server' ? 'success' : 'warning',
        message: `${res.message}${driveNote}`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mengirim laporan kegiatan OSIS.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSaveReportToHp(report: OsisActivityReport) {
    const fileName = `laporan_${unit.toLowerCase()}_${slugifyFilename(report.activityTitle)}.txt`;
    const blob = new Blob([buildOsisReportPlainText(report)], { type: 'text/plain;charset=utf-8' });
    try {
      const saved = await saveToDevice(blob, fileName, `Laporan ${unit}`);
      setNotice({ variant: 'success', message: `Laporan disimpan ke ${saved.locationLabel}.` });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan laporan ke HP.',
      });
    }
  }

  async function handleSaveReportDrive(report: OsisActivityReport) {
    setSavingDriveId(report.id);
    setNotice(null);
    try {
      const uploaded = await saveOsisReportToDrive(report);
      setNotice({
        variant: 'success',
        message: `Laporan "${report.activityTitle}" tersimpan di Google Drive Anda (${uploaded.folderName}).`,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan laporan ke Google Drive.',
      });
    } finally {
      setSavingDriveId(null);
    }
  }

  async function handleSaveRecapDrive() {
    setSavingRecapDrive(true);
    setNotice(null);
    try {
      const uploaded = await saveOsisRecapToDrive(filteredReports, unit);
      setNotice({
        variant: 'success',
        message: `Rekap ${filteredReports.length} laporan ${unit} tersimpan di Google Drive Anda (${uploaded.folderName}).`,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan rekap laporan ke Google Drive.',
      });
    } finally {
      setSavingRecapDrive(false);
    }
  }

  function handleExportRecapWord() {
    const text = buildOsisRecapPlainText(filteredReports, unit);
    void exportDocumentToWord(
      `Rekap Laporan Kegiatan ${unitLabel}`,
      `${SCHOOL_IDENTITY.schoolName} · ${filteredReports.length} Laporan`,
      text,
    );
  }

  function handleExportRecapPdf() {
    const text = buildOsisRecapPlainText(filteredReports, unit);
    exportDocumentToPdf(
      `Rekap Laporan Kegiatan ${unitLabel}`,
      `${SCHOOL_IDENTITY.schoolName} · ${filteredReports.length} Laporan`,
      text,
    );
  }

  function handleExportRecapExcel() {
    const rows = filteredReports.map((r, idx) => ({
      No: idx + 1,
      Unit: r.unit || unit,
      'Judul Kegiatan': r.activityTitle,
      Kategori: OSIS_CATEGORY_LABELS[r.category],
      'Tanggal Kegiatan': r.activityDate,
      'Nama Siswa': r.studentName,
      Kelas: r.className,
      'Jabatan / Seksi': r.roleOrSection,
      Tautan: r.url,
      'Catatan Siswa': r.notes || '-',
      Status: r.status,
      'Catatan Pembina': r.pembinaNote || '-',
      'Waktu Kirim': new Date(r.submittedAt).toLocaleString('id-ID'),
    }));
    exportRowsToExcel(`Rekap_Laporan_Kegiatan_${unit}`, `Laporan ${unit}`, rows);
  }

  async function handleSaveReview(report: OsisActivityReport) {
    const draft = reviewDrafts[report.id] || {
      status: report.status,
      note: report.pembinaNote || '',
    };
    setSavingReviewId(report.id);
    setNotice(null);
    try {
      const res = await updateOsisActivityReportStatus(report.id, draft.status, draft.note);
      setReports((prev) => prev.map((r) => (r.id === report.id ? { ...res.data, source: 'server' } : r)));
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan tinjauan pembina.',
      });
    } finally {
      setSavingReviewId(null);
    }
  }

  async function handleDelete(report: OsisActivityReport) {
    if (!isPembina) {
      removeLocalOsisReport(report.id);
      setReports(loadLocalOsisReports(unit));
      setConfirmDeleteId(null);
      if (activeEmbedId === report.id) setActiveEmbedId(null);
      setNotice({ variant: 'info', message: `Arsip lokal "${report.activityTitle}" dihapus dari HP ini.` });
      return;
    }

    setDeletingId(report.id);
    setNotice(null);
    try {
      const msg = await deleteOsisActivityReport(report.id);
      setReports((prev) => prev.filter((r) => r.id !== report.id));
      setConfirmDeleteId(null);
      if (activeEmbedId === report.id) setActiveEmbedId(null);
      setNotice({ variant: 'success', message: msg });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menghapus laporan kegiatan OSIS.',
      });
    } finally {
      setDeletingId(null);
    }
  }

  async function handleCopyUrl(report: OsisActivityReport) {
    try {
      await navigator.clipboard.writeText(report.url);
      setCopiedId(report.id);
      setTimeout(() => setCopiedId((curr) => (curr === report.id ? null : curr)), 1800);
    } catch {
      setNotice({ variant: 'warning', message: 'Tidak dapat menyalin tautan ke papan klip.' });
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-2 text-navy-900">
            <Link2 className="h-4 w-4 text-gold-500 shrink-0" />
            <h4 className="text-sm font-bold">
              {isPembina
                ? `Laporan Kegiatan ${unitLabel} Masuk dari Siswa`
                : `Tautan Video Dokumentasi & Materi Kegiatan ${unit} (Laporan Kegiatan)`}
            </h4>
          </div>
          <p className="text-xs text-slate-600">
            {isPembina
              ? `Daftar tautan video dokumentasi, foto, dan materi kegiatan yang dikirim siswa dari Ruang Murid → ${ruangGuruLabel} untuk ditinjau dan diarsipkan ke Google Drive / HP.`
              : `Tempel tautan video dokumentasi, materi, atau album foto kegiatan ${unit} Anda untuk dikirim langsung sebagai laporan kegiatan ke Ruang Guru (${ruangGuruLabel}) dan disimpan ke Google Drive / HP Anda.`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isDriveConnected && <GoogleDriveButton label="Hubungkan Google Drive" compact />}
          {isPembina && (
            <button
              type="button"
              onClick={() => void loadPembinaReports()}
              disabled={loading}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
              <span>Segarkan</span>
            </button>
          )}
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* FORM KIRIM LAPORAN (KHUSUS SISWA DI RUANG MURID) */}
      {!isPembina && (
        <form onSubmit={handleSubmitReport} className="space-y-3 rounded-lg border border-sky-200 bg-sky-50/50 p-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap Siswa</label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Contoh: Aulia Rahma"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Kelas</label>
              <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
              >
                {CLASSROOM_NAMES.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Jabatan / Seksi</label>
              <input
                type="text"
                value={roleOrSection}
                onChange={(e) => setRoleOrSection(e.target.value)}
                placeholder="Contoh: Sie Dokumentasi"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <label className="mb-1 block text-xs font-semibold text-slate-700">Judul Kegiatan {unit}</label>
              <input
                type="text"
                required
                value={activityTitle}
                onChange={(e) => setActivityTitle(e.target.value)}
                placeholder={
                  unit === 'OSIS'
                    ? 'Contoh: Upacara HUT RI ke-81'
                    : `Contoh: Latihan Rutin & Dokumentasi ${unit}`
                }
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Tanggal Kegiatan</label>
              <input
                type="date"
                required
                value={activityDate}
                onChange={(e) => setActivityDate(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Jenis Tautan</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as OsisReportCategory)}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
              >
                <option value="video">Video Dokumentasi</option>
                <option value="materi">Materi / Dokumen Kegiatan</option>
                <option value="foto">Album Foto / Publikasi</option>
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700">
                  Tempel Link (YouTube / Google Drive / Vimeo / MP4 / Dokumen)
                </label>
                {isDriveConnected && (
                  <button
                    type="button"
                    onClick={() => void handleOpenDrivePicker()}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:underline cursor-pointer"
                  >
                    <FolderOpen className="h-3.5 w-3.5" />
                    <span>Pilih dari Google Drive Saya</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                required
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://youtu.be/... atau https://drive.google.com/file/d/.../view"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
              />
              {previewDetected && (
                <p className="mt-1 text-[11px] text-slate-600">
                  {previewDetected.safeUrl ? (
                    <>
                      Terdeteksi sebagai:{' '}
                      <strong className="text-emerald-700">
                        {MEDIA_PROVIDER_LABELS[previewDetected.provider]}
                      </strong>
                      {previewDetected.embedUrl
                        ? ' — dapat langsung diputar di aplikasi.'
                        : ' — siap dikirim sebagai tautan laporan.'}
                    </>
                  ) : (
                    <span className="text-red-600">
                      Format link belum valid. Pastikan diawali https:// atau http://.
                    </span>
                  )}
                </p>
              )}
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Ringkasan / Catatan Kegiatan (Opsional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: Dokumentasi pembukaan, lomba antar kelas, dan penutupan acara berjalan lancar."
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 text-[11px] text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={saveToDriveOnSubmit}
                onChange={(e) => setSaveToDriveOnSubmit(e.target.checked)}
                disabled={!isDriveConnected}
                className="rounded border-slate-300"
              />
              <span>
                {isDriveConnected
                  ? 'Sekaligus simpan arsip laporan ke Google Drive saya'
                  : 'Arsip otomatis tersimpan di HP ini (hubungkan Google Drive bila ingin simpan ke Drive juga)'}
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer whitespace-nowrap"
            >
              {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
              <span>{submitting ? 'Mengirim Laporan...' : 'Kirim Laporan ke Ruang Guru'}</span>
            </button>
          </div>
        </form>
      )}

      {/* RINGKASAN & FILTER (KHUSUS PEMBINA) */}
      {isPembina && (
        <div className="space-y-3">
          {!user && (
            <NoticeBanner
              variant="warning"
              message={`Silakan masuk dengan akun Guru / Pembina ${unit} untuk memuat seluruh laporan kegiatan ${unit} yang dikirim siswa.`}
            />
          )}

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] text-slate-500">Total Laporan</p>
              <p className="text-xl font-bold text-navy-900 tabular-nums">{counts.total}</p>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3">
              <p className="text-[11px] text-amber-800">Menunggu Tinjauan</p>
              <p className="text-xl font-bold text-amber-900 tabular-nums">{counts.waiting}</p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
              <p className="text-[11px] text-emerald-800">Diterima</p>
              <p className="text-xl font-bold text-emerald-900 tabular-nums">{counts.accepted}</p>
            </div>
            <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3">
              <p className="text-[11px] text-rose-800">Perlu Perbaikan</p>
              <p className="text-xl font-bold text-rose-900 tabular-nums">{counts.revise}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Cari kegiatan, siswa, kelas..."
                  className="rounded-md border border-slate-300 bg-white pl-8 pr-3 py-1.5 text-xs focus:border-navy-900 focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'Semua' | OsisReportStatus)}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              >
                <option value="Semua">Semua Status</option>
                <option value="Menunggu Tinjauan">Menunggu Tinjauan</option>
                <option value="Diterima">Diterima</option>
                <option value="Perlu Perbaikan">Perlu Perbaikan</option>
              </select>
            </div>

            {filteredReports.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleExportRecapWord}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                >
                  <FileText className="h-3 w-3" />
                  <span>Word</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportRecapPdf}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="h-3 w-3" />
                  <span>PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportRecapExcel}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                >
                  <FileSpreadsheet className="h-3 w-3" />
                  <span>Excel</span>
                </button>
                {isDriveConnected && (
                  <button
                    type="button"
                    disabled={savingRecapDrive}
                    onClick={() => void handleSaveRecapDrive()}
                    className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-[11px] font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-60 cursor-pointer"
                  >
                    {savingRecapDrive ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Cloud className="h-3 w-3" />
                    )}
                    <span>Simpan Rekap ke Drive</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal Pilih dari Google Drive */}
      {showDrivePicker && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowDrivePicker(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h4 className="text-sm font-bold text-navy-900">Pilih File dari Google Drive Saya</h4>
              <button
                type="button"
                onClick={() => setShowDrivePicker(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {loadingDriveFiles ? (
              <p className="py-6 text-center text-xs text-slate-500">Memuat file Google Drive Anda...</p>
            ) : driveFiles.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                Belum ada file yang dibuat aplikasi di Google Drive Anda.
              </p>
            ) : (
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {driveFiles.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => handleSelectDriveFile(file)}
                    className="flex w-full items-center justify-between gap-3 px-2 py-2.5 text-left text-xs hover:bg-slate-50 cursor-pointer"
                  >
                    <span className="truncate font-medium text-navy-900">{file.name}</span>
                    <span className="shrink-0 text-[11px] font-semibold text-sky-700">Pilih</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* DAFTAR LAPORAN */}
      <div className="space-y-2.5">
        {!isPembina && (
          <h5 className="text-xs font-bold text-slate-700">
            Arsip Laporan Kegiatan yang Pernah Anda Kirim dari Perangkat Ini ({reports.length})
          </h5>
        )}

        {loading && reports.length === 0 ? (
          <div className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-6 text-xs text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Memuat laporan kegiatan OSIS...</span>
          </div>
        ) : filteredReports.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-4 py-6 text-center text-xs text-slate-500">
            {isPembina
              ? `Belum ada laporan kegiatan ${unitLabel} yang dikirim siswa.`
              : `Belum ada laporan ${unit} yang dikirim dari perangkat ini. Isi formulir di atas untuk menempel link dan mengirim laporan kegiatan ke Ruang Guru (${ruangGuruLabel}).`}
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filteredReports.map((report) => {
              const isPlaying = activeEmbedId === report.id;
              const isConfirming = confirmDeleteId === report.id;
              const draft = reviewDrafts[report.id] || {
                status: report.status,
                note: report.pembinaNote || '',
              };

              return (
                <div
                  key={report.id}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/60 p-3.5 space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 space-y-0.5">
                        <h5 className="text-sm font-bold text-navy-900">{report.activityTitle}</h5>
                        <p className="text-[11px] text-slate-600">
                          <span className="font-semibold text-navy-900">{report.studentName}</span> ({report.className}) · {report.roleOrSection}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          <span className="font-semibold text-sky-800">{OSIS_CATEGORY_LABELS[report.category]}</span>
                          {' · '}
                          {MEDIA_PROVIDER_LABELS[report.provider]}
                          {' · Kegiatan: '}
                          {formatShortDate(report.activityDate)}
                        </p>
                      </div>
                      <span
                        className={`rounded border px-2 py-0.5 text-[10px] font-bold whitespace-nowrap ${STATUS_BADGE[report.status]}`}
                      >
                        {report.status}
                      </span>
                    </div>

                    {report.notes && <p className="text-xs text-slate-700">{report.notes}</p>}
                    {report.pembinaNote && !isPembina && (
                      <p className="rounded border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] text-emerald-900">
                        <strong>Catatan Pembina:</strong> {report.pembinaNote}
                      </p>
                    )}

                    {isPlaying && report.embedUrl && (
                      <div className="overflow-hidden rounded-lg border border-slate-300 bg-black">
                        {report.provider === 'direct-video' ? (
                          <video src={report.embedUrl} controls playsInline className="block aspect-video w-full" />
                        ) : (
                          <iframe
                            src={report.embedUrl}
                            title={report.activityTitle}
                            className="block aspect-video w-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
                          />
                        )}
                      </div>
                    )}

                    {isPembina && (
                      <div className="space-y-2 rounded-md border border-slate-200 bg-white p-2.5">
                        <div className="grid gap-2 sm:grid-cols-2">
                          <select
                            value={draft.status}
                            onChange={(e) =>
                              setReviewDrafts((prev) => ({
                                ...prev,
                                [report.id]: {
                                  status: e.target.value as OsisReportStatus,
                                  note: draft.note,
                                },
                              }))
                            }
                            className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium"
                          >
                            <option value="Menunggu Tinjauan">Menunggu Tinjauan</option>
                            <option value="Diterima">Diterima</option>
                            <option value="Perlu Perbaikan">Perlu Perbaikan</option>
                          </select>
                          <button
                            type="button"
                            disabled={savingReviewId === report.id}
                            onClick={() => void handleSaveReview(report)}
                            className="inline-flex items-center justify-center gap-1 rounded bg-emerald-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-800 disabled:opacity-60 cursor-pointer"
                          >
                            {savingReviewId === report.id ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <CheckCircle2 className="h-3 w-3" />
                            )}
                            <span>Simpan Tinjauan</span>
                          </button>
                        </div>
                        <input
                          type="text"
                          value={draft.note}
                          onChange={(e) =>
                            setReviewDrafts((prev) => ({
                              ...prev,
                              [report.id]: {
                                status: draft.status,
                                note: e.target.value,
                              },
                            }))
                          }
                          placeholder={`Catatan pembina ${unit} (opsional)...`}
                          className="w-full rounded border border-slate-300 px-2.5 py-1 text-[11px]"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {report.embedUrl && (
                        <button
                          type="button"
                          onClick={() => setActiveEmbedId(isPlaying ? null : report.id)}
                          className="inline-flex items-center gap-1 rounded-md bg-navy-900 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-navy-800 cursor-pointer"
                        >
                          <Play className="h-3 w-3" />
                          <span>{isPlaying ? 'Tutup' : 'Putar'}</span>
                        </button>
                      )}
                      <a
                        href={report.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-medium text-navy-900 hover:bg-slate-100"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>Buka Link</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => void handleCopyUrl(report)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        {copiedId === report.id ? (
                          <Check className="h-3 w-3 text-emerald-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        <span>{copiedId === report.id ? 'Disalin' : 'Salin'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleSaveReportToHp(report)}
                        className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                        title={
                          deviceMode === 'folder' && deviceFolderName
                            ? `Simpan ke folder ${deviceFolderName}`
                            : 'Simpan arsip laporan ke HP'
                        }
                      >
                        <Download className="h-3 w-3" />
                        <span>HP</span>
                      </button>
                      {isDriveConnected && (
                        <button
                          type="button"
                          disabled={savingDriveId === report.id}
                          onClick={() => void handleSaveReportDrive(report)}
                          className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-[11px] font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-60 cursor-pointer"
                        >
                          {savingDriveId === report.id ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : (
                            <Cloud className="h-3 w-3" />
                          )}
                          <span>Drive</span>
                        </button>
                      )}
                    </div>

                    {isConfirming ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          disabled={deletingId === report.id}
                          onClick={() => void handleDelete(report)}
                          className="inline-flex items-center gap-1 rounded bg-red-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-red-700 disabled:opacity-60 cursor-pointer"
                        >
                          {deletingId === report.id && <Loader2 className="h-3 w-3 animate-spin" />}
                          <span>Ya, Hapus</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(report.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2 py-1.5 text-[11px] font-medium text-red-700 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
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
    </div>
  );
}
