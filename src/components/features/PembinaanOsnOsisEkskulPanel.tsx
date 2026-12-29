import { useState } from 'react';
import { OSN_BRANCHES } from '../../lib/constants';
import { getMenuTheme } from '../../lib/menuColors';
import type { AuthUser } from '../../types/app';
import { AiAssistantBox } from '../ui/AiAssistantBox';
import { MediaLinkEmbedSection } from '../ui/MediaLinkEmbedSection';
import { QuickGuruAnnouncementBar } from '../ui/QuickGuruAnnouncementBar';
import { OsnPembinaPanel } from './OsnPembinaPanel';
import { OsnMuridPanel } from './OsnMuridPanel';
import { OsisLaporanKegiatanPanel } from './OsisLaporanKegiatanPanel';
import { OsisPanduanAgendaPanel } from './OsisPanduanAgendaPanel';
import { OsisSuratSuaraPanel } from './OsisSuratSuaraPanel';
import { EkskulProgramRabPanel } from './EkskulProgramRabPanel';
import { RohisTadarusPanel } from './RohisTadarusPanel';

export type PembinaanSection = 'osn' | 'osis' | 'ekskul';

interface PembinaanOsnOsisEkskulPanelProps {
  section: PembinaanSection;
  mode: 'pembina' | 'murid';
  user?: AuthUser | null;
  dbConnected?: boolean;
  addedBy?: string;
}

export function PembinaanOsnOsisEkskulPanel({
  section,
  mode,
  user = null,
  dbConnected = false,
  addedBy,
}: PembinaanOsnOsisEkskulPanelProps) {
  const [osnBranch, setOsnBranch] = useState(OSN_BRANCHES[0]);
  const [ekskulTab, setEkskulTab] = useState<'UKS' | 'PMR' | 'Rohis' | 'Pramuka'>('UKS');
  const isPembina = mode === 'pembina';

  return (
    <div className="space-y-4">
      <div
        className={`rounded-lg border px-4 py-2.5 text-xs ${
          isPembina
            ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
            : 'border-violet-200 bg-violet-50/70 text-violet-950'
        }`}
      >
        {isPembina ? (
          <p>
            <strong>Peran Pembimbing (Ruang Guru):</strong> Kelola{' '}
            {section === 'osn'
              ? 'token pribadi masing-masing pembimbing, bank soal, link materi untuk murid, hasil peserta, dan ruang evaluasi otomatis Olimpiade Sains Nasional (OSN)'
              : section === 'osis'
                ? 'panduan pemilihan & agenda utama tahunan OSIS (kirim ke Ruang Murid), generator surat suara siap cetak, laporan kegiatan OSIS dari siswa, serta tautan materi OSIS'
                : 'penyusunan Program Kerja & RAB (UKS, PMR, Rohis, Pramuka) berbasis AI untuk dikirim ke Ruang Murid, laporan kegiatan ekstrakurikuler dari siswa, serta tautan materi Ekstrakurikuler'}{' '}
            yang terhubung ke Ruang Murid.
          </p>
        ) : (
          <p>
            <strong>Ruang Murid — {section === 'osn' ? 'Pembinaan OSN (Berbasis Token)' : section === 'osis' ? 'Ruang OSIS' : 'Ekstrakurikuler'}:</strong>{' '}
            {section === 'osn'
              ? 'Masukkan token aktif dari pembimbing Anda untuk mengerjakan tes OSN, buka link materi kiriman pembimbing, dan lihat evaluasi hasil tes otomatis.'
              : section === 'osis'
                ? 'Akses panduan kegiatan, ide program OSIS, dan tempel link video dokumentasi atau materi untuk dikirim sebagai laporan kegiatan ke Ruang Guru (Ruang OSIS).'
                : `Akses Program Kerja & RAB resmi pembina ${ekskulTab}, lalu tempel link video latihan, foto, atau dokumentasi untuk dikirim sebagai laporan kegiatan ke Ruang Guru (Ekstrakurikuler ${ekskulTab}).`}
          </p>
        )}
      </div>

      {section === 'osn' && isPembina && (
        <div className="space-y-5">
          <QuickGuruAnnouncementBar
            sourceUnit="osn"
            sourceLabel={`Pembinaan OSN (${osnBranch})`}
            defaultTitle={`Informasi Pembinaan OSN ${osnBranch}`}
            description={`Kirim informasi jadwal latihan, pendampingan, atau seleksi OSN ${osnBranch} ke Pengumuman Ruang Guru.`}
            user={user}
          />
          <OsnPembinaPanel
            selectedBranch={osnBranch}
            onChangeBranch={setOsnBranch}
            user={user}
            dbConnected={dbConnected}
          />
        </div>
      )}

      {section === 'osn' && !isPembina && (
        <div className="space-y-5">
          <OsnMuridPanel user={user} />
        </div>
      )}

      {section === 'osis' && (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold text-navy-900">Panduan Digital Pemilihan OSIS</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Mencakup pembentukan panitia, tata tertib, pendaftaran &amp; verifikasi calon, kampanye, debat kandidat,
                denah TPS, kriteria suara sah/tidak sah, berita acara, dan mekanisme satu pemilih satu suara yang menjaga
                kerahasiaan pilihan.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold text-navy-900">Agenda Utama Tahunan OSIS</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Peringatan HUT Sekolah · Peringatan Hari Besar Nasional · HUT Kemerdekaan RI (17 Agustus) · Pelepasan
                Siswa Kelas XII (panitia, rundown, proposal, RAB, undangan, dokumentasi, dan surat suara).
              </p>
            </div>
          </div>
          {isPembina ? (
            <div className="space-y-4">
              <QuickGuruAnnouncementBar
                sourceUnit="osis"
                sourceLabel="Ruang OSIS"
                defaultTitle="Informasi Kegiatan OSIS"
                description="Sampaikan jadwal kegiatan, rapat panitia, atau koordinasi pembina OSIS ke Pengumuman Ruang Guru."
                user={user}
              />
              <OsisPanduanAgendaPanel mode="pembina" user={user} />
              <OsisSuratSuaraPanel user={user} />
            </div>
          ) : (
            <div className="space-y-4">
              <OsisPanduanAgendaPanel mode="murid" user={user} />
              <AiAssistantBox
                taskType="dokumen_waka"
                title="Asisten Ide Program & Kegiatan OSIS"
                defaultPrompt="Bantu susun ide kegiatan kreatif, susunan acara (rundown), dan draf proposal singkat untuk kegiatan OSIS SMAN 2 Buay Bahuga."
                exportTitle="Ide Program Kegiatan OSIS"
              />
            </div>
          )}
          <OsisLaporanKegiatanPanel
            mode={isPembina ? 'pembina' : 'murid'}
            user={user}
            dbConnected={dbConnected}
          />
          {isPembina && (
            <MediaLinkEmbedSection
              section="ekskul-osis"
              title="Tautan Video Dokumentasi & Materi Referensi Pembina OSIS"
              description="Tempel link video dokumentasi acara, debat kandidat, atau referensi resmi pembina OSIS dari YouTube / Google Drive."
              addedBy={addedBy}
            />
          )}
        </div>
      )}

      {section === 'ekskul' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['UKS', 'PMR', 'Rohis', 'Pramuka'] as const).map((e, idx) => {
              const theme = getMenuTheme(idx + 1);
              return (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEkskulTab(e)}
                  className={`rounded-md border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    ekskulTab === e ? theme.active : theme.inactive
                  }`}
                >
                  {e}
                </button>
              );
            })}
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-2">
            <h3 className="text-base font-semibold text-navy-900">Ekstrakurikuler {ekskulTab}</h3>
            {ekskulTab === 'UKS' && (
              <p className="text-sm text-slate-700">
                Program edukasi kesehatan, kebersihan lingkungan, dan dokumentasi. Data mitra: <strong>Puskesmas Sukabumi, Kecamatan Buay Bahuga, Kabupaten Way Kanan, Lampung</strong> (verifikasi kontak resmi sebelum publikasi).
              </p>
            )}
            {ekskulTab === 'PMR' && (
              <p className="text-sm text-slate-700">
                Keanggotaan, pelatihan pertolongan pertama, simulasi tanggap darurat sekolah, jadwal latihan, kegiatan sosial, dokumentasi, dan RAB.
              </p>
            )}
            {ekskulTab === 'Rohis' && (
              <p className="text-sm text-slate-700">
                Program pembinaan keagamaan, kajian rutin, <strong>membaca Al-Qur&apos;an setiap Jumat dengan target 1 juz</strong> sesuai pembagian, serta berbagi takjil pada bulan Ramadan.
              </p>
            )}
            {ekskulTab === 'Pramuka' && (
              <p className="text-sm text-slate-700">
                Struktur &amp; Dewan Ambalan, pelantikan Penegak Bantara, Laksana, SKK/TKK, Kemah Hari Pramuka sekitar 14 Agustus, serta koordinasi Saka Wira Kartika / Koramil setempat setelah koordinasi resmi.
              </p>
            )}
          </div>
          {isPembina && (
            <QuickGuruAnnouncementBar
              sourceUnit="ekskul"
              sourceLabel={`Ekstrakurikuler (${ekskulTab})`}
              defaultTitle={`Informasi Ekstrakurikuler ${ekskulTab}`}
              description={
                ekskulTab === 'Rohis'
                  ? 'Tugas tadarus Rohis yang dipublikasikan otomatis muncul di Pengumuman Ruang Guru. Gunakan tombol ini untuk pengumuman tambahan.'
                  : `Publikasikan jadwal latihan, pendampingan, atau informasi Ekstrakurikuler ${ekskulTab} ke Pengumuman Ruang Guru.`
              }
              user={user}
            />
          )}
          {ekskulTab === 'Rohis' && (
            <RohisTadarusPanel
              mode={isPembina ? 'pembina' : 'murid'}
              user={user}
              dbConnected={dbConnected}
            />
          )}
          <EkskulProgramRabPanel
            unit={ekskulTab}
            mode={isPembina ? 'pembina' : 'murid'}
            user={user}
          />
          <OsisLaporanKegiatanPanel
            unit={ekskulTab}
            mode={isPembina ? 'pembina' : 'murid'}
            user={user}
            dbConnected={dbConnected}
          />
          {isPembina && (
            <MediaLinkEmbedSection
              section="ekskul-osis"
              title={`Tautan Video Latihan & Referensi Pembina — ${ekskulTab}`}
              description="Tempel link video latihan, kegiatan sosial, atau dokumentasi resmi pembina ekskul dari YouTube / Google Drive."
              addedBy={addedBy}
            />
          )}
        </div>
      )}
    </div>
  );
}
