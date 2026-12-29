import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  isDirectoryPickerSupported,
  loadRememberedDeviceDirectory,
  pickDeviceDirectory,
  rememberDeviceDirectory,
  purgeLegacyAppFileCaches,
  saveBlobViaDeviceDownload,
  writeBlobToDeviceFolder,
  type DeviceStorageMode,
} from '../lib/deviceStorage';
import { clearAllLocalArchive } from '../lib/localArchive';

interface DeviceStorageContextValue {
  mode: DeviceStorageMode;
  folderName: string | null;
  directoryHandle: FileSystemDirectoryHandle | null;
  isFolderPickerSupported: boolean;
  isConnecting: boolean;
  error: string | null;
  isReady: boolean;
  connectFolder: () => Promise<boolean>;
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
  // Aktif otomatis langsung ke mode penyimpanan perangkat (Folder Download HP/komputer)
  // tanpa popup/pemberitahuan awal. Pengguna tetap bisa memilih folder khusus kapan saja.
  const [mode, setMode] = useState<DeviceStorageMode>('download');
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Bersihkan sisa cache file lama di localStorage/IndexedDB aplikasi secara diam-diam di latar belakang
  useEffect(() => {
    void purgeLegacyAppFileCaches();
    void clearAllLocalArchive();
  }, []);

  // Hubungkan kembali folder yang dipilih pada kunjungan sebelumnya.
  useEffect(() => {
    void loadRememberedDeviceDirectory().then((handle) => {
      if (!handle) return;
      setDirectoryHandle(handle);
      setMode('folder');
    });
  }, []);

  const connectFolder = useCallback(async (): Promise<boolean> => {
    setIsConnecting(true);
    setError(null);
    try {
      const handle = await pickDeviceDirectory();
      setDirectoryHandle(handle);
      setMode('folder');
      await rememberDeviceDirectory(handle);
      try {
        window.localStorage.removeItem(MODE_PREF_KEY);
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

  const useDownloadMode = useCallback(() => {
    setDirectoryHandle(null);
    setMode('download');
    setError(null);
    void rememberDeviceDirectory(null);
    try {
      window.localStorage.setItem(MODE_PREF_KEY, 'download');
    } catch {
      // ignore
    }
  }, []);

  const disconnectDevice = useCallback(() => {
    setDirectoryHandle(null);
    setMode('download');
    setError(null);
    void rememberDeviceDirectory(null);
    try {
      window.localStorage.setItem(MODE_PREF_KEY, 'download');
    } catch {
      // ignore
    }
  }, []);

  const saveToDevice = useCallback(
    async (blob: Blob, fileName: string, subfolderName?: string) => {
      if (mode === 'folder' && directoryHandle) {
        return writeBlobToDeviceFolder(directoryHandle, blob, fileName, subfolderName);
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
        directoryHandle,
        isFolderPickerSupported,
        isConnecting,
        error,
        isReady,
        connectFolder,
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
