import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Camera,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Globe,
  Link2,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY, SUBJECT_NAMES } from '../../lib/constants';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';
import { exportRowsToExcel } from '../../lib/tableExports';
import { MENU_THEMES, getMenuTheme } from '../../lib/menuColors';
import {
  formatBahanAjarForExport,
  getBahanAjarSummaryStats,
  getDefaultBahanAjarModules,
} from '../../lib/bahanAjarLibrary';
import {
  createBahanBacaan,
  fetchBahanAjarReadings,
  fetchPublishedBahanAjar,
  fileToBase64Payload,
  formatBahanBacaanFileSize,
  loadDraftBahanAjar,
  publishBahanAjar,
  resetDraftBahanAjar,
  saveDraftBahanAjar,
  triggerDirectFileDownload,
  unpublishBahanAjar,
  updateBahanBacaan,
} from '../../lib/bahanAjarStore';
import type {
  BahanAjarModule,
  BahanAjarPublishedItem,
  BahanAjarReadingRecord,
} from '../../lib/bahanAjarTypes';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { PkwuBookReaderView, PkwuCoverImage } from '../ui/PkwuBookReaderView';
import { BahanAjarImportPanel, type BahanAjarImportChannel } from './BahanAjarImportPanel';
import { RuangMuridBahanAjarPanel } from './RuangMuridBahanAjarPanel';

interface BahanAjarLibraryPanelProps {
  selectedSubject: string;
  onChangeSubject: (subject: string) => void;
  selectedGrade: 'X' | 'XI' | 'XII';
  selectedClass: string;
  selectedSemester: 'Ganjil' | 'Genap';
  user: AuthUser | null;
  refreshTrigger?: number;
}

type PanelMode = 'kelola' | 'semua-mapel' | 'progres-siswa';

export function BahanAjarLibraryPanel({
  selectedSubject,
  onChangeSubject,
  selectedGrade,
  selectedClass,
  selectedSemester,
  user,
  refreshTrigger,
}: BahanAjarLibraryPanelProps) {
  const [panelMode, setPanelMode] = useState<PanelMode>('kelola');
  const [previewAsStudent, setPreviewAsStudent] = useState(false);
  const [showBookShelf, setShowBookShelf] = useState(false);
  const [showReader, setShowReader] = useState(false);
  const [pkwuShelfGrade, setPkwuShelfGrade] = useState<'X' | 'XI' | 'XII'>(selectedGrade);
  const [pkwuShelfSemester, setPkwuShelfSemester] = useState<'Ganjil' | 'Genap'>(selectedSemester);
  const [modules, setModules] = useState<BahanAjarModule[]>(() =>
    loadDraftBahanAjar(selectedSubject),
  );
  const [activeId, setActiveId] = useState<string | null>(null);
  const readerRef = useRef<HTMLDivElement | null>(null);
  const [publishedList, setPublishedList] = useState<BahanAjarPublishedItem[]>([]);
  const [readings, setReadings] = useState<BahanAjarReadingRecord[]>([]);
  const [loadingReadings, setLoadingReadings] = useState(false);

  // Publikasi / Koleksi Tunggal bahan_bacaan
  const [targetClass, setTargetClass] = useState<string>('Semua Kelas');
  const [publishingId, setPublishingId] = useState<string | null>(null);
  const [confirmUnpublishId, setConfirmUnpublishId] = useState<string | null>(null);

  // Upload / Edit Buku File ke Koleksi Tunggal bahan_bacaan
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [editingUploadId, setEditingUploadId] = useState<string | null>(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadGrade, setUploadGrade] = useState<'X' | 'XI' | 'XII' | 'Semua'>(selectedGrade);
  const [uploadSemester, setUploadSemester] = useState<'Ganjil' | 'Genap'>(selectedSemester);
  const [uploadChapter, setUploadChapter] = useState('Bab 1');
  const [uploadTargetClass, setUploadTargetClass] = useState('Semua Kelas');
  const [uploadSummary, setUploadSummary] = useState('');
  const [uploadBodyText, setUploadBodyText] = useState('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadSubmitting, setUploadSubmitting] = useState(false);

  // Panel impor otomatis
  const [importChannel, setImportChannel] = useState<BahanAjarImportChannel | null>(null);

  // Form tambah / edit manual
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftChapter, setDraftChapter] = useState(`Bab Baru · Semester ${selectedSemester}`);
  const [draftSemester, setDraftSemester] = useState<'Ganjil' | 'Genap'>(selectedSemester);
  const [draftMinutes, setDraftMinutes] = useState(30);
  const [draftObjectives, setDraftObjectives] = useState('');
  const [draftSummary, setDraftSummary] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [draftExample, setDraftExample] = useState('');
  const [draftReflections, setDraftReflections] = useState('');
  const [draftTask, setDraftTask] = useState('');

  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
  } | null>(null);

  const stats = useMemo(() => getBahanAjarSummaryStats(), []);

  useEffect(() => {
    setPkwuShelfGrade(selectedGrade);
    setPkwuShelfSemester(selectedSemester);
  }, [selectedGrade, selectedSemester]);

  useEffect(() => {
    const next = loadDraftBahanAjar(selectedSubject);
    setModules(next);
    const matchingBook = next.find(
      (m) =>
        m.bookField &&
        (m.bookGrade || 'X') === selectedGrade &&
        m.semester === selectedSemester,
    );
    const fallbackGradeBook = next.find(
      (m) => m.bookField && (m.bookGrade || 'X') === selectedGrade,
    );
    setActiveId(matchingBook?.id || fallbackGradeBook?.id || next[0]?.id || null);
    setShowReader(false);
    setShowForm(false);
    setImportChannel(null);
    setEditingId(null);
  }, [selectedSubject, selectedGrade, selectedSemester]);

  const loadPublished = useCallback(async () => {
    const res = await fetchPublishedBahanAjar();
    setPublishedList(res.data || []);
  }, []);

  const loadReadings = useCallback(async () => {
    setLoadingReadings(true);
    try {
      const res = await fetchBahanAjarReadings({ subject: selectedSubject });
      setReadings(res.data || []);
    } finally {
      setLoadingReadings(false);
    }
  }, [selectedSubject]);

  useEffect(() => {
    void loadPublished();
  }, [loadPublished, refreshTrigger]);

  useEffect(() => {
    if (panelMode === 'progres-siswa') {
      void loadReadings();
    }
  }, [panelMode, loadReadings]);

  const defaultModuleIds = useMemo(
    () => new Set(getDefaultBahanAjarModules(selectedSubject).map((m) => m.id)),
    [selectedSubject],
  );

  const customModules = useMemo(
    () => modules.filter((m) => !defaultModuleIds.has(m.id) || !m.bookField),
    [modules, defaultModuleIds],
  );

  const activeModule = useMemo(
    () => modules.find((m) => m.id === activeId) || modules[0] || null,
    [modules, activeId],
  );

  function openBookInReader(bookId: string) {
    setActiveId(bookId);
    setShowReader(true);
    window.setTimeout(() => {
      readerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  function isModulePublished(modId: string): BahanAjarPublishedItem | undefined {
    return publishedList.find((p) => p.id === modId);
  }

  function openNewForm() {
    setImportChannel(null);
    setEditingId(null);
    setDraftTitle('');
    setDraftChapter(`Bab ${modules.length + 1} · Semester ${selectedSemester}`);
    setDraftSemester(selectedSemester);
    setDraftMinutes(30);
    setDraftObjectives('Memahami konsep utama materi ini.\nMenerapkan pengetahuan dalam kehidupan sehari-hari.');
    setDraftSummary('');
    setDraftBody('');
    setDraftExample('');
    setDraftReflections('Sebutkan satu hal baru yang Anda pahami dari bacaan ini!\nBagaimana penerapan materi ini di lingkungan sekolah?');
    setDraftTask('Tuliskan ringkasan 1 paragraf mengenai poin utama materi ini di buku catatan Anda.');
    setShowForm(true);
  }

  function openEditForm(mod: BahanAjarModule) {
    setImportChannel(null);
    setEditingId(mod.id);
    setDraftTitle(mod.title);
    setDraftChapter(mod.chapterLabel);
    setDraftSemester(mod.semester);
    setDraftMinutes(mod.estimatedMinutes);
    setDraftObjectives(mod.learningObjectives.join('\n'));
    setDraftSummary(mod.summary);
    setDraftBody(mod.sections.map((s) => `## ${s.heading}\n${s.body}`).join('\n\n'));
    setDraftExample(mod.workedExample || '');
    setDraftReflections(mod.reflectionQuestions.join('\n'));
    setDraftTask(mod.practiceTask);
    setShowForm(true);
  }

  function parseSectionsFromTextarea(raw: string): Array<{ heading: string; body: string }> {
    const blocks = raw
      .split(/\n{2,}/)
      .map((b) => b.trim())
      .filter(Boolean);
    if (blocks.length === 0) return [];
    return blocks.map((blk, idx) => {
      const lines = blk.split('\n');
      if (lines[0].startsWith('##')) {
        return {
          heading: lines[0].replace(/^#+\s*/, '').trim() || `Sub-Bab ${idx + 1}`,
          body: lines.slice(1).join('\n').trim() || blk,
        };
      }
      return {
        heading: `Bagian ${idx + 1}`,
        body: blk,
      };
    });
  }

  function handleSaveManualForm(e: React.FormEvent) {
    e.preventDefault();
    if (!draftTitle.trim() || !draftBody.trim()) {
      setNotice({ variant: 'warning', message: 'Judul dan uraian materi bacaan wajib diisi.' });
      return;
    }

    const sections = parseSectionsFromTextarea(draftBody);
    const existingMod = editingId ? modules.find((m) => m.id === editingId) : undefined;
    const built: BahanAjarModule = {
      id: editingId || `ba-manual-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subjectName: selectedSubject,
      chapterNumber: existingMod?.chapterNumber || modules.length + 1,
      chapterLabel: draftChapter.trim() || `Bab ${modules.length + 1}`,
      title: draftTitle.trim(),
      fase: selectedGrade === 'X' ? 'Fase E' : 'Fase F',
      semester: draftSemester,
      estimatedMinutes: Math.max(5, Math.min(180, draftMinutes || 30)),
      learningObjectives: draftObjectives.split('\n').map((s) => s.trim()).filter(Boolean),
      summary: draftSummary.trim() || sections[0]?.body.slice(0, 220) || draftTitle.trim(),
      sections: sections.map((sec, i) => ({
        ...sec,
        visualKey: existingMod?.sections[i]?.visualKey,
        highlights: existingMod?.sections[i]?.highlights,
        imageCaption: existingMod?.sections[i]?.imageCaption,
      })),
      keyConcepts: existingMod?.keyConcepts || [],
      workedExample: draftExample.trim() || undefined,
      reflectionQuestions: draftReflections.split('\n').map((s) => s.trim()).filter(Boolean),
      practiceTask: draftTask.trim() || 'Buat ringkasan singkat dari bacaan di atas.',
      sourceLabel: existingMod?.sourceLabel || 'Disusun Guru',
      bookField: existingMod?.bookField,
      bookGrade: existingMod?.bookGrade,
      bookTheme: existingMod?.bookTheme,
      bookSubtitle: existingMod?.bookSubtitle,
      coverKey: existingMod?.coverKey,
      coverImage: existingMod?.coverImage,
      illustration: existingMod?.illustration,
      sixMData: existingMod?.sixMData,
      productionSteps: existingMod?.productionSteps,
      packagingLevels: existingMod?.packagingLevels,
      hppData: existingMod?.hppData,
      marketingData: existingMod?.marketingData,
      swotData: existingMod?.swotData,
      reportChecklist: existingMod?.reportChecklist,
      artCards: existingMod?.artCards,
      econDiagram: existingMod?.econDiagram,
    };

    const next = editingId
      ? modules.map((m) => (m.id === editingId ? built : m))
      : [built, ...modules];
    setModules(next);
    setActiveId(built.id);
    setShowReader(true);
    saveDraftBahanAjar(selectedSubject, next);
    setShowForm(false);
    setEditingId(null);
    setNotice({
      variant: 'success',
      message: editingId
        ? 'Perubahan bahan ajar berhasil disimpan. Klik Perbarui di Ruang Murid bila modul sudah dipublikasikan.'
        : 'Bahan ajar baru berhasil ditambahkan ke daftar siap pakai.',
    });
  }

  function handleDeleteModule(id: string) {
    if (defaultModuleIds.has(id)) {
      setNotice({
        variant: 'info',
        message: 'Buku bacaan siswa yang sudah ada tidak dapat dihapus.',
      });
      return;
    }
    const next = modules.filter((m) => m.id !== id);
    setModules(next);
    saveDraftBahanAjar(selectedSubject, next);
    if (activeId === id) {
      setActiveId(next[0]?.id || null);
      setShowReader(false);
    }
    setNotice({ variant: 'info', message: 'Bahan ajar baru telah dihapus dari daftar mata pelajaran ini.' });
  }

  function handleResetLibrary() {
    const restored = resetDraftBahanAjar(selectedSubject);
    setModules(restored);
    setActiveId(restored[0]?.id || null);
    setNotice({
      variant: 'info',
      message: `Daftar bahan ajar ${selectedSubject} dikembalikan ke modul acuan standar siap pakai.`,
    });
  }

  async function handlePublishModule(mod: BahanAjarModule) {
    setPublishingId(mod.id);
    setNotice(null);
    try {
      const res = await publishBahanAjar({
        ...mod,
        gradeLevel: selectedGrade,
        targetClass,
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

  function openUploadNewForm() {
    setShowForm(false);
    setImportChannel(null);
    setEditingUploadId(null);
    setUploadTitle('');
    setUploadGrade(selectedGrade);
    setUploadSemester(selectedSemester);
    setUploadChapter(`Bab ${subjectCollection.length + 1}`);
    setUploadTargetClass(targetClass || 'Semua Kelas');
    setUploadSummary('');
    setUploadBodyText('');
    setUploadFile(null);
    setShowUploadForm(true);
  }

  function openUploadEditForm(item: BahanAjarPublishedItem) {
    setShowForm(false);
    setImportChannel(null);
    setEditingUploadId(item.id);
    setUploadTitle(item.title);
    setUploadGrade(item.gradeLevel || 'X');
    setUploadSemester(item.semester);
    setUploadChapter(item.chapterLabel || 'Bab 1');
    setUploadTargetClass(item.targetClass || 'Semua Kelas');
    setUploadSummary(item.summary || '');
    setUploadBodyText(
      (item.sections || []).map((s) => (s.heading ? `## ${s.heading}\n${s.body}` : s.body)).join('\n\n'),
    );
    setUploadFile(null);
    setShowUploadForm(true);
  }

  async function handleSubmitUploadForm(e: React.FormEvent) {
    e.preventDefault();
    if (!uploadTitle.trim()) {
      setNotice({ variant: 'warning', message: 'Judul buku/materi wajib diisi.' });
      return;
    }
    if (!editingUploadId && !uploadFile && !uploadBodyText.trim()) {
      setNotice({ variant: 'warning', message: 'Pilih file PDF/dokumen atau isi teks bacaan terlebih dahulu.' });
      return;
    }
    setUploadSubmitting(true);
    setNotice(null);
    try {
      const filePayload = uploadFile ? await fileToBase64Payload(uploadFile) : undefined;
      if (editingUploadId) {
        const res = await updateBahanBacaan(editingUploadId, {
          subjectName: selectedSubject,
          gradeLevel: uploadGrade,
          semester: uploadSemester,
          targetClass: uploadTargetClass,
          chapterLabel: uploadChapter.trim() || 'Bab 1',
          title: uploadTitle.trim(),
          summary: uploadSummary.trim(),
          bodyText: uploadBodyText.trim() || undefined,
          fileUpload: filePayload,
        });
        await loadPublished();
        setShowUploadForm(false);
        setEditingUploadId(null);
        setUploadFile(null);
        setNotice({ variant: 'success', message: res.message });
      } else {
        const res = await createBahanBacaan({
          subjectName: selectedSubject,
          gradeLevel: uploadGrade,
          semester: uploadSemester,
          targetClass: uploadTargetClass,
          chapterNumber: subjectCollection.length + 1,
          chapterLabel: uploadChapter.trim() || 'Bab 1',
          title: uploadTitle.trim(),
          summary: uploadSummary.trim(),
          bodyText: uploadBodyText.trim() || undefined,
          fileUpload: filePayload,
        });
        await loadPublished();
        setShowUploadForm(false);
        setUploadFile(null);
        setNotice({ variant: 'success', message: res.message });
      }
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan buku ke bahan_bacaan.',
      });
    } finally {
      setUploadSubmitting(false);
    }
  }

  async function handleUnpublish(id: string) {
    const res = await unpublishBahanAjar(id);
    setConfirmUnpublishId(null);
    await loadPublished();
    setNotice({ variant: res.ok ? 'info' : 'error', message: res.message });
  }

  const subjectCollection = useMemo(
    () => publishedList.filter((p) => p.subjectName === selectedSubject),
    [publishedList, selectedSubject],
  );

  async function handleSaveImportedModule(mod: BahanAjarModule, publishImmediately: boolean) {
    const next = [mod, ...modules];
    setModules(next);
    setActiveId(mod.id);
    setShowReader(true);
    saveDraftBahanAjar(selectedSubject, next);
    setImportChannel(null);

    if (publishImmediately) {
      await handlePublishModule(mod);
      return;
    }

    setNotice({
      variant: 'success',
      message: `Bahan ajar "${mod.title}" berhasil dibuat otomatis dan ditambahkan ke daftar ${selectedSubject}.`,
    });
  }

  function handleExportDoc(kind: 'word' | 'pdf', mod: BahanAjarModule) {
    const content = formatBahanAjarForExport(mod, {
      gradeLevel: selectedGrade,
      academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
      teacherName: user?.fullName,
      teacherNip: user?.nip || undefined,
    });
    const docTitle = `Bahan Ajar - ${mod.subjectName} - ${mod.title}`;
    const subtitle = `SMAN 2 Buay Bahuga · Kelas ${selectedGrade} · Semester ${mod.semester} · ${SCHOOL_IDENTITY.defaultAcademicYear}`;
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

  function handleExportReadingsExcel() {
    if (readings.length === 0) return;
    exportRowsToExcel(
      `Progres_Baca_${selectedSubject.replace(/\s+/g, '_')}.xlsx`,
      `Progres Baca ${selectedSubject}`,
      readings.map((r) => ({
        'Waktu Kirim': new Date(r.submittedAt).toLocaleString('id-ID'),
        'Nama Siswa': r.studentName,
        Kelas: r.className,
        NISN: r.nisn || '-',
        'Judul Bahan Ajar': r.moduleTitle,
        Semester: r.semester,
        'Jawaban Refleksi': (r.reflectionAnswers || []).filter(Boolean).join(' | ') || '-',
        'Tugas Mandiri': r.practiceResponse || '-',
      })),
    );
  }

  if (previewAsStudent) {
    return (
      <RuangMuridBahanAjarPanel
        user={null}
        selectedSubject={selectedSubject}
        isTeacherPreview
        onExitPreview={() => setPreviewAsStudent(false)}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Header Ringkasan */}
      <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50 via-white to-sky-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-teal-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Koleksi Tunggal bahan_bacaan · Ruang Guru &amp; Ruang Murid</span>
            </div>
            <h3 className="text-base font-bold text-navy-900 sm:text-lg">
              {selectedSubject} — Kelas {selectedGrade} (Semester {selectedSemester})
            </h3>
            <p className="max-w-2xl text-xs text-slate-600">
              Cukup <strong>1 penyimpanan tunggal</strong> (<code>bahan_bacaan</code>) tanpa duplikasi file. Upload, edit, atau hapus 1 buku di sini akan <strong>otomatis berubah di Ruang Murid</strong> dan langsung dapat diunduh siswa tanpa login Drive.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-teal-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-teal-700 tabular-nums">{stats.subjectCount}</p>
              <p className="text-[10px] font-semibold text-slate-600">Mapel Terisi</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-blue-700 tabular-nums">{stats.totalModules}</p>
              <p className="text-[10px] font-semibold text-slate-600">Buku Acuan</p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-emerald-700 tabular-nums">{publishedList.length}</p>
              <p className="text-[10px] font-semibold text-slate-600">Di bahan_bacaan</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-teal-200/60 pt-3">
          <button
            type="button"
            onClick={() => setPanelMode('kelola')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'kelola' ? MENU_THEMES.teal.active : MENU_THEMES.teal.inactive
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Kelola Bahan Ajar Mapel</span>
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
            onClick={() => setPanelMode('progres-siswa')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'progres-siswa' ? MENU_THEMES.emerald.active : MENU_THEMES.emerald.inactive
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Progres Baca &amp; Refleksi Siswa</span>
          </button>
          <button
            type="button"
            onClick={() => setPreviewAsStudent(true)}
            className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-indigo-700 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-800 cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Lihat Sebagai Murid</span>
          </button>
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* MODE 1: KATALOG 23 MAPEL */}
      {panelMode === 'semua-mapel' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <h4 className="text-sm font-bold text-navy-900">Katalog Bahan Ajar Seluruh 23 Mata Pelajaran</h4>
            <p className="text-xs text-slate-500">
              Klik mata pelajaran untuk membuka modul bacaan Semester Ganjil dan Genap yang sudah siap diterbitkan ke Ruang Murid.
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
                    <p className="truncate text-xs font-bold">{idx + 1}. {subject}</p>
                    <p className={`mt-0.5 text-[11px] ${isSelected ? 'text-white/90' : 'opacity-80'}`}>
                      {subject === 'Prakarya dan Kewirausahaan'
                        ? '24 buku bergambar (Kelas X–XII)'
                        : subject === 'Seni Budaya'
                          ? '24 buku bergambar (Kelas X–XII)'
                          : subject === 'Ekonomi'
                            ? '20 buku bergambar (Kelas X–XII)'
                            : subject === 'Bahasa Indonesia'
                              ? '21 buku bergambar (Kelas X–XII)'
                              : subject === 'Pendidikan Agama Islam'
                                ? '30 buku bergambar (Kelas X–XII)'
                                : subject === 'Pendidikan Pancasila/PKn'
                                  ? '18 buku bergambar (Kelas X–XII)'
                                  : subject === 'Fisika'
                                    ? '24 buku bergambar (Kelas X–XII)'
                                      : subject === 'Biologi'
                                        ? '21 buku bergambar (Kelas X–XII)'
                                        : '2 modul lengkap (Ganjil & Genap)'}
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

      {/* MODE 2: PROGRES BACA & REFLEKSI SISWA */}
      {panelMode === 'progres-siswa' && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div>
              <h4 className="text-sm font-bold text-navy-900">
                Rekap Progres Baca &amp; Refleksi Siswa — {selectedSubject}
              </h4>
              <p className="text-xs text-slate-500">
                Daftar siswa yang telah menyelesaikan bahan bacaan dan mengirim jawaban refleksi/tugas mandiri di Ruang Murid.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void loadReadings()}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingReadings ? 'animate-spin' : ''}`} />
                <span>Muat Ulang</span>
              </button>
              <button
                type="button"
                onClick={handleExportReadingsExcel}
                disabled={readings.length === 0}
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
                  <th className="px-4 py-2.5">Siswa</th>
                  <th className="px-4 py-2.5">Kelas</th>
                  <th className="px-4 py-2.5">Bahan Ajar</th>
                  <th className="px-4 py-2.5">Ringkasan Refleksi</th>
                  <th className="px-4 py-2.5">Waktu Kirim</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loadingReadings ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      Memuat progres baca siswa...
                    </td>
                  </tr>
                ) : readings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      Belum ada siswa yang mengirim refleksi bacaan untuk mata pelajaran {selectedSubject}.
                    </td>
                  </tr>
                ) : (
                  readings.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50">
                      <td className="px-4 py-2.5 font-semibold text-navy-900">
                        {r.studentName}
                        {r.nisn && <span className="ml-1 font-mono text-[10px] text-slate-500">({r.nisn})</span>}
                      </td>
                      <td className="px-4 py-2.5 font-medium">{r.className}</td>
                      <td className="px-4 py-2.5 max-w-[200px] truncate">{r.moduleTitle}</td>
                      <td className="px-4 py-2.5 max-w-[260px] truncate text-slate-600">
                        {(r.reflectionAnswers || []).filter(Boolean).join(' · ') || r.practiceResponse || 'Selesai dibaca'}
                      </td>
                      <td className="px-4 py-2.5 text-slate-500">
                        {new Date(r.submittedAt).toLocaleString('id-ID')}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODE 3: KELOLA BAHAN AJAR MAPEL */}
      {panelMode === 'kelola' && (
        <div className="space-y-4">
          {/* Toolbar Aksi */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={openNewForm}
                className="inline-flex items-center gap-1.5 rounded-md border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Manual</span>
              </button>
              <button
                type="button"
                onClick={openUploadNewForm}
                className="inline-flex items-center gap-1.5 rounded-md bg-rose-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-rose-700 cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Upload Buku / PDF</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setShowUploadForm(false);
                  setImportChannel((prev) => (prev === 'impor' ? null : 'impor'));
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'impor' ? MENU_THEMES.emerald.active : MENU_THEMES.emerald.inactive
                }`}
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Impor Bahan Ajar</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setShowUploadForm(false);
                  setImportChannel((prev) => (prev === 'link' ? null : 'link'));
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'link' ? MENU_THEMES.sky.active : MENU_THEMES.sky.inactive
                }`}
              >
                <Link2 className="h-3.5 w-3.5" />
                <span>Link Materi / Soal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setShowUploadForm(false);
                  setImportChannel((prev) => (prev === 'foto' ? null : 'foto'));
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'foto' ? MENU_THEMES.violet.active : MENU_THEMES.violet.inactive
                }`}
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Foto Buku / Catatan</span>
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

            <div className="flex items-center gap-2">
              <label className="text-[11px] font-semibold text-slate-600">Target Kelas:</label>
              <select
                value={targetClass}
                onChange={(e) => setTargetClass(e.target.value)}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              >
                <option value="Semua Kelas">Semua Kelas (X1–XII10)</option>
                <option value={selectedClass}>Kelas Saat Ini ({selectedClass})</option>
                {CLASSROOM_NAMES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Form Upload / Edit Buku PDF ke Koleksi Tunggal bahan_bacaan */}
          {showUploadForm && (
            <form
              onSubmit={handleSubmitUploadForm}
              className="rounded-xl border-2 border-rose-200 bg-rose-50/40 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-navy-900">
                  {editingUploadId ? 'Edit Buku di bahan_bacaan' : 'Upload Buku / PDF Baru ke bahan_bacaan'} — {selectedSubject}
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    setShowUploadForm(false);
                    setEditingUploadId(null);
                  }}
                  className="rounded p-1 text-slate-500 hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600">
                File disimpan <strong>1 kali saja</strong> di koleksi <code>bahan_bacaan</code> dan otomatis muncul di Ruang Murid untuk langsung dibaca &amp; diunduh tanpa login Drive.
              </p>
              <div className="grid gap-3 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Judul Buku / Materi</label>
                  <input
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    placeholder="Contoh: Modul Sel & Transpor Membran (PDF)"
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Kelas</label>
                  <select
                    value={uploadGrade}
                    onChange={(e) => setUploadGrade(e.target.value as 'X' | 'XI' | 'XII' | 'Semua')}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="X">Kelas X</option>
                    <option value="XI">Kelas XI</option>
                    <option value="XII">Kelas XII</option>
                    <option value="Semua">Semua Kelas</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Semester</label>
                  <select
                    value={uploadSemester}
                    onChange={(e) => setUploadSemester(e.target.value as 'Ganjil' | 'Genap')}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="Ganjil">Ganjil</option>
                    <option value="Genap">Genap</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Label Bab</label>
                  <input
                    value={uploadChapter}
                    onChange={(e) => setUploadChapter(e.target.value)}
                    placeholder="Bab 1"
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Pilih File Buku (PDF, DOC/DOCX, PPT/PPTX, TXT, Gambar — maks 10 MB)
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.webp"
                    onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs file:mr-2 file:rounded file:border-0 file:bg-rose-600 file:px-2.5 file:py-1 file:text-xs file:font-semibold file:text-white"
                  />
                  {uploadFile && (
                    <p className="mt-1 text-[11px] font-medium text-emerald-700">
                      Dipilih: {uploadFile.name} ({formatBahanBacaanFileSize(uploadFile.size)})
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Target Rombel</label>
                  <select
                    value={uploadTargetClass}
                    onChange={(e) => setUploadTargetClass(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="Semua Kelas">Semua Kelas (X1–XII10)</option>
                    {CLASSROOM_NAMES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Ringkasan Singkat</label>
                <input
                  value={uploadSummary}
                  onChange={(e) => setUploadSummary(e.target.value)}
                  placeholder="Penjelasan singkat isi buku untuk memudahkan siswa..."
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Isi Teks Tambahan (Opsional)</label>
                <textarea
                  rows={3}
                  value={uploadBodyText}
                  onChange={(e) => setUploadBodyText(e.target.value)}
                  placeholder="Isi ringkas atau catatan guru yang tampil langsung saat siswa membuka buku..."
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowUploadForm(false);
                    setEditingUploadId(null);
                  }}
                  className="rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={uploadSubmitting}
                  className="inline-flex items-center gap-1.5 rounded-md bg-rose-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-rose-700 disabled:opacity-60 cursor-pointer"
                >
                  {uploadSubmitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                  <span>{editingUploadId ? 'Simpan Perubahan' : 'Simpan ke bahan_bacaan'}</span>
                </button>
              </div>
            </form>
          )}

          {/* Koleksi Tunggal bahan_bacaan yang Sedang Tayang di Ruang Murid */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-900">
                  Koleksi Tersimpan di <code>bahan_bacaan</code> — {selectedSubject} ({subjectCollection.length} buku)
                </h4>
                <p className="text-[11px] text-emerald-800">
                  Data di bawah ini <strong>langsung identik</strong> dengan yang tampil di Ruang Murid. Hapus di sini otomatis hilang di Ruang Murid.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void loadPublished()}
                className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Segarkan</span>
              </button>
            </div>
            {subjectCollection.length === 0 ? (
              <p className="rounded-lg border border-dashed border-emerald-300 bg-white/70 px-3 py-3 text-xs text-slate-600">
                Belum ada file atau buku khusus yang diunggah ke <code>bahan_bacaan</code> untuk {selectedSubject}. Klik <strong>Upload Buku / PDF</strong> atau pilih buku di bawah untuk langsung menyimpannya ke koleksi tunggal.
              </p>
            ) : (
              <div className="grid gap-2 md:grid-cols-2">
                {subjectCollection.map((item) => {
                  const isBuiltInItem = defaultModuleIds.has(item.id);
                  const canOpenPreview = Boolean(item.sections?.length);
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-2 rounded-lg border border-emerald-200 bg-white p-3"
                    >
                      <button
                        type="button"
                        disabled={!canOpenPreview}
                        onClick={() => {
                          if (!canOpenPreview) return;
                          const matched = modules.find((m) => m.id === item.id);
                          if (matched) {
                            openBookInReader(matched.id);
                          } else {
                            const tempMod: BahanAjarModule = {
                              ...item,
                              chapterNumber: item.chapterNumber || 1,
                              chapterLabel: item.chapterLabel || 'Bab 1',
                              fase: item.fase || (selectedGrade === 'X' ? 'Fase E' : 'Fase F'),
                              estimatedMinutes: item.estimatedMinutes || 20,
                              learningObjectives: item.learningObjectives || [],
                              reflectionQuestions: item.reflectionQuestions || [],
                              keyConcepts: item.keyConcepts || [],
                              practiceTask: item.practiceTask || '',
                              sourceLabel: item.sourceLabel || 'Tersimpan di bahan_bacaan',
                            };
                            setModules((prev) => (prev.some((m) => m.id === tempMod.id) ? prev : [tempMod, ...prev]));
                            openBookInReader(tempMod.id);
                          }
                        }}
                        className={`space-y-1 text-left ${canOpenPreview ? 'cursor-pointer hover:opacity-85' : 'cursor-default'}`}
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                            Kelas {item.gradeLevel || item.bookGrade || 'Semua'}
                          </span>
                          <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-800">
                            {item.semester}
                          </span>
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                            {item.chapterLabel}
                          </span>
                          {item.hasDirectFile && item.fileName && (
                            <span className="inline-flex items-center gap-1 rounded bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-700">
                              <FileText className="h-3 w-3" />
                              <span>{formatBahanBacaanFileSize(item.fileSize) || 'File'}</span>
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-navy-900">{item.title}</p>
                        <p className="line-clamp-1 text-[11px] text-slate-600">{item.summary}</p>
                      </button>
                      <div className="flex flex-wrap items-center justify-end gap-1.5 border-t border-slate-100 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (item.hasDirectFile) {
                              triggerDirectFileDownload(item);
                            } else {
                              handleExportDoc('pdf', item);
                            }
                          }}
                          className="inline-flex items-center gap-1 rounded border border-rose-300 bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-800 hover:bg-rose-100 cursor-pointer"
                        >
                          <Download className="h-3 w-3" />
                          <span>Unduh</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openUploadEditForm(item)}
                          className="inline-flex items-center gap-1 rounded border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 hover:bg-amber-100 cursor-pointer"
                        >
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        {!isBuiltInItem && (
                          confirmUnpublishId === item.id ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => void handleUnpublish(item.id)}
                                className="rounded bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                              >
                                Ya, Hapus
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmUnpublishId(null)}
                                className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] text-slate-600 cursor-pointer"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmUnpublishId(item.id)}
                              className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-bold text-red-700 hover:bg-red-100 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Hapus</span>
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Panel Pembuat Otomatis */}
          {importChannel && (
            <BahanAjarImportPanel
              channel={importChannel}
              onChangeChannel={setImportChannel}
              selectedSubject={selectedSubject}
              selectedGrade={selectedGrade}
              selectedSemester={selectedSemester}
              onSaveModule={handleSaveImportedModule}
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
                  {editingId ? 'Ubah Bahan Ajar' : 'Tambah Bahan Ajar Baru'} — {selectedSubject}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded p-1 text-slate-500 hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Judul Bahan Ajar</label>
                  <input
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="Contoh: Memahami Struktur Teks Eksposisi"
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Label Bab</label>
                  <input
                    value={draftChapter}
                    onChange={(e) => setDraftChapter(e.target.value)}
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
                <div className="sm:col-span-1">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Menit</label>
                  <input
                    type="number"
                    min={5}
                    max={180}
                    value={draftMinutes}
                    onChange={(e) => setDraftMinutes(Number(e.target.value) || 30)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Ringkasan / Pengantar</label>
                <textarea
                  rows={2}
                  value={draftSummary}
                  onChange={(e) => setDraftSummary(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Uraian Materi Bacaan (pisahkan sub-bab dengan baris kosong; awali judul sub-bab dengan ##)
                </label>
                <textarea
                  rows={6}
                  value={draftBody}
                  onChange={(e) => setDraftBody(e.target.value)}
                  placeholder="## 1. Pengertian Utama&#10;Tuliskan uraian materi lengkap yang mudah dipahami siswa...&#10;&#10;## 2. Langkah Penerapan&#10;Tuliskan contoh dan penjelasannya..."
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Tujuan Pembelajaran (1 baris per poin)</label>
                  <textarea
                    rows={2}
                    value={draftObjectives}
                    onChange={(e) => setDraftObjectives(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Contoh Penerapan / Pembahasan</label>
                  <textarea
                    rows={2}
                    value={draftExample}
                    onChange={(e) => setDraftExample(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Pertanyaan Refleksi (1 baris per soal)</label>
                  <textarea
                    rows={2}
                    value={draftReflections}
                    onChange={(e) => setDraftReflections(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Tugas Mandiri Siswa</label>
                  <textarea
                    rows={2}
                    value={draftTask}
                    onChange={(e) => setDraftTask(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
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
                  Simpan Bahan Ajar
                </button>
              </div>
            </form>
          )}

          {/* Rak Buku Bacaan Bergambar (Dapat Ditampilkan / Disembunyikan) */}
          {modules.some((m) => Boolean(m.bookField)) && (() => {
              const allBooks = modules.filter((m) => Boolean(m.bookField));
              const availableGrades = (['X', 'XI', 'XII'] as const).filter((g) =>
                allBooks.some((b) => (b.bookGrade || 'X') === g),
              );
              const effectiveGrade = availableGrades.includes(pkwuShelfGrade)
                ? pkwuShelfGrade
                : availableGrades[0] || 'XII';
              const gradeBooks = allBooks.filter((b) => (b.bookGrade || 'X') === effectiveGrade);
              const ganjilCount = gradeBooks.filter((b) => b.semester === 'Ganjil').length;
              const genapCount = gradeBooks.filter((b) => b.semester === 'Genap').length;
              const effectiveSemester: 'Ganjil' | 'Genap' =
                (pkwuShelfSemester === 'Ganjil' ? ganjilCount : genapCount) > 0
                  ? pkwuShelfSemester
                  : ganjilCount > 0
                    ? 'Ganjil'
                    : 'Genap';
              const visibleBooks = gradeBooks.filter((b) => b.semester === effectiveSemester);
              const isArtShelf = selectedSubject === 'Seni Budaya';
              const isEconShelf = selectedSubject === 'Ekonomi';
              const isPkwuShelf = selectedSubject === 'Prakarya dan Kewirausahaan';
              const shelfHeading = isArtShelf
                ? 'Seri Buku Bacaan Bergambar — 4 Cabang Seni Budaya'
                : isPkwuShelf
                  ? 'Seri Buku Bacaan Bergambar — 4 Bidang Prakarya & Kewirausahaan'
                  : isEconShelf
                    ? `Seri Buku Bacaan Bergambar — Ekonomi (${allBooks.length} Buku)`
                    : `Seri Buku Bacaan Bergambar — ${selectedSubject} (${allBooks.length} Buku)`;
              return (
                <div className="rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50/70 via-white to-emerald-50/60 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="inline-flex items-center gap-1.5 rounded bg-amber-600 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wide">
                        <Sparkles className="h-3 w-3" />
                        <span>
                          Seri Buku Bacaan Bergambar
                          {showBookShelf ? ` · Kelas ${effectiveGrade} · Semester ${effectiveSemester}` : ` · ${allBooks.length} Buku Tersedia`}
                        </span>
                      </p>
                      <h4 className="mt-1 text-sm font-bold text-slate-900">
                        {shelfHeading}
                      </h4>
                      <p className="text-[11px] text-slate-600">
                        {showBookShelf
                          ? 'Klik langsung gambar atau judul buku di bawah untuk membuka dan membaca isinya.'
                          : 'Klik tombol Tampilkan untuk melihat daftar gambar buku bacaan siswa.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowBookShelf((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                        showBookShelf
                          ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          : 'border-amber-600 bg-amber-600 text-white hover:bg-amber-700 shadow-xs'
                      }`}
                    >
                      {showBookShelf ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Sembunyikan</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Tampilkan</span>
                        </>
                      )}
                    </button>
                  </div>

                  {showBookShelf && (
                    <div className="space-y-3 border-t border-amber-200/70 pt-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {availableGrades.map((grd) => {
                          const isActiveGrd = effectiveGrade === grd;
                          const totalInGrd = allBooks.filter((b) => (b.bookGrade || 'X') === grd).length;
                          return (
                            <button
                              key={grd}
                              type="button"
                              onClick={() => {
                                setPkwuShelfGrade(grd);
                                const firstInGrd = allBooks.filter((b) => (b.bookGrade || 'X') === grd);
                                const preferred =
                                  firstInGrd.find((b) => b.semester === pkwuShelfSemester) || firstInGrd[0];
                                if (preferred) {
                                  setPkwuShelfSemester(preferred.semester);
                                  setActiveId(preferred.id);
                                }
                              }}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                                isActiveGrd
                                  ? 'border-slate-900 bg-slate-900 text-white'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              Kelas {grd} ({totalInGrd})
                            </button>
                          );
                        })}
                        <span className="mx-0.5 h-5 w-px bg-slate-300" />
                        {(['Ganjil', 'Genap'] as const).map((sem) => {
                          const isActiveSem = pkwuShelfSemester === sem;
                          const count = sem === 'Ganjil' ? ganjilCount : genapCount;
                          if (count === 0) return null;
                          return (
                            <button
                              key={sem}
                              type="button"
                              onClick={() => {
                                setPkwuShelfSemester(sem);
                                const firstInSem = gradeBooks.find((b) => b.semester === sem);
                                if (firstInSem) setActiveId(firstInSem.id);
                              }}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                                isActiveSem
                                  ? 'border-emerald-700 bg-emerald-700 text-white'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              Semester {sem} ({count} Buku)
                            </button>
                          );
                        })}
                      </div>

                      <div
                        className={`grid gap-3 sm:grid-cols-2 ${
                          visibleBooks.length === 3 || visibleBooks.length === 5 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                        }`}
                      >
                        {visibleBooks.map((book) => {
                          const pub = isModulePublished(book.id);
                          const isActive = showReader && activeModule?.id === book.id;
                          return (
                            <button
                              key={book.id}
                              type="button"
                              onClick={() => openBookInReader(book.id)}
                              className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                                isActive
                                  ? 'border-emerald-600 ring-2 ring-emerald-500/30 bg-white shadow-sm'
                                  : 'border-slate-200 bg-white hover:border-amber-400 hover:shadow-sm'
                              }`}
                            >
                              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                                <PkwuCoverImage
                                  coverKey={book.coverKey}
                                  coverImage={book.coverImage}
                                  illustration={book.illustration}
                                  field={book.bookField}
                                  alt={`Sampul buku ${book.bookField} Kelas ${book.bookGrade || 'X'} Semester ${book.semester}: ${book.title}`}
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <span className="absolute left-2 top-2 rounded bg-slate-900/80 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                                  {book.bookField} · {book.bookGrade || 'X'}
                                </span>
                                {pub && (
                                  <span className="absolute right-2 top-2 rounded bg-emerald-600 px-1.5 py-0.5 text-[9px] font-bold text-white">
                                    TERBIT
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-1 flex-col justify-between p-3 space-y-1.5">
                                <div>
                                  <p className="text-[10px] font-semibold text-amber-800 line-clamp-1">
                                    {book.bookTheme}
                                  </p>
                                  <p className="mt-0.5 text-xs font-bold leading-snug text-slate-900 group-hover:text-teal-700 line-clamp-2">
                                    {book.title}
                                  </p>
                                </div>
                                <div className="flex items-center justify-between gap-2 text-[10px] font-medium text-slate-500">
                                  <span>Kelas {book.bookGrade || 'X'} · {book.semester} · ±{book.estimatedMinutes} mnt</span>
                                  <span className="font-bold text-teal-700 group-hover:underline">Buka</span>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

          {/* Bahan Ajar Tambahan / Baru Dibuat (Non-Seri Bergambar atau Buatan Guru) */}
          {customModules.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-navy-900">
                    Bahan Ajar Tambahan &amp; Baru Dibuat ({customModules.length})
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Klik kartu untuk membuka isi bacaan. Tombol hapus tersedia khusus untuk bahan ajar yang baru dibuat.
                  </p>
                </div>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {customModules.map((mod, idx) => {
                  const pub = isModulePublished(mod.id);
                  const isActive = showReader && activeModule?.id === mod.id;
                  const isBuiltIn = defaultModuleIds.has(mod.id);
                  const theme = getMenuTheme(idx + 1);
                  return (
                    <div
                      key={mod.id}
                      className={`flex flex-col justify-between rounded-xl border p-3 transition-all ${
                        isActive ? theme.active : 'border-slate-200 bg-slate-50/70 hover:border-teal-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => openBookInReader(mod.id)}
                        className="w-full space-y-1 text-left cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[10px] font-bold ${isActive ? 'opacity-90' : 'text-teal-700'}`}>
                            {mod.chapterLabel}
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
                        <p className="text-xs font-bold leading-snug line-clamp-2">{mod.title}</p>
                        <p className={`text-[10px] ${isActive ? 'text-white/90' : 'text-slate-500'}`}>
                          {mod.semester} · ±{mod.estimatedMinutes} mnt
                        </p>
                      </button>
                      {!isBuiltIn && (
                        <div className={`mt-2 flex justify-end border-t pt-2 ${isActive ? 'border-white/20' : 'border-slate-200'}`}>
                          <button
                            type="button"
                            onClick={() => handleDeleteModule(mod.id)}
                            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[10px] font-bold cursor-pointer ${
                              isActive
                                ? 'bg-white/20 text-white hover:bg-white/30'
                                : 'border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
                            }`}
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Pembaca Buku Penuh (Tampil saat guru mengklik gambar/judul buku) */}
          {showReader && activeModule && (
            <div ref={readerRef} className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 scroll-mt-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-teal-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      {activeModule.chapterLabel}
                    </span>
                    <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-800">
                      {activeModule.fase}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                      <Clock className="h-3 w-3" /> ±{activeModule.estimatedMinutes} menit baca
                    </span>
                    {isModulePublished(activeModule.id) && (
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        <CheckCircle2 className="h-3 w-3" />
                        Aktif di Ruang Murid ({isModulePublished(activeModule.id)?.targetClass})
                      </span>
                    )}
                  </div>
                  <h4 className="text-base font-bold text-navy-900">{activeModule.title}</h4>
                  <p className="text-xs text-slate-600">{activeModule.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowReader(false)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Tutup Buku</span>
                </button>
              </div>

              {/* Aksi Publikasi & Ekspor */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={publishingId === activeModule.id}
                    onClick={() => void handlePublishModule(activeModule)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                  >
                    {publishingId === activeModule.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Send className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {isModulePublished(activeModule.id)
                        ? 'Perbarui di Ruang Murid'
                        : 'Publikasikan ke Ruang Murid'}
                    </span>
                  </button>

                  {isModulePublished(activeModule.id) && (
                    confirmUnpublishId === activeModule.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => void handleUnpublish(activeModule.id)}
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
                        onClick={() => setConfirmUnpublishId(activeModule.id)}
                        className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                      >
                        Tarik
                      </button>
                    )
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditForm(activeModule)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Ubah</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportDoc('word', activeModule)}
                    className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Word</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportDoc('pdf', activeModule)}
                    className="inline-flex items-center gap-1 rounded-md border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </button>
                  {!defaultModuleIds.has(activeModule.id) && (
                    <button
                      type="button"
                      onClick={() => handleDeleteModule(activeModule.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                      title="Hapus bahan ajar baru"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Isi Pratinjau Bahan Bacaan */}
              {activeModule.bookField ? (
                <PkwuBookReaderView module={activeModule} />
              ) : (
                <div className="space-y-3 text-sm">
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-900">Tujuan Pembelajaran</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs text-emerald-950">
                      {activeModule.learningObjectives.map((obj, i) => (
                        <li key={i}>{obj}</li>
                      ))}
                    </ul>
                  </div>

                  {activeModule.sections.map((sec, i) => (
                    <div key={i} className="space-y-1">
                      <h5 className="text-sm font-bold text-navy-900">{sec.heading}</h5>
                      <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line">{sec.body}</p>
                    </div>
                  ))}

                  {activeModule.keyConcepts.length > 0 && (
                    <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3.5 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-sky-900">Istilah &amp; Konsep Kunci</p>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {activeModule.keyConcepts.map((kc, i) => (
                          <div key={i} className="rounded border border-sky-200 bg-white px-2.5 py-1.5 text-xs">
                            <strong className="text-sky-900">{kc.term}:</strong> {kc.definition}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeModule.workedExample && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-amber-900">Contoh Penerapan / Pembahasan</p>
                      <p className="mt-1 text-xs leading-relaxed text-amber-950 whitespace-pre-line">{activeModule.workedExample}</p>
                    </div>
                  )}

                  <div className="rounded-lg border border-violet-200 bg-violet-50/60 p-3.5 space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-violet-900">Refleksi &amp; Tugas Mandiri Siswa</p>
                    <ol className="list-decimal pl-5 text-xs text-violet-950 space-y-0.5">
                      {activeModule.reflectionQuestions.map((q, i) => (
                        <li key={i}>{q}</li>
                      ))}
                    </ol>
                    <p className="pt-1 text-xs text-violet-950">
                      <strong>Tugas Mandiri:</strong> {activeModule.practiceTask}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
