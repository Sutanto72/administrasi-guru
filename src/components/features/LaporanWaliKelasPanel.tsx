import { useEffect, useState } from 'react';
import { CloudUpload, Database, Download, FileText, Loader2, Send, Sparkles } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { SCHOOL_IDENTITY } from '../../lib/constants';
import { useGoogleDrive } from '../../contexts/GoogleDriveContext';
import { isDriveUnauthorizedError, uploadBlobToUserDrive } from '../../lib/googleDrive';
import { buildWhatsAppShareUrl } from '../../lib/exportShareBridge';
import {
  buildLaporanWaliKelasPdfBlob,
  buildLaporanWaliKelasWordBlob,
  exportLaporanWaliKelasPdf,
  exportLaporanWaliKelasWord,
  getDefaultWaliKelasName,
  type LaporanWaliKelasData,
} from '../../lib/laporanResmiExports';
import {
  getTeacherByCode,
  HOMEROOM_CLASSES,
  loadPembagianTugasState,
  OFFICIAL_WALI_KELAS_DUTIES,
  subscribePembagianTugas,
} from '../../lib/pembagianTugasData';
import { TATIB_2026_META } from '../../lib/tatib2026';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface LaporanWaliKelasPanelProps {
  user: AuthUser | null;
  defaultClass?: string;
}

function buildInitialData(className: string): LaporanWaliKelasData {
  const st = loadPembagianTugasState();
  const walas = getDefaultWaliKelasName(st, className);
  const wakaKes = getTeacherByCode(
    st.teachers,
    st.wakaAssignments.find((w) => w.role === 'Waka Kesiswaan')?.teacherCode || null,
  );
  return {
    className,
    academicYear: st.academicYear || SCHOOL_IDENTITY.defaultAcademicYear,
    semester: st.semesterLabel || SCHOOL_IDENTITY.defaultSemester,
    teacherName: walas.name,
    teacherNip: walas.nip,
    principalName: TATIB_2026_META.principalName,
    principalNip: TATIB_2026_META.principalNip,
    wakaKesiswaanName: wakaKes?.name || TATIB_2026_META.kesiswaanName,
    pembinaOsisName: 'Mufidah, S.Pd.',
    studentCount: '36 siswa',
    kataPengantar: `Puji dan syukur senantiasa kami panjatkan ke hadirat Tuhan Yang Maha Esa atas rahmat-Nya sehingga Laporan Program Kerja Wali Kelas ${className} Tahun Pelajaran ${st.academicYear} di SMAN 2 Buay Bahuga dapat tersusun dengan baik.\n\nProgram kerja ini menjadi pedoman wali kelas dalam membina, mendampingi, serta memantau perkembangan akademik dan karakter peserta didik. Terima kasih kepada Kepala Sekolah, Wakil Kepala Sekolah Bidang Kurikulum dan Kesiswaan, dewan guru, staf tata usaha, serta seluruh peserta didik kelas ${className}.`,
    latarBelakang: `Wali kelas merupakan orang tua peserta didik di lingkungan sekolah yang bertugas mengawasi, membimbing, memotivasi, serta menjembatani komunikasi antara sekolah dan orang tua. Di SMAN 2 Buay Bahuga, sinergi wali kelas bersama Guru BK dan Waka Kesiswaan menjadi kunci terciptanya suasana kelas yang tertib, nyaman, dan kondusif bagi pembelajaran.`,
    dasarHukum:
      '1. UU RI Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional.\n2. Surat Keputusan Mendiknas RI Nomor 060/U/1993.\n3. Permendiknas Nomor 19, 24, dan 41 Tahun 2007 tentang Standar Pengelolaan & Proses.\n4. Keputusan Kepala SMAN 2 Buay Bahuga tentang Pembagian Tugas Guru dan Tugas Tambahan.',
    tujuan:
      '1. Membantu peserta didik mengenali dan mengoptimalkan potensi dirinya.\n2. Memperlancar komunikasi antara siswa, orang tua/wali, dan sekolah.\n3. Membantu penegakan tata tertib dan disiplin positif di kelas.\n4. Menata administrasi serta kebersihan lingkungan kelas secara berkesinambungan.',
    strategi: '1. Bimbingan langsung tatap muka\n2. Kegiatan harian / piket kelas\n3. Pertemuan mingguan & pembinaan wali kelas\n4. Kunjungan rumah (Home Visit) bila diperlukan',
    target:
      '1. Peserta didik belajar dengan aman dan nyaman.\n2. Peserta didik mencapai ketuntasan belajar yang optimal.\n3. Tingkat kenaikan kelas mencapai 100%.\n4. Menurunnya pelanggaran tata tertib dan meningkatnya prestasi kelas.',
    ketuaKelas: '',
    wakilKetuaKelas: '',
    sekretaris: '',
    bendahara: '',
    seksiBidang: 'Kerohanian: ...\nKebersihan: ...\nKeamanan: ...\nPerlengkapan: ...\nKerapihan: ...\nKeindahan: ...',
    programAwal: '1. Pendataan awal siswa\n2. Pembentukan pengurus kelas & seksi bidang\n3. Penyusunan jadwal piket kelas dan tata tertib kelas',
    programHarian: '✓ Pembersihan ruang kelas oleh petugas piket\n✓ Pengecekan kehadiran dan kerapihan seragam\n✓ Penutupan ruang kelas saat jam pulang',
    programMingguan: '✓ Kebersihan ruang dan taman kelas\n✓ Rekapitulasi kehadiran siswa mingguan\n✓ Pelaporan dan koordinasi bersama Guru BK',
    programBulanan: '✓ Rekapitulasi kehadiran & poin pelanggaran bulanan\n✓ Tindak lanjut pembinaan dan home visit bila perlu\n✓ Penyusunan laporan bulanan wali kelas',
    programSemester: '✓ Pendampingan evaluasi belajar & pengisian rapor\n✓ Pembagian rapor kepada orang tua/wali\n✓ Partisipasi aktif classmeeting dan kegiatan sekolah',
    penutup: `Demikian Laporan Program Kerja Wali Kelas ${className} ini disusun sebagai acuan pelaksanaan tugas pembinaan kelas selama satu tahun pelajaran. Kritik dan saran yang membangun sangat diharapkan demi peningkatan mutu layanan pendidikan di SMAN 2 Buay Bahuga.`,
  };
}

export function LaporanWaliKelasPanel({ user, defaultClass = 'X7' }: LaporanWaliKelasPanelProps) {
  const { isConnected: driveConnected, connect: connectDrive, markUnauthorized } = useGoogleDrive();
  const [form, setForm] = useState<LaporanWaliKelasData>(() => buildInitialData(defaultClass));
  const [aiGenerating, setAiGenerating] = useState(false);
  const [uploadingDrive, setUploadingDrive] = useState(false);
  const [savingSupabase, setSavingSupabase] = useState(false);
  const [savedDocId, setSavedDocId] = useState<string | null>(null);
  const [driveUrl, setDriveUrl] = useState<string | null>(null);
  const [notice, setNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  const [availableClasses, setAvailableClasses] = useState<string[]>(() => {
    const list = loadPembagianTugasState().homeroomAssignments.map((h) => h.className);
    return list.length > 0 ? list : HOMEROOM_CLASSES;
  });

  useEffect(() => {
    return subscribePembagianTugas((st) => {
      const list = st.homeroomAssignments.map((h) => h.className);
      if (list.length > 0) setAvailableClasses(list);
      const walas = getDefaultWaliKelasName(st, form.className);
      const wakaKes = getTeacherByCode(
        st.teachers,
        st.wakaAssignments.find((w) => w.role === 'Waka Kesiswaan')?.teacherCode || null,
      );
      setForm((prev) => ({
        ...prev,
        academicYear: st.academicYear,
        semester: st.semesterLabel,
        teacherName: walas.name || prev.teacherName,
        teacherNip: walas.nip || prev.teacherNip,
        wakaKesiswaanName: wakaKes?.name || prev.wakaKesiswaanName,
      }));
    });
  }, [form.className]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    void (async () => {
      try {
        const res = await apiFetch<{
          data: Array<{
            id: string;
            content_json?: { form?: Partial<LaporanWaliKelasData> };
          }>;
          migrationMissing?: boolean;
        }>('/api/app-documents?docType=laporan_wali_kelas');
        if (!active || res.migrationMissing || !Array.isArray(res.data) || res.data.length === 0) {
          return;
        }
        const latest = res.data[0];
        if (latest.content_json?.form) {
          setSavedDocId(latest.id);
          setForm((prev) => ({
            ...prev,
            ...latest.content_json!.form,
          }));
        }
      } catch {
        // Silent load fallback — keep local initial state
      }
    })();
    return () => {
      active = false;
    };
  }, [user?.id]);

  async function handleSaveToSupabase() {
    if (!user) {
      setNotice({
        variant: 'warning',
        message: 'Silakan masuk terlebih dahulu untuk menyimpan laporan ke Supabase.',
      });
      return;
    }
    setSavingSupabase(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ document?: { id: string }; message: string }>(
        '/api/app-documents',
        {
          method: 'POST',
          body: JSON.stringify({
            id: savedDocId || undefined,
            docType: 'laporan_wali_kelas',
            title: `Laporan Wali Kelas ${form.className} — TP ${form.academicYear}`,
            className: form.className,
            academicYear: form.academicYear,
            contentJson: { form },
          }),
        },
      );
      if (res.document?.id) {
        setSavedDocId(res.document.id);
      }
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan laporan ke Supabase.';
      const isMigration = msg.includes('010') || msg.toLowerCase().includes('migrasi');
      setNotice({ variant: isMigration ? 'warning' : 'error', message: msg });
    } finally {
      setSavingSupabase(false);
    }
  }

  function handleChangeClass(cls: string) {
    const st = loadPembagianTugasState();
    const walas = getDefaultWaliKelasName(st, cls);
    setForm((prev) => ({
      ...prev,
      className: cls,
      teacherName: walas.name || user?.fullName || prev.teacherName,
      teacherNip: walas.nip || user?.nip || prev.teacherNip,
    }));
  }

  async function handleGenerateWithAi() {
    setAiGenerating(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ content: string }>('/api/ai/generate', {
        method: 'POST',
        body: JSON.stringify({
          taskType: 'laporan_wali_kelas',
          prompt: `Susun ulang narasi resmi Laporan Program Kerja Wali Kelas ${form.className} SMAN 2 Buay Bahuga Tahun Pelajaran ${form.academicYear} (Semester ${form.semester}), Wali Kelas ${form.teacherName}, jumlah siswa ${form.studentCount}. Berikan teks rapi untuk: Kata Pengantar, Latar Belakang, Program Harian/Mingguan/Bulanan, dan Penutup.`,
          context: {
            Kelas: form.className,
            WaliKelas: form.teacherName,
            TahunPelajaran: form.academicYear,
            JumlahSiswa: form.studentCount,
          },
        }),
      });
      const text = (res.content || '').trim();
      if (text) {
        setForm((prev) => ({
          ...prev,
          latarBelakang: text.slice(0, 1200),
          penutup: `${prev.penutup}\n\n[Ringkasan Arahan AI]\n${text.slice(0, 600)}`,
        }));
        setNotice({
          variant: 'success',
          message: 'Draf laporan berhasil disusun dengan bantuan AI. Silakan periksa & sesuaikan sebelum mengunduh PDF/Word.',
        });
      }
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyusun laporan dengan AI.',
      });
    } finally {
      setAiGenerating(false);
    }
  }

  async function handleSaveToDrive() {
    setUploadingDrive(true);
    setNotice(null);
    try {
      const connected = driveConnected ? true : await connectDrive();
      if (!connected) {
        setNotice({ variant: 'warning', message: 'Koneksi Google Drive pribadi diperlukan untuk menyimpan laporan.' });
        return;
      }
      const pdfPack = buildLaporanWaliKelasPdfBlob(form);
      const wordPack = await buildLaporanWaliKelasWordBlob(form);
      const uploadedPdf = await uploadBlobToUserDrive({
        blob: pdfPack.blob,
        fileName: pdfPack.fileName,
        mimeType: 'application/pdf',
        category: 'dokumen',
        description: `Laporan Program Kerja Wali Kelas ${form.className} TP ${form.academicYear}`,
      });
      await uploadBlobToUserDrive({
        blob: wordPack.blob,
        fileName: wordPack.fileName,
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        category: 'dokumen',
        description: `Laporan Program Kerja Wali Kelas ${form.className} TP ${form.academicYear} (Word)`,
      });
      setDriveUrl(uploadedPdf.webViewLink || null);
      setNotice({
        variant: 'success',
        message: 'Laporan Wali Kelas (PDF & Word) berhasil disimpan ke Google Drive pribadi Anda.',
      });
    } catch (err) {
      if (isDriveUnauthorizedError(err)) {
        markUnauthorized();
      }
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal menyimpan laporan ke Google Drive.',
      });
    } finally {
      setUploadingDrive(false);
    }
  }

  const waUrl = buildWhatsAppShareUrl(
    '',
    [
      `*LAPORAN PROGRAM KERJA WALI KELAS ${form.className}*`,
      `SMAN 2 Buay Bahuga — TP ${form.academicYear} (${form.semester})`,
      `Wali Kelas: ${form.teacherName}`,
      driveUrl ? `Tautan Google Drive: ${driveUrl}` : 'Dokumen PDF/Word siap dibagikan.',
    ].join('\n'),
  );

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Laporan Program Kerja Wali Kelas (Format Resmi BAB I–IV)
            </h3>
            <p className="text-xs text-slate-600">
              Nama Wali Kelas &amp; Waka Kesiswaan terhubung otomatis dari Waka Kurikulum. File disimpan ke Google Drive pribadi Anda.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => void handleGenerateWithAi()}
              disabled={aiGenerating}
              className="inline-flex items-center gap-1 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {aiGenerating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              <span>Bantu Susun AI</span>
            </button>
            <button
              type="button"
              onClick={() => exportLaporanWaliKelasPdf(form)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh PDF</span>
            </button>
            <button
              type="button"
              onClick={() => void exportLaporanWaliKelasWord(form)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Unduh Word</span>
            </button>
            <button
              type="button"
              onClick={() => void handleSaveToSupabase()}
              disabled={savingSupabase}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 cursor-pointer"
            >
              {savingSupabase ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Database className="h-3.5 w-3.5" />}
              <span>Simpan ke Supabase</span>
            </button>
            <button
              type="button"
              onClick={() => void handleSaveToDrive()}
              disabled={uploadingDrive}
              className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-50 cursor-pointer"
            >
              {uploadingDrive ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CloudUpload className="h-3.5 w-3.5" />}
              <span>Simpan Drive</span>
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Kirim WA</span>
            </a>
          </div>
        </div>
      </div>

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* Identitas Cover & Struktur Pengurus */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
          <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wide">Identitas Cover &amp; Pejabat</h4>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Kelas Binaan</label>
              <select
                value={form.className}
                onChange={(e) => handleChangeClass(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
              >
                {availableClasses.map((c) => <option key={c} value={c}>Kelas {c}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Jumlah Siswa</label>
              <input value={form.studentCount} onChange={(e) => setForm({ ...form, studentCount: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Nama Wali Kelas</label>
              <input value={form.teacherName} onChange={(e) => setForm({ ...form, teacherName: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">NIP Wali Kelas</label>
              <input value={form.teacherNip} onChange={(e) => setForm({ ...form, teacherNip: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Wakasek Kesiswaan</label>
              <input value={form.wakaKesiswaanName} onChange={(e) => setForm({ ...form, wakaKesiswaanName: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-600">Pembina OSIS</label>
              <input value={form.pembinaOsisName} onChange={(e) => setForm({ ...form, pembinaOsisName: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
          <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wide">BAB II — Pengurus Kelas {form.className}</h4>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <input placeholder="Ketua Kelas" value={form.ketuaKelas} onChange={(e) => setForm({ ...form, ketuaKelas: e.target.value })} className="rounded border border-slate-300 px-2.5 py-1.5" />
            <input placeholder="Wakil Ketua Kelas" value={form.wakilKetuaKelas} onChange={(e) => setForm({ ...form, wakilKetuaKelas: e.target.value })} className="rounded border border-slate-300 px-2.5 py-1.5" />
            <input placeholder="Sekretaris" value={form.sekretaris} onChange={(e) => setForm({ ...form, sekretaris: e.target.value })} className="rounded border border-slate-300 px-2.5 py-1.5" />
            <input placeholder="Bendahara" value={form.bendahara} onChange={(e) => setForm({ ...form, bendahara: e.target.value })} className="rounded border border-slate-300 px-2.5 py-1.5" />
          </div>
          <textarea
            rows={4}
            value={form.seksiBidang}
            onChange={(e) => setForm({ ...form, seksiBidang: e.target.value })}
            placeholder="Daftar seksi bidang (Kerohanian, Kebersihan, Keamanan, dll.)"
            className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
          />
        </div>
      </div>

      {/* Editor Isi BAB I, III, IV */}
      <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3 text-xs">
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block font-bold text-navy-900">Kata Pengantar</label>
            <textarea rows={4} value={form.kataPengantar} onChange={(e) => setForm({ ...form, kataPengantar: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
          </div>
          <div>
            <label className="mb-1 block font-bold text-navy-900">BAB I — Latar Belakang</label>
            <textarea rows={4} value={form.latarBelakang} onChange={(e) => setForm({ ...form, latarBelakang: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
          </div>
          <div>
            <label className="mb-1 block font-bold text-navy-900">Program Harian</label>
            <textarea rows={3} value={form.programHarian} onChange={(e) => setForm({ ...form, programHarian: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
          </div>
          <div>
            <label className="mb-1 block font-bold text-navy-900">Program Mingguan</label>
            <textarea rows={3} value={form.programMingguan} onChange={(e) => setForm({ ...form, programMingguan: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
          </div>
          <div>
            <label className="mb-1 block font-bold text-navy-900">Program Bulanan</label>
            <textarea rows={3} value={form.programBulanan} onChange={(e) => setForm({ ...form, programBulanan: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
          </div>
          <div>
            <label className="mb-1 block font-bold text-navy-900">BAB IV — Penutup</label>
            <textarea rows={3} value={form.penutup} onChange={(e) => setForm({ ...form, penutup: e.target.value })} className="w-full rounded border border-slate-300 px-2.5 py-1.5" />
          </div>
        </div>
        <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
          <p className="font-bold text-navy-900">15 Rincian Tugas Resmi Wali Kelas (otomatis terlampir di PDF &amp; Word)</p>
          <p className="mt-1 text-[11px] text-slate-600 line-clamp-2">
            {OFFICIAL_WALI_KELAS_DUTIES.slice(0, 4).join(' · ')} ... (+11 tugas resmi lainnya)
          </p>
        </div>
      </div>
    </div>
  );
}
