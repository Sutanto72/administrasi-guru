import {
  Building2,
  GraduationCap,
  BookOpen,
  Globe,
  Database,
  ArrowRight,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { SCHOOL_IDENTITY, formatIndonesianDateTime } from '../../lib/constants';
import { MENU_THEMES, MODULE_CARD_THEMES } from '../../lib/menuColors';
import { useAppSession } from '../../contexts/AppSessionContext';
import type { PageRoute, SystemStatus } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { PengumumanPanel } from '../features/PengumumanPanel';

interface HomePageProps {
  now: Date;
  systemStatus: SystemStatus | null;
  onNavigate: (route: PageRoute) => void;
}

const MODULE_CARDS: Array<{
  route: PageRoute;
  title: string;
  desc: string;
  meta: string;
  icon: typeof Globe;
}> = [
  {
    route: 'seputar-informasi',
    title: 'Ruang Seputar Informasi & AI Serbaguna',
    desc: 'Kursus bahasa asing, kedinasan/PTN, CPNS/BUMN, ketenagakerjaan, perpustakaan, AI penulisan, dan studio video AI.',
    meta: 'Akses Publik & Gemini AI',
    icon: Globe,
  },
];

export function HomePage({ now, systemStatus, onNavigate }: HomePageProps) {
  const { user } = useAppSession();
  const sbStatus = systemStatus?.supabase.status || 'Belum dikonfigurasi';

  return (
    <div className="space-y-8">
      {/* Hero Banner Split — 2 Kolom Seimbang */}
      <section className="grid items-stretch overflow-hidden rounded-xl border border-slate-200 bg-navy-900 text-white lg:grid-cols-12">
        <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-gold-500/40 bg-white p-1">
                <img
                  src={SCHOOL_IDENTITY.schoolEmblemImg}
                  alt="Logo SMAN 2 Buay Bahuga"
                  className="h-full w-full object-contain animate-emblem-breathe"
                />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-gold-500">
                  {SCHOOL_IDENTITY.appTitle}
                </p>
                <p className="text-lg font-bold tracking-tight text-white">
                  {SCHOOL_IDENTITY.schoolName}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <h1 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl">
                {SCHOOL_IDENTITY.subtitle}
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-slate-200">
                {SCHOOL_IDENTITY.location}. Satu data sekolah terpusat berbasis Supabase PostgreSQL untuk tata usaha, guru, wali kelas, BK, siswa, OSIS, dan ekstrakurikuler.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-amber-400 cursor-pointer whitespace-nowrap"
              >
                <span>Masuk ke Sistem</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('pengaturan-supabase')}
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20 cursor-pointer whitespace-nowrap"
              >
                <Database className="h-4 w-4" />
                <span>Pengaturan Database</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/15 pt-4 text-xs text-slate-200 tabular-nums">
              <span>Tahun Ajaran Aktif: {SCHOOL_IDENTITY.defaultAcademicYear}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Clock className="h-3.5 w-3.5 text-gold-500" />
                {formatIndonesianDateTime(now)}
              </span>
            </div>
          </div>
        </div>

        <div className="relative min-h-[260px] overflow-hidden lg:col-span-6 lg:h-full">
          <img
            src={SCHOOL_IDENTITY.campusHeroImg}
            alt="Gedung sekolah SMAN 2 Buay Bahuga Lampung dengan bendera Merah Putih dan bendera berlogo sekolah berkibar seimbang"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[80%_center] animate-campus-drift"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-amber-50/35 to-transparent animate-breeze-light"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent lg:bg-gradient-to-r lg:from-navy-900/55 lg:via-transparent lg:to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-xs text-white">
            <p className="font-semibold">Kecamatan Buay Bahuga · Way Kanan, Lampung</p>
            <p className="text-slate-200">30 Rombongan Belajar · 27 Mata Pelajaran</p>
          </div>
        </div>
      </section>

      {/* Peringatan Jujur Status Koneksi Database */}
      {sbStatus !== 'Terhubung' && (
        <NoticeBanner
          variant={sbStatus === 'Gagal terhubung' ? 'error' : 'warning'}
          title={`Status Koneksi Supabase: ${sbStatus}`}
          message={
            systemStatus?.supabase.message ||
            'Sistem tidak menggunakan data lokal atau data palsu sebagai pengganti database utama. Silakan tambahkan environment variable Supabase untuk mengaktifkan penyimpanan permanen.'
          }
          action={
            <button
              type="button"
              onClick={() => onNavigate('pengaturan-supabase')}
              className="rounded-md border border-current/30 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              Panduan Setup
            </button>
          }
        />
      )}

      {/* Sapaan & Profil Inisiator Digital */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid items-center gap-6 p-6 sm:p-8 md:grid-cols-12">
          <div className="mx-auto w-44 shrink-0 sm:w-52 md:col-span-3 md:mx-0 md:w-full md:max-w-[210px]">
            <div className="overflow-hidden rounded-xl border-2 border-gold-500/70 bg-slate-100 shadow-sm transition-transform duration-500 hover:scale-[1.02]">
              <img
                src={SCHOOL_IDENTITY.initiatorPhotoImg}
                alt={`Foto ${SCHOOL_IDENTITY.initiatorName}`}
                className="aspect-[3/4] w-full object-cover object-top animate-portrait-breathe"
              />
            </div>
          </div>

          <div className="space-y-3 text-center md:col-span-9 md:text-left">
            <p className="text-xs font-bold tracking-wider text-gold-500 uppercase">
              Sapaan &amp; Inovasi Pembelajaran
            </p>
            <h2 className="text-2xl font-bold leading-snug text-navy-900 sm:text-3xl">
              “Ayo Melangkah Bersama {SCHOOL_IDENTITY.initiatorName}”
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 mx-auto md:mx-0">
              Mari kita hadirkan administrasi guru yang rapi, pembelajaran yang lebih bermakna, serta pemanfaatan teknologi AI secara bijak demi kemajuan siswa dan keluarga besar SMAN 2 Buay Bahuga.
            </p>
            <div className="pt-1 text-xs text-slate-500">
              <span className="font-bold text-navy-900">{SCHOOL_IDENTITY.initiatorName}</span>
              <span className="mx-1.5">·</span>
              <span>Guru {SCHOOL_IDENTITY.schoolName}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 md:justify-start">
              <button
                type="button"
                onClick={() => onNavigate('tata-usaha')}
                className="inline-flex items-center gap-2 rounded-md bg-amber-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-700 cursor-pointer whitespace-nowrap"
              >
                <Building2 className="h-3.5 w-3.5" />
                <span>Buka Ruang Tata Usaha</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ruang-guru')}
                className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800 cursor-pointer whitespace-nowrap"
              >
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Buka Ruang Guru</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ruang-murid')}
                className="inline-flex items-center gap-2 rounded-md bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Buka Ruang Murid</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a
                href={SCHOOL_IDENTITY.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-navy-900 transition-colors hover:bg-slate-50 whitespace-nowrap"
              >
                <span>Kanal YouTube @masdedisutanto</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Papan Pengumuman Sekolah Terbaru (otomatis tampil bila ada data) */}
      <PengumumanPanel
        user={user}
        dbConnected={sbStatus === 'Terhubung'}
        compact
        maxItems={4}
      />

      {/* Grid Menu Utama */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h2 className="text-xl font-bold text-navy-900">Ruang Layanan Sekolah</h2>
            <p className="text-sm text-slate-600">Akses informasi publik dan layanan AI serbaguna SMAN 2 Buay Bahuga.</p>
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Akses Publik &amp; AI Serbaguna
          </span>
        </div>

        <div className="grid gap-4">
          {MODULE_CARDS.map((card) => {
            const Icon = card.icon;
            const theme = MODULE_CARD_THEMES[card.route] || MENU_THEMES.blue;
            return (
              <button
                key={card.route}
                type="button"
                onClick={() => onNavigate(card.route)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-lg border p-6 text-left transition-all cursor-pointer sm:flex-row sm:items-center sm:gap-6 ${theme.card}`}
              >
                <span className={`absolute inset-x-0 top-0 h-1 ${theme.accentBar}`} aria-hidden="true" />
                <div className="flex items-start gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg transition-colors ${theme.iconBox}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-navy-900">{card.title}</h3>
                    <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600">{card.desc}</p>
                  </div>
                </div>
                <div className={`mt-4 flex shrink-0 items-center gap-2 border-t border-slate-200/70 pt-3 text-xs font-semibold sm:mt-0 sm:border-t-0 sm:pt-0 ${theme.metaText}`}>
                  <span>{card.meta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
