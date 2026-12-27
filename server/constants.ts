/**
 * Menghitung perkiraan hari pertama Tahun Ajaran baru menurut Kalender Pendidikan
 * Kemendikdasmen / Dinas Pendidikan Provinsi Lampung (hari Senin pada rentang 12–18 Juli).
 */
export function getAcademicYearStartDate(year: number): Date {
  for (let day = 12; day <= 18; day++) {
    const candidate = new Date(year, 6, day, 0, 0, 0, 0); // Bulan 6 = Juli
    if (candidate.getDay() === 1) return candidate; // 1 = Senin
  }
  return new Date(year, 6, 15, 0, 0, 0, 0);
}

export function getActiveAcademicYear(date: Date = new Date()): string {
  const year = date.getFullYear();
  const startThisYear = getAcademicYearStartDate(year);
  return date >= startThisYear ? `${year}/${year + 1}` : `${year - 1}/${year}`;
}

export function getActiveSemester(date: Date = new Date()): 'Ganjil' | 'Genap' {
  const year = date.getFullYear();
  const startThisYear = getAcademicYearStartDate(year);
  return date >= startThisYear ? 'Ganjil' : 'Genap';
}

export const SCHOOL_INFO = {
  name: 'SMAN 2 Buay Bahuga',
  appTitle: 'ADMINISTRASI GURU SMAN 2 BUAY BAHUGA',
  subtitle: 'Sistem Informasi Administrasi dan Pembelajaran Digital Berbasis AI',
  district: 'Kecamatan Buay Bahuga',
  regency: 'Kabupaten Way Kanan',
  province: 'Provinsi Lampung',
  country: 'Indonesia',
  get defaultAcademicYear(): string {
    return getActiveAcademicYear();
  },
  get defaultSemester(): 'Ganjil' | 'Genap' {
    return getActiveSemester();
  },
  youtubeChannelUrl: 'https://www.youtube.com/@masdedisutanto',
  youtubeChannelId: 'UCx5qfIEFl1SgQOZUfq_ppfQ',
};

export const CLASSROOMS_LIST: Array<{ name: string; grade_level: 'X' | 'XI' | 'XII'; phase: 'E' | 'F' }> = [
  ...Array.from({ length: 10 }, (_, i) => ({ name: `X${i + 1}`, grade_level: 'X' as const, phase: 'E' as const })),
  ...Array.from({ length: 10 }, (_, i) => ({ name: `XI${i + 1}`, grade_level: 'XI' as const, phase: 'F' as const })),
  ...Array.from({ length: 10 }, (_, i) => ({ name: `XII${i + 1}`, grade_level: 'XII' as const, phase: 'F' as const })),
];

export const SUBJECTS_LIST = [
  'Pendidikan Agama Islam',
  'Pendidikan Agama Kristen',
  'Pendidikan Agama Katolik',
  'Pendidikan Agama Buddha',
  'Pendidikan Agama Hindu',
  'Pendidikan Pancasila/PKn',
  'Bahasa Indonesia',
  'Matematika Umum',
  'Sejarah',
  'Bahasa Inggris',
  'Seni Budaya',
  'Bahasa Lampung',
  'Pendidikan Jasmani, Olahraga, dan Kesehatan',
  'Kimia',
  'Biologi',
  'Fisika',
  'Ekonomi',
  'Geografi',
  'Sosiologi',
  'Bimbingan Konseling',
  'Matematika Tingkat Lanjut',
  'Prakarya dan Kewirausahaan',
  'Bahasa Inggris Tingkat Lanjut',
  'Pendidikan Antikorupsi',
  'Informatika',
  'Sejarah Tingkat Lanjut',
  'Koding dan Kecerdasan Artifisial',
] as const;

export const OSN_BRANCHES = [
  'Matematika',
  'Fisika',
  'Kimia',
  'Biologi',
  'Informatika/Komputer',
  'Astronomi',
  'Ekonomi',
  'Kebumian',
  'Geografi',
] as const;

export const TEACHER_ROLES = [
  { id: 'kepala_sekolah', label: 'Kepala Sekolah' },
  { id: 'guru_mapel', label: 'Guru Mata Pelajaran' },
  { id: 'guru_piket', label: 'Guru Piket' },
  { id: 'wali_kelas', label: 'Wali Kelas' },
  { id: 'guru_bk', label: 'Guru BK' },
  { id: 'waka_kurikulum', label: 'Waka Kurikulum' },
  { id: 'waka_kesiswaan', label: 'Waka Kesiswaan' },
  { id: 'waka_sarpras', label: 'Waka Sarana Prasarana' },
  { id: 'waka_humas', label: 'Waka Humas' },
  { id: 'pengawas_ujian', label: 'Pengawas Ujian' },
  { id: 'pembimbing_osn', label: 'Pembimbing OSN' },
  { id: 'pembina_osis', label: 'Pembina OSIS' },
  { id: 'pembina_ekskul', label: 'Pembina Ekstrakurikuler' },
] as const;
