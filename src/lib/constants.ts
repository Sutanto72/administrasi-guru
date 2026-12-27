/**
 * Menghitung hari pertama Tahun Ajaran baru menurut Kalender Pendidikan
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

export const SCHOOL_IDENTITY = {
  appTitle: 'ADMINISTRASI GURU',
  schoolName: 'SMAN 2 BUAY BAHUGA',
  subtitle: 'Sistem Informasi Administrasi dan Pembelajaran Digital Berbasis AI',
  location: 'Kecamatan Buay Bahuga, Kabupaten Way Kanan, Provinsi Lampung, Indonesia',
  get defaultAcademicYear(): string {
    return getActiveAcademicYear();
  },
  get defaultSemester(): 'Ganjil' | 'Genap' {
    return getActiveSemester();
  },
  campusHeroImg: '/assets/sman2_campus_flags_v2.jpg',
  schoolEmblemImg: '/assets/aistudio/image_2c78e015.png',
  initiatorPhotoImg: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_09.26.12_2059f134.jpeg',
  initiatorName: 'Dedi Sutanto, S.E.',
  youtubeChannelUrl: 'https://www.youtube.com/@masdedisutanto',
  youtubeChannelId: 'UCx5qfIEFl1SgQOZUfq_ppfQ',
};

export const CLASSROOM_NAMES: string[] = [
  ...Array.from({ length: 10 }, (_, i) => `X${i + 1}`),
  ...Array.from({ length: 10 }, (_, i) => `XI${i + 1}`),
  ...Array.from({ length: 10 }, (_, i) => `XII${i + 1}`),
];

export const SUBJECT_NAMES: string[] = [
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
];

export const TEACHER_ROLE_OPTIONS = [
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
];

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
];

export const ASSESSMENT_PRESETS = [
  { id: 'kuis', label: 'Kuis', spec: '25 pilihan ganda (opsi A–E)' },
  { id: 'uji_kompetensi', label: 'Uji Kompetensi', spec: '25 pilihan ganda + 10 uraian' },
  { id: 'remedial', label: 'Remedial', spec: '10 uraian' },
  { id: 'pengayaan', label: 'Pengayaan', spec: '10 uraian' },
  { id: 'uts', label: 'Ujian Tengah Semester', spec: '50 pilihan ganda' },
  { id: 'uas_ganjil', label: 'Ujian Semester Ganjil', spec: '50 pilihan ganda' },
  { id: 'uas_genap', label: 'Ujian Semester Genap', spec: '50 pilihan ganda' },
  { id: 'tka', label: 'Latihan TKA', spec: 'Sesuai format asesmen relevan' },
];

export function formatIndonesianDateTime(date: Date): string {
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = [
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
  const day = days[date.getDay()];
  const d = date.getDate();
  const m = months[date.getMonth()];
  const y = date.getFullYear();
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${day}, ${d} ${m} ${y} · ${hh}:${mm}:${ss} WIB`;
}

export function formatIndonesianDateOnly(date = new Date()): string {
  const months = [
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
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

export function roleLabel(roleId: string): string {
  if (roleId === 'tata_usaha') return 'Tata Usaha';
  if (roleId === 'admin_sekolah') return 'Administrator Sekolah';
  if (roleId === 'murid') return 'Murid';
  return TEACHER_ROLE_OPTIONS.find((r) => r.id === roleId)?.label || roleId;
}
