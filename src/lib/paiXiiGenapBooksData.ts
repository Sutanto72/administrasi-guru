import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 5 Buku Bacaan Siswa Bergambar Resmi — Pendidikan Agama Islam Kelas XII Semester Genap
 * Mata Pelajaran: Pendidikan Agama Islam (PAI dan Budi Pekerti)
 * Kelas XII · Fase F · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 6: Cinta Tanah Air dan Moderasi Beragama
 * - Bab 7: Ilmu Kalam
 * - Bab 8: Sikap Inovatif dan Etika dalam Berorganisasi
 * - Bab 9: Ijtihad
 * - Bab 10: Peran Organisasi Islam di Indonesia
 */
export const PAI_KELAS_XII_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 6 — Cinta Tanah Air dan Moderasi Beragama
  // =========================================================================
  {
    id: 'ba-pai-xii-genap-bab6',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 6,
    chapterLabel: 'Bab 6 · PAI Kelas XII (Genap)',
    title: 'Cinta Tanah Air dan Moderasi Beragama',
    bookField: 'Bab 6',
    bookGrade: 'XII',
    bookTheme: "Bab 6 · Hubbul Wathan & Wasathiyah Beragama",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Genap — Analisis Q.S. Al-Qasas/28: 85 dan Q.S. Al-Baqarah/2: 143 tentang nasionalisme, cinta tanah air, serta sikap moderat (wasathiyah) dalam masyarakat majemuk.",
    coverKey: 'pai_xii_genap_bab6',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XII',
    learningObjectives: [
      "Membaca dan menganalisis kandungan Q.S. Al-Qasas/28: 85 serta Q.S. Al-Baqarah/2: 143 tentang cinta tanah air dan umat pertengahan.",
      "Menjelaskan keterkaitan harmonis antara keimanan Islam dan semangat kebangsaan (nasionalisme).",
      "Menguraikan prinsip moderasi beragama (wasathiyah) yang adil, seimbang, dan menjauhi sikap ekstrem.",
      "Menerapkan sikap rukun, toleran, dan berkontribusi positif dalam menjaga persatuan Indonesia.",
    ],
    summary:
      "Mencintai Indonesia tidak pernah bertentangan dengan mencintai agama—keduanya justru saling menguatkan! Melalui analisis Q.S. Al-Qasas/28: 85 dan Q.S. Al-Baqarah/2: 143, bab ini mengajakmu menjadi generasi muslim yang nasionalis, berjiwa moderat (wasathiyah), menghargai keberagaman, dan menjaga kedamaian Nusantara.",
    sections: [
      {
        heading: "1. Dalil Cinta Tanah Air & Umat Wasathiyah",
        body:
          "Dalam Q.S. Al-Qasas/28: 85, Allah Swt. menghibur Rasulullah saw. yang merasa rindu pada tanah kelahirannya, Makkah, ketika berhijrah ke Madinah. Ayat ini menjadi isyarat bahwa kerinduan dan kecintaan pada tanah air (hubbul wathan) adalah fitrah manusia yang diakui dan dimuliakan Islam.\n\nSementara itu, Q.S. Al-Baqarah/2: 143 menegaskan jati diri kaum muslimin sebagai \"ummatan wasathan\"—umat pertengahan yang adil, proporsional, seimbang antara urusan dunia dan akhirat, serta menjadi saksi kebaikan bagi seluruh umat manusia.",
        highlights: [
          "Al-Qasas/28: 85: Fitrah Cinta Tanah Air",
          "Al-Baqarah/2: 143: Jati Diri Ummatan Wasathan",
          "Harmoni Iman, Kebangsaan & Kemanusiaan",
        ],
        imageCaption: "Persatuan pelajar di tengah keindahan Nusantara mencerminkan harmoni iman dan kebangsaan",
      },
      {
        heading: "2. Nasionalisme dalam Perspektif Islam",
        body:
          "Para ulama Indonesia menegaskan bahwa menjaga tanah air adalah bagian dari tanggung jawab keagamaan. Di negeri yang damai, aman, dan berdaulat, umat Islam dapat beribadah dengan tenang, belajar dengan nyaman, serta membangun masyarakat yang sejahtera.\n\nWujud cinta tanah air pelajar meliputi menghormati bendera dan simbol negara, menaati aturan sekolah, melestarikan budaya serta lingkungan lokal, menjunjung tinggi persatuan di atas perbedaan suku atau daerah, dan belajar sungguh-sungguh demi masa depan bangsa.",
        highlights: [
          "Keamanan Tanah Air Menjaga Kelangsungan Ibadah",
          "Bangga Produk, Budaya & Kearifan Lokal",
          "Belajar Tekun Sebagai Wujud Bela Negara",
        ],
        imageCaption: "Menjaga kedamaian lingkungan sekitar adalah langkah nyata mencintai tanah air",
      },
      {
        heading: "3. Prinsip Moderasi Beragama (Wasathiyah)",
        body:
          "Moderasi beragama berarti cara pandang, sikap, dan praktik beragama yang menempuh jalan tengah—tidak berlebih-lebihan (ekstrem keras/ghuluw) dan tidak pula meremehkan ajaran agama (ekstrem longgar). Prinsip utamanya:\n• Tawassuth: Mengambil jalan tengah yang bijak.\n• Tawazun: Seimbang antara nalar dan wahyu, dunia dan akhirat, hak dan kewajiban.\n• I'tidal: Bersikap lurus, adil, dan objektif.\n• Tasamuh: Toleran menghargai perbedaan keyakinan tanpa mencampuradukkan akidah.",
        highlights: [
          "Tawassuth (Moderat) · Tawazun (Seimbang)",
          "I'tidal (Adil) · Tasamuh (Toleran)",
          "Menolak Sikap Ekstrem & Ujaran Kebencian",
        ],
        imageCaption: "Jalan tengah wasathiyah menjaga keberagaman tetap rukun dan saling menghormati",
      },
      {
        heading: "4. Merawat Persatuan di Era Digital",
        body:
          "Tantangan kebangsaan saat ini banyak hadir di ruang digital berupa hoaks, polarisasi, dan ujaran kebencian yang memicu perpecahan. Pelajar muslim yang moderat selalu memeriksa fakta sebelum menyebarkan pesan, menjaga bahasa santun di kolom komentar, serta aktif mempromosikan narasi damai dan kebersamaan.",
        highlights: [
          "Saring Narasi Provokatif di Media Sosial",
          "Gunakan Bahasa Santun & Mempersatukan",
          "Jadi Duta Damai di Sekolah & Komunitas",
        ],
        imageCaption: "Sikap bijak di dunia nyata dan digital memperkuat persatuan bangsa Indonesia",
      },
    ],
    artCards: [
      {
        badge: "Dalil",
        title: "Hubbul Wathan",
        detail: "Q.S. Al-Qasas/28: 85 mengakui cinta tanah air sebagai fitrah mulia manusia.",
      },
      {
        badge: "Prinsip",
        title: "Ummatan Wasathan",
        detail: "Q.S. Al-Baqarah/2: 143 menyeru sikap tengah yang adil, seimbang, dan bijaksana.",
      },
      {
        badge: "4 Nilai",
        title: "Pilar Moderasi",
        detail: "Tawassuth, tawazun, i'tidal, dan tasamuh menjaga harmoni Indonesia yang majemuk.",
      },
    ],
    keyConcepts: [
      { term: "Wasathiyah", definition: "Sikap pertengahan yang adil, seimbang, dan tidak ekstrem dalam memahami maupun mengamalkan agama." },
      { term: "Hubbul Wathan", definition: "Rasa cinta dan kepedulian tulus untuk menjaga keamanan, keutuhan, dan kemajuan tanah air." },
      { term: "Tawassuth", definition: "Mengambil jalan tengah yang bijaksana dengan menghindari sikap berlebihan maupun meremehkan." },
      { term: "Tawazun", definition: "Keseimbangan harmonis antara kehidupan spiritual dan sosial, dunia dan akhirat." },
      { term: "I'tidal", definition: "Bersikap lurus, objektif, proporsional, dan adil kepada siapa pun." },
      { term: "Tasamuh", definition: "Sikap lapang dada dan saling menghormati dalam perbedaan tanpa mengorbankan prinsip keyakinan." },
    ],
    workedExample:
      "Penerapan Moderasi Beragama di Lingkungan Sekolah:\n• Saat teman berbeda agama merayakan hari besarnya, tetap menjaga sikap ramah, menghormati waktu ibadahnya, dan menjaga keamanan bersama.\n• Saat berdiskusi tentang isu kebangsaan di grup kelas, menyampaikan pendapat secara santun dan menolak pesan provokatif.",
    reflectionQuestions: [
      "Mengapa cinta tanah air dan pengamalan ajaran Islam dapat berjalan beriringan dengan harmonis?",
      "Apa ciri paling mudah dikenali dari sikap ekstrem yang harus dihindari oleh generasi muda?",
      "Aksi nyata apa yang dapat kamu lakukan agar lingkungan kelasmu menjadi ruang yang inklusif dan rukun?",
    ],
    practiceTask:
      "Buatlah poster digital atau sketsa kampanye bertema \"Islami dan Nasionalis: Damai di Tengah Keberagaman\" yang memuat satu pesan Q.S. Al-Baqarah/2: 143 dan empat kata kunci moderasi (tawassuth, tawazun, i'tidal, tasamuh).",
  },

  // =========================================================================
  // BAB 7 — Ilmu Kalam
  // =========================================================================
  {
    id: 'ba-pai-xii-genap-bab7',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 7,
    chapterLabel: 'Bab 7 · PAI Kelas XII (Genap)',
    title: 'Ilmu Kalam',
    bookField: 'Bab 7',
    bookGrade: 'XII',
    bookTheme: "Bab 7 · Teologi Islam, Dalil Naqli & Aqli",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Genap — Pengertian dasar ilmu kalam (tauhid/teologi Islam) yang logis dan rasional, ruang lingkup, sumber kajian, tujuan, serta manfaatnya dalam menjaga akidah.",
    coverKey: 'pai_xii_genap_bab7',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XII',
    learningObjectives: [
      "Menjelaskan pengertian dasar ilmu kalam beserta sebutannya (ilmu tauhid, ushuluddin, 'aqaid).",
      "Menguraikan ruang lingkup pembahasan ilmu kalam (Ilahiyat, Nubuwat, Ruhaniyat, dan Sam'iyat).",
      "Mengidentifikasi sumber kajian ilmu kalam dari dalil naqli (Al-Qur'an dan hadis) serta dalil aqli (logika rasional).",
      "Menganalisis tujuan dan manfaat mempelajari ilmu kalam untuk membentengi akidah dari keraguan modern.",
    ],
    summary:
      "Apakah keimanan dalam Islam menolak penggunaan akal sehat? Sama sekali tidak! Justru melalui Ilmu Kalam—ilmu tauhid atau teologi Islam—umat Islam diajak memahami, mengokohkan, dan menjelaskan keyakinan agama secara logis, runtut, dan rasional agar akidah tetap kokoh di tengah derasnya arus pemikiran zaman.",
    sections: [
      {
        heading: "1. Pengertian & Nama Lain Ilmu Kalam",
        body:
          "Secara bahasa, kalam berarti \"pembicaraan\" atau \"argumen\". Secara istilah, ilmu kalam adalah disiplin ilmu yang membahas akidah atau keyakinan dasar Islam menggunakan dalil-dalil rasional (logis) yang berpijak pada Al-Qur'an dan hadis untuk menetapkan kebenaran serta menolak kesalahpahaman.\n\nIlmu ini juga dikenal dengan beberapa nama sesuai fokus pembahasannya: Ilmu Tauhid (mengesakan Allah), Ilmu Ushuluddin (pokok-pokok agama), Ilmu 'Aqaid (ikatan keyakinan), dan Teologi Islam.",
        highlights: [
          "Ilmu Akidah Berbasis Dalil Wahyu & Logika",
          "Nama Lain: Ilmu Tauhid, Ushuluddin & 'Aqaid",
          "Bukan Sekadar Hafalan, Melainkan Pemahaman Kokoh",
        ],
        imageCaption: "Perpaduan wahyu Al-Qur'an dan argumen rasional memperkokoh pondasi keimanan",
      },
      {
        heading: "2. Ruang Lingkup Pembahasan Ilmu Kalam",
        body:
          "Ruang lingkup utama ilmu kalam terbagi menjadi empat bidang besar:\n• Ilahiyat: Pembahasan tentang Allah Swt.—wujud-Nya, keesaan-Nya, sifat wajib, mustahil, dan jaiz bagi-Nya.\n• Nubuwat: Pembahasan tentang nabi dan rasul, mukjizat, kitab suci, serta wahyu Allah.\n• Ruhaniyat: Pembahasan tentang alam gaib seperti malaikat, jin, dan roh.\n• Sam'iyat: Hal-hal yang hanya diketahui lewat informasi wahyu, seperti hari kiamat, alam barzakh, hisab, surga, dan neraka.",
        highlights: [
          "Ilahiyat (Ketuhanan) · Nubuwat (Kenabian)",
          "Ruhaniyat (Alam Gaib) · Sam'iyat (Hari Akhir)",
          "Menjangkau Dimensi Nyata Hingga Gaib",
        ],
        imageCaption: "Empat pilar ruang lingkup ilmu kalam memetakan seluruh keyakinan dasar Islam",
      },
      {
        heading: "3. Sumber Kajian & Sejarah Singkat",
        body:
          "Kajian ilmu kalam bertumpu pada dua sumber yang saling melengkapi:\n• Dalil Naqli: Ayat-ayat Al-Qur'an dan hadis sahih sebagai sumber kebenaran tertinggi.\n• Dalil Aqli: Penalaran logis, bukti keteraturan alam semesta, dan argumentasi rasional untuk menguatkan serta menjelaskan wahyu.\n\nSecara historis, ilmu kalam berkembang pesat sejak masa klasik ketika umat Islam berinteraksi dengan beragam budaya dan filsafat. Lahirlah aliran-aliran pemikiran besar seperti Asy'ariyah, Maturidiyah, dan lainnya—namun yang terpenting bagi kita adalah menjaga persatuan akidah Ahlussunnah wal Jamaah dengan sikap bijak dan lapang dada.",
        highlights: [
          "Dalil Naqli (Al-Qur'an & Hadis) sebagai Rujukan Utama",
          "Dalil Aqli (Akal Sehat & Logika) sebagai Penguat",
          "Menumbuhkan Sikap Dewasa Menyikapi Perbedaan",
        ],
        imageCaption: "Keselarasan naqli dan aqli menjaga iman tetap rasional sekaligus tunduk pada wahyu",
      },
      {
        heading: "4. Tujuan & Manfaat Mempelajari Ilmu Kalam",
        body:
          "Di era informasi terbuka saat ini, pelajar kerap menjumpai pertanyaan kritis atau pemikiran yang meragukan iman. Ilmu kalam memberi manfaat nyata:\n• Mengokohkan keyakinan dari taklid buta menuju iman yang berilmu.\n• Memberikan argumen yang tenang, logis, dan santun saat berdialog tentang Islam.\n• Membentengi diri dari paham menyimpang, ekstrem, maupun ateisme.\n• Melatih pikiran sistematis, adil, dan rendah hati mengakui keterbatasan akal manusia di hadapan kebesaran Allah.",
        highlights: [
          "Mengubah Iman Taklid Menjadi Iman Berilmu",
          "Membentengi Akidah di Era Informasi Global",
          "Melatih Dialog Santun & Berpikir Sistematis",
        ],
        imageCaption: "Akidah yang berilmu melahirkan ketenangan batin dan sikap rendah hati",
      },
    ],
    artCards: [
      {
        badge: "Definisi",
        title: "Ilmu Tauhid Rasional",
        detail: "Mempelajari dasar keyakinan Islam melalui sinergi wahyu (naqli) dan logika (aqli).",
      },
      {
        badge: "4 Bidang",
        title: "Ruang Lingkup",
        detail: "Ilahiyat (ketuhanan), Nubuwat (kenabian), Ruhaniyat (gaib), dan Sam'iyat (akhirat).",
      },
      {
        badge: "Manfaat",
        title: "Benteng Akidah",
        detail: "Menguatkan iman, melatih nalar kritis, dan menjawab keraguan secara santun.",
      },
    ],
    keyConcepts: [
      { term: "Ilmu Kalam", definition: "Disiplin ilmu yang membahas akidah Islam menggunakan dalil wahyu dan argumentasi rasional." },
      { term: "Dalil Naqli", definition: "Bukti atau dasar hukum yang bersumber langsung dari Al-Qur'an dan hadis Nabi Muhammad saw." },
      { term: "Dalil Aqli", definition: "Argumentasi logis yang dihasilkan oleh akal sehat untuk menjelaskan dan menguatkan wahyu." },
      { term: "Ilahiyat", definition: "Cabang kajian ilmu kalam mengenai keberadaan, keesaan, dan sifat-sifat Allah Swt." },
      { term: "Nubuwat", definition: "Pembahasan mengenai hakikat kenabian, kerasulan, kitab suci, dan mukjizat." },
      { term: "Sam'iyat", definition: "Perkara gaib yang hanya diketahui melalui kabar wahyu, seperti hari akhir dan alam barzakh." },
    ],
    workedExample:
      "Contoh Argumen Sederhana Ilmu Kalam tentang Wujud Sang Pencipta:\n• Dalil Aqli: Sebuah buku yang rapi dan bermakna tidak mungkin tersusun sendiri dari tumpahan tinta secara acak; pasti ada penulisnya. Maka alam semesta yang jauh lebih teratur (orbit planet, sel tubuh, siklus air) mustahil terjadi tanpa Pencipta Yang Mahabijaksana.\n• Dalil Naqli: Al-Qur'an menegaskan keteraturan tersebut sebagai tanda kekuasaan Allah (Q.S. Ali 'Imran/3: 190).",
    reflectionQuestions: [
      "Mengapa akal sehat sangat dibutuhkan dalam mempelajari akidah, namun tetap memiliki keterbatasan?",
      "Bagaimana perbedaan cara berdialog seseorang yang memahami ilmu kalam dibanding orang yang hanya taklid?",
      "Dari keempat ruang lingkup ilmu kalam, bagian mana yang paling ingin kamu perdalam?",
    ],
    practiceTask:
      "Susunlah tabel 4 kolom yang menjelaskan ruang lingkup ilmu kalam (Ilahiyat, Nubuwat, Ruhaniyat, Sam'iyat), lengkap dengan definisi singkat dan masing-masing 2 contoh bahasannya.",
  },

  // =========================================================================
  // BAB 8 — Sikap Inovatif dan Etika dalam Berorganisasi
  // =========================================================================
  {
    id: 'ba-pai-xii-genap-bab8',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 8,
    chapterLabel: 'Bab 8 · PAI Kelas XII (Genap)',
    title: 'Sikap Inovatif dan Etika dalam Berorganisasi',
    bookField: 'Bab 8',
    bookGrade: 'XII',
    bookTheme: "Bab 8 · Etos Kerja, Kreativitas & Amanah Tim",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Genap — Etos kerja profesional, budaya kerja keras, kreativitas, serta etika berorganisasi berdasarkan Q.S. At-Taubah/9: 105 dan Q.S. Al-Qasas/28: 77.",
    coverKey: 'pai_xii_genap_bab8',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XII',
    learningObjectives: [
      "Menelaah kandungan Q.S. At-Taubah/9: 105 dan Q.S. Al-Qasas/28: 77 tentang etos kerja profesional dan keseimbangan hidup.",
      "Menjelaskan ciri sikap inovatif, kreatif, dan budaya kerja keras dalam pandangan Islam.",
      "Menguraikan prinsip etika berorganisasi: musyawarah, amanah, transparansi, disiplin, dan saling menghargai.",
      "Merancang langkah kolaborasi kreatif dalam organisasi sekolah atau proyek kelompok.",
    ],
    summary:
      "Menjadi muslim yang saleh juga berarti menjadi pribadi yang produktif, kreatif, dan dapat diandalkan dalam tim! Melalui kajian Q.S. At-Taubah/9: 105 dan Q.S. Al-Qasas/28: 77, bab ini mengajakmu mengasah etos kerja profesional, berani berinovasi dengan solusi baru, serta menjunjung tinggi etika saat memimpin maupun bekerja sama dalam organisasi.",
    sections: [
      {
        heading: "1. Tadabbur Q.S. At-Taubah/9: 105 & Q.S. Al-Qasas/28: 77",
        body:
          "Allah Swt. berfirman dalam Q.S. At-Taubah/9: 105: \"Bekerjalah kamu, maka Allah akan melihat pekerjaanmu, begitu juga Rasul-Nya dan orang-orang mukmin.\" Ayat ini menanamkan etos kerja unggul (itqan): setiap karya yang kita hasilkan harus bermutu, jujur, dan memberi nilai nyata.\n\nSementara itu, Q.S. Al-Qasas/28: 77 mengingatkan keseimbangan: carilah kebahagiaan negeri akhirat, namun jangan lupakan bagianmu di dunia; berbuat baiklah sebagaimana Allah berbuat baik kepadamu, dan jangan membuat kerusakan di muka bumi.",
        highlights: [
          "At-Taubah/9: 105: Bekerja Bermutu & Bertanggung Jawab",
          "Al-Qasas/28: 77: Seimbang Dunia-Akhirat & Anti-Perusakan",
          "Kerja Keras Bagian dari Ibadah Sosial",
        ],
        imageCaption: "Kolaborasi siswa yang kreatif dan jujur mencerminkan etos kerja islami",
      },
      {
        heading: "2. Menumbuhkan Sikap Inovatif & Kreatif",
        body:
          "Sikap inovatif bukan berarti asal berbeda, melainkan keberanian menghadirkan gagasan, cara kerja, atau karya baru yang lebih baik, efisien, dan bermanfaat bagi masyarakat. Ciri pribadi inovatif antara lain:\n• Peka pada masalah sekitar dan melihat peluang solusi.\n• Tidak takut gagal—setiap kendala dijadikan bahan evaluasi.\n• Terbuka berkolaborasi lintas bidang dan terus belajar hal baru.\n• Memegang teguh nilai halal serta keberlanjutan lingkungan.",
        highlights: [
          "Peka Masalah & Orientasi Solusi Nyata",
          "Tangguh Mengevaluasi Kegagalan",
          "Kreatif dalam Bingkai Nilai Halal & Manfaat",
        ],
        imageCaption: "Inovasi lahir dari rasa ingin tahu, keberanian mencoba, dan kepedulian sosial",
      },
      {
        heading: "3. Etika Islam dalam Berorganisasi",
        body:
          "Organisasi—mulai dari OSIS, Rohis, Pramuka, hingga kepanitiaan kelas—adalah laboratorium kepemimpinan masa depan. Lima etika utama yang wajib dijaga:\n• Musyawarah (Syura): Mengambil keputusan secara adil dengan mendengarkan semua suara.\n• Amanah & Transparansi: Menjalankan peran sesuai tugas dan terbuka dalam laporan keuangan maupun kegiatan.\n• Disiplin & Komitmen: Menghargai waktu serta kesepakatan bersama.\n• Ukhuwah & Saling Menghargai: Mengutamakan tujuan tim di atas ego pribadi.\n• Kepemimpinan Melayani: Pemimpin hadir untuk mengayomi dan memudahkan kerja tim, bukan memerintah semena-mena.",
        highlights: [
          "Musyawarah (Syura) & Saling Menghargai",
          "Amanah, Transparan & Disiplin Waktu",
          "Pemimpin Hadir untuk Melayani Tim",
        ],
        imageCaption: "Organisasi yang beretika tumbuh kuat karena kepercayaan dan kebersamaan",
      },
      {
        heading: "4. Menjadi Penggerak Produktif Menuju Masa Depan",
        body:
          "Sebagai siswa kelas XII yang sebentar lagi melangkah ke dunia kuliah atau kerja, biasakan membangun portofolio karya nyata, menepati tenggat waktu, menjaga komunikasi sopan, dan berani mengusulkan ide positif secara terukur. Etos kerja islami akan menjadikanmu pribadi yang dipercaya di mana pun berada.",
        highlights: [
          "Bangun Reputasi Disiplin & Tepat Janji",
          "Komunikasi Sopan, Jelas & Terbuka",
          "Siap Memimpin & Siap Dipimpin dengan Lapang Dada",
        ],
        imageCaption: "Kebiasaan kecil berorganisasi di sekolah menjadi bekal berharga untuk dunia kerja",
      },
    ],
    artCards: [
      {
        badge: "Etos Kerja",
        title: "Itqan (Profesional)",
        detail: "Q.S. At-Taubah/9: 105 mendorong setiap karya dikerjakan secara tuntas, rapi, dan bermutu.",
      },
      {
        badge: "Inovasi",
        title: "Kreatif & Solutif",
        detail: "Berani menciptakan gagasan baru yang halal, bermanfaat, dan ramah lingkungan.",
      },
      {
        badge: "Organisasi",
        title: "Syura & Amanah",
        detail: "Musyawarah, transparan, disiplin, serta mendahulukan kepentingan bersama.",
      },
    ],
    keyConcepts: [
      { term: "Itqan", definition: "Menyelesaikan pekerjaan atau tugas dengan sungguh-sungguh, teliti, profesional, dan sebaik mungkin." },
      { term: "Inovatif", definition: "Kemampuan menghadirkan ide, metode, atau karya baru yang lebih baik dan memberi manfaat nyata." },
      { term: "Syura (Musyawarah)", definition: "Proses berdiskusi bersama untuk mencari keputusan terbaik dan paling adil bagi organisasi." },
      { term: "Transparansi", definition: "Keterbukaan dalam pengelolaan tugas, informasi, dan keuangan agar kepercayaan tim terjaga." },
      { term: "Etos Kerja", definition: "Semangat, sikap batin, dan disiplin tinggi dalam menghasilkan karya terbaik sebagai bentuk ibadah." },
      { term: "Amanah", definition: "Tanggung jawab penuh dalam menjalankan mandat atau jabatan yang dipercayakan." },
    ],
    workedExample:
      "Etika Mengelola Proyek Bakti Sosial Kelas:\n• Perencanaan (Syura): Semua siswa mengusulkan ide dan menyepakati jadwal serta anggaran.\n• Pelaksanaan (Itqan & Inovatif): Divisi publikasi membuat poster digital ramah lingkungan dan mengemas paket bantuan rapi.\n• Pertanggungjawaban (Transparan): Bendahara menempelkan laporan pemasukan, nota belanja, dan sisa saldo secara terbuka.",
    reflectionQuestions: [
      "Mengapa sikap profesional (itqan) dianggap sebagai cerminan keimanan seorang muslim?",
      "Kendala etika apa yang paling sering muncul dalam kerja kelompok siswa, dan bagaimana solusinya menurut Islam?",
      "Satu inovasi sederhana apa yang dapat memperbaiki kegiatan di kelas atau organisasi sekolahmu?",
    ],
    practiceTask:
      "Rancanglah proposal singkat (1 halaman) ide kegiatan inovatif untuk OSIS/Rohis/kelasmu. Cantumkan: nama kegiatan, tujuan, pembagian tugas tim, prinsip etika organisasi yang diterapkan, serta ukuran keberhasilan kegiatannya.",
  },

  // =========================================================================
  // BAB 9 — Ijtihad
  // =========================================================================
  {
    id: 'ba-pai-xii-genap-bab9',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 9,
    chapterLabel: 'Bab 9 · PAI Kelas XII (Genap)',
    title: 'Ijtihad',
    bookField: 'Bab 9',
    bookGrade: 'XII',
    bookTheme: "Bab 9 · Dinamika Hukum Islam & Zaman Modern",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Genap — Konsep ijtihad dalam menetapkan hukum persoalan kontemporer, urgensi ijtihad, syarat mujtahid, masalah ijtihadiyah, serta bentuk-bentuk ijtihad.",
    coverKey: 'pai_xii_genap_bab9',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XII',
    learningObjectives: [
      "Menjelaskan pengertian ijtihad dan posisinya sebagai sumber hukum Islam ketiga setelah Al-Qur'an dan hadis.",
      "Menganalisis urgensi ijtihad dalam menjawab persoalan kontemporer yang terus berkembang.",
      "Mengidentifikasi syarat-syarat seorang mujtahid serta batasan masalah ijtihadiyah.",
      "Membedakan bentuk-bentuk utama ijtihad seperti ijma', qiyas, istihsan, maslahah mursalah, dan 'urf.",
    ],
    summary:
      "Zaman terus bergerak: lahir transaksi digital, rekayasa medis modern, hingga kecerdasan buatan yang belum ada pada masa lampau. Di sinilah Ijtihad menunjukkan keluasan dan kedinamisan ajaran Islam! Bab ini menjelaskan bagaimana para ulama mencurahkan segenap keilmuan untuk menetapkan hukum persoalan baru secara hati-hati, ilmiah, dan tetap setia pada nilai Al-Qur'an serta hadis.",
    sections: [
      {
        heading: "1. Pengertian & Dasar Hukum Ijtihad",
        body:
          "Secara bahasa, ijtihad berarti mencurahkan segenap tenaga dan kesungguhan. Secara istilah, ijtihad adalah upaya maksimal seorang ahli hukum Islam (mujtahid) untuk menggali dan menetapkan hukum syariat mengenai persoalan yang belum disebutkan secara tegas (sharih) dalam Al-Qur'an maupun hadis.\n\nDasarnya tampak dalam hadis Mu'adz bin Jabal r.a. ketika diutus ke Yaman: bila tidak menemukan rincian hukum secara langsung di dalam Al-Qur'an dan sunah, Mu'adz menjawab akan berijtihad dengan sungguh-sungguh—dan Rasulullah saw. memujinya.",
        highlights: [
          "Sumber Hukum Ketiga Setelah Al-Qur'an & Hadis",
          "Menggali Hukum Persoalan Baru Secara Ilmiah",
          "Hadis Mu'adz bin Jabal: Semangat Ijtihad",
        ],
        imageCaption: "Ijtihad menjaga ajaran Islam tetap relevan di setiap zaman dan tempat",
      },
      {
        heading: "2. Urgensi & Masalah Ijtihadiyah",
        body:
          "Ayat dan hadis berjumlah terbatas, sedangkan persoalan kehidupan manusia terus bertambah tanpa batas. Karena itu, ijtihad amat mendesak untuk menjawab isu kontemporer seperti transaksi e-wallet/bank digital, donor organ, vaksinasi, hukum zakat profesi, maupun etika teknologi digital.\n\nNamun, tidak semua hal boleh diijtihadi. Masalah ijtihadiyah hanya mencakup persoalan yang dalilnya bersifat zhanni (multi-tafsir) atau belum ada ketetapan teknisnya. Hal-hal qath'i (pasti) seperti kewajiban salat lima waktu, jumlah rakaat, puasa Ramadan, serta larangan berbuat syirik tidak dapat diubah oleh ijtihad.",
        highlights: [
          "Menjawab Isu Digital, Medis & Ekonomi Modern",
          "Hanya pada Ranah Zhanni / Belum Diatur Teknis",
          "Perkara Qath'i (Pasti) Tidak Dapat Diubah",
        ],
        imageCaption: "Keluasan ijtihad berdiri kokoh di atas batasan syariat yang tegas dan amanah",
      },
      {
        heading: "3. Syarat Menjadi Seorang Mujtahid",
        body:
          "Ijtihad bukanlah menebak hukum sesuka hati, melainkan kerja ilmiah yang menuntut kompetensi tinggi. Syarat utama seorang mujtahid antara lain:\n• Menguasai Al-Qur'an (termasuk asbabun nuzul dan tafsir hukum) serta hadis-hadis hukum beserta kualitas sanadnya.\n• Menguasai bahasa Arab secara mendalam agar tidak salah memahami teks wahyu.\n• Menguasai ilmu ushul fiqih, kaidah fiqih, dan tujuan syariat (maqashid syariah).\n• Memahami realitas masyarakat modern serta memiliki integritas moral dan ketakwaan yang terjaga.",
        highlights: [
          "Menguasai Al-Qur'an, Hadis & Bahasa Arab",
          "Ahli Ushul Fiqih & Maqashid Syariah",
          "Memahami Realitas Zaman & Berakhlak Mulia",
        ],
        imageCaption: "Standar keilmuan tinggi mencegah penetapan hukum secara serampangan",
      },
      {
        heading: "4. Bentuk-Bentuk Utama Ijtihad",
        body:
          "Dalam kajian ushul fiqih, beberapa metode ijtihad yang paling dikenal meliputi:\n• Ijma': Kesepakatan para ulama mujtahid pada suatu masa atas suatu hukum.\n• Qiyas: Menyamakan hukum perkara baru dengan perkara yang sudah ada dalilnya karena kesamaan alasan hukum ('illat), misalnya menyamakan bahaya narkotika dengan khamar.\n• Istihsan: Beralih dari hukum umum kepada hukum khusus demi kemaslahatan yang lebih kuat.\n• Maslahah Mursalah: Menetapkan hukum berdasarkan kemaslahatan umum yang tidak bertentangan dengan syariat (contoh: pencatatan akta nikah).\n• 'Urf: Mengakomodasi tradisi baik masyarakat selama tidak menyalahi ajaran Islam.",
        highlights: [
          "Ijma' (Kesepakatan) · Qiyas (Analogi Hukum)",
          "Maslahah Mursalah (Kemaslahatan Umum)",
          "Istihsan & 'Urf (Tradisi Baik Masyarakat)",
        ],
        imageCaption: "Beragam metode ijtihad bekerja selaras menjaga keadilan dan kemaslahatan umat",
      },
    ],
    artCards: [
      {
        badge: "Konsep",
        title: "Sumber Hukum Ketiga",
        detail: "Mencurahkan keilmuan menetapkan hukum pada perkara baru yang belum tegas di nash.",
      },
      {
        badge: "Standar",
        title: "Syarat Mujtahid",
        detail: "Kuasai Al-Qur'an, hadis, bahasa Arab, ushul fiqih, maqashid syariah, dan realitas zaman.",
      },
      {
        badge: "Metode",
        title: "Ragam Ijtihad",
        detail: "Ijma', qiyas, istihsan, maslahah mursalah, dan 'urf demi kemaslahatan umat.",
      },
    ],
    keyConcepts: [
      { term: "Ijtihad", definition: "Upaya maksimal seorang mujtahid menggunakan akal dan ilmu syariat untuk menetapkan hukum perkara baru." },
      { term: "Mujtahid", definition: "Ulama ahli hukum Islam yang memenuhi syarat keilmuan dan integritas untuk melakukan ijtihad." },
      { term: "Ijma'", definition: "Kesepakatan seluruh ulama mujtahid dalam suatu masa mengenai hukum syariat tertentu." },
      { term: "Qiyas", definition: "Menganalogikan hukum masalah baru kepada masalah yang sudah ada dalilnya karena kesamaan 'illat." },
      { term: "Maslahah Mursalah", definition: "Penetapan hukum berdasarkan kepentingan dan kebaikan umum yang selaras dengan tujuan syariat." },
      { term: "Qath'i & Zhanni", definition: "Qath'i berarti dalil yang sudah pasti/tetap, sedangkan zhanni berarti masih terbuka pada penafsiran." },
    ],
    workedExample:
      "Contoh Penerapan Qiyas & Maslahah Mursalah:\n• Qiyas: Narkotika tidak disebut namanya secara langsung di Al-Qur'an, tetapi hukumnya haram karena diqiyaskan dengan khamar—keduanya sama-sama memiliki 'illat memabukkan serta merusak akal.\n• Maslahah Mursalah: Kewajiban pencatatan pernikahan resmi di KUA untuk melindungi hak istri, anak, dan kepastian hukum keluarga.",
    reflectionQuestions: [
      "Mengapa Islam tetap membutuhkan ijtihad padahal Al-Qur'an dan hadis sudah sempurna sebagai pedoman hidup?",
      "Apa risiko yang terjadi apabila orang yang belum berilmu berani berfatwa tanpa memenuhi syarat mujtahid?",
      "Bagaimana sikap bijak kita saat menemui perbedaan hasil ijtihad para ulama (seperti perbedaan metode penentuan awal Ramadan)?",
    ],
    practiceTask:
      "Identifikasi 3 persoalan modern (misalnya transaksi paylater, penggunaan gambar AI, atau donor darah). Tuliskan pendapatmu apakah persoalan tersebut termasuk ranah ijtihadiyah serta bentuk metode ijtihad (qiyas/maslahah mursalah/ijma') yang relevan untuk mengkajinya.",
  },

  // =========================================================================
  // BAB 10 — Peran Organisasi Islam di Indonesia
  // =========================================================================
  {
    id: 'ba-pai-xii-genap-bab10',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 10,
    chapterLabel: 'Bab 10 · PAI Kelas XII (Genap)',
    title: 'Peran Organisasi Islam di Indonesia',
    bookField: 'Bab 10',
    bookGrade: 'XII',
    bookTheme: "Bab 10 · Ulama, Pesantren & Ormas Membangun Bangsa",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Genap — Sejarah perkembangan, strategi dakwah, serta kontribusi pondok pesantren, Nahdlatul Ulama, Muhammadiyah, Persis, dan Mathla'ul Anwar bagi kemerdekaan dan pembangunan Indonesia.",
    coverKey: 'pai_xii_genap_bab10',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XII',
    learningObjectives: [
      "Menjelaskan sejarah lahirnya organisasi Islam dan peran strategis pondok pesantren di Indonesia.",
      "Menguraikan profil serta kontribusi utama Nahdlatul Ulama (NU), Muhammadiyah, Persis, dan Mathla'ul Anwar.",
      "Menganalisis strategi dakwah damai dan kiprah ormas Islam dari masa perjuangan kemerdekaan hingga pembangunan modern.",
      "Menumbuhkan semangat persaudaraan (ukhuwah), toleransi, dan kepedulian sosial lintas organisasi.",
    ],
    summary:
      "Sejarah kemerdekaan dan kemajuan pendidikan di Indonesia tidak terlepas dari kiprah para ulama, pesantren, dan organisasi Islam! Dari madrasah dan sekolah modern, rumah sakit sosial, panti asuhan, hingga semangat membela kemerdekaan—bab ini mengajakmu menghargai jasa Nahdlatul Ulama, Muhammadiyah, Persis, Mathla'ul Anwar, dan ormas lainnya untuk terus merawat persatuan bangsa.",
    sections: [
      {
        heading: "1. Peran Strategis Ulama & Pondok Pesantren",
        body:
          "Jauh sebelum kemerdekaan, pondok pesantren telah menjadi pusat pendidikan karakter, penguasaan ilmu agama, sekaligus benteng kebangsaan di Nusantara. Para kiai dan santri tidak hanya mengajarkan kitab kuning dan akhlak, tetapi juga menanamkan kemandirian, kesederhanaan, dan keberanian melawan penjajahan.\n\nTradisi pesantren pula yang melahirkan tokoh-tokoh besar bangsa dan menjadi cikal bakal berdirinya berbagai organisasi Islam di Indonesia.",
        highlights: [
          "Pesantren Sebagai Pusat Ilmu & Karakter Bangsa",
          "Mengajarkan Kemandirian & Semangat Kebangsaan",
          "Fondasi Lahirnya Organisasi Islam Nusantara",
        ],
        imageCaption: "Perpaduan pesantren tradisional dan pendidikan modern terus mencerdaskan generasi bangsa",
      },
      {
        heading: "2. Kiprah Organisasi Islam Besar di Indonesia",
        body:
          "Beberapa organisasi Islam utama yang berjasa besar sejak masa pergerakan hingga kini antara lain:\n• Muhammadiyah (berdiri 1912 oleh K.H. Ahmad Dahlan di Yogyakarta): Fokus pada pembaruan pemikiran, pendidikan modern (sekolah/universitas), kesehatan (rumah sakit), dan amal usaha sosial.\n• Nahdlatul Ulama / NU (berdiri 1926 oleh K.H. Hasyim Asy'ari di Surabaya): Menguatkan tradisi keilmuan Ahlussunnah wal Jamaah, jaringan pesantren, dakwah kultural yang ramah lokal, serta Resolusi Jihad 1945.\n• Persatuan Islam / Persis (berdiri 1923 di Bandung): Aktif dalam dakwah pemurnian ajaran Al-Qur'an dan sunah, debat ilmiah, serta publikasi pendidikan.\n• Mathla'ul Anwar (berdiri 1916 di Pandeglang, Banten): Berperan luas mendirikan madrasah dan menyebarkan pendidikan Islam serta sosial di berbagai daerah.",
        highlights: [
          "Muhammadiyah (1912): Pendidikan, Kesehatan & Sosial",
          "NU (1926): Pesantren, Dakwah Kultural & Resolusi Jihad",
          "Persis (1923) & Mathla'ul Anwar (1916): Dakwah & Madrasah",
        ],
        imageCaption: "Keberagaman organisasi Islam menjadi kekayaan besar dalam memajukan Indonesia",
      },
      {
        heading: "3. Kontribusi pada Masa Kemerdekaan & Pembangunan",
        body:
          "Pada masa perjuangan, organisasi Islam bersatu merumuskan dasar negara, menyadarkan rakyat tentang hak merdeka, serta mempertahankan kedaulatan RI dari penjajah. Tokoh-tokohnya ikut memperjuangkan persatuan dalam semangat kebangsaan yang inklusif.\n\nPada era pembangunan modern, kiprah tersebut terus meluas: ribuan sekolah dan perguruan tinggi, layanan rumah sakit dan klinik rakyat, bantuan bencana alam, pemberdayaan ekonomi umat, hingga promosi Islam moderat di panggung dunia.",
        highlights: [
          "Berjuang Bersama Meraih & Mempertahankan Merdeka",
          "Membangun Sekolah, Kampus, Rumah Sakit & Panti",
          "Tanggap Bencana & Promosi Islam Moderat Global",
        ],
        imageCaption: "Semangat melayani sesama menyatukan langkah ormas Islam sepanjang sejarah",
      },
      {
        heading: "4. Merawat Ukhuwah & Semangat Kolaborasi",
        body:
          "Perbedaan pendekatan ibadah atau gaya dakwah antarorganisasi Islam adalah hal wajar dalam kekayaan khazanah keilmuan. Sebagai generasi muda, kita diajak untuk mengedepankan ukhuwah islamiyah (persaudaraan sesama muslim), ukhuwah wathaniyah (persaudaraan sebangsa), dan ukhuwah basyariyah (persaudaraan sesama manusia)—saling menghormati, bekerja sama dalam kebaikan, serta tidak mudah terpecah oleh fanatisme sempit.",
        highlights: [
          "Ukhuwah Islamiyah · Wathaniyah · Basyariyah",
          "Hormati Perbedaan Metode & Tradisi Dakwah",
          "Bersatu untuk Kebaikan & Kemajuan Indonesia",
        ],
        imageCaption: "Generasi muda meneruskan tradisi kebersamaan ulama dalam membangun masa depan",
      },
    ],
    artCards: [
      {
        badge: "Sejarah",
        title: "Pesantren & Ulama",
        detail: "Pusat ilmu, akhlak, dan benteng perjuangan kemerdekaan Indonesia.",
      },
      {
        badge: "4 Ormas",
        title: "Kiprah Nyata",
        detail: "Muhammadiyah, Nahdlatul Ulama, Persis, dan Mathla'ul Anwar di pendidikan serta sosial.",
      },
      {
        badge: "Persatuan",
        title: "Tiga Ukhuwah",
        detail: "Islamiyah, wathaniyah, dan basyariyah memperkuat kolaborasi kebangsaan.",
      },
    ],
    keyConcepts: [
      { term: "Nahdlatul Ulama (NU)", definition: "Organisasi Islam yang didirikan tahun 1926 di Surabaya oleh K.H. Hasyim Asy'ari, kuat di jaringan pesantren dan dakwah kultural." },
      { term: "Muhammadiyah", definition: "Organisasi Islam modernis yang didirikan tahun 1912 di Yogyakarta oleh K.H. Ahmad Dahlan, unggul di pendidikan dan kesehatan." },
      { term: "Persis", definition: "Persatuan Islam (1923) yang menekankan pemurnian akidah dan ibadah berdasarkan Al-Qur'an dan hadis." },
      { term: "Mathla'ul Anwar", definition: "Organisasi pendidikan dan dakwah Islam yang berdiri tahun 1916 di Pandeglang, Banten." },
      { term: "Resolusi Jihad", definition: "Seruan kebangsaan tahun 1945 oleh para ulama NU untuk mempertahankan kemerdekaan Indonesia dari penjajahan." },
      { term: "Ukhuwah Wathaniyah", definition: "Ikatan persaudaraan sesama warga negara Indonesia tanpa membedakan suku, adat, atau organisasi." },
    ],
    workedExample:
      "Meneladani Kolaborasi Lintas Organisasi:\n• Ketika terjadi bencana banjir atau gempa di suatu daerah, relawan dari berbagai organisasi Islam—bersama masyarakat lintas agama—bahu-membahu mendirikan dapur umum, layanan kesehatan, dan sekolah darurat.\n• Di sekolah, siswa dari latar belakang keluarga berbeda dapat bersatu dalam kegiatan Rohis, bakti sosial, dan peringatan hari besar Islam.",
    reflectionQuestions: [
      "Apa saja manfaat nyata organisasi Islam yang pernah kamu atau keluargamu rasakan di bidang pendidikan atau kesehatan?",
      "Mengapa perbedaan metode dakwah antarorganisasi seharusnya memperkaya, bukan memecah belah umat?",
      "Nilai keteladanan apa dari para ulama pendiri ormas Islam yang paling menginspirasimu?",
    ],
    practiceTask:
      "Buatlah lini masa ringkas tentang berdirinya 4 organisasi Islam di Indonesia (Muhammadiyah 1912, Mathla'ul Anwar 1916, Persis 1923, NU 1926), lengkap dengan tokoh pendiri, fokus utama, dan contoh kontribusinya yang masih terasa hingga hari ini.",
  },
];
