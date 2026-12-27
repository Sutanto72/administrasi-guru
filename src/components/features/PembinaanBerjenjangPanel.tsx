import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Loader2,
  Printer,
  RefreshCw,
  Save,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import {
  type EscalationHandlerRole,
  ROLE_LABEL_MAP,
  getEscalationStatus,
} from '../../lib/tatib2026';
import {
  type KartuKendaliPointRow,
  exportKartuKendaliPdf,
  exportSuratPembinaanPdf,
} from '../../lib/tatibExports';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { PembinaanMatrixCard } from './PembinaanMatrixCard';

interface EscalationRow {
  id: string;
  student_id: string;
  proses_number: 1 | 2 | 3 | 4 | 5;
  call_label: string;
  threshold_points: number;
  total_points_at_trigger: number;
  handler_role: EscalationHandlerRole;
  target_roles: EscalationHandlerRole[];
  warning_level: string;
  action_required: string;
  status: 'Menunggu Tindak Lanjut' | 'Dalam Pembinaan' | 'Orang Tua Dihubungi' | 'Surat Diterbitkan' | 'Selesai';
  meeting_date?: string | null;
  notes?: string | null;
  acknowledged_roles?: Record<string, { by: string; at: string }> | null;
  triggered_by_name?: string | null;
  handled_by_name?: string | null;
  created_at: string;
  students?: { full_name: string; nisn?: string | null; class_name: string } | null;
}

interface StudentPointRecord extends KartuKendaliPointRow {
  id: string;
  student_id: string;
  students?: { full_name: string; nisn?: string | null; class_name: string } | null;
}

interface PembinaanBerjenjangPanelProps {
  focusRole: 'all' | EscalationHandlerRole;
  title?: string;
  user: AuthUser | null;
  dbConnected: boolean;
  onOpenLogin: () => void;
  onOpenSetup?: () => void;
}

const STATUS_OPTIONS: EscalationRow['status'][] = [
  'Menunggu Tindak Lanjut',
  'Dalam Pembinaan',
  'Orang Tua Dihubungi',
  'Surat Diterbitkan',
  'Selesai',
];

function badgeToneForProses(proses: number): string {
  if (proses >= 5) return 'border-red-300 bg-red-100 text-red-900';
  if (proses === 4) return 'border-rose-300 bg-rose-50 text-rose-900';
  if (proses === 3) return 'border-orange-300 bg-orange-50 text-orange-900';
  if (proses === 2) return 'border-amber-300 bg-amber-50 text-amber-900';
  return 'border-sky-300 bg-sky-50 text-sky-900';
}

export function PembinaanBerjenjangPanel({
  focusRole,
  title = 'Pusat Koordinasi Pembinaan Berjenjang (Proses 1–5)',
  user,
  dbConnected,
  onOpenLogin,
  onOpenSetup,
}: PembinaanBerjenjangPanelProps) {
  const [escalations, setEscalations] = useState<EscalationRow[]>([]);
  const [points, setPoints] = useState<StudentPointRecord[]>([]);
  const [migrationMissing, setMigrationMissing] = useState(false);
  const [prosesFilter, setProsesFilter] = useState<0 | 1 | 2 | 3 | 4 | 5>(() => {
    if (focusRole === 'wali_kelas') return 1;
    if (focusRole === 'guru_bk') return 2;
    if (focusRole === 'waka_kesiswaan') return 3;
    if (focusRole === 'kepala_sekolah') return 4;
    if (focusRole === 'rapat_dewan_guru') return 5;
    return 0;
  });
  const [loading, setLoading] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [draftEdits, setDraftEdits] = useState<
    Record<string, { status: EscalationRow['status']; meeting_date: string; notes: string }>
  >({});
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));

  const loadData = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoading(true);
    try {
      const [escRes, ptRes] = await Promise.all([
        apiFetch<{ data: EscalationRow[]; migrationMissing?: boolean }>('/api/discipline-escalations'),
        apiFetch<{ data: StudentPointRecord[] }>('/api/student-points').catch(() => ({
          data: [] as StudentPointRecord[],
        })),
      ]);
      setEscalations(escRes.data || []);
      setMigrationMissing(Boolean(escRes.migrationMissing));
      setPoints(ptRes.data || []);
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memuat data pembinaan berjenjang.',
      });
    } finally {
      setLoading(false);
    }
  }, [dbConnected, isStaff]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  // Gabungkan daftar siswa yang mencapai >= 50 poin langsung dari student_points
  // agar tetap tampil otomatis walaupun migrasi 008 belum dijalankan
  const liveStudentsByStage = useMemo(() => {
    const map = new Map<
      string,
      {
        studentId: string;
        name: string;
        className: string;
        nisn: string | null;
        totalPoints: number;
        records: StudentPointRecord[];
      }
    >();
    for (const p of points) {
      if (p.category !== 'Pelanggaran') continue;
      const cur = map.get(p.student_id) || {
        studentId: p.student_id,
        name: p.students?.full_name || 'Siswa',
        className: p.students?.class_name || '-',
        nisn: p.students?.nisn || null,
        totalPoints: 0,
        records: [],
      };
      cur.totalPoints += Number(p.points || 0);
      cur.records.push(p);
      map.set(p.student_id, cur);
    }
    return Array.from(map.values())
      .map((s) => ({ ...s, escalation: getEscalationStatus(s.totalPoints) }))
      .filter((s) => s.escalation.prosesNumber > 0)
      .sort((a, b) => b.totalPoints - a.totalPoints);
  }, [points]);

  const countsByProses = useMemo(() => {
    const counts: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    if (escalations.length > 0) {
      for (const e of escalations) {
        counts[0] += 1;
        counts[e.proses_number] = (counts[e.proses_number] || 0) + 1;
      }
    } else {
      for (const s of liveStudentsByStage) {
        counts[0] += 1;
        counts[s.escalation.prosesNumber] = (counts[s.escalation.prosesNumber] || 0) + 1;
      }
    }
    return counts;
  }, [escalations, liveStudentsByStage]);

  const visibleEscalations = useMemo(() => {
    if (prosesFilter === 0) return escalations;
    return escalations.filter((e) => e.proses_number === prosesFilter);
  }, [escalations, prosesFilter]);

  const visibleLive = useMemo(() => {
    if (prosesFilter === 0) return liveStudentsByStage;
    return liveStudentsByStage.filter((s) => s.escalation.prosesNumber === prosesFilter);
  }, [liveStudentsByStage, prosesFilter]);

  const activeAckRole: EscalationHandlerRole = useMemo(() => {
    if (focusRole !== 'all') return focusRole;
    if (user?.roles.includes('kepala_sekolah')) return 'kepala_sekolah';
    if (user?.roles.includes('waka_kesiswaan')) return 'waka_kesiswaan';
    if (user?.roles.includes('guru_bk')) return 'guru_bk';
    return 'wali_kelas';
  }, [focusRole, user]);

  function getDraft(row: EscalationRow) {
    return (
      draftEdits[row.id] || {
        status: row.status,
        meeting_date: row.meeting_date || '',
        notes: row.notes || '',
      }
    );
  }

  async function handleSaveEscalation(row: EscalationRow, acknowledgeRole?: EscalationHandlerRole) {
    setSavingId(row.id);
    setNotice(null);
    const d = getDraft(row);
    try {
      const res = await apiFetch<{ message: string }>(`/api/discipline-escalations/${row.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          status: d.status,
          meeting_date: d.meeting_date || null,
          notes: d.notes || null,
          acknowledge_role: acknowledgeRole,
        }),
      });
      setNotice({ variant: 'success', message: res.message });
      await loadData();
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memperbarui status pembinaan.',
      });
    } finally {
      setSavingId(null);
    }
  }

  if (!isStaff) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 text-center space-y-3">
        <ShieldAlert className="mx-auto h-8 w-8 text-navy-900" />
        <p className="text-sm font-bold text-navy-900">{title}</p>
        <p className="text-xs text-slate-600">
          Masuk dengan akun guru, Wali Kelas, BK, Waka Kesiswaan, atau Kepala Sekolah untuk mengakses koordinasi pembinaan berjenjang.
        </p>
        <button
          type="button"
          onClick={onOpenLogin}
          className="rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
        >
          Masuk Akun Guru / Pimpinan
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {migrationMissing && (
        <NoticeBanner
          variant="warning"
          title="Jalankan Migrasi SQL 008 untuk Menyimpan Log Koordinasi"
          message="Saat ini tahapan pembinaan tetap terhitung otomatis dari total poin siswa. Jalankan 008_tatib_dan_pembinaan_berjenjang.sql agar setiap tanda terima antar ruang, tanggal rapat dewan guru, dan status surat peringatan tersimpan permanen di Supabase."
          action={
            onOpenSetup ? (
              <button
                type="button"
                onClick={onOpenSetup}
                className="rounded-md border border-current/30 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 cursor-pointer whitespace-nowrap"
              >
                Buka Menu Database
              </button>
            ) : undefined
          }
        />
      )}

      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">{title}</h3>
            <p className="text-xs text-slate-500">
              Setiap kali poin pelanggaran siswa mencapai ambang 50–450, pemberitahuan otomatis diteruskan antar ruang: <strong>Wali Kelas → BK → Waka Kesiswaan → Kepala Sekolah → Rapat Dewan Guru</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadData()}
            className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Segarkan</span>
          </button>
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

        {/* Filter per Tahap Proses 1–5 */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 0 as const, label: `Semua Tahap (${countsByProses[0] || 0})` },
            { id: 1 as const, label: `Proses 1 · Wali Kelas (${countsByProses[1] || 0})` },
            { id: 2 as const, label: `Proses 2 · BK (${countsByProses[2] || 0})` },
            { id: 3 as const, label: `Proses 3 · Waka Kesiswaan (${countsByProses[3] || 0})` },
            { id: 4 as const, label: `Proses 4 · Kepala Sekolah (${countsByProses[4] || 0})` },
            { id: 5 as const, label: `Proses 5 · Rapat Dewan Guru (${countsByProses[5] || 0})` },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setProsesFilter(f.id)}
              className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                prosesFilter === f.id
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Daftar Log Koordinasi Persisten (Migrasi 008) */}
        {loading ? (
          <div className="flex items-center justify-center gap-2 p-8 text-xs text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Memuat notifikasi pembinaan berjenjang...</span>
          </div>
        ) : visibleEscalations.length > 0 ? (
          <div className="space-y-3">
            {visibleEscalations.map((row) => {
              const studentRecords = points.filter((p) => p.student_id === row.student_id);
              const d = getDraft(row);
              const ackMap = row.acknowledged_roles || {};
              const ackRoles = row.target_roles || [];
              const studentName = row.students?.full_name || 'Siswa';
              const className = row.students?.class_name || '-';
              const nisn = row.students?.nisn || null;
              return (
                <div key={row.id} className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded border px-2 py-0.5 text-[11px] font-bold ${badgeToneForProses(row.proses_number)}`}>
                          Proses {row.proses_number} — {row.call_label} ({row.threshold_points} poin)
                        </span>
                        <span className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-navy-900">
                          {row.warning_level}
                        </span>
                        <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700">
                          Status: {row.status}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-navy-900">
                        {studentName} · Kelas {className} · Total {row.total_points_at_trigger} poin
                      </p>
                      <p className="text-xs text-slate-700">
                        <strong>Tindakan Wajib ({ROLE_LABEL_MAP[row.handler_role]}):</strong> {row.action_required}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          exportKartuKendaliPdf({
                            studentName,
                            className,
                            nisn,
                            records: studentRecords,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                      >
                        <Printer className="h-3 w-3" />
                        <span>Kartu Kendali PDF</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          exportSuratPembinaanPdf({
                            studentName,
                            className,
                            nisn,
                            totalViolationPoints: Math.max(
                              row.total_points_at_trigger,
                              studentRecords
                                .filter((r) => r.category === 'Pelanggaran')
                                .reduce((sum, r) => sum + Number(r.points || 0), 0),
                            ),
                            meetingDate: d.meeting_date || null,
                            notes: d.notes || null,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded border border-navy-900/30 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-navy-900 hover:text-white cursor-pointer"
                      >
                        <FileText className="h-3 w-3" />
                        <span>Surat Panggilan / SP</span>
                      </button>
                    </div>
                  </div>

                  {/* Status Tanda Terima Antar Ruang */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 mr-1">
                      <Users className="h-3.5 w-3.5" /> Notifikasi Otomatis Terkirim ke:
                    </span>
                    {ackRoles.map((roleKey) => {
                      const ackInfo = ackMap[roleKey];
                      return (
                        <span
                          key={roleKey}
                          className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold ${
                            ackInfo
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                              : 'border-amber-200 bg-amber-50 text-amber-800'
                          }`}
                          title={ackInfo ? `Diterima oleh ${ackInfo.by}` : 'Menunggu konfirmasi diterima'}
                        >
                          {ackInfo && <CheckCircle2 className="h-3 w-3" />}
                          {ROLE_LABEL_MAP[roleKey] || roleKey}
                        </span>
                      );
                    })}
                  </div>

                  {/* Form Tindak Lanjut & Keputusan */}
                  <div className="grid gap-2 border-t border-slate-200 pt-3 sm:grid-cols-12">
                    <div className="sm:col-span-3">
                      <label className="mb-0.5 block text-[10px] font-semibold text-slate-600">Status Penanganan</label>
                      <select
                        value={d.status}
                        onChange={(e) =>
                          setDraftEdits((prev) => ({
                            ...prev,
                            [row.id]: { ...d, status: e.target.value as EscalationRow['status'] },
                          }))
                        }
                        className="w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-xs"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-3">
                      <label className="mb-0.5 block text-[10px] font-semibold text-slate-600">
                        {row.proses_number === 5 ? 'Tgl Rapat Dewan Guru' : 'Tgl Panggilan Ortu'}
                      </label>
                      <input
                        type="date"
                        value={d.meeting_date}
                        onChange={(e) =>
                          setDraftEdits((prev) => ({
                            ...prev,
                            [row.id]: { ...d, meeting_date: e.target.value },
                          }))
                        }
                        className="w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-6">
                      <label className="mb-0.5 block text-[10px] font-semibold text-slate-600">
                        Catatan Pembinaan / Hasil Rapat Dewan Guru
                      </label>
                      <input
                        value={d.notes}
                        onChange={(e) =>
                          setDraftEdits((prev) => ({
                            ...prev,
                            [row.id]: { ...d, notes: e.target.value },
                          }))
                        }
                        placeholder="Tuliskan hasil pemanggilan, kesepakatan orang tua, atau keputusan rapat..."
                        className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2 sm:col-span-12 justify-end">
                      <button
                        type="button"
                        disabled={savingId === row.id}
                        onClick={() => void handleSaveEscalation(row, activeAckRole)}
                        className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Tandai Diterima ({ROLE_LABEL_MAP[activeAckRole]}) &amp; Simpan</span>
                      </button>
                      <button
                        type="button"
                        disabled={savingId === row.id}
                        onClick={() => void handleSaveEscalation(row)}
                        className="inline-flex items-center gap-1 rounded bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
                      >
                        {savingId === row.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                        <span>Simpan Perubahan</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : visibleLive.length > 0 ? (
          <div className="space-y-3">
            {visibleLive.map((s) => (
              <div key={s.studentId} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className={`inline-block rounded border px-2 py-0.5 text-[11px] font-bold ${badgeToneForProses(s.escalation.prosesNumber)}`}>
                    {s.escalation.statusLabel}
                  </span>
                  <p className="text-sm font-bold text-navy-900">
                    {s.name} · Kelas {s.className} · Total {s.totalPoints} poin pelanggaran
                  </p>
                  <p className="text-xs text-slate-600">{s.escalation.step?.actionText}</p>
                  <p className="text-[11px] text-slate-500">
                    Terhubung ke: {s.escalation.notifyRoles.map((r) => ROLE_LABEL_MAP[r]).join(' → ')}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      exportKartuKendaliPdf({
                        studentName: s.name,
                        className: s.className,
                        nisn: s.nisn,
                        records: s.records,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Kartu Kendali PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      exportSuratPembinaanPdf({
                        studentName: s.name,
                        className: s.className,
                        nisn: s.nisn,
                        totalViolationPoints: s.totalPoints,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded bg-navy-900 px-2.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Surat Panggilan / SP</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-xs text-slate-500">
            Belum ada siswa yang mencapai tahap {prosesFilter === 0 ? 'pembinaan (≥ 50 poin)' : `Proses ${prosesFilter}`}. Saat poin pelanggaran siswa melewati ambang batas, notifikasi akan muncul otomatis di sini.
          </p>
        )}
      </div>

      <PembinaanMatrixCard highlightProses={prosesFilter || undefined} />
    </div>
  );
}
