import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Database,
  Download,
  FileSpreadsheet,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  Check,
  X,
  MessageCircle,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { CLASSROOM_NAMES, SUBJECT_NAMES } from '../../lib/constants';
import { MENU_THEMES } from '../../lib/menuColors';
import {
  downloadPrefilledStudentTemplateExcel,
  downloadStudentTemplateExcel,
  exportDataToExcel,
  exportParentSummonsPdf,
  parseExcelOrCsvFile,
  parsePastedExcelText,
  type ParsedStudentRow,
} from '../../lib/exports';
import {
  findOfficialGuruByName,
  formatGuruNipOption,
  normalizeNipDigits,
  OFFICIAL_GURU_NIP_LIST,
} from '../../lib/guruNipDirectory';
import {
  buildCompleteTuTeacherDirectory,
  inferEmploymentStatusFromNip,
  loadPembagianTugasState,
  subscribePembagianTugas,
} from '../../lib/pembagianTugasData';
import type {
  AuthUser,
  ParentSummonsRecord,
  StudentRecord,
  SystemStatus,
  TeacherRecord,
} from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';
import { TataTertibPanel } from '../features/TataTertibPanel';
import { KartuPelajarPanel } from '../features/KartuPelajarPanel';

interface TataUsahaPageProps {
  user: AuthUser | null;
  systemStatus: SystemStatus | null;
  onOpenLogin: () => void;
  onOpenSetup: () => void;
}

type TuTab = 'siswa' | 'kartu-pelajar' | 'guru' | 'tata-tertib' | 'surat' | 'profil';

export function TataUsahaPage({ user, systemStatus, onOpenLogin, onOpenSetup }: TataUsahaPageProps) {
  const [tab, setTab] = useState<TuTab>('siswa');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'warning' | 'info'; message: string } | null>(null);

  // Data
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [totalStudentsCount, setTotalStudentsCount] = useState(0);
  const [teachers, setTeachers] = useState<TeacherRecord[]>([]);
  const [summons, setSummons] = useState<ParentSummonsRecord[]>([]);

  // Filters
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [teacherSearch, setTeacherSearch] = useState('');
  const [teacherStatusFilter, setTeacherStatusFilter] = useState('');
  const [syncingTeachers, setSyncingTeachers] = useState(false);
  const [pembagianState, setPembagianState] = useState(() => loadPembagianTugasState());
  const autoSyncedTeachersRef = useRef(false);

  // Inline Delete / Bulk Clear Confirmation
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearNis, setConfirmClearNis] = useState(false);
  const [confirmDeleteAllStudents, setConfirmDeleteAllStudents] = useState(false);

  // Student Form Modal
  const [studentFormOpen, setStudentFormOpen] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [studentForm, setStudentForm] = useState({
    full_name: '',
    nis: '',
    nisn: '',
    gender: 'L' as 'L' | 'P',
    birth_place: '',
    birth_date: '',
    class_name: 'X1',
    guardian_name: '',
    guardian_phone: '',
    address: '',
    status: 'Aktif',
  });

  // Import Excel/CSV/Paste State
  const [importOpen, setImportOpen] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [previewRows, setPreviewRows] = useState<ParsedStudentRow[]>([]);
  const [replaceExistingStudents, setReplaceExistingStudents] = useState(false);
  const [importNotice, setImportNotice] = useState<{
    variant: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  // Teacher Form
  const [teacherFormOpen, setTeacherFormOpen] = useState(false);
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);
  const [customPositionInput, setCustomPositionInput] = useState('');
  const [teacherForm, setTeacherForm] = useState({
    full_name: '',
    nip: '',
    nuptk: '',
    employment_status: 'PNS',
    homeroom_class: '',
    phone: '',
    email: '',
    subject_names: [] as string[],
    assigned_classes: [] as string[],
    extra_positions: [] as string[],
  });

  const TEACHER_POSITION_PRESETS = [
    'Guru Mapel',
    'Wali Kelas',
    'Guru Piket',
    'Guru BK',
    'Waka Kurikulum',
    'Waka Kesiswaan',
    'Waka Sarpras',
    'Waka Humas',
    'Kepala Sekolah',
    'Kepala Lab',
    'Kepala Perpustakaan',
    'Pembina OSIS',
    'Pembina Ekskul',
    'Pembimbing OSN',
    'Pengawas Ujian',
  ];

  // School Profile Form
  const [schoolForm, setSchoolForm] = useState({
    name: 'SMA NEGERI 2 BUAY BAHUGA',
    npsn: '',
    address: 'Jl. Ryacudu 04, Kampung Suka Agung, Kecamatan Buay Bahuga, Kode Pos 34767',
    phone: '',
    email: 'sman02buaybahuga@gmail.com',
    principal_name: '',
    principal_nip: '',
    letterhead_header: 'PEMERINTAH PROVINSI LAMPUNG',
  });

  const dbConnected = systemStatus?.supabase.status === 'Terhubung';
  const canWriteTu = Boolean(
    user && (user.roles.includes('tata_usaha') || user.roles.includes('admin_sekolah'))
  );
  const canSyncTeachers = Boolean(
    user &&
      (user.roles.includes('tata_usaha') ||
        user.roles.includes('admin_sekolah') ||
        user.roles.includes('waka_kurikulum'))
  );
  const validImportRows = previewRows.filter((r) => !r.error && !r.isDuplicate);
  const duplicateImportRows = previewRows.filter((r) => !r.error && Boolean(r.isDuplicate));
  const invalidImportRows = previewRows.filter((r) => Boolean(r.error));

  useEffect(() => {
    return subscribePembagianTugas((next) => setPembagianState(next));
  }, []);

  const officialDirectory = useMemo(
    () => buildCompleteTuTeacherDirectory(pembagianState),
    [pembagianState],
  );

  // Gabungkan data Supabase + direktori resmi lengkap (58 guru & pegawai) agar TU selalu lengkap
  const mergedTeachers = useMemo<Array<TeacherRecord & { isLocalSeed?: boolean }>>(() => {
    const dbList: Array<TeacherRecord & { isLocalSeed?: boolean }> = teachers.map((t) => {
      const official = findOfficialGuruByName(t.full_name);
      return official && !t.nip
        ? { ...t, nip: official.nip, employment_status: inferEmploymentStatusFromNip(official.nip) }
        : t;
    });

    const normalizeNameKey = (raw: string) =>
      raw
        .toLowerCase()
        .replace(/,/g, ' ')
        .replace(/\b(s\s*\.?\s*pd\s*\.?\s*si|s\s*\.?\s*pd\s*\.?\s*i|s\s*\.?\s*pd|s\s*\.?\s*e|s\s*\.?\s*t|s\s*\.?\s*sos|s\s*\.?\s*si|s\s*\.?\s*kom|s\s*\.?\s*i\s*\.?\s*pust|m\s*\.?\s*pd\s*\.?\s*i|m\s*\.?\s*m\s*\.?\s*pd|m\s*\.?\s*pd|m\s*\.?\s*m)\b\.?/gi, ' ')
        .replace(/[^a-z0-9]/g, '')
        .replace(/fery/g, 'ferry');

    const dbNipSet = new Set(
      dbList.map((t) => normalizeNipDigits(t.nip)).filter((d) => d.length >= 8),
    );
    const dbNameSet = new Set(dbList.map((t) => normalizeNameKey(t.full_name)).filter(Boolean));

    const extras: Array<TeacherRecord & { isLocalSeed?: boolean }> = [];
    for (const off of officialDirectory) {
      const nipDigits = normalizeNipDigits(off.nip);
      const nameKey = normalizeNameKey(off.name);
      if (nipDigits.length >= 8 && dbNipSet.has(nipDigits)) continue;
      if (nameKey && dbNameSet.has(nameKey)) continue;
      extras.push({
        id: `official-${off.teacherCode ?? nameKey}`,
        full_name: off.name,
        nip: off.nip,
        nuptk: null,
        employment_status: off.employmentStatus,
        homeroom_class: off.homeroomClass,
        subject_names: off.subjectNames,
        assigned_classes: off.classNames,
        extra_positions: off.extraPositions,
        phone: null,
        email: null,
        is_active: true,
        isLocalSeed: true,
      });
    }

    return [...dbList, ...extras].sort((a, b) => a.full_name.localeCompare(b.full_name, 'id'));
  }, [teachers, officialDirectory]);

  const missingInSupabaseCount = useMemo(
    () => mergedTeachers.filter((t) => t.isLocalSeed).length,
    [mergedTeachers],
  );

  // Pencarian LIVE multi-kolom (Nama, NIP dengan/tanpa spasi, Status, Wali Kelas, Jabatan, Mapel, Kelas, Kontak)
  const filteredTeachers = useMemo(() => {
    const q = teacherSearch.trim().toLowerCase();
    const qDigits = q.replace(/\D/g, '');
    return mergedTeachers.filter((t) => {
      if (teacherStatusFilter && t.employment_status !== teacherStatusFilter) return false;
      if (!q) return true;
      const nipStr = String(t.nip || '').toLowerCase();
      const nipDigits = normalizeNipDigits(t.nip);
      const haystack = [
        t.full_name,
        nipStr,
        t.nuptk || '',
        t.employment_status || '',
        t.homeroom_class || '',
        t.email || '',
        t.phone || '',
        ...(t.extra_positions || []),
        ...(t.subject_names || []),
        ...(t.assigned_classes || []),
      ]
        .join(' ')
        .toLowerCase();
      if (haystack.includes(q)) return true;
      if (qDigits.length >= 3 && nipDigits.includes(qDigits)) return true;
      return false;
    });
  }, [mergedTeachers, teacherSearch, teacherStatusFilter]);

  async function loadAll(overrideStudentSearch?: string) {
    if (!dbConnected || !user) return;
    setLoading(true);
    try {
      if (tab === 'siswa') {
        const params = new URLSearchParams();
        const activeSearch = overrideStudentSearch !== undefined ? overrideStudentSearch : search;
        if (activeSearch) params.set('search', activeSearch);
        if (classFilter) params.set('className', classFilter);
        const res = await apiFetch<{ data: StudentRecord[]; totalActive?: number }>(`/api/students?${params.toString()}`);
        setStudents(res.data);
        if (typeof res.totalActive === 'number') setTotalStudentsCount(res.totalActive);
      } else if (tab === 'guru') {
        // Muat seluruh guru agar pencarian & penyatuan direktori resmi instan tanpa jeda
        const res = await apiFetch<{ data: TeacherRecord[] }>('/api/teachers');
        setTeachers(res.data);
      } else if (tab === 'surat') {
        const res = await apiFetch<{ data: ParentSummonsRecord[] }>('/api/parent-summons');
        setSummons(res.data);
      } else if (tab === 'profil') {
        const res = await apiFetch<{ school: Record<string, string | null> }>('/api/school');
        if (res.school) {
          setSchoolForm({
            name: res.school.name || 'SMA NEGERI 2 BUAY BAHUGA',
            npsn: res.school.npsn || '',
            address:
              res.school.address ||
              'Jl. Ryacudu 04, Kampung Suka Agung, Kecamatan Buay Bahuga, Kode Pos 34767',
            phone: res.school.phone || '',
            email: res.school.email || 'sman02buaybahuga@gmail.com',
            principal_name: res.school.principal_name || '',
            principal_nip: res.school.principal_nip || '',
            letterhead_header: res.school.letterhead_header || 'PEMERINTAH PROVINSI LAMPUNG',
          });
        }
      }
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memuat data.' });
    } finally {
      setLoading(false);
    }
  }

  async function handleSyncOfficialTeachersToSupabase(silent = false) {
    if (!dbConnected || !user || !canSyncTeachers) {
      if (!silent) {
        setNotice({
          variant: 'warning',
          message: 'Masuk sebagai akun Tata Usaha, Waka Kurikulum, atau Admin saat Supabase terhubung untuk menyimpan seluruh data guru.',
        });
      }
      return;
    }
    setSyncingTeachers(true);
    if (!silent) setNotice(null);
    try {
      const payload = {
        teachers: officialDirectory.map((t) => ({
          name: t.name,
          nip: t.nip,
          employmentStatus: t.employmentStatus,
          subjectNames: t.subjectNames,
          classNames: t.classNames,
          homeroomClass: t.homeroomClass,
          wakaRoles: t.wakaRoles,
          piketDays: t.piketDays,
          extraPositions: t.extraPositions,
        })),
      };
      const res = await apiFetch<{ message: string; updatedCount: number; insertedCount: number }>(
        '/api/curriculum/sync-to-tu',
        { method: 'POST', body: JSON.stringify(payload) },
      );
      const refreshed = await apiFetch<{ data: TeacherRecord[] }>('/api/teachers');
      setTeachers(refreshed.data);
      setNotice({
        variant: 'success',
        message: `${res.message} Total aktif di Database TU: ${refreshed.data.length} guru & pegawai.`,
      });
    } catch (err) {
      if (!silent) {
        setNotice({
          variant: 'error',
          message: err instanceof Error ? err.message : 'Gagal melengkapi data guru ke Supabase.',
        });
      }
    } finally {
      setSyncingTeachers(false);
    }
  }

  useEffect(() => {
    void loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, dbConnected, user, classFilter]);

  // Pencarian live otomatis untuk tab Database Siswa (debounce 300ms)
  useEffect(() => {
    if (tab !== 'siswa' || !dbConnected || !user) return;
    const timer = window.setTimeout(() => {
      void loadAll(search);
    }, 300);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  // Lengkapi otomatis data guru resmi ke Supabase satu kali saat TU/Admin membuka tab Guru dan data belum lengkap
  useEffect(() => {
    if (tab !== 'guru' || !dbConnected || !user || !canSyncTeachers) return;
    if (loading || syncingTeachers || autoSyncedTeachersRef.current) return;
    if (teachers.length < officialDirectory.length) {
      autoSyncedTeachersRef.current = true;
      void handleSyncOfficialTeachersToSupabase(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, dbConnected, user, canSyncTeachers, loading, teachers.length, officialDirectory.length]);

  async function handleSaveStudent(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    try {
      const payload = {
        ...studentForm,
        nis: studentForm.nis.trim(),
        birth_place: studentForm.birth_place || null,
        birth_date: studentForm.birth_date || null,
        guardian_name: studentForm.guardian_name || null,
        guardian_phone: studentForm.guardian_phone || null,
        address: studentForm.address || null,
      };
      if (editingStudentId) {
        const res = await apiFetch<{ message: string }>(`/api/students/${editingStudentId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setNotice({ variant: 'success', message: res.message });
      } else {
        const res = await apiFetch<{ message: string }>('/api/students', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setNotice({ variant: 'success', message: res.message });
      }
      setStudentFormOpen(false);
      setEditingStudentId(null);
      await loadAll();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan siswa.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteStudent(id: string) {
    setSaving(true);
    try {
      const res = await apiFetch<{ message: string }>(`/api/students/${id}`, { method: 'DELETE' });
      setNotice({ variant: 'success', message: res.message });
      setConfirmDeleteId(null);
      await loadAll();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus siswa.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleClearAllNis() {
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string; clearedCount: number }>('/api/students/clear-nis', {
        method: 'POST',
      });
      setNotice({ variant: 'success', message: res.message });
      setConfirmClearNis(false);
      await loadAll();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal mengosongkan NIS.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteAllStudents() {
    setSaving(true);
    setNotice(null);
    setImportNotice(null);
    try {
      const res = await apiFetch<{ message: string; deletedCount: number }>('/api/students/delete-all', {
        method: 'POST',
        body: JSON.stringify({ confirm: true }),
      });
      setStudents([]);
      setTotalStudentsCount(0);
      setConfirmDeleteAllStudents(false);
      setConfirmClearNis(false);
      setConfirmDeleteId(null);
      setNotice({ variant: 'success', message: res.message });
      setImportNotice({ variant: 'success', message: res.message });
      await loadAll();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menghapus seluruh database siswa.';
      setNotice({ variant: 'error', message: msg });
      setImportNotice({ variant: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    // Reset input so re-uploading the same edited file triggers onChange again
    e.target.value = '';
    if (!file) return;
    setImportNotice(null);
    try {
      const parsed = await parseExcelOrCsvFile(file);
      setPreviewRows(parsed);
      const validCount = parsed.filter((r) => !r.error && !r.isDuplicate).length;
      const dupCount = parsed.filter((r) => !r.error && Boolean(r.isDuplicate)).length;
      const errCount = parsed.filter((r) => Boolean(r.error)).length;
      if (parsed.length === 0) {
        setImportNotice({
          variant: 'warning',
          message: `File ${file.name} tidak memiliki baris data siswa. Pastikan kolom Nama, NISN, dan Kelas tersedia.`,
        });
      } else {
        setImportNotice({
          variant: errCount > 0 ? 'warning' : 'info',
          message: `Membaca ${parsed.length} baris dari ${file.name}: ${validCount} siap disimpan${dupCount > 0 ? `, ${dupCount} NISN ganda (diabaikan)` : ''}${errCount > 0 ? `, ${errCount} bermasalah` : ''}.`,
        });
      }
    } catch {
      setImportNotice({
        variant: 'error',
        message: 'Gagal membaca file Excel/CSV. Pastikan file tidak rusak dan berformat .xlsx, .xls, atau .csv.',
      });
    }
  }

  function handleParsePaste() {
    setImportNotice(null);
    const parsed = parsePastedExcelText(pasteText);
    setPreviewRows(parsed);
    if (parsed.length === 0) {
      setImportNotice({
        variant: 'warning',
        message: 'Tidak ada baris yang terbaca dari teks tempelan. Format kolom: Nama [Tab] NISN [Tab] Kelas.',
      });
    } else {
      const validCount = parsed.filter((r) => !r.error && !r.isDuplicate).length;
      const dupCount = parsed.filter((r) => !r.error && Boolean(r.isDuplicate)).length;
      const errCount = parsed.filter((r) => Boolean(r.error)).length;
      setImportNotice({
        variant: errCount > 0 ? 'warning' : 'info',
        message: `${parsed.length} baris terbaca: ${validCount} siap disimpan${dupCount > 0 ? `, ${dupCount} NISN ganda (diabaikan)` : ''}${errCount > 0 ? `, ${errCount} bermasalah` : ''}.`,
      });
    }
  }

  async function handleConfirmImport() {
    setImportNotice(null);
    if (!dbConnected) {
      setImportNotice({
        variant: 'warning',
        message: 'Supabase belum terhubung. Selesaikan konfigurasi database terlebih dahulu sebelum menyimpan data.',
      });
      return;
    }
    if (!user) {
      setImportNotice({
        variant: 'warning',
        message: 'Anda belum masuk akun. Silakan masuk menggunakan akun Tata Usaha terlebih dahulu.',
      });
      return;
    }
    if (!canWriteTu) {
      setImportNotice({
        variant: 'error',
        message: 'Akun yang sedang masuk tidak memiliki hak akses Tata Usaha atau Admin Sekolah untuk mengimpor siswa.',
      });
      return;
    }
    const validRows = previewRows.filter((r) => !r.error && !r.isDuplicate);
    if (validRows.length === 0) {
      setImportNotice({
        variant: 'error',
        message: 'Tidak ada baris valid untuk diimpor. Periksa kolom Nama, NISN (10 digit angka), dan Kelas terlebih dahulu.',
      });
      return;
    }
    setSaving(true);
    try {
      const res = await apiFetch<{
        message: string;
        insertedCount?: number;
        updatedCount?: number;
        deletedCount?: number;
        skipped?: Array<{ nisn: string; full_name: string; reason: string }>;
      }>('/api/students/import', {
        method: 'POST',
        body: JSON.stringify({
          replaceExisting: replaceExistingStudents,
          rows: validRows.map((r) => ({
            full_name: r.full_name,
            nisn: r.nisn,
            class_name: r.class_name,
            nis: r.nis || null,
            gender: r.gender || null,
            birth_place: r.birth_place || null,
            birth_date: r.birth_date || null,
            address: r.address || null,
            guardian_name: r.guardian_name || null,
            guardian_phone: r.guardian_phone || null,
          })),
        }),
      });
      const skippedCount = res.skipped?.length || 0;
      const summaryMsg =
        skippedCount > 0
          ? `${res.message} Contoh yang dilewati: ${res.skipped!
              .slice(0, 3)
              .map((s) => `${s.full_name} (${s.nisn})`)
              .join(', ')}${skippedCount > 3 ? ', dll.' : ''}`
          : res.message;
      setNotice({ variant: 'success', message: summaryMsg });
      setImportNotice({ variant: skippedCount > 0 ? 'warning' : 'success', message: summaryMsg });
      setPreviewRows([]);
      setPasteText('');
      await loadAll();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal mengimpor data siswa ke Supabase.';
      setImportNotice({ variant: 'error', message: msg });
      setNotice({ variant: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  }

  function toggleTeacherListValue(
    field: 'subject_names' | 'assigned_classes' | 'extra_positions',
    value: string,
  ) {
    setTeacherForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((item) => item !== value) : [...prev[field], value],
      };
    });
  }

  function addCustomTeacherPosition() {
    const trimmed = customPositionInput.trim();
    if (!trimmed) return;
    setTeacherForm((prev) => ({
      ...prev,
      extra_positions: prev.extra_positions.includes(trimmed)
        ? prev.extra_positions
        : [...prev.extra_positions, trimmed],
    }));
    setCustomPositionInput('');
  }

  function selectGradeClasses(gradePrefix: 'X' | 'XI' | 'XII') {
    const gradeClasses = CLASSROOM_NAMES.filter((c) => {
      if (gradePrefix === 'X') return /^X\d/.test(c);
      if (gradePrefix === 'XI') return /^XI\d/.test(c);
      return /^XII\d/.test(c);
    });
    setTeacherForm((prev) => {
      const allSelected = gradeClasses.every((c) => prev.assigned_classes.includes(c));
      if (allSelected) {
        return {
          ...prev,
          assigned_classes: prev.assigned_classes.filter((c) => !gradeClasses.includes(c)),
        };
      }
      return {
        ...prev,
        assigned_classes: Array.from(new Set([...prev.assigned_classes, ...gradeClasses])),
      };
    });
  }

  async function handleSaveTeacher(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    try {
      const payload = {
        full_name: teacherForm.full_name.trim(),
        nip: teacherForm.nip.trim() || null,
        nuptk: teacherForm.nuptk.trim() || null,
        employment_status: teacherForm.employment_status,
        homeroom_class: teacherForm.homeroom_class || null,
        phone: teacherForm.phone.trim() || null,
        email: teacherForm.email.trim() || null,
        subject_names: teacherForm.subject_names,
        assigned_classes: teacherForm.assigned_classes,
        extra_positions: teacherForm.extra_positions,
        is_active: true,
      };
      if (editingTeacherId && !editingTeacherId.startsWith('official-')) {
        const res = await apiFetch<{ message: string }>(`/api/teachers/${editingTeacherId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setNotice({ variant: 'success', message: res.message });
      } else {
        const res = await apiFetch<{ message: string }>('/api/teachers', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setNotice({ variant: 'success', message: res.message });
      }
      setTeacherFormOpen(false);
      setEditingTeacherId(null);
      setCustomPositionInput('');
      await loadAll();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan data guru.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteTeacher(id: string) {
    setSaving(true);
    try {
      const res = await apiFetch<{ message: string }>(`/api/teachers/${id}`, { method: 'DELETE' });
      setNotice({ variant: 'success', message: res.message });
      setConfirmDeleteId(null);
      await loadAll();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus data guru.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleApproveSummons(item: ParentSummonsRecord) {
    setSaving(true);
    try {
      const res = await apiFetch<{ message: string }>(`/api/parent-summons/${item.id}`, {
        method: 'PUT',
        body: JSON.stringify({ status: 'Disetujui' }),
      });
      setNotice({ variant: 'success', message: `${res.message} Surat TIDAK dikirim otomatis — silakan unduh PDF atau bagikan secara resmi.` });
      await loadAll();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyetujui surat.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveSchool(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await apiFetch<{ message: string }>('/api/school', {
        method: 'PUT',
        body: JSON.stringify(schoolForm),
      });
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan profil sekolah.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-navy-900">Ruang Tata Usaha</h2>
          <p className="mt-1 text-sm text-slate-600">
            Pusat data induk satu pintu SMAN 2 Buay Bahuga · 30 Rombel (X1–XII10) · Terhubung ke seluruh modul.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={downloadStudentTemplateExcel}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-navy-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Unduh Template Excel</span>
          </button>
        </div>
      </div>

      {!dbConnected && (
        <NoticeBanner
          variant="warning"
          title={`Database Supabase: ${systemStatus?.supabase.status || 'Belum dikonfigurasi'}`}
          message="Tidak ada data lokal/palsu yang ditampilkan. Hubungkan Supabase terlebih dahulu agar penambahan, impor Excel, pengeditan, dan penghapusan data tersimpan permanen."
          action={
            <button
              type="button"
              onClick={onOpenSetup}
              className="rounded-md border border-amber-400 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 cursor-pointer whitespace-nowrap"
            >
              Atur Supabase
            </button>
          }
        />
      )}

      {dbConnected && !user && (
        <NoticeBanner
          variant="info"
          title="Autentikasi Diperlukan"
          message="Silakan masuk sebagai akun Tata Usaha untuk mengelola data guru, siswa, dan surat panggilan orang tua."
          action={
            <button
              type="button"
              onClick={onOpenLogin}
              className="rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
            >
              Masuk Akun
            </button>
          }
        />
      )}

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {/* Sub-Navigasi Tab */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'siswa' as const, label: 'Database Siswa (30 Kelas)', theme: MENU_THEMES.blue },
          { id: 'kartu-pelajar' as const, label: 'Kartu Pelajar (ATM/KTP)', theme: MENU_THEMES.teal },
          { id: 'guru' as const, label: 'Database Guru', theme: MENU_THEMES.emerald },
          { id: 'tata-tertib' as const, label: 'Tata Tertib & Poin', theme: MENU_THEMES.rose },
          { id: 'surat' as const, label: 'Surat Panggilan Orang Tua', theme: MENU_THEMES.amber },
          { id: 'profil' as const, label: 'Profil & Kop Sekolah', theme: MENU_THEMES.indigo },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              setNotice(null);
            }}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              tab === t.id ? t.theme.active : t.theme.inactive
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: DATABASE SISWA */}
      {tab === 'siswa' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && void loadAll()}
                  placeholder="Cari nama, NIS, atau NISN..."
                  className="rounded-md border border-slate-300 bg-white py-2 pl-8 pr-8 text-sm focus:border-navy-800 focus:outline-none"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Hapus pencarian siswa"
                    className="absolute right-2 top-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="">Semua Kelas (30 Rombel)</option>
                {CLASSROOM_NAMES.map((c) => (
                  <option key={c} value={c}>
                    Kelas {c}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => void loadAll()}
                className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                Terapkan Filter
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setImportOpen((v) => !v);
                  setStudentFormOpen(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer whitespace-nowrap"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>IMPOR DATA SISWA DARI EXCEL</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingStudentId(null);
                  setStudentForm({
                    full_name: '',
                    nis: '',
                    nisn: '',
                    gender: 'L',
                    birth_place: '',
                    birth_date: '',
                    class_name: classFilter || 'X1',
                    guardian_name: '',
                    guardian_phone: '',
                    address: '',
                    status: 'Aktif',
                  });
                  setStudentFormOpen(true);
                  setImportOpen(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Siswa</span>
              </button>
              {students.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    exportDataToExcel(
                      'Data_Siswa_SMAN2_Buay_Bahuga.xlsx',
                      'Data Siswa',
                      students.map((s) => ({
                        Nama: s.full_name,
                        NISN: s.nisn,
                        Kelas: s.class_name,
                        JK: s.gender,
                        'Tempat Lahir': s.birth_place || '',
                        'Tanggal Lahir': s.birth_date ? String(s.birth_date).slice(0, 10) : '',
                        Alamat: s.address || '',
                        NIS: s.nis || '',
                        'Nama Wali': s.guardian_name || '',
                        'Kontak Wali': s.guardian_phone || '',
                        Status: s.status,
                      }))
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-navy-900 hover:bg-slate-50 cursor-pointer"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  <span>Ekspor Excel</span>
                </button>
              )}
              {canWriteTu && students.some((s) => Boolean((s.nis || '').trim())) && (
                confirmClearNis ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs">
                    <span className="font-medium text-amber-950">Kosongkan semua NIS?</span>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleClearAllNis()}
                      className="rounded bg-red-700 px-2 py-1 font-semibold text-white hover:bg-red-800 disabled:opacity-50 cursor-pointer"
                    >
                      Ya
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => setConfirmClearNis(false)}
                      className="rounded border border-slate-300 bg-white px-2 py-1 font-medium text-slate-700 cursor-pointer"
                    >
                      Batal
                    </button>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmClearNis(true)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
                  >
                    <span>Kosongkan NIS</span>
                  </button>
                )
              )}
              {canWriteTu && (totalStudentsCount > 0 || students.length > 0) && (
                confirmDeleteAllStudents ? (
                  <span className="inline-flex flex-wrap items-center gap-1.5 rounded-md border border-red-300 bg-red-50 px-2.5 py-1.5 text-xs">
                    <span className="font-semibold text-red-900">
                      Hapus semua ({totalStudentsCount || students.length} siswa)?
                    </span>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleDeleteAllStudents()}
                      className="inline-flex items-center gap-1 rounded bg-red-700 px-2.5 py-1 font-semibold text-white hover:bg-red-800 disabled:opacity-50 cursor-pointer"
                    >
                      {saving && <Loader2 className="h-3 w-3 animate-spin" />}
                      <span>Ya, Hapus Semua</span>
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => setConfirmDeleteAllStudents(false)}
                      className="rounded border border-slate-300 bg-white px-2 py-1 font-medium text-slate-700 cursor-pointer"
                    >
                      Batal
                    </button>
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => {
                      setConfirmDeleteAllStudents(true);
                      setConfirmClearNis(false);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800 hover:bg-red-100 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Hapus Semua</span>
                  </button>
                )
              )}
            </div>
          </div>

          {/* Panel Impor Excel / CSV / Tempel */}
          {importOpen && (
            <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-semibold text-navy-900">Impor Data Siswa (Excel / CSV / Salin-Tempel)</h3>
                <button type="button" onClick={() => setImportOpen(false)} className="text-slate-500 hover:text-slate-800 cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              </div>
              {canWriteTu && (
                (totalStudentsCount > 0 || students.length > 0) ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-red-200 bg-red-50/70 px-3.5 py-2.5 text-xs text-red-950">
                    <span>
                      Database saat ini masih menyimpan <strong>{totalStudentsCount || students.length} data siswa</strong>. Hapus semua terlebih dahulu agar unggah file baru jauh lebih ringan dan cepat.
                    </span>
                    {confirmDeleteAllStudents ? (
                      <span className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => void handleDeleteAllStudents()}
                          className="inline-flex items-center gap-1 rounded bg-red-700 px-2.5 py-1.5 font-semibold text-white hover:bg-red-800 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                        >
                          {saving && <Loader2 className="h-3 w-3 animate-spin" />}
                          <span>Ya, Hapus Semua</span>
                        </button>
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => setConfirmDeleteAllStudents(false)}
                          className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-700 cursor-pointer whitespace-nowrap"
                        >
                          Batal
                        </button>
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => setConfirmDeleteAllStudents(true)}
                        className="inline-flex items-center gap-1.5 rounded-md bg-red-700 px-3 py-1.5 font-semibold text-white hover:bg-red-800 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Hapus Semua Database Lama</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="rounded-md border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-xs text-emerald-900">
                    Database siswa sudah kosong. Unggahan file Excel baru akan diproses ringan dan cepat.
                  </div>
                )
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-sky-200 bg-sky-50/70 px-3.5 py-2.5 text-xs">
                <div className="text-sky-950">
                  <strong>Template Impor Lengkap:</strong> sudah memuat kolom <strong>Tempat Lahir</strong>, <strong>Tanggal Lahir</strong>, dan <strong>Alamat</strong> agar otomatis terhubung ke Kartu Pelajar dan seluruh modul.
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={downloadStudentTemplateExcel}
                    className="inline-flex items-center gap-1.5 rounded-md border border-sky-300 bg-white px-3 py-1.5 font-semibold text-navy-900 hover:bg-sky-50 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Unduh Template Kosong</span>
                  </button>
                  {students.length > 0 && (
                    <button
                      type="button"
                      onClick={() => downloadPrefilledStudentTemplateExcel(students)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-teal-700 px-3 py-1.5 font-semibold text-white hover:bg-teal-800 cursor-pointer whitespace-nowrap"
                    >
                      <FileSpreadsheet className="h-3.5 w-3.5" />
                      <span>Unduh Data Saat Ini ({students.length} siswa)</span>
                    </button>
                  )}
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700">1. Unggah File .xlsx atau .csv</label>
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={handleFileSelect}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                  <p className="text-xs text-slate-500">
                    Wajib: <strong>Nama</strong>, <strong>NISN</strong> (10 digit), <strong>Kelas</strong>. Opsional (otomatis terhubung ke Kartu Pelajar): <strong>JK</strong>, <strong>Tempat Lahir</strong>, <strong>Tanggal Lahir</strong> (YYYY-MM-DD / DD/MM/YYYY), <strong>Alamat</strong>, <strong>NIS</strong>, <strong>Nama Wali</strong>, <strong>Kontak Wali</strong>.
                  </p>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700">2. Atau Salin-Tempel Langsung dari Excel</label>
                  <textarea
                    rows={3}
                    value={pasteText}
                    onChange={(e) => setPasteText(e.target.value)}
                    placeholder="Tempel dengan atau tanpa baris judul: Nama [Tab] NISN [Tab] Kelas [Tab] JK [Tab] Tempat Lahir [Tab] Tanggal Lahir [Tab] Alamat"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleParsePaste}
                    className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                  >
                    Pratinjau Data Tempelan
                  </button>
                </div>
              </div>

              {importNotice && (
                <NoticeBanner variant={importNotice.variant} message={importNotice.message} />
              )}

              <label className="flex items-start gap-2.5 rounded-md border border-amber-200 bg-amber-50/60 px-3.5 py-2.5 text-xs text-amber-950 cursor-pointer">
                <input
                  type="checkbox"
                  checked={replaceExistingStudents}
                  onChange={(e) => setReplaceExistingStudents(e.target.checked)}
                  className="mt-0.5 accent-navy-900"
                />
                <span>
                  <strong>Ganti total seluruh database (hapus siswa lain yang tidak ada di file)</strong> — Biarkan <em>tidak dicentang</em> bila Anda hanya memperbarui/melengkapi Tempat Lahir, Tanggal Lahir, dan Alamat sebagian kelas atau menambah siswa baru. Data lama yang selnya dikosongkan tetap aman.
                </span>
              </label>

              {previewRows.length > 0 && (
                <div className="space-y-3 border-t border-slate-100 pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-semibold text-slate-700">
                      Pratinjau: <span className="text-emerald-700">{validImportRows.length} siap disimpan</span>
                      {duplicateImportRows.length > 0 && (
                        <>
                          {' '}· <span className="text-amber-700">{duplicateImportRows.length} NISN ganda (diabaikan)</span>
                        </>
                      )}{' '}
                      · <span className="text-red-700">{invalidImportRows.length} bermasalah</span>
                    </p>
                    <button
                      type="button"
                      disabled={saving || !dbConnected || !user || !canWriteTu || validImportRows.length === 0}
                      onClick={() => void handleConfirmImport()}
                      className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                    >
                      {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      <span>
                        {saving
                          ? 'Memperbarui Supabase...'
                          : replaceExistingStudents
                            ? `Simpan & Ganti dengan ${validImportRows.length} Data Terbaru`
                            : `Simpan ${validImportRows.length} Data Valid ke Supabase`}
                      </span>
                    </button>
                  </div>

                  {!dbConnected && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                      <span>Tombol simpan nonaktif karena Supabase belum terhubung ({systemStatus?.supabase.status || 'Belum dikonfigurasi'}).</span>
                      <button
                        type="button"
                        onClick={onOpenSetup}
                        className="rounded border border-amber-400 bg-white px-2.5 py-1 font-semibold text-amber-900 cursor-pointer whitespace-nowrap"
                      >
                        Atur Supabase
                      </button>
                    </div>
                  )}

                  {dbConnected && !user && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-sky-300 bg-sky-50 px-3 py-2 text-xs text-sky-900">
                      <span>Tombol simpan nonaktif karena Anda belum masuk akun Tata Usaha.</span>
                      <button
                        type="button"
                        onClick={onOpenLogin}
                        className="rounded bg-navy-900 px-2.5 py-1 font-semibold text-white cursor-pointer whitespace-nowrap"
                      >
                        Masuk Akun
                      </button>
                    </div>
                  )}

                  {dbConnected && user && !canWriteTu && (
                    <div className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-900">
                      Tombol simpan nonaktif karena akun <strong>{user.email}</strong> tidak memiliki peran <strong>Tata Usaha</strong> atau <strong>Admin Sekolah</strong>.
                    </div>
                  )}

                  {dbConnected && user && canWriteTu && validImportRows.length === 0 && (
                    <div className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-900">
                      Tidak ada baris valid untuk disimpan. Periksa kolom <strong>Nama</strong>, <strong>NISN (10 digit angka)</strong>, dan <strong>Kelas</strong> pada tabel di bawah, lalu unggah ulang file Excel yang sudah diperbaiki.
                    </div>
                  )}

                  <div className="max-h-64 overflow-auto rounded-md border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-3 py-2">Nama</th>
                          <th className="px-3 py-2">NISN</th>
                          <th className="px-3 py-2">Kelas</th>
                          <th className="px-3 py-2">JK</th>
                          <th className="px-3 py-2">Tempat, Tgl Lahir</th>
                          <th className="px-3 py-2">Alamat</th>
                          <th className="px-3 py-2">Status Validasi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {previewRows.map((row, idx) => (
                          <tr key={`${row.nisn}-${idx}`}>
                            <td className="px-3 py-2 font-medium">{row.full_name}</td>
                            <td className="px-3 py-2 font-mono">{row.nisn}</td>
                            <td className="px-3 py-2">{row.class_name}</td>
                            <td className="px-3 py-2">{row.gender || '-'}</td>
                            <td className="px-3 py-2 whitespace-nowrap">
                              {row.birth_place || row.birth_date
                                ? [row.birth_place, row.birth_date].filter(Boolean).join(', ')
                                : '-'}
                            </td>
                            <td className="px-3 py-2 max-w-[200px] truncate" title={row.address || ''}>
                              {row.address || '-'}
                            </td>
                            <td
                              className={`px-3 py-2 font-medium whitespace-nowrap ${
                                row.error
                                  ? 'text-red-700'
                                  : row.isDuplicate
                                    ? 'text-amber-700'
                                    : 'text-emerald-700'
                              }`}
                            >
                              {row.error || (row.isDuplicate ? 'NISN ganda (diabaikan)' : 'Siap Disimpan')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Form Tambah / Edit Siswa */}
          {studentFormOpen && (
            <form onSubmit={handleSaveStudent} className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-semibold text-navy-900">
                  {editingStudentId ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}
                </h3>
                <button type="button" onClick={() => setStudentFormOpen(false)} className="text-slate-500 cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap</label>
                  <input required value={studentForm.full_name} onChange={(e) => setStudentForm({ ...studentForm, full_name: e.target.value })} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">NIS (Opsional / Kosongkan)</label>
                  <input value={studentForm.nis} onChange={(e) => setStudentForm({ ...studentForm, nis: e.target.value })} placeholder="Kosongkan jika tidak diisi" className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">NISN (10 Digit)</label>
                  <input required value={studentForm.nisn} onChange={(e) => setStudentForm({ ...studentForm, nisn: e.target.value.replace(/\D/g, '').slice(0, 10) })} className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Jenis Kelamin</label>
                  <select value={studentForm.gender} onChange={(e) => setStudentForm({ ...studentForm, gender: e.target.value as 'L' | 'P' })} className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                    <option value="L">Laki-laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Kelas / Rombel</label>
                  <select value={studentForm.class_name} onChange={(e) => setStudentForm({ ...studentForm, class_name: e.target.value })} className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                    {CLASSROOM_NAMES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Status</label>
                  <select value={studentForm.status} onChange={(e) => setStudentForm({ ...studentForm, status: e.target.value })} className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                    {['Aktif', 'Mutasi Masuk', 'Mutasi Keluar', 'Lulus', 'Alumni', 'Nonaktif'].map((st) => <option key={st} value={st}>{st}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Tempat Lahir</label>
                  <input value={studentForm.birth_place} onChange={(e) => setStudentForm({ ...studentForm, birth_place: e.target.value })} placeholder="Contoh: WAY KANAN" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Tanggal Lahir</label>
                  <input type="date" value={studentForm.birth_date} onChange={(e) => setStudentForm({ ...studentForm, birth_date: e.target.value })} className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Orang Tua / Wali</label>
                  <input value={studentForm.guardian_name} onChange={(e) => setStudentForm({ ...studentForm, guardian_name: e.target.value })} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Nomor Kontak Wali</label>
                  <input value={studentForm.guardian_phone} onChange={(e) => setStudentForm({ ...studentForm, guardian_phone: e.target.value })} className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Alamat Lengkap</label>
                  <input value={studentForm.address} onChange={(e) => setStudentForm({ ...studentForm, address: e.target.value })} placeholder="Desa/Kel., Kec., Kab." className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setStudentFormOpen(false)} className="rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer">Batal</button>
                <button type="submit" disabled={saving} className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white cursor-pointer disabled:opacity-50">
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>Simpan ke Database</span>
                </button>
              </div>
            </form>
          )}

          {/* Tabel Siswa */}
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Nama Siswa</th>
                  <th className="px-4 py-3">NIS / NISN</th>
                  <th className="px-4 py-3">JK</th>
                  <th className="px-4 py-3">Kelas</th>
                  <th className="px-4 py-3">Tempat, Tgl Lahir</th>
                  <th className="px-4 py-3">Alamat</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-sm text-slate-500">Memuat data siswa dari Supabase...</td>
                  </tr>
                ) : students.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-500">
                      Belum ada data siswa yang tersimpan di Supabase. Gunakan tombol Tambah Siswa atau Impor Data Siswa dari Excel.
                    </td>
                  </tr>
                ) : (
                  students.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium text-navy-900">{s.full_name}</td>
                      <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-600">{s.nis?.trim() ? `${s.nis.trim()} · ${s.nisn}` : s.nisn}</td>
                      <td className="px-4 py-3 text-xs">{s.gender}</td>
                      <td className="px-4 py-3 font-mono text-xs font-semibold">{s.class_name}</td>
                      <td className="px-4 py-3 text-xs text-slate-700 whitespace-nowrap">
                        {s.birth_place || s.birth_date
                          ? [s.birth_place, s.birth_date ? String(s.birth_date).slice(0, 10) : ''].filter(Boolean).join(', ')
                          : <span className="text-slate-400">Belum diisi</span>}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600 max-w-[200px] truncate" title={s.address || ''}>
                        {s.address || <span className="text-slate-400">Belum diisi</span>}
                      </td>
                      <td className="px-4 py-3 text-xs">{s.status}</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        {confirmDeleteId === s.id ? (
                          <span className="inline-flex items-center gap-1.5">
                            <button type="button" onClick={() => void handleDeleteStudent(s.id)} className="rounded bg-red-700 px-2 py-1 text-xs text-white cursor-pointer">Ya, Hapus</button>
                            <button type="button" onClick={() => setConfirmDeleteId(null)} className="rounded border border-slate-300 px-2 py-1 text-xs cursor-pointer">Batal</button>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingStudentId(s.id);
                                setStudentForm({
                                  full_name: s.full_name,
                                  nis: s.nis || '',
                                  nisn: s.nisn,
                                  gender: s.gender,
                                  birth_place: s.birth_place || '',
                                  birth_date: s.birth_date || '',
                                  class_name: s.class_name,
                                  guardian_name: s.guardian_name || '',
                                  guardian_phone: s.guardian_phone || '',
                                  address: s.address || '',
                                  status: s.status,
                                });
                                setStudentFormOpen(true);
                              }}
                              className="text-slate-600 hover:text-navy-900 cursor-pointer"
                              title="Edit siswa"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(s.id)}
                              className="text-red-600 hover:text-red-800 cursor-pointer"
                              title="Hapus siswa"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: DATABASE GURU */}
      {tab === 'guru' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-4 py-2.5 text-xs text-sky-950">
            <strong>Data lengkap {officialDirectory.length} guru &amp; pegawai SMAN 2 Buay Bahuga</strong> telah dimuat dari daftar resmi Nama &amp; NIP (44 entri terverifikasi termasuk Pustakawan &amp; Tendik) serta Jadwal Pelajaran TP 2026/2027 (Kode 1–56). <strong>Wali Kelas, Jabatan, Mata Pelajaran, dan Mengajar di Kelas</strong> dapat diubah kapan saja.
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[260px] flex-1 sm:flex-none">
                <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={teacherSearch}
                  onChange={(e) => setTeacherSearch(e.target.value)}
                  placeholder="Cari nama, NIP, mapel, kelas, wali, jabatan..."
                  className="w-full rounded-md border border-slate-300 bg-white py-2 pl-8 pr-8 text-sm focus:border-navy-800 focus:outline-none"
                />
                {teacherSearch && (
                  <button
                    type="button"
                    onClick={() => setTeacherSearch('')}
                    aria-label="Hapus pencarian guru"
                    className="absolute right-2 top-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <select
                value={teacherStatusFilter}
                onChange={(e) => setTeacherStatusFilter(e.target.value)}
                className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="">Semua Status</option>
                <option value="PNS">PNS</option>
                <option value="PPPK">PPPK</option>
                <option value="GTT">GTT</option>
                <option value="Honorer">Honorer</option>
                <option value="Lainnya">Lainnya</option>
              </select>
              <span className="text-xs font-semibold text-slate-600 whitespace-nowrap">
                Menampilkan <strong className="text-navy-900">{filteredTeachers.length}</strong> dari {mergedTeachers.length} guru/pegawai
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {canSyncTeachers && dbConnected && (
                <button
                  type="button"
                  onClick={() => void handleSyncOfficialTeachersToSupabase(false)}
                  disabled={syncingTeachers}
                  className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  {syncingTeachers ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Database className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {syncingTeachers
                      ? 'Menyimpan...'
                      : missingInSupabaseCount > 0
                        ? `Simpan ${missingInSupabaseCount} Data ke Supabase`
                        : 'Perbarui Data di Supabase'}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  exportDataToExcel(
                    'Data_Guru_dan_Pegawai_SMAN2_Buay_Bahuga.xlsx',
                    'Data Guru',
                    filteredTeachers.map((t, idx) => ({
                      No: idx + 1,
                      Nama: t.full_name,
                      NIP: t.nip || '-',
                      Status: t.employment_status,
                      Wali_Kelas: t.homeroom_class || '-',
                      Jabatan: (t.extra_positions || []).join(', ') || '-',
                      Mata_Pelajaran: (t.subject_names || []).join(', ') || '-',
                      Mengajar_di_Kelas: (t.assigned_classes || []).join(', ') || '-',
                      Kontak: t.phone || '-',
                      Email: t.email || '-',
                    })),
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-navy-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Ekspor Excel</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingTeacherId(null);
                  setCustomPositionInput('');
                  setTeacherForm({
                    full_name: '',
                    nip: '',
                    nuptk: '',
                    employment_status: 'PNS',
                    homeroom_class: '',
                    phone: '',
                    email: '',
                    subject_names: [],
                    assigned_classes: [],
                    extra_positions: [],
                  });
                  setTeacherFormOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Guru</span>
              </button>
            </div>
          </div>

          {teacherFormOpen && (
            <form onSubmit={handleSaveTeacher} className="rounded-lg border border-slate-200 bg-white p-5 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-semibold text-navy-900">
                  {editingTeacherId && !editingTeacherId.startsWith('official-')
                    ? 'Edit Data & Penugasan Guru'
                    : 'Tambah / Simpan Data Guru ke Supabase'}
                </h3>
                <button type="button" onClick={() => setTeacherFormOpen(false)} className="text-slate-500 hover:text-slate-800 cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Pilihan Cepat Satu Paket Nama & NIP Resmi */}
              <div className="rounded-md border border-sky-200 bg-sky-50/50 p-3 space-y-1.5">
                <label className="block text-xs font-semibold text-navy-900">
                  Pilih Cepat dari Daftar Resmi Nama &amp; NIP (44 Entri — Satu Paket Agar Tidak Keliru)
                </label>
                <select
                  value=""
                  onChange={(e) => {
                    const entry = OFFICIAL_GURU_NIP_LIST.find((g) => String(g.no) === e.target.value);
                    if (!entry) return;
                    setTeacherForm((prev) => ({
                      ...prev,
                      full_name: entry.name,
                      nip: entry.nip,
                      employment_status: inferEmploymentStatusFromNip(entry.nip),
                    }));
                  }}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium"
                >
                  <option value="">-- Pilih Nama Guru / Pegawai Resmi (Otomatis isi NIP &amp; Status) --</option>
                  {OFFICIAL_GURU_NIP_LIST.map((g) => (
                    <option key={g.no} value={String(g.no)}>
                      {g.no}. {formatGuruNipOption(g)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Identitas Utama */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap &amp; Gelar</label>
                  <input
                    required
                    value={teacherForm.full_name}
                    onChange={(e) => setTeacherForm({ ...teacherForm, full_name: e.target.value })}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">NIP</label>
                  <input
                    value={teacherForm.nip}
                    onChange={(e) => setTeacherForm({ ...teacherForm, nip: e.target.value })}
                    placeholder="Otomatis dari akun / daftar resmi"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Status Kepegawaian</label>
                  <select
                    value={teacherForm.employment_status}
                    onChange={(e) => setTeacherForm({ ...teacherForm, employment_status: e.target.value })}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    {['PNS', 'PPPK', 'GTT', 'Honorer', 'Lainnya'].map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Wali Kelas</label>
                  <select
                    value={teacherForm.homeroom_class}
                    onChange={(e) => setTeacherForm({ ...teacherForm, homeroom_class: e.target.value })}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="">Bukan Wali Kelas</option>
                    {CLASSROOM_NAMES.map((c) => (
                      <option key={c} value={c}>
                        Wali Kelas {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">NUPTK (Opsional)</label>
                  <input
                    value={teacherForm.nuptk}
                    onChange={(e) => setTeacherForm({ ...teacherForm, nuptk: e.target.value })}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Nomor Kontak / HP</label>
                  <input
                    value={teacherForm.phone}
                    onChange={(e) => setTeacherForm({ ...teacherForm, phone: e.target.value })}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Email Guru</label>
                  <input
                    type="email"
                    value={teacherForm.email}
                    onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Jabatan (Bisa Diubah Sewaktu-Waktu) */}
              <div className="space-y-2 border-t border-slate-100 pt-4">
                <label className="block text-xs font-semibold text-slate-700">
                  Jabatan ({teacherForm.extra_positions.length} dipilih)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {TEACHER_POSITION_PRESETS.map((pos) => {
                    const active = teacherForm.extra_positions.includes(pos);
                    return (
                      <button
                        key={pos}
                        type="button"
                        onClick={() => toggleTeacherListValue('extra_positions', pos)}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                          active
                            ? 'border-navy-900 bg-navy-900 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {pos}
                      </button>
                    );
                  })}
                  {teacherForm.extra_positions
                    .filter((p) => !TEACHER_POSITION_PRESETS.includes(p))
                    .map((custom) => (
                      <button
                        key={custom}
                        type="button"
                        onClick={() => toggleTeacherListValue('extra_positions', custom)}
                        className="inline-flex items-center gap-1 rounded-md border border-navy-900 bg-navy-900 px-2.5 py-1 text-xs font-medium text-white cursor-pointer"
                      >
                        <span>{custom}</span>
                        <X className="h-3 w-3" />
                      </button>
                    ))}
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <input
                    value={customPositionInput}
                    onChange={(e) => setCustomPositionInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomTeacherPosition();
                      }
                    }}
                    placeholder="Tambah jabatan lain (mis. Ketua Panitia Ujian)"
                    className="min-w-[220px] flex-1 rounded-md border border-slate-300 px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={addCustomTeacherPosition}
                    className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                  >
                    + Tambah Jabatan
                  </button>
                </div>
              </div>

              {/* Mata Pelajaran yang Diampu */}
              <div className="space-y-2 border-t border-slate-100 pt-4">
                <label className="block text-xs font-semibold text-slate-700">
                  Mata Pelajaran yang Diampu ({teacherForm.subject_names.length} dipilih)
                </label>
                <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto rounded-md border border-slate-200 bg-slate-50 p-2.5">
                  {SUBJECT_NAMES.map((subj) => {
                    const active = teacherForm.subject_names.includes(subj);
                    return (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => toggleTeacherListValue('subject_names', subj)}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                          active
                            ? 'border-emerald-700 bg-emerald-700 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {subj}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mengajar di Kelas */}
              <div className="space-y-2 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Mengajar di Kelas ({teacherForm.assigned_classes.length} kelas dipilih)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {(['X', 'XI', 'XII'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => selectGradeClasses(g)}
                        className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                      >
                        Pilih/Hapus Semua {g}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setTeacherForm((prev) => ({ ...prev, assigned_classes: [] }))}
                      className="rounded border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                    >
                      Kosongkan
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
                  {CLASSROOM_NAMES.map((cls) => {
                    const active = teacherForm.assigned_classes.includes(cls);
                    return (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => toggleTeacherListValue('assigned_classes', cls)}
                        className={`rounded-md border px-2 py-1.5 font-mono text-xs font-semibold cursor-pointer transition-colors ${
                          active
                            ? 'border-sky-700 bg-sky-700 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {cls}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setTeacherFormOpen(false)}
                  className="rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Nama Guru &amp; NIP</th>
                  <th className="px-4 py-3">Wali Kelas</th>
                  <th className="px-4 py-3">Jabatan</th>
                  <th className="px-4 py-3">Mata Pelajaran</th>
                  <th className="px-4 py-3">Mengajar di Kelas</th>
                  <th className="px-4 py-3">Kontak</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading && teachers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-sm text-slate-500">
                      Memuat data guru...
                    </td>
                  </tr>
                ) : filteredTeachers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-500">
                      Tidak ditemukan guru atau pegawai yang cocok dengan pencarian{' '}
                      <strong>&ldquo;{teacherSearch}&rdquo;</strong>
                      {teacherStatusFilter ? ` (Status: ${teacherStatusFilter})` : ''}.
                    </td>
                  </tr>
                ) : (
                  filteredTeachers.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-navy-900">{t.full_name}</p>
                        <p className="text-[11px] font-mono text-slate-500">
                          NIP: {t.nip || '-'} · {t.employment_status}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold text-navy-900 whitespace-nowrap">
                        {t.homeroom_class ? (
                          <span className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-indigo-900">
                            {t.homeroom_class}
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">
                        {(t.extra_positions || []).length > 0 ? (t.extra_positions || []).join(', ') : '-'}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">
                        {(t.subject_names || []).length > 0 ? (t.subject_names || []).join(', ') : '-'}
                      </td>
                      <td className="px-4 py-3 text-xs font-mono text-slate-700">
                        {(t.assigned_classes || []).length > 0 ? (t.assigned_classes || []).join(', ') : '-'}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                        <p>{t.phone || '-'}</p>
                        {t.email && <p className="text-[11px] text-slate-400">{t.email}</p>}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        {confirmDeleteId === t.id && !t.isLocalSeed ? (
                          <span className="inline-flex gap-1.5">
                            <button type="button" onClick={() => void handleDeleteTeacher(t.id)} className="rounded bg-red-700 px-2 py-1 text-xs text-white cursor-pointer">Hapus</button>
                            <button type="button" onClick={() => setConfirmDeleteId(null)} className="rounded border border-slate-300 px-2 py-1 text-xs cursor-pointer">Batal</button>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingTeacherId(t.id);
                                setCustomPositionInput('');
                                setTeacherForm({
                                  full_name: t.full_name,
                                  nip: t.nip || '',
                                  nuptk: t.nuptk || '',
                                  employment_status: t.employment_status || 'PNS',
                                  homeroom_class: t.homeroom_class || '',
                                  phone: t.phone || '',
                                  email: t.email || '',
                                  subject_names: t.subject_names || [],
                                  assigned_classes: t.assigned_classes || [],
                                  extra_positions: t.extra_positions || [],
                                });
                                setTeacherFormOpen(true);
                              }}
                              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-navy-900 hover:bg-slate-100 cursor-pointer"
                              title="Ubah wali kelas, jabatan, mapel, dan kelas mengajar"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                              <span>{t.isLocalSeed ? 'Simpan' : 'Ubah'}</span>
                            </button>
                            {!t.isLocalSeed && (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(t.id)}
                                className="text-red-600 hover:text-red-800 cursor-pointer"
                                title="Hapus guru"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: SURAT PANGGILAN ORANG TUA */}
      {tab === 'surat' && (
        <div className="space-y-4">
          <NoticeBanner
            variant="info"
            title="Aturan Peringatan Otomatis"
            message="Draft surat panggilan dibuat otomatis jika siswa alpa lebih dari 7 hari dalam satu bulan atau 4 hari sekolah berturut-turut. Surat TIDAK pernah dikirim otomatis kepada orang tua tanpa pemeriksaan dan persetujuan petugas."
          />
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Siswa & Kelas</th>
                  <th className="px-4 py-3">Orang Tua / Wali</th>
                  <th className="px-4 py-3">Alasan Pemanggilan</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {summons.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-sm text-slate-500">
                      Belum ada antrean surat panggilan orang tua.
                    </td>
                  </tr>
                ) : (
                  summons.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3 font-medium text-navy-900">
                        {item.students?.full_name || 'Siswa'} · {item.students?.class_name || '-'}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">{item.parent_name}</td>
                      <td className="px-4 py-3 text-xs text-slate-700">{item.reason}</td>
                      <td className="px-4 py-3 text-xs font-semibold">{item.status}</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {item.status === 'Draft' && (
                            <button
                              type="button"
                              onClick={() => void handleApproveSummons(item)}
                              className="inline-flex items-center gap-1 rounded bg-emerald-700 px-2.5 py-1 text-xs font-medium text-white cursor-pointer"
                            >
                              <Check className="h-3 w-3" />
                              <span>Setujui</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              exportParentSummonsPdf({
                                letterNumber: item.letter_number,
                                parentName: item.parent_name,
                                studentName: item.students?.full_name || 'Siswa',
                                className: item.students?.class_name || '-',
                                reason: item.reason,
                                meetingDate: item.meeting_date,
                                meetingTime: item.meeting_time,
                                meetingPlace: item.meeting_place,
                                signatoryName: item.signatory_name || schoolForm.principal_name,
                                signatoryNip: item.signatory_nip || schoolForm.principal_nip,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-navy-900 cursor-pointer"
                          >
                            <Download className="h-3 w-3" />
                            <span>PDF</span>
                          </button>
                          {item.students?.guardian_phone && item.status === 'Disetujui' && (
                            <a
                              href={`https://wa.me/${item.students.guardian_phone.replace(/\D/g, '').replace(/^0/, '62')}?text=${encodeURIComponent(
                                `Assalamu'alaikum/Salam sejahtera Bapak/Ibu ${item.parent_name}. Kami dari SMAN 2 Buay Bahuga mengundang kehadiran Bapak/Ibu terkait koordinasi siswa ${item.students.full_name} (${item.students.class_name}).`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded border border-emerald-300 px-2.5 py-1 text-xs font-medium text-emerald-800"
                            >
                              <MessageCircle className="h-3 w-3" />
                              <span>WA</span>
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: PROFIL SEKOLAH */}
      {tab === 'profil' && (
        <form onSubmit={handleSaveSchool} className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
          <h3 className="text-base font-semibold text-navy-900">Identitas Resmi & Penandatangan Dokumen</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Sekolah</label>
              <input required value={schoolForm.name} onChange={(e) => setSchoolForm({ ...schoolForm, name: e.target.value })} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">NPSN</label>
              <input value={schoolForm.npsn} onChange={(e) => setSchoolForm({ ...schoolForm, npsn: e.target.value })} className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Kepala Sekolah</label>
              <input value={schoolForm.principal_name} onChange={(e) => setSchoolForm({ ...schoolForm, principal_name: e.target.value })} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">NIP Kepala Sekolah</label>
              <input value={schoolForm.principal_nip} onChange={(e) => setSchoolForm({ ...schoolForm, principal_nip: e.target.value })} className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm" />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">Alamat Lengkap</label>
              <input value={schoolForm.address} onChange={(e) => setSchoolForm({ ...schoolForm, address: e.target.value })} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" disabled={saving || !dbConnected || !user} className="rounded-md bg-navy-900 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50 cursor-pointer">
              {saving ? 'Menyimpan...' : 'Simpan Profil Sekolah'}
            </button>
          </div>
        </form>
      )}

      {tab === 'kartu-pelajar' && (
        <KartuPelajarPanel
          user={user}
          dbConnected={dbConnected}
          onOpenLogin={onOpenLogin}
          onOpenDatabaseImport={() => {
            setTab('siswa');
            setImportOpen(true);
            setStudentFormOpen(false);
          }}
        />
      )}

      {tab === 'tata-tertib' && (
        <TataTertibPanel
          mode="manage"
          user={user}
          dbConnected={dbConnected}
          onOpenSetup={onOpenSetup}
        />
      )}
    </div>
  );
}
