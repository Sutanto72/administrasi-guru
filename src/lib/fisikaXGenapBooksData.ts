import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Fisika Kelas X Semester Genap
 * Mata Pelajaran: Fisika
 * Kelas X · Fase E · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 * Tema Semester: Energi Terbarukan dan Perubahan Iklim
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 5: Bentuk dan Konversi Energi
 * - Bab 6: Sumber Energi Terbarukan dan Tak Terbarukan
 * - Bab 7: Pemanasan Global dan Efek Rumah Kaca
 * - Bab 8: Pemanfaatan Energi Lokal dan Solusi Lingkungan
 */
export const FISIKA_KELAS_X_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 5 — Bentuk dan Konversi Energi
  // =========================================================================
  {
    id: 'ba-fisika-x-genap-bab5',
    subjectName: 'Fisika',
    chapterNumber: 5,
    chapterLabel: 'Bab 5 · Fisika Kelas X (Genap)',
    title: 'Bentuk dan Konversi Energi',
    bookField: 'Bab 5',
    bookGrade: 'X',
    bookTheme: 'Bab 5 · Bentuk Energi, Hukum Kekekalan & Efisiensi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Memahami berbagai bentuk energi (kinetik, potensial, mekanik, listrik, kalor, kimia) dan hukum kekekalan energi dalam proses perubahan satu bentuk energi ke bentuk lainnya.',
    coverKey: 'fisika_x_genap_bab5',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas X',
    learningObjectives: [
      'Mengidentifikasi berbagai bentuk energi: kinetik, potensial, mekanik, listrik, kalor, kimia, dan cahaya.',
      'Menghitung energi kinetik (Ek = ½mv²), energi potensial (Ep = mgh), dan energi mekanik (Em = Ep + Ek).',
      'Menerapkan Hukum Kekekalan Energi pada peristiwa ayunan bandul, roller coaster, dan pembangkit listrik.',
      'Menghitung efisiensi konversi energi suatu alat rumah tangga atau mesin.',
    ],
    summary:
      'Dari sarapan pagi yang membuatmu sanggup berjalan ke sekolah hingga aliran air waduk yang menyalakan lampu di kamar, alam semesta tak pernah menciptakan energi dari ketiadaan—ia hanya mengubah bentuknya dari satu rupa ke rupa lain!',
    sections: [
      {
        heading: '1. Beragam Bentuk Energi di Sekitar Kita',
        body:
          'Energi adalah kemampuan untuk melakukan usaha atau menyebabkan perubahan (satuan SI: Joule). Bentuk-bentuk utamanya:\n\n• Energi Kinetik (Ek): energi benda yang bergerak (Ek = ½ m·v²).\n• Energi Potensial Gravitasi (Ep): energi karena ketinggian posisi (Ep = m·g·h).\n• Energi Mekanik (Em): jumlah Ek + Ep.\n• Energi Listrik: aliran muatan listrik (W = V·I·t).\n• Energi Kalor (Panas) · Energi Kimia (makanan, baterai, bahan bakar) · Energi Cahaya & Bunyi.',
        highlights: [
          'Kinetik: Ek = ½ mv²',
          'Potensial: Ep = mgh',
          'Mekanik: Em = Ek + Ep (Joule)',
        ],
        imageCaption: 'Aliran energi berganti rupa dari gerak turbin, arus listrik, cahaya lampu, hingga ayunan bandul',
      },
      {
        heading: '2. Hukum Kekekalan Energi',
        body:
          'Hukum Kekekalan Energi menyatakan: energi tidak dapat diciptakan dan tidak dapat dimusnahkan, hanya dapat berubah bentuk dari satu bentuk ke bentuk lainnya.\n\nPada sistem mekanik tanpa gesekan:\n• Em_awal = Em_akhir  →  Ep₁ + Ek₁ = Ep₂ + Ek₂\n\nContoh klasik: pada puncak lintasan roller coaster, Ep bernilai maksimum dan Ek kecil. Saat meluncur ke bawah, Ep berubah cepat menjadi Ek sehingga kecepatan kereta melonjak tinggi!',
        highlights: [
          'Energi Total Selalu Kekal',
          'Tanpa Gesekan: Ep₁ + Ek₁ = Ep₂ + Ek₂',
          'Tinggi Turun → Kecepatan Naik',
        ],
        imageCaption: 'Bandul yang berayun terus menukarkan energi potensial menjadi energi kinetik dan sebaliknya',
      },
      {
        heading: '3. Rantai Konversi Energi Sehari-Hari',
        body:
          'Hampir semua alat modern bekerja melalui rantai transformasi energi:\n\n• Pembangkit Listrik Tenaga Air (PLTA): Energi Potensial Air → Kinetik Turbin → Listrik Generator.\n• Panel Surya: Energi Cahaya Matahari → Energi Listrik (efek fotovoltaik).\n• Lampu LED: Energi Listrik → Cahaya (+ sedikit kalor).\n• Tubuh Manusia: Energi Kimia Makanan → Kinetik Gerak + Kalor Hangat Tubuh.',
        highlights: [
          'PLTA: Potensial → Kinetik → Listrik',
          'Panel Surya: Cahaya → Listrik',
          'Lampu LED Lebih Hemat Kalor Buangan',
        ],
        imageCaption: 'Setiap teknologi manusia dirancang untuk mengarahkan konversi energi seefisien mungkin',
      },
      {
        heading: '4. Energi Terbuang & Efisiensi Konversi',
        body:
          'Dalam praktik nyata, selalu ada sebagian energi yang berubah menjadi bentuk tak diinginkan (terutama kalor gesekan atau bunyi). Efisiensi (η) mengukur berapa persen energi masukan yang benar-benar menjadi energi keluaran bermanfaat:\n\n• η = (E_output / E_input) × 100%\n\nContoh: lampu pijar lama hanya memiliki efisiensi ~10% (90% jadi panas!), sedangkan lampu LED modern mencapai 80–90%—menghemat listrik sekaligus mengurangi panas ruangan.',
        highlights: [
          'Efisiensi: η = (E_keluar / E_masuk) × 100%',
          'Lampu LED Jauh Lebih Efisien dari Pijar',
          'Hemat Energi = Kurangi Beban Lingkungan',
        ],
        imageCaption: 'Memilih peralatan berefisiensi tinggi memangkas pemborosan listrik dan emisi karbon',
      },
    ],
    artCards: [
      {
        badge: 'Mekanik',
        title: 'Ek, Ep & Em',
        detail: 'Ek = ½mv² (gerak), Ep = mgh (ketinggian), dan jumlah keduanya adalah energi mekanik.',
      },
      {
        badge: 'Kekekalan',
        title: 'Perubahan Bentuk',
        detail: 'Energi tidak hilang, melainkan bertransformasi seperti pada PLTA, bandul, dan panel surya.',
      },
      {
        badge: 'Hemat',
        title: 'Efisiensi η%',
        detail: 'Mengukur porsi energi masukan yang berhasil menjadi kerja bermanfaat dibanding energi buangan.',
      },
    ],
    keyConcepts: [
      { term: 'Energi Kinetik', definition: 'Energi yang dimiliki oleh suatu benda karena gerakannya (½mv²).' },
      { term: 'Energi Potensial', definition: 'Energi tersimpan akibat posisi atau kedudukan benda terhadap acuan ketinggian (mgh).' },
      { term: 'Energi Mekanik', definition: 'Jumlah total energi kinetik dan energi potensial suatu benda.' },
      { term: 'Hukum Kekekalan Energi', definition: 'Prinsip bahwa jumlah energi di alam tetap dan hanya berpindah atau berubah bentuk.' },
      { term: 'Konversi Energi', definition: 'Proses perubahan dari satu bentuk energi ke bentuk energi lainnya.' },
      { term: 'Efisiensi (η)', definition: 'Persentase perbandingan energi bermanfaat yang dihasilkan terhadap energi total yang masuk.' },
    ],
    workedExample:
      'Contoh Soal — Kelapa Jatuh (Kekekalan Energi Mekanik):\nBuah kelapa bermassa 2 kg jatuh dari pohon setinggi h = 5 m (v₀ = 0, g = 10 m/s², abaikan gesekan udara). Berapa kecepatan sesaat menyentuh tanah?\n• Ep_atas = Ek_bawah  →  m·g·h = ½ m·v²\n• 2 × 10 × 5 = ½ × 2 × v²  →  100 = v²  →  v = 10 m/s.',
    reflectionQuestions: [
      'Ke mana perginya energi kinetik sebuah bola yang lama-kelamaan berhenti menggelinding di lantai?',
      'Tuliskan rantai perubahan energi dari bensin di tangki hingga mobil melaju sambil menyalakan lampu depan!',
      'Mengapa mengganti lampu pijar dengan LED membantu meringankan tagihan listrik rumah tangga?',
    ],
    practiceTask:
      'Amati 5 alat elektronik di rumahmu (kipas angin, setrika, TV, lampu LED, blender). Buat tabel berisi nama alat, daya listriknya (Watt), bentuk energi masuk → energi keluaran utama, serta energi sampingan yang terbuang (misalnya panas/bunyi).',
  },

  // =========================================================================
  // BAB 6 — Sumber Energi Terbarukan dan Tak Terbarukan
  // =========================================================================
  {
    id: 'ba-fisika-x-genap-bab6',
    subjectName: 'Fisika',
    chapterNumber: 6,
    chapterLabel: 'Bab 6 · Fisika Kelas X (Genap)',
    title: 'Sumber Energi Terbarukan dan Tak Terbarukan',
    bookField: 'Bab 6',
    bookGrade: 'X',
    bookTheme: 'Bab 6 · Energi Fosil vs Surya, Angin, Air, Geotermal & Biomassa',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Membandingkan sumber energi fosil yang terbatas (minyak bumi, batu bara, gas alam) dengan energi alternatif terbarukan (surya, angin, air, panas bumi, dan biomassa).',
    coverKey: 'fisika_x_genap_bab6',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas X',
    learningObjectives: [
      'Membedakan karakteristik sumber energi tak terbarukan (fosil) dan terbarukan.',
      'Menjelaskan cara kerja dasar PLTS (surya), PLTB (angin), PLTA (air), PLTP (panas bumi), dan biomassa.',
      'Menganalisis kelebihan, tantangan, dan ketersediaan tiap sumber energi di Indonesia.',
      'Menilai pentingnya transisi energi bersih untuk ketahanan energi masa depan.',
    ],
    summary:
      'Indonesia berada tepat di garis khatulistiwa dan cincin api vulkanik—surga energi matahari, angin, sungai deras, biomassa pertanian, serta panas bumi! Namun kita masih perlu bijak beralih dari energi fosil terbatas menuju energi bersih berkelanjutan.',
    sections: [
      {
        heading: '1. Sumber Energi Tak Terbarukan (Energi Fosil)',
        body:
          'Energi tak terbarukan terbentuk dari sisa makhluk hidup purba selama jutaan tahun sehingga jumlahnya terbatas dan akan habis jika dipakai terus:\n\n• Minyak Bumi (bensin, solar, avtur) untuk transportasi & industri.\n• Batu Bara: bahan bakar utama PLTU konvensional.\n• Gas Alam: lebih bersih dari batu bara, dipakai untuk pembangkit listrik & gas rumah tangga.\n\nTantangan utama energi fosil: cadangan kian menipis dan pembakarannya melepas CO₂ serta polutan udara yang memicu pemanasan global.',
        highlights: [
          'Terbentuk Jutaan Tahun & Terbatas',
          'Minyak Bumi, Batu Bara & Gas Alam',
          'Pembakaran Melepas Emisi CO₂ Tinggi',
        ],
        imageCaption: 'Ketergantungan berlebih pada fosil mendorong urgensi transisi menuju energi bersih terbarukan',
      },
      {
        heading: '2. Energi Surya, Angin & Air',
        body:
          'Tiga sumber energi bersih yang tak pernah habis selama Matahari bersinar dan Bumi berotasi:\n\n• Energi Surya (PLTS): sel fotovoltaik silikon mengubah cahaya matahari langsung menjadi listrik arus searah (DC). Cocok untuk atap rumah, sekolah, dan pulau terpencil.\n• Energi Angin (PLTB): turbin raksasa menangkap energi kinetik angin untuk memutar generator (contoh: PLTB Sidrap di Sulawesi Selatan).\n• Energi Air (PLTA & Mikrohidro): aliran air terjun atau bendungan memutar turbin secara stabil sepanjang hari.',
        highlights: [
          'PLTS: Cahaya → Listrik Tanpa Emisi',
          'PLTB: Gerak Angin → Turbin → Listrik',
          'PLTA: Aliran Sungai & Bendungan Stabil',
        ],
        imageCaption: 'Turbin angin, ladang panel surya, bendungan air, dan panas bumi bersinergi menyediakan listrik bersih',
      },
      {
        heading: '3. Panas Bumi (Geotermal) & Biomassa',
        body:
          '• Energi Panas Bumi (PLTP): memanfaatkan uap panas alami dari perut bumi di wilayah gunung berapi. Indonesia termasuk pemilik potensi panas bumi terbesar di dunia (Lampung memiliki Ulubelu!).\n• Energi Biomassa & Biogas: mengolah limbah pertanian (sekam padi, tongkol jagung, kulit singkong, pelepah sawit) atau kotoran ternak menjadi pelet bahan bakar, bioetanol, biodiesel, dan gas metana untuk memasak maupun listrik.',
        highlights: [
          'Geotermal: Uap Panas Bumi (Andalan Lampung)',
          'Biomassa: Limbah Pertanian & Ternak',
          'Ramah Lingkungan & Menggerakkan Ekonomi Desa',
        ],
        imageCaption: 'Potensi panas bumi vulkanik dan biomassa tropis menjadi kekuatan unik energi terbarukan Nusantara',
      },
      {
        heading: '4. Perbandingan & Tantangan Transisi Energi',
        body:
          'Tidak ada satu sumber energi tunggal yang tanpa tantangan:\n• Surya & Angin bersifat intermiten (bergantung cuaca/siang-malam), sehingga membutuhkan baterai penyimpan atau sistem hibrida dengan PLN/PLTA.\n• Air & Panas Bumi sangat stabil, tetapi bergantung pada kondisi geografis sungai/gunung berapi.\n\nSolusi masa depan adalah bauran energi (energy mix): memadukan berbagai energi bersih secara cerdas agar listrik tetap andal, terjangkau, dan ramah lingkungan.',
        highlights: [
          'Intermitensi Surya/Angin Diatasi dengan Baterai',
          'Geotermal & Air Berperan sebagai Beban Dasar',
          'Strategi Masa Depan: Bauran Energi Bersih',
        ],
        imageCaption: 'Kombinasi berbagai sumber terbarukan menjamin pasokan listrik stabil dan berkelanjutan',
      },
    ],
    artCards: [
      {
        badge: 'Terbatas',
        title: 'Energi Fosil',
        detail: 'Minyak bumi, batu bara, dan gas alam — cepat dipakai, lambat terbentuk, tinggi emisi CO₂.',
      },
      {
        badge: 'Bersih',
        title: 'Surya, Angin & Air',
        detail: 'Energi terbarukan bebas emisi karbon yang melimpah di seluruh wilayah tropis Indonesia.',
      },
      {
        badge: 'Nusantara',
        title: 'Geotermal & Biomassa',
        detail: 'Memanfaatkan panas perut bumi vulkanik serta limbah pertanian dan peternakan lokal.',
      },
    ],
    keyConcepts: [
      { term: 'Energi Terbarukan', definition: 'Sumber energi yang dapat pulih kembali secara alami dalam waktu singkat.' },
      { term: 'Energi Fosil', definition: 'Bahan bakar tak terbarukan dari pelapukan organisme purba selama jutaan tahun.' },
      { term: 'Sel Fotovoltaik', definition: 'Komponen panel surya yang mengubah radiasi cahaya matahari menjadi arus listrik.' },
      { term: 'Geotermal', definition: 'Energi termal alami yang tersimpan di dalam kerak bumi, terutama area vulkanik.' },
      { term: 'Biomassa', definition: 'Bahan organik asal tumbuhan atau limbah hewan yang diolah menjadi sumber energi.' },
      { term: 'Bauran Energi', definition: 'Kombinasi proporsional berbagai sumber energi untuk menjaga keandalan pasokan listrik.' },
    ],
    workedExample:
      'Contoh Hitung Sederhana — Panel Surya Sekolah:\nSebuah panel surya berdaya puncak 400 Watt mendapat sinar matahari efektif 5 jam/hari.\n• Energi harian = 400 W × 5 jam = 2.000 Wh = 2 kWh/hari.\nJika sekolah memasang 10 panel serupa, energi listrik bersih yang dihasilkan = 20 kWh/hari—cukup untuk menyalakan puluhan lampu LED kelas dan kipas angin!',
    reflectionQuestions: [
      'Mengapa energi matahari disebut sebagai sumber energi terbarukan yang hampir tak terbatas?',
      'Apa keunggulan dan tantangan utama pembangkit listrik tenaga surya dibanding PLTU batu bara?',
      'Sumber energi terbarukan apa yang paling melimpah di wilayah Provinsi Lampung dan sekitarmu?',
    ],
    practiceTask:
      'Buat poster infografis mini (di kertas atau digital) yang membandingkan 2 sumber energi fosil dan 3 sumber energi terbarukan Indonesia lengkap dengan cara kerja singkat, kelebihan, dan satu tantangan penerapannya.',
  },

  // =========================================================================
  // BAB 7 — Pemanasan Global dan Efek Rumah Kaca
  // =========================================================================
  {
    id: 'ba-fisika-x-genap-bab7',
    subjectName: 'Fisika',
    chapterNumber: 7,
    chapterLabel: 'Bab 7 · Fisika Kelas X (Genap)',
    title: 'Pemanasan Global dan Efek Rumah Kaca',
    bookField: 'Bab 7',
    bookGrade: 'X',
    bookTheme: 'Bab 7 · Mekanisme Efek Rumah Kaca, Gas Emisi & Perubahan Iklim',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mempelajari mekanisme fisis efek rumah kaca, jenis gas rumah kaca, penyebab naiknya emisi karbon, serta dampak nyatanya terhadap perubahan iklim global.',
    coverKey: 'fisika_x_genap_bab7',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas X',
    learningObjectives: [
      'Menjelaskan mekanisme fisis efek rumah kaca alami melalui penyerapan dan pemantulan radiasi inframerah.',
      'Mengidentifikasi gas-gas rumah kaca utama (CO₂, CH₄, N₂O, uap air, dan CFC).',
      'Menganalisis aktivitas manusia penyebab peningkatan emisi karbon dan efek rumah kaca berlebih.',
      'Menjelaskan dampak pemanasan global serta langkah mitigasi dan adaptasi iklim.',
    ],
    summary:
      'Efek rumah kaca sebenarnya adalah "selimut hangat" alami yang menjaga suhu Bumi nyaman sekitar 15 °C sehingga kehidupan bisa tumbuh! Masalah muncul ketika aktivitas manusia menebalkan selimut itu secara drastis hingga planet kita mengalami demam global.',
    sections: [
      {
        heading: '1. Mekanisme Fisis Efek Rumah Kaca',
        body:
          'Energi Matahari mencapai Bumi sebagai radiasi gelombang pendek (cahaya tampak & UV) yang menembus atmosfer dan menghangatkan permukaan Bumi.\n\nPermukaan Bumi yang hangat lalu memancarkan kembali energi tersebut ke angkasa dalam bentuk radiasi inframerah (gelombang panjang). Gas-gas rumah kaca di atmosfer menyerap dan memantulkan kembali sebagian radiasi inframerah ini ke Bumi—menghasilkan kehangatan stabil.\n\nBila kadar gas rumah kaca terlalu tinggi, terlalu banyak panas terperangkap di atmosfer dan suhu rata-rata Bumi terus meningkat (pemanasan global).',
        highlights: [
          'Cahaya Matahari Masuk → Radiasi Gelombang Pendek',
          'Bumi Memancarkan Inframerah (Gelombang Panjang)',
          'Gas Rumah Kaca Memerangkap Panas Berlebih',
        ],
        imageCaption: 'Atmosfer bertindak bagaikan kubah kaca transparan yang menahan sebagian radiasi inframerah Bumi',
      },
      {
        heading: '2. Gas-Gas Rumah Kaca Utama',
        body:
          'Beberapa gas penyusun efek rumah kaca:\n\n• Karbon Dioksida (CO₂): penyumbang terbesar dari pembakaran fosil, listrik PLTU, transportasi, dan deforestasi.\n• Metana (CH₄): daya perangkap panas jauh lebih kuat dari CO₂, berasal dari peternakan, sawah tergenang, dan timbunan sampah organik.\n• Dinitrogen Oksida (N₂O): berasal dari penggunaan pupuk kimia berlebih.\n• Uap Air (H₂O) & Gas Fluorinasi (CFC/HFC): dari pendingin AC/kulkas yang bocor (juga berisiko merusak ozon bila mengandung CFC).',
        highlights: [
          'CO₂: Emisi Fosil & Pembabatan Hutan',
          'CH₄ (Metana): Sampah Organik & Peternakan',
          'N₂O & CFC/HFC: Pupuk & Pendingin',
        ],
        imageCaption: 'Beragam gas rumah kaca bekerja sama membentuk lapisan penahan panas yang kian menebal',
      },
      {
        heading: '3. Aktivitas Manusia & Dampak Perubahan Iklim',
        body:
          'Sejak Revolusi Industri, lonjakan emisi karbon menyebabkan kenaikan suhu global yang memicu:\n\n• Mencairnya es kutub dan gletser pegunungan sehingga permukaan air laut naik.\n• Cuaca ekstrem kian sering: gelombang panas, kekeringan panjang, banjir bandang, dan badai kuat.\n• Pergeseran musim tanam yang mengancam produksi pangan petani.\n• Pemutihan terumbu karang akibat kenaikan suhu dan keasaman air laut.',
        highlights: [
          'Es Kutub Mencair → Air Laut Naik',
          'Cuaca Ekstrem & Musim Tanam Bergeser',
          'Terancamnya Ekosistem Laut & Pangan',
        ],
        imageCaption: 'Keseimbangan antara hutan hijau, lautan, dan tudung es kutub rentan terganggu oleh naiknya suhu',
      },
      {
        heading: '4. Mitigasi & Peran Nyata Pelajar',
        body:
          'Dua strategi utama menghadapi krisis iklim:\n• Mitigasi (mencegah/mengurangi emisi): hemat listrik, memakai kendaraan umum/sepeda, menanam pohon penyerap CO₂, memilah sampah organik menjadi kompos, dan mendukung energi terbarukan.\n• Adaptasi (menyesuaikan diri): sistem irigasi hemat air, pelestarian mangrove di pesisir, dan rancangan bangunan berventilasi alami yang sejuk tanpa AC berlebih.',
        highlights: [
          'Mitigasi: Kurangi Emisi & Tanam Pohon',
          'Adaptasi: Siap Hadapi Perubahan Iklim',
          'Gaya Hidup Hijau Dimulai dari Sekolah',
        ],
        imageCaption: 'Langkah kecil kolektif siswa seperti hemat energi dan penanaman pohon berdampak nyata bagi iklim',
      },
    ],
    artCards: [
      {
        badge: 'Fisika',
        title: 'Efek Rumah Kaca',
        detail: 'Alami menjaga Bumi tetap hangat; berlebihan akibat penumpukan CO₂ menyebabkan pemanasan global.',
      },
      {
        badge: 'Penyebab',
        title: 'Emisi Gas Karbon',
        detail: 'Berasal dari pembakaran fosil, transportasi, sampah metana, dan berkurangnya tutupan hutan.',
      },
      {
        badge: 'Solusi',
        title: 'Mitigasi & Adaptasi',
        detail: 'Transisi energi bersih, penghematan listrik, kompos organik, dan penghijauan lingkungan.',
      },
    ],
    keyConcepts: [
      { term: 'Efek Rumah Kaca', definition: 'Proses terperangkapnya radiasi inframerah di atmosfer oleh gas-gas rumah kaca.' },
      { term: 'Radiasi Inframerah', definition: 'Gelombang elektromagnetik panas berpanjang gelombang panjang yang dipancarkan Bumi.' },
      { term: 'Gas Rumah Kaca', definition: 'Gas atmosfer (CO₂, CH₄, N₂O, H₂O) yang menyerap dan memantulkan kembali energi panas.' },
      { term: 'Pemanasan Global', definition: 'Peningkatan suhu rata-rata atmosfer, daratan, dan lautan Bumi dalam jangka panjang.' },
      { term: 'Mitigasi Iklim', definition: 'Upaya menekan sumber emisi gas rumah kaca sekaligus memperbesar serapan karbon.' },
      { term: 'Jejak Karbon', definition: 'Total emisi gas rumah kaca yang dihasilkan secara langsung atau tidak langsung oleh suatu aktivitas.' },
    ],
    workedExample:
      'Contoh Analisis Jejak Listrik Rumah Tangga:\nSatu lampu pijar 60 W menyala 5 jam/hari mengonsumsi 0,3 kWh/hari (109,5 kWh/tahun).\nMenggantinya dengan lampu LED 9 W menghemat 85% energi (hanya 16,4 kWh/tahun).\nJika rata-rata emisi PLTU ≈ 0,85 kg CO₂/kWh, mengganti SATU lampu saja sudah mencegah ~79 kg emisi CO₂ per tahun!',
    reflectionQuestions: [
      'Apakah efek rumah kaca seluruhnya buruk bagi Bumi? Jelaskan perbedaannya antara alami dan berlebihan!',
      'Mengapa menebang hutan secara liar sekaligus meningkatkan emisi CO₂ secara ganda?',
      'Sebutkan 3 tindakan nyata yang dapat kamu mulai minggu ini di kelas untuk menekan jejak karbon!',
    ],
    practiceTask:
      'Hitung "Audit Energi Kelas": catat berapa jam lampu, kipas angin, dan proyektor menyala saat tidak diperlukan selama 1 hari. Usulkan 3 aturan hemat energi sederhana kelas yang bisa diterapkan bersama teman dan wali kelas.',
  },

  // =========================================================================
  // BAB 8 — Pemanfaatan Energi Lokal dan Solusi Lingkungan
  // =========================================================================
  {
    id: 'ba-fisika-x-genap-bab8',
    subjectName: 'Fisika',
    chapterNumber: 8,
    chapterLabel: 'Bab 8 · Fisika Kelas X (Genap)',
    title: 'Pemanfaatan Energi Lokal dan Solusi Lingkungan',
    bookField: 'Bab 8',
    bookGrade: 'X',
    bookTheme: 'Bab 8 · Dampak Eksplorasi, Energi Daerah & Rancangan Solusi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Menganalisis dampak eksplorasi energi terhadap lingkungan serta merancang solusi pemanfaatan potensi energi terbarukan yang ada di daerah sekitar kita.',
    coverKey: 'fisika_x_genap_bab8',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Fisika Kelas X',
    learningObjectives: [
      'Menganalisis dampak eksplorasi dan penggunaan energi terhadap tanah, air, udara, dan keanekaragaman hayati.',
      'Memetakan potensi energi terbarukan lokal di lingkungan sekitar (Way Kanan, Lampung, dan Indonesia).',
      'Merancang purwarupa atau gagasan solusi pemanfaatan energi lokal ramah lingkungan berbasis kerja ilmiah.',
      'Menerapkan prinsip keberlanjutan (ramah lingkungan, ekonomis, dan mudah dirawat masyarakat).',
    ],
    summary:
      'Solusi energi masa depan tidak selalu harus berupa mega-proyek bernilai triliunan! Dari kincir air mikrohidro di aliran sungai desa, biogas limbah ternak, briket kulit singkong, hingga lampu tenaga surya di kebun sekolah—inovasi besar selalu lahir dari kepedulian terhadap potensi lokal di sekitar kita.',
    sections: [
      {
        heading: '1. Dampak Eksplorasi Energi terhadap Lingkungan',
        body:
          'Setiap bentuk eksplorasi energi membawa dampak lingkungan yang perlu dikelola:\n\n• Tambang batu bara & minyak: perubahan bentang alam, erosi, limbah asam tambang, serta risiko tumpahan minyak di laut.\n• Pembakaran fosil: polusi partikulat (PM2.5) dan gas asam penyebab hujan asam.\n• Energi terbarukan pun tetap perlu kajian cermat: bendungan besar mengubah aliran sungai & ekosistem; panel surya bekas dan baterai membutuhkan daur ulang limbah elektronik yang aman.',
        highlights: [
          'Tambang Fosil: Lahan, Air & Polusi Udara',
          'Kajian AMDAL Wajib untuk Semua Pembangkit',
          'Daur Ulang Panel & Baterai Bekas',
        ],
        imageCaption: 'Pengembangan energi bersih tetap memerlukan tata kelola yang menjaga kelestarian alam sekitar',
      },
      {
        heading: '2. Memetakan Potensi Energi Lokal Sekitar Kita',
        body:
          'Di daerah agraris tropis seperti Way Kanan dan Provinsi Lampung, kekayaan energi lokal teramat beragam:\n\n• Energi Surya: paparan sinar matahari stabil sepanjang tahun cocok untuk lampu jalan surya dan pengering hasil panen (solar dryer) kopi, jagung, atau singkong.\n• Mikrohidro (PLTMH): sungai atau saluran irigasi berarus deras dapat memutar kincir air skala kecil untuk menerangi fasilitas desa.\n• Biomassa & Biogas: limbah singkong, sekam padi, tongkol jagung, kulit kopi, dan kotoran sapi sangat potensial diolah menjadi briket arang bersih atau gas memasak.',
        highlights: [
          'Pengering Surya untuk Hasil Panen Petani',
          'Mikrohidro Sungai & Saluran Irigasi',
          'Briket & Biogas dari Limbah Pertanian',
        ],
        imageCaption: 'Integrasi panel surya atap, biogas kubah, dan kincir mikrohidro menghidupkan desa mandiri energi',
      },
      {
        heading: '3. Langkah Merancang Solusi Energi Lokal',
        body:
          'Pelajar dapat merancang proyek energi tepat guna melalui 5 tahap rekayasa ilmiah:\n\n1) Identifikasi Masalah: misalnya tingginya biaya gas, gelapnya sudut jalan desa, atau limbah kulit singkong menumpuk.\n2) Pemetaan Potensi: data arah/arus air, intensitas cahaya, atau jumlah limbah organik harian.\n3) Desain Konsep: gambar sketsa, hitung estimasi energi dan bahan daur ulang yang terjangkau.\n4) Uji Coba Mini: buat model skala kecil dan ukur hasilnya (suhu, tegangan, atau lama nyala).\n5) Evaluasi & Perbaikan: sempurnakan desain agar aman dan mudah dirawat warga.',
        highlights: [
          '5 Tahap: Masalah → Potensi → Desain → Uji → Evaluasi',
          'Utamakan Bahan Lokal & Terjangkau',
          'Libatkan Warga untuk Perawatan Berkelanjutan',
        ],
        imageCaption: 'Proyek fisika sederhana berawal dari mengamati masalah nyata lalu mengujinya secara ilmiah',
      },
      {
        heading: '4. Visi Sekolah & Desa Mandiri Energi',
        body:
          'Pendidikan fisika yang bermakna melahirkan aksi nyata bagi masyarakat. Bayangkan sekolah dengan pencahayaan alami optimal, kebun hijau penyerap karbon, komposter biogas kecil untuk kantin, serta papan informasi hemat listrik yang dipelopori siswa.\n\nDengan memadukan ilmu fisika, kepedulian lingkungan, dan kearifan lokal, generasi muda Indonesia siap menjadi penggerak transisi energi bersih menuju masa depan lestari.',
        highlights: [
          'Sekolah Jadi Laboratorium Energi Bersih',
          'Kombinasi Ilmu Fisika & Kearifan Lokal',
          'Pelajar sebagai Pelopor Masa Depan Lestari',
        ],
        imageCaption: 'Sinergi teknologi bersih dan gaya hidup hijau menciptakan lingkungan desa yang sehat dan mandiri',
      },
    ],
    artCards: [
      {
        badge: 'Analisis',
        title: 'Dampak Lingkungan',
        detail: 'Menimbang risiko ekologis eksplorasi energi fosil sekaligus mengelola limbah teknologi bersih.',
      },
      {
        badge: 'Lokal',
        title: 'Potensi Daerah',
        detail: 'Surya pengering panen, kincir air mikrohidro, briket limbah singkong, dan biogas peternakan.',
      },
      {
        badge: 'Aksi',
        title: 'Desain Tepat Guna',
        detail: 'Merancang solusi hemat biaya, mudah dibuat, dan berkelanjutan berbasis pengamatan ilmiah.',
      },
    ],
    keyConcepts: [
      { term: 'Energi Lokal', definition: 'Potensi sumber energi alami atau limbah organik yang melimpah langsung di wilayah setempat.' },
      { term: 'Mikrohidro (PLTMH)', definition: 'Pembangkit listrik tenaga air skala kecil yang memanfaatkan arus sungai atau saluran irigasi.' },
      { term: 'Biogas', definition: 'Gas metana ramah lingkungan hasil fermentasi limbah organik/kotoran ternak di ruang kedap udara.' },
      { term: 'Briket Biomassa', definition: 'Bahan bakar padat hasil pemadatan limbah pertanian (sekam, tempurung, batang singkong).' },
      { term: 'Solar Dryer', definition: 'Alat pengering hasil panen tertutup yang memanfaatkan panas radiasi matahari secara higienis.' },
      { term: 'Keberlanjutan', definition: 'Pemanfaatan sumber daya masa kini tanpa mengorbankan hak dan lingkungan generasi mendatang.' },
    ],
    workedExample:
      'Contoh Rancangan Mini — Pengering Surya (Solar Dryer) Keripik Singkong:\nMasalah: saat mendung/hujan, penjemuran terbuka lambat dan kotor terkena debu.\nSolusi Fisika: kotak kayu berlapiskan seng dicat hitam di bagian dalam (menyerap radiasi termal maksimal), ditutup plastik bening/kaca (menciptakan efek rumah kaca mini!), dan diberi lubang ventilasi bawah-atas agar arus konveksi membawa keluar uap air.\nHasil: suhu pengeringan lebih stabil, bersih, dan waktu kering berkurang hingga ~30–40%.',
    reflectionQuestions: [
      'Limbah pertanian atau peternakan apa di sekitarmu yang selama ini terbuang padahal bisa menjadi energi?',
      'Mengapa alat energi tepat guna perlu dirancang agar mudah dirawat oleh masyarakat lokal?',
      'Apa perbedaan antara proyek energi besar terpusat dan solusi energi lokal skala kecil yang saling melengkapi?',
    ],
    practiceTask:
      'Rancang satu proposal singkat (1 halaman) proyek pemanfaatan energi terbarukan lokal di lingkungan rumah atau sekolahmu (misalnya pengering surya mini, kincir air saluran irigasi, atau briket biomassa). Sertakan judul, masalah yang dipecahkan, sketsa sederhana, alat/bahan, dan manfaat lingkungannya.',
  },
];
