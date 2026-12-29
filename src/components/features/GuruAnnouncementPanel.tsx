import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BellRing,
  CheckCheck,
  CheckCircle2,
  Cloud,
  Download,
  Loader2,
  Megaphone,
  Plus,
  RefreshCw,
  Search,
  Smartphone,
  Trash2,
} from 'lucide-react';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { isDriveUnauthorizedError } from '../../lib/googleDrive';
import { OFFICIAL_GURU_NIP_LIST } from '../../lib/guruNipDirectory';
import {
  buildGuruAnnouncementsPdfBlob,
  deleteGuruAnnouncement,
  fetchGuruAnnouncements,
  formatGuruAnnouncementDate,
  getGuruSourceBadge,
  getGuruSourceLabel,
  GURU_ANN_UPDATED_EVENT,
  GURU_ANNOUNCEMENT_SOURCES,
  loadReadGuruAnnouncementIds,
  markGuruAnnouncementsRead,
  publishGuruAnnouncement,
  saveGuruAnnouncementsPdfToDrive,
  type GuruAnnouncement,
  type GuruAnnouncementSource,
} from '../../lib/guruAnnouncements';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface GuruAnnouncementPanelProps {
  user: AuthUser | null;
  onOpenLogin?: () => void;
}

function triggerPdfDownload(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function safeFileSlug(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40) || 'pengumuman';
}

export function GuruAnnouncementPanel({ user, onOpenLogin }: GuruAnnouncementPanelProps) {
  const { isConnected: isDriveConnected, connect: connectDrive, markUnauthorized } = useGoogleDrive();
  const { saveToDevice } = useDeviceStorage();

  const [items, setItems] = useState<GuruAnnouncement[]>([]);
  const [readIds, setReadIds] = useState<Set<string>>(() => loadReadGuruAnnouncementIds());
  const [loading, setLoading] = useState(false);

  const [sourceFilter, setSourceFilter] = useState<'all' | GuruAnnouncementSource>('all');
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formSource, setFormSource] = useState<GuruAnnouncementSource>('kepsek_rapat');
  const [formTitle, setFormTitle] = useState('');
  const [formBody, setFormBody] = useState('');
  const [formPriority, setFormPriority] = useState<'normal' | 'penting'>('normal');
  const [formTargetTeacher, setFormTargetTeacher] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [busyExport, setBusyExport] = useState<string | null>(null);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  const canManage = Boolean(
    user && (user.isPrimaryOwner || user.roles.some((r) => r !== 'murid')),
  );

  const loadAnnouncements = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchGuruAnnouncements();
      setItems(data);
      setReadIds(loadReadGuruAnnouncementIds());
    } catch {
      setNotice({
        variant: 'warning',
        message: 'Tidak dapat memuat pengumuman Ruang Guru dari server saat ini.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAnnouncements();
    const onUpdated = () => {
      setReadIds(loadReadGuruAnnouncementIds());
      void loadAnnouncements();
    };
    window.addEventListener(GURU_ANN_UPDATED_EVENT, onUpdated);
    return () => window.removeEventListener(GURU_ANN_UPDATED_EVENT, onUpdated);
  }, [loadAnnouncements]);

  const unreadCount = useMemo(
    () => items.filter((item) => !readIds.has(item.id)).length,
    [items, readIds],
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (sourceFilter !== 'all' && item.sourceUnit !== sourceFilter) return false;
      if (unreadOnly && readIds.has(item.id)) return false;
      if (q) {
        const hit =
          item.title.toLowerCase().includes(q) ||
          item.body.toLowerCase().includes(q) ||
          item.sourceLabel.toLowerCase().includes(q) ||
          (item.targetTeacherName || '').toLowerCase().includes(q) ||
          item.createdByName.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [items, sourceFilter, unreadOnly, readIds, searchQuery]);

  async function handleCreateSubmit() {
    if (!canManage) {
      setNotice({
        variant: 'warning',
        message: 'Masuk terlebih dahulu sebagai Guru atau Pejabat Sekolah untuk membuat pengumuman baru.',
      });
      return;
    }
    if (!formTitle.trim() || !formBody.trim()) {
      setNotice({ variant: 'warning', message: 'Judul dan isi pengumuman wajib diisi.' });
      return;
    }
    setSubmitting(true);
    setNotice(null);
    try {
      await publishGuruAnnouncement({
        sourceUnit: formSource,
        sourceLabel: getGuruSourceLabel(formSource),
        title: formTitle.trim(),
        body: formBody.trim(),
        priority: formPriority,
        targetTeacherName: formTargetTeacher.trim() || null,
        isAuto: false,
      });
      setFormTitle('');
      setFormBody('');
      setFormPriority('normal');
      setFormTargetTeacher('');
      setShowCreateForm(false);
      setNotice({
        variant: 'success',
        message: 'Pengumuman baru berhasil dipublikasikan dan akan muncul otomatis di notifikasi pengguna.',
      });
      await loadAnnouncements();
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menerbitkan pengumuman.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    setNotice(null);
    try {
      await deleteGuruAnnouncement(id);
      setConfirmDeleteId(null);
      setItems((prev) => prev.filter((item) => item.id !== id));
      setNotice({ variant: 'success', message: 'Pengumuman berhasil dihapus.' });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menghapus pengumuman.',
      });
    } finally {
      setDeletingId(null);
    }
  }

  function handleMarkRead(id: string) {
    setReadIds(markGuruAnnouncementsRead([id]));
  }

  function handleMarkAllRead() {
    if (items.length === 0) return;
    setReadIds(markGuruAnnouncementsRead(items.map((i) => i.id)));
    setNotice({ variant: 'success', message: 'Seluruh pengumuman ditandai sudah dibaca.' });
  }

  function handleDownloadPdf(list: GuruAnnouncement[], title: string, fileName: string) {
    if (list.length === 0) {
      setNotice({ variant: 'info', message: 'Tidak ada pengumuman untuk dicetak.' });
      return;
    }
    const blob = buildGuruAnnouncementsPdfBlob(list, title);
    triggerPdfDownload(blob, fileName);
  }

  async function handleSaveToHp(list: GuruAnnouncement[], title: string, fileName: string, key: string) {
    if (list.length === 0) return;
    setBusyExport(key);
    setNotice(null);
    try {
      const blob = buildGuruAnnouncementsPdfBlob(list, title);
      const saved = await saveToDevice(blob, fileName, 'Pengumuman Guru');
      setNotice({ variant: 'success', message: `File PDF disimpan ke ${saved.locationLabel}.` });
    } catch {
      setNotice({ variant: 'error', message: 'Gagal menyimpan PDF pengumuman ke HP/perangkat.' });
    } finally {
      setBusyExport(null);
    }
  }

  async function handleSaveToDrive(
    list: GuruAnnouncement[],
    title: string,
    fileName: string,
    description: string,
    key: string,
  ) {
    if (list.length === 0) return;
    setBusyExport(key);
    setNotice(null);
    try {
      if (!isDriveConnected) {
        const ok = await connectDrive();
        if (!ok) return;
      }
      const blob = buildGuruAnnouncementsPdfBlob(list, title);
      const uploaded = await saveGuruAnnouncementsPdfToDrive(blob, fileName, description);
      setNotice({
        variant: 'success',
        message: `Pengumuman berhasil disimpan ke Google Drive (${uploaded.folderName}).`,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan pengumuman ke Google Drive.',
      });
    } finally {
      setBusyExport(null);
    }
  }

  const todayStamp = new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Megaphone className="h-5 w-5 text-navy-900" />
              <h3 className="text-base font-bold text-navy-900">Pengumuman Ruang Guru</h3>
              {unreadCount > 0 ? (
                <span className="inline-flex items-center gap-1 rounded border border-rose-300 bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-700">
                  <BellRing className="h-3 w-3" />
                  {unreadCount} Belum Dibaca
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                  <CheckCircle2 className="h-3 w-3" />
                  Semua Sudah Dibaca
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600">
              Pusat informasi internal dewan guru dari <strong>Waka</strong>, <strong>Kepala Sekolah &amp; Rapat</strong>,{' '}
              <strong>Kepanitiaan Ujian</strong>, <strong>Pembinaan OSN</strong>, <strong>Ruang OSIS</strong>, dan{' '}
              <strong>Ekstrakurikuler</strong>. Pengumuman baru tampil otomatis saat aplikasi dibuka.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void loadAnnouncements()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Segarkan</span>
            </button>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                <span>Tandai Semua Dibaca</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setShowCreateForm((v) => !v);
                setNotice(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{showCreateForm ? 'Tutup Form' : 'Buat Pengumuman Baru'}</span>
            </button>
          </div>
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

        {/* Ekspor Rekap */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
          <span className="font-semibold text-slate-700">
            Arsipkan Pengumuman Tampil ({filteredItems.length} informasi) ke PDF A4:
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              disabled={filteredItems.length === 0}
              onClick={() =>
                handleDownloadPdf(
                  filteredItems,
                  'REKAP PENGUMUMAN RUANG GURU',
                  `Rekap_Pengumuman_Ruang_Guru_${todayStamp}.pdf`,
                )
              }
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh PDF</span>
            </button>
            <button
              type="button"
              disabled={filteredItems.length === 0 || busyExport !== null}
              onClick={() =>
                void handleSaveToHp(
                  filteredItems,
                  'REKAP PENGUMUMAN RUANG GURU',
                  `Rekap_Pengumuman_Ruang_Guru_${todayStamp}.pdf`,
                  'recap-hp',
                )
              }
              className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-50 disabled:opacity-40 cursor-pointer"
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Simpan HP</span>
            </button>
            <button
              type="button"
              disabled={filteredItems.length === 0 || busyExport !== null}
              onClick={() =>
                void handleSaveToDrive(
                  filteredItems,
                  'REKAP PENGUMUMAN RUANG GURU',
                  `Rekap_Pengumuman_Ruang_Guru_${todayStamp}.pdf`,
                  `Rekap Pengumuman Ruang Guru (${filteredItems.length} informasi)`,
                  'recap-drive',
                )
              }
              className="inline-flex items-center gap-1 rounded border border-sky-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-sky-900 hover:bg-sky-50 disabled:opacity-40 cursor-pointer"
            >
              <Cloud className="h-3.5 w-3.5" />
              <span>Simpan Google Drive</span>
            </button>
          </div>
        </div>

        {/* Form Buat Pengumuman Baru */}
        {showCreateForm && (
          <div className="rounded-lg border border-navy-900/20 bg-slate-50 p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-bold text-navy-900">Buat Pengumuman Ruang Guru Baru</h4>
              {!canManage && onOpenLogin && (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="rounded border border-navy-900 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                >
                  Masuk Akun Guru
                </button>
              )}
            </div>
            {!canManage && (
              <p className="rounded border border-amber-200 bg-amber-50 px-3 py-1.5 text-[11px] text-amber-900">
                Untuk menerbitkan atau menghapus pengumuman, silakan masuk terlebih dahulu menggunakan akun Guru atau Pejabat Sekolah.
              </p>
            )}
            <div className="grid gap-3 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                  Sumber Ruang / Bagian *
                </label>
                <select
                  value={formSource}
                  onChange={(e) => setFormSource(e.target.value as GuruAnnouncementSource)}
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                >
                  {GURU_ANNOUNCEMENT_SOURCES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-4">
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                  Prioritas
                </label>
                <select
                  value={formPriority}
                  onChange={(e) => setFormPriority(e.target.value as 'normal' | 'penting')}
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                >
                  <option value="normal">Normal</option>
                  <option value="penting">Penting (Mendesak)</option>
                </select>
              </div>
              <div className="sm:col-span-4">
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                  Ditujukan Kepada Guru (Opsional)
                </label>
                <select
                  value={formTargetTeacher}
                  onChange={(e) => setFormTargetTeacher(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                >
                  <option value="">Seluruh Dewan Guru</option>
                  {OFFICIAL_GURU_NIP_LIST.map((g) => (
                    <option key={g.no} value={g.name}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-12">
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                  Judul Pengumuman *
                </label>
                <input
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Contoh: Jadwal Pengumpulan Soal Ujian Akhir Semester"
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div className="sm:col-span-12">
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                  Isi Pengumuman *
                </label>
                <textarea
                  rows={4}
                  value={formBody}
                  onChange={(e) => setFormBody(e.target.value)}
                  placeholder="Tuliskan isi pengumuman secara jelas agar langsung terbaca seluruh guru..."
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs leading-relaxed"
                />
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={submitting || !canManage}
                onClick={() => void handleCreateSubmit()}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Publikasikan Pengumuman</span>
              </button>
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSourceFilter('all')}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                sourceFilter === 'all'
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Semua ({items.length})
            </button>
            {GURU_ANNOUNCEMENT_SOURCES.map((s) => {
              const count = items.filter((i) => i.sourceUnit === s.id).length;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSourceFilter(s.id)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                    sourceFilter === s.id
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {s.shortLabel} ({count})
                </button>
              );
            })}
            <label className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={unreadOnly}
                onChange={(e) => setUnreadOnly(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span>Belum Dibaca Saja</span>
            </label>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul, guru, atau isi..."
              className="w-full rounded-md border border-slate-300 pl-8 pr-3 py-1.5 text-xs focus:border-navy-900 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Daftar Pengumuman */}
      {loading && items.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-10 text-center text-xs text-slate-500">
          Memuat pengumuman Ruang Guru...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
          {items.length === 0
            ? 'Belum ada pengumuman Ruang Guru. Klik "Buat Pengumuman Baru" atau publikasikan langsung dari ruang Waka, Kepsek/Rapat, Panitia Ujian, OSN, OSIS, maupun Ekstrakurikuler.'
            : 'Tidak ada pengumuman yang sesuai dengan filter saat ini.'}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const isUnread = !readIds.has(item.id);
            const itemFileName = `Pengumuman_${safeFileSlug(item.title)}_${item.createdAt.slice(0, 10) || todayStamp}.pdf`;
            return (
              <div
                key={item.id}
                className={`rounded-lg border bg-white p-4 space-y-2.5 text-xs transition-colors ${
                  isUnread
                    ? 'border-l-4 border-l-rose-500 border-t-slate-200 border-r-slate-200 border-b-slate-200'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded border px-2 py-0.5 text-[10px] font-bold ${getGuruSourceBadge(item.sourceUnit)}`}
                    >
                      {item.sourceLabel}
                    </span>
                    {isUnread && (
                      <span className="rounded border border-rose-300 bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
                        Baru
                      </span>
                    )}
                    {item.priority === 'penting' && (
                      <span className="rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                        Penting
                      </span>
                    )}
                    {item.isAuto && (
                      <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                        Otomatis
                      </span>
                    )}
                    {item.targetTeacherName && (
                      <span className="rounded border border-sky-200 bg-sky-50 px-1.5 py-0.5 text-[10px] font-semibold text-sky-900">
                        Kepada: {item.targetTeacherName}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {formatGuruAnnouncementDate(item.createdAt)}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-navy-900">{item.title}</h4>
                  <p className="mt-1 whitespace-pre-wrap leading-relaxed text-slate-700">
                    {item.body}
                  </p>
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    Diterbitkan oleh: <strong className="text-slate-700">{item.createdByName}</strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {isUnread && (
                      <button
                        type="button"
                        onClick={() => handleMarkRead(item.id)}
                        className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Tandai Dibaca</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDownloadPdf([item], item.sourceLabel.toUpperCase(), itemFileName)}
                      className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </button>
                    <button
                      type="button"
                      disabled={busyExport !== null}
                      onClick={() =>
                        void handleSaveToHp([item], item.sourceLabel.toUpperCase(), itemFileName, `${item.id}-hp`)
                      }
                      className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-50 disabled:opacity-40 cursor-pointer"
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      <span>Simpan HP</span>
                    </button>
                    <button
                      type="button"
                      disabled={busyExport !== null}
                      onClick={() =>
                        void handleSaveToDrive(
                          [item],
                          item.sourceLabel.toUpperCase(),
                          itemFileName,
                          `Pengumuman: ${item.title}`,
                          `${item.id}-drive`,
                        )
                      }
                      className="inline-flex items-center gap-1 rounded border border-sky-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-sky-900 hover:bg-sky-50 disabled:opacity-40 cursor-pointer"
                    >
                      <Cloud className="h-3.5 w-3.5" />
                      <span>Google Drive</span>
                    </button>
                  </div>

                  {canManage && (
                    <div className="flex items-center gap-1.5">
                      {confirmDeleteId === item.id ? (
                        <>
                          <button
                            type="button"
                            disabled={deletingId === item.id}
                            onClick={() => void handleDelete(item.id)}
                            className="rounded bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
                          >
                            {deletingId === item.id ? 'Menghapus...' : 'Yakin Hapus'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            Batal
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="inline-flex items-center gap-1 rounded border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Hapus</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
