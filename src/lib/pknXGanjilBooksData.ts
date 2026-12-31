import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — PKn (Pendidikan Pancasila dan Kewarganegaraan) Kelas X Semester Ganjil
 * Mata Pelajaran: Pendidikan Pancasila/PKn (Bernuansa Nilai-Nilai Keislaman)
 * Kelas X · Fase E · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Sejarah Lahirnya dan Kedudukan Pancasila dalam Perspektif Islam
 * - Bab 2: Pengamalan Nilai-Nilai Pancasila dan Akhlak Bernegara
 * - Bab 3: Konstitusi, Hukum, dan Ketatanegaraan Islam (Fikih Siyasah)
 * - Bab 4: Keutuhan NKRI dan Semangat Bhinneka Tunggal Ika
 */
export const PKN_KELAS_X_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Sejarah Lahirnya & Kedudukan Pancasila dalam Perspektif Islam
  // =========================================================================
  {
    id: 'ba-pkn-x-ganjil-bab1',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · PKn Kelas X (Ganjil)',
    title: 'Sejarah Lahirnya dan Kedudukan Pancasila dalam Perspektif Islam',
    bookField: 'Bab 1',
    bookGrade: 'X',
    bookTheme: "Bab 1 · Pancasila & Darul Ahdi wa Syahadah",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Ganjil — Dinamika sidang BPUPKI hingga 18 Agustus 1945, titik temu Pancasila dengan maqashid syariah (darul ahdi wa syahadah), serta kedudukan Pancasila sebagai dasar negara dan pandangan hidup.",
    coverKey: 'pkn_x_ganjil_bab1',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas X',
    learningObjectives: [
      "Menjelaskan dinamika proses perumusan Pancasila sejak sidang BPUPKI hingga pengesahannya pada 18 Agustus 1945 oleh PPKI.",
      "Mengidentifikasi peran penting tokoh nasionalis dan tokoh Islam seperti Ki Bagus Hadikusumo, K.H. Wahid Hasyim, dan Abikoesno Tjokrosoejoso.",
      "Menganalisis titik temu Pancasila sebagai darul ahdi wa syahadah dengan tujuan syariat Islam (maqashid syariah).",
      "Menguraikan kedudukan Pancasila sebagai dasar negara dan pandangan hidup bangsa Indonesia.",
    ],
    summary:
      "Tahukah kamu bahwa lahirnya Pancasila adalah kisah musyawarah agung yang memadukan semangat kebangsaan dan kearifan spiritual? Dari ruang sidang BPUPKI hingga pengesahan bersejarah 18 Agustus 1945, para pendiri bangsa—baik nasionalis maupun tokoh Islam—bersepakat menjadikan Pancasila sebagai rumah bersama (darul ahdi wa syahadah) yang selaras dengan tujuan luhur syariat Islam (maqashid syariah).",
    sections: [
      {
        heading: "1. Proses Perumusan Dasar Negara (BPUPKI hingga 18 Agustus 1945)",
        body:
          "Perjalanan lahirnya Pancasila dimulai pada sidang pertama BPUPKI (29 Mei – 1 Juni 1945), ketika para tokoh bangsa menyampaikan gagasan dasar negara bagi Indonesia merdeka. Perdebatan intelektual berlangsung hangat namun penuh kedewasaan melalui Panitia Sembilan yang merumuskan Piagam Jakarta (22 Juni 1945).\n\nDalam forum ini, tokoh-tokoh Islam seperti Ki Bagus Hadikusumo, K.H. Wahid Hasyim, Abikoesno Tjokrosoejoso, dan H. Agus Salim bersinergi bersama Soekarno, Mohammad Hatta, serta tokoh nasionalis lainnya. Puncaknya, pada 18 Agustus 1945, PPKI mengesahkan UUD 1945 beserta rumusan final Pancasila dengan jiwa kenegarawanan tinggi demi menjaga keutuhan Indonesia dari Sabang sampai Merauke.",
        highlights: [
          "Sidang BPUPKI (29 Mei – 1 Juni 1945) & Piagam Jakarta",
          "Peran Ki Bagus Hadikusumo, K.H. Wahid Hasyim & Abikoesno",
          "Pengesahan Final oleh PPKI pada 18 Agustus 1945",
        ],
        imageCaption: "Musyawarah penuh kebijaksanaan para pendiri bangsa melahirkan konsensus luhur Pancasila",
      },
      {
        heading: "2. Titik Temu Syariat & Kebangsaan (Darul Ahdi wa Syahadah)",
        body:
          "Dalam perspektif Islam di Indonesia, Pancasila dipahami sebagai \"darul ahdi wa syahadah\"—yakni negara kesepakatan dan kesaksian bersama. Kesepakatan ini bukan kompromi yang mengorbankan iman, melainkan selaras dengan maqashid syariah (lima tujuan utama syariat Islam):\n• Hifzh ad-Din (menjaga agama) — tercermin dalam sila pertama yang menjamin kebebasan beragama.\n• Hifzh an-Nafs (menjaga jiwa) — tercermin dalam perlindungan kemanusiaan yang adil dan beradab.\n• Hifzh al-'Aql (menjaga akal) — tercermin dalam hak pendidikan dan musyawarah berhikmat.\n• Hifzh an-Nasl (menjaga keturunan & martabat) — tercermin dalam persatuan serta nilai moral bangsa.\n• Hifzh al-Mal (menjaga harta & keadilan) — tercermin dalam sila keadilan sosial bagi seluruh rakyat.",
        highlights: [
          "Darul Ahdi wa Syahadah: Negara Kesepakatan & Kesaksian",
          "Selaras dengan 5 Prinsip Maqashid Syariah",
          "Keimanan & Kebangsaan Saling Menguatkan",
        ],
        imageCaption: "Lima sila Pancasila harmonis dengan lima tujuan perlindungan dalam maqashid syariah",
      },
      {
        heading: "3. Pancasila sebagai Dasar Negara",
        body:
          "Sebagai dasar negara (philosophische grondslag), Pancasila menjadi pondasi utama penyelenggaraan pemerintahan Republik Indonesia. Seluruh undang-undang, peraturan daerah, kebijakan publik, serta keputusan pejabat negara wajib berlandaskan dan tidak boleh bertentangan dengan nilai-nilai Pancasila.",
        highlights: [
          "Pondasi Hukum Tertinggi & Sistem Pemerintahan",
          "Rujukan Penyusunan Peraturan Perundang-undangan",
          "Menjaga Arah Kebijakan agar Adil bagi Semua",
        ],
        imageCaption: "Pancasila menjadi fondasi kokoh berdirinya gedung konstitusi dan hukum Indonesia",
      },
      {
        heading: "4. Pancasila sebagai Pandangan Hidup Bangsa",
        body:
          "Lebih dari sekadar teks resmi negara, Pancasila adalah pandangan hidup (way of life) yang menuntun perilaku setiap warga negara dalam keseharian—jujur, menghormati sesama, cinta tanah air, gemar bermusyawarah, serta peduli pada keadilan sosial. Bagi pelajar muslim, mengamalkan Pancasila sekaligus merupakan wujud nyata akhlak mulia dalam bernegara.",
        highlights: [
          "Pedoman Perilaku Warga Negara Sehari-hari",
          "Identitas Bersama di Tengah Keberagaman",
          "Harmoni antara Nilai Luhur Bangsa & Akhlak Islam",
        ],
        imageCaption: "Pengamalan Pancasila tumbuh dari kebiasaan baik di rumah, sekolah, dan masyarakat",
      },
    ],
    artCards: [
      {
        badge: "Sejarah",
        title: "Konsensus 1945",
        detail: "Hasil musyawarah tokoh nasionalis dan tokoh Islam sejak BPUPKI hingga 18 Agustus 1945.",
      },
      {
        badge: "Perspektif Islam",
        title: "Darul Ahdi wa Syahadah",
        detail: "Negara kesepakatan bersama yang selaras dengan lima prinsip maqashid syariah.",
      },
      {
        badge: "Kedudukan",
        title: "Dasar & Pandangan Hidup",
        detail: "Pondasi penyelenggaraan negara sekaligus penuntun akhlak sehari-hari warga Indonesia.",
      },
    ],
    keyConcepts: [
      { term: "BPUPKI & PPKI", definition: "Badan penyelidik dan panitia persiapan kemerdekaan yang merumuskan serta mengesahkan Pancasila dan UUD 1945." },
      { term: "Piagam Jakarta", definition: "Rancangan pembukaan UUD hasil Panitia Sembilan pada 22 Juni 1945 sebagai tonggak penting rumusan Pancasila." },
      { term: "Darul Ahdi wa Syahadah", definition: "Istilah kebangsaan Islam untuk negara hasil kesepakatan bersama sekaligus tempat bersaksi melalui amal nyata." },
      { term: "Maqashid Syariah", definition: "Lima tujuan utama syariat Islam: menjaga agama, jiwa, akal, keturunan, dan harta." },
      { term: "Dasar Negara", definition: "Kedudukan Pancasila sebagai landasan hukum dan filosofi penyelenggaraan pemerintahan Indonesia." },
      { term: "Pandangan Hidup", definition: "Pedoman moral dan karakter bersama yang mengarahkan sikap warga negara dalam bermasyarakat." },
    ],
    workedExample:
      "Meneladani Kenegarawanan 18 Agustus 1945:\n• Saat terjadi perbedaan pendapat dalam rapat OSIS atau kelas, setiap peserta tetap mendengarkan aspirasi kelompok minoritas dan rela mengutamakan kesepakatan yang paling menjaga persatuan sekolah.",
    reflectionQuestions: [
      "Mengapa kerelaan para tokoh Islam pada 18 Agustus 1945 menjadi teladan besar dalam menjaga persatuan bangsa?",
      "Bagaimana keterkaitan antara lima sila Pancasila dengan prinsip maqashid syariah?",
      "Apa contoh perilaku yang menunjukkan Pancasila sebagai pandangan hidup di lingkungan sekolahmu?",
    ],
    practiceTask:
      "Buatlah tabel 2 kolom yang memetakan 5 sila Pancasila dengan 5 prinsip maqashid syariah (menjaga agama, jiwa, akal, keturunan, dan harta), lalu tuliskan 1 contoh penerapannya di kehidupan pelajar!",
  },

  // =========================================================================
  // BAB 2 — Pengamalan Nilai-Nilai Pancasila dan Akhlak Bernegara
  // =========================================================================
  {
    id: 'ba-pkn-x-ganjil-bab2',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · PKn Kelas X (Ganjil)',
    title: 'Pengamalan Nilai-Nilai Pancasila dan Akhlak Bernegara',
    bookField: 'Bab 2',
    bookGrade: 'X',
    bookTheme: "Bab 2 · Lima Sila & Akhlak Mulia Warga Negara",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Ganjil — Penjabaran nilai-nilai lima sila Pancasila yang berpadu dengan prinsip tauhid, tasamuh, karamah insaniyah, ukhuwah, syura, dan al-'adalah al-ijtima'iyah.",
    coverKey: 'pkn_x_ganjil_bab2',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas X',
    learningObjectives: [
      "Menghubungkan masing-masing sila Pancasila dengan nilai akhlak bernegara dalam ajaran Islam.",
      "Memberikan contoh nyata pengamalan prinsip tauhid, tasamuh, dan karamah insaniyah dalam interaksi sosial.",
      "Menunjukkan sikap ukhuwah wathaniyah, ukhuwah basyariyah, dan musyawarah (syura) di lingkungan sekolah.",
      "Menganalisis makna keadilan sosial (al-'adalah al-ijtima'iyah) untuk mengurangi kesenjangan dan diskriminasi.",
    ],
    summary:
      "Setiap sila dalam Pancasila bukan hanya hafalan upacara bendera—ia memancarkan nilai luhur yang sangat dekat dengan akhlak Islam! Dari tauhid dan toleransi pada sila pertama hingga keadilan sosial tanpa diskriminasi pada sila kelima, bab ini memandumu membumikan Pancasila dalam perilaku nyata sebagai pelajar berkarakter mulia.",
    sections: [
      {
        heading: "1. Sila Pertama & Kedua: Tauhid, Tasamuh & Karamah Insaniyah",
        body:
          "• Sila 1 — Ketuhanan Yang Maha Esa: Menegaskan keyakinan kepada Tuhan Yang Maha Esa sebagai landasan moral bernegara dan menjamin kemerdekaan beragama tanpa paksaan. Ini selaras dengan prinsip tauhid serta toleransi (tasamuh): meyakini agama sendiri dengan teguh sekaligus menghormati hak beribadah pemeluk agama lain.\n• Sila 2 — Kemanusiaan yang Adil dan Beradab: Menjunjung tinggi harkat dan martabat manusia sebagai makhluk mulia (karamah insaniyah), menolak segala bentuk penindasan, perundungan, dan diskriminasi, serta menegakkan persamaan hak.",
        highlights: [
          "Sila 1: Tauhid & Toleransi Beragama (Tasamuh)",
          "Sila 2: Kemuliaan Martabat Manusia (Karamah Insaniyah)",
          "Tolak Paksaan, Penindasan & Perundungan",
        ],
        imageCaption: "Iman kepada Tuhan melahirkan penghormatan tulus terhadap martabat setiap manusia",
      },
      {
        heading: "2. Sila Ketiga: Persatuan & Persaudaraan Lintas Perbedaan",
        body:
          "• Sila 3 — Persatuan Indonesia: Menumbuhkan kesadaran bahwa keberagaman suku, bahasa, adat, dan agama adalah kekuatan besar bangsa. Dalam Islam, semangat ini diperkuat oleh ukhuwah wathaniyah (persaudaraan sebangsa) dan ukhuwah basyariyah (persaudaraan sesama manusia). Pelajar mengamalkannya dengan menjauhi fanatisme daerah, tidak mengejek logat atau budaya teman, dan bersatu mengharumkan nama sekolah maupun bangsa.",
        highlights: [
          "Ukhuwah Wathaniyah: Persaudaraan Sebangsa",
          "Ukhuwah Basyariyah: Persaudaraan Kemanusiaan",
          "Menjauhi Fanatisme Sempit & Polarisasi",
        ],
        imageCaption: "Persatuan Indonesia dirawat melalui rasa saling menghargai di tengah perbedaan",
      },
      {
        heading: "3. Sila Keempat: Hikmat Kebijaksanaan & Prinsip Syura",
        body:
          "• Sila 4 — Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan: Mengedepankan musyawarah (syura) dalam pengambilan keputusan publik yang adil, rasional, dan bijaksana. Musyawarah bukan sekadar adu keras suara atau menang jumlah, melainkan mencari kebaikan bersama dengan hati jernih, saling mendengar, serta lapang dada menerima hasil mufakat.",
        highlights: [
          "Syura: Mengutamakan Musyawarah & Mufakat",
          "Menghargai Pendapat Tanpa Memaksakan Kehendak",
          "Lapang Dada Melaksanakan Keputusan Bersama",
        ],
        imageCaption: "Keputusan yang lahir dari musyawarah lebih adil, kokoh, dan menumbuhkan rasa memiliki",
      },
      {
        heading: "4. Sila Kelima: Keadilan Sosial (Al-'Adalah Al-Ijtima'iyah)",
        body:
          "• Sila 5 — Keadilan Sosial bagi Seluruh Rakyat Indonesia: Mewujudkan pemerataan kesejahteraan, kesempatan belajar, dan akses keadilan bagi seluruh warga negara tanpa diskriminasi (al-'adalah al-ijtima'iyah). Pelajar dapat memulainya dari sikap jujur, hemat, tidak pamer kemewahan, gemar berbagi (zakat, infak, sedekah), serta membela teman yang diperlakukan tidak adil.",
        highlights: [
          "Al-'Adalah Al-Ijtima'iyah: Keadilan Tanpa Diskriminasi",
          "Budaya Berbagi, Gotong Royong & Hidup Sederhana",
          "Kesempatan Setara bagi Setiap Warga Negara",
        ],
        imageCaption: "Keadilan sosial dimulai dari kepedulian nyata kepada sesama di lingkungan terdekat",
      },
    ],
    artCards: [
      {
        badge: "Sila 1–2",
        title: "Tauhid & Kemanusiaan",
        detail: "Kebebasan beragama (tasamuh) serta perlindungan martabat manusia (karamah insaniyah).",
      },
      {
        badge: "Sila 3–4",
        title: "Ukhuwah & Syura",
        detail: "Persaudaraan kebangsaan yang erat dan pengambilan keputusan melalui musyawarah bijak.",
      },
      {
        badge: "Sila 5",
        title: "Al-'Adalah Al-Ijtima'iyah",
        detail: "Pemerataan kesejahteraan dan keadilan bagi seluruh warga tanpa diskriminasi.",
      },
    ],
    keyConcepts: [
      { term: "Tasamuh", definition: "Sikap toleran dan saling menghormati kebebasan beragama serta perbedaan dalam masyarakat." },
      { term: "Karamah Insaniyah", definition: "Kemuliaan dan martabat bawaan setiap manusia yang wajib dijaga dan dilindungi." },
      { term: "Ukhuwah Wathaniyah", definition: "Persaudaraan erat atas dasar ikatan satu tanah air dan bangsa Indonesia." },
      { term: "Ukhuwah Basyariyah", definition: "Persaudaraan universal sesama umat manusia tanpa memandang suku atau latar belakang." },
      { term: "Syura", definition: "Prinsip musyawarah bersama dengan hikmat untuk melahirkan keputusan yang adil dan maslahat." },
      { term: "Al-'Adalah Al-Ijtima'iyah", definition: "Keadilan sosial yang menjamin pemerataan hak dan kesejahteraan seluruh warga tanpa diskriminasi." },
    ],
    workedExample:
      "Penerapan 5 Sila Pancasila dalam Kegiatan Bakti Sosial Kelas:\n• Sila 1: Mengawali kegiatan dengan doa bersama sesuai keyakinan masing-masing.\n• Sila 2: Menyapa penerima bantuan dengan santun tanpa merendahkan.\n• Sila 3: Seluruh anggota kelas kompak bekerja tanpa memandang latar belakang.\n• Sila 4: Memilih lokasi sasaran melalui musyawarah yang terbuka.\n• Sila 5: Menyalurkan bantuan secara merata kepada warga yang paling membutuhkan.",
    reflectionQuestions: [
      "Mengapa sikap toleransi (tasamuh) tidak berarti mencampuradukkan keyakinan agama?",
      "Sila manakah yang menurutmu paling perlu diperkuat penerapannya di kalangan remaja saat ini?",
      "Bagaimana kebiasaan hidup sederhana di sekolah turut mencerminkan nilai keadilan sosial?",
    ],
    practiceTask:
      "Buatlah jurnal \"5 Sila dalam Sehari\": tuliskan masing-masing 1 aksi nyata yang kamu lakukan hari ini yang mencerminkan sila 1 hingga sila 5 beserta nilai akhlak Islam yang menyertainya.",
  },

  // =========================================================================
  // BAB 3 — Konstitusi, Hukum, dan Ketatanegaraan Islam (Fikih Siyasah)
  // =========================================================================
  {
    id: 'ba-pkn-x-ganjil-bab3',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · PKn Kelas X (Ganjil)',
    title: 'Konstitusi, Hukum, dan Ketatanegaraan Islam (Fikih Siyasah)',
    bookField: 'Bab 3',
    bookGrade: 'X',
    bookTheme: "Bab 3 · UUD 1945, Fikih Siyasah & Ulil Amri",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Ganjil — Kedudukan UUD NRI Tahun 1945 sebagai konstitusi tertinggi, prinsip dasar fikih siyasah (maslahah ammah), serta etika kepatuhan hukum dan pemimpin (ulil amri).",
    coverKey: 'pkn_x_ganjil_bab3',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas X',
    learningObjectives: [
      "Menjelaskan kedudukan UUD NRI Tahun 1945 sebagai hukum dasar tertinggi, pengatur lembaga negara, dan penjamin HAM.",
      "Menguraikan konsep dasar fikih siyasah serta orientasinya pada kemaslahatan umum (maslahah ammah).",
      "Menganalisis kewajiban warga negara menaati hukum dan pemimpin (ulil amri) dalam koridor kebaikan dan nilai ketuhanan.",
      "Menunjukkan sikap taat aturan dan kesadaran hukum dalam kehidupan sekolah serta masyarakat.",
    ],
    summary:
      "Sebuah negara tidak dapat berjalan adil tanpa aturan main yang jelas dan ditaati bersama. Di Indonesia, aturan tertinggi itu adalah UUD NRI Tahun 1945. Menariknya, khazanah Islam juga mengenal fikih siyasah—ilmu ketatanegaraan yang menempatkan amanah pemimpin, kepatuhan hukum, dan kemaslahatan rakyat (maslahah ammah) sebagai inti pemerintahan yang bermartabat.",
    sections: [
      {
        heading: "1. UUD NRI Tahun 1945 sebagai Konstitusi Tertinggi",
        body:
          "UUD NRI Tahun 1945 merupakan konstitusi tertulis sekaligus hukum dasar tertinggi di Indonesia. Artinya, seluruh peraturan di bawahnya—undang-undang, peraturan pemerintah, hingga tata tertib—tidak boleh bertentangan dengan UUD 1945.\n\nTiga fungsi utamanya:\n• Membatasi dan mengontrol kekuasaan pemerintah agar tidak sewenang-wenang.\n• Mengatur hubungan serta pembagian wewenang antarlembaga negara (eksekutif, legislatif, yudikatif).\n• Menjamin hak asasi manusia (HAM) setiap warga negara, seperti hak hidup, pendidikan, kebebasan beragama, dan perlindungan hukum.",
        highlights: [
          "Hukum Dasar Tertinggi Negara Indonesia",
          "Mengatur Check and Balances Lembaga Negara",
          "Jaminan Konstitusional atas HAM Warga",
        ],
        imageCaption: "Konstitusi menjaga keseimbangan antara wewenang pemerintah dan hak dasar warga negara",
      },
      {
        heading: "2. Mengenal Konsep Dasar Fikih Siyasah",
        body:
          "Fikih siyasah adalah cabang ilmu hukum Islam yang membahas tata kelola negara, kepemimpinan, hubungan antara pemimpin dan rakyat, peradilan, serta kebijakan publik. Tujuan utamanya adalah mewujudkan maslahah ammah—kemaslahatan dan kesejahteraan umum bagi seluruh rakyat.\n\nSejarah mencatat bahwa prinsip pemerintahan Islam bertumpu pada amanah, keadilan, transparansi, musyawarah, serta penegakan hukum yang setara tanpa memihak status sosial atau kekayaan.",
        highlights: [
          "Ilmu Tata Kelola Pemerintahan & Kebijakan Publik",
          "Berorientasi pada Maslahah Ammah (Kebaikan Umum)",
          "Berdiri di Atas Amanah, Keadilan & Musyawarah",
        ],
        imageCaption: "Fikih siyasah memandang jabatan publik sebagai amanah pelayanan bagi masyarakat luas",
      },
      {
        heading: "3. Kepatuhan terhadap Hukum & Pemimpin (Ulil Amri)",
        body:
          "Dalam Islam, warga negara diperintahkan menaati aturan hukum dan pemimpin yang sah (ulil amri), sebagaimana pesan Q.S. An-Nisa/4: 59. Namun, kepatuhan tersebut bukanlah kepatuhan buta: ia berlaku selama aturan dan perintah itu membawa kebaikan, menjaga ketertiban, serta tidak bertentangan dengan nilai ketuhanan dan kemanusiaan.\n\nApabila ada kebijakan yang kurang tepat, warga negara berhak menyampaikan kritik dan koreksi secara santun, ilmiah, dan melalui jalur hukum atau konstitusional—bukan dengan kekerasan atau perusakan.",
        highlights: [
          "Taat pada Aturan yang Adil & Bermaslahat",
          "Batas Kepatuhan: Tidak Bertentangan dengan Nilai Tuhan",
          "Koreksi Santun melalui Jalur Konstitusional",
        ],
        imageCaption: "Kritik yang santun dan taat hukum mencerminkan kedewasaan warga negara yang beriman",
      },
      {
        heading: "4. Budaya Sadar Hukum bagi Pelajar",
        body:
          "Ketaatan hukum tidak dimulai saat bekerja di pemerintahan, melainkan hari ini di sekolah dan jalan raya:\n• Mematuhi tata tertib sekolah dan menghormati guru.\n• Tertib berlalu lintas—memakai helm dan menaati rambu.\n• Menjauhi plagiarisme, perundungan, dan pelanggaran etika digital.\n• Berani menyampaikan saran perbaikan sekolah lewat forum OSIS/MPK secara sopan.",
        highlights: [
          "Mulai dari Disiplin Tata Tertib Sekolah",
          "Tertib Lalu Lintas & Anti-Plagiarisme",
          "Aspirasi Disampaikan lewat Forum Resmi",
        ],
        imageCaption: "Kesadaran hukum sejak muda melahirkan masyarakat yang tertib, aman, dan bermartabat",
      },
    ],
    artCards: [
      {
        badge: "Konstitusi",
        title: "UUD NRI 1945",
        detail: "Hukum dasar tertinggi yang membatasi kekuasaan dan menjamin hak asasi warga negara.",
      },
      {
        badge: "Islam",
        title: "Fikih Siyasah",
        detail: "Tata kelola negara dan kebijakan publik demi mewujudkan maslahah ammah.",
      },
      {
        badge: "Etika",
        title: "Taat Ulil Amri",
        detail: "Menaati hukum yang adil serta menyampaikan kritik santun lewat jalur konstitusional.",
      },
    ],
    keyConcepts: [
      { term: "Konstitusi", definition: "Hukum dasar tertinggi suatu negara yang mengatur sistem pemerintahan dan hak dasar warga." },
      { term: "Fikih Siyasah", definition: "Ilmu ketatanegaraan dalam Islam yang mengatur pemerintahan dan kebijakan publik demi kemaslahatan." },
      { term: "Maslahah Ammah", definition: "Kemaslahatan, keamanan, dan kesejahteraan umum bagi seluruh anggota masyarakat." },
      { term: "Ulil Amri", definition: "Pemegang amanah kekuasaan atau pemimpin sah yang mengatur urusan publik secara adil." },
      { term: "Negara Hukum", definition: "Negara yang menempatkan hukum di atas kekuasaan pribadi sehingga semua warga setara di mata hukum." },
      { term: "HAM", definition: "Hak Asasi Manusia yang melekat sejak lahir dan dilindungi oleh UUD NRI Tahun 1945." },
    ],
    workedExample:
      "Menyampaikan Aspirasi secara Konstitusional di Sekolah:\n• Ketika siswa mengusulkan penambahan jadwal akses perpustakaan, langkah yang tepat adalah mengumpulkan tanda tangan aspirasi secara tertib, menyusun usulan tertulis, dan berdialog santun bersama pembina OSIS serta pimpinan sekolah.",
    reflectionQuestions: [
      "Mengapa sebuah negara membutuhkan konstitusi yang membatasi kekuasaan pemerintah?",
      "Apa kesamaan utama antara prinsip negara hukum modern dengan konsep fikih siyasah dalam Islam?",
      "Bagaimana cara menyampaikan kritik terhadap suatu aturan agar tetap santun dan konstruktif?",
    ],
    practiceTask:
      "Tuliskan analisis singkat mengenai 3 aturan tata tertib di sekolahmu: jelaskan tujuan aturan tersebut bagi maslahah ammah (kebaikan bersama) dan dampak yang terjadi apabila semua siswa menaatinya dengan penuh kesadaran.",
  },

  // =========================================================================
  // BAB 4 — Keutuhan NKRI dan Semangat Bhinneka Tunggal Ika
  // =========================================================================
  {
    id: 'ba-pkn-x-ganjil-bab4',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · PKn Kelas X (Ganjil)',
    title: 'Keutuhan NKRI dan Semangat Bhinneka Tunggal Ika',
    bookField: 'Bab 4',
    bookGrade: 'X',
    bookTheme: "Bab 4 · NKRI, Ta'aruf & Hubbul Wathan",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Ganjil — Bentuk Negara Kesatuan Republik Indonesia (NKRI), kedaulatan rakyat, demokrasi Pancasila, serta merawat keberagaman melalui ta'aruf, tasamuh, dan hubbul wathan.",
    coverKey: 'pkn_x_ganjil_bab4',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas X',
    learningObjectives: [
      "Memahami bentuk Negara Kesatuan Republik Indonesia (NKRI), kedaulatan rakyat, dan ciri demokrasi Pancasila.",
      "Menjelaskan mengapa bentuk negara kesatuan menjadi pilihan terbaik bagi kepulauan Indonesia.",
      "Menerapkan sikap ta'aruf (saling mengenal) dan tasamuh (toleransi) dalam menyikapi perbedaan SARA.",
      "Menumbuhkan semangat hubbul wathan (cinta tanah air) untuk menjaga keutuhan NKRI.",
    ],
    summary:
      "Lebih dari tujuh belas ribu pulau terbentang dari ujung Sumatra hingga tanah Papua, dihuni ratusan suku dan bahasa—namun semuanya bernaung di bawah satu atap: NKRI! Bab ini mengajakmu memahami kekuatan negara kesatuan dan demokrasi Pancasila, sekaligus merawat indahnya perbedaan melalui semangat ta'aruf, tasamuh, dan hubbul wathan.",
    sections: [
      {
        heading: "1. Bentuk Negara Kesatuan & Kedaulatan Rakyat",
        body:
          "Pasal 1 ayat (1) UUD NRI Tahun 1945 menegaskan bahwa Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik. Artinya, kekuasaan tertinggi berada di satu pemerintahan nasional dengan tetap memberikan ruang otonomi daerah agar pembangunan merata dan menghormati kearifan lokal.\n\nAdapun kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD. Rakyat memilih wakilnya secara jujur dan adil melalui pemilu dalam sistem demokrasi Pancasila yang menyeimbangkan kebebasan berpendapat dengan tanggung jawab moral.",
        highlights: [
          "NKRI: Negara Kesatuan Berbentuk Republik",
          "Otonomi Daerah Memperkuat Persatuan Nasional",
          "Kedaulatan Rakyat & Demokrasi Pancasila",
        ],
        imageCaption: "Ribuan pulau Nusantara dipersatukan oleh semangat kesatuan NKRI yang kokoh",
      },
      {
        heading: "2. Merawat Keberagaman: Bhinneka Tunggal Ika",
        body:
          "Semboyan \"Bhinneka Tunggal Ika\"—berbeda-beda tetapi tetap satu jua—merupakan perekat bangsa di tengah perbedaan suku, agama, ras, bahasa daerah, dan adat istiadat. Keberagaman bukanlah sumber perpecahan apabila disikapi dengan rendah hati, rasa ingin tahu yang sehat, serta saling menghormati.",
        highlights: [
          "Berbeda Suku, Bahasa & Adat — Satu Indonesia",
          "Keberagaman Adalah Kekayaan Budaya Nasional",
          "Menolak Diskriminasi & Sikap Merendahkan",
        ],
        imageCaption: "Beragam rumah adat dan tradisi berdiri harmonis dalam satu naungan tanah air",
      },
      {
        heading: "3. Ta'aruf, Tasamuh & Cinta Tanah Air (Hubbul Wathan)",
        body:
          "Al-Qur'an (Q.S. Al-Hujurat/49: 13) menegaskan bahwa Allah menciptakan manusia bersuku-suku dan berbangsa-bangsa agar saling mengenal (ta'aruf), bukan saling bermusuhan. Ditopang sikap tasamuh (toleransi), perbedaan menjadi peluang belajar dan bekerja sama membangun bangsa.\n\nMenjaga persatuan dan menghormati sesama warga adalah bagian nyata dari hubbul wathan—cinta tanah air yang membela kedamaian serta keutuhan NKRI dari bibit perpecahan.",
        highlights: [
          "Ta'aruf: Saling Mengenal Lintas Budaya & Daerah",
          "Tasamuh: Menghormati Perbedaan Tanpa Memaksa",
          "Hubbul Wathan: Menjaga Kedamaian NKRI",
        ],
        imageCaption: "Semangat saling mengenal dan toleransi memperkokoh jembatan persaudaraan Nusantara",
      },
      {
        heading: "4. Peran Pelajar Menjaga Keutuhan NKRI",
        body:
          "Pelajar kelas X memegang estafet masa depan Indonesia. Langkah nyata merawat NKRI di lingkungan terdekat meliputi:\n• Berteman akrab lintas suku, daerah, dan keyakinan.\n• Mengenal serta bangga memakai budaya lokal (seperti batik, tapis Lampung, bahasa daerah, dan kuliner Nusantara).\n• Menolak ejekan bermuatan SARA di dunia nyata maupun grup media sosial.\n• Aktif mengikuti kegiatan upacara, Pramuka, dan kerja bakti lingkungan.",
        highlights: [
          "Berteman Hangat Lintas Latar Belakang",
          "Lestarikan Budaya Daerah sebagai Kekayaan NKRI",
          "Tolak Ujaran Kebencian & Ejekan SARA",
        ],
        imageCaption: "Setiap pelajar yang rukun dan berprestasi menjadi penjaga sejati keutuhan NKRI",
      },
    ],
    artCards: [
      {
        badge: "Konstitusi",
        title: "Bentuk NKRI",
        detail: "Negara kesatuan berbentuk republik dengan kedaulatan rakyat dan demokrasi Pancasila.",
      },
      {
        badge: "Nilai Islam",
        title: "Ta'aruf & Tasamuh",
        detail: "Perbedaan suku dan bangsa menjadi sarana saling mengenal dan bekerja sama.",
      },
      {
        badge: "Komitmen",
        title: "Hubbul Wathan",
        detail: "Cinta tanah air diwujudkan lewat kerukunan, prestasi, dan menjaga kedamaian bangsa.",
      },
    ],
    keyConcepts: [
      { term: "NKRI", definition: "Negara Kesatuan Republik Indonesia sebagai wadah pemersatu seluruh wilayah kepulauan Nusantara." },
      { term: "Kedaulatan Rakyat", definition: "Prinsip bahwa kekuasaan tertinggi negara berasal dari rakyat dan dilaksanakan sesuai UUD 1945." },
      { term: "Demokrasi Pancasila", definition: "Sistem demokrasi yang mengedepankan musyawarah mufakat, etika, dan nilai-nilai Pancasila." },
      { term: "Bhinneka Tunggal Ika", definition: "Semboyan nasional yang bermakna berbeda-beda tetapi tetap satu kesatuan bangsa." },
      { term: "Ta'aruf", definition: "Sikap saling mengenal dan memahami latar belakang sesama dengan rasa hormat." },
      { term: "Hubbul Wathan", definition: "Rasa cinta yang mendalam terhadap tanah air yang mendorong kontribusi menjaga keutuhan bangsa." },
    ],
    workedExample:
      "Semangat Ta'aruf di Kelas X:\n• Saat awal tahun ajaran, siswa saling memperkenalkan asal daerah, bahasa ibu, dan makanan khas keluarga masing-masing. Kegiatan sederhana ini menumbuhkan rasa kagum sekaligus mencegah prasangka antar teman.",
    reflectionQuestions: [
      "Mengapa bentuk negara kesatuan (NKRI) sangat tepat untuk Indonesia yang berbentuk kepulauan?",
      "Apa manfaat langsung dari sikap ta'aruf bagi suasana belajar di kelas yang majemuk?",
      "Budaya atau tradisi daerahmu apa yang paling membuatmu bangga sebagai warga negara Indonesia?",
    ],
    practiceTask:
      "Wawancarai 2 teman atau tetangga yang memiliki latar belakang daerah/budaya berbeda. Tulis profil singkat berisi tradisi unik, nilai kebaikan budaya mereka, dan satu pelajaran persatuan yang kamu petik!",
  },
];
