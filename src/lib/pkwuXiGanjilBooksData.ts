import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Kelas XI Semester Ganjil
 * Mata Pelajaran: Prakarya dan Kewirausahaan (PKWU)
 * Kelas XI · Fase F · Semester Ganjil · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 bidang lengkap dengan fokus kelas XI:
 * 1. Ide, Peluang, Analisis SWOT, Administrasi Perizinan & Karakter Wirausaha
 * 2. Perencanaan Usaha & Analisis Sumber Daya 6M
 * 3. Sistem Produksi / Perakitan / Pembenihan / Pengolahan & K3
 * 4. Perhitungan Biaya Produksi & Titik Impas (BEP = FC / (P - VC))
 * 5. Promosi Penjualan & Modul Laporan Kegiatan Usaha
 */
export const PKWU_KELAS_XI_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. KERAJINAN — Bahan Limbah Berbentuk Bangun Datar (Kelas XI Ganjil)
  // =========================================================================
  {
    id: 'ba-pkwu-xi-ganjil-buku-kerajinan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 9,
    chapterLabel: 'Buku 1 · Kerajinan XI (Ganjil)',
    title: 'Ubah Limbah Bangun Datar Jadi Karya Bernilai Tinggi',
    bookField: 'Kerajinan',
    bookGrade: 'XI',
    bookTheme: 'Limbah Berbentuk Bangun Datar',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Mengolah limbah organik dan anorganik 2D (kulit jagung, pelepah pisang, perca, kardus, sisik ikan, keramik) lengkap dengan SWOT, 6M, BEP, dan laporan usaha.',
    coverKey: 'kerajinan_xi_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XI',
    learningObjectives: [
      'Membedakan limbah organik dan anorganik berbentuk bangun datar (2D) beserta potensi ekonominya.',
      'Menyusun perencanaan usaha meliputi ide/peluang, analisis SWOT, pengelolaan 6M, serta administrasi perizinan dasar.',
      'Merancang produksi kerajinan limbah bangun datar dengan memperhatikan aspek estetika, ergonomis, K3, dan pengemasan.',
      'Menghitung Break Even Point (BEP) dengan rumus Biaya Tetap ÷ (Harga Jual/unit − Biaya Variabel/unit).',
      'Menyusun strategi promosi dan membuat laporan kegiatan usaha secara sistematis.',
    ],
    summary:
      'Setiap hari rumah tangga, pasar, dan sekolah menghasilkan limbah berbentuk bangun datar—benda dua dimensi yang memiliki panjang dan lebar. Di mata orang biasa, kulit jagung kering, daun pelepah pisang, kertas bekas, kain perca, kardus, plastik, sisik ikan, dan pecahan keramik hanyalah sampah. Namun di tangan pelajar kreatif kelas XI, semua itu bisa disulap menjadi hiasan dinding estetik, tempat majalah, tatakan mozaik, atau bros elegan yang ramah lingkungan sekaligus menghasilkan keuntungan nyata!',
    sections: [
      {
        heading: '1. Ide Peluang, Analisis SWOT & Administrasi Usaha',
        visualKey: 'wirausaha',
        body:
          'Langkah pertama merintis usaha kerajinan limbah bangun datar adalah mengenali jenis bahannya:\n• Limbah Organik Bangun Datar (mudah terurai): Kulit jagung kering, daun pelepah pisang, kertas/kardus bekas, dan sisik ikan.\n• Limbah Anorganik Bangun Datar (sulit terurai): Kain perca, lembaran plastik kemasan, dan pecahan keramik.\n\nAgar usaha tidak berjalan asal-asalan, susunlah perencanaan usaha lengkap yang meliputi:\n1) Analisis SWOT: Menilai Kekuatan (Strength), Kelemahan (Weakness), Peluang (Opportunity), dan Ancaman (Threat) secara jujur sebelum berproduksi.\n2) Administrasi & Perizinan Dasar: Mencatat surat izin domisili usaha/SKU saat berkembang, Nomor Induk Berusaha (NIB) melalui OSS untuk UMKM muda, pembukuan kas masuk-keluar, hingga pencatatan NPWP saat skala usaha sudah besar.\n3) Pemasaran Terencana: Menentukan segmen pembeli yang peduli estetika dan produk ramah lingkungan.',
        highlights: [
          'Organik: Kulit Jagung, Pelepah Pisang, Sisik Ikan',
          'Anorganik: Kain Perca, Plastik, Pecahan Keramik',
          'Analisis SWOT Sebelum Produksi',
          'Administrasi Kas & Perizinan Dasar (NIB)',
          'Nilai Tambah Ramah Lingkungan (Eco-Craft)',
        ],
        imageCaption: 'Prinsip perencanaan usaha, inovasi limbah 2D, dan administrasi wirausaha muda',
      },
      {
        heading: '2. Pengelolaan Sumber Daya Usaha (6M)',
        visualKey: '6m',
        body:
          'Kerajinan limbah bangun datar sangat hemat modal bahan baku karena sebagian bahan bisa dikumpulkan dari lingkungan rumah, penjahit lokal (kain perca), atau penjual ikan (sisik ikan). Namun tanpa manajemen 6M yang rapi, tim bisa kehabisan bahan bersih atau kekurangan alat lem.\n\nPastikan seluruh unsur 6M—Man, Money, Material, Machine, Method, dan Market—dirinci secara nyata dalam proposal kelompok. Contoh produk unggulan kelas XI antara lain "Bingkai Kolase Bunga Kulit Jagung & Pelepah Pisang", "Tatakan Gelas Mozaik Pecahan Keramik", atau "Gantungan Dinding Kain Perca Estetik".',
        imageCaption: 'Peta pengelolaan 6M untuk produksi kerajinan dari bahan limbah bangun datar',
      },
      {
        heading: '3. Sistem Produksi (Estetika, Ergonomis, K3 & Kemasan)',
        visualKey: 'produksi_k3',
        body:
          'Produk daur ulang tetap wajib memenuhi dua syarat kualitas agar diminati pembeli:\n• Estetika (Keindahan): Perpaduan warna harmonis, komposisi rapi, simetris, dan tidak tampak "asal tempel".\n• Ergonomis (Kenyamanan & Keamanan): Nyaman dipegang/dipasang, tidak memiliki tepi tajam (terutama pada pecahan keramik dan kardus), serta ringan dan tahan lama.\n\nAturan K3 wajib saat mengolah limbah:\n• Cuci bersih dan keringkan sempurna limbah organik (kulit jagung, pelepah pisang, sisik ikan) agar bebas bakteri, bau, dan jamur.\n• Gunakan sarung tangan tebal dan kacamata pelindung saat memotong/meratakan pecahan keramik.\n• Buka jendela ruang kerja ketika menggunakan lem kuat atau pelapis bening (vernis).\n• Kemas produk dengan rapi memakai kotak/plastik pelindung disertai label "Eco-Craft Daur Ulang" agar terlihat bernilai tinggi.',
        imageCaption: 'Tahapan sistem produksi limbah bangun datar dengan standar estetika, ergonomis, & K3',
      },
      {
        heading: '4. Perhitungan Biaya & Break Even Point (BEP)',
        visualKey: 'hpp',
        body:
          'Di kelas XI, kamu belajar alat hitung wajib setiap pebisnis: Break Even Point (BEP) atau Titik Impas—jumlah produk minimal yang harus terjual agar modal kembali 100% (laba = Rp0, rugi = Rp0).\n\nRumus BEP Unit yang wajib dikuasai:\nBEP (unit) = Biaya Tetap ÷ (Harga Jual per unit − Biaya Variabel per unit)\n\nSelisih (Harga Jual − Biaya Variabel) disebut Margin Kontribusi—berapa rupiah sumbangan setiap 1 produk terjual untuk menutup Biaya Tetap. Setelah jumlah penjualan melewati angka BEP, setiap unit berikutnya langsung menghasilkan keuntungan bersih!\n\nGeser simulasi di bawah ini untuk mengamati bagaimana kenaikan atau penurunan Harga Jual memengaruhi BEP unit secara langsung.',
        imageCaption: 'Simulasi interaktif HPP dan perhitungan BEP (Biaya Tetap ÷ (Harga Jual − Biaya Variabel))',
      },
      {
        heading: '5. Promosi Penjualan & Laporan Kegiatan Usaha',
        visualKey: 'pemasaran',
        body:
          'Promosi kerajinan limbah bangun datar akan sangat kuat bila mengangkat pesan peduli lingkungan (eco-friendly storytelling). Pembeli suka mengetahui bahwa dengan membeli karyamu, mereka ikut mengurangi sampah di sekitar!\n\nSetelah periode penjualan berakhir, susunlah Laporan Kegiatan Usaha secara rapi sebagai bentuk pertanggungjawaban tim kepada guru, anggota kelompok, dan calon investor di masa depan. Cek komponen wajib laporan usaha di bawah ini agar tidak ada satu pun bagian penting yang terlewat.',
        imageCaption: 'Strategi promosi ramah lingkungan, evaluasi 3 aspek, dan ceklis laporan usaha',
      },
    ],
    keyConcepts: [
      { term: 'Limbah Bangun Datar', definition: 'Bahan sisa berbentuk dua dimensi (panjang dan lebar) baik organik maupun anorganik yang dapat diolah ulang.' },
      { term: 'Analisis SWOT', definition: 'Pemetaan Kekuatan (S), Kelemahan (W), Peluang (O), dan Ancaman (T) untuk menyusun strategi usaha.' },
      { term: 'Aspek Ergonomis', definition: 'Pertimbangan kenyamanan, kemudahan pakai, dan keamanan produk saat disentuh atau digunakan konsumen.' },
      { term: 'Break Even Point (BEP)', definition: 'Titik impas usaha saat total pendapatan sama dengan total biaya (Biaya Tetap ÷ (Harga Jual − Biaya Variabel)).' },
      { term: 'Margin Kontribusi', definition: 'Selisih antara harga jual per unit dengan biaya variabel per unit yang dipakai menutup biaya tetap.' },
      { term: 'Laporan Kegiatan Usaha', definition: 'Dokumen pertanggungjawaban tertulis yang memuat latar belakang, proses produksi, bukti kas, BEP, evaluasi, dan kesimpulan.' },
    ],
    swotData: {
      strength: [
        'Bahan baku limbah sangat murah/gratis dan mudah didapat di sekitar Way Kanan.',
        'Setiap karya memiliki corak unik (limited edition) dan bernilai ramah lingkungan.',
      ],
      weakness: [
        'Pembersihan dan pengeringan limbah organik membutuhkan waktu persiapan ekstra.',
        'Kapasitas produksi kelompok masih terbatas karena dikerjakan manual.',
      ],
      opportunity: [
        'Meningkatnya minat masyarakat pada dekorasi dinding estetik dan produk daur ulang.',
        'Dapat dipasarkan saat bazar sekolah, pameran P5, atau pesanan suvenir instansi.',
      ],
      threat: [
        'Persaingan dari hiasan dinding plastik cetak pabrik yang harganya murah.',
        'Cuaca lembap dapat memicu jamur bila pengeringan dan pelapisan kurang maksimal.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: pengumpul & pembersih limbah, desainer, perakit, bendahara kas & BEP, serta pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp375.000 untuk memproduksi 25 unit bingkai kolase kulit jagung & pelepah pisang.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Kulit jagung kering, daun pelepah pisang, kardus tebal bekas, kain perca aksen, lem putih/tembak, vernis, dan kotak kraft.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Gunting, cutter, penggaris, setrika/pengepres (meratakan kulit jagung), kuas, amplas, dan APD kerja.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Seleksi & cuci limbah → pengeringan & pengepresan → desain pola → perakitan bingkai → finishing & pengemasan.' },
      { key: 'Market', label: 'Pasar', detail: 'Guru, orang tua, pelajar, pecinta dekorasi eco-craft, serta komunitas peduli lingkungan.' },
    ],
    productionSteps: [
      { step: 1, title: 'Seleksi, Cuci & Pengeringan Limbah', detail: 'Sortir kulit jagung, pelepah pisang, atau kain perca; cuci bersih lalu jemur hingga benar-benar kering rata.', k3Note: 'Pakai sarung tangan saat memilah limbah kotor atau bertepi tajam.' },
      { step: 2, title: 'Desain & Pembentukan Pola 2D', detail: 'Gambar komposisi kelopak/ornamen yang estetis dan presisi, lalu potong komponen sesuai ukuran bingkai.', k3Note: 'Potong kardus di atas alas potong (cutting mat) menjauhi jari.' },
      { step: 3, title: 'Perakitan Estetis & Ergonomis', detail: 'Susun dan rekatkan elemen limbah membentuk kolase kuat, tambahkan gantungan belakang yang seimbang.', k3Note: 'Hati-hati ujung panas lem tembak agar kulit tidak melepuh.' },
      { step: 4, title: 'Finishing Pelindung & QC', detail: 'Oleskan vernis air antijamur, rapikan sisa lem, dan pastikan tidak ada sudut tajam yang mengganggu.', k3Note: 'Gunakan masker dan kerjakan di ruangan berventilasi baik.' },
      { step: 5, title: 'Pengemasan & Label Eco-Craft', detail: 'Kemas dalam kardus/plastik rapi lengkap dengan label bahan daur ulang, harga, dan kontak pemesanan.', k3Note: 'Kumpulkan sisa potongan dan alat tajam ke tempat sampah/kotak alat.' },
    ],
    hppData: {
      unitLabel: 'bingkai kolase',
      batchSize: 25,
      fixedCost: 150000,
      variableCostPerUnit: 9000,
      marginPerUnit: 10000,
      breakdown: [
        { item: 'Penyusutan lem tembak, gunting, kuas & cetakan', amount: 100000, category: 'Tetap' },
        { item: 'Administrasi cetak poster, katalog & nota', amount: 50000, category: 'Tetap' },
        { item: 'Pengolahan & pewarna alami limbah (25 set)', amount: 50000, category: 'Variabel' },
        { item: 'Lem, kawat gantungan & vernis pelindung', amount: 75000, category: 'Variabel' },
        { item: 'Karton alas, kotak kemasan kraft & label eco', amount: 100000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Bazar sekolah & pameran P5 menampilkan proses "dari sampah jadi karya".',
        'Pre-order hiasan dinding eco-craft untuk ruang kelas, perpustakaan, atau kado guru.',
        'Dokumentasi foto sebelum–sesudah (before & after) untuk promosi jujur di grup sekolah.',
        'Diskon bundling untuk pembelian 2 bingkai berbeda motif.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Target terjual melewati titik BEP', target: 'Terjual minimal ≥ 20 unit (melampaui BEP 10 unit).' },
        { aspect: 'Teknis', indicator: 'Estetika, kekokohan & ketahanan jamur', target: 'Tidak ada lem lepas dan lapisan vernis merata halus.' },
        { aspect: 'Keuangan', indicator: 'Keseimbangan kas & laporan usaha', target: 'Bukti nota lengkap, selisih kas 0%, BEP tercatat akurat.' },
      ],
    },
    reportChecklist: [
      'Bab I Pendahuluan (Latar belakang, tujuan usaha, dan manfaat ramah lingkungan)',
      'Bab II Perencanaan Usaha (Ide, analisis SWOT, 6M, dan administrasi perizinan)',
      'Bab III Proses Produksi (Alat, bahan limbah 2D, langkah kerja, K3, dan kemasan)',
      'Bab IV Analisis Keuangan (Biaya Tetap, Biaya Variabel, HPP, BEP unit & rupiah, Laba/Rugi)',
      'Bab V Promosi, Evaluasi & Penutup (Lampiran foto kegiatan, nota, dan rencana perbaikan)',
    ],
    workedExample:
      'Studi Kasus Kelompok Hijau XI-1 — "Bingkai Kolase Kulit Jagung & Pelepah Pisang":\n• Target produksi: 25 unit.\n• Biaya Tetap (Fixed Cost / FC) = Rp150.000.\n• Biaya Variabel per unit (VC) = Rp9.000 (total VC = Rp225.000).\n• HPP per unit = (Rp150.000 + Rp225.000) ÷ 25 = Rp15.000.\n• Harga Jual (P) ditetapkan Rp25.000/unit.\n• Perhitungan BEP Unit = FC ÷ (P − VC) = Rp150.000 ÷ (Rp25.000 − Rp9.000) = Rp150.000 ÷ Rp16.000 = 9,38 → dibulatkan 10 unit!\n• Artinya, pada penjualan ke-10 usaha sudah impas; penjualan ke-11 hingga ke-25 menyumbang keuntungan murni Rp16.000/unit.\n• Proyeksi laba bila semua 25 unit terjual = (25 × Rp25.000) − Rp375.000 = Rp250.000.',
    reflectionQuestions: [
      'Mengapa analisis SWOT perlu dibuat sebelum kelompok membelanjakan modal untuk membeli bahan dan alat?',
      'Jika Biaya Tetap = Rp200.000, Biaya Variabel = Rp10.000/unit, dan Harga Jual = Rp30.000/unit, berapa BEP unitnya?',
      'Apa perbedaan antara aspek estetika dan ergonomis pada produk kerajinan limbah bangun datar?',
    ],
    practiceTask:
      'Pilih 1 jenis limbah bangun datar yang banyak di sekitarmu, susun tabel SWOT (masing-masing 2 poin), lalu hitung simulasi BEP unit menggunakan rumus Biaya Tetap ÷ (Harga Jual − Biaya Variabel).',
  },

  // =========================================================================
  // 2. REKAYASA — Sistem Teknik (Kelas XI Ganjil)
  // =========================================================================
  {
    id: 'ba-pkwu-xi-ganjil-buku-rekayasa',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 10,
    chapterLabel: 'Buku 2 · Rekayasa XI (Ganjil)',
    title: 'Perancangan & Wirausaha Produk Rekayasa Sistem Teknik',
    bookField: 'Rekayasa',
    bookGrade: 'XI',
    bookTheme: 'Sistem Teknik & Kelistrikan Dasar',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Merancang peralatan rumah tangga sederhana dan rangkaian kelistrikan dasar dari perencanaan, perakitan K3, hingga BEP dan laporan usaha.',
    coverKey: 'rekayasa_xi_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XI',
    learningObjectives: [
      'Memahami prinsip kerja produk rekayasa sistem teknik sederhana (peralatan rumah tangga dan kelistrikan dasar).',
      'Menyusun perencanaan usaha meliputi analisis SWOT, sumber daya 6M, serta daftar kebutuhan komponen dan alat.',
      'Melaksanakan perakitan produk rekayasa teknik dengan menerapkan prosedur K3 kelistrikan secara ketat.',
      'Menghitung biaya produksi, HPP, dan BEP menggunakan rumus Biaya Tetap ÷ (Harga Jual − Biaya Variabel).',
      'Merancang promosi penjualan berbasis demo keamanan/fungsi serta menyusun laporan kegiatan usaha.',
    ],
    summary:
      'Di rumah kita hampir semua peralatan bekerja berkat rekayasa sistem teknik: lampu meja belajar, kipas angin mini, bel pintu, pengisi daya tenaga surya sederhana, hingga pengering sepatu hemat listrik. Pada semester ini, kamu naik tingkat dari merancang mekanik sederhana menjadi membangun sistem teknik dan kelistrikan dasar yang rapi, aman digunakan, hemat energi, dan punya potensi pasar luas!',
    sections: [
      {
        heading: '1. Mengenal Sistem Teknik, Peluang & Analisis SWOT',
        visualKey: 'wirausaha',
        body:
          'Sistem teknik adalah gabungan beberapa komponen mekanik dan/atau elektrik yang saling terhubung untuk menjalankan satu fungsi berguna (contoh: sakelar + baterai/adaptor + kabel + lampu LED = lampu belajar kayu minimalis; baterai + sakelar + motor DC + baling-baling = kipas mini darurat saat mati lampu).\n\nSebelum merakit, lakukan identifikasi kebutuhan nyata di lingkungan sekitar (misal sering mati lampu atau meja belajar kurang terang), lalu petakan analisis SWOT agar keunggulan desain, keterbatasan teknis, peluang pasar pelajar/rumah tangga, serta ancaman produk impor murah terukur sejak awal.',
        highlights: [
          'Rangkaian Dasar: Sumber → Sakelar → Beban',
          'Fokus: Hemat Energi & Mudah Dirawat',
          'SWOT Sebelum Membeli Komponen',
          'Skema Rangkaian Wajib Terdokumentasi',
          'Uji Fungsi & Keamanan Sebelum Dijual',
        ],
        imageCaption: 'Prinsip rekayasa sistem teknik sederhana dan sikap teliti wirausahawan',
      },
      {
        heading: '2. Daftar Komponen, Peralatan & Pengelolaan 6M',
        visualKey: '6m',
        body:
          'Dalam proyek sistem teknik, satu komponen yang salah spesifikasi (misal tegangan LED tidak cocok dengan baterai) bisa membuat seluruh rangkaian gagal bekerja atau cepat panas! Karena itu, perencanaan 6M harus sangat detail:\n• Buat daftar Bill of Materials (BoM) — nama komponen, spesifikasi tegangan/ukuran, jumlah, dan harga satuan.\n• Siapkan alat ukur dan perakitan utama seperti multimeter, solder listrik, timah, tang potong berisolasi, obeng, dan isolasi kabel.',
        imageCaption: 'Peta pengelolaan 6M untuk perakitan peralatan rumah tangga / kelistrikan dasar',
      },
      {
        heading: '3. Proses Perakitan, Uji Fungsi & K3 Kelistrikan',
        visualKey: 'produksi_k3',
        body:
          'Keamanan listrik adalah prioritas nomor satu! Untuk praktik pelajar kelas XI, sangat disarankan menggunakan tegangan rendah aman (DC 3V–12V dari baterai atau adaptor bersertifikat) agar terhindar dari risiko sengatan listrik tegangan tinggi PLN 220V.\n\nProsedur K3 wajib di meja perakitan teknik:\n• Selalu gunakan kacamata pelindung dan masker saat menyolder agar uap fluks/timah tidak terhirup dan percikan tidak mengenai mata.\n• Letakkan solder panas di dudukan logam (stand solder); jangan sekali-kali diletakkan langsung di atas meja kayu!\n• Periksa sambungan kabel menggunakan multimeter sebelum menghubungkan ke sumber daya untuk mencegah korsleting (hubungan singkat).\n• Bungkus seluruh sambungan kabel terbuka dengan isolasi listrik atau heat-shrink tube yang rapat.',
        imageCaption: 'Tahapan perakitan produk sistem teknik dan protokol K3 kelistrikan dasar',
      },
      {
        heading: '4. Analisis Biaya, HPP & Perhitungan BEP',
        visualKey: 'hpp',
        body:
          'Menghitung biaya produksi alat teknik mencakup Biaya Tetap (penyusutan solder, multimeter, tang/obeng, dan pembuatan skema/display) serta Biaya Variabel (dudukan kayu/box casing, lampu LED/motor DC, sakelar, kabel, konektor baterai/adaptor, timah solder, dan kemasan karton pelindung).\n\nGunakan rumus BEP kelas XI:\nBEP (unit) = Biaya Tetap ÷ (Harga Jual/unit − Biaya Variabel/unit)\n\nGeser simulasi di bawah ini untuk melihat pengaruh harga jual dan volume produksi terhadap titik impas dan keuntungan kelompok!',
        imageCaption: 'Kalkulator interaktif HPP dan BEP produk rekayasa sistem teknik',
      },
      {
        heading: '5. Promosi Penjualan & Laporan Kegiatan Usaha',
        visualKey: 'pemasaran',
        body:
          'Pembeli produk teknik ingin bukti bahwa alat benar-benar awet, terang/kencang, dan aman! Karena itu, promosi terbaik adalah live demo nyala lampu atau hembusan kipas di meja pameran disertai kartu panduan penggunaan dan garansi perbaikan sambungan ringan.\n\nAkhiri proyek dengan menyusun Laporan Kegiatan Usaha lengkap—memuat gambar skema rangkaian, daftar komponen, catatan K3, bukti nota belanja, perhitungan BEP, serta evaluasi teknis pasca-pengujian.',
        imageCaption: 'Strategi promosi berbasis demo teknis, evaluasi, dan ceklis laporan usaha',
      },
    ],
    keyConcepts: [
      { term: 'Sistem Teknik', definition: 'Kesatuan komponen mekanik dan/atau elektrik yang bekerja terpadu menjalankan fungsi tertentu.' },
      { term: 'Korsleting (Short Circuit)', definition: 'Hubungan langsung kutub positif dan negatif tanpa beban yang dapat memicu panas berlebih atau kerusakan komponen.' },
      { term: 'Bill of Materials (BoM)', definition: 'Daftar rinci seluruh komponen, spesifikasi teknis, dan jumlah unit yang dibutuhkan untuk merakit 1 produk.' },
      { term: 'Multimeter', definition: 'Alat ukur listrik untuk memeriksa tegangan, arus, hambatan, serta kontinuitas sambungan kabel.' },
      { term: 'BEP Unit', definition: 'Jumlah unit terjual untuk balik modal: Biaya Tetap ÷ (Harga Jual/unit − Biaya Variabel/unit).' },
      { term: 'Heat-Shrink / Isolasi', definition: 'Pelindung sambungan kabel agar aman dari sentuhan tangan maupun korsleting.' },
    ],
    swotData: {
      strength: [
        'Desain minimalis kayu lokal menarik, hemat daya (LED DC), dan aman untuk pelajar.',
        'Mudah diperbaiki atau diganti komponennya bila ada kerusakan ringan.',
      ],
      weakness: [
        'Perakitan manual dan penyolderan membutuhkan ketelitian dan waktu lebih lama.',
        'Komponen elektronik harus dibeli dari toko spesialis dengan stok terbatas.',
      ],
      opportunity: [
        'Kebutuhan lampu meja belajar hemat listrik dan kipas darurat saat pemadaman tinggi.',
        'Bisa dikembangkan dengan sistem isi ulang USB atau panel surya mini.',
      ],
      threat: [
        'Persaingan lampu/kipas plastik massal impor berharga murah di marketplace.',
        'Risiko kerusakan komponen akibat salah pemasangan kutub atau tegangan.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: perancang skema listrik, pembuat rangka kayu, teknisi solder, penguji QC & K3, serta pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp660.000 untuk merakit 12 unit lampu meja LED kayu tegangan rendah (USB/DC).' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Kayu pinus/jati belanda, modul LED 5V USB, sakelar on/off, kabel serabut, heat-shrink, sekrup, dan kotak kemasan.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Solder & dudukan, multimeter, tang kupas kabel, obeng, gergaji/bor kecil, amplas, dan APD.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Skema rangkaian → buat dudukan kayu → solder & isolasi kabel → uji multimeter → finishing & kemasan.' },
      { key: 'Market', label: 'Pasar', detail: 'Pelajar SMA/mahasiswa kos, guru, ruang belajar keluarga, serta pembeli kado kreatif.' },
    ],
    productionSteps: [
      { step: 1, title: 'Skema Rangkaian & BoM', detail: 'Gambar diagram alur sumber daya, sakelar, dan modul LED; periksa kecocokan tegangan serta daftar komponen.', k3Note: 'Gunakan tegangan DC rendah (5V–12V) yang aman untuk pembelajaran.' },
      { step: 2, title: 'Pembuatan Rangka / Dudukan', detail: 'Potong, bentuk, dan haluskan dudukan kayu lengkap dengan jalur kabel agar rapi dan stabil.', k3Note: 'Pakai kacamata pelindung dan masker saat memotong/mengamplas.' },
      { step: 3, title: 'Penyolderan & Perakitan Listrik', detail: 'Pasang sakelar, kabel, dan modul LED sesuai kutub positif/negatif; solder kuat lalu bungkus sambungan dengan isolasi.', k3Note: 'Taruh solder di stand logam dan hindari menghirup asap timah.' },
      { step: 4, title: 'Uji Multimeter & Ketahanan', detail: 'Periksa tidak ada korsleting, lalu nyalakan alat selama 30 menit untuk memastikan tidak panas berlebih.', k3Note: 'Cabut sumber daya segera jika tercium bau panas atau kabel hangat.' },
      { step: 5, title: 'Finishing & Kemasan Aman', detail: 'Lapisi kayu pelindung, tempel stiker spesifikasi tegangan, dan kemas dengan bantalan karton pelindung.', k3Note: 'Rapikan meja kerja dan matikan/cabut seluruh alat listrik setelah praktik.' },
    ],
    hppData: {
      unitLabel: 'lampu meja LED',
      batchSize: 12,
      fixedCost: 180000,
      variableCostPerUnit: 40000,
      marginPerUnit: 30000,
      breakdown: [
        { item: 'Penyusutan solder, multimeter, tang & bor', amount: 140000, category: 'Tetap' },
        { item: 'Cetak skema produk, kartu garansi & display', amount: 40000, category: 'Tetap' },
        { item: 'Rangka kayu halus & vernis pelindung (12 set)', amount: 156000, category: 'Variabel' },
        { item: 'Modul LED USB, kabel & sakelar toggle', amount: 216000, category: 'Variabel' },
        { item: 'Timah, heat-shrink, sekrup & lem', amount: 48000, category: 'Variabel' },
        { item: 'Kotak karton pelindung & bantalan kertas', amount: 60000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Demo langsung terang lampu dan keawetan sakelar saat pameran sekolah atau bazar.',
        'Pre-order lampu meja belajar personalisasi (ukir/tulis nama) untuk pelajar dan guru.',
        'Layanan garansi servis sambungan ringan selama 30 hari untuk membangun kepercayaan.',
        'Video singkat 15 detik memperlihatkan uji nyala di ruangan redup.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah unit terjual & ulasan pembeli', target: '≥ 9 dari 12 unit terjual (melampaui BEP 4 unit).' },
        { aspect: 'Teknis', indicator: 'Keamanan suhu, kestabilan nyala & kekuatan rangka', target: '100% produk lulus uji nyala 30 menit tanpa panas/kedip.' },
        { aspect: 'Keuangan', indicator: 'Akurasi biaya komponen & pencapaian BEP', target: 'Komponen rusak/gagal ≤ 1 set dan laporan kas seimbang.' },
      ],
    },
    reportChecklist: [
      'Bab I Pendahuluan (Masalah teknis sekitar, tujuan, dan manfaat produk)',
      'Bab II Perencanaan Usaha (SWOT, 6M, dan daftar Bill of Materials)',
      'Bab III Perakitan & K3 (Skema rangkaian, alur perakitan, uji fungsi, dan prosedur K3)',
      'Bab IV Analisis Keuangan (Fixed Cost, Variable Cost, HPP, BEP unit & rupiah, Laba/Rugi)',
      'Bab V Promosi, Evaluasi & Lampiran (Foto uji nyala, nota komponen, dan saran pengembangan)',
    ],
    workedExample:
      'Studi Kasus Kelompok Elektro XI-3 — "Lampu Meja Belajar LED Kayu Minimalis":\n• Target produksi: 12 unit.\n• Biaya Tetap (FC) = Rp180.000.\n• Biaya Variabel per unit (VC) = Rp40.000 (total VC = Rp480.000).\n• HPP per unit = (Rp180.000 + Rp480.000) ÷ 12 = Rp55.000.\n• Harga Jual (P) ditetapkan Rp85.000/unit (margin Rp30.000 di atas HPP).\n• BEP Unit = FC ÷ (P − VC) = Rp180.000 ÷ (Rp85.000 − Rp40.000) = Rp180.000 ÷ Rp45.000 = 4 unit!\n• Begitu 4 unit terjual, biaya tetap tertutup penuh; laba bersih bila seluruh 12 unit terjual = (12 × Rp85.000) − Rp660.000 = Rp360.000.',
    reflectionQuestions: [
      'Mengapa praktik kelistrikan dasar siswa kelas XI lebih aman menggunakan sumber tegangan DC rendah (5V–12V)?',
      'Apa fungsi utama multimeter sebelum kamu menyambungkan rangkaian lampu ke sumber daya?',
      'Bagaimana cara menghitung titik impas (BEP) jika tim menambah 1 sakelar peredup (dimmer) yang menaikkan biaya variabel?',
    ],
    practiceTask:
      'Rancang 1 skema rangkaian sistem teknik rumah tangga sederhana (tegangan rendah), buat daftar komponen (BoM) beserta perkiraan harganya, lalu hitung HPP dan BEP unit untuk 10 produk.',
  },

  // =========================================================================
  // 3. BUDIDAYA — Pembenihan Ikan Konsumsi (Kelas XI Ganjil)
  // =========================================================================
  {
    id: 'ba-pkwu-xi-ganjil-buku-budidaya',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 11,
    chapterLabel: 'Buku 3 · Budidaya XI (Ganjil)',
    title: 'Usaha Pembenihan Ikan Konsumsi Lokal (Lele & Nila)',
    bookField: 'Budidaya',
    bookGrade: 'XI',
    bookTheme: 'Pembenihan Ikan Konsumsi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Menguasai persiapan kolam, seleksi indukan, pemijahan, pemeliharaan larva & benih, perhitungan BEP, hingga pemasaran benih ikan.',
    coverKey: 'budidaya_xi_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XI',
    learningObjectives: [
      'Memahami peluang usaha pembenihan ikan konsumsi lokal seperti lele dan nila.',
      'Menyusun perencanaan usaha perikanan meliputi analisis SWOT, 6M, serta administrasi dasar.',
      'Menguasai tahapan teknis pembenihan: persiapan wadah/kolam, seleksi indukan, pemijahan, serta pemeliharaan larva dan benih.',
      'Menghitung biaya produksi, HPP, dan BEP dengan rumus Biaya Tetap ÷ (Harga Jual − Biaya Variabel).',
      'Merancang strategi pengemasan beroksigen, pemasaran benih, dan laporan kegiatan usaha.',
    ],
    summary:
      'Setiap petambak pembesaran ikan lele atau nila membutuhkan pasokan benih sehat secara terus-menerus! Di situlah pembenihan ikan konsumsi menjadi peluang usaha perikanan yang sangat menjanjikan karena siklus panennya jauh lebih cepat (hanya ±4–6 minggu per siklus benih). Melalui buku ini, kamu akan belajar seluk-beluk merawat kolam, memilih indukan unggul, teknik pemijahan, merawat larva yang rentan, sampai mengemas benih dengan oksigen agar selamat sampai tangan pembeli.',
    sections: [
      {
        heading: '1. Peluang Pembenihan Lele/Nila & Analisis SWOT',
        visualKey: 'wirausaha',
        body:
          'Permintaan ikan konsumsi seperti lele dan nila di Indonesia—termasuk di Kabupaten Way Kanan dan Lampung—selalu tinggi setiap tahun. Karena banyak petambak fokus pada pembesaran hingga ukuran konsumsi, pasokan benih ukuran 5–7 cm yang seragam dan bebas penyakit sering kali kekurangan stok!\n\nDengan modal lahan halaman yang tidak terlalu luas (bisa menggunakan kolam terpal bulat atau kolam semen kecil), pelajar kelas XI dapat mempraktikkan simulasi usaha pembenihan dengan memetakan SWOT: kekuatan ketersediaan air bersih lokal, kelemahan sensitivitas kualitas air/suhu, peluang tingginya permintaan kolam rumah tangga, dan ancaman penyakit/predator.',
        highlights: [
          'Komoditas Unggul: Ikan Lele & Nila',
          'Siklus Panen Cepat (±4–6 Minggu)',
          'Lahan Hemat dengan Kolam Terpal',
          'SWOT Fokus Kualitas Air & Pasar Benih',
          'Disiplin Pemantauan pH & Oksigen',
        ],
        imageCaption: 'Sikap teliti dan disiplin wirausahawan muda di bidang pembenihan ikan konsumsi',
      },
      {
        heading: '2. Perencanaan Sumber Daya 6M Pembenihan',
        visualKey: '6m',
        body:
          'Dalam usaha pembenihan, kualitas air dan pakan alami menentukan tingkat kelangsungan hidup (Survival Rate / SR) larva. Susunlah analisis 6M dengan teliti: pastikan sumber air bebas limbah sabun/pestisida, siapkan aerator cadangan bila listrik padam, serta pastikan ada jadwal piket pengamatan air pagi dan sore.',
        imageCaption: 'Peta pengelolaan 6M untuk usaha pembenihan ikan konsumsi lokal',
      },
      {
        heading: '3. Tahapan Pembenihan, Perawatan Larva & K3 Kolam',
        visualKey: 'produksi_k3',
        body:
          'Tahapan teknis pembenihan ikan konsumsi (lele/nila) berjalan teratur dari persiapan hingga pengemasan:\n1. Persiapan Wadah / Kolam: Bersihkan terpal/dinding kolam, jemur sebentar untuk memutus bibit penyakit, lalu isi air bersih dan endapkan ±2–3 hari sampai suhu dan pH stabil.\n2. Seleksi Indukan Unggul: Pilih induk jantan dan betina sehat, lincah, tidak cacat, serta matang gonad (perut betina membesar lembut; alat kelamin jantan kemerahan/runcing).\n3. Teknik Pemijahan: Letakkan kakaban/ijuk (untuk lele) atau substrat bersih di kolam pemijahan pada malam hari hingga telur menetas (±24–36 jam).\n4. Pemeliharaan Larva & Benih: Saat kantong kuning telur habis, beri pakan halus (cacing sutra/artemia/pelet tepung), jaga aerasi lembut, dan lakukan penyortiran (grading) agar benih seragam dan mencegah kanibalisme pada lele!\n5. Pemanenan & Pengemasan Beroksigen: Panen di pagi sejuk memakai serok halus, puasakan sebentar sebelum dikemas dalam kantong plastik ganda berisi air bersih + oksigen.\n\nDisiplin K3 kolam: berhati-hati di tepi kolam yang licin (pakai alas kaki antiselip), jauhkan colokan listrik aerator dari percikan air, dan cuci tangan bersih setelah menangani air kolam atau ikan.',
        imageCaption: 'Alur pembenihan ikan konsumsi dari persiapan kolam hingga kemas oksigen & K3',
      },
      {
        heading: '4. Perhitungan Biaya Produksi & BEP Benih',
        visualKey: 'hpp',
        body:
          'Karena jumlah benih ikan mencapai ribuan ekor, perhitungan usaha biasanya menggunakan satuan per paket (misal 1 kantong isi 100 ekor benih sehat ukuran 5–7 cm) atau per ekor.\n\n• Biaya Tetap: Penyusutan kolam terpal, aerator/blower, serok halus, kakaban, dan alat tes pH.\n• Biaya Variabel: Pakan larva & benih halus, probiotik/garam ikan, kantong plastik ganda, oksigen isi ulang, serta sewa/porsi perawatan indukan.\n\nGunakan simulasi interaktif di bawah ini untuk menghitung HPP dan BEP per kantong benih!',
        imageCaption: 'Simulasi interaktif HPP dan BEP per kantong (100 ekor) benih ikan konsumsi',
      },
      {
        heading: '5. Strategi Pemasaran Benih & Laporan Kegiatan Usaha',
        visualKey: 'pemasaran',
        body:
          'Kunci keberhasilan menjual benih ikan adalah kecepatan dan kepercayaan petambak pembeli. Benih yang ukurannya seragam, lincah, dan tahan hidup setelah ditebar akan membuat petambak langsung menjadi pelanggan tetap!\n\nTutup siklus pembenihan dengan menyusun Laporan Kegiatan Usaha lengkap: catatan kualitas air (suhu/pH), persentase penetasan & hidup benih, daftar biaya/nota, perhitungan BEP, hingga evaluasi perbaikan pakan untuk siklus berikutnya.',
        imageCaption: 'Strategi pemasaran benih ikan konsumsi, evaluasi SR, dan ceklis laporan usaha',
      },
    ],
    keyConcepts: [
      { term: 'Pemijahan', definition: 'Proses bertemunya induk jantan dan betina untuk menghasilkan telur yang terbuahi hingga menetas menjadi larva.' },
      { term: 'Kakaban', definition: 'Media penempel telur ikan (umumnya dari ijuk yang dijepit bilah bambu) saat pemijahan ikan lele.' },
      { term: 'Grading (Sortasi)', definition: 'Pemisahan benih berdasarkan ukuran untuk mengurangi sifat saling memangsa (kanibalisme) dan menyeragamkan panen.' },
      { term: 'Survival Rate (SR)', definition: 'Persentase jumlah larva atau benih yang tetap hidup hingga waktu panen dibanding jumlah awal.' },
      { term: 'Aerator', definition: 'Alat penyuplai gelembung oksigen terlarut ke dalam air kolam agar ikan tetap sehat dan tidak megap-megap.' },
      { term: 'BEP Benih', definition: 'Jumlah kantong benih terjual untuk balik modal: Biaya Tetap ÷ (Harga Jual/kantong − Biaya Variabel/kantong).' },
    ],
    swotData: {
      strength: [
        'Siklus pembenihan singkat (±1 bulan) sehingga perputaran modal relatif cepat.',
        'Dapat dijalankan di lahan terbatas menggunakan kolam terpal bulat.',
      ],
      weakness: [
        'Larva usia awal sangat sensitif terhadap perubahan suhu, pH, dan sisa pakan.',
        'Memerlukan ketelitian grading rutin agar ukuran benih tetap seragam.',
      ],
      opportunity: [
        'Kebutuhan benih lele dan nila lokal untuk kolam rumah tangga & pembesaran tinggi.',
        'Dapat menjual paket edukasi pemula plus panduan pakan awal.',
      ],
      threat: [
        'Pemadaman listrik yang mematikan aerator bila tidak ada cadangan.',
        'Serangan jamur/bakteri atau predator (katak/burung) di kolam terbuka.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa dengan jadwal piket cek aerator/pH, pemberian pakan halus, grading ukuran, dan pencatatan kas.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp540.000 untuk satu siklus pembenihan menghasilkan ±30 kantong (3.000 ekor benih sehat).' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Telur/larva atau indukan produktif, air bersih stabil, pakan larva/pelet halus, garam ikan, plastik ganda, & oksigen.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Kolam terpal bulat, aerator & selang, kakaban, serok halus, baskom grading, pH test strip, dan ember.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Siapkan kolam → seleksi indukan → pemijahan → rawat larva & grading → panen & kemas oksigen.' },
      { key: 'Market', label: 'Pasar', detail: 'Petambak pembesaran lokal, pemilik kolam pekarangan rumah tangga, serta komunitas budidaya ikan sekolah.' },
    ],
    productionSteps: [
      { step: 1, title: 'Persiapan Wadah & Air Kolam', detail: 'Bersihkan terpal, pasang aerasi, isi air bersih bebas kaporit/limbah, lalu diamkan 2–3 hari hingga parameter air stabil.', k3Note: 'Pastikan instalasi kabel listrik aerator tinggi, kering, dan jauh dari air.' },
      { step: 2, title: 'Seleksi Indukan Unggul', detail: 'Pilih indukan sehat, aktif, bebas luka, dan matang gonad untuk menjamin telur berkualitas baik.', k3Note: 'Tangani indukan dengan tenang memakai serok halus agar tidak stres/melukai tangan.' },
      { step: 3, title: 'Pemijahan & Penetasan Telur', detail: 'Tempatkan pasangan induk di kolam pemijahan ber-kakaban; pisahkan induk setelah bertelur agar telur aman menetas.', k3Note: 'Gunakan sandal antiselip saat berjalan di sekitar tepi kolam yang basah.' },
      { step: 4, title: 'Perawatan Larva & Grading', detail: 'Beri pakan halus terukur (jangan berlebih agar air tidak keruh), siphoning kotoran dasar, dan sortir ukuran tiap 7–10 hari.', k3Note: 'Cuci tangan dengan sabun seusai memberi pakan atau menyentuh air kolam.' },
      { step: 5, title: 'Panen & Pengemasan Oksigen', detail: 'Panen pagi hari saat suhu sejuk, isi kantong plastik ganda dengan air bersih + 100 ekor benih + gas oksigen, ikat rapat.', k3Note: 'Simpan kantong benih di tempat teduh agar tidak kepanasan saat dikirim.' },
    ],
    hppData: {
      unitLabel: 'kantong (100 ekor)',
      batchSize: 30,
      fixedCost: 240000,
      variableCostPerUnit: 10000,
      marginPerUnit: 10000,
      breakdown: [
        { item: 'Penyusutan kolam terpal, aerator & kakaban', amount: 180000, category: 'Tetap' },
        { item: 'Alat tes pH, serok halus & baskom grading', amount: 60000, category: 'Tetap' },
        { item: 'Pakan alami & pelet tepung/halus benih', amount: 165000, category: 'Variabel' },
        { item: 'Probiotik, garam ikan & pemeliharaan air', amount: 45000, category: 'Variabel' },
        { item: 'Kantong plastik ganda, karet & isi oksigen', amount: 90000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Tawarkan langsung kepada petambak pembesaran lele/nila lokal di sekitar kecamatan.',
        'Pre-order bagi warga atau alumni yang memulai kolam terpal rumahan.',
        'Beri bonus 2–3 ekor cadangan per kantong untuk menjaga kepuasan pelanggan.',
        'Bagikan catatan singkat cara adaptasi suhu (aklimatisasi) sebelum benih ditebar.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah kantong terjual melewati BEP', target: '≥ 24 kantong terjual cepat (melampaui BEP 12 kantong).' },
        { aspect: 'Teknis', indicator: 'Tingkat hidup benih (SR) & keseragaman ukuran', target: 'SR ≥ 75% dan benih aktif lincah tanpa luka jamur.' },
        { aspect: 'Keuangan', indicator: 'Keseimbangan kas & akurasi BEP', target: 'Seluruh biaya pakan/oksigen tercatat lengkap dan target laba tercapai.' },
      ],
    },
    reportChecklist: [
      'Bab I Pendahuluan (Potensi perikanan lokal dan alasan pemilihan lele/nila)',
      'Bab II Perencanaan Usaha (SWOT, 6M, jadwal pemeliharaan, dan kebutuhan sarana)',
      'Bab III Pelaksanaan Pembenihan (Persiapan kolam, pemijahan, log pH/suhu, pakan, grading & K3)',
      'Bab IV Analisis Keuangan (Biaya Tetap, Biaya Variabel, HPP, BEP kantong & rupiah, Laba/Rugi)',
      'Bab V Pemasaran, Evaluasi & Lampiran (Rekap SR, testimoni pembeli, foto & nota)',
    ],
    workedExample:
      'Studi Kasus Kelompok Mina XI-5 — "Benih Lele/Nila Sehat (Kantong Isi 100 Ekor)":\n• Target panen: 30 kantong (3.000 ekor benih).\n• Biaya Tetap (FC) = Rp240.000.\n• Biaya Variabel per kantong (VC) = Rp10.000 (total VC = Rp300.000).\n• HPP per kantong = (Rp240.000 + Rp300.000) ÷ 30 = Rp18.000.\n• Harga Jual (P) ditetapkan Rp30.000/kantong (Rp300/ekor).\n• BEP Unit = FC ÷ (P − VC) = Rp240.000 ÷ (Rp30.000 − Rp10.000) = Rp240.000 ÷ Rp20.000 = 12 kantong!\n• Mulai kantong ke-13 hingga ke-30 setiap kantong menyumbang laba Rp20.000; proyeksi laba bila 30 kantong habis = (30 × Rp30.000) − Rp540.000 = Rp360.000.',
    reflectionQuestions: [
      'Mengapa kegiatan penyortiran ukuran (grading) sangat penting pada pembenihan ikan lele?',
      'Bagaimana cara mengemas benih ikan agar tetap sehat selama perjalanan distribusi menuju pembeli?',
      'Sebutkan 2 risiko utama dalam pembenihan ikan konsumsi dan cara meminimalkannya!',
    ],
    practiceTask:
      'Pilih salah satu (lele atau nila), buat bagan alur pembenihan dari persiapan kolam hingga panen lengkap dengan jadwal pakan awal dan perhitungan BEP untuk 20 kantong benih.',
  },

  // =========================================================================
  // 4. PENGOLAHAN — Makanan Khas Daerah (Kelas XI Ganjil)
  // =========================================================================
  {
    id: 'ba-pkwu-xi-ganjil-buku-pengolahan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 12,
    chapterLabel: 'Buku 4 · Pengolahan XI (Ganjil)',
    title: 'Inovasi Usaha Kuliner Makanan Khas Daerah Nusantara',
    bookField: 'Pengolahan',
    bookGrade: 'XI',
    bookTheme: 'Makanan Khas Daerah',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Mengolah bahan pangan nabati & hewani sekitar menjadi makanan khas daerah higienis lengkap dengan SWOT, pengemasan, BEP, dan laporan usaha.',
    coverKey: 'pengolahan_xi_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XI',
    learningObjectives: [
      'Memahami karakteristik bahan pangan nabati dan hewani lokal untuk diolah menjadi makanan khas daerah.',
      'Menyusun perencanaan usaha kuliner daerah meliputi SWOT, pengelolaan 6M, serta gambaran perizinan pangan dasar (PIRT/Halal).',
      'Menerapkan teknik pengolahan, pengawetan, sanitasi K3 dapur, serta pengemasan yang higienis dan menarik.',
      'Menghitung HPP dan BEP menggunakan rumus Biaya Tetap ÷ (Harga Jual − Biaya Variabel).',
      'Merancang strategi promosi kuliner lokal dan menyusun laporan kegiatan usaha secara sistematis.',
    ],
    summary:
      'Lampung dan Way Kanan punya kekayaan cita rasa khas daerah yang luar biasa—mulai dari seruit ikan bakar sambal tempoyak/terasi, gulai taboh, pindang ikan sungai, umbu, hingga aneka kue tradisional berbahan pisang dan singkong! Makanan khas daerah bukan sekadar menu harian, melainkan identitas budaya yang selalu dirindukan pembeli lokal maupun wisatawan. Dalam buku ini, kamu belajar memadukan resep warisan dengan standar higiene modern, kemasan rapi siap bawa, perhitungan BEP yang akurat, serta laporan usaha kuliner profesional.',
    sections: [
      {
        heading: '1. Karakteristik Bahan Pangan, Ide Kuliner & SWOT',
        visualKey: 'wirausaha',
        body:
          'Makanan khas daerah memadukan dua kelompok bahan utama:\n• Bahan Nabati Lokal (sayur, rempah, buah, umbi, serealia): Serai, kunyit, kemangi, cabai, durian/tempoyak, pisang, singkong, dan kelapa. Kaya rasa aroma namun peka terhadap layu atau jamur bila salah simpan.\n• Bahan Hewani Lokal (ikan sungai, ayam, daging, telur): Ikan patin/nila/mas, ayam kampung, dan telur. Sumber protein tinggi namun sangat mudah rusak (perishable) sehingga menuntut pengolahan higienis segera!\n\nBuatlah analisis SWOT sebelum menentukan menu: apa ciri khas resep daerah yang membedakan produkmu dari makanan cepat saji modern? Pastikan juga memahami langkah administrasi usaha kuliner skala kecil seperti sertifikasi Halal, pencatatan PIRT (untuk produk kemasan kering/awetan), serta pencatatan pembukuan harian.',
        highlights: [
          'Padukan Bahan Nabati & Hewani Lokal',
          'Pertahankan Cita Rasa Asli Daerah',
          'Analisis SWOT & Inovasi Kemasan',
          'Kenali Perizinan Pangan (Halal / PIRT)',
          'Jujur Takaran & Higienitas Tinggi',
        ],
        imageCaption: 'Sikap wirausahawan kuliner dalam melestarikan makanan khas daerah',
      },
      {
        heading: '2. Perencanaan Usaha & Pengelolaan Sumber Daya 6M',
        visualKey: '6m',
        body:
          'Keberhasilan usaha kuliner sangat bergantung pada konsistensi rasa dan ketepatan waktu saji. Susun peta 6M dengan resep terstandar (gramasi bumbu, waktu masak, jumlah porsi per batch) agar porsi pertama hingga terakhir punya rasa lezat yang sama persis!',
        imageCaption: 'Pemetaan 6M untuk produksi makanan khas daerah (contoh paket Seruit/Ikan Bakar & Sambal)',
      },
      {
        heading: '3. Pengolahan, Pengawetan, K3 Dapur & Pengemasan',
        visualKey: 'produksi_k3',
        body:
          'Menghadirkan makanan khas daerah agar siap dipasarkan modern berarti meningkatkan kualitas penyajian dan pengemasannya:\n• Teknik Pengolahan & Pengawetan: Gunakan teknik memasak yang tepat (bakar, kukus, tumis rempah, rebus pindang, atau pengasapan/pasteurisasi ringan untuk sambal botol) agar aroma rempah keluar sempurna dan makanan tidak cepat basi.\n• Kemasan Higienis & Menarik: Gunakan food-grade paper lunch box berlapisi daun pisang agar aroma tradisional tetap terasa, serta toples kaca/cup bersegel rapat untuk sambal agar tidak tumpah!\n• Standar K3 & Sanitasi Dapur: Gunakan celemek, penutup kepala, dan sarung tangan food-grade; pisahkan talenan daging/ikan mentah dengan sayur/makanan matang; matikan regulator gas setelah selesai memasak; serta jauhkan gagang wajan dari tepi kompor.',
        imageCaption: 'Alur pengolahan makanan khas daerah, pengemasan higienis, dan K3 dapur',
      },
      {
        heading: '4. Perhitungan Biaya Produksi & BEP Kuliner',
        visualKey: 'hpp',
        body:
          'Dalam usaha makanan khas daerah, selain harga ikan/daging/bumbu, siswa wajib memasukkan biaya kecil seperti minyak goreng, arang/gas, daun pisang, tusuk gigi/sendok, paper box, dan cup sambal ke dalam Biaya Variabel!\n\nGunakan rumus BEP kelas XI:\nBEP (unit) = Biaya Tetap ÷ (Harga Jual per porsi − Biaya Variabel per porsi)\n\nUbah nilai Jumlah Porsi dan Target Laba di bawah ini untuk melihat seberapa cepat usaha kuliner daerahmu mencapai titik impas!',
        imageCaption: 'Simulasi interaktif HPP dan BEP per porsi makanan khas daerah',
      },
      {
        heading: '5. Promosi Kuliner Daerah & Laporan Kegiatan Usaha',
        visualKey: 'pemasaran',
        body:
          'Makanan khas daerah punya daya tarik emosional yang kuat! Ceritakan asal resep dan bahan segar lokal dalam promosi langsungmu, berikan tester sambal/camilan kecil, dan buka pemesanan makan siang pre-order kepada guru dan staf sekolah.\n\nSetelah selesai berjualan, lengkapi Laporan Kegiatan Usaha Kuliner dengan bukti belanja pasar, jumlah porsi terjual, hitungan BEP riil, komentar rasa dari pembeli, dan rekomendasi peningkatan untuk batch berikutnya.',
        imageCaption: 'Promosi langsung kuliner daerah, evaluasi mutu rasa, dan ceklis laporan usaha',
      },
    ],
    keyConcepts: [
      { term: 'Makanan Khas Daerah', definition: 'Hidangan tradisional yang mencerminkan kearifan lokal, bahan baku sekitar, dan cita rasa khas suatu wilayah.' },
      { term: 'Resep Terstandar', definition: 'Takaran bahan, bumbu, suhu, dan durasi masak yang ditulis pasti agar rasa selalu konsisten.' },
      { term: 'Perizinan PIRT / Halal', definition: 'Dokumen legalitas pangan untuk usaha skala rumah tangga dan jaminan kehalalan bahan bagi konsumen.' },
      { term: 'Kemasan Primer & Sekunder', definition: 'Kemasan primer menyentuh makanan langsung (daun pisang/cup sambal); kemasan sekunder melindungi dan memperindah tampilan (kotak kraft).' },
      { term: 'Break Even Point (BEP)', definition: 'Jumlah porsi terjual untuk balik modal: Biaya Tetap ÷ (Harga Jual − Biaya Variabel).' },
      { term: 'Sanitasi Dapur', definition: 'Penerapan kebersihan bahan, alat, ruang masak, dan pekerja guna mencegah keracunan/kontaminasi pangan.' },
    ],
    swotData: {
      strength: [
        'Cita rasa autentik rempah lokal sangat digemari warga sekolah dan masyarakat.',
        'Bahan baku ikan, cabai, serai, kunyit, dan daun pisang mudah dibeli segar di pasar sekitar.',
      ],
      weakness: [
        'Makanan basah siap saji punya daya simpan singkat sehingga harus terjual di hari yang sama.',
        'Proses penyiapan bumbu rempah tradisional membutuhkan waktu lebih panjang.',
      ],
      opportunity: [
        'Peluang besar untuk pesanan kotak makan rapat guru, acara keluarga, dan bazar budaya.',
        'Sambal khas (terasi/tempoyak/ijo) dapat dijual terpisah dalam botol kaca bersegel.',
      ],
      threat: [
        'Fluktuasi harga cabai, ikan segar, atau bahan rempah di pasar tradisional.',
        'Persaingan jajanan modern kekinian di sekitar sekolah.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: belanja & persiapan bahan, juru masak & bumbu, pengemasan & label, pengawas K3, dan pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp660.000 untuk menyiapkan 30 porsi kotak makan "Ikan Bakar Rempah & Sambal Seruit".' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Ikan nila/patin segar, beras, bumbu rempah (kunyit, serai, bawang, cabai), lalapan, daun pisang, paper box, dan cup sambal.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Kompor, alat panggang, panci nasi, ulekan/blender, capit, talenan terpisah, serta celemek & sarung tangan.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Bersihkan bahan → marinasi rempah → panggang/olah matang → siapkan sambal & lalapan → kemas rapi terpisah.' },
      { key: 'Market', label: 'Pasar', detail: 'Guru, staf TU, pelajar SMA, tamu kegiatan sekolah, serta keluarga/tetangga via pre-order makan siang.' },
    ],
    productionSteps: [
      { step: 1, title: 'Seleksi & Persiapan Higienis', detail: 'Pilih ikan segar (mata jernih, insang merah) serta sayur/rempah segar; cuci bersih di air mengalir dengan wadah terpisah.', k3Note: 'Pisahkan pisau dan talenan ikan mentah dari bahan matang/lalapan.' },
      { step: 2, title: 'Pembumbuan & Marinasi', detail: 'Haluskan rempah lokal sesuai resep terstandar lalu lumuri bahan merata agar aroma khas meresap sempurna.', k3Note: 'Gunakan sarung tangan agar tangan tidak iritasi akibat cabai.' },
      { step: 3, title: 'Pengolahan Matang Sempurna', detail: 'Bakar atau masak hingga matang merata bagian dalam; tumis sambal sampai harum agar lebih awet.', k3Note: 'Jaga jarak aman dari api kompor/bara dan siapkan ventilasi asap.' },
      { step: 4, title: 'Pendinginan Singkat & Kontrol Mutu', detail: 'Cicipi keserasian rasa, biarkan uap panas berkurang sebentar agar nasi dan lauk tidak berembun lembek di kotak.', k3Note: 'Matikan kompor dan tutup rapat regulator gas setelah selesai.' },
      { step: 5, title: 'Pengemasan Higienis & Label', detail: 'Tata rapi di lunch box beralas daun pisang, pisahkan sambal dalam cup/botol tertutup rapat, dan tempel label menu.', k3Note: 'Wajib gunakan celemek bersih dan sarung tangan food-grade saat mengemas.' },
    ],
    hppData: {
      unitLabel: 'porsi kotak',
      batchSize: 30,
      fixedCost: 150000,
      variableCostPerUnit: 17000,
      marginPerUnit: 8000,
      breakdown: [
        { item: 'Penyusutan alat panggang, panci & blender', amount: 110000, category: 'Tetap' },
        { item: 'Cetak menu display & stiker promo pre-order', amount: 40000, category: 'Tetap' },
        { item: 'Ikan segar lokal pilihan (30 potong)', amount: 270000, category: 'Variabel' },
        { item: 'Beras, bumbu rempah, cabai & lalapan segar', amount: 135000, category: 'Variabel' },
        { item: 'Gas elpiji, minyak & arang proporsional', amount: 30000, category: 'Variabel' },
        { item: 'Paper lunch box, daun pisang, cup sambal & sendok', amount: 75000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Pre-order makan siang (H-1) ke guru, staf TU, dan kelas-kelas untuk menghindari sisa basi.',
        'Stan bazar kuliner budaya sekolah disertai tester sambal khas daerah.',
        'Penawaran paket rapat/acara sekolah dengan kemasan rapi seragam.',
        'Ekstra produk turunan: sambal khas daerah dalam botol kecil untuk oleh-oleh.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah porsi terjual habis di hari H', target: '≥ 90% porsi habis terjual (melampaui BEP 19 porsi).' },
        { aspect: 'Teknis', indicator: 'Konsistensi rasa, tingkat kematangan & kerapian box', target: 'Sambal tidak tumpah, ikan matang merata, dan aroma tetap segar.' },
        { aspect: 'Keuangan', indicator: 'Kesesuaian belanja pasar & realisasi BEP', target: 'Laporan kas jujur dengan nota lengkap dan laba sesuai target.' },
      ],
    },
    reportChecklist: [
      'Bab I Pendahuluan (Latar belakang kuliner daerah dan keunikan menu pilihan)',
      'Bab II Perencanaan Usaha (SWOT, 6M, resep terstandar, dan gambaran izin Halal/PIRT)',
      'Bab III Produksi & Higiene (Bahan, tahapan masak, sanitasi K3, dan desain kemasan)',
      'Bab IV Analisis Keuangan (Biaya Tetap, Biaya Variabel, HPP, BEP porsi & rupiah, Laba/Rugi)',
      'Bab V Promosi, Evaluasi & Lampiran (Testimoni pembeli, foto kemasan, dan nota belanja)',
    ],
    workedExample:
      'Studi Kasus Kelompok Rasa Lampung XI-2 — "Paket Ikan Bakar Rempah & Sambal Seruit":\n• Target produksi: 30 porsi kotak.\n• Biaya Tetap (FC) = Rp150.000.\n• Biaya Variabel per porsi (VC) = Rp17.000 (total VC = Rp510.000).\n• HPP per porsi = (Rp150.000 + Rp510.000) ÷ 30 = Rp22.000.\n• Harga Jual (P) ditetapkan Rp25.000/porsi.\n• BEP Unit = FC ÷ (P − VC) = Rp150.000 ÷ (Rp25.000 − Rp17.000) = Rp150.000 ÷ Rp8.000 = 18,75 → dibulatkan 19 porsi!\n• Setelah porsi ke-19 terjual, modal tetap tertutup penuh; proyeksi laba bila 30 porsi habis = (30 × Rp25.000) − Rp660.000 = Rp90.000.\n• Catatan penting: jika tim ingin laba lebih besar, cobalah naikkan margin (misal jual Rp28.000/porsi) pada simulasi di atas — BEP langsung turun menjadi 14 porsi!',
    reflectionQuestions: [
      'Mengapa sistem pre-order sangat membantu menurunkan risiko kerugian pada usaha makanan khas daerah siap saji?',
      'Hitung BEP unit jika Biaya Tetap = Rp150.000, Biaya Variabel = Rp17.000/porsi, dan Harga Jual dinaikkan menjadi Rp27.000/porsi!',
      'Apa saja informasi yang perlu tercantum pada kemasan kotak makanan dan botol sambal agar konsumen merasa aman?',
    ],
    practiceTask:
      'Pilih 1 makanan khas Lampung atau daerah asalmu. Susun proposal ringkas berisi analisis SWOT, resep terstandar 10 porsi, rancangan kemasan higienis, serta perhitungan HPP dan BEP unitnya.',
  },
];
