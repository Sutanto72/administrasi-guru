import { useEffect, useState } from 'react';
import {
  Database,
  Download,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Copy,
  Check,
  ExternalLink,
  Eye,
  EyeOff,
  Youtube,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { SCHOOL_IDENTITY } from '../../lib/constants';
import type { SystemStatus } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

type MigrationsModule = typeof import('../../lib/migrations');

interface SupabaseSetupPageProps {
  systemStatus: SystemStatus | null;
  onRefreshStatus: () => Promise<void>;
}

function isClientAiStudioHost(): boolean {
  if (typeof window === 'undefined') return false;
  const h = window.location.hostname.toLowerCase();
  return (
    h === 'localhost' ||
    h === '127.0.0.1' ||
    h.startsWith('ais-dev-') ||
    h.includes('aistudio.google.com')
  );
}

export function SupabaseSetupPage({ systemStatus, onRefreshStatus }: SupabaseSetupPageProps) {
  const showAdminSetup = Boolean(systemStatus?.showSqlMigrations) && isClientAiStudioHost();
  const [migrationsMod, setMigrationsMod] = useState<MigrationsModule | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [testingYt, setTestingYt] = useState(false);
  const [ytLiveStatus, setYtLiveStatus] = useState<SystemStatus['youtube'] | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [copyError, setCopyError] = useState('');

  useEffect(() => {
    if (!showAdminSetup) {
      setMigrationsMod(null);
      return;
    }
    let active = true;
    void import('../../lib/migrations').then((mod) => {
      if (active) setMigrationsMod(mod);
    });
    return () => {
      active = false;
    };
  }, [showAdminSetup]);

  async function handleRefresh() {
    setRefreshing(true);
    try {
      await onRefreshStatus();
    } finally {
      setRefreshing(false);
    }
  }

  async function handleTestYouTube() {
    setTestingYt(true);
    try {
      const res = await apiFetch<{ youtube: SystemStatus['youtube'] }>('/api/youtube/test', {
        method: 'POST',
      });
      setYtLiveStatus(res.youtube);
    } catch (err) {
      setYtLiveStatus({
        configured: false,
        status: 'Gagal terhubung',
        channelUrl: SCHOOL_IDENTITY.youtubeChannelUrl,
        channelId: SCHOOL_IDENTITY.youtubeChannelId,
        message: err instanceof Error ? err.message : 'Gagal menghubungi server pengujian YouTube.',
      });
    } finally {
      setTestingYt(false);
    }
  }

  async function handleCopyText(key: string, text: string) {
    setCopyError('');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopyError('Tidak dapat menyalin otomatis. Silakan gunakan tombol Unduh SQL atau buka pratinjau lalu salin manual.');
    }
  }

  const sb = systemStatus?.supabase;
  const yt = ytLiveStatus || systemStatus?.youtube;
  const StatusIcon =
    sb?.status === 'Terhubung' ? CheckCircle2 : sb?.status === 'Gagal terhubung' ? XCircle : AlertTriangle;

  const YtIcon =
    yt?.status === 'Terhubung' ? CheckCircle2 : yt?.status === 'Gagal terhubung' ? XCircle : AlertTriangle;

  const sqlMigrations = migrationsMod?.SQL_MIGRATIONS || [];
  const combinedSqlFile = migrationsMod?.COMBINED_SQL_FILE || '';
  const downloadSqlBlob = migrationsMod?.downloadSqlBlob;
  const getCombinedMigrationSql = migrationsMod?.getCombinedMigrationSql;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-navy-900">
            {showAdminSetup
              ? 'Pengaturan Database Supabase & Integrasi YouTube'
              : 'Status Koneksi Database'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {showAdminSetup
              ? 'Migrasi SQL murni (anti-HTML), konfigurasi PostgreSQL, autentikasi, serta verifikasi OAuth 2.0 YouTube Data API.'
              : 'Uji ketersediaan koneksi layanan database, AI, dan integrasi sekolah.'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Memeriksa...' : 'Uji Koneksi Sekarang'}</span>
        </button>
      </div>

      {/* Status Utama */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Supabase PostgreSQL & Auth</span>
            <Database className="h-4 w-4 text-navy-800" />
          </div>
          <div
            className={`mt-2 inline-flex items-center gap-1.5 text-lg font-bold ${
              sb?.status === 'Terhubung'
                ? 'text-emerald-700'
                : sb?.status === 'Gagal terhubung'
                ? 'text-red-700'
                : 'text-amber-700'
            }`}
          >
            <StatusIcon className="h-5 w-5" />
            <span>{sb?.status || 'Memeriksa...'}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            {showAdminSetup
              ? sb?.message || 'Menghubungi server...'
              : sb?.status === 'Terhubung'
                ? 'Database sekolah aktif dan siap digunakan.'
                : 'Tekan tombol "Uji Koneksi Sekarang" untuk memeriksa status layanan.'}
          </p>
          {showAdminSetup && sb?.projectHost && (
            <p className="mt-1.5 font-mono text-[11px] text-slate-500">
              Host aktif: {sb.projectHost}
            </p>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <span className="text-xs font-medium text-slate-500">Google Gemini AI (Server-Side)</span>
          <p className={`mt-2 text-lg font-bold ${systemStatus?.gemini.configured ? 'text-emerald-700' : 'text-amber-700'}`}>
            {systemStatus?.gemini.status || 'Memeriksa...'}
          </p>
          {showAdminSetup ? (
            <p className="mt-1.5 text-xs text-slate-600">
              Model aktif: <span className="font-mono">{systemStatus?.gemini.model || 'gemini-helium'}</span>
            </p>
          ) : (
            <p className="mt-1.5 text-xs text-slate-600">
              {systemStatus?.gemini.configured
                ? 'Layanan asisten AI siap digunakan.'
                : 'Layanan AI belum aktif pada server.'}
            </p>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">YouTube Data API (OAuth 2.0)</span>
            <Youtube className="h-4 w-4 text-navy-800" />
          </div>
          <div
            className={`mt-2 inline-flex items-center gap-1.5 text-lg font-bold ${
              yt?.status === 'Terhubung'
                ? 'text-emerald-700'
                : yt?.status === 'Gagal terhubung'
                ? 'text-red-700'
                : 'text-amber-700'
            }`}
          >
            <YtIcon className="h-5 w-5" />
            <span>{yt?.status || 'Belum Terhubung'}</span>
          </div>
          {showAdminSetup ? (
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Kanal target: <span className="font-mono text-[11px]">{yt?.channelId || SCHOOL_IDENTITY.youtubeChannelId}</span>
            </p>
          ) : (
            <p className="mt-1.5 text-xs text-slate-600">
              {yt?.status === 'Terhubung'
                ? 'Integrasi kanal YouTube aktif.'
                : 'Status koneksi kanal resmi sekolah.'}
            </p>
          )}
        </div>
      </div>

      {/* Bagian File Migrasi SQL, OAuth YouTube, dan Daftar Env hanya tampil di lingkungan AI Studio */}
      {showAdminSetup && (
        <>
      {/* File Migrasi SQL — Unduh Blob Murni & Salin Langsung */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-navy-800" />
            <div>
              <h3 className="text-base font-semibold text-navy-900">File Migrasi SQL Supabase (Murni & Idempoten)</h3>
              <p className="text-xs text-slate-500">
                File diunduh langsung sebagai teks SQL murni (tidak akan pernah berisi <span className="font-mono">&lt;!doctype html&gt;</span>).
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!getCombinedMigrationSql}
              onClick={() => getCombinedMigrationSql && void handleCopyText('all', getCombinedMigrationSql())}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              {copiedId === 'all' ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedId === 'all' ? 'SQL Lengkap Disalin' : 'Salin Semua (001–010)'}</span>
            </button>
            <button
              type="button"
              disabled={!downloadSqlBlob || !getCombinedMigrationSql}
              onClick={() => downloadSqlBlob && getCombinedMigrationSql && downloadSqlBlob(combinedSqlFile, getCombinedMigrationSql())}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh Gabungan (001–010)</span>
            </button>
          </div>
        </div>

        {copyError && <NoticeBanner variant="warning" message={copyError} />}

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {sqlMigrations.map((m) => (
            <div
              key={m.file}
              className={`flex flex-col justify-between rounded-md border p-4 ${
                m.isNew ? 'border-amber-300 bg-amber-50/50' : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <p className="text-sm font-semibold text-navy-900">{m.title}</p>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{m.desc}</p>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={!downloadSqlBlob}
                    onClick={() => downloadSqlBlob && downloadSqlBlob(m.file, m.sql)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-100 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Unduh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopyText(m.id, m.sql)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                  >
                    {copiedId === m.id ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedId === m.id ? 'Disalin' : 'Salin SQL'}</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewId((cur) => (cur === m.id ? null : m.id))}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50 cursor-pointer"
                >
                  {previewId === m.id ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  <span>{previewId === m.id ? 'Tutup Pratinjau' : `Pratinjau ${m.file}`}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {previewId && (
          <div className="space-y-2 rounded-md border border-slate-200 bg-slate-900 p-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="font-mono">
                {sqlMigrations.find((m) => m.id === previewId)?.file}
              </span>
              <span className="font-mono">Baris awal: -- === (SQL murni)</span>
            </div>
            <pre className="max-h-72 overflow-auto text-[11px] leading-relaxed text-slate-100 font-mono whitespace-pre">
              {sqlMigrations.find((m) => m.id === previewId)?.sql}
            </pre>
          </div>
        )}

        <NoticeBanner
          variant="info"
          title="Panduan Pembaruan Migrasi SQL"
          message="Jika sebelumnya Anda sudah menjalankan 001–009, cukup salin atau unduh lalu jalankan Migrasi 010 (010_supabase_app_data_storage.sql) di Supabase SQL Editor > New Query > Run. Untuk instalasi baru, gunakan tombol 'Salin Semua (001–010)'."
        />
      </div>

      {/* Integrasi YouTube Data API (OAuth 2.0) */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-semibold text-navy-900">Pengaturan & Verifikasi YouTube Data API</h3>
            <p className="text-xs text-slate-500">
              Kanal target resmi: {SCHOOL_IDENTITY.youtubeChannelUrl}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopyText('yt-channel', SCHOOL_IDENTITY.youtubeChannelId)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-navy-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              {copiedId === 'yt-channel' ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedId === 'yt-channel' ? 'ID Disalin' : 'Salin Channel ID'}</span>
            </button>
            <a
              href={SCHOOL_IDENTITY.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-navy-900 hover:bg-slate-50 whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Buka Kanal</span>
            </a>
            <button
              type="button"
              onClick={handleTestYouTube}
              disabled={testingYt}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${testingYt ? 'animate-spin' : ''}`} />
              <span>{testingYt ? 'Menguji OAuth...' : 'Uji Koneksi YouTube'}</span>
            </button>
          </div>
        </div>

        <NoticeBanner
          variant={yt?.status === 'Terhubung' && yt?.channelMatched ? 'success' : yt?.status === 'Gagal terhubung' ? 'error' : 'warning'}
          title={`Status YouTube: ${yt?.status || 'Belum Terhubung'}`}
          message={
            yt?.message ||
            'Kredensial OAuth 2.0 YouTube belum ditambahkan pada server. Video pembelajaran tetap dapat dibuat skenario/storyboard/narasinya menggunakan AI dan disimpan sebagai draft.'
          }
        />

        <div className="overflow-x-auto rounded-md border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
              <tr>
                <th className="px-4 py-2.5">Variabel Server (Settings &gt; Secrets)</th>
                <th className="px-4 py-2.5">Keterangan</th>
                <th className="px-4 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-4 py-2.5 font-mono font-semibold text-navy-900">YOUTUBE_CLIENT_ID</td>
                <td className="px-4 py-2.5 text-slate-600">OAuth 2.0 Client ID dari Google Cloud Console</td>
                <td className="px-4 py-2.5 font-semibold">
                  {yt?.clientIdConfigured ? <span className="text-emerald-700">Tersedia</span> : <span className="text-amber-700">Belum diatur</span>}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono font-semibold text-navy-900">YOUTUBE_CLIENT_SECRET</td>
                <td className="px-4 py-2.5 text-slate-600">Client Secret OAuth 2.0 (hanya disimpan di server)</td>
                <td className="px-4 py-2.5 font-semibold">
                  {yt?.clientSecretConfigured ? <span className="text-emerald-700">Tersedia</span> : <span className="text-amber-700">Belum diatur</span>}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono font-semibold text-navy-900">YOUTUBE_REFRESH_TOKEN</td>
                <td className="px-4 py-2.5 text-slate-600">Refresh token akun Google pemilik kanal target dengan scope upload YouTube</td>
                <td className="px-4 py-2.5 font-semibold">
                  {yt?.refreshTokenConfigured ? <span className="text-emerald-700">Tersedia</span> : <span className="text-amber-700">Belum diatur</span>}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono font-semibold text-navy-900">YOUTUBE_CHANNEL_ID</td>
                <td className="px-4 py-2.5 font-mono text-slate-600">Default: {SCHOOL_IDENTITY.youtubeChannelId}</td>
                <td className="px-4 py-2.5 font-semibold text-emerald-700">
                  {yt?.channelMatched ? `Cocok (${yt.verifiedChannelTitle || yt.channelId})` : 'Target Siap'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <ol className="list-decimal space-y-1 pl-5 text-xs leading-relaxed text-slate-600">
          <li>Buka Google Cloud Console, aktifkan <strong>YouTube Data API v3</strong>, lalu buat kredensial <strong>OAuth 2.0 Client ID (Web Application)</strong>.</li>
          <li>Atur layar persetujuan OAuth dan tambahkan scope <span className="font-mono">https://www.googleapis.com/auth/youtube.upload</span> dan <span className="font-mono">https://www.googleapis.com/auth/youtube.readonly</span>.</li>
          <li>Otorisasi menggunakan akun Google pemilik kanal <strong>@masdedisutanto</strong> untuk memperoleh <em>refresh token</em> (mis. lewat OAuth 2.0 Playground milik Google).</li>
          <li>Masukkan keempat variabel di atas ke panel <strong>Settings &gt; Secrets</strong> (bukan di kode frontend), lalu klik <strong>Uji Koneksi YouTube</strong> di atas untuk memverifikasi kecocokan Channel ID.</li>
        </ol>
      </div>

      {/* Daftar Environment Variables Supabase */}
      <div className="rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h3 className="text-base font-semibold text-navy-900">Daftar Environment Variable Supabase & Aktivasi</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Nama Variabel</th>
                <th className="px-5 py-3">Kegunaan</th>
                <th className="px-5 py-3">Status di Server</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-5 py-3 font-mono text-xs font-semibold text-navy-900">SUPABASE_URL</td>
                <td className="px-5 py-3 text-slate-600">URL proyek Supabase (contoh: https://xxxx.supabase.co)</td>
                <td className="px-5 py-3 text-xs font-semibold">
                  {sb?.urlConfigured ? <span className="text-emerald-700">Tersedia</span> : <span className="text-amber-700">Belum diatur</span>}
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-mono text-xs font-semibold text-navy-900">SUPABASE_ANON_KEY</td>
                <td className="px-5 py-3 text-slate-600">Kunci publik untuk autentikasi pengguna via server</td>
                <td className="px-5 py-3 text-xs font-semibold">
                  {sb?.anonKeyConfigured ? <span className="text-emerald-700">Tersedia</span> : <span className="text-amber-700">Belum diatur</span>}
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-mono text-xs font-semibold text-navy-900">SUPABASE_SERVICE_ROLE_KEY</td>
                <td className="px-5 py-3 text-slate-600">Kunci rahasia server untuk administrasi & validasi backend (tidak pernah dikirim ke browser)</td>
                <td className="px-5 py-3 text-xs font-semibold">
                  {sb?.serviceRoleConfigured ? <span className="text-emerald-700">Tersedia</span> : <span className="text-amber-700">Belum diatur</span>}
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-mono text-xs font-semibold text-navy-900">TU_INITIAL_PASSWORD</td>
                <td className="px-5 py-3 text-slate-600">Kode aktivasi sementara untuk pendaftaran akun Tata Usaha pertama kali</td>
                <td className="px-5 py-3 text-xs font-semibold">
                  {systemStatus?.activationCodesConfigured.tataUsaha ? <span className="text-emerald-700">Tersedia</span> : <span className="text-slate-500">Belum diatur</span>}
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-mono text-xs font-semibold text-navy-900">TEACHER_INITIAL_PASSWORD</td>
                <td className="px-5 py-3 text-slate-600">Kode aktivasi sementara untuk pendaftaran akun Guru pertama kali</td>
                <td className="px-5 py-3 text-xs font-semibold">
                  {systemStatus?.activationCodesConfigured.guru ? <span className="text-emerald-700">Tersedia</span> : <span className="text-slate-500">Belum diatur</span>}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <NoticeBanner
        variant="info"
        title="Keamanan Kredensial Server-Side"
        message="Demi keamanan sekolah, Service Role Key, Client Secret, dan Refresh Token YouTube tidak pernah diminta melalui formulir browser maupun ditampilkan pada kode frontend. Semua variabel rahasia wajib ditambahkan di panel Settings > Secrets."
      />
        </>
      )}
    </div>
  );
}
