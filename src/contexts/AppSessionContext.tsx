import { createContext, useContext, type ReactNode } from 'react';
import type { AuthUser } from '../types/app';

interface AppSessionContextValue {
  user: AuthUser | null;
  dbConnected: boolean;
  openLogin: () => void;
  openSetup: () => void;
}

const AppSessionContext = createContext<AppSessionContextValue>({
  user: null,
  dbConnected: false,
  openLogin: () => {},
  openSetup: () => {},
});

export function AppSessionProvider({
  value,
  children,
}: {
  value: AppSessionContextValue;
  children: ReactNode;
}) {
  return <AppSessionContext.Provider value={value}>{children}</AppSessionContext.Provider>;
}

export function useAppSession(): AppSessionContextValue {
  return useContext(AppSessionContext);
}
