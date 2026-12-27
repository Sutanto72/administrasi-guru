import { Database, AlertTriangle, XCircle } from 'lucide-react';
import type { ConnectionState } from '../../types/app';

export function ConnectionBadge({
  status,
  onClick,
}: {
  status: ConnectionState;
  onClick?: () => void;
}) {
  const config =
    status === 'Terhubung'
      ? {
          icon: Database,
          text: 'Database: Terhubung',
          cls: 'text-emerald-700 hover:text-emerald-900',
        }
      : status === 'Gagal terhubung'
      ? {
          icon: XCircle,
          text: 'Database: Gagal terhubung',
          cls: 'text-red-700 hover:text-red-900',
        }
      : {
          icon: AlertTriangle,
          text: 'Database: Belum dikonfigurasi',
          cls: 'text-amber-700 hover:text-amber-900',
        };

  const Icon = config.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${config.cls}`}
      title="Lihat status koneksi Supabase dan panduan konfigurasi"
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{config.text}</span>
    </button>
  );
}
