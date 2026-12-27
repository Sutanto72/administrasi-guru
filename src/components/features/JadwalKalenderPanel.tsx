import { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarDays, Clock, Loader2, Plus, Trash2 } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY, SUBJECT_NAMES } from '../../lib/constants';
import { MENU_THEMES } from '../../lib/menuColors';
import {
  DAYS_LIST,
  getTeacherByCode,
  loadPembagianTugasState,
  SUBJECT_BY_CODE,
  subscribePembagianTugas,
  type PembagianTugasState,
} from '../../lib/pembagianTugasData';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface JadwalKalenderPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  defaultClass?: string;
  defaultSemester?: 'Ganjil' | 'Genap';
  readOnly?: boolean;
  onOpenSetup?: () => void;
}

interface ScheduleRow {
  id: string;
  day_name: string;
  period_label: string;
  start_time: string;
  end_time: string;
  class_name: string;
  subject_name: string;
  teacher_name: string;
  room?: string | null;
  semester_name: string;
  created_by?: string | null;
}

interface CalendarRow {
  id: string;
  event_date: string;
  title: string;
  category: string;
  source_document?: string | null;
  notes?: string | null;
}

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'] as const;
const CALENDAR_CATEGORIES = ['Hari Sekolah', 'Libur Resmi', 'Ujian', 'Kegiatan Sekolah', 'Rapor'] as const;

const CATEGORY_COLOR: Record<string, string> = {
  'Libur Resmi': 'border-red-200 bg-red-50 text-red-800',
  Ujian: 'border-amber-200 bg-amber-50 text-amber-800',
  Rapor: 'border-violet-200 bg-violet-50 text-violet-800',
  'Kegiatan Sekolah': 'border-sky-200 bg-sky-50 text-sky-800',
  'Hari Sekolah': 'border-emerald-200 bg-emerald-50 text-emerald-800',
};

export function JadwalKalenderPanel({
  user,
  dbConnected,
  defaultClass = 'X1',
  defaultSemester = 'Ganjil',
  readOnly = false,
  onOpenSetup,
}: JadwalKalenderPanelProps) {
  const [subTab, setSubTab] = useState<'jadwal' | 'kalender'>('jadwal');
  const [filterClass, setFilterClass] = useState(defaultClass);
  const [filterTeacher, setFilterTeacher] = useState('');
  const [semester, setSemester] = useState<'Ganjil' | 'Genap'>(defaultSemester);

  const [tugasState, setTugasState] = useState<PembagianTugasState>(() => loadPembagianTugasState());
  const [schedules, setSchedules] = useState<ScheduleRow[]>([]);
  const [events, setEvents] = useState<CalendarRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [migrationMissing, setMigrationMissing] = useState(false);
  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'warning' | 'info'; message: string } | null>(null);

  // Form Jadwal
  const [dayName, setDayName] = useState<(typeof DAYS)[number]>('Senin');
  const [periodLabel, setPeriodLabel] = useState('1–2');
  const [startTime, setStartTime] = useState('07:15');
  const [endTime, setEndTime] = useState('08:45');
  const [formSubject, setFormSubject] = useState(SUBJECT_NAMES[6]);
  const [formTeacher, setFormTeacher] = useState(user?.fullName || '');
  const [room, setRoom] = useState('');

  // Form Kalender
  const [eventDate, setEventDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [eventTitle, setEventTitle] = useState('');
  const [eventCategory, setEventCategory] = useState<(typeof CALENDAR_CATEGORIES)[number]>('Kegiatan Sekolah');
  const [eventNotes, setEventNotes] = useState('');

  const canWriteSchedule =
    !readOnly &&
    Boolean(
      user?.roles.some((r) =>
        ['admin_sekolah', 'tata_usaha', 'waka_kurikulum', 'guru_mapel'].includes(r),
      ),
    );
  const canWriteCalendar =
    !readOnly &&
    Boolean(
      user?.roles.some((r) =>
        ['admin_sekolah', 'tata_usaha', 'waka_kurikulum', 'waka_kesiswaan'].includes(r),
      ),
    );

  const loadSchedules = useCallback(async () => {
    if (!dbConnected) return;
    setLoading(true);
    setMigrationMissing(false);
    try {
      const qs = new URLSearchParams();
      if (filterClass) qs.set('className', filterClass);
      if (semester) qs.set('semester', semester);
      if (filterTeacher.trim()) qs.set('teacher', filterTeacher.trim());
      const res = await apiFetch<{ data: ScheduleRow[] }>(`/api/schedules?${qs.toString()}`);
      setSchedules(res.data || []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat jadwal pelajaran.';
      if (msg.includes('005')) setMigrationMissing(true);
      setNotice({ variant: 'warning', message: msg });
    } finally {
      setLoading(false);
    }
  }, [dbConnected, filterClass, semester, filterTeacher]);

  const loadCalendar = useCallback(async () => {
    if (!dbConnected) return;
    setLoading(true);
    try {
      const res = await apiFetch<{ data: CalendarRow[] }>('/api/calendar');
      setEvents(res.data || []);
    } catch (err) {
      setNotice({ variant: 'warning', message: err instanceof Error ? err.message : 'Gagal memuat kalender akademik.' });
    } finally {
      setLoading(false);
    }
  }, [dbConnected]);

  useEffect(() => {
    return subscribePembagianTugas(setTugasState);
  }, []);

  useEffect(() => {
    if (subTab === 'jadwal') void loadSchedules();
    else void loadCalendar();
  }, [subTab, loadSchedules, loadCalendar]);

  const syncedScheduleByDay = useMemo(() => {
    const q = filterTeacher.trim().toLowerCase();
    const classMatch = filterClass.trim().toUpperCase().replace(/[\s._-]+/g, '');
    const timeSource =
      tugasState.activeScheduleMode === 'ramadhan'
        ? tugasState.ramadhanTimes
        : tugasState.regularTimes;

    return DAYS_LIST.map((day) => {
      const periods = (timeSource[day] || []).filter((p) => p.kind === 'lesson' && p.slotIndex > 0);
      const dayGrid = tugasState.timetable[day] || {};
      const rows = periods
        .map((slot) => {
          const classMap = dayGrid[slot.slotIndex] || {};
          const items: Array<{
            className: string;
            teacherCode: number;
            subjectCode: string;
            isRevised?: boolean;
            subjectName: string;
            teacherName: string;
          }> = [];

          for (const [clsName, cell] of Object.entries(classMap)) {
            if (!cell) continue;
            const slotCls = clsName.trim().toUpperCase().replace(/[\s._-]+/g, '');
            const teacher = getTeacherByCode(tugasState.teachers, cell.teacherCode);
            if (q) {
              const tName = (teacher?.name || '').toLowerCase();
              const tCodeStr = String(cell.teacherCode);
              if (!tName.includes(q) && tCodeStr !== q) continue;
            } else if (slotCls !== classMatch) {
              continue;
            }
            items.push({
              className: clsName,
              teacherCode: cell.teacherCode,
              subjectCode: cell.subjectCode,
              isRevised: cell.isRevised,
              subjectName: SUBJECT_BY_CODE[cell.subjectCode]?.name || cell.subjectCode,
              teacherName: teacher?.name || `Kode ${cell.teacherCode}`,
            });
          }

          if (items.length === 0) return null;
          return {
            periodNumber: slot.slotIndex,
            timeLabel: `${slot.startTime}–${slot.endTime}`,
            items,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);
      return { day, rows };
    });
  }, [tugasState, filterClass, filterTeacher]);

  const hasSyncedEntries = syncedScheduleByDay.some((d) => d.rows.length > 0);

  async function handleAddSchedule(e: React.FormEvent) {
    e.preventDefault();
    if (!formTeacher.trim()) {
      setNotice({ variant: 'warning', message: 'Nama guru pengampu wajib diisi.' });
      return;
    }
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/schedules', {
        method: 'POST',
        body: JSON.stringify({
          day_name: dayName,
          period_label: periodLabel.trim(),
          start_time: startTime,
          end_time: endTime,
          class_name: filterClass,
          subject_name: formSubject,
          teacher_name: formTeacher.trim(),
          room: room.trim() || null,
          semester_name: semester,
        }),
      });
      setRoom('');
      setNotice({ variant: 'success', message: res.message });
      await loadSchedules();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menambahkan jadwal.';
      if (msg.includes('005')) setMigrationMissing(true);
      setNotice({ variant: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteSchedule(id: string) {
    try {
      const res = await apiFetch<{ message: string }>(`/api/schedules/${id}`, { method: 'DELETE' });
      setSchedules((prev) => prev.filter((s) => s.id !== id));
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus jadwal.' });
    }
  }

  async function handleAddEvent(e: React.FormEvent) {
    e.preventDefault();
    if (!eventTitle.trim()) return;
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/calendar', {
        method: 'POST',
        body: JSON.stringify({
          event_date: eventDate,
          title: eventTitle.trim(),
          category: eventCategory,
          notes: eventNotes.trim() || null,
        }),
      });
      setEventTitle('');
      setEventNotes('');
      setNotice({ variant: 'success', message: res.message });
      await loadCalendar();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan agenda.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteEvent(id: string) {
    try {
      const res = await apiFetch<{ message: string }>(`/api/calendar/${id}`, { method: 'DELETE' });
      setEvents((prev) => prev.filter((ev) => ev.id !== id));
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus agenda.' });
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSubTab('jadwal');
              setNotice(null);
            }}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              subTab === 'jadwal' ? MENU_THEMES.cyan.active : MENU_THEMES.cyan.inactive
            }`}
          >
            Jadwal Pelajaran
          </button>
          <button
            type="button"
            onClick={() => {
              setSubTab('kalender');
              setNotice(null);
            }}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              subTab === 'kalender' ? MENU_THEMES.indigo.active : MENU_THEMES.indigo.inactive
            }`}
          >
            Kalender Akademik {SCHOOL_IDENTITY.defaultAcademicYear}
          </button>
        </div>

        {subTab === 'jadwal' && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              {CLASSROOM_NAMES.map((c) => <option key={c} value={c}>Kelas {c}</option>)}
            </select>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value as 'Ganjil' | 'Genap')}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="Ganjil">Ganjil</option>
              <option value="Genap">Genap</option>
            </select>
            <input
              value={filterTeacher}
              onChange={(e) => setFilterTeacher(e.target.value)}
              placeholder="Filter nama guru..."
              className="w-36 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            />
          </div>
        )}
      </div>

      {migrationMissing && (
        <NoticeBanner
          variant="warning"
          title="Perlu Menjalankan Migrasi SQL 005"
          message="Jalankan file 005_operasional_harian.sql di Supabase SQL Editor untuk mengaktifkan penyimpanan jadwal pelajaran."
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

      {subTab === 'jadwal' ? (
        <div className="space-y-4">
          {/* Jadwal Resmi Tersinkron Otomatis dari Waka Kurikulum */}
          <div className="rounded-lg border border-sky-200 bg-white overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200 bg-sky-50 px-4 py-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-navy-900">
                    Jadwal Resmi Waka Kurikulum —{' '}
                    {filterTeacher.trim() ? `Filter Guru "${filterTeacher.trim()}"` : `Kelas ${filterClass}`}
                  </h3>
                  <span className="rounded bg-navy-900 px-2 py-0.5 text-[10px] font-bold text-white">
                    Kode Revisi {tugasState.revisionCode}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                      tugasState.activeScheduleMode === 'ramadhan'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-sky-100 text-sky-900'
                    }`}
                  >
                    {tugasState.activeScheduleMode === 'ramadhan' ? 'Waktu Ramadhan' : 'Waktu Reguler'}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-600">
                  Terhubung otomatis dengan pembagian tugas guru (Waka Kurikulum). Teks merah menandakan jam hasil revisi terbaru.
                </p>
              </div>
              <span className="text-[11px] font-medium text-slate-500">
                TP {tugasState.academicYear} · {tugasState.semesterLabel}
              </span>
            </div>

            {!hasSyncedEntries ? (
              <p className="px-4 py-5 text-center text-xs text-slate-500">
                Belum ada entri jadwal resmi untuk {filterTeacher.trim() ? `guru "${filterTeacher.trim()}"` : `kelas ${filterClass}`}.
              </p>
            ) : (
              <div className="grid gap-3 p-4 md:grid-cols-2 lg:grid-cols-3">
                {syncedScheduleByDay.map(({ day, rows }) => (
                  <div key={day} className="rounded-md border border-slate-200 overflow-hidden">
                    <div className="bg-navy-900 px-3 py-1.5 text-xs font-bold text-white flex items-center justify-between">
                      <span>{day}</span>
                      <span className="text-[10px] font-normal text-sky-100">{rows.length} JP</span>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {rows.length === 0 ? (
                        <p className="px-3 py-3 text-[11px] text-slate-400">Tidak ada jam mengajar.</p>
                      ) : (
                        rows.map((row) => (
                          <div key={row.periodNumber} className="px-3 py-2 space-y-1">
                            <p className="text-[10px] font-mono font-semibold text-sky-700">
                              Jam {row.periodNumber} · {row.timeLabel} WIB
                            </p>
                            {row.items.map((item, idx) => (
                              <div
                                key={`${day}-${row.periodNumber}-${item.className}-${idx}`}
                                className={`rounded px-2 py-1 text-[11px] ${
                                  item.isRevised
                                    ? 'border border-red-300 bg-red-50 text-red-700'
                                    : 'bg-slate-50 text-slate-800'
                                }`}
                              >
                                <p className="font-bold leading-snug">
                                  {item.teacherCode}
                                  {item.subjectCode} — {item.subjectName}
                                  {item.isRevised ? ' (Revisi)' : ''}
                                </p>
                                <p className="text-[10px] opacity-85">
                                  {item.teacherName}
                                  {filterTeacher.trim() ? ` · Kelas ${item.className}` : ''}
                                </p>
                              </div>
                            ))}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {canWriteSchedule && (
            <form onSubmit={handleAddSchedule} className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center gap-2 text-navy-900">
                <Clock className="h-4 w-4 text-gold-500" />
                <h3 className="text-sm font-bold">Tambah Jadwal Pelajaran — Kelas {filterClass} ({semester})</h3>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                <select value={dayName} onChange={(e) => setDayName(e.target.value as (typeof DAYS)[number])} className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
                  {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
                <input value={periodLabel} onChange={(e) => setPeriodLabel(e.target.value)} placeholder="Jam ke- (mis. 1–2)" className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs" required />
                <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs" required />
                <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs" required />
                <select value={formSubject} onChange={(e) => setFormSubject(e.target.value)} className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs lg:col-span-2">
                  {SUBJECT_NAMES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <input value={formTeacher} onChange={(e) => setFormTeacher(e.target.value)} placeholder="Nama guru pengampu" className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs" required />
                <input value={room} onChange={(e) => setRoom(e.target.value)} placeholder="Ruang / Lab (opsional)" className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs" />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
                >
                  {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
                  <span>Tambah Jadwal</span>
                </button>
              </div>
            </form>
          )}

          {loading ? (
            <p className="rounded-lg border border-slate-200 bg-white p-6 text-center text-xs text-slate-500">
              Memuat jadwal pelajaran...
            </p>
          ) : (
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {DAYS.map((day) => {
                const items = schedules.filter((s) => s.day_name === day);
                return (
                  <div key={day} className="rounded-lg border border-slate-200 bg-white overflow-hidden">
                    <div className="border-b border-slate-200 bg-navy-900 px-4 py-2 text-xs font-bold text-white">
                      {day} ({items.length})
                    </div>
                    <div className="divide-y divide-slate-100">
                      {items.length === 0 ? (
                        <p className="px-4 py-4 text-xs text-slate-400">Belum ada jadwal.</p>
                      ) : (
                        items.map((item) => {
                          const canDel =
                            !readOnly &&
                            (item.created_by === user?.id ||
                              user?.roles.some((r) => ['admin_sekolah', 'tata_usaha', 'waka_kurikulum'].includes(r)));
                          return (
                            <div key={item.id} className="px-4 py-3 space-y-0.5">
                              <div className="flex items-start justify-between gap-2">
                                <p className="text-xs font-bold text-navy-900">{item.subject_name}</p>
                                {canDel && (
                                  <button
                                    type="button"
                                    onClick={() => void handleDeleteSchedule(item.id)}
                                    title="Hapus jadwal"
                                    className="text-red-600 hover:text-red-800 cursor-pointer"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </div>
                              <p className="text-[11px] font-mono text-sky-700">
                                Jam {item.period_label} · {item.start_time}–{item.end_time} WIB
                              </p>
                              <p className="text-[11px] text-slate-600">
                                {item.teacher_name} {item.room ? `· ${item.room}` : ''}
                              </p>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {canWriteCalendar && (
            <form onSubmit={handleAddEvent} className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center gap-2 text-navy-900">
                <CalendarDays className="h-4 w-4 text-gold-500" />
                <h3 className="text-sm font-bold">Tambah Agenda Kalender Akademik {SCHOOL_IDENTITY.defaultAcademicYear}</h3>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs" required />
                <select value={eventCategory} onChange={(e) => setEventCategory(e.target.value as (typeof CALENDAR_CATEGORIES)[number])} className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
                  {CALENDAR_CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
                <input value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} placeholder="Contoh: Penilaian Tengah Semester Ganjil" className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs lg:col-span-2" required />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <input value={eventNotes} onChange={(e) => setEventNotes(e.target.value)} placeholder="Keterangan singkat (opsional)" className="flex-1 min-w-[200px] rounded-md border border-slate-300 px-2.5 py-1.5 text-xs" />
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
                >
                  {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
                  <span>Simpan Agenda</span>
                </button>
              </div>
            </form>
          )}

          <div className="rounded-lg border border-slate-200 bg-white divide-y divide-slate-100">
            {loading ? (
              <p className="p-6 text-center text-xs text-slate-500">Memuat kalender akademik...</p>
            ) : events.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-500">
                Belum ada agenda kalender akademik {SCHOOL_IDENTITY.defaultAcademicYear} yang dicatat. TU / Waka dapat menambahkannya di formulir di atas.
              </p>
            ) : (
              events.map((ev) => (
                <div key={ev.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-navy-900">{ev.event_date}</span>
                      <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${CATEGORY_COLOR[ev.category] || 'border-slate-200 bg-slate-50 text-slate-700'}`}>
                        {ev.category}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-navy-900">{ev.title}</p>
                    {ev.notes && <p className="text-xs text-slate-600">{ev.notes}</p>}
                  </div>
                  {canWriteCalendar && (
                    <button
                      type="button"
                      onClick={() => void handleDeleteEvent(ev.id)}
                      className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
