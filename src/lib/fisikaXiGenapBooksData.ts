import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — Fisika Kelas XI Semester Genap
 * Mata Pelajaran: Fisika
 * Kelas XI · Fase F · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 5: Gelombang, Bunyi, dan Cahaya
 * - Bab 6: Kalor
 * - Bab 7: Termodinamika
 */
export const FISIKA_KELAS_XI_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 5 — Gelombang, Bunyi, dan Cahaya
  // =========================================================================
  {
    id: 'ba-fisika-xi-genap-bab5',
    subjectName: 'Fisika',
    chapterNumber: 5,
    chapterLabel: 'Bab 5 · Fisika Kelas XI (Genap)',
    title: 'Gelombang, Bunyi, dan Cahaya',
    bookField: 'Bab 5',
    bookGrade: 'XI',
    bookTheme: 'Bab 5 · Gelombang, Efek Doppler, Resonansi & Optik Gelombang',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Karakteristik dan superposisi gelombang, fenomena bunyi (efek Doppler, resonansi, pelayangan), serta gelombang cahaya (interferensi, difraksi, dan polarisasi).',
    coverKey: 'fisika_xi_genap_bab5',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XI',
    learningObjectives: [
      'Menjelaskan besaran dasar gelombang (λ, f, T, v), jenis gelombang, dan prinsip superposisi.',
      'Menganalisis gelombang bunyi meliputi cepat rambat, sumber bunyi, resonansi, pelayangan, dan efek Doppler.',
      'Menjelaskan gejala gelombang cahaya: interferensi celah ganda, difraksi kisi, dan polarisasi cahaya.',
      'Mengaitkan fenomena bunyi dan cahaya dengan aplikasi alat musik, USG, kacamata polaroid, dan komunikasi optik.',
    ],
    summary:
      'Musik yang menggetarkan hati, sirine ambulans yang berubah nada saat melintas, hingga warna pelangi pada gelembung sabun—semua lahir dari rambatan energi gelombang! Mari menyelami dunia getaran, akustik bunyi, dan keindahan sifat gelombang cahaya.',
    sections: [
      {
        heading: '1. Karakteristik, Jenis & Superposisi Gelombang',
        body:
          'Gelombang adalah getaran yang merambat membawa energi tanpa memindahkan mediumnya secara permanen. Hubungan utamanya:\n• v = λ · f = λ / T\ndengan v cepat rambat (m/s), λ panjang gelombang (m), f frekuensi (Hz), dan T periode (s).\n\nBerdasarkan arah rambat & getaran:\n• Transversal (getar ⊥ rambat): gelombang tali, air, cahaya.\n• Longitudinal (getar ∥ rambat): gelombang bunyi berupa rapatan & regangan.\n\nPrinsip Superposisi: bila dua gelombang bertemu di satu titik, simpangan totalnya adalah jumlah aljabar kedua simpangan (saling menguatkan/konstruktif atau melemahkan/destruktif).',
        highlights: [
          'Cepat Rambat: v = λ · f',
          'Transversal (⊥) & Longitudinal (∥)',
          'Superposisi → Interferensi Konstruktif/Destruktif',
        ],
        imageCaption: 'Gelombang air dan cahaya merambatkan energi membentuk pola riak simetris',
      },
      {
        heading: '2. Gelombang Bunyi, Sumber Bunyi & Resonansi',
        body:
          'Bunyi adalah gelombang longitudinal mekanik yang memerlukan medium (padat, cair, atau gas) untuk merambat. Cepat rambat bunyi di udara normal sekitar 340 m/s, dan merambat lebih cepat di zat padat.\n\nSumber bunyi menghasilkan nada-nada harmonik:\n• Dawai/senar gitar & pipa organa terbuka: fₙ = (n + 1) v / (2L).\n• Pipa organa tertutup: fₙ = (2n + 1) v / (4L).\n\nResonansi terjadi saat frekuensi sumber bunyi sama dengan frekuensi alami benda lain sehingga ikut bergetar kuat (misalnya kotak gitar dan kolom udara seruling). Pelayangan bunyi (f_p = |f₁ − f₂|) terjadi ketika dua bunyi berfrekuensi hampir sama berbunyi bersamaan.',
        highlights: [
          'Cepat Rambat di Udara ≈ 340 m/s',
          'Resonansi: Frekuensi Sama → Amplitudo Besar',
          'Pelayangan: f_pelayangan = |f₁ − f₂|',
        ],
        imageCaption: 'Getaran resonansi dan pola harmonik menentukan warna nada alat musik',
      },
      {
        heading: '3. Efek Doppler',
        body:
          'Pernah mendengar nada sirine ambulans terdengar lebih tinggi saat mendekat lalu tiba-tiba merendah ketika menjauh? Itulah Efek Doppler—perubahan frekuensi yang didengar akibat gerak relatif antara pendengar (P) dan sumber bunyi (S).\n\nPersamaannya:\n• f_p = [(v ± v_p) / (v ∓ v_s)] · f_s\n\nAturan tanda cepat & mudah diingat:\n• Pendengar mendekat → +v_p (menjauh → −v_p).\n• Sumber mendekat → −v_s (menjauh → +v_s).\n\nAplikasi modern: radar polisi lalu lintas, radar cuaca Doppler, serta USG pembuluh darah untuk mengukur aliran darah.',
        highlights: [
          'f_p = [(v ± v_p) / (v ∓ v_s)] · f_s',
          'Mendekat → Frekuensi Terdengar Lebih Tinggi',
          'Aplikasi: Radar Cuaca, Kecepatan & USG Medis',
        ],
        imageCaption: 'Rapatan muka gelombang memendek di arah gerak sumber sehingga nada terdengar lebih tinggi',
      },
      {
        heading: '4. Gelombang Cahaya: Interferensi, Difraksi & Polarisasi',
        body:
          'Tiga fenomena yang membuktikan cahaya bersifat sebagai gelombang transversal:\n\n• Interferensi Celah Ganda (Young): menghasilkan pola pita terang-gelap akibat beda lintasan. Pita terang: d sin θ = n·λ (n = 0, 1, 2...).\n• Difraksi: pelenturan cahaya ketika melewati celah sempit atau kisi. Kisi difraksi memisahkan cahaya putih menjadi spektrum warna (d sin θ = n·λ).\n• Polarisasi: pembatasan arah getar gelombang transversal pada satu bidang saja. Ini hanya terjadi pada gelombang transversal! Contoh penerapannya: kacamata polaroid anti-silau, layar LCD, dan filter lensa kamera.',
        highlights: [
          'Interferensi Young: Pola Terang-Gelap (d sin θ = nλ)',
          'Difraksi: Pelenturan Cahaya Melewati Celah/Kisi',
          'Polarisasi: Bukti Cahaya = Gelombang Transversal',
        ],
        imageCaption: 'Prisma optik memisahkan cahaya putih menjadi spektrum gelombang warna yang berbeda panjang gelombangnya',
      },
    ],
    artCards: [
      {
        badge: 'Gelombang',
        title: 'v = λ·f & Superposisi',
        detail: 'Membedakan gelombang transversal & longitudinal serta penguatan/pelemahan saat bertemu.',
      },
      {
        badge: 'Akustik',
        title: 'Doppler & Resonansi',
        detail: 'Perubahan nada akibat gerak relatif, resonansi kolom udara, dan pelayangan |f₁ − f₂|.',
      },
      {
        badge: 'Optik',
        title: 'Interferensi & Polarisasi',
        detail: 'Celah ganda Young, difraksi kisi, serta polarisasi kacamata polaroid dan layar LCD.',
      },
    ],
    keyConcepts: [
      { term: 'Panjang Gelombang (λ)', definition: 'Jarak satu gelombang penuh (satu bukit dan satu lembah atau satu rapatan dan regangan).' },
      { term: 'Superposisi', definition: 'Perpaduan dua gelombang atau lebih yang bertemu di suatu titik menghasilkan simpangan resultan.' },
      { term: 'Resonansi', definition: 'Ikut bergetarnya suatu benda karena dipengaruhi getaran lain yang berfrekuensi sama.' },
      { term: 'Pelayangan Bunyi', definition: 'Penguatan dan pelemahan bunyi secara periodik akibat selisih dua frekuensi yang berdekatan.' },
      { term: 'Efek Doppler', definition: 'Perubahan frekuensi bunyi yang diterima pendengar karena gerak relatif sumber dan pendengar.' },
      { term: 'Polarisasi', definition: 'Penyerapan atau penyaringan sebagian arah getar gelombang transversal sehingga tersisa satu arah getar.' },
    ],
    workedExample:
      'Contoh Soal — Efek Doppler Sirine Ambulans:\nMobil ambulans membunyikan sirine berfrekuensi f_s = 680 Hz sambil melaju mendekati pendengar diam (v_p = 0) dengan kecepatan v_s = 20 m/s. Jika cepat rambat bunyi v = 340 m/s:\n• Karena sumber mendekat, gunakan tanda (−) pada penyebut:\n  f_p = [340 / (340 − 20)] × 680 = (340 / 320) × 680 = 722,5 Hz.\nNada yang terdengar lebih tinggi dari nada asli sirine.',
    reflectionQuestions: [
      'Mengapa ledakan dahsyat di luar angkasa yang hampa udara tidak bisa kita dengar dari Bumi?',
      'Bagaimana cara menyetem (tuning) senar gitar memanfaatkan fenomena pelayangan bunyi?',
      'Mengapa polarisasi tidak mungkin terjadi pada gelombang bunyi di udara?',
    ],
    practiceTask:
      'Ambil keping CD/DVD bekas yang sudah tidak terpakai dan arahkan pantulan sinar senter atau cahaya jendela ke permukaannya. Amati pelangi warna hasil difraksi kisi mikroskopik CD tersebut, lalu foto dan jelaskan mengapa warna berbeda muncul pada sudut pandang berbeda.',
  },

  // =========================================================================
  // BAB 6 — Kalor
  // =========================================================================
  {
    id: 'ba-fisika-xi-genap-bab6',
    subjectName: 'Fisika',
    chapterNumber: 6,
    chapterLabel: 'Bab 6 · Fisika Kelas XI (Genap)',
    title: 'Kalor',
    bookField: 'Bab 6',
    bookGrade: 'XI',
    bookTheme: 'Bab 6 · Suhu, Perubahan Wujud, Pemuaian & Perpindahan Kalor',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Konsep suhu dan skala termometer, pengaruh kalor terhadap perubahan suhu, perubahan wujud zat, pemuaian, serta tiga mekanisme perpindahan kalor (konduksi, konveksi, dan radiasi).',
    coverKey: 'fisika_xi_genap_bab6',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XI',
    learningObjectives: [
      'Membedakan suhu dan kalor serta mengonversi skala termometer (Celcius, Reamur, Fahrenheit, dan Kelvin).',
      'Menghitung kalor pada perubahan suhu (Q = m·c·ΔT), perubahan wujud (Q = m·L), dan menerapkan Asas Black.',
      'Menganalisis pemuaian panjang, luas, dan volume zat akibat kenaikan suhu dalam teknologi.',
      'Menjelaskan serta menghitung laju perpindahan kalor secara konduksi, konveksi, dan radiasi.',
    ],
    summary:
      'Mengapa sendok logam terasa panas saat mengaduk teh, rel kereta api diberi celah sambungan, dan termos mampu menjaga air tetap hangat sepanjang hari? Semua jawabannya berpusat pada sifat kalor—energi termal yang senantiasa mengalir dari suhu tinggi ke suhu rendah.',
    sections: [
      {
        heading: '1. Suhu & Skala Termometer',
        body:
          'Suhu adalah ukuran derajat panas atau dingin suatu benda (indikator energi kinetik rata-rata partikel), sedangkan kalor (Q) adalah energi yang berpindah karena perbedaan suhu.\n\nPerbandingan empat skala termometer umum (antara titik beku dan titik didih air):\n• C : R : (F − 32) : (K − 273) = 5 : 4 : 9 : 5\n\nSatuan suhu internasional (SI) adalah Kelvin (K), dengan K = °C + 273. Titik 0 K (−273,15 °C) dikenal sebagai nol mutlak, yaitu kondisi ketika gerak termal partikel mencapai minimum.',
        highlights: [
          'Suhu = Derajat Panas · Kalor = Energi Mengalir',
          'C : R : (F − 32) = 5 : 4 : 9',
          'Satuan SI: Kelvin (K = °C + 273)',
        ],
        imageCaption: 'Skala termometer menerjemahkan pemuaian zat termometrik menjadi angka suhu standar',
      },
      {
        heading: '2. Pengaruh Kalor: Perubahan Suhu, Wujud & Asas Black',
        body:
          'Ketika zat menerima atau melepas kalor:\n• Mengubah suhu: Q = m · c · ΔT (c = kalor jenis zat, J/kg·°C).\n• Mengubah wujud (suhu TETAP): Q = m · L (L = kalor laten lebur/uap).\n\nKetika dua zat berbeda suhu dicampurkan dalam sistem terisolasi, berlaku Asas Black (kekekalan energi):\n• Q_lepas = Q_terima\n\nContoh menarik: air memiliki kalor jenis sangat tinggi (≈ 4.200 J/kg·°C), sehingga lautan stabil suhunya dan air efektif dipakai sebagai pendingin radiator mesin.',
        highlights: [
          'Ubah Suhu: Q = m·c·ΔT',
          'Ubah Wujud (ΔT = 0): Q = m·L',
          'Asas Black: Q_lepas = Q_terima',
        ],
        imageCaption: 'Es yang mencair menyerap kalor laten tanpa menaikkan suhunya hingga seluruhnya menjadi cair',
      },
      {
        heading: '3. Pemuaian Zat Padat, Cair & Gas',
        body:
          'Saat suhu meningkat, partikel benda bergetar lebih kuat sehingga jarak rata-rata antarpartikel melebar—disebut pemuaian.\n\n• Muai panjang: ΔL = L₀ · α · ΔT\n• Muai luas: ΔA = A₀ · β · ΔT  (β ≈ 2α)\n• Muai volume: ΔV = V₀ · γ · ΔT  (γ ≈ 3α)\n\nAplikasi cerdik di kehidupan nyata: celah sambungan rel kereta dan jembatan, kabel listrik yang dipasang sedikit kendur, serta keping bimetal pada setrika otomatis dan alarm kebakaran.',
        highlights: [
          'Panjang: ΔL = L₀·α·ΔT',
          'Luas (β ≈ 2α) & Volume (γ ≈ 3α)',
          'Aplikasi: Celah Rel, Jembatan & Bimetal',
        ],
        imageCaption: 'Gradasi warna batang logam memperlihatkan perbedaan suhu yang memicu pemuaian termal',
      },
      {
        heading: '4. Konduksi, Konveksi & Radiasi',
        body:
          'Kalor berpindah melalui tiga mekanisme utama:\n\n1) Konduksi (zat padat, tanpa perpindahan partikel):\n• H = Q/t = k · A · ΔT / L\nLogam adalah konduktor baik; kayu dan styrofoam isolator.\n2) Konveksi (zat cair/gas, disertai perpindahan massa fluida):\n• H = h · A · ΔT\nContoh: angin darat-laut, arus air panas di panci, ventilasi ruangan.\n3) Radiasi (tanpa medium, gelombang elektromagnetik):\n• P = e · σ · A · T⁴  (Hukum Stefan–Boltzmann, σ ≈ 5,67 × 10⁻⁸ W/m²·K⁴).\nContoh: panas matahari sampai ke Bumi dan kehangatan api unggun.',
        highlights: [
          'Konduksi: Zat Padat (k·A·ΔT/L)',
          'Konveksi: Aliran Fluida Panas-Dingin',
          'Radiasi: Tanpa Medium (e·σ·A·T⁴)',
        ],
        imageCaption: 'Arus konveksi berputar di dalam labu cairan, konduksi merambat di batang logam, dan radiasi memancar keluar',
      },
    ],
    artCards: [
      {
        badge: 'Termometri',
        title: 'Suhu & Kalor',
        detail: 'Konversi C:R:(F−32) = 5:4:9, Kelvin K = °C + 273, serta kalor jenis & Asas Black.',
      },
      {
        badge: 'Pemuaian',
        title: 'α, β = 2α, γ = 3α',
        detail: 'Memperhitungkan penambahan panjang, luas, dan volume pada konstruksi jembatan dan rel.',
      },
      {
        badge: 'Perpindahan',
        title: '3 Jalur Kalor',
        detail: 'Konduksi pada padat, konveksi pada fluida, dan radiasi tanpa medium (Stefan–Boltzmann).',
      },
    ],
    keyConcepts: [
      { term: 'Kalor Jenis (c)', definition: 'Banyaknya kalor yang dibutuhkan untuk menaikkan suhu 1 kg zat sebesar 1 °C atau 1 K.' },
      { term: 'Kalor Laten (L)', definition: 'Kalor yang diserap atau dilepas untuk mengubah wujud 1 kg zat tanpa mengubah suhunya.' },
      { term: 'Asas Black', definition: 'Kalor yang dilepas benda bersuhu tinggi sama dengan kalor yang diterima benda bersuhu rendah.' },
      { term: 'Koefisien Muai Panjang (α)', definition: 'Fraksi pertambahan panjang suatu zat padat untuk setiap kenaikan suhu 1 °C.' },
      { term: 'Konveksi', definition: 'Perpindahan kalor yang disertai perpindahan massa partikel zat cair atau gas.' },
      { term: 'Radiasi Termal', definition: 'Pancaran energi panas berupa gelombang elektromagnetik yang tidak memerlukan medium.' },
    ],
    workedExample:
      'Contoh Soal — Asas Black:\nAir panas bermassa 0,2 kg bersuhu 80 °C dicampurkan dengan air dingin 0,3 kg bersuhu 20 °C di wadah terisolasi. Berapa suhu campurannya (T_c)?\n• Q_lepas = Q_terima  (c air saling coret)\n• 0,2 × (80 − T_c) = 0,3 × (T_c − 20)\n• 16 − 0,2 T_c = 0,3 T_c − 6  →  22 = 0,5 T_c  →  T_c = 44 °C.',
    reflectionQuestions: [
      'Mengapa pada suhu sama di pagi hari, gagang pintu logam terasa lebih dingin daripada daun pintu kayu?',
      'Bagaimana desain termos vacuum-flask menghambat ketiga cara perpindahan kalor sekaligus?',
      'Mengapa pakaian berwarna putih lebih nyaman dipakai di bawah terik matahari dibanding warna hitam?',
    ],
    practiceTask:
      'Susun laporan singkat perbandingan 3 benda di rumahmu (misalnya termos, wajan logam, dan pendingin kulkas). Untuk setiap benda, identifikasi bagian mana yang berperan sebagai konduktor, isolator, serta cara perpindahan kalor yang dioptimalkan atau dicegah.',
  },

  // =========================================================================
  // BAB 7 — Termodinamika
  // =========================================================================
  {
    id: 'ba-fisika-xi-genap-bab7',
    subjectName: 'Fisika',
    chapterNumber: 7,
    chapterLabel: 'Bab 7 · Fisika Kelas XI (Genap)',
    title: 'Termodinamika',
    bookField: 'Bab 7',
    bookGrade: 'XI',
    bookTheme: 'Bab 7 · Gas Ideal, Proses p-V, Hukum Termodinamika & Mesin Kalor',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Sifat gas ideal, sistem dan lingkungan, usaha pada diagram p-V, proses isobarik-isokhorik-isotermal-adiabatik, Hukum ke-0, I, II Termodinamika, mesin kalor, dan pompa kalor.',
    coverKey: 'fisika_xi_genap_bab7',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas XI',
    learningObjectives: [
      'Menerapkan persamaan keadaan gas ideal (PV = nRT) serta membedakan sistem dan lingkungan.',
      'Menghitung usaha (W) dari diagram p-V pada proses isobarik, isokhorik, isotermal, dan adiabatik.',
      'Menjelaskan Hukum ke-0, Hukum I (Q = ΔU + W), dan Hukum II Termodinamika (entropi & arah proses alami).',
      'Menghitung efisiensi mesin kalor, siklus Carnot, serta koefisien performansi (COP) mesin pendingin/pompa kalor.',
    ],
    summary:
      'Dari mesin sepeda motor, pembangkit listrik tenaga uap, hingga kulkas di dapur dan AC di ruang kelas—semuanya bekerja mengikuti hukum agung Termodinamika. Bab penutup ini menguak cara mengubah energi panas menjadi kerja mekanik dan memahami batas efisiensi alam semesta.',
    sections: [
      {
        heading: '1. Gas Ideal, Sistem & Lingkungan',
        body:
          'Dalam termodinamika, bagian yang diamati disebut sistem (misalnya gas di dalam silinder piston), sedangkan segala sesuatu di luarnya disebut lingkungan. Gas ideal dimodelkan memenuhi persamaan keadaan:\n\n• P · V = n · R · T = N · k · T\ndengan P tekanan (Pa), V volume (m³), n jumlah mol, R = 8,314 J/mol·K, dan T suhu mutlak (K).\n\nEnergi dalam (U) gas ideal monoatomik hanya bergantung pada suhu mutlaknya: U = (3/2) nRT.',
        highlights: [
          'Persamaan Gas Ideal: PV = nRT',
          'Sistem (Diamati) vs Lingkungan (Sekitar)',
          'Energi Dalam Monoatomik: U = 3/2 nRT',
        ],
        imageCaption: 'Variabel tekanan (P), volume (V), dan suhu (T) menentukan keadaan termodinamika suatu gas',
      },
      {
        heading: '2. Usaha Diagram p-V & Empat Proses Termodinamika',
        body:
          'Usaha yang dilakukan gas (W) pada diagram p-V sama dengan LUAS daerah di bawah kurva proses (W = ∫ p dV). Gas melakukan usaha (W > 0) saat memuai.\n\nEmpat proses utama:\n• Isobarik (P tetap): W = P · (V₂ − V₁).\n• Isokhorik (V tetap): W = 0 (tidak ada luas kurva); semua kalor mengubah energi dalam.\n• Isotermal (T tetap, ΔU = 0): W = nRT ln(V₂ / V₁).\n• Adiabatik (Q = 0, terisolasi): P·V^γ = konstan; pemuaian cepat menurunkan suhu gas.',
        highlights: [
          'Usaha W = Luas Daerah Bawah Kurva p-V',
          'Isobarik (P tetap) · Isokhorik (V tetap, W=0)',
          'Isotermal (T tetap, ΔU=0) · Adiabatik (Q=0)',
        ],
        imageCaption: 'Keempat kurva pada diagram p-V menunjukkan jalur berbeda antara tekanan dan volume gas',
      },
      {
        heading: '3. Hukum ke-0, I & II Termodinamika',
        body:
          '• Hukum ke-0 (Kesetimbangan Termal): Jika A setimbang termal dengan C dan B setimbang dengan C, maka A setimbang dengan B. Inilah dasar cara kerja termometer.\n• Hukum I (Kekekalan Energi): Q = ΔU + W.\n  - Q (+) jika sistem menerima kalor; (−) melepas kalor.\n  - W (+) jika gas memuai/melakukan usaha; (−) dimampatkan.\n• Hukum II (Arah Proses & Entropi): Kalor secara alami mengalir dari benda panas ke dingin, tidak pernah sebaliknya tanpa usaha luar. Entropi (derajat ketidakteraturan sistem terisolasi) cenderung bertambah; tidak mungkin ada mesin kalor yang 100% mengubah panas menjadi usaha.',
        highlights: [
          'Hukum ke-0: Dasar Pengukuran Suhu',
          'Hukum I: Q = ΔU + W (Kekekalan Energi)',
          'Hukum II: Arah Aliran Panas & Batas Efisiensi',
        ],
        imageCaption: 'Tidak ada mesin kalor di alam yang mampu beroperasi dengan efisiensi mutlak 100%',
      },
      {
        heading: '4. Mesin Kalor, Siklus Carnot & Pompa Kalor',
        body:
          'Mesin kalor (seperti mesin mobil & turbin uap) menyerap kalor Q₁ dari tandon panas T₁, menghasilkan usaha W = Q₁ − Q₂, dan membuang sisa Q₂ ke tandon dingin T₂.\n• Efisiensi mesin: η = (W / Q₁) × 100% = (1 − Q₂/Q₁) × 100%.\n• Batas ideal Carnot: η_maks = (1 − T₂/T₁) × 100% (T dalam Kelvin!).\n\nMesin Pendingin & Pompa Kalor (kulkas/AC) bekerja terbalik: memakai usaha W untuk memindahkan kalor dari ruangan dingin ke luar yang panas. Kinerjanya diukur dengan Koefisien Performansi:\n• Kulkas/Pendingin: COP = Q₂ / W = T₂ / (T₁ − T₂) (ideal).',
        highlights: [
          'Efisiensi: η = W / Q₁ × 100%',
          'Carnot Maksimum: η = 1 − T₂/T₁ (Kelvin)',
          'AC / Kulkas: COP = Q₂ / W',
        ],
        imageCaption: 'Siklus tertutup mesin Carnot memadukan dua proses isotermal dan dua proses adiabatik',
      },
    ],
    artCards: [
      {
        badge: 'Diagram p-V',
        title: '4 Proses Gas Ideal',
        detail: 'Isobarik (P tetap), isokhorik (W = 0), isotermal (ΔU = 0), dan adiabatik (Q = 0).',
      },
      {
        badge: 'Hukum Alam',
        title: 'Hukum ke-0, I & II',
        detail: 'Kesetimbangan termal, kekekalan energi Q = ΔU + W, serta batas entropi dan efisiensi.',
      },
      {
        badge: 'Mesin',
        title: 'Carnot & Pompa Kalor',
        detail: 'Efisiensi mesin η = 1 − T₂/T₁ (Kelvin) dan prinsip kerja kulkas/AC dengan COP = Q₂/W.',
      },
    ],
    keyConcepts: [
      { term: 'Isobarik & Isokhorik', definition: 'Proses pada tekanan tetap (isobarik) dan proses pada volume tetap dengan W = 0 (isokhorik).' },
      { term: 'Isotermal & Adiabatik', definition: 'Proses bersuhu tetap (ΔU = 0) dan proses tanpa pertukaran kalor dengan lingkungan (Q = 0).' },
      { term: 'Energi Dalam (U)', definition: 'Total energi kinetik dan potensial seluruh partikel penyusun sistem.' },
      { term: 'Entropi', definition: 'Ukuran derajat ketidakteraturan energi dalam sistem termodinamika.' },
      { term: 'Siklus Carnot', definition: 'Siklus mesin kalor ideal paling efisien yang terdiri atas dua proses isotermal dan dua adiabatik.' },
      { term: 'Pompa Kalor / Pendingin', definition: 'Mesin yang menggunakan usaha luar untuk memindahkan kalor dari tandon dingin ke tandon panas.' },
    ],
    workedExample:
      'Contoh Soal — Efisiensi Mesin Carnot:\nSebuah mesin Carnot bekerja di antara tandon suhu tinggi T₁ = 600 K dan suhu rendah T₂ = 300 K. Jika mesin menyerap kalor Q₁ = 2.000 J tiap siklus, hitung efisiensi dan usaha yang dihasilkan!\n• η = (1 − T₂ / T₁) × 100% = (1 − 300 / 600) × 100% = 50%.\n• Usaha: W = η × Q₁ = 0,5 × 2.000 = 1.000 Joule.\nSisa kalor Q₂ = 1.000 Joule terbuang ke lingkungan.',
    reflectionQuestions: [
      'Mengapa saat menggunakan rumus efisiensi Carnot suhu wajib diubah ke Kelvin terlebih dahulu?',
      'Bagaimana cara menurunkan energi yang terbuang pada mesin kendaraan bermotor agar lebih hemat bahan bakar?',
      'Mengapa membiarkan pintu kulkas terbuka tidak akan mendinginkan seluruh ruangan dapur?',
    ],
    practiceTask:
      'Gambar sebuah diagram p-V rapi pada buku catatan yang menampilkan empat garis proses berbeda dari titik awal yang sama (isobarik, isokhorik, isotermal, adiabatik). Beri arsiran pada luas usaha proses isobarik dan tuliskan contoh nyata masing-masing proses di sekitar kita.',
  },
];
