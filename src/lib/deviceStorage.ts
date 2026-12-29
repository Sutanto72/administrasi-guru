import { saveAs } from 'file-saver';

export type DeviceStorageMode = 'unset' | 'folder' | 'download';

type DirectoryPickerWindow = Window & {
  showDirectoryPicker?: (options?: {
    id?: string;
    mode?: 'read' | 'readwrite';
  }) => Promise<FileSystemDirectoryHandle>;
};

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

// Pegangan folder disimpan di IndexedDB agar folder HP terhubung lagi otomatis.
function folderStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const open = window.indexedDB.open('sman2bb_device_folder', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('handles');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction('handles', mode);
      const request = run(tx.objectStore('handles'));
      tx.oncomplete = () => {
        db.close();
        resolve(request.result);
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}

export async function rememberDeviceDirectory(
  handle: FileSystemDirectoryHandle | null,
): Promise<void> {
  try {
    await folderStore<unknown>(
      'readwrite',
      (store) => (handle ? store.put(handle, 'root') : store.delete('root')) as IDBRequest<unknown>,
    );
  } catch {
    // Tanpa IndexedDB, folder cukup dipilih ulang pada kunjungan berikutnya.
  }
}

export async function recallDeviceDirectory(): Promise<FileSystemDirectoryHandle | null> {
  try {
    return (await folderStore('readonly', (store) => store.get('root'))) ?? null;
  } catch {
    return null;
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
