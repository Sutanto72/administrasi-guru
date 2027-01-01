import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Globe,
  Hammer,
  Link2,
  Loader2,
  Pencil,
  Plus,
  Presentation,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY, SUBJECT_NAMES } from '../../lib/constants';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';
import { MENU_THEMES, getMenuTheme } from '../../lib/menuColors';
import { exportRowsToExcel } from '../../lib/tableExports';
import {
  buildStandardGroupRoles,
  buildStandardRubric,
  formatTugasKelompokForExport,
  getTugasKelompokSummaryStats,
} from '../../lib/tugasKelompokLibrary';
import {
  fetchPublishedTugasKelompok,
  fetchTugasKelompokSubmissions,
  loadDraftTugasKelompok,
  publishTugasKelompok,
  resetDraftTugasKelompok,
  saveDraftTugasKelompok,
  unpublishTugasKelompok,
} from '../../lib/tugasKelompokStore';
import type {
  TugasKelompokCategory,
  TugasKelompokPublishedItem,
  TugasKelompokSubmissionRecord,
  TugasKelompokTask,
} from '../../lib/tugasKelompokTypes';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import {
  TugasKelompokImportPanel,
  type TugasImportChannel,
} from './TugasKelompokImportPanel';

interface TugasKelompokLibraryPanelProps {
  selectedSubject: string;
  onChangeSubject: (subject: string) => void;
  selectedGrade: 'X' | 'XI' | 'XII';
  selectedClass: string;
  selectedSemester: 'Ganjil' | 'Genap';
  user: AuthUser | null;
}

type PanelMode = 'kelola' | 'semua-mapel' | 'hasil-kelompok';

function getSafeHttpUrl(raw?: string): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}

export function TugasKelompokLibraryPanel({
  selectedSubject,
  onChangeSubject,
  selectedGrade,
  selectedClass,
  selectedSemester,
  user,
}: TugasKelompokLibraryPanelProps) {
  const [panelMode, setPanelMode] = useState<PanelMode>('kelola');
  const [tasks, setTasks] = useState<TugasKelompokTask[]>(() =>
    loadDraftTugasKelompok(selectedSubject),
  );
  const [activeId, setActiveId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<'semua' | TugasKelompokCategory>('semua');
  const [publishedList, setPublishedList] = useState<TugasKelompokPublishedItem[]>([]);
  const [submissions, setSubmissions] = useState<TugasKelompokSubmissionRecord[]>([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);

  // Publikasi ke Ruang Murid
  const [targetClass, setTargetClass] = useState<string>('Semua Kelas');
  const [dueDate, setDueDate] = useState<string>('');
  const [publishingId, setPublishingId] = useState<string | null>(null);
  const [confirmUnpublishId, setConfirmUnpublishId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Panel impor otomatis
  const [importChannel, setImportChannel] = useState<TugasImportChannel | null>(null);

  // Form tambah / edit manual
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftCategory, setDraftCategory] = useState<TugasKelompokCategory>('proyek_praktik');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftSemester, setDraftSemester] = useState<'Ganjil' | 'Genap'>(selectedSemester);
  const [draftDuration, setDraftDuration] = useState('2 Minggu');
  const [draftGroupSize, setDraftGroupSize] = useState('5–7 siswa');
  const [draftObjective, setDraftObjective] = useState('');
  const [draftTools, setDraftTools] = useState('');
  const [draftSteps, setDraftSteps] = useState('');
  const [draftDeliverable, setDraftDeliverable] = useState('');

  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
  } | null>(null);

  const stats = useMemo(() => getTugasKelompokSummaryStats(), []);

  useEffect(() => {
    const next = loadDraftTugasKelompok(selectedSubject);
    setTasks(next);
    setActiveId(next[0]?.id || null);
    setShowForm(false);
    setImportChannel(null);
    setEditingId(null);
    setConfirmDeleteId(null);
    setConfirmUnpublishId(null);
  }, [selectedSubject]);

  const loadPublished = useCallback(async () => {
    const res = await fetchPublishedTugasKelompok();
    setPublishedList(res.data || []);
  }, []);

  const loadSubmissions = useCallback(async () => {
    setLoadingSubmissions(true);
    try {
      const res = await fetchTugasKelompokSubmissions({ subject: selectedSubject });
      setSubmissions(res.data || []);
    } finally {
      setLoadingSubmissions(false);
    }
  }, [selectedSubject]);

  useEffect(() => {
    void loadPublished();
  }, [loadPublished]);

  useEffect(() => {
    if (panelMode === 'hasil-kelompok') {
      void loadSubmissions();
    }
  }, [panelMode, loadSubmissions]);

  const filteredTasks = useMemo(() => {
    if (categoryFilter === 'semua') return tasks;
    return tasks.filter((t) => t.category === categoryFilter);
  }, [tasks, categoryFilter]);

  const activeTask = useMemo(() => {
    return (
      filteredTasks.find((t) => t.id === activeId) ||
      filteredTasks[0] ||
      tasks[0] ||
      null
    );
  }, [filteredTasks, tasks, activeId]);

  function getPublishedItem(taskId: string): TugasKelompokPublishedItem | undefined {
    return publishedList.find((p) => p.id === taskId);
  }

  function openNewForm(defaultCategory: TugasKelompokCategory = 'proyek_praktik') {
    setImportChannel(null);
    setEditingId(null);
    setDraftCategory(defaultCategory);
    setDraftTitle('');
    setDraftSemester(selectedSemester);
    setDraftDuration(defaultCategory === 'proyek_praktik' ? '2 Minggu' : '1–2 Pertemuan');
    setDraftGroupSize('5–7 siswa');
    setDraftObjective('');
    setDraftTools('Buku paket & catatan\nLembar kerja kelompok\nGawai/laptop (opsional)');
    setDraftSteps(
      'Bentuk kelompok dan tetapkan peran masing-masing anggota.\nLakukan diskusi/pengumpulan data sesuai topik tugas.\nSusun hasil kerja atau media presentasi dengan rapi.\nKumpulkan laporan serta lakukan presentasi/refleksi bersama.',
    );
    setDraftDeliverable(
      defaultCategory === 'proyek_praktik'
        ? 'Produk/hasil praktik beserta laporan tertulis 2–3 halaman dan dokumentasi proses.'
        : 'Slide presentasi (6–8 halaman) atau poster infografis disertai ringkasan tanya jawab.',
    );
    setShowForm(true);
  }

  function openEditForm(task: TugasKelompokTask) {
    setImportChannel(null);
    setEditingId(task.id);
    setDraftCategory(task.category);
    setDraftTitle(task.title);
    setDraftSemester(task.semester);
    setDraftDuration(task.durationLabel);
    setDraftGroupSize(task.groupSizeLabel);
    setDraftObjective(task.objective);
    setDraftTools(task.toolsAndMaterials.join('\n'));
    setDraftSteps(task.steps.join('\n'));
    setDraftDeliverable(task.deliverable);
    setShowForm(true);
  }

  function handleSaveManualForm(e: React.FormEvent) {
    e.preventDefault();
    if (!draftTitle.trim() || !draftObjective.trim()) {
      setNotice({
        variant: 'warning',
        message: 'Judul tugas kelompok dan tujuan tugas wajib diisi.',
      });
      return;
    }

    const existing = editingId ? tasks.find((t) => t.id === editingId) : undefined;
    const categoryLabel =
      draftCategory === 'proyek_praktik'
        ? 'Tugas Proyek / Praktik'
        : 'Tugas Presentasi';
    const tools = draftTools
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const steps = draftSteps
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const built: TugasKelompokTask = {
      id: editingId || `tk-manual-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subjectName: selectedSubject,
      category: draftCategory,
      categoryLabel,
      title: draftTitle.trim(),
      semester: draftSemester,
      fase: selectedGrade === 'X' ? 'Fase E' : 'Fase F',
      durationLabel: draftDuration.trim() || (draftCategory === 'proyek_praktik' ? '2 Minggu' : '1–2 Pertemuan'),
      groupSizeLabel: draftGroupSize.trim() || '5–7 siswa',
      objective: draftObjective.trim(),
      toolsAndMaterials: tools.length > 0 ? tools : ['Buku paket & alat tulis'],
      steps: steps.length > 0 ? steps : ['Diskusikan topik bersama anggota kelompok dan susun hasil akhir.'],
      roles:
        existing && existing.category === draftCategory && existing.roles.length > 0
          ? existing.roles
          : buildStandardGroupRoles(draftCategory),
      deliverable:
        draftDeliverable.trim() ||
        (draftCategory === 'proyek_praktik'
          ? 'Hasil praktik/produk kelompok dan laporan tertulis.'
          : 'Media presentasi (slide/poster) dan ringkasan sesi tanya jawab.'),
      rubric:
        existing && existing.category === draftCategory && existing.rubric.length > 0
          ? existing.rubric
          : buildStandardRubric(
              draftCategory,
              draftCategory === 'proyek_praktik'
                ? 'Ketepatan Konsep & Kualitas Produk'
                : 'Penguasaan Materi & Akurasi Isi',
            ),
      sourceLabel: existing?.sourceLabel || 'Disusun Guru',
      isAiGenerated: existing?.isAiGenerated,
    };

    const next = editingId
      ? tasks.map((t) => (t.id === editingId ? built : t))
      : [built, ...tasks];

    setTasks(next);
    setActiveId(built.id);
    setCategoryFilter('semua');
    saveDraftTugasKelompok(selectedSubject, next);
    setShowForm(false);
    setEditingId(null);
    setNotice({
      variant: 'success',
      message: editingId
        ? 'Perubahan tugas kelompok berhasil disimpan. Klik Perbarui di Ruang Murid bila tugas sudah dipublikasikan.'
        : `${categoryLabel} baru berhasil ditambahkan ke daftar siap pakai.`,
    });
  }

  function handleDeleteTask(id: string) {
    const next = tasks.filter((t) => t.id !== id);
    setTasks(next);
    saveDraftTugasKelompok(selectedSubject, next);
    setConfirmDeleteId(null);
    if (activeId === id) setActiveId(next[0]?.id || null);
    setNotice({
      variant: 'info',
      message: 'Tugas kelompok dihapus dari daftar lokal mata pelajaran ini.',
    });
  }

  function handleResetLibrary() {
    const restored = resetDraftTugasKelompok(selectedSubject);
    setTasks(restored);
    setActiveId(restored[0]?.id || null);
    setCategoryFilter('semua');
    setNotice({
      variant: 'info',
      message: `Daftar tugas kelompok ${selectedSubject} dikembalikan ke panduan acuan standar (Proyek/Praktik & Presentasi).`,
    });
  }

  async function handlePublishTask(task: TugasKelompokTask) {
    setPublishingId(task.id);
    setNotice(null);
    try {
      const res = await publishTugasKelompok({
        ...task,
        gradeLevel: selectedGrade,
        targetClass,
        dueDate: dueDate || undefined,
        academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
        publishedByName: user?.fullName || `Guru ${selectedSubject}`,
        publishedByEmail: user?.email,
      });
      await loadPublished();
      setNotice({
        variant: res.source === 'server' ? 'success' : 'warning',
        message: res.message,
      });
    } finally {
      setPublishingId(null);
    }
  }

  async function handleUnpublish(id: string) {
    const res = await unpublishTugasKelompok(id);
    setConfirmUnpublishId(null);
    await loadPublished();
    setNotice({ variant: 'info', message: res.message });
  }

  async function handleSaveImportedTask(task: TugasKelompokTask, publishImmediately: boolean) {
    const next = [task, ...tasks];
    setTasks(next);
    setActiveId(task.id);
    setCategoryFilter('semua');
    saveDraftTugasKelompok(selectedSubject, next);
    setImportChannel(null);

    if (publishImmediately) {
      await handlePublishTask(task);
      return;
    }

    setNotice({
      variant: 'success',
      message: `${task.categoryLabel} "${task.title}" berhasil dibuat otomatis dan siap dipublikasikan ke Ruang Murid.`,
    });
  }

  function handleExportDoc(kind: 'word' | 'pdf', task: TugasKelompokTask) {
    const content = formatTugasKelompokForExport(task, {
      gradeLevel: selectedGrade,
      academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
      teacherName: user?.fullName,
      teacherNip: user?.nip || undefined,
    });
    const docTitle = `${task.categoryLabel} - ${task.subjectName} - ${task.title}`;
    const subtitle = `SMAN 2 Buay Bahuga · Kelas ${selectedGrade} · Semester ${task.semester} · ${SCHOOL_IDENTITY.defaultAcademicYear}`;
    const meta = {
      teacherName: user?.fullName,
      teacherNip: user?.nip || undefined,
    };
    if (kind === 'word') {
      void exportDocumentToWord(docTitle, subtitle, content, meta);
    } else {
      exportDocumentToPdf(docTitle, subtitle, content, meta);
    }
  }

  function handleExportSubmissionsExcel() {
    if (submissions.length === 0) return;
    exportRowsToExcel(
      `Hasil_Tugas_Kelompok_${selectedSubject.replace(/\s+/g, '_')}.xlsx`,
      `Hasil ${selectedSubject}`,
      submissions.map((s) => ({
        'Waktu Kirim': new Date(s.submittedAt).toLocaleString('id-ID'),
        'Nama Kelompok': s.groupName,
        'Ketua Kelompok': s.leaderName,
        Kelas: s.className,
        'Jenis Tugas': s.categoryLabel,
        'Judul Tugas': s.taskTitle,
        Anggota: s.membersText || '-',
        'Ringkasan Hasil': s.summaryText || '-',
        'Tautan Karya': getSafeHttpUrl(s.artifactUrl) || '-',
      })),
    );
  }

  return (
    <div className="space-y-4">
      {/* Header Ringkasan */}
      <div className="rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 via-white to-violet-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-amber-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <Users className="h-3.5 w-3.5" />
              <span>Tugas Kelompok Siap Pakai (Proyek / Praktik &amp; Presentasi)</span>
            </div>
            <h3 className="text-base font-bold text-navy-900 sm:text-lg">
              {selectedSubject} — Kelas {selectedGrade} (Semester {selectedSemester})
            </h3>
            <p className="max-w-2xl text-xs text-slate-600">
              Seluruh <strong>{stats.subjectCount} mata pelajaran</strong> sudah dilengkapi{' '}
              <strong>{stats.totalTasks} panduan tugas kelompok</strong> ({stats.proyekCount} Tugas Proyek / Praktik +{' '}
              {stats.presentasiCount} Tugas Presentasi) lengkap dengan pembagian peran, langkah kerja, dan rubrik 100%.
              Tinggal klik <strong>Publikasikan ke Ruang Murid</strong> atau buat baru lewat{' '}
              <strong>Impor / Link / Foto</strong>.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-amber-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-amber-700 tabular-nums">
                {stats.subjectCount}
              </p>
              <p className="text-[10px] font-semibold text-slate-600">Mapel Terisi</p>
            </div>
            <div className="rounded-lg border border-violet-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-violet-700 tabular-nums">
                {stats.totalTasks}
              </p>
              <p className="text-[10px] font-semibold text-slate-600">Panduan Siap</p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-emerald-700 tabular-nums">
                {publishedList.length}
              </p>
              <p className="text-[10px] font-semibold text-slate-600">Dipublikasikan</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-amber-200/60 pt-3">
          <button
            type="button"
            onClick={() => setPanelMode('kelola')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'kelola' ? MENU_THEMES.amber.active : MENU_THEMES.amber.inactive
            }`}
          >
            <Hammer className="h-3.5 w-3.5" />
            <span>Kelola Tugas Kelompok Mapel</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('semua-mapel')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'semua-mapel' ? MENU_THEMES.indigo.active : MENU_THEMES.indigo.inactive
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>Daftar 23 Mapel Terisi</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('hasil-kelompok')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'hasil-kelompok' ? MENU_THEMES.emerald.active : MENU_THEMES.emerald.inactive
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Hasil Kerja Kelompok</span>
          </button>
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* MODE 1: KATALOG 23 MAPEL */}
      {panelMode === 'semua-mapel' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <h4 className="text-sm font-bold text-navy-900">
              Katalog Tugas Kelompok Seluruh 23 Mata Pelajaran
            </h4>
            <p className="text-xs text-slate-500">
              Klik mata pelajaran untuk membuka panduan Tugas Proyek / Praktik dan Tugas Presentasi yang siap diterbitkan ke Ruang Murid.
            </p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {SUBJECT_NAMES.map((subject, idx) => {
              const theme = getMenuTheme(idx);
              const pubCount = publishedList.filter((p) => p.subjectName === subject).length;
              const isSelected = subject === selectedSubject;
              return (
                <button
                  key={subject}
                  type="button"
                  onClick={() => {
                    onChangeSubject(subject);
                    setPanelMode('kelola');
                  }}
                  className={`flex items-center justify-between rounded-lg border p-3 text-left transition-all cursor-pointer ${
                    isSelected ? theme.active : theme.inactive
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate text-xs font-bold">
                      {idx + 1}. {subject}
                    </p>
                    <p className={`mt-0.5 text-[11px] ${isSelected ? 'text-white/90' : 'opacity-80'}`}>
                      1 Proyek/Praktik + 1 Presentasi
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      isSelected
                        ? theme.activeBadge
                        : pubCount > 0
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white/80 text-slate-700'
                    }`}
                  >
                    {pubCount > 0 ? `${pubCount} Terbit` : 'Siap'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 2: HASIL KERJA KELOMPOK */}
      {panelMode === 'hasil-kelompok' && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div>
              <h4 className="text-sm font-bold text-navy-900">
                Rekap Laporan &amp; Hasil Kerja Kelompok — {selectedSubject}
              </h4>
              <p className="text-xs text-slate-500">
                Daftar kiriman laporan kelompok dari Ruang Murid beserta daftar anggota dan tautan karya/presentasi.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void loadSubmissions()}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingSubmissions ? 'animate-spin' : ''}`} />
                <span>Muat Ulang</span>
              </button>
              <button
                type="button"
                onClick={handleExportSubmissionsExcel}
                disabled={submissions.length === 0}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Unduh Excel</span>
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-2.5">Kelompok &amp; Ketua</th>
                  <th className="px-4 py-2.5">Kelas</th>
                  <th className="px-4 py-2.5">Jenis</th>
                  <th className="px-4 py-2.5">Tugas</th>
                  <th className="px-4 py-2.5">Ringkasan Hasil</th>
                  <th className="px-4 py-2.5">Tautan</th>
                  <th className="px-4 py-2.5">Waktu Kirim</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loadingSubmissions ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                      Memuat hasil kerja kelompok...
                    </td>
                  </tr>
                ) : submissions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                      Belum ada laporan tugas kelompok yang dikirim untuk mata pelajaran {selectedSubject}.
                    </td>
                  </tr>
                ) : (
                  submissions.map((s) => {
                    const safeUrl = getSafeHttpUrl(s.artifactUrl);
                    return (
                      <tr key={s.id} className="hover:bg-slate-50 align-top">
                        <td className="px-4 py-2.5">
                          <p className="font-bold text-navy-900">{s.groupName}</p>
                          <p className="text-[11px] text-slate-600">Ketua: {s.leaderName}</p>
                          {s.membersText && (
                            <p className="mt-0.5 max-w-[180px] truncate text-[10px] text-slate-500">
                              Anggota: {s.membersText}
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-2.5 font-medium">{s.className}</td>
                        <td className="px-4 py-2.5">
                          <span
                            className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-bold ${
                              s.category === 'proyek_praktik'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-violet-100 text-violet-800'
                            }`}
                          >
                            {s.category === 'proyek_praktik' ? 'Proyek/Praktik' : 'Presentasi'}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 max-w-[180px] truncate font-medium">
                          {s.taskTitle}
                        </td>
                        <td className="px-4 py-2.5 max-w-[220px] text-slate-600">
                          <p className="line-clamp-2">{s.summaryText || '-'}</p>
                        </td>
                        <td className="px-4 py-2.5">
                          {safeUrl ? (
                            <a
                              href={safeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded border border-sky-300 bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-800 hover:bg-sky-100"
                            >
                              <ExternalLink className="h-3 w-3" />
                              <span>Buka</span>
                            </a>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 text-slate-500 whitespace-nowrap">
                          {new Date(s.submittedAt).toLocaleString('id-ID')}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODE 3: KELOLA TUGAS KELOMPOK MAPEL */}
      {panelMode === 'kelola' && (
        <div className="space-y-4">
          {/* Toolbar Aksi */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => openNewForm(categoryFilter === 'presentasi' ? 'presentasi' : 'proyek_praktik')}
                className="inline-flex items-center gap-1.5 rounded-md border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Manual</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setImportChannel((prev) => (prev === 'impor' ? null : 'impor'));
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'impor' ? MENU_THEMES.emerald.active : MENU_THEMES.emerald.inactive
                }`}
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Impor Tugas</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setImportChannel((prev) => (prev === 'link' ? null : 'link'));
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'link' ? MENU_THEMES.sky.active : MENU_THEMES.sky.inactive
                }`}
              >
                <Link2 className="h-3.5 w-3.5" />
                <span>Link Tugas / Materi</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setImportChannel((prev) => (prev === 'foto' ? null : 'foto'));
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'foto' ? MENU_THEMES.violet.active : MENU_THEMES.violet.inactive
                }`}
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Foto Lembar / Buku</span>
              </button>
              <button
                type="button"
                onClick={handleResetLibrary}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Acuan</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5">
                <label className="text-[11px] font-semibold text-slate-600">Target Kelas:</label>
                <select
                  value={targetClass}
                  onChange={(e) => setTargetClass(e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                >
                  <option value="Semua Kelas">Semua Kelas (X1–XII10)</option>
                  <option value={selectedClass}>Kelas Saat Ini ({selectedClass})</option>
                  {CLASSROOM_NAMES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-1.5">
                <label className="text-[11px] font-semibold text-slate-600">Tenggat:</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs"
                />
              </div>
            </div>
          </div>

          {/* Panel Pembuat Otomatis (Impor / Link / Foto) */}
          {importChannel && (
            <TugasKelompokImportPanel
              channel={importChannel}
              onChangeChannel={setImportChannel}
              selectedSubject={selectedSubject}
              selectedGrade={selectedGrade}
              selectedSemester={selectedSemester}
              onSaveTask={handleSaveImportedTask}
              onClose={() => setImportChannel(null)}
            />
          )}

          {/* Form Tambah / Edit Manual */}
          {showForm && (
            <form
              onSubmit={handleSaveManualForm}
              className="rounded-xl border border-blue-200 bg-blue-50/40 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-navy-900">
                  {editingId ? 'Ubah Tugas Kelompok' : 'Tambah Tugas Kelompok Baru'} — {selectedSubject}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded p-1 text-slate-500 hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setDraftCategory('proyek_praktik')}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    draftCategory === 'proyek_praktik'
                      ? MENU_THEMES.amber.active
                      : MENU_THEMES.amber.inactive
                  }`}
                >
                  <Hammer className="h-3.5 w-3.5" />
                  <span>Tugas Proyek / Praktik</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDraftCategory('presentasi')}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    draftCategory === 'presentasi'
                      ? MENU_THEMES.violet.active
                      : MENU_THEMES.violet.inactive
                  }`}
                >
                  <Presentation className="h-3.5 w-3.5" />
                  <span>Tugas Presentasi</span>
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Judul Tugas Kelompok</label>
                  <input
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="Contoh: Proyek Mini Filter Air Sederhana"
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Semester</label>
                  <select
                    value={draftSemester}
                    onChange={(e) => setDraftSemester(e.target.value as 'Ganjil' | 'Genap')}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="Ganjil">Ganjil</option>
                    <option value="Genap">Genap</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Durasi</label>
                  <input
                    value={draftDuration}
                    onChange={(e) => setDraftDuration(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Ukuran Tim</label>
                  <input
                    value={draftGroupSize}
                    onChange={(e) => setDraftGroupSize(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Tujuan Tugas</label>
                <textarea
                  rows={2}
                  value={draftObjective}
                  onChange={(e) => setDraftObjective(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Alat, Bahan &amp; Media (1 baris per poin)
                  </label>
                  <textarea
                    rows={3}
                    value={draftTools}
                    onChange={(e) => setDraftTools(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Langkah Kerja Kelompok (1 baris per langkah)
                  </label>
                  <textarea
                    rows={3}
                    value={draftSteps}
                    onChange={(e) => setDraftSteps(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Produk / Hasil Akhir yang Dikumpulkan
                </label>
                <textarea
                  rows={2}
                  value={draftDeliverable}
                  onChange={(e) => setDraftDeliverable(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
                >
                  Simpan Tugas Kelompok
                </button>
              </div>
            </form>
          )}

          {/* Filter Jenis Tugas */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'semua', label: `Semua Jenis (${tasks.length})`, theme: MENU_THEMES.blue },
                {
                  id: 'proyek_praktik',
                  label: `Tugas Proyek / Praktik (${tasks.filter((t) => t.category === 'proyek_praktik').length})`,
                  theme: MENU_THEMES.amber,
                },
                {
                  id: 'presentasi',
                  label: `Tugas Presentasi (${tasks.filter((t) => t.category === 'presentasi').length})`,
                  theme: MENU_THEMES.violet,
                },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCategoryFilter(f.id)}
                className={`rounded-lg border px-3 py-1 text-xs font-semibold cursor-pointer ${
                  categoryFilter === f.id ? f.theme.active : f.theme.inactive
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Daftar Kartu Tugas + Pratinjau Lengkap */}
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-2.5">
              {filteredTasks.map((task) => {
                const pub = getPublishedItem(task.id);
                const isActive = activeTask?.id === task.id;
                const theme =
                  task.category === 'proyek_praktik'
                    ? MENU_THEMES.amber
                    : MENU_THEMES.violet;
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => setActiveId(task.id)}
                    className={`w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer space-y-1.5 ${
                      isActive ? theme.active : theme.inactive
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold opacity-95">
                        {task.category === 'proyek_praktik' ? (
                          <Hammer className="h-3 w-3" />
                        ) : (
                          <Presentation className="h-3 w-3" />
                        )}
                        {task.categoryLabel}
                      </span>
                      {pub && (
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                            isActive ? 'bg-white/25 text-white' : 'bg-emerald-600 text-white'
                          }`}
                        >
                          TERBIT
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold leading-snug">{task.title}</p>
                    <div
                      className={`flex flex-wrap items-center gap-2 text-[10px] ${
                        isActive ? 'text-white/90' : 'opacity-80'
                      }`}
                    >
                      <span>Sem {task.semester}</span>
                      <span>·</span>
                      <span>{task.durationLabel}</span>
                      <span>·</span>
                      <span>{task.groupSizeLabel}</span>
                      {task.isAiGenerated && (
                        <span className="inline-flex items-center gap-0.5 font-bold">
                          <Sparkles className="h-2.5 w-2.5" /> Otomatis
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8">
              {activeTask ? (
                <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold text-white ${
                            activeTask.category === 'proyek_praktik'
                              ? 'bg-amber-600'
                              : 'bg-violet-600'
                          }`}
                        >
                          {activeTask.category === 'proyek_praktik' ? (
                            <Hammer className="h-3 w-3" />
                          ) : (
                            <Presentation className="h-3 w-3" />
                          )}
                          {activeTask.categoryLabel}
                        </span>
                        <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-800">
                          {activeTask.fase} · Sem {activeTask.semester}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                          <Clock className="h-3 w-3" /> {activeTask.durationLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                          <Users className="h-3 w-3" /> {activeTask.groupSizeLabel}
                        </span>
                        {getPublishedItem(activeTask.id) && (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" />
                            Aktif di Ruang Murid ({getPublishedItem(activeTask.id)?.targetClass})
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-bold text-navy-900">{activeTask.title}</h4>
                      <p className="text-xs text-slate-600">{activeTask.objective}</p>
                    </div>
                  </div>

                  {/* Aksi Publikasi & Ekspor */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={publishingId === activeTask.id}
                        onClick={() => void handlePublishTask(activeTask)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                      >
                        {publishingId === activeTask.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Send className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {getPublishedItem(activeTask.id)
                            ? 'Perbarui di Ruang Murid'
                            : 'Publikasikan ke Ruang Murid'}
                        </span>
                      </button>

                      {getPublishedItem(activeTask.id) &&
                        (confirmUnpublishId === activeTask.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => void handleUnpublish(activeTask.id)}
                              className="rounded bg-rose-600 px-2.5 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                            >
                              Ya, Tarik
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmUnpublishId(null)}
                              className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmUnpublishId(activeTask.id)}
                            className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                          >
                            Tarik
                          </button>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditForm(activeTask)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Ubah</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExportDoc('word', activeTask)}
                        className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 cursor-pointer"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Word</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExportDoc('pdf', activeTask)}
                        className="inline-flex items-center gap-1 rounded-md border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>PDF</span>
                      </button>
                      {confirmDeleteId === activeTask.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDeleteTask(activeTask.id)}
                            className="rounded bg-rose-600 px-2 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                          >
                            Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded border border-slate-300 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(activeTask.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                          title="Hapus tugas kelompok"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Isi Lengkap Panduan Tugas */}
                  <div className="space-y-3 text-xs">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3.5">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-sky-900">
                          Alat, Bahan &amp; Media
                        </p>
                        <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-sky-950">
                          {activeTask.toolsAndMaterials.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3.5">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-900">
                          Produk / Hasil Akhir
                        </p>
                        <p className="mt-1.5 leading-relaxed text-emerald-950">
                          {activeTask.deliverable}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-800">
                        Langkah Kerja Kelompok
                      </p>
                      <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-slate-700">
                        {activeTask.steps.map((st, i) => (
                          <li key={i}>{st}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3.5 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-amber-900">
                        Pembagian Peran Anggota
                      </p>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {activeTask.roles.map((r, i) => (
                          <div
                            key={i}
                            className="rounded border border-amber-200 bg-white px-2.5 py-1.5"
                          >
                            <p className="font-bold text-amber-900">{r.role}</p>
                            <p className="text-[11px] text-slate-600">{r.responsibility}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg border border-violet-200 bg-violet-50/60 p-3.5 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-violet-900">
                        Rubrik Penilaian (Total Bobot{' '}
                        {activeTask.rubric.reduce((sum, rb) => sum + rb.weight, 0)}%)
                      </p>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-[11px]">
                          <thead>
                            <tr className="border-b border-violet-200 text-violet-900">
                              <th className="py-1 pr-2">Aspek Penilaian</th>
                              <th className="py-1 px-2 text-right">Bobot</th>
                              <th className="py-1 pl-2">Indikator Pencapaian</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-violet-100">
                            {activeTask.rubric.map((rb, i) => (
                              <tr key={i}>
                                <td className="py-1.5 pr-2 font-semibold text-violet-950">
                                  {rb.criterion}
                                </td>
                                <td className="py-1.5 px-2 text-right font-mono font-bold text-violet-800 whitespace-nowrap">
                                  {rb.weight}%
                                </td>
                                <td className="py-1.5 pl-2 text-slate-700">{rb.indicator}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-xs text-slate-500">
                  Belum ada tugas kelompok. Klik Tambah Manual, Impor Tugas, Link, atau Foto untuk membuat panduan baru.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
