import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Loader2,
  Printer,
  RefreshCw,
  Save,
  Search,
  Trash2,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { type EscalationHandlerRole, ROLE_LABEL_MAP, getEscalationStatus } from '../../lib/tatib2026';
import { getMenuTheme } from '../../lib/menuColors';
import { exportKartuKendaliPdf } from '../../lib/tatibExports';
import { exportRowsToExcel, exportTableToPdf } from '../../lib/tableExports';
import type { AuthUser, StudentRecord } from '../../types/app';
import type { DisciplineRuleRow } from './TataTertibPanel';
import { PembinaanBerjenjangPanel } from './PembinaanBerjenjangPanel';
import { NoticeBanner } from '../ui/NoticeBanner';

interface StudentPointRow {
  id: string;
  student_id: string;
  rule_id?: string | null;
  category: 'Pelanggaran' | 'Prestasi';
  title: string;
  points: number;
  record_date: string;
  description?: string | null;
  follow_up?: string | null;
  student_acknowledged_at?: string | null;
  recorded_by?: string | null;
  recorded_by_name: string;
  students?: { full_name: string; nisn?: string | null; class_name: string } | null;
}

interface IncidentSummaryRow {
  id: string;
  incident_date: string;
  incident_type: string;
  chronology: string;
  recorded_by_name?: string | null;
  students?: { full_name: string; class_name: string } | null;
}

interface KesiswaanMonitoringPanelProps {
  title: string;
  focusRole?: 'all' | EscalationHandlerRole;
  user: AuthUser | null;
  dbConnected: boolean;
  onOpenLogin: () => void;
  onOpenSetup?: () => void;
}

function canonicalClassKey(value: string): string {
  return String(value || '')
    .trim()
    .toUpperCase()
    .replace(/[\s._-]+/g, '');
}

export function KesiswaanMonitoringPanel({
  title,
  focusRole = 'all',
  user,
  dbConnected,
  onOpenLogin,
  onOpenSetup,
}: KesiswaanMonitoringPanelProps) {
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [availableClasses, setAvailableClasses] = useState<Array<{ name: string; count: number }>>([]);
  const [rules, setRules] = useState<DisciplineRuleRow[]>([]);
  const [pointsList, setPointsList] = useState<StudentPointRow[]>([]);
  const [incidents, setIncidents] = useState<IncidentSummaryRow[]>([]);

  const [classFilter, setClassFilter] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [category, setCategory] = useState<'Pelanggaran' | 'Prestasi'>('Pelanggaran');
  const [selectedRuleId, setSelectedRuleId] = useState('');
  const [recordTitle, setRecordTitle] = useState('');
  const [points, setPoints] = useState(10);
  const [recordDate, setRecordDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState('');
  const [followUp, setFollowUp] = useState('');

  const [viewTab, setViewTab] = useState<'riwayat' | 'rekap' | 'tahap' | 'piket'>('riwayat');
  const [filterListCat, setFilterListCat] = useState<'' | 'Pelanggaran' | 'Prestasi'>('');
  const [searchQuery, setSearchQuery] = useState('');

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [migrationMissing, setMigrationMissing] = useState(false);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));
  const isPrivileged = Boolean(
    user && user.roles.some((r) => ['admin_sekolah', 'kepala_sekolah', 'waka_kesiswaan', 'tata_usaha'].includes(r)),
  );

  const loadAll = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoading(true);
    try {
      const [stRes, rlRes, ptRes, incRes] = await Promise.all([
        apiFetch<{ data: StudentRecord[]; availableClasses?: Array<{ name: string; count: number }> }>('/api/students'),
        apiFetch<{ data: DisciplineRuleRow[] }>('/api/discipline-rules').catch((err) => {
          if (err instanceof Error && err.message.includes('007')) setMigrationMissing(true);
          return { data: [] as DisciplineRuleRow[] };
        }),
        apiFetch<{ data: StudentPointRow[] }>('/api/student-points').catch((err) => {
          if (err instanceof Error && err.message.includes('007')) setMigrationMissing(true);
          return { data: [] as StudentPointRow[] };
        }),
        apiFetch<{ data: IncidentSummaryRow[] }>('/api/discipline-incidents').catch(() => ({ data: [] as IncidentSummaryRow[] })),
      ]);
      setStudents(stRes.data || []);
      setAvailableClasses(stRes.availableClasses || []);
      setRules(rlRes.data || []);
      setPointsList(ptRes.data || []);
      setIncidents(incRes.data || []);
    } finally {
      setLoading(false);
    }
  }, [dbConnected, isStaff]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const classStudents = useMemo(() => {
    if (!classFilter) return students;
    const key = canonicalClassKey(classFilter);
    return students.filter((s) => canonicalClassKey(s.class_name || '') === key);
  }, [students, classFilter]);

  const matchingRules = useMemo(
    () => rules.filter((r) => r.category === category),
    [rules, category],
  );

  const filteredPoints = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pointsList.filter((p) => {
      if (filterListCat && p.category !== filterListCat) return false;
      if (classFilter && canonicalClassKey(p.students?.class_name || '') !== canonicalClassKey(classFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        (p.students?.full_name || '').toLowerCase().includes(q) ||
        (p.students?.class_name || '').toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q)
      );
    });
  }, [pointsList, filterListCat, classFilter, searchQuery]);

  // Rekap total poin per siswa
  const studentSummary = useMemo(() => {
    const map = new Map<
      string,
      {
        studentId: string;
        name: string;
        className: string;
        violationPoints: number;
        achievementPoints: number;
        violationCount: number;
        achievementCount: number;
      }
    >();
    for (const p of filteredPoints) {
      const existing = map.get(p.student_id) || {
        studentId: p.student_id,
        name: p.students?.full_name || 'Siswa',
        className: p.students?.class_name || '-',
        violationPoints: 0,
        achievementPoints: 0,
        violationCount: 0,
        achievementCount: 0,
      };
      if (p.category === 'Pelanggaran') {
        existing.violationPoints += Number(p.points || 0);
        existing.violationCount += 1;
      } else {
        existing.achievementPoints += Number(p.points || 0);
        existing.achievementCount += 1;
      }
      map.set(p.student_id, existing);
    }
    return Array.from(map.values()).sort(
      (a, b) => b.violationPoints - a.violationPoints || b.achievementPoints - a.achievementPoints,
    );
  }, [filteredPoints]);

  function handleRulePick(ruleId: string) {
    setSelectedRuleId(ruleId);
    const found = rules.find((r) => r.id === ruleId);
    if (found) {
      setRecordTitle(found.title);
      setPoints(found.points);
      setFollowUp(found.handling_note || '');
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedStudentId) {
      setNotice({ variant: 'warning', message: 'Pilih siswa terlebih dahulu.' });
      return;
    }
    if (!recordTitle.trim()) {
      setNotice({ variant: 'warning', message: 'Pilih dari daftar tata tertib atau ketik uraian poin.' });
      return;
    }
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/student-points', {
        method: 'POST',
        body: JSON.stringify({
          student_id: selectedStudentId,
          rule_id: selectedRuleId || null,
          category,
          title: recordTitle.trim(),
          points: Number(points) || 0,
          record_date: recordDate,
          description: description.trim() || null,
          follow_up: followUp.trim() || null,
        }),
      });
      setSelectedRuleId('');
      setRecordTitle('');
      setDescription('');
      setFollowUp('');
      setNotice({ variant: 'success', message: res.message });
      await loadAll();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan catatan poin.';
      if (msg.includes('007')) setMigrationMissing(true);
      setNotice({ variant: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await apiFetch<{ message: string }>(`/api/student-points/${id}`, {
        method: 'DELETE',
      });
      setNotice({ variant: 'info', message: res.message });
      await loadAll();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus catatan.' });
    }
  }

  if (!isStaff) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 text-center space-y-3">
        <Award className="mx-auto h-8 w-8 text-navy-900" />
        <p className="text-sm font-bold text-navy-900">{title}</p>
        <p className="text-xs text-slate-600">Masuk sebagai akun guru/staf untuk memonitor poin siswa.</p>
        <button type="button" onClick={onOpenLogin} className="rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white cursor-pointer">
          Masuk Akun Guru
        </button>
      </div>
    );
  }

  const totalViolations = pointsList.filter((p) => p.category === 'Pelanggaran').length;
  const totalAchievements = pointsList.filter((p) => p.category === 'Prestasi').length;

  return (
    <div className="space-y-4">
      {migrationMissing && (
        <NoticeBanner
          variant="warning"
          title="Perlu Menjalankan Migrasi SQL 007"
          message="Jalankan file 007_koordinasi_waka_dan_poin.sql di Supabase SQL Editor untuk mengaktifkan monitoring poin pelanggaran & prestasi siswa."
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
              Terhubung otomatis antara <strong>Waka Kesiswaan</strong>, <strong>Wali Kelas</strong>, <strong>Guru BK</strong>, dan muncul sebagai <strong>pemberitahuan otomatis saat siswa membuka aplikasi</strong>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded border border-rose-200 bg-rose-50 px-2.5 py-1 font-semibold text-rose-800">
              Pelanggaran: {totalViolations}
            </span>
            <span className="rounded border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800">
              Prestasi: {totalAchievements}
            </span>
          </div>
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

        {/* Form Input Poin Pelanggaran / Prestasi */}
        <form onSubmit={handleSubmit} className="grid gap-3 rounded-md border border-slate-200 bg-slate-50 p-4 sm:grid-cols-12">
          <div className="sm:col-span-3">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Filter Kelas</label>
            <select
              value={classFilter}
              onChange={(e) => {
                setClassFilter(e.target.value);
                setSelectedStudentId('');
              }}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="">Semua Kelas ({students.length} siswa)</option>
              {availableClasses.map((c) => (
                <option key={c.name} value={c.name}>
                  Kelas {c.name} — {c.count} siswa
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-5">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Pilih Siswa *</label>
            <select
              required
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
            >
              <option value="">-- Pilih siswa ({classStudents.length} tersedia) --</option>
              {classStudents.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.full_name} — {s.class_name} ({s.nisn})
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Kategori</label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as 'Pelanggaran' | 'Prestasi');
                setSelectedRuleId('');
              }}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900"
            >
              <option value="Pelanggaran">Pelanggaran (-)</option>
              <option value="Prestasi">Prestasi (+)</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Tanggal</label>
            <input
              type="date"
              value={recordDate}
              onChange={(e) => setRecordDate(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs"
            />
          </div>

          <div className="sm:col-span-5">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              Pilih dari Tata Tertib TU ({matchingRules.length} aturan)
            </label>
            <select
              value={selectedRuleId}
              onChange={(e) => handleRulePick(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="">-- Pilih aturan otomatis atau ketik manual --</option>
              {matchingRules.map((r) => (
                <option key={r.id} value={r.id}>
                  [{r.points} poin] {r.title}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-5">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Uraian Pelanggaran / Prestasi *</label>
            <input
              required
              value={recordTitle}
              onChange={(e) => setRecordTitle(e.target.value)}
              placeholder="Contoh: Juara 1 OSN Matematika / Terlambat 20 menit"
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Poin *</label>
            <input
              type="number"
              min={0}
              max={1000}
              value={points}
              onChange={(e) => setPoints(Number(e.target.value) || 0)}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono font-bold"
            />
          </div>
          <div className="sm:col-span-5">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Keterangan / Kronologi Singkat</label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail kejadian atau keterangan prestasi..."
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="sm:col-span-4">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Tindak Lanjut / Pembinaan</label>
            <input
              value={followUp}
              onChange={(e) => setFollowUp(e.target.value)}
              placeholder="Arahan Wali Kelas / BK / Apresiasi..."
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="flex items-end sm:col-span-3">
            <button
              type="submit"
              disabled={saving || !dbConnected || migrationMissing}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-navy-900 px-3 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Simpan &amp; Kirim Notif</span>
            </button>
          </div>
        </form>
      </div>

      {/* Tabs Riwayat, Rekap Siswa & Kejadian Guru Piket */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200 bg-slate-50 px-5 py-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'riwayat' as const, label: `Riwayat Poin (${filteredPoints.length})` },
              { id: 'rekap' as const, label: `Rekap per Siswa (${studentSummary.length})` },
              { id: 'tahap' as const, label: 'Tahap Pembinaan (Proses 1–5)' },
              { id: 'piket' as const, label: `Laporan Guru Piket (${incidents.length})` },
            ].map((t, idx) => {
              const theme = getMenuTheme(idx + 4);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setViewTab(t.id)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    viewTab === t.id ? theme.active : theme.inactive
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {viewTab !== 'piket' && (
              <>
                <select
                  value={filterListCat}
                  onChange={(e) => setFilterListCat(e.target.value as '' | 'Pelanggaran' | 'Prestasi')}
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                >
                  <option value="">Semua Kategori</option>
                  <option value="Pelanggaran">Pelanggaran</option>
                  <option value="Prestasi">Prestasi</option>
                </select>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari siswa..."
                    className="rounded border border-slate-300 bg-white py-1 pl-7 pr-2.5 text-xs"
                  />
                </div>
                <button
                  type="button"
                  disabled={filteredPoints.length === 0}
                  onClick={() =>
                    exportRowsToExcel(
                      'Monitoring_Poin_Siswa_SMAN2BB.xlsx',
                      'Poin Siswa',
                      filteredPoints.map((p, i) => ({
                        No: i + 1,
                        Tanggal: p.record_date,
                        Nama: p.students?.full_name || 'Siswa',
                        Kelas: p.students?.class_name || '-',
                        Kategori: p.category,
                        Uraian: p.title,
                        Poin: p.points,
                        'Tindak Lanjut': p.follow_up || '-',
                        Pencatat: p.recorded_by_name,
                        'Status Baca Siswa': p.student_acknowledged_at ? 'Sudah Dibaca' : 'Belum Dibaca',
                      })),
                    )
                  }
                  className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 disabled:opacity-40 cursor-pointer"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-700" />
                  <span>Excel</span>
                </button>
                <button
                  type="button"
                  disabled={filteredPoints.length === 0}
                  onClick={() =>
                    exportTableToPdf({
                      filename: 'Monitoring_Poin_Siswa_SMAN2BB.pdf',
                      title: 'Laporan Monitoring Poin Pelanggaran & Prestasi Siswa',
                      subtitle: classFilter ? `Kelas ${classFilter}` : 'Seluruh Kelas',
                      head: ['No', 'Tanggal', 'Siswa', 'Kelas', 'Kategori', 'Uraian', 'Poin', 'Pencatat'],
                      body: filteredPoints.map((p, i) => [
                        i + 1,
                        p.record_date,
                        p.students?.full_name || 'Siswa',
                        p.students?.class_name || '-',
                        p.category,
                        p.title,
                        p.category === 'Prestasi' ? `+${p.points}` : `-${p.points}`,
                        p.recorded_by_name,
                      ]),
                    })
                  }
                  className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 disabled:opacity-40 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>PDF</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => void loadAll()}
              className="rounded border border-slate-300 bg-white p-1.5 text-slate-600 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {viewTab === 'riwayat' &&
          (filteredPoints.length === 0 ? (
            <p className="p-8 text-center text-xs text-slate-500">Belum ada catatan poin pelanggaran atau prestasi siswa.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600">
                  <tr>
                    <th className="px-4 py-2.5">Tanggal</th>
                    <th className="px-4 py-2.5">Siswa</th>
                    <th className="px-4 py-2.5">Kategori</th>
                    <th className="px-4 py-2.5">Uraian &amp; Tindak Lanjut</th>
                    <th className="px-4 py-2.5">Poin</th>
                    <th className="px-4 py-2.5">Notif Siswa</th>
                    <th className="px-4 py-2.5">Pencatat</th>
                    <th className="px-4 py-2.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPoints.map((p) => {
                    const canDelete = isPrivileged || (user && p.recorded_by === user.id);
                    return (
                      <tr key={p.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-2.5 font-mono text-[11px] whitespace-nowrap">{p.record_date}</td>
                        <td className="px-4 py-2.5">
                          <p className="font-semibold text-navy-900">{p.students?.full_name || 'Siswa'}</p>
                          <p className="text-[11px] text-slate-500">Kelas {p.students?.class_name || '-'}</p>
                        </td>
                        <td className="px-4 py-2.5 whitespace-nowrap">
                          <span
                            className={`inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${
                              p.category === 'Prestasi'
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                : 'border-rose-200 bg-rose-50 text-rose-800'
                            }`}
                          >
                            {p.category}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 max-w-xs">
                          <p className="font-medium text-navy-900">{p.title}</p>
                          {p.follow_up && <p className="text-[11px] text-slate-500">Tindak lanjut: {p.follow_up}</p>}
                        </td>
                        <td className="px-4 py-2.5 font-mono font-bold text-navy-900">
                          {p.category === 'Prestasi' ? `+${p.points}` : `-${p.points}`}
                        </td>
                        <td className="px-4 py-2.5 whitespace-nowrap">
                          {p.student_acknowledged_at ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                              <CheckCircle2 className="h-3.5 w-3.5" /> Dibaca
                            </span>
                          ) : (
                            <span className="text-[11px] text-amber-700 font-medium">Menunggu dibaca</span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600 whitespace-nowrap">{p.recorded_by_name}</td>
                        <td className="px-4 py-2.5 text-right">
                          {canDelete && (
                            <button
                              type="button"
                              onClick={() => void handleDelete(p.id)}
                              className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ))}

        {viewTab === 'rekap' &&
          (studentSummary.length === 0 ? (
            <p className="p-8 text-center text-xs text-slate-500">Belum ada rekap poin siswa.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600">
                  <tr>
                    <th className="px-4 py-2.5">Siswa</th>
                    <th className="px-4 py-2.5">Kelas</th>
                    <th className="px-4 py-2.5">Poin Pelanggaran</th>
                    <th className="px-4 py-2.5">Poin Prestasi</th>
                    <th className="px-4 py-2.5">Status Pembinaan Resmi (Proses 1–5)</th>
                    <th className="px-4 py-2.5 text-right">Kartu Kendali</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {studentSummary.map((st) => {
                    const esc = getEscalationStatus(st.violationPoints);
                    const stRecords = pointsList.filter((p) => p.student_id === st.studentId);
                    const nisn = stRecords[0]?.students?.nisn || null;
                    return (
                      <tr key={st.studentId}>
                        <td className="px-4 py-2.5 font-semibold text-navy-900">{st.name}</td>
                        <td className="px-4 py-2.5">Kelas {st.className}</td>
                        <td className="px-4 py-2.5 font-mono font-bold text-rose-700">
                          {st.violationPoints} ({st.violationCount}x)
                        </td>
                        <td className="px-4 py-2.5 font-mono font-bold text-emerald-700">
                          +{st.achievementPoints} ({st.achievementCount}x)
                        </td>
                        <td className="px-4 py-2.5">
                          {esc.step ? (
                            <div className="space-y-0.5">
                              <span
                                className={`inline-block rounded border px-2 py-0.5 text-[11px] font-bold ${
                                  esc.prosesNumber >= 5
                                    ? 'border-red-300 bg-red-100 text-red-900'
                                    : esc.prosesNumber >= 3
                                      ? 'border-rose-200 bg-rose-50 text-rose-800'
                                      : 'border-amber-200 bg-amber-50 text-amber-800'
                                }`}
                              >
                                {esc.statusLabel}
                              </span>
                              <p className="text-[10px] text-slate-500">
                                Terhubung: {esc.notifyRoles.map((r) => ROLE_LABEL_MAP[r]).join(' → ')}
                              </p>
                            </div>
                          ) : st.achievementPoints > st.violationPoints ? (
                            <span className="font-semibold text-emerald-700">Siswa Berprestasi</span>
                          ) : (
                            <span className="text-slate-600">{esc.statusLabel}</span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              exportKartuKendaliPdf({
                                studentName: st.name,
                                className: st.className,
                                nisn,
                                records: stRecords,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                          >
                            <Printer className="h-3 w-3" />
                            <span>PDF</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ))}

        {viewTab === 'tahap' && (
          <div className="p-4">
            <PembinaanBerjenjangPanel
              focusRole={focusRole}
              title="Alur Pembinaan Otomatis — Proses 1 s/d 5"
              user={user}
              dbConnected={dbConnected}
              onOpenLogin={onOpenLogin}
              onOpenSetup={onOpenSetup}
            />
          </div>
        )}

        {viewTab === 'piket' &&
          (incidents.length === 0 ? (
            <p className="p-8 text-center text-xs text-slate-500">Belum ada laporan kejadian dari Guru Piket.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {incidents.slice(0, 30).map((inc) => (
                <div key={inc.id} className="px-5 py-3 text-xs space-y-0.5">
                  <p className="font-bold text-navy-900">
                    {inc.students?.full_name || 'Siswa'} ({inc.students?.class_name || '-'}) · {inc.incident_type}
                  </p>
                  <p className="text-slate-700">{inc.chronology}</p>
                  <p className="text-[11px] text-slate-500">
                    {inc.incident_date} · Dicatat oleh {inc.recorded_by_name || 'Guru Piket'}
                  </p>
                </div>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
}
