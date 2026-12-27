import { apiFetch } from './api';
import { SCHOOL_IDENTITY } from './constants';
import { uploadBlobToUserDrive, type DriveUploadResult } from './googleDrive';
import { detectMediaProvider, type MediaProvider } from './mediaLinks';

export type OsisReportCategory = 'video' | 'materi' | 'foto';
export type OsisReportStatus = 'Menunggu Tinjauan' | 'Diterima' | 'Perlu Perbaikan';
export type ActivityReportUnit = 'OSIS' | 'UKS' | 'PMR' | 'Rohis' | 'Pramuka';

export interface OsisActivityReport {
  id: string;
  unit?: ActivityReportUnit;
  studentName: string;
  className: string;
  roleOrSection: string;
  activityTitle: string;
  activityDate: string;
  category: OsisReportCategory;
  url: string;
  provider: MediaProvider;
  embedUrl?: string;
  notes?: string;
  status: OsisReportStatus;
  pembinaNote?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  submittedAt: string;
  source?: 'server' | 'local';
}

export const OSIS_CATEGORY_LABELS: Record<OsisReportCategory, string> = {
  video: 'Video Dokumentasi',
  materi: 'Materi / Dokumen Kegiatan',
  foto: 'Album Foto / Publikasi',
};

const LOCAL_REPORTS_KEY = 'sman2bb_osis_activity_reports_v1';

export function loadLocalOsisReports(unit?: ActivityReportUnit): OsisActivityReport[] {
  try {
    const raw = localStorage.getItem(LOCAL_REPORTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed) ? (parsed as OsisActivityReport[]) : [];
    if (!unit) return list;
    return list.filter((item) => (item.unit || 'OSIS') === unit);
  } catch {
    return [];
  }
}

export function saveLocalOsisReport(report: OsisActivityReport): void {
  const existing = loadLocalOsisReports().filter((item) => item.id !== report.id);
  try {
    localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify([report, ...existing].slice(0, 150)));
  } catch {
    // ignore storage quota errors
  }
}

export function removeLocalOsisReport(id: string): void {
  const next = loadLocalOsisReports().filter((item) => item.id !== id);
  try {
    localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export async function submitOsisActivityReport(payload: {
  unit?: ActivityReportUnit;
  studentName: string;
  className: string;
  roleOrSection: string;
  activityTitle: string;
  activityDate: string;
  category: OsisReportCategory;
  url: string;
  notes?: string;
}): Promise<{ data: OsisActivityReport; source: 'server' | 'local'; message: string }> {
  const detected = detectMediaProvider(payload.url);
  if (!detected.safeUrl) {
    throw new Error('Format link tidak valid. Pastikan alamat diawali https:// atau http://.');
  }

  const unit: ActivityReportUnit = payload.unit || 'OSIS';
  const targetLabel = unit === 'OSIS' ? 'Ruang OSIS' : `Ekstrakurikuler ${unit}`;

  try {
    const res = await apiFetch<{ data: OsisActivityReport; message: string }>('/api/osis/reports', {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        unit,
        url: detected.safeUrl,
      }),
    });
    const record: OsisActivityReport = { ...res.data, unit: res.data.unit || unit, source: 'server' };
    saveLocalOsisReport(record);
    return {
      data: record,
      source: 'server',
      message: res.message || `Laporan "${record.activityTitle}" berhasil dikirim ke Ruang Guru (${targetLabel}).`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    const localRecord: OsisActivityReport = {
      id: `${unit.toLowerCase()}-local-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      unit,
      studentName: payload.studentName.trim(),
      className: payload.className.trim(),
      roleOrSection: payload.roleOrSection.trim() || (unit === 'OSIS' ? 'Pengurus / Anggota OSIS' : `Anggota ${unit}`),
      activityTitle: payload.activityTitle.trim(),
      activityDate: payload.activityDate,
      category: payload.category,
      url: detected.safeUrl,
      provider: detected.provider,
      embedUrl: detected.embedUrl || undefined,
      notes: payload.notes?.trim() || undefined,
      status: 'Menunggu Tinjauan',
      submittedAt: new Date().toISOString(),
      source: 'local',
    };
    saveLocalOsisReport(localRecord);
    return {
      data: localRecord,
      source: 'local',
      message: msg
        ? `Arsip tersimpan di perangkat ini (${msg}). Pastikan koneksi internet aktif lalu kirim ulang agar masuk ke Ruang Guru (${targetLabel}).`
        : `Arsip tersimpan di perangkat ini. Hubungkan internet agar laporan terkirim ke Ruang Guru (${targetLabel}).`,
    };
  }
}

export async function fetchOsisActivityReports(unit?: ActivityReportUnit): Promise<OsisActivityReport[]> {
  const qs = unit ? `?unit=${encodeURIComponent(unit)}` : '';
  const res = await apiFetch<{ data: OsisActivityReport[] }>(`/api/osis/reports${qs}`);
  return (res.data || []).map((r) => ({ ...r, unit: r.unit || 'OSIS', source: 'server' }));
}

export async function updateOsisActivityReportStatus(
  id: string,
  status: OsisReportStatus,
  pembinaNote: string,
): Promise<{ data: OsisActivityReport; message: string }> {
  const res = await apiFetch<{ data: OsisActivityReport; message: string }>(
    `/api/osis/reports/${encodeURIComponent(id)}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status, pembinaNote }),
    },
  );
  return res;
}

export async function deleteOsisActivityReport(id: string): Promise<string> {
  const res = await apiFetch<{ message: string }>(`/api/osis/reports/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  return res.message || 'Laporan kegiatan OSIS berhasil dihapus.';
}

export function buildOsisReportPlainText(report: OsisActivityReport): string {
  const unit = report.unit || 'OSIS';
  const unitHeader = unit === 'OSIS' ? 'OSIS' : `EKSTRAKURIKULER ${unit.toUpperCase()}`;
  const lines = [
    `LAPORAN KEGIATAN ${unitHeader} — ${SCHOOL_IDENTITY.schoolName}`,
    SCHOOL_IDENTITY.location,
    '====================================================',
    `Unit / Bidang    : ${unit === 'OSIS' ? 'OSIS' : `Ekstrakurikuler ${unit}`}`,
    `Judul Kegiatan   : ${report.activityTitle}`,
    `Jenis Dokumen    : ${OSIS_CATEGORY_LABELS[report.category]}`,
    `Tanggal Kegiatan : ${report.activityDate}`,
    `Pelapor          : ${report.studentName} (${report.className})`,
    `Jabatan / Seksi  : ${report.roleOrSection}`,
    `Tautan           : ${report.url}`,
    `Catatan Siswa    : ${report.notes || '-'}`,
    `Status Tinjauan  : ${report.status}`,
  ];
  if (report.pembinaNote) {
    lines.push(`Catatan Pembina  : ${report.pembinaNote}`);
  }
  if (report.reviewedByName) {
    lines.push(`Ditinjau Oleh    : ${report.reviewedByName}`);
  }
  lines.push(`Waktu Kirim      : ${new Date(report.submittedAt).toLocaleString('id-ID')}`);
  return lines.join('\n');
}

export function buildOsisRecapPlainText(reports: OsisActivityReport[], unit?: ActivityReportUnit): string {
  const activeUnit = unit || 'OSIS';
  const unitHeader = activeUnit === 'OSIS' ? 'OSIS' : `EKSTRAKURIKULER ${activeUnit.toUpperCase()}`;
  const header = [
    `REKAP LAPORAN KEGIATAN ${unitHeader} — ${SCHOOL_IDENTITY.schoolName}`,
    SCHOOL_IDENTITY.location,
    `Total Laporan: ${reports.length}`,
    `Tanggal Ekspor: ${new Date().toLocaleString('id-ID')}`,
    '====================================================',
  ].join('\n');
  if (reports.length === 0) return `${header}\n\nBelum ada laporan kegiatan.`;
  return `${header}\n\n${reports.map((r, i) => `--- #${i + 1} ---\n${buildOsisReportPlainText(r)}`).join('\n\n')}`;
}

export function slugifyFilename(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 48) || 'laporan_kegiatan'
  );
}

export async function saveOsisReportToDrive(report: OsisActivityReport): Promise<DriveUploadResult> {
  const unit = report.unit || 'OSIS';
  const content = buildOsisReportPlainText(report);
  const stamp = new Date().toISOString().slice(0, 10);
  return uploadBlobToUserDrive({
    blob: new Blob([content], { type: 'text/plain;charset=utf-8' }),
    fileName: `laporan_${unit.toLowerCase()}_${slugifyFilename(report.activityTitle)}_${stamp}.txt`,
    mimeType: 'text/plain',
    category: 'dokumen',
    description: `Laporan Kegiatan ${unit} — ${report.activityTitle} (${report.studentName}, ${report.className})`,
  });
}

export async function saveOsisRecapToDrive(
  reports: OsisActivityReport[],
  unit?: ActivityReportUnit,
): Promise<DriveUploadResult> {
  const activeUnit = unit || 'OSIS';
  const content = buildOsisRecapPlainText(reports, activeUnit);
  const stamp = new Date().toISOString().slice(0, 10);
  return uploadBlobToUserDrive({
    blob: new Blob([content], { type: 'text/plain;charset=utf-8' }),
    fileName: `rekap_laporan_${activeUnit.toLowerCase()}_${stamp}.txt`,
    mimeType: 'text/plain',
    category: 'dokumen',
    description: `Rekap ${reports.length} Laporan Kegiatan ${activeUnit} — ${SCHOOL_IDENTITY.schoolName}`,
  });
}
