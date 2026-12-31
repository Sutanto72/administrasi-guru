import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Fisika Kelas XII Semester Genap
 * Mata Pelajaran: Fisika
 * Kelas XII · Fase F · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 6: Pengantar Elektronika
 * - Bab 7: Relativitas
 * - Bab 8: Gejala Kuantum
 * - Bab 9: Fisika Inti dan Radioaktivitas
 */
export const FISIKA_KELAS_XII_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 6 — Pengantar Elektronika
  // =========================================================================
  {
    id: 'ba-fisika-xii-genap-bab6',
    subjectName: 'Fisika',
    chapterNumber: 6,
    chapterLabel: 'Bab 6 · Fisika Kelas XII (Genap)',
    title: 'Pengantar Elektronika',
    bookField: 'Bab 6',
    bookGrade: 'XII',
    bookTheme: "Bab 6 · Semikonduktor, Dioda, Transistor & Logika Digital",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Genap — Mengenal bahan semikonduktor tipe-N dan tipe-P, cara kerja dioda, transistor, sirkuit terpadu (IC), serta dasar gerbang logika digital (AND, OR, NOT, NAND, NOR).",
    coverKey: 'fisika_xii_genap_bab6',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XII',
    learningObjectives: [
      "Membedakan konduktor, isolator, dan semikonduktor (intrinsik, tipe-P, dan tipe-N).",
      "Menjelaskan prinsip kerja dan fungsi dioda (termasuk LED), transistor, serta sirkuit terpadu (IC).",
      "Menyusun tabel kebenaran gerbang logika dasar: NOT, AND, OR, NAND, NOR, dan XOR.",
      "Mengaitkan gerbang logika digital dengan sistem kerja komputer dan otomasi sehari-hari.",
    ],
    summary:
      "Di balik layar ponsel pintarmu, terdapat miliaran sakelar superkecil yang menyala dan mati jutaan kali per detik! Rahasianya terletak pada bahan semikonduktor seperti silikon yang dirangkai menjadi dioda, transistor, IC (microchip), serta gerbang logika digital. Di bab ini kamu akan mengintip otak elektronik peradaban modern!",
    sections: [
      {
        heading: "1. Bahan Semikonduktor (Tipe-P & Tipe-N)",
        body:
          "Semikonduktor—seperti silikon (Si) dan germanium (Ge)—memiliki daya hantar listrik di antara konduktor dan isolator. Kehebatannya, daya hantar ini dapat diatur melalui proses doping (penambahan sedikit atom pengotor):\n• Tipe-N: Didoping atom golongan V (seperti fosfor), kaya elektron bebas bermuatan negatif.\n• Tipe-P: Didoping atom golongan III (seperti boron), kaya lubang muatan positif (hole).",
        highlights: [
          "Silikon & Germanium Fondasi Dunia Digital",
          "Tipe-N: Kelebihan Elektron Bebas",
          "Tipe-P: Kelebihan Hole (Pembawa Positif)",
        ],
        imageCaption: "Papan sirkuit modern memadukan ribuan komponen semikonduktor berpresisi tinggi",
      },
      {
        heading: "2. Dioda, Transistor & Sirkuit Terpadu (IC)",
        body:
          "• Dioda (Sambungan P-N): Bekerja seperti katup satu arah—mengalirkan arus saat panjar maju (forward bias) dan menahan saat panjar mundur (reverse bias). Banyak digunakan sebagai penyearah arus AC→DC di charger serta LED (Light Emitting Diode).\n• Transistor (NPN / PNP): Memiliki tiga kaki (Basis, Kolektor, Emitor). Berfungsi ganda sebagai sakelar elektronik dan penguat sinyal (amplifier).\n• Sirkuit Terpadu (IC / Microchip): Memadatkan jutaan hingga miliaran transistor ke dalam satu keping silikon mungil yang menjalankan prosesor komputer dan smartphone.",
        highlights: [
          "Dioda: Penyearah Satu Arah & LED Hemat Energi",
          "Transistor: Sakelar Digital & Penguat Sinyal",
          "IC: Miliaran Transistor dalam Satu Keping Silikon",
        ],
        imageCaption: "Chip IC menjadi otak kendali komputer, kendaraan listrik, dan gawai pintar",
      },
      {
        heading: "3. Dasar-Dasar Gerbang Logika Digital",
        body:
          "Komputer hanya mengenal dua keadaan biner: 0 (mati/tegangan rendah) dan 1 (nyala/tegangan tinggi). Gerbang logika memproses sinyal ini:\n• NOT (Inverter): Membalik input (0 → 1, 1 → 0).\n• AND: Output 1 hanya jika SEMUA input bernilai 1.\n• OR: Output 1 jika MINIMAL SALAH SATU input bernilai 1.\n• NAND (NOT-AND): Output 0 hanya jika semua input 1.\n• NOR (NOT-OR): Output 1 hanya jika semua input 0.\n• XOR: Output 1 jika kedua input BERBEDA.",
        highlights: [
          "Sistem Biner: 0 (OFF) & 1 (ON)",
          "AND (Semua 1) · OR (Salah Satu 1) · NOT (Balik)",
          "Kombinasi Gerbang Membentuk Prosesor & Memori",
        ],
        imageCaption: "Logika biner sederhana mampu menciptakan perhitungan kompleks pada komputer",
      },
    ],
    artCards: [
      {
        badge: "Material",
        title: "Doping P & N",
        detail: "Penambahan atom pengotor pada silikon mengontrol aliran elektron dan hole.",
      },
      {
        badge: "Komponen",
        title: "Dioda, Transistor, IC",
        detail: "Katup arus satu arah, sakelar penguat sinyal, hingga jutaan komponen dalam 1 microchip.",
      },
      {
        badge: "Digital",
        title: "Gerbang Logika",
        detail: "AND, OR, NOT, NAND, NOR, dan XOR memproses kode biner 0 dan 1.",
      },
    ],
    keyConcepts: [
      { term: "Semikonduktor", definition: "Bahan (seperti silikon) yang daya hantar listriknya berada di antara konduktor dan isolator." },
      { term: "Doping", definition: "Proses penyisipan atom pengotor ke semikonduktor murni untuk membentuk tipe-P atau tipe-N." },
      { term: "Dioda", definition: "Komponen sambungan P-N yang mengalirkan arus listrik hanya pada satu arah." },
      { term: "Transistor", definition: "Komponen aktif tiga kaki yang berfungsi sebagai sakelar elektronik atau penguat sinyal." },
      { term: "IC (Integrated Circuit)", definition: "Rangkaian terpadu berisi jutaan transistor dan komponen lain pada satu keping silikon kecil." },
      { term: "Tabel Kebenaran", definition: "Tabel yang memetakan seluruh kombinasi input biner (0/1) dan hasil output gerbang logika." },
    ],
    workedExample:
      "Contoh Penerapan Gerbang AND — Sistem Alarm Aman:\nSebuah brankas hanya terbuka (output = 1) jika KUNCI fisik terpasang (A = 1) DAN KODE PIN benar (B = 1). Jika salah satu saja salah (0), output tetap 0 (terkunci).",
    reflectionQuestions: [
      "Mengapa lampu LED jauh lebih hemat energi dibanding lampu pijar berkawat filamen?",
      "Apa perbedaan fungsi antara dioda dan transistor dalam rangkaian elektronik?",
      "Berikan contoh aturan di kehidupan sehari-hari yang mengikuti logika OR!",
    ],
    practiceTask:
      "Tuliskan tabel kebenaran lengkap untuk gerbang AND, OR, dan NAND dengan 2 input (A, B). Kemudian rancang 1 ide alat otomatis sederhana di sekolah yang memakai salah satu gerbang logika tersebut!",
  },

  // =========================================================================
  // BAB 7 — Relativitas
  // =========================================================================
  {
    id: 'ba-fisika-xii-genap-bab7',
    subjectName: 'Fisika',
    chapterNumber: 7,
    chapterLabel: 'Bab 7 · Fisika Kelas XII (Genap)',
    title: 'Relativitas',
    bookField: 'Bab 7',
    bookGrade: 'XII',
    bookTheme: "Bab 7 · Postulat Einstein, Dilatasi Waktu & E = mc²",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Genap — Postulat relativitas khusus Einstein, pemuaian (dilatasi) waktu, kontraksi panjang, penjumlahan kecepatan relativistik, serta kesetaraan massa-energi E = mc².",
    coverKey: 'fisika_xii_genap_bab7',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XII',
    learningObjectives: [
      "Menjelaskan dua postulat teori relativitas khusus Albert Einstein.",
      "Menghitung faktor Lorentz (γ), pemuaian waktu (dilatasi waktu), dan kontraksi panjang pada kecepatan mendekati cahaya.",
      "Menerapkan rumus penjumlahan kecepatan relativistik Einstein.",
      "Menghitung energi relativistik serta kesetaraan massa dan energi (E = mc²) beserta contoh aplikasinya pada GPS.",
    ],
    summary:
      "Apa jadinya jika sebuah pesawat melaju mendekati kecepatan cahaya? Ajaibnya, waktu di dalam pesawat berjalan lebih lambat dan panjangnya tampak memendek! Melalui dua postulat sederhana namun revolusioner, Albert Einstein merombak pandangan kita tentang ruang, waktu, dan energi—bahkan tanpanya, navigasi GPS di ponselmu bisa meleset kilometer setiap hari!",
    sections: [
      {
        heading: "1. Dua Postulat Relativitas Khusus Einstein (1905)",
        body:
          "Ketika kecepatan benda mendekati kecepatan cahaya (c ≈ 3 × 10⁸ m/s), mekanika klasik Newton tidak lagi akurat. Einstein mengajukan dua postulat:\n1. Postulat Pertama: Hukum-hukum fisika berlaku sama dalam semua kerangka acuan inersia (yang bergerak dengan kecepatan konstan).\n2. Postulat Kedua: Kecepatan cahaya di ruang hampa (c ≈ 3 × 10⁸ m/s) selalu sama bagi semua pengamat, tidak bergantung pada gerak sumber maupun pengamat.\n\nKedua postulat ini melahirkan faktor Lorentz:\nγ = 1 / √(1 − v²/c²)  (selalu ≥ 1).",
        highlights: [
          "Hukum Fisika Sama di Semua Kerangka Inersia",
          "Kelajuan Cahaya c Konstan bagi Semua Pengamat",
          "Faktor Lorentz: γ = 1 / √(1 − v²/c²)",
        ],
        imageCaption: "Ruang dan waktu saling terjalin membentuk satu kesatuan ruang-waktu relativistik",
      },
      {
        heading: "2. Dilatasi Waktu & Kontraksi Panjang",
        body:
          "Akibat kelajuan cahaya yang mutlak konstan, pengamat yang diam akan mengukur fenomena menakjubkan pada benda bergerak cepat:\n• Pemuaian (Dilatasi) Waktu: Δt = γ · Δt₀  (waktu bergerak berjalan lebih lambat dibanding pengamat diam).\n• Kontraksi Panjang: L = L₀ / γ  (panjang searah gerak tampak lebih pendek).\n\nUntuk kecepatan mobil atau pesawat biasa (jauh di bawah c), γ ≈ 1 sehingga efek ini tak terasa—kecuali pada jam atom superpresisi satelit GPS yang wajib dikoreksi setiap hari!",
        highlights: [
          "Dilatasi Waktu: Δt = γ · Δt₀ (Waktu Memuai)",
          "Kontraksi Panjang: L = L₀ / γ (Memendek Searah Gerak)",
          "Terbukti Nyata pada Muon Kosmik & Satelit GPS",
        ],
        imageCaption: "Semakin dekat kecepatan benda ke c, semakin nyata efek pemuaian waktu",
      },
      {
        heading: "3. Penjumlahan Kecepatan Relativistik",
        body:
          "Dalam fisika klasik, bila pesawat melaju 0,8c lalu menembakkan probe 0,6c ke depan, kecepatannya terlihat 1,4c—melebihi kecepatan cahaya! Einstein memperbaikinya agar tidak ada benda bermassa melampaui c:\n\nv = (v₁ + v₂) / (1 + v₁·v₂ / c²)\n\nUntuk contoh tadi: v = (0,8c + 0,6c) / (1 + 0,48) = 1,4c / 1,48 ≈ 0,946c (tetap di bawah c!).",
        highlights: [
          "Rumus: v = (v₁ + v₂) / (1 + v₁v₂/c²)",
          "Tidak Ada Benda Bermassa Melebihi Kecepatan c",
          "Menyatu dengan Rumus Klasik Jika v ≪ c",
        ],
        imageCaption: "Penjumlahan kecepatan Einstein menjaga batas kelajuan kosmik c tetap utuh",
      },
      {
        heading: "4. Massa & Kesetaraan Energi (E = mc²)",
        body:
          "Einstein membuktikan bahwa massa adalah bentuk energi yang sangat padat:\n• Energi Diam: E₀ = m₀ · c²\n• Energi Total Relativistik: E = γ · m₀ · c²\n• Energi Kinetik Relativistik: Ek = E − E₀ = (γ − 1) · m₀ · c²\n\nHanya 1 gram massa yang seluruhnya diubah menjadi energi setara 9 × 10¹³ Joule—prinsip dasar pembangkit listrik tenaga matahari (fusi) dan energi nuklir.",
        highlights: [
          "Persamaan Ikonik: E₀ = m₀c²",
          "Energi Kinetik: Ek = (γ − 1)m₀c²",
          "Sumber Energi Bintang & Matahari",
        ],
        imageCaption: "Massa dan energi adalah dua wujud berbeda yang dihubungkan oleh kuadrat kelajuan cahaya",
      },
    ],
    artCards: [
      {
        badge: "Postulat",
        title: "Kelajuan Cahaya Mutlak",
        detail: "Hukum fisika sama di semua kerangka inersia dan c konstan bagi setiap pengamat.",
      },
      {
        badge: "Ruang-Waktu",
        title: "Dilatasi & Kontraksi",
        detail: "Δt = γΔt₀ (jam bergerak melambat) dan L = L₀/γ (benda memendek searah gerak).",
      },
      {
        badge: "Energi",
        title: "E = mc²",
        detail: "Massa menyimpan energi sangat besar yang menjadi kunci reaksi bintang dan nuklir.",
      },
    ],
    keyConcepts: [
      { term: "Kerangka Inersia", definition: "Kerangka acuan yang diam atau bergerak lurus dengan kecepatan konstan." },
      { term: "Faktor Lorentz (γ)", definition: "Pengali relativistik 1/√(1 − v²/c²) yang membesar drastis saat v mendekati c." },
      { term: "Dilatasi Waktu", definition: "Peristiwa melambatnya selang waktu yang diukur pada jam bergerak relatif terhadap pengamat diam." },
      { term: "Kontraksi Panjang", definition: "Memendeknya ukuran panjang benda searah gerak saat melaju mendekati kecepatan cahaya." },
      { term: "Energi Diam (E₀)", definition: "Energi bawaan benda akibat massanya meskipun dalam keadaan diam (m₀c²)." },
      { term: "Partikel Muon", definition: "Partikel sinar kosmik yang membuktikan dilatasi waktu karena berhasil mencapai permukaan Bumi." },
    ],
    workedExample:
      "Contoh Soal — Dilatasi Waktu:\nSebuah pesawat bergerak dengan kecepatan v = 0,6c. Menurut jam di dalam pesawat, perjalanan berlangsung Δt₀ = 8 jam. Berapa lama waktu menurut pengamat di Bumi?\n• γ = 1 / √(1 − 0,6²) = 1 / √0,64 = 1 / 0,8 = 1,25.\n• Δt = γ · Δt₀ = 1,25 × 8 = 10 jam!",
    reflectionQuestions: [
      "Mengapa efek relativitas tidak kita rasakan saat naik kereta cepat atau pesawat komersial?",
      "Apa yang membuktikan bahwa teori relativitas Einstein benar-benar digunakan dalam teknologi harian (seperti GPS)?",
      "Mengapa rumus penjumlahan kecepatan klasik gagal untuk benda mendekati kecepatan cahaya?",
    ],
    practiceTask:
      "Hitunglah faktor Lorentz (γ) untuk dua kecepatan: v = 0,6c dan v = 0,8c. Jika sebuah tongkat sepanjang L₀ = 10 m bergerak dengan v = 0,8c searah panjangnya, berapa panjang yang terukur pengamat diam?",
  },

  // =========================================================================
  // BAB 8 — Gejala Kuantum
  // =========================================================================
  {
    id: 'ba-fisika-xii-genap-bab8',
    subjectName: 'Fisika',
    chapterNumber: 8,
    chapterLabel: 'Bab 8 · Fisika Kelas XII (Genap)',
    title: 'Gejala Kuantum',
    bookField: 'Bab 8',
    bookGrade: 'XII',
    bookTheme: "Bab 8 · Dualisme Gelombang-Partikel & Efek Fotolistrik",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Genap — Radiasi benda hitam dan kuantisasi Planck, efek fotolistrik Einstein, efek Compton, gelombang de Broglie, serta pembentukan sinar-X.",
    coverKey: 'fisika_xii_genap_bab8',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XII',
    learningObjectives: [
      "Menjelaskan konsep radiasi benda hitam (Stefan-Boltzmann, Wien) dan hipotesis kuantum Max Planck (E = h·f).",
      "Menganalisis fenomena efek fotolistrik, fungsi kerja logam, frekuensi ambang, serta energi kinetik fotoelektron.",
      "Menjelaskan efek Compton dan sifat dualisme gelombang-partikel (de Broglie).",
      "Menguraikan mekanisme terbentuknya sinar-X beserta penerapannya di dunia medis.",
    ],
    summary:
      "Di dunia mikroskopis atom, aturan fisika biasa berubah mengejutkan: cahaya bisa berperilaku seperti gelombang sekaligus paket partikel (foton), dan elektron pun memiliki sifat gelombang! Penemuan radiasi benda hitam, efek fotolistrik, efek Compton, hingga sinar-X membuka pintu panel surya, sensor kamera digital, dan mikroskop elektron.",
    sections: [
      {
        heading: "1. Radiasi Benda Hitam & Kuantum Planck",
        body:
          "Setiap benda bersuhu memancarkan radiasi termal. Hukum Stefan-Boltzmann menyatakan daya radiasi sebanding pangkat empat suhu mutlak (P = e·σ·A·T⁴), sedangkan Hukum Pergeseran Wien menunjukkan makin panas suatu benda, makin pendek panjang gelombang puncaknya (λₘ · T = 2,9 × 10⁻³ m·K) — itulah sebabnya bintang panas tampak kebiruan.\n\nPada tahun 1900, Max Planck memecahkan misteri radiasi benda hitam dengan mengusulkan bahwa energi tidak dipancarkan kontinu, melainkan dalam paket diskret (kuantum/foton):\nE = h · f = h·c / λ   (h ≈ 6,63 × 10⁻³⁴ J·s).",
        highlights: [
          "Stefan-Boltzmann: P = eσAT⁴ · Wien: λₘT = C",
          "Planck: Energi Terkuantisasi E = h·f",
          "Lahirnya Era Fisika Kuantum Modern",
        ],
        imageCaption: "Perpaduan sifat gelombang dan paket foton menjelaskan misteri cahaya serta benda panas",
      },
      {
        heading: "2. Efek Fotolistrik (Albert Einstein)",
        body:
          "Efek fotolistrik terjadi ketika cahaya berfrekuensi cukup tinggi menyinari permukaan logam sehingga melepaskan elektron (fotoelektron). Fakta uniknya: apakah elektron lepas atau tidak bergantung pada FREKUENSI cahaya (minimal ≥ frekuensi ambang f₀), bukan sekadar terangnya intensitas!\n\nPersamaan Einstein:\nEk maks = h·f − W₀ = h·f − h·f₀\n\nIntensitas cahaya menentukan JUMLAH elektron yang lepas (arus foto), sedangkan frekuensi menentukan ENERGI KINETIK tiap elektron. Prinsip ini menjadi dasar panel surya, sensor kamera, dan pintu otomatis!",
        highlights: [
          "Persamaan: Ek = hf − W₀ (W₀ = Fungsi Kerja)",
          "Harus Memenuhi f ≥ f₀ agar Elektron Lepas",
          "Aplikasi: Panel Surya & Sensor Cahaya Digital",
        ],
        imageCaption: "Foton berenergi cukup melepaskan elektron dari kisi logam pada efek fotolistrik",
      },
      {
        heading: "3. Efek Compton, Dualisme & Sinar-X",
        body:
          "• Efek Compton: Ketika foton sinar-X menumbuk elektron diam, panjang gelombang foton terhambur menjadi lebih besar (Δλ = [h / mₑc](1 − cos θ)). Ini membuktikan foton memiliki momentum seperti partikel (p = h/λ).\n• Hipotesis de Broglie: Partikel bermassa yang bergerak pun memiliki sifat gelombang: λ = h / (m·v). Prinsip inilah yang memungkinkan mikroskop elektron melihat virus jauh lebih tajam daripada mikroskop cahaya.\n• Sinar-X: Dihasilkan ketika elektron berkecepatan tinggi (dipercepat beda potensial V) menumbuk target logam: λ min = (h·c) / (e·V).",
        highlights: [
          "Compton: Foton Membawa Momentum p = h/λ",
          "de Broglie: λ = h / (mv) → Mikroskop Elektron",
          "Sinar-X: λ min = hc / (eV)",
        ],
        imageCaption: "Dualisme gelombang-partikel berlaku baik bagi cahaya maupun partikel materi",
      },
    ],
    artCards: [
      {
        badge: "Kuantum",
        title: "Foton E = hf",
        detail: "Cahaya terpaket dalam kuantum energi diskret sebanding dengan frekuensinya.",
      },
      {
        badge: "Einstein",
        title: "Efek Fotolistrik",
        detail: "Ek = hf − W₀ — cahaya melepas elektron logam jika f ≥ f₀, dasar panel surya.",
      },
      {
        badge: "Dualisme",
        title: "Compton & de Broglie",
        detail: "Foton bermomentum (h/λ) dan partikel bermassa pun bersifat gelombang.",
      },
    ],
    keyConcepts: [
      { term: "Foton", definition: "Paket atau kuantum energi cahaya dengan besar E = h·f dan momentum p = h/λ." },
      { term: "Konstanta Planck (h)", definition: "Tetapan dasar mekanika kuantum bernilai sekitar 6,63 × 10⁻³⁴ J·s." },
      { term: "Efek Fotolistrik", definition: "Terlepasnya elektron dari permukaan logam ketika disinari foton berfrekuensi ≥ f₀." },
      { term: "Fungsi Kerja (W₀)", definition: "Energi minimum yang dibutuhkan untuk melepaskan satu elektron dari permukaan logam." },
      { term: "Efek Compton", definition: "Pergeseran panjang gelombang foton sinar-X setelah menumbuk elektron bebas." },
      { term: "Gelombang de Broglie", definition: "Sifat gelombang yang dimiliki partikel bergerak dengan λ = h/(m·v)." },
    ],
    workedExample:
      "Contoh Soal — Efek Fotolistrik:\nSuatu logam memiliki fungsi kerja W₀ = 2,2 eV. Permukaan logam disinari foton berenergi 3,5 eV. Berapa energi kinetik maksimum elektron yang lepas?\n• Ek maks = E_foton − W₀ = 3,5 − 2,2 = 1,3 eV.",
    reflectionQuestions: [
      "Mengapa lampu merah yang sangat terang tetap gagal melepas elektron pada logam tertentu, sedangkan lampu ungu redup justru berhasil?",
      "Bagaimana prinsip efek fotolistrik dimanfaatkan pada pembangkit listrik tenaga surya (PLTS)?",
      "Mengapa sifat gelombang de Broglie tidak tampak pada bola sepak yang ditendang?",
    ],
    practiceTask:
      "Buatlah ringkasan 1 halaman berjudul \"3 Bukti Dualisme Gelombang-Partikel\": jelaskan secara singkat Efek Fotolistrik, Efek Compton, dan Gelombang de Broglie beserta masing-masing 1 aplikasi teknologi modernnya.",
  },

  // =========================================================================
  // BAB 9 — Fisika Inti dan Radioaktivitas
  // =========================================================================
  {
    id: 'ba-fisika-xii-genap-bab9',
    subjectName: 'Fisika',
    chapterNumber: 9,
    chapterLabel: 'Bab 9 · Fisika Kelas XII (Genap)',
    title: 'Fisika Inti dan Radioaktivitas',
    bookField: 'Bab 9',
    bookGrade: 'XII',
    bookTheme: "Bab 9 · Struktur Inti, Peluruhan & Reaksi Nuklir",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Genap — Struktur inti atom, defek massa dan energi ikat inti, peluruhan radioaktif dan waktu paruh, serta reaksi fisi dan fusi nuklir beserta manfaat dan keselamatannya.",
    coverKey: 'fisika_xii_genap_bab9',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XII',
    learningObjectives: [
      "Mengidentifikasi struktur inti atom (proton, neutron, nomor atom Z, nomor massa A, isotop).",
      "Menghitung defek massa (Δm) serta energi ikat inti atom (E = Δm × 931,5 MeV).",
      "Membedakan sinar alfa, beta, gamma serta menghitung sisa zat pada peluruhan radioaktif dan waktu paruh (T½).",
      "Membedakan reaksi fisi dan fusi nuklir serta manfaat aman radioisotop di bidang medis, pertanian, dan energi.",
    ],
    summary:
      "Di pusat atom yang amat mungil, tersimpan energi raksasa yang menyalakan Matahari dan menerangi pembangkit listrik bersih! Di bab penutup Fisika kelas XII ini, kamu akan menyingkap struktur inti atom, energi ikat, peluruhan radioaktif (waktu paruh), serta reaksi fisi dan fusi nuklir beserta manfaatnya bagi kesehatan dan kemanusiaan.",
    sections: [
      {
        heading: "1. Struktur Inti Atom, Defek Massa & Energi Ikat",
        body:
          "Inti atom tersusun atas proton (bermuatan +) dan neutron (netral) yang secara bersama disebut nukleon, dinotasikan ᴬᴢX (Z = jumlah proton/nomor atom, A = jumlah proton + neutron/nomor massa, N = A − Z).\n\nUniknya, massa inti atom selalu sedikit lebih kecil daripada jumlah massa seluruh proton dan neutron penyusunnya! Selisih ini disebut defek massa (Δm) yang berubah menjadi energi ikat pengunci inti:\n• Δm = [Z·mₚ + (A−Z)·mₙ] − m_inti\n• E_ikat = Δm × 931,5 MeV  (jika Δm dalam satuan sma).",
        highlights: [
          "Notasi ᴬᴢX: Z = Proton · A−Z = Neutron",
          "Defek Massa Δm Berubah Menjadi Energi Ikat",
          "1 sma ≈ 931,5 MeV",
        ],
        imageCaption: "Proton dan neutron terikat amat kuat oleh gaya inti di pusat atom",
      },
      {
        heading: "2. Radioaktivitas, Sinar α, β, γ & Waktu Paruh",
        body:
          "Inti atom yang tidak stabil akan meluruh secara spontan memancarkan radiasi untuk mencapai kestabilan:\n• Sinar Alfa (α / ⁴₂He): Bermuatan +2, daya tembus lemah (tertahan selembar kertas), daya ionisasi paling kuat.\n• Sinar Beta (β / elektron cepat): Bermuatan −1, daya tembus sedang (tertahan pelat aluminium).\n• Sinar Gamma (γ): Gelombang EM tak bermuatan, daya tembus paling kuat (perlu timbal tebal/beton).\n\nBanyaknya zat radioaktif yang tersisa setelah waktu t dengan waktu paruh T½:\nN = N₀ · (½)^(t / T½).",
        highlights: [
          "Alfa (Kertas) · Beta (Aluminium) · Gamma (Timbal)",
          "Rumus Waktu Paruh: N = N₀ · (½)^(t/T½)",
          "Dipakai pada Penanggalan Karbon-14 Fosil & Arkeologi",
        ],
        imageCaption: "Peluruhan inti melepaskan energi dan berubah menuju susunan yang lebih stabil",
      },
      {
        heading: "3. Reaksi Fisi, Fusi & Manfaat Radioisotop",
        body:
          "• Reaksi Fisi: Pembelahan inti berat (misalnya Uranium-235) oleh neutron menjadi inti lebih ringan sambil melepaskan energi besar dan neutron baru (reaksi berantai terkendali di PLTN).\n• Reaksi Fusi: Penggabungan dua inti ringan (seperti isotop hidrogen) menjadi inti lebih berat (helium). Inilah sumber energi abadi Matahari dan bintang!\n\nManfaat damai teknologi nuklir:\n• Medis: Radioisotop I-131 (tiroid), Co-60 (terapi kanker), pencitraan diagnostik.\n• Pertanian: Pemuliaan bibit unggul tahan hama & pengawetan pangan.\n• Industri & Energi: Uji kebocoran pipa tanpa bongkar dan listrik rendah emisi karbon di PLTN.",
        highlights: [
          "Fisi: Pembelahan Inti Berat (PLTN)",
          "Fusi: Penggabungan Inti Ringan (Energi Matahari)",
          "Radioisotop untuk Medis, Pertanian & Arkeologi",
        ],
        imageCaption: "Teknologi nuklir damai dimanfaatkan untuk diagnosis medis, pertanian, dan energi bersih",
      },
    ],
    artCards: [
      {
        badge: "Energi Inti",
        title: "Defek Massa",
        detail: "Δm = [Zmₚ + Nmₙ] − m_inti, dengan energi ikat E = Δm × 931,5 MeV.",
      },
      {
        badge: "Peluruhan",
        title: "α, β, γ & Waktu Paruh",
        detail: "N = N₀(½)^(t/T½) memprediksi peluruhan isotop untuk penanggalan fosil hingga medis.",
      },
      {
        badge: "Aplikasi",
        title: "Fisi & Fusi Damai",
        detail: "Energi Matahari (fusi), PLTN terkendali (fisi), serta diagnosis dan terapi medis.",
      },
    ],
    keyConcepts: [
      { term: "Nukleon", definition: "Partikel penyusun inti atom yang terdiri atas proton dan neutron." },
      { term: "Isotop", definition: "Atom-atom dengan nomor atom (Z) sama tetapi nomor massa (A) berbeda." },
      { term: "Defek Massa (Δm)", definition: "Selisih antara jumlah massa nukleon bebas dengan massa inti atom sebenarnya." },
      { term: "Waktu Paruh (T½)", definition: "Lama waktu yang diperlukan agar separuh dari jumlah inti radioaktif semula meluruh." },
      { term: "Reaksi Fisi", definition: "Pembelahan inti atom berat menjadi inti lebih ringan disertai pelepasan energi." },
      { term: "Reaksi Fusi", definition: "Penggabungan dua inti atom ringan menjadi inti lebih berat seperti pada Matahari." },
    ],
    workedExample:
      "Contoh Soal — Waktu Paruh:\nSuatu zat radioaktif memiliki massa awal N₀ = 160 gram dan waktu paruh T½ = 4 hari. Berapa massa zat yang tersisa setelah 12 hari?\n• Jumlah periode n = t / T½ = 12 / 4 = 3.\n• N = 160 × (½)³ = 160 × 1/8 = 20 gram.",
    reflectionQuestions: [
      "Mengapa reaksi fusi menghasilkan energi jauh lebih bersih dan melimpah dibanding fisi?",
      "Bagaimana sifat sinar gamma membuatnya sekaligus berguna untuk terapi kanker namun berbahaya jika tidak terproteksi?",
      "Bagaimana cara kerja penanggalan karbon-14 membantu ilmuwan menentukan usia fosil atau benda purbakala?",
    ],
    practiceTask:
      "Pilih satu pemanfaatan damai teknologi nuklir/radioisotop di bidang kesehatan, pertanian, atau arkeologi. Susun ringkasan 1 halaman berisi nama isotop yang dipakai, cara kerjanya secara sederhana, manfaat bagi masyarakat, serta prinsip keselamatannya.",
  },
];
