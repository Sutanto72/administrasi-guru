import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 2 Buku Bacaan Siswa Bergambar Resmi — Biologi Kelas XII Semester Genap
 * Mata Pelajaran: Biologi
 * Kelas XII · Fase F · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 * Tema Semester: Evolusi & Inovasi Bioteknologi
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 3: Evolusi
 * - Bab 4: Inovasi Bioteknologi
 */
export const BIOLOGI_KELAS_XII_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 3 — Evolusi
  // =========================================================================
  {
    id: 'ba-biologi-xii-genap-bab3',
    subjectName: 'Biologi',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Biologi Kelas XII (Genap)',
    title: 'Evolusi',
    bookField: 'Bab 3',
    bookGrade: 'XII',
    bookTheme: 'Bab 3 · Bukti Evolusi, Seleksi Alam, Teori Lamarck-Darwin & Hukum Hardy-Weinberg',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Menelusuri jejak fosil, adaptasi burung finch, perbandingan teori Darwin dan Lamarck, mekanisme spesiasi, serta perhitungan kesetimbangan alel Hardy-Weinberg.',
    coverKey: 'biologi_xii_genap_bab3',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XII',
    learningObjectives: [
      'Menjelaskan bukti-bukti ilmiah evolusi dari fosil, anatomi perbandingan (homologi-analogi), embriologi, dan biokimia/DNA.',
      'Membandingkan konsep evolusi menurut Jean-Baptiste Lamarck, Charles Darwin, dan Sintesis Modern (Neo-Darwinisme).',
      'Menganalisis mekanisme evolusi melalui seleksi alam, mutasi, genetic drift, aliran gen, dan isolasi reproduksi (spesiasi).',
      'Menerapkan persamaan Hukum Hardy-Weinberg untuk menghitung frekuensi alel dan genotipe dalam populasi.',
    ],
    summary:
      'Mengapa paruh burung kutilang di kepulauan terpencil bisa berbeda bentuk sesuai makanannya? Bagaimana sirip paus, sayap kelelawar, dan tangan manusia memiliki susunan tulang yang serupa? Mari kita jelajahi kisah perubahan makhluk hidup lintas jutaan tahun melalui lensa sains!',
    sections: [
      {
        heading: '1. Mengenal Evolusi & Perbandingan Lamarck vs Darwin',
        body:
          'Evolusi adalah perubahan frekuensi alel dan sifat terwariskan dalam suatu populasi dari generasi ke generasi dalam rentang waktu panjang.\n\n• Jean-Baptiste Lamarck ("Use and Disuse"): berpendapat organ yang sering dipakai akan berkembang dan diwariskan ke keturunan (misal jerapah meregangkan leher). Teori ini ditolak karena sifat yang didapat dari latihan tidak mengubah DNA sel kelamin.\n• Charles Darwin (Seleksi Alam): dalam populasi selalu ada variasi alami. Individu dengan sifat paling sesuai (adaptif) terhadap lingkungan berpeluang lebih besar bertahan hidup, bereproduksi, dan mewariskan sifat tersebut.\n• Weismann & Sintesis Modern: menggabungkan seleksi alam Darwin dengan genetika Mendel dan biologi molekuler — perubahan diwariskan melalui gen pada sel gamet.',
        highlights: [
          'Lamarck: Sifat Latihan Diwariskan (Ditolak)',
          'Darwin: Variasi + Seleksi Alam = Bertahan Hidup',
          'Sintesis Modern: Evolusi = Perubahan Frekuensi Alel',
        ],
        imageCaption: 'Variasi bentuk paruh burung menjadi bukti klasik adaptasi terhadap sumber pakan berbeda',
      },
      {
        heading: '2. Petunjuk & Bukti Ilmiah Evolusi',
        body:
          'Para ilmuwan memadukan berbagai bukti lintas disiplin:\n• Paleontologi (Fosil): lapisan batuan sedimen merekam urutan perubahan makhluk hidup dari bentuk sederhana ke kompleks (contoh fosil evolusi kuda dari Eohippus berukuran kecil berjari empat ke Equus modern).\n• Anatomi Perbandingan:\n  – Homologi: asal embrio dan kerangka dasar sama, fungsi berbeda (tangan manusia, sayap kelelawar, sirip paus).\n  – Analogi: asal struktur berbeda, fungsi sama karena adaptasi serupa (sayap burung vs sayap kupu-kupu).\n• Embriologi Perbandingan: embrio awal ikan, amfibi, burung, dan mamalia memiliki celah faring dan ekor serupa.\n• Biologi Molekuler: kesamaan urutan DNA dan protein sitokrom-c mengungkap tingkat kekerabatan antarspesies secara sangat akurat.',
        highlights: [
          'Homologi: Asal Sama, Fungsi Berbeda',
          'Analogi: Asal Berbeda, Fungsi Sama',
          'DNA & Fosil Saling Menguatkan Pohon Kekerabatan',
        ],
        imageCaption: 'Lapisan batuan purba menyimpan arsip fosil yang berurutan sesuai umur geologisnya',
      },
      {
        heading: '3. Mekanisme Evolusi & Terbentuknya Spesies Baru (Spesiasi)',
        body:
          'Lima kekuatan utama pengubah frekuensi gen dalam populasi:\n1. Seleksi Alam (contoh klasik: ngengat Biston betularia gelap menjadi dominan di era jelaga revolusi industri Inggris).\n2. Mutasi (sumber utama alel baru).\n3. Genetic Drift (perubahan acak akibat bencana/populasi kecil, seperti bottleneck effect).\n4. Aliran Gen (Gene Flow / migrasi individu antarpopulasi).\n5. Perkawinan Tidak Acak.\n\nSpesiasi (munculnya spesies baru) sering diawali isolasi geografis (alopatrik) seperti gunung, laut, atau sungai yang memisahkan dua populasi, diikuti isolasi reproduksi (perbedaan musim kawin, perilaku, atau ketidakcocokan kromosom) sehingga keduanya tak lagi dapat menghasilkan keturunan fertil.',
        highlights: [
          'Biston betularia: Bukti Nyata Seleksi Alam',
          'Isolasi Geografis → Isolasi Reproduksi → Spesiasi',
          'Genetic Drift Kuat pada Populasi Kecil',
        ],
        imageCaption: 'Hambatan geografis memisahkan populasi sehingga berevolusi menjadi dua spesies berbeda',
      },
      {
        heading: '4. Hukum Kesetimbangan Hardy-Weinberg',
        body:
          'Jika TIDAK ada evolusi (frekuensi alel konstan dari generasi ke generasi), berlaku persamaan:\n• Frekuensi alel:  p + q = 1\n• Frekuensi genotipe:  p² + 2pq + q² = 1\nKeterangan: p = frekuensi alel dominan (A); q = frekuensi alel resesif (a); p² = homozigot dominan (AA); 2pq = heterozigot (Aa); q² = homozigot resesif (aa).\n\nLima syarat mutlak kesetimbangan Hardy-Weinberg:\n1) Ukuran populasi sangat besar.\n2) Perkawinan terjadi secara acak.\n3) Tidak ada mutasi.\n4) Tidak ada migrasi (aliran gen).\n5) Tidak ada seleksi alam.\n\nDi alam nyata, syarat ini hampir tak pernah terpenuhi sekaligus — sehingga persamaan ini menjadi tolok ukur untuk mendeteksi terjadinya evolusi!',
        highlights: [
          'p + q = 1  dan  p² + 2pq + q² = 1',
          'Selalu Mulai Hitung dari Individu Resesif (q²)',
          '5 Syarat: Populasi Besar, Acak, Tanpa Mutasi/Migrasi/Seleksi',
        ],
        imageCaption: 'Pohon kehidupan bercabang menggambarkan keterhubungan seluruh keanekaragaman hayati di Bumi',
      },
    ],
    artCards: [
      {
        badge: 'Bukti Sains',
        title: 'Homologi, Analogi & Rekaman Fosil',
        detail: 'Jejak anatomi tulang dan lapisan batuan menjelaskan adaptasi jutaan tahun.',
      },
      {
        badge: 'Mekanisme',
        title: 'Seleksi Alam & Isolasi Spesiasi',
        detail: 'Perbedaan lingkungan menyaring sifat adaptif hingga terbentuk spesies baru.',
      },
      {
        badge: 'Matematika Populasi',
        title: 'Persamaan Hardy-Weinberg',
        detail: 'Alat ukur statistik untuk mengetahui apakah frekuensi gen suatu populasi berubah.',
      },
    ],
    keyConcepts: [
      { term: 'Seleksi Alam', definition: 'Proses ketika individu dengan sifat paling adaptif bertahan lebih baik dan mewariskan gennya.' },
      { term: 'Homologi', definition: 'Organ yang berasal dari struktur dasar embrio sama namun beradaptasi untuk fungsi berbeda.' },
      { term: 'Spesiasi Alopatrik', definition: 'Pembentukan spesies baru karena populasi terpisah penghalang geografis.' },
      { term: 'Genetic Drift', definition: 'Perubahan frekuensi alel secara kebetulan pada populasi berukuran kecil.' },
      { term: 'Fosil Indeks', definition: 'Fosil spesies khas yang hidup singkat namun tersebar luas untuk menentukan umur lapisan batuan.' },
      { term: 'Hukum Hardy-Weinberg', definition: 'Model kesetimbangan frekuensi alel dan genotipe dalam populasi ideal tanpa evolusi.' },
    ],
    workedExample:
      'Contoh Soal Hukum Hardy-Weinberg:\nDi sebuah desa berpenduduk 10.000 jiwa, terdapat 100 orang albino (resesif aa). Berapa perkiraan jumlah penduduk normal pembawa sifat (carrier, Aa)?\n\nLangkah 1: Hitung q² = 100 / 10.000 = 0,01\nLangkah 2: Hitung q = √0,01 = 0,1\nLangkah 3: Hitung p = 1 − q = 1 − 0,1 = 0,9\nLangkah 4: Persentase carrier (2pq) = 2 × 0,9 × 0,1 = 0,18 (18%)\nLangkah 5: Jumlah penduduk carrier = 0,18 × 10.000 = 1.800 orang.',
    reflectionQuestions: [
      'Mengapa bakteri dapat dengan cepat menjadi kebal (resisten) terhadap antibiotik jika obat tidak dihabiskan sesuai resep?',
      'Berikan contoh 1 pasangan organ homologi dan 1 pasangan organ analogi yang pernah kamu lihat!',
      'Mengapa populasi hewan langka yang tinggal sedikit (seperti badak Jawa) sangat rentan terhadap genetic drift?',
    ],
    practiceTask:
      'Buat poster mini atau tabel analisis kasus nyata evolusi modern (pilih salah satu: resistensi antibiotik pada bakteri, ngengat Biston betularia, atau beragam paruh burung finch) lengkap dengan faktor pendorong dan dampaknya bagi manusia.',
  },

  // =========================================================================
  // BAB 4 — Inovasi Bioteknologi
  // =========================================================================
  {
    id: 'ba-biologi-xii-genap-bab4',
    subjectName: 'Biologi',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · Biologi Kelas XII (Genap)',
    title: 'Inovasi Bioteknologi',
    bookField: 'Bab 4',
    bookGrade: 'XII',
    bookTheme: 'Bab 4 · Bioteknologi Konvensional, Rekayasa Genetika, Kultur Jaringan & Bioetika',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Mengenal evolusi bioteknologi dari fermentasi tempe dan tapai tradisional hingga insulin rekombinan, kultur jaringan, CRISPR, PCR, serta pertimbangan bioetika.',
    coverKey: 'biologi_xii_genap_bab4',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XII',
    learningObjectives: [
      'Membedakan prinsip kerja, keunggulan, dan keterbatasan bioteknologi konvensional dan bioteknologi modern.',
      'Mengidentifikasi mikroorganisme beserta produknya dalam bioteknologi pangan lokal Indonesia.',
      'Menjelaskan tahapan rekayasa genetika (DNA rekombinan), kultur jaringan tumbuhan, kloning, hibridoma, dan PCR.',
      'Mengevaluasi manfaat serta risiko dampak lingkungan, kesehatan, sosial, dan bioetika produk bioteknologi.',
    ],
    summary:
      'Tahukah kamu bahwa tempe goreng di kantin sekolah dan suntikan insulin penyelamat nyawa penderita diabetes berasal dari satu rumpun ilmu yang sama? Inilah Bioteknologi: pemanfaatan makhluk hidup, sel, atau enzimnya untuk menghasilkan barang dan jasa bermanfaat bagi masa depan manusia!',
    sections: [
      {
        heading: '1. Bioteknologi Konvensional vs Modern',
        body:
          '• Bioteknologi Konvensional: memanfaatkan mikroorganisme secara utuh melalui fermentasi alami, peralatan sederhana, tanpa mengubah DNA. Contoh khas Indonesia:\n  – Tempe: kedelai + jamur Rhizopus oligosporus.\n  – Tapai singkong/ketan: ragi Saccharomyces cerevisiae.\n  – Yoghurt: susu + Lactobacillus bulgaricus & Streptococcus thermophilus.\n  – Nata de coco: air kelapa + Acetobacter xylinum.\n  – Kecap & Tauco: kedelai + Aspergillus wentii.\n\n• Bioteknologi Modern: menerapkan prinsip biologi molekuler, rekayasa genetika, alat presisi tinggi, steril, serta mampu memodifikasi atau memindahkan gen lintas spesies (transgenik) untuk produksi massal.',
        highlights: [
          'Konvensional: Fermentasi Utuh (Tempe, Tapai, Yoghurt)',
          'Modern: Rekayasa Gen, Presisi Tinggi & Steril',
          'Acetobacter xylinum → Nata de Coco (Lokal Lampung!)',
        ],
        imageCaption: 'Bioreaktor modern memungkinkan kultur mikroorganisme penghasil obat berjalan steril dan terkontrol',
      },
      {
        heading: '2. Rekayasa Genetika (DNA Rekombinan) & CRISPR',
        body:
          'Salah satu terobosan terbesar bioteknologi modern adalah produksi insulin manusia memakai bakteri Escherichia coli:\n1. Isolasi gen target (gen insulin dari DNA manusia) dan plasmid bakteri (vektor).\n2. Pemotongan dengan enzim restriksi endonuklease (gunting molekuler) pada urutan basa spesifik.\n3. Penyambungan gen insulin ke plasmid oleh enzim DNA ligase (lem molekuler).\n4. Transformasi: plasmid rekombinan dimasukkan ke sel E. coli.\n5. Kloning & produksi massal insulin di dalam bioreaktor.\n\nKini hadir pula teknologi CRISPR-Cas9 yang mampu menyunting DNA dengan ketepatan tinggi untuk mengatasi penyakit genetik dan merakit varietas tanaman tahan hama atau kekeringan (misal Golden Rice kaya beta-karoten / provitamin A).',
        highlights: [
          'Restriksi = Gunting DNA · DNA Ligase = Lem DNA',
          'Plasmid Bakteri Sebagai Vektor Pembawa Gen',
          'Golden Rice & Insulin Rekombinan Selamatkan Jutaan Jiwa',
        ],
        imageCaption: 'Teknologi rekayasa DNA membuka peluang terapi medis dan ketahanan pangan masa depan',
      },
      {
        heading: '3. Kultur Jaringan, Hibridoma, Kloning & PCR',
        body:
          'Teknik andalan bioteknologi modern lainnya:\n• Kultur Jaringan (Mikropropagasi): memanfaatkan sifat totipotensi sel tumbuhan untuk menghasilkan ribuan bibit seragam, bebas penyakit, dan cepat (sangat cocok untuk pisang cavendish, anggrek, dan sawit unggul).\n• Teknologi Hibridoma: meleburkan sel limfosit B penghasil antibodi dengan sel kanker mieloma untuk memproduksi antibodi monoklonal (mendeteksi kehamilan dan melawan sel kanker).\n• PCR (Polymerase Chain Reaction): menggandakan segmen DNA spesifik jutaan kali dalam hitungan jam untuk tes diagnostik penyakit maupun forensik sidik jari DNA.\n• Kloning Nukleus (seperti domba Dolly): memindahkan inti sel somatik ke sel telur tanpa inti.',
        highlights: [
          'Kultur Jaringan: Totipotensi → Ribuan Bibit Seragam',
          'Hibridoma: Penghasil Antibodi Monoklonal Presisi',
          'PCR: Fotokopi DNA Jutaan Kali untuk Diagnostik & Forensik',
        ],
        imageCaption: 'Tunas hijau mungil dapat ditumbuhkan secara steril dari sepotong kecil jaringan induk',
      },
      {
        heading: '4. Dampak, Keamanan Hayati & Bioetika',
        body:
          'Setiap teknologi maju memerlukan kebijaksanaan penggunaannya:\n• Dampak Positif: peningkatan gizi & hasil panen (padi tahan wereng), obat tepat sasaran (insulin, vaksin rekombinan), pengolahan limbah (bioremediasi minyak oleh bakteri Pseudomonas putida), serta energi ramah lingkungan (biogas/bioetanol).\n• Potensi Risiko: berkurangnya keanekaragaman hayati jika hanya ditanam satu varietas transgenik, potensi alergi pada pangan GMO tertentu, ketergantungan petani pada paten benih perusahaan besar, dan dilema etis kloning manusia.\n• Prinsip Bioetika: penelitian wajib transparan, melewati uji keamanan hayati (BPOM/KLHK), berlabel jelas, dan mengutamakan kesejahteraan manusia serta kelestarian alam.',
        highlights: [
          'Bioremediasi: Mikroba Pengurai Limbah & Tumpahan Minyak',
          'Uji Keamanan Hayati & Pelabelan Wajib untuk GMO',
          'Bioetika Menjaga Batas Moral Ilmu Pengetahuan',
        ],
        imageCaption: 'Inovasi bioteknologi harus berjalan berdampingan dengan keselamatan lingkungan dan etika kemanusiaan',
      },
    ],
    artCards: [
      {
        badge: 'Pangan Lokal',
        title: 'Fermentasi Nusantara',
        detail: 'Tempe, tapai, kecap, dan nata de coco adalah contoh sukses bioteknologi konvensional sehari-hari.',
      },
      {
        badge: 'Kesehatan',
        title: 'Insulin Rekombinan & Antibodi',
        detail: 'Teknologi DNA rekombinan dan hibridoma melahirkan obat modern yang aman dan terjangkau.',
      },
      {
        badge: 'Masa Depan',
        title: 'Kultur Jaringan & Bioetika',
        detail: 'Memperbanyak bibit unggul secara masal sembari menjaga keanekaragaman hayati dan etika.',
      },
    ],
    keyConcepts: [
      { term: 'Plasmid', definition: 'Molekul DNA melingkar kecil di luar kromosom bakteri yang dipakai sebagai vektor rekayasa gen.' },
      { term: 'Enzim Restriksi', definition: 'Enzim "gunting molekuler" pemotong untai DNA pada titik pengenalan tertentu.' },
      { term: 'Totipotensi', definition: 'Kemampuan satu sel tumbuhan hidup untuk tumbuh menjadi satu individu tumbuhan utuh kembali.' },
      { term: 'Transgenik (GMO)', definition: 'Organisme yang telah disisipi gen asing dari spesies lain untuk memperoleh sifat unggul.' },
      { term: 'Bioremediasi', definition: 'Penggunaan mikroorganisme untuk membersihkan polutan berbahaya dari tanah atau perairan.' },
      { term: 'Bioetika', definition: 'Kajian moral dan aturan keamanan dalam penerapan riset biologi serta rekayasa genetika.' },
    ],
    workedExample:
      'Analisis Proyek Sekolah — Membuat Tempe Higienis & Nata de Coco:\nSiswa mencoba membuat tempe dari 500 g kedelai rebus yang telah dikuliti dan ditiriskan.\nPertanyaan: Mengapa kedelai harus benar-benar dingin dan kering sebelum ditaburi ragi Rhizopus?\nJawaban:\n1) Jika masih panas (>45 °C), spora jamur Rhizopus akan mati sehingga fermentasi gagal.\n2) Jika terlalu basah, bakteri pembusuk tumbuh lebih cepat dari miselium jamur sehingga tempe menjadi berlendir dan berbau asam.',
    reflectionQuestions: [
      'Menurut pendapatmu, apakah pangan hasil rekayasa genetika (seperti Golden Rice) harus wajib mencantumkan label khusus di kemasan? Jelaskan!',
      'Mengapa kultur jaringan jauh lebih menguntungkan dibanding menanam dari biji untuk budidaya pisang atau anggrek komersial?',
      'Sebutkan 1 potensi masalah limbah di sekitar Buay Bahuga yang dapat dibantu penyelesaiannya dengan biogas atau kompos mikroba!',
    ],
    practiceTask:
      'Lakukan mini-riset produk bioteknologi di dapur rumahmu atau warung terdekat (minimal 5 produk). Buat tabel berisi: Nama Produk, Bahan Baku, Mikroorganisme Berperan, Jenis Bioteknologi (Konvensional/Modern), dan Manfaat Gizi/Ekonominya.',
  },
];
