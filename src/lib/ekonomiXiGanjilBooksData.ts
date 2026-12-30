import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 5 Buku Bacaan Siswa Bergambar Resmi — Ekonomi Kelas XI Semester Ganjil
 * Mata Pelajaran: Ekonomi
 * Kelas XI · Fase F · Semester Ganjil · SMAN 2 Buay Bahuga
 *
 * 1 Buku = 1 Topik:
 * - Topik 1: Badan Usaha dalam Perekonomian (BUMN, BUMD, BUMS, Koperasi & Manajemen POAC)
 * - Topik 2: Pendapatan Nasional & Kesenjangan Ekonomi (PDB–DI, 3 Metode, Per Kapita, Kurva Lorenz & Gini)
 * - Topik 3: Pertumbuhan & Pembangunan Ekonomi (Indikator Kuantitatif vs Kualitatif, IPM & Kemiskinan)
 * - Topik 4: Ketenagakerjaan (Angkatan Kerja, Sistem Upah, Jenis & Solusi Pengangguran)
 * - Topik 5: Teori Uang, Indeks Harga & Inflasi (Permintaan/Penawaran Uang, IHK, Inflasi & Kebijakan)
 */
export const EKONOMI_KELAS_XI_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // TOPIK 1 — Badan Usaha dalam Perekonomian
  // =========================================================================
  {
    id: 'ba-ekonomi-xi-ganjil-topik1',
    subjectName: 'Ekonomi',
    chapterNumber: 1,
    chapterLabel: 'Topik 1 · Buku Bergambar XI (Ganjil)',
    title: 'Badan Usaha dalam Perekonomian: BUMN, BUMD, BUMS, Koperasi & Manajemen',
    bookField: 'Topik 1',
    bookGrade: 'XI',
    bookTheme: 'Badan Usaha & Manajemen Usaha',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Mempelajari konsep, peran, dan pengelolaan BUMN, BUMD, BUMS, serta Koperasi beserta dasar-dasar manajemen usaha (POAC).',
    coverKey: 'ekonomi_xi_ganjil_topik1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XI',
    econDiagram: 'business_entities',
    learningObjectives: [
      'Membedakan peran, bentuk hukum, dan pengelolaan BUMN, BUMD, BUMS, dan Koperasi.',
      'Menjelaskan mengapa badan usaha berbeda dari perusahaan (kesatuan yuridis-ekonomis vs teknis produksi).',
      'Menerapkan prinsip dan perangkat dasar Koperasi (RAT, Pengurus, Pengawas) sebagai soko guru ekonomi.',
      'Menjelaskan empat fungsi manajemen usaha (Planning, Organizing, Actuating, Controlling) beserta unsur 6M.',
    ],
    summary:
      'Listrik yang menyala di rumah, air bersih PDAM, toko roti tetangga, hingga koperasi sekolah—semuanya adalah bentuk badan usaha yang menggerakkan ekonomi bangsa. Setiap jenis badan usaha punya misi berbeda: ada yang mengutamakan pelayanan publik, ada yang mengejar laba dan inovasi swasta, dan ada pula yang mengedepankan kesejahteraan bersama anggota. Di Topik 1 ini kita juga mempelajari bagaimana fungsi manajemen POAC membuat setiap badan usaha tetap rapi, sehat, dan berkembang!',
    sections: [
      {
        heading: '1. Konsep Badan Usaha & Perannya dalam Perekonomian',
        body:
          'Badan usaha adalah kesatuan yuridis (hukum) dan ekonomis yang menggunakan modal serta tenaga kerja untuk mencari keuntungan atau melayani kepentingan umum. Berbeda dengan perusahaan yang merupakan kesatuan teknis tempat berlangsungnya produksi.\n\nContoh mudah: PT Perkebunan Nusantara adalah badan usaha; kebun, pabrik pengolahan, atau unit kerjanya adalah perusahaan.\n\nPeran strategis badan usaha bagi Indonesia:\n• Menyediakan barang dan jasa vital bagi masyarakat.\n• Membuka lapangan kerja dan mengurangi pengangguran.\n• Menambah pendapatan negara serta daerah melalui pajak, dividen, dan retribusi.',
        highlights: [
          'Badan Usaha (Yuridis–Ekonomis) vs Perusahaan (Teknis)',
          'Pencipta Nilai Tambah & Lapangan Kerja',
          'Penyumbang Penerimaan Pajak & Dividen Negara',
        ],
        imageCaption: 'Sinergi empat pilar badan usaha membangun kesejahteraan masyarakat lokal dan nasional',
      },
      {
        heading: '2. BUMN, BUMD, BUMS, dan Koperasi',
        body:
          'Berdasarkan kepemilikan modal dan tujuannya, badan usaha di Indonesia terbagi menjadi empat kelompok utama:\n• BUMN (Badan Usaha Milik Negara): Sebagian besar atau seluruh modalnya dimiliki negara. Berbentuk Perum (mengutamakan layanan umum) dan Persero/PT (mengejar laba sekaligus melayani publik, contoh: PLN, KAI, Pertamina). Berperan mengelola sektor vital hajat hidup orang banyak sesuai Pasal 33 UUD 1945.\n• BUMD (Badan Usaha Milik Daerah): Modalnya dimiliki pemerintah daerah untuk mendorong pembangunan lokal dan menambah Pendapatan Asli Daerah (PAD), misalnya PDAM dan Bank Pembangunan Daerah (BPD).\n• BUMS (Badan Usaha Milik Swasta): Modal dimiliki individu atau kelompok swasta untuk mencari keuntungan, berinovasi, dan mendorong persaingan sehat (bentuknya: Usaha Perseorangan, Firma, CV, dan PT).\n• Koperasi: Badan usaha berasas kekeluargaan dan demokrasi ekonomi (satu anggota satu suara) untuk meningkatkan kesejahteraan anggota. Perangkat organisasinya terdiri atas Rapat Anggota Tahunan (RAT) sebagai pemegang kekuasaan tertinggi, Pengurus, dan Pengawas. Keuntungannya dibagikan sebagai Sisa Hasil Usaha (SHU).',
        highlights: [
          'BUMN: Perum & Persero Pengelola Sektor Vital',
          'BUMD: Penggerak PAD & Layanan Publik Daerah',
          'BUMS: Perseorangan, Firma, CV & PT',
          'Koperasi: Asas Kekeluargaan, RAT & SHU',
        ],
        imageCaption: 'Keempat bentuk badan usaha saling melengkapi menjaga pemerataan dan pertumbuhan ekonomi',
      },
      {
        heading: '3. Dasar-Dasar Manajemen Usaha (POAC)',
        body:
          'Agar sebuah badan usaha—baik koperasi siswa maupun perusahaan besar—tidak bangkrut karena salah urus, pengelola wajib menjalankan empat fungsi manajemen menurut George R. Terry (POAC):\n• Planning (Perencanaan): Menetapkan tujuan, target penjualan, anggaran, dan langkah strategis ke depan.\n• Organizing (Pengorganisasian): Membagi tugas, wewenang, dan struktur kerja agar tidak tumpang tindih.\n• Actuating (Penggerakan/Pelaksanaan): Memotivasi, membimbing, dan mengarahkan tim bekerja penuh semangat sesuai rencana.\n• Controlling (Pengawasan): Memantau realisasi hasil dibandingkan target, mengevaluasi penyimpangan, lalu segera memperbaikinya.',
        highlights: [
          'Planning: Tetapkan Tujuan & Strategi',
          'Organizing: Susun Struktur & Pembagian Tugas',
          'Actuating & Controlling: Gerakkan Tim & Evaluasi Hasil',
        ],
        imageCaption: 'Siklus manajemen POAC menjaga badan usaha tetap terarah dan akuntabel',
      },
    ],
    artCards: [
      {
        badge: 'Milik Publik',
        title: 'BUMN & BUMD',
        detail: 'Mengelola layanan strategis nasional dan daerah seperti listrik, kereta api, air bersih, dan BPD.',
      },
      {
        badge: 'Milik Swasta',
        title: 'BUMS',
        detail: 'Usaha Perseorangan, Firma, CV, dan PT yang lincah berinovasi, menyerap tenaga kerja, dan membayar pajak.',
      },
      {
        badge: 'Asas Kekeluargaan',
        title: 'Koperasi',
        detail: 'Dikelola dari, oleh, dan untuk anggota melalui RAT dengan pembagian keuntungan adil bernama SHU.',
      },
    ],
    keyConcepts: [
      { term: 'Perum vs Persero', definition: 'Perum berfokus pada pelayanan umum (modal 100% negara); Persero berbentuk PT (saham minimal 51% negara) yang juga mengejar laba.' },
      { term: 'CV vs PT', definition: 'CV memiliki sekutu aktif dan sekutu pasif; PT (Perseroan Terbatas) membagi modal ke dalam saham dengan tanggung jawab terbatas.' },
      { term: 'RAT (Rapat Anggota Tahunan)', definition: 'Pemegang kekuasaan tertinggi di koperasi untuk menentukan kebijakan umum dan menilai laporan pengurus.' },
      { term: 'SHU (Sisa Hasil Usaha)', definition: 'Selisih pendapatan koperasi dikurangi biaya yang dibagikan kepada anggota sesuai jasa usaha dan simpanan.' },
      { term: 'POAC', definition: 'Empat fungsi manajemen: Planning (perencanaan), Organizing (pengorganisasian), Actuating (penggerakan), Controlling (pengawasan).' },
      { term: 'PAD', definition: 'Pendapatan Asli Daerah yang salah satunya disumbangkan oleh laba BUMD seperti PDAM dan bank daerah.' },
    ],
    workedExample:
      'Contoh Nyata Pengelolaan POAC di Koperasi Siswa SMAN 2 Buay Bahuga:\n• Planning: Menargetkan penyediaan alat tulis & seragam dengan omzet Rp6.000.000/semester.\n• Organizing: Menunjuk ketua, bendahara, pengelola stok, dan petugas piket kasir harian.\n• Actuating: Mengajak seluruh anggota menabung simpanan wajib dan berbelanja di koperasi sendiri.\n• Controlling: Mencatat arus kas mingguan dan memeriksa stok barang agar tidak terjadi selisih pada saat RAT!',
    reflectionQuestions: [
      'Jelaskan perbedaan mendasar antara badan usaha dan perusahaan disertai 1 contoh nyata!',
      'Mengapa sektor strategis seperti listrik dan air bersih dikelola oleh BUMN atau BUMD, bukan sepenuhnya oleh swasta?',
      'Jika kamu mendirikan koperasi kelas, bagaimana kamu menerapkan 4 langkah POAC agar berjalan lancar?',
    ],
    practiceTask:
      'Identifikasi 1 contoh BUMN, 1 BUMD, 1 BUMS, dan 1 Koperasi yang layanannya pernah digunakan keluargamu! Buat tabel berisi nama badan usaha, jenis kepemilikan, manfaat utamanya bagi warga, dan 1 contoh kegiatan fungsi manajemennya.',
  },

  // =========================================================================
  // TOPIK 2 — Pendapatan Nasional dan Kesenjangan Ekonomi
  // =========================================================================
  {
    id: 'ba-ekonomi-xi-ganjil-topik2',
    subjectName: 'Ekonomi',
    chapterNumber: 2,
    chapterLabel: 'Topik 2 · Buku Bergambar XI (Ganjil)',
    title: 'Pendapatan Nasional & Kesenjangan Ekonomi: PDB hingga Kurva Lorenz',
    bookField: 'Topik 2',
    bookGrade: 'XI',
    bookTheme: 'Pendapatan Nasional & Ketimpangan',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Mengenal komponen pendapatan nasional (PDB, PNB, PNN, NNI, PI, DI), 3 metode penghitungan, pendapatan per kapita, serta Kurva Lorenz dan Koefisien Gini.',
    coverKey: 'ekonomi_xi_ganjil_topik2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XI',
    econDiagram: 'lorenz_gini',
    learningObjectives: [
      'Mengurutkan dan menghitung komponen pendapatan nasional dari PDB (GDP) hingga Pendapatan Disposibel (DI).',
      'Membedakan tiga metode penghitungan pendapatan nasional: produksi, pendapatan, dan pengeluaran.',
      'Menghitung pendapatan per kapita untuk membandingkan tingkat kemakmuran rata-rata suatu negara.',
      'Menganalisis tingkat ketimpangan distribusi pendapatan menggunakan Kurva Lorenz dan Koefisien Gini.',
    ],
    summary:
      'Seberapa besar nilai seluruh barang dan jasa yang dihasilkan bangsa Indonesia dalam satu tahun—dan apakah hasil itu dinikmati secara merata oleh semua keluarga? Pendapatan Nasional membantu kita mengukur ukuran "kue ekonomi" negara, sedangkan Kurva Lorenz dan Koefisien Gini mengungkap apakah kue itu dibagi rata atau hanya dinikmati sebagian kecil warga. Yuk eksplorasi langsung lewat simulasi Kurva Lorenz di Topik 2!',
    sections: [
      {
        heading: '1. Enam Komponen Utama Pendapatan Nasional (PDB → DI)',
        body:
          'Pendapatan nasional diturunkan secara berurutan dari ukuran paling luas hingga uang yang benar-benar siap dibelanjakan rumah tangga:\n• PDB / GDP (Produk Domestik Bruto): Total nilai barang & jasa akhir yang diproduksi di dalam batas wilayah suatu negara (WNI + WNA).\n• PNB / GNP (Produk Nasional Bruto): PDB + pendapatan neto faktor produksi dari luar negeri (hasil kerja WNI di luar negeri − hasil WNA di dalam negeri).\n• PNN / NNP (Produk Nasional Neto): PNB − penyusutan (depresiasi) barang modal.\n• NNI (Net National Income): PNN − pajak tidak langsung + subsidi.\n• PI (Personal Income / Pendapatan Pribadi): NNI + transfer payment − (laba ditahan + iuran asuransi + iuran jaminan sosial + pajak perseroan).\n• DI (Disposable Income / Pendapatan Disposibel): PI − pajak langsung (seperti PPh). Inilah uang bersih yang siap dibelanjakan atau ditabung keluarga!',
        highlights: [
          'PDB (Wilayah) → PNB (Warga Negara)',
          'PNN = PNB − Penyusutan · NNI = PNN − Pajak Tdk Langsung + Subsidi',
          'DI = PI − Pajak Langsung (Siap Konsumsi/Tabung)',
        ],
        imageCaption: 'Urutan penurunan komponen pendapatan nasional dari produksi bruto hingga pendapatan siap belanja',
      },
      {
        heading: '2. Tiga Metode Penghitungan & Pendapatan Per Kapita',
        body:
          'Ada tiga pendekatan untuk menghitung pendapatan nasional yang secara teori menghasilkan angka sama:\n• Pendekatan Produksi: Menjumlahkan nilai tambah (value added) seluruh sektor usaha agar tidak terjadi penghitungan ganda.\n• Pendekatan Pendapatan: Menjumlahkan balas jasa faktor produksi → Y = r + w + i + p (sewa + upah + bunga + laba).\n• Pendekatan Pengeluaran: Menjumlahkan seluruh belanja pelaku ekonomi → Y = C + I + G + (X − M) (konsumsi rumah tangga + investasi swasta + belanja pemerintah + ekspor neto).\n\nUntuk mengetahui rata-rata kemakmuran penduduk, dipakai Pendapatan Per Kapita = PNB (atau PDB) ÷ Jumlah Penduduk.',
        highlights: [
          'Produksi: Jumlahkan Nilai Tambah Tiap Tahap',
          'Pendapatan: Y = r + w + i + p',
          'Pengeluaran: Y = C + I + G + (X − M)',
        ],
        imageCaption: 'Tiga sudut pandang yang saling melengkapi untuk menghitung nilai ekonomi nasional',
      },
      {
        heading: '3. Kesenjangan Ekonomi: Kurva Lorenz & Koefisien Gini',
        body:
          'Pendapatan per kapita yang tinggi belum menjamin semua warga hidup sejahtera! Oleh karena itu, ekonom mengukur pemerataan pendapatan memakai:\n• Kurva Lorenz: Grafik yang membandingkan persentase kumulatif penduduk (sumbu datar) dengan persentase kumulatif pendapatan (sumbu tegak). Semakin dekat kurva ke garis diagonal pemerataan sempurna (45°), semakin adil pembagian pendapatan.\n• Koefisien Gini (Rasio Gini): Angka 0 hingga 1 yang dihitung dari luas area ketimpangan.\n  – < 0,30: Ketimpangan rendah (cukup merata).\n  – 0,30 – 0,50: Ketimpangan sedang.\n  – > 0,50: Ketimpangan tinggi (kurva Lorenz sangat melengkung menjauhi diagonal).',
        highlights: [
          'Mendekati Diagonal 45° = Semakin Merata',
          'Gini 0 = Pemerataan Sempurna · Gini 1 = Timpang Penuh',
          'Target Kebijakan: Pajak Progresif, Pendidikan & Bantuan Tepat Sasaran',
        ],
        imageCaption: 'Kurva Lorenz dan Koefisien Gini memperlihatkan seberapa merata kue ekonomi dinikmati masyarakat',
      },
    ],
    artCards: [
      {
        badge: 'Pendekatan Y',
        title: 'C + I + G + (X − M)',
        detail: 'Menjumlahkan konsumsi, investasi, belanja pemerintah, serta selisih ekspor dan impor dalam satu tahun.',
      },
      {
        badge: 'Rata-rata Warga',
        title: 'Pendapatan Per Kapita',
        detail: 'Diperoleh dari PDB atau PNB dibagi jumlah penduduk—tetap harus dibaca bersama angka ketimpangan.',
      },
      {
        badge: 'Pemerataan',
        title: 'Gini 0 s.d. 1',
        detail: 'Semakin kecil nilai Koefisien Gini dan semakin rapat Kurva Lorenz ke garis 45°, semakin adil distribusinya.',
      },
    ],
    keyConcepts: [
      { term: 'PDB vs PNB', definition: 'PDB berdasarkan batas wilayah geografis; PNB berdasarkan kewarganegaraan pelaku produksi.' },
      { term: 'Nilai Tambah (Value Added)', definition: 'Selisih nilai jual barang dengan biaya bahan antara untuk mencegah penghitungan ganda.' },
      { term: 'Transfer Payment', definition: 'Penerimaan tanpa balas jasa produksi langsung, seperti bantuan sosial atau beasiswa.' },
      { term: 'Pendapatan Disposibel (DI)', definition: 'Pendapatan pribadi setelah dikurangi pajak langsung sehingga siap dibelanjakan atau ditabung.' },
      { term: 'Kurva Lorenz', definition: 'Kurva yang menggambarkan kesenjangan antara proporsi jumlah penduduk dan proporsi pendapatan yang diterima.' },
      { term: 'Koefisien Gini', definition: 'Indikator statistik ketimpangan distribusi pendapatan bernilai 0 (merata sempurna) hingga 1 (timpang sempurna).' },
    ],
    workedExample:
      'Contoh Perhitungan Pendekatan Pengeluaran (dalam triliun rupiah):\nDiketahui C = 4.200, I = 1.500, G = 1.200, X = 900, dan M = 800.\n• Y = C + I + G + (X − M)\n• Y = 4.200 + 1.500 + 1.200 + (900 − 800)\n• Y = 6.900 + 100 = Rp7.000 triliun.\n\nJika jumlah penduduk 250 juta jiwa, maka pendapatan per kapita = Rp7.000 triliun ÷ 250 juta = Rp28.000.000/orang/tahun!',
    reflectionQuestions: [
      'Mengapa pendapatan seorang tenaga kerja asing di Indonesia dihitung ke dalam PDB, bukan ke dalam PNB Indonesia?',
      'Mengapa metode pendekatan produksi hanya menjumlahkan nilai tambah (bukan seluruh harga jual barang)?',
      'Jika Kurva Lorenz semakin melengkung menjauhi garis diagonal 45°, apa artinya bagi Koefisien Gini dan kesenjangan masyarakat?',
    ],
    practiceTask:
      'Gunakan simulasi Kurva Lorenz di Topik 2 untuk mencoba nilai Koefisien Gini rendah (≤ 0,25), sedang (0,38), dan tinggi (≥ 0,55). Catat perbedaannya dan tuliskan 2 kebijakan pemerintah yang menurutmu paling ampuh memperkecil ketimpangan di Indonesia!',
  },

  // =========================================================================
  // TOPIK 3 — Pertumbuhan dan Pembangunan Ekonomi
  // =========================================================================
  {
    id: 'ba-ekonomi-xi-ganjil-topik3',
    subjectName: 'Ekonomi',
    chapterNumber: 3,
    chapterLabel: 'Topik 3 · Buku Bergambar XI (Ganjil)',
    title: 'Pertumbuhan & Pembangunan Ekonomi serta Upaya Atasi Kemiskinan',
    bookField: 'Topik 3',
    bookGrade: 'XI',
    bookTheme: 'Pertumbuhan, Pembangunan & Kemiskinan',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Membandingkan indikator keberhasilan pertumbuhan ekonomi dengan pembangunan ekonomi, IPM, serta permasalahan kemiskinan di Indonesia.',
    coverKey: 'ekonomi_xi_ganjil_topik3',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XI',
    econDiagram: 'growth_development',
    learningObjectives: [
      'Membedakan konsep dan indikator pertumbuhan ekonomi (kuantitatif) dengan pembangunan ekonomi (kuantitatif dan kualitatif).',
      'Menghitung laju pertumbuhan ekonomi antar tahun berdasarkan PDB riil.',
      'Menjelaskan tiga dimensi utama Indeks Pembangunan Manusia (IPM/HDI): kesehatan, pendidikan, dan standar hidup layak.',
      'Mengidentifikasi penyebab kemiskinan di Indonesia serta strategi penanggulangannya.',
    ],
    summary:
      'Menaikkan angka PDB nasional itu penting—tetapi apakah itu otomatis membuat desa lebih sehat, sekolah lebih layak, dan warga bebas dari kemiskinan? Tidak selalu! Di Topik 3 ini kita membedakan dua istilah yang sering tertukar: Pertumbuhan Ekonomi (bertambahnya output barang/jasa secara angka) dan Pembangunan Ekonomi (naiknya kualitas hidup, keadilan, dan masa depan manusia seutuhnya).',
    sections: [
      {
        heading: '1. Pertumbuhan Ekonomi vs Pembangunan Ekonomi',
        body:
          'Meski saling berkaitan, keduanya memiliki sudut pandang keberhasilan yang berbeda:\n• Pertumbuhan Ekonomi (Kuantitatif): Proses kenaikan kapasitas produksi barang dan jasa suatu negara dari tahun ke tahun yang diukur lewat kenaikan PDB riil (tidak selalu memperhatikan pemerataan atau perubahan struktur ekonomi).\n  Rumus: g = [(PDBt − PDBt−1) ÷ PDBt−1] × 100%.\n• Pembangunan Ekonomi (Kuantitatif + Kualitatif): Proses multidimensi yang mencakup kenaikan pendapatan sekaligus peningkatan kualitas pendidikan, kesehatan, infrastruktur ramah lingkungan, transformasi teknologi, serta pemerataan hasil pembangunan.',
        highlights: [
          'Pertumbuhan = Kenaikan Output/PDB Riil (Angka)',
          'Pembangunan = Kenaikan Kualitas Hidup & Pemerataan',
          'Pertumbuhan Belum Tentu Berarti Pembangunan Merata',
        ],
        imageCaption: 'Jembatan modern, sekolah yang layak, dan klinik sehat mencerminkan pembangunan ekonomi sejati',
      },
      {
        heading: '2. Indikator Keberhasilan Pembangunan & IPM (HDI)',
        body:
          'Untuk menilai keberhasilan pembangunan secara utuh, lembaga dunia dan BPS menggunakan beberapa tolok ukur:\n• Indeks Pembangunan Manusia (IPM / Human Development Index): Menggabungkan tiga dimensi penting:\n  1. Umur panjang & hidup sehat (Angka Harapan Hidup).\n  2. Pengetahuan (Harapan Lama Sekolah & Rata-rata Lama Sekolah).\n  3. Standar hidup layak (Pengeluaran per kapita yang disesuaikan).\n• Indikator lain: Tingkat kemiskinan, tingkat pengangguran, akses air bersih/listrik, kualitas lingkungan hidup, dan ketimpangan (Koefisien Gini).',
        highlights: [
          'IPM Dimensi 1: Kesehatan (Harapan Hidup)',
          'IPM Dimensi 2: Pendidikan (Lama Sekolah)',
          'IPM Dimensi 3: Standar Hidup Layak',
        ],
        imageCaption: 'Investasi pada pendidikan dan kesehatan meningkatkan daya saing generasi muda',
      },
      {
        heading: '3. Permasalahan Kemiskinan di Indonesia & Strategi Mengatasinya',
        body:
          'Kemiskinan terjadi ketika individu atau keluarga tidak mampu memenuhi kebutuhan dasar minimum (makanan bergizi, tempat tinggal layak, pendidikan, dan kesehatan).\n\nFaktor penyebab utama di Indonesia:\n• Akses pendidikan dan pelatihan keterampilan yang belum merata.\n• Keterbatasan modal usaha kecil, lahan garapan, serta lapangan kerja formal di daerah.\n• Kerentanan terhadap inflasi harga pangan, bencana alam, dan gangguan kesehatan.\n\nStrategi penanggulangan terpadu:\n• Jangka pendek (perlindungan sosial): Bantuan sosial tepat sasaran, jaminan kesehatan (JKN), dan subsidi pendidikan (PIP/KIP).\n• Jangka panjang (pemberdayaan): Pelatihan vokasi, akses pembiayaan UMKM (KUR), penguatan koperasi desa, serta pembangunan jalan, irigasi, dan internet desa.',
        highlights: [
          'Penyebab: Akses Pendidikan, Modal & Lapangan Kerja',
          'Perlindungan Sosial: JKN, Bantuan & Beasiswa Pendidikan',
          'Pemberdayaan: Vokasi, Infrastruktur Desa & Akses KUR',
        ],
        imageCaption: 'Pengentasan kemiskinan membutuhkan perpaduan perlindungan sosial dan pemberdayaan ekonomi lokal',
      },
    ],
    artCards: [
      {
        badge: 'Kuantitatif',
        title: 'Pertumbuhan Ekonomi',
        detail: 'Fokus pada persentase kenaikan PDB riil tahunan tanpa otomatis melihat apakah distribusi merata.',
      },
      {
        badge: 'Multidimensi',
        title: 'Pembangunan Ekonomi',
        detail: 'Menilai kualitas hidup manusia lewat IPM (kesehatan, pendidikan, daya beli) dan penurunan ketimpangan.',
      },
      {
        badge: 'Solusi Kemiskinan',
        title: 'Lindungi & Berdayakan',
        detail: 'Jangka pendek menjaga daya beli dasar; jangka panjang memperkuat keterampilan, infrastruktur, dan modal UMKM.',
      },
    ],
    keyConcepts: [
      { term: 'PDB Riil', definition: 'Nilai barang dan jasa nasional yang sudah disesuaikan terhadap inflasi (memakai harga tahun dasar).' },
      { term: 'Laju Pertumbuhan (g)', definition: 'Persentase kenaikan PDB riil tahun berjalan dibandingkan tahun sebelumnya.' },
      { term: 'IPM (HDI)', definition: 'Indeks komposit pengukur kualitas pembangunan manusia melalui kesehatan, pendidikan, dan standar hidup layak.' },
      { term: 'Garis Kemiskinan', definition: 'Batas minimum pengeluaran per kapita per bulan untuk memenuhi kebutuhan dasar makanan dan nonmakanan.' },
      { term: 'Kemiskinan Struktural', definition: 'Kemiskinan yang dipicu keterbatasan sistemik seperti akses pendidikan, modal, atau infrastruktur yang timpang.' },
      { term: 'Pemberdayaan Ekonomi', definition: 'Upaya meningkatkan kemandirian warga lewat pelatihan kerja, koperasi, teknologi, dan permodalan usaha.' },
    ],
    workedExample:
      'Contoh Menghitung Laju Pertumbuhan Ekonomi:\nDiketahui PDB riil suatu negara pada 2024 sebesar Rp12.000 triliun dan naik menjadi Rp12.600 triliun pada 2025.\n• Selisih kenaikan = 12.600 − 12.000 = Rp600 triliun.\n• Laju pertumbuhan (g) = (600 ÷ 12.000) × 100% = 5,0%.\n\nApakah otomatis pembangunannya sukses? Belum tentu! Kita tetap harus mengecek apakah angka kemiskinan turun, IPM naik, dan desa-desa ikut merasakan perbaikan fasilitas.',
    reflectionQuestions: [
      'Mengapa pertumbuhan ekonomi suatu negara bisa tinggi tetapi pembangunan ekonominya belum tentu dirasakan merata?',
      'Sebutkan 3 dimensi utama yang membentuk Indeks Pembangunan Manusia (IPM)!',
      'Menurutmu, program jangka panjang apa yang paling efektif untuk memutus rantai kemiskinan di daerah pedesaan?',
    ],
    practiceTask:
      'Amati fasilitas publik di sekitar tempat tinggalmu (sekolah, puskesmas/klinik, jalan, akses internet, dan pasar). Tuliskan 2 bukti kemajuan pembangunan ekonomi yang sudah dirasakan warga serta 1 masalah yang masih perlu ditingkatkan!',
  },

  // =========================================================================
  // TOPIK 4 — Ketenagakerjaan
  // =========================================================================
  {
    id: 'ba-ekonomi-xi-ganjil-topik4',
    subjectName: 'Ekonomi',
    chapterNumber: 4,
    chapterLabel: 'Topik 4 · Buku Bergambar XI (Ganjil)',
    title: 'Ketenagakerjaan: Angkatan Kerja, Sistem Upah & Solusi Pengangguran',
    bookField: 'Topik 4',
    bookGrade: 'XI',
    bookTheme: 'Ketenagakerjaan & Pengangguran',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Mengkaji tenaga kerja, angkatan kerja, kesempatan kerja, sistem pengupahan, serta jenis-jenis pengangguran dan strategi mengatasinya.',
    coverKey: 'ekonomi_xi_ganjil_topik4',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XI',
    econDiagram: 'labor_unemployment',
    learningObjectives: [
      'Membedakan penduduk usia kerja, angkatan kerja, bukan angkatan kerja, dan kesempatan kerja.',
      'Menghitung Tingkat Partisipasi Angkatan Kerja (TPAK) dan Tingkat Pengangguran Terbuka (TPT).',
      'Menjelaskan berbagai sistem pengupahan di dunia kerja (waktu, hasil/satuan, borongan, bonus).',
      'Mengidentifikasi jenis-jenis pengangguran berdasarkan penyebabnya serta solusi tepat untuk mengatasinya.',
    ],
    summary:
      'Suatu hari nanti setelah lulus SMA atau kuliah, kamu akan masuk ke dalam kelompok Angkatan Kerja! Memahami bagaimana pasar kerja beroperasi—mulai dari perbedaan angkatan kerja dengan bukan angkatan kerja, cara perusahaan menentukan upah yang adil, sampai mengapa pengangguran terjadi—akan membantumu menyiapkan keterampilan terbaik sejak sekarang. Yuk coba kalkulator TPT & kuis pengangguran di Topik 4!',
    sections: [
      {
        heading: '1. Tenaga Kerja, Angkatan Kerja & Kesempatan Kerja',
        body:
          'Agar tidak tertukar saat membaca data BPS, kenali pengelompokan penduduk berikut:\n• Tenaga Kerja (Usia Kerja): Penduduk berusia 15 tahun ke atas yang secara fisik mampu menghasilkan barang dan jasa.\n• Angkatan Kerja: Tenaga kerja yang sedang bekerja ATAU sedang aktif mencari pekerjaan/menganggur terbuka.\n• Bukan Angkatan Kerja: Penduduk usia kerja yang sedang fokus bersekolah/kuliah, mengurus rumah tangga, atau penerima pendapatan pasif (pensiunan).\n• Kesempatan Kerja: Jumlah lowongan atau posisi kerja yang tersedia dan mampu diserap oleh perusahaan, UMKM, maupun instansi pemerintah.\n\nDua rumus indikator penting:\n• TPAK = (Angkatan Kerja ÷ Penduduk Usia Kerja) × 100%\n• TPT (Tingkat Pengangguran Terbuka) = (Jumlah Pengangguran ÷ Angkatan Kerja) × 100%',
        highlights: [
          'Siswa & Mahasiswa = Bukan Angkatan Kerja',
          'Angkatan Kerja = Bekerja + Mencari Kerja',
          'TPT Mengukur Persentase Pengangguran dalam Angkatan Kerja',
        ],
        imageCaption: 'Beragam profesi terampil mendorong produktivitas dan daya saing bangsa',
      },
      {
        heading: '2. Sistem Pengupahan di Dunia Kerja',
        body:
          'Upah adalah hak pekerja sebagai imbalan atas jasa tenaga maupun pikirannya, umumnya dilindungi oleh aturan Upah Minimum (UMP/UMK). Beberapa sistem pembayaran upah yang umum digunakan:\n• Upah Menurut Waktu: Dibayar berdasarkan durasi kerja (jam, hari, atau bulan)—stabil untuk guru, staf kantor, dan teknisi.\n• Upah Menurut Hasil (Satuan): Dibayar sesuai jumlah unit produk yang selesai (misalnya per potong pakaian yang dijahit).\n• Upah Borongan: Imbalan paket tetap untuk menyelesaikan satu pekerjaan utuh dari awal hingga akhir (contoh: pembangunan pagar sekolah).\n• Upah Bonus / Premi & Bagi Hasil: Tambahan insentif bila pekerja melampaui target atau perusahaan meraih laba baik.',
        highlights: [
          'Upah Waktu: Harian / Bulanan Stabil',
          'Upah Satuan & Borongan: Sesuai Output/Paket',
          'Bonus & UMP/UMK Menjaga Keadilan Pekerja',
        ],
        imageCaption: 'Sistem pengupahan yang adil menyeimbangkan produktivitas usaha dan kesejahteraan pekerja',
      },
      {
        heading: '3. Jenis-Jenis Pengangguran & Cara Mengatasinya',
        body:
          'Pengangguran muncul karena berbagai penyebab berbeda, sehingga solusinya pun tidak boleh disamakan:\n• Pengangguran Struktural: Keterampilan pekerja tidak lagi cocok dengan kebutuhan industri baru. Solusi: pelatihan ulang (reskilling), pendidikan vokasi, dan sertifikasi.\n• Pengangguran Friksional: Jeda sementara saat seseorang berpindah kerja mencari posisi lebih baik. Solusi: portal info lowongan kerja yang cepat dan bursa kerja.\n• Pengangguran Siklis (Konjungtur): Akibat kelesuan/resesi ekonomi sehingga permintaan barang turun. Solusi: stimulus belanja pemerintah, penurunan suku bunga, dan proyek padat karya.\n• Pengangguran Musiman: Terjadi karena perubahan musim (misal petani menunggu panen). Solusi: keterampilan usaha sampingan & pengolahan hasil panen.\n• Pengangguran Terselubung: Tenaga kerja melebihi kapasitas optimal sehingga produktivitas rendah. Solusi: perluasan usaha produktif dan penempatan tenaga sesuai keahlian.',
        highlights: [
          'Struktural → Reskilling & Vokasi',
          'Friksional → Bursa Kerja & Informasi Lowongan',
          'Siklis & Musiman → Padat Karya & Usaha Sampingan',
        ],
        imageCaption: 'Peningkatan keterampilan digital dan kewirausahaan membuka peluang kerja masa depan',
      },
    ],
    artCards: [
      {
        badge: 'Struktural',
        title: 'Kesenjangan Skill',
        detail: 'Diperbaiki lewat pelatihan vokasi, kurikulum relevan industri, dan sertifikasi kompetensi baru.',
      },
      {
        badge: 'Friksional',
        title: 'Transisi Karier',
        detail: 'Jeda singkat mencari kerja yang pas—dipercepat oleh informasi bursa kerja dan platform digital.',
      },
      {
        badge: 'Siklis & Musiman',
        title: 'Faktor Ekonomi/Musim',
        detail: 'Diatasi dengan proyek padat karya, stimulus usaha, dan pelatihan diversifikasi mata pencaharian.',
      },
    ],
    keyConcepts: [
      { term: 'Angkatan Kerja', definition: 'Penduduk usia kerja (15+ tahun) yang sedang bekerja atau aktif mencari pekerjaan.' },
      { term: 'Bukan Angkatan Kerja', definition: 'Penduduk usia kerja yang bersekolah, kuliah, mengurus rumah tangga, atau sudah pensiun.' },
      { term: 'TPAK', definition: 'Tingkat Partisipasi Angkatan Kerja: proporsi penduduk usia kerja yang aktif masuk pasar kerja.' },
      { term: 'TPT', definition: 'Tingkat Pengangguran Terbuka: persentase penganggur dibandingkan total angkatan kerja.' },
      { term: 'UMP / UMK', definition: 'Batas upah minimum provinsi atau kabupaten/kota untuk melindungi standar hidup layak pekerja.' },
      { term: 'Pengangguran Terselubung', definition: 'Kondisi pekerja yang tampak bekerja tetapi jumlahnya berlebih sehingga kontribusinya tidak optimal.' },
    ],
    workedExample:
      'Contoh Menghitung TPAK & TPT:\nDiketahui di sebuah kabupaten terdapat 800.000 penduduk usia kerja (15+ tahun), 600.000 angkatan kerja, dan 30.000 orang menganggur terbuka.\n• TPAK = (600.000 ÷ 800.000) × 100% = 75%.\n• TPT = (30.000 ÷ 600.000) × 100% = 5,0%.\n\nArtinya, 75% warga usia kerja aktif berpartisipasi di pasar kerja, dan 5% di antara angkatan kerja masih mencari pekerjaan.',
    reflectionQuestions: [
      'Mengapa siswa SMA yang sudah berusia 17 tahun namun masih aktif bersekolah digolongkan sebagai bukan angkatan kerja?',
      'Kapan sistem upah borongan lebih menguntungkan dibanding upah harian?',
      'Jika pabrik tradisional beralih ke mesin otomatis sehingga beberapa operator kehilangan kerja, jenis pengangguran apa yang terjadi dan apa solusinya?',
    ],
    practiceTask:
      'Gunakan kalkulator TPAK & TPT di Topik 4 untuk menguji pengaruh perubahan jumlah pengangguran. Lalu tuliskan 3 keterampilan (hard skill atau soft skill) yang ingin kamu kuasai sebelum lulus SMA agar siap bersaing di dunia kerja atau berwirausaha!',
  },

  // =========================================================================
  // TOPIK 5 — Teori Uang, Indeks Harga, dan Inflasi
  // =========================================================================
  {
    id: 'ba-ekonomi-xi-ganjil-topik5',
    subjectName: 'Ekonomi',
    chapterNumber: 5,
    chapterLabel: 'Topik 5 · Buku Bergambar XI (Ganjil)',
    title: 'Teori Uang, Indeks Harga Konsumen (IHK) & Pengendalian Inflasi',
    bookField: 'Topik 5',
    bookGrade: 'XI',
    bookTheme: 'Uang, Indeks Harga & Inflasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Mempelajari permintaan & penawaran uang, penghitungan IHK, penyebab dan dampak inflasi terhadap masyarakat, serta kebijakan pengendaliannya.',
    coverKey: 'ekonomi_xi_ganjil_topik5',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XI',
    econDiagram: 'inflation_ihk',
    learningObjectives: [
      'Menjelaskan motif permintaan uang (Keynes) dan teori kuantitas uang (Irving Fisher: MV = PT).',
      'Menghitung Indeks Harga Konsumen (IHK) dan laju inflasi tahunan.',
      'Menganalisis penyebab inflasi (demand-pull, cost-push) serta dampaknya bagi berbagai kelompok masyarakat.',
      'Membedakan instrumen pengendalian inflasi melalui kebijakan moneter (BI), fiskal (Pemerintah), dan nonmoneter.',
    ],
    summary:
      'Pernah mendengar cerita orang tua bahwa dulu Rp5.000 bisa membeli semangkuk bakso lengkap dengan minuman, sementara sekarang butuh Rp15.000? Fenomena turunnya daya beli uang itulah yang disebut Inflasi! Di Topik 5 ini kita membongkar bagaimana jumlah uang beredar memengaruhi harga, cara BPS menghitung Indeks Harga Konsumen (IHK), siapa yang dirugikan saat inflasi naik, serta bagaimana Bank Indonesia dan Pemerintah menjinakkannya!',
    sections: [
      {
        heading: '1. Permintaan Uang, Penawaran Uang & Teori Kuantitas',
        body:
          'Menurut John Maynard Keynes, ada tiga alasan (motif) masyarakat meminta atau memegang uang tunai:\n• Motif Transaksi: Untuk membayar keperluan belanja sehari-hari.\n• Motif Berjaga-jaga: Dana cadangan menghadapi biaya mendadak (misalnya sakit atau perbaikan motor).\n• Motif Spekulasi: Memanfaatkan peluang investasi saat suku bunga atau harga surat berharga berubah.\n\nPenawaran uang adalah jumlah uang beredar (M1 & M2) yang diatur Bank Sentral (BI). Hubungan uang beredar dengan harga dirumuskan Irving Fisher dalam Teori Kuantitas Uang: M × V = P × T (jumlah uang × kecepatan perputaran uang = tingkat harga × volume transaksi). Bila produksi (T) dan perputaran (V) tetap, uang beredar berlebih akan mendorong harga (P) naik!',
        highlights: [
          '3 Motif Keynes: Transaksi · Berjaga-jaga · Spekulasi',
          'Persamaan Fisher: M × V = P × T',
          'Uang Beredar Berlebih Tanpa Output → Picu Kenaikan Harga',
        ],
        imageCaption: 'Keseimbangan antara jumlah uang beredar dan produksi barang menjaga harga tetap wajar',
      },
      {
        heading: '2. Penghitungan Indeks Harga Konsumen (IHK) & Inflasi',
        body:
          'Indeks Harga Konsumen (IHK) mengukur perubahan rata-rata harga sekeranjang barang dan jasa kebutuhan pokok yang rutin dibeli rumah tangga.\n\nRumus dasar:\n• Indeks Harga (tahun tertentu vs tahun dasar): IHK = (ΣPn ÷ ΣP0) × 100\n• Laju Inflasi = [(IHKt − IHKt−1) ÷ IHKt−1] × 100%\n\nInflasi adalah kenaikan harga barang dan jasa secara umum dan terus-menerus. Berdasarkan tingkat keparahannya per tahun:\n• Ringan: < 10%\n• Sedang: 10% – 30%\n• Berat: 30% – 100%\n• Hiperinflasi: > 100% (sangat berbahaya bagi kepercayaan terhadap uang).',
        highlights: [
          'IHK Mengukur Biaya Keranjang Belanja Rumah Tangga',
          'Inflasi = Persentase Kenaikan IHK Antar Periode',
          'Kategori: Ringan · Sedang · Berat · Hiperinflasi',
        ],
        imageCaption: 'Perbandingan harga sekeranjang kebutuhan pokok dari waktu ke waktu menentukan IHK',
      },
      {
        heading: '3. Penyebab, Dampak & Cara Pengendalian Inflasi',
        body:
          'Penyebab utama inflasi:\n• Demand-Pull Inflation: Permintaan masyarakat terlalu kuat melebihi kapasitas produksi.\n• Cost-Push Inflation: Biaya produksi melonjak (misalnya kenaikan BBM, bahan baku, atau upah).\n\nDampak terhadap masyarakat:\n• Merugikan: Penerima gaji tetap (daya beli tergerus), penabung tunai, dan kreditur (pemberi pinjaman).\n• Relatif diuntungkan: Debitur (peminjam uang dengan bunga tetap) karena nilai riil cicilan menurun.\n\nCara mengendalikan inflasi:\n• Kebijakan Moneter (Bank Indonesia): Menaikkan suku bunga acuan (BI-Rate), menaikkan Giro Wajib Minimum (GWM), atau operasi pasar terbuka (menjual surat berharga) untuk menyerap uang beredar.\n• Kebijakan Fiskal (Pemerintah): Mengurangi belanja negara yang konsumtif dan mengoptimalkan pajak.\n• Kebijakan Nonmoneter: Meningkatkan produksi pangan, memperlancar distribusi antarwilayah, serta operasi pasar murah.',
        highlights: [
          'Demand-Pull (Permintaan) vs Cost-Push (Biaya)',
          'Moneter BI: BI-Rate · GWM · Operasi Pasar Terbuka',
          'Fiskal & Nonmoneter: Anggaran, Produksi & Distribusi',
        ],
        imageCaption: 'Bank Indonesia dan Pemerintah berkoordinasi menjaga inflasi tetap rendah dan stabil',
      },
    ],
    artCards: [
      {
        badge: 'Moneter (BI)',
        title: 'Rem Uang Beredar',
        detail: 'Menaikkan suku bunga acuan, memperbesar GWM bank, serta menjual surat berharga di pasar terbuka.',
      },
      {
        badge: 'Fiskal (Pemerintah)',
        title: 'Kelola APBN',
        detail: 'Mengatur pengeluaran pemerintah secara selektif dan kebijakan perpajakan untuk meredam gejolak harga.',
      },
      {
        badge: 'Nonmoneter',
        title: 'Sektor Riil & Pangan',
        detail: 'Menambah produksi pertanian, memperbaiki jalan distribusi, dan menggelar operasi pasar saat harga naik.',
      },
    ],
    keyConcepts: [
      { term: 'Teori Kuantitas (MV = PT)', definition: 'Rumus Irving Fisher yang menjelaskan hubungan jumlah uang beredar dan kecepatannya terhadap tingkat harga.' },
      { term: 'IHK (Indeks Harga Konsumen)', definition: 'Angka indeks yang mengukur perubahan harga rata-rata kebutuhan rumah tangga dibanding tahun dasar.' },
      { term: 'Demand-Pull Inflation', definition: 'Inflasi yang dipicu lonjakan permintaan masyarakat melebihi ketersediaan barang.' },
      { term: 'Cost-Push Inflation', definition: 'Inflasi akibat kenaikan biaya bahan baku, energi, atau produksi di sisi produsen.' },
      { term: 'Operasi Pasar Terbuka', definition: 'Instrumen BI menjual atau membeli surat berharga negara untuk mengendalikan jumlah uang beredar.' },
      { term: 'GWM (Giro Wajib Minimum)', definition: 'Persentase minimum simpanan nasabah yang wajib ditahan bank di Bank Sentral.' },
    ],
    workedExample:
      'Contoh Menghitung Laju Inflasi dari IHK:\nDiketahui IHK tahun 2024 adalah 112,0 dan naik menjadi 115,36 pada tahun 2025.\n• Laju Inflasi = [(115,36 − 112,0) ÷ 112,0] × 100%\n• Laju Inflasi = (3,36 ÷ 112,0) × 100% = 3,0%.\n\nKarena 3,0% berada di bawah 10%, inflasi ini tergolong Inflasi Ringan—tanda ekonomi tumbuh sehat dan harga relatif stabil!',
    reflectionQuestions: [
      'Sebutkan 3 motif memegang uang menurut Keynes dan berikan contoh masing-masing dalam kehidupanmu!',
      'Mengapa penerima gaji tetap cenderung paling dirugikan ketika terjadi inflasi tinggi?',
      'Bagaimana cara Bank Indonesia mengurangi jumlah uang beredar di masyarakat melalui suku bunga dan operasi pasar terbuka?',
    ],
    practiceTask:
      'Gunakan simulasi IHK & Inflasi di Topik 5 untuk menguji perubahan harga keranjang belanja rumah tangga. Catat 3 barang pokok di rumahmu yang pernah berubah harga dalam 6 bulan terakhir dan tuliskan dugaan penyebab perubahannya!',
  },
];
