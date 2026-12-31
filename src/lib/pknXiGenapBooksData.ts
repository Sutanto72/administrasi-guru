import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — PKn (Pendidikan Pancasila dan Kewarganegaraan) Kelas XI Semester Genap
 * Mata Pelajaran: Pendidikan Pancasila/PKn (Bernuansa Nilai-Nilai Keislaman)
 * Kelas XI · Fase F · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Harmoni dalam Keberagaman & Moderasi Beragama
 * - Bab 2: Menjaga Keutuhan NKRI & Bela Negara
 * - Bab 3: Hubungan Internasional & Diplomasi Perdamaian
 */
export const PKN_KELAS_XI_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Harmoni dalam Keberagaman & Moderasi Beragama
  // =========================================================================
  {
    id: 'ba-pkn-xi-genap-bab1',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · PKn Kelas XI (Genap)',
    title: 'Harmoni dalam Keberagaman & Moderasi Beragama',
    bookField: 'Bab 1',
    bookGrade: 'XI',
    bookTheme: "Bab 1 · Relasi Agama-Negara, Muwathanah & Ukhuwah",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XI Semester Genap — Posisi khas hubungan agama dan negara di Indonesia, konsep kewarganegaraan setara dalam Islam (muwathanah & al-'adalah), serta toleransi (tasamuh) melalui tiga pilar ukhuwah.",
    coverKey: 'pkn_xi_genap_bab1',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas XI',
    learningObjectives: [
      "Menjelaskan posisi Indonesia yang bukan negara teokrasi maupun negara sekuler, melainkan negara Pancasila yang berketuhanan.",
      "Menguraikan konsep kewarganegaraan setara dalam Islam (muwathanah) dan keadilan hukum (al-'adalah).",
      "Menerapkan sikap toleransi (tasamuh) dalam bingkai ukhuwah Islamiyah, ukhuwah wathaniyah, dan ukhuwah basyariyah.",
      "Membangun sikap moderat dalam merawat kerukunan umat beragama di lingkungan sekolah dan masyarakat.",
    ],
    summary:
      "Bagaimana sebuah negara yang begitu beragam keyakinan mampu hidup rukun berdampingan? Indonesia menghadirkan model khas: bukan negara agama (teokrasi) dan bukan pula negara sekuler, melainkan negara Pancasila yang menjamin kemerdekaan beragama warganya. Selaras dengan konsep muwathanah dalam Islam, setiap warga setara di hadapan hukum dan disatukan oleh tiga pilar ukhuwah.",
    sections: [
      {
        heading: "1. Hubungan Agama & Negara di Indonesia",
        body:
          "Indonesia memiliki corak hubungan agama dan negara yang unik serta harmonis. Indonesia bukanlah negara agama (teokrasi) yang hanya mengakui hukum satu agama bagi seluruh warga, dan bukan pula negara sekuler yang memisahkan nilai moral agama dari ruang publik.\n\nBerdasarkan sila pertama Pancasila (Ketuhanan Yang Maha Esa) dan Pasal 29 UUD NRI Tahun 1945, negara mengakui peran luhur nilai agama dalam kehidupan berbangsa sekaligus menjamin kebebasan setiap warga untuk memeluk agama dan beribadah menurut kepercayaannya tanpa paksaan.",
        highlights: [
          "Bukan Negara Teokrasi & Bukan Negara Sekuler",
          "Pancasila & Pasal 29 UUD 1945: Jaminan Kebebasan Beragama",
          "Negara Memfasilitasi Kehidupan Beragama yang Damai",
        ],
        imageCaption: "Kehidupan bertetangga yang rukun mencerminkan harmoni nilai agama dan kebangsaan",
      },
      {
        heading: "2. Konsep Kewarganegaraan dalam Islam (Muwathanah)",
        body:
          "Dalam pemikiran kebangsaan Islam modern, dikenal konsep \"muwathanah\"—yakni kesetaraan status kewarganegaraan. Islam memandang bahwa seluruh warga negara, tanpa memandang perbedaan agama, suku, ras, atau latar belakang sosial, memiliki kedudukan, hak dasar, dan kewajiban yang setara di hadapan hukum yang adil (al-'adalah).\n\nKonsep ini menegaskan bahwa tidak ada warga negara kelas dua; setiap orang berhak merasa aman, dihormati martabatnya, dan berpartisipasi membangun negerinya.",
        highlights: [
          "Muwathanah: Kesetaraan Hak & Kewajiban Warga Negara",
          "Al-'Adalah: Hukum Adil Tanpa Diskriminasi",
          "Seluruh Warga Berhak Merasa Aman & Dihormati",
        ],
        imageCaption: "Konsep muwathanah memperkuat rasa kepemilikan bersama atas tanah air Indonesia",
      },
      {
        heading: "3. Toleransi (Tasamuh) & Tiga Pilar Persaudaraan",
        body:
          "Untuk merawat kemajemukan setiap hari, ajaran Islam menuntun umatnya mengembangkan tiga pilar persaudaraan yang saling menguatkan:\n• Ukhuwah Islamiyah: Persaudaraan sesama umat Islam.\n• Ukhuwah Wathaniyah: Persaudaraan sesama anak bangsa Indonesia.\n• Ukhuwah Basyariyah: Persaudaraan universal sesama umat manusia.\n\nKetiganya hidup subur ketika disirami sikap tasamuh (toleransi)—menghargai perbedaan cara ibadah dan pandangan tanpa memaksakan kehendak maupun merendahkan pihak lain.",
        highlights: [
          "Ukhuwah Islamiyah · Wathaniyah · Basyariyah",
          "Tasamuh Menjaga Ruang Aman Lintas Keyakinan",
          "Moderasi Beragama Menangkal Ekstremisme",
        ],
        imageCaption: "Tiga pilar persaudaraan menjadi penopang utama kedamaian masyarakat majemuk",
      },
    ],
    artCards: [
      {
        badge: "Model Khas",
        title: "Negara Pancasila",
        detail: "Bukan teokrasi dan bukan sekuler—nilai ketuhanan berpadu dengan jaminan kebebasan beragama.",
      },
      {
        badge: "Kesetaraan",
        title: "Muwathanah & Al-'Adalah",
        detail: "Seluruh warga negara memiliki hak, kewajiban, dan perlindungan hukum yang setara.",
      },
      {
        badge: "Harmoni",
        title: "Tiga Ukhuwah",
        detail: "Islamiyah, wathaniyah, dan basyariyah menumbuhkan toleransi (tasamuh) sejati.",
      },
    ],
    keyConcepts: [
      { term: "Teokrasi", definition: "Sistem negara yang mendasarkan seluruh hukum dan kekuasaan pemerintahan langsung pada satu doktrin agama." },
      { term: "Sekularisme", definition: "Paham yang memisahkan secara ketat antara agama dan kehidupan bernegara." },
      { term: "Muwathanah", definition: "Konsep kewarganegaraan setara dalam Islam yang menjamin hak dan kewajiban sama bagi semua warga negara." },
      { term: "Al-'Adalah", definition: "Prinsip penegakan keadilan yang objektif dan merata tanpa memandang golongan." },
      { term: "Tasamuh", definition: "Sikap toleransi, tenggang rasa, dan saling menghormati dalam perbedaan." },
      { term: "Ukhuwah Basyariyah", definition: "Persaudaraan sesama umat manusia yang melampaui batas suku, bangsa, dan agama." },
    ],
    workedExample:
      "Penerapan Muwathanah dalam Kegiatan Lingkungan:\n• Saat mengadakan kerja bakti membersihkan saluran air atau membantu korban bencana, seluruh warga—apa pun latar belakang suku dan agamanya—bekerja sama serta menerima bantuan secara adil sesuai kebutuhan.",
    reflectionQuestions: [
      "Apa keunggulan model hubungan agama dan negara ala Pancasila dibanding teokrasi maupun sekularisme?",
      "Mengapa konsep muwathanah penting dipahami oleh generasi muda Indonesia?",
      "Bagaimana menjaga keseimbangan antara keyakinan agama yang kuat dengan sikap tasamuh?",
    ],
    practiceTask:
      "Tuliskan esai pendek (1 halaman) bertema \"Muwathanah di Sekolahku\": gambarkan 3 contoh situasi di lingkungan sekolah yang menunjukkan kesetaraan hak dan sikap tasamuh antarsiswa.",
  },

  // =========================================================================
  // BAB 2 — Menjaga Keutuhan NKRI & Bela Negara
  // =========================================================================
  {
    id: 'ba-pkn-xi-genap-bab2',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · PKn Kelas XI (Genap)',
    title: 'Menjaga Keutuhan NKRI & Bela Negara',
    bookField: 'Bab 2',
    bookGrade: 'XI',
    bookTheme: "Bab 2 · Hubbul Wathan, Bela Negara & Era Digital",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XI Semester Genap — Menjaga kedaulatan NKRI dari ancaman fisik dan nonfisik era digital, makna hubbul wathan dan maslahah 'ammah, serta partisipasi aktif warga negara dalam pembangunan sosial.",
    coverKey: 'pkn_xi_genap_bab2',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas XI',
    learningObjectives: [
      "Memahami makna bela negara dalam menghadapi ancaman fisik maupun nonfisik di era digital.",
      "Menjelaskan keterkaitan cinta tanah air (hubbul wathan) dengan amanah menjaga maslahah 'ammah dan kelestarian bumi.",
      "Mengidentifikasi bentuk partisipasi aktif warga negara seperti taat hukum, menolak hoaks, dan aksi sosial.",
      "Merancang kontribusi nyata pelajar untuk menjaga keutuhan dan kemajuan NKRI.",
    ],
    summary:
      "Menjaga keutuhan Negara Kesatuan Republik Indonesia adalah tanggung jawab setiap generasi! Cinta tanah air (hubbul wathan) dalam pandangan Islam merupakan amanah moral untuk menjaga kemaslahatan umum (maslahah 'ammah) dan mencegah kerusakan di bumi. Di tangan pelajar yang taat hukum, anti-hoaks, peduli lingkungan, dan aktif berkarya, masa depan Indonesia tetap tangguh!",
    sections: [
      {
        heading: "1. Cinta Tanah Air (Hubbul Wathan) & Maslahah 'Ammah",
        body:
          "Menjaga keutuhan NKRI merupakan wujud tanggung jawab moral dan amanah keagamaan untuk memelihara kemaslahatan umum (maslahah 'ammah), rasa aman bersama, serta mencegah kerusakan di muka bumi (la dharar wa la dhirar).\n\nKetika sebuah bangsa terpecah, bukan hanya ekonomi yang runtuh, tetapi juga keamanan ibadah, pendidikan, dan masa depan anak-anak. Oleh karena itu, merawat persatuan Indonesia adalah ibadah sosial bernilai tinggi.",
        highlights: [
          "Keutuhan NKRI Melindungi Kemaslahatan Umum",
          "Mencegah Perpecahan & Kerusakan Lingkungan",
          "Hubbul Wathan: Cinta Tanah Air yang Produktif",
        ],
        imageCaption: "Gotong royong menanam pohon, membersihkan sungai, dan literasi digital adalah bela negara nyata",
      },
      {
        heading: "2. Ancaman Fisik & Nonfisik di Era Digital",
        body:
          "Kedaulatan bangsa masa kini menghadapi dua jenis ancaman:\n• Ancaman Fisik/Militer: Pelanggaran batas wilayah, konflik bersenjata, dan sabotase fasilitas penting.\n• Ancaman Nonfisik/Digital: Serangan siber, berita bohong (hoaks), ujaran kebencian yang memecah belah, radikalisme, narkoba, korupsi, hingga pencemaran lingkungan hidup.\n\nAncaman nonfisik sering kali bergerak diam-diam melalui ruang digital dan membutuhkan kewaspadaan seluruh warga negara.",
        highlights: [
          "Ancaman Fisik vs Ancaman Nonfisik/Siber",
          "Hoaks & Ujaran Kebencian Menggerus Persatuan",
          "Kewaspadaan Kolektif Menjaga Kedaulatan",
        ],
        imageCaption: "Mengecek kebenaran informasi digital menjaga harmoni bangsa dari polarisasi",
      },
      {
        heading: "3. Partisipasi Aktif Warga Negara & Pelajar",
        body:
          "Wujud bela negara yang paling nyata di sekolah dan masyarakat meliputi:\n• Kepatuhan terhadap hukum dan tata tertib bersama.\n• Menolak tegas berita bohong (hoaks), fitnah, dan ujaran kebencian.\n• Aktif berkontribusi dalam pembangunan sosial: relawan lingkungan, tutor sebaya, gerakan literasi, dan kewirausahaan lokal.\n• Berprestasi dalam bidang akademik, seni, olahraga, maupun teknologi untuk mengharumkan Indonesia.",
        highlights: [
          "Taat Hukum & Berbudaya Tertib",
          "Lawan Hoaks dengan Fakta & Etika",
          "Kontribusi Sosial & Prestasi Generasi Muda",
        ],
        imageCaption: "Setiap pelajar dapat ikut membela negara lewat karya positif dan kepedulian sosial",
      },
    ],
    artCards: [
      {
        badge: "Amanah",
        title: "Hubbul Wathan",
        detail: "Merawat keutuhan NKRI untuk menjaga maslahah 'ammah dan mencegah kerusakan bumi.",
      },
      {
        badge: "Waspada",
        title: "Tantangan Digital",
        detail: "Menghadapi ancaman nonfisik: hoaks, ujaran kebencian, kejahatan siber, dan polarisasi.",
      },
      {
        badge: "Aksi",
        title: "Bela Negara Aktif",
        detail: "Taat hukum, verifikasi informasi, peduli lingkungan, dan berkontribusi sosial.",
      },
    ],
    keyConcepts: [
      { term: "Bela Negara", definition: "Sikap dan tindakan warga negara yang dijiwai cinta tanah air untuk menjaga kedaulatan dan keselamatan bangsa." },
      { term: "Maslahah 'Ammah", definition: "Kemaslahatan dan kepentingan umum yang harus diutamakan di atas ego pribadi." },
      { term: "Ancaman Nonfisik", definition: "Ancaman terhadap ideologi, sosial budaya, ekonomi, atau ruang digital tanpa kekerasan senjata." },
      { term: "Disintegrasi", definition: "Keadaan terpecah belahnya persatuan bangsa akibat konflik atau hilangnya kepercayaan." },
      { term: "Partisipasi Aktif", definition: "Keterlibatan nyata warga negara secara sadar dalam membangun lingkungan dan negara." },
      { term: "Kewarganegaraan Digital", definition: "Penggunaan teknologi informasi secara aman, etis, jujur, dan bertanggung jawab." },
    ],
    workedExample:
      "Aksi Bela Negara Komunitas Pelajar:\n• Membentuk tim \"Relawan Hijau & Anti-Hoaks\" di sekolah yang setiap bulan melakukan aksi bersih sungai/taman sekolah sekaligus membuat konten poster cek fakta sederhana di mading.",
    reflectionQuestions: [
      "Mengapa ancaman nonfisik di era digital sama berbahayanya dengan ancaman fisik bagi keutuhan NKRI?",
      "Bagaimana kepedulian terhadap lingkungan sekitar berkaitan dengan semangat bela negara?",
      "Aksi partisipasi sosial apa yang paling realistis kamu jalankan bersama teman kelas semester ini?",
    ],
    practiceTask:
      "Rancanglah rencana mini proyek \"Aksi Bela Negara Pelajar\" (1 halaman): tentukan 1 isu di sekolah/desa (sampah, hoaks, atau literasi), sasaran kegiatan, peran tim, jadwal pelaksanaan, dan dampak yang diharapkan.",
  },

  // =========================================================================
  // BAB 3 — Hubungan Internasional & Diplomasi Perdamaian
  // =========================================================================
  {
    id: 'ba-pkn-xi-genap-bab3',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · PKn Kelas XI (Genap)',
    title: 'Hubungan Internasional & Diplomasi Perdamaian',
    bookField: 'Bab 3',
    bookGrade: 'XI',
    bookTheme: "Bab 3 · Bebas Aktif, ASEAN/PBB/OKI & Rahmatan lil 'Alamin",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XI Semester Genap — Politik luar negeri bebas aktif Indonesia, peran diplomasi dalam ASEAN, PBB, dan OKI, serta nilai Islam rahmatan lil 'alamin: ishlah, wafa' bil 'uqud, dan solidaritas kemanusiaan.",
    coverKey: 'pkn_xi_genap_bab3',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas XI',
    learningObjectives: [
      "Menjelaskan makna politik luar negeri bebas aktif Indonesia sesuai amanat Pembukaan UUD NRI Tahun 1945.",
      "Mengidentifikasi peran aktif Indonesia dalam organisasi internasional seperti ASEAN, PBB, dan OKI.",
      "Menghubungkan prinsip diplomasi damai Indonesia dengan nilai Islam rahmatan lil 'alamin (ishlah dan wafa' bil 'uqud).",
      "Menumbuhkan kesadaran solidaritas kemanusiaan global yang beradab dan cinta damai.",
    ],
    summary:
      "Indonesia tidak hanya menjaga rumah sendiri—kita juga memiliki cita-cita luhur dalam Pembukaan UUD 1945: ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial! Lewat politik luar negeri bebas aktif serta nilai Islam rahmatan lil 'alamin, Indonesia hadir sebagai jembatan perdamaian di ASEAN, PBB, dan OKI.",
    sections: [
      {
        heading: "1. Politik Luar Negeri Bebas Aktif Indonesia",
        body:
          "Politik luar negeri Indonesia bersifat \"bebas aktif\". Bebas artinya tidak memihak pada kekuatan blok militer atau kepentingan superpower mana pun; aktif artinya terus berupaya secara nyata menciptakan perdamaian dunia, keadilan internasional, serta kerja sama saling menguntungkan.\n\nPrinsip ini berakar pada Pembukaan UUD NRI Tahun 1945 alinea keempat dan lahir dari semangat kemerdekaan yang menghormati kedaulatan setiap bangsa.",
        highlights: [
          "Bebas: Mandiri & Tidak Memihak Blok Kekuatan",
          "Aktif: Pelopor Perdamaian & Keadilan Dunia",
          "Amanat Pembukaan UUD NRI Tahun 1945",
        ],
        imageCaption: "Indonesia berperan sebagai jembatan dialog dan perdamaian di panggung internasional",
      },
      {
        heading: "2. Peran Indonesia di ASEAN, PBB & OKI",
        body:
          "Diplomasi Indonesia diwujudkan melalui keaktifan di berbagai forum global:\n• ASEAN: Menjadi salah satu negara pendiri yang menjaga stabilitas, kerja sama ekonomi, pendidikan, dan keamanan kawasan Asia Tenggara.\n• PBB (Perserikatan Bangsa-Bangsa): Rutin mengirim Pasukan Garuda untuk misi pemeliharaan perdamaian dunia serta aktif dalam isu perubahan iklim, pendidikan, dan kemanusiaan.\n• OKI (Organisasi Kerja Sama Islam): Memperjuangkan solidaritas negara-negara muslim, dialog lintas peradaban, kemerdekaan bangsa yang masih tertindas, dan bantuan kemanusiaan.",
        highlights: [
          "ASEAN: Stabilitas & Kerja Sama Asia Tenggara",
          "PBB: Pasukan Garuda & Diplomasi Kemanusiaan",
          "OKI: Solidaritas Dunia Islam & Dialog Damai",
        ],
        imageCaption: "Kolaborasi internasional memperkuat keamanan, kesejahteraan, dan solidaritas kemanusiaan",
      },
      {
        heading: "3. Islam sebagai Rahmatan lil 'Alamin dalam Hubungan Antarbangsa",
        body:
          "Nilai-nilai diplomasi Indonesia berpadu serasi dengan ajaran Islam sebagai rahmatan lil 'alamin (rahmat bagi seluruh alam):\n• Ishlah (Penyelesaian Damai): Mengutamakan dialog, mediasi, dan rekonsiliasi untuk menyelesaikan sengketa tanpa kekerasan.\n• Wafa' bil 'Uqud (Menepati Perjanjian): Menghormati dan mematuhi komitmen serta perjanjian internasional secara jujur dan amanah.\n• Solidaritas Kemanusiaan: Membantu korban bencana, pengungsi, dan rakyat yang membutuhkan melampaui batas negara.",
        highlights: [
          "Ishlah: Utamakan Dialog & Mediasi Damai",
          "Wafa' bil 'Uqud: Hormati Perjanjian Internasional",
          "Solidaritas Kemanusiaan Lintas Batas Negara",
        ],
        imageCaption: "Semangat rahmatan lil 'alamin menebar kasih sayang dan perdamaian bagi seluruh dunia",
      },
    ],
    artCards: [
      {
        badge: "Prinsip",
        title: "Bebas Aktif",
        detail: "Mandiri menentukan sikap serta aktif menciptakan perdamaian abadi dan keadilan sosial.",
      },
      {
        badge: "Forum",
        title: "ASEAN · PBB · OKI",
        detail: "Diplomasi Indonesia di kawasan Asia Tenggara, dunia global, dan organisasi negara Islam.",
      },
      {
        badge: "Nilai Islam",
        title: "Ishlah & Wafa' bil 'Uqud",
        detail: "Penyelesaian damai, ketaatan pada perjanjian, dan solidaritas kemanusiaan.",
      },
    ],
    keyConcepts: [
      { term: "Bebas Aktif", definition: "Prinsip politik luar negeri Indonesia yang mandiri (tidak memihak blok) dan aktif memperjuangkan perdamaian dunia." },
      { term: "Diplomasi", definition: "Seni dan proses negosiasi damai antarnegara untuk mencapai kesepahaman dan kerja sama." },
      { term: "ASEAN", definition: "Perhimpunan bangsa-bangsa Asia Tenggara yang didirikan untuk stabilitas dan kemajuan kawasan." },
      { term: "OKI", definition: "Organisasi Kerja Sama Islam yang mempererat solidaritas serta memperjuangkan kemaslahatan umat dunia." },
      { term: "Ishlah", definition: "Upaya mendamaikan pihak-pihak yang bersengketa melalui dialog yang adil dan bijaksana." },
      { term: "Wafa' bil 'Uqud", definition: "Kewajiban moral dan hukum dalam Islam untuk menepati setiap perjanjian yang telah disepakati." },
    ],
    workedExample:
      "Contoh Nyata Diplomasi Perdamaian Indonesia:\n• Pengiriman bantuan logistik dan tim medis Indonesia ke negara sahabat yang terdampak bencana alam merupakan perpaduan langsung antara politik luar negeri bebas aktif dan nilai solidaritas kemanusiaan rahmatan lil 'alamin.",
    reflectionQuestions: [
      "Mengapa sikap bebas aktif membuat Indonesia dihormati sebagai penengah konflik internasional?",
      "Bagaimana prinsip wafa' bil 'uqud membangun kepercayaan antarbangsa dalam kerja sama global?",
      "Skill apa yang perlu dipersiapkan pelajar jika kelak ingin menjadi diplomat atau relawan kemanusiaan dunia?",
    ],
    practiceTask:
      "Pilih satu peran nyata Indonesia di ASEAN, PBB (misalnya Pasukan Garuda), atau OKI. Buatlah ringkasan 1 halaman berisi latar belakang peran tersebut, manfaat bagi perdamaian dunia, serta nilai ishlah atau solidaritas yang terkandung di dalamnya.",
  },
];
