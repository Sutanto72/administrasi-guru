export type LocalVideoRecord = {
  id: string;
  title: string;
  subtitle: string;
  prompt: string;
  aspectRatio: '16:9' | '9:16';
  theme: string;
  ext: 'mp4' | 'webm';
  mimeType: string;
  sizeBytes: number;
  durationSec: number;
  blob: Blob;
  srtContent: string;
  createdAt: string;
};

export type LocalDraftRecord = {
  id: string;
  title: string;
  taskType: string;
  prompt: string;
  content: string;
  createdAt: string;
};

export type ArchiveSummary = {
  videoCount: number;
  draftCount: number;
  totalBytes: number;
};

const DB_NAME = 'sman2bb_local_archive';
const DB_VERSION = 1;
const VIDEOS_STORE = 'videos';
const DRAFTS_STORE = 'drafts';

function isIndexedDbAvailable(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openArchiveDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!isIndexedDbAvailable()) {
      reject(new Error('Penyimpanan lokal (IndexedDB) tidak didukung di browser ini.'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(VIDEOS_STORE)) {
        const videoStore = db.createObjectStore(VIDEOS_STORE, { keyPath: 'id' });
        videoStore.createIndex('createdAt', 'createdAt', { unique: false });
      }
      if (!db.objectStoreNames.contains(DRAFTS_STORE)) {
        const draftStore = db.createObjectStore(DRAFTS_STORE, { keyPath: 'id' });
        draftStore.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('Gagal membuka penyimpanan lokal di perangkat.'));
  });
}

function createLocalId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export async function saveLocalVideo(
  input: Omit<LocalVideoRecord, 'id' | 'createdAt' | 'sizeBytes'> & {
    id?: string;
    createdAt?: string;
    sizeBytes?: number;
  },
): Promise<LocalVideoRecord | null> {
  if (!isIndexedDbAvailable()) return null;

  const record: LocalVideoRecord = {
    id: input.id ?? createLocalId('vid'),
    title: input.title.trim() || 'Video AI SMAN 2 Buay Bahuga',
    subtitle: input.subtitle.trim(),
    prompt: input.prompt.trim(),
    aspectRatio: input.aspectRatio,
    theme: input.theme,
    ext: input.ext,
    mimeType: input.mimeType,
    sizeBytes: input.sizeBytes ?? input.blob.size,
    durationSec: input.durationSec,
    blob: input.blob,
    srtContent: input.srtContent,
    createdAt: input.createdAt ?? new Date().toISOString(),
  };

  try {
    const db = await openArchiveDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(VIDEOS_STORE, 'readwrite');
      tx.objectStore(VIDEOS_STORE).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Gagal menyimpan video ke Arsip HP.'));
    });
    db.close();
    return record;
  } catch (err) {
    console.warn('saveLocalVideo gagal:', err);
    return null;
  }
}

export async function listLocalVideos(): Promise<LocalVideoRecord[]> {
  if (!isIndexedDbAvailable()) return [];
  try {
    const db = await openArchiveDb();
    const items = await new Promise<LocalVideoRecord[]>((resolve, reject) => {
      const tx = db.transaction(VIDEOS_STORE, 'readonly');
      const req = tx.objectStore(VIDEOS_STORE).getAll();
      req.onsuccess = () => resolve((req.result as LocalVideoRecord[]) ?? []);
      req.onerror = () => reject(req.error ?? new Error('Gagal membaca arsip video lokal.'));
    });
    db.close();
    return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch (err) {
    console.warn('listLocalVideos gagal:', err);
    return [];
  }
}

export async function deleteLocalVideo(id: string): Promise<boolean> {
  if (!isIndexedDbAvailable()) return false;
  try {
    const db = await openArchiveDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(VIDEOS_STORE, 'readwrite');
      tx.objectStore(VIDEOS_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Gagal menghapus video dari Arsip HP.'));
    });
    db.close();
    return true;
  } catch (err) {
    console.warn('deleteLocalVideo gagal:', err);
    return false;
  }
}

export async function saveLocalDraft(
  input: Omit<LocalDraftRecord, 'id' | 'createdAt'> & {
    id?: string;
    createdAt?: string;
  },
): Promise<LocalDraftRecord | null> {
  if (!isIndexedDbAvailable()) return null;

  const record: LocalDraftRecord = {
    id: input.id ?? createLocalId('drf'),
    title: input.title.trim() || 'Draf AI SMAN 2 Buay Bahuga',
    taskType: input.taskType.trim() || 'umum',
    prompt: input.prompt.trim(),
    content: input.content,
    createdAt: input.createdAt ?? new Date().toISOString(),
  };

  try {
    const db = await openArchiveDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(DRAFTS_STORE, 'readwrite');
      tx.objectStore(DRAFTS_STORE).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Gagal menyimpan draf ke Arsip HP.'));
    });
    db.close();
    return record;
  } catch (err) {
    console.warn('saveLocalDraft gagal:', err);
    return null;
  }
}

export async function listLocalDrafts(): Promise<LocalDraftRecord[]> {
  if (!isIndexedDbAvailable()) return [];
  try {
    const db = await openArchiveDb();
    const items = await new Promise<LocalDraftRecord[]>((resolve, reject) => {
      const tx = db.transaction(DRAFTS_STORE, 'readonly');
      const req = tx.objectStore(DRAFTS_STORE).getAll();
      req.onsuccess = () => resolve((req.result as LocalDraftRecord[]) ?? []);
      req.onerror = () => reject(req.error ?? new Error('Gagal membaca arsip draf lokal.'));
    });
    db.close();
    return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch (err) {
    console.warn('listLocalDrafts gagal:', err);
    return [];
  }
}

export async function deleteLocalDraft(id: string): Promise<boolean> {
  if (!isIndexedDbAvailable()) return false;
  try {
    const db = await openArchiveDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(DRAFTS_STORE, 'readwrite');
      tx.objectStore(DRAFTS_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Gagal menghapus draf dari Arsip HP.'));
    });
    db.close();
    return true;
  } catch (err) {
    console.warn('deleteLocalDraft gagal:', err);
    return false;
  }
}

export async function clearAllLocalArchive(): Promise<boolean> {
  if (!isIndexedDbAvailable()) return false;
  try {
    const db = await openArchiveDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([VIDEOS_STORE, DRAFTS_STORE], 'readwrite');
      tx.objectStore(VIDEOS_STORE).clear();
      tx.objectStore(DRAFTS_STORE).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Gagal mengosongkan Arsip HP.'));
    });
    db.close();
    return true;
  } catch (err) {
    console.warn('clearAllLocalArchive gagal:', err);
    return false;
  }
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(mb >= 100 ? 0 : 1)} MB`;
}

export function estimateDraftBytes(draft: LocalDraftRecord): number {
  const raw = `${draft.title}\n${draft.prompt}\n${draft.content}`;
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(raw).length;
  }
  return raw.length;
}
