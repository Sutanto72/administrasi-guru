import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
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
import { CLASSROOM_NAMES, SCHOOL_IDENTITY } from '../../lib/constants';
import {
  buildStudentIdentityKey,
  fetchSemesterExamPackets,
  findSemesterExamLockLocal,
  loadAttemptLocal,
  markSemesterExamCompletedLocal,
  submitStudentAttempt,
  syncAttemptToServer,
  verifySemesterExamEntry,
} from '../../lib/bankSoalStore';
import type {
  BankSoalAttemptRecord,
  BankSoalPublicPacket,
  BankSoalSubmissionRecord,
} from '../../lib/bankSoalTypes';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { SignatureCaptureBox } from '../ui/SignatureCaptureBox';

interface RuangUjianSemesterPanelProps {
  user: AuthUser | null;
  defaultSemester?: 'Ganjil' | 'Genap';
}

function formatTimer(sec: number): string {
  const safe = Math.max(0, sec);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatRemainingWords(sec: number): string {
  const safe = Math.max(0, sec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  if (m === 0) return `${s} detik`;
  return `${m} menit ${s} detik`;
}

export function RuangUjianSemesterPanel({
  user,
  defaultSemester,
}: RuangUjianSemesterPanelProps) {
  const initialSemester: 'Ganjil' | 'Genap' =
    defaultSemester || (SCHOOL_IDENTITY.defaultSemester === 'Genap' ? 'Genap' : 'Ganjil');

  // Filter & daftar paket ujian semester (metadata saja, tanpa butir soal sebelum token valid)
  const [semester, setSemester] = useState<'Ganjil' | 'Genap'>(initialSemester);
  const [selectedClass, setSelectedClass] = useState<string>('X1');
  const [packets, setPackets] = useState<BankSoalPublicPacket[]>([]);
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState<'server' | 'local'>('server');

  // Form masuk & verifikasi token pengawas
  const [selectedPacketId, setSelectedPacketId] = useState<string>('');
  const [studentName, setStudentName] = useState(user?.fullName || '');
  const [examNumber, setExamNumber] = useState('');
  const [tokenInput, setTokenInput] = useState('');
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | undefined>(undefined);
  const [verifying, setVerifying] = useState(false);
  const [lockRefreshTick, setLockRefreshTick] = useState(0);

  // Sesi ujian aktif (hanya terisi setelah token diverifikasi server!)
  const [activeSession, setActiveSession] = useState<{
    sessionToken: string;
    roomCode: string;
    proctorName: string;
    packet: BankSoalPublicPacket;
    studentName: string;
    examNumber: string;
    className: string;
  } | null>(null);

  const [pgAnswers, setPgAnswers] = useState<Record<string, string>>({});
  const [complexAnswers, setComplexAnswers] = useState<Record<string, string[]>>({});
  const [kategoriAnswers, setKategoriAnswers] = useState<Record<string, Record<string, boolean>>>({});
  const [uraianAnswers, setUraianAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [timerPaused, setTimerPaused] = useState(false);
  const [pauseReason, setPauseReason] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );
  const [lastSavedText, setLastSavedText] = useState<string | null>(null);
  const [resumeBanner, setResumeBanner] = useState<string | null>(null);
  const [reviewMode, setReviewMode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<BankSoalSubmissionRecord | null>(null);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
    title?: string;
  } | null>(null);

  const autoSubmittedRef = useRef(false);
  const gateFormRef = useRef<HTMLFormElement | null>(null);
  const examRef = useRef({
    activeSession,
    remainingSeconds,
    pgAnswers,
    complexAnswers,
    kategoriAnswers,
    uraianAnswers,
    flaggedIds,
    result,
  });

  useEffect(() => {
    examRef.current = {
      activeSession,
      remainingSeconds,
      pgAnswers,
      complexAnswers,
      kategoriAnswers,
      uraianAnswers,
      flaggedIds,
      result,
    };
  });

  const buildAttemptSnapshot = useCallback((status: 'in_progress' | 'paused'): BankSoalAttemptRecord | null => {
    const s = examRef.current;
    if (!s.activeSession || s.result) return null;
    const studentKey = buildStudentIdentityKey({
      className: s.activeSession.className,
      studentName: s.activeSession.studentName,
      examNumber: s.activeSession.examNumber,
      nisn: s.activeSession.examNumber,
    });
    const nowIso = new Date().toISOString();
    return {
      id: `att-${s.activeSession.packet.id}-${studentKey}`,
      packetId: s.activeSession.packet.id,
      studentKey,
      studentName: s.activeSession.studentName,
      className: s.activeSession.className,
      nisn: s.activeSession.examNumber,
      examNumber: s.activeSession.examNumber,
      remainingSeconds: Math.max(0, s.remainingSeconds),
      totalSeconds: s.activeSession.packet.durationMinutes * 60,
      status,
      pgAnswers: s.pgAnswers,
      uraianAnswers: s.uraianAnswers,
      complexAnswers: s.complexAnswers,
      kategoriAnswers: s.kategoriAnswers,
      flaggedIds: s.flaggedIds,
      pausedAt: status === 'paused' ? nowIso : undefined,
      lastSavedAt: nowIso,
    };
  }, []);

  useEffect(() => {
    if (user?.fullName && !studentName) {
      setStudentName(user.fullName);
    }
  }, [user, studentName]);

  const loadPackets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchSemesterExamPackets({
        className: selectedClass,
        semester,
      });
      setPackets(res.data || []);
      setSource(res.source);
      setSelectedPacketId((prev) =>
        prev && res.data.some((p) => p.id === prev) ? prev : res.data[0]?.id || '',
      );
    } finally {
      setLoading(false);
    }
  }, [selectedClass, semester]);

  useEffect(() => {
    void loadPackets();
  }, [loadPackets]);

  const selectedPacket = useMemo(
    () => packets.find((p) => p.id === selectedPacketId) || null,
    [packets, selectedPacketId],
  );

  const selectedPacketLock = useMemo(() => {
    if (!selectedPacket) return null;
    void lockRefreshTick;
    return findSemesterExamLockLocal({
      packetId: selectedPacket.id,
      className: selectedClass,
      examNumber,
      studentName,
    });
  }, [selectedPacket, selectedClass, examNumber, studentName, lockRefreshTick]);

  const performFinalSubmit = useCallback(
    async (isAutoTimeUp = false) => {
      if (!activeSession || submitting || result) return;
      setSubmitting(true);
      setNotice(null);
      try {
        const usedSeconds = Math.max(
          0,
          activeSession.packet.durationMinutes * 60 - remainingSeconds,
        );
        const res = await submitStudentAttempt({
          packetId: activeSession.packet.id,
          studentName: activeSession.studentName,
          className: activeSession.className,
          nisn: activeSession.examNumber,
          examNumber: activeSession.examNumber,
          examSessionToken: activeSession.sessionToken,
          pgAnswers,
          uraianAnswers,
          complexAnswers,
          kategoriAnswers,
          durationUsedSeconds: usedSeconds,
        });

        markSemesterExamCompletedLocal({
          packetId: activeSession.packet.id,
          className: activeSession.className,
          examNumber: activeSession.examNumber,
          studentName: activeSession.studentName,
          submittedAt: res.data.submittedAt,
          score: res.data.score,
          pgTotal: res.data.pgTotal,
          status: res.data.status,
        });
        setLockRefreshTick((n) => n + 1);
        setReviewMode(false);
        setResumeBanner(null);
        setTimerPaused(false);
        setResult(res.data);
        setNotice({
          variant: 'success',
          title: isAutoTimeUp
            ? 'Waktu Ujian Habis — Jawaban Dikirim Otomatis & Terkunci'
            : 'Nilai Anda sudah terkirim ke Guru dan tersimpan.',
          message:
            'Nilai Anda sudah terkirim ke Guru dan tersimpan. Hasil ujian semester juga otomatis diteruskan ke Panitia Ujian & antrean Google Drive Ketua Panitia.',
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Gagal mengirim jawaban ujian.';
        if (msg.toLowerCase().includes('sudah menyelesaikan') || msg.toLowerCase().includes('sudah pernah dikirim')) {
          markSemesterExamCompletedLocal({
            packetId: activeSession.packet.id,
            className: activeSession.className,
            examNumber: activeSession.examNumber,
            studentName: activeSession.studentName,
            submittedAt: new Date().toISOString(),
          });
          setLockRefreshTick((n) => n + 1);
        }
        setNotice({ variant: 'error', message: msg });
      } finally {
        setSubmitting(false);
      }
    },
    [activeSession, submitting, result, remainingSeconds, pgAnswers, uraianAnswers, complexAnswers, kategoriAnswers],
  );

  // Auto-save setiap 10 detik ke database & HP murid
  useEffect(() => {
    if (!activeSession || result || timerPaused) return;
    const id = window.setInterval(() => {
      const snap = buildAttemptSnapshot('in_progress');
      if (!snap) return;
      void syncAttemptToServer(snap, false).then(() => {
        setLastSavedText(
          `Auto-save ${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`,
        );
      });
    }, 10000);
    return () => window.clearInterval(id);
  }, [activeSession, result, timerPaused, buildAttemptSnapshot]);

  // Pause otomatis saat internet putus / keluar / error
  useEffect(() => {
    if (!activeSession || result) return;
    const pauseAndFlush = (reason: string, keepalive = false) => {
      setTimerPaused(true);
      setPauseReason(reason);
      const snap = buildAttemptSnapshot('paused');
      if (snap) void syncAttemptToServer(snap, keepalive);
    };
    const onOffline = () => {
      setIsOffline(true);
      pauseAndFlush('Koneksi internet putus — timer dijeda otomatis & jawaban tersimpan.');
    };
    const onOnline = () => {
      setIsOffline(false);
      const snap = buildAttemptSnapshot('in_progress');
      if (snap) {
        void syncAttemptToServer(snap, false);
        setResumeBanner(`Ujian dilanjutkan, sisa waktu Anda ${Math.max(1, Math.ceil(snap.remainingSeconds / 60))} Menit`);
      }
      setTimerPaused(false);
      setPauseReason(null);
    };
    const onVisibility = () => {
      if (document.hidden) pauseAndFlush('Aplikasi keluar sementara — timer dijeda otomatis.', true);
    };
    const onPageHide = () => {
      pauseAndFlush('Aplikasi ditutup — jawaban & sisa waktu tersimpan otomatis.', true);
    };
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('beforeunload', onPageHide);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('beforeunload', onPageHide);
    };
  }, [activeSession, result, buildAttemptSnapshot]);

  // Hitung mundur timer ujian aktif + kirim otomatis saat waktu habis (00:00)
  useEffect(() => {
    if (!activeSession || result || timerPaused) return;
    if (remainingSeconds <= 0) {
      if (!autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        void performFinalSubmit(true);
      }
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeSession, result, timerPaused, remainingSeconds, performFinalSubmit]);

  async function handleVerifyAndEnter(e: React.FormEvent) {
    e.preventDefault();
    setNotice(null);

    if (!selectedPacket) {
      setNotice({
        variant: 'warning',
        message: 'Pilih paket mata pelajaran Ujian Semester yang akan dikerjakan terlebih dahulu.',
      });
      return;
    }
    if (selectedPacketLock) {
      setNotice({
        variant: 'error',
        title: 'Akses Ujian Terkunci',
        message: 'Anda sudah menyelesaikan ujian semester ini dan tidak dapat masuk kembali.',
      });
      return;
    }
    if (!studentName.trim() || !examNumber.trim()) {
      setNotice({
        variant: 'warning',
        message: 'Lengkapi Nama Lengkap dan Nomor Peserta Ujian / NISN sebelum masuk.',
      });
      return;
    }
    const cleanedToken = tokenInput.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    if (!cleanedToken) {
      setNotice({
        variant: 'warning',
        message: 'Masukkan token ujian dari Pengawas Ujian. Soal tidak dapat dibuka tanpa token aktif.',
      });
      return;
    }

    setVerifying(true);
    try {
      const res = await verifySemesterExamEntry({
        packetId: selectedPacket.id,
        studentName: studentName.trim(),
        examNumber: examNumber.trim(),
        className: selectedClass,
        semester,
        token: cleanedToken,
        signatureDataUrl: signatureDataUrl || undefined,
      });

      const studentKey = buildStudentIdentityKey({
        className: selectedClass,
        studentName: studentName.trim(),
        examNumber: examNumber.trim(),
        nisn: examNumber.trim(),
      });
      const localAttempt = loadAttemptLocal(res.packet.id, studentKey);
      const bestAttempt =
        res.activeAttempt && localAttempt
          ? Date.parse(res.activeAttempt.lastSavedAt) >= Date.parse(localAttempt.lastSavedAt)
            ? res.activeAttempt
            : localAttempt
          : res.activeAttempt || localAttempt;

      autoSubmittedRef.current = false;
      setActiveSession({
        sessionToken: res.sessionToken,
        roomCode: res.roomCode,
        proctorName: res.proctorName,
        packet: res.packet,
        studentName: studentName.trim(),
        examNumber: examNumber.trim(),
        className: selectedClass,
      });
      setTimerPaused(false);
      setPauseReason(null);
      if (bestAttempt && bestAttempt.remainingSeconds > 0) {
        setPgAnswers(bestAttempt.pgAnswers || {});
        setUraianAnswers(bestAttempt.uraianAnswers || {});
        setComplexAnswers(bestAttempt.complexAnswers || {});
        setKategoriAnswers(bestAttempt.kategoriAnswers || {});
        setFlaggedIds(bestAttempt.flaggedIds || {});
        setRemainingSeconds(bestAttempt.remainingSeconds);
        const mins = Math.max(1, Math.ceil(bestAttempt.remainingSeconds / 60));
        setResumeBanner(`Ujian dilanjutkan, sisa waktu Anda ${mins} Menit`);
      } else {
        setPgAnswers({});
        setUraianAnswers({});
        setComplexAnswers({});
        setKategoriAnswers({});
        setFlaggedIds({});
        setRemainingSeconds(res.packet.durationMinutes * 60);
        setResumeBanner(null);
      }
      setReviewMode(false);
      setResult(null);
      setTokenInput('');
      setNotice({
        variant: 'success',
        title: 'Token Pengawas Terverifikasi',
        message: bestAttempt
          ? `Ujian dilanjutkan, sisa waktu Anda ${Math.max(1, Math.ceil(bestAttempt.remainingSeconds / 60))} Menit`
          : res.message,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memverifikasi token ujian.';
      if (msg.toLowerCase().includes('sudah menyelesaikan')) {
        markSemesterExamCompletedLocal({
          packetId: selectedPacket.id,
          className: selectedClass,
          examNumber: examNumber.trim(),
          studentName: studentName.trim(),
          submittedAt: new Date().toISOString(),
        });
        setLockRefreshTick((n) => n + 1);
      }
      setNotice({ variant: 'error', title: 'Gagal Masuk Ruang Ujian', message: msg });
    } finally {
      setVerifying(false);
    }
  }

  function handleSelectPacket(pktId: string) {
    setSelectedPacketId(pktId);
    setNotice(null);
    window.setTimeout(() => {
      gateFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  function jumpToQuestion(qId: string) {
    setReviewMode(false);
    window.setTimeout(() => {
      const el = document.getElementById(`uas-q-${qId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  }

  function exitAfterCompleted() {
    setActiveSession(null);
    setResult(null);
    setReviewMode(false);
    setPgAnswers({});
    setUraianAnswers({});
    setFlaggedIds({});
    setSignatureDataUrl(undefined);
    setNotice({
      variant: 'info',
      message: 'Ujian yang sudah selesai telah terkunci otomatis sehingga tidak dapat dimasuki kembali.',
    });
  }

  // Hitung statistik jawaban aktif
  const activeQuestions = activeSession?.packet.questions || [];
  const pgQuestions = useMemo(
    () => activeQuestions.filter((q) => q.type === 'PG'),
    [activeQuestions],
  );
  const uraianQuestions = useMemo(
    () => activeQuestions.filter((q) => q.type === 'Uraian'),
    [activeQuestions],
  );
  const answeredPgCount = useMemo(
    () => pgQuestions.filter((q) => Boolean(pgAnswers[q.id])).length,
    [pgQuestions, pgAnswers],
  );
  const answeredUraianCount = useMemo(
    () => uraianQuestions.filter((q) => Boolean((uraianAnswers[q.id] || '').trim())).length,
    [uraianQuestions, uraianAnswers],
  );
  const flaggedCount = useMemo(
    () => activeQuestions.filter((q) => Boolean(flaggedIds[q.id])).length,
    [activeQuestions, flaggedIds],
  );
  const unansweredPg = useMemo(
    () => pgQuestions.filter((q) => !pgAnswers[q.id]),
    [pgQuestions, pgAnswers],
  );

  // =========================================================================
  // 1. TAMPILAN SETELAH SELESAI (TERKUNCI PERMANEN — TIDAK BISA MASUK KEMBALI)
  // =========================================================================
  if (activeSession && result) {
    return (
      <div className="space-y-4">
        {notice && (
          <NoticeBanner variant={notice.variant} title={notice.title} message={notice.message} />
        )}

        <div className="rounded-2xl border-2 border-emerald-300 bg-white p-6 text-center shadow-sm space-y-3">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <Lock className="h-6 w-6" />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Ujian Semester Selesai &amp; Terkunci
          </p>
          <h3 className="text-xl font-extrabold text-navy-900">{activeSession.packet.title}</h3>
          <p className="text-xs text-slate-600">
            {result.studentName} ({activeSession.examNumber}) · Kelas {result.className} · Ruang{' '}
            {activeSession.roomCode} · Pengawas: {activeSession.proctorName}
          </p>

          <div className="py-2">
            <p className="font-mono text-5xl font-extrabold text-navy-900">
              {result.pgTotal > 0 ? result.score : 'Terkirim'}
            </p>
            {result.pgTotal > 0 && (
              <p className="mt-1 text-xs text-slate-600">
                Pilihan Ganda Benar: <strong>{result.pgCorrect}</strong> dari{' '}
                <strong>{result.pgTotal}</strong> soal · KKTP {result.kktp}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold ${
                result.pgTotal === 0
                  ? 'bg-blue-100 text-blue-800'
                  : result.status.includes('Tuntas')
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
              }`}
            >
              {result.status.includes('Tuntas') ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <XCircle className="h-4 w-4" />
              )}
              <span>
                {result.pgTotal === 0 ? 'Jawaban Uraian Menunggu Koreksi Guru' : result.status}
              </span>
            </span>
          </div>

          <div className="mx-auto max-w-xl rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900">
            <strong className="inline-flex items-center gap-1">
              <Lock className="h-3.5 w-3.5" />
              Sesi Terkunci Permanen:
            </strong>{' '}
            Anda telah menyelesaikan ujian semester ini dan <strong>tidak dapat masuk kembali</strong>.
            Kehadiran dan hasil ujian telah otomatis diteruskan ke <strong>Guru Mapel</strong>,{' '}
            <strong>Pengawas Ujian</strong>, dan <strong>Kepanitiaan Ujian</strong>.
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={exitAfterCompleted}
              className="rounded-lg bg-navy-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-navy-800 cursor-pointer"
            >
              Kembali ke Daftar Ruang Ujian Semester
            </button>
          </div>
        </div>

        {activeSession.packet.showExplanationAfterSubmit && result.feedback && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-navy-900">Ringkasan Jawaban Anda</h4>
            {activeSession.packet.questions.map((q, idx) => {
              const fb = result.feedback?.find((f) => f.questionId === q.id);
              return (
                <div
                  key={q.id}
                  className="rounded-lg border border-slate-200 bg-white p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-bold text-white">
                      No. {idx + 1}
                    </span>
                    {q.type === 'PG' && (
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                          fb?.isCorrect
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {fb?.isCorrect
                          ? 'Benar'
                          : `Salah (Jawaban Anda: ${fb?.selectedAnswer || '-'})`}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-slate-900">{q.questionText}</p>
                  {q.type === 'PG' && fb?.correctAnswer && (
                    <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-950">
                      <strong>Kunci: {fb.correctAnswer}</strong>
                      {fb.explanation && <span> — {fb.explanation}</span>}
                    </div>
                  )}
                  {q.type === 'Uraian' && (
                    <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700">
                      <strong>Jawaban Anda:</strong> {fb?.selectedAnswer || '(kosong)'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 2. TAMPILAN UJIAN SEDANG BERLANGSUNG (DENGAN CEK KEMBALI & SISA WAKTU)
  // =========================================================================
  if (activeSession) {
    return (
      <div className="space-y-4">
        {/* Sticky Header Timer & Status */}
        <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-white/95 p-4 shadow-sm backdrop-blur-sm">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                <ShieldCheck className="h-3 w-3" />
                Token Terverifikasi
              </span>
              <span className="text-[11px] font-semibold text-slate-500">
                Ruang {activeSession.roomCode} · Pengawas: {activeSession.proctorName}
              </span>
            </div>
            <h3 className="mt-0.5 text-base font-bold text-navy-900">
              {activeSession.packet.title}
            </h3>
            <p className="text-xs text-slate-600">
              {activeSession.studentName} ({activeSession.examNumber}) · Kelas{' '}
              {activeSession.className} · {activeSession.packet.subjectName}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] font-semibold text-slate-600">
              {isOffline ? (
                <>
                  <WifiOff className="h-3.5 w-3.5 text-rose-600" />
                  <span className="text-rose-700">Offline (Dijeda)</span>
                </>
              ) : (
                <>
                  <Save className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{lastSavedText || 'Auto-save 10 dtk'}</span>
                </>
              )}
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-center">
              <p className="text-[10px] font-semibold text-emerald-700">PG Terjawab</p>
              <p className="font-mono text-sm font-bold text-emerald-900">
                {answeredPgCount}/{pgQuestions.length}
              </p>
            </div>
            {flaggedCount > 0 && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-center">
                <p className="text-[10px] font-semibold text-amber-800">Ragu-ragu</p>
                <p className="font-mono text-sm font-bold text-amber-900">{flaggedCount}</p>
              </div>
            )}
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 font-mono text-sm font-bold ${
                timerPaused
                  ? 'border-amber-400 bg-amber-50 text-amber-800'
                  : remainingSeconds <= 180
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : remainingSeconds <= 600
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-indigo-300 bg-indigo-50 text-indigo-900'
              }`}
            >
              {timerPaused ? <PauseCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
              <span>{formatTimer(remainingSeconds)}</span>
            </div>
          </div>
        </div>

        {resumeBanner && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-300 bg-sky-50 px-4 py-3 text-xs font-bold text-sky-950">
            <span className="inline-flex items-center gap-2">
              <PlayCircle className="h-4 w-4 text-sky-700" />
              {resumeBanner}
            </span>
            <span className="text-[11px] font-normal text-sky-800">Jawaban sebelumnya telah dipulihkan.</span>
          </div>
        )}

        {timerPaused && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-amber-400 bg-amber-50 px-4 py-3 text-xs text-amber-950">
            <span className="inline-flex items-center gap-2 font-bold">
              <PauseCircle className="h-4 w-4 text-amber-700" />
              {pauseReason || 'Waktu ujian dijeda sementara.'}
            </span>
            {!isOffline && (
              <button
                type="button"
                onClick={() => {
                  setResumeBanner(`Ujian dilanjutkan, sisa waktu Anda ${Math.max(1, Math.ceil(remainingSeconds / 60))} Menit`);
                  setTimerPaused(false);
                  setPauseReason(null);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer"
              >
                <PlayCircle className="h-3.5 w-3.5" />
                <span>Lanjutkan Ujian</span>
              </button>
            )}
          </div>
        )}

        {notice && (
          <NoticeBanner variant={notice.variant} title={notice.title} message={notice.message} />
        )}

        {/* LAYAR TINJAUAN & CEK KEMBALI JAWABAN SEBELUM KIRIM FINAL */}
        {reviewMode ? (
          <div className="rounded-2xl border-2 border-indigo-200 bg-white p-5 sm:p-6 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <h4 className="text-lg font-extrabold text-navy-900">
                  Konfirmasi &amp; Cek Kembali Jawaban Anda
                </h4>
                <p className="text-xs text-slate-600">
                  Pastikan seluruh soal sudah diperiksa sebelum dikirim final.
                </p>
              </div>
              <div
                className={`rounded-xl border px-4 py-2 text-center ${
                  remainingSeconds > 0
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-rose-300 bg-rose-50 text-rose-800'
                }`}
              >
                <p className="text-[10px] font-bold uppercase tracking-wide">Sisa Waktu</p>
                <p className="font-mono text-xl font-extrabold">{formatTimer(remainingSeconds)}</p>
              </div>
            </div>

            {remainingSeconds > 0 ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-950">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <p>
                  <strong>Masih ada sisa waktu {formatRemainingWords(remainingSeconds)}.</strong>{' '}
                  Anda masih dapat kembali untuk <strong>mengecek dan memperbaiki jawaban</strong>{' '}
                  sebelum menekan tombol kirim final.
                </p>
              </div>
            ) : (
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
                <p>Waktu ujian telah habis. Jawaban Anda sedang/akan dikirim secara otomatis.</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-center">
                <p className="text-[11px] font-semibold text-emerald-700">PG Terjawab</p>
                <p className="text-2xl font-extrabold text-emerald-950">
                  {answeredPgCount}/{pgQuestions.length}
                </p>
              </div>
              <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-center">
                <p className="text-[11px] font-semibold text-rose-700">PG Belum Dijawab</p>
                <p className="text-2xl font-extrabold text-rose-950">{unansweredPg.length}</p>
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-center">
                <p className="text-[11px] font-semibold text-amber-800">Ditandai Ragu-ragu</p>
                <p className="text-2xl font-extrabold text-amber-950">{flaggedCount}</p>
              </div>
              <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3 text-center">
                <p className="text-[11px] font-semibold text-sky-700">Uraian Terisi</p>
                <p className="text-2xl font-extrabold text-sky-950">
                  {answeredUraianCount}/{uraianQuestions.length}
                </p>
              </div>
            </div>

            {(unansweredPg.length > 0 || flaggedCount > 0) && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-2 text-xs">
                <p className="font-bold text-amber-900">
                  Klik nomor di bawah untuk langsung mengecek ulang soal:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeQuestions.map((q, idx) => {
                    const isFlagged = Boolean(flaggedIds[q.id]);
                    const isUnanswered =
                      q.type === 'PG' ? !pgAnswers[q.id] : !(uraianAnswers[q.id] || '').trim();
                    if (!isFlagged && !isUnanswered) return null;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => jumpToQuestion(q.id)}
                        className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold cursor-pointer ${
                          isFlagged
                            ? 'border-amber-400 bg-amber-200 text-amber-950'
                            : 'border-rose-300 bg-white text-rose-700'
                        }`}
                      >
                        No. {idx + 1} {isFlagged ? '(Ragu)' : '(Kosong)'}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900">
              <strong className="inline-flex items-center gap-1">
                <Lock className="h-3.5 w-3.5" />
                Perhatian Penting:
              </strong>{' '}
              Setelah Anda menekan tombol <strong>Kirim Final &amp; Selesai</strong>, ujian ini
              akan <strong>terkunci otomatis</strong> dan Anda <strong>tidak dapat masuk kembali</strong>.
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setReviewMode(false)}
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-300 bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-900 hover:bg-indigo-100 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali Cek &amp; Perbaiki Jawaban</span>
              </button>
              <button
                type="button"
                onClick={() => void performFinalSubmit(false)}
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>Kirim Final &amp; Selesai (Terkunci)</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Navigasi Nomor Soal */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-navy-900">Navigasi Nomor Soal</span>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                    Dijawab
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" />
                    Ragu-ragu
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-sm border border-slate-300 bg-slate-100" />
                    Belum
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeQuestions.map((q, idx) => {
                  const answered =
                    q.type === 'PG' ? Boolean(pgAnswers[q.id]) : Boolean((uraianAnswers[q.id] || '').trim());
                  const flagged = Boolean(flaggedIds[q.id]);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => jumpToQuestion(q.id)}
                      className={`h-8 w-8 rounded-md border font-mono text-xs font-bold cursor-pointer ${
                        flagged
                          ? 'border-amber-500 bg-amber-400 text-amber-950'
                          : answered
                            ? 'border-emerald-600 bg-emerald-500 text-white'
                            : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
              <strong>Petunjuk:</strong> {activeSession.packet.instructions}
            </div>

            {activeQuestions.map((q, idx) => {
              const isFlagged = Boolean(flaggedIds[q.id]);
              return (
                <div
                  key={q.id}
                  id={`uas-q-${q.id}`}
                  className={`rounded-xl border bg-white p-4 space-y-3 ${
                    isFlagged ? 'border-amber-400 ring-1 ring-amber-200' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-bold text-white">
                        No. {idx + 1}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                        {q.type === 'PG' ? 'Pilihan Ganda' : 'Uraian'} · {q.topic}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFlaggedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                        isFlagged
                          ? 'border-amber-500 bg-amber-100 text-amber-900'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-amber-50'
                      }`}
                    >
                      <Flag className="h-3 w-3" />
                      <span>{isFlagged ? 'Ditandai Ragu-ragu' : 'Tandai Ragu-ragu'}</span>
                    </button>
                  </div>

                  <p className="text-sm font-medium leading-relaxed text-slate-900">
                    {q.questionText}
                  </p>

                  {q.type === 'PG' && q.options ? (
                    <div className="grid gap-2">
                      {q.options.map((opt) => {
                        const picked = pgAnswers[q.id] === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() =>
                              setPgAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                            }
                            className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-all cursor-pointer ${
                              picked
                                ? 'border-indigo-600 bg-indigo-600 font-semibold text-white shadow-sm'
                                : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50'
                            }`}
                          >
                            <span className="font-bold shrink-0">{opt.key}.</span>
                            <span>{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <textarea
                      rows={3}
                      value={uraianAnswers[q.id] || ''}
                      onChange={(e) =>
                        setUraianAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Tulis jawaban uraian Anda secara jelas dan lengkap..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                    />
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-4">
              <div className="text-xs text-indigo-950">
                <p className="font-bold">Sudah selesai mengerjakan semua soal?</p>
                <p>
                  Sisa waktu saat ini: <strong>{formatRemainingWords(remainingSeconds)}</strong>.
                  Klik tombol di samping untuk mengecek kembali jawaban sebelum dikirim final.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setReviewMode(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 cursor-pointer whitespace-nowrap"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>Selesai Mengerjakan — Cek Jawaban</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 3. TAMPILAN RUANG MASUK & GERBANG TOKEN PENGAWAS (SEBELUM SOAL DIBUKA)
  // =========================================================================
  return (
    <div className="space-y-4">
      {/* Banner Keterhubungan & Cara Masuk */}
      <div className="rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-emerald-50 p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <KeyRound className="h-4 w-4" />
              </span>
              <h3 className="text-base font-extrabold text-navy-900 sm:text-lg">
                Ruang Ujian Semester (Ganjil / Genap)
              </h3>
              <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                Wajib Token Pengawas
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Terhubung otomatis antara <strong>Bank Soal Guru</strong>,{' '}
              <strong>Ruang Pengawas Ujian (Token &amp; Absensi)</strong>,{' '}
              <strong>Guru Mata Pelajaran</strong>, dan <strong>Kepanitiaan Ujian</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value as 'Ganjil' | 'Genap')}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-navy-900"
              aria-label="Pilih semester ujian"
            >
              <option value="Ganjil">Semester Ganjil</option>
              <option value="Genap">Semester Genap</option>
            </select>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-navy-900"
              aria-label="Pilih kelas peserta"
            >
              {CLASSROOM_NAMES.map((c) => (
                <option key={c} value={c}>
                  Kelas {c}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => void loadPackets()}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Segarkan</span>
            </button>
          </div>
        </div>

        {/* 4 Langkah Cara Masuk & Tata Tertib */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-[11px]">
          <div className="rounded-lg border border-blue-200 bg-white/90 p-3">
            <p className="font-bold text-blue-800">1. Pilih Paket Ujian</p>
            <p className="mt-0.5 text-slate-600">
              Pilih mata pelajaran Semester {semester} untuk Kelas {selectedClass}.
            </p>
          </div>
          <div className="rounded-lg border border-violet-200 bg-white/90 p-3">
            <p className="font-bold text-violet-800">2. Masukkan Token</p>
            <p className="mt-0.5 text-slate-600">
              Ketik 6 karakter token aktif dari Pengawas Ujian, lalu langsung masuk (tanda tangan opsional).
            </p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-white/90 p-3">
            <p className="font-bold text-amber-900">3. Kerjakan &amp; Cek Ulang</p>
            <p className="mt-0.5 text-slate-600">
              Selama masih ada sisa waktu, Anda dapat menandai ragu-ragu &amp; mengecek jawaban kembali.
            </p>
          </div>
          <div className="rounded-lg border border-rose-200 bg-white/90 p-3">
            <p className="font-bold text-rose-800">4. Selesai &amp; Terkunci</p>
            <p className="mt-0.5 text-slate-600">
              Setelah kirim final, nilai terkirim otomatis dan Anda tidak dapat masuk kembali.
            </p>
          </div>
        </div>
      </div>

      {notice && (
        <NoticeBanner variant={notice.variant} title={notice.title} message={notice.message} />
      )}

      {/* Daftar Paket Ujian Semester untuk Kelas Terpilih */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-navy-900">
            Jadwal &amp; Paket Ujian Semester {semester} — Kelas {selectedClass} ({packets.length})
          </h4>
          <span className="text-[11px] text-slate-500">
            {source === 'server' ? 'Tersinkron Server Sekolah' : 'Mode Pratinjau Lokal'}
          </span>
        </div>

        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
            Memuat daftar Ujian Semester dari Bank Soal Guru...
          </div>
        ) : packets.length === 0 ? (
          <NoticeBanner
            variant="info"
            title={`Belum Ada Ujian Semester ${semester} untuk Kelas ${selectedClass}`}
            message="Guru mata pelajaran dapat mempublikasikan soal Ujian Semester Ganjil / Genap melalui Ruang Guru → Bank Soal dengan mencentang target kelas Anda."
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {packets.map((pkt) => {
              const lockEntry = findSemesterExamLockLocal({
                packetId: pkt.id,
                className: selectedClass,
                examNumber,
                studentName,
              });
              const isSelected = selectedPacketId === pkt.id;
              return (
                <div
                  key={pkt.id}
                  className={`flex flex-col justify-between rounded-xl border p-4 transition-all ${
                    lockEntry
                      ? 'border-rose-200 bg-rose-50/40'
                      : isSelected
                        ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-300'
                        : 'border-slate-200 bg-white hover:border-indigo-300'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                          pkt.presetId === 'uas_ganjil'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-violet-100 text-violet-800'
                        }`}
                      >
                        {pkt.presetLabel}
                      </span>
                      {lockEntry ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          <Lock className="h-2.5 w-2.5" />
                          Sudah Selesai
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                          <KeyRound className="h-2.5 w-2.5" />
                          Wajib Token
                        </span>
                      )}
                    </div>
                    <h5 className="text-sm font-bold text-navy-900">{pkt.title}</h5>
                    <p className="text-xs text-slate-600">
                      {pkt.subjectName} · {pkt.pgCount} PG
                      {pkt.uraianCount > 0 ? ` + ${pkt.uraianCount} Uraian` : ''} ·{' '}
                      {pkt.durationMinutes} menit
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Guru: {pkt.publishedByName} · KKTP {pkt.kktp}
                    </p>
                  </div>

                  {lockEntry ? (
                    <div className="mt-3 rounded-lg border border-rose-200 bg-white px-3 py-2 text-center text-[11px] font-bold text-rose-700">
                      Terkunci — Tidak Dapat Masuk Kembali
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSelectPacket(pkt.id)}
                      className={`mt-3 w-full rounded-lg border px-3 py-2 text-xs font-bold cursor-pointer ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                      }`}
                    >
                      {isSelected ? 'Terpilih — Isi Token di Bawah' : 'Pilih & Masukkan Token'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Form Masuk & Verifikasi Token Pengawas */}
      <form
        ref={gateFormRef}
        onSubmit={(e) => void handleVerifyAndEnter(e)}
        className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h4 className="text-sm font-bold text-navy-900">
              Gerbang Masuk Peserta — Verifikasi Token Pengawas
            </h4>
            <p className="text-xs text-slate-600">
              {selectedPacket
                ? `Paket dipilih: ${selectedPacket.title} (${selectedPacket.subjectName})`
                : 'Pilih paket Ujian Semester di atas terlebih dahulu.'}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
            <Lock className="h-3.5 w-3.5 text-rose-600" />
            Soal terkunci sampai token diverifikasi
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <div>
            <label className="mb-1 block font-semibold text-slate-700">
              Nama Lengkap Peserta *
            </label>
            <input
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Sesuai kartu peserta ujian"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">
              Nomor Peserta / NISN *
            </label>
            <input
              required
              value={examNumber}
              onChange={(e) => setExamNumber(e.target.value)}
              placeholder="Contoh: 10-117-001"
              className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Kelas *</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
            >
              {CLASSROOM_NAMES.map((c) => (
                <option key={c} value={c}>
                  Kelas {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block font-bold text-indigo-900">
              Token Pengawas (6 Karakter) *
            </label>
            <input
              required
              maxLength={12}
              value={tokenInput}
              onChange={(e) =>
                setTokenInput(e.target.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase())
              }
              placeholder="CONTOH: AB12CD"
              className="w-full rounded-md border-2 border-indigo-400 bg-indigo-50/40 px-3 py-2 font-mono text-sm font-bold uppercase tracking-widest text-navy-900 focus:border-indigo-600 focus:outline-none"
            />
          </div>
        </div>

        <SignatureCaptureBox
          label="Tanda Tangan Kehadiran Siswa (Opsional — Gores Layar)"
          helperText="Boleh diisi dengan menggores tanda tangan langsung di layar agar tampil di Absensi Pengawas & Kepanitiaan Ujian. Tidak menghalangi masuk bila token sudah sesuai."
          value={signatureDataUrl}
          onChange={setSignatureDataUrl}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-[11px] text-slate-500">
            Catatan: Siswa hanya dapat masuk dan mengerjakan <strong>satu kali</strong>. Setelah
            token sesuai, soal langsung terbuka.
          </p>
          <button
            type="submit"
            disabled={verifying || !selectedPacket || Boolean(selectedPacketLock)}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
          >
            {verifying ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <KeyRound className="h-4 w-4" />
            )}
            <span>Masuk Ruang Ujian Sekarang</span>
          </button>
        </div>
      </form>
    </div>
  );
}
