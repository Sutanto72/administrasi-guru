import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — Ekonomi Kelas X Semester Genap
 * Mata Pelajaran: Ekonomi
 * Kelas X · Fase E · Semester Genap · SMAN 2 Buay Bahuga
 *
 * 1 Buku = 1 Tema:
 * - Tema 1: Sistem Pembayaran dan Alat Pembayaran (Peran BI, Tunai, Nontunai, QRIS & BI-FAST)
 * - Tema 2: Otoritas Sektor Keuangan di Indonesia (BI, OJK, dan LPS)
 * - Tema 3: Lembaga Jasa Keuangan: Bank dan IKNB (Intermediasi, Bank, IKNB, Pasar Modal & Inovasi Digital)
 */
export const EKONOMI_KELAS_X_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // TEMA 1 — Sistem Pembayaran dan Alat Pembayaran
  // =========================================================================
  {
    id: 'ba-ekonomi-x-genap-tema1',
    subjectName: 'Ekonomi',
    chapterNumber: 1,
    chapterLabel: 'Tema 1 · Buku Bergambar X (Genap)',
    title: 'Sistem Pembayaran & Alat Pembayaran: Dari Uang Kartal hingga QRIS',
    bookField: 'Tema 1',
    bookGrade: 'X',
    bookTheme: 'Sistem Pembayaran & Alat Pembayaran',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mengenal aturan, lembaga, dan mekanisme pemindahan dana, peran Bank Indonesia (BI), hingga alat pembayaran tunai, nontunai, QRIS, dan BI-FAST.',
    coverKey: 'ekonomi_x_genap_tema1',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas X',
    econDiagram: 'payment_flow',
    learningObjectives: [
      'Menjelaskan pengertian sistem pembayaran yang mencakup aturan, lembaga, dan mekanisme pemindahan dana.',
      'Menguraikan peran Bank Indonesia (BI) sebagai regulator, fasilitator, dan pengawas sistem pembayaran.',
      'Membedakan alat pembayaran tunai (uang kartal) dan nontunai (berbasis kertas, kartu, dan uang elektronik).',
      'Menjelaskan manfaat inovasi pembayaran digital seperti QRIS dan BI-FAST bagi masyarakat dan UMKM.',
    ],
    summary:
      'Setiap kali kamu membayar es teh di kantin dengan uang kertas, mengetuk kartu e-money di gerbang tol, atau memindai QRIS di kedai kopi, ada sebuah sistem raksasa yang bekerja di balik layar agar uangmu berpindah aman dalam hitungan detik. Di Tema 1 ini kita menyelami cara kerja sistem pembayaran Indonesia, peran penting Bank Indonesia, serta perkembangan alat pembayaran dari masa ke masa!',
    sections: [
      {
        heading: '1. Mengenal Sistem Pembayaran & Empat Prinsip Utama',
        body:
          'Sistem pembayaran adalah sistem yang mencakup seperangkat aturan, lembaga, dan mekanisme yang dipakai untuk melaksanakan pemindahan dana guna memenuhi suatu kewajiban yang timbul dari suatu kegiatan ekonomi.\n\nAgar jual beli masyarakat berjalan mulus, sistem pembayaran wajib memenuhi empat prinsip utama:\n• Aman: Risiko penipuan, pemalsuan, dan kegagalan transaksi dapat dicegah.\n• Efisien: Biaya transaksi terjangkau dan tidak membebani pembeli maupun pedagang.\n• Lancar: Dana berpindah tepat waktu tanpa hambatan teknis berarti.\n• Andal: Sistem tetap berjalan stabil meskipun volume transaksi melonjak (misalnya saat gajian atau hari raya).',
        highlights: [
          'Aturan · Lembaga · Mekanisme Pemindahan Dana',
          'Prinsip Aman, Efisien, Lancar & Andal',
          'Jembatan Utama Setiap Kegiatan Ekonomi',
        ],
        imageCaption: 'Alur perpindahan dana dari pembeli ke pedagang melalui sistem pembayaran yang terpercaya',
      },
      {
        heading: '2. Peran Bank Indonesia (BI) dalam Sistem Pembayaran',
        body:
          'Bank Indonesia memegang mandat khusus untuk menjaga kelancaran sistem pembayaran nasional melalui tiga peran kunci:\n• Regulator: Menetapkan aturan main, standar teknis, dan kebijakan transaksi (seperti batas saldo uang elektronik dan standar kode QR).\n• Fasilitator: Menyediakan dan mengoperasikan infrastruktur pemindahan dana berskala nasional (seperti BI-RTGS untuk transaksi bernilai besar dan BI-FAST untuk transfer ritel cepat).\n• Pengawas: Memantau bank serta penyelenggara jasa pembayaran agar patuh aturan, melindungi data nasabah, dan mencegah pencucian uang.',
        highlights: [
          'Regulator: Menetapkan Aturan & Standar Pembayaran',
          'Fasilitator: Menyediakan Infrastruktur Transaksi',
          'Pengawas: Menjaga Keamanan & Kepatuhan Lembaga',
        ],
        imageCaption: 'Bank Indonesia menjaga sistem pembayaran nasional tetap aman dan inklusif',
      },
      {
        heading: '3. Alat Pembayaran Tunai, Nontunai & Inovasi Digital',
        body:
          'Alat pembayaran di Indonesia terbagi menjadi dua kelompok besar ditambah inovasi digital masa kini:\n• Alat Pembayaran Tunai: Menggunakan uang kartal berupa uang kertas dan uang logam yang diedarkan secara sah oleh Bank Indonesia.\n• Alat Pembayaran Nontunai:\n  – Berbasis kertas: Cek, bilyet giro, dan nota debit (umum dipakai dalam transaksi bisnis/perusahaan).\n  – Alat Pembayaran Menggunakan Kartu (APMK): Kartu debit (langsung memotong saldo tabungan) dan kartu kredit (talangan yang dibayar kemudian).\n  – Uang elektronik: e-money berbasis kartu/chip (praktis untuk tol dan transportasi) serta e-wallet berbasis server di aplikasi ponsel.\n• Inovasi Pembayaran Digital:\n  – QRIS (Quick Response Code Indonesian Standard): Satu kode QR nasional yang dapat dipindai dari berbagai aplikasi bank maupun dompet digital.\n  – BI-FAST: Layanan transfer antarbank waktu nyata (real-time) 24/7 dengan biaya terjangkau yang mempercepat inklusi keuangan dan efisiensi transaksi UMKM.',
        highlights: [
          'Tunai: Uang Kartal (Kertas & Logam Resmi BI)',
          'Nontunai: Cek/Giro, Kartu Debit/Kredit, e-Money & e-Wallet',
          'Digital: QRIS & BI-FAST untuk Inklusi UMKM',
        ],
        imageCaption: 'Transformasi pembayaran dari uang kartal menuju transaksi digital lintas aplikasi',
      },
    ],
    artCards: [
      {
        badge: 'Tunai',
        title: 'Uang Kartal',
        detail: 'Uang kertas dan uang logam yang dicetak serta diedarkan Bank Indonesia sebagai alat pembayaran sah.',
      },
      {
        badge: 'Nontunai',
        title: 'Kertas, Kartu & Chip',
        detail: 'Mencakup cek, bilyet giro, nota debit, kartu debit/kredit, serta e-money berbasis kartu dan e-wallet.',
      },
      {
        badge: 'Digital',
        title: 'QRIS & BI-FAST',
        detail: 'Standar QR nasional dan transfer antarbank waktu nyata yang mempermudah ritel dan UMKM lokal.',
      },
    ],
    keyConcepts: [
      { term: 'Sistem Pembayaran', definition: 'Seperangkat aturan, lembaga, dan mekanisme untuk memindahkan dana guna memenuhi kewajiban ekonomi.' },
      { term: 'Uang Kartal', definition: 'Uang tunai berbentuk uang kertas dan uang logam yang sah digunakan dalam transaksi sehari-hari.' },
      { term: 'Bilyet Giro & Cek', definition: 'Surat perintah pembayaran nontunai berbasis kertas dari nasabah kepada bank.' },
      { term: 'Kartu Debit vs Kredit', definition: 'Debit memotong langsung saldo rekening nasabah; kredit merupakan fasilitas talangan yang dibayar sesuai jatuh tempo.' },
      { term: 'e-Money vs e-Wallet', definition: 'e-Money menyimpan nilai uang pada chip kartu; e-wallet menyimpan saldo secara digital di server aplikasi.' },
      { term: 'QRIS & BI-FAST', definition: 'QRIS menyatukan standar kode QR pembayaran; BI-FAST mempercepat transfer antarbank waktu nyata 24 jam.' },
    ],
    workedExample:
      'Contoh Nyata di Sekitar Sekolah — Kedai Kopi & Camilan Bu Sari:\n• Pembeli pelajar membeli pisang goreng Rp15.000 dengan uang tunai (uang kartal).\n• Siswa lain memindai 1 kode QRIS di meja kasir memakai aplikasi dompet digital yang berbeda-beda—dana tetap masuk ke rekening yang sama tanpa repot cari uang kembalian!\n• Saat Bu Sari membeli bahan baku Rp2.500.000 dari pemasok di luar kota pada hari Minggu malam, ia menggunakan transfer BI-FAST yang langsung masuk dalam hitungan detik.\n• Di balik transaksi itu, Bank Indonesia berperan menetapkan standar QRIS, memfasilitasi jaringan BI-FAST, dan mengawasi keamanan seluruh prosesnya!',
    reflectionQuestions: [
      'Sebutkan 3 peran utama Bank Indonesia dalam sistem pembayaran nasional!',
      'Apa perbedaan paling mendasar antara kartu debit dan kartu kredit saat digunakan berbelanja?',
      'Mengapa inovasi QRIS sangat membantu pedagang UMKM di lingkungan sekitarmu?',
    ],
    practiceTask:
      'Amati 3 transaksi yang terjadi di keluargamu atau kantin sekolah selama 2 hari. Catat nominal perkiraannya, jenis alat pembayaran yang dipakai (tunai/kartu/QRIS/transfer), dan jelaskan alasan transaksi tersebut dinilai aman, efisien, dan lancar!',
  },

  // =========================================================================
  // TEMA 2 — Otoritas Sektor Keuangan di Indonesia
  // =========================================================================
  {
    id: 'ba-ekonomi-x-genap-tema2',
    subjectName: 'Ekonomi',
    chapterNumber: 2,
    chapterLabel: 'Tema 2 · Buku Bergambar X (Genap)',
    title: 'Otoritas Sektor Keuangan Indonesia: Sinergi BI, OJK & LPS',
    bookField: 'Tema 2',
    bookGrade: 'X',
    bookTheme: 'Otoritas Sektor Keuangan',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mengenal tiga lembaga penjaga stabilitas keuangan dan pelindung masyarakat: Bank Indonesia (BI), Otoritas Jasa Keuangan (OJK), dan Lembaga Penjamin Simpanan (LPS).',
    coverKey: 'ekonomi_x_genap_tema2',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas X',
    econDiagram: 'financial_pillars',
    learningObjectives: [
      'Menjelaskan pentingnya stabilitas sistem keuangan dan perlindungan konsumen bagi perekonomian nasional.',
      'Mengidentifikasi tugas serta tujuan tunggal Bank Indonesia (BI) sebagai bank sentral.',
      'Menguraikan peran independen Otoritas Jasa Keuangan (OJK) dalam mengatur, mengawasi, dan melindungi konsumen sektor jasa keuangan.',
      'Menjelaskan fungsi Lembaga Penjamin Simpanan (LPS) dalam menjamin simpanan nasabah dan menjaga kepercayaan perbankan.',
    ],
    summary:
      'Bayangkan jika tidak ada wasit yang menjaga aturan uang, bank, dan investasi—masyarakat pasti takut menabung dan harga-harga bisa melonjak tak terkendali! Di Indonesia, keamanan dan kepercayaan keuangan dijaga bersama oleh tiga lembaga utama yang saling melengkapi: Bank Indonesia (BI), Otoritas Jasa Keuangan (OJK), dan Lembaga Penjamin Simpanan (LPS). Mari kenali tugas khas masing-masing pilar di Tema 2!',
    sections: [
      {
        heading: '1. Bank Indonesia (BI): Penjaga Nilai Rupiah & Sistem Pembayaran',
        body:
          'Bank Indonesia adalah bank sentral Republik Indonesia yang independen. BI memiliki satu tujuan tunggal (single objective), yaitu mencapai dan memelihara kestabilan nilai rupiah—baik terhadap barang dan jasa di dalam negeri (inflasi terkendali) maupun terhadap mata uang negara lain (nilai tukar).\n\nUntuk mewujudkan tujuan itu, BI menjalankan tiga tugas utama:\n• Menetapkan dan melaksanakan kebijakan moneter.\n• Mengatur dan menjaga kelancaran sistem pembayaran (tunai maupun digital).\n• Turut menjaga stabilitas sistem keuangan (pengawasan makroprudensial).',
        highlights: [
          'Tujuan Tunggal: Kestabilan Nilai Rupiah',
          'Menjaga Inflasi & Nilai Tukar Tetap Terkendali',
          'Mengatur Sistem Pembayaran & Stabilitas Makro',
        ],
        imageCaption: 'Bank Indonesia menjaga nilai rupiah tetap stabil agar daya beli masyarakat terlindungi',
      },
      {
        heading: '2. Otoritas Jasa Keuangan (OJK): Pengatur, Pengawas & Pelindung Konsumen',
        body:
          'Otoritas Jasa Keuangan (OJK) adalah lembaga negara independen yang mengatur, mengawasi, dan melindungi konsumen di seluruh sektor jasa keuangan di Indonesia.\n\nRuang lingkup pengawasan OJK sangat luas:\n• Sektor Perbankan: Mengawasi kesehatan operasional bank umum, bank syariah, dan BPR.\n• Sektor Pasar Modal: Mengawasi perdagangan saham, obligasi, reksa dana, serta keterbukaan informasi emiten.\n• Industri Keuangan Nonbank (IKNB): Mengawasi perusahaan asuransi, dana pensiun, lembaga pembiayaan (leasing), dan Pegadaian.\n\nBagi masyarakat umum, OJK juga menyediakan edukasi literasi keuangan dan kanal pengaduan untuk melawan investasi bodong serta pinjaman ilegal.',
        highlights: [
          'Independen Mengatur & Mengawasi Seluruh Jasa Keuangan',
          'Mencakup Perbankan, Pasar Modal & IKNB',
          'Melindungi Konsumen dari Investasi & Pinjol Ilegal',
        ],
        imageCaption: 'OJK mengawasi lembaga keuangan agar beroperasi sehat, transparan, dan adil',
      },
      {
        heading: '3. Lembaga Penjamin Simpanan (LPS): Penjaga Kepercayaan Nasabah',
        body:
          'Bagaimana agar masyarakat tidak panik menarik uangnya secara bersamaan saat mendengar kabar ada bank bermasalah? Di sinilah peran Lembaga Penjamin Simpanan (LPS)!\n\nDua fungsi utama LPS:\n• Menjamin simpanan nasabah penyimpan di bank (tabungan, giro, deposito) sesuai ketentuan dan batas penjaminan yang berlaku (program 3T: Tercatat dalam pembukuan bank, Tingkat bunga tidak melebihi batas LPS, dan Tidak melakukan tindakan yang merugikan bank).\n• Turut aktif memelihara stabilitas sistem perbankan sesuai kewenangannya, termasuk menangani bank yang gagal secara tertib.',
        highlights: [
          'Menjamin Simpanan Nasabah Penyimpan di Bank',
          'Syarat Penjaminan 3T untuk Nasabah',
          'Mencegah Kepanikan & Menjaga Kepercayaan Publik',
        ],
        imageCaption: 'Sinergi BI, OJK, dan LPS membentuk payung stabilitas keuangan nasional',
      },
    ],
    artCards: [
      {
        badge: 'Pilar 1 · BI',
        title: 'Kestabilan Rupiah',
        detail: 'Menjaga nilai rupiah (inflasi & kurs), kelancaran sistem pembayaran, serta stabilitas sistem keuangan.',
      },
      {
        badge: 'Pilar 2 · OJK',
        title: 'Pengawasan & Proteksi',
        detail: 'Mengatur, mengawasi, dan melindungi konsumen di perbankan, pasar modal, serta IKNB.',
      },
      {
        badge: 'Pilar 3 · LPS',
        title: 'Penjaminan Simpanan',
        detail: 'Menjamin simpanan nasabah bank yang memenuhi syarat serta menjaga stabilitas sistem perbankan.',
      },
    ],
    keyConcepts: [
      { term: 'Bank Sentral (BI)', definition: 'Lembaga negara yang bertugas memelihara kestabilan nilai rupiah dan kelancaran sistem pembayaran nasional.' },
      { term: 'Inflasi', definition: 'Kenaikan harga barang dan jasa secara umum dan terus-menerus yang menurunkan daya beli uang.' },
      { term: 'OJK', definition: 'Lembaga independen pengatur, pengawas, dan pelindung konsumen sektor perbankan, pasar modal, dan IKNB.' },
      { term: 'LPS', definition: 'Lembaga Penjamin Simpanan yang melindungi dana nasabah bank dan aktif menjaga stabilitas sistem perbankan.' },
      { term: 'Syarat 3T LPS', definition: 'Tercatat pada pembukuan bank, tingkat bunga simpanan sesuai batas LPS, dan tidak merugikan bank.' },
      { term: 'Stabilitas Sistem Keuangan', definition: 'Kondisi ketika sistem keuangan berjalan kuat, tahan guncangan, dan dipercaya masyarakat.' },
    ],
    workedExample:
      'Studi Kasus — Ke Mana Harus Melapor atau Bertindak?\n• Situasi A: Ibu menerima tawaran aplikasi investasi di ponsel yang menjanjikan untung 50% per minggu. → Cek legalitasnya ke OJK karena perlindungan konsumen & pengawasan investasi adalah tugas OJK.\n• Situasi B: Sebuah bank kecil dicabut izin usahanya sehingga nasabah khawatir tabungannya hilang. → LPS hadir menjamin serta membayarkan simpanan nasabah yang memenuhi syarat!\n• Situasi C: Harga bahan pokok naik tajam dan sistem QRIS antarbank butuh standar baru. → Bank Indonesia mengambil kebijakan moneter dan mengatur sistem pembayarannya.',
    reflectionQuestions: [
      'Mengapa Bank Indonesia disebut memiliki "tujuan tunggal" (single objective)? Jelaskan artinya!',
      'Sebutkan tiga sektor jasa keuangan yang diawasi oleh Otoritas Jasa Keuangan (OJK)!',
      'Apa manfaat langsung keberadaan LPS bagi masyarakat kecil yang menyimpan tabungannya di bank?',
    ],
    practiceTask:
      'Buat poster mini atau tabel perbandingan 3 kolom di buku catatanmu mengenai BI, OJK, dan LPS (Kolom: Logo/Nama, Fokus Utama, dan Contoh Peran di Kehidupan Keluargamu). Uji pula pemahamanmu dengan simulasi pencocokan kasus di atas!',
  },

  // =========================================================================
  // TEMA 3 — Lembaga Jasa Keuangan: Bank dan IKNB
  // =========================================================================
  {
    id: 'ba-ekonomi-x-genap-tema3',
    subjectName: 'Ekonomi',
    chapterNumber: 3,
    chapterLabel: 'Tema 3 · Buku Bergambar X (Genap)',
    title: 'Lembaga Jasa Keuangan: Bank, IKNB, Pasar Modal & Layanan Digital',
    bookField: 'Tema 3',
    bookGrade: 'X',
    bookTheme: 'Lembaga Jasa Keuangan (Bank & IKNB)',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Memahami peran intermediasi keuangan, ragam perbankan konvensional & syariah, IKNB, pasar modal, serta ekosistem pembayaran tunai, nontunai, QRIS, dan BI-FAST.',
    coverKey: 'ekonomi_x_genap_tema3',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas X',
    econDiagram: 'financial_ecosystem',
    learningObjectives: [
      'Menjelaskan peran lembaga jasa keuangan sebagai perantara (intermediasi) dana masyarakat.',
      'Membedakan jenis bank menurut fungsi (Bank Sentral, Bank Umum, BPR) dan prinsip operasional (Konvensional vs Syariah).',
      'Mengidentifikasi ragam Industri Keuangan Nonbank (IKNB): asuransi, dana pensiun, lembaga pembiayaan, dan Pegadaian.',
      'Menjelaskan fungsi pasar modal beserta instrumen utamanya (saham, obligasi, reksa dana) serta integrasinya dengan pembayaran digital modern.',
    ],
    summary:
      'Bayangkan tabungan keluargamu di bank, premi asuransi kesehatan, atau modal pinjaman untuk petani padi di Way Kanan—semuanya terhubung dalam satu ekosistem keuangan! Lembaga jasa keuangan bekerja sebagai jembatan (intermediasi) yang mempertemukan pihak yang kelebihan dana dengan pihak yang membutuhkan modal usaha produktif. Di Tema 3 ini kita mengenal seluruh pemain utamanya: Bank, IKNB, Pasar Modal, sekaligus keterkaitannya dengan alat pembayaran tunai dan digital masa kini!',
    sections: [
      {
        heading: '1. Perbankan & Peran Intermediasi Keuangan',
        body:
          'Lembaga jasa keuangan berperan sebagai perantara (intermediasi): menghimpun dana dari masyarakat yang kelebihan dana (surplus) dan menyalurkannya kembali kepada pihak yang membutuhkan dana (defisit) untuk kegiatan produktif.\n\nBerdasarkan FUNGSINYA, perbankan Indonesia terbagi menjadi:\n• Bank Sentral (BI): Menjaga stabilitas rupiah dan sistem pembayaran.\n• Bank Umum: Menghimpun simpanan, menyalurkan kredit, serta menyediakan layanan lalu lintas pembayaran lengkap.\n• Bank Perekonomian Rakyat (BPR): Melayani tabungan dan pembiayaan usaha mikro/kecil di daerah sekitar (tidak menyediakan layanan giro/lalu lintas pembayaran penuh).\n\nBerdasarkan PRINSIP OPERASIONALNYA:\n• Bank Konvensional: Menggunakan sistem bunga atas simpanan maupun pinjaman.\n• Bank Syariah: Beroperasi dengan prinsip bagi hasil dan akad syariah (seperti mudharabah, musyarakah, dan murabahah) tanpa unsur riba.',
        highlights: [
          'Intermediasi: Dana Surplus → Modal Produktif',
          'Fungsi: Bank Sentral · Bank Umum · BPR',
          'Prinsip: Konvensional (Bunga) vs Syariah (Bagi Hasil)',
        ],
        imageCaption: 'Bank menghimpun tabungan warga dan menyalurkannya kembali menjadi modal usaha produktif',
      },
      {
        heading: '2. Industri Keuangan Nonbank (IKNB)',
        body:
          'Selain bank, masyarakat juga dibantu oleh Industri Keuangan Nonbank (IKNB) yang fokus pada pengelolaan risiko, tabungan hari tua, dan pembiayaan khusus:\n• Perusahaan Asuransi: Mengelola risiko kerugian tak terduga (sakit, kecelakaan, kebakaran) dengan prinsip saling melindungi lewat pembayaran premi.\n• Dana Pensiun: Mengumpulkan iuran pekerja selama masa aktif untuk menjamin kesejahteraan di hari tua.\n• Lembaga Pembiayaan (Leasing): Menyediakan pembiayaan pembelian barang modal atau kendaraan secara bertahap/angsuran.\n• Pegadaian: Menyalurkan pinjaman cepat berbasis barang jaminan (seperti emas atau kendaraan) dengan prosedur aman dan diawasi OJK.',
        highlights: [
          'Asuransi: Perlindungan Risiko Finansial',
          'Dana Pensiun: Jaminan Kesejahteraan Hari Tua',
          'Leasing & Pegadaian: Solusi Pembiayaan Praktis',
        ],
        imageCaption: 'IKNB melengkapi peran bank lewat proteksi risiko dan pembiayaan masyarakat',
      },
      {
        heading: '3. Pasar Modal & Konektivitas Pembayaran Modern',
        body:
          'Pasar Modal adalah sarana bertemunya pihak yang membutuhkan dana jangka panjang (emiten/perusahaan) dengan pihak yang menginvestasikan dana (investor) di bawah pengawasan OJK.\n\nTiga instrumen utama Pasar Modal:\n• Saham: Bukti kepemilikan modal atas suatu perusahaan (keuntungan berupa dividen dan selisih harga/capital gain).\n• Obligasi: Surat utang jangka menengah/panjang yang diterbitkan pemerintah maupun perusahaan (memberikan kupon/bunga).\n• Reksa Dana: Wadah penghimpunan dana investor yang dikelola profesional oleh manajer investasi—cocok bagi pemula.\n\nSeluruh layanan Bank, IKNB, dan Pasar Modal kini terhubung erat dengan sistem pembayaran:\n• Tunai: Uang kartal (kertas & logam) resmi Bank Indonesia.\n• Nontunai: Cek, bilyet giro, nota debit, kartu debit/kredit, e-money (kartu), dan e-wallet (server).\n• Inovasi Digital: QRIS dan BI-FAST yang memangkas waktu tunggu, mempercepat inklusi keuangan desa–kota, serta mendorong pertumbuhan UMKM lokal!',
        highlights: [
          'Emiten ↔ Investor via Saham, Obligasi & Reksa Dana',
          'Terhubung Alat Tunai (Kartal) & Nontunai (Kartu/e-Wallet)',
          'QRIS & BI-FAST Memperkuat Ekosistem UMKM',
        ],
        imageCaption: 'Pasar modal, bank, dan pembayaran digital saling memperkuat pertumbuhan ekonomi',
      },
    ],
    artCards: [
      {
        badge: 'Perbankan',
        title: 'Konvensional & Syariah',
        detail: 'Bank Umum dan BPR menjadi jalur utama tabungan serta kredit berbasis bunga maupun bagi hasil.',
      },
      {
        badge: 'IKNB',
        title: 'Proteksi & Pembiayaan',
        detail: 'Asuransi, dana pensiun, leasing, dan Pegadaian melayani pengelolaan risiko serta kebutuhan dana khusus.',
      },
      {
        badge: 'Pasar Modal',
        title: 'Investasi Jangka Panjang',
        detail: 'Saham, obligasi, dan reksa dana mempertemukan emiten dan investor di bawah pengawasan OJK.',
      },
    ],
    keyConcepts: [
      { term: 'Intermediasi Keuangan', definition: 'Peran menyalurkan dana dari pihak surplus (penabung) kepada pihak defisit (peminjam/pelaku usaha).' },
      { term: 'BPR', definition: 'Bank Perekonomian Rakyat yang fokus menghimpun simpanan dan menyalurkan pembiayaan bagi UMKM lokal.' },
      { term: 'Bank Syariah', definition: 'Bank yang beroperasi berdasarkan prinsip syariah dan sistem bagi hasil tanpa bunga.' },
      { term: 'Asuransi & Dana Pensiun', definition: 'Lembaga IKNB untuk perlindungan risiko melalui premi serta jaminan penghasilan hari tua.' },
      { term: 'Emiten & Investor', definition: 'Emiten adalah pihak yang menerbitkan efek untuk mencari dana; investor adalah pemilik modal yang menanamkan dana.' },
      { term: 'Saham, Obligasi & Reksa Dana', definition: 'Tiga instrumen pasar modal: bukti kepemilikan (saham), surat utang (obligasi), dan portofolio kelolaan bersama (reksa dana).' },
    ],
    workedExample:
      'Contoh Ekosistem Jasa Keuangan — Rencana Usaha & Masa Depan Keluarga Pak Hendra:\n• Menabung & transaksi harian: Memakai tabungan Bank Umum (menerima transfer penjualan via QRIS dan BI-FAST).\n• Modal perluasan usaha penjahit: Mengajukan pembiayaan ke Bank Syariah dengan akad bagi hasil atau pinjaman cepat Pegadaian memakai agunan emas.\n• Perlindungan risiko & masa depan: Membayar premi asuransi kesehatan keluarga, mengikuti program dana pensiun, dan mulai menyisihkan sebagian keuntungan ke Reksa Dana pasar uang yang diawasi OJK!',
    reflectionQuestions: [
      'Jelaskan bagaimana bank menjalankan fungsi intermediasi dari penabung hingga pelaku usaha!',
      'Apa perbedaan layanan utama antara Bank Umum dan BPR?',
      'Sebutkan 3 contoh instrumen Pasar Modal dan jelaskan mana yang paling cocok untuk pemula beserta alasannya!',
    ],
    practiceTask:
      'Wawancarai orang tua atau saudara mengenai 2 jenis lembaga jasa keuangan yang mereka gunakan (misalnya bank, Pegadaian, asuransi, atau e-wallet). Catat nama jenis lembaganya, manfaat utamanya bagi keluarga, serta apakah lembaga tersebut diawasi OJK atau Bank Indonesia!',
  },
];
