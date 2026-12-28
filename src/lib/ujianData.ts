import { apiFetch } from './api';
import { SCHOOL_IDENTITY } from './constants';
import {
  getTeacherByCode,
  HOMEROOM_CLASSES,
  loadPembagianTugasState,
  SUBJECT_BY_CODE,
  type CodedTeacher,
} from './pembagianTugasData';

export type ExamSemester = 'Ganjil' | 'Genap';

export interface ExamScheduleItem {
  id: string;
  dayName: string; // Senin, Selasa, ...
  dateIso: string; // YYYY-MM-DD
  startTime: string; // 07:30
  endTime: string; // 09:00
  subjectCode: string; // A-W
  subjectName: string;
  roomCode: string; // R01..R30
  className: string; // X1..XII10
  proctorCode: number; // Kode Guru 1..56
  proctorName: string;
  proctorNip: string;
  semester: ExamSemester;
  academicYear: string;
}

export interface ExamCardStudent {
  id: string;
  examNumber: string; // e.g. 10-117-001
  fullName: string;
  className: string;
  nisn?: string;
  roomCode?: string;
  isManual?: boolean;
}

export interface ExamCommitteeOfficers {
  ketuaCode: number;
  ketuaName: string;
  ketuaNip: string;
  ketuaUserId?: string;
  ketuaEmail?: string;
  sekretarisCode: number;
  sekretarisName: string;
  sekretarisNip: string;
  konsumsiCode: number;
  konsumsiName: string;
  principalName: string;
  principalNip: string;
  showPrincipalStamp?: boolean;
  customPrincipalStampDataUrl?: string | null;
}

export interface ExamKonsumsiState {
  committeeCount: number;
  daysCount: number;
  sessionsPerDay: number;
  budgetPerPersonDay: number;
  menuPreference: string;
  notes: string;
  aiPlanText: string;
  updatedAt?: string;
}

export interface ExamCommitteeState {
  examTitle: string;
  semester: ExamSemester;
  academicYear: string;
  cardPrefix: string; // default "10-117-"
  cardDateIso: string; // YYYY-MM-DD
  rooms: string[];
  officers: ExamCommitteeOfficers;
  schedules: ExamScheduleItem[];
  cardStudents: ExamCardStudent[];
  konsumsi: ExamKonsumsiState;
  savedAsKetuaAt?: string;
  updatedAt: string;
}

export interface ExamStudentCheckin {
  id: string;
  scheduleId?: string;
  className: string;
  subjectName: string;
  subjectCode?: string;
  semester: ExamSemester;
  examNumber: string;
  studentName: string;
  tokenUsed?: string;
  roomCode?: string;
  status: 'Hadir' | 'Izin' | 'Sakit' | 'Alfa';
  signatureDataUrl?: string;
  checkedInAt: string;
}

export interface ExamResultRecord {
  id: string;
  scheduleId?: string;
  examNumber: string;
  studentName: string;
  className: string;
  subjectCode?: string;
  subjectName: string;
  teacherCode?: number;
  teacherName: string;
  semester: ExamSemester;
  academicYear: string;
  score: number;
  correctCount?: number;
  totalQuestions?: number;
  submittedAt: string;
}

export interface ExamAttendanceRow {
  number: number;
  studentName: string;
  examNumber?: string;
  status: 'Hadir' | 'Tidak Hadir';
  signatureDataUrl?: string;
}

export interface ExamBeritaAcaraRecord {
  id: string;
  scheduleId?: string;
  examTitle: string;
  semester: ExamSemester;
  academicYear: string;
  dayName: string;
  dateIso: string;
  startTime: string;
  endTime: string;
  roomCode: string;
  className: string;
  subjectCode?: string;
  subjectName: string;
  teacherName?: string;
  totalStudents: number;
  presentCount: number;
  absentCount: number;
  tokenIssuedCount: number;
  notes: string;
  proctorCode?: number;
  proctorName: string;
  proctorNip: string;
  proctorSignatureDataUrl?: string;
  attendanceRows: ExamAttendanceRow[];
  drivePdfUrl?: string;
  driveWordUrl?: string;
  submittedAt: string;
}

const STORAGE_KEY = 'sman2bb_ujian_committee_v1';
const CHECKINS_STORAGE_KEY = 'sman2bb_ujian_checkins_v1';
const BERITA_STORAGE_KEY = 'sman2bb_ujian_berita_acara_v1';
const RESULTS_STORAGE_KEY = 'sman2bb_ujian_results_v1';

const DAY_NAMES_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

function numberToWordsId(n: number): string {
  const satuan = [
    '',
    'satu',
    'dua',
    'tiga',
    'empat',
    'lima',
    'enam',
    'tujuh',
    'delapan',
    'sembilan',
    'sepuluh',
    'sebelas',
  ];
  if (n < 12) return satuan[n];
  if (n < 20) return `${satuan[n - 10]} belas`;
  if (n < 100) {
    const puluh = Math.floor(n / 10);
    const sisa = n % 10;
    return `${satuan[puluh]} puluh${sisa ? ` ${satuan[sisa]}` : ''}`;
  }
  if (n < 200) return `seratus${n - 100 ? ` ${numberToWordsId(n - 100)}` : ''}`;
  if (n < 1000) {
    const ratus = Math.floor(n / 100);
    const sisa = n % 100;
    return `${satuan[ratus]} ratus${sisa ? ` ${numberToWordsId(sisa)}` : ''}`;
  }
  if (n < 2000) return `seribu${n - 1000 ? ` ${numberToWordsId(n - 1000)}` : ''}`;
  if (n < 1000000) {
    const ribu = Math.floor(n / 1000);
    const sisa = n % 1000;
    return `${numberToWordsId(ribu)} ribu${sisa ? ` ${numberToWordsId(sisa)}` : ''}`;
  }
  return String(n);
}

export function getDayNameFromIso(dateIso: string): string {
  if (!dateIso) return DAY_NAMES_ID[new Date().getDay()];
  const d = new Date(`${dateIso}T08:00:00`);
  if (Number.isNaN(d.getTime())) return DAY_NAMES_ID[new Date().getDay()];
  return DAY_NAMES_ID[d.getDay()];
}

export function formatIndonesianDateFull(dateIso?: string): string {
  const d = dateIso ? new Date(`${dateIso}T08:00:00`) : new Date();
  if (Number.isNaN(d.getTime())) {
    const now = new Date();
    return `${now.getDate()} ${MONTH_NAMES_ID[now.getMonth()]} ${now.getFullYear()}`;
  }
  return `${d.getDate()} ${MONTH_NAMES_ID[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatBeritaAcaraOpeningDate(dateIso?: string): {
  dayName: string;
  dayNumber: string;
  monthName: string;
  yearWords: string;
  yearNumber: number;
  fullShort: string;
} {
  const d = dateIso ? new Date(`${dateIso}T08:00:00`) : new Date();
  const safe = Number.isNaN(d.getTime()) ? new Date() : d;
  const dayName = DAY_NAMES_ID[safe.getDay()];
  const dayNum = safe.getDate();
  const monthName = MONTH_NAMES_ID[safe.getMonth()];
  const yearNum = safe.getFullYear();
  return {
    dayName,
    dayNumber: String(dayNum),
    monthName,
    yearWords: numberToWordsId(yearNum),
    yearNumber: yearNum,
    fullShort: `${dayName}, ${dayNum} ${monthName} ${yearNum}`,
  };
}

export function todayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function canonicalExamClassName(className: string): string {
  const cleaned = String(className || '')
    .trim()
    .toUpperCase()
    .replace(/^KELAS\s+/i, '')
    .replace(/[\s._-]+/g, '');
  const m = cleaned.match(/^(XII|XI|X)(\d+)$/);
  if (m) return `${m[1]}${Number(m[2])}`;
  return String(className || '').trim().replace(/^kelas\s+/i, '');
}

export function getClassSortIndex(className: string): number {
  const canonical = canonicalExamClassName(className);
  const idx = HOMEROOM_CLASSES.indexOf(canonical);
  if (idx >= 0) return idx;
  const m = canonical.toUpperCase().match(/^(XII|XI|X)(\d+)$/);
  if (!m) return 999;
  const base = m[1] === 'X' ? 0 : m[1] === 'XI' ? 100 : 200;
  return base + Number(m[2] || 0);
}

export function formatExamNumber(prefix: string, seq: number): string {
  const cleanPrefix = prefix.trim() || '10-117-';
  const normalizedPrefix = cleanPrefix.endsWith('-') ? cleanPrefix : `${cleanPrefix}-`;
  return `${normalizedPrefix}${String(seq).padStart(3, '0')}`;
}

export function autoNumberCardStudents(
  rawStudents: Array<{ id?: string; fullName: string; className: string; nisn?: string; isManual?: boolean }>,
  prefix: string,
  rooms: string[],
  perRoom = 36,
): ExamCardStudent[] {
  const sorted = [...rawStudents].sort((a, b) => {
    const cDiff = getClassSortIndex(a.className) - getClassSortIndex(b.className);
    if (cDiff !== 0) return cDiff;
    return a.fullName.localeCompare(b.fullName, 'id');
  });

  return sorted.map((s, idx) => {
    const roomIdx = Math.floor(idx / Math.max(1, perRoom));
    const roomCode = rooms[roomIdx] || `R${String(roomIdx + 1).padStart(2, '0')}`;
    return {
      id: s.id || `card-${idx + 1}-${Date.now()}`,
      examNumber: formatExamNumber(prefix, idx + 1),
      fullName: s.fullName.trim(),
      className: canonicalExamClassName(s.className),
      nisn: s.nisn,
      roomCode,
      isManual: s.isManual,
    };
  });
}

export function buildDefaultRooms(): string[] {
  return Array.from({ length: 24 }, (_, i) => `R${String(i + 1).padStart(2, '0')}`);
}

export function buildDefaultExamCommitteeState(): ExamCommitteeState {
  const tugas = loadPembagianTugasState();
  const teachers = tugas.teachers;
  const principal = getTeacherByCode(teachers, 1);
  const wakaKur = tugas.wakaAssignments.find((w) => w.role === 'Waka Kurikulum');
  const ketuaT = getTeacherByCode(teachers, wakaKur?.teacherCode || 26);
  const sekretarisT = getTeacherByCode(teachers, 26);
  const konsumsiT = getTeacherByCode(teachers, 2);
  const today = todayIso();

  const defaultRooms = buildDefaultRooms();
  const defaultClasses = tugas.homeroomAssignments.map((h) => h.className);
  const sampleClasses = (defaultClasses.length > 0 ? defaultClasses : HOMEROOM_CLASSES).slice(0, 3);
  const resolvedSemester: ExamSemester =
    tugas.semesterLabel === 'Genap' ? 'Genap' : 'Ganjil';
  const sampleSchedules: ExamScheduleItem[] = sampleClasses.map((cls, idx) => {
    const proctorCode = Math.min(teachers.length, 2 + idx);
    const proctor = getTeacherByCode(teachers, proctorCode);
    const subjCode = idx === 0 ? 'C' : idx === 1 ? 'D' : 'F';
    return {
      id: `sched-init-${idx + 1}`,
      dayName: getDayNameFromIso(today),
      dateIso: today,
      startTime: '07:30',
      endTime: '09:00',
      subjectCode: subjCode,
      subjectName: SUBJECT_BY_CODE[subjCode]?.name || 'Bahasa Indonesia',
      roomCode: defaultRooms[idx] || `R0${idx + 1}`,
      className: cls,
      proctorCode,
      proctorName: proctor?.name || `Guru Kode ${proctorCode}`,
      proctorNip: proctor?.nip || '-',
      semester: resolvedSemester,
      academicYear: tugas.academicYear || SCHOOL_IDENTITY.defaultAcademicYear,
    };
  });

  return {
    examTitle: 'Asesmen Sumatif Akhir Semester',
    semester: resolvedSemester,
    academicYear: tugas.academicYear || SCHOOL_IDENTITY.defaultAcademicYear,
    cardPrefix: '10-117-',
    cardDateIso: today,
    rooms: defaultRooms,
    officers: {
      ketuaCode: ketuaT?.code || 26,
      ketuaName: ketuaT?.name || 'Dedi Sutanto, S.E.',
      ketuaNip: ketuaT?.nip || '19821227 202421 1 008',
      sekretarisCode: sekretarisT?.code || 26,
      sekretarisName: sekretarisT?.name || 'Dedi Sutanto, S.E.',
      sekretarisNip: sekretarisT?.nip || '19821227 202421 1 008',
      konsumsiCode: konsumsiT?.code || 2,
      konsumsiName: konsumsiT?.name || 'Marsono, S.Pd.',
      principalName: principal?.name || 'Apriyani, S.Si., M.M.Pd.',
      principalNip: principal?.nip || '19720405 200501 2 005',
    },
    schedules: sampleSchedules,
    cardStudents: [],
    konsumsi: {
      committeeCount: 15,
      daysCount: 6,
      sessionsPerDay: 2,
      budgetPerPersonDay: 25000,
      menuPreference: 'Snack pagi (kue basah + air mineral) dan makan siang nasi kotak bergizi',
      notes: 'Mohon sisihkan porsi khusus non-pedas dan air mineral cadangan untuk ruang pengawas.',
      aiPlanText: '',
    },
    updatedAt: new Date().toISOString(),
  };
}

export function autoAssignProctorsForSchedules(
  schedules: ExamScheduleItem[],
  teachers: CodedTeacher[],
  excludeCodes: number[] = [1],
): ExamScheduleItem[] {
  const pool = teachers.filter((t) => !excludeCodes.includes(t.code) && !t.isPrincipal);
  if (pool.length === 0) return schedules;

  // Group by date+startTime so no teacher proctors two rooms at the exact same slot
  const usedAtSlot = new Map<string, Set<number>>();
  const loadCount = new Map<number, number>();
  pool.forEach((t) => loadCount.set(t.code, 0));

  return schedules.map((s) => {
    const slotKey = `${s.dateIso}|${s.startTime}`;
    const used = usedAtSlot.get(slotKey) || new Set<number>();

    const candidates = pool
      .filter((t) => !used.has(t.code))
      .sort((a, b) => (loadCount.get(a.code) || 0) - (loadCount.get(b.code) || 0));

    const chosen = candidates[0] || pool[0];
    used.add(chosen.code);
    usedAtSlot.set(slotKey, used);
    loadCount.set(chosen.code, (loadCount.get(chosen.code) || 0) + 1);

    return {
      ...s,
      proctorCode: chosen.code,
      proctorName: chosen.name,
      proctorNip: chosen.nip || '-',
    };
  });
}

// =============================================================================
// LOCAL STORAGE + LISTENER + SUPABASE SYNC
// =============================================================================
type Listener = (next: ExamCommitteeState) => void;
const listeners = new Set<Listener>();
let pushTimer: number | null = null;

export function loadExamCommitteeState(): ExamCommitteeState {
  if (typeof window === 'undefined') return buildDefaultExamCommitteeState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildDefaultExamCommitteeState();
    const parsed = JSON.parse(raw) as Partial<ExamCommitteeState>;
    const def = buildDefaultExamCommitteeState();
    return {
      ...def,
      ...parsed,
      officers: { ...def.officers, ...(parsed.officers || {}) },
      konsumsi: { ...def.konsumsi, ...(parsed.konsumsi || {}) },
      rooms: Array.isArray(parsed.rooms) && parsed.rooms.length > 0 ? parsed.rooms : def.rooms,
      schedules: Array.isArray(parsed.schedules) ? parsed.schedules : def.schedules,
      cardStudents: Array.isArray(parsed.cardStudents) ? parsed.cardStudents : def.cardStudents,
    };
  } catch {
    return buildDefaultExamCommitteeState();
  }
}

export function subscribeExamCommitteeState(fn: Listener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function saveExamCommitteeState(
  next: ExamCommitteeState,
  options?: { skipRemoteSync?: boolean },
): void {
  const stamped: ExamCommitteeState = {
    ...next,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
    } catch {
      // ignore storage quota errors
    }
  }
  listeners.forEach((fn) => {
    try {
      fn(stamped);
    } catch {
      // ignore listener errors
    }
  });

  if (!options?.skipRemoteSync && typeof window !== 'undefined') {
    if (pushTimer !== null) window.clearTimeout(pushTimer);
    pushTimer = window.setTimeout(() => {
      pushTimer = null;
      void pushExamCommitteeToSupabase(stamped);
    }, 650);
  }
}

export async function pushExamCommitteeToSupabase(
  stateOverride?: ExamCommitteeState,
): Promise<{ ok: boolean; message: string; migrationMissing?: boolean }> {
  const payload = stateOverride || loadExamCommitteeState();
  try {
    const res = await apiFetch<{ saved: boolean; message: string }>('/api/exam-committee/state', {
      method: 'PUT',
      body: JSON.stringify({ state: payload }),
    });
    return { ok: true, message: res.message };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Gagal menyimpan data kepanitiaan ujian ke Supabase.';
    const migrationMissing = msg.includes('010') || msg.toLowerCase().includes('tabel');
    return { ok: false, message: msg, migrationMissing };
  }
}

export async function pullExamCommitteeFromSupabase(): Promise<ExamCommitteeState | null> {
  try {
    const res = await apiFetch<{ found: boolean; state?: Partial<ExamCommitteeState> | null }>(
      '/api/exam-committee/state',
    );
    if (!res.found || !res.state) return null;
    const def = buildDefaultExamCommitteeState();
    const merged: ExamCommitteeState = {
      ...def,
      ...res.state,
      officers: { ...def.officers, ...(res.state.officers || {}) },
      konsumsi: { ...def.konsumsi, ...(res.state.konsumsi || {}) },
      rooms: Array.isArray(res.state.rooms) && res.state.rooms.length > 0 ? res.state.rooms : def.rooms,
      schedules: Array.isArray(res.state.schedules) ? res.state.schedules : def.schedules,
      cardStudents: Array.isArray(res.state.cardStudents) ? res.state.cardStudents : def.cardStudents,
      updatedAt: res.state.updatedAt || new Date().toISOString(),
    };
    saveExamCommitteeState(merged, { skipRemoteSync: true });
    return merged;
  } catch {
    return null;
  }
}

// Local mirror helpers for check-ins, berita acara, and results (fast instant UI + Supabase backing)
export function loadLocalCheckins(): ExamStudentCheckin[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CHECKINS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ExamStudentCheckin[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalCheckin(item: ExamStudentCheckin): ExamStudentCheckin[] {
  const prev = loadLocalCheckins();
  const key = `${item.className}|${item.subjectName}|${item.studentName.toLowerCase()}`;
  const filtered = prev.filter(
    (p) => `${p.className}|${p.subjectName}|${p.studentName.toLowerCase()}` !== key,
  );
  const next = [item, ...filtered].slice(0, 500);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CHECKINS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function deleteLocalCheckin(id: string): ExamStudentCheckin[] {
  const next = loadLocalCheckins().filter((x) => x.id !== id);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CHECKINS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function loadLocalBeritaAcara(): ExamBeritaAcaraRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BERITA_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ExamBeritaAcaraRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalBeritaAcara(item: ExamBeritaAcaraRecord): ExamBeritaAcaraRecord[] {
  const prev = loadLocalBeritaAcara().filter((x) => x.id !== item.id);
  const next = [item, ...prev].slice(0, 200);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(BERITA_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function deleteLocalBeritaAcara(id: string): ExamBeritaAcaraRecord[] {
  const next = loadLocalBeritaAcara().filter((x) => x.id !== id);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(BERITA_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function clearLocalBeritaAcara(): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(BERITA_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
}

export function loadLocalResults(): ExamResultRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RESULTS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ExamResultRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalResult(item: ExamResultRecord): ExamResultRecord[] {
  const prev = loadLocalResults().filter((x) => x.id !== item.id);
  const next = [item, ...prev].slice(0, 1000);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(RESULTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function deleteLocalResult(id: string): ExamResultRecord[] {
  const next = loadLocalResults().filter((x) => x.id !== id);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(RESULTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function clearLocalResults(): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(RESULTS_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
}

export function compressSignatureImage(
  sourceDataUrl: string,
  maxWidth = 480,
  maxHeight = 220,
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const ratio = Math.min(1, maxWidth / Math.max(1, img.width), maxHeight / Math.max(1, img.height));
      const w = Math.max(1, Math.round(img.width * ratio));
      const h = Math.max(1, Math.round(img.height * ratio));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(sourceDataUrl);
        return;
      }
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/png', 0.9));
    };
    img.onerror = () => resolve(sourceDataUrl);
    img.src = sourceDataUrl;
  });
}

let cachedStampDataUrl: string | null = null;
export async function loadKepalaSekolahStampDataUrl(): Promise<string | null> {
  if (cachedStampDataUrl) return cachedStampDataUrl;
  try {
    const resp = await fetch('/assets/stempel-ttd-kepsek.png');
    if (!resp.ok) return null;
    const blob = await resp.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = String(reader.result || '');
        if (res.startsWith('data:image/')) {
          cachedStampDataUrl = res;
          resolve(res);
        } else {
          resolve(null);
        }
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export function findTeacherNameForSubjectAndClass(
  subjectCode?: string,
  className?: string,
): { teacherCode?: number; teacherName: string } {
  if (!subjectCode) return { teacherName: 'Guru Mata Pelajaran' };
  const st = loadPembagianTugasState();
  const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'] as const;
  for (const day of days) {
    const maxP = day === 'Jumat' ? 6 : 10;
    for (let p = 1; p <= maxP; p++) {
      const cell = className ? st.timetable[day]?.[p]?.[className] : undefined;
      if (cell && cell.subjectCode === subjectCode) {
        const t = getTeacherByCode(st.teachers, cell.teacherCode);
        return {
          teacherCode: cell.teacherCode,
          teacherName: t?.name || `Guru Kode ${cell.teacherCode}`,
        };
      }
    }
  }
  return { teacherName: 'Guru Mata Pelajaran' };
}
