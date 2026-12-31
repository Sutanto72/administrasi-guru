import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 2 Buku Bacaan Siswa Bergambar Resmi — PKn (Pendidikan Pancasila dan Kewarganegaraan) Kelas XII Semester Genap
 * Mata Pelajaran: Pendidikan Pancasila/PKn (Bernuansa Nilai-Nilai Keislaman)
 * Kelas XII · Fase F · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Melengkapi bahan bacaan Semester Genap kelas XII agar siap dipublikasikan di kedua semester:
 * - Bab 1: Dinamika Persatuan dan Kesatuan Bangsa dalam Wadah NKRI
 * - Bab 2: Peran Indonesia dalam Perdamaian Dunia & Tantangan Global 2045
 */
export const PKN_KELAS_XII_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Dinamika Persatuan dan Kesatuan Bangsa dalam Wadah NKRI
  // =========================================================================
  {
    id: 'ba-pkn-xii-genap-bab1',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · PKn Kelas XII (Genap)',
    title: 'Dinamika Persatuan dan Kesatuan Bangsa dalam Wadah NKRI',
    bookField: 'Bab 1',
    bookGrade: 'XII',
    bookTheme: "Bab 1 · Ketangguhan NKRI, Otonomi & Ukhuwah",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Genap — Perjalanan sejarah mempertahankan persatuan NKRI, peran otonomi daerah dalam pemerataan, serta merawat solidaritas kebangsaan bernuansa ukhuwah wathaniyah.",
    coverKey: 'pkn_xii_genap_bab1',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas XII',
    learningObjectives: [
      "Menelaah dinamika sejarah bangsa Indonesia dalam menjaga keutuhan bentuk Negara Kesatuan Republik Indonesia (NKRI).",
      "Menjelaskan peran desentralisasi dan otonomi daerah dalam memperkuat pemerataan pembangunan nasional.",
      "Menganalisis nilai persaudaraan kebangsaan (ukhuwah wathaniyah) sebagai perekat menghadapi ancaman disintegrasi.",
      "Menunjukkan komitmen aktif merawat persatuan di lingkungan sekolah, daerah, dan masyarakat luas.",
    ],
    summary:
      "Persatuan Indonesia bukanlah warisan yang otomatis terjaga tanpa dirawat! Sepanjang sejarahnya, NKRI berkali-kali menghadapi ujian perpecahan—namun selalu bangkit berkat semangat kebangsaan dan gotong royong. Bab ini mengajakmu menelusuri dinamika penguatan NKRI, manfaat otonomi daerah, serta peranmu menjaga jembatan persaudaraan Nusantara.",
    sections: [
      {
        heading: "1. Perjalanan Sejarah Mempertahankan Bentuk NKRI",
        body:
          "Sejak Proklamasi 17 Agustus 1945, bangsa Indonesia telah melewati berbagai masa ujian—mulai dari agresi militer, eksperimen bentuk negara federal (RIS) yang singkat, hingga tantangan pergolakan daerah. Pada akhirnya, bangsa ini kembali meneguhkan pilihan terbaiknya: Negara Kesatuan Republik Indonesia (NKRI) berdasarkan Pancasila dan UUD 1945.",
        highlights: [
          "17 Agustus 1945: Tonggak Kemerdekaan & Persatuan",
          "Pelajaran Sejarah Kembali ke Wadah NKRI",
          "Kesepakatan Bersama yang Tidak Boleh Retak",
        ],
        imageCaption: "Jembatan persatuan menghubungkan beragam pulau, tradisi, dan kemajuan kota di seluruh Nusantara",
      },
      {
        heading: "2. Otonomi Daerah & Pemerataan Pembangunan",
        body:
          "Di negara kepulauan sebesar Indonesia, desentralisasi dan otonomi daerah hadir agar pemerintah daerah—seperti kabupaten dan provinsi—dapat mengelola pembangunan sesuai potensi lokalnya dengan lebih cepat dan tepat sasaran.\n\nDengan tetap berada dalam satu naungan pemerintah nasional, otonomi daerah bukan memisahkan diri, melainkan memastikan kesejahteraan, sekolah, jalan, dan layanan kesehatan dirasakan merata dari barat hingga timur.",
        highlights: [
          "Pemberdayaan Potensi & Kearifan Lokal Daerah",
          "Pemerataan Akses Pendidikan, Kesehatan & Infrastruktur",
          "Tetap Satu Komando dalam Naungan NKRI",
        ],
        imageCaption: "Kemajuan tiap daerah saling menopang kokohnya bangunan ekonomi Indonesia",
      },
      {
        heading: "3. Ukhuwah Wathaniyah Sebagai Perekat Anti-Disintegrasi",
        body:
          "Ancaman perpecahan (disintegrasi) muncul ketika rasa keadilan terabaikan dan prasangka antargolongan dibiarkan tumbuh. Di sinilah semangat ukhuwah wathaniyah, musyawarah yang adil, serta keterbukaan antar-suku menjadi perekat abadi yang melampaui sekat daerah atau kepentingan sempit.",
        highlights: [
          "Keadilan Pemerataan Menjaga Kepercayaan Daerah",
          "Ukhuwah Wathaniyah Melampaui Sekat Suku & Golongan",
          "Generasi Muda Sebagai Pengrajin Jembatan Persatuan",
        ],
        imageCaption: "Kebersamaan lintas daerah membuat Indonesia semakin kuat dan bermartabat",
      },
    ],
    artCards: [
      {
        badge: "Sejarah",
        title: "Ketangguhan NKRI",
        detail: "Melalui berbagai ujian sejarah, bangsa Indonesia tetap meneguhkan bentuk negara kesatuan.",
      },
      {
        badge: "Tata Kelola",
        title: "Otonomi Daerah",
        detail: "Mempercepat pemerataan pembangunan dengan tetap menghormati kearifan lokal.",
      },
      {
        badge: "Perekat",
        title: "Anti-Disintegrasi",
        detail: "Keadilan sosial dan ukhuwah wathaniyah mencegah perpecahan antargolongan.",
      },
    ],
    keyConcepts: [
      { term: "Desentralisasi", definition: "Pelimpahan sebagian wewenang pemerintahan dari pusat kepada daerah otonom." },
      { term: "Otonomi Daerah", definition: "Hak dan kewajiban daerah mengatur urusan lokalnya demi kesejahteraan masyarakat dalam NKRI." },
      { term: "Disintegrasi", definition: "Proses melemah atau terpecahnya persatuan dan keutuhan suatu bangsa." },
      { term: "Integrasi Nasional", definition: "Penyatuan berbagai kelompok budaya, suku, dan daerah menjadi satu kesatuan bangsa utuh." },
      { term: "Pemerataan Pembangunan", definition: "Upaya menghadirkan layanan publik dan kemajuan ekonomi yang adil di seluruh wilayah." },
      { term: "Ukhuwah Wathaniyah", definition: "Persaudaraan kokoh sesama anak bangsa dalam merawat rumah bersama Indonesia." },
    ],
    workedExample:
      "Kontribusi Nyata Otonomi Daerah bagi Pemuda:\n• Pengembangan wisata budaya lokal, produk kerajinan khas daerah, dan layanan digital kabupaten merupakan contoh sinergi pemerintah daerah dan generasi muda dalam memajukan Indonesia dari kampung halaman.",
    reflectionQuestions: [
      "Mengapa pemerataan pembangunan di seluruh pulau sangat penting untuk menjaga keutuhan NKRI?",
      "Apa potensi unggulan di Kabupaten Way Kanan / Provinsi Lampung yang patut dibanggakan dan dikembangkan?",
      "Bagaimana generasi muda dapat meredam potensi konflik akibat perbedaan antardaerah?",
    ],
    practiceTask:
      "Buatlah profil potensi daerahmu (1 halaman) yang memuat 2 kekayaan budaya/ekonomi lokal, peran masyarakat dalam menjaganya, dan ide sederhana bagaimana pemuda dapat memperkenalkannya secara nasional.",
  },

  // =========================================================================
  // BAB 2 — Peran Indonesia dalam Perdamaian Dunia & Tantangan Global 2045
  // =========================================================================
  {
    id: 'ba-pkn-xii-genap-bab2',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · PKn Kelas XII (Genap)',
    title: 'Peran Indonesia dalam Perdamaian Dunia & Tantangan Global 2045',
    bookField: 'Bab 2',
    bookGrade: 'XII',
    bookTheme: "Bab 2 · Diplomasi Damai, Integritas & Generasi Emas 2045",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Genap — Kontribusi global Indonesia dalam perdamaian dunia, tantangan integritas dan antikorupsi (amanah publik), ketahanan budaya, serta kesiapan pelajar menyambut Indonesia Emas 2045.",
    coverKey: 'pkn_xii_genap_bab2',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas XII',
    learningObjectives: [
      "Menjelaskan peran aktif Indonesia dalam menjaga perdamaian dunia di tengah dinamika global.",
      "Mengidentifikasi tantangan global seperti krisis iklim, disrupsi teknologi, dan persoalan integritas publik.",
      "Menghubungkan nilai amanah, kejujuran, dan antikorupsi dengan cita-cita Indonesia Emas 2045.",
      "Merumuskan peta rencana kontribusi pribadi sebagai warga negara cerdas, berakhlak, dan berdaya saing global.",
    ],
    summary:
      "Tahun 2045 tepat seabad usia kemerdekaan Indonesia—dan generasi kamu adalah nahkodanya! Untuk mewujudkan Indonesia Emas yang maju, adil, dan dihormati dunia, kita membutuhkan warga negara yang berwawasan global, cinta perdamaian, peduli lingkungan, serta berintegritas tinggi menjauhi korupsi dan pengkhianatan amanah.",
    sections: [
      {
        heading: "1. Peran Strategis Indonesia di Panggung Dunia",
        body:
          "Dengan posisi geografis strategis, kekayaan budaya majemuk, dan tradisi demokrasi damai, Indonesia dihormati sebagai kekuatan penengah yang mendorong dialog internasional. Komitmen bebas aktif mengantarkan Indonesia ikut serta dalam misi perdamaian PBB, kerja sama ASEAN, forum G20, dan solidaritas kemanusiaan OKI.",
        highlights: [
          "Jembatan Dialog & Diplomasi Perdamaian Global",
          "Aktif di PBB, ASEAN, G20 & OKI",
          "Promosi Demokrasi Damai & Moderasi Dunia",
        ],
        imageCaption: "Generasi muda siap melangkah membawa wajah Indonesia yang damai, cerdas, dan bermartabat",
      },
      {
        heading: "2. Tantangan Global & Integritas Publik (Antikorupsi)",
        body:
          "Menyongsong masa depan, Indonesia menghadapi tantangan besar: perubahan iklim, persaingan ekonomi berbasis teknologi, ketahanan pangan, dan pemberantasan korupsi. Dari seluruh tantangan itu, integritas moral (amanah) adalah penentu utama—bangsa yang kaya sumber daya tidak akan makmur apabila kepercayaan publik dirusak oleh ketidakjujuran.",
        highlights: [
          "Krisis Iklim, Disrupsi Teknologi & Daya Saing",
          "Korupsi Merampas Hak Kesejahteraan Rakyat",
          "Amanah & Kejujuran sebagai Fondasi Negara Maju",
        ],
        imageCaption: "Pembangunan berkelanjutan dan integritas berjalan beriringan menuju masa depan hijau",
      },
      {
        heading: "3. Bekal Pelajar Menuju Indonesia Emas 2045",
        body:
          "Empat bekal utama bagi calon lulusan SMA untuk turut menulis sejarah emas 2045:\n• Karakter & Akhlak Mulia: Jujur, amanah, rendah hati, dan taat kepada Tuhan.\n• Kompetensi Abad 21: Berpikir kritis, kreatif, kolaboratif, komunikatif, serta cakap digital.\n• Jiwa Kebangsaan Terbuka: Bangga menjadi orang Indonesia sekaligus siap berkolaborasi lintas bangsa.\n• Kepedulian Sosial & Lingkungan: Menciptakan karya yang menyelesaikan masalah nyata masyarakat.",
        highlights: [
          "Berakhlak Mulia, Jujur & Anti-Korupsi",
          "Cakap Digital, Kritis & Berdaya Saing Global",
          "Berkarya Nyata untuk Indonesia & Kemanusiaan",
        ],
        imageCaption: "Setiap langkah jujur dan karya hebat pelajar hari ini membangun Indonesia Emas 2045",
      },
    ],
    artCards: [
      {
        badge: "Global",
        title: "Diplomasi Damai",
        detail: "Indonesia aktif menjaga ketertiban dunia melalui PBB, ASEAN, G20, dan solidaritas kemanusiaan.",
      },
      {
        badge: "Integritas",
        title: "Amanah & Antikorupsi",
        detail: "Kejujuran dan akuntabilitas publik menjadi syarat utama kemajuan dan keadilan bangsa.",
      },
      {
        badge: "Visi 2045",
        title: "Generasi Emas",
        detail: "Memadukan akhlak mulia, kompetensi global, cinta tanah air, dan kepedulian sosial.",
      },
    ],
    keyConcepts: [
      { term: "Indonesia Emas 2045", definition: "Visi 100 tahun kemerdekaan Indonesia menjadi negara maju, adil, makmur, dan berdaulat." },
      { term: "Integritas", definition: "Keselarasan antara ucapan, nilai moral, dan tindakan nyata secara jujur serta konsisten." },
      { term: "Antikorupsi", definition: "Sikap dan upaya menolak segala bentuk penyalahgunaan wewenang atau harta publik." },
      { term: "Pembangunan Berkelanjutan", definition: "Kemajuan ekonomi yang menjaga kelestarian alam dan kesejahteraan generasi mendatang." },
      { term: "Diplomasi Kemanusiaan", definition: "Peran aktif negara membantu korban bencana, konflik, dan isu kemanusiaan global." },
      { term: "Warga Global", definition: "Warga negara yang mencintai tanah airnya sekaligus peka dan siap bekerja sama dengan dunia." },
    ],
    workedExample:
      "Langkah Kecil Menuju Generasi Emas 2045:\n• Seorang alumni SMA memilih jurusan energi terbarukan atau teknologi pertanian untuk membantu desanya mengolah hasil panen secara lebih efisien dan ramah lingkungan, sambil tetap aktif dalam kegiatan sosial kemasyarakatan.",
    reflectionQuestions: [
      "Mengapa pemberantasan korupsi sangat erat kaitannya dengan keadilan sosial dan ajaran amanah?",
      "Peran global Indonesia mana yang paling membuatmu bangga sebagai warga negara?",
      "Pada tahun 2045 nanti, kontribusi nyata apa yang kamu impikan bagi Indonesia dan daerah asalmu?",
    ],
    practiceTask:
      "Tuliskan \"Surat untuk Diriku di Tahun 2045\" (1 halaman) yang memuat cita-cita profesimu, nilai Pancasila dan akhlak yang akan selalu kamu jaga, serta satu kontribusi nyata yang ingin kamu berikan untuk kemajuan Indonesia.",
  },
];
