import { useState } from 'react';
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

export function RuangMuridPage({ user, systemStatus, onOpenLogin }: RuangMuridPageProps) {
  const [tab, setTab] = useState<MuridTab>('bahan-ajar');
  const [selectedSubject, setSelectedSubject] = useState(SUBJECT_NAMES[2]);

  const dbConnected = systemStatus?.supabase.status === 'Terhubung';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-navy-900">Ruang Murid</h2>
          <p className="mt-1 text-sm text-slate-600">
            {user ? `Halo, ${user.fullName}` : 'Masuk dengan akun murid aktif untuk menyimpan progres dan data pribadi'} · Tahun Ajaran {SCHOOL_IDENTITY.defaultAcademicYear} · Semester {SCHOOL_IDENTITY.defaultSemester}
          </p>
        </div>
        {!user && (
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
          user={user}
          selectedSubject={selectedSubject}
        />
      )}

      {tab === 'video' && (
        <RuangMuridVideoPanel
          user={user}
          selectedSubject={selectedSubject}
        />
      )}

      {tab === 'kuis-soal' && (
        <RuangMuridBankSoalPanel
          user={user}
          selectedSubject={selectedSubject}
        />
      )}

      {tab === 'ujian-semester' && (
        <RuangUjianSemesterPanel user={user} />
      )}

      {tab === 'tugas-kelompok' && (
        <RuangMuridTugasKelompokPanel
          user={user}
          selectedSubject={selectedSubject}
        />
      )}

      {tab === 'jadwal' && (
        <JadwalKalenderPanel
          user={user}
          dbConnected={dbConnected}
          readOnly
        />
      )}

      {tab === 'pengumuman' && (
        <PengumumanPanel
          user={user}
          dbConnected={dbConnected}
          showClassFilter
        />
      )}

      {tab === 'osn' && (
        <PembinaanOsnOsisEkskulPanel section="osn" mode="murid" user={user} dbConnected={dbConnected} addedBy={user?.fullName} />
      )}

      {tab === 'osis' && (
        <PembinaanOsnOsisEkskulPanel section="osis" mode="murid" user={user} dbConnected={dbConnected} addedBy={user?.fullName} />
      )}

      {tab === 'ekskul' && (
        <PembinaanOsnOsisEkskulPanel section="ekskul" mode="murid" user={user} dbConnected={dbConnected} addedBy={user?.fullName} />
      )}

      {tab === 'profil' && (
        <ProfilSiswaPanel
          user={user}
          dbConnected={dbConnected}
          onOpenLogin={onOpenLogin}
        />
      )}
    </div>
  );
}
