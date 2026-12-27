import { SCHOOL_IDENTITY } from './constants';
import { exportDocumentToPdf, exportDocumentToWord } from './exports';
import { uploadBlobToUserDrive, type DriveUploadResult } from './googleDrive';
import type { OsnSubmissionRecord, OsnTopicStat } from './osnStore';

export function formatDurationId(seconds?: number): string {
  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds <= 0) return '-';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  if (mins >= 60) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h} jam ${m} menit`;
  }
  return mins > 0 ? `${mins} menit ${secs} detik` : `${secs} detik`;
}

export function buildAutoEvaluationSummary(params: {
  studentName: string;
  branchName: string;
  score: number;
  kktp: number;
  pgCorrect: number;
  pgTotal: number;
  uraianTotal: number;
  topicStats?: OsnTopicStat[];
  durationUsedSeconds?: number;
}): {
  masteredTopics: string[];
  weakTopics: string[];
  autoEvaluationText: string;
  categoryLabel: 'Sangat Baik' | 'Tuntas' | 'Hampir Tuntas' | 'Perlu Pembinaan Dasar' | 'Menunggu Koreksi Uraian';
} {
  const stats = Array.isArray(params.topicStats) ? params.topicStats : [];
  const masteredTopics = stats.filter((t) => t.percentage >= 75).map((t) => t.topic);
  const weakTopics = stats.filter((t) => t.percentage < 75).map((t) => t.topic);

  if (params.pgTotal <= 0) {
    return {
      masteredTopics,
      weakTopics,
      categoryLabel: 'Menunggu Koreksi Uraian',
      autoEvaluationText:
        `${params.studentName} telah menyelesaikan ${params.uraianTotal} butir soal uraian pada Pembinaan OSN cabang ${params.branchName}` +
        `${params.durationUsedSeconds ? ` dalam waktu ${formatDurationId(params.durationUsedSeconds)}` : ''}. ` +
        `Deskripsi capaian akhir akan diperbarui setelah Guru Pembimbing menyelesaikan koreksi rubrik uraian.`,
    };
  }

  let categoryLabel: 'Sangat Baik' | 'Tuntas' | 'Hampir Tuntas' | 'Perlu Pembinaan Dasar' = 'Perlu Pembinaan Dasar';
  let opening = '';
  let recommendation = '';

  if (params.score >= Math.max(85, params.kktp)) {
    categoryLabel = 'Sangat Baik';
    opening =
      `${params.studentName} menunjukkan penguasaan yang sangat baik pada Pembinaan OSN ${params.branchName} ` +
      `dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, melampaui target ${params.kktp}).`;
    recommendation =
      'Rekomendasi: tingkatkan ke latihan soal OSN tingkat Kabupaten/Provinsi dengan tingkat kesulitan tinggi dan pembatasan waktu ketat.';
  } else if (params.score >= params.kktp) {
    categoryLabel = 'Tuntas';
    opening =
      `${params.studentName} telah mencapai target Pembinaan OSN ${params.branchName} ` +
      `dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, target ${params.kktp}).`;
    recommendation =
      'Rekomendasi: pertahankan konsistensi latihan soal bertingkat sedang–sulit dan perdalam pembahasan pada materi yang masih keliru.';
  } else if (params.score >= Math.max(0, params.kktp - 15)) {
    categoryLabel = 'Hampir Tuntas';
    opening =
      `${params.studentName} hampir mencapai target Pembinaan OSN ${params.branchName} ` +
      `dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, target ${params.kktp}).`;
    recommendation =
      'Rekomendasi: ulangi konsep inti pada topik yang masih lemah dan kerjakan kembali paket latihan serupa bersama pembimbing.';
  } else {
    categoryLabel = 'Perlu Pembinaan Dasar';
    opening =
      `${params.studentName} masih memerlukan penguatan konsep dasar pada Pembinaan OSN ${params.branchName} ` +
      `dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, target ${params.kktp}).`;
    recommendation =
      'Rekomendasi: fokuskan pendampingan pada materi fondasi melalui video/link materi dari pembimbing sebelum lanjut ke soal bertipe olimpiade.';
  }

  const strengthText =
    masteredTopics.length > 0
      ? `Topik yang sudah dikuasai dengan baik: ${masteredTopics.join(', ')}.`
      : '';
  const weaknessText =
    weakTopics.length > 0
      ? `Topik yang perlu diperdalam kembali: ${weakTopics.join(', ')}.`
      : '';
  const uraianNote =
    params.uraianTotal > 0
      ? `Terdapat ${params.uraianTotal} soal uraian yang menunggu penilaian manual pembimbing.`
      : '';

  const autoEvaluationText = [opening, strengthText, weaknessText, uraianNote, recommendation]
    .filter(Boolean)
    .join(' ');

  return { masteredTopics, weakTopics, autoEvaluationText, categoryLabel };
}

export function formatOsnEvaluationReportText(record: OsnSubmissionRecord): string {
  const lines: string[] = [
    `LAPORAN EVALUASI HASIL PEMBINAAN OSN`,
    `${SCHOOL_IDENTITY.schoolName}`,
    `==================================================`,
    ``,
    `Nama Peserta      : ${record.studentName}`,
    `NISN / No Peserta : ${record.examNumber || '-'}`,
    `Kelas Asal        : ${record.className || '-'}`,
    `Cabang OSN        : ${record.branchName}`,
    `Paket Soal        : ${record.packetTitle}`,
    `Pembimbing        : ${record.issuedByName || record.publishedByName || '-'}`,
    `Waktu Kirim       : ${new Date(record.submittedAt).toLocaleString('id-ID')}`,
    `Durasi Pengerjaan : ${formatDurationId(record.durationUsedSeconds)}`,
    ``,
    `RINGKASAN SKOR`,
    `- Pilihan Ganda   : ${record.pgTotal > 0 ? `${record.pgCorrect}/${record.pgTotal} benar (Skor: ${record.score})` : 'Tidak ada PG'}`,
    `- Soal Uraian     : ${record.uraianTotal} butir`,
    `- Target Nilai    : ${record.kktp}`,
    `- Status Capaian  : ${record.pgTotal > 0 ? record.status : 'Menunggu Koreksi Pembina'}`,
    `- Status Evaluasi : ${record.evaluationStatus || 'Evaluasi Otomatis'}`,
    ``,
    `DESKRIPSI EVALUASI OTOMATIS`,
    record.autoEvaluationText ||
      buildAutoEvaluationSummary({
        studentName: record.studentName,
        branchName: record.branchName,
        score: record.score,
        kktp: record.kktp,
        pgCorrect: record.pgCorrect,
        pgTotal: record.pgTotal,
        uraianTotal: record.uraianTotal,
        topicStats: record.topicStats,
        durationUsedSeconds: record.durationUsedSeconds,
      }).autoEvaluationText,
  ];

  if (record.topicStats && record.topicStats.length > 0) {
    lines.push('', 'CAPAIAN PER TOPIK / MATERI');
    for (const t of record.topicStats) {
      lines.push(`- ${t.topic}: ${t.correct}/${t.total} benar (${t.percentage}%)`);
    }
  }

  if (record.pembinaNote && record.pembinaNote.trim()) {
    lines.push('', 'CATATAN & TINDAK LANJUT PEMBIMBING', record.pembinaNote.trim());
  }

  return lines.join('\n');
}

export async function exportOsnEvaluationToWord(record: OsnSubmissionRecord): Promise<void> {
  const title = `Evaluasi OSN ${record.branchName} - ${record.studentName}`;
  const subtitle = `${SCHOOL_IDENTITY.schoolName} · Pembinaan OSN`;
  await exportDocumentToWord(title, subtitle, formatOsnEvaluationReportText(record));
}

export function exportOsnEvaluationToPdf(record: OsnSubmissionRecord): void {
  const title = `Evaluasi OSN ${record.branchName} - ${record.studentName}`;
  const subtitle = `${SCHOOL_IDENTITY.schoolName} · Pembinaan OSN`;
  exportDocumentToPdf(title, subtitle, formatOsnEvaluationReportText(record));
}

export async function saveOsnEvaluationToDrive(record: OsnSubmissionRecord): Promise<DriveUploadResult> {
  const content = formatOsnEvaluationReportText(record);
  const safeName = `${record.branchName}_${record.studentName}`
    .replace(/[^A-Za-z0-9_-]+/g, '_')
    .slice(0, 60);
  const fileName = `Evaluasi_OSN_${safeName}_${new Date().toISOString().slice(0, 10)}.txt`;
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  return uploadBlobToUserDrive({
    blob,
    fileName,
    mimeType: 'text/plain;charset=utf-8',
    category: 'dokumen',
    description: `Laporan Evaluasi Pembinaan OSN ${record.branchName} — ${record.studentName}`,
    makeAnyoneReadable: false,
  });
}

export async function saveOsnPacketTextToDrive(params: {
  branchName: string;
  title: string;
  content: string;
  suffix?: string;
}): Promise<DriveUploadResult> {
  const safeBranch = params.branchName.replace(/[^A-Za-z0-9_-]+/g, '_');
  const suffix = params.suffix ? `_${params.suffix}` : '';
  const fileName = `OSN_${safeBranch}${suffix}_${new Date().toISOString().slice(0, 10)}.txt`;
  const blob = new Blob([params.content], { type: 'text/plain;charset=utf-8' });
  return uploadBlobToUserDrive({
    blob,
    fileName,
    mimeType: 'text/plain;charset=utf-8',
    category: 'dokumen',
    description: params.title,
    makeAnyoneReadable: false,
  });
}

export function downloadTextFileToDevice(fileName: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
