import { useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Link2,
  Loader2,
  Plus,
  Replace,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import {
  compressQuestionImageFile,
  downloadBankSoalExcelTemplate,
  fileToBase64,
  parseSpreadsheetQuestions,
  type CompressedQuestionPhoto,
} from '../../lib/bankSoalImport';
import { MENU_THEMES } from '../../lib/menuColors';
import type {
  BankSoalOptionKey,
  BankSoalPresetId,
  BankSoalQuestion,
} from '../../lib/bankSoalTypes';
import { NoticeBanner } from '../ui/NoticeBanner';

export type BankSoalImportChannel = 'impor' | 'link' | 'foto';

interface BankSoalImportPanelProps {
  channel: BankSoalImportChannel;
  onChangeChannel: (ch: BankSoalImportChannel) => void;
  selectedSubject: string;
  selectedGrade: 'X' | 'XI' | 'XII';
  selectedSemester: 'Ganjil' | 'Genap';
  presetId: BankSoalPresetId;
  presetLabel: string;
  onApplyQuestions: (
    newQuestions: BankSoalQuestion[],
    mode: 'append' | 'replace',
    publishImmediately: boolean,
  ) => Promise<void> | void;
  onClose?: () => void;
}

const OPTION_KEYS: BankSoalOptionKey[] = ['A', 'B', 'C', 'D', 'E'];

interface ExtractApiResponse {
  questions: BankSoalQuestion[];
  sourceSummary: string;
  notice?: string;
}

export function BankSoalImportPanel({
  channel,
  onChangeChannel,
  selectedSubject,
  selectedGrade,
  selectedSemester,
  presetId,
  presetLabel,
  onApplyQuestions,
  onClose,
}: BankSoalImportPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  // Mode 1: Impor File / Teks
  const [pastedText, setPastedText] = useState('');
  const [pickedFileName, setPickedFileName] = useState<string | null>(null);
  const [pendingDocx, setPendingDocx] = useState<{ name: string; base64: string } | null>(null);
  const [directSpreadsheet, setDirectSpreadsheet] = useState<{
    name: string;
    questions: BankSoalQuestion[];
    missingCount: number;
    rawTextForAi: string;
  } | null>(null);

  // Mode 2: Link Soal
  const [questionUrl, setQuestionUrl] = useState('');

  // Mode 3: Foto Soal
  const [photos, setPhotos] = useState<CompressedQuestionPhoto[]>([]);

  // Pengaturan umum ekstraksi
  const [extraHint, setExtraHint] = useState('');
  const [maxQuestions, setMaxQuestions] = useState(15);
  const [processing, setProcessing] = useState(false);
  const [applying, setApplying] = useState(false);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
  } | null>(null);

  // Hasil ekstraksi siap ditinjau
  const [extracted, setExtracted] = useState<BankSoalQuestion[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [sourceSummary, setSourceSummary] = useState('');
  const [publishAfterApply, setPublishAfterApply] = useState(false);
  const [confirmReplace, setConfirmReplace] = useState(false);

  function setPreviewResults(items: BankSoalQuestion[], summary: string, infoMsg: string) {
    setExtracted(items);
    setSelectedIds(new Set(items.map((q) => q.id)));
    setSourceSummary(summary);
    setConfirmReplace(false);
    setNotice({ variant: 'success', message: infoMsg });
  }

  function clearPreview() {
    setExtracted([]);
    setSelectedIds(new Set());
    setSourceSummary('');
    setConfirmReplace(false);
  }

  async function handleImportFilePicked(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    const file = fileList[0];
    const lower = file.name.toLowerCase();
    setNotice(null);
    setDirectSpreadsheet(null);
    setPendingDocx(null);
    setPickedFileName(file.name);

    try {
      if (lower.endsWith('.xlsx') || lower.endsWith('.xls') || lower.endsWith('.csv')) {
        const parsed = await parseSpreadsheetQuestions(file, selectedSubject, selectedSemester);
        setDirectSpreadsheet({
          name: file.name,
          questions: parsed.structuredQuestions,
          missingCount: parsed.missingKeyOrExplanationCount,
          rawTextForAi: parsed.rawTextForAi,
        });
        setPastedText(parsed.rawTextForAi);
        if (parsed.structuredQuestions.length > 0 && parsed.missingKeyOrExplanationCount === 0) {
          setNotice({
            variant: 'success',
            message: `File "${file.name}" terbaca rapi (${parsed.structuredQuestions.length} soal lengkap kunci & pembahasan). Klik "Muat Langsung Tanpa AI" atau proses lewat AI untuk merapikan.`,
          });
        } else {
          setNotice({
            variant: 'info',
            message: `File "${file.name}" terbaca (${parsed.structuredQuestions.length} baris soal). Sebagian kunci/pembahasan belum lengkap — klik "Proses & Buat Kunci Otomatis" agar dilengkapi otomatis.`,
          });
        }
      } else if (lower.endsWith('.docx')) {
        if (file.size > 4_200_000) {
          throw new Error('Ukuran file Word (.docx) maksimal 4 MB.');
        }
        const base64 = await fileToBase64(file);
        setPendingDocx({ name: file.name, base64 });
        setNotice({
          variant: 'info',
          message: `Dokumen Word "${file.name}" siap diproses. Klik tombol "Proses & Buat Kunci Otomatis" di bawah.`,
        });
      } else if (lower.endsWith('.txt') || lower.endsWith('.md') || lower.endsWith('.json')) {
        const text = await file.text();
        setPastedText(text.slice(0, 35_000));
        setNotice({
          variant: 'info',
          message: `Teks dari "${file.name}" berhasil dimuat. Klik "Proses & Buat Kunci Otomatis" di bawah.`,
        });
      } else {
        throw new Error(
          'Format file belum didukung. Gunakan file Excel (.xlsx/.csv), Word (.docx), atau teks (.txt). Untuk gambar/scan PDF, silakan unggah melalui tab Foto Soal.',
        );
      }
    } catch (err) {
      setPickedFileName(null);
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal membaca file soal.',
      });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  async function handlePhotosPicked(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setNotice(null);
    const remaining = 5 - photos.length;
    if (remaining <= 0) {
      setNotice({
        variant: 'warning',
        message: 'Maksimal 5 foto lembar soal untuk satu kali proses ekstraksi.',
      });
      return;
    }
    const picked = Array.from(fileList).slice(0, remaining);
    try {
      const processed = await Promise.all(picked.map(compressQuestionImageFile));
      setPhotos((prev) => [...prev, ...processed]);
      setNotice({
        variant: 'info',
        message: `${processed.length} foto berhasil disiapkan. Klik "Baca Foto & Buat Kunci Otomatis" untuk mengekstrak soal, kunci, dan pembahasannya.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memproses foto soal.',
      });
    } finally {
      if (cameraInputRef.current) cameraInputRef.current.value = '';
      if (galleryInputRef.current) galleryInputRef.current.value = '';
    }
  }

  function handleLoadDirectSpreadsheet() {
    if (!directSpreadsheet || directSpreadsheet.questions.length === 0) return;
    setPreviewResults(
      directSpreadsheet.questions,
      `Impor langsung dari "${directSpreadsheet.name}" (${directSpreadsheet.questions.length} butir soal).`,
      `${directSpreadsheet.questions.length} butir soal dari Excel/CSV siap ditinjau dan dimasukkan ke paket ${presetLabel}.`,
    );
  }

  async function handleExtractFromServer() {
    setNotice(null);
    setProcessing(true);

    try {
      let body: Record<string, unknown>;
      if (channel === 'impor') {
        if (pendingDocx) {
          body = {
            mode: 'docx',
            docxBase64: pendingDocx.base64,
            sourceName: pendingDocx.name,
          };
        } else {
          const textToSend = pastedText.trim();
          if (textToSend.length < 10) {
            setNotice({
              variant: 'warning',
              message: 'Unggah file soal (.xlsx/.csv/.docx/.txt) atau tempelkan teks soal terlebih dahulu.',
            });
            setProcessing(false);
            return;
          }
          body = {
            mode: 'text',
            rawText: textToSend,
            sourceName: pickedFileName || 'Teks Soal Ditempel',
          };
        }
      } else if (channel === 'link') {
        const trimmedUrl = questionUrl.trim();
        if (!trimmedUrl || !/^https?:\/\//i.test(trimmedUrl)) {
          setNotice({
            variant: 'warning',
            message: 'Masukkan link soal yang valid (diawali https:// atau http://).',
          });
          setProcessing(false);
          return;
        }
        body = {
          mode: 'url',
          url: trimmedUrl,
        };
      } else {
        if (photos.length === 0) {
          setNotice({
            variant: 'warning',
            message: 'Ambil foto melalui kamera atau pilih minimal 1 foto lembar soal dari galeri.',
          });
          setProcessing(false);
          return;
        }
        body = {
          mode: 'photo',
          images: photos.map((p) => ({
            mimeType: p.mimeType,
            dataBase64: p.dataBase64,
          })),
        };
      }

      const res = await apiFetch<ExtractApiResponse>('/api/bank-soal/extract', {
        method: 'POST',
        body: JSON.stringify({
          ...body,
          subjectName: selectedSubject,
          gradeLevel: selectedGrade,
          presetId,
          presetLabel,
          semester: selectedSemester,
          extraHint: extraHint.trim() || undefined,
          maxQuestions: Math.max(1, Math.min(40, maxQuestions || 15)),
        }),
      });

      setPreviewResults(
        res.questions,
        res.sourceSummary,
        `Berhasil mengekstrak ${res.questions.length} butir soal lengkap dengan kunci jawaban dan pembahasan otomatis! Periksa hasil di bawah lalu klik Tambahkan/Ganti.`,
      );
    } catch (err) {
      setNotice({
        variant: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Gagal mengekstrak soal otomatis. Periksa koneksi atau format sumber Anda.',
      });
    } finally {
      setProcessing(false);
    }
  }

  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleSelectAll() {
    if (selectedIds.size === extracted.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(extracted.map((q) => q.id)));
    }
  }

  function updateExtractedItem(id: string, patch: Partial<BankSoalQuestion>) {
    setExtracted((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  }

  async function handleCommit(mode: 'append' | 'replace') {
    const chosen = extracted.filter((q) => selectedIds.has(q.id));
    if (chosen.length === 0) {
      setNotice({ variant: 'warning', message: 'Centang minimal 1 butir soal untuk dimasukkan ke paket.' });
      return;
    }
    setApplying(true);
    try {
      await onApplyQuestions(chosen, mode, publishAfterApply);
      clearPreview();
      setPastedText('');
      setPendingDocx(null);
      setPickedFileName(null);
      setDirectSpreadsheet(null);
      setQuestionUrl('');
      setPhotos([]);
      setConfirmReplace(false);
    } finally {
      setApplying(false);
    }
  }

  const chosenCount = extracted.filter((q) => selectedIds.has(q.id)).length;
  const chosenPgCount = extracted.filter((q) => selectedIds.has(q.id) && q.type === 'PG').length;
  const chosenUraianCount = extracted.filter((q) => selectedIds.has(q.id) && q.type === 'Uraian').length;

  return (
    <div className="rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50/70 via-white to-emerald-50/50 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-md bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Buat Soal Otomatis · Kunci &amp; Pembahasan Instan</span>
          </div>
          <h4 className="mt-1.5 text-sm font-bold text-navy-900 sm:text-base">
            Tambah Soal ke Paket “{presetLabel}” — {selectedSubject}
          </h4>
          <p className="text-xs text-slate-600">
            Pilih sumber soal lewat <strong>Impor File/Teks</strong>, <strong>Link Soal</strong>, atau <strong>Foto Soal</strong>.
            Sistem otomatis menyusun bentuk soal, kunci jawaban, pembahasan, jawaban ideal, dan rubrik penilaiannya.
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-200 bg-white p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
            title="Tutup panel impor otomatis"
          >
            <X className="h-4 w-4" />
          </button>
        )}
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
              Excel, CSV, Word, TXT, atau tempel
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
            <p className="text-xs font-bold leading-tight">2. Link Soal (URL)</p>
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
            <p className="text-xs font-bold leading-tight">3. Foto Soal (Kamera)</p>
            <p className={`text-[10px] ${channel === 'foto' ? 'text-white/90' : 'opacity-80'}`}>
              Foto lembar LKS / buku / catatan
            </p>
          </div>
        </button>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* Form Sesuai Jalur Aktif */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3.5">
        {channel === 'impor' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv,.docx,.txt,.md"
                  onChange={(e) => void handleImportFilePicked(e.target.files)}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>Pilih File Soal (.xlsx / .csv / .docx / .txt)</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadBankSoalExcelTemplate(selectedSubject, presetLabel)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh Template Excel</span>
                </button>
              </div>
              {pickedFileName && (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                  <FileText className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="max-w-[200px] truncate">{pickedFileName}</span>
                </span>
              )}
            </div>

            {pendingDocx && (
              <div className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-900 flex items-center justify-between gap-2">
                <span>
                  Dokumen Word <strong>{pendingDocx.name}</strong> siap diekstrak menjadi soal, kunci, dan pembahasan otomatis.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPendingDocx(null);
                    setPickedFileName(null);
                  }}
                  className="text-sky-700 hover:underline font-semibold cursor-pointer shrink-0"
                >
                  Batalkan
                </button>
              </div>
            )}

            {!pendingDocx && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Atau Tempel Teks Soal Langsung (dari Word / WhatsApp / PDF / Google Forms)
                </label>
                <textarea
                  rows={5}
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Contoh:&#10;1. Nilai dari 2x + 5 = 15 adalah ...&#10;A. 3  B. 4  C. 5  D. 6  E. 7&#10;&#10;2. Jelaskan perbedaan utama mitosis dan meiosis!"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3 py-2 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            )}

            {directSpreadsheet && directSpreadsheet.questions.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                <span>
                  Terdeteksi <strong>{directSpreadsheet.questions.length} baris soal</strong> dari Excel/CSV
                  {directSpreadsheet.missingCount > 0
                    ? ` (${directSpreadsheet.missingCount} soal belum lengkap kunci/pembahasan — disarankan klik tombol otomatis di bawah).`
                    : ' (kunci & pembahasan sudah lengkap!).'}
                </span>
                <button
                  type="button"
                  onClick={handleLoadDirectSpreadsheet}
                  className="rounded-md bg-emerald-700 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-800 cursor-pointer shrink-0"
                >
                  Muat Langsung Tanpa AI
                </button>
              </div>
            )}
          </div>
        )}

        {channel === 'link' && (
          <div className="space-y-2.5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Masukkan Link Soal / Dokumen / Artikel Materi (Publik)
              </label>
              <input
                type="url"
                value={questionUrl}
                onChange={(e) => setQuestionUrl(e.target.value)}
                placeholder="https://docs.google.com/document/d/... atau https://contoh.sch.id/soal-latihan"
                className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3 py-2 text-xs focus:border-sky-500 focus:bg-white focus:outline-none"
              />
            </div>
            <p className="rounded-md border border-sky-200 bg-sky-50 px-3 py-2 text-[11px] text-sky-900">
              Mendukung link <strong>Google Docs</strong>, <strong>Google Sheets</strong>, <strong>Google Drive</strong>, dan halaman web artikel/bank soal yang aksesnya publik (<em>&ldquo;Siapa saja yang memiliki link&rdquo;</em>). Jika link berupa daftar soal, sistem mengekstrak soalnya; jika berupa materi bacaan, sistem membuatkan soal otomatis lengkap dengan kunci dan pembahasan.
            </p>
          </div>
        )}

        {channel === 'foto' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => void handlePhotosPicked(e.target.files)}
                className="hidden"
              />
              <input
                ref={galleryInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={(e) => void handlePhotosPicked(e.target.files)}
                className="hidden"
              />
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
                <span>Pilih dari Galeri ({photos.length}/5 foto)</span>
              </button>
            </div>

            {photos.length === 0 ? (
              <div className="rounded-lg border border-dashed border-violet-300 bg-violet-50/40 px-4 py-6 text-center text-xs text-slate-600">
                Foto lembar soal cetak, LKS, papan tulis, atau tulisan tangan (maksimal 5 halaman). Pastikan pencahayaan terang agar angka dan pilihan jawaban terbaca jelas.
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
                      title="Hapus foto"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                    <p className="truncate px-2 py-1 text-[10px] font-semibold text-slate-700">
                      Hal. {idx + 1} · {p.sizeKb} KB
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Opsi Tambahan & Tombol Eksekusi */}
        <div className="grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-12 items-end">
          <div className="sm:col-span-6">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              Catatan Guru (Opsional)
            </label>
            <input
              value={extraHint}
              onChange={(e) => setExtraHint(e.target.value)}
              placeholder="Contoh: Ambil nomor 1–10 saja, atau ubah jadi soal HOTS..."
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              Maks. Soal
            </label>
            <input
              type="number"
              min={1}
              max={40}
              value={maxQuestions}
              onChange={(e) => setMaxQuestions(Number(e.target.value) || 15)}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono"
            />
          </div>
          <div className="sm:col-span-4">
            <button
              type="button"
              disabled={processing}
              onClick={() => void handleExtractFromServer()}
              className={`w-full inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white shadow-sm disabled:opacity-60 cursor-pointer ${
                channel === 'impor'
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : channel === 'link'
                    ? 'bg-sky-600 hover:bg-sky-700'
                    : 'bg-violet-600 hover:bg-violet-700'
              }`}
            >
              {processing ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Memproses &amp; Menyusun Kunci...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {channel === 'foto'
                      ? 'Baca Foto & Buat Kunci Otomatis'
                      : channel === 'link'
                        ? 'Ambil Link & Buat Kunci Otomatis'
                        : 'Proses & Buat Kunci Otomatis'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Pratinjau & Konfirmasi Hasil Ekstraksi */}
      {extracted.length > 0 && (
        <div className="rounded-xl border-2 border-emerald-300 bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <div>
              <h5 className="text-sm font-bold text-emerald-900 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Pratinjau Hasil Ekstraksi ({chosenCount}/{extracted.length} Dipilih)</span>
              </h5>
              <p className="text-[11px] text-slate-600">
                {sourceSummary} · PG: <strong>{chosenPgCount}</strong>, Uraian: <strong>{chosenUraianCount}</strong>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleSelectAll}
                className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                {selectedIds.size === extracted.length ? 'Batalkan Semua' : 'Pilih Semua'}
              </button>
              <button
                type="button"
                onClick={clearPreview}
                className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
              >
                Buang Hasil
              </button>
            </div>
          </div>

          <div className="max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
            {extracted.map((q, idx) => {
              const checked = selectedIds.has(q.id);
              return (
                <div
                  key={q.id}
                  className={`rounded-lg border p-3 space-y-2 transition-colors ${
                    checked ? 'border-emerald-300 bg-emerald-50/25' : 'border-slate-200 bg-slate-50 opacity-65'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2 text-xs font-bold text-navy-900 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSelect(q.id)}
                        className="rounded border-slate-300"
                      />
                      <span>Soal {idx + 1}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          q.type === 'PG' ? 'bg-blue-100 text-blue-800' : 'bg-violet-100 text-violet-800'
                        }`}
                      >
                        {q.type === 'PG' ? 'Pilihan Ganda' : 'Uraian'}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          q.difficulty === 'Mudah'
                            ? 'bg-emerald-100 text-emerald-800'
                            : q.difficulty === 'Sedang'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {q.difficulty}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-700">
                        {q.topic}
                      </span>
                    </label>
                    {q.type === 'PG' && (
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-semibold text-slate-600">Kunci:</span>
                        <select
                          value={q.correctAnswer || 'A'}
                          onChange={(e) =>
                            updateExtractedItem(q.id, { correctAnswer: e.target.value as BankSoalOptionKey })
                          }
                          className="rounded border border-emerald-400 bg-white px-2 py-0.5 text-xs font-bold text-emerald-800"
                        >
                          {OPTION_KEYS.map((k) => (
                            <option key={k} value={k}>
                              {k}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  <textarea
                    rows={2}
                    value={q.questionText}
                    onChange={(e) => updateExtractedItem(q.id, { questionText: e.target.value })}
                    className="w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                  />

                  {q.type === 'PG' && q.options && (
                    <div className="grid gap-1 sm:grid-cols-2">
                      {q.options.map((opt) => (
                        <div
                          key={opt.key}
                          className={`rounded border px-2 py-1 text-[11px] ${
                            q.correctAnswer === opt.key
                              ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-900'
                              : 'border-slate-200 bg-white text-slate-700'
                          }`}
                        >
                          <strong>{opt.key}.</strong> {opt.text}
                          {q.correctAnswer === opt.key && (
                            <span className="ml-1.5 text-[10px] font-bold text-emerald-700">✓ Kunci</span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {q.type === 'PG' ? (
                    <div className="rounded border border-amber-200 bg-amber-50/60 p-2 space-y-1">
                      <label className="block text-[10px] font-bold text-amber-900">
                        Pembahasan Otomatis (dapat diedit):
                      </label>
                      <input
                        value={q.explanation || ''}
                        onChange={(e) => updateExtractedItem(q.id, { explanation: e.target.value })}
                        className="w-full rounded border border-amber-200 bg-white px-2 py-1 text-[11px]"
                      />
                    </div>
                  ) : (
                    <div className="grid gap-2 sm:grid-cols-2 rounded border border-violet-200 bg-violet-50/60 p-2">
                      <div>
                        <label className="block text-[10px] font-bold text-violet-900">
                          Jawaban Ideal Otomatis:
                        </label>
                        <textarea
                          rows={2}
                          value={q.modelAnswer || ''}
                          onChange={(e) => updateExtractedItem(q.id, { modelAnswer: e.target.value })}
                          className="w-full rounded border border-violet-200 bg-white px-2 py-1 text-[11px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-violet-900">
                          Rubrik Penilaian Otomatis:
                        </label>
                        <textarea
                          rows={2}
                          value={q.rubric || ''}
                          onChange={(e) => updateExtractedItem(q.id, { rubric: e.target.value })}
                          className="w-full rounded border border-violet-200 bg-white px-2 py-1 text-[11px]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={publishAfterApply}
                onChange={(e) => setPublishAfterApply(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span>Langsung publikasikan ke Ruang Murid setelah disimpan</span>
            </label>

            <div className="flex flex-wrap items-center gap-2">
              {confirmReplace ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={applying}
                    onClick={() => void handleCommit('replace')}
                    className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
                  >
                    Ya, Ganti Isi Paket
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReplace(false)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={applying || chosenCount === 0}
                  onClick={() => setConfirmReplace(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-50 cursor-pointer"
                >
                  <Replace className="h-3.5 w-3.5" />
                  <span>Ganti Seluruh Isi Paket</span>
                </button>
              )}

              <button
                type="button"
                disabled={applying || chosenCount === 0}
                onClick={() => void handleCommit('append')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
              >
                {applying ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
                <span>Tambahkan {chosenCount} Soal ke Paket</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
