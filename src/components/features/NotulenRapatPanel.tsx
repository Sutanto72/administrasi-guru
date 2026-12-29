import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  Cloud,
  Download,
  ExternalLink,
  FileText,
  ImagePlus,
  Loader2,
  Megaphone,
  Plus,
  RefreshCw,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { apiFetch } from '../../lib/api';
import { publishGuruAnnouncement } from '../../lib/guruAnnouncements';
import {
  downloadDriveFileText,
  isDriveUnauthorizedError,
  listUserDriveFilesByCategory,
  uploadBlobToUserDrive,
  type DriveFileItem,
} from '../../lib/googleDrive';
import {
  buildNotulenPdfBlob,
  buildNotulenWordBlob,
  exportNotulenPdf,
  exportNotulenWord,
  type NotulenRapatData,
} from '../../lib/notulenExports';
import { TATIB_2026_META } from '../../lib/tatib2026';
import type { AuthUser } from '../../types/app';
import { GoogleDriveButton } from '../ui/GoogleDriveButton';
import { NoticeBanner } from '../ui/NoticeBanner';

interface NotulenRapatPanelProps {
  user: AuthUser | null;
}

interface PhotoSlot {
  id: string;
  name: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  dataUrl: string;
  dataBase64: string;
}

const MEETING_TYPES = [
  'Rapat Dewan Guru',
  'Rapat Pembinaan Siswa (Proses 5)',
  'Rapat Pimpinan / Kepala Sekolah',
  'Rapat Koordinasi Wali Kelas & BK',
  'Rapat Waka & Kurikulum',
  'Rapat Orang Tua / Komite Sekolah',
];

function createEmptyNotulen(user: AuthUser | null): NotulenRapatData {
  return {
    id: `notulen_${Date.now()}`,
    title: '',
    meetingType: MEETING_TYPES[0],
    meetingDate: new Date().toISOString().slice(0, 10),
    meetingTime: '09:00 WIB - Selesai',
    location: 'Ruang Guru SMAN 2 Buay Bahuga',
    chairperson: TATIB_2026_META.principalName,
    secretary: user?.fullName || '',
    participants: '',
    pembahasan: '',
    keputusan: '',
    tindakLanjut: '',
    rawTranscript: '',
    photoLinks: [],
    photoDataUrls: [],
    updatedAt: new Date().toISOString(),
  };
}

async function compressImageFile(file: File): Promise<PhotoSlot> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const src = String(reader.result || '');
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak didukung oleh browser.'));
      img.onload = () => {
        const maxWidth = 1600;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Tidak dapat memproses gambar.'));
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
        const dataBase64 = dataUrl.split(',')[1] || '';
        resolve({
          id: `ph_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          name: file.name || `halaman_notulen_${Date.now()}.jpg`,
          mimeType: 'image/jpeg',
          dataUrl,
          dataBase64,
        });
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header?.match(/data:([^;]+)/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
  const binary = atob(base64 || '');
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export function NotulenRapatPanel({ user }: NotulenRapatPanelProps) {
  const { isConnected: isDriveConnected, userEmail: driveEmail, connect: connectDrive, markUnauthorized } = useGoogleDrive();
  const { saveToDevice, folderName: deviceFolderName, mode: deviceMode } = useDeviceStorage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const [draft, setDraft] = useState<NotulenRapatData>(() => createEmptyNotulen(user));
  const [photos, setPhotos] = useState<PhotoSlot[]>([]);
  const [includePhotosInPdf, setIncludePhotosInPdf] = useState(true);
  const [autoPublishSummary, setAutoPublishSummary] = useState(true);
  const [publishingSummary, setPublishingSummary] = useState(false);
  const [savedList, setSavedList] = useState<NotulenRapatData[]>([]);
  const [driveArchives, setDriveArchives] = useState<DriveFileItem[]>([]);

  const [transcribing, setTranscribing] = useState(false);
  const [savingDrive, setSavingDrive] = useState(false);
  const [savingDevice, setSavingDevice] = useState(false);
  const [loadingDrive, setLoadingDrive] = useState(false);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  const syncFromDrive = useCallback(async () => {
    if (!isDriveConnected) return;
    setLoadingDrive(true);
    try {
      const files = await listUserDriveFilesByCategory('notulen');
      setDriveArchives(files);
      const jsonFiles = files.filter((f) => f.name.endsWith('.notulen.json')).slice(0, 20);
      const loadedRecords: NotulenRapatData[] = [];
      for (const jf of jsonFiles) {
        try {
          const text = await downloadDriveFileText(jf.id);
          const parsed = JSON.parse(text) as NotulenRapatData;
          if (parsed && parsed.title !== undefined) {
            loadedRecords.push({
              ...parsed,
              driveMetaFileId: jf.id,
              driveMetaUrl: jf.webViewLink || `https://drive.google.com/file/d/${jf.id}/view`,
            });
          }
        } catch {
          // skip unreadable entry
        }
      }
      if (loadedRecords.length > 0) {
        setSavedList((prev) => {
          const mergedMap = new Map<string, NotulenRapatData>();
          for (const item of prev) mergedMap.set(item.id, item);
          for (const item of loadedRecords) mergedMap.set(item.id, item);
          const merged = Array.from(mergedMap.values()).sort((a, b) =>
            (b.meetingDate || '').localeCompare(a.meetingDate || ''),
          );
          return merged;
        });
      }
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setNotice({
        variant: 'warning',
        message: err instanceof Error ? err.message : 'Gagal memuat arsip notulen dari Google Drive.',
      });
    } finally {
      setLoadingDrive(false);
    }
  }, [isDriveConnected, markUnauthorized]);

  useEffect(() => {
    if (isDriveConnected) {
      void syncFromDrive();
    }
  }, [isDriveConnected, syncFromDrive]);

  async function handleFilesPicked(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setNotice(null);
    const remaining = 5 - photos.length;
    if (remaining <= 0) {
      setNotice({ variant: 'warning', message: 'Maksimal 5 foto halaman buku rapat untuk satu notulen.' });
      return;
    }
    const picked = Array.from(fileList).slice(0, remaining);
    try {
      const processed = await Promise.all(picked.map(compressImageFile));
      setPhotos((prev) => [...prev, ...processed]);
      setNotice({
        variant: 'info',
        message: `${processed.length} foto buku rapat berhasil dimuat. Klik "Ubah Foto Menjadi Teks Notulen" agar terisi otomatis.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memproses foto buku rapat.',
      });
    }
  }

  async function handleTranscribePhotos() {
    if (photos.length === 0) {
      setNotice({ variant: 'warning', message: 'Unggah atau ambil foto buku rapat terlebih dahulu.' });
      return;
    }
    setTranscribing(true);
    setNotice(null);
    try {
      const res = await apiFetch<{
        data: {
          suggestedTitle?: string;
          suggestedDate?: string;
          suggestedTime?: string;
          suggestedLocation?: string;
          participants?: string;
          pembahasan: string;
          keputusan: string;
          tindakLanjut: string;
          rawTranscript: string;
        };
        notice: string;
      }>('/api/ai/transcribe-notulen', {
        method: 'POST',
        body: JSON.stringify({
          images: photos.map((p) => ({ mimeType: p.mimeType, dataBase64: p.dataBase64 })),
          meetingTitle: draft.title || undefined,
          meetingType: draft.meetingType,
        }),
      });
      const d = res.data;
      setDraft((prev) => ({
        ...prev,
        title: prev.title.trim() || d.suggestedTitle?.trim() || prev.title,
        meetingDate: d.suggestedDate && /^\d{4}-\d{2}-\d{2}$/.test(d.suggestedDate) ? d.suggestedDate : prev.meetingDate,
        meetingTime: d.suggestedTime?.trim() ? d.suggestedTime.trim() : prev.meetingTime,
        location: d.suggestedLocation?.trim() ? d.suggestedLocation.trim() : prev.location,
        participants: d.participants?.trim()
          ? prev.participants.trim()
            ? `${prev.participants}\n${d.participants.trim()}`
            : d.participants.trim()
          : prev.participants,
        pembahasan: d.pembahasan?.trim() || prev.pembahasan,
        keputusan: d.keputusan?.trim() || prev.keputusan,
        tindakLanjut: d.tindakLanjut?.trim() || prev.tindakLanjut,
        rawTranscript: d.rawTranscript?.trim() || prev.rawTranscript,
        updatedAt: new Date().toISOString(),
      }));
      setNotice({
        variant: 'success',
        message: `${res.notice} Anda dapat langsung mengedit hasilnya, menyimpan ke Google Drive, atau mengunduh Word/PDF.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal membaca teks dari foto buku rapat.',
      });
    } finally {
      setTranscribing(false);
    }
  }

  function getExportPayload(): NotulenRapatData {
    return {
      ...draft,
      title: draft.title.trim() || `${draft.meetingType} ${draft.meetingDate}`,
      photoDataUrls: photos.map((p) => p.dataUrl),
      updatedAt: new Date().toISOString(),
    };
  }

  function upsertSessionRecord(record: NotulenRapatData) {
    setSavedList((prev) =>
      [record, ...prev.filter((item) => item.id !== record.id)].sort((a, b) =>
        (b.meetingDate || '').localeCompare(a.meetingDate || ''),
      ),
    );
  }

  function hasSummaryContent(payload: NotulenRapatData): boolean {
    return Boolean(
      payload.keputusan.trim() ||
        payload.tindakLanjut.trim() ||
        payload.pembahasan.trim(),
    );
  }

  async function publishMeetingSummary(payload: NotulenRapatData): Promise<boolean> {
    const canPublish = Boolean(
      user && (user.isPrimaryOwner || user.roles.some((r) => r !== 'murid')),
    );
    if (!canPublish || !hasSummaryContent(payload)) return false;

    const lines = [
      `Hasil ${payload.meetingType} pada tanggal ${payload.meetingDate}${payload.chairperson ? ` (Pimpinan: ${payload.chairperson})` : ''}.`,
    ];
    if (payload.keputusan.trim()) {
      lines.push(`Kesimpulan / Keputusan:\n${payload.keputusan.trim()}`);
    } else if (payload.pembahasan.trim()) {
      const snippet = payload.pembahasan.trim().slice(0, 600);
      lines.push(
        `Ringkasan Pembahasan:\n${snippet}${payload.pembahasan.trim().length > 600 ? '...' : ''}`,
      );
    }
    if (payload.tindakLanjut.trim()) {
      lines.push(`Tindak Lanjut:\n${payload.tindakLanjut.trim()}`);
    }

    await publishGuruAnnouncement({
      sourceUnit: 'kepsek_rapat',
      sourceLabel: 'Kepala Sekolah & Rapat',
      title: `Kesimpulan Rapat: ${payload.title}`,
      body: lines.join('\n\n'),
      priority: 'normal',
      isAuto: true,
      linkedRefId: `rapat-notulen-${payload.id}`,
    });
    return true;
  }

  async function handleManualPublishSummary() {
    const payload = getExportPayload();
    if (!hasSummaryContent(payload)) {
      setNotice({
        variant: 'warning',
        message: 'Isi Pembahasan, Keputusan/Kesimpulan, atau Tindak Lanjut rapat terlebih dahulu sebelum diumumkan.',
      });
      return;
    }
    if (!user || (!user.isPrimaryOwner && !user.roles.some((r) => r !== 'murid'))) {
      setNotice({
        variant: 'warning',
        message: 'Silakan masuk sebagai akun Guru/Pejabat untuk mengumumkan kesimpulan rapat ke Ruang Guru.',
      });
      return;
    }
    setPublishingSummary(true);
    setNotice(null);
    try {
      await publishMeetingSummary(payload);
      setNotice({
        variant: 'success',
        message: 'Kesimpulan rapat berhasil diumumkan otomatis ke Pengumuman Ruang Guru.',
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mengumumkan kesimpulan rapat.',
      });
    } finally {
      setPublishingSummary(false);
    }
  }

  async function handleSaveToDevice() {
    const payload = getExportPayload();
    setSavingDevice(true);
    setNotice(null);
    try {
      const pdfPack = buildNotulenPdfBlob(payload, { includePhotos: includePhotosInPdf });
      const wordPack = await buildNotulenWordBlob(payload);
      const r1 = await saveToDevice(pdfPack.blob, pdfPack.fileName, 'Notulen Rapat');
      await saveToDevice(wordPack.blob, wordPack.fileName, 'Notulen Rapat');
      let announced = false;
      if (autoPublishSummary) {
        try {
          announced = await publishMeetingSummary(payload);
        } catch {
          // jangan gagalkan penyimpanan HP bila pengumuman gagal
        }
      }
      setNotice({
        variant: 'success',
        message: `Notulen (PDF & Word) disimpan ke ${r1.locationLabel}.${announced ? ' Kesimpulan rapat otomatis diumumkan ke Pengumuman Ruang Guru.' : ''}`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan notulen ke penyimpanan perangkat.',
      });
    } finally {
      setSavingDevice(false);
    }
  }

  async function handleSaveToGoogleDrive() {
    const payload = getExportPayload();
    if (!isDriveConnected) {
      const ok = await connectDrive();
      if (!ok) return;
    }

    setSavingDrive(true);
    setNotice(null);
    try {
      const slug = (payload.title || 'notulen_rapat')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .slice(0, 36);

      // 1. Unggah seluruh foto asli buku rapat ke folder "Notulen Rapat" di Google Drive pengguna
      const uploadedPhotoLinks: Array<{ name: string; url: string; fileId?: string }> = [
        ...(payload.photoLinks || []),
      ];
      for (let i = 0; i < photos.length; i++) {
        const ph = photos[i];
        const uploadedPh = await uploadBlobToUserDrive({
          blob: dataUrlToBlob(ph.dataUrl),
          fileName: `${slug}_foto_${i + 1}_${payload.meetingDate}.jpg`,
          mimeType: 'image/jpeg',
          category: 'notulen',
          description: `Foto buku rapat asli: ${payload.title} (${payload.meetingDate})`,
        });
        uploadedPhotoLinks.push({
          name: uploadedPh.name,
          url: uploadedPh.webViewLink || `https://drive.google.com/file/d/${uploadedPh.id}/view`,
          fileId: uploadedPh.id,
        });
      }

      // 2. Unggah file PDF dan Word siap cetak/edit otomatis
      const pdfPack = buildNotulenPdfBlob(payload, { includePhotos: includePhotosInPdf });
      const wordPack = await buildNotulenWordBlob(payload);

      await Promise.all([
        uploadBlobToUserDrive({
          blob: pdfPack.blob,
          fileName: pdfPack.fileName,
          mimeType: 'application/pdf',
          category: 'notulen',
          description: `Notulen PDF resmi: ${payload.title}`,
        }),
        uploadBlobToUserDrive({
          blob: wordPack.blob,
          fileName: wordPack.fileName,
          mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          category: 'notulen',
          description: `Notulen Word resmi: ${payload.title}`,
        }),
      ]);

      // 3. Simpan metadata JSON agar bisa dibuka & diedit ulang dari arsip Drive
      const metaToSave: NotulenRapatData = {
        ...payload,
        photoLinks: uploadedPhotoLinks,
        photoDataUrls: undefined,
      };
      const metaUploaded = await uploadBlobToUserDrive({
        blob: new Blob([JSON.stringify(metaToSave, null, 2)], { type: 'application/json' }),
        fileName: `${payload.id}.notulen.json`,
        mimeType: 'application/json',
        category: 'notulen',
        description: `Data notulen terstruktur: ${payload.title}`,
      });

      const finalRecord: NotulenRapatData = {
        ...metaToSave,
        driveMetaFileId: metaUploaded.id,
        driveMetaUrl:
          metaUploaded.webViewLink || `https://drive.google.com/file/d/${metaUploaded.id}/view`,
      };
      setDraft(finalRecord);
      upsertSessionRecord(finalRecord);
      let announced = false;
      if (autoPublishSummary) {
        try {
          announced = await publishMeetingSummary(finalRecord);
        } catch {
          // jangan gagalkan penyimpanan Drive bila pengumuman gagal
        }
      }
      setNotice({
        variant: 'success',
        message: `Notulen "${finalRecord.title}" berhasil disimpan ke Google Drive pribadi (${photos.length} foto asli + PDF + Word + arsip data).${announced ? ' Kesimpulan rapat otomatis diumumkan ke Pengumuman Ruang Guru.' : ''}`,
      });
      void syncFromDrive();
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan notulen ke Google Drive.',
      });
    } finally {
      setSavingDrive(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Notulen Rapat (Foto Buku Rapat → Word &amp; PDF Otomatis)
            </h3>
            <p className="text-xs text-slate-600">
              Ambil/unggah foto catatan rapat dari buku rapat, biarkan sistem membacanya otomatis menjadi notulen resmi, simpan di <strong>Google Drive pribadi masing-masing pengguna</strong>, lalu unduh atau bagikan sebagai <strong>Word (.docx)</strong> / <strong>PDF</strong> via Email, WhatsApp, atau tautan Drive.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {isDriveConnected ? (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                <Cloud className="h-3.5 w-3.5" />
                <span>Drive: {driveEmail || 'Terhubung'}</span>
              </span>
            ) : (
              <GoogleDriveButton label="Hubungkan Google Drive" compact />
            )}
            <button
              type="button"
              onClick={() => {
                setDraft(createEmptyNotulen(user));
                setPhotos([]);
                setNotice(null);
              }}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Notulen Baru</span>
            </button>
          </div>
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

        {/* Langkah 1: Unggah / Foto Buku Rapat */}
        <div className="rounded-lg border border-dashed border-sky-300 bg-sky-50/40 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-navy-900">
                1. Masukkan Foto Buku Rapat (maks. 5 halaman)
              </p>
              <p className="text-[11px] text-slate-600">
                Bisa langsung memotret dari kamera HP atau memilih file JPG/PNG dari galeri.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => {
                  void handleFilesPicked(e.target.files);
                  e.target.value = '';
                }}
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  void handleFilesPicked(e.target.files);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md border border-navy-900/30 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-navy-50 cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Ambil Foto</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                <span>Pilih dari Galeri</span>
              </button>
              <button
                type="button"
                disabled={photos.length === 0 || transcribing}
                onClick={() => void handleTranscribePhotos()}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                {transcribing ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                <span>{transcribing ? 'Membaca Foto...' : 'Ubah Foto Menjadi Teks Notulen'}</span>
              </button>
            </div>
          </div>

          {photos.length > 0 && (
            <div className="grid gap-2.5 sm:grid-cols-3 md:grid-cols-5">
              {photos.map((ph, idx) => (
                <div key={ph.id} className="relative overflow-hidden rounded-md border border-slate-200 bg-white">
                  <img
                    src={ph.dataUrl}
                    alt={`Halaman notulen ${idx + 1}`}
                    className="h-28 w-full object-cover"
                  />
                  <div className="flex items-center justify-between px-2 py-1 text-[10px]">
                    <span className="truncate font-semibold text-slate-700">Hal {idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setPhotos((prev) => prev.filter((item) => item.id !== ph.id))}
                      aria-label={`Hapus halaman ${idx + 1}`}
                      className="text-rose-600 hover:text-rose-800 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {draft.photoLinks && draft.photoLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-semibold text-slate-600">Foto Tersimpan di Drive:</span>
              {draft.photoLinks.map((pl) => (
                <a
                  key={pl.url}
                  href={pl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-sky-200 bg-white px-2 py-0.5 text-[11px] font-medium text-sky-800 hover:underline"
                >
                  <span>{pl.name}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Langkah 2: Metadata & Isi Notulen */}
        <div className="grid gap-3 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              Judul / Agenda Rapat *
            </label>
            <input
              value={draft.title}
              onChange={(e) => setDraft((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Contoh: Rapat Dewan Guru Evaluasi Disiplin Semester Ganjil"
              className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Jenis Rapat</label>
            <select
              value={draft.meetingType}
              onChange={(e) => setDraft((prev) => ({ ...prev, meetingType: e.target.value }))}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              {MEETING_TYPES.map((mt) => (
                <option key={mt} value={mt}>
                  {mt}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Tanggal Rapat</label>
            <input
              type="date"
              value={draft.meetingDate}
              onChange={(e) => setDraft((prev) => ({ ...prev, meetingDate: e.target.value }))}
              className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Waktu</label>
            <input
              value={draft.meetingTime}
              onChange={(e) => setDraft((prev) => ({ ...prev, meetingTime: e.target.value }))}
              placeholder="09:00 WIB - Selesai"
              className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Tempat</label>
            <input
              value={draft.location}
              onChange={(e) => setDraft((prev) => ({ ...prev, location: e.target.value }))}
              className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Pimpinan Rapat</label>
            <input
              value={draft.chairperson}
              onChange={(e) => setDraft((prev) => ({ ...prev, chairperson: e.target.value }))}
              className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Notulis</label>
            <input
              value={draft.secretary}
              onChange={(e) => setDraft((prev) => ({ ...prev, secretary: e.target.value }))}
              placeholder="Nama pencatat notulen"
              className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-12">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              Peserta / Daftar Hadir
            </label>
            <input
              value={draft.participants}
              onChange={(e) => setDraft((prev) => ({ ...prev, participants: e.target.value }))}
              placeholder="Contoh: Kepala Sekolah, Waka Kurikulum, Waka Kesiswaan, Guru BK, Wali Kelas X–XII..."
              className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-12">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              I. Pembahasan / Jalannya Rapat
            </label>
            <textarea
              rows={5}
              value={draft.pembahasan}
              onChange={(e) => setDraft((prev) => ({ ...prev, pembahasan: e.target.value }))}
              placeholder="Terisi otomatis dari foto buku rapat atau ketik langsung di sini..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs leading-relaxed"
            />
          </div>
          <div className="sm:col-span-6">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              II. Keputusan / Kesimpulan Rapat
            </label>
            <textarea
              rows={4}
              value={draft.keputusan}
              onChange={(e) => setDraft((prev) => ({ ...prev, keputusan: e.target.value }))}
              placeholder="Kesepakatan akhir atau keputusan resmi rapat..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs leading-relaxed"
            />
          </div>
          <div className="sm:col-span-6">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              III. Tindak Lanjut &amp; Penanggung Jawab
            </label>
            <textarea
              rows={4}
              value={draft.tindakLanjut}
              onChange={(e) => setDraft((prev) => ({ ...prev, tindakLanjut: e.target.value }))}
              placeholder="Tugas lanjutan, unit pelaksana, dan target waktu..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs leading-relaxed"
            />
          </div>
        </div>

        {/* Tombol Simpan Google Drive & Ekspor Word / PDF */}
        <div className="space-y-2.5 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={includePhotosInPdf}
                onChange={(e) => setIncludePhotosInPdf(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span>Sertakan lampiran foto buku rapat asli saat ekspor PDF</span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-900 cursor-pointer">
              <input
                type="checkbox"
                checked={autoPublishSummary}
                onChange={(e) => setAutoPublishSummary(e.target.checked)}
                className="rounded border-indigo-300"
              />
              <span>Otomatis umumkan kesimpulan rapat ke Pengumuman Ruang Guru saat disimpan</span>
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={publishingSummary}
              onClick={() => void handleManualPublishSummary()}
              className="inline-flex items-center gap-1.5 rounded-md border border-indigo-300 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-900 hover:bg-indigo-100 disabled:opacity-50 cursor-pointer"
            >
              {publishingSummary ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Megaphone className="h-3.5 w-3.5" />
              )}
              <span>Umumkan Kesimpulan ke Ruang Guru</span>
            </button>
            <button
              type="button"
              disabled={savingDrive}
              onClick={() => void handleSaveToGoogleDrive()}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {savingDrive ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              <span>
                {savingDrive
                  ? 'Menyimpan ke Drive...'
                  : isDriveConnected
                    ? 'Simpan ke Google Drive (Foto + Word + PDF)'
                    : 'Hubungkan & Simpan ke Google Drive'}
              </span>
            </button>
            <button
              type="button"
              disabled={savingDevice}
              onClick={() => void handleSaveToDevice()}
              className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-50 cursor-pointer"
            >
              {savingDevice ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Smartphone className="h-3.5 w-3.5" />
              )}
              <span>
                {deviceMode === 'folder' && deviceFolderName
                  ? `Simpan ke HP (${deviceFolderName})`
                  : 'Simpan ke HP (Word + PDF)'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => void exportNotulenWord(getExportPayload())}
              className="inline-flex items-center gap-1.5 rounded-md border border-sky-300 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Unduh Word (.docx)</span>
            </button>
            <button
              type="button"
              onClick={() => exportNotulenPdf(getExportPayload(), { includePhotos: includePhotosInPdf })}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Arsip Notulen Tersimpan */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-navy-900">
              Arsip Notulen Rapat ({savedList.length})
            </h4>
            <p className="text-[11px] text-slate-500">
              Klik notulen tersimpan untuk mengedit ulang, mengunduh Word/PDF, atau mengirim via Email / WhatsApp / Link Drive.
            </p>
          </div>
          {isDriveConnected && (
            <button
              type="button"
              disabled={loadingDrive}
              onClick={() => void syncFromDrive()}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingDrive ? 'animate-spin' : ''}`} />
              <span>Sinkron Google Drive</span>
            </button>
          )}
        </div>

        {savedList.length === 0 ? (
          <p className="rounded-md border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
            Belum ada arsip notulen rapat dari Google Drive.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 rounded-md border border-slate-200">
            {savedList.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs hover:bg-slate-50"
              >
                <div className="min-w-0">
                  <p className="truncate font-bold text-navy-900">
                    {item.title || 'Notulen Rapat'}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {item.meetingType} · {item.meetingDate} · Pimpinan: {item.chairperson || '-'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(item);
                      setPhotos([]);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="rounded border border-slate-300 bg-white px-2.5 py-1 font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                  >
                    Buka
                  </button>
                  <button
                    type="button"
                    onClick={() => void exportNotulenWord(item)}
                    className="rounded border border-sky-200 bg-sky-50 px-2.5 py-1 font-semibold text-sky-900 cursor-pointer"
                  >
                    Word
                  </button>
                  <button
                    type="button"
                    onClick={() => exportNotulenPdf(item, { includePhotos: false })}
                    className="rounded border border-slate-300 bg-white px-2.5 py-1 font-semibold text-navy-900 cursor-pointer"
                  >
                    PDF
                  </button>
                  {item.driveMetaUrl && (
                    <a
                      href={item.driveMetaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800"
                    >
                      <Cloud className="h-3 w-3" />
                      <span>Drive</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {driveArchives.length > 0 && (
          <div className="border-t border-slate-100 pt-3">
            <p className="mb-1.5 text-[11px] font-semibold text-slate-600">
              File di Folder Google Drive &ldquo;Notulen Rapat&rdquo; ({driveArchives.length}):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {driveArchives
                .filter((f) => !f.name.endsWith('.notulen.json'))
                .slice(0, 10)
                .map((f) => (
                  <a
                    key={f.id}
                    href={f.webViewLink || `https://drive.google.com/file/d/${f.id}/view`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-slate-700 hover:border-navy-900 hover:text-navy-900"
                  >
                    <span className="max-w-[180px] truncate">{f.name}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
