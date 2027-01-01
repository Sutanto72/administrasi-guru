import { useEffect, useMemo, useState } from 'react';
import {
  CloudUpload,
  CreditCard,
  Database,
  Download,
  FileSpreadsheet,
  FileText,
  Loader2,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  Shuffle,
  Sparkles,
  Trash2,
  Upload,
  Users,
  Utensils,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { buildWhatsAppShareUrl } from '../../lib/exportShareBridge';
import { MENU_THEMES } from '../../lib/menuColors';
import { isDriveUnauthorizedError, uploadBlobToCustomFolder, uploadBlobToUserDrive } from '../../lib/googleDrive';
import {
  clearPendingPanitiaDriveItem,
  loadPendingPanitiaDriveQueue,
  markSubmissionsDriveSynced,
} from '../../lib/bankSoalStore';
import { buildRowsExcelBlob, buildTablePdfBlob } from '../../lib/tableExports';
import { resizeStampFileToDataUrl } from '../../lib/kartuPelajarGenerator';
import {
  LOGO_LAMPUNG_DATA_URL,
  LOGO_SMAN2_DATA_URL,
} from '../../lib/kopSuratAssets';
import {
  getTeacherByCode,
  HOMEROOM_CLASSES,
  loadPembagianTugasState,
  SUBJECT_BY_CODE,
  SUBJECT_CODES,
} from '../../lib/pembagianTugasData';
import {
  autoAssignProctorsForSchedules,
  autoNumberCardStudents,
  canonicalExamClassName,
  clearLocalBeritaAcara,
  clearLocalResults,
  deleteLocalBeritaAcara,
  deleteLocalResult,
  formatIndonesianDateFull,
  getClassSortIndex,
  getDayNameFromIso,
  loadExamCommitteeState,
  loadLocalBeritaAcara,
  loadLocalResults,
  pullExamCommitteeFromSupabase,
  pushExamCommitteeToSupabase,
  saveExamCommitteeState,
  subscribeExamCommitteeState,
  todayIso,
  type ExamBeritaAcaraRecord,
  type ExamCommitteeState,
  type ExamResultRecord,
  type ExamScheduleItem,
  type ExamSemester,
} from '../../lib/ujianData';
import {
  buildBeritaAcaraAbsensiGabungPdfBlob,
  buildBeritaAcaraAbsensiGabungWordBlob,
  exportBeritaAcaraAbsensiGabungPdf,
  exportBeritaAcaraAbsensiGabungWord,
  exportJadwalUjianPdf,
  exportJadwalUjianWord,
  exportKartuUjianPdf,
  exportKonsumsiUjianPdf,
  exportKonsumsiUjianWord,
  exportRekapNilaiUjianExcel,
} from '../../lib/ujianExports';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { StatusTerbitSoalPanitiaPanel } from './StatusTerbitSoalPanitiaPanel';

interface KepanitiaanUjianPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
}

type CommitteeTab = 'ketua' | 'sekretaris' | 'konsumsi';

export function KepanitiaanUjianPanel({ user, dbConnected }: KepanitiaanUjianPanelProps) {
  const { isConnected: driveConnected, connect: connectDrive, markUnauthorized } = useGoogleDrive();
  const [subTab, setSubTab] = useState<CommitteeTab>('ketua');
  const [state, setState] = useState<ExamCommitteeState>(() => loadExamCommitteeState());
  const tugasState = useMemo(() => loadPembagianTugasState(), []);
  const teachers = tugasState.teachers;
  const classOptions = useMemo(() => {
    const list = tugasState.homeroomAssignments.map((h) => h.className);
    return list.length > 0 ? list : HOMEROOM_CLASSES;
  }, [tugasState.homeroomAssignments]);

  // Ketua Archives
  const [beritaList, setBeritaList] = useState<ExamBeritaAcaraRecord[]>(() => loadLocalBeritaAcara());
  const [resultList, setResultList] = useState<ExamResultRecord[]>(() => loadLocalResults());
  const [resultSubjectFilter, setResultSubjectFilter] = useState<string>('Semua');
  const [loadingArchives, setLoadingArchives] = useState(false);
  const [uploadingDrive, setUploadingDrive] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearBerita, setConfirmClearBerita] = useState(false);
  const [confirmClearResults, setConfirmClearResults] = useState(false);
  const [deletingArchive, setDeletingArchive] = useState(false);
  const [syncingGradesDrive, setSyncingGradesDrive] = useState(false);
  const [driveSyncedClasses, setDriveSyncedClasses] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('sman2bb_panitia_drive_synced_classes_v1');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [pendingDriveCount, setPendingDriveCount] = useState<number>(() => loadPendingPanitiaDriveQueue().length);

  // Sekretaris: Form Tambah Jadwal
  const [schedForm, setSchedForm] = useState({
    dateIso: todayIso(),
    startTime: '07:30',
    endTime: '09:00',
    subjectCode: 'C',
    roomCode: 'R01',
    className: classOptions[0] || 'X1',
    proctorCode: Math.min(teachers.length, 2),
  });

  // Sekretaris: Kartu Ujian (otomatis & manual terhubung database siswa per kelas)
  const [schoolRoster, setSchoolRoster] = useState<
    Array<{ id: string; fullName: string; className: string; nisn?: string }>
  >([]);
  const [rosterLoaded, setRosterLoaded] = useState(false);
  const [rosterError, setRosterError] = useState<string | null>(null);
  const [rosterSourceLabel, setRosterSourceLabel] = useState<string>('Database Ruang TU');
  const [cardFeedback, setCardFeedback] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);
  const [selectedCardClasses, setSelectedCardClasses] = useState<string[]>([]);
  const [checklistInitialized, setChecklistInitialized] = useState(false);
  const [manualCardName, setManualCardName] = useState('');
  const [manualCardClass, setManualCardClass] = useState(classOptions[0] || 'X1');
  const [cardClassFilter, setCardClassFilter] = useState<string>('Semua');
  const [confirmClearCards, setConfirmClearCards] = useState(false);
  const [loadingRoster, setLoadingRoster] = useState(false);

  // Konsumsi AI
  const [generatingAi, setGeneratingAi] = useState(false);
  const [savingSupabase, setSavingSupabase] = useState(false);
  const [savedKetuaFlash, setSavedKetuaFlash] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'warning' | 'info'; message: string } | null>(null);

  useEffect(() => {
    const unsub = subscribeExamCommitteeState((next) => setState(next));
    void pullExamCommitteeFromSupabase().then((remote) => {
      if (!remote) return;
      setState((prev) => {
        // Jangan timpa daftar kartu yang baru dibuat secara lokal bila remote belum menyimpan/masih kosong
        if (remote.cardStudents.length === 0 && prev.cardStudents.length > 0) {
          return { ...remote, cardStudents: prev.cardStudents };
        }
        return remote;
      });
    });
    return unsub;
  }, []);

  // Otomatis tautkan akun pengguna yang sedang masuk sebagai Ketua Panitia Ujian
  useEffect(() => {
    if (!user) return;
    setState((prev) => {
      if (
        prev.officers.ketuaEmail === user.email &&
        prev.officers.ketuaUserId === user.id &&
        prev.officers.ketuaName === user.fullName
      ) {
        return prev;
      }
      const userFirst = user.fullName.toLowerCase().split(',')[0].trim();
      const matched = teachers.find(
        (t) =>
          (user.nip && t.nip && t.nip.replace(/\s+/g, '') === user.nip.replace(/\s+/g, '')) ||
          t.name.toLowerCase().includes(userFirst),
      );
      const next: ExamCommitteeState = {
        ...prev,
        officers: {
          ...prev.officers,
          ketuaCode: matched?.code || prev.officers.ketuaCode,
          ketuaName: user.fullName,
          ketuaNip: user.nip || matched?.nip || prev.officers.ketuaNip || '-',
          ketuaUserId: user.id,
          ketuaEmail: user.email,
        },
      };
      saveExamCommitteeState(next, { skipRemoteSync: true });
      return next;
    });
  }, [user?.id, user?.email, user?.fullName, user?.nip, teachers]);

  async function refreshArchives() {
    setLoadingArchives(true);
    try {
      const localBa = loadLocalBeritaAcara();
      const localRes = loadLocalResults();
      if (user && dbConnected) {
        const res = await apiFetch<{
          beritaAcara?: ExamBeritaAcaraRecord[];
          results?: ExamResultRecord[];
        }>('/api/exam-committee/submissions');
        const baMap = new Map<string, ExamBeritaAcaraRecord>();
        [...(res.beritaAcara || []), ...localBa].forEach((b) => {
          if (b && b.id && !baMap.has(b.id)) baMap.set(b.id, b);
        });
        const resMap = new Map<string, ExamResultRecord>();
        [...(res.results || []), ...localRes].forEach((r) => {
          if (r && r.id && !resMap.has(r.id)) resMap.set(r.id, r);
        });
        const mergedResults = Array.from(resMap.values());
        setBeritaList(Array.from(baMap.values()));
        setResultList(mergedResults);
        try {
          localStorage.setItem('sman2bb_panitia_results_device_v1', JSON.stringify(mergedResults.slice(0, 500)));
        } catch {
          // ignore quota
        }
      } else {
        setBeritaList(localBa);
        setResultList(localRes);
      }
      setPendingDriveCount(loadPendingPanitiaDriveQueue().length);
    } finally {
      setLoadingArchives(false);
    }
  }

  useEffect(() => {
    void refreshArchives();
  }, [user?.id, dbConnected]);

  async function syncResultsToKetuaDrive(autoTriggered = false) {
    if (syncingGradesDrive || resultList.length === 0) return;
    setSyncingGradesDrive(true);
    try {
      const ok = driveConnected ? true : autoTriggered ? false : await connectDrive();
      if (!ok) {
        if (!autoTriggered) {
          setNotice({
            variant: 'warning',
            message: 'Nilai tetap aman tersimpan di HP Ketua. Hubungkan Google Drive Ketua agar otomatis tersinkron ke folder resmi.',
          });
        }
        return;
      }

      const sem = state.semester === 'Genap' ? 'Genap' : 'Ganjil';
      const yr = state.academicYear || '2026/2027';
      const folderName = `Nilai Ujian Semester ${sem} - Tahun Ajaran ${yr.replace(/\//g, '-')}`;

      const byClass = new Map<string, ExamResultRecord[]>();
      resultList.forEach((r) => {
        const cls = r.className || 'Umum';
        const arr = byClass.get(cls) || [];
        arr.push(r);
        byClass.set(cls, arr);
      });

      const uploadedClasses: string[] = [];
      for (const [cls, rows] of byClass.entries()) {
        const excelRows = rows.map((r, i) => ({
          No: i + 1,
          'No. Ujian': r.examNumber,
          'Nama Siswa': r.studentName,
          Kelas: r.className,
          'Mata Pelajaran': r.subjectName,
          'Guru Mapel': r.teacherName,
          Nilai: r.score,
          'Waktu Kirim': new Date(r.submittedAt).toLocaleString('id-ID'),
        }));
        const excelBlob = buildRowsExcelBlob(`Nilai ${cls}`, excelRows);
        const safeYr = yr.replace(/[^0-9-]/g, '-');
        const excelRes = await uploadBlobToCustomFolder({
          blob: excelBlob,
          fileName: `Rekap_Nilai_${sem}_${cls}_${safeYr}.xlsx`,
          mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          folderName,
          description: `Rekap Excel Nilai Ujian Semester ${sem} Kelas ${cls} (${yr})`,
        });

        const pdfBlob = buildTablePdfBlob({
          title: `Rekap Nilai Ujian Semester ${sem} — Kelas ${cls}`,
          subtitle: `Tahun Ajaran ${yr} · Ketua Panitia: ${user?.fullName || state.officers.ketuaName}`,
          head: ['No', 'No. Ujian', 'Nama Siswa', 'Mata Pelajaran', 'Guru Mapel', 'Nilai'],
          body: rows.map((r, i) => [i + 1, r.examNumber, r.studentName, r.subjectName, r.teacherName, r.score]),
        });
        await uploadBlobToCustomFolder({
          blob: pdfBlob,
          fileName: `Rekap_Nilai_${sem}_${cls}_${safeYr}.pdf`,
          mimeType: 'application/pdf',
          folderName,
          description: `Rekap PDF Nilai Ujian Semester ${sem} Kelas ${cls} (${yr})`,
        });

        clearPendingPanitiaDriveItem(sem, yr, cls);
        const subIds = rows.map((r) => r.id).filter(Boolean);
        await markSubmissionsDriveSynced({
          submissionIds: subIds,
          driveFileUrl: excelRes.webViewLink,
        });
        uploadedClasses.push(cls);
      }

      const merged = Array.from(new Set([...driveSyncedClasses, ...uploadedClasses]));
      setDriveSyncedClasses(merged);
      setPendingDriveCount(loadPendingPanitiaDriveQueue().length);
      try {
        localStorage.setItem('sman2bb_panitia_drive_synced_classes_v1', JSON.stringify(merged));
      } catch {
        // ignore
      }
      setNotice({
        variant: 'success',
        message: `Rekap Excel & PDF untuk ${uploadedClasses.length} kelas otomatis tersimpan di Google Drive Ketua (folder: "${folderName}").`,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      if (!autoTriggered) {
        setNotice({
          variant: 'error',
          message: err instanceof Error ? err.message : 'Gagal menyinkronkan nilai ke Google Drive Ketua.',
        });
      }
    } finally {
      setSyncingGradesDrive(false);
    }
  }

  // Sinkron otomatis ke Google Drive Ketua begitu Drive terhubung & masih ada antrean nilai
  useEffect(() => {
    if (!driveConnected || resultList.length === 0) return;
    if (loadPendingPanitiaDriveQueue().length > 0) {
      void syncResultsToKetuaDrive(true);
    }
  }, [driveConnected, resultList.length]);

  function commit(next: ExamCommitteeState) {
    setState(next);
    saveExamCommitteeState(next);
  }

  async function handleSaveAsKetua() {
    if (!user) {
      setNotice({
        variant: 'warning',
        message: 'Silakan masuk terlebih dahulu agar seluruh data tersimpan pada akun Anda sebagai Ketua.',
      });
      return;
    }
    setSavingSupabase(true);
    setSavedKetuaFlash(null);
    setNotice(null);
    const taggedState: ExamCommitteeState = {
      ...state,
      officers: {
        ...state.officers,
        ketuaUserId: user.id,
        ketuaEmail: user.email,
        ketuaName: user.fullName,
        ketuaNip: user.nip || state.officers.ketuaNip || '-',
      },
      savedAsKetuaAt: new Date().toISOString(),
    };
    commit(taggedState);

    try {
      const res = await apiFetch<{
        saved: boolean;
        savedAt: string;
        ketuaName: string;
        ketuaEmail: string;
        state?: ExamCommitteeState;
        message: string;
      }>('/api/exam-committee/save-as-ketua', {
        method: 'POST',
        body: JSON.stringify({
          state: taggedState,
          beritaAcaraCount: beritaList.length,
          resultCount: resultList.length,
        }),
      });
      if (res.state) {
        setState(res.state);
        saveExamCommitteeState(res.state, { skipRemoteSync: true });
      }
      setSavedKetuaFlash(`Tersimpan pada Ketua: ${res.ketuaName} (${res.ketuaEmail})`);
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      const fallback = await pushExamCommitteeToSupabase(taggedState);
      if (fallback.ok) {
        setSavedKetuaFlash(`Tersimpan pada Ketua: ${user.fullName}`);
        setNotice({ variant: 'success', message: fallback.message });
      } else {
        setNotice({
          variant: fallback.migrationMissing ? 'warning' : 'error',
          message: err instanceof Error ? err.message : fallback.message,
        });
      }
    } finally {
      setSavingSupabase(false);
    }
  }

  async function handleSaveAllArchiveToDriveKetua() {
    setUploadingDrive(true);
    setNotice(null);
    try {
      const ok = driveConnected ? true : await connectDrive();
      if (!ok) {
        setNotice({
          variant: 'warning',
          message: 'Koneksi Google Drive pribadi Ketua diperlukan untuk menyimpan arsip lengkap.',
        });
        return;
      }
      const archiveBlob = new Blob(
        [
          JSON.stringify(
            {
              savedByRole: 'Ketua Panitia Ujian',
              ketuaName: user?.fullName || state.officers.ketuaName,
              ketuaEmail: user?.email || state.officers.ketuaEmail,
              savedAt: new Date().toISOString(),
              committeeState: state,
              beritaAcara: beritaList,
              results: resultList,
            },
            null,
            2,
          ),
        ],
        { type: 'application/json' },
      );
      await uploadBlobToUserDrive({
        blob: archiveBlob,
        fileName: `Arsip_Kepanitiaan_Ujian_Ketua_${state.semester}_${state.academicYear.replace(/[^0-9]/g, '-')}.json`,
        mimeType: 'application/json',
        category: 'dokumen',
        description: `Arsip lengkap Ruang Kepanitiaan Ujian atas nama Ketua ${user?.fullName || state.officers.ketuaName}`,
      });
      setNotice({
        variant: 'success',
        message: `Arsip lengkap Ruang Kepanitiaan Ujian berhasil disimpan ke Google Drive pribadi Ketua (${user?.email || state.officers.ketuaName}).`,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan arsip lengkap ke Google Drive Ketua.',
      });
    } finally {
      setUploadingDrive(false);
    }
  }

  // ---- KETUA ACTIONS ----
  async function handleArchiveBaToDrive(ba: ExamBeritaAcaraRecord) {
    setUploadingDrive(true);
    setNotice(null);
    try {
      const ok = driveConnected ? true : await connectDrive();
      if (!ok) {
        setNotice({ variant: 'warning', message: 'Koneksi Google Drive Ketua diperlukan untuk mengarsipkan file.' });
        return;
      }
      const combinedPdf = buildBeritaAcaraAbsensiGabungPdfBlob(ba);
      const combinedWord = await buildBeritaAcaraAbsensiGabungWordBlob(ba);
      await uploadBlobToUserDrive({
        blob: combinedPdf.blob,
        fileName: combinedPdf.fileName,
        mimeType: 'application/pdf',
        category: 'dokumen',
        description: `Arsip Ketua — Berita Acara & Absensi ${ba.className} (${ba.subjectName}) A4 Landscape + Gunting`,
      });
      await uploadBlobToUserDrive({
        blob: combinedWord.blob,
        fileName: combinedWord.fileName,
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        category: 'dokumen',
        description: `Arsip Ketua — Berita Acara & Absensi ${ba.className} (${ba.subjectName}) Word A4 Landscape`,
      });
      setNotice({
        variant: 'success',
        message: `Berkas gabungan Berita Acara & Absensi Kelas ${ba.className} (${ba.subjectName}) format 1 lembar A4 Landscape berhasil disimpan ke Google Drive Ketua.`,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan arsip ke Google Drive.',
      });
    } finally {
      setUploadingDrive(false);
    }
  }

  async function handleDeleteSubmission(id: string, kind: 'berita' | 'result') {
    setDeletingArchive(true);
    setNotice(null);
    try {
      if (user && dbConnected) {
        await apiFetch(`/api/exam-committee/submission/${encodeURIComponent(id)}`, { method: 'DELETE' });
      }
    } catch {
      // Tetap hapus salinan lokal apabila arsip belum tersimpan di server
    } finally {
      if (kind === 'berita') {
        const next = deleteLocalBeritaAcara(id);
        setBeritaList((prev) => {
          const filtered = prev.filter((x) => x.id !== id);
          return filtered.length < prev.length ? filtered : next;
        });
      } else {
        const next = deleteLocalResult(id);
        setResultList((prev) => {
          const filtered = prev.filter((x) => x.id !== id);
          return filtered.length < prev.length ? filtered : next;
        });
      }
      setConfirmDeleteId(null);
      setDeletingArchive(false);
      setNotice({
        variant: 'info',
        message:
          kind === 'berita'
            ? 'Arsip Berita Acara & Absensi berhasil dihapus.'
            : 'Arsip hasil nilai ujian siswa berhasil dihapus.',
      });
    }
  }

  async function handleClearArchive(kind: 'berita' | 'result') {
    setDeletingArchive(true);
    setNotice(null);
    const docType = kind === 'berita' ? 'exam_berita_acara' : 'exam_result_record';
    try {
      if (user && dbConnected) {
        await apiFetch('/api/exam-committee/submissions/clear', {
          method: 'POST',
          body: JSON.stringify({ docType }),
        });
      }
    } catch {
      // Tetap bersihkan salinan lokal
    } finally {
      if (kind === 'berita') {
        clearLocalBeritaAcara();
        setBeritaList([]);
        setConfirmClearBerita(false);
      } else {
        clearLocalResults();
        setResultList([]);
        setConfirmClearResults(false);
      }
      setDeletingArchive(false);
      setNotice({
        variant: 'info',
        message:
          kind === 'berita'
            ? 'Seluruh arsip Berita Acara & Absensi berhasil dikosongkan.'
            : 'Seluruh arsip hasil nilai ujian berhasil dikosongkan.',
      });
    }
  }

  const filteredResults = useMemo(() => {
    if (resultSubjectFilter === 'Semua') return resultList;
    return resultList.filter((r) => r.subjectName === resultSubjectFilter);
  }, [resultList, resultSubjectFilter]);

  const resultSubjects = useMemo(
    () => Array.from(new Set(resultList.map((r) => r.subjectName))).sort(),
    [resultList],
  );

  // ---- SEKRETARIS: JADWAL ----
  function handleAddSchedule() {
    const subj = SUBJECT_BY_CODE[schedForm.subjectCode];
    const proctor = getTeacherByCode(teachers, schedForm.proctorCode);
    const item: ExamScheduleItem = {
      id: `sched-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      dayName: getDayNameFromIso(schedForm.dateIso),
      dateIso: schedForm.dateIso,
      startTime: schedForm.startTime,
      endTime: schedForm.endTime,
      subjectCode: schedForm.subjectCode,
      subjectName: subj?.name || schedForm.subjectCode,
      roomCode: schedForm.roomCode.trim() || 'R01',
      className: schedForm.className,
      proctorCode: schedForm.proctorCode,
      proctorName: proctor?.name || `Guru Kode ${schedForm.proctorCode}`,
      proctorNip: proctor?.nip || '-',
      semester: state.semester,
      academicYear: state.academicYear,
    };
    commit({ ...state, schedules: [...state.schedules, item] });
    setNotice({
      variant: 'success',
      message: `Jadwal ${item.className} · [${item.subjectCode}] ${item.subjectName} (${item.roomCode}) berhasil ditambahkan & langsung terhubung ke Ruang Pengawas.`,
    });
  }

  function handleAutoAssignProctors() {
    const next = autoAssignProctorsForSchedules(state.schedules, teachers, [1]);
    commit({ ...state, schedules: next });
    setNotice({
      variant: 'success',
      message: 'Kode Pengawas Ujian berhasil diacak merata bebas bentrok (Kepala Sekolah Kode 1 dikecualikan).',
    });
  }

  // ---- SEKRETARIS: KARTU UJIAN (Terhubung langsung ke Database Ruang TU: /api/students) ----
  async function fetchNormalizedSchoolRoster(): Promise<
    Array<{ id: string; fullName: string; className: string; nisn?: string }>
  > {
    type RawStudent = {
      id?: string;
      full_name?: string;
      fullName?: string;
      class_name?: string;
      className?: string;
      nisn?: string | null;
    };

    let rawList: RawStudent[] = [];
    let usedLabel = 'Database Ruang TU (/api/students)';
    let firstErr: unknown = null;

    try {
      const res = await apiFetch<{ data?: RawStudent[] }>('/api/students');
      if (Array.isArray(res.data)) {
        rawList = res.data;
      }
    } catch (err) {
      firstErr = err;
    }

    if (rawList.length === 0) {
      try {
        const resFallback = await apiFetch<{ data?: RawStudent[] }>('/api/exam-committee/students-roster');
        if (Array.isArray(resFallback.data) && resFallback.data.length > 0) {
          rawList = resFallback.data;
          usedLabel = 'Roster Ujian Supabase';
          firstErr = null;
        }
      } catch (errFallback) {
        if (!firstErr) firstErr = errFallback;
      }
    }

    if (rawList.length === 0 && firstErr) {
      const msg =
        firstErr instanceof Error
          ? firstErr.message
          : 'Gagal terhubung ke database siswa Ruang TU.';
      setRosterError(msg);
      throw new Error(msg);
    }

    const seen = new Set<string>();
    const rows: Array<{ id: string; fullName: string; className: string; nisn?: string }> = [];
    for (const s of rawList) {
      const fullName = String(s.full_name || s.fullName || '').trim();
      const className = canonicalExamClassName(String(s.class_name || s.className || ''));
      if (!fullName || !className) continue;
      const key = `${className}|${fullName.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      rows.push({
        id: String(s.id || `stu-${className}-${rows.length + 1}`),
        fullName,
        className,
        nisn: s.nisn ? String(s.nisn) : undefined,
      });
    }
    rows.sort((a, b) => {
      const cDiff = getClassSortIndex(a.className) - getClassSortIndex(b.className);
      if (cDiff !== 0) return cDiff;
      return a.fullName.localeCompare(b.fullName, 'id');
    });
    setSchoolRoster(rows);
    setRosterLoaded(true);
    setRosterError(null);
    setRosterSourceLabel(usedLabel);
    return rows;
  }

  // Muat daftar siswa Ruang TU otomatis saat membuka tab Sekretaris; bila daftar kartu masih kosong, otomatis susun siap cetak
  useEffect(() => {
    if (subTab !== 'sekretaris' || !user || rosterLoaded) return;
    let cancelled = false;
    setLoadingRoster(true);
    void fetchNormalizedSchoolRoster()
      .then((rows) => {
        if (cancelled) return;
        if (rows.length > 0) {
          const allClasses = Array.from(
            new Set([...classOptions, ...rows.map((s) => s.className)]),
          ).sort((a, b) => getClassSortIndex(a) - getClassSortIndex(b));
          setSelectedCardClasses((prev) => (prev.length > 0 ? prev : allClasses));
          setChecklistInitialized(true);
          if (state.cardStudents.length === 0) {
            const numbered = autoNumberCardStudents(rows, state.cardPrefix, state.rooms, 36);
            commit({ ...state, cardStudents: numbered });
            const classCount = new Set(numbered.map((s) => s.className)).size;
            setCardFeedback({
              variant: 'success',
              message: `Otomatis terhubung ke Database Ruang TU: ${numbered.length} peserta dari ${classCount} kelas siap cetak (${Math.ceil(numbered.length / 8)} lembar A4).`,
            });
          }
        } else {
          setCardFeedback({
            variant: 'info',
            message: 'Database siswa di Ruang TU saat ini masih kosong. Pastikan data siswa sudah diisi/diimpor di menu Tata Usaha → Data Siswa.',
          });
        }
      })
      .catch((err) => {
        if (cancelled) return;
        const msg =
          err instanceof Error
            ? err.message
            : 'Tidak dapat mengambil data siswa dari Database Ruang TU.';
        setRosterError(msg);
        setCardFeedback({ variant: 'error', message: msg });
      })
      .finally(() => {
        if (!cancelled) setLoadingRoster(false);
      });
    return () => {
      cancelled = true;
    };
  }, [subTab, user?.id, rosterLoaded]);

  const cardClassOptions = useMemo(() => {
    const set = new Set<string>(classOptions);
    schoolRoster.forEach((s) => set.add(s.className));
    state.cardStudents.forEach((s) => set.add(canonicalExamClassName(s.className)));
    return Array.from(set).sort((a, b) => getClassSortIndex(a) - getClassSortIndex(b));
  }, [classOptions, schoolRoster, state.cardStudents]);

  const rosterCountByClass = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of schoolRoster) {
      const cls = canonicalExamClassName(s.className);
      map.set(cls, (map.get(cls) || 0) + 1);
    }
    return map;
  }, [schoolRoster]);

  // Inisialisasi checklist: otomatis mencentang seluruh kelas yang tersedia sekali saat awal
  useEffect(() => {
    if (checklistInitialized || cardClassOptions.length === 0) return;
    setSelectedCardClasses(cardClassOptions);
    setChecklistInitialized(true);
  }, [cardClassOptions, checklistInitialized]);

  const rosterForManualClass = useMemo(() => {
    const target = canonicalExamClassName(manualCardClass);
    return schoolRoster.filter((s) => canonicalExamClassName(s.className) === target);
  }, [schoolRoster, manualCardClass]);

  const existingCardKeys = useMemo(() => {
    return new Set(
      state.cardStudents.map(
        (s) => `${canonicalExamClassName(s.className)}|${s.fullName.trim().toLowerCase()}`,
      ),
    );
  }, [state.cardStudents]);

  const cardSummaryByClass = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of state.cardStudents) {
      const cls = canonicalExamClassName(s.className);
      map.set(cls, (map.get(cls) || 0) + 1);
    }
    return Array.from(map.entries())
      .sort(([a], [b]) => getClassSortIndex(a) - getClassSortIndex(b))
      .map(([className, count]) => ({ className, count }));
  }, [state.cardStudents]);

  const filteredCardStudents = useMemo(() => {
    if (cardClassFilter === 'Semua') return state.cardStudents;
    const target = canonicalExamClassName(cardClassFilter);
    return state.cardStudents.filter(
      (s) => canonicalExamClassName(s.className) === target,
    );
  }, [state.cardStudents, cardClassFilter]);

  function applyCardsForClasses(
    targetClasses: string[],
    rosterSource: Array<{ id: string; fullName: string; className: string; nisn?: string }>,
    options?: { showNotice?: boolean; preserveManual?: boolean },
  ) {
    const allowedSet = new Set(targetClasses.map((c) => canonicalExamClassName(c)));
    const fromRoster = rosterSource.filter((s) =>
      allowedSet.has(canonicalExamClassName(s.className)),
    );
    const preservedManual =
      options?.preserveManual === false
        ? []
        : state.cardStudents
            .filter((s) => s.isManual && allowedSet.has(canonicalExamClassName(s.className)))
            .map((s) => ({
              id: s.id,
              fullName: s.fullName,
              className: canonicalExamClassName(s.className),
              nisn: s.nisn,
              isManual: true,
            }));

    const dedup = new Map<
      string,
      { id?: string; fullName: string; className: string; nisn?: string; isManual?: boolean }
    >();
    [...fromRoster, ...preservedManual].forEach((s) => {
      const key = `${canonicalExamClassName(s.className)}|${s.fullName.trim().toLowerCase()}`;
      if (!dedup.has(key)) dedup.set(key, s);
    });

    const combined = Array.from(dedup.values());
    const numbered = autoNumberCardStudents(combined, state.cardPrefix, state.rooms, 36);
    commit({ ...state, cardStudents: numbered });
    setCardClassFilter('Semua');

    if (options?.showNotice) {
      if (allowedSet.size === 0) {
        const msg = 'Tidak ada kelas yang dicentang. Daftar kartu dikosongkan.';
        setNotice({ variant: 'info', message: msg });
        setCardFeedback({ variant: 'info', message: msg });
      } else if (numbered.length === 0) {
        const msg = `Belum ada data siswa pada ${allowedSet.size} kelas yang dicentang di Database Ruang TU. Tambahkan siswa di menu Tata Usaha atau gunakan input manual di bawah.`;
        setNotice({ variant: 'info', message: msg });
        setCardFeedback({ variant: 'info', message: msg });
      } else {
        const classCount = new Set(numbered.map((s) => s.className)).size;
        const sheetCount = Math.ceil(numbered.length / 8);
        const msg = `Kartu ujian siap cetak otomatis dibuat dari Database Ruang TU: ${numbered.length} peserta dari ${classCount} kelas terpilih (no. ${numbered[0].examNumber}–${numbered[numbered.length - 1].examNumber}, sekitar ${sheetCount} lembar A4).`;
        setNotice({ variant: 'success', message: msg });
        setCardFeedback({ variant: 'success', message: msg });
      }
    }
  }

  function handleToggleCardClass(cls: string) {
    const norm = canonicalExamClassName(cls);
    const next = selectedCardClasses.includes(norm)
      ? selectedCardClasses.filter((c) => c !== norm)
      : [...selectedCardClasses, norm].sort((a, b) => getClassSortIndex(a) - getClassSortIndex(b));
    setSelectedCardClasses(next);
    if (rosterLoaded) {
      applyCardsForClasses(next, schoolRoster, { showNotice: true, preserveManual: true });
    }
  }

  function handleQuickSelectCardClasses(mode: 'all' | 'X' | 'XI' | 'XII' | 'none') {
    let next: string[] = [];
    if (mode === 'all') {
      next = [...cardClassOptions];
    } else if (mode === 'X') {
      next = cardClassOptions.filter((c) => c.startsWith('X') && !c.startsWith('XI'));
    } else if (mode === 'XI') {
      next = cardClassOptions.filter((c) => c.startsWith('XI') && !c.startsWith('XII'));
    } else if (mode === 'XII') {
      next = cardClassOptions.filter((c) => c.startsWith('XII'));
    }
    setSelectedCardClasses(next);
    if (rosterLoaded) {
      applyCardsForClasses(next, schoolRoster, { showNotice: true, preserveManual: true });
    } else if (mode !== 'none' && user) {
      void handleGenerateCardsForSelectedClasses(mode === 'all', next);
    }
  }

  async function handleGenerateCardsForSelectedClasses(forceAll = false, explicitClasses?: string[]) {
    if (!user) {
      const msg = 'Silakan masuk akun guru/TU/panitia terlebih dahulu untuk menarik database siswa dari Ruang TU.';
      setNotice({ variant: 'warning', message: msg });
      setCardFeedback({ variant: 'warning', message: msg });
      return;
    }
    setLoadingRoster(true);
    setNotice(null);
    setCardFeedback(null);
    setRosterError(null);
    try {
      const rows = await fetchNormalizedSchoolRoster();
      if (rows.length === 0) {
        const msg = 'Database siswa di Ruang TU masih kosong. Tambahkan/impor data siswa di menu Tata Usaha → Data Siswa terlebih dahulu, atau gunakan input manual di bawah.';
        setNotice({ variant: 'info', message: msg });
        setCardFeedback({ variant: 'info', message: msg });
        return;
      }
      const allClasses = Array.from(
        new Set([...cardClassOptions, ...rows.map((s) => s.className)]),
      ).sort((a, b) => getClassSortIndex(a) - getClassSortIndex(b));
      const requested = explicitClasses ?? selectedCardClasses;
      const targetClasses = forceAll
        ? allClasses
        : requested.length > 0
          ? requested
          : allClasses;
      setSelectedCardClasses(targetClasses);
      setChecklistInitialized(true);
      applyCardsForClasses(targetClasses, rows, {
        showNotice: true,
        preserveManual: !forceAll,
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Gagal menarik database siswa dari Ruang TU.';
      setRosterError(msg);
      setNotice({ variant: 'error', message: msg });
      setCardFeedback({ variant: 'error', message: msg });
    } finally {
      setLoadingRoster(false);
    }
  }

  function handleAddWholeClassToCards(targetClass: string) {
    const normClass = canonicalExamClassName(targetClass);
    const candidates = schoolRoster.filter((s) => canonicalExamClassName(s.className) === normClass);
    if (candidates.length === 0) {
      setNotice({
        variant: 'info',
        message: `Belum ada data siswa di database untuk Kelas ${normClass}. Anda tetap dapat menambahkan nama secara manual.`,
      });
      return;
    }
    const existingKeys = new Set(
      state.cardStudents.map(
        (s) => `${canonicalExamClassName(s.className)}|${s.fullName.trim().toLowerCase()}`,
      ),
    );
    const newOnes = candidates.filter(
      (s) => !existingKeys.has(`${normClass}|${s.fullName.trim().toLowerCase()}`),
    );
    if (newOnes.length === 0) {
      setNotice({
        variant: 'info',
        message: `Seluruh siswa Kelas ${normClass} (${candidates.length} siswa) sudah masuk dalam daftar kartu ujian.`,
      });
      return;
    }
    const raw = [
      ...state.cardStudents.map((s) => ({
        id: s.id,
        fullName: s.fullName,
        className: s.className,
        nisn: s.nisn,
        isManual: s.isManual,
      })),
      ...newOnes.map((s) => ({
        id: s.id,
        fullName: s.fullName,
        className: normClass,
        nisn: s.nisn,
      })),
    ];
    const renumbered = autoNumberCardStudents(raw, state.cardPrefix, state.rooms, 36);
    commit({ ...state, cardStudents: renumbered });
    setCardClassFilter(normClass);
    setNotice({
      variant: 'success',
      message: `Berhasil menambahkan ${newOnes.length} siswa Kelas ${normClass}. Total peserta siap cetak sekarang ${renumbered.length} kartu.`,
    });
  }

  function handleAddManualCardStudent(overrideStudent?: { id?: string; fullName: string; nisn?: string }) {
    const cleanName = (overrideStudent?.fullName ?? manualCardName).trim();
    if (!cleanName) return;
    const normClass = canonicalExamClassName(manualCardClass);
    const matchedFromDb =
      overrideStudent ||
      rosterForManualClass.find((s) => s.fullName.toLowerCase() === cleanName.toLowerCase());
    const dupKey = `${normClass}|${cleanName.toLowerCase()}`;
    if (existingCardKeys.has(dupKey)) {
      setNotice({
        variant: 'warning',
        message: `${cleanName} (Kelas ${normClass}) sudah ada dalam daftar kartu ujian siap cetak.`,
      });
      return;
    }
    const raw = [
      ...state.cardStudents.map((s) => ({
        id: s.id,
        fullName: s.fullName,
        className: s.className,
        nisn: s.nisn,
        isManual: s.isManual,
      })),
      {
        id: matchedFromDb?.id,
        fullName: matchedFromDb?.fullName || cleanName,
        className: normClass,
        nisn: matchedFromDb?.nisn,
        isManual: !matchedFromDb,
      },
    ];
    const renumbered = autoNumberCardStudents(raw, state.cardPrefix, state.rooms, 36);
    commit({ ...state, cardStudents: renumbered });
    setManualCardName('');
    setNotice({
      variant: 'success',
      message: `${matchedFromDb ? 'Siswa terhubung database' : 'Peserta manual'} ${cleanName} (Kelas ${normClass}) ditambahkan. Total siap cetak: ${renumbered.length} kartu.`,
    });
  }

  function handleRenumberPrefix(newPrefix: string) {
    const raw = state.cardStudents.map((s) => ({
      id: s.id,
      fullName: s.fullName,
      className: s.className,
      nisn: s.nisn,
      isManual: s.isManual,
    }));
    const renumbered = autoNumberCardStudents(raw, newPrefix, state.rooms, 36);
    commit({ ...state, cardPrefix: newPrefix, cardStudents: renumbered });
  }

  // ---- KONSUMSI AI ----
  const estTotalBudget =
    state.konsumsi.committeeCount * state.konsumsi.daysCount * state.konsumsi.budgetPerPersonDay;

  async function handleGenerateKonsumsiAi() {
    setGeneratingAi(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ content: string }>('/api/ai/generate', {
        method: 'POST',
        body: JSON.stringify({
          taskType: 'dokumen_waka',
          prompt: `Susun rencana lengkap Bagian Konsumsi Panitia Ujian (${state.examTitle} ${state.semester} T.P. ${state.academicYear}) di SMAN 2 Buay Bahuga.\nJumlah panitia & pengawas: ${state.konsumsi.committeeCount} orang.\nDurasi: ${state.konsumsi.daysCount} hari (${state.konsumsi.sessionsPerDay} sesi/hari).\nAnggaran per orang per hari: Rp ${state.konsumsi.budgetPerPersonDay.toLocaleString('id-ID')} (Total Estimasi: Rp ${estTotalBudget.toLocaleString('id-ID')}).\nPreferensi menu: ${state.konsumsi.menuPreference}.\nCatatan tambahan: ${state.konsumsi.notes}.\n\nBuat rapi berisi: 1) Jadwal variasi menu harian (snack & makan siang), 2) Rincian RAB konsumsi & air mineral cadangan, 3) Checklist distribusi & tips hemat.`,
        }),
      });
      const content = (res.content || '').trim();
      if (content) {
        commit({
          ...state,
          konsumsi: { ...state.konsumsi, aiPlanText: content, updatedAt: new Date().toISOString() },
        });
        setNotice({
          variant: 'success',
          message: 'Rencana menu dan RAB konsumsi berhasil disusun dengan bantuan AI.',
        });
      }
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyusun rencana konsumsi AI.',
      });
    } finally {
      setGeneratingAi(false);
    }
  }

  const previewCard = state.cardStudents[0] || {
    id: 'preview',
    examNumber: `${state.cardPrefix}001`,
    fullName: 'CONTOH NAMA PESERTA',
    className: 'X1',
    roomCode: 'R01',
  };

  return (
    <div className="space-y-4">
      {/* Header Utama */}
      <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Ruang Kepanitiaan Ujian — SMAN 2 Buay Bahuga
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              {state.examTitle} · Semester {state.semester} · T.P. {state.academicYear} · Ketua:{' '}
              <strong>{user?.fullName || state.officers.ketuaName}</strong>
              {(user?.email || state.officers.ketuaEmail) && (
                <span> ({user?.email || state.officers.ketuaEmail})</span>
              )}
            </p>
            {savedKetuaFlash && (
              <p className="mt-1 text-[11px] font-semibold text-emerald-700 animate-pulse">
                {savedKetuaFlash}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={state.semester}
              onChange={(e) => commit({ ...state, semester: e.target.value as ExamSemester })}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900"
            >
              <option value="Ganjil">Semester Ganjil</option>
              <option value="Genap">Semester Genap</option>
            </select>
            <button
              type="button"
              onClick={() => void handleSaveAsKetua()}
              disabled={savingSupabase}
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50 cursor-pointer"
            >
              {savingSupabase ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Database className="h-3.5 w-3.5" />}
              <span>Simpan sebagai Ketua</span>
            </button>
            <button
              type="button"
              onClick={() => void handleSaveAllArchiveToDriveKetua()}
              disabled={uploadingDrive}
              className="inline-flex items-center gap-1.5 rounded-md border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-50 cursor-pointer"
            >
              {uploadingDrive ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CloudUpload className="h-3.5 w-3.5" />}
              <span>Arsip Drive Ketua</span>
            </button>
          </div>
        </div>

        {/* Sub-tab Navigasi */}
        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
          {[
            { id: 'ketua' as const, label: 'Ketua Panitia (Arsip & Nilai)', icon: Users, theme: MENU_THEMES.indigo },
            { id: 'sekretaris' as const, label: 'Sekretaris (Jadwal & Kartu Ujian)', icon: CreditCard, theme: MENU_THEMES.teal },
            { id: 'konsumsi' as const, label: 'Pelaksana Konsumsi (AI)', icon: Utensils, theme: MENU_THEMES.orange },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSubTab(t.id);
                  setNotice(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  subTab === t.id ? t.theme.active : t.theme.inactive
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* ================= SUB-TAB 1: KETUA PANITIA ================= */}
      {subTab === 'ketua' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Nama Ketua Panitia (dari Kode Guru)</label>
              <select
                value={state.officers.ketuaCode}
                onChange={(e) => {
                  const code = Number(e.target.value);
                  const t = getTeacherByCode(teachers, code);
                  if (!t) return;
                  commit({
                    ...state,
                    officers: { ...state.officers, ketuaCode: code, ketuaName: t.name, ketuaNip: t.nip || '-' },
                  });
                }}
                className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
              >
                {teachers.map((t) => (
                  <option key={t.code} value={t.code}>{t.code}. {t.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Judul Kegiatan Ujian</label>
              <input
                value={state.examTitle}
                onChange={(e) => commit({ ...state, examTitle: e.target.value })}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
            <div className="flex items-end">
              <button
                type="button"
                onClick={() => void refreshArchives()}
                disabled={loadingArchives}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-1.5 font-semibold text-white hover:bg-navy-800 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingArchives ? 'animate-spin' : ''}`} />
                <span>Segarkan Arsip Masuk</span>
              </button>
            </div>
          </div>

          {/* Pantauan Status Penerbitan Soal Ujian Semester (Terhubung Bank Soal Guru) */}
          <StatusTerbitSoalPanitiaPanel defaultSemester={state.semester} />

          {/* Arsip Berita Acara & Absensi */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-bold text-navy-900 uppercase tracking-wide">
                  Arsip Berita Acara &amp; Absensi Masuk ({beritaList.length} dokumen)
                </h4>
                <span className="text-[11px] text-slate-500">Terkirim otomatis dari Ruang Pengawas Ujian</span>
              </div>
              {beritaList.length > 0 && (
                <div className="flex items-center gap-1.5">
                  {confirmClearBerita ? (
                    <>
                      <span className="text-[11px] font-semibold text-red-700">Hapus semua?</span>
                      <button
                        type="button"
                        disabled={deletingArchive}
                        onClick={() => void handleClearArchive('berita')}
                        className="rounded bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-red-700 disabled:opacity-50 cursor-pointer"
                      >
                        Ya, Hapus
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearBerita(false)}
                        className="rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        Batal
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmClearBerita(true)}
                      className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Hapus Semua Arsip</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {beritaList.length === 0 ? (
              <p className="rounded border border-dashed border-slate-200 bg-slate-50 py-6 text-center text-slate-500">
                Belum ada Berita Acara yang dikirim pengawas. Buka tab <strong>Pengawas Ujian</strong> → klik <strong>Kirim ke Kepanitiaan Ujian</strong>.
              </p>
            ) : (
              <div className="overflow-x-auto rounded border border-slate-200">
                <table className="w-full min-w-[700px] border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-left text-slate-700">
                      <th className="border-b border-slate-200 px-3 py-2">Kelas / Ruang</th>
                      <th className="border-b border-slate-200 px-3 py-2">Mata Pelajaran</th>
                      <th className="border-b border-slate-200 px-3 py-2">Pengawas</th>
                      <th className="border-b border-slate-200 px-3 py-2">Hadir / Token</th>
                      <th className="border-b border-slate-200 px-3 py-2 text-right">Bukti Fisik, Drive &amp; Hapus</th>
                    </tr>
                  </thead>
                  <tbody>
                    {beritaList.map((ba) => (
                      <tr key={ba.id} className="hover:bg-slate-50 border-b border-slate-100">
                        <td className="px-3 py-2 font-semibold text-navy-900">
                          {ba.className} · {ba.roomCode}
                          <div className="text-[10px] font-normal text-slate-500">{ba.dayName}, {ba.dateIso}</div>
                        </td>
                        <td className="px-3 py-2">{ba.subjectName}</td>
                        <td className="px-3 py-2">{ba.proctorName}</td>
                        <td className="px-3 py-2 font-mono">
                          {ba.presentCount}/{ba.totalStudents} · {ba.tokenIssuedCount}x token
                        </td>
                        <td className="px-3 py-2 text-right">
                          <div className="inline-flex flex-wrap justify-end items-center gap-1">
                            <button type="button" onClick={() => exportBeritaAcaraAbsensiGabungPdf(ba)} className="rounded border border-indigo-300 bg-indigo-50 px-2 py-1 text-[11px] font-semibold text-indigo-900 hover:bg-indigo-100 cursor-pointer">BA+Absensi PDF (A4)</button>
                            <button type="button" onClick={() => void exportBeritaAcaraAbsensiGabungWord(ba)} className="rounded border border-violet-300 bg-violet-50 px-2 py-1 text-[11px] font-semibold text-violet-900 hover:bg-violet-100 cursor-pointer">BA+Absensi Word (A4)</button>
                            <button
                              type="button"
                              disabled={uploadingDrive}
                              onClick={() => void handleArchiveBaToDrive(ba)}
                              className="inline-flex items-center gap-1 rounded border border-sky-300 bg-sky-50 px-2 py-1 text-[11px] font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer"
                            >
                              <CloudUpload className="h-3 w-3" />
                              <span>Drive</span>
                            </button>
                            {confirmDeleteId === ba.id ? (
                              <>
                                <button
                                  type="button"
                                  disabled={deletingArchive}
                                  onClick={() => void handleDeleteSubmission(ba.id, 'berita')}
                                  className="rounded bg-red-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-red-700 cursor-pointer"
                                >
                                  Hapus
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                                >
                                  Batal
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(ba.id)}
                                className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                                title="Hapus arsip berita acara ini"
                              >
                                <Trash2 className="h-3 w-3" />
                                <span>Hapus</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Arsip Hasil Ujian otomatis per Guru Mapel */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1">
                <h4 className="font-bold text-navy-900 uppercase tracking-wide">
                  Arsip Hasil Nilai Ujian — Terhubung Guru Mapel ({filteredResults.length})
                </h4>
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                  <span className="rounded bg-sky-100 px-2 py-0.5 text-sky-800">
                    Tersimpan di HP Ketua
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 ${
                      driveConnected && pendingDriveCount === 0 && driveSyncedClasses.length > 0
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {driveConnected
                      ? pendingDriveCount > 0
                        ? `${pendingDriveCount} Antrean Drive`
                        : driveSyncedClasses.length > 0
                          ? `Tersimpan di Drive (${driveSyncedClasses.length} Kelas)`
                          : 'Siap Sinkron Drive'
                      : 'Menunggu Koneksi Drive Ketua'}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={resultSubjectFilter}
                  onChange={(e) => setResultSubjectFilter(e.target.value)}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs"
                >
                  <option value="Semua">Semua Mata Pelajaran</option>
                  {resultSubjects.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button
                  type="button"
                  onClick={() => void syncResultsToKetuaDrive(false)}
                  disabled={syncingGradesDrive || resultList.length === 0}
                  className="inline-flex items-center gap-1 rounded border border-violet-300 bg-violet-50 px-2.5 py-1 font-semibold text-violet-800 hover:bg-violet-100 disabled:opacity-50 cursor-pointer"
                >
                  {syncingGradesDrive ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CloudUpload className="h-3.5 w-3.5" />}
                  <span>{syncingGradesDrive ? 'Menyinkron...' : 'Sinkronkan Nilai ke Drive Ketua'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => exportRekapNilaiUjianExcel(filteredResults, resultSubjectFilter)}
                  disabled={filteredResults.length === 0}
                  className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 cursor-pointer"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  <span>Unduh Excel</span>
                </button>
                {resultList.length > 0 && (
                  confirmClearResults ? (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        disabled={deletingArchive}
                        onClick={() => void handleClearArchive('result')}
                        className="rounded bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-red-700 disabled:opacity-50 cursor-pointer"
                      >
                        Ya, Hapus Semua
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearResults(false)}
                        className="rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmClearResults(true)}
                      className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2.5 py-1 font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Hapus Semua</span>
                    </button>
                  )
                )}
              </div>
            </div>

            {filteredResults.length === 0 ? (
              <p className="rounded border border-dashed border-slate-200 bg-slate-50 py-5 text-center text-slate-500">
                Belum ada hasil nilai ujian siswa masuk. Nilai otomatis muncul saat siswa menyelesaikan ujian di Ruang Ujian Semester.
              </p>
            ) : (
              <div className="overflow-x-auto rounded border border-slate-200">
                <table className="w-full min-w-[680px] border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-left text-slate-700">
                      <th className="border-b border-slate-200 px-3 py-2">No. Ujian</th>
                      <th className="border-b border-slate-200 px-3 py-2">Nama Siswa</th>
                      <th className="border-b border-slate-200 px-3 py-2">Kelas</th>
                      <th className="border-b border-slate-200 px-3 py-2">Mapel / Guru Mapel</th>
                      <th className="border-b border-slate-200 px-3 py-2 text-center">Nilai</th>
                      <th className="border-b border-slate-200 px-3 py-2 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredResults.map((r) => (
                      <tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="px-3 py-2 font-mono text-[11px]">{r.examNumber}</td>
                        <td className="px-3 py-2 font-medium text-navy-900">{r.studentName}</td>
                        <td className="px-3 py-2">{r.className}</td>
                        <td className="px-3 py-2">
                          <div>{r.subjectName}</div>
                          <div className="text-[10px] text-slate-500">Guru: {r.teacherName}</div>
                        </td>
                        <td className="px-3 py-2 text-center font-mono font-bold text-navy-900">{r.score}</td>
                        <td className="px-3 py-2 text-right">
                          {confirmDeleteId === r.id ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                disabled={deletingArchive}
                                onClick={() => void handleDeleteSubmission(r.id, 'result')}
                                className="rounded bg-red-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-red-700 cursor-pointer"
                              >
                                Hapus
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(r.id)}
                              className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                              title="Hapus arsip nilai ini"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Hapus</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= SUB-TAB 2: SEKRETARIS ================= */}
      {subTab === 'sekretaris' && (
        <div className="space-y-4">
          {/* Identitas Sekretaris */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Nama Sekretaris Panitia</label>
              <select
                value={state.officers.sekretarisCode}
                onChange={(e) => {
                  const code = Number(e.target.value);
                  const t = getTeacherByCode(teachers, code);
                  if (!t) return;
                  commit({
                    ...state,
                    officers: { ...state.officers, sekretarisCode: code, sekretarisName: t.name, sekretarisNip: t.nip || '-' },
                  });
                }}
                className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
              >
                {teachers.map((t) => (
                  <option key={t.code} value={t.code}>{t.code}. {t.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Tahun Pelajaran</label>
              <input
                value={state.academicYear}
                onChange={(e) => commit({ ...state, academicYear: e.target.value })}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Tanggal Surat / Kartu Ujian</label>
              <input
                type="date"
                value={state.cardDateIso}
                onChange={(e) => commit({ ...state, cardDateIso: e.target.value })}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
          </div>

          {/* 1. Jadwal Ujian & Jadwal Pengawas (Kode Guru & Kode Mapel) */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-bold text-navy-900 uppercase tracking-wide">
                  1. Jadwal Ujian Mata Pelajaran &amp; Pengawas (Pakai Kode Guru 1–{teachers.length} &amp; Kode Mapel A–W)
                </h4>
                <p className="text-[11px] text-slate-500">
                  Otomatis mengisi Ruang, Hari/Tanggal, Jam, Kelas &amp; Mapel di Ruang Pengawas Ujian.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={handleAutoAssignProctors}
                  className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  <span>Acak Pengawas</span>
                </button>
                <button
                  type="button"
                  onClick={() => void exportJadwalUjianPdf(state)}
                  className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>PDF Jadwal</span>
                </button>
                <button
                  type="button"
                  onClick={() => void exportJadwalUjianWord(state)}
                  className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Word Jadwal</span>
                </button>
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-7 rounded-md border border-slate-200 bg-slate-50 p-3">
              <div>
                <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">Tanggal</label>
                <input type="date" value={schedForm.dateIso} onChange={(e) => setSchedForm({ ...schedForm, dateIso: e.target.value })} className="w-full rounded border border-slate-300 bg-white px-2 py-1" />
              </div>
              <div>
                <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">Mulai</label>
                <input type="time" value={schedForm.startTime} onChange={(e) => setSchedForm({ ...schedForm, startTime: e.target.value })} className="w-full rounded border border-slate-300 bg-white px-2 py-1" />
              </div>
              <div>
                <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">Selesai</label>
                <input type="time" value={schedForm.endTime} onChange={(e) => setSchedForm({ ...schedForm, endTime: e.target.value })} className="w-full rounded border border-slate-300 bg-white px-2 py-1" />
              </div>
              <div>
                <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">Kode Mapel</label>
                <select value={schedForm.subjectCode} onChange={(e) => setSchedForm({ ...schedForm, subjectCode: e.target.value })} className="w-full rounded border border-slate-300 bg-white px-2 py-1">
                  {SUBJECT_CODES.map((subj) => (
                    <option key={subj.code} value={subj.code}>{subj.code} - {subj.shortName || subj.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">Ruang / Kelas</label>
                <div className="flex gap-1">
                  <input value={schedForm.roomCode} onChange={(e) => setSchedForm({ ...schedForm, roomCode: e.target.value })} className="w-1/2 rounded border border-slate-300 bg-white px-1.5 py-1" />
                  <select value={schedForm.className} onChange={(e) => setSchedForm({ ...schedForm, className: e.target.value })} className="w-1/2 rounded border border-slate-300 bg-white px-1 py-1">
                    {classOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-0.5 block text-[11px] font-semibold text-slate-600">Kode Pengawas</label>
                <select value={schedForm.proctorCode} onChange={(e) => setSchedForm({ ...schedForm, proctorCode: Number(e.target.value) })} className="w-full rounded border border-slate-300 bg-white px-1.5 py-1">
                  {teachers.map((t) => (
                    <option key={t.code} value={t.code}>{t.code}. {t.name.split(',')[0]}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleAddSchedule}
                  className="w-full inline-flex items-center justify-center gap-1 rounded bg-navy-900 px-3 py-1.5 font-semibold text-white hover:bg-navy-800 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200">
              <table className="w-full min-w-[660px] border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-left text-slate-700">
                    <th className="border-b border-slate-200 px-3 py-2">Hari / Tanggal</th>
                    <th className="border-b border-slate-200 px-3 py-2">Pukul</th>
                    <th className="border-b border-slate-200 px-3 py-2">Mapel (Kode)</th>
                    <th className="border-b border-slate-200 px-3 py-2">Ruang / Kelas</th>
                    <th className="border-b border-slate-200 px-3 py-2">Pengawas (Kode)</th>
                    <th className="border-b border-slate-200 px-2 py-2 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {state.schedules.map((s) => (
                    <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-3 py-1.5">{s.dayName}, {formatIndonesianDateFull(s.dateIso)}</td>
                      <td className="px-3 py-1.5 font-mono">{s.startTime}–{s.endTime}</td>
                      <td className="px-3 py-1.5"><span className="font-mono font-bold text-navy-900">[{s.subjectCode}]</span> {s.subjectName}</td>
                      <td className="px-3 py-1.5 font-semibold">{s.roomCode} · {s.className}</td>
                      <td className="px-3 py-1.5"><span className="font-mono font-bold text-sky-800">[{s.proctorCode}]</span> {s.proctorName}</td>
                      <td className="px-2 py-1.5 text-center">
                        <button
                          type="button"
                          onClick={() => commit({ ...state, schedules: state.schedules.filter((x) => x.id !== s.id) })}
                          className="text-red-600 hover:text-red-800 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2. Generator Kartu Ujian Ukuran Kartu Pelajar (85.6 × 54 mm) */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-4 text-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="font-bold text-navy-900 uppercase tracking-wide">
                  2. Generator Kartu Ujian (Ukuran Kartu Pelajar 85,6 × 54 mm · Stempel &amp; TTD Kepala Sekolah)
                </h4>
                <p className="text-[11px] text-slate-500">
                  Format nomor urut berlanjut otomatis mulai dari kelas X1 sampai kelas XII10 (contoh: <strong>{state.cardPrefix}001</strong>). Dicetak 8 kartu/lembar A4 siap gunting.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => void handleGenerateCardsForSelectedClasses(false)}
                  disabled={loadingRoster || selectedCardClasses.length === 0}
                  className="inline-flex items-center gap-1 rounded bg-navy-900 px-3 py-1.5 font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
                >
                  {loadingRoster ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Users className="h-3.5 w-3.5" />}
                  <span>
                    Buat Kartu Otomatis ({selectedCardClasses.length === cardClassOptions.length ? 'Semua Kelas' : `${selectedCardClasses.length} Kelas`})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleGenerateCardsForSelectedClasses(true)}
                  disabled={loadingRoster}
                  className="inline-flex items-center gap-1 rounded border border-sky-300 bg-sky-50 px-3 py-1.5 font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-50 cursor-pointer"
                >
                  <span>Tarik Semua X1–XII10</span>
                </button>
                <button
                  type="button"
                  onClick={() => void exportKartuUjianPdf(state)}
                  disabled={state.cardStudents.length === 0}
                  className="inline-flex items-center gap-1 rounded bg-emerald-700 px-3 py-1.5 font-bold text-white hover:bg-emerald-800 disabled:opacity-50 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>
                    Unduh PDF Siap Cetak ({state.cardStudents.length} · {Math.ceil(state.cardStudents.length / 8)} lbr)
                  </span>
                </button>
              </div>
            </div>

            {/* Status Koneksi Database Ruang TU & Pesan Langsung */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-[11px]">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-block h-2.5 w-2.5 rounded-full ${
                    loadingRoster
                      ? 'bg-amber-500 animate-pulse'
                      : rosterError
                        ? 'bg-red-600'
                        : schoolRoster.length > 0
                          ? 'bg-emerald-600'
                          : 'bg-slate-400'
                  }`}
                />
                <span className="font-semibold text-navy-900">
                  {loadingRoster
                    ? 'Menghubungkan ke Database Ruang TU...'
                    : rosterError
                      ? `Gagal terhubung ke Database Ruang TU: ${rosterError}`
                      : schoolRoster.length > 0
                        ? `Terhubung ke ${rosterSourceLabel}: ${schoolRoster.length} siswa aktif dari ${rosterCountByClass.size} kelas`
                        : !user
                          ? 'Masuk akun terlebih dahulu untuk menarik database siswa Ruang TU'
                          : rosterLoaded
                            ? 'Terhubung ke Database Ruang TU, namun data siswa masih kosong (0 siswa).'
                            : 'Menunggu sinkronisasi Database Ruang TU...'}
                </span>
              </div>
              <button
                type="button"
                disabled={loadingRoster || !user}
                onClick={() => void handleGenerateCardsForSelectedClasses(false)}
                className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-[10px] font-bold text-navy-900 hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`h-3 w-3 ${loadingRoster ? 'animate-spin' : ''}`} />
                <span>Muat Ulang dari Ruang TU</span>
              </button>
            </div>

            {cardFeedback && (
              <NoticeBanner variant={cardFeedback.variant} message={cardFeedback.message} />
            )}

            {/* Checklist Pilih Kelas (Centang / Ceklis atau Semua Kelas) */}
            <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-navy-900">
                    Pilih Kelas untuk Kartu Ujian Otomatis Siap Cetak ({selectedCardClasses.length}/{cardClassOptions.length} kelas dicentang)
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Centang kelas tertentu atau klik <strong>Pilih Semua</strong> — kartu ujian otomatis disusun urut nomor peserta &amp; ruang, siap langsung diunduh PDF.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleQuickSelectCardClasses('all')}
                    className={`rounded border px-2 py-1 text-[10px] font-bold cursor-pointer ${
                      selectedCardClasses.length === cardClassOptions.length && cardClassOptions.length > 0
                        ? 'border-navy-900 bg-navy-900 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Pilih Semua
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickSelectCardClasses('X')}
                    className="rounded border border-sky-300 bg-white px-2 py-1 text-[10px] font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer"
                  >
                    Kelas X
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickSelectCardClasses('XI')}
                    className="rounded border border-sky-300 bg-white px-2 py-1 text-[10px] font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer"
                  >
                    Kelas XI
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickSelectCardClasses('XII')}
                    className="rounded border border-sky-300 bg-white px-2 py-1 text-[10px] font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer"
                  >
                    Kelas XII
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickSelectCardClasses('none')}
                    className="rounded border border-rose-200 bg-white px-2 py-1 text-[10px] font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
                  >
                    Hapus Centang
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6 lg:grid-cols-10 max-h-36 overflow-y-auto pr-1">
                {cardClassOptions.map((cls) => {
                  const checked = selectedCardClasses.includes(cls);
                  const count = rosterCountByClass.get(cls);
                  return (
                    <label
                      key={cls}
                      className={`flex items-center gap-1.5 rounded border px-2 py-1 text-[11px] font-semibold cursor-pointer select-none ${
                        checked
                          ? 'border-sky-500 bg-white text-navy-900 shadow-2xs'
                          : 'border-slate-200 bg-slate-50/70 text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleToggleCardClass(cls)}
                        className="h-3.5 w-3.5 accent-sky-700 cursor-pointer"
                      />
                      <span className="truncate">
                        {cls}
                        {typeof count === 'number' && (
                          <span className="font-normal text-slate-500"> ({count})</span>
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2 items-start">
              {/* Form prefix, ringkasan kelas & tambah manual terhubung kelas */}
              <div className="space-y-3">
                <div className="grid gap-2.5 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-600">Awalan Nomor Ujian</label>
                    <input
                      value={state.cardPrefix}
                      onChange={(e) => handleRenumberPrefix(e.target.value)}
                      placeholder="10-117-"
                      className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono font-bold"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block font-semibold text-slate-600">
                      Total Peserta Siap Cetak
                    </label>
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-emerald-300 bg-emerald-50 px-3 py-1.5">
                      <span className="font-mono text-sm font-extrabold text-emerald-900">
                        {state.cardStudents.length} kartu
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-800">
                        {cardSummaryByClass.length} kelas · {Math.ceil(state.cardStudents.length / 8)} lembar A4
                      </span>
                    </div>
                  </div>
                </div>

                {/* Pengaturan Manual Nama, NIP Kepala Sekolah, Tanggal & Stempel (sewaktu-waktu ganti kepsek) */}
                <div className="rounded-md border border-indigo-200 bg-indigo-50/50 p-3 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] font-bold text-navy-900">
                      Kepala Sekolah &amp; Tanggal Kartu Ujian (Bisa Diubah Manual)
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        commit({
                          ...state,
                          officers: {
                            ...state.officers,
                            principalName: 'Apriyani, S.Si., M.M.Pd.',
                            principalNip: '19720405 200501 2 005',
                            showPrincipalStamp: true,
                            customPrincipalStampDataUrl: null,
                          },
                        });
                        setCardFeedback({
                          variant: 'info',
                          message: 'Nama, NIP, dan stempel Kepala Sekolah dikembalikan ke data default.',
                        });
                      }}
                      className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset Default</span>
                    </button>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    <div>
                      <label className="mb-0.5 block text-[10px] font-semibold text-slate-600">Nama Kepala Sekolah</label>
                      <input
                        value={state.officers.principalName}
                        onChange={(e) =>
                          commit({
                            ...state,
                            officers: { ...state.officers, principalName: e.target.value },
                          })
                        }
                        placeholder="Nama lengkap & gelar"
                        className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold"
                      />
                    </div>
                    <div>
                      <label className="mb-0.5 block text-[10px] font-semibold text-slate-600">NIP Kepala Sekolah</label>
                      <input
                        value={state.officers.principalNip}
                        onChange={(e) =>
                          commit({
                            ...state,
                            officers: { ...state.officers, principalNip: e.target.value },
                          })
                        }
                        placeholder="19720405 200501 2 005"
                        className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="mb-0.5 block text-[10px] font-semibold text-slate-600">Tanggal Kartu Ujian</label>
                      <input
                        type="date"
                        value={state.cardDateIso}
                        onChange={(e) => commit({ ...state, cardDateIso: e.target.value })}
                        className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-[11px]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={state.officers.showPrincipalStamp !== false}
                        onChange={(e) =>
                          commit({
                            ...state,
                            officers: { ...state.officers, showPrincipalStamp: e.target.checked },
                          })
                        }
                        className="accent-navy-900"
                      />
                      <span>Tampilkan Stempel &amp; TTD</span>
                    </label>
                    <label className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer">
                      <Upload className="h-3 w-3" />
                      <span>Ganti Stempel/TTD</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          e.target.value = '';
                          if (!file) return;
                          try {
                            const dataUrl = await resizeStampFileToDataUrl(file, 420, 240);
                            commit({
                              ...state,
                              officers: {
                                ...state.officers,
                                showPrincipalStamp: true,
                                customPrincipalStampDataUrl: dataUrl,
                              },
                            });
                            setCardFeedback({
                              variant: 'success',
                              message: 'Stempel & TTD Kepala Sekolah baru berhasil dipasang pada Kartu Ujian.',
                            });
                          } catch (err) {
                            setCardFeedback({
                              variant: 'error',
                              message: err instanceof Error ? err.message : 'Gagal memuat gambar stempel/TTD.',
                            });
                          }
                        }}
                      />
                    </label>
                    {state.officers.customPrincipalStampDataUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          commit({
                            ...state,
                            officers: { ...state.officers, customPrincipalStampDataUrl: null },
                          })
                        }
                        className="rounded border border-amber-300 bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-900 cursor-pointer"
                      >
                        Pakai Stempel Default
                      </button>
                    )}
                  </div>
                </div>

                {/* Ringkasan otomatis jumlah peserta per kelas X1–XII10 */}
                {cardSummaryByClass.length > 0 && (
                  <div className="rounded-md border border-slate-200 bg-slate-50 p-2.5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-navy-900">
                        Rincian Peserta Per Kelas (klik untuk filter):
                      </span>
                      {confirmClearCards ? (
                        <span className="inline-flex items-center gap-1">
                          <span className="font-semibold text-red-700">Kosongkan?</span>
                          <button
                            type="button"
                            onClick={() => {
                              commit({ ...state, cardStudents: [] });
                              setCardClassFilter('Semua');
                              setConfirmClearCards(false);
                            }}
                            className="rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white cursor-pointer"
                          >
                            Ya
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmClearCards(false)}
                            className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600 cursor-pointer"
                          >
                            Batal
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmClearCards(true)}
                          className="text-[10px] font-semibold text-red-700 hover:underline cursor-pointer"
                        >
                          Kosongkan Daftar
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto">
                      <button
                        type="button"
                        onClick={() => setCardClassFilter('Semua')}
                        className={`rounded border px-2 py-0.5 text-[10px] font-bold cursor-pointer ${
                          cardClassFilter === 'Semua'
                            ? 'border-navy-900 bg-navy-900 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        Semua ({state.cardStudents.length})
                      </button>
                      {cardSummaryByClass.map((item) => (
                        <button
                          key={item.className}
                          type="button"
                          onClick={() => setCardClassFilter(item.className)}
                          className={`rounded border px-2 py-0.5 text-[10px] font-semibold cursor-pointer ${
                            cardClassFilter === item.className
                              ? 'border-sky-600 bg-sky-600 text-white'
                              : 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                          }`}
                        >
                          {item.className}: {item.count}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input Manual Terhubung Database Siswa Sesuai Kelas */}
                <div className="space-y-2 rounded-md border border-slate-200 bg-slate-50 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-navy-900">
                      Tambah Peserta Manual (Terhubung Kelas {manualCardClass})
                    </span>
                    <span className="text-[10px] text-slate-500">
                      {rosterForManualClass.length > 0
                        ? `${rosterForManualClass.length} siswa terdeteksi di Kelas ${manualCardClass}`
                        : rosterLoaded
                          ? `Database Kelas ${manualCardClass} kosong`
                          : 'Bisa pilih dari database atau ketik manual'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={manualCardClass}
                      onChange={(e) => {
                        setManualCardClass(e.target.value);
                        setManualCardName('');
                      }}
                      className="rounded border border-sky-400 bg-white px-2 py-1.5 font-semibold text-navy-900"
                      aria-label="Pilih kelas siswa"
                    >
                      {cardClassOptions.map((c) => (
                        <option key={c} value={c}>
                          Kelas {c}
                        </option>
                      ))}
                    </select>
                    <input
                      list={`roster-options-${manualCardClass}`}
                      placeholder={
                        rosterForManualClass.length > 0
                          ? `Pilih / ketik nama siswa Kelas ${manualCardClass}`
                          : 'Ketik Nama Siswa Manual'
                      }
                      value={manualCardName}
                      onChange={(e) => setManualCardName(e.target.value)}
                      className="flex-1 min-w-[160px] rounded border border-slate-300 bg-white px-2.5 py-1.5"
                    />
                    <datalist id={`roster-options-${manualCardClass}`}>
                      {rosterForManualClass.map((s) => (
                        <option key={s.id} value={s.fullName}>
                          {s.nisn ? `NISN ${s.nisn}` : `Kelas ${s.className}`}
                        </option>
                      ))}
                    </datalist>
                    <button
                      type="button"
                      onClick={() => handleAddManualCardStudent()}
                      className="inline-flex items-center gap-1 rounded bg-sky-700 px-3 py-1.5 font-semibold text-white hover:bg-sky-800 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Tambah</span>
                    </button>
                  </div>

                  {rosterForManualClass.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <select
                        value=""
                        onChange={(e) => {
                          const picked = rosterForManualClass.find((s) => s.id === e.target.value);
                          if (picked) handleAddManualCardStudent(picked);
                        }}
                        className="flex-1 min-w-[180px] rounded border border-slate-300 bg-white px-2 py-1 text-[11px] text-slate-700"
                        aria-label="Pilih siswa dari database kelas"
                      >
                        <option value="">
                          -- Pilih cepat siswa Kelas {manualCardClass} ({rosterForManualClass.length}) --
                        </option>
                        {rosterForManualClass.map((s) => {
                          const added = existingCardKeys.has(
                            `${canonicalExamClassName(s.className)}|${s.fullName.toLowerCase()}`,
                          );
                          return (
                            <option key={s.id} value={s.id}>
                              {s.fullName}
                              {s.nisn ? ` · ${s.nisn}` : ''}
                              {added ? ' (Sudah masuk)' : ''}
                            </option>
                          );
                        })}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleAddWholeClassToCards(manualCardClass)}
                        className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer whitespace-nowrap"
                      >
                        <Users className="h-3 w-3" />
                        <span>Tambah 1 Kelas ({manualCardClass})</span>
                      </button>
                    </div>
                  )}
                </div>

                {filteredCardStudents.length > 0 && (
                  <div className="space-y-1">
                    <div className="max-h-56 overflow-y-auto rounded border border-slate-200">
                      <table className="w-full border-collapse text-[11px]">
                        <thead className="sticky top-0 bg-slate-100">
                          <tr>
                            <th className="px-2 py-1 text-left">No. Ujian</th>
                            <th className="px-2 py-1 text-left">Nama Peserta</th>
                            <th className="px-2 py-1">Kelas</th>
                            <th className="px-2 py-1">Ruang</th>
                            <th className="px-2 py-1"></th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredCardStudents.slice(0, 150).map((s) => (
                            <tr key={s.id} className="border-t border-slate-100 hover:bg-slate-50">
                              <td className="px-2 py-1 font-mono font-semibold text-amber-800">{s.examNumber}</td>
                              <td className="px-2 py-1">
                                <span>{s.fullName}</span>
                                {s.isManual && (
                                  <span className="ml-1 rounded bg-slate-100 px-1 text-[9px] text-slate-500">
                                    Manual
                                  </span>
                                )}
                              </td>
                              <td className="px-2 py-1 text-center font-semibold">{s.className}</td>
                              <td className="px-2 py-1 text-center text-slate-500">{s.roomCode || '-'}</td>
                              <td className="px-2 py-1 text-right">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const remaining = state.cardStudents.filter((x) => x.id !== s.id);
                                    const renumbered = autoNumberCardStudents(
                                      remaining.map((x) => ({
                                        id: x.id,
                                        fullName: x.fullName,
                                        className: x.className,
                                        nisn: x.nisn,
                                        isManual: x.isManual,
                                      })),
                                      state.cardPrefix,
                                      state.rooms,
                                      36,
                                    );
                                    commit({ ...state, cardStudents: renumbered });
                                  }}
                                  className="text-red-600 hover:text-red-800 cursor-pointer"
                                  title={`Hapus ${s.fullName}`}
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {filteredCardStudents.length > 150 && (
                      <p className="text-[10px] text-slate-500">
                        Menampilkan 150 dari {filteredCardStudents.length} peserta (semuanya tetap ikut tercetak di PDF). Klik tombol kelas di atas untuk melihat kelas tertentu.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Pratinjau Visual Kartu Ujian CR80 asli */}
              <div className="space-y-2">
                <p className="font-semibold text-slate-600">Pratinjau Kartu Ujian (Ukuran Asli 85,6 × 54 mm)</p>
                <div className="mx-auto w-full max-w-[360px] rounded-lg border-2 border-navy-900 bg-white p-3 shadow-xs">
                  <div className="flex items-center justify-between border-b-2 border-navy-900 pb-1.5">
                    <img src={LOGO_LAMPUNG_DATA_URL} alt="Logo Lampung" className="h-8 w-auto object-contain" />
                    <div className="text-center leading-tight px-1">
                      <p className="text-[8px] font-medium text-black">PEMERINTAH PROVINSI LAMPUNG</p>
                      <p className="text-[11px] font-bold text-black">SMA NEGERI 2 BUAY BAHUGA</p>
                      <p className="text-[6.5px] text-slate-600">Jl. Ryacudu 04, Suka Agung, Buay Bahuga</p>
                    </div>
                    <img src={LOGO_SMAN2_DATA_URL} alt="Logo SMAN 2" className="h-8 w-auto object-contain" />
                  </div>
                  <div className="mt-1.5 bg-navy-900 py-0.5 text-center text-[8px] font-bold tracking-wide text-white uppercase">
                    KARTU PESERTA {state.examTitle} ({state.semester})
                  </div>
                  <div className="mt-2.5 space-y-1 text-[10px]">
                    <div className="flex"><span className="w-16 text-slate-600">Nama</span><span>: <strong className="text-navy-900">{previewCard.fullName}</strong></span></div>
                    <div className="flex"><span className="w-16 text-slate-600">Kelas</span><span>: <strong>{previewCard.className}</strong> {previewCard.roomCode ? `(${previewCard.roomCode})` : ''}</span></div>
                    <div className="flex"><span className="w-16 text-slate-600">No. Ujian</span><span>: <strong className="font-mono text-amber-800">{previewCard.examNumber}</strong></span></div>
                  </div>
                  <div className="mt-3 flex items-end justify-between">
                    <div className="text-[8px] text-slate-500">
                      <p>T.P. {state.academicYear}</p>
                      <p>Wajib dibawa saat ujian</p>
                    </div>
                    <div className="relative text-left text-[8.5px] leading-tight pr-1 min-w-[138px]">
                      <p>Buay Bahuga, {formatIndonesianDateFull(state.cardDateIso)}</p>
                      <p>Kepala Sekolah,</p>
                      <div className="relative h-10 my-0.5">
                        {state.officers.showPrincipalStamp !== false && (
                          <img
                            src={state.officers.customPrincipalStampDataUrl || '/assets/stempel-ttd-kepsek.png'}
                            alt="Stempel dan Tanda Tangan Kepala Sekolah"
                            className="absolute -left-5 -top-1 h-12 w-auto object-contain pointer-events-none"
                          />
                        )}
                      </div>
                      <p className="font-bold underline">{state.officers.principalName || '-'}</p>
                      <p className="text-[7.5px]">NIP. {state.officers.principalNip || '-'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= SUB-TAB 3: KONSUMSI (AI) ================= */}
      {subTab === 'konsumsi' && (
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-4 text-xs">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h4 className="text-sm font-bold text-navy-900">Pelaksana Bagian Konsumsi — Bantuan AI</h4>
              <p className="text-[11px] text-slate-600">
                Susun variasi menu harian, rincian estimasi RAB, dan checklist distribusi panitia &amp; pengawas secara otomatis.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => void handleGenerateKonsumsiAi()}
                disabled={generatingAi}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-1.5 font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                {generatingAi ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                <span>Susun Menu &amp; RAB (AI)</span>
              </button>
              <button
                type="button"
                onClick={() => void exportKonsumsiUjianPdf(state)}
                className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold hover:bg-slate-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF</span>
              </button>
              <button
                type="button"
                onClick={() => void exportKonsumsiUjianWord(state)}
                className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold hover:bg-slate-50 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Word</span>
              </button>
              <a
                href={buildWhatsAppShareUrl(
                  '',
                  `*RENCANA KONSUMSI PANITIA UJIAN*\n${state.examTitle} (${state.semester}) T.P. ${state.academicYear}\nEstimasi RAB: Rp ${estTotalBudget.toLocaleString('id-ID')}\n\n${state.konsumsi.aiPlanText.slice(0, 700)}`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Kirim WA</span>
              </a>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Jumlah Panitia &amp; Pengawas</label>
              <input
                type="number"
                min={1}
                value={state.konsumsi.committeeCount}
                onChange={(e) => commit({ ...state, konsumsi: { ...state.konsumsi, committeeCount: Math.max(1, Number(e.target.value) || 1) } })}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Jumlah Hari Ujian</label>
              <input
                type="number"
                min={1}
                value={state.konsumsi.daysCount}
                onChange={(e) => commit({ ...state, konsumsi: { ...state.konsumsi, daysCount: Math.max(1, Number(e.target.value) || 1) } })}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Sesi per Hari</label>
              <input
                type="number"
                min={1}
                value={state.konsumsi.sessionsPerDay}
                onChange={(e) => commit({ ...state, konsumsi: { ...state.konsumsi, sessionsPerDay: Math.max(1, Number(e.target.value) || 1) } })}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Anggaran / Orang / Hari (Rp)</label>
              <input
                type="number"
                step={1000}
                value={state.konsumsi.budgetPerPersonDay}
                onChange={(e) => commit({ ...state, konsumsi: { ...state.konsumsi, budgetPerPersonDay: Math.max(0, Number(e.target.value) || 0) } })}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
              />
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-navy-900">
            Total Estimasi RAB Konsumsi: <span className="font-mono text-emerald-700">Rp {estTotalBudget.toLocaleString('id-ID')}</span> ({state.konsumsi.committeeCount} orang × {state.konsumsi.daysCount} hari)
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Preferensi Menu</label>
              <input
                value={state.konsumsi.menuPreference}
                onChange={(e) => commit({ ...state, konsumsi: { ...state.konsumsi, menuPreference: e.target.value } })}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Catatan Khusus</label>
              <input
                value={state.konsumsi.notes}
                onChange={(e) => commit({ ...state, konsumsi: { ...state.konsumsi, notes: e.target.value } })}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-bold text-navy-900">Hasil Rencana Menu &amp; RAB Konsumsi (Bisa Diedit Manual)</label>
            <textarea
              rows={10}
              value={state.konsumsi.aiPlanText}
              onChange={(e) => commit({ ...state, konsumsi: { ...state.konsumsi, aiPlanText: e.target.value } })}
              placeholder='Klik "Susun Menu & RAB (AI)" untuk membuat rincian konsumsi otomatis...'
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs leading-relaxed"
            />
          </div>
        </div>
      )}
    </div>
  );
}
