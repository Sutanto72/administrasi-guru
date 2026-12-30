import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Ekonomi Kelas X Semester Ganjil
 * Mata Pelajaran: Ekonomi
 * Kelas X · Fase E · Semester Ganjil · SMAN 2 Buay Bahuga
 *
 * 1 Buku = 1 BAB:
 * - Bab 1: Konsep Dasar Ilmu Ekonomi (Kelangkaan, Skala Prioritas & Biaya Peluang)
 * - Bab 2: Masalah Ekonomi dan Sistem Ekonomi (What/How/For Whom & Sistem Ekonomi Pancasila)
 * - Bab 3: Kegiatan Ekonomi dan Pelaku Ekonomi (Produksi/Distribusi/Konsumsi & Circular Flow 4 Sektor)
 * - Bab 4: Permintaan, Penawaran, dan Keseimbangan Pasar (Hukum D/S & Simulasi Kurva Ekuilibrium)
 */
export const EKONOMI_KELAS_X_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Konsep Dasar Ilmu Ekonomi
  // =========================================================================
  {
    id: 'ba-ekonomi-x-ganjil-bab1',
    subjectName: 'Ekonomi',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Buku Bergambar X (Ganjil)',
    title: 'Konsep Dasar Ilmu Ekonomi: Kelangkaan, Pilihan & Biaya Peluang',
    bookField: 'Bab 1',
    bookGrade: 'X',
    bookTheme: 'Konsep Dasar Ilmu Ekonomi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Memahami pengertian & manfaat ilmu ekonomi, kelangkaan, kebutuhan vs keinginan, skala prioritas, serta biaya peluang dalam kehidupan sehari-hari.',
    coverKey: 'ekonomi_x_ganjil_bab1',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian ilmu ekonomi serta manfaatnya dalam pengambilan keputusan rasional dan literasi keuangan.',
      'Mengidentifikasi penyebab kelangkaan (scarcity), membedakan kebutuhan vs keinginan, serta jenis barang pemuas kebutuhan.',
      'Menyusun skala prioritas pribadi untuk menyiasati keterbatasan uang saku atau sumber daya.',
      'Menghitung dan menganalisis biaya peluang (opportunity cost) dari setiap pilihan ekonomi.',
    ],
    summary:
      'Setiap hari sebenarnya kamu sudah "berpikir seperti ekonom"! Saat uang saku terbatas dan kamu harus memilih antara membeli buku latihan, menabung di celengan, atau jajan sepatu baru, di situlah ilmu ekonomi bekerja. Buku Bab 1 ini membantumu memahami mengapa kelangkaan terjadi, cara menyusun skala prioritas yang cerdas, dan cara menghitung biaya peluang di balik setiap keputusan pentingmu.',
    sections: [
      {
        heading: '1. Pengertian dan Manfaat Ilmu Ekonomi',
        body:
          'Ilmu ekonomi adalah ilmu yang mempelajari perilaku manusia dalam memilih dan memanfaatkan sumber daya yang terbatas untuk memenuhi kebutuhan yang tidak terbatas demi mencapai kemakmuran.\n\nMengapa penting mempelajarinya sejak SMA?\n• Membantu menentukan pilihan secara rasional—bukan asal ikut tren.\n• Mengasah literasi keuangan agar kamu mampu mengatur uang saku, tabungan, dan rencana masa depan.\n• Membantu memahami bagaimana masalah ekonomi seperti kenaikan harga, lapangan kerja, dan perdagangan bekerja di masyarakat.',
        highlights: [
          'Sumber Daya Terbatas vs Kebutuhan Tak Terbatas',
          'Pilihan Rasional untuk Mencapai Kemakmuran',
          'Literasi Keuangan & Pengelolaan Uang Pribadi',
        ],
        imageCaption: 'Menimbang pilihan secara rasional dan bijak sejak bangku sekolah',
      },
      {
        heading: '2. Kelangkaan (Scarcity) sebagai Inti Masalah Ekonomi',
        body:
          'Kelangkaan terjadi ketika sumber daya yang tersedia tidak cukup untuk memenuhi seluruh kebutuhan manusia yang terus berkembang.\n\nPenyebab utama kelangkaan:\n• Keterbatasan sumber daya alam (lahan subur, air bersih, bahan tambang).\n• Keterbatasan tenaga kerja terampil, modal uang/alat, serta kemampuan kewirausahaan.\n\nAgar tidak terjebak boros, kenali dua pembedaan penting:\n• Kebutuhan (Needs) vs Keinginan (Wants): Kebutuhan wajib dipenuhi agar hidup layak (makan pokok, pakaian, tempat tinggal, pendidikan); keinginan adalah hasrat tambahan yang tidak wajib.\n• Tingkatan Kebutuhan: Primer (pokok/utama), Sekunder (pelengkap setelah primer terpenuhi, seperti sepeda/lemari), dan Tersier (barang mewah).\n• Alat Pemuas Kebutuhan: Barang ekonomi (terbatas & butuh pengorbanan/harga untuk memperolehnya) vs Barang bebas (melimpah di alam tanpa pengorbanan, seperti sinar matahari dan udara segar).',
        highlights: [
          'Kebutuhan (Wajib) vs Keinginan (Tambahan)',
          'Primer · Sekunder · Tersier',
          'Barang Ekonomi (Terbatas) vs Barang Bebas (Melimpah)',
        ],
        imageCaption: 'Memahami inti masalah kelangkaan dan ragam alat pemuas kebutuhan',
      },
      {
        heading: '3. Skala Prioritas dan Biaya Peluang (Opportunity Cost)',
        body:
          'Karena tidak semua hal bisa dimiliki sekaligus, manusia memakai dua alat bantu utama:\n• Skala Prioritas: Daftar urutan kebutuhan yang disusun dari yang paling penting dan mendesak hingga yang bisa ditunda—sangat efektif saat dana terbatas.\n• Biaya Peluang (Opportunity Cost): Nilai dari pilihan terbaik yang dikorbankan karena seseorang memutuskan mengambil pilihan lain. Perlu diingat: biaya peluang BUKAN semua pilihan yang ditolak, melainkan SATU alternatif terbaik yang hilang!',
        highlights: [
          'Skala Prioritas: Urutkan Mendesak → Tunda',
          'Biaya Peluang = 1 Pilihan Terbaik yang Dikorbankan',
          'Ukur dengan Nilai Uang Maupun Kesempatan',
        ],
        imageCaption: 'Setiap pilihan selalu membawa konsekuensi biaya peluang',
      },
    ],
    artCards: [
      {
        badge: 'Prioritas 1',
        title: 'Primer (Mendesak)',
        detail: 'Makanan sehat, buku sekolah, ongkos transportasi, dan tabungan darurat harus didahulukan.',
      },
      {
        badge: 'Prioritas 2',
        title: 'Sekunder (Pelengkap)',
        detail: 'Sepatu olahraga tambahan, aksesori belajar, atau paket hiburan ringan dipenuhi setelah primer aman.',
      },
      {
        badge: 'Prioritas 3',
        title: 'Tersier (Tunda)',
        detail: 'Barang mewah atau tren sesaat sebaiknya ditunda sampai kondisi keuangan benar-benar mencukupi.',
      },
    ],
    keyConcepts: [
      { term: 'Kelangkaan (Scarcity)', definition: 'Kondisi keterbatasan sumber daya dibandingkan kebutuhan manusia yang tidak terbatas.' },
      { term: 'Needs vs Wants', definition: 'Needs adalah kebutuhan pokok bertahan hidup layak; wants adalah keinginan tambahan.' },
      { term: 'Barang Ekonomi', definition: 'Barang yang jumlahnya terbatas sehingga butuh pengorbanan uang atau usaha untuk memperolehnya.' },
      { term: 'Barang Bebas', definition: 'Barang yang tersedia melimpah di alam tanpa pengorbanan biaya, seperti udara dan sinar matahari.' },
      { term: 'Skala Prioritas', definition: 'Susunan urutan pemenuhan kebutuhan dari yang paling penting/mendesak menuju yang bisa ditunda.' },
      { term: 'Biaya Peluang (Opportunity Cost)', definition: 'Nilai dari satu alternatif terbaik yang dikorbankan akibat memilih pilihan lain.' },
    ],
    workedExample:
      'Contoh Kasus Biaya Peluang Lulusan SMA:\n• Pilihan A: Bekerja sebagai staf toko dengan gaji Rp3.000.000/bulan.\n• Pilihan B: Bekerja sebagai kurir lokal dengan gaji Rp2.400.000/bulan.\n• Pilihan C: Melanjutkan kuliah di perguruan tinggi.\n\nJika kamu memutuskan MELANJUTKAN KULIAH (Pilihan C), maka biaya peluangmu per bulan bukanlah gabungan Rp5.400.000, melainkan alternatif terbaik yang dikorbankan—yaitu kesempatan memperoleh gaji Rp3.000.000/bulan (Pilihan A). Sebaliknya, jika kamu memilih bekerja bergaji Rp3.000.000, maka biaya peluangmu adalah kesempatan menempuh pendidikan tinggi!',
    reflectionQuestions: [
      'Sebutkan 2 contoh barang ekonomi dan 2 contoh barang bebas yang kamu temui setiap pagi!',
      'Mengapa keinginan (wants) sering kali tidak terbatas dan bisa memicu masalah keuangan bila tidak dikendalikan?',
      'Jika kamu memilih menabung Rp150.000 daripada membeli tiket konser Rp150.000 atau jaket Rp120.000, apa biaya peluangmu?',
    ],
    practiceTask:
      'Buat tabel Skala Prioritas uang sakumu selama 1 minggu ke depan! Pisahkan kolom Kebutuhan (Primer/Sekunder) dan Keinginan, lalu tuliskan 1 pilihan yang kamu tunda beserta biaya peluangnya.',
  },

  // =========================================================================
  // BAB 2 — Masalah Ekonomi dan Sistem Ekonomi
  // =========================================================================
  {
    id: 'ba-ekonomi-x-ganjil-bab2',
    subjectName: 'Ekonomi',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Buku Bergambar X (Ganjil)',
    title: 'Masalah Ekonomi Modern & Ragam Sistem Ekonomi Dunia',
    bookField: 'Bab 2',
    bookGrade: 'X',
    bookTheme: 'Masalah & Sistem Ekonomi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Menjawab tiga masalah pokok ekonomi modern (What, How, For Whom) serta mengenal sistem tradisional, komando, pasar, campuran, dan Ekonomi Pancasila.',
    coverKey: 'ekonomi_x_ganjil_bab2',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas X',
    learningObjectives: [
      'Menjelaskan tiga masalah pokok ekonomi modern: What, How, dan For Whom.',
      'Membandingkan ciri, kelebihan, dan kelemahan sistem ekonomi tradisional, komando, pasar, dan campuran.',
      'Menjelaskan landasan serta nilai khas Sistem Perekonomian Indonesia (Demokrasi Ekonomi / Ekonomi Pancasila Pasal 33 UUD 1945).',
    ],
    summary:
      'Setiap negara—dari desa adat kecil sampai negara industri raksasa—harus menjawab pertanyaan yang sama: barang apa yang harus dibuat, bagaimana membuatnya dengan hemat, dan siapa yang akan menikmatinya? Jawaban setiap negara berbeda-beda tergantung sistem ekonomi yang dianut. Di Bab 2 ini kita menjelajahi empat dunia sistem ekonomi dunia sekaligus mengenal keunikan Ekonomi Pancasila Indonesia yang berasaskan kekeluargaan!',
    sections: [
      {
        heading: '1. Tiga Masalah Pokok Ekonomi Modern',
        body:
          'Setiap masyarakat menghadapi tiga pertanyaan mendasar dalam mengolah sumber daya yang langka:\n• Apa yang akan diproduksi (What): Menentukan jenis dan jumlah barang/jasa paling dibutuhkan masyarakat (misalnya lebih banyak beras, panel surya, atau fasilitas sekolah?).\n• Bagaimana cara memproduksi (How): Memilih metode, teknologi, dan kombinasi faktor produksi yang paling efisien (padat karya melibatkan banyak pekerja atau padat modal memakai mesin modern?).\n• Untuk siapa barang diproduksi (For Whom): Menentukan siapa saja lapisan masyarakat yang akan menikmati hasil produksi agar distribusi tetap adil dan tepat sasaran.',
        highlights: [
          'What: Jenis & Jumlah Barang yang Dibutuhkan',
          'How: Metode, Teknologi & Efisiensi Produksi',
          'For Whom: Sasaran Konsumen & Keadilan Distribusi',
        ],
        imageCaption: 'Tiga pertanyaan dasar penentu arah kegiatan ekonomi suatu bangsa',
      },
      {
        heading: '2. Empat Macam Sistem Ekonomi Dunia',
        body:
          'Perbedaan cara pemerintah dan swasta mengatur produksi–distribusi melahirkan beberapa sistem utama:\n• Sistem Ekonomi Tradisional: Bergantung pada kebiasaan turun-temurun, alam, dan teknologi sederhana dengan tujuan utama memenuhi kebutuhan sendiri (contoh: barter hasil kebun di komunitas adat).\n• Sistem Ekonomi Komando (Terpusat): Seluruh kebijakan ekonomi, kepemilikan sumber daya, penetapan harga, dan distribusi diatur penuh oleh pemerintah pusat.\n• Sistem Ekonomi Pasar (Liberal): Individu dan swasta bebas memiliki faktor produksi serta menentukan harga lewat mekanisme permintaan dan penawaran tanpa campur tangan penuh pemerintah.\n• Sistem Ekonomi Campuran: Gabungan sehat peran swasta dan pemerintah; swasta bebas berusaha dan berinovasi, sementara pemerintah mengawasi aturan persaingan serta mengelola sektor vital demi rakyat.',
        highlights: [
          'Tradisional: Adat, Alam & Teknologi Sederhana',
          'Komando: Kendali Penuh Pemerintah Pusat',
          'Pasar (Liberal): Swasta Bebas & Mekanisme Harga',
          'Campuran: Sinergi Swasta & Pengawasan Pemerintah',
        ],
        imageCaption: 'Perbandingan peran masyarakat, swasta, dan pemerintah dalam sistem ekonomi',
      },
      {
        heading: '3. Sistem Perekonomian Indonesia (Ekonomi Pancasila)',
        body:
          'Indonesia tidak condong ekstrem ke komando maupun pasar bebas murni! Negara kita menganut Demokrasi Ekonomi (Ekonomi Pancasila) yang berlandaskan Pasal 33 UUD 1945 dengan asas kekeluargaan:\n• Ayat (1): Perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan (koperasi menjadi soko guru).\n• Ayat (2): Cabang-cabang produksi penting bagi negara dan menguasai hajat hidup orang banyak dikuasai negara (seperti listrik, air bersih, dan perkeretaapian melalui BUMN).\n• Ayat (3): Bumi, air, dan kekayaan alam yang terkandung di dalamnya dikuasai negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat.',
        highlights: [
          'Landasan Konstitusi: Pasal 33 UUD 1945',
          'Asas Kekeluargaan & Peran Penting Koperasi',
          'BUMN Mengelola Sektor Vital Hajat Hidup Rakyat',
        ],
        imageCaption: 'Keseimbangan antara pasar rakyat, koperasi, swasta, dan layanan publik negara',
      },
    ],
    artCards: [
      {
        badge: 'Tradisional',
        title: 'Berbasis Adat',
        detail: 'Sangat erat dengan alam dan gotong royong, namun pertumbuhan serta inovasi teknologi relatif lambat.',
      },
      {
        badge: 'Komando vs Pasar',
        title: 'Dua Kutub Sistem',
        detail: 'Komando mengutamakan pemerataan terpusat; Pasar mendorong efisiensi & inovasi swasta namun rawan kesenjangan.',
      },
      {
        badge: 'Indonesia',
        title: 'Ekonomi Pancasila',
        detail: 'Memadukan kreativitas swasta, semangat koperasi, serta peran negara pada sektor vital (Pasal 33 UUD 1945).',
      },
    ],
    keyConcepts: [
      { term: 'What, How, For Whom', definition: 'Tiga masalah pokok ekonomi modern terkait jenis produk, teknik produksi, dan sasaran konsumen.' },
      { term: 'Padat Karya vs Padat Modal', definition: 'Padat karya lebih banyak menyerap tenaga kerja manusia; padat modal lebih mengandalkan mesin dan teknologi.' },
      { term: 'Sistem Komando', definition: 'Sistem terpusat di mana pemerintah menentukan produksi, distribusi, dan harga barang.' },
      { term: 'Sistem Pasar (Liberal)', definition: 'Sistem ekonomi yang menyerahkan kepemilikan usaha dan harga pada mekanisme permintaan–penawaran swasta.' },
      { term: 'Sistem Campuran', definition: 'Kolaborasi kebebasan berusaha swasta dengan regulasi serta perlindungan publik dari pemerintah.' },
      { term: 'Demokrasi Ekonomi (Pancasila)', definition: 'Sistem ekonomi Indonesia berlandaskan Pasal 33 UUD 1945 yang mengutamakan asas kekeluargaan dan keadilan sosial.' },
    ],
    workedExample:
      'Contoh Penerapan di Indonesia — Produksi Seragam & Panel Surya Sekolah:\n• What: Menentukan produksi 500 seragam sekolah dan 10 panel surya atap.\n• How: Seragam dikerjakan koperasi penjahit lokal (padat karya) agar warga sekitar mendapat pekerjaan; panel surya dirakit dengan mesin presisi industri (padat modal) agar mutunya standar.\n• For Whom: Ditujukan bagi siswa dan sekolah yang membutuhkan fasilitas hemat energi, dengan subsidi pemerintah bila perlu—cerminan nyata Ekonomi Pancasila!',
    reflectionQuestions: [
      'Mengapa pertanyaan "How" (Bagaimana memproduksi) sangat memengaruhi efisiensi biaya dan penyerapan tenaga kerja?',
      'Sebutkan 1 kelebihan dan 1 kekurangan sistem ekonomi pasar (liberal) dibanding sistem ekonomi komando!',
      'Berikan contoh nyata penerapan Pasal 33 ayat (2) UUD 1945 yang kamu nikmati di rumah setiap hari!',
    ],
    practiceTask:
      'Amati 1 usaha lokal di sekitarmu (misal warung makan, koperasi sekolah, atau bengkel). Jawab tiga pertanyaan pokok ekonomi modern (What, How, For Whom) pada usaha tersebut, lalu jelaskan apakah usaha itu mencerminkan semangat Ekonomi Pancasila!',
  },

  // =========================================================================
  // BAB 3 — Kegiatan Ekonomi dan Pelaku Ekonomi
  // =========================================================================
  {
    id: 'ba-ekonomi-x-ganjil-bab3',
    subjectName: 'Ekonomi',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Buku Bergambar X (Ganjil)',
    title: 'Kegiatan Ekonomi & Interaksi Pelaku Ekonomi (Circular Flow)',
    bookField: 'Bab 3',
    bookGrade: 'X',
    bookTheme: 'Kegiatan & Pelaku Ekonomi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Memahami produksi, distribusi, dan konsumsi serta diagram interaksi 4 pelaku ekonomi: RTK, RTP, RTN, dan Masyarakat Luar Negeri (MLN).',
    coverKey: 'ekonomi_x_ganjil_bab3',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas X',
    econDiagram: 'circular_flow',
    learningObjectives: [
      'Menjelaskan tiga kegiatan utama ekonomi (produksi, distribusi, dan konsumsi) beserta faktor produksi.',
      'Mengidentifikasi peran empat pelaku ekonomi: RTK, RTP, RTN (Pemerintah), dan MLN.',
      'Memahami balas jasa faktor produksi: sewa (rent), upah (wage), bunga (interest), dan laba (profit).',
      'Membaca aliran barang/jasa dan uang pada Diagram Interaksi (Circular Flow) 4 sektor.',
    ],
    summary:
      'Uang dan barang di kota kita tidak pernah diam—mereka terus berputar seperti roda kehidupan! Petani & bengkel mengolah bahan baku (produksi), kurir dan truk mengantarkannya (distribusi), keluarga membelinya untuk dipakai (konsumsi), pemerintah menjaga jalan serta memungut pajak, dan pelabuhan menghubungkan kita dengan pasar dunia. Di Bab 3 ini kita melihat langsung bagaimana keempat pelaku ekonomi saling bergantung dalam diagram Circular Flow!',
    sections: [
      {
        heading: '1. Tiga Kegiatan Utama Ekonomi',
        body:
          'Aktivitas ekonomi masyarakat selalu bergerak dalam tiga mata rantai utama:\n• Produksi: Kegiatan menciptakan atau menambah nilai guna barang maupun jasa. Membutuhkan 4 faktor produksi: Alam (tanah, air, bahan mentah), Tenaga Kerja, Modal (uang/mesin), dan Kewirausahaan (keahlian mengelola usaha).\n• Distribusi: Kegiatan menyalurkan barang atau jasa dari produsen hingga sampai tepat waktu ke tangan konsumen (melalui toko, agen, grosir, maupun kurir).\n• Konsumsi: Kegiatan menggunakan atau menghabiskan nilai guna barang dan jasa untuk memenuhi kebutuhan hidup.',
        highlights: [
          'Produksi: Tambah Nilai Guna (4 Faktor Produksi)',
          'Distribusi: Menyalurkan Barang hingga Konsumen',
          'Konsumsi: Memakai Barang/Jasa Pemenuh Kebutuhan',
        ],
        imageCaption: 'Rantai produksi, distribusi, dan konsumsi saling menggerakkan kota',
      },
      {
        heading: '2. Empat Pelaku Ekonomi & Balas Jasa Faktor Produksi',
        body:
          'Perekonomian terbuka melibatkan empat pelaku utama yang saling terhubung:\n• Rumah Tangga Konsumen (RTK): Pemilik faktor produksi yang menyerahkannya kepada produsen untuk memperoleh balas jasa berupa Sewa (Rent) atas tanah, Upah (Wage) atas tenaga kerja, Bunga (Interest) atas modal, dan Laba (Profit) atas kewirausahaan. RTK juga membeli barang/jasa.\n• Rumah Tangga Produsen (RTP): Pihak yang mengolah faktor produksi menjadi barang/jasa lalu menjualnya kepada konsumen.\n• Rumah Tangga Pemerintah (RTN): Bertindak sebagai pengatur (regulator), pemungut pajak, penyedia fasilitas publik (jalan, sekolah, jembatan), sekaligus konsumen & produsen lewat BUMN.\n• Masyarakat Luar Negeri (MLN): Berperan dalam perdagangan internasional melalui ekspor–impor, investasi asing, dan pertukaran tenaga kerja.',
        highlights: [
          'RTK → Sewa, Upah, Bunga & Laba',
          'RTP → Olah Faktor Produksi Jadi Barang/Jasa',
          'RTN → Regulator, Pajak, Layanan Publik & BUMN',
          'MLN → Ekspor, Impor & Investasi Internasional',
        ],
        imageCaption: 'Empat pelaku ekonomi saling bergantung menjaga perputaran ekonomi nasional',
      },
    ],
    artCards: [
      {
        badge: 'Faktor Alam',
        title: 'Sewa (Rent)',
        detail: 'Balas jasa bagi RTK yang menyewakan tanah, lahan pertanian, atau bangunan usaha kepada produsen.',
      },
      {
        badge: 'Tenaga Kerja & Modal',
        title: 'Upah & Bunga',
        detail: 'Pekerja menerima Upah (Wage) atas tenaga/pikiran; pemilik modal menerima Bunga (Interest).',
      },
      {
        badge: 'Kewirausahaan',
        title: 'Laba (Profit)',
        detail: 'Balas jasa atas keberanian mengambil risiko dan kecerdasan mengelola usaha hingga menghasilkan untung.',
      },
    ],
    keyConcepts: [
      { term: 'Nilai Guna (Utility)', definition: 'Manfaat atau kemampuan suatu barang/jasa dalam memuaskan kebutuhan manusia.' },
      { term: 'Faktor Produksi', definition: 'Input utama produksi: sumber daya alam, tenaga kerja, modal, dan kewirausahaan.' },
      { term: 'RTK & RTP', definition: 'RTK adalah penyedia faktor produksi sekaligus konsumen; RTP adalah pengolah faktor produksi menjadi barang/jasa.' },
      { term: 'RTN (Pemerintah)', definition: 'Pengatur aturan ekonomi, pemungut pajak, penyedia fasilitas publik, dan pengelola BUMN.' },
      { term: 'MLN (Luar Negeri)', definition: 'Mitra ekonomi antarnegara melalui kegiatan ekspor, impor, serta arus investasi.' },
      { term: 'Circular Flow Diagram', definition: 'Bagan arus melingkar yang memperlihatkan hubungan timbal balik barang/jasa dan uang antarpelaku ekonomi.' },
    ],
    workedExample:
      'Contoh Perputaran 4 Sektor — Usaha Keripik Pisang Kepok Lampung:\n• RTK (warga sekitar) menyerahkan tenaga kerja dan modal → menerima upah & bunga dari pabrik kecil (RTP).\n• RTP membeli pisang lokal, memproduksi keripik, lalu menjualnya ke pasar domestik (RTK) serta mengekspor sebagian ke luar negeri (MLN) menghasilkan devisa.\n• Pemerintah (RTN) menerima pajak usaha untuk memperbaiki jalan desa sehingga truk distribusi melaju lancar dan hemat biaya!',
    reflectionQuestions: [
      'Sebutkan 4 faktor produksi beserta masing-masing balas jasa yang diterima oleh Rumah Tangga Konsumen (RTK)!',
      'Mengapa peran distribusi sangat menentukan apakah barang produksi bisa dinikmati masyarakat luas?',
      'Apa saja dua peran pemerintah (RTN) di dalam perekonomian selain sebagai pemungut pajak?',
    ],
    practiceTask:
      'Pilih 1 produk yang sering kamu konsumsi setiap hari (misalnya roti, teh kemasan, atau seragam). Petakan alur produksi, distribusi, dan konsumsinya, lalu identifikasi peran RTK, RTP, RTN, dan MLN (jika ada bahan/ekspor impor) yang terlibat!',
  },

  // =========================================================================
  // BAB 4 — Permintaan, Penawaran, dan Keseimbangan Pasar
  // =========================================================================
  {
    id: 'ba-ekonomi-x-ganjil-bab4',
    subjectName: 'Ekonomi',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · Buku Bergambar X (Ganjil)',
    title: 'Permintaan, Penawaran & Keseimbangan Pasar (Equilibrium)',
    bookField: 'Bab 4',
    bookGrade: 'X',
    bookTheme: 'Permintaan, Penawaran & Harga Pasar',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Memahami Hukum Permintaan & Penawaran (ceteris paribus) serta mencoba simulasi interaktif kurva Keseimbangan Pasar (Equilibrium).',
    coverKey: 'ekonomi_x_ganjil_bab4',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Ekonomi Kelas X',
    econDiagram: 'equilibrium',
    learningObjectives: [
      'Menjelaskan pengertian Permintaan (Demand) dan bunyi Hukum Permintaan beserta syarat ceteris paribus.',
      'Menjelaskan pengertian Penawaran (Supply) dan bunyi Hukum Penawaran.',
      'Menganalisis terbentuknya Keseimbangan Pasar (Equilibrium), surplus (kelebihan penawaran), dan shortage (kekurangan barang).',
      'Menggunakan simulasi kurva interaktif untuk menentukan harga dan jumlah keseimbangan pasar.',
    ],
    summary:
      'Pernah heran mengapa harga cabai melonjak saat panen gagal atau mengapa penjual memberi diskon besar saat stok menumpuk? Semua rahasianya ada di pertemuan antara Permintaan (pembeli) dan Penawaran (penjual)! Di Bab 4 ini kamu akan memahami dua hukum dasar harga pasar sekaligus mencoba menggeser sendiri harga pasar pada simulasi kurva interaktif untuk menemukan titik keseimbangan (Equilibrium)!',
    sections: [
      {
        heading: '1. Permintaan (Demand) & Hukum Permintaan',
        body:
          'Permintaan (Demand) adalah jumlah barang atau jasa yang INGIN dan MAMPU dibeli konsumen pada berbagai tingkat harga dalam periode waktu tertentu. Ingat: keinginan tanpa kemampuan membayar belum dihitung sebagai permintaan efektif!\n\nHukum Permintaan menyatakan:\n"Jika harga suatu barang naik, maka jumlah barang yang diminta akan turun; sebaliknya jika harga turun, jumlah barang yang diminta akan naik (berbanding terbalik)"—dengan syarat CETERIS PARIBUS (faktor lain seperti pendapatan, selera, dan harga barang pengganti dianggap tetap).\n\nKarena berbanding terbalik, kurva permintaan miring turun dari kiri atas ke kanan bawah.',
        highlights: [
          'Ingin + Mampu Membeli (Permintaan Efektif)',
          'Harga Naik → Jumlah Diminta Turun (Terbalik)',
          'Berlaku dengan Syarat Ceteris Paribus',
        ],
        imageCaption: 'Sikap pembeli saat merespons perubahan harga di pasar',
      },
      {
        heading: '2. Penawaran (Supply) & Hukum Penawaran',
        body:
          'Penawaran (Supply) adalah jumlah barang atau jasa yang tersedia dan siap dijual oleh produsen pada berbagai tingkat harga dalam periode tertentu.\n\nHukum Penawaran menyatakan:\n"Jika harga suatu barang naik, maka jumlah barang yang ditawarkan produsen ikut naik; sebaliknya jika harga turun, jumlah yang ditawarkan ikut turun (berbanding lurus)"—dengan syarat ceteris paribus.\n\nLogikanya sederhana: harga jual yang lebih tinggi memberi peluang keuntungan lebih besar, sehingga produsen terdorong memproduksi lebih banyak! Karena berbanding lurus, kurva penawaran miring naik dari kiri bawah ke kanan atas.',
        highlights: [
          'Barang Tersedia & Siap Dijual Produsen',
          'Harga Naik → Jumlah Ditawarkan Naik (Lurus)',
          'Didorong Insentif Keuntungan Produsen',
        ],
        imageCaption: 'Perilaku penjual menyesuaikan jumlah pasokan terhadap tingkat harga',
      },
      {
        heading: '3. Keseimbangan Pasar (Equilibrium)',
        body:
          'Keseimbangan Pasar (Equilibrium) terjadi tepat saat jumlah barang yang diminta sama dengan jumlah barang yang ditawarkan (Qd = Qs) pada suatu tingkat harga tertentu. Di titik perpotongan itulah terbentuk Harga Pasar yang disepakati bersama oleh pembeli dan penjual!\n\n• Jika harga DI ATAS titik keseimbangan → Penjual menawarkan terlalu banyak sementara pembeli sedikit → terjadi Kelebihan Penawaran (Surplus) sehingga harga cenderung turun.\n• Jika harga DI BAWAH titik keseimbangan → Pembeli berebut barang sementara stok sedikit → terjadi Kelebihan Permintaan (Shortage) sehingga harga cenderung naik.\n\nCobalah geser slider harga pada simulasi interaktif di bawah ini untuk melihat perubahan surplus, shortage, dan titik ekuilibrium secara langsung!',
        highlights: [
          'Ekuilibrium Tercapai Saat Qd = Qs',
          'Harga Terlalu Tinggi → Surplus (Stok Menumpuk)',
          'Harga Terlalu Rendah → Shortage (Barang Langka)',
        ],
        imageCaption: 'Kesepakatan harga pasar yang adil tercapai di perpotongan kurva permintaan & penawaran',
      },
    ],
    artCards: [
      {
        badge: 'Demand (D)',
        title: 'Berbanding Terbalik',
        detail: 'Harga naik → pembeli mengurangi jumlah beli. Kurva turun dari kiri atas ke kanan bawah.',
      },
      {
        badge: 'Supply (S)',
        title: 'Berbanding Lurus',
        detail: 'Harga naik → penjual menambah pasokan. Kurva naik dari kiri bawah ke kanan atas.',
      },
      {
        badge: 'Equilibrium (E)',
        title: 'Qd = Qs',
        detail: 'Jumlah diminta sama dengan ditawarkan—terbentuk harga pasar tanpa surplus maupun kelangkaan.',
      },
    ],
    keyConcepts: [
      { term: 'Ceteris Paribus', definition: 'Asumsi bahwa seluruh faktor lain (selera, pendapatan, teknologi, musim) dianggap tetap tidak berubah.' },
      { term: 'Permintaan Efektif', definition: 'Permintaan konsumen yang disertai kemauan sekaligus daya beli nyata untuk membayar.' },
      { term: 'Hukum Permintaan', definition: 'Hubungan negatif/berbanding terbalik antara harga barang dan jumlah barang yang diminta.' },
      { term: 'Hukum Penawaran', definition: 'Hubungan positif/berbanding lurus antara harga barang dan jumlah barang yang ditawarkan.' },
      { term: 'Surplus (Excess Supply)', definition: 'Kondisi harga di atas ekuilibrium sehingga jumlah barang yang ditawarkan melebihi yang diminta.' },
      { term: 'Shortage (Excess Demand)', definition: 'Kondisi harga di bawah ekuilibrium sehingga jumlah barang yang diminta melebihi stok yang tersedia.' },
    ],
    workedExample:
      'Contoh Perhitungan Keseimbangan Pasar (Buah Segar Pasar Lokal):\nDiketahui fungsi permintaan Qd = 100 − 2P dan fungsi penawaran Qs = 20 + 2P (P dalam ribu rupiah).\n\nLangkah menghitung Equilibrium (Qd = Qs):\n• 100 − 2P = 20 + 2P\n• 100 − 20 = 2P + 2P\n• 80 = 4P → P = 20 (Rp20.000)\n• Substitusi ke Qd: Q = 100 − 2(20) = 60 unit.\n\nJadi, Harga Keseimbangan adalah Rp20.000 dengan Jumlah Keseimbangan 60 unit! (Cek langsung pada simulasi kurva di atas!)',
    reflectionQuestions: [
      'Mengapa asumsi "ceteris paribus" wajib disebutkan dalam bunyi Hukum Permintaan dan Penawaran?',
      'Apa yang terjadi pada stok barang di pasar jika pemerintah/penjual menetapkan harga jauh di bawah harga keseimbangan?',
      'Hitung harga dan jumlah keseimbangan jika diketahui Qd = 80 − P dan Qs = 20 + 2P!',
    ],
    practiceTask:
      'Gunakan simulasi kurva di Bab 4 untuk mencatat nilai Qd, Qs, dan status pasar pada harga Rp10.000, Rp20.000, dan Rp35.000. Kemudian tanyakan kepada 1 pedagang lokal di sekitarmu: barang apa yang paling cepat berubah harganya saat musim tertentu dan mengapa?',
  },
];
