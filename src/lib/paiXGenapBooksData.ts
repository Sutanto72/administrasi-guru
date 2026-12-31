import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 5 Buku Bacaan Siswa Bergambar Resmi — Pendidikan Agama Islam Kelas X Semester Genap
 * Mata Pelajaran: Pendidikan Agama Islam (PAI dan Budi Pekerti)
 * Kelas X · Fase E · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 6: Menjauhi Pergaulan Bebas dan Perbuatan Zina
 * - Bab 7: Hakikat Mencintai Allah Swt., Khauf, Raja', dan Tawakal
 * - Bab 8: Menghindari Akhlak Madzmumah dan Membiasakan Akhlak Mahmudah
 * - Bab 9: Menerapkan Al-Kulliyatu Al-Khamsah dalam Kehidupan Sehari-hari
 * - Bab 10: Peran Tokoh Ulama dalam Penyebaran Islam di Indonesia (Wali Songo)
 */
export const PAI_KELAS_X_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 6 — Menjauhi Pergaulan Bebas dan Perbuatan Zina
  // =========================================================================
  {
    id: 'ba-pai-x-genap-bab6',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 6,
    chapterLabel: 'Bab 6 · PAI Kelas X (Genap)',
    title: 'Menjauhi Pergaulan Bebas dan Perbuatan Zina',
    bookField: 'Bab 6',
    bookGrade: 'X',
    bookTheme: 'Bab 6 · Menjaga Kehormatan & Pergaulan Sehat',
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Genap — Menelaah Q.S. al-Isra'/17: 32 dan Q.S. an-Nur/24: 2, kategori zina (muhsan & ghairu muhsan), dampak buruk pergaulan bebas, serta langkah praktis menjaga kehormatan diri.",
    coverKey: 'pai_x_genap_bab6',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas X',
    learningObjectives: [
      "Memahami bacaan, terjemahan, hukum tajwid dasar, dan kandungan Q.S. al-Isra'/17: 32 serta Q.S. an-Nur/24: 2.",
      'Menjelaskan kategori perbuatan zina (zina muhsan dan zina ghairu muhsan) beserta konsekuensi hukumnya dalam fikih Islam.',
      'Mengidentifikasi dampak buruk pergaulan bebas terhadap kesehatan fisik, mental, nasab (keturunan), serta tatanan sosial.',
      'Menerapkan langkah-langkah pencegahan yang bijak: menjaga pandangan, memilih lingkungan positif, dan mengisi waktu dengan karya.',
    ],
    summary:
      'Masa remaja adalah fase indah penuh energi, mimpi, dan persahabatan. Agar masa depan tetap bersinar, Islam membentengi kita dengan adab pergaulan yang memuliakan kehormatan laki-laki maupun perempuan! Melalui telaah Q.S. al-Isra’/17: 32 dan Q.S. an-Nur/24: 2 di bab ini, kamu akan memahami mengapa mendekati zina dilarang serta bagaimana membangun pergaulan sehat dan bermartabat.',
    sections: [
      {
        heading: "1. Dalil Utama: Q.S. al-Isra'/17: 32 & Q.S. an-Nur/24: 2",
        body:
          "Islam menegaskan larangan keras sejak dari pintu masuknya. Dalam Q.S. al-Isra’/17: 32, Allah Swt. berfirman agar kita tidak mendekati zina karena sesungguhnya zina adalah perbuatan keji dan jalan yang sangat buruk. Kata \"jangan mendekati\" menunjukkan pencegahan dini—seperti menjaga batas interaksi, tontonan, dan ruang privat.\n\nSelanjutnya, Q.S. an-Nur/24: 2 menegaskan ketentuan hukum had bagi pelaku zina disertai pesan ketegasan menegakkan keadilan dan menjaga kesucian masyarakat (dalam kajian tajwid, siswa juga dilatih membaca cermat mad thabi’i, qalqalah, alif lam syamsiyah, serta ghunnah).",
        highlights: [
          'Q.S. al-Isra’/17: 32: Larangan Mendekati Zina',
          'Q.S. an-Nur/24: 2: Ketegasan Hukum Syariat',
          'Pendekatan Preventif: Tutup Pintu Sebelum Terjadi',
        ],
        imageCaption: 'Syariat Islam melindungi kehormatan remaja sejak dari batas pergaulan sehari-hari',
      },
      {
        heading: '2. Kategori Zina & Konsekuensi Hukumnya',
        body:
          'Dalam kajian fikih Islam, perbuatan zina dibagi menjadi dua kategori berdasarkan status pernikahan pelakunya:\n\n• Zina Muhsan: Perbuatan zina yang dilakukan oleh seseorang yang telah terikat pernikahan yang sah (atau pernah menikah secara sah).\n• Zina Ghairu Muhsan: Perbuatan zina yang dilakukan oleh seseorang yang belum pernah menikah.\n\nKedua kategori tersebut termasuk dosa besar yang memiliki konsekuensi berat di dunia (sesuai ketentuan syariat Islam yang diputuskan oleh hakim/pengadilan yang sah—bukan main hakim sendiri!) serta ancaman siksa di akhirat bila tidak segera bertobat dengan tobat nasuha.',
        highlights: [
          'Muhsan: Pelaku Sudah Pernah Menikah Sah',
          'Ghairu Muhsan: Pelaku Belum Menikah',
          'Hukuman Hanya oleh Pengadilan Sah + Pintu Tobat',
        ],
        imageCaption: 'Menjaga kesucian diri dan kehormatan nasab merupakan bagian penting dari tujuan syariat',
      },
      {
        heading: '3. Dampak Buruk Pergaulan Bebas',
        body:
          'Larangan pergaulan bebas dan zina sejatinya hadir demi kasih sayang Allah agar manusia tidak terluka. Berikut dampak nyatanya:\n• Kesehatan Fisik: Risiko tinggi penyakit menular berbahaya dan gangguan kesehatan reproduksi.\n• Kesehatan Mental: Timbul rasa bersalah berkepanjangan, kecemasan, hilangnya rasa percaya diri, dan rusaknya fokus belajar.\n• Nasab & Masa Depan: Mengaburkan kejelasan garis keturunan (nasab), mengancam hak anak, dan berpotensi memutus pendidikan.\n• Sosial: Menurunkan kehormatan keluarga dan merenggangkan kepercayaan masyarakat.',
        highlights: [
          'Dampak Fisik & Risiko Penyakit Berbahaya',
          'Beban Psikologis, Cemas & Gangguan Fokus',
          'Rusaknya Nasab & Masa Depan Pendidikan',
        ],
        imageCaption: 'Melindungi masa muda hari ini berarti menjaga masa depan diri dan keluarga kelak',
      },
      {
        heading: '4. Benteng Pencegahan & Pergaulan Sehat',
        body:
          'Langkah nyata yang bisa segera dibiasakan oleh pelajar SMA untuk menjaga kehormatan diri:\n• Menjaga Pandangan & Ruang Digital: Hindari konten tidak senonoh dan berbijaklah menggunakan media sosial.\n• Menutup Aurat & Menjaga Sopan Santun: Berpakaian rapi, santun, dan menghormati batasan interaksi lawan jenis.\n• Memilih Lingkungan Teman yang Baik: Bertemanlah dengan sahabat yang mengingatkan pada kebaikan dan prestasi.\n• Mengisi Waktu dengan Kegiatan Positif: Aktif di olahraga, seni, organisasi sekolah, literasi, tahfiz, atau keterampilan kewirausahaan.',
        highlights: [
          'Ghadhul Bashar: Jaga Pandangan & Filter Konten',
          'Lingkungan Pertemanan Saling Menguatkan',
          'Salurkan Energi ke Prestasi & Karya Positif',
        ],
        imageCaption: 'Persahabatan sehat dan hobi positif membangun perisai karakter yang kokoh',
      },
    ],
    artCards: [
      {
        badge: 'Dalil',
        title: "Al-Isra' 32 & An-Nur 2",
        detail: 'Larangan tegas mendekati perbuatan zina serta perlindungan martabat kemanusiaan.',
      },
      {
        badge: 'Fikih',
        title: 'Muhsan & Ghairu Muhsan',
        detail: 'Pembagian kategori zina menurut status pernikahan dengan penegakan hukum yang adil.',
      },
      {
        badge: 'Benteng',
        title: 'Langkah Pencegahan',
        detail: 'Menjaga pandangan, memilih sahabat saleh, adab berpakaian, dan sibuk berkarya.',
      },
    ],
    keyConcepts: [
      { term: 'Pergaulan Bebas', definition: 'Pola interaksi sosial yang melampaui batas norma agama, kesusilaan, dan hukum masyarakat.' },
      { term: 'Zina Muhsan', definition: 'Perbuatan zina yang dilakukan oleh orang yang telah atau pernah terikat pernikahan sah.' },
      { term: 'Zina Ghairu Muhsan', definition: 'Perbuatan zina yang dilakukan oleh orang yang belum pernah menikah.' },
      { term: 'Ghadhul Bashar', definition: 'Menundukkan atau menjaga pandangan dari hal-hal yang dilarang agama dan merusak hati.' },
      { term: 'Nasab', definition: 'Garis keturunan atau pertalian darah yang sah menurut syariat Islam dan hukum.' },
      { term: 'Tobat Nasuha', definition: 'Pertobatan yang sungguh-sungguh dengan penyesalan mendalam, meninggalkan dosa, dan bertekad tidak mengulang.' },
    ],
    workedExample:
      'Sikap Bijak Menghadapi Ajakan Pergaulan Tidak Sehat:\nBila diajak menghadiri acara malam tanpa pengawasan atau mengakses konten melanggar norma, tolak dengan tegas namun sopan ("Terima kasih, saya memilih pulang dan istirahat karena besok ada kegiatan sekolah"), lalu alihkan energi ke kegiatan bermanfaat bersama komunitas yang positif.',
    reflectionQuestions: [
      "Mengapa Q.S. al-Isra'/17: 32 melarang 'mendekati' zina, bukan hanya melarang perbuatannya?",
      'Dampak psikologis dan sosial apa yang paling merugikan remaja akibat pergaulan bebas?',
      'Kegiatan positif apa di sekolah yang paling membantumu menjaga lingkungan pertemanan sehat?',
    ],
    practiceTask:
      'Buatlah poster atau kartu komitmen bertajuk "Remaja Hebat, Bermartabat, Bebas Pergaulan Bebas" berisi: (1) pesan utama penjagaan kehormatan diri, (2) 4 langkah praktis pencegahan di dunia nyata dan dunia digital, serta (3) rujukan Q.S. al-Isra’/17: 32!',
  },

  // =========================================================================
  // BAB 7 — Mencintai Allah Swt., Khauf, Raja', dan Tawakal
  // =========================================================================
  {
    id: 'ba-pai-x-genap-bab7',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 7,
    chapterLabel: 'Bab 7 · PAI Kelas X (Genap)',
    title: "Hakikat Mencintai Allah Swt., Khauf, Raja', dan Tawakal",
    bookField: 'Bab 7',
    bookGrade: 'X',
    bookTheme: "Bab 7 · Mahabbah, Khauf, Raja' & Tawakal",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Genap — Menata hati dan spiritualitas seorang muslim melalui cinta tertinggi kepada Allah Swt. (mahabbah), keseimbangan takut (khauf) dan harap (raja'), serta tawakal sejati.",
    coverKey: 'pai_x_genap_bab7',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian dan tanda-tanda mencintai Allah Swt. (mahabbah) sebagai puncak keimanan seorang muslim.',
      "Menguraikan makna khauf (takut akan murka Allah) dan raja' (penuh harap akan rahmat-Nya) beserta keseimbangan keduanya.",
      'Menjelaskan hakikat tawakal yang benar setelah melakukan ikhtiar dan doa secara maksimal.',
      'Menerapkan penataan hati tersebut untuk menumbuhkan ketenangan, optimisme, serta menjauhi keputusasaan.',
    ],
    summary:
      'Pernahkah hatimu terasa gelisah menghadapi hasil ujian atau cemas akan masa depan? Dalam Islam, ada empat "sayap penata hati" yang sanggup menenangkan jiwa: mencintai Allah Swt. (mahabbah), rasa takut yang menjaga diri dari dosa (khauf), harapan luas atas ampunan-Nya (raja’), serta tawakal penuh setelah berusaha sungguh-sungguh! Mari selami keseimbangannya di bab ini.',
    sections: [
      {
        heading: '1. Mahabbah: Menempatkan Cinta Allah di Atas Segalanya',
        body:
          'Mahabbah adalah rasa cinta mendalam seorang hamba kepada Allah Swt. yang melebihi cinta kepada harta, jabatan, maupun selain-Nya.\n\nBukti Nyata Mencintai Allah Swt.:\n• Mencintai & Meneladani Rasulullah saw.: Melaksanakan sunah dan akhlak mulianya dalam kehidupan.\n• Mencintai Al-Qur’an: Gemar membaca, merenungkan makna, serta mengamalkan pesan-pesannya.\n• Mendahulukan Perintah Allah & Menjauhi Dosa: Taat dengan senang hati, bukan sekadar karena terpaksa.\n• Mencintai Sesama Karena Allah: Berbuat baik kepada orang tua, guru, dan teman tanpa pamrih.',
        highlights: [
          'Cinta Allah di Atas Cinta Dunia',
          'Bukti: Teladani Rasul & Cintai Al-Qur’an',
          'Taat dengan Lapang Hati & Penuh Syukur',
        ],
        imageCaption: 'Cinta kepada Allah Swt. menumbuhkan ketenangan batin yang tak tergantikan',
      },
      {
        heading: "2. Keseimbangan Khauf dan Raja' (Dua Sayap Jiwa)",
        body:
          "Para ulama mengibaratkan khauf dan raja' seperti dua sayap burung yang harus seimbang agar hati dapat terbang tinggi menuju kebaikan:\n\n• Khauf (Takut kepada Allah Swt.): Rasa takut akan murka dan siksa Allah sehingga menjadi rem batin yang menahan diri dari maksiat dan kecurangan.\n• Raja’ (Penuh Harap kepada Allah Swt.): Keyakinan optimis akan luasnya rahmat, pertolongan, dan ampunan Allah sehingga manusia tidak pernah berputus asa meski pernah terjatuh salah.\n\nJika hanya khauf tanpa raja’, hati menjadi cemas dan putus asa. Jika hanya raja’ tanpa khauf, orang mudah meremehkan dosa.",
        highlights: [
          'Khauf: Rem Batin dari Maksiat & Dosa',
          'Raja’: Obat Anti-Putus Asa & Sumber Harapan',
          'Seimbang Seperti Dua Sayap Burung',
        ],
        imageCaption: "Keseimbangan khauf dan raja' menjaga seorang muslim tetap waspada sekaligus optimis",
      },
      {
        heading: '3. Hakikat Tawakal Setelah Ikhtiar Maksimal',
        body:
          'Tawakal berarti berserah diri sepenuhnya kepada ketetapan Allah Swt. setelah melakukan seluruh ikhtiar (usaha) dan doa dengan sungguh-sungguh.\n\nRasulullah saw. mencontohkan kepada seorang sahabat yang membawa unta: "Ikatlah terlebih dahulu untamu, kemudian bertawakallah!" Artinya, tawakal bukanlah sikap malas menunggu keajaiban tanpa persiapan—melainkan kombinasi sempurna antara kerja keras terbaik dan kepasrahan hati atas hasil akhir.',
        highlights: [
          'Ikhtiar Dahulu Baru Berserah Diri',
          'Doa Mengiringi Setiap Langkah Usaha',
          'Tenang Menerima Hasil Terbaik dari Allah',
        ],
        imageCaption: 'Tawakal sejati membebaskan hati dari kecemasan berlebih setelah bekerja sebaik mungkin',
      },
      {
        heading: '4. Buah Penataan Hati bagi Remaja',
        body:
          'Pelajar yang merawat mahabbah, khauf, raja’, dan tawakal akan memiliki ketangguhan mental luar biasa:\n• Tidak mudah patah semangat saat gagal lomba atau mendapat nilai kurang baik.\n• Berani menolak ajakan menyontek karena sadar Allah Maha Melihat (khauf).\n• Selalu percaya bahwa pintu tobat dan perbaikan diri terbuka lebar (raja’).\n• Menjalani hari dengan hati damai, fokus, dan penuh rasa syukur.',
        highlights: [
          'Tangguh Menghadapi Kegagalan & Ujian',
          'Jujur Walau Tidak Diawasi Manusia',
          'Tenang, Syukur & Penuh Energi Positif',
        ],
        imageCaption: 'Spiritualitas yang sehat menjadi fondasi kesehatan mental dan keteguhan karakter',
      },
    ],
    artCards: [
      {
        badge: 'Puncak',
        title: 'Mahabbah',
        detail: 'Mencintai Allah di atas segalanya melalui teladan Rasul, Al-Qur’an, dan ketaatan tulus.',
      },
      {
        badge: 'Seimbang',
        title: "Khauf & Raja'",
        detail: 'Takut murka Allah mencegah maksiat; berharap rahmat-Nya mengusir rasa putus asa.',
      },
      {
        badge: 'Ketenangan',
        title: 'Tawakal Sejati',
        detail: 'Berserah diri penuh kepada ketetapan Allah setelah berikhtiar dan berdoa maksimal.',
      },
    ],
    keyConcepts: [
      { term: 'Mahabbah', definition: 'Cinta mendalam kepada Allah Swt. yang diwujudkan melalui ketaatan dan kecintaan pada Rasul-Nya.' },
      { term: 'Khauf', definition: 'Rasa takut akan murka dan azab Allah yang mendorong seseorang menjauhi perbuatan dosa.' },
      { term: "Raja'", definition: 'Harapan optimis akan rahmat, pertolongan, dan ampunan Allah Swt. disertai amal baik.' },
      { term: 'Tawakal', definition: 'Berserah diri sepenuhnya kepada Allah Swt. setelah berusaha dan berdoa sungguh-sungguh.' },
      { term: 'Muraqabah', definition: 'Kesadaran batin bahwa Allah Swt. senantiasa mengawasi gerak-gerik dan niat hati manusia.' },
      { term: 'Qana’ah', definition: 'Rasa cukup dan lapang dada menerima pemberian Allah sembari terus berikhtiar positif.' },
    ],
    workedExample:
      "Contoh Penerapan 4 Sikap Hati pada Kisah Pelajar:\n• Mahabbah: Menjaga salat tepat waktu meski jadwal sekolah padat karena cinta kepada Allah.\n• Khauf: Mengurungkan niat menyontek karena takut melanggar kejujuran yang dilarang Allah.\n• Raja’: Segera bertobat dan memperbaiki nilai ketika sempat lalai tanpa merasa putus asa.\n• Tawakal: Belajar keras menghadapi seleksi masuk ekstrakurikuler/lomba lalu menyerahkan hasilnya kepada Allah.",
    reflectionQuestions: [
      "Mengapa ulama mengibaratkan khauf dan raja' seperti dua sayap burung yang harus seimbang?",
      'Apa kekeliruan pemahaman yang sering terjadi ketika seseorang berkata "saya tawakal saja" tanpa belajar?',
      'Langkah kecil apa yang paling membuatmu merasa lebih dekat dan tenang bersama Allah Swt.?',
    ],
    practiceTask:
      "Tulislah 1 refleksi pribadi singkat (2–3 paragraf) mengenai pengalamanmu menghadapi ujian atau tantangan berat. Ceritakan bagaimana menyeimbangkan ikhtiar, doa, khauf, raja', dan tawakal membantu hatimu menjadi lebih tenang!",
  },

  // =========================================================================
  // BAB 8 — Akhlak Madzmumah & Akhlak Mahmudah
  // =========================================================================
  {
    id: 'ba-pai-x-genap-bab8',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 8,
    chapterLabel: 'Bab 8 · PAI Kelas X (Genap)',
    title: 'Menghindari Akhlak Madzmumah dan Membiasakan Akhlak Mahmudah',
    bookField: 'Bab 8',
    bookGrade: 'X',
    bookTheme: 'Bab 8 · Ghadhab, Kontrol Diri, Syaja’ah & Adil',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Membentuk karakter damai dan berkah dengan mengendalikan sifat temperamental (ghadhab), serta membiasakan kontrol diri (mujahadah an-nafs), keberanian (syaja’ah), dan keadilan.',
    coverKey: 'pai_x_genap_bab8',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian serta perbedaan akhlak madzmumah (tercela) dan akhlak mahmudah (terpuji).',
      'Mengidentifikasi bahaya sifat temperamental (ghadhab), egois, serta cara meredam amarah sesuai tuntunan Rasulullah saw.',
      'Menerapkan tiga pilar akhlak mahmudah: kontrol diri (mujahadah an-nafs), keberanian (syaja’ah), dan bersikap adil.',
      'Membiasakan tutur kata santun dan penyelesaian masalah damai di lingkungan keluarga, sekolah, dan masyarakat.',
    ],
    summary:
      'Karakter mulia adalah mahkota terindah seorang pelajar! Di bab ini, kita belajar mengenali sifat-sifat merusak seperti mudah marah (ghadhab) dan egois, lalu melatih otot batin yang hebat: mengendalikan diri (mujahadah an-nafs), berani membela kebenaran (syaja’ah), serta bersikap adil dan bijaksana sehingga hidup terasa nyaman dan penuh berkah.',
    sections: [
      {
        heading: '1. Mengendalikan Akhlak Madzmumah: Amarah (Ghadhab) & Egois',
        body:
          'Akhlak madzmumah adalah segala sikap dan perilaku tercela yang merugikan diri sendiri maupun merusak hubungan sosial. Salah satu yang paling sering memicu konflik adalah ghadhab (temperamental/mudah marah) dan sikap egois (mementingkan diri sendiri).\n\nTuntunan Nabi saw. Saat Amarah Mulai Muncul:\n• Mengucapkan ta’awudz (memohon perlindungan Allah dari godaan setan).\n• Mengubah posisi tubuh (jika berdiri maka duduklah; jika masih marah maka berbaringlah).\n• Mengambil air wudu agar hati dan fisik kembali sejuk.\n• Diam sejenak sebelum berbicara agar tidak mengucapkan kata yang melukai.',
        highlights: [
          'Ghadhab: Amarah Tak Terkendali Merusak Relasi',
          'Egois: Kurang Peka pada Hak Orang Lain',
          'Redam: Ta’awudz · Ubah Posisi · Wudu · Diam',
        ],
        imageCaption: 'Menahan amarah saat mampu melampiaskannya adalah tanda kekuatan jiwa sejati',
      },
      {
        heading: '2. Mujahadah an-Nafs: Seni Kontrol Diri',
        body:
          'Rasulullah saw. bersabda bahwa orang kuat bukanlah yang paling jago bergulat, melainkan orang yang mampu menguasai dirinya saat marah. Inilah makna mujahadah an-nafs: kesungguhan melawan dorongan hawa nafsu, malas, dendam, atau keinginan terburu-buru demi menjaga kebaikan.\n\nContoh Nyata Pelajar:\n• Tetap menenangkan nada suara saat berbeda pendapat dalam diskusi kelompok.\n• Menunda bermain gim sampai kewajiban ibadah dan belajar tuntas.\n• Memaafkan kekeliruan teman daripada memelihara dendam.',
        highlights: [
          'Orang Kuat: Mampu Mengendalikan Dirinya',
          'Tunda Kesenangan Demi Tanggung Jawab',
          'Pemaaf & Tenang Saat Berbeda Pendapat',
        ],
        imageCaption: 'Kontrol diri ibarat kemudi kapal yang menjaga arah hidup tetap aman di tengah badai',
      },
      {
        heading: '3. Syaja’ah: Keberanian Membela Kebenaran',
        body:
          'Syaja’ah bukan nekat tanpa perhitungan atau gemar berkelahi, melainkan keteguhan hati membela kebenaran, kejujuran, dan pihak yang lemah secara bertanggung jawab.\n\nBentuk Syaja’ah yang Mulia:\n• Berani mengakui kesalahan sendiri dan meminta maaf dengan tulus.\n• Berani berkata tidak pada kecurangan, perundungan, maupun ajakan negatif.\n• Berani menyuarakan kebaikan dan menyampaikan pendapat secara santun.',
        highlights: [
          'Teguh Membela Kebenaran & Kejujuran',
          'Berani Mengakui Salah & Meminta Maaf',
          'Membela Teman yang Diperlakukan Tidak Adil',
        ],
        imageCaption: 'Keberanian sejati berjalan beriringan dengan kebijaksanaan dan tanggung jawab',
      },
      {
        heading: '4. Bersikap Adil & Bijaksana dalam Bermasyarakat',
        body:
          'Adil berarti menempatkan sesuatu tepat pada tempatnya serta memberikan hak sesuai proporsinya—tidak memihak karena kedekatan, status, maupun rasa suka/tidak suka.\n\nDalam kelompok belajar maupun organisasi sekolah, sikap adil tampak ketika tugas dibagi merata sesuai kemampuan, keputusan diambil melalui musyawarah, dan setiap anggota dihargai suaranya.',
        highlights: [
          'Adil: Proporsional & Tidak Pilih Kasih',
          'Musyawarah dalam Mengambil Keputusan',
          'Menghargai Hak Setiap Anggota Kelompok',
        ],
        imageCaption: 'Keadilan dan kebijaksanaan menciptakan suasana belajar yang harmonis dan saling percaya',
      },
    ],
    artCards: [
      {
        badge: 'Kendali',
        title: 'Mujahadah an-Nafs',
        detail: 'Menguasai amarah (ghadhab), menunda nafsu sesaat, dan memilih sikap sabar bijak.',
      },
      {
        badge: 'Keberanian',
        title: 'Syaja’ah',
        detail: 'Keteguhan hati membela kebenaran, menolak kecurangan, dan berani mengakui salah.',
      },
      {
        badge: 'Harmoni',
        title: 'Adil & Bijaksana',
        detail: 'Menempatkan sesuatu sesuai tempatnya tanpa pilih kasih dalam pergaulan maupun tugas.',
      },
    ],
    keyConcepts: [
      { term: 'Akhlak Madzmumah', definition: 'Sikap, ucapan, atau perbuatan tercela yang merugikan diri sendiri dan orang lain.' },
      { term: 'Akhlak Mahmudah', definition: 'Sikap, ucapan, atau perbuatan terpuji yang selaras dengan tuntunan agama dan akal sehat.' },
      { term: 'Ghadhab', definition: 'Sifat mudah marah atau temperamental yang sulit mengendalikan emosi saat kecewa.' },
      { term: 'Mujahadah an-Nafs', definition: 'Usaha sungguh-sungguh mengendalikan hawa nafsu dan amarah demi menjaga kebaikan.' },
      { term: 'Syaja’ah', definition: 'Keberanian moral membela kebenaran, keadilan, serta tanggung jawab dengan penuh hikmah.' },
      { term: 'Adil', definition: 'Sikap proporsional menempatkan sesuatu pada tempatnya dan memenuhi hak tanpa pilih kasih.' },
    ],
    workedExample:
      'Studi Kasus Diskusi Kelas:\nKetika ide kelompokmu ditolak dan seorang anggota berbicara dengan nada tinggi:\n• Respons Madzmumah: Ikut membentak, ngambek, lalu menolak membantu kelompok.\n• Respons Mahmudah: Tarik napas dalam (mujahadah an-nafs), tenangkan suasana, lalu sampaikan usulan kompromi dengan adil dan santun (syaja’ah).',
    reflectionQuestions: [
      'Langkah apa dari tuntunan Nabi saw. yang paling ampuh bagimu ketika mulai merasa kesal atau marah?',
      'Mengapa berani mengakui kesalahan sendiri termasuk wujud syaja’ah yang tinggi?',
      'Bagaimana caramu menerapkan sikap adil saat menjadi ketua atau anggota kelompok tugas?',
    ],
    practiceTask:
      'Lakukan "Tantangan 3 Hari Kontrol Diri": catat 1 situasi yang memicu emosimu, langkah peredaman yang kamu pilih (ta’awudz/wudu/diam sejenak), serta dampak positif yang kamu rasakan setelah merespons dengan tenang!',
  },

  // =========================================================================
  // BAB 9 — Al-Kulliyatu Al-Khamsah (Maqashid Syariah)
  // =========================================================================
  {
    id: 'ba-pai-x-genap-bab9',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 9,
    chapterLabel: 'Bab 9 · PAI Kelas X (Genap)',
    title: 'Menerapkan Al-Kulliyatu Al-Khamsah dalam Kehidupan Sehari-hari',
    bookField: 'Bab 9',
    bookGrade: 'X',
    bookTheme: 'Bab 9 · Maqashid Syariah (5 Prinsip Dasar)',
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Genap — Memahami lima tujuan dasar syariat Islam (Al-Kulliyatu Al-Khamsah): menjaga agama (ad-din), jiwa (an-nafs), akal (al-'aql), keturunan (an-nasl), dan harta (al-mal).",
    coverKey: 'pai_x_genap_bab9',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian Al-Kulliyatu Al-Khamsah (Maqashid Syariah) sebagai tujuan luhur diturunkannya syariat Islam.',
      "Menguraikan kelima prinsip perlindungan dasar: hifzhu ad-din, hifzhu an-nafs, hifzhu al-'aql, hifzhu an-nasl, dan hifzhu al-mal.",
      'Menghubungkan perintah dan larangan agama dengan upaya menjaga hak asasi serta kemaslahatan manusia.',
      'Memberikan contoh penerapan nyata kelima prinsip tersebut dalam kehidupan pelajar sehari-hari.',
    ],
    summary:
      'Tahukah kamu bahwa setiap aturan dalam Islam memiliki tujuan besar demi kebaikan (maslahat) umat manusia? Para ulama merangkum lima tujuan utama syariat tersebut dalam Al-Kulliyatu Al-Khamsah—lima pilar agung yang melindungi agama, nyawa, akal sehat, kehormatan keluarga, dan harta benda yang halal. Mari kita pelajari kelima pilarnya di bab ini!',
    sections: [
      {
        heading: '1. Hifzhu ad-Din (Menjaga Agama) & Hifzhu an-Nafs (Menjaga Jiwa)',
        body:
          'Dua pilar pertama melindungi fondasi spiritual dan hak hidup manusia:\n\n• Hifzhu ad-Din (Menjaga Agama): Menegakkan ibadah wajib (salat, zakat, puasa), memelihara akidah yang lurus, mempelajari ilmu agama dengan benar, serta menghormati kebebasan beragama tanpa paksaan (laa ikraaha fid diin).\n• Hifzhu an-Nafs (Menjaga Jiwa): Melindungi hak hidup setiap manusia, menjaga kesehatan tubuh, mematuhi keselamatan berlalu lintas, serta menjauhi kekerasan, perundungan fisik, tawuran, maupun perbuatan menyakiti diri sendiri.',
        highlights: [
          'Hifzhu ad-Din: Jaga Ibadah, Akidah & Toleransi',
          'Hifzhu an-Nafs: Lindungi Nyawa & Kesehatan',
          'Tolak Kekerasan, Tawuran & Menyakiti Diri',
        ],
        imageCaption: 'Dua pilar awal menjaga hubungan mulia dengan Sang Pencipta dan hak hidup sesama',
      },
      {
        heading: "2. Hifzhu al-'Aql (Menjaga Akal) & Hifzhu an-Nasl (Menjaga Keturunan)",
        body:
          "Akal sehat dan kehormatan keluarga adalah kunci masa depan peradaban:\n\n• Hifzhu al-'Aql (Menjaga Akal): Memanfaatkan akal untuk menuntut ilmu, berpikir kritis, dan berkarya—serta menjauhi segala zat atau kebiasaan yang merusak akal sehat seperti minuman keras (khamr), narkotika, dan obat-obatan terlarang.\n• Hifzhu an-Nasl (Menjaga Keturunan): Memelihara kesucian nasab dan kehormatan keluarga melalui adab pergaulan sehat, menjauhi perbuatan zina, serta menghormati ikatan pernikahan yang sah.",
        highlights: [
          "Hifzhu al-'Aql: Tuntut Ilmu · Jauhi Miras & Narkoba",
          'Hifzhu an-Nasl: Jaga Kehormatan & Nasab Keluarga',
          'Fondasi Generasi Cerdas & Bermartabat',
        ],
        imageCaption: 'Akal jernih dan keluarga bermartabat melahirkan generasi unggul yang membawa manfaat',
      },
      {
        heading: '3. Hifzhu al-Mal (Menjaga Harta)',
        body:
          'Pilar kelima menjaga kesejahteraan ekonomi dan keadilan sosial:\n• Mencari rezeki dengan cara yang halal, jujur, dan bermanfaat bagi sesama.\n• Mengelola uang secara hemat, bijak, dan menunaikan hak sesama (zakat, infak, sedekah).\n• Menjauhi segala bentuk pengambilan harta secara zalim: pencurian, penipuan, judi, riba, perusakan fasilitas umum, maupun korupsi.',
        highlights: [
          'Cari Rezeki Halal & Tunaikan Hak Sedekah',
          'Rawat Barang Pribadi & Fasilitas Bersama',
          'Jauhi Penipuan, Judi, Riba & Korupsi',
        ],
        imageCaption: 'Kejujuran dalam mengelola harta menjaga kepercayaan dan kemakmuran bersama',
      },
      {
        heading: '4. Kesatuan Lima Pilar dalam Kehidupan Pelajar',
        body:
          'Kelima prinsip Al-Kulliyatu Al-Khamsah saling terhubung satu sama lain. Saat seorang pelajar rajin salat (ad-din), memakai helm saat berkendara (an-nafs), tekun belajar serta bebas narkoba (al-‘aql), menjaga pergaulan terhormat (an-nasl), dan jujur tidak mengambil barang orang lain (al-mal), berarti ia telah menghidupkan Maqashid Syariah secara utuh dalam keseharian!',
        highlights: [
          '5 Pilar Saling Menguatkan untuk Maslahat',
          'Relevan bagi Hak Asasi & Norma Modern',
          'Wujud Rahmatan lil ‘Alamin bagi Semua',
        ],
        imageCaption: 'Lima gerbang Maqashid Syariah menuntun manusia menuju hidup selamat dan sejahtera',
      },
    ],
    artCards: [
      {
        badge: 'Pilar 1–2',
        title: 'Ad-Din & An-Nafs',
        detail: 'Menjaga ibadah dan toleransi agama sekaligus melindungi keselamatan jiwa setiap insan.',
      },
      {
        badge: 'Pilar 3–4',
        title: "Al-'Aql & An-Nasl",
        detail: 'Merawat akal sehat dengan ilmu (jauhi narkoba) serta menjaga kesucian keturunan.',
      },
      {
        badge: 'Pilar 5',
        title: 'Al-Mal',
        detail: 'Mencari rezeki halal, berbagi sedekah, serta menjauhi pencurian, penipuan, dan korupsi.',
      },
    ],
    keyConcepts: [
      { term: 'Al-Kulliyatu Al-Khamsah', definition: 'Lima prinsip dasar tujuan syariat Islam untuk melindungi agama, jiwa, akal, keturunan, dan harta.' },
      { term: 'Maqashid Syariah', definition: 'Maksud dan tujuan luhur di balik ditetapkannya hukum-hukum Islam demi kemaslahatan manusia.' },
      { term: 'Hifzhu ad-Din', definition: 'Upaya memelihara agama, ibadah, akidah, serta penghormatan terhadap kebebasan berkeyakinan.' },
      { term: 'Hifzhu an-Nafs', definition: 'Perlindungan terhadap hak hidup, kesehatan, dan keselamatan jiwa manusia.' },
      { term: "Hifzhu al-'Aql", definition: 'Penjagaan kesehatan akal pikiran melalui ilmu pengetahuan serta menjauhi zat memabukkan.' },
      { term: 'Hifzhu al-Mal', definition: 'Perlindungan terhadap kepemilikan harta yang diperoleh dan dikelola secara halal serta jujur.' },
    ],
    workedExample:
      "Mengidentifikasi Penerapan Maqashid Syariah pada Tata Tertib Sekolah:\n• Wajib memakai helm & dilarang kebut-kebutan → Hifzhu an-Nafs (menjaga jiwa).\n• Larangan merokok, miras, dan narkoba → Hifzhu al-'Aql & Hifzhu an-Nafs.\n• Kantin kejujuran & larangan merusak meja kelas → Hifzhu al-Mal (menjaga harta).",
    reflectionQuestions: [
      'Mengapa menghormati kebebasan beragama orang lain juga bagian dari menjaga agama (hifzhu ad-din)?',
      'Bagaimana penyalahgunaan narkotika dapat merusak beberapa pilar Al-Kulliyatu Al-Khamsah sekaligus?',
      'Tuliskan 1 contoh nyata hifzhu al-mal yang dapat langsung kamu lakukan di lingkungan sekolah!',
    ],
    practiceTask:
      'Buatlah bagan 5 kolom Al-Kulliyatu Al-Khamsah. Pada setiap kolom, tuliskan: (1) satu bentuk kewajiban/anjuran positif yang sudah kamu lakukan, dan (2) satu bentuk larangan yang wajib dihindari di lingkungan remaja saat ini!',
  },

  // =========================================================================
  // BAB 10 — Peran Tokoh Ulama: Wali Songo
  // =========================================================================
  {
    id: 'ba-pai-x-genap-bab10',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 10,
    chapterLabel: 'Bab 10 · PAI Kelas X (Genap)',
    title: 'Peran Tokoh Ulama dalam Penyebaran Islam di Indonesia (Wali Songo)',
    bookField: 'Bab 10',
    bookGrade: 'X',
    bookTheme: 'Bab 10 · Profil, Strategi & Media Dakwah Wali Songo',
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Genap — Mengenal peran sembilan tokoh Wali Songo di Tanah Jawa beserta metode dakwah damai bi al-hikmah, tadrij, dan 'adamul haraj melalui seni budaya, pesantren, dan perdagangan.",
    coverKey: 'pai_x_genap_bab10',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas X',
    learningObjectives: [
      'Mengenal profil dan kontribusi sembilan tokoh ulama penyebar Islam di Pulau Jawa (Wali Songo).',
      "Menganalisis tiga prinsip strategi dakwah damai Wali Songo: bi al-hikmah, tadrij, dan 'adamul haraj.",
      'Mengidentifikasi ragam media dakwah yang digunakan Wali Songo: perdagangan, pernikahan, pesantren, seni wayang, tembang, dan arsitektur.',
      'Meneladani semangat dakwah moderat, ramah, kreatif, dan menghargai keberagaman budaya lokal dalam kehidupan masa kini.',
    ],
    summary:
      'Di pesisir utara Pulau Jawa abad ke-14 hingga ke-16, sembilan ulama besar—dikenal sebagai Wali Songo—menyalakan cahaya Islam dengan sentuhan penuh kasih dan kreativitas! Alih-alih memerangi tradisi masyarakat, mereka berdakwah lewat tembang dolanan, wayang kulit, pertanian, pengobatan, pesantren, dan masjid kayu yang agung. Mari kita kenali lebih dekat kisah dan strategi bijak mereka!',
    sections: [
      {
        heading: '1. Mengenal Profil Sembilan Tokoh Wali Songo',
        body:
          'Wali Songo merupakan jaringan ulama berpengaruh yang berperan besar dalam Islamisasi Tanah Jawa secara damai:\n1. Sunan Gresik (Maulana Malik Ibrahim): Pelopor dakwah awal, tabib, dan pembimbing pertanian rakyat.\n2. Sunan Ampel (Raden Rahmat): Pendiri Pesantren Ampeldenta Surabaya dan pencetus falsafah Moh Limo.\n3. Sunan Bonang (Maulana Makhdum Ibrahim): Seniman dakwah pencipta tembang Tombo Ati dan gamelan bonang.\n4. Sunan Drajat (Raden Qasim): Pejuang kesejahteraan sosial dengan pesan peduli fakir miskin.\n5. Sunan Kudus (Ja’far Shadiq): Teladan toleransi antarumat (menghormati tradisi lokal dan membangun Menara Kudus).\n6. Sunan Giri (Raden Paku): Pendidik ulung pencipta permainan edukatif (Cublak-Cublak Suweng, Lir-Ilir).\n7. Sunan Kalijaga (Raden Said): Budayawan dakwah lewat wayang kulit, suluk, dan busana tradisional.\n8. Sunan Muria (Raden Umar Said): Pendakwah rakyat kecil di pelosok lereng gunung.\n9. Sunan Gunung Jati (Syarif Hidayatullah): Ulama sekaligus pemimpin pemersatu Kesultanan Cirebon dan Banten.',
        highlights: [
          'Sunan Gresik hingga Sunan Gunung Jati',
          'Perpaduan Ulama, Pendidik, Seniman & Negarawan',
          'Fokus: Kesejahteraan, Akhlak & Pendidikan',
        ],
        imageCaption: 'Sembilan tokoh Wali Songo membangun dakwah sejuk yang menyentuh seluruh lapisan masyarakat',
      },
      {
        heading: '2. Tiga Prinsip Strategi Dakwah Damai',
        body:
          "Rahasia keberhasilan Wali Songo sehingga Islam diterima luas dengan penuh sukacita terletak pada tiga prinsip emas:\n\n• Bi al-Hikmah wa al-Mau'izhah al-Hasanah: Menyampaikan ajaran dengan kebijaksanaan, akhlak teladan, dan nasihat yang lembut serta menyejukkan.\n• Tadrij (Bertahap): Meluruskan kebiasaan masyarakat secara pelan-pelan tanpa pemaksaan sekaligus memberi pemahaman yang masuk akal.\n• 'Adamul Haraj (Tidak Memberatkan/Menyakiti): Menjaga agar dakwah tidak merusak budaya lokal atau menimbulkan perpecahan sosial selama tidak bertentangan dengan tauhid.",
        highlights: [
          'Bi al-Hikmah: Bijaksana & Nasihat yang Lembut',
          'Tadrij: Perubahan Bertahap Tanpa Pemaksaan',
          "'Adamul Haraj: Tidak Menyakiti Budaya Lokal",
        ],
        imageCaption: 'Pendekatan bertahap dan penuh kasih menumbuhkan kesadaran iman dari dalam hati',
      },
      {
        heading: '3. Media Dakwah Kreatif: Pesantren, Seni & Arsitektur',
        body:
          'Wali Songo memanfaatkan beragam media yang akrab dengan kehidupan masyarakat sehari-hari:\n• Perdagangan & Pernikahan: Membangun kepercayaan ekonomi dan kekerabatan harmonis di kota pelabuhan.\n• Pendidikan Pesantren: Mencetak generasi santri berilmu dan berakhlak yang kelak menyebarkan Islam ke penjuru Nusantara.\n• Seni Budaya: Menggunakan pertunjukan wayang kulit, tembang macapat, suluk, dan permainan rakyat untuk menyelipkan nilai tauhid serta budi pekerti.\n• Arsitektur Masjid: Memadukan atap limas tumpang khas Jawa dengan fungsi masjid sebagai pusat ibadah dan musyawarah (seperti Masjid Agung Demak).',
        highlights: [
          'Pesantren sebagai Pusat Pembinaan Generasi',
          'Wayang, Tembang & Permainan Rakyat Edukatif',
          'Arsitektur Masjid Nusantara yang Ikonik',
        ],
        imageCaption: 'Arsitektur masjid pesisir beratap tumpang menjadi simbol dakwah ramah Wali Songo',
      },
      {
        heading: '4. Relevansi Warisan Wali Songo di Abad ke-21',
        body:
          'Pelajaran besar dari Wali Songo sangat cocok diterapkan oleh pelajar masa kini dalam ruang nyata maupun digital:\n• Gunakan media kreatif masa kini (video pendek, poster, podcast, karya tulis) untuk menebar pesan kebaikan yang ramah dan mencerahkan.\n• Jaga toleransi dan saling menghormati antarwarga berbeda suku, adat, dan keyakinan.\n• Jadilah pribadi yang membawa solusi bagi lingkungan—sebagaimana Sunan Gresik membantu pertanian dan Sunan Drajat memuliakan kaum duafa.',
        highlights: [
          'Sebar Kebaikan Melalui Media Kreatif & Santun',
          'Rawat Toleransi Lintas Budaya & Keyakinan',
          'Hadirkan Solusi Nyata bagi Masyarakat Sekitar',
        ],
        imageCaption: 'Semangat Wali Songo menginspirasi dakwah kreatif, inklusif, dan membawa rahmat bagi semesta',
      },
    ],
    artCards: [
      {
        badge: 'Tokoh',
        title: '9 Wali Songo',
        detail: 'Jaringan ulama dari Sunan Gresik hingga Sunan Gunung Jati dengan peran beragam.',
      },
      {
        badge: 'Metode',
        title: 'Dakwah Damai',
        detail: "Prinsip bi al-hikmah, tadrij (bertahap), dan 'adamul haraj yang merangkul hati.",
      },
      {
        badge: 'Kreatif',
        title: 'Media Nusantara',
        detail: 'Pesantren, perdagangan, wayang, tembang, permainan rakyat, dan arsitektur masjid.',
      },
    ],
    keyConcepts: [
      { term: 'Bi al-Hikmah', definition: 'Menyampaikan dakwah secara bijaksana, tepat sasaran, dan menyesuaikan pemahaman audiens.' },
      { term: 'Tadrij', definition: 'Metode pembinaan secara bertahap agar masyarakat mampu menerima dan mengamalkan ajaran dengan ikhlas.' },
      { term: "'Adamul Haraj", definition: 'Prinsip dakwah yang tidak menyakiti, tidak memberatkan, serta menghargai tradisi lokal yang baik.' },
      { term: 'Moh Limo', definition: 'Ajaran moral Sunan Ampel untuk menjauhi lima keburukan: mabuk, judi, mencuri, madat, dan zina.' },
      { term: 'Tembang Dolanan', definition: 'Lagu permainan tradisional anak yang dimanfaatkan Wali Songo untuk menanamkan nilai akhlak.' },
      { term: 'Atap Tumpang', definition: 'Ciri arsitektur masjid klasik Nusantara beratap limas bersusun sebagai simbol harmonisasi budaya.' },
    ],
    workedExample:
      'Meneladani Nilai Sunan Kudus dalam Toleransi:\nDi wilayah yang saat itu memiliki keberagaman keyakinan, Sunan Kudus menunjukkan penghormatan tinggi terhadap perasaan masyarakat setempat serta membangun Menara Kudus berarsitektur akulturasi indah. Pesannya jelas: beragama dengan kokoh selalu sejalan dengan adab menghormati sesama.',
    reflectionQuestions: [
      'Menurutmu, mengapa metode dakwah tadrij (bertahap) jauh lebih berhasil daripada metode paksaan?',
      'Dari kesembilan Wali Songo, tokoh mana yang paling menginspirasimu? Sebutkan alasannya!',
      'Media kreatif modern apa yang dapat kamu gunakan hari ini untuk menebarkan pesan kebaikan seperti Wali Songo?',
    ],
    practiceTask:
      'Pilihlah 1 tokoh dari Wali Songo lalu susunlah "Kartu Profil Inspiratif" berisi: nama asli & gelar, wilayah dakwah, media/karya khas yang terkenal, 1 falsafah atau pesan moral utamanya, serta 1 contoh cara meneladani sikapnya di lingkungan SMAN 2 Buay Bahuga!',
  },
];
