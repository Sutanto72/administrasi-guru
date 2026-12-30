import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Seni Budaya Kelas XII Semester Ganjil
 * Mata Pelajaran: Seni Budaya
 * Kelas XII · Fase F · Semester Ganjil · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 cabang seni utama dengan fokus apresiasi, analisis estetika,
 * serta praktik berkarya:
 * 1. Seni Rupa   — Apresiasi dan Kreasi Karya 2D & 3D
 * 2. Seni Musik  — Musik Kreasi dan Analisis Estetika
 * 3. Seni Tari   — Menata Gerak Tari Kreasi
 * 4. Seni Teater — Konsep, Naskah, dan Simbol Teater
 */
export const SENI_BUDAYA_KELAS_XII_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. SENI RUPA — Apresiasi dan Kreasi Karya 2D & 3D
  // =========================================================================
  {
    id: 'ba-seni-budaya-xii-ganjil-rupa',
    subjectName: 'Seni Budaya',
    chapterNumber: 1,
    chapterLabel: 'Buku 1 · Seni Rupa XII (Ganjil)',
    title: 'Apresiasi dan Kreasi Karya Seni Rupa Dua & Tiga Dimensi',
    bookField: 'Seni Rupa',
    bookGrade: 'XII',
    bookTheme: 'Apresiasi & Kreasi Karya 2D & 3D',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Mengenal ragam karya 2D & 3D murni maupun terapan, tiga pendekatan apresiasi (deskriptif, analitis, interpretatif), serta medium dan teknik berkarya visual.',
    coverKey: 'seni_rupa_xii_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XII',
    learningObjectives: [
      'Membedakan karakteristik karya seni rupa dua dimensi (2D) dan tiga dimensi (3D), baik seni murni maupun seni terapan.',
      'Menerapkan tiga tahap apresiasi karya seni rupa modern & kontemporer: deskriptif, analitis, dan interpretatif.',
      'Mengidentifikasi medium, alat, bahan, serta teknik berkarya (plakat, transparan, pahat, cetak, dan konstruksi).',
      'Merancang dan memaparkan gagasan kreatif menjadi karya visual yang harmonis dan bermakna.',
    ],
    summary:
      'Pernahkah kamu berhenti sejenak di depan sebuah lukisan pemandangan atau patung tanah liat lalu bertanya: mengapa karya itu terasa begitu hidup dan menyentuh? Di kelas XII ini, kamu diajak bukan hanya membuat karya visual, melainkan juga belajar "membaca" karya seni rupa secara tajam—memahami dimensi 2D & 3D, unsur rupa dan komposisi, makna tersembunyi di balik simbol visual, serta teknik berkarya yang tepat dari kanvas hingga keramik.',
    sections: [
      {
        heading: '1. Karya Seni Rupa Dua Dimensi (2D)',
        body:
          'Karya seni rupa dua dimensi (2D) adalah karya yang hanya memiliki ukuran panjang dan lebar sehingga dinikmati dari satu arah pandang (depan). Karya 2D terbagi menjadi seni murni (mengutamakan keindahan dan ekspresi) serta seni terapan (memadukan keindahan dengan fungsi pakai/komunikasi).\n\nContoh utama karya 2D:\n• Seni Lukis: Ekspresi gagasan menggunakan cat minyak, akrilik, atau cat air pada bidang kanvas/kertas.\n• Seni Grafis: Karya cetak seperti cukil kayu (woodcut), linocut, sablon (screen printing), dan etsa.\n• Ilustrasi: Gambar naratif untuk memperjelas buku, artikel, cerita rakyat, maupun media edukasi.\n• Desain Komunikasi Visual (DKV): Poster, sampul buku, infografis, dan identitas merek yang menyampaikan pesan efektif.',
        highlights: [
          'Dimensi Panjang × Lebar (1 Arah Pandang)',
          'Seni Lukis (Kanvas, Akrilik, Cat Air)',
          'Seni Grafis (Cukil Kayu, Linocut, Sablon)',
          'Ilustrasi & Desain Komunikasi Visual',
        ],
        imageCaption: 'Eksplorasi karya lukis, cetak grafis, dan ilustrasi di studio seni sekolah',
      },
      {
        heading: '2. Karya Seni Rupa Tiga Dimensi (3D)',
        body:
          'Berbeda dengan 2D, karya seni rupa tiga dimensi (3D) memiliki ukuran panjang, lebar, serta tinggi/volume sehingga dapat dinikmati dari berbagai arah pandang—depan, samping, belakang, bahkan dari atas!\n\nContoh utama karya 3D:\n• Seni Patung: Karya plastis bervolume dari kayu, batu, tanah liat, gips, atau logam (patung figuratif, simbolik, maupun abstrak).\n• Kriya Keramik: Wadah fungsional maupun hias (vas, guci, cangkir artistik) dari tanah liat yang dibakar dan diglasir.\n• Seni Instalasi: Penataan berbagai benda dan ruang menjadi kesatuan pengalaman visual yang mengajak penonton "masuk" ke dalam pesan karya.',
        highlights: [
          'Dimensi Panjang × Lebar × Tinggi (Multi Arah)',
          'Seni Patung (Kayu, Batu, Tanah Liat, Gips)',
          'Kriya Keramik (Vas, Guci & Wadah Hias)',
          'Seni Instalasi Berbasis Ruang & Konsep',
        ],
        imageCaption: 'Penciptaan karya patung dan keramik bervolume di ruang pamer',
      },
      {
        heading: '3. Tiga Pendekatan Apresiasi Seni Modern & Kontemporer',
        body:
          'Mengapresiasi seni bukan sekadar mengatakan "bagus" atau "kurang suka", melainkan mengamati secara objektif lalu menafsirkan maknanya secara runtut melalui tiga tahap:\n• Tahap Deskriptif: Memaparkan wujud visual apa adanya (judul, seniman, medium, ukuran, objek yang tampak, dan warna dominan) tanpa langsung menilai.\n• Tahap Analitis: Mengkaji bagaimana unsur rupa (titik, garis, bidang, bentuk, ruang, warna, tekstur, gelap-terang) disusun menggunakan prinsip komposisi (kesatuan, keseimbangan, irama, penekanan, proporsi).\n• Tahap Interpretatif: Menafsirkan gagasan, emosi, konteks sosial-budaya, serta pesan yang ingin disampaikan seniman kepada penikmat karya.',
        highlights: [
          'Deskriptif: Wujud Visual Apa Adanya',
          'Analitis: Unsur Rupa & Prinsip Komposisi',
          'Interpretatif: Makna, Emosi & Pesan Karya',
        ],
        imageCaption: 'Langkah apresiasi runtut untuk membaca karya modern maupun kontemporer',
      },
      {
        heading: '4. Medium, Alat, Bahan & Teknik Berkarya Visual',
        body:
          'Gagasan sekuat apa pun membutuhkan medium dan teknik yang sesuai agar tampil maksimal!\n• Teknik Plakat: Sapuan cat tebal, pekat, dan menutup bidang (cocok untuk cat akrilik/minyak/poster di atas kanvas).\n• Teknik Transparan (Aquarel): Sapuan cat tipis bening dengan banyak air sehingga warna dasar kertas masih tembus cahaya.\n• Teknik Pahat / Ukir: Mengurangi bagian bahan padat seperti kayu, batu, atau balok linoleum sedikit demi sedikit hingga muncul bentuk yang diinginkan.\n• Teknik Cetak: Memindahkan gambar dari acuan/pelat (cukil kayu, stensil, atau kasa sablon) ke permukaan kertas atau kain.\n• Teknik Butsir / Pijat / Pilin: Membentuk bahan lunak seperti tanah liat/plastisin dengan tangan atau sudip menjadi karya 3D.',
        highlights: [
          'Plakat: Sapuan Cat Pekat & Menutup',
          'Transparan: Sapuan Tipis Aquarel',
          'Pahat: Mengurangi Bahan Padat (Kayu/Batu)',
          'Cetak: Memindahkan Gambar dari Acuan',
          'Butsir & Pilin: Membentuk Tanah Liat 3D',
        ],
        imageCaption: 'Pemilihan medium dan teknik menentukan karakter ekspresi karya',
      },
    ],
    artCards: [
      {
        badge: 'Tahap 1',
        title: 'Deskriptif',
        detail: 'Catat fakta visual: objek apa yang terlihat, warna dominan, medium, ukuran, dan tekstur permukaan.',
      },
      {
        badge: 'Tahap 2',
        title: 'Analitis',
        detail: 'Bedah hubungan unsur rupa (garis, warna, ruang) dengan prinsip keseimbangan, irama, dan fokus utama.',
      },
      {
        badge: 'Tahap 3',
        title: 'Interpretatif',
        detail: 'Simpulkan pesan moral, suasana batin, atau refleksi budaya yang disampaikan seniman lewat simbolnya.',
      },
    ],
    keyConcepts: [
      { term: 'Seni Murni vs Terapan', definition: 'Seni murni diciptakan demi keindahan dan ekspresi; seni terapan memadukan keindahan dengan kegunaan sehari-hari.' },
      { term: 'Komposisi', definition: 'Pengaturan unsur-unsur rupa agar karya terasa seimbang, utuh, berirama, dan memiliki titik fokus yang jelas.' },
      { term: 'Seni Kontemporer', definition: 'Karya seni masa kini yang bebas bereksperimen dengan medium, teknologi, serta mengangkat isu sosial aktual.' },
      { term: 'Teknik Plakat', definition: 'Teknik melukis dengan sapuan warna tebal, pekat, dan menutup penuh bidang lukisan.' },
      { term: 'Teknik Pahat & Butsir', definition: 'Pahat mengurangi material keras (kayu/batu); butsir membentuk dan menambah material lunak (tanah liat).' },
      { term: 'Cetak Tinggi (Woodcut/Linocut)', definition: 'Teknik grafis yang mencetak bagian permukaan acuan yang menonjol setelah bagian kosongnya dicukil.' },
    ],
    workedExample:
      'Contoh Apresiasi Singkat — Lukisan "Panen di Bukit Way Kanan" (Akrilik di Kanvas, 60×80 cm):\n• Deskriptif: Tampak hamparan sawah hijau kekuningan, bukit biru lembut di kejauhan, dua pohon kelapa, dan siluet petani membawa hasil panen. Medium cat akrilik dengan sapuan tebal.\n• Analitis: Komposisi asimetris seimbang—berat bukit di kiri diimbangi kelompok petani di kanan bawah. Kontras warna hangat (kuning emas padi) dan sejuk (biru bukit) menciptakan kedalaman ruang dan irama garis melengkung.\n• Interpretatif: Karya ini memancarkan rasa syukur, kerja sama warga agraris, serta keharmonisan manusia dengan alam Lampung.',
    reflectionQuestions: [
      'Jelaskan perbedaan cara menikmati karya seni rupa 2D dan 3D beserta masing-masing 2 contohnya!',
      'Mengapa pada tahap deskriptif kita belum boleh langsung memberi penilaian "bagus" atau "jelek"?',
      'Teknik apa yang paling cocok untuk membuat karya lukisan cerah yang menutup rata di atas kanvas? Jelaskan alasannya!',
    ],
    practiceTask:
      'Pilih 1 karya seni rupa 2D atau 3D (boleh dari galeri, buku, atau karya teman di sekolah). Tuliskan hasil apresiasi lengkap memakai 3 tahap: Deskriptif, Analitis, dan Interpretatif (minimal 1 paragraf per tahap), lalu sketsakan ulang unsur komposisi utamanya!',
  },

  // =========================================================================
  // 2. SENI MUSIK — Musik Kreasi dan Analisis Estetika
  // =========================================================================
  {
    id: 'ba-seni-budaya-xii-ganjil-musik',
    subjectName: 'Seni Budaya',
    chapterNumber: 2,
    chapterLabel: 'Buku 2 · Seni Musik XII (Ganjil)',
    title: 'Musik Kreasi Nusantara, Mancanegara & Analisis Estetika',
    bookField: 'Seni Musik',
    bookGrade: 'XII',
    bookTheme: 'Musik Kreasi & Analisis Estetika',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Menjelajahi ragam musik tradisional, klasik, modern, dan kontemporer, fungsi musik dalam masyarakat, serta analisis elemen estetis (melodi, ritme, harmoni, dinamika, timbre).',
    coverKey: 'seni_musik_xii_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XII',
    learningObjectives: [
      'Mengelompokkan ragam jenis musik kreasi: tradisional, klasik, modern, dan kontemporer beserta ciri khasnya.',
      'Menjelaskan fungsi musik dalam masyarakat (ekspresi diri, komunikasi, adat, hiburan, dan pengiring tari/teater).',
      'Menganalisis simbol dan nilai estetis melalui elemen musikal: melodi, ritme, harmoni, dinamika, dan warna suara (timbre).',
      'Merancang ulasan singkat atau konsep aransemen musik kreasi kolaboratif.',
    ],
    summary:
      'Bayangkan dentuman kendang tradisional bertemu petikan gitar akustik, gesekan biola, dan alunan lembut angklung bambu—lahirlah musik kreasi yang segar dan penuh identitas! Di buku ini, kamu akan diajak memahami peta perkembangan musik Nusantara maupun mancanegara, menyelami mengapa musik selalu hadir di setiap babak kehidupan masyarakat, serta membedah unsur keindahan yang membuat sebuah lagu mampu membuat pendengarnya merinding.',
    sections: [
      {
        heading: '1. Ragam Jenis Musik Kreasi & Karakteristiknya',
        body:
          'Musik berkembang dinamis mengikuti zaman, budaya, dan teknologi instrumen. Empat kelompok besar musik yang perlu kamu kenali:\n• Musik Tradisional: Lahir, hidup, dan diwariskan turun-temurun dalam masyarakat daerah dengan tangga nada & alat musik khas (misalnya gamelan, talempong, angklung, kulintang, atau cetik/gamolan Lampung).\n• Musik Klasik: Musik dengan struktur bentuk, aturan harmoni, dan notasi yang tertata rapi serta bernilai estetika tinggi (misal karya Mozart, Beethoven, hingga komposisi simfoni).\n• Musik Modern: Berkembang seiring industri rekaman dan instrumen elektrik/akustik populer seperti pop, rock, jazz, balada, dan hip-hop.\n• Musik Kontemporer: Musik masa kini yang sangat bebas bereksperimen—memadukan lintas budaya, suara lingkungan, alat musik modifikasi, atau efek digital.',
        highlights: [
          'Tradisional: Warisan Daerah & Tangga Nada Khas',
          'Klasik: Struktur Notasi & Harmoni Tertata',
          'Modern: Populer, Dinamis & Instrumen Masa Kini',
          'Kontemporer: Eksperimen Bebas Lintas Medium',
        ],
        imageCaption: 'Perpaduan instrumen tradisional Nusantara dan modern dalam musik kreasi',
      },
      {
        heading: '2. Fungsi Musik dalam Kehidupan Masyarakat',
        body:
          'Musik tidak sekadar suara menyenangkan di telinga—dalam masyarakat, musik menjalankan banyak peran penting:\n• Media Ekspresi Diri: Wadah mengungkapkan suka, duka, harapan, hingga kritik sosial oleh pencipta dan pemain musik.\n• Sarana Komunikasi: Pengirim isyarat, ajakan kebersamaan, lagu perjuangan, maupun pesan moral kepada khalayak.\n• Pengiring Upacara Adat & Ritual: Memberi khidmat dan tanda tahapan dalam pernikahan adat, penyambutan tamu agung, atau tradisi daerah.\n• Media Hiburan: Menghadirkan kegembiraan, pelepas lelah, dan ruang berkumpul di acara sekolah maupun konser.\n• Pengiring Tari & Teater: Membangun ritme gerak, suasana dramatis, dan penekanan emosi adegan.',
        highlights: [
          'Media Ekspresi Diri & Perasaan',
          'Sarana Komunikasi & Pesan Sosial',
          'Pengiring Upacara Adat & Tradisi',
          'Media Hiburan & Rekreasi',
          'Pengiring Pertunjukan Tari & Teater',
        ],
        imageCaption: 'Lima peran utama musik di tengah masyarakat sekolah dan budaya daerah',
      },
      {
        heading: '3. Simbol & Lima Elemen Nilai Estetis Musik',
        body:
          'Untuk menganalisis keindahan sebuah komposisi musik secara objektif, dengarkan lima elemen musikal utamanya:\n• Melodi: Rangkaian nada yang disusun berurutan dan menjadi "jiwa" utama yang paling mudah diingat pendengar.\n• Ritme (Irama): Pola panjang–pendek bunyi serta ketukan berulang yang menggerakkan tempo dan energi lagu.\n• Harmoni: Perpaduan beberapa nada yang dibunyikan serentak (akor/paduan suara) untuk memberi kedalaman rasa.\n• Dinamika: Perubahan tingkat keras–lembut bunyi (crescendo/decrescendo) yang membangun ketegangan dan emosi.\n• Warna Suara (Timbre): Ciri khas bunyi yang membedakan suara gitar, biola, kendang, angklung, maupun karakter vokal penyanyi.',
        highlights: [
          'Melodi: Alur Nada Utama yang Dikenang',
          'Ritme: Pola Ketukan & Denyut Lagu',
          'Harmoni: Paduan Nada & Akor Serentak',
          'Dinamika: Keras–Lembut Pengatur Emosi',
          'Timbre: Warna Khas Tiap Instrumen/Vokal',
        ],
        imageCaption: 'Lima pilar pembentuk keindahan musikal pada pertunjukan musik kreasi',
      },
      {
        heading: '4. Merancang Analisis & Aransemen Musik Kreasi',
        body:
          'Saat menonton pertunjukan musik atau merancang aransemen kelompok kelas XII, catatlah:\n1. Identitas karya (judul, asal daerah/gaya, jumlah pemain, dan daftar instrumen).\n2. Perubahan bagian lagu (intro → bait/tema utama → variasi/klimaks → penutup/coda).\n3. Interaksi antarinstrumen (siapa pembawa melodi, siapa penjaga ritme, siapa pengisi harmoni).\n4. Kesan estetis dan pesan simbolik yang berhasil dirasakan penonton.',
        highlights: [
          'Struktur Lagu: Intro · Tema · Klimaks · Coda',
          'Pembagian Peran: Melodi, Ritme & Harmoni',
          'Evaluasi Kekompakan & Ekspresi Panggung',
        ],
        imageCaption: 'Kerangka analisis pertunjukan musik kreasi untuk pelajar kelas XII',
      },
    ],
    artCards: [
      {
        badge: 'Elemen 1–2',
        title: 'Melodi & Ritme',
        detail: 'Melodi menyanyikan "kalimat" utama lagu; ritme menjaga denyut tempo agar seluruh pemain selaras.',
      },
      {
        badge: 'Elemen 3',
        title: 'Harmoni',
        detail: 'Paduan akor keyboard, gitar, atau vokal latar yang menciptakan rasa riang, sendu, maupun megah.',
      },
      {
        badge: 'Elemen 4–5',
        title: 'Dinamika & Timbre',
        detail: 'Permainan keras–lembut dan kontras warna suara bambu, logam, dawai, serta vokal memperkaya emosi.',
      },
    ],
    keyConcepts: [
      { term: 'Musik Kreasi', definition: 'Karya musik baru hasil pengolahan ulang tradisi, perpaduan lintas budaya, atau ekspresi bebas penciptanya.' },
      { term: 'Timbre (Warna Suara)', definition: 'Karakter unik bunyi yang membedakan satu instrumen atau suara manusia dari lainnya meski nadanya sama.' },
      { term: 'Dinamika', definition: 'Tingkat keras–lembut suara dalam musik, seperti piano (lembut), forte (keras), crescendo (makin keras).' },
      { term: 'Harmoni', definition: 'Keselarasan dua nada atau lebih yang dibunyikan bersamaan sehingga membentuk akor yang indah.' },
      { term: 'Tempo', definition: 'Kecepatan ketukan musik, seperti lambat (adagio), sedang (moderato), atau cepat (allegro).' },
      { term: 'Aransemen', definition: 'Penataan ulang komposisi musik—mulai instrumen, ritme, hingga harmoni—tanpa menghilangkan roh lagu aslinya.' },
    ],
    workedExample:
      'Contoh Analisis Pertunjukan — Aransemen Fusion "Lagu Daerah & Akustik Sekolah":\n• Jenis Musik: Musik Kreasi (perpaduan tradisional Nusantara & modern akustik).\n• Pembagian Elemen: Melodi utama dibawa biola dan angklung; ritme dijaga kendang dan ketukan badan gitar; harmoni diisi keyboard dan akor gitar; gong menjadi penanda awal & klimaks.\n• Dinamika & Timbre: Intro dibuka lembut (piano) oleh petikan gitar tunggal, lalu naik bertahap (crescendo) saat angklung dan kendang masuk bersama, menciptakan kesan hangat, akrab, sekaligus membanggakan.',
    reflectionQuestions: [
      'Apa perbedaan paling menonjol antara musik tradisional, musik modern, dan musik kontemporer?',
      'Sebutkan 3 fungsi musik di lingkungan sekolah atau masyarakat sekitarmu beserta contoh nyatanya!',
      'Mengapa permainan dinamika (keras–lembut) penting agar pertunjukan musik tidak terasa datar?',
    ],
    practiceTask:
      'Pilih 1 rekaman musik kreasi Nusantara atau penampilan musik favoritmu. Buat tabel analisis singkat yang menjelaskan: jenis musik, fungsi utama, instrumen pembawa melodi/ritme/harmoni, perubahan dinamika, serta 1 kalimat nilai estetisnya!',
  },

  // =========================================================================
  // 3. SENI TARI — Menata Gerak Tari Kreasi
  // =========================================================================
  {
    id: 'ba-seni-budaya-xii-ganjil-tari',
    subjectName: 'Seni Budaya',
    chapterNumber: 3,
    chapterLabel: 'Buku 3 · Seni Tari XII (Ganjil)',
    title: 'Menata Gerak Tari Kreasi & Elemen Pendukung Pertunjukan',
    bookField: 'Seni Tari',
    bookGrade: 'XII',
    bookTheme: 'Koreografi & Tari Kreasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Memahami tari kreasi berpola tradisi & non-etnik, 3 tahap koreografi (eksplorasi, improvisasi, komposisi), serta pola iringan internal & eksternal.',
    coverKey: 'seni_tari_xii_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XII',
    learningObjectives: [
      'Membedakan konsep tari kreasi berpolakan tradisi dan tari kreasi non-etnik (bebas dari pakem tradisi).',
      'Menerapkan 3 tahapan proses penataan gerak (koreografi): eksplorasi, improvisasi, dan komposisi.',
      'Memanfaatkan pola iringan tari internal (suara tubuh penari) dan eksternal (alat musik pengiring).',
      'Menyelaraskan elemen pendukung pertunjukan seperti pola lantai, ruang, tenaga, tempo, kostum, dan properti.',
    ],
    summary:
      'Tari adalah bahasa tubuh yang hidup—melalui langkah, ayunan tangan, kibaran selendang, dan kekompakan formasi, sebuah kisah bisa terasa tanpa sepatah kata pun! Buku ini mengajakmu menjadi koreografer muda: memulai dari gagasan sederhana, mengeksplorasi gerak baru yang segar, mengembangkannya secara spontan, lalu merangkainya bersama iringan internal maupun eksternal menjadi pertunjukan tari kreasi yang memukau.',
    sections: [
      {
        heading: '1. Konsep Tari Kreasi: Berpola Tradisi vs Non-Etnik',
        body:
          'Tari kreasi adalah bentuk tarian hasil pengembangan kreatif yang menyesuaikan selera dan semangat zaman. Secara garis besar terbagi menjadi dua:\n• Tari Kreasi Berpolakan Tradisi: Berpijak pada unsur gerak, iringan, atau kostum tari tradisional (misalnya terinspirasi keanggunan tari daerah Lampung seperti gerak tangan melambai atau pola selendang), lalu diperkaya variasi formasi, dinamika, atau tempo baru.\n• Tari Kreasi Non-Etnik (Nontradisi): Tidak terikat pada pakem etnik tertentu—geraknya bebas mengekspresikan ide modern, fenomena kehidupan remaja, alam, maupun pesan kemanusiaan secara eksperimental.',
        highlights: [
          'Berpola Tradisi: Berakar pada Pakem Daerah',
          'Non-Etnik: Bebas dari Aturan Etnik Tertentu',
          'Mengutamakan Inovasi Gerak, Ruang & Ekspresi',
          'Mencerminkan Gagasan & Nilai Estetika Masa Kini',
        ],
        imageCaption: 'Tari kreasi memadukan keanggunan selendang tradisi dengan formasi segar',
      },
      {
        heading: '2. Tiga Tahap Proses Penataan Gerak (Koreografi)',
        body:
          'Seorang koreografer jarang langsung mendapatkan gerak sempurna dalam sekali coba! Ikuti tiga tahapan klasik penataan gerak:\n• Eksplorasi: Menjelajahi dan mencari berbagai kemungkinan gerak berdasarkan tema, misalnya meniru gerak angin menyapu padi, ombak sungai, atau aktivitas sehari-hari.\n• Improvisasi: Mengembangkan gerak secara spontan dan bebas tanpa terlalu memikirkan aturan—cobalah mengubah arah, kecepatan, level (rendah–sedang–tinggi), atau intensitas tenaga.\n• Komposisi (Evaluasi & Pembentukan): Memilih gerak terbaik dari hasil eksplorasi dan improvisasi, lalu merangkainya menjadi struktur tarian yang utuh (pembukaan → isi/pengembangan → klimaks → penutup).',
        highlights: [
          '1. Eksplorasi: Penjajakan Ide & Kemungkinan Gerak',
          '2. Improvisasi: Pengembangan Spontan & Bebas',
          '3. Komposisi: Seleksi & Penyusunan Utuh',
        ],
        imageCaption: 'Tiga tahapan utama melahirkan koreografi tari kreasi yang kuat',
      },
      {
        heading: '3. Pola Iringan Tari: Internal & Eksternal',
        body:
          'Iringan adalah "napas" yang menghidupkan ritme dan suasana tarian! Dalam tari kreasi, iringan terbagi dua:\n• Iringan Internal: Bunyi yang dihasilkan langsung oleh tubuh dan suara penari—seperti tepukan tangan, tepukan paha, petikan jari, hentakan kaki, senandung/vokal, maupun suara gemerincing properti yang melekat pada kostum.\n• Iringan Eksternal: Bunyi yang dimainkan dari luar penari menggunakan alat musik langsung (kendang, talempong, angklung, gitar, drum) atau rekaman audio digital.\n\nMenggabungkan keduanya (misalnya tepukan serempak lalu masuk tabuhan kendang) menciptakan dinamika panggung yang dramatis!',
        highlights: [
          'Internal: Tepukan, Hentakan Kaki & Vokal Penari',
          'Eksternal: Alat Musik Live / Rekaman Digital',
          'Paduan Keduanya Menguatkan Atmosfer Adegan',
        ],
        imageCaption: 'Interaksi penari dengan iringan internal dan tabuhan kendang eksternal',
      },
      {
        heading: '4. Elemen Pendukung: Ruang, Tenaga, Waktu & Pola Lantai',
        body:
          'Agar tarian enak dipandang dari seluruh kursi penonton, perhatikan kesatuan elemen pendukung:\n• Pola Lantai: Garis perpindahan penari di panggung (garis lurus/V melambangkan ketegasan & kekompakan; garis lengkung/lingkaran melambangkan keluwesan & persatuan).\n• Level & Volume Gerak: Perpaduan pose rendah (duduk/jongkok), sedang (berdiri), dan tinggi (melompat/jinjit) membuat visual panggung tidak monoton.\n• Tata Rias, Kostum & Properti: Selendang, kipas, atau topeng harus menyatu dengan tema serta tetap nyaman dipakai bergerak bebas.',
        highlights: [
          'Pola Lantai Lurus, V, Diagonal & Lengkung',
          'Variasi Level Rendah, Sedang & Tinggi',
          'Kostum & Properti Nyaman Mendukung Tema',
        ],
        imageCaption: 'Pola lantai dan level gerak menghidupkan komposisi panggung',
      },
    ],
    artCards: [
      {
        badge: 'Tahap 1',
        title: 'Eksplorasi',
        detail: 'Amati tema di sekitarmu lalu coba beragam gerakan tubuh dengan variasi ruang dan tenaga.',
      },
      {
        badge: 'Tahap 2',
        title: 'Improvisasi',
        detail: 'Bebaskan gerak secara spontan mengikuti alunan iringan untuk menemukan motif paling ekspresif.',
      },
      {
        badge: 'Tahap 3',
        title: 'Komposisi',
        detail: 'Pilih motif terkuat, tata pola lantai, level, hitungan, serta klimaks hingga membentuk tarian utuh.',
      },
    ],
    keyConcepts: [
      { term: 'Koreografi', definition: 'Seni dan proses merancang, memilih, serta menyusun gerak tari menjadi satu kesatuan pertunjukan utuh.' },
      { term: 'Tari Kreasi Berpola Tradisi', definition: 'Tari baru yang tetap mengambil dasar gerak, musik, atau kostum dari tradisi daerah tertentu.' },
      { term: 'Tari Kreasi Non-Etnik', definition: 'Tari kreasi yang bebas dari ikatan pakem tradisi daerah tertentu dengan penekanan pada ekspresi modern.' },
      { term: 'Iringan Internal', definition: 'Suara ritmis yang keluar dari tubuh penari sendiri seperti tepukan, hentakan kaki, atau seruan.' },
      { term: 'Iringan Eksternal', definition: 'Musik pengiring dari luar penari berupa alat musik tradisional/modern maupun audio rekaman.' },
      { term: 'Pola Lantai', definition: 'Lintasan atau formasi posisi penari di atas lantai panggung (diagonal, sejajar, huruf V, lingkaran).' },
    ],
    workedExample:
      'Contoh Rancangan Mini — Tari Kreasi "Alun Sungai Bahuga" (5 Penari, 3 Menit):\n• Konsep: Tari kreasi berpola tradisi Lampung bertema kesegaran aliran sungai dan gotong royong.\n• Eksplorasi & Improvisasi: Menggali gerak ayunan selendang menyerupai arus air (level sedang), gerak membungkuk mengambil air (rendah), dan putaran serempak (tinggi).\n• Iringan: Dibuka hening hanya tepukan tangan dan hentakan kaki berpola 4–4 (internal), disusul tabuhan kendang dan alunan seruling bambu (eksternal) saat memasuki klimaks formasi huruf V.',
    reflectionQuestions: [
      'Jelaskan perbedaan antara tari kreasi berpolakan tradisi dan tari kreasi non-etnik!',
      'Mengapa tahap eksplorasi dan improvisasi sebaiknya dilakukan sebelum mengunci urutan gerak (komposisi)?',
      'Berikan contoh paduan iringan internal dan eksternal yang cocok untuk tari bertema persahabatan!',
    ],
    practiceTask:
      'Susun konsep koreografi tari kreasi kelompok (3–5 penari, durasi 2–3 menit). Tentukan judul, tema, jenis tari kreasi, 3 motif gerak hasil eksplorasi, gambar 3 sketsa pola lantai berbeda, serta kombinasi iringan internal & eksternalnya!',
  },

  // =========================================================================
  // 4. SENI TEATER — Konsep, Naskah, dan Simbol Teater
  // =========================================================================
  {
    id: 'ba-seni-budaya-xii-ganjil-teater',
    subjectName: 'Seni Budaya',
    chapterNumber: 4,
    chapterLabel: 'Buku 4 · Seni Teater XII (Ganjil)',
    title: 'Konsep Pementasan, Analisis Naskah & Simbol Teater',
    bookField: 'Seni Teater',
    bookGrade: 'XII',
    bookTheme: 'Konsep, Naskah & Simbol Teater',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Memahami teater sebagai seni kolektif, struktur dramatik naskah lakon (tema, penokohan, alur, latar, konflik), serta makna simbolik panggung.',
    coverKey: 'seni_teater_xii_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XII',
    learningObjectives: [
      'Memahami teater modern maupun tradisional sebagai seni pertunjukan kolektif yang memadukan berbagai unsur artistik.',
      'Menganalisis struktur dramatik naskah lakon: tema, penokohan, alur (plot), latar, dan konflik.',
      'Menafsirkan simbol dalam pertunjukan teater melalui bahasa tubuh aktor, dialog, properti panggung, kostum, dan cahaya.',
      'Menyusun konsep pementasan sederhana secara terencana dan kolaboratif.',
    ],
    summary:
      'Teater adalah cermin kehidupan di atas panggung—tempat sastra, akting, musik, seni rupa, tata cahaya, dan gerak tubuh bersatu dalam kerja sama tim! Sebuah pementasan yang memikat tidak bergantung pada pemeran utama saja, melainkan pada kekuatan naskah lakon, arah sutradara, dan simbol-simbol kecil seperti sorot lampu hangat atau sebuah topeng kayu yang berbicara langsung ke hati penonton.',
    sections: [
      {
        heading: '1. Teater sebagai Seni Pertunjukan Kolektif & Unsur-Unsurnya',
        body:
          'Baik teater tradisional (seperti lenong, ketoprak, randai, atau teater tutur daerah) maupun teater modern, keduanya lahir dari kolaborasi banyak peran yang saling menopang:\n• Penulis Lakon (Dramawan): Menyusun cerita, dialog, dan konflik di dalam naskah.\n• Sutradara: Pemimpin artistik yang menafsirkan naskah, mengatur posisi pemain (blocking), dan menyatukan seluruh tim.\n• Pemeran / Aktor: Menghidupkan tokoh melalui olah tubuh, olah vokal, dan olah rasa (akting).\n• Tim Artistik Panggung: Tata panggung (set dekorasi), tata rias & kostum, tata cahaya (lighting), serta tata suara/musik.',
        highlights: [
          'Pemeran (Akting: Tubuh, Vokal & Rasa)',
          'Sutradara & Penulis Lakon (Naskah)',
          'Tata Panggung & Properti Pendukung',
          'Tata Rias, Kostum & Tata Cahaya',
        ],
        imageCaption: 'Kerja sama aktor, sutradara, dan penata artistik menghidupkan panggung teater',
      },
      {
        heading: '2. Analisis Struktur Dramatik Naskah Lakon',
        body:
          'Sebelum naik panggung, seluruh tim wajib membedah isi naskah agar setiap adegan punya tujuan jelas. Lima unsur inti struktur dramatik:\n• Tema: Gagasan pokok atau pesan utama yang menyatukan keseluruhan cerita (misal kejujuran, persahabatan, menjaga alam).\n• Penokohan: Watak dan peran karakter (protagonis pembawa nilai utama, antagonis penghambat, tritagonis penengah) yang ditunjukkan lewat ucapan dan tindakan.\n• Alur (Plot): Rangkaian kejadian dramatik dari pengenalan → pemunculan konflik → peningkatan ketegangan → klimaks → penyelesaian.\n• Latar (Setting): Tempat, waktu, dan suasana sosial yang membingkai peristiwa.\n• Konflik: Benturan kepentingan/keinginan antar tokoh maupun konflik batin yang menjadi "mesin penggerak" cerita!',
        highlights: [
          'Tema: Pesan Inti Pemersatu Lakon',
          'Penokohan: Protagonis, Antagonis & Tritagonis',
          'Alur: Pengenalan → Konflik → Klimaks → Akhir',
          'Latar: Waktu, Tempat & Suasana Sosial',
          'Konflik: Mesin Penggerak Ketegangan Cerita',
        ],
        imageCaption: 'Lima unsur dramatik untuk membedah naskah teater modern maupun tradisional',
      },
      {
        heading: '3. Simbol dalam Pertunjukan Teater',
        body:
          'Di panggung teater, tidak semua pesan harus diucapkan secara terang-terangan—penonton menikmati kekuatan simbol!\n• Bahasa Tubuh & Ekspresi Aktor: Posisi membungkuk menandakan rasa tertekan atau hormat; tatapan tajam dan langkah tegas memancarkan keberanian.\n• Dialog & Jeda (Pause): Pilihan kata, intonasi, bahkan keheningan sejenak sebelum kalimat penting sering kali lebih kuat daripada teriakan.\n• Properti Panggung: Lentera redup melambangkan harapan di tengah kesulitan; kursi kosong dapat menyimbolkan kehilangan atau kerinduan.\n• Kostum, Topeng & Warna Cahaya: Warna cerah hangat mengisyaratkan optimisme; sorot biru dingin membangun kesan sunyi atau rahasia.',
        highlights: [
          'Bahasa Tubuh, Gestur & Mimik Aktor',
          'Intonasi Dialog & Kekuatan Jeda Hening',
          'Properti Simbolik (Lentera, Topeng, Pohon)',
          'Warna Kostum & Sorot Tata Cahaya',
        ],
        imageCaption: 'Memaknai simbol di balik topeng, properti, kostum, dan cahaya panggung',
      },
      {
        heading: '4. Menyiapkan Pementasan Kolektif di Sekolah',
        body:
          'Agar latihan pementasan berjalan efektif dan siap dipentaskan di aula sekolah:\n1. Bedah naskah & pembacaan meja (reading) bersama seluruh tim.\n2. Latihan olah vokal (artikulasi, proyeksi suara) dan olah tubuh agar ekspresi jelas sampai baris belakang.\n3. Blocking & pemantapan adegan bersama properti tiruan.\n4. Gladi bersih (dress rehearsal) lengkap kostum, rias, lampu, dan iringan musik.',
        highlights: [
          'Reading & Bedah Naskah Bersama',
          'Olah Vokal, Tubuh & Blocking Panggung',
          'Gladi Bersih Penuh Artistik & Teknis',
        ],
        imageCaption: 'Langkah disiplin latihan menuju pementasan teater yang utuh',
      },
    ],
    artCards: [
      {
        badge: 'Analisis 1',
        title: 'Struktur Lakon',
        detail: 'Pahami alur dari pengenalan, munculnya konflik, puncak klimaks, hingga penyelesaian yang memuaskan.',
      },
      {
        badge: 'Analisis 2',
        title: 'Penokohan & Konflik',
        detail: 'Setiap tokoh punya tujuan berbeda; benturan tujuan itulah yang membuat penonton terus penasaran.',
      },
      {
        badge: 'Analisis 3',
        title: 'Simbol Panggung',
        detail: 'Amati bagaimana kostum, topeng, lentera, cahaya, dan bahasa tubuh bercerita tanpa banyak kata.',
      },
    ],
    keyConcepts: [
      { term: 'Blocking', definition: 'Pengaturan posisi berdiri, duduk, dan arah gerak aktor di atas panggung agar terlihat seimbang dan bermakna.' },
      { term: 'Protagonis / Antagonis', definition: 'Protagonis adalah penggerak utama nilai cerita; antagonis adalah kekuatan penghambat yang memicu konflik.' },
      { term: 'Klimaks', definition: 'Titik puncak ketegangan konflik dalam lakon sebelum bergerak menuju penyelesaian cerita.' },
      { term: 'Properti Panggung', definition: 'Benda-benda pendukung aksi aktor (lentera, kursi, surat, topeng) yang memperjelas latar sekaligus simbol cerita.' },
      { term: 'Tata Cahaya (Lighting)', definition: 'Pengaturan terang–gelap, arah sorot, dan warna lampu panggung untuk membentuk ruang, fokus, dan suasana emosi.' },
      { term: 'Gladi Bersih', definition: 'Latihan terakhir sebelum pentas resmi yang dilakukan menyerupai pertunjukan sesungguhnya secara lengkap.' },
    ],
    workedExample:
      'Contoh Analisis Simbol & Naskah — Adegan "Lentera di Persimpangan" (Teater Satu Babak):\n• Tema & Konflik: Kejujuran vs tekanan kelompok; tokoh utama dihadapkan pada pilihan sulit di malam gelap.\n• Simbolisasi Panggung: Sebuah lentera minyak diletakkan di tengah panggung—ketika tokoh ragu, ia mundur menjauhi cahaya menuju bayangan tirai merah gelap; saat akhirnya berani berkata jujur, ia mengangkat lentera tinggi-tinggi di bawah sorot lampu emas hangat.\n• Efek ke Penonton: Tanpa perlu pidato panjang, simbol cahaya dan jarak tubuh aktor langsung menyampaikan pesan keberanian.',
    reflectionQuestions: [
      'Mengapa seni teater disebut sebagai seni pertunjukan kolektif? Jelaskan minimal 4 peran di dalamnya!',
      'Sebutkan 5 unsur struktur dramatik naskah lakon dan jelaskan mana yang menjadi "mesin penggerak" cerita!',
      'Berikan contoh 1 benda properti sederhana beserta makna simbolis yang bisa dibangun di atas panggung!',
    ],
    practiceTask:
      'Pilih 1 naskah pendek atau dongeng daerah Lampung/Nusantara untuk diadaptasi menjadi adegan 1 babak (5 menit). Tuliskan analisis struktur dramatiknya (tema, penokohan, alur, latar, konflik) serta rancang 3 simbol panggung (properti, kostum, dan warna cahaya)!',
  },
];
