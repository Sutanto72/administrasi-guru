import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Kelas XI Semester Genap
 * Mata Pelajaran: Prakarya dan Kewirausahaan (PKWU)
 * Kelas XI · Fase F · Semester Genap · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 bidang lengkap tahapan kewirausahaan kelas XI:
 * 1. Perencanaan Usaha, Peluang, Analisis SWOT & Administrasi
 * 2. Pengelolaan Sumber Daya Usaha (6M)
 * 3. Proses Produksi / Rekayasa / Pembenihan / Pengolahan & K3
 * 4. Perhitungan Biaya & Titik Impas (BEP = Biaya Tetap ÷ (Harga Jual − Biaya Variabel))
 * 5. Strategi Promosi & Laporan Kegiatan Usaha
 */
export const PKWU_KELAS_XI_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. KERAJINAN — Bahan Limbah Berbentuk Bangun Ruang (Kelas XI Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-xi-genap-buku-kerajinan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 13,
    chapterLabel: 'Buku 1 · Kerajinan XI (Genap)',
    title: 'Sulap Limbah Bangun Ruang Jadi Produk Bervolume Bernilai Jual',
    bookField: 'Kerajinan',
    bookGrade: 'XI',
    bookTheme: 'Limbah Berbentuk Bangun Ruang',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Mengolah botol plastik, kaleng, kardus tebal, dan potongan kayu bervolume (3D) menjadi produk fungsional lengkap dengan SWOT, BEP, dan laporan usaha.',
    coverKey: 'kerajinan_xi_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XI',
    learningObjectives: [
      'Mengidentifikasi jenis limbah organik dan anorganik berbentuk bangun ruang (botol plastik, kaleng, kardus, potongan kayu, tempurung kelapa).',
      'Menyusun perencanaan usaha lengkap dengan analisis SWOT, sumber daya 6M, dan administrasi usaha.',
      'Melaksanakan proses produksi kerajinan bangun ruang dengan standar estetika, ergonomis, K3, dan pengemasan rapi.',
      'Menghitung HPP dan Break Even Point (BEP) dengan rumus Biaya Tetap ÷ (Harga Jual/unit − Biaya Variabel/unit).',
      'Merancang strategi promosi kreatif serta menyusun laporan kegiatan usaha secara sistematis.',
    ],
    summary:
      'Kalau di semester ganjil kita berkreasi dengan limbah datar (2D), semester genap ini mengajakmu memanfaatkan limbah berbentuk bangun ruang—benda tiga dimensi yang memiliki panjang, lebar, tinggi, dan volume! Botol plastik bekas, kaleng biskuit/susu, kardus tebal, hingga potongan kayu sisa pertukangan bisa disulap menjadi organizer meja estetik, lampu gantung geometris, rak buku mini, atau pot sukulen rustik yang kokoh dan diminati pasar.',
    sections: [
      {
        heading: '1. Perencanaan Usaha, Ragam Limbah 3D & Analisis SWOT',
        visualKey: 'wirausaha',
        body:
          'Limbah berbentuk bangun ruang terbagi menjadi dua kelompok utama:\n• Limbah Anorganik Bangun Ruang: Botol plastik PET, kaleng logam, paralon sisa, gelas kaca bekas, dan kardus bergelombang tebal.\n• Limbah Organik Bangun Ruang: Potongan kayu sisa, batok/tempurung kelapa, bonggol bambu, dan kulit kerang.\n\nKarena berbentuk 3D, limbah ini sangat kuat dibuat menjadi benda fungsional berkapasitas—seperti tempat alat tulis kaleng lukis, kap lampu gantung botol plastik, rak buku mini kardus tebal, atau pot tanaman dari kayu sisa! Sebelum memulai produksi, susunlah analisis SWOT agar kekuatan desain, keterbatasan waktu pengerjaan, peluang dekorasi ramah lingkungan, serta ancaman produk plastik pabrik terpetakan dengan jujur.',
        highlights: [
          'Anorganik: Botol Plastik, Kaleng, Kardus',
          'Organik: Potongan Kayu, Tempurung, Bambu',
          'Unggul di Kekuatan & Fungsi Ruang (3D)',
          'Analisis SWOT & Administrasi Usaha',
          'Desain Minimalis Bernilai Jual Tinggi',
        ],
        imageCaption: 'Sikap kreatif dan inovatif dalam merancang kerajinan limbah bangun ruang',
      },
      {
        heading: '2. Pengelolaan Sumber Daya Usaha (6M)',
        visualKey: '6m',
        body:
          'Merancang produk bervolume memerlukan keselarasan ukuran, ketebalan material, dan kekuatan lem/sambungan. Petakan seluruh sumber daya 6M secara rinci sebelum mulai merakit agar tidak ada bagian yang miring, tipis, atau mudah roboh saat dipakai menyimpan barang.',
        imageCaption: 'Peta pengelolaan 6M untuk produksi kerajinan dari limbah bangun ruang',
      },
      {
        heading: '3. Proses Produksi, Estetika, Ergonomis & K3',
        visualKey: 'produksi_k3',
        body:
          'Keamanan tepi potongan adalah tantangan khas limbah bangun ruang—terutama saat mengolah kaleng logam, botol plastik keras, maupun serpihan kayu! Pastikan setiap tepi tajam dilipat, diampelas, atau ditutup pita pelindung.\n\nAturan K3 wajib:\n• Kenakan sarung tangan tebal dan kacamata pelindung saat memotong kaleng atau menggergaji potongan kayu.\n• Cuci bersih sisa makanan/minuman di dalam botol atau kaleng lalu keringkan sempurna agar tidak berkarat atau berbau.\n• Pastikan ruangan terbuka/berventilasi saat mengecat atau menggunakan lem beraroma tajam.\n• Lakukan uji kestabilan (berdiri tegak & mampu menahan beban wajar) sebelum dikemas dan dijual.',
        imageCaption: 'Alur produksi kerajinan bangun ruang dengan perhatian penuh pada K3 & kenyamanan pakai',
      },
      {
        heading: '4. Perhitungan Biaya & Break Even Point (BEP)',
        visualKey: 'hpp',
        body:
          'Hitung seluruh Biaya Tetap (penyusutan tang, gunting seng, kuas, bor kecil, serta biaya display) dan Biaya Variabel (cat akrilik/pilox, primer antikaratan, tali goni, amplas, lem kuat, dan kotak kemasan kraft). Gunakan rumus BEP:\nBEP (unit) = Biaya Tetap ÷ (Harga Jual per unit − Biaya Variabel per unit)\n\nGeser simulasi di bawah ini untuk melihat seberapa cepat produk organizer kaleng/kardus mencapai titik impas!',
        imageCaption: 'Simulasi interaktif HPP dan perhitungan BEP kerajinan limbah bangun ruang',
      },
      {
        heading: '5. Strategi Promosi & Laporan Kegiatan Usaha',
        visualKey: 'pemasaran',
        body:
          'Produk bervolume seperti organizer meja dan pot kayu terlihat jauh lebih menarik saat difoto dengan properti nyata (misal diisi pena, buku, atau tanaman kecil!). Promosikan melalui bazar sekolah, pameran P5, serta paket hadiah untuk ruang guru/kantor.\n\nTutup proyek dengan menyusun Laporan Kegiatan Usaha lengkap beserta dokumentasi proses dari limbah kotor hingga produk jadi bernilai tinggi.',
        imageCaption: 'Strategi promosi visual, evaluasi 3 aspek, dan ceklis laporan kegiatan usaha',
      },
    ],
    keyConcepts: [
      { term: 'Limbah Bangun Ruang', definition: 'Bahan sisa berbentuk tiga dimensi (panjang, lebar, tinggi/volume) seperti botol, kaleng, kardus tebal, dan kayu sisa.' },
      { term: 'Upcycling', definition: 'Mengolah kembali barang bekas menjadi produk baru yang kualitas, fungsi, dan nilai jualnya lebih tinggi daripada bahan aslinya.' },
      { term: 'Cat Primer / Dasar', definition: 'Lapisan cat awal pada permukaan kaleng/plastik agar cat warna berikutnya menempel kuat dan tidak mudah mengelupas.' },
      { term: 'Uji Stabilitas', definition: 'Pengujian kekuatan dan keseimbangan produk bervolume ketika diisi beban sesuai fungsinya.' },
      { term: 'BEP Unit', definition: 'Titik impas unit: Biaya Tetap ÷ (Harga Jual/unit − Biaya Variabel/unit).' },
      { term: 'Laporan Kegiatan Usaha', definition: 'Dokumen pertanggungjawaban mencakup perencanaan, produksi, bukti kas, BEP, dan evaluasi.' },
    ],
    swotData: {
      strength: [
        'Bahan baku botol, kaleng, dan kayu sisa melimpah dengan biaya hampir nol.',
        'Produk bervolume kuat, fungsional, dan cocok untuk meja belajar maupun ruang kantor.',
      ],
      weakness: [
        'Memerlukan lapisan cat dasar agar warna pada kaleng/plastik awet tidak tergores.',
        'Proses penutupan tepi tajam kaleng menuntut ketelitian tinggi.',
      ],
      opportunity: [
        'Tren dekorasi meja belajar estetik (desk organizer) tinggi di kalangan pelajar dan guru.',
        'Dapat menerima pesanan kado/souvenir kustom warna sesuai selera pembeli.',
      ],
      threat: [
        'Persaingan wadah penyimpanan plastik massal di toko serba ada.',
        'Lem bisa melemah bila produk diletakkan di area terlalu lembap.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: pengumpul & pencuci limbah, pemotong & perakit, pelukis/finishing, QC & bendahara, dan pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp450.000 untuk memproduksi 20 set organizer meja & pot kayu daur ulang.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Kaleng bekas bersih, potongan kayu/kardus tebal, cat primer & akrilik, tali goni, lem kuat, dan kotak kemasan.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Gunting seng/cutter tebal, tang pipih (merapikan bibir kaleng), amplas, kuas, lem tembak, dan APD kerja.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Cuci & keringkan → haluskan tepi tajam → cat dasar & motif → rakit aksen tali/kayu → uji beban & kemas.' },
      { key: 'Market', label: 'Pasar', detail: 'Pelajar SMA, guru, staf kantor, keluarga siswa, serta pecinta dekorasi meja eco-friendly.' },
    ],
    productionSteps: [
      { step: 1, title: 'Pembersihan & Sterilisasi Limbah', detail: 'Cuci bersih botol/kaleng dari sisa isi dan label kertas, lalu jemur hingga benar-benar kering.', k3Note: 'Gunakan sarung tangan agar terhindar dari goresan tepi kaleng.' },
      { step: 2, title: 'Pemotongan & Pengamanan Tepi', detail: 'Potong sesuai ukuran desain, lipat/ratakan bibir kaleng memakai tang, dan amplas kasar pada kayu sisa.', k3Note: 'Wajib pakai kacamata pelindung dan sarung tangan tebal.' },
      { step: 3, title: 'Pelapisan Dasar & Pewarnaan', detail: 'Oleskan cat primer merata, keringkan, lalu beri motif warna modern yang harmonis dan bernilai estetika.', k3Note: 'Kerjakan pengecatan di area terbuka berventilasi baik.' },
      { step: 4, title: 'Perakitan & Uji Stabilitas', detail: 'Tambahkan aksen tali goni/alas kayu dan uji produk saat diisi pena, buku, atau pot kecil.', k3Note: 'Hati-hati suhu panas ujung lem tembak saat merekatkan tali.' },
      { step: 5, title: 'Finishing & Pengemasan', detail: 'Semprot pelapis bening antilecet, cek tidak ada sudut tajam, lalu kemas dengan label eco-product.', k3Note: 'Rapikan sisa limbah logam/kayu ke tempat sampah terpisah.' },
    ],
    hppData: {
      unitLabel: 'unit organizer 3D',
      batchSize: 20,
      fixedCost: 150000,
      variableCostPerUnit: 15000,
      marginPerUnit: 15000,
      breakdown: [
        { item: 'Penyusutan gunting seng, tang, kuas & lem tembak', amount: 110000, category: 'Tetap' },
        { item: 'Administrasi cetak poster & display bazar', amount: 40000, category: 'Tetap' },
        { item: 'Cat primer, cat akrilik warna & vernis (20 unit)', amount: 140000, category: 'Variabel' },
        { item: 'Tali goni, aksen kayu & lem kuat', amount: 80000, category: 'Variabel' },
        { item: 'Kotak kemasan kraft & kartu eco-craft', amount: 80000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Bazar sekolah dengan display meja belajar mini yang diisi langsung oleh organizer karya tim.',
        'Pre-order pilihan warna/motif favorit untuk kado teman, guru, atau dekorasi ruang TU.',
        'Paket bundel: 1 organizer kaleng + 1 kotak tatakan/pot mini kayu.',
        'Foto perbandingan bahan bekas vs hasil jadi untuk membangun daya tarik eco-upcycling.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah unit terjual melewati BEP', target: '≥ 16 dari 20 unit terjual (melampaui BEP 8 unit).' },
        { aspect: 'Teknis', indicator: 'Keamanan tepi, kekuatan lem & keawetan cat', target: 'Tidak ada bagian tajam atau cat terkelupas saat diuji gores ringan.' },
        { aspect: 'Keuangan', indicator: 'Ketepatan kas & perhitungan BEP', target: 'Seluruh nota lengkap dan laba bersih sesuai target.' },
      ],
    },
    reportChecklist: [
      'Bab I Pendahuluan (Latar belakang volume limbah 3D dan tujuan upcycling)',
      'Bab II Perencanaan Usaha (SWOT, 6M, desain produk, dan administrasi)',
      'Bab III Proses Produksi (Alat, bahan, langkah kerja, uji stabilitas, dan K3)',
      'Bab IV Analisis Keuangan (Fixed Cost, Variable Cost, HPP, BEP unit & rupiah, Laba/Rugi)',
      'Bab V Promosi, Evaluasi & Lampiran (Foto before–after, nota, dan saran pengembangan)',
    ],
    workedExample:
      'Studi Kasus Kelompok Kreatif XI-1 — "Desk Organizer Kaleng Lukis & Aksen Kayu":\n• Target produksi: 20 unit.\n• Biaya Tetap (FC) = Rp150.000.\n• Biaya Variabel per unit (VC) = Rp15.000 (total VC = Rp300.000).\n• HPP per unit = (Rp150.000 + Rp300.000) ÷ 20 = Rp22.500.\n• Harga Jual (P) ditetapkan Rp37.500/unit (dibulatkan Rp38.000).\n• BEP Unit = FC ÷ (P − VC) = Rp150.000 ÷ (Rp37.500 − Rp15.000) = Rp150.000 ÷ Rp22.500 = 6,67 → minimal 7 unit terjual!\n• Proyeksi laba bila seluruh 20 unit terjual = (20 × Rp37.500) − Rp450.000 = Rp300.000.',
    reflectionQuestions: [
      'Apa perbedaan utama antara kerajinan limbah bangun datar (semester ganjil) dan limbah bangun ruang (semester genap)?',
      'Mengapa lapisan cat primer penting saat mengolah limbah kaleng atau botol plastik?',
      'Hitung BEP unit bila Biaya Tetap = Rp160.000, Biaya Variabel = Rp12.000/unit, dan Harga Jual = Rp32.000/unit!',
    ],
    practiceTask:
      'Kumpulkan ide 1 produk kerajinan limbah bangun ruang (botol plastik, kaleng, kardus tebal, atau kayu sisa). Gambar sketsa 3D, susun analisis SWOT, daftar 6M, dan hitung estimasi BEP untuk 15 unit.',
  },

  // =========================================================================
  // 2. REKAYASA — Konversi Energi (Kelas XI Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-xi-genap-buku-rekayasa',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 14,
    chapterLabel: 'Buku 2 · Rekayasa XI (Genap)',
    title: 'Inovasi Alat Sederhana Bidang Konversi Energi Terbarukan',
    bookField: 'Rekayasa',
    bookGrade: 'XI',
    bookTheme: 'Konversi Energi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Merancang alat sederhana pengubah energi angin, air, surya, atau biomassa menjadi energi listrik/gerak lengkap dengan SWOT, BEP, dan laporan usaha.',
    coverKey: 'rekayasa_xi_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XI',
    learningObjectives: [
      'Memahami prinsip dasar hukum kekekalan dan konversi energi (angin, air, surya, biomassa → listrik/gerak).',
      'Menyusun perencanaan usaha alat konversi energi sederhana melalui analisis SWOT dan 6M.',
      'Merancang dan merakit prototipe konversi energi skala mini dengan disiplin K3.',
      'Menghitung HPP dan Break Even Point (BEP) dengan rumus Biaya Tetap ÷ (Harga Jual − Biaya Variabel).',
      'Menyusun strategi promosi edukatif dan laporan kegiatan usaha.',
    ],
    summary:
      'Indonesia dikaruniai matahari sepanjang tahun, aliran sungai, hembusan angin, dan limbah biomassa pertanian yang melimpah! Bidang rekayasa konversi energi mengajakmu menciptakan alat sederhana yang mengubah satu bentuk energi menjadi bentuk energi lain yang bermanfaat—misalnya lampu taman tenaga surya mini, kincir angin pembangkit listrik LED, turbin air mikro, atau kompor briket biomassa hemat bahan bakar.',
    sections: [
      {
        heading: '1. Ragam Sumber Konversi Energi & Analisis SWOT',
        visualKey: 'wirausaha',
        body:
          'Energi tidak dapat diciptakan maupun dimusnahkan, tetapi dapat diubah bentuknya (konversi)! Empat sumber energi terbarukan yang paling dekat dengan kehidupan kita:\n• Energi Surya (Matahari → Listrik): Panel surya mini mengubah cahaya menjadi listrik DC untuk lampu taman/belajar atau pengisi daya darurat.\n• Energi Angin (Gerak → Listrik): Baling-baling kincir angin memutar generator DC kecil (dynamo) hingga menyalakan LED.\n• Energi Air (Potensial/Gerak → Listrik): Aliran air memutar kincir air/turbin mini untuk menghasilkan energi mekanik atau listrik.\n• Energi Biomassa (Kimia → Panas/Gas): Limbah sekam padi, tempurung kelapa, atau serbuk gergaji diolah menjadi briket/pelet hemat energi.\n\nSusunlah analisis SWOT berdasarkan potensi daerah Way Kanan dan Lampung (sinar matahari cerah & limbah pertanian melimpah) agar proyek kelompokmu tepat guna dan berdaya jual tinggi!',
        highlights: [
          'Surya: Panel → Listrik DC Lampu Taman',
          'Angin: Kincir → Dynamo → Nyala LED',
          'Air: Turbin Mini → Gerak & Listrik',
          'Biomassa: Sekam/Tempurung → Briket',
          'Ramah Lingkungan & Hemat Biaya Listrik',
        ],
        imageCaption: 'Empat jalur konversi energi terbarukan dan semangat inovator muda',
      },
      {
        heading: '2. Perencanaan Usaha, Komponen & Pengelolaan 6M',
        visualKey: '6m',
        body:
          'Contoh produk paling populer dan praktis untuk kelas XI adalah "Lampu Taman / Meja Tenaga Surya Mini (Solar LED Kit)" atau "Alat Peraga Kincir Angin/Air Generator LED". Rinci seluruh kebutuhan 6M—termasuk kapasitas panel surya/dynamo, baterai isi ulang, dioda penyearah (agar arus tidak balik ke panel saat malam!), dan casing tahan cuaca.',
        imageCaption: 'Peta pengelolaan 6M untuk perakitan kit lampu/alat konversi energi surya',
      },
      {
        heading: '3. Proses Perakitan, Uji Daya & K3 Rekayasa Energi',
        visualKey: 'produksi_k3',
        body:
          'Ketepatan sambungan listrik dan keselamatan perakitan menentukan efisiensi energi yang dihasilkan alat.\n\nProsedur K3 wajib di laboratorium/bengkel energi:\n• Kenakan kacamata pelindung dan masker saat memotong bahan dudukan kayu/akrilik atau menyolder kabel.\n• Jangan pernah menghubungkan baterai langsung (korsleting) karena dapat memicu panas berlebih!\n• Saat menguji turbin air, jauhkan komponen baterai/sambungan listrik terbuka dari percikan air.\n• Pastikan dioda dan kutub positif/negatif terpasang benar sebelum uji nyala di bawah sinar matahari.',
        imageCaption: 'Tahapan perakitan alat konversi energi mini disertai pengujian & panduan K3',
      },
      {
        heading: '4. Perhitungan Biaya & Break Even Point (BEP)',
        visualKey: 'hpp',
        body:
          'Produk energi terbarukan memiliki nilai edukasi dan penghematan listrik jangka panjang sehingga pembeli menghargai kualitas komponennya. Catat Biaya Tetap (penyusutan solder, multimeter, lem/bor, & display uji coba) serta Biaya Variabel (panel surya mini, modul charger, baterai isi ulang, lampu LED, sakelar, casing kayu/tahan air, dan kotak kemasan).\n\nGunakan rumus BEP:\nBEP (unit) = Biaya Tetap ÷ (Harga Jual/unit − Biaya Variabel/unit)',
        imageCaption: 'Simulasi interaktif HPP dan BEP untuk kit lampu taman tenaga surya mini',
      },
      {
        heading: '5. Strategi Promosi Edukatif & Laporan Kegiatan Usaha',
        visualKey: 'pemasaran',
        body:
          'Cara terbaik mempromosikan alat konversi energi adalah melalui pembuktian langsung! Demonstrasikan bagaimana lampu menyala terang tanpa mencolok listrik PLN—atau tampilkan alat peraga kincir angin/air yang langsung menghidupkan LED saat ditiup/dialiri air. Target pasar menarik meliputi sekolah lain (media belajar IPA/Fisika), rumah tangga (lampu teras hemat listrik), dan penggemar kegiatan berkemah.\n\nAkhiri dengan Laporan Kegiatan Usaha lengkap memuat skema konversi energi, hasil ukur tegangan multimeter, bukti kas, perhitungan BEP, dan evaluasi.',
        imageCaption: 'Strategi promosi berbasis demo energi bersih, evaluasi, dan ceklis laporan',
      },
    ],
    keyConcepts: [
      { term: 'Konversi Energi', definition: 'Perubahan satu bentuk energi ke bentuk energi lain (misal energi cahaya matahari menjadi energi listrik).' },
      { term: 'Energi Terbarukan', definition: 'Sumber energi alam yang dapat diperbarui terus-menerus seperti surya, angin, air, dan biomassa.' },
      { term: 'Sel Surya (Panel PV)', definition: 'Komponen semikonduktor yang mengubah energi cahaya matahari langsung menjadi listrik arus searah (DC).' },
      { term: 'Dioda Penyearah', definition: 'Komponen elektronik agar arus listrik hanya mengalir satu arah (mencegah baterai terkuras balik ke panel saat gelap).' },
      { term: 'Biomassa', definition: 'Bahan organik sisa tumbuhan/pertanian (sekam, tempurung, kayu) yang dapat diolah menjadi sumber energi panas.' },
      { term: 'BEP Unit', definition: 'Jumlah produk terjual untuk balik modal: Biaya Tetap ÷ (Harga Jual − Biaya Variabel).' },
    ],
    swotData: {
      strength: [
        'Memanfaatkan energi matahari/angin/air gratis serta sangat edukatif untuk pelajar.',
        'Desain portabel dan aman memakai tegangan rendah DC.',
      ],
      weakness: [
        'Pengisian daya tenaga surya melambat saat cuaca mendung atau hujan seharian.',
        'Harga komponen panel surya dan baterai isi ulang relatif lebih mahal dari lampu biasa.',
      ],
      opportunity: [
        'Minat rumah tangga pada lampu teras hemat listrik dan kit edukasi STEM semakin tinggi.',
        'Cocok menjadi alat bantu penerangan darurat saat pemadaman listrik.',
      ],
      threat: [
        'Kompetisi produk lampu surya massal pabrikan di toko daring.',
        'Baterai menurun kapasitasnya bila tidak dilengkapi modul proteksi pengisian.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: perancang sistem energi, perakit casing, teknisi solder, penguji voltase/K3, dan pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp750.000 untuk membuat 10 unit Lampu Taman Tenaga Surya Mini.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Panel surya mini 6V, modul pengisi daya/dioda, baterai AA/18650, LED terang, sakelar, casing kayu/akrilik, dan kemasan.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Solder & stand, multimeter, tang potong, obeng, lem tembak, penggaris, dan APD keselamatan.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Skema energi → rakit casing → sambung panel-modul-baterai-LED → uji pengisian matahari → finishing & kemas.' },
      { key: 'Market', label: 'Pasar', detail: 'Pemilik rumah/taman, sekolah (alat peraga praktikum), guru, dan komunitas berkemah.' },
    ],
    productionSteps: [
      { step: 1, title: 'Skema Konversi & BoM', detail: 'Tentukan diagram alur energi (Surya → Baterai → LED), cek kecocokan tegangan tiap komponen.', k3Note: 'Pastikan seluruh komponen beroperasi di tegangan rendah DC aman.' },
      { step: 2, title: 'Pembuatan Rumah / Dudukan', detail: 'Bentuk rangka kayu/botol akrilik dengan kemiringan ideal panel menghadap sinar matahari.', k3Note: 'Pakai kacamata pelindung saat memotong dudukan keras.' },
      { step: 3, title: 'Perakitan & Penyolderan Rangkaian', detail: 'Solder panel surya, dioda/modul charger, baterai, sakelar, dan LED sesuai kutub positif/negatif.', k3Note: 'Letakkan solder di dudukan logam dan hindari menghirup asap timah.' },
      { step: 4, title: 'Uji Pengisian & Multimeter', detail: 'Jemur panel 2–3 jam di bawah matahari, ukur tegangan keluaran dengan multimeter, dan uji nyala malam hari.', k3Note: 'Pastikan tidak ada korsleting atau baterai terasa hangat berlebih.' },
      { step: 5, title: 'Pelindung Cuaca & Pengemasan', detail: 'Lapisi sambungan dengan isolasi rapat/lem tahan percikan air, lalu kemas beserta buku panduan singkat.', k3Note: 'Cabut seluruh alat listrik bengkel setelah selesai merakit.' },
    ],
    hppData: {
      unitLabel: 'unit lampu surya',
      batchSize: 10,
      fixedCost: 200000,
      variableCostPerUnit: 55000,
      marginPerUnit: 40000,
      breakdown: [
        { item: 'Penyusutan solder, multimeter & alat potong', amount: 150000, category: 'Tetap' },
        { item: 'Cetak panduan edukasi & display pengujian', amount: 50000, category: 'Tetap' },
        { item: 'Panel surya mini 6V (10 pcs)', amount: 220000, category: 'Variabel' },
        { item: 'Baterai isi ulang, modul proteksi & dioda', amount: 150000, category: 'Variabel' },
        { item: 'LED terang, sakelar, kabel & dudukan casing', amount: 130000, category: 'Variabel' },
        { item: 'Kotak karton pelindung & kartu spesifikasi', amount: 50000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Demo langsung saat pameran sekolah: jemur sebentar lalu nyalakan LED di ruang teduh.',
        'Penawaran kit edukasi praktikum IPA/Fisika kepada sekolah atau kelompok belajar.',
        'Pre-order lampu teras/taman hemat listrik untuk orang tua dan guru.',
        'Sertakan kartu penjelasan cara kerja konversi energi sebagai nilai tambah edukatif.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah unit terjual melewati BEP', target: '≥ 8 dari 10 unit terjual (melampaui BEP 4 unit).' },
        { aspect: 'Teknis', indicator: 'Durasi nyala LED setelah dijemur matahari', target: 'Menyala stabil ≥ 4–5 jam tanpa panas atau kedip.' },
        { aspect: 'Keuangan', indicator: 'Kesesuaian modal & laporan BEP', target: 'Komponen gagal ≤ 1 unit dan pencatatan kas rapi.' },
      ],
    },
    reportChecklist: [
      'Bab I Pendahuluan (Potensi energi terbarukan sekitar dan alasan pemilihan alat)',
      'Bab II Perencanaan Usaha (SWOT, 6M, skema konversi energi, dan daftar BoM)',
      'Bab III Proses Perakitan & Uji Daya (Alur kerja, hasil ukur voltase/arus, dan K3)',
      'Bab IV Analisis Keuangan (Fixed Cost, Variable Cost, HPP, BEP unit & rupiah, Laba/Rugi)',
      'Bab V Promosi, Evaluasi & Lampiran (Foto uji coba, nota pembelian, dan saran inovasi)',
    ],
    workedExample:
      'Studi Kasus Kelompok Energi XI-3 — "Lampu Taman Tenaga Surya Mini":\n• Target produksi: 10 unit.\n• Biaya Tetap (FC) = Rp200.000.\n• Biaya Variabel per unit (VC) = Rp55.000 (total VC = Rp550.000).\n• HPP per unit = (Rp200.000 + Rp550.000) ÷ 10 = Rp75.000.\n• Harga Jual (P) ditetapkan Rp115.000/unit.\n• BEP Unit = FC ÷ (P − VC) = Rp200.000 ÷ (Rp115.000 − Rp55.000) = Rp200.000 ÷ Rp60.000 = 3,33 → minimal 4 unit terjual!\n• Proyeksi laba bila seluruh 10 unit terjual = (10 × Rp115.000) − Rp750.000 = Rp400.000.',
    reflectionQuestions: [
      'Sebutkan 4 contoh sumber energi terbarukan beserta perubahan bentuk energinya!',
      'Mengapa rangkaian lampu tenaga surya membutuhkan dioda atau modul proteksi pengisian?',
      'Hitung BEP unit jika tim ingin menjual lampu surya seharga Rp105.000/unit (FC Rp200.000, VC Rp55.000)!',
    ],
    practiceTask:
      'Rancang 1 diagram blok alat konversi energi sederhana (surya, angin, air, atau biomassa) lengkap dengan input energi, alat pengubah, output manfaat, analisis SWOT, dan simulasi BEP untuk 8 unit.',
  },

  // =========================================================================
  // 3. BUDIDAYA — Pembenihan Ikan Hias (Kelas XI Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-xi-genap-buku-budidaya',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 15,
    chapterLabel: 'Buku 3 · Budidaya XI (Genap)',
    title: 'Menekuni Bisnis Pembenihan Ikan Hias Berprospek Cerah',
    bookField: 'Budidaya',
    bookGrade: 'XI',
    bookTheme: 'Pembenihan Ikan Hias',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Mengulas pemeliharaan induk, pemijahan, penetasan telur, dan perawatan benih ikan hias air tawar maupun laut lengkap dengan SWOT, BEP, dan laporan usaha.',
    coverKey: 'budidaya_xi_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XI',
    learningObjectives: [
      'Membedakan potensi pasar ikan hias air tawar (cupang, guppy, koki, koi, molly) dan ikan hias air laut (clownfish/badut).',
      'Menyusun perencanaan usaha pembenihan ikan hias meliputi analisis SWOT dan sumber daya 6M.',
      'Menguasai tahapan pemeliharaan induk, pemijahan, penetasan telur, perawatan burayak/benih, dan K3 akuarium.',
      'Menghitung HPP dan BEP per ekor/paket dengan rumus Biaya Tetap ÷ (Harga Jual − Biaya Variabel).',
      'Merancang promosi visual, pengemasan beroksigen, dan laporan kegiatan usaha.',
    ],
    summary:
      'Ikan hias bukan hanya hobi pelepas penat—industri ikan hias Indonesia adalah salah satu pengekspor besar dunia! Berbeda dari ikan konsumsi yang dijual per kilogram, ikan hias dinilai dari keindahan warna, bentuk sirip, dan keunikannya sehingga satu ekor ikan hias berkualitas bisa bernilai berlipat ganda. Buku ini membahas teknik pembenihan ikan hias air tawar (seperti cupang, guppy, dan koki) sekaligus wawasan ikan hias laut, mulai dari menyiapkan akuarium induk hingga memanen benih siap jual!',
    sections: [
      {
        heading: '1. Peluang Ikan Hias Air Tawar/Laut & Analisis SWOT',
        visualKey: 'wirausaha',
        body:
          'Sebelum memelihara induk, kenali dua segmen utama ikan hias:\n• Ikan Hias Air Tawar (paling cocok untuk praktik pemula/sekolah): Cupang (Betta), Guppy, Molly, Platy, Mas Koki, dan Koi. Perawatan lebih mudah, tidak butuh garam laut khusus, dan lahan cukup menggunakan akuarium/bak plastik kecil!\n• Ikan Hias Air Laut (skala profesional lanjutan): Ikan badut (clownfish), blue tang, dan cardinalfish. Nilai jual sangat tinggi namun menuntut kontrol salinitas (kadar garam), suhu, skimmer protein, dan pencahayaan terumbu khusus.\n\nDengan analisis SWOT, kelompok bisa melihat kekuatan warna genetik indukan, kelemahan perawatan kualitas air & burayak, peluang besar dari penghobi aquascape/keluarga, dan ancaman jamur/parasit.',
        highlights: [
          'Air Tawar: Cupang, Guppy, Koki, Koi',
          'Air Laut: Clownfish (Wajib Salinitas Stabil)',
          'Penilaian: Warna, Sirip & Kelincahan',
          'SWOT Fokus Kualitas Indukan & Pasar Hobi',
          'Margin Tinggi per Ekor / Pasangan',
        ],
        imageCaption: 'Sikap teliti dan kecintaan estetika wirausahawan pembenihan ikan hias',
      },
      {
        heading: '2. Perencanaan Usaha & Pengelolaan 6M',
        visualKey: '6m',
        body:
          'Untuk skala kelas XI, pembenihan ikan Guppy atau Cupang hias sangat ideal karena modal akuarium kecil, cepat berkembang biak, dan pasarnya luas di kalangan pelajar maupun penghobi lokal. Rinci seluruh kebutuhan 6M—termasuk air endapan bebas kaporit, tanaman air (hydrilla/daun ketapang), pakan alami (kutir/artemia), serta oksigen kemasan.',
        imageCaption: 'Peta pengelolaan 6M untuk studio pembenihan ikan hias skala pelajar',
      },
      {
        heading: '3. Pemeliharaan Induk, Pemijahan, Burayak & K3',
        visualKey: 'produksi_k3',
        body:
          'Tahapan pembenihan ikan hias berjalan halus dan penuh ketelitian:\n1. Pemeliharaan Indukan: Pisahkan ruang jantan dan betina (terutama cupang), beri pakan bernutrisi tinggi (cacing beku/pelet protein) dan jaga suhu/pH air stabil (air tawar ideal pH 6,5–7,5).\n2. Pemijahan: Pertemukan indukan siap pijah di wadah tenang bertanaman air atau daun ketapang. Pada guppy (melahirkan/ovovivipar), gunakan breeding box agar induk tidak memakan anaknya; pada cupang (bertelur/ovipar), angkat betina setelah telur diletakkan di sarang busa!\n3. Penetasan Telur & Perawatan Burayak: Telur cupang menetas ±24–48 jam. Setelah 3–4 hari (kuning telur habis), beri pakan super halus (infusoria/artemia/kutu air saring) secukupnya agar air tidak membusuk.\n4. Penyortiran (Grading) & Pembesaran: Pisahkan benih berdasarkan ukuran, kelincahan, dan keindahan warna/ekor untuk menaikkan harga jual.\n\nDisiplin K3 akuarium: berhati-hati mengangkat akuarium kaca agar tidak retak/melukai tangan, jauhkan kabel lampu/aerator dari permukaan air, lap tumpahan air agar lantai tidak licin, dan cuci tangan bersih seusai perawatan.',
        imageCaption: 'Alur pembenihan ikan hias dari induk, pemijahan, penetasan, hingga pengemasan',
      },
      {
        heading: '4. Perhitungan Biaya & Break Even Point (BEP)',
        visualKey: 'hpp',
        body:
          'Catat Biaya Tetap (penyusutan akuarium kaca/bak, aerator, lampu LED, serok halus, & rak pajang) serta Biaya Variabel (pakan burayak/artemia, pelet induk, daun ketapang/obat antijamur, plastik oksigen, dan karet gelang). Gunakan rumus BEP:\nBEP (unit) = Biaya Tetap ÷ (Harga Jual per paket/ekor − Biaya Variabel per paket/ekor)',
        imageCaption: 'Simulasi interaktif HPP dan BEP pembenihan ikan hias per paket/pasang',
      },
      {
        heading: '5. Strategi Promosi Visual & Laporan Kegiatan Usaha',
        visualKey: 'pemasaran',
        body:
          'Ikan hias dijual dengan keindahan visual! Ambil video pendek atau foto jernih berlatar polos agar warna cerah dan lekuk ekor ikan menonjol. Pajang di akuarium kaca jernih saat pameran sekolah, tawarkan paket pemula ("1 pasang guppy + tanaman air + pakan mini"), dan berikan panduan perawatan singkat.\n\nAkhiri siklus dengan Laporan Kegiatan Usaha lengkap: catatan tanggal pemijahan, jumlah burayak menetas, tingkat hidup (SR), bukti nota, perhitungan BEP, serta evaluasi kualitas warna.',
        imageCaption: 'Strategi promosi visual penghobi, evaluasi SR, dan ceklis laporan usaha',
      },
    ],
    keyConcepts: [
      { term: 'Burayak', definition: 'Anak ikan hias yang baru menetas/lahir dan berukuran sangat kecil sehingga membutuhkan pakan mikro halus.' },
      { term: 'Ovipar vs Ovovivipar', definition: 'Ovipar bertelur di luar tubuh (cupang, koi); ovovivipar menetaskan telur di dalam tubuh hingga lahir anak (guppy, molly).' },
      { term: 'Artemia / Kutu Air', definition: 'Pakan alami berukuran renik yang kaya protein tinggi untuk mempercepat pertumbuhan burayak.' },
      { term: 'Salinitas', definition: 'Kadar garam terlarut di dalam air—kunci mutlak pada pembenihan ikan hias air laut seperti clownfish.' },
      { term: 'Grading Warna', definition: 'Pengelompokan ikan hias berdasarkan kecerahan warna, bentuk ekor, dan ukuran untuk menentukan kelas harga.' },
      { term: 'BEP Unit', definition: 'Jumlah paket/ekor terjual untuk balik modal: Biaya Tetap ÷ (Harga Jual − Biaya Variabel).' },
    ],
    swotData: {
      strength: [
        'Nilai estetika tinggi menghasilkan harga jual per ekor/pasang jauh lebih tinggi dari ikan biasa.',
        'Tidak memerlukan lahan luas; cukup rak akuarium kaca atau bak plastik tertata rapi.',
      ],
      weakness: [
        'Burayak sangat rentan mati bila air kotor, terlalu dingin, atau pakan berlebih.',
        'Kualitas warna dipengaruhi genetik indukan sehingga pemilihan induk harus jeli.',
      ],
      opportunity: [
        'Komunitas pecinta ikan hias & aquascape berkembang pesat di kalangan pelajar dan keluarga.',
        'Peluang menjual paket lengkap (ikan + tanaman air + pakan mini).',
      ],
      threat: [
        'Penyakit white spot (bintik putih) atau jamur ekor akibat perubahan suhu ekstrem.',
        'Pemadaman listrik yang menghentikan aerasi akuarium padat.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: perawat induk, pengelola penetasan/burayak, penyortir warna, kontrol air/K3, dan pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp550.000 untuk memproduksi 25 paket (pasang) ikan hias guppy/cupang pilihan.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Indukan unggulan, air endapan bersih, pakan artemia/kutir, pelet halus, tanaman air, plastik oksigen, & daun ketapang.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Akuarium kaca/wadah soliter, aerator & batu udara, breeding box, serok halus, pipet pakan, dan tes pH.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Rawat induk → pemijahan → penetasan/pisah burayak → pakan halus & ganti air rutin → grading → kemas oksigen.' },
      { key: 'Market', label: 'Pasar', detail: 'Penghobi ikan hias lokal, pelajar, pemilik akuarium/aquascape rumah, serta toko ikan hias sekitar.' },
    ],
    productionSteps: [
      { step: 1, title: 'Persiapan Akuarium & Air Endapan', detail: 'Cuci bersih akuarium tanpa sabun, isi air yang sudah diendapkan ≥ 24 jam, tambahkan aerasi lembut dan tanaman air.', k3Note: 'Pegang kedua sisi kaca akuarium dengan mantap dan jauhkan kabel listrik dari air.' },
      { step: 2, title: 'Pemeliharaan & Seleksi Induk', detail: 'Beri pakan bergizi 2× sehari agar induk sehat, warna cerah, dan siap memijah.', k3Note: 'Segera keringkan tumpahan air di lantai sekitar rak agar tidak terpeleset.' },
      { step: 3, title: 'Pemijahan & Penetasan Telur', detail: 'Pasang breeding box (guppy) atau media sarang busa (cupang); pisahkan induk agar telur/burayak tidak dimakan.', k3Note: 'Cuci tangan dengan sabun setelah menyentuh air akuarium.' },
      { step: 4, title: 'Perawatan Burayak & Grading', detail: 'Berikan infusoria/artemia secukupnya, sedot sisa pakan dengan selang kecil (siphon), lalu sortir ukuran & warna.', k3Note: 'Hindari memakai obat ikan tanpa takaran jelas.' },
      { step: 5, title: 'Pengemasan Beroksigen', detail: 'Puasakan ikan sebentar agar air tetap jernih, kemas dalam plastik bersih berisi air + oksigen, ikat kencang.', k3Note: 'Letakkan kantong ikan di kotak teduh terhindar dari panas matahari langsung.' },
    ],
    hppData: {
      unitLabel: 'pasang ikan hias',
      batchSize: 25,
      fixedCost: 225000,
      variableCostPerUnit: 13000,
      marginPerUnit: 12000,
      breakdown: [
        { item: 'Penyusutan akuarium, aerator, lampu & rak', amount: 175000, category: 'Tetap' },
        { item: 'Breeding box, serok halus & alat tes pH', amount: 50000, category: 'Tetap' },
        { item: 'Porsi induk unggul & pakan bernutrisi', amount: 150000, category: 'Variabel' },
        { item: 'Pakan burayak (artemia/kutir) & ketapang', amount: 100000, category: 'Variabel' },
        { item: 'Plastik ganda, oksigen & karet kemasan', amount: 75000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Pojok akuarium mini saat bazar sekolah untuk memikat pembeli lewat gerakan dan warna ikan.',
        'Foto & video pendek jernih (cahaya terang, latar bersih) ke komunitas penghobi lokal.',
        'Paket pemula: 1 pasang ikan hias + tanaman air kecil + pakan mini + kartu rawat.',
        'Titip jual/kerja sama dengan toko ikan hias atau penjual perlengkapan akuarium sekitar.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah pasangan terjual melewati BEP', target: '≥ 20 dari 25 pasang terjual (melampaui BEP 10 pasang).' },
        { aspect: 'Teknis', indicator: 'Survival Rate (SR) burayak & kecerahan warna', target: 'SR ≥ 75% dan ikan aktif tanpa jamur/bintik putih.' },
        { aspect: 'Keuangan', indicator: 'Keseimbangan kas & akurasi BEP', target: 'Laporan kas lengkap dengan nota dan margin tercapai.' },
      ],
    },
    reportChecklist: [
      'Bab I Pendahuluan (Potensi ikan hias air tawar/laut dan jenis pilihan)',
      'Bab II Perencanaan Usaha (SWOT, 6M, desain wadah, dan profil pasar penghobi)',
      'Bab III Proses Pembenihan (Pemeliharaan induk, pemijahan, log pH, burayak, grading & K3)',
      'Bab IV Analisis Keuangan (Fixed Cost, Variable Cost, HPP, BEP pasang & rupiah, Laba/Rugi)',
      'Bab V Promosi, Evaluasi & Lampiran (Foto warna ikan, rekap SR, nota & testimoni)',
    ],
    workedExample:
      'Studi Kasus Kelompok Aqua XI-5 — "Pembenihan Guppy Hias Warna Pilihan (Per Pasang)":\n• Target panen: 25 pasang ikan hias siap jual.\n• Biaya Tetap (FC) = Rp225.000.\n• Biaya Variabel per pasang (VC) = Rp13.000 (total VC = Rp325.000).\n• HPP per pasang = (Rp225.000 + Rp325.000) ÷ 25 = Rp22.000.\n• Harga Jual (P) ditetapkan Rp36.000/pasang.\n• BEP Unit = FC ÷ (P − VC) = Rp225.000 ÷ (Rp36.000 − Rp13.000) = Rp225.000 ÷ Rp23.000 = 9,78 → minimal 10 pasang terjual!\n• Proyeksi laba bila seluruh 25 pasang terjual = (25 × Rp36.000) − Rp550.000 = Rp350.000.',
    reflectionQuestions: [
      'Apa perbedaan utama teknik pemijahan guppy (ovovivipar) dengan cupang (ovipar)?',
      'Mengapa pembenihan ikan hias air laut memerlukan pemantauan salinitas yang jauh lebih ketat dibanding air tawar?',
      'Hitung BEP unit jika Biaya Tetap = Rp240.000, Biaya Variabel = Rp12.000/pasang, dan Harga Jual = Rp32.000/pasang!',
    ],
    practiceTask:
      'Pilih 1 ikan hias favoritmu, susun rencana pembenihan dari seleksi induk hingga pengemasan beroksigen lengkap dengan analisis SWOT dan perhitungan BEP untuk 20 pasang.',
  },

  // =========================================================================
  // 4. PENGOLAHAN — Makanan Khas Internasional (Kelas XI Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-xi-genap-buku-pengolahan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 16,
    chapterLabel: 'Buku 4 · Pengolahan XI (Genap)',
    title: 'Wirausaha Kuliner Makanan Khas Internasional dari Bahan Lokal',
    bookField: 'Pengolahan',
    bookGrade: 'XI',
    bookTheme: 'Makanan Khas Internasional',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Mengolah bahan nabati dan hewani menjadi hidangan mancanegara (bento, kebab, pasta, kimbab) lengkap dengan pengemasan, SWOT, BEP, dan laporan usaha.',
    coverKey: 'pengolahan_xi_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XI',
    learningObjectives: [
      'Mengenal ragam makanan khas internasional populer yang mengombinasikan bahan pangan nabati dan hewani.',
      'Menyesuaikan resep mancanegara menggunakan bahan lokal segar yang halal dan mudah dijangkau (localization).',
      'Menyusun perencanaan usaha kuliner internasional melalui analisis SWOT, 6M, dan prinsip kehigienisan.',
      'Menerapkan teknik pengolahan, K3 dapur, pengemasan rapi siap santap, serta perhitungan BEP.',
      'Merancang strategi pemasaran menarik dan menyusun laporan kegiatan usaha kuliner.',
    ],
    summary:
      'Chicken Katsu Bento & Onigiri dari Jepang, Spaghetti/Penne Bolognese dari Italia, Kebab Wrap dari Timur Tengah, hingga Kimbab dari Korea—semuanya adalah makanan khas internasional yang kini sangat akrab di lidah pelajar Indonesia! Menariknya, kamu tidak harus mengimpor bahan mahal: dengan kreativitas memilih bahan nabati dan hewani lokal segar (ayam, telur, sayuran, tomat, beras), kamu bisa menghadirkan hidangan mancanegara lezat, halal, higienis, dan menguntungkan.',
    sections: [
      {
        heading: '1. Ragam Hidangan Internasional & Analisis SWOT',
        visualKey: 'wirausaha',
        body:
          'Makanan khas internasional selalu memadukan kekayaan bahan nabati (gandum/pasta/nasi, tomat, selada, wortel, timun, rempah basil/oregano/bawang) dengan sumber protein hewani (ayam, daging sapi, ikan, telur, keju).\n\nContoh pilihan usaha yang digemari siswa SMA dan mudah diolah:\n• Jepang: Chicken Katsu Bento, Onigiri, atau Tamagoyaki Roll.\n• Italia: Penne/Spaghetti Bolognese atau Bruschetta Lokal.\n• Timur Tengah: Kebab Ayam/Sapi Wrap (kulit tortilla, sayur segar, saus yoghurts/mayones).\n• Korea: Kimbab Sayur-Telur atau Tteokbokki Saus Ramah Lidah.\n\nLakukan penyesuaian bahan lokal & kehalalan (misal memastikan saus kecap asin/kaldu bersertifikat halal), lalu petakan analisis SWOT sebelum memulai belanja bahan!',
        highlights: [
          'Jepang: Chicken Katsu Bento & Onigiri',
          'Italia: Pasta Saus Tomat & Basil Segar',
          'Timur Tengah: Kebab Wrap Sayur & Ayam',
          'Bahan Nabati + Hewani Lokal & Halal',
          'Kemasan Takeaway Modern & Higienis',
        ],
        imageCaption: 'Inovasi wirausaha kuliner mancanegara dengan bahan lokal segar dan halal',
      },
      {
        heading: '2. Perencanaan Usaha & Pengelolaan 6M',
        visualKey: '6m',
        body:
          'Pada menu internasional, porsi gramasi dan keseimbangan saus menentukan kepuasan pelanggan. Susun peta 6M dengan resep terstandar (berapa gram daging ayam, berapa lembar selada, berapa ml saus per kotak) agar rasa dan biaya per porsi terkendali akurat sejak awal.',
        imageCaption: 'Peta pengelolaan 6M untuk produksi makanan khas internasional (Kebab Wrap / Bento)',
      },
      {
        heading: '3. Teknik Pengolahan, Pengemasan & K3 Dapur',
        visualKey: 'produksi_k3',
        body:
          'Hidangan internasional mengutamakan tampilan warna yang menggugah selera (color plating) sekaligus suhu penyajian yang pas!\n• Teknik Pengolahan: Gunakan teknik yang sesuai—seperti pan-searing/grilling (kebab), deep frying terkendali (chicken katsu), perebusan al dente (pasta), dan penggulingan rapi (onigiri/kimbab).\n• Pengemasan Higienis & Menarik: Pisahkan saus/mayones dalam sachet atau cup kecil bersegel agar kulit tortilla atau lapisan crispy tidak melempem! Gunakan lunch box kraft food-grade dengan alat makan bersih dan label menu/tanggal produksi.\n• Disiplin K3 & Sanitasi: Pakai celemek, penutup kepala, dan sarung tangan food-grade; pisahkan talenan daging mentah dari sayur segar; hati-hati cipratan minyak/panci panas; dan matikan gas setelah memasak.',
        imageCaption: 'Tahapan pengolahan makanan khas internasional, pengemasan rapi, dan K3 dapur',
      },
      {
        heading: '4. Perhitungan Biaya & Break Even Point (BEP)',
        visualKey: 'hpp',
        body:
          'Dalam usaha kuliner internasional, bahan pendukung seperti saus khusus, keju, tortilla, atau kotak bento bersekat sering menyumbang porsi besar di Biaya Variabel. Karena itu, hitung teliti Biaya Tetap (penyusutan wajan/pan, pisau, talenan, banner menu) serta Biaya Variabel per porsi, lalu tentukan BEP dengan rumus:\nBEP (unit) = Biaya Tetap ÷ (Harga Jual per porsi − Biaya Variabel per porsi)',
        imageCaption: 'Simulasi interaktif HPP dan BEP per porsi hidangan khas internasional',
      },
      {
        heading: '5. Pemasaran Modern & Laporan Kegiatan Usaha',
        visualKey: 'pemasaran',
        body:
          'Daya tarik makanan internasional sangat kuat di kalangan pelajar dan guru—terutama saat makan siang atau bazar! Ambil foto menu dengan potongan isi yang terlihat jelas (cross-section), buka sistem pre-order H-1 agar semua porsi habis segar, dan berikan pilihan paket combo hemat bersama minuman dingin.\n\nLengkapi siklus dengan Laporan Kegiatan Usaha kuliner memuat resep terstandar, daftar biaya & nota belanja, hitungan BEP riil, rekap testimoni pembeli, serta evaluasi pengembangan menu.',
        imageCaption: 'Strategi promosi visual makanan internasional, evaluasi mutu, dan ceklis laporan',
      },
    ],
    keyConcepts: [
      { term: 'Makanan Internasional', definition: 'Hidangan khas mancanegara yang dikenal luas lintas negara seperti bento, kebab, pasta, dan kimbab.' },
      { term: 'Lokalisasi Resep', definition: 'Menyesuaikan bahan baku dan bumbu hidangan luar negeri menggunakan bahan lokal segar, halal, dan terjangkau.' },
      { term: 'Al Dente', definition: 'Tingkat kematangan pasta yang pas: matang merata tetapi tetap terasa kenyal saat digigit.' },
      { term: 'Color Plating', definition: 'Penataan paduan warna lauk, nasi/roti, dan sayuran segar agar makanan terlihat lebih menggugah selera.' },
      { term: 'BEP Unit', definition: 'Jumlah porsi terjual untuk balik modal: Biaya Tetap ÷ (Harga Jual − Biaya Variabel).' },
      { term: 'Food-Grade Takeaway', definition: 'Kemasan kotak/kertas aman pangan yang tahan minyak/panas serta menjaga kebersihan selama pengiriman.' },
    ],
    swotData: {
      strength: [
        'Tampilan modern, porsi mengenyangkan, dan sangat diminati generasi muda.',
        'Bahan lokal (ayam, telur, sayur segar, rempah) mudah didapat dan bersertifikat halal.',
      ],
      weakness: [
        'Sayuran segar dan gorengan renyah mudah layu bila disimpan terlalu lama sebelum diantar.',
        'Membutuhkan waktu penataan (plating) rapi agar isi tampak menarik.',
      ],
      opportunity: [
        'Peluang besar untuk pre-order makan siang guru/siswa dan bazar festival budaya.',
        'Saus khas (wijen, tomat rempah, atau mayo) dapat dikreasikan sesuai selera lokal.',
      ],
      threat: [
        'Fluktuasi harga daging ayam, keju, atau sayuran segar.',
        'Banyaknya penjual jajanan kekinian serupa di lingkungan sekitar.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: persiapan bahan & cuci, juru masak & saus, plating & kemasan, pengawas K3, dan pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp630.000 untuk memproduksi 30 porsi Chicken Katsu Bento / Kebab Wrap.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Dada ayam segar, telur, tepung roti, beras/tortilla, selada, tomat, timun, saus, lunch box kraft, dan cup saus.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Kompor, wajan/grill pan, rice cooker, talenan terpisah, pisau tajam, capit, serta celemek & sarung tangan.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Siapkan & marinasi ayam → masak matang keemasan → potong sayur segar → plating rapi → pisah saus & segel box.' },
      { key: 'Market', label: 'Pasar', detail: 'Pelajar SMA, guru, staf sekolah, panitia acara, dan keluarga via sistem pre-order.' },
    ],
    productionSteps: [
      { step: 1, title: 'Persiapan Bahan Nabati & Hewani', detail: 'Cuci bersih sayuran segar di wadah khusus; iris dan marinasi ayam di talenan terpisah.', k3Note: 'Cegah kontaminasi silang dengan memisahkan alat mentah dan matang.' },
      { step: 2, title: 'Proses Pengolahan Utama', detail: 'Goreng chicken katsu hingga cokelat keemasan (atau panggang ayam kebab) sampai bagian dalam matang sempurna.', k3Note: 'Hati-hati cipratan minyak panas; pakai celemek dan capit panjang.' },
      { step: 3, title: 'Penyiapan Saus & Sayur Pendamping', detail: 'Tiriskan ayam hingga bebas minyak berlebih, siapkan salad/sayuran renyah, dan kemas saus dalam cup kecil tertutup.', k3Note: 'Matikan kompor dan periksa katup gas sesudah memasak.' },
      { step: 4, title: 'Color Plating & Pengemasan Higienis', detail: 'Tata rapi nasi/tortilla, irisan katsu, dan sayuran di kotak kraft food-grade sehingga tampak menarik saat dibuka.', k3Note: 'Wajib kenakan sarung tangan plastik food-grade selama menata makanan.' },
      { step: 5, title: 'Labeling & Distribusi Cepat', detail: 'Tempel stiker nama menu, jaminan halal bahan, dan jam produksi lalu antarkan segera dalam keadaan hangat segar.', k3Note: 'Jaga kebersihan boks pengantaran agar bebas debu dan tekanan.' },
    ],
    hppData: {
      unitLabel: 'porsi kotak',
      batchSize: 30,
      fixedCost: 150000,
      variableCostPerUnit: 16000,
      marginPerUnit: 9000,
      breakdown: [
        { item: 'Penyusutan wajan/pan, pisau & rice cooker', amount: 110000, category: 'Tetap' },
        { item: 'Cetak menu display & stiker promo pre-order', amount: 40000, category: 'Tetap' },
        { item: 'Dada ayam segar, telur & tepung panir (30 porsi)', amount: 225000, category: 'Variabel' },
        { item: 'Beras/tortilla, sayur segar & saus pelengkap', amount: 150000, category: 'Variabel' },
        { item: 'Minyak goreng & gas elpiji proporsional', amount: 30000, category: 'Variabel' },
        { item: 'Lunch box kraft, cup saus & sendok kayu/bersih', amount: 75000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Pre-order makan siang (H-1) ke guru, staf TU, dan kelas-kelas dengan foto menu close-up.',
        'Stan festival kuliner internasional saat kegiatan bazar/pentas seni sekolah.',
        'Paket combo hemat bersama minuman dingin (lemon tea / infused water).',
        'Testimoni rasa jujur dari pembeli pertama untuk menarik pesanan gelombang kedua.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah porsi terjual melewati BEP', target: '≥ 27 dari 30 porsi terjual (melampaui BEP 17 porsi).' },
        { aspect: 'Teknis', indicator: 'Kerenyahan katsu, kesegaran sayur & kerapian box', target: 'Saus tidak tumpah, sayuran tetap renyah, kematangan ayam merata.' },
        { aspect: 'Keuangan', indicator: 'Keseimbangan kas & akurasi BEP', target: 'Nota lengkap, selisih kas 0%, dan laba sesuai target.' },
      ],
    },
    reportChecklist: [
      'Bab I Pendahuluan (Latar belakang tren kuliner internasional & alasan pilihan menu)',
      'Bab II Perencanaan Usaha (SWOT, 6M, resep terstandar & penyesuaian bahan lokal halal)',
      'Bab III Pengolahan & Kemasan (Tahapan masak, color plating, K3 dapur, dan desain kemasan)',
      'Bab IV Analisis Keuangan (Fixed Cost, Variable Cost, HPP, BEP porsi & rupiah, Laba/Rugi)',
      'Bab V Promosi, Evaluasi & Lampiran (Foto produk, nota belanja, dan masukan pembeli)',
    ],
    workedExample:
      'Studi Kasus Kelompok Global Kitchen XI-4 — "Chicken Katsu Bento Lokal Halal":\n• Target produksi: 30 porsi kotak.\n• Biaya Tetap (FC) = Rp150.000.\n• Biaya Variabel per porsi (VC) = Rp16.000 (total VC = Rp480.000).\n• HPP per porsi = (Rp150.000 + Rp480.000) ÷ 30 = Rp21.000.\n• Harga Jual (P) ditetapkan Rp25.000/porsi.\n• BEP Unit = FC ÷ (P − VC) = Rp150.000 ÷ (Rp25.000 − Rp16.000) = Rp150.000 ÷ Rp9.000 = 16,67 → minimal 17 porsi terjual!\n• Proyeksi laba bila seluruh 30 porsi terjual = (30 × Rp25.000) − Rp630.000 = Rp120.000.\n• Tip: Coba naikkan harga menjadi Rp28.000/porsi (dengan tambahan topping/sayur menarik) pada simulasi di atas untuk melihat lonjakan laba!',
    reflectionQuestions: [
      'Mengapa saus dan bahan basah sebaiknya dipisahkan dalam cup kecil saat mengemas makanan khas internasional?',
      'Bagaimana cara menerapkan lokalisasi resep pada makanan internasional tanpa menghilangkan ciri khas rasanya?',
      'Hitung BEP unit jika Biaya Tetap = Rp150.000, Biaya Variabel = Rp16.000/porsi, dan Harga Jual = Rp26.000/porsi!',
    ],
    practiceTask:
      'Pilih 1 hidangan khas internasional, rancang versi bahan lokal & halalnya untuk 12 porsi, gambar sketsa tata letak kemasan (color plating), susun SWOT, serta hitung BEP unitnya.',
  },
];
