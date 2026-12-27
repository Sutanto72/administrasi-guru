import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Download,
  FileSpreadsheet,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Search,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { exportRowsToExcel, exportTableToPdf } from '../../lib/tableExports';
import type { AuthUser, TeacherRecord } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

export type TeacherAttendanceStatus = 'Hadir' | 'Sakit' | 'Izin' | 'Alpha' | 'Dinas Keluar';

interface TeacherAttendanceRow {
  id: string;
  teacher_id?: string | null;
  teacher_name: string;
  teacher_nip?: string | null;
  attendance_date: string;
  period_info?: string | null;
  status: TeacherAttendanceStatus;
  notes?: string | null;
  substitute_info?: string | null;
  recorded_by?: string | null;
  recorded_by_name: string;
  created_at?: string;
}

interface AttendanceSummary {
  total: number;
  hadir: number;
  sakit: number;
  izin: number;
  alpha: number;
  dinasKeluar: number;
}

interface AbsensiGuruPanelProps {
  mode: 'piket' | 'waka';
  user: AuthUser | null;
  dbConnected: boolean;
  onOpenLogin: () => void;
  onOpenSetup?: () => void;
}

const STATUS_OPTIONS: TeacherAttendanceStatus[] = [
  'Sakit',
  'Izin',
  'Alpha',
  'Dinas Keluar',
  'Hadir',
];

function statusBadgeClass(status: TeacherAttendanceStatus): string {
  switch (status) {
    case 'Hadir':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'Sakit':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'Izin':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'Alpha':
      return 'bg-rose-50 text-rose-800 border-rose-200';
    case 'Dinas Keluar':
      return 'bg-indigo-50 text-indigo-800 border-indigo-200';
  }
}

export function AbsensiGuruPanel({
  mode,
  user,
  dbConnected,
  onOpenLogin,
  onOpenSetup,
}: AbsensiGuruPanelProps) {
  const [teachers, setTeachers] = useState<TeacherRecord[]>([]);
  const [rows, setRows] = useState<TeacherAttendanceRow[]>([]);
  const [summary, setSummary] = useState<AttendanceSummary>({
    total: 0,
    hadir: 0,
    sakit: 0,
    izin: 0,
    alpha: 0,
    dinasKeluar: 0,
  });

  // Form pencatatan
  const [showForm, setShowForm] = useState(mode === 'piket');
  const [selectedTeacherId, setSelectedTeacherId] = useState('');
  const [manualTeacherName, setManualTeacherName] = useState('');
  const [attendanceDate, setAttendanceDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [periodInfo, setPeriodInfo] = useState('Seharian');
  const [status, setStatus] = useState<TeacherAttendanceStatus>('Sakit');
  const [notes, setNotes] = useState('');
  const [substituteInfo, setSubstituteInfo] = useState('');
  const [saving, setSaving] = useState(false);

  // Filter daftar & rekap
  const [filterMode, setFilterMode] = useState<'month' | 'date'>('month');
  const [filterMonth, setFilterMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const [filterDate, setFilterDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [filterStatus, setFilterStatus] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [loading, setLoading] = useState(false);
  const [migrationMissing, setMigrationMissing] = useState(false);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));
  const isPrivileged = Boolean(
    user && user.roles.some((r) => ['admin_sekolah', 'waka_kurikulum', 'tata_usaha'].includes(r)),
  );

  const loadTeachers = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    try {
      const res = await apiFetch<{ data: TeacherRecord[] }>('/api/teachers');
      setTeachers(res.data || []);
    } catch {
      // Tetap bisa input nama guru secara manual jika daftar guru kosong
    }
  }, [dbConnected, isStaff]);

  const loadAttendance = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (filterMode === 'date' && filterDate) qs.set('date', filterDate);
      else if (filterMonth) qs.set('month', filterMonth);
      if (filterStatus) qs.set('status', filterStatus);
      if (searchQuery.trim()) qs.set('search', searchQuery.trim());

      const res = await apiFetch<{ data: TeacherAttendanceRow[]; summary: AttendanceSummary }>(
        `/api/teacher-attendance?${qs.toString()}`,
      );
      setRows(res.data || []);
      setSummary(
        res.summary || { total: 0, hadir: 0, sakit: 0, izin: 0, alpha: 0, dinasKeluar: 0 },
      );
      setMigrationMissing(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat kehadiran guru.';
      if (msg.includes('006')) {
        setMigrationMissing(true);
      } else {
        setNotice({ variant: 'error', message: msg });
      }
    } finally {
      setLoading(false);
    }
  }, [dbConnected, isStaff, filterMode, filterDate, filterMonth, filterStatus, searchQuery]);

  useEffect(() => {
    void loadTeachers();
  }, [loadTeachers]);

  useEffect(() => {
    void loadAttendance();
  }, [loadAttendance]);

  const selectedTeacher = useMemo(
    () => teachers.find((t) => t.id === selectedTeacherId) || null,
    [teachers, selectedTeacherId],
  );

  const activePeriodLabel = filterMode === 'date' ? `Tanggal ${filterDate}` : `Bulan ${filterMonth}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const resolvedName = selectedTeacher?.full_name || manualTeacherName.trim();
    if (!resolvedName) {
      setNotice({ variant: 'warning', message: 'Pilih nama guru atau ketik nama guru secara manual.' });
      return;
    }
    if (status !== 'Hadir' && notes.trim().length < 3) {
      setNotice({
        variant: 'warning',
        message: `Keterangan wajib diisi untuk status ${status}.`,
      });
      return;
    }

    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/teacher-attendance', {
        method: 'POST',
        body: JSON.stringify({
          teacher_id: selectedTeacher?.id || null,
          teacher_name: resolvedName,
          teacher_nip: selectedTeacher?.nip || null,
          attendance_date: attendanceDate,
          period_info: periodInfo.trim() || 'Seharian',
          status,
          notes: notes.trim() || null,
          substitute_info: substituteInfo.trim() || null,
        }),
      });
      setNotes('');
      setSubstituteInfo('');
      setSelectedTeacherId('');
      setManualTeacherName('');
      setNotice({ variant: 'success', message: res.message });
      await loadAttendance();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan kehadiran guru.';
      if (msg.includes('006')) setMigrationMissing(true);
      setNotice({ variant: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>(`/api/teacher-attendance/${id}`, {
        method: 'DELETE',
      });
      setNotice({ variant: 'info', message: res.message });
      await loadAttendance();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus catatan.' });
    }
  }

  function handleExportExcel() {
    if (rows.length === 0) return;
    exportRowsToExcel(
      `Rekap_Kehadiran_Guru_${filterMode === 'date' ? filterDate : filterMonth}`,
      'Kehadiran Guru',
      rows.map((r, i) => ({
        No: i + 1,
        Tanggal: r.attendance_date,
        'Nama Guru': r.teacher_name,
        NIP: r.teacher_nip || '-',
        'Jam / JP': r.period_info || 'Seharian',
        Status: r.status,
        Keterangan: r.notes || '-',
        'Guru Pengganti / Tugas': r.substitute_info || '-',
        'Guru Piket Pencatat': r.recorded_by_name,
      })),
    );
  }

  function handleExportPdf() {
    if (rows.length === 0) return;
    exportTableToPdf({
      filename: `Rekap_Kehadiran_Guru_${filterMode === 'date' ? filterDate : filterMonth}`,
      title: 'Rekap Kehadiran Guru (Terhubung Guru Piket & Waka Kurikulum)',
      subtitle: `${activePeriodLabel}${filterStatus ? ` · Status: ${filterStatus}` : ''}`,
      head: ['No', 'Tanggal', 'Nama Guru', 'Jam/JP', 'Status', 'Keterangan', 'Pengganti/Tugas', 'Pencatat'],
      body: rows.map((r, i) => [
        i + 1,
        r.attendance_date,
        r.teacher_name,
        r.period_info || 'Seharian',
        r.status,
        r.notes || '-',
        r.substitute_info || '-',
        r.recorded_by_name,
      ]),
      footerNote: `Ringkasan: Hadir ${summary.hadir} · Sakit ${summary.sakit} · Izin ${summary.izin} · Alpha ${summary.alpha} · Dinas Keluar ${summary.dinasKeluar} (Total ${summary.total} catatan)`,
    });
  }

  if (!isStaff) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-3 text-center">
        <UserCheck className="mx-auto h-8 w-8 text-navy-900" />
        <h3 className="text-base font-bold text-navy-900">Kehadiran Guru Khusus Guru &amp; Staf</h3>
        <p className="text-xs text-slate-600 max-w-md mx-auto">
          Masuk dengan akun Guru Piket, Waka Kurikulum, atau Tata Usaha untuk mencatat dan memantau kehadiran guru.
        </p>
        <button
          type="button"
          onClick={onOpenLogin}
          className="rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
        >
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
          title="Perlu Menjalankan Migrasi SQL 006"
          message="Jalankan file 006_absensi_guru.sql di Supabase SQL Editor untuk mengaktifkan penyimpanan kehadiran guru yang terhubung ke Waka Kurikulum."
          action={
            onOpenSetup ? (
              <button
                type="button"
                onClick={onOpenSetup}
                className="rounded-md border border-current/30 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                Buka Menu Database
              </button>
            ) : undefined
          }
        />
      )}

      {/* Header & Ringkasan */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              {mode === 'waka'
                ? 'Monitoring Kehadiran Guru — Terhubung dari Guru Piket'
                : 'Absensi Kehadiran Guru (Terhubung ke Waka Kurikulum)'}
            </h3>
            <p className="text-xs text-slate-500">
              {mode === 'waka'
                ? 'Seluruh catatan Sakit, Izin, Alpha, dan Dinas Keluar yang dicatat Guru Piket tampil otomatis di sini untuk koordinasi pembelajaran.'
                : 'Catat guru yang Sakit, Izin, Alpha, Dinas Keluar, atau Hadir beserta keterangan dan guru pengganti. Data langsung masuk ke halaman Waka Kurikulum.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {mode === 'waka' && (
              <button
                type="button"
                onClick={() => setShowForm((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{showForm ? 'Tutup Form' : 'Catat Kehadiran'}</span>
              </button>
            )}
            <button
              type="button"
              disabled={rows.length === 0}
              onClick={handleExportExcel}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-700" />
              <span>Excel</span>
            </button>
            <button
              type="button"
              disabled={rows.length === 0}
              onClick={handleExportPdf}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>PDF</span>
            </button>
          </div>
        </div>

        {/* Ringkasan Angka */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">Total Catatan</p>
            <p className="mt-0.5 text-lg font-bold text-navy-900">{summary.total}</p>
          </div>
          <div className="rounded-md border border-amber-200 bg-amber-50/70 px-3 py-2.5">
            <p className="text-[11px] font-medium text-amber-800">Sakit</p>
            <p className="mt-0.5 text-lg font-bold text-amber-900">{summary.sakit}</p>
          </div>
          <div className="rounded-md border border-sky-200 bg-sky-50/70 px-3 py-2.5">
            <p className="text-[11px] font-medium text-sky-800">Izin</p>
            <p className="mt-0.5 text-lg font-bold text-sky-900">{summary.izin}</p>
          </div>
          <div className="rounded-md border border-rose-200 bg-rose-50/70 px-3 py-2.5">
            <p className="text-[11px] font-medium text-rose-800">Alpha</p>
            <p className="mt-0.5 text-lg font-bold text-rose-900">{summary.alpha}</p>
          </div>
          <div className="rounded-md border border-indigo-200 bg-indigo-50/70 px-3 py-2.5">
            <p className="text-[11px] font-medium text-indigo-800">Dinas Keluar</p>
            <p className="mt-0.5 text-lg font-bold text-indigo-900">{summary.dinasKeluar}</p>
          </div>
          <div className="rounded-md border border-emerald-200 bg-emerald-50/70 px-3 py-2.5">
            <p className="text-[11px] font-medium text-emerald-800">Hadir</p>
            <p className="mt-0.5 text-lg font-bold text-emerald-900">{summary.hadir}</p>
          </div>
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

        {/* Form Pencatatan Kehadiran Guru */}
        {showForm && (
          <form onSubmit={handleSubmit} className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Pilih Guru dari Data Sekolah
              </label>
              <select
                value={selectedTeacherId}
                onChange={(e) => {
                  setSelectedTeacherId(e.target.value);
                  if (e.target.value) setManualTeacherName('');
                }}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="">
                  {teachers.length > 0
                    ? `-- Pilih guru (${teachers.length} terdaftar) atau ketik manual --`
                    : '-- Belum ada data guru (ketik nama manual di samping) --'}
                </option>
                {teachers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.full_name}{t.nip ? ` · NIP ${t.nip}` : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Atau Ketik Nama Guru Manual
              </label>
              <input
                value={selectedTeacher ? selectedTeacher.full_name : manualTeacherName}
                onChange={(e) => {
                  setSelectedTeacherId('');
                  setManualTeacherName(e.target.value);
                }}
                placeholder="Contoh: Budi Santoso, S.Pd."
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Tanggal</label>
              <input
                type="date"
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Status Kehadiran *</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TeacherAttendanceStatus)}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Jam / JP (Opsional)</label>
              <input
                value={periodInfo}
                onChange={(e) => setPeriodInfo(e.target.value)}
                placeholder="Contoh: Seharian / JP 1–4"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Guru Pengganti / Tugas Kelas
              </label>
              <input
                value={substituteInfo}
                onChange={(e) => setSubstituteInfo(e.target.value)}
                placeholder="Contoh: Tugas LKS hal. 24 / Bu Rina"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-4">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Keterangan {status !== 'Hadir' ? '*' : '(Opsional)'}
              </label>
              <textarea
                rows={2}
                required={status !== 'Hadir'}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  status === 'Sakit'
                    ? 'Contoh: Demam, ada surat izin sakit / pemberitahuan via WhatsApp'
                    : status === 'Izin'
                    ? 'Contoh: Urusan keluarga mendesak / keperluan pribadi'
                    : status === 'Alpha'
                    ? 'Contoh: Belum ada kabar hingga jam pelajaran berakhir'
                    : status === 'Dinas Keluar'
                    ? 'Contoh: Rapat MGMP / Undangan Dinas Pendidikan Way Kanan (No. Surat ...)'
                    : 'Catatan tambahan kehadiran (jika perlu)...'
                }
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-2 lg:col-span-4">
              <span className="text-[11px] text-slate-600">
                Dicatat otomatis oleh: <strong className="text-navy-900">{user?.fullName}</strong>
              </span>
              <button
                type="submit"
                disabled={saving || !dbConnected || migrationMissing}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                <span>Simpan Kehadiran Guru</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Filter & Tabel Rekap */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-end gap-2.5 border-b border-slate-200 bg-slate-50 px-5 py-3">
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Periode</label>
            <select
              value={filterMode}
              onChange={(e) => setFilterMode(e.target.value as 'month' | 'date')}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="month">Per Bulan</option>
              <option value="date">Per Tanggal</option>
            </select>
          </div>
          {filterMode === 'month' ? (
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">Bulan</label>
              <input
                type="month"
                value={filterMonth}
                onChange={(e) => setFilterMonth(e.target.value)}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
          ) : (
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">Tanggal</label>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
          )}
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="">Semua Status</option>
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-[180px]">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Cari Guru / Keterangan</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ketik nama guru atau keterangan..."
                className="w-full rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => void loadAttendance()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Segarkan</span>
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 p-8 text-xs text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Memuat rekap kehadiran guru...</span>
          </div>
        ) : rows.length === 0 ? (
          <p className="p-8 text-center text-xs text-slate-500">
            Belum ada catatan kehadiran guru untuk {activePeriodLabel.toLowerCase()}.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-2.5">Tanggal</th>
                  <th className="px-4 py-2.5">Nama Guru</th>
                  <th className="px-4 py-2.5">Jam / JP</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5">Keterangan</th>
                  <th className="px-4 py-2.5">Pengganti / Tugas</th>
                  <th className="px-4 py-2.5">Pencatat</th>
                  <th className="px-4 py-2.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => {
                  const canDelete = isPrivileged || (user && r.recorded_by === user.id);
                  return (
                    <tr key={r.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-2.5 font-mono text-[11px] whitespace-nowrap text-slate-700">
                        {r.attendance_date}
                      </td>
                      <td className="px-4 py-2.5">
                        <p className="font-semibold text-navy-900">{r.teacher_name}</p>
                        {r.teacher_nip && <p className="text-[11px] font-mono text-slate-500">{r.teacher_nip}</p>}
                      </td>
                      <td className="px-4 py-2.5 whitespace-nowrap text-slate-600">
                        {r.period_info || 'Seharian'}
                      </td>
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <span className={`inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${statusBadgeClass(r.status)}`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-slate-700 max-w-xs">{r.notes || '-'}</td>
                      <td className="px-4 py-2.5 text-slate-600 max-w-[200px]">{r.substitute_info || '-'}</td>
                      <td className="px-4 py-2.5 text-slate-600 whitespace-nowrap">{r.recorded_by_name}</td>
                      <td className="px-4 py-2.5 text-right whitespace-nowrap">
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => void handleDelete(r.id)}
                            title="Hapus catatan"
                            className="inline-flex items-center rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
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
        )}
      </div>
    </div>
  );
}
