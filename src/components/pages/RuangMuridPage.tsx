import { useState } from 'react';
import { ArrowLeft, Eye } from 'lucide-react';
import { SCHOOL_IDENTITY, SUBJECT_NAMES } from '../../lib/constants';
import { getMenuTheme } from '../../lib/menuColors';
import type { AuthUser, SystemStatus } from '../../types/app';
import { JadwalKalenderPanel } from '../features/JadwalKalenderPanel';
import { PengumumanPanel } from '../features/PengumumanPanel';
import { ProfilSiswaPanel } from '../features/ProfilSiswaPanel';
import { RuangMuridBankSoalPanel } from '../features/RuangMuridBankSoalPanel';
import { RuangMuridBahanAjarPanel } from '../features/RuangMuridBahanAjarPanel';
import { RuangMuridTugasKelompokPanel } from '../features/RuangMuridTugasKelompokPanel';
import { RuangMuridVideoPanel } from '../features/RuangMuridVideoPanel';
import { RuangUjianSemesterPanel } from '../features/RuangUjianSemesterPanel';
import { PembinaanOsnOsisEkskulPanel } from '../features/PembinaanOsnOsisEkskulPanel';

interface RuangMuridPageProps {
  user: AuthUser | null;
  systemStatus: SystemStatus | null;
  onOpenLogin: () => void;
  initialSubject?: string;
  isTeacherPreview?: boolean;
  onExitPreview?: () => void;
}

type MuridTab =
  | 'bahan-ajar'
  | 'video'
  | 'kuis-soal'
  | 'ujian-semester'
  | 'tugas-kelompok'
  | 'jadwal'
  | 'pengumuman'
  | 'profil'
  | 'osn'
  | 'osis'
  | 'ekskul';

export function RuangMuridPage({
  user,
  systemStatus,
  onOpenLogin,
  initialSubject,
  isTeacherPreview = false,
  onExitPreview,
}: RuangMuridPageProps) {
  const [tab, setTab] = useState<MuridTab>('bahan-ajar');
  const [selectedSubject, setSelectedSubject] = useState(
    initialSubject && SUBJECT_NAMES.includes(initialSubject) ? initialSubject : SUBJECT_NAMES[2],
  );

  const dbConnected = systemStatus?.supabase.status === 'Terhubung';
  const effectiveUser = isTeacherPreview ? null : user;

  return (
    <div className="space-y-6">
      {isTeacherPreview && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-teal-300 bg-gradient-to-r from-teal-50 via-white to-sky-50 px-4 py-3 shadow-xs">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 rounded-lg bg-teal-600 p-1.5 text-white shrink-0">
              <Eye className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-teal-900">
                Mode Lihat Sebagai Murid · Pratinjau Keseluruhan Ruang Murid
              </p>
              <p className="text-[11px] text-slate-600">
                Anda dapat memeriksa seluruh menu yang tampil ke murid (bahan bacaan, video, kuis, ujian, tugas, jadwal, pengumuman, OSN, OSIS, ekskul, dan profil) tanpa memindahkan data.
              </p>
            </div>
          </div>
          {onExitPreview && (
            <button
              type="button"
              onClick={onExitPreview}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-navy-800 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Ruang Guru</span>
            </button>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-navy-900">Ruang Murid</h2>
          <p className="mt-1 text-sm text-slate-600">
            {isTeacherPreview
              ? 'Tampilan pratinjau penuh sesuai sudut pandang murid'
              : user
                ? `Halo, ${user.fullName}`
                : 'Masuk dengan akun murid aktif untuk menyimpan progres dan data pribadi'}{' '}
            · Tahun Ajaran {SCHOOL_IDENTITY.defaultAcademicYear} · Semester {SCHOOL_IDENTITY.defaultSemester}
          </p>
        </div>
        {!user && !isTeacherPreview && (
          <button
            type="button"
            onClick={onOpenLogin}
            className="rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Masuk / Aktivasi Akun Murid
          </button>
        )}
      </div>

      {/* Tabs Navigasi Ruang Murid */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'bahan-ajar' as const, label: 'Bahan Bacaan Mapel' },
            { id: 'video' as const, label: 'Video Pembelajaran Mapel' },
            { id: 'kuis-soal' as const, label: 'Kuis & Latihan Mapel' },
            { id: 'ujian-semester' as const, label: 'Ruang Ujian Semester' },
            { id: 'tugas-kelompok' as const, label: 'Tugas Kelompok Mapel' },
            { id: 'jadwal' as const, label: 'Jadwal & Kalender' },
            { id: 'pengumuman' as const, label: 'Pengumuman Sekolah' },
            { id: 'osn' as const, label: 'Pembinaan OSN' },
            { id: 'osis' as const, label: 'Ruang OSIS' },
            { id: 'ekskul' as const, label: 'Ekstrakurikuler' },
            { id: 'profil' as const, label: 'Profil, Poin & Tata Tertib' },
          ].map((t, idx) => {
            const theme = getMenuTheme(idx + 2);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  tab === t.id ? theme.active : theme.inactive
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {(tab === 'bahan-ajar' || tab === 'video' || tab === 'tugas-kelompok' || tab === 'kuis-soal') && (
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium"
          >
            {SUBJECT_NAMES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        )}
      </div>

      {tab === 'bahan-ajar' && (
        <RuangMuridBahanAjarPanel
          user={effectiveUser}
          selectedSubject={selectedSubject}
          isTeacherPreview={isTeacherPreview}
        />
      )}

      {tab === 'video' && (
        <RuangMuridVideoPanel
          user={effectiveUser}
          selectedSubject={selectedSubject}
        />
      )}

      {tab === 'kuis-soal' && (
        <RuangMuridBankSoalPanel
          user={effectiveUser}
          selectedSubject={selectedSubject}
          isTeacherPreview={isTeacherPreview}
        />
      )}

      {tab === 'ujian-semester' && (
        <RuangUjianSemesterPanel user={effectiveUser} />
      )}

      {tab === 'tugas-kelompok' && (
        <RuangMuridTugasKelompokPanel
          user={effectiveUser}
          selectedSubject={selectedSubject}
        />
      )}

      {tab === 'jadwal' && (
        <JadwalKalenderPanel
          user={effectiveUser}
          dbConnected={dbConnected}
          readOnly
        />
      )}

      {tab === 'pengumuman' && (
        <PengumumanPanel
          user={effectiveUser}
          dbConnected={dbConnected}
          showClassFilter
        />
      )}

      {tab === 'osn' && (
        <PembinaanOsnOsisEkskulPanel section="osn" mode="murid" user={effectiveUser} dbConnected={dbConnected} addedBy={effectiveUser?.fullName} />
      )}

      {tab === 'osis' && (
        <PembinaanOsnOsisEkskulPanel section="osis" mode="murid" user={effectiveUser} dbConnected={dbConnected} addedBy={effectiveUser?.fullName} />
      )}

      {tab === 'ekskul' && (
        <PembinaanOsnOsisEkskulPanel section="ekskul" mode="murid" user={effectiveUser} dbConnected={dbConnected} addedBy={effectiveUser?.fullName} />
      )}

      {tab === 'profil' && (
        <ProfilSiswaPanel
          user={effectiveUser}
          dbConnected={dbConnected}
          onOpenLogin={onOpenLogin}
        />
      )}
    </div>
  );
}
