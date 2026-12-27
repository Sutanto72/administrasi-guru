import { apiFetch } from './api';
import { buildDefaultPacketQuestions } from './bankSoalLibrary';
import type {
  BankSoalPresetId,
  BankSoalPublicPacket,
  BankSoalPublishedPacket,
  BankSoalQuestion,
  BankSoalSubmissionRecord,
} from './bankSoalTypes';

const DRAFT_STORAGE_KEY = 'sman2bb_bank_soal_drafts_v1';
const LOCAL_PUBLISHED_KEY = 'sman2bb_bank_soal_published_v1';
const LOCAL_SUBMISSIONS_KEY = 'sman2bb_bank_soal_submissions_v1';

type DraftMap = Record<string, BankSoalQuestion[]>;

function draftKey(subjectName: string, presetId: BankSoalPresetId): string {
  return `${subjectName}__${presetId}`;
}

export function loadDraftQuestions(
  subjectName: string,
  presetId: BankSoalPresetId,
): BankSoalQuestion[] {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (raw) {
      const map = JSON.parse(raw) as DraftMap;
      const saved = map[draftKey(subjectName, presetId)];
      if (Array.isArray(saved) && saved.length > 0) {
        return saved;
      }
    }
  } catch {
    // Ignore storage error and use built-in curated bank
  }
  return buildDefaultPacketQuestions(subjectName, presetId);
}

export function saveDraftQuestions(
  subjectName: string,
  presetId: BankSoalPresetId,
  questions: BankSoalQuestion[],
): void {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    const map: DraftMap = raw ? (JSON.parse(raw) as DraftMap) : {};
    map[draftKey(subjectName, presetId)] = questions;
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetDraftToLibrary(
  subjectName: string,
  presetId: BankSoalPresetId,
): BankSoalQuestion[] {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (raw) {
      const map = JSON.parse(raw) as DraftMap;
      delete map[draftKey(subjectName, presetId)];
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(map));
    }
  } catch {
    // ignore
  }
  return buildDefaultPacketQuestions(subjectName, presetId);
}

function loadLocalPublished(): BankSoalPublishedPacket[] {
  try {
    const raw = localStorage.getItem(LOCAL_PUBLISHED_KEY);
    return raw ? (JSON.parse(raw) as BankSoalPublishedPacket[]) : [];
  } catch {
    return [];
  }
}

function saveLocalPublished(list: BankSoalPublishedPacket[]): void {
  try {
    localStorage.setItem(LOCAL_PUBLISHED_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

function isSemesterExamPreset(presetId?: string): boolean {
  return presetId === 'uas_ganjil' || presetId === 'uas_genap';
}

function stripKeysForStudent(packet: BankSoalPublishedPacket, hideQuestions = false): BankSoalPublicPacket {
  const pgCount = packet.questions.filter((q) => q.type === 'PG').length;
  const uraianCount = packet.questions.filter((q) => q.type === 'Uraian').length;
  const requiresToken = isSemesterExamPreset(packet.presetId);
  const omit = hideQuestions && requiresToken;
  return {
    id: packet.id,
    title: packet.title,
    subjectName: packet.subjectName,
    presetId: packet.presetId,
    presetLabel: packet.presetLabel,
    gradeLevel: packet.gradeLevel,
    targetClass: packet.targetClass,
    targetClasses: packet.targetClasses,
    semester: packet.semester,
    academicYear: packet.academicYear,
    durationMinutes: packet.durationMinutes,
    kktp: packet.kktp,
    instructions: packet.instructions,
    showExplanationAfterSubmit: packet.showExplanationAfterSubmit,
    publishedByName: packet.publishedByName,
    publishedAt: packet.publishedAt,
    questionCount: packet.questions.length,
    pgCount,
    uraianCount,
    requiresToken,
    questions: omit
      ? []
      : packet.questions.map((q) => ({
          id: q.id,
          subjectName: q.subjectName,
          type: q.type,
          difficulty: q.difficulty,
          topic: q.topic,
          tpCode: q.tpCode,
          questionText: q.questionText,
          options: q.options,
        })),
  };
}

export function formatTargetClassesLabel(selectedClasses: string[], allClasses: string[]): string {
  const unique = Array.from(new Set(selectedClasses.map((c) => c.trim()).filter(Boolean)));
  if (unique.length === 0 || unique.length >= allClasses.length) return 'Semua Kelas';
  if (unique.length <= 3) return unique.join(', ');
  return `${unique.length} Kelas (${unique.slice(0, 2).join(', ')}…)`;
}

export function packetMatchesClass(
  packet: { targetClass: string; targetClasses?: string[] },
  className: string,
): boolean {
  if (!className || className === 'Semua Kelas') return true;
  if (Array.isArray(packet.targetClasses) && packet.targetClasses.length > 0) {
    return packet.targetClasses.includes(className) || packet.targetClasses.includes('Semua Kelas');
  }
  if (!packet.targetClass || packet.targetClass === 'Semua Kelas') return true;
  const parts = packet.targetClass.split(',').map((s) => s.trim());
  return parts.includes(className);
}

export async function fetchPublishedPackets(params?: {
  subject?: string;
  className?: string;
  presetId?: string;
}): Promise<{ data: BankSoalPublicPacket[]; source: 'server' | 'local' }> {
  try {
    const qs = new URLSearchParams();
    if (params?.subject) qs.set('subject', params.subject);
    if (params?.className) qs.set('className', params.className);
    if (params?.presetId) qs.set('presetId', params.presetId);
    const res = await apiFetch<{ data: BankSoalPublicPacket[] }>(
      `/api/bank-soal/published${qs.toString() ? `?${qs.toString()}` : ''}`,
    );
    return { data: res.data || [], source: 'server' };
  } catch {
    let local = loadLocalPublished();
    if (params?.subject) {
      local = local.filter((p) => p.subjectName === params.subject);
    }
    if (params?.className && params.className !== 'Semua Kelas') {
      local = local.filter((p) => packetMatchesClass(p, params.className!));
    }
    if (params?.presetId) {
      local = local.filter((p) => p.presetId === params.presetId);
    }
    return { data: local.map((p) => stripKeysForStudent(p, true)), source: 'local' };
  }
}

export async function publishBankSoalPacket(
  packet: Omit<BankSoalPublishedPacket, 'publishedAt'>,
): Promise<{ ok: boolean; source: 'server' | 'local'; packet: BankSoalPublishedPacket; message: string }> {
  const fullPacket: BankSoalPublishedPacket = {
    ...packet,
    publishedAt: new Date().toISOString(),
  };

  // Simpan salinan lokal untuk pratinjau instan & cadangan offline
  const existing = loadLocalPublished().filter((p) => p.id !== fullPacket.id);
  saveLocalPublished([fullPacket, ...existing]);

  try {
    const res = await apiFetch<{ data: BankSoalPublishedPacket; message: string }>(
      '/api/bank-soal/publish',
      {
        method: 'POST',
        body: JSON.stringify({ packet: fullPacket }),
      },
    );
    return {
      ok: true,
      source: 'server',
      packet: res.data || fullPacket,
      message: res.message || 'Paket soal berhasil dipublikasikan ke Ruang Murid (tersinkron ke server sekolah).',
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    return {
      ok: true,
      source: 'local',
      packet: fullPacket,
      message: msg
        ? `Tersimpan di perangkat ini untuk pratinjau (${msg}). Masuk sebagai akun Guru terhubung Supabase agar langsung tampil di semua HP siswa.`
        : 'Paket soal dipublikasikan di perangkat ini. Masuk sebagai akun Guru terhubung Supabase agar tampil di semua perangkat siswa.',
    };
  }
}

export async function unpublishBankSoalPacket(id: string): Promise<{ ok: boolean; message: string }> {
  const remaining = loadLocalPublished().filter((p) => p.id !== id);
  saveLocalPublished(remaining);
  try {
    const res = await apiFetch<{ message: string }>(`/api/bank-soal/published/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    return { ok: true, message: res.message || 'Publikasi paket soal berhasil dibatalkan.' };
  } catch {
    return { ok: true, message: 'Publikasi lokal paket soal telah dihapus.' };
  }
}

function loadLocalSubmissions(): BankSoalSubmissionRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_SUBMISSIONS_KEY);
    return raw ? (JSON.parse(raw) as BankSoalSubmissionRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalSubmission(record: BankSoalSubmissionRecord): void {
  const existing = loadLocalSubmissions().filter((r) => r.id !== record.id);
  try {
    localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify([record, ...existing].slice(0, 200)));
  } catch {
    // ignore
  }
}

export async function submitStudentAttempt(payload: {
  packetId: string;
  studentName: string;
  className: string;
  nisn?: string;
  examNumber?: string;
  examSessionToken?: string;
  pgAnswers: Record<string, string>;
  uraianAnswers: Record<string, string>;
  durationUsedSeconds?: number;
}): Promise<{ data: BankSoalSubmissionRecord; source: 'server' | 'local'; message: string }> {
  try {
    const res = await apiFetch<{ data: BankSoalSubmissionRecord; message: string }>(
      '/api/bank-soal/submit',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    );
    saveLocalSubmission(res.data);
    return {
      data: res.data,
      source: 'server',
      message: res.message || 'Jawaban berhasil dikirim dan dinilai otomatis oleh server.',
    };
  } catch (err) {
    // Fallback penilaian lokal hanya bila paket benar-benar ada di penyimpanan lokal perangkat ini
    const localPacket = loadLocalPublished().find((p) => p.id === payload.packetId);
    if (!localPacket) {
      throw err instanceof Error
        ? err
        : new Error('Gagal mengirim jawaban. Pastikan koneksi internet stabil lalu coba lagi.');
    }

    const pgItems = localPacket.questions.filter((q) => q.type === 'PG');
    const uraianItems = localPacket.questions.filter((q) => q.type === 'Uraian');
    let pgCorrect = 0;
    const feedback = localPacket.questions.map((q) => {
      if (q.type === 'PG') {
        const selected = payload.pgAnswers[q.id] || '';
        const isCorrect = Boolean(selected && q.correctAnswer && selected === q.correctAnswer);
        if (isCorrect) pgCorrect++;
        return {
          questionId: q.id,
          type: 'PG' as const,
          selectedAnswer: selected,
          isCorrect,
          correctAnswer: localPacket.showExplanationAfterSubmit ? q.correctAnswer : undefined,
          explanation: localPacket.showExplanationAfterSubmit ? q.explanation : undefined,
        };
      }
      return {
        questionId: q.id,
        type: 'Uraian' as const,
        selectedAnswer: payload.uraianAnswers[q.id] || '',
        modelAnswer: localPacket.showExplanationAfterSubmit ? q.modelAnswer : undefined,
      };
    });

    const score = pgItems.length > 0 ? Math.round((pgCorrect / pgItems.length) * 100) : 0;
    const record: BankSoalSubmissionRecord = {
      id: `sub-${Date.now()}`,
      packetId: localPacket.id,
      packetTitle: localPacket.title,
      subjectName: localPacket.subjectName,
      presetId: localPacket.presetId,
      presetLabel: localPacket.presetLabel,
      semester: localPacket.semester,
      publishedByName: localPacket.publishedByName,
      studentName: payload.studentName,
      className: payload.className,
      nisn: payload.nisn,
      pgTotal: pgItems.length,
      pgCorrect,
      uraianTotal: uraianItems.length,
      score,
      kktp: localPacket.kktp,
      status: score >= localPacket.kktp ? 'Tuntas (Pengayaan)' : 'Perlu Remedial',
      pgAnswers: payload.pgAnswers,
      uraianAnswers: payload.uraianAnswers,
      submittedAt: new Date().toISOString(),
      durationUsedSeconds: payload.durationUsedSeconds,
      feedback,
    };
    saveLocalSubmission(record);
    return {
      data: record,
      source: 'local',
      message: 'Jawaban dinilai dan tersimpan di perangkat ini (mode pratinjau lokal).',
    };
  }
}

export async function fetchSubmissionsForTeacher(params?: {
  subject?: string;
  packetId?: string;
}): Promise<{ data: BankSoalSubmissionRecord[]; source: 'server' | 'local' }> {
  try {
    const qs = new URLSearchParams();
    if (params?.subject) qs.set('subject', params.subject);
    if (params?.packetId) qs.set('packetId', params.packetId);
    const res = await apiFetch<{ data: BankSoalSubmissionRecord[] }>(
      `/api/bank-soal/submissions${qs.toString() ? `?${qs.toString()}` : ''}`,
    );
    return { data: res.data || [], source: 'server' };
  } catch {
    let local = loadLocalSubmissions();
    if (params?.subject) local = local.filter((s) => s.subjectName === params.subject);
    if (params?.packetId) local = local.filter((s) => s.packetId === params.packetId);
    return { data: local, source: 'local' };
  }
}

// ---------------------------------------------------------------------------
// RUANG UJIAN SEMESTER (GANJIL / GENAP): TOKEN GATE & KUNCI SEKALI KERJAKAN
// ---------------------------------------------------------------------------
const SEMESTER_EXAM_LOCKS_KEY = 'sman2bb_uas_completed_locks_v1';

export interface SemesterExamLockEntry {
  packetId: string;
  className: string;
  examNumber: string;
  studentName: string;
  submittedAt: string;
  score?: number;
  pgTotal?: number;
  status?: string;
}

export function loadCompletedSemesterExamLocks(): SemesterExamLockEntry[] {
  try {
    const raw = localStorage.getItem(SEMESTER_EXAM_LOCKS_KEY);
    const arr = raw ? (JSON.parse(raw) as SemesterExamLockEntry[]) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function markSemesterExamCompletedLocal(entry: SemesterExamLockEntry): void {
  const existing = loadCompletedSemesterExamLocks();
  const filtered = existing.filter(
    (e) =>
      !(
        e.packetId === entry.packetId &&
        (e.examNumber.toLowerCase() === entry.examNumber.toLowerCase() ||
          (e.className.toLowerCase() === entry.className.toLowerCase() &&
            e.studentName.toLowerCase() === entry.studentName.toLowerCase()))
      ),
  );
  try {
    localStorage.setItem(SEMESTER_EXAM_LOCKS_KEY, JSON.stringify([entry, ...filtered].slice(0, 300)));
  } catch {
    // ignore storage quota errors
  }
}

export function findSemesterExamLockLocal(params: {
  packetId: string;
  className?: string;
  examNumber?: string;
  studentName?: string;
}): SemesterExamLockEntry | null {
  const locks = loadCompletedSemesterExamLocks();
  const no = String(params.examNumber || '').trim().toLowerCase().replace(/\s+/g, '');
  const cls = String(params.className || '').trim().toLowerCase();
  const name = String(params.studentName || '').trim().toLowerCase().replace(/\s+/g, ' ');
  return (
    locks.find((e) => {
      if (e.packetId !== params.packetId) return false;
      const eNo = e.examNumber.trim().toLowerCase().replace(/\s+/g, '');
      const eCls = e.className.trim().toLowerCase();
      const eName = e.studentName.trim().toLowerCase().replace(/\s+/g, ' ');
      if (no && eNo && no === eNo) return true;
      if (cls && name && eCls === cls && eName === name) return true;
      return false;
    }) || null
  );
}

export async function fetchSemesterExamPackets(params?: {
  className?: string;
  semester?: 'Ganjil' | 'Genap';
}): Promise<{ data: BankSoalPublicPacket[]; source: 'server' | 'local' }> {
  try {
    const qs = new URLSearchParams();
    if (params?.className && params.className !== 'Semua Kelas') qs.set('className', params.className);
    if (params?.semester) qs.set('semester', params.semester);
    const res = await apiFetch<{ data: BankSoalPublicPacket[] }>(
      `/api/ujian-semester/packets${qs.toString() ? `?${qs.toString()}` : ''}`,
    );
    return { data: res.data || [], source: 'server' };
  } catch {
    let local = loadLocalPublished().filter((p) => isSemesterExamPreset(p.presetId));
    if (params?.semester) {
      local = local.filter((p) => p.semester === params.semester);
    }
    if (params?.className && params.className !== 'Semua Kelas') {
      local = local.filter((p) => packetMatchesClass(p, params.className!));
    }
    return { data: local.map((p) => stripKeysForStudent(p, true)), source: 'local' };
  }
}

export async function verifySemesterExamEntry(payload: {
  packetId: string;
  studentName: string;
  examNumber: string;
  className: string;
  semester: 'Ganjil' | 'Genap';
  token: string;
  signatureDataUrl?: string;
}): Promise<{
  sessionToken: string;
  expiresAt: string;
  roomCode: string;
  proctorName: string;
  packet: BankSoalPublicPacket;
  message: string;
}> {
  return apiFetch('/api/ujian-semester/verify-entry', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
