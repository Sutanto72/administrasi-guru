import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Cloud,
  Download,
  FileText,
  Loader2,
  RefreshCw,
  Send,
  Sparkles,
  Trash2,
  Wallet,
} from 'lucide-react';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { apiFetch } from '../../lib/api';
import { SCHOOL_IDENTITY } from '../../lib/constants';
import { exportDocumentToPdf, exportDocumentToWord } from '../../lib/exports';
import { isDriveUnauthorizedError } from '../../lib/googleDrive';
import {
  deleteEkskulInfoDoc,
  EKSKUL_INFO_TYPE_LABELS,
  fetchEkskulInfoDocs,
  getDefaultEkskulDocTitle,
  getDefaultEkskulProgramKerjaText,
  getDefaultEkskulRabText,
  publishEkskulInfoDoc,
  saveEkskulInfoDocToDrive,
  type EkskulInfoDoc,
  type EkskulInfoDocType,
  type EkskulUnit,
} from '../../lib/ekskulProgramRab';
import type { AuthUser } from '../../types/app';
import { GoogleDriveButton } from '../ui/GoogleDriveButton';
import { NoticeBanner } from '../ui/NoticeBanner';

interface EkskulProgramRabPanelProps {
  unit: EkskulUnit;
  mode: 'pembina' | 'murid';
  user?: AuthUser | null;
}

const YEAR_OPTIONS = ['2025/2026', '2026/2027', '2027/2028', '2028/2029'];

export function EkskulProgramRabPanel({ unit, mode, user = null }: EkskulProgramRabPanelProps) {
  const isPembina = mode === 'pembina';
  const { isConnected: isDriveConnected, markUnauthorized } = useGoogleDrive();
  const { saveToDevice, folderName: deviceFolderName, mode: deviceMode } = useDeviceStorage();

  const [docType, setDocType] = useState<EkskulInfoDocType>('program_kerja');
  const [academicYear, setAcademicYear] = useState<string>(() => SCHOOL_IDENTITY.defaultAcademicYear || '2026/2027');
  const [title, setTitle] = useState<string>(() => getDefaultEkskulDocTitle(unit, 'program_kerja'));
  const [content, setContent] = useState<string>(() =>
    getDefaultEkskulProgramKerjaText(unit, SCHOOL_IDENTITY.defaultAcademicYear || '2026/2027'),
  );
  const [aiPrompt, setAiPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [savingDrive, setSavingDrive] = useState<string | null>(null);
  const [publishedDocs, setPublishedDocs] = useState<EkskulInfoDoc[]>([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'info' | 'warning' | 'error';
    message: string;
  } | null>(null);

  const loadPublished = useCallback(async () => {
    setLoadingDocs(true);
    try {
      const list = await fetchEkskulInfoDocs(unit);
      setPublishedDocs(list);
    } finally {
      setLoadingDocs(false);
    }
  }, [unit]);

  useEffect(() => {
    void loadPublished();
  }, [loadPublished]);

  // Sinkronkan contoh default saat pembina berpindah tab ekskul (UKS/PMR/Rohis/Pramuka)
  useEffect(() => {
    setNotice(null);
    setConfirmDeleteId(null);
    setTitle(getDefaultEkskulDocTitle(unit, docType));
    setContent(
      docType === 'program_kerja'
        ? getDefaultEkskulProgramKerjaText(unit, academicYear)
        : getDefaultEkskulRabText(unit, academicYear),
    );
  }, [unit, docType, academicYear]);

  function handleLoadSample() {
    setTitle(getDefaultEkskulDocTitle(unit, docType));
    setContent(
      docType === 'program_kerja'
        ? getDefaultEkskulProgramKerjaText(unit, academicYear)
        : getDefaultEkskulRabText(unit, academicYear),
    );
    setNotice({
      variant: 'info',
      message: `Contoh referensi ${EKSKUL_INFO_TYPE_LABELS[docType]} ${unit} berhasil dimuat. Silakan ubah sesuai kebutuhan atau sempurnakan dengan AI.`,
    });
  }

  async function handleGenerateAi() {
    setGenerating(true);
    setNotice(null);
    try {
      const unitContextNote =
        unit === 'UKS'
          ? 'cantumkan kemitraan dengan Puskesmas Sukabumi, Kecamatan Buay Bahuga, Kabupaten Way Kanan, Lampung serta kegiatan PHBS & P3K.'
          : unit === 'PMR'
            ? 'cantumkan pelatihan pertolongan pertama, simulasi tanggap darurat sekolah, tandu darurat, dan siaga upacara/lomba.'
            : unit === 'Rohis'
              ? 'cantumkan kajian rutin, membaca Al-Qur\'an setiap Jumat target 1 juz sesuai pembagian, serta berbagi takjil bulan Ramadan.'
              : 'cantumkan Dewan Ambalan, pelantikan Penegak Bantara & Laksana, SKK/TKK, Kemah Hari Pramuka sekitar 14 Agustus, serta koordinasi Saka Wira Kartika/Koramil setempat setelah koordinasi resmi.';

      const basePrompt =
        docType === 'program_kerja'
          ? `Buatkan Program Kerja lengkap Ekstrakurikuler ${unit} ${SCHOOL_IDENTITY.schoolName} Tahun Ajaran ${academicYear} (tujuan, struktur pengurus, jadwal latihan, kegiatan Semester Ganjil & Genap, pelaporan dokumentasi). Khusus ${unit}: ${unitContextNote}`
          : `Buatkan contoh Rencana Anggaran Biaya (RAB) tahunan yang rapi dan realistis untuk Ekstrakurikuler ${unit} ${SCHOOL_IDENTITY.schoolName} Tahun Ajaran ${academicYear} dalam format tabel teks (No | Uraian | Volume | Harga Satuan | Jumlah), lengkap dengan total anggaran, sumber dana (BOS/Kesiswaan/sukarela), dan catatan pertanggungjawaban kuitansi/LPJ. Khusus ${unit}: ${unitContextNote}`;

      const finalPrompt = aiPrompt.trim()
        ? `${basePrompt}\n\nInstruksi tambahan pembina: ${aiPrompt.trim()}`
        : basePrompt;

      const res = await apiFetch<{ content: string }>('/api/ai/generate', {
        method: 'POST',
        body: JSON.stringify({
          taskType: 'dokumen_waka',
          prompt: finalPrompt,
          context: {
            Sekolah: SCHOOL_IDENTITY.schoolName,
            Lokasi: SCHOOL_IDENTITY.location,
            Ekstrakurikuler: unit,
            TahunAjaran: academicYear,
            JenisDokumen: EKSKUL_INFO_TYPE_LABELS[docType],
          },
        }),
      });
      const generated = (res.content || '').trim();
      if (generated) {
        setContent(generated);
        setNotice({
          variant: 'success',
          message: `Draf ${EKSKUL_INFO_TYPE_LABELS[docType]} ${unit} berhasil dibuat dengan AI. Tinjau lalu klik "Kirim ke Ruang Murid".`,
        });
      } else {
        setNotice({
          variant: 'warning',
          message: 'AI tidak mengembalikan isi dokumen. Silakan coba ulangi permintaan Anda.',
        });
      }
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyusun dokumen dengan AI.',
      });
    } finally {
      setGenerating(false);
    }
  }

  async function handlePublish() {
    if (!title.trim() || content.trim().length < 20) {
      setNotice({
        variant: 'warning',
        message: `Pastikan judul dan isi ${EKSKUL_INFO_TYPE_LABELS[docType]} sudah lengkap sebelum dikirim ke Ruang Murid.`,
      });
      return;
    }
    setPublishing(true);
    setNotice(null);
    try {
      const res = await publishEkskulInfoDoc({
        unit,
        docType,
        title: title.trim(),
        academicYear,
        content: content.trim(),
        publishedByName: user?.fullName || `Pembina ${unit}`,
      });
      await loadPublished();
      setNotice({
        variant: res.source === 'server' ? 'success' : 'warning',
        message: res.message,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mengirim informasi ke Ruang Murid.',
      });
    } finally {
      setPublishing(false);
    }
  }

  async function handleSaveHp(target: { title: string; content: string }) {
    const safeName =
      target.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/gi, '_')
        .replace(/^_|_$/g, '')
        .slice(0, 48) || `ekskul_${unit.toLowerCase()}`;
    const blob = new Blob([target.content], { type: 'text/plain;charset=utf-8' });
    try {
      const saved = await saveToDevice(blob, `${safeName}.txt`, `Ekskul ${unit}`);
      setNotice({ variant: 'success', message: `Dokumen disimpan ke ${saved.locationLabel}.` });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan file ke HP.',
      });
    }
  }

  async function handleSaveDrive(target: {
    id?: string;
    unit: EkskulUnit;
    title: string;
    academicYear: string;
    content: string;
  }) {
    const key = target.id || 'draft';
    setSavingDrive(key);
    setNotice(null);
    try {
      const uploaded = await saveEkskulInfoDocToDrive(target);
      setNotice({
        variant: 'success',
        message: `"${target.title}" tersimpan di Google Drive Anda (${uploaded.folderName}).`,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan ke Google Drive.',
      });
    } finally {
      setSavingDrive(null);
    }
  }

  async function handleDelete(id: string) {
    const msg = await deleteEkskulInfoDoc(id);
    setConfirmDeleteId(null);
    await loadPublished();
    setNotice({ variant: 'info', message: msg });
  }

  // Fallback contoh di Ruang Murid jika pembina belum mengirim informasi resmi
  const studentDocsToShow: EkskulInfoDoc[] = (['program_kerja', 'rab'] as EkskulInfoDocType[]).map(
    (type) => {
      const match = publishedDocs.find((d) => d.docType === type);
      if (match) return match;
      return {
        id: `sample-${unit}-${type}`,
        unit,
        docType: type,
        title: `Contoh ${EKSKUL_INFO_TYPE_LABELS[type]} Ekstrakurikuler ${unit} ${SCHOOL_IDENTITY.schoolName}`,
        academicYear,
        content:
          type === 'program_kerja'
            ? getDefaultEkskulProgramKerjaText(unit, academicYear)
            : getDefaultEkskulRabText(unit, academicYear),
        publishedByName: 'Contoh Referensi Aplikasi',
        publishedAt: new Date().toISOString(),
        source: 'sample',
      };
    },
  );

  if (!isPembina) {
    const activeDoc =
      studentDocsToShow.find((d) => d.docType === docType) || studentDocsToShow[0];
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-navy-900">
              Informasi Resmi dari Pembina {unit} (Program Kerja &amp; RAB)
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              Lihat program kerja dan rencana anggaran biaya (RAB) ekstrakurikuler {unit} dari pembina, lalu simpan ke Google Drive atau HP Anda.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!isDriveConnected && <GoogleDriveButton label="Hubungkan Google Drive" compact />}
            <button
              type="button"
              onClick={() => void loadPublished()}
              disabled={loadingDocs}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className={`h-3 w-3 ${loadingDocs ? 'animate-spin' : ''}`} />
              <span>Segarkan</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {studentDocsToShow.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => setDocType(doc.docType)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                activeDoc?.docType === doc.docType
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-300 bg-white text-navy-900 hover:bg-slate-50'
              }`}
            >
              {doc.docType === 'program_kerja' ? (
                <ClipboardList className="h-3.5 w-3.5" />
              ) : (
                <Wallet className="h-3.5 w-3.5" />
              )}
              <span>{EKSKUL_INFO_TYPE_LABELS[doc.docType]}</span>
            </button>
          ))}
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

        {activeDoc && (
          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/60 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-navy-900">{activeDoc.title}</h4>
                <p className="text-[11px] text-slate-500">
                  Ekstrakurikuler {unit} · Tahun Ajaran {activeDoc.academicYear} · Oleh: {activeDoc.publishedByName}
                  {activeDoc.source === 'sample' ? ' (belum dikirim pembina — menampilkan contoh referensi)' : ''}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    void exportDocumentToWord(
                      activeDoc.title,
                      `${SCHOOL_IDENTITY.schoolName} · ${unit} · TA ${activeDoc.academicYear}`,
                      activeDoc.content,
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                >
                  <FileText className="h-3 w-3" />
                  <span>Word</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    exportDocumentToPdf(
                      activeDoc.title,
                      `${SCHOOL_IDENTITY.schoolName} · ${unit} · TA ${activeDoc.academicYear}`,
                      activeDoc.content,
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                >
                  <Download className="h-3 w-3" />
                  <span>PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleSaveHp(activeDoc)}
                  className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
                >
                  <Download className="h-3 w-3" />
                  <span>Simpan ke HP</span>
                </button>
                {isDriveConnected && (
                  <button
                    type="button"
                    disabled={savingDrive === activeDoc.id}
                    onClick={() => void handleSaveDrive(activeDoc)}
                    className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-[11px] font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-60 cursor-pointer"
                  >
                    {savingDrive === activeDoc.id ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Cloud className="h-3 w-3" />
                    )}
                    <span>Google Drive</span>
                  </button>
                )}
              </div>
            </div>
            <pre className="whitespace-pre-wrap rounded-md border border-slate-200 bg-white p-4 font-sans text-xs leading-relaxed text-slate-800">
              {activeDoc.content}
            </pre>
          </div>
        )}
      </div>
    );
  }

  // MODE PEMBINA (RUANG GURU)
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <div className="inline-flex items-center gap-2 text-navy-900">
            <Sparkles className="h-4 w-4 text-gold-500" />
            <h3 className="text-sm font-bold">
              Penyusunan Program Kerja &amp; RAB — {unit} (AI &amp; Kirim ke Ruang Murid)
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-600">
            Gunakan contoh referensi siap pakai atau buat/sempurnakan otomatis dengan AI, lalu kirim langsung ke Ruang Murid sebagai informasi resmi pembina {unit} serta simpan ke Google Drive / HP.
          </p>
        </div>
        {!isDriveConnected && <GoogleDriveButton label="Hubungkan Google Drive" compact />}
      </div>

      {/* Pilihan Jenis Dokumen */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setDocType('program_kerja')}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-bold cursor-pointer ${
              docType === 'program_kerja'
                ? 'border-navy-900 bg-navy-900 text-white'
                : 'border-slate-300 bg-white text-navy-900 hover:bg-slate-50'
            }`}
          >
            <ClipboardList className="h-3.5 w-3.5" />
            <span>Program Kerja {unit}</span>
          </button>
          <button
            type="button"
            onClick={() => setDocType('rab')}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-bold cursor-pointer ${
              docType === 'rab'
                ? 'border-navy-900 bg-navy-900 text-white'
                : 'border-slate-300 bg-white text-navy-900 hover:bg-slate-50'
            }`}
          >
            <Wallet className="h-3.5 w-3.5" />
            <span>RAB {unit}</span>
          </button>
        </div>
        <button
          type="button"
          onClick={handleLoadSample}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
        >
          Muat Contoh {unit}
        </button>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* Form Editor + AI */}
      <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-700">Judul Informasi</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Tahun Ajaran</label>
            <select
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
            >
              {YEAR_OPTIONS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            placeholder={
              docType === 'program_kerja'
                ? `Instruksi tambahan AI (opsional): mis. tambahkan jadwal latihan & target lomba ${unit}...`
                : `Instruksi tambahan AI (opsional): mis. batasi total anggaran Rp 2.000.000 untuk ${unit}...`
            }
            className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
          />
          <button
            type="button"
            disabled={generating}
            onClick={() => void handleGenerateAi()}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            {generating ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-gold-500" />
            )}
            <span>{generating ? 'Menyusun dengan AI...' : 'Buat / Sempurnakan AI'}</span>
          </button>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Isi {EKSKUL_INFO_TYPE_LABELS[docType]} — {unit} (Dapat Diubah Langsung)
          </label>
          <textarea
            rows={14}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white p-3 font-sans text-xs leading-relaxed text-slate-800 focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                void exportDocumentToWord(
                  title,
                  `${SCHOOL_IDENTITY.schoolName} · ${unit} · TA ${academicYear}`,
                  content,
                  { isAiAssisted: true },
                )
              }
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Word</span>
            </button>
            <button
              type="button"
              onClick={() =>
                exportDocumentToPdf(
                  title,
                  `${SCHOOL_IDENTITY.schoolName} · ${unit} · TA ${academicYear}`,
                  content,
                  { isAiAssisted: true },
                )
              }
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>PDF</span>
            </button>
            <button
              type="button"
              onClick={() => void handleSaveHp({ title, content })}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
              title={
                deviceMode === 'folder' && deviceFolderName
                  ? `Simpan ke ${deviceFolderName}`
                  : 'Simpan ke HP'
              }
            >
              <Download className="h-3.5 w-3.5" />
              <span>Simpan ke HP</span>
            </button>
            {isDriveConnected && (
              <button
                type="button"
                disabled={savingDrive === 'draft'}
                onClick={() => void handleSaveDrive({ unit, title, academicYear, content })}
                className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-60 cursor-pointer"
              >
                {savingDrive === 'draft' ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Cloud className="h-3.5 w-3.5" />
                )}
                <span>Simpan ke Google Drive</span>
              </button>
            )}
          </div>

          <button
            type="button"
            disabled={publishing}
            onClick={() => void handlePublish()}
            className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            {publishing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
            <span>{publishing ? 'Mengirim...' : 'Kirim ke Ruang Murid (Info Pembina)'}</span>
          </button>
        </div>
      </div>

      {/* Daftar Informasi yang Sudah Dikirim ke Ruang Murid */}
      {publishedDocs.length > 0 && (
        <div className="space-y-2 border-t border-slate-100 pt-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
            <span>Sudah Dikirim ke Ruang Murid — {unit} ({publishedDocs.length})</span>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            {publishedDocs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate font-bold text-navy-900">{doc.title}</p>
                  <p className="text-[11px] text-slate-500">
                    {doc.unit} · {EKSKUL_INFO_TYPE_LABELS[doc.docType]} · {doc.academicYear}
                  </p>
                </div>
                {confirmDeleteId === doc.id ? (
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => void handleDelete(doc.id)}
                      className="rounded bg-red-600 px-2 py-1 text-[10px] font-semibold text-white cursor-pointer"
                    >
                      Hapus
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="rounded border border-slate-300 bg-white px-2 py-1 text-[10px] cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(doc.id)}
                    className="shrink-0 rounded p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                    title="Hapus dari Ruang Murid"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
