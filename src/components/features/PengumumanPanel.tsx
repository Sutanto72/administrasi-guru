import { useCallback, useEffect, useState } from 'react';
import { Loader2, Megaphone, Pin, Plus, Trash2 } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { CLASSROOM_NAMES } from '../../lib/constants';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface PengumumanPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  compact?: boolean;
  maxItems?: number;
  allowManage?: boolean;
  showClassFilter?: boolean;
  onOpenSetup?: () => void;
}

interface AnnouncementRow {
  id: string;
  title: string;
  body: string;
  category: string;
  audience: string;
  target_class?: string | null;
  is_pinned: boolean;
  expires_at?: string | null;
  created_by?: string | null;
  created_by_name?: string | null;
  created_at: string;
}

const CATEGORIES = ['Umum', 'Akademik', 'Tugas', 'Ujian', 'Kegiatan'] as const;

const CAT_BADGE: Record<string, string> = {
  Ujian: 'border-red-200 bg-red-50 text-red-800',
  Tugas: 'border-amber-200 bg-amber-50 text-amber-800',
  Akademik: 'border-sky-200 bg-sky-50 text-sky-800',
  Kegiatan: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  Umum: 'border-slate-200 bg-slate-50 text-slate-700',
};

export function PengumumanPanel({
  user,
  dbConnected,
  compact = false,
  maxItems,
  allowManage = false,
  showClassFilter = false,
  onOpenSetup,
}: PengumumanPanelProps) {
  const [items, setItems] = useState<AnnouncementRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [migrationMissing, setMigrationMissing] = useState(false);
  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'warning'; message: string } | null>(null);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Umum');
  const [audience, setAudience] = useState<'semua' | 'guru' | 'murid'>('semua');
  const [targetClass, setTargetClass] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [expiresAt, setExpiresAt] = useState('');

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));

  const loadAnnouncements = useCallback(async () => {
    setLoading(true);
    setMigrationMissing(false);
    try {
      const res = await apiFetch<{ data: AnnouncementRow[] }>('/api/announcements');
      setItems(res.data || []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('005')) setMigrationMissing(true);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAnnouncements();
  }, [loadAnnouncements, dbConnected]);

  async function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/announcements', {
        method: 'POST',
        body: JSON.stringify({
          title: title.trim(),
          body: body.trim(),
          category,
          audience,
          target_class: targetClass || null,
          is_pinned: isPinned,
          expires_at: expiresAt || null,
        }),
      });
      setTitle('');
      setBody('');
      setTargetClass('');
      setIsPinned(false);
      setExpiresAt('');
      setNotice({ variant: 'success', message: res.message });
      await loadAnnouncements();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menerbitkan pengumuman.';
      if (msg.includes('005')) setMigrationMissing(true);
      setNotice({ variant: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await apiFetch<{ message: string }>(`/api/announcements/${id}`, { method: 'DELETE' });
      setItems((prev) => prev.filter((a) => a.id !== id));
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus pengumuman.' });
    }
  }

  const filteredItems = showClassFilter && classFilter
    ? items.filter((a) => !a.target_class || a.target_class.toLowerCase() === 'semua kelas' || a.target_class === classFilter)
    : items;

  const displayed = maxItems ? filteredItems.slice(0, maxItems) : filteredItems;

  if (compact && !loading && displayed.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {migrationMissing && allowManage && (
        <NoticeBanner
          variant="warning"
          title="Perlu Menjalankan Migrasi SQL 005"
          message="Jalankan file 005_operasional_harian.sql di Supabase SQL Editor untuk mengaktifkan Papan Pengumuman Sekolah."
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

      {allowManage && isStaff && (
        <form onSubmit={handlePublish} className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
          <div className="flex items-center gap-2 text-navy-900">
            <Megaphone className="h-4 w-4 text-gold-500" />
            <h3 className="text-sm font-bold">Terbitkan Pengumuman Sekolah</h3>
          </div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Judul pengumuman (contoh: Pengumpulan Tugas Fisika Kelas X1)"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
            required
          />
          <textarea
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Tulis isi pengumuman yang jelas beserta tanggal/batas waktu jika ada..."
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
            required
          />
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <select value={category} onChange={(e) => setCategory(e.target.value as (typeof CATEGORIES)[number])} className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={audience} onChange={(e) => setAudience(e.target.value as 'semua' | 'guru' | 'murid')} className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
              <option value="semua">Semua (Publik, Guru & Murid)</option>
              <option value="murid">Khusus Murid</option>
              <option value="guru">Khusus Guru & Staf</option>
            </select>
            <select value={targetClass} onChange={(e) => setTargetClass(e.target.value)} className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
              <option value="">Semua Kelas</option>
              {CLASSROOM_NAMES.map((c) => <option key={c} value={c}>Kelas {c}</option>)}
            </select>
            <input type="date" value={expiresAt} onChange={(e) => setExpiresAt(e.target.value)} title="Tanggal kedaluwarsa (opsional)" className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
              <input type="checkbox" checked={isPinned} onChange={(e) => setIsPinned(e.target.checked)} className="rounded border-slate-300" />
              <Pin className="h-3.5 w-3.5 text-amber-600" />
              <span>Sematkan di paling atas</span>
            </label>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
              <span>Terbitkan</span>
            </button>
          </div>
        </form>
      )}

      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3">
          <div className="inline-flex items-center gap-2 text-navy-900">
            <Megaphone className="h-4 w-4 text-gold-500" />
            <h3 className="text-sm font-bold">Papan Pengumuman Sekolah</h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {showClassFilter && (
              <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
                <span>Pilih Kelas:</span>
                <select
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900"
                >
                  <option value="">Semua Kelas</option>
                  {CLASSROOM_NAMES.map((c) => (
                    <option key={c} value={c}>
                      Kelas {c}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <span className="text-[11px] font-medium text-slate-500">{displayed.length} pengumuman aktif</span>
          </div>
        </div>

        {loading ? (
          <p className="p-5 text-center text-xs text-slate-500">Memuat pengumuman...</p>
        ) : displayed.length === 0 ? (
          <p className="p-5 text-center text-xs text-slate-500">
            {classFilter ? `Belum ada pengumuman sekolah untuk Kelas ${classFilter} saat ini.` : 'Belum ada pengumuman sekolah saat ini.'}
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {displayed.map((a) => {
              const isVirtualRohis = a.id.startsWith('rohis-ann-');
              const canDel =
                allowManage &&
                !isVirtualRohis &&
                (a.created_by === user?.id ||
                  user?.roles.some((r) =>
                    ['admin_sekolah', 'tata_usaha', 'waka_kurikulum', 'waka_kesiswaan'].includes(r),
                  ));
              return (
                <article key={a.id} className="px-5 py-3.5 space-y-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {a.is_pinned && <Pin className="h-3.5 w-3.5 text-amber-600 shrink-0" />}
                      <span className={`rounded border px-2 py-0.5 text-[10px] font-bold ${CAT_BADGE[a.category] || CAT_BADGE.Umum}`}>
                        {a.category}
                      </span>
                      <span className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${
                        a.target_class ? 'border-indigo-200 bg-indigo-50 text-indigo-800' : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}>
                        {a.target_class ? `Kelas ${a.target_class}` : 'Semua Kelas'}
                      </span>
                      <h4 className="text-sm font-bold text-navy-900">{a.title}</h4>
                    </div>
                    {canDel && (
                      <button
                        type="button"
                        onClick={() => void handleDelete(a.id)}
                        className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Hapus</span>
                      </button>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-wrap">{a.body}</p>
                  <p className="text-[11px] text-slate-500">
                    Oleh: {a.created_by_name || 'Staf Sekolah'} · {a.created_at.slice(0, 10)}
                    {a.target_class ? ` · Khusus Kelas ${a.target_class}` : ' · Semua Kelas'}
                    {a.expires_at ? ` · Berlaku s.d. ${a.expires_at}` : ''}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
