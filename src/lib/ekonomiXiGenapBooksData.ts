import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — Ekonomi Kelas XI Semester Genap
 * Mata Pelajaran: Ekonomi
 * Kelas XI · Fase F · Semester Genap · SMAN 2 Buay Bahuga
 *
 * 1 Buku = 1 Topik:
 * - Topik 1: Teori Uang, Indeks Harga, dan Inflasi (Keynes, IHK, Demand-Pull & Cost-Push)
 * - Topik 2: Kebijakan Moneter dan Kebijakan Fiskal (BI, APBN, APBD & Perpajakan)
 * - Topik 3: Pengayaan — Perdagangan dan Kerja Sama Ekonomi Internasional (Smith, Ricardo, BOP & Devisa)
 */
export const EKONOMI_KELAS_XI_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // TOPIK 1 — Teori Uang, Indeks Harga, dan Inflasi
  // =========================================================================
  {
    id: 'ba-ekonomi-xi-genap-topik1',
    subjectName: 'Ekonomi',
    chapterNumber: 1,
    chapterLabel: 'Topik 1 · Buku Bergambar XI (Genap)',
    title: 'Teori Uang, Indeks Harga (IHK) & Inflasi dalam Kehidupan Modern',
    bookField: 'Topik 1',
    bookGrade: 'XI',
    bookTheme: 'Teori Uang, Indeks Harga & Inflasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Membahas permintaan uang Keynes, penawaran uang bank sentral, penghitungan Indeks Harga Konsumen (IHK), serta penyebab dan dampak inflasi terhadap daya beli.',
    coverKey: 'ekonomi_xi_genap_topik1',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XI',
    econDiagram: 'inflation_ihk',
    learningObjectives: [
      'Menjelaskan tiga motif permintaan uang menurut Teori Keynes (transaksi, berjaga-jaga, dan spekulasi) serta kendali penawaran uang oleh bank sentral.',
      'Menghitung perubahan biaya hidup masyarakat menggunakan Indeks Harga Konsumen (IHK).',
      'Membedakan penyebab inflasi: demand-pull inflation (tarikan permintaan) dan cost-push inflation (dorongan biaya).',
      'Menganalisis dampak perubahan inflasi terhadap daya beli masyarakat sehari-hari.',
    ],
    summary:
      'Mengapa kita selalu menyimpan uang dalam tiga bentuk—untuk belanja harian, dana darurat di celengan, dan tabungan/investasi masa depan? Dan mengapa uang Rp50.000 hari ini tidak membeli sebanyak tahun-tahun lalu? Topik 1 ini membantumu memahami peran uang dalam ekonomi modern, cara membaca perubahan biaya hidup lewat IHK, serta membedakan pemicu inflasi dari sisi permintaan maupun biaya produksi!',
    sections: [
      {
        heading: '1. Teori Permintaan dan Penawaran Uang',
        body:
          'Permintaan uang menggambarkan seberapa besar uang yang ingin dipegang masyarakat. Menurut Teori John Maynard Keynes (Liquidity Preference), ada tiga motif utama:\n• Motif Transaksi: Memegang uang untuk memenuhi kebutuhan belanja rutin sehari-hari (makan, ongkos sekolah, alat tulis).\n• Motif Berjaga-jaga (Precautionary): Menyimpan dana cadangan guna menghadapi kejadian tak terduga seperti sakit atau perbaikan kendaraan.\n• Motif Spekulasi: Memegang uang untuk mencari keuntungan melalui peluang investasi ketika suku bunga atau harga aset berubah.\n\nSementara itu, Penawaran Uang adalah jumlah uang beredar (M1 dan M2) yang dikendalikan langsung oleh Bank Sentral (Bank Indonesia) guna menjaga keseimbangan harga dan kelancaran ekonomi.',
        highlights: [
          'Transaksi: Belanja Kebutuhan Rutin',
          'Berjaga-jaga: Dana Darurat Tak Terduga',
          'Spekulasi: Peluang Investasi & Suku Bunga',
        ],
        imageCaption: 'Tiga tujuan utama memegang uang: belanja harian, dana darurat, dan investasi',
      },
      {
        heading: '2. Indeks Harga & Pengukuran Biaya Hidup (IHK)',
        body:
          'Indeks Harga adalah angka statistik yang menunjukkan perubahan rata-rata harga sekumpulan barang dan jasa dari satu periode ke periode lainnya.\n\nIndeks yang paling akrab dengan kehidupan keluarga adalah Indeks Harga Konsumen (IHK), yang mencatat perubahan harga keranjang barang kebutuhan pokok (pangan, sandang, perumahan, transportasi, pendidikan). Rumus dasarnya:\n• IHK = (ΣPn ÷ ΣP0) × 100\n• Laju Inflasi = [(IHKt − IHKt−1) ÷ IHKt−1] × 100%\n\nJika IHK naik dari 100 menjadi 105, berarti biaya hidup rata-rata meningkat sekitar 5% dibanding tahun dasar!',
        highlights: [
          'IHK Mengukur Rata-Rata Biaya Hidup Rumah Tangga',
          'Membandingkan Harga Berjalan (Pn) vs Tahun Dasar (P0)',
          'Menjadi Dasar Penyesuaian Upah & Kebijakan BI',
        ],
        imageCaption: 'Perubahan harga sekeranjang kebutuhan pokok dihitung melalui IHK',
      },
      {
        heading: '3. Inflasi: Penyebab & Dampaknya pada Daya Beli',
        body:
          'Inflasi adalah kenaikan harga barang dan jasa secara umum dan terus-menerus dalam jangka waktu tertentu (bukan sekadar kenaikan satu barang musiman).\n\nDua pemicu utamanya:\n• Tarikan Permintaan (Demand-Pull Inflation): Belanja masyarakat atau pemerintah melonjak jauh lebih cepat dibanding kemampuan produksi sehingga harga terdorong naik.\n• Dorongan Biaya (Cost-Push Inflation): Biaya produksi meningkat tajam (misalnya kenaikan harga BBM, bahan baku impor, atau gangguan panen) sehingga produsen menaikkan harga jual.\n\nDampak langsung inflasi terasa pada daya beli: jika kenaikan harga melebihi kenaikan gaji atau uang saku, maka jumlah barang yang bisa dibeli dengan nominal uang yang sama akan berkurang.',
        highlights: [
          'Demand-Pull: Permintaan Terlalu Tinggi',
          'Cost-Push: Biaya Bahan Baku & Produksi Naik',
          'Inflasi Tinggi Menggerus Daya Beli Uang',
        ],
        imageCaption: 'Menjaga keseimbangan pasokan dan permintaan agar daya beli masyarakat tetap aman',
      },
    ],
    artCards: [
      {
        badge: 'Motif 1',
        title: 'Transaksi',
        detail: 'Uang siap pakai di dompet/rekening untuk kebutuhan makan, transportasi, dan belanja harian.',
      },
      {
        badge: 'Motif 2',
        title: 'Berjaga-jaga',
        detail: 'Simpanan dana darurat untuk mengantisipasi biaya kesehatan, bencana, atau keperluan mendadak.',
      },
      {
        badge: 'Motif 3',
        title: 'Spekulasi',
        detail: 'Dana yang disiapkan guna meraih imbal hasil saat peluang investasi atau suku bunga menarik.',
      },
    ],
    keyConcepts: [
      { term: 'Motif Keynes', definition: 'Tiga alasan masyarakat memegang uang: transaksi, berjaga-jaga, dan spekulasi.' },
      { term: 'Penawaran Uang', definition: 'Jumlah uang beredar di masyarakat (uang kartal dan giral) yang dikendalikan Bank Sentral.' },
      { term: 'Indeks Harga Konsumen (IHK)', definition: 'Ukuran statistik perubahan rata-rata harga keranjang barang dan jasa konsumsi rumah tangga.' },
      { term: 'Demand-Pull Inflation', definition: 'Inflasi yang dipicu kelebihan permintaan agregat dibanding kapasitas penawaran.' },
      { term: 'Cost-Push Inflation', definition: 'Inflasi yang timbul akibat naiknya biaya input produksi seperti energi dan bahan baku.' },
      { term: 'Daya Beli Riil', definition: 'Jumlah nyata barang atau jasa yang mampu diperoleh dari sejumlah uang setelah memperhitungkan harga.' },
    ],
    workedExample:
      'Contoh Simulasi Daya Beli & IHK:\nPada tahun dasar, satu keranjang belanja keluarga (beras, minyak, telur, dan transport) berharga Rp70.000 (IHK = 100). Setahun kemudian, biaya keranjang yang sama menjadi Rp73.500.\n• IHK = (73.500 ÷ 70.000) × 100 = 105,0.\n• Laju Inflasi = 5,0% (tergolong Inflasi Ringan).\n\nCoba geser harga tiap barang pada simulasi keranjang IHK di atas untuk melihat langsung perubahan indeks dan kategori inflasinya!',
    reflectionQuestions: [
      'Bagaimana caramu membagi uang saku agar mencerminkan motif transaksi dan berjaga-jaga?',
      'Berikan masing-masing 1 contoh nyata pemicu demand-pull inflation dan cost-push inflation di sekitarmu!',
      'Mengapa kenaikan satu harga barang (misalnya cabai saat hujan) belum otomatis disebut inflasi umum?',
    ],
    practiceTask:
      'Gunakan simulasi IHK di Topik 1 untuk mencatat skenario kenaikan harga bahan pokok sebesar ±10%. Kemudian tuliskan 2 langkah sederhana yang bisa dilakukan keluarga untuk menjaga daya beli tetap sehat!',
  },

  // =========================================================================
  // TOPIK 2 — Kebijakan Moneter dan Kebijakan Fiskal
  // =========================================================================
  {
    id: 'ba-ekonomi-xi-genap-topik2',
    subjectName: 'Ekonomi',
    chapterNumber: 2,
    chapterLabel: 'Topik 2 · Buku Bergambar XI (Genap)',
    title: 'Kebijakan Moneter & Kebijakan Fiskal: BI, APBN, APBD & Pajak',
    bookField: 'Topik 2',
    bookGrade: 'XI',
    bookTheme: 'Kebijakan Moneter, Fiskal & APBN',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Mengulas instrumen Bank Indonesia (OPT, diskonto, GWM, imbauan moral), kebijakan fiskal pemerintah, serta peran APBN, APBD, dan perpajakan.',
    coverKey: 'ekonomi_xi_genap_topik2',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XI',
    econDiagram: 'monetary_fiscal',
    learningObjectives: [
      'Membedakan tujuan serta pelaksana Kebijakan Moneter (Bank Indonesia) dan Kebijakan Fiskal (Pemerintah).',
      'Menjelaskan 4 instrumen utama kebijakan moneter: operasi pasar terbuka, politik diskonto, cadangan kas minimum, dan imbauan moral.',
      'Menguraikan fungsi alokasi, distribusi, dan stabilisasi dalam APBN serta APBD.',
      'Menjelaskan peran pajak sebagai sumber penerimaan utama untuk membiayai pembangunan dan kesejahteraan masyarakat.',
    ],
    summary:
      'Ekonomi sebuah negara ibarat kapal besar yang berlayar di lautan: kadang gelombang inflasi terlalu tinggi, kadang angin pertumbuhan terasa terlalu lesu. Untuk menjaga kapal tetap seimbang, Indonesia mengandalkan dua kemudi utama yang bekerja serasi—Kebijakan Moneter oleh Bank Indonesia dan Kebijakan Fiskal oleh Pemerintah melalui APBN, APBD, dan pajak. Mari uji kedua kemudi itu langsung lewat simulasi interaktif di Topik 2!',
    sections: [
      {
        heading: '1. Kebijakan Moneter (Bank Indonesia)',
        body:
          'Kebijakan moneter adalah kebijakan bank sentral (Bank Indonesia) untuk mengatur jumlah uang beredar dan suku bunga demi kestabilan nilai rupiah serta mendukung pertumbuhan ekonomi.\n\nEmpat instrumen utamanya:\n• Operasi Pasar Terbuka (OPT): BI menjual surat berharga (SBN/SBI) untuk menyerap uang beredar saat inflasi tinggi, atau membelinya saat ekonomi butuh tambahan likuiditas.\n• Politik Diskonto (Suku Bunga Acuan): Menaikkan BI-Rate agar masyarakat gemar menabung dan menahan inflasi, atau menurunkannya agar kredit usaha lebih ringan.\n• Cadangan Kas Minimum (GWM): Mengatur persentase minimal dana simpanan nasabah yang wajib disimpan bank di BI (tidak boleh dipinjamkan).\n• Imbauan Moral (Moral Suasion): Arahan atau komunikasi langsung BI kepada perbankan agar penyaluran kredit tetap sehat dan berhati-hati.',
        highlights: [
          'Operasi Pasar Terbuka: Jual/Beli Surat Berharga',
          'Politik Diskonto: Pengaturan Suku Bunga Acuan',
          'GWM & Imbauan Moral: Jaga Likuiditas & Kredit Sehat',
        ],
        imageCaption: 'Bank Indonesia mengatur suku bunga dan likuiditas agar nilai rupiah tetap stabil',
      },
      {
        heading: '2. Kebijakan Fiskal (Pemerintah)',
        body:
          'Kebijakan fiskal adalah kebijakan pemerintah dalam mengatur penerimaan negara (terutama pajak) dan pengeluaran negara melalui APBN untuk menstabilkan perekonomian serta mendorong lapangan kerja.\n\nArah kebijakan fiskal menyesuaikan kondisi ekonomi:\n• Fiskal Ekspansif (saat ekonomi lesu): Pemerintah menambah belanja pembangunan/bansos dan atau meringankan tarif pajak agar daya beli masyarakat bangkit.\n• Fiskal Kontraktif (saat inflasi terlalu tinggi): Pemerintah mengerem belanja non-prioritas dan mengoptimalkan penerimaan pajak agar lonjakan permintaan mereda.',
        highlights: [
          'Ekspansif: Tambah Belanja / Keringanan Pajak',
          'Kontraktif: Rem Belanja / Optimalkan Pajak',
          'Sinergi dengan BI Menjaga Ekonomi Tetap Tumbuh',
        ],
        imageCaption: 'Pemerintah mengelola anggaran untuk menggerakkan fasilitas publik dan kesejahteraan warga',
      },
      {
        heading: '3. APBN, APBD, dan Peran Strategis Perpajakan',
        body:
          'Anggaran Pendapatan dan Belanja Negara (APBN) dan Daerah (APBD) memiliki tiga fungsi utama:\n• Fungsi Alokasi: Membiayai sarana publik penting seperti jalan, jembatan, sekolah, puskesmas, dan jaringan air bersih.\n• Fungsi Distribusi: Memeratakan kesejahteraan melalui subsidi tepat sasaran, jaminan kesehatan (JKN), serta beasiswa pendidikan.\n• Fungsi Stabilisasi: Menjaga stabilitas harga, nilai ekonomi, dan kesempatan kerja di masa krisis maupun ekspansi.\n\nDari mana dananya berasal? Sebagian besar berasal dari PAJAK (seperti PPh, PPN, dan PBB/PKB di daerah)! Membayar pajak tepat waktu adalah wujud gotong royong modern membangun sekolah, jalan raya, dan layanan masyarakat.',
        highlights: [
          'Alokasi: Infrastruktur, Sekolah & Layanan Kesehatan',
          'Distribusi: Subsidi, Beasiswa & Bantuan Tepat Sasaran',
          'Stabilisasi: Peredam Gejolak Harga & Krisis Ekonomi',
        ],
        imageCaption: 'Pajak masyarakat kembali menjadi fasilitas publik nyata di kota dan desa',
      },
    ],
    artCards: [
      {
        badge: 'Moneter (BI)',
        title: 'Kendali Uang & Bunga',
        detail: 'Memakai OPT, suku bunga acuan (diskonto), cadangan kas minimum (GWM), dan imbauan moral.',
      },
      {
        badge: 'Fiskal (APBN)',
        title: 'Pajak & Belanja Negara',
        detail: 'Mengatur penerimaan pajak serta alokasi anggaran pembangunan guna menjaga daya beli dan pertumbuhan.',
      },
      {
        badge: '3 Fungsi',
        title: 'Alokasi · Distribusi · Stabilisasi',
        detail: 'APBN dan APBD mewujudkan fasilitas umum, pemerataan kesejahteraan, dan stabilitas ekonomi daerah–nasional.',
      },
    ],
    keyConcepts: [
      { term: 'Operasi Pasar Terbuka', definition: 'Kegiatan BI membeli atau menjual surat berharga negara untuk memengaruhi jumlah uang beredar.' },
      { term: 'Politik Diskonto', definition: 'Pengaturan tingkat suku bunga acuan oleh bank sentral untuk mendorong atau mengerem kredit.' },
      { term: 'Cadangan Kas Minimum (GWM)', definition: 'Proporsi minimal simpanan bank yang harus ditempatkan di Bank Indonesia.' },
      { term: 'Imbauan Moral', definition: 'Komunikasi persuasif bank sentral kepada bank umum agar mendukung stabilitas keuangan.' },
      { term: 'APBN & APBD', definition: 'Rencana keuangan tahunan pemerintah pusat (APBN) dan pemerintah daerah (APBD) bersama DPR/DPRD.' },
      { term: 'Fungsi Alokasi, Distribusi & Stabilisasi', definition: 'Tiga mandat anggaran publik untuk sarana umum, pemerataan pendapatan, dan kestabilan ekonomi.' },
    ],
    workedExample:
      'Skenario Koordinasi BI & Pemerintah Saat Ekonomi Melambat:\n• Langkah Moneter (BI): Menurunkan suku bunga acuan (diskonto) dan membeli surat berharga agar bank lebih mudah menyalurkan kredit modal kerja ke UMKM.\n• Langkah Fiskal (Pemerintah): Mempercepat proyek padat karya jalan desa (fungsi alokasi), menyalurkan beasiswa siswa (fungsi distribusi), serta menjaga daya beli keluarga rentan (fungsi stabilisasi).',
    reflectionQuestions: [
      'Mengapa saat inflasi tinggi Bank Indonesia justru memilih menaikkan suku bunga acuan dan menjual surat berharga?',
      'Sebutkan 3 contoh manfaat nyata penerimaan pajak yang bisa kamu rasakan di lingkungan sekolah atau desamu!',
      'Apa perbedaan utama pelaksana dan instrumen antara Kebijakan Moneter dengan Kebijakan Fiskal?',
    ],
    practiceTask:
      'Buka simulasi Moneter–Fiskal di Topik 2! Bandingkan langkah kebijakan saat "Inflasi Tinggi" dan saat "Ekonomi Lesu", lalu tuliskan 1 contoh penerapan fungsi alokasi, distribusi, dan stabilisasi APBD di Kabupaten Way Kanan / Provinsimu.',
  },

  // =========================================================================
  // TOPIK 3 — Pengayaan: Perdagangan dan Kerja Sama Ekonomi Internasional
  // =========================================================================
  {
    id: 'ba-ekonomi-xi-genap-topik3',
    subjectName: 'Ekonomi',
    chapterNumber: 3,
    chapterLabel: 'Topik 3 · Pengayaan XI (Genap)',
    title: 'Perdagangan Internasional, Neraca Pembayaran & Devisa',
    bookField: 'Topik 3',
    bookGrade: 'XI',
    bookTheme: 'Pengayaan: Ekonomi Internasional',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Mengenal ekspor–impor, teori keunggulan mutlak (Adam Smith) dan komparatif (David Ricardo), neraca pembayaran, serta valuta asing (devisa).',
    coverKey: 'ekonomi_xi_genap_topik3',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XI',
    econDiagram: 'international_trade',
    learningObjectives: [
      'Menjelaskan alasan terjadinya ekspor–impor serta manfaat kerja sama ekonomi internasional bagi Indonesia.',
      'Membedakan teori Keunggulan Mutlak (Adam Smith) dan Keunggulan Komparatif (David Ricardo).',
      'Membaca komponen utama Neraca Pembayaran (neraca perdagangan, neraca berjalan, dan neraca modal).',
      'Menghitung transaksi perdagangan sederhana menggunakan kurs valuta asing (devisa).',
    ],
    summary:
      'Kopi Lampung yang harum diekspor ke Eropa dan Jepang, sementara ponsel atau panel surya yang kita pakai sehari-hari diimpor dari negara mitra! Tidak ada satu pun negara di dunia yang benar-benar bisa memenuhi semua kebutuhannya sendiri dengan efisien. Di buku pengayaan Topik 3 ini kita menjelajahi pelabuhan perdagangan dunia, teori Adam Smith dan David Ricardo, neraca pembayaran, hingga cara menghitung nilai tukar devisa!',
    sections: [
      {
        heading: '1. Perdagangan Internasional: Teori Smith & Ricardo',
        body:
          'Perdagangan internasional adalah kegiatan tukar-menukar barang dan jasa (ekspor–impor) antarnegara untuk memperoleh keuntungan bersama. Dua teori klasik yang wajib kamu kenali:\n• Keunggulan Mutlak (Adam Smith): Suatu negara unggul mutlak jika mampu memproduksi suatu barang dengan jumlah lebih banyak atau biaya lebih murah dibanding negara lain menggunakan sumber daya yang sama. Contoh: Indonesia unggul memproduksi rempah dan kopi, Jepang unggul memproduksi mesin presisi.\n• Keunggulan Komparatif (David Ricardo): Sekalipun satu negara lebih efisien pada DUA barang sekaligus, perdagangan tetap menguntungkan bila tiap negara berspesialisasi pada barang dengan biaya peluang (opportunity cost) paling rendah!',
        highlights: [
          'Adam Smith: Keunggulan Mutlak (Lebih Efisien Langsung)',
          'David Ricardo: Keunggulan Komparatif (Biaya Peluang Terendah)',
          'Spesialisasi Meningkatkan Efisiensi & Pilihan Barang',
        ],
        imageCaption: 'Kapal niaga menghubungkan hasil unggulan daerah Indonesia dengan pasar mancanegara',
      },
      {
        heading: '2. Neraca Pembayaran (Balance of Payments)',
        body:
          'Seluruh catatan transaksi ekonomi penduduk suatu negara dengan negara lain selama satu tahun dirangkum dalam Neraca Pembayaran (NPI/BOP):\n• Neraca Perdagangan (Barang): Mencatat selisih nilai ekspor barang dan impor barang (X − M). Surplus jika ekspor > impor; defisit jika impor > ekspor.\n• Neraca Berjalan (Current Account): Gabungan neraca perdagangan barang, perdagangan jasa (pariwisata, pengangkutan), pendapatan, serta transfer berjalan.\n• Neraca Modal & Finansial: Mencatat arus masuk–keluar investasi asing (FDI), pinjaman luar negeri, dan transaksi portofolio.',
        highlights: [
          'Neraca Perdagangan: Ekspor Barang − Impor Barang',
          'Neraca Berjalan: Barang + Jasa + Pendapatan + Transfer',
          'Neraca Modal: Investasi Asing & Arus Modal',
        ],
        imageCaption: 'Pencatatan rapi arus ekspor, impor, dan investasi membantu menjaga ketahanan ekonomi nasional',
      },
      {
        heading: '3. Devisa & Valuta Asing',
        body:
          'Untuk membayar transaksi antarnegara, mata uang rupiah tidak otomatis diterima di luar negeri—negara menggunakan DEVISA (valuta asing seperti USD, EUR, JPY, atau emas dan surat berharga internasional).\n\nSumber devisa Indonesia antara lain:\n• Hasil ekspor barang dan jasa (komoditas kopi, sawit, batik, jasa pariwisata).\n• Kiriman uang (remitansi) pekerja migran Indonesia.\n• Investasi dan pinjaman luar negeri.\n\nNilai tukar (kurs) antara rupiah dan valuta asing sangat memengaruhi harga: saat kurs rupiah melemah terhadap dolar, eksportir menerima rupiah lebih besar sementara biaya impor barang menjadi lebih mahal.',
        highlights: [
          'Devisa: Alat Pembayaran Internasional (Valas & Emas)',
          'Sumber Devisa: Ekspor · Pariwisata · Remitansi · Investasi',
          'Perubahan Kurs Memengaruhi Daya Saing Ekspor & Impor',
        ],
        imageCaption: 'Cadangan devisa yang kuat membantu Indonesia membiayai impor penting dan menstabilkan kurs',
      },
    ],
    artCards: [
      {
        badge: 'Adam Smith',
        title: 'Keunggulan Mutlak',
        detail: 'Setiap negara fokus memproduksi barang yang biaya produksinya paling efisien secara langsung.',
      },
      {
        badge: 'David Ricardo',
        title: 'Keunggulan Komparatif',
        detail: 'Perdagangan tetap menguntungkan selama tiap negara memilih barang dengan biaya peluang terkecil.',
      },
      {
        badge: 'BOP & Devisa',
        title: 'Neraca & Valuta Asing',
        detail: 'Mencatat ekspor–impor barang, jasa, serta arus modal menggunakan alat pembayaran valuta asing.',
      },
    ],
    keyConcepts: [
      { term: 'Ekspor & Impor', definition: 'Ekspor adalah penjualan barang/jasa ke luar negeri; impor adalah pembelian barang/jasa dari luar negeri.' },
      { term: 'Keunggulan Mutlak', definition: 'Kemampuan suatu negara menghasilkan produk lebih banyak atau lebih murah dibanding negara lain (Adam Smith).' },
      { term: 'Keunggulan Komparatif', definition: 'Keunggulan memproduksi suatu barang dengan biaya peluang relatif paling kecil (David Ricardo).' },
      { term: 'Neraca Perdagangan', definition: 'Selisih antara nilai ekspor barang dan nilai impor barang suatu negara dalam satu periode.' },
      { term: 'Neraca Berjalan', definition: 'Catatan transaksi barang, jasa, pendapatan primer, dan transfer berjalan antarnegara.' },
      { term: 'Devisa / Valuta Asing', definition: 'Alat pembayaran luar negeri yang diterima secara internasional untuk transaksi perdagangan dan utang.' },
    ],
    workedExample:
      'Contoh Perhitungan Neraca Perdagangan & Kurs Devisa:\nSebuah negara mencatat Ekspor barang US$240 miliar dan Impor barang US$205 miliar pada kurs Rp16.000/US$.\n• Neraca Perdagangan = 240 − 205 = +US$35 miliar (Surplus Perdagangan!).\n• Dalam nilai rupiah = 35 miliar × Rp16.000 = Rp560 triliun tambahan penerimaan bersih barang.',
    reflectionQuestions: [
      'Menurut David Ricardo, mengapa dua negara tetap bisa saling diuntungkan lewat perdagangan meski salah satunya lebih unggul di semua produk?',
      'Sebutkan 2 sumber devisa utama Indonesia dari daerahmu atau sektor pariwisata!',
      'Apa dampak melemahnya nilai tukar rupiah bagi importir bahan baku dibanding bagi eksportir kopi?',
    ],
    practiceTask:
      'Gunakan simulasi Neraca Perdagangan & Kurs Devisa di Topik 3! Catat 2 produk ekspor unggulan asal Provinsi Lampung/daerahmu serta 2 barang impor yang sering kamu jumpai di sekolah atau rumah.',
  },
];
