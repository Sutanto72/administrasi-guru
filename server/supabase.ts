import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { driveStorageFetch } from './driveStorage.ts';

export type ConnectionState = 'Terhubung' | 'Belum dikonfigurasi' | 'Gagal terhubung';

export interface SupabaseStatusInfo {
  status: ConnectionState;
  urlConfigured: boolean;
  anonKeyConfigured: boolean;
  serviceRoleConfigured: boolean;
  message: string;
  requiredVars: string[];
  projectHost: string | null;
  checkedAt: string;
}

export function getSupabaseEnv() {
  const url = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const anonKey = (process.env.SUPABASE_ANON_KEY || '').trim();
  const serviceRoleKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  return { url, anonKey, serviceRoleKey };
}

export function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

let cachedAdminClient: { key: string; client: SupabaseClient } | null = null;
let cachedAnonClient: { key: string; client: SupabaseClient } | null = null;

export function createSupabaseAdminClient(): SupabaseClient | null {
  const { url, serviceRoleKey } = getSupabaseEnv();
  if (!url || !serviceRoleKey || !isValidHttpUrl(url)) return null;
  const cacheKey = `${url}|${serviceRoleKey}`;
  if (cachedAdminClient && cachedAdminClient.key === cacheKey) {
    return cachedAdminClient.client;
  }
  const client = createClient(url, serviceRoleKey, {
    global: { fetch: driveStorageFetch },
    auth: { autoRefreshToken: false, persistSession: false },
  });
  cachedAdminClient = { key: cacheKey, client };
  return client;
}

export function createSupabaseAnonClient(): SupabaseClient | null {
  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey || !isValidHttpUrl(url)) return null;
  const cacheKey = `${url}|${anonKey}`;
  if (cachedAnonClient && cachedAnonClient.key === cacheKey) {
    return cachedAnonClient.client;
  }
  const client = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  cachedAnonClient = { key: cacheKey, client };
  return client;
}

export function createSupabaseUserClient(accessToken: string): SupabaseClient | null {
  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey || !isValidHttpUrl(url)) return null;
  return createClient(url, anonKey, {
    global: { headers: { Authorization: `Bearer ${accessToken}` }, fetch: driveStorageFetch },
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function buildWrongHostMessage(projectHost: string, pathname: string): string | null {
  const hostLower = projectHost.toLowerCase();
  if (hostLower === 'supabase.com' || pathname.startsWith('/dashboard')) {
    return `SUPABASE_URL saat ini mengarah ke halaman dashboard (${projectHost}), bukan URL API proyek. Ubah menjadi format https://<id-proyek>.supabase.co.`;
  }
  if (
    hostLower.includes('google') ||
    hostLower.endsWith('.run.app') ||
    hostLower.includes('aistudio') ||
    hostLower.includes('googleusercontent')
  ) {
    return `SUPABASE_URL saat ini salah alamat karena mengarah ke ${projectHost} (alamat Google / AI Studio), bukan server Supabase. Ganti nilainya di Settings > Secrets menjadi URL proyek Supabase Anda (format https://<id-proyek>.supabase.co).`;
  }
  return null;
}

export async function checkSupabaseConnection(): Promise<SupabaseStatusInfo> {
  const { url, anonKey, serviceRoleKey } = getSupabaseEnv();
  const urlConfigured = Boolean(url && isValidHttpUrl(url));
  const anonKeyConfigured = Boolean(anonKey);
  const serviceRoleConfigured = Boolean(serviceRoleKey);
  const requiredVars = ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'SUPABASE_SERVICE_ROLE_KEY'];
  const checkedAt = new Date().toISOString();

  let projectHost: string | null = null;
  let projectPath = '';
  if (urlConfigured) {
    try {
      const parsed = new URL(url);
      projectHost = parsed.hostname;
      projectPath = parsed.pathname || '';
    } catch {
      projectHost = null;
    }
  }

  if (!urlConfigured || !anonKeyConfigured || !serviceRoleConfigured) {
    const missing: string[] = [];
    if (!urlConfigured) missing.push('SUPABASE_URL');
    if (!anonKeyConfigured) missing.push('SUPABASE_ANON_KEY');
    if (!serviceRoleConfigured) missing.push('SUPABASE_SERVICE_ROLE_KEY');
    return {
      status: 'Belum dikonfigurasi',
      urlConfigured,
      anonKeyConfigured,
      serviceRoleConfigured,
      projectHost,
      requiredVars,
      checkedAt,
      message: `Kredensial Supabase belum lengkap di environment server. Tambahkan: ${missing.join(', ')}.`,
    };
  }

  if (projectHost) {
    const wrongHostMsg = buildWrongHostMessage(projectHost, projectPath);
    if (wrongHostMsg) {
      return {
        status: 'Gagal terhubung',
        urlConfigured,
        anonKeyConfigured,
        serviceRoleConfigured,
        projectHost,
        requiredVars,
        checkedAt,
        message: wrongHostMsg,
      };
    }
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return {
      status: 'Gagal terhubung',
      urlConfigured,
      anonKeyConfigured,
      serviceRoleConfigured,
      projectHost,
      requiredVars,
      checkedAt,
      message: 'Format SUPABASE_URL atau kunci server tidak valid.',
    };
  }

  try {
    const { error } = await admin.from('schools').select('id').limit(1);
    if (error) {
      const rawMsg = String(error.message || '');
      const looksLikeHtml = /<!doctype html|<html/i.test(rawMsg);
      const cleanMessage = looksLikeHtml
        ? `Alamat SUPABASE_URL (${projectHost || 'tidak dikenal'}) mengembalikan halaman HTML 404 (bukan API Supabase). Periksa kembali nilai SUPABASE_URL di Settings > Secrets — pastikan formatnya https://<id-proyek>.supabase.co tanpa path tambahan.`
        : `Koneksi ke Supabase berhasil dijangkau, tetapi pemeriksaan tabel gagal: ${rawMsg}. Pastikan file migrasi SQL telah dijalankan di Supabase SQL Editor.`;
      return {
        status: 'Gagal terhubung',
        urlConfigured,
        anonKeyConfigured,
        serviceRoleConfigured,
        projectHost,
        requiredVars,
        checkedAt,
        message: cleanMessage,
      };
    }
    return {
      status: 'Terhubung',
      urlConfigured,
      anonKeyConfigured,
      serviceRoleConfigured,
      projectHost,
      requiredVars,
      checkedAt,
      message: 'Database Supabase PostgreSQL terhubung dan siap digunakan.',
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Kesalahan jaringan tidak diketahui';
    return {
      status: 'Gagal terhubung',
      urlConfigured,
      anonKeyConfigured,
      serviceRoleConfigured,
      projectHost,
      requiredVars,
      checkedAt,
      message: `Tidak dapat menjangkau server Supabase: ${msg}`,
    };
  }
}
