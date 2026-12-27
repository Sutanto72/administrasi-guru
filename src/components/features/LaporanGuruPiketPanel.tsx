import { useEffect, useState } from 'react';
import {
  Camera,
  CloudUpload,
  Database,
  Download,
  FileText,
  Loader2,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { formatIndonesianDateOnly, SCHOOL_IDENTITY } from '../../lib/constants';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { isDriveUnauthorizedError, uploadBlobToUserDrive } from '../../lib/googleDrive';
import { buildWhatsAppShareUrl } from '../../lib/exportShareBridge';
import {
  buildLaporanGuruPiketPdfBlob,
  buildLaporanGuruPiketWordBlob,
  exportLaporanGuruPiketPdf,
  exportLaporanGuruPiketWord,
  type LaporanGuruPiketData,
  type PiketPhotoItem,
} from '../../lib/laporanResmiExports';
import {
  getTeacherByCode,
  loadPembagianTugasState,
  OFFICIAL_GURU_PIKET_DUTIES,
  subscribePembagianTugas,
  type PembagianTugasState,
} from '../../lib/pembagianTugasData';
import { TATIB_2026_META } from '../../lib/tatib2026';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface LaporanGuruPiketPanelProps {
  user: AuthUser | null;
}

export function LaporanGuruPiketPanel({ user }: LaporanGuruPiketPanelProps) {
  const { isConnected: driveConnected, connect: connectDrive, markUnauthorized } = useGoogleDrive();
  const [tugasState, setTugasState] = useState<PembagianTugasState>(() => loadPembagianTugasState());
  const [form, setForm] = useState<LaporanGuruPiketData>(() => ({
    title: 'Laporan Guru Piket',
    academicYear: tugasState.academicYear || SCHOOL_IDENTITY.defaultAcademicYear,
    semester: tugasState.semesterLabel || SCHOOL_IDENTITY.defaultSemester,
    periodLabel: 'Semester Ganjil',
    coordinatorName: user?.fullName || 'Intan Pertiwi, S.Pd.',
    coordinatorNip: user?.nip || '',
    principalName: TATIB_2026_META.principalName,
    principalNip: TATIB_2026_META.principalNip,
    skNumber: '400.3.8/213/SMAN.2.BB/01/2026',
    skDate: formatIndonesianDateOnly(),
    pendahuluan:
      'Sebagai upaya menciptakan lingkungan belajar yang aman, tertib, dan nyaman di SMAN 2 Buay Bahuga, peran guru piket menjadi garda terdepan dalam menjaga kedisiplinan dan kelancaran kegiatan belajar mengajar.\n\nLaporan ini memuat dokumentasi pelaksanaan delapan tugas pokok guru piket, catatan tantangan di lapangan, rencana tindak lanjut, serta lampiran daftar petugas guru piket resmi Senin–Jumat.',
    tantangan:
      '1. Masih terdapat peserta didik yang datang terlambat melewati batas waktu.\n2. Sesekali terdapat guru mata pelajaran yang berhalangan hadir mendadak sehingga membutuhkan pengondisian kelas cepat.\n3. Diperlukan penanganan persuasif dan edukatif bagi beragam karakter perilaku siswa di luar jam pelajaran.',
    rencanaTindakLanjut:
      '1. Menerapkan pembinaan edukatif dan bermanfaat bagi siswa terlambat (hafalan materi/lagu wajib nasional, kepedulian kebersihan).\n2. Memperkuat koordinasi pengganti jam kosong bersama Waka Kurikulum.\n3. Meningkatkan sinergi pencatatan buku piket bersama Wali Kelas, Guru BK, dan Waka Kesiswaan.',
    photos: [],
  }));

  const [selectedDutyForPhoto, setSelectedDutyForPhoto] = useState(0);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [uploadingDrive, setUploadingDrive] = useState(false);
  const [savingSupabase, setSavingSupabase] = useState(false);
  const [savedDocId, setSavedDocId] = useState<string | null>(null);
  const [driveUrl, setDriveUrl] = useState<string | null>(null);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  useEffect(() => {
    return subscribePembagianTugas((st) => setTugasState(st));
  }, []);

  useEffect(() => {
    if (!user) return;
    let active = true;
    void (async () => {
      try {
        const res = await apiFetch<{
          data: Array<{
            id: string;
            content_json?: { form?: Partial<LaporanGuruPiketData> };
          }>;
          migrationMissing?: boolean;
        }>('/api/app-documents?docType=laporan_guru_piket');
        if (!active || res.migrationMissing || !Array.isArray(res.data) || res.data.length === 0) {
          return;
        }
        const latest = res.data[0];
        const savedForm = latest.content_json?.form;
        if (savedForm) {
          setSavedDocId(latest.id);
          setForm((prev) => ({
            ...prev,
            ...savedForm,
            photos: Array.isArray(savedForm.photos)
              ? savedForm.photos
              : prev.photos,
          }));
        }
      } catch {
        // Silent load fallback — keep local initial state
      }
    })();
    return () => {
      active = false;
    };
  }, [user?.id]);

  async function handleSaveToSupabase() {
    if (!user) {
      setNotice({
        variant: 'warning',
        message: 'Silakan masuk terlebih dahulu untuk menyimpan laporan ke Supabase.',
      });
      return;
    }
    setSavingSupabase(true);
    setNotice(null);
    try {
      const MAX_JSON_BYTES = 6 * 1024 * 1024;
      let formToSave: LaporanGuruPiketData = form;
      let photosStripped = false;
      if (JSON.stringify(form).length > MAX_JSON_BYTES) {
        formToSave = { ...form, photos: [] };
        photosStripped = form.photos.length > 0;
      }

      const res = await apiFetch<{ document?: { id: string }; message: string }>(
        '/api/app-documents',
        {
          method: 'POST',
          body: JSON.stringify({
            id: savedDocId || undefined,
            docType: 'laporan_guru_piket',
            title: `${form.title} — ${form.periodLabel} (${form.academicYear})`,
            academicYear: form.academicYear,
            contentJson: { form: formToSave },
          }),
        },
      );
      if (res.document?.id) {
        setSavedDocId(res.document.id);
      }
      setNotice({
        variant: photosStripped ? 'warning' : 'success',
        message: photosStripped
          ? `${res.message} Catatan: foto beresolusi besar (>6 MB) dilewati agar penyimpanan cepat; gunakan "Simpan Drive" untuk arsip foto lengkap.`
          : res.message,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan laporan ke Supabase.';
      const isMigration = msg.includes('010') || msg.toLowerCase().includes('migrasi');
      setNotice({ variant: isMigration ? 'warning' : 'error', message: msg });
    } finally {
      setSavingSupabase(false);
    }
  }

  function handleAddPhotos(files: FileList | null) {
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        if (!dataUrl.startsWith('data:image/')) return;
        const item: PiketPhotoItem = {
          dutyIndex: selectedDutyForPhoto,
          label: OFFICIAL_GURU_PIKET_DUTIES[selectedDutyForPhoto] || 'Pelaksanaan Tugas Piket',
          dataUrl,
          name: file.name,
        };
        setForm((prev) => ({ ...prev, photos: [...prev.photos, item] }));
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleGenerateWithAi() {
    setAiGenerating(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ content: string }>('/api/ai/generate', {
        method: 'POST',
        body: JSON.stringify({
          taskType: 'laporan_guru_piket',
          prompt: `Susun narasi resmi Laporan Guru Piket SMAN 2 Buay Bahuga periode ${form.periodLabel} TP ${form.academicYear} (Koordinator: ${form.coordinatorName}). Pisahkan jelas bagian Pendahuluan, Tantangan Pelaksanaan, dan Rencana Tindak Lanjut yang edukatif. Catatan singkat tambahan: ${form.tantangan}`,
        }),
      });
      const text = (res.content || '').trim();
      if (text) {
        const parts = text.split(/(?=tantangan|rencana tindak lanjut)/i);
        setForm((prev) => ({
          ...prev,
          pendahuluan: parts[0]?.trim() || prev.pendahuluan,
          tantangan: parts[1]?.trim() || prev.tantangan,
          rencanaTindakLanjut: parts[2]?.trim() || text.slice(-600),
        }));
        setNotice({
          variant: 'success',
          message: 'Narasi Laporan Guru Piket berhasil disusun dengan bantuan AI. Periksa sebelum mengunduh PDF/Word.',
        });
      }
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyusun laporan dengan AI.',
      });
    } finally {
      setAiGenerating(false);
    }
  }

  async function handleSaveToDrive() {
    setUploadingDrive(true);
    setNotice(null);
    try {
      const connected = driveConnected ? true : await connectDrive();
      if (!connected) {
        setNotice({ variant: 'warning', message: 'Koneksi Google Drive pribadi diperlukan untuk menyimpan laporan.' });
        return;
      }
      const pdfPack = buildLaporanGuruPiketPdfBlob(form, tugasState);
      const wordPack = await buildLaporanGuruPiketWordBlob(form, tugasState);
      const uploadedPdf = await uploadBlobToUserDrive({
        blob: pdfPack.blob,
        fileName: pdfPack.fileName,
        mimeType: 'application/pdf',
        category: 'dokumen',
        description: `Laporan Guru Piket ${form.periodLabel} TP ${form.academicYear}`,
      });
      await uploadBlobToUserDrive({
        blob: wordPack.blob,
        fileName: wordPack.fileName,
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        category: 'dokumen',
        description: `Laporan Guru Piket ${form.periodLabel} TP ${form.academicYear} (Word)`,
      });
      setDriveUrl(uploadedPdf.webViewLink || null);
      setNotice({
        variant: 'success',
        message: 'Laporan Guru Piket (PDF & Word) berhasil disimpan ke Google Drive pribadi Anda.',
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan laporan ke Google Drive.',
      });
    } finally {
      setUploadingDrive(false);
    }
  }

  const waUrl = buildWhatsAppShareUrl(
    '',
    [
      `*${form.title.toUpperCase()} — ${form.periodLabel}*`,
      `SMAN 2 Buay Bahuga — TP ${form.academicYear}`,
      `Koordinator: ${form.coordinatorName}`,
      `Lampiran Foto Dokumentasi: ${form.photos.length} foto`,
      driveUrl ? `Tautan Google Drive: ${driveUrl}` : 'File PDF/Word siap dibagikan.',
    ].join('\n'),
  );

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Laporan Guru Piket Resmi (+ Foto Dokumentasi &amp; Lampiran SK)
            </h3>
            <p className="text-xs text-slate-600">
              Daftar petugas piket Senin–Jumat ditarik otomatis dari <strong>Waka Kurikulum → Tugas Tambahan</strong>. Simpan ke Google Drive pribadi Anda.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => void handleGenerateWithAi()}
              disabled={aiGenerating}
              className="inline-flex items-center gap-1 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {aiGenerating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              <span>Bantu Susun AI</span>
            </button>
            <button
              type="button"
              onClick={() => exportLaporanGuruPiketPdf(form, tugasState)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh PDF</span>
            </button>
            <button
              type="button"
              onClick={() => void exportLaporanGuruPiketWord(form, tugasState)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Unduh Word</span>
            </button>
            <button
              type="button"
              onClick={() => void handleSaveToSupabase()}
              disabled={savingSupabase}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 cursor-pointer"
            >
              {savingSupabase ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Database className="h-3.5 w-3.5" />}
              <span>Simpan ke Supabase</span>
            </button>
            <button
              type="button"
              onClick={() => void handleSaveToDrive()}
              disabled={uploadingDrive}
              className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-50 cursor-pointer"
            >
              {uploadingDrive ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CloudUpload className="h-3.5 w-3.5" />}
              <span>Simpan Drive</span>
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Kirim WA</span>
            </a>
          </div>
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3 text-xs">
          <h4 className="font-bold text-navy-900 uppercase tracking-wide">Identitas &amp; SK Guru Piket</h4>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Periode Laporan</label>
              <input value={form.periodLabel} onChange={(e) => setForm({ ...form, periodLabel: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Nomor SK Kepsek</label>
              <input value={form.skNumber} onChange={(e) => setForm({ ...form, skNumber: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Koordinator Piket</label>
              <input value={form.coordinatorName} onChange={(e) => setForm({ ...form, coordinatorName: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">NIP Koordinator</label>
              <input value={form.coordinatorNip} onChange={(e) => setForm({ ...form, coordinatorNip: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
            </div>
          </div>
          <div>
            <label className="mb-1 block font-bold text-navy-900">Pendahuluan</label>
            <textarea rows={4} value={form.pendahuluan} onChange={(e) => setForm({ ...form, pendahuluan: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
          </div>
          <div>
            <label className="mb-1 block font-bold text-navy-900">Tantangan Pelaksanaan</label>
            <textarea rows={3} value={form.tantangan} onChange={(e) => setForm({ ...form, tantangan: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
          </div>
          <div>
            <label className="mb-1 block font-bold text-navy-900">Rencana Tindak Lanjut</label>
            <textarea rows={3} value={form.rencanaTindakLanjut} onChange={(e) => setForm({ ...form, rencanaTindakLanjut: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
          </div>
        </div>

        <div className="space-y-4">
          {/* Unggah Foto Dokumentasi */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3 text-xs">
            <h4 className="font-bold text-navy-900 uppercase tracking-wide">
              Dokumentasi Foto Pelaksanaan Tugas Piket
            </h4>
            <select
              value={selectedDutyForPhoto}
              onChange={(e) => setSelectedDutyForPhoto(Number(e.target.value))}
              className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
            >
              {OFFICIAL_GURU_PIKET_DUTIES.map((duty, i) => (
                <option key={i} value={i}>
                  {i + 1}. {duty}
                </option>
              ))}
            </select>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-4 font-semibold text-navy-900 hover:bg-slate-100">
              <Camera className="h-4 w-4 text-sky-700" />
              <span>Ambil Foto / Pilih dari Galeri HP</span>
              <input
                type="file"
                accept="image/*"
                multiple
                capture="environment"
                className="sr-only"
                onChange={(e) => handleAddPhotos(e.target.files)}
              />
            </label>
            {form.photos.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {form.photos.map((photo, idx) => (
                  <div key={idx} className="relative overflow-hidden rounded border border-slate-200 bg-slate-50">
                    <img src={photo.dataUrl} alt={photo.label} className="h-24 w-full object-cover" />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          photos: prev.photos.filter((_, i) => i !== idx),
                        }))
                      }
                      className="absolute right-1 top-1 rounded bg-white/90 p-1 text-red-600 shadow cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                    <p className="truncate px-1.5 py-1 text-[10px] text-slate-700">{photo.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Preview Daftar Petugas Otomatis dari Waka Kurikulum */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-2 text-xs">
            <h4 className="font-bold text-navy-900 uppercase tracking-wide">
              Lampiran Daftar Petugas (Otomatis dari Waka Kurikulum)
            </h4>
            <div className="grid gap-2 sm:grid-cols-2">
              {tugasState.piketAssignments.map((p) => (
                <div key={p.day} className="rounded border border-slate-200 bg-slate-50 p-2">
                  <p className="font-bold text-navy-900">{p.day} ({p.teacherCodes.length} guru)</p>
                  <p className="mt-0.5 text-[10px] text-slate-600 line-clamp-2">
                    {p.teacherCodes
                      .map((c) => getTeacherByCode(tugasState.teachers, c)?.name || `Kode ${c}`)
                      .join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
