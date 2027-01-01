import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  Lightbulb,
  Loader2,
  RefreshCw,
  Send,
  Sparkles,
} from 'lucide-react';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY } from '../../lib/constants';
import { getDefaultBahanAjarModules } from '../../lib/bahanAjarLibrary';
import {
  fetchPublishedBahanAjar,
  formatBahanBacaanFileSize,
  submitStudentReading,
  triggerDirectFileDownload,
} from '../../lib/bahanAjarStore';
import { exportDocumentToPdf } from '../../lib/exports';
import { formatBahanAjarForExport } from '../../lib/bahanAjarLibrary';
import { MENU_THEMES } from '../../lib/menuColors';
import type { BahanAjarModule, BahanAjarPublishedItem, PkwuBookField } from '../../lib/bahanAjarTypes';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { PkwuBookReaderView, PkwuCoverImage } from '../ui/PkwuBookReaderView';

interface RuangMuridBahanAjarPanelProps {
  user: AuthUser | null;
  selectedSubject: string;
  isTeacherPreview?: boolean;
  onExitPreview?: () => void;
}

type DisplayBahanBacaanItem = BahanAjarModule & {
  isPublishedByTeacher: boolean;
  teacherName?: string;
  fileName?: string;
  fileMime?: string;
  fileSize?: number;
  hasDirectFile?: boolean;
};

export function RuangMuridBahanAjarPanel({
  user,
  selectedSubject,
  isTeacherPreview = false,
  onExitPreview,
}: RuangMuridBahanAjarPanelProps) {
  const [published, setPublished] = useState<BahanAjarPublishedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAcuan, setShowAcuan] = useState(true);
  const [activeFieldFilter, setActiveFieldFilter] = useState<'Semua' | PkwuBookField>('Semua');
  const [activeGradeFilter, setActiveGradeFilter] = useState<'Semua' | 'X' | 'XI' | 'XII'>('Semua');
  const [activeSemesterFilter, setActiveSemesterFilter] = useState<'Semua' | 'Ganjil' | 'Genap'>('Semua');
  const [activeModule, setActiveModule] = useState<DisplayBahanBacaanItem | null>(null);

  // Form identitas & refleksi baca siswa
  const [studentName, setStudentName] = useState(user?.fullName || '');
  const [className, setClassName] = useState(CLASSROOM_NAMES[0]);
  const [nisn, setNisn] = useState('');
  const [reflections, setReflections] = useState<string[]>([]);
  const [practiceResponse, setPracticeResponse] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (user?.fullName) setStudentName(user.fullName);
  }, [user]);

  const loadPublished = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchPublishedBahanAjar({
        subject: selectedSubject,
      });
      setPublished(res.data || []);
    } finally {
      setLoading(false);
    }
  }, [selectedSubject]);

  useEffect(() => {
    setActiveModule(null);
    setActiveFieldFilter('Semua');
    setActiveGradeFilter('Semua');
    setActiveSemesterFilter('Semua');
    setNotice(null);
    void loadPublished();
  }, [loadPublished]);

  const acuanModules = useMemo(
    () => getDefaultBahanAjarModules(selectedSubject),
    [selectedSubject],
  );

  const displayedModules: DisplayBahanBacaanItem[] =
    useMemo(() => {
      const pubIds = new Set(published.map((p) => p.id));
      const fromTeacher: DisplayBahanBacaanItem[] = published.map((p) => ({
        ...p,
        isPublishedByTeacher: true,
        teacherName: p.publishedByName,
        hasDirectFile: Boolean(p.hasDirectFile || (p.fileName && p.fileStorageKey)),
      }));
      const combined: DisplayBahanBacaanItem[] = !showAcuan && fromTeacher.length > 0
        ? fromTeacher
        : [
            ...fromTeacher,
            ...acuanModules
              .filter((m) => !pubIds.has(m.id))
              .map((m) => ({ ...m, isPublishedByTeacher: false })),
          ];
      if (
        selectedSubject === 'Prakarya dan Kewirausahaan' ||
        selectedSubject === 'Seni Budaya' ||
        selectedSubject === 'Ekonomi' ||
        selectedSubject === 'Bahasa Indonesia' ||
        selectedSubject === 'Pendidikan Agama Islam' ||
        selectedSubject === 'Pendidikan Pancasila/PKn' ||
        selectedSubject === 'Fisika' ||
        selectedSubject === 'Biologi'
      ) {
        return combined.filter((m) => {
          const isUploaded = m.isPublishedByTeacher && !m.bookField;
          const fieldMatch = activeFieldFilter === 'Semua' || m.bookField === activeFieldFilter || isUploaded;
          const semMatch = activeSemesterFilter === 'Semua' || m.semester === activeSemesterFilter;
          const gradeMatch =
            activeGradeFilter === 'Semua' ||
            (m as { gradeLevel?: string }).gradeLevel === 'Semua' ||
            (m.bookGrade || (m as { gradeLevel?: string }).gradeLevel || 'Semua') === 'Semua' ||
            (m.bookGrade || (m as { gradeLevel?: string }).gradeLevel) === activeGradeFilter;
          return fieldMatch && semMatch && gradeMatch;
        });
      }
      return combined;
    }, [published, acuanModules, showAcuan, selectedSubject, activeFieldFilter, activeSemesterFilter, activeGradeFilter]);

  function openReader(mod: DisplayBahanBacaanItem) {
    setActiveModule(mod);
    setReflections(mod.reflectionQuestions.map(() => ''));
    setPracticeResponse('');
    setNotice(null);
  }

  async function handleSubmitReflection(e: React.FormEvent) {
    e.preventDefault();
    if (!activeModule) return;
    if (!studentName.trim()) {
      setNotice({ variant: 'warning', message: 'Isi nama lengkap Anda terlebih dahulu.' });
      return;
    }
    setSubmitting(true);
    setNotice(null);
    try {
      const res = await submitStudentReading({
        moduleId: activeModule.id,
        moduleTitle: activeModule.title,
        subjectName: activeModule.subjectName,
        semester: activeModule.semester,
        studentName: studentName.trim(),
        className,
        nisn: nisn.trim() || undefined,
        reflectionAnswers: reflections.map((r) => r.trim()),
        practiceResponse: practiceResponse.trim() || undefined,
      });
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mengirim jawaban refleksi.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handleDownloadBook(mod: DisplayBahanBacaanItem) {
    if (mod.hasDirectFile) {
      triggerDirectFileDownload(mod);
      return;
    }
    const content = formatBahanAjarForExport(mod, {
      academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
    });
    exportDocumentToPdf(
      `Bahan Bacaan - ${mod.subjectName} - ${mod.title}`,
      `SMAN 2 Buay Bahuga · Semester ${mod.semester} · ${mod.fase}`,
      content,
      { teacherName: mod.teacherName || 'Tim Guru Mata Pelajaran' },
    );
  }

  if (activeModule) {
    return (
      <div className="space-y-4">
        {isTeacherPreview && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs text-indigo-900">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Eye className="h-4 w-4" />
              <span>Mode Pratinjau Murid — tampilan persis seperti yang dilihat siswa dari koleksi bahan_bacaan.</span>
            </span>
            {onExitPreview && (
              <button
                type="button"
                onClick={onExitPreview}
                className="rounded-md bg-indigo-700 px-3 py-1 font-bold text-white hover:bg-indigo-800 cursor-pointer"
              >
                Kembali ke Mode Guru
              </button>
            )}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveModule(null);
              setNotice(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Daftar Bahan Bacaan</span>
          </button>
          <button
            type="button"
            onClick={() => handleDownloadBook(activeModule)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-rose-800 hover:bg-rose-100 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>
              {activeModule.hasDirectFile && activeModule.fileName
                ? `Unduh File (${formatBahanBacaanFileSize(activeModule.fileSize) || 'Asli'})`
                : 'Unduh PDF'}
            </span>
          </button>
        </div>

        <article className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-5">
          {activeModule.bookField ? (
            <PkwuBookReaderView module={activeModule} hideFooterReflection />
          ) : (
            <>
              <div className="border-b border-slate-100 pb-4 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-teal-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {activeModule.subjectName}
                  </span>
                  <span className="rounded bg-blue-100 px-2 py-0.5 text-[11px] font-semibold text-blue-800">
                    Semester {activeModule.semester}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                    <Clock className="h-3 w-3" />
                    <span>±{activeModule.estimatedMinutes} menit baca</span>
                  </span>
                  {activeModule.isAiGenerated && (
                    <span className="inline-flex items-center gap-1 rounded bg-indigo-100 px-2 py-0.5 text-[11px] font-bold text-indigo-800">
                      <Sparkles className="h-3 w-3" />
                      <span>{activeModule.sourceLabel || 'Materi Digital'}</span>
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-navy-900 sm:text-xl">{activeModule.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{activeModule.summary}</p>
              </div>

              {/* Tujuan Pembelajaran */}
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-900">
                  Tujuan Pembelajaran
                </h4>
                <ul className="list-disc space-y-1 pl-5 text-sm text-emerald-950">
                  {activeModule.learningObjectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </div>

              {/* Uraian Materi Bacaan */}
              <div className="space-y-4">
                {activeModule.sections.map((sec, idx) => (
                  <section key={idx} className="space-y-1.5">
                    <h4 className="text-base font-bold text-navy-900">{sec.heading}</h4>
                    <p className="text-sm leading-relaxed text-slate-800 whitespace-pre-line">{sec.body}</p>
                  </section>
                ))}
              </div>

              {/* Istilah & Konsep Kunci */}
              {activeModule.keyConcepts.length > 0 && (
                <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-4 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-sky-900">
                    Glosarium &amp; Konsep Kunci
                  </h4>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {activeModule.keyConcepts.map((kc, idx) => (
                      <div key={idx} className="rounded-md border border-sky-200 bg-white px-3 py-2">
                        <p className="text-xs font-bold text-sky-900">{kc.term}</p>
                        <p className="mt-0.5 text-xs text-slate-700">{kc.definition}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contoh Penerapan */}
              {activeModule.workedExample && (
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4 space-y-1">
                  <h4 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-900">
                    <Lightbulb className="h-3.5 w-3.5" />
                    <span>Contoh Penerapan / Pembahasan</span>
                  </h4>
                  <p className="text-sm leading-relaxed text-amber-950 whitespace-pre-line">
                    {activeModule.workedExample}
                  </p>
                </div>
              )}
            </>
          )}

          {/* Form Refleksi & Latihan Mandiri */}
          <form
            onSubmit={handleSubmitReflection}
            className="rounded-xl border-2 border-indigo-200 bg-indigo-50/40 p-4 sm:p-5 space-y-3"
          >
            <div>
              <h4 className="text-sm font-bold text-navy-900 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Cek Pemahaman, Refleksi &amp; Tugas Mandiri</span>
              </h4>
              <p className="text-xs text-slate-600">
                Setelah selesai membaca, jawab pertanyaan singkat di bawah ini agar progres belajar Anda tercatat untuk guru mata pelajaran.
              </p>
            </div>

            {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">Nama Lengkap</label>
                <input
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Nama siswa..."
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">Kelas</label>
                <select
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                >
                  {CLASSROOM_NAMES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">NISN (Opsional)</label>
                <input
                  value={nisn}
                  onChange={(e) => setNisn(e.target.value)}
                  placeholder="Nomor NISN..."
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono"
                />
              </div>
            </div>

            {activeModule.reflectionQuestions.map((q, idx) => (
              <div key={idx}>
                <label className="mb-1 block text-xs font-semibold text-navy-900">
                  {idx + 1}. {q}
                </label>
                <textarea
                  rows={2}
                  value={reflections[idx] || ''}
                  onChange={(e) =>
                    setReflections((prev) => {
                      const next = [...prev];
                      next[idx] = e.target.value;
                      return next;
                    })
                  }
                  placeholder="Tuliskan jawaban singkat Anda..."
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
              </div>
            ))}

            <div className="rounded-md border border-violet-200 bg-violet-50/80 p-3 space-y-1.5">
              <p className="text-xs font-bold text-violet-900">Tugas Mandiri:</p>
              <p className="text-xs text-violet-950">{activeModule.practiceTask}</p>
              <textarea
                rows={3}
                value={practiceResponse}
                onChange={(e) => setPracticeResponse(e.target.value)}
                placeholder="Tuliskan hasil latihan / ringkasan mandiri Anda di sini (opsional)..."
                className="w-full rounded-md border border-violet-200 bg-white px-3 py-2 text-xs"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                <span>Tandai Selesai Membaca &amp; Kirim Refleksi</span>
              </button>
            </div>
          </form>
        </article>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-teal-200 bg-white p-5 space-y-4">
      {isTeacherPreview && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs text-indigo-900">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Eye className="h-4 w-4" />
            <span>Mode Pratinjau Murid — tampilan persis seperti di Ruang Murid (hanya lihat, baca, dan unduh).</span>
          </span>
          {onExitPreview && (
            <button
              type="button"
              onClick={onExitPreview}
              className="rounded-md bg-indigo-700 px-3 py-1 font-bold text-white hover:bg-indigo-800 cursor-pointer"
            >
              Kembali ke Mode Guru
            </button>
          )}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-md bg-teal-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Koleksi bahan_bacaan · Baca &amp; Unduh Langsung</span>
          </div>
          <h3 className="mt-1 text-base font-bold text-navy-900">
            Bahan Bacaan Siswa — {selectedSubject}
          </h3>
          <p className="text-xs text-slate-600">
            Pilih buku untuk langsung dibaca atau klik tombol <strong>Unduh</strong> agar file tersimpan langsung ke HP tanpa perlu login Drive.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAcuan((v) => !v)}
            className={`rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              showAcuan ? MENU_THEMES.indigo.active : MENU_THEMES.indigo.inactive
            }`}
          >
            {showAcuan ? 'Tampilkan Semua Buku' : 'Hanya Upload Guru'}
          </button>
          <button
            type="button"
            onClick={() => void loadPublished()}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Segarkan</span>
          </button>
        </div>
      </div>

      {(selectedSubject === 'Prakarya dan Kewirausahaan' ||
        selectedSubject === 'Seni Budaya' ||
        selectedSubject === 'Ekonomi' ||
        selectedSubject === 'Bahasa Indonesia' ||
        selectedSubject === 'Pendidikan Agama Islam' ||
        selectedSubject === 'Pendidikan Pancasila/PKn' ||
        selectedSubject === 'Fisika' ||
        selectedSubject === 'Biologi') && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['Semua', 'X', 'XI', 'XII'] as const).map((grd) => {
              const active = activeGradeFilter === grd;
              return (
                <button
                  key={grd}
                  type="button"
                  onClick={() => {
                    setActiveGradeFilter(grd);
                    if (
                      selectedSubject === 'Ekonomi' ||
                      selectedSubject === 'Bahasa Indonesia' ||
                      selectedSubject === 'Pendidikan Agama Islam' ||
                      selectedSubject === 'Pendidikan Pancasila/PKn' ||
                      selectedSubject === 'Fisika' ||
                      selectedSubject === 'Biologi'
                    ) {
                      setActiveFieldFilter('Semua');
                    }
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {grd === 'Semua' ? 'Semua Kelas' : `Kelas ${grd}`}
                </button>
              );
            })}
            <span className="mx-0.5 h-4 w-px bg-slate-300" />
            {(['Semua', 'Ganjil', 'Genap'] as const).map((sem) => {
              const active = activeSemesterFilter === sem;
              return (
                <button
                  key={sem}
                  type="button"
                  onClick={() => {
                    setActiveSemesterFilter(sem);
                    if (
                      selectedSubject === 'Ekonomi' ||
                      selectedSubject === 'Bahasa Indonesia' ||
                      selectedSubject === 'Pendidikan Agama Islam' ||
                      selectedSubject === 'Pendidikan Pancasila/PKn' ||
                      selectedSubject === 'Fisika' ||
                      selectedSubject === 'Biologi'
                    ) {
                      setActiveFieldFilter('Semua');
                    }
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {sem === 'Semua' ? 'Semua Semester' : `Semester ${sem}`}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(selectedSubject === 'Seni Budaya'
              ? (['Semua', 'Seni Rupa', 'Seni Musik', 'Seni Tari', 'Seni Teater'] as const)
              : selectedSubject === 'Pendidikan Agama Islam'
                ? activeSemesterFilter === 'Ganjil'
                  ? (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5'] as const)
                  : activeSemesterFilter === 'Genap'
                    ? (['Semua', 'Bab 6', 'Bab 7', 'Bab 8', 'Bab 9', 'Bab 10'] as const)
                    : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5', 'Bab 6', 'Bab 7', 'Bab 8', 'Bab 9', 'Bab 10'] as const)
                : selectedSubject === 'Pendidikan Pancasila/PKn'
                  ? activeGradeFilter === 'XI'
                    ? activeSemesterFilter === 'Ganjil'
                      ? (['Semua', 'Bab 1', 'Bab 2'] as const)
                      : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3'] as const)
                    : activeGradeFilter === 'XII' && activeSemesterFilter === 'Genap'
                      ? (['Semua', 'Bab 1', 'Bab 2'] as const)
                      : activeSemesterFilter === 'Genap'
                        ? (['Semua', 'Bab 1', 'Bab 2', 'Bab 3'] as const)
                        : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4'] as const)
                : selectedSubject === 'Fisika'
                  ? activeGradeFilter === 'X'
                    ? activeSemesterFilter === 'Ganjil'
                      ? (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4'] as const)
                      : activeSemesterFilter === 'Genap'
                        ? (['Semua', 'Bab 5', 'Bab 6', 'Bab 7', 'Bab 8'] as const)
                        : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5', 'Bab 6', 'Bab 7', 'Bab 8'] as const)
                    : activeGradeFilter === 'XI'
                      ? activeSemesterFilter === 'Ganjil'
                        ? (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4'] as const)
                        : activeSemesterFilter === 'Genap'
                          ? (['Semua', 'Bab 5', 'Bab 6', 'Bab 7'] as const)
                          : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5', 'Bab 6', 'Bab 7'] as const)
                      : activeGradeFilter === 'XII'
                        ? activeSemesterFilter === 'Ganjil'
                          ? (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5'] as const)
                          : activeSemesterFilter === 'Genap'
                            ? (['Semua', 'Bab 6', 'Bab 7', 'Bab 8', 'Bab 9'] as const)
                            : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5', 'Bab 6', 'Bab 7', 'Bab 8', 'Bab 9'] as const)
                        : activeSemesterFilter === 'Ganjil'
                          ? (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5'] as const)
                          : activeSemesterFilter === 'Genap'
                            ? (['Semua', 'Bab 5', 'Bab 6', 'Bab 7', 'Bab 8', 'Bab 9'] as const)
                            : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5', 'Bab 6', 'Bab 7', 'Bab 8', 'Bab 9'] as const)
                : selectedSubject === 'Biologi'
                  ? activeGradeFilter === 'XII'
                    ? activeSemesterFilter === 'Ganjil'
                      ? (['Semua', 'Bab 1', 'Bab 2'] as const)
                      : activeSemesterFilter === 'Genap'
                        ? (['Semua', 'Bab 3', 'Bab 4'] as const)
                        : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4'] as const)
                    : activeGradeFilter === 'XI'
                      ? activeSemesterFilter === 'Ganjil'
                        ? (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4'] as const)
                        : activeSemesterFilter === 'Genap'
                          ? (['Semua', 'Bab 5', 'Bab 6', 'Bab 7', 'Bab 8'] as const)
                          : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5', 'Bab 6', 'Bab 7', 'Bab 8'] as const)
                      : activeSemesterFilter === 'Ganjil'
                        ? (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5'] as const)
                        : activeSemesterFilter === 'Genap'
                          ? (['Semua', 'Bab 6', 'Bab 7', 'Bab 8', 'Bab 9'] as const)
                          : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5', 'Bab 6', 'Bab 7', 'Bab 8', 'Bab 9'] as const)
                : selectedSubject === 'Bahasa Indonesia'
                  ? activeGradeFilter === 'XI' || activeGradeFilter === 'XII'
                    ? activeSemesterFilter === 'Ganjil'
                      ? (['Semua', 'Bab 1', 'Bab 2', 'Bab 3'] as const)
                      : activeSemesterFilter === 'Genap'
                        ? (['Semua', 'Bab 4', 'Bab 5', 'Bab 6'] as const)
                        : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5', 'Bab 6'] as const)
                    : activeSemesterFilter === 'Ganjil'
                      ? (['Semua', 'Bab 1', 'Bab 2', 'Bab 3'] as const)
                      : activeSemesterFilter === 'Genap'
                        ? (['Semua', 'Bab 4', 'Bab 5', 'Bab 6', 'Bab 7'] as const)
                        : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Bab 5', 'Bab 6', 'Bab 7'] as const)
                : selectedSubject === 'Ekonomi'
                  ? activeGradeFilter === 'XII'
                    ? activeSemesterFilter === 'Genap'
                      ? (['Semua', 'Topik 1', 'Topik 2', 'Topik 3'] as const)
                      : activeSemesterFilter === 'Ganjil'
                        ? (['Semua', 'Bab 1', 'Bab 2'] as const)
                        : (['Semua', 'Bab 1', 'Bab 2', 'Topik 1', 'Topik 2', 'Topik 3'] as const)
                    : activeGradeFilter === 'XI'
                      ? activeSemesterFilter === 'Genap'
                        ? (['Semua', 'Topik 1', 'Topik 2', 'Topik 3'] as const)
                        : (['Semua', 'Topik 1', 'Topik 2', 'Topik 3', 'Topik 4', 'Topik 5'] as const)
                    : activeGradeFilter === 'X'
                      ? activeSemesterFilter === 'Ganjil'
                        ? (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4'] as const)
                        : activeSemesterFilter === 'Genap'
                          ? (['Semua', 'Tema 1', 'Tema 2', 'Tema 3'] as const)
                          : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Tema 1', 'Tema 2', 'Tema 3'] as const)
                      : activeSemesterFilter === 'Genap'
                        ? (['Semua', 'Tema 1', 'Tema 2', 'Tema 3', 'Topik 1', 'Topik 2', 'Topik 3'] as const)
                        : (['Semua', 'Bab 1', 'Bab 2', 'Bab 3', 'Bab 4', 'Topik 1', 'Topik 2', 'Topik 3', 'Topik 4', 'Topik 5'] as const)
                  : (['Semua', 'Kerajinan', 'Rekayasa', 'Budidaya', 'Pengolahan'] as const)
            ).map((field) => {
              const active = activeFieldFilter === field;
              return (
                <button
                  key={field}
                  type="button"
                  onClick={() => setActiveFieldFilter(field)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-amber-600 bg-amber-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {field === 'Semua'
                    ? selectedSubject === 'Seni Budaya'
                      ? 'Semua Cabang'
                      : selectedSubject === 'Bahasa Indonesia' ||
                          selectedSubject === 'Pendidikan Agama Islam' ||
                          selectedSubject === 'Pendidikan Pancasila/PKn' ||
                          selectedSubject === 'Fisika' ||
                          selectedSubject === 'Biologi'
                        ? 'Semua Bab'
                        : selectedSubject === 'Ekonomi'
                          ? activeGradeFilter === 'XII'
                            ? activeSemesterFilter === 'Genap'
                              ? 'Semua Topik'
                              : activeSemesterFilter === 'Ganjil'
                                ? 'Semua Bab'
                                : 'Semua Bab / Topik'
                            : activeGradeFilter === 'XI'
                              ? 'Semua Topik'
                              : activeSemesterFilter === 'Genap'
                                ? activeGradeFilter === 'X'
                                  ? 'Semua Tema'
                                  : 'Semua Tema / Topik'
                                : activeGradeFilter === 'X' && activeSemesterFilter === 'Ganjil'
                                  ? 'Semua Bab'
                                  : 'Semua Bab / Topik'
                          : 'Semua Bidang'
                    : selectedSubject === 'Seni Budaya' ||
                        selectedSubject === 'Ekonomi' ||
                        selectedSubject === 'Bahasa Indonesia' ||
                        selectedSubject === 'Pendidikan Agama Islam' ||
                        selectedSubject === 'Pendidikan Pancasila/PKn' ||
                        selectedSubject === 'Fisika' ||
                        selectedSubject === 'Biologi'
                      ? field
                      : `Bidang ${field}`}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {displayedModules.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-xs text-slate-600">
          Belum ada bahan ajar yang diterbitkan guru untuk mata pelajaran ini. Aktifkan tombol &ldquo;Tampilkan Semua&rdquo; untuk membaca modul acuan siap pakai.
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {displayedModules.map((mod, idx) => (
            <div
              key={mod.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-teal-300 hover:shadow-sm"
            >
              {(mod.coverKey || mod.coverImage) && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <PkwuCoverImage
                    coverKey={mod.coverKey}
                    coverImage={mod.coverImage}
                    field={mod.bookField}
                    alt={`Sampul buku ${mod.title}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {mod.bookField && (
                    <span className="absolute left-3 top-3 rounded bg-slate-900/80 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                      Buku Bergambar · {mod.bookField}
                    </span>
                  )}
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold text-white ${
                        mod.isPublishedByTeacher ? 'bg-emerald-600' : idx % 2 === 0 ? 'bg-teal-600' : 'bg-indigo-600'
                      }`}
                    >
                      {mod.isPublishedByTeacher ? 'Diterbitkan Guru' : 'Siap Baca'}
                    </span>
                    <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-800">
                      Semester {mod.semester}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500">
                      <Clock className="h-3 w-3" />
                      ±{mod.estimatedMinutes} mnt
                    </span>
                  </div>
                  {mod.bookTheme && (
                    <p className="text-[11px] font-semibold text-amber-800">{mod.bookTheme}</p>
                  )}
                  <h4 className="text-sm font-bold text-navy-900 leading-snug">{mod.title}</h4>
                  <p className="text-xs text-slate-600 line-clamp-2">{mod.summary}</p>
                  {mod.hasDirectFile && mod.fileName && (
                    <p className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                      <FileText className="h-3 w-3 text-rose-600" />
                      <span className="max-w-[200px] truncate">{mod.fileName}</span>
                      {mod.fileSize ? <span>· {formatBahanBacaanFileSize(mod.fileSize)}</span> : null}
                    </p>
                  )}
                  {mod.teacherName && (
                    <p className="text-[11px] font-medium text-emerald-700">Oleh: {mod.teacherName}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                  <span className="text-[11px] text-slate-500">
                    {mod.hasDirectFile ? 'File siap unduh langsung' : `${mod.sections.length} sub-bab · ${mod.reflectionQuestions.length} refleksi`}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleDownloadBook(mod)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-800 hover:bg-rose-100 cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Unduh</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openReader(mod)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-700 cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{mod.bookField ? 'Baca Buku' : 'Baca'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
