/**
 * Menyimpan gambar (foto bukti, tanda tangan) ke Google Drive sekolah, bukan ke Supabase.
 *
 * Bekerja di lapisan fetch klien Supabase: saat menulis, data URL base64 diunggah ke Drive
 * dan diganti penunjuk "gdrive:<fileId>:<mime>"; saat membaca, penunjuk dikembalikan menjadi
 * data URL. Endpoint dan tampilan tidak perlu diubah. Jika Drive belum dikonfigurasi atau
 * unggahan gagal, data disimpan apa adanya seperti sebelumnya.
 */
import { createHash } from 'node:crypto';

const FOLDER_NAME = 'Administrasi Guru SMAN 2 Buay Bahuga - Data Aplikasi';
const TABLES = /\/rest\/v1\/(curriculum_workspace_state|official_documents)(\?|$)/;
const DATA_URL = /^data:(image\/(?:png|jpe?g|webp));base64,([A-Za-z0-9+/=]+)$/i;
const REF = /^gdrive:([A-Za-z0-9_-]+):(image\/[a-z]+)$/i;
// Gambar kosong 1x1 untuk file yang sementara gagal diunduh; penunjuk aslinya ikut di belakang "#".
const BLANK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
const MIN_OFFLOAD_CHARS = 2_000;
const CACHE_LIMIT_CHARS = 60_000_000;
const PARALLEL = 5;

function credentials() {
  const clientId = (process.env.GOOGLE_DRIVE_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GOOGLE_DRIVE_CLIENT_SECRET || '').trim();
  const refreshToken = (process.env.GOOGLE_DRIVE_REFRESH_TOKEN || '').trim();
  return clientId && clientSecret && refreshToken ? { clientId, clientSecret, refreshToken } : null;
}

export function isDriveStorageConfigured(): boolean {
  return credentials() !== null;
}

let token: { value: string; expiresAt: number } | null = null;

async function accessToken(): Promise<string> {
  if (token && Date.now() < token.expiresAt) return token.value;
  const creds = credentials();
  if (!creds) throw new Error('Google Drive belum dikonfigurasi.');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      client_id: creds.clientId,
      client_secret: creds.clientSecret,
      refresh_token: creds.refreshToken,
      grant_type: 'refresh_token',
    }),
    signal: AbortSignal.timeout(15_000),
  });
  const body = (await res.json()) as { access_token?: string; expires_in?: number; error?: string };
  if (!res.ok || !body.access_token) {
    throw new Error(`Token Google Drive ditolak (${body.error || res.status}).`);
  }
  token = { value: body.access_token, expiresAt: Date.now() + ((body.expires_in ?? 3600) - 120) * 1000 };
  return token.value;
}

async function drive(url: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set('Authorization', `Bearer ${await accessToken()}`);
  const res = await fetch(url, { ...init, headers, signal: AbortSignal.timeout(20_000) });
  if (res.status === 401) token = null;
  if (!res.ok) throw new Error(`Google Drive menjawab ${res.status}.`);
  return res;
}

async function findId(query: string): Promise<string | null> {
  const res = await drive(
    `https://www.googleapis.com/drive/v3/files?fields=files(id)&q=${encodeURIComponent(`${query} and trashed = false`)}`,
  );
  return ((await res.json()) as { files?: Array<{ id: string }> }).files?.[0]?.id ?? null;
}

let folder: Promise<string> | null = null;

function folderId(): Promise<string> {
  folder ??= (async () => {
    const mimeType = 'application/vnd.google-apps.folder';
    const existing = await findId(`name = '${FOLDER_NAME}' and mimeType = '${mimeType}'`);
    if (existing) return existing;
    const res = await drive('https://www.googleapis.com/drive/v3/files?fields=id', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: FOLDER_NAME, mimeType }),
    });
    return ((await res.json()) as { id: string }).id;
  })().catch((err) => {
    folder = null;
    throw err;
  });
  return folder;
}

const dataById = new Map<string, string>();
const idByHash = new Map<string, string>();
let cachedChars = 0;

function remember(id: string, dataUrl: string) {
  if (dataById.has(id)) return;
  dataById.set(id, dataUrl);
  cachedChars += dataUrl.length;
  for (const [oldId, value] of dataById) {
    if (cachedChars <= CACHE_LIMIT_CHARS) break;
    dataById.delete(oldId);
    cachedChars -= value.length;
  }
}

async function upload(dataUrl: string): Promise<string> {
  const blank = dataUrl.indexOf('#gdrive:');
  if (blank > 0) return dataUrl.slice(blank + 1);
  const match = DATA_URL.exec(dataUrl);
  if (!match || dataUrl.length < MIN_OFFLOAD_CHARS) return dataUrl;
  const [, mime, base64] = match;
  const hash = createHash('sha256').update(dataUrl).digest('hex');
  let id = idByHash.get(hash);
  if (!id) {
    const parent = await folderId();
    const name = `${hash}.${mime.split('/')[1]}`;
    id = (await findId(`name = '${name}' and '${parent}' in parents`)) ?? undefined;
    if (!id) {
      const boundary = `sman2bb-${hash.slice(0, 24)}`;
      const body = Buffer.concat([
        Buffer.from(
          `--${boundary}\r\nContent-Type: application/json\r\n\r\n${JSON.stringify({ name, parents: [parent] })}\r\n` +
            `--${boundary}\r\nContent-Type: ${mime}\r\n\r\n`,
        ),
        Buffer.from(base64, 'base64'),
        Buffer.from(`\r\n--${boundary}--`),
      ]);
      const res = await drive('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id', {
        method: 'POST',
        headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
        body,
      });
      id = ((await res.json()) as { id: string }).id;
    }
    idByHash.set(hash, id);
  }
  remember(id, dataUrl);
  return `gdrive:${id}:${mime}`;
}

async function download(ref: string): Promise<string> {
  const match = REF.exec(ref);
  if (!match) return ref;
  const [, id, mime] = match;
  const cached = dataById.get(id);
  if (cached) return cached;
  const res = await drive(`https://www.googleapis.com/drive/v3/files/${id}?alt=media`);
  const dataUrl = `data:${mime};base64,${Buffer.from(await res.arrayBuffer()).toString('base64')}`;
  idByHash.set(createHash('sha256').update(dataUrl).digest('hex'), id);
  remember(id, dataUrl);
  return dataUrl;
}

/** Mengganti semua string yang cocok di dalam JSON, paling banyak PARALLEL sekaligus. */
async function replaceStrings(
  root: unknown,
  wanted: (value: string) => boolean,
  convert: (value: string) => Promise<string>,
): Promise<boolean> {
  const jobs: Array<() => Promise<void>> = [];
  let changed = false;
  const walk = (node: unknown) => {
    if (!node || typeof node !== 'object') return;
    const record = node as Record<string, unknown>;
    for (const [key, value] of Object.entries(record)) {
      if (typeof value !== 'string') walk(value);
      else if (wanted(value)) {
        jobs.push(async () => {
          const next = await convert(value);
          if (next !== value) {
            record[key] = next;
            changed = true;
          }
        });
      }
    }
  };
  walk(root);
  const worker = async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job();
  };
  await Promise.all(Array.from({ length: PARALLEL }, worker));
  return changed;
}

function warn(action: string, err: unknown) {
  console.warn(`[drive-storage] ${action} gagal: ${err instanceof Error ? err.message : err}`);
}

export const driveStorageFetch: typeof fetch = async (input, init) => {
  const url = input instanceof Request ? input.url : String(input);
  if (!TABLES.test(url)) return fetch(input, init);

  let request = init;
  if (isDriveStorageConfigured() && typeof init?.body === 'string') {
    const payload: unknown = JSON.parse(init.body);
    const changed = await replaceStrings(
      payload,
      (v) => v.startsWith('data:image/'),
      (v) => upload(v).catch((err) => (warn('Unggah', err), v)),
    );
    if (changed) request = { ...init, body: JSON.stringify(payload) };
  }

  const response = await fetch(input, request);
  if (!response.ok || !response.headers.get('content-type')?.includes('json')) return response;
  const text = await response.text();
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.delete('content-encoding');
  const reply = (body: string) =>
    new Response(body, { status: response.status, statusText: response.statusText, headers });
  if (!text.includes('"gdrive:')) return reply(text);
  const data: unknown = JSON.parse(text);
  await replaceStrings(
    data,
    (v) => REF.test(v),
    (v) => download(v).catch((err) => (warn('Unduh', err), `${BLANK}#${v}`)),
  );
  return reply(JSON.stringify(data));
};
