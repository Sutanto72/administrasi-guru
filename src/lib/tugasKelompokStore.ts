import { apiFetch } from './api';
import { getDefaultTugasKelompok } from './tugasKelompokLibrary';
import type {
  TugasKelompokCategory,
  TugasKelompokPublishedItem,
  TugasKelompokSubmissionRecord,
  TugasKelompokTask,
} from './tugasKelompokTypes';

const DRAFT_KEY = 'sman2bb_tugas_kelompok_drafts_v1';
const LOCAL_PUBLISHED_KEY = 'sman2bb_tugas_kelompok_published_v1';
const LOCAL_SUBMISSIONS_KEY = 'sman2bb_tugas_kelompok_submissions_v1';

type DraftMap = Record<string, TugasKelompokTask[]>;

export function loadDraftTugasKelompok(subjectName: string): TugasKelompokTask[] {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const map = JSON.parse(raw) as DraftMap;
      const saved = map[subjectName];
      if (Array.isArray(saved) && saved.length > 0) return saved;
    }
  } catch {
    // ignore storage error
  }
  return getDefaultTugasKelompok(subjectName);
}

export function saveDraftTugasKelompok(subjectName: string, tasks: TugasKelompokTask[]): void {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    const map: DraftMap = raw ? (JSON.parse(raw) as DraftMap) : {};
    map[subjectName] = tasks;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

export function resetDraftTugasKelompok(subjectName: string): TugasKelompokTask[] {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const map = JSON.parse(raw) as DraftMap;
      delete map[subjectName];
      localStorage.setItem(DRAFT_KEY, JSON.stringify(map));
    }
  } catch {
    // ignore
  }
  return getDefaultTugasKelompok(subjectName);
}

function loadLocalPublished(): TugasKelompokPublishedItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_PUBLISHED_KEY);
    return raw ? (JSON.parse(raw) as TugasKelompokPublishedItem[]) : [];
  } catch {
    return [];
  }
}

function saveLocalPublished(list: TugasKelompokPublishedItem[]): void {
  try {
    localStorage.setItem(LOCAL_PUBLISHED_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

export async function fetchPublishedTugasKelompok(params?: {
  subject?: string;
  category?: TugasKelompokCategory;
}): Promise<{ data: TugasKelompokPublishedItem[]; source: 'server' | 'local' }> {
  try {
    const qs = new URLSearchParams();
    if (params?.subject) qs.set('subject', params.subject);
    if (params?.category) qs.set('category', params.category);
    const res = await apiFetch<{ data: TugasKelompokPublishedItem[] }>(
      `/api/tugas-kelompok/published${qs.toString() ? `?${qs.toString()}` : ''}`,
    );
    return { data: res.data || [], source: 'server' };
  } catch {
    let local = loadLocalPublished();
    if (params?.subject) local = local.filter((p) => p.subjectName === params.subject);
    if (params?.category) local = local.filter((p) => p.category === params.category);
    return { data: local, source: 'local' };
  }
}

export async function publishTugasKelompok(
  item: Omit<TugasKelompokPublishedItem, 'publishedAt'>,
): Promise<{ ok: boolean; source: 'server' | 'local'; item: TugasKelompokPublishedItem; message: string }> {
  const fullItem: TugasKelompokPublishedItem = {
    ...item,
    publishedAt: new Date().toISOString(),
  };

  const existing = loadLocalPublished().filter((p) => p.id !== fullItem.id);
  saveLocalPublished([fullItem, ...existing]);

  try {
    const res = await apiFetch<{ data: TugasKelompokPublishedItem; message: string }>(
      '/api/tugas-kelompok/publish',
      {
        method: 'POST',
        body: JSON.stringify({ item: fullItem }),
      },
    );
    return {
      ok: true,
      source: 'server',
      item: res.data || fullItem,
      message: res.message || `Tugas "${fullItem.title}" berhasil dipublikasikan ke Ruang Murid.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    return {
      ok: true,
      source: 'local',
      item: fullItem,
      message: msg
        ? `Tersimpan di perangkat ini untuk pratinjau (${msg}). Masuk sebagai akun Guru terhubung Supabase agar langsung tampil di semua HP siswa.`
        : 'Tugas kelompok dipublikasikan di perangkat ini. Masuk sebagai akun Guru terhubung Supabase agar tampil di semua perangkat siswa.',
    };
  }
}

export async function unpublishTugasKelompok(id: string): Promise<{ ok: boolean; message: string }> {
  saveLocalPublished(loadLocalPublished().filter((p) => p.id !== id));
  try {
    const res = await apiFetch<{ message: string }>(`/api/tugas-kelompok/published/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    return { ok: true, message: res.message || 'Publikasi tugas kelompok ditarik dari Ruang Murid.' };
  } catch {
    return { ok: true, message: 'Publikasi lokal tugas kelompok telah dihapus.' };
  }
}

function loadLocalSubmissions(): TugasKelompokSubmissionRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_SUBMISSIONS_KEY);
    return raw ? (JSON.parse(raw) as TugasKelompokSubmissionRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalSubmission(record: TugasKelompokSubmissionRecord): void {
  const existing = loadLocalSubmissions().filter((r) => r.id !== record.id);
  try {
    localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify([record, ...existing].slice(0, 300)));
  } catch {
    // ignore
  }
}

export async function submitGroupTaskWork(payload: {
  taskId: string;
  taskTitle: string;
  category: TugasKelompokCategory;
  categoryLabel: string;
  subjectName: string;
  groupName: string;
  leaderName: string;
  className: string;
  membersText: string;
  summaryText: string;
  artifactUrl?: string;
}): Promise<{ data: TugasKelompokSubmissionRecord; source: 'server' | 'local'; message: string }> {
  try {
    const res = await apiFetch<{ data: TugasKelompokSubmissionRecord; message: string }>(
      '/api/tugas-kelompok/submit',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    );
    saveLocalSubmission(res.data);
    return {
      data: res.data,
      source: 'server',
      message: res.message || 'Laporan hasil tugas kelompok berhasil dikirim ke guru.',
    };
  } catch {
    const record: TugasKelompokSubmissionRecord = {
      id: `tk-sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ...payload,
      submittedAt: new Date().toISOString(),
    };
    saveLocalSubmission(record);
    return {
      data: record,
      source: 'local',
      message: 'Laporan tugas kelompok tersimpan di perangkat ini (mode pratinjau lokal).',
    };
  }
}

export async function fetchTugasKelompokSubmissions(params?: {
  subject?: string;
  category?: TugasKelompokCategory;
}): Promise<{ data: TugasKelompokSubmissionRecord[]; source: 'server' | 'local' }> {
  try {
    const qs = new URLSearchParams();
    if (params?.subject) qs.set('subject', params.subject);
    if (params?.category) qs.set('category', params.category);
    const res = await apiFetch<{ data: TugasKelompokSubmissionRecord[] }>(
      `/api/tugas-kelompok/submissions${qs.toString() ? `?${qs.toString()}` : ''}`,
    );
    return { data: res.data || [], source: 'server' };
  } catch {
    let local = loadLocalSubmissions();
    if (params?.subject) local = local.filter((s) => s.subjectName === params.subject);
    if (params?.category) local = local.filter((s) => s.category === params.category);
    return { data: local, source: 'local' };
  }
}
