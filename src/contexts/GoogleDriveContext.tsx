import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  clearDriveTokenInMemory,
  connectGoogleDrive,
  disconnectGoogleDrive,
  getDriveAccessToken,
  initGoogleDriveAuth,
  loadDriveUserHint,
  saveDriveUserHint,
} from '../lib/googleDrive';

type DrivePromptPref = 'unset' | 'later' | 'connected';

type GoogleDriveContextValue = {
  isConnected: boolean;
  isChecking: boolean;
  isConnecting: boolean;
  userEmail: string | null;
  userName: string | null;
  userPhoto: string | null;
  rememberedEmail: string | null;
  rememberedName: string | null;
  hasRememberedAccount: boolean;
  promptPref: DrivePromptPref;
  chooseConnectLater: () => void;
  autoSaveEnabled: boolean;
  setAutoSaveEnabled: (value: boolean) => void;
  authNotice: string | null;
  clearNotice: () => void;
  connect: (options?: { silent?: boolean; forceAccountSelect?: boolean }) => Promise<boolean>;
  switchAccount: () => Promise<boolean>;
  disconnect: () => Promise<void>;
  getToken: () => string | null;
  markUnauthorized: (msg?: string) => void;
};

const AUTO_SAVE_PREF_KEY = 'sman2bb_drive_autosave_pref';
const DRIVE_PROMPT_PREF_KEY = 'sman2bb_drive_prompt_pref_v1';

function loadDrivePromptPref(hasHint: boolean): DrivePromptPref {
  try {
    const saved = window.localStorage.getItem(DRIVE_PROMPT_PREF_KEY);
    if (saved === 'later' || saved === 'connected' || saved === 'unset') {
      return hasHint ? 'connected' : saved;
    }
  } catch {
    // ignore storage errors
  }
  return hasHint ? 'connected' : 'unset';
}

function saveDrivePromptPref(pref: DrivePromptPref): void {
  try {
    window.localStorage.setItem(DRIVE_PROMPT_PREF_KEY, pref);
  } catch {
    // ignore storage errors
  }
}

const GoogleDriveContext = createContext<GoogleDriveContextValue | null>(null);

export function GoogleDriveProvider({ children }: { children: ReactNode }) {
  const [initialHint] = useState(() => loadDriveUserHint());
  const [isChecking, setIsChecking] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [rememberedEmail, setRememberedEmail] = useState<string | null>(initialHint?.email || null);
  const [rememberedName, setRememberedName] = useState<string | null>(initialHint?.displayName || null);
  const [promptPref, setPromptPref] = useState<DrivePromptPref>(() =>
    loadDrivePromptPref(Boolean(initialHint?.email)),
  );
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
        if (user.email) {
          setRememberedEmail(user.email);
          setRememberedName(user.displayName || null);
          saveDriveUserHint({
            email: user.email,
            displayName: user.displayName || null,
            photoURL: user.photoURL || null,
          });
        }
        setPromptPref('connected');
        saveDrivePromptPref('connected');
        setIsChecking(false);
      },
      () => {
        const hint = loadDriveUserHint();
        setIsConnected(false);
        setUserEmail(null);
        setUserName(null);
        setUserPhoto(null);
        setRememberedEmail(hint?.email || null);
        setRememberedName(hint?.displayName || null);
        if (hint?.email) {
          setPromptPref('connected');
        }
        setIsChecking(false);
      },
    );
    return unsubscribe;
  }, []);

  const chooseConnectLater = useCallback(() => {
    setPromptPref('later');
    saveDrivePromptPref('later');
    setAuthNotice(null);
  }, []);

  const setAutoSaveEnabled = useCallback((value: boolean) => {
    setAutoSaveEnabledState(value);
    try {
      window.localStorage.setItem(AUTO_SAVE_PREF_KEY, String(value));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const connect = useCallback(
    async (options?: { silent?: boolean; forceAccountSelect?: boolean }): Promise<boolean> => {
      setIsConnecting(true);
      if (!options?.silent) {
        setAuthNotice(null);
      }
      try {
        const { user } = await connectGoogleDrive({
          loginHint: options?.forceAccountSelect ? null : rememberedEmail,
          forceAccountSelect: options?.forceAccountSelect,
        });
        setIsConnected(true);
        setUserEmail(user.email);
        setUserName(user.displayName);
        setUserPhoto(user.photoURL);
        if (user.email) {
          setRememberedEmail(user.email);
          setRememberedName(user.displayName || null);
        }
        setPromptPref('connected');
        saveDrivePromptPref('connected');
        return true;
      } catch (err) {
        if (!options?.silent) {
          const msg =
            err instanceof Error
              ? err.message
              : 'Koneksi Google Drive dibatalkan atau pop-up diblokir. Izinkan pop-up lalu coba kembali.';
          const lower = msg.toLowerCase();
          const host = typeof window !== 'undefined' ? window.location.hostname : '';
          if (lower.includes('unauthorized-domain')) {
            setAuthNotice(
              `Domain "${host}" belum didaftarkan di Firebase Authentication → Authorized domains. Tambahkan domain tersebut di Firebase Console lalu coba hubungkan kembali.`,
            );
          } else if (lower.includes('popup') || lower.includes('cancel')) {
            setAuthNotice(
              'Login Google dibatalkan atau pop-up diblokir browser. Silakan izinkan pop-up dan coba lagi.',
            );
          } else {
            setAuthNotice(msg);
          }
        }
        return false;
      } finally {
        setIsConnecting(false);
      }
    },
    [rememberedEmail],
  );

  const switchAccount = useCallback(async (): Promise<boolean> => {
    return connect({ forceAccountSelect: true });
  }, [connect]);

  const disconnect = useCallback(async () => {
    try {
      await disconnectGoogleDrive();
    } finally {
      setIsConnected(false);
      setUserEmail(null);
      setUserName(null);
      setUserPhoto(null);
      setRememberedEmail(null);
      setRememberedName(null);
      setPromptPref('later');
      saveDrivePromptPref('later');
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
        userEmail,
        userName,
        userPhoto,
        rememberedEmail,
        rememberedName,
        hasRememberedAccount: Boolean(rememberedEmail),
        promptPref,
        chooseConnectLater,
        autoSaveEnabled,
        setAutoSaveEnabled,
        authNotice,
        clearNotice,
        connect,
        switchAccount,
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
