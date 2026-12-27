import { useCallback, useEffect, useState } from 'react';
import { Award, AlertTriangle, CheckCircle2, RefreshCw, ShieldCheck } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { SCHOOL_IDENTITY } from '../../lib/constants';
import { getEscalationStatus } from '../../lib/tatib2026';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { TataTertibPanel } from './TataTertibPanel';

interface PointRecord {
  id: string;
  category: 'Pelanggaran' | 'Prestasi';
  title: string;
  points: number;
  record_date: string;
  description?: string | null;
  follow_up?: string | null;
  recorded_by_name: string;
  student_acknowledged_at?: string | null;
}

interface ProfilSiswaPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  onOpenLogin: () => void;
}

export function ProfilSiswaPanel({ user, dbConnected, onOpenLogin }: ProfilSiswaPanelProps) {
  const [profile, setProfile] = useState<{
    full_name: string;
    nis?: string;
    nisn?: string;
    class_name: string;
    status?: string;
  } | null>(null);
  const [records, setRecords] = useState<PointRecord[]>([]);
  const [totals, setTotals] = useState({
    violationPoints: 0,
    achievementPoints: 0,
    violationCount: 0,
    achievementCount: 0,
  });
  const [loading, setLoading] = useState(false);

  const loadPoints = useCallback(async () => {
    if (!dbConnected || !user) return;
    setLoading(true);
    try {
      const res = await apiFetch<{
        data: PointRecord[];
        totals: typeof totals;
        studentProfile?: typeof profile;
      }>('/api/student-points');
      setRecords(res.data || []);
      if (res.totals) setTotals(res.totals);
      if (res.studentProfile) setProfile(res.studentProfile);
    } catch {
      setRecords([]);
    } finally {
      setLoading(false);
    }
  }, [dbConnected, user]);

  useEffect(() => {
    void loadPoints();
  }, [loadPoints]);

  async function handleAcknowledge(id: string) {
    try {
      await apiFetch(`/api/student-points/${id}/acknowledge`, { method: 'PATCH' });
      await loadPoints();
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-6">
      {/* Ringkasan Profil & Poin Pribadi */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">Profil Siswa &amp; Catatan Poin</h3>
            <p className="text-xs text-slate-500">
              Tahun Ajaran Aktif {SCHOOL_IDENTITY.defaultAcademicYear} · Semester {SCHOOL_IDENTITY.defaultSemester}
            </p>
          </div>
          {user && (
            <button
              type="button"
              onClick={() => void loadPoints()}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Segarkan</span>
            </button>
          )}
        </div>

        {!user ? (
          <NoticeBanner
            variant="info"
            title="Masuk untuk Melihat Poin Pribadi Anda"
            message="Anda tetap dapat membaca seluruh Tata Tertib & Poin Sekolah di bawah. Masuk dengan akun siswa untuk melihat riwayat poin pribadi Anda."
            action={
              <button type="button" onClick={onOpenLogin} className="rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer">
                Masuk Akun Murid
              </button>
            }
          />
        ) : (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-4">
              <div className="rounded-md border border-slate-200 bg-slate-50 p-3 sm:col-span-2">
                <p className="text-[11px] font-medium text-slate-500">Nama Siswa</p>
                <p className="text-sm font-bold text-navy-900">{profile?.full_name || user.fullName}</p>
                <p className="text-[11px] text-slate-600">
                  {profile ? `Kelas ${profile.class_name} · NISN ${profile.nisn || '-'}` : 'Akun aktif terhubung'}
                </p>
              </div>
              <div className="rounded-md border border-rose-200 bg-rose-50/70 p-3">
                <p className="text-[11px] font-medium text-rose-800">Poin Pelanggaran</p>
                <p className="text-xl font-bold font-mono text-rose-900">-{totals.violationPoints}</p>
                <p className="text-[11px] text-rose-700">{totals.violationCount} catatan</p>
              </div>
              <div className="rounded-md border border-emerald-200 bg-emerald-50/70 p-3">
                <p className="text-[11px] font-medium text-emerald-800">Poin Prestasi</p>
                <p className="text-xl font-bold font-mono text-emerald-900">+{totals.achievementPoints}</p>
                <p className="text-[11px] text-emerald-700">{totals.achievementCount} penghargaan</p>
              </div>
            </div>

            {(() => {
              const esc = getEscalationStatus(totals.violationPoints);
              return (
                <div
                  className={`rounded-md border px-4 py-3 text-xs ${
                    esc.prosesNumber >= 5
                      ? 'border-red-300 bg-red-50 text-red-950'
                      : esc.prosesNumber >= 3
                        ? 'border-rose-200 bg-rose-50 text-rose-900'
                        : esc.prosesNumber >= 1
                          ? 'border-amber-200 bg-amber-50 text-amber-900'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  }`}
                >
                  <p className="font-bold">Status Pembinaan: {esc.statusLabel}</p>
                  {esc.step ? (
                    <p className="mt-0.5">{esc.step.actionText}</p>
                  ) : (
                    <p className="mt-0.5">
                      Pertahankan kedisiplinan dan perilaku baik Anda di lingkungan {SCHOOL_IDENTITY.schoolName}.
                    </p>
                  )}
                  {esc.nextStep && esc.pointsToNext !== null && (
                    <p className="mt-1 text-[11px] opacity-85">
                      Ambang tahap berikutnya ({esc.nextStep.prosesLabel} · {esc.nextStep.handlerLabel}): {esc.nextStep.threshold} poin (tersisa {esc.pointsToNext} poin).
                    </p>
                  )}
                </div>
              );
            })()}

            {records.length === 0 ? (
              <p className="rounded-md border border-slate-200 bg-slate-50 p-4 text-center text-xs text-slate-500">
                Belum ada catatan poin pelanggaran atau prestasi pada akun Anda.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 rounded-md border border-slate-200">
                {records.map((r) => {
                  const isAch = r.category === 'Prestasi';
                  return (
                    <div key={r.id} className="flex flex-wrap items-start justify-between gap-3 p-3.5 text-xs">
                      <div className="flex gap-2.5">
                        <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${isAch ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                          {isAch ? <Award className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                        </div>
                        <div className="space-y-0.5">
                          <p className="font-bold text-navy-900">
                            {r.category} ({isAch ? `+${r.points}` : `-${r.points}`} poin) — {r.title}
                          </p>
                          {r.description && <p className="text-slate-700">{r.description}</p>}
                          {r.follow_up && <p className="text-slate-600">Tindak lanjut: {r.follow_up}</p>}
                          <p className="text-[11px] text-slate-500">
                            {r.record_date} · Oleh {r.recorded_by_name}
                          </p>
                        </div>
                      </div>
                      {r.student_acknowledged_at ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Sudah dibaca
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => void handleAcknowledge(r.id)}
                          className="rounded border border-navy-900/25 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                        >
                          Tandai Dibaca
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Daftar Tata Tertib & Poin Resmi Sekolah (Diimpor TU) */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-navy-900">
          <ShieldCheck className="h-5 w-5" />
          <h3 className="text-base font-bold">Pedoman Tata Tertib &amp; Poin Siswa {SCHOOL_IDENTITY.schoolName}</h3>
        </div>
        <TataTertibPanel mode="student" user={user} dbConnected={dbConnected} />
      </div>
    </div>
  );
}
