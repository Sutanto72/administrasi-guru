import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 5 Buku Bacaan Siswa Bergambar Resmi — Bahasa Indonesia Kelas XII Semester Ganjil
 * Mata Pelajaran: Bahasa Indonesia
 * Kelas XII · Fase F · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Mencakup DUA versi buku teks utama pemerintah:
 * A. Buku Cerdas Cergas Berbahasa dan Bersastra Indonesia (2022):
 *    - Bab 1: Mengkritisi Informasi tentang Tokoh (Biografi, Ensiklopedia & Infografik)
 *    - Bab 2: Mempresentasikan Ide Kewirausahaan (Profil Usaha & Proposal Bisnis Sederhana)
 *    - Bab 3: Memahami dan Mendiskusikan Fenomena Kecerdasan Buatan (AI)
 * B. Buku Teks Edisi Revisi (2025):
 *    - Bab 1: Mengomunikasikan Informasi Penting tentang Pendidikan dan/atau Pekerjaan (Surat Resmi & Pesan Tersurat/Tersirat)
 *    - Bab 2: Menulis Artikel Ilmiah (Observasi, Penelitian & Kajian Pustaka)
 */
export const BAHASA_INDONESIA_KELAS_XII_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 (Cerdas Cergas 2022) — Mengkritisi Informasi tentang Tokoh
  // =========================================================================
  {
    id: 'ba-bindo-xii-ganjil-bab1',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Cerdas Cergas 2022 (Ganjil)',
    title: 'Mengkritisi Informasi tentang Tokoh',
    bookField: 'Bab 1',
    bookGrade: 'XII',
    bookTheme: 'Bab 1 · Biografi, Validasi Ensiklopedia & Infografik',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil (Cerdas Cergas 2022) — Membaca kritis biografi atau profil tokoh inspiratif, memverifikasi validitas data di ensiklopedia tepercaya, serta menyajikannya kembali dalam narasi dan infografik.',
    coverKey: 'bindo_xii_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XII',
    learningObjectives: [
      'Mengidentifikasi struktur, informasi penting, dan sudut pandang dalam teks biografi atau profil tokoh.',
      'Mengevaluasi keakuratan serta kredibilitas informasi tokoh dengan membandingkan ensiklopedia dan sumber tepercaya.',
      'Membedakan fakta biografis terverifikasi, tafsiran penulis, dan klaim sepihak yang perlu diuji ulang.',
      'Menyajikan ulang riwayat serta keteladanan tokoh secara runtut dalam bentuk narasi singkat dan infografik visual.',
    ],
    summary:
      'Di era media sosial, kisah tokoh terkenal kerap beredar dalam potongan pendek yang belum tentu akurat. Bagaimana kita memastikan bahwa tanggal lahir, karya besar, maupun kutipan yang dikaitkan dengan seorang tokoh benar-benar sahih? Di bab ini, kamu akan membaca teks biografi secara kritis, membandingkan data di ensiklopedia resmi, lalu merangkum keteladanan tokoh menjadi narasi dan infografik yang memikat!',
    sections: [
      {
        heading: '1. Membaca Kritis Teks Biografi & Profil Tokoh',
        body:
          'Biografi adalah teks yang mengisahkan perjalanan hidup seseorang berdasarkan fakta yang ditulis oleh orang lain. Membaca biografi secara kritis berarti tidak sekadar mengagumi, melainkan juga mencermati kelengkapan data, sumber rujukan, serta keseimbangan sudut pandang penulis.\n\nStruktur Umum Teks Biografi:\n• Orientasi: Latar belakang kelahiran, keluarga, pendidikan awal, dan lingkungan yang membentuk karakter tokoh.\n• Peristiwa Penting (Rangkaian Kejadian): Perjalanan karya, tantangan besar, keputusan penting, serta cara tokoh menghadapi kegagalan.\n• Reorientasi: Pandangan, apresiasi, atau rangkuman kontribusi tokoh bagi masyarakat dan bangsa.',
        highlights: [
          'Orientasi · Peristiwa Penting · Reorientasi',
          'Cermati Tanggal, Lokasi & Sumber Rujukan',
          'Amati Sikap Tokoh Saat Menghadapi Tantangan',
        ],
        imageCaption: 'Membaca biografi secara kritis membantu memetik keteladanan berbasis fakta sahih',
      },
      {
        heading: '2. Menelusuri & Memvalidasi Data di Ensiklopedia',
        body:
          'Ketika menemukan informasi tokoh yang tampak janggal atau berbeda antarartikel, lakukan uji silang menggunakan ensiklopedia daring resmi, katalog perpustakaan nasional, jurnal, atau publikasi lembaga pendidikan.\n\nLangkah Verifikasi Informasi Tokoh (Cek 4P):\n• Penulis & Penerbit: Siapa yang menyusun artikel? Apakah diterbitkan oleh lembaga tepercaya (mis. KBBI, Ensiklopedia Kemendikdasmen, Perpusnas, atau museum resmi)?\n• Pembaruan (Tanggal): Apakah informasi tersebut masih mutakhir dan telah melalui penyuntingan?\n• Pembanding (Uji Silang): Cocokkan minimal dua sumber independen—jika tahun lahir atau jabatan berbeda, lacak sumber primernya.\n• Bukti Pendukung: Periksa catatan kaki, daftar pustaka, atau arsip wawancara asli.',
        highlights: [
          'Gunakan Ensiklopedia Resmi & Arsip Lembaga',
          'Uji Silang Minimal Dua Sumber Kredibel',
          'Periksa Tanggal Sunting & Daftar Rujukan',
        ],
        imageCaption: 'Uji silang ke ensiklopedia resmi mencegah penyebaran fakta keliru atau kutipan palsu',
      },
      {
        heading: '3. Kaidah Kebahasaan Teks Profil Tokoh',
        body:
          'Teks profil dan biografi tokoh yang baik memiliki ciri kebahasaan khas:\n• Pronomina Orang Ketiga: Menggunakan kata ganti ia, beliau, atau mereka secara konsisten.\n• Kata Kerja Tindakan & Mental: Menampilkan aksi nyata (menulis, mendirikan, merintis) dan proses berpikir/sikap (meyakini, mempertimbangkan, mengagumi).\n• Penanda Urutan Waktu: Konjungsi kronologis seperti sejak saat itu, kemudian, dua tahun berselang, hingga akhirnya.\n• Keterangan Tempat & Waktu Presisi: Memperjelas konteks sejarah setiap capaian tokoh.',
        highlights: [
          'Pronomina: ia · beliau · mereka',
          'Verba Tindakan & Mental yang Hidup',
          'Penanda Kronologis Waktu yang Akurat',
        ],
        imageCaption: 'Bahasa kronologis dan verba tindakan menghidupkan alur perjuangan sang tokoh',
      },
      {
        heading: '4. Mengubah Narasi menjadi Infografik Tokoh',
        body:
          'Infografik adalah sajian informasi yang memadukan teks ringkas dengan elemen visual (linimasa, ikon, peta, dan bagan) agar riwayat tokoh mudah dipahami dalam sekali pandang.\n\nPrinsip Merancang Infografik Tokoh yang Baik:\n• Fokus Data Inti: Tampilkan identitas singkat, 4–6 tonggak linimasa penting, karya utama, dan 1 nilai keteladanan.\n• Hierarki Visual Jelas: Judul besar di atas, alur baca teratur (atas ke bawah atau kiri ke kanan), serta ruang kosong yang lega.\n• Akurat & Bersumber: Wajib cantumkan sumber rujukan tepercaya di bagian kaki infografik.\n• Tata Bahasa Padat: Gunakan frasa pendek, kata baku, dan pastikan tidak terjadi salah ketik pada nama maupun tahun.',
        highlights: [
          'Linimasa 4–6 Tonggak Peristiwa Penting',
          'Hierarki Visual & Ruang Kosong Seimbang',
          'Cantumkan Sumber Resmi di Bagian Kaki',
        ],
        imageCaption: 'Infografik meringkas data biografi panjang menjadi sajian visual yang cepat dicerna',
      },
    ],
    artCards: [
      {
        badge: 'Baca Kritis',
        title: 'Uji Validitas',
        detail: 'Memeriksa kredibilitas penulis, lembaga penerbit, dan bukti pendukung biografi.',
      },
      {
        badge: 'Referensi',
        title: 'Ensiklopedia Resmi',
        detail: 'Melakukan uji silang antarrujukan tepercaya untuk memastikan keakuratan data tokoh.',
      },
      {
        badge: 'Visualisasi',
        title: 'Narasi & Infografik',
        detail: 'Mengolah fakta biografi terverifikasi menjadi cerita runtut dan linimasa visual.',
      },
    ],
    keyConcepts: [
      { term: 'Biografi', definition: 'Riwayat hidup seseorang yang ditulis orang lain berdasarkan fakta, arsip, dan sumber tepercaya.' },
      { term: 'Uji Silang (Cross-Check)', definition: 'Kegiatan membandingkan suatu informasi pada minimal dua sumber berbeda guna memastikan kebenarannya.' },
      { term: 'Ensiklopedia', definition: 'Karya rujukan berisi ringkasan informasi akurat berbagai cabang ilmu dan tokoh yang disusun sistematis.' },
      { term: 'Infografik', definition: 'Media penyajian informasi yang menggabungkan teks singkat, grafik, ikon, dan ilustrasi agar mudah dipahami.' },
      { term: 'Reorientasi', definition: 'Bagian penutup biografi yang memuat pandangan, refleksi, atau apresiasi terhadap jasa tokoh.' },
      { term: 'Kutipan Apokrif', definition: 'Kutipan yang sering beredar di internet mengatasnamakan tokoh terkenal padahal tidak pernah diucapkan tokoh tersebut.' },
    ],
    workedExample:
      'Contoh Pemeriksaan Klaim Tokoh:\n• Klaim Viral: "Pahlawan X pernah menuliskan status bahwa buku adalah jendela masa depan pada tahun 1920."\n• Hasil Uji Kritis: Kurang tepat—istilah "status" tidak dikenal di tahun 1920. Lacak teks pidato atau surat asli dalam arsip/ensiklopedia resmi sebelum mengutipnya dalam makalah atau infografik.',
    reflectionQuestions: [
      'Mengapa kita tidak boleh langsung memercayai biografi tokoh dari blog pribadi yang tidak mencantumkan sumber?',
      'Bagaimana cara menyusun linimasa (timeline) agar tetap ringkas tetapi tidak menghilangkan tonggak terpenting hidup tokoh?',
      'Tokoh inspiratif Indonesia atau daerah Lampung siapa yang paling ingin kamu telisik riwayatnya? Jelaskan alasannya!',
    ],
    practiceTask:
      'Pilihlah 1 tokoh inspiratif Indonesia (bidang pendidikan, sains, sastra, atau seni). Lakukan uji silang data riwayat hidupnya dari minimal 2 sumber kredibel (ensiklopedia/laman resmi). Tuliskan (1) ringkasan narasi biografi 3 paragraf sesuai struktur, dan (2) sketsa infografik linimasa berisi minimal 5 tonggak penting lengkap dengan sumber rujukannya!',
  },

  // =========================================================================
  // BAB 2 (Cerdas Cergas 2022) — Mempresentasikan Ide Kewirausahaan
  // =========================================================================
  {
    id: 'ba-bindo-xii-ganjil-bab2',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Cerdas Cergas 2022 (Ganjil)',
    title: 'Mempresentasikan Ide Kewirausahaan',
    bookField: 'Bab 2',
    bookGrade: 'XII',
    bookTheme: 'Bab 2 · Profil Usaha, Proposal Bisnis & Presentasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil (Cerdas Cergas 2022) — Mempelajari teks profil usaha inspiratif, menyusun proposal bisnis sederhana yang terukur, serta teknik mempresentasikan gagasan kewirausahaan secara persuasif.',
    coverKey: 'bindo_xii_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XII',
    learningObjectives: [
      'Menganalisis unsur penting dan keunggulan nilai jual dalam teks profil usaha lokal atau rintisan kreatif.',
      'Menyusun kerangka proposal bisnis sederhana yang jelas, realistis, dan memuat estimasi biaya terukur.',
      'Menggunakan kalimat persuasif, data ringkas, dan tata bahasa baku profesional dalam dokumen usaha.',
      'Mempresentasikan ide kewirausahaan (pitching) dengan suara mantap, alur runtut, dan tampilan salindia memikat.',
    ],
    summary:
      'Banyak ide hebat dari pelajar kandas bukan karena produknya kurang bagus, melainkan karena gagasannya belum dikomunikasikan dengan meyakinkan! Di bab ini, kamu akan membaca teks profil usaha sebagai inspirasi, belajar menyusun proposal bisnis sederhana yang logis dan rapi, serta mengasah keterampilan presentasi ide (pitching) agar calon mitra, guru, maupun konsumen langsung jatuh hati pada karyamu.',
    sections: [
      {
        heading: '1. Membaca Teks Profil Usaha Inspiratif',
        body:
          'Teks profil usaha adalah uraian ringkas yang memperkenalkan identitas sebuah usaha, masalah yang ingin dipecahkan, produk unggulan, serta nilai kebermanfaatannya bagi pelanggan dan lingkungan.\n\nKomponen Utama Profil Usaha:\n• Nama, Logo & Bidang Usaha: Identitas khas yang mudah diingat.\n• Latar Belakang & Visi Misi: Mengapa usaha ini berdiri dan dampak positif apa yang ingin dicapai.\n• Produk / Jasa Unggulan: Keunikan (unique value) dibandingkan produk serupa di pasaran.\n• Sasaran Pasar & Saluran Distribusi: Siapa pembeli utama dan di mana mereka dapat menemukan produk tersebut.',
        highlights: [
          'Identitas Usaha & Visi Kebermanfaatan',
          'Keunikan Produk (Unique Value)',
          'Sasaran Pasar & Akses Pembelian Jelas',
        ],
        imageCaption: 'Profil usaha yang jernih menjawab mengapa produkmu layak dipilih pelanggan',
      },
      {
        heading: '2. Struktur Proposal Bisnis Sederhana',
        body:
          'Proposal bisnis adalah dokumen rencana kerja tertulis untuk meyakinkan pihak sekolah, pembina, mitra, atau pendukung modal agar bersedia berkolaborasi. Gunakan bahasa lugas, objektif, dan data angka yang masuk akal.\n\nSistematika Proposal Usaha Pelajar:\n1. Ringkasan Eksekutif: Gambaran singkat ide usaha, target pasar, dan tujuan dalam 1 paragraf padat.\n2. Latar Belakang & Analisis Peluang: Kebutuhan pasar lokal atau peluang bahan baku daerah.\n3. Deskripsi Produk & Keunggulan: Jenis produk, kemasan ramah lingkungan, dan kualitas bahan.\n4. Rencana Produksi & Pemasaran: Proses pembuatan, jadwal, media promosi (luring & daring), serta harga jual.\n5. Rencana Anggaran Biaya (RAB): Perkiraan modal awal, biaya tetap, biaya variabel, harga pokok, dan proyeksi keuntungan.\n6. Penutup: Harapan kerja sama serta kontak penanggung jawab tim.',
        highlights: [
          'Ringkasan Eksekutif · Peluang · Produk',
          'Rencana Produksi & Strategi Pemasaran',
          'RAB Terukur & Proyeksi Keuntungan',
        ],
        imageCaption: 'Proposal bisnis yang sistematis memadukan kreativitas ide dengan perhitungan biaya nyata',
      },
      {
        heading: '3. Kaidah Bahasa Profesional & Persuasif',
        body:
          'Dokumen kewirausahaan harus enak dibaca sekaligus membangun kepercayaan:\n• Kalimat Efektif & Lugas: Hindari istilah bertele-tele; sampaikan keunggulan dengan bukti nyata (mis. "kemasan kertas kraft tahan lembap", bukan sekadar "kemasan sangat keren").\n• Pilihan Kata Persuasif yang Etis: Gunakan kata kerja aktif seperti menawarkan, menghadirkan, mengoptimalkan, dan memberdayakan.\n• Angka & Satuan Konsisten: Tulis nominal rupiah, jumlah unit, dan durasi produksi secara seragam dan rapi.\n• Tata Ejaan Baku: Periksa kesesuaian KBBI/EYD terutama pada istilah bisnis dan nama merek.',
        highlights: [
          'Ganti Klaim Umum dengan Bukti Terukur',
          'Diksi Aktif, Santun & Meyakinkan',
          'Penulisan Angka & Rupiah Konsisten',
        ],
        imageCaption: 'Ketepatan angka dan bahasa baku meningkatkan kepercayaan pembaca proposal',
      },
      {
        heading: '4. Teknik Mempresentasikan Ide (Pitching)',
        body:
          'Saat mempresentasikan ide kewirausahaan di depan kelas atau juri, terapkan pola 4 babak agar perhatian audiens terjaga hingga akhir:\n• Pembuka (Hook): Mulai dengan masalah sehari-hari yang dekat dengan audiens atau pertanyaan pemantik.\n• Solusi & Demo Produk: Tunjukkan langsung prototipe atau visual produk beserta keunikannya.\n• Bukti & Kelayakan: Paparkan ringkasan harga jual, target pembeli, dan estimasi balik modal secara sederhana.\n• Ajakan Aksi (Call to Action): Tutup dengan ajakan jelas—misalnya mencoba sampel atau membuka peluang kolaborasi.\n\nBahasa Tubuh: Jaga kontak mata, berdiri tegak rileks, gunakan artikulasi jelas, atur tempo bicara, dan siapkan jawaban tenang untuk sesi tanya jawab.',
        highlights: [
          'Hook · Solusi/Demo · Kelayakan · Aksi',
          'Tunjukkan Prototipe atau Visual Sederhana',
          'Intonasi Mantap & Kontak Mata Hangat',
        ],
        imageCaption: 'Presentasi singkat yang terstruktur membuat audiens langsung memahami nilai usaha siswa',
      },
    ],
    artCards: [
      {
        badge: 'Identitas',
        title: 'Profil Usaha',
        detail: 'Memperkenalkan visi, masalah yang dipecahkan, serta keunggulan unik produk lokal.',
      },
      {
        badge: 'Rencana',
        title: 'Proposal Bisnis',
        detail: 'Dokumen sistematis berisi peluang, produksi, pemasaran, hingga RAB yang realistis.',
      },
      {
        badge: 'Komunikasi',
        title: 'Presentasi Ide',
        detail: 'Teknik pitching 4 babak yang persuasif, percaya diri, dan didukung visual ringkas.',
      },
    ],
    keyConcepts: [
      { term: 'Profil Usaha', definition: 'Gambaran menyeluruh mengenai identitas, tujuan, produk unggulan, dan sasaran pasar suatu usaha.' },
      { term: 'Ringkasan Eksekutif', definition: 'Ikhtisar singkat di awal proposal yang merangkum inti gagasan, nilai jual, dan kebutuhan biaya.' },
      { term: 'Proposal Bisnis', definition: 'Dokumen perencanaan usaha tertulis untuk memandu pelaksanaan sekaligus meyakinkan mitra pendukung.' },
      { term: 'RAB', definition: 'Rencana Anggaran Biaya; rincian perkiraan seluruh pengeluaran modal dan operasional usaha.' },
      { term: 'Pitching', definition: 'Presentasi singkat dan padat yang bertujuan meyakinkan audiens atau mitra atas suatu ide bisnis.' },
      { term: 'Nilai Jual Unik', definition: 'Keistimewaan produk atau layanan yang membedakannya secara jelas dari pesaing di pasar.' },
    ],
    workedExample:
      'Contoh Pembuka Presentasi (Hook) Ide Usaha Lokal:\n"Tahukah teman-teman berapa banyak ampas kopi dan kulit pisang di sekitar kita yang terbuang setiap minggu? Kami dari Tim Aroma Lokal mengubah potensi daerah tersebut menjadi paket kopi kemasan ramah lingkungan dan camilan renyah rendah gula—sehat untuk pelajar, bernilai tambah bagi petani."',
    reflectionQuestions: [
      'Mengapa ringkasan eksekutif sering disebut sebagai bagian yang paling menentukan dalam proposal bisnis?',
      'Bagaimana cara membuat klaim keunggulan produk terdengar jujur dan berbasis bukti nyata?',
      'Keterampilan nonverbal apa (postur, tatapan mata, intonasi) yang paling perlu kamu latih saat melakukan pitching?',
    ],
    practiceTask:
      'Bentuklah kelompok kecil (3–4 siswa) dan rancang 1 ide kewirausahaan berbasis potensi daerahmu (mis. olahan kopi, kerajinan anyaman, atau jasa desain digital pelajar). Susunlah proposal bisnis mini (2–3 halaman) lengkap dengan profil usaha, keunggulan produk, strategi pemasaran, dan RAB sederhana. Kemudian, presentasikan selama 3 menit menggunakan 4 babak pitching!',
  },

  // =========================================================================
  // BAB 3 (Cerdas Cergas 2022) — Fenomena Kecerdasan Buatan (AI)
  // =========================================================================
  {
    id: 'ba-bindo-xii-ganjil-bab3',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Cerdas Cergas 2022 (Ganjil)',
    title: 'Memahami dan Mendiskusikan Fenomena Kecerdasan Buatan (AI)',
    bookField: 'Bab 3',
    bookGrade: 'XII',
    bookTheme: 'Bab 3 · Teks Informasi, Argumentasi & Etika AI',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil (Cerdas Cergas 2022) — Menganalisis teks informasi dan argumentasi tentang perkembangan sains-teknologi modern serta kecerdasan buatan (AI), manfaat, risiko etika, dan sikap bijak pengguna.',
    coverKey: 'bindo_xii_ganjil_bab3',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XII',
    learningObjectives: [
      'Memahami pokok-pokok informasi dari teks eksplanasi/informasi bertema sains, teknologi modern, dan kecerdasan buatan (AI).',
      'Menganalisis struktur argumentasi (pro dan kontra) mengenai dampak sosial, ekonomi, dan pendidikan akibat penggunaan AI.',
      'Menilai kelogisan argumen, relevansi data, serta potensi bias dalam artikel opini teknologi.',
      'Menulis tanggapan atau esai argumentatif berimbang yang menekankan pemanfaatan AI secara kritis, kreatif, dan beretika.',
    ],
    summary:
      'Mulai dari rekomendasi video, penerjemah otomatis, hingga peranti bantu belajar—kecerdasan buatan (AI) kini hadir amat dekat di genggaman kita! Namun di balik kemudahannya, muncul pertanyaan besar: bagaimana kita menjaga kejujuran belajar, privasi data, serta nilai kemanusiaan di tengah laju teknologi? Di bab ini, kamu akan membedah teks informasi dan argumentasi lintas sudut pandang agar siap menjadi warga digital yang cerdas dan bijak.',
    sections: [
      {
        heading: '1. Memahami Teks Informasi Sains & Teknologi (AI)',
        body:
          'Kecerdasan buatan (Artificial Intelligence / AI) adalah cabang ilmu komputer yang merancang sistem agar mampu mengenali pola, mengolah bahasa, menganalisis data, serta membantu pengambilan keputusan layaknya kecerdasan manusia.\n\nSaat membaca teks informasi teknologi, latihlah dirimu mencari tiga lapis pemahaman:\n• Ide Pokok & Definisi Teknis: Apa fungsi utama sistem AI yang dibahas dan di bidang apa diterapkan?\n• Hubungan Sebab-Akibat: Faktor apa yang mendorong kemunculannya dan perubahan apa yang ditimbulkan?\n• Penerjemahan Istilah: Pahami istilah populer seperti algoritma, pembelajaran mesin (machine learning), dan privasi data dengan membaca konteks kalimat atau KBBI/glosarium.',
        highlights: [
          'Kenali Konsep: Algoritma & Machine Learning',
          'Petakan Sebab–Akibat Perkembangan Teknologi',
          'Pahami Istilah Asing melalui Konteks',
        ],
        imageCaption: 'Literasi teknologi dimulai dari pemahaman akurat atas cara kerja dan batas kemampuan AI',
      },
      {
        heading: '2. Menganalisis Teks Argumentasi: Peluang vs Tantangan AI',
        body:
          'Fenomena AI selalu memicu diskusi dua arah. Seorang pembaca kritis mampu menimbang kedua sisi argumen sebelum menarik simpulan:\n\n• Peluang & Manfaat (Sisi Optimis): Mempercepat analisis data riset medis, mendukung aksesibilitas bagi penyandang disabilitas (pembaca layar, takarir otomatis), meringankan pekerjaan administratif berulang, serta memperluas sumber belajar mandiri.\n• Tantangan & Risiko (Sisi Kritis): Risiko ketergantungan yang melemahkan daya pikir mandiri, potensi informasi keliru (halusinasi data), pelanggaran privasi atau hak cipta, bias algoritma, serta perubahan kebutuhan keterampilan kerja manusia.',
        highlights: [
          'Peluang: Riset · Aksesibilitas · Efisiensi',
          'Risiko: Ketergantungan · Privasi · Bias Data',
          'Kunci: Timbang Dua Sisi secara Berimbang',
        ],
        imageCaption: 'Diskusi berimbang menempatkan AI sebagai alat bantu, bukan pengganti nalar manusia',
      },
      {
        heading: '3. Menguji Kekuatan Argumen & Mencegah Sesat Pikir',
        body:
          'Agar tidak mudah terseret opini yang emosional tentang teknologi, periksa tiga syarat argumen yang kuat:\n• Didukung Bukti Konkret: Ada contoh kasus nyata, temuan penelitian, atau statistik dari lembaga sah.\n• Penalaran Logis (Kausalitas Jelas): Kesimpulan ditarik wajar dari data—hindari generalisasi terburu-buru (mis. "satu kesalahan sistem berarti seluruh teknologi berbahaya").\n• Menghormati Sudut Pandang Lain: Menyebut dan menanggapi kekhawatiran pihak berbeda dengan bahasa santun, bukan menyerang pribadi penulisnya.',
        highlights: [
          'Data Sahih & Contoh Kasus Nyata',
          'Bebas Generalisasi Terburu-buru',
          'Diskusi Santun Berbasis Nalar',
        ],
        imageCaption: 'Argumen bermutu lahir dari data valid dan sikap terbuka pada sudut pandang berbeda',
      },
      {
        heading: '4. Etika Digital & Sikap Bijak Pelajar Menggunakan AI',
        body:
          'Sebagai pelajar abad ke-21, kecerdasan manusia tetap menjadi kemudi utama:\n• Verifikasi Ulang: Jangan pernah langsung menyalin keluaran AI tanpa memeriksa kebenaran faktanya di sumber tepercaya.\n• Kejujuran Akademik: Gunakan alat bantu digital untuk merangsang ide atau mengoreksi tata bahasa—bukan menggantikan proses berpikir dan menulis orisinal.\n• Jaga Privasi Data: Hindari mengunggah identitas pribadi, alamat, kata sandi, atau data sensitif sekolah ke layanan publik yang tidak jelas keamanannya.',
        highlights: [
          'Verifikasi Fakta dari Sumber Asli',
          'Utamakan Orisinalitas & Kejujuran Belajar',
          'Lindungi Data Pribadi & Privasi Digital',
        ],
        imageCaption: 'Nalar kritis, empati, dan etika tetap menjadi keunggulan unik manusia',
      },
    ],
    artCards: [
      {
        badge: 'Literasi',
        title: 'Teks Informasi AI',
        detail: 'Membedah konsep algoritma, machine learning, dan dampak teknologi dalam keseharian.',
      },
      {
        badge: 'Diskusi',
        title: 'Argumentasi Pro–Kontra',
        detail: 'Menimbang peluang efisiensi dan aksesibilitas berdampingan dengan risiko etis AI.',
      },
      {
        badge: 'Etika',
        title: 'Penggunaan Bijak',
        detail: 'Verifikasi fakta, kejujuran akademik, dan perlindungan privasi data pribadi.',
      },
    ],
    keyConcepts: [
      { term: 'Kecerdasan Buatan (AI)', definition: 'Teknologi komputer yang dirancang meniru proses berpikir tertentu seperti mengenali pola dan mengolah bahasa.' },
      { term: 'Algoritma', definition: 'Urutan langkah logis yang digunakan komputer untuk memecahkan masalah atau memproses data.' },
      { term: 'Bias Data', definition: 'Ketidakseimbangan hasil sistem akibat data latih yang tidak lengkap atau memuat prasangka tertentu.' },
      { term: 'Halusinasi AI', definition: 'Kondisi ketika sistem kecerdasan buatan menghasilkan informasi yang terdengar meyakinkan padahal keliru.' },
      { term: 'Generalisasi Terburu-buru', definition: 'Kesalahan penalaran akibat menarik simpulan luas hanya dari satu atau sedikit contoh kasus.' },
      { term: 'Privasi Digital', definition: 'Hak individu untuk mengendalikan pengumpulan, penyimpanan, dan penggunaan data pribadinya secara daring.' },
    ],
    workedExample:
      'Contoh Paragraf Argumentasi Berimbang tentang AI:\n"Kehadiran teknologi AI memang menawarkan kemudahan luar biasa, seperti fitur takarir otomatis yang membantu pelajar tunarungu memahami materi video. Meski demikian, siswa tetap perlu melatih nalar kritis karena sistem AI dapat keliru menyajikan fakta atau memicu ketergantungan berlebih. Oleh sebab itu, AI sebaiknya diposisikan sebagai mitra pendamping belajar, bukan pengganti upaya berpikir manusia."',
    reflectionQuestions: [
      'Di bidang apa saja kamu paling sering merasakan manfaat teknologi cerdas dalam kehidupan sehari-hari?',
      'Mengapa kita tetap wajib melakukan pengecekan fakta (fact-checking) terhadap jawaban yang dihasilkan AI?',
      'Menurutmu, bagaimana batas etis penggunaan teknologi digital saat mengerjakan tugas sekolah?',
    ],
    practiceTask:
      'Lakukan diskusi kelompok atau tulislah esai argumentatif singkat (3–4 paragraf) bertema "Peran Kecerdasan Buatan bagi Masa Depan Pelajar Indonesia". Sertakan minimal 1 argumen peluang, 1 argumen tantangan/risiko, 1 data atau contoh nyata, serta simpulan sikap bijak yang kohesif dan koheren!',
  },

  // =========================================================================
  // BAB 1 (Edisi Revisi 2025) — Informasi Pendidikan dan/atau Pekerjaan
  // =========================================================================
  {
    id: 'ba-bindo-xii-ganjil-rev1',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 4,
    chapterLabel: 'Bab 1 · Edisi Revisi 2025 (Ganjil)',
    title: 'Mengomunikasikan Informasi Penting tentang Pendidikan dan/atau Pekerjaan',
    bookField: 'Bab 1',
    bookGrade: 'XII',
    bookTheme: 'Bab 1 (Revisi 2025) · Surat Resmi & Karier',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil (Edisi Revisi 2025) — Membaca dan mengevaluasi surat resmi, membandingkan pesan tersurat dan tersirat, serta melengkapi informasi penting dalam konteks melamar kerja atau mendaftar pendidikan lanjut.',
    coverKey: 'bindo_xii_ganjil_rev1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XII (Edisi Revisi 2025)',
    learningObjectives: [
      'Mengidentifikasi struktur, kelengkapan bagian, dan keabsahan bahasa dalam surat resmi dunia pendidikan maupun pekerjaan.',
      'Membandingkan informasi tersurat (tertulis langsung) dan tersirat (makna di balik kalimat) pada surat edaran, pengumuman beasiswa, dan lowongan kerja.',
      'Mengevaluasi ketepatan syarat, tenggat waktu, serta tata cara pengiriman berkas lamaran kerja atau pendaftaran kuliah.',
      'Menulis surat lamaran pekerjaan atau surat permohonan pendidikan lanjut yang santun, sistematis, dan sesuai EYD.',
    ],
    summary:
      'Sebagai siswa kelas XII, gerbang menuju perguruan tinggi, program vokasi, beasiswa, dan dunia kerja sudah di depan mata! Satu kalimat yang terlewat di dalam pengumuman resmi atau satu salah ketik pada surat lamaran dapat menentukan peluang besar. Di buku Edisi Revisi 2025 ini, kamu akan melatih ketelitian membaca surat resmi, menangkap pesan tersurat maupun tersirat, serta merangkai korespondensi profesional yang siap pakai.',
    sections: [
      {
        heading: '1. Mengevaluasi Struktur & Kelengkapan Surat Resmi',
        body:
          'Surat resmi digunakan oleh instansi pendidikan, perusahaan, maupun perorangan untuk komunikasi formal seperti beasiswa, magang, atau lamaran pekerjaan.\n\nKomponen Penting yang Wajib Diperiksa:\n• Kepala/Kop Surat (khusus instansi), Nomor, Lampiran & Perihal: Menjamin kejelasan identitas pengirim dan maksud utama surat.\n• Tanggal & Alamat Tujuan: Penulisan kota dan tanggal tanpa tanda titik di akhir; alamat penerima ditulis jelas tanpa kata "Kepada" yang mubazir bila sudah memakai "Yth.".\n• Salam Pembuka, Isi & Salam Penutup: Menggunakan bahasa baku, lugas, sopan, dan efektif (tanpa kalimat berputar-putar).\n• Tanda Tangan & Nama Jelas: Mengesahkan tanggung jawab penulis surat.',
        highlights: [
          'Identitas, Perihal & Alamat Tujuan Jelas',
          'Bahasa Baku, Santun & Efektif',
          'Periksa Kelengkapan Lampiran Pendukung',
        ],
        imageCaption: 'Ketelitian memeriksa unsur surat resmi menjaga profesionalisme pelamar maupun pendaftar',
      },
      {
        heading: '2. Pesan Tersurat vs Pesan Tersirat',
        body:
          'Pengumuman pendidikan lanjut dan lowongan kerja sering menyimpan informasi penting di dua lapisan makna:\n\n• Pesan Tersurat (Eksplisit): Informasi yang ditulis secara jelas dan langsung di dalam teks—misalnya batas usia, jurusan yang diterima, daftar berkas (KTP, ijazah, transkrip, portofolio), serta tenggat pendaftaran.\n• Pesan Tersirat (Implisit): Makna atau harapan yang disimpulkan dari pilihan kata—misalnya kalimat "mampu bekerja di bawah tekanan dan komunikatif" secara tersirat mengisyaratkan ritme kerja cepat dan tuntutan kolaborasi tim.\n\nMembaca keduanya membantu kamu menilai kecocokan diri dan menyiapkan wawancara lebih matang.',
        highlights: [
          'Tersurat: Tertulis Jelas (Syarat & Tenggat)',
          'Tersirat: Makna Tersembunyi / Harapan Kultur Kerja',
          'Kunci: Cermati Diksi & Catatan Kaki',
        ],
        imageCaption: 'Menangkap pesan tersirat membantu memahami kualifikasi nyata di balik iklan lowongan atau beasiswa',
      },
      {
        heading: '3. Surat Lamaran Pekerjaan & Esai Pendidikan Lanjut',
        body:
          'Saat menyusun surat lamaran kerja atau surat motivasi kuliah/beasiswa, utamakan empat prinsip emas:\n1. Relevan dengan Posisi/Program: Sebutkan secara spesifik posisi yang dilamar atau program studi tujuan serta sumber informasinya.\n2. Tonjolkan Bukti Kompetensi: Cantumkan prestasi, pengalaman organisasi, magang, atau proyek sekolah yang benar-benar dikuasai.\n3. Format Rapi & Mudah Dibaca: Gunakan paragraf singkat, font formal yang konsisten, ukuran 11–12 pt, dan format berkas PDF saat mengirim surel.\n4. Periksa Ulang (Proofreading): Pastikan tidak ada salah eja nama instansi, salah lampiran, atau nomor kontak yang keliru.',
        highlights: [
          'Sebutkan Posisi/Program & Sumber Info',
          'Sertakan Bukti Prestasi & Pengalaman',
          'Kirim Berkas Rapi Berformat PDF',
        ],
        imageCaption: 'Surat lamaran yang jujur, spesifik, dan rapi membuka kesan pertama yang positif',
      },
      {
        heading: '4. Etika Komunikasi Digital (Surel Resmi)',
        body:
          'Saat ini banyak lamaran dan pendaftaran beasiswa dikirim melalui surat elektronik (surel). Terapkan etika komunikasi profesional:\n• Gunakan alamat surel yang profesional (memuat nama asli).\n• Tulis subjek jelas: mis. "Lamaran Staf Administrasi - Nama Lengkap".\n• Isi badan surel dengan sapaan resmi, pengantar singkat maksud pengiriman, serta ucapan terima kasih.\n• Beri nama file lampiran yang rapi: mis. "CV_Rina_Pratiwi.pdf" (bukan "dokumen_final_baru2.pdf").',
        highlights: [
          'Subjek Surel Spesifik & Informatif',
          'Alamat Surel & Nama File Profesional',
          'Periksa Lampiran Sebelum Tekan Kirim',
        ],
        imageCaption: 'Etika pengiriman surel mencerminkan kesiapanmu memasuki dunia pendidikan tinggi dan kerja',
      },
    ],
    artCards: [
      {
        badge: 'Evaluasi',
        title: 'Surat Resmi',
        detail: 'Memeriksa kelengkapan kop, tanggal, perihal, isi, lampiran, dan bahasa baku formal.',
      },
      {
        badge: 'Analisis',
        title: 'Tersurat & Tersirat',
        detail: 'Memisahkan syarat tertulis dari harapan kompetensi implisit dalam pengumuman karier.',
      },
      {
        badge: 'Praktik',
        title: 'Lamaran & Surel',
        detail: 'Merancang surat lamaran dan surel resmi yang profesional, jujur, dan siap kirim.',
      },
    ],
    keyConcepts: [
      { term: 'Surat Resmi', definition: 'Surat yang digunakan dalam komunikasi formal antarinstansi atau dengan lembaga menggunakan bahasa baku.' },
      { term: 'Informasi Tersurat', definition: 'Informasi yang dinyatakan secara langsung dan tertulis jelas di dalam teks.' },
      { term: 'Informasi Tersirat', definition: 'Makna atau pesan yang tidak tertulis langsung, tetapi dapat disimpulkan dari konteks dan pilihan kata.' },
      { term: 'Lampiran', definition: 'Dokumen pendukung (seperti CV, ijazah, sertifikat, atau portofolio) yang disertakan bersama surat utama.' },
      { term: 'Daftar Riwayat Hidup (CV)', definition: 'Ringkasan terstruktur berisi identitas, pendidikan, pengalaman, dan keterampilan pelamar.' },
      { term: 'Proofreading', definition: 'Proses penyuntingan akhir untuk mendeteksi kesalahan ketik, ejaan, tanda baca, atau data sebelum dokumen dikirim.' },
    ],
    workedExample:
      'Perbaikan Penulisan Alamat Tujuan & Kalimat Pembuka Surat Lamaran:\n• Kurang Tepat: "Kepada Yth. Bapak HRD PT Maju Jaya di tempat. Dengan ini saya yang dibawah ini mau melamar kerja."\n• Tepat (Baku & Efektif): "Yth. Manajer Sumber Daya Manusia PT Maju Jaya\nJalan Jenderal Sudirman No. 12, Bandar Lampung\nBerdasarkan informasi lowongan kerja pada laman resmi perusahaan tanggal 10 Januari, saya mengajukan lamaran untuk posisi Staf Administrasi."',
    reflectionQuestions: [
      'Mengapa penulisan kata "Kepada" sebelum "Yth." pada surat resmi dianggap tidak efektif?',
      'Berikan contoh satu kalimat dari pengumuman beasiswa/lowongan kerja yang mengandung pesan tersirat!',
      'Berkas pendukung apa saja yang sebaiknya mulai kamu rapikan sejak duduk di kelas XII?',
    ],
    practiceTask:
      'Cari 1 contoh pengumuman beasiswa pendidikan lanjut atau lowongan magang/kerja (nyata maupun dari sumber buku). (1) Identifikasi minimal 3 informasi tersurat dan 2 informasi tersirat di dalamnya. (2) Tulislah draf surat lamaran/permohonan satu halaman lengkap dengan bahasa baku, struktur resmi, dan daftar lampiran yang tepat!',
  },

  // =========================================================================
  // BAB 2 (Edisi Revisi 2025) — Menulis Artikel Ilmiah
  // =========================================================================
  {
    id: 'ba-bindo-xii-ganjil-rev2',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 5,
    chapterLabel: 'Bab 2 · Edisi Revisi 2025 (Ganjil)',
    title: 'Menulis Artikel Ilmiah',
    bookField: 'Bab 2',
    bookGrade: 'XII',
    bookTheme: 'Bab 2 (Revisi 2025) · Observasi, Riset & Pustaka',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil (Edisi Revisi 2025) — Mempelajari bacaan berbasis hasil observasi, penelitian sederhana, dan kajian pustaka untuk menyusun artikel ilmiah sistematis, tajam, dan teruji.',
    coverKey: 'bindo_xii_ganjil_rev2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XII (Edisi Revisi 2025)',
    learningObjectives: [
      'Membedakan artikel ilmiah murni (jurnal riset) dengan artikel ilmiah populer dari tujuan, struktur, dan ragam bahasanya.',
      'Mengolah data hasil observasi, penelitian sederhana, dan kajian pustaka menjadi pembahasan yang objektif dan runtut.',
      'Menyusun sistematika artikel ilmiah lengkap mulai dari judul, abstrak, pendahuluan, metode, hasil & pembahasan, simpulan, hingga daftar pustaka.',
      'Menyunting draf artikel ilmiah agar taat kaidah bahasa baku, kalimat efektif, dan etika kutipan tanpa plagiarisme.',
    ],
    summary:
      'Kemampuan menulis artikel ilmiah adalah bekal emas menjelang bangku perkuliahan maupun dunia profesional! Berbeda dengan opini bebas, artikel ilmiah memadukan pengamatan lapangan, data terukur, serta kajian pustaka dari para ahli. Di buku Edisi Revisi 2025 ini, kamu akan dibimbing langkah demi langkah mengubah rasa penasaran menjadi sebuah artikel ilmiah sederhana yang kredibel dan siap dipublikasikan di majalah sekolah maupun jurnal pelajar.',
    sections: [
      {
        heading: '1. Mengenal Artikel Ilmiah & Sumber Datanya',
        body:
          'Artikel ilmiah adalah tulisan factual yang menyajikan hasil observasi, penelitian, atau telaah pustaka secara ringkas, objektif, dan sistematis.\n\nTiga Penopang Data Utama:\n• Hasil Observasi: Pengamatan terencana langsung di lapangan (mis. kebiasaan literasi di perpustakaan atau pengelolaan sampah sekolah).\n• Penelitian Sederhana: Survei angket, wawancara terstruktur, atau uji coba perbandingan dengan catatan angka yang terukur.\n• Kajian Pustaka: Rangkuman teori, laporan resmi, atau jurnal terdahulu untuk membingkai dan menguatkan pembahasan.',
        highlights: [
          'Observasi Lapangan yang Terencana',
          'Data Penelitian / Survei Terukur',
          'Kajian Pustaka dari Jurnal & Buku Resmi',
        ],
        imageCaption: 'Kombinasi observasi, data ukur, dan kajian pustaka membangun fondasi artikel ilmiah kuat',
      },
      {
        heading: '2. Sistematika Penulisan Artikel Ilmiah',
        body:
          'Agar pembaca mudah menelusuri logika risetmu, susun artikel ilmiah mengikuti alur IMRaD + referensi:\n\n1. Judul & Identitas Penulis: Ringkas, lugas, memuat inti topik tanpa kata-kata berlebihan.\n2. Abstrak & Kata Kunci: Rangkuman mini (±100–200 kata) mencakup tujuan, metode, temuan utama, dan simpulan.\n3. Pendahuluan: Latar belakang masalah, kesenjangan fakta, kajian ringkas terdahulu, dan tujuan penulisan.\n4. Metode: Lokasi, waktu, objek/responden, serta cara pengumpulan dan pengolahan data.\n5. Hasil dan Pembahasan: Sajian tabel/grafik/uraian temuan yang ditafsirkan dan dikaitkan dengan teori.\n6. Simpulan & Daftar Pustaka: Jawaban padat atas tujuan beserta rujukan resmi yang konsisten.',
        highlights: [
          'Judul · Abstrak · Pendahuluan',
          'Metode · Hasil & Pembahasan (IMRaD)',
          'Simpulan & Daftar Pustaka Konsisten',
        ],
        imageCaption: 'Pola sistematis mempermudah pembaca memeriksa keabsahan alur berpikir penulis',
      },
      {
        heading: '3. Mengolah Tabel Data menjadi Pembahasan Tajam',
        body:
          'Data angka tidak boleh sekadar ditempel di dalam artikel—ia harus "diajak bicara"! Saat menulis bagian pembahasan:\n• Soroti Pola Utama: Sebutkan persentase tertinggi, terendah, atau perubahan paling mencolok.\n• Jelaskan Mengapa Terjadi: Hubungkan angka temuan dengan situasi nyata di lapangan atau teori dalam kajian pustaka.\n• Hindari Klaim Berlebih: Gunakan ungkapan hati-hati berbasis bukti seperti "hasil pengamatan menunjukkan..." atau "temuan ini mengindikasikan...".',
        highlights: [
          'Soroti Tren & Perbandingan Angka',
          'Kaitkan Temuan dengan Kajian Pustaka',
          'Gunakan Simpulan Proporsional Sesuai Data',
        ],
        imageCaption: 'Pembahasan yang tajam menafsirkan makna di balik tabel dan grafik observasi',
      },
      {
        heading: '4. Penyuntingan Bahasa & Parafrasa Antiplagiasi',
        body:
          'Sebelum artikel ilmiah diterbitkan, lakukan dua langkah penyuntingan akhir:\n• Cek Bahasa Baku & Kalimat Efektif: Pastikan subjek-predikat jelas, tidak boros kata, bermakna denotatif, dan tidak menyisipkan kata ganti "aku/saya".\n• Terapkan Parafrasa Jujur: Saat merujuk pendapat ahli, baca pahami intinya lalu tulis ulang dengan struktur kalimat sendiri sambil tetap mencantumkan nama pengarang dan tahun terbitnya.',
        highlights: [
          'Kalimat Efektif, Objektif & Denotatif',
          'Parafrasa Jujur Disertai Sumber',
          'Konsistensi Gaya Kutipan & EYD',
        ],
        imageCaption: 'Parafrasa yang tepat menjaga keaslian tulisan sekaligus menghormati sumber rujukan',
      },
    ],
    artCards: [
      {
        badge: 'Fondasi',
        title: 'Tiga Penopang Data',
        detail: 'Memadukan hasil observasi lapangan, survei sederhana, dan kajian pustaka resmi.',
      },
      {
        badge: 'Alur',
        title: 'Struktur IMRaD',
        detail: 'Pendahuluan, metode, hasil & pembahasan, hingga simpulan dan daftar pustaka.',
      },
      {
        badge: 'Integritas',
        title: 'Parafrasa & Sitasi',
        detail: 'Menulis ulang gagasan ahli dengan kata sendiri sambil mencantumkan rujukan sah.',
      },
    ],
    keyConcepts: [
      { term: 'Abstrak', definition: 'Ringkasan padat di awal artikel ilmiah yang memuat tujuan, metode, temuan utama, dan simpulan.' },
      { term: 'Kajian Pustaka', definition: 'Telaah atas buku, laporan, atau penelitian terdahulu yang relevan sebagai landasan ilmiah.' },
      { term: 'IMRaD', definition: 'Pola struktur artikel ilmiah: Introduction (Pendahuluan), Method, Results, and Discussion (Pembahasan).' },
      { term: 'Parafrasa', definition: 'Pengungkapan ulang gagasan dari sumber rujukan menggunakan kalimat sendiri tanpa mengubah maknanya.' },
      { term: 'Data Primer', definition: 'Data yang dikumpulkan langsung oleh penulis melalui observasi, wawancara, atau angket.' },
      { term: 'Artikel Ilmiah Populer', definition: 'Tulisan berbasis fakta ilmiah yang disajikan dengan bahasa lebih luwes agar mudah dibaca masyarakat umum.' },
    ],
    workedExample:
      'Contoh Pengubahan Kalimat Observasi menjadi Paragraf Pembahasan:\n• Kurang Tepat: "Banyak banget siswa yang malas ke perpustakaan karena sibuk main HP melulu."\n• Tepat (Ilmiah & Objektif): "Berdasarkan angket terhadap 60 siswa kelas XII, sebanyak 65% responden mengakses bahan bacaan melalui gawai dibandingkan kunjungan fisik ke perpustakaan. Temuan ini mengindikasikan perlunya penyediaan koleksi bacaan digital sekolah yang terkurasi."',
    reflectionQuestions: [
      'Apa perbedaan antara menempelkan tabel data mentah dan menyusun paragraf pembahasan yang bermakna?',
      'Mengapa abstrak biasanya baru ditulis paling akhir setelah seluruh isi artikel selesai?',
      'Bagaimana cara melakukan parafrasa yang jujur saat mengutip paragraf dari sebuah buku referensi?',
    ],
    practiceTask:
      'Susunlah 1 artikel ilmiah mini (2–3 halaman) bertema pendidikan, literasi, atau lingkungan sekolah berdasarkan observasi atau angket sederhana (minimal 15 responden). Pastikan memuat: Judul, Abstrak singkat (1 paragraf), Pendahuluan, Metode, Hasil & Pembahasan (dilengkapi 1 tabel/ringkasan data), Simpulan, serta minimal 2 sumber Daftar Pustaka!',
  },
];
