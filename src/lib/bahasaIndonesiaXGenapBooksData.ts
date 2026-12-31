import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Bahasa Indonesia Kelas X Semester Genap
 * Mata Pelajaran: Bahasa Indonesia
 * Kelas X · Fase E · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama Semester 2:
 * - Bab 4: Teks Negosiasi (Tema: Kegiatan Sekolah — Rencana Kunjungan Edukasi)
 * - Bab 5: Teks Biografi (Tokoh Inspiratif — Ki Hajar Dewantara)
 * - Bab 6: Teks Puisi (Pelita di Ruang Kelas — Majas, Rima & Citraan)
 * - Bab 7: Teks Debat (Mosi Pendidikan — Penggunaan Ponsel Pintar di Sekolah)
 */
export const BAHASA_INDONESIA_KELAS_X_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 4 — Teks Negosiasi
  // =========================================================================
  {
    id: 'ba-bindo-x-genap-bab4',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · Bahasa Indonesia X (Genap)',
    title: 'Belajar Menjadi Negosiator Ulung (Teks Negosiasi)',
    bookField: 'Bab 4',
    bookGrade: 'X',
    bookTheme: 'Bab 4 · Teks Negosiasi & Kesepakatan Bersama',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Memahami proses perundingan damai (win-win solution), struktur pengajuan–penawaran–persetujuan, serta contoh dialog sekolah "Rencana Kunjungan Edukasi".',
    coverKey: 'bindo_x_genap_bab4',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 35,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian dan tujuan teks negosiasi untuk mencapai kesepakatan bersama tanpa merugikan salah satu pihak.',
      'Mengidentifikasi struktur utama teks negosiasi: orientasi, pengajuan, penawaran, persetujuan, dan penutup.',
      'Menganalisis penggunaan alasan logis, bahasa santun, dan kalimat persuasif dalam dialog negosiasi.',
      'Menyusun dan memerankan teks negosiasi bertema kegiatan sekolah atau kehidupan sehari-hari.',
    ],
    summary:
      'Pernah berbeda pendapat soal tujuan studi wisata, pembagian jadwal piket, atau harga barang di pasar? Cara terbaik menyelesaikannya bukanlah bertengkar, melainkan bernegosiasi! Di bab ini, kamu akan belajar seni tawar-menawar yang santun dan cerdas melalui contoh dialog sekolah "Rencana Kunjungan Edukasi", hingga tercapainya kesepakatan saling menguntungkan (win-win solution).',
    sections: [
      {
        heading: '1. Pengertian & Prinsip Menang–Menang dalam Negosiasi',
        body:
          'Teks negosiasi menampilkan proses tawar-menawar melalui jalan perundingan untuk mencapai kesepakatan bersama antara dua pihak atau lebih yang semula memiliki kepentingan berbeda.\n\nCiri utama negosiasi yang berhasil:\n• Melibatkan dua pihak dengan usulan awal yang berbeda.\n• Mengutamakan musyawarah, data logis, dan bahasa yang santun.\n• Tidak memaksa atau merugikan salah satu pihak—tujuannya adalah win-win solution (sama-sama merasa puas dan adil).',
        highlights: [
          'Perundingan Damai Dua Pihak atau Lebih',
          'Mengedepankan Alasan Logis & Bahasa Santun',
          'Menuju Kesepakatan Win-Win Solution',
        ],
        imageCaption: 'Negosiasi yang baik menyatukan perbedaan kepentingan melalui dialog terbuka',
      },
      {
        heading: '2. Lima Struktur Utama Teks Negosiasi',
        body:
          'Dialog negosiasi yang rapi umumnya mengikuti alur lima tahap berikut:\n1. Orientasi: Salam pembuka, sapaan santun, dan awal percakapan untuk mencairkan suasana.\n2. Pengajuan: Pihak pertama menyampaikan permintaan, usulan, atau kebutuhan awalnya.\n3. Penawaran: Proses tawar-menawar—kedua pihak saling mengajukan alasan logis, pertimbangan biaya, waktu, atau alternatif solusi.\n4. Persetujuan: Titik temu atau kesepakatan akhir yang diterima kedua belah pihak tanpa paksaan.\n5. Penutup: Ucapan terima kasih, salam perpisahan, dan rencana tindak lanjut bersama.',
        highlights: [
          '1. Orientasi (Salam & Pembuka)',
          '2. Pengajuan (Usulan Awal)',
          '3. Penawaran (Tawar-Menawar & Alasan Logis)',
          '4. Persetujuan (Titik Temu Adil)',
          '5. Penutup (Terima Kasih & Tindak Lanjut)',
        ],
        imageCaption: 'Alur berjenjang memastikan kedua pihak bergerak dari usulan menuju mufakat',
      },
      {
        heading: '3. Bacaan Contoh: "Rencana Kunjungan Edukasi"',
        body:
          'Perhatikan bagaimana ketua kelas dan wali kelas bernegosiasi secara santun dan berbasis alasan kuat:\n\nWali Kelas: "Rahma, bagaimana hasil diskusi kelas mengenai rencana kunjungan edukasi ke Yogyakarta?"\nKetua Kelas: "Teman-teman antusias, Bu. Namun, sebagian besar mengusulkan agar tujuannya diganti ke Bandung saja."\nWali Kelas: "Lho, kenapa minta diganti? Ibu sudah mengajukan proposal Yogyakarta ke pihak sekolah."\nKetua Kelas: "Pertimbangannya soal biaya dan waktu tempuh, Bu. Kalau ke Bandung, biaya transportasi lebih hemat sehingga teman-teman yang terkendala dana tetap bisa ikut."\nWali Kelas: "Alasan yang masuk akal. Tapi, apakah di Bandung ada museum sejarah yang sesuai dengan materi pembelajaran kita?"\nKetua Kelas: "Ada, Bu. Kami sudah mendata Museum Geologi dan Museum Konferensi Asia Afrika. Keduanya sangat relevan dengan tugas kelompok."\nWali Kelas: "Baiklah kalau begitu. Tolong buatkan rincian anggaran dan daftar tempatnya hari ini agar Ibu bisa sampaikan revisinya ke kepala sekolah."\nKetua Kelas: "Siap, Bu. Terima kasih banyak atas pengertiannya."',
        highlights: [
          'Pengajuan: Usul Mengganti Tujuan ke Bandung',
          'Alasan Logis: Hemat Biaya & Waktu Tempuh',
          'Bukti Pendukung: Museum Geologi & Museum KAA',
          'Persetujuan: Siapkan Revisi Anggaran & Daftar Tempat',
        ],
        imageCaption: 'Data biaya dan relevansi museum membuat usulan siswa mudah diterima guru',
      },
      {
        heading: '4. Kunci Bahasa Persuasif & Santun',
        body:
          'Agar usulanmu didengarkan tanpa memicu ketegangan, biasakan menggunakan kaidah bahasa negosiasi berikut:\n• Pronomina Santun & Sapaan Hormat: Gunakan saya/kami, Ibu/Bapak, dan hindari nada memerintah.\n• Kalimat Persuasif Berbasis Bukti: Sertakan data biaya, jarak, waktu, atau manfaat nyata.\n• Kalimat Bersyarat / Kompromi: "Kalau ke Bandung, biaya lebih hemat sehingga semua teman bisa ikut." / "Baiklah kalau begitu, tolong siapkan rinciannya."\n• Hindari Kata Kasar atau Menuntut: Negosiasi selalu memelihara hubungan baik bahkan sesudah perundingan selesai.',
        highlights: [
          'Sapaan Hormat & Nada Tenang Bersahabat',
          'Gunakan Data Nyata sebagai Alasan Persuasif',
          'Kalimat Kompromi: "Kalau..., maka..."',
        ],
        imageCaption: 'Pilihan kata santun menjaga suasana tetap hangat hingga kesepakatan tercapai',
      },
    ],
    artCards: [
      {
        badge: 'Tahap 1–2',
        title: 'Orientasi & Pengajuan',
        detail: 'Membuka percakapan ramah lalu menyampaikan maksud atau usulan awal secara jelas.',
      },
      {
        badge: 'Tahap 3',
        title: 'Penawaran Logis',
        detail: 'Saling bertukar alasan, data, dan alternatif agar solusi tetap realistis bagi kedua pihak.',
      },
      {
        badge: 'Tahap 4–5',
        title: 'Persetujuan & Penutup',
        detail: 'Meraih titik temu tanpa merugikan siapa pun, ditutup terima kasih dan tindak lanjut.',
      },
    ],
    keyConcepts: [
      { term: 'Negosiasi', definition: 'Proses tawar-menawar melalui perundingan damai untuk mencapai kesepakatan bersama.' },
      { term: 'Win-Win Solution', definition: 'Kesepakatan akhir yang saling menguntungkan dan terasa adil bagi semua pihak yang berunding.' },
      { term: 'Pengajuan', definition: 'Tahap menyampaikan permintaan, keinginan, atau usulan awal dalam dialog negosiasi.' },
      { term: 'Penawaran', definition: 'Tahap menanggapi usulan dengan alternatif, pertanyaan uji, serta pertimbangan logis.' },
      { term: 'Persetujuan', definition: 'Pernyataan sepakat atas keputusan bersama sebagai hasil akhir proses tawar-menawar.' },
      { term: 'Bahasa Persuasif', definition: 'Kalimat yang mengajak atau meyakinkan lawan bicara memakai alasan yang masuk akal dan santun.' },
    ],
    workedExample:
      'Analisis Cepat Dialog "Rencana Kunjungan Edukasi":\n• Mengapa Wali Kelas mau mengubah proposal Yogyakarta menjadi Bandung? Karena Ketua Kelas tidak sekadar berkata "tidak mau", melainkan menyajikan dua alasan logis (biaya hemat & semua siswa bisa ikut) serta bukti kesesuaian materi (Museum Geologi & Museum KAA).',
    reflectionQuestions: [
      'Mengapa dalam dialog "Rencana Kunjungan Edukasi" akhirnya tercapai kesepakatan tanpa ada pihak yang dirugikan?',
      'Sebutkan kalimat mana yang menunjukkan tahap Pengajuan, Penawaran, dan Persetujuan pada contoh bacaan!',
      'Apa jadinya jika seorang negosiator hanya memaksakan keinginannya tanpa membawa alasan atau data pendukung?',
    ],
    practiceTask:
      'Buatlah 1 teks dialog negosiasi (8–12 baris dialog) bertema kegiatan sekolah (mis. penentuan jadwal latihan pentas seni, usulan kegiatan bakti sosial, atau peminjaman alat ekstrakurikuler). Tandai kelima strukturnya dan pastikan tercapai solusi win-win!',
  },

  // =========================================================================
  // BAB 5 — Teks Biografi
  // =========================================================================
  {
    id: 'ba-bindo-x-genap-bab5',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 5,
    chapterLabel: 'Bab 5 · Bahasa Indonesia X (Genap)',
    title: 'Memetik Keteladanan dari Biografi Pahlawan (Teks Biografi)',
    bookField: 'Bab 5',
    bookGrade: 'X',
    bookTheme: 'Bab 5 · Teks Biografi & Nilai Keteladanan',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mempelajari riwayat hidup tokoh inspiratif, struktur teks biografi (orientasi, peristiwa penting, reorientasi), serta keteladanan Ki Hajar Dewantara.',
    coverKey: 'bindo_x_genap_bab5',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian teks biografi dan membedakannya dengan autobiografi.',
      'Mengidentifikasi tiga struktur utama teks biografi: orientasi, peristiwa dan masalah penting, serta reorientasi.',
      'Menemukan karakter unggul dan nilai keteladanan dari kisah hidup Ki Hajar Dewantara.',
      'Menyusun teks biografi singkat seorang tokoh inspiratif di daerah atau lingkungan sekitar.',
    ],
    summary:
      'Mengapa membaca kisah hidup orang lain begitu menginspirasi? Karena dari sana kita melihat bahwa tokoh besar pun pernah menghadapi keterbatasan, rintangan, dan keputusan berat—namun mereka memilih terus berjuang! Di bab ini, kamu akan menelusuri struktur teks biografi melalui kisah perjuangan Ki Hajar Dewantara, Bapak Pendidikan Nasional Indonesia, lalu belajar menulis biografi yang menggugah.',
    sections: [
      {
        heading: '1. Pengertian Teks Biografi vs Autobiografi',
        body:
          'Teks biografi adalah teks faktual yang memuat riwayat hidup seseorang yang ditulis oleh orang lain agar pembaca dapat meneladani perjuangan, pemikiran, serta karakter unggulnya. Sebaliknya, apabila riwayat hidup tersebut ditulis sendiri oleh tokoh yang bersangkutan, teks itu disebut autobiografi.\n\nCiri utama teks biografi:\n• Memakai kata ganti orang ketiga (ia, beliau, tokoh, atau nama aslinya).\n• Menyajikan fakta sejarah nyata (tempat/tanggal lahir, latar keluarga, pendidikan, karya, dan jasa).\n• Memuat kisah rintangan dan nilai keteladanan yang memotivasi pembaca.',
        highlights: [
          'Biografi: Riwayat Hidup Ditulis Orang Lain',
          'Autobiografi: Ditulis Sendiri oleh Tokoh',
          'Kata Ganti Orang Ketiga (Ia / Beliau)',
          'Berisi Fakta Nyata & Nilai Keteladanan',
        ],
        imageCaption: 'Kisah hidup nyata menyimpan teladan keberanian, keikhlasan, dan pengabdian',
      },
      {
        heading: '2. Tiga Struktur Utama Teks Biografi',
        body:
          'Teks biografi yang runtut dan menyentuh dibangun di atas tiga bagian utama:\n1. Orientasi: Mengenalkan identitas awal tokoh—nama lengkap, tempat dan tanggal lahir, latar keluarga, serta masa kecil atau pendidikannya.\n2. Peristiwa dan Masalah Penting: Menceritakan perjalanan karier, perjuangan, karya besar, sekaligus hambatan/tantangan berat yang dihadapi dan bagaimana tokoh mengatasinya.\n3. Reorientasi (Opsional / Simpulan): Berisi pandangan, kesan, simpulan akhir, atau warisan nilai keteladanan tokoh yang masih hidup hingga hari ini.',
        highlights: [
          '1. Orientasi (Identitas & Latar Awal)',
          '2. Peristiwa Penting (Perjuangan & Rintangan)',
          '3. Reorientasi (Simpulan & Warisan Nilai)',
        ],
        imageCaption: 'Tiga bagian struktur menyajikan alur kronologis yang mudah diikuti pembaca',
      },
      {
        heading: '3. Bacaan Contoh: "Ki Hajar Dewantara: Bapak Pendidikan Nasional"',
        body:
          '• Orientasi:\nRaden Mas Soewardi Soeryaningrat, yang kemudian dikenal sebagai Ki Hajar Dewantara, lahir di Yogyakarta pada 2 Mei 1889. Meskipun berasal dari lingkungan bangsawan Keraton Yogyakarta, ia memilih hidup sederhana dan membaur dengan rakyat biasa. Pada usia 40 tahun, ia menanggalkan gelar kebangsawanannya agar lebih dekat dengan masyarakat.\n\n• Peristiwa Penting:\nSetelah menamatkan pendidikan dasar Belanda dan sempat mengenyam pendidikan di Sekolah Dokter Bumiputera (STOVIA), ia terjun ke dunia jurnalistik dan aktif menyuarakan kritik terhadap kebijakan kolonial. Perjuangannya berlanjut di bidang pendidikan ketika ia mendirikan perguruan Taman Siswa pada 3 Juli 1922. Lembaga ini didirikan untuk memberikan hak pendidikan yang setara bagi kaum pribumi yang kala itu dibatasi oleh pemerintah Hindia Belanda.\n\n• Reorientasi:\nSemboyannya yang terkenal, Ing Ngarso Sung Tulodo, Ing Madyo Mangun Karso, Tut Wuri Handayani (di depan memberi teladan, di tengah membangun kemauan, di belakang memberi dorongan), hingga kini menjadi landasan filosofi pendidikan di Indonesia.',
        highlights: [
          'Lahir: Yogyakarta, 2 Mei 1889',
          'Pendiri Perguruan Taman Siswa (3 Juli 1922)',
          'Menanggalkan Gelar demi Dekat dengan Rakyat',
          'Semboyan Abadi: Tut Wuri Handayani',
        ],
        imageCaption: 'Semangat pendidikan Taman Siswa menyalakan harapan kesetaraan belajar bagi bangsa',
      },
      {
        heading: '4. Memetik Nilai Keteladanan & Kaidah Kebahasaan',
        body:
          'Dari biografi Ki Hajar Dewantara, kita menemukan teladan yang sangat relevan bagi pelajar:\n• Rendah hati dan tidak silau oleh gelar atau kemewahan.\n• Peduli pada hak pendidikan orang banyak.\n• Berani berpikir kritis demi kebenaran dan keadilan.\n\nDari segi kebahasaan, teks biografi kerap memakai: kata ganti orang ketiga (ia, beliau), kata kerja tindakan (mendirikan, menanggalkan, memperjuangkan), kata sifat penjelas karakter (sederhana, gigih, peduli), serta penanda urutan waktu (setelah, ketika, hingga kini).',
        highlights: [
          'Keteladanan: Rendah Hati, Berani & Peduli Sesama',
          'Kata Kerja Tindakan (Mendirikan, Menulis)',
          'Konjungsi Kronologis (Setelah, Ketika, Hingga)',
        ],
        imageCaption: 'Karakter unggul tokoh dapat dijadikan cermin sikap sehari-hari di sekolah',
      },
    ],
    artCards: [
      {
        badge: 'Struktur 1',
        title: 'Orientasi',
        detail: 'Identitas tokoh, tempat/tanggal lahir (2 Mei 1889), latar belakang keluarga, dan sikap masa muda.',
      },
      {
        badge: 'Struktur 2',
        title: 'Peristiwa Penting',
        detail: 'Perjuangan di STOVIA, jurnalistik, kritik kolonial, hingga pendirian Taman Siswa (3 Juli 1922).',
      },
      {
        badge: 'Struktur 3',
        title: 'Reorientasi',
        detail: 'Warisan pemikiran dan semboyan Ing Ngarso Sung Tulodo, Ing Madyo Mangun Karso, Tut Wuri Handayani.',
      },
    ],
    keyConcepts: [
      { term: 'Biografi', definition: 'Kisah riwayat hidup seorang tokoh nyata yang ditulis oleh orang lain untuk diteladani.' },
      { term: 'Autobiografi', definition: 'Kisah riwayat hidup yang ditulis langsung oleh tokoh tersebut menggunakan sudut pandang orang pertama (aku/saya).' },
      { term: 'Reorientasi', definition: 'Bagian penutup teks biografi berisi simpulan penulis, pandangan, dan warisan nilai tokoh.' },
      { term: 'Taman Siswa', definition: 'Lembaga pendidikan nasional yang didirikan Ki Hajar Dewantara pada 3 Juli 1922 di Yogyakarta.' },
      { term: 'Tut Wuri Handayani', definition: 'Semboyan pendidikan berarti "di belakang memberi dorongan" agar peserta didik tumbuh mandiri.' },
      { term: 'Konjungsi Kronologis', definition: 'Kata penghubung urutan waktu (lalu, kemudian, setelah itu, ketika, hingga kini).' },
    ],
    workedExample:
      'Cara Mengubah Fakta Biografi Menjadi Poin Keteladanan:\n• Fakta: "Pada usia 40 tahun, ia menanggalkan gelar kebangsawanannya agar lebih dekat dengan masyarakat."\n• Nilai Keteladanan: Kerendahan hati, kesetaraan sosial, serta ketulusan mengabdi tanpa membedakan status.',
    reflectionQuestions: [
      'Jelaskan perbedaan utama antara biografi dan autobiografi!',
      'Apa makna ketiga bagian semboyan pendidikan Ki Hajar Dewantara dalam kehidupanmu sebagai siswa?',
      'Sikap teladan mana dari Ki Hajar Dewantara yang paling ingin kamu terapkan di lingkungan sekolah? Berikan contoh nyatanya!',
    ],
    practiceTask:
      'Wawancarai 1 tokoh inspiratif di lingkungan sekitarmu (guru, orang tua, tokoh masyarakat, atau pelaku usaha daerah). Susunlah teks biografi singkat sepanjang 3 paragraf mengikuti struktur Orientasi, Peristiwa Penting, dan Reorientasi, lalu tutup dengan 2 nilai keteladanan yang bisa dicontoh teman-temanmu!',
  },

  // =========================================================================
  // BAB 6 — Teks Puisi
  // =========================================================================
  {
    id: 'ba-bindo-x-genap-bab6',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 6,
    chapterLabel: 'Bab 6 · Bahasa Indonesia X (Genap)',
    title: 'Berkarya dan Berekspresi melalui Puisi (Teks Puisi)',
    bookField: 'Bab 6',
    bookGrade: 'X',
    bookTheme: 'Bab 6 · Teks Puisi, Diksi, Majas & Rima',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Menyelami keindahan diksi, rima, citraan, majas, dan suasana melalui puisi "Pelita di Ruang Kelas" serta panduan menulis dan membaca puisi penuh penghayatan.',
    coverKey: 'bindo_x_genap_bab6',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian puisi dan unsur pembangunnya: diksi, majas, rima, citraan, nada, dan suasana.',
      'Menganalisis penggunaan majas (metafora) serta pola rima akhir pada puisi "Pelita di Ruang Kelas".',
      'Menemukan tema, pesan/amanat, dan suasana batin yang terbangun dalam sebuah puisi.',
      'Menulis puisi pendek yang indah dan membacakannya dengan penghayatan ekspresi serta intonasi tepat.',
    ],
    summary:
      'Hanya dalam sepuluh baris pendek, sebuah puisi mampu membuat kita terharu, merinding, dan mengingat jasa seorang guru seumur hidup! Mengapa kata-kata puisi begitu bertenaga? Karena penyair memilih setiap diksi, rima, majas, dan citraan dengan hati. Di bab ini, kamu diajak membedah puisi "Pelita di Ruang Kelas" lalu mencoba merangkai puisi karyamu sendiri.',
    sections: [
      {
        heading: '1. Hakikat Puisi: Padat Kata, Kaya Makna',
        body:
          'Puisi merupakan karya sastra yang mengutamakan keindahan diksi (pilihan kata), rima (persamaan bunyi), dan citraan (daya bayang indrawi) untuk menyampaikan gagasan, pengalaman, atau perasaan penyair secara padat.\n\nDua lapisan unsur pembangun puisi:\n• Unsur Fisik (yang tampak di teks): Diksi, rima, ritme/irama, majas (gaya bahasa kiasan), citraan, dan tipografi (tata letak bait).\n• Unsur Batin (yang dirasakan hati): Tema (gagasan pokok), rasa/sikap penyair, nada (cara penyair menyapa pembaca), suasana (emosi yang muncul di hati pembaca), dan amanat (pesan moral).',
        highlights: [
          'Unsur Fisik: Diksi · Rima · Majas · Citraan',
          'Unsur Batin: Tema · Rasa · Nada · Suasana · Amanat',
          'Padat Kata namun Menyimpan Makna Mendalam',
        ],
        imageCaption: 'Perpaduan bunyi kata dan imajinasi melahirkan getaran rasa dalam puisi',
      },
      {
        heading: '2. Bacaan Utama: Puisi "Pelita di Ruang Kelas"',
        body:
          'Bacalah puisi berikut perlahan dengan penghayatan, lalu rasakan bunyi rima akhirnya:\n\nDi papan tulis yang mulai memudar,  (a)\nkau goreskan aksara tanpa gentar.  (a)\nSuaramu mengalun memecah sunyi,  (b)\nmenanam benih ilmu di sanubari.  (b)\nTak kau hitung peluh yang jatuh,  (c)\nmeski langkah kaki kian rapuh.  (c)\nKau sulut lentera di dalam gulita,  (d)\nmenuntun kami mengejar cita.  (d)\nTerima kasih atas segala sabar,  (a)\njasamu abadi, takkan pernah pudar.  (a)',
        highlights: [
          'Tema: Penghormatan & Terima Kasih kepada Guru',
          'Rima Akhir Pasangan Berurutan (aa-bb-cc-dd-aa)',
          'Suasana: Haru, Hormat & Penuh Syukur',
        ],
        imageCaption: 'Lentera menyala di ruang kelas melambangkan ilmu dan bimbingan guru yang abadi',
      },
      {
        heading: '3. Membedah Majas, Diksi & Citraan',
        body:
          'Perhatikan bagaimana penyair memakai kiasan untuk menghidupkan gambar di benak pembaca:\n• Majas Metafora "menanam benih ilmu di sanubari": Ilmu dikiaskan seperti benih tanaman yang suatu hari tumbuh subur di dalam hati/pikiran murid.\n• Majas Metafora "sulut lentera di dalam gulita": Bimbingan guru diibaratkan menyalakan lampu penerang di tengah ketidaktahuan (gulita).\n• Citraan Penglihatan (Visual): "papan tulis yang mulai memudar", "lentera di dalam gulita".\n• Citraan Pendengaran (Auditif): "Suaramu mengalun memecah sunyi".\n• Citraan Gerak/Perabaan: "peluh yang jatuh", "langkah kaki kian rapuh".',
        highlights: [
          '"Benih Ilmu": Metafora Pengetahuan yang Tumbuh',
          '"Sulut Lentera": Metafora Harapan & Bimbingan',
          'Citraan: Visual · Auditif · Gerak',
        ],
        imageCaption: 'Majas dan citraan mengajak pembaca seolah melihat dan mendengar langsung adegan puisi',
      },
      {
        heading: '4. Panduan Menulis & Membacakan Puisi',
        body:
          'Ingin mencoba menulis puisi pertamamu? Ikuti 4 langkah mudah:\n1. Pilih Tema Dekat Hati: Orang tua, sahabat, alam Lampung, atau perjuangan mengejar mimpi.\n2. Kumpulkan Kata Kunci & Kiasan: Ubah kalimat biasa menjadi perumpamaan segar (contoh: "matahari pagi" → "cahaya emas pembuka hari").\n3. Atur Rima & Irama Bait: Susun agar enak diucapkan dan mengalir di telinga.\n4. Latih Pembacaan (Deklamasi): Perhatikan intonasi (naik–turun suara), jeda napas, pelafalan jelas, serta ekspresi wajah yang tulus sesuai suasana puisi.',
        highlights: [
          '1. Tentukan Tema & Perasaan Utama',
          '2. Olah Diksi & Majas Kiasan Segar',
          '3. Selaraskan Rima & Potongan Baris',
          '4. Deklamasi: Intonasi, Jeda & Ekspresi Tulus',
        ],
        imageCaption: 'Keindahan puisi makin terasa saat dibacakan dengan penghayatan yang jujur',
      },
    ],
    artCards: [
      {
        badge: 'Majas',
        title: 'Kiasan Metafora',
        detail: 'Ungkapan "menanam benih ilmu" dan "sulut lentera" membandingkan ilmu serta jasa guru dengan kehidupan dan cahaya.',
      },
      {
        badge: 'Rima',
        title: 'Bunyi Berpasangan',
        detail: 'Akhiran baris memudar–gentar, sunyi–sanubari, jatuh–rapuh, gulita–cita, sabar–pudar membentuk alunan merdu.',
      },
      {
        badge: 'Suasana',
        title: 'Haru & Syukur',
        detail: 'Diksi lembut namun kuat membangun rasa hormat mendalam terhadap kesabaran seorang pendidik.',
      },
    ],
    keyConcepts: [
      { term: 'Diksi', definition: 'Pilihan kata khas yang diseleksi penyair untuk menghadirkan ketepatan makna dan keindahan bunyi.' },
      { term: 'Rima', definition: 'Pengulangan persamaan bunyi yang teratur di akhir atau tengah baris puisi agar terdengar melodius.' },
      { term: 'Majas Metafora', definition: 'Gaya bahasa perbandingan langsung tanpa kata "seperti/bagai" (contoh: pelita, benih ilmu, gulita).' },
      { term: 'Citraan (Imaji)', definition: 'Pilihan kata yang membangkitkan pengalaman pancaindra pembaca: penglihatan, pendengaran, perabaan, gerak.' },
      { term: 'Suasana Puisi', definition: 'Perasaan atau keadaan jiwa pembaca yang timbul setelah membaca/mendengar puisi (haru, tenang, bersemangat).' },
      { term: 'Amanat', definition: 'Pesan moral atau ajakan kebaikan yang ingin disampaikan penyair lewat karya puisinya.' },
    ],
    workedExample:
      'Menerjemahkan Kalimat Biasa Menjadi Baris Puisi:\n• Kalimat Biasa: "Guru mengajar kami membaca supaya kami tidak bodoh dan punya masa depan."\n• Baris Puisi: "Kau sulut lentera di dalam gulita, / menuntun kami mengejar cita."',
    reflectionQuestions: [
      'Jelaskan makna majas metafora "menanam benih ilmu" dan "sulut lentera di dalam gulita" dalam puisi di atas!',
      'Sebutkan pasangan rima akhir yang terdapat pada puisi "Pelita di Ruang Kelas"!',
      'Suasana apa yang kamu rasakan saat membaca bait terakhir puisi tersebut? Mengapa demikian?',
    ],
    practiceTask:
      'Tulislah 1 puisi asli karyamu sendiri (minimal 2 bait, masing-masing 4 baris) bertema "Sekolahku", "Sahabat", atau "Alam Daerahku". Sisipkan minimal 2 majas kiasan dan pola rima yang serasi, lalu latih membacakannya di depan teman atau keluarga!',
  },

  // =========================================================================
  // BAB 7 — Teks Debat
  // =========================================================================
  {
    id: 'ba-bindo-x-genap-bab7',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 7,
    chapterLabel: 'Bab 7 · Bahasa Indonesia X (Genap)',
    title: 'Berdebat secara Logis dan Santun (Teks Debat)',
    bookField: 'Bab 7',
    bookGrade: 'X',
    bookTheme: 'Bab 7 · Teks Debat & Adu Argumentasi Logis',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Menguasai peran moderator, tim afirmasi, dan tim oposisi, membangun argumen berbasis bukti logis, serta bedah mosi "Penggunaan Ponsel Pintar di Lingkungan Sekolah".',
    coverKey: 'bindo_x_genap_bab7',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian debat, fungsi mosi, dan peran moderator, tim afirmasi, tim oposisi, serta tim netral.',
      'Membedakan argumen logis berbasis bukti dengan pernyataan emosional tanpa dasar.',
      'Menganalisis cara menyampaikan dukungan, sanggahan, dan simpulan dalam debat bermosi pendidikan.',
      'Menulis dan mempraktikkan teks debat menggunakan bahasa baku yang tegas, runtut, dan santun.',
    ],
    summary:
      'Debat bukanlah ajang adu emosi atau saling membentak! Debat adalah olahraga pikiran yang menguji kecermatanmu menyusun alasan logis, mendengar sudut pandang lawan secara adil, lalu menyanggahnya dengan bahasa baku yang santun. Di bab penutup kelas X ini, kamu akan membedah mosi hangat "Penggunaan Ponsel Pintar di Lingkungan Sekolah" bersama moderator, tim afirmasi, dan tim oposisi.',
    sections: [
      {
        heading: '1. Pengertian Debat & Empat Peran Utama',
        body:
          'Teks debat menyajikan adu argumentasi secara logis, sistematis, dan santun antara dua kubu yang berbeda pendapat terhadap satu topik permasalahan (mosi).\n\nUnsur dan peran penting di dalam forum debat:\n• Mosi: Pernyataan atau topik utama yang diperdebatkan (selalu mengundang pro dan kontra).\n• Moderator: Pemimpin jalannya debat yang membuka acara, menjaga netralitas, mengatur giliran serta waktu bicara.\n• Tim Afirmasi (Pro): Pihak yang menyetujui dan memperkuat mosi dengan alasan logis serta bukti.\n• Tim Oposisi (Kontra): Pihak yang menolak mosi sekaligus mengajukan argumen pembanding dan sanggahan terukur.\n• Notulis / Juri / Penonton: Mencatat poin utama dan menilai kekuatan alasan, kekompakan, serta kesantunan bahasa.',
        highlights: [
          'Mosi: Topik Utama yang Mengundang Pro & Kontra',
          'Moderator: Netral, Pengatur Waktu & Alur',
          'Afirmasi (Pro) vs Oposisi (Kontra)',
          'Fokus Menilai Logika, Bukan Emosi Pribadi',
        ],
        imageCaption: 'Forum debat sehat menyeimbangkan kekuatan bukti logis dan tata krama berpendapat',
      },
      {
        heading: '2. Bacaan Contoh: Mosi "Penggunaan Ponsel Pintar di Lingkungan Sekolah"',
        body:
          'Simak alur adu argumentasi berikut dengan cermat:\n\nModerator: "Selamat pagi. Topik debat kita hari ini adalah penggunaan ponsel pintar bagi siswa di sekolah. Tim afirmasi dipersilakan menyampaikan pendapatnya."\n\nTim Afirmasi: "Kami setuju ponsel pintar diperbolehkan di sekolah. Di era digital, ponsel memudahkan siswa mengakses sumber belajar daring, kamus digital, dan aplikasi kuis interaktif secara cepat."\n\nTim Oposisi: "Kami menolak mosi tersebut. Membawa ponsel justru memicu gangguan konsentrasi karena siswa lebih sering membuka media sosial atau gim saat jam pelajaran berlangsung. Selain itu, interaksi sosial antarsiswa di kelas menjadi berkurang."\n\nTim Afirmasi: "Gangguan tersebut dapat diatasi dengan aturan tegas, misalnya ponsel hanya boleh dikeluarkan atas izin guru saat materi membutuhkan pencarian daring."',
        highlights: [
          'Afirmasi: Sumber Belajar, Kamus Digital & Kuis',
          'Oposisi: Gangguan Fokus & Kurang Interaksi Sosial',
          'Sanggahan Solutif: Aturan Tegas & Izin Guru',
        ],
        imageCaption: 'Kedua tim menyampaikan alasan yang sama-sama logis dari sudut pandang berbeda',
      },
      {
        heading: '3. Struktur Argumen Kuat: Klaim + Alasan + Bukti',
        body:
          'Agar pendapatmu sulit dipatahkan dalam debat maupun esai argumentasi, biasakan menyusunnya dengan rumus tiga langkah:\n1. Klaim (Pernyataan Sikap): Nyatakan tegas setuju atau menolak mosi.\n2. Alasan Logis: Jelaskan mengapa hal tersebut baik atau berisiko (hubungan sebab–akibat).\n3. Bukti / Contoh Konkret: Sertakan data, pengamatan nyata di kelas, aturan sekolah, atau contoh penerapan yang terukur.\n\nSaat menyanggah lawan, dengarkan baik-baik dulu poinnya, akui hal yang wajar secara objektif, lalu berikan solusi atau sudut pandang baru tanpa nada merendahkan!',
        highlights: [
          'Klaim: Posisi Setuju / Menolak yang Tegas',
          'Alasan: Penjelasan Logis Sebab–Akibat',
          'Bukti: Data, Fakta Sekolah atau Contoh Nyata',
        ],
        imageCaption: 'Formula Klaim–Alasan–Bukti membuat argumen kokoh dan mudah dipahami audiens',
      },
      {
        heading: '4. Kaidah Bahasa Baku & Etika Berdebat',
        body:
          'Ciri kebahasaan debat yang elegan meliputi:\n• Bahasa Indonesia Baku: Gunakan kosakata resmi (mis. mengemukakan, menolak, memicu, berdasarkan, oleh karena itu).\n• Kalimat Logis & Ragam Hubung Kausal: Oleh sebab itu, dengan demikian, namun, sebaliknya, di sisi lain.\n• Etika Santun: Serang argumen atau idenya—jangan pernah menyerang pribadi lawan bicara! Tetap jabat tangan dan saling menghargai begitu debat selesai.',
        highlights: [
          'Konjungsi: Oleh Karena Itu · Namun · Sebaliknya',
          'Gunakan Bahasa Baku & Tempo Tenang',
          'Kritik Argumennya, Hormati Orangnya',
        ],
        imageCaption: 'Kedewasaan berpendapat terlihat dari bahasa baku dan penghormatan kepada lawan debat',
      },
    ],
    artCards: [
      {
        badge: 'Moderator',
        title: 'Pengatur Netral',
        detail: 'Membuka forum, memaparkan mosi, membagi giliran bicara adil, dan merangkum hasil akhir.',
      },
      {
        badge: 'Afirmasi (Pro)',
        title: 'Pendukung Mosi',
        detail: 'Menjelaskan manfaat, solusi pengaturan, dan bukti positif yang mendukung pernyataan mosi.',
      },
      {
        badge: 'Oposisi (Kontra)',
        title: 'Penentang Mosi',
        detail: 'Menyajikan risiko, dampak negatif, serta argumen pembanding logis guna menguji kekuatan mosi.',
      },
    ],
    keyConcepts: [
      { term: 'Mosi', definition: 'Pernyataan atau isu utama yang menjadi bahan perdebatan antara pihak pendukung dan penentang.' },
      { term: 'Tim Afirmasi', definition: 'Kubu pro dalam debat yang bertugas menyetujui dan membuktikan kebenaran pernyataan mosi.' },
      { term: 'Tim Oposisi', definition: 'Kubu kontra dalam debat yang bertugas menolak mosi sekaligus menyanggah argumen tim afirmasi.' },
      { term: 'Moderator', definition: 'Pemimpin diskusi debat yang bersikap netral dan bertugas mengatur ketertiban serta alokasi waktu.' },
      { term: 'Sanggahan (Rebuttal)', definition: 'Tanggapan logis yang melemahkan argumen lawan dengan bukti baru atau sudut pandang berbeda.' },
      { term: 'Argumen Logis', definition: 'Pendapat yang dibangun berdasarkan hubungan sebab–akibat masuk akal, bukan sekadar emosi.' },
    ],
    workedExample:
      'Mengubah Komentar Emosional Menjadi Argumen Debat Baku:\n• Kurang Tepat: "HP itu bikin rusuh banget, nggak setuju pokoknya!"\n• Argumen Logis Baku: "Kami menolak mosi tersebut karena penggunaan ponsel tanpa pengawasan berpotensi menurunkan fokus belajar dan mengurangi interaksi sosial siswa selama jam pelajaran."',
    reflectionQuestions: [
      'Jelaskan perbedaan tugas antara moderator, tim afirmasi, dan tim oposisi dalam sebuah debat!',
      'Argumen mana dari contoh mosi ponsel pintar di atas yang menurutmu paling kuat? Jelaskan alasan logisnya!',
      'Mengapa kita wajib menggunakan bahasa baku dan dilarang menyerang pribadi lawan saat berdebat?',
    ],
    practiceTask:
      'Pilih 1 mosi pendidikan berikut: (a) "Pekerjaan rumah (PR) wajib dikurangi agar siswa punya waktu istirahat cukup" atau (b) "Penggunaan seragam sekolah tetap diperlukan di jenjang SMA". Tulislah 1 paragraf argumen Tim Afirmasi, 1 paragraf argumen Tim Oposisi, dan 1 kalimat sanggahan solutif memakai rumus Klaim + Alasan + Bukti!',
  },
];
