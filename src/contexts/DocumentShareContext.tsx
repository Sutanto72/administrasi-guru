import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  getRecentExportedDocuments,
  subscribeExportedDocuments,
  type ExportedDocumentRecord,
} from '../lib/exportShareBridge';

interface DocumentShareContextValue {
  activeDoc: ExportedDocumentRecord | null;
  recentDocs: ExportedDocumentRecord[];
  isModalOpen: boolean;
  isToastVisible: boolean;
  openShareModal: (doc?: ExportedDocumentRecord) => void;
  closeShareModal: () => void;
  dismissToast: () => void;
}

const DocumentShareContext = createContext<DocumentShareContextValue | null>(null);

export function DocumentShareProvider({ children }: { children: ReactNode }) {
  const [recentDocs, setRecentDocs] = useState<ExportedDocumentRecord[]>(() => getRecentExportedDocuments());
  const [activeDoc, setActiveDoc] = useState<ExportedDocumentRecord | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isToastVisible, setIsToastVisible] = useState(false);

  useEffect(() => {
    return subscribeExportedDocuments((doc) => {
      setRecentDocs(getRecentExportedDocuments());
      setActiveDoc(doc);
      setIsToastVisible(true);
    });
  }, []);

  const openShareModal = useCallback((doc?: ExportedDocumentRecord) => {
    if (doc) {
      setActiveDoc(doc);
    } else if (!activeDoc && recentDocs.length > 0) {
      setActiveDoc(recentDocs[0]);
    }
    setIsModalOpen(true);
    setIsToastVisible(false);
  }, [activeDoc, recentDocs]);

  const closeShareModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const dismissToast = useCallback(() => {
    setIsToastVisible(false);
  }, []);

  return (
    <DocumentShareContext.Provider
      value={{
        activeDoc,
        recentDocs,
        isModalOpen,
        isToastVisible,
        openShareModal,
        closeShareModal,
        dismissToast,
      }}
    >
      {children}
    </DocumentShareContext.Provider>
  );
}

export function useDocumentShare(): DocumentShareContextValue {
  const ctx = useContext(DocumentShareContext);
  if (!ctx) {
    throw new Error('useDocumentShare harus digunakan di dalam DocumentShareProvider.');
  }
  return ctx;
}
