import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Cloud, Home, LogOut, HelpCircle } from 'lucide-react';
import { apiFetch, setAccessToken } from './lib/api';
import { SCHOOL_IDENTITY, roleLabel } from './lib/constants';
import { MENU_THEMES } from './lib/menuColors';
import {
  configureSupabaseCurriculumSync,
  pullPembagianTugasFromSupabase,
} from './lib/pembagianTugasData';
import type { AuthUser, PageRoute, SystemStatus } from './types/app';
import { ConnectionBadge } from './components/ui/ConnectionBadge';
import { HomePage } from './components/pages/HomePage';
import { LoginPage } from './components/pages/LoginPage';
import { SupabaseSetupPage } from './components/pages/SupabaseSetupPage';
import { TataUsahaPage } from './components/pages/TataUsahaPage';
import { RuangGuruPage } from './components/pages/RuangGuruPage';
import { RuangMuridPage } from './components/pages/RuangMuridPage';
import { InformasiAiPage } from './components/pages/InformasiAiPage';
import { ArsipHpPage } from './components/pages/ArsipHpPage';
import { PWAInstallButton } from './components/ui/PWAInstallButton';
import { OfflineIndicator } from './components/ui/OfflineIndicator';
import { GoogleDriveProvider } from './contexts/GoogleDriveContext';
import { DeviceStorageProvider } from './contexts/DeviceStorageContext';
import { AppSessionProvider } from './contexts/AppSessionContext';
import { DocumentShareProvider } from './contexts/DocumentShareContext';
import { DocumentShareOverlay } from './components/ui/DocumentShareOverlay';
import { StudentPointAlertModal } from './components/ui/StudentPointAlertModal';
import { GuruAnnouncementAlertModal } from './components/ui/GuruAnnouncementAlertModal';
import { useDeviceStorage } from './contexts/DeviceStorageContext';
import { useGoogleDrive } from './contexts/GoogleDriveContext';

function StorageStatusButton({ onOpenDrivePage }: { onOpenDrivePage: () => void }) {
  const { isConnected, isConnecting, rememberedEmail, connect } = useGoogleDrive();
  const { mode: deviceMode, folderName } = useDeviceStorage();
  const hpLabel = deviceMode === 'folder' && folderName ? `Folder: ${folderName}` : 'HP Aktif';

  return (
    <button
      type="button"
      disabled={isConnecting}
      onClick={() => {
        if (isConnected) {
          onOpenDrivePage();
        } else {
          void connect();
        }
      }}
      title={
        isConnected
          ? `Google Drive & penyimpanan HP terhubung (${hpLabel})`
          : rememberedEmail
            ? `Klik untuk menyambungkan ulang Google Drive (${rememberedEmail})`
            : 'Klik untuk menghubungkan Google Drive pribadi Anda'
      }
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer whitespace-nowrap disabled:opacity-60 ${
        isConnected
          ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
          : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100'
      }`}
    >
      <Cloud className="h-3.5 w-3.5 shrink-0" />
      <span>
        {isConnecting
          ? 'Menghubungkan Drive...'
          : isConnected
            ? `Drive & ${hpLabel}`
            : rememberedEmail
              ? `Sambung Drive · ${hpLabel}`
              : `Hubungkan Drive · ${hpLabel}`}
      </span>
    </button>
  );
}

function AutoStorageConnectStrip({ onOpenDrivePage }: { onOpenDrivePage: () => void }) {
  const {
    isConnected,
    isChecking,
    isConnecting,
    rememberedEmail,
    connect,
    switchAccount,
    authNotice,
    clearNotice,
  } = useGoogleDrive();
  const { folderName, pendingFolderPermission, activateSavedFolder, isConnecting: folderConnecting } =
    useDeviceStorage();
  const [dismissed, setDismissed] = useState(false);

  if (isChecking || dismissed) return null;
  if (isConnected && !pendingFolderPermission && !authNotice) return null;

  return (
    <div className="no-print border-b border-sky-200 bg-sky-50/80">
      <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
        <div className="flex flex-wrap items-center gap-2 text-slate-700">
          <Cloud className="h-4 w-4 shrink-0 text-sky-700" />
          {pendingFolderPermission && folderName ? (
            <span>
              Folder perangkat <strong className="text-navy-900">{folderName}</strong> terdeteksi kembali.
            </span>
          ) : null}
          {!isConnected && (
            <span>
              {authNotice ? (
                <span className="text-amber-900 font-medium">{authNotice}</span>
              ) : rememberedEmail ? (
                <>
                  Penyimpanan HP <strong>otomatis aktif</strong>. Sambungkan kembali Google Drive (
                  <strong className="text-navy-900">{rememberedEmail}</strong>) dengan 1 klik.
                </>
              ) : (
                <>
                  Penyimpanan HP <strong>otomatis aktif</strong>. Hubungkan Google Drive pribadi agar dokumen &amp;
                  laporan ikut tersimpan otomatis di akun Anda.
                </>
              )}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {pendingFolderPermission && folderName && (
            <button
              type="button"
              disabled={folderConnecting}
              onClick={() => void activateSavedFolder()}
              className="rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-60 cursor-pointer whitespace-nowrap"
            >
              {folderConnecting ? 'Mengaktifkan...' : 'Aktifkan Folder HP'}
            </button>
          )}
          {!isConnected && (
            <>
              <button
                type="button"
                disabled={isConnecting}
                onClick={() => void connect()}
                className="rounded-md bg-navy-900 px-3 py-1 text-[11px] font-semibold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer whitespace-nowrap"
              >
                {isConnecting
                  ? 'Menghubungkan...'
                  : rememberedEmail
                    ? 'Sambung Lagi (1 Klik)'
                    : 'Hubungkan Google Drive'}
              </button>
              {rememberedEmail && (
                <button
                  type="button"
                  disabled={isConnecting}
                  onClick={() => void switchAccount()}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                >
                  Ganti Akun
                </button>
              )}
            </>
          )}
          <button
            type="button"
            onClick={onOpenDrivePage}
            className="rounded-md border border-sky-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer whitespace-nowrap"
          >
            Pengaturan
          </button>
          <button
            type="button"
            onClick={() => {
              clearNotice();
              setDismissed(true);
            }}
            className="rounded-md px-2 py-1 text-[11px] font-medium text-slate-500 hover:bg-slate-200/70 hover:text-slate-700 cursor-pointer"
          >
            Nanti
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>('beranda');
  const [history, setHistory] = useState<PageRoute[]>([]);
  const [now, setNow] = useState(() => new Date());
  const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [guruTabSignal, setGuruTabSignal] = useState<{ tab: 'pengumuman-guru'; seq: number } | null>(null);

  const navigate = useCallback(
    (next: PageRoute) => {
      if (next === route) return;
      setHistory((prev) => [...prev.slice(-15), route]);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [route]
  );

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setRoute('beranda');
        return [];
      }
      const last = prev[prev.length - 1];
      setRoute(last);
      return prev.slice(0, -1);
    });
  }, []);

  const refreshSystemStatus = useCallback(async () => {
    try {
      const res = await apiFetch<SystemStatus>('/api/system/status');
      setSystemStatus(res);
    } catch {
      setSystemStatus({
        school: {
          name: SCHOOL_IDENTITY.schoolName,
          appTitle: SCHOOL_IDENTITY.appTitle,
          subtitle: SCHOOL_IDENTITY.subtitle,
          district: 'Kecamatan Buay Bahuga',
          regency: 'Kabupaten Way Kanan',
          province: 'Provinsi Lampung',
          country: 'Indonesia',
          defaultAcademicYear: SCHOOL_IDENTITY.defaultAcademicYear,
          youtubeChannelUrl: SCHOOL_IDENTITY.youtubeChannelUrl,
          youtubeChannelId: SCHOOL_IDENTITY.youtubeChannelId,
        },
        supabase: {
          status: 'Gagal terhubung',
          urlConfigured: false,
          anonKeyConfigured: false,
          serviceRoleConfigured: false,
          message: 'Tidak dapat menghubungi endpoint status server.',
          requiredVars: ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'SUPABASE_SERVICE_ROLE_KEY'],
          projectHost: null,
          checkedAt: new Date().toISOString(),
        },
        gemini: { configured: false, status: 'Belum dikonfigurasi', model: 'gemini-helium' },
        youtube: {
          configured: false,
          status: 'Belum Terhubung',
          channelUrl: SCHOOL_IDENTITY.youtubeChannelUrl,
          channelId: SCHOOL_IDENTITY.youtubeChannelId,
        },
        activationCodesConfigured: { tataUsaha: false, guru: false },
      });
    }
  }, []);

  useEffect(() => {
    void refreshSystemStatus();
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, [refreshSystemStatus]);

  const dbConnected = systemStatus?.supabase.status === 'Terhubung';

  useEffect(() => {
    if (!user || !dbConnected) {
      configureSupabaseCurriculumSync({ enabled: false });
      return;
    }
    const canSync =
      Boolean(user.isPrimaryOwner) ||
      user.roles.some((r) => ['admin_sekolah', 'waka_kurikulum', 'tata_usaha'].includes(r));
    configureSupabaseCurriculumSync({
      enabled: canSync,
      isPrimaryOwner: Boolean(user.isPrimaryOwner),
      userEmail: user.email,
    });
    void pullPembagianTugasFromSupabase({ seedIfEmpty: Boolean(user.isPrimaryOwner) });
  }, [user, dbConnected]);

  function handleLogout() {
    configureSupabaseCurriculumSync({ enabled: false });
    setAccessToken(null);
    setUser(null);
    navigate('beranda');
  }

  return (
    <AppSessionProvider
      value={{
        user,
        dbConnected: systemStatus?.supabase.status === 'Terhubung',
        openLogin: () => navigate('login'),
        openSetup: () => navigate('pengaturan-supabase'),
      }}
    >
    <GoogleDriveProvider>
    <DeviceStorageProvider>
    <DocumentShareProvider>
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 Zona Bersih, Satu Baris */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigate('beranda')}
            className="inline-flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight text-navy-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <img
              src={SCHOOL_IDENTITY.schoolEmblemImg}
              alt="Logo SMAN 2 Buay Bahuga"
              className="h-8 w-8 shrink-0 object-contain"
            />
            <span>SMAN 2 Buay Bahuga</span>
          </button>

          <nav className="hidden md:flex items-center gap-2 text-xs font-semibold">
            {(
              [
                { route: 'tata-usaha' as const, label: 'Tata Usaha', theme: MENU_THEMES.blue },
                { route: 'ruang-guru' as const, label: 'Ruang Guru', theme: MENU_THEMES.emerald },
                { route: 'ruang-murid' as const, label: 'Ruang Murid', theme: MENU_THEMES.violet },
                { route: 'seputar-informasi' as const, label: 'Informasi', theme: MENU_THEMES.indigo },
                { route: 'arsip-hp' as const, label: 'Arsip & Drive', theme: MENU_THEMES.sky },
                { route: 'pengaturan-supabase' as const, label: 'Database', theme: MENU_THEMES.purple },
              ]
            ).map((nav) => (
              <button
                key={nav.route}
                type="button"
                onClick={() => navigate(nav.route)}
                className={`rounded-md px-3 py-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  route === nav.route ? nav.theme.topActive : nav.theme.topInactive
                }`}
              >
                {nav.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <PWAInstallButton compact />
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Keluar</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('login')}
                className="rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Masuk
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Toolbar Navigasi Sub-Halaman (Tombol Kembali, Beranda, Status Supabase & Info Akun) */}
      <div className="no-print border-b border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            {route !== 'beranda' && (
              <button
                type="button"
                onClick={goBack}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer whitespace-nowrap transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kembali</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('beranda')}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                route === 'beranda' ? MENU_THEMES.teal.active : MENU_THEMES.teal.inactive
              }`}
            >
              <Home className="h-3.5 w-3.5" />
              <span>Beranda</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('bantuan')}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                route === 'bantuan' ? MENU_THEMES.pink.active : MENU_THEMES.pink.inactive
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Bantuan</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('arsip-hp')}
              className={`md:hidden inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                route === 'arsip-hp' ? MENU_THEMES.sky.active : MENU_THEMES.sky.inactive
              }`}
            >
              <span>Arsip &amp; Drive</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {user && (
              <span className="inline-flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                <span>
                  Akun: <strong className="text-navy-900">{user.fullName}</strong> ({user.roles.map(roleLabel).join(', ') || 'Pengguna'})
                </span>
                {user.isPrimaryOwner && dbConnected && (
                  <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                    Data Supabase Aktif
                  </span>
                )}
              </span>
            )}
            <StorageStatusButton onOpenDrivePage={() => navigate('arsip-hp')} />
            <ConnectionBadge
              status={systemStatus?.supabase.status || 'Belum dikonfigurasi'}
              onClick={() => navigate('pengaturan-supabase')}
            />
          </div>
        </div>
      </div>

      <AutoStorageConnectStrip onOpenDrivePage={() => navigate('arsip-hp')} />

      {/* Konten Utama */}
      <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-7 sm:px-6">
        {route === 'beranda' && (
          <HomePage now={now} systemStatus={systemStatus} onNavigate={navigate} />
        )}
        {route === 'login' && (
          <LoginPage
            systemStatus={systemStatus}
            onLoginSuccess={(loggedUser) => {
              setUser(loggedUser);
              if (loggedUser.roles.includes('tata_usaha') || loggedUser.roles.includes('admin_sekolah')) {
                navigate('tata-usaha');
              } else if (loggedUser.roles.includes('murid') && loggedUser.roles.length === 1) {
                navigate('ruang-murid');
              } else {
                navigate('ruang-guru');
              }
            }}
            onOpenSetup={() => navigate('pengaturan-supabase')}
          />
        )}
        {route === 'pengaturan-supabase' && (
          <SupabaseSetupPage systemStatus={systemStatus} onRefreshStatus={refreshSystemStatus} />
        )}
        {route === 'tata-usaha' && (
          <TataUsahaPage
            user={user}
            systemStatus={systemStatus}
            onOpenLogin={() => navigate('login')}
            onOpenSetup={() => navigate('pengaturan-supabase')}
          />
        )}
        {route === 'ruang-guru' && (
          <RuangGuruPage
            user={user}
            systemStatus={systemStatus}
            onOpenLogin={() => navigate('login')}
            onOpenSetup={() => navigate('pengaturan-supabase')}
            openTabSignal={guruTabSignal}
          />
        )}
        {route === 'ruang-murid' && (
          <RuangMuridPage user={user} systemStatus={systemStatus} onOpenLogin={() => navigate('login')} />
        )}
        {route === 'seputar-informasi' && <InformasiAiPage initialTab="bahasa" />}
        {route === 'ai-studio' && <InformasiAiPage initialTab="ai-tulis" />}
        {route === 'arsip-hp' && <ArsipHpPage />}
        {route === 'bantuan' && (
          <div className="mx-auto max-w-3xl space-y-5">
            <div className="border-b border-slate-200 pb-4">
              <h2 className="text-2xl font-bold text-navy-900">Bantuan Pengguna & Status Implementasi</h2>
              <p className="mt-1 text-sm text-slate-600">
                Panduan singkat penggunaan Administrasi Guru SMAN 2 Buay Bahuga.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4 text-sm leading-relaxed text-slate-700">
              <div>
                <h3 className="font-bold text-navy-900">1. Mengaktifkan Database Supabase</h3>
                <p>
                  {Boolean(systemStatus?.showSqlMigrations) &&
                  typeof window !== 'undefined' &&
                  (window.location.hostname === 'localhost' ||
                    window.location.hostname === '127.0.0.1' ||
                    window.location.hostname.startsWith('ais-dev-') ||
                    window.location.hostname.includes('aistudio.google.com'))
                    ? 'Buka menu Database untuk mengunduh file migrasi SQL, jalankan berurutan di Supabase SQL Editor, lalu tambahkan environment variable di panel Settings > Secrets.'
                    : 'Buka menu Database lalu tekan tombol "Uji Koneksi Sekarang" untuk memeriksa kesiapan layanan server sekolah.'}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-navy-900">2. Mengimpor Data Siswa</h3>
                <p>
                  Setelah terhubung dan masuk sebagai akun Tata Usaha, buka <strong>Ruang Tata Usaha</strong>, unduh
                  template Excel, lalu gunakan tombol <strong>IMPOR DATA SISWA DARI EXCEL</strong>. Sistem memeriksa
                  validitas 10 digit NISN dan duplikasi sebelum menyimpan ke Supabase.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-navy-900">3. Fitur AI & Integrasi Eksternal</h3>
                <p>
                  Fitur pembuatan perangkat ajar, bank soal, rekomendasi pembinaan, draf waka, storyboard video, konsep
                  spanduk 12m × 3m, dan wirausaha berjalan melalui server-side Gemini AI. Semua hasil wajib diverifikasi
                  guru/pejabat berwenang. Integrasi YouTube Data API akan berstatus <em>Belum Terhubung</em> hingga
                  kredensial OAuth kanal target dikonfigurasi.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer Bersih */}
      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:px-6">
          <span>© 2026 SMAN 2 Buay Bahuga · Kecamatan Buay Bahuga, Kabupaten Way Kanan, Provinsi Lampung</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('arsip-hp')}
              className="hover:text-navy-900 hover:underline cursor-pointer"
            >
              Arsip HP &amp; Google Drive
            </button>
            <button
              type="button"
              onClick={() => navigate('pengaturan-supabase')}
              className="hover:text-navy-900 hover:underline cursor-pointer"
            >
              {Boolean(systemStatus?.showSqlMigrations) &&
              typeof window !== 'undefined' &&
              (window.location.hostname === 'localhost' ||
                window.location.hostname === '127.0.0.1' ||
                window.location.hostname.startsWith('ais-dev-') ||
                window.location.hostname.includes('aistudio.google.com'))
                ? 'Status Koneksi & Migrasi SQL'
                : 'Status Koneksi Database'}
            </button>
          </div>
        </div>
      </footer>
      <OfflineIndicator />
      <StudentPointAlertModal
        user={user}
        dbConnected={systemStatus?.supabase.status === 'Terhubung'}
        onViewProfile={() => navigate('ruang-murid')}
      />
      <GuruAnnouncementAlertModal
        user={user}
        onOpenGuruAnnouncements={() => {
          setGuruTabSignal({ tab: 'pengumuman-guru', seq: Date.now() });
          navigate('ruang-guru');
        }}
      />
      <DocumentShareOverlay />
    </div>
    </DocumentShareProvider>
    </DeviceStorageProvider>
    </GoogleDriveProvider>
    </AppSessionProvider>
  );
}
