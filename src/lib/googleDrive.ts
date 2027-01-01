import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  browserLocalPersistence,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  type Auth,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const DRIVE_SCOPES = ['https://www.googleapis.com/auth/drive.file'] as const;

const ROOT_FOLDER_NAME = 'Administrasi Guru SMAN 2 Buay Bahuga';
const VIDEO_SUBFOLDER_NAME = 'Video AI';
const DRAFT_SUBFOLDER_NAME = 'Draf & Modul AI';
const NOTULEN_SUBFOLDER_NAME = 'Notulen Rapat';
const PERJANJIAN_SUBFOLDER_NAME = 'Surat Perjanjian Bermaterai';
const SHARED_DOCS_SUBFOLDER_NAME = 'Dokumen & Surat Resmi';

export type DriveFileCategory = 'video' | 'draft' | 'notulen' | 'perjanjian' | 'dokumen';

export type DriveFileItem = {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  createdTime?: string;
  webViewLink?: string;
  webContentLink?: string;
  description?: string;
  parents?: string[];
};

export type DriveUploadResult = DriveFileItem & {
  folderName: string;
};

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let isSigningIn = false;
// Access token is strictly cached in memory (never localStorage or sessionStorage).
let cachedAccessToken: string | null = null;
let cachedFolders: {
  rootId: string;
  videoId: string;
  draftId: string;
  notulenId: string;
  perjanjianId: string;
  dokumenId: string;
} | null = null;

export interface DriveUserHint {
  email: string;
  displayName: string | null;
  photoURL: string | null;
}

const DRIVE_HINT_STORAGE_KEY = 'sman2bb_drive_user_hint_v1';

export function loadDriveUserHint(): DriveUserHint | null {
  try {
    const raw = window.localStorage.getItem(DRIVE_HINT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DriveUserHint>;
    if (!parsed || typeof parsed.email !== 'string' || !parsed.email.includes('@')) return null;
    return {
      email: parsed.email,
      displayName: typeof parsed.displayName === 'string' ? parsed.displayName : null,
      photoURL: typeof parsed.photoURL === 'string' ? parsed.photoURL : null,
    };
  } catch {
    return null;
  }
}

export function saveDriveUserHint(hint: DriveUserHint): void {
  try {
    window.localStorage.setItem(DRIVE_HINT_STORAGE_KEY, JSON.stringify(hint));
  } catch {
    // ignore storage errors
  }
}

export function clearDriveUserHint(): void {
  try {
    window.localStorage.removeItem(DRIVE_HINT_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

function ensureFirebaseAuth(): Auth {
  if (!appInstance) {
    appInstance = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  }
  if (!authInstance) {
    authInstance = getAuth(appInstance);
    void setPersistence(authInstance, browserLocalPersistence).catch(() => {
      // tetap lanjut bila persistence default dipakai browser
    });
  }
  return authInstance;
}

function createGoogleProvider(options?: {
  loginHint?: string | null;
  forceAccountSelect?: boolean;
}): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  for (const scope of DRIVE_SCOPES) {
    provider.addScope(scope);
  }
  const params: Record<string, string> = {};
  if (options?.forceAccountSelect) {
    params.prompt = 'select_account';
  } else if (options?.loginHint) {
    params.login_hint = options.loginHint;
  } else {
    params.prompt = 'select_account';
  }
  provider.setCustomParameters(params);
  return provider;
}

export function initGoogleDriveAuth(
  onAuthSuccess?: (user: User, accessToken: string) => void,
  onAuthSignedOut?: () => void,
): () => void {
  const auth = ensureFirebaseAuth();
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess?.(user, cachedAccessToken);
      } else if (!isSigningIn) {
        // Reloaded tab: Firebase session exists, but OAuth access token is in-memory only.
        cachedAccessToken = null;
        cachedFolders = null;
        onAuthSignedOut?.();
      }
    } else {
      cachedAccessToken = null;
      cachedFolders = null;
      onAuthSignedOut?.();
    }
  });
}

export async function connectGoogleDrive(options?: {
  loginHint?: string | null;
  forceAccountSelect?: boolean;
}): Promise<{
  user: User;
  accessToken: string;
}> {
  const auth = ensureFirebaseAuth();
  const effectiveHint = options?.forceAccountSelect
    ? null
    : options?.loginHint || auth.currentUser?.email || loadDriveUserHint()?.email || null;
  const provider = createGoogleProvider({
    loginHint: effectiveHint,
    forceAccountSelect: Boolean(options?.forceAccountSelect),
  });
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error(
        'Izin akses Google Drive tidak diterima. Pastikan Anda menyetujui akses penyimpanan file aplikasi.',
      );
    }
    cachedAccessToken = credential.accessToken;
    cachedFolders = null;
    if (result.user.email) {
      saveDriveUserHint({
        email: result.user.email,
        displayName: result.user.displayName || null,
        photoURL: result.user.photoURL || null,
      });
    }
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export async function disconnectGoogleDrive(): Promise<void> {
  const auth = ensureFirebaseAuth();
  cachedAccessToken = null;
  cachedFolders = null;
  clearDriveUserHint();
  await auth.signOut();
}

export function clearDriveTokenInMemory(): void {
  cachedAccessToken = null;
  cachedFolders = null;
}

export function getDriveAccessToken(): string | null {
  return cachedAccessToken;
}

export function getDriveCurrentUser(): User | null {
  try {
    return ensureFirebaseAuth().currentUser;
  } catch {
    return null;
  }
}

class DriveUnauthorizedError extends Error {
  constructor() {
    super('Sesi izin Google Drive telah berakhir. Silakan hubungkan ulang akun Google Anda.');
    this.name = 'DriveUnauthorizedError';
  }
}

async function driveFetch(url: string, init: RequestInit = {}): Promise<Response> {
  const token = getDriveAccessToken();
  if (!token) {
    throw new DriveUnauthorizedError();
  }
  const headers = new Headers(init.headers);
  headers.set('Authorization', `Bearer ${token}`);
  const res = await fetch(url, { ...init, headers });
  if (res.status === 401) {
    clearDriveTokenInMemory();
    throw new DriveUnauthorizedError();
  }
  return res;
}

function escapeDriveQuery(val: string): string {
  return val.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

async function findOrCreateFolder(name: string, parentId?: string): Promise<string> {
  const parts = [
    `mimeType = 'application/vnd.google-apps.folder'`,
    `name = '${escapeDriveQuery(name)}'`,
    `trashed = false`,
  ];
  if (parentId) {
    parts.push(`'${escapeDriveQuery(parentId)}' in parents`);
  }
  const q = encodeURIComponent(parts.join(' and '));
  const listRes = await driveFetch(
    `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)&pageSize=5`,
  );
  if (!listRes.ok) {
    throw new Error('Tidak dapat memeriksa folder di Google Drive Anda.');
  }
  const listData = (await listRes.json()) as { files?: Array<{ id: string; name: string }> };
  if (listData.files && listData.files.length > 0) {
    return listData.files[0].id;
  }

  const metadata: Record<string, unknown> = {
    name,
    mimeType: 'application/vnd.google-apps.folder',
  };
  if (parentId) {
    metadata.parents = [parentId];
  }

  const createRes = await driveFetch('https://www.googleapis.com/drive/v3/files?fields=id,name', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(metadata),
  });
  if (!createRes.ok) {
    throw new Error(`Gagal membuat folder "${name}" di Google Drive Anda.`);
  }
  const created = (await createRes.json()) as { id: string };
  return created.id;
}

async function ensureAppFolders(): Promise<{
  rootId: string;
  videoId: string;
  draftId: string;
  notulenId: string;
  perjanjianId: string;
  dokumenId: string;
}> {
  if (cachedFolders) return cachedFolders;
  const rootId = await findOrCreateFolder(ROOT_FOLDER_NAME);
  const [videoId, draftId, notulenId, perjanjianId, dokumenId] = await Promise.all([
    findOrCreateFolder(VIDEO_SUBFOLDER_NAME, rootId),
    findOrCreateFolder(DRAFT_SUBFOLDER_NAME, rootId),
    findOrCreateFolder(NOTULEN_SUBFOLDER_NAME, rootId),
    findOrCreateFolder(PERJANJIAN_SUBFOLDER_NAME, rootId),
    findOrCreateFolder(SHARED_DOCS_SUBFOLDER_NAME, rootId),
  ]);
  cachedFolders = { rootId, videoId, draftId, notulenId, perjanjianId, dokumenId };
  return cachedFolders;
}

function buildMultipartBody(
  metadata: Record<string, unknown>,
  contentBlob: Blob,
  contentMimeType: string,
): { body: Blob; contentType: string } {
  const boundary = `sman2bb_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  const delimiter = `--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  const metadataPart =
    `${delimiter}Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadata)}\r\n`;
  const mediaHeader =
    `${delimiter}Content-Type: ${contentMimeType || 'application/octet-stream'}\r\n\r\n`;

  const body = new Blob([metadataPart, mediaHeader, contentBlob, closeDelimiter], {
    type: `multipart/related; boundary=${boundary}`,
  });

  return {
    body,
    contentType: `multipart/related; boundary=${boundary}`,
  };
}

export async function uploadBlobToUserDrive(params: {
  blob: Blob;
  fileName: string;
  mimeType: string;
  category: DriveFileCategory;
  description?: string;
  makeAnyoneReadable?: boolean;
}): Promise<DriveUploadResult> {
  const folders = await ensureAppFolders();
  const folderMap: Record<DriveFileCategory, { id: string; name: string }> = {
    video: { id: folders.videoId, name: VIDEO_SUBFOLDER_NAME },
    draft: { id: folders.draftId, name: DRAFT_SUBFOLDER_NAME },
    notulen: { id: folders.notulenId, name: NOTULEN_SUBFOLDER_NAME },
    perjanjian: { id: folders.perjanjianId, name: PERJANJIAN_SUBFOLDER_NAME },
    dokumen: { id: folders.dokumenId, name: SHARED_DOCS_SUBFOLDER_NAME },
  };
  const target = folderMap[params.category];

  const metadata: Record<string, unknown> = {
    name: params.fileName,
    parents: [target.id],
    description: params.description || 'Disimpan otomatis dari Administrasi Guru SMAN 2 Buay Bahuga',
  };

  const { body, contentType } = buildMultipartBody(metadata, params.blob, params.mimeType);
  const res = await driveFetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,size,createdTime,webViewLink,webContentLink,description,parents',
    {
      method: 'POST',
      headers: { 'Content-Type': contentType },
      body,
    },
  );

  if (!res.ok) {
    throw new Error('Gagal mengunggah file ke Google Drive Anda. Periksa ruang penyimpanan Drive Anda.');
  }

  const uploaded = (await res.json()) as DriveFileItem;
  if (params.makeAnyoneReadable && uploaded.id) {
    try {
      await enableAnyoneReadPermission(uploaded.id);
    } catch {
      // tetap kembalikan file yang sudah berhasil diunggah
    }
  }
  return {
    ...uploaded,
    folderName: target.name,
  };
}

export async function enableAnyoneReadPermission(fileId: string): Promise<void> {
  const res = await driveFetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}/permissions`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'reader', type: 'anyone' }),
    },
  );
  if (!res.ok) {
    throw new Error('Gagal mengatur izin tautan publik pada file Google Drive.');
  }
}

export async function listUserDriveFilesByCategory(category: DriveFileCategory): Promise<DriveFileItem[]> {
  const folders = await ensureAppFolders();
  const folderIdMap: Record<DriveFileCategory, string> = {
    video: folders.videoId,
    draft: folders.draftId,
    notulen: folders.notulenId,
    perjanjian: folders.perjanjianId,
    dokumen: folders.dokumenId,
  };
  const q = encodeURIComponent(
    `'${escapeDriveQuery(folderIdMap[category])}' in parents and trashed = false and mimeType != 'application/vnd.google-apps.folder'`,
  );
  const fields = encodeURIComponent(
    'files(id,name,mimeType,size,createdTime,webViewLink,webContentLink,description,parents)',
  );
  const res = await driveFetch(
    `https://www.googleapis.com/drive/v3/files?q=${q}&orderBy=createdTime%20desc&pageSize=100&fields=${fields}`,
  );
  if (!res.ok) {
    throw new Error('Gagal memuat daftar arsip dari Google Drive Anda.');
  }
  const data = (await res.json()) as { files?: DriveFileItem[] };
  return data.files ?? [];
}

export async function downloadDriveFileText(fileId: string): Promise<string> {
  const res = await driveFetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`,
  );
  if (!res.ok) {
    throw new Error('Gagal membaca isi file arsip dari Google Drive.');
  }
  return res.text();
}

export async function listUserDriveFiles(): Promise<DriveFileItem[]> {
  const q = encodeURIComponent(
    `trashed = false and mimeType != 'application/vnd.google-apps.folder'`,
  );
  const fields = encodeURIComponent(
    'files(id,name,mimeType,size,createdTime,webViewLink,webContentLink,description,parents)',
  );
  const res = await driveFetch(
    `https://www.googleapis.com/drive/v3/files?q=${q}&orderBy=createdTime%20desc&pageSize=50&fields=${fields}`,
  );
  if (!res.ok) {
    throw new Error('Gagal memuat daftar file dari Google Drive Anda.');
  }
  const data = (await res.json()) as { files?: DriveFileItem[] };
  return data.files ?? [];
}

export async function deleteUserDriveFile(fileId: string): Promise<void> {
  const res = await driveFetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`,
    {
      method: 'DELETE',
    },
  );
  if (!res.ok && res.status !== 204) {
    throw new Error('Gagal menghapus file dari Google Drive Anda.');
  }
}

export function isDriveUnauthorizedError(err: unknown): boolean {
  return err instanceof Error && err.name === 'DriveUnauthorizedError';
}

export async function uploadBlobToCustomFolder(params: {
  blob: Blob;
  fileName: string;
  mimeType: string;
  folderName: string;
  description?: string;
}): Promise<DriveUploadResult> {
  const folderId = await findOrCreateFolder(params.folderName);
  const metadata: Record<string, unknown> = {
    name: params.fileName,
    parents: [folderId],
    description: params.description || 'Rekap nilai otomatis dari Administrasi Guru SMAN 2 Buay Bahuga',
  };

  const { body, contentType } = buildMultipartBody(metadata, params.blob, params.mimeType);
  const res = await driveFetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,size,createdTime,webViewLink,webContentLink,description,parents',
    {
      method: 'POST',
      headers: { 'Content-Type': contentType },
      body,
    },
  );
  if (!res.ok) {
    throw new Error(`Gagal mengunggah file "${params.fileName}" ke folder "${params.folderName}" di Google Drive.`);
  }
  const uploaded = (await res.json()) as DriveFileItem;
  return {
    ...uploaded,
    folderName: params.folderName,
  };
}

