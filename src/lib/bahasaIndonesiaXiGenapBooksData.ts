import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — Bahasa Indonesia Kelas XI Semester Genap
 * Mata Pelajaran: Bahasa Indonesia
 * Kelas XI · Fase F · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 4: Menulis Puisi yang Menginspirasikan Adanya Kesempatan untuk Semua (Cerpen Pemantik, Puisi Modern & Musikalisasi)
 * - Bab 5: Mengenal Keberagaman Indonesia Lewat Pertunjukan Drama (Perbandingan Sastra, Naskah Drama & Pamflet)
 * - Bab 6: Berperan dalam Konservasi Alam Indonesia Lewat Karya Ilmiah (Artikel Lingkungan, Struktur & Kaidah Ilmiah)
 */
export const BAHASA_INDONESIA_KELAS_XI_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 4 — Menulis Puisi yang Menginspirasikan Kesempatan untuk Semua
  // =========================================================================
  {
    id: 'ba-bindo-xi-genap-bab4',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · Bahasa Indonesia XI (Genap)',
    title: 'Menulis Puisi yang Menginspirasikan Adanya Kesempatan untuk Semua',
    bookField: 'Bab 4',
    bookGrade: 'XI',
    bookTheme: 'Bab 4 · Puisi Modern, Empati & Musikalisasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Menggali inspirasi kesetaraan melalui teks cerpen pemantik, membedah unsur fisik & batin puisi modern (diksi, majas, imaji, rima, tema, nada, amanat), serta panduan menyajikan musikalisasi puisi yang menyentuh.',
    coverKey: 'bindo_xi_genap_bab4',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XI',
    learningObjectives: [
      'Menemukan gagasan empati dan kesetaraan kesempatan dari teks cerpen pemantik sebagai ilham penciptaan puisi.',
      'Menganalisis unsur fisik puisi (diksi, majas, imaji, rima, tipografi) dan unsur batin (tema, perasaan, nada, amanat).',
      'Menulis puisi modern orisinal yang menginspirasi semangat inklusi dan kesempatan belajar untuk semua kalangan.',
      'Merancang serta mementaskan musikalisasi puisi dengan penghayatan, intonasi, dan aransemen musik yang selaras.',
    ],
    summary:
      'Setiap manusia berhak mendapatkan kesempatan bermimpi, belajar, dan berkarya tanpa dibatasi latar belakang maupun keterbatasan fisik. Puisi menjadi jembatan lembut yang mampu mengetuk empati jauh lebih dalam daripada sekadar seruan biasa! Di bab ini, kamu akan berangkat dari sebuah cerpen pemantik sosial, mengubah renungan itu menjadi larik-larik puisi modern yang kaya imaji, lalu menghidupkannya lewat pementasan musikalisasi puisi.',
    sections: [
      {
        heading: '1. Cerpen Pemantik: Menyalakan Empati & Kesetaraan',
        body:
          'Inspirasi puisi yang kuat sering lahir dari kepekaan kita mengamati kisah manusia sehari-hari. Bacalah cerpen pemantik singkat berikut:\n\n"Setiap pagi sebelum bel berbunyi, Rani memarkir kursi rodanya di depan tangga perpustakaan yang belum memiliki jalur landai. Ia tidak pernah mengeluh—hanya menatap rak buku lantai atas sambil mencatat daftar bacaan yang ingin ia pinjam. Suatu siang, Bima dan teman-teman kelas XI mengusulkan papan jalur landai bersama guru dan komite sekolah. Minggu berikutnya, untuk pertama kalinya, roda kecil itu melaju lancar melewati ambang pintu. Rani tersenyum lebar; baginya, selembar papan kayu itu bukan sekadar alat bantu, melainkan pintu menuju dunia."\n\nDari cerita sederhana tersebut, kita menemukan tema besar: kepedulian kecil yang membuka kesempatan setara bagi semua orang.',
        highlights: [
          'Kepekaan Sosial Melahirkan Gagasan Sastra',
          'Kesetaraan: Hak Belajar & Berkarya untuk Semua',
          'Alih Wahana: Dari Kisah Cerpen ke Larik Puisi',
        ],
        imageCaption: 'Empati terhadap sesama mengubah kisah nyata menjadi puisi yang menyentuh nurani',
      },
      {
        heading: '2. Unsur Fisik Puisi Modern',
        body:
          'Unsur fisik adalah elemen pembangun puisi yang tampak dan terdengar langsung pada susunan kata serta barisnya:\n\n• Diksi (Pilihan Kata): Kata-kata padat, bernilai rasa, dan bermakna ganda/konotatif yang mampu membangkitkan emosi kuat.\n• Majas (Bahasa Figuratif): Gaya bahasa seperti metafora, personifikasi, simile, atau hiperbola untuk memperkaya kedalaman makna.\n• Imaji (Citraan): Daya bayang pancaindra—penglihatan (visual), pendengaran (auditif), perabaan (taktil), hingga perasaan—yang membuat pembaca seolah merasakan isi puisi.\n• Rima & Irama: Pengulangan bunyi (awal, tengah, atau akhir larik) serta alunan panjang-pendek tekanan suara yang membangun kemerduan.\n• Tipografi: Tata letak baris, bait, dan tanda baca yang memperkuat nuansa visual puisi.',
        highlights: [
          'Diksi Konotatif & Bernilai Rasa Tinggi',
          'Majas: Metafora, Personifikasi & Simile',
          'Imaji Pancaindra · Rima & Tipografi',
        ],
        imageCaption: 'Diksi, majas, dan imaji merajut pesan kesetaraan menjadi larik puisi yang puitis',
      },
      {
        heading: '3. Unsur Batin Puisi Modern',
        body:
          'Di balik kata-kata indahnya, puisi modern menyimpan lapisan batin yang memberi ruh dan arah pemaknaan:\n\n• Tema: Pokok pikiran utama puisi (mis. inklusi pendidikan, harapan yang setara, atau persahabatan lintas perbedaan).\n• Rasa (Feeling): Sikap emosional penyair terhadap objek yang diceritakan—seperti haru, kagum, empati, atau optimisme.\n• Nada (Tone): Sikap penyair kepada pembaca—misalnya mengajak lembut, menggugah semangat, atau mengajak merenung.\n• Amanat: Pesan mendalam yang diharapkan tumbuh di hati pembaca setelah menyimak puisi tersebut.',
        highlights: [
          'Tema: Pokok Pikiran Utama Puisi',
          'Rasa & Nada: Emosi & Sikap Penyair',
          'Amanat: Pesan Moral yang Menggugah',
        ],
        imageCaption: 'Unsur batin menyatukan ketulusan rasa penyair dengan empati di hati pembaca',
      },
      {
        heading: '4. Panduan Musikalisasi Puisi yang Menyentuh',
        body:
          'Musikalisasi puisi adalah seni memadukan pembacaan atau pelantunan puisi dengan iringan musik agar suasana batinnya terasa semakin hidup di hadapan penonton.\n\nLangkah Praktis Persiapan Musikalisasi:\n1. Pilih & Pahami Puisi: Tentukan suasana dominan puisi (teduh, haru, megah, atau penuh semangat).\n2. Tentukan Irama & Bentuk Sajian: Puisi dapat dibacakan dengan iringan musik latar (deklamasi bermusik), dilagukan sebagian, atau dinyanyikan utuh tanpa mengubah keaslian kata penyair.\n3. Padukan Alat Musik Sederhana: Gitar akustik, piano/keyboard, cajon, seruling, atau alat perkusi ringan sudah cukup menciptakan atmosfer hangat.\n4. Jaga Keseimbangan & Ekspresi: Pastikan volume musik tidak menenggelamkan vokal; latih artikulasi, jeda napas, kontak mata, serta penghayatan gerak yang wajar.',
        highlights: [
          'Selaraskan Nada Musik dengan Rasa Puisi',
          'Jaga Keaslian Teks & Kejelasan Vokal',
          'Gunakan Jeda, Intonasi & Ekspresi Tulus',
        ],
        imageCaption: 'Perpaduan vokal yang jujur dan iringan akustik sederhana menghidupkan ruh puisi di panggung',
      },
    ],
    artCards: [
      {
        badge: 'Ilham',
        title: 'Cerpen Pemantik',
        detail: 'Memetik kisah kesetaraan dan kepedulian sosial sebagai benih penciptaan puisi.',
      },
      {
        badge: 'Struktur',
        title: 'Unsur Fisik & Batin',
        detail: 'Diksi, majas, imaji, dan rima berpadu dengan tema, rasa, nada, serta amanat.',
      },
      {
        badge: 'Panggung',
        title: 'Musikalisasi Puisi',
        detail: 'Menghidupkan puisi lewat keselarasan aransemen musik, intonasi, dan penghayatan.',
      },
    ],
    keyConcepts: [
      { term: 'Diksi', definition: 'Pemilihan kata yang tepat, bernilai rasa, dan efektif untuk membangun efek keindahan maupun makna mendalam.' },
      { term: 'Imaji (Citraan)', definition: 'Ungkapan yang merangsang pancaindra pembaca sehingga mampu melihat, mendengar, atau merasakan isi puisi.' },
      { term: 'Majas Metafora', definition: 'Perbandingan langsung dua hal berbeda tanpa memakai kata pembanding seperti "bagai" atau "laksana".' },
      { term: 'Nada (Tone)', definition: 'Sikap penyair terhadap pembaca, misalnya menggugah, menghibur, menyindir halus, atau mengajak merenung.' },
      { term: 'Inklusi', definition: 'Prinsip memberi akses, ruang, dan kesempatan yang setara bagi setiap orang tanpa membeda-bedakan.' },
      { term: 'Musikalisasi Puisi', definition: 'Pementasan sastra yang memadukan teks puisi dengan alunan musik untuk memperkuat penghayatan.' },
    ],
    workedExample:
      'Contoh Puisi Singkat Bertema Kesempatan untuk Semua:\n"Tangga tak perlu jadi tembok,\nketika selembar papan merendah menyapa roda.\nDi rak yang sama, mimpi kita setara—\nmengeja huruf, menjemput fajar, bersama."\n• Unsur Fisik: Metafora ("tangga jadi tembok"), imaji visual ("papan menyapa roda"), rima lembut (rima akhir a–a pada larik 3–4).\n• Unsur Batin: Tema kesetaraan akses; nada hangat mengajak; amanat agar kita meruntuhkan hambatan bagi sesama.',
    reflectionQuestions: [
      'Citraan (imaji) apa yang paling kuat kamu tangkap dari contoh puisi di atas?',
      'Mengapa dalam musikalisasi puisi, volume alat musik tidak boleh menutupi suara pembaca atau penyanyi puisi?',
      'Peristiwa kecil apa di lingkungan sekolah yang dapat menginspirasimu menulis puisi tentang kesempatan setara?',
    ],
    practiceTask:
      'Tulislah 1 puisi modern orisinal (2–3 bait, 4 baris per bait) yang terinspirasi dari gagasan "kesempatan untuk semua". Tandai minimal 2 majas dan 2 jenis imaji di dalamnya. Lalu, susun panduan sederhana musikalisasi untuk puisimu (tempo musik, alat musik pilihan, serta bagian larik yang dibaca pelan atau penuh semangat)!',
  },

  // =========================================================================
  // BAB 5 — Mengenal Keberagaman Indonesia Lewat Pertunjukan Drama
  // =========================================================================
  {
    id: 'ba-bindo-xi-genap-bab5',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 5,
    chapterLabel: 'Bab 5 · Bahasa Indonesia XI (Genap)',
    title: 'Mengenal Keberagaman Indonesia Lewat Pertunjukan Drama',
    bookField: 'Bab 5',
    bookGrade: 'XI',
    bookTheme: 'Bab 5 · Naskah Drama, Pementasan & Pamflet',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Membandingkan tiga genre sastra (puisi, prosa/cerpen, drama), membedah struktur naskah drama bertema keberagaman (tokoh, watak, alur, latar, dialog, kramagung), serta merancang pamflet pertunjukan.',
    coverKey: 'bindo_xi_genap_bab5',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XI',
    learningObjectives: [
      'Membandingkan ciri khas bentuk, penyampaian, dan unsur utama dari karya sastra puisi, prosa/cerpen, dan drama.',
      'Menganalisis unsur naskah drama bertema keberagaman: tokoh, watak, alur, latar, dialog, serta petunjuk laku (kramagung).',
      'Mengidentifikasi peran unsur pementasan teater/drama (akting, tata panggung, busana, rias, pencahayaan, dan suara).',
      'Merancang teks pamflet pertunjukan drama yang informatif, menarik secara visual, serta menjunjung nilai kebinekaan.',
    ],
    summary:
      'Indonesia adalah panggung raksasa tempat ratusan suku, bahasa, kuliner, dan tradisi berdialog harmonis. Lewat pertunjukan drama, perbedaan itu tidak sekadar dihafalkan, melainkan dihidupkan langsung oleh suara, ekspresi, dan langkah para pemain di atas pentas! Di bab ini, kamu akan membandingkan dunia puisi, prosa, dan drama, mempelajari rahasia naskah serta kramagung, lalu merancang pamflet promosi pertunjukan yang memikat penonton.',
    sections: [
      {
        heading: '1. Perbandingan Tiga Karya Sastra: Puisi, Prosa & Drama',
        body:
          'Agar lebih peka terhadap kekuatan masing-masing genre, amatilah perbedaan mendasar ketiga karya sastra berikut:\n\n• Puisi: Ditulis dalam baris dan bait yang padat, sangat mengutamakan diksi, rima, serta keindahan bunyi untuk mengekspresikan emosi dan renungan batin.\n• Prosa (Cerpen/Novel): Ditulis dalam bentuk paragraf naratif panjang atau pendek; banyak memaparkan alur cerita, deskripsi latar, dan pergulatan batin tokoh lewat suara narator.\n• Drama: Ditulis dalam bentuk percakapan (dialog) dan petunjuk tindakan (kramagung); dirancang secara khusus untuk diperagakan atau dipentaskan di hadapan penonton oleh para pemeran.',
        highlights: [
          'Puisi: Bait Padat · Kaya Imaji & Rima',
          'Prosa: Paragraf Naratif · Peran Narator',
          'Drama: Dialog & Kramagung · Siap Dipentaskan',
        ],
        imageCaption: 'Ketiga genre sastra sama-sama mampu menyuarakan keindahan keberagaman Nusantara',
      },
      {
        heading: '2. Anatomi Naskah Drama: Dialog & Kramagung',
        body:
          'Dalam naskah drama, ada dua komponen penulisan khas yang selalu berdampingan:\n• Dialog (Wawancara/Cakapan): Ucapan langsung yang dituturkan para tokoh untuk menggerakkan konflik, membuka rahasia cerita, dan menampilkan watak.\n• Kramagung (Petunjuk Laku): Kalimat perintah atau keterangan di dalam tanda kurung (...) yang menjelaskan ekspresi, gerak tubuh, posisi panggung, nada suara, atau suasana latar—tidak ikut diucapkan pemeran!\n\nUnsur Pembangun Naskah Drama:\nTokoh & Watak (protagonis, antagonis, tritagonis), Alur (orientasi/prolog, komplikasi/konflik, klimaks, resolusi, epilog), Latar tempat/waktu/suasana, serta Amanat tentang persatuan dan saling menghargai.',
        highlights: [
          'Dialog: Penggerak Konflik & Cermin Watak',
          'Kramagung: Petunjuk Aksi di Dalam Kurung (...)',
          'Babak: Prolog · Dialog/Konflik · Epilog',
        ],
        imageCaption: 'Kramagung membimbing aktor menghidupkan emosi dan blocking tepat di atas panggung',
      },
      {
        heading: '3. Cuplikan Naskah Drama: "Meja Panjang Nusantara"',
        body:
          'Perhatikan bagaimana dialog dan kramagung membangun suasana kebinekaan berikut:\n\nLATAR: Halaman sekolah dihias bendera kain kecil. Satu meja panjang disiapkan untuk pameran kuliner daerah.\n\nSARI: (Tersenyum sambil meletakkan tampah berisi seruit dan keripik pisang Lampung) "Wah, harum rempahnya sudah tercium sampai gerbang! Kamu bawa apa dari keluargamu, Put?"\nPUTU: (Bersemangat, meletakkan wadah lawar dan sate lilit) "Ini resep ibu dari Bali, Sari. Eh, tapi kita susun berdampingan saja sama papeda milik Yohanes, ya!"\nYOHANES: (Tertawa hangat sambil merapikan taplak meja) "Setuju! Kalau semua rasa berkumpul di satu meja, tidak ada lagi yang merasa asing."\n(Mereka bertiga berjabat tangan lalu mempersilakan teman-teman dari berbagai kelas mencicipi.)',
        highlights: [
          'Tema: Keberagaman Budaya & Persahabatan',
          'Interaksi Hangat: Lampung, Bali & Papua',
          'Contoh Kramagung: (Tersenyum...), (Tertawa...)',
        ],
        imageCaption: 'Satu meja panjang simbol perjumpaan rasa, tradisi, dan persahabatan tanpa sekat',
      },
      {
        heading: '4. Unsur Pementasan & Teks Pamflet Pertunjukan',
        body:
          'Sebuah naskah hebat akan menjelma pertunjukan memukau berkat kerja sama tim artistik: pemeran/aktor (olah tubuh, vokal, ekspresi), sutradara, tata panggung (properti), tata busana & rias, tata cahaya, dan penata suara/musik daerah.\n\nAgar pertunjukan ramai ditonton, buatlah pamflet pertunjukan yang memuat informasi penting secara rapi dan menarik:\n• Judul Pementasan & Tema Keberagaman\n• Nama Komunitas/Kelas Penyelenggara & Sinopsis Singkat\n• Hari, Tanggal, Jam & Lokasi Pertunjukan\n• Harga Tiket / Keterangan Gratis & Kontak Narahubung\n• Visual khas pertunjukan (ilustrasi panggung, ragam motif daerah, warna kontras yang terbaca jelas).',
        highlights: [
          'Kolaborasi: Aktor, Sutradara & Penata Artistik',
          'Pamflet: Judul · Sinopsis · Jadwal · Lokasi',
          'Bahasa Komunikatif & Visual Budaya Kontras',
        ],
        imageCaption: 'Pamflet pertunjukan yang informatif mengundang penonton merayakan seni kebinekaan',
      },
    ],
    artCards: [
      {
        badge: 'Genre',
        title: 'Puisi, Prosa & Drama',
        detail: 'Membedakan bentuk bait, paragraf naratif, serta naskah dialog yang siap dipentaskan.',
      },
      {
        badge: 'Naskah',
        title: 'Dialog & Kramagung',
        detail: 'Paduan cakapan langsung tokoh dan petunjuk laku dalam kurung untuk menghidupkan adegan.',
      },
      {
        badge: 'Publikasi',
        title: 'Pamflet Pertunjukan',
        detail: 'Media promosi ringkas yang memuat judul, sinopsis, waktu, lokasi, dan kontak acara.',
      },
    ],
    keyConcepts: [
      { term: 'Kramagung', definition: 'Petunjuk laku, ekspresi, gerak, atau tata panggung di dalam naskah drama yang lazim ditulis dalam tanda kurung.' },
      { term: 'Prolog & Epilog', definition: 'Prolog adalah pembuka pengantar cerita; epilog adalah penutup atau simpulan di akhir pementasan.' },
      { term: 'Protagonis', definition: 'Tokoh utama yang mengemban nilai positif atau tujuan utama dalam konflik cerita.' },
      { term: 'Tata Panggung', definition: 'Penataan dekorasi, properti, dan ruang gerak agar sesuai dengan latar peristiwa drama.' },
      { term: 'Blocking', definition: 'Pengaturan posisi dan perpindahan langkah aktor di atas panggung agar terlihat seimbang dan jelas.' },
      { term: 'Pamflet', definition: 'Selebaran cetak atau digital berisi informasi ringkas untuk mempromosikan acara pertunjukan.' },
    ],
    workedExample:
      'Format Teks Pamflet Pertunjukan Drama Kelas XI:\n• Judul: "Panggung Kebinekaan: Meja Panjang Nusantara"\n• Sinopsis: Kisah hangat pelajar dari berbagai daerah yang menyatukan perbedaan tradisi lewat festival persahabatan.\n• Waktu & Tempat: Sabtu, 21 Maret · Pukul 09.00 WIB · Aula SMAN 2 Buay Bahuga.\n• Info: Gratis untuk seluruh warga sekolah · Narahubung: Panitia Teater XI (OSIS).',
    reflectionQuestions: [
      'Apa perbedaan utama antara cara penyajian cerita pada cerpen (prosa) dan pada naskah drama?',
      'Mengapa petunjuk kramagung sangat penting bagi seorang aktor maupun sutradara saat latihan?',
      'Informasi wajib apa saja yang tidak boleh tertinggal ketika merancang pamflet pertunjukan drama?',
    ],
    practiceTask:
      'Secara berkelompok (3–4 orang), tulislah 1 adegan pendek naskah drama bertema keberagaman budaya atau toleransi di sekolah (minimal 12 baris dialog lengkap dengan kramagung). Setelah itu, buatlah rancangan pamflet digital atau gambar tangan untuk mempromosikan pertunjukan drama kelompokmu!',
  },

  // =========================================================================
  // BAB 6 — Berperan dalam Konservasi Alam Indonesia Lewat Karya Ilmiah
  // =========================================================================
  {
    id: 'ba-bindo-xi-genap-bab6',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 6,
    chapterLabel: 'Bab 6 · Bahasa Indonesia XI (Genap)',
    title: 'Berperan dalam Konservasi Alam Indonesia Lewat Karya Ilmiah',
    bookField: 'Bab 6',
    bookGrade: 'XI',
    bookTheme: 'Bab 6 · Karya Ilmiah & Konservasi Lingkungan',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Mengkaji artikel dan karya ilmiah bertema konservasi alam Nusantara, memahami struktur lengkap karya ilmiah (judul hingga daftar pustaka), serta menerapkan kaidah bahasa baku, denotatif, objektif, dan reproduktif.',
    coverKey: 'bindo_xi_genap_bab6',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas XI',
    learningObjectives: [
      'Menjelaskan pengertian, fungsi, dan pentingnya karya ilmiah dalam mendukung upaya pelestarian/konservasi alam Indonesia.',
      'Mengidentifikasi struktur sistematis karya ilmiah: judul, pendahuluan, kerangka teoretis, metodologi, pembahasan, simpulan, dan daftar pustaka.',
      'Menerapkan kaidah kebahasaan karya ilmiah yang baku, bermakna denotatif, objektif, lugas, dan reproduktif.',
      'Menyusun kerangka serta draf artikel ilmiah populer sederhana mengenai isu lingkungan atau konservasi di daerah sekitar.',
    ],
    summary:
      'Bagaimana cara generasi muda ikut menjaga hutan hujan, ekosistem sungai, pesisir mangrove, dan satwa langka Indonesia? Salah satunya melalui tulisan berbasis riset yang sahih: karya ilmiah! Dengan mengumpulkan data nyata dan menuliskannya secara jujur serta sistematis, gagasan konservasi kita dapat meyakinkan sekolah, masyarakat, hingga pengambil kebijakan. Di bab penutup kelas XI ini, kamu akan menguasai anatomi lengkap dan gaya bahasa karya ilmiah.',
    sections: [
      {
        heading: '1. Mengapa Karya Ilmiah Penting bagi Konservasi Alam?',
        body:
          'Karya ilmiah adalah laporan tertulis yang memaparkan hasil pengamatan, kajian pustaka, atau penelitian berdasarkan metode ilmiah yang dapat diuji kebenarannya. Dalam isu lingkungan, rasa peduli saja belum cukup—solusi konservasi membutuhkan data yang akurat!\n\nContoh Topik Konservasi Pelajar:\n• Efektivitas penanaman pohon peneduh atau mangrove dalam mengurangi abrasi dan panas lingkungan.\n• Pemetaan volume sampah plastik di lingkungan sekolah dan dampaknya terhadap kebersihan saluran air.\n• Peran taman keanekaragaman hayati sekolah sebagai ruang hidup kupu-kupu dan burung lokal.',
        highlights: [
          'Berbasis Riset, Data & Metode Ilmiah',
          'Menjawab Persoalan Konservasi secara Nyata',
          'Terbuka untuk Diuji & Dikembangkan Ulang',
        ],
        imageCaption: 'Data hasil penelitian lapangan memperkuat langkah nyata pelestarian lingkungan Indonesia',
      },
      {
        heading: '2. Struktur Lengkap Karya Ilmiah Sistematis',
        body:
          'Agar hasil penelitian mudah diikuti pembaca dan ilmuwan lain, karya ilmiah disusun menurut kerangka baku berikut:\n\n1. Judul: Ringkas, spesifik, mencerminkan variabel penelitian, dan bebas makna kiasan.\n2. Pendahuluan: Berisi latar belakang masalah, rumusan masalah (pertanyaan penelitian), tujuan, dan manfaat.\n3. Kerangka Teoretis (Tinjauan Pustaka): Ringkasan teori, konsep, atau temuan riset terdahulu dari sumber tepercaya.\n4. Metodologi Penelitian: Waktu/lokasi, jenis penelitian, teknik pengumpulan data (observasi, wawancara, angket), dan cara analisis.\n5. Pembahasan: Penyajian hasil data (teks/tabel/grafik) sekaligus penafsiran yang dikaitkan dengan teori.\n6. Simpulan & Saran: Jawaban singkat atas rumusan masalah beserta rekomendasi praktis.\n7. Daftar Pustaka: Daftar rujukan buku, jurnal, atau artikel resmi yang dikutip secara konsisten.',
        highlights: [
          'Judul · Pendahuluan · Kerangka Teoretis',
          'Metodologi · Pembahasan Data · Simpulan',
          'Daftar Pustaka Resmi & Konsisten',
        ],
        imageCaption: 'Tujuh bagian struktur menjaga karya ilmiah tetap runtut, transparan, dan kredibel',
      },
      {
        heading: '3. Kaidah Kebahasaan Karya Ilmiah',
        body:
          'Karya ilmiah memiliki gaya bahasa khas yang berbeda dari cerpen maupun puisi agar pembaca menangkap satu tafsir yang pasti:\n\n• Bahasa Baku: Taat pada kaidah ejaan (EYD) dan kosakata standar KBBI (hindari kata gaul atau ragam lisan).\n• Bermakna Denotatif: Menggunakan makna lugas sesuai kamus, bukan makna kiasan/konotatif (tulis "hutan mengalami penurunan luas", bukan "paru-paru bumi sedang menangis").\n• Objektif & Impersonal: Berfokus pada data dan fakta tanpa mencampuradukkan perasaan pribadi; hindari kata ganti saya/aku—gunakan bentuk pasif atau kata penulis/peneliti.\n• Reproduktif: Pesan yang ditulis peneliti dipahami secara tepat dan sama oleh pembaca, tanpa menimbulkan makna ganda (ambigu).',
        highlights: [
          'Baku (Sesuai KBBI & EYD)',
          'Denotatif: Makna Lugas, Bukan Kiasan',
          'Objektif, Impersonal & Reproduktif',
        ],
        imageCaption: 'Bahasa baku, denotatif, dan objektif mencegah salah tafsir atas temuan penelitian',
      },
      {
        heading: '4. Menjaga Kejujuran Akademik: Etika Sitasi',
        body:
          'Menulis karya ilmiah juga melatih integritas. Setiap kali kita mengambil data, definisi, atau gagasan ahli dari buku maupun situs resmi, kita wajib mencantumkan sumber rujukan (kutipan dalam teks dan daftar pustaka) serta menghindari plagiarisme (menyalin tanpa izin atau atribusi).\n\nContoh Penulisan Daftar Pustaka Sederhana (urutan Nama Belakang, Nama Depan. Tahun. Judul. Kota: Penerbit.):\nSantoso, Budi. 2023. Ekologi Hutan Tropis dan Konservasi Nusantara. Jakarta: Pustaka Alam.',
        highlights: [
          'Wajib Mencantumkan Sumber Data & Teori',
          'Hindari Plagiarisme dengan Parafrasa Jujur',
          'Urutkan Daftar Pustaka secara Alfabetis',
        ],
        imageCaption: 'Kejujuran sitasi menghormati karya ilmuwan lain dan menjaga kredibilitas laporan kita',
      },
    ],
    artCards: [
      {
        badge: 'Kerangka',
        title: 'Struktur Ilmiah',
        detail: 'Urutan baku dari judul, pendahuluan, teori, metodologi, pembahasan, simpulan, hingga pustaka.',
      },
      {
        badge: 'Bahasa',
        title: 'Baku & Denotatif',
        detail: 'Pilihan kata standar KBBI bermakna lugas tanpa majas kiasan yang menimbulkan tafsir ganda.',
      },
      {
        badge: 'Integritas',
        title: 'Objektif & Reproduktif',
        detail: 'Bebas emosi pribadi, didukung data valid, dan menjunjung tinggi etika sitasi.',
      },
    ],
    keyConcepts: [
      { term: 'Denotatif', definition: 'Makna kata yang sebenarnya atau lugas sesuai kamus, tidak mengandung kiasan atau perasaan subjektif.' },
      { term: 'Reproduktif', definition: 'Sifat karya ilmiah di mana informasi yang disampaikan dipahami sama persis oleh pembaca seperti maksud penulis.' },
      { term: 'Objektif', definition: 'Penyajian data dan simpulan berdasarkan fakta lapangan yang terukur tanpa keberpihakan pribadi.' },
      { term: 'Kerangka Teoretis', definition: 'Kumpulan konsep dan penelitian terdahulu yang menjadi landasan dalam membahas masalah penelitian.' },
      { term: 'Daftar Pustaka', definition: 'Daftar seluruh sumber rujukan buku, jurnal, atau situs resmi yang dikutip dalam karya ilmiah.' },
      { term: 'Plagiarisme', definition: 'Tindakan menyalin karya, data, atau gagasan orang lain tanpa menyebutkan sumber aslinya.' },
    ],
    workedExample:
      'Mengubah Kalimat Populer menjadi Kalimat Karya Ilmiah:\n• Kurang Ilmiah (Konotatif & Subjektif): "Menurutku, sungai di desa kita sekarang sudah menangis gara-gara banyak warga buang sampah sembarangan."\n• Kalimat Karya Ilmiah (Baku, Denotatif & Objektif): "Hasil pengamatan menunjukkan bahwa kualitas air sungai mengalami penurunan akibat penumpukan limbah rumah tangga di sepanjang bantaran sungai."',
    reflectionQuestions: [
      'Mengapa bahasa karya ilmiah wajib bersifat denotatif dan menghindari majas seperti personifikasi?',
      'Sebutkan secara berurutan tujuh bagian utama dalam struktur karya ilmiah!',
      'Isu lingkungan atau konservasi alam apa di Kabupaten Way Kanan atau sekitarmu yang paling menarik untuk diteliti?',
    ],
    practiceTask:
      'Susunlah kerangka (outline) karya ilmiah singkat bertema konservasi alam di lingkungan sekolah/daerahmu. Tuliskan secara rapi: (1) Judul ilmiah yang spesifik, (2) 1 paragraf latar belakang masalah, (3) 2 pertanyaan rumusan masalah, (4) rencana metodologi pengumpulan data, dan (5) minimal 2 sumber daftar pustaka yang ditulis dengan format konsisten!',
  },
];
