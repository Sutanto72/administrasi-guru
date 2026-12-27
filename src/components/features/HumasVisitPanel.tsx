import { useCallback, useEffect, useState } from 'react';
import { Download, HeartHandshake, Loader2, RefreshCw, Save, Trash2 } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { CLASSROOM_NAMES } from '../../lib/constants';
import { exportTableToPdf } from '../../lib/tableExports';
import type { AuthUser, TeacherRecord } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface HumasVisitRow {
  id: string;
  student_name: string;
  class_name: string;
  visit_type: 'Penjengukan Siswa Sakit' | 'Takziah / Duka' | 'Kunjungan Rumah' | 'Kegiatan Sosial Lainnya';
  visit_date: string;
  visit_time?: string | null;
  location_address: string;
  reason_notes: string;
  status: 'Menunggu' | 'Didampingi Waka' | 'Diutus Guru' | 'Selesai';
  assigned_companion_name?: string | null;
  humas_response?: string | null;
  reported_by?: string | null;
  reported_by_name: string;
}

interface HumasVisitPanelProps {
  mode: 'walas' | 'waka';
  defaultClass?: string;
  user: AuthUser | null;
  dbConnected: boolean;
  onOpenLogin: () => void;
  onOpenSetup?: () => void;
}

function badgeClass(status: HumasVisitRow['status']): string {
  switch (status) {
    case 'Selesai':
      return 'border-emerald-200 bg-emerald-50 text-emerald-800';
    case 'Didampingi Waka':
    case 'Diutus Guru':
      return 'border-sky-200 bg-sky-50 text-sky-800';
    default:
      return 'border-amber-200 bg-amber-50 text-amber-800';
  }
}

export function HumasVisitPanel({
  mode,
  defaultClass = 'X1',
  user,
  dbConnected,
  onOpenLogin,
  onOpenSetup,
}: HumasVisitPanelProps) {
  const [visits, setVisits] = useState<HumasVisitRow[]>([]);
  const [teachers, setTeachers] = useState<TeacherRecord[]>([]);

  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState(defaultClass);
  const [visitType, setVisitType] = useState<HumasVisitRow['visit_type']>('Penjengukan Siswa Sakit');
  const [visitDate, setVisitDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [visitTime, setVisitTime] = useState('');
  const [locationAddress, setLocationAddress] = useState('');
  const [reasonNotes, setReasonNotes] = useState('');

  const [companionDrafts, setCompanionDrafts] = useState<Record<string, string>>({});
  const [responseDrafts, setResponseDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [migrationMissing, setMigrationMissing] = useState(false);
  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'warning' | 'info'; message: string } | null>(null);

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));
  const canHandle = Boolean(
    user && user.roles.some((r) => ['admin_sekolah', 'waka_humas', 'tata_usaha'].includes(r)),
  );

  const loadData = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoading(true);
    try {
      const [vsRes, tcRes] = await Promise.all([
        apiFetch<{ data: HumasVisitRow[] }>('/api/humas-visits'),
        apiFetch<{ data: TeacherRecord[] }>('/api/teachers').catch(() => ({ data: [] as TeacherRecord[] })),
      ]);
      setVisits(vsRes.data || []);
      setTeachers(tcRes.data || []);
      setMigrationMissing(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat laporan kunjungan.';
      if (msg.includes('007')) setMigrationMissing(true);
      else setNotice({ variant: 'error', message: msg });
    } finally {
      setLoading(false);
    }
  }, [dbConnected, isStaff]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/humas-visits', {
        method: 'POST',
        body: JSON.stringify({
          student_name: studentName.trim(),
          class_name: className,
          visit_type: visitType,
          visit_date: visitDate,
          visit_time: visitTime || null,
          location_address: locationAddress.trim(),
          reason_notes: reasonNotes.trim(),
        }),
      });
      setStudentName('');
      setLocationAddress('');
      setReasonNotes('');
      setNotice({ variant: 'success', message: res.message });
      await loadData();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal mengirim laporan kunjungan.';
      if (msg.includes('007')) setMigrationMissing(true);
      setNotice({ variant: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  }

  async function handleAssign(id: string, status: HumasVisitRow['status']) {
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>(`/api/humas-visits/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          status,
          assigned_companion_name:
            status === 'Didampingi Waka'
              ? companionDrafts[id] || user?.fullName || 'Waka Humas'
              : companionDrafts[id] || undefined,
          humas_response: responseDrafts[id] || undefined,
        }),
      });
      setNotice({ variant: 'success', message: res.message });
      await loadData();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memperbarui pendamping.' });
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await apiFetch<{ message: string }>(`/api/humas-visits/${id}`, { method: 'DELETE' });
      setNotice({ variant: 'info', message: res.message });
      await loadData();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus laporan.' });
    }
  }

  if (!isStaff) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 text-center space-y-3">
        <HeartHandshake className="mx-auto h-8 w-8 text-navy-900" />
        <p className="text-sm font-bold text-navy-900">Laporan Kunjungan &amp; Penjengukan Siswa</p>
        <button type="button" onClick={onOpenLogin} className="rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white cursor-pointer">
          Masuk Akun Guru
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {migrationMissing && (
        <NoticeBanner
          variant="warning"
          title="Perlu Menjalankan Migrasi SQL 007"
          message="Jalankan file 007_koordinasi_waka_dan_poin.sql di Supabase SQL Editor untuk mengaktifkan koordinasi kunjungan siswa Waka Humas."
          action={
            onOpenSetup ? (
              <button type="button" onClick={onOpenSetup} className="rounded-md border border-current/30 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 cursor-pointer">
                Buka Menu Database
              </button>
            ) : undefined
          }
        />
      )}

      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              {mode === 'waka'
                ? 'Laporan Penjengukan Siswa & Penugasan Pendamping — Waka Humas'
                : 'Laporan Penjengukan Siswa Sakit / Kunjungan Sosial (Terhubung ke Waka Humas)'}
            </h3>
            <p className="text-xs text-slate-500">
              Wali Kelas melaporkan jadwal penjengukan siswa sakit atau kegiatan sosial agar Waka Humas dapat ikut mendampingi atau mengutus guru pendamping.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={visits.length === 0}
              onClick={() =>
                exportTableToPdf({
                  filename: 'Laporan_Kunjungan_Humas_SMAN2BB.pdf',
                  title: 'Rekap Penjengukan & Kunjungan Siswa (Waka Humas)',
                  subtitle: 'Koordinasi Wali Kelas & Waka Humas',
                  head: ['No', 'Tanggal', 'Siswa', 'Kelas', 'Jenis', 'Status', 'Pendamping', 'Pelapor'],
                  body: visits.map((v, i) => [
                    i + 1,
                    v.visit_date,
                    v.student_name,
                    v.class_name,
                    v.visit_type,
                    v.status,
                    v.assigned_companion_name || '-',
                    v.reported_by_name,
                  ]),
                })
              }
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 disabled:opacity-40 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> PDF
            </button>
            <button type="button" onClick={() => void loadData()} className="rounded border border-slate-300 bg-white p-1.5 text-slate-600 cursor-pointer">
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

        <form onSubmit={handleSubmit} className="grid gap-3 rounded-md border border-slate-200 bg-slate-50 p-4 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Nama Siswa *</label>
            <input required value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Nama lengkap siswa..." className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs" />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Kelas *</label>
            <select value={className} onChange={(e) => setClassName(e.target.value)} className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
              {CLASSROOM_NAMES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Jenis Kunjungan</label>
            <select value={visitType} onChange={(e) => setVisitType(e.target.value as HumasVisitRow['visit_type'])} className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold">
              <option value="Penjengukan Siswa Sakit">Penjengukan Siswa Sakit</option>
              <option value="Takziah / Duka">Takziah / Duka</option>
              <option value="Kunjungan Rumah">Kunjungan Rumah</option>
              <option value="Kegiatan Sosial Lainnya">Kegiatan Sosial Lainnya</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Tanggal *</label>
            <input type="date" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} className="w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs" />
          </div>
          <div className="sm:col-span-1">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Jam</label>
            <input type="time" value={visitTime} onChange={(e) => setVisitTime(e.target.value)} className="w-full rounded-md border border-slate-300 bg-white px-1.5 py-1.5 text-xs font-mono" />
          </div>
          <div className="sm:col-span-4">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Alamat / Rumah Sakit / Lokasi *</label>
            <input required value={locationAddress} onChange={(e) => setLocationAddress(e.target.value)} placeholder="Contoh: RS / Rumah siswa di Kampung..." className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs" />
          </div>
          <div className="sm:col-span-5">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Keterangan Kondisi / Keperluan *</label>
            <input required value={reasonNotes} onChange={(e) => setReasonNotes(e.target.value)} placeholder="Contoh: Rawat inap 3 hari, kelas rencana menjenguk bersama..." className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs" />
          </div>
          <div className="flex items-end sm:col-span-3">
            <button type="submit" disabled={saving || !dbConnected || migrationMissing} className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-navy-900 px-3 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer">
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Laporkan ke Waka Humas</span>
            </button>
          </div>
        </form>

        <div className="divide-y divide-slate-100 rounded-md border border-slate-200">
          {visits.length === 0 ? (
            <p className="p-6 text-center text-xs text-slate-500">Belum ada laporan penjengukan / kunjungan siswa.</p>
          ) : (
            visits.map((v) => (
              <div key={v.id} className="p-4 space-y-2 text-xs">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-navy-900">
                      {v.visit_type}: {v.student_name} (Kelas {v.class_name})
                    </p>
                    <p className="text-slate-700">{v.reason_notes}</p>
                    <p className="text-[11px] text-slate-500">
                      {v.visit_date}{v.visit_time ? ` · ${v.visit_time} WIB` : ''} · Lokasi: {v.location_address} · Pelapor: {v.reported_by_name}
                    </p>
                    {(v.assigned_companion_name || v.humas_response) && (
                      <p className="mt-1 text-[11px] text-sky-900">
                        Pendamping: <strong>{v.assigned_companion_name || '-'}</strong>
                        {v.humas_response ? ` · Catatan Humas: ${v.humas_response}` : ''}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${badgeClass(v.status)}`}>
                      {v.status}
                    </span>
                    {(canHandle || (user && v.reported_by === user.id)) && (
                      <button type="button" onClick={() => void handleDelete(v.id)} className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-700 cursor-pointer">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {canHandle && mode === 'waka' && (
                  <div className="grid gap-2 pt-1 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <input
                        list={`guru-list-${v.id}`}
                        value={companionDrafts[v.id] ?? v.assigned_companion_name ?? ''}
                        onChange={(e) => setCompanionDrafts((prev) => ({ ...prev, [v.id]: e.target.value }))}
                        placeholder="Nama guru yang diutus mendampingi..."
                        className="w-full rounded border border-slate-300 bg-white px-2.5 py-1 text-xs"
                      />
                      <datalist id={`guru-list-${v.id}`}>
                        {teachers.map((t) => <option key={t.id} value={t.full_name} />)}
                      </datalist>
                    </div>
                    <div className="sm:col-span-4">
                      <input
                        value={responseDrafts[v.id] ?? v.humas_response ?? ''}
                        onChange={(e) => setResponseDrafts((prev) => ({ ...prev, [v.id]: e.target.value }))}
                        placeholder="Catatan Waka Humas..."
                        className="w-full rounded border border-slate-300 bg-white px-2.5 py-1 text-xs"
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:col-span-4">
                      <button type="button" onClick={() => void handleAssign(v.id, 'Didampingi Waka')} className="rounded border border-sky-300 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-900 cursor-pointer">
                        Ikut Mendampingi
                      </button>
                      <button type="button" onClick={() => void handleAssign(v.id, 'Diutus Guru')} className="rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900 cursor-pointer">
                        Utus Guru
                      </button>
                      <button type="button" onClick={() => void handleAssign(v.id, 'Selesai')} className="rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 cursor-pointer">
                        Selesai
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
