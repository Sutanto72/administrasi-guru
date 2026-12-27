import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  CloudUpload,
  Download,
  FileText,
  Loader2,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { isDriveUnauthorizedError } from '../../lib/googleDrive';
import {
  buildAutoEvaluationSummary,
  downloadTextFileToDevice,
  exportOsnEvaluationToPdf,
  exportOsnEvaluationToWord,
  formatDurationId,
  formatOsnEvaluationReportText,
  saveOsnEvaluationToDrive,
} from '../../lib/osnEvaluation';
import type { OsnSubmissionRecord } from '../../lib/osnStore';
import { GoogleDriveButton } from '../ui/GoogleDriveButton';
import { NoticeBanner } from '../ui/NoticeBanner';

interface OsnEvaluationCardProps {
  record: OsnSubmissionRecord;
  compact?: boolean;
}

export function OsnEvaluationCard({ record, compact = false }: OsnEvaluationCardProps) {
  const { isConnected: isDriveConnected, userEmail: driveEmail, markUnauthorized } = useGoogleDrive();
  const [savingDrive, setSavingDrive] = useState(false);
  const [driveNotice, setDriveNotice] = useState<{
    variant: 'success' | 'error' | 'info';
    message: string;
    link?: string;
  } | null>(null);

  const computed = buildAutoEvaluationSummary({
    studentName: record.studentName,
    branchName: record.branchName,
    score: record.score,
    kktp: record.kktp,
    pgCorrect: record.pgCorrect,
    pgTotal: record.pgTotal,
    uraianTotal: record.uraianTotal,
    topicStats: record.topicStats,
    durationUsedSeconds: record.durationUsedSeconds,
  });

  const descriptionText = record.autoEvaluationText?.trim() || computed.autoEvaluationText;
  const masteredTopics =
    record.masteredTopics && record.masteredTopics.length > 0
      ? record.masteredTopics
      : computed.masteredTopics;
  const weakTopics =
    record.weakTopics && record.weakTopics.length > 0
      ? record.weakTopics
      : computed.weakTopics;
  const passed = record.pgTotal > 0 && record.score >= record.kktp;

  async function handleSaveToDrive() {
    setSavingDrive(true);
    setDriveNotice(null);
    try {
      const uploaded = await saveOsnEvaluationToDrive(record);
      setDriveNotice({
        variant: 'success',
        message: `Laporan evaluasi tersimpan di Google Drive Anda (${driveEmail || 'akun terhubung'}) folder "${uploaded.folderName}".`,
        link: uploaded.webViewLink,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setDriveNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan laporan evaluasi ke Google Drive.',
      });
    } finally {
      setSavingDrive(false);
    }
  }

  function handleDownloadTxt() {
    const safeName = `${record.branchName}_${record.studentName}`
      .replace(/[^A-Za-z0-9_-]+/g, '_')
      .slice(0, 50);
    downloadTextFileToDevice(
      `Evaluasi_OSN_${safeName}.txt`,
      formatOsnEvaluationReportText(record),
    );
  }

  return (
    <div className={`rounded-xl border border-slate-200 bg-white ${compact ? 'p-4' : 'p-5'} space-y-4`}>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-navy-900 px-2 py-0.5 text-[10px] font-bold text-white">
              <Sparkles className="h-3 w-3 text-gold-500" />
              <span>Evaluasi Hasil Tes</span>
            </span>
            <span className="rounded bg-cyan-50 px-2 py-0.5 text-[10px] font-bold text-cyan-800">
              OSN {record.branchName}
            </span>
            <span
              className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                record.evaluationStatus === 'Sudah Dievaluasi Pembina'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              {record.evaluationStatus || 'Evaluasi Otomatis'}
            </span>
          </div>
          <h4 className="text-sm font-bold text-navy-900 sm:text-base">{record.packetTitle}</h4>
          <p className="text-xs text-slate-600">
            Peserta: <strong>{record.studentName}</strong>
            {record.examNumber ? ` (${record.examNumber})` : ''} · Kelas {record.className || '-'} · Pembimbing:{' '}
            <strong>{record.issuedByName || record.publishedByName || '-'}</strong>
          </p>
          <p className="text-[11px] text-slate-500">
            Dikirim: {new Date(record.submittedAt).toLocaleString('id-ID')} · Durasi:{' '}
            {formatDurationId(record.durationUsedSeconds)}
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-right">
          <p className="text-[10px] font-semibold uppercase text-slate-500">Skor PG</p>
          <p className={`font-mono text-2xl font-extrabold tabular-nums ${passed ? 'text-emerald-700' : 'text-amber-700'}`}>
            {record.pgTotal > 0 ? record.score : '-'}
          </p>
          <p className="text-[11px] font-semibold text-slate-600">
            {record.pgTotal > 0 ? `${record.pgCorrect}/${record.pgTotal} benar · Target ${record.kktp}` : 'Uraian'}
          </p>
        </div>
      </div>

      {/* Deskripsi Hasil Tes Otomatis */}
      <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3.5 space-y-1.5">
        <p className="flex items-center gap-1.5 text-xs font-bold text-sky-950">
          <TrendingUp className="h-3.5 w-3.5 text-sky-700" />
          <span>Deskripsi Evaluasi Otomatis ({computed.categoryLabel})</span>
        </p>
        <p className="text-xs leading-relaxed text-slate-800 whitespace-pre-wrap">{descriptionText}</p>
      </div>

      {/* Capaian per Topik */}
      {record.topicStats && record.topicStats.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-bold text-navy-900">Analisis Penguasaan per Topik</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {record.topicStats.map((stat) => (
              <div key={stat.topic} className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-navy-900 truncate">{stat.topic}</span>
                  <span
                    className={`shrink-0 font-mono text-[11px] font-bold tabular-nums ${
                      stat.percentage >= 75 ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {stat.correct}/{stat.total} ({stat.percentage}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${stat.percentage >= 75 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                    style={{ width: `${Math.min(100, Math.max(0, stat.percentage))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          {(masteredTopics.length > 0 || weakTopics.length > 0) && (
            <div className="grid gap-2 sm:grid-cols-2 text-[11px]">
              <div className="rounded-md border border-emerald-200 bg-emerald-50/60 px-3 py-2 text-emerald-950">
                <strong>Kuat (≥75%):</strong> {masteredTopics.length > 0 ? masteredTopics.join(', ') : '-'}
              </div>
              <div className="rounded-md border border-amber-200 bg-amber-50/60 px-3 py-2 text-amber-950">
                <strong>Perlu Pendalaman (&lt;75%):</strong> {weakTopics.length > 0 ? weakTopics.join(', ') : '-'}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Catatan Pembimbing */}
      {record.pembinaNote && record.pembinaNote.trim() && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-1">
          <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-950">
            <ClipboardCheck className="h-3.5 w-3.5 text-emerald-700" />
            <span>Catatan &amp; Arahan Pembimbing</span>
          </p>
          <p className="text-xs leading-relaxed text-emerald-950 whitespace-pre-wrap">{record.pembinaNote}</p>
        </div>
      )}

      {driveNotice && (
        <div className="space-y-1.5">
          <NoticeBanner variant={driveNotice.variant} message={driveNotice.message} />
          {driveNotice.link && (
            <a
              href={driveNotice.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 underline"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Buka File di Google Drive Saya</span>
            </a>
          )}
        </div>
      )}

      {/* Simpan ke HP / Perangkat atau Google Drive masing-masing */}
      <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
        <button
          type="button"
          onClick={() => void exportOsnEvaluationToWord(record)}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Unduh Word (HP)</span>
        </button>
        <button
          type="button"
          onClick={() => exportOsnEvaluationToPdf(record)}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Unduh PDF (HP)</span>
        </button>
        <button
          type="button"
          onClick={handleDownloadTxt}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Simpan Arsip (.txt)</span>
        </button>
        {isDriveConnected ? (
          <button
            type="button"
            disabled={savingDrive}
            onClick={() => void handleSaveToDrive()}
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-60 cursor-pointer"
          >
            {savingDrive ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CloudUpload className="h-3.5 w-3.5" />}
            <span>Simpan ke Google Drive Saya</span>
          </button>
        ) : (
          <GoogleDriveButton compact label="Hubungkan & Simpan Drive" />
        )}
      </div>
    </div>
  );
}
