import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 5 Buku Bacaan Siswa Bergambar Resmi — Biologi Kelas X Semester Ganjil
 * Mata Pelajaran: Biologi
 * Kelas X · Fase E · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 * Tema Semester: Hakikat Biologi, Keanekaragaman, dan Mikroorganisme
 *
 * Setiap buku mengulas 1 topik/BAB utama:
 * - Bab 1: Ruang Lingkup Biologi dan Kerja Ilmiah
 * - Bab 2: Keanekaragaman Hayati
 * - Bab 3: Klasifikasi Makhluk Hidup
 * - Bab 4: Virus dan Peranannya
 * - Bab 5: Kingdom Monera (Bakteri dan Archaebacteria)
 */
export const BIOLOGI_KELAS_X_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Ruang Lingkup Biologi dan Kerja Ilmiah
  // =========================================================================
  {
    id: 'ba-biologi-x-ganjil-bab1',
    subjectName: 'Biologi',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Biologi Kelas X (Ganjil)',
    title: 'Ruang Lingkup Biologi dan Kerja Ilmiah',
    bookField: 'Bab 1',
    bookGrade: 'X',
    bookTheme: 'Bab 1 · Tingkat Organisasi Kehidupan & Metode Ilmiah',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mempelajari makhluk hidup dari tingkat molekul hingga bioma, serta memecahkan persoalan biologi melalui langkah metode ilmiah dan sikap ilmiah.',
    coverKey: 'biologi_x_ganjil_bab1',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas X',
    learningObjectives: [
      'Mengurutkan tingkat organisasi kehidupan dari tingkat molekul hingga bioma beserta contohnya.',
      'Mengenal cabang-cabang ilmu biologi (botani, zoologi, mikrobiologi, genetika, ekologi) dan manfaatnya.',
      'Menerapkan langkah-langkah metode ilmiah secara runtut untuk memecahkan masalah sehari-hari.',
      'Membedakan variabel bebas, variabel terikat, dan variabel kontrol dalam suatu rancangan eksperimen.',
    ],
    summary:
      'Dari untaian DNA tak kasatmata di dalam satu sel hingga luasnya hutan hujan tropis tempat gajah dan harimau hidup, Biologi membuka jendela keajaiban kehidupan. Pada bab pembuka ini, kamu diajak mengenali peta besar kehidupan sekaligus berlatih berpikir tajam seperti seorang peneliti muda!',
    sections: [
      {
        heading: '1. Tingkat Organisasi Kehidupan (Molekul hingga Bioma)',
        body:
          'Biologi memelajari kehidupan secara berjenjang dari unit terkecil hingga skala planet:\n\n1) Molekul (DNA, protein, air) → 2) Sel (unit kehidupan terkecil) → 3) Jaringan (kumpulan sel sejenis) → 4) Organ (jantung, daun) → 5) Sistem Organ (pencernaan, pernapasan) → 6) Individu (satu organisme utuh) → 7) Populasi (sekumpulan individu sejenis) → 8) Komunitas (berbagai populasi berinteraksi) → 9) Ekosistem (komunitas + lingkungan abiotik) → 10) Bioma (ekosistem raksasa berciri iklim khas, seperti hutan hujan tropis atau sabana).',
        highlights: [
          'Mikro: Molekul → Sel → Jaringan → Organ',
          'Makro: Individu → Populasi → Komunitas',
          'Global: Ekosistem → Bioma → Biosfer',
        ],
        imageCaption: 'Mikroskop dan bola kaca memperlihatkan jenjang kehidupan dari DNA hingga bioma hutan hujan',
      },
      {
        heading: '2. Cabang Ilmu Biologi & Perannya',
        body:
          'Karena cakupannya sangat luas, biologi berkembang menjadi banyak cabang khusus:\n• Sitologi (sel) · Histologi (jaringan) · Anatomi (struktur dalam) · Fisiologi (fungsi organ).\n• Genetika (pewarisan sifat) · Mikrobiologi (mikroorganisme) · Ekologi (hubungan dengan lingkungan).\n• Botani (tumbuhan) · Zoologi (hewan) · Bioteknologi (pemanfaatan organisme untuk produk berguna).\n\nPeran nyatanya ada di mana-mana: vaksin dan obat modern, bibit padi unggul tahan hama, konservasi satwa langka, hingga pengolahan limbah ramah lingkungan.',
        highlights: [
          'Botani, Zoologi, Mikrobiologi & Ekologi',
          'Genetika & Bioteknologi Masa Depan',
          'Menjawab Tantangan Kesehatan & Pangan',
        ],
        imageCaption: 'Cabang biologi saling melengkapi untuk menjaga kesehatan manusia dan kelestarian bumi',
      },
      {
        heading: '3. Langkah-Langkah Metode Ilmiah',
        body:
          'Seorang peneliti memecahkan masalah secara sistematis menggunakan metode ilmiah:\n\n1) Observasi: mengamati gejala alam secara teliti.\n2) Perumusan Masalah: menyusun pertanyaan jelas (biasanya diawali "Bagaimana" atau "Mengapa").\n3) Penyusunan Hipotesis: dugaan jawaban sementara berdasarkan kajian pustaka.\n4) Eksperimen: merancang percobaan terkendali untuk menguji hipotesis.\n5) Analisis Data: mengolah hasil ukur dalam tabel/grafik secara objektif.\n6) Penarikan Kesimpulan: menentukan apakah hipotesis diterima atau ditolak, lalu mengomunikasikan hasilnya.',
        highlights: [
          'Observasi → Masalah → Hipotesis',
          'Eksperimen → Analisis Data → Kesimpulan',
          'Harus Objektif & Dapat Diuji Ulang',
        ],
        imageCaption: 'Metode ilmiah membimbing kita membedakan dugaan pribadi dari fakta hasil pengujian nyata',
      },
      {
        heading: '4. Variabel Penelitian & Keselamatan Kerja Lab',
        body:
          'Agar hasil eksperimen adil dan sahih, kenali tiga jenis variabel:\n• Variabel Bebas: faktor yang sengaja diubah/diuji (misal: jumlah cahaya matahari).\n• Variabel Terikat: hasil yang diamati/diukur (misal: tinggi kecambah).\n• Variabel Kontrol: faktor yang dibuat sama di semua perlakuan (misal: jenis biji, volume air, tanah).\n\nSelalu patuhi aturan K3 laboratorium: kenakan jas lab, baca label bahan, jangan mencicipi zat, dan cuci tangan setelah praktikum.',
        highlights: [
          'Bebas (Diubah) · Terikat (Diukur) · Kontrol (Sama)',
          'Sikap Ilmiah: Jujur, Teliti & Rasa Ingin Tahu',
          'Patuhi Prosedur Keselamatan Laboratorium',
        ],
        imageCaption: 'Pengendalian variabel yang disiplin menghasilkan data percobaan yang dapat dipercaya',
      },
    ],
    artCards: [
      {
        badge: 'Hierarki',
        title: 'Molekul ke Bioma',
        detail: 'Sepuluh tingkat organisasi kehidupan yang saling terhubung dari skala seluler hingga global.',
      },
      {
        badge: 'Proses',
        title: '6 Langkah Ilmiah',
        detail: 'Observasi, rumusan masalah, hipotesis, eksperimen, analisis data, dan penarikan kesimpulan.',
      },
      {
        badge: 'Eksperimen',
        title: '3 Variabel Utama',
        detail: 'Membedakan variabel bebas, terikat, dan kontrol agar kesimpulan percobaan tidak bias.',
      },
    ],
    keyConcepts: [
      { term: 'Sel', definition: 'Unit struktural dan fungsional terkecil penyusun makhluk hidup.' },
      { term: 'Bioma', definition: 'Ekoregion daratan luas yang ditandai kesamaan iklim dan komunitas tumbuhan dominan.' },
      { term: 'Hipotesis', definition: 'Dugaan sementara yang logis dan dapat diuji melalui percobaan ilmiah.' },
      { term: 'Variabel Bebas', definition: 'Faktor yang sengaja dimanipulasi peneliti untuk melihat pengaruhnya.' },
      { term: 'Variabel Terikat', definition: 'Gejala atau angka yang diukur sebagai respons dari perubahan variabel bebas.' },
      { term: 'Variabel Kontrol', definition: 'Kondisi yang dijaga tetap sama agar pengujian berjalan adil.' },
    ],
    workedExample:
      'Contoh Rancangan Ilmiah — Pertumbuhan Kecambah Kacang Hijau:\n• Masalah: Apakah intensitas cahaya memengaruhi tinggi kecambah kacang hijau?\n• Hipotesis: Kecambah di tempat gelap tumbuh lebih tinggi (etiolasi) dibanding di tempat terang.\n• Variabel bebas: lokasi cahaya (terang vs gelap).\n• Variabel terikat: tinggi batang kecambah (cm) selama 7 hari.\n• Variabel kontrol: jenis biji, kapas basah, volume air, dan suhu ruang.',
    reflectionQuestions: [
      'Mengapa hipotesis tidak boleh disebut sebagai kesimpulan sebelum dilakukan eksperimen?',
      'Sebutkan perbedaan antara populasi dan komunitas di ekosistem halaman sekolahmu!',
      'Apa yang terjadi jika dalam suatu percobaan tidak ada variabel kontrol?',
    ],
    practiceTask:
      'Pilih satu fenomena sederhana di rumah (misalnya: pisang cepat matang di dalam wadah tertutup dibanding terbuka). Susun kerangka kerja ilmiah singkat meliputi rumusan masalah, hipotesis, variabel bebas, variabel terikat, dan variabel kontrolnya.',
  },

  // =========================================================================
  // BAB 2 — Keanekaragaman Hayati
  // =========================================================================
  {
    id: 'ba-biologi-x-ganjil-bab2',
    subjectName: 'Biologi',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Biologi Kelas X (Ganjil)',
    title: 'Keanekaragaman Hayati',
    bookField: 'Bab 2',
    bookGrade: 'X',
    bookTheme: 'Bab 2 · Tingkat Gen, Jenis, Ekosistem & Konservasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengenal keanekaragaman hayati tingkat gen, jenis, dan ekosistem serta pelestariannya melalui konservasi in situ dan ex situ.',
    coverKey: 'biologi_x_ganjil_bab2',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas X',
    learningObjectives: [
      'Membedakan keanekaragaman hayati tingkat gen, jenis (spesies), dan ekosistem beserta contoh Indonesia.',
      'Menjelaskan kekayaan flora dan fauna khas Indonesia (tipe Asiatis, peralihan/Wallacea, dan Australis).',
      'Mengidentifikasi ancaman terhadap kelestarian keanekaragaman hayati.',
      'Membedakan upaya pelestarian konservasi in situ dan ex situ beserta contoh lokasinya.',
    ],
    summary:
      'Indonesia adalah salah satu negara megabiodiversitas terbesar di dunia! Dari harimau sumatra dan bunga rafflesia di barat hingga cenderawasih di timur, kekayaan hayati ini adalah harta tak ternilai yang menopang pangan, obat, dan keseimbangan iklim kita.',
    sections: [
      {
        heading: '1. Tiga Tingkatan Keanekaragaman Hayati',
        body:
          'Keanekaragaman hayati (biodiversitas) terbagi menjadi tiga tingkatan:\n\n• Tingkat Gen: variasi sifat dalam SATU spesies (contoh: mangga arumanis, manalagi, dan golek; beragam warna mawar atau ras anjing).\n• Tingkat Jenis (Spesies): perbedaan antarspesies yang berbeda (contoh: harimau, singa, dan kucing dalam famili Felidae; kelapa, aren, dan pinang).\n• Tingkat Ekosistem: keragaman interaksi komunitas dengan lingkungannya (contoh: ekosistem hutan hujan tropis, terumbu karang, mangrove, sabana, dan sungai).',
        highlights: [
          'Gen: Variasi dalam 1 Spesies',
          'Jenis: Perbedaan Antarspesies',
          'Ekosistem: Keragaman Habitat & Interaksi',
        ],
        imageCaption: 'Hutan hujan tropis Indonesia menyimpan ratusan spesies flora dan fauna yang saling bergantung',
      },
      {
        heading: '2. Persebaran Flora & Fauna Indonesia',
        body:
          'Garis Wallace dan Weber membagi persebaran fauna Indonesia menjadi tiga wilayah unik:\n\n• Barat (Asiatis): Sumatra, Jawa, Kalimantan — harimau sumatra, badak bercula satu, orangutan, gajah, dan bunga Rafflesia arnoldii.\n• Tengah (Peralihan / Wallacea): Sulawesi & Nusa Tenggara — komodo, anoa, babirusa, burung maleo.\n• Timur (Australis): Papua & Maluku — burung cenderawasih, kasuari, kanguru pohon.\n\nProvinsi Lampung sendiri memiliki Taman Nasional Way Kambas yang menjadi benteng terakhir gajah sumatra dan badak sumatra!',
        highlights: [
          'Asiatis · Peralihan (Wallacea) · Australis',
          'Satwa Endemik Khas Nusantara',
          'Way Kambas: Kebanggaan Konservasi Lampung',
        ],
        imageCaption: 'Harimau sumatra, burung rangkong, anggrek, dan rafflesia mencerminkan kekayaan hayati Nusantara',
      },
      {
        heading: '3. Ancaman terhadap Biodiversitas',
        body:
          'Sejumlah faktor mengancam punahnya spesies unik:\n• Kerusakan dan fragmentasi habitat akibat alih fungsi hutan tak terkendali.\n• Perburuan liar serta perdagangan satwa dilindungi.\n• Pencemaran air, tanah, dan udara.\n• Perubahan iklim global dan masuknya spesies invasif asing yang mendesak spesies lokal.',
        highlights: [
          'Alih Fungsi Habitat & Perburuan Liar',
          'Pencemaran & Spesies Invasif',
          'Kepunahan Mengganggu Rantai Makanan',
        ],
        imageCaption: 'Menjaga kelestarian hutan sama artinya melindungi mata air, iklim, dan masa depan satwa',
      },
      {
        heading: '4. Konservasi In Situ & Ex Situ',
        body:
          'Pelestarian keanekaragaman hayati ditempuh melalui dua jalur:\n\n• Konservasi In Situ: pelestarian makhluk hidup DI HABITAT ASLINYA.\n  Contoh: Taman Nasional Way Kambas (Lampung), TN Ujung Kulon, TN Komodo, Cagar Alam, dan Suaka Margasatwa.\n• Konservasi Ex Situ: pelestarian DI LUAR HABITAT ASLINYA untuk perlindungan intensif & pengembangbiakan.\n  Contoh: Kebun Raya Bogor, kebun binatang, taman safari, penangkaran penyu, dan bank benih/biji.',
        highlights: [
          'In Situ = Di Habitat Asli (Taman Nasional)',
          'Ex Situ = Di Luar Habitat Asli (Kebun Raya)',
          'Keduanya Saling Melengkapi untuk Cegah Punah',
        ],
        imageCaption: 'Taman nasional dan kebun raya bersinergi melestarikan spesies langka untuk generasi mendatang',
      },
    ],
    artCards: [
      {
        badge: '3 Level',
        title: 'Gen, Jenis & Ekosistem',
        detail: 'Mulai dari variasi pisang/mangga, perbedaan harimau vs kucing, hingga terumbu karang & hutan.',
      },
      {
        badge: 'Nusantara',
        title: '3 Zona Biogeografi',
        detail: 'Asiatis, Wallacea (Peralihan), dan Australis menjadikan Indonesia kaya satwa endemik.',
      },
      {
        badge: 'Lestari',
        title: 'In Situ vs Ex Situ',
        detail: 'Konservasi langsung di habitat asli (Way Kambas) dan di luar habitat asli (Kebun Raya).',
      },
    ],
    keyConcepts: [
      { term: 'Keanekaragaman Gen', definition: 'Variasi susunan genetik antarindividu di dalam satu spesies yang sama.' },
      { term: 'Keanekaragaman Jenis', definition: 'Keberagaman berbagai spesies makhluk hidup yang menempati suatu wilayah.' },
      { term: 'Spesies Endemik', definition: 'Organisme unik yang hanya ditemukan secara alami di wilayah geografis tertentu.' },
      { term: 'Garis Wallace', definition: 'Garis khayal pemisah persebaran fauna tipe Asiatis dan peralihan (Wallacea).' },
      { term: 'Konservasi In Situ', definition: 'Upaya pelestarian flora dan fauna di dalam habitat alaminya sendiri.' },
      { term: 'Konservasi Ex Situ', definition: 'Upaya perlindungan dan pembiakan spesies di luar habitat alaminya.' },
    ],
    workedExample:
      'Latihan Mengklasifikasikan Contoh Biodiversitas:\n• Padi IR64, padi pandan wangi, dan padi rojolele → Tingkat GEN (masih 1 spesies Oryza sativa).\n• Padi, jagung, dan gandum → Tingkat JENIS (berbeda spesies).\n• Sawah, sungai irigasi, dan hutan bambu di sekitar desa → Tingkat EKOSISTEM.',
    reflectionQuestions: [
      'Mengapa hilangnya satu spesies kunci (misalnya lebah penyerbuk) dapat mengancam ketersediaan pangan manusia?',
      'Kapan konservasi ex situ lebih diperlukan dibandingkan konservasi in situ?',
      'Apa langkah sederhana yang bisa dilakukan pelajar untuk mendukung pelestarian hayati di daerahnya?',
    ],
    practiceTask:
      'Amati halaman rumah atau lingkungan sekolahmu. Temukan masing-masing 2 contoh keanekaragaman tingkat gen, 2 contoh tingkat jenis, dan 2 contoh ekosistem mikro/lokal (misalnya kolam, kebun, selokan berumput), lalu catat dalam bentuk tabel foto/sketsa.',
  },

  // =========================================================================
  // BAB 3 — Klasifikasi Makhluk Hidup
  // =========================================================================
  {
    id: 'ba-biologi-x-ganjil-bab3',
    subjectName: 'Biologi',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Biologi Kelas X (Ganjil)',
    title: 'Klasifikasi Makhluk Hidup',
    bookField: 'Bab 3',
    bookGrade: 'X',
    bookTheme: 'Bab 3 · Binomial Nomenklatur, Urutan Takson & Kunci Determinasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Tujuan pengelompokan makhluk hidup, sistem tata nama ganda (binomial nomenklatur), serta urutan takson dari Kingdom hingga Spesies.',
    coverKey: 'biologi_x_ganjil_bab3',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas X',
    learningObjectives: [
      'Menjelaskan tujuan dan manfaat klasifikasi makhluk hidup berdasarkan persamaan dan perbedaan ciri.',
      'Mengurutkan tingkatan takson hewan dan tumbuhan dari tertinggi (Kingdom) hingga terendah (Spesies).',
      'Menuliskan nama ilmiah sesuai kaidah binomial nomenklatur yang digagas Carolus Linnaeus.',
      'Mengenal dasar sistem klasifikasi 5 kingdom (Whittaker) dan penggunaan kunci determinasi sederhana.',
    ],
    summary:
      'Ada jutaan spesies makhluk hidup di Bumi! Tanpa sistem penamaan dan pengelompokan universal, para ilmuwan di Indonesia dan Brasil akan bingung menyebut buah atau burung yang sama. Itulah kejeniusan taksonomi: memberi setiap makhluk hidup alamat ilmiah yang jelas.',
    sections: [
      {
        heading: '1. Tujuan & Dasar Klasifikasi',
        body:
          'Klasifikasi (taksonomi) adalah proses mengelompokkan makhluk hidup secara sistematis berdasarkan persamaan dan perbedaan ciri morfologi, anatomi, fisiologi, hingga genetika.\n\nTujuannya:\n• Mempermudah pengenalan, pembandingan, dan pembelajaran jutaan spesies.\n• Mengetahui hubungan kekerabatan antarorganisme.\n• Memberi nama ilmiah tunggal yang berlaku secara internasional.',
        highlights: [
          'Dikelompokkan Berdasar Persamaan & Perbedaan',
          'Menunjukkan Hubungan Kekerabatan',
          'Bahasa Ilmiah Tunggal Seluruh Dunia',
        ],
        imageCaption: 'Taksonomi menyusun keragaman hayati yang sangat luas ke dalam struktur yang teratur',
      },
      {
        heading: '2. Urutan Takson (Kingdom hingga Spesies)',
        body:
          'Urutan tingkatan takson dari yang tertinggi (anggota paling banyak, persamaan ciri paling sedikit) hingga terendah (anggota paling spesifik, persamaan ciri paling banyak):\n\n1) Kingdom / Regnum (Kerajaan)\n2) Filum (untuk hewan) / Divisio (untuk tumbuhan)\n3) Kelas (Classis)\n4) Ordo (Bangsa)\n5) Famili (Suku)\n6) Genus (Marga)\n7) Spesies (Jenis)',
        highlights: [
          'Kingdom → Filum/Divisio → Kelas → Ordo',
          'Famili → Genus → Spesies',
          'Makin ke Bawah, Ciri Makin Mirip',
        ],
        imageCaption: 'Piramida takson menunjukkan penyempitan kelompok dari Kingdom hingga satu Spesies unik',
      },
      {
        heading: '3. Tata Nama Ganda (Binomial Nomenklatur)',
        body:
          'Carolus Linnaeus merumuskan aturan penamaan ilmiah dua kata berbahasa Latin/dilatinkan:\n\n• Kata pertama menunjukkan GENUS → huruf awal ditulis KAPITAL.\n• Kata kedua menunjukkan penunjuk SPESIES → huruf awal ditulis kecil.\n• Kedua kata dicetak MIRING (italic) atau digarisbawahi terpisah saat ditulis tangan.\n\nContoh tepat:\n• Oryza sativa (padi) · Mangifera indica (mangga).\n• Panthera tigris (harimau) · Homo sapiens (manusia).',
        highlights: [
          '2 Kata Latin: Genus + Spesies',
          'Huruf Pertama Kapital, Kata Kedua Kecil',
          'Cetak Miring / Garis Bawah Terpisah',
        ],
        imageCaption: 'Aturan binomial nomenklatur mencegah kerancuan akibat perbedaan nama daerah di tiap negara',
      },
      {
        heading: '4. Sistem 5 Kingdom & Kunci Determinasi',
        body:
          'Robert Whittaker mengusulkan sistem 5 Kingdom yang luas digunakan di sekolah:\n1) Monera (prokariotik uniseluler: bakteri).\n2) Protista (eukariotik sederhana).\n3) Fungi (jamur heterotrof berdinding kitin).\n4) Plantae (tumbuhan autotrof berklorofil).\n5) Animalia (hewan heterotrof multiseluler).\n\nUntuk mengidentifikasi spesies tak dikenal di lapangan, kita memakai kunci determinasi (dikotomi) berisi pasangan pernyataan berlawanan (1a/1b, 2a/2b).',
        highlights: [
          '5 Kingdom: Monera, Protista, Fungi, Plantae, Animalia',
          'Kunci Determinasi: Pilihan Berpasangan',
          'Memudahkan Identifikasi Spesies Baru',
        ],
        imageCaption: 'Kunci dikotomi membimbing siswa mengenali kelompok makhluk hidup langkah demi langkah',
      },
    ],
    artCards: [
      {
        badge: '7 Tingkat',
        title: 'Urutan Takson',
        detail: 'Kingdom, Filum/Divisio, Kelas, Ordo, Famili, Genus, hingga Spesies.',
      },
      {
        badge: 'Penamaan',
        title: 'Binomial Nomenklatur',
        detail: 'Format dua kata miring: Genus berhuruf kapital dan spesies berhuruf kecil.',
      },
      {
        badge: 'Identifikasi',
        title: '5 Kingdom & Dikotomi',
        detail: 'Pengelompokan Whittaker beserta kunci determinasi untuk melacak identitas spesies.',
      },
    ],
    keyConcepts: [
      { term: 'Taksonomi', definition: 'Cabang biologi yang mempelajari pengelompokan dan penamaan makhluk hidup.' },
      { term: 'Takson', definition: 'Kelompok atau tingkatan hierarkis makhluk hidup dalam klasifikasi.' },
      { term: 'Binomial Nomenklatur', definition: 'Sistem penamaan ilmiah dua kata berbahasa Latin yang terdiri atas Genus dan penunjuk spesies.' },
      { term: 'Filum / Divisio', definition: 'Tingkat takson di bawah Kingdom; Filum dipakai untuk hewan dan Divisio untuk tumbuhan.' },
      { term: 'Kunci Determinasi', definition: 'Daftar ciri berpasangan berlawanan untuk mengidentifikasi nama suatu organisme.' },
      { term: 'Carolus Linnaeus', definition: 'Ilmuwan Swedia yang dijuluki Bapak Taksonomi modern.' },
    ],
    workedExample:
      'Contoh Pemeriksaan Nama Ilmiah & Kekerabatan:\n• Padi: Oryza sativa  ·  Jagung: Zea mays  ·  Padi liar: Oryza rufipogon.\n1) Penulisan yang benar menggunakan cetak miring (huruf awal kata pertama besar, kata kedua kecil).\n2) Padi lebih berkerabat dekat dengan padi liar dibanding jagung karena keduanya berada pada Genus yang sama (Oryza).',
    reflectionQuestions: [
      'Mengapa dua organisme yang berada pada satu Genus pasti memiliki lebih banyak persamaan ciri daripada yang hanya satu Kelas?',
      'Mengapa nama ilmiah menggunakan bahasa Latin yang sudah tidak berubah lagi di percakapan harian?',
      'Mana yang benar: "Mangifera Indica", "mangifera indica", atau "Mangifera indica"? Jelaskan alasannya!',
    ],
    practiceTask:
      'Cari nama ilmiah lengkap 5 makhluk hidup di sekitarmu (misal: singkong, pisang, ayam, kucing, bunga sepatu). Tuliskan nama daerah, nama ilmiah sesuai kaidah binomial nomenklatur, serta Kingdom dan Filum/Divisio masing-masing!',
  },

  // =========================================================================
  // BAB 4 — Virus dan Peranannya
  // =========================================================================
  {
    id: 'ba-biologi-x-ganjil-bab4',
    subjectName: 'Biologi',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · Biologi Kelas X (Ganjil)',
    title: 'Virus dan Peranannya',
    bookField: 'Bab 4',
    bookGrade: 'X',
    bookTheme: 'Bab 4 · Struktur, Siklus Litik-Lisogenik, Vaksin & Terapi Gen',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengenal sifat unik virus, reproduksi siklus litik dan lisogenik, pencegahan penyakit akibat virus, serta perannya dalam pembuatan vaksin dan terapi gen.',
    coverKey: 'biologi_x_ganjil_bab4',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas X',
    learningObjectives: [
      'Menjelaskan ciri unik virus sebagai peralihan antara benda mati dan makhluk hidup (aseluler).',
      'Mengidentifikasi struktur dasar tubuh virus (kapsid, materi genetik DNA/RNA, sampul lipid).',
      'Membandingkan tahapan siklus reproduksi litik dan lisogenik pada bakteriofag.',
      'Menganalisis peran merugikan virus (penyakit) sekaligus peran menguntungkannya (vaksin dan terapi gen).',
    ],
    summary:
      'Ukuran virus puluhan hingga ratusan kali lebih kecil dari bakteri—begitu mungil hingga hanya tampak lewat mikroskop elektron! Meski tak punya sel dan tidak bisa makan sendiri, virus mampu menggemparkan dunia sekaligus menjadi alat canggih kedokteran modern.',
    sections: [
      {
        heading: '1. Ciri Unik & Struktur Tubuh Virus',
        body:
          'Virus dianggap sebagai organisme peralihan (metaorganisme) karena bersifat:\n• Seperti benda mati: dapat dikristalkan dan tidak melakukan metabolisme di luar sel.\n• Seperti makhluk hidup: memiliki asam nukleat (DNA ATAU RNA, tidak pernah keduanya) dan dapat bereproduksi di dalam sel inang hidup.\n\nStruktur dasar virus:\n• Materi genetik (DNA atau RNA) di inti.\n• Kapsid (selubung protein pelindung).\n• Pada beberapa virus (misalnya influenza, HIV, SARS-CoV-2) terdapat sampul/envelope lipid berpaku protein (spike) untuk menempel pada sel inang.',
        highlights: [
          'Aseluler & Parasit Obligat Intraseluler',
          'Hanya Punya DNA atau RNA Saja',
          'Kapsid Protein + Sampul Lipid (Sebagian)',
        ],
        imageCaption: 'Ilustrasi mikroskopik bakteriofag dan kapsid virus dikelilingi membran lipid sel inang',
      },
      {
        heading: '2. Siklus Litik (Cepat & Memecah Inang)',
        body:
          'Virus hanya bisa berkembang biak dengan membajak mesin sel inang. Pada siklus litik, sel inang akhirnya mati pecah (lisis). Lima tahapnya:\n\n1) Adsorpsi: virus menempel pada reseptor dinding sel inang.\n2) Penetrasi/Injeksi: materi genetik virus masuk ke dalam sel.\n3) Sintesis/Replikasi: sel inang dipaksa membuat banyak salinan DNA/RNA dan kapsid virus.\n4) Perakitan: bagian-bagian virus dirakit menjadi virion baru.\n5) Lisis: sel inang pecah dan ratusan virus baru keluar mencari inang lain.',
        highlights: [
          '5 Tahap: Adsorpsi → Injeksi → Sintesis → Rakit → Lisis',
          'Berlangsung Cepat & Mematikan Sel Inang',
          'Menghasilkan Ratusan Partikel Virus Baru',
        ],
        imageCaption: 'Siklus litik mengambil alih sel inang hingga pecah melepaskan virion baru',
      },
      {
        heading: '3. Siklus Lisogenik (Menyisip & Tenang)',
        body:
          'Berbeda dengan siklus litik, pada siklus lisogenik sel inang tidak langsung pecah:\n\n• Setelah adsorpsi dan injeksi, DNA virus MENYISIP ke dalam kromosom sel inang membentuk profag (keadaan dorman/tenang).\n• Saat sel inang membelah diri, profag ikut tergandakan ke sel-sel anakan secara damai.\n• Sewaktu-waktu jika daya tahan sel inang melemah atau terkena pemicu stres, profag dapat lepas dan beralih masuk ke siklus litik.',
        highlights: [
          'DNA Virus Menyisip Membentuk Profag',
          'Inang Tidak Langsung Mati',
          'Bisa Beralih ke Siklus Litik',
        ],
        imageCaption: 'Pada siklus lisogenik, materi genetik virus bersembunyi dan ikut membelah bersama sel inang',
      },
      {
        heading: '4. Peran Merugikan & Menguntungkan Virus',
        body:
          'Merugikan (penyebab penyakit):\n• Pada manusia: influenza, demam berdarah (dengue), hepatitis, campak, HIV/AIDS, COVID-19.\n• Pada tumbuhan & hewan: TMV (mozaik tembakau), flu burung, rabies.\n• Pencegahan: vaksinasi, cuci tangan sabun, gizi seimbang, istirahat cukup, dan protokol kesehatan.\n\nMenguntungkan (bioteknologi & medis):\n• Pembuatan vaksin (melatih sistem imun mengenali antigen tanpa sakit parah).\n• Terapi gen: virus yang telah dijinakkan dipakai sebagai "kurir" pembawa gen sehat.\n• Pengendalian hama serangga alami (baculovirus) dan produksi interferon.',
        highlights: [
          'Penyakit: Influenza, Dengue, HIV, COVID-19',
          'Manfaat: Vaksin, Terapi Gen & Interferon',
          'Cegah dengan Imunitas & Vaksinasi',
        ],
        imageCaption: 'Vaksin memanfaatkan sifat virus yang dilemahkan untuk melatih benteng kekebalan tubuh',
      },
    ],
    artCards: [
      {
        badge: 'Struktur',
        title: 'Kapsid + DNA/RNA',
        detail: 'Bersifat aseluler dan parasit obligat karena hanya aktif di dalam sel inang hidup.',
      },
      {
        badge: 'Reproduksi',
        title: 'Litik vs Lisogenik',
        detail: 'Litik langsung memecah inang; lisogenik menyisip sebagai profag yang ikut membelah.',
      },
      {
        badge: 'Manfaat',
        title: 'Vaksin & Terapi Gen',
        detail: 'Di balik risikonya, virus berperan besar dalam vaksinasi modern dan pengantaran gen sehat.',
      },
    ],
    keyConcepts: [
      { term: 'Kapsid', definition: 'Selubung protein yang melindungi materi genetik di dalam tubuh virus.' },
      { term: 'Bakteriofag', definition: 'Jenis virus berbentuk mirip jarum suntik berkaki yang menginfeksi bakteri.' },
      { term: 'Siklus Litik', definition: 'Siklus reproduksi virus yang berakhir dengan pecah dan matinya sel inang.' },
      { term: 'Profag', definition: 'DNA virus yang menyisip stabil ke dalam kromosom bakteri saat siklus lisogenik.' },
      { term: 'Vaksin', definition: 'Sediaan biologis yang melatih sistem kekebalan tubuh mengenali dan melawan patogen.' },
      { term: 'Terapi Gen', definition: 'Pengobatan penyakit genetik dengan menyisipkan gen normal menggunakan vektor virus jinak.' },
    ],
    workedExample:
      'Mengapa Antibiotik Tidak Mempan Mengobati Flu?\nAntibiotik bekerja dengan merusak dinding sel, ribosom, atau metabolisme aktif BAKTERI. Karena virus tidak memiliki dinding sel, tidak punya ribosom sendiri, dan tidak bermetabolisme di luar sel, antibiotik tidak efektif melawan flu atau COVID-19. Obat yang tepat adalah istirahat, hidrasi, antivirus khusus (bila dianjurkan dokter), serta pencegahan melalui vaksin.',
    reflectionQuestions: [
      'Mengapa virus tidak digolongkan ke dalam satu pun dari 5 Kingdom makhluk hidup?',
      'Apa perbedaan utama nasib sel inang pada akhir siklus litik dan siklus lisogenik?',
      'Mengapa mencuci tangan dengan sabun efektif melumpuhkan virus bersampul lipid seperti influenza?',
    ],
    practiceTask:
      'Buat diagram alur perbandingan sederhana (berdampingan) antara Siklus Litik dan Siklus Lisogenik pada kertas gambarmu. Beri warna berbeda pada bagian DNA virus dan DNA sel inang agar mudah diingat.',
  },

  // =========================================================================
  // BAB 5 — Kingdom Monera (Bakteri dan Archaebacteria)
  // =========================================================================
  {
    id: 'ba-biologi-x-ganjil-bab5',
    subjectName: 'Biologi',
    chapterNumber: 5,
    chapterLabel: 'Bab 5 · Biologi Kelas X (Ganjil)',
    title: 'Kingdom Monera (Bakteri dan Archaebacteria)',
    bookField: 'Bab 5',
    bookGrade: 'X',
    bookTheme: 'Bab 5 · Sel Prokariotik, Fermentasi, Siklus Nitrogen & Patogen',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengenal organisme bersel satu prokariotik (Bakteri dan Archaebacteria), cara hidupnya, peran penting dalam dekomposisi & pangan fermentasi, serta bakteri patogen.',
    coverKey: 'biologi_x_ganjil_bab5',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas X',
    learningObjectives: [
      'Menjelaskan ciri utama sel prokariotik dan membedakan Eubacteria dengan Archaebacteria.',
      'Mengenal struktur sel bakteri (dinding sel, kapsul, membran, ribosom, nukleoid, plasmid, flagela) serta bentuk dasarnya.',
      'Menganalisis peran menguntungkan bakteri dalam dekomposisi, siklus nitrogen, dan fermentasi pangan.',
      'Mengidentifikasi contoh bakteri patogen beserta cara pencegahan penularannya.',
    ],
    summary:
      'Jauh sebelum tumbuhan dan manusia hadir di Bumi, bakteri telah menguasai planet ini! Meski hanya bersel satu tanpa membran inti, merekalah pahlawan tak terlihat pembuat yogurt, nata de coco, penyubur akar kacang-kacangan, sekaligus penjaga daur kehidupan.',
    sections: [
      {
        heading: '1. Ciri Prokariotik: Eubacteria vs Archaebacteria',
        body:
          'Kingdom Monera mencakup organisme bersel satu (uniseluler) bersifat PROKARIOTIK—artinya belum memiliki membran inti sel sehingga DNA-nya berada langsung di sitoplasma (area nukleoid).\n\nMonera terbagi dua kelompok besar:\n• Eubacteria (Bakteri sejati): dinding sel mengandung peptidoglikan; hidup di tanah, air, udara, hingga usus manusia.\n• Archaebacteria (Bakteri purba): dinding sel tanpa peptidoglikan; tahan hidup di kondisi ekstrem (kawah vulkanik panas/termoasidofil, danau super asin/halofil, rawa tanpa oksigen/metanogen).',
        highlights: [
          'Prokariotik = Tanpa Membran Inti Sel',
          'Eubacteria: Dinding Peptidoglikan',
          'Archaebacteria: Hidup di Lingkungan Ekstrem',
        ],
        imageCaption: 'Penampang sel bakteri memperlihatkan nukleoid, plasmid, ribosom, kapsul, dan flagela penggerak',
      },
      {
        heading: '2. Struktur & Bentuk Dasar Bakteri',
        body:
          'Struktur sel bakteri terdiri atas:\n• Kapsul (lapisan lendir pelindung), Dinding Sel (pemberi bentuk), dan Membran Plasma.\n• Sitoplasma, Ribosom (sintesis protein), Nukleoid (DNA utama), dan Plasmid (DNA melingkar kecil ekstra).\n• Flagela (alat gerak) dan Pili (rambut halus penempel).\n\nTiga bentuk utama bakteri:\n• Kokus (bulat): tunggal, berantai (Streptococcus), bergerombol (Staphylococcus).\n• Basil (batang): tunggal (E. coli), rantai.\n• Spirilum (spiral/berombak).',
        highlights: [
          'DNA Utama (Nukleoid) + Plasmid Melingkar',
          '3 Bentuk: Kokus (Bulat), Basil (Batang), Spiral',
          'Reproduksi Cepat via Pembelahan Biner',
        ],
        imageCaption: 'Plasmid bakteri menjadi alat penting dalam rekayasa genetika pembuatan insulin modern',
      },
      {
        heading: '3. Peran Menguntungkan: Alam & Pangan Fermentasi',
        body:
          'Sebagian besar bakteri justru sangat berjasa bagi kehidupan!\n\nDi alam:\n• Dekomposer: menguraikan bangkai dan daun kering menjadi unsur hara tanah.\n• Siklus Nitrogen: bakteri Rhizobium pada bintil akar kacang-kacangan mengikat nitrogen udara menjadi pupuk alami.\n\nDi industri pangan (fermentasi):\n• Lactobacillus bulgaricus → yogurt.\n• Acetobacter xylinum → nata de coco (selulosa kenyal dari air kelapa).\n• Acetobacter aceti → cuka.\n• Escherichia coli di usus besar → membantu sintesis vitamin K.',
        highlights: [
          'Rhizobium: Pengikat Nitrogen Alami',
          'Lactobacillus (Yogurt) · A. xylinum (Nata de Coco)',
          'Dekomposer Penjaga Kesuburan Tanah',
        ],
        imageCaption: 'Bakteri fermentasi mengolah susu dan air kelapa menjadi pangan sehat kaya manfaat',
      },
      {
        heading: '4. Bakteri Patogen & Pencegahan Penyakit',
        body:
          'Sebagian kecil bakteri bersifat patogen (menimbulkan penyakit):\n• Mycobacterium tuberculosis → TBC (tuberkulosis).\n• Salmonella typhi → demam tifoid (tifus).\n• Vibrio cholerae → kolera.\n• Clostridium tetani → tetanus.\n\nPencegahan: menjaga sanitasi air dan makanan, memasak hingga matang, cuci tangan pakai sabun, imunisasi (BCG, DPT), serta menggunakan antibiotik HANYA sesuai resep dokter agar bakteri tidak menjadi kebal (resistensi antibiotik).',
        highlights: [
          'Patogen: TBC, Tifus, Kolera & Tetanus',
          'Cegah: Sanitasi, Higienis & Vaksin',
          'Gunakan Antibiotik Sesuai Resep Dokter',
        ],
        imageCaption: 'Disiplin kebersihan dan penggunaan antibiotik bijak mencegah penyebaran bakteri kebal obat',
      },
    ],
    artCards: [
      {
        badge: 'Sel',
        title: 'Prokariotik',
        detail: 'Tidak memiliki membran inti sel; DNA berada bebas di wilayah nukleoid beserta plasmid kecil.',
      },
      {
        badge: 'Jasa',
        title: 'Pangan & Ekosistem',
        detail: 'Membuat yogurt, nata de coco, cuka, vitamin K usus, dan menyuburkan tanah lewat fiksasi nitrogen.',
      },
      {
        badge: 'Sehat',
        title: 'Waspada Patogen',
        detail: 'Menjaga kebersihan makanan dan mencegah resistensi akibat salah pakai antibiotik.',
      },
    ],
    keyConcepts: [
      { term: 'Prokariotik', definition: 'Tipe sel sederhana yang tidak memiliki membran pembungkus inti sel.' },
      { term: 'Peptidoglikan', definition: 'Zat penyusun dinding sel khas pada kelompok Eubacteria (bakteri sejati).' },
      { term: 'Plasmid', definition: 'Molekul DNA melingkar kecil di luar kromosom utama bakteri.' },
      { term: 'Pembelahan Biner', definition: 'Cara reproduksi aseksual bakteri dengan membelah satu sel menjadi dua sel identik.' },
      { term: 'Fiksasi Nitrogen', definition: 'Pengikatan gas nitrogen bebas udara menjadi senyawa nitrat yang dapat diserap tumbuhan.' },
      { term: 'Resistensi Antibiotik', definition: 'Kondisi saat bakteri bermutasi menjadi kebal terhadap obat antibiotik.' },
    ],
    workedExample:
      'Simulasi Pertumbuhan Cepat Bakteri (Pembelahan Biner):\nSatu sel bakteri membelah tiap 20 menit. Berapa jumlah sel setelah 2 jam (120 menit = 6 kali pembelahan)?\n• Rumus: N = N₀ × 2ⁿ = 1 × 2⁶ = 64 sel bakteri!\nBayangkan dalam 10 jam (30 pembelahan), 1 sel saja bisa menjadi lebih dari 1 miliar sel jika makanan dan suhu mendukung!',
    reflectionQuestions: [
      'Apa perbedaan utama antara sel prokariotik (Monera) dengan sel eukariotik (tumbuhan/hewan)?',
      'Mengapa petani sering menanam kedelai atau kacang tanah bergantian dengan padi untuk menyuburkan tanah?',
      'Mengapa obat antibiotik yang diresepkan dokter wajib dihabiskan meski gejala sakit sudah terasa membaik?',
    ],
    practiceTask:
      'Carilah 3 produk pangan atau minuman fermentasi di dapur/toko sekitar (misal: yogurt, yakult, kecap, tempe, nata de coco, cuka). Catat mana yang dibuat menggunakan bakteri (Monera) dan mana yang menggunakan jamur (Fungi) beserta manfaat gizinya.',
  },
];
