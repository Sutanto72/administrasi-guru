import { useCallback, useEffect, useState, type ChangeEvent } from 'react';
import { FolderOpen, RefreshCw } from 'lucide-react';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { ensureDirectoryPermission, listDeviceFiles, type DeviceFileItem } from '../../lib/deviceStorage';
import type { ViewerFile } from '../ui/FileViewerModal';
import { NoticeBanner } from '../ui/NoticeBanner';

const BUTTON =
  'inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap';

export function DeviceFilesPanel({ onOpen }: { onOpen: (file: ViewerFile) => void }) {
  const { directoryHandle, isFolderPickerSupported, connectFolder } = useDeviceStorage();
  const [files, setFiles] = useState<DeviceFileItem[] | null>(null);
  const [needsPermission, setNeedsPermission] = useState(false);
  const [error, setError] = useState('');

  const refresh = useCallback(
    async (askPermission: boolean) => {
      if (!directoryHandle) {
        setFiles(null);
        return;
      }
      setError('');
      try {
        // Izin hanya boleh diminta dari ketukan pengguna; saat dibuka cukup diperiksa.
        const handle = directoryHandle as FileSystemDirectoryHandle & {
          queryPermission?: (d: { mode: 'readwrite' }) => Promise<PermissionState>;
        };
        const granted = askPermission
          ? await ensureDirectoryPermission(handle)
          : (await handle.queryPermission?.({ mode: 'readwrite' })) !== 'prompt';
        setNeedsPermission(!granted);
        if (granted) setFiles(await listDeviceFiles(directoryHandle));
      } catch {
        setError('Folder tidak dapat dibaca. Mungkin sudah dipindah atau dihapus; pilih folder kembali.');
      }
    },
    [directoryHandle],
  );

  useEffect(() => {
    void refresh(false);
  }, [refresh]);

  function handlePick(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) onOpen({ name: file.name, load: async () => file });
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className={BUTTON}>
          <FolderOpen className="h-3.5 w-3.5" />
          <span>Buka File dari HP</span>
          <input type="file" className="sr-only" onChange={handlePick} />
        </label>
        {isFolderPickerSupported && !directoryHandle && (
          <button type="button" className={BUTTON} onClick={() => void connectFolder()}>
            Pilih Folder Penyimpanan
          </button>
        )}
        {directoryHandle && (
          <button type="button" className={BUTTON} onClick={() => void refresh(true)}>
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{needsPermission ? `Izinkan Akses Folder ${directoryHandle.name}` : 'Muat Ulang'}</span>
          </button>
        )}
      </div>

      {error && <NoticeBanner variant="warning" message={error} />}

      {!directoryHandle ? (
        <p className="text-xs text-slate-600">
          File yang tersimpan di folder Download HP dapat dibuka lewat tombol Buka File dari HP.
        </p>
      ) : needsPermission || !files ? null : files.length === 0 ? (
        <p className="text-xs text-slate-600">Folder {directoryHandle.name} belum berisi file.</p>
      ) : (
        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {files.map((item) => (
            <li key={item.path} className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs">
              <span className="min-w-0 truncate font-medium text-navy-900">{item.path}</span>
              <button
                type="button"
                className={BUTTON}
                onClick={() => onOpen({ name: item.handle.name, load: () => item.handle.getFile() })}
              >
                Buka
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
