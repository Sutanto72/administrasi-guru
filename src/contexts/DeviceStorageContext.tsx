import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  clearPersistedDirectoryHandle,
  ensureDirectoryPermission,
  isDirectoryPickerSupported,
  loadPersistedDirectoryHandle,
  pickDeviceDirectory,
  purgeLegacyAppFileCaches,
  queryDirectoryPermission,
  requestPersistentBrowserStorage,
  saveBlobViaDeviceDownload,
  savePersistedDirectoryHandle,
  writeBlobToDeviceFolder,
  type DeviceStorageMode,
} from '../lib/deviceStorage';
import { clearAllLocalArchive } from '../lib/localArchive';

interface DeviceStorageContextValue {
  mode: DeviceStorageMode;
  folderName: string | null;
  pendingFolderPermission: boolean;
  isFolderPickerSupported: boolean;
  isConnecting: boolean;
  error: string | null;
  isReady: boolean;
  connectFolder: () => Promise<boolean>;
  activateSavedFolder: () => Promise<boolean>;
  useDownloadMode: () => void;
  disconnectDevice: () => void;
  clearError: () => void;
  saveToDevice: (
    blob: Blob,
    fileName: string,
    subfolderName?: string,
  ) => Promise<{ savedTo: 'folder' | 'download'; locationLabel: string }>;
}

const MODE_PREF_KEY = 'sman2bb_device_storage_pref_v1';

const DeviceStorageContext = createContext<DeviceStorageContextValue | null>(null);

export function DeviceStorageProvider({ children }: { children: ReactNode }) {
  const [directoryHandle, setDirectoryHandle] = useState<FileSystemDirectoryHandle | null>(null);
  const [pendingFolderPermission, setPendingFolderPermission] = useState(false);
  // Aktif otomatis langsung ke mode penyimpanan perangkat (Folder Download HP/komputer)
  // atau otomatis memulihkan folder khusus yang pernah dipilih pengguna.
  const [mode, setMode] = useState<DeviceStorageMode>('download');
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Bersihkan sisa cache file lama di latar belakang, aktifkan penyimpanan persisten,
  // dan pulihkan otomatis izin folder perangkat yang pernah dipilih pengguna.
  useEffect(() => {
    let active = true;
    void purgeLegacyAppFileCaches();
    void clearAllLocalArchive();
    void requestPersistentBrowserStorage();

    void (async () => {
      try {
        const pref = window.localStorage.getItem(MODE_PREF_KEY);
        if (pref === 'download') return;
      } catch {
        // lanjutkan cek handle
      }
      if (!isDirectoryPickerSupported()) return;
      const savedHandle = await loadPersistedDirectoryHandle();
      if (!active || !savedHandle) return;
      const perm = await queryDirectoryPermission(savedHandle);
      if (!active) return;
      setDirectoryHandle(savedHandle);
      if (perm === 'granted') {
        setMode('folder');
        setPendingFolderPermission(false);
      } else if (perm === 'prompt') {
        setMode('folder');
        setPendingFolderPermission(true);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const connectFolder = useCallback(async (): Promise<boolean> => {
    setIsConnecting(true);
    setError(null);
    try {
      const handle = await pickDeviceDirectory();
      setDirectoryHandle(handle);
      setMode('folder');
      setPendingFolderPermission(false);
      await savePersistedDirectoryHandle(handle);
      try {
        window.localStorage.setItem(MODE_PREF_KEY, 'folder');
      } catch {
        // ignore
      }
      return true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memilih folder penyimpanan perangkat.';
      if (!msg.toLowerCase().includes('abort') && !msg.toLowerCase().includes('cancel')) {
        setError(msg);
      }
      return false;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const activateSavedFolder = useCallback(async (): Promise<boolean> => {
    if (!directoryHandle) return false;
    setIsConnecting(true);
    setError(null);
    try {
      const granted = await ensureDirectoryPermission(directoryHandle);
      if (granted) {
        setMode('folder');
        setPendingFolderPermission(false);
        return true;
      }
      setError('Izin akses folder tidak disetujui. Penyimpanan sementara dialihkan ke Folder Download HP.');
      return false;
    } finally {
      setIsConnecting(false);
    }
  }, [directoryHandle]);

  const useDownloadMode = useCallback(() => {
    setDirectoryHandle(null);
    setPendingFolderPermission(false);
    setMode('download');
    setError(null);
    void clearPersistedDirectoryHandle();
    try {
      window.localStorage.setItem(MODE_PREF_KEY, 'download');
    } catch {
      // ignore
    }
  }, []);

  const disconnectDevice = useCallback(() => {
    setDirectoryHandle(null);
    setPendingFolderPermission(false);
    setMode('download');
    setError(null);
    void clearPersistedDirectoryHandle();
    try {
      window.localStorage.setItem(MODE_PREF_KEY, 'download');
    } catch {
      // ignore
    }
  }, []);

  const saveToDevice = useCallback(
    async (blob: Blob, fileName: string, subfolderName?: string) => {
      if (mode === 'folder' && directoryHandle) {
        const result = await writeBlobToDeviceFolder(directoryHandle, blob, fileName, subfolderName);
        if (result.savedTo === 'folder') {
          setPendingFolderPermission(false);
        }
        return result;
      }
      return saveBlobViaDeviceDownload(blob, fileName);
    },
    [mode, directoryHandle],
  );

  const clearError = useCallback(() => setError(null), []);

  const isFolderPickerSupported = isDirectoryPickerSupported();
  const folderName = mode === 'folder' && directoryHandle ? directoryHandle.name : null;
  const isReady = mode === 'download' || (mode === 'folder' && Boolean(directoryHandle));

  return (
    <DeviceStorageContext.Provider
      value={{
        mode,
        folderName,
        pendingFolderPermission,
        isFolderPickerSupported,
        isConnecting,
        error,
        isReady,
        connectFolder,
        activateSavedFolder,
        useDownloadMode,
        disconnectDevice,
        clearError,
        saveToDevice,
      }}
    >
      {children}
    </DeviceStorageContext.Provider>
  );
}

export function useDeviceStorage(): DeviceStorageContextValue {
  const ctx = useContext(DeviceStorageContext);
  if (!ctx) {
    throw new Error('useDeviceStorage harus digunakan di dalam DeviceStorageProvider.');
  }
  return ctx;
}
