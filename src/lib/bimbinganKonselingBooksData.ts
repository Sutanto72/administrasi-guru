import { buildCuratedBooks } from './curatedBookBuilder';

export const BIMBINGAN_KONSELING_BOOKS = buildCuratedBooks([
  // === KELAS X GANJIL (5 buku) ===
  {
    id: 'bk_x_ganjil_bab1',
    subjectName: 'Bimbingan Konseling',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Pengenalan Layanan Bimbingan Konseling',
    theme: 'Sahabat Perkembangan Siswa & Asas Kerahasiaan',
    subtitle: 'BK bukan tempat menghukum, melainkan ruang aman bertumbuh',
    palette: 'teal',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS X · GANJIL',
    chips: ['Bukan Hukuman', 'Kerahasiaan', '4 Bidang'],
    minutes: 35,
    objectives: [
      'Memahami fungsi layanan BK sebagai pendamping perkembangan optimal dan mandiri.',
      'Mengetahui asas kerahasiaan dalam konsultasi dengan guru BK.',
      'Mengenali jenis layanan: klasikal, kelompok, dan konseling individual.',
    ],
    summary:
      'Bimbingan dan Konseling (BK) di sekolah bukanlah ruang hukuman bagi siswa bermasalah, melainkan layanan pendampingan aman agar setiap siswa berkembang optimal.',
    sections: [
      {
        heading: '1. Tujuan Layanan BK',
        body: 'Layanan BK membantu siswa mengenali kekuatan dan kelemahan diri, mengatasi hambatan belajar maupun pergaulan, serta merencanakan masa depan studi dan karier secara matang.',
        highlights: [
          'Membantu siswa mandiri dan percaya diri.',
          'Terbuka untuk seluruh siswa, bukan hanya yang melanggar aturan.',
          'Mencakup 4 bidang: Pribadi, Sosial, Belajar, dan Karier.',
        ],
        caption: 'Empat bidang layanan utama Bimbingan Konseling di SMA.',
      },
      {
        heading: '2. Asas Kerahasiaan',
        body: 'Seluruh informasi pribadi yang kamu ceritakan kepada guru BK dijamin kerahasiaannya menurut kode etik profesi. Kamu tidak perlu takut atau ragu untuk berkonsultasi saat menghadapi tekanan.',
        highlights: [
          'Ceritamu terlindungi asas kerahasiaan profesional.',
          'Guru BK mendengar tanpa menghakimi.',
          'Datang lebih awal sebelum masalah terasa menumpuk.',
        ],
        caption: 'Ruang konseling yang aman, empatik, dan rahasia.',
      },
      {
        heading: '3. Jenis Layanan BK',
        body: 'Bimbingan klasikal berlangsung bersama di kelas; bimbingan kelompok membahas topik hangat dalam tim kecil; konseling individual memberi ruang privat satu lawan satu sesuai kebutuhanmu.',
        highlights: [
          'Klasikal: materi pengembangan diri di kelas.',
          'Kelompok: berbagi pengalaman dan solusi bersama teman.',
          'Individual: pendampingan privat sesuai kebutuhan khusus.',
        ],
        caption: 'Tiga format layanan BK yang dapat diakses seluruh siswa.',
      },
    ],
    concepts: [
      ['Asas Kerahasiaan', 'Jaminan etik bahwa cerita pribadi siswa tidak disebarkan guru BK.'],
      ['Bimbingan Klasikal', 'Layanan BK terjadwal bagi satu kelas penuh.'],
      ['Konseling Individual', 'Pertemuan privat siswa–guru BK membahas persoalan pribadi.'],
      ['Empat Bidang BK', 'Pribadi, Sosial, Belajar, dan Karier.'],
    ],
    workedExample:
      'Siswa kelas X merasa kesulitan beradaptasi dan cemas saat ulangan. Ia membuat janji konseling individual bersama guru BK—ceritanya dijaga rahasia dan bersama-sama mereka menyusun strategi belajar ringan.',
    reflections: [
      'Apakah sebelumnya kamu mengira ruang BK hanya untuk siswa yang mendapat poin pelanggaran?',
      'Topik apa dari 4 bidang BK yang paling ingin kamu diskusikan semester ini?',
    ],
    practiceTask:
      'Tuliskan 1 harapan pribadimu untuk tahun pertama di SMA dan 1 pertanyaan yang ingin kamu tanyakan pada layanan BK.',
  },
  {
    id: 'bk_x_ganjil_bab2',
    subjectName: 'Bimbingan Konseling',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Bidang Pribadi: Konsep Diri & Regulasi Emosi',
    theme: 'Membangun Percaya Diri dan Hidup Sehat Remaja',
    subtitle: 'Mengenali pemicu emosi serta mengekspresikannya secara asertif',
    palette: 'rose',
    motif: 'bk_mind',
    eyebrow: 'BK KELAS X · GANJIL',
    chips: ['Konsep Diri', 'Regulasi Emosi', 'Hidup Sehat'],
    minutes: 35,
    objectives: [
      'Membangun konsep diri positif berdasarkan kekuatan dan penerimaan diri.',
      'Mengelola emosi marah atau cemas secara sehat dan asertif.',
      'Menerapkan perilaku hidup sehat bebas rokok dan zat berbahaya.',
    ],
    summary:
      'Masa transisi remaja tengah sering memicu perubahan suasana hati. Konsep diri positif dan regulasi emosi menjadi bekal menjaga ketenangan batin.',
    sections: [
      {
        heading: '1. Konsep Diri Positif',
        body: 'Konsep diri adalah cara pandangmu terhadap kemampuan, penampilan, dan nilai dirimu yang terbentuk dari pengalaman serta interaksi. Konsep diri positif membuatmu percaya diri dan tidak mudah goyah oleh komentar negatif.',
        highlights: [
          'Hargai keunikan sendiri tanpa membandingkan berlebihan.',
          'Kesalahan adalah bahan belajar, bukan bukti kegagalan.',
          'Catat 3 kelebihan dirimu yang kamu syukuri.',
        ],
        caption: 'Membangun citra diri sehat dari penerimaan dan pengembangan potensi.',
      },
      {
        heading: '2. Mengelola Emosi Secara Sehat',
        body: 'Kenali pemicu marah atau cemas → tarik napas tenang sejenak → beri nama perasaanmu → ekspresikan secara asertif tanpa menyakiti diri sendiri maupun orang lain.',
        highlights: [
          'Jeda 5 detik sebelum merespons saat marah.',
          'Gunakan kalimat "Saya merasa... karena..." bukan menuduh.',
          'Salurkan emosi lewat olahraga, menulis, atau bercerita.',
        ],
        caption: 'Empat langkah jeda sadar mengelola emosi remaja.',
      },
      {
        heading: '3. Perilaku Hidup Sehat',
        body: 'Menjaga kebersihan diri, tidur cukup, serta berani menolak ajakan merokok maupun penyalahgunaan zat berbahaya merupakan bukti nyata tanggung jawab dan kasih sayang pada diri sendiri.',
        highlights: [
          'Tubuh sehat menopang suasana hati stabil.',
          'Tolak rokok dan zat adiktif sejak awal.',
          'Pilih kebiasaan positif pelepas stres.',
        ],
        caption: 'Menjaga fisik dan mental sebagai satu kesatuan utuh.',
      },
    ],
    concepts: [
      ['Konsep Diri', 'Pandangan dan penilaian seseorang terhadap kualitas dirinya sendiri.'],
      ['Regulasi Emosi', 'Kemampuan mengenali dan mengelola ekspresi perasaan secara sehat.'],
      ['Asertif', 'Menyampaikan perasaan/batas secara jujur, tegas, namun tetap sopan.'],
      ['Pemicu Emosi', 'Situasi atau kata-kata yang memancing rasa marah, sedih, atau cemas.'],
    ],
    workedExample:
      'Saat kesal karena teman meminjam buku tanpa izin: "Saya merasa kecewa karena buku saya diambil tanpa bilang. Lain kali tolong izin dulu ya."',
    reflections: [
      'Situasi apa yang paling sering memicu rasa cemas atau kesal padamu?',
      'Kegiatan sehat apa yang paling cepat menenangkan hatimu?',
    ],
    practiceTask:
      'Buat lembar "Peta Diri Positif": tulis 3 kekuatanmu, 2 hal yang ingin dikembangkan, dan 2 cara sehatmu meredakan stres.',
  },
  {
    id: 'bk_x_ganjil_bab3',
    subjectName: 'Bimbingan Konseling',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Bidang Sosial: Adaptasi & Anti-Bullying',
    theme: 'Menyesuaikan Diri di SMA & Etika Pergaulan Sebaya',
    subtitle: 'Menciptakan lingkungan sekolah aman bebas perundungan',
    palette: 'blue',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS X · GANJIL',
    chips: ['Adaptasi SMA', 'Empati', 'Anti-Bullying'],
    minutes: 35,
    objectives: [
      'Beradaptasi nyaman dengan lingkungan, tata tertib, dan kegiatan SMA.',
      'Menerapkan etika pergaulan sebaya berbasis saling menghormati.',
      'Mencegah perundungan fisik, verbal, maupun siber dan berani melapor.',
    ],
    summary:
      'Peralihan dari SMP ke SMA menuntut keterampilan sosial baru: adaptasi, empati, dan keberanian menjaga sekolah tetap aman dari segala bentuk perundungan (bullying).',
    sections: [
      {
        heading: '1. Penyesuaian Diri di Sekolah Baru',
        body: 'Pahami tata tertib sekolah, kenali guru serta staf, dan libatkan diri dalam kegiatan positif seperti ekstrakurikuler atau organisasi siswa agar lingkaran pertemanan sehat cepat terbentuk.',
        highlights: [
          'Sapa teman dan guru dengan senyum dan salam.',
          'Ikuti minimal satu ekstrakurikuler sesuai minat.',
          'Kelompok belajar membantu cepat akrab di kelas baru.',
        ],
        caption: 'Tiga langkah cepat merasa nyaman di lingkungan SMA.',
      },
      {
        heading: '2. Etika Pergaulan Sebaya',
        body: 'Pergaulan sehat dibangun di atas rasa hormat, komunikasi santun, tidak membeda-bedakan latar belakang, serta keberanian menolak ajakan yang melanggar norma.',
        highlights: [
          'Hormati batas privasi dan perbedaan karakter teman.',
          'Dengarkan dengan penuh perhatian saat teman bercerita.',
          'Hindari gosip dan mengejek kekurangan fisik.',
        ],
        caption: 'Pilar persahabatan sehat dan saling menguatkan.',
      },
      {
        heading: '3. Pencegahan Perundungan (Bullying)',
        body: 'Bullying mencakup fisik, verbal (ejekan), maupun siber (komentar kejam daring) yang melukai kesehatan mental korban. Jangan menjadi pelaku maupun penonton diam (bystander)—beranilah mendukung korban dan melapor ke guru BK.',
        highlights: [
          'Bercanda berhenti jadi lucu saat ada yang tersakiti.',
          'Simpan bukti tangkapan layar bila terjadi cyberbullying.',
          'Laporkan perundungan ke guru BK atau wali kelas.',
        ],
        caption: 'Peran aktif setiap siswa memutus rantai perundungan di sekolah.',
      },
    ],
    concepts: [
      ['Adaptasi Sosial', 'Penyesuaian diri konstruktif dengan norma dan lingkungan sekolah baru.'],
      ['Bullying', 'Tindakan menyakiti secara berulang baik fisik, verbal, maupun siber.'],
      ['Empati', 'Kemampuan memahami dan ikut merasakan perasaan orang lain.'],
      ['Bystander Aktif', 'Saksi yang tidak diam melainkan membantu korban atau melapor.'],
    ],
    workedExample:
      'Jika melihat teman diejek di grup kelas, alihkan pembicaraan dengan sopan, beri dukungan pribadi pada korban, dan laporkan ke wali kelas atau guru BK bila berlanjut.',
    reflections: [
      'Bagaimana membedakan bercanda akrab dengan ejekan verbal?',
      'Siapa yang bisa kamu hubungi bila menyaksikan perundungan di sekolah?',
    ],
    practiceTask:
      'Tulis 4 kesepakatan anti-bullying yang ingin kamu lihat berjalan nyata di ruang kelasmu.',
  },
  {
    id: 'bk_x_ganjil_bab4',
    subjectName: 'Bimbingan Konseling',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Bidang Belajar: Gaya Belajar & Anti-Prokrastinasi',
    theme: 'Visual, Auditori, Kinestetik & Disiplin Jadwal',
    subtitle: 'Menemukan cara belajar paling efektif untuk dirimu sendiri',
    palette: 'indigo',
    motif: 'bk_mind',
    eyebrow: 'BK KELAS X · GANJIL',
    chips: ['Gaya Belajar', 'Jadwal Harian', 'Anti-Menunda'],
    minutes: 35,
    objectives: [
      'Mengenali kecenderungan gaya belajar Visual, Auditori, atau Kinestetik.',
      'Menetapkan target nilai realistis dan menyusun jadwal belajar harian.',
      'Mengatasi kebiasaan menunda tugas (prokrastinasi).',
    ],
    summary:
      'Setiap siswa memiliki cara unik menyerap informasi. Mengenali gaya belajar pribadi dan disiplin jadwal membantu belajarmu terasa jauh lebih ringan.',
    sections: [
      {
        heading: '1. Tiga Gaya Belajar Utama',
        body: 'Visual menyerap cepat lewat gambar, diagram, dan catatan berwarna. Auditori memahami kuat lewat penjelasan lisan, rekaman suara, dan diskusi. Kinestetik unggul saat praktik langsung, eksperimen, atau bergerak.',
        highlights: [
          'Visual → mind map, stabilo, infografik.',
          'Auditori → baca keras, diskusi tanya jawab.',
          'Kinestetik → simulasi, alat peraga, latihan soal.',
        ],
        caption: 'Kenali dan kombinasikan gaya belajar Visual, Auditori, dan Kinestetik.',
      },
      {
        heading: '2. Target Realistis & Jadwal Belajar',
        body: 'Beban belajar SMA menuntut kemandirian lebih tinggi. Tetapkan target nilai terukur tiap semester dan susun jadwal belajar harian berdurasi realistis (misal 60–90 menit fokus per malam).',
        highlights: [
          'Belajar singkat tiap hari > begadang semalam sebelum ujian.',
          'Taruh ponsel di luar jangkauan saat jam belajar.',
          'Sisipkan jeda istirahat agar otak tidak jenuh.',
        ],
        caption: 'Contoh pembagian waktu belajar malam yang ringan dan konsisten.',
      },
      {
        heading: '3. Melawan Prokrastinasi',
        body: 'Prokrastinasi (menunda tugas) sering muncul karena tugas terasa terlalu besar. Pecah menjadi langkah kecil 10 menit pertama (misal hanya menulis kerangka dulu)—begitu mulai, momentum akan berjalan sendiri.',
        highlights: [
          'Mulai dari 10 menit pertama tanpa menunggu "mood".',
          'Kerjakan tugas yang tenggatnya paling dekat terlebih dahulu.',
          'Beri hadiah istirahat kecil tiap satu target selesai.',
        ],
        caption: 'Trik memecah tugas besar menjadi langkah kecil anti-menunda.',
      },
    ],
    concepts: [
      ['Visual', 'Gaya belajar dominan gambar, warna, grafik, dan tata ruang.'],
      ['Auditori', 'Gaya belajar dominan pendengaran, cerita, dan diskusi suara.'],
      ['Kinestetik', 'Gaya belajar dominan praktik langsung dan aktivitas fisik.'],
      ['Prokrastinasi', 'Kebiasaan menunda-nunda pekerjaan padahal tahu akibat buruknya.'],
    ],
    workedExample:
      'Siswa bergaya visual merangkum bab Biologi menjadi 1 halaman diagram berwarna lengkap dengan panah alur, lalu menjelaskannya ulang secara lisan (kombinasi auditori).',
    reflections: [
      'Gaya belajar mana yang paling terasa cocok denganmu saat memahami pelajaran sulit?',
      'Alasan apa yang paling sering membuatmu menunda mengerjakan PR?',
    ],
    practiceTask:
      'Buat jadwal belajar mingguan realistis (Senin–Sabtu) beserta 1 metode belajar sesuai gaya belajarmu.',
  },
  {
    id: 'bk_x_ganjil_bab5',
    subjectName: 'Bimbingan Konseling',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 5,
    field: 'Bab 5',
    title: 'Bidang Karier: Eksplorasi Minat & Bakat',
    theme: 'Memetakan Jurusan, Profesi & Jalur Pasca-SMA',
    subtitle: 'Merencanakan masa depan sesuai potensi diri, bukan ikut-ikutan',
    palette: 'amber',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS X · GANJIL',
    chips: ['Minat vs Bakat', 'Mapel Pilihan', 'Jalur Karier'],
    minutes: 35,
    objectives: [
      'Membedakan pengertian minat dan bakat secara tepat.',
      'Menghubungkan potensi diri dengan pemilihan mata pelajaran pilihan di kelas XI.',
      'Mengenal ragam jalur masa depan: perguruan tinggi, kedinasan, maupun wirausaha.',
    ],
    summary:
      'Perencanaan karier tidak menunggu kelas XII. Sejak kelas X, siswa mulai memetakan minat, bakat, dan ragam profesi agar kelak tidak sekadar ikut-ikutan teman.',
    sections: [
      {
        heading: '1. Memahami Minat dan Bakat',
        body: 'Minat adalah ketertarikan atau rasa senang terhadap suatu bidang aktivitas, sedangkan bakat adalah kemampuan dasar alami yang mudah diasah menuju keahlian tinggi. Pertemuan keduanya menjadi fondasi pilihan terbaik.',
        highlights: [
          'Minat = hal yang membuatmu bersemangat menekuninya.',
          'Bakat = hal yang relatif cepat kamu kuasai.',
          'Bakal unggul saat minat + bakat + kerja keras bertemu.',
        ],
        caption: 'Titik temu ideal antara minat, bakat, dan peluang masa depan.',
      },
      {
        heading: '2. Pemetaan Mata Pelajaran Pilihan',
        body: 'Hasil pemetaan minat dan bakat membantu kamu memilih mata pelajaran pilihan yang tepat di Fase F (kelas XI–XII) sesuai arah rencana studi lanjutmu.',
        highlights: [
          'Riset syarat mapel pendukung program studi incaranmu.',
          'Diskusikan bersama orang tua dan guru BK.',
          'Jangan memilih jurusan semata karena sahabat memilihnya.',
        ],
        caption: 'Menyelaraskan mapel pilihan kelas XI dengan cita-cita studi.',
      },
      {
        heading: '3. Ragam Jalur Pasca-SMA',
        body: 'Dunia pasca-SMA luas: perguruan tinggi akademik/vokasi, sekolah kedinasan, pelatihan keterampilan, bekerja profesional, hingga merintis wirausaha mandiri.',
        highlights: [
          'Setiap jalur sama terhormatnya bila dijalani tekun.',
          'Cari informasi resmi dari website kampus/kementerian.',
          'Mulai bangun kebiasaan belajar yang mendukung cita-citamu.',
        ],
        caption: 'Peta berbagai jalur pendidikan dan karier setelah lulus SMA.',
      },
    ],
    concepts: [
      ['Minat', 'Ketertarikan emosional dan dorongan menekuni bidang tertentu.'],
      ['Bakat', 'Potensi kemampuan bawaan yang berkembang pesat saat dilatih.'],
      ['Kedinasan', 'Perguruan tinggi ikatan dinas/kementerian dengan seleksi khusus.'],
      ['Wirausaha', 'Kemampuan menciptakan lapangan kerja dan usaha mandiri.'],
    ],
    workedExample:
      'Siti senang menggambar (minat) dan nilainya kuat di Matematika serta Informatika (bakat). Kombinasi ini sangat cocok dieksplorasi ke jurusan Desain Komunikasi Visual, Arsitektur, atau UI/UX.',
    reflections: [
      'Tiga aktivitas apa yang paling membuatmu lupa waktu karena senang melakukannya?',
      'Mengapa memilih jurusan ikut-ikutan teman sering berujung kelelahan saat kuliah?',
    ],
    practiceTask:
      'Isi daftar eksplorasi: tulis 2 minat utama, 2 bakat/mapel terkuat, dan 3 profesi/jurusan yang menarik untuk kamu riset lebih lanjut.',
  },

  // === KELAS X GENAP (4 buku) ===
  {
    id: 'bk_x_genap_bab1',
    subjectName: 'Bimbingan Konseling',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Pribadi: Kepribadian, Stres & Anti-NAPZA',
    theme: 'Mengenal Diri Tanpa Minder & Menghadapi Tantangan',
    subtitle: 'Langkah bertahap mengelola stres dan menjaga tubuh sehat',
    palette: 'rose',
    motif: 'bk_mind',
    eyebrow: 'BK KELAS X · GENAP',
    chips: ['Kepribadian', 'Kelola Stres', 'Anti-NAPZA'],
    minutes: 35,
    objectives: [
      'Mengenali ragam tipe kepribadian agar tidak mudah minder membandingkan diri.',
      'Menerapkan langkah bertahap menghadapi stres akademik maupun pergaulan.',
      'Menjauhi rokok dan zat adiktif untuk menjaga konsentrasi belajar.',
    ],
    summary:
      'Setiap individu memiliki cara unik berpikir, merasa, dan bertindak. Memahami kepribadian sendiri mencegah rasa minder dan memperkuat ketahanan mental.',
    sections: [
      {
        heading: '1. Mengenal Tipe Kepribadian',
        body: 'Ada yang senang keramaian (ekstrovert), ada yang pulih energi saat tenang (introvert)—keduanya sama hebatnya. Mengenali kekuatan dan area tumbuhmu membuatmu lebih damai menjadi diri sendiri.',
        highlights: [
          'Tidak ada tipe kepribadian yang lebih baik atau lebih buruk.',
          'Fokus pada kemajuan dirimu kemarin, bukan orang lain.',
          'Kenali lingkungan kerja yang paling mendukung potensimu.',
        ],
        caption: 'Menghargai keunikan kepribadian untuk menumbuhkan rasa percaya diri.',
      },
      {
        heading: '2. Manajemen Stres Bertahap',
        body: 'Masalah adalah bagian wajar proses pendewasaan. Langkah efektif: terima emosi negatif → identifikasi sumber masalah → pecah menjadi bagian kecil → cari solusi satu per satu.',
        highlights: [
          'Menolak emosi malah membuatnya makin menumpuk.',
          'Tulis daftar masalah agar terlihat jelas dan terkendali.',
          'Minta saran guru BK atau orang tua bila terasa berat.',
        ],
        caption: 'Empat langkah sehat memecah stres besar menjadi tindakan kecil.',
      },
      {
        heading: '3. Pola Hidup Bersih & Anti-Zat Adiktif',
        body: 'Tidur cukup, makanan bergizi, olahraga rutin, dan menjauhi rokok serta narkoba adalah fondasi utama ketajaman otak dan kesehatan mental remaja.',
        highlights: [
          'Kurang tidur memperburuk kecemasan harian.',
          'Zat adiktif merusak fokus jangka panjang dan masa depan.',
          'Jadikan olahraga sebagai pelepas stres alami.',
        ],
        caption: 'Pondasi biologis yang menjaga ketahanan mental siswa.',
      },
    ],
    concepts: [
      ['Kepribadian', 'Pola khas berpikir, merasakan, dan berperilaku tiap individu.'],
      ['Manajemen Stres', 'Strategi konstruktif mengelola tekanan agar tetap seimbang.'],
      ['Zat Adiktif', 'Zat yang memicu ketergantungan fisik maupun psikologis berbahaya.'],
      ['Self-Compassion', 'Sikap ramah menerima kekurangan diri sambil terus bertumbuh.'],
    ],
    workedExample:
      'Ketika tugas 4 mapel menumpuk bersamaan, tulis keempatnya, kerjakan yang terpendek lebih dulu (15 menit) agar rasa cemas segera berkurang.',
    reflections: [
      'Apakah kamu lebih sering memulihkan energi di keramaian atau suasana tenang?',
      'Kebiasaan kecil apa yang paling membantu menjaga suasana hatimu stabil?',
    ],
    practiceTask:
      'Catat 1 tantangan terbesar semester ini lalu terapkan 4 langkah manajemen stres bertahap di buku jurnalmu.',
  },
  {
    id: 'bk_x_genap_bab2',
    subjectName: 'Bimbingan Konseling',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Sosial: Asertif & Batasan Sehat Remaja',
    theme: 'Komunikasi Empatik, Kesetaraan & Peduli Sesama',
    subtitle: 'Menjaga fokus pengembangan diri dalam pertemanan remaja',
    palette: 'blue',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS X · GENAP',
    chips: ['Komunikasi Asertif', 'Peduli Sesama', 'Batasan Sehat'],
    minutes: 35,
    objectives: [
      'Menerapkan komunikasi asertif yang tegas namun tidak menyakiti.',
      'Menumbuhkan kepedulian terhadap teman dan mencegah perundungan.',
      'Memahami batasan sehat dalam pertemanan dan ketertarikan lawan jenis.',
    ],
    summary:
      'Pergaulan remaja yang sehat memadukan rasa peduli, penghormatan pada perbedaan dan kesetaraan gender, serta batasan jelas agar masa muda tetap produktif.',
    sections: [
      {
        heading: '1. Komunikasi Efektif & Asertif',
        body: 'Komunikasi asertif berbeda dari agresif (memaksa/kasar) maupun pasif (selalu mengiyakan walau tertekan). Ia menyampaikan pendapat atau penolakan tegas dengan bahasa santun.',
        highlights: [
          'Hargai perbedaan latar belakang dan kesetaraan gender.',
          'Gunakan nada suara tenang dan kontak mata sopan.',
          'Bijak berinteraksi di kolom komentar media sosial.',
        ],
        caption: 'Posisi ideal komunikasi asertif di antara pasif dan agresif.',
      },
      {
        heading: '2. Rasa Peduli terhadap Sesama',
        body: 'Wujudkan solidaritas melalui kebiasaan mendengarkan aktif, membantu teman yang kesulitan pelajaran, dan bersama-sama mencegah perundungan.',
        highlights: [
          'Mendengarkan tanpa memotong kalimat memberi rasa dihargai.',
          'Bantuan belajar mempererat persahabatan sekelas.',
          'Solidaritas positif menjauhkan kelas dari perpecahan.',
        ],
        caption: 'Praktik sehari-hari menumbuhkan solidaritas di ruang kelas.',
      },
      {
        heading: '3. Batasan Sehat Hubungan Remaja',
        body: 'Memahami pertemanan dan ketertarikan lawan jenis secara dewasa berarti saling menghormati, menjaga nilai agama/keluarga, dan tetap fokus pada pengembangan diri serta cita-cita.',
        highlights: [
          'Hubungan sehat selalu mendukung prestasi dan kedamaian.',
          'Kenali batas fisik, waktu, dan privasi digital.',
          'Berani berkata tidak bila ada tekanan melampaui batas.',
        ],
        caption: 'Pilar batasan sehat menjaga fokus dan kehormatan remaja.',
      },
    ],
    concepts: [
      ['Komunikasi Asertif', 'Menyampaikan hak dan penolakan secara jujur tanpa menyakiti pihak lain.'],
      ['Pendengar Aktif', 'Menyimak penuh perhatian tanpa menghakimi atau terburu-buru menyela.'],
      ['Batasan Sehat', 'Aturan kenyamanan pribadi dalam berinteraksi sosial dan pertemanan.'],
      ['Kesetaraan Gender', 'Penghormatan hak dan kesempatan setara antara laki-laki dan perempuan.'],
    ],
    workedExample:
      'Ketika diajak membolos jam pelajaran terakhir: "Maaf, saya tetap masuk kelas karena ada tugas penting. Kita kumpul nanti setelah pulang sekolah saja."',
    reflections: [
      'Situasi apa yang paling sulit bagimu untuk bersikap asertif?',
      'Ciri pertemanan sehat apa yang paling kamu hargai?',
    ],
    practiceTask:
      'Tuliskan 3 kalimat respons asertif untuk menolak tekanan teman sebaya secara sopan dan percaya diri.',
  },
  {
    id: 'bk_x_genap_bab3',
    subjectName: 'Bimbingan Konseling',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Belajar: Manajemen Waktu & Kelompok Efektif',
    theme: 'Evaluasi Semester, Belajar Terjadwal & Berpikir Kritis',
    subtitle: 'Mengganti sistem kebut semalam dengan rutinitas cerdas',
    palette: 'indigo',
    motif: 'bk_mind',
    eyebrow: 'BK KELAS X · GENAP',
    chips: ['1–2 Jam/Hari', 'Diskusi Efektif', 'Berpikir Kritis'],
    minutes: 35,
    objectives: [
      'Menyeimbangkan waktu sekolah, tugas rumah, istirahat, dan hobi.',
      'Menjalankan strategi belajar kelompok yang fokus dan produktif.',
      'Melatih berpikir kritis membedakan fakta dari opini dalam tugas.',
    ],
    summary:
      'Belajar rutin 1–2 jam per hari dengan jeda istirahat jauh lebih efektif daripada sistem kebut semalam (SKS) menjelang ujian!',
    sections: [
      {
        heading: '1. Manajemen Waktu Seimbang',
        body: 'Bagi porsi waktu secara adil antara jam sekolah, belajar mandiri 1–2 jam/hari, istirahat tidur, dan hobi penyegar pikiran. Konsistensi kecil menghindari panik mendadak.',
        highlights: [
          '1–2 jam fokus harian memberi daya ingat jangka panjang.',
          'Gunakan kalender dinding/ponsel untuk mencatat tenggat.',
          'Sisihkan waktu hobi agar tidak jenuh.',
        ],
        caption: 'Perbandingan retensi memori: belajar harian vs kebut semalam.',
      },
      {
        heading: '2. Strategi Belajar Kelompok Efektif',
        body: 'Agar tidak berubah jadi sekadar nongkrong, tentukan tujuan belajar sebelum berkumpul, bagi topik pembahasan tiap anggota, dan batasi penggunaan gawai di luar kebutuhan materi.',
        highlights: [
          'Ukuran kelompok ideal: 3–5 orang.',
          'Mulai dengan agenda jelas dan batas waktu selesai.',
          'Saling menjelaskan konsep menguji pemahaman sesungguhnya.',
        ],
        caption: 'Tiga aturan emas mengubah kelompok belajar menjadi super produktif.',
      },
      {
        heading: '3. Berpikir Kritis Memecahkan Masalah',
        body: 'Dalam tugas proyek maupun riset, biasakan membedakan fakta teruji dari opini pribadi, memeriksa kredibilitas sumber, serta mengevaluasi kekuatan argumen sebelum menarik kesimpulan.',
        highlights: [
          'Fakta dapat diverifikasi; opini bersifat penilaian subjektif.',
          'Ajukan pertanyaan "Apa buktinya?" saat membaca klaim.',
          'Gunakan minimal dua sumber tepercaya.',
        ],
        caption: 'Langkah berpikir kritis memisahkan fakta dan opini dalam tugas.',
      },
    ],
    concepts: [
      ['Belajar Terjeda', 'Mengulang materi secara rutin dalam interval singkat dibanding sekaligus.'],
      ['Fakta vs Opini', 'Informasi terukur berbasis bukti vs pandangan pribadi.'],
      ['Agenda Kelompok', 'Target jelas sebelum sesi diskusi belajar bersama dimulai.'],
      ['Evaluasi Belajar', 'Refleksi hasil semester sebelumnya untuk memperbaiki strategi.'],
    ],
    workedExample:
      'Sesi kelompok 60 menit: 10 mnt sepakati soal sulit → 30 mnt tiap orang presentasi 1 bagian → 15 mnt latihan kuis bareng → 5 mnt rangkum poin kunci.',
    reflections: [
      'Pelajaran apa dari hasil semester ganjil yang paling ingin kamu tingkatkan?',
      'Gangguan terbesar apa saat belajar kelompok?',
    ],
    practiceTask:
      'Lakukan evaluasi 1 paragraf atas metode belajarmu semester lalu dan tetapkan 2 perbaikan spesifik untuk semester genap.',
  },
  {
    id: 'bk_x_genap_bab4',
    subjectName: 'Bimbingan Konseling',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Karier: Pemilihan Mapel & Skill Abad 21',
    theme: 'Keputusan Mandiri, Hard Skills & Soft Skills Masa Depan',
    subtitle: 'Menyelaraskan mata pelajaran pilihan dengan tuntutan dunia kerja',
    palette: 'amber',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS X · GENAP',
    chips: ['Keputusan Mandiri', 'Hard & Soft Skills', 'Abad 21'],
    minutes: 35,
    objectives: [
      'Memetakan keterkaitan mata pelajaran pilihan kelas XI dengan rencana masa depan.',
      'Mengambil keputusan karier secara objektif dan mandiri.',
      'Mengenali kombinasi hard skills dan soft skills abad ke-21.',
    ],
    summary:
      'Menjelang kenaikan kelas XI, siswa memilih mata pelajaran pilihan yang strategis sekaligus mulai menanam keterampilan abad ke-21.',
    sections: [
      {
        heading: '1. Pemilihan Mata Pelajaran Pilihan',
        body: 'Pilih mata pelajaran pilihan berdasarkan irisan antara nilai/kemampuan akademik, minat pribadi, serta kebutuhan jurusan studi lanjut atau profesi impian.',
        highlights: [
          'Cek rekomendasi resmi kampus terkait mapel pendukung.',
          'Hindari memilih semata karena gengsi atau ikut teman.',
          'Minta masukan guru mapel, orang tua, dan guru BK.',
        ],
        caption: 'Segitiga pertimbangan objektif memilih mata pelajaran kelas XI.',
      },
      {
        heading: '2. Keputusan Karier Mandiri',
        body: 'Keputusan masa depan adalah perjalananmu sendiri. Kumpulkan informasi akurat, timbang kelebihan dan tantangan tiap pilihan, lalu tetapkan pilihan dengan penuh tanggung jawab.',
        highlights: [
          'Orang tua adalah penasihat terbaik, keputusan dijalani bersama.',
          'Pahami risiko dan usaha yang dibutuhkan di tiap bidang.',
          'Tetap fleksibel belajar hal baru seiring waktu.',
        ],
        caption: 'Tahapan mengambil keputusan jurusan yang matang dan mandiri.',
      },
      {
        heading: '3. Keterampilan Abad ke-21',
        body: 'Dunia masa depan menuntut perpaduan kemampuan teknis (hard skills) dengan kecakapan diri (soft skills): kerja sama tim, komunikasi, kreativitas, adaptabilitas, dan literasi digital.',
        highlights: [
          'Hard skills membuka pintu seleksi; soft skills melambungkan karier.',
          'Latih kerja tim lewat OSIS, ekskul, dan proyek kelas.',
          'Terus perbarui literasi digital secara positif.',
        ],
        caption: 'Kombinasi hard skills dan soft skills untuk sukses abad ke-21.',
      },
    ],
    concepts: [
      ['Hard Skills', 'Keterampilan teknis terukur seperti pemrograman, akuntansi, atau bahasa.'],
      ['Soft Skills', 'Kecakapan interpersonal seperti komunikasi, kepemimpinan, dan adaptabilitas.'],
      ['Adaptabilitas', 'Kelincahan menyesuaikan diri terhadap perubahan zaman dan teknologi.'],
      ['Mapel Pilihan', 'Mata pelajaran peminatan kelas XI–XII pendukung rencana studi.'],
    ],
    workedExample:
      'Siswa bercita-cita menjadi dokter memilih kombinasi Biologi dan Kimia sambil mengasah soft skills empati serta komunikasi melalui ekstrakurikuler PMR.',
    reflections: [
      'Soft skill abad 21 apa yang sudah terasa kuat pada dirimu?',
      'Informasi apa yang masih kurang kamu ketahui sebelum memilih mapel kelas XI?',
    ],
    practiceTask:
      'Tulis matriks keputusan sederhana berisi 2 opsi rencana mapel pilihan kelas XI beserta kelebihan, tantangan, dan alasan pribadimu.',
  },

  // === KELAS XI GANJIL (4 buku) ===
  {
    id: 'bk_xi_ganjil_bab1',
    subjectName: 'Bimbingan Konseling',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Pribadi: Kesehatan Mental & Coping Stress',
    theme: 'Mengenali Pemicu Emosi, Proaktif & Rasa Syukur',
    subtitle: 'Menjaga kesejahteraan psikologis (subjective well-being) remaja',
    palette: 'rose',
    motif: 'bk_mind',
    eyebrow: 'BK KELAS XI · GANJIL',
    chips: ['Mental Health', 'Coping Stress', 'Syukur'],
    minutes: 35,
    objectives: [
      'Menamai dan mengenali pemicu emosi sebelum bereaksi impulsif.',
      'Mempraktikkan teknik coping stress yang sehat.',
      'Membangun sikap proaktif dan kebiasaan bersyukur harian.',
    ],
    summary:
      'Tekanan akademik dan pergaulan di kelas XI menuntut kemampuan regulasi emosi yang matang demi menjaga kesehatan mental.',
    sections: [
      {
        heading: '1. Mengenali Pemicu Emosi',
        body: 'Marah, cemas, atau sedih adalah reaksi manusiawi. Kunci kematangan adalah berhenti sejenak dan menamai perasaan ("Saya sedang lelah dan cemas") sebelum memutuskan tindakan.',
        highlights: [
          'Semua emosi valid, namun tidak semua tindakan diperbolehkan.',
          'Sadari tanda fisik stres (bahu tegang, jantung berdebar).',
          'Menamai emosi langsung menurunkan intensitasnya.',
        ],
        caption: 'Siklus berhenti–kenali–namai–respon saat emosi memuncak.',
      },
      {
        heading: '2. Teknik Coping Stress Sehat',
        body: 'Alih-alih memendam atau meluapkan dengan cara merusak, pilih coping stress sehat: pernapasan dalam (tarik 4 detik, tahan 4, embus 6), menulis jurnal harian, olahraga ringan, atau bercerita pada orang tepercaya.',
        highlights: [
          'Pernapasan dalam menenangkan sistem saraf secara cepat.',
          'Jurnal mengurai pikiran kusut menjadi kalimat jernih.',
          'Bercerita pada guru BK/orang tua meringankan beban.',
        ],
        caption: 'Empat teknik praktis meredakan stres akademik secara sehat.',
      },
      {
        heading: '3. Sikap Proaktif dan Bersyukur',
        body: 'Individu proaktif memusatkan energi pada hal yang bisa dikendalikan alih-alih menyalahkan keadaan. Membiasakan mencatat 3 hal yang disyukuri tiap malam terbukti memperkuat kebahagiaan.',
        highlights: [
          'Fokus pada "Lingkaran Kendali" (usahaku, sikapku, jadwalnya).',
          'Rasa syukur melatih otak melihat sisi baik setiap hari.',
          'Kesehatan mental sama berharganya dengan kesehatan fisik.',
        ],
        caption: 'Lingkaran kendali diri dan dampak positif kebiasaan bersyukur.',
      },
    ],
    concepts: [
      ['Coping Stress', 'Cara seseorang mengatasi dan meredakan tekanan hidup secara sehat.'],
      ['Proaktif', 'Mengambil kendali atas respons diri tanpa terus menyalahkan keadaan.'],
      ['Well-Being', 'Kondisi sejahtera psikologis, tenang, dan bermakna dalam hidup.'],
      ['Jurnaling', 'Menulis isi pikiran dan emosi untuk menjernihkan tekanan batin.'],
    ],
    workedExample:
      'Latihan cepat 4-4-6 sebelum presentasi: tarik napas hidung 4 detik → tahan 4 detik → embuskan perlahan lewat mulut 6 detik. Ulangi 3 kali.',
    reflections: [
      'Teknik coping stress mana yang paling terasa manjur untukmu?',
      'Sebutkan 3 hal kecil hari ini yang patut kamu syukuri!',
    ],
    practiceTask:
      'Buat jurnal syukur dan suasana hati selama 5 hari berturut-turut (2 baris saja per malam).',
  },
  {
    id: 'bk_xi_ganjil_bab2',
    subjectName: 'Bimbingan Konseling',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Sosial: Etika Digital & Komunikasi Empatik',
    theme: 'Saring Sebelum Sharing & Menjaga Batasan Pergaulan',
    subtitle: 'Membangun relasi sehat di dunia nyata maupun ruang siber',
    palette: 'blue',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS XI · GANJIL',
    chips: ['Saring Sebelum Sharing', 'Empati', 'Jejak Digital'],
    minutes: 35,
    objectives: [
      'Menerapkan prinsip Saring Sebelum Sharing untuk menjaga jejak digital.',
      'Mempraktikkan komunikasi asertif dan empatik tanpa menghakimi.',
      'Menjaga batasan pergaulan selaras norma sosial dan agama.',
    ],
    summary:
      'Interaksi remaja hari ini berlangsung dua dunia: tatap muka dan ruang digital. Etika dan empati menjaga hubungan tetap harmonis serta reputasi tetap bersih.',
    sections: [
      {
        heading: '1. Bijak Bermedia Sosial',
        body: 'Setiap unggahan, komentar, dan data membentuk jejak digital permanen. Terapkan prinsip Saring Sebelum Sharing untuk menghindari hoaks, perundungan siber, dan konflik tak perlu.',
        highlights: [
          'Cek: Apakah benar? Apakah perlu? Apakah sopan?',
          'Jangan unggah masalah pribadi saat sedang emosi.',
          'Hormati privasi foto/data milik teman.',
        ],
        caption: 'Tiga saringan utama sebelum menekan tombol unggah atau kirim.',
      },
      {
        heading: '2. Komunikasi Asertif & Empatik',
        body: 'Sampaikan pendapat atau penolakan secara tegas namun sopan tanpa menyakiti. Dengarkan lawan bicara secara aktif untuk memahami sudut pandangnya sebelum menghakimi.',
        highlights: [
          'Empati meredakan salah paham antarteman.',
          'Gunakan kritik membangun, bukan sindiran di status.',
          'Minta maaf tulus bila ucapan sempat melukai.',
        ],
        caption: 'Keseimbangan antara kejujuran diri dan kelembutan empati.',
      },
      {
        heading: '3. Menjaga Batasan Pergaulan',
        body: 'Pertemanan sehat dibangun di atas rasa saling menghormati, tanggung jawab, dan kepatuhan pada norma sosial maupun agama agar setiap remaja tumbuh aman.',
        highlights: [
          'Pilih lingkaran yang saling mengingatkan pada kebaikan.',
          'Komunikasikan batas kenyamanan sejak awal.',
          'Jaga kehormatan diri dan nama baik keluarga.',
        ],
        caption: 'Pilar persahabatan jangka panjang yang sehat dan bermartabat.',
      },
    ],
    concepts: [
      ['Saring Sebelum Sharing', 'Kebiasaan memverifikasi kebenaran dan etika sebelum membagikan pesan.'],
      ['Cyberbullying', 'Perundungan di ruang daring melalui komentar, fitnah, atau pengucilan.'],
      ['Komunikasi Empatik', 'Berbicara sambil berusaha memahami perasaan lawan bicara.'],
      ['Jejak Digital', 'Rekaman permanen aktivitas daring seseorang di internet.'],
    ],
    workedExample:
      'Sebelum mengunggah foto kelompok, tanyakan dulu: "Teman-teman, boleh foto ini saya pasang di story?" — tindakan kecil yang menunjukkan respek tinggi.',
    reflections: [
      'Pernahkah kamu menyesali pesan atau komentar impulsif di internet?',
      'Bagaimana caramu menenangkan konflik grup kelas agar tidak melebar?',
    ],
    practiceTask:
      'Tulis 4 prinsip etika digital pribadimu yang akan kamu pegang di media sosial dan grup obrolan.',
  },
  {
    id: 'bk_xi_ganjil_bab3',
    subjectName: 'Bimbingan Konseling',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Belajar: Mengatasi Burnout & Teknik Pomodoro',
    theme: 'Mengenali Kelelahan Belajar, Skala Prioritas & Mind Mapping',
    subtitle: 'Belajar fokus 25 menit + istirahat 5 menit untuk daya serap optimal',
    palette: 'indigo',
    motif: 'bk_mind',
    eyebrow: 'BK KELAS XI · GANJIL',
    chips: ['Anti-Burnout', 'Pomodoro 25/5', 'Skala Prioritas'],
    minutes: 35,
    objectives: [
      'Mengenali tanda-tanda kejenuhan belajar (burnout) sejak dini.',
      'Menerapkan teknik Pomodoro (25 menit fokus / 5 menit jeda) dan mind mapping.',
      'Menyusun skala prioritas tugas berdasarkan penting dan mendesak.',
    ],
    summary:
      'Beban mata pelajaran pilihan kelas XI bisa memicu kelelahan mental (burnout). Strategi cerdas seperti Pomodoro dan skala prioritas menjaga performa tanpa menguras energi.',
    sections: [
      {
        heading: '1. Mengenali Tanda Burnout Belajar',
        body: 'Burnout ditandai rasa lelah berkepanjangan meski sudah tidur, mudah tersinggung, sulit berkonsentrasi, dan merosotnya motivasi mengerjakan tugas. Bila muncul, beri jeda istirahat berkualitas dan evaluasi beban kegiatan.',
        highlights: [
          'Burnout berbeda dari sekadar malas sesaat.',
          'Istirahat terencana justru mempercepat pemulihan fokus.',
          'Ceritakan bila merasa kewalahan kepada guru atau orang tua.',
        ],
        caption: 'Sinyal awal burnout belajar agar segera ditangani dengan bijak.',
      },
      {
        heading: '2. Teknik Pomodoro & Mind Mapping',
        body: 'Gunakan ritme Pomodoro: 25 menit belajar fokus penuh tanpa notifikasi → 5 menit istirahat peregangan/minum (setelah 4 sesi, istirahat 15–20 menit). Padukan dengan mind mapping untuk merangkum bab kompleks dalam satu peta visual.',
        highlights: [
          '25 menit fokus satu tugas (single-tasking).',
          '5 menit jeda jauh dari layar ponsel.',
          'Mind map menghubungkan ide pokok dengan warna dan cabang.',
        ],
        caption: 'Siklus ritme Pomodoro 25/5 untuk menjaga otak tetap segar.',
      },
      {
        heading: '3. Skala Prioritas Waktu',
        body: 'Kelompokkan aktivitas harian ke empat kuadran: Penting & Mendesak (kerjakan sekarang), Penting & Tidak Mendesak (jadwalkan), Tidak Penting & Mendesak (batasi), Tidak Penting & Tidak Mendesak (kurangi).',
        highlights: [
          'Utamakan tugas penting sebelum mepet tenggat.',
          'Batasi hiburan gawai hingga tugas inti selesai.',
          'Berani mengurangi kegiatan tambahan bila energi habis.',
        ],
        caption: 'Matriks Eisenhower membantu menyusun prioritas mingguan siswa.',
      },
    ],
    concepts: [
      ['Burnout', 'Kelelahan fisik, emosional, dan mental akibat tekanan belajar berkepanjangan.'],
      ['Teknik Pomodoro', 'Metode manajemen fokus 25 menit kerja diikuti 5 menit istirahat.'],
      ['Mind Mapping', 'Teknik catatan bercabang visual yang memudahkan otak mengingat struktur.'],
      ['Skala Prioritas', 'Pengurutan tugas berdasarkan tingkat kepentingan dan urgensi.'],
    ],
    workedExample:
      'Daripada membaca buku 2 jam sambil sesekali membuka ponsel, gunakan 3 siklus Pomodoro (75 menit murni fokus) — hasilnya jauh lebih paham dan masih punya waktu santai!',
    reflections: [
      'Apakah kamu pernah merasakan gejala kejenuhan belajar? Apa pemicunya?',
      'Tugas mana minggu ini yang seharusnya masuk kuadran Penting & Tidak Mendesak?',
    ],
    practiceTask:
      'Uji coba 2 sesi Pomodoro (25/5) hari ini untuk satu mapel sulit dan tuliskan perbandingan tingkat fokusmu.',
  },
  {
    id: 'bk_xi_ganjil_bab4',
    subjectName: 'Bimbingan Konseling',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Karier: Jalur Lanjutan & Soft Skills',
    theme: 'Mengenal SNBP, SNBT, Kedinasan, Vokasi & Wirausaha',
    subtitle: 'Memetakan peluang sejak kelas XI agar kelas XII tenang dan terarah',
    palette: 'amber',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS XI · GANJIL',
    chips: ['SNBP / SNBT', 'Vokasi', 'Adversity Q.'],
    minutes: 40,
    objectives: [
      'Mengenali perbedaan jalur masuk PTN (SNBP, SNBT, mandiri), kedinasan, vokasi, dan wirausaha.',
      'Menyelaraskan nilai rapor, hobi, dan asesmen BK untuk memilih arah studi.',
      'Melatih soft skills termasuk kerja sama, disiplin, dan adversity quotient.',
    ],
    summary:
      'Kelas XI adalah waktu emas merancang peta jalan pasca-SMA agar di kelas XII kamu sudah bergerak tenang dan terarah.',
    sections: [
      {
        heading: '1. Refleksi Potensi & Asesmen',
        body: 'Periksa kembali nilai rapor yang konsisten tinggi, hobi yang kamu cintai, serta hasil asesmen psikologis/minat bakat dari guru BK untuk menyaring bidang studi paling selaras.',
        highlights: [
          'SNBP menilai konsistensi rapor semester 1–5 dan prestasi.',
          'Pertimbangkan kenyamanan jangka panjang saat belajar bidang itu.',
          'Konsultasikan hasil asesmen bersama orang tua.',
        ],
        caption: 'Tiga cermin pemetaan jurusan: rapor, minat, dan asesmen BK.',
      },
      {
        heading: '2. Ragam Jalur Seleksi Lanjutan',
        body: 'Kenali minimal lima opsi: SNBP (jalur prestasi rapor), SNBT (tes berbasis komputer/UTBK), Jalur Mandiri kampus, Sekolah Kedinasan, serta Pendidikan Vokasi (Diploma/politeknik siap kerja) dan Wirausaha.',
        highlights: [
          'Siapkan rencana A dan rencana B agar selalu tenang.',
          'Pantau syarat resmi SNPMB dan kampus incaran.',
          'Vokasi unggul pada praktik keterampilan industri.',
        ],
        caption: 'Peta lima jalur utama lulusan SMA menuju kuliah dan karier.',
      },
      {
        heading: '3. Melatih Soft Skills & Daya Juang',
        body: 'Dunia kuliah dan kerja sangat menghargai kerja sama tim, disiplin, tanggung jawab, serta ketahanan menghadapi masalah (adversity quotient / AQ).',
        highlights: [
          'AQ tinggi membuatmu bangkit lebih cepat dari kegagalan.',
          'Latih tanggung jawab lewat proyek dan organisasi sekolah.',
          'Bangun portofolio prestasi atau karya sejak kelas XI.',
        ],
        caption: 'Bekal soft skills dan daya juang untuk bersaing sehat di masa depan.',
      },
    ],
    concepts: [
      ['SNBP', 'Seleksi Nasional Berdasarkan Prestasi (nilai rapor & portofolio).'],
      ['SNBT', 'Seleksi Nasional Berdasarkan Tes berbasis komputer (UTBK).'],
      ['Pendidikan Vokasi', 'Jalur Diploma (D1–D4) berorientasi keterampilan terapan siap kerja.'],
      ['Adversity Quotient', 'Skor ketahanan dan daya juang seseorang saat menghadapi rintangan.'],
    ],
    workedExample:
      'Siswa kelas XI menargetkan jurusan Teknik Sipil: ia menjaga tren naik nilai Matematika dan Fisika untuk SNBP, sekaligus mulai latihan soal penalaran SNBT 1× seminggu.',
    reflections: [
      'Jalur seleksi mana yang paling sesuai dengan kekuatan belajarmu saat ini?',
      'Bagaimana caramu menjaga konsistensi nilai rapor mulai semester ini?',
    ],
    practiceTask:
      'Riset 2 program studi atau jalur karier impianmu (nama kampus/lembaga, jalur seleksi, dan 2 syarat utamanya) lalu tulis dalam ringkasan singkat.',
  },

  // === KELAS XI GENAP (4 buku) ===
  {
    id: 'bk_xi_genap_bab1',
    subjectName: 'Bimbingan Konseling',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Pribadi: Adversity Quotient & Berpikir Positif',
    theme: 'Tangguh Menghadapi Kegagalan dan Menghargai Diri',
    subtitle: 'Menjaga kesehatan mental di tengah perbandingan media sosial',
    palette: 'rose',
    motif: 'bk_mind',
    eyebrow: 'BK KELAS XI · GENAP',
    chips: ['Daya Juang', 'Berpikir Positif', 'Apresiasi Diri'],
    minutes: 35,
    objectives: [
      'Membangun daya juang (adversity quotient) menghadapi kegagalan atau perubahan.',
      'Menyalurkan stres melalui olahraga, jurnal, dan bercerita.',
      'Menghindari perbandingan berlebihan di media sosial.',
    ],
    summary:
      'Pola pikir positif dan daya juang (adversity quotient) menopangmu tetap tegak ketika menghadapi nilai tak sesuai harapan atau perubahan situasi.',
    sections: [
      {
        heading: '1. Mengelola Stres dan Emosi',
        body: 'Kenali pemicu stres lebih awal, lalu salurkan lewat aktivitas sehat seperti olahraga, menulis jurnal, atau berdiskusi bersama orang yang kamu percaya.',
        highlights: [
          'Jangan memendam kelelahan terlalu lama.',
          'Ubah kegagalan menjadi evaluasi langkah berikutnya.',
          'Tubuh yang bergerak aktif meredakan pikiran penat.',
        ],
        caption: 'Saluran sehat menghadapi tekanan akademik di semester genap.',
      },
      {
        heading: '2. Bersyukur & Berpikir Positif',
        body: 'Pusatkan perhatian pada langkah yang bisa dikendalikan alih-alih meratapi keadaan. Pola pikir bertumbuh (growth mindset) memandang kesulitan sebagai latihan memperkuat diri.',
        highlights: [
          'Ganti "Saya tidak bisa" menjadi "Saya belum bisa, perlu latihan."',
          'Fokus pada kemajuan harian sekecil apa pun.',
          'Bersyukur melindungi hati dari rasa cemas berlebih.',
        ],
        caption: 'Perbedaan kalimat pola pikir tetap vs pola pikir bertumbuh.',
      },
      {
        heading: '3. Menghargai Karya & Potensi Diri',
        body: 'Media sosial sering hanya memajang cuplikan terbaik hidup orang lain. Hentikan perbandingan berlebihan dan apresiasi setiap proses belajar yang berhasil kamu lalui.',
        highlights: [
          'Setiap orang memiliki garis waktu sukses berbeda.',
          'Beri dirimu pujian jujur setelah usaha sungguh-sungguh.',
          'Kurangi mengikuti akun yang memicu rasa minder.',
        ],
        caption: 'Melindungi harga diri dari jebakan perbandingan daring.',
      },
    ],
    concepts: [
      ['Growth Mindset', 'Keyakinan bahwa kemampuan dapat tumbuh lewat usaha dan belajar.'],
      ['Adversity Quotient', 'Kemampuan bertahan, bangkit, dan mencari solusi saat gagal.'],
      ['Social Comparison', 'Kebiasaan membandingkan hidup nyata dengan sorotan medsos orang lain.'],
      ['Apresiasi Diri', 'Penghargaan jujur terhadap usaha dan kemajuan pribadi.'],
    ],
    workedExample:
      'Ketika nilai ulangan turun, siswa ber-AQ tinggi tidak menyerah — ia memeriksa bagian yang salah, bertanya pada guru, dan memperbaiki strategi belajar untuk bab berikutnya.',
    reflections: [
      'Kegagalan kecil apa di masa lalu yang ternyata membuatmu lebih kuat hari ini?',
      'Satu hal apa tentang proses belajarmu bulan ini yang patut kamu apresiasi?',
    ],
    practiceTask:
      'Tuliskan 3 kalimat negatif yang sering muncul di kepalamu saat gagal, lalu ubah ketiganya menjadi kalimat growth mindset.',
  },
  {
    id: 'bk_xi_genap_bab2',
    subjectName: 'Bimbingan Konseling',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Sosial: Persahabatan Sehat & Problem Solving',
    theme: 'Komunikasi Asertif & Menyelesaikan Perbedaan Secara Dewasa',
    subtitle: 'Memilih lingkaran positif dan mencari jalan tengah bersama',
    palette: 'blue',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS XI · GENAP',
    chips: ['Persahabatan', 'Problem Solving', 'Jalan Tengah'],
    minutes: 35,
    objectives: [
      'Membina persahabatan sejati yang mendukung pertumbuhan positif.',
      'Menyampaikan penolakan jujur dan sopan terhadap ajakan merugikan.',
      'Menerapkan langkah problem solving sehat saat terjadi perbedaan pendapat.',
    ],
    summary:
      'Persahabatan dewasa tidak menuntut selalu sepaham, melainkan kesediaan saling mendengarkan dan mencari solusi adil saat berbeda pendapat.',
    sections: [
      {
        heading: '1. Komunikasi Asertif dalam Relasi',
        body: 'Sampaikan pendapat, perasaan, atau penolakan dengan jujur dan sopan tanpa menyinggung. Kejelasan mencegah kesalahpahaman menumpuk menjadi konflik besar.',
        highlights: [
          'Ungkapkan harapan dengan jelas, hindari kode diam yang membingungkan.',
          'Hormati hak teman untuk memiliki pendapat berbeda.',
          'Selesaikan masalah langsung berdua sebelum melebar.',
        ],
        caption: 'Kunci komunikasi jernih menjaga persahabatan tetap utuh.',
      },
      {
        heading: '2. Membina Persahabatan Sejati',
        body: 'Pilih lingkungan pertemanan yang mendukung cita-cita, kejujuran, dan kebaikanmu. Sahabat sejati berani mengingatkan saat keliru dan menghormati keputusanmu menolak hal negatif.',
        highlights: [
          'Lingkungan positif menularkan semangat belajar dan karakter baik.',
          'Hargai teman yang jujur mengingatkan kesalahanmu.',
          'Jauhkan diri dari tekanan kelompok yang merugikan.',
        ],
        caption: 'Ciri lingkaran pertemanan yang mendorong pertumbuhan positif.',
      },
      {
        heading: '3. Problem Solving Bersama',
        body: 'Saat berbeda pendapat: dengarkan sudut pandang lawan bicara terlebih dahulu → temukan kebutuhan bersama → rumuskan beberapa opsi jalan tengah → sepakati solusi terbaik dengan kepala dingin.',
        highlights: [
          'Tujuannya bukan menang debat, tetapi menyelesaikan masalah.',
          'Tahan emosi agar fokus pada solusi, bukan kesalahan lalu.',
          'Evaluasi bersama apakah kesepakatan berjalan adil.',
        ],
        caption: 'Empat langkah dewasa menyelesaikan konflik antarteman.',
      },
    ],
    concepts: [
      ['Problem Solving', 'Keterampilan mengurai konflik dan menemukan solusi saling menguntungkan.'],
      ['Jalan Tengah', 'Kesepakatan kompromi yang adil bagi pihak-pihak yang berbeda.'],
      ['Peer Pressure', 'Tekanan dari teman sebaya agar mengikuti perilaku tertentu.'],
      ['Resolusi Sehat', 'Penyelesaian konflik tanpa kekerasan, dendam, atau gosip.'],
    ],
    workedExample:
      'Dua kelompok beda pendapat soal tema acara kelas: moderator meminta tiap pihak bicara 2 menit tanpa dipotong, lalu bersama menggabungkan unsur terbaik dari kedua ide.',
    reflections: [
      'Ciri sahabat seperti apa yang paling membuatmu merasa aman dan berkembang?',
      'Saat marah karena beda pendapat, langkah apa yang membantumu kembali tenang?',
    ],
    practiceTask:
      'Ceritakan satu contoh konflik sederhana remaja (fiktif) dan susun langkah penyelesaiannya memakai 4 tahap problem solving.',
  },
  {
    id: 'bk_xi_genap_bab3',
    subjectName: 'Bimbingan Konseling',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Belajar: Integritas Akademik (Anti-Menyontek)',
    theme: 'Mengatasi Prokrastinasi, Variasi Belajar & Kejujuran',
    subtitle: 'Nilai jujur adalah tolok ukur sejati kemampuan dirimu',
    palette: 'indigo',
    motif: 'bk_mind',
    eyebrow: 'BK KELAS XI · GENAP',
    chips: ['Anti-Menyontek', 'Target Harian', 'Belajar Berjeda'],
    minutes: 35,
    objectives: [
      'Membagi tugas besar menjadi target harian kecil untuk mencegah menunda.',
      'Memvariasikan metode belajar guna mencegah kebosanan dan kejenuhan.',
      'Menjunjung tinggi integritas akademik dengan menolak perilaku menyontek.',
    ],
    summary:
      'Menyontek hanya memberi angka sesaat, tetapi mengikis rasa percaya diri. Dengan target harian dan metode variatif, kamu mampu meraih nilai jujur yang membanggakan.',
    sections: [
      {
        heading: '1. Pecah Tugas Jadi Target Harian',
        body: 'Gunakan skala prioritas penting–mendesak dan pecah tugas besar (seperti makalah atau proyek) menjadi langkah kecil 20–30 menit per hari agar tidak menumpuk menjelang tenggat.',
        highlights: [
          'Hari 1 kerangka → Hari 2 cari data → Hari 3 ketik → Hari 4 rapikan.',
          'Centang daftar selesai memicu rasa puas positif.',
          'Cukup waktu membuatmu tak tergoda menyalin tugas teman.',
        ],
        caption: 'Menghindari panik akhir waktu dengan mencicil target harian.',
      },
      {
        heading: '2. Variasikan Metode Belajar',
        body: 'Cegah kejenuhan dengan mengganti cara belajar: mind mapping, diskusi kelompok singkat, kartu kilat (flashcard), dan teknik belajar berjeda disertai istirahat cukup.',
        highlights: [
          'Variasi menjaga rasa ingin tahu dan konsentrasi.',
          'Istirahat tidur cukup membantu otak menyimpan memori.',
          'Ajarkan kembali materi ke teman untuk menguji pemahaman.',
        ],
        caption: 'Empat metode belajar variatif yang menjaga otak tetap antusias.',
      },
      {
        heading: '3. Integritas Akademik Anti-Menyontek',
        body: 'Menyontek menipu diri sendiri karena menyembunyikan bagian mana yang belum dikuasai. Nilai dari usaha jujur menjadi cermin akurat untuk berkembang dan membangun harga diri kokoh.',
        highlights: [
          'Percaya pada hasil keringat belajar sendiri.',
          'Kejujuran akademik adalah bekal kuliah dan karier.',
          'Nilai sedang tapi jujur lebih terhormat daripada tinggi hasil curang.',
        ],
        caption: 'Alasan psikologis mengapa kejujuran membangun rasa percaya diri sejati.',
      },
    ],
    concepts: [
      ['Integritas Akademik', 'Kejujuran dan tanggung jawab dalam ujian, tugas, dan karya tulis.'],
      ['Flashcard', 'Kartu ringkas tanya-jawab untuk mengulang konsep cepat.'],
      ['Target Harian', 'Pecahan kecil dari tugas besar agar mudah segera dimulai.'],
      ['Tolok Ukur Sejati', 'Nilai jujur yang akurat menunjukkan posisi pemahaman kita.'],
    ],
    workedExample:
      'Memecah persiapan ulangan 1 bab dalam 4 hari (30 mnt/hari) terbukti menghasilkan pemahaman lebih mantap dan nol godaan membawa contekan.',
    reflections: [
      'Apa penyebab utama sebagian siswa tergoda menyontek saat ujian?',
      'Metode belajar mana yang ingin kamu coba minggu depan?',
    ],
    practiceTask:
      'Pilih 1 tugas/ulangan mendatang dan buat jadwal cicilan 4 langkah kecil menuju tenggat waktunya.',
  },
  {
    id: 'bk_xi_genap_bab4',
    subjectName: 'Bimbingan Konseling',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Karier: Rencana Tindakan Kelas XII',
    theme: 'Menyelaraskan Minat, Diskusi Orang Tua & Target Akademik',
    subtitle: 'Menyiapkan langkah nyata sebelum memasuki tahun terakhir SMA',
    palette: 'amber',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS XI · GENAP',
    chips: ['Action Plan XII', 'Diskusi Ortu', 'Target Akademik'],
    minutes: 35,
    objectives: [
      'Menyimpulkan kecocokan minat, bakat, dan nilai kerja pribadi.',
      'Menggali informasi konkret jalur seleksi kuliah, vokasi, atau kerja.',
      'Menyusun rencana tindakan kelas XII bersama orang tua dan guru BK.',
    ],
    summary:
      'Akhir kelas XI adalah momen terbaik menyusun rencana tindakan (action plan) agar tahun akhir kelas XII berjalan fokus dan minim kebingungan.',
    sections: [
      {
        heading: '1. Merangkum Potensi & Nilai Kerja',
        body: 'Amati mata pelajaran yang paling dikuasai, aktivitas yang kamu nikmati, dan nilai kerja yang penting bagimu (misal membantu sesama, kreativitas, kestabilan, atau inovasi teknologi).',
        highlights: [
          'Karier ideal menyatukan kemampuan, minat, dan nilai pribadi.',
          'Catat prestasi atau proyek yang paling membanggakan.',
          'Kenali lingkungan kerja yang membuatmu bersemangat.',
        ],
        caption: 'Menyelaraskan tiga kompas utama sebelum melangkah ke kelas XII.',
      },
      {
        heading: '2. Riset Mendalam Jalur Lanjutan',
        body: 'Bandingkan akreditasi, biaya kuliah, prospek lulusan, lokasi, serta peluang beasiswa dari perguruan tinggi, politeknik vokasi, maupun peluang kerja yang relevan.',
        highlights: [
          'Simpan daftar 2–3 kampus/jalur incaran resmi.',
          'Tanya pengalaman alumni SMAN 2 Buay Bahuga.',
          'Hitung kesiapan biaya dan opsi beasiswa sejak dini.',
        ],
        caption: 'Daftar periksa riset kampus, beasiswa, dan peluang karier.',
      },
      {
        heading: '3. Diskusi & Rencana Tindakan',
        body: 'Diskusikan rencanamu secara terbuka dengan orang tua dan guru BK. Susun target nilai rapor, jadwal latihan tes, serta persiapan dokumen agar kelas XII terasa terstruktur.',
        highlights: [
          'Dukungan orang tua membuat langkah terasa jauh lebih mantap.',
          'Tulis tenggat waktu penting kelas XII.',
          'Selalu siapkan rencana cadangan yang sama baiknya.',
        ],
        caption: 'Sinergi siswa, orang tua, dan guru BK menyambut kelas XII.',
      },
    ],
    concepts: [
      ['Nilai Kerja', 'Hal bermakna yang kamu cari dari profesi seperti pengabdian atau inovasi.'],
      ['Action Plan', 'Rencana langkah terukur berisi target, jadwal, dan pihak pendukung.'],
      ['Alumni Networking', 'Bertanya pengalaman nyata kepada kakak kelas yang sudah kuliah/kerja.'],
      ['Akreditasi', 'Penilaian mutu resmi suatu program studi atau perguruan tinggi.'],
    ],
    workedExample:
      'Action plan liburan naik kelas XII: riset 3 jurusan → bicara dengan orang tua → ikut bincang alumni → susun jadwal latihan literasi dan numerasi 3×/minggu.',
    reflections: [
      'Apakah orang tuamu sudah mengetahui cita-cita utamamu saat ini?',
      'Keterampilan apa yang perlu mulai kamu asah saat liburan naik kelas XII?',
    ],
    practiceTask:
      'Susun 1 halaman "Rencana Tindakan Kelas XII" berisi target utama, 2 alternatif jalur, jadwal persiapan awal, dan catatan hasil diskusi singkat bersama orang tua.',
  },

  // === KELAS XII GANJIL (4 buku) ===
  {
    id: 'bk_xii_ganjil_bab1',
    subjectName: 'Bimbingan Konseling',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Konsep Diri, RIASEC/MBTI & SWOT Pribadi',
    theme: 'Mengenal Diri Secara Utuh Sebelum Memilih Masa Depan',
    subtitle: 'Memetakan kekuatan, kelemahan, peluang, dan ancaman diri',
    palette: 'indigo',
    motif: 'bk_mind',
    eyebrow: 'BK KELAS XII · GANJIL',
    chips: ['RIASEC / MBTI', 'SWOT Pribadi', 'Self-Esteem'],
    minutes: 40,
    objectives: [
      'Memahami pendekatan kepribadian karier seperti RIASEC dan MBTI.',
      'Menyusun analisis SWOT pribadi secara jujur dan objektif.',
      'Menjaga harga diri (self-esteem) dan kematangan emosi di tahun terakhir SMA.',
    ],
    summary:
      'Langkah pertama merancang masa depan adalah memahami dirimu secara utuh—bukan sekadar ikut arus teman—melalui pemetaan minat-bakat, RIASEC, dan SWOT pribadi.',
    sections: [
      {
        heading: '1. Minat, Bakat & Tipe RIASEC',
        body: 'Teori RIASEC Holland mengelompokkan tipe lingkungan karier menjadi enam: Realistic (praktis/alat), Investigative (riset/analisis), Artistic (kreatif), Social (membantu orang), Enterprising (memimpin/bisnis), dan Conventional (teratur/data). MBTI melengkapi pemahaman gaya energi dan pengambilan keputusan.',
        highlights: [
          'Gunakan hasil tes sebagai panduan eksplorasi, bukan kotak kaku.',
          'Umumnya tiap orang memiliki kombinasi 2–3 tipe terkuat.',
          'Cocokkan gaya kerjamu dengan suasana jurusan incaran.',
        ],
        caption: 'Enam tipe kepribadian karier RIASEC untuk pemetaan jurusan.',
      },
      {
        heading: '2. Analisis SWOT Pribadi',
        body: 'Petakan dirimu dalam 4 kotak: Strengths (kekuatan/keunggulanmu), Weaknesses (kelemahan yang perlu diperbaiki), Opportunities (peluang seperti beasiswa atau dukungan daerah), dan Threats (tantangan seperti persaingan atau rasa mudah menyerah).',
        highlights: [
          'Strengths & Weaknesses berasal dari dalam dirimu.',
          'Opportunities & Threats berasal dari lingkungan luar.',
          'Ubah kelemahan menjadi rencana belajar spesifik.',
        ],
        caption: 'Matriks SWOT pribadi membantu menyusun strategi pengembangan diri.',
      },
      {
        heading: '3. Self-Esteem & Kematangan Emosi',
        body: 'Tahun terakhir penuh tekanan seleksi. Jaga harga diri sehat dan kelola stres agar keputusan penting tetap lahir dari pikiran jernih, bukan kepanikan.',
        highlights: [
          'Percaya pada nilaimu terlepas dari hasil satu tes.',
          'Kelola cemas dengan istirahat dan rencana realistis.',
          'Jadikan guru BK mitra diskusi tepercaya.',
        ],
        caption: 'Ketenangan emosi menjaga kejernihan keputusan masa depan.',
      },
    ],
    concepts: [
      ['RIASEC', 'Enam kategori minat karier Holland (R, I, A, S, E, C).'],
      ['MBTI', 'Pendekatan tipe kepribadian terkait energi, persepsi, dan keputusan.'],
      ['SWOT Pribadi', 'Analisis Strengths, Weaknesses, Opportunities, dan Threats diri.'],
      ['Self-Esteem', 'Penilaian sehat mengenai harga diri dan kemampuan diri sendiri.'],
    ],
    workedExample:
      'Contoh SWOT ringkas: S = nilai Biologi tinggi & teliti; W = mudah gugup saat tes berwaktu; O = kuota SNBP & beasiswa KIP-K; T = persaingan tinggi → Solusi: rutin simulasi tryout berwaktu.',
    reflections: [
      'Dua huruf RIASEC mana yang paling terasa menggambarkan dirimu?',
      'Satu kelemahan apa yang paling mendesak diubah menjadi kekuatan?',
    ],
    practiceTask:
      'Buat matriks SWOT pribadimu (minimal 2 poin per kotak) beserta 2 langkah aksi nyata dari analisis tersebut.',
  },
  {
    id: 'bk_xii_ganjil_bab2',
    subjectName: 'Bimbingan Konseling',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Empat Alternatif Karier Pasca-SMA',
    theme: 'Perguruan Tinggi, Kursus/LPK, Kerja-Wirausaha & Keluarga',
    subtitle: 'Menimbang kesiapan dan tujuan pada setiap jalur kehidupan',
    palette: 'amber',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS XII · GANJIL',
    chips: ['PTN/PTS', 'LPK / Kerja', 'Wirausaha'],
    minutes: 35,
    objectives: [
      'Memahami karakteristik empat jalur utama setelah lulus SMA.',
      'Menimbang kesesuaian masing-masing jalur dengan kondisi dan tujuan pribadi.',
      'Menghargai bahwa setiap pilihan yang dijalani matang layak dihormati.',
    ],
    summary:
      'Setelah lulus SMA, jalan sukses tidak hanya satu! Ada empat jalur utama yang dapat dipertimbangkan secara bijak sesuai kondisi, potensi, dan cita-citamu.',
    sections: [
      {
        heading: '1. Melanjutkan Studi & Kursus/LPK',
        body: 'Perguruan Tinggi (PTN, PTS, kedinasan; jenjang D1–D4 atau S1) cocok bagi pendalaman akademik/terapan. Bagi yang ingin cepat menguasai keahlian praktis industri, kursus bersertifikat atau Lembaga Pelatihan Kerja (LPK) menjadi jembatan efisien.',
        highlights: [
          'D1–D4 menekankan praktik siap kerja; S1 menekankan analisis.',
          'LPK memberi sertifikasi keterampilan singkat untuk industri.',
          'Cek kredibilitas lembaga sebelum mendaftar.',
        ],
        caption: 'Perbandingan jalur pendidikan tinggi akademik, vokasi, dan LPK.',
      },
      {
        heading: '2. Memasuki Dunia Kerja atau Wirausaha',
        body: 'Kamu dapat langsung melamar pekerjaan memanfaatkan hard skills & soft skills yang ada, atau merintis usaha mandiri dari peluang lokal di sekitarmu dengan perencanaan modal terukur.',
        highlights: [
          'Pelajari alur melamar kerja, CV rapi, dan wawancara.',
          'Wirausaha dimulai kecil dari masalah nyata di sekitar.',
          'Tetap terbuka belajar sambil bekerja di masa depan.',
        ],
        caption: 'Peluang langsung berkarya melalui pekerjaan profesional maupun wirausaha.',
      },
      {
        heading: '3. Kesiapan Kehidupan Berkeluarga',
        body: 'Sebagian orang memilih memasuki kehidupan berkeluarga. Pilihan ini menuntut kematangan fisik, mental, emosional, sosial, hukum, dan finansial karena membawa tanggung jawab seumur hidup.',
        highlights: [
          'Hindari keputusan tergesa-gesa tanpa kesiapan matang.',
          'Kemandirian ekonomi & kedewasaan emosi sangat krusial.',
          'Pahami dampak kesehatan dan hukum usia menikah.',
        ],
        caption: 'Lima aspek kesiapan matang sebelum memasuki hidup berkeluarga.',
      },
    ],
    concepts: [
      ['LPK', 'Lembaga Pelatihan Kerja penyelenggara kursus keterampilan praktis.'],
      ['Sertifikasi', 'Bukti resmi kompetensi keahlian tertentu di dunia kerja.'],
      ['Kewirausahaan', 'Kemampuan menangkap peluang dan mengelola usaha mandiri.'],
      ['Kematangan Finansial', 'Kemampuan mengelola penghasilan untuk memenuhi tanggung jawab hidup.'],
    ],
    workedExample:
      'Siswa yang ingin segera membantu ekonomi keluarga dapat mengambil jalur kerja/LPK singkat terlebih dahulu, sambil merencanakan kuliah kelas karyawan atau terbuka di tahun berikutnya.',
    reflections: [
      'Jalur mana yang paling sesuai dengan situasi keluarga dan tujuanmu 3 tahun ke depan?',
      'Mengapa menghormati pilihan hidup berbeda dari teman sangat penting?',
    ],
    practiceTask:
      'Bandingkan 2 jalur pasca-SMA yang paling kamu minati (biaya, durasi persiapan, peluang hasil, dan langkah awal).',
  },
  {
    id: 'bk_xii_ganjil_bab3',
    subjectName: 'Bimbingan Konseling',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Persiapan Praktis: SMART, Beasiswa & CV',
    theme: 'Mengubah Cita-Cita Menjadi Rencana Teknis Terukur',
    subtitle: 'Menyusun target SMART, riset beasiswa, dan dokumen lamaran kerja',
    palette: 'teal',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS XII · GANJIL',
    chips: ['Target SMART', 'Beasiswa', 'CV & Lamaran'],
    minutes: 40,
    objectives: [
      'Merumuskan tujuan karier menggunakan kriteria SMART.',
      'Melakukan riset jalur seleksi, akreditasi, prospek kerja, dan beasiswa.',
      'Menyusun dasar Curriculum Vitae (CV) dan surat lamaran kerja yang rapi.',
    ],
    summary:
      'Agar rencana tidak berhenti sebatas angan-angan, semester ganjil kelas XII membekali siswa keterampilan teknis: target SMART, riset beasiswa, dan menyusun CV.',
    sections: [
      {
        heading: '1. Menetapkan Tujuan SMART',
        body: 'Rumuskan cita-cita yang Specific (jelas), Measurable (terukur), Achievable (dapat dicapai), Relevant (sesuai minat/kemampuan), dan Time-bound (punya tenggat jelas), baik jangka pendek (1–2 tahun) maupun panjang (5–10 tahun).',
        highlights: [
          'Contoh kabur: "Saya ingin sukses kuliah."',
          'Contoh SMART: "Lulus SNBT prodi Akuntansi 2027 lewat latihan 50 soal/minggu."',
          'Evaluasi kemajuan SMART setiap akhir bulan.',
        ],
        caption: 'Lima elemen formula SMART mengubah mimpi menjadi tindakan nyata.',
      },
      {
        heading: '2. Riset Jurusan & Peluang Beasiswa',
        body: 'Pelajari syarat seleksi masuk, akreditasi prodi, prospek lulusan, serta ragam bantuan biaya pendidikan (seperti KIP Kuliah, beasiswa daerah, yayasan swasta, maupun prestasi kampus).',
        highlights: [
          'Catat jadwal pendaftaran dan dokumen persyaratan sejak awal.',
          'Siapkan berkas penting (rapor, KTP/KK, sertifikat) dalam satu map digital.',
          'Pantau hanya situs resmi agar terhindar dari penipuan.',
        ],
        caption: 'Langkah sistematis meriset jurusan dan mengumpulkan berkas beasiswa.',
      },
      {
        heading: '3. Menyusun CV & Dokumen Lamaran',
        body: 'CV yang baik singkat (1 halaman), jujur, rapi, memuat kontak aktif, riwayat pendidikan, pengalaman organisasi/ekskul, keahlian, dan prestasi relevan. Latih pula dasar surat lamaran, psikotes, dan wawancara.',
        highlights: [
          'Hindari desain terlalu ramai dan kesalahan ejaan.',
          'Gunakan alamat email yang tampak profesional.',
          'Tonjolkan pencapaian nyata dan kejujuran data.',
        ],
        caption: 'Anatomi dasar CV satu halaman yang bersih dan profesional.',
      },
    ],
    concepts: [
      ['SMART', 'Kerangka tujuan: Specific, Measurable, Achievable, Relevant, Time-bound.'],
      ['Beasiswa', 'Bantuan biaya pendidikan berbasis prestasi atau dukungan ekonomi.'],
      ['Curriculum Vitae', 'Ringkasan terstruktur profil, pendidikan, pengalaman, dan keahlian.'],
      ['Psikotes', 'Tes potensi dasar dan kepribadian dalam seleksi kerja maupun kampus.'],
    ],
    workedExample:
      'Template poin prestasi di CV: "Bendahara OSIS SMAN 2 Buay Bahuga (2025–2026): Mengelola anggaran 4 kegiatan sekolah dengan laporan kas 100% transparan dan tepat waktu."',
    reflections: [
      'Apakah seluruh sertifikat dan dokumen pentingmu sudah tersimpan rapi?',
      'Satu pengalaman organisasi atau proyek apa yang paling layak tampil di CV-mu?',
    ],
    practiceTask:
      'Buat 1 draf target SMART jangka pendekmu (1–2 tahun) dan susun kerangka CV 1 halaman berisi data dirimu yang jujur.',
  },
  {
    id: 'bk_xii_ganjil_bab4',
    subjectName: 'Bimbingan Konseling',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Teknik Pengambilan Keputusan & Plan B',
    theme: 'Langkah Rasional Memilih Masa Depan Tanpa Menyesal',
    subtitle: 'Membandingkan data, risiko, dan menyiapkan rencana cadangan',
    palette: 'indigo',
    motif: 'bk_mind',
    eyebrow: 'BK KELAS XII · GANJIL',
    chips: ['4 Langkah', 'Hitung Risiko', 'Plan B'],
    minutes: 35,
    objectives: [
      'Menerapkan empat langkah rasional dalam mengambil keputusan karier.',
      'Menimbang keuntungan, risiko, minat, akademik, dan dukungan ekonomi keluarga.',
      'Menyiapkan rencana cadangan (Plan B) yang matang.',
    ],
    summary:
      'Keputusan besar tidak perlu membuatmu panik. Empat langkah rasional plus Plan B membuatmu melangkah yakin dan siap menanggung konsekuensinya.',
    sections: [
      {
        heading: '1. Identifikasi & Kumpulkan Informasi',
        body: 'Langkah 1: tentukan apa yang sebenarnya ingin kamu capai. Langkah 2: kumpulkan fakta sebanyak mungkin mengenai syarat, biaya, serta tantangan dari guru BK, alumni, orang tua, dan sumber resmi.',
        highlights: [
          'Keputusan kuat lahir dari data akurat, bukan rumor.',
          'Dengarkan pengalaman orang yang sudah menjalani jalur itu.',
          'Tulis semua fakta di atas kertas agar tampak jernih.',
        ],
        caption: 'Dua langkah awal pengambilan keputusan berbasis fakta.',
      },
      {
        heading: '2. Bandingkan Keuntungan dan Risiko',
        body: 'Langkah 3: timbang pro dan kontra tiap opsi berdasarkan empat saringan: kemampuan akademik, minat pribadi, peluang masa depan, dan kesiapan ekonomi keluarga.',
        highlights: [
          'Jujur menilai peluang realistis masing-masing pilihan.',
          'Diskusikan kesiapan finansial secara hangat bersama orang tua.',
          'Pilih yang paling seimbang, bukan sekadar terdengar keren.',
        ],
        caption: 'Timbangan empat faktor menilai untung dan risiko tiap opsi.',
      },
      {
        heading: '3. Tetapkan Pilihan & Rencana Cadangan (Plan B)',
        body: 'Langkah 4: tentukan pilihan terbaik (Plan A) sekaligus susun Plan B yang sama bermartabatnya bila rencana utama menemui kendala. Plan B bukan tanda pesimis, melainkan tanda kedewasaan!',
        highlights: [
          'Plan B menghapus rasa hancur jika satu pintu tertutup.',
          'Komitmen penuh jalani Plan A tanpa berhenti berikhtiar.',
          'Banyak orang sukses justru bersinar lewat Plan B mereka.',
        ],
        caption: 'Pentingnya Plan A yang berani dan Plan B yang siap pakai.',
      },
    ],
    concepts: [
      ['Pengambilan Keputusan', 'Proses rasional memilih opsi terbaik dari beberapa alternatif.'],
      ['Analisis Risiko', 'Menakar kemungkinan hambatan dan biaya dari tiap keputusan.'],
      ['Plan B', 'Rencana cadangan bermutu jika pilihan utama belum tercapai.'],
      ['Konsekuensi', 'Akibat nyata dari pilihan yang siap ditanggung secara dewasa.'],
    ],
    workedExample:
      'Plan A: SNBP/SNBT prodi Informatika PTN; Plan B: Politeknik vokasi Rekayasa Perangkat Lunak atau kursus intensif pemrograman sambil mendaftar tahun depan.',
    reflections: [
      'Apakah kamu sudah menyiapkan Plan B yang benar-benar kamu sukai juga?',
      'Bagaimana cara tetap tenang saat menunggu pengumuman hasil seleksi?',
    ],
    practiceTask:
      'Tuliskan keputusan utamamu saat ini (Plan A), 2 risiko utamanya, dan 1 Plan B konkret lengkap dengan langkah persiapannya.',
  },

  // === KELAS XII GENAP (3 buku) ===
  {
    id: 'bk_xii_genap_bab1',
    subjectName: 'Bimbingan Konseling',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Perencanaan Studi Lanjut Perguruan Tinggi',
    theme: 'Universitas, Institut, Sekolah Tinggi, Politeknik & Akademi',
    subtitle: 'Membedakan jalur akademik (S1) dan vokasi (D1–D4)',
    palette: 'blue',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS XII · GENAP',
    chips: ['5 Bentuk PT', 'S1 vs Vokasi', 'Jadwal Seleksi'],
    minutes: 35,
    objectives: [
      'Membedakan Universitas, Institut, Sekolah Tinggi, Politeknik, dan Akademi.',
      'Membandingkan orientasi jalur akademik (S1) dan vokasi (D1–D4).',
      'Mempersiapkan jadwal seleksi nasional, mandiri, dan beasiswa.',
    ],
    summary:
      'Memahami perbedaan jenis perguruan tinggi di Indonesia memastikan kamu memilih rumah belajar yang paling tepat dengan gaya belajarmu.',
    sections: [
      {
        heading: '1. Lima Bentuk Perguruan Tinggi',
        body: 'Universitas menaungi rumpun ilmu luas (saintek, soshum, kesehatan, dll). Institut fokus satu rumpun besar (misal teknologi/pertanian). Sekolah Tinggi fokus satu bidang khusus. Politeknik dan Akademi berfokus pada pendidikan vokasi/terapan siap kerja.',
        highlights: [
          'S1 (Sarjana): porsi teori, riset, dan analisis lebih kuat.',
          'D1–D4 (Diploma/Sarjana Terapan): porsi praktik industri dominan.',
          'Lulusan D4 setara jenjang akademik dengan S1.',
        ],
        caption: 'Peta lima bentuk perguruan tinggi dan jenjang gelarnya.',
      },
      {
        heading: '2. Strategi Pemilihan Program Studi',
        body: 'Selaraskan pilihan jurusan dengan hasil asesmen minat bakat, tren nilai rapor, prospek industri, serta kemampuan biaya dan dukungan keluarga.',
        highlights: [
          'Pelajari mata kuliah wajib tiap semester prodi incaran.',
          'Pilih urutan prioritas 1–2 secara realistis dan rasional.',
          'Pertimbangkan kampus terdekat atau biaya hidup terjangkau.',
        ],
        caption: 'Kriteria menyusun strategi pilihan prodi 1 dan prodi 2.',
      },
      {
        heading: '3. Kesiapan Jadwal & Berkas Seleksi',
        body: 'Catat tenggat pendaftaran jalur prestasi, tes berbasis komputer, jalur mandiri, maupun beasiswa. Lakukan pemeriksaan berkas minimal H-3 sebelum batas unggah.',
        highlights: [
          'Hindari mendaftar di jam terakhir saat server ramai.',
          'Simpan bukti pendaftaran dan kartu ujian cetak + digital.',
          'Jaga kesehatan menjelang hari pelaksanaan ujian.',
        ],
        caption: 'Daftar periksa final sebelum hari pendaftaran dan tes.',
      },
    ],
    concepts: [
      ['Universitas', 'Perguruan tinggi dengan ragam fakultas lintas rumpun ilmu.'],
      ['Politeknik', 'Perguruan tinggi vokasi berfokus keterampilan praktik terapan.'],
      ['Sarjana Terapan', 'Gelar vokasi D4 yang setara dengan jenjang S1.'],
      ['Jalur Mandiri', 'Seleksi tambahan yang diselenggarakan langsung oleh masing-masing kampus.'],
    ],
    workedExample:
      'Siswa yang lebih senang praktik lapangan dan laboratorium daripada menulis teori panjang sering berkembang pesat di program D4 Politeknik.',
    reflections: [
      'Gaya kuliah mana yang terasa paling cocok: dominan teori-riset (S1) atau praktik langsung (Vokasi)?',
      'Kapan tenggat terdekat pendaftaran seleksi utamamu?',
    ],
    practiceTask:
      'Buat kalender mini seleksi 4 bulan ke depan (nama jalur, tanggal penting, dan status kesiapan dokumen).',
  },
  {
    id: 'bk_xii_genap_bab2',
    subjectName: 'Bimbingan Konseling',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Kesiapan Kerja & Wirausaha Muda',
    theme: 'Job Fair, Surat Lamaran, Psikotes, Wawancara & Usaha',
    subtitle: 'Bekal profesional memasuki dunia kerja setelah lulus SMA',
    palette: 'amber',
    motif: 'bk_compass',
    eyebrow: 'BK KELAS XII · GENAP',
    chips: ['Job Fair', 'Wawancara', 'Wirausaha'],
    minutes: 40,
    objectives: [
      'Mencari lowongan kerja kredibel melalui portal resmi dan bursa kerja (job fair).',
      'Menyusun surat lamaran kerja dan CV yang rapi dan jujur.',
      'Mempersiapkan diri menghadapi psikotes, wawancara kerja, atau memulai wirausaha.',
    ],
    summary:
      'Bagi lulusan yang memilih langsung berkarier atau merintis usaha, persiapan dokumen, etika wawancara, dan kewaspadaan terhadap lowongan palsu adalah kunci.',
    sections: [
      {
        heading: '1. Mencari Lowongan Kredibel',
        body: 'Manfaatkan portal karier resmi, bursa kerja (job fair) pemerintah/sekolah, dan jejaring tepercaya. Waspadai penipuan lowongan yang meminta biaya transfer pelatihan atau jaminan uang di awal!',
        highlights: [
          'Lowongan resmi tidak pernah memungut biaya seleksi.',
          'Verifikasi alamat dan situs resmi perusahaan.',
          'Siapkan berkas lamaran dalam format PDF rapi.',
        ],
        caption: 'Tips aman menemukan peluang kerja resmi bebas penipuan.',
      },
      {
        heading: '2. Psikotes & Wawancara Kerja',
        body: 'Latih tes potensi dasar (hitung cepat, logika, ketelitian) dan persiapkan wawancara: datang 15 menit lebih awal, berpakaian rapi, jawab jujur, ceritakan keunggulanmu disertai contoh nyata, serta ajukan pertanyaan sopan di akhir.',
        highlights: [
          'Senyum, jabat tangan mantap, dan postur tegak percaya diri.',
          'Gunakan pola cerita STAR (Situasi–Tugas–Aksi–Hasil).',
          'Matikan suara ponsel sebelum masuk ruang wawancara.',
        ],
        caption: 'Panduan singkat tampil memukau pada sesi wawancara kerja.',
      },
      {
        heading: '3. Semangat Kewirausahaan Muda',
        body: 'Mulailah usaha dari masalah kecil di sekitar dengan modal terukur. Kembangkan sikap hemat, ulet, kreatif melayani pelanggan, dan disiplin mencatat arus kas usaha.',
        highlights: [
          'Pisahkan uang modal usaha dan uang jajan pribadi.',
          'Dengarkan masukan pembeli untuk meningkatkan mutu.',
          'Berani mengambil risiko terukur secara bijak.',
        ],
        caption: 'Empat prinsip pemula membangun usaha mandiri berkelanjutan.',
      },
    ],
    concepts: [
      ['Job Fair', 'Bursa pertemuan langsung antara pencari kerja dan perusahaan resmi.'],
      ['Wawancara Kerja', 'Sesi tanya jawab menilai kecocokan karakter dan keterampilan pelamar.'],
      ['Metode STAR', 'Struktur menjawab wawancara: Situation, Task, Action, Result.'],
      ['Arus Kas', 'Pencatatan rapi uang masuk dan keluar dalam pengelolaan usaha.'],
    ],
    workedExample:
      'Menjawab "Apa kelebihanmu?": "Saya disiplin waktu dan terbiasa mencatat rapi; saat menjadi panitia acara kelas, seluruh jadwal dan laporan kas selesai tepat tenggat."',
    reflections: [
      'Ciri lowongan palsu apa yang harus segera dihindari?',
      'Skill praktis apa yang bisa kamu tawarkan untuk memulai usaha kecil?',
    ],
    practiceTask:
      'Tulis simulasi jawaban wawancara untuk 3 pertanyaan klasik: perkenalan diri, kelebihan utama, dan alasan melamar/memulai usaha.',
  },
  {
    id: 'bk_xii_genap_bab3',
    subjectName: 'Bimbingan Konseling',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Kematangan Pribadi, Sosial & Berkeluarga',
    theme: 'Transisi Dewasa Muda, Lintas Budaya & Tanggung Jawab',
    subtitle: 'Menapaki bab baru kehidupan dengan dewasa, empati, dan bijak',
    palette: 'teal',
    motif: 'bk_mind',
    eyebrow: 'BK KELAS XII · GENAP',
    chips: ['Lintas Budaya', 'Dewasa Muda', 'Kesiapan Nikah'],
    minutes: 35,
    objectives: [
      'Membangun kepercayaan diri dan kerja sama lintas budaya di kampus atau tempat kerja.',
      'Menyelaraskan keputusan pasca-SMA dengan tujuan jangka pendek dan panjang.',
      'Memahami aspek kesiapan fisik, psikologis, sosial, ekonomi, dan hukum sebelum berkeluarga.',
    ],
    summary:
      'Peralihan menuju dewasa muda membuka ruang pergaulan yang jauh lebih luas—menuntut empati lintas budaya serta tanggung jawab penuh atas keputusan hidup.',
    sections: [
      {
        heading: '1. Keterampilan Bersosialisasi Lintas Budaya',
        body: 'Di kampus maupun dunia kerja kamu akan bertemu rekan dari berbagai suku, agama, dan daerah. Bangun empati, kerendahan hati, dan kolaborasi tanpa prasangka.',
        highlights: [
          'Keberagaman memperkaya cara pandang dan jaringan relasimu.',
          'Hormati adat dan kebiasaan setempat di perantauan.',
          'Bawa nama baik keluarga dan SMAN 2 Buay Bahuga.',
        ],
        caption: 'Etika pergaulan dewasa muda di lingkungan baru lintas budaya.',
      },
      {
        heading: '2. Menyelaraskan Tujuan Hidup',
        body: 'Evaluasi kembali konsekuensi dari setiap pilihan—kuliah, kursus, kerja, atau wirausaha—agar selaras dengan target 1–2 tahun dan 5–10 tahun ke depan.',
        highlights: [
          'Berani mengambil tanggung jawab penuh atas jalan pilihanmu.',
          'Tetap jaga silaturahmi hangat dengan keluarga di rumah.',
          'Hidup adalah proses belajar tanpa henti.',
        ],
        caption: 'Menjaga arah tujuan jangka pendek dan panjang pasca-kelulusan.',
      },
      {
        heading: '3. Kesiapan Berkeluarga yang Matang',
        body: 'Pahami bahwa berkeluarga membutuhkan kesiapan fisik, psikologis, sosial, ekonomi, dan tanggung jawab hukum (batas usia nikah UU Perkawinan). Hindari pernikahan usia dini yang berisiko memutus pendidikan dan kesehatan.',
        highlights: [
          'Lima kesiapan wajib: fisik, psikis, sosial, ekonomi, dan hukum.',
          'Pendidikan dan kemandirian kerja memperkuat fondasi keluarga kelak.',
          'Keputusan besar pantas dipersiapkan dengan sabar.',
        ],
        caption: 'Lima pilar kesiapan membangun rumah tangga sehat di masa depan.',
      },
    ],
    concepts: [
      ['Lintas Budaya', 'Kemampuan bekerja sama hormat dengan orang dari ragam latar daerah/suku.'],
      ['Dewasa Muda', 'Fase transisi kemandirian sosial, finansial, dan tanggung jawab pribadi.'],
      ['Pernikahan Usia Dini', 'Pernikahan sebelum usia matang yang berisiko kesehatan dan pendidikan.'],
      ['Kesiapan Holistik', 'Kesiapan utuh fisik, mental, sosial, ekonomi, dan hukum.'],
    ],
    workedExample:
      'Saat merantau kuliah ke kota lain, bergabunglah dengan organisasi mahasiswa atau komunitas olahraga positif sambil disiplin mengelola kiriman bulanan dan rutin memberi kabar orang tua.',
    reflections: [
      'Nilai apa dari keluargamu yang paling ingin kamu pegang saat hidup mandiri nanti?',
      'Mengapa kesabaran menyiapkan kemandirian sebelum berkeluarga sangat bermanfaat?',
    ],
    practiceTask:
      'Tuliskan surat singkat untuk dirimu 5 tahun mendatang berisi cita-cita, nilai karakter, dan pesan semangat menjaga integritas.',
  },
]);
