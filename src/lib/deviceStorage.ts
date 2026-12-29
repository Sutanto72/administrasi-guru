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

const FOLDER_DB = 'sman2bb_device_folder';
const FOLDER_STORE = 'handles';
const FOLDER_KEY = 'root';

async function withFolderStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const req = window.indexedDB.open(FOLDER_DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(FOLDER_STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(FOLDER_STORE, mode);
      const req = run(tx.objectStore(FOLDER_STORE));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

/** Mengingat folder pilihan pengguna (atau melupakannya bila null). */
export async function rememberDeviceDirectory(handle: FileSystemDirectoryHandle | null): Promise<void> {
  try {
    await withFolderStore<unknown>('readwrite', (store): IDBRequest<any> =>
      handle ? store.put(handle, FOLDER_KEY) : store.delete(FOLDER_KEY),
    );
  } catch {
    // browser tanpa IndexedDB: folder hanya diingat selama halaman terbuka
  }
}

export async function loadRememberedDeviceDirectory(): Promise<FileSystemDirectoryHandle | null> {
  try {
    const handle = await withFolderStore('readonly', (store) => store.get(FOLDER_KEY));
    return (handle as FileSystemDirectoryHandle | undefined) ?? null;
  } catch {
    return null;
  }
}

export type DeviceFileItem = { path: string; handle: FileSystemFileHandle };

/** Daftar file di folder terpilih beserta satu tingkat subfolder buatan aplikasi. */
export async function listDeviceFiles(root: FileSystemDirectoryHandle): Promise<DeviceFileItem[]> {
  type Entries = { values: () => AsyncIterable<FileSystemFileHandle | FileSystemDirectoryHandle> };
  const items: DeviceFileItem[] = [];
  for await (const entry of (root as unknown as Entries).values()) {
    if (entry.kind === 'file') {
      items.push({ path: entry.name, handle: entry });
    } else {
      for await (const child of (entry as unknown as Entries).values()) {
        if (child.kind === 'file') items.push({ path: `${entry.name}/${child.name}`, handle: child });
      }
    }
  }
  return items.sort((a, b) => a.path.localeCompare(b.path));
}
