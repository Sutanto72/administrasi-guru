import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Download,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  ImagePlus,
  Loader2,
  RefreshCw,
  Search,
  Send,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { apiFetch } from '../../lib/api';
import { CLASSROOM_NAMES } from '../../lib/constants';
import { isDriveUnauthorizedError } from '../../lib/googleDrive';
import { notifyGuruAnnouncementsChanged } from '../../lib/guruAnnouncements';
import { OFFICIAL_GURU_NIP_LIST } from '../../lib/guruNipDirectory';
import {
  buildRohisDailyRecapPdfBlob,
  exportRohisDailyRecapExcel,
  exportRohisDailyRecapWord,
  formatIndonesianDateLabel,
  loadLocalRohisHistory,
  saveLocalRohisHistoryItem,
  saveRohisRecapPdfToDrive,
  type QuranAyahItem,
  type RohisAssignment,
  type RohisConfig,
  type RohisMentorSubmission,
  type RohisReport,
  type RohisReportStatus,
} from '../../lib/rohisExports';
import {
  compressRohisProofPhoto,
  formatRohisReadingRange,
  getJuzMeta,
  getSurahOptionsForJuz,
  JUZ_LIST,
  ROHIS_FLOWER_PRESETS,
  ROHIS_GROUP_NUMBER_PRESETS,
  TAJWID_SECTIONS,
} from '../../lib/rohisQuranData';
import type { AuthUser } from '../../types/app';
import { GoogleDriveButton } from '../ui/GoogleDriveButton';
import { NoticeBanner } from '../ui/NoticeBanner';
import { SignatureCaptureBox } from '../ui/SignatureCaptureBox';

interface RohisTadarusPanelProps {
  mode: 'pembina' | 'murid';
  user?: AuthUser | null;
  dbConnected?: boolean;
}

type PembinaSubTab = 'tadarus' | 'tugas' | 'pendamping' | 'pembina_utama';
type MuridSubTab = 'tadarus' | 'tajwid' | 'laporan';

const STATUS_BADGE: Record<RohisReportStatus, string> = {
  'Menunggu Verifikasi': 'border-amber-200 bg-amber-50 text-amber-800',
  Diterima: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  'Perlu Perbaikan': 'border-rose-200 bg-rose-50 text-rose-800',
};

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function findTeacherNipByName(name: string): string {
  const found = OFFICIAL_GURU_NIP_LIST.find((g) => g.name === name);
  return found?.nip || '';
}

function findDefaultTeacherName(user?: AuthUser | null): string {
  if (user?.fullName) {
    const lower = user.fullName.toLowerCase();
    const matched = OFFICIAL_GURU_NIP_LIST.find((g) =>
      g.name.toLowerCase().includes(lower.split(',')[0].trim().slice(0, 10)),
    );
    if (matched) return matched.name;
  }
  return OFFICIAL_GURU_NIP_LIST[0]?.name || '';
}

export function RohisTadarusPanel({
  mode,
  user = null,
}: RohisTadarusPanelProps) {
  const isPembina = mode === 'pembina';
  const { isConnected: isDriveConnected, markUnauthorized } = useGoogleDrive();
  const { saveToDevice, folderName: deviceFolderName, mode: deviceMode } = useDeviceStorage();

  const [pembinaTab, setPembinaTab] = useState<PembinaSubTab>('tadarus');
  const [muridTab, setMuridTab] = useState<MuridSubTab>('tadarus');

  // Shared Notice
  const [notice, setNotice] = useState<{
    variant: 'success' | 'info' | 'warning' | 'error';
    message: string;
  } | null>(null);

  // Quran Reader State
  const [selectedJuz, setSelectedJuz] = useState<number>(1);
  const [ayahs, setAyahs] = useState<QuranAyahItem[]>([]);
  const [quranLoading, setQuranLoading] = useState(false);
  const [quranError, setQuranError] = useState<string | null>(null);
  const [showTranslation, setShowTranslation] = useState(true);
  const [arabicSize, setArabicSize] = useState<number>(24);

  // Tajwid Search
  const [tajwidSearch, setTajwidSearch] = useState('');

  // Shared Config & Assignments
  const [config, setConfig] = useState<RohisConfig>({
    mainAdvisorName: 'Belum dipilih',
    mainAdvisorNip: '',
    mainAdvisorSignatureDataUrl: null,
  });
  const [advisorDraft, setAdvisorDraft] = useState<string>(OFFICIAL_GURU_NIP_LIST[0]?.name || '');
  const [advisorSigDraft, setAdvisorSigDraft] = useState<string | undefined>(undefined);
  const [savingAdvisor, setSavingAdvisor] = useState(false);

  const [assignments, setAssignments] = useState<RohisAssignment[]>([]);
  const [loadingAssignments, setLoadingAssignments] = useState(false);

  // Pembina Assignment Form
  const [assignTitle, setAssignTitle] = useState('Tadarus Al-Qur\'an Pekanan Rohis');
  const [assignGroupMode, setAssignGroupMode] = useState<'nomor' | 'bunga'>('nomor');
  const [assignGroupValue, setAssignGroupValue] = useState('Kelompok 1');
  const [assignTargetClass, setAssignTargetClass] = useState<string>('');
  const [assignJuz, setAssignJuz] = useState(1);
  const [assignSurahNo, setAssignSurahNo] = useState<number>(1);
  const [assignAyatStart, setAssignAyatStart] = useState<number>(1);
  const [assignAyatEnd, setAssignAyatEnd] = useState<number>(7);
  const [assignDueDate, setAssignDueDate] = useState<string>(todayIso());
  const [assignTeacher, setAssignTeacher] = useState<string>(() => findDefaultTeacherName(user));
  const [assignNotes, setAssignNotes] = useState(
    'Bacalah dengan tartil dan perhatikan hukum tajwid. Kirimkan laporan beserta foto bukti kegiatan kepada Guru Pendamping.',
  );
  const [publishingAssign, setPublishingAssign] = useState(false);
  const [confirmDeleteAssignId, setConfirmDeleteAssignId] = useState<string | null>(null);

  // Pembina Reports (Ruang Guru Pendamping) & Rekap Pembina Utama
  const [reports, setReports] = useState<RohisReport[]>([]);
  const [loadingReports, setLoadingReports] = useState(false);
  const [mentorSubmissions, setMentorSubmissions] = useState<RohisMentorSubmission[]>([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);
  const [recapDate, setRecapDate] = useState<string>(todayIso());
  const [showAllDates, setShowAllDates] = useState(false);
  const [teacherFilter, setTeacherFilter] = useState<string>(() => findDefaultTeacherName(user));
  const [reportSearch, setReportSearch] = useState('');
  const [mentorSignature, setMentorSignature] = useState<string | undefined>(undefined);
  const [mentorNote, setMentorNote] = useState<string>('');
  const [sendingToMainAdvisor, setSendingToMainAdvisor] = useState(false);
  const [confirmDeleteSubId, setConfirmDeleteSubId] = useState<string | null>(null);
  const [busyExport, setBusyExport] = useState<'pdf' | 'mentor_pdf' | 'word' | 'excel' | 'drive' | 'hp' | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<{ src: string; caption: string } | null>(null);
  const [confirmDeleteReportId, setConfirmDeleteReportId] = useState<string | null>(null);
  const [statusNoteDrafts, setStatusNoteDrafts] = useState<Record<string, string>>({});
  const [updatingReportId, setUpdatingReportId] = useState<string | null>(null);

  // Murid Form State
  const [availableClasses, setAvailableClasses] = useState<string[]>(CLASSROOM_NAMES);
  const [reportClass, setReportClass] = useState<string>(CLASSROOM_NAMES[0] || 'X1');
  const [classStudents, setClassStudents] = useState<Array<{ id: string; full_name: string; class_name: string }>>([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [manualStudentName, setManualStudentName] = useState<string>('');

  const [reportAssignmentId, setReportAssignmentId] = useState<string | null>(null);
  const [reportGroupMode, setReportGroupMode] = useState<'nomor' | 'bunga'>('nomor');
  const [reportGroupValue, setReportGroupValue] = useState<string>('Kelompok 1');
  const [reportDate, setReportDate] = useState<string>(todayIso());
  const [reportJuz, setReportJuz] = useState<number>(1);
  const [reportSurahNo, setReportSurahNo] = useState<number>(1);
  const [reportAyatStart, setReportAyatStart] = useState<number>(1);
  const [reportAyatEnd, setReportAyatEnd] = useState<number>(7);
  const [reportTeacher, setReportTeacher] = useState<string>(OFFICIAL_GURU_NIP_LIST[0]?.name || '');
  const [reportNotes, setReportNotes] = useState<string>('');
  const [reportPhoto, setReportPhoto] = useState<string | null>(null);
  const [studentSignature, setStudentSignature] = useState<string | undefined>(undefined);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [submittingReport, setSubmittingReport] = useState(false);
  const [localHistory, setLocalHistory] = useState<RohisReport[]>(() => loadLocalRohisHistory());

  // Sync default assign teacher & mentor filter when user logs in
  useEffect(() => {
    if (isPembina && user) {
      const def = findDefaultTeacherName(user);
      setAssignTeacher(def);
      setTeacherFilter(def);
    }
  }, [isPembina, user]);

  // Surah options derived from Juz
  const assignSurahOptions = useMemo(() => getSurahOptionsForJuz(assignJuz), [assignJuz]);
  const reportSurahOptions = useMemo(() => getSurahOptionsForJuz(reportJuz), [reportJuz]);

  useEffect(() => {
    const first = assignSurahOptions[0];
    if (first && !assignSurahOptions.some((s) => s.surahNumber === assignSurahNo)) {
      setAssignSurahNo(first.surahNumber);
      setAssignAyatStart(first.startAyat);
      setAssignAyatEnd(first.endAyat);
    }
  }, [assignSurahOptions, assignSurahNo]);

  useEffect(() => {
    const first = reportSurahOptions[0];
    if (first && !reportSurahOptions.some((s) => s.surahNumber === reportSurahNo)) {
      setReportSurahNo(first.surahNumber);
      setReportAyatStart(first.startAyat);
      setReportAyatEnd(first.endAyat);
    }
  }, [reportSurahOptions, reportSurahNo]);

  // Load Quran Juz
  const fetchJuz = useCallback(async (juz: number) => {
    setQuranLoading(true);
    setQuranError(null);
    try {
      const resp = await fetch(`/api/rohis/quran/juz/${juz}`);
      const json = (await resp.json()) as { ayahs?: QuranAyahItem[]; message?: string };
      if (!resp.ok) {
        throw new Error(json.message || 'Gagal memuat teks Al-Qur\'an.');
      }
      setAyahs(json.ayahs || []);
    } catch (err) {
      setAyahs([]);
      setQuranError(err instanceof Error ? err.message : 'Gagal memuat teks Al-Qur\'an.');
    } finally {
      setQuranLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchJuz(selectedJuz);
  }, [selectedJuz, fetchJuz]);

  // Load Assignments & Config
  const loadAssignments = useCallback(async () => {
    setLoadingAssignments(true);
    try {
      const resp = await fetch('/api/rohis/assignments');
      if (!resp.ok) return;
      const json = (await resp.json()) as { data?: RohisAssignment[]; config?: RohisConfig };
      if (Array.isArray(json.data)) setAssignments(json.data);
      if (json.config) {
        setConfig(json.config);
        if (json.config.mainAdvisorName && json.config.mainAdvisorName !== 'Belum dipilih') {
          setAdvisorDraft(json.config.mainAdvisorName);
        }
        setAdvisorSigDraft(json.config.mainAdvisorSignatureDataUrl || undefined);
      }
    } catch {
      // ignore initial offline error
    } finally {
      setLoadingAssignments(false);
    }
  }, []);

  useEffect(() => {
    void loadAssignments();
  }, [loadAssignments]);

  // Load Pembina Reports & Mentor Submissions
  const loadReports = useCallback(async () => {
    if (!isPembina || !user) return;
    setLoadingReports(true);
    setLoadingSubmissions(true);
    try {
      const query = showAllDates ? '' : `?date=${encodeURIComponent(recapDate)}`;
      const [repRes, subRes] = await Promise.all([
        apiFetch<{ data: RohisReport[]; config?: RohisConfig }>(`/api/rohis/reports${query}`),
        apiFetch<{ data: RohisMentorSubmission[]; config?: RohisConfig }>(`/api/rohis/mentor-submissions${query}`),
      ]);
      setReports(repRes.data || []);
      setMentorSubmissions(subRes.data || []);
      const cfg = repRes.config || subRes.config;
      if (cfg) {
        setConfig(cfg);
        if (cfg.mainAdvisorName && cfg.mainAdvisorName !== 'Belum dipilih') {
          setAdvisorDraft(cfg.mainAdvisorName);
        }
        setAdvisorSigDraft(cfg.mainAdvisorSignatureDataUrl || undefined);
      }
    } catch {
      // silent if forbidden or offline
    } finally {
      setLoadingReports(false);
      setLoadingSubmissions(false);
    }
  }, [isPembina, user, recapDate, showAllDates]);

  useEffect(() => {
    void loadReports();
  }, [loadReports]);

  // Sync existing mentor signature draft when teacher or date changes
  useEffect(() => {
    const existing = mentorSubmissions.find(
      (m) => m.activityDate === recapDate && m.mentorTeacherName === teacherFilter,
    );
    if (existing) {
      setMentorSignature(existing.mentorSignatureDataUrl);
      setMentorNote(existing.notes || '');
    } else {
      setMentorSignature(undefined);
      setMentorNote('');
    }
  }, [recapDate, teacherFilter, mentorSubmissions]);

  // Load Students by Class (Ruang Murid connected to Ruang TU Database)
  const loadStudentsForClass = useCallback(async (cls: string) => {
    if (isPembina) return;
    setLoadingStudents(true);
    try {
      const resp = await fetch(`/api/rohis/students-by-class?className=${encodeURIComponent(cls)}`);
      if (!resp.ok) {
        setClassStudents([]);
        return;
      }
      const json = (await resp.json()) as {
        availableClasses?: string[];
        data?: Array<{ id: string; full_name: string; class_name: string }>;
      };
      if (Array.isArray(json.availableClasses) && json.availableClasses.length > 0) {
        setAvailableClasses(json.availableClasses);
      }
      const list = json.data || [];
      setClassStudents(list);
      setSelectedStudentId(list[0]?.id || '');
    } catch {
      setClassStudents([]);
    } finally {
      setLoadingStudents(false);
    }
  }, [isPembina]);

  useEffect(() => {
    if (!isPembina) {
      void loadStudentsForClass(reportClass);
    }
  }, [isPembina, reportClass, loadStudentsForClass]);

  // Group ayahs by Surah for beautiful reading layout
  const groupedAyahs = useMemo(() => {
    const groups: Array<{
      surahNumber: number;
      surahName: string;
      surahArabicName: string;
      ayahs: QuranAyahItem[];
    }> = [];
    for (const a of ayahs) {
      const last = groups[groups.length - 1];
      if (!last || last.surahNumber !== a.surahNumber) {
        groups.push({
          surahNumber: a.surahNumber,
          surahName: a.surahName,
          surahArabicName: a.surahArabicName,
          ayahs: [a],
        });
      } else {
        last.ayahs.push(a);
      }
    }
    return groups;
  }, [ayahs]);

  // Filtered Tajwid sections
  const filteredTajwid = useMemo(() => {
    const q = tajwidSearch.trim().toLowerCase();
    if (!q) return TAJWID_SECTIONS;
    return TAJWID_SECTIONS.map((sec) => ({
      ...sec,
      rules: sec.rules.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.explanation.toLowerCase().includes(q) ||
          r.latinExample.toLowerCase().includes(q) ||
          (r.letters || '').toLowerCase().includes(q),
      ),
    })).filter((sec) => sec.title.toLowerCase().includes(q) || sec.rules.length > 0);
  }, [tajwidSearch]);

  // Laporan terfilter khusus Guru Pendamping (tab Laporan Guru Pendamping)
  const mentorReports = useMemo(() => {
    const q = reportSearch.trim().toLowerCase();
    return reports
      .filter((r) => {
        if (teacherFilter !== 'semua' && r.reportToTeacherName !== teacherFilter) return false;
        if (!q) return true;
        return (
          r.studentName.toLowerCase().includes(q) ||
          r.groupName.toLowerCase().includes(q) ||
          r.className.toLowerCase().includes(q) ||
          r.surahName.toLowerCase().includes(q) ||
          r.reportToTeacherName.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const g = a.groupName.localeCompare(b.groupName, 'id', { numeric: true });
        if (g !== 0) return g;
        const c = a.className.localeCompare(b.className, 'id', { numeric: true });
        if (c !== 0) return c;
        return a.studentName.localeCompare(b.studentName, 'id');
      });
  }, [reports, teacherFilter, reportSearch]);

  // Daftar guru pendamping yang memiliki laporan masuk pada tanggal aktif
  const mentorsWithReports = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of reports) {
      counts.set(r.reportToTeacherName, (counts.get(r.reportToTeacherName) || 0) + 1);
    }
    return counts;
  }, [reports]);

  // Laporan yang SUDAH dikirim & ditandatangani Guru Pendamping -> diterima di Rekap Pembina Utama
  const mainAdvisorReportIds = useMemo(() => {
    const set = new Set<string>();
    for (const sub of mentorSubmissions) {
      for (const rid of sub.reportIds) set.add(rid);
    }
    return set;
  }, [mentorSubmissions]);

  const mainAdvisorReports = useMemo(() => {
    const list = reports.filter((r) => mainAdvisorReportIds.has(r.id));
    return [...list].sort((a, b) => {
      const t = a.reportToTeacherName.localeCompare(b.reportToTeacherName, 'id');
      if (t !== 0) return t;
      const g = a.groupName.localeCompare(b.groupName, 'id', { numeric: true });
      if (g !== 0) return g;
      return a.studentName.localeCompare(b.studentName, 'id');
    });
  }, [reports, mainAdvisorReportIds]);

  const currentMentorSubmission = useMemo(
    () => mentorSubmissions.find((m) => m.activityDate === recapDate && m.mentorTeacherName === teacherFilter) || null,
    [mentorSubmissions, recapDate, teacherFilter],
  );

  const mainAdvisorStats = useMemo(() => {
    const groups = new Set(mainAdvisorReports.map((r) => r.groupName)).size;
    const withPhoto = mainAdvisorReports.filter((r) => Boolean(r.photoDataUrl)).length;
    return {
      mentors: mentorSubmissions.length,
      groups,
      students: mainAdvisorReports.length,
      withPhoto,
    };
  }, [mainAdvisorReports, mentorSubmissions]);

  // Handlers: Pembina
  async function handleSaveMainAdvisor(overrideSig?: string | null) {
    if (!user) {
      setNotice({ variant: 'warning', message: 'Masuk akun Guru/Pembina terlebih dahulu untuk menyimpan data Pembina Utama Rohis.' });
      return;
    }
    setSavingAdvisor(true);
    setNotice(null);
    try {
      const sigToSave = overrideSig !== undefined ? overrideSig : (advisorSigDraft || null);
      const res = await apiFetch<{ data: RohisConfig; message: string }>('/api/rohis/config', {
        method: 'POST',
        body: JSON.stringify({
          mainAdvisorName: advisorDraft,
          mainAdvisorNip: findTeacherNipByName(advisorDraft),
          mainAdvisorSignatureDataUrl: sigToSave,
        }),
      });
      setConfig(res.data);
      setAdvisorSigDraft(res.data.mainAdvisorSignatureDataUrl || undefined);
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan Pembina Utama Rohis.' });
    } finally {
      setSavingAdvisor(false);
    }
  }

  async function handleSendToMainAdvisor() {
    if (!user) {
      setNotice({ variant: 'warning', message: 'Masuk akun Guru Pendamping terlebih dahulu.' });
      return;
    }
    if (!teacherFilter || teacherFilter === 'semua') {
      setNotice({ variant: 'warning', message: 'Pilih satu nama Guru Pendamping terlebih dahulu.' });
      return;
    }
    if (showAllDates) {
      setNotice({ variant: 'warning', message: 'Matikan centang "Semua" dan pilih tanggal kegiatan yang ingin dikirim ke Pembina Utama.' });
      return;
    }
    const ownReports = reports.filter(
      (r) => r.activityDate === recapDate && r.reportToTeacherName === teacherFilter,
    );
    if (ownReports.length === 0) {
      setNotice({ variant: 'warning', message: `Belum ada laporan siswa yang masuk untuk Guru Pendamping ${teacherFilter} pada tanggal ${recapDate}.` });
      return;
    }
    if (!mentorSignature) {
      setNotice({ variant: 'warning', message: 'Silakan bubuhkan Tanda Tangan Guru Pendamping (gores layar atau unggah foto TTD) terlebih dahulu.' });
      return;
    }

    setSendingToMainAdvisor(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ data: RohisMentorSubmission; message: string }>('/api/rohis/mentor-submissions', {
        method: 'POST',
        body: JSON.stringify({
          activityDate: recapDate,
          mentorTeacherName: teacherFilter,
          mentorTeacherNip: findTeacherNipByName(teacherFilter),
          mentorSignatureDataUrl: mentorSignature,
          notes: mentorNote.trim(),
          reportIds: ownReports.map((r) => r.id),
        }),
      });
      setMentorSubmissions((prev) => {
        const rest = prev.filter((m) => m.id !== res.data.id);
        return [res.data, ...rest];
      });
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal mengirim laporan ke Pembina Utama.' });
    } finally {
      setSendingToMainAdvisor(false);
    }
  }

  async function handleDeleteMentorSubmission(id: string) {
    try {
      await apiFetch(`/api/rohis/mentor-submissions/${id}`, { method: 'DELETE' });
      setMentorSubmissions((prev) => prev.filter((m) => m.id !== id));
      setConfirmDeleteSubId(null);
      setNotice({ variant: 'success', message: 'Kiriman Guru Pendamping dihapus dari Rekap Pembina Utama.' });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus kiriman.' });
    }
  }

  async function handlePublishAssignment(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      setNotice({ variant: 'warning', message: 'Masuk akun Guru/Pembina terlebih dahulu untuk mempublikasikan tugas tadarus.' });
      return;
    }
    const cleanGroup = assignGroupValue.trim();
    if (!cleanGroup) {
      setNotice({ variant: 'warning', message: 'Isi nama kelompok (pilih Kelompok 1–30 atau ketik nama bunga).' });
      return;
    }
    const chosenSurah = assignSurahOptions.find((s) => s.surahNumber === assignSurahNo);
    setPublishingAssign(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ data: RohisAssignment; message: string }>('/api/rohis/assignments', {
        method: 'POST',
        body: JSON.stringify({
          title: assignTitle.trim() || `Tadarus ${cleanGroup} — Juz ${assignJuz}`,
          groupName: cleanGroup,
          targetClass: assignTargetClass || '',
          juz: assignJuz,
          surahNumber: chosenSurah?.surahNumber ?? null,
          surahName: chosenSurah?.name ?? null,
          ayatStart: assignAyatStart,
          ayatEnd: assignAyatEnd,
          dueDate: assignDueDate,
          reportToTeacherName: assignTeacher,
          reportToTeacherNip: findTeacherNipByName(assignTeacher),
          notes: assignNotes,
        }),
      });
      setAssignments((prev) => [res.data, ...prev]);
      notifyGuruAnnouncementsChanged();
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal mempublikasikan tugas tadarus.' });
    } finally {
      setPublishingAssign(false);
    }
  }

  async function handleDeleteAssignment(id: string) {
    try {
      await apiFetch(`/api/rohis/assignments/${id}`, { method: 'DELETE' });
      setAssignments((prev) => prev.filter((a) => a.id !== id));
      setConfirmDeleteAssignId(null);
      notifyGuruAnnouncementsChanged();
      setNotice({ variant: 'success', message: 'Tugas tadarus dihapus dari Ruang Murid.' });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus tugas.' });
    }
  }

  async function handleUpdateReportStatus(reportId: string, status: RohisReportStatus) {
    setUpdatingReportId(reportId);
    try {
      const res = await apiFetch<{ data: RohisReport; message: string }>(`/api/rohis/reports/${reportId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({
          status,
          reviewerNote: statusNoteDrafts[reportId] || '',
        }),
      });
      setReports((prev) => prev.map((r) => (r.id === reportId ? res.data : r)));
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memperbarui status laporan.' });
    } finally {
      setUpdatingReportId(null);
    }
  }

  async function handleDeleteReport(reportId: string) {
    try {
      await apiFetch(`/api/rohis/reports/${reportId}`, { method: 'DELETE' });
      setReports((prev) => prev.filter((r) => r.id !== reportId));
      setConfirmDeleteReportId(null);
      setNotice({ variant: 'success', message: 'Laporan tadarus dihapus.' });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus laporan.' });
    }
  }

  // Export A4: Laporan Guru Pendamping maupun Rekap Pembina Utama (1 berkas tabel A4)
  const activeDateKey = showAllDates ? 'semua' : recapDate;
  const activeMainSig = advisorSigDraft ?? config.mainAdvisorSignatureDataUrl ?? null;

  function triggerBlobDownload(blob: Blob, fileName: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function handleExportMentorPdf() {
    setBusyExport('mentor_pdf');
    try {
      const name = teacherFilter !== 'semua' ? teacherFilter : 'Guru Pendamping';
      const blob = buildRohisDailyRecapPdfBlob(
        mentorReports,
        config,
        activeDateKey,
        `Guru Pendamping: ${name}`,
        {
          singleMentorName: teacherFilter !== 'semua' ? teacherFilter : undefined,
          singleMentorNip: teacherFilter !== 'semua' ? findTeacherNipByName(teacherFilter) : undefined,
          singleMentorSignatureDataUrl: mentorSignature || currentMentorSubmission?.mentorSignatureDataUrl || null,
          mainAdvisorSignatureDataUrl: activeMainSig,
          titleOverride: 'LAPORAN GURU PENDAMPING TADARUS AL-QUR\'AN ROHIS',
        },
      );
      triggerBlobDownload(blob, `Laporan_Guru_Pendamping_Rohis_A4_${activeDateKey}.pdf`);
      setNotice({ variant: 'success', message: 'PDF A4 Laporan Guru Pendamping berhasil diunduh.' });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal membuat PDF Laporan Guru Pendamping.' });
    } finally {
      setBusyExport(null);
    }
  }

  function handleExportMainPdf() {
    setBusyExport('pdf');
    try {
      const blob = buildRohisDailyRecapPdfBlob(
        mainAdvisorReports,
        config,
        activeDateKey,
        `Rekap Seluruh Guru Pendamping (${mentorSubmissions.length} Pengirim)`,
        {
          mentorSubmissions,
          mainAdvisorSignatureDataUrl: activeMainSig,
          titleOverride: 'LAPORAN KEGIATAN TADARUS AL-QUR\'AN ROHIS (REKAP PEMBINA UTAMA)',
        },
      );
      triggerBlobDownload(blob, `Laporan_Kegiatan_Rohis_A4_SMAN2BB_${activeDateKey}.pdf`);
      setNotice({ variant: 'success', message: 'PDF 1 berkas tabel Laporan Kegiatan Rohis ukuran A4 berhasil diunduh (lengkap Kop, TTD Guru Pendamping & Pembina Utama).' });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal membuat PDF rekap A4.' });
    } finally {
      setBusyExport(null);
    }
  }

  async function handleExportMainWord() {
    setBusyExport('word');
    try {
      await exportRohisDailyRecapWord(
        mainAdvisorReports,
        config,
        activeDateKey,
        `Rekap Seluruh Guru Pendamping (${mentorSubmissions.length} Pengirim)`,
        {
          mentorSubmissions,
          mainAdvisorSignatureDataUrl: activeMainSig,
          titleOverride: 'LAPORAN KEGIATAN TADARUS AL-QUR\'AN ROHIS (REKAP PEMBINA UTAMA)',
        },
      );
      setNotice({ variant: 'success', message: 'Dokumen Word A4 Rekap Pembina Utama Rohis berhasil diunduh.' });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal membuat file Word.' });
    } finally {
      setBusyExport(null);
    }
  }

  function handleExportMainExcel() {
    setBusyExport('excel');
    try {
      exportRohisDailyRecapExcel(mainAdvisorReports, activeDateKey, mentorSubmissions);
      setNotice({ variant: 'success', message: 'Excel Rekap Pembina Utama Rohis berhasil diunduh.' });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal membuat file Excel.' });
    } finally {
      setBusyExport(null);
    }
  }

  async function handleSaveMainHp() {
    setBusyExport('hp');
    try {
      const blob = buildRohisDailyRecapPdfBlob(
        mainAdvisorReports,
        config,
        activeDateKey,
        `Rekap Seluruh Guru Pendamping (${mentorSubmissions.length} Pengirim)`,
        {
          mentorSubmissions,
          mainAdvisorSignatureDataUrl: activeMainSig,
          titleOverride: 'LAPORAN KEGIATAN TADARUS AL-QUR\'AN ROHIS (REKAP PEMBINA UTAMA)',
        },
      );
      const saved = await saveToDevice(blob, `Laporan_Kegiatan_Rohis_A4_SMAN2BB_${activeDateKey}.pdf`, 'Rohis Tadarus');
      setNotice({ variant: 'success', message: `Laporan Kegiatan Rohis A4 disimpan ke ${saved.locationLabel}.` });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan ke HP.' });
    } finally {
      setBusyExport(null);
    }
  }

  async function handleSaveMainDrive() {
    setBusyExport('drive');
    try {
      const blob = buildRohisDailyRecapPdfBlob(
        mainAdvisorReports,
        config,
        activeDateKey,
        `Rekap Seluruh Guru Pendamping (${mentorSubmissions.length} Pengirim)`,
        {
          mentorSubmissions,
          mainAdvisorSignatureDataUrl: activeMainSig,
          titleOverride: 'LAPORAN KEGIATAN TADARUS AL-QUR\'AN ROHIS (REKAP PEMBINA UTAMA)',
        },
      );
      const uploaded = await saveRohisRecapPdfToDrive(blob, activeDateKey, mainAdvisorReports.length, 'Rekap Pembina Utama');
      setNotice({ variant: 'success', message: `Laporan Kegiatan Rohis A4 tersimpan di Google Drive (${uploaded.folderName}).` });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan ke Google Drive.' });
    } finally {
      setBusyExport(null);
    }
  }

  // Handlers: Murid
  function applyAssignmentToReportForm(item: RohisAssignment) {
    setReportAssignmentId(item.id);
    if (ROHIS_GROUP_NUMBER_PRESETS.includes(item.groupName)) {
      setReportGroupMode('nomor');
    } else {
      setReportGroupMode('bunga');
    }
    setReportGroupValue(item.groupName);
    setReportJuz(item.juz);
    if (item.surahNumber) setReportSurahNo(item.surahNumber);
    if (item.ayatStart) setReportAyatStart(item.ayatStart);
    if (item.ayatEnd) setReportAyatEnd(item.ayatEnd);
    setReportTeacher(item.reportToTeacherName);
    setMuridTab('laporan');
    setNotice({ variant: 'info', message: `Formulir diisi otomatis dari tugas ${item.groupName} (Juz ${item.juz}). Lengkapi kelas, nama siswa, dan foto bukti.` });
  }

  async function handlePhotoUpload(file: File | null) {
    if (!file) return;
    setPhotoBusy(true);
    try {
      const compressed = await compressRohisProofPhoto(file, 960, 0.72);
      setReportPhoto(compressed);
      setNotice({ variant: 'success', message: 'Foto bukti kegiatan tadarus berhasil dimuat dan dikompres otomatis.' });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memproses foto.' });
    } finally {
      setPhotoBusy(false);
    }
  }

  async function handleSubmitStudentReport(e: React.FormEvent) {
    e.preventDefault();
    const chosenStudent = classStudents.find((s) => s.id === selectedStudentId);
    const finalName = chosenStudent?.full_name || manualStudentName.trim();
    if (!finalName) {
      setNotice({ variant: 'warning', message: 'Pilih nama siswa berdasarkan kelas (atau ketik manual jika daftar kelas belum tersedia).' });
      return;
    }
    const cleanGroup = reportGroupValue.trim();
    if (!cleanGroup) {
      setNotice({ variant: 'warning', message: 'Pilih atau ketik nama kelompok Anda.' });
      return;
    }
    const chosenSurah = reportSurahOptions.find((s) => s.surahNumber === reportSurahNo) || reportSurahOptions[0];
    if (!chosenSurah) {
      setNotice({ variant: 'warning', message: 'Pilih surat yang dibaca.' });
      return;
    }
    if (reportAyatEnd < reportAyatStart) {
      setNotice({ variant: 'warning', message: 'Ayat selesai harus sama atau lebih besar dari ayat mulai.' });
      return;
    }
    if (!studentSignature) {
      setNotice({ variant: 'warning', message: 'Silakan bubuhkan Tanda Tangan Siswa terlebih dahulu (gores layar atau unggah foto TTD).' });
      return;
    }

    setSubmittingReport(true);
    setNotice(null);
    try {
      const resp = await fetch('/api/rohis/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assignmentId: reportAssignmentId,
          groupName: cleanGroup,
          className: reportClass,
          studentId: chosenStudent?.id || null,
          studentName: finalName,
          activityDate: reportDate,
          juz: reportJuz,
          surahNumber: chosenSurah.surahNumber,
          surahName: chosenSurah.name,
          ayatStart: reportAyatStart,
          ayatEnd: reportAyatEnd,
          reportToTeacherName: reportTeacher,
          reportToTeacherNip: findTeacherNipByName(reportTeacher),
          notes: reportNotes.trim(),
          photoDataUrl: reportPhoto,
          studentSignatureDataUrl: studentSignature,
        }),
      });
      const json = (await resp.json()) as { data?: RohisReport; message?: string };
      if (!resp.ok || !json.data) {
        throw new Error(json.message || 'Gagal mengirim laporan tadarus.');
      }
      saveLocalRohisHistoryItem(json.data);
      setLocalHistory(loadLocalRohisHistory());
      setReportNotes('');
      setReportPhoto(null);
      setStudentSignature(undefined);
      setReportAssignmentId(null);
      setNotice({ variant: 'success', message: json.message || 'Laporan tadarus berhasil dikirim!' });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal mengirim laporan tadarus.' });
    } finally {
      setSubmittingReport(false);
    }
  }

  // Reusable Quran 30 Juz Reader UI
  const currentJuzMeta = getJuzMeta(selectedJuz);
  const quranReaderSection = (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedJuz}
              onChange={(e) => setSelectedJuz(Number(e.target.value))}
              className="rounded-md border border-emerald-300 bg-white px-3 py-1.5 text-sm font-bold text-navy-900"
            >
              {JUZ_LIST.map((j) => (
                <option key={j.juz} value={j.juz}>
                  Juz {j.juz} — {j.startSummary}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={selectedJuz <= 1}
              onClick={() => setSelectedJuz((j) => Math.max(1, j - 1))}
              className="rounded-md border border-emerald-300 bg-white p-1.5 disabled:opacity-40 cursor-pointer"
              aria-label="Juz sebelumnya"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={selectedJuz >= 30}
              onClick={() => setSelectedJuz((j) => Math.min(30, j + 1))}
              className="rounded-md border border-emerald-300 bg-white p-1.5 disabled:opacity-40 cursor-pointer"
              aria-label="Juz berikutnya"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <p className="text-xs text-emerald-900">
            Cakupan: <strong>{currentJuzMeta.startSummary}</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setArabicSize((s) => Math.max(18, s - 2))}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-bold hover:bg-slate-50 cursor-pointer"
          >
            A-
          </button>
          <button
            type="button"
            onClick={() => setArabicSize((s) => Math.min(36, s + 2))}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-bold hover:bg-slate-50 cursor-pointer"
          >
            A+
          </button>
          <label className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showTranslation}
              onChange={(e) => setShowTranslation(e.target.checked)}
              className="accent-emerald-700"
            />
            <span>Terjemahan Indonesia</span>
          </label>
        </div>
      </div>

      {quranLoading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-16 text-sm text-slate-600">
          <Loader2 className="h-5 w-5 animate-spin text-emerald-700" />
          <span>Memuat teks Al-Qur&apos;an Juz {selectedJuz}...</span>
        </div>
      ) : quranError ? (
        <NoticeBanner
          variant="warning"
          message={quranError}
          action={
            <button
              type="button"
              onClick={() => void fetchJuz(selectedJuz)}
              className="rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              Coba Lagi
            </button>
          }
        />
      ) : (
        <div className="space-y-4">
          {groupedAyahs.map((grp) => (
            <div key={grp.surahNumber} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-navy-900 px-4 py-2.5 text-white">
                <div className="text-xs font-bold">
                  QS. {grp.surahNumber}. {grp.surahName}
                </div>
                <div className="text-lg font-semibold" dir="rtl">
                  {grp.surahArabicName}
                </div>
              </div>
              {grp.surahNumber !== 9 && grp.surahNumber !== 1 && grp.ayahs[0]?.numberInSurah === 1 && (
                <p className="border-b border-slate-100 bg-emerald-50/40 py-3 text-center text-2xl text-emerald-950" dir="rtl">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
              )}
              <div className="divide-y divide-slate-100">
                {grp.ayahs.map((a) => (
                  <div key={a.number} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <span className="mt-1 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full border border-emerald-300 bg-emerald-50 px-2 text-[11px] font-bold text-emerald-900">
                        {a.numberInSurah}
                      </span>
                      <p
                        dir="rtl"
                        className="flex-1 text-right font-serif leading-[2.2] text-slate-900"
                        style={{ fontSize: `${arabicSize}px` }}
                      >
                        {a.arab}
                      </p>
                    </div>
                    {showTranslation && a.translation && (
                      <p className="pl-10 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {a.translation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // Reusable Group Name Input (Kelompok 1–30 OR manual flower name)
  function renderGroupPicker(
    groupMode: 'nomor' | 'bunga',
    setGroupMode: (m: 'nomor' | 'bunga') => void,
    groupValue: string,
    setGroupValue: (v: string) => void,
  ) {
    return (
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-xs font-semibold text-slate-700">Kelompok</label>
          <div className="flex gap-1 text-[10px] font-semibold">
            <button
              type="button"
              onClick={() => {
                setGroupMode('nomor');
                if (!ROHIS_GROUP_NUMBER_PRESETS.includes(groupValue)) setGroupValue('Kelompok 1');
              }}
              className={`rounded border px-2 py-0.5 cursor-pointer ${
                groupMode === 'nomor'
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-300 bg-white text-slate-600'
              }`}
            >
              Nomor 1–30
            </button>
            <button
              type="button"
              onClick={() => {
                setGroupMode('bunga');
                if (ROHIS_GROUP_NUMBER_PRESETS.includes(groupValue)) setGroupValue('Kelompok Mawar');
              }}
              className={`rounded border px-2 py-0.5 cursor-pointer ${
                groupMode === 'bunga'
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-300 bg-white text-slate-600'
              }`}
            >
              Ketik Nama Bunga
            </button>
          </div>
        </div>
        {groupMode === 'nomor' ? (
          <select
            value={ROHIS_GROUP_NUMBER_PRESETS.includes(groupValue) ? groupValue : 'Kelompok 1'}
            onChange={(e) => setGroupValue(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
          >
            {ROHIS_GROUP_NUMBER_PRESETS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        ) : (
          <div className="space-y-1.5">
            <input
              value={groupValue}
              onChange={(e) => setGroupValue(e.target.value)}
              placeholder="Contoh: Kelompok Mawar / Melati / Anggrek"
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
            />
            <div className="flex flex-wrap gap-1">
              {ROHIS_FLOWER_PRESETS.slice(0, 8).map((flower) => (
                <button
                  key={flower}
                  type="button"
                  onClick={() => setGroupValue(`Kelompok ${flower}`)}
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 cursor-pointer"
                >
                  {flower}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Navigasi Sub-Tab Rohis */}
      <div className="rounded-xl border border-emerald-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="flex items-center gap-2 text-base font-bold text-navy-900">
              <BookOpen className="h-5 w-5 text-emerald-700" />
              <span>
                {isPembina
                  ? 'Ruang Tadarus, Tugas Kelompok & Rekap Rohis'
                  : 'Ruang Tadarus 30 Juz, Tajwid & Laporan Rohis'}
              </span>
            </h4>
            <p className="text-xs text-slate-600">
              {isPembina
                ? `Pembina Utama Rohis: ${config.mainAdvisorName}${config.mainAdvisorNip ? ` (NIP. ${config.mainAdvisorNip})` : ''}`
                : 'Baca Al-Qur\'an 30 Juz, pelajari tata cara baca / Tajwid, dan kirim laporan tadarus beserta foto bukti ke Guru Pendamping.'}
            </p>
          </div>
          {isPembina && !isDriveConnected && <GoogleDriveButton label="Hubungkan Drive" compact />}
        </div>

        <div className="flex flex-wrap gap-2">
          {isPembina
            ? ([
                { id: 'tadarus', label: 'Ruang Tadarus (30 Juz)' },
                { id: 'tugas', label: 'Tugas & Pembina Utama' },
                { id: 'pendamping', label: `Laporan Guru Pendamping (${reports.length})` },
                { id: 'pembina_utama', label: `Rekap Pembina Utama (${mentorSubmissions.length})` },
              ] as const).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPembinaTab(t.id)}
                  className={`rounded-md border px-3.5 py-2 text-xs font-bold cursor-pointer ${
                    pembinaTab === t.id
                      ? 'border-emerald-800 bg-emerald-800 text-white'
                      : 'border-slate-300 bg-white text-navy-900 hover:bg-slate-50'
                  }`}
                >
                  {t.label}
                </button>
              ))
            : ([
                { id: 'tadarus', label: 'Ruang Tadarus (30 Juz)' },
                { id: 'tajwid', label: 'Tata Cara Baca / Tajwid' },
                { id: 'laporan', label: `Tugas & Kirim Laporan (${assignments.length})` },
              ] as const).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMuridTab(t.id)}
                  className={`rounded-md border px-3.5 py-2 text-xs font-bold cursor-pointer ${
                    muridTab === t.id
                      ? 'border-emerald-800 bg-emerald-800 text-white'
                      : 'border-slate-300 bg-white text-navy-900 hover:bg-slate-50'
                  }`}
                >
                  {t.label}
                </button>
              ))}
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* ================= RUANG GURU ================= */}
      {isPembina && pembinaTab === 'tadarus' && quranReaderSection}

      {isPembina && pembinaTab === 'tugas' && (
        <div className="space-y-4">
          {/* Penetapan Pembina Utama Rohis */}
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-navy-900">
              <UserCheck className="h-4 w-4 text-indigo-700" />
              <span>Penetapan Pembina Utama Rohis</span>
            </div>
            <p className="text-xs text-slate-600">
              Laporan yang sudah diverifikasi dan ditandatangani setiap <strong>Guru Pendamping</strong> akan dikirim ke ruang <strong>Rekap Pembina Utama</strong> untuk disatukan dalam 1 berkas laporan kegiatan kertas <strong>A4</strong>.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={advisorDraft}
                onChange={(e) => setAdvisorDraft(e.target.value)}
                className="flex-1 min-w-[240px] rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
              >
                {OFFICIAL_GURU_NIP_LIST.map((g) => (
                  <option key={g.nip} value={g.name}>
                    {g.name} — NIP. {g.nip}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={savingAdvisor}
                onClick={() => void handleSaveMainAdvisor()}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer"
              >
                {savingAdvisor && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Simpan Pembina Utama</span>
              </button>
            </div>
          </div>

          {/* Form Buat & Publikasikan Tugas Tadarus */}
          <form onSubmit={(e) => void handlePublishAssignment(e)} className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div>
              <h5 className="text-sm font-bold text-navy-900">Buat Informasi &amp; Tugas Baca Al-Qur&apos;an</h5>
              <p className="text-[11px] text-slate-600">
                Saat dipublikasikan, informasi otomatis tampil di <strong>Pengumuman Sekolah (Ruang Murid)</strong> sesuai pilihan kelas dan di daftar tugas Rohis.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Judul Tugas / Informasi</label>
                <input
                  required
                  value={assignTitle}
                  onChange={(e) => setAssignTitle(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                />
              </div>
              {renderGroupPicker(assignGroupMode, setAssignGroupMode, assignGroupValue, setAssignGroupValue)}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Pilih Juz</label>
                <select
                  value={assignJuz}
                  onChange={(e) => setAssignJuz(Number(e.target.value))}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                >
                  {JUZ_LIST.map((j) => (
                    <option key={j.juz} value={j.juz}>
                      Juz {j.juz}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Pilih Surat</label>
                <select
                  value={assignSurahNo}
                  onChange={(e) => {
                    const no = Number(e.target.value);
                    setAssignSurahNo(no);
                    const opt = assignSurahOptions.find((s) => s.surahNumber === no);
                    if (opt) {
                      setAssignAyatStart(opt.startAyat);
                      setAssignAyatEnd(opt.endAyat);
                    }
                  }}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                >
                  {assignSurahOptions.map((s) => (
                    <option key={s.surahNumber} value={s.surahNumber}>
                      {s.surahNumber}. {s.name} ({s.startAyat}–{s.endAyat})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Ayat Mulai</label>
                <input
                  type="number"
                  min={1}
                  max={286}
                  value={assignAyatStart}
                  onChange={(e) => setAssignAyatStart(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Ayat Sampai</label>
                <input
                  type="number"
                  min={1}
                  max={286}
                  value={assignAyatEnd}
                  onChange={(e) => setAssignAyatEnd(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Guru Pendamping</label>
                <select
                  value={assignTeacher}
                  onChange={(e) => setAssignTeacher(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                >
                  {OFFICIAL_GURU_NIP_LIST.map((g) => (
                    <option key={g.nip} value={g.name}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Pilih Kelas (Pengumuman Sekolah)</label>
                <select
                  value={assignTargetClass}
                  onChange={(e) => setAssignTargetClass(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                >
                  <option value="">Semua Kelas</option>
                  {CLASSROOM_NAMES.map((cls) => (
                    <option key={cls} value={cls}>
                      Kelas {cls}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Tanggal / Jadwal Kegiatan</label>
                <input
                  type="date"
                  value={assignDueDate}
                  onChange={(e) => setAssignDueDate(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Arahan / Catatan Tugas</label>
              <textarea
                rows={2}
                value={assignNotes}
                onChange={(e) => setAssignNotes(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={publishingAssign}
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-60 cursor-pointer"
            >
              {publishingAssign ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
              <span>Publikasikan ke Ruang Murid</span>
            </button>
          </form>

          {/* Daftar Tugas Dipublikasikan */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h5 className="text-sm font-bold text-navy-900">Tugas &amp; Pengumuman Rohis Aktif ({assignments.length})</h5>
              <button
                type="button"
                disabled={loadingAssignments}
                onClick={() => void loadAssignments()}
                className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold cursor-pointer"
              >
                <RefreshCw className={`h-3 w-3 ${loadingAssignments ? 'animate-spin' : ''}`} />
                <span>Muat Ulang</span>
              </button>
            </div>
            {assignments.length === 0 ? (
              <p className="py-4 text-center text-xs text-slate-500">Belum ada tugas tadarus yang dipublikasikan.</p>
            ) : (
              <div className="space-y-2">
                {assignments.map((a) => (
                  <div key={a.id} className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/60 p-3 text-xs">
                    <div className="space-y-0.5">
                      <p className="font-bold text-navy-900">
                        {a.groupName} · {a.title}{' '}
                        <span className="ml-1 rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-800">
                          {a.targetClass ? `Kelas ${a.targetClass}` : 'Semua Kelas'}
                        </span>
                      </p>
                      <p className="text-emerald-800 font-semibold">{formatRohisReadingRange(a)}</p>
                      <p className="text-slate-600">
                        Guru Pendamping: <strong>{a.reportToTeacherName}</strong> · Jadwal: {formatIndonesianDateLabel(a.dueDate)}
                      </p>
                      {a.notes && <p className="text-slate-500">{a.notes}</p>}
                    </div>
                    {confirmDeleteAssignId === a.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => void handleDeleteAssignment(a.id)}
                          className="rounded bg-red-700 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                        >
                          Ya, Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteAssignId(null)}
                          className="rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteAssignId(a.id)}
                        className="rounded border border-red-200 bg-white p-1.5 text-red-700 hover:bg-red-50 cursor-pointer"
                        title="Hapus tugas"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {isPembina && pembinaTab === 'pendamping' && (
        <div className="space-y-4">
          {/* Filter Guru Pendamping */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Tanggal Kegiatan</label>
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    disabled={showAllDates}
                    value={recapDate}
                    onChange={(e) => setRecapDate(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs disabled:bg-slate-100"
                  />
                  <label className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showAllDates}
                      onChange={(e) => setShowAllDates(e.target.checked)}
                      className="accent-navy-900"
                    />
                    <span>Semua</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Guru Pendamping</label>
                <select
                  value={teacherFilter}
                  onChange={(e) => setTeacherFilter(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                >
                  {OFFICIAL_GURU_NIP_LIST.map((g) => {
                    const cnt = mentorsWithReports.get(g.name) || 0;
                    return (
                      <option key={g.nip} value={g.name}>
                        {g.name}{cnt > 0 ? ` (${cnt} laporan)` : ''}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Cari Nama / Kelompok / Kelas</label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    value={reportSearch}
                    onChange={(e) => setReportSearch(e.target.value)}
                    placeholder="Cari siswa..."
                    className="w-full rounded-md border border-slate-300 bg-white pl-8 pr-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  disabled={loadingReports}
                  onClick={() => void loadReports()}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loadingReports ? 'animate-spin' : ''}`} />
                  <span>Muat Ulang</span>
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-950">
              <p className="font-bold">
                Ruang Laporan Guru Pendamping: {teacherFilter} ({mentorReports.length} siswa)
              </p>
              <p className="text-[11px]">
                Menampilkan khusus laporan siswa yang dikirim kepada <strong>{teacherFilter}</strong>, tersusun otomatis secara sistematis. Setelah ditandatangani, kirimkan ke <strong>Pembina Utama Rohis ({config.mainAdvisorName})</strong>.
              </p>
            </div>
          </div>

          {/* Tabel Sistematis Laporan Siswa untuk Guru Pendamping */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            {mentorReports.length === 0 ? (
              <p className="py-12 text-center text-xs text-slate-500">
                Belum ada laporan siswa untuk Guru Pendamping <strong>{teacherFilter}</strong> pada {formatIndonesianDateLabel(activeDateKey)}.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-navy-900 text-white">
                    <tr>
                      <th className="px-3 py-2.5 text-center w-10">No</th>
                      <th className="px-3 py-2.5">Kelompok</th>
                      <th className="px-3 py-2.5">Nama Siswa &amp; Kelas</th>
                      <th className="px-3 py-2.5">Bacaan Al-Qur&apos;an</th>
                      <th className="px-3 py-2.5 text-center">Foto</th>
                      <th className="px-3 py-2.5 text-center">TTD Siswa</th>
                      <th className="px-3 py-2.5">Catatan &amp; Verifikasi</th>
                      <th className="px-3 py-2.5 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {mentorReports.map((r, idx) => (
                      <tr key={r.id} className="align-top hover:bg-slate-50/70">
                        <td className="px-3 py-2.5 text-center font-semibold text-slate-600">{idx + 1}</td>
                        <td className="px-3 py-2.5 font-semibold text-navy-900">{r.groupName}</td>
                        <td className="px-3 py-2.5">
                          <p className="font-bold text-navy-900">{r.studentName}</p>
                          <p className="text-[11px] text-slate-500">Kelas {r.className} · {r.activityDate}</p>
                        </td>
                        <td className="px-3 py-2.5">
                          <p className="font-semibold text-emerald-800">{formatRohisReadingRange(r)}</p>
                          {r.notes && <p className="text-[11px] text-slate-500">{r.notes}</p>}
                        </td>
                        <td className="px-3 py-2.5 text-center">
                          {r.photoDataUrl ? (
                            <button
                              type="button"
                              onClick={() => setLightboxPhoto({ src: r.photoDataUrl!, caption: `${r.groupName} — ${r.studentName} (${formatRohisReadingRange(r)})` })}
                              className="inline-block overflow-hidden rounded border border-slate-300 cursor-pointer"
                            >
                              <img src={r.photoDataUrl} alt={`Bukti ${r.studentName}`} className="h-11 w-14 object-cover" />
                            </button>
                          ) : (
                            <span className="text-[11px] text-slate-400">-</span>
                          )}
                        </td>
                        <td className="px-3 py-2.5 text-center">
                          {r.studentSignatureDataUrl ? (
                            <img
                              src={r.studentSignatureDataUrl}
                              alt={`TTD ${r.studentName}`}
                              className="mx-auto h-9 max-w-[82px] rounded border border-slate-200 bg-white object-contain p-0.5"
                            />
                          ) : (
                            <span className="text-[11px] text-slate-400">-</span>
                          )}
                        </td>
                        <td className="px-3 py-2.5 space-y-1.5 min-w-[200px]">
                          <input
                            value={statusNoteDrafts[r.id] ?? r.reviewerNote ?? ''}
                            onChange={(e) => setStatusNoteDrafts((prev) => ({ ...prev, [r.id]: e.target.value }))}
                            placeholder="Catatan verifikasi..."
                            className="w-full rounded border border-slate-300 px-2 py-1 text-[11px]"
                          />
                          <div className="flex flex-wrap gap-1">
                            <button
                              type="button"
                              disabled={updatingReportId === r.id}
                              onClick={() => void handleUpdateReportStatus(r.id, 'Diterima')}
                              className="rounded bg-emerald-700 px-2 py-0.5 text-[10px] font-bold text-white cursor-pointer"
                            >
                              Terima
                            </button>
                            <button
                              type="button"
                              disabled={updatingReportId === r.id}
                              onClick={() => void handleUpdateReportStatus(r.id, 'Perlu Perbaikan')}
                              className="rounded border border-rose-300 bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-800 cursor-pointer"
                            >
                              Revisi
                            </button>
                            {confirmDeleteReportId === r.id ? (
                              <button
                                type="button"
                                onClick={() => void handleDeleteReport(r.id)}
                                className="rounded bg-red-700 px-2 py-0.5 text-[10px] font-bold text-white cursor-pointer"
                              >
                                Hapus?
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteReportId(r.id)}
                                className="rounded border border-slate-200 p-0.5 text-red-600 hover:bg-red-50 cursor-pointer"
                                title="Hapus laporan"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-center">
                          <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${STATUS_BADGE[r.status]}`}>
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Tanda Tangan Guru Pendamping & Kirim ke Pembina Utama */}
          <div className="rounded-xl border border-indigo-200 bg-white p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h5 className="text-sm font-bold text-navy-900">Tanda Tangan Guru Pendamping &amp; Kirim ke Pembina Utama</h5>
                <p className="text-[11px] text-slate-600">
                  Guru Pendamping: <strong>{teacherFilter}</strong> (NIP. {findTeacherNipByName(teacherFilter) || '-'})
                </p>
              </div>
              {currentMentorSubmission && (
                <span className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-900">
                  Terkirim ke Pembina Utama ({currentMentorSubmission.totalStudents} siswa)
                </span>
              )}
            </div>

            <SignatureCaptureBox
              label="Ruang Tanda Tangan Guru Pendamping"
              helperText="Gores layar atau unggah foto tanda tangan. Akan otomatis tampil pada tabel laporan kertas A4."
              value={mentorSignature}
              onChange={setMentorSignature}
              allowUpload
              compact
              appliedNote="Siap dicetak pada Laporan Guru Pendamping & Rekap Pembina Utama (A4)."
            />

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Catatan Pengantar untuk Pembina Utama (Opsional)</label>
              <textarea
                rows={2}
                value={mentorNote}
                onChange={(e) => setMentorNote(e.target.value)}
                placeholder="Misal: Seluruh siswa kelompok binaan telah melaksanakan tadarus dengan tertib."
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={sendingToMainAdvisor || mentorReports.length === 0 || showAllDates}
                onClick={() => void handleSendToMainAdvisor()}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-50 cursor-pointer"
              >
                {sendingToMainAdvisor ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                <span>{currentMentorSubmission ? 'Perbarui Kiriman ke Pembina Utama' : 'Kirim ke Pembina Utama'}</span>
              </button>
              <button
                type="button"
                disabled={busyExport !== null || mentorReports.length === 0}
                onClick={handleExportMentorPdf}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
              >
                {busyExport === 'mentor_pdf' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
                <span>Unduh PDF A4 Guru Pendamping</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {isPembina && pembinaTab === 'pembina_utama' && (
        <div className="space-y-4">
          {/* Header & Filter Tanggal Rekap Pembina Utama */}
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h5 className="text-sm font-bold text-navy-900">Ruang Rekap Pembina Utama Rohis</h5>
                <p className="text-xs text-slate-700">
                  Pembina Utama: <strong>{config.mainAdvisorName}</strong>
                  {config.mainAdvisorNip ? ` (NIP. ${config.mainAdvisorNip})` : ''} · Menerima seluruh laporan bertanda tangan dari semua <strong>Guru Pendamping</strong> dalam 1 berkas tabel kertas <strong>A4</strong>.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="date"
                  disabled={showAllDates}
                  value={recapDate}
                  onChange={(e) => setRecapDate(e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs disabled:bg-slate-100"
                />
                <label className="inline-flex items-center gap-1 text-[11px] font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showAllDates}
                    onChange={(e) => setShowAllDates(e.target.checked)}
                    className="accent-navy-900"
                  />
                  <span>Semua</span>
                </label>
                <button
                  type="button"
                  disabled={loadingSubmissions}
                  onClick={() => void loadReports()}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loadingSubmissions ? 'animate-spin' : ''}`} />
                  <span>Muat Ulang</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-white px-3.5 py-2.5 text-xs">
              <div className="text-slate-700">
                <strong>{mainAdvisorStats.mentors} Guru Pendamping</strong> ·{' '}
                <strong>{mainAdvisorStats.groups} Kelompok</strong> ·{' '}
                <strong>{mainAdvisorStats.students} Siswa</strong> · {mainAdvisorStats.withPhoto} Foto Bukti · Kertas <strong>A4</strong>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  disabled={busyExport !== null}
                  onClick={handleExportMainPdf}
                  className="inline-flex items-center gap-1 rounded-md bg-navy-900 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-navy-800 cursor-pointer"
                >
                  {busyExport === 'pdf' ? <Loader2 className="h-3 w-3 animate-spin" /> : <Download className="h-3 w-3" />}
                  <span>Unduh PDF A4 (1 Berkas)</span>
                </button>
                <button
                  type="button"
                  disabled={busyExport !== null}
                  onClick={() => void handleExportMainWord()}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-navy-900 cursor-pointer"
                >
                  <FileText className="h-3 w-3" />
                  <span>Word A4</span>
                </button>
                <button
                  type="button"
                  disabled={busyExport !== null}
                  onClick={handleExportMainExcel}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-navy-900 cursor-pointer"
                >
                  <FileSpreadsheet className="h-3 w-3" />
                  <span>Excel</span>
                </button>
                <button
                  type="button"
                  disabled={busyExport !== null}
                  onClick={() => void handleSaveMainHp()}
                  className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-white px-3 py-1.5 text-[11px] font-bold text-emerald-900 cursor-pointer"
                  title={deviceMode === 'folder' && deviceFolderName ? `Simpan ke ${deviceFolderName}` : 'Simpan ke HP'}
                >
                  <Download className="h-3 w-3" />
                  <span>Simpan HP</span>
                </button>
                {isDriveConnected && (
                  <button
                    type="button"
                    disabled={busyExport !== null}
                    onClick={() => void handleSaveMainDrive()}
                    className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-3 py-1.5 text-[11px] font-bold text-sky-900 cursor-pointer"
                  >
                    <Cloud className="h-3 w-3" />
                    <span>Simpan Drive</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Daftar Guru Pendamping yang Sudah Mengirim & Tanda Tangan */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <h6 className="text-xs font-bold uppercase tracking-wide text-slate-600">
              Kiriman Masuk dari Guru Pendamping ({mentorSubmissions.length})
            </h6>
            {mentorSubmissions.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                Belum ada Guru Pendamping yang mengirim laporan bertanda tangan pada {formatIndonesianDateLabel(activeDateKey)}. Minta Guru Pendamping membuka tab <strong>Laporan Guru Pendamping</strong>, membubuhkan tanda tangan, lalu menekan <strong>Kirim ke Pembina Utama</strong>.
              </p>
            ) : (
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {mentorSubmissions.map((m) => (
                  <div key={m.id} className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3 text-xs space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-bold text-navy-900">{m.mentorTeacherName}</p>
                        <p className="text-[11px] text-slate-600">NIP. {m.mentorTeacherNip || '-'}</p>
                        <p className="text-[11px] font-semibold text-emerald-800">
                          {m.totalStudents} siswa · {m.groupNames.length} kelompok · {m.activityDate}
                        </p>
                      </div>
                      {confirmDeleteSubId === m.id ? (
                        <button
                          type="button"
                          onClick={() => void handleDeleteMentorSubmission(m.id)}
                          className="rounded bg-red-700 px-2 py-0.5 text-[10px] font-bold text-white cursor-pointer"
                        >
                          Hapus?
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteSubId(m.id)}
                          className="rounded border border-red-200 bg-white p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                          title="Tarik/hapus kiriman"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                    <img
                      src={m.mentorSignatureDataUrl}
                      alt={`TTD ${m.mentorTeacherName}`}
                      className="h-12 w-full rounded border border-slate-200 bg-white object-contain p-1"
                    />
                    {m.notes && <p className="text-[11px] italic text-slate-600">&ldquo;{m.notes}&rdquo;</p>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 1 Tabel Gabungan Sistematis Seluruh Guru Pendamping */}
          {mainAdvisorReports.length > 0 && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-navy-900 text-white">
                    <tr>
                      <th className="px-2.5 py-2 text-center">No</th>
                      <th className="px-2.5 py-2">Tanggal</th>
                      <th className="px-2.5 py-2">Kelompok</th>
                      <th className="px-2.5 py-2">Nama Siswa</th>
                      <th className="px-2.5 py-2 text-center">Kelas</th>
                      <th className="px-2.5 py-2">Bacaan Al-Qur&apos;an</th>
                      <th className="px-2.5 py-2">Guru Pendamping</th>
                      <th className="px-2.5 py-2 text-center">Status</th>
                      <th className="px-2.5 py-2 text-center">TTD Siswa</th>
                      <th className="px-2.5 py-2 text-center">TTD Pendamping</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {mainAdvisorReports.map((r, idx) => {
                      const sub = mentorSubmissions.find(
                        (m) => m.activityDate === r.activityDate && m.mentorTeacherName === r.reportToTeacherName,
                      );
                      return (
                        <tr key={r.id} className="hover:bg-slate-50/70">
                          <td className="px-2.5 py-2 text-center font-semibold">{idx + 1}</td>
                          <td className="px-2.5 py-2 whitespace-nowrap">{r.activityDate}</td>
                          <td className="px-2.5 py-2 font-semibold">{r.groupName}</td>
                          <td className="px-2.5 py-2 font-bold text-navy-900">{r.studentName}</td>
                          <td className="px-2.5 py-2 text-center">{r.className}</td>
                          <td className="px-2.5 py-2 text-emerald-800 font-medium">{formatRohisReadingRange(r)}</td>
                          <td className="px-2.5 py-2">{r.reportToTeacherName}</td>
                          <td className="px-2.5 py-2 text-center">
                            <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${STATUS_BADGE[r.status]}`}>
                              {r.status}
                            </span>
                          </td>
                          <td className="px-2.5 py-2 text-center">
                            {r.studentSignatureDataUrl ? (
                              <img
                                src={r.studentSignatureDataUrl}
                                alt={`TTD ${r.studentName}`}
                                className="mx-auto h-9 max-w-[82px] object-contain"
                              />
                            ) : (
                              '-'
                            )}
                          </td>
                          <td className="px-2.5 py-2 text-center">
                            {sub?.mentorSignatureDataUrl ? (
                              <img
                                src={sub.mentorSignatureDataUrl}
                                alt={`TTD ${r.reportToTeacherName}`}
                                className="mx-auto h-9 max-w-[90px] object-contain"
                              />
                            ) : (
                              '-'
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Ruang Tanda Tangan Pembina Utama */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h5 className="text-sm font-bold text-navy-900">Tanda Tangan Pembina Utama Rohis</h5>
                <p className="text-[11px] text-slate-600">
                  {config.mainAdvisorName}{config.mainAdvisorNip ? ` · NIP. ${config.mainAdvisorNip}` : ''} — otomatis tertempel pada pengesahan berkas tabel laporan kegiatan ukuran <strong>A4</strong>.
                </p>
              </div>
              <button
                type="button"
                disabled={savingAdvisor}
                onClick={() => void handleSaveMainAdvisor()}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer"
              >
                {savingAdvisor && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Simpan TTD Pembina Utama</span>
              </button>
            </div>
            <SignatureCaptureBox
              label="Gores atau Unggah Tanda Tangan Pembina Utama"
              value={advisorSigDraft}
              onChange={(val) => {
                setAdvisorSigDraft(val);
              }}
              allowUpload
              compact
              appliedNote="Klik 'Simpan TTD Pembina Utama' agar tersimpan permanen pada berkas PDF/Word A4."
            />
          </div>
        </div>
      )}

      {/* ================= RUANG MURID ================= */}
      {!isPembina && muridTab === 'tadarus' && quranReaderSection}

      {!isPembina && muridTab === 'tajwid' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-navy-900">
              <GraduationCap className="h-5 w-5 text-emerald-700" />
              <div>
                <h5 className="text-sm font-bold">Panduan Tata Cara Baca Al-Qur&apos;an &amp; Ilmu Tajwid</h5>
                <p className="text-[11px] text-slate-600">Dilengkapi contoh bacaan Arab, pelafalan Latin, dan penjelasan ringkas.</p>
              </div>
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
              <input
                value={tajwidSearch}
                onChange={(e) => setTajwidSearch(e.target.value)}
                placeholder="Cari hukum tajwid..."
                className="rounded-md border border-slate-300 bg-white pl-8 pr-3 py-1.5 text-xs"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredTajwid.map((sec) => (
              <div key={sec.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="border-b border-slate-100 bg-emerald-50/70 px-4 py-3">
                  <h6 className="text-sm font-bold text-emerald-950">{sec.title}</h6>
                  <p className="text-xs text-slate-600">{sec.summary}</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {sec.rules.map((r) => (
                    <div key={r.name} className="grid gap-2 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-navy-900">
                          {r.name}
                          {r.letters && <span className="ml-2 text-[11px] font-semibold text-emerald-800">({r.letters})</span>}
                        </p>
                        <p className="text-xs text-slate-600">{r.explanation}</p>
                        <p className="text-[11px] italic text-slate-500">Cara baca: {r.latinExample}</p>
                      </div>
                      <p dir="rtl" className="rounded-lg border border-emerald-200 bg-emerald-50/40 px-3 py-2 text-right font-serif text-xl text-emerald-950">
                        {r.arabicExample}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isPembina && muridTab === 'laporan' && (
        <div className="space-y-4">
          {/* Daftar Tugas dari Pembina Rohis */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h5 className="text-sm font-bold text-navy-900">Tugas Tadarus dari Guru / Pembina Rohis ({assignments.length})</h5>
              <button
                type="button"
                onClick={() => void loadAssignments()}
                className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-900 cursor-pointer"
              >
                <RefreshCw className={`h-3 w-3 ${loadingAssignments ? 'animate-spin' : ''}`} />
                <span>Muat Ulang</span>
              </button>
            </div>
            {assignments.length === 0 ? (
              <p className="text-xs text-slate-600">Belum ada tugas khusus hari ini. Anda tetap dapat mengirim laporan tadarus mandiri melalui formulir di bawah.</p>
            ) : (
              <div className="grid gap-2 md:grid-cols-2">
                {assignments.map((a) => (
                  <div key={a.id} className="rounded-lg border border-emerald-200 bg-white p-3 text-xs space-y-1">
                    <p className="font-bold text-navy-900">
                      {a.groupName} — {a.title}{' '}
                      <span className="ml-1 rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-800">
                        {a.targetClass ? `Kelas ${a.targetClass}` : 'Semua Kelas'}
                      </span>
                    </p>
                    <p className="font-semibold text-emerald-800">{formatRohisReadingRange(a)}</p>
                    <p className="text-slate-600">Guru Pendamping: <strong>{a.reportToTeacherName}</strong></p>
                    {a.notes && <p className="text-[11px] text-slate-500">{a.notes}</p>}
                    <button
                      type="button"
                      onClick={() => applyAssignmentToReportForm(a)}
                      className="mt-1 inline-flex items-center gap-1 rounded bg-emerald-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-800 cursor-pointer"
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Isi Laporan Tugas Ini</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form Kirim Laporan Kegiatan Siswa */}
          <form onSubmit={(e) => void handleSubmitStudentReport(e)} className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div>
              <h5 className="text-sm font-bold text-navy-900">Kirim Laporan Kegiatan Tadarus Siswa</h5>
              <p className="text-[11px] text-slate-600">
                Nama siswa otomatis muncul sesuai kelas dari <strong>Database Siswa Ruang TU</strong>. Laporan langsung terhubung ke ruang <strong>Laporan Guru Pendamping</strong> di Ruang Guru (Rohis).
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Pilih Kelas</label>
                <select
                  value={reportClass}
                  onChange={(e) => setReportClass(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                >
                  {availableClasses.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Nama Siswa (Otomatis dari Database Ruang TU)
                </label>
                {loadingStudents ? (
                  <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Memuat daftar siswa kelas {reportClass}...</span>
                  </div>
                ) : classStudents.length > 0 ? (
                  <select
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                  >
                    {classStudents.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.full_name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    value={manualStudentName}
                    onChange={(e) => setManualStudentName(e.target.value)}
                    placeholder="Daftar kelas belum dimuat — ketik nama lengkap Anda"
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                )}
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {renderGroupPicker(reportGroupMode, setReportGroupMode, reportGroupValue, setReportGroupValue)}
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Tanggal Kegiatan</label>
                <input
                  type="date"
                  value={reportDate}
                  onChange={(e) => setReportDate(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Pilih Juz</label>
                <select
                  value={reportJuz}
                  onChange={(e) => setReportJuz(Number(e.target.value))}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                >
                  {JUZ_LIST.map((j) => (
                    <option key={j.juz} value={j.juz}>
                      Juz {j.juz}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Pilih Surat</label>
                <select
                  value={reportSurahNo}
                  onChange={(e) => {
                    const no = Number(e.target.value);
                    setReportSurahNo(no);
                    const opt = reportSurahOptions.find((s) => s.surahNumber === no);
                    if (opt) {
                      setReportAyatStart(opt.startAyat);
                      setReportAyatEnd(opt.endAyat);
                    }
                  }}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                >
                  {reportSurahOptions.map((s) => (
                    <option key={s.surahNumber} value={s.surahNumber}>
                      {s.surahNumber}. {s.name} ({s.startAyat}–{s.endAyat})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Ayat Mulai</label>
                <input
                  type="number"
                  min={1}
                  max={286}
                  value={reportAyatStart}
                  onChange={(e) => setReportAyatStart(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Sampai Ayat</label>
                <input
                  type="number"
                  min={1}
                  max={286}
                  value={reportAyatEnd}
                  onChange={(e) => setReportAyatEnd(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Guru Pendamping</label>
                <select
                  value={reportTeacher}
                  onChange={(e) => setReportTeacher(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                >
                  {OFFICIAL_GURU_NIP_LIST.map((g) => (
                    <option key={g.nip} value={g.name}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">Foto / Galeri Bukti Kegiatan</label>
                <div className="flex flex-wrap gap-2">
                  <label className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-100 cursor-pointer">
                    <Camera className="h-3.5 w-3.5" />
                    <span>Ambil Foto</span>
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      onChange={(e) => {
                        void handlePhotoUpload(e.target.files?.[0] || null);
                        e.target.value = '';
                      }}
                    />
                  </label>
                  <label className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer">
                    <ImagePlus className="h-3.5 w-3.5" />
                    <span>Pilih dari Galeri</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        void handlePhotoUpload(e.target.files?.[0] || null);
                        e.target.value = '';
                      }}
                    />
                  </label>
                  {photoBusy && <Loader2 className="h-4 w-4 animate-spin self-center text-emerald-700" />}
                </div>
              </div>
            </div>

            {reportPhoto && (
              <div className="relative inline-block overflow-hidden rounded-lg border border-slate-300">
                <img src={reportPhoto} alt="Pratinjau bukti tadarus" className="max-h-48 w-auto object-contain" />
                <button
                  type="button"
                  onClick={() => setReportPhoto(null)}
                  className="absolute right-1.5 top-1.5 rounded-full bg-red-700 p-1 text-white cursor-pointer"
                  aria-label="Hapus foto"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Catatan Tambahan (Opsional)</label>
              <textarea
                rows={2}
                value={reportNotes}
                onChange={(e) => setReportNotes(e.target.value)}
                placeholder="Misal: Tadarus bersama kelompok di mushola sekolah..."
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <SignatureCaptureBox
              label="Tanda Tangan Siswa"
              helperText="Gores layar atau unggah foto tanda tangan Anda sebagai pengesahan laporan kegiatan tadarus."
              value={studentSignature}
              onChange={setStudentSignature}
              allowUpload
              compact
              appliedNote="Akan tampil otomatis pada tabel Laporan Guru Pendamping & Rekap Pembina Utama (A4)."
            />

            <button
              type="submit"
              disabled={submittingReport || photoBusy}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer"
            >
              {submittingReport ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              <span>Kirim Laporan Tadarus</span>
            </button>
          </form>

          {/* Riwayat Laporan Terkirim di HP/Laptop ini */}
          {localHistory.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
              <h5 className="text-sm font-bold text-navy-900">Riwayat Laporan Terkirim di Perangkat Ini</h5>
              <div className="space-y-2">
                {localHistory.slice(0, 10).map((item) => (
                  <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs">
                    <div>
                      <p className="font-bold text-navy-900">{item.studentName} ({item.className}) · {item.groupName}</p>
                      <p className="text-emerald-800 font-medium">{formatRohisReadingRange(item)}</p>
                      <p className="text-[11px] text-slate-500">Terkirim ke: {item.reportToTeacherName} · {item.activityDate}</p>
                    </div>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      Terkirim
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Lightbox Foto Bukti */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="max-w-2xl w-full overflow-hidden rounded-xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 text-xs font-bold text-navy-900">
              <span>{lightboxPhoto.caption}</span>
              <button type="button" onClick={() => setLightboxPhoto(null)} className="rounded p-1 hover:bg-slate-100 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>
            <img src={lightboxPhoto.src} alt={lightboxPhoto.caption} className="max-h-[75vh] w-full object-contain bg-slate-100" />
          </div>
        </div>
      )}
    </div>
  );
}
