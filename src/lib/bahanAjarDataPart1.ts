import type { BahanAjarSeedEntry } from './bahanAjarTypes';

/**
 * Bank Acuan Bahan Ajar Kurikulum Merdeka SMA — Bagian 1 (Mata Pelajaran 1–9).
 * Setiap mata pelajaran memiliki 2 modul bacaan lengkap siap pakai (Semester Ganjil & Genap).
 */
export const BAHAN_AJAR_PART_1: Record<string, BahanAjarSeedEntry> = {
  'Pendidikan Agama Islam': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Kompetisi dalam Kebaikan, Etos Kerja, dan Syu’abul Iman',
        semester: 'Ganjil',
        estimatedMinutes: 35,
        learningObjectives: [
          'Memahami pesan QS. Al-Maidah ayat 48 tentang fastabiqul khairat (berlomba dalam kebaikan).',
          'Mengaitkan etos kerja disiplin dengan cabang keimanan (syu’abul iman) dalam kehidupan pelajar.',
          'Menerapkan sikap jujur, amanah, dan muraqabah di lingkungan sekolah maupun rumah.',
        ],
        summary:
          'Al-Qur’an mendorong setiap muslim untuk tidak pasif, melainkan aktif berlomba dalam kebaikan disertai niat ikhlas. Di sekolah, semangat ini tampak dari kejujuran saat ujian, ketekunan belajar, dan kesediaan membantu teman.',
        sections: [
          {
            heading: '1. Makna Fastabiqul Khairat',
            body: 'Perintah fastabiqul khairat dalam QS. Al-Maidah: 48 menegaskan bahwa perbedaan pandangan tidak seharusnya memicu permusuhan. Sebaliknya, setiap insan diajak menunjukkan kontribusi terbaik melalui ilmu, akhlak, dan amal nyata yang bermanfaat bagi sesama.',
          },
          {
            heading: '2. Etos Kerja dan Disiplin Pelajar',
            body: 'QS. At-Taubah: 105 mengingatkan bahwa setiap usaha yang dilakukan akan dilihat dan dinilai. Pelajar ber-etos kerja tinggi menghargai waktu, menyelesaikan tugas tepat waktu, bekerja sama secara sehat, dan tidak menunda kewajiban belajar.',
          },
          {
            heading: '3. Muraqabah sebagai Pengendali Diri',
            body: 'Salah satu wujud cabang keimanan adalah muraqabah, yaitu kesadaran bahwa Allah Swt. selalu mengawasi setiap tindakan. Kesadaran ini melahirkan integritas tinggi sehingga seorang pelajar tetap jujur meskipun tidak ada guru yang mengawasi.',
          },
        ],
        keyConcepts: [
          { term: 'Fastabiqul Khairat', definition: 'Berlomba-lomba dalam melakukan kebaikan dengan penuh keikhlasan.' },
          { term: 'Syu’abul Iman', definition: 'Cabang-cabang keimanan yang meliputi keyakinan hati, ucapan lisan, dan amal perbuatan.' },
          { term: 'Muraqabah', definition: 'Sikap merasa selalu diawasi Allah Swt. sehingga menjaga kejujuran di mana saja.' },
        ],
        workedExample:
          'Contoh penerapan: Saat menemukan dompet di halaman sekolah, siswa segera menyerahkannya ke guru piket tanpa mengambil isinya. Tindakan ini menggabungkan amanah, muraqabah, dan berlomba dalam kebaikan.',
        reflectionQuestions: [
          'Sebutkan dua kebiasaan baik di kelas yang mencerminkan semangat fastabiqul khairat!',
          'Mengapa kesadaran muraqabah dapat mencegah perilaku menyontek saat ujian?',
        ],
        practiceTask:
          'Buat jadwal komitmen belajar dan kebaikan selama 7 hari (masing-masing 1 target ibadah, 1 target belajar, dan 1 aksi membantu sesama).',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Prinsip Muamalah Adil, Zakat, dan Solidaritas Sosial',
        semester: 'Genap',
        estimatedMinutes: 35,
        learningObjectives: [
          'Menjelaskan prinsip keadilan dan kerelaan (an-taradhin) dalam transaksi muamalah.',
          'Mengidentifikasi larangan riba dan gharar serta dampaknya bagi kehidupan ekonomi.',
          'Menunjukkan peran zakat, infak, dan sedekah dalam mengurangi kesenjangan sosial.',
        ],
        summary:
          'Islam tidak hanya mengatur ibadah ritual, tetapi juga etika bertransaksi dan berbagi harta. Kejujuran dalam jual beli serta kepedulian lewat zakat membangun masyarakat yang adil dan saling menopang.',
        sections: [
          {
            heading: '1. Kejujuran dan Kerelaan dalam Jual Beli',
            body: 'Transaksi ekonomi yang sah harus bebas dari paksaan, penipuan, dan ketidakjelasan (gharar). Penjual wajib menjelaskan kondisi barang secara jujur, termasuk jika terdapat kekurangan kecil, agar kedua belah pihak saling rida.',
          },
          {
            heading: '2. Menjauhi Praktik Riba',
            body: 'Riba dilarang karena membebankan tambahan tidak adil yang dapat menjerat pihak lemah. Dalam dunia modern, literasi keuangan syariah membantu masyarakat memilih akad jual beli, bagi hasil (mudharabah), atau kerja sama yang transparan.',
          },
          {
            heading: '3. Zakat dan Pemberdayaan Masyarakat',
            body: 'Zakat fitrah dan zakat mal membersihkan harta sekaligus menumbuhkan empati sosial. Penyaluran zakat yang produktif mampu membantu mustahik bangkit menjadi mandiri secara ekonomi.',
          },
        ],
        keyConcepts: [
          { term: 'Gharar', definition: 'Ketidakjelasan dalam akad atau objek transaksi yang berpotensi merugikan salah satu pihak.' },
          { term: 'An-Taradhin', definition: 'Saling rida atau sepakat tanpa paksaan dalam transaksi jual beli.' },
          { term: 'Mustahik', definition: 'Delapan golongan yang berhak menerima penyaluran zakat sesuai tuntunan Al-Qur’an.' },
        ],
        workedExample:
          'Contoh kasus: Pelajar membuka usaha minuman di bazar sekolah dengan menuliskan harga dan komposisi secara jujur, lalu menyisihkan sebagian laba untuk kas sosial kelas.',
        reflectionQuestions: [
          'Apa risiko transaksi daring yang menyembunyikan informasi barang dari sudut pandang etika muamalah?',
          'Bagaimana peran infak sekolah dalam menumbuhkan solidaritas antar siswa?',
        ],
        practiceTask:
          'Tuliskan ringkasan 1 paragraf tentang ide kegiatan berbagi (infak/sedekah produktif) yang bisa dijalankan oleh kelas Anda.',
      },
    ],
  },

  'Pendidikan Agama Kristen': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Pertumbuhan Rohani, Nilai Kasih, dan Pengampunan',
        semester: 'Ganjil',
        estimatedMinutes: 30,
        learningObjectives: [
          'Memahami makna pertumbuhan pribadi Kristen menuju kedewasaan iman.',
          'Menjelaskan nilai kasih (agape) dan pengampunan dalam relasi sehari-hari.',
          'Menerapkan resolusi konflik secara damai dan penuh hormat di sekolah.',
        ],
        summary:
          'Kedewasaan iman tidak diukur dari usia semata, melainkan dari buah karakter seperti kasih, kesabaran, penguasaan diri, dan kesediaan mengampuni sesama yang bersalah.',
        sections: [
          {
            heading: '1. Bertumbuh dalam Karakter Kristiani',
            body: 'Masa remaja adalah waktu strategis untuk membentuk kebiasaan berpikir kritis dan hati yang peduli. Pertumbuhan rohani terlihat saat seseorang mampu mengambil keputusan benar walaupun berbeda dari tekanan teman sebaya.',
          },
          {
            heading: '2. Kasih Tanpa Syarat (Agape)',
            body: 'Kasih agape mendorong seseorang menghormati martabat setiap manusia tanpa membeda-bedakan latar belakang suku, agama, maupun status sosial.',
          },
          {
            heading: '3. Mengampuni dan Memulihkan Relasi',
            body: 'Pengampunan bukan berarti membenarkan kesalahan, melainkan membebaskan hati dari dendam agar pemulihan hubungan dan kedamaian dapat terwujud.',
          },
        ],
        keyConcepts: [
          { term: 'Agape', definition: 'Kasih tulus tanpa pamrih yang mengutamakan kebaikan sesama.' },
          { term: 'Buah Roh', definition: 'Wujud karakter positif seperti kasih, sukacita, damai sejahtera, kesabaran, dan penguasaan diri.' },
          { term: 'Rekonsiliasi', definition: 'Proses pemulihan hubungan yang retak melalui dialog dan pengampunan.' },
        ],
        workedExample:
          'Contoh nyata: Ketika terjadi salah paham dalam kerja kelompok, siswa memilih berdialog tenang, mendengarkan alasan teman, dan meminta maaf lebih dulu demi kebaikan bersama.',
        reflectionQuestions: [
          'Sikap apa yang paling menantang Anda terapkan ketika menghadapi teman yang berbeda pendapat?',
          'Mengapa pengampunan penting bagi kesehatan mental dan kedamaian kelas?',
        ],
        practiceTask:
          'Tuliskan satu pengalaman ketika Anda memaafkan atau dimaafkan, lalu sebutkan pelajaran berharga yang diperoleh.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Keadilan, Tanggung Jawab Sosial, dan Pelestarian Alam',
        semester: 'Genap',
        estimatedMinutes: 30,
        learningObjectives: [
          'Menjelaskan panggilan menjaga keutuhan ciptaan dan lingkungan hidup.',
          'Mengidentifikasi tindakan nyata remaja dalam mewujudkan keadilan sosial di sekolah.',
          'Merancang aksi kepedulian lingkungan berbasis kelas.',
        ],
        summary:
          'Iman yang hidup tampak dari kepedulian terhadap sesama dan tanggung jawab merawat bumi sebagai rumah bersama. Pelajar dapat memulai dari langkah kecil seperti hemat energi dan mengurangi sampah plastik.',
        sections: [
          {
            heading: '1. Merawat Bumi sebagai Tanggung Jawab Moral',
            body: 'Alam merupakan anugerah yang wajib dikelola secara bijak, bukan dieksploitasi berlebihan. Kebiasaan membuang sampah pada tempatnya dan menanam pohon adalah bagian dari ibadah sosial.',
          },
          {
            heading: '2. Menolak Perundungan dan Ketidakadilan',
            body: 'Setiap siswa berhak merasa aman dan dihargai di sekolah. Berani membela teman yang dirundung serta memperlakukan semua orang setara adalah wujud nyata keadilan.',
          },
          {
            heading: '3. Melayani dengan Talenta',
            body: 'Setiap pelajar memiliki talenta unik—baik akademik, seni, olahraga, maupun kepemimpinan—yang dapat dipakai untuk melayani dan memajukan komunitas sekolah.',
          },
        ],
        keyConcepts: [
          { term: 'Penatalayanan', definition: 'Tanggung jawab mengelola dan merawat ciptaan serta talenta secara bijaksana.' },
          { term: 'Solidaritas', definition: 'Rasa senasib sepenanggungan yang diwujudkan lewat tindakan menolong nyata.' },
        ],
        workedExample:
          'Contoh aksi: Siswa membawa botol minum isi ulang (tumbler) setiap hari ke sekolah untuk mengurangi sampah plastik sekali pakai di kantin.',
        reflectionQuestions: [
          'Talenta apa yang Anda miliki dan bagaimana memanfaatkannya untuk kebaikan kelas?',
          'Langkah sederhana apa yang bisa dimulai minggu ini untuk menjaga kebersihan sekolah?',
        ],
        practiceTask:
          'Rancang poster teks kampanye 3 kalimat tentang menjaga kebersihan dan sikap saling menghormati di sekolah.',
      },
    ],
  },

  'Pendidikan Agama Katolik': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Mengenal Jati Diri, Hati Nurani, dan Martabat Pribadi',
        semester: 'Ganjil',
        estimatedMinutes: 30,
        learningObjectives: [
          'Menghargai keunikan diri sendiri sebagai pribadi yang bermartabat.',
          'Memahami fungsi hati nurani dalam mengambil keputusan etis sehari-hari.',
          'Menunjukkan sikap menghormati martabat sesama di lingkungan sekolah.',
        ],
        summary:
          'Setiap pribadi memiliki keunikan, kelebihan, dan keterbatasan yang patut disyukuri. Mendidik hati nurani dengan nilai kebenaran membantu remaja membuat pilihan yang bertanggung jawab.',
        sections: [
          {
            heading: '1. Keunikan dan Penerimaan Diri',
            body: 'Tidak ada manusia yang diciptakan sama persis. Menerima diri apa adanya sambil terus mengembangkan potensi membuat pelajar percaya diri tanpa merendahkan orang lain.',
          },
          {
            heading: '2. Peran Hati Nurani',
            body: 'Hati nurani adalah suara batin yang menuntun seseorang memilih kebaikan dan menghindari keburukan. Hati nurani perlu terus dibina melalui pendidikan, refleksi, dan teladan yang baik.',
          },
          {
            heading: '3. Menghargai Martabat Sesama',
            body: 'Kesadaran bahwa setiap orang bernilai mendorong kita menolak sikap diskriminasi, ejekan, maupun perundungan fisik dan digital.',
          },
        ],
        keyConcepts: [
          { term: 'Hati Nurani', definition: 'Pertimbangan batin rasional dan moral untuk menentukan baik atau buruknya suatu tindakan.' },
          { term: 'Martabat Pribadi', definition: 'Nilai luhur yang melekat pada setiap manusia sejak lahir.' },
        ],
        workedExample:
          'Contoh: Saat diajak menyebarkan rumor tentang teman di media sosial, hati nurani mengingatkan agar berhenti dan memilih menjaga nama baik sesama.',
        reflectionQuestions: [
          'Apa tiga kekuatan positif dalam diri Anda yang patut dikembangkan tahun ini?',
          'Bagaimana cara melatih hati nurani agar peka terhadap kebenaran?',
        ],
        practiceTask:
          'Tuliskan refleksi singkat tentang satu keputusan baik yang pernah Anda ambil berdasarkan suara hati nurani.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Dialog Antarumat, Persaudaraan Sejati, dan Ekologi',
        semester: 'Genap',
        estimatedMinutes: 30,
        learningObjectives: [
          'Menjelaskan pentingnya dialog dan kerja sama dalam masyarakat majemuk.',
          'Mengaitkan semangat persaudaraan sejati dengan kerukunan di sekolah.',
          'Menunjukkan kepedulian ekologis dalam kehidupan sehari-hari.',
        ],
        summary:
          'Di tengah keberagaman Indonesia, sikap saling menghormati, mendengar dengan empati, dan bekerja sama dalam aksi kemanusiaan menjadi fondasi persaudaraan sejati.',
        sections: [
          {
            heading: '1. Dialog dalam Keberagaman',
            body: 'Dialog sejati tidak bertujuan mencari pemenang, melainkan membangun saling pengertian. Sikap terbuka memperkaya wawasan dan mempererat persahabatan.',
          },
          {
            heading: '2. Persaudaraan dan Kepedulian Sosial',
            body: 'Semangat bela rasa (solidaritas) tampak dari kesediaan hadir dan membantu teman yang mengalami kesulitan belajar atau musibah keluarga.',
          },
          {
            heading: '3. Menjaga Rumah Bersama',
            body: 'Merawat lingkungan hidup adalah ungkapan kasih kepada generasi mendatang. Hemat air, listrik, dan mengurangi sampah merupakan aksi nyata pelajar.',
          },
        ],
        keyConcepts: [
          { term: 'Bela Rasa', definition: 'Kepekaan ikut merasakan kesulitan sesama yang mendorong tindakan membantu.' },
          { term: 'Ekologi Integral', definition: 'Pandangan bahwa kepedulian lingkungan berkaitan erat dengan keadilan dan kesejahteraan sosial.' },
        ],
        workedExample:
          'Contoh: OSIS dan seluruh kelas bekerja sama melakukan bakti sosial membersihkan lingkungan sekolah dan sekitar tanpa membedakan latar belakang.',
        reflectionQuestions: [
          'Mengapa sikap mendengar menjadi kunci keberhasilan dialog?',
          'Apa satu kebiasaan ramah lingkungan yang paling mudah dilakukan di rumah Anda?',
        ],
        practiceTask:
          'Susun 3 gagasan kerja sama lintas kelas untuk mempererat kerukunan dan kepedulian sosial di SMAN 2 Buay Bahuga.',
      },
    ],
  },

  'Pendidikan Agama Buddha': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Empat Kebenaran Mulia dan Jalan Mulia Berunsur Delapan',
        semester: 'Ganjil',
        estimatedMinutes: 30,
        learningObjectives: [
          'Memahami secara garis besar Empat Kebenaran Mulia dalam kehidupan remaja.',
          'Menjelaskan penerapan Ucapan Benar, Perbuatan Benar, dan Perhatian Benar.',
          'Mengelola emosi serta stres belajar secara sehat.',
        ],
        summary:
          'Ajaran tentang sebab-akibat dan keseimbangan batin membantu pelajar mengenali sumber masalah, menghindari ucapan menyakitkan, serta melatih fokus dan ketenangan saat belajar.',
        sections: [
          {
            heading: '1. Memahami Sebab dan Akibat (Hukum Karma)',
            body: 'Setiap niat dan tindakan menimbulkan akibat. Kebiasaan jujur, rajin, dan ramah menumbuhkan kebahagiaan serta kepercayaan dari lingkungan sekitar.',
          },
          {
            heading: '2. Etika Ucapan dan Perbuatan Benar',
            body: 'Ucapan benar berarti menghindari kebohongan, gosip, kata kasar, dan fitnah. Perbuatan benar terwujud dalam sikap menghormati hak, barang, dan perasaan orang lain.',
          },
          {
            heading: '3. Melatih Perhatian Penuh (Sati)',
            body: 'Kesadaran penuh membantu siswa fokus saat mendengarkan penjelasan guru, menenangkan diri ketika cemas menghadapi ujian, dan berpikir jernih sebelum bereaksi.',
          },
        ],
        keyConcepts: [
          { term: 'Sati', definition: 'Perhatian penuh atau kesadaran jernih terhadap pikiran, ucapan, dan tindakan saat ini.' },
          { term: 'Metta', definition: 'Cinta kasih universal yang tulus kepada semua makhluk.' },
          { term: 'Karuna', definition: 'Welas asih atau keinginan tulus untuk meringankan penderitaan sesama.' },
        ],
        workedExample:
          'Contoh: Sebelum membalas komentar negatif di grup kelas, siswa menarik napas dalam beberapa detik dan memilih merespons dengan sopan atau berdiskusi langsung.',
        reflectionQuestions: [
          'Bagaimana dampak ucapan yang ramah terhadap suasana belajar di kelas?',
          'Mengapa melatih perhatian penuh membantu meningkatkan kualitas belajar?',
        ],
        practiceTask:
          'Lakukan latihan pernapasan tenang 3 menit sebelum belajar selama 3 hari berturut-turut, lalu catat perubahan fokus Anda.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Brahmavihara: Cinta Kasih, Welas Asih, Simpati, dan Keseimbangan Batin',
        semester: 'Genap',
        estimatedMinutes: 30,
        learningObjectives: [
          'Membedakan nilai Metta, Karuna, Mudita, dan Upekkha.',
          'Menerapkan rasa ikut berbahagia atas prestasi teman (Mudita).',
          'Menumbuhkan kerukunan dan toleransi dalam kehidupan bermasyarakat.',
        ],
        summary:
          'Keempat sifat luhur (Brahmavihara) melatih hati agar tidak iri, mudah berempati, dan tetap tenang menghadapi pujian maupun kritik.',
        sections: [
          {
            heading: '1. Menumbuhkan Rasa Ikut Berbahagia (Mudita)',
            body: 'Ketika teman meraih prestasi, sikap Mudita membuat kita memberi selamat dengan tulus dan menjadikannya motivasi positif, bukan rasa iri.',
          },
          {
            heading: '2. Keseimbangan Batin (Upekkha)',
            body: 'Upekkha membantu pelajar tetap rendah hati saat berhasil dan tidak mudah putus asa saat hasil belum sesuai harapan.',
          },
        ],
        keyConcepts: [
          { term: 'Mudita', definition: 'Sikap ikut berbahagia atas keberhasilan dan kebahagiaan orang lain.' },
          { term: 'Upekkha', definition: 'Keseimbangan batin dalam menghadapi suka maupun duka.' },
        ],
        workedExample:
          'Contoh: Saat nilai teman lebih tinggi, kita mengucapkan selamat dan mengajaknya belajar bersama untuk memahami materi yang masih sulit.',
        reflectionQuestions: [
          'Mengapa sikap Mudita memperkuat persahabatan di kelas?',
          'Bagaimana cara menjaga keseimbangan batin saat menghadapi kegagalan kecil?',
        ],
        practiceTask:
          'Berikan apresiasi tulus secara lisan atau tertulis kepada seorang teman atas usaha baiknya minggu ini.',
      },
    ],
  },

  'Pendidikan Agama Hindu': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Tri Hita Karana: Harmoni Tuhan, Sesama, dan Alam',
        semester: 'Ganjil',
        estimatedMinutes: 30,
        learningObjectives: [
          'Menjelaskan tiga unsur keseimbangan hidup dalam Tri Hita Karana.',
          'Menerapkan prinsip Parahyangan, Pawongan, dan Palemahan di lingkungan sekolah.',
          'Mengaitkan filosofi harmoni dengan pencegahan konflik dan kerusakan lingkungan.',
        ],
        summary:
          'Kebahagiaan sejati tumbuh dari harmoni menyeluruh: bersyukur kepada Tuhan (Parahyangan), hidup rukun dengan sesama (Pawongan), serta merawat kelestarian alam (Palemahan).',
        sections: [
          {
            heading: '1. Parahyangan — Hubungan Spiritual',
            body: 'Mensyukuri karunia kehidupan dan belajar dengan niat tulus membentuk ketenangan batin serta rasa tanggung jawab moral.',
          },
          {
            heading: '2. Pawongan — Harmoni dengan Sesama',
            body: 'Semangat Vasudhaiva Kutumbakam mengingatkan bahwa seluruh umat manusia adalah saudara. Sikap saling menghargai menciptakan lingkungan sekolah yang ramah.',
          },
          {
            heading: '3. Palemahan — Harmoni dengan Lingkungan',
            body: 'Menjaga taman kelas, menghemat penggunaan air dan listrik, serta memilah sampah merupakan praktik nyata Palemahan di SMA.',
          },
        ],
        keyConcepts: [
          { term: 'Tri Hita Karana', definition: 'Tiga penyebab kebahagiaan melalui keseimbangan hubungan dengan Tuhan, sesama, dan alam.' },
          { term: 'Tat Twam Asi', definition: 'Ajaran empati bahwa engkau adalah aku sehingga menyakiti orang lain sama dengan menyakiti diri sendiri.' },
        ],
        workedExample:
          'Contoh: Kegiatan gotong royong membersihkan ruang kelas dan menyiram tanaman sekolah merupakan wujud serentak Pawongan dan Palemahan.',
        reflectionQuestions: [
          'Apa hubungan antara filosofi Tat Twam Asi dengan upaya mencegah perundungan?',
          'Bagian mana dari Tri Hita Karana yang paling perlu ditingkatkan di kelas Anda?',
        ],
        practiceTask:
          'Tuliskan 3 langkah praktis penerapan Tri Hita Karana dalam rutinitas harian Anda sebagai pelajar.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Tri Kaya Parisudha dan Etika Pelajar Berintegritas',
        semester: 'Genap',
        estimatedMinutes: 30,
        learningObjectives: [
          'Menyebutkan tiga unsur Tri Kaya Parisudha (berpikir, berkata, berbuat baik).',
          'Menerapkan etika komunikasi santun di ruang kelas maupun media sosial.',
          'Menjelaskan pentingnya keselarasan pikiran, ucapan, dan perbuatan.',
        ],
        summary:
          'Integritas pelajar lahir ketika pikiran yang bersih (Manacika), ucapan yang jujur dan sopan (Wacika), serta perbuatan yang bermanfaat (Kayika) berjalan selaras.',
        sections: [
          {
            heading: '1. Manacika Parisudha (Berpikir Bersih)',
            body: 'Menjauhkan pikiran dari prasangka buruk dan iri hati membuat hati tenang serta memudahkan kita fokus menyerap pelajaran.',
          },
          {
            heading: '2. Wacika & Kayika Parisudha (Berkata & Berbuat Benar)',
            body: 'Menghindari kata-kata menyakitkan di dunia nyata maupun media sosial, lalu membuktikannya lewat perilaku disiplin, jujur, dan gemar menolong.',
          },
        ],
        keyConcepts: [
          { term: 'Manacika', definition: 'Pengendalian pikiran agar selalu positif, jernih, dan penuh kebaikan.' },
          { term: 'Wacika', definition: 'Pengendalian ucapan agar jujur, santun, dan tidak menyakiti.' },
          { term: 'Kayika', definition: 'Pengendalian tindakan agar bermanfaat dan tidak merugikan sesama.' },
        ],
        workedExample:
          'Contoh: Saat berdiskusi, siswa menyampaikan kritik dengan bahasa santun (Wacika), dilandasi niat memperbaiki karya bersama (Manacika), dan ikut membantu menyempurnakannya (Kayika).',
        reflectionQuestions: [
          'Mengapa pikiran yang jernih menentukan kualitas ucapan dan perbuatan?',
          'Bagaimana menerapkan Wacika Parisudha saat berkomentar di media sosial?',
        ],
        practiceTask:
          'Buat tabel refleksi 1 hari berisi 1 contoh pikiran baik, 1 ucapan baik, dan 1 perbuatan baik yang Anda lakukan.',
      },
    ],
  },

  'Pendidikan Pancasila/PKn': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Pancasila sebagai Ideologi Terbuka dan Etika Berbangsa',
        semester: 'Ganjil',
        estimatedMinutes: 35,
        learningObjectives: [
          'Memahami makna Pancasila sebagai dasar negara, pandangan hidup, dan ideologi terbuka.',
          'Membedakan nilai dasar, nilai instrumental, dan nilai praksis Pancasila.',
          'Menerapkan nilai musyawarah mufakat dan gotong royong di lingkungan sekolah.',
        ],
        summary:
          'Pancasila bersifat terbuka karena mampu menjawab tantangan zaman tanpa meninggalkan nilai dasarnya. Sebagai pelajar, mengamalkan Pancasila berarti menjunjung tinggi kejujuran, keadilan, persatuan, dan musyawarah.',
        sections: [
          {
            heading: '1. Tiga Dimensi Nilai Pancasila',
            body: 'Nilai dasar bersifat tetap (ketuhanan, kemanusiaan, persatuan, kerakyatan, keadilan). Nilai instrumental berupa aturan hukum dan kebijakan seperti UUD NRI 1945 dan undang-undang. Nilai praksis adalah pengamalan nyata dalam kehidupan sehari-hari.',
          },
          {
            heading: '2. Ideologi Terbuka vs Ideologi Tertutup',
            body: 'Ideologi terbuka bersumber dari nilai luhur budaya bangsa dan menerima pembaruan secara selektif, sedangkan ideologi tertutup memaksakan satu penafsiran kaku dari penguasa.',
          },
          {
            heading: '3. Pengamalan di Era Digital',
            body: 'Menyaring informasi hoaks sebelum membagikan, menjaga etika berpendapat di media sosial, serta menghormati perbedaan pandangan adalah wujud pengamalan Pancasila masa kini.',
          },
        ],
        keyConcepts: [
          { term: 'Nilai Dasar', definition: 'Hakikat kelima sila Pancasila yang bersifat universal dan tidak berubah.' },
          { term: 'Nilai Instrumental', definition: 'Penjabaran nilai dasar dalam bentuk peraturan perundang-undangan dan kebijakan.' },
          { term: 'Nilai Praksis', definition: 'Tindakan nyata pengamalan nilai Pancasila dalam keseharian masyarakat.' },
        ],
        workedExample:
          'Contoh: Pemilihan ketua kelas melalui musyawarah atau pemungutan suara jujur yang hasilnya dihormati bersama mencerminkan nilai praksis sila keempat.',
        reflectionQuestions: [
          'Berikan satu contoh perilaku digital pelajar yang mencerminkan sila ketiga dan kelima!',
          'Mengapa Pancasila disebut mampu menyesuaikan diri dengan perkembangan teknologi?',
        ],
        practiceTask:
          'Identifikasi 1 masalah kecil di lingkungan kelas, lalu susun usulan penyelesaiannya menggunakan prinsip musyawarah mufakat.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Konstitusi, Hak dan Kewajiban Warga Negara, serta Demokrasi',
        semester: 'Genap',
        estimatedMinutes: 35,
        learningObjectives: [
          'Menjelaskan keseimbangan antara hak dan kewajiban warga negara menurut UUD NRI 1945.',
          'Memahami prinsip negara hukum dan kesetaraan di hadapan hukum.',
          'Berpartisipasi aktif dalam budaya demokrasi yang sehat di sekolah.',
        ],
        summary:
          'Demokrasi yang bermutu bertumpu pada supremasi hukum, penghormatan hak asasi manusia, serta kesadaran setiap warga negara untuk menjalankan kewajibannya sebelum menuntut hak.',
        sections: [
          {
            heading: '1. Keseimbangan Hak dan Kewajiban',
            body: 'Setiap hak yang kita peroleh—seperti hak mendapat pendidikan dan rasa aman—selalu berpasangan dengan kewajiban menaati aturan, menghormati guru, dan menjaga fasilitas sekolah.',
          },
          {
            heading: '2. Prinsip Negara Hukum',
            body: 'Indonesia adalah negara hukum (Pasal 1 ayat 3 UUD NRI 1945), artinya seluruh warga negara termasuk penyelenggara negara wajib tunduk pada aturan hukum yang berlaku secara adil.',
          },
          {
            heading: '3. Budaya Demokrasi di Sekolah',
            body: 'Menyampaikan kritik secara santun, menghargai suara minoritas, dan terlibat aktif dalam OSIS atau rapat kelas adalah latihan berdemokrasi sejak dini.',
          },
        ],
        keyConcepts: [
          { term: 'Konstitusi', definition: 'Hukum dasar tertulis maupun tidak tertulis yang menjadi landasan penyelenggaraan negara.' },
          { term: 'Supremasi Hukum', definition: 'Penempatan hukum sebagai aturan tertinggi yang wajib dipatuhi seluruh pihak tanpa pandang bulu.' },
        ],
        workedExample:
          'Contoh: Siswa berhak menggunakan perpustakaan sekolah, sekaligus berkewajiban menjaga ketenangan dan mengembalikan buku tepat waktu.',
        reflectionQuestions: [
          'Apa akibatnya bila warga negara hanya menuntut hak tanpa menjalankan kewajiban?',
          'Bagaimana cara menyampaikan aspirasi di sekolah agar tetap sopan dan konstruktif?',
        ],
        practiceTask:
          'Buat daftar 3 hak dan 3 kewajiban siswa di SMAN 2 Buay Bahuga beserta contoh perilaku pelaksanaannya.',
      },
    ],
  },

  'Bahasa Indonesia': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Memahami dan Menyusun Teks Laporan Hasil Observasi (LHO)',
        semester: 'Ganjil',
        estimatedMinutes: 35,
        learningObjectives: [
          'Mengidentifikasi struktur utama Teks Laporan Hasil Observasi.',
          'Membedakan kalimat fakta objektif dengan opini subjektif.',
          'Menulis paragraf observasi yang logis, baku, dan bebas dari plagiarisme.',
        ],
        summary:
          'Teks Laporan Hasil Observasi (LHO) menyajikan informasi faktual tentang suatu objek berdasarkan pengamatan langsung secara objektif dan sistematis.',
        sections: [
          {
            heading: '1. Struktur Teks LHO',
            body: 'Struktur LHO terdiri atas tiga bagian utama: (a) Pernyataan Umum/Klasifikasi yang mendefinisikan objek; (b) Deskripsi Bagian yang merinci ciri fisik, fungsi, atau proses; dan (c) Deskripsi Manfaat/Simpulan yang menjelaskan kegunaan objek tersebut.',
          },
          {
            heading: '2. Fakta vs Opini dalam Penulisan',
            body: 'Laporan observasi mengutamakan kalimat fakta yang dapat dibuktikan kebenarannya (angka, ukuran, waktu, lokasi, pengamatan inderawi). Hindari kata sifat berlebihan seperti "paling indah sedunia" yang bersifat opini pribadi.',
          },
          {
            heading: '3. Kaidah Kebahasaan LHO',
            body: 'Gunakan verba relasional (adalah, merupakan, terdiri atas), istilah keilmuan sesuai objek, kalimat definisi, serta konjungsi pengelompokan yang runtut.',
          },
        ],
        keyConcepts: [
          { term: 'Objektif', definition: 'Berdasarkan keadaan sebenarnya tanpa dipengaruhi perasaan atau prasangka pribadi.' },
          { term: 'Verba Relasional', definition: 'Kata kerja penghubung untuk mendefinisikan atau mengklasifikasikan objek (mis. adalah, merupakan).' },
          { term: 'Kalimat Definisi', definition: 'Kalimat yang menjelaskan pengertian umum suatu konsep atau objek.' },
        ],
        workedExample:
          'Contoh kalimat fakta LHO: "Perpustakaan SMAN 2 Buay Bahuga memiliki enam rak buku utama, empat meja baca kelompok, dan layanan katalog buku cetak." (Dapat diverifikasi melalui pengamatan langsung.)',
        reflectionQuestions: [
          'Mengapa teks laporan hasil observasi tidak boleh didominasi oleh kalimat opini?',
          'Perbedaan apakah yang membedakan bagian pernyataan umum dan deskripsi bagian?',
        ],
        practiceTask:
          'Amati satu objek di lingkungan sekolah atau rumah Anda (taman, kantin, laboratorium, atau tanaman), lalu tulis 1 paragraf LHO berisi minimal 3 kalimat fakta.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Teks Argumentasi, Penalaran Kritis, dan Kalimat Efektif',
        semester: 'Genap',
        estimatedMinutes: 35,
        learningObjectives: [
          'Menyusun gagasan utama dan alasan logis yang didukung bukti kuat.',
          'Mengenali struktur teks argumentasi (pendahuluan, tubuh argumen, simpulan).',
          'Menyunting kalimat tidak efektif menjadi ringkas, tepat, dan sesuai EYD V.',
        ],
        summary:
          'Kemampuan berargumentasi membantu siswa menyampaikan pendapat secara cerdas, berbasis data, dan menghargai pandangan berbeda — sangat penting untuk diskusi kelas, karya ilmiah, dan literasi media.',
        sections: [
          {
            heading: '1. Komponen Argumen yang Kuat',
            body: 'Argumen yang meyakinkan memiliki tiga unsur: Klaim (posisi/pendapat penulis), Bukti (data, fakta, atau hasil pengamatan), serta Penalaran (penjelasan logis mengapa bukti tersebut mendukung klaim).',
          },
          {
            heading: '2. Ciri Kalimat Efektif',
            body: 'Kalimat efektif memiliki struktur subjek-predikat yang jelas, hemat kata (tidak pleonasme seperti "naik ke atas" atau "agar supaya"), dan tidak bermakna ganda (ambigu).',
          },
          {
            heading: '3. Menghindari Sesat Pikir',
            body: 'Hindari menyerang pribadi lawan bicara, menyimpulkan terlalu cepat dari satu kasus saja, atau menyebarkan klaim tanpa sumber tepercaya.',
          },
        ],
        keyConcepts: [
          { term: 'Klaim', definition: 'Pernyataan atau tesis utama yang dipertahankan penulis dalam teks argumentasi.' },
          { term: 'Pleonasme', definition: 'Penggunaan kata berlebihan yang sebenarnya sudah terkandung maknanya (contoh: "masuk ke dalam").' },
        ],
        workedExample:
          'Sebelum disunting: "Para siswa-siswa diharapkan agar supaya dapat mengumpulkan tugas tepat waktu."\nSesudah disunting: "Para siswa diharapkan mengumpulkan tugas tepat waktu."',
        reflectionQuestions: [
          'Mengapa klaim pendapat perlu selalu disertai bukti yang valid?',
          'Apa manfaat menyunting kalimat efektif dalam penulisan laporan atau esai?',
        ],
        practiceTask:
          'Tulis 1 paragraf argumentasi (4–5 kalimat) tentang pentingnya budaya membaca di sekolah dengan menyertakan minimal 1 alasan logis dan 1 contoh nyata.',
      },
    ],
  },

  'Matematika Umum': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Eksponen, Bentuk Akar, dan Barisan Aritmetika',
        semester: 'Ganjil',
        estimatedMinutes: 40,
        learningObjectives: [
          'Menerapkan sifat-sifat eksponen untuk menyederhanakan bentuk aljabar.',
          'Menentukan suku ke-n dan jumlah n suku pertama barisan/deret aritmetika.',
          'Memodelkan masalah pertumbuhan atau tabungan sederhana menggunakan barisan bilangan.',
        ],
        summary:
          'Eksponen dan barisan bilangan menjadi alat dasar untuk memahami pola pertumbuhan, bunga, tabungan berkala, hingga skala pengukuran dalam sains dan teknologi.',
        sections: [
          {
            heading: '1. Sifat-Sifat Dasar Eksponen',
            body: 'Untuk bilangan pokok a > 0 dan bilangan real m, n berlaku: (1) a^m · a^n = a^(m+n); (2) a^m / a^n = a^(m-n); (3) (a^m)^n = a^(m·n); (4) a^0 = 1; dan (5) a^(-n) = 1 / a^n. Sifat ini mempermudah perhitungan bilangan sangat besar maupun sangat kecil.',
          },
          {
            heading: '2. Barisan Aritmetika',
            body: 'Barisan aritmetika memiliki selisih (beda, b) tetap antar suku berurutan. Rumus suku ke-n adalah Un = a + (n − 1)b, dengan a = suku pertama dan b = beda. Jumlah n suku pertamanya adalah Sn = (n/2)(a + Un) atau Sn = (n/2)(2a + (n − 1)b).',
          },
          {
            heading: '3. Strategi Menyelesaikan Soal Cerita',
            body: 'Langkah sistematis: (1) Identifikasi informasi yang diketahui (a, b, atau n); (2) Tulis model/rumus yang sesuai; (3) Substitusikan angka dengan teliti; (4) Periksa kembali apakah jawaban masuk akal sesuai konteks soal.',
          },
        ],
        keyConcepts: [
          { term: 'Basis (Bilangan Pokok)', definition: 'Bilangan utama yang dipangkatkan dalam bentuk eksponen a^n.' },
          { term: 'Beda (b)', definition: 'Selisih tetap antara suku ke-n dengan suku sebelumnya (Un − U(n−1)) pada barisan aritmetika.' },
          { term: 'Deret Aritmetika', definition: 'Penjumlahan berurutan dari suku-suku suatu barisan aritmetika.' },
        ],
        workedExample:
          'Contoh: Seorang siswa menabung Rp20.000 pada minggu ke-1, lalu menambah Rp5.000 lebih banyak setiap minggu berikutnya. Berapa tabungannya pada minggu ke-6?\nPenyelesaian: a = 20.000, b = 5.000, n = 6 → U6 = 20.000 + (6 − 1)(5.000) = 20.000 + 25.000 = Rp45.000.',
        reflectionQuestions: [
          'Apa perbedaan utama antara barisan aritmetika dan barisan geometri?',
          'Pada sifat eksponen, mengapa bilangan nol dipangkatkan nol tidak diperlakukan seperti a^0 = 1?',
        ],
        practiceTask:
          'Hitunglah jumlah seluruh tabungan siswa pada contoh di atas selama 6 minggu pertama menggunakan rumus Sn, lalu tuliskan langkah penyelesaiannya.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Trigonometri Dasar dan Statistika Data Tunggal',
        semester: 'Genap',
        estimatedMinutes: 40,
        learningObjectives: [
          'Menentukan nilai sinus, kosinus, dan tangen pada segitiga siku-siku.',
          'Menghitung ukuran pemusatan data (mean, median, modus) dari sekumpulan data.',
          'Menerapkan perbandingan trigonometri untuk memperkirakan tinggi benda.',
        ],
        summary:
          'Trigonometri menghubungkan sudut dan panjang sisi segitiga untuk mengukur jarak atau tinggi secara tidak langsung, sementara statistika membantu kita membaca dan menyimpulkan data nyata.',
        sections: [
          {
            heading: '1. Perbandingan Trigonometri Segitiga Siku-Siku',
            body: 'Untuk sudut lancip θ: sin θ = sisi depan / sisi miring; cos θ = sisi samping / sisi miring; dan tan θ = sisi depan / sisi samping. Nilai sudut istimewa seperti 30°, 45°, dan 60° sangat sering dipakai dalam sains dan teknik.',
          },
          {
            heading: '2. Ukuran Pemusatan Data',
            body: 'Mean (rata-rata) adalah jumlah seluruh data dibagi banyaknya data. Median adalah nilai tengah setelah data diurutkan dari terkecil ke terbesar. Modus adalah nilai yang paling sering muncul.',
          },
        ],
        keyConcepts: [
          { term: 'Sudut Elevasi', definition: 'Sudut yang dibentuk antara garis pandang horizontal ke arah atas menuju puncak objek.' },
          { term: 'Median', definition: 'Nilai tengah data yang telah diurutkan sehingga tidak mudah terpengaruh nilai ekstrem.' },
        ],
        workedExample:
          'Contoh: Diketahui jarak pengamat ke tiang bendera adalah 10 meter dengan sudut elevasi 45°. Karena tan 45° = 1, maka tinggi bagian atas tiang di atas mata pengamat adalah 10 × 1 = 10 meter.',
        reflectionQuestions: [
          'Mengapa median terkadang lebih tepat mewakili data daripada rata-rata saat ada nilai ekstrem?',
          'Pada segitiga siku-siku, mengapa nilai sin θ tidak pernah lebih dari 1?',
        ],
        practiceTask:
          'Urutkan data nilai kuis berikut: 70, 85, 75, 90, 80, 75, 85, 95, 75. Tentukan nilai mean, median, dan modusnya!',
      },
    ],
  },

  'Sejarah': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Pengantar Ilmu Sejarah, Sumber Sejarah, dan Berpikir Diakronis',
        semester: 'Ganjil',
        estimatedMinutes: 35,
        learningObjectives: [
          'Memahami konsep manusia, ruang, dan waktu dalam peristiwa sejarah.',
          'Membedakan cara berpikir diakronis (kronologis) dan sinkronis.',
          'Mengidentifikasi jenis sumber sejarah primer, sekunder, dan tersier.',
        ],
        summary:
          'Sejarah bukan sekadar hafalan tahun, melainkan cara berpikir kritis untuk memahami bagaimana perubahan masa lalu membentuk kehidupan kita hari ini.',
        sections: [
          {
            heading: '1. Manusia, Ruang, dan Waktu',
            body: 'Setiap peristiwa sejarah melibatkan manusia sebagai pelaku, ruang sebagai tempat berlangsungnya kejadian, dan waktu yang menandai perubahan maupun keberlanjutan.',
          },
          {
            heading: '2. Berpikir Diakronis dan Sinkronis',
            body: 'Berpikir diakronis menelusuri peristiwa memanjang dalam waktu (kronologis/sebab-akibat), sedangkan berpikir sinkronis menelaah peristiwa secara meluas dalam ruang pada satu masa tertentu.',
          },
          {
            heading: '3. Kritik Sumber Sejarah',
            body: 'Sumber primer berasal langsung dari saksi atau pelaku sezaman (dokumen asli, arsip, artefak), sedangkan sumber sekunder ditulis oleh peneliti berdasarkan kajian sumber primer.',
          },
        ],
        keyConcepts: [
          { term: 'Diakronis', definition: 'Pendekatan sejarah yang menekankan urutan waktu dan proses perubahan suatu peristiwa.' },
          { term: 'Sinkronis', definition: 'Pendekatan yang menganalisis berbagai aspek sosial, ekonomi, atau budaya pada kurun waktu tertentu.' },
          { term: 'Sumber Primer', definition: 'Bukti sejarah asli yang dihasilkan sejaman dengan peristiwa yang dikaji.' },
        ],
        workedExample:
          'Contoh: Teks naskah asli Proklamasi 17 Agustus 1945 adalah sumber primer, sedangkan buku sejarah sekolah yang mengulas proklamasi tersebut merupakan sumber sekunder.',
        reflectionQuestions: [
          'Mengapa seorang sejarawan harus membandingkan beberapa sumber sebelum menarik kesimpulan?',
          'Apa manfaat mempelajari sejarah bagi pengambilan keputusan masa kini?',
        ],
        practiceTask:
          'Tuliskan garis waktu sederhana (minimal 4 peristiwa berurutan) tentang sejarah perkembangan sekolah atau lingkungan tempat tinggal Anda.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Pergerakan Nasional, Proklamasi Kemerdekaan, dan Mempertahankan NKRI',
        semester: 'Genap',
        estimatedMinutes: 35,
        learningObjectives: [
          'Menjelaskan perubahan strategi perjuangan dari kedaerahan ke organisasi modern.',
          'Menganalisis makna Sumpah Pemuda 1928 dalam membangun persatuan bangsa.',
          'Mengambil keteladanan semangat kebangsaan para tokoh proklamator.',
        ],
        summary:
          'Pergerakan nasional mengajarkan bahwa persatuan lintas suku, bahasa, dan daerah melalui pendidikan dan organisasi menjadi kunci keberhasilan menuju kemerdekaan Indonesia.',
        sections: [
          {
            heading: '1. Dari Perlawanan Lokal ke Organisasi Modern',
            body: 'Setelah lahirnya Budi Utomo (1908), Sarekat Islam, dan organisasi pemuda, perjuangan bangsa beralih dari mengandalkan perlawanan bersenjata lokal menuju diplomasi, pers, pendidikan, dan persatuan nasional.',
          },
          {
            heading: '2. Sumpah Pemuda 1928',
            body: 'Ikrar satu tanah air, satu bangsa, dan menjunjung bahasa persatuan Bahasa Indonesia menyatukan beragam organisasi kedaerahan menjadi satu visi kebangsaan.',
          },
          {
            heading: '3. Proklamasi 17 Agustus 1945',
            body: 'Proklamasi merupakan puncak perjuangan panjang bangsa Indonesia sekaligus titik awal membangun negara berdaulat yang merdeka, adil, dan makmur.',
          },
        ],
        keyConcepts: [
          { term: 'Pergerakan Nasional', definition: 'Tahap perjuangan bangsa Indonesia melalui organisasi modern untuk mencapai kemerdekaan.' },
          { term: 'Sumpah Pemuda', definition: 'Ikrar persatuan pemuda Indonesia pada 28 Oktober 1928.' },
        ],
        workedExample:
          'Contoh teladan: Para tokoh pemuda dan golongan tua tetap menjaga persatuan meski berbeda pendapat mengenai waktu pelaksanaan proklamasi.',
        reflectionQuestions: [
          'Mengapa pendidikan sangat berperan dalam lahirnya kesadaran nasional?',
          'Bagaimana pelajar masa kini mengisi makna kemerdekaan dengan karya nyata?',
        ],
        practiceTask:
          'Pilih satu tokoh pergerakan nasional, lalu tulis 3 nilai keteladanan yang relevan bagi pelajar masa kini.',
      },
    ],
  },
};
