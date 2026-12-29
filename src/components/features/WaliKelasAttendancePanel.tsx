import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  CloudUpload,
  Download,
  FileSpreadsheet,
  Loader2,
  RefreshCw,
  Search,
  Smartphone,
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { apiFetch } from '../../lib/api';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY } from '../../lib/constants';
import { isDriveUnauthorizedError, uploadBlobToUserDrive } from '../../lib/googleDrive';
import { drawOfficialKopSuratPdf } from '../../lib/kopSurat';
import { getDefaultWaliKelasName } from '../../lib/laporanResmiExports';
import { loadPembagianTugasState } from '../../lib/pembagianTugasData';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface WaliKelasAttendancePanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  defaultClass?: string;
  defaultSemester?: 'Ganjil' | 'Genap';
  onOpenLogin: () => void;
  onOpenSetup?: () => void;
}

interface SemesterStudentRow {
  student_id: string;
  full_name: string;
  nisn: string | null;
  class_name: string;
  guardian_name?: string | null;
  guardian_phone?: string | null;
  H: number;
  S: number;
  I: number;
  A: number;
  T: number;
  late_piket: number;
  total_terlambat: number;
  total_absen: number;
  total_days: number;
  recorded_days: number;
  attendance_pct: number;
}

interface CombinedDailyLog {
  id: string;
  student_id: string;
  full_name: string;
  nisn: string | null;
  class_name: string;
  date: string;
  status: 'H' | 'S' | 'I' | 'A' | 'T';
  source: 'Presensi Harian' | 'Guru Piket';
  time?: string | null;
  notes?: string | null;
  teacher_name?: string | null;
}

interface MonthlyRow {
  month: string;
  H: number;
  S: number;
  I: number;
  A: number;
  T: number;
  latePiket: number;
}

interface SemesterRecapResponse {
  data: SemesterStudentRow[];
  dailyLogs: CombinedDailyLog[];
  monthlyBreakdown: MonthlyRow[];
  recordedDates: string[];
  totalClassDays: number;
  semester: 'Ganjil' | 'Genap';
  year: number;
  startDate: string;
  endDate: string;
  className: string;
}

const MONTH_NAMES = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

function formatMonthLabel(ym: string): string {
  const [y, m] = ym.split('-');
  const idx = Number(m) - 1;
  return `${MONTH_NAMES[idx] || m} ${y}`;
}

function formatDateId(iso: string): string {
  if (!iso) return '-';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function statusMeta(status: 'H' | 'S' | 'I' | 'A' | 'T'): { label: string; cls: string } {
  switch (status) {
    case 'H':
      return { label: 'Hadir', cls: 'border-emerald-200 bg-emerald-50 text-emerald-800' };
    case 'S':
      return { label: 'Sakit', cls: 'border-sky-200 bg-sky-50 text-sky-900' };
    case 'I':
      return { label: 'Izin', cls: 'border-amber-200 bg-amber-50 text-amber-900' };
    case 'A':
      return { label: 'Alpa', cls: 'border-rose-300 bg-rose-50 text-rose-700' };
    case 'T':
      return { label: 'Terlambat', cls: 'border-violet-200 bg-violet-50 text-violet-900' };
  }
}

export function WaliKelasAttendancePanel({
  user,
  dbConnected,
  defaultClass = 'X1',
  defaultSemester = SCHOOL_IDENTITY.defaultSemester,
  onOpenLogin,
  onOpenSetup,
}: WaliKelasAttendancePanelProps) {
  const { isConnected: driveConnected, connect: connectDrive, markUnauthorized } = useGoogleDrive();
  const { saveToDevice } = useDeviceStorage();

  const currentYear = new Date().getFullYear();
  const [className, setClassName] = useState(defaultClass);
  const [semester, setSemester] = useState<'Ganjil' | 'Genap'>(defaultSemester);
  const [year, setYear] = useState(currentYear);
  const [subTab, setSubTab] = useState<'rekap' | 'harian' | 'bulanan'>('rekap');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyWarning, setOnlyWarning] = useState(false);
  const [dateFilter, setDateFilter] = useState<'all' | string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'S' | 'I' | 'A' | 'T' | 'H'>('all');

  const [recap, setRecap] = useState<SemesterRecapResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [exportBusy, setExportBusy] = useState<'hp' | 'drive' | null>(null);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  useEffect(() => {
    setClassName(defaultClass);
  }, [defaultClass]);

  const walasInfo = useMemo(() => {
    const st = loadPembagianTugasState();
    return getDefaultWaliKelasName(st, className);
  }, [className]);

  const loadRecap = useCallback(async () => {
    if (!user || !dbConnected) return;
    setLoading(true);
    setNotice(null);
    try {
      const res = await apiFetch<SemesterRecapResponse>(
        `/api/attendance/semester-recap?className=${encodeURIComponent(className)}&semester=${encodeURIComponent(semester)}&year=${year}`,
      );
      setRecap(res);
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memuat daftar hadir siswa dari Guru Piket.',
      });
    } finally {
      setLoading(false);
    }
  }, [user, dbConnected, className, semester, year]);

  useEffect(() => {
    void loadRecap();
  }, [loadRecap]);

  const rows = recap?.data || [];
  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((r) => {
      if (onlyWarning && r.A < 4 && r.total_terlambat < 5) return false;
      if (q) {
        const hit =
          r.full_name.toLowerCase().includes(q) ||
          (r.nisn || '').toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [rows, onlyWarning, searchQuery]);

  const filteredLogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return (recap?.dailyLogs || []).filter((log) => {
      if (dateFilter !== 'all' && log.date !== dateFilter) return false;
      if (statusFilter !== 'all' && log.status !== statusFilter) return false;
      if (q) {
        const hit =
          log.full_name.toLowerCase().includes(q) ||
          (log.notes || '').toLowerCase().includes(q) ||
          log.source.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [recap?.dailyLogs, dateFilter, statusFilter, searchQuery]);

  const totals = useMemo(() => {
    return rows.reduce(
      (acc, r) => {
        acc.H += r.H;
        acc.S += r.S;
        acc.I += r.I;
        acc.A += r.A;
        acc.T += r.total_terlambat;
        acc.pctSum += r.attendance_pct;
        if (r.recorded_days > 0 || (recap?.totalClassDays || 0) > 0) acc.pctCount += 1;
        if (r.A >= 4) acc.warningCount += 1;
        return acc;
      },
      { H: 0, S: 0, I: 0, A: 0, T: 0, pctSum: 0, pctCount: 0, warningCount: 0 },
    );
  }, [rows, recap?.totalClassDays]);

  const avgPct = totals.pctCount > 0 ? Math.round(totals.pctSum / totals.pctCount) : 0;

  function buildPdfBlob(): { blob: Blob; fileName: string } {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 12, topY: 7, compact: true });
    const pageW = doc.internal.pageSize.getWidth();

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(11, 31, 58);
    doc.text(
      `REKAPITULASI DAFTAR HADIR SISWA 1 SEMESTER — KELAS ${className}`,
      pageW / 2,
      afterKopY + 4,
      { align: 'center' },
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(
      `Semester ${semester} Tahun ${year} (${formatDateId(recap?.startDate || '')} s.d. ${formatDateId(recap?.endDate || '')}) · Terhubung Guru Piket · ${rows.length} Siswa`,
      pageW / 2,
      afterKopY + 9,
      { align: 'center' },
    );

    autoTable(doc, {
      startY: afterKopY + 13,
      head: [['No', 'Nama Siswa', 'NISN', 'H', 'S', 'I', 'A', 'T / Piket', 'Jml Absen', '% Hadir']],
      body: rows.length
        ? rows.map((r, i) => [
            i + 1,
            r.full_name,
            r.nisn || '-',
            r.H,
            r.S,
            r.I,
            r.A,
            r.total_terlambat,
            r.total_absen,
            `${r.attendance_pct}%`,
          ])
        : [['-', 'Belum ada data siswa aktif di kelas ini.', '-', '-', '-', '-', '-', '-', '-', '-']],
      styles: { fontSize: 7.5, cellPadding: 1.9, valign: 'middle' },
      headStyles: { fillColor: [11, 31, 58], textColor: 255, fontStyle: 'bold', halign: 'center' },
      columnStyles: {
        0: { cellWidth: 9, halign: 'center' },
        1: { cellWidth: 58 },
        2: { cellWidth: 26, halign: 'center' },
        3: { cellWidth: 12, halign: 'center' },
        4: { cellWidth: 12, halign: 'center' },
        5: { cellWidth: 12, halign: 'center' },
        6: { cellWidth: 12, halign: 'center' },
        7: { cellWidth: 17, halign: 'center' },
        8: { cellWidth: 16, halign: 'center' },
        9: { cellWidth: 14, halign: 'center' },
      },
      margin: { left: 12, right: 12 },
    });

    const finalY = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 120) + 10;
    const signY = finalY > 250 ? (doc.addPage(), 22) : finalY;
    const rightX = pageW - 72;
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(
      `Way Kanan, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`,
      rightX,
      signY,
    );
    doc.text(`Wali Kelas ${className},`, rightX, signY + 5);
    doc.setFont('helvetica', 'bold');
    doc.text(walasInfo.name || user?.fullName || '(........................................)', rightX, signY + 25);
    doc.setFont('helvetica', 'normal');
    doc.text(`NIP. ${walasInfo.nip || user?.nip || '-'}`, rightX, signY + 30);

    return {
      blob: doc.output('blob'),
      fileName: `Daftar_Hadir_Semester_${semester}_${year}_Kelas_${className}.pdf`,
    };
  }

  function handleDownloadPdf() {
    const { blob, fileName } = buildPdfBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function handleDownloadExcel() {
    const sheetRows = rows.map((r, i) => ({
      No: i + 1,
      'Nama Siswa': r.full_name,
      NISN: r.nisn || '-',
      Kelas: r.class_name,
      'Hadir (H)': r.H,
      'Sakit (S)': r.S,
      'Izin (I)': r.I,
      'Alpa (A)': r.A,
      'Terlambat / Guru Piket': r.total_terlambat,
      'Total Ketidakhadiran (S+I+A)': r.total_absen,
      'Hari Tercatat': r.recorded_days,
      'Persentase Kehadiran (%)': r.attendance_pct,
    }));
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(sheetRows);
    XLSX.utils.book_append_sheet(wb, ws, `Rekap_${className}`);
    const wsLog = XLSX.utils.json_to_sheet(
      (recap?.dailyLogs || []).map((l) => ({
        Tanggal: l.date,
        'Nama Siswa': l.full_name,
        Status: l.status,
        Sumber: l.source,
        Waktu: l.time || '-',
        Keterangan: l.notes || '-',
        Petugas: l.teacher_name || '-',
      })),
    );
    XLSX.utils.book_append_sheet(wb, wsLog, 'Catatan_Harian');
    XLSX.writeFile(wb, `Daftar_Hadir_Semester_${semester}_${year}_Kelas_${className}.xlsx`);
  }

  async function handleSaveToHp() {
    setExportBusy('hp');
    setNotice(null);
    try {
      const { blob, fileName } = buildPdfBlob();
      const saved = await saveToDevice(blob, fileName, 'Daftar Hadir Wali Kelas');
      setNotice({ variant: 'success', message: `Rekap daftar hadir disimpan ke ${saved.locationLabel}.` });
    } catch {
      setNotice({ variant: 'error', message: 'Gagal menyimpan file PDF ke perangkat/HP.' });
    } finally {
      setExportBusy(null);
    }
  }

  async function handleSaveToDrive() {
    setExportBusy('drive');
    setNotice(null);
    try {
      const connected = driveConnected ? true : await connectDrive();
      if (!connected) {
        setNotice({ variant: 'warning', message: 'Hubungkan Google Drive pribadi untuk menyimpan rekap daftar hadir.' });
        return;
      }
      const { blob, fileName } = buildPdfBlob();
      const uploaded = await uploadBlobToUserDrive({
        blob,
        fileName,
        mimeType: 'application/pdf',
        category: 'dokumen',
        description: `Rekap Daftar Hadir 1 Semester Kelas ${className} (${semester} ${year})`,
      });
      setNotice({
        variant: 'success',
        message: `Rekap daftar hadir berhasil disimpan ke Google Drive (${uploaded.folderName}).`,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan rekap daftar hadir ke Google Drive.',
      });
    } finally {
      setExportBusy(null);
    }
  }

  if (!dbConnected || !user) {
    return (
      <NoticeBanner
        variant="info"
        title="Daftar Hadir Siswa Wali Kelas (↔ Guru Piket)"
        message={
          !dbConnected
            ? 'Hubungkan database Supabase terlebih dahulu agar kehadiran siswa dari Guru Piket dapat dimuat otomatis.'
            : 'Masuk sebagai akun Guru / Wali Kelas untuk melihat daftar hadir siswa dan total kehadiran 1 semester.'
        }
        action={
          !dbConnected && onOpenSetup ? (
            <button
              type="button"
              onClick={onOpenSetup}
              className="rounded border border-sky-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
            >
              Atur Database
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="rounded bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              Masuk Akun Guru
            </button>
          )
        }
      />
    );
  }

  return (
    <div className="space-y-4 text-xs">
      {/* Header & Filter */}
      <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <ClipboardList className="h-4 w-4 text-navy-900" />
              <h3 className="text-base font-bold text-navy-900">
                Daftar Hadir Siswa — Kelas {className} (Terhubung Guru Piket)
              </h3>
            </div>
            <p className="mt-0.5 text-[11px] text-slate-600">
              Menarik otomatis seluruh catatan <strong>Hadir, Sakit, Izin, Alpa, dan Terlambat</strong> dari{' '}
              <strong>Guru Piket</strong> serta presensi harian menjadi rekap total 1 semester.
              Wali Kelas: <strong className="text-navy-900">{walasInfo.name || user.fullName}</strong>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={className}
              onChange={(e) => {
                setClassName(e.target.value);
                setDateFilter('all');
              }}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-navy-900"
              aria-label="Pilih kelas binaan"
            >
              {CLASSROOM_NAMES.map((c) => (
                <option key={c} value={c}>
                  Kelas {c}
                </option>
              ))}
            </select>
            <select
              value={semester}
              onChange={(e) => {
                setSemester(e.target.value as 'Ganjil' | 'Genap');
                setDateFilter('all');
              }}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-navy-900"
              aria-label="Pilih semester"
            >
              <option value="Ganjil">Semester Ganjil (Jul–Des)</option>
              <option value="Genap">Semester Genap (Jan–Jun)</option>
            </select>
            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-navy-900"
              aria-label="Pilih tahun"
            >
              {[currentYear - 1, currentYear, currentYear + 1].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={loading}
              onClick={() => void loadRecap()}
              className="inline-flex items-center gap-1 rounded-md bg-navy-900 px-3 py-1.5 font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Muat Ulang</span>
            </button>
          </div>
        </div>

        {/* Tombol Simpan/Unduh oleh Pengguna */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] text-slate-500">
            Periode aktif: <strong>{formatDateId(recap?.startDate || '')}</strong> s.d.{' '}
            <strong>{formatDateId(recap?.endDate || '')}</strong> · {recap?.totalClassDays || 0} hari tercatat
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              disabled={rows.length === 0}
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh PDF</span>
            </button>
            <button
              type="button"
              disabled={rows.length === 0}
              onClick={handleDownloadExcel}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-40 cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>Unduh Excel</span>
            </button>
            <button
              type="button"
              disabled={rows.length === 0 || exportBusy !== null}
              onClick={() => void handleSaveToHp()}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              {exportBusy === 'hp' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Smartphone className="h-3.5 w-3.5" />}
              <span>Simpan HP</span>
            </button>
            <button
              type="button"
              disabled={rows.length === 0 || exportBusy !== null}
              onClick={() => void handleSaveToDrive()}
              className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-[11px] font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-40 cursor-pointer"
            >
              {exportBusy === 'drive' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CloudUpload className="h-3.5 w-3.5" />}
              <span>Simpan Google Drive</span>
            </button>
          </div>
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* KPI Ringkasan 1 Semester */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-3.5">
          <p className="text-[10px] font-semibold uppercase text-slate-500">Total Siswa Aktif</p>
          <p className="mt-1 text-2xl font-extrabold text-navy-900">{rows.length}</p>
          <p className="text-[11px] text-slate-500">Kelas {className} · {recap?.totalClassDays || 0} hari tercatat</p>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5">
          <p className="text-[10px] font-semibold uppercase text-emerald-800">Total Hadir &amp; Persentase</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-900">
            {totals.H}
            <span className="ml-2 text-sm font-bold text-emerald-700">({avgPct}%)</span>
          </p>
          <p className="text-[11px] text-emerald-800">Terlambat Piket: {totals.T} catatan</p>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5">
          <p className="text-[10px] font-semibold uppercase text-amber-800">Sakit / Izin (1 Semester)</p>
          <p className="mt-1 text-2xl font-extrabold text-amber-900">
            {totals.S} <span className="text-sm font-semibold">S</span> · {totals.I}{' '}
            <span className="text-sm font-semibold">I</span>
          </p>
          <p className="text-[11px] text-amber-800">Otomatis dari input Guru Piket</p>
        </div>
        <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3.5">
          <p className="text-[10px] font-semibold uppercase text-rose-800">Alpa (Tanpa Keterangan)</p>
          <p className="mt-1 text-2xl font-extrabold text-rose-700">{totals.A}</p>
          <p className="text-[11px] text-rose-700">
            {totals.warningCount} siswa perlu perhatian (≥ 4 Alpa)
          </p>
        </div>
      </div>

      {/* Sub-tab & Filter */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'rekap' as const, label: `Rekap Total 1 Semester (${rows.length})`, icon: CheckCircle2 },
            { id: 'harian' as const, label: `Catatan Harian & Guru Piket (${recap?.dailyLogs.length || 0})`, icon: CalendarDays },
            { id: 'bulanan' as const, label: 'Ringkasan Per Bulan', icon: ClipboardList },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  subTab === t.id
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {subTab !== 'bulanan' && (
          <div className="flex flex-wrap items-center gap-2">
            {subTab === 'rekap' && (
              <label className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] font-semibold text-rose-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyWarning}
                  onChange={(e) => setOnlyWarning(e.target.checked)}
                  className="rounded border-rose-300"
                />
                <span>Perlu Perhatian Saja</span>
              </label>
            )}
            {subTab === 'harian' && (
              <>
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  aria-label="Filter tanggal"
                >
                  <option value="all">Semua Tanggal Semester</option>
                  {(recap?.recordedDates || []).map((d) => (
                    <option key={d} value={d}>
                      {formatDateId(d)}
                    </option>
                  ))}
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | 'S' | 'I' | 'A' | 'T' | 'H')}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  aria-label="Filter status kehadiran"
                >
                  <option value="all">Semua Status</option>
                  <option value="S">Sakit (S)</option>
                  <option value="I">Izin (I)</option>
                  <option value="A">Alpa (A)</option>
                  <option value="T">Terlambat (T)</option>
                  <option value="H">Hadir (H)</option>
                </select>
              </>
            )}
            <div className="relative w-52">
              <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari siswa..."
                className="w-full rounded-md border border-slate-300 pl-8 pr-2.5 py-1.5 text-xs"
              />
            </div>
          </div>
        )}
      </div>

      {/* Konten Tab */}
      {loading && !recap ? (
        <div className="rounded-lg border border-slate-200 bg-white p-10 text-center text-slate-500">
          Memuat data kehadiran kelas {className} dari Guru Piket...
        </div>
      ) : subTab === 'rekap' ? (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[780px] border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700">
                <th className="border-b border-slate-200 px-3 py-2 text-center w-10">No</th>
                <th className="border-b border-slate-200 px-3 py-2 text-left">Nama Siswa</th>
                <th className="border-b border-slate-200 px-3 py-2 text-center">NISN</th>
                <th className="border-b border-slate-200 px-2 py-2 text-center">H</th>
                <th className="border-b border-slate-200 px-2 py-2 text-center">S</th>
                <th className="border-b border-slate-200 px-2 py-2 text-center">I</th>
                <th className="border-b border-slate-200 px-2 py-2 text-center">A</th>
                <th className="border-b border-slate-200 px-2 py-2 text-center">T (Piket)</th>
                <th className="border-b border-slate-200 px-2 py-2 text-center">S+I+A</th>
                <th className="border-b border-slate-200 px-2 py-2 text-center">% Hadir</th>
                <th className="border-b border-slate-200 px-3 py-2 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={11} className="px-4 py-8 text-center text-slate-500">
                    {rows.length === 0
                      ? `Belum ada data siswa aktif di kelas ${className}.`
                      : 'Tidak ada siswa yang sesuai dengan filter.'}
                  </td>
                </tr>
              ) : (
                filteredRows.map((r, i) => {
                  const needsAttention = r.A >= 4;
                  const severe = r.A >= 8;
                  return (
                    <tr
                      key={r.student_id}
                      className={`border-b border-slate-100 ${
                        severe ? 'bg-rose-50/70' : needsAttention ? 'bg-amber-50/50' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="px-3 py-2 text-center text-slate-500">{i + 1}</td>
                      <td className="px-3 py-2 font-semibold text-navy-900">{r.full_name}</td>
                      <td className="px-3 py-2 text-center font-mono text-[11px] text-slate-600">
                        {r.nisn || '-'}
                      </td>
                      <td className="px-2 py-2 text-center font-semibold text-emerald-700">{r.H}</td>
                      <td className="px-2 py-2 text-center font-semibold text-sky-800">{r.S}</td>
                      <td className="px-2 py-2 text-center font-semibold text-amber-800">{r.I}</td>
                      <td className={`px-2 py-2 text-center font-bold ${r.A > 0 ? 'text-rose-700' : 'text-slate-400'}`}>
                        {r.A}
                      </td>
                      <td className="px-2 py-2 text-center font-semibold text-violet-800">
                        {r.total_terlambat}
                      </td>
                      <td className="px-2 py-2 text-center font-bold text-slate-800">{r.total_absen}</td>
                      <td className="px-2 py-2 text-center font-bold text-navy-900">
                        {r.recorded_days > 0 || (recap?.totalClassDays || 0) > 0 ? `${r.attendance_pct}%` : '-'}
                      </td>
                      <td className="px-3 py-2 text-center">
                        {severe ? (
                          <span className="inline-flex items-center gap-1 rounded border border-rose-300 bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800">
                            <AlertTriangle className="h-3 w-3" />
                            Pantau Ketat
                          </span>
                        ) : needsAttention ? (
                          <span className="inline-flex items-center gap-1 rounded border border-amber-300 bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                            <AlertTriangle className="h-3 w-3" />
                            Perhatian
                          </span>
                        ) : (
                          <span className="inline-flex rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                            Baik
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      ) : subTab === 'harian' ? (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[740px] border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700">
                <th className="border-b border-slate-200 px-3 py-2 text-left w-28">Tanggal</th>
                <th className="border-b border-slate-200 px-3 py-2 text-left">Nama Siswa</th>
                <th className="border-b border-slate-200 px-3 py-2 text-center w-28">Status</th>
                <th className="border-b border-slate-200 px-3 py-2 text-center w-32">Sumber</th>
                <th className="border-b border-slate-200 px-3 py-2 text-left">Keterangan / Petugas</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    Belum ada catatan ketidakhadiran atau keterlambatan dari Guru Piket pada filter ini.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => {
                  const meta = statusMeta(log.status);
                  return (
                    <tr key={log.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-3 py-2 whitespace-nowrap font-medium text-slate-700">
                        <div>{formatDateId(log.date)}</div>
                        {log.time && <div className="text-[10px] text-slate-500">{log.time} WIB</div>}
                      </td>
                      <td className="px-3 py-2 font-semibold text-navy-900">{log.full_name}</td>
                      <td className="px-3 py-2 text-center">
                        <span className={`inline-flex rounded border px-2 py-0.5 text-[10px] font-bold ${meta.cls}`}>
                          {log.status} — {meta.label}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-center">
                        <span
                          className={`inline-flex rounded border px-2 py-0.5 text-[10px] font-semibold ${
                            log.source === 'Guru Piket'
                              ? 'border-indigo-200 bg-indigo-50 text-indigo-900'
                              : 'border-slate-200 bg-slate-50 text-slate-700'
                          }`}
                        >
                          {log.source}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-slate-600">
                        {log.notes || '-'}
                        {log.teacher_name && (
                          <div className="text-[10px] text-slate-500">Guru Piket: {log.teacher_name}</div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[620px] border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700">
                <th className="border-b border-slate-200 px-3 py-2 text-left">Bulan</th>
                <th className="border-b border-slate-200 px-3 py-2 text-center">Hadir (H)</th>
                <th className="border-b border-slate-200 px-3 py-2 text-center">Sakit (S)</th>
                <th className="border-b border-slate-200 px-3 py-2 text-center">Izin (I)</th>
                <th className="border-b border-slate-200 px-3 py-2 text-center">Alpa (A)</th>
                <th className="border-b border-slate-200 px-3 py-2 text-center">Terlambat (T)</th>
                <th className="border-b border-slate-200 px-3 py-2 text-center">Terlambat Piket</th>
              </tr>
            </thead>
            <tbody>
              {(recap?.monthlyBreakdown || []).map((m) => (
                <tr key={m.month} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-3 py-2.5 font-semibold text-navy-900">{formatMonthLabel(m.month)}</td>
                  <td className="px-3 py-2.5 text-center font-semibold text-emerald-700">{m.H}</td>
                  <td className="px-3 py-2.5 text-center font-semibold text-sky-800">{m.S}</td>
                  <td className="px-3 py-2.5 text-center font-semibold text-amber-800">{m.I}</td>
                  <td className={`px-3 py-2.5 text-center font-bold ${m.A > 0 ? 'text-rose-700' : 'text-slate-400'}`}>
                    {m.A}
                  </td>
                  <td className="px-3 py-2.5 text-center font-semibold text-violet-800">{m.T}</td>
                  <td className="px-3 py-2.5 text-center font-semibold text-indigo-800">{m.latePiket}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
