import { apiFetch } from './api';
import { getDefaultBahanAjarModules } from './bahanAjarLibrary';
import type {
  BahanAjarModule,
  BahanAjarPublishedItem,
  BahanAjarReadingRecord,
} from './bahanAjarTypes';

const DRAFT_KEY = 'sman2bb_bahan_ajar_drafts_v1';
const LOCAL_PUBLISHED_KEY = 'sman2bb_bahan_ajar_published_v1';
const LOCAL_READINGS_KEY = 'sman2bb_bahan_ajar_readings_v1';

type DraftMap = Record<string, BahanAjarModule[]>;

export function loadDraftBahanAjar(subjectName: string): BahanAjarModule[] {
  const defaults = getDefaultBahanAjarModules(subjectName);
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const map = JSON.parse(raw) as DraftMap;
      const saved = map[subjectName];
      if (Array.isArray(saved) && saved.length > 0) {
        if (
          subjectName === 'Prakarya dan Kewirausahaan' ||
          subjectName === 'Seni Budaya' ||
          subjectName === 'Ekonomi'
        ) {
          const savedIds = new Set(saved.map((m) => m.id));
          const missingBooks = defaults.filter((d) => d.bookField && !savedIds.has(d.id));
          if (missingBooks.length > 0) {
            const merged = [...missingBooks, ...saved];
            map[subjectName] = merged;
            localStorage.setItem(DRAFT_KEY, JSON.stringify(map));
            return merged;
          }
        }
        return saved;
      }
    }
  } catch {
    // ignore storage errors
  }
  return defaults;
}

export function saveDraftBahanAjar(subjectName: string, modules: BahanAjarModule[]): void {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    const map: DraftMap = raw ? (JSON.parse(raw) as DraftMap) : {};
    map[subjectName] = modules;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

export function resetDraftBahanAjar(subjectName: string): BahanAjarModule[] {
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
  return getDefaultBahanAjarModules(subjectName);
}

function loadLocalPublished(): BahanAjarPublishedItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_PUBLISHED_KEY);
    return raw ? (JSON.parse(raw) as BahanAjarPublishedItem[]) : [];
  } catch {
    return [];
  }
}

function saveLocalPublished(list: BahanAjarPublishedItem[]): void {
  try {
    localStorage.setItem(LOCAL_PUBLISHED_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

export async function fetchPublishedBahanAjar(params?: {
  subject?: string;
  className?: string;
  semester?: string;
}): Promise<{ data: BahanAjarPublishedItem[]; source: 'server' | 'local' }> {
  try {
    const qs = new URLSearchParams();
    if (params?.subject) qs.set('subject', params.subject);
    if (params?.className) qs.set('className', params.className);
    if (params?.semester) qs.set('semester', params.semester);
    const res = await apiFetch<{ data: BahanAjarPublishedItem[] }>(
      `/api/bahan-ajar/published${qs.toString() ? `?${qs.toString()}` : ''}`,
    );
    return { data: res.data || [], source: 'server' };
  } catch {
    let local = loadLocalPublished();
    if (params?.subject) local = local.filter((p) => p.subjectName === params.subject);
    if (params?.className && params.className !== 'Semua Kelas') {
      local = local.filter((p) => p.targetClass === 'Semua Kelas' || p.targetClass === params.className);
    }
    if (params?.semester) local = local.filter((p) => p.semester === params.semester);
    return { data: local, source: 'local' };
  }
}

export async function publishBahanAjar(
  item: Omit<BahanAjarPublishedItem, 'publishedAt'>,
): Promise<{ ok: boolean; source: 'server' | 'local'; item: BahanAjarPublishedItem; message: string }> {
  const fullItem: BahanAjarPublishedItem = {
    ...item,
    publishedAt: new Date().toISOString(),
  };

  const existing = loadLocalPublished().filter((p) => p.id !== fullItem.id);
  saveLocalPublished([fullItem, ...existing]);

  try {
    const res = await apiFetch<{ data: BahanAjarPublishedItem; message: string }>(
      '/api/bahan-ajar/publish',
      {
        method: 'POST',
        body: JSON.stringify({ item: fullItem }),
      },
    );
    return {
      ok: true,
      source: 'server',
      item: res.data || fullItem,
      message: res.message || `Bahan ajar "${fullItem.title}" berhasil dipublikasikan ke Ruang Murid.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    return {
      ok: true,
      source: 'local',
      item: fullItem,
      message: msg
        ? `Tersimpan di perangkat ini untuk pratinjau (${msg}). Masuk sebagai akun Guru terhubung Supabase agar langsung tampil di semua HP siswa.`
        : 'Bahan ajar dipublikasikan di perangkat ini. Masuk sebagai akun Guru terhubung Supabase agar tampil di semua perangkat siswa.',
    };
  }
}

export async function unpublishBahanAjar(id: string): Promise<{ ok: boolean; message: string }> {
  const remaining = loadLocalPublished().filter((p) => p.id !== id);
  saveLocalPublished(remaining);
  try {
    const res = await apiFetch<{ message: string }>(`/api/bahan-ajar/published/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    return { ok: true, message: res.message || 'Publikasi bahan ajar berhasil ditarik dari Ruang Murid.' };
  } catch {
    return { ok: true, message: 'Publikasi lokal bahan ajar telah dihapus.' };
  }
}

function loadLocalReadings(): BahanAjarReadingRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_READINGS_KEY);
    return raw ? (JSON.parse(raw) as BahanAjarReadingRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalReading(record: BahanAjarReadingRecord): void {
  const existing = loadLocalReadings().filter((r) => r.id !== record.id);
  try {
    localStorage.setItem(LOCAL_READINGS_KEY, JSON.stringify([record, ...existing].slice(0, 300)));
  } catch {
    // ignore
  }
}

export async function submitStudentReading(payload: {
  moduleId: string;
  moduleTitle: string;
  subjectName: string;
  semester: 'Ganjil' | 'Genap';
  studentName: string;
  className: string;
  nisn?: string;
  reflectionAnswers: string[];
  practiceResponse?: string;
}): Promise<{ data: BahanAjarReadingRecord; source: 'server' | 'local'; message: string }> {
  try {
    const res = await apiFetch<{ data: BahanAjarReadingRecord; message: string }>(
      '/api/bahan-ajar/submit-read',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    );
    saveLocalReading(res.data);
    return {
      data: res.data,
      source: 'server',
      message: res.message || 'Progres baca dan jawaban refleksi Anda berhasil dikirim ke guru.',
    };
  } catch {
    const record: BahanAjarReadingRecord = {
      id: `read-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ...payload,
      submittedAt: new Date().toISOString(),
    };
    saveLocalReading(record);
    return {
      data: record,
      source: 'local',
      message: 'Progres baca dan refleksi tersimpan di perangkat ini (mode pratinjau lokal).',
    };
  }
}

export async function fetchBahanAjarReadings(params?: {
  subject?: string;
  moduleId?: string;
}): Promise<{ data: BahanAjarReadingRecord[]; source: 'server' | 'local' }> {
  try {
    const qs = new URLSearchParams();
    if (params?.subject) qs.set('subject', params.subject);
    if (params?.moduleId) qs.set('moduleId', params.moduleId);
    const res = await apiFetch<{ data: BahanAjarReadingRecord[] }>(
      `/api/bahan-ajar/readings${qs.toString() ? `?${qs.toString()}` : ''}`,
    );
    return { data: res.data || [], source: 'server' };
  } catch {
    let local = loadLocalReadings();
    if (params?.subject) local = local.filter((r) => r.subjectName === params.subject);
    if (params?.moduleId) local = local.filter((r) => r.moduleId === params.moduleId);
    return { data: local, source: 'local' };
  }
}
