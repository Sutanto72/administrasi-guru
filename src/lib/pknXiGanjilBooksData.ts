import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 2 Buku Bacaan Siswa Bergambar Resmi — PKn (Pendidikan Pancasila dan Kewarganegaraan) Kelas XI Semester Ganjil
 * Mata Pelajaran: Pendidikan Pancasila/PKn
 * Kelas XI · Fase F · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Menjiwai Pancasila
 * - Bab 2: Demokrasi Berdasarkan UUD NRI Tahun 1945
 */
export const PKN_KELAS_XI_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Menjiwai Pancasila
  // =========================================================================
  {
    id: 'ba-pkn-xi-ganjil-bab1',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · PKn Kelas XI (Ganjil)',
    title: 'Menjiwai Pancasila',
    bookField: 'Bab 1',
    bookGrade: 'XI',
    bookTheme: "Bab 1 · Keterkaitan Antarsila & Ideologi Terbuka",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XI Semester Ganjil — Memahami kesatuan utuh kelima sila Pancasila, peta pemikiran para pendiri bangsa (Soekarno, Mohammad Yamin, Soepomo), serta Pancasila sebagai ideologi terbuka di era modern.",
    coverKey: 'pkn_xi_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKn Kelas XI',
    learningObjectives: [
      "Menganalisis keterkaitan hierarkis-piramidal antarsila Pancasila sebagai satu kesatuan utuh yang saling menjiwai.",
      "Membandingkan peta pemikiran pendiri bangsa—Soekarno, Mohammad Yamin, dan Soepomo—dalam sidang BPUPKI.",
      "Menjelaskan ciri Pancasila sebagai ideologi terbuka (dimensi idealisme, normatif, dan realitas).",
      "Menerapkan nilai-nilai Pancasila secara kontekstual untuk menjawab tantangan kehidupan berbangsa modern.",
    ],
    summary:
      "Kelima sila Pancasila tidak berdiri sendiri-sendiri seperti kotak terpisah—mereka terjalin erat layaknya lima cincin cahaya yang saling mendasari dan menjiwai! Di bab ini, kamu akan menyelami bagaimana Soekarno, Mohammad Yamin, dan Soepomo merumuskan jati diri Indonesia, sekaligus memahami kekuatan Pancasila sebagai ideologi terbuka yang tetap segar menghadapi perubahan zaman.",
    sections: [
      {
        heading: "1. Keterkaitan Antarsila Pancasila sebagai Satu Kesatuan Utuh",
        body:
          "Kelima sila Pancasila bersifat organis, saling menguatkan, dan tidak dapat dipisahkan. Sila pertama (Ketuhanan Yang Maha Esa) menjiwai keempat sila di bawahnya; sila kedua (Kemanusiaan) dijiwai sila pertama sekaligus menjiwai sila ketiga, keempat, dan kelima—begitu seterusnya hingga bermuara pada tujuan akhir, yakni keadilan sosial bagi seluruh rakyat Indonesia.\n\nApabila salah satu sila dilepaskan, keseimbangan bernegara akan goyah. Misalnya, persatuan tanpa kemanusiaan bisa menjurus pada fanatisme sempit, sedangkan demokrasi tanpa nilai ketuhanan dan hikmat kebijaksanaan mudah terjebak pada politik emosional yang memecah belah.",
        highlights: [
          "Lima Sila Bersifat Utuh & Saling Menjiwai",
          "Nilai Ketuhanan Menjadi Kompas Moral Seluruh Sila",
          "Bermuara pada Keadilan Sosial bagi Seluruh Rakyat",
        ],
        imageCaption: "Lima sila Pancasila bertaut erat membentuk kesatuan arah bagi masa depan Indonesia",
      },
      {
        heading: "2. Peta Pemikiran Para Pendiri Bangsa",
        body:
          "Dalam sidang pertama BPUPKI (29 Mei – 1 Juni 1945), tiga tokoh utama memaparkan gagasan filosofis dasar negara:\n• Mohammad Yamin (29 Mei 1945): Menekankan peri kebangsaan, peri kemanusiaan, peri ketuhanan, peri kerakyatan, dan kesejahteraan rakyat—berakar pada nilai sejarah serta adat luhur Nusantara.\n• Soepomo (31 Mei 1945): Mengusulkan gagasan negara integralistik (kekeluargaan), yakni negara menyatu erat dengan seluruh lapisan rakyat untuk mengatasi kepentingan golongan.\n• Soekarno (1 Juni 1945): Memperkenalkan istilah \"Pancasila\" dengan lima prinsip (kebangsaan Indonesia, internasionalisme/perikemanusiaan, mufakat/demokrasi, kesejahteraan sosial, dan ketuhanan yang berkebudayaan) yang diperas menjadi Trisila dan Ekasila (gotong royong).",
        highlights: [
          "Moh. Yamin: Berakar pada Nilai Luhur Nusantara",
          "Soepomo: Semangat Negara Integralistik & Kekeluargaan",
          "Soekarno: Merumuskan Istilah Pancasila & Gotong Royong",
        ],
        imageCaption: "Gagasan para pendiri bangsa berpadu indah menjadi konsensus bersama seluruh rakyat",
      },
      {
        heading: "3. Pancasila sebagai Ideologi Terbuka di Era Modern",
        body:
          "Berbeda dengan ideologi tertutup yang kaku dan memaksakan keseragaman, Pancasila adalah ideologi terbuka: nilai dasarnya tetap kokoh, namun cara penerapannya mampu berdialog dengan perkembangan zaman, teknologi, dan dinamika masyarakat.\n\nTiga dimensi keterbukaannya:\n• Dimensi Idealisme: Nilai-nilai dasarnya membangkitkan optimisme dan cita-cita luhur bangsa.\n• Dimensi Normatif: Dijabarkan secara nyata ke dalam UUD 1945 dan peraturan perundang-undangan.\n• Dimensi Realitas: Hidup membumi serta selaras dengan kenyataan sosial masyarakat Indonesia.",
        highlights: [
          "Nilai Dasar Tetap Kokoh, Implementasi Fleksibel",
          "Tiga Dimensi: Idealisme, Normatif & Realitas",
          "Menyaring Pengaruh Global Tanpa Kehilangan Jati Diri",
        ],
        imageCaption: "Sebagai ideologi terbuka, Pancasila membimbing generasi muda menghadapi tantangan global",
      },
      {
        heading: "4. Menjiwai Pancasila dalam Keseharian Pelajar",
        body:
          "Menjiwai Pancasila berarti melampaui hafalan teks menuju karakter nyata: beribadah taat sambil menghormati sesama, menolak perundungan, bangga berkolaborasi lintas daerah, mengutamakan musyawarah dalam organisasi sekolah, serta peduli pada teman yang kesulitan.",
        highlights: [
          "Dari Hafalan Sila Menuju Kebiasaan Mulia",
          "Gotong Royong, Empati & Integritas Akademik",
          "Siap Menjadi Warga Negara Cerdas & Berkarakter",
        ],
        imageCaption: "Setiap langkah kecil yang jujur dan adil adalah wujud nyata menjiwai Pancasila",
      },
    ],
    artCards: [
      {
        badge: "Kesatuan",
        title: "Saling Menjiwai",
        detail: "Kelima sila bersifat organis—sila pertama menjiwai sila berikutnya hingga keadilan sosial.",
      },
      {
        badge: "Sejarah",
        title: "Tiga Pemikir Utama",
        detail: "Mohammad Yamin, Soepomo, dan Soekarno meletakkan pondasi filosofis negara Indonesia.",
      },
      {
        badge: "Modern",
        title: "Ideologi Terbuka",
        detail: "Memiliki dimensi idealisme, normatif, dan realitas yang relevan lintas generasi.",
      },
    ],
    keyConcepts: [
      { term: "Hierarkis-Piramidal", definition: "Susunan lima sila Pancasila yang saling mendasari, meliputi, dan menjiwai secara bertingkat." },
      { term: "Negara Integralistik", definition: "Gagasan Soepomo tentang negara kekeluargaan yang mengutamakan persatuan seluruh rakyat." },
      { term: "Ideologi Terbuka", definition: "Ideologi yang nilai dasarnya tetap, tetapi mampu beradaptasi secara dinamis mengikuti perkembangan zaman." },
      { term: "Dimensi Idealisme", definition: "Kadar cita-cita luhur dalam Pancasila yang menumbuhkan harapan dan semangat bangsa." },
      { term: "Dimensi Normatif", definition: "Penjabaran nilai dasar Pancasila ke dalam aturan hukum dan sistem kenegaraan." },
      { term: "Dimensi Realitas", definition: "Kesesuaian nilai Pancasila dengan kenyataan hidup serta budaya nyata masyarakat Indonesia." },
    ],
    workedExample:
      "Melihat Keterkaitan Antarsila pada Inovasi Digital Sekolah:\n• Seorang siswa membuat aplikasi berbagi buku pelajaran bekas gratis. Aksi ini lahir dari rasa syukur berketuhanan (sila 1), kepedulian kemanusiaan (sila 2), menyatukan seluruh kelas (sila 3), dirancang lewat diskusi OSIS (sila 4), dan memperluas keadilan akses belajar (sila 5).",
    reflectionQuestions: [
      "Mengapa kelima sila Pancasila akan kehilangan keseimbangan apabila hanya mengamalkan satu sila dan mengabaikan sila lainnya?",
      "Apa persamaan nilai yang menonjol dari pemikiran Mohammad Yamin, Soepomo, dan Soekarno?",
      "Bagaimana contoh penerapan Pancasila sebagai ideologi terbuka dalam menghadapi perkembangan kecerdasan buatan (AI)?",
    ],
    practiceTask:
      "Buatlah bagan perbandingan singkat mengenai gagasan dasar negara menurut Mohammad Yamin, Soepomo, dan Soekarno, lalu tambahkan 1 paragraf tentang bagaimana Pancasila tetap relevan bagi generasi Z di era digital.",
  },

  // =========================================================================
  // BAB 2 — Demokrasi Berdasarkan UUD NRI Tahun 1945
  // =========================================================================
  {
    id: 'ba-pkn-xi-ganjil-bab2',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · PKn Kelas XI (Ganjil)',
    title: 'Demokrasi Berdasarkan UUD NRI Tahun 1945',
    bookField: 'Bab 2',
    bookGrade: 'XI',
    bookTheme: "Bab 2 · Demokrasi Pancasila, HAM & Etika Digital",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XI Semester Ganjil — Prinsip demokrasi Pancasila yang berketuhanan, berkedaulatan rakyat, menjunjung supremasi hukum (rule of law), menghormati HAM, serta perilaku demokratis di era keterbukaan informasi.",
    coverKey: 'pkn_xi_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKn Kelas XI',
    learningObjectives: [
      "Menjelaskan prinsip-prinsip Demokrasi Pancasila berdasarkan UUD NRI Tahun 1945.",
      "Menganalisis hubungan erat antara kedaulatan rakyat, rule of law (supremasi hukum), dan perlindungan HAM.",
      "Menunjukkan etika berpendapat secara santun serta tanggung jawab menyaring informasi di era keterbukaan digital.",
      "Berpartisipasi aktif dalam kegiatan musyawarah yang adil di lingkungan sekolah maupun masyarakat.",
    ],
    summary:
      "Demokrasi bukan sekadar kebebasan berbicara tanpa batas atau pemungutan suara semata! Di Indonesia, demokrasi Pancasila berpijak pada nilai ketuhanan, kedaulatan rakyat, supremasi hukum (rule of law), dan penghormatan HAM. Di era keterbukaan informasi saat ini, kualitas demokrasi sangat ditentukan oleh kecerdasan kita berdiskusi secara santun dan menolak hoaks.",
    sections: [
      {
        heading: "1. Prinsip Demokrasi Pancasila & UUD NRI Tahun 1945",
        body:
          "Demokrasi Pancasila adalah sistem pemerintahan dari rakyat, oleh rakyat, dan untuk rakyat yang dipandu oleh nilai-nilai luhur Pancasila. Empat pilar utamanya:\n• Berketuhanan Yang Maha Esa: Kebebasan politik tetap tunduk pada moral, kejujuran, dan tanggung jawab kepada Tuhan.\n• Berkedaulatan Rakyat: Rakyat memegang kekuasaan tertinggi melalui pemilu jujur dan adil serta perwakilan di lembaga negara.\n• Rule of Law (Supremasi Hukum): Semua warga negara dan pejabat tunduk pada hukum yang sama tanpa tebang pilih.\n• Penghormatan Hak Asasi Manusia (HAM): Menjamin kebebasan berpendapat, berserikat, memperoleh informasi, dan perlindungan diri secara setara.",
        highlights: [
          "Berketuhanan & Bermoral Luhur",
          "Kedaulatan Rakyat & Rule of Law",
          "Menjunjung Tinggi & Melindungi HAM",
        ],
        imageCaption: "Forum musyawarah sekolah yang tertib mencerminkan demokrasi yang sehat dan bermartabat",
      },
      {
        heading: "2. Musyawarah Mufakat & Penghormatan Minoritas",
        body:
          "Ciri khas demokrasi Indonesia adalah mengutamakan musyawarah mufakat sebelum menempuh pemungutan suara (voting). Dalam musyawarah, kekuatan argumen dan kemaslahatan umum lebih utama daripada dominasi suara mayoritas, sehingga hak serta suara kelompok kecil tetap terlindungi.",
        highlights: [
          "Utamakan Dialog & Mufakat Sebelum Voting",
          "Argumen Sehat Mengalahkan Emosi",
          "Suara Setiap Peserta Dihargai secara Setara",
        ],
        imageCaption: "Demokrasi yang dewasa membuka ruang aman bagi beragam pandangan konstruktif",
      },
      {
        heading: "3. Perilaku Demokratis di Era Keterbukaan Informasi",
        body:
          "Internet dan media sosial membuka ruang partisipasi publik seluas-luasnya—setiap orang kini dapat menyuarakan pendapat hanya dalam hitungan detik. Agar ruang digital menyehatkan demokrasi, terapkan etika berikut:\n• Santun dalam Berpendapat: Kritik gagasan atau kebijakan, bukan menyerang pribadi atau martabat orang lain.\n• Saring Sebelum Sharing: Cek keabsahan data dan sumber berita agar terhindar dari hoaks maupun disinformasi.\n• Terbuka pada Perbedaan: Hindari ruang gema (echo chamber) dan biasakan membaca sudut pandang beragam secara objektif.",
        highlights: [
          "Kritik Gagasan secara Santun, Bukan Individu",
          "Verifikasi Fakta untuk Menangkal Hoaks",
          "Objektif Mendengar Sudut Pandang Berbeda",
        ],
        imageCaption: "Literasi informasi menjadi penjaga utama kualitas demokrasi modern",
      },
      {
        heading: "4. Partisipasi Aktif Pelajar di Sekolah & Masyarakat",
        body:
          "Pelatihan demokrasi paling nyata dimulai dari ruang kelas: pemilihan ketua kelas dan ketua OSIS secara jujur, rapat perencanaan kegiatan sekolah yang transparan, kotak aspirasi siswa yang aktif, serta keterlibatan positif dalam musyawarah karang taruna atau kegiatan warga setempat.",
        highlights: [
          "Pemilu OSIS Jujur, Damai & Bermartabat",
          "Berani Berpendapat dengan Data & Sopan",
          "Menerima Hasil Keputusan Bersama dengan Lapang Dada",
        ],
        imageCaption: "Pemilih pemula yang cerdas lahir dari kebiasaan berdemokrasi yang jujur di sekolah",
      },
    ],
    artCards: [
      {
        badge: "4 Pilar",
        title: "Demokrasi Pancasila",
        detail: "Berketuhanan, berkedaulatan rakyat, supremasi hukum (rule of law), dan perlindungan HAM.",
      },
      {
        badge: "Etika",
        title: "Cerdas Informasi",
        detail: "Menyaring hoaks, menghindari ujaran kebencian, dan menyampaikan kritik berbasis data.",
      },
      {
        badge: "Aksi",
        title: "Partisipasi Sekolah",
        detail: "Aktif bermusyawarah di kelas, OSIS, MPK, serta siap menjadi pemilih pemula yang kritis.",
      },
    ],
    keyConcepts: [
      { term: "Demokrasi Pancasila", definition: "Sistem demokrasi yang mengutamakan kedaulatan rakyat berlandaskan nilai Ketuhanan, kemanusiaan, persatuan, musyawarah, dan keadilan." },
      { term: "Rule of Law", definition: "Prinsip supremasi hukum bahwa semua warga dan penguasa wajib tunduk pada hukum yang adil." },
      { term: "Kedaulatan Rakyat", definition: "Kekuasaan tertinggi berada di tangan rakyat dan dijalankan sesuai konstitusi." },
      { term: "Disinformasi / Hoaks", definition: "Informasi palsu yang disebarkan secara sengaja untuk menyesatkan opini publik." },
      { term: "Echo Chamber", definition: "Kondisi ruang digital di mana seseorang hanya terpapar pandangan yang sama sehingga sulit bersikap objektif." },
      { term: "Musyawarah Mufakat", definition: "Proses pengambilan keputusan bersama melalui dialog bijak hingga tercapai kesepakatan umum." },
    ],
    workedExample:
      "Berpendapat Demokratis saat Rapat Program OSIS:\n• Sampaikan usulan disertai alasan jelas dan perkiraan manfaat bagi seluruh siswa.\n• Jika usulanmu belum terpilih, hargai keputusan bersama dan tetap dukung pelaksanaannya dengan sportif.",
    reflectionQuestions: [
      "Mengapa kebebasan berpendapat dalam demokrasi Pancasila harus disertai tanggung jawab moral dan hukum?",
      "Apa bahaya berita hoaks bagi kualitas pemilihan umum dan persatuan bangsa?",
      "Bagaimana kamu menilai keberhasilan sebuah musyawarah di kelasmu?",
    ],
    practiceTask:
      "Susunlah \"Kode Etik Berdiskusi Sehat di Grup Kelas/Media Sosial\" berisi 5 kesepakatan praktis untuk menghindari hoaks, menghargai perbedaan pendapat, dan menjaga kesopanan digital.",
  },
];
