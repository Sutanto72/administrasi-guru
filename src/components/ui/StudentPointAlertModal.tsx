import { useEffect, useState } from 'react';
import { Award, AlertTriangle, CheckCircle2, X } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import type { AuthUser } from '../../types/app';

interface PointAlertRow {
  id: string;
  category: 'Pelanggaran' | 'Prestasi';
  title: string;
  points: number;
  record_date: string;
  description?: string | null;
  follow_up?: string | null;
  recorded_by_name: string;
  student_acknowledged_at?: string | null;
}

interface StudentPointAlertModalProps {
  user: AuthUser | null;
  dbConnected: boolean;
  onViewProfile: () => void;
}

export function StudentPointAlertModal({
  user,
  dbConnected,
  onViewProfile,
}: StudentPointAlertModalProps) {
  const [unread, setUnread] = useState<PointAlertRow[]>([]);
  const [open, setOpen] = useState(false);
  const [acknowledging, setAcknowledging] = useState(false);

  const isOnlyStudent = Boolean(
    user && user.roles.includes('murid') && !user.roles.some((r) => r !== 'murid'),
  );

  useEffect(() => {
    if (!dbConnected || !isOnlyStudent) {
      setUnread([]);
      setOpen(false);
      return;
    }

    let cancelled = false;
    apiFetch<{ data: PointAlertRow[] }>('/api/student-points')
      .then((res) => {
        if (cancelled) return;
        const pending = (res.data || []).filter((r) => !r.student_acknowledged_at);
        if (pending.length > 0) {
          setUnread(pending);
          setOpen(true);
        }
      })
      .catch(() => {
        // Migrasi 007 belum dijalankan — jangan tampilkan popup error ke siswa
      });

    return () => {
      cancelled = true;
    };
  }, [dbConnected, isOnlyStudent, user?.id]);

  async function handleAcknowledgeAll() {
    setAcknowledging(true);
    try {
      await Promise.all(
        unread.map((row) =>
          apiFetch(`/api/student-points/${row.id}/acknowledge`, { method: 'PATCH' }).catch(() => null),
        ),
      );
    } finally {
      setAcknowledging(false);
      setOpen(false);
      setUnread([]);
    }
  }

  if (!open || unread.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]">
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-navy-900 px-5 py-4 text-white">
          <div>
            <h3 className="text-base font-bold">Pemberitahuan Penting untuk Anda</h3>
            <p className="mt-0.5 text-xs text-slate-200">
              Terdapat {unread.length} catatan baru terkait tata tertib atau prestasi dari sekolah.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Tutup pemberitahuan"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 p-2">
          {unread.map((item) => {
            const isAchievement = item.category === 'Prestasi';
            return (
              <div key={item.id} className="flex gap-3 p-3 text-xs">
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    isAchievement ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                  }`}
                >
                  {isAchievement ? <Award className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
                </div>
                <div className="space-y-0.5">
                  <p className="font-bold text-navy-900">
                    {item.category} ({isAchievement ? `+${item.points}` : `-${item.points}`} poin) — {item.title}
                  </p>
                  {item.description && <p className="text-slate-700">{item.description}</p>}
                  {item.follow_up && (
                    <p className="text-slate-600">
                      <strong>Tindak lanjut:</strong> {item.follow_up}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-500">
                    {item.record_date} · Oleh {item.recorded_by_name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onViewProfile();
            }}
            className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
          >
            Buka Profil &amp; Tata Tertib
          </button>
          <button
            type="button"
            disabled={acknowledging}
            onClick={() => void handleAcknowledgeAll()}
            className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Saya Mengerti &amp; Sudah Membaca</span>
          </button>
        </div>
      </div>
    </div>
  );
}
