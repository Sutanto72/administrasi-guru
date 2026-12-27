import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Loader2,
  RefreshCw,
  Save,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { exportRowsToExcel, exportTableToPdf } from '../../lib/tableExports';
import type { AuthUser, StudentRecord } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface NilaiKktpPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  selectedClass: string;
  selectedSubject: string;
  selectedSemester: 'Ganjil' | 'Genap';
  onOpenLogin: () => void;
}

const COMPONENTS = ['Tugas 1', 'Tugas 2', 'Ulangan Harian 1', 'Ulangan Harian 2', 'UTS', 'UAS', 'Proyek / Praktik'];

interface GradeRow {
  id: string;
  student_id: string;
  component_name: string;
  score: number;
  kktp?: number | null;
  is_published: boolean;
  notes?: string | null;
}

export function NilaiKktpPanel({
  user,
  dbConnected,
  selectedClass,
  selectedSubject,
  selectedSemester,
  onOpenLogin,
}: NilaiKktpPanelProps) {
  const [componentName, setComponentName] = useState(COMPONENTS[0]);
  const [kktp, setKktp] = useState(75);
  const [publishOnSave, setPublishOnSave] = useState(false);

  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [scores, setScores] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [currentlyPublished, setCurrentlyPublished] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'warning' | 'info'; message: string } | null>(null);

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));

  const loadData = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoading(true);
    setNotice(null);
    try {
      const [sRes, gRes] = await Promise.all([
        apiFetch<{ data: StudentRecord[] }>(`/api/students?className=${encodeURIComponent(selectedClass)}`),
        apiFetch<{ data: GradeRow[] }>(
          `/api/grades?className=${encodeURIComponent(selectedClass)}&subject=${encodeURIComponent(selectedSubject)}&semester=${encodeURIComponent(selectedSemester)}&component=${encodeURIComponent(componentName)}`,
        ),
      ]);
      const studentList = sRes.data || [];
      setStudents(studentList);
      const nextScores: Record<string, string> = {};
      const nextNotes: Record<string, string> = {};
      let anyPublished = false;
      for (const g of gRes.data || []) {
        nextScores[g.student_id] = String(g.score);
        if (g.notes) nextNotes[g.student_id] = g.notes;
        if (typeof g.kktp === 'number') setKktp(g.kktp);
        if (g.is_published) anyPublished = true;
      }
      setScores(nextScores);
      setNotes(nextNotes);
      setCurrentlyPublished(anyPublished);
      setPublishOnSave(anyPublished);
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memuat data nilai.' });
    } finally {
      setLoading(false);
    }
  }, [dbConnected, isStaff, selectedClass, selectedSubject, selectedSemester, componentName]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const stats = useMemo(() => {
    const nums = students
      .map((s) => scores[s.id])
      .filter((v) => v !== undefined && v.trim() !== '')
      .map(Number)
      .filter((n) => !Number.isNaN(n) && n >= 0 && n <= 100);
    if (nums.length === 0) {
      return { filled: 0, avg: 0, high: 0, low: 0, tuntas: 0, remedial: 0, tuntasPct: 0 };
    }
    const avg = Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 10) / 10;
    const high = Math.max(...nums);
    const low = Math.min(...nums);
    const tuntas = nums.filter((n) => n >= kktp).length;
    const remedial = nums.length - tuntas;
    return {
      filled: nums.length,
      avg,
      high,
      low,
      tuntas,
      remedial,
      tuntasPct: Math.round((tuntas / nums.length) * 100),
    };
  }, [students, scores, kktp]);

  async function handleSaveGrades() {
    const entries = students
      .map((s) => {
        const raw = scores[s.id]?.trim();
        if (raw === undefined || raw === '') return null;
        const num = Number(raw);
        if (Number.isNaN(num) || num < 0 || num > 100) return null;
        return {
          student_id: s.id,
          score: num,
          notes: notes[s.id]?.trim() || null,
        };
      })
      .filter((e): e is { student_id: string; score: number; notes: string | null } => e !== null);

    if (entries.length === 0) {
      setNotice({ variant: 'warning', message: 'Isi minimal satu nilai siswa (0–100) sebelum menyimpan.' });
      return;
    }

    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/grades/bulk', {
        method: 'POST',
        body: JSON.stringify({
          class_name: selectedClass,
          subject_name: selectedSubject,
          semester_name: selectedSemester,
          component_name: componentName,
          kktp,
          is_published: publishOnSave,
          entries,
        }),
      });
      setCurrentlyPublished(publishOnSave);
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan daftar nilai.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleTogglePublish() {
    const nextVal = !currentlyPublished;
    try {
      const res = await apiFetch<{ message: string }>('/api/grades/publish', {
        method: 'PATCH',
        body: JSON.stringify({
          class_name: selectedClass,
          subject_name: selectedSubject,
          semester_name: selectedSemester,
          component_name: componentName,
          is_published: nextVal,
        }),
      });
      setCurrentlyPublished(nextVal);
      setPublishOnSave(nextVal);
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal mengubah status publikasi.' });
    }
  }

  function handleExportExcel() {
    if (students.length === 0) return;
    exportRowsToExcel(
      `nilai_${selectedClass}_${componentName.replace(/\s+/g, '_')}.xlsx`,
      selectedClass,
      students.map((s, i) => {
        const raw = scores[s.id]?.trim();
        const num = raw !== undefined && raw !== '' ? Number(raw) : null;
        const status = num === null || Number.isNaN(num) ? '-' : num >= kktp ? 'Tuntas (Pengayaan)' : 'Remedial';
        return {
          No: i + 1,
          Nama: s.full_name,
          NISN: s.nisn,
          Kelas: selectedClass,
          Mapel: selectedSubject,
          Komponen: componentName,
          Nilai: num ?? '',
          KKTP: kktp,
          Status: status,
          Catatan: notes[s.id] || '',
        };
      }),
    );
  }

  function handleExportPdf() {
    if (students.length === 0) return;
    exportTableToPdf({
      filename: `nilai_${selectedClass}_${componentName.replace(/\s+/g, '_')}.pdf`,
      title: `DAFTAR NILAI & ANALISIS KKTP — ${selectedSubject.toUpperCase()}`,
      subtitle: `Kelas ${selectedClass} · Semester ${selectedSemester} · Komponen: ${componentName} · KKTP: ${kktp}`,
      head: ['No', 'Nama Siswa', 'NISN', 'Nilai', 'KKTP', 'Status KKTP', 'Catatan'],
      body: students.map((s, i) => {
        const raw = scores[s.id]?.trim();
        const num = raw !== undefined && raw !== '' ? Number(raw) : null;
        const status = num === null || Number.isNaN(num) ? '-' : num >= kktp ? 'Tuntas' : 'Remedial';
        return [i + 1, s.full_name, s.nisn, num ?? '-', kktp, status, notes[s.id] || ''];
      }),
      footerNote: `Rata-rata: ${stats.avg} | Tertinggi: ${stats.high} | Terendah: ${stats.low} | Ketuntasan: ${stats.tuntasPct}% (${stats.tuntas} Tuntas, ${stats.remedial} Remedial).`,
    });
  }

  if (!isStaff) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-3 text-center">
        <Award className="mx-auto h-8 w-8 text-navy-900" />
        <h3 className="text-base font-bold text-navy-900">Input Nilai & Analisis KKTP Khusus Guru</h3>
        <p className="text-xs text-slate-600 max-w-md mx-auto">
          Masuk sebagai guru mata pelajaran untuk menginput nilai, memantau ketuntasan siswa, dan menerbitkannya ke Ruang Murid.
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
      <div className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Komponen Penilaian</label>
          <select
            value={componentName}
            onChange={(e) => setComponentName(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
          >
            {COMPONENTS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Batas Ketuntasan (KKTP)</label>
          <input
            type="number"
            min={0}
            max={100}
            value={kktp}
            onChange={(e) => setKktp(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
            className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-mono"
          />
        </div>
        <div className="flex items-end">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer pb-1.5">
            <input
              type="checkbox"
              checked={publishOnSave}
              onChange={(e) => setPublishOnSave(e.target.checked)}
              className="rounded border-slate-300"
            />
            <span>Terbitkan ke Ruang Murid saat simpan</span>
          </label>
        </div>
        <div className="flex items-end justify-end gap-2">
          <button
            type="button"
            onClick={() => void handleTogglePublish()}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              currentlyPublished
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {currentlyPublished ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span>{currentlyPublished ? 'Sudah Terbit' : 'Mode Draft'}</span>
          </button>
        </div>
      </div>

      {/* Ringkasan Analisis KKTP */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-medium text-slate-500">Rata-rata Kelas</p>
          <p className="mt-1 text-2xl font-bold text-navy-900 tabular-nums">{stats.avg}</p>
          <p className="text-[11px] text-slate-500">Terisi: {stats.filled} / {students.length} siswa</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-medium text-slate-500">Ketuntasan KKTP ({kktp})</p>
          <p className="mt-1 text-2xl font-bold text-emerald-700 tabular-nums">{stats.tuntasPct}%</p>
          <p className="text-[11px] text-slate-500">{stats.tuntas} siswa tuntas</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-medium text-slate-500">Perlu Remedial</p>
          <p className="mt-1 text-2xl font-bold text-amber-700 tabular-nums">{stats.remedial}</p>
          <p className="text-[11px] text-slate-500">Nilai di bawah {kktp}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-medium text-slate-500">Rentang Nilai</p>
          <p className="mt-1 text-2xl font-bold text-navy-900 tabular-nums">
            {stats.filled > 0 ? `${stats.low} – ${stats.high}` : '-'}
          </p>
          <p className="text-[11px] text-slate-500">Terendah – Tertinggi</p>
        </div>
      </div>

      {!dbConnected && (
        <NoticeBanner variant="warning" message="Hubungkan database Supabase di menu Database untuk menyimpan daftar nilai." />
      )}
      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Nilai {selectedSubject} — Kelas {selectedClass} ({componentName})
            </h3>
            <p className="text-xs text-slate-500">Murid hanya dapat melihat nilainya sendiri jika status sudah diterbitkan.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void loadData()}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Muat Ulang</span>
            </button>
            <button
              type="button"
              onClick={handleExportExcel}
              disabled={students.length === 0}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-700" />
              <span>Excel</span>
            </button>
            <button
              type="button"
              onClick={handleExportPdf}
              disabled={students.length === 0}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>PDF</span>
            </button>
            <button
              type="button"
              onClick={() => void handleSaveGrades()}
              disabled={saving || students.length === 0}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Simpan Nilai</span>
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
                <th className="px-4 py-2.5 w-28">Nilai (0–100)</th>
                <th className="px-4 py-2.5">Status KKTP</th>
                <th className="px-4 py-2.5">Catatan Guru</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-500">Memuat daftar nilai...</td></tr>
              ) : students.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-500">Belum ada data siswa aktif di kelas {selectedClass}.</td></tr>
              ) : (
                students.map((s, idx) => {
                  const raw = scores[s.id]?.trim();
                  const num = raw !== undefined && raw !== '' ? Number(raw) : null;
                  const valid = num !== null && !Number.isNaN(num) && num >= 0 && num <= 100;
                  const tuntas = valid && num >= kktp;
                  return (
                    <tr key={s.id}>
                      <td className="px-4 py-2.5 text-slate-500 tabular-nums">{idx + 1}</td>
                      <td className="px-4 py-2.5 font-medium text-navy-900">{s.full_name}</td>
                      <td className="px-4 py-2.5 font-mono text-slate-500">{s.nisn}</td>
                      <td className="px-4 py-2.5">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          step="0.5"
                          value={scores[s.id] ?? ''}
                          onChange={(e) => setScores((prev) => ({ ...prev, [s.id]: e.target.value }))}
                          placeholder="—"
                          className="w-24 rounded border border-slate-300 px-2 py-1 text-xs font-mono"
                        />
                      </td>
                      <td className="px-4 py-2.5 font-semibold">
                        {!valid ? (
                          <span className="text-slate-400">Belum diisi</span>
                        ) : tuntas ? (
                          <span className="text-emerald-700">Tuntas / Pengayaan</span>
                        ) : (
                          <span className="text-amber-700">Perlu Remedial</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5">
                        <input
                          value={notes[s.id] ?? ''}
                          onChange={(e) => setNotes((prev) => ({ ...prev, [s.id]: e.target.value }))}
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
    </div>
  );
}
