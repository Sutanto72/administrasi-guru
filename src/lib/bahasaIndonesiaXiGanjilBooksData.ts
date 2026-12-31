import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — Bahasa Indonesia Kelas XI Semester Ganjil
 * Mata Pelajaran: Bahasa Indonesia
 * Kelas XI · Fase F · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Mengenalkan dan Mempromosikan Produk Pangan Lokal Indonesia (Teks Argumentasi & Poster Persuasi)
 * - Bab 2: Menyajikan Berita Inovasi yang Menghibur (ADIKSIMBA, Piramida Terbalik & Vlog Berita)
 * - Bab 3: Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek (Cerpen Berlatar Sejarah, Unsur Intrinsik & Nilai Kehidupan)
 */
export const BAHASA_INDONESIA_KELAS_XI_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Mengenalkan dan Mempromosikan Produk Pangan Lokal Indonesia
  // =========================================================================
  {
    id: 'ba-bindo-xi-ganjil-bab1',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Bahasa Indonesia XI (Ganjil)',
    title: 'Mengenalkan dan Mempromosikan Produk Pangan Lokal Indonesia',
    bookField: 'Bab 1',
    bookGrade: 'XI',
    bookTheme: 'Bab 1 · Teks Argumentasi & Poster Persuasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Melatih literasi kritis melalui teks argumentasi ketahanan pangan lokal (sagu, singkong, jagung, umbi-umbian), identifikasi fakta vs opini, kohesi & koherensi paragraf, serta perancangan teks persuasi berupa poster promosi.',
    coverKey: 'bindo_xi_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XI',
    learningObjectives: [
      'Menjelaskan pengertian, tujuan, dan struktur teks argumentasi bertema ketahanan serta diversifikasi pangan lokal Indonesia.',
      'Membedakan kalimat fakta yang dapat dibuktikan kebenarannya dengan opini subjektif dalam tajuk rencana atau artikel pangan.',
      'Menganalisis serta menerapkan unsur kohesi (kepaduan bentuk) dan koherensi (kesatuan makna) untuk menyusun paragraf runtut.',
      'Merancang teks persuasi berupa poster kreatif guna mempromosikan produk olahan pangan lokal daerah secara efektif.',
    ],
    summary:
      'Tahukah kamu bahwa kekayaan sumber karbohidrat Nusantara tidak berhenti pada beras saja? Dari sagu di Papua dan Maluku, jagung di Madura dan Nusa Tenggara, hingga singkong serta umbi-umbian di tanah Lampung, Indonesia memiliki lumbung pangan lokal yang menyehatkan dan ramah lingkungan! Di bab ini, kamu akan belajar menyusun argumen yang meyakinkan berbasis data faktual, merajut paragraf yang padu, serta mempromosikan pangan lokal lewat poster persuasi yang memikat.',
    sections: [
      {
        heading: '1. Teks Argumentasi: Menyuarakan Ketahanan Pangan Lokal',
        body:
          'Teks argumentasi adalah jenis teks yang berisi gagasan, pandangan, atau pendapat penulis mengenai suatu isu—disertai data faktual, alasan logis, serta analisis objektif untuk meyakinkan pembaca.\n\nStruktur inti teks argumentasi meliputi:\n• Pendahuluan (Tesis): Memperkenalkan topik pangan lokal sekaligus menyatakan posisi/pandangan penulis.\n• Tubuh Argumen: Menyajikan bukti nyata, angka produksi, kandungan gizi, hasil riset, serta perbandingan logis yang mendukung tesis.\n• Simpulan (Penegasan Ulang): Merangkum inti argumen dan menegaskan kembali ajakan atau rekomendasi penulis.\n\nCuplikan Teks Argumentasi Pangan Lokal:\n"Diversifikasi pangan lokal seperti singkong, sagu, jagung, dan umbi-umbian merupakan langkah strategis memperkuat ketahanan pangan nasional. Selain menurunkan ketergantungan impor gandum, bahan pangan lokal tumbuh subur sesuai iklim tropis Indonesia, kaya serat, serta menggerakkan ekonomi petani daerah. Apabila generasi muda mulai mengolah dan membiasakan konsumsi pangan lokal secara kreatif, kemandirian pangan Indonesia bukan lagi sekadar wacana."',
        highlights: [
          'Berbasis Data Faktual & Alasan Logis',
          'Struktur: Tesis · Argumen · Penegasan Ulang',
          'Contoh Pangan: Sagu, Singkong, Jagung & Umbi',
        ],
        imageCaption: 'Beragam komoditas pangan lokal Nusantara menjadi fondasi kemandirian pangan nasional',
      },
      {
        heading: '2. Identifikasi Fakta dan Opini dalam Artikel Pangan',
        body:
          'Saat membaca tajuk rencana atau artikel mengenai ketahanan pangan, pembaca kritis harus cermat memisahkan fakta dan opini agar tidak mudah terpengaruh klaim sepihak:\n\n• Fakta: Pernyataan yang benar-benar terjadi, memuat data objektif (angka, tanggal, tempat, sumber resmi), dan dapat dibuktikan kebenarannya oleh siapa saja.\n  Contoh: "Jagung, singkong, sagu, dan umbi-umbian merupakan sumber karbohidrat lokal yang dibudidayakan di berbagai wilayah Indonesia."\n\n• Opini: Pandangan, penilaian, saran, atau dugaan subjektif penulis yang bisa berbeda antarorang. Biasanya ditandai kata sifat penilaian atau penanda seperti menurut saya, sebaiknya, paling lezat, tampaknya, atau diharapkan.\n  Contoh: "Menurut saya, keripik singkong balado jauh lebih nikmat dan kekinian dibandingkan camilan berbahan tepung terigu."',
        highlights: [
          'Fakta: Objektif · Berbasis Data · Terbukti Nyata',
          'Opini: Subjektif · Pendapat/Saran Penulis',
          'Ciri Opini: sebaiknya, menurut saya, paling lezat',
        ],
        imageCaption: 'Memilah fakta dan opini melatih daya pikir kritis saat membaca artikel atau berita pangan',
      },
      {
        heading: '3. Kohesi dan Koherensi dalam Paragraf Argumentasi',
        body:
          'Argumen yang kuat akan sulit dipahami bila kalimat-kalimatnya melompat-lompat. Agar paragraf tersusun runtut dan enak dibaca, perhatikan dua kunci kepaduan ini:\n\n• Kohesi (Kepaduan Bentuk): Keterkaitan lahiriah antarkalimat melalui perangkat bahasa, seperti kata ganti (itu, tersebut, mereka), pengulangan kata kunci (repetisi), sinonim, atau konjungsi antarkalimat (oleh karena itu, selain itu, namun, bahkan).\n• Koherensi (Kesatuan Makna): Keterkaitan logis antargagasan sehingga seluruh kalimat mendukung satu ide pokok yang sama tanpa saling bertentangan.\n\nTips: Pastikan setiap paragraf memiliki satu ide pokok yang jelas dan gunakan pola pengembangan deduktif (umum–khusus) atau induktif (khusus–umum) secara konsisten.',
        highlights: [
          'Kohesi: Padu secara Bentuk & Konjungsi',
          'Koherensi: Satu Kesatuan Makna Logis',
          'Pola Paragraf: Deduktif maupun Induktif',
        ],
        imageCaption: 'Kohesi dan koherensi mengikat data serta alasan menjadi paragraf yang mengalir runtut',
      },
      {
        heading: '4. Teks Persuasi: Poster Promosi Produk Pangan Lokal',
        body:
          'Setelah argumen tersusun kuat, langkah berikutnya adalah mengajak masyarakat bertindak nyata melalui teks persuasi berbentuk poster. Poster menggabungkan pesan verbal yang singkat-persuasif dengan ilustrasi visual yang memikat agar dibaca dalam hitungan detik.\n\nCiri Poster Pangan Lokal yang Efektif:\n• Judul & Slogan Menarik: Gunakan kalimat ajakan aktif, hangat, dan mudah diingat (mis. "Cintai Pangan Lokal, Sehat Tubuh, Kuat Petani!").\n• Informasi Singkat & Jelas: Cantumkan keunggulan gizi, nama produk olahan (tepung mocaf, tiwul instan, mi sagu, bolu jagung), serta tempat memperolehnya.\n• Komposisi Visual Seimbang: Padukan warna hangat/segar khas hasil bumi, tipografi terbaca dari jauh, serta ilustrasi atau foto produk yang menggugah selera.\n• Etika Bahasa: Gunakan bahasa santun, jujur, tidak menyesatkan konsumen, dan tetap sesuai kaidah EYD.',
        highlights: [
          'Slogan Singkat, Aktif & Mudah Diingat',
          'Perpaduan Teks Persuasif & Visual Produk',
          'Jujur, Informatif & Menggugah Selera',
        ],
        imageCaption: 'Poster persuasi mengubah data pangan lokal menjadi ajakan konsumsi yang memikat publik',
      },
    ],
    artCards: [
      {
        badge: 'Kritis',
        title: 'Teks Argumentasi',
        detail: 'Memadukan tesis, data faktual, alasan logis, dan simpulan untuk meyakinkan pembaca.',
      },
      {
        badge: 'Struktur',
        title: 'Kohesi & Koherensi',
        detail: 'Kepaduan bentuk antarkalimat serta kesatuan makna logis dalam satu paragraf utuh.',
      },
      {
        badge: 'Aksi',
        title: 'Poster Persuasi',
        detail: 'Media visual-verbal singkat untuk mempromosikan dan mengajak konsumsi pangan lokal.',
      },
    ],
    keyConcepts: [
      { term: 'Teks Argumentasi', definition: 'Teks berisi pendapat penulis yang didukung data faktual dan penalaran logis untuk memengaruhi keyakinan pembaca.' },
      { term: 'Fakta', definition: 'Pernyataan objektif sesuai kenyataan yang dapat diverifikasi kebenarannya dengan bukti atau data.' },
      { term: 'Opini', definition: 'Pendapat, penilaian, atau harapan subjektif penulis yang belum tentu disetujui semua orang.' },
      { term: 'Kohesi', definition: 'Kepaduan bentuk antarkalimat yang dibangun melalui konjungsi, kata rujukan, repetisi, atau sinonim.' },
      { term: 'Koherensi', definition: 'Kesatuan dan kesinambungan makna logis antargagasan dalam sebuah paragraf.' },
      { term: 'Teks Persuasi', definition: 'Teks yang bertujuan membujuk atau mengajak pembaca melakukan tindakan tertentu secara sukarela.' },
    ],
    workedExample:
      'Latihan Membedakan Fakta vs Opini pada Isu Pangan Lokal:\n• Kalimat Fakta: "Tepung mocaf diolah dari singkong lokal yang telah melalui proses fermentasi sehingga bebas gluten."\n• Kalimat Opini: "Menurut saya, semua toko kue sebaiknya mengganti separuh stok terigunya dengan tepung mocaf agar rasa kue terasa lebih istimewa."',
    reflectionQuestions: [
      'Mengapa sebuah teks argumentasi perlu dilengkapi data faktual, bukan hanya pendapat pribadi penulis?',
      'Berikan masing-masing 1 contoh kalimat fakta dan 1 contoh kalimat opini tentang pangan lokal di daerahmu!',
      'Bagaimana peran konjungsi seperti "selain itu" dan "oleh karena itu" dalam membangun kohesi paragraf?',
    ],
    practiceTask:
      'Pilihlah satu komoditas pangan lokal di lingkunganmu (mis. singkong, pisang, jagung, ubi ungu, atau sagu). (1) Tulis 1 paragraf argumentasi (5–7 kalimat) yang kohesif dan koheren dengan minimal 2 kalimat fakta. (2) Rancang sketsa poster persuasi berukuran A4 untuk mempromosikan olahan modern dari bahan pangan lokal tersebut lengkap dengan slogan utama!',
  },

  // =========================================================================
  // BAB 2 — Menyajikan Berita Inovasi yang Menghibur
  // =========================================================================
  {
    id: 'ba-bindo-xi-ganjil-bab2',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Bahasa Indonesia XI (Ganjil)',
    title: 'Menyajikan Berita Inovasi yang Menghibur',
    bookField: 'Bab 2',
    bookGrade: 'XI',
    bookTheme: 'Bab 2 · Teks Berita, Piramida Terbalik & Vlog',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Mempelajari jurnalistik modern seputar inovasi kreatif melalui unsur ADIKSIMBA, struktur piramida terbalik (judul, teras, tubuh, ekor berita), serta penyajian berita digital dalam format vlog.',
    coverKey: 'bindo_xi_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XI',
    learningObjectives: [
      'Mengidentifikasi keenam unsur pokok berita (ADIKSIMBA) secara akurat dalam teks berita inovasi.',
      'Menganalisis struktur piramida terbalik berita: judul (headline), teras (lead), tubuh (body), dan ekor (leg).',
      'Membedakan karakteristik penyajian berita cetak/daring dengan berita digital audio-visual berupa vlog.',
      'Menyusun naskah berita inovasi singkat dan mempresentasikannya menjadi liputan vlog yang informatif sekaligus menghibur.',
    ],
    summary:
      'Siapa bilang berita selalu terasa kaku dan membosankan? Kabar tentang pelajar pencipta lampu dari limbah botol, inovasi robot pemilah sampah, hingga aplikasi pelestari bahasa daerah justru seru, menginspirasi, dan menyenangkan untuk diikuti! Dalam bab ini, kamu akan menyelami dunia jurnalistik masa kini: meramu unsur ADIKSIMBA dalam struktur piramida terbalik, lalu menghidupkannya lewat liputan digital berbentuk vlog yang jernih dan kreatif.',
    sections: [
      {
        heading: '1. Unsur Berita Inovasi: Formula ADIKSIMBA',
        body:
          'Setiap berita yang utuh dan tepercaya wajib menjawab enam pertanyaan kunci yang disingkat ADIKSIMBA (dalam bahasa Inggris dikenal sebagai 5W + 1H):\n\n• Apa (What): Peristiwa atau inovasi apa yang terjadi? (Mis. siswa merancang alat penyiram tanaman otomatis bertenaga surya).\n• Di mana (Where): Lokasi terjadinya peristiwa atau tempat inovasi itu diuji coba.\n• Kapan (When): Waktu pelaksanaan kegiatan atau peluncuran karya.\n• Siapa (Who): Tokoh, tim, komunitas, atau narasumber yang terlibat.\n• Mengapa (Why): Latar belakang, alasan, atau masalah yang mendorong lahirnya inovasi tersebut.\n• Bagaimana (How): Proses kerja, tahapan pembuatan, hingga dampak atau tanggapan masyarakat terhadap inovasi.',
        highlights: [
          'Apa · Di mana · Kapan (Fakta Dasar)',
          'Siapa (Tokoh/Narasumber Terpercaya)',
          'Mengapa & Bagaimana (Alasan & Proses)',
        ],
        imageCaption: 'Enam unsur ADIKSIMBA memastikan berita lengkap, akurat, dan tidak menimbulkan salah paham',
      },
      {
        heading: '2. Struktur Piramida Terbalik dalam Teks Berita',
        body:
          'Berita umumnya disusun mengikuti pola piramida terbalik—informasi terpenting diletakkan di bagian paling atas agar pembaca segera memahami inti peristiwa dalam hitungan detik, sementara detail tambahan diletakkan di bagian bawah:\n\n1. Judul Berita (Headline): Ringkas, padat, memikat rasa ingin tahu, namun tetap akurat dan tidak berlebihan (bukan clickbait).\n2. Teras Berita (Lead): Paragraf pembuka yang merangkum inti berita (minimal memuat apa, siapa, di mana, dan kapan).\n3. Tubuh Berita (Body): Menguraikan rincian kronologi, data pendukung, cara kerja inovasi, serta kutipan langsung narasumber (unsur mengapa dan bagaimana).\n4. Ekor Berita (Leg): Informasi pelengkap seperti rencana pengembangan ke depan, jadwal pameran, atau latar singkat tim pembuat.',
        highlights: [
          'Headline: Judul Singkat, Akurat & Memikat',
          'Lead: Inti Utama Berita di Paragraf Pertama',
          'Body: Rincian, Data & Kutipan Narasumber',
          'Leg: Informasi Tambahan & Rencana Lanjut',
        ],
        imageCaption: 'Piramida terbalik menaruh informasi paling penting di puncak agar pembaca cepat menangkap inti berita',
      },
      {
        heading: '3. Kaidah Kebahasaan Berita yang Informatif & Segar',
        body:
          'Agar berita inovasi enak dibaca oleh pelajar maupun masyarakat umum, gunakan bahasa jurnalistik yang cermat dan hidup:\n• Bahasa Baku, Ringkas & Jelas: Pilih kalimat efektif tanpa pengulangan kata yang bertele-tele.\n• Kalimat Langsung & Tidak Langsung: Hadirkan kutipan asli narasumber memakai tanda petik ganda ("...") untuk menambah keaslian dan kedekatan emosional.\n• Verba Pewarta: Gunakan kata kerja seperti menuturkan, menjelaskan, mengungkapkan, menambahkan, atau memaparkan.\n• Keterangan Waktu & Tempat yang Spesifik: Menjaga akurasi fakta dan konteks peristiwa (hindari kata kabur seperti "kemarin lusa di suatu tempat").',
        highlights: [
          'Kalimat Efektif, Lugas & Bebas Ambigu',
          'Kutipan Langsung Memakai Tanda Petik ("...")',
          'Verba Pewarta: Menuturkan · Memaparkan',
        ],
        imageCaption: 'Kutipan narasumber yang tepat menghidupkan cerita inovasi di balik data teknis',
      },
      {
        heading: '4. Penyajian Berita Digital: Mengemas Liputan dalam Vlog',
        body:
          'Di era digital, berita inovasi sering disajikan dalam bentuk vlog (video blog) agar lebih interaktif, visual, dan menghibur tanpa mengurangi akurasi fakta. Reporter tampil langsung di layar sambil memperlihatkan cara kerja inovasi secara nyata.\n\nTahapan Membuat Vlog Berita Inovasi:\n• Praproduksi: Riset fakta ADIKSIMBA, tentukan narasumber, susun naskah singkat (pembuka–isi–penutup), serta siapkan daftar pengambilan gambar (shot list).\n• Produksi: Perhatikan pencahayaan wajah, kejelasan suara (mikrofon), sudut kamera stabil, ekspresi ramah komunikatif, dan ambil B-roll (cuplikan dekat alat/proses).\n• Pascaproduksi: Sunting alur video dengan tempo nyaman, tambahkan teks penjelas (lower third nama narasumber/lokasi), takarir (subtitle), dan musik latar lembut agar suara bicara tetap jernih.',
        highlights: [
          'Praproduksi: Riset ADIKSIMBA & Naskah',
          'Produksi: Audio Jernih, Ekspresi & B-roll',
          'Pascaproduksi: Subtitle & Musik Lembut',
        ],
        imageCaption: 'Vlog memadukan keakuratan jurnalistik dengan visual dinamis yang mudah dinikmati generasi digital',
      },
    ],
    artCards: [
      {
        badge: 'Isi',
        title: 'Formula ADIKSIMBA',
        detail: 'Enam pertanyaan kunci yang menjamin kelengkapan fakta dalam setiap liputan inovasi.',
      },
      {
        badge: 'Pola',
        title: 'Piramida Terbalik',
        detail: 'Urutan headline, lead, body, dan leg dari informasi terpenting ke rincian pelengkap.',
      },
      {
        badge: 'Digital',
        title: 'Vlog Berita Inovasi',
        detail: 'Liputan audio-visual interaktif yang tetap akurat, jujur, komunikatif, dan menghibur.',
      },
    ],
    keyConcepts: [
      { term: 'ADIKSIMBA', definition: 'Akronim enam unsur pokok berita: Apa, Di mana, Kapan, Siapa, Mengapa, dan Bagaimana.' },
      { term: 'Piramida Terbalik', definition: 'Pola penulisan berita yang menempatkan fakta paling penting di awal lalu diikuti rincian tambahan.' },
      { term: 'Teras Berita (Lead)', definition: 'Paragraf pertama berita yang memuat ringkasan inti peristiwa untuk menarik perhatian pembaca.' },
      { term: 'Verba Pewarta', definition: 'Kata kerja yang menandai ucapan narasumber, misalnya mengatakan, menjelaskan, atau menegaskan.' },
      { term: 'Vlog Berita', definition: 'Liputan jurnalistik berbentuk video blog yang memadukan paparan pembawa acara dengan visual lokasi.' },
      { term: 'B-Roll', definition: 'Cuplikan gambar pendukung (mis. aktivitas eksperimen atau detail alat) yang memperkaya narasi video.' },
    ],
    workedExample:
      'Contoh Teras Berita (Lead) Inovasi Sekolah:\n"Tim ekstrakurikuler Sains SMAN 2 Buay Bahuga berhasil merakit alat komposter pintar berbahan ember bekas dan sensor kelembapan sederhana di laboratorium sekolah, Rabu (14/10). Inovasi ramah kantong ini mampu mempercepat pengolahan sampah daun kantin menjadi pupuk organik cair dalam waktu dua pekan."',
    reflectionQuestions: [
      'Unsur ADIKSIMBA mana sajakah yang sudah tampak pada contoh teras berita (lead) di atas?',
      'Mengapa struktur piramida terbalik lebih memudahkan pembaca berita dibandingkan menaruh inti cerita di akhir?',
      'Apa saja hal penting yang harus dijaga agar vlog berita tetap menghibur tanpa mengorbankan kebenaran fakta?',
    ],
    practiceTask:
      'Temukan 1 inovasi menarik di lingkungan sekolah atau sekitarmu (mis. pengolahan sampah kreatif, alat peraga sederhana, atau proyek digital siswa). Susun teks berita singkat 4 paragraf mengikuti struktur piramida terbalik (judul, teras, tubuh dengan 1 kutipan narasumber, dan ekor berita). Selanjutnya, buat rancangan naskah vlog berdurasi 1–2 menit berdasarkan berita tersebut!',
  },

  // =========================================================================
  // BAB 3 — Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek
  // =========================================================================
  {
    id: 'ba-bindo-xi-ganjil-bab3',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Bahasa Indonesia XI (Ganjil)',
    title: 'Menggali Nilai Sejarah Bangsa Lewat Cerita Pendek',
    bookField: 'Bab 3',
    bookGrade: 'XI',
    bookTheme: 'Bab 3 · Cerpen Sejarah, Unsur Intrinsik & Nilai',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Menyelami kisah perjuangan dan peristiwa masa lalu melalui cerpen berlatar sejarah Indonesia, menganalisis unsur intrinsik lengkap, serta memetik nilai sejarah, kepahlawanan, sosial, budaya, dan moral.',
    coverKey: 'bindo_xi_ganjil_bab3',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XI',
    learningObjectives: [
      'Menjelaskan pengertian serta kekhasan cerpen berlatar sejarah Indonesia sebagai perpaduan fakta masa lalu dan imajinasi sastra.',
      'Menganalisis unsur intrinsik cerpen: tema, tokoh dan penokohan, alur, latar (tempat, waktu, suasana), sudut pandang, serta amanat.',
      'Mengidentifikasi nilai-nilai kehidupan dalam cerpen sejarah (nilai sejarah, kepahlawanan, sosial, budaya, dan moral).',
      'Menulis cerpen singkat atau resensi naratif yang meneladani semangat persatuan dan perjuangan bangsa di masa kini.',
    ],
    summary:
      'Sejarah tidak hanya hidup di lembaran arsip dan tanggal-tanggal pertempuran; ia berdenyut hangat di dalam cerita pendek! Lewat cerpen berlatar sejarah, kita bisa merasakan debar jantung para pemuda di balik surat kabar bawah tanah, keteguhan rakyat mempertahankan jembatan desa, hingga hangatnya gotong royong di masa sulit. Di bab ini, kamu akan membedah unsur intrinsik cerpen dan menggali nilai-nilai luhur bangsa yang tetap relevan untuk kehidupanmu hari ini.',
    sections: [
      {
        heading: '1. Mengenal Cerpen Berlatar Sejarah Indonesia',
        body:
          'Cerita pendek (cerpen) adalah karya prosa fiksi yang dapat selesai dibaca dalam sekali duduk dengan fokus pada satu konflik utama. Ketika sebuah cerpen mengangkat peristiwa, tokoh, atau atmosfer masa lalu Nusantara—seperti era pergerakan nasional, perjuangan mempertahankan kemerdekaan, atau momen Sumpah Pemuda—ia disebut cerpen berlatar sejarah.\n\nPerpaduan Unik Sastra & Sejarah:\n• Fakta Historis sebagai Bingkai: Latar tahun, lokasi penting, suasana zaman, atau peristiwa nyata dijaga kewajarannya sesuai catatan sejarah.\n• Imajinasi sebagai Jiwa: Pengarang menghidupkan dialog, perasaan batin tokoh, dan sudut pandang manusia biasa agar pembaca ikut berempati merasakan denyut sejarah.',
        highlights: [
          'Fokus Satu Konflik · Selesai Sekali Duduk',
          'Bingkai: Peristiwa, Tahun & Suasana Zaman',
          'Jiwa: Empati, Dialog & Sisi Kemanusiaan',
        ],
        imageCaption: 'Cerpen sejarah mengajak pembaca merasakan langsung emosi dan dilema manusia di masa lampau',
      },
      {
        heading: '2. Enam Unsur Intrinsik Pembangun Cerpen',
        body:
          'Untuk memahami keutuhan cerita secara mendalam, bedahlah enam unsur intrinsik yang bekerja saling mengait di dalam cerpen:\n\n1. Tema: Gagasan sentral atau inti persoalan yang menjiwai seluruh cerita (mis. keberanian membela kebenaran atau arti kemerdekaan sejati).\n2. Tokoh dan Penokohan: Pemeran cerita beserta wataknya—baik secara langsung (analitik) maupun tidak langsung (dramatik lewat dialog, tindakan, dan pikiran tokoh).\n3. Alur (Plot): Rangkaian peristiwa sebab-akibat (pengenalan–konflik–klimaks–peleraian–penyelesaian); dapat beralur maju, mundur (sorot balik), atau campuran.\n4. Latar (Setting): Mencakup latar tempat (stasiun tua, balai desa), latar waktu (Agustus 1945, menjelang fajar), dan latar suasana (tegang, haru, penuh harap).\n5. Sudut Pandang: Posisi pencerita—orang pertama ("aku") atau orang ketiga ("ia/mereka", serba tahu maupun terbatas).\n6. Amanat: Pesan moral atau hikmah kehidupan yang ingin dititipkan pengarang kepada pembaca.',
        highlights: [
          'Tema · Tokoh/Penokohan · Alur',
          'Latar Tempat, Waktu & Suasana',
          'Sudut Pandang & Amanat Cerita',
        ],
        imageCaption: 'Enam unsur intrinsik menjadi fondasi yang membuat kisah sejarah utuh dan menyentuh',
      },
      {
        heading: '3. Bacaan Mini: "Lentera di Balai Percetakan"',
        body:
          'Simak penggalan cerpen berlatar sejarah berikut:\n\n"Malam itu, Agustus 1945, bau tinta masih pekat menyelimuti ruang belakang percetakan kecil di dekat pasar. Lampu minyak hanya dinyalakan redup agar bayangannya tidak menembus celah jendela kayu. Tangan Damar gemetar ringan saat menata huruf-huruf timah untuk pamflet pengumuman kemerdekaan.\n\'Kalau tentara patroli lewat sekarang, kita semua dibawa,\' bisik Ratna sembari tetap melipat lembaran kertas dengan cekatan.\nDamar menarik napas panjang. Matanya menatap barisan kata tentang tanah air merdeka. \'Biar saja lampu kita kecil, Na. Asal rakyat di luar sana tahu fajar sudah tiba.\'\nDi luar, derap langkah ronda terdengar mendekat. Namun keduanya tak beranjak—justru menahan napas bersama demi menjaga kabar yang telah puluhan tahun ditunggu bangsa."',
        highlights: [
          'Latar Waktu: Malam Agustus 1945',
          'Latar Suasana: Tegang namun Penuh Harap',
          'Watak Tokoh: Berani, Teguh & Saling Menguatkan',
        ],
        imageCaption: 'Penggalan cerpen menampilkan keberanian warga biasa dalam menyebarkan kabar kemerdekaan',
      },
      {
        heading: '4. Memetik Lima Nilai Kehidupan dalam Cerpen Sejarah',
        body:
          'Dari tindakan tokoh dan peristiwa dalam cerpen sejarah, kita dapat menggali lima nilai luhur yang patut diteladani:\n\n• Nilai Sejarah: Mengingatkan kembali fakta, latar peristiwa, serta perjuangan bangsa pada masa tertentu.\n• Nilai Kepahlawanan (Heroik): Keberanian berkorban, ketangguhan mental, dan cinta tanah air tanpa pamrih.\n• Nilai Sosial: Semangat gotong royong, solidaritas, tolong-menolong, serta kepedulian terhadap sesama.\n• Nilai Budaya: Adat istiadat, tutur kata santun, busana, atau tradisi masyarakat yang melekat pada zamannya.\n• Nilai Moral: Pelajaran tentang kejujuran, tanggung jawab, kesetiaan, dan keberanian membela kebenaran.',
        highlights: [
          'Nilai Sejarah & Kepahlawanan',
          'Nilai Sosial (Gotong Royong & Solidaritas)',
          'Nilai Budaya & Nilai Moral Luhur',
        ],
        imageCaption: 'Nilai kepahlawanan masa lalu dapat diterjemahkan menjadi aksi jujur dan peduli di masa kini',
      },
    ],
    artCards: [
      {
        badge: 'Analisis',
        title: 'Unsur Intrinsik',
        detail: 'Tema, tokoh/penokohan, alur, latar tiga dimensi, sudut pandang, dan amanat cerita.',
      },
      {
        badge: 'Konteks',
        title: 'Bingkai Sejarah',
        detail: 'Keterpaduan suasana zaman faktual dengan empati tokoh rekaan yang dekat di hati.',
      },
      {
        badge: 'Teladan',
        title: 'Nilai Kehidupan',
        detail: 'Pesan sejarah, kepahlawanan, sosial, budaya, dan moral yang relevan sepanjang masa.',
      },
    ],
    keyConcepts: [
      { term: 'Cerpen Sejarah', definition: 'Cerita pendek yang mengangkat peristiwa, tokoh, atau latar suasana zaman lampau sebagai bingkai kisah.' },
      { term: 'Penokohan Dramatik', definition: 'Penggambaran watak tokoh secara tidak langsung melalui dialog, tindakan, ekspresi, dan reaksi tokoh lain.' },
      { term: 'Alur Sorot Balik', definition: 'Pengurutan peristiwa cerita yang sesekali menengok kembali kejadian masa lalu (flashback).' },
      { term: 'Latar Suasana', definition: 'Kondisi emosional atau psikologis yang menyelimuti adegan cerita, seperti tegang, haru, atau khidmat.' },
      { term: 'Nilai Kepahlawanan', definition: 'Nilai yang mencerminkan keberanian, rela berkorban, keteguhan hati, dan pengabdian bagi bangsa.' },
      { term: 'Nilai Sosial', definition: 'Nilai yang berkaitan dengan interaksi, empati, persatuan, dan gotong royong antaranggota masyarakat.' },
    ],
    workedExample:
      'Analisis Singkat "Lentera di Balai Percetakan":\n• Latar Tempat/Waktu/Suasana: Ruang belakang percetakan kecil / malam Agustus 1945 / tegang dan penuh harap.\n• Sudut Pandang: Orang ketiga terbatas (mengikuti tindakan Damar dan Ratna).\n• Nilai Kepahlawanan & Sosial: Keduanya bahu-membahu menyebarkan kabar kemerdekaan meski diliputi risiko bahaya patroli.\n• Amanat: Keberanian menjaga kebenaran dan saling menguatkan dapat menerangi masa depan bangsa.',
    reflectionQuestions: [
      'Bagian dialog mana dalam penggalan "Lentera di Balai Percetakan" yang paling jelas menunjukkan watak berani tokoh Damar?',
      'Bagaimana cara membedakan nilai sejarah dengan nilai moral saat menganalisis sebuah cerpen?',
      'Nilai kepahlawanan apa yang bisa kamu terapkan dalam kehidupan pelajar di era sekarang?',
    ],
    practiceTask:
      'Bacalah 1 cerpen bertema sejarah atau perjuangan Indonesia (boleh dari buku perpustakaan atau sumber tepercaya). Buatlah peta analisis intrinsik lengkap (tema, tokoh & penokohan, alur, latar tempat-waktu-suasana, sudut pandang, amanat), lalu tuliskan minimal 3 nilai kehidupan beserta bukti kutipan kalimatnya!',
  },
];
