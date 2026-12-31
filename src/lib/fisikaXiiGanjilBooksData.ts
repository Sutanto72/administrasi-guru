import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 5 Buku Bacaan Siswa Bergambar Resmi — Fisika Kelas XII Semester Ganjil
 * Mata Pelajaran: Fisika
 * Kelas XII · Fase F · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Listrik Statis
 * - Bab 2: Listrik Arus Searah (DC)
 * - Bab 3: Kemagnetan
 * - Bab 4: Arus Bolak-Balik (AC)
 * - Bab 5: Gelombang Elektromagnetik
 */
export const FISIKA_KELAS_XII_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Listrik Statis
  // =========================================================================
  {
    id: 'ba-fisika-xii-ganjil-bab1',
    subjectName: 'Fisika',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Fisika Kelas XII (Ganjil)',
    title: 'Listrik Statis',
    bookField: 'Bab 1',
    bookGrade: 'XII',
    bookTheme: "Bab 1 · Muatan Diam, Hukum Coulomb & Kapasitor",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Interaksi muatan listrik diam, gaya Coulomb, medan dan potensial listrik, serta prinsip kerja dan energi yang tersimpan pada kapasitor.",
    coverKey: 'fisika_xii_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XII',
    learningObjectives: [
      "Menjelaskan interaksi antara dua muatan listrik diam dan menghitung gaya Coulomb (F = k·|q₁q₂|/r²).",
      "Menganalisis konsep medan listrik (E) serta menggambarkan pola garis gaya listrik muatan positif dan negatif.",
      "Menghitung potensial listrik (V), energi potensial listrik, serta beda potensial antara dua titik.",
      "Menjelaskan fungsi kapasitor, rangkaian seri-paralel kapasitor, dan energi listrik yang tersimpan.",
    ],
    summary:
      "Pernahkah rambutmu berdiri saat didekatkan pada penggaris plastik yang baru digosok, atau terkejut sengatan kecil saat menyentuh gagang pintu? Itulah listrik statis! Dari petir raksasa di langit hingga layar sentuh ponsel pintar dan lampu kilat kamera, semua berawal dari interaksi muatan diam, medan listrik, potensial listrik, serta kapasitor.",
    sections: [
      {
        heading: "1. Muatan Listrik Diam & Hukum Coulomb",
        body:
          "Muatan listrik terdiri atas dua jenis: positif (+) dan negatif (−). Muatan sejenis saling tolak-menolak, sedangkan muatan berlawanan jenis saling tarik-menarik. Besar gaya interaksi antara dua muatan titik dirumuskan oleh Charles Augustin de Coulomb:\n\nF = k · (|q₁ · q₂|) / r²\n\ndengan k ≈ 9 × 10⁹ N·m²/C², q₁ dan q₂ adalah besar muatan (Coulomb), dan r adalah jarak pisah kedua muatan (meter). Jika jarak diperbesar 2 kali lipat, gaya elektrostatiknya menyusut menjadi 1/4 kali semula.",
        highlights: [
          "Muatan Sejenis Tolak · Berlawanan Tarik",
          "Rumus Coulomb: F = k·|q₁q₂| / r²",
          "Berbanding Terbalik dengan Kuadrat Jarak",
        ],
        imageCaption: "Dua muatan berlawanan membentuk garis gaya melengkung yang saling menarik",
      },
      {
        heading: "2. Medan Listrik & Garis Gaya",
        body:
          "Medan listrik adalah ruang di sekitar muatan listrik yang masih memengaruhi muatan lain. Kuat medan listrik (E) didefinisikan sebagai gaya per satuan muatan uji positif:\n\nE = F / q = k · Q / r²  (satuan: N/C atau V/m)\n\nArah garis medan listrik selalu keluar dari muatan positif (+) dan masuk menuju muatan negatif (−). Semakin rapat garis-garis medannya, semakin kuat medan listrik di area tersebut.",
        highlights: [
          "Kuat Medan: E = k·Q / r² (besaran vektor)",
          "Arah Keluar dari (+) & Masuk ke (−)",
          "Kerapatan Garis Menunjukkan Kekuatan Medan",
        ],
        imageCaption: "Kerapatan garis gaya memperlihatkan kekuatan medan listrik di sekitar muatan",
      },
      {
        heading: "3. Potensial Listrik & Energi Potensial",
        body:
          "Energi potensial listrik (Ep) muncul akibat posisi suatu muatan di dalam medan listrik, dirumuskan Ep = k·q₁q₂ / r. Sementara potensial listrik (V) adalah energi potensial per satuan muatan (besaran skalar):\n\nV = k · Q / r  (satuan: Volt)\n\nKarena berupa skalar, potensial listrik total di suatu titik cukup dijumlahkan secara aljabar dengan menyertakan tanda (+) atau (−) tiap muatan.",
        highlights: [
          "Besaran Skalar: V = k·Q / r (Volt)",
          "Usaha Memindahkan Muatan: W = q·ΔV",
          "Muatan Mengalir Menuju Beda Potensial Lebih Rendah",
        ],
        imageCaption: "Beda potensial menjadi pendorong munculnya lompatan muatan seperti kilatan petir",
      },
      {
        heading: "4. Kapasitor & Penyimpanan Energi",
        body:
          "Kapasitor adalah komponen penyimpan muatan dan energi listrik sementara yang terdiri atas dua pelat konduktor sejajar berpemisah bahan isolator (dielektrik). Kapasitasnya dirumuskan:\n\nC = Q / V = ε₀·A / d  (satuan: Farad)\n\n• Rangkaian Paralel: Cₜ = C₁ + C₂ + ... (kapasitas membesar).\n• Rangkaian Seri: 1/Cₜ = 1/C₁ + 1/C₂ + ... (kapasitas mengecil).\n• Energi Tersimpan: W = ½ C·V² = ½ Q·V.\n\nContoh penerapannya: lampu kilat (flash) kamera, penyaring arus power supply, dan layar sentuh kapasitif smartphone.",
        highlights: [
          "C = Q/V · Kapasitor Keping Sejajar: ε₀A/d",
          "Energi Tersimpan: W = ½ CV²",
          "Aplikasi: Flash Kamera, Filter Adaptor & Layar Sentuh",
        ],
        imageCaption: "Kapasitor pelat sejajar menyimpan energi listrik di dalam medan di antara kepingnya",
      },
    ],
    artCards: [
      {
        badge: "Gaya",
        title: "Hukum Coulomb",
        detail: "F = k·|q₁q₂|/r² — gaya elektrostatik berbanding terbalik dengan kuadrat jarak.",
      },
      {
        badge: "Vektor & Skalar",
        title: "Medan & Potensial",
        detail: "Medan E = kQ/r² (vektor) dan potensial V = kQ/r (skalar dalam satuan Volt).",
      },
      {
        badge: "Teknologi",
        title: "Kapasitor",
        detail: "Menyimpan muatan sementara (C = Q/V) dengan energi W = ½ CV² pada gawai modern.",
      },
    ],
    keyConcepts: [
      { term: "Gaya Coulomb", definition: "Gaya tarik-menarik atau tolak-menolak antara dua muatan listrik diam." },
      { term: "Medan Listrik", definition: "Ruang di sekitar muatan yang menghasilkan gaya listrik pada muatan uji lain." },
      { term: "Potensial Listrik", definition: "Energi potensial listrik per satuan muatan di suatu titik (satuan Volt)." },
      { term: "Kapasitansi (C)", definition: "Kemampuan kapasitor menyimpan muatan listrik per satuan beda potensial (Farad)." },
      { term: "Dielektrik", definition: "Bahan isolator di antara keping kapasitor yang mampu memperbesar nilai kapasitansinya." },
      { term: "Energi Kapasitor", definition: "Energi medan listrik yang tersimpan sebesar W = ½ CV²." },
    ],
    workedExample:
      "Contoh Soal — Kapasitor Lampu Kilat Kamera:\nSebuah kapasitor 400 μF (4 × 10⁻⁴ F) diisi pada tegangan 200 V. Berapa energi yang tersimpan?\n• W = ½ C·V² = ½ × (4 × 10⁻⁴) × (200)² = 2 × 10⁻⁴ × 40.000 = 8 Joule.\nEnergi 8 Joule dilepaskan seketika saat tombol rana ditekan untuk menghasilkan kilatan terang!",
    reflectionQuestions: [
      "Mengapa saat udara kering lebih mudah terasa sengatan listrik statis dibanding saat udara lembap?",
      "Apa perbedaan utama cara menjumlahkan medan listrik (vektor) dan potensial listrik (skalar)?",
      "Mengapa susunan kapasitor paralel selalu menghasilkan kapasitas total yang lebih besar?",
    ],
    practiceTask:
      "Kerjakan soal latihan mandiri: dua muatan q₁ = +4 μC dan q₂ = −6 μC terpisah sejauh 30 cm di udara. Hitung besar gaya Coulomb yang bekerja, tentukan jenis interaksinya (tarik/tolak), lalu tuliskan 2 contoh aplikasi listrik statis di rumahmu!",
  },

  // =========================================================================
  // BAB 2 — Listrik Arus Searah (DC)
  // =========================================================================
  {
    id: 'ba-fisika-xii-ganjil-bab2',
    subjectName: 'Fisika',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Fisika Kelas XII (Ganjil)',
    title: 'Listrik Arus Searah (DC)',
    bookField: 'Bab 2',
    bookGrade: 'XII',
    bookTheme: "Bab 2 · Hukum Ohm, Kirchhoff & Daya Listrik",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Arus searah, Hukum Ohm, hambatan kawat, rangkaian seri-paralel resistor, Hukum Kirchhoff I & II, serta perhitungan energi dan daya listrik rumah tangga.",
    coverKey: 'fisika_xii_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XII',
    learningObjectives: [
      "Menjelaskan konsep kuat arus listrik searah (I = Q/t) serta menerapkan Hukum Ohm (V = I·R).",
      "Menghitung hambatan kawat penghantar berdasarkan hambatan jenis, panjang, dan luas penampang (R = ρ·L/A).",
      "Menganalisis rangkaian resistor seri, paralel, dan campuran secara tepat.",
      "Menerapkan Hukum Kirchhoff I & II serta menghitung energi (W) dan daya listrik (P).",
    ],
    summary:
      "Baterai ponsel, senter LED, panel surya, dan aki kendaraan semuanya bekerja menggunakan listrik arus searah (Direct Current / DC). Di bab ini kamu akan menguasai bahasa utama rangkaian listrik—mulai dari Hukum Ohm, susunan seri-paralel, Hukum Kirchhoff I & II, hingga cara bijak menghitung biaya pemakaian listrik di rumah!",
    sections: [
      {
        heading: "1. Kuat Arus Listrik, Hukum Ohm & Hambatan Kawat",
        body:
          "Kuat arus listrik (I) adalah banyaknya muatan yang mengalir tiap satuan waktu: I = Q / t (Ampere). Berdasarkan konvensi, arus listrik mengalir dari potensial tinggi (+) ke rendah (−), berlawanan dengan arah gerak elektron.\n\nGeorg Simon Ohm menemukan hubungan linear antara tegangan (V) dan kuat arus (I):\n• Hukum Ohm: V = I · R\n• Hambatan Kawat: R = ρ · (L / A)\nSemakin panjang kawat (L) makin besar hambatannya, sedangkan semakin lebar luas penampangnya (A) makin kecil hambatannya. Nilai ρ (hambatan jenis) bergantung pada jenis logam dan suhu.",
        highlights: [
          "Kuat Arus: I = Q / t (Ampere)",
          "Hukum Ohm: V = I · R (Volt = Ampere × Ohm)",
          "Hambatan Kawat: R = ρ · L / A",
        ],
        imageCaption: "Diagram skematik rangkaian DC menghubungkan baterai, resistor, dan alat ukur",
      },
      {
        heading: "2. Rangkaian Resistor Seri & Paralel",
        body:
          "Resistor dapat dirangkai untuk mengatur arus maupun pembagi tegangan:\n• Rangkaian Seri (segaris): Kuat arus sama di tiap resistor (Iₜ = I₁ = I₂), tegangan terbagi (Vₜ = V₁ + V₂), dan hambatan pengganti: Rₛ = R₁ + R₂ + ...\n• Rangkaian Paralel (bercabang): Tegangan sama di tiap cabang (Vₜ = V₁ = V₂), arus terbagi (Iₜ = I₁ + I₂), dan hambatan pengganti: 1/Rₚ = 1/R₁ + 1/R₂ + ...\n\nInstalasi lampu dan stopkontak rumah selalu disusun paralel agar setiap alat menerima tegangan penuh dan tidak saling memadamkan saat satu alat mati.",
        highlights: [
          "Seri: Arus Sama · Rₛ = R₁ + R₂",
          "Paralel: Tegangan Sama · 1/Rₚ = 1/R₁ + 1/R₂",
          "Instalasi Rumah Tangga Menggunakan Paralel",
        ],
        imageCaption: "Susunan seri membagi tegangan, sedangkan paralel membagi arus secara mandiri",
      },
      {
        heading: "3. Hukum Kirchhoff I & II",
        body:
          "Untuk rangkaian bercabang majemuk (multi-loop), digunakan dua hukum Gustav Kirchhoff:\n• Hukum Kirchhoff I (Arus / KCL): Jumlah arus yang masuk ke titik cabang sama dengan jumlah arus yang keluar (ΣI masuk = ΣI keluar). Ini wujud hukum kekekalan muatan.\n• Hukum Kirchhoff II (Tegangan / KVL): Di dalam satu rangkaian tertutup (loop), jumlah aljabar gaya gerak listrik (ε) dan penurunan tegangan (I·R) sama dengan nol (Σε + ΣIR = 0). Ini wujud hukum kekekalan energi.",
        highlights: [
          "Kirchhoff I: ΣI masuk = ΣI keluar",
          "Kirchhoff II: Σε + ΣIR = 0 dalam 1 loop",
          "Kunci Analisis Rangkaian Bercabang Kompleks",
        ],
        imageCaption: "Hukum Kirchhoff I dan II menjaga kekekalan muatan serta energi di setiap simpul",
      },
      {
        heading: "4. Energi & Daya Listrik",
        body:
          "Energi listrik (W) yang diubah menjadi panas, cahaya, atau gerak dirumuskan:\n• Daya Listrik: P = V · I = I² · R = V² / R  (Watt)\n• Energi Listrik: W = P · t = V · I · t  (Joule atau kWh)\n\nDi tagihan PLN, satuan yang dipakai adalah kilowatt-jam (kWh). Mengurangi waktu pemakaian alat berdaya besar (setrika, pemanas air, AC) langsung menghemat energi dan biaya bulanan.",
        highlights: [
          "Daya: P = V·I = I²R = V²/R (Watt)",
          "Energi: W = P · t (Joule / kWh)",
          "Dasar Perhitungan Hemat Energi Rumah Tangga",
        ],
        imageCaption: "Mengenali daya (Watt) tiap perangkat membantu mengelola tagihan listrik secara cerdas",
      },
    ],
    artCards: [
      {
        badge: "Hukum Dasar",
        title: "Hukum Ohm",
        detail: "V = I·R — arus sebanding dengan beda potensial dan berbanding terbalik dengan hambatan.",
      },
      {
        badge: "Analisis Loop",
        title: "Kirchhoff I & II",
        detail: "Kekekalan muatan di titik cabang (ΣI masuk = ΣI keluar) dan energi di loop tertutup.",
      },
      {
        badge: "Efisiensi",
        title: "Energi & Daya",
        detail: "P = V·I (Watt) dan W = P·t (kWh) menentukan konsumsi listrik alat sehari-hari.",
      },
    ],
    keyConcepts: [
      { term: "Arus Searah (DC)", definition: "Arus listrik yang mengalir tetap dalam satu arah dari potensial tinggi ke rendah." },
      { term: "Hukum Ohm", definition: "Pada suhu konstan, besar kuat arus sebanding dengan tegangan dan berbanding terbalik dengan hambatan." },
      { term: "Hambatan Jenis (ρ)", definition: "Karakteristik bahan penghantar yang menentukan besar kecilnya hambatan listrik." },
      { term: "Hukum Kirchhoff I", definition: "Jumlah arus masuk pada titik cabang sama dengan jumlah arus keluar dari titik cabang." },
      { term: "Hukum Kirchhoff II", definition: "Jumlah tegangan total dalam satu rangkaian tertutup (loop) selalu sama dengan nol." },
      { term: "kWh (Kilowatt-hour)", definition: "Satuan energi listrik setara pemakaian daya 1.000 Watt selama 1 jam." },
    ],
    workedExample:
      "Menghitung Biaya Listrik Kipas Angin & Lampu:\nLampu LED 20 W dan kipas 60 W menyala 5 jam/hari selama 30 hari.\n• Daya total = 80 W = 0,08 kW.\n• Energi/bulan = 0,08 kW × 5 jam × 30 hari = 12 kWh.\n• Jika tarif Rp1.500/kWh → biaya = 12 × Rp1.500 = Rp18.000/bulan.",
    reflectionQuestions: [
      "Mengapa kabel transmisi daya listrik dibuat dari konduktor berhambatan jenis kecil seperti tembaga atau aluminium?",
      "Apa jadinya jika seluruh lampu di kelas dirangkai secara seri, bukan paralel?",
      "Perangkat apa di rumahmu yang menyerap daya (Watt) paling besar?",
    ],
    practiceTask:
      "Catat 3 alat elektronik di rumahmu lengkap dengan angka daya (Watt) pada labelnya dan perkiraan lama pemakaian per hari. Hitung total kWh selama 30 hari dan usulkan 1 cara penghematan energi!",
  },

  // =========================================================================
  // BAB 3 — Kemagnetan
  // =========================================================================
  {
    id: 'ba-fisika-xii-ganjil-bab3',
    subjectName: 'Fisika',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Fisika Kelas XII (Ganjil)',
    title: 'Kemagnetan',
    bookField: 'Bab 3',
    bookGrade: 'XII',
    bookTheme: "Bab 3 · Medan Magnet, Gaya Lorentz & Induksi Faraday",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Medan magnet di sekitar kawat berarus, gaya Lorentz, induksi elektromagnetik (Hukum Faraday & Lenz), serta prinsip kerja generator dan transformator.",
    coverKey: 'fisika_xii_ganjil_bab3',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XII',
    learningObjectives: [
      "Menentukan arah dan besar medan magnet di sekitar kawat lurus, melingkar, dan solenoida berarus.",
      "Menghitung serta menentukan arah gaya Lorentz pada kawat berarus maupun muatan bergerak.",
      "Menerapkan Hukum Faraday dan Hukum Lenz pada fenomena induksi elektromagnetik.",
      "Menjelaskan prinsip kerja serta perhitungan efisiensi transformator (step-up/step-down) dan generator.",
    ],
    summary:
      "Tahukah kamu listrik dan magnet adalah dua sisi dari satu koin yang sama? Hans Christian Oersted membuktikan arus listrik menghasilkan medan magnet, lalu Michael Faraday membaliknya: perubahan medan magnet menghasilkan listrik! Prinsip inilah yang memutar motor listrik, kipas, speaker, generator PLTA, hingga transformator PLN.",
    sections: [
      {
        heading: "1. Medan Magnet di Sekitar Kawat Berarus",
        body:
          "Dengan kaidah tangan kanan (ibu jari = arah arus I, lipatan empat jari = arah medan magnet B), kita dapat menentukan pola medan magnet (satuan: Tesla):\n• Kawat Lurus Panjang: B = (μ₀ · I) / (2π · a)\n• Pusat Kawat Melingkar (N lilitan): B = (μ₀ · I · N) / (2a)\n• Pusat Solenoida: B = (μ₀ · I · N) / L\ndengan konstanta permeabilitas vakum μ₀ = 4π × 10⁻⁷ Wb/(A·m).",
        highlights: [
          "Kaidah Tangan Kanan Menentukan Arah Medan B",
          "Kawat Lurus: B = μ₀I / (2πa)",
          "Solenoida Berarus Berfungsi Sebagai Elektromagnet",
        ],
        imageCaption: "Garis fluks magnet melingkari kumparan berarus dan kutub magnet secara harmonis",
      },
      {
        heading: "2. Gaya Lorentz",
        body:
          "Muatan listrik yang bergerak atau kawat berarus di dalam medan magnet akan mengalami gaya Lorentz:\n• Pada Kawat Berarus: F = B · I · L · sin θ\n• Pada Muatan Bergerak: F = q · v · B · sin θ\n\nArah gaya tegak lurus terhadap arah arus/kecepatan dan medan magnet (ditentukan dengan kaidah telapak tangan kanan). Gaya Lorentz merupakan jantung cara kerja motor listrik, kipas angin, blender, dan loudspeaker.",
        highlights: [
          "Kawat: F = B·I·L sin θ · Muatan: F = q·v·B sin θ",
          "F Tegak Lurus terhadap I/v dan Medan B",
          "Dasar Kerja Motor Listrik & Speaker",
        ],
        imageCaption: "Interaksi medan magnet dan arus listrik menghasilkan gaya gerak mekanik",
      },
      {
        heading: "3. Induksi Elektromagnetik (Hukum Faraday & Lenz)",
        body:
          "Fluks magnetik adalah banyaknya garis medan magnet yang menembus suatu bidang (Φ = B·A·cos θ). Michael Faraday menemukan bahwa perubahan fluks magnetik menimbulkan gaya gerak listrik (GGL) induksi:\n\nε = −N · (ΔΦ / Δt)\n\nTanda negatif menggambarkan Hukum Lenz: arah arus induksi selalu sedemikian rupa sehingga medan magnet yang dihasilkannya menentang perubahan fluks penyebabnya (wujud kekekalan energi).",
        highlights: [
          "Fluks Magnetik: Φ = B·A·cos θ (Weber)",
          "Faraday: ε = −N · (ΔΦ / Δt)",
          "Lenz: Arus Induksi Menentang Perubahan Fluks",
        ],
        imageCaption: "Gerakan magnet keluar-masuk kumparan menginduksi arus listrik bersih",
      },
      {
        heading: "4. Generator & Transformator",
        body:
          "• Generator mengubah energi gerak menjadi energi listrik dengan memutar kumparan di dalam medan magnet sehingga fluks berubah periodik.\n• Transformator (Trafo) menaikkan (step-up: Nₛ > Nₚ) atau menurunkan (step-down: Nₛ < Nₚ) tegangan arus bolak-balik (AC):\n  Vₚ / Vₛ = Nₚ / Nₛ  dan  efisiensi η = (Pₛ / Pₚ) × 100%.\n\nTrafo memungkinkan listrik dikirim jarak jauh dengan tegangan tinggi (mengurangi rugi panas I²R) lalu diturunkan ke 220 V sebelum masuk ke rumah kita.",
        highlights: [
          "Generator: Energi Gerak → Energi Listrik",
          "Trafo Ideal: Vₚ/Vₛ = Nₚ/Nₛ = Iₛ/Iₚ",
          "Step-Up untuk Transmisi · Step-Down untuk Rumah",
        ],
        imageCaption: "Turbin generator dan inti transformator menjadi tulang punggung jaringan listrik modern",
      },
    ],
    artCards: [
      {
        badge: "Oersted & Ampere",
        title: "Medan Magnet Kawat",
        detail: "Arus listrik menciptakan medan B melingkar yang kuat pada solenoida berlilitan rapat.",
      },
      {
        badge: "Motor",
        title: "Gaya Lorentz",
        detail: "F = B·I·L sin θ menggerakkan rotor motor listrik hingga jarum alat ukur analog.",
      },
      {
        badge: "Pembangkit",
        title: "Faraday, Lenz & Trafo",
        detail: "Perubahan fluks magnet menghasilkan GGL induksi pada generator dan transformator AC.",
      },
    ],
    keyConcepts: [
      { term: "Induksi Magnetik (B)", definition: "Ukuran kuat medan magnet pada suatu titik dalam satuan Tesla (T)." },
      { term: "Gaya Lorentz", definition: "Gaya yang dialami kawat berarus atau muatan bergerak saat berada dalam medan magnet." },
      { term: "Fluks Magnetik (Φ)", definition: "Jumlah garis gaya magnet yang menembus suatu permukaan bidang (satuan Weber)." },
      { term: "Hukum Faraday", definition: "Besar GGL induksi sebanding dengan laju perubahan fluks magnetik terhadap waktu." },
      { term: "Hukum Lenz", definition: "Arah arus induksi selalu melawan perubahan fluks magnetik yang menimbulkannya." },
      { term: "Transformator", definition: "Perangkat induksi elektromagnetik untuk menaikkan atau menurunkan tegangan AC." },
    ],
    workedExample:
      "Contoh Soal — Transformator Adaptor:\nSebuah trafo step-down memiliki lilitan primer Nₚ = 1.000 dan lilitan sekunder Nₛ = 50. Jika tegangan masuk Vₚ = 220 V (ideal):\n• Vₛ = Vₚ × (Nₛ / Nₚ) = 220 × (50 / 1.000) = 11 Volt AC.",
    reflectionQuestions: [
      "Mengapa transformator hanya bekerja efektif pada arus bolak-balik (AC), bukan arus searah (DC) konstan?",
      "Apa alasan listrik dari pembangkit dinaikkan tegangannya hingga ratusan kilovolt saat dikirim antar kota?",
      "Bagaimana prinsip gaya Lorentz membantu kerja speaker di ponsel atau ruang kelas?",
    ],
    practiceTask:
      "Buatlah daftar 4 peralatan listrik di rumahmu yang memanfaatkan prinsip elektromagnetisme (kelompokkan menjadi: berbasis gaya Lorentz / motor, atau berbasis induksi / trafo & generator) dan jelaskan singkat fungsinya!",
  },

  // =========================================================================
  // BAB 4 — Arus Bolak-Balik (AC)
  // =========================================================================
  {
    id: 'ba-fisika-xii-ganjil-bab4',
    subjectName: 'Fisika',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · Fisika Kelas XII (Ganjil)',
    title: 'Arus Bolak-Balik (AC)',
    bookField: 'Bab 4',
    bookGrade: 'XII',
    bookTheme: "Bab 4 · Gelombang Sinus, Rangkaian RLC & Resonansi",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Persamaan tegangan dan arus bolak-balik, nilai maksimum vs efektif, karakteristik impedansi rangkaian seri RLC, diagram fasor, serta peristiwa resonansi.",
    coverKey: 'fisika_xii_ganjil_bab4',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XII',
    learningObjectives: [
      "Menuliskan dan menafsirkan persamaan tegangan/arus AC serta membedakan nilai maksimum dan nilai efektif (RMS).",
      "Menghitung reaktansi induktif (Xʟ), reaktansi kapasitif (Xc), dan impedansi (Z) pada rangkaian seri RLC.",
      "Menganalisis sifat rangkaian RLC (resistif, induktif, atau kapasitif) serta sudut fase.",
      "Menjelaskan kondisi dan aplikasi frekuensi resonansi rangkaian RLC dalam tuning radio/komunikasi.",
    ],
    summary:
      "Listrik yang keluar dari stopkontak dinding rumahmu tidak mengalir lurus satu arah—ia berbolak-balik 50 kali setiap detik membentuk gelombang sinus yang elegan! Di bab ini kamu akan menyelami tegangan efektif (220 V), perilaku unik resistor, induktor, serta kapasitor (RLC), dan rahasia resonansi yang memilih saluran radio favoritmu.",
    sections: [
      {
        heading: "1. Persamaan Tegangan/Arus AC & Nilai Efektif",
        body:
          "Arus bolak-balik (Alternating Current / AC) berubah arah secara periodik mengikuti fungsi sinus:\n• V = Vₘ · sin(ωt)\n• I = Iₘ · sin(ωt)\ndengan ω = 2πf (frekuensi PLN Indonesia f = 50 Hz).\n\nMultimeter/voltmeter AC mengukur nilai efektif (RMS / Root Mean Square):\n• Vₑ𝒻 = Vₘ / √2  dan  Iₑ𝒻 = Iₘ / √2.\nJadi tegangan listrik rumah 220 V sebenarnya memiliki nilai puncak Vₘ ≈ 220√2 ≈ 311 Volt!",
        highlights: [
          "Gelombang Sinus: V = Vₘ sin(ωt) · f PLN = 50 Hz",
          "Nilai Efektif (RMS): Vₑ𝒻 = Vₘ / √2",
          "Stopkontak 220 V → Tegangan Puncak ±311 V",
        ],
        imageCaption: "Gelombang sinusoidal arus dan tegangan AC berosilasi teratur 50 siklus per detik",
      },
      {
        heading: "2. Resistor, Induktor & Kapasitor pada Arus AC",
        body:
          "Ketiga komponen memiliki respons fase yang khas terhadap arus AC:\n• Resistor (R): Arus dan tegangan sefase.\n• Induktor (L): Memiliki reaktansi induktif Xʟ = ω·L. Tegangan mendahului arus sebesar 90°.\n• Kapasitor (C): Memiliki reaktansi kapasitif Xc = 1 / (ω·C). Arus mendahului tegangan sebesar 90°.\n\nPerhatikan bahwa semakin tinggi frekuensi AC, hambatan induktor makin besar, sedangkan hambatan kapasitor justru makin kecil!",
        highlights: [
          "R: V & I Sefase",
          "L: Xʟ = ωL (V Mendahului I 90°)",
          "C: Xc = 1/(ωC) (I Mendahului V 90°)",
        ],
        imageCaption: "Diagram fasor memetakan beda sudut fase antara resistor, induktor, dan kapasitor",
      },
      {
        heading: "3. Impedansi Rangkaian Seri RLC & Daya Semu",
        body:
          "Hambatan total rangkaian seri RLC disebut impedansi (Z), dihitung menggunakan penjumlahan vektor (fasor):\n\nZ = √[ R² + (Xʟ − Xc)² ]\n\n• Jika Xʟ > Xc → rangkaian bersifat induktif.\n• Jika Xc > Xʟ → rangkaian bersifat kapasitif.\n• Faktor Daya: cos φ = R / Z, dan Daya Rata-rata (aktif): P = Vₑ𝒻 · Iₑ𝒻 · cos φ.",
        highlights: [
          "Impedansi: Z = √[R² + (Xʟ − Xc)²]",
          "Arus Efektif: Iₑ𝒻 = Vₑ𝒻 / Z",
          "Daya Aktif: P = Vₑ𝒻·Iₑ𝒻·cos φ",
        ],
        imageCaption: "Segitiga impedansi memperlihatkan kontribusi hambatan murni dan reaktansi",
      },
      {
        heading: "4. Resonansi Rangkaian RLC",
        body:
          "Kondisi istimewa terjadi saat Xʟ = Xc! Pada momen resonansi ini:\n• Impedansi mencapai nilai minimum (Z = R, sifat resistif murni).\n• Kuat arus mencapai nilai maksimum.\n• Frekuensi resonansi dirumuskan: f₀ = 1 / [2π√(L·C)].\n\nPrinsip resonansi dipakai pada penala (tuner) radio, filter frekuensi audio (equalizer), dan sistem pengisian daya nirkabel (wireless charging).",
        highlights: [
          "Syarat Resonansi: Xʟ = Xc → Z min = R",
          "Arus Mencapai Puncak Maksimum",
          "Frekuensi: f₀ = 1 / [2π√(LC)]",
        ],
        imageCaption: "Kurva resonansi melonjak tajam pada frekuensi tertentu f₀",
      },
    ],
    artCards: [
      {
        badge: "Gelombang",
        title: "Nilai RMS / Efektif",
        detail: "Vₑ𝒻 = Vₘ / √2 — angka 220 V PLN memiliki tegangan puncak sekitar 311 V.",
      },
      {
        badge: "Impedansi",
        title: "Rangkaian Seri RLC",
        detail: "Z = √[R² + (Xʟ − Xc)²] memadukan hambatan murni dan reaktansi fasor.",
      },
      {
        badge: "Puncak",
        title: "Resonansi f₀",
        detail: "Saat Xʟ = Xc, arus memuncak—dasar kerja penala radio dan wireless charger.",
      },
    ],
    keyConcepts: [
      { term: "Nilai Efektif (RMS)", definition: "Nilai tegangan atau arus AC yang setara daya panasnya dengan arus DC." },
      { term: "Reaktansi Induktif (Xʟ)", definition: "Hambatan induktor terhadap arus AC sebesar Xʟ = ωL (satuan Ohm)." },
      { term: "Reaktansi Kapasitif (Xc)", definition: "Hambatan kapasitor terhadap arus AC sebesar Xc = 1/(ωC) (satuan Ohm)." },
      { term: "Impedansi (Z)", definition: "Hambatan total hasil gabungan vektor R, Xʟ, dan Xc pada rangkaian AC." },
      { term: "Faktor Daya (cos φ)", definition: "Rasio R/Z yang menunjukkan seberapa efisien daya listrik diubah menjadi daya nyata." },
      { term: "Frekuensi Resonansi", definition: "Frekuensi khusus saat Xʟ = Xc sehingga impedansi minimum dan arus maksimum." },
    ],
    workedExample:
      "Contoh Soal — Rangkaian Seri RLC:\nDiketahui R = 60 Ω, Xʟ = 120 Ω, Xc = 40 Ω, dihubungkan pada Vₑ𝒻 = 200 V.\n• Z = √[60² + (120 − 40)²] = √(3.600 + 6.400) = √10.000 = 100 Ω.\n• Iₑ𝒻 = Vₑ𝒻 / Z = 200 / 100 = 2 Ampere.\n• Karena Xʟ > Xc, rangkaian bersifat induktif dengan faktor daya cos φ = 60/100 = 0,6.",
    reflectionQuestions: [
      "Mengapa nilai tegangan puncak stopkontak rumah lebih tinggi dari angka 220 V yang tertulis?",
      "Apa manfaat meningkatkan faktor daya (cos φ) mendekati 1 pada instalasi industri?",
      "Bagaimana prinsip resonansi memungkinkan radio memilih satu stasiun siaran di antara ratusan sinyal di udara?",
    ],
    practiceTask:
      "Sebuah rangkaian seri RLC memiliki R = 30 Ω, Xʟ = 80 Ω, dan Xc = 40 Ω dengan tegangan efektif 100 V. Hitunglah impedansi (Z), arus efektif (Iₑ𝒻), faktor daya (cos φ), dan tentukan sifat rangkaiannya!",
  },

  // =========================================================================
  // BAB 5 — Gelombang Elektromagnetik
  // =========================================================================
  {
    id: 'ba-fisika-xii-ganjil-bab5',
    subjectName: 'Fisika',
    chapterNumber: 5,
    chapterLabel: 'Bab 5 · Fisika Kelas XII (Ganjil)',
    title: 'Gelombang Elektromagnetik',
    bookField: 'Bab 5',
    bookGrade: 'XII',
    bookTheme: "Bab 5 · Spektrum EM, Aplikasi & Keselamatan Radiasi",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Sifat gelombang elektromagnetik, urutan lengkap spektrum dari gelombang radio hingga sinar gamma, pemanfaatan dalam komunikasi-medis, serta dampak paparannya.",
    coverKey: 'fisika_xii_ganjil_bab5',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XII',
    learningObjectives: [
      "Menjelaskan sifat utama gelombang elektromagnetik (merambat tanpa medium pada kecepatan cahaya c = 3 × 10⁸ m/s).",
      "Mengurutkan spektrum gelombang elektromagnetik dari frekuensi terendah hingga tertinggi beserta hubungan c = λ·f.",
      "Mengidentifikasi pemanfaatan tiap rentang spektrum dalam komunikasi, industri, dan kedokteran.",
      "Menganalisis dampak paparan berlebih (terutama UV, sinar-X, dan gamma) serta cara pencegahannya.",
    ],
    summary:
      "Sinyal Wi-Fi, siaran radio, hangat sinar matahari, foto rontgen di rumah sakit, hingga warna pelangi yang indah—semuanya sebenarnya berasal dari keluarga yang sama: Gelombang Elektromagnetik! Di bab ini kamu akan menjelajahi spektrum cahaya tak terlihat hingga yang kasat mata beserta manfaat hebat dan cara bijak menjaga diri dari radiasi berenergi tinggi.",
    sections: [
      {
        heading: "1. Sifat Dasar Gelombang Elektromagnetik",
        body:
          "Gelombang elektromagnetik terbentuk dari medan listrik (E) dan medan magnet (B) yang saling berosilasi tegak lurus satu sama lain serta tegak lurus terhadap arah rambat (gelombang transversal). James Clerk Maxwell memprediksi bahwa seluruh spektrumnya merambat di ruang hampa dengan kecepatan cahaya:\n\nc = λ · f ≈ 3 × 10⁸ m/s\n\nKarena tidak memerlukan medium perantara, cahaya matahari dan sinyal satelit tetap sampai ke Bumi melewati ruang angkasa yang hampa.",
        highlights: [
          "Gelombang Transversal (E ⊥ B ⊥ Arah Rambat)",
          "Merambat Tanpa Medium pada c ≈ 3 × 10⁸ m/s",
          "Panjang Gelombang λ Berbanding Terbalik Frekuensi f",
        ],
        imageCaption: "Gelombang listrik (cyan) dan magnet (emas) merambat saling tegak lurus melintasi ruang",
      },
      {
        heading: "2. Urutan Spektrum Elektromagnetik (λ Besar → Kecil)",
        body:
          "Urutan spektrum dari panjang gelombang terbesar (frekuensi/energi terendah) hingga terkecil (energi tertinggi):\n1. Gelombang Radio — siaran AM/FM, komunikasi jarak jauh.\n2. Gelombang Mikro (Microwave) — radar, Wi-Fi, satelit, pemanas microwave.\n3. Inframerah (IR) — remote control, kamera termal, fisioterapi hangat.\n4. Cahaya Tampak (Me-Ji-Ku-Hi-Bi-Ni-U) — penglihatan manusia, fotosintesis, serat optik.\n5. Ultraviolet (UV) — sintesis vitamin D, sterilisasi air, pengecek keaslian uang.\n6. Sinar-X (Rontgen) — foto tulang medis, pemindai bagasi bandara.\n7. Sinar Gamma (γ) — radioterapi kanker, sterilisasi alat bedah, fisika nuklir.",
        highlights: [
          "Radio → Mikro → IR → Tampak → UV → Sinar-X → Gamma",
          "Makin Tinggi Frekuensi, Makin Besar Energi Foton",
          "Cahaya Tampak Hanya Porsi Sangat Kecil dari Spektrum",
        ],
        imageCaption: "Prisma memecah cahaya tampak di tengah rentang luas gelombang radio hingga sinar-X",
      },
      {
        heading: "3. Pemanfaatan Teknologi & Dampak Paparan",
        body:
          "Gelombang berenergi rendah (radio, mikro, IR, tampak) umumnya aman pada intensitas wajar (radiasi non-pengion), meski paparan layar berlebihan bisa membuat mata lelah. Sebaliknya, gelombang berenergi tinggi (UV berlebih, sinar-X, sinar gamma) bersifat pengion yang mampu merusak jaringan sel atau DNA jika tidak dikendalikan.\n\nLangkah keselamatan praktis: gunakan tabir surya/kacamata pelindung UV di siang terik, jalani pemeriksaan rontgen hanya atas anjuran dokter, serta batasi jarak aman di sekitar instalasi radiasi tinggi.",
        highlights: [
          "Non-Pengion: Umumnya Aman (Radio–Cahaya Tampak)",
          "Pengion: Perlu Proteksi Ketat (UV Tinggi, X, Gamma)",
          "Tabir Surya, Pelindung Timbal & Indikasi Medis",
        ],
        imageCaption: "Pemahaman spektrum membantu memaksimalkan manfaat teknologi sekaligus menjaga kesehatan",
      },
    ],
    artCards: [
      {
        badge: "Kecepatan",
        title: "c = λ · f",
        detail: "Seluruh gelombang EM merambat di ruang hampa dengan kelajuan 3 × 10⁸ m/s.",
      },
      {
        badge: "7 Rentang",
        title: "Spektrum Lengkap",
        detail: "Radio, mikro, inframerah, cahaya tampak, UV, sinar-X, hingga sinar gamma.",
      },
      {
        badge: "Proteksi",
        title: "Aman Berteknologi",
        detail: "Bedakan radiasi non-pengion dan pengion agar terhindar dari risiko paparan berlebih.",
      },
    ],
    keyConcepts: [
      { term: "Gelombang Transversal", definition: "Gelombang yang arah getar medan E dan B tegak lurus terhadap arah rambatnya." },
      { term: "Spektrum Elektromagnetik", definition: "Rentang seluruh frekuensi atau panjang gelombang elektromagnetik yang ada di alam." },
      { term: "Panjang Gelombang (λ)", definition: "Jarak antara dua puncak gelombang berturutan (satuan meter/nanometer)." },
      { term: "Radiasi Pengion", definition: "Gelombang berenergi tinggi (UV kuat, sinar-X, gamma) yang dapat melepas elektron atom." },
      { term: "Sinar-X (Rontgen)", definition: "Gelombang EM berenergi tinggi yang menembus jaringan lunak untuk pencitraan tulang." },
      { term: "Inframerah", definition: "Radiasi panas di bawah frekuensi cahaya merah, digunakan pada remote dan sensor suhu." },
    ],
    workedExample:
      "Contoh Soal — Menghitung Panjang Gelombang Radio:\nSebuah stasiun radio FM mengudara pada frekuensi f = 100 MHz (1 × 10⁸ Hz). Berapa panjang gelombangnya?\n• λ = c / f = (3 × 10⁸ m/s) / (1 × 10⁸ Hz) = 3 meter.",
    reflectionQuestions: [
      "Mengapa komunikasi astronot di luar angkasa wajib memakai gelombang radio, bukan gelombang bunyi?",
      "Mengapa paparan sinar-X saat foto rontgen harus dibatasi seminimal mungkin?",
      "Urutkan warna cahaya tampak dari energi paling kecil hingga paling besar!",
    ],
    practiceTask:
      "Buatlah poster infografik mini tentang 7 pita spektrum elektromagnetik: urutkan dari gelombang radio hingga sinar gamma, tulis masing-masing 1 manfaat nyata dalam kehidupan modern, serta 1 catatan keselamatan untuk gelombang berenergi tinggi.",
  },
];
