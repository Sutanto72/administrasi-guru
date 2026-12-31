import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — Bahasa Indonesia Kelas XII Semester Genap
 * Mata Pelajaran: Bahasa Indonesia
 * Kelas XII · Fase F · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 tema/BAB utama Semester 2:
 * - Bab 4: Menyampaikan Opini tentang Perundungan (Cerpen, Penokohan via Dialog/Tindakan/Latar & Opini Empatik)
 * - Bab 5: Mengungkapkan Kekaguman dalam Narasi Kearifan Lokal (Fakta, Fiksi, Opini, Asumsi & Uji Keakuratan Data)
 * - Bab 6: Menulis Praktik Baik dan Cerita tentang Lingkungan (Dokumentasi Best Practice & Penulisan Sistematis)
 */
export const BAHASA_INDONESIA_KELAS_XII_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 4 — Menyampaikan Opini tentang Perundungan
  // =========================================================================
  {
    id: 'ba-bindo-xii-genap-bab4',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · Bahasa Indonesia XII (Genap)',
    title: 'Menyampaikan Opini tentang Perundungan',
    bookField: 'Bab 4',
    bookGrade: 'XII',
    bookTheme: 'Bab 4 · Cerpen, Analisis Watak & Opini Anti-Perundungan',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Menganalisis perwatakan tokoh melalui dialog, tindakan, dan penggambaran latar pada cerpen bertema perundungan serta menyusun teks opini empatik yang kritis dan membangun.',
    coverKey: 'bindo_xii_genap_bab4',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XII',
    learningObjectives: [
      'Menganalisis watak dan perubahan batin tokoh dalam cerpen bertema perundungan melalui dialog, tindakan, dan penggambaran latar.',
      'Memahami berbagai bentuk perundungan (fisik, verbal, sosial, dan siber/digital) beserta dampak psikologisnya bagi korban.',
      'Menyusun argumen opini yang berempati, santun, dan berbasis fakta guna menolak segala bentuk perundungan di sekolah.',
      'Menulis surat atau esai opini persuasif untuk mengajak seluruh warga sekolah membangun ruang belajar yang aman dan suportif.',
    ],
    summary:
      'Perundungan (bullying) tidak selalu berupa kekerasan fisik; terkadang ia bersembunyi di balik ejekan bernada "bercanda", pengucilan diam-diam, atau komentar kejam di ruang digital! Melalui cerita pendek dan teks informasi di bab ini, kamu akan menyelami perasaan tokoh lewat dialog, tindakan, dan latar suasana—lalu belajar menyuarakan opini yang berani, tegas menolak perundungan, namun tetap santun dan solutif.',
    sections: [
      {
        heading: '1. Memahami Perundungan & Dampak Nyatanya',
        body:
          'Perundungan adalah tindakan menyakiti, merendahkan, atau mengintimidasi seseorang secara sengaja dan berulang dengan ketimpangan kekuatan.\n\nEmpat Bentuk Perundungan yang Perlu Dikenali:\n• Perundungan Fisik: Mendorong, memukul, merusak barang, atau menghadang jalan.\n• Perundungan Verbal: Mengejek penampilan, memanggil dengan julukan menyakitkan, atau mempermalukan di depan umum.\n• Perundungan Sosial (Relasional): Sengaja mengucilkan dari kelompok, menyebarkan gosip, atau memengaruhi teman lain agar menjauhi korban.\n• Perundungan Siber (Cyberbullying): Mengunggah foto memalukan, menulis komentar kebencian, atau mengirim pesan ancaman lewat media sosial.',
        highlights: [
          'Fisik · Verbal · Sosial · Siber',
          'Disengaja, Berulang & Ada Ketimpangan Kuasa',
          'Bercanda yang Menyakiti Bukanlah Lelucon',
        ],
        imageCaption: 'Mengenali ragam bentuk perundungan adalah langkah awal menciptakan sekolah yang aman',
      },
      {
        heading: '2. Analisis Perwatakan Tokoh: Dialog, Tindakan & Latar',
        body:
          'Dalam karya sastra seperti cerpen, pengarang jarang langsung menyebutkan watak tokoh; pembaca diajak menafsirkan lewat tiga petunjuk dramatik:\n\n• Melalui Dialog (Ucapan): Pilihan kata kasar atau merendahkan menyingkap sifat tokoh perundung, sementara kalimat menenangkan mencerminkan tokoh berempati.\n• Melalui Tindakan & Reaksi: Apakah seorang saksi hanya diam tertawa, memilih menghindar, atau berani mendampingi korban?\n• Melalui Penggambaran Latar: Lorong kelas yang lengang dan muram mempertegas rasa kesepian korban, sedangkan halaman sekolah yang cerah dan ramai dapat menandakan hadirnya dukungan persahabatan.',
        highlights: [
          'Dialog: Pilihan Kata & Nada Bicara Tokoh',
          'Tindakan: Sikap Nyata Korban, Pelaku & Saksi',
          'Latar: Suasana Ruang Menggema Emosi Batin',
        ],
        imageCaption: 'Membaca gerak-gerik tokoh dan suasana latar melatih kepekaan empati pembaca',
      },
      {
        heading: '3. Bacaan Mini: "Kursi di Dekat Jendela"',
        body:
          'Simak penggalan cerpen reflektif berikut:\n\n"Bel istirahat baru berbunyi, tetapi kantin terasa begitu jauh bagi Ardi. Di grup kelas semalam, tangkapan layar presentasinya yang terselip salah ketik dijadikan bahan olokan panjang. Kini setiap kali ia melintas, tawa pelan merayap dari meja belakang.\nDi koridor yang sepi itu, Ardi memilih menunduk menatap tali sepatunya. Namun tiba-tiba sebuah kotak bekal diletakkan di sebelah bukunya.\n\'Eh, tadi idemu soal grafik lingkungan itu paling keren, lho. Kalau cuma salah ketik, nanti kita betulkan bareng,\' ucap Nadia dengan nada tenang sambil duduk di kursi kosong di sampingnya.\nTawa di meja belakang perlahan padam. Untuk pertama kalinya pekan itu, angin dari jendela terasa hangat."',
        highlights: [
          'Latar Suasana: Dari Tegang-Sepi menjadi Hangat',
          'Tindakan Nadia: Menjadi Saksi Peduli (Upstander)',
          'Amanat: Satu Suara Empati Mematahkan Olokan',
        ],
        imageCaption: 'Keberanian menjadi saksi peduli (upstander) menghadirkan harapan bagi teman yang tersisih',
      },
      {
        heading: '4. Menyusun Opini Anti-Perundungan yang Tegas & Santun',
        body:
          'Ketika menulis artikel opini tentang perundungan, sampaikan sikap yang jernih tanpa membalas dengan kebencian:\n• Tesis Jelas: Nyatakan posisi tegas bahwa setiap pelajar berhak atas lingkungan belajar bebas rasa takut.\n• Alasan & Data Pendukung: Jelaskan dampak akademik dan kesehatan mental korban serta peran penting saksi peduli (upstander).\n• Solusi Konkret: Ajak membangun budaya saling menghormati, berani melapor ke guru BK atau wali kelas, serta menjaga etika berkomentar di ruang digital.',
        highlights: [
          'Tesis Tegas Menolak Segala Bentuk Perundungan',
          'Didukung Empati & Alasan Logis',
          'Tawarkan Solusi & Dukungan bagi Korban',
        ],
        imageCaption: 'Opini yang jernih mengajak semua pihak berperan aktif merawat ruang aman bersama',
      },
    ],
    artCards: [
      {
        badge: 'Kesadaran',
        title: 'Empat Bentuk Bullying',
        detail: 'Fisik, verbal, sosial, dan perundungan siber beserta dampaknya pada kesehatan mental.',
      },
      {
        badge: 'Sastra',
        title: 'Analisis Watak',
        detail: 'Membaca karakter tokoh lewat dialog, tindakan nyata, dan atmosfer latar cerita.',
      },
      {
        badge: 'Aksi',
        title: 'Opini Solutif',
        detail: 'Menulis tanggapan tegas, santun, dan membangun untuk budaya saling mendukung.',
      },
    ],
    keyConcepts: [
      { term: 'Perundungan (Bullying)', definition: 'Perilaku menyakiti atau merendahkan seseorang secara sengaja, berulang, dan tidak seimbang.' },
      { term: 'Upstander', definition: 'Saksi yang tidak diam saat melihat perundungan, melainkan memberi dukungan atau melapor dengan aman.' },
      { term: 'Bystander', definition: 'Saksi yang menyaksikan kejadian perundungan tetapi cenderung memilih diam atau menonton.' },
      { term: 'Cyberbullying', definition: 'Perundungan yang dilakukan melalui perangkat digital, pesan instan, atau media sosial.' },
      { term: 'Penokohan Dramatik', definition: 'Pengungkapan watak tokoh secara tersirat melalui ucapan, perbuatan, ekspresi, dan latar.' },
      { term: 'Teks Opini', definition: 'Tulisan berisi pandangan pribadi penulis atas isu sosial yang diperkuat alasan dan bukti logis.' },
    ],
    workedExample:
      'Analisis Perwatakan dari "Kursi di Dekat Jendela":\n• Tokoh Nadia: Ramah, peduli, dan berani (tampak dari tindakannya menemani Ardi serta kalimat dialog yang menghargai karya Ardi).\n• Peran Latar: Koridor sepi mencerminkan keterasingan Ardi, sedangkan "angin dari jendela terasa hangat" menandakan rasa lega saat mendapat dukungan.',
    reflectionQuestions: [
      'Menurutmu, mengapa perundungan verbal dan siber sering tidak disadari pelakunya padahal dampaknya mendalam?',
      'Kalimat mana dari penggalan "Kursi di Dekat Jendela" yang paling jelas menunjukkan perubahan suasana batin Ardi?',
      'Langkah aman apa yang bisa kamu ambil bila melihat temanmu mengalami pengucilan di kelas atau grup chat?',
    ],
    practiceTask:
      'Tulislah 1 artikel opini singkat (3–4 paragraf) bertema "Membangun Sekolah Bebas Perundungan Dimulai dari Keberanian Kecil". Pastikan memuat pernyataan sikap jelas, minimal 2 alasan/bukti logis, serta ajakan solusi konkret. Lampirkan pula analisis singkat (3–4 kalimat) mengenai satu tokoh peduli dari cerpen/film bertema persahabatan yang kamu ketahui!',
  },

  // =========================================================================
  // BAB 5 — Mengungkapkan Kekaguman dalam Narasi Kearifan Lokal
  // =========================================================================
  {
    id: 'ba-bindo-xii-genap-bab5',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 5,
    chapterLabel: 'Bab 5 · Bahasa Indonesia XII (Genap)',
    title: 'Mengungkapkan Kekaguman dalam Narasi Kearifan Lokal',
    bookField: 'Bab 5',
    bookGrade: 'XII',
    bookTheme: 'Bab 5 · Kearifan Lokal, Fakta–Fiksi–Opini–Asumsi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Menyelami kekayaan budaya dan kearifan lokal Nusantara melalui teks narasi dan informasi, melatih pemilahan fakta, fiksi, opini, dan asumsi, serta menguji keakuratan data lintas sumber.',
    coverKey: 'bindo_xii_genap_bab5',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XII',
    learningObjectives: [
      'Mengidentifikasi nilai luhur dan pesan pelestarian dalam teks narasi maupun informasi bertema kearifan lokal Nusantara.',
      'Membedakan secara tepat pernyataan berupa fakta, fiksi, opini, dan asumsi dalam bacaan kebudayaan.',
      'Menguji keakuratan data kebudayaan (asal daerah, fungsi tradisi, istilah adat) dengan merujuk pada berbagai sumber resmi.',
      'Menulis esai atau narasi reflektif yang mengungkapkan kekaguman terhadap kearifan lokal daerah secara autentik dan akurat.',
    ],
    summary:
      'Dari filosofi rumah panggung tahan gempa, tradisi gotong royong panen, tenun dan tapis penuh simbol, hingga musik bambu yang mengalun selaras dengan alam—kearifan lokal Indonesia adalah harta pengetahuan yang hidup! Namun saat menuliskannya, rasa kagum tetap perlu dibarengi ketelitian: mana yang fakta sejarah, mana unsur fiksi/mitos, mana opini penulis, dan mana sekadar asumsi? Mari kita asah keterampilan itu di bab ini!',
    sections: [
      {
        heading: '1. Menemukan Kekayaan Nilai dalam Kearifan Lokal',
        body:
          'Kearifan lokal adalah pengetahuan, tradisi, tata nilai, dan praktik hidup bijak masyarakat setempat yang diwariskan lintas generasi untuk menjaga harmoni antara manusia, sesama, dan alam.\n\nWujud Kearifan Lokal yang Dekat dengan Kita:\n• Arsitektur & Lingkungan: Rumah adat panggung yang sejuk, lumbung pangan desa, atau hutan larangan adat.\n• Seni & Kerajinan: Tenun, batik, tapis Lampung, ukiran kayu, serta alat musik bambu seperti angklung dan gamolan.\n• Tradisi Sosial: Gotong royong, musyawarah adat, pepatah lokal, dan keramahtamahan menyambut tamu.',
        highlights: [
          'Harmoni Manusia, Masyarakat & Alam',
          'Arsitektur, Seni Kriya & Musik Tradisi',
          'Warisan Pengetahuan Lintas Generasi',
        ],
        imageCaption: 'Kearifan lokal menyimpan solusi cerdas masyarakat adat dalam merawat alam dan persaudaraan',
      },
      {
        heading: '2. Membedakan Fakta, Fiksi, Opini, dan Asumsi',
        body:
          'Dalam bacaan kebudayaan dan narasi kearifan lokal, empat jenis pernyataan berikut kerap hadir berdampingan. Kenali perbedaannya dengan jernih:\n\n• Fakta: Pernyataan nyata yang dapat diverifikasi dengan data atau pengamatan langsung (mis. "Kain tapis dibuat dari benang kapas yang disulam dengan benang emas.").\n• Fiksi: Unsur rekaan, legenda, atau imajinasi sastrawi yang tidak dimaksudkan sebagai catatan historis harfiah (mis. kisah naga penjaga mata air desa dalam cerita rakyat).\n• Opini: Penilaian atau rasa kagum subjektif penulis (mis. "Motif sulaman tapis adalah karya seni paling anggun di Nusantara.").\n• Asumsi: Dugaan sementara yang belum dibuktikan oleh data memadai (mis. "Generasi muda pasti sudah tidak tertarik lagi mempelajari tradisi leluhur.").',
        highlights: [
          'Fakta: Terbukti & Terverifikasi Nyata',
          'Fiksi: Imajinasi / Cerita Rakyat',
          'Opini: Penilaian Subjektif · Asumsi: Dugaan Belum Teruji',
        ],
        imageCaption: 'Memilah fakta, fiksi, opini, dan asumsi menjaga keseimbangan rasa kagum dan kejujuran data',
      },
      {
        heading: '3. Menguji Keakuratan Data Budaya Lintas Sumber',
        body:
          'Saat menulis tentang adat atau warisan budaya, kekeliruan kecil dapat mencederai makna asli tradisi tersebut. Terapkan langkah uji data:\n• Rujuk Sumber Primer: Wawancarai langsung tokoh adat, perajin, atau tetua kampung bila memungkinkan.\n• Bandingkan Publikasi Resmi: Cek laman Balai Pelestarian Kebudayaan, museum daerah, buku sejarah, atau kamus bahasa daerah.\n• Catat Istilah Asli dengan Hormat: Tulis nama tradisi, tarian, dan alat musik sesuai ejaan baku dan sertakan penjelasan maknanya bagi pembaca luar daerah.',
        highlights: [
          'Wawancara Pelaku / Tokoh Budaya Setempat',
          'Uji Silang Museum & Publikasi Resmi',
          'Jaga Ketepatan Ejaan & Makna Istilah Adat',
        ],
        imageCaption: 'Verifikasi lintas sumber membuat narasi budaya kita kredibel sekaligus menghormati pemilik tradisi',
      },
      {
        heading: '4. Menulis Narasi Kekaguman yang Hangat & Hidup',
        body:
          'Agar tulisan reflektifmu membawa pembaca ikut hadir menyaksikan indahnya tradisi:\n• Mulai dari Detail Pancaindra: Lukiskan aroma rempah, denting bambu, kilau benang tenun, atau sejuknya angin bukit.\n• Padukan Kisah & Data: Jalin cerita pengalamanmu bertemu perajin dengan fakta singkat sejarah atau makna filosofisnya.\n• Tutup dengan Refleksi Masa Depan: Ajak pembaca turut melestarikan dan mengapresiasi budaya daerah dengan cara yang sesuai zaman.',
        highlights: [
          'Detail Pancaindra Menghidupkan Latar',
          'Padukan Cerita Hangat & Data Akurat',
          'Akhiri dengan Semangat Pelestarian',
        ],
        imageCaption: 'Bahasa deskriptif yang jujur menumbuhkan rasa bangga pada warisan Nusantara',
      },
    ],
    artCards: [
      {
        badge: 'Budaya',
        title: 'Kearifan Lokal',
        detail: 'Tradisi, arsitektur, seni kriya, dan gotong royong yang selaras dengan alam sekitar.',
      },
      {
        badge: 'Kritis',
        title: '4 Jenis Pernyataan',
        detail: 'Ketepatan memilah fakta, fiksi, opini, dan asumsi dalam teks narasi kebudayaan.',
      },
      {
        badge: 'Akurasi',
        title: 'Uji Lintas Sumber',
        detail: 'Memverifikasi istilah dan sejarah budaya melalui pelaku adat serta arsip resmi.',
      },
    ],
    keyConcepts: [
      { term: 'Kearifan Lokal', definition: 'Nilai, norma, dan pengetahuan tradisional suatu masyarakat yang menjadi pedoman hidup harmonis.' },
      { term: 'Fiksi', definition: 'Cerita atau unsur imajinatif/rekaan yang tidak bersifat faktual harfiah, seperti mitos atau legenda.' },
      { term: 'Asumsi', definition: 'Dugaan atau anggapan awal yang diterima sementara tanpa pembuktian data yang lengkap.' },
      { term: 'Fakta Budaya', definition: 'Keterangan nyata mengenai bentuk, bahan, lokasi, atau sejarah tradisi yang dapat diverifikasi.' },
      { term: 'Narasi Reflektif', definition: 'Tulisan bercerita yang disertai perenungan makna dan pesan pribadi dari pengalaman penulis.' },
      { term: 'Sumber Primer', definition: 'Sumber informasi tangan pertama, seperti pelaku tradisi, perajin, atau dokumen sejarah asli.' },
    ],
    workedExample:
      'Latihan Klasifikasi 4 Jenis Pernyataan Budaya:\n• Fakta: "Angklung terbuat dari tabung bambu yang dibunyikan dengan cara digetarkan."\n• Fiksi: "Menurut dongeng desa, suara bambu itu berasal dari bisikan roh hutan yang menjaga lembah."\n• Opini: "Alunan angklung di pagi hari terasa jauh lebih menenangkan dibandingkan musik elektronik."\n• Asumsi: "Semua wisatawan luar daerah mungkin menganggap musik bambu terlalu rumit untuk dipelajari."',
    reflectionQuestions: [
      'Mengapa sebuah "asumsi" berbahaya bila disajikan seolah-olah sebagai "fakta" dalam artikel kebudayaan?',
      'Kearifan lokal apa dari Lampung atau daerah tempat tinggalmu yang paling membuatmu bangga? Mengapa?',
      'Bagaimana cara kita menghormati narasi tradisi lisan (fiksi/legenda) tanpa mencampuradukkannya dengan data sejarah?',
    ],
    practiceTask:
      'Pilih 1 kearifan lokal di daerahmu (kuliner adat, kain tenun/tapis, rumah panggung, permainan rakyat, atau tradisi gotong royong). Cari data akurat dari minimal 2 sumber berbeda. Tulislah 1 narasi reflektif (3–4 paragraf) yang mengungkapkan kekagumanmu secara hidup, lalu buat tabel kecil berisi masing-masing 1 contoh Fakta, Fiksi/Legenda, Opini, dan Asumsi terkait tradisi tersebut!',
  },

  // =========================================================================
  // BAB 6 — Menulis Praktik Baik dan Cerita tentang Lingkungan
  // =========================================================================
  {
    id: 'ba-bindo-xii-genap-bab6',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 6,
    chapterLabel: 'Bab 6 · Bahasa Indonesia XII (Genap)',
    title: 'Menulis Praktik Baik dan Cerita tentang Lingkungan',
    bookField: 'Bab 6',
    bookGrade: 'XII',
    bookTheme: 'Bab 6 · Praktik Baik (Best Practice) & Lingkungan',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Mengkaji dokumentasi keberhasilan (best practice) dan cerita inspiratif pelestarian lingkungan hidup sebagai model penulisan reflektif yang sistematis, terukur, dan mudah ditiru.',
    coverKey: 'bindo_xii_genap_bab6',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XII',
    learningObjectives: [
      'Menjelaskan pengertian, fungsi, dan ciri khas tulisan praktik baik (best practice) serta cerita inspiratif lingkungan.',
      'Menganalisis alur sistematis dokumentasi praktik baik menggunakan kerangka STAR (Situasi, Tantangan, Aksi, Refleksi/Hasil).',
      'Menggabungkan narasi inspiratif yang menggugah emosi dengan data hasil terukur dalam satu tulisan yang kredibel.',
      'Menyusun laporan praktik baik atau cerita aksi nyata lingkungan sekolah/desa yang siap menginspirasi pembaca lain.',
    ],
    summary:
      'Perubahan besar bagi bumi tidak selalu menunggu proyek raksasa; ia sering bermula dari satu aksi kecil yang konsisten lalu dituliskan agar bisa ditiru banyak orang! Di bab penutup perjalanan Bahasa Indonesia SMA ini, kamu akan membaca model praktik baik (best practice) dan cerita inspiratif lingkungan—mulai dari bank sampah sekolah, kebun kompos, hingga penanaman pohon tepian sungai—lalu merangkai dokumentasi aksi nyatamu sendiri dengan sistematis!',
    sections: [
      {
        heading: '1. Apa Itu Tulisan Praktik Baik (Best Practice)?',
        body:
          'Praktik baik (best practice) adalah dokumentasi tertulis mengenai keberhasilan nyata seseorang, sekolah, atau komunitas dalam memecahkan masalah lingkungan secara efektif, kreatif, dan dapat direplikasi (ditiru) di tempat lain.\n\nCiri Utama Praktik Baik:\n• Berangkat dari Masalah Nyata: Ada persoalan lingkungan konkret yang dihadapi sehari-hari.\n• Mengutamakan Aksi Kolektif & Solusi Kreatif: Bukan sekadar teori atau imbauan umum.\n• Menunjukkan Perubahan Terukur: Dilengkapi hasil sebelum–sesudah (mis. penurunan volume sampah plastik atau jumlah pohon yang berhasil tumbuh).\n• Mudah Diadaptasi: Langkah-langkahnya cukup jelas sehingga bisa dicontoh sekolah atau kampung lain.',
        highlights: [
          'Berangkat dari Masalah Lingkungan Nyata',
          'Menampilkan Perubahan Sebelum–Sesudah',
          'Dapat Ditiru (Direplikasi) Komunitas Lain',
        ],
        imageCaption: 'Tulisan praktik baik melipatgandakan dampak satu aksi kecil menjadi gerakan bersama',
      },
      {
        heading: '2. Kerangka Sistematis STAR dalam Praktik Baik',
        body:
          'Agar dokumentasi keberhasilanmu runtut, tajam, dan mudah diikuti, gunakan kerangka penulisan empat tahap STAR:\n\n1. S — Situasi: Gambarkan latar belakang lingkungan, kondisi awal sekolah/desa, serta pihak yang terlibat.\n2. T — Tantangan: Uraikan hambatan utama yang ditemui (mis. kurangnya tempat sampah terpilah, rendahnya kebiasaan membawa botol guna ulang, atau keterbatasan dana).\n3. A — Aksi (Langkah Nyata): Paparkan solusi kreatif yang dijalankan secara bertahap, strategi mengajak teman, serta peran tiap anggota.\n4. R — Refleksi & Hasil: Sajikan dampak terukur, pelajaran penting yang dipetik, serta rencana menjaga keberlanjutan program.',
        highlights: [
          'S — Situasi & Kondisi Awal',
          'T — Tantangan yang Dihadapi',
          'A — Aksi Nyata · R — Refleksi & Hasil',
        ],
        imageCaption: 'Alur STAR memudahkan pembaca memahami proses perjuangan hingga dampak nyatanya',
      },
      {
        heading: '3. Memadukan Cerita Inspiratif dengan Bukti Nyata',
        body:
          'Tulisan lingkungan akan terasa jauh lebih kuat ketika menyentuh hati sekaligus meyakinkan akal:\n• Sentuhan Cerita: Hadirkan potongan momen manusiawi—misalnya semangat siswa memanen kompos pertama atau kembalinya burung dan kupu-kupu di taman sekolah.\n• Bukti Objektif: Dampingi cerita tersebut dengan angka wajar (jumlah bibit tertanam, berat sampah terpilah per minggu, atau jumlah peserta terlibat).\n• Gaya Bahasa Positif & Menggerakkan: Gunakan kalimat aktif, hangat, jujur (termasuk mengakui kendala awal), dan hindari nada menggurui.',
        highlights: [
          'Cerita Manusiawi yang Hangat & Jujur',
          'Dukungan Angka Dampak yang Sederhana',
          'Bahasa Positif Tanpa Nada Menggurui',
        ],
        imageCaption: 'Perpaduan kisah tulus dan data sederhana menjadikan tulisan lingkungan menginspirasi banyak pihak',
      },
      {
        heading: '4. Menjaga Keberlanjutan & Publikasi Karya',
        body:
          'Tulisan praktik baik tidak berhenti di buku tugas. Kamu dapat membagikannya lewat majalah dinding sekolah, buletin digital, media sosial komunitas, atau ruang baca siswa.\n\nTips Refleksi Penutup yang Berkesan:\n• Ceritakan perubahan sikap apa yang paling terasa pada dirimu dan teman-teman.\n• Sebutkan satu langkah kecil sederhana yang bisa langsung dicoba pembaca hari ini juga—seperti membawa botol minum sendiri atau memilah sampah organik di rumah.',
        highlights: [
          'Publikasikan di Majalah Sekolah / Ruang Baca',
          'Refleksikan Perubahan Kebiasaan Pribadi',
          'Sertakan Ajakan Langkah Kecil Hari Ini',
        ],
        imageCaption: 'Dari kelas XII menuju masyarakat: literasi menjadi kekuatan nyata menjaga bumi Indonesia',
      },
    ],
    artCards: [
      {
        badge: 'Model',
        title: 'Best Practice',
        detail: 'Dokumentasi aksi lingkungan nyata yang terbukti berhasil dan mudah ditiru.',
      },
      {
        badge: 'Kerangka',
        title: 'Pola STAR',
        detail: 'Susunan logis Situasi, Tantangan, Aksi nyata, serta Refleksi dan hasil terukur.',
      },
      {
        badge: 'Dampak',
        title: 'Cerita Inspiratif',
        detail: 'Mengawinkan kisah tulus perubahan perilaku dengan data dampak yang kredibel.',
      },
    ],
    keyConcepts: [
      { term: 'Praktik Baik (Best Practice)', definition: 'Catatan keberhasilan suatu program atau kebiasaan efektif yang layak dicontoh pihak lain.' },
      { term: 'Kerangka STAR', definition: 'Pola penulisan reflektif sistematis terdiri dari Situasi, Tantangan, Aksi, dan Refleksi/Hasil.' },
      { term: 'Replikasi', definition: 'Penerapan ulang atau penyesuaian sebuah ide keberhasilan di lokasi atau komunitas yang berbeda.' },
      { term: 'Keberlanjutan', definition: 'Kemampuan menjaga agar dampak positif kegiatan lingkungan terus berjalan dalam jangka panjang.' },
      { term: 'Data Sebelum–Sesudah', definition: 'Perbandingan kondisi awal dengan hasil setelah aksi dilakukan untuk membuktikan efektivitas.' },
      { term: 'Cerita Inspiratif', definition: 'Kisah nyata yang menggugah kesadaran, empati, dan semangat berbuat baik pada diri pembaca.' },
    ],
    workedExample:
      'Ringkasan Model Praktik Baik Lingkungan (Pola STAR):\n• Situasi: Setiap istirahat, saluran air dekat kantin sekolah kerap tersumbat sampah kemasan.\n• Tantangan: Awalnya siswa enggan membawa tempat makan pribadi karena dianggap merepotkan.\n• Aksi: Tim kelas XII menginisiasi kampanye "Bawa Tumbler & Pilah 3 Warna" serta menyediakan sudut isi ulang air minum bersama koperasi.\n• Refleksi & Hasil: Dalam dua bulan, sampah plastik sekali pakai di kantin berkurang drastis dan halaman sekolah menjadi lebih bersih serta nyaman.',
    reflectionQuestions: [
      'Mengapa menuliskan bagian "Tantangan" justru membuat dokumentasi praktik baik terasa lebih jujur dan bermanfaat?',
      'Bagaimana cara menjaga agar program pelestarian lingkungan sekolah tetap berlanjut setelah kelas XII lulus?',
      'Kebiasaan ramah lingkungan kecil apa yang paling siap kamu mulai dan tularkan mulai pekan ini?',
    ],
    practiceTask:
      'Dokumentasikan 1 aksi baik lingkungan yang pernah kamu lakukan atau amati di sekolah, rumah, atau desamu (mis. pemilahan sampah, kompos daun, penanaman pohon, hemat listrik/air, atau bank sampah). Tulislah laporan praktik baik bergaya cerita inspiratif (3–5 paragraf) mengikuti kerangka STAR lengkap dengan minimal 1 hasil terukur dan pesan ajakan penutup!',
  },
];
