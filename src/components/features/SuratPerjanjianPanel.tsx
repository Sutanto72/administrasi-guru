import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  Cloud,
  Download,
  ExternalLink,
  FileSignature,
  FileText,
  ImagePlus,
  Loader2,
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
import {
  downloadDriveFileText,
  isDriveUnauthorizedError,
  listUserDriveFilesByCategory,
  uploadBlobToUserDrive,
  type DriveFileItem,
} from '../../lib/googleDrive';
import {
  buildPerjanjianPdfBlob,
  buildPerjanjianWordBlob,
  exportPerjanjianPdf,
  exportPerjanjianWord,
  type SuratPerjanjianData,
} from '../../lib/perjanjianExports';
import { TATIB_2026_META } from '../../lib/tatib2026';
import type { AuthUser, StudentRecord } from '../../types/app';
import { GoogleDriveButton } from '../ui/GoogleDriveButton';
import { NoticeBanner } from '../ui/NoticeBanner';

interface SuratPerjanjianPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  defaultClass?: string;
}

interface PhotoSlot {
  id: string;
  name: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  dataUrl: string;
  dataBase64: string;
}

const AGREEMENT_LEVELS = [
  'Surat Perjanjian Pembinaan — Waka Kesiswaan (SP I)',
  'Surat Perjanjian Pembinaan — Kepala Sekolah (SP II)',
  'Surat Perjanjian Terakhir — Rapat Dewan Guru (SP III)',
  'Surat Perjanjian Khusus Orang Tua & Siswa (Bermaterai)',
];

function createEmptyPerjanjian(defaultClass?: string): SuratPerjanjianData {
  return {
    id: `perjanjian_${Date.now()}`,
    studentName: '',
    className: defaultClass || '',
    nisn: '',
    parentName: '',
    agreementDate: new Date().toISOString().slice(0, 10),
    agreementLevel: AGREEMENT_LEVELS[0],
    materaiInfo: 'Materai Rp 10.000 tertempel & ditandatangani',
    pointsAtAgreement: '',
    violationSummary: '',
    statementPoints: '',
    sanctionClause:
      'Apabila di kemudian hari peserta didik kembali melanggar isi surat perjanjian ini maupun Tata Tertib SMAN 2 Buay Bahuga, maka peserta didik beserta Orang Tua / Wali bersedia menerima sanksi sesuai tahapan pembinaan sekolah hingga dikembalikan kepada Orang Tua / Wali.',
    witnesses: 'Wali Kelas, Guru BK, Waka Kesiswaan',
    kesiswaanName: TATIB_2026_META.kesiswaanName,
    principalName: TATIB_2026_META.principalName,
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
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        const dataBase64 = dataUrl.split(',')[1] || '';
        resolve({
          id: `pj_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          name: file.name || `surat_materai_${Date.now()}.jpg`,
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

export function SuratPerjanjianPanel({ user, dbConnected, defaultClass }: SuratPerjanjianPanelProps) {
  const { isConnected: isDriveConnected, userEmail: driveEmail, connect: connectDrive, markUnauthorized } = useGoogleDrive();
  const { saveToDevice, folderName: deviceFolderName, mode: deviceMode } = useDeviceStorage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [draft, setDraft] = useState<SuratPerjanjianData>(() => createEmptyPerjanjian(defaultClass));
  const [photos, setPhotos] = useState<PhotoSlot[]>([]);
  const [includePhotosInPdf, setIncludePhotosInPdf] = useState(true);
  const [savedList, setSavedList] = useState<SuratPerjanjianData[]>([]);
  const [driveArchives, setDriveArchives] = useState<DriveFileItem[]>([]);

  const [transcribing, setTranscribing] = useState(false);
  const [savingDrive, setSavingDrive] = useState(false);
  const [savingDevice, setSavingDevice] = useState(false);
  const [loadingDrive, setLoadingDrive] = useState(false);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));

  useEffect(() => {
    if (!dbConnected || !isStaff) return;
    let cancelled = false;
    apiFetch<{ data: StudentRecord[] }>('/api/students')
      .then((res) => {
        if (!cancelled) setStudents(res.data || []);
      })
      .catch(() => {
        // silent fallback: user can still type student identity manually
      });
    return () => {
      cancelled = true;
    };
  }, [dbConnected, isStaff]);

  const syncFromDrive = useCallback(async () => {
    if (!isDriveConnected) return;
    setLoadingDrive(true);
    try {
      const files = await listUserDriveFilesByCategory('perjanjian');
      setDriveArchives(files);
      const jsonFiles = files.filter((f) => f.name.endsWith('.perjanjian.json')).slice(0, 30);
      const loadedRecords: SuratPerjanjianData[] = [];
      for (const jf of jsonFiles) {
        try {
          const text = await downloadDriveFileText(jf.id);
          const parsed = JSON.parse(text) as SuratPerjanjianData;
          if (parsed && parsed.studentName !== undefined) {
            loadedRecords.push({
              ...parsed,
              driveMetaFileId: jf.id,
              driveMetaUrl: jf.webViewLink || `https://drive.google.com/file/d/${jf.id}/view`,
            });
          }
        } catch {
          // skip unreadable file
        }
      }
      if (loadedRecords.length > 0) {
        setSavedList((prev) => {
          const map = new Map<string, SuratPerjanjianData>();
          for (const item of prev) map.set(item.id, item);
          for (const item of loadedRecords) map.set(item.id, item);
          const merged = Array.from(map.values()).sort((a, b) =>
            (b.agreementDate || '').localeCompare(a.agreementDate || ''),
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
        message: err instanceof Error ? err.message : 'Gagal memuat arsip surat perjanjian dari Google Drive.',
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

  function handleStudentPick(studentId: string) {
    setSelectedStudentId(studentId);
    const found = students.find((s) => s.id === studentId);
    if (found) {
      setDraft((prev) => ({
        ...prev,
        studentName: found.full_name,
        className: found.class_name || prev.className,
        nisn: found.nisn || prev.nisn,
      }));
    }
  }

  async function handleFilesPicked(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setNotice(null);
    const remaining = 5 - photos.length;
    if (remaining <= 0) {
      setNotice({ variant: 'warning', message: 'Maksimal 5 foto halaman surat perjanjian bermaterai.' });
      return;
    }
    try {
      const processed = await Promise.all(Array.from(fileList).slice(0, remaining).map(compressImageFile));
      setPhotos((prev) => [...prev, ...processed]);
      setNotice({
        variant: 'info',
        message: `${processed.length} foto surat perjanjian berhasil dimuat. Klik "Ubah Foto Menjadi Teks Perjanjian" agar terisi otomatis.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memproses foto surat perjanjian.',
      });
    }
  }

  async function handleTranscribePhotos() {
    if (photos.length === 0) {
      setNotice({ variant: 'warning', message: 'Ambil atau unggah foto surat perjanjian bermaterai terlebih dahulu.' });
      return;
    }
    setTranscribing(true);
    setNotice(null);
    try {
      const res = await apiFetch<{
        data: {
          studentName?: string;
          className?: string;
          nisn?: string;
          parentName?: string;
          agreementDate?: string;
          materaiInfo?: string;
          pointsAtAgreement?: string;
          violationSummary?: string;
          statementPoints: string;
          sanctionClause?: string;
          witnesses?: string;
          rawTranscript: string;
        };
        notice: string;
      }>('/api/ai/transcribe-perjanjian', {
        method: 'POST',
        body: JSON.stringify({
          images: photos.map((p) => ({ mimeType: p.mimeType, dataBase64: p.dataBase64 })),
          studentName: draft.studentName || undefined,
          className: draft.className || undefined,
        }),
      });
      const d = res.data;
      setDraft((prev) => ({
        ...prev,
        studentName: prev.studentName.trim() || d.studentName?.trim() || prev.studentName,
        className: prev.className.trim() || d.className?.trim() || prev.className,
        nisn: prev.nisn.trim() || d.nisn?.trim() || prev.nisn,
        parentName: prev.parentName.trim() || d.parentName?.trim() || prev.parentName,
        agreementDate: d.agreementDate && /^\d{4}-\d{2}-\d{2}$/.test(d.agreementDate) ? d.agreementDate : prev.agreementDate,
        materaiInfo: d.materaiInfo?.trim() || prev.materaiInfo,
        pointsAtAgreement: prev.pointsAtAgreement.trim() || d.pointsAtAgreement?.trim() || prev.pointsAtAgreement,
        violationSummary: d.violationSummary?.trim() || prev.violationSummary,
        statementPoints: d.statementPoints?.trim() || prev.statementPoints,
        sanctionClause: d.sanctionClause?.trim() || prev.sanctionClause,
        witnesses: d.witnesses?.trim() || prev.witnesses,
        rawTranscript: d.rawTranscript?.trim() || prev.rawTranscript,
        updatedAt: new Date().toISOString(),
      }));
      setNotice({
        variant: 'success',
        message: `${res.notice} Anda dapat mengedit hasilnya, menyimpan ke Google Drive pribadi, atau mengunduh otomatis sebagai Word/PDF.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal membaca isi foto surat perjanjian.',
      });
    } finally {
      setTranscribing(false);
    }
  }

  function getExportPayload(): SuratPerjanjianData {
    return {
      ...draft,
      studentName: draft.studentName.trim() || 'Peserta Didik',
      className: draft.className.trim() || '-',
      photoDataUrls: photos.map((p) => p.dataUrl),
      updatedAt: new Date().toISOString(),
    };
  }

  function upsertSessionRecord(record: SuratPerjanjianData) {
    setSavedList((prev) =>
      [record, ...prev.filter((item) => item.id !== record.id)].sort((a, b) =>
        (b.agreementDate || '').localeCompare(a.agreementDate || ''),
      ),
    );
  }

  async function handleSaveToDevice() {
    const payload = getExportPayload();
    setSavingDevice(true);
    setNotice(null);
    try {
      const pdfPack = buildPerjanjianPdfBlob(payload, { includePhotos: includePhotosInPdf });
      const wordPack = await buildPerjanjianWordBlob(payload);
      const r1 = await saveToDevice(pdfPack.blob, pdfPack.fileName, 'Surat Perjanjian');
      await saveToDevice(wordPack.blob, wordPack.fileName, 'Surat Perjanjian');
      setNotice({
        variant: 'success',
        message: `Surat perjanjian (PDF & Word) disimpan ke ${r1.locationLabel}.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan surat perjanjian ke penyimpanan perangkat.',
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
      const slug = payload.studentName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .slice(0, 32);

      const uploadedPhotoLinks: Array<{ name: string; url: string; fileId?: string }> = [
        ...(payload.photoLinks || []),
      ];
      for (let i = 0; i < photos.length; i++) {
        const ph = photos[i];
        const uploadedPh = await uploadBlobToUserDrive({
          blob: dataUrlToBlob(ph.dataUrl),
          fileName: `perjanjian_${slug}_materai_hal_${i + 1}_${payload.agreementDate}.jpg`,
          mimeType: 'image/jpeg',
          category: 'perjanjian',
          description: `Foto asli surat perjanjian bermaterai: ${payload.studentName} (${payload.className})`,
        });
        uploadedPhotoLinks.push({
          name: uploadedPh.name,
          url: uploadedPh.webViewLink || `https://drive.google.com/file/d/${uploadedPh.id}/view`,
          fileId: uploadedPh.id,
        });
      }

      const pdfPack = buildPerjanjianPdfBlob(payload, { includePhotos: includePhotosInPdf });
      const wordPack = await buildPerjanjianWordBlob(payload);

      await Promise.all([
        uploadBlobToUserDrive({
          blob: pdfPack.blob,
          fileName: pdfPack.fileName,
          mimeType: 'application/pdf',
          category: 'perjanjian',
          description: `Surat Perjanjian Bermaterai (PDF): ${payload.studentName} - ${payload.className}`,
        }),
        uploadBlobToUserDrive({
          blob: wordPack.blob,
          fileName: wordPack.fileName,
          mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          category: 'perjanjian',
          description: `Surat Perjanjian Bermaterai (Word): ${payload.studentName} - ${payload.className}`,
        }),
      ]);

      const metaToSave: SuratPerjanjianData = {
        ...payload,
        photoLinks: uploadedPhotoLinks,
        photoDataUrls: undefined,
      };
      const metaUploaded = await uploadBlobToUserDrive({
        blob: new Blob([JSON.stringify(metaToSave, null, 2)], { type: 'application/json' }),
        fileName: `${payload.id}.perjanjian.json`,
        mimeType: 'application/json',
        category: 'perjanjian',
        description: `Arsip data surat perjanjian bermaterai: ${payload.studentName}`,
      });

      const finalRecord: SuratPerjanjianData = {
        ...metaToSave,
        driveMetaFileId: metaUploaded.id,
        driveMetaUrl:
          metaUploaded.webViewLink || `https://drive.google.com/file/d/${metaUploaded.id}/view`,
      };
      setDraft(finalRecord);
      upsertSessionRecord(finalRecord);
      setNotice({
        variant: 'success',
        message: `Surat perjanjian bermaterai atas nama "${finalRecord.studentName}" berhasil disimpan ke Google Drive pribadi (${photos.length} foto asli + PDF + Word + arsip data).`,
      });
      void syncFromDrive();
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan surat perjanjian ke Google Drive.',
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
            <div className="flex items-center gap-2">
              <FileSignature className="h-4.5 w-4.5 text-navy-900 shrink-0" />
              <h3 className="text-base font-bold text-navy-900">
                Surat Perjanjian Tertulis Bermaterai (Foto → Word &amp; PDF)
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-slate-600">
              Jika pembinaan siswa memerlukan perjanjian tertulis di kertas bermaterai, potret atau unggah fotonya di sini untuk diubah otomatis menjadi dokumen <strong>Word (.docx)</strong> / <strong>PDF</strong> resmi dan disimpan aman di <strong>Google Drive pribadi masing-masing pengguna</strong>.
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
                setSelectedStudentId('');
                setDraft(createEmptyPerjanjian(defaultClass));
                setPhotos([]);
                setNotice(null);
              }}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Perjanjian Baru</span>
            </button>
          </div>
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

        {/* Langkah 1: Foto Surat Perjanjian Bermaterai */}
        <div className="rounded-lg border border-dashed border-amber-300 bg-amber-50/40 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-navy-900">
                1. Masukkan Foto Surat Perjanjian Kertas Bermaterai (maks. 5 halaman)
              </p>
              <p className="text-[11px] text-slate-600">
                Pastikan tanda tangan siswa, orang tua, dan tempelan materai terlihat jelas &amp; terang.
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
                <span>{transcribing ? 'Membaca Foto...' : 'Ubah Foto Menjadi Teks Perjanjian'}</span>
              </button>
            </div>
          </div>

          {photos.length > 0 && (
            <div className="grid gap-2.5 sm:grid-cols-3 md:grid-cols-5">
              {photos.map((ph, idx) => (
                <div key={ph.id} className="relative overflow-hidden rounded-md border border-slate-200 bg-white">
                  <img
                    src={ph.dataUrl}
                    alt={`Halaman surat perjanjian ${idx + 1}`}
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
                  className="inline-flex items-center gap-1 rounded border border-amber-300 bg-white px-2 py-0.5 text-[11px] font-medium text-sky-800 hover:underline"
                >
                  <span>{pl.name}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Langkah 2: Identitas Siswa & Isi Perjanjian */}
        <div className="grid gap-3 sm:grid-cols-12">
          {students.length > 0 && (
            <div className="sm:col-span-6">
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                Pilih Cepat dari Data Siswa Supabase (opsional)
              </label>
              <select
                value={selectedStudentId}
                onChange={(e) => handleStudentPick(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              >
                <option value="">-- Pilih siswa untuk mengisi nama, kelas &amp; NISN --</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.full_name} — Kelas {s.class_name} ({s.nisn})
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className={students.length > 0 ? 'sm:col-span-6' : 'sm:col-span-12'}>
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Tingkat / Jenis Perjanjian</label>
            <select
              value={draft.agreementLevel}
              onChange={(e) => setDraft((prev) => ({ ...prev, agreementLevel: e.target.value }))}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              {AGREEMENT_LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-4">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Nama Siswa *</label>
            <input
              value={draft.studentName}
              onChange={(e) => setDraft((prev) => ({ ...prev, studentName: e.target.value }))}
              placeholder="Nama lengkap peserta didik"
              className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Kelas</label>
            <input
              value={draft.className}
              onChange={(e) => setDraft((prev) => ({ ...prev, className: e.target.value }))}
              placeholder="X1"
              className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">NISN</label>
            <input
              value={draft.nisn}
              onChange={(e) => setDraft((prev) => ({ ...prev, nisn: e.target.value }))}
              placeholder="0012345678"
              className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-mono"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Tanggal Surat</label>
            <input
              type="date"
              value={draft.agreementDate}
              onChange={(e) => setDraft((prev) => ({ ...prev, agreementDate: e.target.value }))}
              className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
            />
          </div>

          <div className="sm:col-span-4">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Nama Orang Tua / Wali</label>
            <input
              value={draft.parentName}
              onChange={(e) => setDraft((prev) => ({ ...prev, parentName: e.target.value }))}
              placeholder="Nama jelas orang tua / wali"
              className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Total Poin</label>
            <input
              value={draft.pointsAtAgreement}
              onChange={(e) => setDraft((prev) => ({ ...prev, pointsAtAgreement: e.target.value }))}
              placeholder="mis. 200"
              className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-mono"
            />
          </div>
          <div className="sm:col-span-6">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Keterangan Materai</label>
            <input
              value={draft.materaiInfo}
              onChange={(e) => setDraft((prev) => ({ ...prev, materaiInfo: e.target.value }))}
              className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs"
            />
          </div>

          <div className="sm:col-span-12">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              I. Latar Belakang / Permasalahan
            </label>
            <textarea
              rows={2}
              value={draft.violationSummary}
              onChange={(e) => setDraft((prev) => ({ ...prev, violationSummary: e.target.value }))}
              placeholder="Ringkasan pelanggaran atau alasan dibuatnya perjanjian tertulis bermaterai..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs leading-relaxed"
            />
          </div>

          <div className="sm:col-span-12">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              II. Isi Pernyataan &amp; Perjanjian Tertulis
            </label>
            <textarea
              rows={5}
              value={draft.statementPoints}
              onChange={(e) => setDraft((prev) => ({ ...prev, statementPoints: e.target.value }))}
              placeholder="Terisi otomatis dari foto surat perjanjian bermaterai atau ketik langsung di sini..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs leading-relaxed"
            />
          </div>

          <div className="sm:col-span-7">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              III. Konsekuensi / Sanksi Apabila Melanggar Kembali
            </label>
            <textarea
              rows={3}
              value={draft.sanctionClause}
              onChange={(e) => setDraft((prev) => ({ ...prev, sanctionClause: e.target.value }))}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs leading-relaxed"
            />
          </div>
          <div className="sm:col-span-5">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              IV. Saksi / Pembina Pendamping
            </label>
            <textarea
              rows={3}
              value={draft.witnesses}
              onChange={(e) => setDraft((prev) => ({ ...prev, witnesses: e.target.value }))}
              placeholder="Wali Kelas, Guru BK, Waka Kesiswaan..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs leading-relaxed"
            />
          </div>
        </div>

        {/* Tombol Simpan Drive & Ekspor Word / PDF */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={includePhotosInPdf}
              onChange={(e) => setIncludePhotosInPdf(e.target.checked)}
              className="rounded border-slate-300"
            />
            <span>Sertakan lampiran foto surat bermaterai asli saat ekspor PDF</span>
          </label>
          <div className="flex flex-wrap gap-2">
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
              onClick={() => void exportPerjanjianWord(getExportPayload())}
              className="inline-flex items-center gap-1.5 rounded-md border border-sky-300 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Unduh Word (.docx)</span>
            </button>
            <button
              type="button"
              onClick={() => exportPerjanjianPdf(getExportPayload(), { includePhotos: includePhotosInPdf })}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Arsip Surat Perjanjian Bermaterai */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-navy-900">
              Arsip Surat Perjanjian Bermaterai ({savedList.length})
            </h4>
            <p className="text-[11px] text-slate-500">
              Klik arsip untuk membuka kembali, mengunduh Word/PDF otomatis, atau mengirim melalui Email / WhatsApp / Link Google Drive.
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
            Belum ada arsip surat perjanjian bermaterai dari Google Drive.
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
                    {item.studentName} · Kelas {item.className || '-'}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {item.agreementDate} · {item.materaiInfo} {item.pointsAtAgreement ? `· ${item.pointsAtAgreement} poin` : ''}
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
                    onClick={() => void exportPerjanjianWord(item)}
                    className="rounded border border-sky-200 bg-sky-50 px-2.5 py-1 font-semibold text-sky-900 cursor-pointer"
                  >
                    Word
                  </button>
                  <button
                    type="button"
                    onClick={() => exportPerjanjianPdf(item, { includePhotos: false })}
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
              File di Folder Google Drive &ldquo;Surat Perjanjian Bermaterai&rdquo; ({driveArchives.length}):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {driveArchives
                .filter((f) => !f.name.endsWith('.perjanjian.json'))
                .slice(0, 10)
                .map((f) => (
                  <a
                    key={f.id}
                    href={f.webViewLink || `https://drive.google.com/file/d/${f.id}/view`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-slate-700 hover:border-navy-900 hover:text-navy-900"
                  >
                    <span className="max-w-[190px] truncate">{f.name}</span>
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
