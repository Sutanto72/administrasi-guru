import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Biologi Kelas XI Semester Genap
 * Mata Pelajaran: Biologi
 * Kelas XI · Fase F · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 * Tema Semester: Perlindungan Tubuh, Koordinasi Gerak, Hormon Reproduksi & Tumbuh Kembang
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 5: Sistem Pertahanan
 * - Bab 6: Mobilitas Manusia
 * - Bab 7: Hormon Reproduksi
 * - Bab 8: Tumbuh Kembang
 */
export const BIOLOGI_KELAS_XI_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 5 — Sistem Pertahanan
  // =========================================================================
  {
    id: 'ba-biologi-xi-genap-bab5',
    subjectName: 'Biologi',
    chapterNumber: 5,
    chapterLabel: 'Bab 5 · Biologi Kelas XI (Genap)',
    title: 'Sistem Pertahanan',
    bookField: 'Bab 5',
    bookGrade: 'XI',
    bookTheme: 'Bab 5 · Pertahanan Luar, Dalam, Sel Imun & Gangguan Kekebalan',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Mengulas cara tubuh menangkal bibit penyakit melalui barier luar dan dalam, sel imun spesifik, vaksinasi, serta berbagai gangguan sistem kekebalan tubuh.',
    coverKey: 'biologi_xi_genap_bab5',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XI',
    learningObjectives: [
      'Membedakan pertahanan nonspesifik eksternal (kulit, mukus) dan internal (fagosit, inflamasi).',
      'Menjelaskan peran antigen, antibodi, limfosit B (humoral), dan limfosit T (seluler).',
      'Menguraikan prinsip kerja vaksin dan sel memori dalam membentuk kekebalan aktif buatan.',
      'Mengidentifikasi penyebab serta dampak gangguan imun seperti alergi, autoimun, dan imunodefisiensi.',
    ],
    summary:
      'Setiap detik, ribuan bakteri dan virus mencoba menyusup ke tubuhmu. Untungnya, tubuh memiliki pasukan pertahanan berlapis yang luar biasa canggih — dari benteng kulit hingga sel memori imun yang sanggup mengenali musuh lama dalam hitungan detik!',
    sections: [
      {
        heading: '1. Pertahanan Nonspesifik Eksternal (Garis Depan)',
        body:
          'Garis pertahanan pertama bekerja menghadang semua jenis patogen tanpa memandang spesiesnya:\n• Fisik: lapisan epidermis kulit yang rapat dan berkeratin, rambut hidung, serta silia saluran napas yang menyapu debu keluar.\n• Kimiawi: enzim lisozim pada air mata dan air liur (merusak dinding sel bakteri), asam lambung (HCl) yang sangat asam, serta lendir (mukus) penjebak kuman.\n• Biologis: flora normal (bakteri baik di kulit dan usus) yang bersaing memperebutkan tempat dan nutrisi dengan patogen.',
        highlights: [
          'Fisik: Kulit, Rambut Hidung & Silia',
          'Kimiawi: Lisozim, Mukus & Asam HCl Lambung',
          'Biologis: Bakteri Baik (Flora Normal)',
        ],
        imageCaption: 'Kulit utuh dan lapisan lendir bekerja sebagai benteng utama yang mencegah kuman menembus darah',
      },
      {
        heading: '2. Pertahanan Nonspesifik Internal (Garis Kedua)',
        body:
          'Jika patogen berhasil menembus kulit yang terluka, pasukan lapis kedua langsung siaga:\n• Fagositosis: sel darah putih seperti neutrofil dan makrofag menelan serta menghancurkan kuman.\n• Reaksi Inflamasi (Peradangan): jaringan rusak melepas histamin → pembuluh darah melebar → area luka tampak merah, bengkak, hangat, dan nyeri agar sel imun cepat tiba.\n• Protein Antimikroba: interferon (peringatan antar-sel terhadap virus) dan protein komplemen (melubangi dinding bakteri).\n• Demam Ringan: kenaikan suhu tubuh memperlambat perbanyakan patogen sekaligus mempercepat kerja sel imun.',
        highlights: [
          'Makrofag & Neutrofil: Fagositosis Kuman',
          'Inflamasi: Merah, Bengkak, Hangat & Nyeri',
          'Interferon, Komplemen & Demam Terkendali',
        ],
        imageCaption: 'Peradangan di sekitar luka bukanlah kelemahan, melainkan tanda pasukan imun sedang bekerja keras',
      },
      {
        heading: '3. Imunitas Spesifik: Limfosit B, T & Vaksinasi',
        body:
          'Garis ketiga mengenali penanda khusus patogen yang disebut antigen secara sangat spesifik:\n• Imunitas Humoral (Limfosit B): saat teraktivasi antigen, sel B berubah menjadi sel plasma yang memproduksi antibodi (imunoglobulin berbentuk Y) untuk menetralkan dan menggumpalkan patogen di cairan tubuh.\n• Imunitas Seluler (Limfosit T): sel T sitotoksik langsung menghancurkan sel tubuh yang terinfeksi virus atau sel kanker, dibantu sel T penolong (Helper).\n• Vaksin & Sel Memori: vaksin mengenalkan patogen lemah/mati sehingga tubuh membangun sel memori B dan T. Saat patogen asli datang di masa depan, respons imun langsung jauh lebih cepat dan kuat.',
        highlights: [
          'Sel B (Humoral): Produksi Antibodi Berbentuk Y',
          'Sel T (Seluler): Hancurkan Sel Terinfeksi',
          'Vaksinasi: Melatih Sel Memori Tanpa Sakit Berat',
        ],
        imageCaption: 'Antibodi mengunci antigen musuh seperti kunci dan gembok sehingga mudah dilumpuhkan fagosit',
      },
      {
        heading: '4. Gangguan Sistem Kekebalan Tubuh',
        body:
          'Sistem imun yang tidak seimbang dapat memicu tiga jenis gangguan utama:\n• Hipersensitivitas (Alergi): reaksi berlebihan terhadap zat yang sebenarnya tidak berbahaya (alergen), seperti debu, serbuk sari, atau udang, akibat pelepasan histamin berlebih.\n• Penyakit Autoimun: sistem imun keliru menyerang sel sehat tubuh sendiri. Contoh: lupus (SLE), artritis reumatoid, dan diabetes tipe 1.\n• Imunodefisiensi: melemahnya kemampuan pertahanan tubuh, baik bawaan lahir maupun didapat seperti HIV/AIDS yang secara khusus menyerang sel T penolong (CD4).',
        highlights: [
          'Alergi: Reaksi Berlebihan terhadap Alergen',
          'Autoimun: Menyerang Jaringan Sendiri',
          'Imunodefisiensi: Pertahanan Melemah (mis. HIV)',
        ],
        imageCaption: 'Tidur cukup, gizi seimbang, olahraga, dan imunisasi menjaga sistem kekebalan tetap seimbang',
      },
    ],
    artCards: [
      {
        badge: 'Nonspesifik',
        title: 'Benteng Luar & Dalam',
        detail: 'Kulit, mukus, asam lambung, fagositosis, inflamasi, interferon, dan demam ringan.',
      },
      {
        badge: 'Spesifik',
        title: 'Limfosit B & Limfosit T',
        detail: 'Antibodi humoral dan serangan seluler presisi lengkap dengan ingatan imun jangka panjang.',
      },
      {
        badge: 'Kesehatan',
        title: 'Gangguan Kekebalan',
        detail: 'Membedakan alergi, penyakit autoimun, dan kondisi imunodefisiensi seperti HIV/AIDS.',
      },
    ],
    keyConcepts: [
      { term: 'Antigen', definition: 'Molekul asing (biasanya protein/polisakarida patogen) yang memicu respons imun.' },
      { term: 'Antibodi', definition: 'Protein pelindung berbentuk Y yang dihasilkan sel plasma untuk mengikat antigen spesifik.' },
      { term: 'Inflamasi', definition: 'Respons peradangan lokal untuk melokalisasi kuman dan mendatangkan sel darah putih.' },
      { term: 'Interferon', definition: 'Protein sinyal yang dilepas sel terinfeksi virus untuk melindungi sel sehat di sekitarnya.' },
      { term: 'Sel Memori', definition: 'Limfosit B dan T berumur panjang yang mengingat patogen agar respons berikutnya cepat.' },
      { term: 'Autoimun', definition: 'Kelainan ketika antibodi atau sel T salah mengenali jaringan tubuh sendiri sebagai musuh.' },
    ],
    workedExample:
      'Membandingkan Kekebalan Aktif vs Pasif:\n• Aktif Alami: sembuh dari cacar air (tubuh membuat antibodi & sel memori sendiri).\n• Aktif Buatan: imunisasi vaksin campak/hepatitis (tubuh dilatih membuat antibodi sendiri).\n• Pasif Alami: antibodi ibu mengalir ke bayi lewat plasenta dan ASI kolostrum (cepat melindungi, bersifat sementara).\n• Pasif Buatan: suntikan serum antibisa ular untuk netralisasi cepat racun.',
    reflectionQuestions: [
      'Mengapa seseorang jarang terkena penyakit cacar air untuk kedua kalinya seumur hidup?',
      'Apa bahayanya bagi kekebalan tubuh jika seseorang mengonsumsi antibiotik sembarangan saat terkena flu akibat virus?',
      'Mengapa penderita AIDS rentan terkena infeksi penyakit ringan yang biasanya tidak berbahaya bagi orang sehat?',
    ],
    practiceTask:
      'Susun poster/infografis ringkas satu halaman berjudul "3 Lapis Pasukan Imun Tubuhku" yang menggambarkan pertahanan luar, pertahanan dalam, serta kerja sel B dan sel T, ditambah 4 kebiasaan harian peningkat imunitas!',
  },

  // =========================================================================
  // BAB 6 — Mobilitas Manusia
  // =========================================================================
  {
    id: 'ba-biologi-xi-genap-bab6',
    subjectName: 'Biologi',
    chapterNumber: 6,
    chapterLabel: 'Bab 6 · Biologi Kelas XI (Genap)',
    title: 'Mobilitas Manusia',
    bookField: 'Bab 6',
    bookGrade: 'XI',
    bookTheme: 'Bab 6 · Sistem Saraf, Tulang, Otot & Kelainan Alat Gerak',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Mempelajari kerja sama saraf, otot, dan tulang dalam menghasilkan gerak sadar maupun refleks serta cara mencegah kelainan alat gerak.',
    coverKey: 'biologi_xi_genap_bab6',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XI',
    learningObjectives: [
      'Menguraikan struktur neuron dan membedakan lintasan impuls gerak sadar dengan gerak refleks.',
      'Mengklasifikasikan jenis tulang rangka serta macam-macam persendian tubuh manusia.',
      'Menjelaskan perbedaan tiga jenis otot, mekanisme kontraksi, serta kerja otot antagonis.',
      'Mengidentifikasi penyebab dan upaya pencegahan berbagai kelainan sistem gerak.',
    ],
    summary:
      'Dari mengayunkan langkah saat berlari hingga menarik tangan seketika saat menyentuh benda panas, setiap gerakan merupakan orkestra cepat antara saraf sebagai pengirim perintah, otot sebagai mesin penarik aktif, dan tulang sebagai pengungkit pasif!',
    sections: [
      {
        heading: '1. Sistem Saraf: Komando Cepat Gerak Sadar & Refleks',
        body:
          'Unit fungsional saraf adalah neuron (dendrit penerima, badan sel, dan akson bermielin penghantar impuls). Sistem saraf pusat terdiri dari otak dan sumsum tulang belakang:\n\n• Gerak Sadar (melalui otak): rangsang → reseptor → neuron sensorik → otak (pengolahan) → neuron motorik → efektor (otot).\n• Gerak Refleks (melalui sumsum tulang belakang — kilat!): rangsang → reseptor → neuron sensorik → sumsum tulang belakang (interneuron) → neuron motorik → efektor (otot). Contoh: menarik tangan dari setrika panas.',
        highlights: [
          'Neuron: Dendrit → Badan Sel → Akson',
          'Gerak Sadar: Dikendalikan Otak',
          'Gerak Refleks: Jalur Pintas Sumsum Tulang Belakang',
        ],
        imageCaption: 'Jalur sinyal saraf biru menghubungkan otak dan sumsum tulang belakang ke setiap otot penggerak',
      },
      {
        heading: '2. Rangka Tulang & Persendian (Alat Gerak Pasif)',
        body:
          'Tulang tidak dapat bergerak sendiri tanpa ditarik otot. Rangka 206 tulang dewasa terbagi menjadi rangka aksial (tengkorak, tulang belakang, dada, rusuk) dan apendikular (bahu, lengan, panggul, tungkai).\n\nPersendian menghubungkan antartulang:\n• Sinartrosis (sendi mati): tidak bergerak sama sekali (sutura tengkorak).\n• Amfiartrosis (sendi kaku): gerak sangat terbatas (antartulang belakang).\n• Diartrosis (sendi gerak): bebas bergerak berkat cairan sinovial dan tulang rawan — meliputi sendi engsel (siku), peluru (bahu), putar (leher), pelana (ibu jari), dan geser (pergelangan tangan).',
        highlights: [
          'Rangka Aksial (Sumbu) & Apendikular (Anggota Gerak)',
          'Sinartrosis (Mati) · Amfiartrosis (Kaku)',
          'Diartrosis: Engsel, Peluru, Putar, Pelana & Geser',
        ],
        imageCaption: 'Cairan sinovial di dalam kapsul sendi berfungsi layaknya pelumas mesin agar tulang tak bergesekan',
      },
      {
        heading: '3. Otot: Mesin Penggerak Aktif Tubuh',
        body:
          'Tiga jaringan otot memiliki peran khas:\n• Otot Rangka (lurik): sadar, inti banyak di tepi, melekat pada tulang.\n• Otot Polos: tidak sadar, berbentuk gelendong, melapisi organ dalam (usus, pembuluh darah).\n• Otot Jantung: tidak sadar, lurik bercabang, bekerja ritmis seumur hidup.\n\nSaat impuls saraf tiba, ion Ca²⁺ memicu pergeseran filamen aktin dan miosin dengan bantuan energi ATP sehingga otot memendek (kontraksi). Otot bekerja berpasangan secara antagonis (mis. bisep berkontraksi-trisep relaksasi saat menekuk siku) atau sinergis (searah, mis. otot antartulang rusuk).',
        highlights: [
          'Otot Rangka (Sadar), Polos & Jantung (Otonom)',
          'Kontraksi: Pergeseran Aktin–Miosin Berbantuan ATP',
          'Kerja Antagonis (Bisep–Trisep) & Sinergis',
        ],
        imageCaption: 'Otot bekerja dengan prinsip tarik-menarik — otot hanya bisa menarik, tidak bisa mendorong tulang',
      },
      {
        heading: '4. Kelainan Alat Gerak & Menjaga Ergonomi',
        body:
          'Gangguan sistem gerak dapat menimpa tulang, sendi, otot, maupun saraf:\n• Kelainan Tulang: fraktura (patah tulang), osteoporosis (pengeroposan akibat kurang kalsium/vitamin D), serta kelainan postur seperti skoliosis (melengkung ke samping/S), kifosis (membungkuk), dan lordosis (melengkung berlebih ke depan).\n• Kelainan Sendi & Otot: dislokasi, osteoartritis, kram/kejang otot, distrofi otot, dan tetanus.\n• Gangguan Saraf: stroke (terputusnya suplai darah otak) yang mengganggu kendali gerak.\n\nPencegahan: postur duduk tegak saat belajar, olahraga beban teratur, asupan kalsium-vitamin D, serta peregangan sebelum beraktivitas.',
        highlights: [
          'Postur: Skoliosis, Kifosis & Lordosis',
          'Osteoporosis, Fraktura & Kram Otot',
          'Pencegahan: Kalsium, Vitamin D, Ergonomi & Olahraga',
        ],
        imageCaption: 'Kebiasaan duduk tegak dan olahraga rutin menjaga kekuatan tulang serta kelenturan otot hingga usia lanjut',
      },
    ],
    artCards: [
      {
        badge: 'Koordinasi',
        title: 'Saraf & Refleks',
        detail: 'Membedakan jalur pengolahan perintah otak dan refleks cepat sumsum tulang belakang.',
      },
      {
        badge: 'Mekanisme',
        title: 'Sendi & Kontraksi Otot',
        detail: 'Jenis diartrosis serta kerja pasangan otot antagonis melalui pergeseran aktin–miosin.',
      },
      {
        badge: 'Pencegahan',
        title: 'Kelainan & Postur Sehat',
        detail: 'Mengenali osteoporosis, skoliosis, kifosis, lordosis, dan kram untuk hidup aktif aman.',
      },
    ],
    keyConcepts: [
      { term: 'Gerak Refleks', definition: 'Gerak cepat tak sadar yang diproses lewat sumsum tulang belakang demi keselamatan tubuh.' },
      { term: 'Diartrosis', definition: 'Sendi gerak bebas yang dilapisi tulang rawan hialin dan cairan sinovial.' },
      { term: 'Aktin & Miosin', definition: 'Dua filamen protein otot yang saling bergeser membentuk sarkomer saat otot berkontraksi.' },
      { term: 'Antagonis', definition: 'Pasangan otot yang bekerja berlawanan arah (satu berkontraksi, pasangannya relaksasi).' },
      { term: 'Osteoporosis', definition: 'Penurunan kepadatan tulang sehingga tulang rapuh dan mudah mengalami fraktura.' },
      { term: 'Skoliosis', definition: 'Kelainan tulang belakang yang melengkung ke arah kiri atau kanan menyerupai huruf S.' },
    ],
    workedExample:
      'Analisis Biomekanika — Menekuk & Meluruskan Lengan:\n• Saat mengangkat botol minum (fleksi): otak mengirim impuls → otot bisep berkontraksi (memendek dan menebal) → otot trisep relaksasi → sendi engsel siku menekuk ke atas.\n• Saat meletakkan botol (ekstensi): otot trisep berkontraksi → otot bisep relaksasi → lengan lurus kembali.',
    reflectionQuestions: [
      'Mengapa refleks menarik tangan dari api terasa selesai lebih cepat sebelum kita benar-benar sadar rasa sakitnya?',
      'Mengapa atlet lari maupun pemanjat tebing tetap membutuhkan pemanasan dan peregangan otot sebelum bertanding?',
      'Bagaimana cara duduk dan membawa tas ransel sekolah yang tepat agar terhindar dari risiko skoliosis dan kifosis?',
    ],
    practiceTask:
      'Amati 3 gerakan olahraga sederhana (misalnya melompat, menendang bola, dan push-up). Tuliskan sendi diartrosis apa yang berperan, pasangan otot antagonis yang bekerja, serta apakah gerakan tersebut gerak sadar atau refleks!',
  },

  // =========================================================================
  // BAB 7 — Hormon Reproduksi
  // =========================================================================
  {
    id: 'ba-biologi-xi-genap-bab7',
    subjectName: 'Biologi',
    chapterNumber: 7,
    chapterLabel: 'Bab 7 · Biologi Kelas XI (Genap)',
    title: 'Hormon Reproduksi',
    bookField: 'Bab 7',
    bookGrade: 'XI',
    bookTheme: 'Bab 7 · Kelenjar Endokrin, Siklus Hormon & Gangguan Reproduksi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Membahas peran hipotalamus, hipofisis, serta hormon reproduksi pada laki-laki, perempuan, kehamilan, dan gangguan kesehatan yang menyertainya.',
    coverKey: 'biologi_xi_genap_bab7',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XI',
    learningObjectives: [
      'Menjelaskan jalur pengaturan poros hipotalamus–hipofisis–gonad melalui GnRH, FSH, dan LH.',
      'Membandingkan fungsi hormon reproduksi utama pada laki-laki dan perempuan.',
      'Menguraikan fluktuasi hormon FSH, LH, estrogen, dan progesteron pada siklus menstruasi 28 hari.',
      'Mengidentifikasi gangguan hormonal reproduksi serta pentingnya literasi kesehatan reproduksi remaja.',
    ],
    summary:
      'Hormon adalah pembawa pesan kimiawi dalam darah yang mengatur perubahan besar tubuh saat pubertas hingga proses berlanjutnya generasi manusia. Di bab ini, kita memetakan cara kerja poros hipotalamus–hipofisis dan irama hormonal reproduksi secara ilmiah, rapi, dan bertanggung jawab.',
    sections: [
      {
        heading: '1. Poros Pengendali: Hipotalamus & Hipofisis',
        body:
          'Sistem reproduksi tidak bekerja sendiri, melainkan dipimpin dari dasar otak:\n• Hipotalamus memproduksi hormon pelepas GnRH (Gonadotropin-Releasing Hormone).\n• GnRH merangsang kelenjar hipofisis anterior (pituitari) melepaskan dua hormon gonadotropin utama:\n  – FSH (Follicle-Stimulating Hormone): memicu pematangan gamet (folikel ovarium atau sel sperma).\n  – LH (Luteinizing Hormone): memicu ovulasi pada perempuan dan produksi testosteron pada laki-laki.\nSistem ini dijaga oleh umpan balik negatif (negative feedback) agar kadar hormon selalu seimbang.',
        highlights: [
          'Hipotalamus: GnRH (Komando Utama)',
          'Hipofisis Anterior: FSH & LH',
          'Umpan Balik Negatif Menjaga Keseimbangan',
        ],
        imageCaption: 'Komunikasi berjenjang otak ke gonad memastikan kematangan organ reproduksi berjalan terukur',
      },
      {
        heading: '2. Hormon Reproduksi Laki-laki & Perempuan',
        body:
          'Pada Laki-laki (pusat di testis):\n• FSH merangsang sel Sertoli untuk mendukung spermatogenesis (pembentukan sperma).\n• LH merangsang sel Leydig menghasilkan Testosteron yang memicu ciri kelamin sekunder (suara memberat, otot berkembang, tumbuhnya rambut wajah) dan menjaga kesuburan.\n\nPada Perempuan (pusat di ovarium):\n• Estrogen: diproduksi folikel ovarium, memicu ciri kelamin sekunder serta menebalkan lapisan rahim (endometrium).\n• Progesteron: diproduksi korpus luteum setelah ovulasi, menjaga kesiapan dan ketebalan endometrium untuk kemungkinan kehamilan.',
        highlights: [
          'Laki-laki: FSH (Sertoli) & LH (Leydig → Testosteron)',
          'Estrogen: Ciri Sekunder & Penebalan Rahim',
          'Progesteron: Mempertahankan Endometrium',
        ],
        imageCaption: 'Setiap hormon memiliki reseptor spesifik di sel targetnya untuk mengatur perkembangan reproduksi',
      },
      {
        heading: '3. Siklus Menstruasi & Koordinasi Kehamilan',
        body:
          'Siklus menstruasi rata-rata 28 hari berlangsung dalam 4 fase berurutan:\n1) Menstruasi (hari 1–5): estrogen & progesteron turun drastis → peluruhan endometrium.\n2) Pra-ovulasi/Folikuler (hari 6–13): FSH naik mematangkan folikel → estrogen melonjak membangun kembali endometrium.\n3) Ovulasi (sekitar hari 14): lonjakan LH memicu pelepasan sel telur matang dari ovarium.\n4) Pasca-ovulasi/Luteal (hari 15–28): korpus luteum menghasilkan progesteron.\n\nJika terjadi pembuahan, embrio menghasilkan hCG (dasar uji tes kehamilan). Menjelang persalinan, Oksitosin memicu kontraksi rahim, sedangkan Prolaktin merangsang produksi ASI setelah bayi lahir.',
        highlights: [
          '4 Fase: Menstruasi → Folikuler → Ovulasi → Luteal',
          'Lonjakan LH Hari ke-14 Memicu Ovulasi',
          'hCG (Kehamilan), Oksitosin (Lahir), Prolaktin (ASI)',
        ],
        imageCaption: 'Irama naik-turun empat hormon menciptakan siklus bulanan yang presisi di tubuh perempuan',
      },
      {
        heading: '4. Gangguan Hormon & Kesehatan Reproduksi',
        body:
          'Ketidakseimbangan hormon dapat menimbulkan gangguan yang perlu dikenali secara ilmiah:\n• PCOS (Polycystic Ovary Syndrome): hormon androgen berlebih menyebabkan siklus haid tidak teratur dan munculnya kista kecil di ovarium.\n• Endometriosis: jaringan mirip dinding rahim tumbuh di luar rahim sehingga menimbulkan nyeri haid hebat.\n• Amenorea: tidak terjadinya menstruasi dalam waktu lama akibat gangguan hormon, stres berat, atau kekurangan gizi ekstrem.\n• Hipogonadisme: rendahnya produksi hormon testosteron atau estrogen.\n\nMenjaga pola makan bergizi, kebersihan organ intim, manajemen stres, tidur cukup, dan berkonsultasi dengan tenaga medis adalah langkah bijak merawat kesehatan reproduksi remaja.',
        highlights: [
          'PCOS, Endometriosis & Amenorea',
          'Hipogonadisme: Defisiensi Hormon Seks',
          'Pola Hidup Sehat & Konsultasi Medis',
        ],
        imageCaption: 'Edukasi ilmiah tentang hormon membantu remaja menjaga kesehatan tubuh dengan bijak dan percaya diri',
      },
    ],
    artCards: [
      {
        badge: 'Pusat',
        title: 'Poros Otak–Gonad',
        detail: 'Alur kendali GnRH dari hipotalamus menuju FSH dan LH di hipofisis anterior.',
      },
      {
        badge: 'Siklus',
        title: 'Menstruasi 28 Hari',
        detail: 'Interaksi presisi FSH, LH, estrogen, dan progesteron pada fase folikuler hingga luteal.',
      },
      {
        badge: 'Literasi',
        title: 'Gangguan & Pencegahan',
        detail: 'Memahami PCOS, endometriosis, amenorea, dan menjaga keseimbangan hormon remaja.',
      },
    ],
    keyConcepts: [
      { term: 'GnRH', definition: 'Hormon dari hipotalamus yang memerintahkan hipofisis melepas FSH dan LH.' },
      { term: 'Testosteron', definition: 'Hormon androgen utama laki-laki dari sel Leydig pengatur spermatogenesis & ciri sekunder.' },
      { term: 'Estrogen', definition: 'Hormon ovarium yang memicu perkembangan ciri sekunder perempuan dan menebalkan endometrium.' },
      { term: 'Ovulasi', definition: 'Peristiwa pelepasan oosit sekunder matang dari folikel ovarium akibat lonjakan LH.' },
      { term: 'hCG', definition: 'Hormon yang diproduksi jaringan embrio awal untuk mempertahankan korpus luteum saat hamil.' },
      { term: 'Endometriosis', definition: 'Kondisi tumbuhnya jaringan pelapis rahim di luar rongga rahim yang memicu nyeri.' },
    ],
    workedExample:
      'Membaca Grafik Hormon — Mengapa Tes Kehamilan Positif?\nNormalnya, jika tidak terjadi pembuahan, korpus luteum menyusut di akhir fase luteal sehingga progesteron turun dan terjadilah menstruasi. Saat pembuahan berhasil, embrio menempel di endometrium dan segera melepaskan hormon hCG. Hormon hCG menjaga korpus luteum tetap memproduksi progesteron sehingga endometrium bertahan dan kehamilan berlanjut.',
    reflectionQuestions: [
      'Apa akibatnya pada siklus ovarium jika kelenjar hipofisis gagal melepaskan lonjakan LH pada pertengahan siklus?',
      'Mengapa stres kronis dan diet terlalu ketat dapat menyebabkan gangguan siklus menstruasi (amenorea)?',
      'Jelaskan perbedaan peran hormon oksitosin dan prolaktin setelah proses persalinan!',
    ],
    practiceTask:
      'Gambar ulang grafik sederhana siklus menstruasi 28 hari (sumbu X: hari 1–28, sumbu Y: kadar relatif hormon) dengan membedakan warna kurva FSH, LH, Estrogen, dan Progesteron, lalu beri penanda di titik puncak ovulasi!',
  },

  // =========================================================================
  // BAB 8 — Tumbuh Kembang
  // =========================================================================
  {
    id: 'ba-biologi-xi-genap-bab8',
    subjectName: 'Biologi',
    chapterNumber: 8,
    chapterLabel: 'Bab 8 · Biologi Kelas XI (Genap)',
    title: 'Tumbuh Kembang',
    bookField: 'Bab 8',
    bookGrade: 'XI',
    bookTheme: 'Bab 8 · Tumbuhan, Hewan, Manusia & Faktor Penentu',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Mengkaji fase pertumbuhan dan perkembangan pada tumbuhan, hewan, serta manusia beserta faktor internal dan eksternal yang memengaruhinya.',
    coverKey: 'biologi_xi_genap_bab8',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XI',
    learningObjectives: [
      'Membedakan konsep pertumbuhan (kuantitatif, ireversibel) dan perkembangan (kualitatif).',
      'Menjelaskan perkecambahan epigeal/hipogeal, pertumbuhan primer/sekunder, serta fitohormon tumbuhan.',
      'Membandingkan tahapan tumbuh kembang hewan melalui metamorfosis sempurna dan tidak sempurna.',
      'Menganalisis tahapan tumbuh kembang manusia beserta pengaruh faktor internal dan eksternal.',
    ],
    summary:
      'Dari sebutir biji kacang hijau menjadi pohon rindang, ulat kecil bermetamorfosis menjadi kupu-kupu cantik, hingga seorang bayi bertumbuh menjadi remaja pembelajar — kehidupan selalu bergerak maju menuju kedewasaan! Bab penutup ini merangkum pola dan faktor penentu tumbuh kembang makhluk hidup.',
    sections: [
      {
        heading: '1. Hakikat Pertumbuhan vs Perkembangan',
        body:
          'Meski selalu berjalan beriringan, keduanya memiliki makna ilmiah berbeda:\n\n• Pertumbuhan: proses pertambahan ukuran, volume, massa, dan jumlah sel yang bersifat kuantitatif (bisa diukur angka, mis. cm atau kg) serta ireversibel (tidak kembali ke ukuran semula).\n• Perkembangan: proses perubahan struktur dan pematangan fungsi organ menuju kedewasaan yang bersifat kualitatif (tidak dapat diukur dengan penggaris), contohnya tumbuhan mulai berbunga, ulat berubah jadi kupu-kupu, atau manusia memasuki pubertas dan kematangan berpikir.',
        highlights: [
          'Pertumbuhan: Kuantitatif & Ireversibel',
          'Perkembangan: Kualitatif Menuju Kedewasaan',
          'Berjalan Bersamaan Sepanjang Siklus Hidup',
        ],
        imageCaption: 'Bertambah tinggi adalah pertumbuhan; munculnya bunga dan buah pertama adalah perkembangan',
      },
      {
        heading: '2. Tumbuh Kembang Tumbuhan & Fitohormon',
        body:
          'Dimulai dari perkecambahan biji setelah menyerap air (imbibisi):\n• Epigeal: kotiledon terangkat ke atas permukaan tanah (contoh: kacang hijau).\n• Hipogeal: kotiledon tetap berada di dalam tanah (contoh: jagung, kacang kapri).\n\nSetelah berkecambah, terjadi pertumbuhan primer (memanjang di ujung akar/batang oleh meristem apikal) dan sekunder (melebar oleh kambium). Proses ini diatur fitohormon:\n• Auksin (pemanjangan sel & dominansi apikal) · Giberelin (mematahkan dormansi biji & memperbesar buah) · Sitokinin (pembelahan sel & menunda penuaan) · Asam Absisat (menghambat tumbuh saat kekeringan) · Etilen (pematangan buah).',
        highlights: [
          'Epigeal (Kotiledon Naik) vs Hipogeal (Tetap di Tanah)',
          'Primer (Memanjang) & Sekunder (Melebar/Kambium)',
          'Fitohormon: Auksin, Giberelin, Sitokinin, ABA & Etilen',
        ],
        imageCaption: 'Cahaya, air, suhu, serta keseimbangan fitohormon menentukan kecepatan berkecambah dan berbuah',
      },
      {
        heading: '3. Tumbuh Kembang Hewan: Embrio & Metamorfosis',
        body:
          'Pertumbuhan hewan dibagi menjadi fase embrionik (zigot → morula → blastula → gastrula → diferensiasi organ) dan pasca-embrionik (regenerasi dan metamorfosis).\n\n• Metamorfosis Sempurna (Holometabola): melewati 4 tahap jelas yaitu telur → larva → pupa (kepompong) → imago (dewasa). Contoh: kupu-kupu, nyamuk, lebah.\n• Metamorfosis Tidak Sempurna (Hemimetabola): tanpa tahap pupa, hanya telur → nimfa (mirip dewasa berukuran kecil) → imago. Contoh: belalang, kecoa, capung.\n• Pada amfibi (katak): berudu bernapas dengan insang lalu mengalami perubahan organ menjadi katak dewasa berparu-paru.',
        highlights: [
          'Fase Embrio: Zigot → Morula → Blastula → Gastrula',
          'Sempurna: Telur → Larva → Pupa → Imago',
          'Tidak Sempurna: Telur → Nimfa → Imago',
        ],
        imageCaption: 'Tahap pupa pada kupu-kupu menjadi ruang perombakan total tubuh larva menjadi imago bersayap',
      },
      {
        heading: '4. Tumbuh Kembang Manusia & Faktor Penentunya',
        body:
          'Siklus hidup manusia melalui beberapa fase: bayi & balita (pertumbuhan otak sangat pesat) → anak-anak (motorik dan sosial) → remaja/pubertas (lonjakan pertumbuhan & pematangan reproduksi oleh hormon) → dewasa (puncak kematangan fisik/mental) → lanjut usia (penurunan bertahap fungsi organ).\n\nFaktor yang memengaruhi seluruh makhluk hidup:\n• Internal (dalam): gen (pewarisan sifat dasar) dan hormon (auksin/giberelin pada tumbuhan; GH, tiroksin, testosteron/estrogen pada manusia).\n• Eksternal (luar): nutrisi/hara seimbang, air, oksigen, cahaya, suhu, kelembapan, aktivitas fisik, serta lingkungan sosial-kesehatan yang mendukung.',
        highlights: [
          'Fase: Bayi → Anak → Remaja → Dewasa → Lansia',
          'Internal: Gen & Keseimbangan Hormon',
          'Eksternal: Nutrisi, Cahaya, Air, Suhu & Lingkungan',
        ],
        imageCaption: 'Potensi genetik hanya tercapai optimal jika didukung nutrisi, istirahat, dan lingkungan sehat',
      },
    ],
    artCards: [
      {
        badge: 'Tumbuhan',
        title: 'Perkecambahan & Fitohormon',
        detail: 'Perbedaan epigeal dan hipogeal serta koordinasi auksin, giberelin, sitokinin, ABA, dan etilen.',
      },
      {
        badge: 'Hewan',
        title: 'Embrio & Metamorfosis',
        detail: 'Perkembangan morula–gastrula serta perbedaan metamorfosis sempurna dan tidak sempurna.',
      },
      {
        badge: 'Manusia',
        title: 'Fase Hidup & Faktor',
        detail: 'Dari bayi hingga lansia yang ditentukan interaksi gen, hormon, nutrisi, dan lingkungan.',
      },
    ],
    keyConcepts: [
      { term: 'Imbibisi', definition: 'Penyerapan air oleh biji kering yang memicu aktifnya enzim perkecambahan.' },
      { term: 'Epigeal', definition: 'Tipe perkecambahan dengan kotiledon terangkat di atas tanah akibat pemanjangan hipokotil.' },
      { term: 'Etiolasi', definition: 'Pertumbuhan batang sangat cepat namun pucat dan lemah akibat kurang cahaya (auksin tak terurai).' },
      { term: 'Gastrulasi', definition: 'Tahap embrionik pembentukan tiga lapisan jaringan (ektoderm, mesoderm, endoderm).' },
      { term: 'Holometabola', definition: 'Metamorfosis sempurna empat tahap yang ditandai adanya fase pupa/kepompong.' },
      { term: 'Fitohormon', definition: 'Senyawa organik pengatur pertumbuhan dan perkembangan pada tubuh tumbuhan.' },
    ],
    workedExample:
      'Analisis Percobaan — Mengapa Kecambah di Tempat Gelap Lebih Tinggi?\nBiji kacang hijau ditanam di dua kondisi (terang vs gelap). Setelah 6 hari, kecambah di tempat gelap lebih tinggi namun batangnya pucat dan kurus (etiolasi).\nPenjelasan: Hormon auksin yang memicu pemanjangan sel rusak/terhambat oleh cahaya matahari. Di tempat gelap, auksin bekerja maksimal sehingga batang memanjang cepat, tetapi klorofil gagal terbentuk sempurna sehingga daun tampak kuning pucat.',
    reflectionQuestions: [
      'Mengapa pertumbuhan bersifat ireversibel, sedangkan jumlah daun atau massa buah bisa menurun saat musim kemarau?',
      'Bagaimana cara petani atau pedagang buah memanfaatkan gas etilen untuk mempercepat pematangan pisang?',
      'Menurutmu, mengapa pemenuhan gizi seimbang pada 1.000 hari pertama kehidupan manusia sangat menentukan kualitas masa dewasa?',
    ],
    practiceTask:
      'Tanam 6 biji kacang hijau di dua gelas plastik berkapas basah: Gelas A di dekat jendela bercahaya, Gelas B di dalam kardus tertutup. Ukur tinggi rata-rata batang setiap hari selama 7 hari, catat warna daunnya, lalu buat grafik pertumbuhan dan kesimpulannya!',
  },
];
