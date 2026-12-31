import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — PKn (Pendidikan Pancasila dan Kewarganegaraan) Kelas XII Semester Ganjil
 * Mata Pelajaran: Pendidikan Pancasila/PKn (Bernuansa Nilai-Nilai Keislaman)
 * Kelas XII · Fase F · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Pengamalan Pancasila dalam Kehidupan Sehari-hari
 * - Bab 2: Hak dan Kewajiban Warga Negara dalam Konstitusi
 * - Bab 3: Perlindungan dan Penegakan Hukum yang Berkeadilan
 * - Bab 4: Pengaruh Kemajuan Iptek dan Demokrasi di Era Digital
 */
export const PKN_KELAS_XII_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Pengamalan Pancasila dalam Kehidupan Sehari-hari
  // =========================================================================
  {
    id: 'ba-pkn-xii-ganjil-bab1',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · PKn Kelas XII (Ganjil)',
    title: 'Pengamalan Pancasila dalam Kehidupan Sehari-hari',
    bookField: 'Bab 1',
    bookGrade: 'XII',
    bookTheme: "Bab 1 · Pancasila, Ukhuwah Wathaniyah & Piagam Madinah",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Pancasila sebagai dasar negara dan identitas nasional, landasan moral sila pertama, tiga lingkaran ukhuwah (islamiyah, wathaniyah, insaniyah), serta teladan Piagam Madinah.",
    coverKey: 'pkn_xii_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas XII',
    learningObjectives: [
      "Menjelaskan kedudukan Pancasila sebagai dasar negara, identitas nasional, dan pedoman moral spiritual bangsa.",
      "Menganalisis hubungan tiga lingkaran persaudaraan dalam Islam: ukhuwah islamiyah, wathaniyah, dan insaniyah.",
      "Meneladani semangat Piagam Madinah dalam melindungi hak warga negara di masyarakat majemuk.",
      "Menerapkan sikap cinta tanah air dan penghormatan keberagaman dalam kehidupan sehari-hari.",
    ],
    summary:
      "Menjelang lulus dari bangku SMA, identitas kebangsaanmu menjadi kompas saat melangkah ke dunia kuliah, kerja, dan masyarakat! Pancasila lahir dari jati diri bangsa dengan sila pertama sebagai landasan moral spiritual. Dalam perspektif Islam, cinta tanah air dan penghormatan pada keberagaman berpadu indah melalui tiga lingkaran ukhuwah serta jejak konstitusi awal umat: Piagam Madinah.",
    sections: [
      {
        heading: "1. Pancasila sebagai Dasar Negara & Identitas Nasional",
        body:
          "Pancasila adalah dasar negara sekaligus identitas nasional yang nilai-nilainya digali langsung dari jati diri, adat istiadat, dan sejarah bangsa Indonesia. Sila pertama, Ketuhanan Yang Maha Esa, menjadi landasan moral dan spiritual yang menjiwai seluruh penyelenggaraan bernegara.\n\nDengan berlandaskan Pancasila, bangsa Indonesia mampu melangkah maju tanpa tercerabut dari akar nilai ketuhanan, kemanusiaan, persatuan, musyawarah, dan keadilan sosial.",
        highlights: [
          "Identitas Nasional yang Berakar pada Jati Diri Bangsa",
          "Sila Pertama Sebagai Kompas Moral & Spiritual",
          "Pengamalan Nyata di Kampus, Kerja & Masyarakat",
        ],
        imageCaption: "Warga dan pelajar hidup berdampingan harmonis memancarkan nilai hidup Pancasila",
      },
      {
        heading: "2. Tiga Lingkaran Persaudaraan dalam Islam",
        body:
          "Islam mengajarkan bahwa ikatan persaudaraan tidak terbatas pada satu kelompok semata, melainkan merentang dalam tiga lingkaran yang saling menguatkan:\n• Ukhuwah Islamiyah: Persaudaraan sesama umat Islam atas dasar keimanan.\n• Ukhuwah Wathaniyah: Persaudaraan sebangsa dan setanah air Indonesia tanpa memandang perbedaan suku, bahasa, atau agama.\n• Ukhuwah Insaniyah: Persaudaraan universal sesama umat manusia atas dasar kemuliaan martabat ciptaan Allah.",
        highlights: [
          "Ukhuwah Islamiyah · Sesama Muslim",
          "Ukhuwah Wathaniyah · Sebangsa & Setanah Air",
          "Ukhuwah Insaniyah · Sesama Umat Manusia",
        ],
        imageCaption: "Tiga lingkaran ukhuwah menyatukan keimanan, kebangsaan, dan kemanusiaan",
      },
      {
        heading: "3. Teladan Piagam Madinah bagi Masyarakat Majemuk",
        body:
          "Sejarah Islam mencatat Piagam Madinah (Shahifah al-Madinah) pada masa Nabi Muhammad saw. sebagai bukti nyata konstitusi awal yang melindungi hak-hak dasar seluruh warga negara—baik Muslim maupun non-Muslim—dalam satu masyarakat majemuk.\n\nPrinsip kesepakatan bersama, jaminan keamanan beribadah, gotong royong membela negeri, dan keadilan hukum dalam Piagam Madinah selaras dengan semangat pengamalan Pancasila di Indonesia modern.",
        highlights: [
          "Konstitusi Awal Pelindung Masyarakat Majemuk",
          "Hak Beribadah & Rasa Aman Dijamin Setara",
          "Gotong Royong Menjaga Keamanan Bersama",
        ],
        imageCaption: "Semangat Piagam Madinah hidup kembali dalam kerukunan Pancasila",
      },
    ],
    artCards: [
      {
        badge: "Kebangsaan",
        title: "Identitas Nasional",
        detail: "Pancasila menjadi dasar negara sekaligus penuntun moral bernegara dengan sila pertama sebagai jiwa.",
      },
      {
        badge: "Persaudaraan",
        title: "Ukhuwah Wathaniyah",
        detail: "Mencintai tanah air dan menghormati keberagaman suku serta agama sebagai saudara sebangsa.",
      },
      {
        badge: "Sejarah",
        title: "Piagam Madinah",
        detail: "Bukti nyata konstitusi Islam awal yang melindungi hak warga dalam masyarakat majemuk.",
      },
    ],
    keyConcepts: [
      { term: "Identitas Nasional", definition: "Ciri khas dan kepribadian bangsa Indonesia yang tercermin dalam nilai-nilai Pancasila." },
      { term: "Ukhuwah Islamiyah", definition: "Persaudaraan erat antarsesama umat Islam berdasarkan kesamaan akidah." },
      { term: "Ukhuwah Wathaniyah", definition: "Persaudaraan kebangsaan sesama warga negara Indonesia tanpa memandang suku atau agama." },
      { term: "Ukhuwah Insaniyah", definition: "Persaudaraan kemanusiaan universal terhadap seluruh umat manusia." },
      { term: "Piagam Madinah", definition: "Dokumen konstitusi tertulis pertama era Rasulullah saw. yang mengatur kerukunan masyarakat majemuk." },
      { term: "Cinta Tanah Air", definition: "Komitmen tulus menjaga kedamaian, persatuan, dan martabat bangsa Indonesia." },
    ],
    workedExample:
      "Pengamalan Ukhuwah Wathaniyah di Lingkungan Perantauan / Kampus:\n• Saat kuliah atau bekerja di kota baru, seorang alumni aktif bergaul dengan teman lintas provinsi, menghormati adat setempat, dan menjaga nama baik daerah asal maupun almamater.",
    reflectionQuestions: [
      "Mengapa sila Ketuhanan Yang Maha Esa sangat penting sebagai landasan moral kehidupan bernegara?",
      "Bagaimana cara menyeimbangkan ketiga lingkaran ukhuwah dalam pergaulan sehari-hari?",
      "Nilai apa dari Piagam Madinah yang paling relevan diterapkan di masyarakat Indonesia saat ini?",
    ],
    practiceTask:
      "Buatlah refleksi singkat bertema \"Pancasila & Ukhuwah Wathaniyah dalam Rencana Masa Depanku\" berisi 3 komitmen nyata yang akan kamu pegang setelah lulus SMA.",
  },

  // =========================================================================
  // BAB 2 — Hak dan Kewajiban Warga Negara dalam Konstitusi
  // =========================================================================
  {
    id: 'ba-pkn-xii-ganjil-bab2',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · PKn Kelas XII (Ganjil)',
    title: 'Hak dan Kewajiban Warga Negara dalam Konstitusi',
    bookField: 'Bab 2',
    bookGrade: 'XII',
    bookTheme: "Bab 2 · Huquq, Wajibat, Musawah & Amanah",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Jaminan hak dan kewajiban asasi warga dalam UUD 1945, prinsip kesetaraan di hadapan hukum (musawah), serta amanah mendahulukan kewajiban (wajibat) secara adil ('adl).",
    coverKey: 'pkn_xii_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas XII',
    learningObjectives: [
      "Mengidentifikasi berbagai hak dan kewajiban warga negara yang dijamin dalam UUD NRI Tahun 1945.",
      "Menganalisis pentingnya keseimbangan antara menuntut hak dan menunaikan kewajiban guna mencegah pelanggaran hak orang lain.",
      "Menjelaskan konsep huquq, wajibat, musawah (kesetaraan), dan amanah sosial dalam perspektif Islam.",
      "Menunjukkan sikap jujur dan adil ('adl) dalam memenuhi tanggung jawab sebagai warga sekolah maupun masyarakat.",
    ],
    summary:
      "Hak dan kewajiban ibarat dua piringan timbangan yang harus selalu seimbang! UUD NRI Tahun 1945 menjamin hak asasi sekaligus menetapkan kewajiban setiap warga negara. Dalam ajaran Islam, keseimbangan ini dikenal lewat konsep huquq dan wajibat, kesetaraan di mata hukum (musawah), serta amanah untuk mendahulukan kewajiban sebelum menuntut hak.",
    sections: [
      {
        heading: "1. Hak & Kewajiban Asasi dalam UUD NRI Tahun 1945",
        body:
          "UUD NRI Tahun 1945 secara tegas menjamin hak asasi setiap warga negara—mulai dari hak atas kehidupan dan penghidupan layak (Pasal 27), hak memeluk agama (Pasal 29), hak memperoleh pendidikan (Pasal 31), hingga perlindungan dari diskriminasi (Pasal 28I).\n\nPada saat yang sama, konstitusi menetapkan kewajiban seperti menjunjung hukum dan pemerintahan tanpa kecuali, ikut serta dalam pembelaan negara, serta menghormati hak asasi orang lain.",
        highlights: [
          "Jaminan Konstitusional Pendidikan, Agama & Hukum",
          "Setiap Hak Dibatasi oleh Hak Orang Lain",
          "Seimbang Menuju Ketertiban & Keadilan Sosial",
        ],
        imageCaption: "Timbangan seimbang antara konstitusi dan cahaya nurani menjaga keadilan hak serta kewajiban",
      },
      {
        heading: "2. Perspektif Islam: Huquq, Wajibat & Musawah",
        body:
          "Dalam prinsip kewarganegaraan Islam, dikenal konsep huquq (hak) dan wajibat (kewajiban) yang bertumpu pada:\n• Musawah (Kesetaraan): Setiap warga negara berkedudukan setara di hadapan hukum, tidak dibedakan oleh keturunan, harta, atau jabatan.\n• Amanah & Tanggung Jawab Sosial: Sebelum menuntut hak dari negara atau masyarakat, seorang muslim berkewajiban menunaikan tanggung jawabnya secara jujur, tuntas, dan adil ('adl).",
        highlights: [
          "Musawah: Semua Warga Setara di Hadapan Hukum",
          "Huquq (Hak) Berjalan Seiring Wajibat (Kewajiban)",
          "Amanah & 'Adl Sebagai Kunci Ketenangan Publik",
        ],
        imageCaption: "Menunaikan amanah dengan jujur memastikan hak seluruh anggota masyarakat terlindungi",
      },
      {
        heading: "3. Mencegah Pelanggaran Hak & Pengingkaran Kewajiban",
        body:
          "Pelanggaran hak sering berakar dari keegoisan dan pengabaian kewajiban—misalnya menyerobot antrean, parkir menghalangi jalan umum, membuang sampah sembarangan, atau tidak membayar pajak padahal mampu. Kesadaran warga muda untuk berdisiplin adalah benteng terbaik mencegah pelanggaran tersebut.",
        highlights: [
          "Mulai dari Disiplin Antre & Tertib Ruang Publik",
          "Tolak Korupsi Kecil, Contek & Manipulasi Data",
          "Bangun Budaya Saling Menghormati Hak Sesama",
        ],
        imageCaption: "Tanggung jawab kecil sehari-hari membangun kepercayaan besar di tengah bangsa",
      },
    ],
    artCards: [
      {
        badge: "Konstitusi",
        title: "UUD NRI 1945",
        detail: "Menjamin hak pendidikan, agama, hidup layak, dan kesamaan hukum bagi seluruh warga.",
      },
      {
        badge: "Kesetaraan",
        title: "Musawah & Huquq",
        detail: "Kedudukan setara di depan hukum tanpa membedakan status sosial atau kekayaan.",
      },
      {
        badge: "Etika",
        title: "Amanah & Wajibat",
        detail: "Mendahulukan kewajiban dengan jujur dan adil ('adl) sebelum menuntut hak.",
      },
    ],
    keyConcepts: [
      { term: "Huquq", definition: "Hak-hak dasar yang layak diterima dan dilindungi bagi setiap individu." },
      { term: "Wajibat", definition: "Kewajiban hukum dan tanggung jawab sosial yang harus ditunaikan dengan amanah." },
      { term: "Musawah", definition: "Prinsip kesetaraan kedudukan seluruh warga negara di hadapan hukum." },
      { term: "'Adl", definition: "Keadilan proporsional dengan menempatkan segala sesuatu pada porsinya secara jujur." },
      { term: "Pengingkaran Kewajiban", definition: "Sikap sengaja mengabaikan tanggung jawab hukum atau sosial sehingga merugikan sesama." },
      { term: "Amanah Sosial", definition: "Kesadaran moral menjalankan peran sebagai warga yang bermanfaat dan dapat dipercaya." },
    ],
    workedExample:
      "Keseimbangan Hak & Kewajiban Pemilih Pemula:\n• Hak: Memilih pemimpin secara bebas dan rahasia tanpa tekanan siapa pun.\n• Kewajiban: Mempelajari rekam jejak calon secara jujur, menolak politik uang, dan menjaga suasana pemilu tetap damai.",
    reflectionQuestions: [
      "Mengapa prinsip musawah menjadi syarat mutlak terciptanya masyarakat yang bermartabat?",
      "Apa contoh pengingkaran kewajiban kecil yang sering kita anggap sepele namun merugikan hak orang lain?",
      "Bagaimana sikap mendahulukan kewajiban mengubah kualitas kerja sama tim?",
    ],
    practiceTask:
      "Identifikasi 3 kasus nyata di lingkungan sekitar (misalnya lalu lintas, ruang kelas, atau layanan umum), lalu petakan hak yang terganggu, kewajiban yang diabaikan, dan solusi berbasis amanah serta 'adl.",
  },

  // =========================================================================
  // BAB 3 — Perlindungan dan Penegakan Hukum yang Berkeadilan
  // =========================================================================
  {
    id: 'ba-pkn-xii-ganjil-bab3',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · PKn Kelas XII (Ganjil)',
    title: 'Perlindungan dan Penegakan Hukum yang Berkeadilan',
    bookField: 'Bab 3',
    bookGrade: 'XII',
    bookTheme: "Bab 3 · Negara Hukum, Al-'Adl & Mashlahah 'Ammah",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Hakikat Indonesia sebagai negara hukum, peran aparat penegak hukum, prinsip keadilan Islam (al-'adl) tanpa pandang bulu, serta kepatuhan pada ulil amri demi mashlahah 'ammah.",
    coverKey: 'pkn_xii_ganjil_bab3',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas XII',
    learningObjectives: [
      "Menjelaskan hakikat perlindungan dan penegakan hukum di Indonesia sebagai negara hukum.",
      "Mengidentifikasi peran utama lembaga penegak hukum (Kepolisian, Kejaksaan, Hakim/Pengadilan, Advokat, KPK).",
      "Menganalisis prinsip keadilan (al-'adl) dalam Islam yang menolak pilih kasih berdasarkan status atau kekayaan.",
      "Menunjukkan kepatuhan hukum yang bertanggung jawab kepada ulil amri demi kemaslahatan umum (mashlahah 'ammah).",
    ],
    summary:
      "Hukum yang adil adalah payung yang melindungi semua warga negara—baik yang kuat maupun yang lemah! Dalam konsep negara hukum Indonesia maupun ajaran Islam tentang al-'adl, hukum tidak boleh tajam ke bawah namun tumpul ke atas. Dengan aparat yang berintegritas serta warga yang taat aturan demi mashlahah 'ammah, keadilan benar-benar hadir di tengah bangsa.",
    sections: [
      {
        heading: "1. Indonesia sebagai Negara Hukum & Lembaga Penegaknya",
        body:
          "Pasal 1 ayat (3) UUD NRI Tahun 1945 menegaskan bahwa Negara Indonesia adalah negara hukum. Perlindungan dan penegakan hukum dijalankan melalui sinergi aparat penegak hukum:\n• Kepolisian (Polri): Memelihara keamanan, ketertiban, dan melakukan penyelidikan/penyidikan.\n• Kejaksaan: Melakukan penuntutan perkara pidana dan mewakili kepentingan hukum negara.\n• Kehakiman (Pengadilan): Memeriksa dan memutus perkara secara merdeka dan adil.\n• Advokat: Mendampingi serta membela hak hukum warga negara.\n• KPK: Lembaga independen pencegahan dan pemberantasan tindak pidana korupsi.",
        highlights: [
          "Pasal 1 ayat (3): Negara Indonesia Adalah Negara Hukum",
          "Sinergi Polri, Kejaksaan, Hakim, Advokat & KPK",
          "Kesadaran Masyarakat Menentukan Keberhasilan Hukum",
        ],
        imageCaption: "Pilar-pilar keadilan berdiri kokoh ketika aparat jujur dan masyarakat taat hukum",
      },
      {
        heading: "2. Perspektif Islam: Menegakkan Keadilan (Al-'Adl)",
        body:
          "Menegakkan keadilan ('adl) adalah perintah utama dalam ajaran Islam (Q.S. Al-Ma'idah/5: 8) yang wajib dijalankan tanpa memandang status sosial, kekayaan, kekuasaan, maupun golongan. Rasulullah saw. bahkan menegaskan bahwa kejayaan suatu bangsa akan runtuh apabila hukum hanya menghukum rakyat kecil namun membebaskan kalangan terpandang.",
        highlights: [
          "Al-'Adl: Berlaku Adil Tanpa Pandang Status Sosial",
          "Menolak Hukum Tebang Pilih & Suap-Menyuap",
          "Integritas Hakim & Aparat sebagai Kunci Kemuliaan",
        ],
        imageCaption: "Keadilan sejati memperlakukan setiap warga secara bermartabat dan setara",
      },
      {
        heading: "3. Kepatuhan pada Hukum (Ulil Amri) & Mashlahah 'Ammah",
        body:
          "Kepatuhan warga negara terhadap hukum negara yang sah (ulil amri)—selama tidak bertentangan dengan nilai ketuhanan dan syariat—merupakan bagian dari ketaatan yang melahirkan mashlahah 'ammah (kemaslahatan umum), rasa aman, dan keberkahan hidup bermasyarakat.\n\nBagi pelajar, budaya taat hukum dimulai dari hal konkret: anti-korupsi/anti-suap, tertib berlalu lintas, tidak melakukan kekerasan/tawuran, dan menolak main hakim sendiri.",
        highlights: [
          "Taat Aturan Sah Demi Ketertiban & Keselamatan",
          "Tolak Suap, Pungli & Main Hakim Sendiri",
          "Berani Melaporkan Pelanggaran lewat Jalur Resmi",
        ],
        imageCaption: "Kepatuhan sukarela warga negara menciptakan masyarakat yang tenteram dan sejahtera",
      },
    ],
    artCards: [
      {
        badge: "Sistem",
        title: "Penegak Hukum",
        detail: "Polri, Kejaksaan, Pengadilan, Advokat, dan KPK bersinergi menjaga keadilan.",
      },
      {
        badge: "Prinsip Islam",
        title: "Al-'Adl Tanpa Tebang Pilih",
        detail: "Menegakkan hukum secara objektif tanpa memandang harta, jabatan, atau golongan.",
      },
      {
        badge: "Komitmen",
        title: "Ulil Amri & Mashlahah",
        detail: "Taat pada hukum yang adil demi keamanan dan kemaslahatan umum seluruh rakyat.",
      },
    ],
    keyConcepts: [
      { term: "Perlindungan Hukum", definition: "Jaminan negara agar hak setiap warga terlindungi dan dipulihkan bila terjadi pelanggaran." },
      { term: "Penegakan Hukum", definition: "Upaya nyata menjalankan aturan hukum secara tegas, adil, dan tidak memihak." },
      { term: "Al-'Adl", definition: "Keadilan objektif yang tidak dipengaruhi rasa suka, benci, status sosial, atau kekayaan." },
      { term: "Independensi Hakim", definition: "Kebebasan hakim memutus perkara sesuai hukum dan hati nurani tanpa tekanan pihak mana pun." },
      { term: "Gratifikasi / Suap", definition: "Pemberian tidak sah untuk memengaruhi keputusan hukum atau kebijakan publik." },
      { term: "Mashlahah 'Ammah", definition: "Kebaikan, keamanan, dan kesejahteraan bersama yang menjadi tujuan penegakan hukum." },
    ],
    workedExample:
      "Menolak Budaya Main Hakim Sendiri:\n• Jika menemukan pencurian atau pelanggaran di lingkungan, langkah warga negara beradab adalah mengamankan situasi tanpa kekerasan lalu menyerahkan prosesnya kepada aparat berwenang sesuai hukum.",
    reflectionQuestions: [
      "Mengapa independensi peradilan sangat penting untuk menjaga kepercayaan rakyat?",
      "Apa bahaya praktik suap atau 'uang damai' ilegal bagi keadilan masyarakat?",
      "Kebiasaan kecil apa di sekolah yang melatih integritas dan budaya antikorupsi sejak muda?",
    ],
    practiceTask:
      "Buatlah infografik alur sederhana tentang peran 5 penegak hukum di Indonesia (Polri, Jaksa, Hakim, Advokat, KPK) disertai 1 pesan kunci Q.S. Al-Ma'idah/5: 8 tentang pentingnya keadilan.",
  },

  // =========================================================================
  // BAB 4 — Pengaruh Kemajuan Iptek dan Demokrasi di Era Digital
  // =========================================================================
  {
    id: 'ba-pkn-xii-ganjil-bab4',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · PKn Kelas XII (Ganjil)',
    title: 'Pengaruh Kemajuan Iptek dan Demokrasi di Era Digital',
    bookField: 'Bab 4',
    bookGrade: 'XII',
    bookTheme: "Bab 4 · Iptek, Demokrasi Digital, Syura & Tabayyun",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Dampak positif dan ancaman kemajuan Iptek bagi NKRI, penguatan demokrasi Pancasila (syura) di ruang siber, serta kewajiban tabayyun dalam menghadapi arus informasi digital.",
    coverKey: 'pkn_xii_ganjil_bab4',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas XII',
    learningObjectives: [
      "Menganalisis pengaruh positif dan negatif kemajuan Iptek terhadap kehidupan berbangsa dan bernegara.",
      "Mengidentifikasi ancaman persatuan di era digital seperti hoaks, ujaran kebencian, dan lunturnya budaya lokal.",
      "Menghubungkan prinsip musyawarah mufakat dalam demokrasi Pancasila dengan konsep syura dalam Islam.",
      "Menerapkan prinsip tabayyun (verifikasi informasi) dalam memanfaatkan media digital secara bijak.",
    ],
    summary:
      "Teknologi digital membuka pintu ilmu pengetahuan tanpa batas sekaligus mempermudah partisipasi demokrasi! Namun, di balik manfaat besarnya, ruang maya juga rawan hoaks, ujaran kebencian, dan lunturnya budaya lokal. Dengan menyatukan musyawarah (syura) yang santun dan kewajiban tabayyun, kamu siap mengendalikan teknologi—bukan dikendalikan olehnya!",
    sections: [
      {
        heading: "1. Peluang & Tantangan Kemajuan Iptek bagi Bangsa",
        body:
          "Kemajuan Iptek membawa banyak manfaat bagi pembangunan nasional:\n• Kemudahan akses pendidikan, layanan kesehatan, perbankan digital, dan informasi publik.\n• Peluang kewirausahaan kreatif anak muda hingga ke pasar global.\n• Transparansi pemerintahan dan partisipasi warga yang makin cepat.\n\nNamun, Iptek juga memunculkan ancaman terhadap persatuan bangsa: penyebaran berita bohong (hoaks), ujaran kebencian, penipuan siber, polarisasi opini, kecanduan gawai, serta lunturnya budaya lokal dan nilai gotong royong.",
        highlights: [
          "Positif: Akses Ilmu, Ekonomi Kreatif & Transparansi",
          "Tantangan: Hoaks, Ujaran Kebencian & Polarisasi",
          "Jaga Budaya Lokal di Tengah Arus Globalisasi",
        ],
        imageCaption: "Siswa berkolaborasi memanfaatkan teknologi untuk berdiskusi sehat dan memeriksa fakta",
      },
      {
        heading: "2. Demokrasi Pancasila & Prinsip Syura",
        body:
          "Demokrasi Pancasila mengutamakan musyawarah untuk mufakat. Dalam Islam, hal ini selaras dengan prinsip syura: mengambil keputusan bersama melalui dialog jujur, saling mendengar, menghargai perbedaan pendapat secara santun, serta mengutamakan kemaslahatan umum di atas ambisi pribadi.\n\nDi media sosial, semangat syura terlihat saat kita berdiskusi menggunakan bahasa sopan, tidak memprovokasi, dan menghormati hak orang lain untuk menyampaikan pandangan secara wajar.",
        highlights: [
          "Syura: Dialog Santun & Menghargai Perbedaan",
          "Demokrasi Digital Bebas Ujaran Kebencian",
          "Utamakan Kebaikan Bersama di Atas Ego Kelompok",
        ],
        imageCaption: "Musyawarah dan etika digital mengubah ruang daring menjadi ladang gagasan konstruktif",
      },
      {
        heading: "3. Kewajiban Tabayyun Menghadapi Derasnya Informasi",
        body:
          "Di era algoritma cepat, pesan palsu sering kali menyebar lebih cepat daripada fakta. Pelajar muslim wajib menerapkan prinsip tabayyun (memeriksa kebenaran berita sebelum mempercayai maupun menyebarkannya) dengan empat uji saring:\n• Cek Siapa Sumbernya (apakah resmi/kredibel?).\n• Cek Konteks & Tanggal (apakah potongan lama yang dipelintir?).\n• Cek Bukti Pembanding (apakah dikonfirmasi media tepercaya?).\n• Cek Manfaatnya (apakah mempererat persatuan atau justru memicu perpecahan?).",
        highlights: [
          "4 Uji Tabayyun: Sumber · Tanggal · Bukti · Manfaat",
          "Hentikan Rantai Hoaks di Perangkat Sendiri",
          "Kendalikan Teknologi dengan Akhlak & Pancasila",
        ],
        imageCaption: "Sikap tabayyun menjadi tameng tangguh menjaga kerukunan bangsa di era digital",
      },
    ],
    artCards: [
      {
        badge: "Dampak Iptek",
        title: "Peluang vs Ancaman",
        detail: "Manfaatkan teknologi untuk kemajuan sekaligus waspadai hoaks dan pudarnya budaya lokal.",
      },
      {
        badge: "Demokrasi",
        title: "Prinsip Syura",
        detail: "Mengutamakan musyawarah santun, adil, dan menghargai perbedaan pendapat.",
      },
      {
        badge: "Literasi",
        title: "Wajib Tabayyun",
        detail: "Verifikasi kebenaran berita sebelum berbagi agar tidak memicu perpecahan.",
      },
    ],
    keyConcepts: [
      { term: "Iptek", definition: "Ilmu pengetahuan dan teknologi yang menjadi penggerak kemajuan pembangunan modern." },
      { term: "Syura", definition: "Prinsip musyawarah bersama yang santun dan adil dalam mengambil keputusan publik." },
      { term: "Tabayyun", definition: "Memeriksa dan memastikan kejelasan serta kebenaran informasi sebelum menyebarkannya." },
      { term: "Polarisasi Digital", definition: "Terbelahnya opini masyarakat menjadi dua kubu ekstrem akibat algoritma dan berita provokatif." },
      { term: "Kearifan Lokal", definition: "Nilai budaya dan tradisi baik daerah yang wajib dijaga di tengah arus globalisasi." },
      { term: "Etika Digital", definition: "Tata krama dan tanggung jawab moral saat berkomunikasi dan berkarya di ruang siber." },
    ],
    workedExample:
      "Sikap Bijak Menggunakan AI & Media Sosial bagi Siswa Kelas XII:\n• Memakai teknologi untuk meriset referensi belajar, membuat karya desain/presentasi kreatif, dan mempromosikan budaya daerah—namun tetap jujur mencantumkan sumber, menolak plagiarisme, dan selalu melakukan tabayyun.",
    reflectionQuestions: [
      "Mengapa sikap selektif berdasarkan Pancasila sangat penting saat menerima perkembangan Iptek dari luar negeri?",
      "Bagaimana prinsip tabayyun membantu meredam konflik akibat perbedaan pilihan politik di media sosial?",
      "Dampak positif teknologi apa yang paling ingin kamu kembangkan untuk membantu masyarakat daerahmu?",
    ],
    practiceTask:
      "Lakukan simulasi cek fakta terhadap 1 berita viral yang pernah kamu jumpai di media sosial. Catat klaim awalnya, langkah tabayyun yang kamu lakukan, bukti pembandingnya, dan simpulan akhir apakah berita tersebut fakta atau hoaks.",
  },
];
