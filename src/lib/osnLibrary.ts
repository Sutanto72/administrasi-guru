import { OSN_BRANCHES } from './constants';
import type { BankSoalQuestion } from './bankSoalTypes';

export interface OsnBranchMeta {
  branch: string;
  shortLabel: string;
  description: string;
  defaultDurationMinutes: number;
  defaultKktp: number;
}

export const OSN_BRANCH_META: OsnBranchMeta[] = [
  {
    branch: 'Matematika',
    shortLabel: 'Matematika',
    description: 'Aljabar, Teori Bilangan, Kombinatorika, dan Geometri Olimpiade.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Fisika',
    shortLabel: 'Fisika',
    description: 'Mekanika, Termodinamika, Listrik-Magnet, Gelombang, dan Optik.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Kimia',
    shortLabel: 'Kimia',
    description: 'Stoikiometri, Termokimia, Kesetimbangan, Elektrokimia, dan Organik.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Biologi',
    shortLabel: 'Biologi',
    description: 'Biologi Sel, Genetika, Fisiologi, Ekologi, dan Evolusi.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Informatika/Komputer',
    shortLabel: 'Informatika',
    description: 'Logika Matematika, Algoritma, Struktur Data, dan Pemrograman Kompetitif.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Astronomi',
    shortLabel: 'Astronomi',
    description: 'Mekanika Benda Langit, Astrofisika, Bola Langit, dan Kosmologi.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Ekonomi',
    shortLabel: 'Ekonomi',
    description: 'Mikroekonomi, Makroekonomi, Kebijakan Moneter, dan Akuntansi Dasar.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Kebumian',
    shortLabel: 'Kebumian',
    description: 'Geologi, Meteorologi, Oseanografi, dan Astronomi Dasar.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
  {
    branch: 'Geografi',
    shortLabel: 'Geografi',
    description: 'Kartografi, Klimatologi, Geomorfologi, Kependudukan, dan Kewilayahan.',
    defaultDurationMinutes: 90,
    defaultKktp: 75,
  },
];

export function getOsnBranchMeta(branch: string): OsnBranchMeta {
  return (
    OSN_BRANCH_META.find((m) => m.branch === branch) || {
      branch,
      shortLabel: branch,
      description: `Paket pembinaan dan seleksi Olimpiade Sains Nasional cabang ${branch}.`,
      defaultDurationMinutes: 90,
      defaultKktp: 75,
    }
  );
}

const STARTER_BANK: Record<string, BankSoalQuestion[]> = {
  Matematika: [
    {
      id: 'osn-mtk-1',
      subjectName: 'Matematika',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Teori Bilangan',
      questionText: 'Berapakah sisa pembagian 7^2025 oleh 10?',
      options: [
        { key: 'A', text: '1' },
        { key: 'B', text: '3' },
        { key: 'C', text: '7' },
        { key: 'D', text: '9' },
        { key: 'E', text: '5' },
      ],
      correctAnswer: 'C',
      explanation: 'Digit satuan pangkat 7 berpola siklus 4: 7, 9, 3, 1. Karena 2025 = 4×506 + 1, digit satuannya adalah 7.',
    },
    {
      id: 'osn-mtk-2',
      subjectName: 'Matematika',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Kombinatorika',
      questionText: 'Banyak bilangan bulat positif tiga digit berbeda yang dapat dibentuk dari angka 1, 2, 3, 4, 5 dan habis dibagi 5 adalah…',
      options: [
        { key: 'A', text: '12' },
        { key: 'B', text: '16' },
        { key: 'C', text: '20' },
        { key: 'D', text: '24' },
        { key: 'E', text: '30' },
      ],
      correctAnswer: 'A',
      explanation: 'Digit satuan wajib 5 (1 pilihan). Sisa dua posisi diisi dari 4 angka lain: 4 × 3 = 12 bilangan.',
    },
    {
      id: 'osn-mtk-3',
      subjectName: 'Matematika',
      type: 'Uraian',
      difficulty: 'Sulit',
      semesterTag: 'Semua',
      topic: 'Aljabar',
      questionText: 'Jika x + 1/x = 4, tentukan nilai dari x^3 + 1/x^3 beserta langkah penyelesaiannya.',
      modelAnswer: 'x^3 + 1/x^3 = (x + 1/x)^3 − 3(x + 1/x) = 4^3 − 3(4) = 64 − 12 = 52.',
      rubric: 'Identitas aljabar tepat (50%), substitusi dan perhitungan akhir benar (50%).',
    },
  ],
  Fisika: [
    {
      id: 'osn-fis-1',
      subjectName: 'Fisika',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Kinematika',
      questionText: 'Sebuah benda dilempar vertikal ke atas dengan kecepatan awal 20 m/s (g = 10 m/s²). Tinggi maksimum yang dicapai benda adalah…',
      options: [
        { key: 'A', text: '10 m' },
        { key: 'B', text: '15 m' },
        { key: 'C', text: '20 m' },
        { key: 'D', text: '30 m' },
        { key: 'E', text: '40 m' },
      ],
      correctAnswer: 'C',
      explanation: 'h_maks = v0² / (2g) = 20² / (2 × 10) = 400 / 20 = 20 m.',
    },
    {
      id: 'osn-fis-2',
      subjectName: 'Fisika',
      type: 'PG',
      difficulty: 'Sulit',
      semesterTag: 'Semua',
      topic: 'Dinamika & Energi',
      questionText: 'Balok bermassa 2 kg meluncur dari keadaan diam di puncak bidang miring licin setinggi 5 m (g = 10 m/s²). Kelajuan balok di dasar bidang miring adalah…',
      options: [
        { key: 'A', text: '5 m/s' },
        { key: 'B', text: '7,5 m/s' },
        { key: 'C', text: '10 m/s' },
        { key: 'D', text: '12 m/s' },
        { key: 'E', text: '15 m/s' },
      ],
      correctAnswer: 'C',
      explanation: 'Kekekalan energi mekanik: mgh = ½mv² ⇒ v = √(2gh) = √(2×10×5) = √100 = 10 m/s.',
    },
    {
      id: 'osn-fis-3',
      subjectName: 'Fisika',
      type: 'Uraian',
      difficulty: 'Sulit',
      semesterTag: 'Semua',
      topic: 'Listrik Dinamis',
      questionText: 'Tiga resistor identik masing-masing 6 Ω dirangkai dua paralel lalu diserikan dengan satu resistor. Hitung hambatan pengganti total dan jelaskan langkahnya.',
      modelAnswer: 'Dua resistor paralel: (6×6)/(6+6) = 3 Ω. Diserikan dengan 6 Ω: R_total = 3 + 6 = 9 Ω.',
      rubric: 'Perhitungan paralel benar (50%), perhitungan seri dan satuan benar (50%).',
    },
  ],
  Kimia: [
    {
      id: 'osn-kim-1',
      subjectName: 'Kimia',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Stoikiometri',
      questionText: 'Sebanyak 4,6 gram Na (Ar = 23) bereaksi habis dengan air menghasilkan gas H₂ menurut reaksi 2Na + 2H₂O → 2NaOH + H₂. Jumlah mol gas H₂ yang terbentuk adalah…',
      options: [
        { key: 'A', text: '0,05 mol' },
        { key: 'B', text: '0,10 mol' },
        { key: 'C', text: '0,20 mol' },
        { key: 'D', text: '0,40 mol' },
        { key: 'E', text: '0,50 mol' },
      ],
      correctAnswer: 'B',
      explanation: 'Mol Na = 4,6 / 23 = 0,2 mol. Perbandingan koefisien Na : H₂ = 2 : 1 sehingga mol H₂ = 0,10 mol.',
    },
    {
      id: 'osn-kim-2',
      subjectName: 'Kimia',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Asam Basa',
      questionText: 'Larutan HCl 0,01 M pada suhu 25 °C memiliki nilai pH sebesar…',
      options: [
        { key: 'A', text: '1' },
        { key: 'B', text: '2' },
        { key: 'C', text: '3' },
        { key: 'D', text: '4' },
        { key: 'E', text: '12' },
      ],
      correctAnswer: 'B',
      explanation: 'HCl asam kuat monoprotik: [H⁺] = 10⁻² M sehingga pH = −log(10⁻²) = 2.',
    },
  ],
  Biologi: [
    {
      id: 'osn-bio-1',
      subjectName: 'Biologi',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Biologi Sel',
      questionText: 'Organel sel eukariotik yang berperan utama dalam sintesis ATP melalui fosforilasi oksidatif adalah…',
      options: [
        { key: 'A', text: 'Lisosom' },
        { key: 'B', text: 'Badan Golgi' },
        { key: 'C', text: 'Mitokondria' },
        { key: 'D', text: 'Peroksisom' },
        { key: 'E', text: 'Ribosom' },
      ],
      correctAnswer: 'C',
      explanation: 'Fosforilasi oksidatif dan rantai transpor elektron berlangsung di membran dalam (krista) mitokondria.',
    },
    {
      id: 'osn-bio-2',
      subjectName: 'Biologi',
      type: 'PG',
      difficulty: 'Sulit',
      semesterTag: 'Semua',
      topic: 'Genetika',
      questionText: 'Persilangan dua individu heterozigot (Aa × Aa) dengan dominansi penuh menghasilkan rasio fenotipe keturunan sebesar…',
      options: [
        { key: 'A', text: '1 : 1' },
        { key: 'B', text: '1 : 2 : 1' },
        { key: 'C', text: '3 : 1' },
        { key: 'D', text: '9 : 3 : 3 : 1' },
        { key: 'E', text: '2 : 1' },
      ],
      correctAnswer: 'C',
      explanation: 'Genotipe keturunan AA : Aa : aa = 1 : 2 : 1, sehingga fenotipe dominan : resesif = 3 : 1.',
    },
  ],
  'Informatika/Komputer': [
    {
      id: 'osn-inf-1',
      subjectName: 'Informatika/Komputer',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Kompleksitas Algoritma',
      questionText: 'Kompleksitas waktu kasus terburuk untuk pencarian biner (binary search) pada larik terurut berukuran n adalah…',
      options: [
        { key: 'A', text: 'O(1)' },
        { key: 'B', text: 'O(log n)' },
        { key: 'C', text: 'O(n)' },
        { key: 'D', text: 'O(n log n)' },
        { key: 'E', text: 'O(n²)' },
      ],
      correctAnswer: 'B',
      explanation: 'Setiap langkah binary search membagi ruang pencarian menjadi dua sehingga maksimal log₂(n) langkah.',
    },
    {
      id: 'osn-inf-2',
      subjectName: 'Informatika/Komputer',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Struktur Data',
      questionText: 'Struktur data yang mengikuti prinsip LIFO (Last In, First Out) adalah…',
      options: [
        { key: 'A', text: 'Queue' },
        { key: 'B', text: 'Stack' },
        { key: 'C', text: 'Heap' },
        { key: 'D', text: 'Graph' },
        { key: 'E', text: 'Hash Table' },
      ],
      correctAnswer: 'B',
      explanation: 'Stack (tumpukan) selalu mengeluarkan elemen yang terakhir dimasukkan (LIFO).',
    },
  ],
  Astronomi: [
    {
      id: 'osn-ast-1',
      subjectName: 'Astronomi',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Mekanika Benda Langit',
      questionText: 'Menurut Hukum III Kepler, jika jarak rata-rata suatu planet dari Matahari menjadi 4 SA, maka periode orbitnya sekitar…',
      options: [
        { key: 'A', text: '2 tahun' },
        { key: 'B', text: '4 tahun' },
        { key: 'C', text: '6 tahun' },
        { key: 'D', text: '8 tahun' },
        { key: 'E', text: '16 tahun' },
      ],
      correctAnswer: 'D',
      explanation: 'P² = a³ ⇒ P² = 4³ = 64 ⇒ P = 8 tahun.',
    },
    {
      id: 'osn-ast-2',
      subjectName: 'Astronomi',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Astrofisika',
      questionText: 'Jarak suatu bintang yang memiliki paralaks tahunan sebesar 0,2 detik busur adalah…',
      options: [
        { key: 'A', text: '0,2 parsec' },
        { key: 'B', text: '2 parsec' },
        { key: 'C', text: '5 parsec' },
        { key: 'D', text: '10 parsec' },
        { key: 'E', text: '20 parsec' },
      ],
      correctAnswer: 'C',
      explanation: 'd (parsec) = 1 / p (detik busur) = 1 / 0,2 = 5 parsec.',
    },
  ],
  Ekonomi: [
    {
      id: 'osn-eko-1',
      subjectName: 'Ekonomi',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Mikroekonomi',
      questionText: 'Jika fungsi permintaan Qd = 100 − 2P dan fungsi penawaran Qs = 20 + 2P, maka harga keseimbangan pasar adalah…',
      options: [
        { key: 'A', text: '15' },
        { key: 'B', text: '20' },
        { key: 'C', text: '25' },
        { key: 'D', text: '30' },
        { key: 'E', text: '40' },
      ],
      correctAnswer: 'B',
      explanation: 'Qd = Qs ⇒ 100 − 2P = 20 + 2P ⇒ 4P = 80 ⇒ P = 20.',
    },
    {
      id: 'osn-eko-2',
      subjectName: 'Ekonomi',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Makroekonomi',
      questionText: 'Instrumen kebijakan moneter yang dilakukan bank sentral dengan menjual surat berharga pemerintah untuk menekan inflasi disebut…',
      options: [
        { key: 'A', text: 'Operasi pasar terbuka kontraktif' },
        { key: 'B', text: 'Penurunan giro wajib minimum' },
        { key: 'C', text: 'Kebijakan fiskal ekspansif' },
        { key: 'D', text: 'Politik diskonto longgar' },
        { key: 'E', text: 'Subsidi harga barang pokok' },
      ],
      correctAnswer: 'A',
      explanation: 'Penjualan SBN menyerap uang beredar di masyarakat sehingga bersifat kontraktif menekan inflasi.',
    },
  ],
  Kebumian: [
    {
      id: 'osn-keb-1',
      subjectName: 'Kebumian',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Geologi',
      questionText: 'Mineral penyusun batuan beku yang paling tahan terhadap pelapukan kimia menurut Seri Bowen adalah…',
      options: [
        { key: 'A', text: 'Olivin' },
        { key: 'B', text: 'Piroksen' },
        { key: 'C', text: 'Plagioklas kalsium' },
        { key: 'D', text: 'Biotit' },
        { key: 'E', text: 'Kuarsa' },
      ],
      correctAnswer: 'E',
      explanation: 'Kuarsa mengkristal terakhir pada suhu rendah sehingga paling stabil di permukaan bumi.',
    },
    {
      id: 'osn-keb-2',
      subjectName: 'Kebumian',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Meteorologi',
      questionText: 'Lapisan atmosfer tempat sebagian besar fenomena cuaca (awan, hujan, angin) terjadi adalah…',
      options: [
        { key: 'A', text: 'Troposfer' },
        { key: 'B', text: 'Stratosfer' },
        { key: 'C', text: 'Mesosfer' },
        { key: 'D', text: 'Termosfer' },
        { key: 'E', text: 'Eksosfer' },
      ],
      correctAnswer: 'A',
      explanation: 'Troposfer merupakan lapisan terbawah atmosfer yang mengandung uap air terbesar tempat cuaca berlangsung.',
    },
  ],
  Geografi: [
    {
      id: 'osn-geo-1',
      subjectName: 'Geografi',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Kartografi',
      questionText: 'Pada peta berskala 1 : 50.000, jarak lurus dua desa terukur 4 cm. Jarak sebenarnya kedua desa tersebut adalah…',
      options: [
        { key: 'A', text: '0,5 km' },
        { key: 'B', text: '1 km' },
        { key: 'C', text: '2 km' },
        { key: 'D', text: '4 km' },
        { key: 'E', text: '20 km' },
      ],
      correctAnswer: 'C',
      explanation: '4 cm × 50.000 = 200.000 cm = 2.000 m = 2 km.',
    },
    {
      id: 'osn-geo-2',
      subjectName: 'Geografi',
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: 'Geomorfologi',
      questionText: 'Bentang alam yang terbentuk akibat proses pengendapan sedimen di muara sungai disebut…',
      options: [
        { key: 'A', text: 'Ngarai' },
        { key: 'B', text: 'Delta' },
        { key: 'C', text: 'Kaldera' },
        { key: 'D', text: 'Stalaktit' },
        { key: 'E', text: 'Moraine' },
      ],
      correctAnswer: 'B',
      explanation: 'Delta terbentuk dari sedimentasi material sungai ketika kecepatan aliran menurun di muara.',
    },
  ],
};

export function buildDefaultOsnQuestions(branchName: string): BankSoalQuestion[] {
  const list = STARTER_BANK[branchName];
  if (list && list.length > 0) {
    return list.map((q) => ({ ...q, options: q.options ? q.options.map((o) => ({ ...o })) : undefined }));
  }
  return [
    {
      id: `osn-def-1-${branchName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      subjectName: branchName,
      type: 'PG',
      difficulty: 'Sedang',
      semesterTag: 'Semua',
      topic: `Konsep Inti ${branchName}`,
      questionText: `Contoh butir soal pembinaan OSN cabang ${branchName}. Edit atau impor soal resmi sesuai kebutuhan pembina.`,
      options: [
        { key: 'A', text: 'Pilihan A' },
        { key: 'B', text: 'Pilihan B' },
        { key: 'C', text: 'Pilihan C' },
        { key: 'D', text: 'Pilihan D' },
        { key: 'E', text: 'Pilihan E' },
      ],
      correctAnswer: 'A',
      explanation: 'Silakan perbarui kunci jawaban dan pembahasan melalui tombol Edit.',
    },
  ];
}

export function getOsnSummaryStats() {
  const branchCount = OSN_BRANCHES.length;
  let totalQuestions = 0;
  let totalPg = 0;
  let totalUraian = 0;
  for (const branch of OSN_BRANCHES) {
    const items = buildDefaultOsnQuestions(branch);
    totalQuestions += items.length;
    totalPg += items.filter((q) => q.type === 'PG').length;
    totalUraian += items.filter((q) => q.type === 'Uraian').length;
  }
  return { branchCount, totalQuestions, totalPg, totalUraian };
}
