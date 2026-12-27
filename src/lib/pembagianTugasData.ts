import { apiFetch } from './api';
import {
  findOfficialGuruByName,
  normalizeNipDigits,
  OFFICIAL_GURU_NIP_LIST,
} from './guruNipDirectory';

export type DayKey = 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat';
export type ScheduleMode = 'reguler' | 'ramadhan';

export interface SubjectCodeItem {
  code: string;
  name: string;
  shortName: string;
}

export interface CodedTeacher {
  code: number;
  name: string;
  nip?: string;
  isPrincipal?: boolean;
}

export interface PeriodTimeSlot {
  slotIndex: number; // 1..10 (Jumat 1..6)
  label: string;
  startTime: string;
  endTime: string;
  kind: 'activity' | 'lesson' | 'break';
  activityText?: string;
}

export interface TeachingAssignment {
  id: string;
  teacherCode: number;
  subjectCodes: string[]; // guru bisa memilih beberapa mapel
  subjectHours: Record<string, 1 | 2 | 3>; // jam per pertemuan: 1, 2, atau 3 JP
  classNames: string[]; // guru bisa masuk beberapa kelas X, XI, XII
  preferredDay: DayKey | 'Otomatis';
  notes?: string;
  isRevised?: boolean;
  revisedReason?: string;
}

export interface TimetableCell {
  teacherCode: number;
  subjectCode: string;
  isRevised?: boolean;
  revisionCode?: string;
}

export type TimetableGrid = Record<
  DayKey,
  Record<number, Record<string, TimetableCell | null>> // day -> period -> className -> cell
>;

export interface RevisionLogEntry {
  id: string;
  revisionCode: string;
  date: string;
  summary: string;
  affectedCells: number;
  affectedTeachers: number[];
}

export interface WakaAssignment {
  role: 'Waka Kurikulum' | 'Waka Kesiswaan' | 'Waka Sarpras' | 'Waka Humas';
  teacherCode: number | null;
}

export interface HomeroomAssignment {
  className: string;
  teacherCode: number | null;
}

export interface PiketAssignment {
  day: DayKey;
  teacherCodes: number[];
}

export interface SavedScheduleArchive {
  id: string;
  academicYear: string;
  semesterLabel: 'Ganjil' | 'Genap';
  revisionCode: string;
  savedAt: string;
  assignmentsCount: number;
  filledCellsCount: number;
  assignments: TeachingAssignment[];
  timetable: TimetableGrid;
  revisedTeacherCodes: number[];
  revisionHistory: RevisionLogEntry[];
}

export interface PembagianTugasState {
  semesterLabel: string;
  academicYear: string;
  academicYearMode?: 'auto' | 'manual';
  revisionCode: string;
  activeScheduleMode: ScheduleMode;
  teachers: CodedTeacher[];
  assignments: TeachingAssignment[];
  timetable: TimetableGrid;
  revisedTeacherCodes: number[];
  revisionHistory: RevisionLogEntry[];
  archivedSchedules?: SavedScheduleArchive[];
  regularTimes: Record<DayKey, PeriodTimeSlot[]>;
  ramadhanTimes: Record<DayKey, PeriodTimeSlot[]>;
  wakaAssignments: WakaAssignment[];
  homeroomAssignments: HomeroomAssignment[];
  piketAssignments: PiketAssignment[];
  homeroomMigrated30?: boolean;
  nipSynced2026Pdf?: boolean;
  lastSyncedToTuAt?: string;
  updatedAt: string;
}

export const DAYS_LIST: DayKey[] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

// 28 kelas resmi sesuai Jadwal Pelajaran TP 2026/2027 SMAN 2 Buay Bahuga
export const JADWAL_CLASSES: string[] = [
  ...Array.from({ length: 10 }, (_, i) => `X${i + 1}`),
  ...Array.from({ length: 10 }, (_, i) => `XI${i + 1}`),
  ...Array.from({ length: 8 }, (_, i) => `XII${i + 1}`),
];

// 30 kelas untuk Tugas Tambahan Wali Kelas & Laporan Wali Kelas (termasuk XII9 & XII10 untuk tahun depan)
export const HOMEROOM_CLASSES: string[] = [...JADWAL_CLASSES, 'XII9', 'XII10'];

// 23 kode mata pelajaran resmi (A–W) sesuai file Jadwal Pelajaran TP 2026/2027
export const SUBJECT_CODES: SubjectCodeItem[] = [
  { code: 'A', name: 'Pendidikan Agama Islam', shortName: 'PAI' },
  { code: 'B', name: 'Pendidikan Pancasila/PKn', shortName: 'PKn' },
  { code: 'C', name: 'Bahasa Indonesia', shortName: 'B. Indonesia' },
  { code: 'D', name: 'Matematika Umum', shortName: 'Matematika Umum' },
  { code: 'E', name: 'Sejarah', shortName: 'Sejarah' },
  { code: 'F', name: 'Bahasa Inggris', shortName: 'B. Inggris' },
  { code: 'G', name: 'Seni Budaya', shortName: 'Seni Budaya' },
  { code: 'H', name: 'Bahasa Lampung', shortName: 'B. Lampung' },
  { code: 'I', name: 'Pendidikan Jasmani, Olahraga, dan Kesehatan', shortName: 'Penjaskes' },
  { code: 'J', name: 'Kimia', shortName: 'Kimia' },
  { code: 'K', name: 'Biologi', shortName: 'Biologi' },
  { code: 'L', name: 'Fisika', shortName: 'Fisika' },
  { code: 'M', name: 'Ekonomi', shortName: 'Ekonomi' },
  { code: 'N', name: 'Geografi', shortName: 'Geografi' },
  { code: 'O', name: 'Sosiologi', shortName: 'Sosiologi' },
  { code: 'P', name: 'Bimbingan Konseling', shortName: 'BK' },
  { code: 'Q', name: 'Matematika Tingkat Lanjut', shortName: 'MTK Lanjut' },
  { code: 'R', name: 'Prakarya dan Kewirausahaan', shortName: 'Prakarya' },
  { code: 'S', name: 'Bahasa Inggris Tingkat Lanjut', shortName: 'B. Ing Lanjut' },
  { code: 'T', name: 'Pendidikan Antikorupsi', shortName: 'Pend. Anti Korupsi' },
  { code: 'U', name: 'Informatika', shortName: 'Informatika' },
  { code: 'V', name: 'Sejarah Tingkat Lanjut', shortName: 'Sejarah Lanjut' },
  { code: 'W', name: 'Koding dan Kecerdasan Artifisial', shortName: 'Koding & AI' },
];

export const SUBJECT_BY_CODE: Record<string, SubjectCodeItem> = Object.fromEntries(
  SUBJECT_CODES.map((s) => [s.code, s]),
);

// 56 Guru resmi (Kode 1–56) dengan NIP terverifikasi dari Nama_guru_dan_NIP_28ba9b50.pdf
export const INITIAL_CODED_TEACHERS: CodedTeacher[] = [
  { code: 1, name: 'Apriyani, S.Si., M.M.Pd.', nip: '19720405 200501 2 005', isPrincipal: true },
  { code: 2, name: 'Marsono, S.Pd.', nip: '19690923 200012 1 001' },
  { code: 3, name: 'Suparti, S.Pd.M.M', nip: '19760703 200604 2 015' },
  { code: 4, name: 'Sri Utami, S.Pd.', nip: '19691208 200701 2 012' },
  { code: 5, name: 'Eko Frandoko, S.Pd.', nip: '19820804 200801 1 009' },
  { code: 6, name: 'Fery Anton, S.T.', nip: '19741025 200902 1 001' },
  { code: 7, name: 'Ponirin, S.Pd.', nip: '19810620 200902 1 002' },
  { code: 8, name: 'Mamad Fadholi, S.Pd.I.', nip: '19800713 200902 1 006' },
  { code: 9, name: 'Tumijo, M.Pd.', nip: '19840810 200902 1 003' },
  { code: 10, name: 'Nuraini, S.Sos.', nip: '19850619 200902 2 006' },
  { code: 11, name: 'Mudrik Komariyah, S.Pd.', nip: '19850220 200902 2 003' },
  { code: 12, name: 'Triana Safriani, S.Pd.', nip: '19830911 200902 2 004' },
  { code: 13, name: 'Abu Yasid, M.Pd.I', nip: '19760907 200902 1 004' },
  { code: 14, name: 'Siti Masruroh, S.Pd.', nip: '19841223 200904 2 002' },
  { code: 15, name: 'Mufidah, S.Pd.', nip: '19850124 200904 2 001' },
  { code: 16, name: 'Yahya, S.Pd.I.', nip: '19810510 201001 1 019' },
  { code: 17, name: 'Yunita Afriani, S.Pd.', nip: '19870411 201001 2 011' },
  { code: 18, name: 'Elly Yudawati, S.Pd.', nip: '19830628 201101 2 003' },
  { code: 19, name: 'Eva Dwi Kurniawati, S.Pd.', nip: '19880727 201101 2 005' },
  { code: 20, name: 'Intan Pertiwi, S.Pd.', nip: '19881231 201101 2 010' },
  { code: 21, name: 'Intan Primasari, S.Pd.', nip: '19880823 201101 2 007' },
  { code: 22, name: 'Ani Sriwati, S.E.', nip: '19791117 201407 2 003' },
  { code: 23, name: 'Ignasius Budi Santoso, S.Pd.', nip: '19820915 201001 1 016' },
  { code: 24, name: 'Yunita Destari, S.Pd.', nip: '19900607 202221 2 005' },
  { code: 25, name: 'Destria Andika Putra, S.Pd.', nip: '19851228 202421 1 004' },
  { code: 26, name: 'Dedi Sutanto, S.E.', nip: '19821227 202421 1 008' },
  { code: 27, name: 'Ari Pramono, S.Pd.I', nip: '19871130 202421 1 007' },
  { code: 28, name: 'Lestari, S.Pd.', nip: '19850312 202421 2 016' },
  { code: 29, name: 'Dede Sunandar, S.Pd.', nip: '19890625 202421 1 008' },
  { code: 30, name: 'M. Zamroji, S.Pd.', nip: '19861016 202421 1 009' },
  { code: 31, name: 'Agus Maryana, S.Pd.', nip: '19870813 202421 1 008' },
  { code: 32, name: 'Sri Wahyuni, S.Pd.', nip: '19890807 202421 2 021' },
  { code: 33, name: 'Anggun Rijiani, S.Pd.', nip: '19911207 202421 2 013' },
  { code: 34, name: 'Dewi Yuli Novitasari, S.Pd.', nip: '19931118 202421 2 024' },
  { code: 35, name: 'Wida Awanda, S.Pd.Si.', nip: '19900502 202421 1 015' },
  { code: 36, name: 'Ofan Nuriyan, S.Pd.', nip: '19930811 202421 1 008' },
  { code: 37, name: 'Dewi Warlita, S.Kom.', nip: '19850413 202421 2 011' },
  { code: 38, name: 'Rusma Nirmala, S.E.', nip: '19691208 202521 2 005' },
  { code: 39, name: 'Andikasari, S.Pd.', nip: '19950422 202521 2 026' },
  { code: 40, name: 'Rina Septiani, S.Pd.', nip: '19990913 202521 2 004' },
  { code: 41, name: 'Duwi Ratna Ima, S.Pd.', nip: '19951114 202521 2 021' },
  { code: 42, name: 'Anita Winata, S.Pd.', nip: '19920518 202521 2 027' },
  { code: 43, name: 'Indri Yulianti, S.Pd.' },
  { code: 44, name: 'Mushlihah Rohmah, M.Pd.' },
  { code: 45, name: 'Nabilah Khansa, S.Pd.' },
  { code: 46, name: 'Septian Arfan, M.Pd.' },
  { code: 47, name: 'Iwan Fachrozi, M.Pd.' },
  { code: 48, name: 'Meiliana, S.Pd.' },
  { code: 49, name: 'Amallia Ahsyanah, S.Pd.' },
  { code: 50, name: 'Virly Tri Handayani, S.Pd.' },
  { code: 51, name: 'Muhammad Fauzi, S.Pd.' },
  { code: 52, name: 'Oktavia Denada A.K.P., S.Pd.' },
  { code: 53, name: 'Nuraini Purwanti, S.Sos.' },
  { code: 54, name: 'Mei Annisa, S.Pd.' },
  { code: 55, name: 'Izza Rahmawati, S.Pd.' },
  { code: 56, name: 'Riki Ari Irawan, S.Pd.' },
];

// Waktu Reguler sesuai file Jadwal Pelajaran TP 2026/2027
export function buildDefaultRegularTimes(): Record<DayKey, PeriodTimeSlot[]> {
  const normalLessons: PeriodTimeSlot[] = [
    { slotIndex: 0, label: 'Keg.', startTime: '07:15', endTime: '07:25', kind: 'activity', activityText: 'MEMBACA KITAB SUCI' },
    { slotIndex: 1, label: '1', startTime: '07:25', endTime: '08:05', kind: 'lesson' },
    { slotIndex: 2, label: '2', startTime: '08:05', endTime: '08:45', kind: 'lesson' },
    { slotIndex: 3, label: '3', startTime: '08:45', endTime: '09:25', kind: 'lesson' },
    { slotIndex: 4, label: '4', startTime: '09:25', endTime: '10:05', kind: 'lesson' },
    { slotIndex: -1, label: 'Ist. 1', startTime: '10:05', endTime: '10:20', kind: 'break', activityText: 'ISTIRAHAT KE-1' },
    { slotIndex: 5, label: '5', startTime: '10:20', endTime: '11:00', kind: 'lesson' },
    { slotIndex: 6, label: '6', startTime: '11:00', endTime: '11:40', kind: 'lesson' },
    { slotIndex: 7, label: '7', startTime: '11:40', endTime: '12:20', kind: 'lesson' },
    { slotIndex: -2, label: 'Ist. 2', startTime: '12:20', endTime: '12:50', kind: 'break', activityText: 'ISTIRAHAT KE-2 DAN SHOLAT ZUHUR' },
    { slotIndex: 8, label: '8', startTime: '12:50', endTime: '13:30', kind: 'lesson' },
    { slotIndex: 9, label: '9', startTime: '13:30', endTime: '14:10', kind: 'lesson' },
    { slotIndex: 10, label: '10', startTime: '14:10', endTime: '14:50', kind: 'lesson' },
  ];

  return {
    Senin: [
      { slotIndex: 1, label: '1', startTime: '07:15', endTime: '08:05', kind: 'activity', activityText: 'UPACARA BENDERA' },
      { slotIndex: 2, label: '2', startTime: '08:05', endTime: '08:45', kind: 'lesson' },
      { slotIndex: 3, label: '3', startTime: '08:45', endTime: '09:25', kind: 'lesson' },
      { slotIndex: 4, label: '4', startTime: '09:25', endTime: '10:05', kind: 'lesson' },
      { slotIndex: -1, label: 'Ist. 1', startTime: '10:05', endTime: '10:20', kind: 'break', activityText: 'ISTIRAHAT KE-1' },
      { slotIndex: 5, label: '5', startTime: '10:20', endTime: '11:00', kind: 'lesson' },
      { slotIndex: 6, label: '6', startTime: '11:00', endTime: '11:40', kind: 'lesson' },
      { slotIndex: 7, label: '7', startTime: '11:40', endTime: '12:20', kind: 'lesson' },
      { slotIndex: -2, label: 'Ist. 2', startTime: '12:20', endTime: '12:50', kind: 'break', activityText: 'ISTIRAHAT KE-2 DAN SHOLAT ZUHUR' },
      { slotIndex: 8, label: '8', startTime: '12:50', endTime: '13:30', kind: 'lesson' },
      { slotIndex: 9, label: '9', startTime: '13:30', endTime: '14:10', kind: 'lesson' },
      { slotIndex: 10, label: '10', startTime: '14:10', endTime: '14:50', kind: 'lesson' },
    ],
    Selasa: normalLessons.map((s) => ({ ...s })),
    Rabu: normalLessons.map((s) => ({ ...s })),
    Kamis: normalLessons.map((s) => ({ ...s })),
    Jumat: [
      { slotIndex: 0, label: 'Keg.', startTime: '07:15', endTime: '07:25', kind: 'activity', activityText: 'MEMBACA KITAB SUCI' },
      { slotIndex: 1, label: '1', startTime: '07:25', endTime: '08:05', kind: 'lesson' },
      { slotIndex: 2, label: '2', startTime: '08:05', endTime: '08:45', kind: 'lesson' },
      { slotIndex: 3, label: '3', startTime: '08:45', endTime: '09:25', kind: 'lesson' },
      { slotIndex: 4, label: '4', startTime: '09:25', endTime: '10:05', kind: 'lesson' },
      { slotIndex: -1, label: 'Ist.', startTime: '10:05', endTime: '10:20', kind: 'break', activityText: 'ISTIRAHAT' },
      { slotIndex: 5, label: '5', startTime: '10:20', endTime: '11:00', kind: 'lesson' },
      { slotIndex: 6, label: '6', startTime: '11:00', endTime: '11:40', kind: 'lesson' },
      { slotIndex: -3, label: 'Jumat', startTime: '11:40', endTime: '13:00', kind: 'activity', activityText: 'SOLAT JUMAT BERJAMAAH / ROHIS DAN OJOJ (KOKULIKULER)' },
    ],
  };
}

// Template Waktu Khusus Bulan Suci Ramadhan (durasi 30 menit/JP, dapat diubah bebas oleh Waka Kurikulum)
export function buildDefaultRamadhanTimes(): Record<DayKey, PeriodTimeSlot[]> {
  const normalLessons: PeriodTimeSlot[] = [
    { slotIndex: 0, label: 'Keg.', startTime: '07:30', endTime: '07:45', kind: 'activity', activityText: 'TADARUS AL-QUR\'AN / PEMBINAAN IMTAQ' },
    { slotIndex: 1, label: '1', startTime: '07:45', endTime: '08:15', kind: 'lesson' },
    { slotIndex: 2, label: '2', startTime: '08:15', endTime: '08:45', kind: 'lesson' },
    { slotIndex: 3, label: '3', startTime: '08:45', endTime: '09:15', kind: 'lesson' },
    { slotIndex: 4, label: '4', startTime: '09:15', endTime: '09:45', kind: 'lesson' },
    { slotIndex: -1, label: 'Ist. 1', startTime: '09:45', endTime: '09:55', kind: 'break', activityText: 'ISTIRAHAT KE-1' },
    { slotIndex: 5, label: '5', startTime: '09:55', endTime: '10:25', kind: 'lesson' },
    { slotIndex: 6, label: '6', startTime: '10:25', endTime: '10:55', kind: 'lesson' },
    { slotIndex: 7, label: '7', startTime: '10:55', endTime: '11:25', kind: 'lesson' },
    { slotIndex: -2, label: 'Ist. 2', startTime: '11:25', endTime: '11:45', kind: 'break', activityText: 'ISTIRAHAT & PERSIAPAN SHOLAT ZUHUR' },
    { slotIndex: 8, label: '8', startTime: '11:45', endTime: '12:15', kind: 'lesson' },
    { slotIndex: 9, label: '9', startTime: '12:15', endTime: '12:45', kind: 'lesson' },
    { slotIndex: 10, label: '10', startTime: '12:45', endTime: '13:15', kind: 'lesson' },
  ];

  return {
    Senin: [
      { slotIndex: 1, label: '1', startTime: '07:30', endTime: '08:00', kind: 'activity', activityText: 'APEL PAGI & TADARUS RAMADHAN' },
      { slotIndex: 2, label: '2', startTime: '08:00', endTime: '08:30', kind: 'lesson' },
      { slotIndex: 3, label: '3', startTime: '08:30', endTime: '09:00', kind: 'lesson' },
      { slotIndex: 4, label: '4', startTime: '09:00', endTime: '09:30', kind: 'lesson' },
      { slotIndex: -1, label: 'Ist. 1', startTime: '09:30', endTime: '09:45', kind: 'break', activityText: 'ISTIRAHAT KE-1' },
      { slotIndex: 5, label: '5', startTime: '09:45', endTime: '10:15', kind: 'lesson' },
      { slotIndex: 6, label: '6', startTime: '10:15', endTime: '10:45', kind: 'lesson' },
      { slotIndex: 7, label: '7', startTime: '10:45', endTime: '11:15', kind: 'lesson' },
      { slotIndex: -2, label: 'Ist. 2', startTime: '11:15', endTime: '11:35', kind: 'break', activityText: 'ISTIRAHAT & PERSIAPAN SHOLAT ZUHUR' },
      { slotIndex: 8, label: '8', startTime: '11:35', endTime: '12:05', kind: 'lesson' },
      { slotIndex: 9, label: '9', startTime: '12:05', endTime: '12:35', kind: 'lesson' },
      { slotIndex: 10, label: '10', startTime: '12:35', endTime: '13:05', kind: 'lesson' },
    ],
    Selasa: normalLessons.map((s) => ({ ...s })),
    Rabu: normalLessons.map((s) => ({ ...s })),
    Kamis: normalLessons.map((s) => ({ ...s })),
    Jumat: [
      { slotIndex: 0, label: 'Keg.', startTime: '07:30', endTime: '07:50', kind: 'activity', activityText: 'TADARUS / KAJIAN RAMADHAN' },
      { slotIndex: 1, label: '1', startTime: '07:50', endTime: '08:20', kind: 'lesson' },
      { slotIndex: 2, label: '2', startTime: '08:20', endTime: '08:50', kind: 'lesson' },
      { slotIndex: 3, label: '3', startTime: '08:50', endTime: '09:20', kind: 'lesson' },
      { slotIndex: 4, label: '4', startTime: '09:20', endTime: '09:50', kind: 'lesson' },
      { slotIndex: -1, label: 'Ist.', startTime: '09:50', endTime: '10:05', kind: 'break', activityText: 'ISTIRAHAT' },
      { slotIndex: 5, label: '5', startTime: '10:05', endTime: '10:35', kind: 'lesson' },
      { slotIndex: 6, label: '6', startTime: '10:35', endTime: '11:05', kind: 'lesson' },
      { slotIndex: -3, label: 'Jumat', startTime: '11:05', endTime: '12:30', kind: 'activity', activityText: 'PESANTREN KILAT / SHOLAT JUMAT BERJAMAAH' },
    ],
  };
}

export function createEmptyTimetable(): TimetableGrid {
  const grid = {} as TimetableGrid;
  for (const day of DAYS_LIST) {
    grid[day] = {};
    const maxPeriod = day === 'Jumat' ? 6 : 10;
    for (let p = 1; p <= maxPeriod; p++) {
      grid[day][p] = {};
      for (const cls of JADWAL_CLASSES) {
        grid[day][p][cls] = null;
      }
    }
  }
  return grid;
}

export function getAutoAcademicYear(refDate: Date = new Date()): string {
  const year = refDate.getFullYear();
  const month = refDate.getMonth() + 1; // 1..12
  // Kalender Pendidikan Indonesia: Juli–Desember masuk awal TP baru (year/year+1), Januari–Juni masih TP (year-1/year)
  return month >= 7 ? `${year}/${year + 1}` : `${year - 1}/${year}`;
}

export function getAutoSemester(refDate: Date = new Date()): 'Ganjil' | 'Genap' {
  const month = refDate.getMonth() + 1;
  return month >= 7 ? 'Ganjil' : 'Genap';
}

export function getAcademicYearOptions(refDate: Date = new Date()): string[] {
  const baseStart = refDate.getMonth() + 1 >= 7 ? refDate.getFullYear() : refDate.getFullYear() - 1;
  const list: string[] = [];
  for (let offset = -2; offset <= 4; offset++) {
    const start = baseStart + offset;
    list.push(`${start}/${start + 1}`);
  }
  return list;
}

export function countFilledTimetableCells(grid: TimetableGrid): number {
  let count = 0;
  for (const day of DAYS_LIST) {
    const maxP = day === 'Jumat' ? 6 : 10;
    for (let p = 1; p <= maxP; p++) {
      for (const cls of JADWAL_CLASSES) {
        if (grid[day]?.[p]?.[cls]) count++;
      }
    }
  }
  return count;
}

function buildArchiveSnapshot(state: PembagianTugasState): SavedScheduleArchive {
  const sem: 'Ganjil' | 'Genap' = state.semesterLabel === 'Genap' ? 'Genap' : 'Ganjil';
  return {
    id: `arch-${state.academicYear.replace(/[^0-9]/g, '')}-${sem}-${Date.now()}`,
    academicYear: state.academicYear,
    semesterLabel: sem,
    revisionCode: state.revisionCode,
    savedAt: new Date().toISOString(),
    assignmentsCount: state.assignments.length,
    filledCellsCount: countFilledTimetableCells(state.timetable),
    assignments: structuredClone(state.assignments),
    timetable: structuredClone(state.timetable),
    revisedTeacherCodes: [...state.revisedTeacherCodes],
    revisionHistory: structuredClone(state.revisionHistory),
  };
}

function upsertArchive(
  existing: SavedScheduleArchive[] | undefined,
  snapshot: SavedScheduleArchive,
): SavedScheduleArchive[] {
  const list = Array.isArray(existing) ? [...existing] : [];
  // Ganti arsip periode yang sama agar rapi, atau simpan paling atas
  const filtered = list.filter(
    (a) => !(a.academicYear === snapshot.academicYear && a.semesterLabel === snapshot.semesterLabel),
  );
  return [snapshot, ...filtered].slice(0, 12);
}

export function startNewSchedulePeriod(
  state: PembagianTugasState,
  params: {
    academicYear: string;
    semesterLabel: 'Ganjil' | 'Genap';
    academicYearMode: 'auto' | 'manual';
    fillMode: 'blank' | 'copy';
  },
): PembagianTugasState {
  const cleanYear = params.academicYear.trim() || getAutoAcademicYear();
  const filledCount = countFilledTimetableCells(state.timetable);
  const hasCurrentData = filledCount > 0 || state.assignments.length > 0;
  const nextArchives = hasCurrentData
    ? upsertArchive(state.archivedSchedules, buildArchiveSnapshot(state))
    : state.archivedSchedules || [];

  const today = new Date().toISOString().slice(0, 10);

  if (params.fillMode === 'copy') {
    const clonedGrid = structuredClone(state.timetable);
    for (const day of DAYS_LIST) {
      const maxP = day === 'Jumat' ? 6 : 10;
      for (let p = 1; p <= maxP; p++) {
        for (const cls of JADWAL_CLASSES) {
          const cell = clonedGrid[day]?.[p]?.[cls];
          if (cell) {
            clonedGrid[day][p][cls] = {
              ...cell,
              isRevised: false,
              revisionCode: '1A',
            };
          }
        }
      }
    }
    const clonedAssignments = structuredClone(state.assignments).map((a) => ({
      ...a,
      isRevised: false,
      revisedReason: undefined,
    }));
    return {
      ...state,
      academicYear: cleanYear,
      semesterLabel: params.semesterLabel,
      academicYearMode: params.academicYearMode,
      revisionCode: '1A',
      timetable: clonedGrid,
      assignments: clonedAssignments,
      revisedTeacherCodes: [],
      archivedSchedules: nextArchives,
      revisionHistory: [
        {
          id: `rev-${Date.now()}`,
          revisionCode: '1A',
          date: today,
          summary: `Jadwal Pelajaran Baru Semester ${params.semesterLabel} TP ${cleanYear} (disalin dari ${state.semesterLabel} TP ${state.academicYear} sebagai draf awal).`,
          affectedCells: filledCount,
          affectedTeachers: [],
        },
      ],
    };
  }

  return {
    ...state,
    academicYear: cleanYear,
    semesterLabel: params.semesterLabel,
    academicYearMode: params.academicYearMode,
    revisionCode: '1A',
    timetable: createEmptyTimetable(),
    assignments: [],
    revisedTeacherCodes: [],
    archivedSchedules: nextArchives,
    revisionHistory: [
      {
        id: `rev-${Date.now()}`,
        revisionCode: '1A',
        date: today,
        summary: `Jadwal Pelajaran Baru (Kosong) Semester ${params.semesterLabel} TP ${cleanYear}.`,
        affectedCells: 0,
        affectedTeachers: [],
      },
    ],
  };
}

export function restoreArchivedSchedule(
  state: PembagianTugasState,
  archiveId: string,
): PembagianTugasState | null {
  const archives = state.archivedSchedules || [];
  const target = archives.find((a) => a.id === archiveId);
  if (!target) return null;

  const remaining = archives.filter((a) => a.id !== archiveId);
  const hasCurrentData =
    countFilledTimetableCells(state.timetable) > 0 || state.assignments.length > 0;
  const nextArchives = hasCurrentData
    ? upsertArchive(remaining, buildArchiveSnapshot(state))
    : remaining;

  return {
    ...state,
    academicYear: target.academicYear,
    semesterLabel: target.semesterLabel,
    revisionCode: target.revisionCode,
    timetable: structuredClone(target.timetable),
    assignments: structuredClone(target.assignments),
    revisedTeacherCodes: [...target.revisedTeacherCodes],
    revisionHistory: structuredClone(target.revisionHistory),
    archivedSchedules: nextArchives,
  };
}

// Parse kode sel seperti "47I" -> { teacherCode: 47, subjectCode: "I" }
function parseCellToken(token: string, revised = false, revCode = '1B'): TimetableCell | null {
  const clean = token.trim().toUpperCase();
  if (!clean) return null;
  const m = clean.match(/^(\d+)([A-W])$/);
  if (!m) return null;
  return {
    teacherCode: Number(m[1]),
    subjectCode: m[2],
    isRevised: revised,
    revisionCode: revised ? revCode : '1A',
  };
}

// Seed jadwal autentik SMAN 2 Buay Bahuga Semester Ganjil TP 2026/2027 (Kode 1B dengan highlight revisi merah)
function buildInitialTimetableAndRevisions(): {
  timetable: TimetableGrid;
  revisedTeacherCodes: number[];
  assignments: TeachingAssignment[];
} {
  const grid = createEmptyTimetable();

  // Format: [day, period, rowTokens(28 kelas: X1..X10, XI1..XI10, XII1..XII8)]
  const rows: Array<[DayKey, number, string]> = [
    // SENIN (Jam 1 Upacara)
    ['Senin', 2, '47I 46J 31K 36B 25L 37U 22M 12L 35J 42D 16F 30F 24D 44Q 13A 19N 10O 4C 29F 49D 26R 21Q 33K 32L 7I 18V 2C 38H'],
    ['Senin', 3, '47I 46J 31K 36B 25L 37U 22M 12L 35J 42D 16F 30F 24D 44Q 13A 19N 10O 4C 29F 49D 8A 21Q 33K 32L 7I 18V 2C 9K'],
    ['Senin', 4, '52T 46J 31K 55O 25L 28E 22M 12L 35J 42D 16F 30F 24D 44Q 40F 50G 19N 10O 53T 29F 48E 8A 21Q 33K 32L 38H 18V 3B'],
    ['Senin', 5, '32L 52T 30F 46J 34N 47I 28E 33K 27A* 12L 11K 31R 29F 24D 50G 10O 55H 19N 25L 48E 6J 4C 21Q 26R 17T 38H 3B 9K'],
    ['Senin', 6, '32L 37U 30F 46J 34N 47I 28E 33K 27A* 12L 11K 31R 29F 24D 7I 10O 36B 15V 25L 39C 6J 4C 21Q 26G 40F 45M 14D 2C'],
    ['Senin', 7, '32L 37U 30F 46J 34N 38H 28E 33K 48E* 12L 11K 50G 29F 13A 7I 10O 36B 15V 25L 39C 6J 4C 21Q 49D 40F 45M 14D 2C'],
    ['Senin', 8, '46J 34N 38H 28E 37U 51O 53T 30F 25L 55R 20L 50G 52T 13A 35J 48E 45M 22M 39C 41Q 17T 6J 26R 33K 14D 19N 18V 23M'],
    ['Senin', 9, '46J 34N 39C 28E 37U 51O 43W 30F 25L 55H 50G 2C 13A 36B 11K 48E 45M 22M 32R 41Q 15E 6J 3B 24D 14D 19N 18V 8A'],
    ['Senin', 10, '46J 34N 39C 28E 38R 51O 43W 30F 25L 52O 50G 2C 13A 36B 11K 26R 45M 22M 32R 41Q 15E 6J 3B 24D 14D 19N 18V 8A'],

    // SELASA
    ['Selasa', 1, '41D 43W 27A 39C 22M 31K 54C 42D 38H 35J 47I 14D 24D 2C 26R* 49D 10O 48E 13A 33K 7I 16F 7I 15E 5C* 45M 29F 18V'],
    ['Selasa', 2, '41D 43W 27A 39C 22M 31K 54C 42D 38R 35J 47I 14D 24D 2C 26R* 49D 10O 48E 13A 33K 7I 16F 7I 15E 5C* 45M 29F 18V'],
    ['Selasa', 3, '43W 41D 39C 27A 22M 31K 38H 42D 47I 54C 11K 35J 2C 44Q 5C* 19N 49D 13A 9K 7I 16F 3B 21Q 33K 18V 14D 8A 15E'],
    ['Selasa', 4, '43W 41D 39C 27A 56O 53T 38R 51O 47I 54C 11K 35J 2C 44Q 5C* 19N 49D 13A 9K 7I 16F 3B 21Q 33K 18V 14D 8A 15E'],
    ['Selasa', 5, '31K 30F 28E 47I 38H 22M 46J 34N 33K 43W 20L 9K 50G 52T 40F 45M 48E 29F 39C 25L 24D 11K 6J 8A 10O 7I 37U 14D'],
    ['Selasa', 6, '31K 30F 28E 47I 54C 22M 46J 34N 33K 43W 20L 9K 50G 26R 40F 45M 48E 29F 39C 25L 24D 11K 6J 8A 10O 7I 37U 14D'],
    ['Selasa', 7, '38R 30F 28E 52T 54C 22M 46J 34N 33K 35J 31R 9K 55H 26R 40F 45M 27R 19N 39C 25L 24D 11K 6J 4C 10O 5C 37U 3B'],
    ['Selasa', 8, '56O 32L 38R 30F 28E 34N 51O 46J 43W 23M 31R 52T 12L 50G 44Q 18V 27R 19N 40F 53T 11K 4C 5C 17T 26R 45M 9K 3B'],
    ['Selasa', 9, '56O 32L 42U 38H 28E 34N 51O 46J 43W 23M 3B 2C* 12L 50G 44Q 13A 45M 36B 40F 41Q 4C 6J 5C 16F 8A 26R 9K 37U'],
    ['Selasa', 10, '56O 32L 42U 38R 28E 34N 51O 46J 53T 23M 3B 2C* 12L 55H 44Q 13A 45M 36B 40F 41Q 4C 6J 17T 16F 8A 26G 9K 37U'],

    // RABU
    ['Rabu', 1, '27A 39C 41D 43W 56O 54C 42D 36B 48E 52O 21Q 47I 35J 24D 44Q 45M 49D 19N 40F 13A 3B 8A 16F 7I 5C 18V 26G 23M'],
    ['Rabu', 2, '27A 39C 41D 43W 56O 54C 42D 36B 48E 52O 21Q 47I 35J 24D 44Q 45M 49D 19N 40F 13A 3B 8A 16F 7I 5C 18V 26R 23M'],
    ['Rabu', 3, '39C 28E 47I 41D 43W 42D 47I 27A 54C 36B 13A 48E 44Q 2C 35J 49D 19N 50G 17B 29S 4C 26G 12L 32L 10O 15E 7I 14D'],
    ['Rabu', 4, '39C 28E 47I 41D 43W 42D 47I 27A 54C 36B 13A 48E 44Q 2C 35J 49D 19N 50G 17B 29S 4C 26R 12L 32L 10O 15E 7I 14D'],
    ['Rabu', 5, '38H 28E 46J 34N 43D 54C 12L 47I 45M 48E 6J 55H 36B 35J 32L 3B 50G 10O 44Q 40F 26G 15E 49D 4C 22M 14D 42D 18V'],
    ['Rabu', 6, '37U 27A 46J 34N 43D 54C 12L 47I 45M 48E 6J 9K 36B 35J 32L 3B 50G 10O 44Q 40F 11K 15E 24D 4C 22M 14D 29F 18V'],
    ['Rabu', 7, '37U 27A 46J 34N 31K 30F 12L 42D 45M 48E 6J 9K 26R 35J 32L 55H 53T 10O 44Q 40F 11K 38H 24D 4C 22M 14D 29F 18V'],
    ['Rabu', 8, '45M 31K 25L 22M 30F 36B 34N 53T 51O 33K 52T 12L 26R 44Q 11K 40F 15V 29F 50G 32R 21Q 20L 38H 6J 18V 17T 23M 37U'],
    ['Rabu', 9, '45M 31K 25L 22M 30F 36B 34N 38H 51O 33K 2C 12L 9K 48E 11K 40F 15V 4C 50G 32R 21Q 20L 8A 6J 18V 19N 23M 37U'],
    ['Rabu', 10, '45M 31K 25L 22M 30F 46J 34N 38R 51O 33K 2C 12L 9K 48E 11K 40F 15V 4C 53T 29S 21Q 20L 8A 6J 18V 19N 17T 37U'],

    // KAMIS
    ['Kamis', 1, '28E 47I 41D 42U 36B 43W 54C 37U 49F 27A 14D 12L 44Q 40F 5C 4C 15V 10O 7I 39C 21Q 20L 16F 33K 22M 3B 2C 23M'],
    ['Kamis', 2, '28E 47I 41D 42U 36B 43W 54C 37U 49F 27A 14D 12L 44Q 40F 5C 4C 15V 10O 7I 39C 21Q 20L 16F 33K 22M 3B 2C 23M'],
    ['Kamis', 3, '28E 39C 43W 41D 27A 42D 36B 54C 37U 47I 6J 44Q 48E 35J 32L 10O 4C 22M 49D 29S 16F 7I 5C 3B 15E 40F 14D 2C'],
    ['Kamis', 4, '31K 39C 43W 41D 27A 42D 36B 54C 37U 47I 6J 44Q 48E 35J 32L 10O 4C 22M 49D 29S 16F 7I 5C 3B 15E 40F 14D 2C'],
    ['Kamis', 5, '34N 45M 53O 31K 47I 25L 30F 23M 42D 54C 21Q 35J 9K 32L 52T 26R 29F 27R 37H 50G 20L 24D 12L 6J 19N 10O 38H 7I'],
    ['Kamis', 6, '34N 45M 53O 31K 47I 25L 30F 23M 42D 54C 21Q 35J 9K 32L 41D 18V 29F 27R 48E 50G 20L 24D 12L 6J 19N 10O 15E 7I'],
    ['Kamis', 7, '34N 45M 53O 31K 52T 25L 30F 23M 49F 42D 21Q 35J 9K 32L 41D 18V 29F 55H 48E 37H 20L 24D 12L 38H 19N 10O 15E 17T'],
    ['Kamis', 8, '30F 56O 52T 25L 46J 28E 31K 51O 34N 53T 48E 44Q 35J 11K 55H 50G 19N 15V 9K 33K 38H 17T 26G 21Q 3B 5C 23M 42D'],
    ['Kamis', 9, '30F 56O 36B 25L 46J 28E 31K 51O 34N 43U 48E 14D* 35J 11K 17B 50G 19N 49D 9K 33K 24D 16F 15E 21Q 3B 40F 23M 29F'],
    ['Kamis', 10, '30F 56O 36B 25L 46J 38R 31K 28E 34N 43U 55H 14D* 35J 11K 17B 53T 19N 49D 9K 33K 24D 16F 15E 21Q 26G 40F 23M 29F'],

    // JUMAT (Jam 1–6)
    ['Jumat', 1, '39C 38H 22M 55O 54C 27A 42D 43W 36B 29F 2C 13A 47I 32L 41D 7I 4C 49D 44Q 3B 11K 24D 6J 16F 19N* 8A 18V 9K'],
    ['Jumat', 2, '39C 38R 22M 55O 54C 27A 42D 43W 36B 29F 2C 13A 47I 32L 41D 7I 4C 49D 44Q 3B 11K 24D 6J 16F 19N* 8A 18V 9K'],
    ['Jumat', 3, '41D 36B 22M 39C 43D 30F 27A 54C 42D 29F 20L 44Q 12L 47I 35J 18V 13A 7I 49D 25L 6J 11K 24D 21Q 14D 5C 37U 26R'],
    ['Jumat', 4, '41D 36B 34N 39C 43D 30F 27A 54C 42D 56O* 20L 44Q 12L 47I 35J 18V 13A 7I 49D 25L 6J 11K 24D 21Q 14D 5C 37U 26G'],
    ['Jumat', 5, '36B 41D 34N 30F 31K 46J 37U 28E 54C 56O* 14D 3B 2C 11K 48E 4C 7I 15V 25L 49D 20L 21Q 33K 24D 40F 10O 9K 29F'],
    ['Jumat', 6, '36B 41D 34N 30F 31K 46J 37U 28E 54C 56O* 14D 3B 2C 11K 48E 4C 7I 15V 25L 49D 20L 21Q 33K 24D 40F 10O 9K 29F'],
  ];

  const revisedTeacherSet = new Set<number>([5, 19, 26, 48, 56]);
  for (const [day, period, rowStr] of rows) {
    const tokens = rowStr.trim().split(/\s+/);
    JADWAL_CLASSES.forEach((cls, idx) => {
      const tok = tokens[idx];
      if (!tok) return;
      const isRev = tok.endsWith('*');
      const cleanTok = isRev ? tok.slice(0, -1) : tok;
      const cell = parseCellToken(cleanTok, isRev, '1B');
      if (cell) {
        grid[day][period][cls] = cell;
        if (isRev) revisedTeacherSet.add(cell.teacherCode);
      }
    });
  }

  // Derive TeachingAssignment summaries directly from the seeded timetable so form & grid match 100%!
  const teacherMap = new Map<
    number,
    { subjects: Set<string>; classes: Set<string>; maxBlockPerSubject: Record<string, 1 | 2 | 3> }
  >();

  for (const day of DAYS_LIST) {
    const maxP = day === 'Jumat' ? 6 : 10;
    for (const cls of JADWAL_CLASSES) {
      let p = 1;
      while (p <= maxP) {
        const cell = grid[day][p]?.[cls];
        if (!cell) {
          p++;
          continue;
        }
        let len = 1;
        while (p + len <= maxP) {
          const next = grid[day][p + len]?.[cls];
          if (next && next.teacherCode === cell.teacherCode && next.subjectCode === cell.subjectCode) {
            len++;
          } else {
            break;
          }
        }
        const entry = teacherMap.get(cell.teacherCode) || {
          subjects: new Set<string>(),
          classes: new Set<string>(),
          maxBlockPerSubject: {},
        };
        entry.subjects.add(cell.subjectCode);
        entry.classes.add(cls);
        const clamped = (Math.min(3, Math.max(1, len)) as 1 | 2 | 3);
        const prev = entry.maxBlockPerSubject[cell.subjectCode] || 1;
        if (clamped > prev) entry.maxBlockPerSubject[cell.subjectCode] = clamped;
        teacherMap.set(cell.teacherCode, entry);
        p += len;
      }
    }
  }

  const assignments: TeachingAssignment[] = Array.from(teacherMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([teacherCode, info]) => {
      const subjectCodes = Array.from(info.subjects).sort();
      return {
        id: `asg-${teacherCode}`,
        teacherCode,
        subjectCodes,
        subjectHours: Object.fromEntries(
          subjectCodes.map((sc) => [sc, info.maxBlockPerSubject[sc] || 2]),
        ),
        classNames: Array.from(info.classes).sort((a, b) => JADWAL_CLASSES.indexOf(a) - JADWAL_CLASSES.indexOf(b)),
        preferredDay: 'Otomatis',
        isRevised: revisedTeacherSet.has(teacherCode),
      };
    });

  return {
    timetable: grid,
    revisedTeacherCodes: Array.from(revisedTeacherSet).sort((a, b) => a - b),
    assignments,
  };
}

// Tugas Tambahan Awal sesuai file SK Pembagian Tugas & SK Guru Piket yang dikirim
export function buildInitialWakaAssignments(): WakaAssignment[] {
  return [
    { role: 'Waka Kurikulum', teacherCode: 20 }, // Intan Pertiwi, S.Pd.
    { role: 'Waka Kesiswaan', teacherCode: 8 }, // Mamad Fadholi, S.Pd.I.
    { role: 'Waka Sarpras', teacherCode: 24 }, // Yunita Destari, S.Pd.
    { role: 'Waka Humas', teacherCode: 16 }, // Yahya, S.Pd.I.
  ];
}

export function buildInitialHomeroomAssignments(): HomeroomAssignment[] {
  const mapping: Record<string, number> = {
    X1: 31, // Agus Maryana
    X2: 22, // Ani Sriwati
    X3: 36, // Ofan Nuriyan
    X4: 35, // Wida Awanda
    X5: 28, // Lestari
    X6: 26, // Dedi Sutanto
    X7: 32, // Sri Wahyuni
    X8: 34, // Dewi Yuli Novitasari
    XI1: 15, // Mufidah
    XI2: 11, // Mudrik Komariyah
    XI3: 47, // Iwan Fachrozi
    XI4: 33, // Anggun Rijiani
    XI5: 45, // Nabilah Khansa
    XI6: 10, // Nuraini
    XI7: 29, // Dede Sunandar
    XI8: 38, // Rusma Nirmala
    XII1: 3, // Suparti
    XII2: 12, // Triana Safriani
    XII3: 7, // Ponirin
    XII4: 14, // Siti Masruroh
    XII5: 4, // Sri Utami
    XII6: 30, // M. Zamroji
    XII7: 19, // Eva Dwi Kurniawati
  };
  return HOMEROOM_CLASSES.map((cls) => ({
    className: cls,
    teacherCode: mapping[cls] ?? null,
  }));
}

export function buildInitialPiketAssignments(): PiketAssignment[] {
  // Sesuai SK Lampiran Guru Piket SMAN 2 Buay Bahuga (kecuali Kode 1 Kepala Sekolah)
  return [
    { day: 'Senin', teacherCodes: [16, 2, 4, 18, 3, 36, 35, 34, 29] },
    { day: 'Selasa', teacherCodes: [8, 12, 19, 31, 46, 14, 27, 22, 23] },
    { day: 'Rabu', teacherCodes: [21, 24, 28, 25, 44, 32, 38, 6, 37] },
    { day: 'Kamis', teacherCodes: [20, 7, 11, 56, 47, 33, 26, 17, 41] },
    { day: 'Jumat', teacherCodes: [9, 13, 15, 39, 10, 5, 30, 40, 42] },
  ];
}

export function buildInitialPembagianTugasState(): PembagianTugasState {
  const { timetable, revisedTeacherCodes, assignments } = buildInitialTimetableAndRevisions();
  return {
    semesterLabel: 'Ganjil',
    academicYear: '2026/2027',
    revisionCode: '1B',
    activeScheduleMode: 'reguler',
    teachers: INITIAL_CODED_TEACHERS.map((t) => ({ ...t })),
    assignments,
    timetable,
    revisedTeacherCodes,
    revisionHistory: [
      {
        id: 'rev-1a',
        revisionCode: '1A',
        date: '2026-07-13',
        summary: 'Jadwal Pelajaran Awal Semester Ganjil TP 2026/2027 (56 guru, 28 kelas).',
        affectedCells: 0,
        affectedTeachers: [],
      },
      {
        id: 'rev-1b',
        revisionCode: '1B',
        date: '2026-07-20',
        summary:
          'Revisi 1B: Penyesuaian jam mengajar Kode 5 (Eko Frandoko), Kode 19 (Eva Dwi Kurniawati), Kode 26 (Dedi Sutanto), Kode 48 (Meiliana), dan Kode 56 (Riki Ari Irawan).',
        affectedCells: 14,
        affectedTeachers: [5, 19, 26, 48, 56],
      },
    ],
    regularTimes: buildDefaultRegularTimes(),
    ramadhanTimes: buildDefaultRamadhanTimes(),
    wakaAssignments: buildInitialWakaAssignments(),
    homeroomAssignments: buildInitialHomeroomAssignments(),
    piketAssignments: buildInitialPiketAssignments(),
    homeroomMigrated30: true,
    updatedAt: new Date().toISOString(),
  };
}

// =============================================================================
// PENYIMPANAN & SINKRONISASI LINTAS RUANG (Waka Kurikulum ↔ Jadwal ↔ Piket ↔ Walas)
// =============================================================================
const STORAGE_KEY = 'sman2bb_pembagian_tugas_v1';
type StateListener = (state: PembagianTugasState) => void;
const listeners = new Set<StateListener>();

export function loadPembagianTugasState(): PembagianTugasState {
  if (typeof window === 'undefined') return buildInitialPembagianTugasState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PembagianTugasState;
      if (parsed && Array.isArray(parsed.teachers) && parsed.timetable) {
        let dirty = false;
        if (!parsed.homeroomMigrated30) {
          const existing = Array.isArray(parsed.homeroomAssignments) ? parsed.homeroomAssignments : [];
          const existingSet = new Set(existing.map((h) => h.className));
          const missing = HOMEROOM_CLASSES.filter((cls) => !existingSet.has(cls));
          parsed.homeroomAssignments = [
            ...existing,
            ...missing.map((cls) => ({ className: cls, teacherCode: null })),
          ];
          parsed.homeroomMigrated30 = true;
          dirty = true;
        }
        if (!parsed.nipSynced2026Pdf) {
          parsed.teachers = parsed.teachers.map((t) => {
            const official = findOfficialGuruByName(t.name);
            if (!official) return t;
            return {
              ...t,
              nip: official.nip,
            };
          });
          parsed.nipSynced2026Pdf = true;
          dirty = true;
        }
        if (dirty) {
          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          } catch {
            // ignore quota error
          }
        }
        return parsed;
      }
    }
  } catch {
    // ignore corrupt cache
  }
  const seed = buildInitialPembagianTugasState();
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  } catch {
    // ignore quota error
  }
  return seed;
}

export function savePembagianTugasState(
  next: PembagianTugasState,
  options?: { skipRemoteSync?: boolean },
): void {
  const stamped: PembagianTugasState = { ...next, updatedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
  } catch {
    // ignore quota error
  }
  listeners.forEach((fn) => {
    try {
      fn(stamped);
    } catch {
      // ignore listener error
    }
  });
  if (!options?.skipRemoteSync && remoteSyncConfig.enabled) {
    scheduleRemoteCurriculumPush(stamped);
  }
}

export function subscribePembagianTugas(fn: StateListener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

// =============================================================================
// SINKRONISASI SUPABASE OTOMATIS (Khusus akun pemilik & Waka Kurikulum/TU/Admin)
// =============================================================================
export interface CurriculumSyncStatus {
  phase: 'idle' | 'syncing' | 'saved' | 'migration_missing' | 'error';
  enabled: boolean;
  lastSavedAt?: string;
  lastEmail?: string;
  message?: string;
}

type SyncStatusListener = (status: CurriculumSyncStatus) => void;
const syncStatusListeners = new Set<SyncStatusListener>();

let remoteSyncConfig: { enabled: boolean; isPrimaryOwner: boolean; userEmail?: string } = {
  enabled: false,
  isPrimaryOwner: false,
};
let pushTimer: number | null = null;
let currentSyncStatus: CurriculumSyncStatus = { phase: 'idle', enabled: false };

function emitSyncStatus(next: CurriculumSyncStatus) {
  currentSyncStatus = next;
  syncStatusListeners.forEach((fn) => {
    try {
      fn(next);
    } catch {
      // ignore listener error
    }
  });
}

export function getCurriculumSyncStatus(): CurriculumSyncStatus {
  return currentSyncStatus;
}

export function subscribeCurriculumSyncStatus(fn: SyncStatusListener): () => void {
  syncStatusListeners.add(fn);
  fn(currentSyncStatus);
  return () => {
    syncStatusListeners.delete(fn);
  };
}

export function configureSupabaseCurriculumSync(config: {
  enabled: boolean;
  isPrimaryOwner?: boolean;
  userEmail?: string;
}): void {
  remoteSyncConfig = {
    enabled: config.enabled,
    isPrimaryOwner: Boolean(config.isPrimaryOwner),
    userEmail: config.userEmail,
  };
  if (!config.enabled && pushTimer !== null) {
    window.clearTimeout(pushTimer);
    pushTimer = null;
  }
  emitSyncStatus({
    phase: 'idle',
    enabled: config.enabled,
    lastEmail: config.userEmail,
    lastSavedAt: currentSyncStatus.lastSavedAt,
  });
}

function scheduleRemoteCurriculumPush(stateToPush: PembagianTugasState) {
  if (typeof window === 'undefined') return;
  if (pushTimer !== null) window.clearTimeout(pushTimer);
  emitSyncStatus({
    ...currentSyncStatus,
    phase: 'syncing',
    enabled: true,
    message: 'Menyimpan otomatis ke Supabase...',
  });
  pushTimer = window.setTimeout(() => {
    pushTimer = null;
    void pushPembagianTugasToSupabase(stateToPush);
  }, 550);
}

export async function pushPembagianTugasToSupabase(
  stateOverride?: PembagianTugasState,
): Promise<{ ok: boolean; migrationMissing?: boolean; message: string }> {
  const payload = stateOverride || loadPembagianTugasState();
  emitSyncStatus({
    ...currentSyncStatus,
    phase: 'syncing',
    enabled: true,
    message: 'Menyimpan ke Supabase...',
  });
  try {
    const res = await apiFetch<{ saved: boolean; updatedAt: string; updatedByEmail: string; message: string }>(
      '/api/curriculum/state',
      {
        method: 'PUT',
        body: JSON.stringify({ state: payload }),
      },
    );
    emitSyncStatus({
      phase: 'saved',
      enabled: true,
      lastSavedAt: res.updatedAt,
      lastEmail: res.updatedByEmail,
      message: res.message,
    });
    return { ok: true, message: res.message };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Gagal menyimpan data ke Supabase.';
    const migrationMissing = msg.includes('010') || msg.toLowerCase().includes('tabel penyimpanan');
    emitSyncStatus({
      ...currentSyncStatus,
      phase: migrationMissing ? 'migration_missing' : 'error',
      enabled: remoteSyncConfig.enabled,
      message: msg,
    });
    return { ok: false, migrationMissing, message: msg };
  }
}

export async function pullPembagianTugasFromSupabase(options?: {
  seedIfEmpty?: boolean;
}): Promise<{ found: boolean; migrationMissing?: boolean; message?: string }> {
  try {
    const res = await apiFetch<{
      found: boolean;
      migrationMissing?: boolean;
      updatedByEmail?: string;
      updatedAt?: string;
      state?: PembagianTugasState | null;
      message?: string;
    }>('/api/curriculum/state');

    if (res.migrationMissing) {
      emitSyncStatus({
        ...currentSyncStatus,
        phase: 'migration_missing',
        enabled: remoteSyncConfig.enabled,
        message: res.message || 'Jalankan Migrasi SQL 010 di Supabase.',
      });
      return { found: false, migrationMissing: true, message: res.message };
    }

    if (res.found && res.state && Array.isArray(res.state.teachers) && res.state.timetable) {
      savePembagianTugasState(res.state, { skipRemoteSync: true });
      emitSyncStatus({
        phase: 'saved',
        enabled: remoteSyncConfig.enabled,
        lastSavedAt: res.updatedAt,
        lastEmail: res.updatedByEmail,
        message: `Data dimuat otomatis dari Supabase (${res.updatedByEmail || 'cloud'}).`,
      });
      return { found: true };
    }

    if (options?.seedIfEmpty && remoteSyncConfig.enabled) {
      await pushPembagianTugasToSupabase(loadPembagianTugasState());
    }
    return { found: false };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Gagal memuat data dari Supabase.';
    emitSyncStatus({
      ...currentSyncStatus,
      phase: 'error',
      enabled: remoteSyncConfig.enabled,
      message: msg,
    });
    return { found: false, message: msg };
  }
}

// =============================================================================
// SMART SCHEDULER ENGINE — 4 ATURAN PENJADWALAN OTOMATIS
// =============================================================================
export interface ScheduleAuditResult {
  conflicts: Array<{ day: DayKey; period: number; teacherCode: number; classes: string[] }>;
  singleAfterBreak2: Array<{ day: DayKey; period: number; className: string; cell: TimetableCell }>;
  splitSameTeacherPairs: Array<{ day: DayKey; className: string; teacherCode: number; periods: number[] }>;
  teachersWithFirstTwo: number;
  teachersWithLastTwo: number;
  totalActiveTeachers: number;
}

// Segmen jam yang TIDAK terpotong Istirahat ke-1 atau Istirahat ke-2
function getContiguousSegments(day: DayKey): number[][] {
  if (day === 'Senin') {
    // Jam 1 = Upacara; Ist 1 setelah 4; Ist 2 setelah 7
    return [[2, 3, 4], [5, 6, 7], [8, 9, 10]];
  }
  if (day === 'Jumat') {
    // Ist setelah 4; Solat Jumat setelah 6
    return [[1, 2, 3, 4], [5, 6]];
  }
  // Selasa, Rabu, Kamis: Ist 1 setelah 4; Ist 2 setelah 7
  return [[1, 2, 3, 4], [5, 6, 7], [8, 9, 10]];
}

export function auditTimetableRules(timetable: TimetableGrid): ScheduleAuditResult {
  const conflicts: ScheduleAuditResult['conflicts'] = [];
  const singleAfterBreak2: ScheduleAuditResult['singleAfterBreak2'] = [];
  const splitSameTeacherPairs: ScheduleAuditResult['splitSameTeacherPairs'] = [];
  const activeTeachers = new Set<number>();
  const hasFirstTwo = new Set<number>();
  const hasLastTwo = new Set<number>();

  for (const day of DAYS_LIST) {
    const maxP = day === 'Jumat' ? 6 : 10;
    const firstTwo = day === 'Senin' ? [2, 3] : [1, 2];
    const lastTwo = day === 'Jumat' ? [5, 6] : [9, 10];

    // 1. Cek bentrok guru di jam yang sama
    for (let p = 1; p <= maxP; p++) {
      const teacherClasses = new Map<number, string[]>();
      for (const cls of JADWAL_CLASSES) {
        const cell = timetable[day][p]?.[cls];
        if (!cell) continue;
        activeTeachers.add(cell.teacherCode);
        if (firstTwo.includes(p)) hasFirstTwo.add(cell.teacherCode);
        if (lastTwo.includes(p)) hasLastTwo.add(cell.teacherCode);
        const list = teacherClasses.get(cell.teacherCode) || [];
        list.push(cls);
        teacherClasses.set(cell.teacherCode, list);
      }
      teacherClasses.forEach((classes, teacherCode) => {
        if (classes.length > 1) {
          conflicts.push({ day, period: p, teacherCode, classes });
        }
      });
    }

    // 2. Cek tidak ada 1 jam berdiri sendiri setelah istirahat ke-2 (Senin–Kamis, slot 8–10)
    if (day !== 'Jumat') {
      for (const cls of JADWAL_CLASSES) {
        const afterBreak = [8, 9, 10].map((p) => ({ p, cell: timetable[day][p]?.[cls] || null }));
        for (let i = 0; i < afterBreak.length; i++) {
          const curr = afterBreak[i];
          if (!curr.cell) continue;
          const prevSame =
            i > 0 && afterBreak[i - 1].cell && afterBreak[i - 1].cell!.teacherCode === curr.cell.teacherCode;
          const nextSame =
            i < afterBreak.length - 1 &&
            afterBreak[i + 1].cell &&
            afterBreak[i + 1].cell!.teacherCode === curr.cell.teacherCode;
          if (!prevSame && !nextSame) {
            singleAfterBreak2.push({ day, period: curr.p, className: cls, cell: curr.cell });
          }
        }
      }
    }

    // 3. Cek guru yang mengajar di kelas yang sama pada hari sama tapi terpisah istirahat / tidak berurutan
    for (const cls of JADWAL_CLASSES) {
      const teacherPeriods = new Map<number, number[]>();
      for (let p = 1; p <= maxP; p++) {
        const cell = timetable[day][p]?.[cls];
        if (!cell) continue;
        const arr = teacherPeriods.get(cell.teacherCode) || [];
        arr.push(p);
        teacherPeriods.set(cell.teacherCode, arr);
      }
      const segs = getContiguousSegments(day);
      teacherPeriods.forEach((periods, teacherCode) => {
        if (periods.length < 2) return;
        const sameSeg = segs.some((seg) => periods.every((p) => seg.includes(p)));
        const consecutive = periods.every((p, idx) => idx === 0 || p === periods[idx - 1] + 1);
        if (!sameSeg || !consecutive) {
          splitSameTeacherPairs.push({ day, className: cls, teacherCode, periods });
        }
      });
    }
  }

  return {
    conflicts,
    singleAfterBreak2,
    splitSameTeacherPairs,
    teachersWithFirstTwo: hasFirstTwo.size,
    teachersWithLastTwo: hasLastTwo.size,
    totalActiveTeachers: activeTeachers.size,
  };
}

/**
 * Penempatan otomatis jadwal dari daftar tugas mengajar guru:
 * - Menggabungkan 2 mata pelajaran berbeda dari guru yang sama di kelas yang sama (mis. 1 JP + 1 JP) menjadi 1 blok berurutan tanpa terpisah istirahat.
 * - Tidak menempatkan blok 1 JP sendirian setelah Istirahat ke-2 (slot 8–10).
 * - Mengupayakan setiap guru mendapat slot 2 jam pertama dan 2 jam terakhir secara merata.
 * - Menjamin bebas bentrok guru & bebas bentrok kelas.
 */
export function placeAssignmentBlockAutomatically(
  currentGrid: TimetableGrid,
  params: {
    teacherCode: number;
    subjectCodes: string[];
    subjectHours: Record<string, 1 | 2 | 3>;
    classNames: string[];
    preferredDay: DayKey | 'Otomatis';
    revisionCode: string;
    markRevised: boolean;
  },
): {
  nextGrid: TimetableGrid;
  placedCount: number;
  unplaced: Array<{ className: string; reason: string }>;
} {
  const nextGrid = structuredClone(currentGrid) as TimetableGrid;
  const unplaced: Array<{ className: string; reason: string }> = [];
  let placedCount = 0;

  // Hitung apakah guru sudah punya jam 2 pertama / 2 terakhir untuk penyeimbangan
  const teacherSlotStats = (tc: number) => {
    let firstTwo = 0;
    let lastTwo = 0;
    for (const d of DAYS_LIST) {
      const f = d === 'Senin' ? [2, 3] : [1, 2];
      const l = d === 'Jumat' ? [5, 6] : [9, 10];
      for (const c of JADWAL_CLASSES) {
        for (const p of f) if (nextGrid[d][p]?.[c]?.teacherCode === tc) firstTwo++;
        for (const p of l) if (nextGrid[d][p]?.[c]?.teacherCode === tc) lastTwo++;
      }
    }
    return { firstTwo, lastTwo };
  };

  for (const cls of params.classNames) {
    // Susun urutan sequence jam per mata pelajaran untuk guru ini di kelas cls
    // Contoh: Prakarya (R, 1 JP) + Seni Budaya (G, 1 JP) -> ['R', 'G'] (2 JP berurutan tanpa dipisahkan istirahat!)
    const expanded: string[] = [];
    for (const sc of params.subjectCodes) {
      const hrs = params.subjectHours[sc] || 2;
      for (let i = 0; i < hrs; i++) expanded.push(sc);
    }
    if (expanded.length === 0) continue;

    // Pecah menjadi blok maksimal 3 JP (selalu prioritaskan menggabungkan mapel 1 JP berpasangan!)
    const chunks: string[][] = [];
    if (expanded.length <= 3) {
      chunks.push(expanded);
    } else {
      let idx = 0;
      while (idx < expanded.length) {
        chunks.push(expanded.slice(idx, idx + 2));
        idx += 2;
      }
    }

    const stats = teacherSlotStats(params.teacherCode);
    const dayOrder: DayKey[] =
      params.preferredDay !== 'Otomatis'
        ? [params.preferredDay, ...DAYS_LIST.filter((d) => d !== params.preferredDay)]
        : [...DAYS_LIST];

    for (const chunk of chunks) {
      const len = chunk.length;
      let placed = false;

      // Kumpulkan kandidat slot berurutan dalam 1 segmen (tidak pernah melewati Istirahat 1 atau Istirahat 2!)
      const candidates: Array<{ day: DayKey; startP: number; score: number }> = [];
      for (const day of dayOrder) {
        const segs = getContiguousSegments(day);
        for (const seg of segs) {
          for (let i = 0; i <= seg.length - len; i++) {
            const periods = seg.slice(i, i + len);
            // Aturan 2: Dilarang blok 1 jam sendirian setelah istirahat ke-2 (slot 8–10)
            if (day !== 'Jumat' && len === 1 && periods[0] >= 8) continue;

            // Cek bebas bentrok kelas & bebas bentrok guru
            const free = periods.every((p) => {
              if (nextGrid[day][p]?.[cls] != null) return false;
              for (const otherCls of JADWAL_CLASSES) {
                if (nextGrid[day][p]?.[otherCls]?.teacherCode === params.teacherCode) return false;
              }
              return true;
            });
            if (!free) continue;

            // Skor prioritas untuk memenuhi distribusi 2 jam awal & 2 jam akhir guru
            let score = 0;
            if (day === params.preferredDay) score += 20;
            const firstTwo = day === 'Senin' ? [2, 3] : [1, 2];
            const lastTwo = day === 'Jumat' ? [5, 6] : [9, 10];
            if (stats.firstTwo === 0 && periods.some((p) => firstTwo.includes(p))) score += 15;
            if (stats.lastTwo === 0 && periods.some((p) => lastTwo.includes(p))) score += 15;
            if (len >= 2 && periods.every((p) => p <= 4)) score += 6;
            if (len >= 2 && periods.every((p) => p >= 5 && p <= 7)) score += 4;
            // Utamakan blok pasangan 2 JP yang menyambung 2 mapel 1 JP
            if (new Set(chunk).size > 1 && len === 2) score += 8;

            candidates.push({ day, startP: periods[0], score });
          }
        }
      }

      candidates.sort((a, b) => b.score - a.score);
      if (candidates.length > 0) {
        const best = candidates[0];
        for (let k = 0; k < chunk.length; k++) {
          nextGrid[best.day][best.startP + k][cls] = {
            teacherCode: params.teacherCode,
            subjectCode: chunk[k],
            isRevised: params.markRevised,
            revisionCode: params.markRevised ? params.revisionCode : '1A',
          };
          placedCount++;
        }
        placed = true;
      }

      if (!placed) {
        unplaced.push({
          className: cls,
          reason: `Tidak ditemukan ${len} slot kosong berurutan bebas bentrok (tanpa memisahkan istirahat).`,
        });
      }
    }
  }

  return { nextGrid, placedCount, unplaced };
}

/**
 * Mengacak dan membagi rata Guru Piket ke Senin–Jumat secara otomatis,
 * KECUALI Kepala Sekolah (Kode 1).
 */
export function randomizePiketAssignments(
  teachers: CodedTeacher[],
  excludeCodes: number[] = [1],
): PiketAssignment[] {
  const pool = teachers
    .filter((t) => !excludeCodes.includes(t.code) && !t.isPrincipal)
    .map((t) => t.code);

  // Fisher-Yates shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const buckets: Record<DayKey, number[]> = {
    Senin: [],
    Selasa: [],
    Rabu: [],
    Kamis: [],
    Jumat: [],
  };

  pool.forEach((code, idx) => {
    const day = DAYS_LIST[idx % DAYS_LIST.length];
    buckets[day].push(code);
  });

  return DAYS_LIST.map((day) => ({
    day,
    teacherCodes: buckets[day].sort((a, b) => a - b),
  }));
}

export function formatTeacherDisplayName(teachers: CodedTeacher[], code: number | null): string {
  if (!code) return '-';
  const t = teachers.find((x) => x.code === code);
  return t ? `${t.code}. ${t.name}` : `Kode ${code}`;
}

export function getTeacherByCode(teachers: CodedTeacher[], code: number | null): CodedTeacher | undefined {
  if (!code) return undefined;
  return teachers.find((x) => x.code === code);
}

export function buildRevisionCodeNext(current: string): string {
  const m = current.trim().toUpperCase().match(/^(\d+)([A-Z])$/);
  if (!m) return '1B';
  const num = m[1];
  const ch = m[2].charCodeAt(0);
  if (ch >= 90) return `${Number(num) + 1}A`;
  return `${num}${String.fromCharCode(ch + 1)}`;
}

// Rekap jam, mapel, dan kelas per guru untuk sinkronisasi ke Database TU & WhatsApp
export interface TeacherScheduleSummary {
  teacherCode: number;
  name: string;
  nip?: string;
  totalHours: number;
  subjectCodes: string[];
  subjectNames: string[];
  classNames: string[];
  homeroomClass: string | null;
  wakaRoles: string[];
  piketDays: DayKey[];
}

export function summarizeTeachersFromState(state: PembagianTugasState): TeacherScheduleSummary[] {
  const hourMap = new Map<number, number>();
  const subMap = new Map<number, Set<string>>();
  const clsMap = new Map<number, Set<string>>();

  for (const day of DAYS_LIST) {
    const maxP = day === 'Jumat' ? 6 : 10;
    for (let p = 1; p <= maxP; p++) {
      for (const cls of JADWAL_CLASSES) {
        const cell = state.timetable[day][p]?.[cls];
        if (!cell) continue;
        hourMap.set(cell.teacherCode, (hourMap.get(cell.teacherCode) || 0) + 1);
        const sSet = subMap.get(cell.teacherCode) || new Set<string>();
        sSet.add(cell.subjectCode);
        subMap.set(cell.teacherCode, sSet);
        const cSet = clsMap.get(cell.teacherCode) || new Set<string>();
        cSet.add(cls);
        clsMap.set(cell.teacherCode, cSet);
      }
    }
  }

  return state.teachers.map((t) => {
    const sCodes = Array.from(subMap.get(t.code) || []).sort();
    const homeroom = state.homeroomAssignments.find((h) => h.teacherCode === t.code)?.className || null;
    const wakaRoles = state.wakaAssignments
      .filter((w) => w.teacherCode === t.code)
      .map((w) => w.role);
    const piketDays = state.piketAssignments
      .filter((p) => p.teacherCodes.includes(t.code))
      .map((p) => p.day);

    return {
      teacherCode: t.code,
      name: t.name,
      nip: t.nip,
      totalHours: hourMap.get(t.code) || 0,
      subjectCodes: sCodes,
      subjectNames: sCodes.map((c) => SUBJECT_BY_CODE[c]?.name || c),
      classNames: Array.from(clsMap.get(t.code) || []).sort(
        (a, b) => JADWAL_CLASSES.indexOf(a) - JADWAL_CLASSES.indexOf(b),
      ),
      homeroomClass: homeroom,
      wakaRoles,
      piketDays,
    };
  });
}

export interface TuTeacherDirectoryEntry {
  teacherCode: number | null;
  name: string;
  nip: string | null;
  employmentStatus: 'PNS' | 'PPPK' | 'GTT' | 'Honorer' | 'Lainnya';
  subjectNames: string[];
  classNames: string[];
  homeroomClass: string | null;
  wakaRoles: string[];
  piketDays: DayKey[];
  extraPositions: string[];
  totalHours: number;
}

export function inferEmploymentStatusFromNip(
  nip?: string | null,
): 'PNS' | 'PPPK' | 'GTT' | 'Honorer' | 'Lainnya' {
  const digits = normalizeNipDigits(nip);
  if (digits.length < 18) return 'GTT';
  // TMT pengangkatan PPPK (digit ke-13..14 = '21' pada format YYYYMMDD YYYYMM G XXX)
  if (digits.slice(12, 14) === '21') return 'PPPK';
  return 'PNS';
}

/**
 * Menggabungkan seluruh 56 guru Jadwal Pelajaran (Kode 1–56) dengan
 * seluruh 44 entri resmi dari Nama_guru_dan_NIP_28ba9b50.pdf (termasuk staf/pustakawan
 * yang tidak tercantum di kode jam mengajar, sehingga total menjadi 58 guru & pegawai lengkap).
 */
export function buildCompleteTuTeacherDirectory(
  stateOverride?: PembagianTugasState,
): TuTeacherDirectoryEntry[] {
  const state = stateOverride || loadPembagianTugasState();
  const summaries = summarizeTeachersFromState(state);
  const coveredNipDigits = new Set<string>();
  const coveredNames = new Set<string>();

  const entries: TuTeacherDirectoryEntry[] = summaries.map((t) => {
    const official = findOfficialGuruByName(t.name);
    const verifiedNip = official?.nip || t.nip || null;
    const nipDigits = normalizeNipDigits(verifiedNip);
    if (nipDigits) coveredNipDigits.add(nipDigits);
    coveredNames.add(t.name.toLowerCase().replace(/[^a-z0-9]/g, ''));

    const extraPositions: string[] = [];
    if (t.teacherCode === 1) extraPositions.push('Kepala Sekolah');
    for (const role of t.wakaRoles) {
      if (!extraPositions.includes(role)) extraPositions.push(role);
    }
    if (t.homeroomClass) extraPositions.push('Wali Kelas');
    if (t.piketDays.length > 0) extraPositions.push(`Guru Piket (${t.piketDays.join(', ')})`);
    if (t.subjectNames.length > 0 && extraPositions.length === 0) extraPositions.push('Guru Mapel');

    return {
      teacherCode: t.teacherCode,
      name: t.name,
      nip: verifiedNip,
      employmentStatus: inferEmploymentStatusFromNip(verifiedNip),
      subjectNames: t.subjectNames,
      classNames: t.classNames,
      homeroomClass: t.homeroomClass,
      wakaRoles: t.wakaRoles,
      piketDays: t.piketDays,
      extraPositions,
      totalHours: t.totalHours,
    };
  });

  // Tambahkan pegawai/staf dari PDF Nama_guru_dan_NIP_28ba9b50.pdf yang belum masuk Kode 1–56
  for (const off of OFFICIAL_GURU_NIP_LIST) {
    const nipDigits = normalizeNipDigits(off.nip);
    const nameKey = off.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (nipDigits && coveredNipDigits.has(nipDigits)) continue;
    if (coveredNames.has(nameKey)) continue;

    const isLibrarian = /pust/i.test(off.name);
    entries.push({
      teacherCode: null,
      name: off.name,
      nip: off.nip,
      employmentStatus: inferEmploymentStatusFromNip(off.nip),
      subjectNames: [],
      classNames: [],
      homeroomClass: null,
      wakaRoles: [],
      piketDays: [],
      extraPositions: [isLibrarian ? 'Pustakawan' : 'Tenaga Kependidikan'],
      totalHours: 0,
    });
  }

  return entries.sort((a, b) => a.name.localeCompare(b.name, 'id'));
}

// 8 Tugas Resmi Guru Piket sesuai file Laporan_Guru_Piket_compressed__1__529d746c.pdf
export const OFFICIAL_GURU_PIKET_DUTIES: string[] = [
  'Menyambut kehadiran peserta didik di depan gerbang sekolah.',
  'Mengecek seragam dan kelengkapan atribut peserta didik sesuai aturan sekolah.',
  'Mencatat dan menangani (membina) peserta didik yang datang terlambat.',
  'Mengecek dan mengontrol ketertiban dan kebersihan kelas serta lingkungan sekolah.',
  'Mengkondisikan kelas jika ada guru mata pelajaran yang berhalangan hadir.',
  'Mencatat kehadiran peserta didik dan guru di buku daftar hadir dan jurnal piket.',
  'Menjaga kondusifitas kegiatan belajar mengajar selama dan di luar jam pelajaran.',
  'Memastikan seluruh peserta didik meninggalkan sekolah pada saat jam pulang.',
];

// 15 Rincian Tugas Resmi Wali Kelas sesuai file Laporan_wali_kelas_x7_115dc816.pdf
export const OFFICIAL_WALI_KELAS_DUTIES: string[] = [
  'Melaksanakan tanggung jawab yang diberikan oleh Kepala Sekolah.',
  'Berperan sebagai pengelola kelas.',
  'Mengenal dan memahami situasi kelasnya secara menyeluruh.',
  'Menyelenggarakan administrasi kelas (denah duduk, papan absen, jadwal, daftar piket, struktur pengurus, tata tertib, buku kemajuan belajar, inventaris, buku kasus, rapor, prestasi).',
  'Memberikan motivasi kepada siswa agar belajar sungguh-sungguh di sekolah maupun di luar sekolah.',
  'Memantapkan siswa dalam melaksanakan tatakrama, sopan santun, dan tata tertib sekolah.',
  'Menangani/mengatasi hambatan dan gangguan terhadap kelancaran kegiatan kelas dan sekolah.',
  'Mengarahkan siswa mengikuti kegiatan sekolah seperti upacara bendera, ceramah, perlombaan, dan lainnya.',
  'Membimbing siswa dalam kegiatan ekstrakurikuler, pemilihan pengurus OSIS, ketua kelas, dan acara kelas.',
  'Melakukan kunjungan rumah (Home Visit) kepada orang tua/wali bila diperlukan.',
  'Memberikan masukan dalam penentuan kenaikan kelas bagi siswa binaannya.',
  'Mengarahkan siswa agar peduli terhadap kebersihan dan lingkungan sekolah.',
  'Mengajukan saran dan usul kepada pimpinan sekolah mengenai siswa binaannya.',
  'Membuat laporan tertulis secara rutin setiap bulan.',
  'Mengisi dan membagikan Buku Laporan Pendidikan (Rapor) kepada wali siswa.',
];
