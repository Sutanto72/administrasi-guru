import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  Hammer,
  Loader2,
  Presentation,
  RefreshCw,
  Send,
  Users,
} from 'lucide-react';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY } from '../../lib/constants';
import { exportDocumentToPdf } from '../../lib/exports';
import { MENU_THEMES } from '../../lib/menuColors';
import {
  formatTugasKelompokForExport,
  getDefaultTugasKelompok,
} from '../../lib/tugasKelompokLibrary';
import {
  fetchPublishedTugasKelompok,
  submitGroupTaskWork,
} from '../../lib/tugasKelompokStore';
import type {
  TugasKelompokCategory,
  TugasKelompokPublishedItem,
  TugasKelompokTask,
} from '../../lib/tugasKelompokTypes';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface RuangMuridTugasKelompokPanelProps {
  user: AuthUser | null;
  selectedSubject: string;
}

export function RuangMuridTugasKelompokPanel({
  user,
  selectedSubject,
}: RuangMuridTugasKelompokPanelProps) {
  const [published, setPublished] = useState<TugasKelompokPublishedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<'semua' | TugasKelompokCategory>('semua');
  const [showAcuan, setShowAcuan] = useState(true);
  const [activeTask, setActiveTask] = useState<TugasKelompokTask | null>(null);

  // Form pengumpulan laporan kelompok
  const [groupName, setGroupName] = useState('');
  const [leaderName, setLeaderName] = useState(user?.fullName || '');
  const [className, setClassName] = useState(CLASSROOM_NAMES[0]);
  const [membersText, setMembersText] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [artifactUrl, setArtifactUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (user?.fullName) setLeaderName(user.fullName);
  }, [user]);

  const loadPublished = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchPublishedTugasKelompok({ subject: selectedSubject });
      setPublished(res.data || []);
    } finally {
      setLoading(false);
    }
  }, [selectedSubject]);

  useEffect(() => {
    setActiveTask(null);
    setNotice(null);
    void loadPublished();
  }, [loadPublished]);

  const acuanTasks = useMemo(() => getDefaultTugasKelompok(selectedSubject), [selectedSubject]);

  const displayedTasks = useMemo(() => {
    const pubIds = new Set(published.map((p) => p.id));
    const fromTeacher = published.map((p) => ({
      ...p,
      isPublishedByTeacher: true,
      teacherName: p.publishedByName,
      dueDate: p.dueDate,
    }));
    const combined = showAcuan || fromTeacher.length === 0
      ? [
          ...fromTeacher,
          ...acuanTasks
            .filter((t) => !pubIds.has(t.id))
            .map((t) => ({ ...t, isPublishedByTeacher: false, teacherName: undefined, dueDate: undefined })),
        ]
      : fromTeacher;

    if (categoryFilter === 'semua') return combined;
    return combined.filter((t) => t.category === categoryFilter);
  }, [published, acuanTasks, showAcuan, categoryFilter]);

  function handleDownloadPdf(task: TugasKelompokTask) {
    const content = formatTugasKelompokForExport(task, {
      academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
    });
    exportDocumentToPdf(
      `${task.categoryLabel} - ${task.subjectName} - ${task.title}`,
      `SMAN 2 Buay Bahuga · ${task.fase} · Semester ${task.semester}`,
      content,
      { teacherName: 'Tim Guru Mata Pelajaran' },
    );
  }

  async function handleSubmitGroup(e: React.FormEvent) {
    e.preventDefault();
    if (!activeTask) return;
    if (!groupName.trim() || !leaderName.trim() || !membersText.trim() || !summaryText.trim()) {
      setNotice({
        variant: 'warning',
        message: 'Lengkapi nama kelompok, ketua, daftar anggota, dan ringkasan hasil kerja sebelum mengirim.',
      });
      return;
    }
    setSubmitting(true);
    setNotice(null);
    try {
      const res = await submitGroupTaskWork({
        taskId: activeTask.id,
        taskTitle: activeTask.title,
        category: activeTask.category,
        categoryLabel: activeTask.categoryLabel,
        subjectName: activeTask.subjectName,
        groupName: groupName.trim(),
        leaderName: leaderName.trim(),
        className,
        membersText: membersText.trim(),
        summaryText: summaryText.trim(),
        artifactUrl: artifactUrl.trim() || undefined,
      });
      setGroupName('');
      setMembersText('');
      setSummaryText('');
      setArtifactUrl('');
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mengirim laporan tugas kelompok.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (activeTask) {
    const isProyek = activeTask.category === 'proyek_praktik';
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTask(null);
              setNotice(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Daftar Tugas Kelompok</span>
          </button>
          <button
            type="button"
            onClick={() => handleDownloadPdf(activeTask)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Unduh Panduan PDF</span>
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="border-b border-slate-100 pb-4 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded px-2.5 py-0.5 text-[11px] font-bold text-white ${
                  isProyek ? 'bg-orange-600' : 'bg-indigo-600'
                }`}
              >
                {isProyek ? <Hammer className="h-3 w-3" /> : <Presentation className="h-3 w-3" />}
                <span>{activeTask.categoryLabel}</span>
              </span>
              <span className="rounded bg-blue-100 px-2 py-0.5 text-[11px] font-semibold text-blue-800">
                {activeTask.subjectName}
              </span>
              <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700">
                <Users className="h-3 w-3" /> {activeTask.groupSizeLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700">
                <Clock className="h-3 w-3" /> {activeTask.durationLabel}
              </span>
            </div>
            <h3 className="text-lg font-bold text-navy-900">{activeTask.title}</h3>
            <p className="text-sm text-slate-600">{activeTask.objective}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-4 space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wide text-sky-900">Alat, Bahan &amp; Media</h4>
              <ul className="list-disc pl-5 text-xs text-sky-950 space-y-0.5">
                {activeTask.toolsAndMaterials.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-900">Hasil Akhir / Produk</h4>
              <p className="text-xs leading-relaxed text-emerald-950">{activeTask.deliverable}</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <h4 className="text-sm font-bold text-navy-900">Langkah Kerja Kelompok</h4>
            <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-800">
              {activeTask.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-navy-900">Pembagian Peran Anggota</h4>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {activeTask.roles.map((r, i) => (
                <div key={i} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-xs font-bold text-navy-900">{r.role}</p>
                  <p className="mt-0.5 text-[11px] text-slate-600">{r.responsibility}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-4 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wide text-amber-900">Rubrik Penilaian Guru</h4>
            <div className="grid gap-2 sm:grid-cols-2">
              {activeTask.rubric.map((rb, i) => (
                <div key={i} className="rounded border border-amber-200 bg-white px-3 py-2 text-xs">
                  <p className="font-bold text-amber-950">
                    {rb.criterion} <span className="font-mono text-amber-700">({rb.weight}%)</span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">{rb.indicator}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form Pengumpulan Hasil Kelompok */}
          <form
            onSubmit={handleSubmitGroup}
            className="rounded-xl border-2 border-emerald-200 bg-emerald-50/35 p-4 sm:p-5 space-y-3"
          >
            <div>
              <h4 className="text-sm font-bold text-navy-900 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Kumpulkan Laporan Hasil Kelompok</span>
              </h4>
              <p className="text-xs text-slate-600">
                Cukup perwakilan (ketua kelompok) yang mengirimkan laporan beserta tautan produk/slide/video bila ada.
              </p>
            </div>

            {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">Nama Kelompok</label>
                <input
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="Contoh: Kelompok 1"
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-700">Nama Ketua Kelompok</label>
                <input
                  value={leaderName}
                  onChange={(e) => setLeaderName(e.target.value)}
                  placeholder="Nama lengkap ketua..."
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
                  {CLASSROOM_NAMES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">Daftar Seluruh Anggota &amp; Perannya</label>
              <textarea
                rows={2}
                value={membersText}
                onChange={(e) => setMembersText(e.target.value)}
                placeholder="Contoh: Andi (Ketua), Budi (Desainer), Citra (Penyaji), ..."
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">Ringkasan Hasil Kerja / Refleksi Kelompok</label>
              <textarea
                rows={3}
                value={summaryText}
                onChange={(e) => setSummaryText(e.target.value)}
                placeholder="Tuliskan ringkasan kegiatan, temuan utama, atau poin presentasi kelompok Anda..."
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Link Karya / Slide / Video (Google Drive, Canva, YouTube — Opsional)
              </label>
              <input
                type="url"
                value={artifactUrl}
                onChange={(e) => setArtifactUrl(e.target.value)}
                placeholder="https://drive.google.com/... atau https://www.canva.com/..."
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                <span>Kirim Laporan Kelompok</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-orange-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-md bg-orange-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
            <Users className="h-3.5 w-3.5" />
            <span>Tugas Kelompok Siap Kerjakan</span>
          </div>
          <h3 className="mt-1 text-base font-bold text-navy-900">
            Proyek / Praktik &amp; Presentasi — {selectedSubject}
          </h3>
          <p className="text-xs text-slate-600">
            Pilih panduan tugas kelompok di bawah untuk membaca langkah kerja, pembagian peran, rubrik nilai, dan mengirim laporan.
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
            {showAcuan ? 'Semua (Termasuk Acuan)' : 'Hanya Kiriman Guru'}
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

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'semua' as const, label: 'Semua Jenis', theme: MENU_THEMES.teal },
          { id: 'proyek_praktik' as const, label: 'Tugas Proyek / Praktik', theme: MENU_THEMES.orange },
          { id: 'presentasi' as const, label: 'Tugas Presentasi', theme: MENU_THEMES.indigo },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setCategoryFilter(f.id)}
            className={`rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              categoryFilter === f.id ? f.theme.active : f.theme.inactive
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {displayedTasks.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-xs text-slate-600">
          Belum ada tugas kelompok terbit untuk filter ini. Aktifkan &ldquo;Semua (Termasuk Acuan)&rdquo; agar siswa bisa langsung melihat panduan standar.
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {displayedTasks.map((task) => {
            const isProyek = task.category === 'proyek_praktik';
            return (
              <div
                key={task.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4 space-y-3 hover:border-orange-300 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold text-white ${
                        isProyek ? 'bg-orange-600' : 'bg-indigo-600'
                      }`}
                    >
                      {isProyek ? <Hammer className="h-3 w-3" /> : <Presentation className="h-3 w-3" />}
                      <span>{task.categoryLabel}</span>
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                        task.isPublishedByTeacher ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {task.isPublishedByTeacher ? 'Diterbitkan Guru' : 'Acuan Siap Pakai'}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-navy-900 leading-snug">{task.title}</h4>
                  <p className="text-xs text-slate-600 line-clamp-2">{task.objective}</p>
                  <p className="text-[11px] text-slate-500">
                    {task.groupSizeLabel} · {task.durationLabel}
                    {task.dueDate ? ` · Tenggat: ${task.dueDate}` : ''}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                  <span className="text-[11px] text-slate-500">{task.steps.length} langkah · {task.rubric.length} kriteria nilai</span>
                  <button
                    type="button"
                    onClick={() => setActiveTask(task)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer ${
                      isProyek ? 'bg-orange-600 hover:bg-orange-700' : 'bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    <span>Buka Panduan &amp; Kirim</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
