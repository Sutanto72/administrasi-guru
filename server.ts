import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import zlib from 'zlib';
import { z } from 'zod';
import {
  checkSupabaseConnection,
  createSupabaseAdminClient,
  createSupabaseAnonClient,
  createSupabaseUserClient,
} from './server/supabase.ts';
import {
  generateJsonWithGemini,
  generateMultimodalJsonWithGemini,
  generateWithGeminiGrounded,
  isGeminiConfigured,
} from './server/gemini.ts';
import {
  extractDocxTextFromBase64,
  fetchSafeQuestionUrlText,
  normalizeExtractedQuestions,
  type ExtractedRawQuestion,
} from './server/bankSoalExtract.ts';
import { checkYouTubeConnection } from './server/youtube.ts';
import { CLASSROOMS_LIST, SCHOOL_INFO, SUBJECTS_LIST, OSN_BRANCHES } from './server/constants.ts';
import {
  ESCALATION_STEPS,
  ROLE_LABEL_MAP,
  TATIB_2026_RULES,
  getEscalationStatus,
} from './src/lib/tatib2026.ts';
import {
  OSN_PDF_JILID_1,
  OSN_SEED_VERSION,
  getOsnStageMeta,
  type OsnPacketStatus,
  type OsnStageId,
  type OsnVolume,
} from './src/lib/osn2025Types.ts';
import { OSN_2025_DATA_A } from './src/lib/osn2025DataA.ts';
import { OSN_2025_DATA_B } from './src/lib/osn2025DataB.ts';
import { OSN_2025_DATA_C } from './src/lib/osn2025DataC.ts';

const app = express();
const PORT = Number(process.env.PORT || 3000);

// Percayai reverse proxy (Cloud Run / Nginx) agar IP klien akurat
app.set('trust proxy', 1);

app.use(express.json({ limit: '15mb' }));

// Kompresi gzip ringan tanpa dependensi tambahan untuk respons JSON/teks >= 1.5KB
// Menghemat bandwidth besar pada Wi-Fi sekolah / jaringan 4G saat 1.500 pengguna aktif serentak
app.use((req, res, next) => {
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  if (!acceptEncoding.includes('gzip') || req.method === 'HEAD') {
    next();
    return;
  }
  const origJson = res.json.bind(res);
  res.json = ((body: unknown) => {
    try {
      const jsonStr = JSON.stringify(body);
      if (jsonStr.length < 1500 || res.headersSent) {
        return origJson(body);
      }
      zlib.gzip(Buffer.from(jsonStr, 'utf8'), (err, compressed) => {
        if (err || res.headersSent) {
          origJson(body);
          return;
        }
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Content-Encoding', 'gzip');
        res.setHeader('Vary', 'Accept-Encoding');
        res.setHeader('Content-Length', String(compressed.length));
        res.end(compressed);
      });
      return res;
    } catch {
      return origJson(body);
    }
  }) as typeof res.json;
  next();
});

// Cache respons TTL ringan untuk endpoint bacaan massal (status, profil sekolah, jadwal ujian)
const responseCache = new Map<string, { expiresAt: number; payload: unknown }>();
function getCachedResponse<T>(key: string): T | null {
  const hit = responseCache.get(key);
  if (!hit) return null;
  if (Date.now() > hit.expiresAt) {
    responseCache.delete(key);
    return null;
  }
  return hit.payload as T;
}
function setCachedResponse(key: string, payload: unknown, ttlMs: number): void {
  if (responseCache.size > 500) {
    const now = Date.now();
    for (const [k, v] of responseCache.entries()) {
      if (now > v.expiresAt) responseCache.delete(k);
    }
  }
  responseCache.set(key, { expiresAt: Date.now() + ttlMs, payload });
}
function invalidateCachedResponse(prefix: string): void {
  for (const key of responseCache.keys()) {
    if (key.startsWith(prefix)) responseCache.delete(key);
  }
}

// Pembatas lonjakan permintaan aman untuk Wi-Fi sekolah (banyak siswa berbagi 1 IP publik)
const ipBuckets = new Map<string, { count: number; resetAt: number }>();
const aiIpBuckets = new Map<string, { count: number; resetAt: number }>();
function checkRateBucket(
  store: Map<string, { count: number; resetAt: number }>,
  key: string,
  limit: number,
  windowMs: number,
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (store.size > 4000) {
    for (const [k, v] of store.entries()) {
      if (now > v.resetAt) store.delete(k);
    }
  }
  const existing = store.get(key);
  if (!existing || now > existing.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= limit) {
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)) };
  }
  existing.count++;
  return { allowed: true, retryAfterSec: 0 };
}

app.use('/api', (req, res, next) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || 'unknown');
  // Batas umum longgar (3000 req/menit per IP) agar 1.500 pengguna di Wi-Fi sekolah tidak terblokir
  const general = checkRateBucket(ipBuckets, clientIp, 3000, 60_000);
  if (!general.allowed) {
    res.setHeader('Retry-After', String(general.retryAfterSec));
    res.status(429).json({
      error: 'TOO_MANY_REQUESTS',
      message: 'Lalu lintas sedang sangat padat. Silakan tunggu beberapa detik lalu coba kembali.',
    });
    return;
  }
  if (req.path.startsWith('/ai/')) {
    // Batas khusus endpoint AI berat untuk mencegah lonjakan kuota & antrean panjang
    const aiLimit = checkRateBucket(aiIpBuckets, clientIp, 45, 60_000);
    if (!aiLimit.allowed) {
      res.setHeader('Retry-After', String(aiLimit.retryAfterSec));
      res.status(429).json({
        error: 'AI_BUSY',
        message: 'Layanan AI sedang melayani banyak permintaan bersamaan. Mohon tunggu sebentar lalu coba lagi.',
      });
      return;
    }
  }
  next();
});

// Security headers (no X-Frame-Options because preview runs in an iframe)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Akun pemilik utama penyimpanan Supabase: Dedi Sutanto, S.E.
const PRIMARY_OWNER_EMAILS = [
  'd2m.kirana@gmail.com',
  'dedisutanto72@guru.sma.belajar.id',
] as const;
const PRIMARY_OWNER_GROUP = 'dedi_sutanto';
const PRIMARY_OWNER_NAME = 'Dedi Sutanto, S.E.';
const PRIMARY_OWNER_NIP = '19821227 202421 1 008';

function isPrimaryOwnerEmail(email?: string | null): boolean {
  const clean = String(email || '').trim().toLowerCase();
  return PRIMARY_OWNER_EMAILS.includes(clean as (typeof PRIMARY_OWNER_EMAILS)[number]);
}

function getOwnerGroup(email?: string | null): string | null {
  return isPrimaryOwnerEmail(email) ? PRIMARY_OWNER_GROUP : null;
}

function isMissingRelationError(err: { code?: string; message?: string } | null | undefined): boolean {
  if (!err) return false;
  const code = String(err.code || '');
  const msg = String(err.message || '').toLowerCase();
  return (
    code === '42P01' ||
    code === 'PGRST205' ||
    msg.includes('could not find the table') ||
    msg.includes('does not exist')
  );
}

// Types for authenticated requests
interface AuthenticatedUser {
  id: string;
  email: string;
  fullName: string;
  nip?: string | null;
  roles: string[];
  accessToken: string;
  isPrimaryOwner?: boolean;
  storageMode?: 'supabase' | 'default';
}

declare global {
  namespace Express {
    interface Request {
      authUser?: AuthenticatedUser;
    }
  }
}

function getBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice(7).trim();
  return token || null;
}

function requireSupabaseAdmin(res: Response) {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(503).json({
      error: 'SUPABASE_NOT_CONFIGURED',
      message:
        'Database Supabase belum dikonfigurasi. Tambahkan SUPABASE_URL, SUPABASE_ANON_KEY, dan SUPABASE_SERVICE_ROLE_KEY di Settings > Secrets sebelum menyimpan atau membaca data sekolah.',
    });
    return null;
  }
  return admin;
}

// Cache verifikasi token sementara (TTL 45 detik, kunci hash SHA-256)
// Mengurangi ~90% beban panggilan ke Supabase Auth & DB saat ribuan pengguna aktif bersamaan
const AUTH_CACHE_TTL_MS = 45_000;
const AUTH_CACHE_MAX = 2500;
const authUserCache = new Map<string, { expiresAt: number; user: AuthenticatedUser }>();

function hashBearerToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function invalidateAuthCacheByToken(token: string): void {
  authUserCache.delete(hashBearerToken(token));
}

async function resolveAuthUser(req: Request): Promise<AuthenticatedUser | null> {
  const token = getBearerToken(req);
  if (!token) return null;
  const tokenKey = hashBearerToken(token);
  const cached = authUserCache.get(tokenKey);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.user;
  }

  const anon = createSupabaseAnonClient();
  const admin = createSupabaseAdminClient();
  if (!anon || !admin) return null;

  const { data, error } = await anon.auth.getUser(token);
  if (error || !data.user) {
    authUserCache.delete(tokenKey);
    return null;
  }

  const [{ data: profile }, { data: rolesRows }] = await Promise.all([
    admin.from('profiles').select('full_name, email, nip').eq('id', data.user.id).maybeSingle(),
    admin.from('user_roles').select('role').eq('user_id', data.user.id),
  ]);

  const userEmail = String(profile?.email || data.user.email || '').trim();
  const isOwner = isPrimaryOwnerEmail(userEmail);
  const rawName = String(profile?.full_name || data.user.user_metadata?.full_name || '').trim();
  const fullName =
    rawName && rawName.toLowerCase() !== userEmail.toLowerCase()
      ? rawName
      : isOwner
      ? PRIMARY_OWNER_NAME
      : userEmail || 'Pengguna';
  const nip = profile?.nip || (isOwner ? PRIMARY_OWNER_NIP : null);

  const user: AuthenticatedUser = {
    id: data.user.id,
    email: userEmail,
    fullName,
    nip,
    roles: (rolesRows || []).map((r: { role: string }) => r.role),
    accessToken: token,
    isPrimaryOwner: isOwner,
    storageMode: isOwner ? 'supabase' : 'default',
  };

  if (authUserCache.size >= AUTH_CACHE_MAX) {
    const now = Date.now();
    for (const [k, v] of authUserCache.entries()) {
      if (now >= v.expiresAt) authUserCache.delete(k);
    }
    if (authUserCache.size >= AUTH_CACHE_MAX) {
      const firstKey = authUserCache.keys().next().value;
      if (firstKey) authUserCache.delete(firstKey);
    }
  }
  authUserCache.set(tokenKey, { expiresAt: Date.now() + AUTH_CACHE_TTL_MS, user });
  return user;
}

async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  try {
    const user = await resolveAuthUser(req);
    if (!user) {
      res.status(401).json({
        error: 'UNAUTHORIZED',
        message: 'Sesi Anda belum terautentikasi atau telah berakhir. Silakan masuk terlebih dahulu.',
      });
      return;
    }
    req.authUser = user;
    next();
  } catch (err) {
    next(err);
  }
}

function requireRoles(allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.authUser;
    if (!user) {
      res.status(401).json({ error: 'UNAUTHORIZED', message: 'Silakan masuk terlebih dahulu.' });
      return;
    }
    const ok = user.roles.some((r) => allowedRoles.includes(r) || r === 'admin_sekolah');
    if (!ok) {
      res.status(403).json({
        error: 'FORBIDDEN',
        message: 'Anda tidak memiliki hak akses untuk melakukan tindakan pada ruang ini.',
      });
      return;
    }
    next();
  };
}

async function writeAuditLog(params: {
  user?: AuthenticatedUser;
  action: string;
  entityName: string;
  entityId?: string;
  detail?: Record<string, unknown>;
}) {
  const admin = createSupabaseAdminClient();
  if (!admin) return;
  try {
    await admin.from('audit_logs').insert({
      actor_user_id: params.user?.id || null,
      actor_name: params.user?.fullName || 'Sistem',
      action: params.action,
      entity_name: params.entityName,
      entity_id: params.entityId || null,
      detail: params.detail || {},
    });
  } catch {
    // Non-blocking audit log write
  }
}

// -----------------------------------------------------------------------------
// SYSTEM STATUS & PUBLIC METADATA
// -----------------------------------------------------------------------------
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

function isAiStudioEnvironment(req: express.Request): boolean {
  if (
    process.env.RAILWAY_ENVIRONMENT ||
    process.env.RAILWAY_PUBLIC_DOMAIN ||
    process.env.RENDER ||
    process.env.VERCEL
  ) {
    return false;
  }
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  return (
    host.startsWith('localhost') ||
    host.startsWith('127.0.0.1') ||
    host.startsWith('ais-dev-') ||
    host.includes('aistudio.google.com')
  );
}

app.get('/api/system/status', async (req, res) => {
  const showSqlMigrations = isAiStudioEnvironment(req);
  const cached = getCachedResponse<Record<string, unknown>>('system_status');
  if (cached) {
    res.json({ ...cached, showSqlMigrations });
    return;
  }
  const [supabase, youtube] = await Promise.all([
    checkSupabaseConnection(),
    checkYouTubeConnection(false),
  ]);
  const payload = {
    school: SCHOOL_INFO,
    supabase,
    gemini: {
      configured: isGeminiConfigured(),
      status: isGeminiConfigured() ? 'Terhubung' : 'Belum dikonfigurasi',
      model: 'gemini-helium',
    },
    youtube,
    activationCodesConfigured: {
      tataUsaha: Boolean((process.env.TU_INITIAL_PASSWORD || '').trim()),
      guru: Boolean((process.env.TEACHER_INITIAL_PASSWORD || '').trim()),
    },
  };
  setCachedResponse('system_status', payload, 20_000);
  res.json({ ...payload, showSqlMigrations });
});

app.post('/api/youtube/test', async (_req, res) => {
  const result = await checkYouTubeConnection(true);
  res.json({ youtube: result });
});

app.get('/api/reference/metadata', (_req, res) => {
  res.json({
    school: SCHOOL_INFO,
    classrooms: CLASSROOMS_LIST,
    subjects: SUBJECTS_LIST,
    osnBranches: OSN_BRANCHES,
  });
});

// Download SQL Migration files — hanya diizinkan pada lingkungan pengembangan AI Studio
app.get('/api/migrations/:filename', (req, res) => {
  if (!isAiStudioEnvironment(req)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'File migrasi SQL disembunyikan pada akses publik.',
    });
    return;
  }
  const allowed = [
    '001_initial_schema.sql',
    '002_rls_policies.sql',
    '003_seed_reference.sql',
    '004_media_links.sql',
    '005_operasional_harian.sql',
    '006_absensi_guru.sql',
    '007_koordinasi_waka_dan_poin.sql',
    '008_tatib_dan_pembinaan_berjenjang.sql',
    '009_teacher_assignments_columns.sql',
    '010_supabase_app_data_storage.sql',
    '011_bahan_bacaan.sql',
    '012_remove_four_religion_subjects.sql',
  ];
  const file = String(req.params.filename || '');
  if (!allowed.includes(file)) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'File migrasi tidak ditemukan.' });
    return;
  }
  const baseDir = path.resolve(process.cwd(), 'supabase', 'migrations');
  const resolved = path.resolve(baseDir, file);
  if (!resolved.startsWith(baseDir + path.sep) || !fs.existsSync(resolved)) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'File migrasi belum tersedia di server.' });
    return;
  }
  const content = fs.readFileSync(resolved, 'utf-8');
  res.setHeader('Content-Type', 'text/sql; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${file}"`);
  res.setHeader('Cache-Control', 'no-store');
  res.send(content);
});

// -----------------------------------------------------------------------------
// AUTHENTICATION (REAL SUPABASE AUTH)
// -----------------------------------------------------------------------------
const loginSchema = z.object({
  email: z.string().email('Format email tidak valid.'),
  password: z.string().min(1, 'Kata sandi wajib diisi.'),
});

app.post('/api/auth/login', async (req, res) => {
  const anon = createSupabaseAnonClient();
  const admin = createSupabaseAdminClient();
  if (!anon || !admin) {
    res.status(503).json({
      error: 'SUPABASE_NOT_CONFIGURED',
      message:
        'Supabase Auth belum dikonfigurasi. Tambahkan SUPABASE_URL, SUPABASE_ANON_KEY, dan SUPABASE_SERVICE_ROLE_KEY di Settings > Secrets.',
    });
    return;
  }

  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Data tidak valid.' });
    return;
  }

  const { data, error } = await anon.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.session || !data.user) {
    res.status(401).json({
      error: 'AUTH_FAILED',
      message: 'Email atau kata sandi tidak sesuai, atau akun belum diaktifkan.',
    });
    return;
  }

  const [{ data: profile }, { data: rolesRows }] = await Promise.all([
    admin.from('profiles').select('full_name, email, nip, must_change_password').eq('id', data.user.id).maybeSingle(),
    admin.from('user_roles').select('role').eq('user_id', data.user.id),
  ]);

  const roles = (rolesRows || []).map((r: { role: string }) => r.role);
  const userEmail = String(profile?.email || data.user.email || '').trim();
  const isOwner = isPrimaryOwnerEmail(userEmail);
  const rawName = String(profile?.full_name || data.user.user_metadata?.full_name || '').trim();
  const fullName =
    rawName && rawName.toLowerCase() !== userEmail.toLowerCase()
      ? rawName
      : isOwner
      ? PRIMARY_OWNER_NAME
      : userEmail || '';
  const nip = profile?.nip || (isOwner ? PRIMARY_OWNER_NIP : null);

  // Sinkronisasi otomatis profil identitas jika pemilik utama belum memiliki nama/NIP di profiles
  if (isOwner && (!profile?.full_name || !profile?.nip)) {
    try {
      await admin.from('profiles').upsert({
        id: data.user.id,
        full_name: fullName,
        email: userEmail,
        nip,
        must_change_password: Boolean(profile?.must_change_password),
      });
    } catch {
      // non-blocking profile sync
    }
  }

  // Sinkronisasi otomatis Nama & NIP guru ke tabel teachers di Supabase saat masuk
  await syncTeacherRecordOnAuth(admin, {
    userId: data.user.id,
    fullName,
    email: userEmail,
    nip,
    roles,
  });

  res.json({
    accessToken: data.session.access_token,
    user: {
      id: data.user.id,
      email: userEmail,
      fullName,
      nip,
      mustChangePassword: Boolean(profile?.must_change_password),
      roles,
      isPrimaryOwner: isOwner,
      storageMode: isOwner ? 'supabase' : 'default',
    },
  });
});

const activateStaffSchema = z.object({
  fullName: z.string().min(2, 'Nama lengkap minimal 2 karakter.'),
  email: z.string().email('Email tidak valid.'),
  activationCode: z.string().min(1, 'Kode aktivasi sementara wajib diisi.'),
  newPassword: z.string().min(8, 'Kata sandi baru minimal 8 karakter.'),
  confirmPassword: z.string().min(8),
  category: z.enum(['tata_usaha', 'guru']),
  nip: z.string().optional(),
  roles: z.array(z.string()).optional(),
});

app.post('/api/auth/activate-staff', async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;

  const parsed = activateStaffSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Data aktivasi tidak valid.' });
    return;
  }

  const { fullName, email, activationCode, newPassword, confirmPassword, category, nip, roles } = parsed.data;
  if (newPassword !== confirmPassword) {
    res.status(400).json({ error: 'PASSWORD_MISMATCH', message: 'Konfirmasi kata sandi tidak cocok.' });
    return;
  }

  const expectedCode =
    category === 'tata_usaha'
      ? (process.env.TU_INITIAL_PASSWORD || '').trim()
      : (process.env.TEACHER_INITIAL_PASSWORD || '').trim();

  if (!expectedCode) {
    res.status(503).json({
      error: 'ACTIVATION_NOT_CONFIGURED',
      message:
        category === 'tata_usaha'
          ? 'Kode aktivasi sementara TU belum diatur pada server (TU_INITIAL_PASSWORD). Hubungi administrator sekolah.'
          : 'Kode aktivasi sementara Guru belum diatur pada server (TEACHER_INITIAL_PASSWORD). Hubungi administrator sekolah.',
    });
    return;
  }

  const a = Buffer.from(activationCode);
  const b = Buffer.from(expectedCode);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.status(403).json({ error: 'INVALID_CODE', message: 'Kode aktivasi sementara tidak valid.' });
    return;
  }

  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email,
    password: newPassword,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });

  if (createErr || !created.user) {
    res.status(400).json({
      error: 'USER_CREATE_FAILED',
      message: createErr?.message || 'Gagal membuat akun pengguna baru.',
    });
    return;
  }

  await admin.from('profiles').insert({
    id: created.user.id,
    full_name: fullName,
    email,
    nip: nip || null,
    must_change_password: false,
  });

  const allowedTeacherRoles = [
    'guru_mapel',
    'guru_piket',
    'wali_kelas',
    'guru_bk',
    'waka_kurikulum',
    'waka_kesiswaan',
    'waka_sarpras',
    'waka_humas',
    'pengawas_ujian',
    'pembimbing_osn',
    'pembina_osis',
    'pembina_ekskul',
  ];

  const assignRoles =
    category === 'tata_usaha'
      ? ['tata_usaha']
      : (roles || ['guru_mapel']).filter((r) => allowedTeacherRoles.includes(r));

  const finalRoles = assignRoles.length > 0 ? assignRoles : [category === 'tata_usaha' ? 'tata_usaha' : 'guru_mapel'];
  for (const role of finalRoles) {
    await admin.from('user_roles').insert({ user_id: created.user.id, role });
  }

  // Simpan otomatis Nama & NIP guru ke Database Guru di Supabase saat aktivasi akun
  if (category === 'guru' || isPrimaryOwnerEmail(email)) {
    const ownerDefaultName = isPrimaryOwnerEmail(email) ? PRIMARY_OWNER_NAME : fullName;
    const ownerDefaultNip = isPrimaryOwnerEmail(email) ? nip || PRIMARY_OWNER_NIP : nip || null;
    await syncTeacherRecordOnAuth(admin, {
      userId: created.user.id,
      fullName: fullName.trim() || ownerDefaultName,
      email,
      nip: ownerDefaultNip,
      roles: finalRoles,
    });
  }

  await writeAuditLog({
    action: 'ACTIVATE_ACCOUNT',
    entityName: 'profiles',
    entityId: created.user.id,
    detail: { category, email, roles: finalRoles },
  });

  res.status(201).json({
    message: 'Akun berhasil diaktifkan dengan kata sandi pribadi Anda. Silakan masuk menggunakan email dan kata sandi baru.',
  });
});

// Lookup student for activation (requires full name + class + NISN verification; returns minimal boolean status)
app.post('/api/auth/lookup-student', async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    fullName: z.string().min(2),
    className: z.string().min(2),
    nisn: z.string().min(5),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Lengkapi nama siswa, kelas, dan NISN untuk verifikasi identitas.' });
    return;
  }

  const { data: student, error } = await admin
    .from('students')
    .select('id, full_name, class_name, account_activated')
    .ilike('full_name', parsed.data.fullName.trim())
    .eq('class_name', parsed.data.className.trim())
    .eq('nisn', parsed.data.nisn.trim())
    .is('deleted_at', null)
    .maybeSingle();

  if (error || !student) {
    res.status(404).json({
      error: 'STUDENT_NOT_FOUND',
      message: 'Data siswa tidak ditemukan atau NISN tidak cocok. Pastikan Tata Usaha telah mengimpor data Anda.',
    });
    return;
  }

  res.json({
    found: true,
    studentId: student.id,
    fullName: student.full_name,
    className: student.class_name,
    accountActivated: Boolean(student.account_activated),
  });
});

const activateStudentSchema = z.object({
  studentId: z.string().uuid(),
  nisn: z.string().min(5),
  email: z.string().email(),
  newPassword: z.string().min(8, 'Kata sandi minimal 8 karakter.'),
  confirmPassword: z.string().min(8),
});

app.post('/api/auth/activate-student', async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const parsed = activateStudentSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Data tidak valid.' });
    return;
  }

  const { studentId, nisn, email, newPassword, confirmPassword } = parsed.data;
  if (newPassword !== confirmPassword) {
    res.status(400).json({ error: 'PASSWORD_MISMATCH', message: 'Konfirmasi kata sandi tidak cocok.' });
    return;
  }
  if (newPassword === nisn) {
    res.status(400).json({ error: 'WEAK_PASSWORD', message: 'Kata sandi tidak boleh sama dengan NISN.' });
    return;
  }

  const { data: student } = await admin
    .from('students')
    .select('id, full_name, nisn, account_activated')
    .eq('id', studentId)
    .eq('nisn', nisn.trim())
    .is('deleted_at', null)
    .maybeSingle();

  if (!student) {
    res.status(404).json({ error: 'STUDENT_NOT_FOUND', message: 'Verifikasi identitas siswa gagal.' });
    return;
  }
  if (student.account_activated) {
    res.status(409).json({ error: 'ALREADY_ACTIVATED', message: 'Akun siswa ini sudah aktif. Silakan masuk atau hubungi Tata Usaha untuk reset.' });
    return;
  }

  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email,
    password: newPassword,
    email_confirm: true,
    user_metadata: { full_name: student.full_name },
  });

  if (createErr || !created.user) {
    res.status(400).json({ error: 'USER_CREATE_FAILED', message: createErr?.message || 'Gagal mengaktifkan akun siswa.' });
    return;
  }

  await admin.from('profiles').insert({
    id: created.user.id,
    full_name: student.full_name,
    email,
    must_change_password: false,
  });
  await admin.from('user_roles').insert({ user_id: created.user.id, role: 'murid' });
  await admin
    .from('students')
    .update({ user_id: created.user.id, account_activated: true })
    .eq('id', student.id);

  res.status(201).json({ message: 'Akun murid berhasil diaktifkan. Silakan masuk dengan email dan kata sandi baru Anda.' });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: req.authUser });
});

app.post('/api/auth/change-password', requireAuth, async (req, res) => {
  const schema = z.object({ newPassword: z.string().min(8, 'Kata sandi baru minimal 8 karakter.') });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const userClient = createSupabaseUserClient(req.authUser!.accessToken);
  if (!userClient) {
    res.status(503).json({ error: 'SUPABASE_NOT_CONFIGURED', message: 'Supabase belum dikonfigurasi.' });
    return;
  }
  const { error } = await userClient.auth.updateUser({ password: parsed.data.newPassword });
  if (error) {
    res.status(400).json({ error: 'UPDATE_FAILED', message: error.message });
    return;
  }
  const admin = createSupabaseAdminClient();
  if (admin) {
    await admin.from('profiles').update({ must_change_password: false }).eq('id', req.authUser!.id);
  }
  invalidateAuthCacheByToken(req.authUser!.accessToken);
  res.json({ message: 'Kata sandi berhasil diperbarui.' });
});

// -----------------------------------------------------------------------------
// SCHOOL PROFILE, ACADEMIC YEARS, CLASSROOMS & SUBJECTS
// -----------------------------------------------------------------------------
app.get('/api/school', async (_req, res) => {
  const cached = getCachedResponse<Record<string, unknown>>('school_public');
  if (cached) {
    res.json(cached);
    return;
  }
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.json({ configured: false, school: SCHOOL_INFO, academicYears: [], classrooms: [], subjects: [] });
    return;
  }
  const [{ data: schools }, { data: academicYears }, { data: classrooms }, { data: subjects }] = await Promise.all([
    admin.from('schools').select('*').limit(1),
    admin.from('academic_years').select('*').order('label', { ascending: false }),
    admin.from('classrooms').select('*').order('name'),
    admin.from('subjects').select('*').order('name'),
  ]);
  const removedSubjectNames = new Set([
    'Pendidikan Agama Kristen',
    'Pendidikan Agama Katolik',
    'Pendidikan Agama Buddha',
    'Pendidikan Agama Hindu',
  ]);
  const removedSubjectCodes = new Set(['PAK', 'PAKT', 'PAB', 'PAH']);
  const filteredSubjects = (subjects || []).filter((row: Record<string, unknown>) => {
    const name = String(row?.name || '');
    const code = String(row?.code || '').toUpperCase();
    return !removedSubjectNames.has(name) && !removedSubjectCodes.has(code);
  });
  const payload = {
    configured: true,
    school: schools?.[0] || SCHOOL_INFO,
    academicYears: academicYears || [],
    classrooms: classrooms || [],
    subjects: filteredSubjects,
  };
  setCachedResponse('school_public', payload, 60_000);
  res.json(payload);
});

app.put('/api/school', requireAuth, requireRoles(['tata_usaha']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    name: z.string().min(2),
    npsn: z.string().optional().nullable(),
    address: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
    email: z.string().optional().nullable(),
    principal_name: z.string().optional().nullable(),
    principal_nip: z.string().optional().nullable(),
    letterhead_header: z.string().optional().nullable(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const { data: existing } = await admin.from('schools').select('id').limit(1).maybeSingle();
  const result = existing
    ? await admin.from('schools').update(parsed.data).eq('id', existing.id).select().single()
    : await admin.from('schools').insert(parsed.data).select().single();

  if (result.error) {
    res.status(500).json({ error: 'DB_ERROR', message: result.error.message });
    return;
  }
  invalidateCachedResponse('school_public');
  invalidateCachedResponse('system_status');
  await writeAuditLog({ user: req.authUser, action: 'UPDATE_SCHOOL', entityName: 'schools', entityId: result.data.id });
  res.json({ data: result.data, message: 'Profil sekolah berhasil disimpan.' });
});

// -----------------------------------------------------------------------------
// DATABASE GURU (AUTO-SYNC NAMA & NIP SAAT LOGIN + CRUD PENUGASAN FLEKSIBEL)
// -----------------------------------------------------------------------------
const ROLE_TO_POSITION_LABEL: Record<string, string> = {
  admin_sekolah: 'Kepala Sekolah / Admin',
  guru_mapel: 'Guru Mapel',
  guru_piket: 'Guru Piket',
  wali_kelas: 'Wali Kelas',
  guru_bk: 'Guru BK',
  waka_kurikulum: 'Waka Kurikulum',
  waka_kesiswaan: 'Waka Kesiswaan',
  waka_sarpras: 'Waka Sarpras',
  waka_humas: 'Waka Humas',
  pengawas_ujian: 'Pengawas Ujian',
  pembimbing_osn: 'Pembimbing OSN',
  pembina_osis: 'Pembina OSIS',
  pembina_ekskul: 'Pembina Ekskul',
};

function isMissingTeacherExtraColumnError(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  const msg = (error.message || '').toLowerCase();
  return (
    error.code === '42703' ||
    error.code === 'PGRST204' ||
    msg.includes('homeroom_class') ||
    msg.includes('subject_names')
  );
}

function normalizeTeacherRow(row: Record<string, unknown>): Record<string, unknown> {
  const rawPositions = Array.isArray(row.extra_positions)
    ? row.extra_positions.map((p) => String(p || '').trim()).filter(Boolean)
    : [];

  let homeroomClass: string | null =
    typeof row.homeroom_class === 'string' && row.homeroom_class.trim()
      ? row.homeroom_class.trim()
      : null;

  let subjectNames: string[] = Array.isArray(row.subject_names)
    ? row.subject_names.map((s) => String(s || '').trim()).filter(Boolean)
    : [];

  const cleanPositions: string[] = [];
  for (const pos of rawPositions) {
    if (/^wali kelas:\s*/i.test(pos)) {
      if (!homeroomClass) homeroomClass = pos.replace(/^wali kelas:\s*/i, '').trim() || null;
      continue;
    }
    if (/^mapel:\s*/i.test(pos)) {
      if (subjectNames.length === 0) {
        subjectNames = pos
          .replace(/^mapel:\s*/i, '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }
      continue;
    }
    cleanPositions.push(pos);
  }

  return {
    ...row,
    homeroom_class: homeroomClass,
    subject_names: subjectNames,
    assigned_classes: Array.isArray(row.assigned_classes) ? row.assigned_classes : [],
    extra_positions: cleanPositions,
  };
}

function buildFallbackExtraPositions(
  positions: string[] | undefined,
  homeroomClass: string | null | undefined,
  subjectNames: string[] | undefined,
): string[] {
  const clean = (positions || [])
    .map((p) => p.trim())
    .filter((p) => p && !/^wali kelas:\s*/i.test(p) && !/^mapel:\s*/i.test(p));
  if (homeroomClass && homeroomClass.trim()) {
    clean.push(`Wali Kelas: ${homeroomClass.trim()}`);
  }
  if (subjectNames && subjectNames.length > 0) {
    clean.push(`Mapel: ${subjectNames.map((s) => s.trim()).filter(Boolean).join(', ')}`);
  }
  return clean;
}

async function syncTeacherRecordOnAuth(
  admin: ReturnType<typeof createSupabaseAdminClient>,
  params: {
    userId: string;
    fullName: string;
    email?: string | null;
    nip?: string | null;
    roles: string[];
  },
) {
  if (!admin) return;
  const cleanEmail = (params.email || '').trim();
  const isOwner = isPrimaryOwnerEmail(cleanEmail);
  const teacherRoles = params.roles.filter((r) => r !== 'murid' && r !== 'tata_usaha');
  if (teacherRoles.length === 0 && !isOwner) return;

  try {
    // 1. Cari berdasarkan user_id
    let existing: { id: string } | null = null;
    const byUser = await admin
      .from('teachers')
      .select('id')
      .eq('user_id', params.userId)
      .is('deleted_at', null)
      .maybeSingle();
    if (byUser.data) existing = byUser.data;

    // 2. Fallback: cari berdasarkan NIP bila ada (untuk Dedi Sutanto gunakan NIP resmi)
    const cleanNip = (params.nip || (isOwner ? PRIMARY_OWNER_NIP : '')).trim();
    if (!existing && cleanNip) {
      const byNip = await admin
        .from('teachers')
        .select('id')
        .eq('nip', cleanNip)
        .is('deleted_at', null)
        .maybeSingle();
      if (byNip.data) existing = byNip.data;
    }

    // 3. Fallback: cari berdasarkan email (untuk Dedi Sutanto cek kedua email agar tidak duplikat)
    if (!existing && isOwner) {
      for (const ownerEmail of PRIMARY_OWNER_EMAILS) {
        const byOwnerEmail = await admin
          .from('teachers')
          .select('id')
          .ilike('email', ownerEmail)
          .is('deleted_at', null)
          .maybeSingle();
        if (byOwnerEmail.data) {
          existing = byOwnerEmail.data;
          break;
        }
      }
      if (!existing) {
        const byName = await admin
          .from('teachers')
          .select('id')
          .ilike('full_name', '%Dedi Sutanto%')
          .is('deleted_at', null)
          .maybeSingle();
        if (byName.data) existing = byName.data;
      }
    } else if (!existing && cleanEmail) {
      const byEmail = await admin
        .from('teachers')
        .select('id')
        .ilike('email', cleanEmail)
        .is('deleted_at', null)
        .maybeSingle();
      if (byEmail.data) existing = byEmail.data;
    }

    if (existing) {
      // Hanya sinkronisasi identitas (Nama, NIP, email, user_id) — jangan menimpa jabatan/wali kelas/mapel/kelas!
      const updatePatch: Record<string, unknown> = {
        user_id: params.userId,
        full_name: params.fullName.trim() || (isOwner ? PRIMARY_OWNER_NAME : ''),
        is_active: true,
      };
      if (cleanNip) updatePatch.nip = cleanNip;
      if (cleanEmail) updatePatch.email = cleanEmail;
      await admin.from('teachers').update(updatePatch).eq('id', existing.id);
      return;
    }

    const defaultPositions = Array.from(
      new Set(
        teacherRoles
          .map((r) => ROLE_TO_POSITION_LABEL[r])
          .filter((lbl): lbl is string => Boolean(lbl)),
      ),
    );

    const insertPayload: Record<string, unknown> = {
      user_id: params.userId,
      full_name: params.fullName.trim(),
      nip: cleanNip || null,
      email: cleanEmail || null,
      employment_status: 'PNS',
      assigned_classes: [],
      extra_positions: defaultPositions,
      is_active: true,
    };

    const { error: insertErr } = await admin.from('teachers').insert({
      ...insertPayload,
      homeroom_class: null,
      subject_names: [],
    });
    if (isMissingTeacherExtraColumnError(insertErr)) {
      await admin.from('teachers').insert(insertPayload);
    }
  } catch {
    // Non-blocking agar login tetap berhasil meski tabel teachers belum siap
  }
}

const teacherSchema = z.object({
  full_name: z.string().min(2, 'Nama guru wajib diisi.'),
  nip: z.string().optional().nullable(),
  nuptk: z.string().optional().nullable(),
  employment_status: z.enum(['PNS', 'PPPK', 'GTT', 'Honorer', 'Lainnya']).default('PNS'),
  homeroom_class: z.string().optional().nullable(),
  subject_names: z.array(z.string()).default([]),
  assigned_classes: z.array(z.string()).default([]),
  extra_positions: z.array(z.string()).default([]),
  phone: z.string().optional().nullable(),
  email: z.string().optional().nullable(),
  is_active: z.boolean().default(true),
});

app.get('/api/teachers', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const search = String(req.query.search || '').trim().toLowerCase();
  const searchDigits = search.replace(/\D/g, '');
  const { data, error } = await admin.from('teachers').select('*').is('deleted_at', null).order('full_name');
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  const normalized = (data || []).map((r) => normalizeTeacherRow(r as Record<string, unknown>));
  if (!search) {
    res.json({ data: normalized });
    return;
  }
  const filtered = normalized.filter((row) => {
    const r = row as Record<string, unknown>;
    const nipRaw = String(r.nip || '').toLowerCase();
    const nipDigits = nipRaw.replace(/\D/g, '');
    const haystack = [
      String(r.full_name || ''),
      nipRaw,
      String(r.nuptk || ''),
      String(r.employment_status || ''),
      String(r.homeroom_class || ''),
      String(r.email || ''),
      String(r.phone || ''),
      ...(Array.isArray(r.extra_positions) ? r.extra_positions.map(String) : []),
      ...(Array.isArray(r.subject_names) ? r.subject_names.map(String) : []),
      ...(Array.isArray(r.assigned_classes) ? r.assigned_classes.map(String) : []),
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(search)) return true;
    if (searchDigits.length >= 4 && nipDigits.includes(searchDigits)) return true;
    return false;
  });
  res.json({ data: filtered });
});

app.post('/api/teachers', requireAuth, requireRoles(['tata_usaha']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const parsed = teacherSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const cleanHomeroom = parsed.data.homeroom_class?.trim() || null;
  const cleanSubjects = parsed.data.subject_names.map((s) => s.trim()).filter(Boolean);
  const cleanPositions = parsed.data.extra_positions.map((s) => s.trim()).filter(Boolean);

  let { data, error } = await admin
    .from('teachers')
    .insert({
      ...parsed.data,
      homeroom_class: cleanHomeroom,
      subject_names: cleanSubjects,
      extra_positions: cleanPositions,
    })
    .select()
    .single();

  if (isMissingTeacherExtraColumnError(error)) {
    const { homeroom_class: _hc, subject_names: _sn, ...baseData } = parsed.data;
    const retry = await admin
      .from('teachers')
      .insert({
        ...baseData,
        extra_positions: buildFallbackExtraPositions(cleanPositions, cleanHomeroom, cleanSubjects),
      })
      .select()
      .single();
    data = retry.data;
    error = retry.error;
  }

  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  await writeAuditLog({ user: req.authUser, action: 'CREATE_TEACHER', entityName: 'teachers', entityId: data.id });
  res.status(201).json({
    data: normalizeTeacherRow(data as Record<string, unknown>),
    message: 'Data guru berhasil ditambahkan.',
  });
});

app.put('/api/teachers/:id', requireAuth, requireRoles(['tata_usaha']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const parsed = teacherSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const patch: Record<string, unknown> = { ...parsed.data };
  if (patch.homeroom_class !== undefined) {
    patch.homeroom_class = typeof patch.homeroom_class === 'string' ? patch.homeroom_class.trim() || null : null;
  }
  if (Array.isArray(patch.subject_names)) {
    patch.subject_names = patch.subject_names.map((s) => String(s).trim()).filter(Boolean);
  }
  if (Array.isArray(patch.extra_positions)) {
    patch.extra_positions = patch.extra_positions.map((s) => String(s).trim()).filter(Boolean);
  }

  let { data, error } = await admin.from('teachers').update(patch).eq('id', req.params.id).select().single();

  if (isMissingTeacherExtraColumnError(error)) {
    const { homeroom_class, subject_names, extra_positions, ...restPatch } = patch;
    const fallbackPatch: Record<string, unknown> = {
      ...restPatch,
      extra_positions: buildFallbackExtraPositions(
        extra_positions as string[] | undefined,
        homeroom_class as string | null | undefined,
        subject_names as string[] | undefined,
      ),
    };
    const retry = await admin.from('teachers').update(fallbackPatch).eq('id', req.params.id).select().single();
    data = retry.data;
    error = retry.error;
  }

  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  await writeAuditLog({ user: req.authUser, action: 'UPDATE_TEACHER', entityName: 'teachers', entityId: String(req.params.id) });
  res.json({
    data: normalizeTeacherRow(data as Record<string, unknown>),
    message: 'Data guru dan penugasan berhasil diperbarui.',
  });
});

app.delete('/api/teachers/:id', requireAuth, requireRoles(['tata_usaha']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { error } = await admin.from('teachers').update({ deleted_at: new Date().toISOString() }).eq('id', req.params.id);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ message: 'Data guru berhasil dihapus.' });
});

// -----------------------------------------------------------------------------
// DATABASE SISWA (SINGLE SOURCE OF TRUTH + IMPORT EXCEL/CSV + VALIDATION)
// -----------------------------------------------------------------------------
function isValidCalendarDate(year: number, month: number, day: number): boolean {
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const dt = new Date(Date.UTC(year, month - 1, day));
  return dt.getUTCFullYear() === year && dt.getUTCMonth() === month - 1 && dt.getUTCDate() === day;
}

const IMPORT_MONTH_MAP_ID: Record<string, number> = {
  jan: 1, januari: 1, january: 1,
  feb: 2, februari: 2, february: 2,
  mar: 3, maret: 3, march: 3,
  apr: 4, april: 4,
  mei: 5, may: 5,
  jun: 6, juni: 6, june: 6,
  jul: 7, juli: 7, july: 7,
  agu: 8, agt: 8, agustus: 8, aug: 8, august: 8,
  sep: 9, sept: 9, september: 9,
  okt: 10, oktober: 10, oct: 10, october: 10,
  nov: 11, november: 11,
  des: 12, desember: 12, dec: 12, december: 12,
};

function normalizeBirthDate(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const s = String(raw).trim();
  if (!s) return null;
  const ymd = s.match(/^(\d{4})[\/\-\.](\d{1,2})[\/\-\.](\d{1,2})$/);
  if (ymd) {
    const y = Number(ymd[1]);
    const m = Number(ymd[2]);
    const d = Number(ymd[3]);
    if (isValidCalendarDate(y, m, d)) {
      return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }
    return null;
  }
  const dmy = s.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2,4})$/);
  if (dmy) {
    const a = Number(dmy[1]);
    const b = Number(dmy[2]);
    let y = Number(dmy[3]);
    if (y < 100) y += y >= 50 ? 1900 : 2000;
    if (isValidCalendarDate(y, b, a)) {
      return `${String(y).padStart(4, '0')}-${String(b).padStart(2, '0')}-${String(a).padStart(2, '0')}`;
    }
    if (isValidCalendarDate(y, a, b)) {
      return `${String(y).padStart(4, '0')}-${String(a).padStart(2, '0')}-${String(b).padStart(2, '0')}`;
    }
    return null;
  }
  const textDate = s.match(/^(\d{1,2})\s+([A-Za-z\.]+)\s+(\d{4})$/);
  if (textDate) {
    const d = Number(textDate[1]);
    const mKey = textDate[2].toLowerCase().replace(/\./g, '');
    const y = Number(textDate[3]);
    const m = IMPORT_MONTH_MAP_ID[mKey];
    if (m && isValidCalendarDate(y, m, d)) {
      return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }
  }
  if (/^\d{4,6}$/.test(s)) {
    const serial = Number(s);
    if (serial > 10000 && serial < 90000) {
      const utc = new Date(Math.round((serial - 25569) * 86400 * 1000));
      if (!Number.isNaN(utc.getTime())) {
        return utc.toISOString().slice(0, 10);
      }
    }
  }
  return null;
}

function normalizeGenderInput(raw: string | null | undefined): 'L' | 'P' | null {
  const g = String(raw || '').trim().toUpperCase();
  if (!g) return null;
  if (g === 'L' || g.startsWith('LAKI') || g === 'PRIA' || g === 'M' || g === 'MALE') return 'L';
  if (g === 'P' || g.startsWith('PEREMPUAN') || g.startsWith('WANITA') || g === 'F' || g === 'FEMALE') return 'P';
  return null;
}

function emptyToNull(value: string | null | undefined): string | null {
  if (value == null) return null;
  const trimmed = String(value).trim();
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeClassName(value: string): string {
  return String(value || '')
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '');
}

const studentSchema = z.object({
  full_name: z.string().trim().min(2, 'Nama lengkap siswa wajib diisi.'),
  nis: z.string().trim().optional().nullable().default(''),
  nisn: z.string().trim().regex(/^\d{10}$/, 'NISN harus terdiri atas tepat 10 digit angka.'),
  gender: z.enum(['L', 'P']),
  birth_place: z.string().optional().nullable(),
  birth_date: z.string().optional().nullable(),
  class_name: z.string().trim().min(2, 'Kelas wajib dipilih.'),
  guardian_name: z.string().optional().nullable(),
  guardian_phone: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
  status: z.enum(['Aktif', 'Mutasi Masuk', 'Mutasi Keluar', 'Lulus', 'Alumni', 'Nonaktif']).default('Aktif'),
});

function canonicalClassKey(value: string): string {
  return String(value || '')
    .trim()
    .toUpperCase()
    .replace(/[\s._-]+/g, '');
}

function compareClassNames(a: string, b: string): number {
  const rankGrade = (s: string) => {
    const k = canonicalClassKey(s);
    if (k.startsWith('XII')) return 12;
    if (k.startsWith('XI')) return 11;
    if (k.startsWith('X')) return 10;
    return 99;
  };
  const ga = rankGrade(a);
  const gb = rankGrade(b);
  if (ga !== gb) return ga - gb;
  return a.localeCompare(b, 'id', { numeric: true, sensitivity: 'base' });
}

app.get('/api/students', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  const isStaff = user.roles.some((r) => r !== 'murid');
  const className = String(req.query.className || '').trim();
  const search = String(req.query.search || '').trim().toLowerCase();

  if (!isStaff) {
    const { data, error } = await admin
      .from('students')
      .select('*')
      .is('deleted_at', null)
      .eq('user_id', user.id)
      .order('class_name')
      .order('full_name');
    if (error) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }
    res.json({ data: data || [], availableClasses: [], totalActive: (data || []).length });
    return;
  }

  // Ambil seluruh data siswa aktif secara bertahap agar tidak terpotong batas 1.000 baris Supabase
  const allRows: Array<Record<string, unknown>> = [];
  const pageSize = 1000;
  let from = 0;
  while (from < 10000) {
    const { data, error } = await admin
      .from('students')
      .select('*')
      .is('deleted_at', null)
      .order('class_name')
      .order('full_name')
      .range(from, from + pageSize - 1);
    if (error) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }
    const batch = data || [];
    allRows.push(...batch);
    if (batch.length < pageSize) break;
    from += pageSize;
  }

  // Hitung daftar kelas yang benar-benar ada di database (dengan jumlah siswa)
  const classCountMap = new Map<string, { name: string; count: number; key: string }>();
  for (const row of allRows) {
    const rawName = String(row.class_name || '').trim();
    if (!rawName) continue;
    const key = canonicalClassKey(rawName);
    const existing = classCountMap.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      classCountMap.set(key, { name: rawName, count: 1, key });
    }
  }
  const availableClasses = Array.from(classCountMap.values())
    .sort((a, b) => compareClassNames(a.name, b.name))
    .map(({ name, count }) => ({ name, count }));

  // Filter kelas secara fleksibel (X1 cocok dengan X-1, X 1, X.1, x1)
  let filtered = allRows;
  if (className) {
    const targetKey = canonicalClassKey(className);
    filtered = filtered.filter((r) => canonicalClassKey(String(r.class_name || '')) === targetKey);
  }
  if (search) {
    filtered = filtered.filter((r) => {
      const fn = String(r.full_name || '').toLowerCase();
      const nisn = String(r.nisn || '').toLowerCase();
      const nis = String(r.nis || '').toLowerCase();
      const cls = String(r.class_name || '').toLowerCase();
      return fn.includes(search) || nisn.includes(search) || nis.includes(search) || cls.includes(search);
    });
  }

  filtered.sort((a, b) => {
    const cmpClass = compareClassNames(String(a.class_name || ''), String(b.class_name || ''));
    if (cmpClass !== 0) return cmpClass;
    return String(a.full_name || '').localeCompare(String(b.full_name || ''), 'id');
  });

  res.json({ data: filtered, availableClasses, totalActive: allRows.length });
});

app.post('/api/students', requireAuth, requireRoles(['tata_usaha']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const parsed = studentSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }

  const normalizedClass = normalizeClassName(parsed.data.class_name);
  const { data: dup } = await admin
    .from('students')
    .select('id, full_name')
    .eq('nisn', parsed.data.nisn)
    .eq('status', 'Aktif')
    .is('deleted_at', null)
    .maybeSingle();

  if (dup) {
    res.status(409).json({
      error: 'DUPLICATE_NISN',
      message: `NISN ${parsed.data.nisn} sudah terdaftar atas nama ${dup.full_name}.`,
    });
    return;
  }

  const [{ data: classroom }, { data: activeYear }] = await Promise.all([
    admin.from('classrooms').select('id').eq('name', normalizedClass).maybeSingle(),
    admin.from('academic_years').select('id').eq('is_active', true).maybeSingle(),
  ]);
  const { data, error } = await admin
    .from('students')
    .insert({
      ...parsed.data,
      nis: (parsed.data.nis ?? '').trim(),
      class_name: normalizedClass,
      birth_place: emptyToNull(parsed.data.birth_place),
      birth_date: normalizeBirthDate(parsed.data.birth_date),
      guardian_name: emptyToNull(parsed.data.guardian_name),
      guardian_phone: emptyToNull(parsed.data.guardian_phone),
      address: emptyToNull(parsed.data.address),
      classroom_id: classroom?.id || null,
      academic_year_id: activeYear?.id || null,
    })
    .select()
    .single();
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  await writeAuditLog({ user: req.authUser, action: 'CREATE_STUDENT', entityName: 'students', entityId: data.id });
  res.status(201).json({ data, message: 'Data siswa berhasil disimpan dan disinkronkan ke seluruh modul.' });
});

app.put('/api/students/:id', requireAuth, requireRoles(['tata_usaha']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const parsed = studentSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const updatePayload: Record<string, unknown> = { ...parsed.data };
  if ('nis' in parsed.data) updatePayload.nis = (parsed.data.nis ?? '').trim();
  if ('birth_date' in parsed.data) updatePayload.birth_date = normalizeBirthDate(parsed.data.birth_date);
  if ('birth_place' in parsed.data) updatePayload.birth_place = emptyToNull(parsed.data.birth_place);
  if ('guardian_name' in parsed.data) updatePayload.guardian_name = emptyToNull(parsed.data.guardian_name);
  if ('guardian_phone' in parsed.data) updatePayload.guardian_phone = emptyToNull(parsed.data.guardian_phone);
  if ('address' in parsed.data) updatePayload.address = emptyToNull(parsed.data.address);
  if (parsed.data.class_name) {
    const normalizedClass = normalizeClassName(parsed.data.class_name);
    updatePayload.class_name = normalizedClass;
    const { data: classroom } = await admin.from('classrooms').select('id').eq('name', normalizedClass).maybeSingle();
    updatePayload.classroom_id = classroom?.id || null;
  }
  const { data, error } = await admin.from('students').update(updatePayload).eq('id', req.params.id).select().single();
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  await writeAuditLog({ user: req.authUser, action: 'UPDATE_STUDENT', entityName: 'students', entityId: data.id });
  res.json({ data, message: 'Data siswa berhasil diperbarui.' });
});

app.delete('/api/students/:id', requireAuth, requireRoles(['tata_usaha']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { error } = await admin.from('students').update({ deleted_at: new Date().toISOString() }).eq('id', req.params.id);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  await writeAuditLog({ user: req.authUser, action: 'DELETE_STUDENT', entityName: 'students', entityId: String(req.params.id) });
  res.json({ message: 'Data siswa berhasil dihapus dari daftar aktif.' });
});

app.post('/api/students/clear-nis', requireAuth, requireRoles(['tata_usaha']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { count, error } = await admin
    .from('students')
    .update({ nis: '' }, { count: 'exact' })
    .is('deleted_at', null)
    .neq('nis', '');
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  const clearedCount = count ?? 0;
  await writeAuditLog({
    user: req.authUser,
    action: 'CLEAR_STUDENTS_NIS',
    entityName: 'students',
    entityId: 'all',
    detail: { clearedCount },
  });
  res.json({
    clearedCount,
    message:
      clearedCount > 0
        ? `NIS berhasil dikosongkan untuk ${clearedCount} data siswa aktif.`
        : 'Seluruh data siswa aktif sudah memiliki kolom NIS kosong.',
  });
});

app.post('/api/students/delete-all', requireAuth, requireRoles(['tata_usaha']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    confirm: z.literal(true, {
      message: 'Konfirmasi penghapusan seluruh database siswa diperlukan.',
    }),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Konfirmasi tidak valid.' });
    return;
  }
  const { count, error } = await admin
    .from('students')
    .delete({ count: 'exact' })
    .not('id', 'is', null);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: `Gagal menghapus database siswa: ${error.message}` });
    return;
  }
  const deletedCount = count ?? 0;
  await writeAuditLog({
    user: req.authUser,
    action: 'DELETE_ALL_STUDENTS',
    entityName: 'students',
    entityId: 'all',
    detail: { deletedCount },
  });
  res.json({
    deletedCount,
    message:
      deletedCount > 0
        ? `Seluruh database siswa lama (${deletedCount} data) berhasil dihapus. Silakan unggah file Excel baru.`
        : 'Database siswa sudah kosong dan siap menerima unggahan file Excel baru.',
  });
});

app.post('/api/students/import', requireAuth, requireRoles(['tata_usaha']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const importStudentRowSchema = z.object({
    full_name: z.string().trim().min(2, 'Nama siswa wajib diisi.'),
    nisn: z.string().trim().regex(/^\d{10}$/, 'NISN harus terdiri atas tepat 10 digit angka.'),
    class_name: z.string().trim().min(1, 'Kelas wajib diisi.'),
    nis: z.string().optional().nullable(),
    gender: z.string().optional().nullable(),
    birth_place: z.string().optional().nullable(),
    birth_date: z.string().optional().nullable(),
    address: z.string().optional().nullable(),
    guardian_name: z.string().optional().nullable(),
    guardian_phone: z.string().optional().nullable(),
  });
  const schema = z.object({
    rows: z
      .array(importStudentRowSchema)
      .min(1, 'Minimal 1 baris siswa diperlukan.')
      .max(2000, 'Maksimal 2000 baris per impor.'),
    replaceExisting: z.boolean().default(false),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const rowIdx = typeof issue?.path?.[1] === 'number' ? issue.path[1] + 1 : null;
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: rowIdx
        ? `Validasi gagal pada baris #${rowIdx}: ${issue?.message || 'Format tidak valid.'}`
        : issue?.message || 'Format baris impor tidak valid.',
    });
    return;
  }

  // Query classrooms & active academic year once for FK linkage
  const [{ data: classrooms, error: classErr }, { data: activeYear }] = await Promise.all([
    admin.from('classrooms').select('id, name'),
    admin.from('academic_years').select('id').eq('is_active', true).maybeSingle(),
  ]);
  if (classErr) {
    const isMissingTable = classErr.message.toLowerCase().includes('does not exist') || classErr.code === '42P01';
    res.status(500).json({
      error: 'DB_ERROR',
      message: isMissingTable
        ? 'Tabel classrooms belum tersedia di Supabase. Pastikan migrasi SQL 001 → 002 → 003 sudah dijalankan berurutan di SQL Editor Supabase.'
        : `Gagal membaca data kelas di Supabase: ${classErr.message}`,
    });
    return;
  }
  const classroomMap = new Map<string, string>();
  for (const c of (classrooms || []) as Array<{ id: string; name: string }>) {
    classroomMap.set(normalizeClassName(c.name), c.id);
  }

  // Deduplikasi baris di dalam file impor yang diunggah
  const seen = new Set<string>();
  const uniqueRows: Array<{
    full_name: string;
    nisn: string;
    class_name: string;
    nis: string | null;
    gender: 'L' | 'P' | null;
    birth_place: string | null;
    birth_date: string | null;
    address: string | null;
    guardian_name: string | null;
    guardian_phone: string | null;
  }> = [];
  const skipped: Array<{ nisn: string; full_name: string; reason: string }> = [];

  for (const row of parsed.data.rows) {
    if (seen.has(row.nisn)) {
      skipped.push({ nisn: row.nisn, full_name: row.full_name, reason: 'NISN ganda dalam file (diabaikan)' });
      continue;
    }
    seen.add(row.nisn);
    uniqueRows.push({
      full_name: row.full_name.trim(),
      nisn: row.nisn.trim(),
      class_name: normalizeClassName(row.class_name),
      nis: emptyToNull(row.nis),
      gender: normalizeGenderInput(row.gender),
      birth_place: emptyToNull(row.birth_place),
      birth_date: normalizeBirthDate(row.birth_date),
      address: emptyToNull(row.address),
      guardian_name: emptyToNull(row.guardian_name),
      guardian_phone: emptyToNull(row.guardian_phone),
    });
  }

  // Ambil seluruh data siswa yang saat ini tersimpan di Supabase (paginasi agar tidak terpotong batas 1000 baris)
  const existingByNisn = new Map<string, { id: string; deleted_at: string | null }>();
  const allExistingIds: Array<{ id: string; nisn: string }> = [];
  const PAGE_SIZE = 1000;
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const { data: page, error: fetchErr } = await admin
      .from('students')
      .select('id, nisn, deleted_at')
      .range(offset, offset + PAGE_SIZE - 1);
    if (fetchErr) {
      const isMissingTable = fetchErr.message.toLowerCase().includes('does not exist') || fetchErr.code === '42P01';
      res.status(500).json({
        error: 'DB_ERROR',
        message: isMissingTable
          ? 'Tabel students belum tersedia di Supabase. Pastikan migrasi SQL 001 → 002 → 003 sudah dijalankan berurutan di SQL Editor Supabase.'
          : `Gagal membaca data siswa lama di Supabase: ${fetchErr.message}`,
      });
      return;
    }
    const rowsPage = (page || []) as Array<{ id: string; nisn: string; deleted_at: string | null }>;
    for (const r of rowsPage) {
      allExistingIds.push({ id: r.id, nisn: r.nisn });
      // Prioritaskan baris aktif bila ada riwayat ganda
      if (!existingByNisn.has(r.nisn) || r.deleted_at === null) {
        existingByNisn.set(r.nisn, { id: r.id, deleted_at: r.deleted_at });
      }
    }
    if (rowsPage.length < PAGE_SIZE) break;
  }

  const toInsert: Array<Record<string, unknown>> = [];
  const toUpdate: Array<{ id: string; patch: Record<string, unknown> }> = [];
  const keepIds = new Set<string>();

  for (const row of uniqueRows) {
    const basePayload: Record<string, unknown> = {
      full_name: row.full_name,
      nisn: row.nisn,
      class_name: row.class_name,
      classroom_id: classroomMap.get(row.class_name) || null,
      academic_year_id: activeYear?.id || null,
      status: 'Aktif',
      deleted_at: null,
    };
    const found = existingByNisn.get(row.nisn);
    if (found) {
      // Saat memperbarui siswa lama, hanya timpa kolom biodata bila di file impor memang terisi
      if (row.nis !== null) basePayload.nis = row.nis;
      if (row.gender !== null) basePayload.gender = row.gender;
      if (row.birth_place !== null) basePayload.birth_place = row.birth_place;
      if (row.birth_date !== null) basePayload.birth_date = row.birth_date;
      if (row.address !== null) basePayload.address = row.address;
      if (row.guardian_name !== null) basePayload.guardian_name = row.guardian_name;
      if (row.guardian_phone !== null) basePayload.guardian_phone = row.guardian_phone;
      keepIds.add(found.id);
      toUpdate.push({ id: found.id, patch: basePayload });
    } else {
      toInsert.push({
        ...basePayload,
        nis: row.nis ?? '',
        gender: row.gender ?? 'L',
        birth_place: row.birth_place,
        birth_date: row.birth_date,
        address: row.address,
        guardian_name: row.guardian_name,
        guardian_phone: row.guardian_phone,
      });
    }
  }

  // 1. Perbarui siswa yang NISN-nya masih aktif (agar riwayat presensi/nilai/poin tetap utuh)
  let updatedCount = 0;
  for (const item of toUpdate) {
    const { error: updErr } = await admin.from('students').update(item.patch).eq('id', item.id);
    if (!updErr) {
      updatedCount += 1;
    }
  }

  // 2. Hapus otomatis seluruh data siswa lama yang tidak ada di file terbaru
  let deletedCount = 0;
  if (parsed.data.replaceExisting) {
    const staleIds = allExistingIds.filter((r) => !keepIds.has(r.id)).map((r) => r.id);
    const DELETE_CHUNK = 200;
    for (let i = 0; i < staleIds.length; i += DELETE_CHUNK) {
      const chunk = staleIds.slice(i, i + DELETE_CHUNK);
      const { error: delErr } = await admin.from('students').delete().in('id', chunk);
      if (delErr) {
        res.status(500).json({
          error: 'DB_ERROR',
          message: `Gagal menghapus data siswa lama otomatis: ${delErr.message}`,
        });
        return;
      }
      deletedCount += chunk.length;
    }
  }

  // 3. Masukkan siswa baru
  const INSERT_CHUNK = 200;
  let insertedCount = 0;
  for (let i = 0; i < toInsert.length; i += INSERT_CHUNK) {
    const batch = toInsert.slice(i, i + INSERT_CHUNK);
    const { data, error } = await admin.from('students').insert(batch).select('id');
    if (error) {
      if (error.code === '23505') {
        for (const item of batch) {
          const { data: single, error: singleErr } = await admin.from('students').insert(item).select('id').single();
          if (singleErr) {
            if (singleErr.code === '23505') {
              skipped.push({
                nisn: String(item.nisn),
                full_name: String(item.full_name),
                reason: 'NISN ganda (diabaikan)',
              });
              continue;
            }
            res.status(500).json({
              error: 'DB_ERROR',
              insertedCount,
              updatedCount,
              deletedCount,
              message: `Gagal menyimpan data siswa baru ke Supabase: ${singleErr.message}`,
            });
            return;
          }
          if (single) insertedCount += 1;
        }
        continue;
      }
      res.status(500).json({
        error: 'DB_ERROR',
        insertedCount,
        updatedCount,
        deletedCount,
        message: `Gagal menyimpan data siswa baru ke Supabase: ${error.message}`,
      });
      return;
    }
    insertedCount += data?.length || 0;
  }

  await writeAuditLog({
    user: req.authUser,
    action: parsed.data.replaceExisting ? 'REPLACE_IMPORT_STUDENTS' : 'IMPORT_STUDENTS',
    entityName: 'students',
    detail: { inserted: insertedCount, updated: updatedCount, deleted: deletedCount, skipped: skipped.length },
  });

  const parts = [`${insertedCount} siswa baru ditambahkan`];
  if (updatedCount > 0) parts.push(`${updatedCount} siswa diperbarui`);
  if (deletedCount > 0) parts.push(`${deletedCount} data siswa lama terhapus otomatis`);
  if (skipped.length > 0) parts.push(`${skipped.length} baris ganda diabaikan`);

  res.status(201).json({
    insertedCount,
    updatedCount,
    deletedCount,
    skipped,
    message: `Database siswa diperbarui ke data terbaru: ${parts.join(', ')}.`,
  });
});

// -----------------------------------------------------------------------------
// PRESENSI HARIAN & DETEKSI OTOMATIS AMBANG ALPA (> 7 / bulan atau 4 berturut-turut)
// -----------------------------------------------------------------------------
app.get('/api/attendance/daily', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const date = String(req.query.date || '').trim();
  const className = String(req.query.className || '').trim();
  let query = admin
    .from('attendance_daily')
    .select('*, students(full_name, nisn, class_name, guardian_name, guardian_phone)')
    .order('attendance_date', { ascending: false })
    .limit(500);
  if (date) query = query.eq('attendance_date', date);
  const { data, error } = await query;
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  const filtered = className
    ? (data || []).filter((r: { students?: { class_name?: string } | null }) => r.students?.class_name === className)
    : data || [];
  res.json({ data: filtered });
});

app.post(
  '/api/attendance/daily',
  requireAuth,
  requireRoles(['tata_usaha', 'guru_piket', 'wali_kelas', 'waka_kesiswaan']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const schema = z.object({
      student_id: z.string().uuid(),
      attendance_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      status: z.enum(['H', 'S', 'I', 'A', 'T']),
      notes: z.string().optional().nullable(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
      return;
    }

    const { data, error } = await admin
      .from('attendance_daily')
      .upsert({ ...parsed.data, recorded_by: req.authUser!.id }, { onConflict: 'student_id,attendance_date' })
      .select()
      .single();

    if (error) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }

    let alertCreated: string | null = null;
    if (parsed.data.status === 'A') {
      const monthPrefix = parsed.data.attendance_date.slice(0, 7);
      const { data: monthAlpa } = await admin
        .from('attendance_daily')
        .select('attendance_date')
        .eq('student_id', parsed.data.student_id)
        .eq('status', 'A')
        .gte('attendance_date', `${monthPrefix}-01`)
        .order('attendance_date', { ascending: false });

      const totalMonthly = monthAlpa?.length || 0;
      const dates = (monthAlpa || []).map((r: { attendance_date: string }) => r.attendance_date);
      let maxStreak = 0;
      let streak = 0;
      let prevTime: number | null = null;
      for (const d of [...dates].sort()) {
        const cur = new Date(`${d}T00:00:00Z`).getTime();
        if (prevTime !== null && (cur - prevTime) / 86400000 <= 3) {
          streak += 1;
        } else {
          streak = 1;
        }
        prevTime = cur;
        if (streak > maxStreak) maxStreak = streak;
      }

      if (totalMonthly > 7 || maxStreak >= 4) {
        const { data: student } = await admin
          .from('students')
          .select('full_name, class_name, guardian_name')
          .eq('id', parsed.data.student_id)
          .maybeSingle();

        const triggerRule =
          totalMonthly > 7
            ? `Alpa ${totalMonthly} hari pada bulan ${monthPrefix} (> 7 hari)`
            : `Alpa ${maxStreak} hari sekolah berturut-turut`;

        await admin.from('parent_summons').insert({
          student_id: parsed.data.student_id,
          parent_name: student?.guardian_name || 'Orang Tua/Wali',
          reason: `Peringatan otomatis ketidakhadiran: ${triggerRule}`,
          trigger_rule: triggerRule,
          status: 'Draft',
          created_by: req.authUser!.id,
        });
        alertCreated = triggerRule;
      }
    }

    res.status(201).json({
      data,
      alertCreated,
      message: alertCreated
        ? `Presensi disimpan. PERINGATAN OTOMATIS: Draft surat panggilan dibuat (${alertCreated}) dan menunggu pemeriksaan petugas.`
        : 'Presensi harian berhasil disimpan.',
    });
  }
);

// -----------------------------------------------------------------------------
// GURU PIKET: TERLAMBAT, IZIN PULANG, KEDISIPLINAN & SURAT PANGGILAN
// -----------------------------------------------------------------------------
app.get('/api/late-arrivals', requireAuth, async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin
    .from('late_arrivals')
    .select('*, students(full_name, class_name)')
    .order('arrival_date', { ascending: false })
    .limit(200);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post('/api/late-arrivals', requireAuth, requireRoles(['guru_piket', 'guru_mapel', 'tata_usaha', 'wali_kelas', 'waka_kesiswaan']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    student_id: z.string().uuid(),
    arrival_date: z.string().optional(),
    arrival_time: z.string().optional(),
    reason: z.string().min(1),
    action_taken: z.string().optional(),
    duty_teacher_name: z.string().optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin
    .from('late_arrivals')
    .insert({ ...parsed.data, recorded_by: req.authUser!.id })
    .select('*, students(full_name, class_name)')
    .single();
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.status(201).json({ data, message: 'Catatan siswa terlambat berhasil disimpan.' });
});

app.get('/api/leave-permissions', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  if (!req.authUser!.roles.some((r) => r !== 'murid')) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Riwayat izin pulang hanya dapat diakses guru/staf sekolah.' });
    return;
  }
  const { data, error } = await admin
    .from('leave_permissions')
    .select('*, students(full_name, nisn, class_name)')
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post(
  '/api/leave-permissions',
  requireAuth,
  requireRoles(['guru_piket', 'guru_mapel', 'tata_usaha', 'wali_kelas', 'waka_kesiswaan', 'guru_bk']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const schema = z.object({
      student_id: z.string().uuid('Siswa wajib dipilih.'),
      leave_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal tidak valid.').optional(),
      leave_time: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, 'Format jam tidak valid.').optional(),
      return_time: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/).optional().nullable().or(z.literal('')),
      purpose: z.string().trim().min(2, 'Keperluan izin pulang wajib diisi.').max(400),
      destination: z.string().trim().min(2, 'Tujuan izin pulang wajib diisi.').max(250),
      approved_by_name: z.string().trim().min(2).max(150).optional(),
      notes: z.string().trim().max(500).optional().nullable(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Data izin pulang tidak valid.' });
      return;
    }

    const now = new Date();
    const leaveDate = parsed.data.leave_date || now.toISOString().slice(0, 10);
    const leaveTime = parsed.data.leave_time || `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const approvedByName = parsed.data.approved_by_name?.trim() || req.authUser!.fullName;

    const { data, error } = await admin
      .from('leave_permissions')
      .insert({
        student_id: parsed.data.student_id,
        leave_date: leaveDate,
        leave_time: leaveTime,
        return_time: parsed.data.return_time ? parsed.data.return_time : null,
        purpose: parsed.data.purpose,
        destination: parsed.data.destination,
        approved_by_name: approvedByName,
        notes: emptyToNull(parsed.data.notes),
        recorded_by: req.authUser!.id,
      })
      .select('*, students(full_name, nisn, class_name)')
      .single();

    if (error) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }

    await writeAuditLog({
      user: req.authUser,
      action: 'CREATE_LEAVE_PERMISSION',
      entityName: 'leave_permissions',
      entityId: data.id,
      detail: { student_id: data.student_id, leave_date: data.leave_date, purpose: data.purpose },
    });

    res.status(201).json({ data, message: 'Izin pulang siswa berhasil dicatat. Bukti surat izin siap dicetak.' });
  },
);

// -----------------------------------------------------------------------------
// KEHADIRAN GURU HARIAN (GURU PIKET -> WAKA KURIKULUM)
// -----------------------------------------------------------------------------
const TEACHER_ATTENDANCE_STATUSES = ['Hadir', 'Sakit', 'Izin', 'Alpha', 'Dinas Keluar'] as const;

const teacherAttendanceSchema = z
  .object({
    teacher_id: z.string().uuid().optional().nullable(),
    teacher_name: z.string().trim().min(2, 'Nama guru wajib diisi.').max(150),
    teacher_nip: z.string().trim().max(40).optional().nullable(),
    attendance_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal tidak valid.'),
    period_info: z.string().trim().max(100).optional().nullable(),
    status: z.enum(TEACHER_ATTENDANCE_STATUSES),
    notes: z.string().trim().max(1000).optional().nullable(),
    substitute_info: z.string().trim().max(250).optional().nullable(),
  })
  .superRefine((val, ctx) => {
    if (val.status !== 'Hadir' && (!val.notes || val.notes.trim().length < 3)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['notes'],
        message: `Keterangan wajib diisi untuk status ${val.status}.`,
      });
    }
  });

app.get('/api/teacher-attendance', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  if (!user.roles.some((r) => r !== 'murid')) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Akses khusus guru dan staf sekolah.' });
    return;
  }

  const date = String(req.query.date || '').trim();
  const month = String(req.query.month || '').trim();
  const status = String(req.query.status || '').trim();
  const search = String(req.query.search || '').trim().toLowerCase();

  let query = admin
    .from('teacher_attendance')
    .select('*')
    .order('attendance_date', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(500);

  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    query = query.eq('attendance_date', date);
  } else if (/^\d{4}-\d{2}$/.test(month)) {
    const [y, m] = month.split('-').map(Number);
    const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
    query = query
      .gte('attendance_date', `${month}-01`)
      .lte('attendance_date', `${month}-${String(lastDay).padStart(2, '0')}`);
  }
  if (TEACHER_ATTENDANCE_STATUSES.includes(status as (typeof TEACHER_ATTENDANCE_STATUSES)[number])) {
    query = query.eq('status', status);
  }

  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, 'teacher_attendance')) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message:
          'Tabel teacher_attendance belum tersedia di Supabase. Jalankan Migrasi 006 (006_absensi_guru.sql) di menu Database.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  let rows = (data || []) as Array<Record<string, unknown>>;
  if (search) {
    rows = rows.filter(
      (r) =>
        String(r.teacher_name || '').toLowerCase().includes(search) ||
        String(r.teacher_nip || '').toLowerCase().includes(search) ||
        String(r.notes || '').toLowerCase().includes(search) ||
        String(r.substitute_info || '').toLowerCase().includes(search),
    );
  }

  const summary = {
    total: rows.length,
    hadir: rows.filter((r) => r.status === 'Hadir').length,
    sakit: rows.filter((r) => r.status === 'Sakit').length,
    izin: rows.filter((r) => r.status === 'Izin').length,
    alpha: rows.filter((r) => r.status === 'Alpha').length,
    dinasKeluar: rows.filter((r) => r.status === 'Dinas Keluar').length,
  };

  res.json({ data: rows, summary });
});

app.post(
  '/api/teacher-attendance',
  requireAuth,
  requireRoles(['guru_piket', 'guru_mapel', 'waka_kurikulum', 'tata_usaha', 'admin_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const parsed = teacherAttendanceSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
      return;
    }

    const { data, error } = await admin
      .from('teacher_attendance')
      .insert({
        teacher_id: parsed.data.teacher_id || null,
        teacher_name: parsed.data.teacher_name,
        teacher_nip: emptyToNull(parsed.data.teacher_nip),
        attendance_date: parsed.data.attendance_date,
        period_info: emptyToNull(parsed.data.period_info) || 'Seharian',
        status: parsed.data.status,
        notes: emptyToNull(parsed.data.notes),
        substitute_info: emptyToNull(parsed.data.substitute_info),
        academic_year_label: SCHOOL_INFO.defaultAcademicYear,
        recorded_by: req.authUser!.id,
        recorded_by_name: req.authUser!.fullName,
      })
      .select()
      .single();

    if (error) {
      if (isMissingTableError(error, 'teacher_attendance')) {
        res.status(503).json({
          error: 'MIGRATION_REQUIRED',
          message:
            'Tabel teacher_attendance belum tersedia di Supabase. Jalankan Migrasi 006 (006_absensi_guru.sql) di menu Database.',
        });
        return;
      }
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }

    await writeAuditLog({
      user: req.authUser,
      action: 'CREATE_TEACHER_ATTENDANCE',
      entityName: 'teacher_attendance',
      entityId: data.id,
      detail: {
        teacher_name: data.teacher_name,
        attendance_date: data.attendance_date,
        status: data.status,
      },
    });

    res.status(201).json({
      data,
      message: `Kehadiran guru ${data.teacher_name} (${data.status}) berhasil dicatat dan langsung terhubung ke Waka Kurikulum.`,
    });
  },
);

app.delete('/api/teacher-attendance/:id', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  const id = String(req.params.id || '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    res.status(400).json({ error: 'INVALID_ID', message: 'ID catatan tidak valid.' });
    return;
  }

  const { data: existing, error: fetchErr } = await admin
    .from('teacher_attendance')
    .select('id, recorded_by, teacher_name, attendance_date, status')
    .eq('id', id)
    .maybeSingle();

  if (fetchErr) {
    if (isMissingTableError(fetchErr, 'teacher_attendance')) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Jalankan Migrasi 006 (006_absensi_guru.sql) di menu Database terlebih dahulu.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: fetchErr.message });
    return;
  }
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Catatan kehadiran guru tidak ditemukan.' });
    return;
  }

  const isPrivileged = user.roles.some((r) =>
    ['admin_sekolah', 'waka_kurikulum', 'tata_usaha'].includes(r),
  );
  if (!isPrivileged && existing.recorded_by !== user.id) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Piket pencatat, Waka Kurikulum, Tata Usaha, atau Admin yang dapat menghapus catatan ini.',
    });
    return;
  }

  const { error } = await admin.from('teacher_attendance').delete().eq('id', id);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  await writeAuditLog({
    user,
    action: 'DELETE_TEACHER_ATTENDANCE',
    entityName: 'teacher_attendance',
    entityId: id,
    detail: {
      teacher_name: existing.teacher_name,
      attendance_date: existing.attendance_date,
      status: existing.status,
    },
  });

  res.json({ message: 'Catatan kehadiran guru berhasil dihapus.' });
});

// -----------------------------------------------------------------------------
// 1. MASTER TATA TERTIB & POIN SISWA (Impor TU -> Kesiswaan, BK, Walas, Murid)
// -----------------------------------------------------------------------------
const disciplineRuleSchema = z.object({
  code: z.string().trim().max(30).optional().nullable(),
  category: z.enum(['Pelanggaran', 'Prestasi']),
  rule_group: z.string().trim().max(80).optional().nullable(),
  title: z.string().trim().min(2, 'Uraian tata tertib/prestasi wajib diisi.').max(250),
  description: z.string().trim().max(1000).optional().nullable(),
  points: z.coerce.number().int().min(0).max(1000),
  handling_note: z.string().trim().max(500).optional().nullable(),
});

app.get('/api/discipline-rules', async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const category = String(req.query.category || '').trim();
  const search = String(req.query.search || '').trim().toLowerCase();

  let query = admin
    .from('discipline_rules')
    .select('*')
    .eq('is_active', true)
    .order('category')
    .order('points', { ascending: true })
    .order('title');
  if (category === 'Pelanggaran' || category === 'Prestasi') {
    query = query.eq('category', category);
  }

  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, 'discipline_rules')) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Tabel discipline_rules belum tersedia. Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  let rows = (data || []) as Array<Record<string, unknown>>;
  if (search) {
    rows = rows.filter(
      (r) =>
        String(r.title || '').toLowerCase().includes(search) ||
        String(r.code || '').toLowerCase().includes(search) ||
        String(r.rule_group || '').toLowerCase().includes(search) ||
        String(r.description || '').toLowerCase().includes(search),
    );
  }

  res.json({ data: rows });
});

app.post(
  '/api/discipline-rules',
  requireAuth,
  requireRoles(['tata_usaha', 'waka_kesiswaan', 'kepala_sekolah', 'admin_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const parsed = disciplineRuleSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
      return;
    }

    const { data, error } = await admin
      .from('discipline_rules')
      .insert({
        code: emptyToNull(parsed.data.code),
        category: parsed.data.category,
        rule_group: emptyToNull(parsed.data.rule_group) || 'Umum',
        title: parsed.data.title,
        description: emptyToNull(parsed.data.description),
        points: parsed.data.points,
        handling_note: emptyToNull(parsed.data.handling_note),
        created_by: req.authUser!.id,
      })
      .select()
      .single();

    if (error) {
      if (isMissingTableError(error, 'discipline_rules')) {
        res.status(503).json({
          error: 'MIGRATION_REQUIRED',
          message: 'Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database terlebih dahulu.',
        });
        return;
      }
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }

    await writeAuditLog({
      user: req.authUser,
      action: 'CREATE_DISCIPLINE_RULE',
      entityName: 'discipline_rules',
      entityId: data.id,
      detail: { category: data.category, title: data.title, points: data.points },
    });

    res.status(201).json({ data, message: 'Aturan tata tertib / poin berhasil disimpan.' });
  },
);

app.post(
  '/api/discipline-rules/import',
  requireAuth,
  requireRoles(['tata_usaha', 'waka_kesiswaan', 'kepala_sekolah', 'admin_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const rowsSchema = z.object({
      rows: z.array(disciplineRuleSchema).min(1, 'Tidak ada baris data untuk diimpor.').max(500),
    });
    const parsed = rowsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
      return;
    }

    const payload = parsed.data.rows.map((r) => ({
      code: emptyToNull(r.code),
      category: r.category,
      rule_group: emptyToNull(r.rule_group) || 'Umum',
      title: r.title,
      description: emptyToNull(r.description),
      points: r.points,
      handling_note: emptyToNull(r.handling_note),
      created_by: req.authUser!.id,
    }));

    const { data, error } = await admin.from('discipline_rules').insert(payload).select();
    if (error) {
      if (isMissingTableError(error, 'discipline_rules')) {
        res.status(503).json({
          error: 'MIGRATION_REQUIRED',
          message: 'Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database terlebih dahulu.',
        });
        return;
      }
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }

    await writeAuditLog({
      user: req.authUser,
      action: 'IMPORT_DISCIPLINE_RULES',
      entityName: 'discipline_rules',
      detail: { importedCount: (data || []).length },
    });

    res.status(201).json({
      data: data || [],
      message: `${(data || []).length} aturan tata tertib & poin berhasil diimpor ke database dan langsung tampil di profil siswa.`,
    });
  },
);

app.post(
  '/api/discipline-rules/seed-tatib-2026',
  requireAuth,
  requireRoles(['tata_usaha', 'waka_kesiswaan', 'kepala_sekolah', 'admin_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;

    const { data: existing, error: existingErr } = await admin
      .from('discipline_rules')
      .select('code');

    if (existingErr) {
      if (isMissingTableError(existingErr, 'discipline_rules')) {
        res.status(503).json({
          error: 'MIGRATION_REQUIRED',
          message: 'Jalankan Migrasi 007 & 008 di menu Database terlebih dahulu.',
        });
        return;
      }
      res.status(500).json({ error: 'DB_ERROR', message: existingErr.message });
      return;
    }

    const existingCodes = new Set(
      (existing || [])
        .map((r: { code?: string | null }) => (r.code || '').trim().toUpperCase())
        .filter(Boolean),
    );

    const toInsert = TATIB_2026_RULES.filter(
      (r) => !existingCodes.has(r.code.trim().toUpperCase()),
    ).map((r) => ({
      code: r.code,
      category: r.category,
      rule_group: r.rule_group,
      title: r.title,
      description: r.isDirectExpulsion
        ? 'Sanksi Langsung: Keluar / Dikembalikan kepada Orangtua'
        : r.pointRange
          ? `Rentang poin: ${r.pointRange[0]} s/d ${r.pointRange[1]} poin`
          : null,
      points: r.points,
      handling_note: r.handling_note,
      created_by: req.authUser!.id,
    }));

    if (toInsert.length === 0) {
      res.json({
        insertedCount: 0,
        totalOfficial: TATIB_2026_RULES.length,
        message: `Seluruh ${TATIB_2026_RULES.length} aturan Tata Tertib Resmi SMAN 2 Buay Bahuga (TP. 2026–2027) sudah lengkap di database.`,
      });
      return;
    }

    const { data, error } = await admin.from('discipline_rules').insert(toInsert).select();
    if (error) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }

    await writeAuditLog({
      user: req.authUser,
      action: 'SEED_TATIB_2026',
      entityName: 'discipline_rules',
      detail: { insertedCount: (data || []).length },
    });

    res.status(201).json({
      insertedCount: (data || []).length,
      totalOfficial: TATIB_2026_RULES.length,
      message: `${(data || []).length} aturan Tata Tertib Resmi TP. 2026–2027 berhasil dimuat ke database (${TATIB_2026_RULES.length - (data || []).length} sudah ada sebelumnya).`,
    });
  },
);

app.delete(
  '/api/discipline-rules/:id',
  requireAuth,
  requireRoles(['tata_usaha', 'waka_kesiswaan', 'kepala_sekolah', 'admin_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const id = String(req.params.id || '');
    if (!/^[0-9a-f-]{36}$/i.test(id)) {
      res.status(400).json({ error: 'INVALID_ID', message: 'ID aturan tidak valid.' });
      return;
    }
    const { error } = await admin.from('discipline_rules').delete().eq('id', id);
    if (error) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: 'DELETE_DISCIPLINE_RULE',
      entityName: 'discipline_rules',
      entityId: id,
    });
    res.json({ message: 'Aturan tata tertib berhasil dihapus.' });
  },
);

// -----------------------------------------------------------------------------
// 2. POIN PELANGGARAN & PRESTASI SISWA (Waka Kesiswaan <-> Walas <-> BK -> Siswa)
// -----------------------------------------------------------------------------
const studentPointSchema = z.object({
  student_id: z.string().uuid('Siswa wajib dipilih.'),
  rule_id: z.string().uuid().optional().nullable(),
  category: z.enum(['Pelanggaran', 'Prestasi']),
  title: z.string().trim().min(2, 'Uraian pelanggaran/prestasi wajib diisi.').max(250),
  points: z.coerce.number().int().min(0).max(1000),
  record_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal tidak valid.').optional(),
  description: z.string().trim().max(1000).optional().nullable(),
  follow_up: z.string().trim().max(500).optional().nullable(),
});

app.get('/api/student-points', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  const isStaff = user.roles.some((r) => r !== 'murid');
  const studentIdParam = String(req.query.studentId || '').trim();
  const category = String(req.query.category || '').trim();
  const className = String(req.query.className || '').trim();

  let studentProfile: Record<string, unknown> | null = null;
  let ownStudentId: string | null = null;

  if (!isStaff) {
    const { data: ownStudent } = await admin
      .from('students')
      .select('id, full_name, nis, nisn, class_name, status')
      .eq('user_id', user.id)
      .is('deleted_at', null)
      .maybeSingle();
    if (!ownStudent) {
      res.json({
        data: [],
        unreadCount: 0,
        totals: { violationPoints: 0, achievementPoints: 0, violationCount: 0, achievementCount: 0 },
        studentProfile: null,
      });
      return;
    }
    ownStudentId = ownStudent.id;
    studentProfile = ownStudent;
  }

  let query = admin
    .from('student_points')
    .select('*, students(full_name, nisn, class_name)')
    .order('record_date', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(500);

  if (!isStaff && ownStudentId) {
    query = query.eq('student_id', ownStudentId);
  } else if (studentIdParam && /^[0-9a-f-]{36}$/i.test(studentIdParam)) {
    query = query.eq('student_id', studentIdParam);
  }
  if (category === 'Pelanggaran' || category === 'Prestasi') {
    query = query.eq('category', category);
  }

  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, 'student_points')) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Tabel student_points belum tersedia. Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  let rows = (data || []) as Array<Record<string, unknown> & { students?: { class_name?: string } | null }>;
  if (isStaff && className) {
    const targetKey = canonicalClassKey(className);
    rows = rows.filter((r) => canonicalClassKey(String(r.students?.class_name || '')) === targetKey);
  }

  const violationRows = rows.filter((r) => r.category === 'Pelanggaran');
  const achievementRows = rows.filter((r) => r.category === 'Prestasi');
  const totals = {
    violationPoints: violationRows.reduce((sum, r) => sum + Number(r.points || 0), 0),
    achievementPoints: achievementRows.reduce((sum, r) => sum + Number(r.points || 0), 0),
    violationCount: violationRows.length,
    achievementCount: achievementRows.length,
  };
  const unreadCount = rows.filter((r) => !r.student_acknowledged_at).length;

  res.json({ data: rows, unreadCount, totals, studentProfile });
});

app.post(
  '/api/student-points',
  requireAuth,
  requireRoles(['waka_kesiswaan', 'kepala_sekolah', 'wali_kelas', 'guru_bk', 'guru_piket', 'tata_usaha', 'admin_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const parsed = studentPointSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
      return;
    }

    const { data, error } = await admin
      .from('student_points')
      .insert({
        student_id: parsed.data.student_id,
        rule_id: parsed.data.rule_id || null,
        category: parsed.data.category,
        title: parsed.data.title,
        points: parsed.data.points,
        record_date: parsed.data.record_date || new Date().toISOString().slice(0, 10),
        description: emptyToNull(parsed.data.description),
        follow_up: emptyToNull(parsed.data.follow_up),
        academic_year_label: SCHOOL_INFO.defaultAcademicYear,
        recorded_by: req.authUser!.id,
        recorded_by_name: req.authUser!.fullName,
      })
      .select('*, students(full_name, nisn, class_name)')
      .single();

    if (error) {
      if (isMissingTableError(error, 'student_points')) {
        res.status(503).json({
          error: 'MIGRATION_REQUIRED',
          message: 'Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database terlebih dahulu.',
        });
        return;
      }
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }

    // Hitung akumulasi poin pelanggaran siswa & picu notifikasi eskalasi otomatis (Proses 1–5)
    let totalViolationPoints = 0;
    let triggeredEscalationLabels: string[] = [];
    let currentEscalation = getEscalationStatus(0);

    if (data.category === 'Pelanggaran') {
      const { data: studentViolations } = await admin
        .from('student_points')
        .select('points')
        .eq('student_id', data.student_id)
        .eq('category', 'Pelanggaran')
        .eq('academic_year_label', SCHOOL_INFO.defaultAcademicYear);

      totalViolationPoints = (studentViolations || []).reduce(
        (sum: number, row: { points?: number | null }) => sum + Number(row.points || 0),
        0,
      );
      currentEscalation = getEscalationStatus(totalViolationPoints);

      const crossedStep = currentEscalation.step;
      if (crossedStep) {
        // Simpan/picu tahapan terbaru ke tabel discipline_escalations (graceful jika migrasi 008 belum dijalankan)
        const existingRes = await admin
          .from('discipline_escalations')
          .select('threshold_points')
          .eq('student_id', data.student_id)
          .eq('academic_year_label', SCHOOL_INFO.defaultAcademicYear);

        if (!existingRes.error) {
          const alreadyLogged = new Set(
            (existingRes.data || []).map((r: { threshold_points: number }) => r.threshold_points),
          );
          const stepsToCreate = ESCALATION_STEPS.filter(
            (s) => s.threshold === crossedStep.threshold && !alreadyLogged.has(s.threshold),
          );
          if (stepsToCreate.length > 0) {
            const { error: escInsertErr } = await admin.from('discipline_escalations').insert(
              stepsToCreate.map((step) => ({
                student_id: data.student_id,
                proses_number: step.prosesNumber,
                call_label: step.callLabel,
                threshold_points: step.threshold,
                total_points_at_trigger: totalViolationPoints,
                handler_role: step.handlerRole,
                target_roles: step.notifyRoles,
                warning_level: step.warningLevel,
                action_required: step.actionText,
                status: 'Menunggu Tindak Lanjut',
                academic_year_label: SCHOOL_INFO.defaultAcademicYear,
                triggered_by: req.authUser!.id,
                triggered_by_name: req.authUser!.fullName,
              })),
            );
            if (!escInsertErr) {
              triggeredEscalationLabels = stepsToCreate.map((s) => `${s.prosesLabel} — ${s.callLabel} (${s.handlerLabel})`);
            }
          }
        }
      }
    }

    await writeAuditLog({
      user: req.authUser,
      action: 'CREATE_STUDENT_POINT',
      entityName: 'student_points',
      entityId: data.id,
      detail: {
        student_id: data.student_id,
        category: data.category,
        points: data.points,
        title: data.title,
        totalViolationPoints,
        prosesNumber: currentEscalation.prosesNumber,
      },
    });

    const roleNotifText =
      currentEscalation.step && currentEscalation.notifyRoles.length > 0
        ? ` Tahap aktif: ${currentEscalation.statusLabel} (Total ${totalViolationPoints} poin). Pemberitahuan otomatis diteruskan ke ${currentEscalation.notifyRoles.map((r) => ROLE_LABEL_MAP[r]).join(', ')}.`
        : '';

    res.status(201).json({
      data,
      totalViolationPoints,
      escalation: currentEscalation,
      triggeredEscalationLabels,
      message: `${data.category} (${data.points} poin) berhasil dicatat.${roleNotifText} Pemberitahuan otomatis juga muncul saat siswa membuka aplikasi.`,
    });
  },
);

app.get('/api/discipline-escalations', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  const isStaff = user.roles.some((r) => r !== 'murid');

  let query = admin
    .from('discipline_escalations')
    .select('*, students(full_name, nisn, class_name, user_id)')
    .order('proses_number', { ascending: false })
    .order('created_at', { ascending: false });

  if (!isStaff) {
    const { data: myStudent } = await admin
      .from('students')
      .select('id')
      .eq('user_id', user.id)
      .maybeSingle();
    if (!myStudent) {
      res.json({ data: [], migrationMissing: false });
      return;
    }
    query = query.eq('student_id', myStudent.id);
  }

  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, 'discipline_escalations')) {
      res.json({
        data: [],
        migrationMissing: true,
        message: 'Jalankan Migrasi 008 (008_tatib_dan_pembinaan_berjenjang.sql) untuk menyimpan log koordinasi & notifikasi tahap pembinaan.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  res.json({ data: data || [], migrationMissing: false });
});

app.patch('/api/discipline-escalations/:id', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  const isStaff = user.roles.some((r) => r !== 'murid');
  if (!isStaff) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/staf yang dapat memperbarui status pembinaan.' });
    return;
  }

  const patchSchema = z.object({
    status: z
      .enum(['Menunggu Tindak Lanjut', 'Dalam Pembinaan', 'Orang Tua Dihubungi', 'Surat Diterbitkan', 'Selesai'])
      .optional(),
    meeting_date: z.string().nullable().optional(),
    notes: z.string().max(1500).nullable().optional(),
    acknowledge_role: z
      .enum(['wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah', 'rapat_dewan_guru'])
      .optional(),
  });
  const parsed = patchSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }

  const { data: current, error: curErr } = await admin
    .from('discipline_escalations')
    .select('*')
    .eq('id', req.params.id)
    .single();

  if (curErr || !current) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Data tahapan pembinaan tidak ditemukan.' });
    return;
  }

  const ackMap: Record<string, { by: string; at: string }> =
    current.acknowledged_roles && typeof current.acknowledged_roles === 'object'
      ? { ...current.acknowledged_roles }
      : {};

  if (parsed.data.acknowledge_role) {
    ackMap[parsed.data.acknowledge_role] = {
      by: user.fullName,
      at: new Date().toISOString(),
    };
  }

  const updatePayload: Record<string, unknown> = {
    acknowledged_roles: ackMap,
    handled_by: user.id,
    handled_by_name: user.fullName,
  };
  if (parsed.data.status !== undefined) updatePayload.status = parsed.data.status;
  if (parsed.data.meeting_date !== undefined) updatePayload.meeting_date = emptyToNull(parsed.data.meeting_date);
  if (parsed.data.notes !== undefined) updatePayload.notes = emptyToNull(parsed.data.notes);

  const { data, error } = await admin
    .from('discipline_escalations')
    .update(updatePayload)
    .eq('id', req.params.id)
    .select('*, students(full_name, nisn, class_name)')
    .single();

  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  await writeAuditLog({
    user,
    action: 'UPDATE_DISCIPLINE_ESCALATION',
    entityName: 'discipline_escalations',
    entityId: data.id,
    detail: { status: data.status, acknowledge_role: parsed.data.acknowledge_role },
  });

  res.json({ data, message: 'Status koordinasi pembinaan berjenjang berhasil diperbarui.' });
});

app.patch('/api/student-points/:id/acknowledge', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  const id = String(req.params.id || '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    res.status(400).json({ error: 'INVALID_ID', message: 'ID catatan tidak valid.' });
    return;
  }

  const { data: ownStudent } = await admin
    .from('students')
    .select('id')
    .eq('user_id', user.id)
    .is('deleted_at', null)
    .maybeSingle();

  const { data: row } = await admin
    .from('student_points')
    .select('id, student_id')
    .eq('id', id)
    .maybeSingle();

  if (!row) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Catatan poin tidak ditemukan.' });
    return;
  }
  const isStaff = user.roles.some((r) => r !== 'murid');
  if (!isStaff && (!ownStudent || ownStudent.id !== row.student_id)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Tidak dapat menandai catatan milik siswa lain.' });
    return;
  }

  const { data, error } = await admin
    .from('student_points')
    .update({ student_acknowledged_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data, message: 'Pemberitahuan telah ditandai sudah dibaca.' });
});

app.delete('/api/student-points/:id', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  const id = String(req.params.id || '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    res.status(400).json({ error: 'INVALID_ID', message: 'ID catatan tidak valid.' });
    return;
  }
  const { data: existing } = await admin
    .from('student_points')
    .select('id, recorded_by')
    .eq('id', id)
    .maybeSingle();
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Catatan poin tidak ditemukan.' });
    return;
  }
  const isPrivileged = user.roles.some((r) => ['admin_sekolah', 'waka_kesiswaan', 'tata_usaha'].includes(r));
  if (!isPrivileged && existing.recorded_by !== user.id) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Anda tidak berwenang menghapus catatan ini.' });
    return;
  }
  const { error } = await admin.from('student_points').delete().eq('id', id);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  await writeAuditLog({ user, action: 'DELETE_STUDENT_POINT', entityName: 'student_points', entityId: id });
  res.json({ message: 'Catatan poin siswa berhasil dihapus.' });
});

// -----------------------------------------------------------------------------
// 3. LAPORAN SARPRAS KELAS (Wali Kelas <-> Waka Sarpras)
// -----------------------------------------------------------------------------
const sarprasSchema = z.object({
  class_name: z.string().trim().min(1, 'Kelas wajib dipilih.').max(30),
  report_type: z.enum(['Kerusakan', 'Kebutuhan Kelas']),
  item_name: z.string().trim().min(2, 'Nama sarana/prasarana wajib diisi.').max(150),
  quantity: z.coerce.number().int().min(1).max(500).default(1),
  urgency: z.enum(['Rendah', 'Sedang', 'Tinggi']).default('Sedang'),
  description: z.string().trim().min(5, 'Uraian kerusakan/kebutuhan minimal 5 karakter.').max(1000),
});

app.get('/api/sarpras-reports', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  if (!req.authUser!.roles.some((r) => r !== 'murid')) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Akses khusus guru dan staf sekolah.' });
    return;
  }
  const status = String(req.query.status || '').trim();
  let query = admin
    .from('sarpras_reports')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(300);
  if (['Menunggu', 'Diproses', 'Selesai', 'Ditolak'].includes(status)) {
    query = query.eq('status', status);
  }
  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, 'sarpras_reports')) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Tabel sarpras_reports belum tersedia. Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post(
  '/api/sarpras-reports',
  requireAuth,
  requireRoles(['wali_kelas', 'waka_sarpras', 'guru_mapel', 'guru_piket', 'tata_usaha', 'admin_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const parsed = sarprasSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
      return;
    }
    const { data, error } = await admin
      .from('sarpras_reports')
      .insert({
        ...parsed.data,
        academic_year_label: SCHOOL_INFO.defaultAcademicYear,
        reported_by: req.authUser!.id,
        reported_by_name: req.authUser!.fullName,
      })
      .select()
      .single();
    if (error) {
      if (isMissingTableError(error, 'sarpras_reports')) {
        res.status(503).json({
          error: 'MIGRATION_REQUIRED',
          message: 'Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database terlebih dahulu.',
        });
        return;
      }
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: 'CREATE_SARPRAS_REPORT',
      entityName: 'sarpras_reports',
      entityId: data.id,
      detail: { class_name: data.class_name, report_type: data.report_type, item_name: data.item_name },
    });
    res.status(201).json({ data, message: 'Laporan Sarpras kelas berhasil dikirim ke Waka Sarpras.' });
  },
);

app.patch(
  '/api/sarpras-reports/:id',
  requireAuth,
  requireRoles(['waka_sarpras', 'tata_usaha', 'admin_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const id = String(req.params.id || '');
    if (!/^[0-9a-f-]{36}$/i.test(id)) {
      res.status(400).json({ error: 'INVALID_ID', message: 'ID laporan tidak valid.' });
      return;
    }
    const patchSchema = z.object({
      status: z.enum(['Menunggu', 'Diproses', 'Selesai', 'Ditolak']),
      sarpras_response: z.string().trim().max(1000).optional().nullable(),
    });
    const parsed = patchSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
      return;
    }
    const { data, error } = await admin
      .from('sarpras_reports')
      .update({
        status: parsed.data.status,
        sarpras_response: emptyToNull(parsed.data.sarpras_response),
        handled_by: req.authUser!.id,
        handled_by_name: req.authUser!.fullName,
      })
      .eq('id', id)
      .select()
      .single();
    if (error) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: 'UPDATE_SARPRAS_REPORT',
      entityName: 'sarpras_reports',
      entityId: id,
      detail: { status: data.status },
    });
    res.json({ data, message: `Status laporan Sarpras diperbarui menjadi ${data.status}.` });
  },
);

app.delete('/api/sarpras-reports/:id', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  const id = String(req.params.id || '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    res.status(400).json({ error: 'INVALID_ID', message: 'ID laporan tidak valid.' });
    return;
  }
  const { data: existing } = await admin
    .from('sarpras_reports')
    .select('id, reported_by')
    .eq('id', id)
    .maybeSingle();
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Laporan Sarpras tidak ditemukan.' });
    return;
  }
  const isPrivileged = user.roles.some((r) => ['admin_sekolah', 'waka_sarpras', 'tata_usaha'].includes(r));
  if (!isPrivileged && existing.reported_by !== user.id) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Tidak berwenang menghapus laporan ini.' });
    return;
  }
  const { error } = await admin.from('sarpras_reports').delete().eq('id', id);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ message: 'Laporan Sarpras berhasil dihapus.' });
});

// -----------------------------------------------------------------------------
// 4. KUNJUNGAN / PENJENGUKAN SISWA (Wali Kelas <-> Waka Humas)
// -----------------------------------------------------------------------------
const humasVisitSchema = z.object({
  student_id: z.string().uuid().optional().nullable(),
  student_name: z.string().trim().min(2, 'Nama siswa wajib diisi.').max(150),
  class_name: z.string().trim().min(1, 'Kelas wajib diisi.').max(30),
  visit_type: z
    .enum(['Penjengukan Siswa Sakit', 'Takziah / Duka', 'Kunjungan Rumah', 'Kegiatan Sosial Lainnya'])
    .default('Penjengukan Siswa Sakit'),
  visit_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal tidak valid.'),
  visit_time: z.string().trim().max(20).optional().nullable(),
  location_address: z.string().trim().min(3, 'Alamat/lokasi kunjungan wajib diisi.').max(300),
  reason_notes: z.string().trim().min(4, 'Keterangan kondisi/keperluan wajib diisi.').max(1000),
});

app.get('/api/humas-visits', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  if (!req.authUser!.roles.some((r) => r !== 'murid')) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Akses khusus guru dan staf sekolah.' });
    return;
  }
  const { data, error } = await admin
    .from('humas_visits')
    .select('*')
    .order('visit_date', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(300);
  if (error) {
    if (isMissingTableError(error, 'humas_visits')) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Tabel humas_visits belum tersedia. Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post(
  '/api/humas-visits',
  requireAuth,
  requireRoles(['wali_kelas', 'waka_humas', 'guru_bk', 'waka_kesiswaan', 'guru_mapel', 'tata_usaha', 'admin_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const parsed = humasVisitSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
      return;
    }
    const { data, error } = await admin
      .from('humas_visits')
      .insert({
        student_id: parsed.data.student_id || null,
        student_name: parsed.data.student_name,
        class_name: parsed.data.class_name,
        visit_type: parsed.data.visit_type,
        visit_date: parsed.data.visit_date,
        visit_time: emptyToNull(parsed.data.visit_time),
        location_address: parsed.data.location_address,
        reason_notes: parsed.data.reason_notes,
        academic_year_label: SCHOOL_INFO.defaultAcademicYear,
        reported_by: req.authUser!.id,
        reported_by_name: req.authUser!.fullName,
      })
      .select()
      .single();
    if (error) {
      if (isMissingTableError(error, 'humas_visits')) {
        res.status(503).json({
          error: 'MIGRATION_REQUIRED',
          message: 'Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database terlebih dahulu.',
        });
        return;
      }
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: 'CREATE_HUMAS_VISIT',
      entityName: 'humas_visits',
      entityId: data.id,
      detail: { student_name: data.student_name, class_name: data.class_name, visit_type: data.visit_type },
    });
    res.status(201).json({ data, message: 'Laporan penjengukan/kunjungan siswa berhasil dikirim ke Waka Humas.' });
  },
);

app.patch(
  '/api/humas-visits/:id',
  requireAuth,
  requireRoles(['waka_humas', 'tata_usaha', 'admin_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const id = String(req.params.id || '');
    if (!/^[0-9a-f-]{36}$/i.test(id)) {
      res.status(400).json({ error: 'INVALID_ID', message: 'ID kunjungan tidak valid.' });
      return;
    }
    const patchSchema = z.object({
      status: z.enum(['Menunggu', 'Didampingi Waka', 'Diutus Guru', 'Selesai']),
      assigned_companion_name: z.string().trim().max(200).optional().nullable(),
      humas_response: z.string().trim().max(1000).optional().nullable(),
    });
    const parsed = patchSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
      return;
    }
    const companion =
      parsed.data.status === 'Didampingi Waka' && !parsed.data.assigned_companion_name?.trim()
        ? req.authUser!.fullName
        : emptyToNull(parsed.data.assigned_companion_name);

    const { data, error } = await admin
      .from('humas_visits')
      .update({
        status: parsed.data.status,
        assigned_companion_name: companion,
        humas_response: emptyToNull(parsed.data.humas_response),
        handled_by: req.authUser!.id,
        handled_by_name: req.authUser!.fullName,
      })
      .eq('id', id)
      .select()
      .single();
    if (error) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: 'UPDATE_HUMAS_VISIT',
      entityName: 'humas_visits',
      entityId: id,
      detail: { status: data.status, companion: data.assigned_companion_name },
    });
    res.json({ data, message: `Tindak lanjut kunjungan berhasil diperbarui (${data.status}).` });
  },
);

app.delete('/api/humas-visits/:id', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  const id = String(req.params.id || '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    res.status(400).json({ error: 'INVALID_ID', message: 'ID kunjungan tidak valid.' });
    return;
  }
  const { data: existing } = await admin
    .from('humas_visits')
    .select('id, reported_by')
    .eq('id', id)
    .maybeSingle();
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Laporan kunjungan tidak ditemukan.' });
    return;
  }
  const isPrivileged = user.roles.some((r) => ['admin_sekolah', 'waka_humas', 'tata_usaha'].includes(r));
  if (!isPrivileged && existing.reported_by !== user.id) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Tidak berwenang menghapus laporan ini.' });
    return;
  }
  const { error } = await admin.from('humas_visits').delete().eq('id', id);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ message: 'Laporan kunjungan berhasil dihapus.' });
});

app.get('/api/discipline-incidents', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  const isBkOrAdmin = user.roles.some((r) => r === 'guru_bk' || r === 'admin_sekolah');
  let query = admin
    .from('discipline_incidents')
    .select('*, students(full_name, class_name)')
    .order('incident_date', { ascending: false })
    .limit(200);
  if (!isBkOrAdmin) {
    query = query.eq('is_confidential_bk', false);
  }
  const { data, error } = await query;
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post('/api/discipline-incidents', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    student_id: z.string().uuid(),
    incident_type: z.string().min(2),
    location: z.string().optional(),
    chronology: z.string().min(5),
    initial_action: z.string().optional(),
    is_confidential_bk: z.boolean().default(false),
    visible_to_student: z.boolean().default(false),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin
    .from('discipline_incidents')
    .insert({ ...parsed.data, recorded_by: req.authUser!.id, recorded_by_name: req.authUser!.fullName })
    .select('*, students(full_name, class_name)')
    .single();
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.status(201).json({ data, message: 'Catatan kejadian/pembinaan berhasil disimpan.' });
});

app.get('/api/parent-summons', requireAuth, requireRoles(['tata_usaha', 'wali_kelas', 'guru_bk', 'waka_kesiswaan']), async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin
    .from('parent_summons')
    .select('*, students(full_name, nisn, class_name, guardian_phone)')
    .order('created_at', { ascending: false });
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.put('/api/parent-summons/:id', requireAuth, requireRoles(['tata_usaha', 'wali_kelas', 'guru_bk', 'waka_kesiswaan']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    letter_number: z.string().optional().nullable(),
    meeting_date: z.string().optional().nullable(),
    meeting_time: z.string().optional().nullable(),
    meeting_place: z.string().optional().nullable(),
    signatory_name: z.string().optional().nullable(),
    signatory_nip: z.string().optional().nullable(),
    status: z.enum(['Draft', 'Menunggu Persetujuan', 'Disetujui', 'Diberikan', 'Selesai', 'Dibatalkan']).optional(),
    follow_up_notes: z.string().optional().nullable(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const updatePayload: Record<string, unknown> = { ...parsed.data };
  if (parsed.data.status === 'Disetujui') {
    updatePayload.approved_by = req.authUser!.id;
    updatePayload.approved_at = new Date().toISOString();
  }
  const { data, error } = await admin.from('parent_summons').update(updatePayload).eq('id', req.params.id).select().single();
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data, message: 'Surat panggilan orang tua berhasil diperbarui.' });
});

// -----------------------------------------------------------------------------
// PERANGKAT AJAR, BANK SOAL (KUNCI TERLINDUNGI), NILAI & TOKEN CBT
// -----------------------------------------------------------------------------
app.get('/api/teaching-modules', requireAuth, async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin.from('teaching_modules').select('*').order('created_at', { ascending: false });
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post('/api/teaching-modules', requireAuth, requireRoles(['guru_mapel', 'waka_kurikulum']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    subject_name: z.string().min(2),
    grade_level: z.enum(['X', 'XI', 'XII']),
    phase: z.string().default('E'),
    semester_name: z.enum(['Ganjil', 'Genap']),
    academic_year_label: z.string().default('2026/2027'),
    doc_type: z.string().default('Modul Ajar/RPP'),
    chapter: z.string().min(1),
    title: z.string().min(2),
    content_markdown: z.string().min(10),
    author_name: z.string().optional(),
    author_nip: z.string().optional(),
    is_ai_assisted: z.boolean().default(true),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin
    .from('teaching_modules')
    .insert({ ...parsed.data, created_by: req.authUser!.id })
    .select()
    .single();
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.status(201).json({ data, message: 'Perangkat pembelajaran berhasil disimpan ke database.' });
});

app.delete('/api/teaching-modules/:id', requireAuth, requireRoles(['guru_mapel', 'waka_kurikulum']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { error } = await admin.from('teaching_modules').delete().eq('id', req.params.id);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ message: 'Perangkat pembelajaran berhasil dihapus.' });
});

// -----------------------------------------------------------------------------
// LINK VIDEO & MATERI TERPUSAT (GURU MENAMBAH/MENGHAPUS, MURID MENONTON)
// -----------------------------------------------------------------------------
const MEDIA_LINK_SECTIONS = [
  'modul-ajar',
  'video-pembelajaran',
  'bank-soal',
  'ruang-murid',
  'osn-tka',
  'ekskul-osis',
  'informasi',
] as const;

const MEDIA_LINK_WRITE_ROLES = [
  'admin_sekolah',
  'waka_kurikulum',
  'waka_kesiswaan',
  'guru_mapel',
  'pembimbing_osn',
  'pembina_osis',
  'pembina_ekskul',
  'wali_kelas',
  'guru_bk',
  'guru_piket',
  'tata_usaha',
];

function parseSafeMediaUrl(rawUrl: string): {
  safeUrl: string;
  provider: 'youtube' | 'gdrive' | 'vimeo' | 'direct-video' | 'link';
  embedUrl: string | null;
} | null {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return null;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return null;
  }
  const safeUrl = parsed.toString();
  const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
  const pathname = parsed.pathname;

  if (host === 'youtu.be') {
    const id = pathname.replace(/^\/+/, '').split('/')[0];
    if (id && /^[a-zA-Z0-9_-]{6,15}$/.test(id)) {
      return { safeUrl, provider: 'youtube', embedUrl: `https://www.youtube.com/embed/${id}` };
    }
  }
  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com' || host === 'youtube-nocookie.com') {
    const vParam = parsed.searchParams.get('v');
    if (vParam && /^[a-zA-Z0-9_-]{6,15}$/.test(vParam)) {
      return { safeUrl, provider: 'youtube', embedUrl: `https://www.youtube.com/embed/${vParam}` };
    }
    const shortsMatch = pathname.match(/^\/(shorts|embed|live)\/([a-zA-Z0-9_-]{6,15})/);
    if (shortsMatch?.[2]) {
      return { safeUrl, provider: 'youtube', embedUrl: `https://www.youtube.com/embed/${shortsMatch[2]}` };
    }
  }
  if (host === 'drive.google.com') {
    const fileMatch = pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const idParam = parsed.searchParams.get('id');
    const fileId = fileMatch?.[1] || idParam;
    if (fileId && /^[a-zA-Z0-9_-]{10,}$/.test(fileId)) {
      return { safeUrl, provider: 'gdrive', embedUrl: `https://drive.google.com/file/d/${fileId}/preview` };
    }
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const vimeoMatch = pathname.match(/\/(?:video\/)?(\d{5,15})/);
    if (vimeoMatch?.[1]) {
      return { safeUrl, provider: 'vimeo', embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
    }
  }
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(pathname)) {
    return { safeUrl, provider: 'direct-video', embedUrl: safeUrl };
  }
  return { safeUrl, provider: 'link', embedUrl: null };
}

function isMissingMediaLinksTableError(err: { code?: string; message?: string } | null | undefined): boolean {
  if (!err) return false;
  const msg = String(err.message || '').toLowerCase();
  return err.code === '42P01' || err.code === 'PGRST205' || msg.includes('media_links') && (msg.includes('does not exist') || msg.includes('schema cache'));
}

app.get('/api/media-links', async (req, res) => {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(503).json({
      error: 'SUPABASE_NOT_CONFIGURED',
      message: 'Database Supabase belum dikonfigurasi.',
    });
    return;
  }

  const sectionsParam = String(req.query.sections || '').trim();
  const subjectParam = String(req.query.subject || '').trim();

  let query = admin
    .from('media_links')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(200);

  if (sectionsParam) {
    const validSections = sectionsParam
      .split(',')
      .map((s) => s.trim())
      .filter((s): s is (typeof MEDIA_LINK_SECTIONS)[number] =>
        (MEDIA_LINK_SECTIONS as readonly string[]).includes(s),
      );
    if (validSections.length > 0) {
      query = query.in('section', validSections);
    }
  }
  if (subjectParam) {
    query = query.eq('subject_name', subjectParam);
  }

  const { data, error } = await query;
  if (error) {
    if (isMissingMediaLinksTableError(error)) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Tabel media_links belum tersedia di Supabase. Silakan jalankan Migrasi 004 (004_media_links.sql) di menu Database.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post('/api/media-links', requireAuth, requireRoles(MEDIA_LINK_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;

  const schema = z.object({
    section: z.enum(MEDIA_LINK_SECTIONS),
    subject_name: z.string().trim().max(120).optional().nullable(),
    grade_level: z.string().trim().max(20).optional().nullable(),
    title: z.string().trim().min(2, 'Judul video/materi minimal 2 karakter.').max(180),
    notes: z.string().trim().max(600).optional().nullable(),
    url: z.string().trim().min(5, 'Alamat link wajib diisi.').max(1000),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Data link tidak valid.',
    });
    return;
  }

  const detected = parseSafeMediaUrl(parsed.data.url);
  if (!detected) {
    res.status(400).json({
      error: 'INVALID_URL',
      message: 'Format link tidak valid. Gunakan tautan yang diawali https:// atau http://.',
    });
    return;
  }

  const { data, error } = await admin
    .from('media_links')
    .insert({
      section: parsed.data.section,
      subject_name: emptyToNull(parsed.data.subject_name),
      grade_level: emptyToNull(parsed.data.grade_level),
      title: parsed.data.title,
      notes: emptyToNull(parsed.data.notes),
      url: detected.safeUrl,
      provider: detected.provider,
      embed_url: detected.embedUrl,
      created_by: req.authUser!.id,
      created_by_name: req.authUser!.fullName,
      is_published: true,
    })
    .select()
    .single();

  if (error) {
    if (isMissingMediaLinksTableError(error)) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Tabel media_links belum tersedia di Supabase. Jalankan Migrasi 004 (004_media_links.sql) di menu Database terlebih dahulu.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  await writeAuditLog({
    user: req.authUser,
    action: 'CREATE_MEDIA_LINK',
    entityName: 'media_links',
    entityId: data.id,
    detail: { section: data.section, subject_name: data.subject_name, provider: data.provider },
  });

  res.status(201).json({
    data,
    message: 'Link video/materi berhasil disimpan ke database sekolah dan langsung tampil di perangkat murid.',
  });
});

app.delete('/api/media-links/:id', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;

  const idSchema = z.string().uuid('ID tautan tidak valid.');
  const idParsed = idSchema.safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: idParsed.error.issues[0]?.message });
    return;
  }

  const { data: existing, error: fetchErr } = await admin
    .from('media_links')
    .select('id, title, created_by, subject_name')
    .eq('id', idParsed.data)
    .maybeSingle();

  if (fetchErr) {
    if (isMissingMediaLinksTableError(fetchErr)) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Tabel media_links belum tersedia di Supabase. Jalankan Migrasi 004 terlebih dahulu.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: fetchErr.message });
    return;
  }
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Tautan video/materi tidak ditemukan atau sudah dihapus.' });
    return;
  }

  const user = req.authUser!;
  const isOwner = Boolean(existing.created_by && existing.created_by === user.id);
  const isPrivileged = user.roles.some((r) => r === 'admin_sekolah' || r === 'waka_kurikulum');
  if (!isOwner && !isPrivileged) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya guru mata pelajaran yang menambahkan link ini (atau Admin/Waka Kurikulum) yang dapat menghapusnya.',
    });
    return;
  }

  const { error: delErr } = await admin.from('media_links').delete().eq('id', idParsed.data);
  if (delErr) {
    res.status(500).json({ error: 'DB_ERROR', message: delErr.message });
    return;
  }

  await writeAuditLog({
    user,
    action: 'DELETE_MEDIA_LINK',
    entityName: 'media_links',
    entityId: idParsed.data,
    detail: { title: existing.title, subject_name: existing.subject_name },
  });

  res.json({ message: 'Link video/materi berhasil dihapus dari database sekolah.' });
});

// Bank soal: kunci jawaban dipisah & TIDAK pernah dikirim ke role murid
app.get('/api/questions', requireAuth, requireRoles(['guru_mapel', 'waka_kurikulum', 'pengawas_ujian', 'pembimbing_osn']), async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin
    .from('questions')
    .select('*, question_answer_keys(correct_answer, explanation, rubric_text)')
    .order('created_at', { ascending: false })
    .limit(300);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post('/api/questions', requireAuth, requireRoles(['guru_mapel', 'waka_kurikulum', 'pembimbing_osn']), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    subject_name: z.string().min(2),
    grade_level: z.enum(['X', 'XI', 'XII']),
    semester_name: z.enum(['Ganjil', 'Genap']),
    chapter: z.string().min(1),
    question_type: z.enum(['PG', 'Uraian']),
    difficulty: z.enum(['Mudah', 'Sedang', 'Sulit', 'Olimpiade']).default('Sedang'),
    assessment_type: z.string().default('Kuis'),
    question_text: z.string().min(5),
    options: z.array(z.object({ key: z.string(), text: z.string() })).optional(),
    correct_answer: z.string().min(1),
    explanation: z.string().optional(),
    is_ai_assisted: z.boolean().default(false),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const { correct_answer, explanation, ...questionFields } = parsed.data;
  const { data: q, error: qErr } = await admin
    .from('questions')
    .insert({ ...questionFields, created_by: req.authUser!.id })
    .select()
    .single();
  if (qErr) {
    res.status(500).json({ error: 'DB_ERROR', message: qErr.message });
    return;
  }
  await admin.from('question_answer_keys').insert({
    question_id: q.id,
    correct_answer,
    explanation: explanation || null,
  });
  res.status(201).json({ data: q, message: 'Soal dan kunci jawaban terproteksi berhasil disimpan.' });
});

// -----------------------------------------------------------------------------
// TOKEN UJIAN SEMESTER AKTIF (Diterbitkan Pengawas, Diverifikasi Server untuk Ruang Ujian Murid)
// Disimpan pada memori server & disinkronkan ke curriculum_workspace_state ('exam_active_tokens').
// -----------------------------------------------------------------------------
interface ActiveExamTokenRecord {
  token: string;
  issuedAt: string;
  expiresAt: string;
  durationMinutes: number;
  className?: string;
  roomCode?: string;
  subjectName?: string;
  semester?: 'Ganjil' | 'Genap';
  proctorName?: string;
  issuedByEmail?: string;
}

const EXAM_SEMESTER_SESSION_SECRET =
  process.env.EXAM_SESSION_SECRET || crypto.randomBytes(32).toString('hex');

let memoryActiveExamTokens: ActiveExamTokenRecord[] = [];
const memoryCompletedExamLocks = new Set<string>();
const examVerifyAttemptTracker = new Map<string, { count: number; resetAt: number }>();

function normalizeExamToken(value: string): string {
  return String(value || '').replace(/[^A-Z0-9]/gi, '').toUpperCase();
}

function canManageExamTokens(user?: { email?: string; roles: string[] } | null): boolean {
  if (!user) return false;
  if (isPrimaryOwnerEmail(user.email)) return true;
  return user.roles.some((r) =>
    ['pengawas_ujian', 'waka_kurikulum', 'kepala_sekolah', 'admin_sekolah', 'guru_mapel', 'tata_usaha'].includes(r),
  );
}

function safeTokenEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(normalizeExamToken(a), 'utf8');
  const bufB = Buffer.from(normalizeExamToken(b), 'utf8');
  if (bufA.length === 0 || bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function pruneExpiredTokens(list: ActiveExamTokenRecord[]): ActiveExamTokenRecord[] {
  const now = Date.now();
  return list.filter((t) => {
    const exp = Date.parse(t.expiresAt);
    return Number.isFinite(exp) && exp > now;
  });
}

async function readActiveExamTokens(): Promise<ActiveExamTokenRecord[]> {
  const memValid = pruneExpiredTokens(memoryActiveExamTokens);
  const admin = createSupabaseAdminClient();
  if (!admin) {
    memoryActiveExamTokens = memValid;
    return memValid;
  }

  try {
    const { data, error } = await admin
      .from('curriculum_workspace_state')
      .select('state_json')
      .eq('workspace_key', 'exam_active_tokens')
      .maybeSingle();

    if (error || !data?.state_json) {
      memoryActiveExamTokens = memValid;
      return memValid;
    }

    const stateJson = data.state_json as { tokens?: ActiveExamTokenRecord[] };
    const remoteValid = pruneExpiredTokens(Array.isArray(stateJson.tokens) ? stateJson.tokens : []);
    const merged = new Map<string, ActiveExamTokenRecord>();
    [...remoteValid, ...memValid].forEach((t) => merged.set(t.token, t));
    const list = pruneExpiredTokens(Array.from(merged.values())).sort((a, b) =>
      b.issuedAt.localeCompare(a.issuedAt),
    );
    memoryActiveExamTokens = list;
    return list;
  } catch {
    memoryActiveExamTokens = memValid;
    return memValid;
  }
}

async function writeActiveExamTokens(
  tokens: ActiveExamTokenRecord[],
  actorEmail?: string,
): Promise<boolean> {
  const clean = pruneExpiredTokens(tokens).slice(0, 60);
  memoryActiveExamTokens = clean;

  const admin = createSupabaseAdminClient();
  if (!admin) return false;

  try {
    const nowIso = new Date().toISOString();
    const { error } = await admin.from('curriculum_workspace_state').upsert(
      {
        workspace_key: 'exam_active_tokens',
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `TK-${Date.now()}`,
        state_json: { tokens: clean, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso,
      },
      { onConflict: 'workspace_key' },
    );
    return !error;
  } catch {
    return false;
  }
}

function buildExamLockKeys(params: {
  packetId: string;
  className: string;
  examNumber?: string;
  studentName: string;
}): string[] {
  const keys: string[] = [];
  const pkt = params.packetId.trim();
  const cls = params.className.trim().toLowerCase();
  const name = params.studentName.trim().toLowerCase().replace(/\s+/g, ' ');
  const no = String(params.examNumber || '').trim().toLowerCase().replace(/\s+/g, '');
  if (no) keys.push(`${pkt}::no::${no}`);
  if (cls && name) keys.push(`${pkt}::name::${cls}::${name}`);
  return keys;
}

function signExamSessionToken(payload: {
  packetId: string;
  className: string;
  studentName: string;
  examNumber: string;
  tokenUsed: string;
  roomCode: string;
  expiresAtMs: number;
}): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', EXAM_SEMESTER_SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyExamSessionToken(
  token: string,
): {
  packetId: string;
  className: string;
  studentName: string;
  examNumber: string;
  tokenUsed: string;
  roomCode: string;
  expiresAtMs: number;
} | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expectedSig = crypto
    .createHmac('sha256', EXAM_SEMESTER_SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      packetId?: string;
      className?: string;
      studentName?: string;
      examNumber?: string;
      tokenUsed?: string;
      roomCode?: string;
      expiresAtMs?: number;
    };
    if (!payload.packetId || !payload.expiresAtMs || Date.now() > payload.expiresAtMs) {
      return null;
    }
    return {
      packetId: String(payload.packetId),
      className: String(payload.className || ''),
      studentName: String(payload.studentName || ''),
      examNumber: String(payload.examNumber || ''),
      tokenUsed: String(payload.tokenUsed || ''),
      roomCode: String(payload.roomCode || 'R01'),
      expiresAtMs: Number(payload.expiresAtMs),
    };
  } catch {
    return null;
  }
}

function isSemesterExamPreset(presetId?: string): boolean {
  return presetId === 'uas_ganjil' || presetId === 'uas_genap';
}

function isTokenProtectedExamPreset(presetId?: string): boolean {
  return presetId === 'uts' || presetId === 'uas_ganjil' || presetId === 'uas_genap';
}

function packetTargetsClass(packet: ServerBankSoalPacket, className: string): boolean {
  if (!className || className === 'Semua Kelas') return true;
  if (Array.isArray(packet.targetClasses) && packet.targetClasses.length > 0) {
    return packet.targetClasses.includes(className) || packet.targetClasses.includes('Semua Kelas');
  }
  if (!packet.targetClass || packet.targetClass === 'Semua Kelas') return true;
  return packet.targetClass
    .split(',')
    .map((s) => s.trim())
    .includes(className);
}

// CBT Token Generator (rotasi otomatis menggunakan CSPRNG, tersimpan untuk verifikasi Ruang Ujian Semester)
app.post('/api/exams/token/rotate', requireAuth, async (req, res) => {
  if (!canManageExamTokens(req.authUser)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Pengawas Ujian, Guru, atau Panitia Ujian yang dapat menerbitkan token.',
    });
    return;
  }

  const schema = z
    .object({
      className: z.string().max(40).optional(),
      roomCode: z.string().max(30).optional(),
      subjectName: z.string().max(120).optional(),
      semester: z.enum(['Ganjil', 'Genap']).optional(),
      proctorName: z.string().max(140).optional(),
      durationMinutes: z.number().int().min(5).max(180).optional(),
    })
    .optional();
  const parsed = schema.safeParse(req.body || {});
  const meta = parsed.success && parsed.data ? parsed.data : {};
  const durationMinutes = meta.durationMinutes || 60;

  const rawClass = meta.className?.trim() || '';
  if (!rawClass || rawClass.toLowerCase() === 'semua kelas' || rawClass.toLowerCase() === 'semua') {
    res.status(400).json({
      error: 'CLASS_REQUIRED',
      message: 'Pilih kelas spesifik yang sedang diawas terlebih dahulu. Token ujian tidak dapat diterbitkan untuk semua kelas.',
    });
    return;
  }
  const scopedClass = rawClass;

  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(6);
  let token = '';
  for (let i = 0; i < 6; i++) {
    token += chars[bytes[i] % chars.length];
  }
  const issuedAt = new Date().toISOString();
  const expiresAt = new Date(Date.now() + durationMinutes * 60 * 1000).toISOString();

  const record: ActiveExamTokenRecord = {
    token,
    issuedAt,
    expiresAt,
    durationMinutes,
    className: scopedClass,
    roomCode: meta.roomCode?.trim() || undefined,
    subjectName: meta.subjectName?.trim() || undefined,
    semester: meta.semester,
    proctorName: meta.proctorName?.trim() || req.authUser?.fullName,
    issuedByEmail: req.authUser?.email,
  };

  const existing = await readActiveExamTokens();
  const persistedRemote = await writeActiveExamTokens([record, ...existing], req.authUser?.email);

  res.json({
    ...record,
    persistedRemote,
  });
});

// Daftar token ujian aktif khusus Pengawas / Guru / Waka / Panitia / Admin (tidak pernah publik ke siswa)
app.get('/api/exams/tokens/active', requireAuth, async (req, res) => {
  if (!canManageExamTokens(req.authUser)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Akses daftar token hanya untuk Pengawas Ujian, Guru, atau Panitia Ujian.',
    });
    return;
  }
  const tokens = await readActiveExamTokens();
  res.json({ data: tokens });
});

// Cabut / nonaktifkan token ujian tertentu oleh Pengawas / Panitia
app.delete('/api/exams/tokens/:token', requireAuth, async (req, res) => {
  if (!canManageExamTokens(req.authUser)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Anda tidak memiliki izin mencabut token ujian.',
    });
    return;
  }
  const target = normalizeExamToken(String(req.params.token || ''));
  if (!target) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Kode token tidak valid.' });
    return;
  }
  const existing = await readActiveExamTokens();
  const next = existing.filter((t) => normalizeExamToken(t.token) !== target);
  await writeActiveExamTokens(next, req.authUser?.email);
  res.json({ deleted: true, data: next, message: `Token ${target} berhasil dicabut.` });
});

// Nilai (Murid hanya melihat nilainya sendiri yang sudah dipublikasikan)
app.get('/api/grades', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  const isStaff = user.roles.some((r) => r !== 'murid');
  const className = String(req.query.className || '').trim();
  const subjectName = String(req.query.subject || '').trim();
  const semesterName = String(req.query.semester || '').trim();
  const componentName = String(req.query.component || '').trim();

  if (!isStaff) {
    const { data: student } = await admin.from('students').select('id').eq('user_id', user.id).maybeSingle();
    if (!student) {
      res.json({ data: [] });
      return;
    }
    let studentQuery = admin
      .from('grades')
      .select('*')
      .eq('student_id', student.id)
      .eq('is_published', true)
      .order('updated_at', { ascending: false });
    if (subjectName) studentQuery = studentQuery.eq('subject_name', subjectName);
    if (semesterName) studentQuery = studentQuery.eq('semester_name', semesterName);
    const { data, error } = await studentQuery;
    if (error) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }
    res.json({ data: data || [] });
    return;
  }

  let staffQuery = admin
    .from('grades')
    .select('*, students(full_name, class_name, nisn)')
    .order('updated_at', { ascending: false })
    .limit(600);
  if (className) staffQuery = staffQuery.eq('class_name', className);
  if (subjectName) staffQuery = staffQuery.eq('subject_name', subjectName);
  if (semesterName) staffQuery = staffQuery.eq('semester_name', semesterName);
  if (componentName) staffQuery = staffQuery.eq('component_name', componentName);

  const { data, error } = await staffQuery;
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

// -----------------------------------------------------------------------------
// HELPER OPERASIONAL HARIAN (Migrasi 005)
// -----------------------------------------------------------------------------
function isMissingTableError(err: { code?: string; message?: string } | null | undefined, tableName: string): boolean {
  if (!err) return false;
  const msg = String(err.message || '').toLowerCase();
  return (
    err.code === '42P01' ||
    err.code === 'PGRST205' ||
    (msg.includes(tableName.toLowerCase()) && (msg.includes('does not exist') || msg.includes('schema cache')))
  );
}

function parseSafeHttpUrl(rawUrl: string): string | null {
  try {
    const trimmed = rawUrl.trim();
    const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withScheme);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (!parsed.hostname || !parsed.hostname.includes('.')) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

async function resolveActiveAcademicYearId(admin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>): Promise<string | null> {
  const { data: active } = await admin
    .from('academic_years')
    .select('id')
    .eq('is_active', true)
    .limit(1)
    .maybeSingle();
  if (active?.id) return active.id;

  const { data: byLabel } = await admin
    .from('academic_years')
    .select('id')
    .eq('label', SCHOOL_INFO.defaultAcademicYear)
    .limit(1)
    .maybeSingle();
  if (byLabel?.id) return byLabel.id;

  const { data: created } = await admin
    .from('academic_years')
    .insert({ label: SCHOOL_INFO.defaultAcademicYear, is_active: true })
    .select('id')
    .maybeSingle();
  return created?.id || null;
}

const GRADE_WRITE_ROLES = ['guru_mapel', 'wali_kelas', 'waka_kurikulum'];
const ATTENDANCE_WRITE_ROLES = ['tata_usaha', 'guru_piket', 'wali_kelas', 'waka_kesiswaan', 'guru_mapel'];
const JOURNAL_WRITE_ROLES = ['guru_mapel', 'wali_kelas', 'guru_piket', 'waka_kurikulum'];
const SCHEDULE_WRITE_ROLES = ['tata_usaha', 'waka_kurikulum', 'guru_mapel'];
const CALENDAR_WRITE_ROLES = ['tata_usaha', 'waka_kurikulum', 'waka_kesiswaan'];
const ANNOUNCEMENT_WRITE_ROLES = [
  'tata_usaha',
  'guru_mapel',
  'guru_piket',
  'wali_kelas',
  'guru_bk',
  'waka_kurikulum',
  'waka_kesiswaan',
  'waka_sarpras',
  'waka_humas',
  'pembimbing_osn',
  'pembina_osis',
  'pembina_ekskul',
];
const ASSIGNMENT_WRITE_ROLES = ['guru_mapel', 'wali_kelas', 'waka_kurikulum', 'pembimbing_osn'];

// -----------------------------------------------------------------------------
// PRESENSI MASSAL PER KELAS & REKAP BULANAN
// -----------------------------------------------------------------------------
app.post('/api/attendance/daily/bulk', requireAuth, requireRoles(ATTENDANCE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;

  const schema = z.object({
    attendance_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal tidak valid (YYYY-MM-DD).'),
    records: z
      .array(
        z.object({
          student_id: z.string().uuid(),
          status: z.enum(['H', 'S', 'I', 'A', 'T']),
          notes: z.string().max(300).optional().nullable(),
        }),
      )
      .min(1, 'Minimal 1 data kehadiran siswa.')
      .max(100),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Data absensi tidak valid.' });
    return;
  }

  const rows = parsed.data.records.map((r) => ({
    student_id: r.student_id,
    attendance_date: parsed.data.attendance_date,
    status: r.status,
    notes: emptyToNull(r.notes),
    recorded_by: req.authUser!.id,
  }));

  const { error } = await admin.from('attendance_daily').upsert(rows, { onConflict: 'student_id,attendance_date' });
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  // Periksa siswa Alpa yang melewati ambang > 7 hari/bulan
  const alpaIds = parsed.data.records.filter((r) => r.status === 'A').map((r) => r.student_id);
  const alerts: string[] = [];
  if (alpaIds.length > 0) {
    const monthPrefix = parsed.data.attendance_date.slice(0, 7);
    const { data: monthAlpa } = await admin
      .from('attendance_daily')
      .select('student_id, attendance_date')
      .in('student_id', alpaIds)
      .eq('status', 'A')
      .gte('attendance_date', `${monthPrefix}-01`);

    const countMap = new Map<string, number>();
    for (const row of monthAlpa || []) {
      countMap.set(row.student_id, (countMap.get(row.student_id) || 0) + 1);
    }
    const flaggedIds = [...countMap.entries()].filter(([, cnt]) => cnt > 7).map(([id]) => id);
    if (flaggedIds.length > 0) {
      const { data: flaggedStudents } = await admin
        .from('students')
        .select('id, full_name, guardian_name')
        .in('id', flaggedIds);
      for (const s of flaggedStudents || []) {
        const cnt = countMap.get(s.id) || 0;
        const triggerRule = `Alpa ${cnt} hari pada bulan ${monthPrefix} (> 7 hari)`;
        alerts.push(`${s.full_name} (${triggerRule})`);
        await admin.from('parent_summons').insert({
          student_id: s.id,
          parent_name: s.guardian_name || 'Orang Tua/Wali',
          reason: `Peringatan otomatis ketidakhadiran: ${triggerRule}`,
          trigger_rule: triggerRule,
          status: 'Draft',
          created_by: req.authUser!.id,
        });
      }
    }
  }

  await writeAuditLog({
    user: req.authUser,
    action: 'BULK_ATTENDANCE_DAILY',
    entityName: 'attendance_daily',
    detail: { date: parsed.data.attendance_date, count: rows.length, alerts: alerts.length },
  });

  res.status(201).json({
    savedCount: rows.length,
    alerts,
    message:
      alerts.length > 0
        ? `Absensi ${rows.length} siswa tersimpan. PERINGATAN: ${alerts.length} draft surat panggilan otomatis dibuat.`
        : `Absensi ${rows.length} siswa berhasil disimpan ke database.`,
  });
});

app.get('/api/attendance/monthly-recap', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  if (!user.roles.some((r) => r !== 'murid')) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Rekap kelas hanya untuk guru dan staf sekolah.' });
    return;
  }

  const className = String(req.query.className || '').trim();
  const month = String(req.query.month || new Date().toISOString().slice(0, 7)).trim();
  if (!/^\d{4}-\d{2}$/.test(month)) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Format bulan harus YYYY-MM.' });
    return;
  }

  const [yStr, mStr] = month.split('-');
  const year = Number(yStr);
  const mon = Number(mStr);
  const lastDay = new Date(Date.UTC(year, mon, 0)).getUTCDate();
  const startDate = `${month}-01`;
  const endDate = `${month}-${String(lastDay).padStart(2, '0')}`;

  let studentsQuery = admin
    .from('students')
    .select('id, full_name, nisn, class_name')
    .is('deleted_at', null)
    .eq('status', 'Aktif')
    .order('full_name', { ascending: true });
  if (className) studentsQuery = studentsQuery.eq('class_name', className);

  const { data: students, error: sErr } = await studentsQuery;
  if (sErr) {
    res.status(500).json({ error: 'DB_ERROR', message: sErr.message });
    return;
  }
  const studentList = students || [];
  if (studentList.length === 0) {
    res.json({ data: [], month, className });
    return;
  }

  const ids = studentList.map((s) => s.id);
  const { data: logs, error: aErr } = await admin
    .from('attendance_daily')
    .select('student_id, status')
    .in('student_id', ids)
    .gte('attendance_date', startDate)
    .lte('attendance_date', endDate);

  if (aErr) {
    res.status(500).json({ error: 'DB_ERROR', message: aErr.message });
    return;
  }

  const summary = new Map<string, { H: number; S: number; I: number; A: number; T: number }>();
  for (const s of studentList) {
    summary.set(s.id, { H: 0, S: 0, I: 0, A: 0, T: 0 });
  }
  for (const row of logs || []) {
    const entry = summary.get(row.student_id);
    if (!entry) continue;
    const key = row.status as 'H' | 'S' | 'I' | 'A' | 'T';
    if (key in entry) entry[key] += 1;
  }

  const data = studentList.map((s) => {
    const st = summary.get(s.id) || { H: 0, S: 0, I: 0, A: 0, T: 0 };
    const total = st.H + st.S + st.I + st.A + st.T;
    const pct = total > 0 ? Math.round(((st.H + st.T) / total) * 100) : 0;
    return {
      student_id: s.id,
      full_name: s.full_name,
      nisn: s.nisn,
      class_name: s.class_name,
      ...st,
      total_days: total,
      attendance_pct: pct,
    };
  });

  res.json({ data, month, className });
});

app.get('/api/attendance/semester-recap', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser!;
  if (!user.roles.some((r) => r !== 'murid')) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Daftar hadir kelas hanya untuk guru dan staf sekolah.' });
    return;
  }

  const className = String(req.query.className || '').trim();
  const semesterRaw = String(req.query.semester || '').trim();
  const now = new Date();
  const semester: 'Ganjil' | 'Genap' =
    semesterRaw === 'Ganjil' || semesterRaw === 'Genap'
      ? semesterRaw
      : now.getMonth() + 1 >= 7
        ? 'Ganjil'
        : 'Genap';
  const yearParam = Number(req.query.year);
  const year = Number.isInteger(yearParam) && yearParam >= 2020 && yearParam <= 2035 ? yearParam : now.getFullYear();

  const startDate = semester === 'Ganjil' ? `${year}-07-01` : `${year}-01-01`;
  const endDate = semester === 'Ganjil' ? `${year}-12-31` : `${year}-06-30`;
  const monthKeys =
    semester === 'Ganjil'
      ? ['07', '08', '09', '10', '11', '12'].map((m) => `${year}-${m}`)
      : ['01', '02', '03', '04', '05', '06'].map((m) => `${year}-${m}`);

  let studentsQuery = admin
    .from('students')
    .select('id, full_name, nisn, class_name, guardian_name, guardian_phone')
    .is('deleted_at', null)
    .eq('status', 'Aktif')
    .order('full_name', { ascending: true });
  if (className) studentsQuery = studentsQuery.eq('class_name', className);

  const { data: students, error: sErr } = await studentsQuery;
  if (sErr) {
    res.status(500).json({ error: 'DB_ERROR', message: sErr.message });
    return;
  }
  const studentList = students || [];
  if (studentList.length === 0) {
    res.json({
      data: [],
      dailyLogs: [],
      monthlyBreakdown: monthKeys.map((month) => ({ month, H: 0, S: 0, I: 0, A: 0, T: 0, latePiket: 0 })),
      recordedDates: [],
      totalClassDays: 0,
      semester,
      year,
      startDate,
      endDate,
      className,
    });
    return;
  }

  const studentMap = new Map<string, { full_name: string; nisn: string | null; class_name: string }>();
  const ids = studentList.map((s) => {
    studentMap.set(s.id, { full_name: s.full_name, nisn: s.nisn ?? null, class_name: s.class_name });
    return s.id;
  });

  const [attResult, lateResult] = await Promise.all([
    admin
      .from('attendance_daily')
      .select('id, student_id, attendance_date, status, notes, recorded_by')
      .in('student_id', ids)
      .gte('attendance_date', startDate)
      .lte('attendance_date', endDate)
      .order('attendance_date', { ascending: false }),
    admin
      .from('late_arrivals')
      .select('id, student_id, arrival_date, arrival_time, reason, action_taken, duty_teacher_name')
      .in('student_id', ids)
      .gte('arrival_date', startDate)
      .lte('arrival_date', endDate)
      .order('arrival_date', { ascending: false }),
  ]);

  if (attResult.error) {
    res.status(500).json({ error: 'DB_ERROR', message: attResult.error.message });
    return;
  }

  const attLogs = attResult.data || [];
  const lateLogs = lateResult.error ? [] : lateResult.data || [];

  const summary = new Map<
    string,
    { H: number; S: number; I: number; A: number; T: number; latePiket: number; lateDates: Set<string>; tDates: Set<string> }
  >();
  for (const s of studentList) {
    summary.set(s.id, {
      H: 0,
      S: 0,
      I: 0,
      A: 0,
      T: 0,
      latePiket: 0,
      lateDates: new Set<string>(),
      tDates: new Set<string>(),
    });
  }

  const monthAgg = new Map<string, { H: number; S: number; I: number; A: number; T: number; latePiket: number }>();
  for (const mk of monthKeys) {
    monthAgg.set(mk, { H: 0, S: 0, I: 0, A: 0, T: 0, latePiket: 0 });
  }
  const classDates = new Set<string>();

  type CombinedDailyLog = {
    id: string;
    student_id: string;
    full_name: string;
    nisn: string | null;
    class_name: string;
    date: string;
    status: 'H' | 'S' | 'I' | 'A' | 'T';
    source: 'Presensi Harian' | 'Guru Piket';
    time?: string | null;
    notes?: string | null;
    teacher_name?: string | null;
  };
  const dailyLogs: CombinedDailyLog[] = [];

  for (const row of attLogs) {
    const entry = summary.get(row.student_id);
    if (!entry) continue;
    const key = row.status as 'H' | 'S' | 'I' | 'A' | 'T';
    if (key in entry) entry[key] += 1;
    if (key === 'T' && row.attendance_date) entry.tDates.add(row.attendance_date);
    if (row.attendance_date) classDates.add(row.attendance_date);
    const mk = String(row.attendance_date || '').slice(0, 7);
    const mEntry = monthAgg.get(mk);
    if (mEntry && key in mEntry) mEntry[key] += 1;

    const info = studentMap.get(row.student_id);
    dailyLogs.push({
      id: `att_${row.id}`,
      student_id: row.student_id,
      full_name: info?.full_name || '-',
      nisn: info?.nisn || null,
      class_name: info?.class_name || className,
      date: row.attendance_date,
      status: key,
      source: key === 'S' || key === 'I' || key === 'A' ? 'Guru Piket' : 'Presensi Harian',
      notes: row.notes || null,
    });
  }

  for (const row of lateLogs) {
    const entry = summary.get(row.student_id);
    if (!entry) continue;
    entry.latePiket += 1;
    if (row.arrival_date) {
      entry.lateDates.add(row.arrival_date);
      classDates.add(row.arrival_date);
    }
    const mk = String(row.arrival_date || '').slice(0, 7);
    const mEntry = monthAgg.get(mk);
    if (mEntry) mEntry.latePiket += 1;

    const info = studentMap.get(row.student_id);
    dailyLogs.push({
      id: `late_${row.id}`,
      student_id: row.student_id,
      full_name: info?.full_name || '-',
      nisn: info?.nisn || null,
      class_name: info?.class_name || className,
      date: row.arrival_date,
      status: 'T',
      source: 'Guru Piket',
      time: row.arrival_time || null,
      notes: [row.reason, row.action_taken].filter(Boolean).join(' · ') || null,
      teacher_name: row.duty_teacher_name || null,
    });
  }

  dailyLogs.sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.full_name.localeCompare(b.full_name));

  const data = studentList.map((s) => {
    const st = summary.get(s.id)!;
    const uniqueLateDays = new Set<string>([...st.tDates, ...st.lateDates]).size;
    const effectiveLate = Math.max(st.T, st.latePiket, uniqueLateDays);
    const totalAbsence = st.S + st.I + st.A;
    const totalRecorded = st.H + st.S + st.I + st.A + st.T;
    const effectiveTotal = Math.max(totalRecorded, classDates.size > 0 && st.H === 0 ? st.S + st.I + st.A + uniqueLateDays : totalRecorded);
    const attendancePct =
      totalRecorded > 0
        ? Math.round(((st.H + st.T) / totalRecorded) * 100)
        : classDates.size > 0
          ? Math.max(0, Math.round(((classDates.size - totalAbsence) / classDates.size) * 100))
          : 0;
    return {
      student_id: s.id,
      full_name: s.full_name,
      nisn: s.nisn,
      class_name: s.class_name,
      guardian_name: s.guardian_name || null,
      guardian_phone: s.guardian_phone || null,
      H: st.H,
      S: st.S,
      I: st.I,
      A: st.A,
      T: st.T,
      late_piket: st.latePiket,
      total_terlambat: effectiveLate,
      total_absen: totalAbsence,
      total_days: effectiveTotal,
      recorded_days: totalRecorded,
      attendance_pct: attendancePct,
    };
  });

  res.json({
    data,
    dailyLogs: dailyLogs.slice(0, 400),
    monthlyBreakdown: monthKeys.map((month) => ({ month, ...(monthAgg.get(month) || { H: 0, S: 0, I: 0, A: 0, T: 0, latePiket: 0 }) })),
    recordedDates: Array.from(classDates).sort((a, b) => b.localeCompare(a)),
    totalClassDays: classDates.size,
    semester,
    year,
    startDate,
    endDate,
    className,
  });
});

// -----------------------------------------------------------------------------
// JURNAL MENGAJAR HARIAN GURU
// -----------------------------------------------------------------------------
app.get('/api/teaching-journals', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  if (!req.authUser!.roles.some((r) => r !== 'murid')) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Jurnal mengajar hanya dapat diakses guru/staf.' });
    return;
  }

  const className = String(req.query.className || '').trim();
  const subjectName = String(req.query.subject || '').trim();
  const month = String(req.query.month || '').trim();

  let query = admin
    .from('teaching_journals')
    .select('*')
    .order('journal_date', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(250);
  if (className) query = query.eq('class_name', className);
  if (subjectName) query = query.eq('subject_name', subjectName);
  if (/^\d{4}-\d{2}$/.test(month)) {
    const [y, m] = month.split('-').map(Number);
    const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
    query = query.gte('journal_date', `${month}-01`).lte('journal_date', `${month}-${String(lastDay).padStart(2, '0')}`);
  }

  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, 'teaching_journals')) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Tabel teaching_journals belum tersedia di Supabase. Jalankan Migrasi 005 (005_operasional_harian.sql) di menu Database.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post('/api/teaching-journals', requireAuth, requireRoles(JOURNAL_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;

  const schema = z.object({
    journal_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    lesson_period: z.string().trim().min(1).max(30),
    class_name: z.string().trim().min(1).max(20),
    subject_name: z.string().trim().min(2).max(120),
    semester_name: z.enum(['Ganjil', 'Genap']).default('Ganjil'),
    topic: z.string().trim().min(2, 'Materi/topik minimal 2 karakter.').max(180),
    learning_summary: z.string().trim().min(3, 'Ringkasan kegiatan belajar wajib diisi.').max(1500),
    present_count: z.coerce.number().int().min(0).max(100).default(0),
    sick_count: z.coerce.number().int().min(0).max(100).default(0),
    permit_count: z.coerce.number().int().min(0).max(100).default(0),
    alpha_count: z.coerce.number().int().min(0).max(100).default(0),
    notes: z.string().trim().max(500).optional().nullable(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }

  const { data, error } = await admin
    .from('teaching_journals')
    .insert({
      ...parsed.data,
      notes: emptyToNull(parsed.data.notes),
      academic_year_label: SCHOOL_INFO.defaultAcademicYear,
      created_by: req.authUser!.id,
      created_by_name: req.authUser!.fullName,
    })
    .select()
    .single();

  if (error) {
    if (isMissingTableError(error, 'teaching_journals')) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Jalankan Migrasi 005 (005_operasional_harian.sql) di menu Database terlebih dahulu.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  await writeAuditLog({
    user: req.authUser,
    action: 'CREATE_TEACHING_JOURNAL',
    entityName: 'teaching_journals',
    entityId: data.id,
    detail: { class_name: data.class_name, subject_name: data.subject_name, date: data.journal_date },
  });

  res.status(201).json({ data, message: 'Jurnal mengajar harian berhasil disimpan.' });
});

app.delete('/api/teaching-journals/:id', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid('ID jurnal tidak valid.').safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: idParsed.error.issues[0]?.message });
    return;
  }
  const { data: existing } = await admin
    .from('teaching_journals')
    .select('id, created_by, topic')
    .eq('id', idParsed.data)
    .maybeSingle();
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Jurnal mengajar tidak ditemukan.' });
    return;
  }
  const user = req.authUser!;
  const isOwner = existing.created_by === user.id;
  const isPrivileged = user.roles.some((r) => r === 'admin_sekolah' || r === 'waka_kurikulum');
  if (!isOwner && !isPrivileged) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru pembuat jurnal (atau Admin/Waka Kurikulum) yang dapat menghapus.' });
    return;
  }
  const { error } = await admin.from('teaching_journals').delete().eq('id', idParsed.data);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ message: 'Jurnal mengajar berhasil dihapus.' });
});

// -----------------------------------------------------------------------------
// INPUT NILAI MASSAL & ANALISIS KKTP
// -----------------------------------------------------------------------------
app.post('/api/grades/bulk', requireAuth, requireRoles(GRADE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;

  const schema = z.object({
    class_name: z.string().trim().min(1).max(20),
    subject_name: z.string().trim().min(2).max(120),
    semester_name: z.enum(['Ganjil', 'Genap']),
    component_name: z.string().trim().min(1, 'Nama komponen penilaian wajib diisi.').max(80),
    kktp: z.coerce.number().min(0).max(100).default(75),
    is_published: z.boolean().default(false),
    entries: z
      .array(
        z.object({
          student_id: z.string().uuid(),
          score: z.coerce.number().min(0).max(100),
          notes: z.string().max(300).optional().nullable(),
        }),
      )
      .min(1, 'Masukkan minimal 1 nilai siswa.')
      .max(100),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }

  const { class_name, subject_name, semester_name, component_name, kktp, is_published, entries } = parsed.data;
  const studentIds = entries.map((e) => e.student_id);

  const { data: existingRows, error: fetchErr } = await admin
    .from('grades')
    .select('id, student_id')
    .eq('class_name', class_name)
    .eq('subject_name', subject_name)
    .eq('semester_name', semester_name)
    .eq('component_name', component_name)
    .eq('academic_year_label', SCHOOL_INFO.defaultAcademicYear)
    .in('student_id', studentIds);

  if (fetchErr) {
    res.status(500).json({ error: 'DB_ERROR', message: fetchErr.message });
    return;
  }

  const existingByStudent = new Map<string, string>();
  for (const r of existingRows || []) {
    existingByStudent.set(r.student_id, r.id);
  }

  let savedCount = 0;
  for (const entry of entries) {
    const existingId = existingByStudent.get(entry.student_id);
    if (existingId) {
      const { error: upErr } = await admin
        .from('grades')
        .update({
          score: entry.score,
          kktp,
          is_published,
          notes: emptyToNull(entry.notes),
          recorded_by: req.authUser!.id,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existingId);
      if (upErr) {
        res.status(500).json({ error: 'DB_ERROR', message: upErr.message });
        return;
      }
      savedCount += 1;
    } else {
      const { error: inErr } = await admin.from('grades').insert({
        student_id: entry.student_id,
        class_name,
        subject_name,
        academic_year_label: SCHOOL_INFO.defaultAcademicYear,
        semester_name,
        component_name,
        score: entry.score,
        kktp,
        is_published,
        notes: emptyToNull(entry.notes),
        recorded_by: req.authUser!.id,
      });
      if (inErr) {
        res.status(500).json({ error: 'DB_ERROR', message: inErr.message });
        return;
      }
      savedCount += 1;
    }
  }

  await writeAuditLog({
    user: req.authUser,
    action: 'BULK_SAVE_GRADES',
    entityName: 'grades',
    detail: { class_name, subject_name, component_name, savedCount, is_published },
  });

  res.status(201).json({
    savedCount,
    message: is_published
      ? `${savedCount} nilai berhasil disimpan dan DITERBITKAN ke Ruang Murid.`
      : `${savedCount} nilai berhasil disimpan sebagai draft guru.`,
  });
});

app.patch('/api/grades/publish', requireAuth, requireRoles(GRADE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    class_name: z.string().trim().min(1),
    subject_name: z.string().trim().min(2),
    semester_name: z.enum(['Ganjil', 'Genap']),
    component_name: z.string().trim().min(1),
    is_published: z.boolean(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const { error } = await admin
    .from('grades')
    .update({ is_published: parsed.data.is_published, updated_at: new Date().toISOString() })
    .eq('class_name', parsed.data.class_name)
    .eq('subject_name', parsed.data.subject_name)
    .eq('semester_name', parsed.data.semester_name)
    .eq('component_name', parsed.data.component_name);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({
    message: parsed.data.is_published
      ? 'Nilai berhasil diterbitkan sehingga murid dapat melihat nilainya sendiri.'
      : 'Publikasi nilai ditarik kembali ke mode draft.',
  });
});

app.delete('/api/grades/:id', requireAuth, requireRoles(GRADE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'ID nilai tidak valid.' });
    return;
  }
  const { error } = await admin.from('grades').delete().eq('id', idParsed.data);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ message: 'Nilai berhasil dihapus.' });
});

// -----------------------------------------------------------------------------
// JADWAL PELAJARAN
// -----------------------------------------------------------------------------
app.get('/api/schedules', async (req, res) => {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(503).json({ error: 'SUPABASE_NOT_CONFIGURED', message: 'Database Supabase belum dikonfigurasi.' });
    return;
  }
  const className = String(req.query.className || '').trim();
  const semesterName = String(req.query.semester || '').trim();
  const teacherQuery = String(req.query.teacher || '').trim();

  let query = admin
    .from('class_schedules')
    .select('*')
    .order('start_time', { ascending: true })
    .limit(500);
  if (className) query = query.eq('class_name', className);
  if (semesterName) query = query.eq('semester_name', semesterName);
  if (teacherQuery) query = query.ilike('teacher_name', `%${teacherQuery}%`);

  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, 'class_schedules')) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Tabel class_schedules belum tersedia. Jalankan Migrasi 005 (005_operasional_harian.sql) di menu Database.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post('/api/schedules', requireAuth, requireRoles(SCHEDULE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    day_name: z.enum(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']),
    period_label: z.string().trim().min(1).max(30),
    start_time: z.string().regex(/^\d{2}:\d{2}$/, 'Format jam mulai harus JJ:MM (mis. 07:15).'),
    end_time: z.string().regex(/^\d{2}:\d{2}$/, 'Format jam selesai harus JJ:MM (mis. 08:45).'),
    class_name: z.string().trim().min(1).max(20),
    subject_name: z.string().trim().min(2).max(120),
    teacher_name: z.string().trim().min(2).max(120),
    room: z.string().trim().max(40).optional().nullable(),
    semester_name: z.enum(['Ganjil', 'Genap']).default('Ganjil'),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin
    .from('class_schedules')
    .insert({
      ...parsed.data,
      room: emptyToNull(parsed.data.room),
      academic_year_label: SCHOOL_INFO.defaultAcademicYear,
      created_by: req.authUser!.id,
    })
    .select()
    .single();
  if (error) {
    if (isMissingTableError(error, 'class_schedules')) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Jalankan Migrasi 005 (005_operasional_harian.sql) di menu Database terlebih dahulu.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.status(201).json({ data, message: 'Jadwal pelajaran berhasil ditambahkan.' });
});

app.delete('/api/schedules/:id', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'ID jadwal tidak valid.' });
    return;
  }
  const { data: existing } = await admin.from('class_schedules').select('id, created_by').eq('id', idParsed.data).maybeSingle();
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Jadwal tidak ditemukan.' });
    return;
  }
  const user = req.authUser!;
  const isOwner = existing.created_by === user.id;
  const isPrivileged = user.roles.some((r) => r === 'admin_sekolah' || r === 'tata_usaha' || r === 'waka_kurikulum');
  if (!isOwner && !isPrivileged) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya pembuat jadwal atau Admin/TU/Waka Kurikulum yang dapat menghapus.' });
    return;
  }
  const { error } = await admin.from('class_schedules').delete().eq('id', idParsed.data);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ message: 'Jadwal pelajaran berhasil dihapus.' });
});

// -----------------------------------------------------------------------------
// SINKRONISASI WAKA KURIKULUM -> DATABASE GURU (TU) & NOTIFIKASI SELURUH GURU
// -----------------------------------------------------------------------------
app.post(
  '/api/curriculum/sync-to-tu',
  requireAuth,
  requireRoles(['waka_kurikulum', 'tata_usaha', 'admin_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;

    const schema = z.object({
      teachers: z
        .array(
          z.object({
            name: z.string().trim().min(2),
            nip: z.string().trim().optional().nullable(),
            employmentStatus: z.enum(['PNS', 'PPPK', 'GTT', 'Honorer', 'Lainnya']).optional(),
            subjectNames: z.array(z.string().trim()).default([]),
            classNames: z.array(z.string().trim()).default([]),
            homeroomClass: z.string().trim().optional().nullable(),
            wakaRoles: z.array(z.string().trim()).default([]),
            piketDays: z.array(z.string().trim()).default([]),
            extraPositions: z.array(z.string().trim()).optional(),
          }),
        )
        .min(1)
        .max(200),
    });

    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
      return;
    }

    const { data: existingRows, error: fetchErr } = await admin
      .from('teachers')
      .select('*')
      .is('deleted_at', null);

    if (fetchErr) {
      res.status(500).json({ error: 'DB_ERROR', message: fetchErr.message });
      return;
    }

    const normalizeSyncName = (raw: string) =>
      raw
        .toLowerCase()
        .replace(/,/g, ' ')
        .replace(/\b(s\s*\.?\s*pd\s*\.?\s*si|s\s*\.?\s*pd\s*\.?\s*i|s\s*\.?\s*pd|s\s*\.?\s*e|s\s*\.?\s*t|s\s*\.?\s*sos|s\s*\.?\s*si|s\s*\.?\s*kom|s\s*\.?\s*i\s*\.?\s*pust|m\s*\.?\s*pd\s*\.?\s*i|m\s*\.?\s*m\s*\.?\s*pd|m\s*\.?\s*pd|m\s*\.?\s*m)\b\.?/gi, ' ')
        .replace(/[^a-z0-9]/g, '')
        .replace(/fery/g, 'ferry');

    const rows = (existingRows || []) as Array<Record<string, unknown>>;
    const byNip = new Map<string, Record<string, unknown>>();
    const byName = new Map<string, Record<string, unknown>>();
    const byCoreName = new Map<string, Record<string, unknown>>();
    for (const r of rows) {
      const nipKey = String(r.nip || '').replace(/\D/g, '');
      const fullName = String(r.full_name || '');
      const nameKey = fullName.toLowerCase().replace(/[^a-z0-9]/g, '');
      const coreKey = normalizeSyncName(fullName);
      if (nipKey.length >= 8) byNip.set(nipKey, r);
      if (nameKey) byName.set(nameKey, r);
      if (coreKey.length >= 4 && !byCoreName.has(coreKey)) byCoreName.set(coreKey, r);
    }

    let updatedCount = 0;
    let insertedCount = 0;
    const errors: string[] = [];

    for (const item of parsed.data.teachers) {
      const nipKey = (item.nip || '').replace(/\D/g, '');
      const nameKey = item.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const coreKey = normalizeSyncName(item.name);
      const match =
        (nipKey.length >= 8 && byNip.get(nipKey)) ||
        byName.get(nameKey) ||
        (coreKey.length >= 4 ? byCoreName.get(coreKey) : undefined);

      const extraPositions: string[] = item.extraPositions && item.extraPositions.length > 0
        ? Array.from(new Set(item.extraPositions.filter(Boolean)))
        : [
            ...item.wakaRoles,
            ...(item.piketDays.length > 0 ? [`Guru Piket (${item.piketDays.join(', ')})`] : []),
          ];

      const inferredStatus =
        item.employmentStatus ||
        (nipKey.length >= 18 ? (nipKey.slice(12, 14) === '21' ? 'PPPK' : 'PNS') : 'GTT');

      const fullPayload: Record<string, unknown> = {
        full_name: item.name,
        nip: item.nip?.trim() || null,
        employment_status: inferredStatus,
        subject_names: item.subjectNames,
        assigned_classes: item.classNames,
        homeroom_class: item.homeroomClass?.trim() || null,
        extra_positions: extraPositions,
        is_active: true,
      };

      if (match && match.id) {
        let { error: updErr } = await admin.from('teachers').update(fullPayload).eq('id', match.id);
        if (isMissingTeacherExtraColumnError(updErr)) {
          const retry = await admin
            .from('teachers')
            .update({
              full_name: item.name,
              nip: item.nip?.trim() || null,
              employment_status: inferredStatus,
              assigned_classes: item.classNames,
              extra_positions: buildFallbackExtraPositions(
                extraPositions,
                item.homeroomClass || null,
                item.subjectNames,
              ),
              is_active: true,
            })
            .eq('id', match.id);
          updErr = retry.error;
        }
        if (updErr) errors.push(`${item.name}: ${updErr.message}`);
        else updatedCount++;
      } else {
        let { error: insErr } = await admin.from('teachers').insert(fullPayload);
        if (isMissingTeacherExtraColumnError(insErr)) {
          const retry = await admin.from('teachers').insert({
            full_name: item.name,
            nip: item.nip?.trim() || null,
            employment_status: inferredStatus,
            assigned_classes: item.classNames,
            extra_positions: buildFallbackExtraPositions(
              extraPositions,
              item.homeroomClass || null,
              item.subjectNames,
            ),
            is_active: true,
          });
          insErr = retry.error;
        }
        if (insErr) errors.push(`${item.name}: ${insErr.message}`);
        else insertedCount++;
      }
    }

    await writeAuditLog({
      user: req.authUser,
      action: 'SYNC_CURRICULUM_TO_TU',
      entityName: 'teachers',
      detail: { updatedCount, insertedCount, errorsCount: errors.length },
    });

    res.json({
      updatedCount,
      insertedCount,
      errors: errors.slice(0, 5),
      message: `Sinkronisasi ke Database TU selesai: ${insertedCount} guru baru ditambahkan, ${updatedCount} data guru diperbarui.`,
    });
  },
);

// -----------------------------------------------------------------------------
// SUPABASE PERSISTENT STORAGE (CURRICULUM STATE & USER DOCUMENTS)
// Khusus tersinkron otomatis lintas dua email Dedi Sutanto, S.E.
// (d2m.kirana@gmail.com & dedisutanto72@guru.sma.belajar.id)
// -----------------------------------------------------------------------------
app.get('/api/curriculum/state', requireAuth, async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin
    .from('curriculum_workspace_state')
    .select('workspace_key, revision_code, state_json, updated_by_email, updated_at')
    .eq('workspace_key', 'main')
    .maybeSingle();

  if (error) {
    if (isMissingRelationError(error)) {
      res.json({
        found: false,
        migrationMissing: true,
        message: 'Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql) di Supabase untuk mengaktifkan penyimpanan cloud penuh.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  if (!data || !data.state_json) {
    res.json({ found: false, migrationMissing: false, state: null });
    return;
  }

  res.json({
    found: true,
    migrationMissing: false,
    revisionCode: data.revision_code,
    updatedByEmail: data.updated_by_email,
    updatedAt: data.updated_at,
    state: data.state_json,
  });
});

app.put('/api/curriculum/state', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) => ['admin_sekolah', 'waka_kurikulum', 'tata_usaha'].includes(r));
  if (!allowed) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Waka Kurikulum, TU, Admin, atau akun Dedi Sutanto, S.E. yang dapat menyimpan data pembagian tugas ke Supabase.',
    });
    return;
  }

  const schema = z.object({
    state: z.record(z.string(), z.unknown()),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Format data pembagian tugas tidak valid.' });
    return;
  }

  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const revCode = String((parsed.data.state as { revisionCode?: unknown }).revisionCode || '1B');
  const nowIso = new Date().toISOString();

  const { error } = await admin.from('curriculum_workspace_state').upsert({
    workspace_key: 'main',
    owner_group: getOwnerGroup(user.email) || PRIMARY_OWNER_GROUP,
    owner_email: user.email,
    revision_code: revCode,
    state_json: parsed.data.state,
    updated_by: user.id,
    updated_by_email: user.email,
    updated_at: nowIso,
  });

  if (error) {
    if (isMissingRelationError(error)) {
      res.status(409).json({
        error: 'MIGRATION_MISSING',
        message: 'Tabel penyimpanan Supabase belum dibuat. Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql) di Supabase SQL Editor.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  res.json({
    saved: true,
    updatedAt: nowIso,
    updatedByEmail: user.email,
    message: `Seluruh data pembagian tugas & jadwal berhasil disimpan ke Supabase (${user.email}).`,
  });
});

app.get('/api/app-documents', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const docType = typeof req.query.docType === 'string' ? req.query.docType.trim() : '';

  let query = admin
    .from('app_user_documents')
    .select('id, owner_email, owner_group, doc_type, title, class_name, academic_year, content_json, content_text, created_at, updated_at')
    .order('updated_at', { ascending: false })
    .limit(50);

  if (docType) query = query.eq('doc_type', docType);

  if (isPrimaryOwnerEmail(user.email)) {
    query = query.or(
      `owner_group.eq.${PRIMARY_OWNER_GROUP},owner_email.ilike.${PRIMARY_OWNER_EMAILS[0]},owner_email.ilike.${PRIMARY_OWNER_EMAILS[1]}`,
    );
  } else if (!user.roles.includes('admin_sekolah')) {
    query = query.eq('owner_user_id', user.id);
  }

  const { data, error } = await query;
  if (error) {
    if (isMissingRelationError(error)) {
      res.json({ data: [], migrationMissing: true });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  res.json({ data: data || [], migrationMissing: false });
});

app.post('/api/app-documents', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;

  const schema = z.object({
    id: z.string().uuid().optional(),
    docType: z.string().min(2).max(60),
    title: z.string().min(2).max(200),
    className: z.string().max(40).optional().nullable(),
    academicYear: z.string().max(40).optional().nullable(),
    contentJson: z.record(z.string(), z.unknown()).optional(),
    contentText: z.string().optional().nullable(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Data dokumen tidak lengkap.' });
    return;
  }

  const nowIso = new Date().toISOString();
  const payload: Record<string, unknown> = {
    owner_user_id: user.id,
    owner_email: user.email,
    owner_group: getOwnerGroup(user.email),
    doc_type: parsed.data.docType,
    title: parsed.data.title,
    class_name: parsed.data.className || null,
    academic_year: parsed.data.academicYear || null,
    content_json: parsed.data.contentJson || {},
    content_text: parsed.data.contentText || null,
    updated_at: nowIso,
  };

  if (parsed.data.id) {
    payload.id = parsed.data.id;
  }

  const { data, error } = await admin
    .from('app_user_documents')
    .upsert(payload)
    .select('id, owner_email, owner_group, doc_type, title, class_name, academic_year, updated_at')
    .single();

  if (error) {
    if (isMissingRelationError(error)) {
      res.status(409).json({
        error: 'MIGRATION_MISSING',
        message: 'Tabel dokumen Supabase belum dibuat. Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql) di Supabase SQL Editor.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  res.status(201).json({
    document: data,
    message: `"${parsed.data.title}" berhasil disimpan di aplikasi (Supabase) atas nama ${user.fullName}.`,
  });
});

app.delete('/api/app-documents/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const docId = String(req.params.id || '');
  if (!docId) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'ID dokumen tidak valid.' });
    return;
  }

  const { data: existing } = await admin
    .from('app_user_documents')
    .select('id, owner_user_id, owner_email, owner_group')
    .eq('id', docId)
    .maybeSingle();

  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Dokumen tidak ditemukan.' });
    return;
  }

  const canDelete =
    existing.owner_user_id === user.id ||
    String(existing.owner_email || '').toLowerCase() === user.email.toLowerCase() ||
    (isPrimaryOwnerEmail(user.email) && existing.owner_group === PRIMARY_OWNER_GROUP) ||
    user.roles.includes('admin_sekolah');

  if (!canDelete) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Anda tidak memiliki izin menghapus dokumen ini.' });
    return;
  }

  const { error } = await admin.from('app_user_documents').delete().eq('id', docId);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ deleted: true, message: 'Dokumen berhasil dihapus dari Supabase.' });
});

// -----------------------------------------------------------------------------
// KEPANITIAAN UJIAN, BERITA ACARA, ABSENSI TTD SISWA & HASIL UJIAN (SUPABASE)
// Memanfaatkan tabel curriculum_workspace_state (key='exam_committee') dan
// app_user_documents (doc_type='exam_*') dari Migrasi 010.
// -----------------------------------------------------------------------------
app.get('/api/exam-committee/state', async (_req, res) => {
  const cached = getCachedResponse<Record<string, unknown>>('exam_committee_state');
  if (cached) {
    res.json(cached);
    return;
  }
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.json({ found: false, migrationMissing: false, state: null });
    return;
  }
  const { data, error } = await admin
    .from('curriculum_workspace_state')
    .select('state_json, updated_at, updated_by_email')
    .eq('workspace_key', 'exam_committee')
    .maybeSingle();

  if (error) {
    res.json({
      found: false,
      migrationMissing: isMissingRelationError(error),
      state: null,
    });
    return;
  }

  if (!data || !data.state_json) {
    const emptyPayload = { found: false, migrationMissing: false, state: null };
    setCachedResponse('exam_committee_state', emptyPayload, 10_000);
    res.json(emptyPayload);
    return;
  }

  const payload = {
    found: true,
    migrationMissing: false,
    updatedAt: data.updated_at,
    updatedByEmail: data.updated_by_email,
    state: data.state_json,
  };
  setCachedResponse('exam_committee_state', payload, 10_000);
  res.json(payload);
});

app.put('/api/exam-committee/state', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) =>
      ['admin_sekolah', 'waka_kurikulum', 'pengawas_ujian', 'tata_usaha', 'kepala_sekolah', 'guru_mapel'].includes(r),
    );
  if (!allowed) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Anda tidak memiliki akses mengubah data kepanitiaan ujian.',
    });
    return;
  }

  const schema = z.object({
    state: z.record(z.string(), z.unknown()),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Format data kepanitiaan tidak valid.' });
    return;
  }

  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const nowIso = new Date().toISOString();
  const incomingState = parsed.data.state as Record<string, unknown>;
  const existingOfficers =
    incomingState.officers && typeof incomingState.officers === 'object'
      ? (incomingState.officers as Record<string, unknown>)
      : {};
  const ownerGroup = getOwnerGroup(user.email) || PRIMARY_OWNER_GROUP;
  const enrichedState: Record<string, unknown> = {
    ...incomingState,
    savedAsKetuaAt: nowIso,
    officers: {
      ...existingOfficers,
      ketuaUserId: user.id,
      ketuaEmail: user.email,
      ketuaName: String(existingOfficers.ketuaName || user.fullName),
      ketuaNip: String(existingOfficers.ketuaNip || user.nip || '-'),
    },
  };

  const { error } = await admin.from('curriculum_workspace_state').upsert({
    workspace_key: 'exam_committee',
    owner_group: ownerGroup,
    owner_email: user.email,
    revision_code: String(incomingState.semester || 'Ganjil'),
    state_json: enrichedState,
    updated_by: user.id,
    updated_by_email: user.email,
    updated_at: nowIso,
  });

  if (error) {
    if (isMissingRelationError(error)) {
      res.status(409).json({
        error: 'MIGRATION_MISSING',
        message: 'Tabel penyimpanan Supabase belum dibuat. Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql).',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  invalidateCachedResponse('exam_committee_state');
  res.json({
    saved: true,
    updatedAt: nowIso,
    ketuaEmail: user.email,
    ketuaName: String(existingOfficers.ketuaName || user.fullName),
    message: `Data kepanitiaan ujian tersimpan di Supabase atas nama Ketua: ${String(existingOfficers.ketuaName || user.fullName)} (${user.email}).`,
  });
});

// Simpan seluruh data & arsip Ruang Kepanitiaan Ujian secara permanen pada akun pengguna sebagai Ketua
app.post('/api/exam-committee/save-as-ketua', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const schema = z.object({
    state: z.record(z.string(), z.unknown()),
    beritaAcaraCount: z.number().int().min(0).optional(),
    resultCount: z.number().int().min(0).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Format data kepanitiaan tidak valid.' });
    return;
  }

  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const nowIso = new Date().toISOString();
  const ownerGroup = getOwnerGroup(user.email) || PRIMARY_OWNER_GROUP;
  const rawState = parsed.data.state as Record<string, unknown>;
  const existingOfficers =
    rawState.officers && typeof rawState.officers === 'object'
      ? (rawState.officers as Record<string, unknown>)
      : {};

  const ketuaName = String(user.fullName || existingOfficers.ketuaName || user.email);
  const ketuaNip = String(user.nip || existingOfficers.ketuaNip || '-');
  const examTitle = String(rawState.examTitle || 'Asesmen Sumatif Akhir Semester');
  const semester = String(rawState.semester || 'Ganjil');
  const academicYear = String(rawState.academicYear || '2026/2027');

  const finalState: Record<string, unknown> = {
    ...rawState,
    savedAsKetuaAt: nowIso,
    officers: {
      ...existingOfficers,
      ketuaUserId: user.id,
      ketuaEmail: user.email,
      ketuaName,
      ketuaNip,
    },
  };

  // 1) Simpan workspace utama kepanitiaan ujian atas nama Ketua
  const { error: wsErr } = await admin.from('curriculum_workspace_state').upsert({
    workspace_key: 'exam_committee',
    owner_group: ownerGroup,
    owner_email: user.email,
    revision_code: semester,
    state_json: finalState,
    updated_by: user.id,
    updated_by_email: user.email,
    updated_at: nowIso,
  });

  if (wsErr) {
    if (isMissingRelationError(wsErr)) {
      res.status(409).json({
        error: 'MIGRATION_MISSING',
        message: 'Tabel penyimpanan Supabase belum dibuat. Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql).',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: wsErr.message });
    return;
  }
  invalidateCachedResponse('exam_committee_state');

  // 2) Simpan arsip resmi di app_user_documents pada akun pengguna sebagai Ketua
  const archiveTitle = `Arsip Kepanitiaan Ujian (Ketua: ${ketuaName}) — ${semester} ${academicYear}`;
  const { data: existingArchive } = await admin
    .from('app_user_documents')
    .select('id')
    .eq('doc_type', 'exam_ketua_archive')
    .eq('owner_email', user.email)
    .eq('academic_year', academicYear)
    .maybeSingle();

  const archivePayload = {
    owner_user_id: user.id,
    owner_email: user.email,
    owner_group: ownerGroup,
    doc_type: 'exam_ketua_archive',
    title: archiveTitle,
    class_name: 'SEMUA',
    academic_year: academicYear,
    content_json: {
      role: 'Ketua Panitia Ujian',
      ketuaUserId: user.id,
      ketuaEmail: user.email,
      ketuaName,
      ketuaNip,
      examTitle,
      semester,
      academicYear,
      beritaAcaraCount: parsed.data.beritaAcaraCount ?? 0,
      resultCount: parsed.data.resultCount ?? 0,
      state: finalState,
      savedAt: nowIso,
    },
    updated_at: nowIso,
  };

  if (existingArchive?.id) {
    await admin.from('app_user_documents').update(archivePayload).eq('id', existingArchive.id);
  } else {
    await admin.from('app_user_documents').insert(archivePayload);
  }

  res.json({
    saved: true,
    savedAt: nowIso,
    ketuaName,
    ketuaNip,
    ketuaEmail: user.email,
    state: finalState,
    message: `Seluruh data Ruang Kepanitiaan Ujian berhasil disimpan pada akun ${ketuaName} (${user.email}) sebagai Ketua.`,
  });
});

app.get('/api/exam-committee/students-roster', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const isStaff =
    isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== 'murid');
  if (!isStaff) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya guru, panitia ujian, dan staf sekolah yang dapat menarik daftar seluruh siswa.',
    });
    return;
  }

  const admin = requireSupabaseAdmin(res);
  if (!admin) return;

  const classFilter = typeof req.query.className === 'string' ? req.query.className.trim() : '';
  const allRows: Array<{ id: string; full_name: string; class_name: string; nisn?: string | null }> = [];
  const pageSize = 1000;
  let from = 0;

  while (from < 10000) {
    const { data, error } = await admin
      .from('students')
      .select('id, full_name, class_name, nisn')
      .is('deleted_at', null)
      .order('class_name', { ascending: true })
      .order('full_name', { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }

    const batch = (data || []) as Array<{ id: string; full_name: string; class_name: string; nisn?: string | null }>;
    allRows.push(...batch);
    if (batch.length < pageSize) break;
    from += pageSize;
  }

  const sortedAll = [...allRows].sort((a, b) => {
    const cDiff = compareClassNames(String(a.class_name || ''), String(b.class_name || ''));
    if (cDiff !== 0) return cDiff;
    return String(a.full_name || '').localeCompare(String(b.full_name || ''), 'id');
  });

  const classCountMap = new Map<string, { name: string; count: number }>();
  for (const row of sortedAll) {
    const rawName = String(row.class_name || '').trim();
    if (!rawName) continue;
    const key = canonicalClassKey(rawName);
    const existing = classCountMap.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      classCountMap.set(key, { name: key, count: 1 });
    }
  }

  const availableClasses = Array.from(classCountMap.values()).sort((a, b) =>
    compareClassNames(a.name, b.name),
  );

  const filtered = classFilter
    ? sortedAll.filter(
        (r) => canonicalClassKey(String(r.class_name || '')) === canonicalClassKey(classFilter),
      )
    : sortedAll;

  res.json({
    data: filtered,
    availableClasses,
    totalActive: sortedAll.length,
  });
});

app.get('/api/exam-committee/submissions', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const docType = typeof req.query.docType === 'string' ? req.query.docType.trim() : '';

  let query = admin
    .from('app_user_documents')
    .select('id, owner_email, doc_type, title, class_name, academic_year, content_json, updated_at')
    .order('updated_at', { ascending: false })
    .limit(300);

  if (docType) {
    query = query.eq('doc_type', docType);
  } else {
    query = query.in('doc_type', ['exam_berita_acara', 'exam_student_checkin', 'exam_result_record']);
  }

  const { data, error } = await query;
  if (error) {
    if (isMissingRelationError(error)) {
      res.json({ beritaAcara: [], checkins: [], results: [], migrationMissing: true });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  const rows = data || [];
  const beritaAcara = rows
    .filter((r) => r.doc_type === 'exam_berita_acara')
    .map((r) => ({ id: r.id, ...((r.content_json as Record<string, unknown>) || {}), updatedAt: r.updated_at }));
  const checkins = rows
    .filter((r) => r.doc_type === 'exam_student_checkin')
    .map((r) => ({ id: r.id, ...((r.content_json as Record<string, unknown>) || {}), updatedAt: r.updated_at }));
  const results = rows
    .filter((r) => r.doc_type === 'exam_result_record')
    .map((r) => ({ id: r.id, ...((r.content_json as Record<string, unknown>) || {}), updatedAt: r.updated_at }));

  res.json({ beritaAcara, checkins, results, migrationMissing: false });
});

app.post('/api/exam-committee/berita-acara', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;

  const schema = z.object({
    record: z.record(z.string(), z.unknown()),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Data Berita Acara tidak valid.' });
    return;
  }

  const rec = parsed.data.record as Record<string, unknown>;
  const className = String(rec.className || '');
  const subjectName = String(rec.subjectName || '');
  const academicYear = String(rec.academicYear || '');
  const nowIso = new Date().toISOString();

  const { data, error } = await admin
    .from('app_user_documents')
    .insert({
      owner_user_id: user.id,
      owner_email: user.email,
      owner_group: getOwnerGroup(user.email) || PRIMARY_OWNER_GROUP,
      doc_type: 'exam_berita_acara',
      title: `Berita Acara & Absensi — ${className} · ${subjectName}`,
      class_name: className || null,
      academic_year: academicYear || null,
      content_json: rec,
      updated_at: nowIso,
    })
    .select('id, title, updated_at')
    .single();

  if (error) {
    if (isMissingRelationError(error)) {
      res.status(409).json({
        error: 'MIGRATION_MISSING',
        message: 'Tabel dokumen Supabase belum dibuat. Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql).',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  res.status(201).json({
    id: data.id,
    updatedAt: data.updated_at,
    message: 'Berita Acara dan Absensi ujian berhasil dikirim ke Kepanitiaan Ujian & tersimpan di Supabase.',
  });
});

// Portal Ujian Siswa: kirim kehadiran + foto tanda tangan siswa ke Absensi Pengawas & Ketua
app.post('/api/exam-committee/student-checkin', async (req, res) => {
  const schema = z.object({
    className: z.string().min(1).max(30),
    subjectName: z.string().min(1).max(120),
    subjectCode: z.string().max(10).optional(),
    semester: z.enum(['Ganjil', 'Genap']).default('Ganjil'),
    examNumber: z.string().min(1).max(50),
    studentName: z.string().min(2).max(120),
    tokenUsed: z.string().max(20).optional(),
    roomCode: z.string().max(30).optional(),
    scheduleId: z.string().max(120).optional(),
    signatureDataUrl: z.string().max(800_000).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Lengkapi data peserta dan tanda tangan terlebih dahulu.' });
    return;
  }

  const nowIso = new Date().toISOString();
  const payload = {
    ...parsed.data,
    status: 'Hadir',
    checkedInAt: nowIso,
  };

  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(201).json({
      id: `local-${Date.now()}`,
      record: payload,
      persistedRemote: false,
      message: 'Kehadiran dan tanda tangan siswa tercatat untuk Absensi Pengawas.',
    });
    return;
  }

  const { data: activeCommittee } = await admin
    .from('curriculum_workspace_state')
    .select('owner_email, owner_group')
    .eq('workspace_key', 'exam_committee')
    .maybeSingle();

  const targetOwnerEmail = String(activeCommittee?.owner_email || PRIMARY_OWNER_EMAILS[0]);
  const targetOwnerGroup = String(activeCommittee?.owner_group || PRIMARY_OWNER_GROUP);

  const { data, error } = await admin
    .from('app_user_documents')
    .insert({
      owner_user_id: null,
      owner_email: targetOwnerEmail,
      owner_group: targetOwnerGroup,
      doc_type: 'exam_student_checkin',
      title: `Absensi ${parsed.data.className} — ${parsed.data.studentName} (${parsed.data.subjectName})`,
      class_name: parsed.data.className,
      academic_year: '2026/2027',
      content_json: payload,
      updated_at: nowIso,
    })
    .select('id')
    .single();

  if (error) {
    res.status(201).json({
      id: `local-${Date.now()}`,
      record: payload,
      persistedRemote: false,
      message: 'Kehadiran dan tanda tangan siswa tercatat di perangkat (jalankan Migrasi 010 untuk sinkron Supabase).',
    });
    return;
  }

  res.status(201).json({
    id: data.id,
    record: { id: data.id, ...payload },
    persistedRemote: true,
    message: `Kehadiran & foto tanda tangan ${parsed.data.studentName} otomatis dikirim ke Pengawas dan Ketua Panitia Ujian.`,
  });
});

// Kirim hasil ujian siswa otomatis ke Guru Mapel & arsip Ketua Panitia Ujian
app.post('/api/exam-committee/result', async (req, res) => {
  const schema = z.object({
    examNumber: z.string().min(1).max(50),
    studentName: z.string().min(2).max(120),
    className: z.string().min(1).max(30),
    subjectCode: z.string().max(10).optional(),
    subjectName: z.string().min(1).max(120),
    teacherCode: z.number().int().optional(),
    teacherName: z.string().max(120).optional(),
    semester: z.enum(['Ganjil', 'Genap']).default('Ganjil'),
    academicYear: z.string().max(30).default('2026/2027'),
    score: z.number().min(0).max(100),
    correctCount: z.number().int().min(0).optional(),
    totalQuestions: z.number().int().min(1).optional(),
    scheduleId: z.string().max(120).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Data hasil ujian tidak valid.' });
    return;
  }

  const nowIso = new Date().toISOString();
  const payload = {
    ...parsed.data,
    teacherName: parsed.data.teacherName || 'Guru Mata Pelajaran',
    submittedAt: nowIso,
  };

  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(201).json({
      id: `res-${Date.now()}`,
      record: payload,
      persistedRemote: false,
      message: 'Hasil ujian tersimpan lokal untuk Guru Mapel & Ketua Panitia.',
    });
    return;
  }

  const { data: activeCommitteeRes } = await admin
    .from('curriculum_workspace_state')
    .select('owner_email, owner_group')
    .eq('workspace_key', 'exam_committee')
    .maybeSingle();

  const targetResOwnerEmail = String(activeCommitteeRes?.owner_email || PRIMARY_OWNER_EMAILS[0]);
  const targetResOwnerGroup = String(activeCommitteeRes?.owner_group || PRIMARY_OWNER_GROUP);

  const { data, error } = await admin
    .from('app_user_documents')
    .insert({
      owner_user_id: null,
      owner_email: targetResOwnerEmail,
      owner_group: targetResOwnerGroup,
      doc_type: 'exam_result_record',
      title: `Nilai ${parsed.data.subjectName} — ${parsed.data.studentName} (${parsed.data.className})`,
      class_name: parsed.data.className,
      academic_year: parsed.data.academicYear,
      content_json: payload,
      updated_at: nowIso,
    })
    .select('id')
    .single();

  if (error) {
    res.status(201).json({
      id: `res-${Date.now()}`,
      record: payload,
      persistedRemote: false,
      message: 'Hasil ujian tersimpan lokal (jalankan Migrasi 010 untuk sinkron Supabase).',
    });
    return;
  }

  res.status(201).json({
    id: data.id,
    record: { id: data.id, ...payload },
    persistedRemote: true,
    message: `Nilai ujian otomatis terkirim ke arsip Guru Mapel (${payload.teacherName}) dan Ketua Panitia Ujian.`,
  });
});

// -----------------------------------------------------------------------------
// BANK SOAL — SATU SUMBER TUNGGAL (`bank_soal`)
// Mengutamakan tabel public.bank_soal, public.bank_soal_attempts, dan
// public.bank_soal_submissions (Migrasi 013). Bila Migrasi 013 belum dijalankan,
// otomatis fallback ke curriculum_workspace_state ('bank_soal') dan
// app_user_documents tanpa duplikasi.
// Kunci jawaban TIDAK PERNAH dikirim ke browser siswa sebelum submit.
// -----------------------------------------------------------------------------
interface ServerBankSoalStatement {
  id: string;
  text: string;
  isTrue?: boolean;
}

interface ServerBankSoalQuestion {
  id: string;
  subjectName: string;
  type: 'PG' | 'Uraian';
  questionFormat?: 'PG' | 'PG_KOMPLEKS' | 'PG_KATEGORI' | 'Uraian';
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
  topic: string;
  tpCode?: string;
  semesterTag?: 'Ganjil' | 'Genap' | 'Semua';
  sourceScope?: 'buku' | 'nasional' | 'tka';
  cognitiveLevel?: 'Pemahaman' | 'Aplikasi' | 'Penalaran';
  questionText: string;
  options?: Array<{ key: 'A' | 'B' | 'C' | 'D' | 'E'; text: string }>;
  correctAnswer?: 'A' | 'B' | 'C' | 'D' | 'E';
  correctAnswers?: Array<'A' | 'B' | 'C' | 'D' | 'E'>;
  statements?: ServerBankSoalStatement[];
  explanation?: string;
  rubric?: string;
  modelAnswer?: string;
  isAiGenerated?: boolean;
}

interface ServerBankSoalPacket {
  id: string;
  title: string;
  subjectName: string;
  presetId: string;
  presetLabel: string;
  status?: 'draft' | 'published';
  gradeLevel: string;
  targetClass: string;
  targetClasses?: string[];
  semester: 'Ganjil' | 'Genap';
  academicYear: string;
  bookId: string;
  bookTitle: string;
  bookChapterLabel: string;
  bookGradeLevel?: string;
  bookSemester?: string;
  durationMinutes: number;
  kktp: number;
  instructions: string;
  showExplanationAfterSubmit: boolean;
  requiresToken?: boolean;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
  updatedAt?: string;
  questions: ServerBankSoalQuestion[];
}

interface ServerBankSoalAttempt {
  id: string;
  packetId: string;
  studentKey: string;
  studentName: string;
  className: string;
  nisn?: string;
  examNumber?: string;
  remainingSeconds: number;
  totalSeconds: number;
  status: 'in_progress' | 'paused' | 'submitted' | 'unlocked';
  pgAnswers: Record<string, string>;
  uraianAnswers: Record<string, string>;
  complexAnswers: Record<string, string[]>;
  kategoriAnswers: Record<string, Record<string, boolean>>;
  flaggedIds: Record<string, boolean>;
  pausedAt?: string;
  lastSavedAt: string;
}

const memoryBankSoalFallback: {
  packets: ServerBankSoalPacket[];
  attempts: Map<string, ServerBankSoalAttempt>;
  submissions: Array<Record<string, unknown>>;
} = {
  packets: [],
  attempts: new Map(),
  submissions: [],
};

function buildServerStudentKey(params: {
  className: string;
  studentName: string;
  nisn?: string;
  examNumber?: string;
  studentKey?: string;
}): string {
  if (params.studentKey && params.studentKey.trim()) return params.studentKey.trim().toLowerCase();
  const no = String(params.examNumber || params.nisn || '').trim().toLowerCase().replace(/\s+/g, '');
  if (no) return `id:${no}`;
  const cls = String(params.className || '').trim().toLowerCase().replace(/\s+/g, '');
  const name = String(params.studentName || '').trim().toLowerCase().replace(/\s+/g, ' ');
  return `name:${cls}:${name}`;
}

function mapDbRowToBankSoalPacket(row: Record<string, unknown>): ServerBankSoalPacket {
  return {
    id: String(row.id || ''),
    title: String(row.title || ''),
    subjectName: String(row.subject_name || ''),
    presetId: String(row.preset_id || 'kuis'),
    presetLabel: String(row.preset_label || 'Quiz'),
    status: row.status === 'published' ? 'published' : 'draft',
    gradeLevel: String(row.grade_level || 'X'),
    targetClass: String(row.target_class || 'Semua Kelas'),
    targetClasses: Array.isArray(row.target_classes) ? (row.target_classes as string[]) : undefined,
    semester: row.semester === 'Genap' ? 'Genap' : 'Ganjil',
    academicYear: String(row.academic_year || '2026/2027'),
    bookId: String(row.book_id || ''),
    bookTitle: String(row.book_title || ''),
    bookChapterLabel: String(row.book_chapter_label || 'Bab 1'),
    bookGradeLevel: row.book_grade_level ? String(row.book_grade_level) : undefined,
    bookSemester: row.book_semester ? String(row.book_semester) : undefined,
    durationMinutes: Number(row.duration_minutes || 15),
    kktp: Number(row.kktp || 75),
    instructions: String(row.instructions || ''),
    showExplanationAfterSubmit: row.show_explanation_after_submit !== false,
    requiresToken: Boolean(row.requires_token || isTokenProtectedExamPreset(String(row.preset_id || ''))),
    publishedByName: String(row.published_by_name || row.created_by_name || 'Guru'),
    publishedByEmail: row.published_by_email ? String(row.published_by_email) : row.created_by_email ? String(row.created_by_email) : undefined,
    publishedAt: String(row.published_at || ''),
    updatedAt: String(row.updated_at || new Date().toISOString()),
    questions: Array.isArray(row.questions_json) ? (row.questions_json as ServerBankSoalQuestion[]) : [],
  };
}

async function readAllBankSoalPackets(): Promise<ServerBankSoalPacket[]> {
  const cached = getCachedResponse<ServerBankSoalPacket[]>('bank_soal_single_source');
  if (cached) return cached;

  const admin = createSupabaseAdminClient();
  if (!admin) return memoryBankSoalFallback.packets;

  // 1) Utamakan tabel tunggal public.bank_soal (Migrasi 013)
  try {
    const { data, error } = await admin
      .from('bank_soal')
      .select('*')
      .order('updated_at', { ascending: false })
      .limit(300);
    if (!error && Array.isArray(data)) {
      const packets = data.map((row) => mapDbRowToBankSoalPacket(row as Record<string, unknown>));
      if (packets.length > 0) {
        setCachedResponse('bank_soal_single_source', packets, 8_000);
        return packets;
      }
    }
  } catch {
    // Fallback ke workspace_state sebelum Migrasi 013 dijalankan
  }

  // 2) Fallback satu key curriculum_workspace_state ('bank_soal', migrasi otomatis dari 'bank_soal_published')
  for (const key of ['bank_soal', 'bank_soal_published']) {
    const { data, error } = await admin
      .from('curriculum_workspace_state')
      .select('state_json')
      .eq('workspace_key', key)
      .maybeSingle();
    if (!error && data?.state_json) {
      const stateJson = data.state_json as { packets?: ServerBankSoalPacket[] };
      const packets = (Array.isArray(stateJson.packets) ? stateJson.packets : []).map((p) => ({
        ...p,
        status: (p.status || 'published') as 'draft' | 'published',
        bookId: p.bookId || `legacy-${p.subjectName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        bookTitle: p.bookTitle || `Buku Bacaan ${p.subjectName}`,
        bookChapterLabel: p.bookChapterLabel || 'Bab 1',
        requiresToken: isTokenProtectedExamPreset(p.presetId),
      }));
      setCachedResponse('bank_soal_single_source', packets, 8_000);
      return packets;
    }
  }

  return memoryBankSoalFallback.packets;
}

async function readPublishedBankSoalPackets(): Promise<ServerBankSoalPacket[]> {
  const all = await readAllBankSoalPackets();
  return all.filter((p) => (p.status || 'published') === 'published');
}

async function upsertSingleBankSoalPacket(
  packet: ServerBankSoalPacket,
  actor: { id?: string; email?: string; fullName?: string },
): Promise<{ persistedRemote: boolean; storageSource: 'bank_soal_table' | 'workspace_bank_soal' | 'memory'; errorMessage?: string }> {
  const normalized: ServerBankSoalPacket = {
    ...packet,
    status: packet.status === 'published' ? 'published' : 'draft',
    requiresToken: isTokenProtectedExamPreset(packet.presetId),
    updatedAt: new Date().toISOString(),
  };
  memoryBankSoalFallback.packets = [
    normalized,
    ...memoryBankSoalFallback.packets.filter((p) => p.id !== normalized.id),
  ].slice(0, 300);
  invalidateCachedResponse('bank_soal_single_source');

  const admin = createSupabaseAdminClient();
  if (!admin) return { persistedRemote: false, storageSource: 'memory', errorMessage: 'Supabase belum dikonfigurasi.' };

  // 1) Utamakan public.bank_soal (Migrasi 013)
  try {
    const { error } = await admin.from('bank_soal').upsert(
      {
        id: normalized.id,
        title: normalized.title,
        subject_name: normalized.subjectName,
        preset_id: normalized.presetId,
        preset_label: normalized.presetLabel,
        status: normalized.status,
        grade_level: normalized.gradeLevel,
        target_class: normalized.targetClass,
        target_classes: normalized.targetClasses || [],
        semester: normalized.semester,
        academic_year: normalized.academicYear,
        book_id: normalized.bookId,
        book_title: normalized.bookTitle,
        book_chapter_label: normalized.bookChapterLabel,
        book_grade_level: normalized.bookGradeLevel || normalized.gradeLevel,
        book_semester: normalized.bookSemester || normalized.semester,
        duration_minutes: normalized.durationMinutes,
        kktp: normalized.kktp,
        instructions: normalized.instructions,
        show_explanation_after_submit: normalized.showExplanationAfterSubmit,
        requires_token: normalized.requiresToken,
        questions_json: normalized.questions,
        created_by_name: normalized.publishedByName || actor.fullName || 'Guru',
        created_by_email: actor.email || normalized.publishedByEmail || null,
        published_by_name: normalized.status === 'published' ? normalized.publishedByName || actor.fullName || 'Guru' : null,
        published_by_email: normalized.status === 'published' ? actor.email || normalized.publishedByEmail || null : null,
        published_at: normalized.status === 'published' ? normalized.publishedAt || normalized.updatedAt : null,
        updated_at: normalized.updatedAt,
      },
      { onConflict: 'id' },
    );
    if (!error) {
      return { persistedRemote: true, storageSource: 'bank_soal_table' };
    }
  } catch {
    // fallback ke workspace_state
  }

  // 2) Fallback curriculum_workspace_state ('bank_soal')
  const current = await readAllBankSoalPackets();
  const updated = [normalized, ...current.filter((p) => p.id !== normalized.id)].slice(0, 300);
  const nowIso = new Date().toISOString();
  const { error } = await admin.from('curriculum_workspace_state').upsert(
    {
      workspace_key: 'bank_soal',
      owner_email: actor.email || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `BS-${Date.now()}`,
      state_json: { packets: updated, updatedAt: nowIso },
      updated_by_email: actor.email || null,
      updated_at: nowIso,
    },
    { onConflict: 'workspace_key' },
  );
  if (error) return { persistedRemote: false, storageSource: 'memory', errorMessage: error.message };
  return { persistedRemote: true, storageSource: 'workspace_bank_soal' };
}

async function removeBankSoalPacketById(
  targetId: string,
  actor: { email?: string },
): Promise<boolean> {
  memoryBankSoalFallback.packets = memoryBankSoalFallback.packets.filter((p) => p.id !== targetId);
  invalidateCachedResponse('bank_soal_single_source');

  const admin = createSupabaseAdminClient();
  if (!admin) return true;

  try {
    const { error } = await admin.from('bank_soal').delete().eq('id', targetId);
    if (!error) return true;
  } catch {
    // fallback
  }

  const current = await readAllBankSoalPackets();
  const updated = current.filter((p) => p.id !== targetId);
  await admin.from('curriculum_workspace_state').upsert(
    {
      workspace_key: 'bank_soal',
      owner_email: actor.email || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `BS-${Date.now()}`,
      state_json: { packets: updated, updatedAt: new Date().toISOString() },
      updated_by_email: actor.email || null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'workspace_key' },
  );
  return true;
}

function stripBankSoalKeys(packet: ServerBankSoalPacket, options?: { hideQuestions?: boolean }) {
  const pgCount = packet.questions.filter((q) => q.type === 'PG').length;
  const uraianCount = packet.questions.filter((q) => q.type === 'Uraian').length;
  const requiresToken = isTokenProtectedExamPreset(packet.presetId);
  const omitQuestions = Boolean(options?.hideQuestions && requiresToken);
  return {
    id: packet.id,
    title: packet.title,
    subjectName: packet.subjectName,
    presetId: packet.presetId,
    presetLabel: packet.presetLabel,
    status: packet.status || 'published',
    gradeLevel: packet.gradeLevel,
    targetClass: packet.targetClass,
    targetClasses: packet.targetClasses,
    semester: packet.semester,
    academicYear: packet.academicYear,
    bookId: packet.bookId,
    bookTitle: packet.bookTitle,
    bookChapterLabel: packet.bookChapterLabel,
    bookGradeLevel: packet.bookGradeLevel,
    bookSemester: packet.bookSemester,
    durationMinutes: packet.durationMinutes,
    kktp: packet.kktp,
    instructions: packet.instructions,
    showExplanationAfterSubmit: packet.showExplanationAfterSubmit,
    publishedByName: packet.publishedByName,
    publishedAt: packet.publishedAt,
    updatedAt: packet.updatedAt,
    questionCount: packet.questions.length,
    pgCount,
    uraianCount,
    requiresToken,
    questions: omitQuestions
      ? []
      : packet.questions.map((q) => ({
          id: q.id,
          subjectName: q.subjectName,
          type: q.type,
          questionFormat: q.questionFormat || (q.type === 'Uraian' ? 'Uraian' : 'PG'),
          difficulty: q.difficulty,
          topic: q.topic,
          tpCode: q.tpCode,
          sourceScope: q.sourceScope,
          cognitiveLevel: q.cognitiveLevel,
          questionText: q.questionText,
          options: q.options,
          statements: q.statements?.map((st) => ({ id: st.id, text: st.text })),
        })),
  };
}

async function readAttemptFromStore(packetId: string, studentKey: string): Promise<ServerBankSoalAttempt | null> {
  const mapKey = `${packetId}__${studentKey}`;
  const mem = memoryBankSoalFallback.attempts.get(mapKey);
  if (mem && (mem.status === 'in_progress' || mem.status === 'paused')) return mem;

  const admin = createSupabaseAdminClient();
  if (!admin) return null;

  try {
    const { data, error } = await admin
      .from('bank_soal_attempts')
      .select('*')
      .eq('packet_id', packetId)
      .eq('student_key', studentKey)
      .in('status', ['in_progress', 'paused'])
      .maybeSingle();
    if (!error && data) {
      return {
        id: String(data.id),
        packetId: String(data.packet_id),
        studentKey: String(data.student_key),
        studentName: String(data.student_name),
        className: String(data.class_name),
        nisn: data.nisn ? String(data.nisn) : undefined,
        examNumber: data.exam_number ? String(data.exam_number) : undefined,
        remainingSeconds: Number(data.remaining_seconds || 0),
        totalSeconds: Number(data.total_seconds || 0),
        status: data.status === 'paused' ? 'paused' : 'in_progress',
        pgAnswers: (data.pg_answers || {}) as Record<string, string>,
        uraianAnswers: (data.uraian_answers || {}) as Record<string, string>,
        complexAnswers: (data.complex_answers || {}) as Record<string, string[]>,
        kategoriAnswers: (data.kategori_answers || {}) as Record<string, Record<string, boolean>>,
        flaggedIds: (data.flagged_ids || {}) as Record<string, boolean>,
        pausedAt: data.paused_at ? String(data.paused_at) : undefined,
        lastSavedAt: String(data.last_saved_at || new Date().toISOString()),
      };
    }
  } catch {
    // fallback ke memory
  }
  return mem && (mem.status === 'in_progress' || mem.status === 'paused') ? mem : null;
}

async function saveAttemptToStore(attempt: ServerBankSoalAttempt): Promise<void> {
  const mapKey = `${attempt.packetId}__${attempt.studentKey}`;
  memoryBankSoalFallback.attempts.set(mapKey, attempt);

  const admin = createSupabaseAdminClient();
  if (!admin) return;
  try {
    await admin.from('bank_soal_attempts').upsert(
      {
        id: attempt.id || `att-${attempt.packetId}-${attempt.studentKey}`.slice(0, 180),
        packet_id: attempt.packetId,
        student_key: attempt.studentKey,
        student_name: attempt.studentName,
        class_name: attempt.className,
        nisn: attempt.nisn || null,
        exam_number: attempt.examNumber || null,
        remaining_seconds: Math.max(0, Math.round(attempt.remainingSeconds)),
        total_seconds: Math.max(0, Math.round(attempt.totalSeconds)),
        status: attempt.status,
        pg_answers: attempt.pgAnswers,
        uraian_answers: attempt.uraianAnswers,
        complex_answers: attempt.complexAnswers,
        kategori_answers: attempt.kategoriAnswers,
        flagged_ids: attempt.flaggedIds,
        paused_at: attempt.status === 'paused' ? attempt.pausedAt || attempt.lastSavedAt : null,
        last_saved_at: attempt.lastSavedAt,
      },
      { onConflict: 'packet_id,student_key' },
    );
  } catch {
    // fallback tetap aman di memory & localStorage murid
  }
}

async function readAllSubmissionsRaw(): Promise<Array<Record<string, unknown>>> {
  const admin = createSupabaseAdminClient();
  if (admin) {
    // 1) Utamakan public.bank_soal_submissions (Migrasi 013)
    try {
      const { data, error } = await admin
        .from('bank_soal_submissions')
        .select('*')
        .order('submitted_at', { ascending: false })
        .limit(500);
      if (!error && Array.isArray(data) && data.length > 0) {
        return data.map((row) => {
          const content = (row.content_json || {}) as Record<string, unknown>;
          return {
            ...content,
            id: String(row.id),
            packetId: String(row.packet_id),
            studentKey: String(row.student_key),
            isLocked: row.is_locked !== false,
            unlockedAt: row.unlocked_at || undefined,
            unlockedByName: row.unlocked_by_name || undefined,
            deliveryStatus: {
              sentToTeacher: row.sent_to_teacher !== false,
              savedTeacherDevice: true,
              sentToCommittee: Boolean(row.sent_to_committee),
              savedCommitteeDevice: Boolean(row.sent_to_committee),
              savedKetuaDrive: Boolean(row.drive_synced),
              driveFileUrl: row.drive_file_url || undefined,
              driveSyncedAt: row.drive_synced_at || undefined,
            },
          };
        });
      }
    } catch {
      // fallback ke app_user_documents
    }

    try {
      const { data, error } = await admin
        .from('app_user_documents')
        .select('id, content_json, updated_at')
        .eq('doc_type', 'bank_soal_submission')
        .order('updated_at', { ascending: false })
        .limit(500);
      if (!error && Array.isArray(data)) {
        return data.map((d) => {
          const payload = (d.content_json || {}) as Record<string, unknown>;
          return {
            ...payload,
            id: String(d.id),
            isLocked: payload.isLocked !== false,
          };
        });
      }
    } catch {
      // fallback
    }
  }
  return memoryBankSoalFallback.submissions;
}

async function hasActiveSubmissionLock(params: {
  packetId: string;
  className: string;
  examNumber?: string;
  nisn?: string;
  studentName: string;
  studentKey?: string;
}): Promise<{ isLocked: boolean; submission?: Record<string, unknown> }> {
  const sKey = buildServerStudentKey(params);
  const normNo = String(params.examNumber || params.nisn || '').trim().toLowerCase().replace(/\s+/g, '');
  const normCls = params.className.trim().toLowerCase();
  const normName = params.studentName.trim().toLowerCase().replace(/\s+/g, ' ');

  const allSubs = await readAllSubmissionsRaw();
  const match = allSubs.find((rec) => {
    if (String(rec.packetId || '') !== params.packetId) return false;
    if (rec.isLocked === false) return false;
    const recKey = String(rec.studentKey || '').trim().toLowerCase();
    if (sKey && recKey && recKey === sKey) return true;
    const recNo = String(rec.nisn || rec.examNumber || '').trim().toLowerCase().replace(/\s+/g, '');
    if (normNo && recNo && normNo === recNo) return true;
    const recCls = String(rec.className || '').trim().toLowerCase();
    const recName = String(rec.studentName || '').trim().toLowerCase().replace(/\s+/g, ' ');
    return Boolean(normCls && normName && recCls === normCls && recName === normName);
  });

  if (match) {
    return { isLocked: true, submission: match };
  }
  return { isLocked: false };
}

function isStaffUser(user?: AuthenticatedUser | null): boolean {
  if (!user) return false;
  return isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== 'murid');
}

// 1) GET /api/bank-soal (Guru/Admin — SELURUH paket draf & dipublikasikan lengkap kunci)
app.get('/api/bank-soal', requireAuth, async (req, res) => {
  if (!isStaffUser(req.authUser)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya guru/staf yang dapat membuka seluruh koleksi bank_soal beserta kunci jawaban.',
    });
    return;
  }
  const subject = String(req.query.subject || '').trim();
  const gradeLevel = String(req.query.gradeLevel || '').trim();
  const semester = String(req.query.semester || '').trim();
  const presetId = String(req.query.presetId || '').trim();

  let list = await readAllBankSoalPackets();
  if (subject) list = list.filter((p) => p.subjectName === subject);
  if (gradeLevel && gradeLevel !== 'Semua') {
    list = list.filter((p) => p.gradeLevel === gradeLevel || p.gradeLevel === 'Semua');
  }
  if (semester && semester !== 'Semua') list = list.filter((p) => p.semester === semester);
  if (presetId) list = list.filter((p) => p.presetId === presetId);

  res.json({ data: list, collection: 'bank_soal' });
});

// 2) GET /api/bank-soal/published (Murid — HANYA status 'published', kunci dibuang, soal UTS/UAS disembunyikan sampai token valid)
app.get('/api/bank-soal/published', async (req, res) => {
  const subject = String(req.query.subject || '').trim();
  const className = String(req.query.className || '').trim();
  const presetId = String(req.query.presetId || '').trim();

  let list = await readPublishedBankSoalPackets();
  if (subject) list = list.filter((p) => p.subjectName === subject);
  if (className && className !== 'Semua Kelas') {
    list = list.filter((p) => packetTargetsClass(p, className));
  }
  if (presetId) list = list.filter((p) => p.presetId === presetId);

  res.json({
    data: list.map((p) => stripBankSoalKeys(p, { hideQuestions: true })),
    collection: 'bank_soal',
  });
});

// 3) Daftar metadata Ujian Semester Ganjil/Genap (tanpa butir soal)
app.get('/api/ujian-semester/packets', async (req, res) => {
  const className = String(req.query.className || '').trim();
  const semester = String(req.query.semester || '').trim();

  let list = (await readPublishedBankSoalPackets()).filter((p) => isSemesterExamPreset(p.presetId));
  if (semester === 'Ganjil' || semester === 'Genap') {
    list = list.filter((p) => p.semester === semester);
  }
  if (className && className !== 'Semua Kelas') {
    list = list.filter((p) => packetTargetsClass(p, className));
  }
  res.json({ data: list.map((p) => stripBankSoalKeys(p, { hideQuestions: true })) });
});

// Shared helper verifikasi token 6 digit untuk UTS, UAS Ganjil, dan UAS Genap
async function handleVerifyTokenEntry(
  req: express.Request,
  res: express.Response,
  options: { semesterOnly: boolean },
): Promise<void> {
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown')
    .split(',')[0]
    .trim();
  const nowMs = Date.now();
  const tracker = examVerifyAttemptTracker.get(ip);
  if (tracker && tracker.resetAt > nowMs && tracker.count >= 25) {
    res.status(429).json({
      error: 'TOO_MANY_ATTEMPTS',
      message: 'Terlalu banyak percobaan token yang salah. Tunggu beberapa menit lalu minta token terbaru dari Pengawas.',
    });
    return;
  }

  const schema = z.object({
    packetId: z.string().min(1).max(180),
    studentName: z.string().trim().min(2, 'Nama lengkap siswa wajib diisi.').max(120),
    examNumber: z.string().trim().min(1, 'Nomor Peserta / NISN wajib diisi.').max(50),
    className: z.string().trim().min(1, 'Kelas wajib dipilih.').max(30),
    semester: z.enum(['Ganjil', 'Genap']).optional(),
    token: z.string().trim().min(4, 'Masukkan token ujian 6 digit dari Pengawas Ujian.').max(24),
    signatureDataUrl: z.string().max(800_000).optional(),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Lengkapi data peserta dan token ujian terlebih dahulu.',
    });
    return;
  }

  const packets = await readPublishedBankSoalPackets();
  const packet = packets.find((p) => p.id === parsed.data.packetId);
  if (!packet || (options.semesterOnly ? !isSemesterExamPreset(packet.presetId) : !isTokenProtectedExamPreset(packet.presetId))) {
    res.status(404).json({
      error: 'PACKET_NOT_FOUND',
      message: 'Paket ujian tidak ditemukan atau belum dipublikasikan oleh guru.',
    });
    return;
  }

  if (!packetTargetsClass(packet, parsed.data.className)) {
    res.status(403).json({
      error: 'CLASS_MISMATCH',
      message: `Paket ujian ini tidak ditujukan untuk kelas ${parsed.data.className}.`,
    });
    return;
  }

  // Cek kunci per murid (bila sudah submit dan belum dibuka guru)
  const lockCheck = await hasActiveSubmissionLock({
    packetId: packet.id,
    className: parsed.data.className,
    examNumber: parsed.data.examNumber,
    studentName: parsed.data.studentName,
  });
  if (lockCheck.isLocked) {
    res.status(409).json({
      error: 'ALREADY_COMPLETED',
      message: 'Ujian ini sudah Anda kerjakan dan terkunci. Hubungi Guru Mata Pelajaran untuk reset ulang bila diperlukan.',
    });
    return;
  }

  const activeTokens = await readActiveExamTokens();
  const inputToken = normalizeExamToken(parsed.data.token);
  const rawMatch = activeTokens.find((t) => safeTokenEquals(t.token, inputToken));
  const isClassAllowed = (t: ActiveExamTokenRecord) => {
    if (!t.className) return false;
    const norm = t.className.trim().toLowerCase();
    if (norm === 'semua kelas' || norm === 'semua') return false;
    return norm === parsed.data.className.trim().toLowerCase();
  };
  const isSemesterAllowed = (t: ActiveExamTokenRecord) => {
    if (!t.semester) return true;
    return t.semester === packet.semester;
  };
  const matchedToken =
    rawMatch && isClassAllowed(rawMatch) && isSemesterAllowed(rawMatch)
      ? rawMatch
      : activeTokens.find(
          (t) => safeTokenEquals(t.token, inputToken) && isClassAllowed(t) && isSemesterAllowed(t),
        );

  if (!matchedToken) {
    const prev = tracker && tracker.resetAt > nowMs ? tracker : { count: 0, resetAt: nowMs + 5 * 60_000 };
    examVerifyAttemptTracker.set(ip, { count: prev.count + 1, resetAt: prev.resetAt });
    let errorMessage =
      'Token ujian tidak valid atau sudah kedaluwarsa. Minta token aktif 6 digit dari Pengawas Ujian / Guru.';
    if (rawMatch && !isSemesterAllowed(rawMatch)) {
      errorMessage = `Token ${rawMatch.token} hanya berlaku untuk Semester ${rawMatch.semester}. Paket ini adalah Semester ${packet.semester}.`;
    } else if (rawMatch && !isClassAllowed(rawMatch)) {
      errorMessage = `Token ${rawMatch.token} khusus untuk Kelas ${rawMatch.className}, bukan Kelas ${parsed.data.className}.`;
    }
    res.status(403).json({ error: 'INVALID_TOKEN', message: errorMessage });
    return;
  }

  examVerifyAttemptTracker.delete(ip);
  const nowIso = new Date().toISOString();
  const roomCode = matchedToken.roomCode || 'R01';
  const proctorName = matchedToken.proctorName || 'Pengawas Ujian';

  // Catat kehadiran otomatis untuk ujian semester / UTS
  const admin = createSupabaseAdminClient();
  if (admin && isSemesterExamPreset(packet.presetId)) {
    try {
      const { data: activeCommittee } = await admin
        .from('curriculum_workspace_state')
        .select('owner_email, owner_group')
        .eq('workspace_key', 'exam_committee')
        .maybeSingle();
      await admin.from('app_user_documents').insert({
        owner_user_id: null,
        owner_email: String(activeCommittee?.owner_email || PRIMARY_OWNER_EMAILS[0]),
        owner_group: String(activeCommittee?.owner_group || PRIMARY_OWNER_GROUP),
        doc_type: 'exam_student_checkin',
        title: `Absensi ${packet.presetLabel} ${parsed.data.className} — ${parsed.data.studentName} (${packet.subjectName})`,
        class_name: parsed.data.className,
        academic_year: packet.academicYear,
        content_json: {
          examNumber: parsed.data.examNumber,
          studentName: parsed.data.studentName,
          className: parsed.data.className,
          subjectName: packet.subjectName,
          semester: packet.semester,
          roomCode,
          tokenUsed: matchedToken.token,
          proctorName,
          status: 'Hadir',
          signatureDataUrl: parsed.data.signatureDataUrl || undefined,
          source: 'Bank Soal / Ruang Ujian Semester (Token Pengawas)',
          checkedInAt: nowIso,
        },
        updated_at: nowIso,
      });
    } catch {
      // Tetap lanjut bila arsip absensi sementara sibuk
    }
  }

  const studentKey = buildServerStudentKey({
    className: parsed.data.className,
    studentName: parsed.data.studentName,
    examNumber: parsed.data.examNumber,
  });
  const activeAttempt = await readAttemptFromStore(packet.id, studentKey);

  const expiresAtMs = Date.now() + (packet.durationMinutes + 30) * 60 * 1000;
  const sessionToken = signExamSessionToken({
    packetId: packet.id,
    className: parsed.data.className,
    studentName: parsed.data.studentName,
    examNumber: parsed.data.examNumber,
    tokenUsed: matchedToken.token,
    roomCode,
    expiresAtMs,
  });

  res.json({
    sessionToken,
    expiresAt: new Date(expiresAtMs).toISOString(),
    roomCode,
    proctorName,
    packet: stripBankSoalKeys(packet, { hideQuestions: false }),
    activeAttempt,
    message: activeAttempt
      ? `Ujian dilanjutkan, sisa waktu Anda ${Math.max(1, Math.ceil(activeAttempt.remainingSeconds / 60))} Menit.`
      : `Token terverifikasi! Selamat mengerjakan ${packet.title}.`,
  });
}

app.post('/api/ujian-semester/verify-entry', (req, res) => void handleVerifyTokenEntry(req, res, { semesterOnly: true }));
app.post('/api/bank-soal/verify-token', (req, res) => void handleVerifyTokenEntry(req, res, { semesterOnly: false }));

// 4) Generator otomatis dari 1 Buku Bacaan Siswa (Gemini Interactions API)
app.post('/api/bank-soal/generate-from-book', requireAuth, async (req, res) => {
  if (!isStaffUser(req.authUser)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/admin yang dapat membuat soal otomatis.' });
    return;
  }

  const schema = z.object({
    bookId: z.string().min(1).max(200),
    bookTitle: z.string().min(2).max(260),
    bookChapterLabel: z.string().min(1).max(80),
    bookContentText: z.string().min(20).max(24000),
    subjectName: z.string().min(2).max(120),
    gradeLevel: z.enum(['X', 'XI', 'XII']),
    semester: z.enum(['Ganjil', 'Genap']),
    presetId: z.enum(['kuis', 'uji_kompetensi', 'remedial', 'pengayaan', 'uts', 'uas_ganjil', 'uas_genap', 'tka']),
    batchType: z.enum([
      'pg_buku',
      'pg_nasional',
      'uraian_mudah',
      'uraian_sedang',
      'uraian_hots',
      'tka_biasa',
      'tka_kompleks',
      'tka_kategori',
    ]),
    count: z.number().int().min(1).max(15),
    startNumber: z.number().int().min(1).max(100).default(1),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Parameter pembuatan soal dari buku tidak valid.',
    });
    return;
  }

  const {
    bookId,
    bookTitle,
    bookChapterLabel,
    bookContentText,
    subjectName,
    gradeLevel,
    semester,
    presetId,
    batchType,
    count,
    startNumber,
  } = parsed.data;

  try {
    let prompt = '';
    let jsonSchema: Record<string, unknown> = {};

    const isPgBatch = batchType === 'pg_buku' || batchType === 'pg_nasional' || batchType === 'tka_biasa';
    const isKompleksBatch = batchType === 'tka_kompleks';
    const isKategoriBatch = batchType === 'tka_kategori';

    if (isPgBatch) {
      const sourceInstruction =
        batchType === 'pg_buku'
          ? 'SELURUH soal WAJIB bersumber langsung dari ISI BUKU BACAAN di bawah ini. Jangan mengarang materi di luar buku tersebut.'
          : batchType === 'pg_nasional'
            ? `Soal merupakan MATERI UMUM / TARAF NASIONAL Kurikulum Merdeka SMA mata pelajaran ${subjectName} Kelas ${gradeLevel} Semester ${semester} yang masih relevan dengan capaian pembelajaran bab "${bookTitle}".`
            : `Latihan TKA (Tes Kemampuan Akademik) Khusus Kelas XII mengacu Kerangka Asesmen Pusmendik Kemendikdasmen (https://pusmendik.kemendikdasmen.go.id/tka/kerangka/sma/) berbentuk Pilihan Ganda Biasa (1 jawaban benar) berbasis penalaran tingkat tinggi (HOTS), stimulus kontekstual, dan analisis.`;

      prompt = [
        `Buat TEPAT ${count} butir soal Pilihan Ganda (opsi A, B, C, D, E) nomor ${startNumber} s.d. ${startNumber + count - 1}.`,
        `Mata Pelajaran: ${subjectName} | Kelas: ${gradeLevel} | Semester: ${semester}`,
        `Buku Bacaan Terhubung: ${bookChapterLabel} — ${bookTitle}`,
        sourceInstruction,
        'WAJIB menyertakan correctAnswer (A/B/C/D/E) dan explanation (pembahasan jelas dan akurat).',
        'Sebar kunci jawaban secara merata di antara A, B, C, D, dan E. Jangan ada teks markdown aneh.',
        '',
        'ISI BUKU BACAAN:',
        bookContentText.slice(0, 14000),
      ].join('\n');

      jsonSchema = {
        type: 'object',
        properties: {
          items: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                topic: { type: 'string' },
                difficulty: { type: 'string', enum: ['Mudah', 'Sedang', 'Sulit'] },
                cognitiveLevel: { type: 'string', enum: ['Pemahaman', 'Aplikasi', 'Penalaran'] },
                questionText: { type: 'string' },
                optionA: { type: 'string' },
                optionB: { type: 'string' },
                optionC: { type: 'string' },
                optionD: { type: 'string' },
                optionE: { type: 'string' },
                correctAnswer: { type: 'string', enum: ['A', 'B', 'C', 'D', 'E'] },
                explanation: { type: 'string' },
              },
              required: [
                'topic',
                'difficulty',
                'questionText',
                'optionA',
                'optionB',
                'optionC',
                'optionD',
                'optionE',
                'correctAnswer',
                'explanation',
              ],
            },
          },
        },
        required: ['items'],
      };

      const aiRes = await generateJsonWithGemini<{
        items: Array<{
          topic: string;
          difficulty: 'Mudah' | 'Sedang' | 'Sulit';
          cognitiveLevel?: 'Pemahaman' | 'Aplikasi' | 'Penalaran';
          questionText: string;
          optionA: string;
          optionB: string;
          optionC: string;
          optionD: string;
          optionE: string;
          correctAnswer: 'A' | 'B' | 'C' | 'D' | 'E';
          explanation: string;
        }>;
      }>({
        prompt,
        systemInstruction:
          'Anda adalah penyusun soal profesional SMA Indonesia (Kurikulum Merdeka & Pusmendik Kemendikdasmen). Gunakan Bahasa Indonesia baku, rapi, bebas kesalahan ketik, notasi Unicode rapi (tanpa LaTeX mentah).',
        schema: jsonSchema,
        thinkingLevel: 'low',
      });

      const questions: ServerBankSoalQuestion[] = (aiRes.items || []).slice(0, count).map((it, idx) => ({
        id: `auto-${presetId}-${batchType}-${Date.now()}-${startNumber + idx}`,
        subjectName,
        type: 'PG',
        questionFormat: 'PG',
        difficulty: it.difficulty || (batchType === 'tka_biasa' ? 'Sulit' : 'Sedang'),
        topic: it.topic || bookTitle,
        tpCode: `TP.${startNumber + idx}`,
        semesterTag: semester,
        sourceScope: batchType === 'pg_nasional' ? 'nasional' : batchType === 'tka_biasa' ? 'tka' : 'buku',
        cognitiveLevel: it.cognitiveLevel || (batchType === 'tka_biasa' ? 'Penalaran' : 'Pemahaman'),
        questionText: it.questionText,
        options: [
          { key: 'A', text: it.optionA },
          { key: 'B', text: it.optionB },
          { key: 'C', text: it.optionC },
          { key: 'D', text: it.optionD },
          { key: 'E', text: it.optionE },
        ],
        correctAnswer: it.correctAnswer,
        explanation: it.explanation,
        isAiGenerated: true,
      }));
      res.json({ questions, bookId });
      return;
    }

    if (isKompleksBatch) {
      prompt = [
        `Buat TEPAT ${count} butir soal Latihan TKA (Tes Kemampuan Akademik) Khusus Kelas XII format PILIHAN GANDA KOMPLEKS (MCMA — lebih dari 1 jawaban benar, antara 2 atau 3 opsi benar dari A–E) nomor ${startNumber} s.d. ${startNumber + count - 1}.`,
        `Mengacu Kerangka Asesmen TKA SMA Pusmendik Kemendikdasmen (https://pusmendik.kemendikdasmen.go.id/tka/kerangka/sma/).`,
        `Mata Pelajaran: ${subjectName} | Buku Terhubung: ${bookChapterLabel} — ${bookTitle}.`,
        'WAJIB menyertakan correctAnswers (array 2-3 huruf benar dari A..E) dan explanation lengkap.',
        '',
        'ISI BUKU REFERENSI:',
        bookContentText.slice(0, 14000),
      ].join('\n');

      jsonSchema = {
        type: 'object',
        properties: {
          items: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                topic: { type: 'string' },
                cognitiveLevel: { type: 'string', enum: ['Aplikasi', 'Penalaran'] },
                questionText: { type: 'string' },
                optionA: { type: 'string' },
                optionB: { type: 'string' },
                optionC: { type: 'string' },
                optionD: { type: 'string' },
                optionE: { type: 'string' },
                correctAnswers: {
                  type: 'array',
                  items: { type: 'string', enum: ['A', 'B', 'C', 'D', 'E'] },
                },
                explanation: { type: 'string' },
              },
              required: ['topic', 'questionText', 'optionA', 'optionB', 'optionC', 'optionD', 'optionE', 'correctAnswers', 'explanation'],
            },
          },
        },
        required: ['items'],
      };

      const aiRes = await generateJsonWithGemini<{
        items: Array<{
          topic: string;
          cognitiveLevel?: 'Aplikasi' | 'Penalaran';
          questionText: string;
          optionA: string;
          optionB: string;
          optionC: string;
          optionD: string;
          optionE: string;
          correctAnswers: Array<'A' | 'B' | 'C' | 'D' | 'E'>;
          explanation: string;
        }>;
      }>({
        prompt,
        systemInstruction: 'Anda adalah penyusun soal TKA SMA Pusmendik Kemendikdasmen. Pastikan soal MCMA memiliki minimal 2 opsi benar dan penjelasan runtut.',
        schema: jsonSchema,
        thinkingLevel: 'low',
      });

      const questions: ServerBankSoalQuestion[] = (aiRes.items || []).slice(0, count).map((it, idx) => ({
        id: `auto-tka-mcma-${Date.now()}-${startNumber + idx}`,
        subjectName,
        type: 'PG',
        questionFormat: 'PG_KOMPLEKS',
        difficulty: 'Sulit',
        topic: it.topic || bookTitle,
        tpCode: `TKA.${startNumber + idx}`,
        semesterTag: semester,
        sourceScope: 'tka',
        cognitiveLevel: it.cognitiveLevel || 'Penalaran',
        questionText: it.questionText,
        options: [
          { key: 'A', text: it.optionA },
          { key: 'B', text: it.optionB },
          { key: 'C', text: it.optionC },
          { key: 'D', text: it.optionD },
          { key: 'E', text: it.optionE },
        ],
        correctAnswers: Array.from(new Set(it.correctAnswers)).slice(0, 4),
        correctAnswer: it.correctAnswers[0] || 'A',
        explanation: it.explanation,
        isAiGenerated: true,
      }));
      res.json({ questions, bookId });
      return;
    }

    if (isKategoriBatch) {
      prompt = [
        `Buat TEPAT ${count} butir soal Latihan TKA Khusus Kelas XII format PILIHAN GANDA KATEGORI (Benar / Salah untuk 3 pernyataan tiap soal) nomor ${startNumber} s.d. ${startNumber + count - 1}.`,
        `Mengacu Kerangka Asesmen TKA SMA Pusmendik Kemendikdasmen (https://pusmendik.kemendikdasmen.go.id/tka/kerangka/sma/).`,
        `Mata Pelajaran: ${subjectName} | Buku Terhubung: ${bookChapterLabel} — ${bookTitle}.`,
        'Setiap soal memiliki stimulus/kasus singkat, tepat 3 pernyataan masing-masing bernilai isTrue (true/false), dan explanation lengkap.',
        '',
        'ISI BUKU REFERENSI:',
        bookContentText.slice(0, 14000),
      ].join('\n');

      jsonSchema = {
        type: 'object',
        properties: {
          items: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                topic: { type: 'string' },
                questionText: { type: 'string' },
                statements: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      text: { type: 'string' },
                      isTrue: { type: 'boolean' },
                    },
                    required: ['text', 'isTrue'],
                  },
                },
                explanation: { type: 'string' },
              },
              required: ['topic', 'questionText', 'statements', 'explanation'],
            },
          },
        },
        required: ['items'],
      };

      const aiRes = await generateJsonWithGemini<{
        items: Array<{
          topic: string;
          questionText: string;
          statements: Array<{ text: string; isTrue: boolean }>;
          explanation: string;
        }>;
      }>({
        prompt,
        systemInstruction: 'Anda adalah penyusun soal TKA SMA Pusmendik Kemendikdasmen. Gunakan Bahasa Indonesia baku dan stimulus akurat.',
        schema: jsonSchema,
        thinkingLevel: 'low',
      });

      const questions: ServerBankSoalQuestion[] = (aiRes.items || []).slice(0, count).map((it, idx) => ({
        id: `auto-tka-kat-${Date.now()}-${startNumber + idx}`,
        subjectName,
        type: 'PG',
        questionFormat: 'PG_KATEGORI',
        difficulty: 'Sulit',
        topic: it.topic || bookTitle,
        tpCode: `TKA.${startNumber + idx}`,
        semesterTag: semester,
        sourceScope: 'tka',
        cognitiveLevel: 'Penalaran',
        questionText: it.questionText,
        statements: (it.statements || []).slice(0, 4).map((st, si) => ({
          id: `st-${startNumber + idx}-${si + 1}`,
          text: st.text,
          isTrue: Boolean(st.isTrue),
        })),
        explanation: it.explanation,
        isAiGenerated: true,
      }));
      res.json({ questions, bookId });
      return;
    }

    // Batch Uraian / Essay (Remedial Mudah, Uji Kompetensi Sedang, Pengayaan HOTS)
    const levelDesc =
      batchType === 'uraian_mudah'
        ? 'LEVEL LEBIH MUDAH (pemahaman konsep dasar & mengingat isi buku untuk siswa remedial)'
        : batchType === 'uraian_hots'
          ? 'LEVEL LEBIH SULIT / HOTS (analisis, evaluasi, pemecahan masalah & penerapan kontekstual tingkat tinggi)'
          : 'LEVEL SEDANG (ketercapaian tujuan pembelajaran dari buku)';

    prompt = [
      `Buat TEPAT ${count} butir soal ESSAY / URAIAN nomor ${startNumber} s.d. ${startNumber + count - 1}.`,
      `Mata Pelajaran: ${subjectName} | Kelas: ${gradeLevel} | Semester: ${semester}`,
      `Buku Bacaan Terhubung: ${bookChapterLabel} — ${bookTitle}`,
      `SELURUH soal WAJIB bersumber langsung dari ISI BUKU BACAAN di bawah ini dengan ${levelDesc}.`,
      'WAJIB menyertakan modelAnswer (kunci/contoh jawaban lengkap), rubric (pedoman skor), dan explanation (pembahasan inti).',
      '',
      'ISI BUKU BACAAN:',
      bookContentText.slice(0, 14000),
    ].join('\n');

    jsonSchema = {
      type: 'object',
      properties: {
        items: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              topic: { type: 'string' },
              questionText: { type: 'string' },
              modelAnswer: { type: 'string' },
              explanation: { type: 'string' },
              rubric: { type: 'string' },
            },
            required: ['topic', 'questionText', 'modelAnswer', 'explanation', 'rubric'],
          },
        },
      },
      required: ['items'],
    };

    const aiRes = await generateJsonWithGemini<{
      items: Array<{
        topic: string;
        questionText: string;
        modelAnswer: string;
        explanation: string;
        rubric: string;
      }>;
    }>({
      prompt,
      systemInstruction: 'Anda adalah penyusun soal SMA Indonesia. Gunakan Bahasa Indonesia baku dan rapi tanpa LaTeX mentah.',
      schema: jsonSchema,
      thinkingLevel: 'low',
    });

    const diffLabel: 'Mudah' | 'Sedang' | 'Sulit' =
      batchType === 'uraian_mudah' ? 'Mudah' : batchType === 'uraian_hots' ? 'Sulit' : 'Sedang';

    const questions: ServerBankSoalQuestion[] = (aiRes.items || []).slice(0, count).map((it, idx) => ({
      id: `auto-${presetId}-ur-${Date.now()}-${startNumber + idx}`,
      subjectName,
      type: 'Uraian',
      questionFormat: 'Uraian',
      difficulty: diffLabel,
      topic: it.topic || bookTitle,
      tpCode: `TP.${startNumber + idx}`,
      semesterTag: semester,
      sourceScope: 'buku',
      cognitiveLevel: batchType === 'uraian_hots' ? 'Penalaran' : batchType === 'uraian_mudah' ? 'Pemahaman' : 'Aplikasi',
      questionText: it.questionText,
      modelAnswer: it.modelAnswer,
      explanation: it.explanation,
      rubric: it.rubric,
      isAiGenerated: true,
    }));
    res.json({ questions, bookId });
  } catch (err) {
    res.status(502).json({
      error: 'AI_GENERATION_FAILED',
      message: err instanceof Error ? err.message : 'Gagal membuat soal otomatis dari buku.',
    });
  }
});

// 5) Simpan (Draf / Dipublikasikan) ke tabel tunggal `bank_soal`
const bankSoalQuestionZod = z.object({
  id: z.string().min(1).max(160),
  subjectName: z.string().min(2).max(120),
  type: z.enum(['PG', 'Uraian']),
  questionFormat: z.enum(['PG', 'PG_KOMPLEKS', 'PG_KATEGORI', 'Uraian']).optional(),
  difficulty: z.enum(['Mudah', 'Sedang', 'Sulit']),
  topic: z.string().min(1).max(200),
  tpCode: z.string().max(40).optional(),
  semesterTag: z.enum(['Ganjil', 'Genap', 'Semua']).optional(),
  sourceScope: z.enum(['buku', 'nasional', 'tka']).optional(),
  cognitiveLevel: z.enum(['Pemahaman', 'Aplikasi', 'Penalaran']).optional(),
  questionText: z.string().min(3).max(3000),
  options: z.array(z.object({ key: z.enum(['A', 'B', 'C', 'D', 'E']), text: z.string().min(1).max(800) })).optional(),
  correctAnswer: z.enum(['A', 'B', 'C', 'D', 'E']).optional(),
  correctAnswers: z.array(z.enum(['A', 'B', 'C', 'D', 'E'])).optional(),
  statements: z.array(z.object({ id: z.string().min(1).max(40), text: z.string().min(1).max(600), isTrue: z.boolean().optional() })).optional(),
  explanation: z.string().max(2500).optional(),
  rubric: z.string().max(2000).optional(),
  modelAnswer: z.string().max(2500).optional(),
  isAiGenerated: z.boolean().optional(),
});

const bankSoalPacketZod = z.object({
  packet: z.object({
    id: z.string().min(2).max(180),
    title: z.string().min(2).max(240),
    subjectName: z.string().min(2).max(120),
    presetId: z.string().min(2).max(40),
    presetLabel: z.string().min(2).max(100),
    status: z.enum(['draft', 'published']).optional(),
    gradeLevel: z.string().min(1).max(20),
    targetClass: z.string().min(1).max(160),
    targetClasses: z.array(z.string().min(1).max(30)).max(60).optional(),
    semester: z.enum(['Ganjil', 'Genap']),
    academicYear: z.string().min(4).max(30),
    bookId: z.string().min(1, 'Setiap paket soal wajib terhubung ke 1 Buku Bacaan Siswa.').max(200),
    bookTitle: z.string().min(1, 'Judul buku bacaan wajib terisi.').max(260),
    bookChapterLabel: z.string().min(1).max(80).default('Bab 1'),
    bookGradeLevel: z.string().max(20).optional(),
    bookSemester: z.string().max(20).optional(),
    durationMinutes: z.number().int().min(5).max(240),
    kktp: z.number().int().min(1).max(100),
    instructions: z.string().min(2).max(1500),
    showExplanationAfterSubmit: z.boolean().default(true),
    publishedByName: z.string().min(1).max(150),
    publishedByEmail: z.string().max(180).optional(),
    publishedAt: z.string().optional(),
    questions: z.array(bankSoalQuestionZod).min(1, 'Minimal harus ada 1 butir soal.').max(120),
  }),
});

async function handleSaveBankSoal(
  req: express.Request,
  res: express.Response,
  forceStatus?: 'draft' | 'published',
): Promise<void> {
  const user = req.authUser!;
  if (!isStaffUser(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru, Wali Kelas, Waka, atau Admin sekolah yang dapat mengelola bank_soal.',
    });
    return;
  }

  const parsed = bankSoalPacketZod.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Format paket soal tidak valid.',
    });
    return;
  }

  const nextStatus = forceStatus || parsed.data.packet.status || 'draft';
  const nextPacket: ServerBankSoalPacket = {
    ...parsed.data.packet,
    status: nextStatus,
    requiresToken: isTokenProtectedExamPreset(parsed.data.packet.presetId),
    publishedByName: parsed.data.packet.publishedByName || user.fullName,
    publishedByEmail: user.email,
    publishedAt: nextStatus === 'published' ? new Date().toISOString() : '',
    updatedAt: new Date().toISOString(),
  };

  const saveRes = await upsertSingleBankSoalPacket(nextPacket, {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
  });

  res.status(201).json({
    data: nextPacket,
    collection: 'bank_soal',
    persistedRemote: saveRes.persistedRemote,
    storageSource: saveRes.storageSource,
    message:
      nextStatus === 'published'
        ? `Paket "${nextPacket.title}" disimpan di bank_soal dan DIPUBLIKASIKAN ke Ruang Murid.`
        : `Paket "${nextPacket.title}" disimpan sebagai DRAF di bank_soal.`,
  });
}

app.post('/api/bank-soal/save', requireAuth, (req, res) => void handleSaveBankSoal(req, res));
app.post('/api/bank-soal/publish', requireAuth, (req, res) => void handleSaveBankSoal(req, res, 'published'));

app.patch('/api/bank-soal/:id/visibility', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!isStaffUser(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/admin yang dapat mengubah status publikasi soal.' });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const bodySchema = z.object({
    status: z.enum(['draft', 'published']).optional(),
    showExplanationAfterSubmit: z.boolean().optional(),
  });
  const parsed = bodySchema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Format pembaruan tidak valid.' });
    return;
  }
  const all = await readAllBankSoalPackets();
  const existing = all.find((p) => p.id === targetId);
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Paket soal tidak ditemukan di bank_soal.' });
    return;
  }
  const nextStatus = parsed.data.status || existing.status || 'draft';
  const nextPacket: ServerBankSoalPacket = {
    ...existing,
    status: nextStatus,
    ...(typeof parsed.data.showExplanationAfterSubmit === 'boolean'
      ? { showExplanationAfterSubmit: parsed.data.showExplanationAfterSubmit }
      : {}),
    publishedAt: nextStatus === 'published' ? existing.publishedAt || new Date().toISOString() : '',
    updatedAt: new Date().toISOString(),
  };
  await upsertSingleBankSoalPacket(nextPacket, { id: user.id, email: user.email, fullName: user.fullName });
  res.json({
    data: nextPacket,
    message:
      parsed.data.status === 'draft'
        ? 'Paket soal ditarik dari Ruang Murid (status: Draf).'
        : parsed.data.status === 'published'
          ? 'Paket soal berhasil dipublikasikan ke Ruang Murid.'
          : 'Pengaturan tampilan kunci & pembahasan berhasil diperbarui.',
  });
});

app.delete('/api/bank-soal/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!isStaffUser(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/admin yang dapat menghapus soal.' });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  await removeBankSoalPacketById(targetId, { email: user.email });
  res.json({ message: 'Paket soal berhasil dihapus dari koleksi tunggal bank_soal.' });
});

app.delete('/api/bank-soal/published/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!isStaffUser(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/admin yang dapat menarik soal.' });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const existing = (await readAllBankSoalPackets()).find((p) => p.id === targetId);
  if (existing) {
    await upsertSingleBankSoalPacket(
      { ...existing, status: 'draft', updatedAt: new Date().toISOString() },
      { id: user.id, email: user.email, fullName: user.fullName },
    );
  }
  res.json({ message: 'Paket soal ditarik dari Ruang Murid (status kembali menjadi Draf di bank_soal).' });
});

// 6) AUTO-SAVE (10 detik), PAUSE, & RESUME
app.get('/api/bank-soal/attempts/active', async (req, res) => {
  const packetId = String(req.query.packetId || '').trim();
  const studentKey = String(req.query.studentKey || '').trim().toLowerCase();
  if (!packetId || !studentKey) {
    res.json({ data: null });
    return;
  }
  const attempt = await readAttemptFromStore(packetId, studentKey);
  res.json({ data: attempt });
});

app.post('/api/bank-soal/attempts/save', async (req, res) => {
  const schema = z.object({
    id: z.string().max(200).optional(),
    packetId: z.string().min(1).max(180),
    studentKey: z.string().min(1).max(180),
    studentName: z.string().max(120).default('Siswa'),
    className: z.string().max(40).default(''),
    nisn: z.string().max(50).optional(),
    examNumber: z.string().max(50).optional(),
    remainingSeconds: z.number().min(0).max(18000),
    totalSeconds: z.number().min(0).max(18000).default(0),
    status: z.enum(['in_progress', 'paused', 'submitted', 'unlocked']).default('in_progress'),
    pgAnswers: z.record(z.string(), z.string()).default({}),
    uraianAnswers: z.record(z.string(), z.string()).default({}),
    complexAnswers: z.record(z.string(), z.array(z.string())).default({}),
    kategoriAnswers: z.record(z.string(), z.record(z.string(), z.boolean())).default({}),
    flaggedIds: z.record(z.string(), z.boolean()).default({}),
    pausedAt: z.string().optional(),
    lastSavedAt: z.string().optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Format auto-save tidak valid.' });
    return;
  }
  const nowIso = new Date().toISOString();
  const attempt: ServerBankSoalAttempt = {
    ...parsed.data,
    id: parsed.data.id || `att-${parsed.data.packetId}-${parsed.data.studentKey}`.slice(0, 180),
    studentKey: parsed.data.studentKey.toLowerCase(),
    lastSavedAt: nowIso,
    pausedAt: parsed.data.status === 'paused' ? parsed.data.pausedAt || nowIso : undefined,
  };
  await saveAttemptToStore(attempt);
  res.json({ ok: true, savedAt: nowIso });
});

app.get('/api/bank-soal/check-lock', async (req, res) => {
  const packetId = String(req.query.packetId || '').trim();
  const studentKey = String(req.query.studentKey || '').trim().toLowerCase();
  if (!packetId || !studentKey) {
    res.json({ isLocked: false });
    return;
  }
  const lockCheck = await hasActiveSubmissionLock({
    packetId,
    className: '',
    studentName: '',
    studentKey,
  });
  res.json({
    isLocked: lockCheck.isLocked,
    submission: lockCheck.submission
      ? {
          submittedAt: lockCheck.submission.submittedAt,
          score: lockCheck.submission.score,
          pgTotal: lockCheck.submission.pgTotal,
          status: lockCheck.submission.status,
        }
      : undefined,
  });
});

// 7) SUBMIT, PENILAIAN OTOMATIS (PG + PG KOMPLEKS + PG KATEGORI), KUNCI, & KIRIM KE GURU/PANITIA
app.post('/api/bank-soal/submit', async (req, res) => {
  const schema = z.object({
    packetId: z.string().min(1).max(180),
    studentKey: z.string().max(180).optional(),
    studentName: z.string().trim().min(2, 'Nama lengkap siswa wajib diisi.').max(120),
    className: z.string().trim().min(1, 'Kelas wajib dipilih.').max(30),
    nisn: z.string().trim().max(50).optional(),
    examNumber: z.string().trim().max(50).optional(),
    examSessionToken: z.string().max(1200).optional(),
    pgAnswers: z.record(z.string(), z.string()).default({}),
    uraianAnswers: z.record(z.string(), z.string()).default({}),
    complexAnswers: z.record(z.string(), z.array(z.string())).default({}),
    kategoriAnswers: z.record(z.string(), z.record(z.string(), z.boolean())).default({}),
    durationUsedSeconds: z.number().int().min(0).max(18000).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Data jawaban siswa tidak valid.',
    });
    return;
  }

  const packets = await readPublishedBankSoalPackets();
  const packet = packets.find((p) => p.id === parsed.data.packetId);
  if (!packet) {
    res.status(404).json({
      error: 'PACKET_NOT_FOUND',
      message: 'Paket soal tidak ditemukan atau sudah ditarik oleh guru.',
    });
    return;
  }

  const effectiveExamNo = parsed.data.examNumber || parsed.data.nisn || '';
  const studentKey = buildServerStudentKey({
    className: parsed.data.className,
    studentName: parsed.data.studentName,
    nisn: parsed.data.nisn,
    examNumber: effectiveExamNo,
    studentKey: parsed.data.studentKey,
  });

  // Token gate wajib untuk UTS, UAS Ganjil, dan UAS Genap
  if (isTokenProtectedExamPreset(packet.presetId)) {
    const verifiedSession = verifyExamSessionToken(parsed.data.examSessionToken || '');
    if (!verifiedSession || verifiedSession.packetId !== packet.id) {
      res.status(403).json({
        error: 'SESSION_REQUIRED',
        message: 'Ujian UTS / Semester Ganjil / Genap wajib dibuka menggunakan Token 6 Digit aktif dari Pengawas Ujian.',
      });
      return;
    }
  }

  // Kunci berlaku untuk SEMUA 8 jenis paket soal
  const lockCheck = await hasActiveSubmissionLock({
    packetId: packet.id,
    className: parsed.data.className,
    examNumber: effectiveExamNo,
    studentName: parsed.data.studentName,
    studentKey,
  });
  if (lockCheck.isLocked) {
    res.status(409).json({
      error: 'ALREADY_COMPLETED',
      message: 'Soal ini sudah Anda kerjakan dan terkunci. Hubungi Guru Mata Pelajaran untuk reset ulang.',
    });
    return;
  }

  const pgItems = packet.questions.filter((q) => q.type === 'PG');
  const uraianItems = packet.questions.filter((q) => q.type === 'Uraian');
  let pgCorrect = 0;

  const feedback = packet.questions.map((q) => {
    const fmt = q.questionFormat || (q.type === 'Uraian' ? 'Uraian' : 'PG');
    if (fmt === 'PG_KOMPLEKS') {
      const selectedArr = Array.from(
        new Set((parsed.data.complexAnswers[q.id] || []).map((x) => x.trim().toUpperCase())),
      ).sort();
      const keyArr = Array.from(new Set((q.correctAnswers || []).map((x) => x.trim().toUpperCase()))).sort();
      const isCorrect = keyArr.length > 0 && selectedArr.length === keyArr.length && selectedArr.every((v, i) => v === keyArr[i]);
      if (isCorrect) pgCorrect += 1;
      return {
        questionId: q.id,
        type: 'PG' as const,
        questionFormat: fmt,
        selectedAnswers: selectedArr,
        isCorrect,
        correctAnswers: packet.showExplanationAfterSubmit ? keyArr : undefined,
        explanation: packet.showExplanationAfterSubmit ? q.explanation : undefined,
      };
    }
    if (fmt === 'PG_KATEGORI') {
      const selKat = parsed.data.kategoriAnswers[q.id] || {};
      const stList = q.statements || [];
      const isCorrect =
        stList.length > 0 && stList.every((st) => typeof selKat[st.id] === 'boolean' && selKat[st.id] === Boolean(st.isTrue));
      if (isCorrect) pgCorrect += 1;
      return {
        questionId: q.id,
        type: 'PG' as const,
        questionFormat: fmt,
        selectedKategori: selKat,
        isCorrect,
        correctStatements: packet.showExplanationAfterSubmit
          ? stList.map((st) => ({ id: st.id, text: st.text, isTrue: Boolean(st.isTrue) }))
          : undefined,
        explanation: packet.showExplanationAfterSubmit ? q.explanation : undefined,
      };
    }
    if (q.type === 'PG') {
      const selected = String(parsed.data.pgAnswers[q.id] || '').trim().toUpperCase();
      const isCorrect = Boolean(selected && q.correctAnswer && selected === q.correctAnswer);
      if (isCorrect) pgCorrect += 1;
      return {
        questionId: q.id,
        type: 'PG' as const,
        questionFormat: 'PG' as const,
        selectedAnswer: selected,
        isCorrect,
        correctAnswer: packet.showExplanationAfterSubmit ? q.correctAnswer : undefined,
        explanation: packet.showExplanationAfterSubmit ? q.explanation : undefined,
      };
    }
    return {
      questionId: q.id,
      type: 'Uraian' as const,
      questionFormat: 'Uraian' as const,
      selectedAnswer: String(parsed.data.uraianAnswers[q.id] || '').trim(),
      modelAnswer: packet.showExplanationAfterSubmit ? q.modelAnswer : undefined,
      explanation: packet.showExplanationAfterSubmit ? q.explanation : undefined,
    };
  });

  const score = pgItems.length > 0 ? Math.round((pgCorrect / pgItems.length) * 100) : 0;
  const nowIso = new Date().toISOString();
  const status = score >= packet.kktp ? 'Tuntas (Pengayaan)' : 'Perlu Remedial';
  const isSemesterExam = isSemesterExamPreset(packet.presetId);
  const isOfficialExam = isSemesterExam || packet.presetId === 'uts';

  const deliveryStatus = {
    sentToTeacher: true,
    savedTeacherDevice: true,
    sentToCommittee: isSemesterExam || packet.presetId === 'uts',
    savedCommitteeDevice: isSemesterExam,
    savedKetuaDrive: false,
  };

  const record: Record<string, unknown> = {
    id: `bs-sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    packetId: packet.id,
    packetTitle: packet.title,
    subjectName: packet.subjectName,
    presetId: packet.presetId,
    presetLabel: packet.presetLabel,
    semester: packet.semester,
    academicYear: packet.academicYear,
    bookId: packet.bookId,
    bookTitle: packet.bookTitle,
    publishedByName: packet.publishedByName,
    publishedByEmail: packet.publishedByEmail,
    studentKey,
    studentName: parsed.data.studentName,
    className: parsed.data.className,
    nisn: effectiveExamNo || undefined,
    examNumber: effectiveExamNo || undefined,
    pgTotal: pgItems.length,
    pgCorrect,
    uraianTotal: uraianItems.length,
    score,
    kktp: packet.kktp,
    status,
    isLocked: true,
    deliveryStatus,
    pgAnswers: parsed.data.pgAnswers,
    uraianAnswers: parsed.data.uraianAnswers,
    complexAnswers: parsed.data.complexAnswers,
    kategoriAnswers: parsed.data.kategoriAnswers,
    submittedAt: nowIso,
    durationUsedSeconds: parsed.data.durationUsedSeconds,
    feedback,
  };

  memoryBankSoalFallback.submissions = [record, ...memoryBankSoalFallback.submissions].slice(0, 500);
  // Tandai sesi attempt selesai
  memoryBankSoalFallback.attempts.delete(`${packet.id}__${studentKey}`);

  const admin = createSupabaseAdminClient();
  let persistedRemote = false;
  if (admin) {
    // Hapus / tandai submitted pada bank_soal_attempts (Migrasi 013)
    try {
      await admin
        .from('bank_soal_attempts')
        .update({ status: 'submitted', last_saved_at: nowIso })
        .eq('packet_id', packet.id)
        .eq('student_key', studentKey);
    } catch {
      // ignore if table not migrated yet
    }

    // Utamakan tabel tunggal public.bank_soal_submissions (Migrasi 013)
    try {
      const { error: subErr } = await admin.from('bank_soal_submissions').insert({
        id: String(record.id),
        packet_id: packet.id,
        packet_title: packet.title,
        subject_name: packet.subjectName,
        preset_id: packet.presetId,
        preset_label: packet.presetLabel,
        semester: packet.semester,
        academic_year: packet.academicYear,
        book_id: packet.bookId || null,
        book_title: packet.bookTitle || null,
        student_key: studentKey,
        student_name: parsed.data.studentName,
        class_name: parsed.data.className,
        nisn: effectiveExamNo || null,
        exam_number: effectiveExamNo || null,
        pg_total: pgItems.length,
        pg_correct: pgCorrect,
        uraian_total: uraianItems.length,
        score,
        kktp: packet.kktp,
        status,
        is_locked: true,
        sent_to_teacher: true,
        sent_to_committee: isOfficialExam,
        drive_synced: false,
        teacher_name: packet.publishedByName,
        teacher_email: packet.publishedByEmail || null,
        duration_used_seconds: parsed.data.durationUsedSeconds || null,
        content_json: record,
        submitted_at: nowIso,
      });
      if (!subErr) persistedRemote = true;
    } catch {
      // fallback ke app_user_documents
    }

    if (!persistedRemote) {
      const { data: saved, error } = await admin
        .from('app_user_documents')
        .insert({
          owner_user_id: null,
          owner_email: packet.publishedByEmail || PRIMARY_OWNER_EMAILS[0],
          owner_group: PRIMARY_OWNER_GROUP,
          doc_type: 'bank_soal_submission',
          title: `${packet.presetLabel} ${packet.subjectName} — ${parsed.data.studentName} (${parsed.data.className})`,
          class_name: parsed.data.className,
          academic_year: packet.academicYear,
          content_json: record,
          updated_at: nowIso,
        })
        .select('id')
        .single();
      if (!error && saved?.id) {
        record.id = String(saved.id);
        persistedRemote = true;
      }
    }

    // Jika UTS / UAS Ganjil / UAS Genap: teruskan otomatis ke PANITIA UJIAN
    if (isOfficialExam) {
      try {
        const { data: activeCommittee } = await admin
          .from('curriculum_workspace_state')
          .select('owner_email, owner_group')
          .eq('workspace_key', 'exam_committee')
          .maybeSingle();
        const targetOwnerEmail = String(activeCommittee?.owner_email || PRIMARY_OWNER_EMAILS[0]);
        const targetOwnerGroup = String(activeCommittee?.owner_group || PRIMARY_OWNER_GROUP);
        const examNumber = effectiveExamNo || `RM-${parsed.data.className}`;

        await admin.from('app_user_documents').insert([
          {
            owner_user_id: null,
            owner_email: targetOwnerEmail,
            owner_group: targetOwnerGroup,
            doc_type: 'exam_result_record',
            title: `Nilai ${packet.presetLabel} ${packet.subjectName} — ${parsed.data.studentName} (${parsed.data.className})`,
            class_name: parsed.data.className,
            academic_year: packet.academicYear,
            content_json: {
              submissionId: record.id,
              examNumber,
              studentName: parsed.data.studentName,
              className: parsed.data.className,
              subjectName: packet.subjectName,
              teacherName: packet.publishedByName || `Guru ${packet.subjectName}`,
              semester: packet.semester,
              academicYear: packet.academicYear,
              presetId: packet.presetId,
              presetLabel: packet.presetLabel,
              score,
              correctCount: pgCorrect,
              totalQuestions: pgItems.length > 0 ? pgItems.length : undefined,
              submittedAt: nowIso,
              source: 'Ruang Murid (Bank Soal Otomatis)',
            },
            updated_at: nowIso,
          },
          {
            owner_user_id: null,
            owner_email: targetOwnerEmail,
            owner_group: targetOwnerGroup,
            doc_type: 'exam_student_checkin',
            title: `Absensi ${packet.presetLabel} ${parsed.data.className} — ${parsed.data.studentName} (${packet.subjectName})`,
            class_name: parsed.data.className,
            academic_year: packet.academicYear,
            content_json: {
              examNumber,
              studentName: parsed.data.studentName,
              className: parsed.data.className,
              subjectName: packet.subjectName,
              semester: packet.semester,
              status: 'Hadir',
              source: 'Selesai Ujian Ruang Murid',
              checkedInAt: nowIso,
            },
            updated_at: nowIso,
          },
        ]);
      } catch {
        // Jangan menggagalkan penyimpanan nilai utama
      }
    }
  }

  res.status(201).json({
    data: record,
    persistedRemote,
    syncedToCommittee: isOfficialExam,
    message: isSemesterExam
      ? 'Nilai Anda sudah terkirim ke Guru dan Panitia Ujian serta tersimpan.'
      : 'Nilai Anda sudah terkirim ke Guru dan tersimpan.',
  });
});

// 8) BUKA KUNCI / RESET ULANG PER MURID PER SOAL (Khusus Guru / Admin)
app.post('/api/bank-soal/submissions/:id/unlock', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!isStaffUser(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya Guru Mata Pelajaran atau Admin yang dapat membuka kunci soal.' });
    return;
  }
  const submissionId = String(req.params.id || '').trim();
  const nowIso = new Date().toISOString();

  let targetPacketId = '';
  let targetStudentKey = '';

  memoryBankSoalFallback.submissions = memoryBankSoalFallback.submissions.map((rec) => {
    if (String(rec.id || '') === submissionId) {
      targetPacketId = String(rec.packetId || '');
      targetStudentKey = String(rec.studentKey || '');
      return { ...rec, isLocked: false, unlockedAt: nowIso, unlockedByName: user.fullName };
    }
    return rec;
  });

  const admin = createSupabaseAdminClient();
  if (admin) {
    try {
      const { data } = await admin
        .from('bank_soal_submissions')
        .update({
          is_locked: false,
          unlocked_at: nowIso,
          unlocked_by_name: user.fullName,
          unlocked_by_email: user.email,
        })
        .eq('id', submissionId)
        .select('packet_id, student_key')
        .maybeSingle();
      if (data) {
        targetPacketId = String(data.packet_id || targetPacketId);
        targetStudentKey = String(data.student_key || targetStudentKey);
      }
    } catch {
      // fallback app_user_documents
    }

    try {
      const { data: docRow } = await admin
        .from('app_user_documents')
        .select('id, content_json')
        .eq('id', submissionId)
        .maybeSingle();
      if (docRow && docRow.content_json) {
        const nextJson: Record<string, unknown> = {
          ...(docRow.content_json as Record<string, unknown>),
          isLocked: false,
          unlockedAt: nowIso,
          unlockedByName: user.fullName,
        };
        targetPacketId = String(nextJson.packetId || targetPacketId);
        targetStudentKey = String(nextJson.studentKey || targetStudentKey);
        await admin.from('app_user_documents').update({ content_json: nextJson, updated_at: nowIso }).eq('id', submissionId);
      }
    } catch {
      // ignore
    }

    if (targetPacketId && targetStudentKey) {
      try {
        await admin
          .from('bank_soal_attempts')
          .delete()
          .eq('packet_id', targetPacketId)
          .eq('student_key', targetStudentKey);
      } catch {
        // ignore
      }
    }
  }

  if (targetPacketId && targetStudentKey) {
    memoryBankSoalFallback.attempts.delete(`${targetPacketId}__${targetStudentKey}`);
  }

  res.json({
    ok: true,
    message: 'Kunci soal berhasil dibuka. Murid kini dapat mengerjakan ulang paket soal tersebut.',
  });
});

// 9) Tandai status tersimpan di Google Drive Ketua Panitia
app.post('/api/bank-soal/submissions/mark-drive-synced', requireAuth, async (req, res) => {
  if (!isStaffUser(req.authUser)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Akses khusus Guru / Panitia Ujian.' });
    return;
  }
  const schema = z.object({
    submissionIds: z.array(z.string().min(1)).min(1).max(300),
    driveFileUrl: z.string().max(600).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Daftar ID pengiriman tidak valid.' });
    return;
  }
  const nowIso = new Date().toISOString();
  const idSet = new Set(parsed.data.submissionIds);

  memoryBankSoalFallback.submissions = memoryBankSoalFallback.submissions.map((rec) => {
    if (!idSet.has(String(rec.id || ''))) return rec;
    const prevDel = (rec.deliveryStatus || {}) as Record<string, unknown>;
    return {
      ...rec,
      deliveryStatus: {
        ...prevDel,
        savedKetuaDrive: true,
        driveFileUrl: parsed.data.driveFileUrl,
        driveSyncedAt: nowIso,
      },
    };
  });

  const admin = createSupabaseAdminClient();
  if (admin) {
    try {
      await admin
        .from('bank_soal_submissions')
        .update({
          drive_synced: true,
          drive_file_url: parsed.data.driveFileUrl || null,
          drive_synced_at: nowIso,
        })
        .in('id', parsed.data.submissionIds);
    } catch {
      // ignore if table not migrated yet
    }
  }

  res.json({ ok: true, syncedCount: parsed.data.submissionIds.length, syncedAt: nowIso });
});

app.get('/api/bank-soal/submissions', requireAuth, async (req, res) => {
  if (!isStaffUser(req.authUser)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/admin yang dapat melihat rekap hasil siswa.' });
    return;
  }
  const subject = String(req.query.subject || '').trim();
  const packetId = String(req.query.packetId || '').trim();
  let rows = await readAllSubmissionsRaw();
  if (subject) rows = rows.filter((r) => String(r.subjectName || '') === subject);
  if (packetId) rows = rows.filter((r) => String(r.packetId || '') === packetId);
  res.json({ data: rows });
});

// Rate-limit ringan per IP untuk mencegah penyalahgunaan kuota AI saat beban tinggi
const bankSoalExtractRateMap = new Map<string, { count: number; resetAt: number }>();
function checkExtractRateLimit(ip: string): boolean {
  const now = Date.now();
  if (bankSoalExtractRateMap.size > 2000) {
    for (const [k, v] of bankSoalExtractRateMap.entries()) {
      if (v.resetAt <= now) bankSoalExtractRateMap.delete(k);
    }
  }
  const entry = bankSoalExtractRateMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    bankSoalExtractRateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count += 1;
  return true;
}

// ============================================================================
// PEMBINAAN OSN (TOKEN PER PEMBIMBING, EVALUASI OTOMATIS, LINK PEMBIMBING)
// ============================================================================

interface ServerOsnPacket {
  id: string;
  title: string;
  branchName: string;
  stage: OsnStageId;
  volume: OsnVolume;
  academicYear: string;
  durationMinutes: number;
  kktp: number;
  instructions: string;
  status: OsnPacketStatus;
  showExplanationAfterSubmit: boolean;
  pdfUrl: string;
  pdfPage: number;
  sourceLabel: string;
  keyVerificationNote?: string;
  seedVersion?: string;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
  updatedAt?: string;
  questions: ServerBankSoalQuestion[];
}

function buildDefaultServerOsn2025Packets(): ServerOsnPacket[] {
  const nowIso = new Date().toISOString();
  const combined = [...OSN_2025_DATA_A, ...OSN_2025_DATA_B, ...OSN_2025_DATA_C];
  return combined.map((pkt) => ({
    ...pkt,
    publishedByName: pkt.publishedByName || 'Bank Soal OSN 2025 (Puspresnas)',
    publishedByEmail: pkt.publishedByEmail || '',
    publishedAt: pkt.publishedAt || '',
    updatedAt: nowIso,
    questions: pkt.questions.map((q) => ({
      ...q,
      options: q.options ? q.options.map((o) => ({ ...o })) : undefined,
    })) as ServerBankSoalQuestion[],
  }));
}

let memoryOsnSeededVersion = '';
let lastOsnStorageBackend: 'osn_bank_soal' | 'workspace_state' | 'memory' = 'memory';

interface ActiveOsnTokenRecord {
  token: string;
  branchName: string;
  issuedAt: string;
  expiresAt: string;
  durationMinutes: number;
  issuedByName?: string;
  issuedByEmail?: string;
}

interface ServerOsnPembinaLink {
  id: string;
  branchName: string;
  title: string;
  url: string;
  notes?: string;
  provider: 'youtube' | 'gdrive' | 'vimeo' | 'direct-video' | 'link';
  embedUrl: string | null;
  pembimbingName: string;
  pembimbingEmail: string;
  createdAt: string;
}

interface ServerOsnTopicStat {
  topic: string;
  total: number;
  correct: number;
  percentage: number;
}

const memoryOsnFallback: {
  packets: ServerOsnPacket[];
  tokens: ActiveOsnTokenRecord[];
  submissions: Array<Record<string, unknown>>;
  links: ServerOsnPembinaLink[];
} = {
  packets: [],
  tokens: [],
  submissions: [],
  links: [],
};

const memoryCompletedOsnLocks = new Set<string>();
const osnVerifyAttemptTracker = new Map<string, { count: number; resetAt: number }>();
const osnEvalLookupTracker = new Map<string, { count: number; resetAt: number }>();

function sameEmail(a?: unknown, b?: unknown): boolean {
  const ea = String(a || '').trim().toLowerCase();
  const eb = String(b || '').trim().toLowerCase();
  return Boolean(ea && eb && ea === eb);
}

function isOsnAdminUser(user?: AuthenticatedUser): boolean {
  if (!user) return false;
  return isPrimaryOwnerEmail(user.email) || user.roles.includes('admin_sekolah');
}

function canManageOsn(user?: AuthenticatedUser): boolean {
  if (!user) return false;
  return isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== 'murid');
}

function buildOsnAutoEvaluationServer(params: {
  studentName: string;
  branchName: string;
  score: number;
  kktp: number;
  pgCorrect: number;
  pgTotal: number;
  uraianTotal: number;
  topicStats: ServerOsnTopicStat[];
  durationUsedSeconds?: number;
}): {
  masteredTopics: string[];
  weakTopics: string[];
  autoEvaluationText: string;
} {
  const masteredTopics = params.topicStats.filter((t) => t.percentage >= 75).map((t) => t.topic);
  const weakTopics = params.topicStats.filter((t) => t.percentage < 75).map((t) => t.topic);

  if (params.pgTotal <= 0) {
    return {
      masteredTopics,
      weakTopics,
      autoEvaluationText:
        `${params.studentName} telah menyelesaikan ${params.uraianTotal} butir soal uraian pada Pembinaan OSN cabang ${params.branchName}. ` +
        `Deskripsi capaian akhir akan diperbarui setelah Guru Pembimbing menyelesaikan koreksi rubrik uraian.`,
    };
  }

  let opening = '';
  let recommendation = '';
  if (params.score >= Math.max(85, params.kktp)) {
    opening = `${params.studentName} menunjukkan penguasaan yang sangat baik pada Pembinaan OSN ${params.branchName} dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, melampaui target ${params.kktp}).`;
    recommendation = 'Rekomendasi: tingkatkan ke latihan soal OSN tingkat Kabupaten/Provinsi dengan tingkat kesulitan tinggi dan pembatasan waktu ketat.';
  } else if (params.score >= params.kktp) {
    opening = `${params.studentName} telah mencapai target Pembinaan OSN ${params.branchName} dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, target ${params.kktp}).`;
    recommendation = 'Rekomendasi: pertahankan konsistensi latihan soal bertingkat sedang–sulit dan perdalam pembahasan pada materi yang masih keliru.';
  } else if (params.score >= Math.max(0, params.kktp - 15)) {
    opening = `${params.studentName} hampir mencapai target Pembinaan OSN ${params.branchName} dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, target ${params.kktp}).`;
    recommendation = 'Rekomendasi: ulangi konsep inti pada topik yang masih lemah dan kerjakan kembali paket latihan serupa bersama pembimbing.';
  } else {
    opening = `${params.studentName} masih memerlukan penguatan konsep dasar pada Pembinaan OSN ${params.branchName} dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, target ${params.kktp}).`;
    recommendation = 'Rekomendasi: fokuskan pendampingan pada materi fondasi melalui link materi dari pembimbing sebelum lanjut ke soal bertipe olimpiade.';
  }

  const strengthText = masteredTopics.length > 0 ? `Topik yang sudah dikuasai dengan baik: ${masteredTopics.join(', ')}.` : '';
  const weaknessText = weakTopics.length > 0 ? `Topik yang perlu diperdalam kembali: ${weakTopics.join(', ')}.` : '';
  const uraianNote = params.uraianTotal > 0 ? `Terdapat ${params.uraianTotal} soal uraian yang menunggu penilaian manual pembimbing.` : '';

  return {
    masteredTopics,
    weakTopics,
    autoEvaluationText: [opening, strengthText, weaknessText, uraianNote, recommendation].filter(Boolean).join(' '),
  };
}

function detectSafeOsnLinkMeta(rawUrl: string): {
  safeUrl: string | null;
  provider: 'youtube' | 'gdrive' | 'vimeo' | 'direct-video' | 'link';
  embedUrl: string | null;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { safeUrl: null, provider: 'link', embedUrl: null };
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return { safeUrl: null, provider: 'link', embedUrl: null };
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { safeUrl: null, provider: 'link', embedUrl: null };
  }
  const safeUrl = parsed.toString();
  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');

  if (host === 'youtu.be' || host.endsWith('youtube.com')) {
    let vid = '';
    if (host === 'youtu.be') {
      vid = parsed.pathname.slice(1).split('/')[0];
    } else if (parsed.searchParams.get('v')) {
      vid = parsed.searchParams.get('v') || '';
    } else {
      const m = parsed.pathname.match(/\/(?:embed|shorts|live)\/([^/?#]+)/i);
      if (m?.[1]) vid = m[1];
    }
    if (/^[A-Za-z0-9_-]{6,20}$/.test(vid)) {
      return { safeUrl, provider: 'youtube', embedUrl: `https://www.youtube.com/embed/${vid}` };
    }
    return { safeUrl, provider: 'youtube', embedUrl: null };
  }

  if (host === 'drive.google.com') {
    const m = parsed.pathname.match(/\/file\/d\/([^/?#]+)/i);
    if (m?.[1]) {
      return { safeUrl, provider: 'gdrive', embedUrl: `https://drive.google.com/file/d/${m[1]}/preview` };
    }
    return { safeUrl, provider: 'gdrive', embedUrl: null };
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const m = parsed.pathname.match(/\/(?:video\/)?(\d+)/);
    if (m?.[1]) {
      return { safeUrl, provider: 'vimeo', embedUrl: `https://player.vimeo.com/video/${m[1]}` };
    }
    return { safeUrl, provider: 'vimeo', embedUrl: null };
  }

  if (/\.(mp4|webm|ogg)(\?|$)/i.test(parsed.pathname)) {
    return { safeUrl, provider: 'direct-video', embedUrl: safeUrl };
  }

  return { safeUrl, provider: 'link', embedUrl: null };
}

function buildOsnLockKeys(params: { packetId: string; examNumber: string; studentName: string }): string[] {
  const keys: string[] = [];
  const pkt = params.packetId.trim().toLowerCase();
  const no = params.examNumber.trim().toLowerCase().replace(/\s+/g, '');
  const name = params.studentName.trim().toLowerCase().replace(/\s+/g, ' ');
  if (no) keys.push(`osn::${pkt}::no::${no}`);
  if (name) keys.push(`osn::${pkt}::name::${name}`);
  return keys;
}

function signOsnSessionToken(payload: {
  scope: 'osn';
  packetId: string;
  branchName: string;
  studentName: string;
  examNumber: string;
  className?: string;
  tokenUsed: string;
  issuedByEmail?: string;
  issuedByName?: string;
  expiresAtMs: number;
}): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', EXAM_SEMESTER_SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyOsnSessionToken(token: string): {
  scope: 'osn';
  packetId: string;
  branchName: string;
  studentName: string;
  examNumber: string;
  className?: string;
  tokenUsed: string;
  issuedByEmail?: string;
  issuedByName?: string;
  expiresAtMs: number;
} | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expectedSig = crypto
    .createHmac('sha256', EXAM_SEMESTER_SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as Record<string, unknown>;
    if (payload.scope !== 'osn') return null;
    if (typeof payload.expiresAtMs !== 'number' || payload.expiresAtMs < Date.now()) return null;
    if (typeof payload.packetId !== 'string' || !payload.packetId) return null;
    return {
      scope: 'osn',
      packetId: payload.packetId,
      branchName: String(payload.branchName || ''),
      studentName: String(payload.studentName || ''),
      examNumber: String(payload.examNumber || ''),
      className: payload.className ? String(payload.className) : undefined,
      tokenUsed: String(payload.tokenUsed || ''),
      issuedByEmail: payload.issuedByEmail ? String(payload.issuedByEmail) : undefined,
      issuedByName: payload.issuedByName ? String(payload.issuedByName) : undefined,
      expiresAtMs: payload.expiresAtMs,
    };
  } catch {
    return null;
  }
}

function mapRowToServerOsnPacket(row: Record<string, unknown>): ServerOsnPacket {
  const rawStage = String(row.stage || 'OSNK').toUpperCase();
  const stage: OsnStageId =
    rawStage === 'OSNP' || rawStage === 'SEMIFINAL' || rawStage === 'NASIONAL' ? rawStage : 'OSNK';
  const stageMeta = getOsnStageMeta(stage);
  const volume: OsnVolume = row.volume === 'Jilid 2' ? 'Jilid 2' : stageMeta.volume;
  const status: OsnPacketStatus = row.status === 'published' ? 'published' : 'draft';
  const rawQuestions = Array.isArray(row.questions_json) ? (row.questions_json as ServerBankSoalQuestion[]) : [];
  return {
    id: String(row.id || ''),
    branchName: String(row.branch_name || 'Matematika'),
    stage,
    volume,
    title: String(row.title || `${stageMeta.label} ${row.branch_name || ''}`),
    academicYear: String(row.academic_year || '2025/2026'),
    durationMinutes: Number(row.duration_minutes || stageMeta.defaultDurationMinutes || 90),
    kktp: Number(row.kktp || stageMeta.defaultKktp || 75),
    instructions: String(row.instructions || ''),
    status,
    showExplanationAfterSubmit:
      typeof row.show_explanation_after_submit === 'boolean' ? row.show_explanation_after_submit : true,
    pdfUrl: String(row.pdf_url || stageMeta.pdfUrl || OSN_PDF_JILID_1),
    pdfPage: Number(row.pdf_page || 1),
    sourceLabel: String(row.source_label || `${stageMeta.label} 2025`),
    keyVerificationNote: row.key_verification_note ? String(row.key_verification_note) : undefined,
    seedVersion: row.seed_version ? String(row.seed_version) : undefined,
    publishedByName: String(row.published_by_name || ''),
    publishedByEmail: row.published_by_email ? String(row.published_by_email) : undefined,
    publishedAt: row.published_at ? String(row.published_at) : '',
    updatedAt: row.updated_at ? String(row.updated_at) : undefined,
    questions: rawQuestions,
  };
}

function mapServerOsnPacketToRow(packet: ServerOsnPacket, actorEmail?: string) {
  const nowIso = new Date().toISOString();
  return {
    id: packet.id,
    branch_name: packet.branchName,
    stage: packet.stage,
    volume: packet.volume,
    title: packet.title,
    academic_year: packet.academicYear,
    duration_minutes: packet.durationMinutes,
    kktp: packet.kktp,
    instructions: packet.instructions,
    status: packet.status,
    show_explanation_after_submit: Boolean(packet.showExplanationAfterSubmit),
    pdf_url: packet.pdfUrl || OSN_PDF_JILID_1,
    pdf_page: Number(packet.pdfPage || 1),
    source_label: packet.sourceLabel || `${packet.stage} 2025`,
    key_verification_note: packet.keyVerificationNote || null,
    seed_version: packet.seedVersion || OSN_SEED_VERSION,
    questions_json: packet.questions,
    published_by_name: packet.publishedByName || null,
    published_by_email: packet.publishedByEmail || actorEmail || null,
    published_at: packet.status === 'published' ? packet.publishedAt || nowIso : packet.publishedAt || null,
    updated_at: nowIso,
  };
}

function ensureMemoryOsnSeeded(): ServerOsnPacket[] {
  if (memoryOsnSeededVersion !== OSN_SEED_VERSION || memoryOsnFallback.packets.length === 0) {
    memoryOsnFallback.packets = buildDefaultServerOsn2025Packets();
    memoryOsnSeededVersion = OSN_SEED_VERSION;
  }
  return memoryOsnFallback.packets;
}

function isMissingOsnTableError(err: { code?: string; message?: string } | null): boolean {
  if (!err) return false;
  const code = String(err.code || '');
  const msg = String(err.message || '').toLowerCase();
  return (
    code === '42P01' ||
    code === 'PGRST205' ||
    msg.includes('could not find the table') ||
    msg.includes('relation "public.osn_bank_soal" does not exist') ||
    msg.includes('osn_bank_soal') && msg.includes('does not exist')
  );
}

async function readAllOsnBankPackets(): Promise<ServerOsnPacket[]> {
  const cached = getCachedResponse<ServerOsnPacket[]>('osn_bank_soal_all');
  if (cached && cached.length > 0) return cached;

  const admin = createSupabaseAdminClient();
  if (!admin) {
    lastOsnStorageBackend = 'memory';
    return ensureMemoryOsnSeeded();
  }

  // 1. Coba tabel tunggal resmi `public.osn_bank_soal`
  try {
    const { data, error } = await admin
      .from('osn_bank_soal')
      .select('*')
      .order('branch_name', { ascending: true });

    if (!error) {
      const rows = Array.isArray(data) ? data.map((r) => mapRowToServerOsnPacket(r as Record<string, unknown>)) : [];
      const hasCurrentSeed = rows.some((r) => r.seedVersion === OSN_SEED_VERSION);
      if (rows.length > 0 && hasCurrentSeed) {
        memoryOsnFallback.packets = rows;
        memoryOsnSeededVersion = OSN_SEED_VERSION;
        lastOsnStorageBackend = 'osn_bank_soal';
        setCachedResponse('osn_bank_soal_all', rows, 10_000);
        return rows;
      }
      // Auto-seed / perbarui dengan 36 paket resmi OSN 2025 Jilid 1 & 2
      const seeded = buildDefaultServerOsn2025Packets();
      const upsertRows = seeded.map((p) => mapServerOsnPacketToRow(p, PRIMARY_OWNER_EMAILS[0]));
      await admin.from('osn_bank_soal').upsert(upsertRows, { onConflict: 'id' });
      memoryOsnFallback.packets = seeded;
      memoryOsnSeededVersion = OSN_SEED_VERSION;
      lastOsnStorageBackend = 'osn_bank_soal';
      setCachedResponse('osn_bank_soal_all', seeded, 10_000);
      return seeded;
    }

    if (!isMissingOsnTableError(error)) {
      console.warn('[osn_bank_soal] read warning:', error.message);
    }
  } catch (err) {
    console.warn('[osn_bank_soal] table check fallback:', err instanceof Error ? err.message : err);
  }

  // 2. Fallback tunggal di `curriculum_workspace_state` key `'osn_bank_soal'`
  const { data: wsData, error: wsError } = await admin
    .from('curriculum_workspace_state')
    .select('state_json')
    .eq('workspace_key', 'osn_bank_soal')
    .maybeSingle();

  if (!wsError && wsData?.state_json && typeof wsData.state_json === 'object') {
    const state = wsData.state_json as { packets?: unknown; seedVersion?: unknown };
    const raw = Array.isArray(state.packets) ? (state.packets as ServerOsnPacket[]) : [];
    const hasCurrentSeed = state.seedVersion === OSN_SEED_VERSION || raw.some((r) => r.seedVersion === OSN_SEED_VERSION);
    if (raw.length > 0 && hasCurrentSeed) {
      const normalized = raw.map((p) => {
        const meta = getOsnStageMeta(p.stage || 'OSNK');
        return {
          ...p,
          stage: (p.stage || 'OSNK') as OsnStageId,
          volume: (p.volume || meta.volume) as OsnVolume,
          status: (p.status === 'published' ? 'published' : 'draft') as OsnPacketStatus,
          pdfUrl: p.pdfUrl || meta.pdfUrl,
          pdfPage: Number(p.pdfPage || 1),
          sourceLabel: p.sourceLabel || meta.label,
        };
      });
      memoryOsnFallback.packets = normalized;
      memoryOsnSeededVersion = OSN_SEED_VERSION;
      lastOsnStorageBackend = 'workspace_state';
      setCachedResponse('osn_bank_soal_all', normalized, 10_000);
      return normalized;
    }
  }

  // Auto-seed / ganti paket lama dengan 36 paket resmi OSN 2025 Jilid 1 & 2
  const seeded = buildDefaultServerOsn2025Packets();
  await writeAllOsnBankPackets(seeded, { email: PRIMARY_OWNER_EMAILS[0] });
  return seeded;
}

async function writeAllOsnBankPackets(
  packets: ServerOsnPacket[],
  actor: { email?: string },
): Promise<{ persistedRemote: boolean; backend: string; errorMessage?: string }> {
  memoryOsnFallback.packets = packets;
  memoryOsnSeededVersion = OSN_SEED_VERSION;
  invalidateCachedResponse('osn_bank_soal_all');
  invalidateCachedResponse('osn_published_internal');

  const admin = createSupabaseAdminClient();
  if (!admin) {
    lastOsnStorageBackend = 'memory';
    return { persistedRemote: false, backend: 'memory', errorMessage: 'Supabase belum dikonfigurasi.' };
  }

  const nowIso = new Date().toISOString();
  // Coba tulis ke tabel tunggal `public.osn_bank_soal`
  try {
    const upsertRows = packets.map((p) => mapServerOsnPacketToRow(p, actor.email));
    const { error } = await admin.from('osn_bank_soal').upsert(upsertRows, { onConflict: 'id' });
    if (!error) {
      lastOsnStorageBackend = 'osn_bank_soal';
      setCachedResponse('osn_bank_soal_all', packets, 10_000);
      return { persistedRemote: true, backend: 'osn_bank_soal' };
    }
    if (!isMissingOsnTableError(error)) {
      console.warn('[osn_bank_soal] upsert warning:', error.message);
    }
  } catch (err) {
    console.warn('[osn_bank_soal] upsert fallback:', err instanceof Error ? err.message : err);
  }

  // Fallback tunggal di `curriculum_workspace_state` key `'osn_bank_soal'`
  const { error: wsError } = await admin.from('curriculum_workspace_state').upsert(
    {
      workspace_key: 'osn_bank_soal',
      owner_email: actor.email || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `OSN25-${Date.now()}`,
      state_json: { packets, seedVersion: OSN_SEED_VERSION, updatedAt: nowIso },
      updated_by_email: actor.email || null,
      updated_at: nowIso,
    },
    { onConflict: 'workspace_key' },
  );

  if (wsError) {
    lastOsnStorageBackend = 'memory';
    return { persistedRemote: false, backend: 'memory', errorMessage: wsError.message };
  }
  lastOsnStorageBackend = 'workspace_state';
  setCachedResponse('osn_bank_soal_all', packets, 10_000);
  return { persistedRemote: true, backend: 'workspace_state' };
}

async function upsertSingleOsnBankPacket(
  packet: ServerOsnPacket,
  actor: { email?: string },
): Promise<{ persistedRemote: boolean; backend: string; packets: ServerOsnPacket[]; errorMessage?: string }> {
  const current = await readAllOsnBankPackets();
  const nextPacket: ServerOsnPacket = {
    ...packet,
    seedVersion: packet.seedVersion || OSN_SEED_VERSION,
    updatedAt: new Date().toISOString(),
  };
  const updatedList = [nextPacket, ...current.filter((p) => p.id !== nextPacket.id)];
  const saved = await writeAllOsnBankPackets(updatedList, actor);
  return { ...saved, packets: updatedList };
}

async function readOsnPublishedPackets(): Promise<ServerOsnPacket[]> {
  const all = await readAllOsnBankPackets();
  return all.filter((p) => p.status === 'published');
}

async function readOsnActiveTokens(): Promise<ActiveOsnTokenRecord[]> {
  const nowMs = Date.now();
  const admin = createSupabaseAdminClient();
  if (!admin) {
    memoryOsnFallback.tokens = memoryOsnFallback.tokens.filter(
      (t) => new Date(t.expiresAt).getTime() > nowMs,
    );
    return memoryOsnFallback.tokens;
  }
  try {
    const { data } = await admin
      .from('curriculum_workspace_state')
      .select('state_json')
      .eq('workspace_key', 'osn_active_tokens')
      .maybeSingle();
    const raw = (data?.state_json as { tokens?: unknown } | null)?.tokens;
    const list = Array.isArray(raw) ? (raw as ActiveOsnTokenRecord[]) : memoryOsnFallback.tokens;
    const valid = list.filter((t) => t && t.token && new Date(t.expiresAt).getTime() > nowMs);
    memoryOsnFallback.tokens = valid;
    return valid;
  } catch {
    return memoryOsnFallback.tokens.filter((t) => new Date(t.expiresAt).getTime() > nowMs);
  }
}

async function writeOsnActiveTokens(tokens: ActiveOsnTokenRecord[], actorEmail?: string): Promise<boolean> {
  const nowMs = Date.now();
  const pruned = tokens.filter((t) => new Date(t.expiresAt).getTime() > nowMs).slice(0, 120);
  memoryOsnFallback.tokens = pruned;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = new Date().toISOString();
  const { error } = await admin.from('curriculum_workspace_state').upsert(
    {
      workspace_key: 'osn_active_tokens',
      owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `OSNT-${Date.now()}`,
      state_json: { tokens: pruned, updatedAt: nowIso },
      updated_by_email: actorEmail || null,
      updated_at: nowIso,
    },
    { onConflict: 'workspace_key' },
  );
  return !error;
}

async function readOsnPembinaLinks(): Promise<ServerOsnPembinaLink[]> {
  const admin = createSupabaseAdminClient();
  if (!admin) return memoryOsnFallback.links;
  try {
    const { data } = await admin
      .from('curriculum_workspace_state')
      .select('state_json')
      .eq('workspace_key', 'osn_pembina_links')
      .maybeSingle();
    const raw = (data?.state_json as { links?: unknown } | null)?.links;
    const list = Array.isArray(raw) ? (raw as ServerOsnPembinaLink[]) : memoryOsnFallback.links;
    memoryOsnFallback.links = list;
    return list;
  } catch {
    return memoryOsnFallback.links;
  }
}

async function writeOsnPembinaLinks(links: ServerOsnPembinaLink[], actorEmail?: string): Promise<boolean> {
  const trimmed = links.slice(0, 200);
  memoryOsnFallback.links = trimmed;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = new Date().toISOString();
  const { error } = await admin.from('curriculum_workspace_state').upsert(
    {
      workspace_key: 'osn_pembina_links',
      owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `OSNL-${Date.now()}`,
      state_json: { links: trimmed, updatedAt: nowIso },
      updated_by_email: actorEmail || null,
      updated_at: nowIso,
    },
    { onConflict: 'workspace_key' },
  );
  return !error;
}

function stripOsnKeys(packet: ServerOsnPacket, options?: { hideQuestions?: boolean }) {
  const stageMeta = getOsnStageMeta(packet.stage || 'OSNK');
  return {
    id: packet.id,
    title: packet.title,
    branchName: packet.branchName,
    stage: packet.stage || 'OSNK',
    volume: packet.volume || stageMeta.volume,
    academicYear: packet.academicYear,
    durationMinutes: packet.durationMinutes,
    kktp: packet.kktp,
    instructions: packet.instructions,
    status: packet.status || 'draft',
    showExplanationAfterSubmit: Boolean(packet.showExplanationAfterSubmit),
    pdfUrl: packet.pdfUrl || stageMeta.pdfUrl,
    pdfPage: Number(packet.pdfPage || 1),
    sourceLabel: packet.sourceLabel || stageMeta.label,
    keyVerificationNote: packet.keyVerificationNote,
    publishedByName: packet.publishedByName,
    publishedAt: packet.publishedAt,
    updatedAt: packet.updatedAt,
    questionCount: packet.questions.length,
    pgCount: packet.questions.filter((q) => q.type === 'PG').length,
    uraianCount: packet.questions.filter((q) => q.type === 'Uraian').length,
    questions: options?.hideQuestions
      ? []
      : packet.questions.map((q) => ({
          id: q.id,
          subjectName: q.subjectName,
          type: q.type,
          difficulty: q.difficulty,
          topic: q.topic,
          tpCode: q.tpCode,
          questionText: q.questionText,
          options: q.options,
        })),
  };
}

async function readAllOsnSubmissionsInternal(): Promise<Array<Record<string, unknown>>> {
  const admin = createSupabaseAdminClient();
  let rows: Array<Record<string, unknown>> = [...memoryOsnFallback.submissions];

  if (admin) {
    const { data } = await admin
      .from('app_user_documents')
      .select('id, content_json, updated_at')
      .eq('doc_type', 'osn_submission')
      .order('updated_at', { ascending: false })
      .limit(500);
    if (Array.isArray(data) && data.length > 0) {
      const remote = data
        .filter((d) => d.content_json && typeof d.content_json === 'object')
        .map((d) => ({
          ...(d.content_json as Record<string, unknown>),
          id: String(d.id),
        }));
      const seen = new Set(remote.map((r) => String(r.id)));
      rows = [...remote, ...rows.filter((r) => !seen.has(String(r.id)))];
    }
  }
  return rows;
}

function hydrateSubmissionEvaluation(rec: Record<string, unknown>): Record<string, unknown> {
  if (typeof rec.autoEvaluationText === 'string' && rec.autoEvaluationText.trim()) {
    return rec;
  }
  const topicStats = Array.isArray(rec.topicStats) ? (rec.topicStats as ServerOsnTopicStat[]) : [];
  const auto = buildOsnAutoEvaluationServer({
    studentName: String(rec.studentName || 'Peserta'),
    branchName: String(rec.branchName || 'OSN'),
    score: Number(rec.score || 0),
    kktp: Number(rec.kktp || 75),
    pgCorrect: Number(rec.pgCorrect || 0),
    pgTotal: Number(rec.pgTotal || 0),
    uraianTotal: Number(rec.uraianTotal || 0),
    topicStats,
    durationUsedSeconds: typeof rec.durationUsedSeconds === 'number' ? rec.durationUsedSeconds : undefined,
  });
  return {
    ...rec,
    topicStats,
    masteredTopics: auto.masteredTopics,
    weakTopics: auto.weakTopics,
    autoEvaluationText: auto.autoEvaluationText,
    evaluationStatus: rec.evaluationStatus || 'Evaluasi Otomatis',
  };
}

async function hasCompletedOsnPacket(params: {
  packetId: string;
  examNumber: string;
  studentName: string;
}): Promise<boolean> {
  const keys = buildOsnLockKeys(params);
  if (keys.some((k) => memoryCompletedOsnLocks.has(k))) return true;

  const normNo = params.examNumber.trim().toLowerCase().replace(/\s+/g, '');
  const normName = params.studentName.trim().toLowerCase().replace(/\s+/g, ' ');
  const matches = (rec: Record<string, unknown>) => {
    if (String(rec.packetId || '') !== params.packetId) return false;
    const recNo = String(rec.examNumber || '').trim().toLowerCase().replace(/\s+/g, '');
    const recName = String(rec.studentName || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (normNo && recNo && normNo === recNo) return true;
    if (normName && recName && normName === recName) return true;
    return false;
  };

  if (memoryOsnFallback.submissions.some(matches)) {
    keys.forEach((k) => memoryCompletedOsnLocks.add(k));
    return true;
  }

  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  try {
    const { data, error } = await admin
      .from('app_user_documents')
      .select('content_json')
      .eq('doc_type', 'osn_submission')
      .order('updated_at', { ascending: false })
      .limit(500);
    if (error || !Array.isArray(data)) return false;
    const found = data.some((row) =>
      row.content_json && typeof row.content_json === 'object'
        ? matches(row.content_json as Record<string, unknown>)
        : false,
    );
    if (found) keys.forEach((k) => memoryCompletedOsnLocks.add(k));
    return found;
  } catch {
    return false;
  }
}

const osnQuestionSchema = z.object({
  id: z.string().min(1).max(160),
  subjectName: z.string().min(2).max(120),
  type: z.enum(['PG', 'Uraian']),
  difficulty: z.enum(['Mudah', 'Sedang', 'Sulit']),
  topic: z.string().min(1).max(160),
  tpCode: z.string().max(40).optional(),
  semesterTag: z.enum(['Ganjil', 'Genap', 'Semua']).optional(),
  questionText: z.string().min(3).max(4000),
  options: z
    .array(z.object({ key: z.enum(['A', 'B', 'C', 'D', 'E']), text: z.string().min(1).max(800) }))
    .optional(),
  correctAnswer: z.enum(['A', 'B', 'C', 'D', 'E']).optional(),
  explanation: z.string().max(3000).optional(),
  rubric: z.string().max(2000).optional(),
  modelAnswer: z.string().max(3000).optional(),
  isAiGenerated: z.boolean().optional(),
});

const osnPacketInputSchema = z.object({
  id: z.string().min(2).max(180),
  title: z.string().min(2).max(200),
  branchName: z.string().min(2).max(120),
  stage: z.enum(['OSNK', 'OSNP', 'SEMIFINAL', 'NASIONAL']).optional(),
  volume: z.enum(['Jilid 1', 'Jilid 2']).optional(),
  academicYear: z.string().min(4).max(30),
  durationMinutes: z.number().int().min(5).max(300),
  kktp: z.number().int().min(1).max(100),
  instructions: z.string().min(2).max(2000),
  status: z.enum(['draft', 'published']).optional(),
  showExplanationAfterSubmit: z.boolean().default(true),
  pdfUrl: z.string().max(500).optional(),
  pdfPage: z.number().int().min(1).max(2000).optional(),
  sourceLabel: z.string().max(250).optional(),
  keyVerificationNote: z.string().max(1000).optional(),
  publishedByName: z.string().max(150).optional(),
  publishedByEmail: z.string().max(180).optional(),
  publishedAt: z.string().optional(),
  questions: z.array(osnQuestionSchema).min(1, 'Minimal harus ada 1 butir soal OSN.').max(150),
});

// Ruang OSN Murid (HANYA paket berstatus 'published', tanpa kunci/pembahasan)
app.get('/api/osn/packets', async (req, res) => {
  const branchName = String(req.query.branchName || '').trim();
  const stage = String(req.query.stage || '').trim().toUpperCase();
  let list = await readOsnPublishedPackets();
  if (branchName && branchName !== 'Semua Cabang') {
    list = list.filter((p) => p.branchName === branchName);
  }
  if (stage && stage !== 'SEMUA TAHAP' && stage !== 'ALL') {
    list = list.filter((p) => (p.stage || 'OSNK') === stage);
  }
  res.json({ data: list.map((p) => stripOsnKeys(p, { hideQuestions: true })) });
});

// Ruang Pembimbing OSN (SATU SUMBER: seluruh paket draf & dipublikasikan lengkap dengan kunci & pembahasan)
app.get('/api/osn/staff/packets', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembimbing OSN, Waka, atau Admin sekolah yang dapat mengakses bank soal OSN lengkap.',
    });
    return;
  }
  const branchName = String(req.query.branchName || '').trim();
  const stage = String(req.query.stage || '').trim().toUpperCase();
  let list = await readAllOsnBankPackets();
  if (branchName && branchName !== 'Semua Cabang') {
    list = list.filter((p) => p.branchName === branchName);
  }
  if (stage && stage !== 'SEMUA TAHAP' && stage !== 'ALL') {
    list = list.filter((p) => (p.stage || 'OSNK') === stage);
  }
  const stageOrder: Record<string, number> = { OSNK: 1, OSNP: 2, SEMIFINAL: 3, NASIONAL: 4 };
  list.sort((a, b) => {
    const cmpBranch = a.branchName.localeCompare(b.branchName, 'id');
    if (cmpBranch !== 0) return cmpBranch;
    return (stageOrder[a.stage] || 9) - (stageOrder[b.stage] || 9);
  });
  res.json({ data: list, storageBackend: lastOsnStorageBackend, seedVersion: OSN_SEED_VERSION });
});

// Simpan perubahan 1 paket OSN langsung di database tunggal `osn_bank_soal`
app.post('/api/osn/staff/packets/save', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembimbing OSN, Waka, atau Admin sekolah yang dapat mengubah bank soal OSN.',
    });
    return;
  }
  const parsed = z.object({ packet: osnPacketInputSchema }).safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Format paket OSN tidak valid.',
    });
    return;
  }

  const all = await readAllOsnBankPackets();
  const existing = all.find((p) => p.id === parsed.data.packet.id);
  const stage: OsnStageId = parsed.data.packet.stage || existing?.stage || 'OSNK';
  const stageMeta = getOsnStageMeta(stage);
  const nextStatus: OsnPacketStatus = parsed.data.packet.status || existing?.status || 'draft';

  const nextPacket: ServerOsnPacket = {
    ...existing,
    ...parsed.data.packet,
    stage,
    volume: parsed.data.packet.volume || existing?.volume || stageMeta.volume,
    status: nextStatus,
    pdfUrl: parsed.data.packet.pdfUrl || existing?.pdfUrl || stageMeta.pdfUrl,
    pdfPage: parsed.data.packet.pdfPage || existing?.pdfPage || 1,
    sourceLabel: parsed.data.packet.sourceLabel || existing?.sourceLabel || stageMeta.label,
    keyVerificationNote: parsed.data.packet.keyVerificationNote ?? existing?.keyVerificationNote,
    seedVersion: OSN_SEED_VERSION,
    publishedByName:
      nextStatus === 'published'
        ? parsed.data.packet.publishedByName || existing?.publishedByName || user.fullName
        : existing?.publishedByName || parsed.data.packet.publishedByName || user.fullName,
    publishedByEmail:
      nextStatus === 'published'
        ? existing?.publishedByEmail || user.email
        : existing?.publishedByEmail || user.email,
    publishedAt:
      nextStatus === 'published'
        ? existing?.publishedAt || new Date().toISOString()
        : existing?.publishedAt || '',
    updatedAt: new Date().toISOString(),
  };

  const saved = await upsertSingleOsnBankPacket(nextPacket, { email: user.email });
  res.json({
    data: nextPacket,
    persistedRemote: saved.persistedRemote,
    storageBackend: saved.backend,
    message: `Perubahan paket "${nextPacket.title}" tersimpan di database tunggal osn_bank_soal.`,
  });
});

// Ubah status publikasi (draft/published) & konfirmasi tampil kunci/pembahasan setelah submit
app.patch('/api/osn/staff/packets/:id/visibility', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembimbing OSN, Waka, atau Admin sekolah yang dapat mengatur publikasi paket OSN.',
    });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const parsed = z
    .object({
      status: z.enum(['draft', 'published']).optional(),
      showExplanationAfterSubmit: z.boolean().optional(),
      durationMinutes: z.number().int().min(5).max(300).optional(),
      kktp: z.number().int().min(1).max(100).optional(),
      title: z.string().trim().min(2).max(200).optional(),
      instructions: z.string().trim().min(2).max(2000).optional(),
    })
    .safeParse(req.body || {});

  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Pengaturan visibilitas tidak valid.',
    });
    return;
  }

  const all = await readAllOsnBankPackets();
  const existing = all.find((p) => p.id === targetId);
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Paket OSN tidak ditemukan di database.' });
    return;
  }

  const nextStatus: OsnPacketStatus = parsed.data.status ?? existing.status;
  const nextPacket: ServerOsnPacket = {
    ...existing,
    status: nextStatus,
    showExplanationAfterSubmit:
      typeof parsed.data.showExplanationAfterSubmit === 'boolean'
        ? parsed.data.showExplanationAfterSubmit
        : existing.showExplanationAfterSubmit,
    durationMinutes: parsed.data.durationMinutes ?? existing.durationMinutes,
    kktp: parsed.data.kktp ?? existing.kktp,
    title: parsed.data.title ?? existing.title,
    instructions: parsed.data.instructions ?? existing.instructions,
    publishedByName: nextStatus === 'published' ? user.fullName || existing.publishedByName : existing.publishedByName,
    publishedByEmail: nextStatus === 'published' ? user.email || existing.publishedByEmail : existing.publishedByEmail,
    publishedAt: nextStatus === 'published' ? new Date().toISOString() : existing.publishedAt,
    updatedAt: new Date().toISOString(),
  };

  const saved = await upsertSingleOsnBankPacket(nextPacket, { email: user.email });
  const message =
    parsed.data.status === 'published'
      ? `Paket "${nextPacket.title}" resmi dipublikasikan ke Ruang OSN Murid.`
      : parsed.data.status === 'draft'
        ? `Paket "${nextPacket.title}" ditarik ke status Draf (soal tetap tersimpan aman di database).`
        : typeof parsed.data.showExplanationAfterSubmit === 'boolean'
          ? parsed.data.showExplanationAfterSubmit
            ? `Kunci & pembahasan "${nextPacket.title}" dikonfirmasi TAMPIL setelah murid submit.`
            : `Kunci & pembahasan "${nextPacket.title}" DISEMBUNYIKAN setelah murid submit.`
          : `Pengaturan paket "${nextPacket.title}" berhasil diperbarui.`;

  res.json({
    data: nextPacket,
    persistedRemote: saved.persistedRemote,
    storageBackend: saved.backend,
    message,
  });
});

// Ganti / muat ulang seluruh bank soal OSN dengan 36 paket resmi OSN 2025 Jilid 1 & 2
app.post('/api/osn/staff/reset-2025', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembimbing OSN, Waka, atau Admin sekolah yang dapat memuat ulang Bank Soal OSN 2025.',
    });
    return;
  }
  const seeded = buildDefaultServerOsn2025Packets();
  const saved = await writeAllOsnBankPackets(seeded, { email: user.email });
  res.json({
    data: seeded,
    persistedRemote: saved.persistedRemote,
    storageBackend: saved.backend,
    message: `Berhasil memuat ulang ${seeded.length} paket resmi OSN 2025 Jilid 1 & 2 (9 cabang × 4 tahap) ke database tunggal.`,
  });
});

// Generator pembahasan & rubrik otomatis menggunakan Gemini AI server-side
app.post('/api/osn/staff/generate-explanation', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembimbing OSN, Waka, atau Admin sekolah yang dapat membuat pembahasan otomatis.',
    });
    return;
  }
  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: 'AI_UNAVAILABLE',
      message: 'Layanan AI pembuat pembahasan otomatis belum aktif di server. Anda tetap dapat mengedit pembahasan secara manual.',
    });
    return;
  }
  const schema = z.object({
    branchName: z.string().min(2).max(120),
    stage: z.enum(['OSNK', 'OSNP', 'SEMIFINAL', 'NASIONAL']).default('OSNK'),
    question: osnQuestionSchema,
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Data soal tidak valid.' });
    return;
  }

  const { branchName, stage, question } = parsed.data;
  const stageMeta = getOsnStageMeta(stage);
  const optionsText = question.options
    ? question.options.map((o) => `${o.key}. ${o.text}`).join('\n')
    : '(Soal Uraian / Isian)';

  const prompt = [
    `Anda adalah guru pembimbing Olimpiade Sains Nasional (OSN) SMA bidang ${branchName} (${stageMeta.label}).`,
    'Susun pembahasan yang jelas, akurat, langkah demi langkah, dan ringkas dalam Bahasa Indonesia.',
    'ATURAN PENULISAN: DILARANG menggunakan kode LaTeX (seperti \\frac, \\(, \\cdot, \\sqrt). Gunakan simbol Unicode bersih (×, ÷, √, ², ³, π, ≤, ≥, →, ∑, ±, °).',
    `Topik: ${question.topic}`,
    `Tipe: ${question.type}`,
    `Pertanyaan:\n${question.questionText}`,
    `Opsi:\n${optionsText}`,
    question.type === 'PG'
      ? `Kunci Jawaban Resmi: ${question.correctAnswer || '(verifikasi jawaban terbaik)'}`
      : `Kunci / Jawaban Acuan Saat Ini: ${question.modelAnswer || '(buatkan jawaban model)'}`,
    question.type === 'PG'
      ? 'Kembalikan JSON dengan field: { "explanation": "pembahasan langkah demi langkah..." }'
      : 'Kembalikan JSON dengan field: { "modelAnswer": "jawaban lengkap & jelas...", "rubric": "rubrik penskoran singkat..." }',
  ].join('\n\n');

  try {
    const schema =
      question.type === 'PG'
        ? {
            type: 'object',
            properties: {
              explanation: { type: 'string' },
            },
            required: ['explanation'],
          }
        : {
            type: 'object',
            properties: {
              modelAnswer: { type: 'string' },
              rubric: { type: 'string' },
            },
            required: ['modelAnswer', 'rubric'],
          };
    const result = await generateJsonWithGemini<{
      explanation?: string;
      modelAnswer?: string;
      rubric?: string;
    }>({
      prompt,
      systemInstruction:
        'Anda adalah guru pembimbing Olimpiade Sains Nasional (OSN) SMA SMAN 2 Buay Bahuga. Jawab selalu dalam Bahasa Indonesia yang jelas, ringkas, akurat, dan tanpa kode LaTeX. Gunakan simbol Unicode bersih (×, ÷, √, ², ³, π, ≤, ≥, →, ∑, ±, °).',
      schema,
      thinkingLevel: 'low',
    });
    const clean = (s?: string) => String(s || '').trim();
    res.json({
      explanation: clean(result?.explanation),
      modelAnswer: clean(result?.modelAnswer),
      rubric: clean(result?.rubric),
      message: 'Pembahasan otomatis berhasil dibuat. Silakan tinjau dan simpan perubahan.',
    });
  } catch (err) {
    res.status(502).json({
      error: 'AI_FAILED',
      message: err instanceof Error ? err.message : 'Gagal membuat pembahasan otomatis saat ini.',
    });
  }
});

// Kompatibilitas route lama: publikasikan & tarik langsung di tabel tunggal tanpa duplikasi / tanpa hapus soal
app.post('/api/osn/publish', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina OSN, Waka, atau Admin sekolah yang dapat memublikasikan paket OSN.',
    });
    return;
  }

  const parsed = z.object({ packet: osnPacketInputSchema }).safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Format paket OSN tidak valid.',
    });
    return;
  }

  const all = await readAllOsnBankPackets();
  const existing = all.find((p) => p.id === parsed.data.packet.id);
  const stage: OsnStageId = parsed.data.packet.stage || existing?.stage || 'OSNK';
  const stageMeta = getOsnStageMeta(stage);

  const nextPacket: ServerOsnPacket = {
    ...existing,
    ...parsed.data.packet,
    stage,
    volume: parsed.data.packet.volume || existing?.volume || stageMeta.volume,
    status: 'published',
    pdfUrl: parsed.data.packet.pdfUrl || existing?.pdfUrl || stageMeta.pdfUrl,
    pdfPage: parsed.data.packet.pdfPage || existing?.pdfPage || 1,
    sourceLabel: parsed.data.packet.sourceLabel || existing?.sourceLabel || stageMeta.label,
    seedVersion: OSN_SEED_VERSION,
    publishedByName: parsed.data.packet.publishedByName || user.fullName,
    publishedByEmail: user.email,
    publishedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const saveResult = await upsertSingleOsnBankPacket(nextPacket, { email: user.email });
  res.status(201).json({
    data: nextPacket,
    persistedRemote: saveResult.persistedRemote,
    storageBackend: saveResult.backend,
    message: `Paket "${nextPacket.title}" berhasil dipublikasikan ke Ruang OSN Murid (database tunggal).`,
  });
});

app.delete('/api/osn/published/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya pembina/guru yang dapat menarik paket OSN.' });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const current = await readAllOsnBankPackets();
  const existing = current.find((p) => p.id === targetId);
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Paket OSN tidak ditemukan.' });
    return;
  }
  if (!isOsnAdminUser(user) && existing.publishedByEmail && !sameEmail(existing.publishedByEmail, user.email)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya pembimbing pemilik paket ini yang dapat menarik publikasinya.' });
    return;
  }
  // Jangan hapus soal — cukup kembalikan status ke 'draft' pada penyimpanan tunggal
  await upsertSingleOsnBankPacket(
    { ...existing, status: 'draft', updatedAt: new Date().toISOString() },
    { email: user.email },
  );
  res.json({ message: 'Publikasi paket OSN telah ditarik ke status Draf (soal tetap tersimpan di database).' });
});

app.post('/api/osn/token/rotate', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina OSN, Waka, atau Admin sekolah yang dapat menerbitkan token OSN.',
    });
    return;
  }
  const schema = z.object({
    branchName: z.string().trim().min(2, 'Pilih cabang mata pelajaran OSN terlebih dahulu.').max(120),
    durationMinutes: z.number().int().min(5).max(240).default(90),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Input tidak valid.' });
    return;
  }

  const existing = await readOsnActiveTokens();
  const existingCodes = new Set(existing.map((t) => normalizeExamToken(t.token)));
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let token = '';
  for (let attempt = 0; attempt < 10; attempt++) {
    const bytes = crypto.randomBytes(6);
    let candidate = '';
    for (let i = 0; i < 6; i++) {
      candidate += chars[bytes[i] % chars.length];
    }
    if (!existingCodes.has(candidate)) {
      token = candidate;
      break;
    }
  }
  if (!token) {
    res.status(500).json({ error: 'TOKEN_GEN_FAILED', message: 'Gagal menghasilkan token unik. Silakan coba lagi.' });
    return;
  }

  const issuedAt = new Date().toISOString();
  const expiresAt = new Date(Date.now() + parsed.data.durationMinutes * 60 * 1000).toISOString();
  const record: ActiveOsnTokenRecord = {
    token,
    branchName: parsed.data.branchName,
    issuedAt,
    expiresAt,
    durationMinutes: parsed.data.durationMinutes,
    issuedByName: user.fullName,
    issuedByEmail: user.email,
  };

  // Ganti hanya token lama milik pembimbing yang sama pada cabang yang sama.
  const kept = existing.filter(
    (t) =>
      !(
        sameEmail(t.issuedByEmail, user.email) &&
        t.branchName.trim().toLowerCase() === parsed.data.branchName.trim().toLowerCase()
      ),
  );
  const persistedRemote = await writeOsnActiveTokens([record, ...kept], user.email);
  res.json({ ...record, persistedRemote });
});

app.get('/api/osn/tokens/active', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Akses token OSN hanya untuk Guru Pembina atau Admin.' });
    return;
  }
  const tokens = await readOsnActiveTokens();
  const includeAll = isOsnAdminUser(user) && String(req.query.scope || '') === 'all';
  const filtered = includeAll
    ? tokens
    : tokens.filter((t) => sameEmail(t.issuedByEmail, user.email));
  res.json({ data: filtered });
});

app.delete('/api/osn/tokens/:token', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Anda tidak memiliki izin mencabut token OSN.' });
    return;
  }
  const target = normalizeExamToken(String(req.params.token || ''));
  if (!target) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Kode token tidak valid.' });
    return;
  }
  const existing = await readOsnActiveTokens();
  const found = existing.find((t) => normalizeExamToken(t.token) === target);
  if (found && !isOsnAdminUser(user) && !sameEmail(found.issuedByEmail, user.email)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Token ini diterbitkan oleh pembimbing lain sehingga tidak dapat Anda cabut.' });
    return;
  }
  const next = existing.filter((t) => normalizeExamToken(t.token) !== target);
  await writeOsnActiveTokens(next, user.email);
  const mine = isOsnAdminUser(user) && String(req.query.scope || '') === 'all'
    ? next
    : next.filter((t) => sameEmail(t.issuedByEmail, user.email));
  res.json({ deleted: true, data: mine, message: `Token OSN ${target} berhasil dicabut.` });
});

app.post('/api/osn/verify-entry', async (req, res) => {
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown')
    .split(',')[0]
    .trim();
  const nowMs = Date.now();
  const tracker = osnVerifyAttemptTracker.get(ip);
  if (tracker && tracker.resetAt > nowMs && tracker.count >= 20) {
    res.status(429).json({
      error: 'TOO_MANY_ATTEMPTS',
      message: 'Terlalu banyak percobaan token OSN yang salah. Tunggu beberapa menit lalu minta token terbaru dari Guru Pembina.',
    });
    return;
  }

  const schema = z.object({
    packetId: z.string().min(1).max(180),
    studentName: z.string().trim().min(2, 'Nama lengkap peserta wajib diisi.').max(120),
    examNumber: z.string().trim().min(1, 'NISN / Nomor Peserta wajib diisi.').max(50),
    className: z.string().trim().max(40).optional(),
    token: z.string().trim().min(4, 'Masukkan token OSN dari Guru Pembina.').max(24),
    signatureDataUrl: z.string().max(800_000).optional(),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Lengkapi data peserta dan token OSN terlebih dahulu.',
    });
    return;
  }

  const packets = await readOsnPublishedPackets();
  const packet = packets.find((p) => p.id === parsed.data.packetId);
  if (!packet) {
    res.status(404).json({
      error: 'PACKET_NOT_FOUND',
      message: 'Paket pembinaan OSN tidak ditemukan atau belum dipublikasikan oleh Pembina.',
    });
    return;
  }

  const alreadyDone = await hasCompletedOsnPacket({
    packetId: packet.id,
    examNumber: parsed.data.examNumber,
    studentName: parsed.data.studentName,
  });
  if (alreadyDone) {
    res.status(409).json({
      error: 'ALREADY_COMPLETED',
      message: 'Anda sudah menyelesaikan paket pembinaan OSN ini dan tidak dapat masuk kembali.',
    });
    return;
  }

  const activeTokens = await readOsnActiveTokens();
  const inputToken = normalizeExamToken(parsed.data.token);
  const rawMatch = activeTokens.find((t) => safeTokenEquals(t.token, inputToken));
  const branchMatch = (t: ActiveOsnTokenRecord) =>
    t.branchName.trim().toLowerCase() === packet.branchName.trim().toLowerCase();

  const matched =
    rawMatch && branchMatch(rawMatch)
      ? rawMatch
      : activeTokens.find((t) => safeTokenEquals(t.token, inputToken) && branchMatch(t));

  if (!matched) {
    const prev = tracker && tracker.resetAt > nowMs ? tracker : { count: 0, resetAt: nowMs + 5 * 60_000 };
    osnVerifyAttemptTracker.set(ip, { count: prev.count + 1, resetAt: prev.resetAt });

    const errorMessage =
      rawMatch && !branchMatch(rawMatch)
        ? `Token ${rawMatch.token} khusus untuk cabang OSN ${rawMatch.branchName}, bukan ${packet.branchName}. Minta token khusus ${packet.branchName} dari Guru Pembina.`
        : 'Token OSN tidak valid atau sudah kedaluwarsa. Minta token aktif dari Guru Pembina OSN.';
    res.status(403).json({ error: 'INVALID_TOKEN', message: errorMessage });
    return;
  }

  osnVerifyAttemptTracker.delete(ip);
  const expiresAtMs = Date.now() + (packet.durationMinutes + 15) * 60 * 1000;
  const sessionToken = signOsnSessionToken({
    scope: 'osn',
    packetId: packet.id,
    branchName: packet.branchName,
    studentName: parsed.data.studentName,
    examNumber: parsed.data.examNumber,
    className: parsed.data.className?.trim() || undefined,
    tokenUsed: matched.token,
    issuedByEmail: matched.issuedByEmail || packet.publishedByEmail,
    issuedByName: matched.issuedByName || packet.publishedByName,
    expiresAtMs,
  });

  res.json({
    sessionToken,
    expiresAt: new Date(expiresAtMs).toISOString(),
    issuedByName: matched.issuedByName || packet.publishedByName,
    packet: stripOsnKeys(packet, { hideQuestions: false }),
    message: `Token OSN terverifikasi (Pembimbing: ${matched.issuedByName || packet.publishedByName})! Selamat mengerjakan pembinaan ${packet.branchName}.`,
  });
});

app.post('/api/osn/submit', async (req, res) => {
  const schema = z.object({
    packetId: z.string().min(1).max(180),
    studentName: z.string().trim().min(2).max(120),
    className: z.string().trim().max(40).optional(),
    examNumber: z.string().trim().min(1).max(50),
    osnSessionToken: z.string().min(10).max(1800),
    pgAnswers: z.record(z.string(), z.string()).default({}),
    uraianAnswers: z.record(z.string(), z.string()).default({}),
    durationUsedSeconds: z.number().int().min(0).max(14400).optional(),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Data jawaban OSN tidak valid.' });
    return;
  }

  const verifiedSession = verifyOsnSessionToken(parsed.data.osnSessionToken);
  if (!verifiedSession || verifiedSession.packetId !== parsed.data.packetId) {
    res.status(403).json({
      error: 'SESSION_REQUIRED',
      message: 'Sesi OSN tidak valid atau sudah berakhir. Silakan masuk menggunakan token aktif dari Guru Pembina OSN.',
    });
    return;
  }

  const packets = await readOsnPublishedPackets();
  const packet = packets.find((p) => p.id === parsed.data.packetId);
  if (!packet) {
    res.status(404).json({ error: 'PACKET_NOT_FOUND', message: 'Paket OSN tidak ditemukan atau sudah ditarik oleh Pembina.' });
    return;
  }

  const alreadyDone = await hasCompletedOsnPacket({
    packetId: packet.id,
    examNumber: parsed.data.examNumber || verifiedSession.examNumber,
    studentName: parsed.data.studentName,
  });
  if (alreadyDone) {
    res.status(409).json({
      error: 'ALREADY_COMPLETED',
      message: 'Jawaban OSN Anda sudah pernah dikirim dan terkunci.',
    });
    return;
  }

  const pgItems = packet.questions.filter((q) => q.type === 'PG');
  const uraianItems = packet.questions.filter((q) => q.type === 'Uraian');
  let pgCorrect = 0;
  const topicBuckets = new Map<string, { total: number; correct: number }>();

  const feedback = packet.questions.map((q) => {
    if (q.type === 'PG') {
      const selected = String(parsed.data.pgAnswers[q.id] || '').trim().toUpperCase();
      const isCorrect = Boolean(selected && q.correctAnswer && selected === q.correctAnswer);
      if (isCorrect) pgCorrect += 1;

      const topicKey = (q.topic || 'Umum').trim();
      const bucket = topicBuckets.get(topicKey) || { total: 0, correct: 0 };
      bucket.total += 1;
      if (isCorrect) bucket.correct += 1;
      topicBuckets.set(topicKey, bucket);

      return {
        questionId: q.id,
        type: 'PG' as const,
        selectedAnswer: selected,
        isCorrect,
        correctAnswer: packet.showExplanationAfterSubmit ? q.correctAnswer : undefined,
        explanation: packet.showExplanationAfterSubmit ? q.explanation : undefined,
      };
    }
    return {
      questionId: q.id,
      type: 'Uraian' as const,
      selectedAnswer: String(parsed.data.uraianAnswers[q.id] || '').trim(),
      modelAnswer: packet.showExplanationAfterSubmit ? q.modelAnswer : undefined,
    };
  });

  const topicStats: ServerOsnTopicStat[] = Array.from(topicBuckets.entries()).map(([topic, stat]) => ({
    topic,
    total: stat.total,
    correct: stat.correct,
    percentage: stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
  }));

  const score = pgItems.length > 0 ? Math.round((pgCorrect / pgItems.length) * 100) : 0;
  const nowIso = new Date().toISOString();
  const status = score >= packet.kktp ? 'Tuntas (Target OSN)' : 'Perlu Pendalaman';

  const autoEval = buildOsnAutoEvaluationServer({
    studentName: parsed.data.studentName,
    branchName: packet.branchName,
    score,
    kktp: packet.kktp,
    pgCorrect,
    pgTotal: pgItems.length,
    uraianTotal: uraianItems.length,
    topicStats,
    durationUsedSeconds: parsed.data.durationUsedSeconds,
  });

  const ownerEmail = verifiedSession.issuedByEmail || packet.publishedByEmail || PRIMARY_OWNER_EMAILS[0];
  const ownerName = verifiedSession.issuedByName || packet.publishedByName;

  const record: Record<string, unknown> = {
    id: `osn-sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    packetId: packet.id,
    packetTitle: packet.title,
    branchName: packet.branchName,
    publishedByName: packet.publishedByName,
    issuedByEmail: ownerEmail,
    issuedByName: ownerName,
    studentName: parsed.data.studentName,
    className: parsed.data.className?.trim() || verifiedSession.className || '-',
    examNumber: parsed.data.examNumber || verifiedSession.examNumber,
    pgTotal: pgItems.length,
    pgCorrect,
    uraianTotal: uraianItems.length,
    score,
    kktp: packet.kktp,
    status,
    submittedAt: nowIso,
    durationUsedSeconds: parsed.data.durationUsedSeconds,
    feedback,
    topicStats,
    masteredTopics: autoEval.masteredTopics,
    weakTopics: autoEval.weakTopics,
    autoEvaluationText: autoEval.autoEvaluationText,
    pembinaNote: '',
    evaluationStatus: 'Evaluasi Otomatis',
    evaluatedAt: nowIso,
  };

  memoryOsnFallback.submissions = [record, ...memoryOsnFallback.submissions].slice(0, 500);
  buildOsnLockKeys({
    packetId: packet.id,
    examNumber: String(record.examNumber),
    studentName: String(record.studentName),
  }).forEach((k) => memoryCompletedOsnLocks.add(k));

  const admin = createSupabaseAdminClient();
  if (admin) {
    const { data: saved } = await admin
      .from('app_user_documents')
      .insert({
        owner_user_id: null,
        owner_email: ownerEmail,
        owner_group: PRIMARY_OWNER_GROUP,
        doc_type: 'osn_submission',
        title: `OSN ${packet.branchName} — ${parsed.data.studentName}`,
        class_name: record.className !== '-' ? String(record.className) : null,
        academic_year: packet.academicYear,
        content_json: {
          ...record,
          pgAnswers: parsed.data.pgAnswers,
          uraianAnswers: parsed.data.uraianAnswers,
        },
        updated_at: nowIso,
      })
      .select('id')
      .single();
    if (saved?.id) record.id = String(saved.id);
  }

  res.status(201).json({
    data: record,
    message:
      pgItems.length > 0
        ? `Jawaban OSN berhasil dikirim ke pembimbing (${ownerName})! Skor Pilihan Ganda Anda: ${score} (${pgCorrect}/${pgItems.length} benar).`
        : `Jawaban uraian OSN berhasil dikirim ke pembimbing (${ownerName}) untuk diperiksa.`,
  });
});

app.get('/api/osn/submissions', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Akses hasil peserta OSN hanya untuk Guru Pembina atau Admin.' });
    return;
  }
  const branchName = String(req.query.branchName || '').trim();
  const isAdmin = isOsnAdminUser(user);
  const scopeAll = isAdmin && String(req.query.scope || '') === 'all';

  let rows = await readAllOsnSubmissionsInternal();
  if (!scopeAll) {
    rows = rows.filter((r) => sameEmail(r.issuedByEmail || r.publishedByEmail, user.email));
  }
  if (branchName && branchName !== 'Semua Cabang') {
    rows = rows.filter((r) => String(r.branchName || '') === branchName);
  }
  res.json({
    data: rows.map(hydrateSubmissionEvaluation),
    isAdminView: isAdmin,
  });
});

app.put('/api/osn/submissions/:id/evaluation', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya Guru Pembina atau Admin yang dapat menyimpan evaluasi OSN.' });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const schema = z.object({
    pembinaNote: z.string().max(2500).default(''),
    autoEvaluationText: z.string().max(4000).optional(),
    evaluationStatus: z.enum(['Evaluasi Otomatis', 'Sudah Dievaluasi Pembina']).optional(),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Catatan evaluasi tidak valid.' });
    return;
  }

  const nowIso = new Date().toISOString();
  const admin = createSupabaseAdminClient();
  let targetRecord: Record<string, unknown> | null = null;
  let remoteDocId: string | null = null;

  if (admin) {
    const { data: doc } = await admin
      .from('app_user_documents')
      .select('id, owner_email, content_json')
      .eq('doc_type', 'osn_submission')
      .eq('id', targetId)
      .maybeSingle();
    if (doc && doc.content_json && typeof doc.content_json === 'object') {
      targetRecord = { ...(doc.content_json as Record<string, unknown>), id: String(doc.id) };
      remoteDocId = String(doc.id);
    }
  }

  if (!targetRecord) {
    const localIdx = memoryOsnFallback.submissions.findIndex((r) => String(r.id) === targetId);
    if (localIdx >= 0) {
      targetRecord = { ...memoryOsnFallback.submissions[localIdx] };
    }
  }

  if (!targetRecord) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Data hasil peserta OSN tidak ditemukan.' });
    return;
  }

  const ownerRef = targetRecord.issuedByEmail || targetRecord.publishedByEmail;
  if (!isOsnAdminUser(user) && !sameEmail(ownerRef, user.email)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Anda hanya dapat mengevaluasi peserta yang menggunakan token bimbingan Anda sendiri.',
    });
    return;
  }

  const hydrated = hydrateSubmissionEvaluation(targetRecord);
  const updated: Record<string, unknown> = {
    ...hydrated,
    pembinaNote: parsed.data.pembinaNote.trim(),
    autoEvaluationText:
      parsed.data.autoEvaluationText && parsed.data.autoEvaluationText.trim()
        ? parsed.data.autoEvaluationText.trim()
        : hydrated.autoEvaluationText,
    evaluationStatus: parsed.data.evaluationStatus || 'Sudah Dievaluasi Pembina',
    evaluatedAt: nowIso,
  };

  if (admin && remoteDocId) {
    await admin
      .from('app_user_documents')
      .update({ content_json: updated, updated_at: nowIso })
      .eq('id', remoteDocId);
  }

  const memIdx = memoryOsnFallback.submissions.findIndex((r) => String(r.id) === targetId);
  if (memIdx >= 0) {
    memoryOsnFallback.submissions[memIdx] = updated;
  }

  res.json({
    data: updated,
    message: 'Evaluasi peserta OSN berhasil disimpan dan otomatis muncul di bagian evaluasi siswa.',
  });
});

// Pencarian evaluasi pribadi murid (wajib cocok Nama + NISN/No. Peserta)
app.post('/api/osn/my-evaluation', async (req, res) => {
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown')
    .split(',')[0]
    .trim();
  const nowMs = Date.now();
  const tracker = osnEvalLookupTracker.get(ip);
  if (tracker && tracker.resetAt > nowMs && tracker.count >= 25) {
    res.status(429).json({
      error: 'TOO_MANY_ATTEMPTS',
      message: 'Terlalu banyak percobaan pencarian evaluasi. Tunggu beberapa menit lalu coba lagi.',
    });
    return;
  }
  const prev = tracker && tracker.resetAt > nowMs ? tracker : { count: 0, resetAt: nowMs + 5 * 60_000 };
  osnEvalLookupTracker.set(ip, { count: prev.count + 1, resetAt: prev.resetAt });

  const schema = z.object({
    studentName: z.string().trim().min(2, 'Masukkan nama lengkap peserta.').max(120),
    examNumber: z.string().trim().min(1, 'Masukkan NISN / Nomor Peserta OSN.').max(50),
    branchName: z.string().trim().max(120).optional(),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Input pencarian tidak valid.' });
    return;
  }

  const normName = parsed.data.studentName.trim().toLowerCase().replace(/\s+/g, ' ');
  const normNo = parsed.data.examNumber.trim().toLowerCase().replace(/\s+/g, '');
  const branchFilter = parsed.data.branchName && parsed.data.branchName !== 'Semua Cabang'
    ? parsed.data.branchName.trim()
    : '';

  const all = await readAllOsnSubmissionsInternal();
  const matches = all
    .filter((r) => {
      const rName = String(r.studentName || '').trim().toLowerCase().replace(/\s+/g, ' ');
      const rNo = String(r.examNumber || '').trim().toLowerCase().replace(/\s+/g, '');
      if (rName !== normName || rNo !== normNo) return false;
      if (branchFilter && String(r.branchName || '') !== branchFilter) return false;
      return true;
    })
    .map((r) => {
      const h = hydrateSubmissionEvaluation(r);
      return {
        id: h.id,
        packetId: h.packetId,
        packetTitle: h.packetTitle,
        branchName: h.branchName,
        issuedByName: h.issuedByName || h.publishedByName,
        studentName: h.studentName,
        className: h.className,
        examNumber: h.examNumber,
        pgTotal: h.pgTotal,
        pgCorrect: h.pgCorrect,
        uraianTotal: h.uraianTotal,
        score: h.score,
        kktp: h.kktp,
        status: h.status,
        submittedAt: h.submittedAt,
        durationUsedSeconds: h.durationUsedSeconds,
        topicStats: h.topicStats,
        masteredTopics: h.masteredTopics,
        weakTopics: h.weakTopics,
        autoEvaluationText: h.autoEvaluationText,
        pembinaNote: h.pembinaNote || '',
        evaluationStatus: h.evaluationStatus || 'Evaluasi Otomatis',
        evaluatedAt: h.evaluatedAt,
      };
    });

  res.json({ data: matches });
});

// Link Pembinaan OSN yang dikirim masing-masing Pembimbing (murid hanya bisa melihat & membuka)
app.get('/api/osn/links', async (req, res) => {
  const branchName = String(req.query.branchName || '').trim();
  let links = await readOsnPembinaLinks();
  if (branchName && branchName !== 'Semua Cabang') {
    links = links.filter((l) => l.branchName === branchName);
  }
  const viewerEmail = req.authUser?.email;
  res.json({
    data: links.map((l) => ({
      id: l.id,
      branchName: l.branchName,
      title: l.title,
      url: l.url,
      notes: l.notes,
      provider: l.provider,
      embedUrl: l.embedUrl,
      pembimbingName: l.pembimbingName,
      createdAt: l.createdAt,
      isMine: Boolean(viewerEmail && sameEmail(l.pembimbingEmail, viewerEmail)),
    })),
  });
});

app.post('/api/osn/links', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya Guru Pembimbing OSN atau Admin yang dapat mengirim link ke Ruang Murid.' });
    return;
  }
  const schema = z.object({
    branchName: z.string().trim().min(2).max(120),
    title: z.string().trim().min(2, 'Judul link wajib diisi.').max(200),
    url: z.string().trim().min(5, 'Tautan URL wajib diisi.').max(1500),
    notes: z.string().trim().max(600).optional(),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Data link tidak valid.' });
    return;
  }
  const meta = detectSafeOsnLinkMeta(parsed.data.url);
  if (!meta.safeUrl) {
    res.status(400).json({ error: 'INVALID_URL', message: 'Format URL tidak valid. Gunakan alamat http:// atau https:// yang benar.' });
    return;
  }

  const nextLink: ServerOsnPembinaLink = {
    id: `osn-lnk-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    branchName: parsed.data.branchName,
    title: parsed.data.title,
    url: meta.safeUrl,
    notes: parsed.data.notes?.trim() || undefined,
    provider: meta.provider,
    embedUrl: meta.embedUrl,
    pembimbingName: user.fullName,
    pembimbingEmail: user.email,
    createdAt: new Date().toISOString(),
  };

  const current = await readOsnPembinaLinks();
  await writeOsnPembinaLinks([nextLink, ...current], user.email);

  res.status(201).json({
    data: {
      id: nextLink.id,
      branchName: nextLink.branchName,
      title: nextLink.title,
      url: nextLink.url,
      notes: nextLink.notes,
      provider: nextLink.provider,
      embedUrl: nextLink.embedUrl,
      pembimbingName: nextLink.pembimbingName,
      createdAt: nextLink.createdAt,
      isMine: true,
    },
    message: `Link "${nextLink.title}" berhasil dikirim ke Ruang OSN Murid cabang ${nextLink.branchName}.`,
  });
});

app.delete('/api/osn/links/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Anda tidak memiliki izin menghapus link OSN.' });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const current = await readOsnPembinaLinks();
  const found = current.find((l) => l.id === targetId);
  if (!found) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Link pembinaan tidak ditemukan.' });
    return;
  }
  if (!isOsnAdminUser(user) && !sameEmail(found.pembimbingEmail, user.email)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya pembimbing yang mengirim link ini yang dapat menghapusnya.' });
    return;
  }
  await writeOsnPembinaLinks(current.filter((l) => l.id !== targetId), user.email);
  res.json({ message: 'Link pembinaan OSN berhasil dihapus.' });
});

// =========================================================================
// LAPORAN KEGIATAN OSIS (SISWA TEMPEL LINK -> RUANG GURU BAGIAN RUANG OSIS)
// =========================================================================
type OsisReportCategory = 'video' | 'materi' | 'foto';
type OsisReportStatus = 'Menunggu Tinjauan' | 'Diterima' | 'Perlu Perbaikan';
type ActivityReportUnit = 'OSIS' | 'UKS' | 'PMR' | 'Rohis' | 'Pramuka';

interface ServerOsisActivityReport {
  id: string;
  unit?: ActivityReportUnit;
  studentName: string;
  className: string;
  roleOrSection: string;
  activityTitle: string;
  activityDate: string;
  category: OsisReportCategory;
  url: string;
  provider: 'youtube' | 'gdrive' | 'vimeo' | 'direct-video' | 'link';
  embedUrl?: string;
  notes?: string;
  status: OsisReportStatus;
  pembinaNote?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  submittedAt: string;
}

const osisReportsMemoryFallback: { items: ServerOsisActivityReport[] } = { items: [] };
const osisReportRateMap = new Map<string, number[]>();

function checkOsisReportRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxRequests = 15;
  const arr = (osisReportRateMap.get(ip) || []).filter((t) => now - t < windowMs);
  if (arr.length >= maxRequests) return false;
  arr.push(now);
  osisReportRateMap.set(ip, arr);
  return true;
}

function canReviewOsisReports(user: AuthenticatedUser): boolean {
  return isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== 'murid');
}

async function readOsisActivityReports(): Promise<ServerOsisActivityReport[]> {
  const admin = createSupabaseAdminClient();
  if (!admin) return osisReportsMemoryFallback.items;
  try {
    const { data } = await admin
      .from('curriculum_workspace_state')
      .select('state_json')
      .eq('workspace_key', 'osis_activity_reports')
      .maybeSingle();
    const raw = (data?.state_json as { items?: unknown } | null)?.items;
    const list = Array.isArray(raw) ? (raw as ServerOsisActivityReport[]) : osisReportsMemoryFallback.items;
    osisReportsMemoryFallback.items = list;
    return list;
  } catch {
    return osisReportsMemoryFallback.items;
  }
}

async function writeOsisActivityReports(
  items: ServerOsisActivityReport[],
  actorEmail?: string,
): Promise<boolean> {
  const trimmed = items.slice(0, 500);
  osisReportsMemoryFallback.items = trimmed;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = new Date().toISOString();
  try {
    const { error } = await admin.from('curriculum_workspace_state').upsert(
      {
        workspace_key: 'osis_activity_reports',
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `OSISR-${Date.now()}`,
        state_json: { items: trimmed, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso,
      },
      { onConflict: 'workspace_key' },
    );
    return !error;
  } catch {
    return false;
  }
}

app.post('/api/osis/reports', async (req, res) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || 'unknown');
  if (!checkOsisReportRateLimit(clientIp)) {
    res.status(429).json({
      error: 'RATE_LIMITED',
      message: 'Terlalu banyak kiriman laporan dalam waktu singkat. Coba lagi beberapa menit lagi.',
    });
    return;
  }

  const schema = z.object({
    unit: z.enum(['OSIS', 'UKS', 'PMR', 'Rohis', 'Pramuka']).default('OSIS'),
    studentName: z.string().trim().min(2, 'Nama siswa minimal 2 huruf.').max(140),
    className: z.string().trim().min(1, 'Kelas wajib diisi.').max(40),
    roleOrSection: z.string().trim().max(100).optional(),
    activityTitle: z.string().trim().min(3, 'Judul kegiatan minimal 3 huruf.').max(200),
    activityDate: z.string().trim().min(4).max(30),
    category: z.enum(['video', 'materi', 'foto']).default('video'),
    url: z.string().trim().min(5, 'Tautan URL wajib diisi.').max(1500),
    notes: z.string().trim().max(1200).optional(),
  });

  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Data laporan kegiatan belum lengkap.',
    });
    return;
  }

  const meta = detectSafeOsnLinkMeta(parsed.data.url);
  if (!meta.safeUrl) {
    res.status(400).json({
      error: 'INVALID_URL',
      message: 'Format link tidak valid. Pastikan diawali dengan https:// atau http://.',
    });
    return;
  }

  const nowIso = new Date().toISOString();
  const unit = parsed.data.unit;
  const targetLabel = unit === 'OSIS' ? 'Ruang OSIS' : `Ekstrakurikuler ${unit}`;
  const report: ServerOsisActivityReport = {
    id: `${unit.toLowerCase()}-rep-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    unit,
    studentName: parsed.data.studentName,
    className: parsed.data.className,
    roleOrSection: parsed.data.roleOrSection?.trim() || (unit === 'OSIS' ? 'Pengurus / Anggota OSIS' : `Anggota ${unit}`),
    activityTitle: parsed.data.activityTitle,
    activityDate: parsed.data.activityDate,
    category: parsed.data.category,
    url: meta.safeUrl,
    provider: meta.provider,
    embedUrl: meta.embedUrl || undefined,
    notes: parsed.data.notes?.trim() || undefined,
    status: 'Menunggu Tinjauan',
    submittedAt: nowIso,
  };

  const current = await readOsisActivityReports();
  const persisted = await writeOsisActivityReports([report, ...current], PRIMARY_OWNER_EMAILS[0]);

  res.status(201).json({
    data: report,
    persisted,
    message: persisted
      ? `Laporan kegiatan "${report.activityTitle}" berhasil dikirim ke Ruang Guru (${targetLabel}).`
      : `Laporan kegiatan "${report.activityTitle}" tersimpan sementara di server. Pastikan Supabase terhubung untuk arsip permanen.`,
  });
});

app.get('/api/osis/reports', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina atau Staf Sekolah yang dapat melihat seluruh laporan masuk.',
    });
    return;
  }
  const unitParam = typeof req.query.unit === 'string' ? req.query.unit.trim() : '';
  let items = await readOsisActivityReports();
  if (unitParam && ['OSIS', 'UKS', 'PMR', 'Rohis', 'Pramuka'].includes(unitParam)) {
    items = items.filter((item) => (item.unit || 'OSIS') === unitParam);
  }
  res.json({ data: items });
});

app.patch('/api/osis/reports/:id/status', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina OSIS atau Staf Sekolah yang dapat meninjau laporan kegiatan.',
    });
    return;
  }
  const schema = z.object({
    status: z.enum(['Menunggu Tinjauan', 'Diterima', 'Perlu Perbaikan']),
    pembinaNote: z.string().trim().max(1000).optional(),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Status tinjauan laporan tidak valid.' });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const current = await readOsisActivityReports();
  const idx = current.findIndex((item) => item.id === targetId);
  if (idx < 0) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Laporan kegiatan OSIS tidak ditemukan.' });
    return;
  }
  const updated: ServerOsisActivityReport = {
    ...current[idx],
    status: parsed.data.status,
    pembinaNote: parsed.data.pembinaNote?.trim() || '',
    reviewedByName: user.fullName || 'Pembina OSIS',
    reviewedAt: new Date().toISOString(),
  };
  const next = [...current];
  next[idx] = updated;
  await writeOsisActivityReports(next, user.email);
  res.json({ data: updated, message: 'Status dan catatan pembina berhasil disimpan.' });
});

app.delete('/api/osis/reports/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina OSIS atau Staf Sekolah yang dapat menghapus laporan kegiatan.',
    });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const current = await readOsisActivityReports();
  if (!current.some((item) => item.id === targetId)) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Laporan kegiatan OSIS tidak ditemukan.' });
    return;
  }
  await writeOsisActivityReports(current.filter((item) => item.id !== targetId), user.email);
  res.json({ message: 'Laporan kegiatan OSIS berhasil dihapus.' });
});

// =========================================================================
// INFORMASI PEMBINA OSIS (PANDUAN PEMILIHAN & AGENDA TAHUNAN -> RUANG MURID)
// =========================================================================
type OsisInfoDocType = 'panduan_pemilihan' | 'agenda_tahunan';

interface ServerOsisInfoDoc {
  id: string;
  docType: OsisInfoDocType;
  title: string;
  academicYear: string;
  content: string;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
}

const osisInfoMemoryFallback: { items: ServerOsisInfoDoc[] } = { items: [] };

async function readOsisInfoDocs(): Promise<ServerOsisInfoDoc[]> {
  const admin = createSupabaseAdminClient();
  if (!admin) return osisInfoMemoryFallback.items;
  try {
    const { data } = await admin
      .from('curriculum_workspace_state')
      .select('state_json')
      .eq('workspace_key', 'osis_pembina_info')
      .maybeSingle();
    const raw = (data?.state_json as { items?: unknown } | null)?.items;
    const list = Array.isArray(raw) ? (raw as ServerOsisInfoDoc[]) : osisInfoMemoryFallback.items;
    osisInfoMemoryFallback.items = list;
    return list;
  } catch {
    return osisInfoMemoryFallback.items;
  }
}

async function writeOsisInfoDocs(items: ServerOsisInfoDoc[], actorEmail?: string): Promise<boolean> {
  const trimmed = items.slice(0, 60);
  osisInfoMemoryFallback.items = trimmed;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = new Date().toISOString();
  try {
    const { error } = await admin.from('curriculum_workspace_state').upsert(
      {
        workspace_key: 'osis_pembina_info',
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `OSISI-${Date.now()}`,
        state_json: { items: trimmed, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso,
      },
      { onConflict: 'workspace_key' },
    );
    return !error;
  } catch {
    return false;
  }
}

app.get('/api/osis/info', async (_req, res) => {
  const items = await readOsisInfoDocs();
  res.json({
    data: items.map((item) => ({
      id: item.id,
      docType: item.docType,
      title: item.title,
      academicYear: item.academicYear,
      content: item.content,
      publishedByName: item.publishedByName,
      publishedAt: item.publishedAt,
    })),
  });
});

app.post('/api/osis/info', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina OSIS atau Staf Sekolah yang dapat mengirim informasi ke Ruang Murid.',
    });
    return;
  }
  const schema = z.object({
    docType: z.enum(['panduan_pemilihan', 'agenda_tahunan']),
    title: z.string().trim().min(3, 'Judul dokumen minimal 3 huruf.').max(200),
    academicYear: z.string().trim().min(4).max(30),
    content: z.string().trim().min(20, 'Isi panduan/agenda minimal 20 karakter.').max(30000),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Data panduan atau agenda belum lengkap.',
    });
    return;
  }
  const doc: ServerOsisInfoDoc = {
    id: `osis-info-${parsed.data.docType}-${Date.now()}`,
    docType: parsed.data.docType,
    title: parsed.data.title,
    academicYear: parsed.data.academicYear,
    content: parsed.data.content,
    publishedByName: user.fullName || 'Pembina OSIS',
    publishedByEmail: user.email,
    publishedAt: new Date().toISOString(),
  };
  const current = await readOsisInfoDocs();
  // Ganti dokumen terbaru untuk docType & tahun yang sama agar Ruang Murid selalu rapi
  const filtered = current.filter(
    (item) => !(item.docType === doc.docType && item.academicYear === doc.academicYear),
  );
  const persisted = await writeOsisInfoDocs([doc, ...filtered], user.email);
  res.status(201).json({
    data: {
      id: doc.id,
      docType: doc.docType,
      title: doc.title,
      academicYear: doc.academicYear,
      content: doc.content,
      publishedByName: doc.publishedByName,
      publishedAt: doc.publishedAt,
    },
    persisted,
    message: persisted
      ? `"${doc.title}" berhasil dikirim ke Ruang Murid (Ruang OSIS).`
      : `"${doc.title}" tersimpan sementara di server. Pastikan Supabase terhubung untuk penyimpanan permanen.`,
  });
});

app.delete('/api/osis/info/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina OSIS atau Staf Sekolah yang dapat menghapus informasi OSIS.',
    });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const current = await readOsisInfoDocs();
  if (!current.some((item) => item.id === targetId)) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Informasi OSIS tidak ditemukan.' });
    return;
  }
  await writeOsisInfoDocs(current.filter((item) => item.id !== targetId), user.email);
  res.json({ message: 'Informasi OSIS berhasil dihapus dari Ruang Murid.' });
});

// =========================================================================
// INFORMASI PEMBINA EKSTRAKURIKULER (PROGRAM KERJA & RAB -> RUANG MURID)
// =========================================================================
type EkskulInfoUnit = 'UKS' | 'PMR' | 'Rohis' | 'Pramuka';
type EkskulInfoDocType = 'program_kerja' | 'rab';

interface ServerEkskulInfoDoc {
  id: string;
  unit: EkskulInfoUnit;
  docType: EkskulInfoDocType;
  title: string;
  academicYear: string;
  content: string;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
}

const VALID_EKSKUL_UNITS: EkskulInfoUnit[] = ['UKS', 'PMR', 'Rohis', 'Pramuka'];
const ekskulInfoMemoryFallback: { items: ServerEkskulInfoDoc[] } = { items: [] };

async function readEkskulInfoDocs(): Promise<ServerEkskulInfoDoc[]> {
  const admin = createSupabaseAdminClient();
  if (!admin) return ekskulInfoMemoryFallback.items;
  try {
    const { data } = await admin
      .from('curriculum_workspace_state')
      .select('state_json')
      .eq('workspace_key', 'ekskul_pembina_info')
      .maybeSingle();
    const raw = (data?.state_json as { items?: unknown } | null)?.items;
    const list = Array.isArray(raw) ? (raw as ServerEkskulInfoDoc[]) : ekskulInfoMemoryFallback.items;
    ekskulInfoMemoryFallback.items = list;
    return list;
  } catch {
    return ekskulInfoMemoryFallback.items;
  }
}

async function writeEkskulInfoDocs(items: ServerEkskulInfoDoc[], actorEmail?: string): Promise<boolean> {
  const trimmed = items.slice(0, 120);
  ekskulInfoMemoryFallback.items = trimmed;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = new Date().toISOString();
  try {
    const { error } = await admin.from('curriculum_workspace_state').upsert(
      {
        workspace_key: 'ekskul_pembina_info',
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `EKSI-${Date.now()}`,
        state_json: { items: trimmed, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso,
      },
      { onConflict: 'workspace_key' },
    );
    return !error;
  } catch {
    return false;
  }
}

app.get('/api/ekskul/info', async (req, res) => {
  const unitParam = String(req.query.unit || '').trim() as EkskulInfoUnit;
  const items = await readEkskulInfoDocs();
  const filtered = VALID_EKSKUL_UNITS.includes(unitParam)
    ? items.filter((item) => item.unit === unitParam)
    : items;
  res.json({
    data: filtered.map((item) => ({
      id: item.id,
      unit: item.unit,
      docType: item.docType,
      title: item.title,
      academicYear: item.academicYear,
      content: item.content,
      publishedByName: item.publishedByName,
      publishedAt: item.publishedAt,
    })),
  });
});

app.post('/api/ekskul/info', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina Ekstrakurikuler atau Staf Sekolah yang dapat mengirim informasi ke Ruang Murid.',
    });
    return;
  }
  const schema = z.object({
    unit: z.enum(['UKS', 'PMR', 'Rohis', 'Pramuka']),
    docType: z.enum(['program_kerja', 'rab']),
    title: z.string().trim().min(3, 'Judul dokumen minimal 3 huruf.').max(200),
    academicYear: z.string().trim().min(4).max(30),
    content: z.string().trim().min(20, 'Isi Program Kerja / RAB minimal 20 karakter.').max(30000),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Data Program Kerja atau RAB belum lengkap.',
    });
    return;
  }
  const doc: ServerEkskulInfoDoc = {
    id: `ekskul-info-${parsed.data.unit.toLowerCase()}-${parsed.data.docType}-${Date.now()}`,
    unit: parsed.data.unit,
    docType: parsed.data.docType,
    title: parsed.data.title,
    academicYear: parsed.data.academicYear,
    content: parsed.data.content,
    publishedByName: user.fullName || `Pembina ${parsed.data.unit}`,
    publishedByEmail: user.email,
    publishedAt: new Date().toISOString(),
  };
  const current = await readEkskulInfoDocs();
  const filtered = current.filter(
    (item) => !(item.unit === doc.unit && item.docType === doc.docType && item.academicYear === doc.academicYear),
  );
  const persisted = await writeEkskulInfoDocs([doc, ...filtered], user.email);
  res.status(201).json({
    data: {
      id: doc.id,
      unit: doc.unit,
      docType: doc.docType,
      title: doc.title,
      academicYear: doc.academicYear,
      content: doc.content,
      publishedByName: doc.publishedByName,
      publishedAt: doc.publishedAt,
    },
    persisted,
    message: persisted
      ? `"${doc.title}" berhasil dikirim ke Ruang Murid (Ekstrakurikuler ${doc.unit}).`
      : `"${doc.title}" tersimpan sementara di server. Pastikan Supabase terhubung untuk penyimpanan permanen.`,
  });
});

app.delete('/api/ekskul/info/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina Ekstrakurikuler atau Staf Sekolah yang dapat menghapus informasi ini.',
    });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const current = await readEkskulInfoDocs();
  if (!current.some((item) => item.id === targetId)) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Informasi ekstrakurikuler tidak ditemukan.' });
    return;
  }
  await writeEkskulInfoDocs(current.filter((item) => item.id !== targetId), user.email);
  res.json({ message: 'Informasi ekstrakurikuler berhasil dihapus dari Ruang Murid.' });
});

// =========================================================================
// ROHIS: TADARUS AL-QUR'AN 30 JUZ, TUGAS KELOMPOK, PEMBINA UTAMA & LAPORAN
// =========================================================================
interface ServerRohisConfig {
  mainAdvisorName: string;
  mainAdvisorNip: string;
  mainAdvisorSignatureDataUrl?: string | null;
  updatedByEmail?: string;
  updatedAt: string;
}

interface ServerRohisAssignment {
  id: string;
  title: string;
  groupName: string;
  targetClass?: string;
  juz: number;
  surahNumber?: number | null;
  surahName?: string | null;
  ayatStart?: number | null;
  ayatEnd?: number | null;
  dueDate: string;
  reportToTeacherName: string;
  reportToTeacherNip?: string;
  notes: string;
  announcementId?: string | null;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
}

type RohisReportStatus = 'Menunggu Verifikasi' | 'Diterima' | 'Perlu Perbaikan';

interface ServerRohisReport {
  id: string;
  assignmentId?: string | null;
  groupName: string;
  className: string;
  studentId?: string | null;
  studentName: string;
  activityDate: string;
  juz: number;
  surahNumber: number;
  surahName: string;
  ayatStart: number;
  ayatEnd: number;
  reportToTeacherName: string;
  reportToTeacherNip?: string;
  mainAdvisorName: string;
  mainAdvisorNip?: string;
  notes: string;
  photoDataUrl?: string | null;
  studentSignatureDataUrl?: string | null;
  status: RohisReportStatus;
  reviewerNote?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  submittedAt: string;
}

interface ServerRohisMentorSubmission {
  id: string;
  activityDate: string;
  mentorTeacherName: string;
  mentorTeacherNip: string;
  mentorSignatureDataUrl: string;
  notes: string;
  reportIds: string[];
  groupNames: string[];
  totalStudents: number;
  submittedByEmail?: string;
  submittedAt: string;
}

interface RohisWorkspaceData {
  config: ServerRohisConfig;
  assignments: ServerRohisAssignment[];
  reports: ServerRohisReport[];
  mentorSubmissions: ServerRohisMentorSubmission[];
}

const DEFAULT_ROHIS_CONFIG: ServerRohisConfig = {
  mainAdvisorName: 'Belum dipilih',
  mainAdvisorNip: '',
  mainAdvisorSignatureDataUrl: null,
  updatedAt: new Date(0).toISOString(),
};

const rohisWorkspaceMemory: RohisWorkspaceData = {
  config: { ...DEFAULT_ROHIS_CONFIG },
  assignments: [],
  reports: [],
  mentorSubmissions: [],
};

async function readRohisWorkspace(): Promise<RohisWorkspaceData> {
  const admin = createSupabaseAdminClient();
  if (!admin) return rohisWorkspaceMemory;
  try {
    const { data } = await admin
      .from('curriculum_workspace_state')
      .select('state_json')
      .eq('workspace_key', 'rohis_tadarus_workspace')
      .maybeSingle();
    const raw = (data?.state_json as Partial<RohisWorkspaceData> | null) || null;
    if (raw) {
      rohisWorkspaceMemory.config = raw.config && typeof raw.config === 'object'
        ? {
            mainAdvisorName: String(raw.config.mainAdvisorName || DEFAULT_ROHIS_CONFIG.mainAdvisorName),
            mainAdvisorNip: String(raw.config.mainAdvisorNip || ''),
            mainAdvisorSignatureDataUrl:
              typeof raw.config.mainAdvisorSignatureDataUrl === 'string'
                ? raw.config.mainAdvisorSignatureDataUrl
                : null,
            updatedByEmail: raw.config.updatedByEmail,
            updatedAt: String(raw.config.updatedAt || new Date().toISOString()),
          }
        : { ...DEFAULT_ROHIS_CONFIG };
      rohisWorkspaceMemory.assignments = Array.isArray(raw.assignments) ? raw.assignments : [];
      rohisWorkspaceMemory.reports = Array.isArray(raw.reports) ? raw.reports : [];
      rohisWorkspaceMemory.mentorSubmissions = Array.isArray(raw.mentorSubmissions) ? raw.mentorSubmissions : [];
    }
    return rohisWorkspaceMemory;
  } catch {
    return rohisWorkspaceMemory;
  }
}

async function writeRohisWorkspace(next: RohisWorkspaceData, actorEmail?: string): Promise<boolean> {
  const sanitized: RohisWorkspaceData = {
    config: next.config,
    assignments: next.assignments.slice(0, 120),
    reports: next.reports.slice(0, 400),
    mentorSubmissions: (next.mentorSubmissions || []).slice(0, 200),
  };
  rohisWorkspaceMemory.config = sanitized.config;
  rohisWorkspaceMemory.assignments = sanitized.assignments;
  rohisWorkspaceMemory.reports = sanitized.reports;
  rohisWorkspaceMemory.mentorSubmissions = sanitized.mentorSubmissions;

  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = new Date().toISOString();
  try {
    const { error } = await admin.from('curriculum_workspace_state').upsert(
      {
        workspace_key: 'rohis_tadarus_workspace',
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `ROHIS-${Date.now()}`,
        state_json: { ...sanitized, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso,
      },
      { onConflict: 'workspace_key' },
    );
    return !error;
  } catch {
    return false;
  }
}

const rohisReportRateBuckets = new Map<string, number[]>();
function checkRohisReportRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const maxPerWindow = 20;
  const list = (rohisReportRateBuckets.get(ip) || []).filter((t) => now - t < windowMs);
  if (list.length >= maxPerWindow) return false;
  list.push(now);
  rohisReportRateBuckets.set(ip, list);
  return true;
}

// Daftar nama siswa aktif per kelas (read-only tanpa data pribadi sensitif) untuk dropdown laporan Ruang Murid Rohis
app.get('/api/rohis/students-by-class', async (req, res) => {
  const className = String(req.query.className || '').trim();
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.json({ data: [], availableClasses: [], connected: false });
    return;
  }
  try {
    const allRows: Array<{ id: string; full_name: string; class_name: string }> = [];
    const pageSize = 1000;
    for (let from = 0; from < 6000; from += pageSize) {
      const { data, error } = await admin
        .from('students')
        .select('id, full_name, class_name')
        .is('deleted_at', null)
        .order('class_name')
        .order('full_name')
        .range(from, from + pageSize - 1);
      if (error) {
        res.status(500).json({ error: 'DB_ERROR', message: error.message });
        return;
      }
      const batch = (data || []) as Array<{ id: string; full_name: string; class_name: string }>;
      allRows.push(...batch);
      if (batch.length < pageSize) break;
    }

    const classSet = new Map<string, string>();
    for (const r of allRows) {
      const key = canonicalClassKey(r.class_name);
      if (key && !classSet.has(key)) classSet.set(key, r.class_name);
    }
    const availableClasses = Array.from(classSet.values()).sort((a, b) => compareClassNames(a, b));

    const filtered = className
      ? allRows.filter((r) => canonicalClassKey(r.class_name) === canonicalClassKey(className))
      : allRows;
    filtered.sort((a, b) => a.full_name.localeCompare(b.full_name, 'id'));

    res.json({
      connected: true,
      availableClasses,
      data: filtered.map((r) => ({
        id: r.id,
        full_name: r.full_name,
        class_name: r.class_name,
      })),
    });
  } catch (err) {
    res.status(500).json({
      error: 'DB_ERROR',
      message: err instanceof Error ? err.message : 'Gagal memuat daftar siswa kelas.',
    });
  }
});

// Cache Al-Qur'an 30 Juz di memori server (teks Utsmani + Terjemahan Bahasa Indonesia)
interface CachedQuranAyah {
  number: number;
  surahNumber: number;
  surahName: string;
  surahArabicName: string;
  numberInSurah: number;
  page: number;
  arab: string;
  translation: string;
}
const quranJuzCache = new Map<number, { juz: number; ayahs: CachedQuranAyah[]; source: string; fetchedAt: string }>();

app.get('/api/rohis/quran/juz/:juz', async (req, res) => {
  const juz = Number(req.params.juz);
  if (!Number.isInteger(juz) || juz < 1 || juz > 30) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Pilih Juz antara 1 sampai 30.' });
    return;
  }
  const cached = quranJuzCache.get(juz);
  if (cached) {
    res.json(cached);
    return;
  }
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15_000);
    const [arabResp, idResp] = await Promise.all([
      fetch(`https://api.alquran.cloud/v1/juz/${juz}/quran-uthmani`, { signal: controller.signal }),
      fetch(`https://api.alquran.cloud/v1/juz/${juz}/id.indonesian`, { signal: controller.signal }),
    ]);
    clearTimeout(timer);

    if (!arabResp.ok || !idResp.ok) {
      res.status(502).json({
        error: 'QURAN_UPSTREAM_ERROR',
        message: 'Layanan teks Al-Qur\'an sedang tidak dapat dijangkau. Silakan coba beberapa saat lagi.',
      });
      return;
    }

    const arabJson = (await arabResp.json()) as {
      data?: {
        ayahs?: Array<{
          number: number;
          text: string;
          numberInSurah: number;
          page: number;
          surah: { number: number; name: string; englishName: string };
        }>;
      };
    };
    const idJson = (await idResp.json()) as {
      data?: {
        ayahs?: Array<{ number: number; text: string }>;
      };
    };

    const transMap = new Map<number, string>();
    for (const a of idJson.data?.ayahs || []) {
      transMap.set(a.number, a.text);
    }

    const ayahs: CachedQuranAyah[] = (arabJson.data?.ayahs || []).map((a) => ({
      number: a.number,
      surahNumber: a.surah.number,
      surahName: a.surah.englishName,
      surahArabicName: a.surah.name,
      numberInSurah: a.numberInSurah,
      page: a.page,
      arab: a.text,
      translation: transMap.get(a.number) || '',
    }));

    const payload = {
      juz,
      ayahs,
      source: 'Al-Qur\'an Cloud (Utsmani & Terjemah Bahasa Indonesia)',
      fetchedAt: new Date().toISOString(),
    };
    quranJuzCache.set(juz, payload);
    res.json(payload);
  } catch {
    res.status(502).json({
      error: 'QURAN_FETCH_FAILED',
      message: 'Gagal memuat teks Al-Qur\'an dari internet. Pastikan koneksi internet aktif lalu coba lagi.',
    });
  }
});

app.get('/api/rohis/config', async (_req, res) => {
  const ws = await readRohisWorkspace();
  res.json({ data: ws.config });
});

function formatRohisAnnouncementBody(item: ServerRohisAssignment): string {
  const reading = item.surahName && item.ayatStart && item.ayatEnd
    ? `Juz ${item.juz} · QS. ${item.surahName} Ayat ${item.ayatStart}–${item.ayatEnd}`
    : `Juz ${item.juz}`;
  const lines = [
    `Informasi Tugas Tadarus Al-Qur'an (Ekstrakurikuler Rohis)`,
    `Kelompok: ${item.groupName}`,
    `Kelas Sasaran: ${item.targetClass && item.targetClass !== 'Semua Kelas' ? `Kelas ${item.targetClass}` : 'Semua Kelas'}`,
    `Bacaan: ${reading}`,
    `Guru Pendamping: ${item.reportToTeacherName}`,
    `Jadwal Kegiatan: ${item.dueDate}`,
  ];
  if (item.notes) {
    lines.push(`Arahan: ${item.notes}`);
  }
  lines.push('Silakan buka Ruang Murid → Ekstrakurikuler → Rohis untuk membaca Al-Qur\'an dan mengirim laporan ke Guru Pendamping.');
  return lines.join('\n');
}

app.post('/api/rohis/config', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat menetapkan Pembina Utama Rohis.',
    });
    return;
  }
  const schema = z.object({
    mainAdvisorName: z.string().trim().min(2, 'Pilih nama Pembina Utama Rohis.').max(140),
    mainAdvisorNip: z.string().trim().max(40).optional().default(''),
    mainAdvisorSignatureDataUrl: z.string().max(300_000).optional().nullable(),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const ws = await readRohisWorkspace();
  const hasSigField = Object.prototype.hasOwnProperty.call(req.body || {}, 'mainAdvisorSignatureDataUrl');
  const safeSig = hasSigField
    ? (parsed.data.mainAdvisorSignatureDataUrl && /^data:image\/(png|jpeg|jpg|webp);base64,/i.test(parsed.data.mainAdvisorSignatureDataUrl)
        ? parsed.data.mainAdvisorSignatureDataUrl
        : null)
    : (ws.config.mainAdvisorSignatureDataUrl ?? null);

  const nextConfig: ServerRohisConfig = {
    mainAdvisorName: parsed.data.mainAdvisorName,
    mainAdvisorNip: parsed.data.mainAdvisorNip || '',
    mainAdvisorSignatureDataUrl: safeSig,
    updatedByEmail: user.email,
    updatedAt: new Date().toISOString(),
  };
  const persisted = await writeRohisWorkspace({ ...ws, config: nextConfig }, user.email);
  res.json({
    data: nextConfig,
    persisted,
    message: `Pembina Utama Rohis disimpan: ${nextConfig.mainAdvisorName}.`,
  });
});

app.get('/api/rohis/assignments', async (_req, res) => {
  const ws = await readRohisWorkspace();
  res.json({
    data: ws.assignments,
    config: ws.config,
  });
});

app.post('/api/rohis/assignments', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat mengirim tugas tadarus ke Ruang Murid.',
    });
    return;
  }
  const schema = z.object({
    title: z.string().trim().min(3, 'Judul tugas minimal 3 huruf.').max(180),
    groupName: z.string().trim().min(2, 'Nama kelompok wajib diisi (pilih 1–30 atau ketik nama bunga).').max(80),
    targetClass: z.string().trim().max(24).optional().default(''),
    juz: z.number().int().min(1).max(30),
    surahNumber: z.number().int().min(1).max(114).optional().nullable(),
    surahName: z.string().trim().max(80).optional().nullable(),
    ayatStart: z.number().int().min(1).max(286).optional().nullable(),
    ayatEnd: z.number().int().min(1).max(286).optional().nullable(),
    dueDate: z.string().trim().min(4).max(20),
    reportToTeacherName: z.string().trim().min(2, 'Pilih nama Guru Pendamping.').max(140),
    reportToTeacherNip: z.string().trim().max(40).optional().default(''),
    notes: z.string().trim().max(1500).optional().default(''),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const ws = await readRohisWorkspace();
  const normalizedClass =
    parsed.data.targetClass && parsed.data.targetClass !== 'Semua Kelas'
      ? parsed.data.targetClass
      : '';

  const item: ServerRohisAssignment = {
    id: `rohis-tugas-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: parsed.data.title,
    groupName: parsed.data.groupName,
    targetClass: normalizedClass,
    juz: parsed.data.juz,
    surahNumber: parsed.data.surahNumber ?? null,
    surahName: parsed.data.surahName || null,
    ayatStart: parsed.data.ayatStart ?? null,
    ayatEnd: parsed.data.ayatEnd ?? null,
    dueDate: parsed.data.dueDate,
    reportToTeacherName: parsed.data.reportToTeacherName,
    reportToTeacherNip: parsed.data.reportToTeacherNip || '',
    notes: parsed.data.notes || '',
    announcementId: null,
    publishedByName: user.fullName || parsed.data.reportToTeacherName,
    publishedByEmail: user.email,
    publishedAt: new Date().toISOString(),
  };

  // Sinkronkan otomatis ke tabel school_announcements agar langsung tampil di Pengumuman Sekolah (Ruang Murid)
  let linkedToAnnouncementTable = false;
  const admin = createSupabaseAdminClient();
  if (admin) {
    try {
      const todayStr = new Date().toISOString().slice(0, 10);
      const { data: annData, error: annError } = await admin
        .from('school_announcements')
        .insert({
          title: `[Rohis] ${item.title} (${item.groupName})`.slice(0, 160),
          body: formatRohisAnnouncementBody(item).slice(0, 2000),
          category: 'Tugas',
          audience: 'semua',
          target_class: normalizedClass || null,
          is_pinned: false,
          expires_at: /^\d{4}-\d{2}-\d{2}$/.test(item.dueDate) && item.dueDate >= todayStr ? item.dueDate : null,
          created_by: user.id,
          created_by_name: user.fullName || item.reportToTeacherName,
        })
        .select('id')
        .single();
      if (!annError && annData?.id) {
        item.announcementId = String(annData.id);
        linkedToAnnouncementTable = true;
      }
    } catch {
      // Tetap lanjut karena GET /api/announcements juga menggabungkan tugas Rohis secara otomatis
    }
  }

  const persisted = await writeRohisWorkspace(
    { ...ws, assignments: [item, ...ws.assignments] },
    user.email,
  );

  // Otomatis kirim pengumuman ke Pengumuman Ruang Guru untuk Guru Pendamping terkait
  await upsertGuruAnnouncement(
    buildRohisTeacherAnnouncement(item),
    user.email,
  );

  res.status(201).json({
    data: item,
    persisted,
    linkedToAnnouncementTable,
    message: `Tugas ${item.groupName} (Juz ${item.juz}) dipublikasikan ke Ruang Murid, Pengumuman Sekolah (${normalizedClass ? `Kelas ${normalizedClass}` : 'Semua Kelas'}), dan otomatis dikirim ke Pengumuman Ruang Guru untuk ${item.reportToTeacherName}.`,
  });
});

app.delete('/api/rohis/assignments/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat menghapus tugas ini.',
    });
    return;
  }
  const id = String(req.params.id || '').trim();
  const ws = await readRohisWorkspace();
  const target = ws.assignments.find((a) => a.id === id);
  if (!target) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Tugas tadarus tidak ditemukan.' });
    return;
  }
  if (target.announcementId) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      try {
        await admin.from('school_announcements').delete().eq('id', target.announcementId);
      } catch {
        // abaikan jika sudah terhapus
      }
    }
  }
  await writeRohisWorkspace(
    { ...ws, assignments: ws.assignments.filter((a) => a.id !== id) },
    user.email,
  );
  await deleteGuruAnnouncementByRef(`rohis-tugas:${id}`, user.email);
  res.json({ message: 'Tugas tadarus dan pengumuman terkait berhasil dihapus.' });
});

// =========================================================================
// PENGUMUMAN INTERNAL RUANG GURU (WAKA, KEPSEK & RAPAT, UJIAN, OSN, OSIS, EKSKUL)
// =========================================================================
type ServerGuruAnnouncementSource =
  | 'waka'
  | 'kepsek_rapat'
  | 'kepanitiaan_ujian'
  | 'osn'
  | 'osis'
  | 'ekskul';

interface ServerGuruAnnouncement {
  id: string;
  sourceUnit: ServerGuruAnnouncementSource;
  sourceLabel: string;
  title: string;
  body: string;
  targetTeacherName?: string | null;
  isAuto?: boolean;
  priority: 'normal' | 'penting';
  linkedRefId?: string | null;
  createdByName: string;
  createdByEmail?: string;
  createdAt: string;
}

const GURU_SOURCE_LABELS: Record<ServerGuruAnnouncementSource, string> = {
  waka: 'Wakil Kepala Sekolah',
  kepsek_rapat: 'Kepala Sekolah & Rapat',
  kepanitiaan_ujian: 'Kepanitiaan Ujian',
  osn: 'Pembinaan OSN',
  osis: 'Ruang OSIS',
  ekskul: 'Ekstrakurikuler',
};

let guruAnnouncementsMemory: ServerGuruAnnouncement[] = [];

async function readGuruAnnouncements(): Promise<ServerGuruAnnouncement[]> {
  const admin = createSupabaseAdminClient();
  if (!admin) return guruAnnouncementsMemory;
  try {
    const { data } = await admin
      .from('curriculum_workspace_state')
      .select('state_json')
      .eq('workspace_key', 'guru_announcements_workspace')
      .maybeSingle();
    const raw = (data?.state_json as { items?: ServerGuruAnnouncement[] } | null) || null;
    if (raw && Array.isArray(raw.items)) {
      guruAnnouncementsMemory = raw.items;
    }
    return guruAnnouncementsMemory;
  } catch {
    return guruAnnouncementsMemory;
  }
}

async function writeGuruAnnouncements(
  items: ServerGuruAnnouncement[],
  actorEmail?: string,
): Promise<boolean> {
  const trimmed = items.slice(0, 200);
  guruAnnouncementsMemory = trimmed;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = new Date().toISOString();
  try {
    const { error } = await admin.from('curriculum_workspace_state').upsert(
      {
        workspace_key: 'guru_announcements_workspace',
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `GANN-${Date.now()}`,
        state_json: { items: trimmed, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso,
      },
      { onConflict: 'workspace_key' },
    );
    return !error;
  } catch {
    return false;
  }
}

function buildRohisTeacherAnnouncement(item: ServerRohisAssignment): ServerGuruAnnouncement {
  const targetClassLabel =
    item.targetClass && item.targetClass !== 'Semua Kelas'
      ? `Kelas ${item.targetClass}`
      : 'Semua Kelas';
  const surahText = item.surahName
    ? `, QS. ${item.surahName}${item.ayatStart && item.ayatEnd ? ` mulai ayat ${item.ayatStart} sampai ${item.ayatEnd}` : ''}`
    : '';
  const notesText = item.notes ? `\nArahan: ${item.notes}` : '';
  return {
    id: `gann-rohis-${item.id}`,
    sourceUnit: 'ekskul',
    sourceLabel: 'Ekstrakurikuler (Rohis)',
    title: `Tugas Membimbing Tadarus — ${item.reportToTeacherName} (${item.groupName})`,
    body: `Guru atas nama ${item.reportToTeacherName} dimohon untuk membimbing siswa untuk tadarus ${targetClassLabel}, ${item.groupName}, Juz ${item.juz}${surahText} (Jadwal: ${item.dueDate}).${notesText}\nSilakan pantau laporan siswa di Ruang Guru → Ekstrakurikuler → Rohis → Laporan Guru Pendamping.`,
    targetTeacherName: item.reportToTeacherName,
    isAuto: true,
    priority: 'penting',
    linkedRefId: `rohis-tugas:${item.id}`,
    createdByName: item.publishedByName || 'Pembina Utama Rohis',
    createdByEmail: item.publishedByEmail,
    createdAt: item.publishedAt || new Date().toISOString(),
  };
}

async function upsertGuruAnnouncement(
  entry: ServerGuruAnnouncement,
  actorEmail?: string,
): Promise<{ item: ServerGuruAnnouncement; persisted: boolean }> {
  const current = await readGuruAnnouncements();
  let next: ServerGuruAnnouncement[];
  if (entry.linkedRefId) {
    const idx = current.findIndex((i) => i.linkedRefId === entry.linkedRefId);
    if (idx >= 0) {
      const updated: ServerGuruAnnouncement = {
        ...entry,
        id: current[idx].id,
        createdAt: new Date().toISOString(),
      };
      next = [...current];
      next[idx] = updated;
      next.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      const persisted = await writeGuruAnnouncements(next, actorEmail);
      return { item: updated, persisted };
    }
  }
  next = [entry, ...current].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const persisted = await writeGuruAnnouncements(next, actorEmail);
  return { item: entry, persisted };
}

async function deleteGuruAnnouncementByRef(
  linkedRefId: string,
  actorEmail?: string,
): Promise<void> {
  const current = await readGuruAnnouncements();
  const filtered = current.filter((i) => i.linkedRefId !== linkedRefId);
  if (filtered.length !== current.length) {
    await writeGuruAnnouncements(filtered, actorEmail);
  }
}

app.get('/api/guru-announcements', async (_req, res) => {
  const [stored, rohisWs] = await Promise.all([
    readGuruAnnouncements(),
    readRohisWorkspace(),
  ]);
  const existingRefs = new Set(stored.map((s) => s.linkedRefId).filter(Boolean));
  const missingRohis = rohisWs.assignments
    .filter((a) => !existingRefs.has(`rohis-tugas:${a.id}`))
    .map((a) => buildRohisTeacherAnnouncement(a));
  const merged = [...stored, ...missingRohis].sort((a, b) =>
    String(b.createdAt || '').localeCompare(String(a.createdAt || '')),
  );
  res.json({ data: merged });
});

app.post('/api/guru-announcements', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru, Pembina, Panitia, Waka, atau Kepala Sekolah yang dapat menerbitkan pengumuman Ruang Guru.',
    });
    return;
  }
  const schema = z.object({
    sourceUnit: z.enum(['waka', 'kepsek_rapat', 'kepanitiaan_ujian', 'osn', 'osis', 'ekskul']),
    sourceLabel: z.string().trim().max(80).optional(),
    title: z.string().trim().min(3, 'Judul pengumuman minimal 3 karakter.').max(200),
    body: z.string().trim().min(5, 'Isi pengumuman minimal 5 karakter.').max(3000),
    targetTeacherName: z.string().trim().max(140).optional().nullable(),
    isAuto: z.boolean().optional().default(false),
    priority: z.enum(['normal', 'penting']).optional().default('normal'),
    linkedRefId: z.string().trim().max(160).optional().nullable(),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }

  const entry: ServerGuruAnnouncement = {
    id: `gann-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    sourceUnit: parsed.data.sourceUnit,
    sourceLabel: parsed.data.sourceLabel || GURU_SOURCE_LABELS[parsed.data.sourceUnit],
    title: parsed.data.title,
    body: parsed.data.body,
    targetTeacherName: parsed.data.targetTeacherName || null,
    isAuto: Boolean(parsed.data.isAuto),
    priority: parsed.data.priority,
    linkedRefId: parsed.data.linkedRefId || null,
    createdByName: user.fullName || user.email,
    createdByEmail: user.email,
    createdAt: new Date().toISOString(),
  };

  const { item, persisted } = await upsertGuruAnnouncement(entry, user.email);
  res.status(201).json({
    data: item,
    persisted,
    message: `Pengumuman "${item.title}" berhasil dipublikasikan ke Pengumuman Ruang Guru.`,
  });
});

app.delete('/api/guru-announcements/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru atau Staf Sekolah berwenang yang dapat menghapus pengumuman Ruang Guru.',
    });
    return;
  }
  const id = String(req.params.id || '').trim();
  const current = await readGuruAnnouncements();
  const target = current.find((i) => i.id === id);
  if (!target) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Pengumuman tidak ditemukan.' });
    return;
  }
  await writeGuruAnnouncements(
    current.filter((i) => i.id !== id),
    user.email,
  );
  res.json({ message: 'Pengumuman Ruang Guru berhasil dihapus.' });
});

app.get('/api/rohis/reports', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat melihat rekap laporan siswa.',
    });
    return;
  }
  const ws = await readRohisWorkspace();
  const dateFilter = String(req.query.date || '').trim();
  const filtered = dateFilter
    ? ws.reports.filter((r) => r.activityDate === dateFilter)
    : ws.reports;
  res.json({
    data: filtered,
    config: ws.config,
  });
});

app.post('/api/rohis/reports', async (req, res) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || 'unknown');
  if (!checkRohisReportRateLimit(clientIp)) {
    res.status(429).json({
      error: 'RATE_LIMITED',
      message: 'Terlalu banyak pengiriman laporan dari perangkat ini. Tunggu sebentar lalu coba lagi.',
    });
    return;
  }
  const schema = z.object({
    assignmentId: z.string().trim().max(120).optional().nullable(),
    groupName: z.string().trim().min(2, 'Kelompok wajib diisi.').max(80),
    className: z.string().trim().min(1, 'Kelas wajib dipilih.').max(20),
    studentId: z.string().trim().max(120).optional().nullable(),
    studentName: z.string().trim().min(2, 'Nama siswa wajib dipilih atau diisi.').max(140),
    activityDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal tidak valid.'),
    juz: z.number().int().min(1).max(30),
    surahNumber: z.number().int().min(1).max(114),
    surahName: z.string().trim().min(2).max(80),
    ayatStart: z.number().int().min(1).max(286),
    ayatEnd: z.number().int().min(1).max(286),
    reportToTeacherName: z.string().trim().min(2, 'Pilih nama guru penerima laporan.').max(140),
    reportToTeacherNip: z.string().trim().max(40).optional().default(''),
    notes: z.string().trim().max(1000).optional().default(''),
    photoDataUrl: z.string().max(700_000, 'Ukuran foto terlalu besar, kompres otomatis lalu ulangi.').optional().nullable(),
    studentSignatureDataUrl: z.string().max(300_000, 'Ukuran gambar tanda tangan siswa terlalu besar.').optional().nullable(),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  if (parsed.data.ayatEnd < parsed.data.ayatStart) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: 'Ayat selesai harus sama atau lebih besar dari ayat mulai.',
    });
    return;
  }
  const safePhoto =
    parsed.data.photoDataUrl && /^data:image\/(jpeg|jpg|png|webp);base64,/i.test(parsed.data.photoDataUrl)
      ? parsed.data.photoDataUrl
      : null;
  const safeStudentSignature =
    parsed.data.studentSignatureDataUrl && /^data:image\/(jpeg|jpg|png|webp);base64,/i.test(parsed.data.studentSignatureDataUrl)
      ? parsed.data.studentSignatureDataUrl
      : null;

  const ws = await readRohisWorkspace();
  const report: ServerRohisReport = {
    id: `rohis-lap-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    assignmentId: parsed.data.assignmentId || null,
    groupName: parsed.data.groupName,
    className: parsed.data.className,
    studentId: parsed.data.studentId || null,
    studentName: parsed.data.studentName,
    activityDate: parsed.data.activityDate,
    juz: parsed.data.juz,
    surahNumber: parsed.data.surahNumber,
    surahName: parsed.data.surahName,
    ayatStart: parsed.data.ayatStart,
    ayatEnd: parsed.data.ayatEnd,
    reportToTeacherName: parsed.data.reportToTeacherName,
    reportToTeacherNip: parsed.data.reportToTeacherNip || '',
    mainAdvisorName: ws.config.mainAdvisorName,
    mainAdvisorNip: ws.config.mainAdvisorNip,
    notes: parsed.data.notes || '',
    photoDataUrl: safePhoto,
    studentSignatureDataUrl: safeStudentSignature,
    status: 'Menunggu Verifikasi',
    submittedAt: new Date().toISOString(),
  };

  const persisted = await writeRohisWorkspace(
    { ...ws, reports: [report, ...ws.reports] },
    undefined,
  );
  res.status(201).json({
    data: report,
    persisted,
    message: `Laporan tadarus ${report.studentName} (${report.groupName}) berhasil dikirim ke Guru Pendamping ${report.reportToTeacherName}.`,
  });
});

app.patch('/api/rohis/reports/:id/status', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat memverifikasi laporan.',
    });
    return;
  }
  const schema = z.object({
    status: z.enum(['Menunggu Verifikasi', 'Diterima', 'Perlu Perbaikan']),
    reviewerNote: z.string().trim().max(500).optional().default(''),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const id = String(req.params.id || '').trim();
  const ws = await readRohisWorkspace();
  const idx = ws.reports.findIndex((r) => r.id === id);
  if (idx < 0) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Laporan tadarus tidak ditemukan.' });
    return;
  }
  const updated: ServerRohisReport = {
    ...ws.reports[idx],
    status: parsed.data.status,
    reviewerNote: parsed.data.reviewerNote || '',
    reviewedByName: user.fullName || user.email,
    reviewedAt: new Date().toISOString(),
  };
  const nextReports = [...ws.reports];
  nextReports[idx] = updated;
  await writeRohisWorkspace({ ...ws, reports: nextReports }, user.email);
  res.json({ data: updated, message: `Status laporan ${updated.studentName} diperbarui menjadi "${updated.status}".` });
});

app.delete('/api/rohis/reports/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat menghapus laporan ini.',
    });
    return;
  }
  const id = String(req.params.id || '').trim();
  const ws = await readRohisWorkspace();
  if (!ws.reports.some((r) => r.id === id)) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Laporan tadarus tidak ditemukan.' });
    return;
  }
  await writeRohisWorkspace(
    { ...ws, reports: ws.reports.filter((r) => r.id !== id) },
    user.email,
  );
  res.json({ message: 'Laporan tadarus berhasil dihapus.' });
});

// Kiriman rekap bertanda tangan dari Guru Pendamping ke Pembina Utama Rohis
app.get('/api/rohis/mentor-submissions', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat membuka rekap Guru Pendamping.',
    });
    return;
  }
  const ws = await readRohisWorkspace();
  const dateFilter = String(req.query.date || '').trim();
  const list = dateFilter
    ? (ws.mentorSubmissions || []).filter((m) => m.activityDate === dateFilter)
    : (ws.mentorSubmissions || []);
  res.json({
    data: list,
    config: ws.config,
  });
});

app.post('/api/rohis/mentor-submissions', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pendamping Rohis atau Staf Sekolah yang dapat mengirim laporan ke Pembina Utama.',
    });
    return;
  }
  const schema = z.object({
    activityDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal tidak valid.'),
    mentorTeacherName: z.string().trim().min(2, 'Pilih nama Guru Pendamping.').max(140),
    mentorTeacherNip: z.string().trim().max(40).optional().default(''),
    mentorSignatureDataUrl: z
      .string()
      .min(20, 'Tanda tangan Guru Pendamping wajib dibubuhkan sebelum mengirim ke Pembina Utama.')
      .max(300_000, 'Ukuran gambar tanda tangan terlalu besar.'),
    notes: z.string().trim().max(1000).optional().default(''),
    reportIds: z.array(z.string().trim().min(1)).min(1, 'Belum ada laporan siswa untuk dikirim ke Pembina Utama.'),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  if (!/^data:image\/(png|jpeg|jpg|webp);base64,/i.test(parsed.data.mentorSignatureDataUrl)) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Format tanda tangan tidak valid.' });
    return;
  }

  const ws = await readRohisWorkspace();
  const idSet = new Set(parsed.data.reportIds);
  const matchedReports = ws.reports.filter(
    (r) =>
      idSet.has(r.id) &&
      r.activityDate === parsed.data.activityDate &&
      r.reportToTeacherName === parsed.data.mentorTeacherName,
  );
  if (matchedReports.length === 0) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: 'Tidak ditemukan laporan siswa untuk Guru Pendamping dan tanggal yang dipilih.',
    });
    return;
  }

  const uniqueGroups = Array.from(new Set(matchedReports.map((r) => r.groupName)));
  const existingIdx = (ws.mentorSubmissions || []).findIndex(
    (m) =>
      m.activityDate === parsed.data.activityDate &&
      m.mentorTeacherName === parsed.data.mentorTeacherName,
  );
  const submission: ServerRohisMentorSubmission = {
    id: existingIdx >= 0
      ? ws.mentorSubmissions[existingIdx].id
      : `rohis-gp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    activityDate: parsed.data.activityDate,
    mentorTeacherName: parsed.data.mentorTeacherName,
    mentorTeacherNip: parsed.data.mentorTeacherNip || '',
    mentorSignatureDataUrl: parsed.data.mentorSignatureDataUrl,
    notes: parsed.data.notes || '',
    reportIds: matchedReports.map((r) => r.id),
    groupNames: uniqueGroups,
    totalStudents: matchedReports.length,
    submittedByEmail: user.email,
    submittedAt: new Date().toISOString(),
  };

  const nextSubmissions = [...(ws.mentorSubmissions || [])];
  if (existingIdx >= 0) {
    nextSubmissions[existingIdx] = submission;
  } else {
    nextSubmissions.unshift(submission);
  }
  const persisted = await writeRohisWorkspace(
    { ...ws, mentorSubmissions: nextSubmissions },
    user.email,
  );
  res.status(existingIdx >= 0 ? 200 : 201).json({
    data: submission,
    persisted,
    message: `Laporan bertanda tangan Guru Pendamping (${submission.mentorTeacherName}, ${submission.totalStudents} siswa) berhasil dikirim ke Pembina Utama Rohis.`,
  });
});

app.delete('/api/rohis/mentor-submissions/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat menghapus kiriman ini.',
    });
    return;
  }
  const id = String(req.params.id || '').trim();
  const ws = await readRohisWorkspace();
  if (!(ws.mentorSubmissions || []).some((m) => m.id === id)) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Kiriman Guru Pendamping tidak ditemukan.' });
    return;
  }
  await writeRohisWorkspace(
    { ...ws, mentorSubmissions: (ws.mentorSubmissions || []).filter((m) => m.id !== id) },
    user.email,
  );
  res.json({ message: 'Kiriman Guru Pendamping berhasil dihapus dari Rekap Pembina Utama.' });
});

// Ekstraksi soal otomatis dari Teks/Impor, File Word (.docx), Link Soal (URL), dan Foto Soal
// beserta pembuatan Kunci Jawaban, Pembahasan, Jawaban Ideal, dan Rubrik secara otomatis.
app.post('/api/bank-soal/extract', async (req, res) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || 'unknown');
  if (!checkExtractRateLimit(clientIp)) {
    res.status(429).json({
      error: 'RATE_LIMITED',
      message: 'Terlalu banyak permintaan ekstraksi soal dari perangkat ini. Tunggu sekitar 1 menit lalu coba lagi.',
    });
    return;
  }

  const schema = z.object({
    mode: z.enum(['text', 'url', 'photo', 'docx']),
    subjectName: z.string().trim().min(2).max(120),
    gradeLevel: z.enum(['X', 'XI', 'XII']).default('X'),
    presetId: z.string().trim().min(2).max(40).default('kuis'),
    presetLabel: z.string().trim().min(2).max(80).default('Kuis'),
    semester: z.enum(['Ganjil', 'Genap']).default('Ganjil'),
    rawText: z.string().max(40_000).optional(),
    url: z.string().max(1500).optional(),
    docxBase64: z.string().max(6_500_000).optional(),
    sourceName: z.string().max(200).optional(),
    extraHint: z.string().max(800).optional(),
    maxQuestions: z.number().int().min(1).max(40).default(25),
    images: z
      .array(
        z.object({
          mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
          dataBase64: z.string().min(40).max(7_000_000),
        }),
      )
      .max(5)
      .optional(),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Format permintaan ekstraksi soal tidak valid.',
    });
    return;
  }

  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: 'GEMINI_NOT_CONFIGURED',
      message: 'GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets.',
    });
    return;
  }

  const payload = parsed.data;
  let sourceDescription = payload.sourceName || payload.mode;
  let extractedSourceText = '';

  try {
    if (payload.mode === 'text') {
      extractedSourceText = (payload.rawText || '').trim();
      if (extractedSourceText.length < 10) {
        res.status(400).json({
          error: 'VALIDATION_ERROR',
          message: 'Teks soal terlalu pendek. Tempelkan daftar soal atau unggah file Excel/CSV/TXT.',
        });
        return;
      }
      sourceDescription = payload.sourceName || 'Teks / Impor File Soal';
    } else if (payload.mode === 'docx') {
      if (!payload.docxBase64) {
        res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Data file Word (.docx) belum terlampir.' });
        return;
      }
      extractedSourceText = extractDocxTextFromBase64(payload.docxBase64);
      sourceDescription = payload.sourceName || 'Dokumen Microsoft Word (.docx)';
    } else if (payload.mode === 'url') {
      if (!payload.url || !payload.url.trim()) {
        res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Masukkan alamat link soal (URL) terlebih dahulu.' });
        return;
      }
      const fetched = await fetchSafeQuestionUrlText(payload.url);
      extractedSourceText = fetched.text;
      sourceDescription = `${fetched.sourceHint}: ${fetched.finalUrl}`;
    } else if (payload.mode === 'photo') {
      if (!payload.images || payload.images.length === 0) {
        res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Unggah atau ambil minimal 1 foto lembar soal.' });
        return;
      }
      sourceDescription = `${payload.images.length} Foto Lembar Soal`;
    }
  } catch (err) {
    res.status(400).json({
      error: 'SOURCE_READ_ERROR',
      message: err instanceof Error ? err.message : 'Gagal membaca sumber soal yang dikirim.',
    });
    return;
  }

  const outputSchema = {
    type: 'object',
    properties: {
      sourceSummary: {
        type: 'string',
        description: 'Ringkasan singkat (1-2 kalimat) tentang jumlah soal yang terbaca dan apakah kunci/pembahasan dilengkapi otomatis.',
      },
      questions: {
        type: 'array',
        description: 'Daftar butir soal terstruktur lengkap dengan kunci jawaban dan pembahasan.',
        items: {
          type: 'object',
          properties: {
            type: { type: 'string', enum: ['PG', 'Uraian'] },
            difficulty: { type: 'string', enum: ['Mudah', 'Sedang', 'Sulit'] },
            topic: { type: 'string', description: 'Topik atau indikator materi singkat.' },
            questionText: { type: 'string', description: 'Rumusan lengkap pertanyaan tanpa nomor urut di depan.' },
            options: {
              type: 'array',
              description: 'Wajib 5 opsi (A sampai E) bila type = PG. Kosongkan bila type = Uraian.',
              items: {
                type: 'object',
                properties: {
                  key: { type: 'string', enum: ['A', 'B', 'C', 'D', 'E'] },
                  text: { type: 'string' },
                },
                required: ['key', 'text'],
              },
            },
            correctAnswer: { type: 'string', enum: ['A', 'B', 'C', 'D', 'E'], description: 'Kunci jawaban PG.' },
            explanation: { type: 'string', description: 'Pembahasan jelas dan ringkas mengapa kunci benar.' },
            modelAnswer: { type: 'string', description: 'Contoh jawaban ideal lengkap untuk soal Uraian.' },
            rubric: { type: 'string', description: 'Rubrik penilaian dan bobot skor untuk soal Uraian.' },
          },
          required: ['type', 'difficulty', 'topic', 'questionText'],
        },
      },
    },
    required: ['sourceSummary', 'questions'],
  };

  const systemInstruction =
    'Anda adalah pakar evaluasi pendidikan & penyusun Bank Soal SMA Kurikulum Merdeka (SMAN 2 Buay Bahuga, Way Kanan, Lampung). Gunakan Bahasa Indonesia baku dan akurat. Untuk setiap soal yang diekstrak dari teks, dokumen, tautan web, atau foto: (1) pertahankan angka, satuan, rumus, dan pilihan jawaban aslinya secara presisi; (2) jika kunci jawaban/pembahasan sudah ada pada sumber, verifikasi dan gunakan; (3) jika kunci jawaban atau pembahasan belum ada, SELESAIKAN soal tersebut secara otomatis dan buat kunci jawaban, pembahasan, jawaban ideal (Uraian), serta rubrik penilaian yang tepat; (4) untuk soal PG yang hanya memiliki 4 opsi (A-D), tambahkan 1 pengecoh logis sebagai opsi E agar sesuai standar SMA 5 opsi.';

  const commonGuidelines = `
Konteks Paket Bank Soal Tujuan:
- Mata Pelajaran: ${payload.subjectName}
- Jenjang/Kelas: Kelas ${payload.gradeLevel} (Semester ${payload.semester})
- Jenis Paket: ${payload.presetLabel}
- Batas Maksimal Soal: ${payload.maxQuestions} butir
${payload.extraHint ? `- Catatan Guru: ${payload.extraHint}` : ''}

Aturan Wajib:
1. Hapus nomor urut seperti "1.", "2)", "A." dari awal teks questionText dan teks opsi.
2. Untuk soal Pilihan Ganda (PG), WAJIB sertakan 5 opsi berurutan (A, B, C, D, E), correctAnswer (salah satu A–E), dan explanation (pembahasan langkah demi langkah yang mudah dipahami siswa).
3. Untuk soal Uraian/Esai, WAJIB sertakan modelAnswer (contoh jawaban ideal) dan rubric (kriteria & persentase skor).
4. Jika sumber berupa materi/artikel tanpa daftar soal eksplisit, susun hingga maksimal ${Math.min(10, payload.maxQuestions)} soal bermutu (campuran PG dan Uraian) yang relevan dengan isi link/teks tersebut.
5. Jika ada bagian foto yang sedikit buram, tafsirkan secara wajar dan berikan tanda [periksa ulang guru] hanya pada bagian yang tidak terbaca pasti.
6. Kembalikan JSON valid sesuai skema tanpa teks di luar JSON.`;

  try {
    let aiResult: { sourceSummary?: string; questions?: ExtractedRawQuestion[] };

    if (payload.mode === 'photo' && payload.images) {
      aiResult = await generateMultimodalJsonWithGemini<{
        sourceSummary?: string;
        questions?: ExtractedRawQuestion[];
      }>({
        images: payload.images,
        prompt: `Baca seluruh butir soal (cetak maupun tulisan tangan) pada ${payload.images.length} foto berikut, lalu ekstrak menjadi format soal digital siap pakai beserta Kunci Jawaban, Pembahasan, Jawaban Ideal, dan Rubrik secara otomatis.\n${commonGuidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: 'low',
      });
    } else {
      aiResult = await generateJsonWithGemini<{
        sourceSummary?: string;
        questions?: ExtractedRawQuestion[];
      }>({
        prompt: `Sumber: ${sourceDescription}\n\nIsi Teks Sumber:\n"""\n${extractedSourceText.slice(0, 34_000)}\n"""\n\nTugas: Ekstrak seluruh soal dari teks sumber di atas (atau susun soal jika sumber berupa materi) sekaligus buatkan Kunci Jawaban, Pembahasan, Jawaban Ideal, dan Rubrik secara otomatis.\n${commonGuidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: 'low',
      });
    }

    const normalized = normalizeExtractedQuestions(
      Array.isArray(aiResult.questions) ? aiResult.questions.slice(0, payload.maxQuestions) : [],
      payload.subjectName,
      payload.semester,
    );

    if (normalized.length === 0) {
      res.status(422).json({
        error: 'NO_QUESTIONS_FOUND',
        message: 'Tidak ada butir soal yang berhasil dikenali dari sumber tersebut. Pastikan teks/foto/link berisi soal yang terbaca jelas.',
      });
      return;
    }

    res.json({
      questions: normalized,
      sourceSummary:
        aiResult.sourceSummary ||
        `Berhasil mengekstrak ${normalized.length} butir soal lengkap dengan kunci jawaban dan pembahasan otomatis.`,
      notice:
        'Soal, kunci jawaban, dan pembahasan dilengkapi otomatis dengan bantuan AI. Mohon periksa singkat sebelum dipublikasikan ke Ruang Murid.',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal memproses ekstraksi soal otomatis.';
    res.status(502).json({ error: 'AI_EXTRACT_ERROR', message });
  }
});

// -----------------------------------------------------------------------------
// BAHAN AJAR / BAHAN BACAAN SISWA SIAP PAKAI (PUBLIKASI KE RUANG MURID)
// Menggunakan curriculum_workspace_state (key='bahan_ajar_published') dan
// app_user_documents (doc_type='bahan_ajar_reading').
// -----------------------------------------------------------------------------
interface ServerBahanAjarItem {
  id: string;
  subjectName: string;
  chapterNumber: number;
  chapterLabel: string;
  title: string;
  fase: string;
  semester: 'Ganjil' | 'Genap';
  estimatedMinutes: number;
  learningObjectives: string[];
  summary: string;
  sections: Array<{
    heading: string;
    body: string;
    visualKey?: 'wirausaha' | '6m' | 'produksi_k3' | 'hpp' | 'pemasaran';
    highlights?: string[];
    imageCaption?: string;
  }>;
  keyConcepts: Array<{ term: string; definition: string }>;
  workedExample?: string;
  reflectionQuestions: string[];
  practiceTask: string;
  sourceLabel?: string;
  isAiGenerated?: boolean;
  bookField?:
    | 'Kerajinan'
    | 'Rekayasa'
    | 'Budidaya'
    | 'Pengolahan'
    | 'Seni Rupa'
    | 'Seni Musik'
    | 'Seni Tari'
    | 'Seni Teater'
    | 'Bab 1'
    | 'Bab 2'
    | 'Bab 3'
    | 'Bab 4'
    | 'Bab 5'
    | 'Bab 6'
    | 'Bab 7'
    | 'Bab 8'
    | 'Bab 9'
    | 'Bab 10'
    | 'Tema 1'
    | 'Tema 2'
    | 'Tema 3'
    | 'Topik 1'
    | 'Topik 2'
    | 'Topik 3'
    | 'Topik 4'
    | 'Topik 5';
  bookGrade?: 'X' | 'XI' | 'XII';
  bookTheme?: string;
  bookSubtitle?: string;
  coverKey?: string;
  coverImage?: string;
  illustration?: {
    palette: string;
    motif: string;
    eyebrow: string;
    headline: string;
    chips: [string, string, string];
  };
  sixMData?: Array<{
    key: 'Man' | 'Money' | 'Material' | 'Machine' | 'Method' | 'Market';
    label: string;
    detail: string;
  }>;
  productionSteps?: Array<{
    step: number;
    title: string;
    detail: string;
    k3Note: string;
  }>;
  packagingLevels?: {
    primer: string;
    sekunder: string;
    tersier: string;
    labelInfo: string;
  };
  hppData?: {
    unitLabel: string;
    batchSize: number;
    fixedCost: number;
    variableCostPerUnit: number;
    marginPerUnit: number;
    breakdown: Array<{ item: string; amount: number; category: 'Tetap' | 'Variabel' }>;
  };
  marketingData?: {
    channels: string[];
    evaluation: Array<{
      aspect: 'Pasar' | 'Teknis' | 'Keuangan';
      indicator: string;
      target: string;
    }>;
  };
  swotData?: {
    strength: string[];
    weakness: string[];
    opportunity: string[];
    threat: string[];
  };
  reportChecklist?: string[];
  artCards?: Array<{
    badge: string;
    title: string;
    detail: string;
  }>;
  econDiagram?:
    | 'circular_flow'
    | 'equilibrium'
    | 'payment_flow'
    | 'financial_pillars'
    | 'financial_ecosystem'
    | 'business_entities'
    | 'lorenz_gini'
    | 'growth_development'
    | 'labor_unemployment'
    | 'inflation_ihk'
    | 'monetary_fiscal'
    | 'international_trade'
    | 'growth_theories_rostow'
    | 'trade_policy_bop'
    | 'trading_accounting_cycle'
    | 'apbn_apbd_fiscal'
    | 'intl_coop_fx';
  gradeLevel: string;
  targetClass: string;
  academicYear: string;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
  updatedAt?: string;
  fileName?: string;
  fileMime?: string;
  fileSize?: number;
  fileStorageProvider?: 'supabase' | 'disk';
  fileStorageKey?: string;
  hasDirectFile?: boolean;
}

const BAHAN_BACAAN_UPLOAD_DIR = path.resolve(process.cwd(), 'uploads', 'bahan_bacaan');
const BAHAN_BACAAN_INDEX_FILE = path.join(BAHAN_BACAAN_UPLOAD_DIR, '_index.json');
const MAX_BAHAN_BACAAN_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_BAHAN_BACAAN_EXTS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.ppt',
  '.pptx',
  '.txt',
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
]);
const BAHAN_BACAAN_MIME_BY_EXT: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.txt': 'text/plain; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

function sanitizeBahanBacaanFileName(raw: string): string {
  const base = path.basename(String(raw || 'bahan_bacaan.pdf')).replace(/[^a-zA-Z0-9._-]+/g, '_');
  const cleaned = base.replace(/^_+/, '').slice(0, 120);
  return cleaned || 'bahan_bacaan.pdf';
}

function isTeacherOrStaffUser(user: { email: string; roles: string[] }): boolean {
  return isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== 'murid');
}

function ensureUploadDir(): void {
  if (!fs.existsSync(BAHAN_BACAAN_UPLOAD_DIR)) {
    fs.mkdirSync(BAHAN_BACAAN_UPLOAD_DIR, { recursive: true });
  }
}

function loadDiskBahanBacaan(): ServerBahanAjarItem[] {
  try {
    if (!fs.existsSync(BAHAN_BACAAN_INDEX_FILE)) return memoryBahanAjarFallback.items;
    const raw = fs.readFileSync(BAHAN_BACAAN_INDEX_FILE, 'utf8');
    const parsed = JSON.parse(raw) as { items?: ServerBahanAjarItem[] };
    if (Array.isArray(parsed.items)) {
      memoryBahanAjarFallback.items = parsed.items;
      return parsed.items;
    }
  } catch {
    // ignore corrupt disk index
  }
  return memoryBahanAjarFallback.items;
}

function saveDiskBahanBacaan(items: ServerBahanAjarItem[]): void {
  memoryBahanAjarFallback.items = items;
  try {
    ensureUploadDir();
    fs.writeFileSync(
      BAHAN_BACAAN_INDEX_FILE,
      JSON.stringify({ items, updatedAt: new Date().toISOString() }, null, 2),
      'utf8',
    );
  } catch {
    // ignore write failure
  }
}

function normalizeBahanBacaanOutput(item: ServerBahanAjarItem): ServerBahanAjarItem {
  return {
    ...item,
    hasDirectFile: Boolean(item.fileStorageKey && item.fileName),
  };
}

function rowToBahanBacaanItem(row: Record<string, unknown>): ServerBahanAjarItem {
  const content = (row.content_json || {}) as Partial<ServerBahanAjarItem>;
  const fileStorageKey = typeof row.file_storage_key === 'string' ? row.file_storage_key : content.fileStorageKey;
  const fileName = typeof row.file_name === 'string' ? row.file_name : content.fileName;
  return normalizeBahanBacaanOutput({
    ...(content as ServerBahanAjarItem),
    id: String(row.id || content.id || ''),
    subjectName: String(row.subject_name || content.subjectName || ''),
    gradeLevel: String(row.grade_level || content.gradeLevel || 'X'),
    semester: (row.semester === 'Genap' ? 'Genap' : 'Ganjil'),
    targetClass: String(row.target_class || content.targetClass || 'Semua Kelas'),
    chapterNumber: Number(row.chapter_number || content.chapterNumber || 1),
    chapterLabel: String(row.chapter_label || content.chapterLabel || 'Bab 1'),
    title: String(row.title || content.title || ''),
    summary: String(row.summary ?? content.summary ?? ''),
    academicYear: String(row.academic_year || content.academicYear || SCHOOL_INFO.defaultAcademicYear || '2026/2027'),
    publishedByName: String(row.published_by_name || content.publishedByName || 'Guru'),
    publishedByEmail: typeof row.published_by_email === 'string' ? row.published_by_email : content.publishedByEmail,
    publishedAt: String(row.created_at || content.publishedAt || new Date().toISOString()),
    updatedAt: String(row.updated_at || content.updatedAt || new Date().toISOString()),
    fileName: fileName || undefined,
    fileMime: (typeof row.file_mime === 'string' ? row.file_mime : content.fileMime) || undefined,
    fileSize: row.file_size != null ? Number(row.file_size) : content.fileSize,
    fileStorageProvider:
      row.file_storage_provider === 'supabase' || row.file_storage_provider === 'disk'
        ? row.file_storage_provider
        : content.fileStorageProvider,
    fileStorageKey: fileStorageKey || undefined,
    learningObjectives: Array.isArray(content.learningObjectives) ? content.learningObjectives : [],
    sections: Array.isArray(content.sections) ? content.sections : [],
    keyConcepts: Array.isArray(content.keyConcepts) ? content.keyConcepts : [],
    reflectionQuestions: Array.isArray(content.reflectionQuestions) ? content.reflectionQuestions : [],
    practiceTask: typeof content.practiceTask === 'string' ? content.practiceTask : '',
    fase: typeof content.fase === 'string' ? content.fase : 'Fase E–F',
    estimatedMinutes: Number(content.estimatedMinutes || 30),
  });
}

function itemToBahanBacaanRow(item: ServerBahanAjarItem, actorEmail?: string) {
  const nowIso = new Date().toISOString();
  const { fileStorageKey, fileStorageProvider, fileName, fileMime, fileSize, ...contentRest } = item;
  return {
    id: item.id,
    subject_name: item.subjectName,
    grade_level: item.gradeLevel || 'X',
    semester: item.semester === 'Genap' ? 'Genap' : 'Ganjil',
    target_class: item.targetClass || 'Semua Kelas',
    chapter_number: Number(item.chapterNumber || 1),
    chapter_label: item.chapterLabel || 'Bab 1',
    title: item.title,
    summary: item.summary || '',
    file_name: fileName || null,
    file_mime: fileMime || null,
    file_size: fileSize != null ? Number(fileSize) : null,
    file_storage_provider: fileStorageProvider || null,
    file_storage_key: fileStorageKey || null,
    content_json: {
      ...contentRest,
      hasDirectFile: Boolean(fileStorageKey && fileName),
    },
    academic_year: item.academicYear || SCHOOL_INFO.defaultAcademicYear || '2026/2027',
    published_by_name: item.publishedByName || 'Guru',
    published_by_email: actorEmail || item.publishedByEmail || null,
    updated_at: nowIso,
  };
}

let bahanBacaanTableAvailable: boolean | null = null;

async function readLegacyWorkspaceItems(
  admin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>,
  key: string,
): Promise<ServerBahanAjarItem[]> {
  const { data, error } = await admin
    .from('curriculum_workspace_state')
    .select('state_json')
    .eq('workspace_key', key)
    .maybeSingle();
  if (error || !data?.state_json) return [];
  const stateJson = data.state_json as { items?: ServerBahanAjarItem[] };
  return Array.isArray(stateJson.items) ? stateJson.items.map(normalizeBahanBacaanOutput) : [];
}

async function saveBahanBacaanBinary(
  itemId: string,
  fileUpload: { name: string; mimeType?: string; base64: string },
): Promise<
  | { ok: true; fileName: string; fileMime: string; fileSize: number; fileStorageProvider: 'supabase' | 'disk'; fileStorageKey: string }
  | { ok: false; message: string }
> {
  const cleanName = sanitizeBahanBacaanFileName(fileUpload.name);
  const ext = path.extname(cleanName).toLowerCase();
  if (!ALLOWED_BAHAN_BACAAN_EXTS.has(ext)) {
    return {
      ok: false,
      message: `Format file "${ext || 'tidak dikenal'}" belum didukung. Gunakan PDF, DOC/DOCX, PPT/PPTX, TXT, atau gambar.`,
    };
  }
  const cleanBase64 = String(fileUpload.base64 || '').replace(/^data:[^;]+;base64,/, '').trim();
  if (!cleanBase64) {
    return { ok: false, message: 'Isi file kosong.' };
  }
  const buffer = Buffer.from(cleanBase64, 'base64');
  if (buffer.length === 0) {
    return { ok: false, message: 'File tidak valid atau rusak.' };
  }
  if (buffer.length > MAX_BAHAN_BACAAN_FILE_BYTES) {
    return { ok: false, message: 'Ukuran file maksimal 10 MB.' };
  }

  const fileMime = BAHAN_BACAAN_MIME_BY_EXT[ext] || 'application/octet-stream';
  const safeId = itemId.replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 60);
  const storageKey = `${safeId}_${crypto.randomUUID().slice(0, 8)}${ext}`;

  const admin = createSupabaseAdminClient();
  if (admin) {
    try {
      const { error } = await admin.storage.from('bahan_bacaan').upload(storageKey, buffer, {
        contentType: fileMime,
        upsert: true,
      });
      if (!error) {
        return {
          ok: true,
          fileName: cleanName,
          fileMime,
          fileSize: buffer.length,
          fileStorageProvider: 'supabase',
          fileStorageKey: storageKey,
        };
      }
    } catch {
      // Fallback cleanly to single disk folder below
    }
  }

  ensureUploadDir();
  const destPath = path.resolve(BAHAN_BACAAN_UPLOAD_DIR, storageKey);
  if (!destPath.startsWith(BAHAN_BACAAN_UPLOAD_DIR + path.sep)) {
    return { ok: false, message: 'Lokasi file tidak valid.' };
  }
  fs.writeFileSync(destPath, buffer);
  return {
    ok: true,
    fileName: cleanName,
    fileMime,
    fileSize: buffer.length,
    fileStorageProvider: 'disk',
    fileStorageKey: storageKey,
  };
}

async function deleteBahanBacaanBinary(item: Partial<ServerBahanAjarItem>): Promise<void> {
  if (!item.fileStorageKey) return;
  const safeKey = path.basename(item.fileStorageKey);
  if (item.fileStorageProvider === 'supabase') {
    const admin = createSupabaseAdminClient();
    if (admin) {
      try {
        await admin.storage.from('bahan_bacaan').remove([safeKey]);
      } catch {
        // ignore missing remote object
      }
    }
    return;
  }
  try {
    const targetPath = path.resolve(BAHAN_BACAAN_UPLOAD_DIR, safeKey);
    if (targetPath.startsWith(BAHAN_BACAAN_UPLOAD_DIR + path.sep) && fs.existsSync(targetPath)) {
      fs.unlinkSync(targetPath);
    }
  } catch {
    // ignore missing local file
  }
}

async function readBahanBacaanBinary(
  item: ServerBahanAjarItem,
): Promise<{ buffer: Buffer; mimeType: string; fileName: string } | null> {
  if (!item.fileStorageKey || !item.fileName) return null;
  const safeKey = path.basename(item.fileStorageKey);
  const mimeType = item.fileMime || BAHAN_BACAAN_MIME_BY_EXT[path.extname(safeKey).toLowerCase()] || 'application/octet-stream';
  const fileName = sanitizeBahanBacaanFileName(item.fileName);

  if (item.fileStorageProvider === 'supabase') {
    const admin = createSupabaseAdminClient();
    if (admin) {
      try {
        const { data, error } = await admin.storage.from('bahan_bacaan').download(safeKey);
        if (!error && data) {
          const arrayBuf = await data.arrayBuffer();
          return { buffer: Buffer.from(arrayBuf), mimeType, fileName };
        }
      } catch {
        // fall through to check disk
      }
    }
  }

  try {
    const targetPath = path.resolve(BAHAN_BACAAN_UPLOAD_DIR, safeKey);
    if (targetPath.startsWith(BAHAN_BACAAN_UPLOAD_DIR + path.sep) && fs.existsSync(targetPath)) {
      return { buffer: fs.readFileSync(targetPath), mimeType, fileName };
    }
  } catch {
    // ignore read error
  }
  return null;
}

const memoryBahanAjarFallback: {
  items: ServerBahanAjarItem[];
  readings: Array<Record<string, unknown>>;
} = {
  items: [],
  readings: [],
};

// SATU-SATUNYA sumber data bahan bacaan (bahan_bacaan) untuk Ruang Guru & Ruang Murid.
async function readPublishedBahanAjar(): Promise<ServerBahanAjarItem[]> {
  const cached = getCachedResponse<ServerBahanAjarItem[]>('bahan_bacaan_single_source');
  if (cached) return cached;

  const admin = createSupabaseAdminClient();
  if (!admin) {
    const localItems = loadDiskBahanBacaan().map(normalizeBahanBacaanOutput);
    setCachedResponse('bahan_bacaan_single_source', localItems, 10_000);
    return localItems;
  }

  // 1) Utamakan tabel tunggal public.bahan_bacaan (Migrasi 011)
  if (bahanBacaanTableAvailable !== false) {
    const { data, error } = await admin
      .from('bahan_bacaan')
      .select('*')
      .order('updated_at', { ascending: false })
      .limit(500);
    if (!error && Array.isArray(data)) {
      bahanBacaanTableAvailable = true;
      let items = data.map((row) => rowToBahanBacaanItem(row as Record<string, unknown>));
      // Migrasi satu kali jika tabel baru kosong tetapi data lama masih ada
      if (items.length === 0) {
        const fromWorkspaceNew = await readLegacyWorkspaceItems(admin, 'bahan_bacaan');
        const fromLegacy = fromWorkspaceNew.length > 0
          ? fromWorkspaceNew
          : await readLegacyWorkspaceItems(admin, 'bahan_ajar_published');
        if (fromLegacy.length > 0) {
          await admin
            .from('bahan_bacaan')
            .upsert(fromLegacy.map((it) => itemToBahanBacaanRow(it)), { onConflict: 'id' });
          items = fromLegacy;
        }
      }
      setCachedResponse('bahan_bacaan_single_source', items, 10_000);
      return items;
    }
    if (isMissingRelationError(error)) {
      bahanBacaanTableAvailable = false;
    }
  }

  // 2) Fallback satu-key di curriculum_workspace_state ('bahan_bacaan') sebelum Migrasi 011 dijalankan
  let items = await readLegacyWorkspaceItems(admin, 'bahan_bacaan');
  if (items.length === 0) {
    const legacy = await readLegacyWorkspaceItems(admin, 'bahan_ajar_published');
    if (legacy.length > 0) {
      items = legacy;
    }
  }
  if (items.length === 0) {
    items = loadDiskBahanBacaan().map(normalizeBahanBacaanOutput);
  }
  setCachedResponse('bahan_bacaan_single_source', items, 10_000);
  return items;
}

async function writePublishedBahanAjar(
  items: ServerBahanAjarItem[],
  actor: { email?: string },
): Promise<{ persistedRemote: boolean; storageSource: 'bahan_bacaan_table' | 'workspace_bahan_bacaan' | 'disk'; errorMessage?: string }> {
  const normalized = items.map(normalizeBahanBacaanOutput);
  saveDiskBahanBacaan(normalized);
  invalidateCachedResponse('bahan_bacaan_single_source');

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return { persistedRemote: false, storageSource: 'disk', errorMessage: 'Supabase belum dikonfigurasi.' };
  }

  if (bahanBacaanTableAvailable !== false) {
    const rows = normalized.map((it) => itemToBahanBacaanRow(it, actor.email));
    if (rows.length > 0) {
      const { error } = await admin.from('bahan_bacaan').upsert(rows, { onConflict: 'id' });
      if (!error) {
        bahanBacaanTableAvailable = true;
        return { persistedRemote: true, storageSource: 'bahan_bacaan_table' };
      }
      if (isMissingRelationError(error)) {
        bahanBacaanTableAvailable = false;
      } else {
        return { persistedRemote: false, storageSource: 'disk', errorMessage: error.message };
      }
    }
  }

  const nowIso = new Date().toISOString();
  const { error } = await admin.from('curriculum_workspace_state').upsert(
    {
      workspace_key: 'bahan_bacaan',
      owner_email: actor.email || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `BB-${Date.now()}`,
      state_json: { items: normalized, updatedAt: nowIso },
      updated_by_email: actor.email || null,
      updated_at: nowIso,
    },
    { onConflict: 'workspace_key' },
  );
  if (error) return { persistedRemote: false, storageSource: 'disk', errorMessage: error.message };
  return { persistedRemote: true, storageSource: 'workspace_bahan_bacaan' };
}

async function upsertOneBahanBacaan(
  item: ServerBahanAjarItem,
  actor: { email?: string },
): Promise<{ persistedRemote: boolean; storageSource: 'bahan_bacaan_table' | 'workspace_bahan_bacaan' | 'disk'; errorMessage?: string }> {
  const normalized = normalizeBahanBacaanOutput(item);
  const current = await readPublishedBahanAjar();
  const updated = [normalized, ...current.filter((p) => p.id !== normalized.id)].slice(0, 500);
  saveDiskBahanBacaan(updated);
  invalidateCachedResponse('bahan_bacaan_single_source');

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return { persistedRemote: false, storageSource: 'disk', errorMessage: 'Supabase belum dikonfigurasi.' };
  }
  if (bahanBacaanTableAvailable !== false) {
    const { error } = await admin
      .from('bahan_bacaan')
      .upsert(itemToBahanBacaanRow(normalized, actor.email), { onConflict: 'id' });
    if (!error) {
      bahanBacaanTableAvailable = true;
      return { persistedRemote: true, storageSource: 'bahan_bacaan_table' };
    }
    if (isMissingRelationError(error)) {
      bahanBacaanTableAvailable = false;
    } else {
      return { persistedRemote: false, storageSource: 'disk', errorMessage: error.message };
    }
  }
  return writePublishedBahanAjar(updated, actor);
}

async function removeOneBahanBacaan(
  targetId: string,
  actor: { email?: string },
): Promise<{ deletedItem: ServerBahanAjarItem | null; persistedRemote: boolean }> {
  const current = await readPublishedBahanAjar();
  const target = current.find((p) => p.id === targetId) || null;
  if (target) {
    await deleteBahanBacaanBinary(target);
  }
  const remaining = current.filter((p) => p.id !== targetId);
  saveDiskBahanBacaan(remaining);
  invalidateCachedResponse('bahan_bacaan_single_source');

  const admin = createSupabaseAdminClient();
  if (!admin) return { deletedItem: target, persistedRemote: false };

  if (bahanBacaanTableAvailable !== false) {
    const { error } = await admin.from('bahan_bacaan').delete().eq('id', targetId);
    if (!error) {
      bahanBacaanTableAvailable = true;
      return { deletedItem: target, persistedRemote: true };
    }
    if (isMissingRelationError(error)) {
      bahanBacaanTableAvailable = false;
    }
  }

  const res = await writePublishedBahanAjar(remaining, actor);
  return { deletedItem: target, persistedRemote: res.persistedRemote };
}

function filterBahanBacaanList(list: ServerBahanAjarItem[], query: Record<string, unknown>): ServerBahanAjarItem[] {
  const subject = String(query.subject || '').trim();
  const className = String(query.className || '').trim();
  const semester = String(query.semester || '').trim();
  const gradeLevel = String(query.gradeLevel || '').trim();

  let out = list;
  if (subject) out = out.filter((p) => p.subjectName === subject);
  if (gradeLevel && gradeLevel !== 'Semua') {
    out = out.filter((p) => !p.gradeLevel || p.gradeLevel === 'Semua' || p.gradeLevel === gradeLevel || p.bookGrade === gradeLevel);
  }
  if (className && className !== 'Semua Kelas') {
    out = out.filter((p) => p.targetClass === 'Semua Kelas' || p.targetClass === className);
  }
  if (semester && semester !== 'Semua') {
    out = out.filter((p) => p.semester === semester);
  }
  return out;
}

// Endpoint terpadu koleksi tunggal: /api/bahan-bacaan
app.get('/api/bahan-bacaan', async (req, res) => {
  const list = await readPublishedBahanAjar();
  res.json({
    data: filterBahanBacaanList(list, req.query as Record<string, unknown>),
    collection: 'bahan_bacaan',
  });
});

app.get('/api/bahan-bacaan/:id/download', async (req, res) => {
  const targetId = String(req.params.id || '').trim();
  const list = await readPublishedBahanAjar();
  const item = list.find((p) => p.id === targetId);
  if (!item) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Buku bacaan tidak ditemukan.' });
    return;
  }

  const binary = await readBahanBacaanBinary(item);
  if (!binary) {
    res.status(404).json({
      error: 'FILE_NOT_FOUND',
      message: 'File lampiran tidak ditemukan. Gunakan tombol Unduh PDF dari teks buku.',
    });
    return;
  }

  res.setHeader('Content-Type', binary.mimeType);
  res.setHeader('Content-Disposition', `attachment; filename="${binary.fileName}"`);
  res.setHeader('Content-Length', String(binary.buffer.length));
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'private, max-age=300');
  res.send(binary.buffer);
});

app.get('/api/bahan-bacaan/:id', async (req, res) => {
  const targetId = String(req.params.id || '').trim();
  const list = await readPublishedBahanAjar();
  const item = list.find((p) => p.id === targetId);
  if (!item) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Buku bacaan tidak ditemukan.' });
    return;
  }
  res.json({ data: item, collection: 'bahan_bacaan' });
});

app.post('/api/bahan-bacaan', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!isTeacherOrStaffUser(user)) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru, Wali Kelas, Waka, atau Admin sekolah yang dapat menambahkan bahan bacaan.',
    });
    return;
  }

  const uploadSchema = z.object({
    id: z.string().min(2).max(180).optional(),
    subjectName: z.string().min(2).max(120),
    gradeLevel: z.enum(['X', 'XI', 'XII', 'Semua']).default('X'),
    semester: z.enum(['Ganjil', 'Genap']).default('Ganjil'),
    targetClass: z.string().min(1).max(40).default('Semua Kelas'),
    chapterNumber: z.number().int().min(1).max(50).default(1),
    chapterLabel: z.string().min(1).max(80).default('Bab 1'),
    title: z.string().trim().min(2, 'Judul buku wajib diisi.').max(200),
    summary: z.string().max(1500).default(''),
    bodyText: z.string().max(40000).optional(),
    academicYear: z.string().max(30).optional(),
    estimatedMinutes: z.number().int().min(5).max(300).default(30),
    fileUpload: z
      .object({
        name: z.string().min(1).max(200),
        mimeType: z.string().max(120).optional(),
        base64: z.string().min(1),
      })
      .optional(),
  });

  const parsed = uploadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Data bahan bacaan tidak valid.',
    });
    return;
  }

  const payload = parsed.data;
  const itemId = payload.id || `bb-${Date.now()}-${crypto.randomUUID().slice(0, 6)}`;
  let fileMeta: Partial<ServerBahanAjarItem> = {};

  if (payload.fileUpload) {
    const savedFile = await saveBahanBacaanBinary(itemId, payload.fileUpload);
    if (!savedFile.ok) {
      res.status(400).json({ error: 'FILE_ERROR', message: savedFile.message });
      return;
    }
    fileMeta = {
      fileName: savedFile.fileName,
      fileMime: savedFile.fileMime,
      fileSize: savedFile.fileSize,
      fileStorageProvider: savedFile.fileStorageProvider,
      fileStorageKey: savedFile.fileStorageKey,
      hasDirectFile: true,
    };
  }

  const nowIso = new Date().toISOString();
  const bodySections = payload.bodyText?.trim()
    ? payload.bodyText
        .split(/\n{2,}/)
        .map((b) => b.trim())
        .filter(Boolean)
        .map((blk, i) => ({ heading: `Bagian ${i + 1}`, body: blk }))
    : fileMeta.fileName
      ? [
          {
            heading: 'Berkas Bacaan Resmi',
            body:
              payload.summary.trim() ||
              `File "${fileMeta.fileName}" siap dibaca dan diunduh langsung ke perangkat siswa tanpa perlu login Google Drive.`,
          },
        ]
      : [];

  const nextItem: ServerBahanAjarItem = {
    id: itemId,
    subjectName: payload.subjectName,
    chapterNumber: payload.chapterNumber,
    chapterLabel: payload.chapterLabel,
    title: payload.title,
    fase: payload.gradeLevel === 'X' ? 'Fase E' : payload.gradeLevel === 'Semua' ? 'Fase E–F' : 'Fase F',
    semester: payload.semester,
    estimatedMinutes: payload.estimatedMinutes,
    learningObjectives: [],
    summary:
      payload.summary.trim() ||
      (fileMeta.fileName ? `Dokumen bacaan ${fileMeta.fileName} untuk mata pelajaran ${payload.subjectName}.` : payload.title),
    sections: bodySections,
    keyConcepts: [],
    reflectionQuestions: [],
    practiceTask: '',
    sourceLabel: fileMeta.fileName ? 'File Upload Guru' : 'Disusun Guru',
    bookGrade: payload.gradeLevel === 'Semua' ? undefined : payload.gradeLevel,
    gradeLevel: payload.gradeLevel,
    targetClass: payload.targetClass,
    academicYear: payload.academicYear || SCHOOL_INFO.defaultAcademicYear || '2026/2027',
    publishedByName: user.fullName || `Guru ${payload.subjectName}`,
    publishedByEmail: user.email,
    publishedAt: nowIso,
    updatedAt: nowIso,
    ...fileMeta,
  };

  const saved = await upsertOneBahanBacaan(nextItem, { email: user.email });
  res.status(201).json({
    data: nextItem,
    collection: 'bahan_bacaan',
    persistedRemote: saved.persistedRemote,
    storageSource: saved.storageSource,
    message: `Buku "${nextItem.title}" tersimpan di koleksi tunggal bahan_bacaan dan otomatis tampil di Ruang Murid.`,
  });
});

app.put('/api/bahan-bacaan/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!isTeacherOrStaffUser(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/admin yang dapat mengedit bahan bacaan.' });
    return;
  }

  const targetId = String(req.params.id || '').trim();
  const current = await readPublishedBahanAjar();
  const existing = current.find((p) => p.id === targetId);
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Buku tidak ditemukan di koleksi bahan_bacaan.' });
    return;
  }

  const patchSchema = z.object({
    subjectName: z.string().min(2).max(120).optional(),
    gradeLevel: z.enum(['X', 'XI', 'XII', 'Semua']).optional(),
    semester: z.enum(['Ganjil', 'Genap']).optional(),
    targetClass: z.string().min(1).max(40).optional(),
    chapterNumber: z.number().int().min(1).max(50).optional(),
    chapterLabel: z.string().min(1).max(80).optional(),
    title: z.string().trim().min(2).max(200).optional(),
    summary: z.string().max(1500).optional(),
    bodyText: z.string().max(40000).optional(),
    estimatedMinutes: z.number().int().min(5).max(300).optional(),
    removeFile: z.boolean().optional(),
    fileUpload: z
      .object({
        name: z.string().min(1).max(200),
        mimeType: z.string().max(120).optional(),
        base64: z.string().min(1),
      })
      .optional(),
  });

  const parsed = patchSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Perubahan bahan bacaan tidak valid.',
    });
    return;
  }

  const p = parsed.data;
  let nextFileMeta: Partial<ServerBahanAjarItem> = {
    fileName: existing.fileName,
    fileMime: existing.fileMime,
    fileSize: existing.fileSize,
    fileStorageProvider: existing.fileStorageProvider,
    fileStorageKey: existing.fileStorageKey,
    hasDirectFile: existing.hasDirectFile,
  };

  if (p.fileUpload) {
    const savedFile = await saveBahanBacaanBinary(targetId, p.fileUpload);
    if (!savedFile.ok) {
      res.status(400).json({ error: 'FILE_ERROR', message: savedFile.message });
      return;
    }
    // Hapus file lama supaya tidak ada duplikasi file di penyimpanan
    await deleteBahanBacaanBinary(existing);
    nextFileMeta = {
      fileName: savedFile.fileName,
      fileMime: savedFile.fileMime,
      fileSize: savedFile.fileSize,
      fileStorageProvider: savedFile.fileStorageProvider,
      fileStorageKey: savedFile.fileStorageKey,
      hasDirectFile: true,
    };
  } else if (p.removeFile) {
    await deleteBahanBacaanBinary(existing);
    nextFileMeta = {
      fileName: undefined,
      fileMime: undefined,
      fileSize: undefined,
      fileStorageProvider: undefined,
      fileStorageKey: undefined,
      hasDirectFile: false,
    };
  }

  const updatedSections =
    p.bodyText !== undefined
      ? p.bodyText
          .split(/\n{2,}/)
          .map((b) => b.trim())
          .filter(Boolean)
          .map((blk, i) => {
            const lines = blk.split('\n');
            if (lines[0].startsWith('##')) {
              return {
                heading: lines[0].replace(/^#+\s*/, '').trim() || `Bagian ${i + 1}`,
                body: lines.slice(1).join('\n').trim() || blk,
              };
            }
            return { heading: existing.sections[i]?.heading || `Bagian ${i + 1}`, body: blk };
          })
      : existing.sections;

  const updatedItem: ServerBahanAjarItem = {
    ...existing,
    subjectName: p.subjectName ?? existing.subjectName,
    gradeLevel: p.gradeLevel ?? existing.gradeLevel,
    bookGrade: p.gradeLevel === 'Semua' ? undefined : p.gradeLevel ?? existing.bookGrade,
    semester: p.semester ?? existing.semester,
    targetClass: p.targetClass ?? existing.targetClass,
    chapterNumber: p.chapterNumber ?? existing.chapterNumber,
    chapterLabel: p.chapterLabel ?? existing.chapterLabel,
    title: p.title ?? existing.title,
    summary: p.summary ?? existing.summary,
    estimatedMinutes: p.estimatedMinutes ?? existing.estimatedMinutes,
    sections: updatedSections,
    updatedAt: new Date().toISOString(),
    ...nextFileMeta,
  };

  const saved = await upsertOneBahanBacaan(updatedItem, { email: user.email });
  res.json({
    data: updatedItem,
    collection: 'bahan_bacaan',
    persistedRemote: saved.persistedRemote,
    message: `Perubahan buku "${updatedItem.title}" tersimpan dan langsung terbarui di Ruang Murid.`,
  });
});

app.delete('/api/bahan-bacaan/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!isTeacherOrStaffUser(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/admin yang dapat menghapus bahan bacaan.' });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const result = await removeOneBahanBacaan(targetId, { email: user.email });
  res.json({
    ok: true,
    collection: 'bahan_bacaan',
    message: result.deletedItem
      ? `Buku "${result.deletedItem.title}" berhasil dihapus dari bahan_bacaan dan otomatis hilang dari Ruang Murid.`
      : 'Buku telah dihapus dari koleksi bahan_bacaan.',
  });
});

// Alias kompatibilitas endpoint lama — tetap mengarah ke koleksi tunggal bahan_bacaan
app.get('/api/bahan-ajar/published', async (req, res) => {
  const list = await readPublishedBahanAjar();
  res.json({
    data: filterBahanBacaanList(list, req.query as Record<string, unknown>),
    collection: 'bahan_bacaan',
  });
});

app.post('/api/bahan-ajar/publish', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) => r !== 'murid');
  if (!allowed) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru, Wali Kelas, Waka, atau Admin sekolah yang dapat mempublikasikan bahan ajar ke Ruang Murid.',
    });
    return;
  }

  const schema = z.object({
    item: z.object({
      id: z.string().min(2).max(180),
      subjectName: z.string().min(2).max(120),
      chapterNumber: z.number().int().min(1).max(50).default(1),
      chapterLabel: z.string().min(1).max(80),
      title: z.string().min(3).max(200),
      fase: z.string().min(1).max(40).default('Fase E–F'),
      semester: z.enum(['Ganjil', 'Genap']),
      estimatedMinutes: z.number().int().min(5).max(240).default(30),
      learningObjectives: z.array(z.string().min(2).max(500)).min(1).max(10),
      summary: z.string().min(5).max(2500),
      sections: z
        .array(
          z.object({
            heading: z.string().min(2).max(200),
            body: z.string().min(5).max(8000),
            visualKey: z.enum(['wirausaha', '6m', 'produksi_k3', 'hpp', 'pemasaran']).optional(),
            highlights: z.array(z.string().max(200)).max(12).optional(),
            imageCaption: z.string().max(300).optional(),
          }),
        )
        .min(1)
        .max(15),
      keyConcepts: z.array(z.object({ term: z.string().min(1).max(120), definition: z.string().min(2).max(600) })).max(20).default([]),
      workedExample: z.string().max(5000).optional(),
      reflectionQuestions: z.array(z.string().min(3).max(500)).max(10).default([]),
      practiceTask: z.string().min(3).max(2000),
      sourceLabel: z.string().max(120).optional(),
      isAiGenerated: z.boolean().optional(),
      bookField: z
        .enum([
          'Kerajinan',
          'Rekayasa',
          'Budidaya',
          'Pengolahan',
          'Seni Rupa',
          'Seni Musik',
          'Seni Tari',
          'Seni Teater',
          'Bab 1',
          'Bab 2',
          'Bab 3',
          'Bab 4',
          'Bab 5',
          'Bab 6',
          'Bab 7',
          'Bab 8',
          'Bab 9',
          'Bab 10',
          'Tema 1',
          'Tema 2',
          'Tema 3',
          'Topik 1',
          'Topik 2',
          'Topik 3',
          'Topik 4',
          'Topik 5',
        ])
        .optional(),
      bookGrade: z.enum(['X', 'XI', 'XII']).optional(),
      bookTheme: z.string().max(200).optional(),
      bookSubtitle: z.string().max(600).optional(),
      coverKey: z
        .string()
        .max(120)
        .regex(/^[a-z0-9_]+$/)
        .optional(),
      coverImage: z.string().max(500).optional(),
      illustration: z
        .object({
          palette: z.string().max(40),
          motif: z.string().max(60),
          eyebrow: z.string().max(120),
          headline: z.string().max(220),
          chips: z.tuple([z.string().max(60), z.string().max(60), z.string().max(60)]),
        })
        .optional(),
      sixMData: z
        .array(
          z.object({
            key: z.enum(['Man', 'Money', 'Material', 'Machine', 'Method', 'Market']),
            label: z.string().max(80),
            detail: z.string().max(600),
          }),
        )
        .max(6)
        .optional(),
      productionSteps: z
        .array(
          z.object({
            step: z.number().int().min(1).max(20),
            title: z.string().max(160),
            detail: z.string().max(600),
            k3Note: z.string().max(400),
          }),
        )
        .max(12)
        .optional(),
      packagingLevels: z
        .object({
          primer: z.string().max(400),
          sekunder: z.string().max(400),
          tersier: z.string().max(400),
          labelInfo: z.string().max(400),
        })
        .optional(),
      hppData: z
        .object({
          unitLabel: z.string().max(80),
          batchSize: z.number().int().min(1).max(10000),
          fixedCost: z.number().min(0).max(1_000_000_000),
          variableCostPerUnit: z.number().min(0).max(100_000_000),
          marginPerUnit: z.number().min(0).max(100_000_000),
          breakdown: z
            .array(
              z.object({
                item: z.string().max(200),
                amount: z.number().min(0).max(1_000_000_000),
                category: z.enum(['Tetap', 'Variabel']),
              }),
            )
            .max(20),
        })
        .optional(),
      marketingData: z
        .object({
          channels: z.array(z.string().max(400)).max(10),
          evaluation: z
            .array(
              z.object({
                aspect: z.enum(['Pasar', 'Teknis', 'Keuangan']),
                indicator: z.string().max(200),
                target: z.string().max(400),
              }),
            )
            .max(6),
        })
        .optional(),
      swotData: z
        .object({
          strength: z.array(z.string().max(400)).max(8),
          weakness: z.array(z.string().max(400)).max(8),
          opportunity: z.array(z.string().max(400)).max(8),
          threat: z.array(z.string().max(400)).max(8),
        })
        .optional(),
      reportChecklist: z.array(z.string().max(400)).max(12).optional(),
      artCards: z
        .array(
          z.object({
            badge: z.string().max(40),
            title: z.string().max(120),
            detail: z.string().max(400),
          }),
        )
        .max(6)
        .optional(),
      econDiagram: z
        .enum([
          'circular_flow',
          'equilibrium',
          'payment_flow',
          'financial_pillars',
          'financial_ecosystem',
          'business_entities',
          'lorenz_gini',
          'growth_development',
          'labor_unemployment',
          'inflation_ihk',
          'monetary_fiscal',
          'international_trade',
          'growth_theories_rostow',
          'trade_policy_bop',
          'trading_accounting_cycle',
          'apbn_apbd_fiscal',
          'intl_coop_fx',
        ])
        .optional(),
      gradeLevel: z.string().min(1).max(20).default('X'),
      targetClass: z.string().min(1).max(40).default('Semua Kelas'),
      academicYear: z.string().min(4).max(30),
      publishedByName: z.string().min(1).max(150),
      publishedByEmail: z.string().max(180).optional(),
      publishedAt: z.string().optional(),
    }),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Format bahan ajar tidak valid.',
    });
    return;
  }

  const nextItem: ServerBahanAjarItem = {
    ...parsed.data.item,
    publishedByName: parsed.data.item.publishedByName || user.fullName,
    publishedByEmail: user.email,
    publishedAt: new Date().toISOString(),
  };

  const saveResult = await upsertOneBahanBacaan(nextItem, { email: user.email });

  res.status(201).json({
    data: nextItem,
    collection: 'bahan_bacaan',
    persistedRemote: saveResult.persistedRemote,
    message: saveResult.persistedRemote
      ? `Bahan bacaan "${nextItem.title}" berhasil disimpan di koleksi tunggal bahan_bacaan dan otomatis tampil di Ruang Murid.`
      : `Bahan bacaan "${nextItem.title}" tersimpan di server aktif (cadangan sementara: ${saveResult.errorMessage || 'OK'}).`,
  });
});

app.delete('/api/bahan-ajar/published/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  if (!isTeacherOrStaffUser(user)) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/admin yang dapat menghapus bahan bacaan.' });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  await removeOneBahanBacaan(targetId, { email: user.email });
  res.json({ message: 'Bahan bacaan telah dihapus dari bahan_bacaan dan otomatis hilang dari Ruang Murid.' });
});

app.post('/api/bahan-ajar/submit-read', async (req, res) => {
  const schema = z.object({
    moduleId: z.string().min(1).max(180),
    moduleTitle: z.string().min(2).max(200),
    subjectName: z.string().min(2).max(120),
    semester: z.enum(['Ganjil', 'Genap']).default('Ganjil'),
    studentName: z.string().trim().min(2, 'Nama lengkap siswa wajib diisi.').max(120),
    className: z.string().trim().min(1, 'Kelas wajib dipilih.').max(30),
    nisn: z.string().trim().max(30).optional(),
    reflectionAnswers: z.array(z.string().max(1500)).max(10).default([]),
    practiceResponse: z.string().max(3000).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Data refleksi baca siswa tidak valid.',
    });
    return;
  }

  const nowIso = new Date().toISOString();
  const record = {
    id: `ba-read-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    ...parsed.data,
    nisn: parsed.data.nisn || undefined,
    submittedAt: nowIso,
  };

  memoryBahanAjarFallback.readings = [record, ...memoryBahanAjarFallback.readings].slice(0, 500);

  const admin = createSupabaseAdminClient();
  let persistedRemote = false;
  if (admin) {
    const { data: saved, error } = await admin
      .from('app_user_documents')
      .insert({
        owner_user_id: null,
        owner_email: PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        doc_type: 'bahan_ajar_reading',
        title: `Refleksi ${parsed.data.subjectName} — ${parsed.data.studentName} (${parsed.data.className})`,
        class_name: parsed.data.className,
        academic_year: SCHOOL_INFO.defaultAcademicYear || '2026/2027',
        content_json: record,
        updated_at: nowIso,
      })
      .select('id')
      .single();
    if (!error && saved?.id) {
      record.id = String(saved.id);
      persistedRemote = true;
    }
  }

  res.status(201).json({
    data: record,
    persistedRemote,
    message: `Terima kasih, ${parsed.data.studentName}! Progres membaca dan jawaban refleksi Anda telah tercatat.`,
  });
});

app.get('/api/bahan-ajar/readings', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) => r !== 'murid');
  if (!allowed) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/admin yang dapat melihat progres baca siswa.' });
    return;
  }

  const subject = String(req.query.subject || '').trim();
  const moduleId = String(req.query.moduleId || '').trim();

  const admin = createSupabaseAdminClient();
  let rows: Array<Record<string, unknown>> = [];

  if (admin) {
    const { data, error } = await admin
      .from('app_user_documents')
      .select('id, content_json, updated_at')
      .eq('doc_type', 'bahan_ajar_reading')
      .order('updated_at', { ascending: false })
      .limit(300);
    if (!error && Array.isArray(data)) {
      rows = data.map((d) => ({ ...((d.content_json || {}) as Record<string, unknown>), id: d.id }));
    } else {
      rows = memoryBahanAjarFallback.readings;
    }
  } else {
    rows = memoryBahanAjarFallback.readings;
  }

  if (subject) rows = rows.filter((r) => String(r.subjectName || '') === subject);
  if (moduleId) rows = rows.filter((r) => String(r.moduleId || '') === moduleId);
  res.json({ data: rows });
});

const ALLOWED_READING_PALETTES = [
  'emerald',
  'teal',
  'blue',
  'indigo',
  'purple',
  'rose',
  'amber',
  'orange',
  'cyan',
  'slate',
] as const;

const ALLOWED_READING_MOTIFS = [
  'bio_growth',
  'bio_heredity',
  'sosiologi_network',
  'sosiologi_scale',
  'sosiologi_digital',
  'geografi_globe',
  'geografi_map',
  'geografi_layers',
  'geografi_hazard',
  'math_algebra',
  'math_calculus',
  'math_geometry',
  'math_stats',
  'sejarah_timeline',
  'sejarah_nusantara',
  'sejarah_world',
  'english_book',
  'english_media',
  'pjok_ball',
  'pjok_track',
  'pjok_health',
  'antikorupsi_integrity',
  'bk_compass',
  'bk_mind',
  'info_code',
  'info_network',
  'ai_neural',
  'ai_data',
  'lampung_tapis',
  'lampung_aksara',
  'phys_wave',
  'phys_energy',
  'phys_modern',
  'chem_green',
  'chem_reaction',
  'chem_atom',
  'chem_bond',
  'chem_organic',
] as const;

function pickDefaultVisualForSubject(subjectName: string): {
  palette: (typeof ALLOWED_READING_PALETTES)[number];
  motif: (typeof ALLOWED_READING_MOTIFS)[number];
} {
  const s = subjectName.toLowerCase();
  if (s.includes('biologi')) return { palette: 'emerald', motif: 'bio_growth' };
  if (s.includes('fisika')) return { palette: 'cyan', motif: 'phys_wave' };
  if (s.includes('kimia')) return { palette: 'teal', motif: 'chem_bond' };
  if (s.includes('matematika') && s.includes('lanjut')) return { palette: 'indigo', motif: 'math_calculus' };
  if (s.includes('matematika')) return { palette: 'blue', motif: 'math_algebra' };
  if (s.includes('geografi')) return { palette: 'cyan', motif: 'geografi_globe' };
  if (s.includes('sosiologi')) return { palette: 'purple', motif: 'sosiologi_network' };
  if (s.includes('ekonomi')) return { palette: 'amber', motif: 'math_stats' };
  if (s.includes('sejarah')) return { palette: 'orange', motif: 'sejarah_nusantara' };
  if (s.includes('inggris')) return { palette: 'blue', motif: 'english_book' };
  if (s.includes('indonesia')) return { palette: 'rose', motif: 'english_book' };
  if (s.includes('lampung')) return { palette: 'amber', motif: 'lampung_tapis' };
  if (s.includes('informatika')) return { palette: 'indigo', motif: 'info_code' };
  if (s.includes('koding') || s.includes('kecerdasan artifisial')) return { palette: 'purple', motif: 'ai_neural' };
  if (s.includes('pjok') || s.includes('jasmani')) return { palette: 'emerald', motif: 'pjok_track' };
  if (s.includes('antikorupsi')) return { palette: 'rose', motif: 'antikorupsi_integrity' };
  if (s.includes('bimbingan') || s.includes('konseling')) return { palette: 'teal', motif: 'bk_compass' };
  if (s.includes('seni')) return { palette: 'rose', motif: 'lampung_tapis' };
  if (s.includes('agama') || s.includes('islam')) return { palette: 'emerald', motif: 'antikorupsi_integrity' };
  if (s.includes('pancasila') || s.includes('pkn')) return { palette: 'rose', motif: 'sosiologi_scale' };
  if (s.includes('prakarya') || s.includes('kewirausahaan')) return { palette: 'orange', motif: 'math_stats' };
  return { palette: 'teal', motif: 'english_book' };
}

function clampText(value: unknown, maxLen: number, fallback = ''): string {
  const clean = String(value ?? '').replace(/\r\n/g, '\n').trim();
  if (!clean) return fallback;
  return clean.length > maxLen ? `${clean.slice(0, maxLen - 1).trim()}…` : clean;
}

function parseBookFieldNumber(chapterLabel: string): {
  chapterNumber: number;
  bookField:
    | 'Bab 1'
    | 'Bab 2'
    | 'Bab 3'
    | 'Bab 4'
    | 'Bab 5'
    | 'Bab 6'
    | 'Bab 7'
    | 'Bab 8'
    | 'Bab 9'
    | 'Bab 10';
} {
  const m = chapterLabel.match(/(\d+)/);
  const num = m ? Math.min(10, Math.max(1, Number.parseInt(m[1], 10) || 1)) : 1;
  return {
    chapterNumber: num,
    bookField: `Bab ${num}` as
      | 'Bab 1'
      | 'Bab 2'
      | 'Bab 3'
      | 'Bab 4'
      | 'Bab 5'
      | 'Bab 6'
      | 'Bab 7'
      | 'Bab 8'
      | 'Bab 9'
      | 'Bab 10',
  };
}

// Generator otomatis Bahan Bacaan Siswa bergambar & menarik sesuai format buku bacaan Ruang Murid
app.post('/api/bahan-bacaan/generate', async (req, res) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || 'unknown');
  if (!checkExtractRateLimit(clientIp)) {
    res.status(429).json({
      error: 'RATE_LIMITED',
      message: 'Terlalu banyak permintaan pembuatan bahan bacaan otomatis. Tunggu sekitar 1 menit lalu coba lagi.',
    });
    return;
  }

  const reqSchema = z.object({
    subjectName: z.string().trim().min(2).max(120),
    gradeLevel: z.enum(['X', 'XI', 'XII']).default('X'),
    semester: z.enum(['Ganjil', 'Genap']).default('Ganjil'),
    chapterLabel: z.string().trim().min(1).max(60).default('Bab 1'),
    topic: z.string().trim().min(3).max(240),
    extraNotes: z.string().trim().max(1000).optional(),
    sectionCount: z.number().int().min(3).max(5).default(4),
    estimatedMinutes: z.number().int().min(15).max(120).default(40),
    preferredPalette: z.enum(['auto', ...ALLOWED_READING_PALETTES]).default('auto'),
  });

  const parsed = reqSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Data permintaan generator bahan bacaan tidak valid.',
    });
    return;
  }

  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: 'GEMINI_NOT_CONFIGURED',
      message: 'GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets.',
    });
    return;
  }

  const input = parsed.data;
  const fase = input.gradeLevel === 'X' ? 'Fase E' : 'Fase F';
  const defaultVisual = pickDefaultVisualForSubject(input.subjectName);
  const { chapterNumber, bookField } = parseBookFieldNumber(input.chapterLabel);

  const responseSchema = {
    type: 'object',
    properties: {
      title: { type: 'string', description: 'Judul buku bacaan siswa yang menarik, jelas, dan edukatif.' },
      bookTheme: { type: 'string', description: 'Tema utama singkat (4-8 kata).' },
      bookSubtitle: { type: 'string', description: 'Subjudul memikat yang menjelaskan manfaat membaca buku ini (1-2 kalimat).' },
      eyebrow: { type: 'string', description: 'Label singkat di atas sampul, mis. Biologi Kelas XII · Bab 1.' },
      palette: { type: 'string', enum: [...ALLOWED_READING_PALETTES] },
      motif: { type: 'string', enum: [...ALLOWED_READING_MOTIFS] },
      chips: {
        type: 'array',
        items: { type: 'string' },
        description: 'Tepat 3 kata kunci singkat (1-3 kata per chip) yang muncul pada sampul bergambar.',
      },
      learningObjectives: {
        type: 'array',
        items: { type: 'string' },
        description: '3 sampai 4 tujuan pembelajaran yang konkret dan mudah dipahami siswa.',
      },
      summary: { type: 'string', description: 'Pengantar buku yang hangat, komunikatif, dan mudah dipahami siswa SMA (1 paragraf utuh).' },
      sections: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            heading: { type: 'string', description: 'Judul sub-bab diawali nomor, mis. 1. Mengenal Konsep Utama.' },
            body: { type: 'string', description: 'Uraian bacaan kaya, komunikatif, terstruktur 2-3 paragraf dipisahkan baris kosong. Hindari kode LaTeX mentah.' },
            highlights: {
              type: 'array',
              items: { type: 'string' },
              description: 'Tepat 3 poin inti/highlight singkat untuk kartu bergambar di bawah sub-bab.',
            },
            imageCaption: { type: 'string', description: 'Keterangan ilustrasi visual yang mendukung sub-bab ini.' },
          },
          required: ['heading', 'body', 'highlights', 'imageCaption'],
        },
      },
      keyConcepts: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            term: { type: 'string' },
            definition: { type: 'string' },
          },
          required: ['term', 'definition'],
        },
        description: '5 istilah penting dan definisi ringkasnya untuk Kamus Mini.',
      },
      workedExample: { type: 'string', description: 'Satu contoh penerapan nyata, studi kasus kontekstual Indonesia/Lampung, atau contoh penyelesaian langkah demi langkah.' },
      reflectionQuestions: {
        type: 'array',
        items: { type: 'string' },
        description: '3 pertanyaan refleksi & cek pemahaman yang mendorong berpikir kritis.',
      },
      practiceTask: { type: 'string', description: 'Tugas mandiri kreatif dan realistis yang dapat dikerjakan siswa dari rumah atau sekolah.' },
    },
    required: [
      'title',
      'bookTheme',
      'bookSubtitle',
      'eyebrow',
      'palette',
      'motif',
      'chips',
      'learningObjectives',
      'summary',
      'sections',
      'keyConcepts',
      'workedExample',
      'reflectionQuestions',
      'practiceTask',
    ],
  };

  const prompt = [
    `Buatkan 1 buku BAHAN BACAAN SISWA bergambar dan menarik (bukan RPP/Modul Ajar guru) dalam Bahasa Indonesia yang hangat, komunikatif, dan setara kualitas buku teks Kurikulum Merdeka.`,
    `- Mata Pelajaran: ${input.subjectName}`,
    `- Jenjang / Fase: Kelas ${input.gradeLevel} (${fase})`,
    `- Semester: ${input.semester}`,
    `- Bab: ${input.chapterLabel}`,
    `- Topik / Judul yang Diminta Guru: ${input.topic}`,
    `- Jumlah Sub-Bab: tepat ${input.sectionCount} sub-bab`,
    `- Estimasi Waktu Baca: ±${input.estimatedMinutes} menit`,
    input.extraNotes ? `- Catatan/Arahan Tambahan Guru: ${input.extraNotes}` : '',
    `- Pilih palette terbaik dari daftar schema${input.preferredPalette !== 'auto' ? ` (utamakan "${input.preferredPalette}")` : ''} dan motif SVG paling relevan dengan mata pelajaran & topik.`,
    `- Aturan penulisan rumus/simbol: TULISKAN secara bersih dengan simbol Unicode biasa (contoh: x², H₂O, ΣF = m·a, Δt, √), JANGAN pernah menulis sintaks LaTeX mentah seperti \\( \\) atau \\frac{}.`,
    `- Setiap sub-bab wajib punya narasi lengkap (bukan sekadar poin tipis), tepat 3 highlight singkat untuk kartu visual, dan 1 keterangan ilustrasi (imageCaption) yang deskriptif.`,
    `- Sertakan contoh kasus nyata yang akrab dengan kehidupan siswa SMA di Indonesia (boleh mengaitkan konteks lingkungan Way Kanan / Lampung bila relevan dan alami).`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const rawBook = await generateJsonWithGemini<Record<string, unknown>>({
      prompt,
      systemInstruction:
        'Anda adalah penulis buku bacaan siswa SMA berstandar Kurikulum Merdeka di SMAN 2 BUAY BAHUGA, Kabupaten Way Kanan, Provinsi Lampung. Tulis buku bacaan bergambar yang menarik, akurat secara keilmuan, mudah dicerna siswa, bebas dari kode LaTeX mentah, dan kembalikan JSON murni sesuai skema. Jangan mengarang nomor regulasi atau kutipan fiktif.',
      schema: responseSchema,
      thinkingLevel: 'low',
    });

    const rawPalette = String(rawBook.palette || '');
    const chosenPalette =
      input.preferredPalette !== 'auto'
        ? input.preferredPalette
        : (ALLOWED_READING_PALETTES as readonly string[]).includes(rawPalette)
          ? (rawPalette as (typeof ALLOWED_READING_PALETTES)[number])
          : defaultVisual.palette;

    const rawMotif = String(rawBook.motif || '');
    const chosenMotif = (ALLOWED_READING_MOTIFS as readonly string[]).includes(rawMotif)
      ? (rawMotif as (typeof ALLOWED_READING_MOTIFS)[number])
      : defaultVisual.motif;

    const rawChips = Array.isArray(rawBook.chips) ? rawBook.chips.map((c) => clampText(c, 40)).filter(Boolean) : [];
    const chips: [string, string, string] = [
      rawChips[0] || `Kelas ${input.gradeLevel}`,
      rawChips[1] || input.chapterLabel,
      rawChips[2] || `Sem. ${input.semester}`,
    ];

    const rawSections = Array.isArray(rawBook.sections) ? rawBook.sections : [];
    const sections = rawSections.slice(0, 8).map((sec, idx) => {
      const sObj = (sec || {}) as Record<string, unknown>;
      const rawHighlights = Array.isArray(sObj.highlights)
        ? sObj.highlights.map((h) => clampText(h, 190)).filter(Boolean).slice(0, 6)
        : [];
      return {
        heading: clampText(sObj.heading, 190, `${idx + 1}. Bagian ${idx + 1}`),
        body: clampText(sObj.body, 7800, 'Materi bacaan sedang dilengkapi.'),
        highlights: rawHighlights.length > 0 ? rawHighlights : ['Pahami konsep inti sub-bab ini.', 'Catat istilah baru yang ditemui.', 'Kaitkan dengan contoh di sekitar sekolah.'],
        imageCaption: clampText(sObj.imageCaption, 280, `Ilustrasi visual pendukung bagian ${idx + 1}: ${input.topic}.`),
      };
    });

    if (sections.length === 0) {
      res.status(502).json({
        error: 'EMPTY_SECTIONS',
        message: 'AI tidak menghasilkan sub-bab bahan bacaan yang lengkap. Silakan coba klik Buat ulang.',
      });
      return;
    }

    const rawObjectives = Array.isArray(rawBook.learningObjectives)
      ? rawBook.learningObjectives.map((o) => clampText(o, 480)).filter(Boolean).slice(0, 6)
      : [];
    const rawConcepts = Array.isArray(rawBook.keyConcepts)
      ? rawBook.keyConcepts
          .map((c) => {
            const cObj = (c || {}) as Record<string, unknown>;
            const term = clampText(cObj.term, 110);
            const definition = clampText(cObj.definition, 580);
            return term && definition ? { term, definition } : null;
          })
          .filter((x): x is { term: string; definition: string } => Boolean(x))
          .slice(0, 10)
      : [];
    const rawReflections = Array.isArray(rawBook.reflectionQuestions)
      ? rawBook.reflectionQuestions.map((q) => clampText(q, 480)).filter(Boolean).slice(0, 6)
      : [];

    const title = clampText(rawBook.title, 190, input.topic);
    const slug = `${input.subjectName}-${input.gradeLevel}-${input.semester}-${title}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 80);

    const bookId = `bb-ai-${slug}-${Date.now().toString(36)}`;
    const fullChapterLabel = clampText(`${bookField} · ${input.subjectName} Kelas ${input.gradeLevel} (${input.semester})`, 80);

    const artCards = sections.slice(0, 3).map((sec, i) => ({
      badge: clampText(chips[i] || `Poin ${i + 1}`, 38),
      title: clampText(sec.heading.replace(/^\d+\.\s*/, ''), 115),
      detail: clampText(sec.imageCaption, 380),
    }));

    const book = {
      id: bookId,
      subjectName: input.subjectName,
      chapterNumber,
      chapterLabel: fullChapterLabel,
      title,
      bookField,
      bookGrade: input.gradeLevel,
      bookTheme: clampText(rawBook.bookTheme, 190, input.topic),
      bookSubtitle: clampText(
        rawBook.bookSubtitle,
        580,
        `Buku bacaan bergambar ${input.subjectName} untuk membantu siswa memahami ${input.topic} secara mudah dan menyenangkan.`,
      ),
      fase,
      semester: input.semester,
      estimatedMinutes: input.estimatedMinutes,
      sourceLabel: 'Generator Bahan Bacaan AI · Perlu Verifikasi Guru',
      isAiGenerated: true,
      illustration: {
        palette: chosenPalette,
        motif: chosenMotif,
        eyebrow: clampText(rawBook.eyebrow, 110, `${input.subjectName} · Kelas ${input.gradeLevel} · ${bookField}`),
        headline: clampText(title, 210),
        chips,
      },
      learningObjectives:
        rawObjectives.length > 0
          ? rawObjectives
          : [`Memahami konsep utama mengenai ${input.topic} secara runtut.`, `Menjelaskan penerapan materi ${input.topic} dalam kehidupan sehari-hari.`],
      summary: clampText(
        rawBook.summary,
        2400,
        `Bacaan ini mengajak siswa memahami ${input.topic} dengan bahasa yang ringan, contoh nyata, dan ringkasan visual.`,
      ),
      sections,
      artCards,
      keyConcepts: rawConcepts,
      workedExample: clampText(rawBook.workedExample, 4800),
      reflectionQuestions:
        rawReflections.length > 0
          ? rawReflections
          : [
              `Apa ide paling penting yang Anda pelajari dari bacaan "${title}"?`,
              'Bagaimana cara menerapkan konsep tersebut dalam kehidupan sehari-hari di sekolah atau rumah?',
            ],
      practiceTask: clampText(
        rawBook.practiceTask,
        1900,
        `Buatlah ringkasan kreatif atau peta konsep singkat tentang "${input.topic}" berdasarkan isi bacaan di atas.`,
      ),
    };

    res.json({
      data: book,
      message: 'Buku bahan bacaan siswa bergambar berhasil dibuat. Periksa hasilnya, unduh, atau publikasikan ke Ruang Murid.',
    });
  } catch (err) {
    res.status(502).json({
      error: 'AI_GENERATE_FAILED',
      message: err instanceof Error ? err.message : 'Gagal membuat bahan bacaan siswa bergambar dengan AI.',
    });
  }
});

// Ekstraksi Bahan Ajar otomatis dari Impor File/Teks, Word (.docx), Link Materi/Soal (URL), dan Foto
app.post('/api/bahan-ajar/extract', async (req, res) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || 'unknown');
  if (!checkExtractRateLimit(clientIp)) {
    res.status(429).json({
      error: 'RATE_LIMITED',
      message: 'Terlalu banyak permintaan pembuatan bahan ajar otomatis. Tunggu sekitar 1 menit lalu coba lagi.',
    });
    return;
  }

  const schema = z.object({
    mode: z.enum(['text', 'url', 'photo', 'docx']),
    subjectName: z.string().trim().min(2).max(120),
    gradeLevel: z.enum(['X', 'XI', 'XII']).default('X'),
    semester: z.enum(['Ganjil', 'Genap']).default('Ganjil'),
    chapterLabel: z.string().trim().max(80).optional(),
    rawText: z.string().max(40_000).optional(),
    url: z.string().max(1500).optional(),
    docxBase64: z.string().max(6_500_000).optional(),
    sourceName: z.string().max(200).optional(),
    extraHint: z.string().max(800).optional(),
    images: z
      .array(
        z.object({
          mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
          dataBase64: z.string().min(40).max(7_000_000),
        }),
      )
      .max(5)
      .optional(),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Format permintaan pembuatan bahan ajar tidak valid.',
    });
    return;
  }

  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: 'GEMINI_NOT_CONFIGURED',
      message: 'GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets.',
    });
    return;
  }

  const payload = parsed.data;
  let sourceDescription = payload.sourceName || 'Teks Materi / Impor File';
  let extractedSourceText = '';

  try {
    if (payload.mode === 'text') {
      extractedSourceText = (payload.rawText || '').trim();
      if (extractedSourceText.length < 15) {
        res.status(400).json({
          error: 'VALIDATION_ERROR',
          message: 'Teks bahan ajar terlalu pendek. Tempelkan materi, ringkasan, atau daftar soal terlebih dahulu.',
        });
        return;
      }
      sourceDescription = payload.sourceName || 'Impor Teks / Spreadsheet';
    } else if (payload.mode === 'docx') {
      if (!payload.docxBase64) {
        res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Data file Word (.docx) belum terlampir.' });
        return;
      }
      extractedSourceText = extractDocxTextFromBase64(payload.docxBase64);
      sourceDescription = payload.sourceName || 'Dokumen Word (.docx)';
    } else if (payload.mode === 'url') {
      if (!payload.url || !payload.url.trim()) {
        res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Masukkan alamat link materi/soal (URL) terlebih dahulu.' });
        return;
      }
      const fetched = await fetchSafeQuestionUrlText(payload.url);
      extractedSourceText = fetched.text;
      sourceDescription = `${fetched.sourceHint}: ${fetched.finalUrl}`;
    } else if (payload.mode === 'photo') {
      if (!payload.images || payload.images.length === 0) {
        res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Unggah atau ambil minimal 1 foto halaman buku/catatan/soal.' });
        return;
      }
      sourceDescription = `${payload.images.length} Foto Buku/Catatan/Lembar Soal`;
    }
  } catch (err) {
    res.status(400).json({
      error: 'SOURCE_READ_ERROR',
      message: err instanceof Error ? err.message : 'Gagal membaca sumber bahan ajar.',
    });
    return;
  }

  const outputSchema = {
    type: 'object',
    properties: {
      title: { type: 'string', description: 'Judul modul bahan ajar yang jelas dan menarik bagi siswa SMA.' },
      estimatedMinutes: { type: 'integer', description: 'Estimasi waktu baca siswa dalam menit (15-60).' },
      learningObjectives: {
        type: 'array',
        description: '2-4 poin tujuan pembelajaran dengan kata kerja operasional.',
        items: { type: 'string' },
      },
      summary: { type: 'string', description: 'Pengantar atau ringkasan materi (2-4 kalimat) yang ramah dibaca siswa.' },
      sections: {
        type: 'array',
        description: '3-5 sub-bab uraian materi bacaan terstruktur, jelas, dan edukatif.',
        items: {
          type: 'object',
          properties: {
            heading: { type: 'string' },
            body: { type: 'string' },
          },
          required: ['heading', 'body'],
        },
      },
      keyConcepts: {
        type: 'array',
        description: '3-5 istilah penting (glosarium) beserta definisi singkat.',
        items: {
          type: 'object',
          properties: {
            term: { type: 'string' },
            definition: { type: 'string' },
          },
          required: ['term', 'definition'],
        },
      },
      workedExample: {
        type: 'string',
        description: 'Satu contoh penerapan, studi kasus, atau pembahasan soal langkah demi langkah.',
      },
      reflectionQuestions: {
        type: 'array',
        description: '2-3 pertanyaan refleksi / cek pemahaman untuk dijawab siswa setelah membaca.',
        items: { type: 'string' },
      },
      practiceTask: {
        type: 'string',
        description: '1 tugas mandiri / aktivitas belajar konkret dan terukur bagi siswa.',
      },
    },
    required: ['title', 'learningObjectives', 'summary', 'sections', 'keyConcepts', 'workedExample', 'reflectionQuestions', 'practiceTask'],
  };

  const systemInstruction =
    'Anda adalah penyusun Bahan Ajar / Modul Bacaan Siswa SMA Kurikulum Merdeka (SMAN 2 Buay Bahuga, Way Kanan, Lampung). Gunakan Bahasa Indonesia baku namun hangat, mudah dipahami pelajar SMA, sistematis, dan bebas dari fakta fiktif. Jika sumber yang diberikan berupa daftar soal atau foto lembar kerja, rangkumkan konsep inti yang diuji menjadi uraian bahan bacaan lengkap, jelaskan cara penyelesaiannya pada bagian workedExample, dan susun pertanyaan refleksi serta latihan mandiri agar siswa siap belajar dan mengerjakan.';

  const guidelines = `
Konteks Bahan Ajar Tujuan:
- Mata Pelajaran: ${payload.subjectName}
- Jenjang: Kelas ${payload.gradeLevel} (Semester ${payload.semester})
- Label Bab: ${payload.chapterLabel || `Bab Tambahan · Semester ${payload.semester}`}
${payload.extraHint ? `- Catatan Guru: ${payload.extraHint}` : ''}

Aturan Wajib:
1. Susun seluruh materi menjadi bahan bacaan lengkap siap dibaca siswa di Ruang Murid (bukan sekadar poin-poin singkat).
2. Jika sumber berupa soal/LKS/foto catatan ringkas, kembangkan penjelasan konsep dasarnya secara akurat dan sertakan contoh pembahasan langkah demi langkah pada workedExample.
3. Jangan mengarang kutipan regulasi resmi atau fakta palsu. Jika ada tulisan foto yang buram, tandai singkat [periksa guru].
4. Kembalikan JSON valid sesuai skema.`;

  try {
    let aiResult: {
      title?: string;
      estimatedMinutes?: number;
      learningObjectives?: string[];
      summary?: string;
      sections?: Array<{ heading: string; body: string }>;
      keyConcepts?: Array<{ term: string; definition: string }>;
      workedExample?: string;
      reflectionQuestions?: string[];
      practiceTask?: string;
    };

    if (payload.mode === 'photo' && payload.images) {
      aiResult = await generateMultimodalJsonWithGemini({
        images: payload.images,
        prompt: `Baca seluruh isi materi, catatan, tabel, atau soal pada ${payload.images.length} foto berikut, lalu olah otomatis menjadi satu modul Bahan Ajar lengkap siap baca bagi siswa.\n${guidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: 'low',
      });
    } else {
      aiResult = await generateJsonWithGemini({
        prompt: `Sumber: ${sourceDescription}\n\nIsi Teks Sumber:\n"""\n${extractedSourceText.slice(0, 34_000)}\n"""\n\nTugas: Olah teks sumber di atas menjadi satu modul Bahan Ajar / Bahan Bacaan Siswa lengkap dan terstruktur.\n${guidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: 'low',
      });
    }

    const sections = Array.isArray(aiResult.sections)
      ? aiResult.sections.filter((s) => s?.heading?.trim() && s?.body?.trim()).slice(0, 10)
      : [];

    if (!aiResult.title?.trim() || sections.length === 0) {
      res.status(422).json({
        error: 'EXTRACT_EMPTY',
        message: 'Isi bahan ajar belum berhasil disusun dari sumber tersebut. Pastikan foto/teks/link cukup jelas dan terbaca.',
      });
      return;
    }

    const builtModule = {
      id: `ba-imp-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subjectName: payload.subjectName,
      chapterNumber: 3,
      chapterLabel: payload.chapterLabel?.trim() || `Materi Tambahan · Semester ${payload.semester}`,
      title: aiResult.title.trim().slice(0, 180),
      fase: payload.gradeLevel === 'X' ? 'Fase E' : 'Fase F',
      semester: payload.semester,
      estimatedMinutes: Math.max(10, Math.min(120, Number(aiResult.estimatedMinutes) || 30)),
      learningObjectives: (aiResult.learningObjectives || []).map((o) => o.trim()).filter(Boolean).slice(0, 8),
      summary: (aiResult.summary || '').trim(),
      sections: sections.map((s) => ({ heading: s.heading.trim(), body: s.body.trim() })),
      keyConcepts: (aiResult.keyConcepts || []).filter((k) => k?.term?.trim() && k?.definition?.trim()).slice(0, 12),
      workedExample: (aiResult.workedExample || '').trim() || undefined,
      reflectionQuestions: (aiResult.reflectionQuestions || []).map((q) => q.trim()).filter(Boolean).slice(0, 8),
      practiceTask: (aiResult.practiceTask || 'Buat ringkasan singkat 1 paragraf mengenai poin utama materi ini di buku catatan Anda.').trim(),
      sourceLabel:
        payload.mode === 'photo'
          ? 'Ekstraksi Foto Otomatis'
          : payload.mode === 'url'
            ? 'Ekstraksi Link Otomatis'
            : payload.mode === 'docx'
              ? 'Impor Word Otomatis'
              : 'Impor File / Teks Otomatis',
      isAiGenerated: true,
    };

    res.json({
      module: builtModule,
      notice: 'Bahan ajar disusun otomatis dengan bantuan AI. Mohon periksa singkat sebelum dipublikasikan ke Ruang Murid.',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal menyusun bahan ajar otomatis.';
    res.status(502).json({ error: 'AI_EXTRACT_ERROR', message });
  }
});

// -----------------------------------------------------------------------------
// TUGAS KELOMPOK SIAP PAKAI (PROYEK/PRAKTIK & PRESENTASI → RUANG MURID)
// Menggunakan curriculum_workspace_state (key='tugas_kelompok_published') dan
// app_user_documents (doc_type='tugas_kelompok_submission').
// -----------------------------------------------------------------------------
interface ServerTugasKelompokItem {
  id: string;
  subjectName: string;
  category: 'proyek_praktik' | 'presentasi';
  categoryLabel: 'Tugas Proyek / Praktik' | 'Tugas Presentasi';
  title: string;
  semester: 'Ganjil' | 'Genap';
  fase: string;
  durationLabel: string;
  groupSizeLabel: string;
  objective: string;
  toolsAndMaterials: string[];
  steps: string[];
  roles: Array<{ role: string; responsibility: string }>;
  deliverable: string;
  rubric: Array<{ criterion: string; weight: number; indicator: string }>;
  sourceLabel?: string;
  isAiGenerated?: boolean;
  gradeLevel: string;
  targetClass: string;
  dueDate?: string;
  academicYear: string;
  publishedByName: string;
  publishedByEmail?: string;
  publishedAt: string;
}

const memoryTugasKelompokFallback: {
  items: ServerTugasKelompokItem[];
  submissions: Array<Record<string, unknown>>;
} = {
  items: [],
  submissions: [],
};

async function readPublishedTugasKelompok(): Promise<ServerTugasKelompokItem[]> {
  const cached = getCachedResponse<ServerTugasKelompokItem[]>('tugas_kelompok_published_internal');
  if (cached) return cached;

  const admin = createSupabaseAdminClient();
  if (!admin) return memoryTugasKelompokFallback.items;

  const { data, error } = await admin
    .from('curriculum_workspace_state')
    .select('state_json')
    .eq('workspace_key', 'tugas_kelompok_published')
    .maybeSingle();

  if (error || !data?.state_json) {
    return memoryTugasKelompokFallback.items;
  }
  const stateJson = data.state_json as { items?: ServerTugasKelompokItem[] };
  const items = Array.isArray(stateJson.items) ? stateJson.items : [];
  setCachedResponse('tugas_kelompok_published_internal', items, 10_000);
  return items;
}

async function writePublishedTugasKelompok(
  items: ServerTugasKelompokItem[],
  actor: { email?: string },
): Promise<{ persistedRemote: boolean; errorMessage?: string }> {
  memoryTugasKelompokFallback.items = items;
  invalidateCachedResponse('tugas_kelompok_published_internal');

  const admin = createSupabaseAdminClient();
  if (!admin) return { persistedRemote: false, errorMessage: 'Supabase belum dikonfigurasi.' };

  const nowIso = new Date().toISOString();
  const { error } = await admin.from('curriculum_workspace_state').upsert(
    {
      workspace_key: 'tugas_kelompok_published',
      owner_email: actor.email || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `TK-${Date.now()}`,
      state_json: { items, updatedAt: nowIso },
      updated_by_email: actor.email || null,
      updated_at: nowIso,
    },
    { onConflict: 'workspace_key' },
  );
  if (error) return { persistedRemote: false, errorMessage: error.message };
  return { persistedRemote: true };
}

function safeOptionalHttpUrl(raw?: string): string | undefined {
  if (!raw || !raw.trim()) return undefined;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.toString();
    return undefined;
  } catch {
    return undefined;
  }
}

app.get('/api/tugas-kelompok/published', async (req, res) => {
  const subject = String(req.query.subject || '').trim();
  const category = String(req.query.category || '').trim();
  let list = await readPublishedTugasKelompok();
  if (subject) list = list.filter((t) => t.subjectName === subject);
  if (category === 'proyek_praktik' || category === 'presentasi') {
    list = list.filter((t) => t.category === category);
  }
  res.json({ data: list });
});

app.post('/api/tugas-kelompok/publish', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) => r !== 'murid');
  if (!allowed) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya Guru, Wali Kelas, Waka, atau Admin sekolah yang dapat mempublikasikan tugas kelompok ke Ruang Murid.',
    });
    return;
  }

  const schema = z.object({
    item: z.object({
      id: z.string().min(2).max(180),
      subjectName: z.string().min(2).max(120),
      category: z.enum(['proyek_praktik', 'presentasi']),
      categoryLabel: z.enum(['Tugas Proyek / Praktik', 'Tugas Presentasi']),
      title: z.string().min(3).max(200),
      semester: z.enum(['Ganjil', 'Genap']),
      fase: z.string().min(1).max(40).default('Fase E–F'),
      durationLabel: z.string().min(1).max(80).default('2 Minggu'),
      groupSizeLabel: z.string().min(1).max(50).default('5–7 siswa'),
      objective: z.string().min(5).max(1500),
      toolsAndMaterials: z.array(z.string().min(1).max(300)).max(20).default([]),
      steps: z.array(z.string().min(2).max(600)).min(1).max(15),
      roles: z.array(z.object({ role: z.string().min(1).max(100), responsibility: z.string().min(2).max(400) })).max(12).default([]),
      deliverable: z.string().min(3).max(1000),
      rubric: z.array(z.object({ criterion: z.string().min(1).max(180), weight: z.number().min(1).max(100), indicator: z.string().min(2).max(400) })).max(10).default([]),
      sourceLabel: z.string().max(120).optional(),
      isAiGenerated: z.boolean().optional(),
      gradeLevel: z.string().min(1).max(20).default('X'),
      targetClass: z.string().min(1).max(40).default('Semua Kelas'),
      dueDate: z.string().max(40).optional(),
      academicYear: z.string().min(4).max(30),
      publishedByName: z.string().min(1).max(150),
      publishedByEmail: z.string().max(180).optional(),
      publishedAt: z.string().optional(),
    }),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Format panduan tugas kelompok tidak valid.',
    });
    return;
  }

  const nextItem: ServerTugasKelompokItem = {
    ...parsed.data.item,
    publishedByName: parsed.data.item.publishedByName || user.fullName,
    publishedByEmail: user.email,
    publishedAt: new Date().toISOString(),
  };

  const current = await readPublishedTugasKelompok();
  const updated = [nextItem, ...current.filter((p) => p.id !== nextItem.id)].slice(0, 300);
  const saveResult = await writePublishedTugasKelompok(updated, { email: user.email });

  res.status(201).json({
    data: nextItem,
    persistedRemote: saveResult.persistedRemote,
    message: saveResult.persistedRemote
      ? `${nextItem.categoryLabel} "${nextItem.title}" berhasil dipublikasikan ke Ruang Murid (tersinkron ke Supabase).`
      : `${nextItem.categoryLabel} "${nextItem.title}" dipublikasikan di server aktif (cadangan sementara: ${saveResult.errorMessage || 'OK'}).`,
  });
});

app.delete('/api/tugas-kelompok/published/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) => r !== 'murid');
  if (!allowed) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/admin yang dapat menarik publikasi tugas kelompok.' });
    return;
  }
  const targetId = String(req.params.id || '').trim();
  const current = await readPublishedTugasKelompok();
  await writePublishedTugasKelompok(
    current.filter((p) => p.id !== targetId),
    { email: user.email },
  );
  res.json({ message: 'Publikasi tugas kelompok telah ditarik dari Ruang Murid.' });
});

app.post('/api/tugas-kelompok/submit', async (req, res) => {
  const schema = z.object({
    taskId: z.string().min(1).max(180),
    taskTitle: z.string().min(2).max(200),
    category: z.enum(['proyek_praktik', 'presentasi']),
    categoryLabel: z.string().min(2).max(60),
    subjectName: z.string().min(2).max(120),
    groupName: z.string().trim().min(2, 'Nama kelompok wajib diisi.').max(100),
    leaderName: z.string().trim().min(2, 'Nama ketua kelompok wajib diisi.').max(120),
    className: z.string().trim().min(1, 'Kelas wajib dipilih.').max(30),
    membersText: z.string().trim().min(3, 'Daftar anggota kelompok wajib diisi.').max(1200),
    summaryText: z.string().trim().min(5, 'Ringkasan hasil kerja kelompok wajib diisi.').max(4000),
    artifactUrl: z.string().max(1000).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Data pengumpulan tugas kelompok tidak valid.',
    });
    return;
  }

  const cleanUrl = safeOptionalHttpUrl(parsed.data.artifactUrl);
  const nowIso = new Date().toISOString();
  const record = {
    id: `tk-sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    ...parsed.data,
    artifactUrl: cleanUrl,
    submittedAt: nowIso,
  };

  memoryTugasKelompokFallback.submissions = [record, ...memoryTugasKelompokFallback.submissions].slice(0, 500);

  const admin = createSupabaseAdminClient();
  let persistedRemote = false;
  if (admin) {
    const { data: saved, error } = await admin
      .from('app_user_documents')
      .insert({
        owner_user_id: null,
        owner_email: PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        doc_type: 'tugas_kelompok_submission',
        title: `${parsed.data.categoryLabel} ${parsed.data.subjectName} — ${parsed.data.groupName} (${parsed.data.className})`,
        class_name: parsed.data.className,
        academic_year: SCHOOL_INFO.defaultAcademicYear || '2026/2027',
        content_json: record,
        updated_at: nowIso,
      })
      .select('id')
      .single();
    if (!error && saved?.id) {
      record.id = String(saved.id);
      persistedRemote = true;
    }
  }

  res.status(201).json({
    data: record,
    persistedRemote,
    message: `Laporan ${parsed.data.groupName} (${parsed.data.className}) berhasil dikirim kepada guru mata pelajaran.`,
  });
});

app.get('/api/tugas-kelompok/submissions', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) => r !== 'murid');
  if (!allowed) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru/admin yang dapat melihat hasil pengumpulan tugas kelompok.' });
    return;
  }

  const subject = String(req.query.subject || '').trim();
  const category = String(req.query.category || '').trim();

  const admin = createSupabaseAdminClient();
  let rows: Array<Record<string, unknown>> = [];
  if (admin) {
    const { data, error } = await admin
      .from('app_user_documents')
      .select('id, content_json, updated_at')
      .eq('doc_type', 'tugas_kelompok_submission')
      .order('updated_at', { ascending: false })
      .limit(300);
    if (!error && Array.isArray(data)) {
      rows = data.map((d) => ({ ...((d.content_json || {}) as Record<string, unknown>), id: d.id }));
    } else {
      rows = memoryTugasKelompokFallback.submissions;
    }
  } else {
    rows = memoryTugasKelompokFallback.submissions;
  }

  if (subject) rows = rows.filter((r) => String(r.subjectName || '') === subject);
  if (category) rows = rows.filter((r) => String(r.category || '') === category);
  res.json({ data: rows });
});

// Ekstraksi Tugas Kelompok otomatis (Proyek/Praktik atau Presentasi) dari Impor, Word (.docx), Link, dan Foto
app.post('/api/tugas-kelompok/extract', async (req, res) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || 'unknown');
  if (!checkExtractRateLimit(clientIp)) {
    res.status(429).json({
      error: 'RATE_LIMITED',
      message: 'Terlalu banyak permintaan pembuatan tugas otomatis. Tunggu sekitar 1 menit lalu coba lagi.',
    });
    return;
  }

  const schema = z.object({
    mode: z.enum(['text', 'url', 'photo', 'docx']),
    category: z.enum(['proyek_praktik', 'presentasi']).default('proyek_praktik'),
    subjectName: z.string().trim().min(2).max(120),
    gradeLevel: z.enum(['X', 'XI', 'XII']).default('X'),
    semester: z.enum(['Ganjil', 'Genap']).default('Ganjil'),
    rawText: z.string().max(40_000).optional(),
    url: z.string().max(1500).optional(),
    docxBase64: z.string().max(6_500_000).optional(),
    sourceName: z.string().max(200).optional(),
    extraHint: z.string().max(800).optional(),
    images: z
      .array(
        z.object({
          mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
          dataBase64: z.string().min(40).max(7_000_000),
        }),
      )
      .max(5)
      .optional(),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Format permintaan tugas kelompok tidak valid.',
    });
    return;
  }

  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: 'GEMINI_NOT_CONFIGURED',
      message: 'GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets.',
    });
    return;
  }

  const payload = parsed.data;
  const targetLabel =
    payload.category === 'proyek_praktik' ? 'Tugas Proyek / Praktik' : 'Tugas Presentasi';
  let sourceDescription = payload.sourceName || 'Teks / Impor File';
  let extractedSourceText = '';

  try {
    if (payload.mode === 'text') {
      extractedSourceText = (payload.rawText || '').trim();
      if (extractedSourceText.length < 15) {
        res.status(400).json({
          error: 'VALIDATION_ERROR',
          message: 'Teks terlalu pendek. Tempelkan panduan, topik, atau materi tugas terlebih dahulu.',
        });
        return;
      }
      sourceDescription = payload.sourceName || 'Impor Teks / Spreadsheet';
    } else if (payload.mode === 'docx') {
      if (!payload.docxBase64) {
        res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Data file Word (.docx) belum terlampir.' });
        return;
      }
      extractedSourceText = extractDocxTextFromBase64(payload.docxBase64);
      sourceDescription = payload.sourceName || 'Dokumen Word (.docx)';
    } else if (payload.mode === 'url') {
      if (!payload.url || !payload.url.trim()) {
        res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Masukkan alamat link (URL) terlebih dahulu.' });
        return;
      }
      const fetched = await fetchSafeQuestionUrlText(payload.url);
      extractedSourceText = fetched.text;
      sourceDescription = `${fetched.sourceHint}: ${fetched.finalUrl}`;
    } else if (payload.mode === 'photo') {
      if (!payload.images || payload.images.length === 0) {
        res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Unggah atau ambil minimal 1 foto lembar tugas/buku.' });
        return;
      }
      sourceDescription = `${payload.images.length} Foto Lembar Tugas / Catatan`;
    }
  } catch (err) {
    res.status(400).json({
      error: 'SOURCE_READ_ERROR',
      message: err instanceof Error ? err.message : 'Gagal membaca sumber tugas kelompok.',
    });
    return;
  }

  const outputSchema = {
    type: 'object',
    properties: {
      title: { type: 'string', description: 'Judul tugas kelompok yang jelas dan memotivasi siswa SMA.' },
      durationLabel: { type: 'string', description: 'Contoh: 2 Minggu atau 1–2 Pertemuan.' },
      groupSizeLabel: { type: 'string', description: 'Contoh: 5–7 siswa.' },
      objective: { type: 'string', description: 'Tujuan utama tugas kelompok (1-2 kalimat).' },
      toolsAndMaterials: { type: 'array', items: { type: 'string' }, description: 'Daftar 3-5 alat, bahan, atau media.' },
      steps: { type: 'array', items: { type: 'string' }, description: '4-6 langkah kerja kelompok berurutan.' },
      roles: {
        type: 'array',
        description: '4-6 pembagian peran anggota kelompok.',
        items: {
          type: 'object',
          properties: {
            role: { type: 'string' },
            responsibility: { type: 'string' },
          },
          required: ['role', 'responsibility'],
        },
      },
      deliverable: { type: 'string', description: 'Produk akhir / format pengumpulan tugas.' },
      rubric: {
        type: 'array',
        description: '4 kriteria penilaian dengan total bobot 100.',
        items: {
          type: 'object',
          properties: {
            criterion: { type: 'string' },
            weight: { type: 'integer' },
            indicator: { type: 'string' },
          },
          required: ['criterion', 'weight', 'indicator'],
        },
      },
    },
    required: ['title', 'objective', 'toolsAndMaterials', 'steps', 'roles', 'deliverable', 'rubric'],
  };

  const systemInstruction =
    'Anda adalah perancang pembelajaran berbasis proyek & kolaborasi SMA Kurikulum Merdeka (SMAN 2 Buay Bahuga, Way Kanan, Lampung). Ubah sumber apa pun (file teks/Word/Excel, link materi/soal, atau foto buku/LKS/papan tulis) menjadi satu panduan Tugas Kelompok siap pakai dalam Bahasa Indonesia baku dan praktis, sesuai kategori yang dipilih guru (Tugas Proyek / Praktik atau Tugas Presentasi). Total bobot rubrik wajib 100.';

  const guidelines = `
Target Panduan Tugas Kelompok:
- Jenis Tugas: ${targetLabel}
- Mata Pelajaran: ${payload.subjectName}
- Jenjang: Kelas ${payload.gradeLevel} (Semester ${payload.semester})
${payload.extraHint ? `- Catatan Guru: ${payload.extraHint}` : ''}

Aturan Wajib:
1. Bila jenis = "Tugas Proyek / Praktik", fokuskan pada aktivitas membuat karya/produk/eksperimen/laporan observasi nyata.
2. Bila jenis = "Tugas Presentasi", fokuskan pada riset singkat, pembuatan slide/poster, penyampaian lisan, dan sesi tanya jawab.
3. Susun pembagian peran realistis untuk 5–7 siswa dan rubrik 4 kriteria dengan total bobot tepat 100.
4. Kembalikan JSON valid sesuai skema tanpa teks tambahan di luar JSON.`;

  try {
    let aiResult: {
      title?: string;
      durationLabel?: string;
      groupSizeLabel?: string;
      objective?: string;
      toolsAndMaterials?: string[];
      steps?: string[];
      roles?: Array<{ role: string; responsibility: string }>;
      deliverable?: string;
      rubric?: Array<{ criterion: string; weight: number; indicator: string }>;
    };

    if (payload.mode === 'photo' && payload.images) {
      aiResult = await generateMultimodalJsonWithGemini({
        images: payload.images,
        prompt: `Baca isi lembar tugas/materi/soal pada ${payload.images.length} foto berikut, lalu susun otomatis menjadi panduan ${targetLabel} yang siap dibagikan ke siswa.\n${guidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: 'low',
      });
    } else {
      aiResult = await generateJsonWithGemini({
        prompt: `Sumber: ${sourceDescription}\n\nIsi Teks Sumber:\n"""\n${extractedSourceText.slice(0, 34_000)}\n"""\n\nTugas: Susun otomatis menjadi satu panduan ${targetLabel} yang siap dikerjakan kelompok siswa.\n${guidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: 'low',
      });
    }

    const steps = (aiResult.steps || []).map((s) => s.trim()).filter(Boolean).slice(0, 10);
    if (!aiResult.title?.trim() || steps.length === 0) {
      res.status(422).json({
        error: 'EXTRACT_EMPTY',
        message: 'Panduan tugas kelompok belum berhasil disusun dari sumber tersebut. Pastikan isi/foto terbaca jelas.',
      });
      return;
    }

    const builtTask = {
      id: `tk-imp-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subjectName: payload.subjectName,
      category: payload.category,
      categoryLabel: targetLabel,
      title: aiResult.title.trim().slice(0, 180),
      semester: payload.semester,
      fase: payload.gradeLevel === 'X' ? 'Fase E' : 'Fase F',
      durationLabel: (aiResult.durationLabel || (payload.category === 'proyek_praktik' ? '2 Minggu' : '1–2 Pertemuan')).trim(),
      groupSizeLabel: (aiResult.groupSizeLabel || '5–7 siswa').trim(),
      objective: (aiResult.objective || `Melaksanakan ${targetLabel} mata pelajaran ${payload.subjectName}.`).trim(),
      toolsAndMaterials: (aiResult.toolsAndMaterials || []).map((x) => x.trim()).filter(Boolean).slice(0, 10),
      steps,
      roles: (aiResult.roles || []).filter((r) => r?.role?.trim() && r?.responsibility?.trim()).slice(0, 10),
      deliverable: (aiResult.deliverable || 'Laporan/produk kelompok dan presentasi singkat di depan kelas.').trim(),
      rubric: (aiResult.rubric || []).filter((rb) => rb?.criterion?.trim() && rb?.indicator?.trim()).slice(0, 8),
      sourceLabel:
        payload.mode === 'photo'
          ? 'Ekstraksi Foto Otomatis'
          : payload.mode === 'url'
            ? 'Ekstraksi Link Otomatis'
            : payload.mode === 'docx'
              ? 'Impor Word Otomatis'
              : 'Impor File / Teks Otomatis',
      isAiGenerated: true,
    };

    res.json({
      task: builtTask,
      notice: `${targetLabel} disusun otomatis dengan bantuan AI. Mohon periksa singkat sebelum dipublikasikan ke Ruang Murid.`,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal menyusun tugas kelompok otomatis.';
    res.status(502).json({ error: 'AI_EXTRACT_ERROR', message });
  }
});

// ============================================================
// VIDEO PEMBELAJARAN SIAP PAKAI (PUBLIKASI & REKAP MENONTON)
// ============================================================
const VIDEO_PUBLISHED_KEY = 'video_pembelajaran_published';
const memoryVideoFallback: {
  items: Array<Record<string, unknown>>;
  watches: Array<Record<string, unknown>>;
} = {
  items: [],
  watches: [],
};

async function readPublishedVideos(): Promise<Array<Record<string, unknown>>> {
  const admin = createSupabaseAdminClient();
  if (!admin) return memoryVideoFallback.items;
  try {
    const { data, error } = await admin
      .from('curriculum_workspace_state')
      .select('state_json')
      .eq('workspace_key', VIDEO_PUBLISHED_KEY)
      .maybeSingle();
    if (error || !data?.state_json || !Array.isArray((data.state_json as { items?: unknown }).items)) {
      return memoryVideoFallback.items;
    }
    return (data.state_json as { items: Array<Record<string, unknown>> }).items;
  } catch {
    return memoryVideoFallback.items;
  }
}

async function writePublishedVideos(
  items: Array<Record<string, unknown>>,
  updatedByEmail?: string,
): Promise<boolean> {
  memoryVideoFallback.items = items;
  invalidateCachedResponse('video-pembelajaran');
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  try {
    const nowIso = new Date().toISOString();
    const { error } = await admin.from('curriculum_workspace_state').upsert(
      {
        workspace_key: VIDEO_PUBLISHED_KEY,
        owner_email: updatedByEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `VID-${Date.now()}`,
        state_json: { items, updatedAt: nowIso },
        updated_by_email: updatedByEmail || null,
        updated_at: nowIso,
      },
      { onConflict: 'workspace_key' },
    );
    return !error;
  } catch {
    return false;
  }
}

const videoSceneSchema = z.object({
  heading: z.string().min(1).max(240),
  keyPoints: z.array(z.string().max(400)).min(1).max(10),
  narration: z.string().min(1).max(2500),
  durationSeconds: z.number().int().min(5).max(300).optional(),
});

const publishedVideoItemSchema = z.object({
  id: z.string().min(2).max(160),
  subjectName: z.string().min(1).max(160),
  episodeNumber: z.number().int().min(1).max(200),
  title: z.string().min(2).max(240),
  semester: z.enum(['Ganjil', 'Genap']),
  fase: z.string().max(60).optional(),
  durationMinutes: z.number().int().min(1).max(240),
  summary: z.string().min(1).max(1500),
  learningObjectives: z.array(z.string().max(500)).max(15),
  scenes: z.array(videoSceneSchema).min(1).max(15),
  keyTakeaways: z.array(z.string().max(500)).max(15),
  reflectionQuestion: z.string().max(1000).optional(),
  externalVideoUrl: z.string().max(1500).optional(),
  externalVideoTitle: z.string().max(240).optional(),
  sourceLabel: z.string().max(200).optional(),
  isAiGenerated: z.boolean().optional(),
  gradeLevel: z.enum(['X', 'XI', 'XII', 'Semua']).default('Semua'),
  targetClass: z.string().max(80).default('Semua Kelas'),
  academicYear: z.string().max(40).default('2025/2026'),
  publishedByName: z.string().max(160).optional(),
  publishedByEmail: z.string().max(200).optional(),
  publishedAt: z.string().max(80).optional(),
});

app.get('/api/video-pembelajaran/published', async (req, res) => {
  const subject = typeof req.query.subject === 'string' ? req.query.subject.trim() : '';
  const semester = typeof req.query.semester === 'string' ? req.query.semester.trim() : '';
  const cacheKey = `video-pembelajaran:published:${subject}:${semester}`;
  const cached = getCachedResponse(cacheKey);
  if (cached) {
    res.json(cached);
    return;
  }

  let items = await readPublishedVideos();
  if (subject) items = items.filter((v) => v.subjectName === subject);
  if (semester === 'Ganjil' || semester === 'Genap') {
    items = items.filter((v) => v.semester === semester);
  }
  const payload = { data: items };
  setCachedResponse(cacheKey, payload, 15_000);
  res.json(payload);
});

app.post('/api/video-pembelajaran/publish', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) => r !== 'murid');
  if (!allowed) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya akun guru atau staf sekolah yang dapat memublikasikan video pembelajaran.',
    });
    return;
  }

  const parsed = z.object({ item: publishedVideoItemSchema }).safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: 'Data video pembelajaran belum lengkap atau format tautan tidak valid.',
    });
    return;
  }

  let safeExternalUrl: string | undefined;
  if (parsed.data.item.externalVideoUrl && parsed.data.item.externalVideoUrl.trim()) {
    const candidate = /^https?:\/\//i.test(parsed.data.item.externalVideoUrl.trim())
      ? parsed.data.item.externalVideoUrl.trim()
      : `https://${parsed.data.item.externalVideoUrl.trim()}`;
    try {
      const u = new URL(candidate);
      if (u.protocol === 'http:' || u.protocol === 'https:') {
        safeExternalUrl = u.toString();
      } else {
        res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Link video harus menggunakan protokol http:// atau https://.' });
        return;
      }
    } catch {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Format link video tidak valid.' });
      return;
    }
  }

  const record: Record<string, unknown> = {
    ...parsed.data.item,
    externalVideoUrl: safeExternalUrl,
    publishedByName: user.fullName || parsed.data.item.publishedByName || 'Guru Mata Pelajaran',
    publishedByEmail: user.email,
    publishedAt: new Date().toISOString(),
  };

  const current = await readPublishedVideos();
  const next = [record, ...current.filter((v) => v.id !== record.id)];
  const persisted = await writePublishedVideos(next, user.email);

  res.json({
    data: record,
    persisted,
    message: persisted
      ? `Video "${parsed.data.item.title}" berhasil dipublikasikan ke Ruang Murid.`
      : `Video "${parsed.data.item.title}" aktif sementara di server. Pastikan Supabase terhubung untuk penyimpanan permanen.`,
  });
});

app.delete('/api/video-pembelajaran/published/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) => r !== 'murid');
  if (!allowed) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Hanya akun guru atau staf sekolah yang dapat menarik publikasi video.',
    });
    return;
  }
  const id = String(req.params.id || '').trim();
  const current = await readPublishedVideos();
  const next = current.filter((v) => v.id !== id);
  await writePublishedVideos(next, user.email);
  res.json({ ok: true, message: 'Publikasi video pembelajaran berhasil ditarik dari Ruang Murid.' });
});

app.post('/api/video-pembelajaran/submit-watch', async (req, res) => {
  const schema = z.object({
    videoId: z.string().min(1).max(160),
    videoTitle: z.string().min(1).max(240),
    subjectName: z.string().min(1).max(160),
    semester: z.enum(['Ganjil', 'Genap']),
    studentName: z.string().trim().min(2, 'Nama siswa minimal 2 huruf').max(160),
    className: z.string().trim().min(1, 'Kelas wajib diisi').max(40),
    nisn: z.string().max(40).optional(),
    summaryText: z.string().max(2000).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Lengkapi nama dan kelas siswa terlebih dahulu.',
    });
    return;
  }

  const nowIso = new Date().toISOString();
  const record: Record<string, unknown> = {
    id: `vid-watch-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    videoId: parsed.data.videoId,
    videoTitle: parsed.data.videoTitle,
    subjectName: parsed.data.subjectName,
    semester: parsed.data.semester,
    studentName: parsed.data.studentName,
    className: parsed.data.className,
    nisn: parsed.data.nisn?.trim() || undefined,
    summaryText: parsed.data.summaryText?.trim() || 'Selesai menonton video pembelajaran.',
    watchedAt: nowIso,
  };

  memoryVideoFallback.watches = [record, ...memoryVideoFallback.watches].slice(0, 500);
  const admin = createSupabaseAdminClient();
  if (admin) {
    try {
      const { data: saved } = await admin
        .from('app_user_documents')
        .insert({
          owner_user_id: null,
          owner_email: PRIMARY_OWNER_EMAILS[0],
          owner_group: PRIMARY_OWNER_GROUP,
          doc_type: 'video_pembelajaran_watch',
          title: `${record.studentName} (${record.className}) — ${record.videoTitle}`.slice(0, 200),
          class_name: parsed.data.className,
          academic_year: SCHOOL_INFO.defaultAcademicYear || '2026/2027',
          content_json: record,
          updated_at: nowIso,
        })
        .select('id')
        .single();
      if (saved?.id) {
        record.id = String(saved.id);
      }
    } catch {
      // fallback already stored in memory
    }
  }

  res.json({
    data: record,
    message: 'Catatan selesai menonton video berhasil dikirim ke guru mata pelajaran.',
  });
});

app.get('/api/video-pembelajaran/watches', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) => r !== 'murid');
  if (!allowed) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Rekap menonton siswa hanya dapat dilihat oleh guru atau staf sekolah.',
    });
    return;
  }
  const subject = typeof req.query.subject === 'string' ? req.query.subject.trim() : '';
  const admin = createSupabaseAdminClient();
  let rows: Array<Record<string, unknown>> = [];

  if (admin) {
    try {
      const { data, error } = await admin
        .from('app_user_documents')
        .select('content_json')
        .eq('doc_type', 'video_pembelajaran_watch')
        .order('created_at', { ascending: false })
        .limit(300);
      if (!error && Array.isArray(data)) {
        rows = data
          .map((d) => d.content_json as Record<string, unknown>)
          .filter(Boolean);
      }
    } catch {
      rows = memoryVideoFallback.watches;
    }
  } else {
    rows = memoryVideoFallback.watches;
  }

  if (subject) rows = rows.filter((r) => r.subjectName === subject);
  res.json({ data: rows });
});

const EXAM_ARCHIVE_DOC_TYPES = ['exam_berita_acara', 'exam_student_checkin', 'exam_result_record'];

app.delete('/api/exam-committee/submission/:id', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) => ['admin_sekolah', 'waka_kurikulum', 'kepala_sekolah', 'tata_usaha'].includes(r));
  if (!allowed) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Anda tidak memiliki izin menghapus arsip ujian ini.' });
    return;
  }
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const docId = String(req.params.id || '').trim();
  if (!docId) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'ID arsip ujian tidak valid.' });
    return;
  }
  const { error } = await admin
    .from('app_user_documents')
    .delete()
    .eq('id', docId)
    .in('doc_type', EXAM_ARCHIVE_DOC_TYPES);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ deleted: true, message: 'Arsip ujian berhasil dihapus.' });
});

app.post('/api/exam-committee/submissions/clear', requireAuth, async (req, res) => {
  const user = req.authUser!;
  const allowed =
    isPrimaryOwnerEmail(user.email) ||
    user.roles.some((r) => ['admin_sekolah', 'waka_kurikulum', 'kepala_sekolah', 'tata_usaha'].includes(r));
  if (!allowed) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Anda tidak memiliki izin mengosongkan arsip ujian ini.' });
    return;
  }
  const schema = z.object({
    docType: z.enum(['exam_berita_acara', 'exam_result_record', 'exam_student_checkin']),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Jenis arsip tidak valid.' });
    return;
  }
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { error } = await admin.from('app_user_documents').delete().eq('doc_type', parsed.data.docType);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ cleared: true, docType: parsed.data.docType, message: 'Seluruh arsip terpilih berhasil dihapus.' });
});

app.post(
  '/api/curriculum/notify-teachers',
  requireAuth,
  requireRoles(['waka_kurikulum', 'tata_usaha', 'admin_sekolah', 'kepala_sekolah']),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const schema = z.object({
      title: z.string().trim().min(3).max(160),
      body: z.string().trim().min(5).max(2000),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
      return;
    }

    const { data, error } = await admin
      .from('school_announcements')
      .insert({
        title: parsed.data.title,
        body: parsed.data.body,
        category: 'Umum',
        audience: 'guru',
        target_class: null,
        is_pinned: true,
        created_by: req.authUser!.id,
        created_by_name: req.authUser!.fullName,
      })
      .select()
      .single();

    if (error) {
      if (isMissingTableError(error, 'school_announcements')) {
        res.status(503).json({
          error: 'MIGRATION_REQUIRED',
          message: 'Tabel pengumuman belum tersedia. Jalankan Migrasi 005 di menu Database.',
        });
        return;
      }
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }

    res.status(201).json({
      data,
      message: 'Pemberitahuan pembaruan jadwal berhasil dikirim ke seluruh guru.',
    });
  },
);

// -----------------------------------------------------------------------------
// KALENDER AKADEMIK 2026/2027
// -----------------------------------------------------------------------------
app.get('/api/calendar', async (_req, res) => {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(503).json({ error: 'SUPABASE_NOT_CONFIGURED', message: 'Database Supabase belum dikonfigurasi.' });
    return;
  }
  const { data, error } = await admin
    .from('academic_calendars')
    .select('*')
    .order('event_date', { ascending: true })
    .limit(200);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post('/api/calendar', requireAuth, requireRoles(CALENDAR_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    event_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal harus YYYY-MM-DD.'),
    title: z.string().trim().min(2, 'Judul agenda minimal 2 karakter.').max(180),
    category: z.enum(['Hari Sekolah', 'Libur Resmi', 'Ujian', 'Kegiatan Sekolah', 'Rapor']).default('Kegiatan Sekolah'),
    source_document: z.string().trim().max(160).optional().nullable(),
    notes: z.string().trim().max(400).optional().nullable(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const academicYearId = await resolveActiveAcademicYearId(admin);
  if (!academicYearId) {
    res.status(500).json({ error: 'ACADEMIC_YEAR_MISSING', message: 'Tahun ajaran aktif belum tersedia. Pastikan Migrasi 003 sudah dijalankan.' });
    return;
  }

  const insertPayload: Record<string, unknown> = {
    academic_year_id: academicYearId,
    event_date: parsed.data.event_date,
    title: parsed.data.title,
    category: parsed.data.category,
    source_document: emptyToNull(parsed.data.source_document),
    is_verified: true,
  };
  if (parsed.data.notes) insertPayload.notes = parsed.data.notes;

  const { data, error } = await admin.from('academic_calendars').insert(insertPayload).select().single();
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.status(201).json({ data, message: 'Agenda kalender akademik berhasil disimpan.' });
});

app.delete('/api/calendar/:id', requireAuth, requireRoles(CALENDAR_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'ID agenda tidak valid.' });
    return;
  }
  const { error } = await admin.from('academic_calendars').delete().eq('id', idParsed.data);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ message: 'Agenda kalender berhasil dihapus.' });
});

// -----------------------------------------------------------------------------
// PAPAN PENGUMUMAN SEKOLAH
// -----------------------------------------------------------------------------
app.get('/api/announcements', async (req, res) => {
  const admin = createSupabaseAdminClient();
  const authUser = await resolveAuthUser(req);
  const isStaff = Boolean(authUser && authUser.roles.some((r) => r !== 'murid'));
  const isStudent = Boolean(authUser && !isStaff);
  const today = new Date().toISOString().slice(0, 10);

  let dbRows: Array<{
    id: string;
    title: string;
    body: string;
    category: string;
    audience: string;
    target_class?: string | null;
    is_pinned: boolean;
    expires_at?: string | null;
    created_by?: string | null;
    created_by_name?: string | null;
    created_at: string;
  }> = [];

  if (admin) {
    let query = admin
      .from('school_announcements')
      .select('*')
      .order('is_pinned', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(50);

    if (isStudent) {
      query = query.in('audience', ['semua', 'murid']);
    } else if (!isStaff) {
      query = query.eq('audience', 'semua');
    }

    const { data, error } = await query;
    if (!error && Array.isArray(data)) {
      dbRows = data.filter((a: { expires_at?: string | null }) => !a.expires_at || a.expires_at >= today || isStaff);
    } else if (error && !isMissingTableError(error, 'school_announcements')) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }
  }

  // Fallback & sinkron otomatis: tampilkan tugas Rohis yang belum punya baris di school_announcements
  const existingIds = new Set(dbRows.map((d) => String(d.id)));
  const ws = await readRohisWorkspace();
  const virtualRohis = ws.assignments
    .filter((a) => !a.announcementId || !existingIds.has(a.announcementId))
    .filter((a) => !a.dueDate || a.dueDate >= today || isStaff)
    .map((a) => ({
      id: `rohis-ann-${a.id}`,
      title: `[Rohis] ${a.title} (${a.groupName})`,
      body: formatRohisAnnouncementBody(a),
      category: 'Tugas',
      audience: 'semua',
      target_class: a.targetClass && a.targetClass !== 'Semua Kelas' ? a.targetClass : null,
      is_pinned: false,
      expires_at: a.dueDate || null,
      created_by: null,
      created_by_name: a.publishedByName || a.reportToTeacherName,
      created_at: a.publishedAt,
    }));

  const merged = [...dbRows, ...virtualRohis].sort((a, b) => {
    if (Boolean(b.is_pinned) !== Boolean(a.is_pinned)) return b.is_pinned ? 1 : -1;
    return String(b.created_at || '').localeCompare(String(a.created_at || ''));
  });

  res.json({ data: merged });
});

app.post('/api/announcements', requireAuth, requireRoles(ANNOUNCEMENT_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    title: z.string().trim().min(3, 'Judul pengumuman minimal 3 karakter.').max(160),
    body: z.string().trim().min(5, 'Isi pengumuman minimal 5 karakter.').max(2000),
    category: z.enum(['Umum', 'Akademik', 'Tugas', 'Ujian', 'Kegiatan']).default('Umum'),
    audience: z.enum(['semua', 'guru', 'murid']).default('semua'),
    target_class: z.string().trim().max(20).optional().nullable(),
    is_pinned: z.boolean().default(false),
    expires_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().nullable().or(z.literal('')),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }

  const { data, error } = await admin
    .from('school_announcements')
    .insert({
      title: parsed.data.title,
      body: parsed.data.body,
      category: parsed.data.category,
      audience: parsed.data.audience,
      target_class: emptyToNull(parsed.data.target_class),
      is_pinned: parsed.data.is_pinned,
      expires_at: parsed.data.expires_at ? parsed.data.expires_at : null,
      created_by: req.authUser!.id,
      created_by_name: req.authUser!.fullName,
    })
    .select()
    .single();

  if (error) {
    if (isMissingTableError(error, 'school_announcements')) {
      res.status(503).json({
        error: 'MIGRATION_REQUIRED',
        message: 'Jalankan Migrasi 005 (005_operasional_harian.sql) di menu Database terlebih dahulu.',
      });
      return;
    }
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  await writeAuditLog({
    user: req.authUser,
    action: 'CREATE_ANNOUNCEMENT',
    entityName: 'school_announcements',
    entityId: data.id,
    detail: { title: data.title, audience: data.audience },
  });

  res.status(201).json({ data, message: 'Pengumuman berhasil diterbitkan.' });
});

app.delete('/api/announcements/:id', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'ID pengumuman tidak valid.' });
    return;
  }
  const { data: existing } = await admin
    .from('school_announcements')
    .select('id, created_by')
    .eq('id', idParsed.data)
    .maybeSingle();
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Pengumuman tidak ditemukan.' });
    return;
  }
  const user = req.authUser!;
  const isOwner = existing.created_by === user.id;
  const isPrivileged = user.roles.some((r) =>
    ['admin_sekolah', 'tata_usaha', 'waka_kurikulum', 'waka_kesiswaan'].includes(r),
  );
  if (!isOwner && !isPrivileged) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya pembuat pengumuman atau Admin/TU/Waka yang dapat menghapus.' });
    return;
  }
  const { error } = await admin.from('school_announcements').delete().eq('id', idParsed.data);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ message: 'Pengumuman berhasil dihapus.' });
});

// -----------------------------------------------------------------------------
// TUGAS & PENGUMPULAN TUGAS SISWA
// -----------------------------------------------------------------------------
app.get('/api/assignments', async (req, res) => {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(503).json({ error: 'SUPABASE_NOT_CONFIGURED', message: 'Database Supabase belum dikonfigurasi.' });
    return;
  }
  const authUser = await resolveAuthUser(req);
  const isStaff = Boolean(authUser && authUser.roles.some((r) => r !== 'murid'));
  const className = String(req.query.className || '').trim();
  const subjectName = String(req.query.subject || '').trim();

  let query = admin
    .from('assignments')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(150);
  if (!isStaff) query = query.eq('is_published', true);
  if (className) query = query.eq('class_name', className);
  if (subjectName) query = query.eq('subject_name', subjectName);

  const { data, error } = await query;
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }

  // Untuk murid yang sedang login, sertakan status pengumpulannya sendiri
  if (authUser && !isStaff && data && data.length > 0) {
    const { data: student } = await admin.from('students').select('id').eq('user_id', authUser.id).maybeSingle();
    if (student) {
      const ids = data.map((a) => a.id);
      const { data: mySubs } = await admin
        .from('assignment_submissions')
        .select('id, assignment_id, file_url, submission_text, score, feedback, submitted_at')
        .eq('student_id', student.id)
        .in('assignment_id', ids);
      const subMap = new Map<string, unknown>();
      for (const s of mySubs || []) {
        subMap.set(s.assignment_id, s);
      }
      res.json({
        data: data.map((a) => ({ ...a, my_submission: subMap.get(a.id) || null })),
      });
      return;
    }
  }

  res.json({ data: data || [] });
});

app.post('/api/assignments', requireAuth, requireRoles(ASSIGNMENT_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    subject_name: z.string().trim().min(2).max(120),
    class_name: z.string().trim().min(1).max(20),
    category: z.enum(['Proyek/Praktik', 'Presentasi', 'Individu', 'Remedial', 'Pengayaan']).default('Individu'),
    title: z.string().trim().min(3, 'Judul tugas minimal 3 karakter.').max(180),
    instructions: z.string().trim().max(2000).optional().nullable(),
    due_date: z.string().optional().nullable(),
    is_published: z.boolean().default(true),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }

  let dueIso: string | null = null;
  if (parsed.data.due_date) {
    const parsedDate = new Date(parsed.data.due_date);
    if (!Number.isNaN(parsedDate.getTime())) {
      dueIso = parsedDate.toISOString();
    }
  }

  const { data, error } = await admin
    .from('assignments')
    .insert({
      subject_name: parsed.data.subject_name,
      class_name: parsed.data.class_name,
      category: parsed.data.category,
      title: parsed.data.title,
      instructions: emptyToNull(parsed.data.instructions),
      due_date: dueIso,
      is_published: parsed.data.is_published,
      created_by: req.authUser!.id,
      created_by_name: req.authUser!.fullName,
    })
    .select()
    .single();

  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.status(201).json({ data, message: 'Tugas berhasil dibuat dan dibagikan ke kelas.' });
});

app.delete('/api/assignments/:id', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'ID tugas tidak valid.' });
    return;
  }
  const { data: existing } = await admin.from('assignments').select('id, created_by').eq('id', idParsed.data).maybeSingle();
  if (!existing) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Tugas tidak ditemukan.' });
    return;
  }
  const user = req.authUser!;
  const isOwner = existing.created_by === user.id;
  const isPrivileged = user.roles.some((r) => r === 'admin_sekolah' || r === 'waka_kurikulum');
  if (!isOwner && !isPrivileged) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Hanya guru pembuat tugas (atau Admin/Waka Kurikulum) yang dapat menghapus.' });
    return;
  }
  const { error } = await admin.from('assignments').delete().eq('id', idParsed.data);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ message: 'Tugas berhasil dihapus.' });
});

app.get('/api/assignments/:id/submissions', requireAuth, requireRoles(ASSIGNMENT_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'ID tugas tidak valid.' });
    return;
  }
  const { data, error } = await admin
    .from('assignment_submissions')
    .select('*, students(full_name, nisn, class_name)')
    .eq('assignment_id', idParsed.data)
    .order('submitted_at', { ascending: false });
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

app.post('/api/assignments/:id/submissions', requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'ID tugas tidak valid.' });
    return;
  }
  const schema = z.object({
    file_url: z.string().trim().min(5, 'Link tugas (Google Drive/PDF/dokumen) wajib diisi.').max(1000),
    submission_text: z.string().trim().max(1000).optional().nullable(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const safeUrl = parseSafeHttpUrl(parsed.data.file_url);
  if (!safeUrl) {
    res.status(400).json({
      error: 'INVALID_URL',
      message: 'Format link tugas tidak valid. Gunakan alamat web yang diawali https:// atau http://.',
    });
    return;
  }

  // Wajib memakai student_id milik akun murid yang login (cegah kirim atas nama siswa lain)
  const { data: student } = await admin
    .from('students')
    .select('id, full_name, class_name')
    .eq('user_id', req.authUser!.id)
    .maybeSingle();
  if (!student) {
    res.status(403).json({
      error: 'STUDENT_ACCOUNT_REQUIRED',
      message: 'Pengumpulan tugas hanya dapat dilakukan dengan akun murid aktif yang terhubung ke data siswa.',
    });
    return;
  }

  const { data: existing } = await admin
    .from('assignment_submissions')
    .select('id')
    .eq('assignment_id', idParsed.data)
    .eq('student_id', student.id)
    .maybeSingle();

  if (existing) {
    const { data, error } = await admin
      .from('assignment_submissions')
      .update({
        file_url: safeUrl,
        submission_text: emptyToNull(parsed.data.submission_text),
        submitted_at: new Date().toISOString(),
      })
      .eq('id', existing.id)
      .select()
      .single();
    if (error) {
      res.status(500).json({ error: 'DB_ERROR', message: error.message });
      return;
    }
    res.json({ data, message: 'Tugas berhasil diperbarui.' });
    return;
  }

  const { data, error } = await admin
    .from('assignment_submissions')
    .insert({
      assignment_id: idParsed.data,
      student_id: student.id,
      file_url: safeUrl,
      submission_text: emptyToNull(parsed.data.submission_text),
    })
    .select()
    .single();
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.status(201).json({ data, message: 'Tugas berhasil dikumpulkan ke guru mata pelajaran.' });
});

app.patch('/api/submissions/:id/grade', requireAuth, requireRoles(GRADE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'ID pengumpulan tidak valid.' });
    return;
  }
  const schema = z.object({
    score: z.coerce.number().min(0).max(100),
    feedback: z.string().trim().max(800).optional().nullable(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin
    .from('assignment_submissions')
    .update({
      score: parsed.data.score,
      feedback: emptyToNull(parsed.data.feedback),
    })
    .eq('id', idParsed.data)
    .select()
    .single();
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data, message: 'Nilai dan catatan guru berhasil disimpan.' });
});

// Audit Logs (hanya admin, TU, Waka)
app.get('/api/audit-logs', requireAuth, requireRoles(['tata_usaha', 'waka_kurikulum', 'waka_kesiswaan']), async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(100);
  if (error) {
    res.status(500).json({ error: 'DB_ERROR', message: error.message });
    return;
  }
  res.json({ data: data || [] });
});

// -----------------------------------------------------------------------------
// GOOGLE GEMINI AI SERVER-SIDE PROXY
// -----------------------------------------------------------------------------
app.post('/api/ai/generate', async (req, res) => {
  const schema = z.object({
    taskType: z.enum([
      'perangkat_ajar',
      'bank_soal',
      'pembinaan_siswa',
      'dokumen_waka',
      'video_storyboard',
      'banner_osis',
      'wirausaha',
      'penulisan_riset',
      'ruang_gtk',
      'tutor_umum',
      'laporan_wali_kelas',
      'laporan_guru_piket',
    ]),
    prompt: z.string().min(5, 'Instruksi terlalu pendek. Jelaskan kebutuhan Anda lebih rinci.'),
    context: z.record(z.string(), z.string()).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message });
    return;
  }

  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: 'GEMINI_NOT_CONFIGURED',
      message: 'GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets.',
    });
    return;
  }

  const instructionsMap: Record<string, string> = {
    perangkat_ajar:
      'Susun perangkat ajar Kurikulum Merdeka jenjang SMA (SMAN 2 Buay Bahuga, Way Kanan, Lampung) yang terstruktur: Tujuan Pembelajaran, Uraian Materi, Langkah Pembelajaran, Model & Media, LKPD ringkas, Asesmen Diagnostik/Formatif/Sumatif, Rubrik, Remedial, Pengayaan, dan Refleksi Guru. Jadikan Panduan Mata Pelajaran resmi Kemendikdasmen (https://kurikulum.kemendikdasmen.go.id/panduan-mapel) sebagai acuan utama. Jangan menampilkan atau mencantumkan tautan folder Google Drive perangkat pembelajaran, dan jangan mengarang kutipan dokumen CP resmi kementerian.',
    bank_soal:
      'Susun butir soal latihan berkualitas (sertakan opsi A-E untuk PG, Kunci Jawaban, Pembahasan, Tingkat Kesulitan, dan TP terkait). Tandai dengan jelas bahwa soal dibuat dengan bantuan AI dan memerlukan verifikasi guru sebelum digunakan dalam ujian aktif.',
    pembinaan_siswa:
      'Berikan rekomendasi pendekatan pembinaan siswa yang mendidik, humanis, proporsional, dan tidak merendahkan martabat siswa. JANGAN membuat diagnosis psikologis otomatis; tegaskan keputusan tetap berada pada Guru BK / Wali Kelas.',
    dokumen_waka:
      'Susun draf dokumen manajerial/program kerja sekolah yang rapi dan siap diperiksa pejabat sekolah. Gunakan placeholder [NOMOR SURAT] untuk nomor resmi.',
    video_storyboard:
      'Susun Skenario Video Pembelajaran, Storyboard per adegan, Narasi Voice-Over, dan Teks Subtitle (format waktu ringkas). Target kanal edukasi: https://www.youtube.com/@masdedisutanto.',
    banner_osis:
      'Susun konsep desain spanduk fisik ukuran 12 meter × 3 meter (rasio 4:1), meliputi hirarki teks, palet warna resmi (biru tua, biru muda, putih, emas), tata letak visual, dan panduan resolusi cetak (minimal 72-100 DPI pada skala 1:1 atau vektor).',
    wirausaha:
      'Susun rencana usaha siswa SMA yang realistis (ide produk, analisis kebutuhan pasar, estimasi modal, biaya produksi, harga jual, perhitungan laba rugi sederhana, strategi pemasaran, dan risiko).',
    penulisan_riset:
      'Bantu penyusunan kerangka/draf penulisan ilmiah dengan menjunjung integritas akademik. Beri penanda konten bantuan AI dan jangan mengarang sitasi/referensi fiktif.',
    ruang_gtk:
      'Bantu guru memahami konsep pembelajaran dan menyusun kerangka jawaban refleksi berdasarkan pengalaman nyata guru (jangan mengarang pengalaman pribadi fiktif).',
    tutor_umum:
      'Bertindaklah sebagai Asisten AI SMAN 2 Buay Bahuga yang ramah, jelas, akurat, dan berbahasa Indonesia baku.',
    laporan_wali_kelas:
      'Susun isi Laporan Program Kerja Wali Kelas SMAN 2 Buay Bahuga yang formal dan sistematis mengikuti struktur resmi: KATA PENGANTAR, BAB I PENDAHULUAN (Latar Belakang, Dasar Hukum, Maksud/Tujuan, Strategi Pencapaian, Target Pencapaian), BAB III PROGRAM KERJA (Kegiatan Awal, Harian, Mingguan, Bulanan, Semester/Tahunan), dan BAB IV PENUTUP. Gunakan bahasa Indonesia baku pemerintahan/pendidikan yang rapi.',
    laporan_guru_piket:
      'Susun narasi resmi Laporan Guru Piket SMAN 2 Buay Bahuga yang formal, jelas, dan realistis mencakup: PENDAHULUAN, TANTANGAN DALAM PELAKSANAAN TUGAS GURU PIKET (kehadiran guru, siswa terlambat, kondusifitas kelas, kasus khusus), dan RENCANA TINDAK LANJUT YANG EDUKATIF DAN TERUKUR.',
  };

  const OFFICIAL_LINK_POLICY = [
    '',
    'ATURAN KETAT PEMBERIAN TAUTAN / LINK:',
    '1. Jika pengguna meminta link, tautan, situs, website, portal resmi, pendaftaran, referensi, sumber belajar, atau unduhan, HANYA berikan URL resmi yang aktif dan terverifikasi (utamakan domain resmi pemerintah/lembaga seperti .go.id, .ac.id, .sch.id, .edu, atau hasil verifikasi Google Search).',
    '2. DILARANG KERAS mengarang, menebak, memodifikasi, atau membuat link fiktif. Jika Anda tidak yakin suatu tautan resmi masih aktif, sampaikan dengan jujur dan arahkan ke portal resminya.',
    '3. Tulis setiap URL secara lengkap diawali https:// agar otomatis dapat diklik langsung oleh pengguna di antarmuka Penjawab AI (misalnya: https://rumah.pendidikan.go.id/ruang/gtk).',
    '4. Daftar tautan resmi terkurasi sekolah yang dapat langsung Anda gunakan bila relevan:',
    '   - Portal Ruang GTK / Rumah Pendidikan Kemendikdasmen: https://rumah.pendidikan.go.id/ruang/gtk',
    '   - Panduan Mata Pelajaran & Portal Kurikulum Kemendikdasmen: https://kurikulum.kemendikdasmen.go.id/panduan-mapel',
    '   - JANGAN tampilkan atau bagikan tautan folder Google Drive perangkat pembelajaran (Kelas X, XI, atau XII).',
    '   - Kursus Bahasa Inggris & Tes TOEFL Online Resmi (Kampung Inggris Pare — Brighten English): https://brightenenglish.com/',
    '   - Kanal YouTube Edukasi Sekolah (@masdedisutanto): https://www.youtube.com/@masdedisutanto',
    '   - CPNS & PPPK (SSCASN BKN): https://sscasn.bkn.go.id/',
    '   - Rekrutmen TNI AD: https://ad.rekrutmen-tni.mil.id/',
    '   - Penerimaan Polri: https://penerimaan.polri.go.id/',
    '   - Rekrutmen Bersama BUMN (FHCI): https://fhcibumn.com/',
    '   - Karir BUMN (Kementerian BUMN): http://bumn.go.id/peluang/karir/karir-bumn',
    '   - Rekrutmen KAI Group: https://www.kai.id/publikasi/artikel-berita/saatnya-bangun-karier-kai-group-buka-rekrutmen-untuk-talenta-indonesia',
    '   - Rekrutmen KAI Wisata: https://recruitment.kaiwisata.id/',
    '   - InJourney Airports: https://injourneyairports.id/career/job-opportunities',
    '   - IAS Support: https://career-iassupport.id/',
    '   - Karir AirNav Indonesia: https://karir.airnavindonesia.co.id/',
    '   - Career InJourney: https://career.injourney.id/',
    '   - Career Garuda Indonesia: https://career.garuda-indonesia.com/register',
    '   - Bank Indonesia Karier: https://www.bi.go.id/id/karier',
    '   - E-Recruitment BRI: https://e-recruitment.bri.co.id/',
    '   - Mandiri Career: https://www.bankmandiri.co.id/mandiri-career',
    '   - BTN Karir: https://www.btn.co.id/id/karir',
    '   - Portal Lamaran BTN (Oracle HCM): https://bankbtn-hcis-iaadnf.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_5001/',
    '   - Karir BCA: https://karir.bca.co.id/karir',
    '   - PELNI Crewing: https://pelnicrewing.com/karir',
    '   - Pelindo Magentaku: https://pelindo.magentaku.id/',
    '   - PT Pelindo Daya Sejahtera: https://ptpds.co.id/rekrutmen',
    '   - PT Rukindo Kru Kapal: https://rukindo.co.id/kru-kapal/',
    '   - Dokumen Pelaut Kemenhub: https://dokumenpelaut.dephub.go.id/',
    '   - Sekolah Kedinasan (DIKDIN BKN): https://dikdin.bkn.go.id',
    '   - Portal SNPMB (SNBP & SNBT PTN): https://portal.snpmb.id/',
    '   - SPMB PKN STAN: https://spmb.pknstan.ac.id',
    '   - IPDN: https://ipdn.ac.id',
    '   - SPMB Polstat STIS: https://spmb.stis.ac.id',
    '   - PTB STMKG: https://ptb.stmkg.ac.id',
    '   - SIPENCATAR Kemenhub: https://sipencatar.kemenhub.go.id',
    '   - Poltek SSN (BSSN): https://pendaftaran.poltekssn.ac.id',
    '   - Sekdin Kemenkum (POLTEKPIN/Poltekip/Poltekim): https://sekdin.kemenkum.go.id',
    '   - STIKes Pertamedika: https://stikes-pertamedika.ac.id/',
    '   - Poltekkes Kemenkes Tanjungkarang: https://www.poltekkes-tjk.ac.id',
    '   - PMB Universitas Pertamina: https://pmb.universitaspertamina.ac.id',
    '   - UNILA: https://admisi.unila.ac.id | ITERA: https://pmb.itera.ac.id | POLINELA: https://pmb.polinela.ac.id',
    '   - UNSRI: https://pmb.unsri.ac.id | UNAND: https://pmb.unand.ac.id | USU: https://www.usu.ac.id',
    '   - UI: https://penerimaan.ui.ac.id | ITB: https://admission.itb.ac.id | UGM: https://admissions.ugm.ac.id',
    '   - IPB: https://admisi.ipb.ac.id | ITS: https://www.its.ac.id/admission | UNAIR: https://ppmb.unair.ac.id',
    '   - UNDIP: https://pmb.undip.ac.id | UNPAD: https://smup.unpad.ac.id | UB: https://selma.ub.ac.id',
    '   - UNY: https://pmb.uny.ac.id | UPI: https://pmb.upi.edu | UNNES: https://unnes.ac.id/admission | UNHAS: https://regpmb.unhas.ac.id',
    '   - Karirhub Kemnaker: https://karirhub.kemnaker.go.id/ | Job Fair Kemnaker: https://jobfair.kemnaker.go.id/',
    '   - SIAPkerja Kemnaker: https://siapkerja.kemnaker.go.id | Skillhub Kemnaker: https://skillhub.kemnaker.go.id',
    '   - Karir KBUMN: http://bumn.go.id/peluang/karir/karir-kbumn | ASN Karier BKN: https://asnkarier.bkn.go.id/',
    '   - SISKOP2MI Publik: https://siskop2mi.bp2mi.go.id/publik | Lowongan Luar Negeri: https://siskop2mi.bp2mi.go.id/lowongan/list',
    '   - BP2MI/KP2MI: https://www.bp2mi.go.id | Peduli WNI Kemlu: https://peduliwni.kemlu.go.id',
    '   - Kartu Prakerja: https://www.prakerja.go.id | Disnakertrans Way Kanan: https://disnaker.waykanankab.go.id',
  ].join('\n');

  const promptLower = parsed.data.prompt.toLowerCase();
  const requestsLinks =
    /\b(link|tautan|url|situs|website|web|portal|resmi|daftar|pendaftaran|akses|buka|download|unduh|alamat|referensi|sumber|kursus|toefl|beasiswa|cpns|pppk|tni|polri|kai|airnav|injourney|garuda|bri|mandiri|btn|bca|pelni|pelindo|rukindo|pelaut|snbt|snbp|snpmb|utbk|ptn|kedinasan|dikdin|stan|ipdn|stis|stmkg|sipencatar|poltekip|poltekim|poltekpin|pssn|stikes|pertamedika|poltekkes|pertamina|unila|itera|polinela|unsri|unand|usu|ui|itb|ugm|ipb|its|unair|undip|unpad|ub|uny|upi|unnes|unhas|bumn|kbumn|bp2mi|kp2mi|siskop2mi|pmi|tki|kemnaker|karirhub|jobfair|siapkerja|skillhub|prakerja|asnkarier|peduliwni|disnaker|loker|lowongan|kerja|kemendikdasmen|kemdikbud|gtk|rumah pendidikan|youtube|drive|pare|kampung inggris)\b/i.test(
      promptLower
    ) || /https?:\/\//i.test(promptLower);

  const shouldGroundWithSearch =
    requestsLinks ||
    parsed.data.taskType === 'ruang_gtk' ||
    parsed.data.taskType === 'penulisan_riset';

  try {
    const contextText = parsed.data.context
      ? `\n\nKonteks tambahan:\n${Object.entries(parsed.data.context)
          .map(([k, v]) => `- ${k}: ${v}`)
          .join('\n')}`
      : '';

    const aiResult = await generateWithGeminiGrounded({
      prompt: `${parsed.data.prompt}${contextText}`,
      systemInstruction: `${instructionsMap[parsed.data.taskType]}${OFFICIAL_LINK_POLICY}`,
      thinkingLevel: 'low',
      enableSearchGrounding: shouldGroundWithSearch,
    });

    const filteredSources =
      parsed.data.taskType === 'perangkat_ajar' && Array.isArray(aiResult.sources)
        ? aiResult.sources.filter(
            (s) => !/drive\.google\.com\/drive\/folders\//i.test(s?.url || ''),
          )
        : aiResult.sources;

    res.json({
      content: aiResult.text,
      sources: filteredSources,
      grounded: aiResult.grounded,
      notice: 'Dibuat dengan bantuan AI, memerlukan verifikasi pengguna yang berwenang.',
      model: 'gemini-helium',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal menghubungi layanan AI.';
    res.status(502).json({ error: 'AI_ERROR', message });
  }
});

// Pembuatan proyek adegan terstruktur untuk render video otomatis (tanpa model berbayar)
app.post('/api/ai/video-project', async (req, res) => {
  const schema = z.object({
    prompt: z.string().trim().min(5, 'Tuliskan deskripsi atau topik video terlebih dahulu.').max(2000),
    aspectRatio: z.enum(['16:9', '9:16']).default('16:9'),
    sceneCount: z.number().int().min(3).max(6).default(4),
    durationPerScene: z.number().int().min(4).max(10).default(5),
    theme: z.enum(['edukasi', 'sinematik', 'promosi', 'ceria']).default('edukasi'),
    contextTitle: z.string().optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Input video tidak valid.' });
    return;
  }

  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: 'GEMINI_NOT_CONFIGURED',
      message: 'GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets.',
    });
    return;
  }

  const themePalettes: Record<string, Array<{ bgStart: string; bgEnd: string; accent: string; text: string }>> = {
    edukasi: [
      { bgStart: '#0B1F3A', bgEnd: '#1E3A5F', accent: '#F59E0B', text: '#FFFFFF' },
      { bgStart: '#0F2942', bgEnd: '#0369A1', accent: '#38BDF8', text: '#FFFFFF' },
      { bgStart: '#064E3B', bgEnd: '#0F766E', accent: '#FCD34D', text: '#FFFFFF' },
      { bgStart: '#172554', bgEnd: '#1E40AF', accent: '#FBBF24', text: '#FFFFFF' },
      { bgStart: '#0F172A', bgEnd: '#1E293B', accent: '#34D399', text: '#FFFFFF' },
      { bgStart: '#1E1B4B', bgEnd: '#312E81', accent: '#F59E0B', text: '#FFFFFF' },
    ],
    sinematik: [
      { bgStart: '#09090B', bgEnd: '#1E293B', accent: '#F59E0B', text: '#FFFFFF' },
      { bgStart: '#18181B', bgEnd: '#0F172A', accent: '#38BDF8', text: '#FFFFFF' },
      { bgStart: '#1C1917', bgEnd: '#44403C', accent: '#FBBF24', text: '#FFFFFF' },
      { bgStart: '#020617', bgEnd: '#1E3A8A', accent: '#E2E8F0', text: '#FFFFFF' },
      { bgStart: '#111827', bgEnd: '#374151', accent: '#F97316', text: '#FFFFFF' },
      { bgStart: '#0A0F1F', bgEnd: '#1D4ED8', accent: '#FDE047', text: '#FFFFFF' },
    ],
    promosi: [
      { bgStart: '#0C4A6E', bgEnd: '#0284C7', accent: '#FDE047', text: '#FFFFFF' },
      { bgStart: '#1E3A8A', bgEnd: '#2563EB', accent: '#FBBF24', text: '#FFFFFF' },
      { bgStart: '#065F46', bgEnd: '#059669', accent: '#FEF08A', text: '#FFFFFF' },
      { bgStart: '#312E81', bgEnd: '#4F46E5', accent: '#FCD34D', text: '#FFFFFF' },
      { bgStart: '#134E4A', bgEnd: '#0D9488', accent: '#F59E0B', text: '#FFFFFF' },
      { bgStart: '#0F172A', bgEnd: '#0369A1', accent: '#FBBF24', text: '#FFFFFF' },
    ],
    ceria: [
      { bgStart: '#1D4ED8', bgEnd: '#0EA5E9', accent: '#FDE047', text: '#FFFFFF' },
      { bgStart: '#047857', bgEnd: '#10B981', accent: '#FEF08A', text: '#FFFFFF' },
      { bgStart: '#B45309', bgEnd: '#F59E0B', accent: '#FFFFFF', text: '#FFFFFF' },
      { bgStart: '#4338CA', bgEnd: '#6366F1', accent: '#FDE047', text: '#FFFFFF' },
      { bgStart: '#0E7490', bgEnd: '#06B6D4', accent: '#FDE047', text: '#FFFFFF' },
      { bgStart: '#0F766E', bgEnd: '#14B8A6', accent: '#FEF08A', text: '#FFFFFF' },
    ],
  };

  const visualStyles: Array<'rings' | 'waves' | 'grid' | 'particles' | 'rays' | 'horizon'> = [
    'rings',
    'waves',
    'particles',
    'grid',
    'rays',
    'horizon',
  ];
  const motions: Array<'zoom-in' | 'pan-left' | 'pan-right' | 'float'> = [
    'zoom-in',
    'pan-right',
    'float',
    'pan-left',
  ];

  const jsonSchema = {
    type: 'object',
    properties: {
      title: { type: 'string', description: 'Judul utama video maksimal 65 karakter.' },
      subtitle: { type: 'string', description: 'Subjudul singkat maksimal 95 karakter.' },
      scenes: {
        type: 'array',
        description: `Tepat ${parsed.data.sceneCount} adegan video berurutan dari pembuka sampai penutup.`,
        items: {
          type: 'object',
          properties: {
            badge: { type: 'string', description: 'Label singkat adegan, contoh: PEMBUKA, POIN 1, CONTOH, PENUTUP.' },
            heading: { type: 'string', description: 'Judul visual adegan yang singkat dan kuat (maks 50 karakter).' },
            caption: { type: 'string', description: 'Subtitle/narasi ringkas di bagian bawah layar (maks 130 karakter).' },
            keyPoints: {
              type: 'array',
              description: '2 sampai 3 poin kunci singkat untuk ditampilkan sebagai kartu visual di adegan.',
              items: { type: 'string' },
            },
            narrationScript: { type: 'string', description: 'Narasi lengkap Bahasa Indonesia untuk voice-over adegan.' },
          },
          required: ['badge', 'heading', 'caption', 'keyPoints', 'narrationScript'],
        },
      },
    },
    required: ['title', 'subtitle', 'scenes'],
  };

  try {
    const rawProject = await generateJsonWithGemini<{
      title: string;
      subtitle: string;
      scenes: Array<{
        badge: string;
        heading: string;
        caption: string;
        keyPoints: string[];
        narrationScript: string;
      }>;
    }>({
      prompt: `Rancang proyek video motion graphics edukasi dalam Bahasa Indonesia berdasarkan prompt berikut:
"${parsed.data.prompt}"
${parsed.data.contextTitle ? `Konteks: ${parsed.data.contextTitle}` : ''}
Ketentuan:
- Buat tepat ${parsed.data.sceneCount} adegan (adegan 1 = pembuka/hook, tengah = inti materi/contoh, terakhir = kesimpulan/ajakan).
- Gaya visual: ${parsed.data.theme}.
- Rasio layar: ${parsed.data.aspectRatio}.
- Semua teks harus singkat, padat, rapi saat ditampilkan di layar video, dan akurat secara edukatif.`,
      systemInstruction:
        'Anda adalah produser & sutradara video motion graphics pendidikan SMAN 2 Buay Bahuga, Way Kanan, Lampung. Kembalikan JSON terstruktur sesuai skema dalam Bahasa Indonesia baku, ringkas, menarik, dan bebas informasi fiktif.',
      schema: jsonSchema,
      thinkingLevel: 'low',
    });

    const palettes = themePalettes[parsed.data.theme] || themePalettes.edukasi;
    const rawScenes = Array.isArray(rawProject.scenes) ? rawProject.scenes.slice(0, parsed.data.sceneCount) : [];
    if (rawScenes.length === 0) {
      throw new Error('AI tidak mengembalikan adegan video yang dapat dirender.');
    }

    const scenes = rawScenes.map((s, idx) => ({
      sceneNumber: idx + 1,
      durationSec: parsed.data.durationPerScene,
      badge: String(s.badge || `ADEGAN ${idx + 1}`).slice(0, 28),
      heading: String(s.heading || `Bagian ${idx + 1}`).slice(0, 72),
      caption: String(s.caption || s.narrationScript || '').slice(0, 180),
      keyPoints: Array.isArray(s.keyPoints)
        ? s.keyPoints.map((p) => String(p).trim()).filter(Boolean).slice(0, 3)
        : [],
      narrationScript: String(s.narrationScript || s.caption || '').trim(),
      palette: palettes[idx % palettes.length],
      visualStyle: visualStyles[idx % visualStyles.length],
      cameraMotion: motions[idx % motions.length],
    }));

    res.json({
      project: {
        title: String(rawProject.title || 'Video Pembelajaran AI').slice(0, 80),
        subtitle: String(rawProject.subtitle || 'SMAN 2 Buay Bahuga').slice(0, 120),
        aspectRatio: parsed.data.aspectRatio,
        theme: parsed.data.theme,
        scenes,
      },
      model: 'gemini-helium',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal membuat rancangan adegan video.';
    res.status(502).json({ error: 'AI_VIDEO_ERROR', message });
  }
});

// Ekstraksi teks notulen otomatis dari foto buku rapat (tulisan tangan / cetak) via Gemini Vision
app.post('/api/ai/transcribe-notulen', async (req, res) => {
  const schema = z.object({
    images: z
      .array(
        z.object({
          mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
          dataBase64: z.string().min(40, 'Data gambar tidak valid.'),
        }),
      )
      .min(1, 'Unggah minimal 1 foto buku rapat.')
      .max(5, 'Maksimal 5 foto halaman buku rapat sekaligus.'),
    meetingTitle: z.string().max(200).optional(),
    meetingType: z.string().max(120).optional(),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Format foto notulen tidak valid.',
    });
    return;
  }

  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: 'GEMINI_NOT_CONFIGURED',
      message: 'GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets.',
    });
    return;
  }

  const jsonSchema = {
    type: 'object',
    properties: {
      suggestedTitle: {
        type: 'string',
        description: 'Judul/agenda rapat yang terbaca dari buku rapat (kosongkan jika tidak tertulis).',
      },
      suggestedDate: {
        type: 'string',
        description: 'Tanggal rapat yang terbaca dalam format YYYY-MM-DD jika ada, atau string kosong.',
      },
      suggestedTime: {
        type: 'string',
        description: 'Waktu/jam rapat yang terbaca jika ada, atau string kosong.',
      },
      suggestedLocation: {
        type: 'string',
        description: 'Tempat/ruang rapat yang terbaca jika ada, atau string kosong.',
      },
      participants: {
        type: 'string',
        description: 'Daftar peserta/hadir rapat yang terbaca, pisahkan dengan koma atau baris baru.',
      },
      pembahasan: {
        type: 'string',
        description: 'Poin-poin pembahasan rapat dalam Bahasa Indonesia baku dan rapi (gunakan penomoran).',
      },
      keputusan: {
        type: 'string',
        description: 'Keputusan atau kesimpulan rapat yang disepakati (gunakan penomoran).',
      },
      tindakLanjut: {
        type: 'string',
        description: 'Rencana tindak lanjut, penanggung jawab, atau batas waktu jika tertulis.',
      },
      rawTranscript: {
        type: 'string',
        description: 'Transkrip lengkap asli yang terbaca dari seluruh foto berurutan.',
      },
    },
    required: ['pembahasan', 'keputusan', 'tindakLanjut', 'rawTranscript'],
  };

  try {
    const result = await generateMultimodalJsonWithGemini<{
      suggestedTitle?: string;
      suggestedDate?: string;
      suggestedTime?: string;
      suggestedLocation?: string;
      participants?: string;
      pembahasan: string;
      keputusan: string;
      tindakLanjut: string;
      rawTranscript: string;
    }>({
      images: parsed.data.images,
      prompt: `Baca dan transkripsikan seluruh isi catatan rapat (tulisan tangan maupun cetak) pada ${parsed.data.images.length} foto halaman buku rapat berikut secara teliti.
Konteks tambahan dari pengguna (jika ada):
- Judul rapat: ${parsed.data.meetingTitle || '(belum diisi)'}
- Jenis rapat: ${parsed.data.meetingType || '(umum)'}

Ketentuan wajib:
1. Transkripsikan apa adanya tanpa mengarang nama, angka, tanggal, atau keputusan yang tidak terlihat di foto.
2. Jika ada kata yang sulit dibaca/buram, tandai dengan [kurang jelas] agar notulis dapat memeriksa kembali.
3. Rapikan menjadi notulen resmi Bahasa Indonesia baku yang terstruktur ke dalam bagian pembahasan, keputusan, dan tindakLanjut.
4. Kembalikan seluruh teks mentah berurutan di rawTranscript.`,
      systemInstruction:
        'Anda adalah notulis resmi SMA Negeri 2 Buay Bahuga, Way Kanan, Lampung. Tugas Anda membaca foto catatan buku rapat (tulisan tangan Bahasa Indonesia) dan menyusunnya menjadi notulen resmi yang akurat, rapi, dan siap diekspor ke Word/PDF. Dilarang menambahkan fakta fiktif.',
      schema: jsonSchema,
      thinkingLevel: 'low',
    });

    res.json({
      data: result,
      notice: 'Transkrip foto disusun dengan bantuan AI. Mohon periksa kembali ejaan, nama, dan angka sebelum disahkan.',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal membaca teks dari foto buku rapat.';
    res.status(502).json({ error: 'AI_OCR_ERROR', message });
  }
});

// Ekstraksi teks otomatis dari foto surat perjanjian siswa bermaterai via Gemini Vision
app.post('/api/ai/transcribe-perjanjian', async (req, res) => {
  const schema = z.object({
    images: z
      .array(
        z.object({
          mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
          dataBase64: z.string().min(40, 'Data gambar tidak valid.'),
        }),
      )
      .min(1, 'Unggah minimal 1 foto surat perjanjian bermaterai.')
      .max(5, 'Maksimal 5 foto halaman surat perjanjian sekaligus.'),
    studentName: z.string().max(150).optional(),
    className: z.string().max(40).optional(),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: parsed.error.issues[0]?.message || 'Format foto surat perjanjian tidak valid.',
    });
    return;
  }

  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: 'GEMINI_NOT_CONFIGURED',
      message: 'GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets.',
    });
    return;
  }

  const jsonSchema = {
    type: 'object',
    properties: {
      studentName: { type: 'string', description: 'Nama siswa yang tertera di surat (kosong jika tidak terbaca).' },
      className: { type: 'string', description: 'Kelas siswa yang tertera (contoh: X1, XI2, XII3).' },
      nisn: { type: 'string', description: 'NISN jika tertulis pada surat.' },
      parentName: { type: 'string', description: 'Nama orang tua/wali yang menandatangani.' },
      agreementDate: { type: 'string', description: 'Tanggal surat format YYYY-MM-DD jika terbaca, atau string kosong.' },
      materaiInfo: { type: 'string', description: 'Keterangan materai yang terlihat pada foto (misal: Materai Rp 10.000 tertempel & tertandatangani).' },
      pointsAtAgreement: { type: 'string', description: 'Jumlah poin pelanggaran jika tercantum di surat.' },
      violationSummary: { type: 'string', description: 'Ringkasan pelanggaran atau latar belakang dibuatnya surat perjanjian.' },
      statementPoints: { type: 'string', description: 'Isi poin-poin janji / pernyataan tertulis siswa dan orang tua dalam Bahasa Indonesia baku.' },
      sanctionClause: { type: 'string', description: 'Sanksi atau konsekuensi yang tertulis apabila siswa melanggar perjanjian kembali.' },
      witnesses: { type: 'string', description: 'Nama saksi atau pembina (Wali Kelas, BK, Kesiswaan) yang tertulis pada surat.' },
      rawTranscript: { type: 'string', description: 'Transkrip lengkap asli dari seluruh halaman foto surat perjanjian.' },
    },
    required: ['statementPoints', 'rawTranscript'],
  };

  try {
    const result = await generateMultimodalJsonWithGemini<{
      studentName?: string;
      className?: string;
      nisn?: string;
      parentName?: string;
      agreementDate?: string;
      materaiInfo?: string;
      pointsAtAgreement?: string;
      violationSummary?: string;
      statementPoints: string;
      sanctionClause?: string;
      witnesses?: string;
      rawTranscript: string;
    }>({
      images: parsed.data.images,
      prompt: `Baca dan transkripsikan seluruh isi surat perjanjian tertulis bermaterai pada ${parsed.data.images.length} foto berikut secara akurat.
Konteks tambahan (jika ada):
- Nama siswa: ${parsed.data.studentName || '(belum diisi)'}
- Kelas: ${parsed.data.className || '(belum diisi)'}

Ketentuan wajib:
1. Transkripsikan apa adanya tanpa mengarang nama, nomor surat, NISN, poin, atau kalimat perjanjian yang tidak terlihat.
2. Tandai kata yang sulit dibaca dengan [kurang jelas] agar Waka Kesiswaan/pembina dapat memeriksa ulang.
3. Deteksi apakah terdapat materai fisik (misal Rp 10.000) dan jelaskan statusnya secara singkat di materaiInfo.
4. Rapikan isi janji/pernyataan ke statementPoints dan konsekuensi ke sanctionClause dalam Bahasa Indonesia baku.`,
      systemInstruction:
        'Anda adalah petugas administrasi kesiswaan resmi SMA Negeri 2 Buay Bahuga, Way Kanan, Lampung. Baca foto surat perjanjian tertulis bermaterai dengan teliti dan hasilkan data terstruktur Bahasa Indonesia baku tanpa menambahkan fakta fiktif.',
      schema: jsonSchema,
      thinkingLevel: 'low',
    });

    res.json({
      data: result,
      notice: 'Transkrip foto surat perjanjian disusun dengan bantuan AI. Mohon periksa kembali identitas, poin, dan isi kesepakatan sebelum disimpan atau dicetak.',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal membaca teks dari foto surat perjanjian.';
    res.status(502).json({ error: 'AI_OCR_ERROR', message });
  }
});

// Pastikan semua endpoint /api/* yang tidak cocok mengembalikan JSON 404 (bukan index.html)
app.all('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API_NOT_FOUND', message: 'Endpoint API tidak ditemukan.' });
});

// Penanganan error global agar server tidak hang / membocorkan stack trace saat beban tinggi
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Server error:', err);
  if (res.headersSent) return;
  res.status(500).json({
    error: 'INTERNAL_SERVER_ERROR',
    message: 'Terjadi kendala sementara di server. Silakan ulangi beberapa saat lagi.',
  });
});

// -----------------------------------------------------------------------------
// VITE MIDDLEWARE (DEV) / STATIC DIST (PROD)
// -----------------------------------------------------------------------------
async function start() {
  const httpServer = http.createServer(app);
  // Tuning keep-alive agar koneksi proxy Cloud Run / Nginx tidak terputus mendadak (cegah error 502)
  httpServer.keepAliveTimeout = 65_000;
  httpServer.headersTimeout = 66_000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const hmrEnabled = process.env.DISABLE_HMR !== 'true';
    const vite = await createServer({
      server: {
        middlewareMode: true,
        hmr: hmrEnabled,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '30d',
        etag: true,
        setHeaders: (res, filePath) => {
          if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (filePath.endsWith('index.html') || filePath.endsWith('sw.js')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      }),
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server Administrasi Guru SMAN 2 Buay Bahuga berjalan di http://0.0.0.0:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Gagal memulai server:', err);
  process.exit(1);
});
