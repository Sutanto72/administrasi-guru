import { apiFetch } from './api';
import { buildDefaultOsnQuestions } from './osnLibrary';
import type { MediaProvider } from './mediaLinks';
import type {
  BankSoalQuestion,
  BankSoalStudentQuestion,
  BankSoalSubmissionItemResult,
} from './bankSoalTypes';

export interface OsnPublishedPacket {
  id: string;
  title: string;
  branchName: string;
  academicYear: string;
  durationMinutes: number;
  kktp: number;
  instructions: string;
  showExplanationAfterSubmit: boolean;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
  questions: BankSoalQuestion[];
}

export interface OsnPublicPacket {
  id: string;
  title: string;
  branchName: string;
  academicYear: string;
  durationMinutes: number;
  kktp: number;
  instructions: string;
  showExplanationAfterSubmit: boolean;
  publishedByName: string;
  publishedAt: string;
  questionCount: number;
  pgCount: number;
  uraianCount: number;
  questions: BankSoalStudentQuestion[];
}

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

const DRAFT_KEY = 'sman2bb_osn_drafts_v1';
const LOCAL_PUB_KEY = 'sman2bb_osn_published_v1';
const LOCAL_LOCKS_KEY = 'sman2bb_osn_completed_locks_v1';
const LOCAL_EVALS_KEY = 'sman2bb_osn_my_evaluations_v1';

type DraftMap = Record<string, BankSoalQuestion[]>;

function getDraftMapKey(branchName: string, ownerEmail?: string): string {
  const cleanOwner = (ownerEmail || 'local').trim().toLowerCase();
  return `${cleanOwner}::${branchName}`;
}

export function loadOsnDraftQuestions(branchName: string, ownerEmail?: string): BankSoalQuestion[] {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const map = JSON.parse(raw) as DraftMap;
      const scopedKey = getDraftMapKey(branchName, ownerEmail);
      if (Array.isArray(map[scopedKey]) && map[scopedKey].length > 0) {
        return map[scopedKey];
      }
      if (Array.isArray(map[branchName]) && map[branchName].length > 0) {
        return map[branchName];
      }
    }
  } catch {
    // ignore storage errors
  }
  return buildDefaultOsnQuestions(branchName);
}

export function saveOsnDraftQuestions(
  branchName: string,
  questions: BankSoalQuestion[],
  ownerEmail?: string,
): void {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    const map: DraftMap = raw ? (JSON.parse(raw) as DraftMap) : {};
    map[getDraftMapKey(branchName, ownerEmail)] = questions;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

export function resetOsnDraftToLibrary(branchName: string, ownerEmail?: string): BankSoalQuestion[] {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const map = JSON.parse(raw) as DraftMap;
      delete map[getDraftMapKey(branchName, ownerEmail)];
      delete map[branchName];
      localStorage.setItem(DRAFT_KEY, JSON.stringify(map));
    }
  } catch {
    // ignore
  }
  return buildDefaultOsnQuestions(branchName);
}

function loadLocalPublished(): OsnPublishedPacket[] {
  try {
    const raw = localStorage.getItem(LOCAL_PUB_KEY);
    return raw ? (JSON.parse(raw) as OsnPublishedPacket[]) : [];
  } catch {
    return [];
  }
}

function saveLocalPublished(list: OsnPublishedPacket[]): void {
  try {
    localStorage.setItem(LOCAL_PUB_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

function toPublicMetadata(packet: OsnPublishedPacket): OsnPublicPacket {
  return {
    id: packet.id,
    title: packet.title,
    branchName: packet.branchName,
    academicYear: packet.academicYear,
    durationMinutes: packet.durationMinutes,
    kktp: packet.kktp,
    instructions: packet.instructions,
    showExplanationAfterSubmit: packet.showExplanationAfterSubmit,
    publishedByName: packet.publishedByName,
    publishedAt: packet.publishedAt,
    questionCount: packet.questions.length,
    pgCount: packet.questions.filter((q) => q.type === 'PG').length,
    uraianCount: packet.questions.filter((q) => q.type === 'Uraian').length,
    questions: [],
  };
}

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

export async function fetchOsnPublishedPackets(branchName?: string): Promise<{
  data: OsnPublicPacket[];
  source: 'server' | 'local';
}> {
  try {
    const qs = branchName && branchName !== 'Semua Cabang' ? `?branchName=${encodeURIComponent(branchName)}` : '';
    const res = await apiFetch<{ data: OsnPublicPacket[] }>(`/api/osn/packets${qs}`);
    return { data: res.data || [], source: 'server' };
  } catch {
    let local = loadLocalPublished();
    if (branchName && branchName !== 'Semua Cabang') {
      local = local.filter((p) => p.branchName === branchName);
    }
    return { data: local.map(toPublicMetadata), source: 'local' };
  }
}

export async function publishOsnPacket(
  packet: Omit<OsnPublishedPacket, 'publishedAt'>,
): Promise<{ ok: boolean; source: 'server' | 'local'; message: string }> {
  const fullPacket: OsnPublishedPacket = {
    ...packet,
    publishedAt: new Date().toISOString(),
  };

  const existing = loadLocalPublished().filter((p) => p.id !== fullPacket.id);
  saveLocalPublished([fullPacket, ...existing]);

  try {
    const res = await apiFetch<{ message: string }>('/api/osn/publish', {
      method: 'POST',
      body: JSON.stringify({ packet: fullPacket }),
    });
    return {
      ok: true,
      source: 'server',
      message: res.message || 'Paket OSN berhasil dipublikasikan ke Ruang OSN Murid.',
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    return {
      ok: true,
      source: 'local',
      message: msg
        ? `Tersimpan lokal (${msg}). Masuk sebagai akun Guru/Pembina terhubung Supabase agar langsung tampil di semua HP peserta OSN.`
        : 'Tersimpan lokal. Masuk sebagai akun Guru/Pembina terhubung Supabase agar tampil di semua perangkat peserta.',
    };
  }
}

export async function unpublishOsnPacket(id: string): Promise<{ message: string }> {
  saveLocalPublished(loadLocalPublished().filter((p) => p.id !== id));
  try {
    const res = await apiFetch<{ message: string }>(`/api/osn/published/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    return { message: res.message || 'Publikasi paket OSN berhasil ditarik.' };
  } catch {
    return { message: 'Publikasi lokal paket OSN telah dihapus.' };
  }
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
