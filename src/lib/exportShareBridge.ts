export interface ExportedDocumentRecord {
  id: string;
  title: string;
  subtitle?: string;
  fileName: string;
  mimeType: string;
  blob: Blob;
  summaryText?: string;
  createdAt: string;
}

type ExportListener = (doc: ExportedDocumentRecord) => void;

const listeners = new Set<ExportListener>();
let recentExports: ExportedDocumentRecord[] = [];

export function subscribeExportedDocuments(listener: ExportListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getRecentExportedDocuments(): ExportedDocumentRecord[] {
  return recentExports;
}

export function publishExportedDocument(params: {
  title: string;
  subtitle?: string;
  fileName: string;
  mimeType: string;
  blob: Blob;
  summaryText?: string;
}): boolean {
  const record: ExportedDocumentRecord = {
    id: `exp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    title: params.title,
    subtitle: params.subtitle,
    fileName: params.fileName,
    mimeType: params.mimeType,
    blob: params.blob,
    summaryText: params.summaryText,
    createdAt: new Date().toISOString(),
  };
  recentExports = [record, ...recentExports].slice(0, 10);
  let handled = false;
  for (const listener of listeners) {
    try {
      listener(record);
      handled = true;
    } catch {
      // ignore listener error so file download never breaks
    }
  }
  return handled;
}

export function formatWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('62')) return digits;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

export function buildWhatsAppShareUrl(phoneRaw: string, message: string): string {
  const phone = formatWhatsAppNumber(phoneRaw);
  const encoded = encodeURIComponent(message);
  return phone ? `https://wa.me/${phone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

export function buildMailtoShareUrl(emailRaw: string, subject: string, body: string): string {
  const to = emailRaw.trim();
  const params = new URLSearchParams({
    subject,
    body,
  });
  return `mailto:${encodeURIComponent(to)}?${params.toString().replace(/\+/g, '%20')}`;
}
