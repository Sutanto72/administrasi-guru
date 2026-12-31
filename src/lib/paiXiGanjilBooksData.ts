import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 5 Buku Bacaan Siswa Bergambar Resmi — Pendidikan Agama Islam Kelas XI Semester Ganjil
 * Mata Pelajaran: Pendidikan Agama Islam (PAI dan Budi Pekerti)
 * Kelas XI · Fase F · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Membiasakan Berpikir Kritis dan Semangat Mencintai Iptek
 * - Bab 2: Bukti Beriman (Cabang-Cabang Iman)
 * - Bab 3: Menghindari Perkelahian Pelajar, Minuman Keras, dan Narkoba
 * - Bab 4: Menyebarkan Islam secara Santun dan Damai
 * - Bab 5: Keteladanan Ulama Indonesia
 */
export const PAI_KELAS_XI_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Berpikir Kritis & Mencintai Iptek
  // =========================================================================
  {
    id: 'ba-pai-xi-ganjil-bab1',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · PAI Kelas XI (Ganjil)',
    title: 'Membiasakan Berpikir Kritis dan Semangat Mencintai Iptek',
    bookField: 'Bab 1',
    bookGrade: 'XI',
    bookTheme: 'Bab 1 · Ulil Albab, Berpikir Kritis & Iptek',
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XI Semester Ganjil — Tadabbur Q.S. Ali 'Imran/3: 190–191 dan Q.S. ar-Rahman/55: 33, ciri ulil albab yang berzikir sekaligus berpikir kritis objektif, serta penguasaan sains-teknologi sebagai ibadah.",
    coverKey: 'pai_xi_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XI',
    learningObjectives: [
      "Membaca, memahami tajwid dasar, terjemahan, dan kandungan Q.S. Ali 'Imran/3: 190–191 serta Q.S. ar-Rahman/55: 33.",
      'Menjelaskan hakikat ulil albab sebagai pribadi yang memadukan zikir (spiritualitas) dengan pikir (analisis kritis objektif).',
      'Menerapkan prinsip berpikir kritis dan verifikasi fakta agar terhindar dari berita bohong (hoaks) serta taklid buta.',
      'Menumbuhkan semangat menguasai ilmu pengetahuan dan teknologi (iptek) sebagai wujud ibadah dan amanah memakmurkan bumi.',
    ],
    summary:
      'Setiap pergantian siang dan malam, gemerlap bintang, hingga tumbuhnya benih kecil di tanah menyimpan tanda kebesaran Allah Swt. bagi orang yang mau berpikir! Melalui tadabbur Q.S. Ali ‘Imran/3: 190–191 dan Q.S. ar-Rahman/55: 33, bab ini mengajakmu menjadi generasi ulil albab: tajam bernalar, rendah hati berzikir, cerdas menyaring informasi, serta bersemangat menguasai iptek untuk kemaslahatan umat.',
    sections: [
      {
        heading: "1. Tadabbur Q.S. Ali 'Imran/3: 190–191 & Q.S. ar-Rahman/55: 33",
        body:
          "Allah Swt. menegaskan dalam Q.S. Ali ‘Imran/3: 190–191 bahwa penciptaan langit, bumi, serta silih bergantinya malam dan siang merupakan tanda kekuasaan-Nya bagi ulil albab (orang-orang yang berakal sehat). Mereka senantiasa mengingat Allah sambil berdiri, duduk, dan berbaring, seraya merenungi bahwa tiada satu pun ciptaan Allah yang sia-sia.\n\nSementara itu, Q.S. ar-Rahman/55: 33 menantang manusia untuk menembus penjuru langit dan bumi menggunakan sulthan—yakni kekuatan ilmu pengetahuan dan akal budi atas izin Allah Swt. (dalam membaca ayat ini, cermati kaidah tajwid seperti idgham, ghunnah, mad thabi’i, dan qalqalah).",
        highlights: [
          "Ali 'Imran 190–191: Tanda Alam bagi Ulil Albab",
          'Ar-Rahman 33: Menjelajah Alam dengan Ilmu (Sulthan)',
          'Hadis: Menuntut Ilmu Wajib bagi Setiap Muslim',
        ],
        imageCaption: 'Pengamatan langit dan alam semesta menguatkan iman sekaligus melahirkan penemuan sains',
      },
      {
        heading: '2. Hakikat & Ciri Pribadi Ulil Albab',
        body:
          'Ulil albab adalah manusia berakal jernih dan berhati bersih yang tidak memisahkan iman dari ilmu pengetahuan. Lima ciri utamanya:\n• Seimbang Zikir & Pikir: Aktif meneliti fakta dengan logika, namun tetap rendah hati mengingat Sang Pencipta.\n• Kritis & Objektif: Mampu membedakan fakta teruji dari dugaan atau berita bohong sebelum mempercayai maupun menyebarkannya.\n• Terbuka pada Kebenaran: Siap mendengarkan beragam gagasan lalu memilih yang paling tepat dan bermanfaat.\n• Solutif & Bertanggung Jawab: Memakai kecerdasan untuk menolong sesama, bukan membodohi atau menipu.',
        highlights: [
          'Zikir Menjaga Hati · Pikir Menajamkan Nalar',
          'Saring Sebelum Sharing untuk Hindari Hoaks',
          'Terbuka pada Bukti & Nasihat Baik',
        ],
        imageCaption: 'Generasi ulil albab memadukan ketajaman akal sehat dengan kelembutan zikir',
      },
      {
        heading: '3. Mengembangkan Iptek sebagai Ibadah & Amanah',
        body:
          'Dalam sejarah peradaban Islam, ilmuwan besar seperti Al-Khawarizmi (matematika/aljabar), Ibnu Sina (kedokteran), Ibnu al-Haitsam (optik), dan Jabir bin Hayyan (kimia) meneliti alam dengan semangat ibadah. Bagi seorang muslim, menguasai teknologi dan sains bukanlah sarana kesombongan atau perusakan, melainkan tanggung jawab khalifah untuk menjaga bumi, mempermudah kehidupan, dan mengangkat martabat bangsa.',
        highlights: [
          'Tradisi Sains Klasik Islam yang Gemilang',
          'Iptek untuk Memakmurkan Bumi & Kemanusiaan',
          'Ilmu yang Tinggi Melahirkan Kerendahan Hati',
        ],
        imageCaption: 'Penguasaan sains dan teknologi yang dilandasi iman membawa manfaat luas bagi alam',
      },
      {
        heading: '4. Membiasakan Berpikir Kritis di Kehidupan Pelajar',
        body:
          'Langkah sederhana menumbuhkan karakter ulil albab setiap hari:\n• Biasakan bertanya "mengapa" dan "apa buktinya?" saat membaca informasi viral.\n• Lakukan pencatatan hasil pengamatan dan eksperimen laboratorium secara jujur.\n• Gunakan teknologi digital secara produktif—belajar pemrograman, desain, riset lingkungan, atau literasi—bukan semata hiburan pasif.',
        highlights: [
          'Cek Sumber Sebelum Percaya Berita Viral',
          'Jujur dalam Data Praktikum & Riset',
          'Arahkan Teknologi untuk Karya Bermanfaat',
        ],
        imageCaption: 'Kebiasaan bertanya secara santun dan berbasis bukti mengasah daya kritis pelajar',
      },
    ],
    artCards: [
      {
        badge: 'Dalil',
        title: 'Zikir & Tadabbur',
        detail: "Q.S. Ali 'Imran/3: 190–191 dan Q.S. ar-Rahman/55: 33 memadukan iman dengan riset alam.",
      },
      {
        badge: 'Karakter',
        title: 'Ulil Albab',
        detail: 'Berakal sehat, berhati bersih, objektif, dan kritis memeriksa kebenaran informasi.',
      },
      {
        badge: 'Aksi',
        title: 'Iptek Rahmatan lil Alamin',
        detail: 'Menguasai sains dan teknologi dengan rendah hati sebagai ibadah dan amanah bumi.',
      },
    ],
    keyConcepts: [
      { term: 'Ulil Albab', definition: 'Orang yang berakal sehat dan berhati jernih yang memadukan zikir kepada Allah dengan pemikiran kritis.' },
      { term: 'Tadabbur', definition: 'Merenungkan dan memahami makna mendalam ayat-ayat Al-Qur’an maupun tanda kebesaran Allah di alam.' },
      { term: 'Sulthan', definition: 'Kekuatan ilmu pengetahuan, bukti logis, dan kemampuan akal untuk menembus rahasia alam atas izin Allah.' },
      { term: 'Berpikir Kritis', definition: 'Kemampuan menilai informasi secara objektif berdasarkan bukti nyata sebelum menerima atau bertindak.' },
      { term: 'Tabayyun', definition: 'Memeriksa dan memverifikasi kebenaran suatu berita agar tidak terseret hoaks atau fitnah.' },
      { term: 'Iptek', definition: 'Ilmu pengetahuan dan teknologi sebagai sarana memecahkan masalah dan mempermudah hidup manusia.' },
    ],
    workedExample:
      'Penerapan Sikap Kritis Ulil Albab Saat Menerima Pesan Berantai:\n• Jangan langsung meneruskan kabar yang memicu panik atau kemarahan.\n• Cek lembaga pengirim, bandingkan dengan sumber resmi, periksa tanggal kejadian, dan pastikan isinya bermanfaat. Bila tidak terbukti, hentikan penyebaran di dirimu sendiri.',
    reflectionQuestions: [
      'Mengapa Allah memuji ulil albab yang selalu memadukan zikir sekaligus berpikir?',
      'Apa bahaya jika kemajuan sains dan teknologi dilepaskan dari nilai iman dan akhlak?',
      'Bidang ilmu atau teknologi apa yang paling ingin kamu kuasai untuk membantu masyarakat sekitar?',
    ],
    practiceTask:
      "Tulislah ringkasan 1 halaman tentang 1 ilmuwan muslim klasik atau modern (mis. Ibnu al-Haitsam, Al-Khawarizmi, atau B.J. Habibie). Jelaskan karya besarnya, ketekunan berpikir kritisnya, serta bagaimana semangat tersebut menginspirasi target belajarmu di kelas XI!",
  },

  // =========================================================================
  // BAB 2 — Bukti Beriman (Cabang-Cabang Iman)
  // =========================================================================
  {
    id: 'ba-pai-xi-ganjil-bab2',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · PAI Kelas XI (Ganjil)',
    title: 'Bukti Beriman (Cabang-Cabang Iman)',
    bookField: 'Bab 2',
    bookGrade: 'XI',
    bookTheme: 'Bab 2 · Janji, Syukur, Lisan & Menutupi Aib',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Empat bukti nyata keimanan dalam keseharian: memenuhi janji, mensyukuri nikmat (hati, lisan, perbuatan), memelihara lisan, dan menutupi aib orang lain.',
    coverKey: 'pai_xi_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XI',
    learningObjectives: [
      'Menjelaskan kewajiban memenuhi janji kepada Allah Swt., diri sendiri, dan sesama manusia sebagai bukti iman.',
      'Menerapkan rasa syukur melalui tiga ranah: hati, lisan (hamdalah), dan perbuatan nyata di jalan kebaikan.',
      'Membiasakan menjaga lisan dari dusta, ghibah, fitnah, serta perkataan yang menyakiti orang lain.',
      'Memahami adab menutupi aib dan menjaga kehormatan sesama terutama di ruang publik dan media sosial.',
    ],
    summary:
      'Bagaimana orang lain dapat merasakan manisnya keimanan kita? Jawabannya terlihat dari empat kebiasaan mulia: menepati janji yang diucapkan, pandai bersyukur atas nikmat sekecil apa pun, menjaga lisan agar menyejukkan, serta menyimpan rapat aib saudara sendiri. Mari kita perdalam keempat bukti beriman tersebut di bab ini!',
    sections: [
      {
        heading: '1. Memenuhi Janji (Wafa’ bil ‘Ahd)',
        body:
          'Janji adalah utang yang akan dimintai pertanggungjawaban di hadapan Allah Swt. (Q.S. al-Isra’/17: 34). Tiga lingkup janji yang wajib dijaga:\n• Janji kepada Allah Swt.: Menunaikan syahadat, salat, puasa, dan menjauhi larangan-Nya.\n• Janji kepada Diri Sendiri: Komitmen menjaga kesehatan, disiplin belajar, dan tidak mengulang kebiasaan buruk.\n• Janji kepada Sesama Manusia: Tepat waktu dalam pertemuan, mengembalikan pinjaman sesuai kesepakatan, dan menyelesaikan tugas kelompok sesuai peran.\n\nTips: Jangan mudah mengobral janji; ucapkan insyaallah dengan niat sungguh-sungguh untuk menepatinya.',
        highlights: [
          'Janji kepada Allah, Diri Sendiri & Sesama',
          'Menepati Janji = Ciri Pribadi Terpercaya',
          'Hindari Mengingkari Kesepakatan & Waktu',
        ],
        imageCaption: 'Ketepatan janji membangun reputasi amanah yang dipercaya teman dan guru',
      },
      {
        heading: '2. Mensyukuri Nikmat Secara Utuh',
        body:
          'Allah Swt. berjanji akan menambah nikmat bagi hamba yang bersyukur (Q.S. Ibrahim/14: 7). Syukur sejati terwujud melalui tiga pintu sekaligus:\n• Syukur dengan Hati: Meyakini sepenuh jiwa bahwa seluruh rezeki, kesehatan, dan ilmu berasal dari Allah Swt.\n• Syukur dengan Lisan: Mengucapkan alhamdulillah serta memuji kebaikan Allah tanpa mengeluh berlebihan.\n• Syukur dengan Perbuatan: Memanfaatkan nikmat sehat untuk beribadah, nikmat ilmu untuk mengajar/menolong, dan nikmat harta untuk berbagi.',
        highlights: [
          'Hati: Meyakini Sumber Nikmat dari Allah',
          'Lisan: Mengucapkan Hamdalah & Tutur Positif',
          'Perbuatan: Gunakan Nikmat di Jalan Kebaikan',
        ],
        imageCaption: 'Rasa syukur mengubah keterbatasan menjadi energi positif yang menenangkan jiwa',
      },
      {
        heading: '3. Memelihara Lisan (Hifzhul Lisan)',
        body:
          'Satu kalimat yang terucap bisa menguatkan semangat, tetapi bisa pula melukai hati bertahun-tahun. Rasulullah saw. berpesan: "Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam."\n\nJauhi empat penyakit lisan (termasuk lewat jari saat mengetik pesan):\n• Dusta/Bohong • Ghibah (menggunjing keburukan orang) • Fitnah (menuduh tanpa bukti) • Perkataan kasar, mengejek, atau mengadu domba (namimah).',
        highlights: [
          'Berkata Baik atau Memilih Diam',
          'Jauhi Dusta, Ghibah, Fitnah & Namimah',
          'Berlaku Pula untuk Komentar & Pesan Digital',
        ],
        imageCaption: 'Lisan yang terjaga membawa kesejukan bagi kelas, keluarga, dan ruang digital',
      },
      {
        heading: '4. Menutupi Aib Orang Lain',
        body:
          'Setiap manusia pasti memiliki kekhilafan. Rasulullah saw. bersabda bahwa barang siapa menutupi aib seorang muslim di dunia, Allah akan menutupi aibnya di dunia dan akhirat. Sebaliknya, gemar mengumbar kekurangan orang lain justru membuka pintu permusuhan.\n\nSikap Bijak Saat Mengetahui Kesalahan Teman:\n• Tegur atau ingatkan secara empat mata dengan bahasa lembut.\n• Jangan merekam, menyebarkan tangkapan layar, atau membicarakannya di grup kelas.\n• Kecuali bila menyangkut bahaya/kejahatan serius—sampaikan kepada pihak berwenang (wali kelas/BK) secara tertutup demi melindungi korban.',
        highlights: [
          'Simpan Rapat Kekurangan Saudara di Ruang Publik',
          'Nasihati Secara Pribadi dengan Lembut',
          'Hormati Martabat Teman di Media Sosial',
        ],
        imageCaption: 'Menjaga kehormatan sesama mendatangkan perlindungan dan kasih sayang Allah',
      },
    ],
    artCards: [
      {
        badge: 'Bukti 1–2',
        title: 'Janji & Syukur',
        detail: 'Tepat janji menumbuhkan kepercayaan; syukur hati-lisan-tindakan mengundang berkah.',
      },
      {
        badge: 'Bukti 3',
        title: 'Pelihara Lisan',
        detail: 'Biasakan bertutur jujur dan menyejukkan; hindari dusta, ghibah, dan fitnah.',
      },
      {
        badge: 'Bukti 4',
        title: 'Tutup Aib Sesama',
        detail: 'Lindungi martabat orang lain dengan tidak mengumbar kekeliruan di depan umum.',
      },
    ],
    keyConcepts: [
      { term: "Wafa' bil 'Ahd", definition: 'Kesetiaan dan tanggung jawab untuk menepati janji yang telah dibuat.' },
      { term: 'Syukur', definition: 'Berterima kasih kepada Allah atas segala nikmat melalui hati, ucapan hamdalah, dan amal kebaikan.' },
      { term: 'Hifzhul Lisan', definition: 'Upaya menjaga perkataan dan ketikan dari hal yang dusta, kasar, sia-sia, atau menyakiti.' },
      { term: 'Ghibah', definition: 'Membicarakan keburukan orang lain di belakangnya padahal hal itu memang ada padanya.' },
      { term: 'Fitnah', definition: 'Menyebarkan tuduhan atau kabar buruk tentang seseorang yang tidak sesuai kenyataan.' },
      { term: 'Aib', definition: 'Kekurangan atau kekhilafan pribadi seseorang yang seharusnya dijaga kerahasiaannya.' },
    ],
    workedExample:
      'Sikap Beriman di Grup WhatsApp Kelas:\nKetika seorang teman lupa mengumpulkan tugas dan terjadi kekeliruan kecil, tahan diri untuk tidak menyindirnya di grup besar atau membuat stiker ejekan. Kirim pesan pribadi yang ramah untuk mengingatkan dan menawarkan bantuan—itulah wujud hifzhul lisan sekaligus menjaga aib teman.',
    reflectionQuestions: [
      'Manakah di antara empat bukti iman di bab ini yang paling menantang bagimu saat ini? Mengapa?',
      'Apa perbedaan antara ghibah dan fitnah? Bagaimana cara menghentikannya jika muncul dalam obrolan?',
      'Mengapa menasihati secara empat mata jauh lebih efektif daripada menegur di depan umum?',
    ],
    practiceTask:
      'Buatlah "Kartu Janji Diri 4 Pilar Iman" berisi masing-masing 1 aksi nyata yang akan kamu jaga selama seminggu: (1) satu janji yang harus dituntaskan, (2) satu bentuk syukur perbuatan, (3) satu komitmen bicara positif, dan (4) satu komitmen menjaga kehormatan teman di medsos!',
  },

  // =========================================================================
  // BAB 3 — Menghindari Perkelahian Pelajar, Miras & Narkoba
  // =========================================================================
  {
    id: 'ba-pai-xi-ganjil-bab3',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · PAI Kelas XI (Ganjil)',
    title: 'Menghindari Perkelahian Pelajar, Minuman Keras, dan Narkoba',
    bookField: 'Bab 3',
    bookGrade: 'XI',
    bookTheme: 'Bab 3 · Anti-Kekerasan, Khamr & Narkoba',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Menganalisis akar masalah perkelahian antarpelajar, dalil keharaman khamr serta bahaya narkotika bagi akal-kesehatan-masa depan, dan langkah pencegahan dini.',
    coverKey: 'pai_xi_ganjil_bab3',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XI',
    learningObjectives: [
      'Menganalisis faktor pemicu dan dampak buruk perkelahian antarpelajar (tawuran) bagi diri, keluarga, serta sekolah.',
      'Menelaah dalil larangan minuman keras (khamr) dan penyalahgunaan narkoba berdasarkan Q.S. al-Ma’idah/5: 90–91.',
      'Menjelaskan bahaya khamr dan zat adiktif terhadap kesehatan tubuh, fungsi akal sehat, dan ketertiban sosial.',
      'Menerapkan langkah preventif tegas untuk menolak ajakan kekerasan, minuman keras, dan narkotika.',
    ],
    summary:
      'Satu momen emosi tak terkendali atau satu kali mencoba zat terlarang dapat merenggut masa depan yang telah dibangun bertahun-tahun! Islam datang untuk melindungi nyawa (hifzhu an-nafs) dan akal sehat (hifzhu al-‘aql). Di bab ini, kamu akan membedah bahaya tawuran, minuman keras (khamr), dan narkoba, sekaligus membangun perisai kuat untuk meraih masa muda yang berprestasi.',
    sections: [
      {
        heading: '1. Larangan Kekerasan & Perkelahian Pelajar (Tawuran)',
        body:
          'Allah Swt. mencintai perdamaian dan persaudaraan, bukan kekerasan atau permusuhan. Perkelahian antarpelajar kerap dipicu hal sepele yang membesar:\n• Faktor Pemicu: Emosi labil, gengsi/solidaritas buta, provokasi media sosial, kurangnya komunikasi sehat, dan pengaruh lingkungan negatif.\n• Dampak Buruk: Cedera fisik hingga kehilangan nyawa, catatan hukum/kriminal, putus sekolah, kesedihan mendalam orang tua, dan tercorengnya nama baik sekolah.\n\nSolusi Islam: Tumbuhkan sikap saling menghormati, berani melerai/melapor ke guru bila melihat provokasi, serta salurkan semangat juang ke bidang olahraga, seni, dan prestasi akademik.',
        highlights: [
          'Solidaritas Sejati = Saling Menjaga, Bukan Tawuran',
          'Dampak: Fisik, Hukum, Keluarga & Masa Depan',
          'Salurkan Energi ke Olahraga & Karya Positif',
        ],
        imageCaption: 'Persaudaraan sejati melindungi sesama dari bahaya kekerasan dan emosi sesaat',
      },
      {
        heading: '2. Dalil Keharaman Khamr & Zat Adiktif (Al-Ma’idah: 90–91)',
        body:
          'Dalam Q.S. al-Ma’idah/5: 90–91, Allah Swt. menegaskan bahwa khamr (segala sesuatu yang memabukkan dan menutup akal sehat), judi, berhala, dan mengundi nasib adalah perbuatan keji termasuk perbuatan setan—maka jauhilah agar kamu beruntung!\n\nAyat berikutnya menjelaskan alasannya: setan hendak menanamkan permusuhan, kebencian, serta menghalangi manusia dari mengingat Allah dan mendirikan salat. Dengan kaidah fikih (qiyas), narkotika dan obat terlarang yang merusak kesadaran pun berhukum haram tegas.',
        highlights: [
          'Khamr: Segala yang Memabukkan & Menutup Akal',
          'Narkoba Haram Secara Tegas Melindungi Jiwa & Akal',
          'Menghalangi Zikir, Salat & Merusak Persaudaraan',
        ],
        imageCaption: 'Menjauhi khamr dan narkoba adalah wujud nyata menjaga amanah akal sehat dari Allah',
      },
      {
        heading: '3. Dampak Mengerikan Miras & Narkoba',
        body:
          'Penyalahgunaan khamr dan narkoba merusak empat pilar kehidupan sekaligus:\n• Kerusakan Akal & Saraf: Menurunkan daya ingat, konsentrasi belajar, dan kendali perilaku.\n• Kerusakan Fisik: Merusak hati, paru-paru, jantung, sistem imun, hingga risiko overdosis fatal.\n• Kerusakan Psikologis & Sosial: Memicu kecanduan berat, depresi, perilaku agresif, dan retaknya kepercayaan keluarga.\n• Jerat Hukum: Pelanggaran berat hukum negara yang mengancam kebebasan dan masa depan karier.',
        highlights: [
          'Merusak Saraf Otak, Organ Vital & Fokus Belajar',
          'Memicu Kecanduan & Keretakan Keluarga',
          'Sanksi Pidana Berat Merusak Masa Depan',
        ],
        imageCaption: 'Satu keputusan berani berkata tidak menyelamatkan kesehatan dan cita-citamu',
      },
      {
        heading: '4. Langkah Preventif & Benteng Remaja Sehat',
        body:
          'Strategi praktis agar tetap aman dan kuat menghadapi tekanan sebaya:\n• Berani Berkata Tidak dengan Tegas: Jangan takut dianggap "tidak gaul" saat menolak hal berbahaya—teman sejati menghormati keselamatanmu.\n• Pilih Circle Pertemanan Positif: Bergabunglah dengan ekskul, komunitas olahraga, remaja masjid, atau kelompok belajar.\n• Perkuat Komunikasi dengan Keluarga & Guru: Ceritakan masalah sejak awal sebelum mencari pelarian keliru.\n• Dekatkan Diri kepada Allah: Salat, doa, dan zikir menenangkan stres tanpa perlu pelarian berbahaya.',
        highlights: [
          'Tegas Menolak Ajakan Berbahaya (Assertive)',
          'Aktif di Komunitas & Ekstrakurikuler Positif',
          'Salurkan Stres lewat Olahraga, Cerita & Doa',
        ],
        imageCaption: 'Lingkungan suportif dan hobi sehat menjadi perisai paling tangguh bagi generasi muda',
      },
    ],
    artCards: [
      {
        badge: 'Damai',
        title: 'Stop Tawuran',
        detail: 'Tolak solidaritas buta dan provokasi; pilih dialog, saling menghargai, dan prestasi.',
      },
      {
        badge: 'Dalil',
        title: "Al-Ma'idah 90–91",
        detail: 'Perintah tegas menjauhi khamr dan segala zat adiktif yang menutup akal sehat.',
      },
      {
        badge: 'Perisai',
        title: 'Pencegahan Dini',
        detail: 'Berani berkata tidak, pilih teman positif, terbuka pada keluarga, dan dekat dengan Allah.',
      },
    ],
    keyConcepts: [
      { term: 'Khamr', definition: 'Segala minuman atau zat yang memabukkan dan mengganggu kejernihan akal sehat.' },
      { term: 'Zat Adiktif', definition: 'Bahan atau obat yang dapat menimbulkan ketergantungan fisik maupun psikis berbahaya.' },
      { term: 'Tawuran', definition: 'Perkelahian massal antarkelompok pelajar yang mengancam keselamatan dan merusak ketertiban.' },
      { term: 'Qiyas', definition: 'Penetapan hukum suatu persoalan baru berdasarkan kesamaan sifat dengan dalil hukum yang sudah ada.' },
      { term: 'Asertif', definition: 'Sikap berani menyampaikan penolakan atau pendapat secara tegas, tenang, dan tetap sopan.' },
      { term: 'Preventif', definition: 'Upaya pencegahan sejak dini sebelum bahaya atau pelanggaran benar-benar terjadi.' },
    ],
    workedExample:
      'Cara Menolak Tekanan Teman Secara Asertif:\n• Saat diajak membalas ejekan dengan berkelahi: "Kalau kita ikut berkelahi, yang rugi kita dan orang tua sendiri. Ayo lapor guru supaya selesai dengan baik."\n• Saat ditawari minuman keras/zat terlarang: "Tidak, terima kasih. Saya jaga kesehatan dan cita-cita saya," lalu segera menjauh dari lokasi.',
    reflectionQuestions: [
      'Menurutmu, mengapa media sosial sering mempercepat terjadinya perselisihan antarpelajar?',
      'Bagaimana keterkaitan antara Q.S. al-Ma’idah/5: 90–91 dengan prinsip menjaga akal (hifzhu al-‘aql)?',
      'Komunitas atau kegiatan sekolah apa yang paling efektif menyalurkan semangat remaja ke arah prestasi?',
    ],
    practiceTask:
      'Rancanglah sebuah poster kampanye sekolah bertema "Generasi Emas Tanpa Tawuran, Miras, dan Narkoba". Sertakan: (1) satu slogan menggugah, (2) 3 dampak nyata yang harus diwaspadai, dan (3) 3 langkah nyata pencegahan bagi siswa SMA!',
  },

  // =========================================================================
  // BAB 4 — Menyebarkan Islam secara Santun dan Damai
  // =========================================================================
  {
    id: 'ba-pai-xi-ganjil-bab4',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · PAI Kelas XI (Ganjil)',
    title: 'Menyebarkan Islam secara Santun dan Damai',
    bookField: 'Bab 4',
    bookGrade: 'XI',
    bookTheme: 'Bab 4 · Khotbah, Tablig, Dakwah & Etika Digital',
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XI Semester Ganjil — Membedakan khotbah, tablig, dan dakwah beserta syarat serta rukun khotbah Jumat, dan menerapkan etika hikmah, mau'idhah hasanah, mujadalah, serta uswah hasanah.",
    coverKey: 'pai_xi_ganjil_bab4',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XI',
    learningObjectives: [
      'Membedakan pengertian, tujuan, dan tata cara pelaksanaan khotbah, tablig, dan dakwah.',
      'Menyebutkan syarat khatib serta enam rukun khotbah Jumat secara tepat dan berurutan.',
      "Menerapkan empat etika dakwah santun: bi al-hikmah, mau'idhah hasanah, mujadalah bil lati hiya ahsan, dan uswah hasanah.",
      'Merancang pesan dakwah ringan yang menyejukkan baik secara luring maupun melalui media digital.',
    ],
    summary:
      'Mengajak orang lain menuju kebaikan adalah tugas mulia setiap muslim—mulai dari mimbar khotbah Jumat, majelis tablig, hingga sebuah unggahan positif di ponsel! Namun, penyampaian yang kasar justru membuat hati menjauh. Di bab ini, kamu akan membedakan khotbah, tablig, dan dakwah serta mempelajari seni menyampaikan kebenaran dengan santun, bijak, dan penuh keteladanan.',
    sections: [
      {
        heading: '1. Perbedaan Khotbah, Tablig, dan Dakwah',
        body:
          'Ketiga istilah ini sama-sama bertujuan menyebarkan ajaran Islam, tetapi memiliki cakupan dan aturan yang berbeda:\n\n• Khotbah: Ceramah keagamaan yang terikat syarat dan rukun tertentu, waktu khusus, dan bagian dari ibadah (contoh: khotbah Jumat, khotbah Id, khotbah nikah).\n• Tablig: Menyampaikan ajaran Islam kepada khalayak ramai (pengajian akbar/ceramah umum) tanpa terikat rukun seketat khotbah.\n• Dakwah: Kegiatan mengajak manusia ke jalan Allah secara luas—tidak hanya lewat ceramah lisan, tetapi juga tulisan, seni, pendidikan, layanan sosial, dan keteladanan sikap sehari-hari.',
        highlights: [
          'Khotbah: Terikat Syarat, Rukun & Waktu Ibadah',
          'Tablig: Penyampaian Lisan kepada Khalayak',
          'Dakwah: Cakupan Luas (Lisan, Tulisan & Aksi)',
        ],
        imageCaption: 'Setiap muslim dapat berdakwah sesuai potensi melalui kata, karya, maupun akhlak teladan',
      },
      {
        heading: '2. Syarat & Rukun Khotbah Jumat',
        body:
          'Khotbah Jumat terdiri atas dua khotbah yang dipisahkan dengan duduk sebentar di antara keduanya. Enam rukun wajib yang harus dipenuhi khatib:\n1. Mengucapkan pujian kepada Allah (hamdalah) pada kedua khotbah.\n2. Membaca salawat kepada Nabi Muhammad saw. pada kedua khotbah.\n3. Berwasiat ketakwaan kepada Allah Swt. pada kedua khotbah.\n4. Membaca salah satu ayat Al-Qur’an pada salah satu khotbah.\n5. Mendoakan kaum mukminin dan mukminat (khususnya pada khotbah kedua).\n\nSyarat penting lainnya: dilakukan sebelum salat Jumat (waktunya masuk Zuhur), suci dari hadas, menutup aurat, dan didengarkan jemaah.',
        highlights: [
          'Hamdalah · Salawat · Wasiat Takwa (2 Khotbah)',
          'Membaca Ayat Al-Qur’an (Minimal 1 Khotbah)',
          'Mendoakan Kaum Mukminin (Khotbah Kedua)',
        ],
        imageCaption: 'Khotbah Jumat menguatkan iman, ketakwaan, dan kepedulian sosial jemaah setiap pekan',
      },
      {
        heading: '3. Empat Etika Dakwah Santun & Menyejukkan',
        body:
          "Berpedoman pada Q.S. an-Nahl/16: 125, seorang pendakwah wajib memilih cara yang paling mulia:\n• Bi al-Hikmah (Bijaksana): Memahami kondisi psikologis, bahasa, dan budaya audiens sebelum berbicara.\n• Mau'idhah Hasanah (Nasihat Baik): Menyampaikan peringatan dan motivasi dengan bahasa lembut, penuh kasih, tanpa merendahkan.\n• Mujadalah bil Lati Hiya Ahsan (Diskusi Santun): Berdialog dengan argumen logis, menghargai perbedaan, dan menghindari debat kusir penuh amarah.\n• Uswah Hasanah (Keteladanan Sikap): Mengamalkan terlebih dahulu kebaikan yang diajarkan agar ucapan sejalan dengan perbuatan.",
        highlights: [
          'Hikmah: Tepat Sasaran & Peka Konteks',
          "Mau'idhah Hasanah: Lembut & Tidak Menghakimi",
          'Mujadalah & Uswah Hasanah: Dialog + Teladan',
        ],
        imageCaption: 'Nasihat lembut disertai teladan nyata mampu mengetuk hati lebih dalam daripada amarah',
      },
      {
        heading: '4. Dakwah Santun di Ruang Digital',
        body:
          'Pelajar kelas XI bisa menjadi agen dakwah kreatif di dunia maya:\n• Pastikan dalil, kutipan hadis, atau info keagamaan yang dibagikan bersumber valid.\n• Buat konten pendek bernilai: infografik akhlak, kisah teladan, pengingat waktu salat, atau ajakan peduli lingkungan.\n• Hindari mencela, memaksa, atau menyudutkan kelompok lain; sebarkan wajah Islam yang ramah dan membawa rahmat bagi semesta.',
        highlights: [
          'Cek Keabsahan Dalil Sebelum Membagikan',
          'Kemas Pesan dalam Infografik / Video Singkat',
          'Utamakan Keramahan & Menghindari Ujaran Keras',
        ],
        imageCaption: 'Ruang digital membuka peluang menebar kebaikan secara luas, ramah, dan bertanggung jawab',
      },
    ],
    artCards: [
      {
        badge: 'Bentuk',
        title: 'Khotbah, Tablig, Dakwah',
        detail: 'Membedakan aturan ibadah khotbah, penyampaian tablig, dan dakwah bil hal yang luas.',
      },
      {
        badge: 'Rukun',
        title: 'Khotbah Jumat',
        detail: 'Hamdalah, salawat, wasiat takwa, ayat Al-Qur’an, serta doa bagi kaum mukminin.',
      },
      {
        badge: 'Etika',
        title: 'Q.S. an-Nahl: 125',
        detail: "Hikmah, mau'idhah hasanah, mujadalah santun, dan keteladanan nyata (uswah hasanah).",
      },
    ],
    keyConcepts: [
      { term: 'Khotbah', definition: 'Ceramah keagamaan yang menjadi bagian dari rangkaian ibadah dan terikat syarat serta rukun.' },
      { term: 'Tablig', definition: 'Menyampaikan pesan-pesan ajaran Islam kepada masyarakat secara lisan maupun media lainnya.' },
      { term: 'Dakwah', definition: 'Ajakan menuju kebaikan dan jalan Allah melalui lisan, tulisan, pendidikan, dan perbuatan nyata.' },
      { term: "Mau'idhah Hasanah", definition: 'Nasihat atau pelajaran yang disampaikan dengan tutur kata lembut dan penuh kebijaksanaan.' },
      { term: 'Mujadalah', definition: 'Berdiskusi atau bertukar pikiran dengan cara terbaik, logis, dan tetap menjaga sopan santun.' },
      { term: 'Uswah Hasanah', definition: 'Keteladanan sikap nyata yang selaras antara ucapan kebaikan dan perilaku sehari-hari.' },
    ],
    workedExample:
      'Memilih Kalimat Dakwah yang Lembut:\n• Kurang Tepat: "Kamu malas sekali sih, tidak pernah mau baca Al-Qur’an!"\n• Tepat (Mau’idhah Hasanah): "Yuk kita luangkan 5 menit setelah magrib buat tadarus bareng, rasanya bikin hati jauh lebih tenang."',
    reflectionQuestions: [
      'Apa perbedaan paling mencolok antara khotbah Jumat dan ceramah tablig biasa?',
      'Mengapa keteladanan sikap (uswah hasanah) disebut sebagai metode dakwah yang paling berpengaruh?',
      'Ide konten dakwah positif apa yang paling cocok dibuat pelajar SMA untuk media sosial sekolah?',
    ],
    practiceTask:
      'Susunlah 1 naskah singkat pesan dakwah/kultum (duration ±3 menit, sekitar 3–4 paragraf) bertema remaja berakhlak mulia, jujur, atau peduli sesama. Pastikan menyisipkan minimal 1 prinsip etika dakwah santun serta pesan penutup yang menyejukkan!',
  },

  // =========================================================================
  // BAB 5 — Keteladanan Ulama Indonesia
  // =========================================================================
  {
    id: 'ba-pai-xi-ganjil-bab5',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 5,
    chapterLabel: 'Bab 5 · PAI Kelas XI (Ganjil)',
    title: 'Keteladanan Ulama Indonesia',
    bookField: 'Bab 5',
    bookGrade: 'XI',
    bookTheme: 'Bab 5 · 7 Ulama Besar Nusantara & Literasi',
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XI Semester Ganjil — Mengenal kontribusi keilmuan, karya mendunia, dan perjuangan ulama besar Indonesia seperti Syekh Nawawi al-Bantani, Syekh Yusuf al-Makassari, hingga KH. Hasyim Asy'ari.",
    coverKey: 'pai_xi_ganjil_bab5',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XI',
    learningObjectives: [
      'Mengenal profil singkat dan karya keilmuan tokoh-tokoh ulama besar Indonesia yang diakui dunia internasional.',
      'Menjelaskan kontribusi ulama Nusantara dalam bidang tafsir, fikih, tasawuf, pendidikan pesantren, dan perjuangan kemerdekaan.',
      'Meneladani semangat literasi: kegemaran membaca, berdiskusi, dan menulis buku lintas generasi.',
      'Menghidupkan nilai cinta tanah air (hubbul wathan) dan sikap rendah hati dalam kehidupan pelajar.',
    ],
    summary:
      'Tahukah kamu bahwa ulama asal Indonesia pernah menjadi imam sekaligus guru besar yang karya kitabnya dipelajari hingga Timur Tengah dan Afrika Selatan? Dari pesisir Banten, Makassar, Palembang, Banjarmasin, hingga Jombang, ketujuh ulama Nusantara di bab ini mewariskan teladan gemilang tentang kegemaran menulis, ketekunan menuntut ilmu, dan cinta mendalam terhadap tanah air!',
    sections: [
      {
        heading: '1. Cahaya Ilmu Nusantara di Panggung Dunia',
        body:
          'Antara abad ke-17 hingga ke-20, jaringan ulama Indonesia memainkan peran penting dalam khazanah keilmuan Islam dunia. Mereka tidak hanya fasih berbahasa Arab dan menguasai berbagai disiplin ilmu, tetapi juga tetap membawa kerendahan hati dan kepedulian terhadap nasib bangsanya.\n\nBeberapa tokoh besar yang dipelajari:\n• Syekh Nawawi al-Bantani (Banten): Dijuluki Sayyidul ‘Ulama al-Hijaz; menulis lebih dari 100 kitab tafsir, fikih, tauhid, dan akhlak (seperti Tafsir Marah Labid).\n• Syekh Yusuf al-Makassari (Sulawesi Selatan): Ulama pejuang yang gigih menentang penjajahan hingga diasingkan ke Sri Lanka dan Afrika Selatan—menjadi pahlawan dua negara!\n• Syekh Abdussamad al-Palimbani (Palembang): Pengarang kitab tasawuf dan akhlak berpengaruh (Hidayatus Salikin, Siyar al-Salikin).',
        highlights: [
          'Syekh Nawawi al-Bantani (>100 Karya Kitab)',
          'Syekh Yusuf al-Makassari (Pahlawan Lintas Bangsa)',
          'Syekh Abdussamad al-Palimbani (Penulis Tasawuf)',
        ],
        imageCaption: 'Karya kitab ulama Nusantara menjadi rujukan penting di pusat-pusat keilmuan dunia',
      },
      {
        heading: '2. Pelopor Pendidikan & Literasi Lintas Pulau',
        body:
          'Perjuangan keilmuan berlanjut di berbagai penjuru Indonesia:\n• Syekh Muhammad Arsyad al-Banjari (Kalimantan Selatan): Penulis kitab fikih monumental Sabilal Muhtadin dan pendidik umat di Kesultanan Banjar.\n• Syekh Muhammad Yasin al-Fadani (keturunan Padang): Dikenal luas di Makkah sebagai ahli hadis dan sanad terkemuka (Musnid ad-Dunya).\n• Syekh Hamzah Fansuri & Nuruddin ar-Raniri (Aceh): Pelopor sastra sufistik Melayu dan keilmuan Aceh klasik.\n• KH. Hasyim Asy’ari (Jombang, Jawa Timur): Pendiri Pesantren Tebuireng, penggagas Nahdlatul Ulama, penulis kitab Adabul ‘Alim wal Muta’allim, sekaligus tokoh Resolusi Jihad kemerdekaan.',
        highlights: [
          'Syekh Arsyad al-Banjari (Sabilal Muhtadin)',
          'Syekh Yasin al-Fadani (Ahli Sanad Dunia)',
          "KH. Hasyim Asy'ari (Pendidikan & Kebangsaan)",
        ],
        imageCaption: 'Pesantren dan karya tulis menjadi mercusuar pendidikan serta semangat kemerdekaan',
      },
      {
        heading: '3. Budaya Literasi: Membaca, Menulis & Mengabadikan Ilmu',
        body:
          'Ciri menonjol para ulama Nusantara adalah produktivitas berkarya. Syekh Nawawi al-Bantani menulis puluhan kitab di tengah keterbatasan alat cetak masa lalu. KH. Hasyim Asy’ari menulis kitab etika guru dan murid agar pendidikan tetap memuliakan adab.\n\nBagi pelajar masa kini, meneladani mereka berarti rajin membaca buku bermutu, merapikan catatan belajar, berani menulis artikel/cerpen/karya ilmiah, serta membagikan ilmu yang benar kepada teman.',
        highlights: [
          'Ilmu Diikat dengan Tulisan & Karya Nyata',
          'Adab Menuntut Ilmu Mengawali Keberkahan',
          'Literasi Pelajar: Baca, Catat & Bagikan',
        ],
        imageCaption: 'Tradisi menulis para ulama mengajarkan bahwa ilmu yang dibagikan akan hidup lintas zaman',
      },
      {
        heading: '4. Semangat Kebangsaan & Persatuan',
        body:
          'Ulama Indonesia membuktikan bahwa keimanan yang dalam selalu berjalan seiring dengan kecintaan terhadap tanah air. Semangat pengorbanan Syekh Yusuf, jaringan pendidikan pesantren, hingga seruan persatuan KH. Hasyim Asy’ari mengajarkan kita untuk belajar sungguh-sungguh, menjaga kerukunan bangsa, serta mengisi kemerdekaan dengan karya positif.',
        highlights: [
          'Iman & Cinta Tanah Air Saling Menguatkan',
          'Isi Kemerdekaan dengan Prestasi & Kejujuran',
          'Rawat Persaudaraan di Masyarakat Majemuk',
        ],
        imageCaption: 'Pelajar berilmu dan cinta tanah air adalah penerus perjuangan para ulama Nusantara',
      },
    ],
    artCards: [
      {
        badge: 'Karya',
        title: 'Ulama Mendunia',
        detail: 'Syekh Nawawi, Syekh Yusuf, al-Palimbani, al-Banjari, hingga al-Fadani.',
      },
      {
        badge: 'Pendidikan',
        title: 'Literasi & Adab',
        detail: 'Tradisi menulis ratusan kitab dan memuliakan akhlak guru serta peserta didik.',
      },
      {
        badge: 'Nasional',
        title: 'Cinta Tanah Air',
        detail: "Teladan perjuangan dan persatuan bangsa dari Syekh Yusuf hingga KH. Hasyim Asy'ari.",
      },
    ],
    keyConcepts: [
      { term: 'Sayyidul Ulama al-Hijaz', definition: 'Gelar penghormatan tinggi bagi Syekh Nawawi al-Bantani sebagai guru besar para ulama di Makkah.' },
      { term: 'Musnid ad-Dunya', definition: 'Gelar bagi ahli hadis dengan jaringan sanad keilmuan luas seperti Syekh Yasin al-Fadani.' },
      { term: 'Sanad Keilmuan', definition: 'Rantai kesinambungan ilmu dari murid ke guru hingga bersambung kepada sumber utamanya.' },
      { term: 'Hubbul Wathan', definition: 'Rasa cinta terhadap tanah air yang diwujudkan dengan menjaga persatuan dan membangun bangsa.' },
      { term: 'Literasi', definition: 'Kemampuan dan budaya membaca, memahami, mencatat, serta menuangkan gagasan menjadi tulisan.' },
      { term: 'Resolusi Jihad', definition: 'Seruan historis para ulama yang mengobarkan semangat mempertahankan kemerdekaan Indonesia.' },
    ],
    workedExample:
      "Inspirasi Adab Belajar dari Kitab Adabul 'Alim wal Muta'allim (KH. Hasyim Asy'ari):\nSebelum menghafal banyak rumus atau teori, bersihkan niat belajar, hormati guru, hargai buku sebagai sumber ilmu, dan bersikaplah tekun serta rendah hati—karena ilmu yang disertai adab akan jauh lebih bermanfaat.",
    reflectionQuestions: [
      'Tokoh ulama Nusantara mana yang paling menginspirasimu untuk lebih rajin membaca dan menulis?',
      'Bagaimana cara pelajar SMA mewujudkan semangat cinta tanah air (hubbul wathan) di era modern?',
      'Mengapa menghormati guru dan menjaga adab menjadi kunci keberkahan ilmu?',
    ],
    practiceTask:
      'Pilih 1 dari tokoh ulama Indonesia yang dibahas di bab ini. Susunlah "Biografi Mini & Refleksi" (2–3 paragraf) memuat asal daerah, kontribusi karya/perjuangan utamanya, serta 2 kebiasaan positifnya yang akan kamu tiru dalam belajar di sekolah!',
  },
];
