import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  CloudUpload,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Globe,
  KeyRound,
  Loader2,
  Lock,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Send,
  Smartphone,
  Sparkles,
  Trash2,
  Unlock,
  Users,
  X,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { getDefaultBahanAjarModules } from '../../lib/bahanAjarLibrary';
import { fetchPublishedBahanAjar } from '../../lib/bahanAjarStore';
import type { BahanAjarModule, BahanAjarPublishedItem } from '../../lib/bahanAjarTypes';
import {
  BANK_SOAL_PRESET_META,
  formatPacketForExport,
  getPresetMeta,
  isSemesterExamPreset,
  TKA_REFERENCE_URL,
} from '../../lib/bankSoalLibrary';
import {
  deleteBankSoalPacket,
  fetchAllBankSoalPackets,
  fetchSubmissionsForTeacher,
  formatTargetClassesLabel,
  generateQuestionsFromBookBatch,
  saveBankSoalPacket,
  toggleBankSoalVisibility,
  unlockStudentSubmission,
} from '../../lib/bankSoalStore';
import type {
  BankSoalDifficulty,
  BankSoalOptionKey,
  BankSoalPacketStatus,
  BankSoalPresetId,
  BankSoalPublishedPacket,
  BankSoalQuestion,
  BankSoalQuestionFormat,
  BankSoalStatement,
  BankSoalSubmissionRecord,
} from '../../lib/bankSoalTypes';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY, SUBJECT_NAMES } from '../../lib/constants';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';
import { MENU_THEMES, getMenuTheme } from '../../lib/menuColors';
import { exportRowsToExcel } from '../../lib/tableExports';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { RuangMuridBankSoalPanel } from './RuangMuridBankSoalPanel';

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

interface BookOption {
  id: string;
  title: string;
  chapterLabel: string;
  gradeLevel: 'X' | 'XI' | 'XII' | 'Semua';
  semester: 'Ganjil' | 'Genap';
  contentText: string;
}

const OPTION_KEYS: BankSoalOptionKey[] = ['A', 'B', 'C', 'D', 'E'];

type BatchPlanItem = {
  batchType:
    | 'pg_buku'
    | 'pg_nasional'
    | 'uraian_mudah'
    | 'uraian_sedang'
    | 'uraian_hots'
    | 'tka_biasa'
    | 'tka_kompleks'
    | 'tka_kategori';
  count: number;
  startNumber: number;
  label: string;
};

function getBatchPlanForPreset(presetId: BankSoalPresetId): BatchPlanItem[] {
  switch (presetId) {
    case 'kuis':
      return [{ batchType: 'pg_buku', count: 10, startNumber: 1, label: '10 PG dari isi buku' }];
    case 'uji_kompetensi':
      return [
        { batchType: 'pg_buku', count: 13, startNumber: 1, label: 'PG 1–13 dari isi buku' },
        { batchType: 'pg_buku', count: 12, startNumber: 14, label: 'PG 14–25 dari isi buku' },
        { batchType: 'uraian_sedang', count: 5, startNumber: 26, label: '5 Essay dari isi buku' },
      ];
    case 'remedial':
      return [{ batchType: 'uraian_mudah', count: 10, startNumber: 1, label: '10 Essay mudah dari isi buku' }];
    case 'pengayaan':
      return [{ batchType: 'uraian_hots', count: 10, startNumber: 1, label: '10 Essay HOTS dari isi buku' }];
    case 'uts':
    case 'uas_ganjil':
    case 'uas_genap':
      return [
        { batchType: 'pg_buku', count: 13, startNumber: 1, label: 'PG 1–13 (50% isi buku)' },
        { batchType: 'pg_buku', count: 12, startNumber: 14, label: 'PG 14–25 (50% isi buku)' },
        { batchType: 'pg_nasional', count: 13, startNumber: 26, label: 'PG 26–38 (50% materi nasional)' },
        { batchType: 'pg_nasional', count: 12, startNumber: 39, label: 'PG 39–50 (50% materi nasional)' },
      ];
    case 'tka':
      return [
        { batchType: 'tka_biasa', count: 10, startNumber: 1, label: '10 PG Biasa Penalaran TKA' },
        { batchType: 'tka_kompleks', count: 5, startNumber: 11, label: '5 PG Kompleks (MCMA)' },
        { batchType: 'tka_kategori', count: 5, startNumber: 16, label: '5 PG Kategori (Benar/Salah)' },
      ];
  }
}

function buildBookContentText(book: BahanAjarModule | BahanAjarPublishedItem): string {
  const parts: string[] = [];
  if (book.chapterLabel || book.title) {
    parts.push(`${book.chapterLabel}: ${book.title}`);
  }
  if (book.summary) parts.push(`Ringkasan: ${book.summary}`);
  if (Array.isArray(book.learningObjectives) && book.learningObjectives.length > 0) {
    parts.push(`Tujuan Pembelajaran:\n- ${book.learningObjectives.join('\n- ')}`);
  }
  if (Array.isArray(book.sections) && book.sections.length > 0) {
    book.sections.forEach((sec) => {
      const h = sec.highlights?.length ? `\nPoin penting: ${sec.highlights.join('; ')}` : '';
      parts.push(`[${sec.heading}]\n${sec.body}${h}`);
    });
  }
  if (Array.isArray(book.keyConcepts) && book.keyConcepts.length > 0) {
    parts.push(`Istilah Kunci:\n${book.keyConcepts.map((k) => `- ${k.term}: ${k.definition}`).join('\n')}`);
  }
  if (book.workedExample) parts.push(`Contoh / Penerapan: ${book.workedExample}`);
  return parts.join('\n\n').slice(0, 12000);
}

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
  const [previewAsStudent, setPreviewAsStudent] = useState(false);

  // SATU sumber koleksi tunggal `bank_soal`
  const [allPackets, setAllPackets] = useState<BankSoalPublishedPacket[]>([]);
  const [loadingPackets, setLoadingPackets] = useState(false);

  // Daftar buku dari `bahan_bacaan` + modul kurasi
  const [bookOptions, setBookOptions] = useState<BookOption[]>([]);
  const [selectedBookId, setSelectedBookId] = useState<string>('');
  const [loadingBooks, setLoadingBooks] = useState(false);

  // Editor paket aktif
  const [questions, setQuestions] = useState<BankSoalQuestion[]>([]);
  const [showKeys, setShowKeys] = useState(true);
  const [showExpAfter, setShowExpAfter] = useState(true);
  const [selectedTargetClasses, setSelectedTargetClasses] = useState<string[]>(() => [...CLASSROOM_NAMES]);
  const [showClassChecklist, setShowClassChecklist] = useState(false);
  const [durationMinutes, setDurationMinutes] = useState<number>(getPresetMeta(presetId).defaultDurationMinutes);
  const [kktp, setKktp] = useState<number>(getPresetMeta(presetId).defaultKktp);

  // Status aksi
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [genProgress, setGenProgress] = useState<string | null>(null);
  const [confirmDeletePacket, setConfirmDeletePacket] = useState(false);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
  } | null>(null);

  // Terbitkan Token 6 Digit cepat untuk UTS / UAS Ganjil / UAS Genap
  const [tokenClass, setTokenClass] = useState<string>(selectedClass || 'XI1');
  const [issuingToken, setIssuingToken] = useState(false);
  const [issuedTokenInfo, setIssuedTokenInfo] = useState<{
    token: string;
    className: string;
    expiresAt: string;
  } | null>(null);

  // Hasil Siswa
  const [submissions, setSubmissions] = useState<BankSoalSubmissionRecord[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(false);
  const [unlockingId, setUnlockingId] = useState<string | null>(null);

  // Form tambah / ubah soal manual
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftFormat, setDraftFormat] = useState<BankSoalQuestionFormat>('PG');
  const [draftDifficulty, setDraftDifficulty] = useState<BankSoalDifficulty>('Sedang');
  const [draftTopic, setDraftTopic] = useState('Materi Buku');
  const [draftText, setDraftText] = useState('');
  const [draftOptions, setDraftOptions] = useState<Record<BankSoalOptionKey, string>>({
    A: '',
    B: '',
    C: '',
    D: '',
    E: '',
  });
  const [draftCorrect, setDraftCorrect] = useState<BankSoalOptionKey>('A');
  const [draftCorrectMulti, setDraftCorrectMulti] = useState<BankSoalOptionKey[]>(['A', 'B']);
  const [draftStatements, setDraftStatements] = useState<BankSoalStatement[]>([
    { id: 's1', text: '', isTrue: true },
    { id: 's2', text: '', isTrue: false },
    { id: 's3', text: '', isTrue: true },
  ]);
  const [draftExplanation, setDraftExplanation] = useState('');
  const [draftModelAnswer, setDraftModelAnswer] = useState('');
  const [draftRubric, setDraftRubric] = useState('Ketepatan konsep (60%), analisis & contoh (40%).');

  const presetMeta = useMemo(() => getPresetMeta(presetId), [presetId]);
  const effectiveGrade: 'X' | 'XI' | 'XII' = presetMeta.gradeXiiOnly ? 'XII' : selectedGrade;
  const effectiveSemester: 'Ganjil' | 'Genap' =
    presetMeta.defaultSemester === 'Otomatis' ? selectedSemester : presetMeta.defaultSemester;

  const packetId = useMemo(
    () =>
      `pkt-${selectedSubject.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${presetId}-${effectiveGrade.toLowerCase()}`,
    [selectedSubject, presetId, effectiveGrade],
  );

  const loadAllPackets = useCallback(async () => {
    setLoadingPackets(true);
    try {
      const res = await fetchAllBankSoalPackets();
      setAllPackets(res.data || []);
    } finally {
      setLoadingPackets(false);
    }
  }, []);

  const loadBooksForSubject = useCallback(async () => {
    setLoadingBooks(true);
    try {
      const remote = await fetchPublishedBahanAjar({ subject: selectedSubject });
      const defaults = getDefaultBahanAjarModules(selectedSubject);
      const map = new Map<string, BookOption>();
      (remote.data || []).forEach((item) => {
        map.set(item.id, {
          id: item.id,
          title: item.title,
          chapterLabel: item.chapterLabel || `Bab ${item.chapterNumber}`,
          gradeLevel: item.gradeLevel || item.bookGrade || 'Semua',
          semester: item.semester || 'Ganjil',
          contentText: buildBookContentText(item),
        });
      });
      defaults.forEach((mod) => {
        if (!map.has(mod.id)) {
          map.set(mod.id, {
            id: mod.id,
            title: mod.title,
            chapterLabel: mod.chapterLabel || `Bab ${mod.chapterNumber}`,
            gradeLevel: mod.bookGrade || 'Semua',
            semester: mod.semester || 'Ganjil',
            contentText: buildBookContentText(mod),
          });
        }
      });
      const list = Array.from(map.values());
      setBookOptions(list);
      const preferred =
        list.find(
          (b) =>
            (b.gradeLevel === effectiveGrade || b.gradeLevel === 'Semua') &&
            b.semester === effectiveSemester,
        ) ||
        list.find((b) => b.semester === effectiveSemester) ||
        list[0];
      setSelectedBookId((prev) => (prev && list.some((b) => b.id === prev) ? prev : preferred?.id || ''));
    } finally {
      setLoadingBooks(false);
    }
  }, [selectedSubject, effectiveGrade, effectiveSemester]);

  useEffect(() => {
    void loadAllPackets();
  }, [loadAllPackets]);

  useEffect(() => {
    void loadBooksForSubject();
  }, [loadBooksForSubject]);

  const activePacket = useMemo(
    () =>
      allPackets.find((p) => p.id === packetId) ||
      allPackets.find(
        (p) =>
          p.subjectName === selectedSubject &&
          p.presetId === presetId &&
          (p.gradeLevel === effectiveGrade || p.gradeLevel === 'Semua'),
      ) ||
      null,
    [allPackets, packetId, selectedSubject, presetId, effectiveGrade],
  );

  useEffect(() => {
    if (activePacket) {
      setQuestions(activePacket.questions || []);
      setDurationMinutes(activePacket.durationMinutes || presetMeta.defaultDurationMinutes);
      setKktp(activePacket.kktp || presetMeta.defaultKktp);
      setShowExpAfter(activePacket.showExplanationAfterSubmit);
      if (activePacket.targetClasses && activePacket.targetClasses.length > 0) {
        setSelectedTargetClasses(activePacket.targetClasses);
      }
      if (activePacket.bookId) {
        setSelectedBookId(activePacket.bookId);
      }
    } else {
      setQuestions([]);
      setDurationMinutes(presetMeta.defaultDurationMinutes);
      setKktp(presetMeta.defaultKktp);
      setShowExpAfter(true);
      setSelectedTargetClasses(
        presetMeta.gradeXiiOnly
          ? CLASSROOM_NAMES.filter((c) => /^XII\d+$/.test(c))
          : [...CLASSROOM_NAMES],
      );
    }
    setShowAddForm(false);
    setConfirmDeletePacket(false);
  }, [activePacket?.id, selectedSubject, presetId, effectiveGrade, presetMeta]);

  const selectedBook = useMemo(
    () => bookOptions.find((b) => b.id === selectedBookId) || null,
    [bookOptions, selectedBookId],
  );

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
    if (panelMode === 'hasil-siswa') {
      void loadSubmissions();
    }
  }, [panelMode, loadSubmissions]);

  const publishedTotalCount = useMemo(
    () => allPackets.filter((p) => (p.status || 'published') === 'published').length,
    [allPackets],
  );
  const draftTotalCount = useMemo(
    () => allPackets.filter((p) => p.status === 'draft').length,
    [allPackets],
  );

  // Mode Pratinjau [Lihat Sebagai Murid]
  if (previewAsStudent) {
    return (
      <RuangMuridBankSoalPanel
        user={user}
        selectedSubject={selectedSubject}
        isTeacherPreview
        previewPacketId={activePacket?.id}
        onExitPreview={() => setPreviewAsStudent(false)}
      />
    );
  }

  async function persistPacket(status: BankSoalPacketStatus, nextQuestions: BankSoalQuestion[]) {
    if (!selectedBook) {
      setNotice({
        variant: 'warning',
        message: 'Pilih 1 Buku Bacaan Siswa terlebih dahulu — setiap soal wajib terhubung ke 1 buku.',
      });
      return;
    }
    if (nextQuestions.length === 0) {
      setNotice({ variant: 'warning', message: 'Belum ada butir soal. Klik "Buat Otomatis dari Buku" atau tambah manual.' });
      return;
    }
    if (selectedTargetClasses.length === 0) {
      setShowClassChecklist(true);
      setNotice({ variant: 'warning', message: 'Centang minimal 1 kelas sasaran terlebih dahulu.' });
      return;
    }

    setSaving(true);
    setNotice(null);
    try {
      const res = await saveBankSoalPacket({
        id: activePacket?.id || packetId,
        title: `${presetMeta.label} — ${selectedSubject} (Kelas ${effectiveGrade})`,
        subjectName: selectedSubject,
        presetId,
        presetLabel: presetMeta.label,
        status,
        gradeLevel: effectiveGrade,
        targetClass: formatTargetClassesLabel(selectedTargetClasses, CLASSROOM_NAMES),
        targetClasses: [...selectedTargetClasses],
        semester: effectiveSemester,
        academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
        bookId: selectedBook.id,
        bookTitle: selectedBook.title,
        bookChapterLabel: selectedBook.chapterLabel,
        bookGradeLevel: selectedBook.gradeLevel,
        bookSemester: selectedBook.semester,
        durationMinutes: Math.max(5, Math.min(240, durationMinutes || presetMeta.defaultDurationMinutes)),
        kktp: Math.max(1, Math.min(100, kktp || presetMeta.defaultKktp)),
        instructions: presetMeta.instructions,
        showExplanationAfterSubmit: showExpAfter,
        publishedByName: user?.fullName || `Guru ${selectedSubject}`,
        publishedByEmail: user?.email,
        questions: nextQuestions,
      });
      await loadAllPackets();
      setNotice({ variant: res.source === 'server' ? 'success' : 'warning', message: res.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleGenerateFromBook() {
    if (!selectedBook) {
      setNotice({
        variant: 'warning',
        message: 'Pilih 1 Buku Bacaan Siswa terlebih dahulu sebelum membuat soal otomatis.',
      });
      return;
    }
    if (!selectedBook.contentText.trim()) {
      setNotice({
        variant: 'warning',
        message: 'Isi teks pada buku terpilih masih kosong. Lengkapi isi buku terlebih dahulu di menu Bahan Bacaan.',
      });
      return;
    }

    const plan = getBatchPlanForPreset(presetId);
    setGenerating(true);
    setNotice(null);
    const collected: BankSoalQuestion[] = [];

    try {
      for (let i = 0; i < plan.length; i += 1) {
        const step = plan[i];
        setGenProgress(`Menyusun batch ${i + 1}/${plan.length}: ${step.label}...`);
        const res = await generateQuestionsFromBookBatch({
          bookId: selectedBook.id,
          bookTitle: selectedBook.title,
          bookChapterLabel: selectedBook.chapterLabel,
          bookContentText: selectedBook.contentText,
          subjectName: selectedSubject,
          gradeLevel: effectiveGrade,
          semester: effectiveSemester,
          presetId,
          batchType: step.batchType,
          count: step.count,
          startNumber: step.startNumber,
        });
        collected.push(...(res.questions || []));
      }

      setQuestions(collected);
      setGenProgress('Menyimpan paket sebagai Draf ke database tunggal bank_soal...');
      await persistPacket('draft', collected);
      setNotice({
        variant: 'success',
        message: `Berhasil menyusun ${collected.length} butir soal ${presetMeta.label} dari buku "${selectedBook.title}" lengkap dengan Kunci & Pembahasan. Silakan periksa lalu klik "Publikasikan ke Murid".`,
      });
    } catch (err) {
      if (collected.length > 0) {
        setQuestions(collected);
      }
      setNotice({
        variant: 'error',
        message:
          err instanceof Error
            ? `Pembuatan soal terhenti: ${err.message}`
            : 'Gagal menyusun soal otomatis dari buku. Silakan coba lagi.',
      });
    } finally {
      setGenerating(false);
      setGenProgress(null);
    }
  }

  async function handleTogglePublishStatus(nextStatus: BankSoalPacketStatus) {
    if (!activePacket) {
      await persistPacket(nextStatus, questions);
      return;
    }
    setSaving(true);
    try {
      const res = await toggleBankSoalVisibility(activePacket.id, {
        status: nextStatus,
        showExplanationAfterSubmit: showExpAfter,
      });
      await loadAllPackets();
      setNotice({ variant: 'success', message: res.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleKeyVisibility() {
    const nextVal = !showKeys;
    setShowKeys(nextVal);
    setShowExpAfter(nextVal);
    if (activePacket) {
      await toggleBankSoalVisibility(activePacket.id, { showExplanationAfterSubmit: nextVal });
      await loadAllPackets();
    }
  }

  async function handleDeleteCurrentPacket() {
    if (!activePacket) return;
    setSaving(true);
    try {
      const res = await deleteBankSoalPacket(activePacket.id);
      setConfirmDeletePacket(false);
      setQuestions([]);
      await loadAllPackets();
      setNotice({ variant: 'info', message: res.message });
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    setIssuedTokenInfo(null);
  }, [presetId, selectedSubject]);

  async function handleIssueQuickToken() {
    if (!tokenClass || presetId !== 'uts') return;
    setIssuingToken(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ token: string; className: string; expiresAt: string }>(
        '/api/exams/token/rotate',
        {
          method: 'POST',
          body: JSON.stringify({
            className: tokenClass,
            subjectName: selectedSubject,
            semester: effectiveSemester,
            durationMinutes: Math.max(15, durationMinutes || 90),
            proctorName: user?.fullName,
          }),
        },
      );
      setIssuedTokenInfo({
        token: res.token,
        className: res.className,
        expiresAt: res.expiresAt,
      });
      setNotice({
        variant: 'success',
        message: `Token 6 digit ${res.token} aktif untuk Kelas ${res.className} (${selectedSubject}). Berikan ke murid saat jam ujian.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menerbitkan token ujian.',
      });
    } finally {
      setIssuingToken(false);
    }
  }

  async function handleUnlockSubmission(sub: BankSoalSubmissionRecord) {
    setUnlockingId(sub.id);
    setNotice(null);
    try {
      const res = await unlockStudentSubmission(sub.id, {
        packetId: sub.packetId,
        studentKey: sub.studentKey,
      });
      await loadSubmissions();
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal membuka kunci soal murid.',
      });
    } finally {
      setUnlockingId(null);
    }
  }

  function openNewManualQuestion() {
    setEditingId(null);
    setDraftFormat(presetId === 'remedial' || presetId === 'pengayaan' ? 'Uraian' : 'PG');
    setDraftDifficulty(presetId === 'remedial' ? 'Mudah' : presetId === 'pengayaan' ? 'Sulit' : 'Sedang');
    setDraftTopic(selectedBook?.chapterLabel || 'Materi Buku');
    setDraftText('');
    setDraftOptions({ A: '', B: '', C: '', D: '', E: '' });
    setDraftCorrect('A');
    setDraftCorrectMulti(['A', 'B']);
    setDraftStatements([
      { id: 's1', text: '', isTrue: true },
      { id: 's2', text: '', isTrue: false },
      { id: 's3', text: '', isTrue: true },
    ]);
    setDraftExplanation('');
    setDraftModelAnswer('');
    setShowAddForm(true);
  }

  function openEditQuestion(q: BankSoalQuestion) {
    setEditingId(q.id);
    setDraftFormat(q.questionFormat || (q.type === 'Uraian' ? 'Uraian' : 'PG'));
    setDraftDifficulty(q.difficulty);
    setDraftTopic(q.topic);
    setDraftText(q.questionText);
    const map: Record<BankSoalOptionKey, string> = { A: '', B: '', C: '', D: '', E: '' };
    (q.options || []).forEach((o) => {
      map[o.key] = o.text;
    });
    setDraftOptions(map);
    setDraftCorrect(q.correctAnswer || 'A');
    setDraftCorrectMulti(q.correctAnswers || ['A', 'B']);
    setDraftStatements(
      q.statements && q.statements.length > 0
        ? q.statements
        : [
            { id: 's1', text: '', isTrue: true },
            { id: 's2', text: '', isTrue: false },
            { id: 's3', text: '', isTrue: true },
          ],
    );
    setDraftExplanation(q.explanation || '');
    setDraftModelAnswer(q.modelAnswer || '');
    setDraftRubric(q.rubric || '');
    setShowAddForm(true);
  }

  function handleSaveManualQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!draftText.trim()) {
      setNotice({ variant: 'warning', message: 'Rumusan pertanyaan wajib diisi.' });
      return;
    }
    if ((draftFormat === 'PG' || draftFormat === 'PG_KOMPLEKS') && OPTION_KEYS.some((k) => !draftOptions[k].trim())) {
      setNotice({ variant: 'warning', message: 'Lengkapi kelima pilihan jawaban (A–E).' });
      return;
    }
    if (draftFormat === 'PG_KATEGORI' && draftStatements.some((st) => !st.text.trim())) {
      setNotice({ variant: 'warning', message: 'Lengkapi seluruh teks pernyataan Benar/Salah.' });
      return;
    }

    const built: BankSoalQuestion = {
      id: editingId || `q-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subjectName: selectedSubject,
      type: draftFormat === 'Uraian' ? 'Uraian' : 'PG',
      questionFormat: draftFormat,
      difficulty: draftDifficulty,
      topic: draftTopic.trim() || selectedBook?.chapterLabel || 'Materi Buku',
      semesterTag: effectiveSemester,
      sourceScope: presetId === 'tka' ? 'tka' : 'buku',
      questionText: draftText.trim(),
      ...(draftFormat === 'PG'
        ? {
            options: OPTION_KEYS.map((key) => ({ key, text: draftOptions[key].trim() })),
            correctAnswer: draftCorrect,
            explanation: draftExplanation.trim() || undefined,
          }
        : draftFormat === 'PG_KOMPLEKS'
          ? {
              options: OPTION_KEYS.map((key) => ({ key, text: draftOptions[key].trim() })),
              correctAnswers: draftCorrectMulti.length > 0 ? draftCorrectMulti : ['A'],
              explanation: draftExplanation.trim() || undefined,
            }
          : draftFormat === 'PG_KATEGORI'
            ? {
                statements: draftStatements,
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
    setShowAddForm(false);
    setEditingId(null);
    setNotice({
      variant: 'success',
      message: 'Butir soal diperbarui di layar. Jangan lupa klik "Simpan Draf" atau "Publikasikan ke Murid".',
    });
  }

  function handleExportDoc(kind: 'word' | 'pdf', includeKeys: boolean) {
    const title = `${presetMeta.label} - ${selectedSubject} (Kelas ${effectiveGrade})`;
    const text = formatPacketForExport({
      title,
      subjectName: selectedSubject,
      presetLabel: presetMeta.label,
      gradeLevel: effectiveGrade,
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
    const meta = { teacherName: user?.fullName, teacherNip: user?.nip || undefined };
    if (kind === 'word') void exportDocumentToWord(docTitle, subtitle, text, meta);
    else exportDocumentToPdf(docTitle, subtitle, text, meta);
  }

  function handleExportSubmissionsExcel() {
    if (submissions.length === 0) return;
    exportRowsToExcel(
      `Rekap_Nilai_${selectedSubject.replace(/\s+/g, '_')}.xlsx`,
      `Nilai ${selectedSubject}`,
      submissions.map((s) => ({
        'Waktu Kirim': new Date(s.submittedAt).toLocaleString('id-ID'),
        'Nama Murid': s.studentName,
        Kelas: s.className,
        NISN: s.nisn || s.examNumber || '-',
        Paket: s.presetLabel,
        Skor: s.pgTotal > 0 ? s.score : 'Essay',
        KKTP: s.kktp,
        Kunci: s.isLocked === false ? 'Dibuka Ulang' : 'Terkunci',
        'Status Drive': isSemesterExamPreset(s.presetId)
          ? s.deliveryStatus?.savedKetuaDrive
            ? 'Tersimpan di Drive'
            : 'Menunggu Koneksi Drive'
          : 'Tersimpan di HP Guru',
      })),
    );
  }

  return (
    <div className="space-y-4">
      {/* Header Tunggal bank_soal */}
      <div className="rounded-xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-sky-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Penyimpanan Tunggal: bank_soal</span>
            </div>
            <h3 className="text-base font-bold text-navy-900 sm:text-lg">
              {selectedSubject} — Kelas {effectiveGrade} ({effectiveSemester})
            </h3>
            <p className="max-w-2xl text-xs text-slate-600">
              Setiap paket soal wajib terhubung ke <strong>1 Buku Bacaan Siswa</strong> dan tersimpan sekali saja di{' '}
              <code className="rounded bg-white px-1 font-mono">bank_soal</code>. Klik <strong>Lihat Sebagai Murid</strong> untuk mengecek tampilan Ruang Murid tanpa menggandakan data.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-center">
              <p className="font-mono text-lg font-extrabold text-slate-700 tabular-nums">{draftTotalCount}</p>
              <p className="text-[10px] font-semibold text-slate-500">Draf</p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-white px-3 py-2 text-center">
              <p className="font-mono text-lg font-extrabold text-emerald-700 tabular-nums">{publishedTotalCount}</p>
              <p className="text-[10px] font-semibold text-slate-500">Dipublikasikan</p>
            </div>
            <button
              type="button"
              onClick={() => setPreviewAsStudent(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 cursor-pointer"
            >
              <Eye className="h-4 w-4" />
              <span>Lihat Sebagai Murid</span>
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-emerald-200/60 pt-3">
          <button
            type="button"
            onClick={() => setPanelMode('paket')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
              panelMode === 'paket' ? MENU_THEMES.blue.active : MENU_THEMES.blue.inactive
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Kelola Paket Soal</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('semua-mapel')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
              panelMode === 'semua-mapel' ? MENU_THEMES.indigo.active : MENU_THEMES.indigo.inactive
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>Semua 23 Mapel</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('hasil-siswa')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
              panelMode === 'hasil-siswa' ? MENU_THEMES.emerald.active : MENU_THEMES.emerald.inactive
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Hasil Siswa &amp; Reset Kunci</span>
          </button>
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* MODE: SEMUA 23 MAPEL */}
      {panelMode === 'semua-mapel' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <h4 className="text-sm font-bold text-navy-900">Pilih Mata Pelajaran (23 Mapel)</h4>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {SUBJECT_NAMES.map((subject, idx) => {
              const theme = getMenuTheme(idx);
              const countPub = allPackets.filter((p) => p.subjectName === subject && (p.status || 'published') === 'published').length;
              const countDraft = allPackets.filter((p) => p.subjectName === subject && p.status === 'draft').length;
              const isSel = subject === selectedSubject;
              return (
                <button
                  key={subject}
                  type="button"
                  onClick={() => {
                    onChangeSubject(subject);
                    setPanelMode('paket');
                  }}
                  className={`flex items-center justify-between rounded-lg border p-3 text-left cursor-pointer ${
                    isSel ? theme.active : theme.inactive
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate text-xs font-bold">{idx + 1}. {subject}</p>
                    <p className={`text-[11px] ${isSel ? 'text-white/90' : 'opacity-80'}`}>
                      {countPub} terbit · {countDraft} draf
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE: HASIL SISWA + BUKA KUNCI + STATUS TERKIRIM */}
      {panelMode === 'hasil-siswa' && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div>
              <h4 className="text-sm font-bold text-navy-900">Rekap Nilai Otomatis — {selectedSubject}</h4>
              <p className="text-xs text-slate-500">
                Nilai tersimpan otomatis di HP Guru (tanpa download manual). Guru dapat membuka kunci soal per murid.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void loadSubmissions()}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingSubs ? 'animate-spin' : ''}`} />
                <span>Segarkan</span>
              </button>
              <button
                type="button"
                onClick={handleExportSubmissionsExcel}
                disabled={submissions.length === 0}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50 cursor-pointer"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Unduh Excel</span>
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-2.5">Murid</th>
                  <th className="px-4 py-2.5">Kelas</th>
                  <th className="px-4 py-2.5">Paket</th>
                  <th className="px-4 py-2.5 text-center">Skor</th>
                  <th className="px-4 py-2.5">Status Pengiriman</th>
                  <th className="px-4 py-2.5">Kunci Soal</th>
                  <th className="px-4 py-2.5 text-right">Aksi Guru</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loadingSubs ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">Memuat rekap nilai...</td>
                  </tr>
                ) : submissions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                      Belum ada murid yang menyelesaikan soal {selectedSubject}.
                    </td>
                  </tr>
                ) : (
                  submissions.map((s) => {
                    const isSem = isSemesterExamPreset(s.presetId);
                    const locked = s.isLocked !== false;
                    return (
                      <tr key={s.id} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5">
                          <p className="font-semibold text-navy-900">{s.studentName}</p>
                          {(s.nisn || s.examNumber) && (
                            <p className="font-mono text-[10px] text-slate-500">{s.examNumber || s.nisn}</p>
                          )}
                        </td>
                        <td className="px-4 py-2.5 font-medium">{s.className}</td>
                        <td className="px-4 py-2.5">
                          <p className="font-semibold">{s.presetLabel}</p>
                          <p className="text-[10px] text-slate-500">{new Date(s.submittedAt).toLocaleString('id-ID')}</p>
                        </td>
                        <td className="px-4 py-2.5 text-center font-mono font-bold text-navy-900">
                          {s.pgTotal > 0 ? s.score : 'Essay'}
                        </td>
                        <td className="px-4 py-2.5">
                          <div className="flex flex-wrap gap-1">
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                              <CheckCircle2 className="h-3 w-3" />
                              Terkirim
                            </span>
                            <span className="inline-flex items-center gap-1 rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-sky-800">
                              <Smartphone className="h-3 w-3" />
                              Tersimpan di HP
                            </span>
                            {isSem && (
                              <span
                                className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                  s.deliveryStatus?.savedKetuaDrive
                                    ? 'bg-violet-100 text-violet-800'
                                    : 'bg-amber-100 text-amber-900'
                                }`}
                              >
                                <CloudUpload className="h-3 w-3" />
                                {s.deliveryStatus?.savedKetuaDrive ? 'Tersimpan di Drive' : 'Menunggu Drive'}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-2.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold ${
                              locked ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {locked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                            {locked ? 'Terkunci' : 'Dibuka Ulang'}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          {locked ? (
                            <button
                              type="button"
                              disabled={unlockingId === s.id}
                              onClick={() => void handleUnlockSubmission(s)}
                              className="inline-flex items-center gap-1 rounded-md border border-indigo-300 bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 disabled:opacity-50 cursor-pointer"
                            >
                              {unlockingId === s.id ? (
                                <Loader2 className="h-3 w-3 animate-spin" />
                              ) : (
                                <Unlock className="h-3 w-3" />
                              )}
                              <span>Buka Kunci / Reset Ulang</span>
                            </button>
                          ) : (
                            <span className="text-[11px] text-slate-400">Menunggu murid</span>
                          )}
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

      {/* MODE: KELOLA PAKET SOAL */}
      {panelMode === 'paket' && (
        <div className="space-y-4">
          {/* Pilihan 8 Jenis Paket */}
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {BANK_SOAL_PRESET_META.map((p, idx) => {
              const theme = getMenuTheme(idx);
              const matched = allPackets.find(
                (pkt) =>
                  pkt.subjectName === selectedSubject &&
                  pkt.presetId === p.id &&
                  (pkt.gradeLevel === (p.gradeXiiOnly ? 'XII' : selectedGrade) || pkt.gradeLevel === 'Semua'),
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
                    {matched && (
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold ${
                          isActive
                            ? 'bg-white/25 text-white'
                            : (matched.status || 'published') === 'published'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-600 text-white'
                        }`}
                      >
                        {(matched.status || 'published') === 'published' ? 'TERBIT' : 'DRAF'}
                      </span>
                    )}
                  </div>
                  <p className={`mt-1 text-[11px] ${isActive ? 'text-white/90' : 'opacity-80'}`}>{p.spec}</p>
                </button>
              );
            })}
          </div>

          {/* KARTU HUBUNG BUKU + BUAT OTOMATIS + PUBLIKASI */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-bold text-navy-900">
                    {presetMeta.label} — {selectedSubject} (Kelas {effectiveGrade})
                  </h4>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                      activePacket?.status === 'published'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {activePacket
                      ? activePacket.status === 'published'
                        ? 'Status: Dipublikasikan'
                        : 'Status: Draf'
                      : 'Belum Tersimpan'}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  {presetMeta.description} · Berisi <strong>{questions.length} butir soal</strong>.
                </p>
              </div>
              {presetId === 'tka' && (
                <a
                  href={TKA_REFERENCE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-violet-300 bg-violet-50 px-2.5 py-1 text-[11px] font-bold text-violet-800 hover:bg-violet-100"
                >
                  <span>Acuan TKA Pusmendik</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            {/* Pemilih WAJIB 1 Buku Bacaan Siswa + Tombol Buat Otomatis */}
            <div className="grid gap-3 lg:grid-cols-12 items-end rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
              <div className="lg:col-span-7">
                <label className="mb-1 flex items-center gap-1.5 text-xs font-bold text-emerald-950">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Wajib Hubungkan ke 1 Buku Bacaan Siswa (bahan_bacaan) *</span>
                </label>
                <select
                  value={selectedBookId}
                  onChange={(e) => setSelectedBookId(e.target.value)}
                  disabled={loadingBooks || generating}
                  className="w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900"
                >
                  {bookOptions.length === 0 ? (
                    <option value="">Belum ada buku untuk {selectedSubject}</option>
                  ) : (
                    bookOptions.map((b) => (
                      <option key={b.id} value={b.id}>
                        [{b.gradeLevel === 'Semua' ? 'Semua Kls' : `Kls ${b.gradeLevel}`} · {b.semester}] {b.chapterLabel} — {b.title}
                      </option>
                    ))
                  )}
                </select>
              </div>
              <div className="lg:col-span-5">
                <button
                  type="button"
                  disabled={generating || !selectedBook}
                  onClick={() => void handleGenerateFromBook()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95 disabled:opacity-50 cursor-pointer"
                >
                  {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                  <span>{generating ? 'Menyusun Soal dari Buku...' : 'Buat Otomatis dari Buku'}</span>
                </button>
              </div>
              {genProgress && (
                <div className="lg:col-span-12 rounded-md border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-indigo-800">
                  {genProgress}
                </div>
              )}
            </div>

            {/* Token 6 Digit: khusus UTS di sini; Ujian Semester Ganjil & Genap tetap diterbitkan Pengawas Ujian */}
            {presetId === 'uts' && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-950">
                    <KeyRound className="h-4 w-4 text-amber-700" />
                    <span>Gerbang Token 6 Digit Wajib ({presetMeta.label})</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={tokenClass}
                      onChange={(e) => setTokenClass(e.target.value)}
                      className="rounded border border-amber-300 bg-white px-2.5 py-1 text-xs font-semibold"
                    >
                      {CLASSROOM_NAMES.map((c) => (
                        <option key={c} value={c}>Kelas {c}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={issuingToken}
                      onClick={() => void handleIssueQuickToken()}
                      className="inline-flex items-center gap-1.5 rounded-md bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700 disabled:opacity-60 cursor-pointer"
                    >
                      {issuingToken ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <KeyRound className="h-3.5 w-3.5" />}
                      <span>Terbitkan Token 6 Digit</span>
                    </button>
                  </div>
                </div>
                {issuedTokenInfo && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs">
                    <span>
                      Token aktif Kelas <strong>{issuedTokenInfo.className}</strong>:{' '}
                      <strong className="ml-1 font-mono text-lg tracking-widest text-indigo-700">
                        {issuedTokenInfo.token}
                      </strong>
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Berlaku s/d {new Date(issuedTokenInfo.expiresAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                )}
              </div>
            )}

            {isSemesterExamPreset(presetId) && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950">
                <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <p>
                  <strong>Token Ujian Diterbitkan Pengawas:</strong> Untuk menjaga keamanan dan mencegah kesalahan jadwal, penerbitan token 6 digit{' '}
                  <strong>{presetMeta.label}</strong> tidak dilakukan di Bank Soal Guru. Token tetap diterbitkan khusus oleh{' '}
                  <strong>Pengawas Ujian</strong> melalui menu <strong>Ruang Pengawas Ujian</strong> saat jam ujian berlangsung.
                </p>
              </div>
            )}

            {/* Pengaturan Durasi, KKTP & Tombol Publikasi */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 items-end">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">Durasi (Menit)</label>
                <input
                  type="number"
                  min={5}
                  max={240}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value) || presetMeta.defaultDurationMinutes)}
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
              <button
                type="button"
                disabled={saving}
                onClick={() => void persistPacket('draft', questions)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Simpan Draf</span>
              </button>
              {activePacket?.status === 'published' ? (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleTogglePublishStatus('draft')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-rose-600 px-3 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Tarik dari Murid</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void persistPacket('published', questions)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Publikasikan ke Murid</span>
                </button>
              )}
            </div>

            {/* Target Kelas Ringkas */}
            <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-sky-950">
                  Target Kelas: {formatTargetClassesLabel(selectedTargetClasses, CLASSROOM_NAMES)} ({selectedTargetClasses.length}/{CLASSROOM_NAMES.length})
                </span>
                <button
                  type="button"
                  onClick={() => setShowClassChecklist((v) => !v)}
                  className="text-[11px] font-semibold text-sky-800 hover:underline cursor-pointer"
                >
                  {showClassChecklist ? 'Tutup Pilihan Kelas' : 'Pilih Kelas Sasaran'}
                </button>
              </div>
              {showClassChecklist && (
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    <button type="button" onClick={() => setSelectedTargetClasses([...CLASSROOM_NAMES])} className="rounded border border-emerald-300 bg-white px-2 py-0.5 text-[10px] font-bold text-emerald-800 cursor-pointer">Semua</button>
                    <button type="button" onClick={() => setSelectedTargetClasses(CLASSROOM_NAMES.filter((c) => /^X\d+$/.test(c)))} className="rounded border border-blue-300 bg-white px-2 py-0.5 text-[10px] font-bold text-blue-800 cursor-pointer">Kelas X</button>
                    <button type="button" onClick={() => setSelectedTargetClasses(CLASSROOM_NAMES.filter((c) => /^XI\d+$/.test(c)))} className="rounded border border-violet-300 bg-white px-2 py-0.5 text-[10px] font-bold text-violet-800 cursor-pointer">Kelas XI</button>
                    <button type="button" onClick={() => setSelectedTargetClasses(CLASSROOM_NAMES.filter((c) => /^XII\d+$/.test(c)))} className="rounded border border-amber-300 bg-white px-2 py-0.5 text-[10px] font-bold text-amber-800 cursor-pointer">Kelas XII</button>
                    <button type="button" onClick={() => setSelectedTargetClasses([])} className="rounded border border-rose-200 bg-white px-2 py-0.5 text-[10px] font-bold text-rose-700 cursor-pointer">Kosongkan</button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {CLASSROOM_NAMES.map((cls) => {
                      const checked = selectedTargetClasses.includes(cls);
                      return (
                        <button
                          key={cls}
                          type="button"
                          onClick={() =>
                            setSelectedTargetClasses((prev) =>
                              prev.includes(cls) ? prev.filter((c) => c !== cls) : [...prev, cls],
                            )
                          }
                          className={`rounded border px-2 py-0.5 text-[10px] font-bold cursor-pointer ${
                            checked ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-slate-200 bg-white text-slate-700'
                          }`}
                        >
                          {cls}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Toolbar Aksi Daftar Soal */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleToggleKeyVisibility()}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  showKeys ? MENU_THEMES.amber.active : MENU_THEMES.amber.inactive
                }`}
              >
                {showKeys ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>
                  {showKeys ? 'Sembunyikan Kunci & Pembahasan' : 'Tampilkan Kunci & Pembahasan'}
                </span>
              </button>
              <button
                type="button"
                onClick={openNewManualQuestion}
                className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Manual</span>
              </button>
              {activePacket && (
                confirmDeletePacket ? (
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleDeleteCurrentPacket()}
                      className="rounded-md bg-rose-600 px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
                    >
                      Ya, Hapus Paket
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeletePacket(false)}
                      className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeletePacket(true)}
                    className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Hapus Paket</span>
                  </button>
                )
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={questions.length === 0}
                onClick={() => handleExportDoc('word', false)}
                className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 disabled:opacity-50 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Word Siswa</span>
              </button>
              <button
                type="button"
                disabled={questions.length === 0}
                onClick={() => handleExportDoc('pdf', false)}
                className="inline-flex items-center gap-1 rounded-md border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF Siswa</span>
              </button>
              <button
                type="button"
                disabled={questions.length === 0}
                onClick={() => handleExportDoc('pdf', true)}
                className="inline-flex items-center gap-1 rounded-md border border-purple-300 bg-purple-50 px-2.5 py-1.5 text-xs font-semibold text-purple-800 disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF Kunci</span>
              </button>
            </div>
          </div>

          {/* FORM TAMBAH / EDIT SOAL MANUAL */}
          {showAddForm && (
            <form
              onSubmit={handleSaveManualQuestion}
              className="rounded-xl border border-blue-200 bg-blue-50/40 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-navy-900">
                  {editingId ? 'Edit Butir Soal' : 'Tambah Butir Soal'}
                </h4>
                <button type="button" onClick={() => setShowAddForm(false)} className="rounded p-1 hover:bg-white cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3 text-xs">
                <div>
                  <label className="mb-1 block font-semibold">Format Soal</label>
                  <select
                    value={draftFormat}
                    onChange={(e) => setDraftFormat(e.target.value as BankSoalQuestionFormat)}
                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                  >
                    <option value="PG">Pilihan Ganda (A–E)</option>
                    <option value="PG_KOMPLEKS">PG Kompleks (MCMA / &gt;1 Kunci)</option>
                    <option value="PG_KATEGORI">PG Kategori (Benar/Salah)</option>
                    <option value="Uraian">Essay / Uraian</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Kesulitan</label>
                  <select
                    value={draftDifficulty}
                    onChange={(e) => setDraftDifficulty(e.target.value as BankSoalDifficulty)}
                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                  >
                    <option value="Mudah">Mudah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Sulit">Sulit</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Topik / Bab Buku</label>
                  <input
                    value={draftTopic}
                    onChange={(e) => setDraftTopic(e.target.value)}
                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                  />
                </div>
              </div>
              <textarea
                rows={3}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="Rumusan pertanyaan..."
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-xs"
              />

              {(draftFormat === 'PG' || draftFormat === 'PG_KOMPLEKS') && (
                <div className="space-y-2">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {OPTION_KEYS.map((k) => (
                      <div key={k} className="flex items-center gap-2">
                        {draftFormat === 'PG_KOMPLEKS' ? (
                          <input
                            type="checkbox"
                            checked={draftCorrectMulti.includes(k)}
                            onChange={() =>
                              setDraftCorrectMulti((prev) =>
                                prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k].sort(),
                              )
                            }
                            title={`Tandai ${k} sebagai kunci benar`}
                          />
                        ) : (
                          <input
                            type="radio"
                            checked={draftCorrect === k}
                            onChange={() => setDraftCorrect(k)}
                            title={`Pilih ${k} sebagai kunci`}
                          />
                        )}
                        <span className="font-bold text-xs w-5">{k}.</span>
                        <input
                          value={draftOptions[k]}
                          onChange={(e) => setDraftOptions((prev) => ({ ...prev, [k]: e.target.value }))}
                          placeholder={`Opsi ${k}`}
                          className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                  <input
                    value={draftExplanation}
                    onChange={(e) => setDraftExplanation(e.target.value)}
                    placeholder="Pembahasan wajib..."
                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {draftFormat === 'PG_KATEGORI' && (
                <div className="space-y-2">
                  {draftStatements.map((st, idx) => (
                    <div key={st.id} className="flex items-center gap-2">
                      <input
                        value={st.text}
                        onChange={(e) =>
                          setDraftStatements((prev) =>
                            prev.map((x, i) => (i === idx ? { ...x, text: e.target.value } : x)),
                          )
                        }
                        placeholder={`Pernyataan ${idx + 1}`}
                        className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <select
                        value={st.isTrue ? 'B' : 'S'}
                        onChange={(e) =>
                          setDraftStatements((prev) =>
                            prev.map((x, i) => (i === idx ? { ...x, isTrue: e.target.value === 'B' } : x)),
                          )
                        }
                        className="rounded border border-slate-300 bg-white px-2 py-1.5 text-xs font-bold"
                      >
                        <option value="B">Benar</option>
                        <option value="S">Salah</option>
                      </select>
                    </div>
                  ))}
                  <input
                    value={draftExplanation}
                    onChange={(e) => setDraftExplanation(e.target.value)}
                    placeholder="Pembahasan wajib..."
                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {draftFormat === 'Uraian' && (
                <div className="grid gap-2 sm:grid-cols-2">
                  <textarea
                    rows={2}
                    value={draftModelAnswer}
                    onChange={(e) => setDraftModelAnswer(e.target.value)}
                    placeholder="Kunci / jawaban ideal..."
                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={draftRubric}
                    onChange={(e) => setDraftRubric(e.target.value)}
                    placeholder="Rubrik penilaian..."
                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowAddForm(false)} className="rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold cursor-pointer">
                  Batal
                </button>
                <button type="submit" className="rounded bg-navy-900 px-4 py-1.5 text-xs font-bold text-white cursor-pointer">
                  Simpan Butir
                </button>
              </div>
            </form>
          )}

          {/* DAFTAR SOAL */}
          {loadingPackets ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
              Memuat paket dari bank_soal...
            </div>
          ) : questions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-emerald-300 bg-white p-10 text-center space-y-2">
              <Sparkles className="mx-auto h-7 w-7 text-emerald-600" />
              <p className="text-sm font-bold text-navy-900">Paket ini belum memiliki soal.</p>
              <p className="text-xs text-slate-600">
                Pilih <strong>1 Buku Bacaan Siswa</strong> di atas lalu tekan{' '}
                <strong>Buat Otomatis dari Buku</strong> untuk menyusun {presetMeta.spec}.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {questions.map((q, idx) => {
                const fmt = q.questionFormat || (q.type === 'Uraian' ? 'Uraian' : 'PG');
                return (
                  <div key={q.id} className="rounded-lg border border-slate-200 bg-white p-4 space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-bold text-white">
                          No. {idx + 1}
                        </span>
                        <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800">
                          {fmt === 'PG_KOMPLEKS'
                            ? 'PG Kompleks'
                            : fmt === 'PG_KATEGORI'
                              ? 'PG Kategori'
                              : fmt === 'Uraian'
                                ? 'Essay'
                                : 'PG'}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                            q.sourceScope === 'nasional'
                              ? 'bg-amber-100 text-amber-900'
                              : q.sourceScope === 'tka'
                                ? 'bg-violet-100 text-violet-800'
                                : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {q.sourceScope === 'nasional'
                            ? 'Materi Nasional'
                            : q.sourceScope === 'tka'
                              ? 'TKA Kemendikdasmen'
                              : 'Isi Buku'}
                        </span>
                        {q.cognitiveLevel && (
                          <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                            {q.cognitiveLevel}
                          </span>
                        )}
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                          {q.difficulty}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditQuestion(q)}
                          className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-700 cursor-pointer"
                        >
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuestions((prev) => prev.filter((x) => x.id !== q.id))}
                          className="rounded border border-rose-200 bg-rose-50 p-1 text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm font-medium leading-relaxed text-slate-900">{q.questionText}</p>

                    {(fmt === 'PG' || fmt === 'PG_KOMPLEKS') && q.options && (
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {q.options.map((opt) => {
                          const isKey =
                            showKeys &&
                            (fmt === 'PG_KOMPLEKS'
                              ? (q.correctAnswers || []).includes(opt.key)
                              : q.correctAnswer === opt.key);
                          return (
                            <div
                              key={opt.key}
                              className={`rounded-md border px-3 py-1.5 text-xs ${
                                isKey
                                  ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-900'
                                  : 'border-slate-200 bg-slate-50/70 text-slate-700'
                              }`}
                            >
                              <span className="mr-1.5 font-bold">{opt.key}.</span>
                              {opt.text}
                              {isKey && <span className="ml-2 text-[10px] font-bold text-emerald-700">✓ Kunci</span>}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {fmt === 'PG_KATEGORI' && q.statements && (
                      <div className="overflow-x-auto rounded-md border border-slate-200">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                              <th className="px-3 py-1.5">Pernyataan</th>
                              {showKeys && <th className="px-3 py-1.5 w-24 text-center">Kunci</th>}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {q.statements.map((st) => (
                              <tr key={st.id}>
                                <td className="px-3 py-1.5">{st.text}</td>
                                {showKeys && (
                                  <td className="px-3 py-1.5 text-center font-bold text-emerald-700">
                                    {st.isTrue ? 'Benar' : 'Salah'}
                                  </td>
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {showKeys && fmt !== 'Uraian' && q.explanation && (
                      <div className="rounded-md border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
                        <strong>Pembahasan:</strong> {q.explanation}
                      </div>
                    )}

                    {showKeys && fmt === 'Uraian' && (q.modelAnswer || q.rubric) && (
                      <div className="rounded-md border border-violet-200 bg-violet-50/70 px-3 py-2 text-xs text-violet-950 space-y-1">
                        {q.modelAnswer && <p><strong>Kunci / Jawaban Ideal:</strong> {q.modelAnswer}</p>}
                        {q.rubric && <p><strong>Rubrik:</strong> {q.rubric}</p>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
