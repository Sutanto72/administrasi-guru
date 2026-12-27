import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Cloud,
  CloudOff,
  Database,
  Download,
  FilePlus2,
  FileSpreadsheet,
  FileText,
  Loader2,
  Moon,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Send,
  Shuffle,
  Sparkles,
  Sun,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { buildWhatsAppShareUrl } from '../../lib/exportShareBridge';
import { MENU_THEMES } from '../../lib/menuColors';
import {
  auditTimetableRules,
  buildDefaultRamadhanTimes,
  buildRevisionCodeNext,
  countFilledTimetableCells,
  DAYS_LIST,
  getAcademicYearOptions,
  getAutoAcademicYear,
  getAutoSemester,
  getTeacherByCode,
  JADWAL_CLASSES,
  loadPembagianTugasState,
  placeAssignmentBlockAutomatically,
  pushPembagianTugasToSupabase,
  randomizePiketAssignments,
  restoreArchivedSchedule,
  savePembagianTugasState,
  startNewSchedulePeriod,
  SUBJECT_BY_CODE,
  SUBJECT_CODES,
  subscribeCurriculumSyncStatus,
  subscribePembagianTugas,
  summarizeTeachersFromState,
  type CurriculumSyncStatus,
  type DayKey,
  type PembagianTugasState,
  type ScheduleMode,
} from '../../lib/pembagianTugasData';
import {
  buildJadwalWhatsAppMessage,
  exportJadwalMasterExcel,
  exportJadwalMasterPdf,
  exportTugasTambahanPdf,
  exportTugasTambahanWord,
} from '../../lib/pembagianTugasExports';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface PembagianTugasPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  onOpenLogin?: () => void;
}

type SubTab = 'mengajar' | 'tambahan' | 'ramadhan';

export function PembagianTugasPanel({ user, dbConnected }: PembagianTugasPanelProps) {
  const [state, setState] = useState<PembagianTugasState>(() => loadPembagianTugasState());
  const [subTab, setSubTab] = useState<SubTab>('mengajar');
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [savingSupabase, setSavingSupabase] = useState(false);
  const [syncStatus, setSyncStatus] = useState<CurriculumSyncStatus>({
    phase: 'idle',
    enabled: false,
  });
  const [notifying, setNotifying] = useState(false);

  // Filter Grid Jadwal
  const [dayFilter, setDayFilter] = useState<DayKey | 'Semua'>('Senin');
  const [highlightTeacherCode, setHighlightTeacherCode] = useState<number | ''>('');

  // Form Penugasan Jam Mengajar
  const [selectedTeacherCode, setSelectedTeacherCode] = useState<number>(26);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['R', 'G']);
  const [subjectHours, setSubjectHours] = useState<Record<string, 1 | 2 | 3>>({ R: 1, G: 1 });
  const [selectedClasses, setSelectedClasses] = useState<string[]>(['XII3']);
  const [preferredDay, setPreferredDay] = useState<DayKey | 'Otomatis'>('Otomatis');
  const [markAsRevision, setMarkAsRevision] = useState(true);
  const [revisionNote, setRevisionNote] = useState('');
  const [savingAssignment, setSavingAssignment] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState<{
    teacherCode: number;
    teacherName: string;
    summary: string;
    placedCount: number;
    unplacedCount: number;
    isPulsing: boolean;
  } | null>(null);

  // Edit cell modal inline
  const [editingCell, setEditingCell] = useState<{
    day: DayKey;
    period: number;
    className: string;
  } | null>(null);
  const [editTeacherCode, setEditTeacherCode] = useState<number>(26);
  const [editSubjectCode, setEditSubjectCode] = useState<string>('A');
  const [editMarkRev, setEditMarkRev] = useState(true);

  // Ramadhan day selector
  const [ramadhanDay, setRamadhanDay] = useState<DayKey>('Senin');

  // Tambahan guru: tambah/hapus kelas wali kelas
  const [newHomeroomClassName, setNewHomeroomClassName] = useState('');
  const [confirmDeleteClass, setConfirmDeleteClass] = useState<string | null>(null);

  // Tambahan guru: tambah piket manual
  const [addPiketTeacherByDay, setAddPiketTeacherByDay] = useState<Record<DayKey, number>>({
    Senin: 2,
    Selasa: 2,
    Rabu: 2,
    Kamis: 2,
    Jumat: 2,
  });

  // Buat Jadwal Baru (Tahun Pelajaran Otomatis/Manual & Semester Ganjil/Genap)
  const [newScheduleModalOpen, setNewScheduleModalOpen] = useState(false);
  const [draftYearMode, setDraftYearMode] = useState<'auto' | 'manual'>('auto');
  const [draftAcademicYear, setDraftAcademicYear] = useState<string>(() => getAutoAcademicYear());
  const [draftSemester, setDraftSemester] = useState<'Ganjil' | 'Genap'>(() => getAutoSemester());
  const [draftFillMode, setDraftFillMode] = useState<'blank' | 'copy'>('blank');
  const [creatingNewSchedule, setCreatingNewSchedule] = useState(false);
  const [confirmDeleteArchiveId, setConfirmDeleteArchiveId] = useState<string | null>(null);
  const [showArchives, setShowArchives] = useState(false);

  const academicYearOptions = useMemo(() => getAcademicYearOptions(), []);
  const activeYearMode: 'auto' | 'manual' = state.academicYearMode || 'auto';
  const activeSemester: 'Ganjil' | 'Genap' = state.semesterLabel === 'Genap' ? 'Genap' : 'Ganjil';
  const filledCellsCount = useMemo(() => countFilledTimetableCells(state.timetable), [state.timetable]);
  const archivedSchedules = state.archivedSchedules || [];

  useEffect(() => {
    return subscribePembagianTugas((next) => setState(next));
  }, []);

  useEffect(() => {
    return subscribeCurriculumSyncStatus((next) => setSyncStatus(next));
  }, []);

  async function handleSaveToSupabase() {
    if (!user) {
      setNotice({
        variant: 'warning',
        message: 'Silakan masuk terlebih dahulu agar seluruh data tersimpan di Supabase.',
      });
      return;
    }
    setSavingSupabase(true);
    setNotice(null);
    try {
      const result = await pushPembagianTugasToSupabase(state);
      if (result.ok) {
        setNotice({ variant: 'success', message: result.message });
      } else if (result.migrationMissing) {
        setNotice({
          variant: 'warning',
          message:
            'Tabel penyimpanan Supabase belum dibuat. Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql) di menu Database → Supabase SQL Editor.',
        });
      } else {
        setNotice({ variant: 'error', message: result.message });
      }
    } finally {
      setSavingSupabase(false);
    }
  }

  const audit = useMemo(() => auditTimetableRules(state.timetable), [state.timetable]);
  const teacherSummaries = useMemo(() => summarizeTeachersFromState(state), [state]);
  const activeTimes = state.activeScheduleMode === 'ramadhan' ? state.ramadhanTimes : state.regularTimes;
  const waShareUrl = useMemo(
    () => buildWhatsAppShareUrl('', buildJadwalWhatsAppMessage(state)),
    [state],
  );

  // Ringkasan live: guru terpilih mengajar mapel apa, berapa jam, dan di kelas mana saja (lintas X, XI, XII)
  const selectedTeacherBreakdown = useMemo(() => {
    const bySubject = new Map<string, { subjectCode: string; totalHours: number; byClass: Map<string, number> }>();
    let totalHours = 0;

    for (const day of DAYS_LIST) {
      const maxP = day === 'Jumat' ? 6 : 10;
      for (let p = 1; p <= maxP; p++) {
        for (const cls of JADWAL_CLASSES) {
          const cell = state.timetable[day]?.[p]?.[cls];
          if (!cell || cell.teacherCode !== selectedTeacherCode) continue;
          totalHours++;
          const entry = bySubject.get(cell.subjectCode) || {
            subjectCode: cell.subjectCode,
            totalHours: 0,
            byClass: new Map<string, number>(),
          };
          entry.totalHours++;
          entry.byClass.set(cls, (entry.byClass.get(cls) || 0) + 1);
          bySubject.set(cell.subjectCode, entry);
        }
      }
    }

    const subjects = Array.from(bySubject.values())
      .sort((a, b) => a.subjectCode.localeCompare(b.subjectCode))
      .map((entry) => {
        const classes = Array.from(entry.byClass.entries())
          .sort((a, b) => JADWAL_CLASSES.indexOf(a[0]) - JADWAL_CLASSES.indexOf(b[0]))
          .map(([cls, hrs]) => ({ className: cls, hours: hrs }));
        return {
          subjectCode: entry.subjectCode,
          subjectName: SUBJECT_BY_CODE[entry.subjectCode]?.name || entry.subjectCode,
          shortName: SUBJECT_BY_CODE[entry.subjectCode]?.shortName || entry.subjectCode,
          totalHours: entry.totalHours,
          classes,
        };
      });

    const inputBatches = state.assignments.filter((a) => a.teacherCode === selectedTeacherCode);
    const teacher = getTeacherByCode(state.teachers, selectedTeacherCode);

    return {
      teacherCode: selectedTeacherCode,
      teacherName: teacher?.name || `Kode ${selectedTeacherCode}`,
      totalHours,
      subjects,
      inputBatches,
      allClassesCount: new Set(subjects.flatMap((s) => s.classes.map((c) => c.className))).size,
    };
  }, [state.timetable, state.assignments, state.teachers, selectedTeacherCode]);

  function commitState(next: PembagianTugasState) {
    setState(next);
    savePembagianTugasState(next);
  }

  function toggleSubject(code: string) {
    setSelectedSubjects((prev) => {
      if (prev.includes(code)) return prev.filter((c) => c !== code);
      return [...prev, code];
    });
    setSubjectHours((prev) => (prev[code] ? prev : { ...prev, [code]: 2 }));
  }

  function toggleClass(cls: string) {
    setSelectedClasses((prev) =>
      prev.includes(cls) ? prev.filter((c) => c !== cls) : [...prev, cls],
    );
  }

  function selectGradeClasses(prefix: 'X' | 'XI' | 'XII') {
    const matched = JADWAL_CLASSES.filter((c) =>
      prefix === 'X' ? /^X\d/.test(c) : prefix === 'XI' ? /^XI\d/.test(c) : /^XII\d/.test(c),
    );
    const allSelected = matched.every((c) => selectedClasses.includes(c));
    setSelectedClasses((prev) =>
      allSelected
        ? prev.filter((c) => !matched.includes(c))
        : Array.from(new Set([...prev, ...matched])),
    );
  }

  async function handlePlaceAssignment(e: React.FormEvent) {
    e.preventDefault();
    if (savingAssignment) return;
    if (selectedSubjects.length === 0) {
      setNotice({ variant: 'warning', message: 'Pilih minimal satu mata pelajaran.' });
      return;
    }
    if (selectedClasses.length === 0) {
      setNotice({ variant: 'warning', message: 'Pilih minimal satu kelas.' });
      return;
    }

    setSavingAssignment(true);
    setSavedFeedback(null);
    setNotice(null);

    // Beri jeda singkat agar lingkaran putaran (animasi simpan) terlihat jelas oleh pengguna
    await new Promise((resolve) => window.setTimeout(resolve, 420));

    const revCode = markAsRevision ? state.revisionCode : '1A';
    const result = placeAssignmentBlockAutomatically(state.timetable, {
      teacherCode: selectedTeacherCode,
      subjectCodes: selectedSubjects,
      subjectHours,
      classNames: selectedClasses,
      preferredDay,
      revisionCode: revCode,
      markRevised: markAsRevision,
    });

    const teacherObj = getTeacherByCode(state.teachers, selectedTeacherCode);
    const subjectLabel = selectedSubjects
      .map((sc) => `${SUBJECT_BY_CODE[sc]?.shortName || sc} (${subjectHours[sc] || 2} JP)`)
      .join(' + ');
    const classSnapshot = [...selectedClasses];

    const updatedRevisedTeachers = markAsRevision
      ? Array.from(new Set([...state.revisedTeacherCodes, selectedTeacherCode])).sort((a, b) => a - b)
      : state.revisedTeacherCodes;

    // Tambahkan (append) agar 1 guru bisa menyimpan beberapa jenjang/batch (mis. XI lalu XII) tanpa menimpa data sebelumnya
    const updatedAssignments = [
      ...state.assignments,
      {
        id: `asg-${selectedTeacherCode}-${Date.now()}`,
        teacherCode: selectedTeacherCode,
        subjectCodes: [...selectedSubjects],
        subjectHours: { ...subjectHours },
        classNames: classSnapshot,
        preferredDay,
        isRevised: markAsRevision,
        revisedReason: revisionNote.trim() || undefined,
      },
    ].sort((a, b) => a.teacherCode - b.teacherCode);

    const newLog =
      result.placedCount > 0 && markAsRevision
        ? [
            ...state.revisionHistory,
            {
              id: `rev-${Date.now()}`,
              revisionCode: revCode,
              date: new Date().toISOString().slice(0, 10),
              summary:
                revisionNote.trim() ||
                `Penempatan otomatis Kode ${selectedTeacherCode} (${teacherObj?.name || ''}) — ${subjectLabel} di ${classSnapshot.join(', ')} (${result.placedCount} JP).`,
              affectedCells: result.placedCount,
              affectedTeachers: [selectedTeacherCode],
            },
          ]
        : state.revisionHistory;

    commitState({
      ...state,
      timetable: result.nextGrid,
      assignments: updatedAssignments,
      revisedTeacherCodes: updatedRevisedTeachers,
      revisionHistory: newLog,
    });

    setSavingAssignment(false);
    setSavedFeedback({
      teacherCode: selectedTeacherCode,
      teacherName: teacherObj?.name || `Kode ${selectedTeacherCode}`,
      summary: `${subjectLabel} → ${classSnapshot.join(', ')}`,
      placedCount: result.placedCount,
      unplacedCount: result.unplaced.length,
      isPulsing: true,
    });
    window.setTimeout(() => {
      setSavedFeedback((prev) => (prev ? { ...prev, isPulsing: false } : prev));
    }, 3500);

    if (result.unplaced.length > 0) {
      setNotice({
        variant: 'warning',
        message: `Tersimpan ${result.placedCount} JP untuk ${teacherObj?.name || `Kode ${selectedTeacherCode}`} (${subjectLabel}). Sebagian kelas penuh/bentrok: ${result.unplaced.map((u) => u.className).join(', ')}.`,
      });
    } else {
      setNotice({
        variant: 'success',
        message: `Tersimpan! ${result.placedCount} JP otomatis ditambahkan untuk Kode ${selectedTeacherCode} (${teacherObj?.name || ''}) — ${subjectLabel} di kelas ${classSnapshot.join(', ')}${markAsRevision ? ' (ditandai warna merah Revisi).' : '.'}`,
      });
      // Kosongkan pilihan kelas agar pengguna langsung siap memilih jenjang/kelas berikutnya untuk guru yang sama
      setSelectedClasses([]);
    }
    setRevisionNote('');
  }

  function handleBumpRevision() {
    const nextCode = buildRevisionCodeNext(state.revisionCode);
    commitState({
      ...state,
      revisionCode: nextCode,
      revisionHistory: [
        ...state.revisionHistory,
        {
          id: `rev-${Date.now()}`,
          revisionCode: nextCode,
          date: new Date().toISOString().slice(0, 10),
          summary: `Membuka kode revisi baru ${nextCode}. Setiap perubahan berikutnya otomatis ditandai warna merah.`,
          affectedCells: 0,
          affectedTeachers: [],
        },
      ],
    });
    setNotice({
      variant: 'info',
      message: `Kode revisi jadwal naik menjadi ${nextCode}. Perubahan berikutnya otomatis diberi warna merah.`,
    });
  }

  function handleSwitchMode(mode: ScheduleMode) {
    commitState({ ...state, activeScheduleMode: mode });
    setNotice({
      variant: 'info',
      message:
        mode === 'ramadhan'
          ? 'Mode Jadwal Khusus Bulan Suci Ramadhan diaktifkan di seluruh jadwal & dokumen unduhan.'
          : 'Kembali ke Mode Jadwal Reguler.',
    });
  }

  function handleChangeYearMode(mode: 'auto' | 'manual') {
    if (mode === 'auto') {
      const autoYear = getAutoAcademicYear();
      commitState({ ...state, academicYearMode: 'auto', academicYear: autoYear });
      setNotice({
        variant: 'info',
        message: `Tahun Pelajaran diatur otomatis sesuai kalender pendidikan: ${autoYear}.`,
      });
    } else {
      commitState({ ...state, academicYearMode: 'manual' });
    }
  }

  function handleChangeAcademicYear(nextYear: string) {
    commitState({ ...state, academicYear: nextYear });
  }

  function handleChangeSemester(nextSem: 'Ganjil' | 'Genap') {
    if (nextSem === state.semesterLabel) return;
    commitState({ ...state, semesterLabel: nextSem });
    setNotice({
      variant: 'info',
      message: `Semester aktif diubah menjadi ${nextSem} TP ${state.academicYear}. Klik "Buat Baru" jika ingin memulai jadwal baru khusus semester ini (jadwal lama otomatis diarsipkan).`,
    });
  }

  function handleOpenNewScheduleModal() {
    const suggestedYear = activeYearMode === 'auto' ? getAutoAcademicYear() : state.academicYear;
    const suggestedSemester: 'Ganjil' | 'Genap' = activeSemester === 'Ganjil' ? 'Genap' : 'Ganjil';
    setDraftYearMode(activeYearMode);
    setDraftAcademicYear(suggestedYear);
    setDraftSemester(suggestedSemester);
    setDraftFillMode('blank');
    setNewScheduleModalOpen(true);
  }

  async function handleConfirmCreateNewSchedule(e: React.FormEvent) {
    e.preventDefault();
    if (creatingNewSchedule) return;
    const cleanYear = draftAcademicYear.trim();
    if (!cleanYear) {
      setNotice({ variant: 'warning', message: 'Isi Tahun Pelajaran terlebih dahulu (contoh: 2026/2027).' });
      return;
    }

    setCreatingNewSchedule(true);
    setNotice(null);
    await new Promise((resolve) => window.setTimeout(resolve, 420));

    const prevLabel = `${state.semesterLabel} TP ${state.academicYear}`;
    const nextState = startNewSchedulePeriod(state, {
      academicYear: cleanYear,
      semesterLabel: draftSemester,
      academicYearMode: draftYearMode,
      fillMode: draftFillMode,
    });
    commitState(nextState);
    setCreatingNewSchedule(false);
    setNewScheduleModalOpen(false);
    setSavedFeedback(null);
    setSelectedClasses([]);
    setRevisionNote('');
    setNotice({
      variant: 'success',
      message:
        draftFillMode === 'copy'
          ? `Jadwal baru Semester ${draftSemester} TP ${cleanYear} berhasil dibuat dari salinan jadwal sebelumnya (kode awal 1A). Jadwal ${prevLabel} aman tersimpan di Arsip.`
          : `Jadwal kosong baru Semester ${draftSemester} TP ${cleanYear} siap diisi (kode awal 1A). Jadwal ${prevLabel} aman tersimpan di Arsip.`,
    });
  }

  function handleRestoreArchive(archiveId: string) {
    const target = archivedSchedules.find((a) => a.id === archiveId);
    if (!target) return;
    const nextState = restoreArchivedSchedule(state, archiveId);
    if (!nextState) return;
    commitState(nextState);
    setNotice({
      variant: 'success',
      message: `Jadwal arsip Semester ${target.semesterLabel} TP ${target.academicYear} (Revisi ${target.revisionCode}) berhasil dibuka kembali.`,
    });
  }

  function handleDeleteArchive(archiveId: string) {
    const nextArchives = archivedSchedules.filter((a) => a.id !== archiveId);
    commitState({ ...state, archivedSchedules: nextArchives });
    setConfirmDeleteArchiveId(null);
    setNotice({ variant: 'info', message: 'Arsip jadwal telah dihapus.' });
  }

  function handleOpenCellEditor(day: DayKey, period: number, className: string) {
    const existing = state.timetable[day][period]?.[className];
    setEditingCell({ day, period, className });
    setEditTeacherCode(existing?.teacherCode || 1);
    setEditSubjectCode(existing?.subjectCode || 'A');
    setEditMarkRev(true);
  }

  function handleSaveCellEdit() {
    if (!editingCell) return;
    const { day, period, className } = editingCell;
    const nextGrid = structuredClone(state.timetable);
    nextGrid[day][period][className] = {
      teacherCode: editTeacherCode,
      subjectCode: editSubjectCode,
      isRevised: editMarkRev,
      revisionCode: editMarkRev ? state.revisionCode : '1A',
    };
    const nextRevTeachers = editMarkRev
      ? Array.from(new Set([...state.revisedTeacherCodes, editTeacherCode])).sort((a, b) => a - b)
      : state.revisedTeacherCodes;

    commitState({
      ...state,
      timetable: nextGrid,
      revisedTeacherCodes: nextRevTeachers,
      revisionHistory: editMarkRev
        ? [
            ...state.revisionHistory,
            {
              id: `rev-${Date.now()}`,
              revisionCode: state.revisionCode,
              date: new Date().toISOString().slice(0, 10),
              summary: `Perubahan sel ${day} Jam ${period} Kelas ${className} → ${editTeacherCode}${editSubjectCode}.`,
              affectedCells: 1,
              affectedTeachers: [editTeacherCode],
            },
          ]
        : state.revisionHistory,
    });
    setEditingCell(null);
    setNotice({
      variant: 'success',
      message: `Sel ${day} Jam ${period} Kelas ${className} diperbarui menjadi ${editTeacherCode}${editSubjectCode}${editMarkRev ? ' (ditandai merah).' : '.'}`,
    });
  }

  function handleClearCellEdit() {
    if (!editingCell) return;
    const { day, period, className } = editingCell;
    const nextGrid = structuredClone(state.timetable);
    nextGrid[day][period][className] = null;
    commitState({ ...state, timetable: nextGrid });
    setEditingCell(null);
    setNotice({ variant: 'info', message: `Slot ${day} Jam ${period} Kelas ${className} dikosongkan.` });
  }

  async function handleSyncToTu() {
    if (!dbConnected || !user) {
      setNotice({
        variant: 'info',
        message: 'Data tersimpan lokal di aplikasi. Masuk akun Waka Kurikulum/TU saat Supabase terhubung untuk menyinkronkan ke tabel guru TU.',
      });
      return;
    }
    setSyncing(true);
    setNotice(null);
    try {
      const payload = {
        teachers: teacherSummaries.map((t) => ({
          name: t.name,
          nip: t.nip || null,
          subjectNames: t.subjectNames,
          classNames: t.classNames,
          homeroomClass: t.homeroomClass,
          wakaRoles: t.wakaRoles,
          piketDays: t.piketDays,
        })),
      };
      const res = await apiFetch<{ message: string; updatedCount: number; insertedCount: number }>(
        '/api/curriculum/sync-to-tu',
        { method: 'POST', body: JSON.stringify(payload) },
      );
      commitState({ ...state, lastSyncedToTuAt: new Date().toISOString() });
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyinkronkan ke database TU.',
      });
    } finally {
      setSyncing(false);
    }
  }

  async function handleNotifyAllTeachers() {
    if (!dbConnected || !user) {
      setNotice({
        variant: 'info',
        message: 'Masuk akun Waka Kurikulum / Admin saat Supabase terhubung untuk mengirim notifikasi pengumuman ke seluruh guru.',
      });
      return;
    }
    setNotifying(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/curriculum/notify-teachers', {
        method: 'POST',
        body: JSON.stringify({
          title: `Pembaruan Jadwal Pelajaran ${state.semesterLabel} TP ${state.academicYear} (Revisi ${state.revisionCode})`,
          body: buildJadwalWhatsAppMessage(state).replace(/\*/g, ''),
        }),
      });
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mengirim notifikasi guru.',
      });
    } finally {
      setNotifying(false);
    }
  }

  function handleRandomizePiket() {
    const nextPiket = randomizePiketAssignments(state.teachers, [1]);
    commitState({ ...state, piketAssignments: nextPiket });
    setNotice({
      variant: 'success',
      message: 'Jadwal Guru Piket Senin–Jumat berhasil diacak & dibagi rata otomatis (Kepala Sekolah Kode 1 dikecualikan).',
    });
  }

  function handleUpdateRamadhanSlot(idx: number, patch: Partial<{ startTime: string; endTime: string; activityText: string }>) {
    const daySlots = state.ramadhanTimes[ramadhanDay].map((s, i) => (i === idx ? { ...s, ...patch } : s));
    commitState({
      ...state,
      ramadhanTimes: { ...state.ramadhanTimes, [ramadhanDay]: daySlots },
    });
  }

  const daysToShow = dayFilter === 'Semua' ? DAYS_LIST : [dayFilter];

  return (
    <div className="space-y-4">
      {/* Header & Ringkasan Status */}
      <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Pembagian Tugas Guru &amp; Jadwal Pelajaran — Waka Kurikulum
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              Semester {state.semesterLabel} TP {state.academicYear} · {state.teachers.length} Guru (Kode 1–{state.teachers.length}) · {SUBJECT_CODES.length} Kode Mapel (A–W) · {JADWAL_CLASSES.length} Kelas
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">
              Revisi: {state.revisionCode}
            </span>
            <button
              type="button"
              onClick={handleBumpRevision}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Revisi Baru</span>
            </button>
            <button
              type="button"
              onClick={handleOpenNewScheduleModal}
              className="inline-flex items-center gap-1 rounded-md bg-emerald-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
            >
              <FilePlus2 className="h-3.5 w-3.5" />
              <span>Buat Jadwal Baru</span>
            </button>
            <div className="inline-flex gap-1">
              <button
                type="button"
                onClick={() => handleSwitchMode('reguler')}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                  state.activeScheduleMode === 'reguler'
                    ? MENU_THEMES.amber.active
                    : MENU_THEMES.amber.inactive
                }`}
              >
                <Sun className="h-3 w-3" />
                <span>Reguler</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode('ramadhan')}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                  state.activeScheduleMode === 'ramadhan'
                    ? MENU_THEMES.emerald.active
                    : MENU_THEMES.emerald.inactive
                }`}
              >
                <Moon className="h-3 w-3" />
                <span>Ramadhan</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sub-tab & Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'mengajar' as const, label: '1. Tugas Jam Mengajar & Jadwal', theme: MENU_THEMES.blue },
              { id: 'tambahan' as const, label: '2. Tugas Tambahan (Waka, Walas, Piket)', theme: MENU_THEMES.violet },
              { id: 'ramadhan' as const, label: '3. Atur Waktu Ramadhan', theme: MENU_THEMES.emerald },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSubTab(t.id);
                  setNotice(null);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  subTab === t.id ? t.theme.active : t.theme.inactive
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {user && dbConnected && (
              <span
                title={syncStatus.message || 'Status sinkronisasi Supabase'}
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold ${
                  syncStatus.phase === 'syncing'
                    ? 'border-sky-200 bg-sky-50 text-sky-800'
                    : syncStatus.phase === 'saved'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : syncStatus.phase === 'migration_missing'
                        ? 'border-amber-200 bg-amber-50 text-amber-800'
                        : syncStatus.phase === 'error'
                          ? 'border-red-200 bg-red-50 text-red-700'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                {syncStatus.phase === 'syncing' ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : syncStatus.phase === 'saved' ? (
                  <Cloud className="h-3 w-3" />
                ) : syncStatus.phase === 'migration_missing' || syncStatus.phase === 'error' ? (
                  <CloudOff className="h-3 w-3" />
                ) : (
                  <Database className="h-3 w-3" />
                )}
                <span>
                  {syncStatus.phase === 'syncing'
                    ? 'Menyimpan ke Supabase...'
                    : syncStatus.phase === 'saved'
                      ? 'Tersimpan otomatis di Supabase'
                      : syncStatus.phase === 'migration_missing'
                        ? 'Perlu Migrasi 010'
                        : syncStatus.phase === 'error'
                          ? 'Gagal Sinkron Supabase'
                          : 'Supabase Siap'}
                </span>
              </span>
            )}
            <button
              type="button"
              onClick={() => void handleSaveToSupabase()}
              disabled={savingSupabase || syncStatus.phase === 'syncing'}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 cursor-pointer"
            >
              {savingSupabase ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Database className="h-3.5 w-3.5" />
              )}
              <span>Simpan ke Supabase</span>
            </button>
            <button
              type="button"
              onClick={() => void handleSyncToTu()}
              disabled={syncing}
              className="inline-flex items-center gap-1 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {syncing ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Sinkron ke TU</span>
            </button>
            <button
              type="button"
              onClick={() => void handleNotifyAllTeachers()}
              disabled={notifying}
              className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-50 cursor-pointer"
            >
              <Bell className="h-3.5 w-3.5" />
              <span>Kirim Notifikasi Guru</span>
            </button>
            <a
              href={waShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Bagikan WA</span>
            </a>
            <button
              type="button"
              onClick={() => exportJadwalMasterPdf(state)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>PDF Jadwal</span>
            </button>
            <button
              type="button"
              onClick={() => exportJadwalMasterExcel(state)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>Excel</span>
            </button>
          </div>
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* ================= SUB-TAB 1: TUGAS JAM MENGAJAR & JADWAL ================= */}
      {subTab === 'mengajar' && (
        <div className="space-y-4">
          {/* Indikator Audit 4 Aturan Penjadwalan Pintar */}
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <div className={`rounded-lg border p-3 text-xs ${audit.conflicts.length === 0 ? 'border-emerald-200 bg-emerald-50/70' : 'border-red-200 bg-red-50'}`}>
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                {audit.conflicts.length === 0 ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-red-700" />
                )}
                <span>Bebas Bentrok Guru</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600">
                {audit.conflicts.length === 0
                  ? '0 bentrok terdeteksi pada seluruh slot.'
                  : `${audit.conflicts.length} slot bentrok perlu disesuaikan.`}
              </p>
            </div>
            <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <Clock className="h-4 w-4 text-sky-700" />
                <span>2 Jam Awal &amp; 2 Jam Akhir</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600">
                Awal: {audit.teachersWithFirstTwo}/{audit.totalActiveTeachers} guru · Akhir: {audit.teachersWithLastTwo}/{audit.totalActiveTeachers} guru
              </p>
            </div>
            <div className={`rounded-lg border p-3 text-xs ${audit.singleAfterBreak2.length === 0 ? 'border-emerald-200 bg-emerald-50/70' : 'border-amber-200 bg-amber-50'}`}>
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                {audit.singleAfterBreak2.length === 0 ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-amber-700" />
                )}
                <span>Tanpa 1 Jam Pasca Ist. ke-2</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600">
                {audit.singleAfterBreak2.length === 0
                  ? 'Semua slot setelah Istirahat ke-2 minimal 2 JP.'
                  : `${audit.singleAfterBreak2.length} slot 1 JP berdiri sendiri setelah Ist. 2.`}
              </p>
            </div>
            <div className={`rounded-lg border p-3 text-xs ${audit.splitSameTeacherPairs.length === 0 ? 'border-emerald-200 bg-emerald-50/70' : 'border-amber-200 bg-amber-50'}`}>
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <Sparkles className="h-4 w-4 text-navy-900" />
                <span>Mapel Berurutan (Anti-Pisah)</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600">
                {audit.splitSameTeacherPairs.length === 0
                  ? 'Pasangan 2 mapel 1 guru selalu berurutan utuh.'
                  : `${audit.splitSameTeacherPairs.length} pasangan terpisah istirahat/hari.`}
              </p>
            </div>
          </div>

          {/* Form Pengisian / Penempatan Otomatis Tugas Jam Mengajar */}
          <form onSubmit={handlePlaceAssignment} className="rounded-lg border border-slate-200 bg-white p-4 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-navy-900">
                  Input Tugas Jam Mengajar (Otomatis / Manual)
                </h4>
                <p className="text-xs text-slate-500">
                  Satu guru dapat memilih beberapa mapel sekaligus. Bila mengajar 2 mapel 1 JP di kelas yang sama (mis. Prakarya + Seni Budaya), sistem otomatis menyandingkan 2 JP berurutan tanpa dipisahkan Istirahat ke-1 atau ke-2.
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenNewScheduleModal}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer shrink-0"
              >
                <FilePlus2 className="h-3.5 w-3.5" />
                <span>Buat Baru (Ganti Semester)</span>
              </button>
            </div>

            {/* Pengaturan Periode Jadwal: Tahun Pelajaran (Otomatis / Manual), Semester (Ganjil / Genap) & Arsip */}
            <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-3 space-y-2.5">
              <div className="flex flex-wrap items-end gap-3">
                {/* Tahun Pelajaran */}
                <div className="min-w-[230px] flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800">
                      <Calendar className="h-3.5 w-3.5 text-navy-900" />
                      <span>Tahun Pelajaran</span>
                    </label>
                    <div className="inline-flex rounded border border-slate-300 bg-white p-0.5 text-[10px]">
                      <button
                        type="button"
                        onClick={() => handleChangeYearMode('auto')}
                        className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                          activeYearMode === 'auto'
                            ? 'bg-navy-900 text-white'
                            : 'text-slate-600 hover:text-navy-900'
                        }`}
                      >
                        Otomatis
                      </button>
                      <button
                        type="button"
                        onClick={() => handleChangeYearMode('manual')}
                        className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                          activeYearMode === 'manual'
                            ? 'bg-navy-900 text-white'
                            : 'text-slate-600 hover:text-navy-900'
                        }`}
                      >
                        Manual
                      </button>
                    </div>
                  </div>
                  {activeYearMode === 'auto' ? (
                    <div className="flex items-center gap-1.5">
                      <select
                        value={
                          academicYearOptions.includes(state.academicYear)
                            ? state.academicYear
                            : academicYearOptions[2]
                        }
                        onChange={(e) => handleChangeAcademicYear(e.target.value)}
                        className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900"
                      >
                        {academicYearOptions.map((yr) => (
                          <option key={yr} value={yr}>
                            {yr} {yr === getAutoAcademicYear() ? '(Saat Ini)' : ''}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleChangeAcademicYear(getAutoAcademicYear())}
                        title="Kembalikan ke Tahun Pelajaran kalender saat ini"
                        className="shrink-0 rounded-md border border-slate-300 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={state.academicYear}
                      onChange={(e) => handleChangeAcademicYear(e.target.value)}
                      placeholder="Contoh: 2027/2028"
                      maxLength={20}
                      className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900"
                    />
                  )}
                </div>

                {/* Semester Ganjil / Genap */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-800">Semester</label>
                  <div className="inline-flex rounded-md border border-slate-300 bg-white p-0.5">
                    {(['Ganjil', 'Genap'] as const).map((sem) => (
                      <button
                        key={sem}
                        type="button"
                        onClick={() => handleChangeSemester(sem)}
                        className={`rounded px-3.5 py-1 text-xs font-semibold cursor-pointer transition-colors ${
                          activeSemester === sem
                            ? 'bg-navy-900 text-white shadow-xs'
                            : 'text-slate-600 hover:text-navy-900'
                        }`}
                      >
                        {sem}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ringkasan isi & tombol arsip */}
                <div className="flex flex-wrap items-center gap-2 ml-auto">
                  <span className="rounded-md border border-sky-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700">
                    Terisi: <strong className="text-navy-900">{filledCellsCount} JP</strong> · Revisi{' '}
                    <strong className="text-red-700">{state.revisionCode}</strong>
                  </span>
                  {archivedSchedules.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowArchives((prev) => !prev)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                    >
                      <Archive className="h-3.5 w-3.5" />
                      <span>Arsip ({archivedSchedules.length})</span>
                    </button>
                  )}
                </div>
              </div>

              {showArchives && archivedSchedules.length > 0 && (
                <div className="border-t border-sky-200/70 pt-2.5 space-y-1.5">
                  <p className="text-[11px] font-semibold text-slate-700">
                    Arsip Jadwal Semester Sebelumnya (tersimpan otomatis saat Buat Baru):
                  </p>
                  <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                    {archivedSchedules.map((arch) => (
                      <div
                        key={arch.id}
                        className="flex items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[11px]"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-bold text-navy-900">
                            {arch.semesterLabel} · TP {arch.academicYear}
                          </p>
                          <p className="text-[10px] text-slate-500">
                            Revisi {arch.revisionCode} · {arch.filledCellsCount} JP
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleRestoreArchive(arch.id)}
                            className="rounded border border-sky-300 bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer"
                          >
                            Buka
                          </button>
                          {confirmDeleteArchiveId === arch.id ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleDeleteArchive(arch.id)}
                                className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white cursor-pointer"
                              >
                                Ya
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteArchiveId(null)}
                                className="rounded border border-slate-300 bg-white px-1 py-0.5 text-[10px] text-slate-600 cursor-pointer"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteArchiveId(arch.id)}
                              title="Hapus arsip ini"
                              className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Nama Guru (Berdasarkan Kode 1–{state.teachers.length})
                </label>
                <select
                  value={selectedTeacherCode}
                  onChange={(e) => setSelectedTeacherCode(Number(e.target.value))}
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-xs"
                >
                  {state.teachers.map((t) => (
                    <option key={t.code} value={t.code}>
                      {t.code}. {t.name}{t.isPrincipal ? ' (Kepala Sekolah)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Pilih Hari</label>
                <select
                  value={preferredDay}
                  onChange={(e) => setPreferredDay(e.target.value as DayKey | 'Otomatis')}
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-xs"
                >
                  <option value="Otomatis">Otomatis (Disusun Sistem Pintar)</option>
                  {DAYS_LIST.map((d) => (
                    <option key={d} value={d}>Manual — {d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Catatan Revisi (Opsional)</label>
                <input
                  value={revisionNote}
                  onChange={(e) => setRevisionNote(e.target.value)}
                  placeholder="Contoh: Tukar jam kelas XII3 revisi 1B"
                  className="w-full rounded-md border border-slate-300 px-2.5 py-2 text-xs"
                />
              </div>
            </div>

            {/* Multi-select Mata Pelajaran & Jumlah Jam (1, 2, atau 3 jam) */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Pilih Mata Pelajaran (Kode A–W) &amp; Jumlah Jam per Pertemuan (1, 2, atau 3 jam)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {SUBJECT_CODES.map((s) => {
                  const active = selectedSubjects.includes(s.code);
                  return (
                    <button
                      key={s.code}
                      type="button"
                      onClick={() => toggleSubject(s.code)}
                      className={`rounded-md border px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                        active
                          ? 'border-navy-900 bg-navy-900 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {s.code} · {s.shortName}
                    </button>
                  );
                })}
              </div>
              {selectedSubjects.length > 0 && (
                <div className="flex flex-wrap gap-2 rounded-md border border-slate-200 bg-slate-50 p-2.5">
                  {selectedSubjects.map((sc) => (
                    <div key={sc} className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs">
                      <span className="font-bold text-navy-900">
                        {sc} ({SUBJECT_BY_CODE[sc]?.shortName})
                      </span>
                      <select
                        value={subjectHours[sc] || 2}
                        onChange={(e) =>
                          setSubjectHours((prev) => ({
                            ...prev,
                            [sc]: Number(e.target.value) as 1 | 2 | 3,
                          }))
                        }
                        className="rounded border border-slate-300 px-1.5 py-0.5 text-[11px]"
                      >
                        <option value={1}>1 jam</option>
                        <option value={2}>2 jam</option>
                        <option value={3}>3 jam</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Multi-select Kelas X, XI, XII */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700">
                  Pilih Kelas Diajar ({selectedClasses.length} dipilih)
                </label>
                <div className="flex flex-wrap gap-1">
                  {(['X', 'XI', 'XII'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => selectGradeClasses(g)}
                      className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                    >
                      Pilih/Hapus {g}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedClasses([])}
                    className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    Kosongkan
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                {JADWAL_CLASSES.map((cls) => {
                  const active = selectedClasses.includes(cls);
                  return (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => toggleClass(cls)}
                      className={`rounded border px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                        active
                          ? 'border-sky-700 bg-sky-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {cls}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={markAsRevision}
                  onChange={(e) => setMarkAsRevision(e.target.checked)}
                />
                <span>
                  Tandai perubahan sebagai <strong className="text-red-700">Revisi {state.revisionCode} (warna merah)</strong>
                </span>
              </label>
              <div className="flex flex-wrap items-center gap-2.5">
                {savingAssignment && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800 border border-sky-200 animate-pulse">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-700" />
                    <span>Menyimpan &amp; menyusun jadwal...</span>
                  </span>
                )}
                {!savingAssignment && savedFeedback && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border transition-all ${
                      savedFeedback.unplacedCount > 0
                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                        : 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    } ${savedFeedback.isPulsing ? 'animate-pulse ring-2 ring-emerald-400/60' : ''}`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      Tersimpan! +{savedFeedback.placedCount} JP ({savedFeedback.teacherName})
                    </span>
                  </span>
                )}
                <button
                  type="submit"
                  disabled={savingAssignment}
                  className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-75 cursor-pointer transition-colors"
                >
                  {savingAssignment ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Simpan &amp; Tempatkan Otomatis</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Banner Respon Konfirmasi Simpan */}
            {savedFeedback && (
              <div
                className={`rounded-lg border px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2 transition-all ${
                  savedFeedback.unplacedCount > 0
                    ? 'border-amber-300 bg-amber-50 text-amber-900'
                    : 'border-emerald-300 bg-emerald-50 text-emerald-900'
                } ${savedFeedback.isPulsing ? 'animate-pulse ring-2 ring-emerald-300' : ''}`}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <div>
                    <p className="font-bold">
                      Data Berhasil Disimpan — Kode {savedFeedback.teacherCode} · {savedFeedback.teacherName}
                    </p>
                    <p className="text-[11px] opacity-90">
                      {savedFeedback.summary} (+{savedFeedback.placedCount} JP). Anda bisa langsung memilih mapel/kelas jenjang lain untuk guru yang sama lalu klik Simpan lagi.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSavedFeedback(null)}
                  className="text-[11px] font-semibold underline opacity-80 hover:opacity-100 cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            )}

            {/* Ruang Tampilan / Keterangan Tugas Mengajar Guru Terpilih (Lintas Jenjang X, XI, XII) */}
            <div
              className={`rounded-lg border p-3.5 space-y-3 transition-all ${
                savedFeedback && savedFeedback.teacherCode === selectedTeacherCode && savedFeedback.isPulsing
                  ? 'border-emerald-400 bg-emerald-50/50 ring-2 ring-emerald-300/70'
                  : 'border-sky-200 bg-sky-50/40'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h5 className="text-xs font-bold text-navy-900">
                    Keterangan Tugas Mengajar: Kode {selectedTeacherBreakdown.teacherCode} — {selectedTeacherBreakdown.teacherName}
                  </h5>
                  <p className="text-[11px] text-slate-600">
                    Menampilkan seluruh mata pelajaran, jumlah jam, dan kelas lintas jenjang (X, XI, XII) yang sudah tersimpan di jadwal.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md bg-navy-900 px-2.5 py-1 text-[11px] font-bold text-white">
                    Total: {selectedTeacherBreakdown.totalHours} JP / minggu
                  </span>
                  <span className="rounded-md border border-sky-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-sky-900">
                    {selectedTeacherBreakdown.subjects.length} Mapel · {selectedTeacherBreakdown.allClassesCount} Kelas
                  </span>
                </div>
              </div>

              {selectedTeacherBreakdown.subjects.length === 0 ? (
                <p className="rounded-md border border-dashed border-slate-300 bg-white px-3 py-2.5 text-[11px] text-slate-500">
                  Belum ada jam mengajar tersimpan untuk guru ini. Pilih mata pelajaran, jumlah jam, dan kelas di atas lalu klik Simpan.
                </p>
              ) : (
                <div className="grid gap-2 md:grid-cols-2">
                  {selectedTeacherBreakdown.subjects.map((sub) => (
                    <div key={sub.subjectCode} className="rounded-md border border-slate-200 bg-white p-2.5 text-[11px] space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-navy-900">
                          {sub.subjectCode} · {sub.subjectName}
                        </span>
                        <span className="shrink-0 rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-900">
                          {sub.totalHours} JP
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {sub.classes.map((c) => (
                          <span
                            key={c.className}
                            className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                          >
                            <strong className="text-navy-900">{c.className}</strong>
                            <span className="text-slate-500">({c.hours} JP)</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedTeacherBreakdown.inputBatches.length > 0 && (
                <div className="border-t border-sky-200/70 pt-2.5 space-y-1.5">
                  <p className="text-[11px] font-semibold text-slate-700">
                    Riwayat Batch Input Tersimpan ({selectedTeacherBreakdown.inputBatches.length}):
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedTeacherBreakdown.inputBatches.map((batch) => {
                      const batchLabel = batch.subjectCodes
                        .map((sc) => `${SUBJECT_BY_CODE[sc]?.shortName || sc} ${batch.subjectHours[sc] || 2}JP`)
                        .join(' + ');
                      return (
                        <span
                          key={batch.id}
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] text-slate-700"
                        >
                          <span>
                            <strong className="text-navy-900">{batchLabel}</strong> · {batch.classNames.join(', ')}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const nextAssignments = state.assignments.filter((a) => a.id !== batch.id);
                              commitState({ ...state, assignments: nextAssignments });
                              setNotice({ variant: 'info', message: `Catatan riwayat input (${batchLabel}) dihapus dari daftar.` });
                            }}
                            title="Hapus catatan riwayat input"
                            className="text-slate-400 hover:text-red-600 cursor-pointer"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </form>

          {/* Master Jadwal Grid */}
          <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Semua'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDayFilter(d)}
                    className={`rounded px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      dayFilter === d ? 'bg-navy-900 text-white' : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 text-xs">
                <select
                  value={highlightTeacherCode}
                  onChange={(e) =>
                    setHighlightTeacherCode(e.target.value ? Number(e.target.value) : '')
                  }
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                >
                  <option value="">Sorot semua guru...</option>
                  {state.teachers.map((t) => (
                    <option key={t.code} value={t.code}>
                      {t.code}. {t.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-center text-[10px]">
                <thead className="bg-navy-900 text-white">
                  <tr>
                    <th className="sticky left-0 z-10 bg-navy-900 border border-navy-800 px-1.5 py-1.5">HARI</th>
                    <th className="border border-navy-800 px-1 py-1.5">JAM</th>
                    <th className="border border-navy-800 px-1.5 py-1.5 whitespace-nowrap">WAKTU</th>
                    {JADWAL_CLASSES.map((cls) => (
                      <th key={cls} className="border border-navy-800 px-1 py-1.5 min-w-[34px] font-semibold">
                        {cls}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {daysToShow.map((day) =>
                    activeTimes[day].map((slot, sIdx) => {
                      const isBanner =
                        slot.kind === 'break' ||
                        (slot.kind === 'activity' && slot.slotIndex <= 0) ||
                        (day === 'Senin' && slot.slotIndex === 1);
                      if (isBanner) {
                        return (
                          <tr key={`${day}-b-${sIdx}`} className="bg-slate-100 font-semibold text-slate-700">
                            <td className="sticky left-0 bg-slate-100 border border-slate-200 px-1 py-1 text-[9px]">
                              {day.slice(0, 3).toUpperCase()}
                            </td>
                            <td className="border border-slate-200 px-1 py-1">{slot.label}</td>
                            <td className="border border-slate-200 px-1 py-1 whitespace-nowrap font-mono text-[9px]">
                              {slot.startTime}-{slot.endTime}
                            </td>
                            <td colSpan={JADWAL_CLASSES.length} className="border border-slate-200 px-2 py-1 tracking-wide">
                              {slot.activityText}
                            </td>
                          </tr>
                        );
                      }
                      return (
                        <tr key={`${day}-p-${slot.slotIndex}`} className="hover:bg-slate-50/70">
                          <td className="sticky left-0 bg-white border border-slate-200 px-1 py-1 font-semibold text-slate-700 text-[9px]">
                            {day.slice(0, 3).toUpperCase()}
                          </td>
                          <td className="border border-slate-200 px-1 py-1 font-bold text-navy-900">
                            {slot.label}
                          </td>
                          <td className="border border-slate-200 px-1 py-1 font-mono text-[9px] whitespace-nowrap text-slate-600">
                            {slot.startTime}-{slot.endTime}
                          </td>
                          {JADWAL_CLASSES.map((cls) => {
                            const cell = state.timetable[day][slot.slotIndex]?.[cls];
                            const isHighlighted =
                              highlightTeacherCode !== '' && cell?.teacherCode === highlightTeacherCode;
                            const isRev = Boolean(cell?.isRevised);
                            return (
                              <td
                                key={cls}
                                onClick={() => handleOpenCellEditor(day, slot.slotIndex, cls)}
                                title={
                                  cell
                                    ? `${getTeacherByCode(state.teachers, cell.teacherCode)?.name || ''} — ${SUBJECT_BY_CODE[cell.subjectCode]?.name || ''} (Klik untuk ubah)`
                                    : 'Kosong (Klik untuk isi)'
                                }
                                className={`border border-slate-200 px-0.5 py-1 cursor-pointer transition-colors ${
                                  isHighlighted
                                    ? 'bg-amber-200 font-bold text-navy-900'
                                    : isRev
                                      ? 'bg-red-50 font-bold text-red-600'
                                      : 'text-slate-800 hover:bg-sky-50'
                                }`}
                              >
                                {cell ? `${cell.teacherCode}${cell.subjectCode}` : ''}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    }),
                  )}
                </tbody>
              </table>
            </div>
            <p className="border-t border-slate-100 bg-slate-50 px-4 py-2 text-[11px] text-slate-600">
              Tip: Klik sembarang sel jadwal untuk mengubah guru/mapel, mengosongkan slot, atau menandai sebagai perubahan revisi berwarna <strong className="text-red-600">merah</strong>.
            </p>
          </div>

          {/* Inline Editor Sel Jadwal */}
          {editingCell && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
              <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-navy-900">
                    Ubah Slot — {editingCell.day} Jam {editingCell.period} · Kelas {editingCell.className}
                  </h4>
                  <button type="button" onClick={() => setEditingCell(null)} className="text-slate-500 hover:text-slate-800 cursor-pointer">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Guru</label>
                    <select
                      value={editTeacherCode}
                      onChange={(e) => setEditTeacherCode(Number(e.target.value))}
                      className="w-full rounded-md border border-slate-300 px-2.5 py-2 text-xs"
                    >
                      {state.teachers.map((t) => (
                        <option key={t.code} value={t.code}>{t.code}. {t.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Mata Pelajaran</label>
                    <select
                      value={editSubjectCode}
                      onChange={(e) => setEditSubjectCode(e.target.value)}
                      className="w-full rounded-md border border-slate-300 px-2.5 py-2 text-xs"
                    >
                      {SUBJECT_CODES.map((s) => (
                        <option key={s.code} value={s.code}>{s.code} — {s.name}</option>
                      ))}
                    </select>
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input type="checkbox" checked={editMarkRev} onChange={(e) => setEditMarkRev(e.target.checked)} />
                    <span>Beri warna <strong className="text-red-600">merah</strong> (Revisi {state.revisionCode})</span>
                  </label>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleClearCellEdit}
                    className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Kosongkan</span>
                  </button>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingCell(null)}
                      className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveCellEdit}
                      className="rounded-md bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      Simpan Sel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Legenda Kode Guru (merah = revisi) & Riwayat Revisi */}
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-lg border border-slate-200 bg-white p-4 space-y-2">
              <h4 className="text-xs font-bold text-navy-900">
                Daftar Kode Guru (1–{state.teachers.length}) — Total Jam Mengajar &amp; Kelas
              </h4>
              <div className="grid max-h-64 gap-1 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3 text-[11px]">
                {teacherSummaries.map((t) => {
                  const isRev = state.revisedTeacherCodes.includes(t.teacherCode);
                  return (
                    <button
                      key={t.teacherCode}
                      type="button"
                      onClick={() => setHighlightTeacherCode(highlightTeacherCode === t.teacherCode ? '' : t.teacherCode)}
                      className={`flex items-center justify-between rounded border px-2 py-1 text-left cursor-pointer ${
                        highlightTeacherCode === t.teacherCode
                          ? 'border-amber-400 bg-amber-100'
                          : isRev
                            ? 'border-red-200 bg-red-50/70 text-red-700'
                            : 'border-slate-100 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate font-semibold">
                        {t.teacherCode}. {t.name}
                      </span>
                      <span className="ml-1 shrink-0 font-mono text-[10px] text-slate-500">
                        {t.totalHours}j
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-2">
              <h4 className="text-xs font-bold text-navy-900">Riwayat Kode Revisi Jadwal</h4>
              <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                {[...state.revisionHistory].reverse().map((rev) => (
                  <div key={rev.id} className="rounded border border-slate-200 bg-slate-50 p-2.5 text-[11px]">
                    <div className="flex items-center justify-between font-bold">
                      <span className="text-red-700">Revisi {rev.revisionCode}</span>
                      <span className="font-mono text-[10px] text-slate-500">{rev.date}</span>
                    </div>
                    <p className="mt-0.5 text-slate-700">{rev.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= SUB-TAB 2: TUGAS TAMBAHAN GURU ================= */}
      {subTab === 'tambahan' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => void exportTugasTambahanPdf(state)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh PDF Tugas Tambahan</span>
            </button>
            <button
              type="button"
              onClick={() => void exportTugasTambahanWord(state)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Unduh Word</span>
            </button>
          </div>

          {/* a. Wakil Kepala Sekolah */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
            <h4 className="text-sm font-bold text-navy-900">a. Wakil Kepala Sekolah</h4>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {state.wakaAssignments.map((w, idx) => (
                <div key={w.role} className="rounded-md border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                  <label className="block text-xs font-bold text-navy-900">{w.role}</label>
                  <select
                    value={w.teacherCode ?? ''}
                    onChange={(e) => {
                      const next = state.wakaAssignments.map((item, i) =>
                        i === idx
                          ? { ...item, teacherCode: e.target.value ? Number(e.target.value) : null }
                          : item,
                      );
                      commitState({ ...state, wakaAssignments: next });
                    }}
                    className="w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-xs"
                  >
                    <option value="">-- Pilih Guru --</option>
                    {state.teachers.map((t) => (
                      <option key={t.code} value={t.code}>{t.code}. {t.name}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>

          {/* b. Wali Kelas */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-navy-900">
                  b. Wali Kelas ({state.homeroomAssignments.filter((h) => h.teacherCode !== null).length}/{state.homeroomAssignments.length} terisi)
                </h4>
                <p className="text-xs text-slate-500">
                  Bisa tambah kelas baru atau hapus kelas sesuai kebutuhan rombel tiap tahun ajaran.
                </p>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const cleaned = newHomeroomClassName.trim().toUpperCase().replace(/\s+/g, '');
                  if (!cleaned) {
                    setNotice({ variant: 'warning', message: 'Masukkan nama kelas terlebih dahulu (contoh: XII11 atau X11).' });
                    return;
                  }
                  if (cleaned.length > 16) {
                    setNotice({ variant: 'warning', message: 'Nama kelas terlalu panjang (maksimal 16 karakter).' });
                    return;
                  }
                  const duplicate = state.homeroomAssignments.some(
                    (h) => h.className.toUpperCase().replace(/\s+/g, '') === cleaned,
                  );
                  if (duplicate) {
                    setNotice({ variant: 'warning', message: `Kelas ${cleaned} sudah ada dalam daftar Wali Kelas.` });
                    return;
                  }
                  const rankClass = (cls: string) => {
                    const upper = cls.toUpperCase();
                    const grade = upper.startsWith('XII') ? 12 : upper.startsWith('XI') ? 11 : upper.startsWith('X') ? 10 : 99;
                    const num = Number.parseInt(upper.replace(/^[A-Z]+/, ''), 10);
                    return { grade, num: Number.isNaN(num) ? 999 : num };
                  };
                  const next = [...state.homeroomAssignments, { className: cleaned, teacherCode: null }].sort((a, b) => {
                    const ra = rankClass(a.className);
                    const rb = rankClass(b.className);
                    if (ra.grade !== rb.grade) return ra.grade - rb.grade;
                    if (ra.num !== rb.num) return ra.num - rb.num;
                    return a.className.localeCompare(b.className, 'id', { numeric: true });
                  });
                  commitState({ ...state, homeroomAssignments: next, homeroomMigrated30: true });
                  setNewHomeroomClassName('');
                  setNotice({ variant: 'success', message: `Kelas ${cleaned} berhasil ditambahkan ke daftar Wali Kelas.` });
                }}
                className="flex items-center gap-1.5"
              >
                <input
                  value={newHomeroomClassName}
                  onChange={(e) => setNewHomeroomClassName(e.target.value)}
                  placeholder="Nama kelas (mis. XII11)"
                  maxLength={16}
                  className="w-40 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Kelas</span>
                </button>
              </form>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {state.homeroomAssignments.map((h, idx) => (
                <div key={h.className} className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-2">
                  <span className="min-w-12 shrink-0 rounded bg-navy-900 px-1.5 py-0.5 text-center text-[11px] font-bold text-white">
                    {h.className}
                  </span>
                  <select
                    value={h.teacherCode ?? ''}
                    onChange={(e) => {
                      const next = state.homeroomAssignments.map((item, i) =>
                        i === idx
                          ? { ...item, teacherCode: e.target.value ? Number(e.target.value) : null }
                          : item,
                      );
                      commitState({ ...state, homeroomAssignments: next, homeroomMigrated30: true });
                    }}
                    className="min-w-0 flex-1 rounded border border-slate-300 bg-white px-2 py-1 text-[11px]"
                  >
                    <option value="">- Kosong -</option>
                    {state.teachers.map((t) => (
                      <option key={t.code} value={t.code}>{t.code}. {t.name}</option>
                    ))}
                  </select>
                  {confirmDeleteClass === h.className ? (
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          const next = state.homeroomAssignments.filter((item) => item.className !== h.className);
                          commitState({ ...state, homeroomAssignments: next, homeroomMigrated30: true });
                          setConfirmDeleteClass(null);
                          setNotice({ variant: 'info', message: `Kelas ${h.className} telah dihapus dari daftar Wali Kelas.` });
                        }}
                        className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white hover:bg-red-700 cursor-pointer"
                        title={`Konfirmasi hapus kelas ${h.className}`}
                      >
                        Ya
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteClass(null)}
                        className="rounded border border-slate-300 bg-white px-1 py-0.5 text-[10px] font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                        title="Batal"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteClass(h.className)}
                      className="shrink-0 rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                      title={`Hapus kelas ${h.className}`}
                      aria-label={`Hapus kelas ${h.className}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* c. Guru Piket */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-navy-900">c. Guru Piket (Senin – Jumat)</h4>
                <p className="text-xs text-slate-500">
                  Pilih manual per hari atau bagikan secara acak &amp; otomatis (Kepala Sekolah Kode 1 otomatis dikecualikan). Terhubung langsung ke Lampiran Laporan Guru Piket.
                </p>
              </div>
              <button
                type="button"
                onClick={handleRandomizePiket}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Acak &amp; Bagi Otomatis</span>
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
              {state.piketAssignments.map((p, pIdx) => (
                <div key={p.day} className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
                  <div className="flex items-center justify-between bg-navy-900 px-3 py-2 text-xs font-bold text-white">
                    <span>{p.day}</span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-normal">
                      <Users className="h-3 w-3" /> {p.teacherCodes.length}
                    </span>
                  </div>
                  <div className="flex-1 divide-y divide-slate-200/70 p-2 space-y-1">
                    {p.teacherCodes.map((code) => {
                      const t = getTeacherByCode(state.teachers, code);
                      return (
                        <div key={code} className="flex items-center justify-between gap-1 pt-1 text-[11px]">
                          <span className="truncate text-slate-800">
                            {code}. {t?.name || `Kode ${code}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const next = state.piketAssignments.map((item, i) =>
                                i === pIdx
                                  ? { ...item, teacherCodes: item.teacherCodes.filter((c) => c !== code) }
                                  : item,
                              );
                              commitState({ ...state, piketAssignments: next });
                            }}
                            className="text-red-500 hover:text-red-700 cursor-pointer"
                            title="Keluarkan dari jadwal piket hari ini"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex gap-1 border-t border-slate-200 bg-white p-2">
                    <select
                      value={addPiketTeacherByDay[p.day]}
                      onChange={(e) =>
                        setAddPiketTeacherByDay((prev) => ({
                          ...prev,
                          [p.day]: Number(e.target.value),
                        }))
                      }
                      className="min-w-0 flex-1 rounded border border-slate-300 px-1.5 py-1 text-[10px]"
                    >
                      {state.teachers
                        .filter((t) => t.code !== 1 && !t.isPrincipal)
                        .map((t) => (
                          <option key={t.code} value={t.code}>{t.code}. {t.name}</option>
                        ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const codeToAdd = addPiketTeacherByDay[p.day];
                        if (!codeToAdd || codeToAdd === 1) return;
                        if (p.teacherCodes.includes(codeToAdd)) return;
                        const next = state.piketAssignments.map((item, i) =>
                          i === pIdx
                            ? { ...item, teacherCodes: [...item.teacherCodes, codeToAdd].sort((a, b) => a - b) }
                            : item,
                        );
                        commitState({ ...state, piketAssignments: next });
                      }}
                      className="rounded bg-navy-900 px-2 py-1 text-[10px] font-bold text-white cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= SUB-TAB 3: PENGATURAN WAKTU KHUSUS RAMADHAN ================= */}
      {subTab === 'ramadhan' && (
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-bold text-navy-900">
                Pengaturan Waktu Mengajar Bulan Suci Ramadhan
              </h4>
              <p className="text-xs text-slate-600">
                Sesuaikan jam masuk, durasi tiap jam pelajaran, tadarus/kegiatan, serta waktu istirahat. Aktifkan mode <strong>Ramadhan</strong> di kanan atas untuk menerapkannya pada tabel jadwal dan PDF/Excel.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                commitState({ ...state, ramadhanTimes: buildDefaultRamadhanTimes() });
                setNotice({ variant: 'info', message: 'Waktu Ramadhan dikembalikan ke template standar 30 menit/JP.' });
              }}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Standar Ramadhan</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DAYS_LIST.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setRamadhanDay(d)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  ramadhanDay === d
                    ? 'bg-emerald-700 text-white'
                    : 'border border-slate-300 bg-white text-slate-700'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="border border-slate-200 px-3 py-2">Slot / Jam</th>
                  <th className="border border-slate-200 px-3 py-2">Jenis</th>
                  <th className="border border-slate-200 px-3 py-2">Jam Mulai</th>
                  <th className="border border-slate-200 px-3 py-2">Jam Selesai</th>
                  <th className="border border-slate-200 px-3 py-2">Keterangan Kegiatan / Istirahat</th>
                </tr>
              </thead>
              <tbody>
                {state.ramadhanTimes[ramadhanDay].map((slot, idx) => (
                  <tr key={`${ramadhanDay}-${idx}`} className={slot.kind !== 'lesson' ? 'bg-emerald-50/40' : 'bg-white'}>
                    <td className="border border-slate-200 px-3 py-1.5 font-bold text-navy-900">{slot.label}</td>
                    <td className="border border-slate-200 px-3 py-1.5 capitalize text-slate-600">
                      {slot.kind === 'lesson' ? 'Pelajaran' : slot.kind === 'break' ? 'Istirahat' : 'Kegiatan'}
                    </td>
                    <td className="border border-slate-200 px-2 py-1.5">
                      <input
                        type="time"
                        value={slot.startTime}
                        onChange={(e) => handleUpdateRamadhanSlot(idx, { startTime: e.target.value })}
                        className="rounded border border-slate-300 px-2 py-1 font-mono text-xs"
                      />
                    </td>
                    <td className="border border-slate-200 px-2 py-1.5">
                      <input
                        type="time"
                        value={slot.endTime}
                        onChange={(e) => handleUpdateRamadhanSlot(idx, { endTime: e.target.value })}
                        className="rounded border border-slate-300 px-2 py-1 font-mono text-xs"
                      />
                    </td>
                    <td className="border border-slate-200 px-2 py-1.5">
                      {slot.kind !== 'lesson' ? (
                        <input
                          value={slot.activityText || ''}
                          onChange={(e) => handleUpdateRamadhanSlot(idx, { activityText: e.target.value })}
                          className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                        />
                      ) : (
                        <span className="text-slate-400">Jam Pelajaran {slot.label}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Buat Jadwal Pelajaran Baru (Ganti Semester / Tahun Pelajaran) */}
      {newScheduleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <form
            onSubmit={handleConfirmCreateNewSchedule}
            className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-navy-900">Buat Jadwal Pelajaran Baru</h4>
                <p className="mt-0.5 text-xs text-slate-600">
                  Gunakan saat pergantian semester atau tahun pelajaran. Jadwal aktif saat ini otomatis disimpan ke arsip.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNewScheduleModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Tutup"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              {/* Tahun Pelajaran Otomatis / Manual */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-slate-700">Tahun Pelajaran</label>
                  <div className="inline-flex rounded border border-slate-300 bg-slate-50 p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => {
                        setDraftYearMode('auto');
                        setDraftAcademicYear(getAutoAcademicYear());
                      }}
                      className={`rounded px-2.5 py-0.5 font-semibold cursor-pointer ${
                        draftYearMode === 'auto' ? 'bg-navy-900 text-white' : 'text-slate-600'
                      }`}
                    >
                      Otomatis
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraftYearMode('manual')}
                      className={`rounded px-2.5 py-0.5 font-semibold cursor-pointer ${
                        draftYearMode === 'manual' ? 'bg-navy-900 text-white' : 'text-slate-600'
                      }`}
                    >
                      Manual
                    </button>
                  </div>
                </div>
                {draftYearMode === 'auto' ? (
                  <select
                    value={
                      academicYearOptions.includes(draftAcademicYear)
                        ? draftAcademicYear
                        : academicYearOptions[2]
                    }
                    onChange={(e) => setDraftAcademicYear(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900"
                  >
                    {academicYearOptions.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr} {yr === getAutoAcademicYear() ? '(Sesuai Kalender Saat Ini)' : ''}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={draftAcademicYear}
                    onChange={(e) => setDraftAcademicYear(e.target.value)}
                    placeholder="Contoh: 2027/2028"
                    maxLength={20}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900"
                  />
                )}
              </div>

              {/* Semester */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">Pilih Semester</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Ganjil', 'Genap'] as const).map((sem) => (
                    <button
                      key={sem}
                      type="button"
                      onClick={() => setDraftSemester(sem)}
                      className={`rounded-md border px-3 py-2 text-xs font-bold cursor-pointer transition-colors ${
                        draftSemester === sem
                          ? 'border-navy-900 bg-navy-900 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Semester {sem}
                    </button>
                  ))}
                </div>
              </div>

              {/* Isi Awal */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">Isi Awal Jadwal</label>
                <div className="grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setDraftFillMode('blank')}
                    className={`rounded-lg border p-2.5 text-left text-xs cursor-pointer ${
                      draftFillMode === 'blank'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="font-bold">Kosong (Mulai dari Nol)</p>
                    <p className="mt-0.5 text-[11px] opacity-80">
                      Seluruh slot kelas dikosongkan untuk penyusunan jadwal baru total.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraftFillMode('copy')}
                    className={`rounded-lg border p-2.5 text-left text-xs cursor-pointer ${
                      draftFillMode === 'copy'
                        ? 'border-sky-600 bg-sky-50 text-sky-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="font-bold">Salin dari Jadwal Saat Ini</p>
                    <p className="mt-0.5 text-[11px] opacity-80">
                      Gunakan jadwal lama sebagai draf awal lalu ubah seperlunya.
                    </p>
                  </button>
                </div>
              </div>

              <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
                Jadwal aktif saat ini (<strong>{state.semesterLabel} TP {state.academicYear}</strong>, {filledCellsCount} JP) akan otomatis disimpan ke <strong>Arsip</strong> sehingga tetap bisa dibuka kembali kapan saja. Data guru, Waka, Wali Kelas, Guru Piket, dan pengaturan waktu tetap terjaga.
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => setNewScheduleModalOpen(false)}
                disabled={creatingNewSchedule}
                className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={creatingNewSchedule}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-75 cursor-pointer"
              >
                {creatingNewSchedule ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Menyiapkan Jadwal...</span>
                  </>
                ) : (
                  <>
                    <FilePlus2 className="h-3.5 w-3.5" />
                    <span>Buat Jadwal {draftSemester} {draftAcademicYear}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
