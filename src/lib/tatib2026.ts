export interface TatibRuleSeed {
  code: string;
  category: 'Pelanggaran';
  rule_group: string;
  title: string;
  points: number;
  handling_note: string;
  isDirectExpulsion?: boolean;
  pointRange?: [number, number];
}

export type EscalationHandlerRole =
  | 'wali_kelas'
  | 'guru_bk'
  | 'waka_kesiswaan'
  | 'kepala_sekolah'
  | 'rapat_dewan_guru';

export interface EscalationStep {
  prosesNumber: 1 | 2 | 3 | 4 | 5;
  prosesLabel: string;
  callLabel: string;
  threshold: number;
  handlerRole: EscalationHandlerRole;
  handlerLabel: string;
  actionText: string;
  warningLevel: 'Pembinaan' | 'Informasi Disiplin' | 'SP I' | 'SP II' | 'SP III' | 'Dikembalikan';
  notifyRoles: EscalationHandlerRole[];
}

export const TATIB_2026_META = {
  documentTitle: 'TATA TERTIB & KARTU KENDALI PELANGGARAN SISWA',
  schoolName: 'SMA NEGERI 2 BUAY BAHUGA',
  academicYear: 'TP. 2026–2027',
  issuedLocationDate: 'Buay Bahuga, Juli 2026',
  principalName: 'APRIYANI, S. Si, M.MPd',
  principalNip: '19720405 2005012005',
  kesiswaanName: 'MAMAD FADHOLI, S. Pd.I',
  kesiswaanNip: '19800713200902 1006',
  sourcePdfUrl: '/assets/aistudio/TATIB_2026_3726c16e.pdf',
  nbNote:
    'NB: Untuk kasus pelanggaran yang belum ada dalam tatib sekolah akan diproses dan diberi poin sesuai dengan tingkat kesalahan dan dampak yang diakibatkannya.',
};

/**
 * Langkah-Langkah Pembinaan Resmi SMAN 2 Buay Bahuga (TP. 2026–2027)
 * Sesuai halaman 1 dokumen resmi TATIB_2026_3726c16e.pdf
 */
export const ESCALATION_STEPS: EscalationStep[] = [
  // Proses 1 — Wali Kelas
  {
    prosesNumber: 1,
    prosesLabel: 'Proses 1',
    callLabel: 'Panggilan I',
    threshold: 50,
    handlerRole: 'wali_kelas',
    handlerLabel: 'Wali Kelas',
    actionText: 'Siswa yang bersangkutan dipanggil dan diberikan point dan dicatat dalam buku perkembangan siswa.',
    warningLevel: 'Pembinaan',
    notifyRoles: ['wali_kelas'],
  },
  {
    prosesNumber: 1,
    prosesLabel: 'Proses 1',
    callLabel: 'Panggilan II',
    threshold: 75,
    handlerRole: 'wali_kelas',
    handlerLabel: 'Wali Kelas',
    actionText: 'Siswa yang bersangkutan dipanggil dan diberikan point dan dicatat dalam buku perkembangan siswa.',
    warningLevel: 'Pembinaan',
    notifyRoles: ['wali_kelas', 'guru_bk'],
  },
  {
    prosesNumber: 1,
    prosesLabel: 'Proses 1',
    callLabel: 'Panggilan III',
    threshold: 100,
    handlerRole: 'wali_kelas',
    handlerLabel: 'Wali Kelas',
    actionText: 'Siswa yang bersangkutan dipanggil dan diberikan point dan dicatat dalam buku perkembangan siswa.',
    warningLevel: 'Pembinaan',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan'],
  },

  // Proses 2 — Bimbingan Konseling (BK)
  {
    prosesNumber: 2,
    prosesLabel: 'Proses 2',
    callLabel: 'Panggilan I',
    threshold: 125,
    handlerRole: 'guru_bk',
    handlerLabel: 'Bimbingan Konseling (BK)',
    actionText: 'Dipanggil orangtua bersama siswa yang bersangkutan untuk mendapatkan informasi mengenai disiplin.',
    warningLevel: 'Informasi Disiplin',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan'],
  },
  {
    prosesNumber: 2,
    prosesLabel: 'Proses 2',
    callLabel: 'Panggilan II',
    threshold: 150,
    handlerRole: 'guru_bk',
    handlerLabel: 'Bimbingan Konseling (BK)',
    actionText: 'Dipanggil orangtua bersama siswa yang bersangkutan untuk mendapatkan informasi mengenai disiplin.',
    warningLevel: 'Informasi Disiplin',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan'],
  },
  {
    prosesNumber: 2,
    prosesLabel: 'Proses 2',
    callLabel: 'Panggilan III',
    threshold: 175,
    handlerRole: 'guru_bk',
    handlerLabel: 'Bimbingan Konseling (BK)',
    actionText: 'Dipanggil orangtua bersama siswa yang bersangkutan untuk mendapatkan informasi mengenai disiplin.',
    warningLevel: 'Informasi Disiplin',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan'],
  },

  // Proses 3 — Waka Kesiswaan
  {
    prosesNumber: 3,
    prosesLabel: 'Proses 3',
    callLabel: 'Panggilan I',
    threshold: 200,
    handlerRole: 'waka_kesiswaan',
    handlerLabel: 'Waka Kesiswaan',
    actionText: 'Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN I.',
    warningLevel: 'SP I',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah'],
  },
  {
    prosesNumber: 3,
    prosesLabel: 'Proses 3',
    callLabel: 'Panggilan II',
    threshold: 225,
    handlerRole: 'waka_kesiswaan',
    handlerLabel: 'Waka Kesiswaan',
    actionText: 'Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN I.',
    warningLevel: 'SP I',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah'],
  },
  {
    prosesNumber: 3,
    prosesLabel: 'Proses 3',
    callLabel: 'Panggilan III',
    threshold: 250,
    handlerRole: 'waka_kesiswaan',
    handlerLabel: 'Waka Kesiswaan',
    actionText: 'Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN I.',
    warningLevel: 'SP I',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah'],
  },

  // Proses 4 — Kepala Sekolah
  {
    prosesNumber: 4,
    prosesLabel: 'Proses 4',
    callLabel: 'Panggilan I',
    threshold: 300,
    handlerRole: 'kepala_sekolah',
    handlerLabel: 'Kepala Sekolah',
    actionText: 'Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN II.',
    warningLevel: 'SP II',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah'],
  },
  {
    prosesNumber: 4,
    prosesLabel: 'Proses 4',
    callLabel: 'Panggilan II',
    threshold: 325,
    handlerRole: 'kepala_sekolah',
    handlerLabel: 'Kepala Sekolah',
    actionText: 'Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN II.',
    warningLevel: 'SP II',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah'],
  },
  {
    prosesNumber: 4,
    prosesLabel: 'Proses 4',
    callLabel: 'Panggilan III',
    threshold: 350,
    handlerRole: 'kepala_sekolah',
    handlerLabel: 'Kepala Sekolah',
    actionText: 'Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN II.',
    warningLevel: 'SP II',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah', 'rapat_dewan_guru'],
  },

  // Proses 5 — Rapat Dewan Guru
  {
    prosesNumber: 5,
    prosesLabel: 'Proses 5',
    callLabel: 'Panggilan I (Rapat dewan guru I)',
    threshold: 375,
    handlerRole: 'rapat_dewan_guru',
    handlerLabel: 'Rapat Dewan Guru I',
    actionText: 'SURAT PERINGATAN KE III.',
    warningLevel: 'SP III',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah', 'rapat_dewan_guru'],
  },
  {
    prosesNumber: 5,
    prosesLabel: 'Proses 5',
    callLabel: 'Panggilan II (Rapat dewan guru II)',
    threshold: 400,
    handlerRole: 'rapat_dewan_guru',
    handlerLabel: 'Rapat Dewan Guru II',
    actionText: 'SURAT PERINGATAN KE III.',
    warningLevel: 'SP III',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah', 'rapat_dewan_guru'],
  },
  {
    prosesNumber: 5,
    prosesLabel: 'Proses 5',
    callLabel: 'Panggilan III (Rapat dewan guru III)',
    threshold: 425,
    handlerRole: 'rapat_dewan_guru',
    handlerLabel: 'Rapat Dewan Guru III',
    actionText: 'SURAT PERINGATAN KE III.',
    warningLevel: 'SP III',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah', 'rapat_dewan_guru'],
  },
  {
    prosesNumber: 5,
    prosesLabel: 'Proses 5',
    callLabel: 'Panggilan terakhir (Rapat dewan guru)',
    threshold: 450,
    handlerRole: 'rapat_dewan_guru',
    handlerLabel: 'Rapat Dewan Guru',
    actionText: 'Dikembalikan kepada Orangtua.',
    warningLevel: 'Dikembalikan',
    notifyRoles: ['wali_kelas', 'guru_bk', 'waka_kesiswaan', 'kepala_sekolah', 'rapat_dewan_guru'],
  },
];

export const ROLE_LABEL_MAP: Record<EscalationHandlerRole, string> = {
  wali_kelas: 'Wali Kelas',
  guru_bk: 'Bimbingan Konseling (BK)',
  waka_kesiswaan: 'Waka Kesiswaan',
  kepala_sekolah: 'Kepala Sekolah',
  rapat_dewan_guru: 'Rapat Dewan Guru',
};

export interface EscalationSummary {
  step: EscalationStep | null;
  nextStep: EscalationStep | null;
  pointsToNext: number | null;
  statusLabel: string;
  tone: 'safe' | 'info' | 'warning' | 'danger' | 'critical';
  prosesNumber: 0 | 1 | 2 | 3 | 4 | 5;
  notifyRoles: EscalationHandlerRole[];
}

export function getEscalationStatus(totalViolationPoints: number): EscalationSummary {
  const pts = Math.max(0, Number(totalViolationPoints) || 0);
  let current: EscalationStep | null = null;
  let next: EscalationStep | null = null;

  for (const s of ESCALATION_STEPS) {
    if (pts >= s.threshold) {
      current = s;
    } else {
      next = s;
      break;
    }
  }

  if (!current) {
    return {
      step: null,
      nextStep: next,
      pointsToNext: next ? next.threshold - pts : null,
      statusLabel: pts > 0 ? 'Terpantau (Di bawah ambang Proses 1 / 50 poin)' : 'Baik / Tanpa Pelanggaran',
      tone: 'safe',
      prosesNumber: 0,
      notifyRoles: [],
    };
  }

  const toneByProses: Record<1 | 2 | 3 | 4 | 5, EscalationSummary['tone']> = {
    1: 'info',
    2: 'warning',
    3: 'danger',
    4: 'danger',
    5: 'critical',
  };

  return {
    step: current,
    nextStep: next,
    pointsToNext: next ? next.threshold - pts : null,
    statusLabel: `${current.prosesLabel} — ${current.callLabel} (${current.handlerLabel})`,
    tone: toneByProses[current.prosesNumber],
    prosesNumber: current.prosesNumber,
    notifyRoles: current.notifyRoles,
  };
}

/**
 * Seluruh 63 Aturan Tata Tertib SMA Negeri 2 Buay Bahuga (TP. 2026–2027)
 * Ditranskripsi utuh dari halaman 2 dokumen resmi TATIB_2026_3726c16e.pdf
 */
export const TATIB_2026_RULES: TatibRuleSeed[] = [
  // 1. ADAP TERHADAP GURU (2)
  {
    code: 'AD-01',
    category: 'Pelanggaran',
    rule_group: 'Adap Terhadap Guru',
    title: 'Melawan guru secara fisik, lisan dan tertulis baik secara langsung maupun di media sosial.',
    points: 100,
    handling_note: 'Proses 1–5 sesuai akumulasi poin; pencatatan langsung Wali Kelas, BK & Waka Kesiswaan.',
  },
  {
    code: 'AD-02',
    category: 'Pelanggaran',
    rule_group: 'Adap Terhadap Guru',
    title: 'Menghina, mengejek, mempermalukan, merendahkan, orang tua/guru/karyawan/TU/Kepala Sekolah/Pemerintah.',
    points: 100,
    handling_note: 'Proses 1–5 sesuai akumulasi poin; pencatatan langsung Wali Kelas, BK & Waka Kesiswaan.',
  },

  // 2. UPACARA (1)
  {
    code: 'UP-01',
    category: 'Pelanggaran',
    rule_group: 'Upacara',
    title: 'Peserta didik yang terlambat dan tidak mengikuti upacara pada hari senin tanpa seizin guru piket, wajib berdiri dan mengikuti upacara di lapangan depan sekolah.',
    points: 5,
    handling_note: 'Berdiri & mengikuti upacara di lapangan depan sekolah; dicatat Guru Piket.',
  },

  // 3. PAKAIAN/SERAGAM (7)
  {
    code: 'PS-01',
    category: 'Pelanggaran',
    rule_group: 'Pakaian / Seragam',
    title: 'Tidak mengenakan topi atau dasi pada saat upacara bendera.',
    points: 5,
    handling_note: 'Teguran, pembinaan & pencatatan Guru Piket / Wali Kelas.',
  },
  {
    code: 'PS-02',
    category: 'Pelanggaran',
    rule_group: 'Pakaian / Seragam',
    title: 'Tidak lengkap atribut baju seperti lambang OSIS, logo sekolah, lokasi, ikat pinggang, dasi dan papan nama.',
    points: 5,
    handling_note: 'Wajib melengkapi atribut sesuai ketentuan seragam sekolah.',
  },
  {
    code: 'PS-03',
    category: 'Pelanggaran',
    rule_group: 'Pakaian / Seragam',
    title: 'Berpakaian yang tidak sesuai dengan jadwal yang telah ditetapkan sekolah.',
    points: 5,
    handling_note: 'Pembinaan Wali Kelas & Guru Piket.',
  },
  {
    code: 'PS-04',
    category: 'Pelanggaran',
    rule_group: 'Pakaian / Seragam',
    title: 'Peserta didik muslimah yang berjilbab disesuaikan dengan seragam yang diberikan sekolah, untuk baju batik dan baju muslim putih untuk seragam abu putih, dan coklat untuk pramuka.',
    points: 5,
    handling_note: 'Pembinaan kerapian seragam muslimah sesuai ketentuan.',
  },
  {
    code: 'PS-05',
    category: 'Pelanggaran',
    rule_group: 'Pakaian / Seragam',
    title: 'Rok untuk seragam perempuan adalah rok plisket bukan rok span, dan rok span digunakan untuk kegiatan pramuka atas izin dari pembina pramuka.',
    points: 5,
    handling_note: 'Pembinaan seragam oleh Wali Kelas / Pembina Pramuka.',
  },
  {
    code: 'PS-06',
    category: 'Pelanggaran',
    rule_group: 'Pakaian / Seragam',
    title: 'Baju yang tidak dimasukkan kecuali pakaian melayu dan olah raga.',
    points: 5,
    handling_note: 'Dirapikan langsung di tempat & pencatatan poin.',
  },
  {
    code: 'PS-07',
    category: 'Pelanggaran',
    rule_group: 'Pakaian / Seragam',
    title: 'Warna sepatu minimal 90% hitam.',
    points: 5,
    handling_note: 'Pembinaan & wajib menyesuaikan warna sepatu minimal 90% hitam.',
  },

  // 4. TATA TERTIB KEGIATAN BELAJAR MENGAJAR (TATIB KBM) (5)
  {
    code: 'KB-01',
    category: 'Pelanggaran',
    rule_group: 'Tatib KBM',
    title: 'Peserta didik yang terlambat masuk ruangan setelah bel berbunyi lebih dari 5 menit tanpa izin guru mata pelajaran (lapor ke Piket).',
    points: 5,
    handling_note: 'Lapor ke Guru Piket untuk mendapatkan surat izin masuk.',
  },
  {
    code: 'KB-02',
    category: 'Pelanggaran',
    rule_group: 'Tatib KBM',
    title: 'Peserta didik yang keluar pada saat KBM berlangsung tidak sesuai dengan izin keperluannya dari guru mata pelajaran.',
    points: 10,
    handling_note: 'Dicatat Guru Mapel / Guru Piket dan diteruskan ke Wali Kelas.',
  },
  {
    code: 'KB-03',
    category: 'Pelanggaran',
    rule_group: 'Tatib KBM',
    title: 'Penggunaan alat komunikasi pada saat KBM berlangsung akan disita sekolah dengan menandatangani surat sita dari guru mata pelajaran, dan diketahui wali kelas.',
    points: 5,
    handling_note: 'Disita sekolah dengan surat sita dari Guru Mapel diketahui Wali Kelas.',
  },
  {
    code: 'KB-04',
    category: 'Pelanggaran',
    rule_group: 'Tatib KBM',
    title: 'Peserta didik yang dengan sengaja tidak mengikuti proses pembelajaran mata pelajaran tertentu dianggap alfa pada mata pelajaran tersebut.',
    points: 20,
    handling_note: 'Dicatat alfa pada mata pelajaran terkait & dilaporkan ke Wali Kelas.',
  },
  {
    code: 'KB-05',
    category: 'Pelanggaran',
    rule_group: 'Tatib KBM',
    title: 'Keterlambatan seluruh kelas dalam mengikuti KBM karena alasan tertentu (misal: TIK, olah raga, dll.) dibicarakan dengan guru yang bersangkutan.',
    points: 0,
    handling_note: 'Dibicarakan bersama guru mata pelajaran terkait (tanpa poin otomatis).',
  },

  // 5. PERIZINAN (4)
  {
    code: 'IZ-01',
    category: 'Pelanggaran',
    rule_group: 'Perizinan',
    title: 'Siswa yang tidak masuk tanpa keterangan dianggap alpa.',
    points: 20,
    handling_note: 'Dicatat alpa oleh Guru Piket / Wali Kelas.',
  },
  {
    code: 'IZ-02',
    category: 'Pelanggaran',
    rule_group: 'Perizinan',
    title: 'Peserta didik hanya diberikan izin untuk alasan apapun paling lama 3 hari dan selebihnya akan diberikan sanksi alfa, kecuali musibah.',
    points: 10,
    handling_note: 'Izin lebih dari 3 hari dikenakan sanksi alfa kecuali musibah.',
  },
  {
    code: 'IZ-03',
    category: 'Pelanggaran',
    rule_group: 'Perizinan',
    title: 'Peserta didik yang sudah ditugaskan mewakili sekolah tetapi tidak melaksanakan kegiatan tersebut akan dipanggil walikelas dan waka kesiswaan.',
    points: 10,
    handling_note: 'Pemanggilan oleh Wali Kelas dan Waka Kesiswaan.',
  },
  {
    code: 'IZ-04',
    category: 'Pelanggaran',
    rule_group: 'Perizinan',
    title: 'Peserta didik yang tidak masuk dikarenakan sakit lebih dari 2 hari wajib menyertakan surat dokter.',
    points: 0,
    handling_note: 'Ketentuan wajib: lampirkan surat dokter jika sakit lebih dari 2 hari.',
  },

  // 6. KETERLAMBATAN (3)
  {
    code: 'KT-01',
    category: 'Pelanggaran',
    rule_group: 'Keterlambatan',
    title: 'Peserta didik yang terlambat tanpa konfirmasi kepada wali kelas diperbolehkan mengikuti KBM setelah menyelesaikan tugas dari guru piket setelah jam pelajaran pertama dengan membawa surat izin masuk, apabila diulangi 3 kali akan dipulangkan pada keterlambatan ke-4 dengan pemberitahuan kepada orang tua (diusahakan untuk dijemput orang tua).',
    points: 5,
    handling_note: 'Tugas Guru Piket + surat izin masuk. Terlambat ke-4 dipulangkan dengan pemberitahuan/dijemput orang tua.',
  },
  {
    code: 'KT-02',
    category: 'Pelanggaran',
    rule_group: 'Keterlambatan',
    title: 'Peserta didik yang terlambat dengan konfirmasi (sebelum pukul 07.15 WIB) kepada wali kelas diperbolehkan mengikuti KBM setelah membawa surat izin masuk.',
    points: 0,
    handling_note: 'Wajib konfirmasi sebelum 07.15 WIB & membawa surat izin masuk.',
  },
  {
    code: 'KT-03',
    category: 'Pelanggaran',
    rule_group: 'Keterlambatan',
    title: 'Keterlambatan karena hal-hal tertentu (misal: hujan, banjir, bencana alam lainnya, demonstrasi, dll.) akan diputuskan sesuai dengan kesepakatan dari majelis guru.',
    points: 0,
    handling_note: 'Diputuskan sesuai kesepakatan majelis guru.',
  },

  // 7. KEBERSIHAN (3)
  {
    code: 'BR-01',
    category: 'Pelanggaran',
    rule_group: 'Kebersihan',
    title: 'Siswa yang tidak melaksanakan piket sesuai jadwal yang telah ditentukan akan dipanggil wali kelas untuk pembinaan.',
    points: 5,
    handling_note: 'Pemanggilan dan pembinaan oleh Wali Kelas.',
  },
  {
    code: 'BR-02',
    category: 'Pelanggaran',
    rule_group: 'Kebersihan',
    title: 'Kelas yang tidak menjaga kebersihannya akan diberitahukan kepada walikelas untuk mendapatkan sanksi dari wali kelas.',
    points: 5,
    handling_note: 'Diberitahukan kepada Wali Kelas untuk pembinaan/sanksi kelas.',
  },
  {
    code: 'BR-03',
    category: 'Pelanggaran',
    rule_group: 'Kebersihan',
    title: 'Membuang atau meninggalkan sampah sembarangan.',
    points: 5,
    handling_note: 'Ambil sampah, buang ke tempatnya & pencatatan poin.',
  },

  // 8. KEGIATAN KEAGAMAAN (4)
  {
    code: 'AG-01',
    category: 'Pelanggaran',
    rule_group: 'Kegiatan Keagamaan',
    title: 'Peserta didik wajib menjalankan ibadah sesuai dengan agamanya masing-masing (sholat dhuhur berjamaah).',
    points: 0,
    handling_note: 'Kewajiban ibadah harian (pembinaan karakter keagamaan).',
  },
  {
    code: 'AG-02',
    category: 'Pelanggaran',
    rule_group: 'Kegiatan Keagamaan',
    title: '15 menit sebelum pembelajaran wajib membaca kitab suci Al Qur\'an dipandu oleh guru jam pertama (non muslim menyesuaikan).',
    points: 0,
    handling_note: 'Pembiasaan literasi kitab suci sebelum jam pertama.',
  },
  {
    code: 'AG-03',
    category: 'Pelanggaran',
    rule_group: 'Kegiatan Keagamaan',
    title: 'Pada hari Jum\'at peserta didik laki-laki wajib mengikuti sholat Jum\'at berjamaah dan perempuan mengikuti kajian keagamaan di sekolah (non muslim menyesuaikan).',
    points: 0,
    handling_note: 'Kewajiban kegiatan keagamaan hari Jumat.',
  },
  {
    code: 'AG-04',
    category: 'Pelanggaran',
    rule_group: 'Kegiatan Keagamaan',
    title: 'Pada bulan suci Ramadhan seluruh peserta didik wajib mengikuti kegiatan pesantren kilat (non muslim menyesuaikan).',
    points: 0,
    handling_note: 'Kewajiban kegiatan pesantren kilat bulan Ramadhan.',
  },

  // 9. TATA TERTIB PERGAULAN (14)
  {
    code: 'PG-01',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Peserta didik SMA Negeri 2 Buay Bahuga yang mengkonsumsi narkoba, minum-minuman keras, ngelem dan sebagai provokator perkelahian yang berdampak besar akan dipanggil orang tua dan dikeluarkan dari sekolah.',
    points: 450,
    handling_note: 'SANKSI LANGSUNG: KELUAR. Dipanggil orang tua & dikembalikan kepada orang tua melalui Kepala Sekolah dan Rapat Dewan Guru (Proses 5 — Panggilan Terakhir).',
    isDirectExpulsion: true,
  },
  {
    code: 'PG-02',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Pergaulan seks bebas, hamil atau menghamili, dipanggil orang tua.',
    points: 450,
    handling_note: 'SANKSI LANGSUNG: KELUAR. Dipanggil orang tua & dikembalikan kepada orang tua melalui Kepala Sekolah dan Rapat Dewan Guru (Proses 5 — Panggilan Terakhir).',
    isDirectExpulsion: true,
  },
  {
    code: 'PG-03',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Merokok atau kedapatan mengenakan seragam sekolah baik di dalam maupun di luar sekolah dengan pemberitahuan orang tua / wali.',
    points: 20,
    handling_note: 'Pemberitahuan kepada orang tua / wali dan pembinaan berjenjang.',
  },
  {
    code: 'PG-04',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Melakukan perkelahian/tawuran baik di dalam maupun di luar sekolah.',
    points: 0,
    handling_note: 'Kolom poin kosong pada dokumen resmi: diproses & diberi poin sesuai tingkat kesalahan dan dampak (NB Tatib).',
  },
  {
    code: 'PG-05',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Mencemarkan nama baik SMA NEGERI 2 BUAY BAHUGA.',
    points: 0,
    handling_note: 'Kolom poin kosong pada dokumen resmi: diproses & diberi poin sesuai tingkat kesalahan dan dampak (NB Tatib).',
  },
  {
    code: 'PG-06',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Membawa senjata tajam yang tidak berhubungan dengan KBM akan disita dan tidak dikembalikan.',
    points: 50,
    handling_note: 'Senjata tajam disita dan tidak dikembalikan; eskalasi minimal Proses 1.',
  },
  {
    code: 'PG-07',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Memanjat pagar sekolah untuk tujuan yang tidak baik/tidak ber-etika.',
    points: 50,
    handling_note: 'Pembinaan Wali Kelas / BK / Waka Kesiswaan (eskalasi minimal Proses 1).',
  },
  {
    code: 'PG-08',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Memberikan keterangan palsu atau berbohong dalam suatu kesaksian.',
    points: 50,
    handling_note: 'Pembinaan Wali Kelas / BK / Waka Kesiswaan (eskalasi minimal Proses 1).',
  },
  {
    code: 'PG-09',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Membawa tamu tanpa seizin guru piket atau pihak sekolah.',
    points: 50,
    handling_note: 'Pembinaan oleh Guru Piket, Wali Kelas & Waka Kesiswaan.',
  },
  {
    code: 'PG-10',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Siswa yang tidak menjaga etika dan pergaulan akan dipanggil orang tua oleh BK/Waka kesiswaan, sepengetahuan wali kelas.',
    points: 0,
    handling_note: 'Pemanggilan orang tua oleh BK/Waka Kesiswaan sepengetahuan Wali Kelas (poin sesuai tingkat kesalahan).',
  },
  {
    code: 'PG-11',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Peserta didik yang melakukan pemerasan/pemalakan/intimidasi terhadap peserta didik lain baik di lingkungan sekolah maupun di luar.',
    points: 25,
    handling_note: 'Penanganan Wali Kelas, BK & Waka Kesiswaan.',
  },
  {
    code: 'PG-12',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Peserta didik yang melakukan tindakan pencurian baik di lingkungan sekolah maupun di luar.',
    points: 100,
    handling_note: 'Penanganan langsung Wali Kelas, BK, Waka Kesiswaan & pemberitahuan orang tua.',
  },
  {
    code: 'PG-13',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Memfoto atau membuat konten yang bersifat pornografi.',
    points: 75,
    handling_note: 'Penanganan BK & Waka Kesiswaan serta pemanggilan orang tua.',
  },
  {
    code: 'PG-14',
    category: 'Pelanggaran',
    rule_group: 'Tata Tertib Pergaulan',
    title: 'Mengupload atau mengunggah konten-konten yang bersifat asusila.',
    points: 75,
    handling_note: 'Penanganan BK & Waka Kesiswaan serta pemanggilan orang tua.',
  },

  // 10. PENAMPILAN DIRI (9)
  {
    code: 'PD-01',
    category: 'Pelanggaran',
    rule_group: 'Penampilan Diri',
    title: 'Rambut peserta didik laki-laki yang tidak berukuran 3, 2, dan 1 cm akan dipotong pihak sekolah.',
    points: 5,
    handling_note: 'Dipangkas/dipotong pihak sekolah sesuai ukuran 3-2-1 cm.',
  },
  {
    code: 'PD-02',
    category: 'Pelanggaran',
    rule_group: 'Penampilan Diri',
    title: 'Rambut yang dicat selain warna hitam diwajibkan untuk menghitamkan kembali.',
    points: 5,
    handling_note: 'Wajib menghitamkan rambut kembali.',
  },
  {
    code: 'PD-03',
    category: 'Pelanggaran',
    rule_group: 'Penampilan Diri',
    title: 'Rambut peserta didik perempuan yang panjang wajib dirapikan/diikat.',
    points: 0,
    handling_note: 'Pembinaan kerapian penampilan diri.',
  },
  {
    code: 'PD-04',
    category: 'Pelanggaran',
    rule_group: 'Penampilan Diri',
    title: 'Peserta didik laki-laki yang memiliki kumis, jenggot dan jambang wajib dipotong.',
    points: 0,
    handling_note: 'Wajib dipotong/dirapikan.',
  },
  {
    code: 'PD-05',
    category: 'Pelanggaran',
    rule_group: 'Penampilan Diri',
    title: 'Tidak diperkenankan pakai bulu mata, kuku tidak boleh dicat dan tidak boleh panjang.',
    points: 5,
    handling_note: 'Wajib dibersihkan/dipotong sesuai ketentuan.',
  },
  {
    code: 'PD-06',
    category: 'Pelanggaran',
    rule_group: 'Penampilan Diri',
    title: 'Penggunaan make up tidak dibenarkan secara berlebihan (harus dibersihkannya).',
    points: 5,
    handling_note: 'Wajib dibersihkan di sekolah.',
  },
  {
    code: 'PD-07',
    category: 'Pelanggaran',
    rule_group: 'Penampilan Diri',
    title: 'Pemakaian aksesoris untuk laki-laki tidak diperbolehkan selain jam tangan, bagi peserta didik perempuan aksesoris tidak boleh berlebihan, pihak sekolah akan menyitanya dan diambil oleh orang tua.',
    points: 0,
    handling_note: 'Disita sekolah dan diambil oleh orang tua.',
  },
  {
    code: 'PD-08',
    category: 'Pelanggaran',
    rule_group: 'Penampilan Diri',
    title: 'Tidak boleh bertindik khusus untuk laki-laki, bertato atau lukisan lain pada tubuhnya.',
    points: 0,
    handling_note: 'Pembinaan khusus Wali Kelas, BK & Waka Kesiswaan.',
  },
  {
    code: 'PD-09',
    category: 'Pelanggaran',
    rule_group: 'Penampilan Diri',
    title: 'Pemakaian seragam sekolah yang tidak sesuai dengan ketentuan yang berlaku di sekolah (terlalu ketat).',
    points: 10,
    handling_note: 'Wajib mengganti/memperbaiki ukuran seragam sesuai ketentuan.',
  },

  // 11. INFORMASI DAN KOMUNIKASI (4)
  {
    code: 'IK-01',
    category: 'Pelanggaran',
    rule_group: 'Informasi dan Komunikasi',
    title: 'Tidak diperkenankan membawa handphone di sekolah; jika ketahuan membawa akan disita dan yang boleh mengambil orang tua. (Smartphone diperbolehkan apabila mendapat izin Guru).',
    points: 0,
    handling_note: 'Disita sekolah dan hanya boleh diambil oleh orang tua.',
  },
  {
    code: 'IK-02',
    category: 'Pelanggaran',
    rule_group: 'Informasi dan Komunikasi',
    title: 'Membawa komik, DVD, VCD, atau elektronik lain yang berisi pornografi dipanggil orang tua / wali.',
    points: 100,
    handling_note: 'Disita dan dipanggil orang tua / wali.',
  },
  {
    code: 'IK-03',
    category: 'Pelanggaran',
    rule_group: 'Informasi dan Komunikasi',
    title: 'Pihak sekolah akan mengadakan razia sewaktu-waktu terhadap barang bawaan peserta didik, yang tidak berhubungan dengan KBM akan disita dan yang mengambil orang tua.',
    points: 0,
    handling_note: 'Barang non-KBM disita saat razia dan diambil oleh orang tua.',
  },
  {
    code: 'IK-04',
    category: 'Pelanggaran',
    rule_group: 'Informasi dan Komunikasi',
    title: 'Kehilangan barang-barang berharga bukan tanggung jawab sekolah tetapi perlu dilaporkan untuk diproses lebih lanjut.',
    points: 0,
    handling_note: 'Laporkan ke Guru Piket / Wali Kelas / Waka Kesiswaan untuk ditindaklanjuti.',
  },

  // 12. SARANA TRANSPORTASI (2)
  {
    code: 'ST-01',
    category: 'Pelanggaran',
    rule_group: 'Sarana Transportasi',
    title: 'Kendaraan peserta didik wajib dalam keadaan standart seperti knalpot, dan aksesoris lainnya. Khusus knalpot yang tidak standart akan dilepas dan disita, bisa diambil kembali oleh orang tuanya.',
    points: 0,
    handling_note: 'Knalpot tidak standar dilepas, disita, dan hanya dapat diambil orang tua.',
  },
  {
    code: 'ST-02',
    category: 'Pelanggaran',
    rule_group: 'Sarana Transportasi',
    title: 'Peserta didik yang tidak memarkirkan kendaraannya tidak rapi dan tidak pada tempatnya akan dikempeskan oleh pihak sekolah.',
    points: 0,
    handling_note: 'Ban dikempeskan oleh pihak sekolah & penertiban parkir.',
  },

  // 13. LINGKUNGAN SEKOLAH (3)
  {
    code: 'LK-01',
    category: 'Pelanggaran',
    rule_group: 'Lingkungan Sekolah',
    title: 'Peserta didik wajib menjaga kebersihan lingkungan diri dan sekolah dengan semboyan LISA (Lihat Sampah Ambil) Buang ke Tempatnya.',
    points: 0,
    handling_note: 'Pembiasaan budaya bersih LISA di lingkungan sekolah.',
  },
  {
    code: 'LK-02',
    category: 'Pelanggaran',
    rule_group: 'Lingkungan Sekolah',
    title: 'Peserta didik bertanggung jawab terhadap kebersihan lingkungan radius 2 m².',
    points: 0,
    handling_note: 'Tanggung jawab kebersihan area belajar/radius 2 m².',
  },
  {
    code: 'LK-03',
    category: 'Pelanggaran',
    rule_group: 'Lingkungan Sekolah',
    title: 'Sewaktu-waktu akan dilaksanakan Gotong Royong Massal.',
    points: 0,
    handling_note: 'Kewajiban partisipasi kegiatan Gotong Royong Massal.',
  },

  // 14. HUBUNGAN SOSIAL DAN KEMASYARAKATAN (2)
  {
    code: 'HS-01',
    category: 'Pelanggaran',
    rule_group: 'Hubungan Sosial & Kemasyarakatan',
    title: 'Peserta didik mengamalkan 5S (Senyum, Sapa, Salam, Sopan dan Santun) kepada guru, tenaga kependidikan, tamu dan peserta didik lainnya.',
    points: 0,
    handling_note: 'Pembiasaan karakter budaya 5S.',
  },
  {
    code: 'HS-02',
    category: 'Pelanggaran',
    rule_group: 'Hubungan Sosial & Kemasyarakatan',
    title: 'Peserta didik yang melakukan tindakan meresahkan masyarakat baik secara individu maupun kelompok, di luar jam sekolah (trek-trekan, nongkrong-nongkrong, corat-coret tempat umum, dll) dipanggil orang tuanya.',
    points: 30,
    handling_note: 'Rentang 30 s/d 100 poin sesuai tingkat kesalahan dan dampak; dipanggil orang tua.',
    pointRange: [30, 100],
  },
];
