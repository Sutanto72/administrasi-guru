import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  CloudUpload,
  Columns2,
  Copy,
  FileText,
  Loader2,
  Maximize2,
  Plus,
  RefreshCw,
  Scissors,
  Send,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { buildWhatsAppShareUrl } from '../../lib/exportShareBridge';
import { isDriveUnauthorizedError, uploadBlobToUserDrive } from '../../lib/googleDrive';
import { SUBJECT_NAMES } from '../../lib/constants';
import {
  findOfficialGuruByName,
  formatGuruNipOption,
  loadPreferredLoginGuru,
  OFFICIAL_GURU_NIP_LIST,
  resolveGuruNipPair,
} from '../../lib/guruNipDirectory';
import { HOMEROOM_CLASSES, loadPembagianTugasState } from '../../lib/pembagianTugasData';
import {
  findTeacherNameForSubjectAndClass,
  formatBeritaAcaraOpeningDate,
  loadExamCommitteeState,
  loadLocalCheckins,
  pullExamCommitteeFromSupabase,
  saveLocalBeritaAcara,
  subscribeExamCommitteeState,
  todayIso,
  type ExamAttendanceRow,
  type ExamBeritaAcaraRecord,
  type ExamCommitteeState,
  type ExamSemester,
  type ExamStudentCheckin,
} from '../../lib/ujianData';
import {
  buildBeritaAcaraAbsensiGabungPdfBlob,
  buildBeritaAcaraAbsensiGabungWordBlob,
  exportBeritaAcaraAbsensiGabungPdf,
  exportBeritaAcaraAbsensiGabungWord,
} from '../../lib/ujianExports';
import type { AuthUser, StudentRecord } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { SignatureCaptureBox } from '../ui/SignatureCaptureBox';

interface PengawasUjianPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  defaultClass?: string;
  defaultSubject?: string;
  defaultSemester?: ExamSemester;
}

const QUICK_NOTES = [
  'Lancar dan tertib',
  'Kendala jaringan / koneksi sementara',
  'Ada peserta datang terlambat',
  'Pergantian perangkat ujian peserta',
  'Token ujian dirotasi ulang selama sesi',
];

const PENGAWAS_DRAFT_KEY = 'sman2_pengawas_ujian_draft_v1';

interface PengawasDraftState {
  selectedScheduleId?: string;
  className?: string;
  roomCode?: string;
  subjectName?: string;
  subjectCode?: string;
  semester?: ExamSemester;
  dateIso?: string;
  startTime?: string;
  endTime?: string;
  proctorName?: string;
  proctorNip?: string;
  notes?: string;
  manualNamesInput?: string;
  manualAttendanceOverride?: Record<string, 'Hadir' | 'Tidak Hadir'>;
  tokenIssuedCount?: number;
  proctorSignature?: string;
  driveLink?: string | null;
  splitScreenMode?: boolean;
}

function loadPengawasDraft(): PengawasDraftState {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PENGAWAS_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as PengawasDraftState) : {};
  } catch {
    return {};
  }
}

export function PengawasUjianPanel({
  user,
  dbConnected,
  defaultClass = 'X1',
  defaultSubject = SUBJECT_NAMES[2],
  defaultSemester = 'Ganjil',
}: PengawasUjianPanelProps) {
  const { isConnected: driveConnected, connect: connectDrive, markUnauthorized } = useGoogleDrive();
  const initialDraft = useMemo(() => loadPengawasDraft(), []);
  const [committee, setCommittee] = useState<ExamCommitteeState>(() => loadExamCommitteeState());
  const [selectedScheduleId, setSelectedScheduleId] = useState<string>(
    () => initialDraft.selectedScheduleId || '',
  );
  const [className, setClassName] = useState(() => initialDraft.className || defaultClass);
  const [roomCode, setRoomCode] = useState(() => initialDraft.roomCode || 'R01');
  const [subjectName, setSubjectName] = useState(() => initialDraft.subjectName || defaultSubject);
  const [subjectCode, setSubjectCode] = useState<string | undefined>(initialDraft.subjectCode);
  const [semester, setSemester] = useState<ExamSemester>(
    () => initialDraft.semester || defaultSemester,
  );
  const [dateIso, setDateIso] = useState(() => initialDraft.dateIso || todayIso());
  const [startTime, setStartTime] = useState(() => initialDraft.startTime || '07:30');
  const [endTime, setEndTime] = useState(() => initialDraft.endTime || '09:00');
  const [proctorMode, setProctorMode] = useState<'auto' | 'manual'>('auto');
  const [proctorName, setProctorName] = useState(() => {
    if (initialDraft.proctorName) return initialDraft.proctorName;
    const pref = loadPreferredLoginGuru();
    return user?.fullName || pref?.name || '';
  });
  const [proctorNip, setProctorNip] = useState(() => {
    if (initialDraft.proctorNip) return initialDraft.proctorNip;
    const pref = loadPreferredLoginGuru();
    const pair = resolveGuruNipPair(user?.fullName || pref?.name, user?.nip || pref?.nip);
    return pair.nip || '-';
  });
  const [proctorSignature, setProctorSignature] = useState<string | undefined>(
    initialDraft.proctorSignature,
  );
  const [notes, setNotes] = useState(() => initialDraft.notes || 'Lancar dan tertib');
  const [splitScreenMode, setSplitScreenMode] = useState<boolean>(
    () => Boolean(initialDraft.splitScreenMode),
  );
  const lastAutoSyncRef = useRef<number>(0);

  const [tokenInfo, setTokenInfo] = useState<{
    token: string;
    expiresAt: string;
    durationMinutes?: number;
    className?: string;
    roomCode?: string;
    subjectName?: string;
    semester?: ExamSemester;
  } | null>(null);
  const [activeTokens, setActiveTokens] = useState<
    Array<{
      token: string;
      expiresAt: string;
      durationMinutes?: number;
      className?: string;
      roomCode?: string;
      subjectName?: string;
      semester?: ExamSemester;
      proctorName?: string;
    }>
  >([]);
  const [tokenDurationMinutes, setTokenDurationMinutes] = useState<number>(90);
  const [copiedToken, setCopiedToken] = useState(false);
  const [revokingToken, setRevokingToken] = useState<string | null>(null);
  const [tokenIssuedCount, setTokenIssuedCount] = useState(() => initialDraft.tokenIssuedCount || 0);
  const [rotatingToken, setRotatingToken] = useState(false);

  const [roster, setRoster] = useState<StudentRecord[]>([]);
  const [manualNamesInput, setManualNamesInput] = useState(
    () => initialDraft.manualNamesInput || '',
  );
  const [manualAttendanceOverride, setManualAttendanceOverride] = useState<
    Record<string, 'Hadir' | 'Tidak Hadir'>
  >(() => initialDraft.manualAttendanceOverride || {});
  const [checkins, setCheckins] = useState<ExamStudentCheckin[]>(() => loadLocalCheckins());
  const [loadingData, setLoadingData] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingDrive, setUploadingDrive] = useState(false);
  const [driveLink, setDriveLink] = useState<string | null>(() => initialDraft.driveLink || null);
  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'warning' | 'info'; message: string } | null>(null);

  const availableClasses = useMemo(() => {
    const list = loadPembagianTugasState().homeroomAssignments.map((h) => h.className);
    return list.length > 0 ? list : HOMEROOM_CLASSES;
  }, []);

  useEffect(() => {
    const pref = loadPreferredLoginGuru();
    const targetName = user?.fullName || pref?.name || '';
    const targetNip = user?.nip || pref?.nip || '';
    if (!targetName) return;
    const pair = resolveGuruNipPair(targetName, targetNip);
    setProctorName((prev) => prev || pair.name);
    if (pair.nip && pair.nip !== '-') {
      setProctorNip(pair.nip);
    }
  }, [user?.fullName, user?.nip]);

  useEffect(() => {
    const unsub = subscribeExamCommitteeState((next) => setCommittee(next));
    void pullExamCommitteeFromSupabase().then((remote) => {
      if (remote) setCommittee(remote);
    });
    return unsub;
  }, []);

  // Auto-select matching schedule assigned to logged-in teacher
  useEffect(() => {
    if (selectedScheduleId || committee.schedules.length === 0) return;
    const match = committee.schedules.find(
      (s) =>
        user?.fullName &&
        s.proctorName.toLowerCase().includes(user.fullName.toLowerCase().split(',')[0].trim()),
    );
    if (match) {
      applySchedule(match.id, committee);
    }
  }, [committee.schedules, user?.fullName]);

  function applySchedule(schedId: string, source: ExamCommitteeState = committee) {
    setSelectedScheduleId(schedId);
    const s = source.schedules.find((x) => x.id === schedId);
    if (!s) return;
    setClassName(s.className);
    setRoomCode(s.roomCode);
    setSubjectName(s.subjectName);
    setSubjectCode(s.subjectCode);
    setSemester(s.semester);
    setDateIso(s.dateIso);
    setStartTime(s.startTime);
    setEndTime(s.endTime);
    const pair = resolveGuruNipPair(s.proctorName, s.proctorNip);
    setProctorName(pair.name);
    setProctorNip(pair.nip);
  }

  async function refreshRosterAndCheckins() {
    setLoadingData(true);
    try {
      const localList = loadLocalCheckins();
      if (user && dbConnected) {
        const [studentRes, subRes] = await Promise.allSettled([
          apiFetch<{ data: StudentRecord[] }>(`/api/students?className=${encodeURIComponent(className)}`),
          apiFetch<{ checkins?: ExamStudentCheckin[] }>(
            '/api/exam-committee/submissions?docType=exam_student_checkin',
          ),
        ]);
        if (studentRes.status === 'fulfilled') {
          setRoster(studentRes.value.data || []);
        }
        if (subRes.status === 'fulfilled' && Array.isArray(subRes.value.checkins)) {
          const mergedMap = new Map<string, ExamStudentCheckin>();
          [...subRes.value.checkins, ...localList].forEach((c) => {
            const k = `${c.className}|${c.subjectName}|${(c.studentName || '').toLowerCase()}`;
            if (!mergedMap.has(k)) mergedMap.set(k, c);
          });
          setCheckins(Array.from(mergedMap.values()));
        } else {
          setCheckins(localList);
        }
      } else {
        setCheckins(localList);
      }
    } finally {
      setLoadingData(false);
    }
  }

  useEffect(() => {
    void refreshRosterAndCheckins();
  }, [className, subjectName, user?.id, dbConnected]);

  async function refreshActiveTokens() {
    if (!user) return;
    try {
      const res = await apiFetch<{
        data: Array<{
          token: string;
          expiresAt: string;
          durationMinutes?: number;
          className?: string;
          roomCode?: string;
          subjectName?: string;
          semester?: ExamSemester;
          proctorName?: string;
        }>;
      }>('/api/exams/tokens/active');
      const list = Array.isArray(res.data) ? res.data : [];
      setActiveTokens(list);
      const classMatch = list.find(
        (t) =>
          t.className &&
          t.className.toLowerCase() !== 'semua kelas' &&
          t.className.toLowerCase() === className.toLowerCase(),
      );
      setTokenInfo(classMatch || null);
    } catch {
      // Abaikan bila peran pengguna belum memiliki izin baca daftar token
    }
  }

  useEffect(() => {
    void refreshActiveTokens();
  }, [user?.id]);

  // Saat kelas yang diawas berubah, otomatis sesuaikan token utama hanya untuk kelas tersebut
  useEffect(() => {
    const classMatch = activeTokens.find(
      (t) =>
        t.className &&
        t.className.toLowerCase() !== 'semua kelas' &&
        t.className.toLowerCase() === className.toLowerCase(),
    );
    setTokenInfo((prev) => {
      if (
        prev?.className &&
        prev.className.toLowerCase() !== 'semua kelas' &&
        prev.className.toLowerCase() === className.toLowerCase()
      ) {
        return prev;
      }
      return classMatch || null;
    });
  }, [className, activeTokens]);

  // Simpan otomatis draf sesi pengawas agar aman saat berpindah aplikasi atau berbagi 2 layar di HP
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const payload: PengawasDraftState = {
      selectedScheduleId,
      className,
      roomCode,
      subjectName,
      subjectCode,
      semester,
      dateIso,
      startTime,
      endTime,
      proctorName,
      proctorNip,
      notes,
      manualNamesInput,
      manualAttendanceOverride,
      tokenIssuedCount,
      proctorSignature,
      driveLink,
      splitScreenMode,
    };
    try {
      window.localStorage.setItem(PENGAWAS_DRAFT_KEY, JSON.stringify(payload));
    } catch {
      try {
        window.localStorage.setItem(
          PENGAWAS_DRAFT_KEY,
          JSON.stringify({ ...payload, proctorSignature: undefined }),
        );
      } catch {
        // Abaikan bila penyimpanan HP penuh
      }
    }
  }, [
    selectedScheduleId,
    className,
    roomCode,
    subjectName,
    subjectCode,
    semester,
    dateIso,
    startTime,
    endTime,
    proctorName,
    proctorNip,
    notes,
    manualNamesInput,
    manualAttendanceOverride,
    tokenIssuedCount,
    proctorSignature,
    driveLink,
    splitScreenMode,
  ]);

  // Segarkan otomatis token & absensi masuk saat guru kembali dari aplikasi lain / split screen
  useEffect(() => {
    const syncOnReturn = () => {
      if (document.visibilityState && document.visibilityState !== 'visible') return;
      const now = Date.now();
      if (now - lastAutoSyncRef.current < 3000) return;
      lastAutoSyncRef.current = now;
      void refreshActiveTokens();
      void refreshRosterAndCheckins();
    };
    document.addEventListener('visibilitychange', syncOnReturn);
    window.addEventListener('focus', syncOnReturn);
    return () => {
      document.removeEventListener('visibilitychange', syncOnReturn);
      window.removeEventListener('focus', syncOnReturn);
    };
  }, [className, subjectName, user?.id, dbConnected]);

  const classCheckins = useMemo(() => {
    return checkins.filter(
      (c) =>
        c.className.toLowerCase() === className.toLowerCase() &&
        (!c.subjectName || c.subjectName.toLowerCase() === subjectName.toLowerCase()),
    );
  }, [checkins, className, subjectName]);

  // Gabungkan daftar siswa dari Supabase + siswa di kartu ujian kelas ini + check-in siswa + input manual
  const attendanceRows: ExamAttendanceRow[] = useMemo(() => {
    const namesMap = new Map<string, { fullName: string; examNumber?: string }>();
    roster.forEach((s) => {
      namesMap.set(s.full_name.toLowerCase(), { fullName: s.full_name });
    });
    committee.cardStudents
      .filter((c) => c.className.toLowerCase() === className.toLowerCase())
      .forEach((c) => {
        namesMap.set(c.fullName.toLowerCase(), { fullName: c.fullName, examNumber: c.examNumber });
      });
    classCheckins.forEach((c) => {
      const k = (c.studentName || '').toLowerCase();
      if (k && !namesMap.has(k)) {
        namesMap.set(k, { fullName: c.studentName, examNumber: c.examNumber });
      }
    });
    manualNamesInput
      .split(/\n+/)
      .map((x) => x.trim())
      .filter(Boolean)
      .forEach((n) => {
        if (!namesMap.has(n.toLowerCase())) {
          namesMap.set(n.toLowerCase(), { fullName: n });
        }
      });

    const sorted = Array.from(namesMap.values()).sort((a, b) =>
      a.fullName.localeCompare(b.fullName, 'id'),
    );

    return sorted.map((s, idx) => {
      const ci = classCheckins.find(
        (c) => (c.studentName || '').toLowerCase() === s.fullName.toLowerCase(),
      );
      const override = manualAttendanceOverride[s.fullName.toLowerCase()];
      const status: 'Hadir' | 'Tidak Hadir' = override || (ci ? 'Hadir' : 'Tidak Hadir');
      return {
        number: idx + 1,
        studentName: s.fullName,
        examNumber: s.examNumber || ci?.examNumber,
        status,
        signatureDataUrl: ci?.signatureDataUrl,
      };
    });
  }, [roster, committee.cardStudents, classCheckins, manualNamesInput, manualAttendanceOverride, className]);

  const presentCount = attendanceRows.filter((r) => r.status === 'Hadir').length;
  const absentCount = Math.max(0, attendanceRows.length - presentCount);
  const openingDate = formatBeritaAcaraOpeningDate(dateIso);

  const currentRecord: ExamBeritaAcaraRecord = useMemo(() => {
    const teacherInfo = findTeacherNameForSubjectAndClass(subjectCode, className);
    return {
      id: `ba-${className}-${subjectCode || 'MP'}-${Date.now()}`,
      scheduleId: selectedScheduleId || undefined,
      examTitle: committee.examTitle,
      semester,
      academicYear: committee.academicYear,
      dayName: openingDate.dayName,
      dateIso,
      startTime,
      endTime,
      roomCode,
      className,
      subjectCode,
      subjectName,
      teacherName: teacherInfo.teacherName,
      totalStudents: attendanceRows.length,
      presentCount,
      absentCount,
      tokenIssuedCount,
      notes,
      proctorName: proctorName.trim() || user?.fullName || '-',
      proctorNip: proctorNip.trim() || user?.nip || '-',
      proctorSignatureDataUrl: proctorSignature,
      attendanceRows,
      drivePdfUrl: driveLink || undefined,
      submittedAt: new Date().toISOString(),
    };
  }, [
    selectedScheduleId,
    committee.examTitle,
    committee.academicYear,
    semester,
    openingDate.dayName,
    dateIso,
    startTime,
    endTime,
    roomCode,
    className,
    subjectCode,
    subjectName,
    attendanceRows,
    presentCount,
    absentCount,
    tokenIssuedCount,
    notes,
    proctorName,
    proctorNip,
    user?.fullName,
    user?.nip,
    proctorSignature,
    driveLink,
  ]);

  async function handleRotateToken() {
    if (!className || className.toLowerCase() === 'semua kelas') {
      setNotice({
        variant: 'warning',
        message: 'Pilih kelas spesifik yang sedang diawas terlebih dahulu sebelum menerbitkan token.',
      });
      return;
    }
    setRotatingToken(true);
    setNotice(null);
    setCopiedToken(false);
    try {
      const res = await apiFetch<{
        token: string;
        expiresAt: string;
        durationMinutes?: number;
        className?: string;
        roomCode?: string;
        subjectName?: string;
        semester?: ExamSemester;
        proctorName?: string;
        persistedRemote?: boolean;
      }>('/api/exams/token/rotate', {
        method: 'POST',
        body: JSON.stringify({
          className,
          roomCode,
          subjectName,
          semester,
          proctorName: proctorName.trim() || user?.fullName || 'Pengawas Ujian',
          durationMinutes: tokenDurationMinutes,
        }),
      });
      setTokenInfo(res);
      setActiveTokens((prev) => [res, ...prev.filter((t) => t.token !== res.token)].slice(0, 12));
      setTokenIssuedCount((prev) => prev + 1);
      if (res.persistedRemote === false) {
        setNotice({
          variant: 'warning',
          message: `Token aktif (${res.token}) berhasil diterbitkan khusus Kelas ${className} · ${semester} (${tokenDurationMinutes} mnt), namun penyimpanan cadangan cloud sedang tidak terjangkau. Token tetap aktif selama server berjalan.`,
        });
      } else {
        setNotice({
          variant: 'success',
          message: `Token ujian aktif (${res.token}) berhasil diterbitkan KHUSUS untuk Kelas ${className} · ${semester} · Ruang ${roomCode} (berlaku ${tokenDurationMinutes} menit). Token ini tidak dapat digunakan oleh kelas lain.`,
        });
      }
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menerbitkan token ujian.',
      });
    } finally {
      setRotatingToken(false);
    }
  }

  async function handleRevokeToken(code: string) {
    setRevokingToken(code);
    setNotice(null);
    try {
      const res = await apiFetch<{
        deleted: boolean;
        data?: Array<{
          token: string;
          expiresAt: string;
          durationMinutes?: number;
          className?: string;
          roomCode?: string;
          subjectName?: string;
          semester?: ExamSemester;
          proctorName?: string;
        }>;
        message?: string;
      }>(`/api/exams/tokens/${encodeURIComponent(code)}`, { method: 'DELETE' });
      const nextList = Array.isArray(res.data)
        ? res.data
        : activeTokens.filter((t) => t.token !== code);
      setActiveTokens(nextList);
      if (tokenInfo?.token === code) {
        setTokenInfo(nextList[0] || null);
      }
      setNotice({
        variant: 'info',
        message: res.message || `Token ${code} telah dicabut.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mencabut token ujian.',
      });
    } finally {
      setRevokingToken(null);
    }
  }

  async function handleCopyToken(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedToken(true);
      window.setTimeout(() => setCopiedToken(false), 1800);
    } catch {
      // Abaikan bila clipboard diblokir browser
    }
  }

  async function handleSendToCommittee() {
    setSubmitting(true);
    setNotice(null);
    const snapshot = { ...currentRecord, id: `ba-${Date.now()}` };
    saveLocalBeritaAcara(snapshot);

    try {
      if (user && dbConnected) {
        const res = await apiFetch<{ id: string; message: string }>('/api/exam-committee/berita-acara', {
          method: 'POST',
          body: JSON.stringify({ record: snapshot }),
        });
        setNotice({ variant: 'success', message: res.message });
      } else {
        setNotice({
          variant: 'warning',
          message: 'Berita Acara & Absensi tersimpan di perangkat lokal. Masuk akun agar terkirim otomatis ke arsip Ketua Panitia di Supabase.',
        });
      }
    } catch (err) {
      setNotice({
        variant: 'warning',
        message:
          err instanceof Error
            ? `Tersimpan lokal. ${err.message}`
            : 'Tersimpan di perangkat lokal; gagal sinkron ke Supabase.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSaveToDrive() {
    setUploadingDrive(true);
    setNotice(null);
    try {
      const ok = driveConnected ? true : await connectDrive();
      if (!ok) {
        setNotice({
          variant: 'warning',
          message: 'Koneksi Google Drive diperlukan untuk menyimpan Berita Acara & Absensi.',
        });
        return;
      }
      const combinedPdf = buildBeritaAcaraAbsensiGabungPdfBlob(currentRecord);
      const combinedWord = await buildBeritaAcaraAbsensiGabungWordBlob(currentRecord);

      const uploaded = await uploadBlobToUserDrive({
        blob: combinedPdf.blob,
        fileName: combinedPdf.fileName,
        mimeType: 'application/pdf',
        category: 'dokumen',
        description: `Berita Acara & Absensi Ujian Kelas ${className} - ${subjectName} (1 Lembar A4 Landscape + Gunting Potong)`,
      });
      await uploadBlobToUserDrive({
        blob: combinedWord.blob,
        fileName: combinedWord.fileName,
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        category: 'dokumen',
        description: `Berita Acara & Absensi Ujian Kelas ${className} - ${subjectName} (Word A4 Landscape + Gunting Potong)`,
      });
      setDriveLink(uploaded.webViewLink || null);
      setNotice({
        variant: 'success',
        message: 'Berkas gabungan Berita Acara & Absensi Siswa (1 lembar A4 Landscape bersandingan + garis gunting potong, PDF & Word) berhasil disimpan ke Google Drive.',
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan file ke Google Drive.',
      });
    } finally {
      setUploadingDrive(false);
    }
  }

  const waUrl = buildWhatsAppShareUrl(
    '',
    [
      `*BERITA ACARA & ABSENSI UJIAN — ${className}*`,
      `${committee.examTitle} (${semester}) T.P. ${committee.academicYear}`,
      `Mapel: ${subjectName} · Ruang: ${roomCode}`,
      `Waktu: ${openingDate.fullShort} (${startTime}-${endTime} WIB)`,
      `Peserta: ${attendanceRows.length} | Hadir: ${presentCount} | Tidak Hadir: ${absentCount}`,
      `Token Dikeluarkan: ${tokenIssuedCount}x`,
      `Pengawas: ${currentRecord.proctorName}`,
      `Catatan: ${notes || '-'}`,
      driveLink ? `Arsip Drive: ${driveLink}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  );

  return (
    <div className="space-y-4">
      {/* Header & Token */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Ruang Pengawas Ujian — Berita Acara &amp; Absensi Otomatis
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              Terhubung langsung ke jadwal pengawas Sekretaris, tanda tangan siswa dari Portal Ujian, dan arsip Ketua Panitia Ujian.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSplitScreenMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold cursor-pointer ${
                splitScreenMode
                  ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
              }`}
              title="Aktifkan tampilan ringkas agar nyaman dipakai saat berbagi 2 layar di HP"
            >
              {splitScreenMode ? (
                <Maximize2 className="h-3.5 w-3.5" />
              ) : (
                <Columns2 className="h-3.5 w-3.5" />
              )}
              <span>{splitScreenMode ? 'Tampilkan Form Lengkap' : 'Mode Ringkas 2 Layar'}</span>
            </button>
            <button
              type="button"
              onClick={() => void refreshRosterAndCheckins()}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Muat Absensi Masuk</span>
            </button>
            <select
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="rounded-md border border-sky-400 bg-sky-50 px-2.5 py-2 text-xs font-bold text-navy-900"
              aria-label="Kelas yang sedang diawas untuk token"
              title="Token hanya berlaku untuk kelas yang dipilih ini"
            >
              {availableClasses.map((c) => (
                <option key={c} value={c}>
                  Khusus Kelas {c}
                </option>
              ))}
            </select>
            <select
              value={tokenDurationMinutes}
              onChange={(e) => setTokenDurationMinutes(Number(e.target.value) || 90)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-navy-900"
              aria-label="Masa berlaku token ujian"
            >
              <option value={15}>15 menit</option>
              <option value={30}>30 menit</option>
              <option value={60}>60 menit</option>
              <option value={90}>90 menit</option>
              <option value={120}>120 menit</option>
              <option value={180}>180 menit</option>
            </select>
            <button
              type="button"
              onClick={() => void handleRotateToken()}
              disabled={rotatingToken || !user}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              <ShieldCheck className={`h-4 w-4 ${rotatingToken ? 'animate-spin' : ''}`} />
              <span>Terbitkan Token Kelas {className}</span>
            </button>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
            <strong>Pengamanan Antar-Kelas:</strong> Setiap token hanya berlaku khusus untuk{' '}
            <strong>Kelas {className}</strong> (yang sedang diawas). Siswa dari kelas lain tidak dapat
            masuk menggunakan token ini sehingga tidak mengganggu ruang ujian lain.
          </p>
          <p className="flex items-start gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] text-emerald-900">
            <Smartphone className="h-4 w-4 shrink-0 mt-0.5 text-emerald-700" />
            <span>
              <strong>Izin Multitasking &amp; 2 Layar HP (Khusus Guru Pengawas):</strong> Selama ujian
              berlangsung Anda bebas membuka aplikasi lain atau berbagi 2 layar (split screen). Sesi
              tidak dikunci, draf otomatis tersimpan, dan absensi langsung disegarkan saat Anda kembali.
            </span>
          </p>
        </div>

        {tokenInfo && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border-2 border-sky-400 bg-sky-50 px-4 py-3.5">
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wide text-sky-900">
                Token Ruang Ujian Semester Aktif — Khusus Kelas {tokenInfo.className || className}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="font-mono text-3xl font-extrabold tracking-[0.24em] text-navy-900">
                  {tokenInfo.token}
                </p>
                <button
                  type="button"
                  onClick={() => void handleCopyToken(tokenInfo.token)}
                  className="inline-flex items-center gap-1 rounded-md border border-sky-400 bg-white px-3 py-1.5 text-xs font-bold text-sky-900 hover:bg-sky-100 cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copiedToken ? 'Tersalin!' : 'Salin Token'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleRevokeToken(tokenInfo.token)}
                  disabled={revokingToken === tokenInfo.token}
                  className="inline-flex items-center gap-1 rounded-md border border-rose-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-50 cursor-pointer"
                  title="Cabut token ini agar tidak bisa digunakan lagi"
                >
                  <span>{revokingToken === tokenInfo.token ? 'Mencabut...' : 'Cabut'}</span>
                </button>
              </div>
              <p className="text-[11px] text-sky-900">
                Berlaku khusus:{' '}
                <strong>{tokenInfo.className ? `Kelas ${tokenInfo.className}` : 'Token lama (segera cabut & terbitkan ulang)'}</strong> ·
                Sem. <strong>{tokenInfo.semester || semester}</strong> · Ruang{' '}
                <strong>{tokenInfo.roomCode || roomCode}</strong>
                {tokenInfo.subjectName ? ` · ${tokenInfo.subjectName}` : ''}
              </p>
            </div>
            <div className="text-right text-xs text-slate-700">
              <p>
                Berakhir: <strong>{new Date(tokenInfo.expiresAt).toLocaleTimeString('id-ID')} WIB</strong>
              </p>
              <p className="font-semibold text-navy-900">Total token dikeluarkan: {tokenIssuedCount} kali</p>
              <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                {tokenInfo.className
                  ? `Terkunci hanya untuk siswa Kelas ${tokenInfo.className}`
                  : 'Token lama tidak lagi diterima — terbitkan token khusus kelas'}
              </p>
            </div>
          </div>
        )}

        {activeTokens.length > 0 && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-700">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-semibold text-navy-900 mr-1">Daftar Token Aktif ({activeTokens.length}):</span>
              {activeTokens.slice(0, 8).map((t) => {
                const isLegacyUnscoped = !t.className || t.className.toLowerCase() === 'semua kelas';
                const matchesCurrentClass =
                  !isLegacyUnscoped && t.className!.toLowerCase() === className.toLowerCase();
                return (
                  <span
                    key={t.token}
                    className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono font-bold ${
                      isLegacyUnscoped
                        ? 'border-amber-300 bg-amber-50 text-amber-900'
                        : tokenInfo?.token === t.token
                          ? 'border-sky-500 bg-sky-100 text-navy-900'
                          : matchesCurrentClass
                            ? 'border-emerald-300 bg-emerald-50 text-navy-900'
                            : 'border-slate-300 bg-white text-slate-600'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setTokenInfo(t)}
                      className="cursor-pointer hover:text-sky-700"
                      title={
                        isLegacyUnscoped
                          ? 'Token lama tanpa kelas spesifik — sudah dinonaktifkan'
                          : `Token khusus Kelas ${t.className}`
                      }
                    >
                      {t.token}{' '}
                      <span className="font-sans font-normal text-slate-600">
                        ({isLegacyUnscoped ? 'Nonaktif/Lama' : `Kelas ${t.className}`} · {t.semester || 'Ganjil/Genap'})
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleRevokeToken(t.token)}
                      disabled={revokingToken === t.token}
                      className="ml-0.5 text-rose-600 hover:text-rose-800 cursor-pointer font-sans"
                      title={`Cabut token ${t.token}`}
                      aria-label={`Cabut token ${t.token}`}
                    >
                      ×
                    </button>
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* Ringkasan Kompak Saat Mode 2 Layar / Split Screen Aktif */}
      {splitScreenMode && (
        <div className="rounded-lg border border-emerald-300 bg-emerald-50/70 p-4 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-bold text-navy-900">
                Mode Ringkas 2 Layar Aktif — Kelas {className} · Ruang {roomCode}
              </p>
              <p className="text-[11px] text-slate-700">
                {subjectName} ({startTime}–{endTime} WIB) · Pengawas: {proctorName || user?.fullName || '-'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSplitScreenMode(false)}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-600 bg-white px-3 py-1.5 text-[11px] font-bold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Buka Form Berita Acara Lengkap</span>
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-md border border-emerald-200 bg-white px-2 py-2">
              <p className="text-[10px] font-semibold uppercase text-slate-500">Hadir</p>
              <p className="text-lg font-extrabold text-emerald-700">{presentCount}</p>
            </div>
            <div className="rounded-md border border-rose-200 bg-white px-2 py-2">
              <p className="text-[10px] font-semibold uppercase text-slate-500">Belum Hadir</p>
              <p className="text-lg font-extrabold text-rose-700">{absentCount}</p>
            </div>
            <div className="rounded-md border border-sky-200 bg-white px-2 py-2">
              <p className="text-[10px] font-semibold uppercase text-slate-500">TTD Masuk</p>
              <p className="text-lg font-extrabold text-sky-700">{classCheckins.length}</p>
            </div>
          </div>
        </div>
      )}

      {/* Form Pengaturan Sesi & Berita Acara */}
      <div className={splitScreenMode ? 'hidden' : 'grid gap-4 lg:grid-cols-2'}>
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-navy-900 uppercase tracking-wide">Data Jadwal &amp; Sesi Ujian</h4>
            <span className="text-[11px] text-slate-500">{openingDate.fullShort}</span>
          </div>

          {committee.schedules.length > 0 && (
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Ambil Otomatis dari Jadwal Pengawas (Sekretaris)</label>
              <select
                value={selectedScheduleId}
                onChange={(e) => applySchedule(e.target.value)}
                className="w-full rounded border border-slate-300 bg-slate-50 px-2.5 py-2 text-xs font-medium text-navy-900"
              >
                <option value="">-- Pilih jadwal atau isi manual di bawah --</option>
                {committee.schedules.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.dayName}, {s.dateIso} ({s.startTime}–{s.endTime}) · {s.roomCode} · Kelas {s.className} · [{s.subjectCode}] {s.subjectName} — Pengawas: {s.proctorName}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid gap-2.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Kelas yang Diujikan</label>
              <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
              >
                {availableClasses.map((c) => (
                  <option key={c} value={c}>Kelas {c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Ruang Ujian</label>
              <input
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value)}
                placeholder="Contoh: R01"
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block font-semibold text-slate-600">Mata Pelajaran yang Diujikan</label>
              <input
                list="exam-subject-list"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
              <datalist id="exam-subject-list">
                {SUBJECT_NAMES.map((s) => <option key={s} value={s} />)}
              </datalist>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Semester</label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value as ExamSemester)}
                className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
              >
                <option value="Ganjil">Ganjil</option>
                <option value="Genap">Genap</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Tanggal Ujian</label>
              <input
                type="date"
                value={dateIso}
                onChange={(e) => setDateIso(e.target.value)}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Pukul Mulai</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Pukul Selesai</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
            <div className="sm:col-span-2 rounded-md border border-slate-200 bg-slate-50 p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="font-semibold text-navy-900">
                  Nama Pengawas &amp; NIP (Terkunci Satu Paket)
                </label>
                <div className="inline-flex rounded border border-slate-300 bg-white p-0.5 text-[10px]">
                  <button
                    type="button"
                    onClick={() => setProctorMode('auto')}
                    className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                      proctorMode === 'auto' ? 'bg-navy-900 text-white' : 'text-slate-600'
                    }`}
                  >
                    Pilih Otomatis
                  </button>
                  <button
                    type="button"
                    onClick={() => setProctorMode('manual')}
                    className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                      proctorMode === 'manual' ? 'bg-navy-900 text-white' : 'text-slate-600'
                    }`}
                  >
                    Ketik Manual
                  </button>
                </div>
              </div>
              {proctorMode === 'auto' ? (
                <div className="space-y-1.5">
                  <select
                    value={String(findOfficialGuruByName(proctorName)?.no || '')}
                    onChange={(e) => {
                      const entry = OFFICIAL_GURU_NIP_LIST.find((g) => String(g.no) === e.target.value);
                      if (entry) {
                        setProctorName(entry.name);
                        setProctorNip(entry.nip);
                      }
                    }}
                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="">-- Pilih Nama Pengawas (NIP otomatis terpasang) --</option>
                    {OFFICIAL_GURU_NIP_LIST.map((g) => (
                      <option key={g.no} value={String(g.no)}>
                        {formatGuruNipOption(g)}
                      </option>
                    ))}
                  </select>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      readOnly
                      value={proctorName || '-'}
                      className="w-full rounded border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 font-semibold text-navy-900"
                    />
                    <input
                      readOnly
                      value={`NIP. ${proctorNip || '-'}`}
                      className="w-full rounded border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 font-mono font-semibold text-emerald-800"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">Nama Pengawas</label>
                    <input
                      value={proctorName}
                      onChange={(e) => {
                        const val = e.target.value;
                        setProctorName(val);
                        const match = findOfficialGuruByName(val);
                        if (match) setProctorNip(match.nip);
                      }}
                      className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">NIP Pengawas (isi - jika belum ada)</label>
                    <input
                      value={proctorNip}
                      onChange={(e) => setProctorNip(e.target.value)}
                      placeholder="-"
                      className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-700 flex flex-wrap items-center justify-between gap-2">
            <span>
              Peserta: <strong>{attendanceRows.length}</strong> · Hadir: <strong className="text-emerald-700">{presentCount}</strong> · Tidak Hadir: <strong className="text-red-700">{absentCount}</strong>
            </span>
            <label className="inline-flex items-center gap-1.5">
              <span>Token dikeluarkan:</span>
              <input
                type="number"
                min={0}
                value={tokenIssuedCount}
                onChange={(e) => setTokenIssuedCount(Math.max(0, Number(e.target.value) || 0))}
                className="w-14 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-center font-mono font-bold"
              />
              <span>kali</span>
            </label>
          </div>
        </div>

        {/* Catatan Kejadian & Foto Tanda Tangan Pengawas */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3 text-xs">
          <h4 className="font-bold text-navy-900 uppercase tracking-wide">Catatan Kejadian &amp; Tanda Tangan Pengawas</h4>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_NOTES.map((qn) => (
              <button
                key={qn}
                type="button"
                onClick={() => setNotes(qn)}
                className={`rounded-md border px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                  notes === qn
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {qn}
              </button>
            ))}
          </div>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tulis catatan kejadian selama pelaksanaan ujian..."
            className="w-full rounded border border-slate-300 px-2.5 py-2"
          />

          <SignatureCaptureBox
            label="Tanda Tangan Pengawas (Gores Layar)"
            helperText="Gores tanda tangan langsung di layar; otomatis tertempel pada Berita Acara & Absensi."
            value={proctorSignature}
            onChange={setProctorSignature}
          />
        </div>
      </div>

      {/* Daftar Absensi Zig-Zag Live + Input Nama Tambahan */}
      <div className={splitScreenMode ? 'hidden' : 'rounded-lg border border-slate-200 bg-white p-4 space-y-3 text-xs'}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-bold text-navy-900 uppercase tracking-wide">
              Daftar Absensi Kelas {className} ({attendanceRows.length} Peserta)
            </h4>
            <p className="text-[11px] text-slate-500">
              Tanda tangan siswa dari Portal Ujian otomatis tertempel sesuai nomor urut (pola zig-zag ganjil/genap).
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <UserCheck className="h-3.5 w-3.5" />
            <span>{classCheckins.length} tanda tangan siswa diterima</span>
          </span>
        </div>

        <div className="overflow-x-auto rounded border border-slate-200">
          <table className="w-full min-w-[600px] border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-800">
                <th className="border border-slate-200 px-2 py-1.5 w-10">No.</th>
                <th className="border border-slate-200 px-3 py-1.5 text-left">Nama Siswa</th>
                <th className="border border-slate-200 px-2 py-1.5 w-28">Status</th>
                <th className="border border-slate-200 px-2 py-1.5" colSpan={2}>Tanda Tangan (Zig-Zag)</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                    Belum ada daftar siswa kelas {className}. Pastikan data siswa tersedia di database TU, atau tempel daftar nama manual di bawah.
                  </td>
                </tr>
              ) : (
                attendanceRows.map((row) => {
                  const isOdd = row.number % 2 === 1;
                  return (
                    <tr key={`${row.number}-${row.studentName}`} className="hover:bg-slate-50">
                      <td className="border border-slate-200 px-2 py-1.5 text-center font-mono">{row.number}</td>
                      <td className="border border-slate-200 px-3 py-1.5">
                        <span className="font-medium text-navy-900">{row.studentName}</span>
                        {row.examNumber && (
                          <span className="ml-2 font-mono text-[10px] text-slate-500">{row.examNumber}</span>
                        )}
                      </td>
                      <td className="border border-slate-200 px-2 py-1 text-center">
                        <button
                          type="button"
                          onClick={() =>
                            setManualAttendanceOverride((prev) => ({
                              ...prev,
                              [row.studentName.toLowerCase()]: row.status === 'Hadir' ? 'Tidak Hadir' : 'Hadir',
                            }))
                          }
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold cursor-pointer ${
                            row.status === 'Hadir'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {row.status}
                        </button>
                      </td>
                      <td className="border border-slate-200 px-2 py-1 w-32 h-11 align-middle">
                        {isOdd && (
                          <div className="flex items-center gap-1">
                            <span className="text-[10px] text-slate-500">{row.number}.</span>
                            {row.signatureDataUrl && (
                              <img src={row.signatureDataUrl} alt={`TTD ${row.studentName}`} className="h-8 max-w-[84px] object-contain" />
                            )}
                          </div>
                        )}
                      </td>
                      <td className="border border-slate-200 px-2 py-1 w-32 h-11 align-middle">
                        {!isOdd && (
                          <div className="flex items-center gap-1">
                            <span className="text-[10px] text-slate-500">{row.number}.</span>
                            {row.signatureDataUrl && (
                              <img src={row.signatureDataUrl} alt={`TTD ${row.studentName}`} className="h-8 max-w-[84px] object-contain" />
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <details className="rounded border border-slate-200 bg-slate-50 px-3 py-2">
          <summary className="cursor-pointer font-semibold text-slate-700 flex items-center gap-1">
            <Plus className="h-3.5 w-3.5" />
            <span>Tambahkan Daftar Nama Siswa Manual (jika belum ada di database kelas)</span>
          </summary>
          <textarea
            rows={3}
            value={manualNamesInput}
            onChange={(e) => setManualNamesInput(e.target.value)}
            placeholder="Tempel 1 nama siswa per baris..."
            className="mt-2 w-full rounded border border-slate-300 bg-white px-2.5 py-2 text-xs"
          />
        </details>
      </div>

      {/* Action Bar: Kirim Kepanitiaan, PDF, Word, Drive, WA */}
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white p-4">
        <button
          type="button"
          onClick={() => void handleSendToCommittee()}
          disabled={submitting}
          className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50 cursor-pointer"
        >
          {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
          <span>Kirim ke Kepanitiaan Ujian</span>
        </button>
        <button
          type="button"
          onClick={() => exportBeritaAcaraAbsensiGabungPdf(currentRecord)}
          className="inline-flex items-center gap-1.5 rounded-md border border-indigo-300 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-900 hover:bg-indigo-100 cursor-pointer"
        >
          <Scissors className="h-3.5 w-3.5" />
          <span>Unduh PDF (A4 Landscape + Gunting)</span>
        </button>
        <button
          type="button"
          onClick={() => void exportBeritaAcaraAbsensiGabungWord(currentRecord)}
          className="inline-flex items-center gap-1.5 rounded-md border border-violet-300 bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-900 hover:bg-violet-100 cursor-pointer"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Unduh Word (A4 Landscape + Gunting)</span>
        </button>
        <button
          type="button"
          onClick={() => void handleSaveToDrive()}
          disabled={uploadingDrive}
          className="inline-flex items-center gap-1.5 rounded-md border border-sky-300 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-50 cursor-pointer"
        >
          {uploadingDrive ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CloudUpload className="h-3.5 w-3.5" />}
          <span>Simpan Google Drive</span>
        </button>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Kirim WA</span>
        </a>
      </div>
    </div>
  );
}
