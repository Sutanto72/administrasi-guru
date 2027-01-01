import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  KeyRound,
  Loader2,
  Lock,
  PauseCircle,
  PlayCircle,
  RefreshCw,
  Save,
  Send,
  ShieldCheck,
  WifiOff,
  XCircle,
} from 'lucide-react';
import { CLASSROOM_NAMES } from '../../lib/constants';
import { getMenuTheme } from '../../lib/menuColors';
import {
  isSemesterExamPreset,
  isTokenProtectedExamPreset,
  TKA_REFERENCE_URL,
} from '../../lib/bankSoalLibrary';
import {
  buildStudentIdentityKey,
  checkStudentLockServer,
  fetchActiveAttempt,
  fetchAllBankSoalPackets,
  fetchPublishedPackets,
  findPacketLockLocal,
  loadAttemptLocal,
  packetMatchesClass,
  stripKeysForStudent,
  submitStudentAttempt,
  syncAttemptToServer,
  verifyBankSoalExamToken,
} from '../../lib/bankSoalStore';
import type {
  BankSoalAttemptRecord,
  BankSoalPublicPacket,
  BankSoalSubmissionRecord,
} from '../../lib/bankSoalTypes';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface RuangMuridBankSoalPanelProps {
  user: AuthUser | null;
  selectedSubject: string;
  isTeacherPreview?: boolean;
  previewPacketId?: string;
  onExitPreview?: () => void;
}

function formatTimer(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function RuangMuridBankSoalPanel({
  user,
  selectedSubject,
  isTeacherPreview = false,
  previewPacketId,
  onExitPreview,
}: RuangMuridBankSoalPanelProps) {
  const [packets, setPackets] = useState<BankSoalPublicPacket[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterAllSubjects, setFilterAllSubjects] = useState(!isTeacherPreview);
  const [filterClass, setFilterClass] = useState<string>('Semua Kelas');
  const [examFilter, setExamFilter] = useState<'semua' | 'latihan' | 'ujian' | 'tka'>('semua');

  // Paket aktif & gerbang identitas / token
  const [activePacket, setActivePacket] = useState<BankSoalPublicPacket | null>(null);
  const [pendingGatePacket, setPendingGatePacket] = useState<BankSoalPublicPacket | null>(null);
  const [sessionToken, setSessionToken] = useState<string | undefined>(undefined);
  const [proctorInfo, setProctorInfo] = useState<{ roomCode?: string; proctorName?: string } | null>(null);

  // Identitas murid
  const [studentName, setStudentName] = useState(isTeacherPreview ? 'Pratinjau Guru' : user?.fullName || '');
  const [studentClass, setStudentClass] = useState('XI1');
  const [nisn, setNisn] = useState(isTeacherPreview ? 'PREVIEW-001' : '');
  const [tokenInput, setTokenInput] = useState('');
  const [verifyingToken, setVerifyingToken] = useState(false);
  const [checkingLock, setCheckingLock] = useState(false);

  // State pengerjaan interaktif
  const [pgAnswers, setPgAnswers] = useState<Record<string, string>>({});
  const [complexAnswers, setComplexAnswers] = useState<Record<string, string[]>>({});
  const [kategoriAnswers, setKategoriAnswers] = useState<Record<string, Record<string, boolean>>>({});
  const [uraianAnswers, setUraianAnswers] = useState<Record<string, string>>({});
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [timerPaused, setTimerPaused] = useState(false);
  const [pauseReason, setPauseReason] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );
  const [lastSavedText, setLastSavedText] = useState<string | null>(null);
  const [resumeBanner, setResumeBanner] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<BankSoalSubmissionRecord | null>(null);
  const [lockRefreshTick, setLockRefreshTick] = useState(0);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    title?: string;
    message: string;
  } | null>(null);

  const autoSubmittedRef = useRef(false);
  const stateRef = useRef({
    activePacket,
    studentName,
    studentClass,
    nisn,
    remainingSeconds,
    pgAnswers,
    complexAnswers,
    kategoriAnswers,
    uraianAnswers,
    result,
  });

  useEffect(() => {
    stateRef.current = {
      activePacket,
      studentName,
      studentClass,
      nisn,
      remainingSeconds,
      pgAnswers,
      complexAnswers,
      kategoriAnswers,
      uraianAnswers,
      result,
    };
  });

  useEffect(() => {
    if (!isTeacherPreview && user?.fullName && !studentName) {
      setStudentName(user.fullName);
    }
  }, [isTeacherPreview, user, studentName]);

  const loadPackets = useCallback(async () => {
    setLoading(true);
    try {
      if (isTeacherPreview) {
        const res = await fetchAllBankSoalPackets(
          filterAllSubjects ? undefined : { subject: selectedSubject },
        );
        const mapped = (res.data || []).map((p) => stripKeysForStudent(p, false));
        setPackets(mapped);
        if (previewPacketId) {
          const target = mapped.find((p) => p.id === previewPacketId);
          if (target) {
            setActivePacket(target);
            setRemainingSeconds(target.durationMinutes * 60);
          }
        }
      } else {
        const res = await fetchPublishedPackets(
          filterAllSubjects ? undefined : { subject: selectedSubject },
        );
        setPackets(res.data || []);
      }
    } finally {
      setLoading(false);
    }
  }, [isTeacherPreview, filterAllSubjects, selectedSubject, previewPacketId]);

  useEffect(() => {
    void loadPackets();
  }, [loadPackets]);

  const visiblePackets = useMemo(() => {
    return packets.filter((pkt) => {
      if (!isTeacherPreview && filterClass !== 'Semua Kelas' && !packetMatchesClass(pkt, filterClass)) {
        return false;
      }
      if (examFilter === 'ujian') return isTokenProtectedExamPreset(pkt.presetId);
      if (examFilter === 'tka') return pkt.presetId === 'tka';
      if (examFilter === 'latihan') return !isTokenProtectedExamPreset(pkt.presetId) && pkt.presetId !== 'tka';
      return true;
    });
  }, [packets, isTeacherPreview, filterClass, examFilter]);

  const buildAttemptSnapshot = useCallback(
    (status: 'in_progress' | 'paused'): BankSoalAttemptRecord | null => {
      const s = stateRef.current;
      if (!s.activePacket || isTeacherPreview || s.result) return null;
      const studentKey = buildStudentIdentityKey({
        className: s.studentClass,
        studentName: s.studentName || 'murid',
        nisn: s.nisn,
        examNumber: s.nisn,
      });
      const nowIso = new Date().toISOString();
      return {
        id: `att-${s.activePacket.id}-${studentKey}`,
        packetId: s.activePacket.id,
        studentKey,
        studentName: s.studentName || 'Murid',
        className: s.studentClass,
        nisn: s.nisn || undefined,
        examNumber: s.nisn || undefined,
        remainingSeconds: Math.max(0, s.remainingSeconds),
        totalSeconds: s.activePacket.durationMinutes * 60,
        status,
        pgAnswers: s.pgAnswers,
        uraianAnswers: s.uraianAnswers,
        complexAnswers: s.complexAnswers,
        kategoriAnswers: s.kategoriAnswers,
        flaggedIds: {},
        pausedAt: status === 'paused' ? nowIso : undefined,
        lastSavedAt: nowIso,
      };
    },
    [isTeacherPreview],
  );

  // Simpan otomatis setiap 10 detik ke database & HP murid
  useEffect(() => {
    if (!activePacket || result || isTeacherPreview || timerPaused) return;
    const interval = window.setInterval(() => {
      const snap = buildAttemptSnapshot('in_progress');
      if (!snap) return;
      void syncAttemptToServer(snap, false).then(() => {
        setLastSavedText(
          `Tersimpan otomatis ${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`,
        );
      });
    }, 10000);
    return () => window.clearInterval(interval);
  }, [activePacket, result, isTeacherPreview, timerPaused, buildAttemptSnapshot]);

  // Pause otomatis saat internet putus, tab keluar / aplikasi ditutup, atau error
  useEffect(() => {
    if (!activePacket || result || isTeacherPreview) return;

    const pauseAndFlush = (reason: string, keepalive = false) => {
      setTimerPaused(true);
      setPauseReason(reason);
      const snap = buildAttemptSnapshot('paused');
      if (snap) {
        void syncAttemptToServer(snap, keepalive);
      }
    };

    const handleOffline = () => {
      setIsOffline(true);
      pauseAndFlush('Koneksi internet terputus — waktu dijeda otomatis & jawaban aman tersimpan.');
    };
    const handleOnline = () => {
      setIsOffline(false);
      const snap = buildAttemptSnapshot('in_progress');
      if (snap) {
        void syncAttemptToServer(snap, false);
        const mins = Math.max(1, Math.ceil(snap.remainingSeconds / 60));
        setResumeBanner(`Ujian dilanjutkan, sisa waktu Anda ${mins} Menit`);
      }
      setTimerPaused(false);
      setPauseReason(null);
    };
    const handleVisibility = () => {
      if (document.hidden) {
        pauseAndFlush('Aplikasi berpindah ke latar belakang — waktu dijeda otomatis.', true);
      }
    };
    const handlePageHide = () => {
      pauseAndFlush('Aplikasi ditutup sementara — jawaban & sisa waktu tersimpan otomatis.', true);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handlePageHide);
    };
  }, [activePacket, result, isTeacherPreview, buildAttemptSnapshot]);

  // Hitung mundur timer & auto-submit saat waktu habis (00:00)
  const performSubmit = useCallback(
    async (isAutoTimeUp = false) => {
      const s = stateRef.current;
      if (!s.activePacket || submitting || s.result) return;
      if (isTeacherPreview) {
        setNotice({
          variant: 'info',
          title: 'Mode Pratinjau Guru',
          message: 'Ini hanya pratinjau tampilan murid. Jawaban tidak dikirim atau dikunci pada database nilai.',
        });
        return;
      }
      if (!s.studentName.trim()) {
        setNotice({ variant: 'warning', message: 'Silakan isi Nama Lengkap Anda sebelum mengirim jawaban.' });
        return;
      }

      setSubmitting(true);
      setNotice(null);
      try {
        const usedSeconds = Math.max(0, s.activePacket.durationMinutes * 60 - s.remainingSeconds);
        const res = await submitStudentAttempt({
          packetId: s.activePacket.id,
          studentName: s.studentName.trim(),
          className: s.studentClass,
          nisn: s.nisn.trim() || undefined,
          examNumber: s.nisn.trim() || undefined,
          examSessionToken: sessionToken,
          pgAnswers: s.pgAnswers,
          uraianAnswers: s.uraianAnswers,
          complexAnswers: s.complexAnswers,
          kategoriAnswers: s.kategoriAnswers,
          durationUsedSeconds: usedSeconds,
        });
        setResult(res.data);
        setLockRefreshTick((n) => n + 1);
        setResumeBanner(null);
        setTimerPaused(false);
        const extra = isSemesterExamPreset(res.data.presetId)
          ? ' Hasil ujian semester juga otomatis diteruskan ke Panitia Ujian & antrean Google Drive Ketua.'
          : '';
        setNotice({
          variant: 'success',
          title: isAutoTimeUp
            ? 'Waktu Habis — Jawaban Dikirim Otomatis'
            : 'Nilai Anda sudah terkirim ke Guru dan tersimpan.',
          message: `Nilai Anda sudah terkirim ke Guru dan tersimpan.${extra}`,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        setNotice({
          variant: 'error',
          message: err instanceof Error ? err.message : 'Gagal mengirim jawaban. Jawaban Anda tetap tersimpan di HP.',
        });
      } finally {
        setSubmitting(false);
      }
    },
    [isTeacherPreview, sessionToken, submitting],
  );

  useEffect(() => {
    if (!activePacket || result || timerPaused || isTeacherPreview) return;
    if (remainingSeconds <= 0) {
      if (!autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        void performSubmit(true);
      }
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activePacket, result, timerPaused, isTeacherPreview, remainingSeconds, performSubmit]);

  function applyAttemptOrFresh(pkt: BankSoalPublicPacket, attempt: BankSoalAttemptRecord | null) {
    autoSubmittedRef.current = false;
    setActivePacket(pkt);
    setPendingGatePacket(null);
    setResult(null);
    setTimerPaused(false);
    setPauseReason(null);
    setNotice(null);
    if (attempt && attempt.remainingSeconds > 0) {
      setPgAnswers(attempt.pgAnswers || {});
      setUraianAnswers(attempt.uraianAnswers || {});
      setComplexAnswers(attempt.complexAnswers || {});
      setKategoriAnswers(attempt.kategoriAnswers || {});
      setRemainingSeconds(attempt.remainingSeconds);
      const mins = Math.max(1, Math.ceil(attempt.remainingSeconds / 60));
      setResumeBanner(`Ujian dilanjutkan, sisa waktu Anda ${mins} Menit`);
    } else {
      setPgAnswers({});
      setUraianAnswers({});
      setComplexAnswers({});
      setKategoriAnswers({});
      setRemainingSeconds(pkt.durationMinutes * 60);
      setResumeBanner(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleOpenPacketCard(pkt: BankSoalPublicPacket) {
    setNotice(null);
    if (isTeacherPreview) {
      applyAttemptOrFresh(pkt, null);
      return;
    }

    if (filterClass !== 'Semua Kelas') {
      setStudentClass(filterClass);
    }

    // Semua paket ber-token (UTS, UAS Ganjil, UAS Genap) WAJIB lewat gerbang token
    if (isTokenProtectedExamPreset(pkt.presetId)) {
      setPendingGatePacket(pkt);
      setTokenInput('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Paket non-token: cek kunci lokal & buka form identitas bila belum diisi
    const activeName = studentName.trim();
    const cls = filterClass !== 'Semua Kelas' ? filterClass : studentClass;
    if (!activeName) {
      setPendingGatePacket(pkt);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCheckingLock(true);
    try {
      const studentKey = buildStudentIdentityKey({
        className: cls,
        studentName: activeName,
        nisn,
        examNumber: nisn,
      });
      const lockRes = await checkStudentLockServer({ packetId: pkt.id, studentKey });
      if (lockRes.isLocked) {
        setNotice({
          variant: 'error',
          title: 'Soal Terkunci — Sudah Dikerjakan',
          message:
            'Anda sudah mengerjakan dan mengirim paket ini. Soal terkunci dan hanya dapat dibuka kembali oleh Guru Mata Pelajaran melalui tombol Buka Kunci / Reset Ulang.',
        });
        return;
      }
      const attempt = await fetchActiveAttempt(pkt.id, studentKey);
      applyAttemptOrFresh(pkt, attempt);
    } finally {
      setCheckingLock(false);
    }
  }

  async function handleGateSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!pendingGatePacket) return;
    setNotice(null);

    if (!studentName.trim()) {
      setNotice({ variant: 'warning', message: 'Nama Lengkap wajib diisi.' });
      return;
    }

    const requiresToken = isTokenProtectedExamPreset(pendingGatePacket.presetId);
    const studentKey = buildStudentIdentityKey({
      className: studentClass,
      studentName: studentName.trim(),
      nisn: nisn.trim(),
      examNumber: nisn.trim(),
    });

    if (requiresToken) {
      if (!nisn.trim()) {
        setNotice({ variant: 'warning', message: 'Nomor Peserta / NISN wajib diisi untuk ujian ber-token.' });
        return;
      }
      const cleanedToken = tokenInput.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
      if (cleanedToken.length < 4) {
        setNotice({
          variant: 'warning',
          message: 'Masukkan Token Ujian 6 Digit dari Pengawas. Soal tetap terkunci tanpa token aktif.',
        });
        return;
      }
      setVerifyingToken(true);
      try {
        const res = await verifyBankSoalExamToken({
          packetId: pendingGatePacket.id,
          studentName: studentName.trim(),
          examNumber: nisn.trim(),
          className: studentClass,
          token: cleanedToken,
        });
        setSessionToken(res.sessionToken);
        setProctorInfo({ roomCode: res.roomCode, proctorName: res.proctorName });
        const localAttempt = loadAttemptLocal(pendingGatePacket.id, studentKey);
        const bestAttempt =
          res.activeAttempt && localAttempt
            ? Date.parse(res.activeAttempt.lastSavedAt) >= Date.parse(localAttempt.lastSavedAt)
              ? res.activeAttempt
              : localAttempt
            : res.activeAttempt || localAttempt;
        applyAttemptOrFresh(res.packet, bestAttempt || null);
      } catch (err) {
        setNotice({
          variant: 'error',
          title: 'Token Ditolak / Soal Terkunci',
          message: err instanceof Error ? err.message : 'Token ujian tidak valid atau sudah kedaluwarsa.',
        });
      } finally {
        setVerifyingToken(false);
      }
      return;
    }

    // Non-token gate
    setCheckingLock(true);
    try {
      const lockRes = await checkStudentLockServer({ packetId: pendingGatePacket.id, studentKey });
      if (lockRes.isLocked) {
        setNotice({
          variant: 'error',
          title: 'Soal Terkunci — Sudah Dikerjakan',
          message:
            'Anda sudah menyelesaikan paket soal ini. Hubungi Guru Mata Pelajaran untuk reset ulang.',
        });
        return;
      }
      const attempt = await fetchActiveAttempt(pendingGatePacket.id, studentKey);
      applyAttemptOrFresh(pendingGatePacket, attempt);
    } finally {
      setCheckingLock(false);
    }
  }

  function exitToList() {
    if (activePacket && !result && !isTeacherPreview) {
      const snap = buildAttemptSnapshot('paused');
      if (snap) {
        void syncAttemptToServer(snap, true);
      }
    }
    setActivePacket(null);
    setPendingGatePacket(null);
    setResult(null);
    setResumeBanner(null);
    setTimerPaused(false);
    setPauseReason(null);
    setNotice(null);
  }

  function handleToggleComplex(qId: string, key: string) {
    setComplexAnswers((prev) => {
      const cur = prev[qId] || [];
      const next = cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key].sort();
      return { ...prev, [qId]: next };
    });
  }

  function handlePickKategori(qId: string, statementId: string, val: boolean) {
    setKategoriAnswers((prev) => ({
      ...prev,
      [qId]: { ...(prev[qId] || {}), [statementId]: val },
    }));
  }

  const answeredCount = useMemo(() => {
    if (!activePacket) return 0;
    return activePacket.questions.filter((q) => {
      const fmt = q.questionFormat || (q.type === 'Uraian' ? 'Uraian' : 'PG');
      if (fmt === 'PG_KOMPLEKS') return (complexAnswers[q.id] || []).length > 0;
      if (fmt === 'PG_KATEGORI') {
        const stCount = q.statements?.length || 0;
        return stCount > 0 && Object.keys(kategoriAnswers[q.id] || {}).length === stCount;
      }
      if (fmt === 'Uraian') return Boolean((uraianAnswers[q.id] || '').trim());
      return Boolean(pgAnswers[q.id]);
    }).length;
  }, [activePacket, pgAnswers, complexAnswers, kategoriAnswers, uraianAnswers]);

  // -------------------------------------------------------------------------
  // A. GERBANG IDENTITAS / TOKEN 6 DIGIT
  // -------------------------------------------------------------------------
  if (pendingGatePacket && !activePacket) {
    const needsToken = isTokenProtectedExamPreset(pendingGatePacket.presetId);
    return (
      <div className="space-y-4">
        {isTeacherPreview && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-2.5 text-xs text-indigo-950">
            <span className="inline-flex items-center gap-1.5 font-bold">
              <Eye className="h-4 w-4 text-indigo-700" />
              Mode Pratinjau Guru — Lihat Sebagai Murid (sumber data sama dari bank_soal)
            </span>
            {onExitPreview && (
              <button
                type="button"
                onClick={onExitPreview}
                className="rounded-md bg-indigo-700 px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
              >
                Kembali ke Mode Guru
              </button>
            )}
          </div>
        )}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4 max-w-2xl mx-auto">
          <button
            type="button"
            onClick={() => setPendingGatePacket(null)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Daftar Soal</span>
          </button>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
              {needsToken ? <KeyRound className="h-3.5 w-3.5" /> : <ClipboardCheck className="h-3.5 w-3.5" />}
              <span>{needsToken ? 'Masukkan Token Ujian (6 Digit)' : 'Konfirmasi Identitas Murid'}</span>
            </div>
            <h3 className="text-lg font-extrabold text-navy-900">{pendingGatePacket.title}</h3>
            <p className="text-xs text-slate-600">
              {pendingGatePacket.subjectName} · {pendingGatePacket.questionCount} soal · {pendingGatePacket.durationMinutes} menit
              {pendingGatePacket.bookTitle ? ` · Buku: ${pendingGatePacket.bookTitle}` : ''}
            </p>
          </div>

          {needsToken && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900">
              <strong>Soal Terkunci:</strong> Ujian ini tidak dapat dibuka sebelum Anda memasukkan{' '}
              <strong>Token 6 Digit</strong> yang diberikan Pengawas Ujian saat jam ujian berlangsung.
            </div>
          )}

          {notice && <NoticeBanner variant={notice.variant} title={notice.title} message={notice.message} />}

          <form onSubmit={(e) => void handleGateSubmit(e)} className="space-y-3 text-xs">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Nama Lengkap Murid *</label>
                <input
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Nama sesuai daftar absen"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">Kelas *</label>
                <select
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                >
                  {CLASSROOM_NAMES.map((c) => (
                    <option key={c} value={c}>Kelas {c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className={`grid gap-3 ${needsToken ? 'sm:grid-cols-2' : ''}`}>
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  {needsToken ? 'NISN / No. Peserta Ujian *' : 'NISN (Opsional)'}
                </label>
                <input
                  required={needsToken}
                  value={nisn}
                  onChange={(e) => setNisn(e.target.value)}
                  placeholder={needsToken ? 'Contoh: 0081234567' : '10 digit NISN'}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
                />
              </div>
              {needsToken && (
                <div>
                  <label className="mb-1 block font-bold text-indigo-900">Masukkan Token Ujian (6 Digit) *</label>
                  <input
                    required
                    maxLength={8}
                    value={tokenInput}
                    onChange={(e) =>
                      setTokenInput(e.target.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase())
                    }
                    placeholder="Contoh: AB12CD"
                    className="w-full rounded-lg border-2 border-indigo-400 bg-indigo-50/40 px-3 py-2 font-mono text-sm font-extrabold uppercase tracking-widest text-navy-900 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPendingGatePacket(null)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={verifyingToken || checkingLock}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
              >
                {(verifyingToken || checkingLock) ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : needsToken ? (
                  <KeyRound className="h-4 w-4" />
                ) : (
                  <PlayCircle className="h-4 w-4" />
                )}
                <span>{needsToken ? 'Verifikasi Token & Buka Soal' : 'Mulai / Lanjutkan Soal'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // B. TAMPILAN PENGERJAAN SOAL AKTIF
  // -------------------------------------------------------------------------
  if (activePacket) {
    return (
      <div className="space-y-4">
        {isTeacherPreview && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-2.5 text-xs text-indigo-950">
            <span className="inline-flex items-center gap-1.5 font-bold">
              <Eye className="h-4 w-4 text-indigo-700" />
              Mode Pratinjau Guru — Lihat Sebagai Murid (data tunggal dari bank_soal · tanpa kunci jawaban)
            </span>
            {onExitPreview && (
              <button
                type="button"
                onClick={onExitPreview}
                className="rounded-md bg-indigo-700 px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
              >
                Kembali ke Mode Guru
              </button>
            )}
          </div>
        )}

        {/* Header Sticky Timer & Auto-Save */}
        <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-white/95 p-4 shadow-sm backdrop-blur-sm">
          <div className="min-w-0">
            <button
              type="button"
              onClick={exitToList}
              className="mb-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{result ? 'Kembali ke Daftar Soal' : 'Keluar Sementara (Jawaban & Waktu Tersimpan)'}</span>
            </button>
            <h3 className="text-base font-bold text-navy-900">{activePacket.title}</h3>
            <p className="text-xs text-slate-600">
              {activePacket.subjectName} · {activePacket.presetLabel} · KKTP {activePacket.kktp}
              {proctorInfo?.roomCode ? ` · Ruang ${proctorInfo.roomCode}` : ''}
            </p>
            {activePacket.bookTitle && (
              <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <BookOpen className="h-3 w-3" />
                <span>Acuan Buku: {activePacket.bookChapterLabel ? `${activePacket.bookChapterLabel} — ` : ''}{activePacket.bookTitle}</span>
              </p>
            )}
          </div>

          {!result && (
            <div className="flex flex-wrap items-center gap-2">
              {!isTeacherPreview && (
                <div className="hidden sm:flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] font-semibold text-slate-600">
                  {isOffline ? (
                    <>
                      <WifiOff className="h-3.5 w-3.5 text-rose-600" />
                      <span className="text-rose-700">Offline (Dijeda)</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{lastSavedText || 'Auto-save tiap 10 dtk'}</span>
                    </>
                  )}
                </div>
              )}
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-center">
                <p className="text-[10px] font-semibold text-slate-500">Terjawab</p>
                <p className="font-mono text-sm font-bold text-navy-900">
                  {answeredCount}/{activePacket.questions.length}
                </p>
              </div>
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 font-mono text-sm font-bold ${
                  timerPaused
                    ? 'border-amber-400 bg-amber-50 text-amber-800'
                    : remainingSeconds <= 180
                      ? 'border-rose-300 bg-rose-50 text-rose-700'
                      : 'border-emerald-300 bg-emerald-50 text-emerald-800'
                }`}
              >
                {timerPaused ? <PauseCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                <span>{formatTimer(remainingSeconds)}</span>
              </div>
            </div>
          )}
        </div>

        {resumeBanner && !result && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-300 bg-sky-50 px-4 py-3 text-xs font-bold text-sky-950">
            <span className="inline-flex items-center gap-2">
              <PlayCircle className="h-4 w-4 text-sky-700" />
              {resumeBanner}
            </span>
            <span className="text-[11px] font-normal text-sky-800">
              Seluruh jawaban terakhir Anda telah dipulihkan otomatis.
            </span>
          </div>
        )}

        {timerPaused && !result && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-amber-400 bg-amber-50 px-4 py-3 text-xs text-amber-950">
            <span className="inline-flex items-center gap-2 font-bold">
              <PauseCircle className="h-4 w-4 text-amber-700" />
              {pauseReason || 'Waktu ujian dijeda sementara karena gangguan.'}
            </span>
            {!isOffline && (
              <button
                type="button"
                onClick={() => {
                  const mins = Math.max(1, Math.ceil(remainingSeconds / 60));
                  setResumeBanner(`Ujian dilanjutkan, sisa waktu Anda ${mins} Menit`);
                  setTimerPaused(false);
                  setPauseReason(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer"
              >
                <PlayCircle className="h-3.5 w-3.5" />
                <span>Lanjutkan Ujian</span>
              </button>
            )}
          </div>
        )}

        {notice && <NoticeBanner variant={notice.variant} title={notice.title} message={notice.message} />}

        {/* HASIL SETELAH SUBMIT */}
        {result ? (
          <div className="space-y-4">
            <div className="rounded-2xl border-2 border-emerald-300 bg-white p-6 text-center space-y-2.5">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Nilai Anda sudah terkirim ke Guru dan tersimpan.
              </p>
              <p className="font-mono text-5xl font-extrabold text-navy-900">
                {result.pgTotal > 0 ? result.score : 'Terkirim'}
              </p>
              <p className="text-sm font-semibold text-slate-700">
                {result.studentName} · Kelas {result.className}
              </p>
              {result.pgTotal > 0 && (
                <p className="text-xs text-slate-600">
                  Skor Otomatis Benar: <strong>{result.pgCorrect}</strong> dari{' '}
                  <strong>{result.pgTotal}</strong> butir · KKTP {result.kktp}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold ${
                    result.pgTotal === 0
                      ? 'bg-blue-100 text-blue-800'
                      : result.status.includes('Tuntas')
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {result.status.includes('Tuntas') ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  <span>{result.pgTotal === 0 ? 'Jawaban Essay Menunggu Koreksi Guru' : result.status}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                  <Lock className="h-3.5 w-3.5 text-rose-600" />
                  <span>Terkunci (Reset oleh Guru)</span>
                </span>
              </div>
              {isSemesterExamPreset(result.presetId) && (
                <p className="mx-auto max-w-lg rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2 text-[11px] text-sky-900">
                  Nilai Ujian Semester juga otomatis diteruskan ke <strong>Panitia Ujian</strong> dan disiapkan untuk arsip{' '}
                  <strong>Google Drive Ketua Panitia</strong>.
                </p>
              )}
            </div>

            {activePacket.showExplanationAfterSubmit && result.feedback && (
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-navy-900">Kunci Jawaban &amp; Pembahasan (Diaktifkan Guru)</h4>
                {activePacket.questions.map((q, idx) => {
                  const fb = result.feedback?.find((f) => f.questionId === q.id);
                  const fmt = q.questionFormat || (q.type === 'Uraian' ? 'Uraian' : 'PG');
                  return (
                    <div key={q.id} className="rounded-lg border border-slate-200 bg-white p-4 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-bold text-white">
                          No. {idx + 1}
                        </span>
                        {fmt !== 'Uraian' && (
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                              fb?.isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {fb?.isCorrect ? 'Benar' : 'Belum Tepat'}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-slate-900">{q.questionText}</p>
                      {fmt === 'PG' && fb?.correctAnswer && (
                        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-950">
                          <strong>Kunci: {fb.correctAnswer}</strong>
                          {fb.explanation && <span> — {fb.explanation}</span>}
                        </div>
                      )}
                      {fmt === 'PG_KOMPLEKS' && fb?.correctAnswers && (
                        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-950">
                          <strong>Kunci Jawaban (Multi): {fb.correctAnswers.join(', ')}</strong>
                          {fb.explanation && <span> — {fb.explanation}</span>}
                        </div>
                      )}
                      {fmt === 'PG_KATEGORI' && fb?.correctStatements && (
                        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-950 space-y-1">
                          {fb.correctStatements.map((st) => (
                            <p key={st.id}>
                              • {st.text} — <strong>{st.isTrue ? 'Benar' : 'Salah'}</strong>
                            </p>
                          ))}
                          {fb.explanation && <p className="pt-1 italic">{fb.explanation}</p>}
                        </div>
                      )}
                      {fmt === 'Uraian' && (
                        <div className="space-y-1.5 text-xs">
                          <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-slate-700">
                            <strong>Jawaban Anda:</strong> {fb?.selectedAnswer || '(kosong)'}
                          </div>
                          {fb?.modelAnswer && (
                            <div className="rounded-md border border-violet-200 bg-violet-50 px-3 py-2 text-violet-950">
                              <strong>Acuan Jawaban Ideal:</strong> {fb.modelAnswer}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={exitToList}
                className="rounded-lg bg-navy-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-navy-800 cursor-pointer"
              >
                Kembali ke Daftar Paket Soal
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
              <p>
                <strong>Petunjuk:</strong> {activePacket.instructions}
              </p>
              {activePacket.presetId === 'tka' && (
                <a
                  href={TKA_REFERENCE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-semibold text-indigo-700 hover:underline"
                >
                  Kerangka TKA Kemendikdasmen ↗
                </a>
              )}
            </div>

            {activePacket.questions.map((q, idx) => {
              const fmt = q.questionFormat || (q.type === 'Uraian' ? 'Uraian' : 'PG');
              return (
                <div key={q.id} className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-bold text-white">
                      No. {idx + 1}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                      {fmt === 'PG_KOMPLEKS'
                        ? 'PG Kompleks (Pilih >1)'
                        : fmt === 'PG_KATEGORI'
                          ? 'PG Kategori (Benar / Salah)'
                          : fmt === 'Uraian'
                            ? 'Essay / Uraian'
                            : 'Pilihan Ganda'}
                    </span>
                    {q.cognitiveLevel && (
                      <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                        {q.cognitiveLevel}
                      </span>
                    )}
                    <span className="text-[10px] text-slate-500">{q.topic}</span>
                  </div>

                  <p className="text-sm font-medium leading-relaxed text-slate-900">{q.questionText}</p>

                  {fmt === 'PG' && q.options && (
                    <div className="grid gap-2">
                      {q.options.map((opt) => {
                        const picked = pgAnswers[q.id] === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setPgAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                            className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-all cursor-pointer ${
                              picked
                                ? 'border-blue-600 bg-blue-600 font-semibold text-white shadow-sm'
                                : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-300 hover:bg-blue-50'
                            }`}
                          >
                            <span className="font-bold shrink-0">{opt.key}.</span>
                            <span>{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {fmt === 'PG_KOMPLEKS' && q.options && (
                    <div className="grid gap-2">
                      <p className="text-[11px] font-semibold text-indigo-700">
                        Pilih semua jawaban yang benar (bisa lebih dari satu):
                      </p>
                      {q.options.map((opt) => {
                        const picked = (complexAnswers[q.id] || []).includes(opt.key);
                        return (
                          <label
                            key={opt.key}
                            className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs transition-all cursor-pointer ${
                              picked
                                ? 'border-indigo-600 bg-indigo-50 font-semibold text-indigo-950'
                                : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-indigo-300'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={picked}
                              onChange={() => handleToggleComplex(q.id, opt.key)}
                              className="mt-0.5 rounded border-slate-300"
                            />
                            <span className="font-bold shrink-0">{opt.key}.</span>
                            <span>{opt.text}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {fmt === 'PG_KATEGORI' && q.statements && (
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                          <tr>
                            <th className="px-3 py-2">Pernyataan</th>
                            <th className="px-3 py-2 text-center w-24">Benar</th>
                            <th className="px-3 py-2 text-center w-24">Salah</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {q.statements.map((st) => {
                            const val = kategoriAnswers[q.id]?.[st.id];
                            return (
                              <tr key={st.id}>
                                <td className="px-3 py-2.5 text-slate-800">{st.text}</td>
                                <td className="px-2 py-2 text-center">
                                  <button
                                    type="button"
                                    onClick={() => handlePickKategori(q.id, st.id, true)}
                                    className={`rounded-md border px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                                      val === true
                                        ? 'border-emerald-600 bg-emerald-600 text-white'
                                        : 'border-slate-300 bg-white text-slate-700'
                                    }`}
                                  >
                                    Benar
                                  </button>
                                </td>
                                <td className="px-2 py-2 text-center">
                                  <button
                                    type="button"
                                    onClick={() => handlePickKategori(q.id, st.id, false)}
                                    className={`rounded-md border px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                                      val === false
                                        ? 'border-rose-600 bg-rose-600 text-white'
                                        : 'border-slate-300 bg-white text-slate-700'
                                    }`}
                                  >
                                    Salah
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {fmt === 'Uraian' && (
                    <textarea
                      rows={4}
                      value={uraianAnswers[q.id] || ''}
                      onChange={(e) => setUraianAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      placeholder="Tuliskan jawaban essay Anda secara jelas dan terstruktur..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                    />
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="text-xs text-emerald-950 space-y-0.5">
                <p className="font-bold">Sudah selesai memeriksa seluruh jawaban?</p>
                <p>
                  Setelah dikirim, soal otomatis <strong>terkunci</strong> dan nilai langsung terkirim ke Guru Mapel.
                  {!activePacket.showExplanationAfterSubmit && ' Kunci & pembahasan disembunyikan oleh Guru.'}
                </p>
              </div>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void performSubmit(false)}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 cursor-pointer whitespace-nowrap"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                <span>{isTeacherPreview ? 'Simulasi Kirim (Pratinjau)' : 'Kirim Jawaban Sekarang'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // C. TAMPILAN DAFTAR PAKET `bank_soal`
  // -------------------------------------------------------------------------
  return (
    <div className="space-y-4">
      {isTeacherPreview && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-indigo-300 bg-indigo-50 px-4 py-3 text-xs text-indigo-950">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-indigo-700" />
            <span>
              <strong>Mode Pratinjau Guru — Lihat Sebagai Murid:</strong> Membaca data yang sama persis dari koleksi tunggal{' '}
              <code className="rounded bg-white px-1 font-mono">bank_soal</code> (kunci &amp; pembahasan disembunyikan sebelum selesai).
            </span>
          </div>
          {onExitPreview && (
            <button
              type="button"
              onClick={onExitPreview}
              className="rounded-lg bg-indigo-700 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-800 cursor-pointer"
            >
              Kembali ke Mode Guru
            </button>
          )}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Bank Soal &amp; Ujian Siswa ({visiblePackets.length})
            </h3>
            <p className="text-xs text-slate-600">
              Quiz, Uji Kompetensi, Remedial, Pengayaan, UTS, UAS Ganjil/Genap (wajib Token 6 Digit), dan Latihan TKA Kelas XII.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900"
              aria-label="Filter kelas murid"
            >
              <option value="Semua Kelas">Semua Kelas</option>
              {CLASSROOM_NAMES.map((c) => (
                <option key={c} value={c}>Kelas {c}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setFilterAllSubjects(true)}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                filterAllSubjects ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-indigo-200 bg-indigo-50 text-indigo-800'
              }`}
            >
              Semua Mapel
            </button>
            <button
              type="button"
              onClick={() => setFilterAllSubjects(false)}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                !filterAllSubjects ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-emerald-200 bg-emerald-50 text-emerald-800'
              }`}
            >
              {selectedSubject}
            </button>
            <button
              type="button"
              onClick={() => void loadPackets()}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              title="Segarkan daftar soal"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-2.5">
          {(
            [
              { id: 'semua', label: 'Semua Jenis', on: 'bg-blue-600 text-white border-blue-600', off: 'bg-blue-50 text-blue-800 border-blue-200' },
              { id: 'latihan', label: 'Quiz, Uji Kom., Remedial & Pengayaan', on: 'bg-teal-600 text-white border-teal-600', off: 'bg-teal-50 text-teal-800 border-teal-200' },
              { id: 'ujian', label: 'UTS & UAS (Token)', on: 'bg-amber-600 text-white border-amber-600', off: 'bg-amber-50 text-amber-900 border-amber-200' },
              { id: 'tka', label: 'Latihan TKA XII', on: 'bg-violet-600 text-white border-violet-600', off: 'bg-violet-50 text-violet-800 border-violet-200' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setExamFilter(f.id)}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                examFilter === f.id ? f.on : f.off
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} title={notice.title} message={notice.message} />}

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Memuat paket soal dari bank_soal...
        </div>
      ) : visiblePackets.length === 0 ? (
        <NoticeBanner
          variant="info"
          title="Belum Ada Paket Soal Dipublikasikan"
          message="Guru mata pelajaran dapat membuat soal dari Buku Bacaan di Ruang Guru → Bank Soal, lalu menekan tombol Publikasikan ke Murid."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePackets.map((pkt, idx) => {
            const theme = getMenuTheme(idx);
            const needsToken = isTokenProtectedExamPreset(pkt.presetId);
            void lockRefreshTick;
            const localLock =
              !isTeacherPreview && studentName.trim()
                ? findPacketLockLocal({
                    packetId: pkt.id,
                    className: filterClass !== 'Semua Kelas' ? filterClass : studentClass,
                    nisn,
                    studentName,
                  })
                : null;
            const savedAttempt =
              !isTeacherPreview && !localLock && studentName.trim()
                ? loadAttemptLocal(
                    pkt.id,
                    buildStudentIdentityKey({
                      className: filterClass !== 'Semua Kelas' ? filterClass : studentClass,
                      studentName,
                      nisn,
                    }),
                  )
                : null;

            return (
              <div
                key={pkt.id}
                className={`flex flex-col justify-between overflow-hidden rounded-xl border p-5 ${theme.card}`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${theme.inactiveBadge}`}>
                      {pkt.presetLabel}
                    </span>
                    {isTeacherPreview && (
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                          pkt.status === 'published'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-600 text-white'
                        }`}
                      >
                        {pkt.status === 'published' ? 'Dipublikasikan' : 'Draf'}
                      </span>
                    )}
                    {!isTeacherPreview && localLock && (
                      <span className="inline-flex items-center gap-1 rounded bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        <Lock className="h-3 w-3" />
                        Terkunci
                      </span>
                    )}
                    {!isTeacherPreview && !localLock && needsToken && (
                      <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                        <KeyRound className="h-3 w-3" />
                        Token 6 Digit
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-navy-900">{pkt.title}</h4>
                  <p className="text-xs text-slate-600">
                    {pkt.subjectName} · {pkt.questionCount} soal · {pkt.durationMinutes} menit · KKTP {pkt.kktp}
                  </p>
                  {pkt.bookTitle && (
                    <p className="inline-flex items-center gap-1 rounded bg-white/80 px-2 py-1 text-[11px] font-semibold text-emerald-800 border border-emerald-200">
                      <BookOpen className="h-3 w-3 shrink-0" />
                      <span className="truncate">
                        {pkt.bookChapterLabel ? `${pkt.bookChapterLabel}: ` : ''}{pkt.bookTitle}
                      </span>
                    </p>
                  )}
                  <p className="text-[11px] text-slate-500">
                    Kelas: {pkt.targetClass} · Guru: {pkt.publishedByName}
                  </p>
                  {savedAttempt && (
                    <span className="inline-flex items-center gap-1 rounded bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-900">
                      <Clock className="h-3 w-3" />
                      Lanjutkan ({Math.max(1, Math.ceil(savedAttempt.remainingSeconds / 60))} mnt tersisa)
                    </span>
                  )}
                  {isSemesterExamPreset(pkt.presetId) && (
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      <ShieldCheck className="h-3 w-3" />
                      Otomatis ke Guru &amp; Panitia
                    </span>
                  )}
                </div>

                {localLock ? (
                  <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-center text-[11px] font-bold text-rose-700">
                    Terkunci — Sudah Dikerjakan
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleOpenPacketCard(pkt)}
                    className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-bold transition-all cursor-pointer ${theme.active}`}
                  >
                    {needsToken && !isTeacherPreview ? (
                      <>
                        <KeyRound className="h-3.5 w-3.5" />
                        <span>Masukkan Token Ujian</span>
                      </>
                    ) : savedAttempt ? (
                      <>
                        <PlayCircle className="h-3.5 w-3.5" />
                        <span>Lanjutkan Ujian</span>
                      </>
                    ) : (
                      <>
                        <ClipboardCheck className="h-3.5 w-3.5" />
                        <span>{isTeacherPreview ? 'Lihat Tampilan Soal' : 'Kerjakan Sekarang'}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
