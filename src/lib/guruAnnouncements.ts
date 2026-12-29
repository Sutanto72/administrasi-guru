import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { apiFetch } from './api';
import { SCHOOL_IDENTITY } from './constants';
import { uploadBlobToUserDrive, type DriveUploadResult } from './googleDrive';
import { drawOfficialKopSuratPdf } from './kopSurat';

export type GuruAnnouncementSource =
  | 'waka'
  | 'kepsek_rapat'
  | 'kepanitiaan_ujian'
  | 'osn'
  | 'osis'
  | 'ekskul';

export interface GuruAnnouncement {
  id: string;
  sourceUnit: GuruAnnouncementSource;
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

export const GURU_ANNOUNCEMENT_SOURCES: Array<{
  id: GuruAnnouncementSource;
  label: string;
  shortLabel: string;
  badgeClass: string;
}> = [
  {
    id: 'waka',
    label: 'Wakil Kepala Sekolah',
    shortLabel: 'Waka',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-900',
  },
  {
    id: 'kepsek_rapat',
    label: 'Kepala Sekolah & Rapat',
    shortLabel: 'Kepsek & Rapat',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-900',
  },
  {
    id: 'kepanitiaan_ujian',
    label: 'Kepanitiaan Ujian',
    shortLabel: 'Panitia Ujian',
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-900',
  },
  {
    id: 'osn',
    label: 'Pembinaan OSN',
    shortLabel: 'OSN',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-900',
  },
  {
    id: 'osis',
    label: 'Ruang OSIS',
    shortLabel: 'OSIS',
    badgeClass: 'border-violet-200 bg-violet-50 text-violet-900',
  },
  {
    id: 'ekskul',
    label: 'Ekstrakurikuler',
    shortLabel: 'Ekskul',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  },
];

export function getGuruSourceBadge(sourceUnit: GuruAnnouncementSource): string {
  return (
    GURU_ANNOUNCEMENT_SOURCES.find((s) => s.id === sourceUnit)?.badgeClass ||
    'border-slate-200 bg-slate-50 text-slate-700'
  );
}

export function getGuruSourceLabel(sourceUnit: GuruAnnouncementSource): string {
  return GURU_ANNOUNCEMENT_SOURCES.find((s) => s.id === sourceUnit)?.label || 'Ruang Guru';
}

const READ_IDS_STORAGE_KEY = 'sman2bb_guru_ann_read_ids_v1';
export const GURU_ANN_UPDATED_EVENT = 'sman2bb:guru-announcements-updated';

export function loadReadGuruAnnouncementIds(): Set<string> {
  try {
    const raw = localStorage.getItem(READ_IDS_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.map((id) => String(id))) : new Set();
  } catch {
    return new Set();
  }
}

export function saveReadGuruAnnouncementIds(ids: Set<string>): void {
  try {
    localStorage.setItem(READ_IDS_STORAGE_KEY, JSON.stringify(Array.from(ids).slice(-500)));
  } catch {
    // abaikan jika kuota penyimpanan penuh
  }
}

export function markGuruAnnouncementsRead(idsToMark: string[]): Set<string> {
  const current = loadReadGuruAnnouncementIds();
  idsToMark.forEach((id) => current.add(id));
  saveReadGuruAnnouncementIds(current);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(GURU_ANN_UPDATED_EVENT));
  }
  return current;
}

export function notifyGuruAnnouncementsChanged(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(GURU_ANN_UPDATED_EVENT));
  }
}

export async function fetchGuruAnnouncements(): Promise<GuruAnnouncement[]> {
  const resp = await fetch('/api/guru-announcements');
  if (!resp.ok) return [];
  const json = (await resp.json()) as { data?: GuruAnnouncement[] };
  return Array.isArray(json.data) ? json.data : [];
}

export async function publishGuruAnnouncement(payload: {
  sourceUnit: GuruAnnouncementSource;
  sourceLabel?: string;
  title: string;
  body: string;
  targetTeacherName?: string | null;
  isAuto?: boolean;
  priority?: 'normal' | 'penting';
  linkedRefId?: string | null;
}): Promise<{ data: GuruAnnouncement; message: string }> {
  const res = await apiFetch<{ data: GuruAnnouncement; message: string }>('/api/guru-announcements', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  notifyGuruAnnouncementsChanged();
  return res;
}

export async function deleteGuruAnnouncement(id: string): Promise<{ message: string }> {
  const res = await apiFetch<{ message: string }>(`/api/guru-announcements/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  notifyGuruAnnouncementsChanged();
  return res;
}

export function formatGuruAnnouncementDate(iso: string): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function buildGuruAnnouncementsPdfBlob(
  items: GuruAnnouncement[],
  heading = 'PENGUMUMAN INTERNAL RUANG GURU',
): Blob {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 14, topY: 7, compact: true });
  const pageW = doc.internal.pageSize.getWidth();

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(11, 31, 58);
  doc.text(heading, pageW / 2, afterKopY + 4, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Dicetak: ${formatGuruAnnouncementDate(new Date().toISOString())} · ${items.length} Pengumuman`,
    pageW / 2,
    afterKopY + 9,
    { align: 'center' },
  );

  if (items.length === 1) {
    const item = items[0];
    let y = afterKopY + 18;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(11, 31, 58);
    const titleLines = doc.splitTextToSize(item.title, pageW - 28) as string[];
    doc.text(titleLines, 14, y);
    y += titleLines.length * 5.2 + 2;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(
      `Sumber: ${item.sourceLabel} · Penerbit: ${item.createdByName} · Tanggal: ${formatGuruAnnouncementDate(item.createdAt)}${item.targetTeacherName ? ` · Kepada: ${item.targetTeacherName}` : ''}`,
      14,
      y,
      { maxWidth: pageW - 28 },
    );
    y += 10;

    doc.setDrawColor(203, 213, 225);
    doc.line(14, y - 3, pageW - 14, y - 3);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const bodyLines = doc.splitTextToSize(item.body, pageW - 28) as string[];
    doc.text(bodyLines, 14, y + 3);
  } else {
    autoTable(doc, {
      startY: afterKopY + 14,
      head: [['No', 'Tanggal', 'Sumber Ruang', 'Judul & Isi Pengumuman', 'Penerbit']],
      body: items.length
        ? items.map((item, idx) => [
            idx + 1,
            formatGuruAnnouncementDate(item.createdAt),
            item.sourceLabel,
            `${item.title}${item.targetTeacherName ? `\nKepada: ${item.targetTeacherName}` : ''}\n${item.body}`,
            item.createdByName,
          ])
        : [['-', '-', '-', 'Belum ada pengumuman Ruang Guru.', '-']],
      styles: { fontSize: 7.5, cellPadding: 2.2, overflow: 'linebreak', valign: 'top' },
      headStyles: { fillColor: [11, 31, 58], textColor: 255, fontStyle: 'bold' },
      columnStyles: {
        0: { cellWidth: 9, halign: 'center' },
        1: { cellWidth: 27 },
        2: { cellWidth: 30 },
        3: { cellWidth: 88 },
        4: { cellWidth: 28 },
      },
      margin: { left: 14, right: 14 },
    });
  }

  return doc.output('blob');
}

export async function saveGuruAnnouncementsPdfToDrive(
  blob: Blob,
  fileName: string,
  description: string,
): Promise<DriveUploadResult> {
  return uploadBlobToUserDrive({
    blob,
    fileName,
    mimeType: 'application/pdf',
    category: 'dokumen',
    description: `${description} — ${SCHOOL_IDENTITY.schoolName}`,
  });
}
