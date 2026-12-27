import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Camera,
  CheckCircle2,
  ClipboardCheck,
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
  Users,
  X,
} from 'lucide-react';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY, SUBJECT_NAMES } from '../../lib/constants';
import { MENU_THEMES, getMenuTheme } from '../../lib/menuColors';
import { BankSoalImportPanel, type BankSoalImportChannel } from './BankSoalImportPanel';
import { BankSoalAiGeneratorPanel } from './BankSoalAiGeneratorPanel';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';
import { exportRowsToExcel } from '../../lib/tableExports';
import {
  BANK_SOAL_PRESET_META,
  formatPacketForExport,
  getBankSoalSummaryStats,
  getPresetMeta,
} from '../../lib/bankSoalLibrary';
import {
  fetchPublishedPackets,
  fetchSubmissionsForTeacher,
  formatTargetClassesLabel,
  loadDraftQuestions,
  publishBankSoalPacket,
  resetDraftToLibrary,
  saveDraftQuestions,
  unpublishBankSoalPacket,
} from '../../lib/bankSoalStore';
import type {
  BankSoalDifficulty,
  BankSoalOptionKey,
  BankSoalPresetId,
  BankSoalPublicPacket,
  BankSoalQuestion,
  BankSoalSubmissionRecord,
} from '../../lib/bankSoalTypes';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface BankSoalLibraryPanelProps {
  selectedSubject: string;
  onChangeSubject: (subject: string) => void;
  selectedGrade: 'X' | 'XI' | 'XII';
  selectedClass: string;
  selectedSemester: 'Ganjil' | 'Genap';
  presetId: BankSoalPresetId;
  onChangePreset: (presetId: BankSoalPresetId) => void;
  user: AuthUser | null;
}

type PanelMode = 'paket' | 'semua-mapel' | 'hasil-siswa';

const OPTION_KEYS: BankSoalOptionKey[] = ['A', 'B', 'C', 'D', 'E'];

export function BankSoalLibraryPanel({
  selectedSubject,
  onChangeSubject,
  selectedGrade,
  selectedClass,
  selectedSemester,
  presetId,
  onChangePreset,
  user,
}: BankSoalLibraryPanelProps) {
  const [panelMode, setPanelMode] = useState<PanelMode>('paket');
  const [questions, setQuestions] = useState<BankSoalQuestion[]>(() =>
    loadDraftQuestions(selectedSubject, presetId),
  );
  const [showKeys, setShowKeys] = useState(true);
  const [publishedList, setPublishedList] = useState<BankSoalPublicPacket[]>([]);
  const [submissions, setSubmissions] = useState<BankSoalSubmissionRecord[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(false);

  // Pengaturan publikasi ke Ruang Murid
  const presetMeta = useMemo(() => getPresetMeta(presetId), [presetId]);
  const [selectedTargetClasses, setSelectedTargetClasses] = useState<string[]>(() => [...CLASSROOM_NAMES]);
  const [showClassChecklist, setShowClassChecklist] = useState(true);
  const [durationMinutes, setDurationMinutes] = useState<number>(presetMeta.defaultDurationMinutes);
  const [kktp, setKktp] = useState<number>(presetMeta.defaultKktp);
  const [showExpAfter, setShowExpAfter] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [confirmUnpublishId, setConfirmUnpublishId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ variant: 'success' | 'warning' | 'error' | 'info'; message: string } | null>(null);

  // Tambah / Edit soal manual
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAiGenerator, setShowAiGenerator] = useState(false);
  const [importChannel, setImportChannel] = useState<BankSoalImportChannel | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftType, setDraftType] = useState<'PG' | 'Uraian'>('PG');
  const [draftDifficulty, setDraftDifficulty] = useState<BankSoalDifficulty>('Sedang');
  const [draftTopic, setDraftTopic] = useState('Materi Esensial');
  const [draftText, setDraftText] = useState('');
  const [draftOptions, setDraftOptions] = useState<Record<BankSoalOptionKey, string>>({
    A: '',
    B: '',
    C: '',
    D: '',
    E: '',
  });
  const [draftCorrect, setDraftCorrect] = useState<BankSoalOptionKey>('A');
  const [draftExplanation, setDraftExplanation] = useState('');
  const [draftModelAnswer, setDraftModelAnswer] = useState('');
  const [draftRubric, setDraftRubric] = useState('');

  const stats = useMemo(() => getBankSoalSummaryStats(), []);

  useEffect(() => {
    setQuestions(loadDraftQuestions(selectedSubject, presetId));
    setDurationMinutes(getPresetMeta(presetId).defaultDurationMinutes);
    setKktp(getPresetMeta(presetId).defaultKktp);
    setShowAddForm(false);
    setShowAiGenerator(false);
    setImportChannel(null);
    setEditingId(null);
  }, [selectedSubject, presetId]);

  const loadPublished = useCallback(async () => {
    const res = await fetchPublishedPackets();
    setPublishedList(res.data || []);
  }, []);

  const loadSubmissions = useCallback(async () => {
    setLoadingSubs(true);
    try {
      const res = await fetchSubmissionsForTeacher({ subject: selectedSubject });
      setSubmissions(res.data || []);
    } finally {
      setLoadingSubs(false);
    }
  }, [selectedSubject]);

  useEffect(() => {
    void loadPublished();
  }, [loadPublished]);

  useEffect(() => {
    if (panelMode === 'hasil-siswa') {
      void loadSubmissions();
    }
  }, [panelMode, loadSubmissions]);

  const activePublishedPacket = useMemo(
    () =>
      publishedList.find(
        (p) =>
          p.subjectName === selectedSubject &&
          p.presetId === presetId &&
          p.gradeLevel === selectedGrade,
      ) || publishedList.find((p) => p.subjectName === selectedSubject && p.presetId === presetId),
    [publishedList, selectedSubject, presetId, selectedGrade],
  );

  const pgCount = useMemo(() => questions.filter((q) => q.type === 'PG').length, [questions]);
  const uraianCount = useMemo(() => questions.filter((q) => q.type === 'Uraian').length, [questions]);

  const effectiveSemester: 'Ganjil' | 'Genap' =
    presetMeta.defaultSemester === 'Otomatis' ? selectedSemester : presetMeta.defaultSemester;

  function openNewQuestionForm() {
    setEditingId(null);
    setDraftType(presetId === 'remedial' || presetId === 'pengayaan' ? 'Uraian' : 'PG');
    setDraftDifficulty('Sedang');
    setDraftTopic(questions[0]?.topic || 'Materi Esensial');
    setDraftText('');
    setDraftOptions({ A: '', B: '', C: '', D: '', E: '' });
    setDraftCorrect('A');
    setDraftExplanation('');
    setDraftModelAnswer('');
    setDraftRubric('Ketepatan konsep (60%), kejelasan dan contoh (40%).');
    setShowAddForm(true);
  }

  function openEditQuestion(q: BankSoalQuestion) {
    setEditingId(q.id);
    setDraftType(q.type);
    setDraftDifficulty(q.difficulty);
    setDraftTopic(q.topic);
    setDraftText(q.questionText);
    const optMap: Record<BankSoalOptionKey, string> = { A: '', B: '', C: '', D: '', E: '' };
    (q.options || []).forEach((o) => {
      optMap[o.key] = o.text;
    });
    setDraftOptions(optMap);
    setDraftCorrect(q.correctAnswer || 'A');
    setDraftExplanation(q.explanation || '');
    setDraftModelAnswer(q.modelAnswer || '');
    setDraftRubric(q.rubric || '');
    setShowAddForm(true);
  }

  function handleSaveQuestionForm(e: React.FormEvent) {
    e.preventDefault();
    if (!draftText.trim()) {
      setNotice({ variant: 'warning', message: 'Teks pertanyaan wajib diisi.' });
      return;
    }
    if (draftType === 'PG' && OPTION_KEYS.some((k) => !draftOptions[k].trim())) {
      setNotice({ variant: 'warning', message: 'Lengkapi kelima pilihan jawaban (A–E) untuk soal Pilihan Ganda.' });
      return;
    }

    const built: BankSoalQuestion = {
      id: editingId || `custom-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subjectName: selectedSubject,
      type: draftType,
      difficulty: draftDifficulty,
      topic: draftTopic.trim() || 'Materi Esensial',
      semesterTag: effectiveSemester,
      questionText: draftText.trim(),
      ...(draftType === 'PG'
        ? {
            options: OPTION_KEYS.map((key) => ({ key, text: draftOptions[key].trim() })),
            correctAnswer: draftCorrect,
            explanation: draftExplanation.trim() || undefined,
          }
        : {
            modelAnswer: draftModelAnswer.trim() || undefined,
            rubric: draftRubric.trim() || undefined,
          }),
    };

    const next = editingId
      ? questions.map((item) => (item.id === editingId ? built : item))
      : [...questions, built];
    setQuestions(next);
    saveDraftQuestions(selectedSubject, presetId, next);
    setShowAddForm(false);
    setEditingId(null);
    setNotice({
      variant: 'success',
      message: editingId
        ? 'Perubahan soal berhasil disimpan. Klik Publikasikan Ulang bila paket sudah dikirim ke Ruang Murid.'
        : 'Soal baru berhasil ditambahkan ke paket ini.',
    });
  }

  function handleDeleteQuestion(id: string) {
    const next = questions.filter((q) => q.id !== id);
    setQuestions(next);
    saveDraftQuestions(selectedSubject, presetId, next);
    setNotice({ variant: 'info', message: 'Butir soal dihapus dari draf paket ini.' });
  }

  function handleResetLibrary() {
    const restored = resetDraftToLibrary(selectedSubject, presetId);
    setQuestions(restored);
    setNotice({
      variant: 'info',
      message: `Paket ${presetMeta.label} (${selectedSubject}) dikembalikan ke isi acuan standar siap pakai.`,
    });
  }

  async function handlePublishPacketWithQuestions(targetQuestions: BankSoalQuestion[]) {
    if (targetQuestions.length === 0) {
      setNotice({ variant: 'warning', message: 'Tambahkan minimal 1 butir soal sebelum dipublikasikan.' });
      return;
    }
    if (selectedTargetClasses.length === 0) {
      setShowClassChecklist(true);
      setNotice({ variant: 'warning', message: 'Centang minimal 1 kelas tujuan sebelum memublikasikan ke Ruang Murid.' });
      return;
    }
    setPublishing(true);
    setNotice(null);
    const packetId = `pkt-${selectedSubject.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${presetId}-${selectedGrade.toLowerCase()}`;
    const title = `${presetMeta.label} — ${selectedSubject} (Kelas ${selectedGrade})`;
    const targetClassLabel = formatTargetClassesLabel(selectedTargetClasses, CLASSROOM_NAMES);

    try {
      const res = await publishBankSoalPacket({
        id: packetId,
        title,
        subjectName: selectedSubject,
        presetId,
        presetLabel: presetMeta.label,
        gradeLevel: selectedGrade,
        targetClass: targetClassLabel,
        targetClasses: [...selectedTargetClasses],
        semester: effectiveSemester,
        academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
        durationMinutes: Math.max(5, Math.min(240, durationMinutes || 45)),
        kktp: Math.max(1, Math.min(100, kktp || 75)),
        instructions: presetMeta.instructions,
        showExplanationAfterSubmit: showExpAfter,
        publishedByName: user?.fullName || `Guru ${selectedSubject}`,
        publishedByEmail: user?.email,
        questions: targetQuestions,
      });
      await loadPublished();
      setNotice({
        variant: res.source === 'server' ? 'success' : 'warning',
        message: res.message,
      });
    } finally {
      setPublishing(false);
    }
  }

  async function handlePublishToStudents() {
    await handlePublishPacketWithQuestions(questions);
  }

  async function handleApplyImportedQuestions(
    newQuestions: BankSoalQuestion[],
    mode: 'append' | 'replace',
    publishImmediately: boolean,
  ) {
    const next = mode === 'replace' ? newQuestions : [...questions, ...newQuestions];
    setQuestions(next);
    saveDraftQuestions(selectedSubject, presetId, next);
    setImportChannel(null);
    setShowAiGenerator(false);

    if (publishImmediately) {
      await handlePublishPacketWithQuestions(next);
      return;
    }

    setNotice({
      variant: 'success',
      message:
        mode === 'replace'
          ? `Seluruh isi paket ${presetMeta.label} berhasil diganti dengan ${newQuestions.length} soal baru lengkap dengan kunci & pembahasan otomatis.`
          : `${newQuestions.length} soal baru lengkap dengan kunci & pembahasan otomatis berhasil ditambahkan ke paket ${presetMeta.label}.`,
    });
  }

  async function handleUnpublish(id: string) {
    const res = await unpublishBankSoalPacket(id);
    setConfirmUnpublishId(null);
    await loadPublished();
    setNotice({ variant: 'info', message: res.message });
  }

  function handleExportDoc(kind: 'word' | 'pdf', includeKeys: boolean) {
    const title = `${presetMeta.label} - ${selectedSubject} (Kelas ${selectedGrade})`;
    const text = formatPacketForExport({
      title,
      subjectName: selectedSubject,
      presetLabel: presetMeta.label,
      gradeLevel: selectedGrade,
      semester: effectiveSemester,
      academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
      durationMinutes,
      kktp,
      instructions: presetMeta.instructions,
      questions,
      includeKeys,
      teacherName: user?.fullName,
      teacherNip: user?.nip || undefined,
    });
    const docTitle = includeKeys ? `${title} - Kunci Guru` : `${title} - Naskah Siswa`;
    const subtitle = `SMAN 2 Buay Bahuga · Semester ${effectiveSemester} · ${SCHOOL_IDENTITY.defaultAcademicYear}`;
    const meta = {
      teacherName: user?.fullName,
      teacherNip: user?.nip || undefined,
    };
    if (kind === 'word') {
      void exportDocumentToWord(docTitle, subtitle, text, meta);
    } else {
      exportDocumentToPdf(docTitle, subtitle, text, meta);
    }
  }

  function handleExportSubmissionsExcel() {
    if (submissions.length === 0) return;
    exportRowsToExcel(
      `Rekap_Nilai_${selectedSubject.replace(/\s+/g, '_')}.xlsx`,
      `Nilai ${selectedSubject}`,
      submissions.map((s) => ({
        'Waktu Kirim': new Date(s.submittedAt).toLocaleString('id-ID'),
        'Nama Siswa': s.studentName,
        Kelas: s.className,
        NISN: s.nisn || '-',
        'Paket Asesmen': s.packetTitle,
        'PG Benar': s.pgCorrect,
        'Total PG': s.pgTotal,
        Skor: s.pgTotal > 0 ? s.score : '-',
        KKTP: s.kktp,
        Status: s.pgTotal > 0 ? s.status : 'Menunggu Koreksi Guru',
      })),
    );
  }

  return (
    <div className="space-y-4">
      {/* Header Ringkasan Bank Soal Siap Pakai */}
      <div className="rounded-xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-sky-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Bank Soal Siap Pakai · Terisi Otomatis</span>
            </div>
            <h3 className="text-base font-bold text-navy-900 sm:text-lg">
              {selectedSubject} — Kelas {selectedGrade} ({effectiveSemester})
            </h3>
            <p className="max-w-2xl text-xs text-slate-600">
              Seluruh <strong>{stats.subjectCount} mata pelajaran</strong> sudah terisi{' '}
              <strong>{stats.uniqueQuestionsTotal} butir soal acuan</strong> ({stats.totalPg} PG + {stats.totalUraian} Uraian)
              di <strong>{stats.presetCount} jenis paket</strong>. Guru tinggal memeriksa, mengedit bila perlu, lalu klik{' '}
              <strong>Publikasikan ke Ruang Murid</strong>.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-blue-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-blue-700 tabular-nums">{stats.subjectCount}</p>
              <p className="text-[10px] font-semibold text-slate-600">Mapel Terisi</p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-emerald-700 tabular-nums">{stats.uniqueQuestionsTotal}</p>
              <p className="text-[10px] font-semibold text-slate-600">Soal Acuan</p>
            </div>
            <div className="rounded-lg border border-violet-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-violet-700 tabular-nums">{publishedList.length}</p>
              <p className="text-[10px] font-semibold text-slate-600">Dipublikasikan</p>
            </div>
          </div>
        </div>

        {/* Sub-navigasi mode panel */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-emerald-200/60 pt-3">
          <button
            type="button"
            onClick={() => setPanelMode('paket')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'paket' ? MENU_THEMES.blue.active : MENU_THEMES.blue.inactive
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Kelola Paket Soal Mapel</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('semua-mapel')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'semua-mapel' ? MENU_THEMES.indigo.active : MENU_THEMES.indigo.inactive
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>Daftar 27 Mapel Terisi</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('hasil-siswa')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'hasil-siswa' ? MENU_THEMES.emerald.active : MENU_THEMES.emerald.inactive
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Hasil Mengerjakan Siswa</span>
          </button>
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* MODE 1: DAFTAR SEMUA 27 MAPEL */}
      {panelMode === 'semua-mapel' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-bold text-navy-900">Katalog Bank Soal Semua 27 Mata Pelajaran</h4>
              <p className="text-xs text-slate-500">
                Klik salah satu mata pelajaran untuk langsung membuka seluruh 8 paket soalnya (Kuis, Uji Kompetensi, Remedial, Pengayaan, UTS, UAS Ganjil, UAS Genap, Latihan TKA).
              </p>
            </div>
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
                    setPanelMode('paket');
                  }}
                  className={`flex items-center justify-between rounded-lg border p-3 text-left transition-all cursor-pointer ${
                    isSelected ? theme.active : theme.inactive
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate text-xs font-bold">{idx + 1}. {subject}</p>
                    <p className={`mt-0.5 text-[11px] ${isSelected ? 'text-white/90' : 'opacity-80'}`}>
                      8 paket · 15 soal acuan siap pakai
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

      {/* MODE 2: HASIL MENGERJAKAN SISWA */}
      {panelMode === 'hasil-siswa' && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div>
              <h4 className="text-sm font-bold text-navy-900">
                Rekap Hasil Siswa — {selectedSubject}
              </h4>
              <p className="text-xs text-slate-500">
                Skor Pilihan Ganda dihitung otomatis di server saat siswa mengirim jawaban di Ruang Murid.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void loadSubmissions()}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingSubs ? 'animate-spin' : ''}`} />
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
                  <th className="px-4 py-2.5">Siswa</th>
                  <th className="px-4 py-2.5">Kelas</th>
                  <th className="px-4 py-2.5">Paket Asesmen</th>
                  <th className="px-4 py-2.5 text-center">PG Benar</th>
                  <th className="px-4 py-2.5 text-center">Skor</th>
                  <th className="px-4 py-2.5">Status KKTP</th>
                  <th className="px-4 py-2.5">Waktu Kirim</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loadingSubs ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                      Memuat rekap hasil siswa...
                    </td>
                  </tr>
                ) : submissions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                      Belum ada siswa yang mengumpulkan jawaban untuk mata pelajaran {selectedSubject}.
                    </td>
                  </tr>
                ) : (
                  submissions.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="px-4 py-2.5 font-semibold text-navy-900">
                        {s.studentName}
                        {s.nisn && <span className="ml-1 font-mono text-[10px] text-slate-500">({s.nisn})</span>}
                      </td>
                      <td className="px-4 py-2.5 font-medium">{s.className}</td>
                      <td className="px-4 py-2.5">{s.presetLabel}</td>
                      <td className="px-4 py-2.5 text-center font-mono">
                        {s.pgTotal > 0 ? `${s.pgCorrect}/${s.pgTotal}` : 'Uraian'}
                      </td>
                      <td className="px-4 py-2.5 text-center font-mono font-bold text-navy-900">
                        {s.pgTotal > 0 ? s.score : '-'}
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            s.status.includes('Tuntas')
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {s.pgTotal > 0 ? s.status : 'Menunggu Koreksi Guru'}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-slate-500">
                        {new Date(s.submittedAt).toLocaleString('id-ID')}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODE 3: KELOLA PAKET SOAL MAPEL */}
      {panelMode === 'paket' && (
        <div className="space-y-4">
          {/* Pilihan 8 Paket Warna-Warni */}
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {BANK_SOAL_PRESET_META.map((p, idx) => {
              const theme = getMenuTheme(idx);
              const isPublished = publishedList.some(
                (pub) => pub.subjectName === selectedSubject && pub.presetId === p.id,
              );
              const isActive = presetId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onChangePreset(p.id)}
                  className={`rounded-lg border p-3 text-left transition-all cursor-pointer ${
                    isActive ? theme.active : theme.inactive
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold leading-snug">{p.label}</p>
                    {isPublished && (
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold ${
                          isActive ? 'bg-white/25 text-white' : 'bg-emerald-600 text-white'
                        }`}
                      >
                        TERBIT
                      </span>
                    )}
                  </div>
                  <p className={`mt-1 text-[11px] ${isActive ? 'text-white/90' : 'opacity-80'}`}>
                    {p.spec}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Panel Publikasi 1-Klik ke Ruang Murid */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h4 className="text-sm font-bold text-navy-900">
                  Kirim / Publikasikan “{presetMeta.label}” ke Ruang Murid
                </h4>
                <p className="text-xs text-slate-500">
                  {presetMeta.description} · Berisi <strong>{pgCount} Pilihan Ganda</strong> &amp; <strong>{uraianCount} Uraian</strong>.
                </p>
              </div>
              {activePublishedPacket && (
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Aktif di Ruang Murid ({activePublishedPacket.targetClass})</span>
                  </span>
                  {confirmUnpublishId === activePublishedPacket.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => void handleUnpublish(activePublishedPacket.id)}
                        className="rounded bg-rose-600 px-2 py-1 text-[10px] font-bold text-white hover:bg-rose-700 cursor-pointer"
                      >
                        Ya, Tarik
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmUnpublishId(null)}
                        className="rounded border border-slate-300 bg-white px-2 py-1 text-[10px] font-semibold text-slate-700 cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmUnpublishId(activePublishedPacket.id)}
                      className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                    >
                      Tarik
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 items-end">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">Durasi (Menit)</label>
                <input
                  type="number"
                  min={5}
                  max={240}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value) || 45)}
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-mono"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">KKTP (0–100)</label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={kktp}
                  onChange={(e) => setKktp(Number(e.target.value) || 75)}
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-mono"
                />
              </div>
              <label className="inline-flex items-center gap-2 pb-1.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showExpAfter}
                  onChange={(e) => setShowExpAfter(e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span>Tampilkan pembahasan setelah kirim</span>
              </label>
              <button
                type="button"
                disabled={publishing}
                onClick={() => void handlePublishToStudents()}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 cursor-pointer whitespace-nowrap"
              >
                {publishing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                <span>{activePublishedPacket ? 'Perbarui di Ruang Murid' : 'Publikasikan ke Ruang Murid'}</span>
              </button>
            </div>

            {/* Checklist Multi-Kelas Sasaran */}
            <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-sky-950">
                    Checklist Target Kelas ({selectedTargetClasses.length}/{CLASSROOM_NAMES.length} dipilih):
                  </span>
                  <span className="rounded bg-sky-600 px-2 py-0.5 text-[10px] font-bold text-white">
                    {formatTargetClassesLabel(selectedTargetClasses, CLASSROOM_NAMES)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowClassChecklist((v) => !v)}
                  className="text-[11px] font-semibold text-sky-800 hover:underline cursor-pointer"
                >
                  {showClassChecklist ? 'Sembunyikan Checklist' : 'Ubah Checklist Kelas'}
                </button>
              </div>

              {showClassChecklist && (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedTargetClasses([...CLASSROOM_NAMES])}
                      className="rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                    >
                      Pilih Semua ({CLASSROOM_NAMES.length})
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedTargetClasses(CLASSROOM_NAMES.filter((c) => /^X\d+$/.test(c)))
                      }
                      className="rounded-md border border-blue-300 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-800 hover:bg-blue-100 cursor-pointer"
                    >
                      Semua Kelas X
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedTargetClasses(CLASSROOM_NAMES.filter((c) => /^XI\d+$/.test(c)))
                      }
                      className="rounded-md border border-violet-300 bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-800 hover:bg-violet-100 cursor-pointer"
                    >
                      Semua Kelas XI
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedTargetClasses(CLASSROOM_NAMES.filter((c) => /^XII\d+$/.test(c)))
                      }
                      className="rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
                    >
                      Semua Kelas XII
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedTargetClasses([selectedClass])}
                      className="rounded-md border border-teal-300 bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800 hover:bg-teal-100 cursor-pointer"
                    >
                      Kelas Aktif ({selectedClass})
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedTargetClasses([])}
                      className="rounded-md border border-rose-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
                    >
                      Kosongkan
                    </button>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-3">
                    {(
                      [
                        { label: 'Kelas X', items: CLASSROOM_NAMES.filter((c) => /^X\d+$/.test(c)) },
                        { label: 'Kelas XI', items: CLASSROOM_NAMES.filter((c) => /^XI\d+$/.test(c)) },
                        { label: 'Kelas XII', items: CLASSROOM_NAMES.filter((c) => /^XII\d+$/.test(c)) },
                      ] as const
                    ).map((grp) => (
                      <div key={grp.label} className="rounded-md border border-sky-200 bg-white p-2">
                        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                          {grp.label}
                        </p>
                        <div className="grid grid-cols-5 gap-1">
                          {grp.items.map((cls) => {
                            const checked = selectedTargetClasses.includes(cls);
                            return (
                              <label
                                key={cls}
                                className={`flex items-center justify-center gap-1 rounded border px-1 py-1 text-[11px] font-semibold cursor-pointer select-none transition-colors ${
                                  checked
                                    ? 'border-emerald-600 bg-emerald-600 text-white'
                                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() =>
                                    setSelectedTargetClasses((prev) =>
                                      prev.includes(cls)
                                        ? prev.filter((item) => item !== cls)
                                        : [...prev, cls],
                                    )
                                  }
                                  className="sr-only"
                                />
                                <span>{cls}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {(presetId === 'uas_ganjil' || presetId === 'uas_genap' || presetId === 'uts') && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] text-emerald-950">
                <strong>Terhubung Otomatis ke Ekosistem Ujian Sekolah:</strong> Saat paket{' '}
                <strong>{presetMeta.label}</strong> ini dipublikasikan dan dikerjakan siswa di Ruang Murid,
                kehadiran &amp; hasil nilainya otomatis terkirim ke <strong>Guru Mata Pelajaran</strong>,{' '}
                <strong>Pengawas Ujian</strong>, dan <strong>Kepanitiaan Ujian</strong> sebagai bukti resmi berjalannya ujian.
              </div>
            )}

            {presetId === 'tka' && (
              <NoticeBanner
                variant="warning"
                message="Soal Latihan TKA berlabel Latihan/Prediksi internal sekolah untuk persiapan penalaran dan bukan soal resmi penyelenggara TKA."
              />
            )}
          </div>

          {/* Toolbar Aksi Daftar Soal */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowKeys((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  showKeys ? MENU_THEMES.amber.active : MENU_THEMES.amber.inactive
                }`}
              >
                {showKeys ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showKeys ? 'Sembunyikan Kunci Guru' : 'Tampilkan Kunci Guru'}</span>
              </button>
              <button
                type="button"
                onClick={openNewQuestionForm}
                className="inline-flex items-center gap-1.5 rounded-md border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Manual</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setImportChannel(null);
                  setShowAiGenerator((v) => !v);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  showAiGenerator ? MENU_THEMES.indigo.active : MENU_THEMES.indigo.inactive
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Buat Soal AI</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setShowAiGenerator(false);
                  setImportChannel((prev) => (prev === 'impor' ? null : 'impor'));
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'impor' ? MENU_THEMES.emerald.active : MENU_THEMES.emerald.inactive
                }`}
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Impor Soal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setShowAiGenerator(false);
                  setImportChannel((prev) => (prev === 'link' ? null : 'link'));
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'link' ? MENU_THEMES.sky.active : MENU_THEMES.sky.inactive
                }`}
              >
                <Link2 className="h-3.5 w-3.5" />
                <span>Link Soal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setShowAiGenerator(false);
                  setImportChannel((prev) => (prev === 'foto' ? null : 'foto'));
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'foto' ? MENU_THEMES.violet.active : MENU_THEMES.violet.inactive
                }`}
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Foto Soal</span>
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
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleExportDoc('word', false)}
                className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Word Siswa</span>
              </button>
              <button
                type="button"
                onClick={() => handleExportDoc('pdf', false)}
                className="inline-flex items-center gap-1 rounded-md border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF Siswa</span>
              </button>
              <button
                type="button"
                onClick={() => handleExportDoc('pdf', true)}
                className="inline-flex items-center gap-1 rounded-md border border-purple-300 bg-purple-50 px-2.5 py-1.5 text-xs font-semibold text-purple-800 hover:bg-purple-100 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF Kunci Guru</span>
              </button>
            </div>
          </div>

          {/* Panel Buat Soal dengan AI + Olah Otomatis & Publikasikan Langsung */}
          {showAiGenerator && (
            <BankSoalAiGeneratorPanel
              selectedSubject={selectedSubject}
              selectedGrade={selectedGrade}
              selectedSemester={effectiveSemester}
              presetId={presetId}
              presetLabel={presetMeta.label}
              targetClassesLabel={formatTargetClassesLabel(selectedTargetClasses, CLASSROOM_NAMES)}
              authorName={user?.fullName}
              authorNip={user?.nip || undefined}
              onApplyQuestions={handleApplyImportedQuestions}
              onClose={() => setShowAiGenerator(false)}
            />
          )}

          {/* Panel Buat Soal Otomatis: Impor File/Teks, Link Soal, Foto Soal */}
          {importChannel && (
            <BankSoalImportPanel
              channel={importChannel}
              onChangeChannel={setImportChannel}
              selectedSubject={selectedSubject}
              selectedGrade={selectedGrade}
              selectedSemester={effectiveSemester}
              presetId={presetId}
              presetLabel={presetMeta.label}
              onApplyQuestions={handleApplyImportedQuestions}
              onClose={() => setImportChannel(null)}
            />
          )}

          {/* Form Tambah / Edit Soal */}
          {showAddForm && (
            <form
              onSubmit={handleSaveQuestionForm}
              className="rounded-xl border border-blue-200 bg-blue-50/40 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-navy-900">
                  {editingId ? 'Ubah Butir Soal' : 'Tambah Butir Soal Baru'} — {selectedSubject}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="rounded p-1 text-slate-500 hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Jenis Soal</label>
                  <select
                    value={draftType}
                    onChange={(e) => setDraftType(e.target.value as 'PG' | 'Uraian')}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="PG">Pilihan Ganda (A–E)</option>
                    <option value="Uraian">Uraian / Esai</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Tingkat Kesulitan</label>
                  <select
                    value={draftDifficulty}
                    onChange={(e) => setDraftDifficulty(e.target.value as BankSoalDifficulty)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="Mudah">Mudah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Sulit">Sulit</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Topik / Indikator</label>
                  <input
                    value={draftTopic}
                    onChange={(e) => setDraftTopic(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Pertanyaan</label>
                <textarea
                  rows={3}
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                  placeholder="Tuliskan rumusan soal secara jelas..."
                />
              </div>

              {draftType === 'PG' ? (
                <div className="space-y-2">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {OPTION_KEYS.map((k) => (
                      <div key={k} className="flex items-center gap-2">
                        <span className="w-6 shrink-0 text-center text-xs font-bold text-navy-900">{k}.</span>
                        <input
                          value={draftOptions[k]}
                          onChange={(e) => setDraftOptions((prev) => ({ ...prev, [k]: e.target.value }))}
                          placeholder={`Opsi ${k}`}
                          className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-4 pt-1">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">Kunci Jawaban</label>
                      <select
                        value={draftCorrect}
                        onChange={(e) => setDraftCorrect(e.target.value as BankSoalOptionKey)}
                        className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold"
                      >
                        {OPTION_KEYS.map((k) => (
                          <option key={k} value={k}>Opsi {k}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-3">
                      <label className="mb-1 block text-xs font-semibold text-slate-700">Pembahasan</label>
                      <input
                        value={draftExplanation}
                        onChange={(e) => setDraftExplanation(e.target.value)}
                        placeholder="Penjelasan singkat mengapa jawaban tersebut benar..."
                        className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Contoh Jawaban Ideal</label>
                    <textarea
                      rows={2}
                      value={draftModelAnswer}
                      onChange={(e) => setDraftModelAnswer(e.target.value)}
                      className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Rubrik Penilaian</label>
                    <textarea
                      rows={2}
                      value={draftRubric}
                      onChange={(e) => setDraftRubric(e.target.value)}
                      className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
                >
                  Simpan Soal
                </button>
              </div>
            </form>
          )}

          {/* Daftar Butir Soal Siap Pakai */}
          <div className="space-y-3">
            {questions.map((q, idx) => (
              <div key={q.id} className="rounded-lg border border-slate-200 bg-white p-4 space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-bold text-white">
                      No. {idx + 1}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                        q.type === 'PG' ? 'bg-blue-100 text-blue-800' : 'bg-violet-100 text-violet-800'
                      }`}
                    >
                      {q.type === 'PG' ? 'Pilihan Ganda' : 'Uraian'}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                        q.difficulty === 'Mudah'
                          ? 'bg-emerald-100 text-emerald-800'
                          : q.difficulty === 'Sedang'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {q.difficulty}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                      {q.topic}
                    </span>
                    {q.isAiGenerated && (
                      <span className="rounded bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-800">
                        Otomatis
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEditQuestion(q)}
                      className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Ubah</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteQuestion(q.id)}
                      className="inline-flex items-center gap-1 rounded border border-rose-200 bg-rose-50 px-2 py-1 text-[10px] font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <p className="text-sm font-medium leading-relaxed text-slate-900">{q.questionText}</p>

                {q.type === 'PG' && q.options && (
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {q.options.map((opt) => {
                      const isCorrect = showKeys && q.correctAnswer === opt.key;
                      return (
                        <div
                          key={opt.key}
                          className={`rounded-md border px-3 py-1.5 text-xs ${
                            isCorrect
                              ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-900'
                              : 'border-slate-200 bg-slate-50/70 text-slate-700'
                          }`}
                        >
                          <span className="mr-1.5 font-bold">{opt.key}.</span>
                          {opt.text}
                          {isCorrect && <span className="ml-2 text-[10px] font-bold text-emerald-700">✓ Kunci</span>}
                        </div>
                      );
                    })}
                  </div>
                )}

                {showKeys && q.type === 'PG' && q.explanation && (
                  <div className="rounded-md border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
                    <strong>Pembahasan (Kunci {q.correctAnswer}):</strong> {q.explanation}
                  </div>
                )}

                {showKeys && q.type === 'Uraian' && (q.modelAnswer || q.rubric) && (
                  <div className="rounded-md border border-violet-200 bg-violet-50/70 px-3 py-2 text-xs text-violet-950 space-y-1">
                    {q.modelAnswer && (
                      <p><strong>Contoh Jawaban Ideal:</strong> {q.modelAnswer}</p>
                    )}
                    {q.rubric && (
                      <p><strong>Rubrik Penilaian:</strong> {q.rubric}</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
