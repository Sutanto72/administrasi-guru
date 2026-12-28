import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Cloud,
  CreditCard,
  Download,
  FileCode2,
  Loader2,
  Plus,
  Printer,
  RefreshCw,
  RotateCcw,
  Scissors,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { apiFetch } from '../../lib/api';
import { SCHOOL_IDENTITY } from '../../lib/constants';
import { downloadPrefilledStudentTemplateExcel } from '../../lib/exports';
import { isDriveUnauthorizedError } from '../../lib/googleDrive';
import {
  buildKartuPelajarHtml,
  buildKartuPelajarPdfBlob,
  buildKartuPelajarQrPayload,
  calculateKartuPelajarSheetLayout,
  DEFAULT_JANJI_PELAJAR,
  formatBirthDisplay,
  formatGenderLabel,
  generateQrDataUrl,
  getDefaultKartuPelajarConfig,
  loadKartuPelajarConfig,
  resizeStampFileToDataUrl,
  resolveCardIssueDate,
  SAMPLE_KARTU_PELAJAR_STUDENT,
  saveKartuPelajarConfig,
  saveKartuPelajarPdfToDrive,
  type KartuPelajarConfig,
  type KartuPelajarLayoutMode,
  type KartuPelajarPaper,
  type KartuPelajarStudent,
} from '../../lib/kartuPelajarGenerator';
import type { AuthUser, StudentRecord } from '../../types/app';
import { GoogleDriveButton } from '../ui/GoogleDriveButton';
import { NoticeBanner } from '../ui/NoticeBanner';

const PREVIEW_BASE_WIDTH = 430;
const PREVIEW_BASE_HEIGHT = Math.round((PREVIEW_BASE_WIDTH * 54) / 85.6);

function ScaledCardPreview({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(Math.min(1, width / PREVIEW_BASE_WIDTH));
      }
    };

    updateScale();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const scaledW = PREVIEW_BASE_WIDTH * scale;
  const scaledH = PREVIEW_BASE_HEIGHT * scale;

  return (
    <div ref={containerRef} className="w-full">
      <div
        className="relative mx-auto overflow-hidden rounded-lg border border-slate-300 shadow-sm"
        style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
      >
        <div
          style={{
            width: `${PREVIEW_BASE_WIDTH}px`,
            height: `${PREVIEW_BASE_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

interface KartuPelajarPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  onOpenLogin: () => void;
  onOpenDatabaseImport?: () => void;
}

export function KartuPelajarPanel({
  user,
  dbConnected,
  onOpenLogin,
  onOpenDatabaseImport,
}: KartuPelajarPanelProps) {
  const { isConnected: isDriveConnected, markUnauthorized } = useGoogleDrive();
  const { saveToDevice, folderName: deviceFolderName, mode: deviceMode } = useDeviceStorage();

  const [sourceMode, setSourceMode] = useState<'auto' | 'manual'>('auto');
  const [dbStudents, setDbStudents] = useState<KartuPelajarStudent[]>([]);
  const [loadingDb, setLoadingDb] = useState(false);
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const [studentSearch, setStudentSearch] = useState('');

  const [manualStudents, setManualStudents] = useState<KartuPelajarStudent[]>([
    { ...SAMPLE_KARTU_PELAJAR_STUDENT },
  ]);

  const [config, setConfig] = useState<KartuPelajarConfig>(() => loadKartuPelajarConfig());
  const [layoutMode, setLayoutMode] = useState<KartuPelajarLayoutMode>('side-by-side');
  const [paper, setPaper] = useState<KartuPelajarPaper>('a4');
  const [showCropMarks, setShowCropMarks] = useState(true);
  const [printScope, setPrintScope] = useState<'all' | 'single'>('all');
  const [previewIdx, setPreviewIdx] = useState(0);
  const [previewQrUrl, setPreviewQrUrl] = useState<string>('');
  const [showSettings, setShowSettings] = useState(true);
  const [busyAction, setBusyAction] = useState<'pdf' | 'single-pdf' | 'hp' | 'drive' | 'html' | null>(null);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'info' | 'warning' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    saveKartuPelajarConfig(config);
  }, [config]);

  const loadDatabaseStudents = useCallback(async () => {
    if (!dbConnected || !user) return;
    setLoadingDb(true);
    try {
      const res = await apiFetch<{ data: StudentRecord[] }>('/api/students');
      const mapped: KartuPelajarStudent[] = (res.data || []).map((s) => ({
        id: s.id,
        full_name: s.full_name,
        nisn: s.nisn || '-',
        birth_place: s.birth_place || '',
        birth_date: s.birth_date || '',
        gender: s.gender || '',
        address: s.address || '',
        class_name: s.class_name || '-',
      }));
      setDbStudents(mapped);
      const uniqueClasses = Array.from(new Set(mapped.map((s) => s.class_name).filter(Boolean))).sort((a, b) =>
        a.localeCompare(b, 'id', { numeric: true }),
      );
      setSelectedClasses((prev) => (prev.length > 0 ? prev.filter((c) => uniqueClasses.includes(c)) : uniqueClasses));
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memuat database siswa.',
      });
    } finally {
      setLoadingDb(false);
    }
  }, [dbConnected, user]);

  useEffect(() => {
    void loadDatabaseStudents();
  }, [loadDatabaseStudents]);

  const classOptions = useMemo(() => {
    const map = new Map<string, number>();
    for (const st of dbStudents) {
      const c = st.class_name || '-';
      map.set(c, (map.get(c) || 0) + 1);
    }
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name, 'id', { numeric: true }));
  }, [dbStudents]);

  const activeStudents = useMemo(() => {
    if (sourceMode === 'manual') {
      return manualStudents.filter((s) => s.full_name.trim().length > 0);
    }
    if (dbStudents.length === 0) {
      return [SAMPLE_KARTU_PELAJAR_STUDENT];
    }
    const q = studentSearch.trim().toLowerCase();
    return dbStudents.filter((s) => {
      if (selectedClasses.length > 0 && !selectedClasses.includes(s.class_name)) return false;
      if (!q) return true;
      return (
        s.full_name.toLowerCase().includes(q) ||
        s.nisn.toLowerCase().includes(q) ||
        s.class_name.toLowerCase().includes(q)
      );
    });
  }, [sourceMode, manualStudents, dbStudents, selectedClasses, studentSearch]);

  const safePreviewIndex = Math.min(previewIdx, Math.max(0, activeStudents.length - 1));
  const previewStudent = activeStudents[safePreviewIndex] || SAMPLE_KARTU_PELAJAR_STUDENT;

  const targetStudents = useMemo(
    () => (printScope === 'single' ? [previewStudent] : activeStudents),
    [printScope, previewStudent, activeStudents],
  );
  const sheetLayout = useMemo(
    () => calculateKartuPelajarSheetLayout(paper, layoutMode),
    [paper, layoutMode],
  );
  const estimatedPages = useMemo(() => {
    const sheets = Math.max(1, Math.ceil(Math.max(1, targetStudents.length) / sheetLayout.studentsPerSheet));
    return layoutMode === 'duplex' ? sheets * 2 : sheets;
  }, [targetStudents.length, sheetLayout.studentsPerSheet, layoutMode]);

  const missingBiodataCount = useMemo(() => {
    if (sourceMode !== 'auto' || dbStudents.length === 0) return 0;
    return activeStudents.filter(
      (s) => !s.birth_place.trim() || !s.birth_date.trim() || !s.address.trim(),
    ).length;
  }, [sourceMode, dbStudents.length, activeStudents]);

  useEffect(() => {
    let active = true;
    const payload = buildKartuPelajarQrPayload(previewStudent);
    void generateQrDataUrl(payload, 240)
      .then((url) => {
        if (active) setPreviewQrUrl(url);
      })
      .catch(() => {
        if (active) setPreviewQrUrl('');
      });
    return () => {
      active = false;
    };
  }, [previewStudent]);

  function toggleClass(className: string) {
    setSelectedClasses((prev) =>
      prev.includes(className) ? prev.filter((c) => c !== className) : [...prev, className],
    );
    setPreviewIdx(0);
  }

  function updateManualStudent(id: string, patch: Partial<KartuPelajarStudent>) {
    setManualStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function addManualStudent() {
    setManualStudents((prev) => [
      ...prev,
      {
        id: `manual-${Date.now()}`,
        full_name: '',
        nisn: '',
        birth_place: '',
        birth_date: '',
        gender: 'L',
        address: '',
        class_name: 'X1',
      },
    ]);
  }

  function removeManualStudent(id: string) {
    setManualStudents((prev) => (prev.length <= 1 ? prev : prev.filter((s) => s.id !== id)));
    setPreviewIdx(0);
  }

  async function handleStampUpload(file: File | null) {
    if (!file) return;
    try {
      const dataUrl = await resizeStampFileToDataUrl(file);
      setConfig((prev) => ({ ...prev, customStampDataUrl: dataUrl, showStamp: true }));
      setNotice({ variant: 'success', message: 'Gambar stempel & tanda tangan baru berhasil dipasang.' });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memuat gambar stempel/TTD.',
      });
    }
  }

  function resolveStudentsForExport(singleOverride?: boolean): KartuPelajarStudent[] {
    if (singleOverride) return [previewStudent];
    return targetStudents;
  }

  function buildExportFileName(ext: 'pdf' | 'html', singleOverride?: boolean): string {
    const isSingle = Boolean(singleOverride) || printScope === 'single';
    const label = isSingle
      ? `satuan_${previewStudent.full_name || 'siswa'}`
      : sourceMode === 'manual'
        ? `manual_${activeStudents.length}_siswa`
        : selectedClasses.length === classOptions.length && classOptions.length > 0
          ? 'semua_kelas'
          : `${selectedClasses.slice(0, 3).join('-') || 'contoh'}_${activeStudents.length}_siswa`;
    const safe = label.toLowerCase().replace(/[^a-z0-9_-]+/g, '_').replace(/_+/g, '_').slice(0, 48);
    const stamp = new Date().toISOString().slice(0, 10);
    return `kartu_pelajar_sman2bb_${safe}_${stamp}.${ext}`;
  }

  async function handleDownloadPdf(singleOverride?: boolean) {
    const list = resolveStudentsForExport(singleOverride);
    if (list.length === 0) {
      setNotice({ variant: 'warning', message: 'Pilih minimal satu kelas atau isi data siswa manual terlebih dahulu.' });
      return;
    }
    const isSingle = Boolean(singleOverride) || printScope === 'single';
    setBusyAction(singleOverride ? 'single-pdf' : 'pdf');
    setNotice(null);
    try {
      const blob = await buildKartuPelajarPdfBlob(list, config, layoutMode, paper, showCropMarks);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = buildExportFileName('pdf', singleOverride);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setNotice({
        variant: 'success',
        message: isSingle
          ? `PDF 1 Kartu Pelajar (${previewStudent.full_name}) ukuran ATM/KTP 85,6 × 54 mm${showCropMarks ? ' dengan tanda potong' : ''} berhasil diunduh.`
          : `PDF Kartu Pelajar (${list.length} siswa · ${sheetLayout.label}${showCropMarks ? ' · tanda potong aktif' : ''}) berhasil diunduh.`,
      });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal membuat PDF Kartu Pelajar.' });
    } finally {
      setBusyAction(null);
    }
  }

  async function handleSaveHp() {
    const list = resolveStudentsForExport();
    if (list.length === 0) return;
    setBusyAction('hp');
    setNotice(null);
    try {
      const blob = await buildKartuPelajarPdfBlob(list, config, layoutMode, paper, showCropMarks);
      const saved = await saveToDevice(blob, buildExportFileName('pdf'), 'Kartu Pelajar');
      setNotice({ variant: 'success', message: `Kartu Pelajar (${list.length} siswa) disimpan ke ${saved.locationLabel}.` });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan ke HP.' });
    } finally {
      setBusyAction(null);
    }
  }

  async function handleSaveDrive() {
    const list = resolveStudentsForExport();
    if (list.length === 0) return;
    setBusyAction('drive');
    setNotice(null);
    try {
      const blob = await buildKartuPelajarPdfBlob(list, config, layoutMode, paper, showCropMarks);
      const fileName = buildExportFileName('pdf');
      const uploaded = await saveKartuPelajarPdfToDrive(
        blob,
        fileName,
        `Kartu Pelajar ${SCHOOL_IDENTITY.schoolName} (${list.length} siswa)`,
      );
      setNotice({
        variant: 'success',
        message: `Kartu Pelajar (${list.length} siswa) tersimpan di Google Drive Anda (${uploaded.folderName}).`,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan ke Google Drive.' });
    } finally {
      setBusyAction(null);
    }
  }

  async function handleDownloadHtml() {
    const list = resolveStudentsForExport();
    if (list.length === 0) return;
    setBusyAction('html');
    setNotice(null);
    try {
      const html = await buildKartuPelajarHtml(list, config, layoutMode, paper, showCropMarks);
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = buildExportFileName('html');
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setNotice({
        variant: 'success',
        message: `File HTML siap cetak (${list.length} siswa · ${sheetLayout.label}) berhasil diunduh. Buka di browser lalu tekan Ctrl+P pada skala 100%.`,
      });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal membuat file HTML cetak.' });
    } finally {
      setBusyAction(null);
    }
  }

  const issueDate = resolveCardIssueDate(config);
  const stampPreviewSrc = config.customStampDataUrl || '/assets/stempel-ttd-kepsek.png';

  return (
    <div className="space-y-5">
      {/* Header Panel */}
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5">
        <div>
          <div className="inline-flex items-center gap-2 text-navy-900">
            <CreditCard className="h-5 w-5 text-teal-700" />
            <h3 className="text-base font-bold">Generator Kartu Pelajar (Ukuran ATM/KTP — 85,6 × 54 mm)</h3>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Tampak depan lengkap Kop, logo sekolah, data siswa otomatis/manual, stempel &amp; TTD Kepala Sekolah (bisa diubah kapan saja), serta tampak belakang <strong>Janji Pelajar</strong> dan <strong>QR Code asli</strong> yang saat dipindai menampilkan keterangan Pelajar SMAN 2 Buay Bahuga.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {!isDriveConnected && <GoogleDriveButton label="Hubungkan Google Drive" compact />}
          <button
            type="button"
            onClick={() => setShowSettings((v) => !v)}
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
          >
            {showSettings ? 'Sembunyikan Pengaturan Kop & Kepsek' : 'Atur Kop, Tanggal & Kepsek'}
          </button>
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* Pilihan Sumber Data */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSourceMode('auto');
                setPreviewIdx(0);
              }}
              className={`rounded-md border px-3.5 py-2 text-xs font-bold cursor-pointer ${
                sourceMode === 'auto'
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-300 bg-white text-navy-900 hover:bg-slate-50'
              }`}
            >
              Otomatis (Semua Kelas / Pilih Kelas)
            </button>
            <button
              type="button"
              onClick={() => {
                setSourceMode('manual');
                setPreviewIdx(0);
              }}
              className={`rounded-md border px-3.5 py-2 text-xs font-bold cursor-pointer ${
                sourceMode === 'manual'
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-300 bg-white text-navy-900 hover:bg-slate-50'
              }`}
            >
              Manual (Input Satuan / Siswa Baru)
            </button>
          </div>
          <span className="text-xs font-semibold text-slate-600">
            Siap dicetak: <strong className="text-navy-900">{activeStudents.length}</strong> kartu siswa
          </span>
        </div>

        {sourceMode === 'auto' ? (
          <div className="space-y-3">
            {(!dbConnected || !user) && (
              <NoticeBanner
                variant="info"
                message="Masuk akun Tata Usaha saat Supabase terhubung untuk menarik seluruh data siswa 30 kelas otomatis. Saat ini pratinjau menampilkan contoh referensi dari PDF."
                action={
                  !user ? (
                    <button
                      type="button"
                      onClick={onOpenLogin}
                      className="rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      Masuk Akun
                    </button>
                  ) : undefined
                }
              />
            )}

            {dbStudents.length > 0 && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedClasses(classOptions.map((c) => c.name))}
                      className="rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                    >
                      Pilih Semua Kelas ({classOptions.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedClasses([])}
                      className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Kosongkan
                    </button>
                    <button
                      type="button"
                      disabled={loadingDb}
                      onClick={() => void loadDatabaseStudents()}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                    >
                      <RefreshCw className={`h-3 w-3 ${loadingDb ? 'animate-spin' : ''}`} />
                      <span>Muat Ulang</span>
                    </button>
                  </div>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={studentSearch}
                      onChange={(e) => {
                        setStudentSearch(e.target.value);
                        setPreviewIdx(0);
                      }}
                      placeholder="Cari nama / NISN..."
                      className="rounded-md border border-slate-300 bg-white pl-8 pr-3 py-1.5 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 md:grid-cols-6">
                  {classOptions.map((cls) => {
                    const checked = selectedClasses.includes(cls.name);
                    return (
                      <label
                        key={cls.name}
                        className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer ${
                          checked
                            ? 'border-teal-600 bg-teal-50 text-teal-950'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleClass(cls.name)}
                          className="accent-teal-700"
                        />
                        <span className="truncate">{cls.name}</span>
                        <span className="ml-auto text-[10px] text-slate-500">({cls.count})</span>
                      </label>
                    );
                  })}
                </div>

                {missingBiodataCount > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-950">
                    <span>
                      <strong>{missingBiodataCount} siswa terpilih</strong> belum lengkap Tempat Lahir, Tanggal Lahir, atau Alamat. Unduh data ini, lengkapi di Excel, lalu impor kembali agar otomatis terhubung.
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => downloadPrefilledStudentTemplateExcel(activeStudents)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-amber-50 cursor-pointer whitespace-nowrap"
                      >
                        <Download className="h-3 w-3" />
                        <span>Unduh Template Siswa Terpilih</span>
                      </button>
                      {onOpenDatabaseImport && (
                        <button
                          type="button"
                          onClick={onOpenDatabaseImport}
                          className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-navy-800 cursor-pointer whitespace-nowrap"
                        >
                          <Upload className="h-3 w-3" />
                          <span>Impor ke Database Siswa</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {manualStudents.map((st, idx) => (
              <div
                key={st.id}
                className="grid gap-2.5 rounded-lg border border-slate-200 bg-slate-50/70 p-3 sm:grid-cols-2 lg:grid-cols-6"
              >
                <div className="lg:col-span-2">
                  <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">
                    #{idx + 1} Nama Lengkap Siswa
                  </label>
                  <input
                    value={st.full_name}
                    onChange={(e) => updateManualStudent(st.id, { full_name: e.target.value })}
                    placeholder="Contoh: ANJELI KIRANA RAMADHANI"
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">NISN</label>
                  <input
                    value={st.nisn}
                    onChange={(e) => updateManualStudent(st.id, { nisn: e.target.value })}
                    placeholder="10 digit NISN"
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">Tempat Lahir</label>
                  <input
                    value={st.birth_place}
                    onChange={(e) => updateManualStudent(st.id, { birth_place: e.target.value })}
                    placeholder="GARUT"
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">Tgl. Lahir</label>
                  <input
                    value={st.birth_date}
                    onChange={(e) => updateManualStudent(st.id, { birth_date: e.target.value })}
                    placeholder="2008-09-04"
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">Jenis Kelamin</label>
                  <select
                    value={st.gender === 'P' || st.gender === 'Perempuan' ? 'P' : 'L'}
                    onChange={(e) => updateManualStudent(st.id, { gender: e.target.value })}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="L">Laki-laki</option>
                    <option value="P">Perempuan</option>
                  </select>
                </div>
                <div className="sm:col-span-2 lg:col-span-5">
                  <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">Alamat Lengkap</label>
                  <input
                    value={st.address}
                    onChange={(e) => updateManualStudent(st.id, { address: e.target.value })}
                    placeholder="Desa/Kel. Bumi Harjo, Kec. Buay Bahuga"
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="flex items-end justify-end">
                  <button
                    type="button"
                    disabled={manualStudents.length <= 1}
                    onClick={() => removeManualStudent(st.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-red-700 hover:bg-red-50 disabled:opacity-40 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={addManualStudent}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Siswa Manual</span>
            </button>
          </div>
        )}
      </div>

      {/* Pengaturan Kop, Tanggal, Nama & NIP Kepala Sekolah, Stempel/TTD, Janji Pelajar */}
      {showSettings && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <h4 className="text-sm font-bold text-navy-900">
              Pengaturan Kop, Tanggal Penerbitan, Kepala Sekolah &amp; Stempel
            </h4>
            <button
              type="button"
              onClick={() => {
                setConfig(getDefaultKartuPelajarConfig());
                setNotice({ variant: 'info', message: 'Pengaturan Kop, Kepala Sekolah, dan Janji Pelajar dikembalikan ke bawaan.' });
              }}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset Bawaan</span>
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Kepala Sekolah</label>
              <input
                value={config.principalName}
                onChange={(e) => setConfig({ ...config, principalName: e.target.value })}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">NIP Kepala Sekolah</label>
              <input
                value={config.principalNip}
                onChange={(e) => setConfig({ ...config, principalNip: e.target.value })}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Mode Tanggal</label>
              <select
                value={config.dateMode}
                onChange={(e) => setConfig({ ...config, dateMode: e.target.value as 'auto' | 'manual' })}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
              >
                <option value="auto">Otomatis (Hari Ini)</option>
                <option value="manual">Atur Manual</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                {config.dateMode === 'auto' ? 'Tanggal Otomatis' : 'Tanggal Manual (cth: 24 Juli 2023)'}
              </label>
              <input
                value={config.dateMode === 'auto' ? issueDate : config.manualDateText}
                disabled={config.dateMode === 'auto'}
                onChange={(e) => setConfig({ ...config, manualDateText: e.target.value })}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs disabled:bg-slate-100"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
            <label className="inline-flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={config.showStamp}
                onChange={(e) => setConfig({ ...config, showStamp: e.target.checked })}
                className="accent-navy-900"
              />
              <span>Tampilkan Stempel &amp; TTD Kepala Sekolah</span>
            </label>
            <label className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer">
              <Upload className="h-3.5 w-3.5" />
              <span>Ganti Stempel/TTD (Opsional)</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => void handleStampUpload(e.target.files?.[0] || null)}
              />
            </label>
            {config.customStampDataUrl && (
              <button
                type="button"
                onClick={() => setConfig({ ...config, customStampDataUrl: null })}
                className="rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-900 cursor-pointer"
              >
                Pakai Stempel Default
              </button>
            )}
          </div>

          <details className="rounded-lg border border-slate-200 bg-slate-50/60 p-3">
            <summary className="cursor-pointer text-xs font-semibold text-navy-900">
              Ubah Teks Kop Surat &amp; 5 Butir Janji Pelajar (Opsional)
            </summary>
            <div className="mt-3 grid gap-2 md:grid-cols-2">
              <input
                value={config.headerLine4}
                onChange={(e) => setConfig({ ...config, headerLine4: e.target.value })}
                placeholder="NSS / NPSN / Akreditasi"
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
              <input
                value={config.headerLine5}
                onChange={(e) => setConfig({ ...config, headerLine5: e.target.value })}
                placeholder="Alamat Kop Sekolah"
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
              <div className="md:col-span-2 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-700">Isi Janji Pelajar (1–5)</span>
                  <button
                    type="button"
                    onClick={() => setConfig({ ...config, janjiPelajarItems: [...DEFAULT_JANJI_PELAJAR] })}
                    className="text-[11px] font-semibold text-sky-700 hover:underline cursor-pointer"
                  >
                    Kembalikan Janji Pelajar Default
                  </button>
                </div>
                {config.janjiPelajarItems.map((item, idx) => (
                  <input
                    key={idx}
                    value={item}
                    onChange={(e) => {
                      const next = [...config.janjiPelajarItems];
                      next[idx] = e.target.value;
                      setConfig({ ...config, janjiPelajarItems: next });
                    }}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs"
                  />
                ))}
              </div>
            </div>
          </details>
        </div>
      )}

      {/* Pratinjau Langsung Tampak Depan & Tampak Belakang */}
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-navy-900">
              Pratinjau Kartu Pelajar ({safePreviewIndex + 1} / {Math.max(1, activeStudents.length)}) — Ukuran ATM/KTP (85,6 × 54 mm)
            </h4>
            <p className="text-[11px] text-slate-500">
              Arahkan kamera HP ke QR Code di Tampak Belakang untuk menguji tampilan keterangan Pelajar SMAN 2 Buay Bahuga.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => void handleDownloadPdf(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-teal-300 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-950 hover:bg-teal-100 disabled:opacity-60 cursor-pointer"
              title={`Unduh PDF hanya untuk ${previewStudent.full_name}`}
            >
              {busyAction === 'single-pdf' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Printer className="h-3.5 w-3.5" />
              )}
              <span>Cetak 1 Kartu Ini (PDF)</span>
            </button>
            {activeStudents.length > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPreviewIdx((i) => Math.max(0, i - 1))}
                  disabled={safePreviewIndex === 0}
                  className="rounded-md border border-slate-300 bg-white p-1.5 disabled:opacity-40 cursor-pointer"
                  aria-label="Siswa sebelumnya"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewIdx((i) => Math.min(activeStudents.length - 1, i + 1))}
                  disabled={safePreviewIndex >= activeStudents.length - 1}
                  className="rounded-md border border-slate-300 bg-white p-1.5 disabled:opacity-40 cursor-pointer"
                  aria-label="Siswa berikutnya"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {/* TAMPAK DEPAN */}
          <div className="space-y-1.5 min-w-0">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Tampak Depan</span>
            <ScaledCardPreview>
              <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#f8fbff] to-[#e9f1fb] p-3">
                {/* Pita diagonal kanan atas & kiri bawah */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 h-14 w-24"
                  style={{ background: 'linear-gradient(212deg,#123e72 0 65%,#c49a3a 65% 75%,transparent 75%)' }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-12 w-28"
                  style={{ background: 'linear-gradient(28deg,#123e72 0 62%,#c49a3a 62% 72%,transparent 72%)' }}
                />

                {/* Kop */}
                <div className="relative z-10 flex items-center justify-between border-b-2 border-double border-navy-900 pb-1.5">
                  <img src="/assets/logo-lampung.png" alt="Logo Lampung" className="h-9 w-8 shrink-0 object-contain" />
                  <div className="flex-1 px-1 text-center leading-tight text-navy-900">
                    <p className="text-[9.5px] font-bold">{config.headerLine1}</p>
                    <p className="text-[9px] font-bold">{config.headerLine2}</p>
                    <p className="text-[11px] font-extrabold">{config.headerLine3}</p>
                    <p className="text-[7px] font-semibold text-slate-700">{config.headerLine4}</p>
                    <p className="text-[6.2px] text-slate-600">{config.headerLine5}</p>
                  </div>
                  <img src="/assets/logo-sman2-buay-bahuga.png" alt="Logo SMAN 2 Buay Bahuga" className="h-9 w-9 shrink-0 object-contain" />
                </div>

                <p className="relative z-10 mt-1.5 text-center text-[13.5px] font-extrabold tracking-wide text-navy-900">
                  KARTU PELAJAR
                </p>

                <table className="relative z-10 mt-1.5 w-full text-[9.5px] leading-snug text-slate-900">
                  <tbody>
                    <tr>
                      <td className="w-[29%] py-0.5 pl-1.5">Nama</td>
                      <td className="w-[3%]">:</td>
                      <td className="font-bold">{previewStudent.full_name || '-'}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 pl-1.5">NISN</td>
                      <td>:</td>
                      <td>{previewStudent.nisn || '-'}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 pl-1.5">Tempat, Tgl. Lahir</td>
                      <td>:</td>
                      <td>{formatBirthDisplay(previewStudent.birth_place, previewStudent.birth_date)}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 pl-1.5">Jenis Kelamin</td>
                      <td>:</td>
                      <td>{formatGenderLabel(previewStudent.gender)}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 pl-1.5 align-top">Alamat</td>
                      <td className="align-top">:</td>
                      <td className="pr-1 line-clamp-2">{previewStudent.address || '-'}</td>
                    </tr>
                  </tbody>
                </table>

                <div className="absolute bottom-2.5 right-4 z-10 w-[148px] text-[8px] leading-tight text-slate-900">
                  <p>{config.placeLabel}, {issueDate}</p>
                  <p>{config.principalTitle}</p>
                  <div className="relative h-8">
                    {config.showStamp && (
                      <img
                        src={stampPreviewSrc}
                        alt="Stempel & TTD Kepala Sekolah"
                        className="pointer-events-none absolute -left-6 -top-1.5 h-12 w-auto object-contain opacity-90"
                      />
                    )}
                  </div>
                  <p className="font-bold underline">{config.principalName}</p>
                  <p>NIP. {config.principalNip}</p>
                </div>
              </div>
            </ScaledCardPreview>
          </div>

          {/* TAMPAK BELAKANG */}
          <div className="space-y-1.5 min-w-0">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Tampak Belakang</span>
            <ScaledCardPreview>
              <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#f8fbff] to-[#e9f1fb] p-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 h-20 w-28"
                  style={{ background: 'linear-gradient(215deg,#123e72 0 65%,#c49a3a 65% 74%,transparent 74%)' }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-20 w-32"
                  style={{ background: 'linear-gradient(33deg,#123e72 0 64%,#c49a3a 64% 73%,transparent 73%)' }}
                />

                <div className="relative z-10 grid h-full grid-cols-[1fr_132px] items-center gap-3">
                  <div className="self-start pt-1">
                    <p className="text-[16px] font-extrabold text-slate-900">{config.janjiPelajarTitle}</p>
                    <ol className="mt-1.5 list-decimal space-y-1 pl-3.5 text-[8.2px] leading-snug text-slate-900">
                      {config.janjiPelajarItems.map((it, idx) => (
                        <li key={idx}>{it}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded border border-slate-300 bg-white p-1.5 text-center shadow-xs">
                    {previewQrUrl ? (
                      <img src={previewQrUrl} alt="QR Code Pelajar SMAN 2 Buay Bahuga" className="mx-auto aspect-square w-full object-contain" />
                    ) : (
                      <div className="flex aspect-square items-center justify-center text-[10px] text-slate-400">QR...</div>
                    )}
                    <p className="mt-1 text-[6.8px] font-bold text-slate-700">Scan Data Pelajar</p>
                  </div>
                </div>
              </div>
            </ScaledCardPreview>
          </div>
        </div>
      </div>

      {/* Pilihan Cetak & Tombol Ekspor / Simpan */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Tata Letak Cetak</label>
            <select
              value={layoutMode}
              onChange={(e) => setLayoutMode(e.target.value as KartuPelajarLayoutMode)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="side-by-side">Depan &amp; Belakang Berdampingan (Lipat 2)</option>
              <option value="duplex">Bolak-balik (Halaman Depan &amp; Belakang Terpisah)</option>
              <option value="front-only">Khusus Tampak Depan saja</option>
              <option value="back-only">Khusus Tampak Belakang saja</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Ukuran Kertas Cetak</label>
            <select
              value={paper}
              onChange={(e) => setPaper(e.target.value as KartuPelajarPaper)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="a4">A4 (210 × 297 mm)</option>
              <option value="f4">F4 / Folio (215 × 330 mm)</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Jumlah Cetak</label>
            <select
              value={printScope}
              onChange={(e) => setPrintScope(e.target.value as 'all' | 'single')}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="all">Semua Siswa Terpilih ({activeStudents.length} siswa)</option>
              <option value="single">Hanya 1 Kartu Pratinjau Ini ({previewStudent.full_name || 'Siswa'})</option>
            </select>
          </div>
        </div>

        {/* Ringkasan Kapasitas Otomatis A4/F4 & Tanda Potong */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-sky-200 bg-sky-50/70 px-3.5 py-2.5 text-xs">
          <div className="space-y-0.5 text-slate-800">
            <p className="font-bold text-navy-900">
              Otomatis: {sheetLayout.label}
            </p>
            <p className="text-[11px] text-slate-600">
              Orientasi kertas dipilih otomatis agar maksimal. Estimasi:{' '}
              <strong className="text-navy-900">{estimatedPages} halaman</strong> untuk{' '}
              <strong className="text-navy-900">{targetStudents.length} siswa</strong>. Cetak pada skala{' '}
              <strong>100% (Actual Size)</strong> agar pas ukuran ATM/KTP (85,6 × 54 mm).
            </p>
          </div>
          <label className="inline-flex items-center gap-2 rounded-md border border-sky-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-navy-900 cursor-pointer">
            <input
              type="checkbox"
              checked={showCropMarks}
              onChange={(e) => setShowCropMarks(e.target.checked)}
              className="accent-teal-700"
            />
            <Scissors className="h-3.5 w-3.5 text-teal-700" />
            <span>Tampilkan tanda potong &amp; garis gunting</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-2 pt-0.5">
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={() => void handleDownloadPdf()}
            className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer"
          >
            {busyAction === 'pdf' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
            <span>
              {printScope === 'single'
                ? 'Unduh PDF 1 Kartu Ini'
                : `Unduh PDF Siap Cetak (${targetStudents.length})`}
            </span>
          </button>
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={() => void handleSaveHp()}
            className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-100 disabled:opacity-60 cursor-pointer"
            title={deviceMode === 'folder' && deviceFolderName ? `Simpan ke ${deviceFolderName}` : 'Simpan ke HP'}
          >
            {busyAction === 'hp' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
            <span>Simpan ke HP</span>
          </button>
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={() => void handleDownloadHtml()}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
          >
            {busyAction === 'html' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <FileCode2 className="h-3.5 w-3.5" />}
            <span>Unduh HTML Cetak</span>
          </button>
          {isDriveConnected && (
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => void handleSaveDrive()}
              className="inline-flex items-center gap-1.5 rounded-md border border-sky-300 bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-900 hover:bg-sky-100 disabled:opacity-60 cursor-pointer"
            >
              {busyAction === 'drive' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Cloud className="h-3.5 w-3.5" />}
              <span>Simpan ke Google Drive</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
