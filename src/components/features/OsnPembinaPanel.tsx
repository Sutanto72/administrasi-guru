import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  ClipboardCheck,
  CloudUpload,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Globe,
  KeyRound,
  Link2,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Send,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { OSN_BRANCHES, SCHOOL_IDENTITY } from '../../lib/constants';
import { MENU_THEMES, getMenuTheme } from '../../lib/menuColors';
import { BankSoalImportPanel, type BankSoalImportChannel } from './BankSoalImportPanel';
import { OsnAiGeneratorPanel } from './OsnAiGeneratorPanel';
import { OsnMuridPanel } from './OsnMuridPanel';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';
import { exportRowsToExcel } from '../../lib/tableExports';
import { formatPacketForExport } from '../../lib/bankSoalLibrary';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { isDriveUnauthorizedError } from '../../lib/googleDrive';
import { MEDIA_PROVIDER_LABELS } from '../../lib/mediaLinks';
import {
  buildAutoEvaluationSummary,
  saveOsnPacketTextToDrive,
} from '../../lib/osnEvaluation';
import {
  OSN_BRANCH_META,
  OSN_STAGES,
  buildOsnPacketIdForStage,
  getOsnBranchMeta,
  getOsnStageMeta,
  getOsnSummaryStats,
  type OsnBankPacket,
  type OsnStageId,
} from '../../lib/osnLibrary';
import {
  createOsnPembinaLink,
  deleteOsnPembinaLink,
  fetchActiveOsnTokens,
  fetchOsnPembinaLinks,
  fetchOsnSubmissions,
  fetchStaffOsnPackets,
  generateOsnQuestionExplanation,
  resetOsnBankTo2025,
  revokeOsnToken,
  rotateOsnToken,
  saveStaffOsnPacket,
  updateOsnEvaluation,
  updateOsnPacketVisibility,
  type OsnActiveTokenRecord,
  type OsnPembinaLink,
  type OsnSubmissionRecord,
} from '../../lib/osnStore';
import type {
  BankSoalDifficulty,
  BankSoalOptionKey,
  BankSoalQuestion,
} from '../../lib/bankSoalTypes';
import type { AuthUser } from '../../types/app';
import { GoogleDriveButton } from '../ui/GoogleDriveButton';
import { NoticeBanner } from '../ui/NoticeBanner';
import { OsnEvaluationCard } from './OsnEvaluationCard';

interface OsnPembinaPanelProps {
  selectedBranch: string;
  onChangeBranch: (branch: string) => void;
  user: AuthUser | null;
  dbConnected: boolean;
}

type PanelMode = 'paket' | 'semua-cabang' | 'hasil-peserta' | 'evaluasi' | 'link-murid';

const OPTION_KEYS: BankSoalOptionKey[] = ['A', 'B', 'C', 'D', 'E'];

function formatCountdown(expiresAt: string, nowMs: number): string {
  const diffSec = Math.max(0, Math.floor((new Date(expiresAt).getTime() - nowMs) / 1000));
  if (diffSec === 0) return 'Kedaluwarsa';
  const h = Math.floor(diffSec / 3600);
  const m = Math.floor((diffSec % 3600) / 60);
  const s = diffSec % 60;
  if (h > 0) return `${h}j ${String(m).padStart(2, '0')}m`;
  return `${m}m ${String(s).padStart(2, '0')}d`;
}

export function OsnPembinaPanel({
  selectedBranch,
  onChangeBranch,
  user,
  dbConnected,
}: OsnPembinaPanelProps) {
  const { isConnected: isDriveConnected, userEmail: driveEmail, markUnauthorized } = useGoogleDrive();
  const [panelMode, setPanelMode] = useState<PanelMode>('paket');
  const [viewAsStudent, setViewAsStudent] = useState(false);
  const [selectedStage, setSelectedStage] = useState<OsnStageId>('OSNK');
  const [staffPackets, setStaffPackets] = useState<OsnBankPacket[]>([]);
  const [loadingPackets, setLoadingPackets] = useState(false);
  const [savingPacket, setSavingPacket] = useState(false);
  const [generatingExpId, setGeneratingExpId] = useState<string | null>(null);
  const [confirmReset2025, setConfirmReset2025] = useState(false);
  const [showKeys, setShowKeys] = useState(true);
  const [submissions, setSubmissions] = useState<OsnSubmissionRecord[]>([]);
  const [isAdminView, setIsAdminView] = useState(false);
  const [adminScopeAll, setAdminScopeAll] = useState(false);
  const [loadingSubs, setLoadingSubs] = useState(false);

  // Ruang Evaluasi Pembimbing
  const [selectedEvalId, setSelectedEvalId] = useState<string>('');
  const [evalNoteDraft, setEvalNoteDraft] = useState('');
  const [evalAutoTextDraft, setEvalAutoTextDraft] = useState('');
  const [savingEval, setSavingEval] = useState(false);

  // Link Pembinaan yang dikirim ke Ruang OSN Murid
  const [pembinaLinks, setPembinaLinks] = useState<OsnPembinaLink[]>([]);
  const [loadingLinks, setLoadingLinks] = useState(false);
  const [newLinkTitle, setNewLinkTitle] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newLinkNotes, setNewLinkNotes] = useState('');
  const [sendingLink, setSendingLink] = useState(false);
  const [confirmDeleteLinkId, setConfirmDeleteLinkId] = useState<string | null>(null);

  // Token OSN Pribadi Pembimbing
  const [activeTokens, setActiveTokens] = useState<OsnActiveTokenRecord[]>([]);
  const [tokenDuration, setTokenDuration] = useState<number>(90);
  const [rotatingToken, setRotatingToken] = useState(false);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [confirmRevokeToken, setConfirmRevokeToken] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  // Simpan paket ke Google Drive pembimbing
  const [savingPacketDrive, setSavingPacketDrive] = useState(false);

  // Pengaturan publikasi ke Ruang OSN Murid (tanpa kelas)
  const branchMeta = useMemo(() => getOsnBranchMeta(selectedBranch), [selectedBranch]);
  const stageMeta = useMemo(() => getOsnStageMeta(selectedStage), [selectedStage]);
  const [durationMinutes, setDurationMinutes] = useState<number>(stageMeta.defaultDurationMinutes);
  const [kktp, setKktp] = useState<number>(stageMeta.defaultKktp);
  const [publishing, setPublishing] = useState(false);
  const [confirmUnpublishId, setConfirmUnpublishId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
  } | null>(null);

  // Tambah / Edit soal manual
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAiGenerator, setShowAiGenerator] = useState(false);
  const [importChannel, setImportChannel] = useState<BankSoalImportChannel | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftType, setDraftType] = useState<'PG' | 'Uraian'>('PG');
  const [draftDifficulty, setDraftDifficulty] = useState<BankSoalDifficulty>('Sedang');
  const [draftTopic, setDraftTopic] = useState('Konsep Olimpiade');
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

  const stats = useMemo(() => getOsnSummaryStats(), []);

  const activePacket = useMemo(() => {
    const exact = staffPackets.find(
      (p) => p.branchName === selectedBranch && p.stage === selectedStage,
    );
    if (exact) return exact;
    return {
      id: buildOsnPacketIdForStage(selectedBranch, selectedStage),
      branchName: selectedBranch,
      stage: selectedStage,
      volume: stageMeta.volume,
      title: `${stageMeta.label} ${selectedBranch} 2025 (${stageMeta.volume})`,
      academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
      durationMinutes: stageMeta.defaultDurationMinutes,
      kktp: stageMeta.defaultKktp,
      instructions: `Kerjakan paket ${stageMeta.label} cabang ${selectedBranch} secara mandiri dan jujur. Token dari pembimbing wajib aktif saat masuk ruangan.`,
      status: 'draft' as const,
      showExplanationAfterSubmit: true,
      pdfUrl: stageMeta.pdfUrl,
      pdfPage: 1,
      sourceLabel: `${stageMeta.label} 2025`,
      questions: [],
    } satisfies OsnBankPacket;
  }, [staffPackets, selectedBranch, selectedStage, stageMeta]);

  const questions = activePacket.questions;
  const publishedList = useMemo(
    () => staffPackets.filter((p) => p.status === 'published'),
    [staffPackets],
  );
  const showExpAfter = activePacket.showExplanationAfterSubmit;

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setDurationMinutes(activePacket.durationMinutes || stageMeta.defaultDurationMinutes);
    setKktp(activePacket.kktp || stageMeta.defaultKktp);
  }, [activePacket.id, activePacket.durationMinutes, activePacket.kktp, stageMeta.defaultDurationMinutes, stageMeta.defaultKktp]);

  useEffect(() => {
    setShowAddForm(false);
    setShowAiGenerator(false);
    setImportChannel(null);
    setEditingId(null);
    setConfirmReset2025(false);
  }, [selectedBranch, selectedStage]);

  const loadPublished = useCallback(async () => {
    setLoadingPackets(true);
    try {
      const res = await fetchStaffOsnPackets();
      setStaffPackets(res.data || []);
    } finally {
      setLoadingPackets(false);
    }
  }, []);

  const loadTokens = useCallback(async () => {
    if (!user) {
      setActiveTokens([]);
      return;
    }
    try {
      const list = await fetchActiveOsnTokens();
      setActiveTokens(list);
    } catch {
      // keep silent if unauthenticated
    }
  }, [user]);

  const loadSubmissions = useCallback(async () => {
    if (!user) {
      setSubmissions([]);
      return;
    }
    setLoadingSubs(true);
    try {
      const res = await fetchOsnSubmissions({
        branchName: selectedBranch,
        scope: adminScopeAll ? 'all' : 'mine',
      });
      const rows = res.data || [];
      setSubmissions(rows);
      setIsAdminView(Boolean(res.isAdminView));
      setSelectedEvalId((prev) =>
        prev && rows.some((r) => r.id === prev) ? prev : rows[0]?.id || '',
      );
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memuat hasil peserta OSN.',
      });
    } finally {
      setLoadingSubs(false);
    }
  }, [selectedBranch, user, adminScopeAll]);

  const loadLinks = useCallback(async () => {
    setLoadingLinks(true);
    try {
      const list = await fetchOsnPembinaLinks(selectedBranch);
      setPembinaLinks(list);
    } catch {
      setPembinaLinks([]);
    } finally {
      setLoadingLinks(false);
    }
  }, [selectedBranch]);

  useEffect(() => {
    void loadPublished();
    void loadTokens();
    void loadLinks();
  }, [loadPublished, loadTokens, loadLinks]);

  useEffect(() => {
    if (panelMode === 'hasil-peserta' || panelMode === 'evaluasi') {
      void loadSubmissions();
    }
  }, [panelMode, loadSubmissions]);

  const selectedEvalRecord = useMemo(
    () => submissions.find((s) => s.id === selectedEvalId) || null,
    [submissions, selectedEvalId],
  );

  useEffect(() => {
    if (!selectedEvalRecord) {
      setEvalNoteDraft('');
      setEvalAutoTextDraft('');
      return;
    }
    setEvalNoteDraft(selectedEvalRecord.pembinaNote || '');
    setEvalAutoTextDraft(
      selectedEvalRecord.autoEvaluationText ||
        buildAutoEvaluationSummary({
          studentName: selectedEvalRecord.studentName,
          branchName: selectedEvalRecord.branchName,
          score: selectedEvalRecord.score,
          kktp: selectedEvalRecord.kktp,
          pgCorrect: selectedEvalRecord.pgCorrect,
          pgTotal: selectedEvalRecord.pgTotal,
          uraianTotal: selectedEvalRecord.uraianTotal,
          topicStats: selectedEvalRecord.topicStats,
          durationUsedSeconds: selectedEvalRecord.durationUsedSeconds,
        }).autoEvaluationText,
    );
  }, [selectedEvalRecord]);

  const activeBranchToken = useMemo(
    () =>
      activeTokens.find(
        (t) =>
          t.branchName === selectedBranch &&
          new Date(t.expiresAt).getTime() > nowMs,
      ) || null,
    [activeTokens, selectedBranch, nowMs],
  );

  const activePublishedPacket = useMemo(
    () => (activePacket.status === 'published' ? activePacket : null),
    [activePacket],
  );

  const pgCount = useMemo(() => questions.filter((q) => q.type === 'PG').length, [questions]);
  const uraianCount = useMemo(() => questions.filter((q) => q.type === 'Uraian').length, [questions]);

  async function handleGenerateToken() {
    if (!user) {
      setNotice({
        variant: 'warning',
        message: 'Masuk sebagai akun Guru Pembimbing terlebih dahulu untuk menerbitkan token OSN pribadi Anda.',
      });
      return;
    }
    setRotatingToken(true);
    setNotice(null);
    try {
      const created = await rotateOsnToken({
        branchName: selectedBranch,
        durationMinutes: tokenDuration,
      });
      await loadTokens();
      setNotice({
        variant: 'success',
        message: `Token OSN pribadi Anda untuk cabang ${selectedBranch} berhasil diterbitkan (${created.token}). Hasil siswa yang memakai token ini otomatis masuk ke akun Anda.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menerbitkan token OSN.',
      });
    } finally {
      setRotatingToken(false);
    }
  }

  async function handleRevokeToken(token: string) {
    try {
      const res = await revokeOsnToken(token);
      setActiveTokens(res.data || []);
      setConfirmRevokeToken(null);
      setNotice({ variant: 'info', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mencabut token OSN.',
      });
    }
  }

  async function handleCopyToken(token: string) {
    try {
      await navigator.clipboard.writeText(token);
      setCopiedToken(token);
      window.setTimeout(() => setCopiedToken((prev) => (prev === token ? null : prev)), 2000);
    } catch {
      // clipboard fallback ignored
    }
  }

  async function handleSaveEvaluation() {
    if (!selectedEvalRecord) return;
    setSavingEval(true);
    setNotice(null);
    try {
      const res = await updateOsnEvaluation(selectedEvalRecord.id, {
        pembinaNote: evalNoteDraft,
        autoEvaluationText: evalAutoTextDraft,
        evaluationStatus: 'Sudah Dievaluasi Pembina',
      });
      setSubmissions((prev) => prev.map((r) => (r.id === res.data.id ? res.data : r)));
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan evaluasi peserta.',
      });
    } finally {
      setSavingEval(false);
    }
  }

  function handleResetAutoDescription() {
    if (!selectedEvalRecord) return;
    const computed = buildAutoEvaluationSummary({
      studentName: selectedEvalRecord.studentName,
      branchName: selectedEvalRecord.branchName,
      score: selectedEvalRecord.score,
      kktp: selectedEvalRecord.kktp,
      pgCorrect: selectedEvalRecord.pgCorrect,
      pgTotal: selectedEvalRecord.pgTotal,
      uraianTotal: selectedEvalRecord.uraianTotal,
      topicStats: selectedEvalRecord.topicStats,
      durationUsedSeconds: selectedEvalRecord.durationUsedSeconds,
    });
    setEvalAutoTextDraft(computed.autoEvaluationText);
  }

  async function handleSendLinkToMurid(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      setNotice({ variant: 'warning', message: 'Masuk sebagai akun Pembimbing terlebih dahulu untuk mengirim link ke Ruang Murid.' });
      return;
    }
    if (!newLinkTitle.trim() || !newLinkUrl.trim()) {
      setNotice({ variant: 'warning', message: 'Lengkapi judul dan alamat URL link pembinaan.' });
      return;
    }
    setSendingLink(true);
    setNotice(null);
    try {
      const res = await createOsnPembinaLink({
        branchName: selectedBranch,
        title: newLinkTitle.trim(),
        url: newLinkUrl.trim(),
        notes: newLinkNotes.trim() || undefined,
      });
      setPembinaLinks((prev) => [res.data, ...prev]);
      setNewLinkTitle('');
      setNewLinkUrl('');
      setNewLinkNotes('');
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mengirim link pembinaan.',
      });
    } finally {
      setSendingLink(false);
    }
  }

  async function handleDeleteLink(id: string) {
    try {
      const res = await deleteOsnPembinaLink(id);
      setPembinaLinks((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteLinkId(null);
      setNotice({ variant: 'info', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menghapus link pembinaan.',
      });
    }
  }

  function openNewQuestionForm() {
    setEditingId(null);
    setDraftType('PG');
    setDraftDifficulty('Sedang');
    setDraftTopic(questions[0]?.topic || `Konsep ${selectedBranch}`);
    setDraftText('');
    setDraftOptions({ A: '', B: '', C: '', D: '', E: '' });
    setDraftCorrect('A');
    setDraftExplanation('');
    setDraftModelAnswer('');
    setDraftRubric('Ketepatan konsep (60%), langkah penyelesaian & kesimpulan (40%).');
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
      id: editingId || `osn-custom-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subjectName: selectedBranch,
      type: draftType,
      difficulty: draftDifficulty,
      semesterTag: 'Semua',
      topic: draftTopic.trim() || `Konsep ${selectedBranch}`,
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
    void persistPacketQuestions(
      next,
      editingId
        ? 'Perubahan soal OSN disimpan langsung ke database tunggal.'
        : 'Soal OSN baru berhasil ditambahkan ke database tunggal.',
    );
    setShowAddForm(false);
    setEditingId(null);
  }

  async function persistPacketQuestions(
    nextQuestions: BankSoalQuestion[],
    successMsg: string,
    overrideStatus?: 'draft' | 'published',
  ): Promise<boolean> {
    const nextPacket: OsnBankPacket = {
      ...activePacket,
      status: overrideStatus ?? activePacket.status,
      durationMinutes: Math.max(5, Math.min(300, durationMinutes || stageMeta.defaultDurationMinutes)),
      kktp: Math.max(1, Math.min(100, kktp || branchMeta.defaultKktp)),
      questions: nextQuestions,
    };
    setStaffPackets((prev) => {
      const exists = prev.some((p) => p.id === nextPacket.id);
      return exists ? prev.map((p) => (p.id === nextPacket.id ? nextPacket : p)) : [...prev, nextPacket];
    });
    setSavingPacket(true);
    try {
      const res = await saveStaffOsnPacket(nextPacket);
      setStaffPackets((prev) =>
        prev.some((p) => p.id === res.data.id)
          ? prev.map((p) => (p.id === res.data.id ? res.data : p))
          : [...prev, res.data],
      );
      setNotice({ variant: 'success', message: res.message || successMsg });
      return true;
    } catch (err) {
      setNotice({
        variant: 'warning',
        message:
          err instanceof Error
            ? `Belum tersimpan ke server (${err.message}). Masuk sebagai Guru Pembimbing untuk menyimpan ke database tunggal.`
            : 'Perubahan belum tersimpan ke server.',
      });
      return false;
    } finally {
      setSavingPacket(false);
    }
  }

  function handleDeleteQuestion(id: string) {
    const next = questions.filter((q) => q.id !== id);
    if (next.length === 0) {
      setNotice({ variant: 'warning', message: 'Minimal sisakan 1 butir soal dalam paket OSN.' });
      return;
    }
    void persistPacketQuestions(next, 'Butir soal dihapus dari database tunggal OSN.');
  }

  async function handleResetLibrary() {
    setPublishing(true);
    setConfirmReset2025(false);
    try {
      const res = await resetOsnBankTo2025();
      setStaffPackets(res.data || []);
      setNotice({
        variant: 'success',
        message: res.message || 'Seluruh 36 paket resmi OSN 2025 Jilid 1 & 2 berhasil dimuat ulang.',
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memuat ulang Bank Soal OSN 2025.',
      });
    } finally {
      setPublishing(false);
    }
  }

  async function handleTogglePublishStatus(nextStatus: 'draft' | 'published') {
    if (nextStatus === 'published' && questions.length === 0) {
      setNotice({ variant: 'warning', message: 'Tambahkan minimal 1 butir soal sebelum dipublikasikan.' });
      return;
    }
    setPublishing(true);
    setNotice(null);
    try {
      const res = await updateOsnPacketVisibility(activePacket.id, {
        status: nextStatus,
        durationMinutes: Math.max(5, Math.min(300, durationMinutes || stageMeta.defaultDurationMinutes)),
        kktp: Math.max(1, Math.min(100, kktp || branchMeta.defaultKktp)),
      });
      setStaffPackets((prev) =>
        prev.some((p) => p.id === res.data.id)
          ? prev.map((p) => (p.id === res.data.id ? res.data : p))
          : [...prev, res.data],
      );
      setConfirmUnpublishId(null);
      setNotice({ variant: nextStatus === 'published' ? 'success' : 'info', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Gagal mengubah status publikasi. Pastikan Anda sudah masuk sebagai Pembimbing OSN.',
      });
    } finally {
      setPublishing(false);
    }
  }

  async function handleToggleShowExplanation(nextValue: boolean) {
    setPublishing(true);
    setNotice(null);
    try {
      const res = await updateOsnPacketVisibility(activePacket.id, {
        showExplanationAfterSubmit: nextValue,
      });
      setStaffPackets((prev) =>
        prev.some((p) => p.id === res.data.id)
          ? prev.map((p) => (p.id === res.data.id ? res.data : p))
          : [...prev, res.data],
      );
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memperbarui pengaturan kunci & pembahasan.',
      });
    } finally {
      setPublishing(false);
    }
  }

  async function handleAutoGenerateExplanation(q: BankSoalQuestion) {
    setGeneratingExpId(q.id);
    setNotice(null);
    try {
      const res = await generateOsnQuestionExplanation({
        branchName: selectedBranch,
        stage: selectedStage,
        question: q,
      });
      const updatedQ: BankSoalQuestion = {
        ...q,
        ...(q.type === 'PG'
          ? { explanation: res.explanation || q.explanation }
          : {
              modelAnswer: res.modelAnswer || q.modelAnswer,
              rubric: res.rubric || q.rubric,
            }),
      };
      const next = questions.map((item) => (item.id === q.id ? updatedQ : item));
      await persistPacketQuestions(next, res.message || 'Pembahasan otomatis dibuat dan disimpan.');
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal membuat pembahasan otomatis.',
      });
    } finally {
      setGeneratingExpId(null);
    }
  }

  async function handleApplyImportedQuestions(
    newQuestions: BankSoalQuestion[],
    mode: 'append' | 'replace',
    publishImmediately: boolean,
  ) {
    const next = mode === 'replace' ? newQuestions : [...questions, ...newQuestions];
    setImportChannel(null);
    setShowAiGenerator(false);
    await persistPacketQuestions(
      next,
      mode === 'replace'
        ? `Seluruh isi paket ${activePacket.title} diganti dengan ${newQuestions.length} soal baru.`
        : `${newQuestions.length} soal baru berhasil ditambahkan ke ${activePacket.title}.`,
      publishImmediately ? 'published' : undefined,
    );
  }

  async function handleUnpublish(id: string) {
    if (id === activePacket.id) {
      await handleTogglePublishStatus('draft');
      return;
    }
    try {
      const res = await updateOsnPacketVisibility(id, { status: 'draft' });
      setStaffPackets((prev) => prev.map((p) => (p.id === res.data.id ? res.data : p)));
      setConfirmUnpublishId(null);
      setNotice({ variant: 'info', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menarik paket dari Ruang Murid.',
      });
    }
  }

  function handleExportDoc(kind: 'word' | 'pdf', includeKeys: boolean) {
    const title = `Pembinaan OSN - ${selectedBranch}`;
    const text = formatPacketForExport({
      title,
      subjectName: selectedBranch,
      presetLabel: 'Pembinaan OSN',
      gradeLevel: 'OSN',
      semester: SCHOOL_IDENTITY.defaultSemester,
      academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
      durationMinutes,
      kktp,
      instructions: `Kerjakan seluruh soal Pembinaan OSN cabang ${selectedBranch} dengan teliti dan jujur.`,
      questions,
      includeKeys,
      teacherName: user?.fullName,
      teacherNip: user?.nip || undefined,
    });
    const docTitle = includeKeys ? `${title} - Kunci Pembimbing` : `${title} - Naskah Peserta`;
    const subtitle = `SMAN 2 Buay Bahuga · Pembinaan OSN · ${SCHOOL_IDENTITY.defaultAcademicYear}`;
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

  async function handleSavePacketToDrive() {
    setSavingPacketDrive(true);
    setNotice(null);
    try {
      const content = formatPacketForExport({
        title: `Pembinaan OSN - ${selectedBranch}`,
        subjectName: selectedBranch,
        presetLabel: 'Pembinaan OSN',
        gradeLevel: 'OSN',
        semester: SCHOOL_IDENTITY.defaultSemester,
        academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
        durationMinutes,
        kktp,
        instructions: `Kerjakan seluruh soal Pembinaan OSN cabang ${selectedBranch} dengan teliti dan jujur.`,
        questions,
        includeKeys: true,
        teacherName: user?.fullName,
        teacherNip: user?.nip || undefined,
      });
      const uploaded = await saveOsnPacketTextToDrive({
        branchName: selectedBranch,
        title: `Bank Soal & Kunci Pembinaan OSN ${selectedBranch}`,
        content,
        suffix: 'Paket_Soal',
      });
      setNotice({
        variant: 'success',
        message: `Paket soal OSN ${selectedBranch} berhasil disimpan ke Google Drive Anda (${driveEmail || 'terhubung'}) folder "${uploaded.folderName}".`,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan paket soal ke Google Drive.',
      });
    } finally {
      setSavingPacketDrive(false);
    }
  }

  function handleExportSubmissionsExcel() {
    if (submissions.length === 0) return;
    exportRowsToExcel(
      `Rekap_Evaluasi_OSN_${selectedBranch.replace(/[^A-Za-z0-9]+/g, '_')}.xlsx`,
      `OSN ${selectedBranch}`,
      submissions.map((s) => ({
        'Waktu Kirim': new Date(s.submittedAt).toLocaleString('id-ID'),
        'Nama Peserta': s.studentName,
        'NISN / No Peserta': s.examNumber || '-',
        Kelas: s.className || '-',
        'Cabang OSN': s.branchName,
        Pembimbing: s.issuedByName || s.publishedByName || '-',
        'PG Benar': s.pgCorrect,
        'Total PG': s.pgTotal,
        Skor: s.pgTotal > 0 ? s.score : '-',
        Target: s.kktp,
        Status: s.pgTotal > 0 ? s.status : 'Menunggu Koreksi Pembimbing',
        'Deskripsi Evaluasi Otomatis': s.autoEvaluationText || '-',
        'Catatan Pembimbing': s.pembinaNote || '-',
      })),
    );
  }

  if (viewAsStudent) {
    return (
      <OsnMuridPanel
        user={user}
        previewMode
        previewBranch={selectedBranch}
        previewStage={selectedStage}
        onExitPreview={() => setViewAsStudent(false)}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Header Ringkasan & Token Pribadi Pembimbing */}
      <div className="rounded-xl border border-cyan-200 bg-gradient-to-r from-cyan-50 via-white to-emerald-50 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-cyan-700 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Pembinaan OSN 2025 · Penyimpanan Tunggal (osn_bank_soal)</span>
            </div>
            <h3 className="text-base font-bold text-navy-900 sm:text-lg">
              Cabang {selectedBranch} — {stageMeta.shortLabel} ({stageMeta.volume})
            </h3>
            <p className="max-w-2xl text-xs text-slate-600">
              Bank soal OSN resmi Jilid 1 &amp; 2 (9 cabang × 4 tahap = <strong>{stats.packetCount} paket</strong>). Satu sumber database: murid hanya melihat paket yang sudah <strong>Dipublikasikan</strong>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewAsStudent(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-navy-800 cursor-pointer whitespace-nowrap"
            >
              <Eye className="h-3.5 w-3.5 text-gold-500" />
              <span>Lihat Sebagai Murid</span>
            </button>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg border border-cyan-200 bg-white px-3 py-1.5">
                <p className="font-mono text-base font-extrabold text-cyan-800 tabular-nums">{stats.branchCount}</p>
                <p className="text-[10px] font-semibold text-slate-600">Cabang</p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-white px-3 py-1.5">
                <p className="font-mono text-base font-extrabold text-emerald-700 tabular-nums">{publishedList.length}</p>
                <p className="text-[10px] font-semibold text-slate-600">Terbit</p>
              </div>
              <div className="rounded-lg border border-amber-200 bg-white px-3 py-1.5">
                <p className="font-mono text-base font-extrabold text-amber-700 tabular-nums">
                  {activeTokens.filter((t) => new Date(t.expiresAt).getTime() > nowMs).length}
                </p>
                <p className="text-[10px] font-semibold text-slate-600">Token</p>
              </div>
            </div>
          </div>
        </div>

        {/* Panel Penerbitan Token Pribadi Pembimbing */}
        <div className="rounded-lg border border-amber-200 bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                <KeyRound className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-navy-900">
                  Token Pribadi Pembimbing — Cabang {selectedBranch}
                </h4>
                <p className="text-[11px] text-slate-500">
                  Token Anda tidak menimpa token pembimbing lain. Peserta yang menggunakan token ini otomatis tercatat di bimbingan Anda.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={tokenDuration}
                onChange={(e) => setTokenDuration(Number(e.target.value))}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
              >
                {[30, 60, 90, 120, 180].map((m) => (
                  <option key={m} value={m}>
                    Berlaku {m} menit
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={rotatingToken || !user}
                onClick={() => void handleGenerateToken()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-amber-700 disabled:opacity-50 cursor-pointer whitespace-nowrap"
              >
                {rotatingToken ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
                <span>{activeBranchToken ? 'Ganti Token Saya' : 'Terbitkan Token Saya'}</span>
              </button>
            </div>
          </div>

          {!user && (
            <p className="text-xs text-amber-800">
              Masuk sebagai akun Guru Pembimbing OSN untuk menerbitkan atau mencabut token pribadi Anda.
            </p>
          )}

          {activeBranchToken ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-2xl font-extrabold tracking-[0.22em] text-navy-900">
                  {activeBranchToken.token}
                </span>
                <div className="text-xs text-emerald-900">
                  <p className="font-bold">Aktif · {activeBranchToken.branchName} · {activeBranchToken.issuedByName || user?.fullName}</p>
                  <p className="text-[11px] tabular-nums">
                    Sisa waktu: <strong>{formatCountdown(activeBranchToken.expiresAt, nowMs)}</strong>
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyToken(activeBranchToken.token)}
                  className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                >
                  {copiedToken === activeBranchToken.token ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedToken === activeBranchToken.token ? 'Disalin' : 'Salin Token'}</span>
                </button>
                {confirmRevokeToken === activeBranchToken.token ? (
                  <span className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => void handleRevokeToken(activeBranchToken.token)}
                      className="rounded bg-rose-600 px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
                    >
                      Ya, Cabut
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmRevokeToken(null)}
                      className="rounded border border-slate-300 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      Batal
                    </button>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmRevokeToken(activeBranchToken.token)}
                    className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    Cabut
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
              Anda belum memiliki token aktif untuk cabang <strong>{selectedBranch}</strong>. Klik <strong>Terbitkan Token Saya</strong> agar siswa bimbingan Anda bisa masuk.
            </div>
          )}
        </div>

        {/* Sub-navigasi mode panel */}
        <div className="flex flex-wrap gap-2 border-t border-cyan-200/60 pt-3">
          <button
            type="button"
            onClick={() => setPanelMode('paket')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'paket' ? MENU_THEMES.blue.active : MENU_THEMES.blue.inactive
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Paket Soal OSN</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('semua-cabang')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'semua-cabang' ? MENU_THEMES.indigo.active : MENU_THEMES.indigo.inactive
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>9 Cabang OSN</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('hasil-peserta')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'hasil-peserta' ? MENU_THEMES.emerald.active : MENU_THEMES.emerald.inactive
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Hasil Peserta</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('evaluasi')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'evaluasi' ? MENU_THEMES.amber.active : MENU_THEMES.amber.inactive
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ruang Evaluasi</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('link-murid')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'link-murid' ? MENU_THEMES.violet.active : MENU_THEMES.violet.inactive
            }`}
          >
            <Link2 className="h-3.5 w-3.5" />
            <span>Link untuk Murid ({pembinaLinks.length})</span>
          </button>
        </div>
      </div>

      {!dbConnected && (
        <NoticeBanner
          variant="warning"
          message="Database Supabase belum terhubung. Paket soal dan token disimpan sementara di server/perangkat aktif."
        />
      )}

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* MODE: LINK PEMBIMBING UNTUK RUANG OSN MURID */}
      {panelMode === 'link-murid' && (
        <div className="space-y-4">
          <form
            onSubmit={handleSendLinkToMurid}
            className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
          >
            <div className="border-b border-slate-100 pb-2.5">
              <h4 className="text-sm font-bold text-navy-900">
                Kirim Link Materi ke Ruang OSN Murid — Cabang {selectedBranch}
              </h4>
              <p className="text-xs text-slate-500">
                Tautan yang Anda kirim di sini akan tampil sebagai daftar baca saja (tanpa form edit) di bagian <strong>Link dari Pembimbing</strong> pada Ruang OSN Murid.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Judul Link / Materi</label>
                <input
                  required
                  value={newLinkTitle}
                  onChange={(e) => setNewLinkTitle(e.target.value)}
                  placeholder={`Contoh: Pembahasan Soal OSN ${selectedBranch} 2025`}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Alamat URL (YouTube / Google Drive / Web)</label>
                <input
                  required
                  value={newLinkUrl}
                  onChange={(e) => setNewLinkUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Catatan Singkat (Opsional)</label>
              <input
                value={newLinkNotes}
                onChange={(e) => setNewLinkNotes(e.target.value)}
                placeholder="Arahan singkat bagi peserta sebelum membuka link..."
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={sendingLink || !user}
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                {sendingLink ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                <span>Kirim Link ke Ruang OSN Murid</span>
              </button>
            </div>
          </form>

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-navy-900">
                Daftar Link Terkirim — {selectedBranch} ({pembinaLinks.length})
              </h4>
              <button
                type="button"
                onClick={() => void loadLinks()}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <RefreshCw className={`h-3 w-3 ${loadingLinks ? 'animate-spin' : ''}`} />
                <span>Muat Ulang</span>
              </button>
            </div>
            {pembinaLinks.length === 0 ? (
              <p className="py-4 text-center text-xs text-slate-500">
                Belum ada link yang dikirim untuk cabang {selectedBranch}.
              </p>
            ) : (
              <div className="space-y-2">
                {pembinaLinks.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3"
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-cyan-800 border border-cyan-200">
                          {MEDIA_PROVIDER_LABELS[item.provider] || 'Tautan'}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-600">
                          Pembimbing: {item.pembimbingName}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-navy-900">{item.title}</p>
                      {item.notes && <p className="text-[11px] text-slate-600">{item.notes}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Buka</span>
                      </a>
                      {(item.isMine || isAdminView) && (
                        confirmDeleteLinkId === item.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => void handleDeleteLink(item.id)}
                              className="rounded bg-rose-600 px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteLinkId(null)}
                              className="rounded border border-slate-300 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteLinkId(item.id)}
                            className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Hapus</span>
                          </button>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE: RUANG EVALUASI PESERTA OSN */}
      {panelMode === 'evaluasi' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/60 px-5 py-3.5">
            <div>
              <h4 className="text-sm font-bold text-navy-900">
                Ruang Evaluasi Hasil Tes OSN — {selectedBranch}
              </h4>
              <p className="text-xs text-slate-600">
                Deskripsi hasil tes dibuat otomatis dari skor dan penguasaan tiap topik. Tambahkan arahan pembimbing lalu simpan agar otomatis muncul di bagian evaluasi siswa.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {isAdminView && (
                <button
                  type="button"
                  onClick={() => setAdminScopeAll((v) => !v)}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
                >
                  {adminScopeAll ? 'Semua Pembimbing' : 'Bimbingan Saya'}
                </button>
              )}
              <button
                type="button"
                onClick={() => void loadSubmissions()}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingSubs ? 'animate-spin' : ''}`} />
                <span>Muat Ulang</span>
              </button>
            </div>
          </div>

          {submissions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-xs text-slate-500">
              Belum ada peserta bimbingan Anda yang mengirim tes OSN pada cabang {selectedBranch}.
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
              {/* Daftar Peserta */}
              <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1.5 max-h-[560px] overflow-y-auto">
                <p className="px-2 pb-1 text-[11px] font-bold uppercase text-slate-500">
                  Pilih Peserta ({submissions.length})
                </p>
                {submissions.map((s) => {
                  const isSel = s.id === selectedEvalId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedEvalId(s.id)}
                      className={`w-full rounded-lg border p-2.5 text-left transition-all cursor-pointer ${
                        isSel
                          ? 'border-navy-900 bg-navy-900 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-bold">{s.studentName}</p>
                        <span
                          className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                            isSel ? 'bg-white/20 text-white' : s.score >= s.kktp ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {s.pgTotal > 0 ? s.score : 'Ur.'}
                        </span>
                      </div>
                      <p className={`mt-0.5 text-[10px] ${isSel ? 'text-slate-200' : 'text-slate-500'}`}>
                        {s.className || '-'} · {s.evaluationStatus === 'Sudah Dievaluasi Pembina' ? 'Sudah dievaluasi' : 'Otomatis'}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Detail Evaluasi & Catatan Pembimbing */}
              {selectedEvalRecord && (
                <div className="space-y-4">
                  <OsnEvaluationCard record={selectedEvalRecord} />

                  <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-navy-900">
                        Edit Deskripsi &amp; Tambah Catatan Pembimbing
                      </h4>
                      <button
                        type="button"
                        onClick={handleResetAutoDescription}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Buat Ulang Deskripsi Otomatis</span>
                      </button>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Deskripsi Evaluasi (otomatis tampil di evaluasi siswa)
                      </label>
                      <textarea
                        rows={3}
                        value={evalAutoTextDraft}
                        onChange={(e) => setEvalAutoTextDraft(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs leading-relaxed"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Catatan &amp; Tindak Lanjut Pembimbing
                      </label>
                      <textarea
                        rows={3}
                        value={evalNoteDraft}
                        onChange={(e) => setEvalNoteDraft(e.target.value)}
                        placeholder="Tuliskan arahan belajar, jadwal bimbingan lanjutan, atau apresiasi untuk peserta..."
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs leading-relaxed"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={savingEval}
                        onClick={() => void handleSaveEvaluation()}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                      >
                        {savingEval ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                        <span>Simpan Evaluasi ke Akun Siswa</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MODE: DAFTAR 9 CABANG OSN */}
      {panelMode === 'semua-cabang' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <h4 className="text-sm font-bold text-navy-900">Katalog 9 Cabang Mata Pelajaran OSN</h4>
            <p className="text-xs text-slate-500">
              Pilih cabang untuk mengelola soal, menerbitkan token pribadi, mengirim link ke murid, atau mengevaluasi hasil tes.
            </p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {OSN_BRANCHES.map((branch, idx) => {
              const theme = getMenuTheme(idx);
              const isPub = publishedList.some((p) => p.branchName === branch);
              const hasTok = activeTokens.some((t) => t.branchName === branch && new Date(t.expiresAt).getTime() > nowMs);
              const isSel = branch === selectedBranch;
              return (
                <button
                  key={branch}
                  type="button"
                  onClick={() => {
                    onChangeBranch(branch);
                    setPanelMode('paket');
                  }}
                  className={`flex items-center justify-between rounded-lg border p-3 text-left transition-all cursor-pointer ${
                    isSel ? theme.active : theme.inactive
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate text-xs font-bold">{idx + 1}. OSN {branch}</p>
                    <p className={`mt-0.5 text-[11px] ${isSel ? 'text-white/90' : 'opacity-80'}`}>
                      {hasTok ? 'Token Anda aktif' : 'Belum ada token aktif'}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      isSel ? theme.activeBadge : isPub ? 'bg-emerald-600 text-white' : 'bg-white/80 text-slate-700'
                    }`}
                  >
                    {isPub ? 'Terbit' : 'Draf'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE: HASIL PESERTA OSN */}
      {panelMode === 'hasil-peserta' && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div>
              <h4 className="text-sm font-bold text-navy-900">
                Rekap Hasil Peserta OSN — {selectedBranch}
              </h4>
              <p className="text-xs text-slate-500">
                Menampilkan hasil peserta yang mengerjakan menggunakan <strong>token pribadi Anda</strong>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {isAdminView && (
                <button
                  type="button"
                  onClick={() => setAdminScopeAll((v) => !v)}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
                >
                  {adminScopeAll ? 'Semua Pembimbing' : 'Bimbingan Saya'}
                </button>
              )}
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
                  <th className="px-4 py-2.5">Peserta</th>
                  <th className="px-4 py-2.5">Kelas</th>
                  <th className="px-4 py-2.5">Pembimbing</th>
                  <th className="px-4 py-2.5 text-center">PG Benar</th>
                  <th className="px-4 py-2.5 text-center">Skor</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5 text-right">Evaluasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loadingSubs ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                      Memuat rekap hasil peserta OSN...
                    </td>
                  </tr>
                ) : submissions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                      Belum ada peserta yang mengumpulkan jawaban menggunakan token Anda pada cabang OSN {selectedBranch}.
                    </td>
                  </tr>
                ) : (
                  submissions.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="px-4 py-2.5 font-semibold text-navy-900">
                        {s.studentName}
                        {s.examNumber && <span className="ml-1 font-mono text-[10px] text-slate-500">({s.examNumber})</span>}
                      </td>
                      <td className="px-4 py-2.5">{s.className || '-'}</td>
                      <td className="px-4 py-2.5 text-slate-600">{s.issuedByName || s.publishedByName || '-'}</td>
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
                          {s.pgTotal > 0 ? s.status : 'Menunggu Koreksi'}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedEvalId(s.id);
                            setPanelMode('evaluasi');
                          }}
                          className="inline-flex items-center gap-1 rounded-md bg-navy-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-navy-800 cursor-pointer"
                        >
                          <Sparkles className="h-3 w-3 text-gold-500" />
                          <span>Evaluasi</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODE: KELOLA PAKET SOAL OSN */}
      {panelMode === 'paket' && (
        <div className="space-y-4">
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {OSN_BRANCH_META.map((item, idx) => {
              const theme = getMenuTheme(idx);
              const isPublished = publishedList.some((pub) => pub.branchName === item.branch);
              const isActive = selectedBranch === item.branch;
              return (
                <button
                  key={item.branch}
                  type="button"
                  onClick={() => onChangeBranch(item.branch)}
                  className={`rounded-lg border p-3 text-left transition-all cursor-pointer ${
                    isActive ? theme.active : theme.inactive
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold leading-snug">{item.shortLabel}</p>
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
                  <p className={`mt-1 line-clamp-2 text-[10px] ${isActive ? 'text-white/90' : 'opacity-80'}`}>
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Pilihan 4 Tahap Paket OSN 2025 */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3">
            <span className="text-[11px] font-bold uppercase text-slate-500 px-1">Tahap Paket:</span>
            {OSN_STAGES.map((st) => {
              const pkt = staffPackets.find(
                (p) => p.branchName === selectedBranch && p.stage === st.id,
              );
              const isPub = pkt?.status === 'published';
              const isSel = selectedStage === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedStage(st.id)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    isSel
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{st.shortLabel} ({st.volume})</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                      isSel
                        ? isPub
                          ? 'bg-emerald-500 text-white'
                          : 'bg-white/20 text-gold-500'
                        : isPub
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {isPub ? 'Terbit' : 'Draf'} · {pkt?.questions.length ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel Publikasi & Konfirmasi Kunci (Satu Sumber osn_bank_soal) */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      activePublishedPacket
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-800'
                    }`}
                  >
                    {activePublishedPacket ? 'DIPUBLIKASIKAN' : 'DRAF'}
                  </span>
                  <span className="rounded-md bg-cyan-50 border border-cyan-200 px-2 py-0.5 text-[10px] font-bold text-cyan-900">
                    {activePacket.stage} · {activePacket.volume}
                  </span>
                  {activePacket.pdfUrl && (
                    <a
                      href={`${activePacket.pdfUrl}#page=${activePacket.pdfPage || 1}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-800 hover:bg-blue-100"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>Lihat PDF Sumber (Hal. {activePacket.pdfPage || 1})</span>
                    </a>
                  )}
                </div>
                <h4 className="text-sm font-bold text-navy-900">
                  {activePacket.title}
                </h4>
                <p className="text-xs text-slate-500">
                  Sumber: <strong>{activePacket.sourceLabel || stageMeta.label}</strong> · Berisi{' '}
                  <strong>{pgCount} Pilihan Ganda</strong> &amp; <strong>{uraianCount} Uraian</strong> · Terkunci token pembimbing.
                </p>
              </div>
              {loadingPackets && (
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Memuat...</span>
                </span>
              )}
            </div>

            {activePacket.keyVerificationNote && (
              <NoticeBanner variant="info" message={activePacket.keyVerificationNote} />
            )}

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 items-end">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">Durasi (Menit)</label>
                <input
                  type="number"
                  min={5}
                  max={300}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value) || 90)}
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-mono"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">Target Nilai (0–100)</label>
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
                disabled={publishing}
                onClick={() => void handleToggleShowExplanation(!showExpAfter)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold cursor-pointer whitespace-nowrap disabled:opacity-60 ${
                  showExpAfter
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                    : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                }`}
              >
                {showExpAfter ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                <span>
                  {showExpAfter
                    ? 'Tampilkan Kunci & Pembahasan'
                    : 'Sembunyikan Kunci & Pembahasan'}
                </span>
              </button>
              {activePublishedPacket ? (
                confirmUnpublishId === activePublishedPacket.id ? (
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      disabled={publishing}
                      onClick={() => void handleUnpublish(activePublishedPacket.id)}
                      className="rounded-lg bg-rose-600 px-3 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
                    >
                      Ya, Tarik
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmUnpublishId(null)}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={publishing}
                    onClick={() => setConfirmUnpublishId(activePublishedPacket.id)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Tarik dari Murid</span>
                  </button>
                )
              ) : (
                <button
                  type="button"
                  disabled={publishing}
                  onClick={() => void handleTogglePublishStatus('published')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  {publishing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                  <span>Publikasikan ke Murid</span>
                </button>
              )}
            </div>
          </div>

          {/* Toolbar Aksi Soal + Simpan ke HP / Google Drive */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={openNewQuestionForm}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Soal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAiGenerator((v) => !v);
                  setImportChannel(null);
                  setShowAddForm(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  showAiGenerator ? MENU_THEMES.violet.active : MENU_THEMES.violet.inactive
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Buat Soal AI</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setImportChannel(importChannel === 'impor' ? null : 'impor');
                  setShowAiGenerator(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'impor' ? MENU_THEMES.blue.active : MENU_THEMES.blue.inactive
                }`}
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Impor Soal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setImportChannel(importChannel === 'link' ? null : 'link');
                  setShowAiGenerator(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'link' ? MENU_THEMES.indigo.active : MENU_THEMES.indigo.inactive
                }`}
              >
                <Link2 className="h-3.5 w-3.5" />
                <span>Link Soal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setImportChannel(importChannel === 'foto' ? null : 'foto');
                  setShowAiGenerator(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  importChannel === 'foto' ? MENU_THEMES.amber.active : MENU_THEMES.amber.inactive
                }`}
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Foto Soal</span>
              </button>
              <button
                type="button"
                onClick={() => setShowKeys((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {showKeys ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showKeys ? 'Sembunyikan Kunci' : 'Tampilkan Kunci'}</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleExportDoc('word', false)}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Word Naskah</span>
              </button>
              <button
                type="button"
                onClick={() => handleExportDoc('pdf', true)}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF Kunci</span>
              </button>
              {isDriveConnected ? (
                <button
                  type="button"
                  disabled={savingPacketDrive}
                  onClick={() => void handleSavePacketToDrive()}
                  className="inline-flex items-center gap-1 rounded-md bg-blue-700 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-60 cursor-pointer"
                >
                  {savingPacketDrive ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CloudUpload className="h-3.5 w-3.5" />}
                  <span>Simpan Drive</span>
                </button>
              ) : (
                <GoogleDriveButton compact label="Drive Saya" />
              )}
              {confirmReset2025 ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={publishing}
                    onClick={() => void handleResetLibrary()}
                    className="rounded-md bg-rose-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
                  >
                    Ya, Muat Ulang
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset2025(false)}
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={publishing}
                  onClick={() => setConfirmReset2025(true)}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Muat Ulang Bank OSN 2025</span>
                </button>
              )}
              {savingPacket && (
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  <span>Menyimpan...</span>
                </span>
              )}
            </div>
          </div>

          {showAiGenerator && (
            <OsnAiGeneratorPanel
              branchName={selectedBranch}
              authorName={user?.fullName}
              authorNip={user?.nip || undefined}
              onApplyQuestions={handleApplyImportedQuestions}
              onClose={() => setShowAiGenerator(false)}
            />
          )}

          {importChannel && (
            <BankSoalImportPanel
              channel={importChannel}
              onChangeChannel={setImportChannel}
              selectedSubject={selectedBranch}
              selectedGrade="XII"
              selectedSemester={SCHOOL_IDENTITY.defaultSemester}
              presetId="tka"
              presetLabel={`Pembinaan OSN ${selectedBranch}`}
              onApplyQuestions={handleApplyImportedQuestions}
              onClose={() => setImportChannel(null)}
            />
          )}

          {/* Form Tambah / Edit Manual */}
          {showAddForm && (
            <form onSubmit={handleSaveQuestionForm} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h4 className="text-sm font-bold text-navy-900">
                  {editingId ? `Edit Soal OSN ${selectedBranch}` : `Tambah Soal OSN ${selectedBranch}`}
                </h4>
                <button type="button" onClick={() => setShowAddForm(false)} className="text-slate-500 cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Jenis Soal</label>
                  <select
                    value={draftType}
                    onChange={(e) => setDraftType(e.target.value as 'PG' | 'Uraian')}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  >
                    <option value="PG">Pilihan Ganda (A–E)</option>
                    <option value="Uraian">Uraian</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Tingkat Kesulitan</label>
                  <select
                    value={draftDifficulty}
                    onChange={(e) => setDraftDifficulty(e.target.value as BankSoalDifficulty)}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  >
                    <option value="Mudah">Mudah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Sulit">Sulit</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Topik / Materi</label>
                  <input
                    value={draftTopic}
                    onChange={(e) => setDraftTopic(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Teks Pertanyaan</label>
                <textarea
                  rows={3}
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              {draftType === 'PG' ? (
                <div className="space-y-2">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {OPTION_KEYS.map((k) => (
                      <div key={k} className="flex items-center gap-2">
                        <span className="w-6 text-center font-mono text-xs font-bold text-slate-700">{k}</span>
                        <input
                          value={draftOptions[k]}
                          onChange={(e) => setDraftOptions({ ...draftOptions, [k]: e.target.value })}
                          placeholder={`Opsi ${k}`}
                          className="flex-1 rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">Kunci Jawaban</label>
                      <select
                        value={draftCorrect}
                        onChange={(e) => setDraftCorrect(e.target.value as BankSoalOptionKey)}
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono font-bold"
                      >
                        {OPTION_KEYS.map((k) => (
                          <option key={k} value={k}>
                            Opsi {k}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">Pembahasan Ringkas</label>
                      <input
                        value={draftExplanation}
                        onChange={(e) => setDraftExplanation(e.target.value)}
                        className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Jawaban Ideal</label>
                    <textarea
                      rows={2}
                      value={draftModelAnswer}
                      onChange={(e) => setDraftModelAnswer(e.target.value)}
                      className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Rubrik Penilaian</label>
                    <textarea
                      rows={2}
                      value={draftRubric}
                      onChange={(e) => setDraftRubric(e.target.value)}
                      className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>
              )}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="rounded-md border border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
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

          {/* Daftar Butir Soal */}
          <div className="space-y-2.5">
            {questions.map((q, idx) => (
              <div key={q.id} className="rounded-lg border border-slate-200 bg-white p-4 space-y-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="rounded bg-navy-900 px-2 py-0.5 font-mono font-bold text-white">#{idx + 1}</span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">{q.type}</span>
                    <span className="rounded bg-sky-50 px-2 py-0.5 font-medium text-sky-800">{q.difficulty}</span>
                    <span className="text-slate-500">{q.topic}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={generatingExpId === q.id || savingPacket}
                      onClick={() => void handleAutoGenerateExplanation(q)}
                      className="inline-flex items-center gap-1 rounded-md border border-violet-200 bg-violet-50 px-2 py-1 text-[11px] font-semibold text-violet-800 hover:bg-violet-100 disabled:opacity-60 cursor-pointer"
                    >
                      {generatingExpId === q.id ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Sparkles className="h-3 w-3" />
                      )}
                      <span>Buatkan Pembahasan Otomatis</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditQuestion(q)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-navy-900 cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteQuestion(q.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-800 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-900 whitespace-pre-wrap">{q.questionText}</p>
                {q.type === 'PG' && q.options && (
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {q.options.map((opt) => {
                      const isCorrect = showKeys && q.correctAnswer === opt.key;
                      return (
                        <div
                          key={opt.key}
                          className={`rounded-md border px-3 py-1.5 text-xs ${
                            isCorrect
                              ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-950'
                              : 'border-slate-200 bg-slate-50 text-slate-700'
                          }`}
                        >
                          <span className="mr-1.5 font-mono font-bold">{opt.key}.</span>
                          <span>{opt.text}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
                {showKeys && (q.explanation || q.modelAnswer || q.rubric) && (
                  <div className="rounded-md border border-emerald-200 bg-emerald-50/50 px-3 py-2 text-xs text-emerald-950 space-y-1">
                    {q.correctAnswer && (
                      <p>
                        <strong>Kunci:</strong> {q.correctAnswer}
                      </p>
                    )}
                    {q.explanation && (
                      <p>
                        <strong>Pembahasan:</strong> {q.explanation}
                      </p>
                    )}
                    {q.modelAnswer && (
                      <p>
                        <strong>Jawaban Ideal:</strong> {q.modelAnswer}
                      </p>
                    )}
                    {q.rubric && (
                      <p>
                        <strong>Rubrik:</strong> {q.rubric}
                      </p>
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
