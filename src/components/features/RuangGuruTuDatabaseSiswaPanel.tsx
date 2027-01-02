import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Database,
  Eye,
  FileSpreadsheet,
  FileText,
  Loader2,
  MessageCircle,
  RefreshCw,
  Search,
  Send,
  Users,
  X,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY } from '../../lib/constants';
import { buildWhatsAppShareUrl, formatWhatsAppNumber } from '../../lib/exportShareBridge';
import { exportRowsToExcel, exportTableToPdf } from '../../lib/tableExports';
import type { AuthUser, StudentRecord } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface AvailableClassOption {
  name: string;
  count: number;
}

interface RuangGuruTuDatabaseSiswaPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  onClose: () => void;
  onOpenLogin: () => void;
  onOpenSetup?: () => void;
}

type GradeFilter = 'ALL' | 'X' | 'XI' | 'XII';
type NisnStatusFilter = 'all' | 'filled' | 'empty';

const PAGE_SIZE = 100;
const MAX_WA_LIST_ITEMS = 50;

function normalizeClassToken(value: string): string {
  return String(value || '').toUpperCase().replace(/[\s._-]+/g, '');
}

function detectGrade(className: string): 'X' | 'XI' | 'XII' | '' {
  const norm = normalizeClassToken(className);
  if (norm.startsWith('XII')) return 'XII';
  if (norm.startsWith('XI')) return 'XI';
  if (norm.startsWith('X')) return 'X';
  return '';
}

function getGradeRank(className: string): number {
  const grade = detectGrade(className);
  if (grade === 'X') return 1;
  if (grade === 'XI') return 2;
  if (grade === 'XII') return 3;
  return 9;
}

function compareClassNames(a: string, b: string): number {
  const rankDiff = getGradeRank(a) - getGradeRank(b);
  if (rankDiff !== 0) return rankDiff;
  return a.localeCompare(b, 'id', { numeric: true });
}

function buildStudentNisnMessage(student: StudentRecord): string {
  const nisnText = student.nisn?.trim() || '(Belum tercatat di database Tata Usaha)';
  const nisText = student.nis?.trim() || '-';
  return [
    `Assalamu'alaikum / Halo ${student.full_name},`,
    '',
    `Berikut informasi data NISN Anda dari database ${SCHOOL_IDENTITY.schoolName}:`,
    `• Nama Lengkap: ${student.full_name}`,
    `• Kelas: ${student.class_name || '-'}`,
    `• NIS: ${nisText}`,
    `• NISN: ${nisnText}`,
    '',
    'Apabila terdapat ketidaksesuaian data, silakan hubungi bagian Tata Usaha sekolah.',
  ].join('\n');
}

function buildFilterScopeLabel(gradeFilter: GradeFilter, selectedClass: string): string {
  if (selectedClass) return `Kelas ${selectedClass}`;
  if (gradeFilter !== 'ALL') return `Semua Kelas ${gradeFilter}`;
  return 'Semua Kelas (X, XI, XII)';
}

function buildFilterFileSlug(gradeFilter: GradeFilter, selectedClass: string): string {
  if (selectedClass) return `Kelas_${selectedClass.replace(/[^A-Za-z0-9]+/g, '_')}`;
  if (gradeFilter !== 'ALL') return `Jenjang_Kelas_${gradeFilter}`;
  return 'Semua_Kelas';
}

export function RuangGuruTuDatabaseSiswaPanel({
  user,
  dbConnected,
  onClose,
  onOpenLogin,
  onOpenSetup,
}: RuangGuruTuDatabaseSiswaPanelProps) {
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [availableClasses, setAvailableClasses] = useState<AvailableClassOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<{ variant: 'success' | 'info' | 'warning'; message: string } | null>(null);

  // Filters
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('ALL');
  const [selectedClass, setSelectedClass] = useState('');
  const [search, setSearch] = useState('');
  const [nisnStatusFilter, setNisnStatusFilter] = useState<NisnStatusFilter>('all');
  const [page, setPage] = useState(1);

  // Copy feedback
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // WhatsApp composer sheet for a single student
  const [waStudent, setWaStudent] = useState<StudentRecord | null>(null);
  const [waPhoneInput, setWaPhoneInput] = useState('');
  const [waCopied, setWaCopied] = useState(false);

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));

  const loadStudents = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoading(true);
    setErrorMsg(null);
    setActionNotice(null);
    try {
      const res = await apiFetch<{
        data: StudentRecord[];
        availableClasses?: AvailableClassOption[];
        totalActive?: number;
      }>('/api/students');

      const rows = Array.isArray(res.data) ? res.data : [];
      setStudents(rows);

      if (Array.isArray(res.availableClasses) && res.availableClasses.length > 0) {
        setAvailableClasses(
          [...res.availableClasses].sort((a, b) => compareClassNames(a.name, b.name)),
        );
      } else {
        const countMap = new Map<string, number>();
        for (const s of rows) {
          const name = String(s.class_name || '').trim();
          if (!name) continue;
          countMap.set(name, (countMap.get(name) || 0) + 1);
        }
        const merged = Array.from(countMap.entries())
          .sort((a, b) => compareClassNames(a[0], b[0]))
          .map(([name, count]) => ({ name, count }));
        setAvailableClasses(merged);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal memuat database siswa dari Tata Usaha.');
    } finally {
      setLoading(false);
    }
  }, [dbConnected, isStaff]);

  useEffect(() => {
    void loadStudents();
  }, [loadStudents]);

  // Reset pagination when filters change
  useEffect(() => {
    setPage(1);
  }, [gradeFilter, selectedClass, search, nisnStatusFilter]);

  // Grade counts from all active students
  const gradeCounts = useMemo(() => {
    const counts = { ALL: students.length, X: 0, XI: 0, XII: 0 };
    for (const s of students) {
      const g = detectGrade(s.class_name || '');
      if (g === 'X') counts.X += 1;
      else if (g === 'XI') counts.XI += 1;
      else if (g === 'XII') counts.XII += 1;
    }
    return counts;
  }, [students]);

  // Class options filtered by active jenjang (falls back to standard classroom list if DB empty)
  const classOptions = useMemo(() => {
    const base =
      availableClasses.length > 0
        ? availableClasses
        : CLASSROOM_NAMES.map((name) => ({ name, count: 0 }));

    if (gradeFilter === 'ALL') return base;
    return base.filter((c) => detectGrade(c.name) === gradeFilter);
  }, [availableClasses, gradeFilter]);

  // Filtered students (single client-side slice from the one /api/students fetch)
  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    const targetNorm = selectedClass ? normalizeClassToken(selectedClass) : '';

    return students
      .filter((s) => {
        if (gradeFilter !== 'ALL' && detectGrade(s.class_name || '') !== gradeFilter) {
          return false;
        }
        if (targetNorm && normalizeClassToken(s.class_name || '') !== targetNorm) {
          return false;
        }
        const hasNisn = Boolean(s.nisn && s.nisn.trim().length > 0);
        if (nisnStatusFilter === 'filled' && !hasNisn) return false;
        if (nisnStatusFilter === 'empty' && hasNisn) return false;
        if (q) {
          const hay = `${s.full_name || ''} ${s.nisn || ''} ${s.nis || ''} ${s.class_name || ''} ${s.guardian_name || ''} ${s.guardian_phone || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const classDiff = compareClassNames(a.class_name || '', b.class_name || '');
        if (classDiff !== 0) return classDiff;
        return (a.full_name || '').localeCompare(b.full_name || '', 'id');
      });
  }, [students, gradeFilter, selectedClass, nisnStatusFilter, search]);

  const stats = useMemo(() => {
    const uniqueClasses = new Set<string>();
    let filledNisn = 0;
    let emptyNisn = 0;
    for (const s of filteredStudents) {
      if (s.class_name) uniqueClasses.add(s.class_name);
      if (s.nisn && s.nisn.trim()) filledNisn += 1;
      else emptyNisn += 1;
    }
    return {
      total: filteredStudents.length,
      classes: uniqueClasses.size,
      filledNisn,
      emptyNisn,
    };
  }, [filteredStudents]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedStudents = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredStudents.slice(start, start + PAGE_SIZE);
  }, [filteredStudents, safePage]);

  const scopeLabel = buildFilterScopeLabel(gradeFilter, selectedClass);
  const fileSlug = buildFilterFileSlug(gradeFilter, selectedClass);

  // Bulk WhatsApp summary link (truncated safely for URL length limits)
  const bulkWaUrl = useMemo(() => {
    const subset = filteredStudents.slice(0, MAX_WA_LIST_ITEMS);
    const lines = [
      `*DAFTAR NISN SISWA — ${SCHOOL_IDENTITY.schoolName}*`,
      `Cakupan: ${scopeLabel} (${filteredStudents.length} siswa)`,
      search.trim() ? `Pencarian: "${search.trim()}"` : '',
      '',
      ...subset.map((s, idx) => `${idx + 1}. ${s.full_name} (${s.class_name || '-'}) — NISN: ${s.nisn?.trim() || '-'}`),
    ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));

    if (filteredStudents.length > MAX_WA_LIST_ITEMS) {
      lines.push('');
      lines.push(`...dan ${filteredStudents.length - MAX_WA_LIST_ITEMS} siswa lainnya (unduh Excel/PDF untuk daftar lengkap).`);
    }
    return buildWhatsAppShareUrl('', lines.join('\n'));
  }, [filteredStudents, scopeLabel, search]);

  function handleSelectGrade(next: GradeFilter) {
    setGradeFilter(next);
    setSelectedClass('');
  }

  async function handleCopyText(text: string, markerId: string, label: string) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(markerId);
      setActionNotice({ variant: 'success', message: `${label} berhasil disalin.` });
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === markerId ? null : prev));
      }, 1800);
    } catch {
      setActionNotice({ variant: 'warning', message: 'Browser tidak mengizinkan salin otomatis. Silakan blok dan salin manual.' });
    }
  }

  function handleOpenWaComposer(student: StudentRecord) {
    setWaStudent(student);
    setWaPhoneInput(student.guardian_phone || '');
    setWaCopied(false);
  }

  function handleDownloadExcel() {
    if (filteredStudents.length === 0) return;
    const rows = filteredStudents.map((s, idx) => ({
      No: idx + 1,
      'Nama Lengkap': s.full_name || '',
      Kelas: s.class_name || '',
      'L/P': s.gender || '',
      NIS: s.nis || '',
      NISN: s.nisn || '',
      'Tempat Lahir': s.birth_place || '',
      'Tanggal Lahir': s.birth_date || '',
      'Nama Orang Tua / Wali': s.guardian_name || '',
      'No. HP Wali': s.guardian_phone || '',
      Status: s.status || 'Aktif',
    }));
    const filename = `Database_Siswa_NISN_${fileSlug}.xlsx`;
    exportRowsToExcel(filename, `NISN ${scopeLabel}`.slice(0, 31), rows);
    setActionNotice({
      variant: 'success',
      message: `Rekap Excel (${filteredStudents.length} siswa · ${scopeLabel}) berhasil disiapkan.`,
    });
  }

  function handleDownloadPdf() {
    if (filteredStudents.length === 0) return;
    const body = filteredStudents.map((s, idx) => [
      idx + 1,
      s.full_name || '',
      s.class_name || '',
      s.gender || '',
      s.nis || '-',
      s.nisn || '-',
      s.guardian_phone || '-',
      s.status || 'Aktif',
    ]);
    exportTableToPdf({
      filename: `Database_Siswa_NISN_${fileSlug}.pdf`,
      title: `Daftar Database Siswa & NISN — ${scopeLabel}`,
      subtitle: `${SCHOOL_IDENTITY.schoolName} · Total ${filteredStudents.length} siswa (NISN terisi: ${stats.filledNisn}, kosong: ${stats.emptyNisn})`,
      head: ['No', 'Nama Lengkap', 'Kelas', 'L/P', 'NIS', 'NISN', 'No. HP Wali', 'Status'],
      body,
      footerNote: 'Mode Lihat Sebagai Tata Usaha (Baca Saja) — Untuk perbaikan data siswa, hubungi bagian Tata Usaha.',
    });
    setActionNotice({
      variant: 'success',
      message: `Rekap PDF (${filteredStudents.length} siswa · ${scopeLabel}) berhasil disiapkan.`,
    });
  }

  const singleWaMessage = waStudent ? buildStudentNisnMessage(waStudent) : '';
  const singleWaHref = waStudent ? buildWhatsAppShareUrl(waPhoneInput, singleWaMessage) : '#';
  const normalizedPhonePreview = formatWhatsAppNumber(waPhoneInput);

  return (
    <div className="space-y-4">
      {/* Banner Mode Lihat Sebagai Tata Usaha */}
      <div className="rounded-xl border border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-sky-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-md border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-800">
              <Eye className="h-3.5 w-3.5" />
              <span>Mode Lihat Sebagai Tata Usaha · Baca Saja</span>
            </div>
            <h3 className="text-lg font-bold text-navy-900">Database Siswa &amp; Layanan Informasi NISN</h3>
            <p className="max-w-2xl text-xs text-slate-600">
              Menampilkan data tunggal langsung dari database siswa Tata Usaha tanpa memindahkan atau menggandakan data.
              Gunakan pencarian cepat saat siswa menanyakan <strong>NISN</strong>, lalu salin, kirim lewat <strong>WhatsApp</strong>, atau unduh daftar sesuai jenjang/kelas.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void loadStudents()}
              disabled={loading || !dbConnected || !isStaff}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Muat Ulang</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-navy-800 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Ruang Guru</span>
            </button>
          </div>
        </div>
      </div>

      {/* State Guards */}
      {!user && (
        <NoticeBanner
          variant="warning"
          title="Masuk Diperlukan"
          message="Silakan masuk menggunakan akun Guru atau staf sekolah untuk melihat database siswa dan membantu layanan NISN."
          action={
            <button
              type="button"
              onClick={onOpenLogin}
              className="rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer whitespace-nowrap"
            >
              Masuk Akun Guru
            </button>
          }
        />
      )}

      {user && !isStaff && (
        <NoticeBanner
          variant="error"
          title="Akses Khusus Guru & Staf"
          message="Tampilan database siswa Tata Usaha hanya dapat dibuka oleh akun Guru atau staf sekolah."
        />
      )}

      {user && isStaff && !dbConnected && (
        <NoticeBanner
          variant="warning"
          title="Database Belum Terhubung"
          message="Hubungkan koneksi Supabase terlebih dahulu agar database siswa dan NISN dapat ditampilkan."
          action={
            onOpenSetup ? (
              <button
                type="button"
                onClick={onOpenSetup}
                className="rounded-md border border-current/30 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                Buka Pengaturan Database
              </button>
            ) : undefined
          }
        />
      )}

      {errorMsg && <NoticeBanner variant="error" title="Gagal Memuat Data" message={errorMsg} />}
      {actionNotice && <NoticeBanner variant={actionNotice.variant} message={actionNotice.message} />}

      {user && isStaff && dbConnected && (
        <>
          {/* Filter Bar */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            {/* Pilih Jenjang */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-700">Jenjang:</span>
                {(
                  [
                    { id: 'ALL' as const, label: 'Semua Jenjang', count: gradeCounts.ALL },
                    { id: 'X' as const, label: 'Kelas X', count: gradeCounts.X },
                    { id: 'XI' as const, label: 'Kelas XI', count: gradeCounts.XI },
                    { id: 'XII' as const, label: 'Kelas XII', count: gradeCounts.XII },
                  ]
                ).map((g) => {
                  const active = gradeFilter === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => handleSelectGrade(g.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-navy-900 bg-navy-900 text-white shadow-sm'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      <span>{g.label}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                          active ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                        }`}
                      >
                        {g.count}
                      </span>
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] font-medium text-slate-500">
                Menampilkan: <strong className="text-navy-900">{scopeLabel}</strong>
              </span>
            </div>

            {/* Pilih Kelas, Cari Cepat, Status NISN */}
            <div className="grid gap-3 md:grid-cols-12">
              <div className="md:col-span-3">
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">Pilih Kelas</label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="">
                    {gradeFilter === 'ALL' ? 'Semua Kelas (X, XI, XII)' : `Semua Kelas ${gradeFilter}`}
                  </option>
                  {classOptions.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}{c.count > 0 ? ` (${c.count} siswa)` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-6">
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">Cari Siswa (Nama / NISN / NIS / Kelas / No. HP Wali)</label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Contoh: Ahmad, 0081234567, XI2..."
                    className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      aria-label="Hapus pencarian"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="md:col-span-3">
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">Kelengkapan NISN</label>
                <select
                  value={nisnStatusFilter}
                  onChange={(e) => setNisnStatusFilter(e.target.value as NisnStatusFilter)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="all">Semua Status NISN</option>
                  <option value="filled">NISN Sudah Terisi</option>
                  <option value="empty">NISN Belum Diisi</option>
                </select>
              </div>
            </div>
          </div>

          {/* Summary KPI & Bulk Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Siswa</p>
                <p className="font-mono text-base font-extrabold text-navy-900 tabular-nums">{stats.total}</p>
              </div>
              <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-3 py-1.5">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-sky-700">Kelas</p>
                <p className="font-mono text-base font-extrabold text-sky-900 tabular-nums">{stats.classes}</p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-1.5">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-700">NISN Terisi</p>
                <p className="font-mono text-base font-extrabold text-emerald-800 tabular-nums">{stats.filledNisn}</p>
              </div>
              <div className={`rounded-lg border px-3 py-1.5 ${stats.emptyNisn > 0 ? 'border-amber-200 bg-amber-50/70' : 'border-slate-200 bg-slate-50'}`}>
                <p className={`text-[10px] font-semibold uppercase tracking-wide ${stats.emptyNisn > 0 ? 'text-amber-700' : 'text-slate-500'}`}>NISN Kosong</p>
                <p className={`font-mono text-base font-extrabold tabular-nums ${stats.emptyNisn > 0 ? 'text-amber-900' : 'text-slate-600'}`}>{stats.emptyNisn}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadExcel}
                disabled={filteredStudents.length === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-600 bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40 cursor-pointer whitespace-nowrap"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Download Excel</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={filteredStudents.length === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-600 bg-rose-600 px-3 py-2 text-xs font-bold text-white hover:bg-rose-700 disabled:opacity-40 cursor-pointer whitespace-nowrap"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </button>
              <a
                href={filteredStudents.length > 0 ? bulkWaUrl : '#'}
                target={filteredStudents.length > 0 ? '_blank' : undefined}
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (filteredStudents.length === 0) e.preventDefault();
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold whitespace-nowrap ${
                  filteredStudents.length > 0
                    ? 'border-green-700 bg-green-600 text-white hover:bg-green-700 cursor-pointer'
                    : 'border-slate-200 bg-slate-100 text-slate-400 pointer-events-none'
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Kirim Daftar via WA</span>
              </a>
            </div>
          </div>

          {/* Note on bulk WA truncation when list > 50 */}
          {filteredStudents.length > MAX_WA_LIST_ITEMS && (
            <p className="text-[11px] text-slate-500 px-1">
              Catatan: tombol <strong>Kirim Daftar via WA</strong> memuat {MAX_WA_LIST_ITEMS} siswa pertama agar pesan WhatsApp tetap terbaca utuh. Untuk daftar lengkap ({filteredStudents.length} siswa), gunakan <strong>Download Excel</strong> atau <strong>Download PDF</strong>.
            </p>
          )}

          {/* Data Display */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            {loading ? (
              <div className="flex flex-col items-center justify-center gap-2 py-14 text-slate-500">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
                <p className="text-xs font-medium">Memuat database siswa dari Tata Usaha...</p>
              </div>
            ) : filteredStudents.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 px-4 py-14 text-center">
                <Database className="h-8 w-8 text-slate-300" />
                <p className="text-sm font-semibold text-navy-900">Tidak ada data siswa yang cocok</p>
                <p className="max-w-md text-xs text-slate-500">
                  {students.length === 0
                    ? 'Database siswa Tata Usaha saat ini masih kosong.'
                    : 'Coba ubah filter jenjang, kelas, status NISN, atau kata kunci pencarian.'}
                </p>
                {(gradeFilter !== 'ALL' || selectedClass || search || nisnStatusFilter !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      setGradeFilter('ALL');
                      setSelectedClass('');
                      setSearch('');
                      setNisnStatusFilter('all');
                    }}
                    className="mt-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                  >
                    Tampilkan Semua Siswa
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-xs">
                    <thead className="bg-slate-50">
                      <tr className="text-left font-bold text-slate-700">
                        <th className="px-3 py-2.5 w-12">No</th>
                        <th className="px-3 py-2.5">Nama Lengkap</th>
                        <th className="px-3 py-2.5 w-20">Kelas</th>
                        <th className="px-3 py-2.5 w-12">L/P</th>
                        <th className="px-3 py-2.5 w-28">NIS</th>
                        <th className="px-3 py-2.5 w-48">NISN</th>
                        <th className="px-3 py-2.5 w-36">No. HP Wali</th>
                        <th className="px-3 py-2.5 w-32 text-right">Bantuan WA</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {paginatedStudents.map((student, idx) => {
                        const rowNo = (safePage - 1) * PAGE_SIZE + idx + 1;
                        const nisn = student.nisn?.trim() || '';
                        const isCopied = copiedId === `nisn-${student.id}`;
                        return (
                          <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="px-3 py-2.5 font-mono text-slate-500 tabular-nums">{rowNo}</td>
                            <td className="px-3 py-2.5">
                              <p className="font-semibold text-navy-900">{student.full_name}</p>
                              {student.guardian_name && (
                                <p className="text-[11px] text-slate-500">Wali: {student.guardian_name}</p>
                              )}
                            </td>
                            <td className="px-3 py-2.5">
                              <span className="inline-flex rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-800">
                                {student.class_name || '-'}
                              </span>
                            </td>
                            <td className="px-3 py-2.5 font-semibold text-slate-700">{student.gender || '-'}</td>
                            <td className="px-3 py-2.5 font-mono text-slate-700 tabular-nums">{student.nis || '-'}</td>
                            <td className="px-3 py-2.5">
                              {nisn ? (
                                <div className="inline-flex items-center gap-1.5">
                                  <span className="font-mono text-xs font-extrabold tracking-wide text-indigo-900 tabular-nums">
                                    {nisn}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => void handleCopyText(nisn, `nisn-${student.id}`, `NISN ${student.full_name}`)}
                                    title="Salin NISN"
                                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-semibold cursor-pointer ${
                                      isCopied
                                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-navy-900'
                                    }`}
                                  >
                                    {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                                    <span>{isCopied ? 'Disalin' : 'Salin'}</span>
                                  </button>
                                </div>
                              ) : (
                                <span className="inline-flex rounded bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                                  Belum diisi
                                </span>
                              )}
                            </td>
                            <td className="px-3 py-2.5 font-mono text-[11px] text-slate-600 tabular-nums">
                              {student.guardian_phone || '-'}
                            </td>
                            <td className="px-3 py-2.5 text-right">
                              <button
                                type="button"
                                onClick={() => handleOpenWaComposer(student)}
                                className="inline-flex items-center gap-1 rounded-md border border-green-600 bg-green-50 px-2.5 py-1 text-[11px] font-bold text-green-800 hover:bg-green-100 cursor-pointer whitespace-nowrap"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                <span>Kirim WA</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="divide-y divide-slate-200 md:hidden">
                  {paginatedStudents.map((student, idx) => {
                    const rowNo = (safePage - 1) * PAGE_SIZE + idx + 1;
                    const nisn = student.nisn?.trim() || '';
                    const isCopied = copiedId === `nisn-${student.id}`;
                    return (
                      <div key={student.id} className="p-3.5 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-bold text-navy-900">
                              <span className="mr-1.5 font-mono text-slate-400">{rowNo}.</span>
                              {student.full_name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-500">
                              Kelas <strong>{student.class_name || '-'}</strong> · {student.gender || '-'} · NIS: {student.nis || '-'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleOpenWaComposer(student)}
                            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-green-600 bg-green-50 px-2.5 py-1.5 text-[11px] font-bold text-green-800 hover:bg-green-100 cursor-pointer"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WA</span>
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">NISN</p>
                            {nisn ? (
                              <p className="font-mono text-sm font-extrabold text-indigo-900 tabular-nums">{nisn}</p>
                            ) : (
                              <p className="text-xs font-semibold text-amber-800">Belum diisi</p>
                            )}
                          </div>
                          {nisn && (
                            <button
                              type="button"
                              onClick={() => void handleCopyText(nisn, `nisn-${student.id}`, `NISN ${student.full_name}`)}
                              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                                isCopied
                                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                              <span>{isCopied ? 'Disalin' : 'Salin'}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
                    <span className="tabular-nums">
                      Menampilkan <strong>{(safePage - 1) * PAGE_SIZE + 1}</strong>–
                      <strong>{Math.min(safePage * PAGE_SIZE, filteredStudents.length)}</strong> dari{' '}
                      <strong>{filteredStudents.length}</strong> siswa
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={safePage <= 1}
                        className="rounded border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      >
                        Sebelumnya
                      </button>
                      <span className="px-2 font-mono font-bold text-navy-900 tabular-nums">
                        {safePage} / {totalPages}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        disabled={safePage >= totalPages}
                        className="rounded border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      >
                        Berikutnya
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <Users className="h-3.5 w-3.5 text-slate-400" />
            <span>
              Mode baca-saja: perubahan, penambahan, atau penghapusan data siswa hanya dapat dilakukan di menu <strong>Tata Usaha</strong>.
            </span>
          </p>
        </>
      )}

      {/* Modal / Composer Kirim NISN via WhatsApp */}
      {waStudent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Kirim NISN ${waStudent.full_name} lewat WhatsApp`}
        >
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-green-600" />
                <h4 className="text-sm font-bold text-navy-900">Kirim NISN via WhatsApp</h4>
              </div>
              <button
                type="button"
                onClick={() => setWaStudent(null)}
                aria-label="Tutup dialog"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                <p className="font-bold text-navy-900">{waStudent.full_name}</p>
                <p className="mt-0.5 text-slate-600">
                  Kelas <strong>{waStudent.class_name || '-'}</strong> · NIS: <span className="font-mono">{waStudent.nis || '-'}</span> · NISN:{' '}
                  <strong className="font-mono text-indigo-900">{waStudent.nisn?.trim() || 'Belum diisi'}</strong>
                </p>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Nomor WhatsApp Tujuan (Opsional)
                </label>
                <input
                  type="tel"
                  value={waPhoneInput}
                  onChange={(e) => setWaPhoneInput(e.target.value)}
                  placeholder="Contoh: 081234567890 (kosongkan untuk pilih kontak di WA)"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-green-600 focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  {normalizedPhonePreview
                    ? `Tujuan terformat: +${normalizedPhonePreview}`
                    : 'Jika dikosongkan, WhatsApp akan membuka pilihan kontak agar Anda bisa memilih nomor siswa/wali secara langsung.'}
                </p>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">Pratinjau Pesan</span>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(singleWaMessage);
                        setWaCopied(true);
                        window.setTimeout(() => setWaCopied(false), 1800);
                      } catch {
                        // abaikan
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {waCopied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                    <span>{waCopied ? 'Teks Disalin' : 'Salin Teks'}</span>
                  </button>
                </div>
                <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-3 font-sans text-xs leading-relaxed text-slate-700">
                  {singleWaMessage}
                </pre>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={() => {
                  if (waStudent.nisn?.trim()) {
                    void handleCopyText(waStudent.nisn.trim(), `modal-nisn-${waStudent.id}`, `NISN ${waStudent.full_name}`);
                  }
                }}
                disabled={!waStudent.nisn?.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Salin NISN Saja</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWaStudent(null)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Tutup
                </button>
                <a
                  href={singleWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-4 py-2 text-xs font-bold text-white hover:bg-green-700 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Buka WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
