import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  clearDriveTokenInMemory,
  connectGoogleDrive,
  disconnectGoogleDrive,
  getDriveAccessToken,
  getDriveTokenTtl,
  hasRememberedDrive,
  initGoogleDriveAuth,
} from '../lib/googleDrive';

type GoogleDriveContextValue = {
  isConnected: boolean;
  isChecking: boolean;
  isConnecting: boolean;
  needsReconnect: boolean;
  userEmail: string | null;
  userName: string | null;
  userPhoto: string | null;
  autoSaveEnabled: boolean;
  setAutoSaveEnabled: (value: boolean) => void;
  authNotice: string | null;
  clearNotice: () => void;
  connect: (options?: { silent?: boolean }) => Promise<boolean>;
  disconnect: () => Promise<void>;
  getToken: () => string | null;
  markUnauthorized: (msg?: string) => void;
};

const AUTO_SAVE_PREF_KEY = 'sman2bb_drive_autosave_pref';

const GoogleDriveContext = createContext<GoogleDriveContextValue | null>(null);

export function GoogleDriveProvider({ children }: { children: ReactNode }) {
  const [isChecking, setIsChecking] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [autoSaveEnabled, setAutoSaveEnabledState] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(AUTO_SAVE_PREF_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const unsubscribe = initGoogleDriveAuth(
      (user) => {
        setIsConnected(true);
        setUserEmail(user.email);
        setUserName(user.displayName);
        setUserPhoto(user.photoURL);
        setIsChecking(false);
      },
      () => {
        setIsConnected(false);
        setUserEmail(null);
        setUserName(null);
        setUserPhoto(null);
        setIsChecking(false);
      },
    );
    return unsubscribe;
  }, []);

  // Tandai terputus tepat saat izin Google habis, supaya tombol sambung ulang muncul.
  useEffect(() => {
    if (!isConnected) return;
    const timer = window.setTimeout(() => {
      clearDriveTokenInMemory();
      setIsConnected(false);
    }, getDriveTokenTtl() || 55 * 60 * 1000);
    return () => window.clearTimeout(timer);
  }, [isConnected]);

  const setAutoSaveEnabled = useCallback((value: boolean) => {
    setAutoSaveEnabledState(value);
    try {
      window.localStorage.setItem(AUTO_SAVE_PREF_KEY, String(value));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const connect = useCallback(async (options?: { silent?: boolean }): Promise<boolean> => {
    setIsConnecting(true);
    if (!options?.silent) {
      setAuthNotice(null);
    }
    try {
      const { user } = await connectGoogleDrive();
      setIsConnected(true);
      setUserEmail(user.email);
      setUserName(user.displayName);
      setUserPhoto(user.photoURL);
      return true;
    } catch (err) {
      if (!options?.silent) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Koneksi Google Drive dibatalkan atau pop-up diblokir. Izinkan pop-up lalu coba kembali.';
        setAuthNotice(
          msg.includes('auth/unauthorized-domain')
            ? `Alamat ${window.location.hostname} belum diizinkan untuk login Google. Admin sekolah perlu menambahkannya di Firebase Console > Authentication > Settings > Authorized domains.`
            : msg.toLowerCase().includes('popup') || msg.toLowerCase().includes('cancel')
            ? 'Login Google dibatalkan atau pop-up diblokir browser. Silakan izinkan pop-up dan coba lagi.'
            : msg,
        );
      }
      return false;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(async () => {
    try {
      await disconnectGoogleDrive();
    } finally {
      setIsConnected(false);
      setUserEmail(null);
      setUserName(null);
      setUserPhoto(null);
      setAuthNotice(null);
    }
  }, []);

  const markUnauthorized = useCallback((msg?: string) => {
    clearDriveTokenInMemory();
    setIsConnected(false);
    setAuthNotice(
      msg || 'Sesi izin Google Drive Anda telah berakhir. Silakan hubungkan kembali akun Google Anda.',
    );
  }, []);

  const clearNotice = useCallback(() => setAuthNotice(null), []);

  return (
    <GoogleDriveContext.Provider
      value={{
        isConnected,
        isChecking,
        isConnecting,
        needsReconnect: !isChecking && !isConnected && hasRememberedDrive(),
        userEmail,
        userName,
        userPhoto,
        autoSaveEnabled,
        setAutoSaveEnabled,
        authNotice,
        clearNotice,
        connect,
        disconnect,
        getToken: getDriveAccessToken,
        markUnauthorized,
      }}
    >
      {children}
    </GoogleDriveContext.Provider>
  );
}

export function useGoogleDrive(): GoogleDriveContextValue {
  const ctx = useContext(GoogleDriveContext);
  if (!ctx) {
    throw new Error('useGoogleDrive harus digunakan di dalam GoogleDriveProvider.');
  }
  return ctx;
}
