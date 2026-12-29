import { saveAs } from 'file-saver';

export type DeviceStorageMode = 'unset' | 'folder' | 'download';

type DirectoryPickerWindow = Window & {
  showDirectoryPicker?: (options?: {
    id?: string;
    mode?: 'read' | 'readwrite';
  }) => Promise<FileSystemDirectoryHandle>;
};

const HANDLE_DB_NAME = 'sman2bb_device_handle_v1';
const HANDLE_STORE_NAME = 'handles';
const HANDLE_KEY = 'primary_folder';

function openHandleDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB tidak tersedia.'));
      return;
    }
    const req = indexedDB.open(HANDLE_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(HANDLE_STORE_NAME)) {
        db.createObjectStore(HANDLE_STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Gagal membuka penyimpanan izin folder.'));
  });
}

export async function savePersistedDirectoryHandle(
  handle: FileSystemDirectoryHandle,
): Promise<void> {
  try {
    const db = await openHandleDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(HANDLE_STORE_NAME, 'readwrite');
      tx.objectStore(HANDLE_STORE_NAME).put(handle, HANDLE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Abaikan jika browser membatasi penyimpanan handle
  }
}

export async function loadPersistedDirectoryHandle(): Promise<FileSystemDirectoryHandle | null> {
  try {
    const db = await openHandleDb();
    const handle = await new Promise<FileSystemDirectoryHandle | null>((resolve, reject) => {
      const tx = db.transaction(HANDLE_STORE_NAME, 'readonly');
      const req = tx.objectStore(HANDLE_STORE_NAME).get(HANDLE_KEY);
      req.onsuccess = () => resolve((req.result as FileSystemDirectoryHandle | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return handle;
  } catch {
    return null;
  }
}

export async function clearPersistedDirectoryHandle(): Promise<void> {
  try {
    const db = await openHandleDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(HANDLE_STORE_NAME, 'readwrite');
      tx.objectStore(HANDLE_STORE_NAME).delete(HANDLE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Abaikan error
  }
}

export async function requestPersistentBrowserStorage(): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.persist === 'function') {
      const already =
        typeof navigator.storage.persisted === 'function' ? await navigator.storage.persisted() : false;
      if (already) return true;
      return await navigator.storage.persist();
    }
    return false;
  } catch {
    return false;
  }
}

export function isDirectoryPickerSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return typeof (window as DirectoryPickerWindow).showDirectoryPicker === 'function';
}

export async function pickDeviceDirectory(): Promise<FileSystemDirectoryHandle> {
  const win = window as DirectoryPickerWindow;
  if (typeof win.showDirectoryPicker !== 'function') {
    throw new Error(
      'Browser ponsel/perangkat ini belum mendukung koneksi folder langsung. Gunakan mode Unduhan Langsung ke penyimpanan HP.',
    );
  }
  return win.showDirectoryPicker({ id: 'sman2bb-penyimpanan', mode: 'readwrite' });
}

export async function queryDirectoryPermission(
  handle: FileSystemDirectoryHandle,
): Promise<PermissionState> {
  try {
    const permHandle = handle as FileSystemDirectoryHandle & {
      queryPermission?: (desc: { mode: 'readwrite' }) => Promise<PermissionState>;
    };
    if (typeof permHandle.queryPermission === 'function') {
      return await permHandle.queryPermission({ mode: 'readwrite' });
    }
    return 'granted';
  } catch {
    return 'prompt';
  }
}

export async function ensureDirectoryPermission(
  handle: FileSystemDirectoryHandle,
): Promise<boolean> {
  try {
    const permHandle = handle as FileSystemDirectoryHandle & {
      queryPermission?: (desc: { mode: 'readwrite' }) => Promise<PermissionState>;
      requestPermission?: (desc: { mode: 'readwrite' }) => Promise<PermissionState>;
    };
    if (typeof permHandle.queryPermission === 'function') {
      const current = await permHandle.queryPermission({ mode: 'readwrite' });
      if (current === 'granted') return true;
    }
    if (typeof permHandle.requestPermission === 'function') {
      const requested = await permHandle.requestPermission({ mode: 'readwrite' });
      return requested === 'granted';
    }
    return true;
  } catch {
    return false;
  }
}

function sanitizeFileSegment(name: string): string {
  return name.replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim() || 'dokumen';
}

export async function writeBlobToDeviceFolder(
  rootHandle: FileSystemDirectoryHandle,
  blob: Blob,
  fileName: string,
  subfolderName?: string,
): Promise<{ savedTo: 'folder' | 'download'; locationLabel: string }> {
  const cleanFileName = sanitizeFileSegment(fileName);
  const granted = await ensureDirectoryPermission(rootHandle);
  if (!granted) {
    saveAs(blob, cleanFileName);
    return { savedTo: 'download', locationLabel: `Unduhan HP (${cleanFileName})` };
  }

  try {
    let targetDir = rootHandle;
    if (subfolderName) {
      targetDir = await rootHandle.getDirectoryHandle(sanitizeFileSegment(subfolderName), {
        create: true,
      });
    }
    const fileHandle = await targetDir.getFileHandle(cleanFileName, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(blob);
    await writable.close();
    const label = subfolderName
      ? `${rootHandle.name}/${subfolderName}/${cleanFileName}`
      : `${rootHandle.name}/${cleanFileName}`;
    return { savedTo: 'folder', locationLabel: label };
  } catch {
    saveAs(blob, cleanFileName);
    return { savedTo: 'download', locationLabel: `Unduhan HP (${cleanFileName})` };
  }
}

export function saveBlobViaDeviceDownload(
  blob: Blob,
  fileName: string,
): { savedTo: 'download'; locationLabel: string } {
  const cleanFileName = sanitizeFileSegment(fileName);
  saveAs(blob, cleanFileName);
  return { savedTo: 'download', locationLabel: `Unduhan Perangkat (${cleanFileName})` };
}

/**
 * Menghapus sisa cache berkas lama di browser/aplikasi agar mematuhi kebijakan
 * tanpa penyimpanan dokumen pribadi di dalam aplikasi.
 */
export async function purgeLegacyAppFileCaches(): Promise<number> {
  let removedKeys = 0;
  const legacyKeys = [
    'sman2bb_notulen_rapat_cache_v1',
    'sman2bb_surat_perjanjian_cache_v1',
  ];
  try {
    for (const key of legacyKeys) {
      if (window.localStorage.getItem(key) !== null) {
        window.localStorage.removeItem(key);
        removedKeys += 1;
      }
    }
  } catch {
    // ignore storage access errors
  }
  return removedKeys;
}
