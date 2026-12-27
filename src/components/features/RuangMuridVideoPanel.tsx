import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Send,
  Video,
} from 'lucide-react';
import { CLASSROOM_NAMES } from '../../lib/constants';
import { MENU_THEMES, getMenuTheme } from '../../lib/menuColors';
import { getDefaultVideoLessons } from '../../lib/videoPembelajaranLibrary';
import {
  fetchPublishedVideoLessons,
  submitVideoWatchRecord,
} from '../../lib/videoPembelajaranStore';
import type { VideoLesson, VideoPublishedItem } from '../../lib/videoPembelajaranTypes';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { VideoLessonPlayer } from './VideoLessonPlayer';

interface RuangMuridVideoPanelProps {
  user: AuthUser | null;
  selectedSubject: string;
}

export function RuangMuridVideoPanel({ user, selectedSubject }: RuangMuridVideoPanelProps) {
  const [published, setPublished] = useState<VideoPublishedItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAllReference, setShowAllReference] = useState(true);
  const [semesterFilter, setSemesterFilter] = useState<'semua' | 'Ganjil' | 'Genap'>('semua');
  const [activeId, setActiveId] = useState<string | null>(null);

  // Form konfirmasi selesai menonton
  const [studentName, setStudentName] = useState(user?.fullName || '');
  const [className, setClassName] = useState('X1');
  const [nisn, setNisn] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'info' | 'warning' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (user?.fullName) setStudentName(user.fullName);
  }, [user?.fullName]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchPublishedVideoLessons({ subject: selectedSubject });
      setPublished(res.data || []);
    } finally {
      setLoading(false);
    }
  }, [selectedSubject]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const displayedVideos = useMemo<Array<VideoLesson & { isPublished: boolean; targetClass?: string; publishedByName?: string }>>(() => {
    const pubIds = new Set(published.map((p) => p.id));
    const list: Array<VideoLesson & { isPublished: boolean; targetClass?: string; publishedByName?: string }> = published.map((p) => ({
      ...p,
      isPublished: true,
      targetClass: p.targetClass,
      publishedByName: p.publishedByName,
    }));

    if (showAllReference) {
      const defaults = getDefaultVideoLessons(selectedSubject);
      defaults.forEach((d) => {
        if (!pubIds.has(d.id)) {
          list.push({ ...d, isPublished: false });
        }
      });
    }

    if (semesterFilter === 'semua') return list;
    return list.filter((v) => v.semester === semesterFilter);
  }, [published, showAllReference, selectedSubject, semesterFilter]);

  useEffect(() => {
    if (displayedVideos.length > 0 && !displayedVideos.some((v) => v.id === activeId)) {
      setActiveId(displayedVideos[0].id);
    }
  }, [displayedVideos, activeId]);

  const activeVideo = useMemo(
    () => displayedVideos.find((v) => v.id === activeId) || displayedVideos[0] || null,
    [displayedVideos, activeId],
  );

  async function handleSubmitWatch(e: React.FormEvent) {
    e.preventDefault();
    if (!activeVideo) return;
    if (studentName.trim().length < 2) {
      setNotice({ variant: 'warning', message: 'Isi nama lengkap siswa terlebih dahulu.' });
      return;
    }
    setSubmitting(true);
    setNotice(null);
    try {
      const res = await submitVideoWatchRecord({
        videoId: activeVideo.id,
        videoTitle: activeVideo.title,
        subjectName: activeVideo.subjectName,
        semester: activeVideo.semester,
        studentName: studentName.trim(),
        className,
        nisn: nisn.trim() || undefined,
        summaryText: summaryText.trim() || 'Selesai menonton video pembelajaran.',
      });
      setSummaryText('');
      setNotice({
        variant: res.source === 'server' ? 'success' : 'info',
        message: res.message,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* Header & Filter */}
      <div className="rounded-xl border border-rose-200 bg-gradient-to-r from-rose-50 via-white to-sky-50 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <Video className="h-3.5 w-3.5" />
              <span>Video Pembelajaran — {selectedSubject}</span>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Tonton video yang dipublikasikan guru atau video acuan interaktif lengkap dengan narasi dan rangkuman.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setShowAllReference(true)}
              className={`rounded-lg border px-3 py-1.5 text-[11px] font-semibold cursor-pointer ${
                showAllReference ? MENU_THEMES.indigo.active : MENU_THEMES.indigo.inactive
              }`}
            >
              Semua (Termasuk Acuan)
            </button>
            <button
              type="button"
              onClick={() => setShowAllReference(false)}
              className={`rounded-lg border px-3 py-1.5 text-[11px] font-semibold cursor-pointer ${
                !showAllReference ? MENU_THEMES.emerald.active : MENU_THEMES.emerald.inactive
              }`}
            >
              Hanya Kiriman Guru ({published.length})
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['semua', 'Ganjil', 'Genap'] as const).map((sem, idx) => {
            const theme = getMenuTheme(idx + 2);
            return (
              <button
                key={sem}
                type="button"
                onClick={() => setSemesterFilter(sem)}
                className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                  semesterFilter === sem ? theme.active : theme.inactive
                }`}
              >
                {sem === 'semua' ? 'Semua Semester' : `Semester ${sem}`}
              </button>
            );
          })}
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
          Memuat daftar video pembelajaran...
        </div>
      ) : displayedVideos.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-xs text-slate-600">
          Belum ada video yang dipublikasikan guru untuk mata pelajaran {selectedSubject}.
          Klik tombol <strong>Semua (Termasuk Acuan)</strong> untuk menonton video acuan siap pakai.
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-2.5">
            {displayedVideos.map((vid, idx) => {
              const isActive = activeVideo?.id === vid.id;
              const theme = getMenuTheme(idx + 5);
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveId(vid.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer space-y-1.5 ${
                    isActive ? theme.active : theme.inactive
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold opacity-95">
                      Ep. {vid.episodeNumber} · {vid.semester}
                    </span>
                    <div className="flex items-center gap-1">
                      {vid.externalVideoUrl && (
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                            isActive ? 'bg-white/25 text-white' : 'bg-sky-600 text-white'
                          }`}
                        >
                          LINK
                        </span>
                      )}
                      {vid.isPublished && (
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                            isActive ? 'bg-white/25 text-white' : 'bg-emerald-600 text-white'
                          }`}
                        >
                          GURU
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs font-bold leading-snug">{vid.title}</p>
                  <p className={`text-[10px] ${isActive ? 'text-white/90' : 'opacity-80'}`}>
                    ±{vid.durationMinutes} mnt · {vid.scenes.length} adegan
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 space-y-4">
            {activeVideo && (
              <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      Semester {activeVideo.semester}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                      <Clock className="h-3 w-3" /> ±{activeVideo.durationMinutes} menit
                    </span>
                    {activeVideo.isPublished && (
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        <CheckCircle2 className="h-3 w-3" />
                        Kiriman {activeVideo.publishedByName || 'Guru Mapel'}
                      </span>
                    )}
                  </div>
                  <h4 className="text-base font-bold text-navy-900">{activeVideo.title}</h4>
                  <p className="text-xs text-slate-600">{activeVideo.summary}</p>
                </div>

                <VideoLessonPlayer
                  video={activeVideo}
                  onComplete={() =>
                    setNotice({
                      variant: 'success',
                      message: 'Hebat! Kamu sudah menonton seluruh adegan video. Silakan isi ringkasan singkat di bawah agar tercatat ke guru.',
                    })
                  }
                />

                <div className="rounded-lg border border-violet-200 bg-violet-50/60 p-3.5 text-xs space-y-1">
                  <p className="font-bold text-violet-900">Poin Penting &amp; Pertanyaan Refleksi</p>
                  <ul className="list-disc pl-4 space-y-0.5 text-violet-950">
                    {activeVideo.keyTakeaways.map((kt, i) => (
                      <li key={i}>{kt}</li>
                    ))}
                  </ul>
                  <p className="pt-1 text-violet-900">
                    <strong>Refleksi:</strong> {activeVideo.reflectionQuestion}
                  </p>
                </div>

                {/* Form Tandai Selesai Menonton */}
                <form
                  onSubmit={handleSubmitWatch}
                  className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4 space-y-3"
                >
                  <p className="text-xs font-bold text-emerald-950">
                    Tandai Selesai Menonton &amp; Kirim Ringkasan Singkat ke Guru
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    <input
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Nama lengkap siswa"
                      className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                    <select
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    >
                      {CLASSROOM_NAMES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <input
                      value={nisn}
                      onChange={(e) => setNisn(e.target.value)}
                      placeholder="NISN (opsional)"
                      className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={summaryText}
                    onChange={(e) => setSummaryText(e.target.value)}
                    placeholder="Tulis 1–2 kalimat poin utama yang kamu pahami atau jawaban refleksi..."
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{submitting ? 'Mengirim...' : 'Kirim Konfirmasi Menonton'}</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
