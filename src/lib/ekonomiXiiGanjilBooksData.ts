import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 2 Buku Bacaan Siswa Bergambar Resmi — Ekonomi Kelas XII Semester Ganjil
 * Mata Pelajaran: Ekonomi
 * Kelas XII · Fase F · Semester Ganjil · SMAN 2 Buay Bahuga
 *
 * 1 Buku = 1 BAB:
 * - Bab 1: Pertumbuhan dan Pembangunan Ekonomi (Klasik, Neoklasik Solow-Swan, Historis W.W. Rostow & Negara Berkembang)
 * - Bab 2: Ekonomi Internasional (Manfaat, Faktor Pendorong/Penghambat, Smith & Ricardo, Kebijakan Proteksi & BOP)
 */
export const EKONOMI_KELAS_XII_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Pertumbuhan dan Pembangunan Ekonomi
  // =========================================================================
  {
    id: 'ba-ekonomi-xii-ganjil-bab1',
    subjectName: 'Ekonomi',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Buku Bergambar XII (Ganjil)',
    title: 'Pertumbuhan & Pembangunan Ekonomi: Teori Klasik, Solow-Swan hingga Rostow',
    bookField: 'Bab 1',
    bookGrade: 'XII',
    bookTheme: 'Pertumbuhan & Pembangunan Ekonomi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Membahas konsep pertumbuhan & pembangunan, teori Klasik (Smith & Ricardo), Neoklasik (Solow-Swan), Historis (W.W. Rostow), serta tantangan negara berkembang.',
    coverKey: 'ekonomi_xii_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XII',
    econDiagram: 'growth_theories_rostow',
    learningObjectives: [
      'Menjelaskan konsep pertumbuhan ekonomi sebagai kenaikan kapasitas produksi (PDB/PNB) secara berkesinambungan.',
      'Membandingkan teori pertumbuhan ekonomi Klasik (Adam Smith & David Ricardo), Neoklasik (Solow-Swan), dan Historis (W.W. Rostow).',
      'Menguraikan konsep pembangunan ekonomi beserta perubahan struktur, pemerataan, pendidikan, dan kesehatan.',
      'Menganalisis permasalahan utama pembangunan di negara berkembang serta strategi mengatasinya.',
    ],
    summary:
      'Bagaimana sebuah bangsa bertransformasi dari masyarakat agraris sederhana menuju negara modern berpendidikan tinggi dan ramah lingkungan? Para ekonom besar—dari Adam Smith dan David Ricardo, model Solow-Swan, hingga 5 tahap W.W. Rostow—menjelaskan rahasia mesin penggerak kemajuan itu. Di Bab 1 ini kita juga mengulas tantangan nyata yang dihadapi negara berkembang agar pertumbuhan ekonomi benar-benar dirasakan oleh seluruh rakyat!',
    sections: [
      {
        heading: '1. Konsep Pertumbuhan & Pembangunan Ekonomi',
        body:
          '• Pertumbuhan Ekonomi: Proses peningkatan kapasitas produksi suatu perekonomian yang diwujudkan dalam bentuk kenaikan pendapatan nasional (PDB/PNB riil) secara berkesinambungan dari tahun ke tahun.\n• Pembangunan Ekonomi: Upaya terencana untuk meningkatkan pendapatan per kapita yang dibarengi perubahan struktur ekonomi (dari dominan agraris menuju industri & jasa bernilai tambah), pemerataan pendapatan, serta peningkatan kualitas hidup—terutama di bidang pendidikan dan kesehatan.\n\nSingkatnya, pertumbuhan berfokus pada kenaikan ANGKA output, sedangkan pembangunan menilai kualitas HIDUP manusia seutuhnya.',
        highlights: [
          'Pertumbuhan: Kenaikan PDB/PNB Riil Berkelanjutan',
          'Pembangunan: Perubahan Struktur, Pemerataan & SDM',
          'Keberhasilan Diukur Kuantitatif & Kualitatif',
        ],
        imageCaption: 'Transformasi bertahap dari pertanian tradisional menuju masyarakat terdidik dan energi hijau',
      },
      {
        heading: '2. Teori Pertumbuhan Ekonomi: Klasik, Neoklasik & Historis',
        body:
          'Para ahli ekonomi menawarkan tiga sudut pandang besar mengenai faktor pendorong kemajuan suatu bangsa:\n• Teori Klasik:\n  – Adam Smith: Menekankan pembagian kerja (spesialisasi), pertumbuhan penduduk, dan akumulasi modal dalam iklim pasar yang efisien.\n  – David Ricardo: Mengingatkan adanya hukum hasil yang semakin berkurang (law of diminishing returns) ketika lahan terbatas sementara penduduk terus bertambah.\n• Teori Neoklasik (Robert Solow & Trevor Swan): Menunjukkan bahwa pertumbuhan jangka panjang tidak hanya bergantung pada tambahan modal dan tenaga kerja, tetapi terutama pada KEMAJUAN TEKNOLOGI dan inovasi.\n• Teori Historis (W.W. Rostow): Menjelaskan 5 tahapan perkembangan masyarakat:\n  1. Masyarakat tradisional (bertumpu pada pertanian sederhana).\n  2. Prakondisi lepas landas (mulai muncul infrastruktur & perubahan pola pikir).\n  3. Lepas landas / take-off (investasi & industri meningkat pesat).\n  4. Menuju kedewasaan (teknologi modern meluas ke berbagai sektor).\n  5. Konsumsi tinggi (pendapatan warga tinggi & fokus pada kesejahteraan publik).',
        highlights: [
          'Klasik (Smith & Ricardo): Modal, Spesialisasi & Batas Lahan',
          'Neoklasik (Solow-Swan): Modal, Kerja & Lompatan Teknologi',
          'Historis (W.W. Rostow): 5 Tahap Menuju Masyarakat Maju',
        ],
        imageCaption: 'Perjalanan bangsa berkembang mengikuti dorongan modal, SDM, teknologi, dan inovasi',
      },
      {
        heading: '3. Permasalahan Pembangunan di Negara Berkembang',
        body:
          'Banyak negara berkembang mampu mencatat pertumbuhan PDB positif, namun masih menghadapi empat tantangan besar:\n• Kemiskinan: Sebagian warga masih kesulitan memenuhi kebutuhan pangan bergizi, hunian layak, pendidikan, dan kesehatan.\n• Tingginya Angka Pengangguran: Pertumbuhan jumlah angkatan kerja kadang lebih cepat dari penciptaan lapangan kerja formal yang layak.\n• Ketimpangan Distribusi Pendapatan: Kesenjangan ekonomi antara kota–desa atau kelompok berpendapatan tinggi dan rendah (tercermin pada Koefisien Gini).\n• Rendahnya Kualitas SDM: Keterbatasan akses pelatihan vokasi, literasi teknologi, gizi anak, dan mutu layanan pendidikan di daerah terpencil.',
        highlights: [
          'Kemiskinan & Keterbatasan Akses Dasar',
          'Pengangguran & Kesenjangan Keterampilan',
          'Ketimpangan Pendapatan & Kualitas SDM',
        ],
        imageCaption: 'Investasi pendidikan, kesehatan, dan inovasi desa kunci memecahkan tantangan negara berkembang',
      },
    ],
    artCards: [
      {
        badge: 'Klasik',
        title: 'Smith & Ricardo',
        detail: 'Menyoroti peran spesialisasi tenaga kerja, akumulasi modal, serta keterbatasan lahan saat penduduk tumbuh.',
      },
      {
        badge: 'Neoklasik',
        title: 'Solow–Swan',
        detail: 'Menggabungkan modal, tenaga kerja, dan kemajuan teknologi sebagai penggerak utama pertumbuhan jangka panjang.',
      },
      {
        badge: 'Historis',
        title: 'W.W. Rostow',
        detail: 'Memetakan 5 tahap evolusi ekonomi dari masyarakat tradisional hingga era konsumsi massal tinggi.',
      },
    ],
    keyConcepts: [
      { term: 'Akumulasi Modal', definition: 'Penambahan barang modal (mesin, gedung, infrastruktur) untuk memperbesar kapasitas produksi.' },
      { term: 'Diminishing Returns', definition: 'Kondisi tambahan output semakin mengecil saat satu faktor ditambah terus pada lahan tetap (Ricardo).' },
      { term: 'Model Solow-Swan', definition: 'Teori neoklasik yang menekankan peran teknologi di samping modal dan tenaga kerja.' },
      { term: 'Take-Off (Lepas Landas)', definition: 'Tahap ketiga Rostow ketika investasi dan industri bertumbuh mandiri serta cepat.' },
      { term: 'Perubahan Struktur Ekonomi', definition: 'Pergeseran peran ekonomi dari dominasi pertanian tradisional ke industri manufaktur dan jasa.' },
      { term: 'Kualitas SDM', definition: 'Tingkat pendidikan, kesehatan, keterampilan kerja, dan penguasaan teknologi penduduk.' },
    ],
    workedExample:
      'Analisis Posisi Tahap Pembangunan Daerah (Pendekatan Rostow & Solow-Swan):\nSebuah kabupaten mulai memiliki jalan penghubung antar kecamatan, jaringan internet sekolah, serta koperasi pengolahan kopi lokal yang memakai mesin sangrai modern.\n• Menurut Rostow: Daerah ini sedang bergerak dari Prakondisi Lepas Landas menuju tahap Lepas Landas (take-off).\n• Menurut Solow-Swan: Mesin sangrai modern dan pemasaran digital adalah wujud kemajuan teknologi yang mendorong produktivitas jauh lebih cepat daripada sekadar menambah jam kerja!',
    reflectionQuestions: [
      'Apa perbedaan fokus antara teori pertumbuhan Klasik (Smith/Ricardo) dengan Neoklasik (Solow-Swan)?',
      'Sebutkan 5 tahap pertumbuhan ekonomi menurut W.W. Rostow secara berurutan!',
      'Dari empat masalah negara berkembang (kemiskinan, pengangguran, ketimpangan, kualitas SDM), mana yang paling mendesak diatasi lewat sekolah dan mengapa?',
    ],
    practiceTask:
      'Gunakan eksplorasi interaktif 5 Tahap W.W. Rostow & perbandingan teori di Bab 1! Tuliskan contoh nyata di lingkungan daerahmu yang menunjukkan ciri peralihan menuju tahap Lepas Landas (take-off).',
  },

  // =========================================================================
  // BAB 2 — Ekonomi Internasional
  // =========================================================================
  {
    id: 'ba-ekonomi-xii-ganjil-bab2',
    subjectName: 'Ekonomi',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Buku Bergambar XII (Ganjil)',
    title: 'Ekonomi Internasional: Perdagangan, Kebijakan Proteksi & Neraca Pembayaran',
    bookField: 'Bab 2',
    bookGrade: 'XII',
    bookTheme: 'Ekonomi & Perdagangan Internasional',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Mengulas manfaat, faktor pendorong/penghambat, teori Adam Smith & David Ricardo, kebijakan tarif/kuota/subsidi/dumping, serta Neraca Pembayaran Internasional.',
    coverKey: 'ekonomi_xii_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XII',
    econDiagram: 'trade_policy_bop',
    learningObjectives: [
      'Menjelaskan konsep, manfaat, serta faktor pendorong dan penghambat perdagangan internasional.',
      'Menganalisis perbedaan Teori Keunggulan Mutlak (Adam Smith) dan Keunggulan Komparatif (David Ricardo).',
      'Membedakan instrumen kebijakan perdagangan internasional: tarif, kuota impor, subsidi ekspor, larangan impor, dan politik dumping.',
      'Membaca struktur dasar Neraca Pembayaran Internasional (Balance of Payments) beserta pos surplus/defisitnya.',
    ],
    summary:
      'Mengapa suatu negara tetap berdagang dengan negara lain—bahkan ketika ia sudah bisa memproduksi barang yang sama sendiri? Dan mengapa pemerintah kadang memasang bea masuk (tarif) atau membatasi kuota impor? Bab 2 ini membawamu ke pelabuhan gerbang ekonomi dunia untuk menguasai teori perdagangan internasional, instrumen kebijakan proteksi, dan pencatatan Neraca Pembayaran Internasional!',
    sections: [
      {
        heading: '1. Manfaat, Faktor Pendorong & Penghambat Perdagangan',
        body:
          'Perdagangan internasional adalah jual beli barang dan jasa lintas batas negara. Manfaat utamanya meliputi pemenuhan kebutuhan dalam negeri yang belum tersedia, perluasan pasar bagi produk lokal, serta peningkatan efisiensi produksi melalui spesialisasi.\n\n• Faktor Pendorong: Perbedaan sumber daya alam (rempah, tambang, hasil laut), iklim dan geografi, penguasaan teknologi produksi, serta perbedaan kualitas dan keahlian SDM.\n• Faktor Penghambat: Perbedaan mata uang dan risiko fluktuasi kurs, konflik keamanan/politik, biaya angkut lintas samudra, serta kebijakan proteksi ketat dari negara tujuan.',
        highlights: [
          'Manfaat: Penuhi Kebutuhan, Perluas Pasar & Efisiensi',
          'Pendorong: SDA · Iklim · Teknologi · Kualitas SDM',
          'Penghambat: Kurs Mata Uang · Konflik · Proteksi Negara Lain',
        ],
        imageCaption: 'Kapal kontainer dan perjanjian dagang menghubungkan produk unggulan Indonesia ke pasar global',
      },
      {
        heading: '2. Teori Keunggulan Mutlak & Komparatif',
        body:
          'Dua landasan teori klasik menjelaskan mengapa perdagangan lintas negara saling menguntungkan:\n• Teori Keunggulan Mutlak (Absolute Advantage — Adam Smith): Suatu negara harus mengekspor barang yang mampu ia produksi lebih banyak atau lebih murah secara langsung dibanding negara mitra, dan mengimpor barang yang lebih mahal bila diproduksi sendiri.\n• Teori Keunggulan Komparatif (Comparative Advantage — David Ricardo): Meski sebuah negara lebih efisien dalam memproduksi dua jenis barang sekaligus, kedua negara tetap untung berdagang jika masing-masing fokus pada barang dengan BIAYA PELUANG (opportunity cost) paling rendah!',
        highlights: [
          'Smith (Mutlak): Biaya Riil Lebih Murah / Output Lebih Banyak',
          'Ricardo (Komparatif): Fokus Biaya Peluang Terendah',
          'Spesialisasi Menguntungkan Kedua Negara Mitra',
        ],
        imageCaption: 'Keunggulan komparatif membuat perdagangan global tetap bernilai bagi negara maju maupun berkembang',
      },
      {
        heading: '3. Kebijakan Perdagangan Internasional & Neraca Pembayaran',
        body:
          'Pemerintah mengatur lalu lintas ekspor–impor lewat lima instrumen kebijakan utama:\n• Tarif (Bea Masuk): Pajak atas barang impor agar harga barang luar tidak mematikan produsen lokal.\n• Kuota Impor: Pembatasan jumlah fisik barang impor yang boleh masuk dalam periode tertentu.\n• Subsidi Ekspor: Bantuan biaya bagi eksportir dalam negeri agar harga jual produk lokal lebih bersaing di pasar dunia.\n• Larangan Impor: Penghentian penuh barang tertentu demi kesehatan, keselamatan, atau perlindungan industri strategis.\n• Politik Dumping: Menjual barang di pasar luar negeri dengan harga lebih rendah daripada di pasar dalam negeri untuk merebut pangsa pasar.\n\nSeluruh transaksi internasional tersebut dicatat rapi selama satu tahun dalam Neraca Pembayaran Internasional (Balance of Payments / BOP), yang memuat Transaksi Berjalan (ekspor–impor barang, jasa, pendapatan, transfer), Transaksi Modal & Finansial (investasi asing & pinjaman), serta perubahan cadangan devisa.',
        highlights: [
          'Proteksi Impor: Tarif · Kuota · Larangan Impor',
          'Dorongan Ekspor: Subsidi Ekspor · (Dumping Berisiko Sengketa)',
          'BOP: Catatan 1 Tahun Transaksi Berjalan, Modal & Devisa',
        ],
        imageCaption: 'Neraca pembayaran menjadi rapor keuangan resmi suatu negara di kancah global',
      },
    ],
    artCards: [
      {
        badge: 'Tarif & Kuota',
        title: 'Lindungi Industri Lokal',
        detail: 'Tarif mengenakan pajak bea masuk; kuota membatasi jumlah fisik barang impor yang masuk ke pasar domestik.',
      },
      {
        badge: 'Subsidi & Dumping',
        title: 'Dorong Ekspor',
        detail: 'Subsidi menekan biaya eksportir lokal; dumping menjual lebih murah di luar negeri untuk merebut pasar.',
      },
      {
        badge: 'BOP (1 Tahun)',
        title: 'Rapor Global Negara',
        detail: 'Merangkum transaksi berjalan (barang/jasa), modal & finansial, serta posisi cadangan devisa nasional.',
      },
    ],
    keyConcepts: [
      { term: 'Absolute Advantage', definition: 'Keunggulan mutlak Adam Smith: mampu menghasilkan barang lebih efisien dibanding negara lain.' },
      { term: 'Comparative Advantage', definition: 'Keunggulan komparatif David Ricardo: keunggulan berdasarkan biaya peluang terkecil.' },
      { term: 'Tarif (Bea Masuk)', definition: 'Pungutan pajak pemerintah atas barang impor yang masuk ke wilayah pabean dalam negeri.' },
      { term: 'Kuota Impor', definition: 'Batas maksimal volume atau jumlah barang impor yang diizinkan masuk dalam jangka waktu tertentu.' },
      { term: 'Politik Dumping', definition: 'Strategi menjual barang di pasar luar negeri lebih murah daripada di pasar dalam negeri.' },
      { term: 'Neraca Pembayaran (BOP)', definition: 'Catatan sistematis seluruh transaksi ekonomi penduduk suatu negara dengan luar negeri dalam setahun.' },
    ],
    workedExample:
      'Contoh Nyata Keunggulan Mutlak (1 Hari Kerja):\n• Indonesia: menghasilkan 20 kg kopi atau 10 meter kain.\n• Negara Mitra: menghasilkan 10 kg kopi atau 25 meter kain.\n\nSiapa unggul mutlak? Indonesia unggul mutlak pada KOPI (20 > 10), sedangkan Negara Mitra unggul mutlak pada KAIN (25 > 10). Bila Indonesia berspesialisasi di kopi dan Negara Mitra di kain lalu bertukar hasil, keduanya memperoleh barang lebih banyak dengan tenaga kerja yang sama!',
    reflectionQuestions: [
      'Jelaskan 2 faktor pendorong dan 2 faktor penghambat perdagangan internasional!',
      'Kapan pemerintah sebaiknya memilih kebijakan kuota impor atau tarif bea masuk untuk melindungi petani/UMKM lokal?',
      'Mengapa praktik politik dumping sering memicu protes atau sengketa perdagangan dari negara tujuan?',
    ],
    practiceTask:
      'Buka simulasi Kebijakan Perdagangan & BOP di Bab 2! Pilih 2 instrumen proteksi (misal Tarif dan Subsidi Ekspor), lalu tuliskan masing-masing 1 keuntungan bagi produsen lokal dan 1 dampak yang perlu diwaspadai konsumen.',
  },
];
