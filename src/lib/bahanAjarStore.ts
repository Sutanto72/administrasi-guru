import { apiFetch } from './api';
import { getDefaultBahanAjarModules } from './bahanAjarLibrary';
import type {
  BahanAjarModule,
  BahanAjarPublishedItem,
  BahanAjarReadingRecord,
} from './bahanAjarTypes';

// Satu cache offline tunggal untuk koleksi bahan_bacaan (tanpa duplikasi draft/published terpisah)
const BAHAN_BACAAN_CACHE_KEY = 'sman2bb_bahan_bacaan_v1';
const LOCAL_READINGS_KEY = 'sman2bb_bahan_ajar_readings_v1';

export function formatBahanBacaanFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}

export function getBahanBacaanDownloadUrl(id: string): string {
  return `/api/bahan-bacaan/${encodeURIComponent(id)}/download`;
}

export async function fileToBase64Payload(file: File): Promise<{
  name: string;
  mimeType: string;
  base64: string;
}> {
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Ukuran file maksimal 10 MB.');
  }
  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const idx = result.indexOf(',');
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Gagal membaca file dari perangkat.'));
    reader.readAsDataURL(file);
  });
  return {
    name: file.name,
    mimeType: file.type || 'application/octet-stream',
    base64,
  };
}

// Helper kompatibilitas untuk daftar buku kurasi bawaan (read-only template dari kode aplikasi, bukan duplikasi DB)
export function loadDraftBahanAjar(subjectName: string): BahanAjarModule[] {
  return getDefaultBahanAjarModules(subjectName);
}

export function saveDraftBahanAjar(_subjectName: string, _modules: BahanAjarModule[]): void {
  // Sengaja tidak menyimpan salinan draft ganda di localStorage; semua buku yang dikelola guru
  // langsung tersimpan ke 1 koleksi tunggal bahan_bacaan di server/database.
}

export function resetDraftBahanAjar(subjectName: string): BahanAjarModule[] {
  return getDefaultBahanAjarModules(subjectName);
}

function loadCachedBahanBacaan(): BahanAjarPublishedItem[] {
  try {
    const raw = localStorage.getItem(BAHAN_BACAAN_CACHE_KEY);
    return raw ? (JSON.parse(raw) as BahanAjarPublishedItem[]) : [];
  } catch {
    return [];
  }
}

function saveCachedBahanBacaan(list: BahanAjarPublishedItem[]): void {
  try {
    // Hindari simpan data terlalu besar di localStorage
    localStorage.setItem(BAHAN_BACAAN_CACHE_KEY, JSON.stringify(list.slice(0, 150)));
  } catch {
    // ignore quota errors
  }
}

export async function fetchPublishedBahanAjar(params?: {
  subject?: string;
  className?: string;
  semester?: string;
  gradeLevel?: string;
}): Promise<{ data: BahanAjarPublishedItem[]; source: 'server' | 'local' }> {
  try {
    const qs = new URLSearchParams();
    if (params?.subject) qs.set('subject', params.subject);
    if (params?.className) qs.set('className', params.className);
    if (params?.semester) qs.set('semester', params.semester);
    if (params?.gradeLevel) qs.set('gradeLevel', params.gradeLevel);
    const res = await apiFetch<{ data: BahanAjarPublishedItem[] }>(
      `/api/bahan-bacaan${qs.toString() ? `?${qs.toString()}` : ''}`,
    );
    const list = Array.isArray(res.data) ? res.data : [];
    // Sinkronkan cache lokal hanya ketika mengambil seluruh koleksi tanpa filter agar tidak terpotong
    if (!params?.subject && !params?.className && !params?.semester && !params?.gradeLevel) {
      saveCachedBahanBacaan(list);
    }
    return { data: list, source: 'server' };
  } catch {
    let local = loadCachedBahanBacaan();
    if (params?.subject) local = local.filter((p) => p.subjectName === params.subject);
    if (params?.gradeLevel && params.gradeLevel !== 'Semua') {
      local = local.filter(
        (p) => !p.gradeLevel || p.gradeLevel === 'Semua' || p.gradeLevel === params.gradeLevel,
      );
    }
    if (params?.className && params.className !== 'Semua Kelas') {
      local = local.filter((p) => p.targetClass === 'Semua Kelas' || p.targetClass === params.className);
    }
    if (params?.semester && params.semester !== 'Semua') {
      local = local.filter((p) => p.semester === params.semester);
    }
    return { data: local, source: 'local' };
  }
}

export interface UpsertBahanBacaanInput {
  id?: string;
  subjectName: string;
  gradeLevel: 'X' | 'XI' | 'XII' | 'Semua';
  semester: 'Ganjil' | 'Genap';
  targetClass: string;
  chapterNumber: number;
  chapterLabel: string;
  title: string;
  summary: string;
  bodyText?: string;
  estimatedMinutes?: number;
  removeFile?: boolean;
  fileUpload?: {
    name: string;
    mimeType?: string;
    base64: string;
  };
}

export async function createBahanBacaan(
  payload: UpsertBahanBacaanInput,
): Promise<{ ok: boolean; data: BahanAjarPublishedItem; message: string }> {
  const res = await apiFetch<{ data: BahanAjarPublishedItem; message: string }>('/api/bahan-bacaan', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  const cached = loadCachedBahanBacaan().filter((p) => p.id !== res.data.id);
  saveCachedBahanBacaan([res.data, ...cached]);
  return { ok: true, data: res.data, message: res.message };
}

export async function updateBahanBacaan(
  id: string,
  payload: Partial<UpsertBahanBacaanInput>,
): Promise<{ ok: boolean; data: BahanAjarPublishedItem; message: string }> {
  const res = await apiFetch<{ data: BahanAjarPublishedItem; message: string }>(
    `/api/bahan-bacaan/${encodeURIComponent(id)}`,
    {
      method: 'PUT',
      body: JSON.stringify(payload),
    },
  );
  const cached = loadCachedBahanBacaan().filter((p) => p.id !== res.data.id);
  saveCachedBahanBacaan([res.data, ...cached]);
  return { ok: true, data: res.data, message: res.message };
}

export async function publishBahanAjar(
  item: Omit<BahanAjarPublishedItem, 'publishedAt'>,
): Promise<{ ok: boolean; source: 'server' | 'local'; item: BahanAjarPublishedItem; message: string }> {
  const fullItem: BahanAjarPublishedItem = {
    ...item,
    publishedAt: new Date().toISOString(),
  };

  try {
    const res = await apiFetch<{ data: BahanAjarPublishedItem; message: string }>(
      '/api/bahan-ajar/publish',
      {
        method: 'POST',
        body: JSON.stringify({ item: fullItem }),
      },
    );
    const savedItem = res.data || fullItem;
    const existing = loadCachedBahanBacaan().filter((p) => p.id !== savedItem.id);
    saveCachedBahanBacaan([savedItem, ...existing]);
    return {
      ok: true,
      source: 'server',
      item: savedItem,
      message:
        res.message ||
        `Buku "${savedItem.title}" tersimpan di koleksi tunggal bahan_bacaan dan otomatis tampil di Ruang Murid.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Perlu login sebagai Guru/Admin untuk menyimpan ke database.';
    return {
      ok: false,
      source: 'local',
      item: fullItem,
      message: msg,
    };
  }
}

export async function unpublishBahanAjar(id: string): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await apiFetch<{ message: string }>(`/api/bahan-bacaan/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    const remaining = loadCachedBahanBacaan().filter((p) => p.id !== id);
    saveCachedBahanBacaan(remaining);
    return {
      ok: true,
      message: res.message || 'Buku berhasil dihapus dari bahan_bacaan dan otomatis hilang dari Ruang Murid.',
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Gagal menghapus buku dari bahan_bacaan.';
    return { ok: false, message: msg };
  }
}

export function triggerDirectFileDownload(item: {
  id: string;
  fileName?: string;
  hasDirectFile?: boolean;
}): void {
  const url = getBahanBacaanDownloadUrl(item.id);
  const a = document.createElement('a');
  a.href = url;
  a.download = item.fileName || 'bahan_bacaan';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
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
