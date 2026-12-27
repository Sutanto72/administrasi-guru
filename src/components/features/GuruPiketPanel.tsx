import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Download,
  FileText,
  Loader2,
  RefreshCw,
  Save,
  Search,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { CLASSROOM_NAMES, SCHOOL_IDENTITY, formatIndonesianDateOnly } from '../../lib/constants';
import { getMenuTheme } from '../../lib/menuColors';
import {
  exportAgreementOrMinutesPdf,
  exportDocumentToWord,
  exportLeavePermissionPdf,
} from '../../lib/exports';
import type { AuthUser, StudentRecord } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { AbsensiGuruPanel } from './AbsensiGuruPanel';
import { LaporanGuruPiketPanel } from './LaporanGuruPiketPanel';

interface GuruPiketPanelProps {
  user: AuthUser | null;
  dbConnected: boolean;
  defaultClass?: string;
  onOpenLogin: () => void;
  onOpenSetup?: () => void;
}

interface AvailableClassOption {
  name: string;
  count: number;
}

function canonicalClassKey(value: string): string {
  return String(value || '')
    .trim()
    .toUpperCase()
    .replace(/[\s._-]+/g, '');
}

type RecordType =
  | 'Izin Pulang'
  | 'Pelanggaran Tata Tertib'
  | 'Terlambat'
  | 'Alpa'
  | 'Sakit'
  | 'Izin';

interface LeaveRow {
  id: string;
  student_id: string;
  leave_date: string;
  leave_time: string;
  return_time?: string | null;
  purpose: string;
  destination?: string | null;
  approved_by_name: string;
  notes?: string | null;
  students?: { full_name: string; nisn?: string | null; class_name: string } | null;
}

interface IncidentRow {
  id: string;
  student_id: string;
  incident_date: string;
  incident_type: string;
  location?: string | null;
  chronology: string;
  initial_action?: string | null;
  is_confidential_bk?: boolean;
  recorded_by_name?: string | null;
  students?: { full_name: string; class_name: string } | null;
}

interface LateRow {
  id: string;
  arrival_date: string;
  arrival_time: string;
  reason?: string | null;
  action_taken?: string | null;
  duty_teacher_name?: string | null;
  students?: { full_name: string; class_name: string } | null;
}

function getCurrentTimeHHMM(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function buildAutoAgreementText(params: {
  docMode: 'perjanjian' | 'berita_acara';
  studentName: string;
  nisn: string;
  className: string;
  dateText: string;
  location: string;
  chronology: string;
  initialAction: string;
  dutyTeacherName: string;
}): string {
  if (params.docMode === 'berita_acara') {
    return [
      `Pada hari ini, tanggal ${params.dateText}, telah dibuat Berita Acara Kejadian terkait pelanggaran tata tertib sekolah di ${SCHOOL_IDENTITY.schoolName}.`,
      '',
      `IDENTITAS PESERTA DIDIK`,
      `Nama Lengkap   : ${params.studentName}`,
      `NISN           : ${params.nisn || '-'}`,
      `Kelas          : ${params.className}`,
      `Lokasi Kejadian: ${params.location || 'Lingkungan SMAN 2 Buay Bahuga'}`,
      '',
      `KRONOLOGI KEJADIAN`,
      params.chronology || '[Uraian kronologi kejadian]',
      '',
      `TINDAKAN AWAL & PEMBINAAN`,
      params.initialAction || 'Diberikan arahan, klarifikasi faktual, dan pembinaan awal oleh Guru Piket.',
      '',
      `PETUGAS PENCATAT`,
      `Guru Piket: ${params.dutyTeacherName}`,
      '',
      'Demikian berita acara kejadian ini dibuat dengan sebenar-benarnya sebagai dokumentasi dan dasar pembinaan bersama Wali Kelas, Guru BK, dan Orang Tua/Wali.',
    ].join('\n');
  }

  return [
    `SURAT PERNYATAAN & PERJANJIAN PEMBINAAN SISWA`,
    '',
    `Saya yang bertanda tangan di bawah ini:`,
    `Nama Lengkap : ${params.studentName}`,
    `NISN         : ${params.nisn || '-'}`,
    `Kelas        : ${params.className}`,
    '',
    `Dengan penuh kesadaran menyatakan telah melakukan pelanggaran tata tertib sekolah pada tanggal ${params.dateText} di ${params.location || 'lingkungan SMAN 2 Buay Bahuga'}, yaitu:`,
    `"${params.chronology || '[Uraian pelanggaran tata tertib]'}"`,
    '',
    `Sehubungan dengan hal tersebut, saya berjanji dengan sungguh-sungguh untuk:`,
    `1. Mengakui kesalahan dan tidak mengulangi perbuatan yang melanggar tata tertib sekolah.`,
    `2. Mematuhi seluruh peraturan dan tata tertib yang berlaku di ${SCHOOL_IDENTITY.schoolName}.`,
    `3. Bersedia mengikuti arahan dan pembinaan dari Guru Piket (${params.dutyTeacherName}), Wali Kelas, Guru BK, serta Orang Tua/Wali.`,
    `4. Apabila di kemudian hari saya kembali mengulangi pelanggaran serupa, saya bersedia menerima tindak lanjut pembinaan sesuai ketentuan sekolah.`,
    '',
    'Demikian surat perjanjian ini dibuat dengan sebenar-benarnya tanpa paksaan dari pihak mana pun untuk dijadikan bukti pembinaan bersama.',
  ].join('\n');
}

export function GuruPiketPanel({
  user,
  dbConnected,
  defaultClass = '',
  onOpenLogin,
  onOpenSetup,
}: GuruPiketPanelProps) {
  const [piketSection, setPiketSection] = useState<'siswa' | 'guru' | 'laporan'>('siswa');
  const [gradeFilter, setGradeFilter] = useState<'' | 'X' | 'XI' | 'XII'>('');
  const [filterClass, setFilterClass] = useState(defaultClass);
  const [searchQuery, setSearchQuery] = useState('');
  const [allStudents, setAllStudents] = useState<StudentRecord[]>([]);
  const [availableClasses, setAvailableClasses] = useState<AvailableClassOption[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState('');

  const [recordType, setRecordType] = useState<RecordType>('Izin Pulang');
  const [recordDate, setRecordDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [recordTime, setRecordTime] = useState(() => getCurrentTimeHHMM());
  const [returnTime, setReturnTime] = useState('');
  const [purpose, setPurpose] = useState('');
  const [destination, setDestination] = useState('');
  const [location, setLocation] = useState('');
  const [chronology, setChronology] = useState('');
  const [initialAction, setInitialAction] = useState('');
  const [notes, setNotes] = useState('');
  const [isConfidentialBk, setIsConfidentialBk] = useState(false);

  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'warning' | 'info'; message: string } | null>(null);

  // Bukti fisik terakhir (untuk cetak langsung setelah simpan)
  const [lastLeavePermit, setLastLeavePermit] = useState<Parameters<typeof exportLeavePermissionPdf>[0] | null>(null);

  // Surat Perjanjian / Berita Acara (otomatis & bantuan AI)
  const [docMode, setDocMode] = useState<'perjanjian' | 'berita_acara'>('perjanjian');
  const [letterText, setLetterText] = useState('');
  const [letterAiAssisted, setLetterAiAssisted] = useState(false);
  const [generatingAi, setGeneratingAi] = useState(false);

  // Riwayat pencatatan
  const [historyTab, setHistoryTab] = useState<'izin' | 'pelanggaran' | 'terlambat'>('izin');
  const [leaves, setLeaves] = useState<LeaveRow[]>([]);
  const [incidents, setIncidents] = useState<IncidentRow[]>([]);
  const [lates, setLates] = useState<LateRow[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));
  const dutyTeacherName = user?.fullName || '[Nama Guru Piket]';

  const loadStudents = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoadingStudents(true);
    try {
      const res = await apiFetch<{
        data: StudentRecord[];
        availableClasses?: AvailableClassOption[];
      }>('/api/students');
      const rows = res.data || [];
      setAllStudents(rows);

      if (res.availableClasses && res.availableClasses.length > 0) {
        setAvailableClasses(res.availableClasses);
      } else {
        const countMap = new Map<string, number>();
        for (const s of rows) {
          const name = String(s.class_name || '').trim();
          if (!name) continue;
          countMap.set(name, (countMap.get(name) || 0) + 1);
        }
        setAvailableClasses(
          Array.from(countMap.entries())
            .sort((a, b) => a[0].localeCompare(b[0], 'id', { numeric: true }))
            .map(([name, count]) => ({ name, count })),
        );
      }
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memuat daftar siswa.' });
    } finally {
      setLoadingStudents(false);
    }
  }, [dbConnected, isStaff]);

  const loadHistory = useCallback(async () => {
    if (!dbConnected || !isStaff) return;
    setLoadingHistory(true);
    try {
      const [lvRes, incRes, ltRes] = await Promise.all([
        apiFetch<{ data: LeaveRow[] }>('/api/leave-permissions').catch(() => ({ data: [] })),
        apiFetch<{ data: IncidentRow[] }>('/api/discipline-incidents').catch(() => ({ data: [] })),
        apiFetch<{ data: LateRow[] }>('/api/late-arrivals').catch(() => ({ data: [] })),
      ]);
      setLeaves(lvRes.data || []);
      setIncidents(incRes.data || []);
      setLates(ltRes.data || []);
    } finally {
      setLoadingHistory(false);
    }
  }, [dbConnected, isStaff]);

  useEffect(() => {
    void loadStudents();
  }, [loadStudents]);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  // Gabungkan daftar kelas riil dari Supabase (beserta jumlah siswa) + kelas referensi X1–XII10
  const classOptions = useMemo(() => {
    const map = new Map<string, { name: string; count: number; key: string }>();
    for (const c of availableClasses) {
      const key = canonicalClassKey(c.name);
      if (!key) continue;
      map.set(key, { name: c.name, count: c.count, key });
    }
    for (const c of CLASSROOM_NAMES) {
      const key = canonicalClassKey(c);
      if (!map.has(key)) {
        map.set(key, { name: c, count: 0, key });
      }
    }

    const list = Array.from(map.values()).filter((item) => {
      if (!gradeFilter) return true;
      if (gradeFilter === 'XII') return item.key.startsWith('XII');
      if (gradeFilter === 'XI') return item.key.startsWith('XI') && !item.key.startsWith('XII');
      return item.key.startsWith('X') && !item.key.startsWith('XI');
    });

    const rankGrade = (k: string) => {
      if (k.startsWith('XII')) return 12;
      if (k.startsWith('XI')) return 11;
      if (k.startsWith('X')) return 10;
      return 99;
    };

    return list.sort((a, b) => {
      const ga = rankGrade(a.key);
      const gb = rankGrade(b.key);
      if (ga !== gb) return ga - gb;
      return a.name.localeCompare(b.name, 'id', { numeric: true, sensitivity: 'base' });
    });
  }, [availableClasses, gradeFilter]);

  const filteredStudents = useMemo(() => {
    let list = allStudents;

    if (gradeFilter) {
      list = list.filter((s) => {
        const k = canonicalClassKey(s.class_name || '');
        if (gradeFilter === 'XII') return k.startsWith('XII');
        if (gradeFilter === 'XI') return k.startsWith('XI') && !k.startsWith('XII');
        return k.startsWith('X') && !k.startsWith('XI');
      });
    }

    if (filterClass) {
      const targetKey = canonicalClassKey(filterClass);
      list = list.filter((s) => canonicalClassKey(s.class_name || '') === targetKey);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (s) =>
          (s.full_name || '').toLowerCase().includes(q) ||
          (s.nisn || '').toLowerCase().includes(q) ||
          (s.class_name || '').toLowerCase().includes(q),
      );
    }

    return list;
  }, [allStudents, gradeFilter, filterClass, searchQuery]);

  // Sinkronkan siswa terpilih jika kelas/filter berubah dan siswa tidak lagi ada di daftar
  useEffect(() => {
    if (selectedStudentId && !filteredStudents.some((s) => s.id === selectedStudentId)) {
      setSelectedStudentId('');
      setLetterText('');
    }
  }, [filteredStudents, selectedStudentId]);

  const selectedStudent = useMemo(
    () => allStudents.find((s) => s.id === selectedStudentId) || null,
    [allStudents, selectedStudentId],
  );

  function handleFillAutoLetter(mode: 'perjanjian' | 'berita_acara') {
    setDocMode(mode);
    if (!selectedStudent) {
      setNotice({ variant: 'warning', message: 'Pilih siswa terlebih dahulu agar data nama & kelas otomatis terisi.' });
      return;
    }
    const text = buildAutoAgreementText({
      docMode: mode,
      studentName: selectedStudent.full_name,
      nisn: selectedStudent.nisn,
      className: selectedStudent.class_name,
      dateText: formatIndonesianDateOnly(new Date(`${recordDate}T00:00:00`)),
      location: location.trim(),
      chronology: chronology.trim(),
      initialAction: initialAction.trim(),
      dutyTeacherName,
    });
    setLetterText(text);
    setLetterAiAssisted(false);
    setNotice({ variant: 'info', message: `${mode === 'perjanjian' ? 'Surat Perjanjian' : 'Berita Acara'} otomatis disusun dan siap diperiksa/dicetak.` });
  }

  async function handleGenerateAiLetter(mode: 'perjanjian' | 'berita_acara') {
    setDocMode(mode);
    if (!selectedStudent) {
      setNotice({ variant: 'warning', message: 'Pilih siswa terlebih dahulu sebelum membuat draf dengan AI.' });
      return;
    }
    if (!chronology.trim()) {
      setNotice({ variant: 'warning', message: 'Tuliskan kronologi faktual singkat agar AI dapat menyusun surat yang akurat.' });
      return;
    }
    setGeneratingAi(true);
    setNotice(null);
    const label = mode === 'perjanjian' ? 'Surat Perjanjian Pembinaan Siswa' : 'Berita Acara Kejadian Pelanggaran Tata Tertib';
    try {
      const res = await apiFetch<{ content: string }>('/api/ai/generate', {
        method: 'POST',
        body: JSON.stringify({
          taskType: 'pembinaan_siswa',
          prompt: `Susun draf resmi ${label} untuk ${SCHOOL_IDENTITY.schoolName} yang mendidik, humanis, proporsional, dan rapi (siap dicetak pada kop surat resmi). Jangan membuat diagnosis psikologis dan jangan menambahkan kejadian fiktif di luar data berikut:
- Nama Siswa: ${selectedStudent.full_name}
- NISN: ${selectedStudent.nisn}
- Kelas: ${selectedStudent.class_name}
- Tanggal: ${recordDate}
- Lokasi: ${location.trim() || 'Lingkungan SMAN 2 Buay Bahuga'}
- Kronologi Faktual: ${chronology.trim()}
- Tindakan Awal: ${initialAction.trim() || 'Arahan dan klarifikasi awal oleh Guru Piket'}
- Guru Piket: ${dutyTeacherName}`,
        }),
      });
      setLetterText(res.content);
      setLetterAiAssisted(true);
      setNotice({ variant: 'success', message: `Draf ${label} berhasil dibuat dengan bantuan AI. Silakan periksa sebelum dicetak.` });
    } catch (err) {
      // Fallback ke draf otomatis agar guru tetap bisa mencetak meskipun AI sedang sibuk
      handleFillAutoLetter(mode);
      setNotice({
        variant: 'warning',
        message: `${err instanceof Error ? err.message : 'Layanan AI sedang sibuk.'} Draf otomatis standar telah disiapkan agar tetap bisa langsung dicetak.`,
      });
    } finally {
      setGeneratingAi(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedStudent) {
      setNotice({ variant: 'warning', message: 'Pilih siswa terlebih dahulu dari daftar.' });
      return;
    }

    setSaving(true);
    setNotice(null);

    try {
      if (recordType === 'Izin Pulang') {
        if (!purpose.trim() || !destination.trim()) {
          setNotice({ variant: 'warning', message: 'Keperluan dan tujuan izin pulang wajib diisi.' });
          setSaving(false);
          return;
        }
        const liveTime = recordTime || getCurrentTimeHHMM();
        const res = await apiFetch<{ message: string }>('/api/leave-permissions', {
          method: 'POST',
          body: JSON.stringify({
            student_id: selectedStudent.id,
            leave_date: recordDate,
            leave_time: liveTime,
            return_time: returnTime || null,
            purpose: purpose.trim(),
            destination: destination.trim(),
            approved_by_name: dutyTeacherName,
            notes: notes.trim() || null,
          }),
        });
        const permitData = {
          studentName: selectedStudent.full_name,
          nisn: selectedStudent.nisn,
          className: selectedStudent.class_name,
          purpose: purpose.trim(),
          destination: destination.trim(),
          leaveDate: recordDate,
          leaveTime: liveTime,
          returnTime: returnTime || null,
          dutyTeacherName,
          notes: notes.trim() || null,
        };
        setLastLeavePermit(permitData);
        setNotice({ variant: 'success', message: res.message });
        setPurpose('');
        setDestination('');
        setReturnTime('');
        setNotes('');
        setRecordTime(getCurrentTimeHHMM());
        setHistoryTab('izin');
        await loadHistory();
      } else if (recordType === 'Pelanggaran Tata Tertib') {
        if (chronology.trim().length < 5) {
          setNotice({ variant: 'warning', message: 'Uraian kronologi kejadian minimal 5 karakter.' });
          setSaving(false);
          return;
        }
        const res = await apiFetch<{ message: string }>('/api/discipline-incidents', {
          method: 'POST',
          body: JSON.stringify({
            student_id: selectedStudent.id,
            incident_type: 'Pelanggaran Tata Tertib',
            location: location.trim() || undefined,
            chronology: chronology.trim(),
            initial_action: initialAction.trim() || undefined,
            is_confidential_bk: isConfidentialBk,
          }),
        });
        if (!letterText.trim()) {
          setLetterText(
            buildAutoAgreementText({
              docMode: 'perjanjian',
              studentName: selectedStudent.full_name,
              nisn: selectedStudent.nisn,
              className: selectedStudent.class_name,
              dateText: formatIndonesianDateOnly(new Date(`${recordDate}T00:00:00`)),
              location: location.trim(),
              chronology: chronology.trim(),
              initialAction: initialAction.trim(),
              dutyTeacherName,
            }),
          );
          setDocMode('perjanjian');
        }
        setNotice({ variant: 'success', message: `${res.message} Draf Surat Perjanjian siap dicetak di bawah.` });
        setHistoryTab('pelanggaran');
        await loadHistory();
      } else if (recordType === 'Terlambat') {
        const res = await apiFetch<{ message: string }>('/api/late-arrivals', {
          method: 'POST',
          body: JSON.stringify({
            student_id: selectedStudent.id,
            arrival_date: recordDate,
            arrival_time: recordTime || getCurrentTimeHHMM(),
            reason: chronology.trim() || 'Terlambat hadir di sekolah',
            action_taken: initialAction.trim() || 'Pembinaan & dicatat Guru Piket',
            duty_teacher_name: dutyTeacherName,
          }),
        });
        setChronology('');
        setInitialAction('');
        setNotice({ variant: 'success', message: res.message });
        setHistoryTab('terlambat');
        await loadHistory();
      } else {
        const code = recordType === 'Alpa' ? 'A' : recordType === 'Sakit' ? 'S' : 'I';
        const res = await apiFetch<{ message: string; alertCreated?: string | null }>('/api/attendance/daily', {
          method: 'POST',
          body: JSON.stringify({
            student_id: selectedStudent.id,
            attendance_date: recordDate,
            status: code,
            notes: chronology.trim() || notes.trim() || null,
          }),
        });
        setChronology('');
        setNotes('');
        setNotice({
          variant: res.alertCreated ? 'warning' : 'success',
          message: res.message,
        });
      }
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan pencatatan Guru Piket.' });
    } finally {
      setSaving(false);
    }
  }

  function handlePrintAgreementPdf() {
    if (!selectedStudent || !letterText.trim()) return;
    exportAgreementOrMinutesPdf({
      docTitle: docMode === 'perjanjian' ? 'Surat Perjanjian Siswa' : 'Berita Acara Kejadian',
      studentName: selectedStudent.full_name,
      nisn: selectedStudent.nisn,
      className: selectedStudent.class_name,
      dateText: formatIndonesianDateOnly(new Date(`${recordDate}T00:00:00`)),
      bodyText: letterText,
      dutyTeacherName,
      isAiAssisted: letterAiAssisted,
    });
  }

  async function handlePrintAgreementWord() {
    if (!selectedStudent || !letterText.trim()) return;
    await exportDocumentToWord(
      docMode === 'perjanjian' ? 'Surat Perjanjian Pembinaan Siswa' : 'Berita Acara Kejadian',
      `Siswa: ${selectedStudent.full_name} · Kelas ${selectedStudent.class_name} · NISN: ${selectedStudent.nisn || '-'}`,
      letterText,
      {
        teacherName: dutyTeacherName,
        isAiAssisted: letterAiAssisted,
      },
    );
  }

  if (!isStaff) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-3 text-center">
        <UserCheck className="mx-auto h-8 w-8 text-navy-900" />
        <h3 className="text-base font-bold text-navy-900">Pencatatan Guru Piket Khusus Guru &amp; Staf</h3>
        <p className="text-xs text-slate-600 max-w-md mx-auto">
          Masuk dengan akun guru yang sedang bertugas piket agar nama Guru Piket terisi otomatis pada surat izin pulang dan berita acara.
        </p>
        <button
          type="button"
          onClick={onOpenLogin}
          className="rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
        >
          Masuk Akun Guru
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Sub-Menu Guru Piket: Layanan Siswa & Kehadiran Guru */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setPiketSection('siswa')}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              piketSection === 'siswa'
                ? 'bg-navy-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Layanan Siswa (Izin Pulang, Pelanggaran &amp; Terlambat)
          </button>
          <button
            type="button"
            onClick={() => setPiketSection('guru')}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              piketSection === 'guru'
                ? 'bg-navy-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Kehadiran Guru (Terhubung ke Waka Kurikulum)
          </button>
          <button
            type="button"
            onClick={() => setPiketSection('laporan')}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              piketSection === 'laporan'
                ? 'bg-navy-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Laporan Guru Piket (AI · Foto · PDF · Word · Drive)
          </button>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-mono text-navy-900">
          <Clock className="h-3.5 w-3.5 text-gold-500" />
          <span>{recordDate} · {recordTime} WIB</span>
        </div>
      </div>

      {piketSection === 'laporan' ? (
        <LaporanGuruPiketPanel user={user} />
      ) : piketSection === 'guru' ? (
        <AbsensiGuruPanel
          mode="piket"
          user={user}
          dbConnected={dbConnected}
          onOpenLogin={onOpenLogin}
          onOpenSetup={onOpenSetup}
        />
      ) : (
        <>
      {/* Header & Pemilih Siswa Mandiri (tidak tergantung tab Guru Mapel!) */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Pencatatan Guru Piket — Izin Pulang, Pelanggaran &amp; Terlambat
            </h3>
            <p className="text-xs text-slate-500">
              Guru Piket aktif otomatis: <strong className="text-navy-900">{dutyTeacherName}</strong> · Data terhubung langsung ke Wali Kelas, BK, &amp; Waka Kesiswaan.
            </p>
          </div>
          <p className="text-[11px] font-medium text-slate-500">
            Total siswa aktif dimuat: <strong className="text-navy-900">{allStudents.length}</strong> siswa · {availableClasses.length} kelas terisi
          </p>
        </div>

        {/* Filter Tingkat, Pilih Kelas (dengan jumlah siswa live) & Cari Nama */}
        <div className="space-y-3 rounded-md border border-slate-200 bg-slate-50 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold text-slate-600 mr-1">Tingkat:</span>
              {([
                { id: '' as const, label: 'Semua' },
                { id: 'X' as const, label: 'Tingkat X' },
                { id: 'XI' as const, label: 'Tingkat XI' },
                { id: 'XII' as const, label: 'Tingkat XII' },
              ]).map((g) => (
                <button
                  key={g.label}
                  type="button"
                  onClick={() => {
                    setGradeFilter(g.id);
                    setFilterClass('');
                  }}
                  className={`rounded border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                    gradeFilter === g.id
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
            {(filterClass || gradeFilter || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setGradeFilter('');
                  setFilterClass('');
                  setSearchQuery('');
                }}
                className="text-[11px] font-semibold text-sky-700 hover:underline cursor-pointer"
              >
                Reset Filter
              </button>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                Pilih Kelas ({classOptions.length} pilihan)
              </label>
              <select
                value={filterClass}
                onChange={(e) => {
                  setFilterClass(e.target.value);
                  setSelectedStudentId('');
                }}
                className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900"
              >
                <option value="">
                  {gradeFilter ? `Semua Kelas Tingkat ${gradeFilter}` : 'Semua Kelas (X1–XII10)'}
                </option>
                {classOptions.map((c) => (
                  <option key={c.key} value={c.name}>
                    Kelas {c.name}{c.count > 0 ? ` — ${c.count} siswa` : ' (kosong)'}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-5">
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">Cari Nama / NISN Siswa</label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ketik nama atau NISN siswa..."
                  className="w-full rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs"
                />
              </div>
            </div>
            <div className="flex items-end sm:col-span-3">
              <button
                type="button"
                onClick={() => void loadStudents()}
                disabled={loadingStudents}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-navy-900/25 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingStudents ? 'animate-spin' : ''}`} />
                <span>{loadingStudents ? 'Memuat...' : `Segarkan (${filteredStudents.length})`}</span>
              </button>
            </div>
          </div>

          <p className="text-[11px] text-slate-600">
            Menampilkan <strong>{filteredStudents.length}</strong> siswa
            {filterClass ? <> di <strong>Kelas {filterClass}</strong></> : gradeFilter ? <> di <strong>Tingkat {gradeFilter}</strong></> : ' dari seluruh kelas'}.
          </p>
        </div>

        {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">Pilih Siswa *</label>
              <select
                value={selectedStudentId}
                onChange={(e) => {
                  setSelectedStudentId(e.target.value);
                  setLetterText('');
                }}
                required
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
              >
                <option value="">
                  {loadingStudents
                    ? 'Sedang memuat daftar siswa...'
                    : filteredStudents.length === 0
                    ? '-- Belum ada siswa (impor di Tata Usaha / cek filter) --'
                    : `-- Pilih siswa (${filteredStudents.length} tersedia) --`}
                </option>
                {filteredStudents.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.full_name} — {s.class_name} ({s.nisn})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Jenis Pencatatan</label>
              <select
                value={recordType}
                onChange={(e) => {
                  setRecordType(e.target.value as RecordType);
                  setRecordTime(getCurrentTimeHHMM());
                }}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900"
              >
                <option value="Izin Pulang">Izin Pulang (+ Surat Otomatis)</option>
                <option value="Pelanggaran Tata Tertib">Pelanggaran Tata Tertib (+ Surat / AI)</option>
                <option value="Terlambat">Siswa Terlambat</option>
                <option value="Alpa">Ketidakhadiran (Alpa)</option>
                <option value="Sakit">Ketidakhadiran (Sakit)</option>
                <option value="Izin">Ketidakhadiran (Izin)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Tanggal</label>
                <input
                  type="date"
                  value={recordDate}
                  onChange={(e) => setRecordDate(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-2 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Jam WIB</label>
                <input
                  type="time"
                  value={recordTime}
                  onChange={(e) => setRecordTime(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-2 py-2 text-xs font-mono"
                />
              </div>
            </div>
          </div>

          {/* FORM KHUSUS IZIN PULANG */}
          {recordType === 'Izin Pulang' && (
            <div className="grid gap-3 rounded-lg border border-sky-200 bg-sky-50/50 p-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Keperluan Izin Pulang *</label>
                <input
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="Contoh: Sakit demam / Urusan keluarga mendesak / Kontrol dokter"
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Tujuan *</label>
                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Contoh: Puskesmas Sukabumi / Rumah Orang Tua"
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Estimasi Jam Kembali (Opsional)</label>
                <input
                  type="time"
                  value={returnTime}
                  onChange={(e) => setReturnTime(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Catatan Tambahan (Opsional)</label>
                <input
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Dijemput orang tua / Wali kelas sudah dikonfirmasi"
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <p className="text-[11px] text-slate-600 sm:col-span-2">
                Guru Piket pemberi izin tercatat otomatis atas nama <strong>{dutyTeacherName}</strong>. Setelah disimpan, bukti fisik <strong>Surat Izin Pulang (PDF Kop Resmi)</strong> dapat langsung dicetak.
              </p>
            </div>
          )}

          {/* FORM KHUSUS PELANGGARAN / TERLAMBAT / KETIDAKHADIRAN */}
          {recordType !== 'Izin Pulang' && (
            <div className="space-y-3">
              {recordType === 'Pelanggaran Tata Tertib' && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Lokasi Kejadian</label>
                    <input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Contoh: Ruang Kelas X1 / Kantin / Gerbang Sekolah"
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Tindakan Awal Guru Piket</label>
                    <input
                      value={initialAction}
                      onChange={(e) => setInitialAction(e.target.value)}
                      placeholder="Contoh: Klarifikasi faktual, pembinaan lisan, pemberitahuan wali kelas"
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {recordType === 'Terlambat' ? 'Alasan Keterlambatan' : 'Kronologi Faktual / Keterangan'}
                </label>
                <textarea
                  rows={3}
                  required={recordType === 'Pelanggaran Tata Tertib'}
                  value={chronology}
                  onChange={(e) => setChronology(e.target.value)}
                  placeholder="Tuliskan kejadian secara objektif dan faktual..."
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              {recordType === 'Terlambat' && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Tindakan / Pembinaan</label>
                  <input
                    value={initialAction}
                    onChange={(e) => setInitialAction(e.target.value)}
                    placeholder="Contoh: Diberi arahan disiplin dan diizinkan masuk jam ke-2"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
              )}

              {recordType === 'Pelanggaran Tata Tertib' && (
                <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isConfidentialBk}
                    onChange={(e) => setIsConfidentialBk(e.target.checked)}
                    className="accent-navy-900"
                  />
                  <span>Tandai sebagai catatan konseling rahasia (hanya dapat dibuka oleh Guru BK dan Admin Sekolah)</span>
                </label>
              )}
            </div>
          )}

          {/* Tombol Simpan & Cetak Langsung Izin Pulang */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={saving || !dbConnected || !selectedStudentId}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Simpan {recordType}</span>
            </button>

            {recordType === 'Izin Pulang' && selectedStudent && purpose.trim() && destination.trim() && (
              <button
                type="button"
                onClick={() =>
                  exportLeavePermissionPdf({
                    studentName: selectedStudent.full_name,
                    nisn: selectedStudent.nisn,
                    className: selectedStudent.class_name,
                    purpose: purpose.trim(),
                    destination: destination.trim(),
                    leaveDate: recordDate,
                    leaveTime: recordTime || getCurrentTimeHHMM(),
                    returnTime: returnTime || null,
                    dutyTeacherName,
                    notes: notes.trim() || null,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-navy-900/25 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Cetak Bukti Surat Izin (PDF)</span>
              </button>
            )}

            {lastLeavePermit && (
              <button
                type="button"
                onClick={() => exportLeavePermissionPdf(lastLeavePermit)}
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Cetak Ulang Izin: {lastLeavePermit.studentName}</span>
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Generator Otomatis & Bantuan AI: Surat Perjanjian / Berita Acara */}
      {recordType === 'Pelanggaran Tata Tertib' && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/40 p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h4 className="text-sm font-bold text-navy-900">
                Bukti Fisik: Surat Perjanjian Siswa / Berita Acara Kejadian
              </h4>
              <p className="text-xs text-slate-600">
                Susun otomatis dari data di atas atau gunakan bantuan AI agar bahasa pembinaan rapi, edukatif, dan siap dicetak PDF/Word.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleFillAutoLetter('perjanjian')}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                Draf Surat Perjanjian
              </button>
              <button
                type="button"
                onClick={() => handleFillAutoLetter('berita_acara')}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                Draf Berita Acara
              </button>
              <button
                type="button"
                disabled={generatingAi}
                onClick={() => void handleGenerateAiLetter('perjanjian')}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                {generatingAi ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5 text-gold-500" />}
                <span>AI Surat Perjanjian</span>
              </button>
              <button
                type="button"
                disabled={generatingAi}
                onClick={() => void handleGenerateAiLetter('berita_acara')}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
              >
                {generatingAi ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5 text-gold-500" />}
                <span>AI Berita Acara</span>
              </button>
            </div>
          </div>

          <textarea
            rows={10}
            value={letterText}
            onChange={(e) => setLetterText(e.target.value)}
            placeholder="Klik salah satu tombol di atas untuk menyusun Surat Perjanjian Siswa atau Berita Acara Kejadian secara otomatis (teks dapat diedit sebelum dicetak)..."
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-xs leading-relaxed font-mono"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!selectedStudent || !letterText.trim()}
              onClick={handlePrintAgreementPdf}
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Cetak PDF Kop Resmi</span>
            </button>
            <button
              type="button"
              disabled={!selectedStudent || !letterText.trim()}
              onClick={() => void handlePrintAgreementWord()}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Unduh Word (.docx)</span>
            </button>
          </div>
        </div>
      )}

      {/* Riwayat Pencatatan Guru Piket + Cetak Ulang Bukti Fisik */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'izin' as const, label: `Izin Pulang (${leaves.length})` },
              { id: 'pelanggaran' as const, label: `Pelanggaran (${incidents.length})` },
              { id: 'terlambat' as const, label: `Terlambat (${lates.length})` },
            ].map((t, idx) => {
              const theme = getMenuTheme(idx + 3);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setHistoryTab(t.id)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    historyTab === t.id ? theme.active : theme.inactive
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => void loadHistory()}
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingHistory ? 'animate-spin' : ''}`} />
            <span>Segarkan</span>
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {historyTab === 'izin' &&
            (leaves.length === 0 ? (
              <p className="p-5 text-center text-xs text-slate-500">Belum ada catatan izin pulang siswa.</p>
            ) : (
              leaves.slice(0, 20).map((lv) => (
                <div key={lv.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-xs">
                  <div className="space-y-0.5">
                    <p className="font-bold text-navy-900">
                      {lv.students?.full_name || 'Siswa'} <span className="font-normal text-slate-500">({lv.students?.class_name || '-'})</span>
                    </p>
                    <p className="text-slate-600">
                      {lv.purpose} · Tujuan: {lv.destination || '-'}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {lv.leave_date} · Jam {String(lv.leave_time).slice(0, 5)} WIB · Guru Piket: {lv.approved_by_name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      exportLeavePermissionPdf({
                        studentName: lv.students?.full_name || 'Siswa',
                        nisn: lv.students?.nisn || null,
                        className: lv.students?.class_name || '-',
                        purpose: lv.purpose,
                        destination: lv.destination || '-',
                        leaveDate: lv.leave_date,
                        leaveTime: String(lv.leave_time).slice(0, 5),
                        returnTime: lv.return_time ? String(lv.return_time).slice(0, 5) : null,
                        dutyTeacherName: lv.approved_by_name,
                        notes: lv.notes || null,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                  >
                    <Download className="h-3 w-3" />
                    <span>Cetak Surat Izin</span>
                  </button>
                </div>
              ))
            ))}

          {historyTab === 'pelanggaran' &&
            (incidents.length === 0 ? (
              <p className="p-5 text-center text-xs text-slate-500">Belum ada catatan pelanggaran tata tertib.</p>
            ) : (
              incidents.slice(0, 20).map((inc) => (
                <div key={inc.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-xs">
                  <div className="space-y-0.5 max-w-2xl">
                    <p className="font-bold text-navy-900">
                      {inc.students?.full_name || 'Siswa'} <span className="font-normal text-slate-500">({inc.students?.class_name || '-'})</span> · {inc.incident_type}
                    </p>
                    <p className="text-slate-600">{inc.chronology}</p>
                    <p className="text-[11px] text-slate-500">
                      {inc.incident_date} · Guru: {inc.recorded_by_name || 'Guru Piket'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        exportAgreementOrMinutesPdf({
                          docTitle: 'Surat Perjanjian Siswa',
                          studentName: inc.students?.full_name || 'Siswa',
                          className: inc.students?.class_name || '-',
                          dateText: inc.incident_date,
                          dutyTeacherName: inc.recorded_by_name || dutyTeacherName,
                          bodyText: buildAutoAgreementText({
                            docMode: 'perjanjian',
                            studentName: inc.students?.full_name || 'Siswa',
                            nisn: '-',
                            className: inc.students?.class_name || '-',
                            dateText: inc.incident_date,
                            location: inc.location || '',
                            chronology: inc.chronology,
                            initialAction: inc.initial_action || '',
                            dutyTeacherName: inc.recorded_by_name || dutyTeacherName,
                          }),
                        })
                      }
                      className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                    >
                      <Download className="h-3 w-3" />
                      <span>Perjanjian</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        exportAgreementOrMinutesPdf({
                          docTitle: 'Berita Acara Kejadian',
                          studentName: inc.students?.full_name || 'Siswa',
                          className: inc.students?.class_name || '-',
                          dateText: inc.incident_date,
                          dutyTeacherName: inc.recorded_by_name || dutyTeacherName,
                          bodyText: buildAutoAgreementText({
                            docMode: 'berita_acara',
                            studentName: inc.students?.full_name || 'Siswa',
                            nisn: '-',
                            className: inc.students?.class_name || '-',
                            dateText: inc.incident_date,
                            location: inc.location || '',
                            chronology: inc.chronology,
                            initialAction: inc.initial_action || '',
                            dutyTeacherName: inc.recorded_by_name || dutyTeacherName,
                          }),
                        })
                      }
                      className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                    >
                      <FileText className="h-3 w-3" />
                      <span>Berita Acara</span>
                    </button>
                  </div>
                </div>
              ))
            ))}

          {historyTab === 'terlambat' &&
            (lates.length === 0 ? (
              <p className="p-5 text-center text-xs text-slate-500">Belum ada catatan siswa terlambat.</p>
            ) : (
              lates.slice(0, 20).map((lt) => (
                <div key={lt.id} className="px-5 py-3 text-xs space-y-0.5">
                  <p className="font-bold text-navy-900">
                    {lt.students?.full_name || 'Siswa'} <span className="font-normal text-slate-500">({lt.students?.class_name || '-'})</span>
                  </p>
                  <p className="text-slate-600">{lt.reason || 'Terlambat hadir'} {lt.action_taken ? `· Tindakan: ${lt.action_taken}` : ''}</p>
                  <p className="text-[11px] text-slate-500">
                    {lt.arrival_date} · Jam {String(lt.arrival_time).slice(0, 5)} WIB · Guru Piket: {lt.duty_teacher_name || 'Guru Piket'}
                  </p>
                </div>
              ))
            ))}
        </div>
      </div>
        </>
      )}
    </div>
  );
}
