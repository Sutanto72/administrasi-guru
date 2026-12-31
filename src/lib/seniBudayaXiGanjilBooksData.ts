import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Seni Budaya Kelas XI Semester Ganjil
 * Mata Pelajaran: Seni Budaya
 * Kelas XI · Fase F · Semester Ganjil · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 cabang seni utama sesuai cakupan materi Semester 1:
 * 1. Seni Rupa   — Apresiasi (Deskriptif & Analitis), Unsur Visual, Prinsip Desain & Modifikasi Objek 2D
 * 2. Seni Musik  — Apresiasi Musik Aktif & Konsep Menggubah / Mengaransemen Musik
 * 3. Seni Tari   — Eksplorasi, Teknik, Prosedur, Fungsi & Simbol Gerak Tari Tradisional
 * 4. Seni Teater — Sejarah Perkembangan Teater Nusantara–Modern & Persiapan Pementasan
 */
export const SENI_BUDAYA_KELAS_XI_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. SENI RUPA — Apresiasi, Unsur, Prinsip Desain & Modifikasi Objek 2D
  // =========================================================================
  {
    id: 'ba-seni-budaya-xi-ganjil-rupa',
    subjectName: 'Seni Budaya',
    chapterNumber: 1,
    chapterLabel: 'Buku 1 · Seni Rupa XI (Ganjil)',
    title: 'Apresiasi, Unsur Visual & Penciptaan Karya 2D Modifikasi Objek',
    bookField: 'Seni Rupa',
    bookGrade: 'XI',
    bookTheme: 'Apresiasi · Prinsip Desain · Modifikasi 2D',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Memahami makna dan dua pendekatan apresiasi seni (deskriptif & analitis), unsur visual dan prinsip desain termasuk proporsi, serta tahapan berkarya 2D dengan modifikasi objek.',
    coverKey: 'seni_rupa_xi_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XI',
    learningObjectives: [
      'Menjelaskan pengertian apresiasi seni (appretiatus/appreciate) dan sikap menghargai karya beserta penciptanya.',
      'Menerapkan dua pendekatan dasar pengamatan karya: pendekatan deskriptif dan pendekatan analitis.',
      'Menganalisis unsur visual dasar (titik, garis, bidang, bentuk, ruang, warna, tekstur) dan prinsip desain (kesatuan, keseimbangan, irama, penekanan, proporsi).',
      'Menciptakan karya seni rupa dua dimensi (lukis atau desain grafis) melalui proses ekspresi, eksperimen media, dan modifikasi objek.',
    ],
    summary:
      'Pernahkah kamu melihat sehelai daun pakis atau bunga melati sederhana berubah menjadi motif lukisan modern dan poster desain grafis yang memukau? Itulah kekuatan modifikasi objek dalam seni rupa! Di buku ini, kamu akan mendalami sikap apresiatif yang sesungguhnya, belajar membedah karya dengan pendekatan deskriptif dan analitis, menguasai tujuh unsur visual serta lima prinsip desain, lalu mempraktikkan penciptaan karya 2D yang segar dan berkarakter.',
    sections: [
      {
        heading: '1. Pengertian & Sikap Apresiasi Seni',
        body:
          'Kata apresiasi berasal dari bahasa Latin appretiatus atau bahasa Inggris appreciate yang berarti menilai, menikmati, menghayati, sekaligus menghargai. Dalam seni rupa, apresiasi bukan sekadar mengucapkan "keren" atau "kurang suka", melainkan kesadaran aktif untuk memahami nilai keindahan (estetika), proses kreatif, pesan budaya, serta menghormati jerih payah penciptanya.\n\nDengan membiasakan sikap apresiatif, kamu akan menjadi pengamat yang lebih peka, terbuka pada beragam gaya (realis, dekoratif, abstrak, hingga modern), dan terbiasa memberikan tanggapan secara santun dan objektif.',
        highlights: [
          'Asal Kata: Appretiatus (Latin) / Appreciate (Inggris)',
          'Makna: Menilai, Menikmati, Menghayati & Menghargai',
          'Menghormati Karya Sekaligus Penciptanya',
          'Melatih Kepekaan Estetis & Sikap Objektif',
        ],
        imageCaption: 'Sikap apresiatif memadukan kepekaan rasa dengan penghargaan pada proses seniman',
      },
      {
        heading: '2. Dua Pendekatan Dasar Mengamati Karya',
        body:
          'Saat mengamati lukisan, poster, atau motif dekoratif, gunakan dua pendekatan dasar secara berurutan agar ulasanmu runtut:\n• Pendekatan Deskriptif: Memaparkan segala sesuatu yang tampak secara apa adanya tanpa langsung menghakimi—seperti identitas karya (judul, pembuat, tahun, ukuran), objek utama, warna dominan, tema, serta gaya lukisan atau desain.\n• Pendekatan Analitis: Mengkaji bagaimana karya tersebut bekerja berdasarkan kaidah-kaidah estetika—yakni bagaimana unsur visual disusun mengikuti prinsip desain sehingga menghasilkan kesan seimbang, berirama, harmonis, atau ekspresif.',
        highlights: [
          'Deskriptif: Objek, Warna, Tema & Gaya Apa Adanya',
          'Analitis: Kaidah Estetika & Susunan Komposisi',
          'Urutan Aman: Amati Fakta Dulu Baru Analisis',
        ],
        imageCaption: 'Dua lensa utama pengamatan karya seni rupa di kelas XI',
      },
      {
        heading: '3. Unsur Visual Dasar & Prinsip Desain (Termasuk Proporsi)',
        body:
          'Sebuah karya dua dimensi yang kuat berdiri di atas tujuh unsur visual dasar:\n1. Titik: Unsur paling sederhana sebagai awal pembentuk pola dan raster.\n2. Garis: Rangkaian titik (lurus, lengkung, diagonal, zig-zag) pembangun kontur dan karakter.\n3. Bidang: Area datar dua dimensi yang dibatasi garis atau warna.\n4. Bentuk: Wujud visual yang memberi kesan volume/isi pada objek.\n5. Ruang: Jarak, kedalaman semu, atau latar yang mengatur "napas" antarobjek.\n6. Warna: Pantulan cahaya yang membangun suasana hati (hangat, sejuk, netral, kontras).\n7. Tekstur: Kesan kualitas permukaan benda (halus, kasar, lembut, berkerut) baik nyata maupun semu.\n\nAgar unsur-unsur tersebut menyatu indah, terapkan lima prinsip desain utama:\n• Kesatuan (Unity): Semua bagian terasa saling terhubung dan mendukung satu tema.\n• Keseimbangan (Balance): Distribusi beban visual kiri–kanan atau atas–bawah terasa mantap.\n• Irama (Rhythm): Pengulangan unsur secara teratur maupun bergantian sehingga mata mengalir.\n• Penekanan (Emphasis): Pusat perhatian utama (focal point) yang langsung menonjol.\n• Proporsi: Perbandingan ukuran keserasian antarbagian dalam sebuah komposisi (misal ukuran kelopak terhadap tangkai, atau judul terhadap ilustrasi poster).',
        highlights: [
          '7 Unsur: Titik · Garis · Bidang · Bentuk · Ruang · Warna · Tekstur',
          'Kesatuan (Unity) & Keseimbangan (Balance)',
          'Irama (Rhythm) & Penekanan (Emphasis)',
          'Proporsi: Perbandingan Ukuran yang Serasi',
        ],
        imageCaption: 'Grid proporsi dan palet warna membantu merancang komposisi dua dimensi yang serasi',
      },
      {
        heading: '4. Tahapan Berkarya 2D dengan Modifikasi Objek',
        body:
          'Modifikasi objek berarti mengubah bentuk asli suatu objek (flora, fauna, figur, atau benda sehari-hari) menjadi wujud baru yang lebih kreatif—misalnya disederhanakan (stilasi), dilebih-lebihkan (distorsi), atau diubah total (deformasi) tanpa kehilangan ciri utamanya.\n\nTahapan praktik yang bisa langsung kamu ikuti:\n1. Berekspresi & Mengumpulkan Ide: Pilih 1 objek inspirasi dekat lingkunganmu (contoh: daun sirih, bunga kopi, perahu sungai, atau alat musik daerah).\n2. Eksperimen Sketsa, Media & Teknik: Buat 3 alternatif sketsa modifikasi di buku gambar, lalu uji perpaduan cat akrilik, cat air, spidol, kolase, atau aplikasi desain grafis.\n3. Penyusunan Komposisi Akhir: Pindahkan sketsa terbaik ke kanvas/kertas/layar dengan memperhatikan proporsi, keseimbangan, dan titik fokus.\n4. Sentuhan Akhir & Apresiasi Kelas: Beri detail tekstur/kontras, tandatangani karya, lalu sajikan untuk diapresiasi secara deskriptif dan analitis oleh teman sekelas.',
        highlights: [
          'Stilasi: Menyederhanakan Bentuk Objek Asli',
          'Distorsi: Melebih-lebihkan Ciri Ekspresif',
          'Deformasi: Mengubah Bentuk Menjadi Kreatif',
          'Alur: Ide → Eksperimen → Komposisi → Presentasi',
        ],
        imageCaption: 'Transformasi sketsa objek alami menjadi karya lukis akrilik atau desain grafis',
      },
    ],
    artCards: [
      {
        badge: 'Pendekatan 1',
        title: 'Deskriptif',
        detail: 'Memaparkan objek, tema, warna dominan, medium, dan gaya karya secara faktual tanpa langsung menilai.',
      },
      {
        badge: 'Pendekatan 2',
        title: 'Analitis',
        detail: 'Mengkaji keterpaduan 7 unsur visual dengan prinsip desain (kesatuan, keseimbangan, irama, penekanan, proporsi).',
      },
      {
        badge: 'Berkarya 2D',
        title: 'Modifikasi Objek',
        detail: 'Mengolah objek asli lewat stilasi, distorsi, atau deformasi menjadi lukisan atau desain grafis orisinal.',
      },
    ],
    keyConcepts: [
      { term: 'Apresiasi Seni', definition: 'Sikap menghargai, menikmati, menghayati, dan menilai keindahan karya seni sekaligus menghormati penciptanya.' },
      { term: 'Proporsi', definition: 'Perbandingan ukuran keserasian antarbagian objek maupun antarobjek di dalam sebuah komposisi seni rupa.' },
      { term: 'Stilasi', definition: 'Teknik memodifikasi objek dengan menyederhanakan dan memperindah garis tanpa menghilangkan wujud asalnya.' },
      { term: 'Distorsi', definition: 'Teknik mengubah bentuk objek dengan melebih-lebihkan bagian tertentu untuk memperkuat ekspresi dan karakter.' },
      { term: 'Deformasi', definition: 'Teknik mengubah susunan bentuk asli secara lebih bebas hingga melahirkan figur atau motif visual baru.' },
      { term: 'Tekstur Semu', definition: 'Kesan raba kasar, berkilau, atau berurat yang tampak di mata pada permukaan karya dua dimensi yang sebenarnya rata.' },
    ],
    workedExample:
      'Contoh Modifikasi Objek & Analisis — Lukisan "Ragam Flora Kebun Lampung" (Akrilik di Kanvas 40×50 cm):\n• Deskriptif: Menampilkan 3 tangkai daun pakis dan bunga merah jingga dengan latar biru kobalt, kuning oker, serta pola titik dekoratif.\n• Analitis: Bentuk daun telah distilasi sehingga rapi dan berirama. Proporsi bunga utama sengaja dibuat lebih besar sebagai penekanan (emphasis). Keseimbangan asimetris dicapai dengan menyandingkan bidang biru tua di kiri dengan warna hangat di kanan.\n• Proses Modifikasi: Berawal dari foto daun pakis di halaman sekolah → sketsa grid proporsional → pewarnaan blok kontras & aksen titik.',
    reflectionQuestions: [
      'Jelaskan perbedaan antara pendekatan deskriptif dan pendekatan analitis saat mengamati sebuah lukisan!',
      'Mengapa prinsip proporsi sangat menentukan kenyamanan mata saat melihat poster atau desain grafis?',
      'Pilih satu objek di sekitar sekolahmu: bagaimana kamu akan memodifikasinya (stilasi/distorsi/deformasi) menjadi karya 2D yang menarik?',
    ],
    practiceTask:
      'Pilih 1 objek alam (daun, bunga, burung, atau hasil kebun daerah). Buatlah 3 sketsa modifikasi kecil di buku sketsa, lalu kembangkan 1 rancangan terbaik menjadi karya 2D berwarna (lukis atau poster desain grafis). Sertakan catatan singkat 2 pendekatan apresiasi (deskriptif & analitis) tentang karyamu sendiri!',
  },

  // =========================================================================
  // 2. SENI MUSIK — Apresiasi dan Menggubah Musik
  // =========================================================================
  {
    id: 'ba-seni-budaya-xi-ganjil-musik',
    subjectName: 'Seni Budaya',
    chapterNumber: 2,
    chapterLabel: 'Buku 2 · Seni Musik XI (Ganjil)',
    title: 'Apresiasi Musik Aktif & Konsep Menggubah Aransemen Sederhana',
    bookField: 'Seni Musik',
    bookGrade: 'XI',
    bookTheme: 'Apresiasi Aktif · Notasi & Aransemen',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Melatih kepekaan pendengaran terhadap tempo, dinamika, timbre, dan pesan budaya, serta menguasai konsep menggubah notasi, melodi, harmoni sederhana, dan aransemen ulang.',
    coverKey: 'seni_musik_xi_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XI',
    learningObjectives: [
      'Melakukan apresiasi musik aktif untuk mengenali karakter bunyi, tempo, dinamika, timbre, dan pesan budaya karya tradisional maupun modern.',
      'Memahami dasar penulisan notasi musik (notasi angka dan notasi balok sederhana) serta tanda birama.',
      'Menyusun melodi pendek dan progresi harmoni sederhana yang selaras secara musikal.',
      'Mengaransemen ulang lagu yang sudah ada agar memiliki nuansa baru sebelum disajikan di kelas.',
    ],
    summary:
      'Pernah mendengar lagu daerah klasik tiba-tiba dibawakan dengan nuansa akustik modern, vokal bertingkat, dan petikan gitar segar? Itulah keajaiban menggubah dan mengaransemen musik! Di kelas XI ini, telingamu dilatih menjadi pendengar aktif yang peka pada detail bunyi—tempo, dinamika, timbre, dan cerita budaya—lalu tangamu diajak menuangkan ide kreatif menjadi notasi, harmoni sederhana, dan aransemen baru yang siap dipentaskan di kelas.',
    sections: [
      {
        heading: '1. Apresiasi Musik Aktif: Mendengar Lebih Dalam',
        body:
          'Berbeda dari sekadar "mendengar sambil lalu", apresiasi musik aktif mengajakmu menyimak setiap lapisan bunyi dengan penuh kesadaran. Saat memutar lagu tradisional maupun modern, coba perhatikan empat petunjuk utama:\n• Karakter Bunyi & Struktur: Bagaimana lagu dimulai (intro), tema utama (bait/verse), bagian puncak (chorus/reff), jembatan (bridge), hingga penutup (outro/coda)?\n• Tempo: Apakah kecepatan lagu lambat (tenang/khidmat), sedang (nyaman bercerita), atau cepat (bersemangat)? Adakah perubahan tempo di tengah lagu?\n• Dinamika: Di mana bunyi melembut (piano / p) untuk memberi kesan intim, dan di mana menguat (forte / f) untuk memuncak?\n• Warna Suara (Timbre) & Pesan Budaya: Instrumen apa saja yang menonjol, serta nilai budaya, kisah sejarah, atau pesan sosial apa yang ingin disampaikan penciptanya?',
        highlights: [
          'Struktur Lagu: Intro · Verse · Chorus · Bridge · Coda',
          'Tempo: Cepat–Lambat Pembangun Energi',
          'Dinamika: Lembut (p) ke Keras (f) Pengatur Emosi',
          'Timbre & Pesan Budaya di Balik Karya',
        ],
        imageCaption: 'Pendengar aktif menangkap alur struktur, dinamika, warna suara, dan pesan lagu',
      },
      {
        heading: '2. Dasar Penulisan Notasi Musik',
        body:
          'Agar ide melodi tidak hilang begitu saja dari ingatan, pemusik menuliskannya dalam bentuk notasi. Di sekolah, kita mengenal dua sistem praktis:\n• Notasi Angka (1–7): Sangat ramah untuk latihan vokal dan lagu Nusantara (1=Do, 2=Re, 3=Mi, 4=Fa, 5=Sol, 6=La, 7=Si). Titik di atas menandakan oktaf tinggi; titik di bawah menandakan oktaf rendah; garis bawah menunjukkan nilai ketukan setengah.\n• Notasi Balok (Staf 5 Garis): Standar internasional yang menunjukkan tinggi–rendah nada secara visual dan tepat. Dilengkapi kunci G (treble clef), tanda birama (mis. 4/4, 3/4, 2/4), serta lambang nilai not (penuh=4 ketuk, setengah=2 ketuk, seperempat=1 ketuk, seperdelapan=½ ketuk).',
        highlights: [
          'Notasi Angka: 1–7 Praktis untuk Vokal & Daerah',
          'Notasi Balok: Standar Visual pada 5 Garis Paranada',
          'Tanda Birama: 4/4 · 3/4 · 2/4 Pengatur Ketukan',
          'Nilai Not: Penuh (4) · Setengah (2) · Seperempat (1)',
        ],
        imageCaption: 'Notasi musik menjaga ide melodi dan ritme agar dapat dimainkan bersama',
      },
      {
        heading: '3. Menyusun Melodi & Harmoni Sederhana',
        body:
          'Menggubah musik tidak harus rumit—mulailah dari melodi 4 hingga 8 birama yang mudah diingat:\n• Membangun Melodi: Gunakan langkah nada yang berdekatan (naik/turun bertahap) agar nyaman dinyanyikan, sisipkan 1–2 lompatan nada sebagai pemanis, serta beri ruang istirahat (tanda diam) supaya kalimat lagu bisa "bernapas".\n• Menambahkan Harmoni Sederhana: Di tangga nada dasar C Mayor (C–D–E–F–G–A–B), tiga akor utama (primer) sudah cukup mengiringi ratusan lagu indah—yaitu I (C: C–E–G), IV (F: F–A–C), dan V (G: G–B–D). Kamu juga bisa menambahkan akor vi (Am: A–C–E) untuk memberi nuansa lembut atau melankolis!',
        highlights: [
          'Melodi Enak: Langkah Bertahap + Ruang Istirahat',
          'Akor Primer Tangga Nada C: C (I) · F (IV) · G (V)',
          'Sentuhan Emosi: Tambahkan Akor Minor (Am / vi)',
          'Selaraskan Jatuh Akor pada Ketukan Kuat (Ketuk 1)',
        ],
        imageCaption: 'Tiga akor primer dan akor minor sudah cukup membangun iringan harmoni yang kaya',
      },
      {
        heading: '4. Teknik Mengaransemen Ulang Lagu Berbasis Nuansa Baru',
        body:
          'Aransemen adalah seni "membungkus ulang" lagu yang sudah ada agar terdengar segar tanpa menghilangkan identitas melodinya. Empat cara mudah yang bisa dicoba di kelas:\n1. Ubah Instrumen / Timbre: Misal lagu daerah semula diiringi kendang & gong, diubah ke perpaduan gitar akustik, angklung, dan cajon.\n2. Variasi Tempo & Dinamika: Buat bagian intro pelan dan lembut (ballad), lalu masuk bagian reff lebih bersemangat!\n3. Tambah Intro, Interlude & Coda: Beri pembuka 4 birama, jembatan melodi di tengah, dan penutup halus yang berkesan.\n4. Lapisan Suara / Ostinato: Sisipkan suara kedua (harmoni) atau pola ritme berulang sederhana agar lagu terasa lebih padat.',
        highlights: [
          '1. Ganti Kombinasi Instrumen (Timbre Baru)',
          '2. Olah Kontras Tempo & Dinamika',
          '3. Tambahkan Intro, Interlude & Coda',
          '4. Sisipkan Lapisan Vokal / Pola Ostinato',
        ],
        imageCaption: 'Aransemen sederhana menghidupkan kembali lagu lama dalam warna musik masa kini',
      },
    ],
    artCards: [
      {
        badge: 'Apresiasi',
        title: 'Simak 4 Aspek Bunyi',
        detail: 'Kenali struktur bagian lagu, perubahan tempo, dinamika lembut–kuat, serta timbre dan pesan budayanya.',
      },
      {
        badge: 'Gubahan',
        title: 'Notasi & Harmoni',
        detail: 'Tulis melodi 4–8 birama memakai notasi angka/balok lalu iringi dengan akor primer I–IV–V (+ vi).',
      },
      {
        badge: 'Aransemen',
        title: 'Nuansa Segar',
        detail: 'Tambahkan intro/coda, atur pergantian dinamika, dan padukan instrumen akustik dengan alat daerah.',
      },
    ],
    keyConcepts: [
      { term: 'Menggubah Musik', definition: 'Kegiatan menyusun, merangkai, atau menciptakan karya musik maupun aransemen baru berdasarkan ide musikal.' },
      { term: 'Aransemen', definition: 'Pengolahan ulang lagu yang sudah ada (mengubah instrumen, harmoni, tempo, atau struktur) tanpa menghapus melodi pokok.' },
      { term: 'Akor Primer (I–IV–V)', definition: 'Tiga akor utama dalam tangga nada mayor (misal C, F, G) yang menjadi pondasi harmoni pengiring lagu.' },
      { term: 'Ostinato', definition: 'Pola ritme atau melodi pendek yang diulang secara konsisten sepanjang bagian lagu sebagai penguat alur.' },
      { term: 'Interlude & Coda', definition: 'Interlude adalah jembatan musik di antara dua bagian lagu; coda adalah bagian penutup tambahan di akhir lagu.' },
      { term: 'Tanda Birama', definition: 'Angka di awal lagu (misal 4/4 atau 3/4) yang menunjukkan jumlah ketukan dalam setiap satu ruas birama.' },
    ],
    workedExample:
      'Contoh Konsep Aransemen Singkat — Lagu Daerah "Anak Kambing Saya" / "Sai Bumi Ruwa Jurai" (Versi Akustik Kelas):\n• Intro (4 birama, p): Petikan gitar akustik lambat pada progresi C – G – Am – F bersama tiupan lembut suling.\n• Bait 1 (mp, tempo sedang): Vokal utama menyanyikan melodi asli diiringi pola ritme sederhana.\n• Reff (f, bersemangat): Masuk angklung/keyboard harmoni + ketukan kendang/cajon stabil dan suara dua di kalimat akhir.\n• Coda (decrescendo → pp): Pengulangan lirik terakhir secara perlahan hingga memudar lembut.',
    reflectionQuestions: [
      'Apa perbedaan utama antara mendengar musik sambil lalu dan melakukan apresiasi musik secara aktif?',
      'Sebutkan tiga akor primer dalam tangga nada C Mayor dan kapan biasanya akor minor ditambahkan!',
      'Bagaimana cara membuat lagu tradisional yang lambat terasa segar saat diaransemen ulang untuk pentas kelas?',
    ],
    practiceTask:
      'Pilih 1 lagu daerah Nusantara atau lagu wajib nasional pendek. Buatlah rancangan aransemen tertulis 1 halaman berisi: (a) pilihan instrumen & peran (melodi/harmoni/ritme), (b) peta struktur Intro–Bait–Reff–Coda lengkap dengan tanda dinamika (p/mp/f), serta (c) progresi akor sederhana yang akan dipakai saat tampil di kelas!',
  },

  // =========================================================================
  // 3. SENI TARI — Eksplorasi dan Analisis Gerak Tari Tradisional
  // =========================================================================
  {
    id: 'ba-seni-budaya-xi-ganjil-tari',
    subjectName: 'Seni Budaya',
    chapterNumber: 3,
    chapterLabel: 'Buku 3 · Seni Tari XI (Ganjil)',
    title: 'Eksplorasi & Analisis Gerak Tari Tradisional: Teknik, Fungsi & Simbol',
    bookField: 'Seni Tari',
    bookGrade: 'XI',
    bookTheme: 'Pakem Gerak · Eksplorasi · Simbol Tari',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Membedah konsep, teknik, dan prosedur gerak tari tradisional Nusantara, melakukan eksplorasi gerak lewat rangsang visual/audio/gagasan, serta menganalisis fungsi dan simbol tari.',
    coverKey: 'seni_tari_xi_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XI',
    learningObjectives: [
      'Menjelaskan konsep, teknik, dan prosedur gerak dasar tari tradisional pada kepala, badan, tangan, dan kaki sesuai pakem daerah.',
      'Melakukan eksplorasi gerak berdasarkan rangsang visual, audio, maupun gagasan menjadi urutan koreografi utuh.',
      'Menganalisis fungsi tari tradisional di masyarakat (upacara, hiburan, pertunjukan).',
      'Menafsirkan makna simbolis dari ragam gerak, tata rias, dan busana penari daerah.',
    ],
    summary:
      'Setiap gerak tari tradisional di Indonesia menyimpan cerita ratusan tahun: lengkungan jemari yang melambangkan keramahan, sikap badan merendah tanda hormat, hingga mahkota keemasan yang memancarkan keluhuran adat. Di buku kelas XI ini, kamu akan menyelami pakem teknik gerak daerah, bereksperimen menciptakan rangkaian gerak baru dari rangsang bunyi dan gambar, serta membaca makna simbolis di balik gerak, rias, dan busana penari Nusantara.',
    sections: [
      {
        heading: '1. Konsep, Teknik & Prosedur Gerak Tari Tradisional',
        body:
          'Berbeda dari tarian bebas, setiap tari tradisional memiliki pakem—yaitu aturan baku bentuk, sikap, dan urutan gerak yang menjadi identitas khas daerah asalnya. Pemahaman gerak meliputi tiga aspek:\n• Konsep Gerak: Ide dasar dan karakter tari (misalnya lembut/halus, gagah/tegas, lincah/jenaka) yang menentukan cara gerak dilakukan.\n• Teknik Gerak: Cara mengendalikan empat bagian tubuh secara terukur—kepala (pandangan mata, tolehan, pacak gulu), badan (sikap tegak, mendak, liukan), tangan (sikap jari, ukel, ayunan lengan), dan kaki (tanjak, trisig, langkah ritmis).\n• Prosedur Gerak: Urutan pelaksanaan yang terstruktur dari gerak pembuka (hormat/sembah) → gerak inti/penghubung → gerak penutup, lengkap dengan transisi yang halus antarragam.',
        highlights: [
          'Pakem: Aturan Baku Ciri Khas Daerah Asal',
          'Konsep: Ide & Karakter (Halus · Gagah · Lincah)',
          'Teknik: Koordinasi Kepala, Badan, Tangan & Kaki',
          'Prosedur: Urutan Pembuka → Inti → Penutup',
        ],
        imageCaption: 'Latihan pakem tangan, postur, dan langkah menjadi fondasi eksplorasi gerak',
      },
      {
        heading: '2. Eksplorasi Gerak: Dari Rangsang Menjadi Koreografi',
        body:
          'Eksplorasi adalah proses mencari, mencoba, memilih, dan merangkai kemungkinan gerak baru dari dasar tari tradisional. Para penata tari (koreografer) biasanya memulainya dari tiga jenis rangsang:\n• Rangsang Visual: Terinspirasi oleh sesuatu yang terlihat—seperti foto ombak laut, burung terbang, gerak pohon tertiup angin, motif kain tapis, atau lukisan.\n• Rangsang Audio: Terinspirasi oleh bunyi—seperti ketukan kendang, rintik hujan, debur sungai, syair lagu daerah, atau hentakan tempo cepat–lambat.\n• Rangsang Gagasan (Ide): Terinspirasi oleh tema cerita, perasaan, atau pesan sosial—misalnya semangat panen raya, gotong royong pemuda, atau kerinduan akan alam.\n\nSetelah menemukan beberapa motif gerak menarik, susunlah menjadi rangkaian koreografi utuh dengan memperhatikan variasi tenaga, ruang (pola lantai), dan waktu.',
        highlights: [
          'Rangsang Visual: Terinspirasi Gambar, Alam & Motif',
          'Rangsang Audio: Terinspirasi Bunyi, Musik & Ritme',
          'Rangsang Gagasan: Terinspirasi Tema & Emosi Cerita',
          'Rangkai Motif Menjadi Urutan Koreografi Utuh',
        ],
        imageCaption: 'Rangsang visual, audio, dan gagasan memicu kekayaan ide koreografi siswa',
      },
      {
        heading: '3. Fungsi Tari Tradisional dalam Kehidupan Masyarakat',
        body:
          'Masyarakat Nusantara menghadirkan tari tradisional untuk tiga fungsi utama yang terus hidup hingga kini:\n• Sarana Upacara Adat & Ritual: Digunakan dalam momen sakral seperti pernikahan adat, penyambutan tamu agung (contoh: Tari Sigeh Penguten Lampung), atau rasa syukur atas hasil panen.\n• Sarana Hiburan & Pergaulan: Membangun kegembiraan dan keakraban warga dalam pesta rakyat, perayaan panen, atau pertemuan sosial.\n• Sarana Pertunjukan / Seni Tontonan: Ditata dengan konsep artistik, tata panggung, dan pencahayaan khusus untuk diapresiasi nilai keindahannya oleh penonton luas.',
        highlights: [
          'Upacara: Sakral, Penyambutan & Tradisi Adat',
          'Hiburan: Kegembiraan & Keakraban Warga',
          'Pertunjukan: Konsep Artistik untuk Diapresiasi',
        ],
        imageCaption: 'Tiga fungsi besar tari tradisional di tengah masyarakat Indonesia',
      },
      {
        heading: '4. Makna Simbolis Gerak, Tata Rias & Busana Tari',
        body:
          'Dalam tari tradisional, hampir setiap detail memiliki arti tersirat (simbol):\n• Simbol Gerak: Gerak sembah tangan di depan dada melambangkan penghormatan dan kerendahan hati; gerak tangan merentang lebar melambangkan keterbukaan serta keagungan; langkah pelan merendah menandakan kewaspadaan dan sopan santun.\n• Simbol Tata Rias: Rias cantik lembut menggambarkan tokoh protagonis/anggun; garis alis tegas dan bayangan tajam menandakan tokoh gagah/pemberani; rias lucu/tebal melambangkan karakter jenaka.\n• Simbol Busana & Warna: Warna emas melambangkan kemuliaan dan kesejahteraan; merah melambangkan keberanian; putih bermakna kesucian; hijau menandakan kesuburan alam. Hiasan kepala (seperti siger), kain songket/tapis, dan selendang menegaskan status sosial serta identitas budaya daerahnya.',
        highlights: [
          'Simbol Gerak: Sembah (Hormat), Rentang (Terbuka)',
          'Simbol Rias: Garis Halus vs Tegas Penentu Karakter',
          'Simbol Warna: Emas (Mulia), Merah (Berani), Putih (Suci)',
          'Busana & Aksesori: Penanda Identitas Daerah',
        ],
        imageCaption: 'Gerak, warna busana, dan rias bersama-sama menuturkan simbol budaya daerah',
      },
    ],
    artCards: [
      {
        badge: 'Pakem',
        title: 'Konsep · Teknik · Prosedur',
        detail: 'Memahami ide karakter tari, menguasai koordinasi tubuh sesuai daerah asal, dan merangkai urutan utuh.',
      },
      {
        badge: 'Eksplorasi',
        title: '3 Sumber Rangsang',
        detail: 'Gali variasi gerak dari rangsang visual (gambar/alam), audio (musik/bunyi), dan gagasan (tema/cerita).',
      },
      {
        badge: 'Analisis',
        title: 'Fungsi & Simbol',
        detail: 'Kaji peran upacara/hiburan/pertunjukan serta arti gerak, rias wajah, dan warna busana tradisional.',
      },
    ],
    keyConcepts: [
      { term: 'Pakem Tari', definition: 'Aturan baku mengenai teknik, sikap tubuh, dan urutan gerak yang menjadi ciri khas suatu tari tradisional.' },
      { term: 'Eksplorasi Gerak', definition: 'Proses pencarian dan percobaan berbagai kemungkinan gerak tubuh sebelum diseleksi menjadi koreografi.' },
      { term: 'Rangsang Visual', definition: 'Pemicu ide gerak yang berasal dari sesuatu yang dilihat mata (alam, foto, lukisan, motif kain).' },
      { term: 'Rangsang Audio', definition: 'Pemicu ide gerak yang berasal dari suara, ritme musik, ketukan kendang, atau nyanyian.' },
      { term: 'Rangsang Gagasan', definition: 'Pemicu ide gerak yang bersumber dari konsep cerita, peristiwa sejarah, atau emosi tertentu.' },
      { term: 'Simbol Tari', definition: 'Makna tersirat di balik gerak tubuh, ekspresi rias, warna busana, maupun properti yang dipakai penari.' },
    ],
    workedExample:
      'Contoh Eksplorasi & Analisis Simbol — Tari Bertema "Padi Menguning di Way Kanan":\n• Rangsang Visual: Pengamatan rumpun padi yang bergoyang lembut saat tertiup angin sore.\n• Rangsang Audio: Ketukan lembut instrumen bambu berpola lambat lalu makin cepat.\n• Hasil Eksplorasi: Gerak tangan melengkung turun–naik (padi menunduk berisi), badan mendak rendah (rasa syukur), lalu putaran lembut bersama membentuk lingkaran.\n• Simbol Warna & Fungsi: Busana kuning keemasan (simbol kemakmuran) dan hijau (kesuburan), berfungsi sebagai tari pertunjukan bertema syukur panen.',
    reflectionQuestions: [
      'Mengapa setiap tarian tradisional memiliki pakem gerak yang berbeda antara satu daerah dengan daerah lain?',
      'Berikan masing-masing 1 contoh gerak hasil dari rangsang visual, rangsang audio, dan rangsang gagasan!',
      'Apa makna simbolis warna busana dan gerak sembah yang sering dijumpai pada tari penyambutan Nusantara?',
    ],
    practiceTask:
      'Pilih 1 tari tradisional Indonesia (misalnya dari Lampung atau provinsi lain). Susunlah lembar analisis singkat berisi: (1) fungsi tari di masyarakat, (2) ciri teknik kepala–badan–tangan–kaki, (3) 3 makna simbolis dari gerak/rias/busananya, serta (4) 1 skema eksplorasi gerak baru 2×8 hitungan!',
  },

  // =========================================================================
  // 4. SENI TEATER — Sejarah dan Persiapan Pementasan
  // =========================================================================
  {
    id: 'ba-seni-budaya-xi-ganjil-teater',
    subjectName: 'Seni Budaya',
    chapterNumber: 4,
    chapterLabel: 'Buku 4 · Seni Teater XI (Ganjil)',
    title: 'Sejarah Perkembangan Teater & Tahapan Persiapan Pementasan',
    bookField: 'Seni Teater',
    bookGrade: 'XI',
    bookTheme: 'Sejarah Teater · Produksi & Artistik',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Menelusuri jejak teater tradisional Nusantara hingga teater modern (naskah, panggung, gaya akting) serta tahapan lengkap persiapan pementasan kolaboratif di sekolah.',
    coverKey: 'seni_teater_xi_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XI',
    learningObjectives: [
      'Membandingkan ciri khas teater tradisional Nusantara dan teater modern dari aspek naskah, panggung, dan gaya akting.',
      'Menelusuri garis besar perkembangan seni teater di Indonesia dari tradisi rakyat hingga panggung modern.',
      'Merancang tahapan persiapan pementasan: pemilihan/penulisan naskah, latihan olah tubuh–vokal–rasa, dan perancangan artistik.',
      'Menyusun pembagian tugas tim produksi & artistik untuk pementasan kolaboratif kelas.',
    ],
    summary:
      'Dari cahaya hangat lampu blencong panggung wayang hingga gemerlap lampu sorot teater modern di gedung pertunjukan—seni peran selalu berevolusi mengikuti zamannya! Di buku ini, kamu akan menelusuri sejarah perkembangan teater tradisional Nusantara menuju teater modern, mengenali perbedaan naskah hingga gaya aktingnya, lalu mempelajari panduan praktis menyiapkan sebuah pementasan kolaboratif yang rapi dan berkesan.',
    sections: [
      {
        heading: '1. Perkembangan Teater: Tradisional Nusantara hingga Modern',
        body:
          'Sejarah teater di Indonesia berakar kuat pada tradisi lisan, ritual adat, dan pertunjukan rakyat yang telah hidup berabad-abad. Pertunjukan seperti Wayang Kulit, Wayang Wong, Ketoprak, Randai, Lenong, dan Mamanda lahir langsung dari masyarakat tanpa terikat naskah cetak baku.\n\nMemasuki abad ke-20, pengaruh pendidikan dan teater dunia melahirkan Teater Modern Indonesia—ditandai dengan naskah tertulis yang utuh, pembagian kerja profesional (sutradara, penata lampu, penata suara), panggung terpisah (proscenium), serta tema yang makin beragam seputar kehidupan sosial, kemanusiaan, dan kritik zaman.',
        highlights: [
          'Teater Tradisional: Berakar pada Ritual & Kisah Rakyat',
          'Transisi: Munculnya Sandiwara & Teater Transisi',
          'Teater Modern: Naskah Utuh, Sutradara & Tata Artistik',
          'Tema Modern: Sosial, Kemanusiaan & Refleksi Zaman',
        ],
        imageCaption: 'Perjalanan panggung Nusantara dari tradisi rakyat hingga tata panggung modern',
      },
      {
        heading: '2. Perbandingan Naskah, Panggung & Gaya Akting',
        body:
          'Agar tidak tertukar saat menganalisis pertunjukan, bandingkan teater tradisional dan modern lewat tiga pembeda utama:\n• Naskah / Cerita: Tradisional umumnya bersifat improvisasi berpedoman garis besar cerita (pakem) rakyat/epos; Modern berpatokan pada naskah tertulis lengkap dengan dialog, konflik, dan petunjuk lakon.\n• Tata Panggung: Tradisional luwes dan akrab (arena terbuka, halaman desa, atau melingkar seperti Randai); Modern umumnya memakai panggung proscenium yang memisahkan area pemain dan penonton dengan tata lampu, latar, dan efek suara terencana.\n• Gaya Akting: Tradisional cenderung ekspresif, komunikatif langsung ke penonton, dan memadukan tembang/tari/lawakan; Modern berfokus pada pendalaman psikologis karakter, realisme adegan, atau simbolisme artistik yang terarah.',
        highlights: [
          'Naskah: Improvisasi (Tradisi) vs Naskah Baku (Modern)',
          'Panggung: Arena Terbuka vs Panggung Proscenium',
          'Akting: Interaktif Rakyat vs Pendalaman Karakter',
        ],
        imageCaption: 'Perbedaan mendasar bentuk naskah, ruang pentas, dan gaya akting dua era teater',
      },
      {
        heading: '3. Tahapan Persiapan Produksi & Latihan Pemeran',
        body:
          'Pementasan drama yang sukses berdiri di atas disiplin proses persiapan. Lima tahap pentingnya meliputi:\n1. Pemilihan atau Penulisan Naskah: Tentukan naskah yang sesuai durasi, jumlah pemeran, pesan moral, dan kesiapan fasilitas sekolah.\n2. Bedah Naskah & Pembagian Peran: Baca bersama (table reading) untuk memahami latar waktu, karakter tiap tokoh, dan puncak konflik cerita.\n3. Latihan Dasar Pemeranan: Konsisten mengasah olah tubuh (kelenturan, postur, blocking), olah vokal (napas diafragma, artikulasi, intonasi, proyeksi), serta olah rasa (fokus dan penghayatan emosi).\n4. Perancangan Tata Artistik Panggung: Tim artistik menggambar denah panggung (blueprint), membuat latar (setting), menyiapkan properti, kostum, rias wajah, efek bunyi, dan tata cahaya.\n5. Gladi Kotor, Gladi Resik & Pementasan: Menggabungkan seluruh unsur di panggung asli sebelum hari penampilan utama.',
        highlights: [
          '1. Pilih / Tulis Naskah Sesuai Tema & Durasi',
          '2. Bedah Naskah & Pembagian Peran (Reading)',
          '3. Latihan Olah Tubuh, Vokal & Olah Rasa',
          '4. Denah Panggung, Properti, Kostum & Lampu',
          '5. Gladi Kotor, Gladi Resik & Pementasan',
        ],
        imageCaption: 'Sinergi tim aktor dan artistik dari bedah naskah hingga hari pertunjukan',
      },
      {
        heading: '4. Kerja Kolaboratif di Depan & Balik Layar',
        body:
          'Di dalam satu kelompok teater sekolah, setiap peran saling bergantung layaknya mesin jam:\n• Sutradara: Pengarah visi artistik, mengatur irama adegan, tempo dialog, dan harmonisasi seluruh elemen.\n• Aktor / Pemeran: Menghidupkan tokoh dengan tubuh, vokal, dan penghayatan rasa.\n• Penata Panggung, Properti & Kostum: Membangun suasana ruang cerita agar penonton percaya pada latar waktu & tempat.\n• Penata Suara & Cahaya: Menguatkan emosi adegan lewat musik latar, efek bunyi, serta fokus sorot lampu.\n• Pimpinan Produksi & Publikasi: Mengatur jadwal latihan, anggaran sederhana, poster acara, dan kelancaran penonton.',
        highlights: [
          'Sutradara: Pengarah Konsep & Irama Adegan',
          'Aktor: Penghidup Tokoh & Emosi Cerita',
          'Artistik: Panggung, Properti, Kostum, Suara & Lampu',
          'Produksi: Jadwal, Publikasi & Layanan Penonton',
        ],
        imageCaption: 'Keberhasilan pementasan lahir dari disiplin kolaborasi setiap divisi',
      },
    ],
    artCards: [
      {
        badge: 'Sejarah',
        title: 'Tradisi ke Modern',
        detail: 'Dari panggung rakyat improvisatif menuju teater modern bernaskah utuh dengan tata artistik terencana.',
      },
      {
        badge: 'Pemeran',
        title: 'Tiga Olah Dasar',
        detail: 'Olah tubuh (postur & blocking), olah vokal (artikulasi & proyeksi), serta olah rasa (kepekaan emosi).',
      },
      {
        badge: 'Produksi',
        title: 'Tata Artistik Lengkap',
        detail: 'Denah panggung, latar, properti, kostum, rias, musik/efek suara, dan tata cahaya yang saling menguatkan.',
      },
    ],
    keyConcepts: [
      { term: 'Panggung Arena', definition: 'Bentuk panggung terbuka tempat penonton duduk mengelilingi atau sangat dekat dengan area pemain (khas tradisi).' },
      { term: 'Panggung Proscenium', definition: 'Bentuk panggung berbingkai seperti kotak layar yang memisahkan jelas ruang bermain aktor dengan penonton.' },
      { term: 'Table Reading', definition: 'Sesi membaca naskah bersama sambil duduk melingkar untuk memahami alur cerita, karakter, dan hubungan antartokoh.' },
      { term: 'Tata Artistik', definition: 'Keseluruhan elemen visual dan audio pendukung panggung: dekorasi, properti, kostum, rias, suara, dan lampu.' },
      { term: 'Sutradara', definition: 'Pemimpin kreatif yang mengoordinasikan penafsiran naskah, akting pemain, dan seluruh tata artistik pertunjukan.' },
      { term: 'Gladi Kotor vs Resik', definition: 'Gladi kotor adalah latihan gabungan pertama di panggung (masih boleh terhenti); gladi resik adalah simulasi penuh tanpa henti.' },
    ],
    workedExample:
      'Contoh Perbandingan Cepat — Lakon "Persahabatan di Tepi Sungai":\n• Versi Tradisional (Arena Terbuka): Tanpa naskah kata demi kata, aktor menyapa penonton dengan pantun jenaka, diiringi kendang dan suling langsung.\n• Versi Modern (Proscenium): Memakai naskah 3 babak tertulis, lampu biru lembut untuk adegan malam, efek suara air mengalir dari speaker, serta latar dinding rumah kayu dan bangku taman yang dirancang tim artistik.',
    reflectionQuestions: [
      'Jelaskan 3 perbedaan utama antara teater tradisional Nusantara dan teater modern!',
      'Mengapa tahap bedah naskah (table reading) dan pembuatan denah panggung penting dilakukan sebelum gladi resik?',
      'Divisi mana yang paling ingin kamu coba dalam proyek pementasan kelas (aktor, sutradara, artistik, atau produksi)? Jelaskan alasannya!',
    ],
    practiceTask:
      'Buatlah proposal persiapan pementasan mini kelas (1–2 halaman) untuk adegan berdurasi 5 menit: cantumkan judul & tema, pilihan gaya (tradisional/modern), susunan divisi panitia (sutradara, pemain, artistik, suara/lampu, produksi), sketsa denah panggung sederhana, serta jadwal latihan mingguan!',
  },
];
