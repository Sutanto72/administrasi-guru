import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Flag,
  KeyRound,
  Link2,
  Loader2,
  Lock,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { CLASSROOM_NAMES, OSN_BRANCHES } from '../../lib/constants';
import { OSN_STAGES, type OsnStageId } from '../../lib/osnLibrary';
import { MEDIA_PROVIDER_LABELS } from '../../lib/mediaLinks';
import {
  fetchOsnPembinaLinks,
  fetchOsnPublishedPackets,
  findOsnLockLocal,
  loadLocalOsnEvaluations,
  lookupStudentOsnEvaluations,
  markOsnCompletedLocal,
  saveLocalOsnEvaluation,
  submitOsnAttempt,
  verifyOsnEntry,
  type OsnPembinaLink,
  type OsnPublicPacket,
  type OsnSubmissionRecord,
} from '../../lib/osnStore';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { SignatureCaptureBox } from '../ui/SignatureCaptureBox';
import { OsnEvaluationCard } from './OsnEvaluationCard';

interface OsnMuridPanelProps {
  user: AuthUser | null;
  previewMode?: boolean;
  previewBranch?: string;
  previewStage?: OsnStageId | 'Semua Tahap';
  onExitPreview?: () => void;
}

type MuridOsnTab = 'ujian' | 'link' | 'evaluasi';

function formatTimer(sec: number): string {
  const safe = Math.max(0, sec);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function OsnMuridPanel({
  user,
  previewMode = false,
  previewBranch,
  previewStage,
  onExitPreview,
}: OsnMuridPanelProps) {
  const [activeTab, setActiveTab] = useState<MuridOsnTab>('ujian');
  const [branchFilter, setBranchFilter] = useState<string>(previewBranch || 'Semua Cabang');
  const [stageFilter, setStageFilter] = useState<OsnStageId | 'Semua Tahap'>(previewStage || 'Semua Tahap');
  const [packets, setPackets] = useState<OsnPublicPacket[]>([]);
  const [loading, setLoading] = useState(false);

  // Link kiriman pembimbing (hanya tampil/baca)
  const [links, setLinks] = useState<OsnPembinaLink[]>([]);
  const [loadingLinks, setLoadingLinks] = useState(false);

  // Evaluasi hasil tes siswa
  const [savedEvaluations, setSavedEvaluations] = useState<OsnSubmissionRecord[]>(() =>
    loadLocalOsnEvaluations(),
  );
  const [lookupName, setLookupName] = useState(user?.fullName || '');
  const [lookupNumber, setLookupNumber] = useState('');
  const [lookingUp, setLookingUp] = useState(false);
  const [lookupDone, setLookupDone] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);

  // Form masuk token OSN
  const [selectedPacketId, setSelectedPacketId] = useState<string>('');
  const [studentName, setStudentName] = useState(user?.fullName || '');
  const [examNumber, setExamNumber] = useState('');
  const [studentClass, setStudentClass] = useState('X1');
  const [tokenInput, setTokenInput] = useState('');
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | undefined>(undefined);
  const [verifying, setVerifying] = useState(false);
  const [lockRefreshTick, setLockRefreshTick] = useState(0);

  // Sesi aktif setelah token OSN diverifikasi server
  const [activeSession, setActiveSession] = useState<{
    sessionToken: string;
    packet: OsnPublicPacket;
    studentName: string;
    examNumber: string;
    className: string;
    issuedByName?: string;
  } | null>(null);

  const [pgAnswers, setPgAnswers] = useState<Record<string, string>>({});
  const [uraianAnswers, setUraianAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [reviewMode, setReviewMode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [result, setResult] = useState<OsnSubmissionRecord | null>(null);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
    title?: string;
  } | null>(null);

  const autoSubmittedRef = useRef(false);
  const gateFormRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    if (user?.fullName && !studentName) setStudentName(user.fullName);
    if (user?.fullName && !lookupName) setLookupName(user.fullName);
  }, [user, studentName, lookupName]);

  useEffect(() => {
    if (previewMode && previewBranch) setBranchFilter(previewBranch);
  }, [previewMode, previewBranch]);

  useEffect(() => {
    if (previewMode && previewStage) setStageFilter(previewStage);
  }, [previewMode, previewStage]);

  const loadPackets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchOsnPublishedPackets(branchFilter, stageFilter);
      setPackets(res.data || []);
      setSelectedPacketId((prev) =>
        prev && res.data.some((p) => p.id === prev) ? prev : res.data[0]?.id || '',
      );
    } finally {
      setLoading(false);
    }
  }, [branchFilter, stageFilter]);

  const loadLinks = useCallback(async () => {
    setLoadingLinks(true);
    try {
      const data = await fetchOsnPembinaLinks(branchFilter);
      setLinks(data);
    } catch {
      setLinks([]);
    } finally {
      setLoadingLinks(false);
    }
  }, [branchFilter]);

  useEffect(() => {
    void loadPackets();
    void loadLinks();
  }, [loadPackets, loadLinks]);

  const selectedPacket = useMemo(
    () => packets.find((p) => p.id === selectedPacketId) || null,
    [packets, selectedPacketId],
  );

  const selectedPacketLock = useMemo(() => {
    if (!selectedPacket) return null;
    void lockRefreshTick;
    return findOsnLockLocal({
      packetId: selectedPacket.id,
      examNumber,
      studentName,
    });
  }, [selectedPacket, examNumber, studentName, lockRefreshTick]);

  const visibleEvaluations = useMemo(() => {
    if (branchFilter === 'Semua Cabang') return savedEvaluations;
    return savedEvaluations.filter((e) => e.branchName === branchFilter);
  }, [savedEvaluations, branchFilter]);

  const groupedLinks = useMemo(() => {
    const map = new Map<string, OsnPembinaLink[]>();
    for (const item of links) {
      const key = `${item.pembimbingName || 'Pembimbing'} · ${item.branchName}`;
      const bucket = map.get(key) || [];
      bucket.push(item);
      map.set(key, bucket);
    }
    return Array.from(map.entries());
  }, [links]);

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
        const res = await submitOsnAttempt({
          packetId: activeSession.packet.id,
          studentName: activeSession.studentName,
          className: activeSession.className,
          examNumber: activeSession.examNumber,
          osnSessionToken: activeSession.sessionToken,
          pgAnswers,
          uraianAnswers,
          durationUsedSeconds: usedSeconds,
        });
        markOsnCompletedLocal({
          packetId: activeSession.packet.id,
          examNumber: activeSession.examNumber,
          studentName: activeSession.studentName,
          submittedAt: res.data.submittedAt,
          score: res.data.score,
          pgTotal: res.data.pgTotal,
          status: res.data.status,
        });
        saveLocalOsnEvaluation(res.data);
        setSavedEvaluations(loadLocalOsnEvaluations());
        setLookupName(activeSession.studentName);
        setLookupNumber(activeSession.examNumber);
        setLockRefreshTick((n) => n + 1);
        setConfirmSubmit(false);
        setReviewMode(false);
        setResult(res.data);
        setNotice({
          variant: 'success',
          title: isAutoTimeUp
            ? 'Waktu Habis — Jawaban OSN Terkirim Otomatis'
            : 'Pembinaan OSN Selesai & Evaluasi Otomatis Siap',
          message: res.message,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        setNotice({
          variant: 'error',
          message: err instanceof Error ? err.message : 'Gagal mengirim jawaban OSN.',
        });
      } finally {
        setSubmitting(false);
      }
    },
    [activeSession, submitting, result, remainingSeconds, pgAnswers, uraianAnswers],
  );

  useEffect(() => {
    if (!activeSession || result) return;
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
  }, [activeSession, result, remainingSeconds, performFinalSubmit]);

  async function handleVerifyAndEnter(e: React.FormEvent) {
    e.preventDefault();
    setNotice(null);

    if (!selectedPacket) {
      setNotice({ variant: 'warning', message: 'Pilih paket cabang OSN yang ingin dikerjakan terlebih dahulu.' });
      return;
    }
    if (selectedPacketLock) {
      setNotice({
        variant: 'error',
        title: 'Paket Sudah Selesai',
        message: 'Anda sudah menyelesaikan paket pembinaan OSN ini. Buka tab Evaluasi Hasil Tes Saya untuk melihat hasil dan deskripsinya.',
      });
      return;
    }
    if (!studentName.trim() || !examNumber.trim()) {
      setNotice({ variant: 'warning', message: 'Lengkapi Nama Lengkap dan NISN / Nomor Peserta OSN terlebih dahulu.' });
      return;
    }
    const cleanedToken = tokenInput.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    if (!cleanedToken) {
      setNotice({ variant: 'warning', message: 'Masukkan token OSN aktif dari pembimbing Anda.' });
      return;
    }

    setVerifying(true);
    try {
      const res = await verifyOsnEntry({
        packetId: selectedPacket.id,
        studentName: studentName.trim(),
        examNumber: examNumber.trim(),
        className: studentClass,
        token: cleanedToken,
        signatureDataUrl: signatureDataUrl || undefined,
      });

      autoSubmittedRef.current = false;
      setActiveSession({
        sessionToken: res.sessionToken,
        packet: res.packet,
        studentName: studentName.trim(),
        examNumber: examNumber.trim(),
        className: studentClass,
        issuedByName: res.issuedByName,
      });
      setPgAnswers({});
      setUraianAnswers({});
      setFlaggedIds({});
      setReviewMode(false);
      setConfirmSubmit(false);
      setResult(null);
      setRemainingSeconds(res.packet.durationMinutes * 60);
      setTokenInput('');
      setNotice({
        variant: 'success',
        title: 'Token OSN Terverifikasi',
        message: res.message,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setNotice({
        variant: 'error',
        title: 'Gagal Masuk Ruang OSN',
        message: err instanceof Error ? err.message : 'Token OSN tidak valid.',
      });
    } finally {
      setVerifying(false);
    }
  }

  async function handleLookupEvaluations(e: React.FormEvent) {
    e.preventDefault();
    setLookupError(null);
    setLookupDone(false);
    if (!lookupName.trim() || !lookupNumber.trim()) {
      setLookupError('Masukkan Nama Lengkap dan NISN / Nomor Peserta untuk memuat evaluasi terbaru.');
      return;
    }
    setLookingUp(true);
    try {
      const found = await lookupStudentOsnEvaluations({
        studentName: lookupName.trim(),
        examNumber: lookupNumber.trim(),
        branchName: branchFilter !== 'Semua Cabang' ? branchFilter : undefined,
      });
      found.forEach((rec) => saveLocalOsnEvaluation(rec));
      setSavedEvaluations(loadLocalOsnEvaluations());
      setLookupDone(true);
      if (found.length === 0) {
        setLookupError('Belum ditemukan hasil tes yang cocok dengan Nama & NISN/No. Peserta tersebut.');
      }
    } catch (err) {
      setLookupError(err instanceof Error ? err.message : 'Gagal memuat evaluasi dari server.');
    } finally {
      setLookingUp(false);
    }
  }

  function exitAfterCompleted(goToEval = false) {
    setActiveSession(null);
    setResult(null);
    setReviewMode(false);
    setConfirmSubmit(false);
    setPgAnswers({});
    setUraianAnswers({});
    setFlaggedIds({});
    setSignatureDataUrl(undefined);
    setNotice(null);
    if (goToEval) {
      setActiveTab('evaluasi');
    }
  }

  // LAYAR HASIL + EVALUASI OTOMATIS LANGSUNG MUNCUL
  if (result && activeSession) {
    return (
      <div className="space-y-4">
        {notice && <NoticeBanner variant={notice.variant} title={notice.title} message={notice.message} />}

        <OsnEvaluationCard record={result} />

        {result.feedback && result.feedback.length > 0 && activeSession.packet.showExplanationAfterSubmit && (
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
            <h4 className="text-sm font-bold text-navy-900">Pembahasan &amp; Koreksi Jawaban</h4>
            {activeSession.packet.questions.map((q, idx) => {
              const fb = result.feedback?.find((item) => item.questionId === q.id);
              return (
                <div
                  key={q.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    q.type === 'PG'
                      ? fb?.isCorrect
                        ? 'border-emerald-200 bg-emerald-50/60'
                        : 'border-rose-200 bg-rose-50/60'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-semibold text-navy-900">
                    <span>Soal #{idx + 1} ({q.type})</span>
                    {q.type === 'PG' && (
                      <span className={`inline-flex items-center gap-1 ${fb?.isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {fb?.isCorrect ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                        <span>Jawaban: {fb?.selectedAnswer || '-'}</span>
                      </span>
                    )}
                  </div>
                  <p className="text-slate-700">{q.questionText}</p>
                  {fb?.correctAnswer && (
                    <p className="text-emerald-900">
                      <strong>Kunci:</strong> {fb.correctAnswer}
                    </p>
                  )}
                  {fb?.explanation && (
                    <p className="text-slate-700">
                      <strong>Pembahasan:</strong> {fb.explanation}
                    </p>
                  )}
                  {fb?.modelAnswer && (
                    <p className="text-slate-700">
                      <strong>Jawaban Ideal:</strong> {fb.modelAnswer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={() => exitAfterCompleted(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-4 py-2 text-xs font-bold text-sky-900 hover:bg-sky-100 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Buka Arsip Evaluasi Saya</span>
          </button>
          <button
            type="button"
            onClick={() => exitAfterCompleted(false)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-navy-800 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Ruang OSN</span>
          </button>
        </div>
      </div>
    );
  }

  // LAYAR MENGERJAKAN SOAL OSN
  if (activeSession) {
    const questions = activeSession.packet.questions;
    const answeredCount = questions.filter((q) =>
      q.type === 'PG' ? Boolean(pgAnswers[q.id]) : Boolean((uraianAnswers[q.id] || '').trim()),
    ).length;

    return (
      <div className="space-y-4">
        {notice && <NoticeBanner variant={notice.variant} title={notice.title} message={notice.message} />}

        <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-navy-900/20 bg-navy-900 px-4 py-3 text-white shadow-sm">
          <div>
            <p className="text-[11px] font-semibold text-gold-500 uppercase">
              Ruang Pembinaan OSN · {activeSession.packet.branchName} · {activeSession.packet.stage} ({activeSession.packet.volume})
              {activeSession.issuedByName ? ` · Pembimbing: ${activeSession.issuedByName}` : ''}
            </p>
            <p className="text-sm font-bold">
              {activeSession.studentName} ({activeSession.examNumber})
            </p>
            {activeSession.packet.pdfUrl && (
              <a
                href={`${activeSession.packet.pdfUrl}#page=${activeSession.packet.pdfPage || 1}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-200 underline hover:text-white"
              >
                <ExternalLink className="h-3 w-3" />
                <span>Lihat PDF Sumber (Hal. {activeSession.packet.pdfPage || 1})</span>
              </a>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-slate-200 tabular-nums">
              Terjawab: <strong>{answeredCount}/{questions.length}</strong>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-sm font-extrabold tabular-nums ${
                remainingSeconds < 300 ? 'bg-rose-600 text-white' : 'bg-white/15 text-gold-500'
              }`}
            >
              <Clock className="h-4 w-4" />
              {formatTimer(remainingSeconds)}
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-navy-900">Navigasi Nomor Soal</span>
            <button
              type="button"
              onClick={() => setReviewMode((v) => !v)}
              className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-navy-900 cursor-pointer"
            >
              {reviewMode ? 'Kembali ke Soal' : 'Tinjau Ringkasan'}
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {questions.map((q, idx) => {
              const answered = q.type === 'PG' ? Boolean(pgAnswers[q.id]) : Boolean((uraianAnswers[q.id] || '').trim());
              const flagged = Boolean(flaggedIds[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setReviewMode(false);
                    window.setTimeout(() => {
                      document.getElementById(`osn-q-${q.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 40);
                  }}
                  className={`h-8 w-8 rounded-md border font-mono text-xs font-bold cursor-pointer ${
                    flagged
                      ? 'border-amber-400 bg-amber-100 text-amber-900'
                      : answered
                        ? 'border-emerald-500 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {reviewMode ? (
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <h4 className="text-sm font-bold text-navy-900">Ringkasan Jawaban Sebelum Dikirim</h4>
            <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-5 text-xs">
              {questions.map((q, idx) => {
                const val = q.type === 'PG' ? pgAnswers[q.id] || '-' : (uraianAnswers[q.id] || '').trim() ? 'Terisi' : '-';
                return (
                  <div
                    key={q.id}
                    className={`rounded-md border px-3 py-2 ${
                      flaggedIds[q.id]
                        ? 'border-amber-300 bg-amber-50'
                        : val !== '-'
                          ? 'border-emerald-200 bg-emerald-50'
                          : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <p className="font-mono font-bold text-navy-900">#{idx + 1} ({q.type})</p>
                    <p className="text-slate-700">Jawaban: <strong>{val}</strong></p>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {questions.map((q, idx) => (
              <div
                key={q.id}
                id={`osn-q-${q.id}`}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded bg-navy-900 px-2 py-0.5 font-mono font-bold text-white">#{idx + 1}</span>
                    <span className="font-semibold text-slate-600">{q.type}</span>
                    <span className="rounded bg-cyan-50 px-2 py-0.5 font-medium text-cyan-800">{q.topic}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFlaggedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                      flaggedIds[q.id]
                        ? 'border-amber-400 bg-amber-100 text-amber-900'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <Flag className="h-3 w-3" />
                    <span>{flaggedIds[q.id] ? 'Ditandai Ragu' : 'Tandai Ragu'}</span>
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-slate-900 whitespace-pre-wrap">{q.questionText}</p>
                {q.type === 'PG' && q.options ? (
                  <div className="space-y-2">
                    {q.options.map((opt) => {
                      const selected = pgAnswers[q.id] === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setPgAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                          className={`flex w-full items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-all cursor-pointer ${
                            selected
                              ? 'border-navy-900 bg-navy-900 text-white font-semibold'
                              : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                          }`}
                        >
                          <span className="font-mono font-bold">{opt.key}.</span>
                          <span>{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <textarea
                    rows={4}
                    value={uraianAnswers[q.id] || ''}
                    onChange={(e) => setUraianAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder="Tuliskan langkah penyelesaian dan jawaban uraian Anda..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-600">
            Sudah menjawab <strong>{answeredCount} dari {questions.length}</strong> soal. Setelah dikirim, evaluasi hasil tes muncul otomatis.
          </div>
          {confirmSubmit ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>Kirim jawaban akhir sekarang?</span>
              </span>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void performFinalSubmit(false)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Ya, Kirim Final</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Batal
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={() => setConfirmSubmit(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Kirim Jawaban Akhir</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // HEADER & TAB UTAMA RUANG MURID OSN
  return (
    <div className="space-y-4">
      {previewMode && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
          <div className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="h-4 w-4 shrink-0 text-amber-700" />
            <span>
              Mode Pratinjau Murid (Data Tunggal — Tidak Memindahkan Data). Hanya menampilkan paket berstatus <strong>Dipublikasikan</strong> tanpa kunci jawaban sebelum dikirim.
            </span>
          </div>
          {onExitPreview && (
            <button
              type="button"
              onClick={onExitPreview}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-navy-800 cursor-pointer shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Pembimbing</span>
            </button>
          )}
        </div>
      )}

      <div className="rounded-xl border border-cyan-200 bg-gradient-to-r from-cyan-50 via-white to-slate-50 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-500" />
              <span>Ruang Pembinaan OSN · Terkunci Token Pembimbing</span>
            </div>
            <h3 className="text-base font-bold text-navy-900 sm:text-lg">
              Ruang Pembinaan OSN Murid
            </h3>
            <p className="max-w-2xl text-xs text-slate-600">
              Hanya paket yang sudah <strong>dipublikasikan</strong> pembimbing yang muncul di sini. Kerjakan soal dengan <strong>token dari pembimbing masing-masing</strong>, buka <strong>link materi</strong>, dan lihat <strong>kunci/pembahasan &amp; evaluasi otomatis</strong> sesuai konfirmasi pembimbing setelah selesai.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              void loadPackets();
              void loadLinks();
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading || loadingLinks ? 'animate-spin' : ''}`} />
            <span>Muat Ulang</span>
          </button>
        </div>

        {/* Pilihan Tab Murid */}
        <div className="flex flex-wrap gap-2 border-t border-cyan-200/60 pt-3">
          <button
            type="button"
            onClick={() => setActiveTab('ujian')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
              activeTab === 'ujian'
                ? 'border-navy-900 bg-navy-900 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span>Ruang Tes OSN ({packets.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('link')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
              activeTab === 'link'
                ? 'border-cyan-700 bg-cyan-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Link2 className="h-3.5 w-3.5" />
            <span>Link dari Pembimbing ({links.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('evaluasi')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
              activeTab === 'evaluasi'
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Evaluasi Hasil Tes Saya ({visibleEvaluations.length})</span>
          </button>
        </div>

        {/* Filter Cabang OSN */}
        <div className="flex flex-wrap gap-1.5">
          {['Semua Cabang', ...OSN_BRANCHES].map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBranchFilter(b)}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                branchFilter === b
                  ? 'border-cyan-700 bg-cyan-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        {/* Filter Tahap Paket OSN */}
        <div className="flex flex-wrap gap-1.5 border-t border-cyan-200/40 pt-2.5">
          {(['Semua Tahap', ...OSN_STAGES.map((s) => s.id)] as Array<OsnStageId | 'Semua Tahap'>).map((st) => {
            const meta = OSN_STAGES.find((s) => s.id === st);
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(st)}
                className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                  stageFilter === st
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {meta ? `${meta.shortLabel} (${meta.volume})` : 'Semua Tahap'}
              </button>
            );
          })}
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} title={notice.title} message={notice.message} />}

      {/* TAB: LINK DARI PEMBIMBING (HANYA TAMPIL LINK SAJA, TANPA FORM EDIT) */}
      {activeTab === 'link' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h4 className="text-sm font-bold text-navy-900">
                Link Materi &amp; Referensi dari Pembimbing OSN
              </h4>
              <p className="text-xs text-slate-500">
                Ruang ini hanya menampilkan tautan yang dikirim langsung oleh masing-masing pembimbing sesuai cabangnya.
              </p>
            </div>

            {loadingLinks ? (
              <p className="py-6 text-center text-xs text-slate-500">Memuat tautan dari pembimbing...</p>
            ) : groupedLinks.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-500">
                Belum ada link yang dikirim oleh pembimbing untuk pilihan cabang ini.
              </div>
            ) : (
              <div className="space-y-4">
                {groupedLinks.map(([groupLabel, items]) => (
                  <div key={groupLabel} className="space-y-2">
                    <p className="text-xs font-bold text-cyan-900">{groupLabel}</p>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {items.map((item) => (
                        <a
                          key={item.id}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 transition-colors hover:border-cyan-400 hover:bg-cyan-50/50"
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-cyan-800 border border-cyan-200">
                                {MEDIA_PROVIDER_LABELS[item.provider] || 'Tautan'}
                              </span>
                              <span className="text-[10px] text-slate-500">
                                {new Date(item.createdAt).toLocaleDateString('id-ID')}
                              </span>
                            </div>
                            <p className="truncate text-xs font-bold text-navy-900">{item.title}</p>
                            {item.notes && (
                              <p className="line-clamp-2 text-[11px] text-slate-600">{item.notes}</p>
                            )}
                            <p className="truncate font-mono text-[10px] text-blue-700">{item.url}</p>
                          </div>
                          <ExternalLink className="h-4 w-4 shrink-0 text-cyan-700 mt-1" />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB: EVALUASI HASIL TES SAYA */}
      {activeTab === 'evaluasi' && (
        <div className="space-y-4">
          <form
            onSubmit={handleLookupEvaluations}
            className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
          >
            <div>
              <h4 className="text-sm font-bold text-navy-900">
                Cek Evaluasi Hasil Tes &amp; Catatan Pembimbing Terbaru
              </h4>
              <p className="text-xs text-slate-500">
                Masukkan <strong>Nama Lengkap</strong> dan <strong>NISN / No. Peserta</strong> yang sama saat mengerjakan tes untuk memuat deskripsi evaluasi otomatis serta arahan terbaru dari pembimbing.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 items-end">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap</label>
                <input
                  required
                  value={lookupName}
                  onChange={(e) => setLookupName(e.target.value)}
                  placeholder="Nama sesuai saat tes"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">NISN / No. Peserta</label>
                <input
                  required
                  value={lookupNumber}
                  onChange={(e) => setLookupNumber(e.target.value)}
                  placeholder="Contoh: 0081234567"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
                />
              </div>
              <button
                type="submit"
                disabled={lookingUp}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-60 cursor-pointer"
              >
                {lookingUp ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
                <span>Muat Evaluasi Saya</span>
              </button>
            </div>
            {lookupError && <NoticeBanner variant="warning" message={lookupError} />}
            {lookupDone && !lookupError && (
              <NoticeBanner variant="success" message="Data evaluasi terbaru dari pembimbing berhasil dimuat dan disimpan di perangkat Anda." />
            )}
          </form>

          {visibleEvaluations.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-xs text-slate-500">
              Belum ada evaluasi tes OSN yang tersimpan di perangkat ini. Setelah menyelesaikan tes atau melakukan pencarian di atas, deskripsi evaluasi hasil tes akan muncul otomatis di sini.
            </div>
          ) : (
            <div className="space-y-4">
              {visibleEvaluations.map((rec) => (
                <OsnEvaluationCard key={rec.id} record={rec} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: RUANG TES OSN (GERBANG TOKEN) */}
      {activeTab === 'ujian' && (
        <div className="space-y-4">
          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-navy-900">
              Daftar Paket Pembinaan OSN Tersedia ({packets.length})
            </h4>
            {loading ? (
              <div className="rounded-lg border border-slate-200 bg-white p-6 text-center text-xs text-slate-500">
                Memuat paket pembinaan OSN...
              </div>
            ) : packets.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-xs text-slate-500">
                Belum ada paket pembinaan OSN yang dipublikasikan untuk pilihan cabang ini. Silakan tunggu pembimbing memublikasikan soal dan membagikan token.
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {packets.map((pkt) => {
                  const isSelected = pkt.id === selectedPacketId;
                  return (
                    <div
                      key={pkt.id}
                      onClick={() => {
                        setSelectedPacketId(pkt.id);
                        setNotice(null);
                        window.setTimeout(() => gateFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
                      }}
                      className={`rounded-xl border p-4 text-left transition-all cursor-pointer space-y-1.5 ${
                        isSelected
                          ? 'border-cyan-600 bg-cyan-50/70 ring-1 ring-cyan-500/40'
                          : 'border-slate-200 bg-white hover:border-cyan-300'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-cyan-700 px-2 py-0.5 text-[10px] font-bold text-white">
                            {pkt.branchName}
                          </span>
                          <span className="rounded bg-navy-900 px-2 py-0.5 text-[10px] font-bold text-gold-500">
                            {pkt.stage} · {pkt.volume}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700">
                          <Lock className="h-3 w-3" />
                          <span>Token</span>
                        </span>
                      </div>
                      <p className="text-sm font-bold text-navy-900">{pkt.title}</p>
                      <p className="text-[11px] text-slate-600">
                        {pkt.pgCount} PG · {pkt.uraianCount} Uraian · {pkt.durationMinutes} menit
                      </p>
                      <p className="text-[10px] text-slate-500">
                        Kunci setelah selesai:{' '}
                        <strong className={pkt.showExplanationAfterSubmit ? 'text-emerald-700' : 'text-amber-700'}>
                          {pkt.showExplanationAfterSubmit ? 'Tampil' : 'Disembunyikan Pembimbing'}
                        </strong>
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[10px] text-slate-500">
                        <span>Pembimbing: {pkt.publishedByName || 'Pembimbing OSN'}</span>
                        {pkt.pdfUrl && (
                          <a
                            href={`${pkt.pdfUrl}#page=${pkt.pdfPage || 1}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 font-semibold text-cyan-800 hover:underline"
                          >
                            <ExternalLink className="h-3 w-3" />
                            <span>Lihat PDF (Hal. {pkt.pdfPage || 1})</span>
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {selectedPacket && (
            <form
              ref={gateFormRef}
              onSubmit={handleVerifyAndEnter}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-navy-900 flex items-center gap-1.5">
                    <KeyRound className="h-4 w-4 text-amber-600" />
                    <span>Verifikasi Token Masuk — {selectedPacket.title}</span>
                  </h4>
                  <p className="text-xs text-slate-500">
                    Durasi {selectedPacket.durationMinutes} menit · Target nilai {selectedPacket.kktp} · Hasil otomatis masuk ke pembimbing penerbit token.
                  </p>
                </div>
                {selectedPacketLock && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    <span>Sudah Selesai</span>
                  </span>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap Peserta</label>
                  <input
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Nama sesuai daftar peserta"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">NISN / No. Peserta OSN</label>
                  <input
                    required
                    value={examNumber}
                    onChange={(e) => setExamNumber(e.target.value)}
                    placeholder="Contoh: 0081234567"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Kelas Asal (untuk rekap)</label>
                  <select
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                  >
                    {CLASSROOM_NAMES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Token OSN dari Pembimbing</label>
                  <input
                    required
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value.toUpperCase())}
                    placeholder="6 karakter token"
                    className="w-full rounded-md border border-amber-400 bg-amber-50/40 px-3 py-2 font-mono text-sm font-bold tracking-widest text-navy-900"
                  />
                </div>
              </div>

              <SignatureCaptureBox
                label="Tanda Tangan Peserta (Gores Layar — Opsional)"
                helperText="Goreskan tanda tangan dengan jari atau mouse bila diminta pembimbing."
                value={signatureDataUrl}
                onChange={setSignatureDataUrl}
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={verifying || Boolean(selectedPacketLock)}
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
                >
                  {verifying ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4 text-gold-500" />}
                  <span>Verifikasi Token &amp; Masuk Ruang OSN</span>
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
