import { useRef, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  Camera,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Hammer,
  Image as ImageIcon,
  Link2,
  Loader2,
  Plus,
  Presentation,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import {
  compressQuestionImageFile,
  fileToBase64,
  type CompressedQuestionPhoto,
} from '../../lib/bankSoalImport';
import { MENU_THEMES } from '../../lib/menuColors';
import type {
  TugasKelompokCategory,
  TugasKelompokTask,
} from '../../lib/tugasKelompokTypes';
import { NoticeBanner } from '../ui/NoticeBanner';

export type TugasImportChannel = 'impor' | 'link' | 'foto';

interface TugasKelompokImportPanelProps {
  channel: TugasImportChannel;
  onChangeChannel: (ch: TugasImportChannel) => void;
  selectedSubject: string;
  selectedGrade: 'X' | 'XI' | 'XII';
  selectedSemester: 'Ganjil' | 'Genap';
  onSaveTask: (task: TugasKelompokTask, publishImmediately: boolean) => Promise<void> | void;
  onClose?: () => void;
}

export function TugasKelompokImportPanel({
  channel,
  onChangeChannel,
  selectedSubject,
  selectedGrade,
  selectedSemester,
  onSaveTask,
  onClose,
}: TugasKelompokImportPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  const [category, setCategory] = useState<TugasKelompokCategory>('proyek_praktik');
  const [pastedText, setPastedText] = useState('');
  const [pickedFileName, setPickedFileName] = useState<string | null>(null);
  const [pendingDocx, setPendingDocx] = useState<{ name: string; base64: string } | null>(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [photos, setPhotos] = useState<CompressedQuestionPhoto[]>([]);
  const [extraHint, setExtraHint] = useState('');

  const [processing, setProcessing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [publishAfterSave, setPublishAfterSave] = useState(false);
  const [preview, setPreview] = useState<TugasKelompokTask | null>(null);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
  } | null>(null);

  async function handleFilePicked(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    const file = fileList[0];
    const lower = file.name.toLowerCase();
    setNotice(null);
    setPendingDocx(null);
    setPickedFileName(file.name);

    try {
      if (lower.endsWith('.docx')) {
        if (file.size > 4_200_000) throw new Error('Ukuran file Word (.docx) maksimal 4 MB.');
        const base64 = await fileToBase64(file);
        setPendingDocx({ name: file.name, base64 });
        setNotice({ variant: 'info', message: `File Word "${file.name}" siap diolah menjadi panduan tugas kelompok.` });
      } else if (lower.endsWith('.xlsx') || lower.endsWith('.xls') || lower.endsWith('.csv')) {
        const buffer = await file.arrayBuffer();
        const wb = XLSX.read(buffer, { type: 'array' });
        const sheetName = wb.SheetNames[0];
        if (!sheetName) throw new Error('File Excel/CSV tidak memiliki lembar kerja.');
        const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets[sheetName], { defval: '' });
        const text = rows
          .slice(0, 60)
          .map((row, idx) => {
            const parts = Object.entries(row)
              .filter(([, v]) => String(v ?? '').trim().length > 0)
              .map(([k, v]) => `${k}: ${String(v).trim()}`);
            return `Baris ${idx + 1}: ${parts.join(' | ')}`;
          })
          .join('\n')
          .slice(0, 32_000);
        setPastedText(text);
        setNotice({ variant: 'info', message: `File "${file.name}" berhasil dibaca. Klik tombol olah otomatis di bawah.` });
      } else if (lower.endsWith('.txt') || lower.endsWith('.md')) {
        setPastedText((await file.text()).slice(0, 34_000));
        setNotice({ variant: 'info', message: `Teks "${file.name}" berhasil dimuat. Klik tombol olah otomatis di bawah.` });
      } else {
        throw new Error('Gunakan file .docx, .xlsx/.csv, atau .txt/.md. Untuk gambar/scan PDF, gunakan tab Foto.');
      }
    } catch (err) {
      setPickedFileName(null);
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal membaca file.' });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  async function handlePhotosPicked(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setNotice(null);
    const remaining = 5 - photos.length;
    if (remaining <= 0) {
      setNotice({ variant: 'warning', message: 'Maksimal 5 foto lembar tugas atau buku.' });
      return;
    }
    try {
      const processed = await Promise.all(Array.from(fileList).slice(0, remaining).map(compressQuestionImageFile));
      setPhotos((prev) => [...prev, ...processed]);
      setNotice({ variant: 'info', message: `${processed.length} foto siap dibaca dan diubah menjadi Tugas Kelompok.` });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memproses foto.' });
    } finally {
      if (cameraInputRef.current) cameraInputRef.current.value = '';
      if (galleryInputRef.current) galleryInputRef.current.value = '';
    }
  }

  async function handleExtract() {
    setNotice(null);
    setProcessing(true);

    try {
      let body: Record<string, unknown>;
      if (channel === 'impor') {
        if (pendingDocx) {
          body = { mode: 'docx', docxBase64: pendingDocx.base64, sourceName: pendingDocx.name };
        } else {
          if (pastedText.trim().length < 15) {
            setNotice({ variant: 'warning', message: 'Unggah file atau tempelkan teks panduan/materi tugas terlebih dahulu.' });
            setProcessing(false);
            return;
          }
          body = { mode: 'text', rawText: pastedText.trim(), sourceName: pickedFileName || 'Teks Panduan Tugas' };
        }
      } else if (channel === 'link') {
        if (!sourceUrl.trim() || !/^https?:\/\//i.test(sourceUrl.trim())) {
          setNotice({ variant: 'warning', message: 'Masukkan link tugas/materi yang valid (diawali https:// atau http://).' });
          setProcessing(false);
          return;
        }
        body = { mode: 'url', url: sourceUrl.trim() };
      } else {
        if (photos.length === 0) {
          setNotice({ variant: 'warning', message: 'Ambil foto kamera atau pilih minimal 1 foto dari galeri.' });
          setProcessing(false);
          return;
        }
        body = { mode: 'photo', images: photos.map((p) => ({ mimeType: p.mimeType, dataBase64: p.dataBase64 })) };
      }

      const res = await apiFetch<{ task: TugasKelompokTask; notice?: string }>('/api/tugas-kelompok/extract', {
        method: 'POST',
        body: JSON.stringify({
          ...body,
          category,
          subjectName: selectedSubject,
          gradeLevel: selectedGrade,
          semester: selectedSemester,
          extraHint: extraHint.trim() || undefined,
        }),
      });

      setPreview(res.task);
      setNotice({
        variant: 'success',
        message: `${res.task.categoryLabel} berhasil disusun otomatis! Silakan periksa singkat lalu simpan ke daftar.`,
      });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyusun tugas kelompok otomatis.' });
    } finally {
      setProcessing(false);
    }
  }

  async function handleCommit() {
    if (!preview) return;
    setSaving(true);
    try {
      await onSaveTask(preview, publishAfterSave);
      setPreview(null);
      setPastedText('');
      setPendingDocx(null);
      setPickedFileName(null);
      setSourceUrl('');
      setPhotos([]);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-xl border border-orange-200 bg-gradient-to-br from-orange-50/70 via-white to-sky-50/60 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-md bg-orange-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Buat Tugas Kelompok Otomatis · Proyek/Praktik &amp; Presentasi</span>
          </div>
          <h4 className="mt-1.5 text-sm font-bold text-navy-900 sm:text-base">
            Olah Otomatis Jadi Panduan Tugas Kelompok — {selectedSubject} (Kelas {selectedGrade})
          </h4>
          <p className="text-xs text-slate-600">
            Pilih jenis tugas (<strong>Proyek / Praktik</strong> atau <strong>Presentasi</strong>), lalu masukkan sumber melalui{' '}
            <strong>Impor File/Teks</strong>, <strong>Link</strong>, atau <strong>Foto</strong>.
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-200 bg-white p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Pilihan Jenis Tugas Kelompok */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-700 mr-1">Bentuk Tugas:</span>
        <button
          type="button"
          onClick={() => setCategory('proyek_praktik')}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold cursor-pointer ${
            category === 'proyek_praktik' ? MENU_THEMES.orange.active : MENU_THEMES.orange.inactive
          }`}
        >
          <Hammer className="h-3.5 w-3.5" />
          <span>Tugas Proyek / Praktik</span>
        </button>
        <button
          type="button"
          onClick={() => setCategory('presentasi')}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold cursor-pointer ${
            category === 'presentasi' ? MENU_THEMES.indigo.active : MENU_THEMES.indigo.inactive
          }`}
        >
          <Presentation className="h-3.5 w-3.5" />
          <span>Tugas Presentasi</span>
        </button>
      </div>

      {/* 3 Jalur Input Warna-Warni */}
      <div className="grid gap-2 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onChangeChannel('impor')}
          className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
            channel === 'impor' ? MENU_THEMES.emerald.active : MENU_THEMES.emerald.inactive
          }`}
        >
          <FileSpreadsheet className="h-5 w-5 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-bold leading-tight">1. Impor File / Teks</p>
            <p className={`text-[10px] ${channel === 'impor' ? 'text-white/90' : 'opacity-80'}`}>
              Word, Excel, CSV, TXT, tempel
            </p>
          </div>
        </button>
        <button
          type="button"
          onClick={() => onChangeChannel('link')}
          className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
            channel === 'link' ? MENU_THEMES.sky.active : MENU_THEMES.sky.inactive
          }`}
        >
          <Link2 className="h-5 w-5 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-bold leading-tight">2. Link Tugas / Materi</p>
            <p className={`text-[10px] ${channel === 'link' ? 'text-white/90' : 'opacity-80'}`}>
              Google Docs, Sheets, Drive, Web
            </p>
          </div>
        </button>
        <button
          type="button"
          onClick={() => onChangeChannel('foto')}
          className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
            channel === 'foto' ? MENU_THEMES.violet.active : MENU_THEMES.violet.inactive
          }`}
        >
          <Camera className="h-5 w-5 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-bold leading-tight">3. Foto Lembar / Buku</p>
            <p className={`text-[10px] ${channel === 'foto' ? 'text-white/90' : 'opacity-80'}`}>
              Kamera HP atau unggah galeri
            </p>
          </div>
        </button>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3.5">
        {channel === 'impor' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".docx,.xlsx,.xls,.csv,.txt,.md"
                onChange={(e) => void handleFilePicked(e.target.files)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Pilih File (.docx / .xlsx / .csv / .txt)</span>
              </button>
              {pickedFileName && (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                  <FileText className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="max-w-[220px] truncate">{pickedFileName}</span>
                </span>
              )}
            </div>

            {pendingDocx ? (
              <div className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-900 flex items-center justify-between gap-2">
                <span>Dokumen Word <strong>{pendingDocx.name}</strong> siap diubah menjadi panduan tugas kelompok.</span>
                <button
                  type="button"
                  onClick={() => {
                    setPendingDocx(null);
                    setPickedFileName(null);
                  }}
                  className="font-semibold text-sky-700 hover:underline cursor-pointer shrink-0"
                >
                  Batalkan
                </button>
              </div>
            ) : (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Atau Tempel Teks Panduan / Topik / Soal Praktik
                </label>
                <textarea
                  rows={4}
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Tempel instruksi tugas, topik materi, atau daftar soal praktik di sini..."
                  className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3 py-2 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            )}
          </div>
        )}

        {channel === 'link' && (
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700">
              Link Tugas / Dokumen / Artikel Materi (Akses Publik)
            </label>
            <input
              type="url"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://docs.google.com/document/d/... atau tautan web materi"
              className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3 py-2 text-xs focus:border-sky-500 focus:bg-white focus:outline-none"
            />
            <p className="rounded-md border border-sky-200 bg-sky-50 px-3 py-2 text-[11px] text-sky-900">
              Mendukung link publik <strong>Google Docs, Sheets, Drive</strong> dan halaman web edukasi. Sistem otomatis menyusun tujuan, alat/bahan, langkah kerja, pembagian peran, dan rubrik penilaian berbobot 100%.
            </p>
          </div>
        )}

        {channel === 'foto' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" onChange={(e) => void handlePhotosPicked(e.target.files)} className="hidden" />
              <input ref={galleryInputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => void handlePhotosPicked(e.target.files)} className="hidden" />
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md bg-violet-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-violet-700 cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Ambil Foto dari Kamera</span>
              </button>
              <button
                type="button"
                onClick={() => galleryInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md border border-violet-300 bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-800 hover:bg-violet-100 cursor-pointer"
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>Pilih dari Galeri ({photos.length}/5)</span>
              </button>
            </div>
            {photos.length === 0 ? (
              <div className="rounded-lg border border-dashed border-violet-300 bg-violet-50/40 px-4 py-6 text-center text-xs text-slate-600">
                Foto lembar LKPD, papan tulis, catatan proyek, atau halaman buku (maks. 5 foto). Sistem otomatis mengubahnya menjadi panduan tugas kelompok lengkap.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
                {photos.map((p, idx) => (
                  <div key={p.id} className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                    <img src={p.previewUrl} alt={p.name} className="h-28 w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotos((prev) => prev.filter((item) => item.id !== p.id))}
                      className="absolute right-1 top-1 rounded-full bg-rose-600 p-1 text-white shadow hover:bg-rose-700 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                    <p className="truncate px-2 py-1 text-[10px] font-semibold text-slate-700">Hal. {idx + 1} · {p.sizeKb} KB</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-12 items-end">
          <div className="sm:col-span-8">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Catatan Guru (Opsional)</label>
            <input
              value={extraHint}
              onChange={(e) => setExtraHint(e.target.value)}
              placeholder="Contoh: Gunakan alat sederhana di sekolah, durasi 1 minggu, kelompok 6 siswa..."
              className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-4">
            <button
              type="button"
              disabled={processing}
              onClick={() => void handleExtract()}
              className={`w-full inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white shadow-sm disabled:opacity-60 cursor-pointer ${
                category === 'proyek_praktik' ? 'bg-orange-600 hover:bg-orange-700' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {processing ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Menyusun Panduan Tugas...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Jadikan {category === 'proyek_praktik' ? 'Proyek/Praktik' : 'Presentasi'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {preview && (
        <div className="rounded-xl border-2 border-emerald-300 bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h5 className="text-sm font-bold text-emerald-900 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Pratinjau {preview.categoryLabel}</span>
            </h5>
            <button
              type="button"
              onClick={() => setPreview(null)}
              className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 cursor-pointer"
            >
              Buang Pratinjau
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">Judul Tugas</label>
              <input
                value={preview.title}
                onChange={(e) => setPreview({ ...preview, title: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-bold text-navy-900"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">Kategori</label>
              <select
                value={preview.category}
                onChange={(e) => {
                  const cat = e.target.value as TugasKelompokCategory;
                  setPreview({
                    ...preview,
                    category: cat,
                    categoryLabel: cat === 'proyek_praktik' ? 'Tugas Proyek / Praktik' : 'Tugas Presentasi',
                  });
                }}
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              >
                <option value="proyek_praktik">Tugas Proyek / Praktik</option>
                <option value="presentasi">Tugas Presentasi</option>
              </select>
            </div>
            <div className="sm:col-span-3">
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">Durasi</label>
              <input
                value={preview.durationLabel}
                onChange={(e) => setPreview({ ...preview, durationLabel: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>

          <p className="text-xs text-slate-700"><strong>Tujuan:</strong> {preview.objective}</p>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1 text-xs">
            <p className="font-bold text-navy-900">Langkah Kerja ({preview.steps.length} tahap):</p>
            <ol className="list-decimal pl-5 space-y-0.5 text-slate-700">
              {preview.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
          </div>
          <p className="text-xs text-slate-700"><strong>Hasil Akhir:</strong> {preview.deliverable}</p>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={publishAfterSave}
                onChange={(e) => setPublishAfterSave(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span>Langsung publikasikan ke Ruang Murid</span>
            </label>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleCommit()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
              <span>Simpan Tugas Kelompok</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
