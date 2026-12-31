import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Seni Budaya Kelas X Semester Ganjil
 * Mata Pelajaran: Seni Budaya
 * Kelas X · Fase E · Semester Ganjil · SMAN 2 Buay Bahuga
 *
 * Setiap buku memuat Pengantar Seni & Budaya dan 1 cabang seni utama:
 * 1. Seni Rupa   — Pengantar Seni, Karya 2D & 3D, Unsur Fisik & Prinsip Komposisi
 * 2. Seni Musik  — Pengantar Seni, Musik Tradisional Nusantara, Unsur & Klasifikasi Alat Musik
 * 3. Seni Tari   — Pengantar Seni, Tari Tradisional Nusantara, Elemen Tenaga/Ruang/Waktu & Pendukung
 * 4. Seni Teater — Pengantar Seni, Teater Tradisional Indonesia & Teknik Dasar Pemeranan
 */
export const SENI_BUDAYA_KELAS_X_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. SENI RUPA — Karya 2D & 3D, Unsur Fisik & Prinsip Komposisi
  // =========================================================================
  {
    id: 'ba-seni-budaya-x-ganjil-rupa',
    subjectName: 'Seni Budaya',
    chapterNumber: 1,
    chapterLabel: 'Buku 1 · Seni Rupa X (Ganjil)',
    title: 'Menjelajahi Seni Rupa: Karya 2D & 3D, Unsur Fisik & Komposisi',
    bookField: 'Seni Rupa',
    bookGrade: 'X',
    bookTheme: 'Pengantar Seni · Karya 2D & 3D · Komposisi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengenal pengertian dan fungsi seni, perbedaan karya seni rupa 2D & 3D, unsur-unsur fisik (titik, garis, bidang, bentuk, warna, tekstur, gelap terang), serta prinsip komposisi yang harmonis.',
    coverKey: 'seni_rupa_x_ganjil',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian seni, fungsi individual dan fungsi sosial seni, serta empat cabang seni utama.',
      'Membedakan karya seni rupa dua dimensi (2D) dan tiga dimensi (3D) berdasarkan dimensi dan arah pandangnya.',
      'Mengidentifikasi unsur-unsur fisik seni rupa: titik, garis, bidang, bentuk, warna, tekstur, dan gelap terang.',
      'Menerapkan prinsip komposisi (kesatuan, keseimbangan, irama, penekanan, proporsi, dan keselarasan) saat mengamati maupun membuat karya.',
    ],
    summary:
      'Coba perhatikan sekelilingmu sekarang: motif tapis di kain adat Lampung, poster acara OSIS di mading sekolah, lukisan pemandangan di dinding kelas, hingga vas keramik di ruang tamu—semuanya adalah karya seni rupa! Di buku ini, kamu akan diajak mengenal hakikat seni dan budaya, memahami perbedaan karya 2D & 3D, membongkar "bahan baku" visual (titik, garis, warna, tekstur), lalu merangkainya dengan prinsip komposisi agar karyamu enak dipandang dan bercerita.',
    sections: [
      {
        heading: '1. Pengantar Seni dan Budaya dalam Kehidupan Manusia',
        body:
          'Seni adalah ungkapan perasaan, ide, atau gagasan manusia yang dituangkan melalui media tertentu sehingga memiliki nilai keindahan (estetika). Di sekolah maupun masyarakat, seni dan budaya selalu berjalan berdampingan: seni lahir dari tradisi, cara hidup, serta nilai luhur suatu bangsa.\n\nMengapa manusia membutuhkan seni? Ada dua fungsi utama seni:\n• Fungsi Individual: Seni menjadi media ekspresi diri untuk mencurahkan emosi, imajinasi, serta memenuhi kebutuhan batin dan kreativitas pribadi (misalnya menggambar di buku sketsa saat merasa senang atau rindu).\n• Fungsi Sosial: Seni hadir bagi banyak orang—sebagai media hiburan/rekreasi, sarana pendidikan (poster edukatif, ilustrasi buku), media komunikasi/pesan moral, hingga perlengkapan upacara keagamaan dan adat.\n\nSecara umum, pendidikan Seni Budaya di SMA mengenal empat cabang seni utama: Seni Rupa (visual & rabaan), Seni Musik (bunyi & nada), Seni Tari (gerak tubuh ritmis), dan Seni Teater (pemeranan & pertunjukan cerita).',
        highlights: [
          'Pengertian Seni: Ekspresi Gagasan Bernilai Estetis',
          'Fungsi Individual: Ekspresi Diri & Kebutuhan Emosional',
          'Fungsi Sosial: Hiburan, Pendidikan, Komunikasi & Adat',
          '4 Cabang Utama: Rupa · Musik · Tari · Teater',
        ],
        imageCaption: 'Seni hadir dari kebutuhan batin individu hingga mempererat kehidupan sosial masyarakat',
      },
      {
        heading: '2. Karya Seni Rupa Dua Dimensi (2D) & Tiga Dimensi (3D)',
        body:
          'Seni rupa adalah cabang seni yang membentuk karya melalui media yang dapat ditangkap oleh indra penglihatan (mata) dan dirasakan melalui indra peraba. Berdasarkan dimensinya, karya seni rupa dibagi menjadi dua kelompok besar:\n\n• Seni Rupa Dua Dimensi (2D): Karya yang hanya memiliki ukuran panjang dan lebar sehingga hanya dapat dinikmati dari satu arah pandang (depan). Contohnya adalah lukisan di kanvas, gambar ilustrasi buku, kain batik atau tapis berbingkai, serta poster desain grafis.\n• Seni Rupa Tiga Dimensi (3D): Karya yang memiliki ukuran panjang, lebar, serta tinggi/volume (isi dan ruang) sehingga dapat dinikmati dari berbagai arah pandang—depan, samping, belakang, hingga atas. Contohnya adalah patung kayu/batu, keramik (vas, guci), dan kriya ukir.',
        highlights: [
          'Karya 2D: Panjang × Lebar · 1 Arah Pandang',
          'Contoh 2D: Lukisan, Ilustrasi, Batik & Poster',
          'Karya 3D: Panjang × Lebar × Tinggi · Multi Arah',
          'Contoh 3D: Patung, Keramik & Kriya Ukir',
        ],
        imageCaption: 'Perbandingan sudut pandang antara karya 2D di kanvas dan karya 3D bervolume',
      },
      {
        heading: '3. Unsur-Unsur Fisik Seni Rupa',
        body:
          'Seperti resep masakan yang butuh bumbu, sebuah karya seni rupa tersusun dari unsur-unsur fisik yang bisa langsung kita amati:\n• Titik & Garis: Titik adalah unsur terkecil (paling sederhana). Gabungan titik-titik yang berderet membentuk garis—garis lurus memberi kesan tegas dan stabil, garis lengkung terasa luwes dan anggun, sedangkan garis zig-zag menciptakan kesan dinamis dan bersemangat.\n• Bidang & Bentuk: Pertemuan beberapa garis yang menutup menghasilkan bidang (2D: segitiga, lingkaran, persegi). Saat bidang memiliki ketebalan atau volume ruang, lahirlah bentuk (3D: kubus, bola, silinder, atau bentuk organis seperti buah dan tubuh).\n• Warna: Kesan pantulan cahaya pada mata kita. Warna terbagi menjadi warna primer (merah, kuning, biru), warna sekunder (hasil campuran dua warna primer: oranye, hijau, ungu), dan warna tersier (campuran primer + sekunder).\n• Tekstur & Gelap Terang: Tekstur adalah nilai raba permukaan benda—halus (kaca, kertas licin) atau kasar (kulit kayu, anyaman). Gelap terang (arsiran/gradasi cahaya) membuat gambar datar tampak memiliki ruang, bayangan, dan kedalaman nyata!',
        highlights: [
          'Titik & Garis: Lurus (Tegas), Lengkung (Luwes), Zig-zag (Dinamis)',
          'Bidang (2D) vs Bentuk (3D Bervolume)',
          'Warna: Primer (M-K-B), Sekunder & Tersier',
          'Tekstur: Nilai Raba Halus vs Kasar',
          'Gelap Terang: Ciptakan Kesan Ruang & Kedalaman',
        ],
        imageCaption: 'Lingkaran warna dan studi arsiran pensil membantu memahami harmoni visual',
      },
      {
        heading: '4. Prinsip Komposisi Seni Rupa',
        body:
          'Memiliki unsur yang bagus saja belum cukup—semuanya perlu ditata dengan kaidah yang tepat agar karya terlihat harmonis dan tidak "berantakan". Kaidah penyusunan ini disebut prinsip komposisi:\n• Kesatuan (Unity): Semua unsur saling terhubung dan mendukung satu tema yang sama.\n• Keseimbangan (Balance): Pembagian "bobot" visual terasa pas—bisa simetris (kiri-kanan sama) atau asimetris (berbeda ukuran namun tetap stabil).\n• Irama (Rhythm): Pengulangan teratur garis, bentuk, atau warna yang mengajak mata bergerak mengalir di dalam karya.\n• Penekanan / Kontras (Emphasis): Titik fokus utama (center of interest) yang langsung menarik perhatian, misalnya lewat warna paling cerah atau ukuran paling besar.\n• Proporsi: Perbandingan ukuran antarobjek yang wajar dan sesuai (misalnya kepala manusia tidak terlalu besar dibanding badannya dalam gambar realis).\n• Keselarasan (Harmony): Keserasian perpaduan warna, garis, dan tekstur sehingga karya nyaman dilihat dari dekat maupun jauh.',
        highlights: [
          'Kesatuan (Unity) & Keselarasan (Harmony)',
          'Keseimbangan (Balance): Simetris & Asimetris',
          'Irama (Rhythm): Pengulangan Mengalir',
          'Penekanan (Emphasis): Pusat Perhatian Utama',
          'Proporsi: Perbandingan Ukuran yang Wajar',
        ],
        imageCaption: 'Enam prinsip komposisi menjaga keseimbangan dan daya tarik sebuah karya visual',
      },
    ],
    artCards: [
      {
        badge: 'Dasar',
        title: 'Karya 2D vs 3D',
        detail: '2D = panjang & lebar (dinikmati dari depan); 3D = panjang, lebar & tinggi/volume (dinikmati dari segala arah).',
      },
      {
        badge: 'Unsur',
        title: '7 Unsur Fisik',
        detail: 'Titik, garis, bidang, bentuk, warna (primer–sekunder–tersier), tekstur permukaan, serta gelap terang pencahayaan.',
      },
      {
        badge: 'Kaidah',
        title: '6 Prinsip Komposisi',
        detail: 'Kesatuan, keseimbangan, irama, penekanan (kontras), proporsi, dan keselarasan agar karya utuh & indah.',
      },
    ],
    keyConcepts: [
      { term: 'Estetika', definition: 'Nilai atau ilmu yang membahas keindahan dan pengalaman rasa saat seseorang mengamati karya seni.' },
      { term: 'Warna Primer', definition: 'Tiga warna dasar yang tidak dapat dihasilkan dari campuran warna lain: merah, kuning, dan biru.' },
      { term: 'Tekstur Nyata vs Semu', definition: 'Tekstur nyata benar-benar terasa saat diraba; tekstur semu terlihat kasar/halus di gambar padahal permukaannya rata.' },
      { term: 'Gelap Terang', definition: 'Perbedaan intensitas cahaya dan bayangan pada objek untuk menciptakan kesan volume serta kedalaman ruang.' },
      { term: 'Emphasis (Penekanan)', definition: 'Unsur paling menonjol dalam karya seni yang menjadi pusat perhatian pertama bagi pengamat.' },
      { term: 'Proporsi', definition: 'Perbandingan ukuran yang serasi antara satu bagian objek dengan bagian lainnya maupun antarobjek dalam satu bidang.' },
    ],
    workedExample:
      'Contoh Pengamatan Unsur & Komposisi — Poster "Festival Budaya Sekolah":\n• Dimensi: Karya 2D (dapat dinikmati dari depan pada papan mading atau layar gawai).\n• Unsur Dominan: Garis lengkung motif awan/tapis memberi kesan ramah, warna primer biru tua & kuning emas dipadu kontras oranye (sekunder), serta gelap terang tipis agar tulisan menonjol.\n• Komposisi: Judul festival diletakkan sebagai pusat perhatian (emphasis), ilustrasi penari & alat musik seimbang di kiri–kanan (balance), dan seluruh warna menyatu rapi (unity & harmony).',
    reflectionQuestions: [
      'Berikan masing-masing 2 contoh fungsi individual dan fungsi sosial seni yang pernah kamu lihat di lingkungan sekolah!',
      'Apa perbedaan utama antara "bidang" dan "bentuk" dalam unsur fisik seni rupa?',
      'Mengapa prinsip penekanan (emphasis) dan keseimbangan (balance) penting saat membuat poster atau lukisan?',
    ],
    practiceTask:
      'Buatlah 1 gambar sketsa/poster sederhana bertema "Pesona Budaya Daerahku" pada kertas A4! Tandai minimal 4 unsur fisik yang kamu gunakan (mis. garis lengkung, warna primer/sekunder, tekstur semu, gelap terang) dan tuliskan di bagian belakang kertas bagaimana kamu menerapkan keseimbangan serta titik fokusnya.',
  },

  // =========================================================================
  // 2. SENI MUSIK — Musik Tradisional Nusantara
  // =========================================================================
  {
    id: 'ba-seni-budaya-x-ganjil-musik',
    subjectName: 'Seni Budaya',
    chapterNumber: 2,
    chapterLabel: 'Buku 2 · Seni Musik X (Ganjil)',
    title: 'Mengenal Musik Tradisional: Unsur, Fungsi & Klasifikasi Alat Musik',
    bookField: 'Seni Musik',
    bookGrade: 'X',
    bookTheme: 'Pengantar Seni · Musik Tradisional Nusantara',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Memahami pengantar seni dan budaya, unsur-unsur musik (melodi, ritme, harmoni, tempo, dinamika, timbre), fungsi musik tradisional, serta 4 klasifikasi alat musik Nusantara.',
    coverKey: 'seni_musik_x_ganjil',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas X',
    learningObjectives: [
      'Memahami pengertian seni, fungsi individual dan sosialnya, serta kedudukan seni musik di antara empat cabang seni utama.',
      'Mengidentifikasi unsur-unsur musik: melodi, ritme, harmoni, tempo, dinamika, dan warna suara (timbre).',
      'Menjelaskan fungsi musik tradisional dalam upacara adat, pengiring tari, komunikasi, dan hiburan masyarakat.',
      'Mengelompokkan alat musik tradisional Nusantara berdasarkan sumber bunyinya: idiofon, membranofon, kordofon, dan aerofon.',
    ],
    summary:
      'Dari getaran lembut bambu angklung di Jawa Barat, petikan merdu sasando dari Nusa Tenggara Timur, alunan suling bambu, hingga dentuman kendang dan gamolan pekhing khas Lampung—musik tradisional adalah kekayaan bunyi Nusantara yang tak ternilai! Melalui buku ini, kamu akan diajak mengenal unsur-unsur pembentuk lagu, peran musik dalam tradisi masyarakat, serta cara membedakan empat kelompok alat musik tradisional hanya dari sumber bunyinya.',
    sections: [
      {
        heading: '1. Pengantar Seni dan Budaya: Musik sebagai Bahasa Universal',
        body:
          'Seni adalah ungkapan perasaan, ide, atau gagasan manusia yang dituangkan melalui media tertentu sehingga memiliki nilai keindahan (estetika). Di antara empat cabang seni utama—Seni Rupa, Seni Musik, Seni Tari, dan Seni Teater—musik adalah cabang seni yang menggunakan bunyi dan suara sebagai medium utamanya.\n\nMusik juga menjalankan dua fungsi besar:\n• Fungsi Individual: Menjadi teman ekspresi diri, penyalur perasaan sedih atau gembira, dan sarana menenangkan pikiran.\n• Fungsi Sosial: Mempersatukan warga dalam acara hiburan/rekreasi, menyampaikan pesan pendidikan dan nasihat, menjadi sarana komunikasi, hingga mengiringi upacara adat dan keagamaan.',
        highlights: [
          'Medium Utama Musik: Bunyi, Nada & Suara',
          'Fungsi Individual: Ekspresi & Keseimbangan Emosi',
          'Fungsi Sosial: Adat, Hiburan, Komunikasi & Edukasi',
          'Bagian dari 4 Cabang Seni Utama Nusantara',
        ],
        imageCaption: 'Musik mampu menembus batas bahasa untuk menyatukan emosi dan budaya',
      },
      {
        heading: '2. Unsur-Unsur Pembentuk Musik',
        body:
          'Setiap lagu—baik tradisional maupun modern—dibangun dari perpaduan unsur musikal yang bekerja bersama:\n• Melodi: Rangkaian nada yang disusun secara berurutan (naik, turun, atau mendatar) sehingga membentuk alur lagu yang mudah dinyanyikan dan diingat.\n• Ritme (Irama): Ketukan atau panjang–pendek bunyi yang teratur sehingga lagu terasa "mengalir" dan berdenyut.\n• Harmoni: Keselarasan paduan beberapa nada yang dibunyikan secara bersamaan (seperti akor gitar atau paduan suara dua–tiga suara).\n• Tempo & Dinamika: Tempo adalah kecepatan lagu (lambat/largo, sedang/moderato, cepat/allegro), sedangkan dinamika adalah perubahan keras–lembutnya suara yang membangun emosi.\n• Timbre (Warna Suara): Ciri khas bunyi yang membedakan suara satu alat musik dengan alat musik lain, atau membedakan suara khas tiap manusia meski menyanyikan nada yang sama.',
        highlights: [
          'Melodi: Rangkaian Nada Berurutan',
          'Ritme: Ketukan & Panjang–Pendek Bunyi',
          'Harmoni: Paduan Nada yang Selaras',
          'Tempo (Kecepatan) & Dinamika (Keras–Lembut)',
          'Timbre: Warna Suara Khas Tiap Alat / Vokal',
        ],
        imageCaption: 'Lima unsur dasar musik yang selalu bekerja bersama dalam setiap lagu',
      },
      {
        heading: '3. Fungsi Musik Tradisional dalam Masyarakat',
        body:
          'Di Indonesia, musik tradisional tumbuh langsung dari kehidupan masyarakat daerah dan diwariskan lintas generasi. Empat fungsi utamanya meliputi:\n• Pengiring Upacara Adat: Memberi suasana sakral dan tanda tahapan dalam pernikahan adat, panen raya, atau penyambutan tamu kehormatan (misal tabuh/musik adat Lampung).\n• Pengiring Tarian Daerah: Menjadi penentu tempo, ketukan, dan semangat gerak para penari (seperti kendang & gong pada tari tradisional).\n• Sarana Komunikasi: Pola tabuhan kentongan atau bedug digunakan sejak dahulu untuk memberi isyarat waktu, kabar, atau mengajak warga berkumpul.\n• Hiburan Masyarakat: Menghadirkan keceriaan dalam perayaan rakyat, festival desa, maupun pentas seni sekolah.',
        highlights: [
          'Pengiring Upacara Adat & Ritual Daerah',
          'Pengiring Tarian Daerah & Penentu Ketukan',
          'Sarana Komunikasi & Isyarat Masyarakat',
          'Hiburan & Kebersamaan Warga',
        ],
        imageCaption: 'Musik tradisional hadir erat dalam adat, tari, komunikasi, dan hiburan warga',
      },
      {
        heading: '4. Klasifikasi Alat Musik Tradisional (Berdasarkan Sumber Bunyi)',
        body:
          'Tahukah kamu mengapa suara angklung berbeda jauh dari kendang, kecapi, atau suling? Karena sumber getar bunyinya berbeda! Secara ilmiah (sistem Hornbostel-Sachs), alat musik tradisional terbagi menjadi empat kelompok utama:\n• Idiofon: Bunyi berasal dari badan alat musik itu sendiri saat dipukul, digoyang, atau diketuk (contoh: bonang, gamelan, angklung, kolintang, gamolan pekhing).\n• Membranofon: Bunyi berasal dari getaran selaput atau kulit yang direntangkan pada rangka (contoh: kendang, tifa, rebana, bedug).\n• Kordofon: Bunyi berasal dari getaran dawai atau senar yang dipetik atau digesek (contoh: sasando, kecapi, sape, rebab).\n• Aerofon: Bunyi berasal dari hembusan atau getaran kolom udara yang ditiup (contoh: suling bambu, saluang, serunai).',
        highlights: [
          'Idiofon: Badan Alat (Bonang, Angklung, Gamolan)',
          'Membranofon: Selaput Kulit (Kendang, Tifa, Rebana)',
          'Kordofon: Dawai/Senar (Sasando, Kecapi, Rebab)',
          'Aerofon: Tiupan Udara (Suling, Saluang, Serunai)',
        ],
        imageCaption: 'Empat keluarga alat musik Nusantara berdasarkan sumber getaran bunyinya',
      },
    ],
    artCards: [
      {
        badge: 'Idiofon & Membran',
        title: 'Sumber Badan & Kulit',
        detail: 'Idiofon bergetar dari badannya (angklung, bonang); Membranofon bergetar dari selaput kulitnya (kendang, tifa).',
      },
      {
        badge: 'Kordofon & Aerofon',
        title: 'Sumber Dawai & Udara',
        detail: 'Kordofon dari senar/dawai (sasando, kecapi); Aerofon dari tiupan kolom udara (suling, saluang).',
      },
      {
        badge: 'Analisis',
        title: 'Cek 5 Unsur Lagu',
        detail: 'Dengarkan melodi utama, pola ritme, harmoni pengiring, perubahan tempo/dinamika, dan warna suara (timbre).',
      },
    ],
    keyConcepts: [
      { term: 'Melodi', definition: 'Susunan rangkaian nada yang berurutan sehingga membentuk alur atau tema utama sebuah lagu.' },
      { term: 'Timbre', definition: 'Warna suara khas yang membedakan satu instrumen atau suara vokal dengan lainnya pada nada yang sama.' },
      { term: 'Tempo & Dinamika', definition: 'Tempo mengatur cepat–lambatnya lagu; dinamika mengatur keras–lembutnya suara saat dimainkan.' },
      { term: 'Idiofon', definition: 'Alat musik yang sumber bunyinya berasal dari getaran badan alat itu sendiri (angklung, bonang, gong).' },
      { term: 'Membranofon', definition: 'Alat musik yang sumber bunyinya berasal dari selaput/membran kulit yang ditabuh (kendang, tifa).' },
      { term: 'Kordofon & Aerofon', definition: 'Kordofon bersumber dari senar/dawai (sasando, kecapi); aerofon bersumber dari tiupan udara (suling, saluang).' },
    ],
    workedExample:
      'Contoh Analisis Ansambel Tradisional Sederhana (4 Alat Musik):\n• Suling Bambu (Aerofon): Membawakan melodi utama yang lembut dengan timbre hangat dan tempo sedang.\n• Kecapi (Kordofon): Memainkan harmoni dan iringan petikan konstan yang mengisi ruang nada.\n• Angklung / Bonang (Idiofon): Menambah variasi melodi dan aksen ritmis yang ceria.\n• Kendang (Membranofon): Menjaga ritme/ketukan utama sekaligus mengatur perubahan dinamika keras–lembut.',
    reflectionQuestions: [
      'Jelaskan perbedaan antara tempo dan dinamika dalam sebuah lagu yang sering kamu dengar!',
      'Mengapa kendang termasuk membranofon sedangkan angklung termasuk idiofon?',
      'Sebutkan 2 fungsi musik tradisional yang masih sering kamu temui di acara adat atau lingkungan sekolah!',
    ],
    practiceTask:
      'Pilih 4 alat musik tradisional Indonesia (1 dari masing-masing kategori: idiofon, membranofon, kordofon, dan aerofon). Buatlah tabel sederhana berisi nama alat, daerah asal, sumber bunyi, cara memainkan, dan contoh peran musikalnya (melodi/ritme/harmoni).',
  },

  // =========================================================================
  // 3. SENI TARI — Tari Tradisional Nusantara
  // =========================================================================
  {
    id: 'ba-seni-budaya-x-ganjil-tari',
    subjectName: 'Seni Budaya',
    chapterNumber: 3,
    chapterLabel: 'Buku 3 · Seni Tari X (Ganjil)',
    title: 'Pesona Tari Tradisional: Elemen Tenaga, Ruang, Waktu & Pendukung',
    bookField: 'Seni Tari',
    bookGrade: 'X',
    bookTheme: 'Pengantar Seni · Tari Tradisional Nusantara',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Memahami pengertian dan fungsi seni, tiga elemen dasar gerak tari (tenaga, ruang, waktu), serta unsur pendukung pertunjukan (iringan, tata rias & busana, properti tari).',
    coverKey: 'seni_tari_x_ganjil',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian seni, fungsi individual dan sosialnya, serta ciri khas seni tari sebagai ekspresi gerak ritmis.',
      'Menganalisis tiga elemen dasar tari: tenaga, ruang (ruang pribadi & pola lantai), dan waktu (durasi & tempo).',
      'Mengidentifikasi unsur pendukung tari tradisional: iringan musik (internal & eksternal), tata rias & busana, serta properti tari.',
      'Merancang contoh rangkaian gerak tari sederhana dengan variasi tenaga, ruang, dan waktu.',
    ],
    summary:
      'Saat penari mengibaskan selendang mengikuti iringan tabuhan kendang, setiap ayunan tangan, hentakan kaki, dan tatapan mata sebenarnya sedang "berbicara" tanpa kata! Seni tari mengubah gerakan tubuh manusia menjadi bahasa keindahan yang ritmis. Di buku ini, kamu akan diajak membedah tiga elemen rahasia tari (tenaga, ruang, dan waktu) serta unsur pendukung yang membuat tarian Nusantara tampil memukau di panggung.',
    sections: [
      {
        heading: '1. Pengantar Seni & Hakikat Seni Tari',
        body:
          'Seni adalah ungkapan perasaan, ide, atau gagasan manusia melalui media tertentu sehingga melahirkan nilai keindahan (estetika). Secara individual, seni menjadi ruang ekspresi diri dan kebutuhan emosional; secara sosial, seni hadir sebagai hiburan, media pendidikan, komunikasi budaya, hingga bagian penting dari upacara adat dan keagamaan.\n\nDari empat cabang seni utama (rupa, musik, tari, teater), seni tari merupakan ekspresi jiwa manusia yang diungkapkan melalui gerak tubuh yang ritmis dan indah. Berbeda dari gerak berjalan atau berolahraga biasa, gerak tari telah diolah secara estetis sehingga mampu menggambarkan emosi, cerita rakyat, maupun karakter daerah asalnya—seperti keanggunan Tari Sigeh Penguten dari Lampung atau kekompakan Tari Saman dari Aceh.',
        highlights: [
          'Tari: Ekspresi Jiwa Lewat Gerak Ritmis & Indah',
          'Fungsi Individual: Ekspresi Emosi & Kreativitas Tubuh',
          'Fungsi Sosial: Hiburan, Adat, Edukasi & Komunikasi',
          'Beda Gerak Tari vs Gerak Sehari-hari: Nilai Estetis',
        ],
        imageCaption: 'Gerak tubuh yang diolah dengan ritme dan rasa melahirkan bahasa keindahan tari',
      },
      {
        heading: '2. Tiga Elemen Dasar Tari: Tenaga, Ruang & Waktu',
        body:
          'Seluruh tarian di dunia—sekaya apa pun gerakannya—selalu dibentuk oleh tiga elemen dasar yang saling terhubung:\n• Tenaga: Intensitas kekuatan otot yang digunakan penari. Tenaga lembut dan mengalir menghasilkan gerak lemah gemulai (misal gerak tangan memetik bunga), sedangkan tenaga kuat dan tegas menghasilkan gerak gagah atau dinamis (misal hentakan kaki kuda-kuda).\n• Ruang: Lingkup gerak yang diciptakan penari. Terbagi menjadi ruang pribadi (jangkauan gerak tubuh penari di tempatnya berdiri, termasuk level rendah–sedang–tinggi) dan ruang pentas (lintasan gerak kelompok berupa pola lantai: lurus, lengkung, lingkaran, atau zig-zag).\n• Waktu: Durasi dan tempo cepat–lambatnya sebuah gerakan dilakukan. Gerak lambat terasa khidmat dan tenang; gerak cepat menciptakan kesan lincah, ceria, atau menegangkan.',
        highlights: [
          'Tenaga: Lemah Gemulai vs Kuat & Tegas',
          'Ruang Pribadi: Posisi Tubuh & Level Gerak',
          'Ruang Pentas: Lintasan & Pola Lantai',
          'Waktu: Durasi, Ketukan & Tempo Cepat–Lambat',
        ],
        imageCaption: 'Paduan tenaga, ruang, dan waktu membuat gerak tari tampak hidup dan bercerita',
      },
      {
        heading: '3. Unsur Pendukung Tari Tradisional',
        body:
          'Agar pesan dan karakter tarian tersampaikan secara utuh kepada penonton, gerak tari didukung oleh tiga unsur penting:\n• Iringan Musik: Dapat berupa iringan internal (bunyi yang langsung dihasilkan tubuh penari seperti tepuk tangan, tepuk dada, hentakan kaki, atau nyanyian penari—contohnya pada Tari Saman) maupun iringan eksternal (bunyi dari alat musik di luar penari seperti gamelan, kendang, talempong, atau musik rekaman).\n• Tata Rias dan Busana: Riasan wajah membantu mempertegas ekspresi dan karakter tokoh (halus, gagah, jenaka, atau tua). Busana dan aksesori tradisional (siger, kain tapis, kebaya, beskap, atau ikat kepala) menjadi penanda identitas daerah asal tarian.\n• Properti Tari: Benda atau perlengkapan yang dibawa dan dimainkan penari sebagai bagian dari gerak—misalnya selendang, kipas, keris, payung, piring, atau topeng.',
        highlights: [
          'Iringan Internal: Tepuk Tangan, Hentakan & Vokal Penari',
          'Iringan Eksternal: Gamelan, Kendang & Alat Musik',
          'Tata Rias & Busana: Karakter & Identitas Daerah',
          'Properti Tari: Selendang, Kipas, Keris & Topeng',
        ],
        imageCaption: 'Musik pengiring, busana daerah, dan properti memperkuat makna sebuah tarian',
      },
      {
        heading: '4. Mengamati Pola Lantai & Level Gerak di Panggung',
        body:
          'Saat menyaksikan tari berkelompok, perhatikan bagaimana perpindahan posisi penari membentuk garis di lantai panggung (pola lantai):\n• Pola Garis Lurus (horizontal, vertikal, diagonal, zig-zag): Memberi kesan tegas, kokoh, disiplin, dan teratur.\n• Pola Garis Lengkung (lingkaran, angka delapan, lengkung depan/belakang): Memberi kesan lembut, akrab, menyatu, dan dinamis.\n\nMenggabungkan variasi level gerak (rendah/jongkok, sedang/berdiri, tinggi/melompat atau berjinjit) dengan pola lantai yang berubah-ubah membuat tarian tidak monoton dan selalu memikat mata penonton!',
        highlights: [
          'Pola Garis Lurus: Kesan Tegas, Kokoh & Teratur',
          'Pola Garis Lengkung: Kesan Lembut & Akrab',
          'Level Gerak: Rendah · Sedang · Tinggi',
          'Hindari Monoton dengan Transisi Rapi',
        ],
        imageCaption: 'Kombinasi pola lantai dan level gerak menciptakan dinamika visual di atas panggung',
      },
    ],
    artCards: [
      {
        badge: 'Elemen 1',
        title: 'Tenaga',
        detail: 'Pengaturan intensitas kekuatan—dari gerak lembut gemulai hingga hentakan kuat dan tegas sesuai karakter tari.',
      },
      {
        badge: 'Elemen 2',
        title: 'Ruang & Pola Lantai',
        detail: 'Cakupan gerak pribadi (level rendah–tinggi) dan ruang pentas (formasi lurus, diagonal, atau lengkung).',
      },
      {
        badge: 'Elemen 3',
        title: 'Waktu & Iringan',
        detail: 'Durasi, hitungan, dan tempo cepat–lambat yang selaras dengan iringan musik internal maupun eksternal.',
      },
    ],
    keyConcepts: [
      { term: 'Tenaga (dalam Tari)', definition: 'Intensitas kekuatan otot yang digunakan penari untuk membedakan kualitas gerak halus dan gerak tegas.' },
      { term: 'Ruang Pribadi vs Pentas', definition: 'Ruang pribadi adalah jangkauan gerak di sekitar tubuh penari; ruang pentas adalah area perpindahan posisi/pola lantai.' },
      { term: 'Pola Lantai', definition: 'Garis imajiner di lantai panggung yang dilalui atau dibentuk oleh posisi penari secara tunggal maupun kelompok.' },
      { term: 'Iringan Internal', definition: 'Suara pengiring tari yang berasal langsung dari tubuh penari (tepuk tangan, hentakan kaki, petikan jari, nyanyian).' },
      { term: 'Iringan Eksternal', definition: 'Musik pengiring tari yang dihasilkan oleh alat musik di luar tubuh penari seperti gamelan, kendang, atau talempong.' },
      { term: 'Properti Tari', definition: 'Perlengkapan yang digunakan dan digerakkan penari (selendang, kipas, keris, topeng, piring) untuk mendukung cerita tari.' },
    ],
    workedExample:
      'Contoh Pengamatan Unsur Tari — Cuplikan Tari Kreasi Berbasis Tradisi (4 Penari, properti kipas):\n• Tenaga: Gerakan pembuka lembut saat membentangkan kipas, lalu berubah tegas saat melakukan hentakan kaki serentak.\n• Ruang: Dimulai dari pola lantai garis lurus horizontal dengan level sedang, lalu berpindah membentuk lingkaran dengan 2 penari di level rendah dan 2 di level tinggi.\n• Waktu: Tempo lambat (1×8 hitungan panjang) di awal, lalu meningkat sedang–cepat pada bagian puncak.\n• Pendukung: Iringan eksternal kendang & gong dipadu tepuk tangan internal penari, rias tegas, dan properti kipas berwarna emas–merah.',
    reflectionQuestions: [
      'Mengapa gerak melambai biasa berbeda dengan gerak melambai di dalam sebuah tarian?',
      'Berikan contoh 1 tarian yang menggunakan iringan internal dan 1 tarian yang menggunakan iringan eksternal!',
      'Apa fungsi properti seperti selendang atau kipas dalam memperkuat cerita dan keindahan sebuah tari tradisional?',
    ],
    practiceTask:
      'Rancanglah 2 ragam gerak tari sederhana berdurasi 2×8 hitungan bersama 2–3 teman sekelompok! Catat penggunaan elemen tenaga (lembut/kuat), level ruang (rendah/sedang/tinggi), pola lantai (lurus/lengkung), tempo, dan satu properti sederhana yang akan digunakan.',
  },

  // =========================================================================
  // 4. SENI TEATER — Teater Tradisional Indonesia & Teknik Pemeranan
  // =========================================================================
  {
    id: 'ba-seni-budaya-x-ganjil-teater',
    subjectName: 'Seni Budaya',
    chapterNumber: 4,
    chapterLabel: 'Buku 4 · Seni Teater X (Ganjil)',
    title: 'Dunia Teater Tradisional: Ciri Nusantara & Teknik Dasar Pemeranan',
    bookField: 'Seni Teater',
    bookGrade: 'X',
    bookTheme: 'Pengantar Seni · Teater Tradisional & Pemeranan',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengenal pengantar seni dan budaya, ciri khas teater tradisional Indonesia (Ketoprak, Lenong, Randai, Wayang Wong, Ludruk), serta 3 teknik dasar pemeranan: olah tubuh, olah suara, dan olah rasa.',
    coverKey: 'seni_teater_x_ganjil',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian seni, fungsi individual dan sosialnya, serta sifat terpadu seni teater.',
      'Mengidentifikasi ciri khas teater tradisional Indonesia beserta contohnya (Ketoprak, Lenong, Randai, Wayang Wong, Ludruk).',
      'Menerapkan tiga teknik dasar pemeranan: olah tubuh, olah suara/vokal, dan olah rasa/sukma.',
      'Mempraktikkan dialog dan gestur karakter singkat dengan artikulasi jelas serta penghayatan yang tepat.',
    ],
    summary:
      'Teater adalah "rumah besar" yang menyatukan seluruh cabang seni di atas satu panggung! Di sana ada dialog dan akting, busana dan tata panggung (seni rupa), tabuhan iringan (seni musik), serta gerak tubuh dan koreografi (seni tari). Di buku ini, kamu akan diajak menjelajahi kekayaan teater rakyat Nusantara—mulai dari Ketoprak, Lenong, Randai, hingga Wayang Wong—dan berlatih tiga kunci sukses seorang aktor: olah tubuh, olah suara, dan olah rasa.',
    sections: [
      {
        heading: '1. Pengantar Seni & Sifat Terpadu Seni Teater',
        body:
          'Seni adalah ungkapan perasaan, ide, atau gagasan manusia melalui media tertentu sehingga bernilai estetis. Seni menjalankan fungsi individual (ekspresi diri & pemenuhan kebutuhan emosional) serta fungsi sosial (hiburan, pendidikan, komunikasi pesan moral, dan sarana upacara adat/keagamaan).\n\nDari empat cabang seni utama, seni teater adalah seni pertunjukan yang paling memadukan unsur lintas cabang—menggabungkan akting, dialog, gerak, iringan musik, serta tata panggung dan busana untuk menyampaikan cerita langsung di hadapan penonton.',
        highlights: [
          'Teater: Pertunjukan Akting, Dialog, Gerak & Musik',
          'Memadukan Rupa, Musik & Tari di Satu Panggung',
          'Fungsi Individual: Ekspresi & Kepekaan Empati',
          'Fungsi Sosial: Hiburan, Nasihat & Kritik Moral',
        ],
        imageCaption: 'Panggung teater menyatukan seluruh cabang seni dalam satu cerita hidup',
      },
      {
        heading: '2. Ciri Khas Teater Tradisional Indonesia',
        body:
          'Indonesia memiliki beragam teater tradisional yang lahir dan tumbuh akrab di tengah rakyat. Meskipun berasal dari daerah berbeda, teater tradisional umumnya memiliki tiga ciri utama:\n• Sumber Cerita Khas: Cerita biasanya diambil dari kisah rakyat, legenda lokal, babad sejarah, atau epos besar seperti Ramayana dan Mahabharata.\n• Bersifat Improvisasi: Umumnya tidak terikat naskah dialog baku kata demi kata. Pemain hanya memegang garis besar alur cerita (pakem) lalu berimprovisasi secara spontan dan cerdas di panggung.\n• Interaktif dengan Penonton: Suasana pementasan akrab—pemain sering menyapa, bercanda, atau menanggapi komentar penonton secara langsung sehingga batas panggung terasa dekat.\n\nLima contoh teater tradisional populer di Nusantara:\n1. Ketoprak (Jawa Tengah/DIY): Cerita sejarah & legenda Jawa dengan tembang dan gamelan.\n2. Lenong (Betawi/Jakarta): Komedi rakyat jenaka berbalas pantun yang mengangkat kehidupan sehari-hari.\n3. Randai (Minangkabau/Sumatera Barat): Memadukan gerak silat melingkar (galombang), dialog, dan dendang.\n4. Wayang Wong (Jawa): Lakon epik Ramayana/Mahabharata yang diperankan manusia dengan gerak tari klasik.\n5. Ludruk (Jawa Timur): Cerita rakyat sehari-hari yang dibuka dengan Tari Remo dan lawakan khas.',
        highlights: [
          'Cerita: Kisah Rakyat, Legenda & Epos',
          'Improvisasi Spontan Tanpa Naskah Baku',
          'Interaksi Hangat Langsung dengan Penonton',
          'Contoh: Ketoprak, Lenong, Randai, Wayang Wong, Ludruk',
        ],
        imageCaption: 'Lima ragam teater rakyat Nusantara yang kaya cerita dan interaksi penonton',
      },
      {
        heading: '3. Teknik Dasar Pemeranan: Olah Tubuh, Olah Suara & Olah Rasa',
        body:
          'Bagaimana seorang aktor bisa meyakinkan penonton bahwa ia adalah raja bijaksana, pedagang ramah, atau pemuda pemberani? Rahasianya terletak pada tiga latihan dasar pemeranan:\n• Olah Tubuh: Melatih kelenturan, keseimbangan, stamina, dan gestur fisik agar bahasa tubuh benar-benar sesuai dengan karakter tokoh (misalnya langkah ringan anak muda berbeda dari langkah tenang orang tua).\n• Olah Suara / Vokal: Melatih pernapasan diafragma agar suara kuat namun tidak serak, serta melatih artikulasi (kejelasan pelafalan huruf), intonasi (naik–turun nada bicara), dan proyeksi suara (daya jangkau suara ke kursi penonton paling belakang).\n• Olah Rasa / Sukma: Melatih kepekaan emosi, imajinasi, dan konsentrasi penuh agar penghayatan peran muncul tulus dari dalam batin—bukan sekadar menghafal kata.',
        highlights: [
          'Olah Tubuh: Kelenturan, Postur & Gestur Karakter',
          'Olah Suara: Artikulasi, Intonasi & Proyeksi Vokal',
          'Olah Rasa: Kepekaan Emosi, Imajinasi & Konsentrasi',
        ],
        imageCaption: 'Tiga latihan dasar pemeranan yang membangun akting alami dan berwibawa',
      },
      {
        heading: '4. Latihan Mini Panggung: Menyiapkan Adegan Improvisasi',
        body:
          'Untuk memulai praktik teater tradisional bersama teman sekelas, coba ikuti empat langkah sederhana:\n1. Tentukan situasi dan konflik singkat (misal: dua warga pasar saling salah paham namun akhirnya rukun).\n2. Bagikan peran yang jelas lengkap dengan sifat fisiknya (tegas, pemalu, ceria, bijaksana).\n3. Lakukan pemanasan 5 menit: peregangan tubuh, senam mulut/artikulasi (A–I–U–E–O tegas), dan latihan fokus.\n4. Mainkan adegan secara improvisasi tanpa membelakangi penonton, jaga volume suara, dan sisipkan satu kalimat sapaan akrab kepada penonton!',
        highlights: [
          '1. Tentukan Situasi & Konflik Cerita Rakyat',
          '2. Sepakati Sifat & Postur Tiap Tokoh',
          '3. Pemanasan Tubuh, Vokal & Konsentrasi',
          '4. Mainkan Tanpa Membelakangi Penonton',
        ],
        imageCaption: 'Empat langkah cepat menyiapkan latihan adegan teater tradisional di kelas',
      },
    ],
    artCards: [
      {
        badge: 'Latihan 1',
        title: 'Olah Tubuh',
        detail: 'Melatih kelenturan, keseimbangan, postur berdiri, dan gestur fisik agar menghidupkan karakter tokoh.',
      },
      {
        badge: 'Latihan 2',
        title: 'Olah Suara / Vokal',
        detail: 'Mengasah kejelasan artikulasi, variasi intonasi, napas diafragma, dan proyeksi suara di atas panggung.',
      },
      {
        badge: 'Latihan 3',
        title: 'Olah Rasa / Sukma',
        detail: 'Melatih imajinasi, fokus, dan kepekaan emosi agar penonton ikut merasakan suasana batin peran.',
      },
    ],
    keyConcepts: [
      { term: 'Improvisasi', definition: 'Kemampuan aktor menciptakan dialog dan reaksi secara spontan di panggung tanpa terikat naskah baku.' },
      { term: 'Artikulasi', definition: 'Kejelasan pengucapan bunyi huruf dan suku kata sehingga dialog mudah dipahami seluruh penonton.' },
      { term: 'Intonasi', definition: 'Ketepatan tinggi–rendah dan irama nada kalimat untuk menegaskan maksud serta emosi tokoh.' },
      { term: 'Proyeksi Suara', definition: 'Kemampuan memancarkan suara agar terdengar jernih hingga ke barisan penonton terjauh tanpa berteriak.' },
      { term: 'Olah Rasa (Sukma)', definition: 'Latihan konsentrasi dan kepekaan batin aktor agar mampu menghayati emosi karakter secara jujur.' },
      { term: 'Epos (Ramayana/Mahabharata)', definition: 'Kisah kepahlawanan klasik yang sering menjadi sumber lakon teater tradisional seperti Wayang Wong.' },
    ],
    workedExample:
      'Contoh Latihan 3 Teknik Pemeranan pada Kalimat "Jangan pergi dulu, hujan masih deras!":\n• Olah Tubuh: Tubuh condong ke depan, satu tangan terulur menahan, raut wajah cemas.\n• Olah Suara: Artikulasi tegas pada setiap kata, intonasi naik pada "Jangan pergi dulu!", melunak peduli pada "hujan masih deras", dengan proyeksi lantang tanpa berteriak.\n• Olah Rasa: Bayangkan benar-benar mengkhawatirkan seorang sahabat yang harus pulang melewati jalan licin di sore hari.',
    reflectionQuestions: [
      'Mengapa teater tradisional Indonesia terasa sangat akrab dengan penontonnya?',
      'Sebutkan 3 contoh teater tradisional Indonesia beserta daerah asal dan satu ciri khasnya!',
      'Di antara olah tubuh, olah suara, dan olah rasa, mana yang paling menantang bagimu saat tampil di depan kelas? Mengapa?',
    ],
    practiceTask:
      'Bentuk kelompok berisi 3–4 siswa! Pilih 1 situasi cerita rakyat atau kehidupan sehari-hari berdurasi 2 menit (gaya Lenong atau Ketoprak), tentukan karakter tiap anggota, lakukan improvisasi dialog dengan artikulasi jelas, dan sertakan 1 momen interaksi sopan dengan teman penonton.',
  },
];
