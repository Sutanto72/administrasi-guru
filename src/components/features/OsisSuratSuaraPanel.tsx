import { useMemo, useState } from 'react';
import {
  Cloud,
  Download,
  FileCode2,
  Loader2,
  Mail,
  MessageCircle,
  Plus,
  Trash2,
  Upload,
  Vote,
} from 'lucide-react';
import { useDeviceStorage } from '../../contexts/DeviceStorageContext';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { SCHOOL_IDENTITY } from '../../lib/constants';
import { isDriveUnauthorizedError } from '../../lib/googleDrive';
import {
  buildBallotPdfBlob,
  buildBallotStandaloneHtml,
  createSampleCandidates,
  resizeImageFileToDataUrl,
  resolveBallotPaper,
  saveBallotPdfToDrive,
  type BallotCandidate,
  type BallotPaperSize,
} from '../../lib/osisBallotGenerator';
import type { AuthUser } from '../../types/app';
import { GoogleDriveButton } from '../ui/GoogleDriveButton';
import { NoticeBanner } from '../ui/NoticeBanner';

interface OsisSuratSuaraPanelProps {
  user?: AuthUser | null;
}

const YEAR_CHOICES = ['2025', '2026', '2027', '2028', '2025/2026', '2026/2027', '2027/2028'];

export function OsisSuratSuaraPanel({ user: _user = null }: OsisSuratSuaraPanelProps) {
  const { isConnected: isDriveConnected, markUnauthorized } = useGoogleDrive();
  const { saveToDevice, folderName: deviceFolderName, mode: deviceMode } = useDeviceStorage();

  const [yearLabel, setYearLabel] = useState('2026/2027');
  const [paperSize, setPaperSize] = useState<BallotPaperSize>('auto');
  const [instructionText, setInstructionText] = useState(
    'Coblos hanya pada SATU nomor urut, foto, atau nama pasangan calon pilihan Anda.',
  );
  const [showFoldLines, setShowFoldLines] = useState(true);
  const [showSignatureStrip, setShowSignatureStrip] = useState(true);
  const [showCoblosCircle, setShowCoblosCircle] = useState(true);
  const [candidates, setCandidates] = useState<BallotCandidate[]>(() => createSampleCandidates(3));
  const [busyAction, setBusyAction] = useState<'pdf' | 'hp' | 'drive' | 'html' | null>(null);
  const [showFoldGuide, setShowFoldGuide] = useState(true);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'info' | 'warning' | 'error';
    message: string;
  } | null>(null);

  const paperInfo = useMemo(
    () => resolveBallotPaper(paperSize, candidates.length),
    [paperSize, candidates.length],
  );

  const ballotConfig = useMemo(
    () => ({
      yearLabel: yearLabel.trim() || '2026/2027',
      title: 'Surat Suara Pemilihan OSIS',
      schoolName: SCHOOL_IDENTITY.schoolName,
      subtitle: SCHOOL_IDENTITY.location,
      paperSize,
      instructionText: instructionText.trim() || 'Coblos hanya SATU pasangan calon pilihan Anda.',
      showSignatureStrip,
      showFoldLines,
      showCoblosCircle,
      candidates,
    }),
    [yearLabel, paperSize, instructionText, showSignatureStrip, showFoldLines, showCoblosCircle, candidates],
  );

  function handleSetCandidateCount(target: number) {
    setCandidates((prev) => {
      if (target === prev.length) return prev;
      if (target < prev.length) return prev.slice(0, target);
      const extras = createSampleCandidates(target).slice(prev.length);
      return [
        ...prev,
        ...extras.map((item, i) => ({
          ...item,
          number: prev.length + i + 1,
        })),
      ];
    });
  }

  function handleAddCandidate() {
    const nextNum = candidates.length + 1;
    setCandidates((prev) => [
      ...prev,
      {
        id: `paslon-${Date.now()}-${nextNum}`,
        number: nextNum,
        ketuaName: `Calon Ketua 0${nextNum}`,
        ketuaClass: 'XI',
        wakilName: `Calon Wakil 0${nextNum}`,
        wakilClass: 'X',
        tagline: 'Semangat Berkarya untuk SMAN 2 Buay Bahuga',
        photoDataUrl: '',
      },
    ]);
  }

  function handleRemoveCandidate(id: string) {
    if (candidates.length <= 1) return;
    setCandidates((prev) =>
      prev
        .filter((c) => c.id !== id)
        .map((c, idx) => ({ ...c, number: idx + 1 })),
    );
  }

  function handleUpdateCandidate(id: string, patch: Partial<BallotCandidate>) {
    setCandidates((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }

  async function handleUploadPhoto(id: string, file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setNotice({ variant: 'warning', message: 'Pilih file gambar (JPG, PNG, atau WebP) untuk foto pasangan calon.' });
      return;
    }
    try {
      const dataUrl = await resizeImageFileToDataUrl(file, 520);
      handleUpdateCandidate(id, { photoDataUrl: dataUrl });
      setNotice({ variant: 'success', message: 'Foto pasangan calon berhasil dipasang pada surat suara.' });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal memproses foto pasangan calon.',
      });
    }
  }

  async function handleDownloadPdf() {
    setBusyAction('pdf');
    setNotice(null);
    try {
      const blob = await buildBallotPdfBlob(ballotConfig);
      const safeYear = ballotConfig.yearLabel.replace(/[^a-z0-9]+/gi, '_');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `surat_suara_osis_sman2bb_${safeYear}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      setNotice({
        variant: 'success',
        message: `File PDF Surat Suara (${paperInfo.label}) beserta halaman 2 Panduan Cara Melipat berhasil diunduh.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal membuat file PDF surat suara.',
      });
    } finally {
      setBusyAction(null);
    }
  }

  async function handleSaveToHp() {
    setBusyAction('hp');
    setNotice(null);
    try {
      const blob = await buildBallotPdfBlob(ballotConfig);
      const safeYear = ballotConfig.yearLabel.replace(/[^a-z0-9]+/gi, '_');
      const saved = await saveToDevice(blob, `surat_suara_osis_sman2bb_${safeYear}.pdf`, 'Surat Suara OSIS');
      setNotice({
        variant: 'success',
        message: `Surat suara PDF disimpan ke ${saved.locationLabel}.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan surat suara ke HP.',
      });
    } finally {
      setBusyAction(null);
    }
  }

  async function handleSaveToDrive() {
    setBusyAction('drive');
    setNotice(null);
    try {
      const blob = await buildBallotPdfBlob(ballotConfig);
      const uploaded = await saveBallotPdfToDrive(blob, ballotConfig.yearLabel);
      setNotice({
        variant: 'success',
        message: `Surat suara PDF berhasil disimpan ke Google Drive Anda (${uploaded.folderName}).`,
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) markUnauthorized();
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan surat suara ke Google Drive.',
      });
    } finally {
      setBusyAction(null);
    }
  }

  function handleDownloadHtml() {
    setBusyAction('html');
    try {
      const html = buildBallotStandaloneHtml(ballotConfig);
      const safeYear = ballotConfig.yearLabel.replace(/[^a-z0-9]+/gi, '_');
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `surat_suara_osis_sman2bb_${safeYear}.html`;
      a.click();
      URL.revokeObjectURL(url);
      setNotice({
        variant: 'success',
        message: 'File HTML siap cetak diunduh. Buka di HP atau komputer lalu tekan Cetak (Ctrl+P / Print).',
      });
    } finally {
      setBusyAction(null);
    }
  }

  const shareSummaryText = useMemo(() => {
    const list = candidates
      .map(
        (c) =>
          `${String(c.number).padStart(2, '0')}. ${c.ketuaName} (${c.ketuaClass}) & ${c.wakilName} (${c.wakilClass})`,
      )
      .join('\n');
    return [
      `SURAT SUARA PEMILIHAN OSIS`,
      `${SCHOOL_IDENTITY.schoolName} — TAHUN ${ballotConfig.yearLabel}`,
      `Ukuran Kertas: ${paperInfo.label}`,
      '',
      `Daftar Pasangan Calon:`,
      list,
      '',
      `Catatan: Unduh file PDF surat suara dari aplikasi Administrasi Guru SMAN 2 Buay Bahuga (menu Ruang Guru -> Ruang OSIS) lalu lampirkan saat mengirim ke panitia/percetakan.`,
    ].join('\n');
  }, [candidates, ballotConfig.yearLabel, paperInfo.label]);

  const waHref = `https://wa.me/?text=${encodeURIComponent(shareSummaryText)}`;
  const emailHref = `mailto:?subject=${encodeURIComponent(
    `Surat Suara Pemilihan OSIS ${SCHOOL_IDENTITY.schoolName} Tahun ${ballotConfig.yearLabel}`,
  )}&body=${encodeURIComponent(shareSummaryText)}`;

  const previewGridClass =
    paperInfo.cols === 1
      ? 'grid-cols-1 max-w-sm mx-auto'
      : paperInfo.cols === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : paperInfo.cols === 4
          ? 'grid-cols-2 lg:grid-cols-4'
          : 'grid-cols-1 sm:grid-cols-3';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <div className="inline-flex items-center gap-2 text-navy-900">
            <Vote className="h-4 w-4 text-gold-500" />
            <h3 className="text-sm font-bold">
              Generator Surat Suara Pemilihan OSIS (A4 / F4 / Otomatis)
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-600">
            Otomatis menampilkan logo SMAN 2 Buay Bahuga, pilihan tahun, penempelan foto pasangan calon (01, 02, 03, 04, dst.), unduh PDF siap cetak, kirim lewat WA/Email, serta panduan cara melipat surat suara.
          </p>
        </div>
        {!isDriveConnected && <GoogleDriveButton label="Hubungkan Google Drive" compact />}
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* Pengaturan Kertas & Tahun */}
      <div className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Pilihan Tahun Pemilihan</label>
          <input
            list="osis-year-options"
            value={yearLabel}
            onChange={(e) => setYearLabel(e.target.value)}
            placeholder="2026/2027"
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
          />
          <datalist id="osis-year-options">
            {YEAR_CHOICES.map((y) => (
              <option key={y} value={y} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Ukuran Kertas</label>
          <select
            value={paperSize}
            onChange={(e) => setPaperSize(e.target.value as BallotPaperSize)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
          >
            <option value="auto">Otomatis Menyesuaikan</option>
            <option value="a4-portrait">A4 Potret (210 × 297 mm)</option>
            <option value="a4-landscape">A4 Lanskap (297 × 210 mm)</option>
            <option value="f4-portrait">F4 / Folio (215 × 330 mm)</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Jumlah Pasangan Calon Cepat
          </label>
          <div className="flex flex-wrap items-center gap-1.5">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => handleSetCandidateCount(n)}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
                  candidates.length === n
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-slate-300 bg-white text-navy-900 hover:bg-slate-100'
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={handleAddCandidate}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah</span>
            </button>
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <label className="mb-1 block text-xs font-semibold text-slate-700">Petunjuk Pemungutan Suara</label>
          <input
            type="text"
            value={instructionText}
            onChange={(e) => setInstructionText(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 sm:col-span-2 lg:col-span-4">
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showFoldLines}
              onChange={(e) => setShowFoldLines(e.target.checked)}
              className="rounded border-slate-300"
            />
            <span>Tampilkan Garis Lipat</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showCoblosCircle}
              onChange={(e) => setShowCoblosCircle(e.target.checked)}
              className="rounded border-slate-300"
            />
            <span>Lingkaran Target COBLOS</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showSignatureStrip}
              onChange={(e) => setShowSignatureStrip(e.target.checked)}
              className="rounded border-slate-300"
            />
            <span>Kolom Paraf Panitia &amp; Stempel</span>
          </label>
          <span className="text-[11px] font-medium text-sky-800">
            Ukuran aktif: <strong>{paperInfo.label}</strong>
          </span>
        </div>
      </div>

      {/* Editor Pasangan Calon */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-navy-900">
          Data &amp; Foto Pasangan Calon ({candidates.length} Pasangan)
        </h4>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {candidates.map((cand) => (
            <div key={cand.id} className="space-y-2.5 rounded-lg border border-slate-200 bg-slate-50/60 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-navy-900 px-2.5 py-0.5 text-xs font-bold text-white">
                  Nomor Urut {String(cand.number).padStart(2, '0')}
                </span>
                {candidates.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveCandidate(cand.id)}
                    className="rounded p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                    title="Hapus pasangan calon ini"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="h-16 w-20 shrink-0 overflow-hidden rounded border border-slate-300 bg-white flex items-center justify-center">
                  {cand.photoDataUrl ? (
                    <img
                      src={cand.photoDataUrl}
                      alt={`Foto Paslon ${cand.number}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-[9px] font-semibold text-slate-400 text-center px-1">
                      Belum ada foto
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <label className="inline-flex items-center gap-1 rounded border border-sky-300 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-900 hover:bg-sky-100 cursor-pointer w-fit">
                    <Upload className="h-3 w-3" />
                    <span>{cand.photoDataUrl ? 'Ganti Foto' : 'Tempel Foto'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => void handleUploadPhoto(cand.id, e.target.files?.[0])}
                    />
                  </label>
                  {cand.photoDataUrl && (
                    <button
                      type="button"
                      onClick={() => handleUpdateCandidate(cand.id, { photoDataUrl: '' })}
                      className="text-left text-[10px] text-red-600 hover:underline cursor-pointer"
                    >
                      Hapus foto
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                <input
                  value={cand.ketuaName}
                  onChange={(e) => handleUpdateCandidate(cand.id, { ketuaName: e.target.value })}
                  placeholder="Nama Calon Ketua"
                  className="col-span-2 rounded border border-slate-300 bg-white px-2 py-1 text-[11px]"
                />
                <input
                  value={cand.ketuaClass}
                  onChange={(e) => handleUpdateCandidate(cand.id, { ketuaClass: e.target.value })}
                  placeholder="Kelas"
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px]"
                />
                <input
                  value={cand.wakilName}
                  onChange={(e) => handleUpdateCandidate(cand.id, { wakilName: e.target.value })}
                  placeholder="Nama Calon Wakil"
                  className="col-span-2 rounded border border-slate-300 bg-white px-2 py-1 text-[11px]"
                />
                <input
                  value={cand.wakilClass}
                  onChange={(e) => handleUpdateCandidate(cand.id, { wakilClass: e.target.value })}
                  placeholder="Kelas"
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px]"
                />
              </div>
              <input
                value={cand.tagline}
                onChange={(e) => handleUpdateCandidate(cand.id, { tagline: e.target.value })}
                placeholder="Slogan / Visi singkat (opsional)"
                className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-[11px]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Pratinjau Langsung Surat Suara */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-slate-700">Pratinjau Desain Surat Suara</p>
        <div className="rounded-lg border-4 border-navy-900 bg-white p-1 shadow-sm">
          <div className="relative rounded border-2 border-gold-500 p-3 sm:p-4 space-y-3">
            {showFoldLines && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 border-l-2 border-dashed border-slate-300"
              />
            )}

            {/* Header Surat Suara */}
            <div className="relative flex flex-col items-center gap-3 rounded-md bg-navy-900 px-4 py-3 text-white sm:flex-row">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white p-1">
                <img
                  src={SCHOOL_IDENTITY.schoolEmblemImg}
                  alt="Logo SMAN 2 Buay Bahuga"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex-1 text-center">
                <p className="text-[10px] font-bold tracking-widest text-gold-500 uppercase">
                  Pemilihan Umum Pengurus OSIS (KPPO)
                </p>
                <h4 className="text-lg font-extrabold tracking-wide sm:text-xl">
                  SURAT SUARA PEMILIHAN OSIS
                </h4>
                <p className="text-xs font-bold text-amber-100 sm:text-sm">
                  {SCHOOL_IDENTITY.schoolName.toUpperCase()} — TAHUN {ballotConfig.yearLabel}
                </p>
              </div>
            </div>

            <div className="relative rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-center text-[11px] font-semibold text-slate-800">
              {ballotConfig.instructionText}
            </div>

            {/* Grid Kartu Paslon */}
            <div className={`relative grid gap-3 ${previewGridClass}`}>
              {candidates.map((cand) => (
                <div
                  key={cand.id}
                  className="flex flex-col overflow-hidden rounded-lg border-2 border-navy-900 bg-white"
                >
                  <div className="border-b-2 border-gold-500 bg-navy-900 py-1 text-center text-lg font-extrabold text-white">
                    {String(cand.number).padStart(2, '0')}
                  </div>
                  <div className="relative m-2.5 aspect-[4/3] overflow-hidden rounded border border-slate-300 bg-slate-100 flex items-center justify-center">
                    {cand.photoDataUrl ? (
                      <img
                        src={cand.photoDataUrl}
                        alt={`Foto Paslon ${cand.number}`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-center text-[10px] font-bold text-slate-400">
                        TEMPEL FOTO
                        <br />
                        KETUA &amp; WAKIL
                      </span>
                    )}
                    {showCoblosCircle && (
                      <span className="absolute right-1.5 top-1.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-red-700 bg-white/95 text-[7px] font-extrabold text-red-700">
                        COBLOS
                      </span>
                    )}
                  </div>
                  <div className="px-2 pb-3 text-center">
                    <p className="text-xs font-bold text-navy-900 leading-tight">
                      {cand.ketuaName} {cand.ketuaClass ? `(${cand.ketuaClass})` : ''}
                    </p>
                    <p className="text-[10px] text-slate-500">Calon Ketua</p>
                    <p className="mt-1.5 text-xs font-bold text-slate-900 leading-tight">
                      {cand.wakilName} {cand.wakilClass ? `(${cand.wakilClass})` : ''}
                    </p>
                    <p className="text-[10px] text-slate-500">Calon Wakil Ketua</p>
                    {cand.tagline.trim() && (
                      <p className="mt-1.5 text-[10px] italic text-slate-600">
                        &ldquo;{cand.tagline}&rdquo;
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {showSignatureStrip && (
              <div className="relative flex flex-wrap items-center justify-between gap-2 rounded border border-slate-200 bg-slate-50 px-3 py-2 text-[10px] text-slate-600">
                <span>TPS / Ruang: ................</span>
                <span>Paraf Ketua KPPO: ___________________</span>
                <span>Stempel Panitia: ___________________</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tombol Simpan, Unduh & Bagikan */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={busyAction !== null}
          onClick={() => void handleDownloadPdf()}
          className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer"
        >
          {busyAction === 'pdf' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
          <span>Unduh PDF Siap Cetak</span>
        </button>

        <button
          type="button"
          disabled={busyAction !== null}
          onClick={() => void handleSaveToHp()}
          className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-60 cursor-pointer"
          title={
            deviceMode === 'folder' && deviceFolderName
              ? `Simpan ke folder ${deviceFolderName}`
              : 'Simpan PDF ke HP'
          }
        >
          {busyAction === 'hp' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
          <span>Simpan ke HP</span>
        </button>

        <button
          type="button"
          disabled={busyAction !== null}
          onClick={handleDownloadHtml}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
        >
          <FileCode2 className="h-3.5 w-3.5" />
          <span>Unduh HTML Cetak</span>
        </button>

        {isDriveConnected && (
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={() => void handleSaveToDrive()}
            className="inline-flex items-center gap-1.5 rounded-md border border-sky-300 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-60 cursor-pointer"
          >
            {busyAction === 'drive' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Cloud className="h-3.5 w-3.5" />}
            <span>Simpan ke Google Drive</span>
          </button>
        )}

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-green-300 bg-green-50 px-3.5 py-2 text-xs font-semibold text-green-900 hover:bg-green-100"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Kirim WA</span>
        </a>

        <a
          href={emailHref}
          className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Kirim Email</span>
        </a>
      </div>

      {/* Panduan Cara Melipat Surat Suara (Referensi Pembina) */}
      <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-bold text-navy-900">
            Panduan Cara Melipat Surat Suara (Referensi Pembina &amp; KPPO)
          </h4>
          <button
            type="button"
            onClick={() => setShowFoldGuide((v) => !v)}
            className="text-[11px] font-semibold text-sky-800 hover:underline cursor-pointer"
          >
            {showFoldGuide ? 'Sembunyikan' : 'Tampilkan'}
          </button>
        </div>

        {showFoldGuide && (
          <div className="space-y-3">
            {/* Diagram SVG Lipat 3 Akordeon */}
            <div className="overflow-x-auto rounded-md border border-amber-200 bg-white p-3">
              <svg viewBox="0 0 640 120" className="w-full max-w-2xl mx-auto h-auto" role="img" aria-label="Diagram langkah melipat surat suara tiga bagian">
                {/* Step 1 */}
                <rect x="12" y="16" width="135" height="74" rx="4" fill="#f8fafc" stroke="#0b2545" strokeWidth="2" />
                <line x1="57" y1="16" x2="57" y2="90" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
                <line x1="102" y1="16" x2="102" y2="90" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="34" y="56" fontSize="10" fill="#0b2545" textAnchor="middle" fontWeight="700">01</text>
                <text x="79" y="56" fontSize="10" fill="#0b2545" textAnchor="middle" fontWeight="700">02</text>
                <text x="124" y="56" fontSize="10" fill="#0b2545" textAnchor="middle" fontWeight="700">03</text>
                <text x="79" y="108" fontSize="10" fill="#334155" textAnchor="middle" fontWeight="600">1. Kertas Terbuka</text>

                {/* Arrow 1 */}
                <text x="172" y="57" fontSize="18" fill="#d4a017" textAnchor="middle" fontWeight="700">→</text>

                {/* Step 2 */}
                <rect x="198" y="16" width="90" height="74" rx="4" fill="#e2e8f0" stroke="#0b2545" strokeWidth="2" />
                <rect x="243" y="16" width="45" height="74" rx="2" fill="#f8fafc" stroke="#0b2545" strokeWidth="1.5" />
                <text x="220" y="55" fontSize="8" fill="#475569" textAnchor="middle">Lipat</text>
                <text x="265" y="56" fontSize="10" fill="#0b2545" textAnchor="middle" fontWeight="700">03</text>
                <text x="243" y="108" fontSize="10" fill="#334155" textAnchor="middle" fontWeight="600">2. Lipat Kiri ke Dalam</text>

                {/* Arrow 2 */}
                <text x="316" y="57" fontSize="18" fill="#d4a017" textAnchor="middle" fontWeight="700">→</text>

                {/* Step 3 */}
                <rect x="342" y="16" width="52" height="74" rx="4" fill="#fef3c7" stroke="#0b2545" strokeWidth="2" />
                <text x="368" y="49" fontSize="8" fill="#0b2545" textAnchor="middle" fontWeight="700">Paraf</text>
                <text x="368" y="61" fontSize="8" fill="#0b2545" textAnchor="middle" fontWeight="700">Panitia</text>
                <text x="368" y="108" fontSize="10" fill="#334155" textAnchor="middle" fontWeight="600">3. Lipat Kanan Menutup</text>

                {/* Arrow 3 */}
                <text x="424" y="57" fontSize="18" fill="#d4a017" textAnchor="middle" fontWeight="700">→</text>

                {/* Step 4 */}
                <rect x="454" y="28" width="166" height="50" rx="6" fill="#0b2545" stroke="#d4a017" strokeWidth="2" />
                <text x="537" y="49" fontSize="9.5" fill="#fef3c7" textAnchor="middle" fontWeight="700">SIAP MASUK KOTAK SUARA</text>
                <text x="537" y="64" fontSize="8.5" fill="#e2e8f0" textAnchor="middle">Foto &amp; Pilihan Aman Tersembunyi</text>
                <text x="537" y="108" fontSize="10" fill="#334155" textAnchor="middle" fontWeight="600">4. Rahasia &amp; Rapi</text>
              </svg>
            </div>

            <div className="grid gap-3 text-xs text-slate-700 md:grid-cols-2">
              <div className="rounded-md border border-amber-200/80 bg-white p-3 space-y-1">
                <p className="font-bold text-navy-900">Cara A — Lipat 3 (Akordeon / Standar Rahasia)</p>
                <ol className="list-decimal pl-4 space-y-0.5 text-[11px] leading-relaxed">
                  <li>Posisikan nomor urut &amp; foto menghadap ke atas.</li>
                  <li>Lipat 1/3 bagian kiri ke dalam menutupi bagian tengah.</li>
                  <li>Lipat 1/3 bagian kanan ke dalam menutupi lipatan pertama hingga rapat.</li>
                  <li>Bubuhkan paraf ketua KPPO &amp; stempel pada bagian luar lipatan sebelum diserahkan ke siswa.</li>
                </ol>
              </div>
              <div className="rounded-md border border-amber-200/80 bg-white p-3 space-y-1">
                <p className="font-bold text-navy-900">Cara B — Lipat 2 &amp; Tips Cetak</p>
                <ul className="list-disc pl-4 space-y-0.5 text-[11px] leading-relaxed">
                  <li>Lipat kertas tepat pada <strong>Garis Lipat Tengah</strong> dengan sisi foto berada di dalam.</li>
                  <li>Jika kertas agak tipis, tambahkan satu lipatan mendatar agar pilihan tidak menerawang.</li>
                  <li>Gunakan HVS minimal <strong>80 gsm</strong> (disarankan 100 gsm) &amp; siapkan cadangan ±5% dari jumlah DPT.</li>
                  <li>Halaman ke-2 pada file PDF yang diunduh sudah otomatis menyertakan panduan melipat ini.</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
