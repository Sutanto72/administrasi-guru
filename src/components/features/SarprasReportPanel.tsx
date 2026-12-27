import { useCallback, useEffect, useState } from 'react';
import { Download, FileSpreadsheet, Loader2, RefreshCw, Save, Trash2, Wrench } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { CLASSROOM_NAMES } from '../../lib/constants';
import { exportRowsToExcel, exportTableToPdf } from '../../lib/tableExports';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface SarprasReportRow {
  id: string;
  class_name: string;
  report_type: 'Kerusakan' | 'Kebutuhan Kelas';
  item_name: string;
  quantity: number;
  urgency: 'Rendah' | 'Sedang' | 'Tinggi';
  description: string;
  status: 'Menunggu' | 'Diproses' | 'Selesai' | 'Ditolak';
  sarpras_response?: string | null;
  reported_by?: string | null;
  reported_by_name: string;
  handled_by_name?: string | null;
  created_at: string;
}

interface SarprasReportPanelProps {
  mode: 'walas' | 'waka';
  defaultClass?: string;
  user: AuthUser | null;
  dbConnected: boolean;
  onOpenLogin: () => void;
  onOpenSetup?: () => void;
}

function statusClass(status: SarprasReportRow['status']): string {
  switch (status) {
    case 'Selesai':
      return 'border-emerald-200 bg-emerald-50 text-emerald-800';
    case 'Diproses':
      return 'border-sky-200 bg-sky-50 text-sky-800';
    case 'Ditolak':
      return 'border-rose-200 bg-rose-50 text-rose-800';
    default:
      return 'border-amber-200 bg-amber-50 text-amber-800';
  }
}

export function SarprasReportPanel({
  mode,
  defaultClass = 'X1',
  user,
  dbConnected,
  onOpenLogin,
  onOpenSetup,
}: SarprasReportPanelProps) {
  const [reports, setReports] = useState<SarprasReportRow[]>([]);
  const [className, setClassName] = useState(defaultClass);
  const [reportType, setReportType] = useState<'Kerusakan' | 'Kebutuhan Kelas'>('Kerusakan');
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [urgency, setUrgency] = useState<'Rendah' | 'Sedang' | 'Tinggi'>('Sedang');
  const [description, setDescription] = useState('');

  const [responseDrafts, setResponseDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [migrationMissing, setMigrationMissing] = useState(false);
  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'warning' | 'info'; message: string } | null>(null);

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));
  const canHandle = Boolean(
    user && user.roles.some((r) => ['admin_sekolah', 'waka_sarpras', 'tata_usaha'].includes(r)),
  );

  const loadReports = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoading(true);
    try {
      const res = await apiFetch<{ data: SarprasReportRow[] }>('/api/sarpras-reports');
      setReports(res.data || []);
      setMigrationMissing(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat laporan Sarpras.';
      if (msg.includes('007')) setMigrationMissing(true);
      else setNotice({ variant: 'error', message: msg });
    } finally {
      setLoading(false);
    }
  }, [dbConnected, isStaff]);

  useEffect(() => {
    void loadReports();
  }, [loadReports]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/sarpras-reports', {
        method: 'POST',
        body: JSON.stringify({
          class_name: className,
          report_type: reportType,
          item_name: itemName.trim(),
          quantity: Number(quantity) || 1,
          urgency,
          description: description.trim(),
        }),
      });
      setItemName('');
      setQuantity(1);
      setDescription('');
      setNotice({ variant: 'success', message: res.message });
      await loadReports();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal mengirim laporan Sarpras.';
      if (msg.includes('007')) setMigrationMissing(true);
      setNotice({ variant: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateStatus(id: string, status: SarprasReportRow['status']) {
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>(`/api/sarpras-reports/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          status,
          sarpras_response: responseDrafts[id] || undefined,
        }),
      });
      setNotice({ variant: 'success', message: res.message });
      await loadReports();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memperbarui status.' });
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await apiFetch<{ message: string }>(`/api/sarpras-reports/${id}`, { method: 'DELETE' });
      setNotice({ variant: 'info', message: res.message });
      await loadReports();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus laporan.' });
    }
  }

  if (!isStaff) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 text-center space-y-3">
        <Wrench className="mx-auto h-8 w-8 text-navy-900" />
        <p className="text-sm font-bold text-navy-900">Laporan Sarpras Kelas</p>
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
          message="Jalankan file 007_koordinasi_waka_dan_poin.sql di Supabase SQL Editor untuk mengaktifkan Laporan Sarpras Kelas."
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
                ? 'Laporan Sarpras Kelas Masuk — Waka Sarpras'
                : 'Kirim Laporan Kerusakan / Kebutuhan Sarpras Kelas (Terhubung ke Waka Sarpras)'}
            </h3>
            <p className="text-xs text-slate-500">
              Koordinasi langsung antara Wali Kelas dan Waka Sarana Prasarana beserta status tindak lanjutnya.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={reports.length === 0}
              onClick={() =>
                exportRowsToExcel(
                  'Laporan_Sarpras_Kelas_SMAN2BB.xlsx',
                  'Sarpras Kelas',
                  reports.map((r, i) => ({
                    No: i + 1,
                    Tanggal: r.created_at.slice(0, 10),
                    Kelas: r.class_name,
                    Jenis: r.report_type,
                    Barang: r.item_name,
                    Jumlah: r.quantity,
                    Prioritas: r.urgency,
                    Uraian: r.description,
                    Status: r.status,
                    Tanggapan: r.sarpras_response || '-',
                    Pelapor: r.reported_by_name,
                  })),
                )
              }
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 disabled:opacity-40 cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-700" /> Excel
            </button>
            <button
              type="button"
              disabled={reports.length === 0}
              onClick={() =>
                exportTableToPdf({
                  filename: 'Laporan_Sarpras_Kelas_SMAN2BB.pdf',
                  title: 'Rekap Laporan Sarana & Prasarana Kelas',
                  subtitle: 'Koordinasi Wali Kelas & Waka Sarpras',
                  head: ['No', 'Tanggal', 'Kelas', 'Jenis', 'Item', 'Jml', 'Status', 'Pelapor'],
                  body: reports.map((r, i) => [
                    i + 1,
                    r.created_at.slice(0, 10),
                    r.class_name,
                    r.report_type,
                    r.item_name,
                    r.quantity,
                    r.status,
                    r.reported_by_name,
                  ]),
                })
              }
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 disabled:opacity-40 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> PDF
            </button>
            <button type="button" onClick={() => void loadReports()} className="rounded border border-slate-300 bg-white p-1.5 text-slate-600 cursor-pointer">
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

        <form onSubmit={handleSubmit} className="grid gap-3 rounded-md border border-slate-200 bg-slate-50 p-4 sm:grid-cols-12">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Kelas *</label>
            <select value={className} onChange={(e) => setClassName(e.target.value)} className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
              {CLASSROOM_NAMES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Jenis Laporan</label>
            <select value={reportType} onChange={(e) => setReportType(e.target.value as 'Kerusakan' | 'Kebutuhan Kelas')} className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold">
              <option value="Kerusakan">Laporan Kerusakan</option>
              <option value="Kebutuhan Kelas">Permintaan Kebutuhan Kelas</option>
            </select>
          </div>
          <div className="sm:col-span-4">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Nama Barang / Fasilitas *</label>
            <input required value={itemName} onChange={(e) => setItemName(e.target.value)} placeholder="Contoh: Kipas angin / Meja siswa / Proyektor" className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs" />
          </div>
          <div className="sm:col-span-1">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Jml</label>
            <input type="number" min={1} max={500} value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))} className="w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs font-mono" />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Prioritas</label>
            <select value={urgency} onChange={(e) => setUrgency(e.target.value as 'Rendah' | 'Sedang' | 'Tinggi')} className="w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs">
              <option value="Rendah">Rendah</option>
              <option value="Sedang">Sedang</option>
              <option value="Tinggi">Tinggi</option>
            </select>
          </div>
          <div className="sm:col-span-9">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">Uraian Kerusakan / Kebutuhan *</label>
            <input required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Jelaskan kondisi kerusakan atau alasan kebutuhan kelas..." className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs" />
          </div>
          <div className="flex items-end sm:col-span-3">
            <button type="submit" disabled={saving || !dbConnected || migrationMissing} className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-navy-900 px-3 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer">
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Kirim ke Waka Sarpras</span>
            </button>
          </div>
        </form>

        <div className="divide-y divide-slate-100 rounded-md border border-slate-200">
          {reports.length === 0 ? (
            <p className="p-6 text-center text-xs text-slate-500">Belum ada laporan Sarpras kelas.</p>
          ) : (
            reports.map((r) => (
              <div key={r.id} className="p-4 space-y-2 text-xs">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-navy-900">
                      Kelas {r.class_name} · {r.item_name} ({r.quantity} unit) — <span className="font-normal text-slate-600">{r.report_type} · Prioritas {r.urgency}</span>
                    </p>
                    <p className="mt-0.5 text-slate-700">{r.description}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Pelapor: {r.reported_by_name} · {r.created_at.slice(0, 10)}
                      {r.sarpras_response && <> · Tanggapan Sarpras: <strong className="text-navy-900">{r.sarpras_response}</strong></>}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${statusClass(r.status)}`}>
                      {r.status}
                    </span>
                    {(canHandle || (user && r.reported_by === user.id)) && (
                      <button type="button" onClick={() => void handleDelete(r.id)} className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-700 cursor-pointer">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                {canHandle && mode === 'waka' && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <input
                      value={responseDrafts[r.id] ?? r.sarpras_response ?? ''}
                      onChange={(e) => setResponseDrafts((prev) => ({ ...prev, [r.id]: e.target.value }))}
                      placeholder="Catatan tindak lanjut Waka Sarpras..."
                      className="flex-1 min-w-[200px] rounded border border-slate-300 bg-white px-2.5 py-1 text-xs"
                    />
                    {(['Diproses', 'Selesai', 'Ditolak'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => void handleUpdateStatus(r.id, st)}
                        className="rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                      >
                        {st}
                      </button>
                    ))}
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
