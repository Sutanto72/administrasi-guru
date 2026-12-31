import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Fisika Kelas XI Semester Ganjil
 * Mata Pelajaran: Fisika
 * Kelas XI · Fase F · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Vektor
 * - Bab 2: Kinematika
 * - Bab 3: Dinamika Gerak Partikel
 * - Bab 4: Fluida
 */
export const FISIKA_KELAS_XI_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Vektor
  // =========================================================================
  {
    id: 'ba-fisika-xi-ganjil-bab1',
    subjectName: 'Fisika',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Fisika Kelas XI (Ganjil)',
    title: 'Vektor',
    bookField: 'Bab 1',
    bookGrade: 'XI',
    bookTheme: 'Bab 1 · Notasi, Penguraian & Operasi Vektor',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Lambang dan notasi vektor, penguraian komponen dengan trigonometri, serta penjumlahan, pengurangan, dot product, dan cross product secara grafis maupun analitis.',
    coverKey: 'fisika_xi_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XI',
    learningObjectives: [
      'Membedakan besaran skalar dan vektor serta menuliskan lambang, notasi, dan arah vektor dengan tepat.',
      'Menguraikan sebuah vektor menjadi komponen sumbu-x dan sumbu-y menggunakan fungsi trigonometri (cos dan sin).',
      'Menghitung resultan penjumlahan dan pengurangan vektor secara grafis (segitiga, jajargenjang, poligon) maupun analitis.',
      'Menerapkan operasi perkalian titik (dot product) dan perkalian silang (cross product) dalam konteks fisika.',
    ],
    summary:
      'Saat pesawat mendarat menembus angin samping atau kapal menyeberangi sungai berarus deras, hanya mengetahui kelajuan saja tidak cukup—arah menentukan segalanya! Inilah alasan fisika menggunakan vektor: besaran yang memadukan nilai (besar) dan arah secara presisi.',
    sections: [
      {
        heading: '1. Lambang, Notasi, dan Representasi Vektor',
        body:
          'Besaran fisika terbagi dua: skalar (hanya memiliki nilai, seperti massa, waktu, suhu) dan vektor (memiliki nilai dan arah, seperti perpindahan, kecepatan, percepatan, gaya, dan momentum).\n\nSecara grafis, vektor digambarkan sebagai anak panah:\n• Pangkal panah menunjukkan titik tangkap vektor.\n• Panjang anak panah sebanding dengan besar vektor (|A| atau A).\n• Ujung anak panah menunjukkan arah vektor.\n\nDalam penulisan notasi, vektor ditulis dengan huruf tebal (F), tanda panah di atas huruf (F⃗), atau dalam vektor satuan Kartesius: A⃗ = Aₓ î + Aᵧ ĵ + A_z k̂.',
        highlights: [
          'Skalar: Hanya Nilai · Vektor: Nilai + Arah',
          'Notasi: F⃗ atau F = Fₓ î + Fᵧ ĵ',
          'Panjang Panah = Besar Vektor |A⃗|',
        ],
        imageCaption: 'Anak panah pada bidang koordinat memvisualisasikan besar dan arah vektor secara presisi',
      },
      {
        heading: '2. Penguraian Komponen Vektor dengan Trigonometri',
        body:
          'Setiap vektor pada bidang datar yang membentuk sudut θ terhadap sumbu-x positif dapat diuraikan menjadi dua komponen tegak lurus:\n\n• Komponen mendatar: Aₓ = A · cos θ\n• Komponen vertikal: Aᵧ = A · sin θ\n\nSebaliknya, jika kedua komponen diketahui, besar dan arah vektor dapat disusun kembali menggunakan teorema Pythagoras dan tangen:\n\n• Besar vektor: A = √(Aₓ² + Aᵧ²)\n• Arah sudut: tan θ = Aᵧ / Aₓ\n\nPerhatikan tanda positif/negatif sesuai kuadran tempat vektor berada agar arah resultan tidak keliru.',
        highlights: [
          'Aₓ = A cos θ · Aᵧ = A sin θ',
          'Besar: A = √(Aₓ² + Aᵧ²)',
          'Arah: tan θ = Aᵧ / Aₓ (perhatikan kuadran)',
        ],
        imageCaption: 'Penguraian vektor ke sumbu-x dan sumbu-y memudahkan perhitungan gaya atau gerak miring',
      },
      {
        heading: '3. Penjumlahan & Pengurangan Vektor (Grafis dan Analitis)',
        body:
          'Menjumlahkan vektor berbeda dengan penjumlahan biasa karena arah ikut berpengaruh.\n\nMetode Grafis:\n• Segitiga & Poligon: menyambung pangkal vektor berikutnya ke ujung vektor sebelumnya; resultan ditarik dari pangkal awal ke ujung akhir.\n• Jajargenjang: menyatukan pangkal kedua vektor; resultan adalah diagonal dari pangkal bersama.\n\nMetode Analitis:\n• Rumus kosinus (dua vektor berapit sudut θ):\n  R = √(A² + B² + 2AB cos θ)\n• Selisih vektor (A⃗ − B⃗ = A⃗ + (−B⃗)):\n  S = √(A² + B² − 2AB cos θ)\n• Banyak vektor: jumlahkan tiap komponen, Rₓ = ΣAₓ dan Rᵧ = ΣAᵧ, lalu R = √(Rₓ² + Rᵧ²).',
        highlights: [
          'Grafis: Segitiga, Jajargenjang & Poligon',
          'Resultan: R = √(A² + B² + 2AB cos θ)',
          'Analitis Umum: R = √((ΣAₓ)² + (ΣAᵧ)²)',
        ],
        imageCaption: 'Metode jajargenjang memperlihatkan diagonal utama sebagai resultan dua vektor',
      },
      {
        heading: '4. Perkalian Titik (Dot Product) & Perkalian Silang (Cross Product)',
        body:
          'Fisika memanfaatkan dua jenis perkalian antarvektor:\n\n1) Perkalian Titik (Dot Product) — menghasilkan BESARAN SKALAR:\n• A⃗ · B⃗ = |A||B| cos θ = AₓBₓ + AᵧBᵧ + A_zB_z\n• Contoh fisika: Usaha W = F⃗ · s⃗. Jika gaya tegak lurus perpindahan (θ = 90°), usaha bernilai nol.\n\n2) Perkalian Silang (Cross Product) — menghasilkan BESARAN VEKTOR yang tegak lurus bidang A dan B (mengikuti aturan tangan kanan):\n• |A⃗ × B⃗| = |A||B| sin θ\n• Sifat antikomutatif: A⃗ × B⃗ = −(B⃗ × A⃗)\n• Contoh fisika: Momen gaya (torsi) τ⃗ = r⃗ × F⃗ dan gaya Lorentz F⃗ = q(v⃗ × B⃗).',
        highlights: [
          'Dot (A⃗ · B⃗ = AB cos θ) → Hasil Skalar',
          'Cross (|A⃗ × B⃗| = AB sin θ) → Hasil Vektor',
          'Contoh: Usaha (dot) & Torsi / Lorentz (cross)',
        ],
        imageCaption: 'Aturan tangan kanan menentukan arah vektor hasil perkalian silang secara konsisten',
      },
    ],
    artCards: [
      {
        badge: 'Dasar',
        title: 'Penguraian Komponen',
        detail: 'Ubah vektor miring menjadi Aₓ = A cos θ dan Aᵧ = A sin θ untuk memudahkan hitungan.',
      },
      {
        badge: 'Resultan',
        title: 'Grafis & Analitis',
        detail: 'Gunakan poligon/jajargenjang secara visual dan R = √(A² + B² + 2AB cos θ) secara hitung.',
      },
      {
        badge: 'Perkalian',
        title: 'Dot vs Cross Product',
        detail: 'Dot menghasilkan skalar (misal usaha W = F·s), cross menghasilkan vektor (torsi τ = r × F).',
      },
    ],
    keyConcepts: [
      { term: 'Vektor', definition: 'Besaran fisika yang memiliki besar (nilai) sekaligus arah.' },
      { term: 'Vektor Satuan (î, ĵ, k̂)', definition: 'Vektor bernilai 1 yang menunjuk tepat ke arah sumbu x, y, dan z positif.' },
      { term: 'Resultan Vektor', definition: 'Satu vektor tunggal yang mewakili hasil penjumlahan dua atau lebih vektor.' },
      { term: 'Dot Product', definition: 'Perkalian titik dua vektor yang menghasilkan nilai skalar A·B cos θ.' },
      { term: 'Cross Product', definition: 'Perkalian silang dua vektor yang menghasilkan vektor baru tegak lurus bidang dengan besar AB sin θ.' },
      { term: 'Aturan Tangan Kanan', definition: 'Kaidah penentuan arah vektor hasil perkalian silang menggunakan lengkungan jari tangan kanan.' },
    ],
    workedExample:
      'Contoh Soal — Gaya Tarik Koper di Bandara:\nRaka menarik koper dengan gaya F = 50 N membentuk sudut 37° terhadap lantai mendatar (cos 37° = 0,8; sin 37° = 0,6). Berapa komponen mendatar dan vertikalnya?\n• Fₓ = F cos 37° = 50 × 0,8 = 40 N (menarik koper maju).\n• Fᵧ = F sin 37° = 50 × 0,6 = 30 N (sedikit mengangkat koper dari lantai).\n\nCek perkalian titik jika koper berpindah s = 10 m ke arah mendatar:\n• W = Fₓ · s = 40 × 10 = 400 Joule (hanya komponen searah perpindahan yang melakukan usaha).',
    reflectionQuestions: [
      'Mengapa perpindahan termasuk besaran vektor sedangkan jarak tempuh termasuk besaran skalar?',
      'Kapan dua vektor dengan besar masing-masing 6 N dan 8 N menghasilkan resultan terbesar dan terkecil?',
      'Mengapa hasil perkalian silang A⃗ × B⃗ tidak sama dengan B⃗ × A⃗?',
    ],
    practiceTask:
      'Ambil kertas berpetak, gambar dua vektor gaya F₁ = 4 cm ke timur dan F₂ = 3 cm membentuk sudut 60° terhadap F₁. Tentukan besar resultannya dengan metode jajargenjang (ukur penggaris), lalu bandingkan dengan hasil rumus kosinus R = √(F₁² + F₂² + 2F₁F₂ cos 60°).',
  },

  // =========================================================================
  // BAB 2 — Kinematika
  // =========================================================================
  {
    id: 'ba-fisika-xi-ganjil-bab2',
    subjectName: 'Fisika',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Fisika Kelas XI (Ganjil)',
    title: 'Kinematika',
    bookField: 'Bab 2',
    bookGrade: 'XI',
    bookTheme: 'Bab 2 · GLB, GLBB, Vertikal, Parabola & Melingkar',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Analisis gerak tanpa meninjau penyebabnya: kerangka acuan, posisi, jarak-perpindahan, kecepatan-kelajuan, GLB, GLBB, gerak vertikal, gerak parabola, dan gerak melingkar beraturan.',
    coverKey: 'fisika_xi_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XI',
    learningObjectives: [
      'Menjelaskan pengertian kerangka acuan serta membedakan jarak dengan perpindahan dan kelajuan dengan kecepatan.',
      'Menganalisis grafik dan persamaan Gerak Lurus Beraturan (GLB) serta Gerak Lurus Berubah Beraturan (GLBB).',
      'Menyelesaikan masalah gerak vertikal (jatuh bebas, vertikal ke atas/bawah) dan gerak parabola dua dimensi.',
      'Menghitung besaran fisis pada gerak melingkar beraturan (kecepatan sudut, periode, frekuensi, dan percepatan sentripetal).',
    ],
    summary:
      'Tendangan melengkung bola sepak, tetesan air mancur, hingga satelit yang mengitari Bumi—semuanya dapat diprediksi lintasannya dengan tepat menggunakan kinematika! Pada bab ini kita mempelajari "bagaimana benda bergerak" sebelum kelak mengkaji "mengapa benda bergerak".',
    sections: [
      {
        heading: '1. Kerangka Acuan, Posisi, Jarak & Perpindahan',
        body:
          'Suatu benda dikatakan bergerak apabila posisinya berubah terhadap titik acuan tertentu. Kerangka acuan sangat penting: penumpang yang duduk di dalam bus sedang diam terhadap sopir, tetapi bergerak terhadap pohon di tepi jalan.\n\n• Jarak (s): panjang seluruh lintasan yang ditempuh (besaran skalar).\n• Perpindahan (Δx⃗): perubahan posisi dari titik awal ke titik akhir (besaran vektor).\n• Kelajuan rata-rata = jarak total / selang waktu.\n• Kecepatan rata-rata = perpindahan / selang waktu (v⃗ = Δr⃗ / Δt).\n• Percepatan (a⃗) = perubahan kecepatan tiap satuan waktu (a⃗ = Δv⃗ / Δt).',
        highlights: [
          'Gerak Bersifat Relatif Terhadap Acuan',
          'Jarak (Skalar) ≠ Perpindahan (Vektor)',
          'Percepatan a = Δv / Δt (m/s²)',
        ],
        imageCaption: 'Jejak lintasan bola menunjukkan perbedaan antara jarak tempuh dan perpindahan lurusnya',
      },
      {
        heading: '2. GLB, GLBB & Gerak Vertikal',
        body:
          'Gerak Lurus Beraturan (GLB) terjadi saat kecepatan konstan (a = 0):\n• x = x₀ + v · t\n\nGerak Lurus Berubah Beraturan (GLBB) memiliki percepatan konstan:\n• vₜ = v₀ + a · t\n• x = v₀t + ½ a · t²\n• vₜ² = v₀² + 2a · x\n\nGerak Vertikal adalah GLBB pada arah sumbu-y dengan percepatan gravitasi g ≈ 9,8 atau 10 m/s²:\n• Jatuh bebas (v₀ = 0): vₜ = g·t dan h = ½ g·t².\n• Vertikal ke atas: gerak diperlambat (−g); di titik puncak vₜ = 0 dan h_maks = v₀² / (2g).',
        highlights: [
          'GLB: Kecepatan Tetap (x = x₀ + vt)',
          'GLBB: Percepatan Tetap (3 Persamaan Utama)',
          'Gerak Vertikal: Gunakan g ≈ 9,8 / 10 m/s²',
        ],
        imageCaption: 'Tetesan stroboskopik memperjelas jarak yang semakin renggang saat benda dipercepat gravitasi',
      },
      {
        heading: '3. Gerak Parabola (Gerak Dua Dimensi)',
        body:
          'Gerak parabola adalah perpaduan dua gerak saling bebas:\n• Sumbu-x (mendatar): GLB dengan kecepatan konstan vₓ = v₀ cos θ.\n• Sumbu-y (vertikal): GLBB dengan gravitasi −g, sehingga vᵧ = v₀ sin θ − g·t.\n\nRumus penting gerak parabola dari permukaan tanah (mengabaikan gesekan udara):\n• Tinggi maksimum: h_maks = (v₀² sin² θ) / (2g)\n• Waktu total di udara: t_total = (2 v₀ sin θ) / g\n• Jangkauan mendatar maksimum: X_maks = (v₀² sin 2θ) / g\n\nSudut elevasi θ = 45° menghasilkan jangkauan mendatar paling jauh (sin 90° = 1).',
        highlights: [
          'X = GLB (v₀ cos θ) · Y = GLBB (−g)',
          'Di Puncak Lintasan: vᵧ = 0, tetapi vₓ ≠ 0',
          'Jangkauan Maksimum Tercapai di θ = 45°',
        ],
        imageCaption: 'Lintasan parabola terbentuk dari kombinasi gerak lurus beraturan dan gerak dipercepat gravitasi',
      },
      {
        heading: '4. Gerak Melingkar Beraturan (GMB)',
        body:
          'Pada GMB, besar kelajuan linear (v) tetap, tetapi arah kecepatan terus berubah setiap saat karena adanya percepatan sentripetal yang selalu mengarah ke pusat lingkaran.\n\nBesaran utama GMB:\n• Periode (T = t/n) dan frekuensi (f = n/t), dengan T = 1/f.\n• Kecepatan sudut: ω = 2πf = 2π / T (rad/s).\n• Hubungan linear & sudut: v = ω · R.\n• Percepatan sentripetal: a_s = v² / R = ω² · R.\n\nContoh nyata GMB: jarum jam, roda sepeda berputar stabil, kincir angin, dan orbit satelit komunikasi.',
        highlights: [
          'v = ω·R · ω = 2πf = 2π/T',
          'Percepatan Sentripetal: a_s = v²/R (ke pusat)',
          'Kelajuan Tetap, Arah Kecepatan Berubah',
        ],
        imageCaption: 'Pada lintasan melingkar beraturan, vektor kecepatan selalu menyinggung orbit sedangkan a_s menuju pusat',
      },
    ],
    artCards: [
      {
        badge: '1 Dimensi',
        title: 'GLB & GLBB',
        detail: 'GLB tanpa percepatan (x = vt); GLBB dengan percepatan tetap (v = v₀ + at, x = v₀t + ½at²).',
      },
      {
        badge: '2 Dimensi',
        title: 'Gerak Parabola',
        detail: 'Gabungan GLB sumbu-x dan GLBB sumbu-y; jangkauan maksimum dicapai pada sudut elevasi 45°.',
      },
      {
        badge: 'Orbit',
        title: 'Gerak Melingkar',
        detail: 'Benda memiliki v = ωR dan percepatan sentripetal a_s = v²/R menuju pusat lintasan.',
      },
    ],
    keyConcepts: [
      { term: 'Kerangka Acuan', definition: 'Titik atau sistem koordinat tempat pengamat mengukur posisi dan gerak suatu benda.' },
      { term: 'Perpindahan', definition: 'Vektor garis lurus dari posisi awal menuju posisi akhir benda.' },
      { term: 'GLBB', definition: 'Gerak lurus dengan percepatan konstan sehingga kecepatan berubah teratur setiap detik.' },
      { term: 'Jatuh Bebas', definition: 'Gerak vertikal ke bawah tanpa kecepatan awal yang hanya dipengaruhi gravitasi.' },
      { term: 'Sudut Elevasi', definition: 'Sudut awal pelemparan benda terhadap garis horizontal pada gerak parabola.' },
      { term: 'Percepatan Sentripetal', definition: 'Percepatan menuju pusat lingkaran yang bertugas membelokkan arah kecepatan benda.' },
    ],
    workedExample:
      'Contoh Soal — Tendangan Parabola:\nSeorang pemain sepak bola menendang bola dengan kecepatan awal v₀ = 20 m/s pada sudut elevasi 30° (sin 30° = 0,5; sin 60° ≈ 0,87; g = 10 m/s²).\n• Tinggi maksimum: h_maks = (20² × 0,5²) / (2 × 10) = (400 × 0,25) / 20 = 5 m.\n• Waktu di udara: t_total = (2 × 20 × 0,5) / 10 = 2 detik.\n• Jangkauan mendatar: X_maks = (20² × sin 60°) / 10 ≈ (400 × 0,87) / 10 = 34,8 m.',
    reflectionQuestions: [
      'Apakah sebuah benda yang memiliki kelajuan tetap mungkin mengalami percepatan? Jelaskan contohnya!',
      'Mengapa pada titik puncak lintasan parabola kecepatan total bola tidak sama dengan nol?',
      'Bagaimana cara membandingkan jarak lemparan pada sudut 30° dan 60° jika kecepatan awalnya sama?',
    ],
    practiceTask:
      'Rekam video singkat lemparan bola kertas atau bola tenis dari samping menggunakan ponsel. Amati bingkai foto tiap sepersekian detik, lalu gambar sketsa lintasan parabolanya dan tandai letak titik puncak, arah vektor kecepatan vₓ, serta arah percepatan gravitasi g.',
  },

  // =========================================================================
  // BAB 3 — Dinamika Gerak Partikel
  // =========================================================================
  {
    id: 'ba-fisika-xi-ganjil-bab3',
    subjectName: 'Fisika',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Fisika Kelas XI (Ganjil)',
    title: 'Dinamika Gerak Partikel',
    bookField: 'Bab 3',
    bookGrade: 'XI',
    bookTheme: 'Bab 3 · Hukum Newton, Momentum, Tumbukan & Rotasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Penyebab gerak melalui Hukum I, II, dan III Newton, gaya berat-normal-gesek, momentum dan impuls, kekekalan momentum pada tumbukan, serta pengantar momen gaya dan momen inersia.',
    coverKey: 'fisika_xi_ganjil_bab3',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XI',
    learningObjectives: [
      'Menerapkan Hukum I, II, dan III Newton untuk menganalisis sistem benda dengan diagram benda bebas.',
      'Menghitung gaya berat (w), gaya normal (N), serta gaya gesek statis dan kinetis pada bidang datar maupun miring.',
      'Menjelaskan konsep impuls, momentum, dan hukum kekekalan momentum pada berbagai jenis tumbukan.',
      'Memahami konsep dasar gerak rotasi berupa momen gaya (torsi) dan momen inersia.',
    ],
    summary:
      'Mengapa kita terdorong ke depan saat bus direm mendadak? Bagaimana sabuk pengaman dan bumper mobil menyelamatkan nyawa? Semua dijawab oleh dinamika: ilmu tentang gaya, tumbukan, serta tenaga putar yang menggerakkan mesin dan roda kehidupan kita.',
    sections: [
      {
        heading: '1. Hukum I, II, dan III Newton',
        body:
          'Sir Isaac Newton merangkum tiga hukum dasar penyebab gerak:\n\n• Hukum I (Kelembaman/Inersia): Jika ΣF = 0, benda diam tetap diam dan benda bergerak lurus beraturan akan terus bergerak dengan kecepatan tetap.\n• Hukum II: Percepatan sebanding dengan resultan gaya dan berbanding terbalik dengan massa: ΣF = m · a.\n• Hukum III (Aksi–Reaksi): Setiap gaya aksi menimbulkan gaya reaksi yang sama besar, berlawanan arah, dan bekerja pada dua benda berbeda (F_aksi = −F_reaksi).\n\nLangkah ampuh menyelesaikan soal Newton: gambar diagram benda bebas (FBD) untuk memetakan semua gaya sebelum menulis ΣF = m·a.',
        highlights: [
          'Hukum I: ΣF = 0 (Inersia)',
          'Hukum II: ΣF = m · a',
          'Hukum III: F_aksi = −F_reaksi (2 benda berbeda)',
        ],
        imageCaption: 'Hukum aksi-reaksi dan kelembaman bekerja serentak pada tabrakan bola Newton',
      },
      {
        heading: '2. Gaya Berat, Gaya Normal & Gaya Gesek',
        body:
          'Tiga gaya kontak dan gravitasi yang paling sering muncul:\n\n• Gaya Berat (w = m · g): selalu berarah tegak lurus ke pusat Bumi.\n• Gaya Normal (N): gaya tekan tegak lurus dari permukaan bidang terhadap benda (pada bidang datar tanpa gaya miring: N = w; pada bidang miring sudut θ: N = mg cos θ).\n• Gaya Gesek (f): melawan kecenderungan gerak relatif dua permukaan.\n  - Gesek statis maks: f_s,maks = μ_s · N (menahan benda agar belum bergerak).\n  - Gesek kinetis: f_k = μ_k · N (bekerja saat benda sudah meluncur).\n\nUmumnya μ_s > μ_k, sehingga mendorong lemari diam terasa lebih berat dibanding menjaganya tetap meluncur.',
        highlights: [
          'Berat: w = m·g (ke bawah)',
          'Normal: N ⊥ Bidang Sentuh',
          'Gesek Statis (μ_s N) > Gesek Kinetis (μ_k N)',
        ],
        imageCaption: 'Gaya normal dan gesek menjaga keseimbangan sekaligus mengontrol perlambatan gerak',
      },
      {
        heading: '3. Momentum, Impuls & Tumbukan',
        body:
          'Momentum (p⃗) mengukur "kesulitan menghentikan benda bergerak": p = m · v (kg·m/s). Impuls (I⃗) adalah gaya yang bekerja selama selang waktu singkat: I = F · Δt = Δp = m(vₜ − v₀).\n\nPada sistem terisolasi tanpa gaya luar, berlaku Hukum Kekekalan Momentum:\nm₁v₁ + m₂v₂ = m₁v₁\' + m₂v₂\'\n\nJenis tumbukan dibedakan oleh koefisien restitusi e = −(v₂\' − v₁\') / (v₂ − v₁):\n• Lenting sempurna (e = 1): energi kinetik kekal.\n• Lenting sebagian (0 < e < 1): sebagian energi berubah jadi panas/bunyi.\n• Tidak lenting sama sekali (e = 0): benda menyatu (v₁\' = v₂\').',
        highlights: [
          'Impuls = Perubahan Momentum (F·Δt = Δp)',
          'Kekekalan Momentum: Σp_awal = Σp_akhir',
          'Restitusi: e = 1 (sempurna) s.d. e = 0 (menyatu)',
        ],
        imageCaption: 'Perpindahan impuls pada ayunan bola baja memperlihatkan kekekalan momentum secara nyata',
      },
      {
        heading: '4. Pengantar Gerak Rotasi: Torsi & Momen Inersia',
        body:
          'Jika gaya mendorong benda bergerak lurus, maka momen gaya atau torsi (τ) menyebabkan benda berputar terhadap poros:\n• τ = r · F · sin θ  (satuan: N·m)\ndengan r adalah lengan gaya (jarak tegak lurus ke poros putar). Itulah sebabnya gagang pintu dipasang di ujung jauh dari engsel!\n\nPadanan massa dalam gerak rotasi adalah momen inersia (I), yaitu ukuran kelembaman benda terhadap putaran (tergantung massa dan sebaran jaraknya dari poros): I = Σ m·r² (kg·m²).\nHubungan dinamika rotasi mengikuti Hukum II Newton versi putar: Στ = I · α (α = percepatan sudut).',
        highlights: [
          'Torsi: τ = r·F sin θ (penggerak rotasi)',
          'Momen Inersia: I = Σ m·r² (hambatan putar)',
          'Hukum II Rotasi: Στ = I · α',
        ],
        imageCaption: 'Roda gila berputar membutuhkan torsi untuk mengubah kecepatan sudutnya sesuai momen inersia',
      },
    ],
    artCards: [
      {
        badge: 'Gaya',
        title: 'Tiga Hukum Newton',
        detail: 'Memadukan prinsip inersia (ΣF = 0), percepatan (ΣF = ma), dan pasangan aksi-reaksi.',
      },
      {
        badge: 'Tumbukan',
        title: 'Impuls & Momentum',
        detail: 'F·Δt = Δp menjelaskan peran airbag & helm, sementara Σp awal = Σp akhir pada tumbukan.',
      },
      {
        badge: 'Rotasi',
        title: 'Torsi & Inersia',
        detail: 'Torsi (τ = rF sin θ) memutar benda melawan kelembaman putarnya (momen inersia I).',
      },
    ],
    keyConcepts: [
      { term: 'Inersia', definition: 'Kecenderungan benda mempertahankan keadaan diam atau gerak lurus beraturannya.' },
      { term: 'Gaya Normal (N)', definition: 'Gaya reaksi permukaan bidang yang selalu tegak lurus terhadap bidang kontak.' },
      { term: 'Momentum (p)', definition: 'Hasil kali massa dan kecepatan benda yang menyatakan ukuran kuantitas geraknya.' },
      { term: 'Impuls (I)', definition: 'Hasil kali gaya dan selang waktu kontak yang sama dengan perubahan momentum.' },
      { term: 'Momen Gaya (Torsi)', definition: 'Besaran efektivitas gaya dalam memutar benda terhadap suatu sumbu poros.' },
      { term: 'Momen Inersia (I)', definition: 'Ukuran kelembaman benda terhadap perubahan kecepatan sudut rotasinya.' },
    ],
    workedExample:
      'Contoh Soal — Tumbukan Tidak Lenting Sama Sekali:\nBola A bermassa 2 kg melaju 6 m/s ke kanan menumbuk bola B bermassa 1 kg yang diam. Setelah bertumbukan keduanya menempel bersama. Berapa kecepatan gabungannya?\n• Hukum Kekekalan Momentum: m₁v₁ + m₂v₂ = (m₁ + m₂)v\'\n• (2 × 6) + (1 × 0) = (2 + 1) × v\'\n• 12 = 3 v\' → v\' = 4 m/s ke kanan.',
    reflectionQuestions: [
      'Mengapa helm dan bumper mobil dirancang sedikit melunak/remuk saat terjadi benturan?',
      'Mengapa membuka pintu dengan mendorong dekat engsel terasa jauh lebih berat daripada dekat gagang?',
      'Mengapa gaya aksi dan reaksi pada Hukum III Newton tidak pernah saling meniadakan?',
    ],
    practiceTask:
      'Lakukan percobaan sederhana di rumah: dorong sebuah buku tebal di atas meja licin lalu di atas handuk menggunakan satu jari. Catat perbedaan usaha yang dirasakan, gambarkan diagram gaya bebasnya (w, N, F, f_gesek), dan jelaskan pengaruh koefisien gesek permukaan.',
  },

  // =========================================================================
  // BAB 4 — Fluida
  // =========================================================================
  {
    id: 'ba-fisika-xi-ganjil-bab4',
    subjectName: 'Fisika',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · Fisika Kelas XI (Ganjil)',
    title: 'Fluida',
    bookField: 'Bab 4',
    bookGrade: 'XI',
    bookTheme: 'Bab 4 · Hidrostatis, Archimedes, Kontinuitas & Bernoulli',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Fluida statis (tekanan hidrostatis, Pascal, Archimedes, tegangan permukaan, viskositas) serta fluida dinamis (fluida ideal, asas kontinuitas, dan asas Bernoulli beserta penerapannya).',
    coverKey: 'fisika_xi_ganjil_bab4',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XI',
    learningObjectives: [
      'Menghitung tekanan hidrostatis dan menerapkan Hukum Pascal pada dongkrak atau rem hidrolik.',
      'Menganalisis gaya apung Archimedes untuk menjelaskan peristiwa terapung, melayang, dan tenggelam.',
      'Menjelaskan gejala tegangan permukaan, kapilaritas, dan viskositas pada zat cair.',
      'Menerapkan persamaan kontinuitas dan asas Bernoulli pada aliran pipa, Venturi, gaya angkat pesawat, dan tangki bocor.',
    ],
    summary:
      'Bagaimana kapal baja ribuan ton bisa mengapung megah di samudra, dongkrak hidrolik mengangkat mobil hanya dengan dorongan ringan, dan pesawat terbang melayang di udara? Rahasianya tersimpan dalam fisika fluida—ilmu tentang zat cair dan gas yang diam maupun mengalir.',
    sections: [
      {
        heading: '1. Tekanan Hidrostatis & Hukum Pascal',
        body:
          'Fluida adalah zat yang dapat mengalir (zat cair dan gas). Tekanan di dalam zat cair diam pada kedalaman h dari permukaan dirumuskan sebagai tekanan hidrostatis:\n\n• P_h = ρ · g · h\n• Tekanan mutlak: P = P₀ + ρ · g · h (P₀ ≈ 1 atm = 1,01 × 10⁵ Pa).\n\nHukum Pascal menyatakan: tekanan yang diberikan pada fluida dalam ruang tertutup akan diteruskan sama besar ke segala arah.\n• F₁ / A₁ = F₂ / A₂\n\nPrinsip ini memungkinkan gaya kecil F₁ pada penampang kecil A₁ menghasilkan gaya angkat sangat besar F₂ pada penampang luas A₂ (dongkrak hidrolik, rem cakram, dan ekskavator).',
        highlights: [
          'Hidrostatis: P_h = ρ·g·h (makin dalam makin besar)',
          'Hukum Pascal: F₁/A₁ = F₂/A₂',
          'Aplikasi: Dongkrak Hidrolik & Sistem Rem',
        ],
        imageCaption: 'Tekanan fluida yang diteruskan merata menjadi dasar teknologi pengangkat hidrolik modern',
      },
      {
        heading: '2. Prinsip Archimedes & Sifat Permukaan Fluida',
        body:
          'Benda yang dicelupkan sebagian atau seluruhnya ke dalam fluida mengalami gaya ke atas (gaya apung) sebesar berat fluida yang dipindahkan:\n\n• F_A = ρ_f · g · V_celup\n\nTiga kondisi benda:\n• Terapung (ρ_benda < ρ_fluida) · Melayang (ρ_benda = ρ_fluida) · Tenggelam (ρ_benda > ρ_fluida).\n\nGejala khusus fluida statis lainnya:\n• Tegangan Permukaan (γ = F/L): lapisan tipis elastis di permukaan air sehingga serangga air bisa berjalan di atasnya.\n• Viskositas (η): ukuran kekentalan fluida yang menimbulkan hambatan gerak (oli kental memiliki η besar dibanding air).',
        highlights: [
          'Gaya Apung: F_A = ρ_f · g · V_celup',
          'Terapung, Melayang & Tenggelam',
          'Tegangan Permukaan (γ) & Viskositas (η)',
        ],
        imageCaption: 'Keseimbangan antara gaya berat dan gaya apung memungkinkan benda melayang stabil dalam fluida',
      },
      {
        heading: '3. Fluida Ideal & Asas Kontinuitas',
        body:
          'Untuk mempermudah analisis aliran, digunakan model fluida ideal: tidak termampatkan (massa jenis konstan), tidak kental (tanpa gesekan), aliran lunak (tunak/laminar), dan tidak berputar (irotasional).\n\nPada pipa tertutup tanpa kebocoran, debit aliran (Q = V/t) selalu konstan di setiap penampang:\n\n• A₁ · v₁ = A₂ · v₂\n\nArtinya, ketika pipa menyempit (luas A kecil), laju aliran fluida (v) justru meningkat cepat—seperti saat kita menekan ujung selang air agar semprotan memancar lebih jauh.',
        highlights: [
          'Model Ideal: Tunak, Tak Kental & Tak Termampatkan',
          'Asas Kontinuitas: Q = A₁v₁ = A₂v₂',
          'Pipa Sempit → Aliran Semakin Cepat',
        ],
        imageCaption: 'Garis arus merapat dan laju air meningkat saat melewati bagian sempit tabung Venturi',
      },
      {
        heading: '4. Asas Bernoulli & Penerapannya',
        body:
          'Daniel Bernoulli menghubungkan tekanan, laju, dan ketinggian fluida mengalir berdasarkan kekekalan energi:\n\n• P + ½ ρv² + ρgh = konstan\n\nKesimpulan pentingnya: pada ketinggian yang sama, di daerah yang aliran fluidanya LEBIH CEPAT, tekanannya justru LEBIH RENDAH.\n\nPenerapan sehari-hari:\n• Sayap pesawat terbang: udara di atas sayap lebih cepat (tekanan kecil), di bawah lebih lambat (tekanan besar) → timbul gaya angkat.\n• Tabung Venturi & karburator · Alat penyemprot parfum.\n• Kecepatan air keluar dari lubang tangki (Torricelli): v = √(2gh).',
        highlights: [
          'P + ½ρv² + ρgh = Konstan',
          'Laju Tinggi → Tekanan Rendah',
          'Aplikasi: Sayap Pesawat, Venturi & Torricelli',
        ],
        imageCaption: 'Perbedaan tekanan akibat variasi laju fluida menghasilkan gaya angkat pada sayap dan tabung Venturi',
      },
    ],
    artCards: [
      {
        badge: 'Statis',
        title: 'Pascal & Archimedes',
        detail: 'F₁/A₁ = F₂/A₂ untuk sistem hidrolik dan F_A = ρ_f g V_celup untuk gaya apung kapal & kapal selam.',
      },
      {
        badge: 'Aliran',
        title: 'Asas Kontinuitas',
        detail: 'Debit aliran tetap (Q = A·v); semakin kecil penampang pipa, semakin cepat fluida mengalir.',
      },
      {
        badge: 'Energi',
        title: 'Asas Bernoulli',
        detail: 'P + ½ρv² + ρgh = konstan menjelaskan gaya angkat sayap pesawat dan tabung Venturi.',
      },
    ],
    keyConcepts: [
      { term: 'Tekanan Hidrostatis', definition: 'Tekanan zat cair diam akibat berat fluida di atas suatu titik pada kedalaman h.' },
      { term: 'Hukum Pascal', definition: 'Tekanan dalam fluida tertutup diteruskan sama besar ke segala arah.' },
      { term: 'Gaya Apung Archimedes', definition: 'Gaya dorong ke atas oleh fluida sebesar berat fluida yang dipindahkan benda.' },
      { term: 'Viskositas', definition: 'Ukuran tingkat kekentalan atau gesekan internal lapisan-lapisan fluida.' },
      { term: 'Debit (Q)', definition: 'Volume fluida yang mengalir melalui suatu penampang pipa tiap satuan waktu (m³/s).' },
      { term: 'Efek Bernoulli', definition: 'Penurunan tekanan fluida seiring meningkatnya kecepatan aliran fluida tersebut.' },
    ],
    workedExample:
      'Contoh Soal — Dongkrak Hidrolik:\nPenampang kecil A₁ = 20 cm² dan penampang besar A₂ = 400 cm². Jika mobil seberat F₂ = 10.000 N hendak diangkat, berapa gaya tekan minimal F₁?\n• F₁ / A₁ = F₂ / A₂\n• F₁ = (A₁ / A₂) × F₂ = (20 / 400) × 10.000 = 0,05 × 10.000 = 500 N.\nHanya dengan gaya setara beban 50 kg, mobil 1 ton dapat terangkat dengan mudah!',
    reflectionQuestions: [
      'Mengapa dinding dasar bendungan selalu dibangun jauh lebih tebal dibanding bagian atasnya?',
      'Bagaimana kapal selam mengatur massa jenis rata-ratanya agar bisa menyelam lalu muncul kembali?',
      'Mengapa atap seng rumah bisa terangkat saat angin kencang berhembus cepat di atasnya?',
    ],
    practiceTask:
      'Pegang dua lembar kertas HVS sejajar berjarak sekitar 3 cm, lalu tiup kuat udara tepat di celah di antara keduanya. Amati apakah kedua kertas saling menjauh atau justru mendekat, lalu tuliskan penjelasan fisika berdasarkan asas Bernoulli!',
  },
];
