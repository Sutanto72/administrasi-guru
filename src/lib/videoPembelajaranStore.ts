import { apiFetch } from './api';
import { getDefaultVideoLessons } from './videoPembelajaranLibrary';
import type {
  VideoLesson,
  VideoPublishedItem,
  VideoWatchRecord,
} from './videoPembelajaranTypes';

const DRAFT_KEY = 'sman2bb_video_pembelajaran_drafts_v1';
const LOCAL_PUBLISHED_KEY = 'sman2bb_video_pembelajaran_published_v1';
const LOCAL_WATCHES_KEY = 'sman2bb_video_pembelajaran_watches_v1';

type DraftMap = Record<string, VideoLesson[]>;

export function loadDraftVideoLessons(subjectName: string): VideoLesson[] {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const map = JSON.parse(raw) as DraftMap;
      const saved = map[subjectName];
      if (Array.isArray(saved) && saved.length > 0) return saved;
    }
  } catch {
    // ignore storage errors
  }
  return getDefaultVideoLessons(subjectName);
}

export function saveDraftVideoLessons(subjectName: string, videos: VideoLesson[]): void {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    const map: DraftMap = raw ? (JSON.parse(raw) as DraftMap) : {};
    map[subjectName] = videos;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

export function resetDraftVideoLessons(subjectName: string): VideoLesson[] {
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
  return getDefaultVideoLessons(subjectName);
}

function loadLocalPublished(): VideoPublishedItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_PUBLISHED_KEY);
    return raw ? (JSON.parse(raw) as VideoPublishedItem[]) : [];
  } catch {
    return [];
  }
}

function saveLocalPublished(list: VideoPublishedItem[]): void {
  try {
    localStorage.setItem(LOCAL_PUBLISHED_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

export async function fetchPublishedVideoLessons(params?: {
  subject?: string;
  semester?: 'Ganjil' | 'Genap';
}): Promise<{ data: VideoPublishedItem[]; source: 'server' | 'local' }> {
  try {
    const qs = new URLSearchParams();
    if (params?.subject) qs.set('subject', params.subject);
    if (params?.semester) qs.set('semester', params.semester);
    const res = await apiFetch<{ data: VideoPublishedItem[] }>(
      `/api/video-pembelajaran/published${qs.toString() ? `?${qs.toString()}` : ''}`,
    );
    return { data: res.data || [], source: 'server' };
  } catch {
    let local = loadLocalPublished();
    if (params?.subject) local = local.filter((v) => v.subjectName === params.subject);
    if (params?.semester) local = local.filter((v) => v.semester === params.semester);
    return { data: local, source: 'local' };
  }
}

export async function publishVideoLesson(
  item: Omit<VideoPublishedItem, 'publishedAt'>,
): Promise<{ ok: boolean; source: 'server' | 'local'; item: VideoPublishedItem; message: string }> {
  const fullItem: VideoPublishedItem = {
    ...item,
    publishedAt: new Date().toISOString(),
  };

  const existing = loadLocalPublished().filter((v) => v.id !== fullItem.id);
  saveLocalPublished([fullItem, ...existing]);

  try {
    const res = await apiFetch<{ data: VideoPublishedItem; message: string }>(
      '/api/video-pembelajaran/publish',
      {
        method: 'POST',
        body: JSON.stringify({ item: fullItem }),
      },
    );
    return {
      ok: true,
      source: 'server',
      item: res.data || fullItem,
      message: res.message || `Video "${fullItem.title}" berhasil dipublikasikan ke Ruang Murid.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    return {
      ok: true,
      source: 'local',
      item: fullItem,
      message: msg
        ? `Tersimpan di perangkat ini untuk pratinjau (${msg}). Masuk sebagai akun Guru terhubung Supabase agar tampil di semua perangkat siswa.`
        : 'Video pembelajaran dipublikasikan di perangkat ini. Masuk sebagai akun Guru terhubung Supabase agar tampil di semua HP siswa.',
    };
  }
}

export async function unpublishVideoLesson(id: string): Promise<{ ok: boolean; message: string }> {
  saveLocalPublished(loadLocalPublished().filter((v) => v.id !== id));
  try {
    const res = await apiFetch<{ message: string }>(
      `/api/video-pembelajaran/published/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
    );
    return { ok: true, message: res.message || 'Publikasi video ditarik dari Ruang Murid.' };
  } catch {
    return { ok: true, message: 'Publikasi lokal video telah dihapus.' };
  }
}

function loadLocalWatches(): VideoWatchRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_WATCHES_KEY);
    return raw ? (JSON.parse(raw) as VideoWatchRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalWatch(record: VideoWatchRecord): void {
  const existing = loadLocalWatches().filter((r) => r.id !== record.id);
  try {
    localStorage.setItem(LOCAL_WATCHES_KEY, JSON.stringify([record, ...existing].slice(0, 300)));
  } catch {
    // ignore
  }
}

export async function submitVideoWatchRecord(payload: {
  videoId: string;
  videoTitle: string;
  subjectName: string;
  semester: 'Ganjil' | 'Genap';
  studentName: string;
  className: string;
  nisn?: string;
  summaryText: string;
}): Promise<{ data: VideoWatchRecord; source: 'server' | 'local'; message: string }> {
  try {
    const res = await apiFetch<{ data: VideoWatchRecord; message: string }>(
      '/api/video-pembelajaran/submit-watch',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    );
    saveLocalWatch(res.data);
    return {
      data: res.data,
      source: 'server',
      message: res.message || 'Catatan selesai menonton video berhasil dikirim ke guru.',
    };
  } catch {
    const record: VideoWatchRecord = {
      id: `vid-watch-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ...payload,
      watchedAt: new Date().toISOString(),
    };
    saveLocalWatch(record);
    return {
      data: record,
      source: 'local',
      message: 'Catatan selesai menonton tersimpan di perangkat ini (mode pratinjau lokal).',
    };
  }
}

export async function fetchVideoWatchRecords(params?: {
  subject?: string;
}): Promise<{ data: VideoWatchRecord[]; source: 'server' | 'local' }> {
  try {
    const qs = new URLSearchParams();
    if (params?.subject) qs.set('subject', params.subject);
    const res = await apiFetch<{ data: VideoWatchRecord[] }>(
      `/api/video-pembelajaran/watches${qs.toString() ? `?${qs.toString()}` : ''}`,
    );
    return { data: res.data || [], source: 'server' };
  } catch {
    let local = loadLocalWatches();
    if (params?.subject) local = local.filter((w) => w.subjectName === params.subject);
    return { data: local, source: 'local' };
  }
}
