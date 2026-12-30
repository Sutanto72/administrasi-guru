import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — Ekonomi Kelas XII Semester Genap
 * Mata Pelajaran: Ekonomi
 * Kelas XII · Fase F · Semester Genap · SMAN 2 Buay Bahuga
 *
 * 1 Buku = 1 Topik:
 * - Topik 1: Siklus Akuntansi Perusahaan Dagang
 * - Topik 2: Kebijakan Fiskal (APBN dan APBD)
 * - Topik 3: Ekonomi dan Kerja Sama Internasional
 */
export const EKONOMI_KELAS_XII_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // TOPIK 1 — Siklus Akuntansi Perusahaan Dagang
  // =========================================================================
  {
    id: 'ba-ekonomi-xii-genap-topik1',
    subjectName: 'Ekonomi',
    chapterNumber: 1,
    chapterLabel: 'Topik 1 · Buku Bergambar XII (Genap)',
    title: 'Siklus Akuntansi Perusahaan Dagang: Jurnal Khusus hingga Penutupan',
    bookField: 'Topik 1',
    bookGrade: 'XII',
    bookTheme: 'Siklus Akuntansi Perusahaan Dagang',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Mengulas karakteristik & akun khusus, 4 jurnal khusus + jurnal umum, buku besar pembantu, penyesuaian persediaan, neraca lajur, laporan keuangan, hingga jurnal penutup.',
    coverKey: 'ekonomi_xii_genap_topik1',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 55,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XII',
    econDiagram: 'trading_accounting_cycle',
    learningObjectives: [
      'Membedakan karakteristik transaksi dan akun-akun khusus perusahaan dagang dibandingkan perusahaan jasa.',
      'Mengelompokkan bukti transaksi secara tepat ke dalam empat jurnal khusus dan jurnal umum (memorial).',
      'Menjelaskan alur pengikhtisaran dari posting buku besar utama & pembantu, neraca saldo, penyesuaian persediaan, hingga kertas kerja (neraca lajur).',
      'Menyusun rangkaian laporan keuangan perusahaan dagang (laba rugi, perubahan modal, neraca, arus kas), jurnal penutup, dan neraca saldo setelah penutupan.',
    ],
    summary:
      'Pernah melihat kasir toko alat tulis atau minimarket mencatat barang masuk, diskon belanja, hingga retur barang rusak? Di kelas XI kamu sudah menguasai akuntansi perusahaan jasa. Kini saatnya naik kelas! Pada Topik 1 ini kita menyelami seluruh siklus akuntansi perusahaan dagang—mulai dari memilah bukti transaksi ke empat jurnal khusus hingga menutup pembukuan agar siap memulai periode baru dengan rapi dan akurat.',
    sections: [
      {
        heading: '1. Karakteristik dan Akun Khusus Perusahaan Dagang',
        body:
          'Berbeda dengan perusahaan jasa yang menjual layanan, perusahaan dagang membeli barang jadi lalu menjualnya kembali tanpa mengubah bentuk fisiknya untuk memperoleh laba. Oleh karena itu, muncul akun-akun khusus yang tidak dijumpai di perusahaan jasa:\n• Pembelian & Retur Pembelian/PH: Mencatat harga pokok barang dagang yang dibeli serta pengembalian atau pengurangan harga karena rusak/tidak sesuai.\n• Potongan Pembelian & Beban Angkut Pembelian: Mencatat diskon pelunasan cepat dari pemasok (misal syarat 2/10, n/30) dan ongkos kirim yang ditanggung pembeli (FOB Shipping Point).\n• Penjualan, Retur Penjualan/PH & Potongan Penjualan: Mencatat pendapatan jual barang dagang, barang yang dikembalikan pelanggan, serta diskon penjualan tunai/pelunasan cepat.\n• Persediaan Barang Dagang & Harga Pokok Penjualan (HPP): Mencatat stok barang siap jual di awal/akhir periode serta biaya perolehan barang yang berhasil terjual.',
        highlights: [
          'Pembelian · Retur · Potongan · Beban Angkut',
          'Penjualan · Retur & Potongan Penjualan',
          'Syarat FOB & Kredit Dagang (2/10, n/30)',
        ],
        imageCaption: 'Pengelompokan nota pembelian, faktur, dan kuitansi memudahkan pemilik toko memantau stok dan laba',
      },
      {
        heading: '2. Pencatatan Transaksi ke Empat Jurnal Khusus & Jurnal Umum',
        body:
          'Karena transaksi jual beli di perusahaan dagang berlangsung sangat sering dan berulang, pencatatan dipecah ke dalam empat jurnal khusus dan satu jurnal umum:\n• Jurnal Pembelian: Khusus mencatat pembelian barang dagang atau aset secara KREDIT (dengan faktur beli).\n• Jurnal Pengeluaran Kas: Mencatat semua aliran uang KELUAR (pembelian tunai, bayar utang dagang, beban usaha, prive).\n• Jurnal Penjualan: Khusus mencatat penjualan barang dagang secara KREDIT (dengan faktur jual).\n• Jurnal Penerimaan Kas: Mencatat semua aliran uang MASUK (penjualan tunai, pelunasan piutang dagang, pendapatan lain, setoran modal).\n• Jurnal Umum (Memorial): Menampung transaksi yang tidak muat di empat jurnal khusus, seperti retur pembelian/penjualan kredit, penyesuaian, dan penutupan.',
        highlights: [
          'Pembelian & Penjualan: Khusus Transaksi Kredit',
          'Pengeluaran & Penerimaan Kas: Arus Uang Tunai',
          'Jurnal Umum: Retur Kredit & Transaksi Lainnya',
        ],
        imageCaption: 'Empat jurnal khusus bekerja seperti laci arsip terpisah agar pencatatan cepat dan minim salah',
      },
      {
        heading: '3. Tahap Pengikhtisaran: Buku Besar, Penyesuaian & Neraca Lajur',
        body:
          'Setiap akhir periode (bulanan/tahunan), data dari seluruh jurnal diringkas melalui tahap pengikhtisaran:\n• Posting ke Buku Besar Utama & Buku Besar Pembantu: Rekapitulasi total jurnal khusus dipindahkan ke buku besar utama, sementara rincian nama tiap pemasok dan pelanggan dicatat di Buku Besar Pembantu Utang dan Buku Besar Pembantu Piutang.\n• Neraca Saldo (Trial Balance): Menguji keseimbangan jumlah saldo Debit dan Kredit seluruh akun sebelum penyesuaian.\n• Jurnal Penyesuaian Persediaan Barang Dagang: Memperbarui nilai stok awal menjadi stok akhir dengan metode Ikhtisar Laba/Rugi atau metode Harga Pokok Penjualan (HPP), beserta beban dibayar di muka dan penyusutan.\n• Kertas Kerja / Neraca Lajur (10 Kolom): Alat bantu kerja yang memuat Neraca Saldo, Penyesuaian, Neraca Saldo Disesuaikan, Laba/Rugi, dan Neraca agar penyusunan laporan keuangan bebas kekeliruan.',
        highlights: [
          'Buku Besar Utama + Pembantu Piutang & Utang',
          'Penyesuaian Persediaan (Ikhtisar L/R atau HPP)',
          'Kertas Kerja / Neraca Lajur 10 Kolom',
        ],
        imageCaption: 'Keseimbangan saldo debit–kredit pada neraca lajur memastikan laporan akhir toko akurat',
      },
      {
        heading: '4. Pelaporan Keuangan & Penutupan Periode Akuntansi',
        body:
          'Puncak siklus akuntansi adalah penyusunan empat laporan keuangan utama sekaligus menutup akun nominal:\n• Laporan Laba Rugi: Menghitung Penjualan Bersih dikurangi HPP (Rumus HPP = Persediaan Awal + Pembelian Bersih − Persediaan Akhir) untuk memperoleh Laba Kotor, lalu dikurangi beban usaha hingga ketemu Laba/Rugi Bersih.\n• Laporan Perubahan Modal: Menampilkan perubahan modal pemilik akibat tambahan investasi, laba/rugi bersih, dan pengambilan pribadi (prive).\n• Neraca (Laporan Posisi Keuangan): Memotret keseimbangan Aset = Liabilitas + Ekuitas pada akhir periode.\n• Laporan Arus Kas: Merangkum arus kas masuk dan keluar dari aktivitas operasi, investasi, dan pendanaan.\n• Jurnal Penutup & Neraca Saldo Setelah Penutupan: Menolkan seluruh akun nominal (pendapatan, beban, ikhtisar L/R, prive) agar saldo akun riil bersih dan siap dipakai di awal periode berikutnya.',
        highlights: [
          'HPP = Pers. Awal + Pembelian Bersih − Pers. Akhir',
          '4 Laporan: Laba Rugi · Modal · Neraca · Arus Kas',
          'Jurnal Penutup Menolkan Akun Nominal',
        ],
        imageCaption: 'Penutupan buku menandai berakhirnya satu periode dagang dan membuka lembaran baru yang tertib',
      },
    ],
    artCards: [
      {
        badge: 'Tahap Pencatatan',
        title: '4 Jurnal Khusus + Umum',
        detail: 'Memilah faktur kredit, kas masuk/keluar, dan retur ke buku catatan yang tepat.',
      },
      {
        badge: 'Tahap Pengikhtisaran',
        title: 'Buku Besar & Neraca Lajur',
        detail: 'Posting saldo, lacak piutang/utang per pihak, sesuaikan stok akhir, dan susun kertas kerja.',
      },
      {
        badge: 'Pelaporan & Tutup',
        title: 'HPP, Laporan & Penutup',
        detail: 'Terbitkan 4 laporan keuangan lalu nolkan akun nominal lewat jurnal penutup.',
      },
    ],
    keyConcepts: [
      { term: 'FOB Shipping Point', definition: 'Syarat pengiriman di mana biaya angkut dan risiko barang ditanggung pembeli sejak keluar gudang penjual.' },
      { term: 'Syarat Kredit 2/10, n/30', definition: 'Diskon 2% bila dibayar dalam 10 hari; jatuh tempo penuh paling lambat 30 hari.' },
      { term: 'Jurnal Khusus', definition: 'Buku catatan harian yang dikhususkan untuk transaksi sejenis yang berulang (beli/jual kredit, kas masuk/keluar).' },
      { term: 'Buku Besar Pembantu', definition: 'Rincian kartu saldo utang per pemasok dan piutang per pelanggan sebagai pendukung akun kontrol.' },
      { term: 'Harga Pokok Penjualan (HPP)', definition: 'Biaya perolehan barang dagang yang terjual dalam satu periode akuntansi.' },
      { term: 'Jurnal Penutup', definition: 'Jurnal akhir periode untuk memindahkan saldo akun nominal ke Ikhtisar L/R dan Modal agar menjadi nol.' },
    ],
    workedExample:
      'Simulasi Menghitung HPP Toko Buku "Ceria" (Periode Desember):\n• Persediaan Barang Dagang Awal: Rp12.000.000\n• Pembelian Barang Dagang: Rp35.000.000 | Beban Angkut Pembelian: Rp2.000.000\n• Retur Pembelian: Rp1.500.000 | Potongan Pembelian: Rp500.000\n• Persediaan Barang Dagang Akhir: Rp10.000.000\n\nLangkah 1 — Pembelian Bersih = (35.000.000 + 2.000.000) − (1.500.000 + 500.000) = Rp35.000.000\nLangkah 2 — Barang Tersedia Dijual = 12.000.000 + 35.000.000 = Rp47.000.000\nLangkah 3 — HPP = 47.000.000 − 10.000.000 = Rp37.000.000\nJika Penjualan Bersih sebesar Rp52.000.000, maka Laba Kotor = Rp52.000.000 − Rp37.000.000 = Rp15.000.000!',
    reflectionQuestions: [
      'Mengapa toko atau perusahaan dagang membutuhkan empat jurnal khusus selain jurnal umum?',
      'Apa perbedaan transaksi yang masuk ke Jurnal Pembelian dibandingkan Jurnal Pengeluaran Kas?',
      'Mengapa akun pendapatan, beban, dan prive harus dinolkan melalui jurnal penutup pada akhir periode?',
    ],
    practiceTask:
      'Coba Klasifikator Jurnal Khusus Interaktif di bawah! Setelah menguji semua bukti transaksi, tuliskan 3 contoh transaksi dari koperasi sekolah dan tentukan masing-masing masuk ke jurnal khusus mana beserta posisi Debit dan Kreditnya.',
  },

  // =========================================================================
  // TOPIK 2 — Kebijakan Fiskal (APBN dan APBD)
  // =========================================================================
  {
    id: 'ba-ekonomi-xii-genap-topik2',
    subjectName: 'Ekonomi',
    chapterNumber: 2,
    chapterLabel: 'Topik 2 · Buku Bergambar XII (Genap)',
    title: 'Kebijakan Fiskal: Mengenal APBN dan APBD untuk Pembangunan',
    bookField: 'Topik 2',
    bookGrade: 'XII',
    bookTheme: 'Kebijakan Fiskal (APBN & APBD)',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Membahas fungsi, tujuan, sumber penerimaan, belanja negara, mekanisme penyusunan APBN, serta pengelolaan PAD dan dana perimbangan dalam APBD.',
    coverKey: 'ekonomi_xii_genap_topik2',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XII',
    econDiagram: 'apbn_apbd_fiscal',
    learningObjectives: [
      'Menjelaskan pengertian, tujuan, dan enam fungsi APBN (otorisasi, perencanaan, pengawasan, alokasi, distribusi, stabilisasi).',
      'Mengidentifikasi sumber penerimaan negara (perpajakan, PNBP, hibah) serta pos-pos utama belanja negara.',
      'Menguraikan mekanisme penyusunan APBN dari penyusunan rancangan oleh pemerintah hingga pengesahan bersama DPR.',
      'Menganalisis sumber pendapatan daerah (PAD, dana perimbangan) serta dampak APBD terhadap pembangunan dan ekonomi lokal.',
    ],
    summary:
      'Dari mana asal dana untuk membangun jalan raya, memberi bantuan operasional sekolah (BOS), menyalurkan subsidi energi, hingga memperbaiki puskesmas kecamatan? Semuanya direncanakan secara transparan dalam Anggaran Pendapatan dan Belanja Negara (APBN) serta Anggaran Pendapatan dan Belanja Daerah (APBD). Pada Topik 2 ini kita mengupas cara pemerintah mengelola uang rakyat demi pemerataan dan stabilitas ekonomi!',
    sections: [
      {
        heading: '1. Pengertian, Fungsi, dan Tujuan APBN',
        body:
          'Anggaran Pendapatan dan Belanja Negara (APBN) adalah rencana keuangan tahunan pemerintahan negara Indonesia yang disetujui oleh Dewan Perwakilan Rakyat (DPR) untuk periode 1 Januari hingga 31 Desember. APBN menjalankan enam fungsi utama:\n• Otorisasi: Menjadi dasar hukum pelaksanaan pendapatan dan belanja negara tahun berjalan.\n• Perencanaan: Pedoman manajemen pemerintah dalam merencanakan kegiatan pembangunan.\n• Pengawasan: Acuan untuk menilai kesesuaian penyelenggaraan keuangan negara dengan ketetapan DPR.\n• Alokasi: Mengarahkan anggaran untuk mengurangi pengangguran, menyediakan fasilitas publik, dan menghindari pemborosan.\n• Distribusi: Memeratakan kesejahteraan melalui subsidi, bantuan sosial, dan jaminan kesehatan.\n• Stabilisasi: Menjaga keseimbangan ekonomi makro (mengendalikan inflasi, resesi, dan gejolak harga).',
        highlights: [
          'Otorisasi · Perencanaan · Pengawasan',
          'Alokasi · Distribusi · Stabilisasi',
          'Berlaku 1 Tahun (1 Jan – 31 Des)',
        ],
        imageCaption: 'APBN menyalurkan sumber daya nasional secara terencana ke sektor pendidikan, kesehatan, dan infrastruktur',
      },
      {
        heading: '2. Sumber Penerimaan, Jenis Belanja & Mekanisme Penyusunan APBN',
        body:
          'Struktur APBN terdiri atas tiga pilar: Pendapatan Negara, Belanja Negara, dan Pembiayaan Anggaran.\n• Sumber Penerimaan Negara:\n  1. Penerimaan Perpajakan (PPh, PPN, PBB sektor tertentu, bea masuk/keluar, cukai) — tulang punggung terbesar APBN.\n  2. Penerimaan Negara Bukan Pajak / PNBP (royalti SDA, dividen BUMN, layanan publik kementerian).\n  3. Hibah (sumbangan sukarela dalam/luar negeri).\n• Jenis Belanja Negara: Belanja Pemerintah Pusat (pegawai, barang, modal, bunga utang, subsidi, bansos) serta Transfer ke Daerah & Dana Desa (TKDD).\n• Mekanisme Penyusunan: (1) Pemerintah menyusun Rancangan APBN (RAPBN) beserta Nota Keuangan → (2) Presiden menyerahkan RAPBN ke DPR untuk dibahas bersama Badan Anggaran → (3) Jika disetujui DPR, disahkan menjadi Undang-Undang APBN → (4) Jika ditolak, pemerintah memakai APBN tahun sebelumnya.',
        highlights: [
          'Penerimaan: Pajak (Utama) · PNBP · Hibah',
          'Belanja: Pemerintah Pusat + Transfer ke Daerah',
          'Pengesahan: RAPBN → Pembahasan DPR → UU APBN',
        ],
        imageCaption: 'Sinergi pemerintah dan DPR memastikan setiap rupiah anggaran disetujui untuk kepentingan rakyat',
      },
      {
        heading: '3. Pengelolaan APBD & Dampaknya bagi Perekonomian Lokal',
        body:
          'Di tingkat provinsi, kabupaten, dan kota, keuangan daerah diatur melalui Anggaran Pendapatan dan Belanja Daerah (APBD) yang disusun kepala daerah bersama DPRD.\n• Sumber Pendapatan Daerah:\n  1. Pendapatan Asli Daerah (PAD): Pajak daerah (pajak kendaraan, restoran, hotel, PBB-P2), retribusi daerah, hasil pengelolaan kekayaan daerah/BUMD, serta lain-lain PAD sah.\n  2. Dana Perimbangan (Transfer Pusat): Dana Bagi Hasil (DBH), Dana Alokasi Umum (DAU) untuk pemerataan kapasitas daerah, dan Dana Alokasi Khusus (DAK) untuk proyek prioritas (sekolah, irigasi, kesehatan).\n  3. Lain-lain Pendapatan yang Sah.\n• Dampak APBD bagi Daerah: Membiayai perbaikan jalan penghubung desa–pasar agar ongkos angkut petani turun, menggerakkan UMKM melalui proyek pengadaan lokal, memperluas akses pendidikan dan puskesmas, serta membuka lapangan kerja baru.',
        highlights: [
          'PAD: Pajak Daerah · Retribusi · BUMD',
          'Dana Perimbangan: DBH · DAU · DAK',
          'Dorong Infrastruktur, Layanan Publik & UMKM Lokal',
        ],
        imageCaption: 'APBD mengubah pajak daerah dan dana transfer menjadi jalan mulus, sekolah nyaman, dan layanan warga',
      },
    ],
    artCards: [
      {
        badge: 'Skala Nasional',
        title: 'APBN (Pemerintah & DPR)',
        detail: 'Menopang stabilitas makro, pertahanan, subsidi nasional, dan transfer dana ke seluruh daerah.',
      },
      {
        badge: 'Skala Lokal',
        title: 'APBD (Pemda & DPRD)',
        detail: 'Membiayai jalan daerah, puskesmas, sanitasi, pasar rakyat, dan fasilitas pendidikan setempat.',
      },
      {
        badge: 'Sikap Anggaran',
        title: 'Surplus · Berimbang · Defisit',
        detail: 'Kebijakan fiskal ekspansif (defisit terukur) dipakai saat ekonomi lesu; surplus saat inflasi tinggi.',
      },
    ],
    keyConcepts: [
      { term: 'Kebijakan Fiskal', definition: 'Kebijakan pemerintah mengatur penerimaan pajak dan belanja negara untuk mengarahkan kondisi ekonomi.' },
      { term: 'PNBP', definition: 'Penerimaan Negara Bukan Pajak, seperti dividen BUMN, royalti tambang/migas, dan tarif layanan publik.' },
      { term: 'PAD (Pendapatan Asli Daerah)', definition: 'Pendapatan yang dipungut langsung daerah berdasarkan peraturan daerah (pajak daerah, retribusi, BUMD).' },
      { term: 'DAU & DAK', definition: 'Bagian dari Dana Perimbangan pusat; DAU meratakan kemampuan fiskal, DAK mendanai kegiatan khusus daerah.' },
      { term: 'Defisit Anggaran', definition: 'Kondisi ketika total belanja negara/daerah lebih besar dari total pendapatan pada satu tahun anggaran.' },
      { term: 'Nota Keuangan', definition: 'Dokumen resmi pemerintah yang menjelaskan asumsi makro, rincian rencana pendapatan, dan belanja RAPBN.' },
    ],
    workedExample:
      'Membandingkan Dampak Kebijakan Fiskal Ekspansif vs Kontraktif:\n• Saat Ekonomi Lesu (pengangguran naik): Pemerintah menaikkan belanja infrastruktur dan subsidi UMKM (anggaran defisit terukur). Uang beredar bertambah, proyek menyerap tenaga kerja, dan daya beli warga pulih.\n• Saat Inflasi Terlalu Tinggi: Pemerintah mengerem belanja tidak mendesak dan mengoptimalkan pajak (anggaran surplus/berimbang) agar lonjakan harga terkendali.',
    reflectionQuestions: [
      'Sebutkan perbedaan paling mendasar antara sumber penerimaan APBN dan sumber pendapatan APBD!',
      'Apa fungsi distribusi dan fungsi stabilisasi APBN dalam melindungi masyarakat saat terjadi kenaikan harga pangan?',
      'Bagaimana perbaikan jalan dan fasilitas sekolah dari APBD dapat membantu meningkatkan ekonomi warga di sekitarmu?',
    ],
    practiceTask:
      'Gunakan Simulator Saldo Anggaran APBN & APBD di bawah! Coba geser belanja melebihi pendapatan (Defisit) lalu sebaliknya (Surplus), kemudian tuliskan kapan masing-masing kebijakan cocok diterapkan pemerintah beserta dampaknya pada masyarakat.',
  },

  // =========================================================================
  // TOPIK 3 — Ekonomi dan Kerja Sama Internasional
  // =========================================================================
  {
    id: 'ba-ekonomi-xii-genap-topik3',
    subjectName: 'Ekonomi',
    chapterNumber: 3,
    chapterLabel: 'Topik 3 · Buku Bergambar XII (Genap)',
    title: 'Ekonomi & Kerja Sama Internasional: Devisa, Kurs & Lembaga Dunia',
    bookField: 'Topik 3',
    bookGrade: 'XII',
    bookTheme: 'Ekonomi & Kerja Sama Internasional',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Menyatukan pemahaman perdagangan internasional, neraca pembayaran & devisa, kurs valuta asing, serta kerja sama bilateral, regional (ASEAN), dan multilateral.',
    coverKey: 'ekonomi_xii_genap_topik3',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas XII',
    econDiagram: 'intl_coop_fx',
    learningObjectives: [
      'Mengulas kembali konsep keunggulan mutlak/komparatif, faktor pendorong–penghambat, serta perbandingan perdagangan bebas versus proteksi.',
      'Menganalisis struktur Neraca Pembayaran (transaksi berjalan, modal & finansial), pengelolaan cadangan devisa, dan pergerakan kurs valuta asing.',
      'Membedakan kerja sama ekonomi bilateral, regional (ASEAN, APEC), dan multilateral (WTO, IMF, Bank Dunia).',
      'Menilai manfaat sekaligus tantangan kerja sama ekonomi internasional bagi pelaku UMKM dan perekonomian Indonesia.',
    ],
    summary:
      'Secangkir kopi dari Lampung dapat dinikmati di Tokyo atau Amsterdam, sementara komponen ponsel cerdas kita dirakit lintas lima negara berbeda. Dunia hari ini saling terhubung erat melalui perdagangan, arus devisa, kurs mata uang, dan perjanjian kerja sama antarnegara. Di Topik 3 ini kamu akan memahami bagaimana Indonesia berstrategi di panggung ekonomi global!',
    sections: [
      {
        heading: '1. Perdagangan Internasional: Bebas vs Proteksi',
        body:
          'Perdagangan lintas negara bertumpu pada spesialisasi: Keunggulan Mutlak (Adam Smith) bila biaya produksi riil lebih efisien, dan Keunggulan Komparatif (David Ricardo) bila biaya peluang lebih rendah. Faktor pendorong meliputi perbedaan SDA, iklim, teknologi, dan SDM, sedangkan penghambatnya mencakup konflik keamanan, fluktuasi kurs, biaya distribusi, dan hambatan dagang.\n\nDalam praktiknya, negara terus menyeimbangkan dua pendekatan:\n• Perdagangan Bebas (Free Trade): Menghapus atau menurunkan tarif dan kuota agar arus barang lebih murah, cepat, dan mendorong inovasi.\n• Kebijakan Proteksi: Melindungi industri domestik dan lapangan kerja lokal melalui tarif (bea masuk), kuota impor, subsidi ekspor, atau larangan impor komoditas tertentu.',
        highlights: [
          'Smith (Mutlak) & Ricardo (Komparatif)',
          'Perdagangan Bebas: Efisiensi & Harga Bersaing',
          'Proteksi: Tarif · Kuota · Larangan Impor',
        ],
        imageCaption: 'Komoditas unggulan Indonesia menembus pasar dunia berkat keunggulan komparatif dan perjanjian dagang',
      },
      {
        heading: '2. Neraca Pembayaran, Devisa & Kurs Valuta Asing',
        body:
          'Semua transaksi lintas negara direkam dalam Neraca Pembayaran Internasional (BOP), terdiri atas Transaksi Berjalan (barang, jasa, pendapatan primer, transfer), Transaksi Modal & Finansial (investasi langsung/FDI, portofolio, pinjaman), serta posisi Cadangan Devisa.\n• Devisa: Seluruh alat pembayaran luar negeri yang diterima secara internasional (valuta asing kuat seperti USD/EUR/JPY, emas moneter, wesel asing). Sumbernya berasal dari ekspor, pariwisata mancanegara, kiriman uang pekerja migran (remitansi), dan investasi asing.\n• Kurs Valuta Asing: Harga satu unit mata uang asing dinyatakan dalam mata uang lokal (misal US$1 = Rp16.000). Jika rupiah menguat (US$1 turun ke Rp15.000) disebut APRESIASI (untung bagi importir & biaya kuliah di luar negeri); jika melemah (US$1 naik ke Rp17.000) disebut DEPRESIASI (penerimaan rupiah eksportir naik, tetapi harga barang impor ikut mahal).',
        highlights: [
          'Transaksi Berjalan + Modal & Finansial = BOP',
          'Devisa: Ekspor · Pariwisata · Remitansi · FDI',
          'Apresiasi (Menguat) vs Depresiasi (Melemah)',
        ],
        imageCaption: 'Cadangan devisa dan kurs yang stabil menjadi benteng ketahanan ekonomi nasional',
      },
      {
        heading: '3. Kerja Sama Ekonomi Bilateral, Regional & Multilateral',
        body:
          'Untuk memperluas pasar dan menjaga stabilitas dunia, Indonesia aktif di tiga tingkatan kerja sama:\n• Kerja Sama Bilateral (2 Negara): Kesepakatan langsung antara Indonesia dan satu negara mitra, misalnya Indonesia–Jepang (IJEPA) atau Indonesia–Australia (IA-CEPA) untuk saling menurunkan tarif dan pertukaran tenaga ahli.\n• Kerja Sama Regional (1 Kawasan): Melibatkan negara sekawasan, seperti ASEAN (dan AFTA/AEC untuk kawasan perdagangan bebas Asia Tenggara), APEC (Asia-Pasifik), dan Uni Eropa.\n• Kerja Sama Multilateral (Lintas Kawasan/Dunia): Diikuti puluhan hingga ratusan negara melalui lembaga global:\n  – WTO (World Trade Organization): Menetapkan aturan main dan menyelesaikan sengketa perdagangan global.\n  – IMF (International Monetary Fund): Menjaga stabilitas sistem moneter dan membantu negara yang mengalami krisis neraca pembayaran.\n  – Bank Dunia (World Bank): Menyalurkan pembiayaan pembangunan infrastruktur, pengentasan kemiskinan, dan pendidikan.',
        highlights: [
          'Bilateral: 2 Negara (cth. IJEPA, IA-CEPA)',
          'Regional: Sekawasan (ASEAN, AFTA, APEC)',
          'Multilateral: WTO · IMF · World Bank',
        ],
        imageCaption: 'Kolaborasi antarnegara membuka transfer teknologi, akses pasar ekspor, dan stabilitas finansial',
      },
    ],
    artCards: [
      {
        badge: 'Bilateral',
        title: 'Antar Dua Negara',
        detail: 'Fokus pada kebutuhan spesifik dua negara mitra, misalnya perdagangan komoditas dan beasiswa vokasi.',
      },
      {
        badge: 'Regional',
        title: 'ASEAN & Kawasan',
        detail: 'Memperkuat daya saing bersama di satu wilayah melalui kemudahan tarif, investasi, dan konektivitas.',
      },
      {
        badge: 'Multilateral',
        title: 'WTO · IMF · World Bank',
        detail: 'Menjaga aturan dagang adil, stabilitas moneter internasional, serta pendanaan pembangunan global.',
      },
    ],
    keyConcepts: [
      { term: 'Devisa', definition: 'Alat pembayaran luar negeri yang diakui secara internasional (valuta asing, emas moneter, wesel asing).' },
      { term: 'Kurs Beli & Kurs Jual', definition: 'Kurs beli dipakai bank saat membeli valas dari nasabah; kurs jual saat bank menjual valas ke nasabah.' },
      { term: 'Apresiasi / Depresiasi', definition: 'Menguat atau melemahnya nilai mata uang suatu negara akibat mekanisme permintaan dan penawaran pasar.' },
      { term: 'Remitansi', definition: 'Pengiriman uang atau pendapatan dari warga negara yang bekerja di luar negeri kepada keluarganya di tanah air.' },
      { term: 'AFTA (ASEAN Free Trade Area)', definition: 'Kesepakatan negara-negara ASEAN untuk memangkas hambatan tarif dan membentuk pasar bersama kawasan.' },
      { term: 'WTO', definition: 'Organisasi Perdagangan Dunia yang merumuskan aturan dagang multilateral serta menengahi sengketa antarnegara.' },
    ],
    workedExample:
      'Simulasi Dampak Perubahan Kurs pada Eksportir & Importir:\nKoperasi kopi lokal mengekspor kopi senilai US$5.000, sementara sebuah sekolah membeli mesin laboratorium impor seharga US$5.000.\n• Saat kurs US$1 = Rp15.000 → Nilai transaksi = Rp75.000.000.\n• Jika rupiah terdepresiasi ke US$1 = Rp16.500 → Eksportir menerima Rp82.500.000 (+Rp7.500.000 lebih besar!), namun sekolah/importir harus membayar Rp82.500.000 (+Rp7.500.000 lebih mahal!).\nKarena itu Bank Indonesia berupaya menjaga kurs bergerak stabil dan sehat.',
    reflectionQuestions: [
      'Sebutkan masing-masing 1 contoh nyata kerja sama bilateral, regional, dan multilateral yang diikuti Indonesia!',
      'Apa perbedaan dampak depresiasi rupiah bagi seorang eksportir kopi lokal dibandingkan importir bahan baku?',
      'Mengapa remitansi pekerja migran dan kunjungan wisatawan asing penting bagi cadangan devisa Indonesia?',
    ],
    practiceTask:
      'Buka Simulasi Kurs Valas & Kerja Sama Internasional di bawah! Uji nilai tukar dari Rp14.500 hingga Rp17.500 per US$1, lalu catat siapa yang diuntungkan dan apa strategi UMKM lokal agar tetap tangguh menghadapi persaingan ASEAN.',
  },
];
