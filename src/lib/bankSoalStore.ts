import { apiFetch } from './api';
import {
  buildDefaultPacketQuestions,
  isSemesterExamPreset,
  isTokenProtectedExamPreset,
} from './bankSoalLibrary';
import type {
  BankSoalAttemptRecord,
  BankSoalPacketStatus,
  BankSoalPresetId,
  BankSoalPublicPacket,
  BankSoalPublishedPacket,
  BankSoalQuestion,
  BankSoalSubmissionRecord,
} from './bankSoalTypes';

// SATU koleksi cache lokal tunggal untuk `bank_soal` (tanpa duplikasi draf/terbit terpisah)
const BANK_SOAL_CACHE_KEY = 'sman2bb_bank_soal_single_v2';
const TEACHER_REKAP_CACHE_KEY = 'sman2bb_teacher_rekap_nilai_v1';
const ATTEMPTS_LOCAL_PREFIX = 'sman2bb_bank_soal_attempt_v2_';
const STUDENT_LOCKS_KEY = 'sman2bb_bank_soal_locks_v2';
const PANITIA_DRIVE_QUEUE_KEY = 'sman2bb_panitia_drive_pending_v1';

export function buildStudentIdentityKey(params: {
  className: string;
  studentName: string;
  nisn?: string;
  examNumber?: string;
}): string {
  const no = String(params.examNumber || params.nisn || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '');
  if (no) return `id:${no}`;
  const cls = String(params.className || '').trim().toLowerCase().replace(/\s+/g, '');
  const name = String(params.studentName || '').trim().toLowerCase().replace(/\s+/g, ' ');
  return `name:${cls}:${name}`;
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

function loadCachedBankSoal(): BankSoalPublishedPacket[] {
  try {
    const raw = localStorage.getItem(BANK_SOAL_CACHE_KEY);
    return raw ? (JSON.parse(raw) as BankSoalPublishedPacket[]) : [];
  } catch {
    return [];
  }
}

function saveCachedBankSoal(list: BankSoalPublishedPacket[]): void {
  try {
    localStorage.setItem(BANK_SOAL_CACHE_KEY, JSON.stringify(list.slice(0, 250)));
  } catch {
    // ignore quota errors
  }
}

export function stripKeysForStudent(
  packet: BankSoalPublishedPacket,
  hideQuestions = false,
): BankSoalPublicPacket {
  const pgCount = packet.questions.filter((q) => q.type === 'PG').length;
  const uraianCount = packet.questions.filter((q) => q.type === 'Uraian').length;
  const requiresToken = isTokenProtectedExamPreset(packet.presetId);
  const omit = hideQuestions && requiresToken;
  return {
    id: packet.id,
    title: packet.title,
    subjectName: packet.subjectName,
    presetId: packet.presetId,
    presetLabel: packet.presetLabel,
    status: packet.status || 'published',
    gradeLevel: packet.gradeLevel,
    targetClass: packet.targetClass,
    targetClasses: packet.targetClasses,
    semester: packet.semester,
    academicYear: packet.academicYear,
    bookId: packet.bookId,
    bookTitle: packet.bookTitle,
    bookChapterLabel: packet.bookChapterLabel,
    bookGradeLevel: packet.bookGradeLevel,
    bookSemester: packet.bookSemester,
    durationMinutes: packet.durationMinutes,
    kktp: packet.kktp,
    instructions: packet.instructions,
    showExplanationAfterSubmit: packet.showExplanationAfterSubmit,
    publishedByName: packet.publishedByName,
    publishedAt: packet.publishedAt,
    updatedAt: packet.updatedAt,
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
          questionFormat: q.questionFormat || (q.type === 'Uraian' ? 'Uraian' : 'PG'),
          difficulty: q.difficulty,
          topic: q.topic,
          tpCode: q.tpCode,
          sourceScope: q.sourceScope,
          cognitiveLevel: q.cognitiveLevel,
          questionText: q.questionText,
          options: q.options,
          statements: q.statements?.map((st) => ({ id: st.id, text: st.text })),
        })),
  };
}

// Kompatibilitas template acuan cepat (hanya fallback sebelum guru memilih Generate dari Buku)
export function loadDraftQuestions(
  subjectName: string,
  presetId: BankSoalPresetId,
): BankSoalQuestion[] {
  return buildDefaultPacketQuestions(subjectName, presetId);
}

export function saveDraftQuestions(
  _subjectName: string,
  _presetId: BankSoalPresetId,
  _questions: BankSoalQuestion[],
): void {
  // Tidak lagi menyimpan salinan draf terpisah di localStorage; semua tersimpan di koleksi tunggal `bank_soal`.
}

export function resetDraftToLibrary(
  subjectName: string,
  presetId: BankSoalPresetId,
): BankSoalQuestion[] {
  return buildDefaultPacketQuestions(subjectName, presetId);
}

// ---------------------------------------------------------------------------
// API TUNGGAL `bank_soal` (RUANG GURU & RUANG MURID)
// ---------------------------------------------------------------------------

/** Untuk Ruang Guru: memuat SELURUH paket (draf & dipublikasikan) lengkap kunci */
export async function fetchAllBankSoalPackets(params?: {
  subject?: string;
  gradeLevel?: string;
  semester?: string;
  presetId?: string;
}): Promise<{ data: BankSoalPublishedPacket[]; source: 'server' | 'local' }> {
  try {
    const qs = new URLSearchParams();
    if (params?.subject) qs.set('subject', params.subject);
    if (params?.gradeLevel && params.gradeLevel !== 'Semua') qs.set('gradeLevel', params.gradeLevel);
    if (params?.semester && params.semester !== 'Semua') qs.set('semester', params.semester);
    if (params?.presetId) qs.set('presetId', params.presetId);
    const res = await apiFetch<{ data: BankSoalPublishedPacket[] }>(
      `/api/bank-soal${qs.toString() ? `?${qs.toString()}` : ''}`,
    );
    const list = res.data || [];
    if (!params?.subject && !params?.gradeLevel && !params?.semester && !params?.presetId) {
      saveCachedBankSoal(list);
    }
    return { data: list, source: 'server' };
  } catch {
    let local = loadCachedBankSoal();
    if (params?.subject) local = local.filter((p) => p.subjectName === params.subject);
    if (params?.gradeLevel && params.gradeLevel !== 'Semua') {
      local = local.filter((p) => p.gradeLevel === params.gradeLevel || p.gradeLevel === 'Semua');
    }
    if (params?.semester && params.semester !== 'Semua') {
      local = local.filter((p) => p.semester === params.semester);
    }
    if (params?.presetId) local = local.filter((p) => p.presetId === params.presetId);
    return { data: local, source: 'local' };
  }
}

/** Untuk Ruang Murid: HANYA paket berstatus 'published', tanpa kunci, dan soal UTS/UAS disembunyikan sampai token valid */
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
    let local = loadCachedBankSoal().filter((p) => (p.status || 'published') === 'published');
    if (params?.subject) local = local.filter((p) => p.subjectName === params.subject);
    if (params?.className && params.className !== 'Semua Kelas') {
      local = local.filter((p) => packetMatchesClass(p, params.className!));
    }
    if (params?.presetId) local = local.filter((p) => p.presetId === params.presetId);
    return { data: local.map((p) => stripKeysForStudent(p, true)), source: 'local' };
  }
}

/** Simpan paket ke tabel tunggal `bank_soal` (sebagai 'draft' atau 'published') */
export async function saveBankSoalPacket(
  packet: Omit<BankSoalPublishedPacket, 'publishedAt'> & { status: BankSoalPacketStatus },
): Promise<{ ok: boolean; source: 'server' | 'local'; packet: BankSoalPublishedPacket; message: string }> {
  const nowIso = new Date().toISOString();
  const fullPacket: BankSoalPublishedPacket = {
    ...packet,
    requiresToken: isTokenProtectedExamPreset(packet.presetId),
    publishedAt: packet.status === 'published' ? nowIso : '',
    updatedAt: nowIso,
  };

  const existing = loadCachedBankSoal().filter((p) => p.id !== fullPacket.id);
  saveCachedBankSoal([fullPacket, ...existing]);

  try {
    const res = await apiFetch<{ data: BankSoalPublishedPacket; message: string }>(
      '/api/bank-soal/save',
      {
        method: 'POST',
        body: JSON.stringify({ packet: fullPacket }),
      },
    );
    return {
      ok: true,
      source: 'server',
      packet: res.data || fullPacket,
      message:
        res.message ||
        (fullPacket.status === 'published'
          ? 'Paket soal tersimpan di bank_soal dan aktif di Ruang Murid.'
          : 'Paket soal tersimpan sebagai Draf di bank_soal.'),
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    return {
      ok: true,
      source: 'local',
      packet: fullPacket,
      message: msg
        ? `Tersimpan di perangkat ini (${msg}).`
        : 'Tersimpan di perangkat ini. Masuk sebagai akun Guru agar tersinkron ke semua HP murid.',
    };
  }
}

export async function publishBankSoalPacket(
  packet: Omit<BankSoalPublishedPacket, 'publishedAt'>,
): Promise<{ ok: boolean; source: 'server' | 'local'; packet: BankSoalPublishedPacket; message: string }> {
  return saveBankSoalPacket({ ...packet, status: 'published' });
}

export async function toggleBankSoalVisibility(
  id: string,
  patch: { status?: BankSoalPacketStatus; showExplanationAfterSubmit?: boolean },
): Promise<{ ok: boolean; data?: BankSoalPublishedPacket; message: string }> {
  const cached = loadCachedBankSoal().map((p) =>
    p.id === id
      ? {
          ...p,
          ...(patch.status ? { status: patch.status } : {}),
          ...(typeof patch.showExplanationAfterSubmit === 'boolean'
            ? { showExplanationAfterSubmit: patch.showExplanationAfterSubmit }
            : {}),
          updatedAt: new Date().toISOString(),
        }
      : p,
  );
  saveCachedBankSoal(cached);

  try {
    const res = await apiFetch<{ data: BankSoalPublishedPacket; message: string }>(
      `/api/bank-soal/${encodeURIComponent(id)}/visibility`,
      {
        method: 'PATCH',
        body: JSON.stringify(patch),
      },
    );
    return { ok: true, data: res.data, message: res.message };
  } catch (err) {
    return {
      ok: true,
      message: err instanceof Error ? err.message : 'Perubahan status diperbarui di perangkat ini.',
    };
  }
}

export async function unpublishBankSoalPacket(id: string): Promise<{ ok: boolean; message: string }> {
  const res = await toggleBankSoalVisibility(id, { status: 'draft' });
  return {
    ok: res.ok,
    message: res.message || 'Paket soal ditarik dari Ruang Murid (status menjadi Draf di bank_soal).',
  };
}

export async function deleteBankSoalPacket(id: string): Promise<{ ok: boolean; message: string }> {
  saveCachedBankSoal(loadCachedBankSoal().filter((p) => p.id !== id));
  try {
    const res = await apiFetch<{ message: string }>(`/api/bank-soal/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    return { ok: true, message: res.message || 'Paket soal berhasil dihapus dari bank_soal.' };
  } catch (err) {
    return {
      ok: true,
      message: err instanceof Error ? err.message : 'Paket soal dihapus dari perangkat ini.',
    };
  }
}

export async function generateQuestionsFromBookBatch(payload: {
  bookId: string;
  bookTitle: string;
  bookChapterLabel: string;
  bookContentText: string;
  subjectName: string;
  gradeLevel: 'X' | 'XI' | 'XII';
  semester: 'Ganjil' | 'Genap';
  presetId: BankSoalPresetId;
  batchType: 'pg_buku' | 'pg_nasional' | 'uraian_mudah' | 'uraian_sedang' | 'uraian_hots' | 'tka_biasa' | 'tka_kompleks' | 'tka_kategori';
  count: number;
  startNumber: number;
}): Promise<{ questions: BankSoalQuestion[] }> {
  return apiFetch<{ questions: BankSoalQuestion[] }>('/api/bank-soal/generate-from-book', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// ---------------------------------------------------------------------------
// AUTO-SAVE (10 DETIK), PAUSE ON DISCONNECT, & RESUME
// ---------------------------------------------------------------------------
function attemptStorageKey(packetId: string, studentKey: string): string {
  return `${ATTEMPTS_LOCAL_PREFIX}${packetId}__${studentKey}`;
}

export function saveAttemptLocal(attempt: BankSoalAttemptRecord): void {
  try {
    localStorage.setItem(attemptStorageKey(attempt.packetId, attempt.studentKey), JSON.stringify(attempt));
  } catch {
    // ignore quota errors
  }
}

export function loadAttemptLocal(packetId: string, studentKey: string): BankSoalAttemptRecord | null {
  try {
    const raw = localStorage.getItem(attemptStorageKey(packetId, studentKey));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BankSoalAttemptRecord;
    if (!parsed || parsed.status === 'submitted' || parsed.status === 'unlocked') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearAttemptLocal(packetId: string, studentKey: string): void {
  try {
    localStorage.removeItem(attemptStorageKey(packetId, studentKey));
  } catch {
    // ignore
  }
}

export async function syncAttemptToServer(
  attempt: BankSoalAttemptRecord,
  keepalive = false,
): Promise<void> {
  saveAttemptLocal(attempt);
  try {
    await fetch('/api/bank-soal/attempts/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(attempt),
      keepalive,
    });
  } catch {
    // tetap tersimpan aman di HP murid (localStorage) sampai koneksi pulih
  }
}

export async function fetchActiveAttempt(
  packetId: string,
  studentKey: string,
): Promise<BankSoalAttemptRecord | null> {
  const local = loadAttemptLocal(packetId, studentKey);
  try {
    const qs = new URLSearchParams({ packetId, studentKey });
    const res = await apiFetch<{ data: BankSoalAttemptRecord | null }>(
      `/api/bank-soal/attempts/active?${qs.toString()}`,
    );
    const remote = res.data;
    if (remote && local) {
      return Date.parse(remote.lastSavedAt) >= Date.parse(local.lastSavedAt) ? remote : local;
    }
    return remote || local;
  } catch {
    return local;
  }
}

// ---------------------------------------------------------------------------
// LOCK / UNLOCK PER MURID PER SOAL (BERLAKU UNTUK SEMUA 8 JENIS)
// ---------------------------------------------------------------------------
export interface BankSoalLockEntry {
  packetId: string;
  studentKey: string;
  className: string;
  examNumber: string;
  studentName: string;
  submittedAt: string;
  score?: number;
  pgTotal?: number;
  status?: string;
}

export function loadAllLocalLocks(): BankSoalLockEntry[] {
  try {
    const raw = localStorage.getItem(STUDENT_LOCKS_KEY);
    const arr = raw ? (JSON.parse(raw) as BankSoalLockEntry[]) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function markPacketLockedLocal(entry: BankSoalLockEntry): void {
  const existing = loadAllLocalLocks().filter(
    (e) => !(e.packetId === entry.packetId && e.studentKey === entry.studentKey),
  );
  try {
    localStorage.setItem(STUDENT_LOCKS_KEY, JSON.stringify([entry, ...existing].slice(0, 500)));
  } catch {
    // ignore
  }
}

export function removePacketLockLocal(packetId: string, studentKey: string): void {
  const remaining = loadAllLocalLocks().filter(
    (e) => !(e.packetId === packetId && e.studentKey === studentKey),
  );
  try {
    localStorage.setItem(STUDENT_LOCKS_KEY, JSON.stringify(remaining));
  } catch {
    // ignore
  }
  clearAttemptLocal(packetId, studentKey);
}

export function findPacketLockLocal(params: {
  packetId: string;
  className?: string;
  examNumber?: string;
  nisn?: string;
  studentName?: string;
}): BankSoalLockEntry | null {
  const studentKey = buildStudentIdentityKey({
    className: params.className || '',
    studentName: params.studentName || '',
    nisn: params.nisn,
    examNumber: params.examNumber,
  });
  return (
    loadAllLocalLocks().find(
      (e) =>
        e.packetId === params.packetId &&
        (e.studentKey === studentKey ||
          (Boolean(params.studentName && params.className) &&
            e.className.toLowerCase() === (params.className || '').toLowerCase() &&
            e.studentName.toLowerCase() === (params.studentName || '').trim().toLowerCase())),
    ) || null
  );
}

// Kompatibilitas alias RuangUjianSemesterPanel
export type SemesterExamLockEntry = BankSoalLockEntry;
export const loadCompletedSemesterExamLocks = loadAllLocalLocks;
export const markSemesterExamCompletedLocal = (entry: Omit<BankSoalLockEntry, 'studentKey'> & { studentKey?: string }) =>
  markPacketLockedLocal({
    ...entry,
    studentKey:
      entry.studentKey ||
      buildStudentIdentityKey({
        className: entry.className,
        studentName: entry.studentName,
        examNumber: entry.examNumber,
      }),
  });
export const findSemesterExamLockLocal = findPacketLockLocal;

export async function checkStudentLockServer(params: {
  packetId: string;
  studentKey: string;
}): Promise<{ isLocked: boolean; submission?: { submittedAt: string; score: number; pgTotal: number; status: string } }> {
  try {
    const qs = new URLSearchParams(params);
    return await apiFetch(`/api/bank-soal/check-lock?${qs.toString()}`);
  } catch {
    const local = loadAllLocalLocks().find(
      (e) => e.packetId === params.packetId && e.studentKey === params.studentKey,
    );
    return local
      ? {
          isLocked: true,
          submission: {
            submittedAt: local.submittedAt,
            score: local.score || 0,
            pgTotal: local.pgTotal || 0,
            status: local.status || 'Terkirim',
          },
        }
      : { isLocked: false };
  }
}

export async function unlockStudentSubmission(
  submissionId: string,
  meta?: { packetId?: string; studentKey?: string },
): Promise<{ ok: boolean; message: string }> {
  if (meta?.packetId && meta?.studentKey) {
    removePacketLockLocal(meta.packetId, meta.studentKey);
  }
  const res = await apiFetch<{ message: string }>(
    `/api/bank-soal/submissions/${encodeURIComponent(submissionId)}/unlock`,
    { method: 'POST' },
  );
  return { ok: true, message: res.message };
}

// ---------------------------------------------------------------------------
// SUBMIT & AUTO-SAVE REKAP NILAI KE HP GURU & ANTREAN DRIVE PANITIA
// ---------------------------------------------------------------------------
export function loadTeacherRekapCache(): BankSoalSubmissionRecord[] {
  try {
    const raw = localStorage.getItem(TEACHER_REKAP_CACHE_KEY);
    return raw ? (JSON.parse(raw) as BankSoalSubmissionRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveTeacherRekapCache(records: BankSoalSubmissionRecord[]): void {
  try {
    const mergedMap = new Map<string, BankSoalSubmissionRecord>();
    [...records, ...loadTeacherRekapCache()].forEach((r) => {
      if (!mergedMap.has(r.id)) {
        mergedMap.set(r.id, {
          ...r,
          deliveryStatus: {
            sentToTeacher: true,
            savedTeacherDevice: true,
            sentToCommittee: Boolean(r.deliveryStatus?.sentToCommittee || isSemesterExamPreset(r.presetId) || r.presetId === 'uts'),
            savedCommitteeDevice: Boolean(r.deliveryStatus?.savedCommitteeDevice),
            savedKetuaDrive: Boolean(r.deliveryStatus?.savedKetuaDrive),
            driveFileUrl: r.deliveryStatus?.driveFileUrl,
            driveSyncedAt: r.deliveryStatus?.driveSyncedAt,
          },
        });
      }
    });
    localStorage.setItem(
      TEACHER_REKAP_CACHE_KEY,
      JSON.stringify(Array.from(mergedMap.values()).slice(0, 500)),
    );
  } catch {
    // ignore quota
  }
}

export interface PendingPanitiaDriveItem {
  id: string;
  submissionId: string;
  semester: 'Ganjil' | 'Genap';
  academicYear: string;
  className: string;
  subjectName: string;
  queuedAt: string;
}

export function loadPendingPanitiaDriveQueue(): PendingPanitiaDriveItem[] {
  try {
    const raw = localStorage.getItem(PANITIA_DRIVE_QUEUE_KEY);
    return raw ? (JSON.parse(raw) as PendingPanitiaDriveItem[]) : [];
  } catch {
    return [];
  }
}

export function enqueuePanitiaDriveSync(item: PendingPanitiaDriveItem): void {
  const existing = loadPendingPanitiaDriveQueue().filter(
    (x) =>
      !(
        x.semester === item.semester &&
        x.academicYear === item.academicYear &&
        x.className === item.className &&
        x.subjectName === item.subjectName
      ),
  );
  try {
    localStorage.setItem(PANITIA_DRIVE_QUEUE_KEY, JSON.stringify([item, ...existing].slice(0, 200)));
  } catch {
    // ignore
  }
}

export function clearPendingPanitiaDriveItem(semester: string, academicYear: string, className: string): void {
  const next = loadPendingPanitiaDriveQueue().filter(
    (x) => !(x.semester === semester && x.academicYear === academicYear && x.className === className),
  );
  try {
    localStorage.setItem(PANITIA_DRIVE_QUEUE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export async function markSubmissionsDriveSynced(payload: {
  submissionIds: string[];
  driveFileUrl?: string;
}): Promise<void> {
  if (payload.submissionIds.length === 0) return;
  try {
    await apiFetch('/api/bank-soal/submissions/mark-drive-synced', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  } catch {
    // ignore network errors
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
  complexAnswers?: Record<string, string[]>;
  kategoriAnswers?: Record<string, Record<string, boolean>>;
  durationUsedSeconds?: number;
}): Promise<{ data: BankSoalSubmissionRecord; source: 'server' | 'local'; message: string }> {
  const studentKey = buildStudentIdentityKey(payload);
  const res = await apiFetch<{ data: BankSoalSubmissionRecord; message: string }>(
    '/api/bank-soal/submit',
    {
      method: 'POST',
      body: JSON.stringify({ ...payload, studentKey }),
    },
  );
  // Hapus sesi sementara & aktifkan kunci permanen lokal
  clearAttemptLocal(payload.packetId, studentKey);
  markPacketLockedLocal({
    packetId: payload.packetId,
    studentKey,
    className: payload.className,
    examNumber: payload.examNumber || payload.nisn || '',
    studentName: payload.studentName,
    submittedAt: res.data.submittedAt,
    score: res.data.score,
    pgTotal: res.data.pgTotal,
    status: res.data.status,
  });
  saveTeacherRekapCache([res.data]);

  if (isSemesterExamPreset(res.data.presetId)) {
    enqueuePanitiaDriveSync({
      id: `drv-${res.data.id}`,
      submissionId: res.data.id,
      semester: res.data.semester || 'Ganjil',
      academicYear: res.data.academicYear || '2026/2027',
      className: res.data.className,
      subjectName: res.data.subjectName,
      queuedAt: res.data.submittedAt,
    });
  }

  return {
    data: res.data,
    source: 'server',
    message: res.message || 'Nilai Anda sudah terkirim ke Guru dan tersimpan.',
  };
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
    const rows = res.data || [];
    // Otomatis simpan ke HP Guru (localStorage) agar tidak perlu unduh manual
    if (rows.length > 0) saveTeacherRekapCache(rows);
    return { data: rows, source: 'server' };
  } catch {
    let local = loadTeacherRekapCache();
    if (params?.subject) local = local.filter((s) => s.subjectName === params.subject);
    if (params?.packetId) local = local.filter((s) => s.packetId === params.packetId);
    return { data: local, source: 'local' };
  }
}

// ---------------------------------------------------------------------------
// VERIFIKASI TOKEN 6 DIGIT (UTS, UAS GANJIL, UAS GENAP)
// ---------------------------------------------------------------------------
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
    let local = loadCachedBankSoal().filter(
      (p) => (p.status || 'published') === 'published' && isSemesterExamPreset(p.presetId),
    );
    if (params?.semester) local = local.filter((p) => p.semester === params.semester);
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
  activeAttempt?: BankSoalAttemptRecord | null;
  message: string;
}> {
  return apiFetch('/api/ujian-semester/verify-entry', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function verifyBankSoalExamToken(payload: {
  packetId: string;
  studentName: string;
  examNumber: string;
  className: string;
  token: string;
}): Promise<{
  sessionToken: string;
  expiresAt: string;
  roomCode: string;
  proctorName: string;
  packet: BankSoalPublicPacket;
  activeAttempt?: BankSoalAttemptRecord | null;
  message: string;
}> {
  return apiFetch('/api/bank-soal/verify-token', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
