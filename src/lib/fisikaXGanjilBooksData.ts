import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Fisika Kelas X Semester Ganjil
 * Mata Pelajaran: Fisika
 * Kelas X · Fase E · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 * Tema Semester: Sistem Pengukuran dalam Kerja Ilmiah
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Macam-Macam Alat Ukur
 * - Bab 2: Besaran, Satuan, dan Dimensi
 * - Bab 3: Notasi Ilmiah dan Angka Penting
 * - Bab 4: Ketidakpastian Pengukuran
 */
export const FISIKA_KELAS_X_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Macam-Macam Alat Ukur
  // =========================================================================
  {
    id: 'ba-fisika-x-ganjil-bab1',
    subjectName: 'Fisika',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Fisika Kelas X (Ganjil)',
    title: 'Macam-Macam Alat Ukur',
    bookField: 'Bab 1',
    bookGrade: 'X',
    bookTheme: 'Bab 1 · Mistar, Jangka Sorong, Mikrometer, Neraca Ohauss & Stopwatch',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengenal fungsi dan cara membaca skala pada berbagai alat ukur panjang (mistar, jangka sorong, mikrometer sekrup), massa (neraca Ohauss), serta waktu (stopwatch).',
    coverKey: 'fisika_x_ganjil_bab1',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas X',
    learningObjectives: [
      'Membedakan fungsi dan ketelitian mistar, jangka sorong, serta mikrometer sekrup untuk mengukur panjang.',
      'Membaca skala utama dan skala nonius/putar pada jangka sorong maupun mikrometer sekrup dengan tepat.',
      'Mengoperasikan dan membaca hasil pengukuran massa menggunakan neraca Ohauss tiga lengan.',
      'Menggunakan stopwatch analog dan digital untuk mengukur selang waktu dengan akurat serta menghindari paralaks.',
    ],
    summary:
      'Setiap penemuan besar sains dimulai dari satu langkah sederhana: mengukur dengan tepat! Dari tebal selembar kertas hingga massa keping logam dan waktu tempuh pelari, memilih alat ukur yang sesuai adalah keterampilan wajib seorang ilmuwan.',
    sections: [
      {
        heading: '1. Mistar & Jangka Sorong',
        body:
          'Setiap alat ukur panjang memiliki nilai skala terkecil (NST) yang menentukan ketelitiannya:\n\n• Mistar (penggaris): NST = 1 mm (0,1 cm), cocok untuk panjang buku, meja, atau kertas.\n• Jangka Sorong: memiliki dua rahang (pengukur diameter luar & dalam), tangkai kedalaman, serta skala utama + skala nonius. NST umumnya 0,1 mm (0,01 cm) atau 0,05 mm.\n\nCara membaca jangka sorong:\n1) Baca Skala Utama (SU) tepat di kiri angka 0 skala nonius (dalam cm).\n2) Cari garis Skala Nonius (SN) yang tepat berimpit lurus dengan garis SU.\n3) Hasil Ukur = SU + (SN × 0,01 cm).',
        highlights: [
          'Mistar: NST = 0,1 cm (1 mm)',
          'Jangka Sorong: NST = 0,01 cm (0,1 mm)',
          'Rumus: SU + (SN × 0,01 cm)',
        ],
        imageCaption: 'Jangka sorong mengukur diameter luar, diameter dalam, dan kedalaman benda dengan akurat',
      },
      {
        heading: '2. Mikrometer Sekrup',
        body:
          'Untuk benda sangat tipis seperti ketebalan kertas, diameter kawat tembaga, atau pelat seng, digunakan mikrometer sekrup dengan ketelitian sangat tinggi:\n\n• Nilai skala terkecil (NST) = 0,01 mm (0,001 cm).\n• Terdiri atas landasan tetap (anvil), poros geser (spindle), skala utama (mm dan 0,5 mm), serta skala putar/nonius (50 strip).\n\nCara membaca mikrometer sekrup:\n1) Baca Skala Utama (SU) terakhir yang terlihat sebelum tepi selubung putar (dalam mm).\n2) Baca Skala Putar (SP) yang sejajar tepat dengan garis horizontal sumbu utama.\n3) Hasil Ukur = SU + (SP × 0,01 mm).',
        highlights: [
          'NST = 0,01 mm (Paling Teliti)',
          'Cocok untuk Kawat, Pelat & Kertas',
          'Rumus: SU + (SP × 0,01 mm)',
        ],
        imageCaption: 'Mikrometer sekrup berbahan logam kuningan menawarkan ketelitian hingga seperseratus milimeter',
      },
      {
        heading: '3. Neraca Ohauss (Alat Ukur Massa)',
        body:
          'Massa menyatakan banyaknya materi dalam suatu benda (satuan kg atau gram) dan berbeda dengan berat yang dipengaruhi gravitasi. Di laboratorium sekolah, kita sering memakai Neraca Ohauss tiga lengan (ketelitian 0,1 gram atau 0,01 gram):\n\n• Lengan belakang (ratusan gram: 0–500 g).\n• Lengan tengah (puluhan gram: 0–100 g).\n• Lengan depan (satuan & desimal: 0–10 g).\n\nPastikan lengan dikalibrasi menunjuk garis nol sebelum menimbang. Hasil pengukuran adalah jumlah angka dari ketiga lengan tersebut.',
        highlights: [
          'Mengukur Massa (Bukan Berat)',
          'Tiga Lengan: Ratusan + Puluhan + Satuan/Desimal',
          'Wajib Kalibrasi Titik Nol Sebelum Dipakai',
        ],
        imageCaption: 'Neraca Ohauss menyeimbangkan beban melalui pergeseran tiga pemberat skala secara bertahap',
      },
      {
        heading: '4. Stopwatch & Teknik Membaca Bebas Paralaks',
        body:
          'Stopwatch digunakan untuk mengukur selang waktu percobaan seperti ayunan bandul atau laju gerak mobil mainan:\n• Stopwatch analog: memiliki jarum besar (detik, ketelitian 0,1–0,2 s) dan jarum kecil (menit).\n• Stopwatch digital: layar angka langsung dengan ketelitian hingga 0,01 s.\n\nTips penting pengukuran laboratorium:\n• Arahkan pandangan mata TEGAK LURUS tepat di atas garis skala untuk menghindari kesalahan paralaks.\n• Selalu bersihkan alat dan kembalikan ke posisi nol setelah digunakan.',
        highlights: [
          'Stopwatch Analog (0,1 s) & Digital (0,01 s)',
          'Mata Wajib Tegak Lurus (Hindari Paralaks)',
          'Pilih Alat Sesuai Kebutuhan Ketelitian',
        ],
        imageCaption: 'Pengamatan tegak lurus pada stopwatch dan mistar memastikan hasil ukur tetap konsisten',
      },
    ],
    artCards: [
      {
        badge: 'Panjang',
        title: 'Mistar, Sorong & Mikrometer',
        detail: 'Mistar (1 mm), jangka sorong (0,1 mm), hingga mikrometer sekrup (0,01 mm).',
      },
      {
        badge: 'Massa',
        title: 'Neraca Ohauss',
        detail: 'Menjumlahkan posisi ketiga lengan ratusan, puluhan, dan satuan gram setelah kalibrasi nol.',
      },
      {
        badge: 'Waktu',
        title: 'Stopwatch',
        detail: 'Mengukur durasi kejadian fisis cepat dengan ketelitian hingga 0,01 detik.',
      },
    ],
    keyConcepts: [
      { term: 'Nilai Skala Terkecil (NST)', definition: 'Selisih dua garis skala berdekatan pada suatu alat ukur.' },
      { term: 'Skala Nonius', definition: 'Skala tambahan yang dapat digeser pada jangka sorong untuk membaca angka desimal.' },
      { term: 'Skala Putar', definition: 'Skala pada selubung mikrometer sekrup dengan 50 bagian yang tiap stripnya bernilai 0,01 mm.' },
      { term: 'Neraca Ohauss', definition: 'Alat ukur massa benda di laboratorium menggunakan sistem lengan dan pemberat geser.' },
      { term: 'Kalibrasi', definition: 'Langkah mengecek dan menyetel alat ukur agar menunjuk angka nol tepat sebelum dipakai.' },
      { term: 'Kesalahan Paralaks', definition: 'Kesalahan baca akibat posisi mata pengamat yang miring terhadap garis skala alat.' },
    ],
    workedExample:
      'Contoh Pembacaan Jangka Sorong & Mikrometer:\n1) Jangka Sorong: Skala utama sebelum 0 nonius = 2,4 cm; garis nonius ke-7 berimpit lurus.\n   Hasil = 2,4 + (7 × 0,01) = 2,47 cm.\n2) Mikrometer Sekrup: Skala utama terlihat = 4,5 mm; skala putar sejajar sumbu = 18.\n   Hasil = 4,5 + (18 × 0,01) = 4,68 mm.',
    reflectionQuestions: [
      'Mengapa kita tidak disarankan mengukur tebal selembar kartu pelajar menggunakan mistar biasa?',
      'Bagaimana cara membedakan fungsi jangka sorong dengan mikrometer sekrup saat praktikum bengkel?',
      'Apa yang terjadi pada hasil pengukuran jika neraca Ohauss tidak dikalibrasi ke titik nol lebih dulu?',
    ],
    practiceTask:
      'Ukur panjang dan lebar buku tulismu menggunakan mistar biasa di rumah (lakukan dari 3 sudut pandang mata tegak lurus). Catat hasilnya lengkap dengan satuan cm dan mm, lalu sebutkan alat apa yang lebih cocok jika kamu diminta mengukur ketebalan 1 lembar kertasnya.',
  },

  // =========================================================================
  // BAB 2 — Besaran, Satuan, dan Dimensi
  // =========================================================================
  {
    id: 'ba-fisika-x-ganjil-bab2',
    subjectName: 'Fisika',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Fisika Kelas X (Ganjil)',
    title: 'Besaran, Satuan, dan Dimensi',
    bookField: 'Bab 2',
    bookGrade: 'X',
    bookTheme: 'Bab 2 · 7 Besaran Pokok SI, Besaran Turunan & Analisis Dimensi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Membedakan tujuh besaran pokok beserta satuan Standar Internasional (SI), besaran turunan, serta menggunakan analisis dimensi untuk menguji kebenaran rumus fisika.',
    coverKey: 'fisika_x_ganjil_bab2',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas X',
    learningObjectives: [
      'Menyebutkan 7 besaran pokok beserta satuan SI dan lambang dimensinya dengan tepat.',
      'Menurunkan satuan dan dimensi berbagai besaran turunan (kecepatan, percepatan, gaya, usaha, tekanan, daya).',
      'Mengonversi satuan antarsistem (CGS ke SI, km/jam ke m/s) secara akurat.',
      'Menggunakan analisis dimensi untuk memeriksa kebenaran suatu persamaan fisika.',
    ],
    summary:
      'Bayangkan bila tiap daerah memakai ukuran "hasta" dan "jengkal" sendiri saat merancang jembatan atau roket—pasti terjadi kekacauan! Karena itulah ilmuwan dunia menyepakati bahasa universal fisika berupa 7 besaran pokok, satuan SI, dan dimensi.',
    sections: [
      {
        heading: '1. Tujuh Besaran Pokok & Satuan SI',
        body:
          'Besaran adalah segala sesuatu yang dapat diukur dan dinyatakan dengan angka. Tujuh besaran pokok yang telah ditetapkan sebagai fondasi seluruh besaran fisika:\n\n1) Panjang → meter (m) → dimensi [L]\n2) Massa → kilogram (kg) → dimensi [M]\n3) Waktu → sekon (s) → dimensi [T]\n4) Suhu → kelvin (K) → dimensi [θ]\n5) Kuat Arus Listrik → ampere (A) → dimensi [I]\n6) Intensitas Cahaya → candela (cd) → dimensi [J]\n7) Jumlah Zat → mol (mol) → dimensi [N]',
        highlights: [
          '7 Fondasi Universal Ilmu Sains',
          'Satuan SI: m, kg, s, K, A, cd, mol',
          'Dimensi Dasar: [L], [M], [T], [θ], [I], [J], [N]',
        ],
        imageCaption: 'Ketujuh besaran pokok membentuk satu sistem pengukuran internasional yang seragam di seluruh dunia',
      },
      {
        heading: '2. Besaran Turunan & Konversi Satuan',
        body:
          'Besaran turunan disusun dari kombinasi dua atau lebih besaran pokok melalui perkalian atau pembagian:\n\n• Luas = panjang × lebar → m²\n• Kecepatan (v) = perpindahan / waktu → m/s\n• Percepatan (a) = kecepatan / waktu → m/s²\n• Gaya (F) = m · a → kg·m/s² = Newton (N)\n• Usaha / Energi (W) = F · s → N·m = Joule (J)\n• Tekanan (P) = F / A → N/m² = Pascal (Pa)\n• Daya (P) = W / t → J/s = Watt (W)\n\nKonversi cepat yang wajib dikuasai: 1 m = 100 cm, 1 kg = 1.000 g, dan 36 km/jam = 10 m/s.',
        highlights: [
          'Gaya: Newton (kg·m/s²)',
          'Energi: Joule (kg·m²/s²)',
          'Konversi Cepat: 36 km/jam = 10 m/s',
        ],
        imageCaption: 'Seluruh besaran turunan dapat diuraikan kembali menjadi kombinasi satuan dasar SI',
      },
      {
        heading: '3. Mengenal Dimensi Besaran Fisika',
        body:
          'Dimensi menunjukkan bagaimana suatu besaran turunan tersusun dari besaran-besaran pokok, ditulis di dalam tanda kurung siku [ ].\n\nContoh dimensi besaran turunan yang sering muncul:\n• Luas [A] = [L]²  ·  Volume [V] = [L]³\n• Kecepatan [v] = [L][T]⁻¹\n• Percepatan [a] = [L][T]⁻²\n• Gaya [F] = [M][L][T]⁻²\n• Usaha/Energi [W] = [M][L]²[T]⁻²\n• Daya [P] = [M][L]²[T]⁻³\n• Tekanan [P] = [M][L]⁻¹[T]⁻²',
        highlights: [
          'Ditulis dalam Kurung Siku [ ]',
          'Dimensi Gaya: [M][L][T]⁻²',
          'Dimensi Energi: [M][L]²[T]⁻²',
        ],
        imageCaption: 'Notasi dimensi mengungkap struktur fisis asli di balik berbagai satuan bernama khusus',
      },
      {
        heading: '4. Analisis Dimensi untuk Menguji Rumus',
        body:
          'Dua aturan emas analisis dimensi:\n1) Hanya besaran berdimensi SAMA yang boleh dijumlahkan, dikurangkan, atau disamakan (=).\n2) Angka murni (seperti ½, 2, π) tidak memiliki dimensi.\n\nDengan cara ini, kamu dapat memeriksa apakah sebuah rumus mungkin benar secara fisis! Jika dimensi ruas kiri ≠ dimensi ruas kanan, maka rumus tersebut PASTI SALAH.\n\nCatatan penting: dimensi yang sama memastikan konsistensi satuan, meski tetap tidak menjamin angka konstanta (seperti ½) sudah tepat.',
        highlights: [
          'Ruas Kiri Harus Berdimensi = Ruas Kanan',
          'Hanya Besaran Sejenis yang Bisa Dijumlahkan',
          'Alat Deteksi Cepat Kesalahan Rumus',
        ],
        imageCaption: 'Analisis dimensi menjadi filter logis pertama sebelum menghitung angka dalam soal fisika',
      },
    ],
    artCards: [
      {
        badge: 'Pokok',
        title: '7 Besaran SI',
        detail: 'Panjang, massa, waktu, suhu, kuat arus, intensitas cahaya, dan jumlah zat.',
      },
      {
        badge: 'Turunan',
        title: 'Newton, Joule, Pascal',
        detail: 'Seluruh satuan modern berasal dari gabungan m, kg, dan s serta besaran pokok lainnya.',
      },
      {
        badge: 'Verifikasi',
        title: 'Analisis Dimensi',
        detail: 'Memastikan konsistensi dimensi ruas kiri dan kanan pada setiap persamaan fisika.',
      },
    ],
    keyConcepts: [
      { term: 'Besaran Pokok', definition: 'Besaran dasar yang satuannya telah ditetapkan terlebih dahulu secara internasional.' },
      { term: 'Besaran Turunan', definition: 'Besaran yang satuannya diturunkan dari kombinasi besaran-besaran pokok.' },
      { term: 'Satuan SI', definition: 'Sistem Satuan Internasional seragam yang digunakan ilmuwan di seluruh dunia.' },
      { term: 'Dimensi', definition: 'Bentuk simbolik yang menyatakan susunan suatu besaran dari besaran-besaran pokoknya.' },
      { term: 'Analisis Dimensi', definition: 'Metode menguji kebenaran dan menentukan hubungan fisis suatu persamaan melalui dimensinya.' },
      { term: 'Faktor Konversi', definition: 'Perbandingan nilai dua satuan berbeda untuk mengubah satuan tanpa mengubah besar fisiknya.' },
    ],
    workedExample:
      'Contoh Uji Dimensi — Rumus Energi Kinetik (Ek = ½ m·v²):\n• Ruas kiri [Ek] = dimensi usaha (F × s) = [M][L][T]⁻² × [L] = [M][L]²[T]⁻².\n• Ruas kanan [½ m·v²] = [M] × ([L][T]⁻¹)² = [M][L]²[T]⁻².\nKarena dimensi kiri = dimensi kanan ([M][L]²[T]⁻²), maka persamaan Ek = ½ mv² konsisten dan benar secara dimensional!',
    reflectionQuestions: [
      'Mengapa satuan suhu dalam Standar Internasional adalah Kelvin, bukan Celcius?',
      'Dapatkah kita menjumlahkan 5 meter dengan 3 kilogram? Jelaskan alasannya menurut konsep dimensi!',
      'Apa keterbatasan analisis dimensi jika dipakai untuk memeriksa kebenaran angka koefisien seperti ½ pada rumus?',
    ],
    practiceTask:
      'Ambil 5 kemasan produk di rumah (minuman, beras, lampu LED, baterai, sabun). Catat besaran dan satuannya pada tabel, kelompokkan mana yang besaran pokok dan mana yang turunan, lalu ubah semua satuannya ke dalam satuan Standar Internasional (SI).',
  },

  // =========================================================================
  // BAB 3 — Notasi Ilmiah dan Angka Penting
  // =========================================================================
  {
    id: 'ba-fisika-x-ganjil-bab3',
    subjectName: 'Fisika',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Fisika Kelas X (Ganjil)',
    title: 'Notasi Ilmiah dan Angka Penting',
    bookField: 'Bab 3',
    bookGrade: 'X',
    bookTheme: 'Bab 3 · Bentuk Baku 10ⁿ, Awalan SI & Aturan Angka Penting',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Menyederhanakan penulisan angka sangat besar atau sangat kecil dengan notasi ilmiah, serta menerapkan aturan pembulatan dan operasi hitung angka penting hasil pengukuran.',
    coverKey: 'fisika_x_ganjil_bab3',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas X',
    learningObjectives: [
      'Menuliskan bilangan sangat besar maupun sangat kecil ke dalam notasi ilmiah (a × 10ⁿ).',
      'Mengenal dan menggunakan awalan satuan SI (kilo, mega, giga, mili, mikro, nano).',
      'Menentukan banyaknya angka penting (AP) dari berbagai hasil pengukuran.',
      'Menerapkan aturan pembulatan serta operasi penjumlahan, pengurangan, perkalian, dan pembagian angka penting.',
    ],
    summary:
      'Jarak Bumi ke Matahari mencapai 150.000.000.000 meter, sedangkan massa satu elektron hanya sekitar 0,00000000000000000000000000000091 kg! Tanpa notasi ilmiah dan aturan angka penting, angka-angka raksasa maupun super kecil ini sangat mudah memicu salah tulis dan salah hitung.',
    sections: [
      {
        heading: '1. Notasi Ilmiah (Bentuk Baku)',
        body:
          'Notasi ilmiah menyederhanakan penulisan bilangan ekstrem menjadi bentuk:\n\n• a × 10ⁿ\ndengan 1 ≤ a < 10 (bilangan penting/mantisa) dan n bilangan bulat (orde besaran).\n\nContoh:\n• Kecepatan cahaya = 300.000.000 m/s = 3 × 10⁸ m/s (koma geser 8 langkah ke kiri → pangkat positif).\n• Diameter atom hidrogen = 0,0000000001 m = 1 × 10⁻¹⁰ m (koma geser 10 langkah ke kanan → pangkat negatif).',
        highlights: [
          'Format: a × 10ⁿ (1 ≤ a < 10)',
          'Geser Kiri → Pangkat (+)',
          'Geser Kanan → Pangkat (−)',
        ],
        imageCaption: 'Notasi ilmiah menjembatani skala raksasa galaksi hingga dunia atom yang teramat mungil',
      },
      {
        heading: '2. Awalan Satuan SI dalam Teknologi',
        body:
          'Agar lebih ringkas saat diucapkan sehari-hari, orde pangkat 10³ diganti dengan awalan satuan SI:\n\nSkala Besar:\n• kilo (k) = 10³ · Mega (M) = 10⁶ · Giga (G) = 10⁹ · Tera (T) = 10¹².\nSkala Kecil:\n• mili (m) = 10⁻³ · mikro (μ) = 10⁻⁶ · nano (n) = 10⁻⁹ · piko (p) = 10⁻¹².\n\nContoh sehari-hari: kapasitas harddisk 1 TB (10¹² byte), frekuensi prosesor 3 GHz (3 × 10⁹ Hz), atau obat vitamin 500 mg (0,5 g).',
        highlights: [
          'Besar: k (10³), M (10⁶), G (10⁹), T (10¹²)',
          'Kecil: m (10⁻³), μ (10⁻⁶), n (10⁻⁹)',
          'Memudahkan Komunikasi Sains & Teknologi',
        ],
        imageCaption: 'Awalan SI menyederhanakan penulisan angka di bidang komputer, fisika medis, dan energi',
      },
      {
        heading: '3. Aturan Menentukan Angka Penting (AP)',
        body:
          'Angka penting terdiri atas semua angka pasti hasil baca skala ditambah satu angka taksiran (perkiraan terakhir). Aturan utamanya:\n\n1) Semua angka BUKAN nol adalah AP (24,5 → 3 AP).\n2) Angka nol di antara angka bukan nol adalah AP (30,04 → 4 AP).\n3) Angka nol di sebelah kiri angka bukan nol pertama BUKAN AP (0,0045 → 2 AP).\n4) Angka nol di kanan setelah tanda desimal ADALAH AP (2,50 → 3 AP).\n5) Pada bilangan bulat dengan nol di belakang, gunakan notasi ilmiah agar jelas: 1,50 × 10³ memiliki 3 AP.',
        highlights: [
          'Angka Bukan Nol = Selalu AP',
          'Nol di Depan Desimal = Bukan AP',
          'Nol di Tengah & Akhir Desimal = AP',
        ],
        imageCaption: 'Angka penting menjaga agar hasil hitung tetap jujur sesuai ketelitian alat ukur sebenarnya',
      },
      {
        heading: '4. Operasi Hitung & Pembulatan Angka Penting',
        body:
          'Hasil perhitungan tidak boleh terlihat "lebih teliti" daripada data pengukurannya:\n\n• Penjumlahan & Pengurangan: ikuti jumlah angka di BELAKANG KOMA paling sedikit (desimal paling tidak teliti).\n  Contoh: 12,5 + 2,34 = 14,84 → dibulatkan menjadi 14,8 (1 desimal).\n• Perkalian & Pembagian: ikuti jumlah ANGKA PENTING (AP) paling sedikit.\n  Contoh: 2,5 (2 AP) × 1,24 (3 AP) = 3,10 → ditulis 3,1 (2 AP).\n\nAturan pembulatan: angka > 5 dibulatkan ke atas; < 5 ke bawah; tepat angka 5 dibulatkan ke angka genap terdekat.',
        highlights: [
          'Tambah/Kurang → Desimal Paling Sedikit',
          'Kali/Bagi → Jumlah AP Paling Sedikit',
          'Pembulatan Tepat 5 → Ke Angka Genap',
        ],
        imageCaption: 'Pembulatan ilmiah mencegah ilusi ketelitian palsu pada hasil pengolahan data laboratorium',
      },
    ],
    artCards: [
      {
        badge: 'Format',
        title: 'a × 10ⁿ',
        detail: 'Memadatkan jarak galaksi dan ukuran atom agar mudah dibaca, dibandingkan, dan dihitung.',
      },
      {
        badge: 'Skala',
        title: 'Awalan SI',
        detail: 'Giga, Mega, kilo untuk skala besar; mili, mikro, nano untuk skala mikroskopik.',
      },
      {
        badge: 'Presisi',
        title: 'Angka Penting',
        detail: 'Tambah/kurang ikut desimal tersedikit; kali/bagi ikut jumlah AP tersedikit.',
      },
    ],
    keyConcepts: [
      { term: 'Notasi Ilmiah', definition: 'Penulisan bilangan dalam bentuk a × 10ⁿ dengan 1 ≤ a < 10 dan n bilangan bulat.' },
      { term: 'Orde Besaran', definition: 'Pangkat sepuluh (10ⁿ) yang menunjukkan perkiraan skala ukuran suatu nilai fisis.' },
      { term: 'Awalan SI', definition: 'Imbuhan huruf seperti kilo, mega, mili, mikro untuk menggantikan faktor pangkat 10³.' },
      { term: 'Angka Penting (AP)', definition: 'Semua angka pasti ditambah satu angka taksiran hasil suatu pengukuran.' },
      { term: 'Angka Taksiran', definition: 'Digit terakhir pada pembacaan skala yang nilainya diperkirakan di antara dua garis.' },
      { term: 'Pembulatan Ilmiah', definition: 'Penyederhanaan digit akhir agar hasil operasi tetap sesuai ketelitian alat ukur.' },
    ],
    workedExample:
      'Contoh Soal — Luas Pelat Logam:\nSebuah pelat diukur panjangnya p = 4,25 cm (3 AP) dan lebarnya l = 2,4 cm (2 AP). Berapa luasnya menurut aturan angka penting?\n• Hitung biasa: L = 4,25 × 2,4 = 10,2 cm².\n• Jumlah AP terkecil dari data = 2 AP (milik 2,4 cm).\n• Bulatkan 10,2 menjadi 2 AP → 10 cm² (atau 1,0 × 10¹ cm²).',
    reflectionQuestions: [
      'Mengapa angka 0,0070 cm memiliki 2 angka penting, bukan 4 angka penting?',
      'Mengapa hasil perkalian 2,5 × 1,24 tidak boleh ditulis 3,1000 dalam laporan fisika?',
      'Di mana kamu sering menemukan awalan nano, mikro, Mega, atau Giga dalam kehidupan sehari-hari?',
    ],
    practiceTask:
      'Cari 3 fakta sains berukuran sangat besar (misalnya jarak Bumi-Bulan, diameter Matahari) dan 3 fakta berukuran sangat kecil (ukuran virus, tebal rambut manusia). Tuliskan keenamnya dalam bentuk standar, notasi ilmiah (a × 10ⁿ), serta tentukan jumlah angka pentingnya.',
  },

  // =========================================================================
  // BAB 4 — Ketidakpastian Pengukuran
  // =========================================================================
  {
    id: 'ba-fisika-x-ganjil-bab4',
    subjectName: 'Fisika',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · Fisika Kelas X (Ganjil)',
    title: 'Ketidakpastian Pengukuran',
    bookField: 'Bab 4',
    bookGrade: 'X',
    bookTheme: 'Bab 4 · Sumber Kesalahan, Pengukuran Tunggal & Berulang',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Memahami sumber kesalahan pengukuran (umum, sistematik, acak) serta menghitung dan melaporkan nilai ketidakpastian pada pengukuran tunggal maupun berulang.',
    coverKey: 'fisika_x_ganjil_bab4',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas X',
    learningObjectives: [
      'Membedakan ketepatan (akurasi) dan ketelitian (presisi) pada sekumpulan data pengukuran.',
      'Mengidentifikasi tiga sumber kesalahan pengukuran: kesalahan umum, sistematik, dan acak.',
      'Menghitung ketidakpastian mutlak (Δx = ½ NST) dan relatif pada pengukuran tunggal.',
      'Menentukan nilai rata-rata (x̄) dan simpangan baku pada pengukuran berulang serta menuliskannya dalam format x = x₀ ± Δx.',
    ],
    summary:
      'Tidak ada satu pun pengukuran di dunia nyata yang 100% sempurna tanpa celah! Ilmuwan yang hebat bukan yang mengaku hasilnya mutlak pasti, melainkan yang mampu mengukur dan melaporkan seberapa besar batas ketidakpastiannya secara jujur dan ilmiah.',
    sections: [
      {
        heading: '1. Akurasi, Presisi & Sumber Kesalahan',
        body:
          '• Akurasi (ketepatan): seberapa dekat hasil ukur terhadap nilai sebenarnya.\n• Presisi (ketelitian): seberapa dekat hasil-hasil pengukuran berulang satu sama lain.\n\nTiga kelompok kesalahan pengukuran:\n1) Kesalahan Umum: kelalaian manusia (salah baca skala, salah paralaks, salah tekan tombol).\n2) Kesalahan Sistematik: kesalahan konsisten dari alat atau metode (kalibrasi titik nol bergeser, pegas aus, suhu ruangan menyimpang).\n3) Kesalahan Acak: fluktuasi kecil tak terkendali (getaran meja, hembusan angin, perubahan tegangan listrik sesaat).',
        highlights: [
          'Akurasi = Dekat Nilai Benar · Presisi = Konsisten',
          'Kesalahan Umum (Manusia)',
          'Sistematik (Alat) & Acak (Lingkungan)',
        ],
        imageCaption: 'Distribusi data yang rapat menunjukkan presisi tinggi, sedangkan pusat tepat sasaran menunjukkan akurasi',
      },
      {
        heading: '2. Ketidakpastian pada Pengukuran Tunggal',
        body:
          'Jika sebuah besaran hanya diukur satu kali menggunakan alat ukur standar, nilai ketidakpastian mutlaknya (Δx) ditetapkan sebesar setengah dari nilai skala terkecil (NST) alat tersebut:\n\n• Δx = ½ × NST\n\nFormat pelaporan hasil pengukuran tunggal:\n• x = (x₀ ± Δx) satuan\n\nContoh: mistar (NST = 0,1 cm → Δx = 0,05 cm). Pengukuran panjang pensil 12,4 cm wajib dilaporkan sebagai: (12,40 ± 0,05) cm agar jumlah angka desimal x₀ dan Δx sejajar.',
        highlights: [
          'Pengukuran Tunggal: Δx = ½ × NST',
          'Format Laporan: x = (x₀ ± Δx)',
          'Desimal x₀ dan Δx Wajib Sejajar',
        ],
        imageCaption: 'Setiap alat ukur memiliki batas ketelitian minimum sebesar setengah skala terkecilnya',
      },
      {
        heading: '3. Ketidakpastian pada Pengukuran Berulang',
        body:
          'Untuk meminimalkan kesalahan acak dan meningkatkan kepercayaan data, pengukuran dilakukan berulang kali (misalnya n = 5 atau 10 kali). Nilai terbaiknya adalah rata-rata (x̄):\n\n• x̄ = (Σ xᵢ) / n\n\nNilai ketidakpastian mutlak (simpangan baku sampel rata-rata) dihitung dengan:\n• Δx = (1 / √n) · √[ (Σ (xᵢ − x̄)²) / (n − 1) ]\n(Dalam bentuk ringkas SMA sering juga diestimasi dari simpangan baku rata-rata s/√n).\nHasil dilaporkan sebagai: x = (x̄ ± Δx) satuan.',
        highlights: [
          'Ukur Berulang → Perkecil Error Acak',
          'Nilai Terbaik = Rata-Rata (x̄)',
          'Semakin Banyak Data (n), Δx Semakin Kecil',
        ],
        imageCaption: 'Pengukuran berulang membentuk kurva sebaran normal di sekitar nilai rata-rata terbaik',
      },
      {
        heading: '4. Ketidakpastian Relatif & Makna Angka Penting',
        body:
          'Untuk menilai apakah pengukuran tergolong baik, gunakan ketidakpastian relatif (KR):\n\n• KR = (Δx / x₀) × 100%\n\nPanduan umum jumlah angka penting pelaporan hasil ukur berulang:\n• KR sekitar 10% → berhak ditulis 2 AP.\n• KR sekitar 1% → berhak ditulis 3 AP.\n• KR sekitar 0,1% → berhak ditulis 4 AP.\n\nSemakin kecil nilai persen KR, semakin teliti dan terpercaya kualitas eksperimen yang dilakukan.',
        highlights: [
          'KR = (Δx / x₀) × 100%',
          'KR ≈ 0,1% → 4 AP · 1% → 3 AP · 10% → 2 AP',
          'KR Kecil = Hasil Eksperimen Sangat Teliti',
        ],
        imageCaption: 'Ketidakpastian relatif memudahkan perbandingan kualitas antara dua percobaan yang berbeda skala',
      },
    ],
    artCards: [
      {
        badge: 'Error',
        title: '3 Jenis Kesalahan',
        detail: 'Kesalahan umum (manusia), sistematik (alat/kalibrasi), dan acak (fluktuasi lingkungan).',
      },
      {
        badge: 'Tunggal',
        title: 'Δx = ½ × NST',
        detail: 'Mistar (±0,05 cm), jangka sorong (±0,005 cm), dan mikrometer (±0,005 mm).',
      },
      {
        badge: 'Berulang',
        title: 'x̄ ± Δx & KR%',
        detail: 'Menggunakan rata-rata dan simpangan baku agar hasil percobaan lebih presisi dan objektif.',
      },
    ],
    keyConcepts: [
      { term: 'Akurasi', definition: 'Tingkat kedekatan hasil pengukuran terhadap nilai sesungguhnya (nilai acuan).' },
      { term: 'Presisi', definition: 'Tingkat konsistensi atau kedekatan antarhasil pengukuran yang diulang.' },
      { term: 'Kesalahan Sistematik', definition: 'Kesalahan tetap yang berasal dari alat ukur atau metode yang kurang terkalibrasi.' },
      { term: 'Kesalahan Acak', definition: 'Penyimpangan tak menentu akibat perubahan kecil lingkungan saat pengukuran berlangsung.' },
      { term: 'Ketidakpastian Mutlak (Δx)', definition: 'Batas rentang penyimpangan maksimum yang menyertai nilai hasil pengukuran.' },
      { term: 'Ketidakpastian Relatif (KR)', definition: 'Rasio ketidakpastian mutlak terhadap nilai pengukuran dalam bentuk persen.' },
    ],
    workedExample:
      'Contoh Soal — Ketidakpastian Tunggal & Relatif:\nPanjang sebuah batang besi diukur satu kali dengan mistar (NST = 0,1 cm) dan menunjukkan angka 25,0 cm.\n• Ketidakpastian mutlak: Δx = ½ × 0,1 = 0,05 cm.\n• Pelaporan ilmiah: L = (25,00 ± 0,05) cm.\n• Ketidakpastian relatif: KR = (0,05 / 25,0) × 100% = 0,2% (pengukuran sangat teliti!).',
    reflectionQuestions: [
      'Mengapa seseorang bisa memiliki hasil ukur yang sangat presisi (mengumpul rapat) tetapi tidak akurat?',
      'Bagaimana cara mengurangi kesalahan sistematik dibanding cara mengurangi kesalahan acak?',
      'Mengapa pengukuran berulang selalu lebih dianjurkan dalam penelitian ilmiah daripada pengukuran tunggal?',
    ],
    practiceTask:
      'Minta bantuan satu teman atau anggota keluarga untuk mengukur waktu 1 kali pantulan bola atau waktu berjalan melewati jarak 3 meter sebanyak 5 kali berturut-turut dengan stopwatch ponsel. Hitung rata-rata x̄, cari selisih tiap data, dan tuliskan kesimpulan mengapa hasilnya sedikit berbeda tiap kali diukur.',
  },
];
