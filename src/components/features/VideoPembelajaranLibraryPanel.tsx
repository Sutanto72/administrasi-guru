import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  FileText,
  Globe,
  Link2,
  Loader2,
  Pencil,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  Trash2,
  Users,
  Video,
  X,
} from 'lucide-react';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY, SUBJECT_NAMES } from '../../lib/constants';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';
import { detectMediaProvider, MEDIA_PROVIDER_LABELS } from '../../lib/mediaLinks';
import { MENU_THEMES, getMenuTheme } from '../../lib/menuColors';
import { exportRowsToExcel } from '../../lib/tableExports';
import {
  formatVideoScriptForExport,
  getVideoLibrarySummaryStats,
} from '../../lib/videoPembelajaranLibrary';
import {
  fetchPublishedVideoLessons,
  fetchVideoWatchRecords,
  loadDraftVideoLessons,
  publishVideoLesson,
  resetDraftVideoLessons,
  saveDraftVideoLessons,
  unpublishVideoLesson,
} from '../../lib/videoPembelajaranStore';
import type {
  VideoLesson,
  VideoPublishedItem,
  VideoWatchRecord,
} from '../../lib/videoPembelajaranTypes';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { VideoLessonPlayer } from './VideoLessonPlayer';

interface VideoPembelajaranLibraryPanelProps {
  selectedSubject: string;
  onChangeSubject: (subject: string) => void;
  selectedGrade: 'X' | 'XI' | 'XII';
  selectedClass: string;
  selectedSemester: 'Ganjil' | 'Genap';
  user: AuthUser | null;
  refreshTrigger?: number;
}

type PanelMode = 'kelola' | 'semua-mapel' | 'rekap-siswa';

export function VideoPembelajaranLibraryPanel({
  selectedSubject,
  onChangeSubject,
  selectedGrade,
  selectedClass,
  selectedSemester,
  user,
  refreshTrigger = 0,
}: VideoPembelajaranLibraryPanelProps) {
  const [panelMode, setPanelMode] = useState<PanelMode>('kelola');
  const [videos, setVideos] = useState<VideoLesson[]>(() =>
    loadDraftVideoLessons(selectedSubject),
  );
  const [activeId, setActiveId] = useState<string | null>(null);
  const [publishedList, setPublishedList] = useState<VideoPublishedItem[]>([]);
  const [watches, setWatches] = useState<VideoWatchRecord[]>([]);
  const [loadingWatches, setLoadingWatches] = useState(false);

  // Publikasi ke Ruang Murid
  const [targetClass, setTargetClass] = useState<string>('Semua Kelas');
  const [publishingId, setPublishingId] = useState<string | null>(null);
  const [confirmUnpublishId, setConfirmUnpublishId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Form cepat tambah video lewat Link Guru
  const [showLinkForm, setShowLinkForm] = useState(false);
  const [quickLinkUrl, setQuickLinkUrl] = useState('');
  const [quickLinkTitle, setQuickLinkTitle] = useState('');
  const [quickLinkSummary, setQuickLinkSummary] = useState('');
  const [quickLinkSemester, setQuickLinkSemester] = useState<'Ganjil' | 'Genap'>(selectedSemester);
  const [quickLinkMinutes, setQuickLinkMinutes] = useState(8);
  const [quickLinkPublishNow, setQuickLinkPublishNow] = useState(true);

  // Editor pasang/ganti link langsung di video aktif
  const [inlineLinkInput, setInlineLinkInput] = useState('');

  // Form tambah / edit manual lengkap
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftSemester, setDraftSemester] = useState<'Ganjil' | 'Genap'>(selectedSemester);
  const [draftMinutes, setDraftMinutes] = useState(6);
  const [draftSummary, setDraftSummary] = useState('');
  const [draftExternalUrl, setDraftExternalUrl] = useState('');
  const [draftObjectives, setDraftObjectives] = useState('');
  const [draftTakeaways, setDraftTakeaways] = useState('');
  const [draftReflection, setDraftReflection] = useState('');

  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
  } | null>(null);

  const stats = useMemo(() => getVideoLibrarySummaryStats(), []);

  useEffect(() => {
    const next = loadDraftVideoLessons(selectedSubject);
    setVideos(next);
    setActiveId(next[0]?.id || null);
    setShowForm(false);
    setShowLinkForm(false);
    setEditingId(null);
    setConfirmDeleteId(null);
    setConfirmUnpublishId(null);
  }, [selectedSubject]);

  const activeVideo = useMemo(
    () => videos.find((v) => v.id === activeId) || videos[0] || null,
    [videos, activeId],
  );

  useEffect(() => {
    setInlineLinkInput(activeVideo?.externalVideoUrl || '');
  }, [activeVideo?.id, activeVideo?.externalVideoUrl]);

  const loadPublished = useCallback(async () => {
    const res = await fetchPublishedVideoLessons();
    setPublishedList(res.data || []);
  }, []);

  const loadWatches = useCallback(async () => {
    setLoadingWatches(true);
    try {
      const res = await fetchVideoWatchRecords({ subject: selectedSubject });
      setWatches(res.data || []);
    } finally {
      setLoadingWatches(false);
    }
  }, [selectedSubject]);

  useEffect(() => {
    void loadPublished();
  }, [loadPublished]);

  useEffect(() => {
    if (refreshTrigger > 0) {
      const next = loadDraftVideoLessons(selectedSubject);
      setVideos(next);
      if (next[0]?.id) setActiveId(next[0].id);
      void loadPublished();
    }
  }, [refreshTrigger, selectedSubject, loadPublished]);

  useEffect(() => {
    if (panelMode === 'rekap-siswa') {
      void loadWatches();
    }
  }, [panelMode, loadWatches]);

  const quickLinkPreview = useMemo(() => {
    if (!quickLinkUrl.trim()) return null;
    return detectMediaProvider(quickLinkUrl);
  }, [quickLinkUrl]);

  function getPublishedItem(videoId: string): VideoPublishedItem | undefined {
    return publishedList.find((p) => p.id === videoId);
  }

  async function handlePublishVideo(video: VideoLesson) {
    setPublishingId(video.id);
    setNotice(null);
    try {
      const res = await publishVideoLesson({
        ...video,
        gradeLevel: selectedGrade,
        targetClass,
        academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
        publishedByName: user?.fullName || `Guru ${selectedSubject}`,
        publishedByEmail: user?.email,
      });
      await loadPublished();
      setNotice({
        variant: res.source === 'server' ? 'success' : 'warning',
        message: res.message,
      });
    } finally {
      setPublishingId(null);
    }
  }

  async function handleUnpublish(id: string) {
    const res = await unpublishVideoLesson(id);
    setConfirmUnpublishId(null);
    await loadPublished();
    setNotice({ variant: 'info', message: res.message });
  }

  async function handleSaveQuickLinkVideo(e: React.FormEvent) {
    e.preventDefault();
    const detected = detectMediaProvider(quickLinkUrl);
    if (!detected.safeUrl) {
      setNotice({
        variant: 'warning',
        message: 'Masukkan link video yang valid (YouTube, Google Drive, Vimeo, atau tautan https:// lainnya).',
      });
      return;
    }
    const title = quickLinkTitle.trim() || `Video Pembelajaran ${selectedSubject} (${MEDIA_PROVIDER_LABELS[detected.provider]})`;
    const summary =
      quickLinkSummary.trim() ||
      `Video pembelajaran ${selectedSubject} yang dibagikan guru melalui ${MEDIA_PROVIDER_LABELS[detected.provider]}.`;

    const newVideo: VideoLesson = {
      id: `vid-link-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subjectName: selectedSubject,
      episodeNumber: videos.length + 1,
      title,
      semester: quickLinkSemester,
      fase: selectedGrade === 'X' ? 'Fase E' : 'Fase F',
      durationMinutes: Math.max(1, Math.min(180, quickLinkMinutes || 8)),
      summary,
      learningObjectives: [`Memahami poin utama dari tayangan "${title}".`],
      scenes: [
        {
          heading: '1. Pengantar Video Guru',
          keyPoints: [title, `Sumber: ${MEDIA_PROVIDER_LABELS[detected.provider]}`, summary],
          narration: summary,
          durationSeconds: 15,
        },
        {
          heading: '2. Simak & Catat Poin Penting',
          keyPoints: [
            'Perhatikan penjelasan utama pada video guru',
            'Catat rumus, istilah baru, atau contoh kasus',
            'Kirim ringkasan singkat setelah selesai menonton',
          ],
          narration: 'Tonton video yang disediakan guru sampai selesai, lalu tuliskan ringkasan singkat pada formulir di bawah pemutar.',
          durationSeconds: 18,
        },
      ],
      keyTakeaways: ['Simak seluruh penjelasan video guru dengan saksama.', 'Catat poin inti dan diskusikan di kelas bila ada pertanyaan.'],
      reflectionQuestion: 'Tuliskan 2 poin terpenting yang kamu pelajari dari video ini!',
      externalVideoUrl: detected.safeUrl,
      externalVideoTitle: title,
      sourceLabel: `Link Guru (${MEDIA_PROVIDER_LABELS[detected.provider]})`,
    };

    const next = [newVideo, ...videos];
    setVideos(next);
    setActiveId(newVideo.id);
    saveDraftVideoLessons(selectedSubject, next);
    setShowLinkForm(false);
    setQuickLinkUrl('');
    setQuickLinkTitle('');
    setQuickLinkSummary('');

    if (quickLinkPublishNow) {
      await handlePublishVideo(newVideo);
      return;
    }

    setNotice({
      variant: 'success',
      message: `Link video "${newVideo.title}" berhasil ditambahkan ke daftar ${selectedSubject}.`,
    });
  }

  function handleAttachInlineLink() {
    if (!activeVideo) return;
    const trimmed = inlineLinkInput.trim();
    if (!trimmed) {
      const updated = videos.map((v) =>
        v.id === activeVideo.id
          ? { ...v, externalVideoUrl: undefined, externalVideoTitle: undefined }
          : v,
      );
      setVideos(updated);
      saveDraftVideoLessons(selectedSubject, updated);
      setNotice({ variant: 'info', message: 'Link video eksternal dilepas. Video kembali menggunakan mode Slide Narasi Interaktif.' });
      return;
    }

    const detected = detectMediaProvider(trimmed);
    if (!detected.safeUrl) {
      setNotice({ variant: 'warning', message: 'Format link video belum valid. Gunakan alamat https:// (YouTube, Google Drive, Vimeo, atau MP4).' });
      return;
    }

    const updated = videos.map((v) =>
      v.id === activeVideo.id
        ? {
            ...v,
            externalVideoUrl: detected.safeUrl || undefined,
            externalVideoTitle: activeVideo.title,
            sourceLabel: `Acuan + Link Guru (${MEDIA_PROVIDER_LABELS[detected.provider]})`,
          }
        : v,
    );
    setVideos(updated);
    saveDraftVideoLessons(selectedSubject, updated);
    setNotice({
      variant: 'success',
      message: `Link ${MEDIA_PROVIDER_LABELS[detected.provider]} berhasil dipasang! Klik Publikasikan / Perbarui di Ruang Murid agar siswa dapat langsung menontonnya.`,
    });
  }

  function openNewForm() {
    setShowLinkForm(false);
    setEditingId(null);
    setDraftTitle('');
    setDraftSemester(selectedSemester);
    setDraftMinutes(6);
    setDraftSummary('');
    setDraftExternalUrl('');
    setDraftObjectives('Memahami konsep utama materi ini melalui tayangan video.');
    setDraftTakeaways('Pahami konsep inti dari tayangan.\nCatat contoh penerapan sehari-hari.');
    setDraftReflection('Apa poin paling menarik dari video pembelajaran ini?');
    setShowForm(true);
  }

  function openEditForm(video: VideoLesson) {
    setShowLinkForm(false);
    setEditingId(video.id);
    setDraftTitle(video.title);
    setDraftSemester(video.semester);
    setDraftMinutes(video.durationMinutes);
    setDraftSummary(video.summary);
    setDraftExternalUrl(video.externalVideoUrl || '');
    setDraftObjectives(video.learningObjectives.join('\n'));
    setDraftTakeaways(video.keyTakeaways.join('\n'));
    setDraftReflection(video.reflectionQuestion);
    setShowForm(true);
  }

  function handleSaveManualForm(e: React.FormEvent) {
    e.preventDefault();
    if (!draftTitle.trim() || !draftSummary.trim()) {
      setNotice({ variant: 'warning', message: 'Judul dan ringkasan video pembelajaran wajib diisi.' });
      return;
    }

    let safeUrl: string | undefined;
    if (draftExternalUrl.trim()) {
      const detected = detectMediaProvider(draftExternalUrl);
      if (!detected.safeUrl) {
        setNotice({ variant: 'warning', message: 'Link video eksternal tidak valid. Gunakan https://.' });
        return;
      }
      safeUrl = detected.safeUrl;
    }

    const existing = editingId ? videos.find((v) => v.id === editingId) : undefined;
    const objectives = draftObjectives.split('\n').map((s) => s.trim()).filter(Boolean);
    const takeaways = draftTakeaways.split('\n').map((s) => s.trim()).filter(Boolean);

    const built: VideoLesson = {
      id: editingId || `vid-manual-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subjectName: selectedSubject,
      episodeNumber: existing?.episodeNumber || videos.length + 1,
      title: draftTitle.trim(),
      semester: draftSemester,
      fase: selectedGrade === 'X' ? 'Fase E' : 'Fase F',
      durationMinutes: Math.max(1, Math.min(180, draftMinutes || 6)),
      summary: draftSummary.trim(),
      learningObjectives: objectives.length > 0 ? objectives : ['Memahami materi inti video.'],
      scenes:
        existing?.scenes && existing.scenes.length > 0
          ? existing.scenes
          : [
              {
                heading: '1. Pembuka & Ringkasan Materi',
                keyPoints: objectives.length > 0 ? objectives : [draftTitle.trim()],
                narration: draftSummary.trim(),
                durationSeconds: 18,
              },
              {
                heading: '2. Poin Inti & Kesimpulan',
                keyPoints: takeaways.length > 0 ? takeaways : [draftSummary.trim()],
                narration: takeaways.join(' ') || draftSummary.trim(),
                durationSeconds: 20,
              },
            ],
      keyTakeaways: takeaways.length > 0 ? takeaways : [draftSummary.trim()],
      reflectionQuestion: draftReflection.trim() || 'Apa poin penting yang kamu pelajari dari video ini?',
      externalVideoUrl: safeUrl,
      externalVideoTitle: safeUrl ? draftTitle.trim() : undefined,
      sourceLabel: existing?.sourceLabel || 'Disusun Guru',
    };

    const next = editingId
      ? videos.map((v) => (v.id === editingId ? built : v))
      : [built, ...videos];
    setVideos(next);
    setActiveId(built.id);
    saveDraftVideoLessons(selectedSubject, next);
    setShowForm(false);
    setEditingId(null);
    setNotice({
      variant: 'success',
      message: editingId
        ? 'Perubahan video pembelajaran disimpan. Klik Perbarui di Ruang Murid bila sudah dipublikasikan.'
        : 'Video pembelajaran baru berhasil ditambahkan ke daftar siap tayang.',
    });
  }

  function handleDeleteVideo(id: string) {
    const next = videos.filter((v) => v.id !== id);
    setVideos(next);
    saveDraftVideoLessons(selectedSubject, next);
    setConfirmDeleteId(null);
    if (activeId === id) setActiveId(next[0]?.id || null);
    setNotice({ variant: 'info', message: 'Video pembelajaran dihapus dari daftar lokal mata pelajaran ini.' });
  }

  function handleResetLibrary() {
    const restored = resetDraftVideoLessons(selectedSubject);
    setVideos(restored);
    setActiveId(restored[0]?.id || null);
    setNotice({
      variant: 'info',
      message: `Daftar video ${selectedSubject} dikembalikan ke paket acuan standar siap tayang.`,
    });
  }

  function handleExportScript(kind: 'word' | 'pdf', video: VideoLesson) {
    const content = formatVideoScriptForExport(video, {
      gradeLevel: selectedGrade,
      academicYear: SCHOOL_IDENTITY.defaultAcademicYear,
      teacherName: user?.fullName,
      teacherNip: user?.nip || undefined,
    });
    const docTitle = `Naskah Video - ${video.subjectName} - ${video.title}`;
    const subtitle = `SMAN 2 Buay Bahuga · Kelas ${selectedGrade} · Semester ${video.semester} · ${SCHOOL_IDENTITY.defaultAcademicYear}`;
    const meta = { teacherName: user?.fullName, teacherNip: user?.nip || undefined };
    if (kind === 'word') {
      void exportDocumentToWord(docTitle, subtitle, content, meta);
    } else {
      exportDocumentToPdf(docTitle, subtitle, content, meta);
    }
  }

  function handleExportWatchesExcel() {
    if (watches.length === 0) return;
    exportRowsToExcel(
      `Rekap_Menonton_Video_${selectedSubject.replace(/\s+/g, '_')}.xlsx`,
      `Rekap ${selectedSubject}`,
      watches.map((w) => ({
        'Waktu Selesai': new Date(w.watchedAt).toLocaleString('id-ID'),
        'Nama Siswa': w.studentName,
        Kelas: w.className,
        NISN: w.nisn || '-',
        'Judul Video': w.videoTitle,
        Semester: w.semester,
        'Ringkasan Siswa': w.summaryText,
      })),
    );
  }

  return (
    <div className="space-y-4">
      {/* Header Ringkasan */}
      <div className="rounded-xl border border-rose-200 bg-gradient-to-r from-rose-50 via-white to-indigo-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <Video className="h-3.5 w-3.5" />
              <span>Video Pembelajaran Siap Tayang (Semua 27 Mapel)</span>
            </div>
            <h3 className="text-base font-bold text-navy-900 sm:text-lg">
              {selectedSubject} — Kelas {selectedGrade} (Semester {selectedSemester})
            </h3>
            <p className="max-w-2xl text-xs text-slate-600">
              Seluruh <strong>{stats.subjectCount} mata pelajaran</strong> sudah memiliki{' '}
              <strong>{stats.totalVideos} paket video siap putar</strong> ({stats.ganjilCount} Ganjil +{' '}
              {stats.genapCount} Genap) dalam mode <strong>Slide Narasi Interaktif</strong> bersuara Bahasa Indonesia.
              Punya video sendiri di <strong>YouTube / Google Drive / Vimeo / MP4</strong>? Tinggal tempel linknya,
              lalu klik <strong>Publikasikan ke Ruang Murid</strong>!
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-rose-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-rose-700 tabular-nums">{stats.subjectCount}</p>
              <p className="text-[10px] font-semibold text-slate-600">Mapel Terisi</p>
            </div>
            <div className="rounded-lg border border-indigo-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-indigo-700 tabular-nums">{stats.totalVideos}</p>
              <p className="text-[10px] font-semibold text-slate-600">Video Siap Putar</p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-white px-3 py-2">
              <p className="font-mono text-lg font-extrabold text-emerald-700 tabular-nums">{publishedList.length}</p>
              <p className="text-[10px] font-semibold text-slate-600">Dipublikasikan</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-rose-200/60 pt-3">
          <button
            type="button"
            onClick={() => setPanelMode('kelola')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'kelola' ? MENU_THEMES.rose.active : MENU_THEMES.rose.inactive
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            <span>Kelola Video Mapel</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('semua-mapel')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'semua-mapel' ? MENU_THEMES.indigo.active : MENU_THEMES.indigo.inactive
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>Daftar 27 Mapel Terisi</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelMode('rekap-siswa')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              panelMode === 'rekap-siswa' ? MENU_THEMES.emerald.active : MENU_THEMES.emerald.inactive
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Rekap Menonton Siswa</span>
          </button>
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* MODE 1: KATALOG 27 MAPEL */}
      {panelMode === 'semua-mapel' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <h4 className="text-sm font-bold text-navy-900">
              Katalog Video Pembelajaran Seluruh 27 Mata Pelajaran
            </h4>
            <p className="text-xs text-slate-500">
              Klik mata pelajaran untuk memutar, menempel link video guru, dan menerbitkannya ke Ruang Murid.
            </p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {SUBJECT_NAMES.map((subject, idx) => {
              const theme = getMenuTheme(idx);
              const pubCount = publishedList.filter((p) => p.subjectName === subject).length;
              const isSelected = subject === selectedSubject;
              return (
                <button
                  key={subject}
                  type="button"
                  onClick={() => {
                    onChangeSubject(subject);
                    setPanelMode('kelola');
                  }}
                  className={`flex items-center justify-between rounded-lg border p-3 text-left transition-all cursor-pointer ${
                    isSelected ? theme.active : theme.inactive
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate text-xs font-bold">{idx + 1}. {subject}</p>
                    <p className={`mt-0.5 text-[11px] ${isSelected ? 'text-white/90' : 'opacity-80'}`}>
                      2 video interaktif (Ganjil &amp; Genap)
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      isSelected
                        ? theme.activeBadge
                        : pubCount > 0
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white/80 text-slate-700'
                    }`}
                  >
                    {pubCount > 0 ? `${pubCount} Terbit` : 'Siap'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 2: REKAP MENONTON SISWA */}
      {panelMode === 'rekap-siswa' && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div>
              <h4 className="text-sm font-bold text-navy-900">
                Rekap Siswa Selesai Menonton Video — {selectedSubject}
              </h4>
              <p className="text-xs text-slate-500">
                Daftar siswa yang telah menonton video dan mengirim ringkasan singkat dari Ruang Murid.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void loadWatches()}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingWatches ? 'animate-spin' : ''}`} />
                <span>Muat Ulang</span>
              </button>
              <button
                type="button"
                onClick={handleExportWatchesExcel}
                disabled={watches.length === 0}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Unduh Excel</span>
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-2.5">Siswa</th>
                  <th className="px-4 py-2.5">Kelas</th>
                  <th className="px-4 py-2.5">Judul Video</th>
                  <th className="px-4 py-2.5">Ringkasan Siswa</th>
                  <th className="px-4 py-2.5">Waktu Selesai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loadingWatches ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      Memuat rekap menonton siswa...
                    </td>
                  </tr>
                ) : watches.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      Belum ada siswa yang mengirim konfirmasi menonton video untuk mata pelajaran {selectedSubject}.
                    </td>
                  </tr>
                ) : (
                  watches.map((w) => (
                    <tr key={w.id} className="hover:bg-slate-50">
                      <td className="px-4 py-2.5 font-semibold text-navy-900">
                        {w.studentName}
                        {w.nisn && <span className="ml-1 font-mono text-[10px] text-slate-500">({w.nisn})</span>}
                      </td>
                      <td className="px-4 py-2.5 font-medium">{w.className}</td>
                      <td className="px-4 py-2.5 max-w-[200px] truncate">{w.videoTitle}</td>
                      <td className="px-4 py-2.5 max-w-[260px] truncate text-slate-600">{w.summaryText}</td>
                      <td className="px-4 py-2.5 text-slate-500 whitespace-nowrap">
                        {new Date(w.watchedAt).toLocaleString('id-ID')}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODE 3: KELOLA VIDEO MAPEL */}
      {panelMode === 'kelola' && (
        <div className="space-y-4">
          {/* Toolbar Aksi */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setShowLinkForm((v) => !v);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  showLinkForm ? MENU_THEMES.sky.active : MENU_THEMES.sky.inactive
                }`}
              >
                <Link2 className="h-3.5 w-3.5" />
                <span>Tambah via Link Video</span>
              </button>
              <button
                type="button"
                onClick={openNewForm}
                className="inline-flex items-center gap-1.5 rounded-md border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Video Manual</span>
              </button>
              <button
                type="button"
                onClick={handleResetLibrary}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Acuan</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-[11px] font-semibold text-slate-600">Target Kelas:</label>
              <select
                value={targetClass}
                onChange={(e) => setTargetClass(e.target.value)}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              >
                <option value="Semua Kelas">Semua Kelas (X1–XII10)</option>
                <option value={selectedClass}>Kelas Saat Ini ({selectedClass})</option>
                {CLASSROOM_NAMES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Form Cepat Tempel Link Video Guru */}
          {showLinkForm && (
            <form
              onSubmit={handleSaveQuickLinkVideo}
              className="rounded-xl border border-sky-300 bg-sky-50/70 p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-sky-950">
                  Tambah Video Baru dari Link Guru — {selectedSubject}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowLinkForm(false)}
                  className="rounded p-1 text-slate-500 hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-xs text-sky-900">
                Tempel link video yang sudah Anda miliki dari <strong>YouTube</strong>, <strong>Google Drive</strong>,{' '}
                <strong>Vimeo</strong>, atau tautan file <strong>MP4</strong>. Aplikasi otomatis mengenali pemutar videonya agar langsung bisa ditonton siswa.
              </p>
              <div className="grid gap-3 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Link Video (URL)</label>
                  <input
                    value={quickLinkUrl}
                    onChange={(e) => setQuickLinkUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=... atau link Google Drive"
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                  {quickLinkPreview?.safeUrl && (
                    <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                      Terdeteksi: {MEDIA_PROVIDER_LABELS[quickLinkPreview.provider]}{' '}
                      {quickLinkPreview.embedUrl ? '· Siap diputar langsung di dalam aplikasi' : '· Dibuka sebagai tautan aman'}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-4">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Judul Video</label>
                  <input
                    value={quickLinkTitle}
                    onChange={(e) => setQuickLinkTitle(e.target.value)}
                    placeholder="Contoh: Pembahasan Lengkap Materi Bab 1"
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Semester</label>
                  <select
                    value={quickLinkSemester}
                    onChange={(e) => setQuickLinkSemester(e.target.value as 'Ganjil' | 'Genap')}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="Ganjil">Ganjil</option>
                    <option value="Genap">Genap</option>
                  </select>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-12">
                <div className="sm:col-span-10">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Catatan / Ringkasan untuk Siswa (Opsional)</label>
                  <input
                    value={quickLinkSummary}
                    onChange={(e) => setQuickLinkSummary(e.target.value)}
                    placeholder="Tonton sampai menit terakhir lalu tulis 2 kesimpulan penting..."
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Durasi (mnt)</label>
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={quickLinkMinutes}
                    onChange={(e) => setQuickLinkMinutes(Number(e.target.value) || 8)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono"
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={quickLinkPublishNow}
                    onChange={(e) => setQuickLinkPublishNow(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  <span>Langsung publikasikan ke Ruang Murid ({targetClass})</span>
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowLinkForm(false)}
                    className="rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-sky-700 cursor-pointer"
                  >
                    <Link2 className="h-3.5 w-3.5" />
                    <span>Simpan Link Video</span>
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Form Tambah / Edit Manual */}
          {showForm && (
            <form
              onSubmit={handleSaveManualForm}
              className="rounded-xl border border-blue-200 bg-blue-50/40 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-navy-900">
                  {editingId ? 'Ubah Video Pembelajaran' : 'Tambah Video Pembelajaran Baru'} — {selectedSubject}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded p-1 text-slate-500 hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Judul Video</label>
                  <input
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Semester</label>
                  <select
                    value={draftSemester}
                    onChange={(e) => setDraftSemester(e.target.value as 'Ganjil' | 'Genap')}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="Ganjil">Ganjil</option>
                    <option value="Genap">Genap</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Durasi (Menit)</label>
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={draftMinutes}
                    onChange={(e) => setDraftMinutes(Number(e.target.value) || 6)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Link Video Eksternal (Opsional — YouTube / Google Drive / Vimeo / MP4)</label>
                <input
                  value={draftExternalUrl}
                  onChange={(e) => setDraftExternalUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Ringkasan Video</label>
                <textarea
                  rows={2}
                  value={draftSummary}
                  onChange={(e) => setDraftSummary(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Tujuan Belajar (1 baris per poin)</label>
                  <textarea
                    rows={2}
                    value={draftObjectives}
                    onChange={(e) => setDraftObjectives(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Rangkuman Inti (1 baris per poin)</label>
                  <textarea
                    rows={2}
                    value={draftTakeaways}
                    onChange={(e) => setDraftTakeaways(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Pertanyaan Refleksi Siswa</label>
                <input
                  value={draftReflection}
                  onChange={(e) => setDraftReflection(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
                >
                  Simpan Video
                </button>
              </div>
            </form>
          )}

          {/* Daftar Kartu Video + Pemutar Langsung */}
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-2.5">
              {videos.map((vid, idx) => {
                const pub = getPublishedItem(vid.id);
                const isActive = activeVideo?.id === vid.id;
                const theme = getMenuTheme(idx + 4);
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
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold opacity-95">
                        <Video className="h-3 w-3" />
                        Episode {vid.episodeNumber} · {vid.semester}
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
                        {pub && (
                          <span
                            className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                              isActive ? 'bg-white/25 text-white' : 'bg-emerald-600 text-white'
                            }`}
                          >
                            TERBIT
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-xs font-bold leading-snug">{vid.title}</p>
                    <div className={`flex flex-wrap items-center gap-2 text-[10px] ${isActive ? 'text-white/90' : 'opacity-80'}`}>
                      <span>±{vid.durationMinutes} mnt</span>
                      <span>·</span>
                      <span>{vid.scenes.length} adegan</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8">
              {activeVideo ? (
                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        Episode {activeVideo.episodeNumber} · {activeVideo.semester}
                      </span>
                      <span className="rounded bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-800">
                        {activeVideo.fase}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                        <Clock className="h-3 w-3" /> ±{activeVideo.durationMinutes} menit
                      </span>
                      {getPublishedItem(activeVideo.id) && (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" />
                          Aktif di Ruang Murid ({getPublishedItem(activeVideo.id)?.targetClass})
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-navy-900">{activeVideo.title}</h4>
                    <p className="text-xs text-slate-600">{activeVideo.summary}</p>
                  </div>

                  {/* Pemutar Video Dual-Mode */}
                  <VideoLessonPlayer video={activeVideo} />

                  {/* Tempel / Ganti Link Video Langsung */}
                  <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3 space-y-2">
                    <label className="flex items-center gap-1.5 text-xs font-bold text-sky-950">
                      <Link2 className="h-3.5 w-3.5" />
                      <span>Punya Video Sendiri? Pasang / Ganti Link (YouTube / Google Drive / Vimeo / MP4)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <input
                        value={inlineLinkInput}
                        onChange={(e) => setInlineLinkInput(e.target.value)}
                        placeholder="Tempel link video di sini, lalu klik Pasang Link..."
                        className="min-w-[220px] flex-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleAttachInlineLink}
                        className="rounded-md bg-sky-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-sky-700 cursor-pointer"
                      >
                        Pasang Link
                      </button>
                    </div>
                  </div>

                  {/* Tombol Publikasi & Ekspor */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={publishingId === activeVideo.id}
                        onClick={() => void handlePublishVideo(activeVideo)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                      >
                        {publishingId === activeVideo.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Send className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {getPublishedItem(activeVideo.id)
                            ? 'Perbarui di Ruang Murid'
                            : 'Publikasikan ke Ruang Murid'}
                        </span>
                      </button>

                      {getPublishedItem(activeVideo.id) &&
                        (confirmUnpublishId === activeVideo.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => void handleUnpublish(activeVideo.id)}
                              className="rounded bg-rose-600 px-2.5 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                            >
                              Ya, Tarik
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmUnpublishId(null)}
                              className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmUnpublishId(activeVideo.id)}
                            className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                          >
                            Tarik
                          </button>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditForm(activeVideo)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Ubah</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExportScript('word', activeVideo)}
                        className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 cursor-pointer"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Naskah Word</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExportScript('pdf', activeVideo)}
                        className="inline-flex items-center gap-1 rounded-md border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Naskah PDF</span>
                      </button>
                      {confirmDeleteId === activeVideo.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDeleteVideo(activeVideo.id)}
                            className="rounded bg-rose-600 px-2 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                          >
                            Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded border border-slate-300 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(activeVideo.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                          title="Hapus video"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Ringkasan Tujuan & Refleksi */}
                  <div className="grid gap-3 sm:grid-cols-2 text-xs">
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3">
                      <p className="font-bold text-emerald-900">Tujuan Belajar</p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-emerald-950">
                        {activeVideo.learningObjectives.map((obj, i) => (
                          <li key={i}>{obj}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-lg border border-violet-200 bg-violet-50/60 p-3">
                      <p className="font-bold text-violet-900">Rangkuman &amp; Refleksi</p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-violet-950">
                        {activeVideo.keyTakeaways.map((kt, i) => (
                          <li key={i}>{kt}</li>
                        ))}
                      </ul>
                      <p className="mt-1.5 text-violet-900">
                        <strong>Refleksi:</strong> {activeVideo.reflectionQuestion}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-xs text-slate-500">
                  Belum ada video untuk mata pelajaran ini. Klik Tambah via Link Video atau Reset Acuan.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
