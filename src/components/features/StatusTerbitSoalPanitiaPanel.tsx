import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpenCheck,
  CheckCircle2,
  Loader2,
  Megaphone,
  RefreshCw,
  Search,
} from 'lucide-react';
import { useAppSession } from '../../contexts/AppSessionContext';
import { fetchPublishedPackets, packetMatchesClass } from '../../lib/bankSoalStore';
import type { BankSoalPublicPacket } from '../../lib/bankSoalTypes';
import { CLASSROOM_NAMES, SUBJECT_NAMES } from '../../lib/constants';
import { publishGuruAnnouncement } from '../../lib/guruAnnouncements';
import type { ExamSemester } from '../../lib/ujianData';
import { NoticeBanner } from '../ui/NoticeBanner';

interface StatusTerbitSoalPanitiaPanelProps {
  defaultSemester: ExamSemester;
}

type StatusFilter = 'all' | 'published' | 'unpublished';
type GradeFilter = 'all' | 'X' | 'XI' | 'XII';

function isSemesterExamPacket(pkt: BankSoalPublicPacket, semester: ExamSemester): boolean {
  const targetPreset = semester === 'Ganjil' ? 'uas_ganjil' : 'uas_genap';
  return pkt.presetId === targetPreset;
}

function classMatchesGrade(cls: string, grade: GradeFilter): boolean {
  if (grade === 'all') return true;
  if (grade === 'XII') return cls.startsWith('XII');
  if (grade === 'XI') return cls.startsWith('XI') && !cls.startsWith('XII');
  return cls.startsWith('X') && !cls.startsWith('XI');
}

export function StatusTerbitSoalPanitiaPanel({
  defaultSemester,
}: StatusTerbitSoalPanitiaPanelProps) {
  const { user } = useAppSession();
  const [semester, setSemester] = useState<ExamSemester>(defaultSemester);
  const [packets, setPackets] = useState<BankSoalPublicPacket[]>([]);
  const [source, setSource] = useState<'server' | 'local'>('server');
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({});
  const [reminding, setReminding] = useState(false);
  const [remindNotice, setRemindNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  useEffect(() => {
    setSemester(defaultSemester);
  }, [defaultSemester]);

  const loadStatus = useCallback(async () => {
    setLoading(true);
    try {
      const targetPreset = semester === 'Ganjil' ? 'uas_ganjil' : 'uas_genap';
      const res = await fetchPublishedPackets({ presetId: targetPreset });
      setPackets(res.data || []);
      setSource(res.source);
    } finally {
      setLoading(false);
    }
  }, [semester]);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  const visibleClasses = useMemo(
    () => CLASSROOM_NAMES.filter((cls) => classMatchesGrade(cls, gradeFilter)),
    [gradeFilter],
  );

  const subjectRows = useMemo(() => {
    const semPackets = packets.filter((p) => isSemesterExamPacket(p, semester));
    const subjectNamesSet = new Set<string>(SUBJECT_NAMES);
    semPackets.forEach((p) => {
      if (p.subjectName && p.subjectName.trim()) {
        subjectNamesSet.add(p.subjectName.trim());
      }
    });

    return Array.from(subjectNamesSet).map((subjectName) => {
      const matchedPackets = semPackets.filter(
        (p) => p.subjectName.trim().toLowerCase() === subjectName.trim().toLowerCase(),
      );
      const publishedClasses: string[] = [];
      const unpublishedClasses: string[] = [];

      visibleClasses.forEach((cls) => {
        const hasPacket = matchedPackets.some((pkt) => packetMatchesClass(pkt, cls));
        if (hasPacket) publishedClasses.push(cls);
        else unpublishedClasses.push(cls);
      });

      const publishers = Array.from(
        new Set(matchedPackets.map((p) => p.publishedByName).filter(Boolean)),
      );
      const latestPublishedAt = matchedPackets
        .map((p) => p.publishedAt)
        .filter(Boolean)
        .sort()
        .reverse()[0];

      const isFullyPublished =
        visibleClasses.length > 0 && publishedClasses.length === visibleClasses.length;
      const isPartiallyPublished =
        publishedClasses.length > 0 && publishedClasses.length < visibleClasses.length;
      const isUnpublished = publishedClasses.length === 0;

      return {
        subjectName,
        matchedPackets,
        publishedClasses,
        unpublishedClasses,
        publishers,
        latestPublishedAt,
        isFullyPublished,
        isPartiallyPublished,
        isUnpublished,
      };
    });
  }, [packets, semester, visibleClasses]);

  const summary = useMemo(() => {
    const totalSubjects = subjectRows.length;
    const fullyPublished = subjectRows.filter((r) => r.isFullyPublished).length;
    const partialPublished = subjectRows.filter((r) => r.isPartiallyPublished).length;
    const unpublished = subjectRows.filter((r) => r.isUnpublished).length;
    const totalSlots = subjectRows.length * visibleClasses.length;
    const filledSlots = subjectRows.reduce((acc, r) => acc + r.publishedClasses.length, 0);
    return {
      totalSubjects,
      fullyPublished,
      partialPublished,
      unpublished,
      publishedAny: fullyPublished + partialPublished,
      totalSlots,
      filledSlots,
      missingSlots: Math.max(0, totalSlots - filledSlots),
    };
  }, [subjectRows, visibleClasses.length]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subjectRows.filter((row) => {
      if (statusFilter === 'published' && row.isUnpublished) return false;
      if (statusFilter === 'unpublished' && row.isFullyPublished) return false;
      if (q) {
        const hitSubject = row.subjectName.toLowerCase().includes(q);
        const hitTeacher = row.publishers.some((t) => t.toLowerCase().includes(q));
        if (!hitSubject && !hitTeacher) return false;
      }
      return true;
    });
  }, [subjectRows, statusFilter, searchQuery]);

  const missingSubjects = useMemo(
    () => subjectRows.filter((r) => r.isUnpublished || r.isPartiallyPublished),
    [subjectRows],
  );

  const canPublishReminder = Boolean(
    user && (user.isPrimaryOwner || user.roles.some((r) => r !== 'murid')),
  );

  async function handlePublishExamReminder() {
    if (!canPublishReminder) {
      setRemindNotice({
        variant: 'warning',
        message: 'Masuk terlebih dahulu sebagai Panitia/Guru untuk mengirim pengingat ke Pengumuman Ruang Guru.',
      });
      return;
    }
    if (missingSubjects.length === 0) {
      setRemindNotice({
        variant: 'info',
        message: 'Seluruh mata pelajaran pada filter ini sudah menerbitkan soal.',
      });
      return;
    }

    setReminding(true);
    setRemindNotice(null);
    try {
      const gradeLabel = gradeFilter === 'all' ? 'Kelas X–XII' : `Kelas ${gradeFilter}`;
      const completelyMissing = missingSubjects
        .filter((r) => r.isUnpublished)
        .map((r) => r.subjectName);
      const partialMissing = missingSubjects
        .filter((r) => r.isPartiallyPublished)
        .map((r) => `${r.subjectName} (${r.unpublishedClasses.length} kelas belum)`);

      const lines = [
        `Kepanitiaan Ujian memantau masih terdapat ${summary.unpublished} mata pelajaran belum mengumpulkan soal sama sekali dan ${summary.partialPublished} mata pelajaran baru sebagian kelas (${summary.missingSlots} ruang mapel–kelas berstatus merah) untuk Ujian Semester ${semester} (${gradeLabel}).`,
      ];
      if (completelyMissing.length > 0) {
        const preview = completelyMissing.slice(0, 12).join(', ');
        const rest = completelyMissing.length > 12 ? ` (+${completelyMissing.length - 12} mapel lainnya)` : '';
        lines.push(`Belum terbit: ${preview}${rest}.`);
      }
      if (partialMissing.length > 0) {
        const preview = partialMissing.slice(0, 8).join(', ');
        const rest = partialMissing.length > 8 ? ` (+${partialMissing.length - 8} mapel lainnya)` : '';
        lines.push(`Sebagian kelas belum terbit: ${preview}${rest}.`);
      }
      lines.push(
        'Mohon Bapak/Ibu Guru pengampu segera mengunggah dan menerbitkan naskah soal melalui menu Ruang Guru → Bank Soal AI di aplikasi ini.',
      );

      await publishGuruAnnouncement({
        sourceUnit: 'kepanitiaan_ujian',
        sourceLabel: 'Kepanitiaan Ujian',
        title: `Pengingat Pengumpulan Soal Ujian Semester ${semester} (${gradeLabel})`,
        body: lines.join('\n\n'),
        priority: 'penting',
        isAuto: true,
        linkedRefId: `ujian-pengingat-soal-${semester}-${gradeFilter}`,
      });
      setRemindNotice({
        variant: 'success',
        message: 'Pengingat pengumpulan soal berhasil diterbitkan ke Pengumuman Ruang Guru dan akan muncul otomatis saat guru membuka aplikasi.',
      });
    } catch (err) {
      setRemindNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menerbitkan pengingat ke Pengumuman Ruang Guru.',
      });
    } finally {
      setReminding(false);
    }
  }

  return (
    <div className="rounded-lg border border-indigo-200 bg-white p-4 space-y-4 text-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <BookOpenCheck className="h-4 w-4 text-indigo-700" />
            <h4 className="font-bold text-navy-900 uppercase tracking-wide">
              Status Penerbitan Soal Ujian Semester {semester} — Pantauan Ketua Panitia
            </h4>
          </div>
          <p className="text-[11px] text-slate-600">
            Terhubung langsung ke <strong>Ruang Guru → Bank Soal</strong>. Mata pelajaran dan kelas
            yang belum diterbitkan ditandai warna <strong className="text-red-700">merah (Belum Terbit)</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value as ExamSemester)}
            className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-navy-900"
            aria-label="Filter semester status soal"
          >
            <option value="Ganjil">Semester Ganjil</option>
            <option value="Genap">Semester Genap</option>
          </select>
          <select
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value as GradeFilter)}
            className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-navy-900"
            aria-label="Filter jenjang kelas status soal"
          >
            <option value="all">Semua Kelas (X–XII)</option>
            <option value="X">Kelas X (X1–X10)</option>
            <option value="XI">Kelas XI (XI1–XI10)</option>
            <option value="XII">Kelas XII (XII1–XII10)</option>
          </select>
          <button
            type="button"
            onClick={() => void loadStatus()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-md bg-indigo-700 px-3 py-1.5 font-semibold text-white hover:bg-indigo-800 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Muat Ulang</span>
          </button>
        </div>
      </div>

      {/* Ringkasan KPI */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="text-[10px] font-semibold uppercase text-slate-500">Total Mata Pelajaran</p>
          <p className="mt-1 text-xl font-extrabold text-navy-900">{summary.totalSubjects}</p>
          <p className="text-[10px] text-slate-500">
            Sumber: {source === 'server' ? 'Server Sekolah' : 'Cache Lokal'}
          </p>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
          <p className="text-[10px] font-semibold uppercase text-emerald-700">Mapel Sudah Terbit</p>
          <p className="mt-1 text-xl font-extrabold text-emerald-800">{summary.publishedAny}</p>
          <p className="text-[10px] text-emerald-700">
            {summary.fullyPublished} lengkap · {summary.partialPublished} sebagian kelas
          </p>
        </div>
        <div className="rounded-lg border border-red-300 bg-red-50 p-3">
          <p className="text-[10px] font-semibold uppercase text-red-700">Mapel Belum Terbit</p>
          <p className="mt-1 text-xl font-extrabold text-red-700">{summary.unpublished}</p>
          <p className="text-[10px] text-red-600">Perlu tindak lanjut guru pengampu</p>
        </div>
        <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-3">
          <p className="text-[10px] font-semibold uppercase text-indigo-700">Kelas Terisi / Belum</p>
          <p className="mt-1 text-xl font-extrabold text-indigo-900">
            {summary.filledSlots}
            <span className="text-sm font-semibold text-red-700"> / {summary.missingSlots}</span>
          </p>
          <p className="text-[10px] text-indigo-700">
            Dari total {summary.totalSlots} pasangan mapel–kelas
          </p>
        </div>
      </div>

      {/* Pengingat Otomatis ke Pengumuman Ruang Guru */}
      {missingSubjects.length > 0 && (
        <div className="rounded-lg border border-rose-300 bg-rose-50 px-3.5 py-2.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              <p className="font-bold text-rose-900">
                Terdeteksi {summary.unpublished} mapel belum terbit &amp; {summary.partialPublished} mapel belum lengkap ({summary.missingSlots} slot merah)
              </p>
              <p className="text-[11px] text-rose-800">
                Kirim pengingat otomatis ke <strong>Pengumuman Ruang Guru</strong> agar guru pengampu segera mengumpulkan soal di aplikasi ini.
              </p>
            </div>
            <button
              type="button"
              disabled={reminding}
              onClick={() => void handlePublishExamReminder()}
              className="inline-flex items-center gap-1.5 rounded-md bg-rose-700 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-rose-800 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              {reminding ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Megaphone className="h-3.5 w-3.5" />
              )}
              <span>Umumkan Pengingat ke Pengumuman Guru</span>
            </button>
          </div>
          {remindNotice && <NoticeBanner variant={remindNotice.variant} message={remindNotice.message} />}
        </div>
      )}

      {/* Filter & Pencarian */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all' as const, label: `Semua (${subjectRows.length})` },
            { id: 'published' as const, label: `Sudah Terbit (${summary.publishedAny})` },
            {
              id: 'unpublished' as const,
              label: `Belum Terbit / Kurang (${summary.unpublished + summary.partialPublished})`,
            },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setStatusFilter(btn.id)}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                statusFilter === btn.id
                  ? btn.id === 'unpublished'
                    ? 'border-red-600 bg-red-600 text-white'
                    : btn.id === 'published'
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari mapel atau nama guru..."
            className="w-full rounded-md border border-slate-300 pl-8 pr-3 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Legenda */}
      <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded border border-emerald-400 bg-emerald-100" />
          <strong>Sudah Terbit</strong> (siap dipakai di Ruang Ujian Semester)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded border border-red-400 bg-red-100" />
          <strong className="text-red-700">Belum Terbit</strong> (guru belum menerbitkan soal untuk kelas tersebut)
        </span>
      </div>

      {/* Tabel Status Mapel & Kelas */}
      {loading && packets.length === 0 ? (
        <div className="rounded border border-slate-200 bg-slate-50 py-8 text-center text-slate-500">
          Memuat status penerbitan soal dari Bank Soal Guru...
        </div>
      ) : filteredRows.length === 0 ? (
        <div className="rounded border border-dashed border-slate-200 bg-slate-50 py-6 text-center text-slate-500">
          Tidak ada mata pelajaran yang sesuai dengan filter pencarian.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[760px] border-collapse">
            <thead>
              <tr className="bg-slate-100 text-left text-slate-700">
                <th className="border-b border-slate-200 px-3 py-2 w-[230px]">Mata Pelajaran</th>
                <th className="border-b border-slate-200 px-3 py-2 w-[150px]">Status</th>
                <th className="border-b border-slate-200 px-3 py-2 w-[160px]">Guru Penerbit</th>
                <th className="border-b border-slate-200 px-3 py-2">
                  Status Per Ruang Kelas ({visibleClasses.length} Kelas)
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => {
                const isExpanded = Boolean(expandedSubjects[row.subjectName]);
                const classesToShow = isExpanded
                  ? visibleClasses
                  : row.isUnpublished
                    ? visibleClasses.slice(0, 12)
                    : visibleClasses.slice(0, 15);
                const hiddenCount = Math.max(0, visibleClasses.length - classesToShow.length);

                return (
                  <tr
                    key={row.subjectName}
                    className={`border-b border-slate-100 align-top ${
                      row.isUnpublished
                        ? 'bg-red-50/60'
                        : row.isPartiallyPublished
                          ? 'bg-amber-50/30'
                          : 'bg-white'
                    }`}
                  >
                    <td className="px-3 py-2.5">
                      <div
                        className={`font-bold ${
                          row.isUnpublished ? 'text-red-800' : 'text-navy-900'
                        }`}
                      >
                        {row.subjectName}
                      </div>
                      <div className="mt-0.5 text-[10px] text-slate-600">
                        {row.matchedPackets.length} paket · {row.publishedClasses.length}/
                        {visibleClasses.length} kelas terbit
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      {row.isFullyPublished ? (
                        <span className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Sudah Terbit
                        </span>
                      ) : row.isPartiallyPublished ? (
                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" />
                            Terbit ({row.publishedClasses.length} kls)
                          </span>
                          <span className="inline-flex items-center gap-1 rounded border border-red-300 bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700">
                            <AlertCircle className="h-3 w-3" />
                            Belum Terbit ({row.unpublishedClasses.length} kls)
                          </span>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded border border-red-300 bg-red-100 px-2 py-0.5 text-[11px] font-bold text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" />
                          Belum Terbit
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      {row.publishers.length > 0 ? (
                        <div>
                          <div className="font-medium text-slate-800">
                            {row.publishers.join(', ')}
                          </div>
                          {row.latestPublishedAt && (
                            <div className="text-[10px] text-slate-500">
                              {new Date(row.latestPublishedAt).toLocaleDateString('id-ID', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="font-semibold text-red-600">Belum ada guru menerbitkan</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex flex-wrap gap-1">
                        {classesToShow.map((cls) => {
                          const published = row.publishedClasses.includes(cls);
                          return (
                            <span
                              key={cls}
                              title={
                                published
                                  ? `${row.subjectName} Kelas ${cls}: Sudah Terbit`
                                  : `${row.subjectName} Kelas ${cls}: Belum Terbit`
                              }
                              className={`inline-flex items-center gap-0.5 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${
                                published
                                  ? 'border-emerald-300 bg-emerald-100 text-emerald-900'
                                  : 'border-red-300 bg-red-100 text-red-700'
                              }`}
                            >
                              {cls}
                              {!published && <span className="font-normal"> (Belum Terbit)</span>}
                            </span>
                          );
                        })}
                        {hiddenCount > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSubjects((prev) => ({
                                ...prev,
                                [row.subjectName]: true,
                              }))
                            }
                            className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[10px] font-semibold text-indigo-700 hover:bg-indigo-50 cursor-pointer"
                          >
                            +{hiddenCount} kelas lainnya
                          </button>
                        )}
                        {isExpanded && visibleClasses.length > 15 && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSubjects((prev) => ({
                                ...prev,
                                [row.subjectName]: false,
                              }))
                            }
                            className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            Ringkas
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
