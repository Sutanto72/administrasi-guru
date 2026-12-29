import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Loader2, Megaphone, Send } from 'lucide-react';
import { OFFICIAL_GURU_NIP_LIST } from '../../lib/guruNipDirectory';
import {
  getGuruSourceBadge,
  getGuruSourceLabel,
  publishGuruAnnouncement,
  type GuruAnnouncementSource,
} from '../../lib/guruAnnouncements';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from './NoticeBanner';

interface QuickGuruAnnouncementBarProps {
  sourceUnit: GuruAnnouncementSource;
  sourceLabel?: string;
  defaultTitle?: string;
  defaultBody?: string;
  defaultPriority?: 'normal' | 'penting';
  linkedRefId?: string | null;
  description?: string;
  user: AuthUser | null;
}

export function QuickGuruAnnouncementBar({
  sourceUnit,
  sourceLabel,
  defaultTitle = '',
  defaultBody = '',
  defaultPriority = 'normal',
  linkedRefId = null,
  description,
  user,
}: QuickGuruAnnouncementBarProps) {
  const effectiveLabel = sourceLabel || getGuruSourceLabel(sourceUnit);
  const [expanded, setExpanded] = useState(false);
  const [title, setTitle] = useState(defaultTitle);
  const [body, setBody] = useState(defaultBody);
  const [priority, setPriority] = useState<'normal' | 'penting'>(defaultPriority);
  const [targetTeacherName, setTargetTeacherName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  useEffect(() => {
    setTitle(defaultTitle);
  }, [defaultTitle, sourceUnit, effectiveLabel]);

  useEffect(() => {
    setBody(defaultBody);
  }, [defaultBody, sourceUnit, effectiveLabel]);

  useEffect(() => {
    setPriority(defaultPriority);
  }, [defaultPriority]);

  const canPublish = Boolean(
    user && (user.isPrimaryOwner || user.roles.some((r) => r !== 'murid')),
  );

  async function handleSubmit() {
    if (!canPublish) {
      setNotice({
        variant: 'warning',
        message: 'Silakan masuk sebagai akun Guru/Pejabat untuk mempublikasikan pengumuman ke Ruang Guru.',
      });
      return;
    }
    if (!title.trim() || !body.trim()) {
      setNotice({
        variant: 'warning',
        message: 'Judul dan isi pengumuman wajib diisi.',
      });
      return;
    }

    setSubmitting(true);
    setNotice(null);
    try {
      const res = await publishGuruAnnouncement({
        sourceUnit,
        sourceLabel: effectiveLabel,
        title: title.trim(),
        body: body.trim(),
        targetTeacherName: targetTeacherName.trim() || null,
        priority,
        linkedRefId,
        isAuto: false,
      });
      setNotice({
        variant: 'success',
        message: `${res.message || 'Pengumuman berhasil dikirim ke Ruang Guru.'} Notifikasi otomatis muncul saat guru membuka aplikasi.`,
      });
      setTitle(defaultTitle);
      setBody(defaultBody);
      setTargetTeacherName('');
      setExpanded(false);
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mengirim pengumuman ke Ruang Guru.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <Megaphone className="h-4 w-4 shrink-0 text-navy-900" />
          <span
            className={`rounded border px-2 py-0.5 text-[10px] font-bold whitespace-nowrap ${getGuruSourceBadge(sourceUnit)}`}
          >
            {effectiveLabel}
          </span>
          <p className="text-[11px] text-slate-600">
            {description ||
              'Bagikan informasi atau instruksi dari ruang ini langsung ke Pengumuman Ruang Guru (otomatis muncul sebagai notifikasi belum dibaca).'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setExpanded((v) => !v);
            setNotice(null);
          }}
          className="inline-flex items-center gap-1.5 rounded-md border border-navy-900/25 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-navy-900 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          <Megaphone className="h-3.5 w-3.5" />
          <span>{expanded ? 'Tutup Form Pengumuman' : 'Kirim Pengumuman Guru'}</span>
          {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {expanded && (
        <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5 space-y-3">
          {!canPublish && (
            <p className="rounded border border-amber-200 bg-amber-50 px-3 py-1.5 text-[11px] text-amber-900">
              Masuk dengan akun Guru/Pejabat Sekolah terlebih dahulu untuk menerbitkan pengumuman resmi.
            </p>
          )}
          <div className="grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Judul Pengumuman *
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={`Contoh: Informasi ${effectiveLabel}`}
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Prioritas
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'normal' | 'penting')}
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              >
                <option value="normal">Normal</option>
                <option value="penting">Penting (Mendesak)</option>
              </select>
            </div>
            <div className="sm:col-span-3">
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Kepada Guru (Opsional)
              </label>
              <select
                value={targetTeacherName}
                onChange={(e) => setTargetTeacherName(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              >
                <option value="">Semua Guru</option>
                {OFFICIAL_GURU_NIP_LIST.map((g) => (
                  <option key={g.no} value={g.name}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-12">
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Isi Pengumuman *
              </label>
              <textarea
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Tuliskan informasi, arahan, atau tindak lanjut yang perlu diketahui dewan guru..."
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-xs leading-relaxed"
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              disabled={submitting || !canPublish}
              onClick={() => void handleSubmit()}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>Publikasikan ke Pengumuman Guru</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
