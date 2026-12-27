import { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  CalendarCheck,
  Download,
  FileSpreadsheet,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Trash2,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { SCHOOL_IDENTITY } from '../../lib/constants';
import { MENU_THEMES } from '../../lib/menuColors';
import { exportRowsToExcel, exportTableToPdf } from '../../lib/tableExports';
import type { AuthUser, StudentRecord } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface AbsensiJurnalPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  selectedClass: string;
  selectedSubject: string;
  selectedSemester: 'Ganjil' | 'Genap';
  onOpenLogin: () => void;
  onOpenSetup?: () => void;
}

type SubTab = 'absensi' | 'jurnal' | 'rekap';
type AttStatus = 'H' | 'S' | 'I' | 'A' | 'T';

interface JournalRow {
  id: string;
  journal_date: string;
  lesson_period: string;
  class_name: string;
  subject_name: string;
  topic: string;
  learning_summary: string;
  present_count: number;
  sick_count: number;
  permit_count: number;
  alpha_count: number;
  notes?: string | null;
  created_by?: string | null;
  created_by_name?: string | null;
}

interface RecapRow {
  student_id: string;
  full_name: string;
  nisn: string;
  class_name: string;
  H: number;
  S: number;
  I: number;
  A: number;
  T: number;
  total_days: number;
  attendance_pct: number;
}

const STATUS_LABEL: Record<AttStatus, string> = {
  H: 'Hadir',
  S: 'Sakit',
  I: 'Izin',
  A: 'Alpa',
  T: 'Terlambat',
};

const STATUS_ACTIVE_CLASS: Record<AttStatus, string> = {
  H: 'bg-emerald-700 text-white border-emerald-700',
  S: 'bg-amber-600 text-white border-amber-600',
  I: 'bg-sky-700 text-white border-sky-700',
  A: 'bg-red-700 text-white border-red-700',
  T: 'bg-violet-700 text-white border-violet-700',
};

export function AbsensiJurnalPanel({
  user,
  dbConnected,
  selectedClass,
  selectedSubject,
  selectedSemester,
  onOpenLogin,
  onOpenSetup,
}: AbsensiJurnalPanelProps) {
  const [subTab, setSubTab] = useState<SubTab>('absensi');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [month, setMonth] = useState(() => new Date().toISOString().slice(0, 7));

  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [statusMap, setStatusMap] = useState<Record<string, AttStatus>>({});
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [savingAtt, setSavingAtt] = useState(false);

  const [journals, setJournals] = useState<JournalRow[]>([]);
  const [loadingJournals, setLoadingJournals] = useState(false);
  const [savingJournal, setSavingJournal] = useState(false);
  const [lessonPeriod, setLessonPeriod] = useState('1–2');
  const [topic, setTopic] = useState('');
  const [summary, setSummary] = useState('');
  const [journalNotes, setJournalNotes] = useState('');
  const [migrationMissing, setMigrationMissing] = useState(false);

  const [recap, setRecap] = useState<RecapRow[]>([]);
  const [loadingRecap, setLoadingRecap] = useState(false);

  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'warning' | 'info'; message: string } | null>(null);

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));

  const loadAttendanceClass = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoadingStudents(true);
    setNotice(null);
    try {
      const [sRes, aRes] = await Promise.all([
        apiFetch<{ data: StudentRecord[] }>(`/api/students?className=${encodeURIComponent(selectedClass)}`),
        apiFetch<{ data: Array<{ student_id: string; status: AttStatus; notes?: string | null }> }>(
          `/api/attendance/daily?date=${encodeURIComponent(date)}&className=${encodeURIComponent(selectedClass)}`,
        ),
      ]);
      const list = sRes.data || [];
      setStudents(list);
      const nextStatus: Record<string, AttStatus> = {};
      const nextNotes: Record<string, string> = {};
      for (const s of list) {
        nextStatus[s.id] = 'H';
      }
      for (const row of aRes.data || []) {
        nextStatus[row.student_id] = row.status;
        if (row.notes) nextNotes[row.student_id] = row.notes;
      }
      setStatusMap(nextStatus);
      setNotesMap(nextNotes);
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memuat daftar siswa kelas.' });
    } finally {
      setLoadingStudents(false);
    }
  }, [dbConnected, isStaff, selectedClass, date]);

  const loadJournals = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoadingJournals(true);
    setMigrationMissing(false);
    try {
      const res = await apiFetch<{ data: JournalRow[] }>(
        `/api/teaching-journals?className=${encodeURIComponent(selectedClass)}&subject=${encodeURIComponent(selectedSubject)}`,
      );
      setJournals(res.data || []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat jurnal mengajar.';
      if (msg.includes('005')) setMigrationMissing(true);
      setNotice({ variant: 'warning', message: msg });
    } finally {
      setLoadingJournals(false);
    }
  }, [dbConnected, isStaff, selectedClass, selectedSubject]);

  const loadRecap = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoadingRecap(true);
    try {
      const res = await apiFetch<{ data: RecapRow[] }>(
        `/api/attendance/monthly-recap?className=${encodeURIComponent(selectedClass)}&month=${encodeURIComponent(month)}`,
      );
      setRecap(res.data || []);
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memuat rekap bulanan.' });
    } finally {
      setLoadingRecap(false);
    }
  }, [dbConnected, isStaff, selectedClass, month]);

  useEffect(() => {
    if (subTab === 'absensi') void loadAttendanceClass();
    if (subTab === 'jurnal') void loadJournals();
    if (subTab === 'rekap') void loadRecap();
  }, [subTab, loadAttendanceClass, loadJournals, loadRecap]);

  function markAllPresent() {
    const next: Record<string, AttStatus> = {};
    for (const s of students) next[s.id] = 'H';
    setStatusMap(next);
  }

  async function handleSaveBulkAttendance() {
    if (students.length === 0) return;
    setSavingAtt(true);
    setNotice(null);
    try {
      const records = students.map((s) => ({
        student_id: s.id,
        status: statusMap[s.id] || 'H',
        notes: notesMap[s.id] || '',
      }));
      const res = await apiFetch<{ message: string; alerts?: string[] }>('/api/attendance/daily/bulk', {
        method: 'POST',
        body: JSON.stringify({ attendance_date: date, records }),
      });
      setNotice({
        variant: res.alerts && res.alerts.length > 0 ? 'warning' : 'success',
        message: res.message,
      });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan absensi.' });
    } finally {
      setSavingAtt(false);
    }
  }

  async function handleSaveJournal(e: React.FormEvent) {
    e.preventDefault();
    if (!topic.trim() || !summary.trim()) {
      setNotice({ variant: 'warning', message: 'Isi materi dan ringkasan pembelajaran terlebih dahulu.' });
      return;
    }
    setSavingJournal(true);
    setNotice(null);
    const counts = { H: 0, S: 0, I: 0, A: 0 };
    for (const s of students) {
      const st = statusMap[s.id] || 'H';
      if (st === 'H' || st === 'T') counts.H += 1;
      else if (st === 'S') counts.S += 1;
      else if (st === 'I') counts.I += 1;
      else if (st === 'A') counts.A += 1;
    }
    try {
      const res = await apiFetch<{ message: string }>('/api/teaching-journals', {
        method: 'POST',
        body: JSON.stringify({
          journal_date: date,
          lesson_period: lessonPeriod,
          class_name: selectedClass,
          subject_name: selectedSubject,
          semester_name: selectedSemester,
          topic: topic.trim(),
          learning_summary: summary.trim(),
          present_count: counts.H,
          sick_count: counts.S,
          permit_count: counts.I,
          alpha_count: counts.A,
          notes: journalNotes.trim() || null,
        }),
      });
      setTopic('');
      setSummary('');
      setJournalNotes('');
      setNotice({ variant: 'success', message: res.message });
      await loadJournals();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan jurnal mengajar.';
      if (msg.includes('005')) setMigrationMissing(true);
      setNotice({ variant: 'error', message: msg });
    } finally {
      setSavingJournal(false);
    }
  }

  async function handleDeleteJournal(id: string) {
    try {
      const res = await apiFetch<{ message: string }>(`/api/teaching-journals/${id}`, { method: 'DELETE' });
      setNotice({ variant: 'success', message: res.message });
      setJournals((prev) => prev.filter((j) => j.id !== id));
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus jurnal.' });
    }
  }

  function handleExportRecapExcel() {
    if (recap.length === 0) return;
    exportRowsToExcel(
      `rekap_absensi_${selectedClass}_${month}.xlsx`,
      `Absensi ${selectedClass}`,
      recap.map((r, i) => ({
        No: i + 1,
        Nama: r.full_name,
        NISN: r.nisn,
        Kelas: r.class_name,
        Hadir: r.H,
        Sakit: r.S,
        Izin: r.I,
        Alpa: r.A,
        Terlambat: r.T,
        'Total Hari': r.total_days,
        'Persentase (%)': r.attendance_pct,
      })),
    );
  }

  function handleExportRecapPdf() {
    if (recap.length === 0) return;
    exportTableToPdf({
      filename: `rekap_absensi_${selectedClass}_${month}.pdf`,
      title: `REKAP KEHADIRAN SISWA KELAS ${selectedClass}`,
      subtitle: `Bulan: ${month} · Tahun Ajaran ${SCHOOL_IDENTITY.defaultAcademicYear}`,
      head: ['No', 'Nama Siswa', 'NISN', 'H', 'S', 'I', 'A', 'T', 'Total', '% Hadir'],
      body: recap.map((r, i) => [i + 1, r.full_name, r.nisn, r.H, r.S, r.I, r.A, r.T, r.total_days, `${r.attendance_pct}%`]),
      footerNote: 'Keterangan: H = Hadir, S = Sakit, I = Izin, A = Alpa, T = Terlambat.',
    });
  }

  function handleExportJournalExcel() {
    if (journals.length === 0) return;
    exportRowsToExcel(
      `jurnal_mengajar_${selectedClass}_${selectedSubject.slice(0, 15)}.xlsx`,
      'Jurnal Mengajar',
      journals.map((j, i) => ({
        No: i + 1,
        Tanggal: j.journal_date,
        Jam: j.lesson_period,
        Kelas: j.class_name,
        'Mata Pelajaran': j.subject_name,
        Materi: j.topic,
        'Ringkasan Kegiatan': j.learning_summary,
        Hadir: j.present_count,
        Sakit: j.sick_count,
        Izin: j.permit_count,
        Alpa: j.alpha_count,
        Guru: j.created_by_name || '',
      })),
    );
  }

  if (!isStaff) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-3 text-center">
        <CalendarCheck className="mx-auto h-8 w-8 text-navy-900" />
        <h3 className="text-base font-bold text-navy-900">Absensi & Jurnal Mengajar Khusus Guru</h3>
        <p className="text-xs text-slate-600 max-w-md mx-auto">
          Masuk dengan akun guru atau staf sekolah untuk mencatat kehadiran harian, mengisi jurnal mengajar, dan mengunduh rekap bulanan.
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

  const countSummary = students.reduce(
    (acc, s) => {
      const st = statusMap[s.id] || 'H';
      acc[st] += 1;
      return acc;
    },
    { H: 0, S: 0, I: 0, A: 0, T: 0 } as Record<AttStatus, number>,
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'absensi' as const, label: 'Absensi Harian Kelas', theme: MENU_THEMES.emerald },
            { id: 'jurnal' as const, label: 'Jurnal Mengajar', theme: MENU_THEMES.blue },
            { id: 'rekap' as const, label: 'Rekap Bulanan', theme: MENU_THEMES.violet },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSubTab(item.id);
                setNotice(null);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                subTab === item.id ? item.theme.active : item.theme.inactive
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {subTab === 'rekap' ? (
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-600">
              <span>Bulan:</span>
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </label>
          ) : (
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-600">
              <span>Tanggal:</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </label>
          )}
        </div>
      </div>

      {!dbConnected && (
        <NoticeBanner
          variant="warning"
          message="Database Supabase belum terhubung. Hubungkan terlebih dahulu di menu Database untuk menyimpan absensi dan jurnal mengajar."
        />
      )}
      {migrationMissing && (
        <NoticeBanner
          variant="warning"
          title="Perlu Menjalankan Migrasi SQL 005"
          message="Untuk menyimpan Jurnal Mengajar Harian, unduh lalu jalankan file 005_operasional_harian.sql di Supabase SQL Editor."
          action={
            onOpenSetup ? (
              <button
                type="button"
                onClick={onOpenSetup}
                className="rounded-md border border-current/30 bg-white px-3 py-1 text-xs font-semibold text-slate-900 cursor-pointer"
              >
                Buka Migrasi SQL
              </button>
            ) : undefined
          }
        />
      )}
      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {subTab === 'absensi' && (
        <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
            <div>
              <h3 className="text-base font-semibold text-navy-900">
                Presensi Kelas {selectedClass} — {date}
              </h3>
              <p className="text-xs text-slate-500">
                Hadir: {countSummary.H} · Sakit: {countSummary.S} · Izin: {countSummary.I} · Alpa: {countSummary.A} · Terlambat: {countSummary.T}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void loadAttendanceClass()}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingStudents ? 'animate-spin' : ''}`} />
                <span>Muat Ulang</span>
              </button>
              <button
                type="button"
                onClick={markAllPresent}
                disabled={students.length === 0}
                className="rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 cursor-pointer"
              >
                Semua Hadir
              </button>
              <button
                type="button"
                onClick={() => void handleSaveBulkAttendance()}
                disabled={savingAtt || students.length === 0}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                {savingAtt ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                <span>Simpan Absensi</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-2.5 w-10">No</th>
                  <th className="px-4 py-2.5">Nama Siswa</th>
                  <th className="px-4 py-2.5">NISN</th>
                  <th className="px-4 py-2.5">Status Kehadiran</th>
                  <th className="px-4 py-2.5">Catatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loadingStudents ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      Memuat daftar siswa kelas {selectedClass}...
                    </td>
                  </tr>
                ) : students.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      Belum ada data siswa aktif untuk kelas {selectedClass}. Impor data siswa di menu Tata Usaha.
                    </td>
                  </tr>
                ) : (
                  students.map((s, idx) => {
                    const current = statusMap[s.id] || 'H';
                    return (
                      <tr key={s.id}>
                        <td className="px-4 py-2.5 text-slate-500 tabular-nums">{idx + 1}</td>
                        <td className="px-4 py-2.5 font-medium text-navy-900">{s.full_name}</td>
                        <td className="px-4 py-2.5 font-mono text-slate-500">{s.nisn}</td>
                        <td className="px-4 py-2.5">
                          <div className="flex flex-wrap gap-1">
                            {(['H', 'S', 'I', 'A', 'T'] as AttStatus[]).map((code) => (
                              <button
                                key={code}
                                type="button"
                                title={STATUS_LABEL[code]}
                                onClick={() => setStatusMap((prev) => ({ ...prev, [s.id]: code }))}
                                className={`rounded border px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                                  current === code
                                    ? STATUS_ACTIVE_CLASS[code]
                                    : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                {code}
                              </button>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-2.5">
                          <input
                            value={notesMap[s.id] || ''}
                            onChange={(e) => setNotesMap((prev) => ({ ...prev, [s.id]: e.target.value }))}
                            placeholder="Opsional..."
                            className="w-full min-w-[140px] rounded border border-slate-200 px-2 py-1 text-xs"
                          />
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'jurnal' && (
        <div className="space-y-4">
          <form onSubmit={handleSaveJournal} className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center gap-2 text-navy-900">
              <BookOpen className="h-4 w-4 text-gold-500" />
              <h3 className="text-base font-semibold">
                Tambah Jurnal Mengajar — {selectedSubject} ({selectedClass})
              </h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Jam Ke-</label>
                <input
                  value={lessonPeriod}
                  onChange={(e) => setLessonPeriod(e.target.value)}
                  placeholder="Contoh: 1–2"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-600">Materi / Topik Pembelajaran</label>
                <input
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Contoh: Teks Laporan Hasil Observasi — Struktur & Kaidah"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                  required
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Ringkasan Kegiatan & Metode Belajar</label>
              <textarea
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Tuliskan alur pembelajaran, diskusi kelompok, atau latihan soal yang dilaksanakan..."
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Catatan / Tindak Lanjut (Opsional)</label>
              <input
                value={journalNotes}
                onChange={(e) => setJournalNotes(e.target.value)}
                placeholder="Contoh: 3 siswa perlu bimbingan tambahan pada pertemuan berikutnya"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] text-slate-500">
                Rekap hadir otomatis mengikuti status tab Absensi Harian jika sudah dimuat (H:{countSummary.H + countSummary.T}, S:{countSummary.S}, I:{countSummary.I}, A:{countSummary.A}).
              </p>
              <button
                type="submit"
                disabled={savingJournal}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                {savingJournal ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
                <span>Simpan Jurnal</span>
              </button>
            </div>
          </form>

          <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3">
              <h4 className="text-sm font-semibold text-navy-900">Riwayat Jurnal ({journals.length})</h4>
              <button
                type="button"
                onClick={handleExportJournalExcel}
                disabled={journals.length === 0}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
              >
                <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-700" />
                <span>Ekspor Excel</span>
              </button>
            </div>
            {loadingJournals ? (
              <p className="p-6 text-center text-xs text-slate-500">Memuat jurnal mengajar...</p>
            ) : journals.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-500">
                Belum ada catatan jurnal mengajar untuk {selectedSubject} di kelas {selectedClass}.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {journals.map((j) => {
                  const canDelete =
                    j.created_by === user?.id ||
                    user?.roles.some((r) => r === 'admin_sekolah' || r === 'waka_kurikulum');
                  return (
                    <div key={j.id} className="p-4 space-y-1.5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-navy-900">{j.topic}</p>
                          <p className="text-[11px] text-slate-500">
                            {j.journal_date} · Jam {j.lesson_period} · {j.class_name} · {j.created_by_name || 'Guru'} · H:{j.present_count} S:{j.sick_count} I:{j.permit_count} A:{j.alpha_count}
                          </p>
                        </div>
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => void handleDeleteJournal(j.id)}
                            className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Hapus</span>
                          </button>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-wrap">{j.learning_summary}</p>
                      {j.notes && <p className="text-[11px] text-slate-500">Catatan: {j.notes}</p>}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {subTab === 'rekap' && (
        <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
            <div>
              <h3 className="text-base font-semibold text-navy-900">
                Rekap Bulanan Kelas {selectedClass} ({month})
              </h3>
              <p className="text-xs text-slate-500">Ringkasan otomatis siap cetak untuk laporan bulanan & supervisi.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExportRecapExcel}
                disabled={recap.length === 0}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
              >
                <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-700" />
                <span>Excel</span>
              </button>
              <button
                type="button"
                onClick={handleExportRecapPdf}
                disabled={recap.length === 0}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF Kop Resmi</span>
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-2.5">No</th>
                  <th className="px-4 py-2.5">Nama Siswa</th>
                  <th className="px-4 py-2.5">NISN</th>
                  <th className="px-4 py-2.5 text-right">H</th>
                  <th className="px-4 py-2.5 text-right">S</th>
                  <th className="px-4 py-2.5 text-right">I</th>
                  <th className="px-4 py-2.5 text-right">A</th>
                  <th className="px-4 py-2.5 text-right">T</th>
                  <th className="px-4 py-2.5 text-right">Total</th>
                  <th className="px-4 py-2.5 text-right">% Hadir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {loadingRecap ? (
                  <tr><td colSpan={10} className="px-4 py-8 text-center text-slate-500">Menghitung rekap bulanan...</td></tr>
                ) : recap.length === 0 ? (
                  <tr><td colSpan={10} className="px-4 py-8 text-center text-slate-500">Belum ada data siswa di kelas {selectedClass}.</td></tr>
                ) : (
                  recap.map((r, i) => (
                    <tr key={r.student_id}>
                      <td className="px-4 py-2.5 text-slate-500">{i + 1}</td>
                      <td className="px-4 py-2.5 font-medium text-navy-900">{r.full_name}</td>
                      <td className="px-4 py-2.5 font-mono text-slate-500">{r.nisn}</td>
                      <td className="px-4 py-2.5 text-right font-semibold text-emerald-700">{r.H}</td>
                      <td className="px-4 py-2.5 text-right text-amber-700">{r.S}</td>
                      <td className="px-4 py-2.5 text-right text-sky-700">{r.I}</td>
                      <td className={`px-4 py-2.5 text-right font-semibold ${r.A > 7 ? 'text-red-700' : 'text-slate-700'}`}>{r.A}</td>
                      <td className="px-4 py-2.5 text-right text-violet-700">{r.T}</td>
                      <td className="px-4 py-2.5 text-right text-slate-500">{r.total_days}</td>
                      <td className="px-4 py-2.5 text-right font-bold text-navy-900">{r.attendance_pct}%</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
