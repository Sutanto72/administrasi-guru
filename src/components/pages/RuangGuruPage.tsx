import { useEffect, useState } from 'react';
import { ArrowRight, RefreshCw, Shuffle, Download, FileText, Video, Lock, Users, ExternalLink, Eye } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import {
  ASSESSMENT_PRESETS,
  CLASSROOM_NAMES,
  SCHOOL_IDENTITY,
  SUBJECT_NAMES,
} from '../../lib/constants';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';
import { getMenuTheme } from '../../lib/menuColors';
import type { AuthUser, StudentRecord, SystemStatus } from '../../types/app';
import { AiAssistantBox } from '../ui/AiAssistantBox';
import { AiVideoStudio } from '../ui/AiVideoStudio';
import { MediaLinkEmbedSection } from '../ui/MediaLinkEmbedSection';
import { NoticeBanner } from '../ui/NoticeBanner';
import { AbsensiJurnalPanel } from '../features/AbsensiJurnalPanel';
import { NilaiKktpPanel } from '../features/NilaiKktpPanel';
import { JadwalKalenderPanel } from '../features/JadwalKalenderPanel';
import { PengumumanPanel } from '../features/PengumumanPanel';
import { TugasSiswaPanel } from '../features/TugasSiswaPanel';
import { GuruPiketPanel } from '../features/GuruPiketPanel';
import { AbsensiGuruPanel } from '../features/AbsensiGuruPanel';
import { KesiswaanMonitoringPanel } from '../features/KesiswaanMonitoringPanel';
import { SarprasReportPanel } from '../features/SarprasReportPanel';
import { HumasVisitPanel } from '../features/HumasVisitPanel';
import { PerangkatReferensiPanel } from '../features/PerangkatReferensiPanel';
import { PembinaanBerjenjangPanel } from '../features/PembinaanBerjenjangPanel';
import { NotulenRapatPanel } from '../features/NotulenRapatPanel';
import { SuratPerjanjianPanel } from '../features/SuratPerjanjianPanel';
import { PembagianTugasPanel } from '../features/PembagianTugasPanel';
import { LaporanWaliKelasPanel } from '../features/LaporanWaliKelasPanel';
import { WaliKelasAttendancePanel } from '../features/WaliKelasAttendancePanel';
import { PengawasUjianPanel } from '../features/PengawasUjianPanel';
import { KepanitiaanUjianPanel } from '../features/KepanitiaanUjianPanel';
import { BankSoalLibraryPanel } from '../features/BankSoalLibraryPanel';
import { BahanAjarLibraryPanel } from '../features/BahanAjarLibraryPanel';
import { BahanBacaanGeneratorPanel } from '../features/BahanBacaanGeneratorPanel';
import { TugasKelompokLibraryPanel } from '../features/TugasKelompokLibraryPanel';
import { VideoPembelajaranLibraryPanel } from '../features/VideoPembelajaranLibraryPanel';
import { PembinaanOsnOsisEkskulPanel } from '../features/PembinaanOsnOsisEkskulPanel';
import { GuruAnnouncementPanel } from '../features/GuruAnnouncementPanel';
import { RuangGuruTuDatabaseSiswaPanel } from '../features/RuangGuruTuDatabaseSiswaPanel';
import { RuangMuridPage } from './RuangMuridPage';
import { QuickGuruAnnouncementBar } from '../ui/QuickGuruAnnouncementBar';
import {
  fetchGuruAnnouncements,
  GURU_ANN_UPDATED_EVENT,
  loadReadGuruAnnouncementIds,
} from '../../lib/guruAnnouncements';
import type { BankSoalPresetId } from '../../lib/bankSoalTypes';

interface RuangGuruPageProps {
  user: AuthUser | null;
  systemStatus: SystemStatus | null;
  onOpenLogin: () => void;
  onOpenSetup?: () => void;
  openTabSignal?: { tab: 'pengumuman-guru'; seq: number } | null;
}

type GuruTab =
  | 'pengumuman-guru'
  | 'mapel'
  | 'perangkat'
  | 'absensi-jurnal'
  | 'nilai-kktp'
  | 'tugas-pengumuman'
  | 'jadwal-kalender'
  | 'bank-soal'
  | 'kelompok'
  | 'video'
  | 'piket'
  | 'wali-kelas'
  | 'bk'
  | 'waka'
  | 'kepsek-rapat'
  | 'pengawas'
  | 'kepanitiaan'
  | 'pembinaan-osn'
  | 'ruang-osis'
  | 'ekstrakurikuler'
  | 'rumah-pendidik';

export function RuangGuruPage({
  user,
  systemStatus,
  onOpenLogin,
  onOpenSetup,
  openTabSignal,
}: RuangGuruPageProps) {
  const [tab, setTab] = useState<GuruTab>('perangkat');
  const [previewAsTu, setPreviewAsTu] = useState(false);
  const [previewAsMurid, setPreviewAsMurid] = useState(false);
  const [unreadGuruAnnCount, setUnreadGuruAnnCount] = useState(0);
  const [selectedSubject, setSelectedSubject] = useState(SUBJECT_NAMES[2]);
  const [selectedGrade, setSelectedGrade] = useState<'X' | 'XI' | 'XII'>('X');
  const [selectedClass, setSelectedClass] = useState('X1');
  const [selectedSemester, setSelectedSemester] = useState<'Ganjil' | 'Genap'>(() => SCHOOL_IDENTITY.defaultSemester);
  const [chapter, setChapter] = useState('Bab 1');
  const [docType, setDocType] = useState('Modul Ajar/RPP');
  const [assessmentPreset, setAssessmentPreset] = useState(ASSESSMENT_PRESETS[0].id);
  const [videoRefreshKey, setVideoRefreshKey] = useState(0);
  const [bahanAjarRefreshKey, setBahanAjarRefreshKey] = useState(0);
  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'info' | 'warning'; message: string } | null>(null);

  // CBT Token Rotation State
  const [tokenInfo, setTokenInfo] = useState<{ token: string; expiresAt: string } | null>(null);
  const [rotatingToken, setRotatingToken] = useState(false);

  // Group Generator State (from real Supabase students)
  const [classStudents, setClassStudents] = useState<StudentRecord[]>([]);
  const [groupSize, setGroupSize] = useState(7);
  const [groups, setGroups] = useState<Array<{ name: string; members: StudentRecord[] }>>([]);
  const [lockedGroups, setLockedGroups] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(false);

  // Waka, Wali Kelas, BK & Kepala Sekolah sub-units
  const [wakaUnit, setWakaUnit] = useState<'Kurikulum' | 'Kesiswaan' | 'Sarpras' | 'Humas'>('Kurikulum');
  const [kurikulumSection, setKurikulumSection] = useState<'pembagian' | 'absensi'>('pembagian');
  const [walasSection, setWalasSection] = useState<'poin' | 'daftar-hadir' | 'laporan' | 'sarpras' | 'humas' | 'ai'>('daftar-hadir');
  const [bkSection, setBkSection] = useState<'poin' | 'panggilan' | 'humas' | 'ai'>('poin');
  const [kesiswaanSection, setKesiswaanSection] = useState<'monitoring' | 'perjanjian' | 'panggilan'>('monitoring');
  const [kepsekSection, setKepsekSection] = useState<'pembinaan' | 'notulen'>('notulen');

  const dbConnected = systemStatus?.supabase.status === 'Terhubung';
  const presetObj = ASSESSMENT_PRESETS.find((p) => p.id === assessmentPreset) || ASSESSMENT_PRESETS[0];

  useEffect(() => {
    if (openTabSignal?.tab) {
      setPreviewAsTu(false);
      setPreviewAsMurid(false);
      setTab(openTabSignal.tab);
      setNotice(null);
    }
  }, [openTabSignal]);

  useEffect(() => {
    let active = true;
    const syncUnread = async () => {
      try {
        const list = await fetchGuruAnnouncements();
        if (!active) return;
        const readIds = loadReadGuruAnnouncementIds();
        setUnreadGuruAnnCount(list.filter((item) => !readIds.has(item.id)).length);
      } catch {
        // abaikan jika server sedang tidak terjangkau
      }
    };
    void syncUnread();
    const handler = () => void syncUnread();
    window.addEventListener(GURU_ANN_UPDATED_EVENT, handler);
    return () => {
      active = false;
      window.removeEventListener(GURU_ANN_UPDATED_EVENT, handler);
    };
  }, []);

  async function handleRotateToken() {
    setRotatingToken(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ token: string; expiresAt: string }>('/api/exams/token/rotate', {
        method: 'POST',
      });
      setTokenInfo(res);
      setNotice({
        variant: 'success',
        message: 'Token ujian baru berhasil diterbitkan dan berlaku selama 15 menit. Perubahan token tidak menghapus jawaban siswa.',
      });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menerbitkan token ujian.' });
    } finally {
      setRotatingToken(false);
    }
  }

  async function loadStudentsForGrouping() {
    setLoadingStudents(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ data: StudentRecord[] }>(`/api/students?className=${encodeURIComponent(selectedClass)}`);
      setClassStudents(res.data);
      if (res.data.length === 0) {
        setGroups([]);
        setNotice({ variant: 'info', message: `Belum ada data siswa kelas ${selectedClass} di database Supabase.` });
      } else {
        generateGroups(res.data, groupSize);
      }
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memuat daftar siswa kelas.' });
    } finally {
      setLoadingStudents(false);
    }
  }

  function generateGroups(list: StudentRecord[], size: number) {
    if (lockedGroups || list.length === 0) return;
    const shuffled = [...list];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const result: Array<{ name: string; members: StudentRecord[] }> = [];
    for (let i = 0; i < shuffled.length; i += size) {
      result.push({
        name: `Kelompok ${result.length + 1}`,
        members: shuffled.slice(i, i + size),
      });
    }
    setGroups(result);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-navy-900">Ruang Guru & Pejabat Sekolah</h2>
          <p className="mt-1 text-sm text-slate-600">
            {user ? `Selamat datang, ${user.fullName}` : 'Masuk untuk menyimpan perangkat ajar & mengakses data kelas'} · Tahun Ajaran {SCHOOL_IDENTITY.defaultAcademicYear} · Semester {selectedSemester}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPreviewAsMurid((prev) => {
                const next = !prev;
                if (next) setPreviewAsTu(false);
                return next;
              });
              setNotice(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold shadow-sm transition-all cursor-pointer whitespace-nowrap ${
              previewAsMurid
                ? 'border-teal-800 bg-teal-800 text-white hover:bg-teal-900'
                : 'border-teal-600 bg-teal-600 text-white hover:bg-teal-700'
            }`}
          >
            <Eye className="h-4 w-4" />
            <span>{previewAsMurid ? 'Tutup Lihat Murid' : 'Lihat Sebagai Murid'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPreviewAsTu((prev) => {
                const next = !prev;
                if (next) setPreviewAsMurid(false);
                return next;
              });
              setNotice(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold shadow-sm transition-all cursor-pointer whitespace-nowrap ${
              previewAsTu
                ? 'border-indigo-700 bg-indigo-700 text-white hover:bg-indigo-800'
                : 'border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            <Eye className="h-4 w-4" />
            <span>{previewAsTu ? 'Tutup Lihat Tata Usaha' : 'Lihat Sebagai Tata Usaha'}</span>
          </button>
          {!user && (
            <button
              type="button"
              onClick={onOpenLogin}
              className="rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer whitespace-nowrap"
            >
              Masuk Akun Guru
            </button>
          )}
        </div>
      </div>

      {previewAsMurid ? (
        <RuangMuridPage
          user={user}
          systemStatus={systemStatus}
          onOpenLogin={onOpenLogin}
          initialSubject={selectedSubject}
          isTeacherPreview
          onExitPreview={() => setPreviewAsMurid(false)}
        />
      ) : previewAsTu ? (
        <RuangGuruTuDatabaseSiswaPanel
          user={user}
          dbConnected={dbConnected}
          onClose={() => setPreviewAsTu(false)}
          onOpenLogin={onOpenLogin}
          onOpenSetup={onOpenSetup}
        />
      ) : (
        <>

      {/* Konteks Pembelajaran Global */}
      <div className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Mata Pelajaran</label>
          <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
            {SUBJECT_NAMES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Jenjang / Fase</label>
          <select value={selectedGrade} onChange={(e) => setSelectedGrade(e.target.value as 'X' | 'XI' | 'XII')} className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
            <option value="X">Kelas X (Fase E)</option>
            <option value="XI">Kelas XI (Fase F)</option>
            <option value="XII">Kelas XII (Fase F)</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Kelas Aktif</label>
          <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
            {CLASSROOM_NAMES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Semester</label>
          <select value={selectedSemester} onChange={(e) => setSelectedSemester(e.target.value as 'Ganjil' | 'Genap')} className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
            <option value="Ganjil">Ganjil</option>
            <option value="Genap">Genap</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Materi / BAB</label>
          <input value={chapter} onChange={(e) => setChapter(e.target.value)} className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs" />
        </div>
      </div>

      {/* Tabs Navigasi Ruang Guru */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'pengumuman-guru' as const, label: 'Pengumuman Guru' },
          { id: 'perangkat' as const, label: 'Perangkat Ajar AI' },
          { id: 'absensi-jurnal' as const, label: 'Absensi & Jurnal' },
          { id: 'nilai-kktp' as const, label: 'Nilai & KKTP' },
          { id: 'tugas-pengumuman' as const, label: 'Tugas & Pengumuman' },
          { id: 'jadwal-kalender' as const, label: 'Jadwal & Kalender' },
          { id: 'bank-soal' as const, label: 'Bank Soal AI' },
          { id: 'kelompok' as const, label: 'Tugas Kelompok' },
          { id: 'video' as const, label: 'Video Pembelajaran AI' },
          { id: 'piket' as const, label: 'Guru Piket' },
          { id: 'wali-kelas' as const, label: 'Wali Kelas' },
          { id: 'bk' as const, label: 'Bimbingan Konseling (BK)' },
          { id: 'waka' as const, label: 'Wakil Kepala Sekolah' },
          { id: 'kepsek-rapat' as const, label: 'Kepala Sekolah & Rapat Guru' },
          { id: 'pengawas' as const, label: 'Pengawas Ujian' },
          { id: 'kepanitiaan' as const, label: 'Kepanitiaan Ujian' },
          { id: 'pembinaan-osn' as const, label: 'Pembinaan OSN' },
          { id: 'ruang-osis' as const, label: 'Ruang OSIS' },
          { id: 'ekstrakurikuler' as const, label: 'Ekstrakurikuler' },
          { id: 'rumah-pendidik' as const, label: 'Rumah Pendidik / GTK' },
        ].map((t, idx) => {
          const theme = getMenuTheme(idx);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setNotice(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                tab === t.id ? theme.active : theme.inactive
              }`}
            >
              <span>{t.label}</span>
              {t.id === 'pengumuman-guru' && unreadGuruAnnCount > 0 && (
                <span className="rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                  {unreadGuruAnnCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {tab === 'pengumuman-guru' && (
        <GuruAnnouncementPanel user={user} onOpenLogin={onOpenLogin} />
      )}

      {tab === 'perangkat' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {['Capaian Pembelajaran (CP)', 'Tujuan Pembelajaran (TP)', 'Alur Tujuan Pembelajaran (ATP)', 'Modul Ajar/RPP', 'Bahan Ajar Siswa', 'Program Tahunan', 'Program Semester', 'Rubrik Penilaian Kelompok'].map((dt, idx) => {
              const theme = getMenuTheme(idx);
              return (
                <button
                  key={dt}
                  type="button"
                  onClick={() => setDocType(dt)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    docType === dt ? theme.active : theme.inactive
                  }`}
                >
                  {dt}
                </button>
              );
            })}
          </div>
          {docType === 'Bahan Ajar Siswa' ? (
            <>
              <BahanAjarLibraryPanel
                selectedSubject={selectedSubject}
                onChangeSubject={setSelectedSubject}
                selectedGrade={selectedGrade}
                selectedClass={selectedClass}
                selectedSemester={selectedSemester}
                user={user}
                refreshTrigger={bahanAjarRefreshKey}
              />
              <BahanBacaanGeneratorPanel
                selectedSubject={selectedSubject}
                selectedGrade={selectedGrade}
                selectedClass={selectedClass}
                selectedSemester={selectedSemester}
                defaultChapter={chapter}
                user={user}
                onOpenLogin={onOpenLogin}
                onPublished={() => setBahanAjarRefreshKey((k) => k + 1)}
              />
            </>
          ) : (
            <>
              <PerangkatReferensiPanel
                selectedGrade={selectedGrade}
                selectedSubject={selectedSubject}
                selectedSemester={selectedSemester}
                chapter={chapter}
                docType={docType}
                authorName={user?.fullName}
                authorNip={user?.nip || undefined}
              />
              <AiAssistantBox
                taskType="perangkat_ajar"
                title={`Generator ${docType} — ${selectedSubject} (${selectedGrade})`}
                placeholder="Jelaskan topik materi/BAB, model pembelajaran yang diinginkan, atau alokasi waktu..."
                defaultPrompt={`Susun ${docType} lengkap untuk mata pelajaran ${selectedSubject}, Kelas ${selectedGrade}, Semester ${selectedSemester}, Tahun Ajaran ${SCHOOL_IDENTITY.defaultAcademicYear}, materi ${chapter}, mengacu pada Panduan Mata Pelajaran resmi Kemendikdasmen (https://kurikulum.kemendikdasmen.go.id/panduan-mapel).`}
                context={{
                  Sekolah: SCHOOL_IDENTITY.schoolName,
                  MataPelajaran: selectedSubject,
                  Kelas: selectedGrade,
                  Semester: selectedSemester,
                  JenisDokumen: docType,
                  Materi: chapter,
                }}
                exportTitle={`${docType} - ${selectedSubject}`}
                exportSubtitle={`Kelas ${selectedGrade} · Semester ${selectedSemester} · Tahun Ajaran ${SCHOOL_IDENTITY.defaultAcademicYear}`}
                authorName={user?.fullName}
                authorNip={user?.nip || undefined}
              />
            </>
          )}
          <MediaLinkEmbedSection
            section="modul-ajar"
            title={`Sisipkan Link Video / Dokumen Modul Ajar — ${selectedSubject}`}
            description="Sudah punya video atau dokumen Modul Ajar di YouTube atau Google Drive? Tempel tautannya di sini agar dapat langsung diputar dan diakses dari aplikasi."
            subject={selectedSubject}
            grade={selectedGrade}
            addedBy={user?.fullName}
          />
        </div>
      )}

      {tab === 'bank-soal' && (
        <div className="space-y-5">
          <BankSoalLibraryPanel
            selectedSubject={selectedSubject}
            onChangeSubject={setSelectedSubject}
            selectedGrade={selectedGrade}
            selectedClass={selectedClass}
            selectedSemester={selectedSemester}
            presetId={assessmentPreset as BankSoalPresetId}
            onChangePreset={(next) => setAssessmentPreset(next)}
            user={user}
          />
          <NoticeBanner
            variant="info"
            message="Kunci jawaban dan pembahasan ujian aktif dipisahkan di server dan tidak pernah dikirim ke browser siswa sebelum jawaban dikumpulkan."
          />
        </div>
      )}

      {tab === 'kelompok' && (
        <div className="space-y-5">
          <TugasKelompokLibraryPanel
            selectedSubject={selectedSubject}
            onChangeSubject={setSelectedSubject}
            selectedGrade={selectedGrade}
            selectedClass={selectedClass}
            selectedSemester={selectedSemester}
            user={user}
          />
          <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-navy-900">Pembentukan Kelompok Otomatis — Kelas {selectedClass}</h3>
                <p className="text-xs text-slate-500">Target standar 7 siswa per kelompok dari data tunggal siswa Supabase.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="text-xs text-slate-600">
                  Ukuran:
                  <input
                    type="number"
                    min={2}
                    max={15}
                    value={groupSize}
                    onChange={(e) => setGroupSize(Math.max(2, Number(e.target.value) || 7))}
                    className="ml-1.5 w-14 rounded border border-slate-300 px-2 py-1 font-mono text-xs"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => void loadStudentsForGrouping()}
                  disabled={loadingStudents || !dbConnected || !user}
                  className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50 cursor-pointer"
                >
                  <Users className="h-3.5 w-3.5" />
                  <span>Muat & Susun</span>
                </button>
                <button
                  type="button"
                  onClick={() => generateGroups(classStudents, groupSize)}
                  disabled={lockedGroups || classStudents.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 disabled:opacity-40 cursor-pointer"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  <span>Acak Ulang</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLockedGroups((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>{lockedGroups ? 'Buka Kunci' : 'Kunci Kelompok'}</span>
                </button>
              </div>
            </div>
            {groups.length > 0 && (
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {groups.map((g) => (
                  <div key={g.name} className="rounded-md border border-slate-200 bg-slate-50 p-3.5">
                    <p className="text-sm font-bold text-navy-900">{g.name} ({g.members.length} siswa)</p>
                    <ul className="mt-2 space-y-1 text-xs text-slate-700">
                      {g.members.map((m) => (
                        <li key={m.id}>{m.full_name}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
          <AiAssistantBox
            taskType="perangkat_ajar"
            title="Generator Proyek / Praktik & Presentasi Kelompok"
            placeholder="Jelaskan jenis tugas (Proyek/Praktik atau Presentasi), topik materi, dan tenggat..."
            defaultPrompt={`Buatkan panduan tugas kelompok kategori Proyek/Praktik untuk mata pelajaran ${selectedSubject}, Kelas ${selectedGrade}, materi ${chapter}. Sertakan tema, tujuan, alat/bahan, langkah, pembagian peran untuk 7 siswa, jadwal, rubrik penilaian, dan format laporan.`}
          />
        </div>
      )}

      {tab === 'video' && (
        <div className="space-y-5">
          <VideoPembelajaranLibraryPanel
            selectedSubject={selectedSubject}
            onChangeSubject={setSelectedSubject}
            selectedGrade={selectedGrade}
            selectedClass={selectedClass}
            selectedSemester={selectedSemester}
            user={user}
            refreshTrigger={videoRefreshKey}
          />
          <NoticeBanner
            variant={systemStatus?.youtube.status === 'Terhubung' ? 'success' : systemStatus?.youtube.status === 'Gagal terhubung' ? 'error' : 'warning'}
            title={`Integrasi YouTube Data API: ${systemStatus?.youtube.status || 'Belum Terhubung'}`}
            message={
              systemStatus?.youtube.message ||
              `Kanal target: ${SCHOOL_IDENTITY.youtubeChannelUrl} (Channel ID: ${SCHOOL_IDENTITY.youtubeChannelId}). Video yang belum diverifikasi dan disetujui guru tidak akan otomatis dipublikasikan.`
            }
            action={
              onOpenSetup ? (
                <button
                  type="button"
                  onClick={onOpenSetup}
                  className="rounded-md border border-current/30 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  Atur &amp; Uji YouTube
                </button>
              ) : undefined
            }
          />
          <AiVideoStudio
            title={`Studio Video Pembelajaran AI — ${selectedSubject}`}
            contextTitle={`${selectedSubject} Kelas ${selectedGrade} — ${chapter}`}
            placeholder="Jelaskan konsep utama materi, contoh nyata, dan gaya penyampaian video..."
            defaultPrompt={`Video pembelajaran materi ${chapter} mata pelajaran ${selectedSubject} untuk siswa Kelas ${selectedGrade} SMA, lengkap dengan pembuka menarik, poin inti, contoh penerapan, dan rangkuman.`}
            publishConfig={{
              enabled: true,
              subjectName: selectedSubject,
              gradeLevel: selectedGrade,
              semester: selectedSemester,
              chapter,
              teacherName: user?.fullName,
              teacherEmail: user?.email,
              onPublished: () => setVideoRefreshKey((k) => k + 1),
            }}
          />
          <MediaLinkEmbedSection
            section="video-pembelajaran"
            title={`Koleksi Link Video Pembelajaran — ${selectedSubject}`}
            description="Tempel link video yang sudah Anda miliki (YouTube, Google Drive, Vimeo, atau file MP4) agar bisa langsung diputar di dalam aplikasi."
            subject={selectedSubject}
            grade={selectedGrade}
            addedBy={user?.fullName}
            defaultExpandedForm
          />
        </div>
      )}

      {tab === 'piket' && (
        <GuruPiketPanel
          user={user}
          dbConnected={dbConnected}
          onOpenLogin={onOpenLogin}
          onOpenSetup={onOpenSetup}
        />
      )}

      {tab === 'wali-kelas' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-sky-200 bg-sky-50/70 px-4 py-2.5 text-xs">
            <p className="text-slate-700">
              <strong className="text-navy-900">Ruang Wali Kelas (Proses 1 · 50–100 poin):</strong>{' '}
              Semua catatan poin, sarpras kelas, dan penjengukan siswa sakit tetap terhubung otomatis dengan <strong>BK</strong>, <strong>Waka Kesiswaan</strong>, <strong>Waka Sarpras</strong>, <strong>Waka Humas</strong>, dan <strong>Kepala Sekolah</strong>.
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setTab('bk')}
                className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-sky-100 cursor-pointer whitespace-nowrap"
              >
                <span>Buka Ruang BK</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setWakaUnit('Kesiswaan');
                  setTab('waka');
                }}
                className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-sky-100 cursor-pointer whitespace-nowrap"
              >
                <span>Buka Waka Kesiswaan</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'daftar-hadir' as const, label: 'Daftar Hadir Siswa (↔ Guru Piket · 1 Semester)' },
              { id: 'poin' as const, label: 'Poin & Pembinaan Kelas (↔ BK & Kesiswaan)' },
              { id: 'laporan' as const, label: 'Laporan Program Kerja Wali Kelas (AI · PDF · Word · HP · Drive)' },
              { id: 'sarpras' as const, label: 'Laporan Sarpras Kelas (↔ Sarpras)' },
              { id: 'humas' as const, label: 'Penjengukan Siswa Sakit (↔ Humas)' },
              { id: 'ai' as const, label: 'Pendampingan AI Wali Kelas' },
            ].map((s, idx) => {
              const theme = getMenuTheme(idx + 3);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setWalasSection(s.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    walasSection === s.id ? theme.active : theme.inactive
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          {walasSection === 'daftar-hadir' && (
            <WaliKelasAttendancePanel
              user={user}
              dbConnected={dbConnected}
              defaultClass={selectedClass}
              defaultSemester={selectedSemester}
              onOpenLogin={onOpenLogin}
              onOpenSetup={onOpenSetup}
            />
          )}

          {walasSection === 'poin' && (
            <KesiswaanMonitoringPanel
              title="Ruang Wali Kelas — Monitoring Poin & Pembinaan (Proses 1: 50 / 75 / 100 Poin)"
              focusRole="wali_kelas"
              user={user}
              dbConnected={dbConnected}
              onOpenLogin={onOpenLogin}
              onOpenSetup={onOpenSetup}
            />
          )}

          {walasSection === 'laporan' && (
            <LaporanWaliKelasPanel user={user} defaultClass={selectedClass} />
          )}

          {walasSection === 'sarpras' && (
            <SarprasReportPanel
              mode="walas"
              defaultClass={selectedClass}
              user={user}
              dbConnected={dbConnected}
              onOpenLogin={onOpenLogin}
              onOpenSetup={onOpenSetup}
            />
          )}

          {walasSection === 'humas' && (
            <HumasVisitPanel
              mode="walas"
              defaultClass={selectedClass}
              user={user}
              dbConnected={dbConnected}
              onOpenLogin={onOpenLogin}
              onOpenSetup={onOpenSetup}
            />
          )}

          {walasSection === 'ai' && (
            <AiAssistantBox
              taskType="pembinaan_siswa"
              title="Asisten Pendampingan Kelas — Wali Kelas"
              placeholder="Deskripsikan situasi umum kelas atau komunikasi dengan orang tua tanpa mencantumkan data pribadi sensitif siswa..."
              defaultPrompt={`Berikan panduan langkah pembinaan edukatif oleh Wali Kelas ${selectedClass} serta draf komunikasi yang sopan kepada orang tua terkait kedisiplinan dan motivasi belajar siswa.`}
            />
          )}
        </div>
      )}

      {tab === 'bk' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs">
            <p className="text-slate-700">
              <strong className="text-navy-900">Ruang Bimbingan Konseling / BK (Proses 2 · 125–175 poin):</strong>{' '}
              Terhubung otomatis dengan laporan dari <strong>Wali Kelas</strong> serta meneruskan eskalasi (≥ 200 poin) ke <strong>Waka Kesiswaan</strong>, <strong>Kepala Sekolah</strong>, dan <strong>Rapat Dewan Guru</strong>.
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setTab('wali-kelas')}
                className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
              >
                <span>Buka Ruang Wali Kelas</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setWakaUnit('Kesiswaan');
                  setTab('waka');
                }}
                className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
              >
                <span>Buka Waka Kesiswaan</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'poin' as const, label: 'Monitoring Poin & Tindak Lanjut (Proses 2)' },
              { id: 'panggilan' as const, label: 'Antrean Panggilan Ortu & Surat (↔ Walas & Waka)' },
              { id: 'humas' as const, label: 'Koordinasi Penjengukan (↔ Humas & Walas)' },
              { id: 'ai' as const, label: 'Rekomendasi Konseling AI' },
            ].map((s, idx) => {
              const theme = getMenuTheme(idx + 5);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setBkSection(s.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    bkSection === s.id ? theme.active : theme.inactive
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          {bkSection === 'poin' && (
            <KesiswaanMonitoringPanel
              title="Ruang Bimbingan Konseling (BK) — Monitoring & Pembinaan (Proses 2: 125 / 150 / 175 Poin)"
              focusRole="guru_bk"
              user={user}
              dbConnected={dbConnected}
              onOpenLogin={onOpenLogin}
              onOpenSetup={onOpenSetup}
            />
          )}

          {bkSection === 'panggilan' && (
            <PembinaanBerjenjangPanel
              focusRole="guru_bk"
              title="Koordinasi Panggilan Orang Tua — Guru BK (Terhubung Wali Kelas, Waka & Kepsek)"
              user={user}
              dbConnected={dbConnected}
              onOpenLogin={onOpenLogin}
              onOpenSetup={onOpenSetup}
            />
          )}

          {bkSection === 'humas' && (
            <HumasVisitPanel
              mode="walas"
              defaultClass={selectedClass}
              user={user}
              dbConnected={dbConnected}
              onOpenLogin={onOpenLogin}
              onOpenSetup={onOpenSetup}
            />
          )}

          {bkSection === 'ai' && (
            <div className="space-y-4">
              <NoticeBanner
                variant="info"
                title="Prinsip Etika Layanan Bimbingan Konseling"
                message="AI hanya memberikan rekomendasi pendekatan pembinaan yang mendidik dan proporsional. AI tidak membuat diagnosis psikologis otomatis. Catatan konseling sensitif dilindungi RLS khusus Guru BK."
              />
              <AiAssistantBox
                taskType="pembinaan_siswa"
                title="Rekomendasi Pendekatan Konseling — Guru BK"
                placeholder="Deskripsikan situasi umum perilaku/akademik tanpa mencantumkan nama lengkap atau data pribadi sensitif siswa..."
                defaultPrompt="Seorang siswa menunjukkan penurunan kehadiran dan pelanggaran tata tertib berulang dalam dua minggu terakhir. Berikan rekomendasi langkah layanan konseling edukatif dan agenda panggilan orang tua yang humanis."
              />
            </div>
          )}
        </div>
      )}

      {tab === 'waka' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['Kurikulum', 'Kesiswaan', 'Sarpras', 'Humas'] as const).map((u, idx) => {
              const theme = getMenuTheme(idx + 1);
              return (
                <button
                  key={u}
                  type="button"
                  onClick={() => setWakaUnit(u)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    wakaUnit === u ? theme.active : theme.inactive
                  }`}
                >
                  Waka {u}
                </button>
              );
            })}
          </div>
          <QuickGuruAnnouncementBar
            sourceUnit="waka"
            sourceLabel={`Wakil Kepala Sekolah (${wakaUnit})`}
            defaultTitle={`Informasi Bidang Waka ${wakaUnit}`}
            description={`Publikasikan arahan, jadwal, atau informasi penting dari Waka ${wakaUnit} langsung ke Pengumuman Ruang Guru.`}
            user={user}
          />
          {wakaUnit === 'Kurikulum' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'pembagian' as const, label: 'Pembagian Tugas & Jadwal Mengajar (Kode 1–56 · Revisi · Ramadhan)' },
                  { id: 'absensi' as const, label: 'Absensi & Rekap Kehadiran Guru' },
                ].map((s, idx) => {
                  const theme = getMenuTheme(idx + 7);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setKurikulumSection(s.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                        kurikulumSection === s.id ? theme.active : theme.inactive
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
              {kurikulumSection === 'pembagian' ? (
                <PembagianTugasPanel
                  user={user}
                  dbConnected={dbConnected}
                  onOpenLogin={onOpenLogin}
                />
              ) : (
                <AbsensiGuruPanel
                  mode="waka"
                  user={user}
                  dbConnected={dbConnected}
                  onOpenLogin={onOpenLogin}
                  onOpenSetup={onOpenSetup}
                />
              )}
            </div>
          )}
          {wakaUnit === 'Kesiswaan' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-200 bg-rose-50/60 px-4 py-2.5 text-xs">
                <p className="text-slate-700">
                  <strong className="text-navy-900">Ruang Waka Kesiswaan (Proses 3 · SP I · 200–250 poin):</strong>{' '}
                  Terhubung otomatis dengan <strong>Wali Kelas</strong> (Proses 1), <strong>BK</strong> (Proses 2), serta meneruskan eskalasi (≥ 300 poin) ke <strong>Kepala Sekolah</strong> &amp; <strong>Rapat Dewan Guru</strong>.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTab('wali-kelas')}
                    className="inline-flex items-center gap-1 rounded-md border border-rose-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                  >
                    <span>Buka Ruang Wali Kelas</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('bk')}
                    className="inline-flex items-center gap-1 rounded-md border border-rose-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                  >
                    <span>Buka Ruang BK</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setKepsekSection('pembinaan');
                      setTab('kepsek-rapat');
                    }}
                    className="inline-flex items-center gap-1 rounded-md border border-rose-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                  >
                    <span>Buka Kepsek &amp; Rapat Guru</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'monitoring' as const, label: 'Monitoring Poin & Pembinaan (Proses 3)' },
                  { id: 'perjanjian' as const, label: 'Surat Perjanjian Bermaterai (Foto → Word & PDF)' },
                  { id: 'panggilan' as const, label: 'Antrean Panggilan & SP I (↔ Walas, BK & Kepsek)' },
                ].map((s, idx) => {
                  const theme = getMenuTheme(idx + 4);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setKesiswaanSection(s.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                        kesiswaanSection === s.id ? theme.active : theme.inactive
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>

              {kesiswaanSection === 'monitoring' && (
                <KesiswaanMonitoringPanel
                  title="Monitoring Siswa — Waka Kesiswaan (Proses 3 · SP I · Terhubung Walas, BK & Kepsek)"
                  focusRole="waka_kesiswaan"
                  user={user}
                  dbConnected={dbConnected}
                  onOpenLogin={onOpenLogin}
                  onOpenSetup={onOpenSetup}
                />
              )}

              {kesiswaanSection === 'perjanjian' && (
                <SuratPerjanjianPanel
                  user={user}
                  dbConnected={dbConnected}
                  defaultClass={selectedClass}
                />
              )}

              {kesiswaanSection === 'panggilan' && (
                <PembinaanBerjenjangPanel
                  focusRole="waka_kesiswaan"
                  title="Koordinasi Panggilan Orang Tua & SP I — Waka Kesiswaan (Proses 3)"
                  user={user}
                  dbConnected={dbConnected}
                  onOpenLogin={onOpenLogin}
                  onOpenSetup={onOpenSetup}
                />
              )}
            </div>
          )}
          {wakaUnit === 'Sarpras' && (
            <SarprasReportPanel
              mode="waka"
              defaultClass={selectedClass}
              user={user}
              dbConnected={dbConnected}
              onOpenLogin={onOpenLogin}
              onOpenSetup={onOpenSetup}
            />
          )}
          {wakaUnit === 'Humas' && (
            <HumasVisitPanel
              mode="waka"
              defaultClass={selectedClass}
              user={user}
              dbConnected={dbConnected}
              onOpenLogin={onOpenLogin}
              onOpenSetup={onOpenSetup}
            />
          )}
          <AiAssistantBox
            taskType="dokumen_waka"
            title={`Asisten Konsep Dokumen — Waka ${wakaUnit}`}
            placeholder={`Jelaskan program kerja, laporan, jadwal, atau surat resmi bidang Waka ${wakaUnit}...`}
            defaultPrompt={`Susun kerangka program kerja semester bidang Waka ${wakaUnit} untuk SMAN 2 Buay Bahuga Tahun Ajaran ${SCHOOL_IDENTITY.defaultAcademicYear}.`}
            exportTitle={`Program Kerja Waka ${wakaUnit}`}
            exportSubtitle={`SMAN 2 Buay Bahuga · Tahun Ajaran ${SCHOOL_IDENTITY.defaultAcademicYear}`}
          />
        </div>
      )}

      {tab === 'kepsek-rapat' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'notulen' as const, label: 'Notulen Rapat (Foto → Word & PDF)' },
              { id: 'pembinaan' as const, label: 'Pembinaan Berjenjang (Proses 4 · SP II & Proses 5 · Rapat Guru)' },
            ].map((s, idx) => {
              const theme = getMenuTheme(idx + 9);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setKepsekSection(s.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    kepsekSection === s.id ? theme.active : theme.inactive
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          {kepsekSection === 'notulen' && <NotulenRapatPanel user={user} />}

          {kepsekSection === 'pembinaan' && (
            <PembinaanBerjenjangPanel
              focusRole="kepala_sekolah"
              title="Ruang Kepala Sekolah (Proses 4 · SP II) & Rapat Dewan Guru (Proses 5 · SP III / Pengembalian)"
              user={user}
              dbConnected={dbConnected}
              onOpenLogin={onOpenLogin}
              onOpenSetup={onOpenSetup}
            />
          )}
        </div>
      )}

      {tab === 'pengawas' && (
        <PengawasUjianPanel
          user={user}
          dbConnected={dbConnected}
          defaultClass={selectedClass}
          defaultSubject={selectedSubject}
          defaultSemester={selectedSemester}
        />
      )}

      {tab === 'kepanitiaan' && (
        <KepanitiaanUjianPanel
          user={user}
          dbConnected={dbConnected}
        />
      )}

      {tab === 'pembinaan-osn' && (
        <PembinaanOsnOsisEkskulPanel section="osn" mode="pembina" user={user} dbConnected={dbConnected} addedBy={user?.fullName} />
      )}

      {tab === 'ruang-osis' && (
        <PembinaanOsnOsisEkskulPanel section="osis" mode="pembina" user={user} dbConnected={dbConnected} addedBy={user?.fullName} />
      )}

      {tab === 'ekstrakurikuler' && (
        <PembinaanOsnOsisEkskulPanel section="ekskul" mode="pembina" user={user} dbConnected={dbConnected} addedBy={user?.fullName} />
      )}

      {tab === 'absensi-jurnal' && (
        <AbsensiJurnalPanel
          user={user}
          dbConnected={dbConnected}
          selectedClass={selectedClass}
          selectedSubject={selectedSubject}
          selectedSemester={selectedSemester}
          onOpenLogin={onOpenLogin}
          onOpenSetup={onOpenSetup}
        />
      )}

      {tab === 'nilai-kktp' && (
        <NilaiKktpPanel
          user={user}
          dbConnected={dbConnected}
          selectedClass={selectedClass}
          selectedSubject={selectedSubject}
          selectedSemester={selectedSemester}
          onOpenLogin={onOpenLogin}
        />
      )}

      {tab === 'jadwal-kalender' && (
        <JadwalKalenderPanel
          user={user}
          dbConnected={dbConnected}
          defaultClass={selectedClass}
          defaultSemester={selectedSemester}
          onOpenSetup={onOpenSetup}
        />
      )}

      {tab === 'tugas-pengumuman' && (
        <div className="space-y-6">
          <TugasSiswaPanel
            mode="teacher"
            user={user}
            dbConnected={dbConnected}
            selectedClass={selectedClass}
            selectedSubject={selectedSubject}
            onOpenLogin={onOpenLogin}
          />
          <PengumumanPanel
            user={user}
            dbConnected={dbConnected}
            allowManage
            onOpenSetup={onOpenSetup}
          />
        </div>
      )}
      {tab === 'rumah-pendidik' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="text-base font-semibold text-navy-900">Pusat Bantuan Pembelajaran GTK</h3>
            <p className="mt-1 text-xs text-slate-600">
              AI membantu menyusun kerangka refleksi berdasarkan pengalaman nyata guru — bukan mengarang pengalaman pribadi.
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium text-sky-700">
              <a
                href="https://rumah.pendidikan.go.id/ruang/gtk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                <span>Portal Ruang GTK</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://kurikulum.kemendikdasmen.go.id/panduan-mapel"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                <span>Panduan Mapel &amp; Kurikulum Kemendikdasmen</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
          <AiAssistantBox
            taskType="ruang_gtk"
            title="Tanya Jawab & Asisten Refleksi Guru"
            placeholder="Ceritakan pengalaman pembelajaran nyata Anda agar AI membantu merapikan refleksi..."
          />
        </div>
      )}
        </>
      )}
    </div>
  );
}
