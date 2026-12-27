import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  Download,
  FileSpreadsheet,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { TATIB_2026_RULES } from '../../lib/tatib2026';
import { exportRowsToExcel } from '../../lib/tableExports';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { PembinaanMatrixCard } from './PembinaanMatrixCard';

export interface DisciplineRuleRow {
  id: string;
  code?: string | null;
  category: 'Pelanggaran' | 'Prestasi';
  rule_group?: string | null;
  title: string;
  description?: string | null;
  points: number;
  handling_note?: string | null;
}

interface TataTertibPanelProps {
  mode: 'manage' | 'student';
  user: AuthUser | null;
  dbConnected: boolean;
  onOpenSetup?: () => void;
}

type DraftImportRule = Omit<DisciplineRuleRow, 'id'>;

function parseCategory(raw: string): 'Pelanggaran' | 'Prestasi' {
  const s = raw.trim().toLowerCase();
  if (s.includes('prestasi') || s.includes('penghargaan') || s.includes('positif')) {
    return 'Prestasi';
  }
  return 'Pelanggaran';
}

export function TataTertibPanel({ mode, user, dbConnected, onOpenSetup }: TataTertibPanelProps) {
  const [rules, setRules] = useState<DisciplineRuleRow[]>([]);
  const [filterCat, setFilterCat] = useState<'' | 'Pelanggaran' | 'Prestasi'>('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [migrationMissing, setMigrationMissing] = useState(false);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  // Form tambah manual
  const [code, setCode] = useState('');
  const [category, setCategory] = useState<'Pelanggaran' | 'Prestasi'>('Pelanggaran');
  const [ruleGroup, setRuleGroup] = useState('Disiplin');
  const [title, setTitle] = useState('');
  const [points, setPoints] = useState(10);
  const [handlingNote, setHandlingNote] = useState('');

  // Impor Excel
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [previewRows, setPreviewRows] = useState<DraftImportRule[]>([]);

  const canManage =
    mode === 'manage' &&
    Boolean(user && user.roles.some((r) => ['tata_usaha', 'waka_kesiswaan', 'kepala_sekolah', 'admin_sekolah'].includes(r)));

  const loadRules = useCallback(async () => {
    if (!dbConnected) return;
    setLoading(true);
    try {
      const res = await apiFetch<{ data: DisciplineRuleRow[] }>('/api/discipline-rules');
      setRules(res.data || []);
      setMigrationMissing(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat tata tertib siswa.';
      if (msg.includes('007')) setMigrationMissing(true);
      else setNotice({ variant: 'error', message: msg });
    } finally {
      setLoading(false);
    }
  }, [dbConnected]);

  useEffect(() => {
    void loadRules();
  }, [loadRules]);

  const filtered = useMemo(() => {
    return rules.filter((r) => {
      if (filterCat && r.category !== filterCat) return false;
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        (r.code || '').toLowerCase().includes(q) ||
        (r.rule_group || '').toLowerCase().includes(q) ||
        (r.handling_note || '').toLowerCase().includes(q)
      );
    });
  }, [rules, filterCat, search]);

  function handleDownloadTemplate() {
    const sample = [
      {
        Kode: 'P-01',
        Kategori: 'Pelanggaran',
        Kelompok: 'Kehadiran',
        Uraian: 'Terlambat hadir lebih dari 15 menit tanpa keterangan',
        Poin: 5,
        Penanganan: 'Pembinaan lisan & dicatat Guru Piket',
      },
      {
        Kode: 'P-02',
        Kategori: 'Pelanggaran',
        Kelompok: 'Seragam',
        Uraian: 'Tidak memakai atribut seragam lengkap sesuai ketentuan',
        Poin: 5,
        Penanganan: 'Teguran dan pembinaan Wali Kelas',
      },
      {
        Kode: 'P-03',
        Kategori: 'Pelanggaran',
        Kelompok: 'Sikap',
        Uraian: 'Membolos saat jam pelajaran berlangsung',
        Poin: 20,
        Penanganan: 'Surat perjanjian siswa & pemberitahuan Wali Kelas/BK',
      },
      {
        Kode: 'R-01',
        Kategori: 'Prestasi',
        Kelompok: 'Akademik',
        Uraian: 'Juara lomba akademik / OSN tingkat Kabupaten atau Provinsi',
        Poin: 50,
        Penanganan: 'Apresiasi & piagam penghargaan sekolah',
      },
      {
        Kode: 'R-02',
        Kategori: 'Prestasi',
        Kelompok: 'Karakter',
        Uraian: 'Siswa teladan / aktif kegiatan OSIS & ekstrakurikuler',
        Poin: 20,
        Penanganan: 'Apresiasi Wali Kelas & Waka Kesiswaan',
      },
    ];
    exportRowsToExcel('Template_Tata_Tertib_dan_Poin_SMAN2BB.xlsx', 'Tata Tertib', sample);
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setNotice(null);
    try {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: 'array' });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: '' });

      const parsed: DraftImportRule[] = [];
      for (const row of rawRows) {
        const lower = Object.fromEntries(
          Object.entries(row).map(([k, v]) => [k.trim().toLowerCase(), String(v ?? '').trim()]),
        );
        const rowTitle =
          lower['uraian'] || lower['pelanggaran'] || lower['nama'] || lower['title'] || lower['keterangan'] || '';
        if (!rowTitle) continue;
        const rowCat = parseCategory(lower['kategori'] || lower['jenis'] || lower['category'] || 'Pelanggaran');
        const rowPts = Math.max(0, Math.min(1000, Math.round(Number(lower['poin'] || lower['points'] || lower['skor'] || 0) || 0)));
        parsed.push({
          code: lower['kode'] || lower['code'] || null,
          category: rowCat,
          rule_group: lower['kelompok'] || lower['group'] || lower['bagian'] || 'Umum',
          title: rowTitle,
          description: lower['deskripsi'] || lower['description'] || null,
          points: rowPts,
          handling_note: lower['penanganan'] || lower['tindak lanjut'] || lower['sanksi'] || lower['handling_note'] || null,
        });
      }

      if (parsed.length === 0) {
        setNotice({
          variant: 'warning',
          message: 'Tidak ditemukan baris valid. Gunakan template Excel (kolom: Kode, Kategori, Kelompok, Uraian, Poin, Penanganan).',
        });
        return;
      }
      setPreviewRows(parsed);
      setNotice({ variant: 'info', message: `${parsed.length} baris siap diimpor. Periksa pratinjau lalu klik "Simpan Semua ke Database".` });
    } catch {
      setNotice({ variant: 'error', message: 'Gagal membaca file Excel/CSV. Pastikan format file benar.' });
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  async function handleConfirmImport() {
    if (previewRows.length === 0) return;
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/discipline-rules/import', {
        method: 'POST',
        body: JSON.stringify({ rows: previewRows }),
      });
      setPreviewRows([]);
      setNotice({ variant: 'success', message: res.message });
      await loadRules();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal mengimpor tata tertib.';
      if (msg.includes('007')) setMigrationMissing(true);
      setNotice({ variant: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  }

  async function handleAddRule(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/discipline-rules', {
        method: 'POST',
        body: JSON.stringify({
          code: code.trim() || null,
          category,
          rule_group: ruleGroup.trim() || 'Umum',
          title: title.trim(),
          points: Number(points) || 0,
          handling_note: handlingNote.trim() || null,
        }),
      });
      setCode('');
      setTitle('');
      setHandlingNote('');
      setNotice({ variant: 'success', message: res.message });
      await loadRules();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan aturan.';
      if (msg.includes('007')) setMigrationMissing(true);
      setNotice({ variant: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  }

  async function handleSeedTatib2026() {
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/discipline-rules/seed-tatib-2026', {
        method: 'POST',
      });
      setNotice({ variant: 'success', message: res.message });
      await loadRules();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat Tata Tertib Resmi 2026.';
      if (msg.includes('007') || msg.includes('008')) setMigrationMissing(true);
      setNotice({ variant: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await apiFetch<{ message: string }>(`/api/discipline-rules/${id}`, {
        method: 'DELETE',
      });
      setNotice({ variant: 'info', message: res.message });
      await loadRules();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus aturan.' });
    }
  }

  return (
    <div className="space-y-4">
      {migrationMissing && (
        <NoticeBanner
          variant="warning"
          title="Perlu Menjalankan Migrasi SQL 007"
          message="Jalankan file 007_koordinasi_waka_dan_poin.sql di Supabase SQL Editor untuk mengaktifkan Tata Tertib & Poin Siswa."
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

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {canManage && (
        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-navy-900">
                Import &amp; Kelola Tata Tertib dan Poin Siswa (TU)
              </h3>
              <p className="text-xs text-slate-500">
                Data ini otomatis muncul di halaman Waka Kesiswaan, Wali Kelas, BK, dan pada menu Profil Siswa.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={saving || !dbConnected}
                onClick={() => void handleSeedTatib2026()}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Muat Tatib Resmi 2026 ({TATIB_2026_RULES.length} Aturan)</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh Template Excel</span>
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Impor Excel / CSV</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          </div>

          {previewRows.length > 0 && (
            <div className="rounded-md border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-emerald-900">
                  Pratinjau Impor: {previewRows.length} aturan tata tertib / poin
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewRows([])}
                    className="rounded border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleConfirmImport()}
                    className="inline-flex items-center gap-1.5 rounded bg-emerald-700 px-3.5 py-1 text-xs font-semibold text-white cursor-pointer"
                  >
                    {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <span>Simpan Semua ke Database</span>
                  </button>
                </div>
              </div>
              <div className="max-h-48 overflow-auto rounded border border-emerald-200 bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-[11px] text-slate-600">
                    <tr>
                      <th className="px-3 py-1.5">Kode</th>
                      <th className="px-3 py-1.5">Kategori</th>
                      <th className="px-3 py-1.5">Uraian</th>
                      <th className="px-3 py-1.5">Poin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {previewRows.slice(0, 30).map((r, idx) => (
                      <tr key={idx}>
                        <td className="px-3 py-1.5 font-mono">{r.code || '-'}</td>
                        <td className="px-3 py-1.5 font-semibold">{r.category}</td>
                        <td className="px-3 py-1.5">{r.title}</td>
                        <td className="px-3 py-1.5 font-mono font-bold">{r.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tambah Manual */}
          <form onSubmit={handleAddRule} className="grid gap-3 rounded-md border border-slate-200 bg-slate-50 p-4 sm:grid-cols-12">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">Kode</label>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="P-01 / R-01"
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as 'Pelanggaran' | 'Prestasi')}
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
              >
                <option value="Pelanggaran">Pelanggaran</option>
                <option value="Prestasi">Prestasi</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">Kelompok</label>
              <input
                value={ruleGroup}
                onChange={(e) => setRuleGroup(e.target.value)}
                placeholder="Disiplin / Akademik"
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">Uraian Tata Tertib / Prestasi *</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Terlambat masuk sekolah / Juara OSN"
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
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono"
              />
            </div>
            <div className="sm:col-span-9">
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">Tindak Lanjut / Keterangan (Opsional)</label>
              <input
                value={handlingNote}
                onChange={(e) => setHandlingNote(e.target.value)}
                placeholder="Contoh: Pembinaan Wali Kelas & Guru BK / Penghargaan Sekolah"
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
            <div className="flex items-end sm:col-span-3">
              <button
                type="submit"
                disabled={saving || !dbConnected || migrationMissing}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Aturan</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Daftar Tata Tertib & Poin */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200 bg-slate-50 px-5 py-3">
          <div className="flex flex-wrap items-center gap-2">
            {([
              { id: '' as const, label: `Semua (${rules.length})` },
              { id: 'Pelanggaran' as const, label: `Pelanggaran (${rules.filter((r) => r.category === 'Pelanggaran').length})` },
              { id: 'Prestasi' as const, label: `Prestasi (${rules.filter((r) => r.category === 'Prestasi').length})` },
            ]).map((f) => (
              <button
                key={f.label}
                type="button"
                onClick={() => setFilterCat(f.id)}
                className={`rounded border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  filterCat === f.id ? 'border-navy-900 bg-navy-900 text-white' : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari tata tertib..."
                className="rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs"
              />
            </div>
            {rules.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  exportRowsToExcel(
                    'Tata_Tertib_dan_Poin_SMAN2BB.xlsx',
                    'Tata Tertib',
                    filtered.map((r) => ({
                      Kode: r.code || '-',
                      Kategori: r.category,
                      Kelompok: r.rule_group || 'Umum',
                      Uraian: r.title,
                      Poin: r.points,
                      Penanganan: r.handling_note || '-',
                    })),
                  )
                }
                className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
              >
                <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-700" />
                <span>Excel</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void loadRules()}
              className="rounded border border-slate-300 bg-white p-1.5 text-slate-600 hover:text-navy-900 cursor-pointer"
              title="Segarkan"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 p-8 text-xs text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Memuat tata tertib siswa...</span>
          </div>
        ) : filtered.length === 0 ? (
          <p className="p-8 text-center text-xs text-slate-500">
            Belum ada data tata tertib &amp; poin siswa. {mode === 'student' ? 'Tata Usaha akan memperbarui daftar ini.' : 'Gunakan tombol "Impor Excel / CSV" atau tambah manual di atas.'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-2.5">Kode</th>
                  <th className="px-4 py-2.5">Kategori</th>
                  <th className="px-4 py-2.5">Kelompok</th>
                  <th className="px-4 py-2.5">Uraian</th>
                  <th className="px-4 py-2.5">Poin</th>
                  <th className="px-4 py-2.5">Tindak Lanjut / Keterangan</th>
                  {canManage && <th className="px-4 py-2.5 text-right">Aksi</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-2.5 font-mono text-[11px] text-slate-600">{r.code || '-'}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <span
                        className={`inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${
                          r.category === 'Prestasi'
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                            : 'border-rose-200 bg-rose-50 text-rose-800'
                        }`}
                      >
                        {r.category}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">{r.rule_group || 'Umum'}</td>
                    <td className="px-4 py-2.5 font-medium text-navy-900">{r.title}</td>
                    <td className="px-4 py-2.5 font-mono font-bold text-navy-900">
                      {r.category === 'Prestasi' ? `+${r.points}` : `-${r.points}`}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">{r.handling_note || '-'}</td>
                    {canManage && (
                      <td className="px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => void handleDelete(r.id)}
                          className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Bagan Langkah-Langkah Pembinaan Resmi SMAN 2 Buay Bahuga (Proses 1–5) */}
      <PembinaanMatrixCard />
    </div>
  );
}
