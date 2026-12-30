import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi
 * Mata Pelajaran: Prakarya dan Kewirausahaan (PKWU)
 * Kelas X · Fase E · Semester Ganjil · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas satu bidang lengkap dengan 5 alur inti kewirausahaan:
 * 1. Karakteristik Wirausahawan
 * 2. Perencanaan Usaha & Analisis 6M
 * 3. Sistem Produksi dan K3
 * 4. Perhitungan Biaya Produksi (HPP, Harga Jual, Proyeksi Laba)
 * 5. Pemasaran Langsung (Direct Selling) dan Evaluasi Usaha
 */
export const PKWU_KELAS_X_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. KERAJINAN — Inspirasi Budaya Lokal Nonbenda
  // =========================================================================
  {
    id: 'ba-pkwu-x-ganjil-buku-kerajinan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 1,
    chapterLabel: 'Buku 1 · Kerajinan (Ganjil)',
    title: 'Karya Bernilai dari Inspirasi Budaya Lokal Nonbenda',
    bookField: 'Kerajinan',
    bookTheme: 'Inspirasi Budaya Lokal Nonbenda',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengubah pantun, cerita rakyat, tarian tradisional, dan simbol adat Lampung menjadi produk kerajinan kreatif yang siap dijual.',
    coverKey: 'kerajinan',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas X',
    learningObjectives: [
      'Menumbuhkan karakter wirausahawan yang percaya diri, disiplin, berani mengambil risiko terukur, berjiwa pemimpin, dan kreatif.',
      'Menggali ide usaha kerajinan dari budaya lokal nonbenda (pantun, cerita rakyat, tarian, simbol upacara adat) serta menganalisis kebutuhan 6M.',
      'Merancang alur produksi kerajinan dari persiapan bahan hingga pengemasan dengan menerapkan keselamatan dan kesehatan kerja (K3).',
      'Menghitung Harga Pokok Produksi (HPP), menentukan harga jual wajar, titik impas (BEP), dan proyeksi laba secara cermat.',
      'Menerapkan strategi pemasaran langsung (direct selling) dan mengevaluasi hasil usaha dari aspek pasar, teknis, dan keuangan.',
    ],
    summary:
      'Pernahkah kamu melihat hiasan dinding bermotif tapis Lampung, pembatas buku bergambar tokoh cerita rakyat, atau gantungan kunci berukir aksara dan kutipan pantun? Semua itu lahir dari kekayaan budaya lokal nonbenda—warisan tak berwujud yang hidup di tengah masyarakat kita. Melalui buku ini, kamu akan belajar bagaimana rasa cinta pada budaya Way Kanan dan Nusantara dapat berkembang menjadi produk kerajinan indah sekaligus peluang usaha pertamamu.',
    sections: [
      {
        heading: '1. Karakteristik Wirausahawan Kerajinan Budaya',
        visualKey: 'wirausaha',
        body:
          'Seorang perajin muda yang sukses bukan hanya terampil membuat karya dengan tangan, tetapi juga memiliki pola pikir seorang wirausahawan. Budaya lokal nonbenda—seperti syair pantun, filosofi tari Sigeh Penguten, legenda Way Kanan, hingga makna simbol siger pada upacara adat—menyimpan cerita kuat yang membuat setiap produk terasa unik dan penuh kebanggaan.\n\nLima sikap dasar wirausahawan yang wajib kamu latih dalam berkarya:\n• Percaya Diri: Yakin bahwa karya terinspirasi budaya daerahmu punya nilai seni tinggi dan layak bersaing di pasar modern.\n• Berorientasi pada Tugas dan Hasil: Menyelesaikan sketsa, anyaman, jahitan, dan kemasan tepat waktu dengan standar kerapian yang konsisten.\n• Berani Mengambil Risiko Terukur: Berani mencoba perpaduan motif tradisional dengan warna kekinian setelah menguji selera calon pembeli.\n• Berjiwa Kepemimpinan: Mampu membagi tugas adil di dalam kelompok produksi, saling membantu, dan bertanggung jawab atas keputusan bersama.\n• Berpikir Kreatif dan Inovatif: Tidak sekadar meniru hiasan lama, tetapi mengolah filosofi adat menjadi benda fungsional masa kini seperti tas kanvas lukis, bingkai anyaman bambu, atau penanda buku sulam.',
        highlights: [
          'Percaya Diri & Bangga Budaya Lokal',
          'Disiplin pada Kualitas & Tenggat',
          'Berani Mencoba Inovasi Terukur',
          'Kepemimpinan & Kerja Tim Kompak',
          'Kreatif Mengubah Cerita Jadi Karya',
        ],
        imageCaption: 'Skema 5 sikap utama wirausahawan kerajinan budaya lokal',
      },
      {
        heading: '2. Perencanaan Usaha & Analisis Sumber Daya 6M',
        visualKey: '6m',
        body:
          'Sebelum mulai memotong bambu atau merancang motif bordir, wirausahawan yang cerdas menyusun perencanaan usaha. Mulailah dari riset kecil di lingkungan sekitar: budaya nonbenda apa yang paling dikenal masyarakat Way Kanan dan Lampung? Misalnya, motif geometris tapis, kisah rakyat lokal, gerakan gemulai tari tradisional, atau kutipan pantun penyemangat belajar.\n\nSetelah menemukan satu ide terbaik—contohnya "Hiasan Dinding Anyaman Bambu & Kutipan Pantun Lampung" atau "Gantungan Kunci Kayu Siluet Siger"—kita perlu memeriksa kesiapan sumber daya usaha melalui rumus 6M: Man (sumber daya manusia), Money (modal uang), Material (bahan baku), Machine (peralatan), Method (cara kerja), dan Market (sasaran pembeli). Bila keenam unsur ini terukur sejak awal, risiko kehabisan bahan atau salah sasaran pembeli bisa ditekan drastis.',
        imageCaption: 'Pemetaan 6M untuk memastikan kesiapan usaha kerajinan sebelum produksi',
      },
      {
        heading: '3. Sistem Produksi dan Keselamatan Kerja (K3)',
        visualKey: 'produksi_k3',
        body:
          'Sistem produksi kerajinan berjalan bertahap dari ide hingga barang siap diserahkan kepada pembeli. Di setiap tahapan, disiplin Keselamatan dan Kesehatan Kerja (K3) tidak boleh diabaikan karena kita sering menggunakan benda tajam (gunting, cutter, gergaji kecil), lem beraroma tajam, jarum sulam, hingga cat akrilik.\n\nAturan K3 praktis di bengkel/kelas kerajinan:\n• Gunakan sarung tangan kain atau pelindung jari saat membelah bambu atau mengamplas kayu.\n• Pastikan ruangan memiliki sirkulasi udara terbuka ketika memakai lem kuning, pernis, atau cat semprot.\n• Kenakan masker agar serbuk kayu dan uap cat tidak terhirup.\n• Rapikan kabel, gunting, dan sisa kawat segera setelah selesai bekerja agar tidak melukai teman sekelompok.\n• Sediakan kotak P3K sederhana (plester, antiseptik) di dekat meja kerja kelompok.',
        imageCaption: 'Alur produksi kerajinan bertahap disertai panduan K3 di setiap langkah',
      },
      {
        heading: '4. Perhitungan Biaya Produksi (HPP, Harga Jual & Laba)',
        visualKey: 'hpp',
        body:
          'Karya seindah apa pun bisa membuat kelompokmu merugi jika harga jualnya hanya ditebak-tebak. Karena itu, kita harus menghitung Harga Pokok Produksi (HPP)—seluruh biaya yang dikeluarkan untuk menghasilkan satu buah produk.\n\nDua kelompok biaya yang wajib dicatat:\n• Biaya Tetap (Fixed Cost): Biaya yang nilainya tidak berubah walau jumlah produk naik atau turun dalam satu siklus produksi (misalnya sewa alat/gunting bersama, kuas, cetakan pola, dan ongkos promosi cetak poster).\n• Biaya Variabel (Variable Cost): Biaya bahan yang bertambah seiring jumlah produk yang dibuat (misalnya bilah bambu, benang sulam, kain tapis mini, lem, cat akrilik, kotak kemasan kraft, dan label cerita filosofi).\n\nRumus utama:\nHPP per unit = (Total Biaya Tetap + Total Biaya Variabel) ÷ Jumlah Produk\nHarga Jual = HPP per unit + Margin Laba yang Diharapkan\n\nCoba geser simulasi di bawah ini untuk melihat bagaimana jumlah produksi dan margin memengaruhi HPP serta keuntungan kelompokmu!',
        imageCaption: 'Simulasi interaktif biaya produksi, HPP, dan proyeksi laba kerajinan',
      },
      {
        heading: '5. Pemasaran Langsung (Direct Selling) & Evaluasi Usaha',
        visualKey: 'pemasaran',
        body:
          'Untuk produk perdana kelas X, strategi paling ampuh adalah pemasaran langsung (direct selling)—bertemu dan menawarkan produk secara langsung kepada calon pembeli. Saat menjual kerajinan budaya nonbenda, jangan hanya menyebut harga! Ceritakan kisah singkat di balik motif tapis, pantun, atau tari yang menginspirasi produk tersebut. Nilai cerita (storytelling) membuat pembeli menghargai karyamu dan bersedia membeli sebagai hadiah atau suvenir.\n\nSaluran direct selling yang mudah diterapkan siswa:\n• Membuka stan kreatif saat bazar sekolah, pameran P5, atau pentas seni.\n• Menawarkan sistem pre-order kepada guru, orang tua, dan alumni yang membutuhkan cinderamata khas daerah.\n• Menyertakan kartu kecil bertuliskan makna budaya produk serta akun kontak pesanan.\n\nSetelah penjualan selesai, lakukan evaluasi jujur dari tiga sisi: Pasar (apakah produk laku sesuai target dan warna mana paling disukai?), Teknis (adakah bagian anyaman/lem yang lepas atau kemasan yang penyok?), dan Keuangan (apakah laba bersih sesuai perhitungan awal?).',
        imageCaption: 'Strategi pemasaran langsung dan matriks evaluasi 3 aspek usaha',
      },
    ],
    keyConcepts: [
      {
        term: 'Budaya Lokal Nonbenda',
        definition: 'Warisan budaya tak berwujud seperti pantun, cerita rakyat, tarian tradisional, upacara adat, dan nilai filosofis daerah.',
      },
      {
        term: 'Analisis 6M',
        definition: 'Kerangka pemeriksaan sumber daya usaha yang mencakup Man, Money, Material, Machine, Method, dan Market.',
      },
      {
        term: 'Keselamatan & Kesehatan Kerja (K3)',
        definition: 'Prosedur perlindungan diri dan kebersihan ruang kerja agar proses produksi bebas cedera dan ramah kesehatan.',
      },
      {
        term: 'HPP (Harga Pokok Produksi)',
        definition: 'Total biaya produksi (tetap + variabel) dibagi jumlah unit yang berhasil dibuat dalam satu kali produksi.',
      },
      {
        term: 'Direct Selling',
        definition: 'Penjualan langsung tatap muka kepada konsumen akhir tanpa perantara distributor panjang.',
      },
      {
        term: 'BEP (Titik Impas)',
        definition: 'Kondisi ketika total pendapatan sama persis dengan total modal sehingga usaha tidak untung maupun rugi.',
      },
    ],
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 4–5 siswa dengan peran desainer motif, penganyam/perakit, quality control, bendahara, dan pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal patungan kelompok Rp300.000–Rp400.000 untuk satu batch produksi 25 unit hiasan dinding.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Bilah bambu lokal, kain motif tapis/batik sisa, benang sulam emas, lem kayu, cat akrilik, kertas label, dan tali goni.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Cutter, gunting kain, amplas halus, kuas lukis, lem tembak, penggaris baja, serta alat pelindung diri (masker & sarung tangan).' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Riset budaya → sketsa pola → pemotongan & penganyaman → penempelan aksen & kaligrafi pantun → finishing → pengemasan.' },
      { key: 'Market', label: 'Pasar', detail: 'Warga sekolah (guru, siswa), orang tua, serta pembeli suvenir daerah saat kegiatan pameran atau kunjungan tamu.' },
    ],
    productionSteps: [
      { step: 1, title: 'Riset & Sketsa Motif', detail: 'Pilih satu cerita rakyat, pantun, atau simbol adat lokal lalu tuangkan ke dalam sketsa desain ukuran nyata.', k3Note: 'Pastikan pencahayaan meja terang agar mata tidak cepat lelah.' },
      { step: 2, title: 'Persiapan & Pemotongan Bahan', detail: 'Ukur dan potong bambu/kayu tipis, kain tapis, serta kertas kraft sesuai pola.', k3Note: 'Gunakan sarung tangan dan potong menjauhi tubuh.' },
      { step: 3, title: 'Perakitan & Hiasan Budaya', detail: 'Anyam bingkai bambu, tempel aksen benang/kain motif, lalu lukis kutipan pantun dengan rapi.', k3Note: 'Buka jendela ruang kerja saat memakai lem dan cat.' },
      { step: 4, title: 'Finishing & Pemeriksaan Mutu', detail: 'Oleskan pelapis bening (vernis air), rapikan sisa benang, dan pastikan gantungan kuat.', k3Note: 'Pakai masker saat mengamplas atau menyemprot pelapis.' },
      { step: 5, title: 'Pengemasan & Label Cerita', detail: 'Masukkan karya ke kotak/plastik rapi lengkap dengan kartu makna budaya dan kontak pemesanan.', k3Note: 'Kumpulkan kembali seluruh benda tajam ke wadah tertutup.' },
    ],
    hppData: {
      unitLabel: 'hiasan dinding',
      batchSize: 25,
      fixedCost: 100000,
      variableCostPerUnit: 12000,
      marginPerUnit: 9000,
      breakdown: [
        { item: 'Penyusutan alat potong, kuas & lem tembak', amount: 65000, category: 'Tetap' },
        { item: 'Cetak poster display & brosur cerita', amount: 35000, category: 'Tetap' },
        { item: 'Bilah bambu pilihan & tali goni (25 set)', amount: 100000, category: 'Variabel' },
        { item: 'Kain aksen motif tapis & benang emas', amount: 87500, category: 'Variabel' },
        { item: 'Cat akrilik, lem & vernis ramah lingkungan', amount: 50000, category: 'Variabel' },
        { item: 'Kemasan kraft & kartu filosofi budaya', amount: 62500, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Stan bazar sekolah & pameran P5 dengan demo singkat proses merakit.',
        'Pre-order ke guru, wali kelas, dan orang tua untuk kado atau dekorasi ruang tamu.',
        'Penawaran paket suvenir kegiatan resmi sekolah atau tamu kunjungan.',
        'Katalog foto asli sederhana disertai cerita singkat makna pantun/motif.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah unit terjual & respons pelanggan', target: '≥ 80% stok terjual saat pameran perdana dengan testimoni positif.' },
        { aspect: 'Teknis', indicator: 'Kerapian anyaman, daya rekat & keselamatan produk', target: 'Tidak ada lem lepas, sudut tajam teramplas halus, warna tidak luntur.' },
        { aspect: 'Keuangan', indicator: 'Laba bersih & ketepatan pencatatan kas', target: 'Selisih nota 0% dan laba sesuai proyeksi margin per unit.' },
      ],
    },
    workedExample:
      'Studi Kasus Kelompok Melati — "Bingkai Anyaman Bambu Pantun Lampung":\n• Target produksi: 25 buah.\n• Biaya tetap = Rp100.000 (alat bersama & materi promosi).\n• Biaya variabel = 25 × Rp12.000 = Rp300.000.\n• Total biaya produksi = Rp100.000 + Rp300.000 = Rp400.000.\n• HPP per buah = Rp400.000 ÷ 25 = Rp16.000.\n• Jika margin laba ditetapkan Rp9.000/buah, maka Harga Jual = Rp25.000/buah.\n• Titik Impas (BEP unit) = Rp400.000 ÷ Rp25.000 = 16 buah. Artinya, mulai penjualan ke-17 hingga ke-25 adalah keuntungan!\n• Proyeksi laba bila semua 25 buah terjual = (25 × Rp25.000) − Rp400.000 = Rp225.000.',
    reflectionQuestions: [
      'Budaya lokal nonbenda apa dari lingkungan Buay Bahuga atau Way Kanan yang paling menarik untuk kamu jadikan inspirasi produk kerajinan?',
      'Mengapa cerita atau makna filosofis pada kartu kemasan dapat meningkatkan minat beli konsumen?',
      'Sebutkan 2 risiko K3 terbesar saat membuat produk kerajinan pilihanmu beserta cara pencegahannya.',
    ],
    practiceTask:
      'Buat sketsa 1 produk kerajinan terinspirasi budaya lokal nonbenda (berikan keterangan bahan utama, makna budaya, serta rincian 6M singkat) di buku catatan atau lembar tugas kelompokmu.',
  },

  // =========================================================================
  // 2. REKAYASA — Teknologi Transportasi dan Logistik
  // =========================================================================
  {
    id: 'ba-pkwu-x-ganjil-buku-rekayasa',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 2,
    chapterLabel: 'Buku 2 · Rekayasa (Ganjil)',
    title: 'Merancang Teknologi Transportasi dan Logistik Sederhana',
    bookField: 'Rekayasa',
    bookTheme: 'Teknologi Transportasi dan Logistik',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Memecahkan masalah pemindahan barang atau orang di sekitar sekolah dan rumah melalui prototipe cerdas yang aman dan terjangkau.',
    coverKey: 'rekayasa',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas X',
    learningObjectives: [
      'Membangun sikap wirausahawan yang teliti, tahan uji, berani mengevaluasi kegagalan prototipe, dan berjiwa inovator.',
      'Mengidentifikasi masalah pemindahan barang/logistik di lingkungan sekitar serta merencanakan usaha dengan analisis 6M.',
      'Menyusun alur pembuatan prototipe/produk transportasi & logistik sederhana lengkap dengan penerapan K3 bengkel.',
      'Menghitung biaya material, HPP, harga jual, BEP, serta proyeksi laba produk rekayasa secara akurat.',
      'Merancang promosi langsung berbasis demonstrasi fungsi produk serta mengevaluasi aspek pasar, teknis, dan keuangan.',
    ],
    summary:
      'Pernah melihat petugas kantin kesulitan mengangkat dus air mineral? Atau warga membawa hasil panen jagung dan singkong melewati jalan sempit kebun? Di situlah rekayasa teknologi transportasi dan logistik hadir! Kamu tidak harus langsung membuat truk raksasa—sebuah troli dorong lipat, bidang miring beroda, rak pengangkut galon, atau prototipe katrol mini adalah solusi nyata yang meringankan beban kerja manusia dan bernilai ekonomi.',
    sections: [
      {
        heading: '1. Karakteristik Wirausahawan Rekayasa Teknologi',
        visualKey: 'wirausaha',
        body:
          'Dalam dunia rekayasa, tidak semua rancangan langsung sempurna pada percobaan pertama. Kadang roda sedikit oleng, rangka kurang kaku, atau sambungan baut perlu diperkuat. Di sinilah karakter wirausahawan teruji!\n\nLima karakter penting perancang teknologi muda:\n• Percaya Diri: Berani mempresentasikan ide dan hasil uji coba prototipe di depan pengguna maupun guru.\n• Berorientasi pada Tugas dan Hasil: Mengutamakan ukuran presisi, kekuatan sambungan, dan fungsi nyata dibanding sekadar hiasan.\n• Berani Mengambil Risiko Terukur: Siap menguji beban maksimal prototipe secara bertahap dan memperbaiki kekurangan bila ditemukan kelemahan.\n• Berjiwa Kepemimpinan: Mengatur pembagian kerja bagian ukur, potong, rakit, uji beban, dan pencatatan biaya agar bengkel tetap tertib.\n• Berpikir Kreatif dan Inovatif: Memanfaatkan barang daur ulang atau kayu/besi lokal menjadi alat bantu logistik ringan yang hemat biaya.',
        highlights: [
          'Berbasis Masalah Nyata di Sekitar',
          'Presisi Ukuran & Ketahanan Uji',
          'Mental Tahan Uji Saat Prototipe Gagal',
          'Disiplin Koordinasi Tim Bengkel',
          'Solusi Hemat Biaya & Ramah Lingkungan',
        ],
        imageCaption: 'Sikap inti wirausahawan rekayasa saat merancang alat bantu logistik',
      },
      {
        heading: '2. Perencanaan Usaha & Analisis Sumber Daya 6M',
        visualKey: '6m',
        body:
          'Rancangan rekayasa yang hebat dimulai dari pengamatan tajam. Coba perhatikan aktivitas harian di sekolah, rumah, atau kebun sekitar Buay Bahuga: barang apa yang sering berat diangkat? Seberapa jauh jarak pemindahannya? Apakah permukaannya rata, berkerikil, atau bertangga?\n\nMisalnya, kita melihat keperluan "Troli Kayu Mini / Alat Bantu Angkut Galon & Dus" atau "Prototipe Sistem Katrol & Bidang Miring Logistik Kelas". Sebelum membeli papan dan roda, lakukan analisis 6M (Man, Money, Material, Machine, Method, Market). Pastikan setiap sekrup, poros roda, dan waktu kerja sudah diperhitungkan dengan matang sehingga modal tidak membengkak di tengah jalan.',
        imageCaption: 'Analisis 6M sebelum membuat prototipe transportasi dan logistik',
      },
      {
        heading: '3. Sistem Produksi & Keselamatan Kerja (K3) Bengkel',
        visualKey: 'produksi_k3',
        body:
          'Produksi alat transportasi dan logistik membutuhkan ketelitian tinggi dan perlindungan ekstra karena melibatkan alat ukur, gergaji, bor tangan, palu, serta beban uji yang cukup berat.\n\nProtokol K3 wajib di ruang praktik rekayasa:\n• Pakai kacamata pelindung (safety goggles) saat memotong kayu/pipa atau mengebor agar serpihan tidak mengenai mata.\n• Gunakan sarung tangan kerja saat memegang kayu kasar, siku logam, atau memutar kawat.\n• Kunci benda kerja dengan klem sebelum dipotong atau dibor; jangan menahan benda dengan tangan kosong dekat mata pisau.\n• Saat menguji beban, letakkan beban bertahap (misal 2 kg → 5 kg → 10 kg) dan jauhkan kaki dari bawah jalur barang jatuh.\n• Simpan palu, obeng, dan gergaji di rak alat setelah digunakan serta sapu bersih serbuk gergaji dari lantai agar tidak licin.',
        imageCaption: 'Tahapan perakitan prototipe logistik dengan disiplin K3 bengkel',
      },
      {
        heading: '4. Perhitungan Biaya Produksi (HPP, Harga Jual & Laba)',
        visualKey: 'hpp',
        body:
          'Produk rekayasa biasanya memakai komponen dengan harga satuan yang beragam—mulai dari roda karet, baut, pipa/kayu, lem, hingga cat pelindung. Mencatat semuanya ke dalam Biaya Tetap dan Biaya Variabel adalah langkah wajib.\n\n• Biaya Tetap: Penyusutan bor/gergaji/palu kelompok, pencetakan gambar kerja (blueprint), dan papan uji coba/display.\n• Biaya Variabel: Kayu/tripleks tebal, roda karet, as roda, baut & mur, siku besi, cat anti-karat/pelapis kayu, dan kemasan karton pelindung.\n\nPerlu diingat: dalam menghitung harga jual alat bantu logistik, selain bahan baku, kita juga harus memperhitungkan nilai manfaat dan keawetan produk bagi pengguna. Uji simulasi HPP di bawah ini untuk melihat pengaruh jumlah produksi terhadap harga pokok per unit.',
        imageCaption: 'Kalkulator mini HPP dan proyeksi laba untuk produk rekayasa logistik',
      },
      {
        heading: '5. Pemasaran Langsung (Direct Selling) & Evaluasi Usaha',
        visualKey: 'pemasaran',
        body:
          'Cara terbaik menjual produk rekayasa adalah memperagakan langsung bagaimana alat itu bekerja! Pembeli akan langsung yakin saat melihat sebuah troli mini mampu mengangkut galon dengan ringan, stabil, dan tidak goyah.\n\nLangkah direct selling efektif:\n• Lakukan demonstrasi langsung (live demo) di halaman sekolah, koperasi, atau depan pedagang pasar kecil sekitar sekolah.\n• Sediakan brosur 1 halaman berisi gambar ukuran, kapasitas beban aman, dan cara perawatan roda.\n• Terima pesanan khusus (made-to-order) sesuai ukuran dus atau keperluan pembeli.\n\nLakukan evaluasi dari tiga dimensi: Pasar (apakah calon pembeli tertarik dan menganggap harganya sesuai manfaat?), Teknis (apakah roda berputar mulus, rangka kokoh, dan beban maksimum aman?), dan Keuangan (apakah realisasi modal dan laba sesuai rencana?).',
        imageCaption: 'Strategi demo langsung dan evaluasi teknis produk transportasi/logistik',
      },
    ],
    keyConcepts: [
      {
        term: 'Prototipe',
        definition: 'Model awal suatu produk rekayasa yang dibuat untuk menguji fungsi, bentuk, dan kekuatan sebelum diproduksi massal.',
      },
      {
        term: 'Logistik Sederhana',
        definition: 'Upaya menata, memindahkan, dan mendistribusikan barang secara cepat, aman, dan efisien.',
      },
      {
        term: 'Keuntungan Mekanis',
        definition: 'Perbandingan gaya beban dengan gaya kuasa pada pesawat sederhana (seperti roda, katrol, dan bidang miring).',
      },
      {
        term: 'Gambar Kerja (Blueprint)',
        definition: 'Sketsa teknis berdimensi tepat yang menjadi panduan seluruh tim saat memotong dan merakit komponen.',
      },
      {
        term: 'Uji Beban Aman',
        definition: 'Pengujian bertahap pada alat angkut untuk memastikan batas berat maksimal tanpa merusak struktur.',
      },
      {
        term: 'Margin Keuntungan',
        definition: 'Selisih antara harga jual dan HPP yang menjadi laba kotor per unit produk.',
      },
    ],
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 4–5 siswa: perancang gambar kerja, operator potong & bor, perakit, penguji beban & K3, serta presenter demo.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama sekitar Rp700.000 untuk memproduksi 10 unit troli angkut mini siap pakai.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Papan kayu/tripleks 18 mm, pipa pegangan, 4 roda karet berporos, baut-mur, siku logam, amplas, dan pelapis kayu.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Gergaji kayu, bor tangan, obeng, kunci pas, meteran, siku tukang, klem, serta APD (kacamata & sarung tangan).' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Identifikasi masalah → desain gambar kerja → pemotongan presisi → perakitan & pengencangan → uji beban → finishing.' },
      { key: 'Market', label: 'Pasar', detail: 'Kantin sekolah, koperasi, warung kelontong, petani pengangkut hasil panen ringan, serta rumah tangga sekitar.' },
    ],
    productionSteps: [
      { step: 1, title: 'Identifikasi & Gambar Kerja', detail: 'Ukur objek yang akan dipindahkan (misal dus/galon) lalu gambar sketsa lengkap dengan ukuran panjang, lebar, dan tinggi.', k3Note: 'Gunakan penggaris siku agar garis akurat tanpa bagian menonjol tajam.' },
      { step: 2, title: 'Pemotongan & Pengamplasan', detail: 'Potong papan alas dan tiang pegangan sesuai gambar kerja, kemudian haluskan semua sudut dan permukaan.', k3Note: 'Wajib kacamata pelindung, masker, dan klem penjepit.' },
      { step: 3, title: 'Perakitan Rangka & Roda', detail: 'Pasang siku penguat, bor dudukan roda, pasang baut-mur hingga kencang dan pastikan keempat roda rata di lantai.', k3Note: 'Gunakan sarung tangan agar terhindar dari jepitan logam.' },
      { step: 4, title: 'Uji Beban & Kestabilan', detail: 'Dorong troli di permukaan rata dan sedikit miring dengan beban bertahap untuk mengecek kelancaran roda.', k3Note: 'Jaga jarak kaki dari jalur muatan selama uji beban.' },
      { step: 5, title: 'Pelapisan & Paket Informasi', detail: 'Lapisi kayu dengan cat pelindung agar tahan lembap, lalu pasang label kapasitas maksimum dan nomor kontak servis.', k3Note: 'Lakukan pengecatan di area terbuka berventilasi baik.' },
    ],
    hppData: {
      unitLabel: 'troli mini',
      batchSize: 10,
      fixedCost: 150000,
      variableCostPerUnit: 55000,
      marginPerUnit: 25000,
      breakdown: [
        { item: 'Sewa/penyusutan bor, gergaji & klem', amount: 100000, category: 'Tetap' },
        { item: 'Cetak gambar kerja & brosur demo', amount: 50000, category: 'Tetap' },
        { item: 'Papan alas kayu/tripleks tebal (10 unit)', amount: 220000, category: 'Variabel' },
        { item: 'Set roda karet & poros (40 roda)', amount: 180000, category: 'Variabel' },
        { item: 'Baut, mur, siku penguat & pegangan', amount: 90000, category: 'Variabel' },
        { item: 'Cat pelindung, amplas & label kapasitas', amount: 60000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Live demo mengangkat dus/galon langsung di koperasi, kantin, dan pameran sekolah.',
        'Penawaran langsung ke warung/toko kelontong dan petani sekitar sekolah.',
        'Sistem pre-order ukuran khusus (custom size) sesuai kebutuhan pelanggan.',
        'Layanan garansi pengencangan baut gratis 1 bulan untuk membangun kepercayaan.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah pesanan & minat saat demo', target: 'Minimal 6 dari 10 unit dipesan/terjual dalam 2 minggu pertama.' },
        { aspect: 'Teknis', indicator: 'Stabilitas roda & daya tahan rangka', target: 'Mampu membawa beban uji 15–20 kg tanpa melengkung atau macet.' },
        { aspect: 'Keuangan', indicator: 'Akurasi HPP & pengembalian modal', target: 'Modal awal tertutup penuh setelah 8 unit terjual.' },
      ],
    },
    workedExample:
      'Studi Kasus Kelompok Raka — "Troli Dorong Mini Serbaguna":\n• Target produksi: 10 unit.\n• Biaya tetap = Rp150.000 (penyusutan perkakas & brosur demo).\n• Biaya variabel = 10 × Rp55.000 = Rp550.000.\n• Total biaya produksi = Rp150.000 + Rp550.000 = Rp700.000.\n• HPP per unit = Rp700.000 ÷ 10 = Rp70.000.\n• Margin laba ditetapkan Rp25.000/unit → Harga Jual = Rp95.000/unit.\n• Titik Impas (BEP unit) = Rp700.000 ÷ Rp95.000 ≈ 7,37 → dibulatkan menjadi 8 unit agar bebas rugi.\n• Proyeksi laba bila 10 unit terjual = (10 × Rp95.000) − Rp700.000 = Rp250.000.',
    reflectionQuestions: [
      'Masalah pemindahan barang apa di sekolah atau rumahmu yang paling mendesak dibantu dengan alat sederhana?',
      'Mengapa pengujian beban bertahap sangat penting sebelum alat diserahkan kepada pembeli?',
      'Jika kelompokmu ingin menurunkan HPP tanpa mengurangi keamanan alat, komponen mana yang bisa dihemat atau diganti?',
    ],
    practiceTask:
      'Buat gambar sketsa sederhana (tampak samping dan atas) satu alat bantu transportasi/logistik untuk lingkungan sekolah beserta daftar ukuran perkiraan dan aturan K3 saat merakitnya.',
  },

  // =========================================================================
  // 3. BUDIDAYA — Tanaman Pangan
  // =========================================================================
  {
    id: 'ba-pkwu-x-ganjil-buku-budidaya',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 3,
    chapterLabel: 'Buku 3 · Budidaya (Ganjil)',
    title: 'Budidaya Tanaman Pangan Produktif dari Lahan ke Panen',
    bookField: 'Budidaya',
    bookTheme: 'Tanaman Pangan',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengenal teknik budidaya padi, jagung, umbi-umbian, dan kacang-kacangan dari pengolahan lahan hingga pascapanen bernilai jual.',
    coverKey: 'budidaya',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas X',
    learningObjectives: [
      'Menanamkan sikap wirausahawan yang tekun, sabar merawat proses, bertanggung jawab, dan adaptif terhadap cuaca.',
      'Memahami kelompok tanaman pangan (karbohidrat, protein, vitamin) serta merencanakan usaha budidaya dengan analisis 6M.',
      'Menerapkan tahapan budidaya dari pengolahan lahan, penanaman, pemeliharaan, hingga pascapanen dengan standar K3 pertanian.',
      'Menghitung HPP per kilogram/bungkus hasil panen, menentukan harga jual, titik impas, dan proyeksi laba.',
      'Menyusun strategi penjualan langsung hasil panen serta mengevaluasi aspek pasar, teknis tanam, dan keuangan.',
    ],
    summary:
      'Kabupaten Way Kanan dan Provinsi Lampung dikenal subur serta kaya akan lahan pertanian. Tanaman pangan—seperti padi, jagung, singkong/ubi, dan kacang tanah—adalah sumber karbohidrat, protein nabati, dan vitamin yang selalu dibutuhkan setiap hari oleh masyarakat. Lewat buku ini, kamu akan belajar bahwa bertani modern bukan sekadar menanam lalu menunggu, melainkan sebuah usaha cerdas mulai dari memilih benih unggul hingga memasarkan hasil pascapanen yang bersih dan bermutu.',
    sections: [
      {
        heading: '1. Karakteristik Wirausahawan Budidaya Tanaman Pangan',
        visualKey: 'wirausaha',
        body:
          'Berbeda dari kerajinan yang selesai dalam sehari, budidaya tanaman pangan membutuhkan kesabaran merawat makhluk hidup. Cuaca berubah, tanah bisa mengering, atau hama tiba-tiba muncul. Karena itu, ketekunan dan kepedulian tinggi menjadi kunci utama.\n\nLima sikap wirausahawan tani muda:\n• Percaya Diri: Bangga menjadi generasi muda penggerak ketahanan pangan daerah dengan pendekatan modern dan higienis.\n• Berorientasi pada Tugas dan Hasil: Disiplin menyiram, menyiangi gulma, dan memupuk sesuai jadwal agar bobot panen maksimal.\n• Berani Mengambil Risiko Terukur: Siap menghadapi ketidakpastian cuaca atau serangan hama dengan menyiapkan drainase dan pengendalian ramah lingkungan.\n• Berjiwa Kepemimpinan: Menjadwalkan piket harian kelompok secara adil agar kebun sekolah tetap terawat meski hari libur.\n• Berpikir Kreatif dan Inovatif: Memanfaatkan polybag atau bedengan sempit di pekarangan sekolah, membuat kompos sendiri, dan mengemas hasil panen segar dengan rapi.',
        highlights: [
          'Tekun & Konsisten Merawat Jadwal',
          'Siap Hadapi Cuaca & Risiko Hama',
          'Jadwal Piket Kelompok Adil',
          'Hemat Biaya Lewat Pupuk Organik',
          'Fokus Mutu & Kebersihan Panen',
        ],
        imageCaption: 'Sikap wirausahawan muda dalam menjaga produktivitas budidaya tanaman pangan',
      },
      {
        heading: '2. Perencanaan Usaha & Analisis Sumber Daya 6M',
        visualKey: '6m',
        body:
          'Langkah pertama perencanaan adalah memilih komoditas yang cocok dengan kondisi tanah, iklim, dan masa panen semester ganjil (sekitar 2,5–3,5 bulan). Pilihan populer untuk praktik kelas X meliputi:\n• Serealia (penghasil karbohidrat): Padi (sawah/lahan kering) dan jagung manis.\n• Kacang-kacangan (penghasil protein nabati): Kacang tanah atau kacang hijau.\n• Umbi-umbian (penghasil karbohidrat & serat): Singkong (ubi kayu) atau ubi jalar.\n\nMisalnya, kelompok memilih "Budidaya Jagung Manis atau Kacang Tanah Segar di Lahan Praktik/Bedengan". Lakukan pemetaan 6M (Man, Money, Material, Machine, Method, Market) agar kebutuhan benih, pupuk, alat siram, tenaga piket, hingga calon pembeli hasil panen sudah terjamin sebelum cangkul pertama menyentuh tanah.',
        imageCaption: 'Pemetaan 6M untuk budidaya tanaman pangan dari lahan hingga pascapanen',
      },
      {
        heading: '3. Sistem Produksi (Lahan s.d. Pascapanen) & K3 Pertanian',
        visualKey: 'produksi_k3',
        body:
          'Keberhasilan budidaya tanaman pangan ditentukan oleh ketepatan di setiap tahap: mulai dari pengolahan tanah agar gembur, penanaman jarak ideal, pengairan dan pemupukan seimbang, pengendalian hama terpadu, hingga penanganan pascapanen (sortasi, pencucian, pengeringan/pengemasan) agar mutu tidak turun.\n\nAturan K3 di kebun sekolah/lahan praktik:\n• Pakai sepatu tertutup atau bot, topi, serta sarung tangan kebun saat mencangkul dan membersihkan gulma.\n• Hati-hati menggunakan alat tajam (cangkul, sabit, sekop kecil) dan letakkan mata alat menghadap ke bawah saat beristirahat.\n• Utamakan pupuk kompos dan pestisida nabati; bila terpaksa memakai bahan kimia, wajib pakai masker dan cuci tangan dengan sabun.\n• Bawa air minum yang cukup agar terhindar dari dehidrasi di bawah sinar matahari pagi/siang.\n• Bersihkan alat dan cuci tangan sampai bersih setelah menyentuh tanah sebelum makan.',
        imageCaption: 'Alur lengkap budidaya tanaman pangan dan panduan K3 di lahan praktik',
      },
      {
        heading: '4. Perhitungan Biaya Produksi (HPP, Harga Jual & Laba)',
        visualKey: 'hpp',
        body:
          'Banyak petani pemula lupa menghitung biaya kecil seperti ongkos pengangkutan, plastik kemasan, atau penyusutan cangkul. Padahal, semua itu memengaruhi keuntungan bersih saat panen tiba.\n\n• Biaya Tetap: Penyusutan cangkul, kored/sekop, gembor air, dan tali batas bedengan.\n• Biaya Variabel: Benih unggul, pupuk organik/NPK, pestisida nabati, mulsa/ajir bila perlu, karung/kantong panen berlubang, dan label bersih.\n\nKarena hasil panen bisa berubah tergantung cuaca, buatlah perkiraan panen yang realistis (bukan yang terlalu tinggi). Gunakan simulasi HPP di bawah ini untuk membandingkan perkiraan panen dengan keuntungan yang akan didapat.',
        imageCaption: 'Simulasi HPP per kilogram/bungkus panen dan proyeksi laba budidaya',
      },
      {
        heading: '5. Pemasaran Langsung (Direct Selling) & Evaluasi Usaha',
        visualKey: 'pemasaran',
        body:
          'Keunggulan utama hasil panen sekolah adalah kesegarannya! Panen pada pagi hari, bersihkan dari tanah yang menempel, pilah berdasarkan ukuran (sortasi), lalu segera pasarkan di hari yang sama.\n\nStrategi direct selling hasil budidaya:\n• Buka pemesanan awal (pre-order) kepada guru, staf TU, dan orang tua seminggu sebelum panen raya.\n• Jual dalam kemasan praktis (misal 1 kg jagung manis/kacang tanah bersih) agar pembeli mudah membawa.\n• Tawarkan langsung ke tetangga, kantin sekolah (untuk direbus), atau pedagang sayur langganan.\n\nEvaluasi tiga aspek setelah panen: Pasar (apakah seluruh hasil panen habis sebelum layu?), Teknis (berapa persen benih tumbuh sehat dan kendala hama apa yang muncul?), dan Keuangan (apakah hasil penjualan mampu menutup modal serta menghasilkan laba untuk siklus tanam berikutnya?).',
        imageCaption: 'Pemasaran langsung panen segar dan evaluasi siklus budidaya pangan',
      },
    ],
    keyConcepts: [
      {
        term: 'Tanaman Pangan',
        definition: 'Tanaman penghasil sumber energi dan gizi utama manusia seperti karbohidrat (padi, jagung, umbi), protein (kacang-kacangan), dan vitamin.',
      },
      {
        term: 'Pengolahan Lahan',
        definition: 'Kegiatan menggemburkan, membersihkan gulma, dan memperbaiki saluran air tanah agar akar tumbuh optimal.',
      },
      {
        term: 'Gulma',
        definition: 'Tumbuhan pengganggu yang tumbuh di sekitar tanaman budidaya dan berebut air, sinar matahari, serta unsur hara.',
      },
      {
        term: 'Pascapanen',
        definition: 'Rangkaian penanganan setelah panen—seperti sortasi, pencucian, pengeringan, dan pengemasan—untuk menjaga mutu.',
      },
      {
        term: 'Sortasi & Grading',
        definition: 'Memisahkan hasil panen yang baik dari yang rusak serta mengelompokkannya berdasarkan ukuran dan kualitas.',
      },
      {
        term: 'Pestisida Nabati',
        definition: 'Pengendali hama alami yang dibuat dari ekstrak tumbuhan (seperti bawang putih atau daun pepaya) yang lebih aman bagi lingkungan.',
      },
    ],
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5–6 siswa dengan jadwal piket harian penyiraman, penyiangan, pencatatan tinggi tanaman, dan panen.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal awal Rp300.000 untuk satu bedengan jagung manis/kacang tanah dari tanam hingga kemasan panen.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Benih jagung manis bersertifikat, kompos kandang matang, pupuk dasar, air bersih, dan plastik jaring/kraft.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Cangkul, sekop kecil, gembor penyiram, ember, gunting/pisau panen, timbangan duduk, dan APD kebun.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Olah tanah → buat bedengan & jarak tanam → tanam benih → siram & pupuk → kendalikan hama → panen & sortasi.' },
      { key: 'Market', label: 'Pasar', detail: 'Keluarga siswa, guru, warga sekitar sekolah, serta pedagang makanan rebus/goreng di sekitar Buay Bahuga.' },
    ],
    productionSteps: [
      { step: 1, title: 'Pengolahan Lahan & Bedengan', detail: 'Bersihkan rumput liar, cangkul tanah hingga gembur, campurkan kompos matang, dan buat saluran drainase.', k3Note: 'Pakai sepatu tertutup dan sarung tangan saat mencangkul.' },
      { step: 2, title: 'Pemilihan Benih & Penanaman', detail: 'Gunakan benih bernas/sehat, buat lubang tanam dengan jarak teratur agar cahaya merata.', k3Note: 'Gunakan topi saat bekerja di lahan terbuka.' },
      { step: 3, title: 'Pemeliharaan Harian', detail: 'Siram pagi/sore secukupnya, cabut gulma rutin, lakukan pembumbunan dan pengendalian hama nabati.', k3Note: 'Cuci tangan dengan sabun setelah merawat tanah dan tanaman.' },
      { step: 4, title: 'Panen Tepat Waktu', detail: 'Panen di pagi hari saat tongkol jagung/polong kacang sudah masak optimal sesuai ciri fisiologis.', k3Note: 'Gunakan sabit/gunting dengan arah menjauh dari tubuh.' },
      { step: 5, title: 'Pascapanen & Pengemasan', detail: 'Bersihkan kotoran, lakukan sortasi ukuran, timbang tepat, lalu kemas agar tetap segar saat diantar.', k3Note: 'Simpan hasil panen di tempat teduh, bersih, dan tidak lembap.' },
    ],
    hppData: {
      unitLabel: 'kg panen',
      batchSize: 40,
      fixedCost: 80000,
      variableCostPerUnit: 5500,
      marginPerUnit: 4500,
      breakdown: [
        { item: 'Penyusutan cangkul, gembor & timbangan', amount: 60000, category: 'Tetap' },
        { item: 'Papan label bedengan & buku log tanam', amount: 20000, category: 'Tetap' },
        { item: 'Benih unggul jagung manis/kacang', amount: 60000, category: 'Variabel' },
        { item: 'Pupuk kompos organik & unsur hara', amount: 85000, category: 'Variabel' },
        { item: 'Pestisida nabati & perawatan lahan', amount: 35000, category: 'Variabel' },
        { item: 'Kantong jaring, plastik & stiker panen', amount: 40000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Pre-order panen segar ke guru, tenaga kependidikan, dan grup wali murid.',
        'Jual langsung pagi hari di depan sekolah atau saat bazar hasil karya siswa.',
        'Pasok langsung ke kantin sekolah untuk diolah menjadi jagung/kacang rebus sehat.',
        'Paket hemat 2 kg untuk pembelian keluarga atau tetangga sekitar.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Kecepatan habis terjual & kepuasan kesegaran', target: '≥ 90% hasil panen terjual dalam 24 jam setelah dipetik.' },
        { aspect: 'Teknis', indicator: 'Persentase tumbuh benih & mutu hasil panen', target: 'Daya tumbuh ≥ 85% dan buah/polong bebas busuk/hama berat.' },
        { aspect: 'Keuangan', indicator: 'Margin keuntungan & kesiapan modal siklus baru', target: 'Modal kembali utuh plus laba bersih untuk tabungan usaha.' },
      ],
    },
    workedExample:
      'Studi Kasus Kelompok Tani Muda X-2 — "Jagung Manis Segar Kebun Sekolah":\n• Perkiraan panen bersih: 40 kg.\n• Biaya tetap = Rp80.000 (penyusutan alat & log tanam).\n• Biaya variabel = 40 × Rp5.500 = Rp220.000 (benih, pupuk, perawatan, kemasan).\n• Total biaya produksi = Rp80.000 + Rp220.000 = Rp300.000.\n• HPP per kg = Rp300.000 ÷ 40 = Rp7.500/kg.\n• Harga Jual ditetapkan Rp12.000/kg (margin Rp4.500/kg, tetap ramah dibanding harga pasar).\n• Titik Impas (BEP unit) = Rp300.000 ÷ Rp12.000 = 25 kg.\n• Proyeksi laba bila seluruh 40 kg terjual = (40 × Rp12.000) − Rp300.000 = Rp180.000.',
    reflectionQuestions: [
      'Mengapa pengolahan lahan dan drainase yang baik sangat memengaruhi keberhasilan budidaya tanaman pangan?',
      'Bagaimana cara kamu memastikan tanaman tetap terawat jika jadwal panen berdekatan dengan hari libur sekolah?',
      'Apa perbedaan menjual hasil panen mentah curah dibanding yang sudah disortasi dan dikemas rapi?',
    ],
    practiceTask:
      'Pilih satu tanaman pangan (padi, jagung, ubi/singkong, atau kacang tanah), lalu buat kalender perawatan sederhana dari minggu ke-1 hingga panen lengkap dengan 1 catatan K3 penting di tiap tahap.',
  },

  // =========================================================================
  // 4. PENGOLAHAN — Makanan Awetan dari Bahan Nabati
  // =========================================================================
  {
    id: 'ba-pkwu-x-ganjil-buku-pengolahan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 4,
    chapterLabel: 'Buku 4 · Pengolahan (Ganjil)',
    title: 'Inovasi Makanan Awetan dari Bahan Nabati Bernilai Jual',
    bookField: 'Pengolahan',
    bookTheme: 'Makanan Awetan dari Bahan Nabati',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengolah buah, sayur, serealia, dan kacang-kacangan lokal menjadi produk awetan higienis dengan kemasan menarik dan tahan simpan.',
    coverKey: 'pengolahan',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas X',
    learningObjectives: [
      'Menumbuhkan karakter wirausahawan kuliner yang jujur menjaga kehigienisan, disiplin takaran, kreatif berinovasi rasa, dan teliti.',
      'Mengenal prinsip pengawetan bahan nabati (sayur, buah, serealia, kacang-kacangan) serta merencanakan usaha melalui 6M.',
      'Melaksanakan proses produksi makanan awetan dari persiapan bahan hingga pengemasan kedap udara dengan standar K3 dapur.',
      'Menghitung HPP, harga jual per kemasan, BEP, dan proyeksi laba produk pangan olahan.',
      'Menjalankan strategi direct selling makanan awetan lengkap dengan label informatif dan evaluasi pasar, teknis, serta keuangan.',
    ],
    summary:
      'Saat musim panen pisang, singkong, mangga, nanas, atau kacang tiba, harga jual bahan mentah sering turun drastis dan mudah membusuk jika dibiarkan. Dengan teknik pengolahan yang tepat—seperti pengeringan, penggorengan renyah, pengasinan, pemanisan/selai, atau penyangraian—hasil bumi nabati berubah menjadi makanan dan minuman awetan yang tahan lama, praktis dibawa, dan punya nilai jual berlipat ganda!',
    sections: [
      {
        heading: '1. Karakteristik Wirausahawan Pengolahan Pangan',
        visualKey: 'wirausaha',
        body:
          'Dalam usaha makanan dan minuman, kepercayaan konsumen adalah segalanya. Rasa yang enak saja tidak cukup jika produk tidak bersih, cepat tengik, atau takaran kemasannya tidak jujur.\n\nLima sikap dasar wirausahawan pangan muda:\n• Percaya Diri: Yakin bahwa olahan lokal (seperti keripik pisang aneka rasa, selai nanas/mangga, atau selai kacang sangrai) mampu bersaing dengan jajanan kemasan pabrik.\n• Berorientasi pada Tugas dan Hasil: Taat pada resep standar (gramasi, suhu, waktu masak) agar rasa setiap batch selalu konsisten.\n• Berani Mengambil Risiko Terukur: Melakukan uji coba rasa kecil terlebih dahulu kepada teman sebelum memproduksi dalam jumlah besar.\n• Berjiwa Kepemimpinan: Menjaga pembagian peran bersih-bersih, juru masak, pengemasan, dan pencatatan keuangan tetap rapi.\n• Berpikir Kreatif dan Inovatif: Menghadirkan varian rasa kekinian (misal keripik singkong rempah, minuman herbal botol, atau manisan buah rendah gula) dan kemasan ramah lingkungan.',
        highlights: [
          'Kejujuran & Standar Higienis Tinggi',
          'Resep Terukur Agar Rasa Konsisten',
          'Uji Rasa Sebelum Produksi Besar',
          'Kompak Menjaga Kebersihan Dapur',
          'Kreatif Mengolah Panen Berlebih',
        ],
        imageCaption: 'Sikap utama wirausahawan pengolahan makanan awetan dari bahan nabati',
      },
      {
        heading: '2. Perencanaan Usaha & Analisis Sumber Daya 6M',
        visualKey: '6m',
        body:
          'Pengolahan makanan awetan dari bahan nabati dapat menggunakan empat kelompok bahan utama: buah-buahan (pisang, nanas, mangga), sayur (wortel, cabai, bayam), serealia (jagung, beras ketan, oat), dan kacang-kacangan (kacang tanah, kedelai, kacang hijau). Pilih bahan yang melimpah di sekitar Buay Bahuga agar harga beli murah dan kualitas selalu segar.\n\nAgar daya simpan panjang tanpa pengawet berbahaya, pilih teknik pengawetan alami yang tepat:\n• Pengeringan / Penyangraian: Keripik pisang/singkong, abon nabati, granola.\n• Penggulaan / Pemanisan: Selai nanas, manisan mangga, sirup jahe/lemon.\n• Pengasaman / Fermentasi: Acar sayur, tape, tempe.\n• Pengemasan Kedap Udara & Sterilisasi: Toples kaca tertutup rapat atau standing pouch dengan heat sealer.\n\nPastikan seluruh kesiapan tersebut dipetakan melalui 6M (Man, Money, Material, Machine, Method, Market).',
        imageCaption: 'Perencanaan 6M untuk produksi makanan awetan nabati yang aman dan menguntungkan',
      },
      {
        heading: '3. Sistem Produksi, Pengemasan & K3 Dapur Pengolahan',
        visualKey: 'produksi_k3',
        body:
          'Kualitas makanan awetan sangat bergantung pada kebersihan selama produksi dan kerapatan kemasan akhir. Bahkan satu tetes air yang tersisa dalam toples selai atau kantong keripik dapat membuat produk berjamur dan mlempem!\n\nAturan K3 dan Higiene Wajib di Ruang Pengolahan:\n• Cuci tangan dengan sabun, ikat rambut rapi (gunakan penutup kepala/hijab rapi), lepas perhiasan tangan, dan pakai celemek bersih.\n• Gunakan sarung tangan plastik food-grade saat mengemas makanan yang sudah matang.\n• Berhati-hati terhadap pisau tajam, minyak panas, uap air mendidih, dan nyala kompor; matikan regulator gas setelah selesai.\n• Gunakan serbet kering tebal (bukan basah) saat mengangkat panci panas.\n• Pastikan kemasan tertutup kedap udara dan tempelkan label berisi: Nama Produk, Komposisi, Berat Bersih, Tanggal Produksi, serta Saran Penyimpanan/Kadaluarsa.',
        imageCaption: 'Alur pengolahan makanan awetan nabati disertai aturan K3 & higiene pangan',
      },
      {
        heading: '4. Perhitungan Biaya Produksi (HPP, Harga Jual & Laba)',
        visualKey: 'hpp',
        body:
          'Pada usaha pengolahan pangan, biaya bahan baku biasanya tidak hanya bahan utama (buah/pisang/singkong), tetapi juga bahan pendukung (gula, garam, minyak goreng, bumbu rempah), bahan bakar gas, serta kemasan pouch/toples dan stiker label.\n\n• Biaya Tetap: Penyusutan wajan/toples alat/sealer plastik, serta cetak banner promosi.\n• Biaya Variabel: Bahan nabati segar, bumbu/gula/minyak, gas proporsional, standing pouch kraft/toples kaca, dan stiker label informasi.\n\nCoba atur simulasi jumlah pouch dan margin laba di kalkulator mini berikut untuk melihat titik impas (BEP) serta keuntungan bersih satu batch produksi!',
        imageCaption: 'Kalkulator mini HPP, BEP, dan proyeksi laba makanan awetan nabati',
      },
      {
        heading: '5. Pemasaran Langsung (Direct Selling) & Evaluasi Usaha',
        visualKey: 'pemasaran',
        body:
          'Pembeli makanan awetan paling mudah terpikat saat mereka bisa mencicipi langsung (free tester)! Keramahan saat menawarkan, kebersihan meja saji, dan kemasan yang estetik akan mempercepat keputusan beli.\n\nSaluran direct selling yang cocok untuk pelajar:\n• Membuka lapak tester & jual langsung saat istirahat bazar sekolah atau rapat wali murid.\n• Menawarkan sistem pre-order mingguan ke guru, keluarga, dan teman satu angkatan.\n• Menitipkan produk dengan kemasan berlabel rapi di koperasi sekolah (konsinyasi ringan).\n• Mengambil foto produk di cahaya alami terang untuk dibagikan pada grup pesan kelas atau keluarga.\n\nEvaluasi usaha dari 3 sisi: Pasar (apakah rasa & harga sesuai selera pembeli, dan apakah ada pembeli berulang?), Teknis (apakah kerenyahan/kesegaran bertahan sesuai klaim masa simpan dan segel kemasan aman?), serta Keuangan (apakah laba bersih sesuai perhitungan awal?).',
        imageCaption: 'Pemasaran langsung dengan sampel uji rasa dan evaluasi mutu makanan awetan',
      },
    ],
    keyConcepts: [
      {
        term: 'Bahan Nabati',
        definition: 'Bahan pangan yang berasal dari tumbuhan, seperti buah-buahan, sayuran, serealia, umbi-umbian, dan kacang-kacangan.',
      },
      {
        term: 'Daya Simpan (Shelf Life)',
        definition: 'Jangka waktu selama produk makanan tetap aman dikonsumsi, lezat, dan mutunya terjaga saat disimpan sesuai petunjuk.',
      },
      {
        term: 'Sanitasi & Higiene',
        definition: 'Kebiasaan menjaga kebersihan diri, bahan, alat, dan ruang kerja agar makanan terhindar dari kontaminasi kuman.',
      },
      {
        term: 'Heat Sealer',
        definition: 'Alat pemanas sederhana untuk menyegel kemasan plastik/pouch agar kedap udara dan mencegah makanan cepat lembap.',
      },
      {
        term: 'Label Pangan',
        definition: 'Informasi wajib pada kemasan: nama produk, komposisi, berat bersih, tanggal produksi, tanggal baik digunakan, dan kontak pembuat.',
      },
      {
        term: 'Free Tester',
        definition: 'Sampel ukuran kecil yang diberikan secara gratis kepada calon pembeli untuk meyakinkan kualitas rasa produk.',
      },
    ],
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 4–5 siswa: bagian persiapan & cuci, juru olah/masak, pengemasan & label, pengawas higiene/K3, dan pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp400.000 untuk memproduksi 40 kemasan (standing pouch 100 g) camilan nabati awetan.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Pisang/singkong lokal segar, minyak goreng bersih, bumbu alami (gula aren/balado rempah), pouch kraft, dan stiker label.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Kompor, wajan, slicer/pengiris tipis, tirisan minyak, timbangan digital, heat sealer, serta celemek & sarung tangan food-grade.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Sortasi & kupas → pengirisan merata → pengolahan/penggorengan → penirisan minyak → pembumbuan → pengemasan kedap udara.' },
      { key: 'Market', label: 'Pasar', detail: 'Pelajar, guru, staf sekolah, keluarga siswa, serta pengunjung bazar atau koperasi sekolah.' },
    ],
    productionSteps: [
      { step: 1, title: 'Sortasi & Persiapan Higienis', detail: 'Pilih bahan nabati segar dan matang seragam, kupas lalu cuci bersih di air mengalir dan tiriskan.', k3Note: 'Gunakan pisau tajam di atas talenan stabil dan kering.' },
      { step: 2, title: 'Pemotongan / Pengirisan Merata', detail: 'Iris bahan setipis dan seragam mungkin agar proses pemasakan dan pengeringan matang bersamaan.', k3Note: 'Jaga jari jauh dari mata pisau alat pengiris (slicer).' },
      { step: 3, title: 'Pengolahan & Pengawetan', detail: 'Goreng suhu sedang atau panggang/masak hingga kadar air turun sehingga kerenyahan/ketahanan simpan maksimal.', k3Note: 'Waspada cipratan minyak panas; gunakan apron dan capit panjang.' },
      { step: 4, title: 'Penirisan & Pendinginan', detail: 'Tiriskan minyak sempurna dan biarkan dingin di suhu ruang sebelum masuk kemasan agar tidak berembun.', k3Note: 'Matikan kompor dan pastikan regulator gas tertutup rapat.' },
      { step: 5, title: 'Pengemasan Kedap & Labeling', detail: 'Timbang tepat 100 g per pouch, segel rapat dengan heat sealer, dan tempel label komposisi serta tanggal produksi.', k3Note: 'Wajib pakai sarung tangan plastik food-grade saat mengemas.' },
    ],
    hppData: {
      unitLabel: 'pouch (100 g)',
      batchSize: 40,
      fixedCost: 120000,
      variableCostPerUnit: 7000,
      marginPerUnit: 5000,
      breakdown: [
        { item: 'Penyusutan slicer, timbangan & heat sealer', amount: 85000, category: 'Tetap' },
        { item: 'Cetak kartu promo & sampel tester', amount: 35000, category: 'Tetap' },
        { item: 'Bahan nabati segar (pisang/singkong pilihan)', amount: 100000, category: 'Variabel' },
        { item: 'Minyak goreng bersih, bumbu & gula', amount: 84000, category: 'Variabel' },
        { item: 'Gas elpiji proporsional batch ini', amount: 24000, category: 'Variabel' },
        { item: 'Standing pouch kraft & stiker label informatif', amount: 72000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Bazar sekolah & sesi free tester kecil agar pembeli langsung merasakan kerenyahan.',
        'Pre-order mingguan ke guru, orang tua, dan alumni sebagai teman minum teh/kopi.',
        'Titip jual rapi di etalase koperasi sekolah dengan label tanggal produksi jelas.',
        'Paket bundel 3 varian rasa hemat untuk oleh-oleh keluarga.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah pouch terjual & pembelian ulang', target: '≥ 85% stok habis dalam 5 hari dengan minimal 30% pembeli mengulang.' },
        { aspect: 'Teknis', indicator: 'Daya simpan, kerenyahan & kekuatan segel', target: 'Tetap renyah ≥ 3 minggu tanpa bau tengik atau bocor kemasan.' },
        { aspect: 'Keuangan', indicator: 'Akurasi HPP & pencatatan kas penjualan', target: 'Laba bersih sesuai proyeksi Rp5.000/pouch dan nota lengkap.' },
      ],
    },
    workedExample:
      'Studi Kasus Kelompok Sari Nabati — "Keripik Pisang Kepok Renyah Rempah (Pouch 100 g)":\n• Target produksi: 40 pouch.\n• Biaya tetap = Rp120.000 (penyusutan peralatan & materi tester).\n• Biaya variabel = 40 × Rp7.000 = Rp280.000.\n• Total biaya produksi = Rp120.000 + Rp280.000 = Rp400.000.\n• HPP per pouch = Rp400.000 ÷ 40 = Rp10.000.\n• Jika margin laba Rp5.000/pouch → Harga Jual = Rp15.000/pouch.\n• Titik Impas (BEP unit) = Rp400.000 ÷ Rp15.000 ≈ 26,67 → dibulatkan 27 pouch.\n• Proyeksi laba bila 40 pouch terjual = (40 × Rp15.000) − Rp400.000 = Rp200.000.',
    reflectionQuestions: [
      'Mengapa makanan wajib didinginkan sempurna sebelum disegel ke dalam kemasan standing pouch?',
      'Sebutkan minimal 4 informasi penting yang harus tercantum pada label kemasan makanan awetan!',
      'Apa langkah pertama yang harus dilakukan bila hasil tester menunjukkan rasa produk terlalu manis atau asin?',
    ],
    practiceTask:
      'Rancang 1 ide produk makanan atau minuman awetan dari bahan nabati lokal Lampung/Way Kanan. Gambarkan desain label kemasannya dan tulis estimasi HPP sederhana untuk 20 kemasan.',
  },
];
