import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Loader2,
  RefreshCw,
  Send,
  XCircle,
} from 'lucide-react';
import { CLASSROOM_NAMES } from '../../lib/constants';
import { getMenuTheme } from '../../lib/menuColors';
import { fetchPublishedPackets, packetMatchesClass, submitStudentAttempt } from '../../lib/bankSoalStore';
import type {
  BankSoalPublicPacket,
  BankSoalSubmissionRecord,
} from '../../lib/bankSoalTypes';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface RuangMuridBankSoalPanelProps {
  user: AuthUser | null;
  selectedSubject: string;
}

export function RuangMuridBankSoalPanel({
  user,
  selectedSubject,
}: RuangMuridBankSoalPanelProps) {
  const [packets, setPackets] = useState<BankSoalPublicPacket[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterAllSubjects, setFilterAllSubjects] = useState(true);
  const [filterClass, setFilterClass] = useState<string>('Semua Kelas');
  const [examFilter, setExamFilter] = useState<'semua' | 'uts' | 'latihan'>('semua');
  const [activePacket, setActivePacket] = useState<BankSoalPublicPacket | null>(null);

  // Identitas siswa saat mengerjakan
  const [studentName, setStudentName] = useState(user?.fullName || '');
  const [studentClass, setStudentClass] = useState('X1');
  const [nisn, setNisn] = useState('');

  // State pengerjaan interaktif
  const [pgAnswers, setPgAnswers] = useState<Record<string, string>>({});
  const [uraianAnswers, setUraianAnswers] = useState<Record<string, string>>({});
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<BankSoalSubmissionRecord | null>(null);
  const [notice, setNotice] = useState<{ variant: 'success' | 'warning' | 'error' | 'info'; message: string } | null>(null);

  useEffect(() => {
    if (user?.fullName && !studentName) {
      setStudentName(user.fullName);
    }
  }, [user, studentName]);

  const loadPackets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchPublishedPackets(
        filterAllSubjects ? undefined : { subject: selectedSubject },
      );
      setPackets(res.data || []);
    } finally {
      setLoading(false);
    }
  }, [filterAllSubjects, selectedSubject]);

  useEffect(() => {
    void loadPackets();
  }, [loadPackets]);

  const visiblePackets = useMemo(() => {
    return packets.filter((pkt) => {
      if (pkt.presetId === 'uas_ganjil' || pkt.presetId === 'uas_genap' || pkt.requiresToken) {
        return false;
      }
      if (filterClass !== 'Semua Kelas' && !packetMatchesClass(pkt, filterClass)) return false;
      if (examFilter === 'uts') return pkt.presetId === 'uts';
      if (examFilter === 'latihan') return pkt.presetId !== 'uts';
      return true;
    });
  }, [packets, filterClass, examFilter]);

  // Hitung mundur timer saat siswa sedang mengerjakan soal
  useEffect(() => {
    if (!activePacket || result) return;
    if (remainingSeconds <= 0) return;
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [activePacket, result, remainingSeconds]);

  function startPacket(pkt: BankSoalPublicPacket) {
    setActivePacket(pkt);
    if (filterClass !== 'Semua Kelas') {
      setStudentClass(filterClass);
    }
    setPgAnswers({});
    setUraianAnswers({});
    setResult(null);
    setNotice(null);
    setRemainingSeconds(pkt.durationMinutes * 60);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function exitPacket() {
    setActivePacket(null);
    setResult(null);
    setNotice(null);
  }

  const answeredPgCount = useMemo(() => {
    if (!activePacket) return 0;
    return activePacket.questions.filter((q) => q.type === 'PG' && pgAnswers[q.id]).length;
  }, [activePacket, pgAnswers]);

  const totalPgCount = useMemo(() => {
    if (!activePacket) return 0;
    return activePacket.questions.filter((q) => q.type === 'PG').length;
  }, [activePacket]);

  async function handleSubmitQuiz(e: React.FormEvent) {
    e.preventDefault();
    if (!activePacket) return;
    if (!studentName.trim()) {
      setNotice({ variant: 'warning', message: 'Silakan isi Nama Lengkap Anda sebelum mengirim jawaban.' });
      return;
    }

    setSubmitting(true);
    setNotice(null);
    try {
      const usedSeconds = Math.max(0, activePacket.durationMinutes * 60 - remainingSeconds);
      const res = await submitStudentAttempt({
        packetId: activePacket.id,
        studentName: studentName.trim(),
        className: studentClass,
        nisn: nisn.trim() || undefined,
        pgAnswers,
        uraianAnswers,
        durationUsedSeconds: usedSeconds,
      });
      setResult(res.data);
      setNotice({
        variant: res.data.status.includes('Tuntas') ? 'success' : 'warning',
        message: res.message,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mengirim jawaban.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  function formatTimer(sec: number): string {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // TAMPILAN PENGERJAAN SOAL AKTIF
  if (activePacket) {
    return (
      <div className="space-y-4">
        <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-white/95 p-4 shadow-sm backdrop-blur-sm">
          <div>
            <button
              type="button"
              onClick={exitPacket}
              className="mb-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Daftar Kuis &amp; Ujian</span>
            </button>
            <h3 className="text-base font-bold text-navy-900">{activePacket.title}</h3>
            <p className="text-xs text-slate-600">
              {activePacket.subjectName} · {activePacket.presetLabel} · KKTP {activePacket.kktp}
            </p>
          </div>
          {!result && (
            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-center">
                <p className="text-[10px] font-semibold text-slate-500">Terjawab PG</p>
                <p className="font-mono text-sm font-bold text-navy-900">
                  {answeredPgCount}/{totalPgCount}
                </p>
              </div>
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 font-mono text-sm font-bold ${
                  remainingSeconds <= 120
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : 'border-emerald-300 bg-emerald-50 text-emerald-800'
                }`}
              >
                <Clock className="h-4 w-4" />
                <span>{formatTimer(remainingSeconds)}</span>
              </div>
            </div>
          )}
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

        {/* TAMPILAN HASIL SETELAH KIRIM */}
        {result ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-center space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Hasil Pengerjaan Anda</p>
              <p className="font-mono text-5xl font-extrabold text-navy-900">
                {result.pgTotal > 0 ? result.score : 'Terkirim'}
              </p>
              <p className="text-sm font-semibold text-slate-700">
                {result.studentName} · Kelas {result.className}
              </p>
              {result.pgTotal > 0 && (
                <p className="text-xs text-slate-600">
                  Pilihan Ganda Benar: <strong>{result.pgCorrect}</strong> dari <strong>{result.pgTotal}</strong> soal · KKTP {result.kktp}
                </p>
              )}
              <div className="pt-2">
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
                  <span>{result.pgTotal === 0 ? 'Jawaban Uraian Menunggu Koreksi Guru' : result.status}</span>
                </span>
              </div>
            </div>

            {activePacket.showExplanationAfterSubmit && result.feedback && (
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-navy-900">Pembahasan &amp; Koreksi Jawaban</h4>
                {activePacket.questions.map((q, idx) => {
                  const fb = result.feedback?.find((f) => f.questionId === q.id);
                  return (
                    <div key={q.id} className="rounded-lg border border-slate-200 bg-white p-4 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-bold text-white">
                          No. {idx + 1}
                        </span>
                        {q.type === 'PG' && (
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                              fb?.isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {fb?.isCorrect ? 'Benar' : `Salah (Jawaban Anda: ${fb?.selectedAnswer || '-'})`}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-slate-900">{q.questionText}</p>
                      {q.type === 'PG' && fb?.correctAnswer && (
                        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-950">
                          <strong>Kunci Jawaban: {fb.correctAnswer}</strong>
                          {fb.explanation && <span> — {fb.explanation}</span>}
                        </div>
                      )}
                      {q.type === 'Uraian' && (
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
                onClick={exitPacket}
                className="rounded-lg bg-navy-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-navy-800 cursor-pointer"
              >
                Selesai &amp; Kembali ke Daftar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitQuiz} className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <p className="text-xs text-slate-700">
                <strong>Petunjuk:</strong> {activePacket.instructions}
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap Siswa *</label>
                  <input
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Masukkan nama lengkap Anda"
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Kelas *</label>
                  <select
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  >
                    {CLASSROOM_NAMES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">NISN (Opsional)</label>
                  <input
                    value={nisn}
                    onChange={(e) => setNisn(e.target.value)}
                    placeholder="10 digit NISN"
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            {activePacket.questions.map((q, idx) => (
              <div key={q.id} className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-bold text-white">
                    No. {idx + 1}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                    {q.type === 'PG' ? 'Pilihan Ganda' : 'Uraian'} · {q.topic}
                  </span>
                </div>
                <p className="text-sm font-medium leading-relaxed text-slate-900">{q.questionText}</p>
                {q.type === 'PG' && q.options ? (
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
                ) : (
                  <textarea
                    rows={3}
                    value={uraianAnswers[q.id] || ''}
                    onChange={(e) => setUraianAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder="Tulis jawaban uraian Anda secara jelas dan lengkap..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                )}
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs text-emerald-950">
                Pastikan seluruh jawaban sudah diperiksa. Setelah klik kirim, nilai Pilihan Ganda akan langsung muncul dan terkirim ke guru mata pelajaran.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 cursor-pointer whitespace-nowrap"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                <span>Kirim Jawaban &amp; Lihat Nilai</span>
              </button>
            </div>
          </form>
        )}
      </div>
    );
  }

  // TAMPILAN DAFTAR PAKET DIPUBLIKASIKAN GURU
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">Kuis, Uji Kompetensi, Remedial/Pengayaan, UTS &amp; Latihan TKA</h3>
            <p className="text-xs text-slate-600">
              Pilih kelas Anda untuk menampilkan paket latihan sesuai sasaran guru. Untuk ujian semester resmi, silakan buka tab <strong>Ruang Ujian Semester</strong>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900"
              aria-label="Filter kelas siswa"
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
              Mapel: {selectedSubject}
            </button>
            <button
              type="button"
              onClick={() => void loadPackets()}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-2.5">
          {(
            [
              { id: 'semua', label: 'Semua Paket', clsActive: 'bg-blue-600 text-white border-blue-600', clsIdle: 'bg-blue-50 text-blue-800 border-blue-200' },
              { id: 'uts', label: 'Ujian Tengah Semester', clsActive: 'bg-amber-600 text-white border-amber-600', clsIdle: 'bg-amber-50 text-amber-900 border-amber-200' },
              { id: 'latihan', label: 'Kuis, Uji Kom., Remedial & TKA', clsActive: 'bg-teal-600 text-white border-teal-600', clsIdle: 'bg-teal-50 text-teal-800 border-teal-200' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setExamFilter(f.id)}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                examFilter === f.id ? f.clsActive : f.clsIdle
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Memuat paket soal dari guru...
        </div>
      ) : visiblePackets.length === 0 ? (
        <NoticeBanner
          variant="info"
          title="Belum Ada Paket Soal Sesuai Filter"
          message={`Belum ada kuis atau ujian yang dipublikasikan guru${filterAllSubjects ? '' : ` untuk ${selectedSubject}`}${filterClass !== 'Semua Kelas' ? ` bagi kelas ${filterClass}` : ''}. Guru mata pelajaran dapat membuka Ruang Guru → Bank Soal, mencentang target kelas, lalu klik "Publikasikan ke Ruang Murid".`}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePackets.map((pkt, idx) => {
            const theme = getMenuTheme(idx);
            const isUts = pkt.presetId === 'uts';
            return (
              <div
                key={pkt.id}
                className={`flex flex-col justify-between overflow-hidden rounded-xl border p-5 ${theme.card}`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${theme.inactiveBadge}`}>
                      {pkt.presetLabel}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {pkt.targetClass}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-navy-900">{pkt.title}</h4>
                  <p className="text-xs text-slate-600">
                    {pkt.subjectName} · {pkt.pgCount} PG{pkt.uraianCount > 0 ? ` + ${pkt.uraianCount} Uraian` : ''} · {pkt.durationMinutes} menit
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Guru: {pkt.publishedByName} · KKTP {pkt.kktp}
                  </p>
                  {isUts && (
                    <span className="inline-block rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      Terhubung: Pengawas, Guru Mapel &amp; Panitia Ujian
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => startPacket(pkt)}
                  className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-bold transition-all cursor-pointer ${theme.active}`}
                >
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  <span>Kerjakan Sekarang</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
