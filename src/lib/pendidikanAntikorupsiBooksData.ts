import { buildCuratedBooks } from './curatedBookBuilder';

export const PENDIDIKAN_ANTIKORUPSI_BOOKS = buildCuratedBooks([
  // === KELAS X GANJIL (3 buku) ===
  {
    id: 'pak_x_ganjil_bab1',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Mengenal Korupsi & 7 Bentuk Tindak Pidana',
    theme: 'Pengertian, Dasar Hukum, dan Dampak Korupsi',
    subtitle: 'Memahami asal kata corruptio serta 7 kelompok tindak pidana korupsi',
    palette: 'rose',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI X · GANJIL',
    chips: ['7 Bentuk Tipikor', 'Dampak Masif', 'Pencegahan'],
    minutes: 45,
    objectives: [
      'Menjelaskan pengertian etimologis dan hukum dari korupsi.',
      'Mengidentifikasi tujuh bentuk tindak pidana korupsi menurut undang-undang.',
      'Menganalisis dampak korupsi terhadap ekonomi, pelayanan publik, dan demokrasi.',
    ],
    summary:
      'Korupsi berasal dari bahasa Latin corruptio/corrumpere yang berarti busuk, rusak, atau menyogok. Bab ini mengenalkan tujuh bentuk tindak pidana korupsi dan dampaknya yang merusak sendi kehidupan bangsa.',
    sections: [
      {
        heading: '1. Pengertian Korupsi',
        body: 'Secara umum dan hukum, korupsi adalah tindakan penyalahgunaan wewenang, jabatan, atau kepercayaan publik secara tidak jujur dan melanggar hukum untuk memperkaya atau menguntungkan diri sendiri, orang lain, maupun golongan tertentu sehingga merugikan keuangan negara atau kepentingan umum.',
        highlights: [
          'Etimologi: corruptio = busuk, rusak, menyogok.',
          'Inti: menyalahgunakan kepercayaan/wewenang demi untung pribadi.',
          'Merugikan keuangan negara dan hak masyarakat luas.',
        ],
        caption: 'Unsur pokok yang membedakan korupsi dari kesalahan administrasi biasa.',
      },
      {
        heading: '2. Tujuh Bentuk Tindak Pidana Korupsi',
        body: 'UU Tipikor mengelompokkan korupsi ke dalam tujuh bentuk: (1) Merugikan keuangan negara (pakai aset dinas pribadi), (2) Suap-menyuap (menyuap agar lolos tilang), (3) Penggelapan dalam jabatan (manipulasi kuitansi kosong), (4) Pemerasan (pungutan liar/pungli), (5) Perbuatan curang (kurangi kualitas bangunan), (6) Benturan kepentingan dalam pengadaan (conflict of interest), dan (7) Gratifikasi ilegal.',
        highlights: [
          'Merugikan negara · Suap-menyuap · Penggelapan jabatan.',
          'Pemerasan (pungli) · Perbuatan curang proyek.',
          'Conflict of interest · Gratifikasi terkait jabatan.',
        ],
        caption: 'Tujuh kelompok utama tindak pidana korupsi di Indonesia.',
      },
      {
        heading: '3. Dampak Korupsi',
        body: 'Korupsi adalah kejahatan luar biasa: menghambat pertumbuhan ekonomi dan memperlebar kemiskinan; menurunkan mutu sekolah, rumah sakit, dan jalan raya karena anggaran dipotong; serta merusak kepercayaan rakyat terhadap hukum dan demokrasi.',
        highlights: [
          'Ekonomi: investasi turun, harga layanan publik membengkak.',
          'Sosial: sekolah dan fasilitas kesehatan kekurangan anggaran.',
          'Hukum: keadilan melemah dan memicu sinisme warga.',
        ],
        caption: 'Efek domino korupsi bagi masa depan generasi muda.',
      },
    ],
    concepts: [
      ['Tipikor', 'Tindak Pidana Korupsi sebagaimana diatur dalam UU Pemberantasan Tipikor.'],
      ['Suap-Menyuap', 'Pemberian imbalan agar pejabat bertindak bertentangan dengan kewajibannya.'],
      ['Pungli', 'Pungutan liar akibat penyalahgunaan kekuasaan atau pemerasan jabatan.'],
      ['Conflict of Interest', 'Situasi pejabat mencampuradukkan kepentingan pribadi dalam tugas resmi.'],
    ],
    workedExample:
      'Kontraktor yang mengurangi campuran semen jembatan sekolah demi untung ekstra termasuk bentuk "perbuatan curang" karena membahayakan keselamatan publik sekaligus merugikan keuangan negara.',
    reflections: [
      'Mengapa korupsi disebut kejahatan luar biasa (extraordinary crime)?',
      'Fasilitas publik apa di sekitarmu yang paling dirugikan jika anggarannya dikorupsi?',
    ],
    practiceTask:
      'Pilih 3 dari 7 bentuk tindak pidana korupsi, lalu tuliskan masing-masing 1 contoh nyata di masyarakat beserta dampaknya bagi pelajar.',
  },
  {
    id: 'pak_x_ganjil_bab2',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Sembilan Nilai Integritas KPK',
    theme: 'Nilai Inti, Nilai Sikap, dan Nilai Etos Kerja',
    subtitle: 'Membentengi diri sejak muda dengan karakter antikorupsi',
    palette: 'emerald',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI X · GANJIL',
    chips: ['Inti: Ju-Di-Ta', 'Sikap: A-Be-Pe', 'Etos: Ke-Ma-Se'],
    minutes: 45,
    objectives: [
      'Menyebutkan 9 Nilai Integritas KPK beserta pengelompokannya.',
      'Memberikan contoh penerapan nilai inti, sikap, dan etos kerja di sekolah.',
      'Mengevaluasi kebiasaan diri berdasarkan kesembilan nilai tersebut.',
    ],
    summary:
      'KPK merumuskan 9 Nilai Integritas sebagai benteng moral generasi muda, terbagi dalam tiga aspek: Nilai Inti (Jujur, Disiplin, Tanggung Jawab), Nilai Sikap (Adil, Berani, Peduli), dan Nilai Etos Kerja (Kerja Keras, Mandiri, Sederhana).',
    sections: [
      {
        heading: '1. Nilai Inti (Jujur, Disiplin, Tanggung Jawab)',
        body: 'Jujur: lurus hati, tidak berbohong atau curang. Disiplin: taat aturan, tepat waktu, konsisten. Tanggung jawab: berani menanggung risiko perbuatan sendiri dan menuntaskan amanah tanpa mengelak.',
        highlights: [
          'Jujur = dasar utama kepercayaan.',
          'Disiplin = menghargai waktu diri dan orang lain.',
          'Tanggung jawab = menuntaskan tugas tanpa menyalahkan orang.',
        ],
        caption: 'Tiga nilai inti sebagai fondasi utama pribadi berintegritas.',
      },
      {
        heading: '2. Nilai Sikap (Adil, Berani, Peduli)',
        body: 'Adil: menempatkan sesuatu pada tempatnya tanpa diskriminasi. Berani: mantap membela kebenaran, menolak ajakan curang, dan melaporkan pelanggaran. Peduli: peka menjaga fasilitas umum dan membantu sesama.',
        highlights: [
          'Adil = objektif tanpa membeda-bedakan teman.',
          'Berani = tidak ikut arus kecurangan mayoritas.',
          'Peduli = berani menegur demi kebaikan bersama.',
        ],
        caption: 'Tiga nilai sikap saat berinteraksi di organisasi dan pergaulan.',
      },
      {
        heading: '3. Nilai Etos Kerja (Kerja Keras, Mandiri, Sederhana)',
        body: 'Kerja keras: bersungguh-sungguh tanpa jalan pintas curang. Mandiri: tidak bergantung pada orang lain saat menyelesaikan kewajiban. Sederhana: hidup bersahaja sesuai kebutuhan, menjauhi gaya hidup konsumtif.',
        highlights: [
          'Kerja keras menghargai proses belajar yang jujur.',
          'Mandiri membangun kepercayaan diri akademik.',
          'Sederhana memutus pemicu keserakahan dan flexing.',
        ],
        caption: 'Tiga nilai etos kerja pencegah perilaku konsumtif dan jalan pintas.',
      },
    ],
    concepts: [
      ['Integritas', 'Keselarasan utuh antara pikiran, perkataan, dan tindakan jujur.'],
      ['Nilai Inti', 'Jujur, Disiplin, dan Tanggung Jawab (Ju-Di-Ta).'],
      ['Nilai Sikap', 'Adil, Berani, dan Peduli (A-Be-Pe).'],
      ['Nilai Etos Kerja', 'Kerja Keras, Mandiri, dan Sederhana (Ke-Ma-Se).'],
    ],
    workedExample:
      'Saat menjadi ketua kelompok, menerapkan nilai adil berarti membagi tugas sesuai kemampuan, disiplin berarti tepat tenggat, dan jujur berarti melaporkan siapa saja yang benar-benar berkontribusi.',
    reflections: [
      'Dari 9 nilai integritas, nilai mana yang paling sudah kuat dan mana yang masih perlu kamu latih?',
      'Bagaimana gaya hidup sederhana membantu mencegah tindakan korupsi?',
    ],
    practiceTask:
      'Buat kartu refleksi 9 Nilai Integritas: beri nilai diri 1–5 pada tiap nilai dan tulis 1 aksi nyata minggu ini untuk nilai terendahmu.',
  },
  {
    id: 'pak_x_ganjil_bab3',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Perilaku Koruptif vs Praktik Antikorupsi',
    theme: 'Memutus Benih Petty Corruption di Lingkungan Sekolah',
    subtitle: 'Tabel perbandingan perilaku tercela dan kebiasaan jujur siswa',
    palette: 'amber',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI X · GANJIL',
    chips: ['Anti-Menyontek', 'Transparan', 'Aksi Pelajar'],
    minutes: 40,
    objectives: [
      'Membandingkan perilaku koruptif kecil (petty corruption) dengan praktik antikorupsi di sekolah.',
      'Menghindari kecurangan akademik, titip absen, dan penyalahgunaan uang kas.',
      'Membiasakan budaya transparan dalam kegiatan kelas maupun OSIS.',
    ],
    summary:
      'Korupsi besar sering berawal dari kebiasaan curang berskala kecil (petty corruption) yang dianggap biasa di bangku sekolah. Bab ini memetakan perilaku yang wajib dihindari versus praktik jujur yang harus dibiasakan.',
    sections: [
      {
        heading: '1. Kejujuran & Kedisiplinan Akademik',
        body: 'Hindari menyontek saat ulangan, menyalin tugas teman, memalsukan tanda tangan orang tua, datang terlambat, membolos, atau menitip absen. Biasakan mengerjakan ujian dengan kemampuan sendiri, hadir tepat waktu, dan mengakui kesalahan secara ksatria.',
        highlights: [
          'Menyontek dan titip absen adalah benih manipulasi data.',
          'Akui kesalahan jika lalai agar belajar bertanggung jawab.',
          'Nilai jujur jauh lebih membanggakan daripada angka palsu.',
        ],
        caption: 'Perbandingan kebiasaan curang akademik vs praktik kejujuran pelajar.',
      },
      {
        heading: '2. Amanah Dana & Kesederhanaan',
        body: 'Hindari menggelapkan uang kas kelas, menyalahgunakan dana OSIS, atau lepas tangan saat kerja kelompok. Hindari pula flexing barang mewah atau memilih teman berdasarkan status ekonomi. Kelola kas secara transparan lengkap dengan nota dan berteman setara.',
        highlights: [
          'Catat setiap pemasukan dan pengeluaran kas di papan kelas.',
          'Simpan bukti nota asli untuk laporan pertanggungjawaban.',
          'Gunakan perlengkapan sekolah sewajarnya sesuai kebutuhan.',
        ],
        caption: 'Standar transparansi pengelolaan uang kas kelas dan OSIS.',
      },
      {
        heading: '3. Keberanian & Kepedulian Bersama',
        body: 'Diam saat melihat teman berbuat curang atau merusak fasilitas sekolah sama dengan membiarkan budaya buruk tumbuh. Beranilah menolak ajakan menyontek, mengingatkan dengan santun, dan merawat sarana sekolah.',
        highlights: [
          'Menolak menyontek bukan sombong, tetapi menjaga harga diri.',
          'Ingatkan teman secara pribadi dengan sopan terlebih dahulu.',
          'Fasilitas sekolah adalah amanah bersama generasi berikutnya.',
        ],
        caption: 'Peran aktif pelajar menciptakan lingkungan sekolah berintegritas.',
      },
    ],
    concepts: [
      ['Petty Corruption', 'Kebiasaan curang skala kecil yang kerap dianggap lumrah padahal berbahaya.'],
      ['Titip Absen', 'Manipulasi data kehadiran yang melanggar nilai jujur dan disiplin.'],
      ['Transparansi', 'Keterbukaan pencatatan keuangan dan proses keputusan kepada semua anggota.'],
      ['Flexing', 'Perilaku memamerkan kemewahan berlebihan yang memicu sifat konsumtif.'],
    ],
    workedExample:
      'Setiap akhir bulan, bendahara kelas menempelkan foto tabel kas (saldo awal, iuran masuk, belanja spidol/sapu, saldo akhir) lengkap dengan struk di mading kelas.',
    reflections: [
      'Mengapa menoleransi kebiasaan menyontek bisa memicu toleransi korupsi saat dewasa?',
      'Langkah kecil apa yang membuat pengelolaan kas kelas makin dipercaya?',
    ],
    practiceTask:
      'Buat poster dua kolom "Hindari vs Terapkan" berisi 5 contoh nyata perilaku di kelasmu yang mencerminkan nilai integritas.',
  },

  // === KELAS X GENAP (4 buku) ===
  {
    id: 'pak_x_genap_bab1',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Pendalaman 9 Nilai Integritas',
    theme: 'Kemandirian, Kerja Keras, Kesederhanaan, Berani, Peduli & Adil',
    subtitle: 'Mengaplikasikan lanjutan nilai ACLC KPK dalam keseharian remaja',
    palette: 'teal',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI X · GENAP',
    chips: ['ACLC KPK', 'Etos & Sikap', 'Objektif'],
    minutes: 40,
    objectives: [
      'Memperdalam penerapan enam nilai sikap dan etos kerja ACLC KPK.',
      'Menjelaskan bagaimana sikap konsumtif memicu ketidakjujuran.',
      'Menunjukkan sikap objektif dan adil dalam organisasi sekolah.',
    ],
    summary:
      'Semester genap memperdalam enam nilai sikap dan etos kerja dari modul ACLC KPK: kemandirian, kerja keras, kesederhanaan, keberanian, kepedulian, dan keadilan.',
    sections: [
      {
        heading: '1. Kemandirian, Kerja Keras & Kesederhanaan',
        body: 'Kemandirian melatih kemampuan mengambil keputusan benar tanpa bergantung pada orang lain. Kerja keras menolak jalan pintas curang. Kesederhanaan menjaga hidup wajar sesuai kemampuan sehingga terhindar dari jebakan pamer (flexing) yang kerap memicu utang atau ketidakjujuran.',
        highlights: [
          'Mandiri = percaya pada usaha sendiri.',
          'Kerja keras = tekun menempuh proses yang sah.',
          'Sederhana = bedakan kebutuhan nyata dan keinginan sesaat.',
        ],
        caption: 'Tiga benteng karakter etos kerja pencegah perilaku koruptif.',
      },
      {
        heading: '2. Keberanian dan Kepedulian',
        body: 'Keberanian berarti menyuarakan kebenaran, menolak ajakan curang dari teman dekat, serta melaporkan pelanggaran melalui jalur resmi. Kepedulian membuatmu peka menjaga fasilitas sekolah agar tidak disalahgunakan atau dirusak.',
        highlights: [
          'Berani berkata benar meski berbeda dari kelompok.',
          'Peduli fasilitas bersama adalah wujud cinta tanah air.',
          'Laporkan pelanggaran secara objektif disertai fakta.',
        ],
        caption: 'Menggabungkan keberanian moral dengan kepedulian sosial.',
      },
      {
        heading: '3. Keadilan dalam Organisasi',
        body: 'Sikap adil menuntut objektivitas tanpa pilih kasih dalam pergaulan, penilaian lomba, maupun kepengurusan OSIS—memberikan hak setiap orang sesuai porsi dan kontribusinya.',
        highlights: [
          'Hindari favoritisme terhadap sahabat dekat saat menyeleksi anggota.',
          'Gunakan kriteria penilaian tertulis dan terbuka.',
          'Beri kesempatan setara bagi semua siswa untuk berkembang.',
        ],
        caption: 'Prinsip keadilan objektif dalam kepanitiaan dan seleksi sekolah.',
      },
    ],
    concepts: [
      ['ACLC KPK', 'Anti-Corruption Learning Center KPK penyedia modul integritas resmi.'],
      ['Objektif', 'Menilai berdasarkan fakta dan kriteria, bukan suka atau tidak suka.'],
      ['Favoritisme', 'Perlakuan istimewa tidak adil karena kedekatan pertemanan.'],
      ['Konsumtif', 'Kebiasaan membeli melebihi kebutuhan karena dorongan gaya hidup.'],
    ],
    workedExample:
      'Saat menjadi panitia seleksi anggota baru ekstrakurikuler, nilai setiap peserta memakai rubrik skor tanpa melihat apakah peserta itu teman sebangku atau bukan.',
    reflections: [
      'Situasi apa di sekolah yang paling menguji sikap objektif dan adilmu?',
      'Bagaimana cara menolak tekanan gaya hidup konsumtif di media sosial?',
    ],
    practiceTask:
      'Tuliskan pengalaman pribadi (tanpa menyebut nama orang lain) saat kamu berani bersikap adil atau menolak jalan pintas, lalu jelaskan hasilnya.',
  },
  {
    id: 'pak_x_genap_bab2',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Gratifikasi dan Konflik Kepentingan',
    theme: 'Mengenali Hadiah Terselubung di Sekolah & Era Digital',
    subtitle: 'E-wallet, gift media sosial, voucher gim, dan objektivitas amanah',
    palette: 'indigo',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI X · GENAP',
    chips: ['Gratifikasi', 'Era Digital', 'Konflik Kepentingan'],
    minutes: 40,
    objectives: [
      'Memahami pengertian gratifikasi dan bentuknya di sekolah maupun ruang digital.',
      'Mengidentifikasi bahaya transfer e-wallet, gift medsos, atau voucher gim yang memengaruhi keputusan.',
      'Menghindari konflik kepentingan saat memegang amanah publik.',
    ],
    summary:
      'Korupsi tidak selalu berupa koper uang tunai. Ia juga hadir halus lewat hadiah terselubung (gratifikasi) di era digital dan konflik kepentingan dalam kepanitiaan.',
    sections: [
      {
        heading: '1. Gratifikasi di Sekolah',
        body: 'Gratifikasi adalah pemberian hadiah atau imbalan (uang, barang, fasilitas) kepada guru, pengurus OSIS, atau panitia kegiatan dengan harapan memperoleh perlakuan khusus, tambahan nilai, atau kelulusan seleksi yang tidak adil.',
        highlights: [
          'Berterima kasih boleh tulus, tetapi tidak untuk memengaruhi keputusan.',
          'Tolak hadiah sebelum atau sesudah penilaian bila ada pamrih jabatan.',
          'Jaga marwah profesionalitas pengurus dan panitia.',
        ],
        caption: 'Batas jelas antara ucapan terima kasih tulus dan gratifikasi terselubung.',
      },
      {
        heading: '2. Gratifikasi di Era Digital',
        body: 'Di era digital, gratifikasi bisa berwujud transfer saldo dompet digital (e-wallet), gift di siaran langsung media sosial, voucher gim daring, atau akses langganan berbayar untuk memengaruhi objektivitas keputusan tertentu.',
        highlights: [
          'Waspadai imbalan digital: saldo e-wallet, voucher gim, langganan.',
          'Bentuk digital tetap sama bahayanya dengan amplop fisik.',
          'Biasakan transparan saat menerima dukungan pihak luar.',
        ],
        caption: 'Ragam bentuk baru gratifikasi digital yang perlu diwaspadai remaja.',
      },
      {
        heading: '3. Konflik Kepentingan (Conflict of Interest)',
        body: 'Terjadi saat seseorang mengutamakan kepentingan pribadi, keluarga, atau sahabat dekat ketika memegang amanah publik—contohnya memprioritaskan toko milik teman dalam belanja anggaran OSIS meski harganya lebih mahal.',
        highlights: [
          'Pisahkan urusan persahabatan dari amanah anggaran.',
          'Umumkan hubungan keluarga/teman dan mundur dari keputusan terkait.',
          'Bandingkan minimal 2–3 harga pasar saat membeli perlengkapan acara.',
        ],
        caption: 'Langkah menjaga netralitas saat muncul konflik kepentingan.',
      },
    ],
    concepts: [
      ['Gratifikasi', 'Pemberian dalam arti luas yang berkaitan dengan jabatan atau wewenang.'],
      ['Gratifikasi Digital', 'Hadiah berbentuk saldo e-wallet, voucher gim, atau langganan daring.'],
      ['Objektivitas', 'Pengambilan keputusan murni berdasarkan aturan dan mutu, bukan hadiah.'],
      ['Pamrih', 'Harapan tersembunyi mendapat imbalan atau kemudahan balik.'],
    ],
    workedExample:
      'Seorang peserta seleksi mengirim voucher gim kepada juri siswa agar skornya dinaikkan. Sikap berintegritas: menolak halus, mengembalikan voucher, dan melapor kepada pembina.',
    reflections: [
      'Mengapa hadiah kecil di era digital tetap bisa menggerus objektivitas seseorang?',
      'Bagaimana cara menolak hadiah dengan sopan tanpa menyakiti perasaan pemberi?',
    ],
    practiceTask:
      'Buat 2 skenario singkat gratifikasi digital atau konflik kepentingan di lingkungan remaja dan tuliskan solusi berintegritas untuk masing-masing.',
  },
  {
    id: 'pak_x_genap_bab3',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Mencegah Perilaku Koruptif Pelajar',
    theme: 'Anti-Plagiarisme, Amanah Dana, dan Disiplin Waktu',
    subtitle: 'Memutus tiga akar kecurangan paling umum di kalangan siswa',
    palette: 'amber',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI X · GENAP',
    chips: ['Anti-Plagiarisme', 'Anti Mark-Up', 'Korupsi Waktu'],
    minutes: 40,
    objectives: [
      'Mengenali ketidakjujuran akademik termasuk plagiarisme dan pemalsuan tanda tangan.',
      'Mencegah penyalahgunaan amanah seperti mark-up nota acara dan uang titipan.',
      'Menghindari korupsi waktu yang merugikan kelas dan kelompok.',
    ],
    summary:
      'Bab ini mengulas tiga benih perilaku koruptif yang paling dekat dengan keseharian pelajar: ketidakjujuran akademik, penyalahgunaan amanah uang, dan korupsi waktu.',
    sections: [
      {
        heading: '1. Ketidakjujuran Akademik',
        body: 'Menyontek, menyalin mentah artikel internet tanpa menyebut sumber (plagiarisme), atau memalsukan tanda tangan orang tua pada surat izin menggerus kejujuran intelektual dan merampas hak siswa yang belajar sungguh-sungguh.',
        highlights: [
          'Selalu cantumkan sumber referensi pada makalah dan presentasi.',
          'Parafrasekan dengan bahasamu sendiri, bukan copy-paste.',
          'Berani minta tanda tangan asli orang tua.',
        ],
        caption: 'Etika penulisan karya ilmiah bebas plagiarisme.',
      },
      {
        heading: '2. Penyalahgunaan Amanah Uang',
        body: 'Menggelapkan kas, melebihkan nominal nota belanja perlengkapan OSIS (mark-up), atau menahan uang kembalian titipan teman merupakan bentuk nyata penggelapan skala kecil yang merusak kepercayaan.',
        highlights: [
          'Kembalikan uang kembalian sekecil apa pun secara utuh.',
          'Larangan tegas mengubah nominal struk atau nota kosong.',
          'Lakukan pemeriksaan silang (audit ringan) bersama pengurus lain.',
        ],
        caption: 'Pencegahan mark-up nota belanja dalam kepanitiaan siswa.',
      },
      {
        heading: '3. Korupsi Waktu',
        body: 'Sengaja datang terlambat, membolos jam pelajaran, atau menunda tanggung jawab tugas kelompok merugikan hak belajar dan waktu berharga anggota lain.',
        highlights: [
          'Datang 5–10 menit sebelum jadwal dimulai.',
          'Selesaikan bagian tugas kelompok sebelum tenggat bersama.',
          'Beritahu segera jika ada kendala darurat.',
        ],
        caption: 'Disiplin waktu sebagai bentuk penghormatan terhadap hak orang lain.',
      },
    ],
    concepts: [
      ['Plagiarisme', 'Mengakui karya, tulisan, atau ide orang lain sebagai milik sendiri.'],
      ['Mark-Up', 'Menggelembungkan harga pembelian pada nota laporan melebihi harga asli.'],
      ['Korupsi Waktu', 'Menyalahgunakan atau mencuri jam kerja/belajar yang menjadi kewajiban.'],
      ['Akuntabilitas', 'Kesiapan mempertanggungjawabkan penggunaan dana dan waktu secara bukti.'],
    ],
    workedExample:
      'Jika harga spanduk Rp85.000 namun penjual menawarkan menulis Rp100.000 di nota, panitia berintegritas wajib menolak dan meminta nominal asli Rp85.000.',
    reflections: [
      'Mengapa menjiplak tugas teman sama-sama merugikan pelaku dan pemilik karya?',
      'Bagaimana menghentikan kebiasaan menunda tugas kelompok?',
    ],
    practiceTask:
      'Buat daftar komitmen anti-plagiarisme dan disiplin waktu berisi 5 poin untuk ditempel di buku catatanmu.',
  },
  {
    id: 'pak_x_genap_bab4',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Peran Pelajar sebagai Agen Perubahan',
    theme: 'Transparansi, Literasi Anti-Hoaks & Budaya Saling Mengingatkan',
    subtitle: 'Memutus mata rantai sikap permisif terhadap kecurangan',
    palette: 'emerald',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI X · GENAP',
    chips: ['Agen Perubahan', 'Anti-Hoaks', 'Transparansi'],
    minutes: 35,
    objectives: [
      'Menjelaskan peran strategis pelajar memutus budaya permisif kecurangan.',
      'Menerapkan keterbukaan dana ekstrakurikuler dan penyaringan hoaks.',
      'Membangun keberanian saling mengingatkan antarteman secara positif.',
    ],
    summary:
      'Perubahan budaya tidak menunggu dewasa. Pelajar adalah agen perubahan yang memutus rantai sikap permisif mulai dari transparansi kas, saring informasi, hingga saling mengingatkan.',
    sections: [
      {
        heading: '1. Membiasakan Budaya Transparansi',
        body: 'Setiap kegiatan kelas, OSIS, dan ekstrakurikuler wajib mencatat pemasukan serta pengeluaran secara terbuka sehingga seluruh anggota tahu ke mana dana digunakan.',
        highlights: [
          'Publikasikan LPJ sederhana tiap akhir kegiatan.',
          'Gunakan saksi saat menghitung uang iuran bersama.',
          'Transparansi melindungi pengurus dari fitnah maupun godaan.',
        ],
        caption: 'Siklus transparansi dana ekstrakurikuler yang akuntabel.',
      },
      {
        heading: '2. Menyaring Informasi & Anti-Hoaks',
        body: 'Menyebarkan berita palsu atau fitnah adalah bentuk ketidakjujuran digital. Verifikasi fakta sebelum meneruskan pesan agar ruang diskusi sekolah tetap sehat dan adil.',
        highlights: [
          'Cek sumber asli dan tanggal publikasi.',
          'Jangan ikut menghakimi sebelum fakta teruji.',
          'Kejujuran informasi membangun kepercayaan komunitas.',
        ],
        caption: 'Kaitan erat antara integritas karakter dan literasi digital.',
      },
      {
        heading: '3. Saling Mengingatkan Secara Santun',
        body: 'Agen perubahan tidak diam saat melihat aturan dilanggar. Ingatkan teman secara pribadi dengan empati, ajak memperbaiki kesalahan bersama, dan beri teladan nyata.',
        highlights: [
          'Mulai dari keteladanan diri sendiri setiap hari.',
          'Tegur perilakunya, jangan permalukan orangnya.',
          'Dukung teman yang berani berbuat jujur.',
        ],
        caption: 'Cara elegan menjadi penggerak budaya jujur di sekolah.',
      },
    ],
    concepts: [
      ['Agen Perubahan', 'Individu yang aktif menggerakkan perbaikan nilai positif di lingkungannya.'],
      ['Budaya Permisif', 'Sikap memaklumi atau membiarkan pelanggaran kecil terjadi berulang.'],
      ['LPJ', 'Laporan Pertanggungjawaban tertulis lengkap dengan bukti transaksi.'],
      ['Keteladanan', 'Kekuatan mengubah lingkungan lewat contoh tindakan nyata diri sendiri.'],
    ],
    workedExample:
      'Saat melihat teman hendak menempel pengumuman bohong di grup kelas, hubungi ia secara pribadi: "Sepertinya info ini belum terverifikasi, yuk kita cek ke guru dulu sebelum dishare."',
    reflections: [
      'Mengapa dukungan teman sebaya sangat penting bagi siswa yang ingin jujur?',
      'Satu proyek transparansi apa yang bisa diterapkan di kelasmu semester ini?',
    ],
    practiceTask:
      'Rancang kampanye mini agen perubahan (slogan + 3 langkah aksi) untuk diterapkan bersama pengurus kelas atau OSIS.',
  },

  // === KELAS XI GANJIL (3 buku) ===
  {
    id: 'pak_xi_ganjil_bab1',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Korupsi Bukan Hanya Soal Uang Negara',
    theme: 'Kecurangan Akademik, Absensi, Amanah & Gratifikasi',
    subtitle: 'Mendeteksi akar penyalahgunaan kepercayaan di lingkungan terdekat',
    palette: 'rose',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XI · GANJIL',
    chips: ['Bukan Uang Saja', 'Amanah', 'Anti-Curang'],
    minutes: 40,
    objectives: [
      'Memahami bahwa perilaku koruptif mencakup segala bentuk penyalahgunaan kepercayaan dan wewenang.',
      'Mengidentifikasi empat benih perilaku koruptif di sekolah.',
      'Menganalisis dampak ketidakadilan terhadap teman yang jujur.',
    ],
    summary:
      'Banyak orang mengira korupsi hanya dilakukan pejabat pencuri uang negara. Padahal, ia berawal dari penyalahgunaan kepercayaan, aturan, atau wewenang skala kecil di sekitar kita.',
    sections: [
      {
        heading: '1. Kecurangan Akademik & Manipulasi Kehadiran',
        body: 'Menyontek ujian atau menyalin tugas merampas hak siswa yang belajar jujur. Menitip absen atau membuat alasan sakit palsu melatih kebiasaan memalsukan data dan dokumen resmi.',
        highlights: [
          'Curang merampas keadilan teman yang berusaha sungguh-sungguh.',
          'Alasan sakit palsu adalah latihan memalsukan dokumen.',
          'Kepercayaan guru dan orang tua adalah aset tak ternilai.',
        ],
        caption: 'Mengapa memalsukan absensi dan menyontek termasuk benih koruptif.',
      },
      {
        heading: '2. Penyalahgunaan Amanah Kas',
        body: 'Memakai uang kas kelas atau dana kegiatan OSIS untuk keperluan pribadi tanpa izin—walau berniat dikembalikan—tetap merupakan bentuk penggelapan skala kecil.',
        highlights: [
          'Uang amanah tidak boleh dicampur dengan uang pribadi.',
          'Niat "nanti diganti" tidak menghapus pelanggaran wewenang.',
          'Pisahkan dompet/rekening khusus kegiatan.',
        ],
        caption: 'Bahaya mencampurkan uang pribadi dan dana amanah organisasi.',
      },
      {
        heading: '3. Gratifikasi Terselubung',
        body: 'Memberi hadiah tertentu kepada pengurus atau panitia agar mendapat perlakuan istimewa melanggar prinsip keadilan dan merusak kompetisi sehat di sekolah.',
        highlights: [
          'Seleksi sehat ditentukan prestasi, bukan pemberian.',
          'Perlakukan seluruh anggota dengan standar aturan sama.',
          'Tolak jalan pintas agar reputasi tetap bersih.',
        ],
        caption: 'Menjaga keadilan kompetisi dari gratifikasi terselubung.',
      },
    ],
    concepts: [
      ['Penyalahgunaan Wewenang', 'Memakai jabatan/kepercayaan di luar tujuan resmi demi untung pribadi.'],
      ['Penggelapan', 'Mengambil atau memakai uang titipan/kas tanpa hak dan izin resmi.'],
      ['Manipulasi Data', 'Mengubah fakta absensi, nilai, atau laporan agar tampak benar.'],
      ['Gratifikasi Terselubung', 'Hadiah halus yang ditujukan memengaruhi keadilan keputusan.'],
    ],
    workedExample:
      'Siswa A pura-pura sakit agar bisa pulang lebih awal menonton pertandingan. Meski tidak mengambil uang, ia telah memanipulasi data kehadiran dan mengkhianati kepercayaan sekolah.',
    reflections: [
      'Mengapa menganggap "hanya uang kecil" justru berbahaya dalam membentuk karakter?',
      'Bagaimana cara melatih kebiasaan jujur saat tidak ada yang mengawasi?',
    ],
    practiceTask:
      'Analisis 1 kejadian kecil di kehidupan remaja yang sering dianggap sepele namun sebenarnya mengandung benih penyalahgunaan kepercayaan.',
  },
  {
    id: 'pak_xi_ganjil_bab2',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Penguatan 9 Nilai Integritas (XI)',
    theme: 'Internalisasi Nilai Inti, Sikap, dan Etos Kerja Remaja',
    subtitle: 'Menjadikan integritas sebagai kebiasaan otomatis bukan sekadar teori',
    palette: 'emerald',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XI · GANJIL',
    chips: ['9 Nilai KPK', 'Konsistensi', 'Karakter'],
    minutes: 40,
    objectives: [
      'Menghubungkan kesembilan nilai integritas KPK dengan tantangan kelas XI.',
      'Menunjukkan penerapan praktis nilai mandiri, sederhana, adil, peduli, dan berani.',
      'Menyusun rencana pembiasaan integritas pribadi.',
    ],
    summary:
      'Pada jenjang kelas XI, sembilan nilai integritas KPK tidak lagi cukup dihafalkan—melainkan dihidupkan dalam keputusan organisasi, proyek akademik, dan pergaulan sehari-hari.',
    sections: [
      {
        heading: '1. Jujur, Disiplin & Tanggung Jawab',
        body: 'Jujur dalam tindakan dan data akademik; disiplin menaati jadwal dan tata tertib tanpa perlu diawasi; tanggung jawab menyelesaikan amanah hingga tuntas dan berani menanggung risikonya.',
        highlights: [
          'Integritas diuji saat tidak ada CCTV atau guru yang melihat.',
          'Tepat waktu adalah disiplin paling nyata setiap pagi.',
          'Jangan melempar kesalahan kepada anggota lain.',
        ],
        caption: 'Penguatan tiga nilai inti dalam tanggung jawab siswa kelas XI.',
      },
      {
        heading: '2. Kerja Keras, Mandiri & Sederhana',
        body: 'Hargai proses belajar yang ulet (kerja keras), selesaikan kewajiban secara berdikari (mandiri), dan jaga sikap rendah hati tidak menghamburkan uang demi gaya hidup (sederhana).',
        highlights: [
          'Berdikari mencegah ketergantungan pada bantuan curang.',
          'Sederhana menjaga keuangan pribadi tetap sehat.',
          'Ulet melewati kesulitan soal atau proyek kelompok.',
        ],
        caption: 'Sinergi etos kerja keras, kemandirian, dan hidup bersahaja.',
      },
      {
        heading: '3. Adil, Peduli & Berani',
        body: 'Perlakukan semua teman setara (adil), jaga hak orang lain dan lingkungan sekitar (peduli), serta teguhkan hati menolak ajakan curang dan melaporkan pelanggaran (berani).',
        highlights: [
          'Adil menjaga keharmonisan seluruh anggota kelas.',
          'Peduli mencegah sikap apatis terhadap kerusakan sarana.',
          'Berani adalah mahkota seluruh nilai integritas.',
        ],
        caption: 'Penerapan tiga nilai sikap dalam kepemimpinan remaja.',
      },
    ],
    concepts: [
      ['Internalisasi', 'Menjadikan nilai luhur menyatu otomatis sebagai kebiasaan diri.'],
      ['Berdikari', 'Mampu berdiri di atas usaha sendiri dalam belajar maupun mengambil keputusan.'],
      ['Apatis', 'Sikap cuek/masa bodoh terhadap pelanggaran di sekitar kita.'],
      ['Amanah', 'Kepercayaan yang wajib dijaga dan ditunaikan dengan jujur.'],
    ],
    workedExample:
      'Seorang sekretaris OSIS selalu menyimpan daftar hadir asli dan notulen rapat dalam folder terbuka sehingga semua anggota dapat memantau keputusan bersama.',
    reflections: [
      'Mengapa seseorang lebih sulit bersikap sederhana dibanding disiplin?',
      'Bagaimana cara saling menguatkan nilai berani di dalam kelas?',
    ],
    practiceTask:
      'Tulis jurnal refleksi singkat berisi 3 keputusan nyata minggu ini yang mencerminkan minimal 3 nilai integritas berbeda.',
  },
  {
    id: 'pak_xi_ganjil_bab3',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Studi Kasus: Bendahara & Dana Acara',
    theme: 'Analisis Dilema Raka dan Dana Panitia Rp300.000',
    subtitle: 'Mengapa niat "nanti diganti" tetap termasuk penyalahgunaan wewenang',
    palette: 'amber',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XI · GANJIL',
    chips: ['Studi Kasus', 'Rp300.000', 'Akuntabilitas'],
    minutes: 40,
    objectives: [
      'Menganalisis nilai integritas yang dilanggar pada kasus bendahara Raka.',
      'Menjelaskan mengapa niat mengganti uang tetap termasuk penyalahgunaan amanah.',
      'Merancang mekanisme kontrol keuangan kelas yang transparan dan akuntabel.',
    ],
    summary:
      'Kasus nyata yang sering terjadi di kepanitiaan sekolah: Raka meminjam Rp300.000 dari uang kas pentas seni untuk memperbaiki ponselnya dengan niat mengganti minggu depan.',
    sections: [
      {
        heading: '1. Kisah Kasus: Bendahara dan Dana Acara Kelas',
        body: 'Raka ditunjuk sebagai bendahara panitia pentas seni kelas XI. Menjelang hari acara, Raka memakai Rp300.000 dari uang kas panitia untuk memperbaiki ponselnya yang rusak dengan niat akan menggantinya minggu depan. Namun, hingga hari acara tiba, Raka belum bisa mengganti uang tersebut sehingga konsumsi panitia terpaksa dikurangi.',
        highlights: [
          'Dana amanah dipakai untuk kepentingan pribadi tanpa izin.',
          'Akibat langsung: hak konsumsi seluruh panitia dikurangi.',
          'Niat baik di kepala tidak menggantikan pelanggaran prosedur.',
        ],
        caption: 'Kronologi studi kasus penyalahgunaan dana acara kelas sebesar Rp300.000.',
      },
      {
        heading: '2. Pertanyaan Refleksi Diskusi',
        body: '1. Nilai integritas apa saja yang dilanggar oleh Raka?\n2. Mengapa niat "akan mengganti uangnya nanti" tetap termasuk penyalahgunaan wewenang?\n3. Langkah transparan apa yang seharusnya dilakukan pengurus kelas agar pengelolaan keuangan tetap akuntabel?',
        highlights: [
          'Dilanggar: Jujur, Tanggung Jawab, Amanah, Disiplin, Adil.',
          'Pelanggaran terjadi saat dana dipakai tanpa izin pemilik sah.',
          'Prinsip kontrol: pisah uang, dua tanda tangan, cek berkala.',
        ],
        caption: 'Bedah tiga pertanyaan kunci refleksi moral bendahara.',
      },
      {
        heading: '3. Solusi Sistem Keuangan Transparan',
        body: 'Cegah kejadian serupa dengan sistem: (1) buku kas terpisah antara pribadi dan panitia, (2) pencatatan real-time disertai foto nota, (3) persetujuan ketua panitia & guru pembina untuk setiap penarikan dana, dan (4) pemeriksaan saldo mingguan bersama.',
        highlights: [
          'Sistem dua kunci (bendahara + ketua/pembina).',
          'Laporan kas terbuka tiap rapat koordinasi.',
          'Jika butuh bantuan darurat pribadi, komunikasikan jujur — bukan mengambil kas!',
        ],
        caption: 'Empat lapis pengamanan sederhana agar dana panitia selalu aman.',
      },
    ],
    concepts: [
      ['Penyalahgunaan Amanah', 'Menggunakan dana titipan untuk keperluan pribadi tanpa persetujuan sah.'],
      ['Dual Control', 'Sistem pengawasan dua orang (bendahara & ketua) pada setiap pengeluaran.'],
      ['Audit Berkala', 'Pemeriksaan rutin kecocokan saldo fisik dengan catatan buku kas.'],
      ['Hak Kolektif', 'Hak seluruh anggota panitia yang dirugikan bila dana menyusut.'],
    ],
    workedExample:
      'Jika Raka benar-benar kesulitan memperbaiki ponsel untuk tugas panitia, seharusnya ia melapor jujur ke guru pembina dan orang tua — bukan mengambil diam-diam dari kas pentas seni.',
    reflections: [
      'Bagaimana perasaanmu seandainya menjadi anggota panitia yang jatah konsumsinya dipotong akibat kasus itu?',
      'Langkah apa yang paling efektif mencegah terulangnya kasus serupa di kelasmu?',
    ],
    practiceTask:
      'Buat SOP sederhana 1 halaman "Aturan Pengelolaan Uang Kas Kelas XI" lengkap dengan format tabel buku kas masuk, keluar, saldo, dan paraf pemeriksa.',
  },

  // === KELAS XI GENAP (3 buku) ===
  {
    id: 'pak_xi_genap_bab1',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Kerja Keras, Mandiri, dan Sederhana',
    theme: 'Mengelola Diri dan Menghargai Proses yang Sah',
    subtitle: 'Menolak hasil instan dan gaya hidup di luar kemampuan',
    palette: 'teal',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XI · GENAP',
    chips: ['Kerja Keras', 'Mandiri', 'Sederhana'],
    minutes: 40,
    objectives: [
      'Memahami bahwa perilaku koruptif sering berawal dari keinginan hasil instan tanpa usaha sah.',
      'Menerapkan kerja keras, kemandirian, dan hidup sederhana di kehidupan pelajar.',
      'Mengidentifikasi pemicu gaya hidup konsumtif yang mengancam integritas.',
    ],
    summary:
      'Integritas tidak diukur dari ucapan, melainkan cara seseorang berproses dan mengelola dirinya sendiri—ulet bekerja keras, mandiri, dan bersahaja.',
    sections: [
      {
        heading: '1. Kerja Keras Menghargai Proses',
        body: 'Kerja keras berarti bersungguh-sungguh, ulet, dan menghargai proses belajar tanpa mencari jalan pintas seperti menyontek atau menyalin pekerjaan teman (copy-paste).',
        highlights: [
          'Hasil memuaskan dari usaha jujur menumbuhkan kebanggaan sejati.',
          'Jalan pintas melemahkan kemampuan berpikir kritis jangka panjang.',
          'Ulet saat menghadapi materi atau proyek menantang.',
        ],
        caption: 'Proses ulet membangun kompetensi asli, bukan sekadar nilai kertas.',
      },
      {
        heading: '2. Mandiri dalam Keputusan',
        body: 'Kemandirian adalah kemampuan berdiri di atas kaki sendiri dan tidak menggantungkan tanggung jawab pribadi kepada orang lain. Siswa mandiri siap menyelesaikan proyek maupun ujian dengan kemampuannya.',
        highlights: [
          'Siapkan materi lebih awal agar tak tergoda menyontek.',
          'Berani mengambil keputusan benar walau teman berbeda.',
          'Minta bantuan bimbingan untuk paham, bukan meminta jawaban jadi.',
        ],
        caption: 'Beda antara belajar kolaboratif sehat dan ketergantungan curang.',
      },
      {
        heading: '3. Sederhana Mencegah Keserakahan',
        body: 'Hidup bersahaja, rendah hati, dan tidak berlebihan mencegah jebakan konsumtif. Gaya hidup di luar kemampuan kerap menjadi pemicu awal seseorang tergoda mengambil hak orang lain atau memanipulasi kas.',
        highlights: [
          'Belanja sesuai kebutuhan, bukan tekanan gengsi.',
          'Menabung sebagian uang saku melatih pengendalian diri.',
          'Nilai seseorang terletak pada karakter, bukan harga barangnya.',
        ],
        caption: 'Hubungan erat kesederhanaan dengan ketahanan diri antikorupsi.',
      },
    ],
    concepts: [
      ['Hasil Instan', 'Dorongan memperoleh sukses cepat tanpa melewati usaha dan proses jujur.'],
      ['Copy-Paste', 'Menyalin karya pihak lain tanpa memahami maupun menyebut sumber.'],
      ['Hidup Bersahaja', 'Menyesuaikan pengeluaran dengan kemampuan dan kebutuhan wajar.'],
      ['Pengendalian Diri', 'Kemampuan menahan keinginan sesaat demi tujuan jangka panjang.'],
    ],
    workedExample:
      'Siswa yang menyiapkan presentasi sejak seminggu sebelumnya mampu menjelaskan materi lancar dan menjawab pertanyaan guru tanpa membaca contekan.',
    reflections: [
      'Kapan kamu merasa paling tergoda mencari jalan pintas?',
      'Bagaimana cara menikmati masa remaja dengan sederhana namun tetap bahagia?',
    ],
    practiceTask:
      'Buat catatan evaluasi pengeluaran uang saku selama 5 hari: tandai mana yang "kebutuhan" dan mana yang "keinginan gengsi".',
  },
  {
    id: 'pak_xi_genap_bab2',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Nilai Adil dan Peduli',
    theme: 'Wujud Tanggung Jawab Sosial dalam Organisasi & Masyarakat',
    subtitle: 'Menjaga hak setiap anggota tanpa diskriminasi dan sikap apatis',
    palette: 'indigo',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XI · GENAP',
    chips: ['Adil', 'Peduli', 'Anti-Apatis'],
    minutes: 40,
    objectives: [
      'Menerapkan prinsip adil dan objektif dalam pembagian tugas serta anggaran organisasi.',
      'Menunjukkan kepekaan peduli terhadap hak asasi manusia dan fasilitas bersama.',
      'Menjelaskan mengapa sikap apatis ikut menyuburkan budaya korupsi.',
    ],
    summary:
      'Dalam organisasi sekolah seperti OSIS, MPK, maupun kepanitiaan kelas, nilai adil dan peduli menjadi penjamin setiap hak terpenuhi tanpa diskriminasi.',
    sections: [
      {
        heading: '1. Adil: Objektif dan Tanpa Diskriminasi',
        body: 'Adil berarti menempatkan sesuatu pada tempatnya, tidak berat sebelah, dan objektif menilai maupun mengambil keputusan. Terlihat dari pembagian tugas merata dan penyaluran dana kegiatan tepat sesuai peruntukannya.',
        highlights: [
          'Dana kegiatan dipakai sesuai pos anggaran yang disetujui.',
          'Semua anggota diberi beban tugas proporsional.',
          'Keputusan tidak dipengaruhi kedekatan pribadi.',
        ],
        caption: 'Indikator nyata keadilan dalam kepengurusan OSIS/MPK.',
      },
      {
        heading: '2. Peduli: Melawan Sikap Apatis',
        body: 'Peduli berarti peka terhadap kondisi lingkungan sekitar, menjunjung tinggi HAM, serta berani menegur saat teman berbuat curang. Membiarkan pelanggaran karena malas ikut campur (apatis) secara tidak langsung menyuburkan budaya korupsi.',
        highlights: [
          'Diam terhadap ketidakadilan sama dengan membiarkannya tumbuh.',
          'Rawat ruang kelas, laboratorium, dan taman sekolah bersama.',
          'Laporkan kerusakan atau kecurangan melalui jalur santun.',
        ],
        caption: 'Dampak buruk sikap apatis bagi kesehatan komunitas sekolah.',
      },
      {
        heading: '3. Membangun Kepercayaan Kolektif',
        body: 'Saat pengurus adil dan anggota peduli, suasana kelas menjadi hangat, aman, dan produktif—mengurangi kecurigaan serta memperkuat solidaritas.',
        highlights: [
          'Musyawarah terbuka meredam rasa tidak adil.',
          'Apresiasi kontribusi anggota yang bekerja di balik layar.',
          'Tanggung jawab sosial dimulai dari bangku kelas.',
        ],
        caption: 'Sinergi nilai adil dan peduli membangun kepercayaan tim.',
      },
    ],
    concepts: [
      ['Adil', 'Memberikan hak dan porsi tanggung jawab sesuai aturan secara objektif.'],
      ['Peduli', 'Kepekaan bertindak nyata menjaga sesama, HAM, dan fasilitas bersama.'],
      ['Diskriminasi', 'Perlakuan tidak setara akibat prasangka atau kedekatan tertentu.'],
      ['Sikap Apatis', 'Ketidakpedulian membiarkan kecurangan terjadi di depan mata.'],
    ],
    workedExample:
      'Saat dana kegiatan tersisa setelah acara selesai, panitia yang adil mencatatnya kembali ke kas bersama untuk keperluan seluruh kelas, bukan membagikannya hanya ke pengurus inti.',
    reflections: [
      'Mengapa banyak orang lebih memilih diam daripada menegur teman yang curang?',
      'Bagaimana cara menyampaikan kritik agar diterima sebagai bentuk kepedulian?',
    ],
    practiceTask:
      'Identifikasi 1 fasilitas sekolah yang butuh kepedulian bersama dan rancang rencana aksi sederhana kelasmu untuk menjaganya.',
  },
  {
    id: 'pak_xi_genap_bab3',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Nilai Berani (Syaja’ah) & Dilema Etis',
    theme: 'Menolak Tekanan Teman dan Studi Kasus Sisa Dana Rp250.000',
    subtitle: 'Keteguhan moral menjaga amanah dan menolak gratifikasi',
    palette: 'rose',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XI · GENAP',
    chips: ['Syaja’ah', 'Dilema Etis', 'Rp250.000'],
    minutes: 40,
    objectives: [
      'Memahami keberanian moral (syaja’ah) dalam membela kebenaran.',
      'Menghadapi dilema etis ketika kebenaran berbenturan dengan tekanan pertemanan.',
      'Menyelesaikan studi kasus sisa dana LPJ Rp250.000 secara amanah, adil, dan berani.',
    ],
    summary:
      'Pribadi berintegritas sering diuji oleh dilema etis—situasi sulit ketika harus memilih membela kebenaran atau mengikuti ajakan kurang jujur dari kelompok sendiri.',
    sections: [
      {
        heading: '1. Keberanian Moral (Syaja’ah)',
        body: 'Syaja’ah adalah keberanian memerangi rasa takut demi membela kebenaran, menolak ajakan curang, dan mengakui kesalahan secara ksatria. Ini bukan keberanian kasar atau nekat, melainkan keteguhan tenang di jalan jujur.',
        highlights: [
          'Berani berkata "tidak" pada ajakan melanggar aturan.',
          'Berani mengakui kesalahan sendiri tanpa mencari kambing hitam.',
          'Berani melapor melalui saluran resmi disertai fakta.',
        ],
        caption: 'Tiga wujud nyata keberanian moral (syaja’ah) di kehidupan remaja.',
      },
      {
        heading: '2. Menjaga Amanah & Menolak Gratifikasi',
        body: 'Amanah menuntut pengelolaan dana kegiatan secara transparan dan pengembalian sisa anggaran utuh. Waspadai pula gratifikasi terselubung—hadiah kepada pengurus atau guru demi memengaruhi penilaian.',
        highlights: [
          'Sisa dana kegiatan wajib tertulis jelas pada LPJ.',
          'Tolak pemberian yang bertujuan membengkokkan aturan.',
          'Kejujuran melindungi kehormatan jangka panjangmu.',
        ],
        caption: 'Standar amanah dalam pengembalian sisa anggaran dan penolakan gratifikasi.',
      },
      {
        heading: '3. Studi Kasus Sisa Dana Rp250.000',
        body: 'Setelah pentas seni selesai, masih tersisa dana Rp250.000. Beberapa anggota panitia mengusulkan uang itu langsung dipakai makan bersama tanpa dicatat di LPJ. Berdasarkan nilai amanah, adil, dan berani: tolak usulan diam-diam tersebut, catat utuh sisa Rp250.000 di LPJ, lalu usulkan penggunaannya melalui musyawarah terbuka bersama kelas dan pembina!',
        highlights: [
          'Jangan pernah menyembunyikan sisa dana di luar LPJ.',
          'Makan bersama baru sah bila disetujui terbuka seluruh pemilik dana.',
          'Evaluasi diri: nilai mana yang paling menantang bagimu?',
        ],
        caption: 'Analisis penyelesaian dilema etis sisa dana LPJ Rp250.000.',
      },
    ],
    concepts: [
      ['Syaja’ah', 'Keberanian moral mengalahkan rasa takut demi membela kebenaran.'],
      ['Dilema Etis', 'Situasi sulit memilih antara prinsip kejujuran dan tekanan sosial.'],
      ['Ksatria', 'Berani mengakui kesalahan dan siap memperbaiki akibatnya.'],
      ['Sisa Anggaran', 'Uang kegiatan tak terpakai yang wajib tercatat resmi dalam LPJ.'],
    ],
    workedExample:
      'Kalimat asertif menghadapi usulan memakai Rp250.000 diam-diam: "Teman-teman, saya mengapresiasi kerja keras kita, tapi sisa dana tetap wajib masuk LPJ. Kalau mau syukuran, yuk kita usulkan terbuka ke wali kelas dan teman sekelas."',
    reflections: [
      'Dari lima nilai semester ini (kerja keras, mandiri, adil, peduli, berani), mana yang paling menantang untukmu?',
      'Langkah konkret apa yang membantumu tetap tenang saat menolak tekanan kelompok?',
    ],
    practiceTask:
      'Tuliskan dialog pendek (6–8 baris) antara bendahara dan anggota panitia dalam menyelesaikan dilema sisa dana Rp250.000 secara santun namun tegas.',
  },

  // === KELAS XII GANJIL (3 buku) ===
  {
    id: 'pak_xii_ganjil_bab1',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Konsep Dasar & Dampak Masif Korupsi',
    theme: 'Bentuk Tipikor, Nepotisme & Kerusakan Layanan Publik',
    subtitle: 'Bekal kritis generasi muda sebelum memasuki dunia kuliah dan kerja',
    palette: 'rose',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XII · GANJIL',
    chips: ['Bentuk Korupsi', 'Nepotisme', 'Dampak Masif'],
    minutes: 40,
    objectives: [
      'Merangkum pengertian dan bentuk korupsi termasuk nepotisme dan manipulasi lelang.',
      'Menganalisis dampak masif korupsi bagi ekonomi, kesenjangan sosial, dan demokrasi.',
      'Menumbuhkan kewaspadaan sebagai calon warga dewasa dan pekerja profesional.',
    ],
    summary:
      'Menjelang kelulusan, siswa kelas XII perlu melihat dampak masif korupsi secara utuh—bukan hanya pada angka kerugian negara, melainkan masa depan layanan publik dan keadilan sosial.',
    sections: [
      {
        heading: '1. Bentuk-Bentuk Korupsi Lengkap',
        body: 'Korupsi meliputi suap-menyuap, penggelapan dalam jabatan, pemerasan, perbuatan curang (manipulasi lelang/proyek), benturan kepentingan pengadaan, gratifikasi ilegal, serta nepotisme (mendahulukan kerabat tanpa kualifikasi sah).',
        highlights: [
          'Nepotisme merampas kesempatan pelamar yang benar-benar kompeten.',
          'Manipulasi lelang menurunkan kualitas infrastruktur umum.',
          'Semua bentuk berakar pada penyalahgunaan kepercayaan publik.',
        ],
        caption: 'Spektrum lengkap kejahatan korupsi dan nepotisme.',
      },
      {
        heading: '2. Dampak Masif bagi Bangsa',
        body: 'Korupsi menghambat pertumbuhan ekonomi, memperlebar kesenjangan sosial, merusak tatanan demokrasi dan politik, serta menurunkan mutu layanan dasar seperti pendidikan dan kesehatan yang sangat dibutuhkan rakyat.',
        highlights: [
          'Biaya layanan publik mahal tapi mutunya merosot.',
          'Kepercayaan masyarakat terhadap hukum dan lembaga terkikis.',
          'Generasi muda menanggung beban utang dan fasilitas buruk.',
        ],
        caption: 'Tiga dimensi dampak masif korupsi pada kesejahteraan nasional.',
      },
      {
        heading: '3. Kesiapan Etis Memasuki Usia Dewasa',
        body: 'Di dunia kampus maupun kerja nanti, godaan bisa hadir dalam skala lebih besar. Prinsip moral kuat yang dilatih sejak SMA adalah kompas agar kamu tidak larut dalam sistem yang rusak.',
        highlights: [
          'Pelajari aturan & prosedur resmi di tempat kuliah/kerja.',
          'Berani memilih lingkungan yang sehat dan transparan.',
          'Bawa reputasi bersih sebagai modal karier paling mahal.',
        ],
        caption: 'Jembatan karakter integritas dari bangku SMA menuju dunia profesional.',
      },
    ],
    concepts: [
      ['Nepotisme', 'Kebijakan mengutamakan keluarga/kerabat tanpa dasar kompetensi objektif.'],
      ['Manipulasi Lelang', 'Kecurangan proses tender proyek demi memenangkan pihak tertentu.'],
      ['Kesenjangan Sosial', 'Jurang ketidaksetaraan akses pendidikan, kesehatan, dan ekonomi.'],
      ['Reputasi Bersih', 'Aset kepercayaan jangka panjang yang paling berharga dalam karier.'],
    ],
    workedExample:
      'Saat melamar kerja atau beasiswa, mengikuti proses seleksi murni berdasarkan kemampuan jauh lebih bermartabat daripada menggunakan "orang dalam" (nepotisme).',
    reflections: [
      'Bagaimana nepotisme merugikan kualitas layanan rumah sakit atau sekolah?',
      'Prinsip apa yang paling ingin kamu pegang saat memasuki dunia kerja kelak?',
    ],
    practiceTask:
      'Buat esai singkat (2 paragraf) yang menganalisis dampak korupsi terhadap mutu fasilitas pendidikan di daerah.',
  },
  {
    id: 'pak_xii_ganjil_bab2',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Penguatan Nilai-Nilai Antikorupsi (XII)',
    theme: 'Jujur, Disiplin, Tanggung Jawab, Sederhana & Kerja Keras',
    subtitle: 'Membawa lima nilai inti integritas menuju dunia kampus dan kerja',
    palette: 'emerald',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XII · GANJIL',
    chips: ['Jujur & Disiplin', 'Amanah', 'Etos Kerja'],
    minutes: 35,
    objectives: [
      'Memantapkan penerapan lima nilai fokus semester ganjil kelas XII.',
      'Menghubungkan kesederhanaan dan kerja keras dengan pencegahan korupsi masa depan.',
      'Mengevaluasi kesiapan karakter menghadapi ujian akhir secara jujur.',
    ],
    summary:
      'Ujian akhir dan persiapan lulus menjadi panggung nyata penerapan lima nilai: jujur, disiplin, tanggung jawab, sederhana, dan kerja keras.',
    sections: [
      {
        heading: '1. Jujur, Disiplin & Tanggung Jawab',
        body: 'Jujur: tidak menyontek ujian dan tidak memanipulasi data tugas/absensi. Disiplin: tepat waktu dan menaati tata tertib tanpa harus diawasi. Tanggung jawab: menuntaskan amanah organisasi dan tugas kelompok hingga selesai.',
        highlights: [
          'Kejujuran dalam ujian adalah latihan integritas profesional.',
          'Disiplin tanpa pengawasan = ciri kedewasaan sejati.',
          'Selesaikan serah terima jabatan organisasi dengan rapi.',
        ],
        caption: 'Standar integritas siswa tingkat akhir menjelang kelulusan.',
      },
      {
        heading: '2. Sederhana Mencegah Gaya Hidup Berisiko',
        body: 'Membedakan kebutuhan dari keinginan mencegah perilaku konsumtif dan gengsi berlebihan yang kerap menjerumuskan pekerja muda ke utang berbahaya atau tindak korupsi.',
        highlights: [
          'Hidup sesuai kemampuan finansial saat ini.',
          'Jangan memaksakan gaya hidup demi citra media sosial.',
          'Kemandirian finansial berawal dari hidup bersahaja.',
        ],
        caption: 'Menjaga batas sehat kebutuhan vs keinginan di usia dewasa awal.',
      },
      {
        heading: '3. Kerja Keras yang Halal dan Sportif',
        body: 'Kesungguhan dan kegigihan meraih tujuan melalui cara halal, jujur, dan sportif membangun rasa percaya diri kokoh—bukan bergantung pada jalan pintas atau menyuap.',
        highlights: [
          'Prestasi jujur selalu bertahan lebih lama.',
          'Hormati proses jatuh-bangun saat mempersiapkan masa depan.',
          'Jadilah teladan bagi adik kelas di sekolah.',
        ],
        caption: 'Mentalitas kerja keras sportif menghadapi seleksi kuliah dan karier.',
      },
    ],
    concepts: [
      ['Disiplin Mandiri', 'Kepatuhan pada aturan dari kesadaran sendiri tanpa diawasi.'],
      ['Serah Terima Amanah', 'Penutupan laporan dan tanggung jawab organisasi secara tuntas.'],
      ['Cara Halal & Sportif', 'Strategi meraih cita-cita yang sah, jujur, dan menghormati pesaing.'],
      ['Integritas Ujian', 'Komitmen menyelesaikan evaluasi akademik murni dari usaha pribadi.'],
    ],
    workedExample:
      'Sebelum lulus, pengurus OSIS kelas XII membuat dokumen serah terima kas, inventaris barang, dan evaluasi kegiatan agar adik kelas melanjutkan dengan dasar bersih.',
    reflections: [
      'Warisan kebiasaan baik apa yang ingin kamu tinggalkan bagi adik kelasmu?',
      'Bagaimana caramu mempertahankan disiplin ketika nanti berada di lingkungan baru?',
    ],
    practiceTask:
      'Tuliskan "Piagam Integritas Lulusan" berisi 5 janji pribadi yang akan kamu jaga saat kuliah, kursus, bekerja, atau berwirausaha.',
  },
  {
    id: 'pak_xii_ganjil_bab3',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Keteladanan Tokoh Bangsa & Aksi Nyata',
    theme: 'Mohammad Hatta, Hoegeng, Baharuddin Lopa & Agus Salim',
    subtitle: 'Belajar integritas dari pahlawan jujur dan aksi kreatif siswa',
    palette: 'amber',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XII · GANJIL',
    chips: ['Teladan Tokoh', 'Strategi KPK', 'Karya Kreatif'],
    minutes: 45,
    objectives: [
      'Mengidentifikasi strategi pencegahan korupsi (perbaikan sistem, penegakan hukum, edukasi).',
      'Meneladani kisah kejujuran dan kesederhanaan empat tokoh nasional.',
      'Merancang aksi nyata kampanye integritas melalui karya kreatif.',
    ],
    summary:
      'Indonesia tidak kekurangan teladan kejujuran! Kisah Mohammad Hatta, Hoegeng Imam Santoso, Baharuddin Lopa, dan Haji Agus Salim membuktikan bahwa jabatan tinggi dapat dijalani dengan tangan bersih.',
    sections: [
      {
        heading: '1. Tiga Strategi Pemberantasan Korupsi',
        body: 'Pencegahan korupsi memadukan tiga jalur: perbaikan sistem (transparansi digital dan akuntabilitas), penegakan hukum tegas oleh lembaga seperti KPK, serta edukasi karakter antikorupsi sejak usia dini.',
        highlights: [
          'Sistem: tutup celah manipulasi dengan keterbukaan.',
          'Penindakan: hukum adil dan tegas menimbulkan efek jera.',
          'Edukasi: cetak generasi berkarakter jujur sejak sekolah.',
        ],
        caption: 'Trisula strategi pemberantasan korupsi: sistem, hukum, dan edukasi.',
      },
      {
        heading: '2. Empat Teladan Integritas Nasional',
        body: '• Mohammad Hatta (Bung Hatta): Wakil Presiden yang menabung lama demi sepatu Bally dan tidak pernah memakai uang negara untuk pribadi.\n• Hoegeng Imam Santoso: Kapolri legendaris yang jujur, menolak suap dan fasilitas mewah.\n• Baharuddin Lopa: Jaksa tegas yang mencatat pemakaian bensin dinas secara disiplin.\n• Haji Agus Salim: Diplomat jenius yang hidup sangat sederhana di rumah kontrakan.',
        highlights: [
          'Bung Hatta: memisahkan ketat uang negara dan uang pribadi.',
          'Hoegeng: menolak suap meski menghadapi tekanan tinggi.',
          'Baharuddin Lopa & Agus Salim: sederhana hingga akhir hayat.',
        ],
        caption: 'Galeri empat tokoh besar Indonesia penjaga kejujuran dan kesederhanaan.',
      },
      {
        heading: '3. Aksi Nyata Pelajar',
        body: 'Wujudkan kecintaan pada kejujuran lewat karya kreatif—poster digital, esai, video pendek—dan keberanian melaporkan indikasi penyimpangan di sekitar sesuai prosedur resmi.',
        highlights: [
          'Gunakan media sosial untuk menyebarkan inspirasi integritas.',
          'Laporkan pelanggaran secara aman dengan bukti objektif.',
          'Mulai dari lingkaran kecil: kelas, ekskul, dan keluarga.',
        ],
        caption: 'Kanal kreatif siswa mengampanyekan nilai antikorupsi.',
      },
    ],
    concepts: [
      ['Trisula KPK', 'Pendekatan pendidikan, pencegahan sistem, dan penindakan hukum.'],
      ['Mohammad Hatta', 'Proklamator dan teladan pemisahan ketat keuangan negara dan pribadi.'],
      ['Hoegeng', 'Kapolri teladan yang dikenal jujur, sederhana, dan antikorupsi.'],
      ['Baharuddin Lopa', 'Penegak hukum tegas yang menjaga disiplin tinggi atas fasilitas negara.'],
    ],
    workedExample:
      'Kisah inspiratif Bung Hatta: saat diminta mengambil sisa uang perjalanan dinas yang tersisa, beliau menolak tegas karena uang itu adalah milik negara yang wajib dikembalikan.',
    reflections: [
      'Tokoh mana dari keempat pahlawan tersebut yang paling menyentuh hatimu? Mengapa?',
      'Bagaimana kisah mereka membantah anggapan bahwa "jujur itu sulit maju"?',
    ],
    practiceTask:
      'Buat profil mini poster (atau ringkasan 1 paragraf + 3 kutipan nilai) tentang satu dari empat tokoh antikorupsi nasional untuk dipajang di mading kelas.',
  },

  // === KELAS XII GENAP (3 buku) ===
  {
    id: 'pak_xii_genap_bab1',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Memahami Korupsi & Perilaku Koruptif (XII)',
    theme: 'Ringkasan Kritis Sebelum Memasuki Masyarakat',
    subtitle: 'Etimologi, bentuk tindak pidana, dan contoh sehari-hari di sekolah',
    palette: 'rose',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XII · GENAP',
    chips: ['Corruptio', 'Tipikor', 'Refleksi'],
    minutes: 35,
    objectives: [
      'Mereview secara utuh konsep korupsi dan tindak pidananya.',
      'Mewaspadai penyalahgunaan wewenang di dunia kampus, kerja, maupun organisasi.',
      'Menghubungkan kebiasaan sekolah dengan risiko perilaku koruptif dewasa.',
    ],
    summary:
      'Bab penguatan akhir ini merangkum kembali arti korupsi (corruptio) dan bentuk perilaku koruptif agar siswa lulus dengan kepekaan etis yang tajam.',
    sections: [
      {
        heading: '1. Penguatan Bentuk Tindak Korupsi',
        body: 'Ingat selalu enam–tujuh bentuk utama: suap-menyuap, penggelapan anggaran, pemerasan, perbuatan curang, benturan kepentingan dalam pengadaan, gratifikasi, dan nepotisme.',
        highlights: [
          'Korupsi selalu melibatkan penyalahgunaan wewenang/kepercayaan.',
          'Bentuknya beragam dari uang tunai hingga konflik kepentingan.',
          'Kenali lebih dini agar tidak terjebak menjadi pelaku pasif.',
        ],
        caption: 'Rangkuman cepat bentuk-bentuk tindak pidana korupsi.',
      },
      {
        heading: '2. Perilaku Koruptif Sehari-hari',
        body: 'Di sekolah muncul sebagai menyontek, titip absen, korupsi waktu, atau menyalahgunakan dana kas kelas/koperasi siswa/buku tahunan. Di masyarakat nanti, bentuknya hanya berganti skala lebih besar jika tak diputus sekarang.',
        highlights: [
          'Dana buku tahunan dan koperasi siswa rawan jika tak diawasi.',
          'Transparansi penuh melindungi semua panitia dari salah paham.',
          'Jujur sejak kecil melatih refleks menolak suap saat dewasa.',
        ],
        caption: 'Garis penghubung kebiasaan sekolah dengan integritas di masyarakat.',
      },
      {
        heading: '3. Mencegah Lebih Baik daripada Mengobati',
        body: 'Sebelum menandatangani surat, menerima hadiah, atau mengelola uang bersama, biasakan tiga cek singkat: Apakah legal? Apakah adil? Apakah saya nyaman jika seluruh publik mengetahuinya?',
        highlights: [
          'Uji legalitas aturan tertulis.',
          'Uji keadilan bagi pihak lain.',
          'Uji keterbukaan (tes koran pagi).',
        ],
        caption: 'Tiga pertanyaan uji cepat sebelum mengambil keputusan penting.',
      },
    ],
    concepts: [
      ['Tes Keterbukaan', 'Uji etis: apakah tindakanmu tetap layak jika diketahui umum?'],
      ['Dana Buku Tahunan', 'Dana bersama kelas XII yang wajib dikelola transparan berbukti.'],
      ['Koperasi Siswa', 'Sarana belajar wirausaha sekaligus latihan kejujuran pembukuan.'],
      ['Refleks Integritas', 'Kebiasaan spontan menolak curang karena telah terlatih lama.'],
    ],
    workedExample:
      'Sebelum membeli jaket angkatan, panitia menampilkan 3 penawaran harga vendor di grup kelas sehingga semua siswa tahu pemilihan berdasarkan kualitas dan harga terbaik.',
    reflections: [
      'Di kegiatan kelas XII mana transparansi paling terasa manfaatnya?',
      'Bagaimana tes keterbukaan membantu mencegah keputusan gegabah?',
    ],
    practiceTask:
      'Tuliskan 3 cek etis pribadimu saat nanti mengelola keuangan bersama di kampus, tempat kerja, atau komunitas.',
  },
  {
    id: 'pak_xii_genap_bab2',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Kompas 9 Nilai Integritas KPK (XII)',
    theme: 'Penerapan Utuh Aspek Inti, Sikap, dan Etos Kerja',
    subtitle: 'Menjadikan anti-hedonisme dan kejujuran sebagai gaya hidup dewasa',
    palette: 'teal',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XII · GENAP',
    chips: ['Inti', 'Sikap', 'Anti-Hedonisme'],
    minutes: 35,
    objectives: [
      'Mengintegrasikan sembilan nilai KPK dalam persiapan transisi lulus SMA.',
      'Menghindari gaya hidup mewah berlebihan (hedonisme) yang memicu korupsi.',
      'Menyusun rencana keseimbangan etos kerja, sikap sosial, dan integritas diri.',
    ],
    summary:
      'Sembilan nilai KPK menjadi kompas seumur hidup saat melangkah ke gerbang kedewasaan: jujur-disiplin-tanggung jawab, adil-berani-peduli, serta kerja keras-mandiri-sederhana.',
    sections: [
      {
        heading: '1. Aspek Inti: Jujur, Disiplin, Tanggung Jawab',
        body: 'Lurus hati tanpa curang, taat pada aturan dan waktu, serta amanah menuntaskan setiap kewajiban—inilah ciri profesional yang dicari setiap kampus dan perusahaan.',
        highlights: [
          'Kredibilitas dibangun bertahun-tahun, runtuh dalam satu kebohongan.',
          'Tepat waktu meningkatkan kepercayaan tim kerja.',
          'Tanggung jawab mencakup keberanian mengevaluasi kesalahan.',
        ],
        caption: 'Tiga modal karakter utama bagi calon mahasiswa dan pekerja.',
      },
      {
        heading: '2. Aspek Sikap: Adil, Berani, Peduli',
        body: 'Tidak memihak atau merampas hak orang lain, berani menolak kecurangan dan melapor secara bertanggung jawab, serta peka terhadap kondisi sekitar.',
        highlights: [
          'Berpihak pada aturan yang benar, bukan sekadar teman dekat.',
          'Keberanian tenang menginspirasi orang lain ikut jujur.',
          'Kepedulian menjaga ruang publik tetap bersih dan manusiawi.',
        ],
        caption: 'Tiga nilai sikap untuk hidup bermasyarakat yang sehat.',
      },
      {
        heading: '3. Aspek Etos Kerja: Lawan Hedonisme',
        body: 'Meraih prestasi lewat kerja keras tanpa jalan pintas, mandiri menghadapi masalah, dan bersahaja menolak hedonisme (hidup mewah berlebihan) yang kerap memicu tindakan koruptif.',
        highlights: [
          'Hedonisme membuat penghasilan berapa pun selalu terasa kurang.',
          'Kesederhanaan memberi ketenangan batin dan kebebasan finansial.',
          'Mandiri membuatmu tangguh menghadapi tantangan hidup baru.',
        ],
        caption: 'Pentingnya nilai sederhana membentengi diri dari hedonisme.',
      },
    ],
    concepts: [
      ['Hedonisme', 'Pandangan hidup yang mengejar kesenangan dan kemewahan berlebihan.'],
      ['Kredibilitas', 'Tingkat kepercayaan pihak lain pada kejujuran dan kompetensimu.'],
      ['Kompas Moral', 'Nilai inti yang menuntun keputusan benar di situasi sulit.'],
      ['Etos Kerja', 'Semangat kerja jujur, tekun, mandiri, dan tidak berlebihan.'],
    ],
    workedExample:
      'Seorang lulusan baru dengan gaji pertama memutuskan menyisihkan tabungan dan dana darurat sebelum membeli barang hiburan—bukti nyata nilai sederhana dan mandiri.',
    reflections: [
      'Bagaimana hedonisme bisa memicu godaan korupsi pada orang bergaji tinggi sekalipun?',
      'Nilai KPK mana yang ingin kamu jadikan motto hidup pribadi?',
    ],
    practiceTask:
      'Buat peta pikiran (mind map) 9 Nilai Integritas KPK beserta 1 contoh aplikasi nyata untuk kehidupan kuliah/kerja masa depanmu.',
  },
  {
    id: 'pak_xii_genap_bab3',
    subjectName: 'Pendidikan Antikorupsi',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Pelopor Antikorupsi: Speak Up & Kontrol Sosial',
    theme: 'Membangun Budaya Jujur, Berani Bersuara & Kampanye Kreatif',
    subtitle: 'Menjadi warga muda yang aktif mengawasi dan memberi teladan',
    palette: 'indigo',
    motif: 'antikorupsi_integrity',
    eyebrow: 'ANTIKORUPSI XII · GENAP',
    chips: ['Speak Up', 'Kontrol Sosial', 'Pelopor'],
    minutes: 40,
    objectives: [
      'Memahami peran pelopor antikorupsi di lingkungan kuliah, kerja, dan masyarakat.',
      'Mengetahui prinsip aman dan objektif saat berani bersuara (speak up).',
      'Menyusun bentuk kontrol sosial yang konstruktif melalui karya dan diskusi.',
    ],
    summary:
      'Pelajar kelas XII diharapkan bukan hanya menghindari curang, melainkan siap menjadi pelopor: menolak gratifikasi kecil, berani bersuara dengan bukti objektif, dan menjalankan kontrol sosial.',
    sections: [
      {
        heading: '1. Membangun Budaya Jujur & Menolak Gratifikasi',
        body: 'Mulai dari lingkaran sendiri dengan membiasakan transparansi dana kegiatan dan menolak gratifikasi kecil (misal hadiah untuk lolos seleksi). Konsistensi kecil melahirkan budaya bersih besar.',
        highlights: [
          'Jangan memberi maupun menerima imbalan tidak sah.',
          'Budayakan tanda terima jelas pada transaksi bersama.',
          'Dukung kawan yang memilih jalur jujur.',
        ],
        caption: 'Langkah konkret membangun ekosistem jujur di komunitas baru.',
      },
      {
        heading: '2. Berani Bersuara (Speak Up) dengan Bukti',
        body: 'Jika menemukan penyimpangan nyata, laporkan melalui saluran pengaduan resmi (seperti pembina sekolah, inspektorat, kanal aduan resmi, atau KPK) dengan bukti objektif—bukan menyebar gosip tanpa dasar.',
        highlights: [
          'Kumpulkan fakta, tanggal, dan bukti valid terlebih dahulu.',
          'Gunakan kanal pengaduan resmi agar terlindungi dan tertindaklanjuti.',
          'Hindari tuduhan emosional atau pencemaran nama baik.',
        ],
        caption: 'Etika dan prosedur aman melaporkan dugaan penyimpangan.',
      },
      {
        heading: '3. Kontrol Sosial yang Kreatif',
        body: 'Suarakan nilai integritas melalui poster edukatif, esai opini, video pendek, atau diskusi kelompok di kampus dan lingkungan rumah. Masyarakat yang melek dan peduli mempersempit ruang gerak korupsi.',
        highlights: [
          'Media kreatif membuat pesan antikorupsi mudah dipahami.',
          'Diskusi sehat menumbuhkan kesadaran bersama.',
          'Masa depan Indonesia bersih ada di tangan generasi muda!',
        ],
        caption: 'Kontrol sosial positif generasi muda demi Indonesia berintegritas.',
      },
    ],
    concepts: [
      ['Speak Up', 'Keberanian melaporkan kecurangan secara objektif melalui jalur resmi.'],
      ['Kontrol Sosial', 'Peran aktif warga mengawasi dan mengingatkan demi kebaikan umum.'],
      ['Whistleblower', 'Pelapor pelanggaran beritikad baik yang berhak atas perlindungan hukum.'],
      ['Bukti Objektif', 'Data, dokumen, atau foto faktual yang mendukung suatu laporan.'],
    ],
    workedExample:
      'Saat menemukan iuran tak jelas di sebuah komunitas, tanyakan rincian penggunaan anggaran secara sopan di forum resmi — contoh kontrol sosial yang dewasa dan membangun.',
    reflections: [
      'Mengapa laporan berbasis bukti lewat jalur resmi jauh lebih kuat daripada unggahan viral tanpa verifikasi?',
      'Aksi pelopor kecil apa yang akan kamu mulai begitu lulus dari SMAN 2 Buay Bahuga?',
    ],
    practiceTask:
      'Rancang satu karya mini (naskah video pendek 60 detik atau konsep poster digital) bertema "Speak Up untuk Indonesia Bersih".',
  },
]);
