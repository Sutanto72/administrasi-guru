import { apiFetch } from './api';
import { buildDefaultOsn2025Packets } from './osnLibrary';
import type { MediaProvider } from './mediaLinks';
import type {
  BankSoalQuestion,
  BankSoalSubmissionItemResult,
} from './bankSoalTypes';
import type {
  OsnBankPacket,
  OsnPacketStatus,
  OsnPublicPacket,
  OsnStageId,
  OsnVolume,
} from './osn2025Types';

export type {
  OsnBankPacket,
  OsnPacketStatus,
  OsnPublicPacket,
  OsnStageId,
  OsnVolume,
};

/** Kompatibilitas alias dengan tipe lama jika ada import di modul lain. */
export type OsnPublishedPacket = OsnBankPacket;

export interface OsnActiveTokenRecord {
  token: string;
  branchName: string;
  issuedAt: string;
  expiresAt: string;
  durationMinutes: number;
  issuedByName?: string;
  issuedByEmail?: string;
}

export interface OsnTopicStat {
  topic: string;
  total: number;
  correct: number;
  percentage: number;
}

export interface OsnSubmissionRecord {
  id: string;
  packetId: string;
  packetTitle: string;
  branchName: string;
  stage?: OsnStageId;
  publishedByName?: string;
  issuedByName?: string;
  issuedByEmail?: string;
  studentName: string;
  className?: string;
  examNumber?: string;
  pgTotal: number;
  pgCorrect: number;
  uraianTotal: number;
  score: number;
  kktp: number;
  status: string;
  submittedAt: string;
  durationUsedSeconds?: number;
  feedback?: BankSoalSubmissionItemResult[];
  topicStats?: OsnTopicStat[];
  masteredTopics?: string[];
  weakTopics?: string[];
  autoEvaluationText?: string;
  pembinaNote?: string;
  evaluationStatus?: 'Evaluasi Otomatis' | 'Sudah Dievaluasi Pembina';
  evaluatedAt?: string;
}

export interface OsnPembinaLink {
  id: string;
  branchName: string;
  title: string;
  url: string;
  notes?: string;
  provider: MediaProvider;
  embedUrl: string | null;
  pembimbingName: string;
  pembimbingEmail?: string;
  isMine?: boolean;
  createdAt: string;
}

const LOCAL_LOCKS_KEY = 'sman2bb_osn_completed_locks_v1';
const LOCAL_EVALS_KEY = 'sman2bb_osn_my_evaluations_v1';

export function buildOsnPacketId(branchName: string, ownerEmail?: string): string {
  const branchSlug = branchName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const ownerSlug = ownerEmail
    ? ownerEmail
        .toLowerCase()
        .replace(/@.*/, '')
        .replace(/[^a-z0-9]+/g, '-')
        .slice(0, 18)
    : 'umum';
  return `osn-pkt-${branchSlug}-${ownerSlug}`;
}

/**
 * Mengambil paket OSN yang SUDAH DIPUBLIKASIKAN untuk Ruang OSN Murid / Pratinjau Murid.
 * Kunci jawaban & pembahasan selalu disterilkan di sisi server.
 */
export async function fetchOsnPublishedPackets(
  branchName?: string,
  stage?: OsnStageId | 'Semua Tahap',
): Promise<{
  data: OsnPublicPacket[];
  source: 'server' | 'local';
}> {
  try {
    const qs = new URLSearchParams();
    if (branchName && branchName !== 'Semua Cabang') qs.set('branchName', branchName);
    if (stage && stage !== 'Semua Tahap') qs.set('stage', stage);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const res = await apiFetch<{ data: OsnPublicPacket[] }>(`/api/osn/packets${query}`);
    return { data: res.data || [], source: 'server' };
  } catch {
    return { data: [], source: 'local' };
  }
}

/**
 * Mengambil seluruh paket OSN (Draf & Dipublikasikan) lengkap dengan kunci & pembahasan
 * dari SATU SUMBER database `osn_bank_soal` khusus Guru Pembimbing / Waka / Admin.
 */
export async function fetchStaffOsnPackets(params?: {
  branchName?: string;
  stage?: OsnStageId | 'Semua Tahap';
}): Promise<{
  data: OsnBankPacket[];
  source: 'server' | 'fallback';
  storageBackend?: string;
  errorMessage?: string;
}> {
  try {
    const qs = new URLSearchParams();
    if (params?.branchName && params.branchName !== 'Semua Cabang') {
      qs.set('branchName', params.branchName);
    }
    if (params?.stage && params.stage !== 'Semua Tahap') {
      qs.set('stage', params.stage);
    }
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const res = await apiFetch<{
      data: OsnBankPacket[];
      storageBackend?: string;
    }>(`/api/osn/staff/packets${query}`);
    return {
      data: Array.isArray(res.data) ? res.data : [],
      source: 'server',
      storageBackend: res.storageBackend,
    };
  } catch (err) {
    let fallback = buildDefaultOsn2025Packets();
    if (params?.branchName && params.branchName !== 'Semua Cabang') {
      fallback = fallback.filter((p) => p.branchName === params.branchName);
    }
    if (params?.stage && params.stage !== 'Semua Tahap') {
      fallback = fallback.filter((p) => p.stage === params.stage);
    }
    return {
      data: fallback,
      source: 'fallback',
      errorMessage: err instanceof Error ? err.message : undefined,
    };
  }
}

/**
 * Menyimpan perubahan satu paket OSN langsung ke database tunggal `osn_bank_soal`.
 */
export async function saveStaffOsnPacket(packet: OsnBankPacket): Promise<{
  data: OsnBankPacket;
  persistedRemote?: boolean;
  storageBackend?: string;
  message: string;
}> {
  return apiFetch<{
    data: OsnBankPacket;
    persistedRemote?: boolean;
    storageBackend?: string;
    message: string;
  }>('/api/osn/staff/packets/save', {
    method: 'POST',
    body: JSON.stringify({ packet }),
  });
}

/**
 * Memperbarui status publikasi (`draft` / `published`) dan konfirmasi tampil kunci/pembahasan
 * setelah submit (`showExplanationAfterSubmit`) tanpa menggandakan atau menghapus soal.
 */
export async function updateOsnPacketVisibility(
  id: string,
  payload: {
    status?: OsnPacketStatus;
    showExplanationAfterSubmit?: boolean;
    durationMinutes?: number;
    kktp?: number;
    title?: string;
    instructions?: string;
  },
): Promise<{
  data: OsnBankPacket;
  persistedRemote?: boolean;
  message: string;
}> {
  return apiFetch<{
    data: OsnBankPacket;
    persistedRemote?: boolean;
    message: string;
  }>(`/api/osn/staff/packets/${encodeURIComponent(id)}/visibility`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

/**
 * Memuat ulang / mengganti seluruh isi bank soal OSN dengan 36 paket resmi OSN 2025 Jilid 1 & 2.
 */
export async function resetOsnBankTo2025(): Promise<{
  data: OsnBankPacket[];
  persistedRemote?: boolean;
  message: string;
}> {
  return apiFetch<{
    data: OsnBankPacket[];
    persistedRemote?: boolean;
    message: string;
  }>('/api/osn/staff/reset-2025', {
    method: 'POST',
  });
}

/**
 * Membuat / memperkaya pembahasan & rubrik otomatis menggunakan layanan AI server-side.
 */
export async function generateOsnQuestionExplanation(payload: {
  branchName: string;
  stage: OsnStageId;
  question: BankSoalQuestion;
}): Promise<{
  explanation?: string;
  modelAnswer?: string;
  rubric?: string;
  message: string;
}> {
  return apiFetch<{
    explanation?: string;
    modelAnswer?: string;
    rubric?: string;
    message: string;
  }>('/api/osn/staff/generate-explanation', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function rotateOsnToken(payload: {
  branchName: string;
  durationMinutes: number;
}): Promise<OsnActiveTokenRecord & { persistedRemote?: boolean }> {
  return apiFetch<OsnActiveTokenRecord & { persistedRemote?: boolean }>('/api/osn/token/rotate', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchActiveOsnTokens(): Promise<OsnActiveTokenRecord[]> {
  const res = await apiFetch<{ data: OsnActiveTokenRecord[] }>('/api/osn/tokens/active');
  return res.data || [];
}

export async function revokeOsnToken(token: string): Promise<{ data: OsnActiveTokenRecord[]; message: string }> {
  return apiFetch<{ data: OsnActiveTokenRecord[]; message: string }>(
    `/api/osn/tokens/${encodeURIComponent(token)}`,
    { method: 'DELETE' },
  );
}

export async function verifyOsnEntry(payload: {
  packetId: string;
  studentName: string;
  examNumber: string;
  className?: string;
  token: string;
  signatureDataUrl?: string;
}): Promise<{
  sessionToken: string;
  expiresAt: string;
  packet: OsnPublicPacket;
  issuedByName?: string;
  message: string;
}> {
  return apiFetch('/api/osn/verify-entry', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitOsnAttempt(payload: {
  packetId: string;
  studentName: string;
  className?: string;
  examNumber: string;
  osnSessionToken: string;
  pgAnswers: Record<string, string>;
  uraianAnswers: Record<string, string>;
  durationUsedSeconds: number;
}): Promise<{ data: OsnSubmissionRecord; message: string }> {
  return apiFetch('/api/osn/submit', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchOsnSubmissions(params?: {
  branchName?: string;
  scope?: 'mine' | 'all';
}): Promise<{ data: OsnSubmissionRecord[]; isAdminView?: boolean }> {
  const qs = new URLSearchParams();
  if (params?.branchName) qs.set('branchName', params.branchName);
  if (params?.scope) qs.set('scope', params.scope);
  const query = qs.toString() ? `?${qs.toString()}` : '';
  return apiFetch<{ data: OsnSubmissionRecord[]; isAdminView?: boolean }>(`/api/osn/submissions${query}`);
}

export async function updateOsnEvaluation(
  submissionId: string,
  payload: {
    pembinaNote: string;
    autoEvaluationText?: string;
    evaluationStatus?: 'Evaluasi Otomatis' | 'Sudah Dievaluasi Pembina';
  },
): Promise<{ data: OsnSubmissionRecord; message: string }> {
  return apiFetch(`/api/osn/submissions/${encodeURIComponent(submissionId)}/evaluation`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function lookupStudentOsnEvaluations(payload: {
  studentName: string;
  examNumber: string;
  branchName?: string;
}): Promise<OsnSubmissionRecord[]> {
  const res = await apiFetch<{ data: OsnSubmissionRecord[] }>('/api/osn/my-evaluation', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return res.data || [];
}

// Link pembinaan khusus dari masing-masing pembimbing
export async function fetchOsnPembinaLinks(branchName?: string): Promise<OsnPembinaLink[]> {
  const qs =
    branchName && branchName !== 'Semua Cabang'
      ? `?branchName=${encodeURIComponent(branchName)}`
      : '';
  const res = await apiFetch<{ data: OsnPembinaLink[] }>(`/api/osn/links${qs}`);
  return res.data || [];
}

export async function createOsnPembinaLink(payload: {
  branchName: string;
  title: string;
  url: string;
  notes?: string;
}): Promise<{ data: OsnPembinaLink; message: string }> {
  return apiFetch('/api/osn/links', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteOsnPembinaLink(id: string): Promise<{ message: string }> {
  return apiFetch(`/api/osn/links/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

// Penyimpanan lokal hasil & evaluasi di HP/perangkat murid
export function loadLocalOsnEvaluations(): OsnSubmissionRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_EVALS_KEY);
    return raw ? (JSON.parse(raw) as OsnSubmissionRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalOsnEvaluation(record: OsnSubmissionRecord): void {
  const existing = loadLocalOsnEvaluations().filter((item) => item.id !== record.id);
  try {
    localStorage.setItem(LOCAL_EVALS_KEY, JSON.stringify([record, ...existing].slice(0, 50)));
  } catch {
    // ignore storage errors
  }
}

interface OsnLockEntry {
  packetId: string;
  examNumber: string;
  studentName: string;
  submittedAt: string;
  score?: number;
  pgTotal?: number;
  status?: string;
}

function loadLocks(): OsnLockEntry[] {
  try {
    const raw = localStorage.getItem(LOCAL_LOCKS_KEY);
    return raw ? (JSON.parse(raw) as OsnLockEntry[]) : [];
  } catch {
    return [];
  }
}

export function findOsnLockLocal(params: {
  packetId: string;
  examNumber: string;
  studentName: string;
}): OsnLockEntry | null {
  const no = params.examNumber.trim().toLowerCase().replace(/\s+/g, '');
  const name = params.studentName.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!no && !name) return null;
  const list = loadLocks();
  return (
    list.find((item) => {
      if (item.packetId !== params.packetId) return false;
      const itemNo = item.examNumber.trim().toLowerCase().replace(/\s+/g, '');
      const itemName = item.studentName.trim().toLowerCase().replace(/\s+/g, ' ');
      if (no && itemNo && no === itemNo) return true;
      if (name && itemName && name === itemName) return true;
      return false;
    }) || null
  );
}

export function markOsnCompletedLocal(entry: OsnLockEntry): void {
  const list = loadLocks().filter(
    (item) => !(item.packetId === entry.packetId && item.examNumber.toLowerCase() === entry.examNumber.toLowerCase()),
  );
  try {
    localStorage.setItem(LOCAL_LOCKS_KEY, JSON.stringify([entry, ...list].slice(0, 100)));
  } catch {
    // ignore
  }
}
