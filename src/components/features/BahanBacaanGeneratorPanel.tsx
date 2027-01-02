import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  Pencil,
  RefreshCw,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY } from '../../lib/constants';
import { formatBahanAjarForExport } from '../../lib/bahanAjarLibrary';
import { publishBahanAjar, unpublishBahanAjar } from '../../lib/bahanAjarStore';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';
import type {
  BahanAjarIllustrationPalette,
  BahanAjarModule,
} from '../../lib/bahanAjarTypes';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { PkwuBookReaderView } from '../ui/PkwuBookReaderView';

interface BahanBacaanGeneratorPanelProps {
  selectedSubject: string;
  selectedGrade: 'X' | 'XI' | 'XII';
  selectedClass: string;
  selectedSemester: 'Ganjil' | 'Genap';
  defaultChapter?: string;
  user: AuthUser | null;
  onOpenLogin: () => void;
  onPublished?: () => void;
}

const PALETTE_OPTIONS: Array<{
  id: 'auto' | BahanAjarIllustrationPalette;
  label: string;
  swatch: string;
}> = [
  { id: 'auto', label: 'Otomatis sesuai topik', swatch: 'bg-gradient-to-r from-teal-500 via-indigo-500 to-amber-500' },
  { id: 'emerald', label: 'Hijau Zamrud', swatch: 'bg-emerald-600' },
  { id: 'teal', label: 'Toska', swatch: 'bg-teal-600' },
  { id: 'blue', label: 'Biru Langit', swatch: 'bg-blue-600' },
  { id: 'indigo', label: 'Indigo', swatch: 'bg-indigo-600' },
  { id: 'purple', label: 'Ungu', swatch: 'bg-purple-600' },
  { id: 'rose', label: 'Merah Mawar', swatch: 'bg-rose-600' },
  { id: 'amber', label: 'Kuning Amber', swatch: 'bg-amber-600' },
  { id: 'orange', label: 'Oranye', swatch: 'bg-orange-600' },
  { id: 'cyan', label: 'Sian', swatch: 'bg-cyan-600' },
  { id: 'slate', label: 'Abu Elegan', swatch: 'bg-slate-600' },
];

export function BahanBacaanGeneratorPanel({
  selectedSubject,
  selectedGrade,
  selectedClass,
  selectedSemester,
  defaultChapter = 'Bab 1',
  user,
  onOpenLogin,
  onPublished,
}: BahanBacaanGeneratorPanelProps) {
  const [chapterLabel, setChapterLabel] = useState(defaultChapter || 'Bab 1');
  const [topic, setTopic] = useState('');
  const [extraNotes, setExtraNotes] = useState('');
  const [sectionCount, setSectionCount] = useState(4);
  const [estimatedMinutes, setEstimatedMinutes] = useState(40);
  const [preferredPalette, setPreferredPalette] = useState<'auto' | BahanAjarIllustrationPalette>('auto');
  const [targetClass, setTargetClass] = useState('Semua Kelas');

  const [generating, setGenerating] = useState(false);
  const [generatedBook, setGeneratedBook] = useState<BahanAjarModule | null>(null);
  const [showPreview, setShowPreview] = useState(true);
  const [showQuickEdit, setShowQuickEdit] = useState(false);

  const [publishing, setPublishing] = useState(false);
  const [publishedId, setPublishedId] = useState<string | null>(null);
  const [confirmUnpublish, setConfirmUnpublish] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (defaultChapter && defaultChapter.trim()) {
      setChapterLabel(defaultChapter.trim());
    }
  }, [defaultChapter]);

  async function handleGenerate(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const cleanTopic = topic.trim();
    if (cleanTopic.length < 3) {
      setNotice({
        variant: 'warning',
        message: 'Tuliskan topik atau judul bahan bacaan yang ingin dibuat terlebih dahulu (minimal 3 karakter).',
      });
      return;
    }

    setGenerating(true);
    setNotice(null);
    setConfirmUnpublish(false);
    setConfirmDelete(false);

    try {
      const res = await apiFetch<{ data: BahanAjarModule; message?: string }>('/api/bahan-bacaan/generate', {
        method: 'POST',
        body: JSON.stringify({
          subjectName: selectedSubject,
          gradeLevel: selectedGrade,
          semester: selectedSemester,
          chapterLabel: chapterLabel.trim() || 'Bab 1',
          topic: cleanTopic,
          extraNotes: extraNotes.trim() || undefined,
          sectionCount,
          estimatedMinutes,
          preferredPalette,
        }),
      });

      setGeneratedBook(res.data);
      setPublishedId(null);
      setShowPreview(true);
      setShowQuickEdit(false);
      setNotice({
        variant: 'success',
        message:
          res.message ||
          'Bahan bacaan siswa bergambar berhasil dibuat. Periksa hasilnya di bawah, lalu unduh atau publikasikan ke Ruang Murid.',
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal membuat bahan bacaan siswa bergambar.',
      });
    } finally {
      setGenerating(false);
    }
  }

  function handleDownload(kind: 'pdf' | 'word') {
    if (!generatedBook) return;
    const content = formatBahanAjarForExport(generatedBook, {
      gradeLevel: selectedGrade,
      academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
      teacherName: user?.fullName,
      teacherNip: user?.nip || undefined,
    });
    const docTitle = `Bahan Bacaan - ${generatedBook.subjectName} - ${generatedBook.title}`;
    const subtitle = `SMAN 2 Buay Bahuga · Kelas ${selectedGrade} · Semester ${generatedBook.semester} · ${SCHOOL_IDENTITY.defaultAcademicYear}`;
    const meta = {
      teacherName: user?.fullName,
      teacherNip: user?.nip || undefined,
    };
    if (kind === 'word') {
      void exportDocumentToWord(docTitle, subtitle, content, meta);
    } else {
      exportDocumentToPdf(docTitle, subtitle, content, meta);
    }
    setNotice({
      variant: 'success',
      message: `Dokumen ${kind.toUpperCase()} "${generatedBook.title}" berhasil disiapkan untuk diunduh.`,
    });
  }

  async function handlePublishToStudents() {
    if (!generatedBook) return;
    if (!user) {
      setNotice({
        variant: 'warning',
        message: 'Silakan masuk menggunakan akun Guru terlebih dahulu untuk mempublikasikan buku ke Ruang Murid.',
      });
      onOpenLogin();
      return;
    }

    setPublishing(true);
    setNotice(null);
    setConfirmUnpublish(false);
    try {
      const result = await publishBahanAjar({
        ...generatedBook,
        id: publishedId || generatedBook.id,
        gradeLevel: selectedGrade,
        targetClass: targetClass || 'Semua Kelas',
        academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
        publishedByName: user.fullName,
        publishedByEmail: user.email,
      });

      if (!result.ok) {
        setNotice({
          variant: 'error',
          message: result.message || 'Gagal mempublikasikan buku ke koleksi bahan_bacaan.',
        });
        return;
      }

      setPublishedId(result.item.id);
      setNotice({
        variant: 'success',
        message: `Berhasil dipublikasikan! "${result.item.title}" kini tersimpan di koleksi tunggal bahan_bacaan dan langsung tampil di Ruang Murid.`,
      });
      onPublished?.();
    } finally {
      setPublishing(false);
    }
  }

  async function handleUnpublish() {
    if (!publishedId) return;
    setPublishing(true);
    setNotice(null);
    try {
      const res = await unpublishBahanAjar(publishedId);
      if (res.ok) {
        setPublishedId(null);
        setConfirmUnpublish(false);
        setNotice({
          variant: 'info',
          message: 'Buku telah ditarik dari Ruang Murid dan dihapus dari koleksi bahan_bacaan. Hasil generator tetap tampil di layar ini.',
        });
        onPublished?.();
      } else {
        setNotice({ variant: 'error', message: res.message });
      }
    } finally {
      setPublishing(false);
    }
  }

  async function handleDeleteGenerated() {
    if (!generatedBook) return;
    if (publishedId) {
      setPublishing(true);
      setNotice(null);
      try {
        const res = await unpublishBahanAjar(publishedId);
        if (!res.ok) {
          setNotice({ variant: 'error', message: res.message || 'Gagal menghapus buku dari Ruang Murid.' });
          return;
        }
        onPublished?.();
      } finally {
        setPublishing(false);
      }
    }
    const deletedTitle = generatedBook.title;
    const wasPublished = Boolean(publishedId);
    setGeneratedBook(null);
    setPublishedId(null);
    setShowPreview(true);
    setShowQuickEdit(false);
    setConfirmUnpublish(false);
    setConfirmDelete(false);
    setNotice({
      variant: 'info',
      message: wasPublished
        ? `Buku "${deletedTitle}" telah dihapus dari Ruang Murid dan layar generator.`
        : `Hasil bahan bacaan "${deletedTitle}" yang tidak dipakai telah dihapus.`,
    });
  }

  function updateBookPalette(palette: BahanAjarIllustrationPalette) {
    setGeneratedBook((prev) => {
      if (!prev || !prev.illustration) return prev;
      return {
        ...prev,
        illustration: {
          ...prev.illustration,
          palette,
        },
      };
    });
  }

  const gradeClassOptions = CLASSROOM_NAMES.filter((c) => {
    const up = c.toUpperCase();
    if (selectedGrade === 'XII') return up.startsWith('XII');
    if (selectedGrade === 'XI') return up.startsWith('XI') && !up.startsWith('XII');
    return up.startsWith('X') && !up.startsWith('XI') && !up.startsWith('XII');
  });

  return (
    <div className="rounded-xl border border-indigo-200 bg-white overflow-hidden shadow-sm">
      {/* Header Generator */}
      <div className="border-b border-indigo-200/80 bg-gradient-to-r from-indigo-50 via-sky-50/60 to-teal-50/70 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Generator Bahan Bacaan Siswa Bergambar (AI)</span>
            </div>
            <h3 className="text-base font-bold text-navy-900 sm:text-lg">
              Buat Buku Bacaan Siswa Otomatis — {selectedSubject} (Kelas {selectedGrade})
            </h3>
            <p className="max-w-2xl text-xs text-slate-600">
              Menghasilkan buku bacaan siswa bergambar &amp; menarik persis seperti format <strong>Bahan Bacaan Siswa</strong>{' '}
              (sampul ilustrasi, tujuan belajar, sub-bab, poin highlight, kamus mini, contoh penerapan, refleksi &amp; tugas mandiri).
              Guru dapat langsung melihat hasilnya, mengunduh PDF/Word, menghapus jika tidak dipakai, atau mempublikasikannya ke <strong>Ruang Murid</strong>.
            </p>
          </div>
          <div className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-[11px] text-slate-700">
            <p className="font-bold text-navy-900">{selectedSubject}</p>
            <p>Kelas {selectedGrade} · Sem. {selectedSemester} · {selectedClass}</p>
          </div>
        </div>
      </div>

      {/* Form Input */}
      <form onSubmit={(e) => void handleGenerate(e)} className="p-4 sm:p-5 space-y-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-6">
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Topik / Judul Bahan Bacaan <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={`Contoh: Mengenal ${selectedSubject === 'Biologi' ? 'Enzim dan Metabolisme Sel' : selectedSubject === 'Sejarah' ? 'Kerajaan Maritim Nusantara' : 'Konsep Utama dan Penerapan Nyata'}`}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-700">Bab / Unit</label>
            <input
              type="text"
              value={chapterLabel}
              onChange={(e) => setChapterLabel(e.target.value)}
              placeholder="Bab 1"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-700">Jumlah Sub-Bab</label>
            <select
              value={sectionCount}
              onChange={(e) => setSectionCount(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
            >
              <option value={3}>3 Sub-Bab (Ringkas)</option>
              <option value={4}>4 Sub-Bab (Standar)</option>
              <option value={5}>5 Sub-Bab (Lengkap)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-700">Waktu Baca</label>
            <select
              value={estimatedMinutes}
              onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
            >
              <option value={25}>±25 Menit</option>
              <option value={40}>±40 Menit</option>
              <option value={45}>±45 Menit</option>
              <option value={60}>±60 Menit</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-6">
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Arahan Tambahan Guru (Opsional)
            </label>
            <textarea
              rows={2}
              value={extraNotes}
              onChange={(e) => setExtraNotes(e.target.value)}
              placeholder="Contoh: Gunakan bahasa yang santai dan mudah dipahami, kaitkan contoh dengan lingkungan Lampung / Way Kanan, sertakan perbandingan tabel..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label className="mb-1 block text-xs font-semibold text-slate-700">Warna Sampul Ilustrasi</label>
            <select
              value={preferredPalette}
              onChange={(e) => setPreferredPalette(e.target.value as 'auto' | BahanAjarIllustrationPalette)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
            >
              {PALETTE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="mb-1 block text-xs font-semibold text-slate-700">Sasaran Publikasi Murid</label>
            <select
              value={targetClass}
              onChange={(e) => setTargetClass(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
            >
              <option value="Semua Kelas">Semua Kelas {selectedGrade}</option>
              {gradeClassOptions.map((cls) => (
                <option key={cls} value={cls}>
                  Khusus Kelas {cls}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-[11px] text-slate-500">
            Konten disusun dengan bantuan AI untuk mempercepat persiapan guru. Periksa kembali ketepatan materi sebelum dipublikasikan ke Ruang Murid.
          </p>
          <button
            type="submit"
            disabled={generating}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            {generating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Menyusun Buku Bergambar...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>{generatedBook ? 'Buat Variasi Baru' : 'Buat Bahan Bacaan Bergambar'}</span>
              </>
            )}
          </button>
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}
      </form>

      {/* Hasil Generator & Pratinjau Buku Bergambar */}
      {generatedBook && (
        <div className="border-t border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
          {/* Toolbar Aksi Hasil */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-teal-50 border border-teal-200 px-2.5 py-1 text-[11px] font-bold text-teal-800">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Hasil Siap Dilihat</span>
              </span>
              {publishedId ? (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Dipublikasikan di Ruang Murid</span>
                </span>
              ) : (
                <span className="inline-flex items-center rounded-md bg-amber-50 border border-amber-200 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                  Draf Pratinjau (Belum Tayang)
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPreview((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showPreview ? 'Sembunyikan Pratinjau' : 'Lihat Hasil'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowQuickEdit((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>{showQuickEdit ? 'Tutup Edit Cepat' : 'Edit Cepat'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownload('pdf')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh PDF</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownload('word')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-700 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Unduh Word</span>
              </button>

              <button
                type="button"
                onClick={() => void handlePublishToStudents()}
                disabled={publishing}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
              >
                {publishing ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : publishedId ? (
                  <RefreshCw className="h-3.5 w-3.5" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
                <span>{publishedId ? 'Perbarui di Ruang Murid' : 'Publikasikan ke Ruang Murid'}</span>
              </button>

              {publishedId && !confirmUnpublish && (
                <button
                  type="button"
                  onClick={() => setConfirmUnpublish(true)}
                  disabled={publishing}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 cursor-pointer"
                >
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Tarik dari Murid</span>
                </button>
              )}

              {publishedId && confirmUnpublish && (
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs">
                  <span className="font-semibold text-amber-900">Tarik buku ini?</span>
                  <button
                    type="button"
                    onClick={() => void handleUnpublish()}
                    disabled={publishing}
                    className="rounded bg-amber-600 px-2 py-0.5 font-bold text-white hover:bg-amber-700 cursor-pointer"
                  >
                    Ya
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmUnpublish(false)}
                    className="rounded border border-slate-300 bg-white px-2 py-0.5 font-semibold text-slate-700 cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              )}

              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => {
                    setConfirmUnpublish(false);
                    setConfirmDelete(true);
                  }}
                  disabled={publishing}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Hapus</span>
                </button>
              ) : (
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1 text-xs">
                  <span className="font-semibold text-rose-800">
                    {publishedId ? 'Hapus dari Murid & layar?' : 'Hapus hasil ini?'}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleDeleteGenerated()}
                    disabled={publishing}
                    className="rounded bg-rose-600 px-2 py-0.5 font-bold text-white hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
                  >
                    {publishing ? 'Menghapus...' : 'Ya'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    disabled={publishing}
                    className="rounded border border-slate-300 bg-white px-2 py-0.5 font-semibold text-slate-700 cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Edit Cepat sebelum unduh / publikasi */}
          {showQuickEdit && (
            <div className="rounded-xl border border-indigo-200 bg-white p-4 space-y-3">
              <p className="text-xs font-bold text-navy-900">Edit Cepat Sebelum Unduh atau Publikasikan</p>
              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-slate-600">Judul Buku</label>
                  <input
                    type="text"
                    value={generatedBook.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setGeneratedBook((prev) =>
                        prev
                          ? {
                              ...prev,
                              title: val,
                              illustration: prev.illustration ? { ...prev.illustration, headline: val } : prev.illustration,
                            }
                          : prev,
                      );
                    }}
                    className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-slate-600">Tema Singkat</label>
                  <input
                    type="text"
                    value={generatedBook.bookTheme || ''}
                    onChange={(e) =>
                      setGeneratedBook((prev) => (prev ? { ...prev, bookTheme: e.target.value } : prev))
                    }
                    className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">Subjudul Sampul</label>
                <input
                  type="text"
                  value={generatedBook.bookSubtitle || ''}
                  onChange={(e) =>
                    setGeneratedBook((prev) => (prev ? { ...prev, bookSubtitle: e.target.value } : prev))
                  }
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">Pengantar / Ringkasan</label>
                <textarea
                  rows={3}
                  value={generatedBook.summary}
                  onChange={(e) =>
                    setGeneratedBook((prev) => (prev ? { ...prev, summary: e.target.value } : prev))
                  }
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <span className="mb-1.5 block text-[11px] font-semibold text-slate-600">Ganti Warna Sampul Ilustrasi</span>
                <div className="flex flex-wrap gap-1.5">
                  {PALETTE_OPTIONS.filter((p) => p.id !== 'auto').map((opt) => {
                    const active = generatedBook.illustration?.palette === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateBookPalette(opt.id as BahanAjarIllustrationPalette)}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                          active
                            ? 'border-navy-900 bg-navy-900 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className={`h-2.5 w-2.5 rounded-full ${opt.swatch}`} />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Pratinjau Buku Bergambar Persis Seperti di Ruang Murid */}
          {showPreview && (
            <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
              <PkwuBookReaderView module={generatedBook} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
