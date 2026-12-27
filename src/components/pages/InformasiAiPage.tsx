import { useState } from 'react';
import { BookOpen, ExternalLink, Library } from 'lucide-react';
import { SCHOOL_IDENTITY } from '../../lib/constants';
import { getMenuTheme } from '../../lib/menuColors';
import { AiAssistantBox } from '../ui/AiAssistantBox';
import { AiVideoStudio } from '../ui/AiVideoStudio';
import { NoticeBanner } from '../ui/NoticeBanner';
import { RekrutmenDirectoryPanel } from '../features/RekrutmenDirectoryPanel';
import { KedinasanPtnDirectoryPanel } from '../features/KedinasanPtnDirectoryPanel';
import { KetenagakerjaanDirectoryPanel } from '../features/KetenagakerjaanDirectoryPanel';

type InfoTab = 'bahasa' | 'kuliah' | 'rekrutmen' | 'kerja' | 'perpustakaan' | 'ai-tulis' | 'ai-video';

export function InformasiAiPage({ initialTab = 'bahasa' }: { initialTab?: InfoTab }) {
  const [tab, setTab] = useState<InfoTab>(initialTab);

  return (
    <div className="space-y-5">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-bold text-navy-900">Ruang Seputar Informasi & AI Serbaguna</h2>
        <p className="mt-1 text-sm text-slate-600">
          Dapat diakses langsung tanpa login untuk informasi publik. Terpisah sepenuhnya dari data pribadi sekolah.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'bahasa' as const, label: 'Kursus Bahasa Asing' },
          { id: 'kuliah' as const, label: 'Kedinasan & PTN' },
          { id: 'rekrutmen' as const, label: 'CPNS / BUMN' },
          { id: 'kerja' as const, label: 'Ketenagakerjaan' },
          { id: 'perpustakaan' as const, label: 'Perpustakaan' },
          { id: 'ai-tulis' as const, label: 'AI Penulisan' },
          { id: 'ai-video' as const, label: 'AI Video' },
        ].map((item, idx) => {
          const theme = getMenuTheme(idx + 5);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                tab === item.id ? theme.active : theme.inactive
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === 'bahasa' && (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            {['Bahasa Inggris', 'Bahasa Jepang', 'Bahasa Korea', 'Bahasa Mandarin', 'Bahasa Arab', 'Bahasa Jerman'].map((b) => (
              <div
                key={b}
                className={`rounded-lg border p-4 ${
                  b === 'Bahasa Inggris' ? 'border-navy-900/30 bg-navy-50/40' : 'border-slate-200 bg-white'
                }`}
              >
                <p className="text-sm font-bold text-navy-900">{b}</p>
                <p className="mt-1 text-xs text-slate-600">
                  {b === 'Bahasa Inggris'
                    ? 'Kursus Bahasa Inggris, persiapan & Tes TOEFL Online resmi di Kampung Inggris Pare, serta latihan percakapan.'
                    : 'Gambaran peluang studi, kerja luar negeri aman, dan latihan percakapan dasar.'}
                </p>
                {b === 'Bahasa Inggris' && (
                  <a
                    href="https://brightenenglish.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline"
                  >
                    <span>Kunjungi Brighten English</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-navy-900/20 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
                Rekomendasi Kursus Bahasa Inggris · Kampung Inggris Pare
              </p>
              <h3 className="text-base font-bold text-navy-900">
                Brighten English — Kursus Bahasa Inggris &amp; Tes TOEFL Online Resmi
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">
                Akses informasi program kursus Bahasa Inggris di Kampung Inggris Pare, Kediri serta layanan Tes TOEFL Online resmi untuk kebutuhan studi, beasiswa, dan dunia kerja.
              </p>
            </div>
            <a
              href="https://brightenenglish.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 whitespace-nowrap"
            >
              <span>Buka Brighten English</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <NoticeBanner
            variant="info"
            title="Direktori Kampung Inggris Pare, Kediri & Jalur Kerja Aman"
            message="Pastikan legalitas lembaga kursus dan gunakan selalu jalur resmi ketenagakerjaan, keimigrasian, serta BP2MI untuk informasi kerja luar negeri."
          />
          <AiAssistantBox
            taskType="tutor_umum"
            title="Latihan Percakapan & Tes Kemampuan Awal Bahasa Asing"
            placeholder="Contoh: Buatkan latihan percakapan dasar Bahasa Jepang untuk pemula beserta terjemahannya."
          />
        </div>
      )}

      {tab === 'kuliah' && (
        <div className="space-y-4">
          <NoticeBanner
            variant="info"
            message="Direktori resmi untuk sekolah kedinasan, SNPMB/PTN, perguruan tinggi kesehatan, STIKes Pertamedika, dan Universitas Pertamina. Selalu verifikasi jadwal pada kanal pendaftaran resmi."
          />
          <KedinasanPtnDirectoryPanel />
          <AiAssistantBox
            taskType="tutor_umum"
            title="Konsultan Arah Studi Lanjut & Pemetaan Jurusan"
            placeholder="Ceritakan mata pelajaran favorit dan minat karier Anda..."
          />
        </div>
      )}

      {tab === 'rekrutmen' && (
        <div className="space-y-4">
          <NoticeBanner
            variant="warning"
            message="Halaman ini menyediakan direktori portal resmi dan materi persiapan untuk CPNS, PPPK, TNI, Polri, KAI, BUMN, Perbankan, dan Maritim tanpa menampilkan lowongan fiktif sebagai lowongan nyata."
          />
          <RekrutmenDirectoryPanel />
          <AiAssistantBox
            taskType="bank_soal"
            title="Latihan Persiapan Seleksi (CPNS / PPPK / TNI / Polri / BUMN)"
            defaultPrompt="Buatkan 5 soal latihan wawasan kebangsaan dan penalaran umum untuk persiapan seleksi ASN/BUMN lengkap dengan pembahasan."
          />
        </div>
      )}

      {tab === 'kerja' && (
        <div className="space-y-4">
          <NoticeBanner
            variant="info"
            message="Direktori resmi lowongan kerja dalam negeri dan luar negeri. Pastikan selalu menggunakan jalur resmi Kemnaker, BKN, BUMN, BP2MI/KP2MI, Kemlu, dan Disnaker untuk keamanan Anda."
          />
          <KetenagakerjaanDirectoryPanel />
          <AiAssistantBox
            taskType="penulisan_riset"
            title="Asisten Pembuatan CV, Surat Lamaran & Simulasi Wawancara"
            placeholder="Sebutkan posisi yang dituju, latar belakang pendidikan, dan pengalaman organisasi Anda..."
          />
        </div>
      )}

      {tab === 'perpustakaan' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-white">
                <Library className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy-900">Perpustakaan Digital</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Akses layanan buku digital dan bahan bacaan referensi melalui portal perpustakaan daring berikut.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-navy-900">
                  <BookOpen className="h-4 w-4 text-sky-700" />
                  <h4 className="text-sm font-bold">iPusnas — Perpustakaan Nasional RI</h4>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  Platform perpustakaan digital resmi Perpustakaan Nasional Republik Indonesia untuk membaca dan meminjam koleksi e-book gratis.
                </p>
                <p className="break-all font-mono text-[11px] text-slate-500">
                  https://ipusnas.perpusnas.go.id/
                </p>
              </div>
              <a
                href="https://ipusnas.perpusnas.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800 whitespace-nowrap"
              >
                <span>Buka iPusnas</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-navy-900">
                  <Library className="h-4 w-4 text-emerald-700" />
                  <h4 className="text-sm font-bold">Perpus.org</h4>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  Portal literasi dan perpustakaan daring untuk mencari serta mengakses beragam bacaan dan referensi umum.
                </p>
                <p className="break-all font-mono text-[11px] text-slate-500">
                  https://www.perpus.org/
                </p>
              </div>
              <a
                href="https://www.perpus.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-md bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
              >
                <span>Buka Perpus.org</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {tab === 'ai-tulis' && (
        <AiAssistantBox
          taskType="penulisan_riset"
          title="AI Penulisan & Penelitian (Makalah, Artikel, Ringkasan, Penerjemahan)"
          placeholder="Tuliskan topik, bahasa sasaran, atau teks yang ingin diringkas / diperiksa..."
        />
      )}

      {tab === 'ai-video' && (
        <div className="space-y-4">
          <NoticeBanner
            variant="info"
            title="Generator Video Motion Graphics Otomatis"
            message={`Masukkan prompt Anda untuk langsung menghasilkan file video HD animasi (dengan subtitle, musik latar lembut, dan adegan otomatis) yang dapat langsung diputar dan diunduh — siap diunggah ke ${SCHOOL_IDENTITY.youtubeChannelUrl} setelah otorisasi OAuth 2.0 YouTube.`}
          />
          <AiVideoStudio
            title="Studio Pembuat Video AI Otomatis"
            placeholder="Contoh: Buat video pengenalan profil SMAN 2 Buay Bahuga, keunggulan ekstrakurikuler, dan ajakan berprestasi untuk siswa baru..."
            defaultPrompt=""
          />
        </div>
      )}
    </div>
  );
}
