import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Seni Budaya Kelas XI Semester Genap
 * Mata Pelajaran: Seni Budaya
 * Kelas XI · Fase F · Semester Genap · SMAN 2 Buay Bahuga
 *
 * Berfokus pada praktik, analisis, kritik, serta penyajian karya seni:
 * 1. Seni Rupa   — Pameran, Kritik, Tokoh Perupa Indonesia & Eksplorasi 2D/3D
 * 2. Seni Musik  — Alat Musik Barat (Modal, Tonal, Atonal), Aransemen & Kritik Musik
 * 3. Seni Tari   — Tari Kreasi Baru, Simbol/Nilai Estetis & Tata Pentas Tari
 * 4. Seni Teater — Unsur Internal, Jenis Teater, Perancangan & Evaluasi Drama
 */
export const SENI_BUDAYA_KELAS_XI_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. SENI RUPA — Pameran, Kritik & Tokoh Perupa Indonesia
  // =========================================================================
  {
    id: 'ba-seni-budaya-xi-genap-rupa',
    subjectName: 'Seni Budaya',
    chapterNumber: 5,
    chapterLabel: 'Buku 1 · Seni Rupa XI (Genap)',
    title: 'Pameran, Kritik Karya & Mengenal Tokoh Perupa Indonesia',
    bookField: 'Seni Rupa',
    bookGrade: 'XI',
    bookTheme: 'Pameran · Kritik & Tokoh Perupa',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Menguasai perencanaan dan pelaksanaan pameran sekolah, analisis konsep/fungsi/nilai estetis, mengenal Raden Saleh, Affandi, dan Basuki Abdullah, serta eksplorasi ide & teknik 2D/3D.',
    coverKey: 'seni_rupa_xi_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XI',
    learningObjectives: [
      'Merencanakan dan melaksanakan pameran seni rupa sekolah mulai dari panitia, proposal, kurasi, penataan ruang, hingga evaluasi.',
      'Menganalisis konsep, prosedur, fungsi praktis maupun estetis, dan nilai estetis karya seni rupa.',
      'Mengenal ciri khas gaya berkarya tokoh perupa besar Indonesia: Raden Saleh, Affandi, dan Basuki Abdullah.',
      'Mengeksplorasi ide, media, dan teknik baru dalam berkarya dua dimensi (2D) maupun tiga dimensi (3D).',
    ],
    summary:
      'Di balik setiap pameran lukisan besar, selalu ada kisah menarik tentang kurasi karya, gagasan seniman, hingga tokoh perintis seni rupa Indonesia yang mendunia! Buku ini memandumu menyelenggarakan pameran sekolah (dari karya semester, karya mandiri, maupun karya pemenang lomba), membedah fungsi praktis dan estetis karya, berkenalan dengan maestro Raden Saleh, Affandi, serta Basuki Abdullah, sekaligus bereksperimen dengan teknik baru di kanvas maupun karya 3D.',
    sections: [
      {
        heading: '1. Perencanaan & Pelaksanaan Pameran Sekolah',
        body:
          'Pameran seni rupa sekolah adalah wadah merayakan proses kreatif satu semester sekaligus melatih keterampilan manajemen organisasi. Jenis karya yang umumnya dipamerkan meliputi:\n• Karya tugas pilihan guru selama satu semester (baik 2D maupun 3D).\n• Karya mandiri/eksplorasi pribadi siswa di luar jam pelajaran.\n• Karya terbaik pemenang lomba seni tingkat kelas, sekolah, atau daerah.\n\nTahapan pelaksanaannya berjalan berurutan: membentuk kepanitiaan → menyusun proposal kegiatan (tema, waktu, ruang, jadwal, anggaran) → pengumpulan, seleksi/kurasi & pembuatan label karya → penataan ruang (display sketsel, pedestal 3D, pencahayaan, dan alur pengunjung) → pelaksanaan & rapat evaluasi pasca-pameran.',
        highlights: [
          'Sumber Karya: Tugas Semester · Mandiri · Pemenang Lomba',
          'Panitia → Proposal → Kurasi & Label Karya',
          'Display Nyaman: Sketsel, Pedestal & Lampu',
          'Dokumentasi, Buku Tamu & Evaluasi Kegiatan',
        ],
        imageCaption: 'Kurasi karya, tata ruang, dan pencahayaan membuat pameran kelas tampil seperti galeri',
      },
      {
        heading: '2. Analisis Konsep, Prosedur, Fungsi & Nilai Estetis',
        body:
          'Saat melakukan analisis dan kritik karya seni rupa di kelas XI, periksa empat aspek utama secara menyeluruh:\n• Konsep: Gagasan besar, tema, atau masalah sosial–budaya apa yang melatarbelakangi lahirnya karya?\n• Prosedur: Langkah teknis dan media apa yang dipakai seniman (sketsa awal, cetak grafis, pahat, plakat, aquarel, atau teknik campuran)?\n• Fungsi Praktis vs Estetis: Apakah karya memiliki kegunaan fungsional sehari-hari (fungsi praktis, misal keramik vas/poster edukasi) atau murni dinikmati keindahannya (fungsi estetis, misal lukisan ekspresif/patung)?\n• Nilai Estetis: Terdiri dari nilai objektif (terletak pada keharmonisan unsur rupa dan komposisi karya itu sendiri) dan nilai subjektif (dipengaruhi pengalaman, selera, serta suasana batin pengamat).',
        highlights: [
          'Konsep: Ide & Latar Belakang Tema Karya',
          'Prosedur: Media, Alat & Tahapan Teknik',
          'Fungsi: Praktis (Pakai) vs Estetis (Keindahan)',
          'Nilai Estetis: Objektif (Karya) & Subjektif (Pengamat)',
        ],
        imageCaption: 'Empat aspek tajam untuk menganalisis dan menulis kritik karya seni rupa',
      },
      {
        heading: '3. Mengenal Tiga Maestro Perupa Indonesia',
        body:
          'Indonesia bangga memiliki deretan maestro seni rupa yang karyanya dikagumi di museum dunia. Tiga tokoh kunci yang wajib kamu kenali:\n• Raden Saleh (Raden Saleh Sjarif Boestaman, 1811–1880): Pelopor seni lukis modern Indonesia yang memadukan romantisme Eropa dengan jiwa kepahlawanan Nusantara. Ciri khasnya adalah komposisi dramatis, pencahayaan kontras, dan ketelitian anatomi—salah satu karya terkenalnya adalah "Penangkapan Pangeran Diponegoro".\n• Affandi (1907–1990): Maestro beraliran ekspresionisme yang terkenal dengan teknik melukis langsung memencet cat minyak dari tube ke atas kanvas (impasto) menggunakan jari-jari tangannya. Sapuan garisnya melingkar penuh energi dan emosi jujur, contohnya "Potret Diri" dan lukisan matahari.\n• Basuki Abdullah (1915–1993): Tokoh beraliran realis–naturalis yang mahir melukis potret tokoh, keindahan alam tropis, dan figur dengan sapuan lembut, halus, serta proporsi sangat realistis sehingga tampak bercahaya dan anggun.',
        highlights: [
          'Raden Saleh: Pelopor Modern · Gaya Romantisme Dramatis',
          'Affandi: Ekspresionisme · Cat Langsung dari Tube (Impasto)',
          'Basuki Abdullah: Realis–Naturalis · Potret & Alam Halus',
        ],
        imageCaption: 'Tiga gaya berbeda—romantisme, ekspresionisme, dan realisme—dalam sejarah seni Indonesia',
      },
      {
        heading: '4. Eksplorasi Ide, Media & Teknik Baru (2D & 3D)',
        body:
          'Selaras dengan pendekatan Kurikulum Merdeka, kamu didorong tidak berhenti meniru gaya lama, melainkan melakukan eksplorasi kreatif:\n• Karya 2D Eksperimental: Gabungkan media campuran (mixed media)—misalnya cat akrilik dengan potongan kertas koran/kain perca, atau lukisan berpadu motif digital.\n• Karya 3D Eksperimental: Olah bahan ramah lingkungan sekitar (kardus tebal, tanah liat, kawat, bambu, botol daur ulang) menjadi patung figuratif, relief dinding, atau instalasi mini bertema lingkungan sekolah.\n• Catatan Proses (Jurnal Visual): Dokumentasikan setiap percobaan gagal maupun berhasil—karena proses berpikir kreatif sama berharganya dengan hasil akhir!',
        highlights: [
          'Mixed Media 2D: Cat + Kolase / Kain / Grafis Digital',
          'Eksplorasi 3D: Tanah Liat, Bambu, Kawat & Daur Ulang',
          'Simpan Jurnal Visual dari Ide Awal ke Karya Jadi',
        ],
        imageCaption: 'Eksplorasi media campuran membuka ruang kreativitas lintas dimensi 2D dan 3D',
      },
    ],
    artCards: [
      {
        badge: 'Raden Saleh',
        title: 'Romantisme',
        detail: 'Pelopor seni lukis modern Indonesia dengan komposisi dramatis, kontras cahaya kuat, dan kisah heroik.',
      },
      {
        badge: 'Affandi',
        title: 'Ekspresionisme',
        detail: 'Ciri khas memencet cat langsung dari tube ke kanvas (impasto) untuk menyalurkan emosi spontan.',
      },
      {
        badge: 'Basuki Abdullah',
        title: 'Realis–Naturalis',
        detail: 'Mahir melukis potret tokoh dan panorama alam tropis dengan sapuan halus, anggun, dan bercahaya.',
      },
    ],
    keyConcepts: [
      { term: 'Nilai Estetis Objektif', definition: 'Keindahan yang melekat langsung pada susunan fisik karya (garis, warna, tekstur, harmoni, keseimbangan).' },
      { term: 'Nilai Estetis Subjektif', definition: 'Penilaian keindahan yang dipengaruhi selera, emosi, wawasan, dan pengalaman pribadi masing-masing pengamat.' },
      { term: 'Romantisme', definition: 'Aliran lukis yang menonjolkan emosi kuat, pencahayaan dramatis, keagungan alam, serta kisah kepahlawanan.' },
      { term: 'Ekspresionisme', definition: 'Aliran seni yang mengutamakan kebebasan meluapkan perasaan batin lewat sapuan warna dan garis spontan.' },
      { term: 'Teknik Impasto', definition: 'Teknik melukis dengan olesan cat minyak/akrilik sangat tebal sehingga membentuk tekstur timbul pada permukaan kanvas.' },
      { term: 'Mixed Media', definition: 'Penggabungan lebih dari satu jenis bahan atau teknik berbeda (mis. cat, kolase kertas, kain, digital) dalam satu karya.' },
    ],
    workedExample:
      'Contoh Analisis Karya Maestro — Membandingkan Affandi & Basuki Abdullah:\n• Affandi (Ekspresionisme): Mengutamakan ledakan emosi dan energi gerak lewat garis tebal berputar serta cat timbul (impasto).\n• Basuki Abdullah (Realis–Naturalis): Mengutamakan kehalusan gradasi cahaya, detail anatomi wajah/kulit, dan ketepatan proporsi nyata.\n• Pelajaran Penting: Kedua karya sama-sama bernilai estetis tinggi meski menggunakan prosedur dan konsep artistik yang sangat berbeda!',
    reflectionQuestions: [
      'Jelaskan perbedaan antara nilai estetis objektif dan nilai estetis subjektif dalam sebuah karya seni rupa!',
      'Apa ciri teknik khas yang langsung membedakan lukisan Affandi dari lukisan Basuki Abdullah?',
      'Jika kelasmu akan menggelar pameran akhir semester, karya 2D/3D seperti apa yang paling layak dikurasi dan mengapa?',
    ],
    practiceTask:
      'Buatlah 1 lembar profil perbandingan dua maestro perupa Indonesia (pilih dari Raden Saleh, Affandi, atau Basuki Abdullah): tuliskan aliran, ciri teknik, contoh karya terkenal, serta nilai estetis yang paling menarik perhatianmu. Di bawahnya, buat sketsa konsep 1 karya eksplorasi mixed media versimu sendiri!',
  },

  // =========================================================================
  // 2. SENI MUSIK — Alat Musik Barat (Modal, Tonal, Atonal) & Kritik Musik
  // =========================================================================
  {
    id: 'ba-seni-budaya-xi-genap-musik',
    subjectName: 'Seni Budaya',
    chapterNumber: 6,
    chapterLabel: 'Buku 2 · Seni Musik XI (Genap)',
    title: 'Alat Musik Barat (Modal, Tonal, Atonal), Ansambel & Kritik Musik',
    bookField: 'Seni Musik',
    bookGrade: 'XI',
    bookTheme: 'Musik Modal–Tonal–Atonal & Kritik',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Menguasai konsep musik modal, tonal, dan atonal, praktik alat musik Barat secara solo maupun ansambel, menyusun aransemen harmoni, dan menulis kritik/karya tulis musik.',
    coverKey: 'seni_musik_xi_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XI',
    learningObjectives: [
      'Membedakan konsep tangga nada dan karakter bunyi musik modal, tonal, dan atonal.',
      'Mengelompokkan dan memahami peran alat musik Barat dalam permainan perorangan (solo) maupun kelompok (ansambel).',
      'Menyusun aransemen sederhana dengan paduan harmoni lalu menyajikannya secara kompak di kelas.',
      'Menuangkan hasil pengamatan pertunjukan musik ke dalam bentuk ulasan kritik atau karya tulis musik yang sistematis.',
    ],
    summary:
      'Mengapa lagu pop terasa nyaman dan "pulang" ke satu nada akhir, sedangkan musik film horor terdengar tegang tanpa pusat nada, dan lagu daerah atau klasik kuno terasa syahdu penuh nuansa khas? Jawabannya ada pada tiga sistem nada besar dunia musik: Modal, Tonal, dan Atonal! Di buku ini, kamu akan memahami ketiga sistem tersebut, mempraktikkan ansambel alat musik Barat di kelas, merangkai aransemen harmoni, lalu mengabadikan analisismu menjadi tulisan kritik musik yang bernas.',
    sections: [
      {
        heading: '1. Memahami Konsep Musik Modal, Tonal & Atonal',
        body:
          'Dalam teori musik Barat maupun perbandingan musik dunia, karya musik dapat dikelompokkan menurut sistem pengaturan nadanya:\n• Musik Modal: Berpusat pada satu rangkaian nada (modus) tertentu tanpa aturan harmoni akor fungsional yang kaku—menghasilkan nuansa khas, kuno, khidmat, atau etnik. Contohnya Gregorian chant abad pertengahan, beberapa tangga nada jazz modal, maupun kemiripannya dengan nuansa tangga nada pelog/slendro daerah.\n• Musik Tonal: Musik yang memiliki nada dasar (tonika) jelas sebagai "rumah" atau pusat gravitasi lagu (seperti tangga nada Mayor & Minor modern). Sistem ini sangat akrab di telinga lewat hubungan akor I–IV–V yang menimbulkan rasa tegang lalu lega ("pulang"). Hampir seluruh lagu pop, klasik, dan lagu kebangsaan bersifat tonal.\n• Musik Atonal: Musik modern/kontemporer (dipelopori era Arnold Schoenberg) yang dengan sengaja meninggalkan pusat nada (tonika). Seluruh 12 nada kromatis diperlakukan setara sehingga terdengar eksperimental, bebas, misterius, dan sering dipakai sebagai pengiring ketegangan dalam film atau musik seni kontemporer.',
        highlights: [
          'Modal: Satu Modus Khas · Nuansa Etnik & Khidmat',
          'Tonal: Ada Nada Dasar (Tonika) · Mayor & Minor',
          'Atonal: Tanpa Pusat Nada · Eksperimental & Bebas',
        ],
        imageCaption: 'Gelombang visual yang membedakan nuansa bunyi modal, tonal, dan atonal',
      },
      {
        heading: '2. Alat Musik Barat: Solo & Ansambel Sekolah',
        body:
          'Untuk mempraktikkan musik Barat secara solo maupun kelompok (ansambel) di kelas, kenali pembagian fungsi alat musiknya:\n• Instrumen Melodis: Membawakan lagu/tema utama (misal biola, flute, rekorder, pianika, saksofon, vokal).\n• Instrumen Harmonis: Membangun akor pengiring agar lagu terasa utuh dan kaya (misal gitar akustik, keyboard, piano, ukulele).\n• Instrumen Ritmis: Menjaga tempo, aksen, dan semangat ketukan (misal cajon, snare drum, tamborin, triangle, drum set).\n\nKunci sukses bermain ansambel adalah saling mendengarkan! Jangan bermain paling keras sendiri—pemain harmonis dan ritmis harus memberi ruang agar suara pembawa melodi tetap menonjol jelas.',
        highlights: [
          'Melodis: Biola, Flute, Rekorder, Pianika',
          'Harmonis: Gitar Akustik, Keyboard, Piano',
          'Ritmis: Cajon, Snare, Tamborin, Drum Set',
          'Kunci Ansambel: Saling Mendengar & Balance',
        ],
        imageCaption: 'Perpaduan alat musik melodis, harmonis, dan ritmis dalam ansambel siswa SMA',
      },
      {
        heading: '3. Menggubah & Menyajikan Aransemen Harmoni',
        body:
          'Sebelum naik pentas di depan kelas, susunlah aransemen kelompok melalui empat langkah:\n1. Tentukan Nada Dasar yang Nyaman: Sesuaikan tonalitas (misal C Mayor atau G Mayor) dengan jangkauan suara penyanyi dan kemudahan fingering pemain gitar/keyboard.\n2. Rancang Pembagian Peran per Bagian Lagu: Pada intro cukup gitar & flute; di bait masuk vokal + keyboard lembut; di bagian reff seluruh instrumen bermain bersama dengan dinamika penuh.\n3. Perkuat Harmoni: Gunakan perpindahan akor halus (contoh: C – Em – F – G) atau tambahkan suara harmoni ke-2 (interval terts/3 nada di atas) pada kalimat klimaks.\n4. Latih Transisi & Ending: Pastikan seluruh pemain menatap isyarat aba-aba bersama saat mulai, berubah tempo, dan berhenti serentak di akhir lagu.',
        highlights: [
          '1. Pilih Tonalitas Nyaman untuk Semua Pemain',
          '2. Atur Lapisan Masuk–Keluar Tiap Instrumen',
          '3. Tambahkan Akor Penghubung & Harmoni Vokal',
          '4. Sepakati Aba-Aba Mulai & Berhenti Serentak',
        ],
        imageCaption: 'Langkah rapi menyusun dan menampilkan aransemen ansambel di ruang kelas',
      },
      {
        heading: '4. Menulis Kritik atau Karya Tulis Musik',
        body:
          'Hasil pengamatan pertunjukan musik dapat diwujudkan dalam tulisan kritik maupun karya tulis musik singkat yang runtut:\n• Pendahuluan (Identitas): Judul karya, pencipta/pengaransemen, format permainan (solo/ansambel), alat musik Barat yang dipakai, dan suasana acara.\n• Pembahasan (Analisis Musikal): Uraikan sistem nada (modal/tonal/atonal), kestabilan ritme & tempo, ketepatan intonasi/melodi, keseimbangan harmoni antaralat, serta penggunaan dinamika.\n• Penutup (Apresiasi & Evaluasi): Simpulkan kesan artistik dan pesan lagu, hargai kekuatan utama pemain, serta cantumkan 1–2 saran latihan yang spesifik dan membangun.',
        highlights: [
          'Pendahuluan: Identitas Karya, Format & Instrumen',
          'Pembahasan: Sistem Nada, Tempo, Harmoni & Dinamika',
          'Penutup: Kesan Artistik, Apresiasi & Saran',
        ],
        imageCaption: 'Sistematika praktis menyusun kritik atau karya tulis apresiasi musik',
      },
    ],
    artCards: [
      {
        badge: 'Modal',
        title: 'Nuansa Modus Khas',
        detail: 'Bertumpu pada satu modus/susunan nada khas dengan kesan syahdu, kuno, atau warna etnik tersendiri.',
      },
      {
        badge: 'Tonal',
        title: 'Pusat Nada (Tonika)',
        detail: 'Memiliki tangga nada Mayor/Minor jelas dan gerak akor I–IV–V yang akrab serta terasa "pulang".',
      },
      {
        badge: 'Atonal',
        title: 'Tanpa Pusat Nada',
        detail: 'Memperlakukan semua nada secara bebas tanpa tonika—menghasilkan efek tegang, modern, & eksperimental.',
      },
    ],
    keyConcepts: [
      { term: 'Musik Modal', definition: 'Sistem musik yang bertumpu pada satu deret nada (modus) tertentu tanpa hubungan harmoni fungsional Mayor–Minor.' },
      { term: 'Musik Tonal', definition: 'Sistem musik yang memiliki nada dasar (tonika) sebagai pusat gravitasi lagu dan gerak akor terstruktur.' },
      { term: 'Musik Atonal', definition: 'Sistem musik kontemporer yang sengaja tidak menggunakan pusat nada sehingga terdengar bebas dan penuh eksperimen.' },
      { term: 'Tonika', definition: 'Nada dasar atau akor tingkat I yang memberi rasa stabil dan menjadi tempat "pulang" sebuah melodi tonal.' },
      { term: 'Interval Terts', definition: 'Jarak dua nada yang sering digunakan untuk membangun suara harmoni kedua yang manis di telinga.' },
      { term: 'Balance Ansambel', definition: 'Keseimbangan volume permainan antaralat musik sehingga melodi utama terdengar jelas dan harmoni menyatu.' },
    ],
    workedExample:
      'Contoh Pengamatan Cepat pada 3 Cuplikan Musik:\n• Musik Modal: Melodi flute pelan memakai modus Dorian tanpa akor penuh—suasana tenang, klasik, seperti dongeng kuno.\n• Musik Tonal: Ansambel gitar–keyboard–biola di tangga nada G Mayor (progresi G–Em–C–D–G)—ceria, akrab, dan tuntas di nada G.\n• Musik Atonal: Gesekan nada disonan tinggi–rendah acak di biola & tuts hitam–putih piano untuk adegan tegang film—misterius tanpa nada "pulang".',
    reflectionQuestions: [
      'Mengapa sebagian besar lagu pop modern termasuk musik tonal, sedangkan beberapa musik latar film tegang bersifat atonal?',
      'Sebutkan contoh masing-masing 2 alat musik Barat yang berfungsi sebagai instrumen melodis, harmonis, dan ritmis!',
      'Apa saja tiga bagian wajib saat menyusun tulisan kritik atau karya tulis apresiasi pertunjukan musik?',
    ],
    practiceTask:
      'Rancanglah konsep ansambel alat musik Barat 4–5 siswa untuk membawakan 1 lagu tonal pilihanmu (mis. memakai gitar, keyboard, rekorder/flute, cajon). Setelah mengamati satu penampilan kelompok lain (atau rekaman pertunjukan), tulislah kritik musik 3 paragraf yang mencantumkan identifikasi sistem nada, kualitas permainan ansambel, dan saran membangun!',
  },

  // =========================================================================
  // 3. SENI TARI — Eksplorasi Tari Kreasi Baru & Tata Pentas Tari
  // =========================================================================
  {
    id: 'ba-seni-budaya-xi-genap-tari',
    subjectName: 'Seni Budaya',
    chapterNumber: 7,
    chapterLabel: 'Buku 3 · Seni Tari XI (Genap)',
    title: 'Tari Kreasi Baru, Simbol Estetis & Tata Pentas Pertunjukan',
    bookField: 'Seni Tari',
    bookGrade: 'XI',
    bookTheme: 'Tari Kreasi · Simbol & Tata Pentas',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Membandingkan tari tradisional dengan tari kreasi baru, mengevaluasi gerak berdasarkan tenaga–ruang–waktu, membedah simbol dan iringan, serta merancang tata pentas tari (panggung, lampu, rias, busana).',
    coverKey: 'seni_tari_xi_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XI',
    learningObjectives: [
      'Membandingkan karakteristik gerak tari tradisional dengan tari kreasi baru.',
      'Mengeksplorasi dan mengevaluasi rangkaian gerak tari kreasi berdasarkan elemen tenaga, ruang, dan waktu.',
      'Menganalisis makna simbolis gerak, busana, fungsi, dan iringan musik dalam pertunjukan tari.',
      'Merancang elemen tata pentas tari (tata panggung, tata lampu, tata rias, dan busana) agar penyajian lebih komunikatif.',
    ],
    summary:
      'Tari kreasi baru adalah jembatan serasi antara warisan tradisi dan semangat kreativitas generasi muda! Berakar pada kekayaan gerak Nusantara, penari dapat bereksperimen dengan tenaga, pola lantai, dan iringan masa kini—lalu menghidupkannya lewat panggung, tata lampu berwarna, rias karakter, dan busana indah. Buku ini memandumu mengeksplorasi tari kreasi sekaligus merancang tata pentas yang komunikatif dan memikat penonton.',
    sections: [
      {
        heading: '1. Membandingkan Tari Tradisional & Tari Kreasi Baru',
        body:
          'Agar dapat mengeksplorasi tari dengan tepat, kenali perbedaan utama antara tari tradisional dan tari kreasi baru:\n• Tari Tradisional: Mengikuti pakem baku daerah yang diwariskan turun-temurun—ragam gerak, iringan musik, busana, dan urutannya relatif tetap untuk menjaga keaslian budaya.\n• Tari Kreasi Baru: Tetap berpijak pada semangat/motif budaya (berpolakan tradisi) maupun bebas (non-tradisi), namun dikreasikan ulang secara lebih segar—baik dari segi gerak, pola lantai, durasi, iringan musik perpaduan, maupun tata kostum modern yang tetap sopan dan estetis.',
        highlights: [
          'Tradisional: Pakem Baku & Warisan Turun-Temurun',
          'Kreasi Baru: Inovasi Gerak, Pola Lantai & Musik',
          'Tetap Mengakar pada Nilai Budaya & Estetika',
        ],
        imageCaption: 'Tari kreasi baru memadukan akar budaya daerah dengan inovasi panggung modern',
      },
      {
        heading: '2. Eksplorasi & Evaluasi Gerak (Tenaga, Ruang & Waktu)',
        body:
          'Saat merangkai tari kreasi kelompok, uji kualitas setiap rangkaian gerak memakai tiga elemen inti:\n• Evaluasi Tenaga: Apakah ada kontras antara bagian lembut yang mengalir dan bagian tegas/dinamis agar pertunjukan tidak terasa datar?\n• Evaluasi Ruang: Apakah perpindahan pola lantai (garis lurus, diagonal, lingkaran, menyilang) terlihat rapi, memberi ruang gerak aman, dan memanfaatkan level rendah–sedang–tinggi?\n• Evaluasi Waktu: Apakah durasi total pas, tempo cepat–lambat sesuai puncak cerita (klimaks), dan transisi antarragam jatuh tepat pada ketukan musik?',
        highlights: [
          'Tenaga: Hadirkan Kontras Lemah–Kuat yang Hidup',
          'Ruang: Pola Lantai Bervariasi & Level Seimbang',
          'Waktu: Tempo Dinamis & Jatuh Hitungan Tepat',
        ],
        imageCaption: 'Evaluasi tenaga, ruang, dan waktu membuat koreografi kreasi makin matang',
      },
      {
        heading: '3. Simbol, Fungsi & Nilai Estetis dalam Tari Kreasi',
        body:
          'Walaupun lebih bebas, tari kreasi yang bermakna tetap memperhatikan tiga dimensi artistik:\n• Simbol Gerak, Busana & Iringan: Gerak merangkul melambangkan persahabatan; kain panjang yang berkibar menegaskan kebebasan atau aliran sungai; bunyi perkusi cepat memperkuat kesan semangat perjuangan.\n• Fungsi Sosial: Menjadi sarana ekspresi kreatif generasi muda, media edukasi lingkungan/sejarah, pengisi festival sekolah, maupun promosi wisata budaya daerah.\n• Nilai Estetis: Perpaduan harmonis antara keindahan teknis gerak (wiraga), keselarasan irama musik (wirama), serta kekuatan ekspresi batin penari (wirasa).',
        highlights: [
          'Simbol: Gerak, Busana & Iringan Saling Bercerita',
          'Fungsi: Ekspresi, Edukasi, Festival & Promosi Budaya',
          'Nilai Estetis: Harmoni Wiraga · Wirama · Wirasa',
        ],
        imageCaption: 'Iringan musik dan simbol busana memperjelas pesan di balik setiap tarian',
      },
      {
        heading: '4. Elemen Tata Pentas Tari agar Lebih Komunikatif',
        body:
          'Gerak tari yang indah akan jauh lebih kuat maknanya bila didukung empat elemen tata pentas berikut:\n• Tata Panggung (Scenery): Mengatur latar belakang, level panggung (riser), dan penempatan dekorasi sederhana agar tidak mengganggu lintasan lari/putaran penari.\n• Tata Lampu (Lighting): Lampu warna hangat (kuning/oranye) cocok untuk suasana ceria atau senja; biru sejuk untuk adegan malam/sedih; lampu sorot (spotlight) untuk menonjolkan penari utama atau puncak adegan.\n• Tata Rias: Menegaskan ekspresi mata dan garis wajah agar tetap terbaca jelas dari kursi penonton paling belakang.\n• Tata Busana: Desain nyaman bergerak (tidak membatasi ayunan tangan/kaki), serasi warnanya dengan tata lampu, dan mencerminkan tema atau identitas daerah.',
        highlights: [
          'Tata Panggung: Aman untuk Lintasan & Pola Lantai',
          'Tata Lampu: Bangun Suasana Emosi & Fokus Adegan',
          'Tata Rias: Pertegas Karakter Hingga Kursi Belakang',
          'Tata Busana: Nyaman Bergerak & Selaras Tema',
        ],
        imageCaption: 'Empat unsur tata pentas menyempurnakan komunikasi artistik pertunjukan tari',
      },
    ],
    artCards: [
      {
        badge: 'Koreografi',
        title: 'Tradisi vs Kreasi',
        detail: 'Tradisional menjaga pakem baku daerah; kreasi baru mengembangkan gerak, pola lantai, dan iringan segar.',
      },
      {
        badge: 'Tata Pentas',
        title: 'Panggung & Lampu',
        detail: 'Ruang pentas aman untuk formasi; warna lampu (hangat/sejuk/sorot) memperkuat suasana tiap babak.',
      },
      {
        badge: 'Visual',
        title: 'Rias & Busana',
        detail: 'Rias menegaskan ekspresi wajah dari jauh; busana nyaman digerakkan dan membawa simbol warna tema.',
      },
    ],
    keyConcepts: [
      { term: 'Tari Kreasi Baru', definition: 'Karya tari hasil inovasi pengembangan gerak, pola lantai, musik, atau busana yang berpijak pada tradisi maupun ide bebas.' },
      { term: 'Tata Lampu (Lighting)', definition: 'Pengaturan intensitas, arah, dan warna cahaya panggung untuk membangun suasana emosi serta memfokuskan perhatian penonton.' },
      { term: 'Tata Panggung', definition: 'Penataan ruang bermain, latar belakang, dan dekorasi panggung agar estetis namun tetap aman bagi pergerakan penari.' },
      { term: 'Rias Karakter', definition: 'Teknik rias wajah khusus untuk mempertegas sifat tokoh (anggun, gagah, ceria, tua) agar mudah terbaca dari jarak jauh.' },
      { term: 'Klimaks Tari', definition: 'Bagian puncak dinamika dalam sebuah koreografi yang biasanya ditandai energi gerak paling kuat atau perubahan formasi besar.' },
      { term: 'Nilai Komunikatif', definition: 'Kemampuan pertunjukan tari menyampaikan ide, suasana, dan pesan cerita sehingga mudah dipahami oleh penonton.' },
    ],
    workedExample:
      'Contoh Konsep Tata Pentas — Tari Kreasi "Cahaya Tapis di Senja Bahuga" (5 Penari):\n• Gerak & Formasi: Memadukan ayunan selendang khas tari Lampung dengan lompatan ringan kreasi baru; transisi pola lantai segitiga → diagonal → lingkaran.\n• Tata Panggung & Lampu: Latar kain tipis motif tapis sederhana; lampu berubah dari biru lembut (awal) ke kuning emas hangat (klimaks) dengan sorot tengah saat sembah penutup.\n• Busana & Rias: Kebaya modifikasi marun–emas yang ringan bergerak, kain pendek di atas mata kaki agar aman melangkah cepat, serta rias mata tegas namun ramah.',
    reflectionQuestions: [
      'Sebutkan 2 persamaan dan 2 perbedaan antara tari tradisional dan tari kreasi baru!',
      'Mengapa warna dan arah tata lampu dapat memengaruhi emosi penonton saat menonton pertunjukan tari?',
      'Bagaimana cara memastikan busana tari kreasi tetap indah secara simbolis sekaligus nyaman untuk gerakan dinamis?',
    ],
    practiceTask:
      'Rancanglah konsep mini tari kreasi kelompok (3–5 penari, durasi 3 menit) bertema budaya atau alam daerahmu! Buatlah 1 lembar rancangan berisi: (a) judul & inspirasi tradisi, (b) sketsa 3 perubahan pola lantai beserta dinamika tenaga & waktu, dan (c) rencana tata pentas sederhana (latar, warna lampu, rias, dan busana).',
  },

  // =========================================================================
  // 4. SENI TEATER — Unsur Internal, Jenis Teater & Pementasan Drama
  // =========================================================================
  {
    id: 'ba-seni-budaya-xi-genap-teater',
    subjectName: 'Seni Budaya',
    chapterNumber: 8,
    chapterLabel: 'Buku 4 · Seni Teater XI (Genap)',
    title: 'Unsur Internal, Ragam Jenis Teater & Pementasan Evaluasi Drama',
    bookField: 'Seni Teater',
    bookGrade: 'XI',
    bookTheme: 'Jenis Teater · Casting & Evaluasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Mengenal ragam jenis teater (boneka, musikal, dramatik) beserta 5 unsur internalnya, merancang casting dan artistik, hingga praktik pementasan dan evaluasi proses kreatif drama.',
    coverKey: 'seni_teater_xi_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XI',
    learningObjectives: [
      'Mengidentifikasi ragam jenis teater: teater boneka, drama musikal, dan teater dramatik.',
      'Menjelaskan lima unsur internal pembentuk teater: naskah, pemain, sutradara, pentas, dan properti.',
      'Menyusun konsep garapan, pemilihan peran (casting), latihan olah tubuh–vokal, serta rancangan artistik panggung.',
      'Melaksanakan pementasan teater modern maupun adaptasi tradisi lalu melakukan evaluasi proses kreatif.',
    ],
    summary:
      'Tahukah kamu bahwa drama musikal penuh lagu, pertunjukan wayang boneka yang jenaka, dan pementasan drama serius di panggung besar sama-sama dibangun dari lima unsur internal yang sama? Di buku penutup kelas XI ini, kamu akan menjelajahi tiga bentuk teater populer, membedah lima pilar internal pertunjukan, belajar proses casting dan penyusunan konsep garapan, hingga menuntaskan pementasan serta evaluasi jujur bersama timmu!',
    sections: [
      {
        heading: '1. Ragam Jenis Teater: Boneka, Musikal & Dramatik',
        body:
          'Seni teater berkembang menjadi beragam format kreatif sesuai media dan gaya penyampaiannya. Tiga jenis populer yang penting kamu kenali:\n• Teater Boneka: Cerita dimainkan melalui figur tiruan seperti wayang kulit, wayang golek, marionette (boneka bertali), atau boneka tangan. Kekuatannya ada pada keterampilan dalang/operator menggerakkan boneka dan mengisi beragam warna suara karakter.\n• Drama Musikal: Memadukan dialog akting, lagu/nyanyian, musik pengiring hidup, serta koreografi tari untuk membawa alur cerita—suasananya sangat dinamis, ceria, dan penuh energi emosional.\n• Teater Dramatik: Mengutamakan keutuhan alur konflik, dialog tajam, serta kedalaman psikologis karakter tokoh sehingga penonton diajak larut berpikir dan merasakan peristiwa dramatis di atas panggung.',
        highlights: [
          'Teater Boneka: Wayang, Marionette & Boneka Tangan',
          'Drama Musikal: Dialog + Lagu + Tari + Musik',
          'Teater Dramatik: Alur Konflik & Pendalaman Karakter',
        ],
        imageCaption: 'Tiga ragam teater dengan kekhasan media, energi, dan pendekatan cerita masing-masing',
      },
      {
        heading: '2. Lima Unsur Internal Pembentuk Teater',
        body:
          'Apa pun jenis teaternya, sebuah pertunjukan berdiri kokoh berkat kerja lima unsur internal berikut:\n1. Naskah / Lakon: Tulang punggung cerita yang memuat tema, latar tempat–waktu, watak tokoh, dialog, dan puncak konflik.\n2. Pemain (Aktor): Penggerak cerita di panggung yang menerjemahkan karakter naskah lewat olah tubuh, vokal, dan penghayatan emosi.\n3. Sutradara: Nakhoda artistik yang menyatukan tafsir naskah, mengatur posisi panggung (blocking), irama adegan, serta mengarahkan seluruh kru.\n4. Pentas / Panggung: Ruang bermain tempat seluruh peristiwa cerita berlangsung (baik panggung proscenium, arena, maupun halaman sekolah).\n5. Properti: Seluruh benda yang dipakai pemain atau menghias ruang pentas (meja, kursi, surat, keris, keranjang, payung) guna mempertegas latar dan mendukung akting.',
        highlights: [
          '1. Naskah: Tema, Tokoh, Konflik & Dialog',
          '2. Pemain: Tubuh, Vokal & Penghayatan Peran',
          '3. Sutradara: Pengarah Konsep & Irama Adegan',
          '4. Pentas: Ruang Peristiwa Pertunjukan',
          '5. Properti: Benda Pendukung Aksi & Latar',
        ],
        imageCaption: 'Lima pilar internal yang wajib ada agar pertunjukan teater berjalan utuh',
      },
      {
        heading: '3. Perancangan Garapan, Casting & Latihan Terpadu',
        body:
          'Setelah memilih jenis teater (modern atau adaptasi cerita tradisi), jalankan tahap perancangan secara sistematis:\n• Penyusunan Konsep Garapan: Tentukan gaya penyajian, pesan utama, target penonton, serta perkiraan durasi.\n• Pemilihan Peran (Casting): Lakukan uji baca dialog singkat agar setiap siswa mendapat peran yang cocok dengan karakter suara, ekspresi, dan potensi tubuhnya—peran kecil pun sama pentingnya bagi keutuhan cerita!\n• Latihan Olah Tubuh & Vokal Rutin: Fokus pada kelenturan gerak, ketepatan artikulasi, proyeksi suara di aula/kelas, dan kestabilan napas.\n• Perancangan Artistik Panggung: Rinci daftar properti wajib, latar dekorasi sederhana dari bahan terjangkau, rancangan kostum/rias karakter, serta cue sheet lampu dan musik.',
        highlights: [
          'Konsep Garapan: Gaya, Pesan & Target Durasi',
          'Casting: Cocokkan Karakter Peran dengan Potensi Aktor',
          'Latihan Rutin: Olah Tubuh, Vokal & Kerja Sama',
          'Artistik: Daftar Properti, Kostum & Cue Sheet',
        ],
        imageCaption: 'Casting tepat dan catatan teknis rapi memperlancar perjalanan menuju hari pentas',
      },
      {
        heading: '4. Pementasan & Evaluasi Proses Kreatif Drama',
        body:
          'Tirai ditutup bukan berarti proses belajar berakhir! Setelah menampilkan drama modern atau adaptasi cerita rakyat, gelar sesi evaluasi yang hangat, jujur, dan membangun bersama seluruh tim:\n• Evaluasi Artistik: Apakah alur cerita mudah dipahami, dialog terdengar jernih, tempo adegan pas, dan pergantian properti berjalan mulus?\n• Evaluasi Kolaborasi: Apa kendala terbesar saat latihan? Apakah komunikasi antara sutradara, aktor, dan tim balik layar berjalan saling mendukung?\n• Catatan Perbaikan & Apresiasi: Berikan pujian tulus atas pencapaian tim (keberanian tampil, kreativitas kostum, kekompakan), lalu catat 2–3 hal konkret untuk pementasan kelas XII nanti!',
        highlights: [
          'Uji Kejelasan Cerita, Vokal & Tempo Adegan',
          'Tinjau Kelancaran Pergantian Properti & Musik',
          'Refleksi Komunikasi Tim Depan–Belakang Layar',
          'Awali Evaluasi dengan Apresiasi Tulus',
        ],
        imageCaption: 'Evaluasi pasca-pementasan mematangkan keterampilan artistik dan kerja tim siswa',
      },
    ],
    artCards: [
      {
        badge: 'Jenis',
        title: '3 Ragam Teater',
        detail: 'Teater boneka (dalang & figur), drama musikal (dialog–lagu–tari), dan teater dramatik (konflik mendalam).',
      },
      {
        badge: 'Internal',
        title: '5 Unsur Wajib',
        detail: 'Naskah, pemain, sutradara, pentas, dan properti saling terhubung dalam satu pertunjukan utuh.',
      },
      {
        badge: 'Proses',
        title: 'Casting hingga Evaluasi',
        detail: 'Susun konsep → casting peran → latihan & artistik → pementasan → evaluasi jujur & apresiatif.',
      },
    ],
    keyConcepts: [
      { term: 'Casting', definition: 'Proses memilih dan menentukan pemeran yang paling sesuai dengan karakter fisik, vokal, dan penghayatan tokoh.' },
      { term: 'Teater Boneka', definition: 'Pertunjukan lakon yang dimainkan lewat boneka atau figur tiruan (wayang kulit/golek, marionette, boneka tangan).' },
      { term: 'Drama Musikal', definition: 'Bentuk teater yang mengintegrasikan dialog, nyanyian, musik pengiring, dan tarian sebagai pencerita utama.' },
      { term: 'Teater Dramatik', definition: 'Pertunjukan teater yang berfokus kuat pada alur konflik dramatis, dialog, dan kedalaman psikologis karakter.' },
      { term: 'Cue Sheet', definition: 'Lembar catatan urutan waktu tepat masuknya lampu, musik latar, efek suara, atau perpindahan properti selama pentas.' },
      { term: 'Properti', definition: 'Semua benda yang digerakkan pemain (hand props) maupun pelengkap ruang pentas (set props) untuk mendukung cerita.' },
    ],
    workedExample:
      'Contoh Evaluasi Pasca-Pementasan — Adaptasi Legenda Rakyat (Durasi 6 Menit):\n• Kekuatan Utama: Casting karakter tokoh utama sangat pas, vokal terdengar lantang hingga barisan belakang, dan kostum kain daerah tampak serasi.\n• Kendala Ditemukan: Pergantian meja properti antarbabak 2 ke 3 memakan waktu 25 detik sehingga irama penonton sempat turun.\n• Rencana Perbaikan: Latih dua kru balik layar khusus perpindahan properti dengan cue sheet lampu meredup singkat, agar transisi turun di bawah 8 detik.',
    reflectionQuestions: [
      'Jelaskan perbedaan fokus utama antara teater boneka, drama musikal, dan teater dramatik!',
      'Apa jadinya jika salah satu dari 5 unsur internal teater (misalnya sutradara atau properti) diabaikan saat pementasan?',
      'Mengapa sesi evaluasi pasca-pementasan sebaiknya selalu diawali dengan apresiasi sebelum membahas kekurangan?',
    ],
    practiceTask:
      'Susunlah lembar "Konsep Garapan & Evaluasi Mini" untuk pementasan kelasmu (pilih 1: teater boneka sederhana, drama musikal pendek, atau teater dramatik adaptasi cerita tradisi). Cantumkan 5 unsur internal yang akan disiapkan, daftar peran hasil casting, 1 cue sheet singkat (musik/lampu/properti), serta 3 pertanyaan evaluasi untuk diskusi tim setelah pentas!',
  },
];
