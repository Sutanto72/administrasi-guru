import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  getRecentExportedDocuments,
  subscribeExportedDocuments,
  type ExportedDocumentRecord,
} from '../lib/exportShareBridge';

interface DocumentShareContextValue {
  activeDoc: ExportedDocumentRecord | null;
  recentDocs: ExportedDocumentRecord[];
  isSaveChooserOpen: boolean;
  isModalOpen: boolean;
  isToastVisible: boolean;
  openSaveChooser: (doc?: ExportedDocumentRecord) => void;
  closeSaveChooser: () => void;
  showSavedToast: () => void;
  openShareModal: (doc?: ExportedDocumentRecord) => void;
  closeShareModal: () => void;
  dismissToast: () => void;
}

const DocumentShareContext = createContext<DocumentShareContextValue | null>(null);

export function DocumentShareProvider({ children }: { children: ReactNode }) {
  const [recentDocs, setRecentDocs] = useState<ExportedDocumentRecord[]>(() => getRecentExportedDocuments());
  const [activeDoc, setActiveDoc] = useState<ExportedDocumentRecord | null>(null);
  const [isSaveChooserOpen, setIsSaveChooserOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isToastVisible, setIsToastVisible] = useState(false);

  useEffect(() => {
    return subscribeExportedDocuments((doc) => {
      setRecentDocs(getRecentExportedDocuments());
      setActiveDoc(doc);
      setIsModalOpen(false);
      setIsToastVisible(false);
      setIsSaveChooserOpen(true);
    });
  }, []);

  const openSaveChooser = useCallback((doc?: ExportedDocumentRecord) => {
    if (doc) setActiveDoc(doc);
    setIsModalOpen(false);
    setIsToastVisible(false);
    setIsSaveChooserOpen(true);
  }, []);

  const closeSaveChooser = useCallback(() => {
    setIsSaveChooserOpen(false);
  }, []);

  const showSavedToast = useCallback(() => {
    setIsSaveChooserOpen(false);
    setIsToastVisible(true);
  }, []);

  const openShareModal = useCallback((doc?: ExportedDocumentRecord) => {
    if (doc) {
      setActiveDoc(doc);
    } else if (!activeDoc && recentDocs.length > 0) {
      setActiveDoc(recentDocs[0]);
    }
    setIsSaveChooserOpen(false);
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
        isSaveChooserOpen,
        isModalOpen,
        isToastVisible,
        openSaveChooser,
        closeSaveChooser,
        showSavedToast,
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
