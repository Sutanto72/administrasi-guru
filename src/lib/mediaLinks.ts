import { apiFetch } from './api';
import type { AuthUser } from '../types/app';

export type MediaLinkSection =
  | 'modul-ajar'
  | 'video-pembelajaran'
  | 'bank-soal'
  | 'ruang-murid'
  | 'osn-tka'
  | 'ekskul-osis'
  | 'informasi';

export type MediaProvider = 'youtube' | 'gdrive' | 'vimeo' | 'direct-video' | 'link';

export interface SavedMediaLink {
  id: string;
  section: MediaLinkSection;
  subject?: string;
  grade?: string;
  title: string;
  notes?: string;
  url: string;
  provider: MediaProvider;
  embedUrl: string | null;
  createdBy?: string | null;
  addedBy?: string;
  createdAt: string;
  source?: 'supabase' | 'local';
}

type ServerMediaLinkRow = {
  id: string;
  section: MediaLinkSection;
  subject_name: string | null;
  grade_level: string | null;
  title: string;
  notes: string | null;
  url: string;
  provider: MediaProvider;
  embed_url: string | null;
  created_by: string | null;
  created_by_name: string | null;
  created_at: string;
};

const STORAGE_KEY = 'sman2bb_media_links_v1';
const CHANGE_EVENT = 'sman2bb:media-links-changed';

export const MEDIA_WRITE_ROLES = [
  'admin_sekolah',
  'waka_kurikulum',
  'waka_kesiswaan',
  'guru_mapel',
  'pembimbing_osn',
  'pembina_osis',
  'pembina_ekskul',
  'wali_kelas',
  'guru_bk',
  'guru_piket',
  'tata_usaha',
];

export const MEDIA_SECTION_LABELS: Record<MediaLinkSection, string> = {
  'modul-ajar': 'Modul Ajar / Perangkat Ajar',
  'video-pembelajaran': 'Video Pembelajaran',
  'bank-soal': 'Bank Soal & Pembahasan',
  'ruang-murid': 'Materi Ruang Murid',
  'osn-tka': 'Latihan TKA & OSN',
  'ekskul-osis': 'OSIS & Ekstrakurikuler',
  informasi: 'Seputar Informasi & AI Video',
};

export const MEDIA_PROVIDER_LABELS: Record<MediaProvider, string> = {
  youtube: 'YouTube',
  gdrive: 'Google Drive',
  vimeo: 'Vimeo',
  'direct-video': 'Video Langsung',
  link: 'Tautan Referensi',
};

export function canUserWriteMediaLinks(user: AuthUser | null): boolean {
  if (!user) return false;
  return user.roles.some((r) => MEDIA_WRITE_ROLES.includes(r));
}

export function canUserDeleteMediaLink(user: AuthUser | null, item: SavedMediaLink): boolean {
  if (!user) return false;
  if (item.source === 'local') return true;
  if (user.roles.some((r) => r === 'admin_sekolah' || r === 'waka_kurikulum')) return true;
  return Boolean(item.createdBy && item.createdBy === user.id);
}

export function normalizeSafeUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function detectMediaProvider(rawUrl: string): {
  safeUrl: string | null;
  provider: MediaProvider;
  embedUrl: string | null;
} {
  const safeUrl = normalizeSafeUrl(rawUrl);
  if (!safeUrl) {
    return { safeUrl: null, provider: 'link', embedUrl: null };
  }

  let parsed: URL;
  try {
    parsed = new URL(safeUrl);
  } catch {
    return { safeUrl: null, provider: 'link', embedUrl: null };
  }

  const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
  const path = parsed.pathname;

  if (host === 'youtu.be') {
    const id = path.replace(/^\/+/, '').split('/')[0];
    if (id && /^[a-zA-Z0-9_-]{6,15}$/.test(id)) {
      return {
        safeUrl,
        provider: 'youtube',
        embedUrl: `https://www.youtube.com/embed/${id}`,
      };
    }
  }
  if (
    host === 'youtube.com' ||
    host === 'm.youtube.com' ||
    host === 'music.youtube.com' ||
    host === 'youtube-nocookie.com'
  ) {
    const vParam = parsed.searchParams.get('v');
    if (vParam && /^[a-zA-Z0-9_-]{6,15}$/.test(vParam)) {
      return {
        safeUrl,
        provider: 'youtube',
        embedUrl: `https://www.youtube.com/embed/${vParam}`,
      };
    }
    const shortsMatch = path.match(/^\/(shorts|embed|live)\/([a-zA-Z0-9_-]{6,15})/);
    if (shortsMatch?.[2]) {
      return {
        safeUrl,
        provider: 'youtube',
        embedUrl: `https://www.youtube.com/embed/${shortsMatch[2]}`,
      };
    }
  }

  if (host === 'drive.google.com') {
    const fileMatch = path.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const idParam = parsed.searchParams.get('id');
    const fileId = fileMatch?.[1] || idParam;
    if (fileId && /^[a-zA-Z0-9_-]{10,}$/.test(fileId)) {
      return {
        safeUrl,
        provider: 'gdrive',
        embedUrl: `https://drive.google.com/file/d/${fileId}/preview`,
      };
    }
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const vimeoMatch = path.match(/\/(?:video\/)?(\d{5,15})/);
    if (vimeoMatch?.[1]) {
      return {
        safeUrl,
        provider: 'vimeo',
        embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
      };
    }
  }

  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(path)) {
    return {
      safeUrl,
      provider: 'direct-video',
      embedUrl: safeUrl,
    };
  }

  return {
    safeUrl,
    provider: 'link',
    embedUrl: null,
  };
}

function mapServerRow(row: ServerMediaLinkRow): SavedMediaLink {
  const safe = normalizeSafeUrl(row.url) || '';
  const safeEmbed = row.embed_url ? normalizeSafeUrl(row.embed_url) : null;
  return {
    id: row.id,
    section: row.section,
    subject: row.subject_name || undefined,
    grade: row.grade_level || undefined,
    title: row.title,
    notes: row.notes || undefined,
    url: safe,
    provider: row.provider,
    embedUrl: safeEmbed,
    createdBy: row.created_by,
    addedBy: row.created_by_name || undefined,
    createdAt: row.created_at,
    source: 'supabase',
  };
}

export function notifyMediaLinksChanged(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
  }
}

export function subscribeMediaLinks(onChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => onChange();
  window.addEventListener(CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
  };
}

export async function fetchCloudMediaLinks(filter?: {
  sections?: MediaLinkSection[];
  subject?: string;
}): Promise<{ items: SavedMediaLink[]; errorMessage?: string; migrationRequired?: boolean }> {
  const params = new URLSearchParams();
  if (filter?.sections && filter.sections.length > 0) {
    params.set('sections', filter.sections.join(','));
  }
  if (filter?.subject) {
    params.set('subject', filter.subject);
  }
  const qs = params.toString();
  try {
    const res = await apiFetch<{ data: ServerMediaLinkRow[] }>(
      `/api/media-links${qs ? `?${qs}` : ''}`,
    );
    return {
      items: (res.data || []).map(mapServerRow).filter((x) => Boolean(x.url)),
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Gagal memuat link dari Supabase.';
    const migrationRequired = msg.includes('004_media_links') || msg.toLowerCase().includes('media_links');
    return {
      items: [],
      errorMessage: msg,
      migrationRequired,
    };
  }
}

export async function createCloudMediaLink(input: {
  section: MediaLinkSection;
  subject?: string;
  grade?: string;
  title: string;
  notes?: string;
  url: string;
}): Promise<{ item: SavedMediaLink; message: string }> {
  const detected = detectMediaProvider(input.url);
  if (!detected.safeUrl) {
    throw new Error('Format link tidak valid. Gunakan alamat URL yang diawali https:// atau http://');
  }
  const cleanTitle =
    input.title.trim() ||
    `${MEDIA_PROVIDER_LABELS[detected.provider]} — ${MEDIA_SECTION_LABELS[input.section]}`;

  const res = await apiFetch<{ data: ServerMediaLinkRow; message: string }>('/api/media-links', {
    method: 'POST',
    body: JSON.stringify({
      section: input.section,
      subject_name: input.subject?.trim() || null,
      grade_level: input.grade?.trim() || null,
      title: cleanTitle,
      notes: input.notes?.trim() || null,
      url: detected.safeUrl,
    }),
  });
  notifyMediaLinksChanged();
  return {
    item: mapServerRow(res.data),
    message: res.message,
  };
}

export async function deleteCloudMediaLink(id: string): Promise<string> {
  const res = await apiFetch<{ message: string }>(`/api/media-links/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  notifyMediaLinksChanged();
  return res.message;
}

// Local legacy cleanup/read helper (used only as optional read-only fallback info)
export function listLocalOnlyMediaLinks(): SavedMediaLink[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? (parsed as SavedMediaLink[]).map((x) => ({ ...x, source: 'local' as const }))
      : [];
  } catch {
    return [];
  }
}

export function deleteLocalOnlyMediaLink(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    const next = listLocalOnlyMediaLinks().filter((x) => x.id !== id);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    notifyMediaLinksChanged();
  } catch {
    // ignore
  }
}
