import { buildCuratedBooks } from './curatedBookBuilder';

const S = 'Bahasa Lampung';

export const BAHASA_LAMPUNG_BOOKS = buildCuratedBooks([
  // --- KELAS X GANJIL (4 buku) ---
  {
    id: 'lampung_x_ganjil_bab1',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Had Lampung (Aksara Lampung)',
    theme: '20 Huruf Induk & Anak Huruf',
    subtitle: 'Mengenal 20 aksara induk kaganga, tekelubang (-ng), rejenjung (-r), nengen, serta tata tulis kiri ke kanan.',
    minutes: 45,
    palette: 'amber',
    motif: 'lampung_aksara',
    eyebrow: 'Bahasa Lampung · Kelas X Ganjil',
    chips: ['20 Induk Kaganga', 'Anak Huruf', 'Tanda Nengen'],
    objectives: [
      'Menghafal dan menulis 20 huruf induk (kaganga) Had Lampung dari kiri ke kanan.',
      'Menggunakan anak huruf penutup seperti tekelubang (-ng) dan rejenjung (-r) secara tepat.',
      'Menerapkan tanda nengen untuk mematikan bunyi vokal akhir suku kata.',
    ],
    summary:
      'Had Lampung adalah warisan aksara daerah kebanggaan Provinsi Lampung yang ditulis dari kiri ke kanan. Menguasainya membuka pintu membaca naskah budaya sekaligus menjaga jati diri daerah Way Kanan dan Lampung.',
    sections: [
      {
        heading: '1. Huruf Induk (Kaganga)',
        body: 'Had Lampung tersusun atas 20 aksara dasar yang dibaca dan ditulis dari arah kiri ke kanan, yakni: ka, ga, nga, pa, ba, ma, ta, da, na, ca, ja, nya, ya, a, la, ra, sa, wa, ha, dan gha. Setiap huruf induk secara bawaan berbunyi vokal /a/.',
        highlights: [
          'Urutan tradisionalnya mudah diingat lewat kelompok baris: ka-ga-nga, pa-ba-ma, ta-da-na, ca-ja-nya.',
          'Lima huruf terakhir menutup deretan bunyi: ya, a, la, ra, sa, wa, ha, gha.',
          'Tulislah goresan bersudut tegas dengan proporsi tinggi yang seimbang.',
        ],
        caption: 'Dua puluh aksara dasar Had Lampung sebagai pondasi membaca dan menulis daerah.',
      },
      {
        heading: '2. Anak Huruf dan Atribut Penulisan',
        body: 'Agar dapat menuliskan vokal lain (i, u, e, o) dan konsonan penutup suku kata, Had Lampung dilengkapi anak huruf di atas, bawah, maupun samping huruf induk. Contoh penutup yang sering dipakai adalah tekelubang untuk bunyi -ng dan rejenjung untuk bunyi -r.',
        highlights: [
          'Anak huruf juga mencakup tanda vokal ganda dan gugus konsonan tertentu.',
          'Posisi penempatan tanda di atas atau bawah tidak boleh tertukar.',
          'Tanda baca tradisional membantu mengatur jeda napas saat membaca.',
        ],
        caption: 'Peran anak huruf pengubah vokal serta penutup konsonan tekelubang dan rejenjung.',
      },
      {
        heading: '3. Tanda Nengen (Penghilang Vokal)',
        body: 'Ketika sebuah suku kata berakhir dengan konsonan mati selain yang memiliki anak huruf khusus (misalnya -k, -p, -t, atau -m), digunakan tanda nengen di sisi kanan huruf induk untuk menghilangkan vokal bawaan /a/.',
        highlights: [
          'Contoh konsep: huruf "ma" diberi nengen menjadi konsonan mati "m".',
          'Nengen menjaga ketepatan ejaan nama tempat dan kosakata serapan.',
          'Latihan menyalin kata singkat sehari-hari mempercepat penguasaan tanda.',
        ],
        caption: 'Fungsi tanda nengen sebagai penghilang vokal bawaan pada akhir suku kata.',
      },
    ],
    concepts: [
      ['Had Lampung', 'Sistem aksara tradisional masyarakat Lampung yang memiliki 20 huruf induk kaganga.'],
      ['Tekelubang & Rejenjung', 'Anak huruf penutup bunyi konsonan akhir -ng dan -r dalam aksara Lampung.'],
      ['Nengen', 'Tanda penghilang vokal bawaan /a/ pada huruf induk Had Lampung.'],
    ],
    workedExample:
      'Membedah kata "Lampung": suku "Lam" memakai huruf la + ma ber-nengen, lalu suku "pung" memakai huruf pa + anak huruf u + tekelubang (-ng).',
    reflections: [
      'Di mana saja kamu pernah melihat papan nama beraksara Had Lampung di sekitar Way Kanan?',
      'Huruf induk atau anak huruf mana yang menurutmu paling mudah tertukar saat menulis?',
    ],
    practiceTask:
      'Tuliskan 20 huruf induk Had Lampung secara urut dan rapi di buku catatanmu lalu beri nama Latin serta tandai 3 kata daerah yang memakai tekelubang (-ng).',
  },
  {
    id: 'lampung_x_ganjil_bab2',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Falsafah Hidup Piil Pesenggiri',
    theme: '4 Pilar Etika Adat Lampung',
    subtitle: 'Menghayati Juluk-Adek, Nemui-Nyimah, Nengah-Nyappur, dan Sakai-Sambaiyan dalam pergaulan pelajar.',
    minutes: 40,
    palette: 'rose',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas X Ganjil',
    chips: ['Juluk-Adek', 'Nemui-Nyimah', 'Sakai-Sambaiyan'],
    objectives: [
      'Menjelaskan keempat unsur utama falsafah hidup Piil Pesenggiri masyarakat adat Lampung.',
      'Menghubungkan makna Juluk-Adek, Nemui-Nyimah, Nengah-Nyappur, dan Sakai-Sambaiyan dengan sikap pelajar.',
      'Memberikan contoh penerapan nyata nilai Piil Pesenggiri di sekolah dan masyarakat.',
    ],
    summary:
      'Piil Pesenggiri adalah pedoman moral dan martabat masyarakat Lampung yang terdiri atas empat pilar luhur: Juluk-Adek, Nemui-Nyimah, Nengah-Nyappur, serta Sakai-Sambaiyan.',
    sections: [
      {
        heading: '1. Juluk-Adek dan Nemui-Nyimah',
        body: 'Juluk-Adek (Bejuluk Beadok) mengajarkan pentingnya menjaga nama baik dan kehormatan diri selaras dengan gelar adat maupun peran sosial. Sementara Nemui-Nyimah menumbuhkan sikap terbuka, ramah, murah hati dalam menerima tamu, serta peduli terhadap sesama.',
        highlights: [
          'Pelajar menjaga Juluk-Adek lewat tutur kata sopan dan prestasi membanggakan.',
          'Nemui-Nyimah tampak dari sapaan hangat kepada tamu, guru, maupun teman baru.',
          'Kedua nilai ini memperkuat martabat keluarga dan nama baik sekolah.',
        ],
        caption: 'Kehormatan diri (Juluk-Adek) dan keramahan tulus (Nemui-Nyimah).',
      },
      {
        heading: '2. Nengah-Nyappur dan Sakai-Sambaiyan',
        body: 'Nengah-Nyappur mendorong kesediaan bergaul, bermusyawarah untuk mufakat, dan berbaur aktif di tengah masyarakat tanpa membedakan latar belakang. Sakai-Sambaiyan menghidupkan budaya gotong royong, tolong-menolong, serta solidaritas sosial tanpa pamrih.',
        highlights: [
          'Bermusyawarah menyelesaikan masalah kelas mencerminkan Nengah-Nyappur.',
          'Kerja bakti membersihkan lingkungan sekolah merupakan wujud Sakai-Sambaiyan.',
          'Nilai ini membuat masyarakat multikultural Way Kanan hidup rukun.',
        ],
        caption: 'Aktif bermusyawarah (Nengah-Nyappur) dan gotong royong (Sakai-Sambaiyan).',
      },
      {
        heading: '3. Menghidupkan Piil Pesenggiri di Era Modern',
        body: 'Keempat pilar Piil Pesenggiri tidak hanya hidup dalam upacara adat, tetapi juga memandu perilaku di ruang digital: menjaga nama baik diri, menyapa dengan ramah, menghargai musyawarah, serta saling membantu dalam kebaikan.',
        highlights: [
          'Menolak perundungan dan ujaran kasar adalah bagian dari menjaga Piil Pesenggiri.',
          'Keramahan lokal berpadu indah dengan sikap toleransi antarsuku.',
          'Jadilah pelajar SMAN 2 Buay Bahuga yang berprestasi sekaligus berakhlak adat.',
        ],
        caption: 'Relevansi abadi empat pilar adat Lampung bagi pergaulan remaja masa kini.',
      },
    ],
    concepts: [
      ['Piil Pesenggiri', 'Falsafah hidup dan harga diri luhur masyarakat adat Lampung sebagai pedoman etika sosial.'],
      ['Nemui-Nyimah', 'Sikap ramah, terbuka, murah hati menerima tamu, dan peduli terhadap sesama.'],
      ['Sakai-Sambaiyan', 'Semangat gotong royong, saling membantu, dan solidaritas tanpa pamrih.'],
    ],
    workedExample:
      'Penerapan di sekolah: ketika ada siswa pindahan baru, menyambutnya ramah (Nemui-Nyimah), mengajaknya berdiskusi tugas kelompok (Nengah-Nyappur), dan meminjamkan catatan pelajaran (Sakai-Sambaiyan).',
    reflections: [
      'Pilar Piil Pesenggiri mana yang paling sering kamu praktikkan bersama keluarga di rumah?',
      'Bagaimana cara menerapkan sikap Nemui-Nyimah saat berinteraksi di kolom komentar media sosial?',
    ],
    practiceTask:
      'Buat satu tabel 4 baris yang memuat masing-masing unsur Piil Pesenggiri beserta satu contoh tindakan nyata di lingkungan kelasmu.',
  },
  {
    id: 'lampung_x_ganjil_bab3',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Sastra Lisan Lampung',
    theme: 'Warahan, Sesikun & Seganing',
    subtitle: 'Mengenal seni bertutur warahan, peribahasa kiasan sesikun/sekiman, serta teka-teki tradisional seganing/teteduhan.',
    minutes: 40,
    palette: 'orange',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas X Ganjil',
    chips: ['Warahan', 'Sesikun/Sekiman', 'Seganing'],
    objectives: [
      'Membedakan bentuk dan fungsi warahan, sesikun/sekiman, serta seganing/teteduhan.',
      'Menangkap pesan moral serta fungsi hiburan dalam sastra lisan tradisional Lampung.',
      'Menceritakan kembali satu contoh sastra lisan daerah secara santun.',
    ],
    summary:
      'Sastra lisan Lampung diwariskan turun-temurun sebagai sarana pendidikan budi pekerti, nasihat halus, pengasah pikiran, sekaligus hiburan masyarakat adat.',
    sections: [
      {
        heading: '1. Warahan: Seni Bertutur Cerita Rakyat',
        body: 'Warahan adalah seni bertutur atau cerita rakyat berbahasa Lampung yang disampaikan secara lisan. Dalam tradisi adat Sai Batin, warahan umumnya memuat pembukaan yang santun kepada tetua kampung, silsilah, susunan kedudukan, dan penutup.',
        highlights: [
          'Warahan mengaitkan nilai sejarah lokal, keteladanan, dan sopan santun.',
          'Intonasi dan penghayatan penutur membuat pendengar mudah meresapi amanat.',
          'Pelestarian warahan menjaga ingatan kolektif kampung halaman.',
        ],
        caption: 'Struktur santun pembukaan, silsilah, dan penutup dalam tradisi tutur warahan.',
      },
      {
        heading: '2. Sesikun / Sekiman (Peribahasa Kiasan)',
        body: 'Sesikun atau sekiman adalah peribahasa berbahasa Lampung yang mengandung arti kiasan untuk memberi nasihat, motivasi, atau sindiran halus agar tidak menyinggung perasaan pendengar secara langsung.',
        highlights: [
          'Kiasan alam seperti sungai, sampan, dan kebun kerap dipakai dalam sesikun.',
          'Membantu menyampaikan teguran secara terhormat dan bijaksana.',
          'Memperkaya kosakata kiasan khas dalam percakapan adat maupun sehari-hari.',
        ],
        caption: 'Keindahan nasihat dan sindiran halus melalui peribahasa sesikun atau sekiman.',
      },
      {
        heading: '3. Seganing / Teteduhan (Teka-Teki)',
        body: 'Seganing atau teteduhan adalah teka-teki tradisional yang digunakan sebagai permainan pengasah pikiran di sela berkumpulnya keluarga maupun muda-mudi kampung.',
        highlights: [
          'Melatih ketajaman mengamati ciri benda, tumbuhan, atau peristiwa sekitar.',
          'Menghidupkan keakraban antar generasi tanpa bergantung pada layar gawai.',
          'Dapat dimainkan secara berbalas dalam kegiatan literasi sekolah.',
        ],
        caption: 'Permainan literasi lisan tradisional seganing/teteduhan sebagai pengasah akal.',
      },
    ],
    concepts: [
      ['Warahan', 'Seni bertutur cerita rakyat berbahasa Lampung yang memuat tata krama adat dan amanat moral.'],
      ['Sesikun / Sekiman', 'Peribahasa Lampung bermakna kiasan untuk menasihati, memotivasi, atau menyindir halus.'],
      ['Seganing / Teteduhan', 'Teka-teki tradisional Lampung sebagai permainan hiburan sekaligus pengasah pikiran.'],
    ],
    workedExample:
      'Diskusi keluarga: kumpulkan 1 peribahasa sesikun atau teka-teki seganing dari orang tua/kakek-nenek di kampung, lalu tuliskan arti kiasannya dalam Bahasa Indonesia.',
    reflections: [
      'Mengapa masyarakat adat lebih memilih nasihat kiasan daripada teguran kasar secara langsung?',
      'Bagaimana cara menghidupkan kembali tradisi seganing di acara kelas atau ekstrakurikuler?',
    ],
    practiceTask:
      'Carilah satu contoh sesikun/sekiman dan satu seganing/teteduhan yang dikenal di lingkunganmu, tuliskan teks aslinya beserta maknanya.',
  },
  {
    id: 'lampung_x_ganjil_bab4',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Perkenalan Dialek A & Dialek O',
    theme: 'Variasi Kosakata Pesisir & Pepadun',
    subtitle: 'Membandingkan ungkapan perkenalan Dialek O (Andi) dan Dialek A ("Api kabagh niku? Sikam laher di Way Kanan...").',
    minutes: 40,
    palette: 'amber',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas X Ganjil',
    chips: ['Dialek A (Api)', 'Dialek O (Nyo)', 'Way Kanan'],
    objectives: [
      'Membedakan ciri dasar bunyi akhir pada Dialek A (Pesisir/Api) dan Dialek O (Pepadun/Nyo).',
      'Memahami teks cerita singkat Dialek O dan ungkapan perkenalan Dialek A beserta artinya.',
      'Mempraktikkan dialog perkenalan diri sederhana dengan santun.',
    ],
    summary:
      'Bahasa Lampung kaya akan dua dialek utama yang saling melengkapi: Dialek A (Pesisir/Api) dan Dialek O (Pepadun/Nyo). Mengenal keduanya mempererat persaudaraan seluruh warga Lampung termasuk di Way Kanan.',
    sections: [
      {
        heading: '1. Mengenal Dua Dialek Utama Lampung',
        body: 'Secara garis besar, Bahasa Lampung terbagi atas Dialek A (Api/Pesisir) dan Dialek O (Nyo/Pepadun). Keduanya memiliki struktur makna serumpun namun kerap berbeda pada bunyi vokal akhir kata (misal api vs nyo, sikam vs nyak).',
        highlights: [
          'Kata tanya "apa" berbunyi "api" di Dialek A dan "nyo" di Dialek O.',
          'Kedua dialek sama-sama menjunjung tinggi sapaan santun kepada lawan bicara.',
          'Di Kabupaten Way Kanan kita dapat menjumpai kekayaan penutur lintas dialek.',
        ],
        caption: 'Saling melengkapinya Dialek A (Api) dan Dialek O (Nyo) dalam keluarga Bahasa Lampung.',
      },
      {
        heading: '2. Contoh Teks Dialek O (Cerita Singkat)',
        body: 'Suatu hari, di tiyuh nyak, adek anak namonyo Andi. Andi ni anak rajin, penyayang, lan seneng belajar. Setiap pagi ia tangi awal, mandi, terus berangkat sekolah nyambay semangat.\n\nArtinya: Suatu hari, di kampung saya, ada anak namanya Andi. Andi ini anak rajin, penyayang, dan senang belajar. Setiap pagi ia bangun awal, mandi, lalu berangkat sekolah dengan penuh semangat.',
        highlights: [
          'Perhatikan kosakata Dialek O: tiyuh (kampung), tangi (bangun), namonyo (namanya).',
          'Akhiran "-o" menjadi penanda akrab pada beberapa kata Dialek O.',
          'Pesan teks menegaskan nilai disiplin dan semangat belajar setiap pagi.',
        ],
        caption: 'Bacaan cerita singkat Dialek O (Nyo) tentang Andi pelajar yang rajin.',
      },
      {
        heading: '3. Contoh Ungkapan Dialek A (Percakapan Dasar)',
        body: 'Api kabagh niku? Sikam wawai-wawai gawoh. Sikam laher di Way Kanan, asal jak Lampung.\n\nArtinya: Apa kabar kamu? Saya baik-baik saja. Saya lahir di Way Kanan, asal dari Lampung.',
        highlights: [
          'Sikam (saya sopan), wawai-wawai gawoh (baik-baik saja), laher (lahir).',
          'Akhiran bunyi "-gh" (gha) khas terdengar pada kata kabagh (kabar).',
          'Ungkapan ini menumbuhkan rasa bangga pelajar lahir dan besar di Way Kanan.',
        ],
        caption: 'Percakapan perkenalan hangat Dialek A (Api) beridentitas Way Kanan.',
      },
    ],
    concepts: [
      ['Dialek A (Api)', 'Ragam Bahasa Lampung yang lazim menggunakan kata tanya "api" (apa) dan sapaan "sikam".'],
      ['Dialek O (Nyo)', 'Ragam Bahasa Lampung yang lazim menggunakan kata tanya "nyo" (apa) dan kosakata "tiyuh".'],
      ['Way Kanan', 'Kabupaten di Provinsi Lampung tempat SMAN 2 Buay Bahuga berada yang kaya ragam budaya daerah.'],
    ],
    workedExample:
      'Latihan berpasangan: Siswa A menyapa "Tabik pun! Api kabagh niku?" lalu Siswa B membalas "Wawai-wawai gawoh, sikam senang bekenalan jama niku."',
    reflections: [
      'Dialek mana yang paling sering terdengar di lingkungan keluargamu atau tetanggamu?',
      'Bagaimana cara tetap saling memahami ketika teman memakai dialek berbeda?',
    ],
    practiceTask:
      'Tuliskan paragraf perkenalan diri singkat 4 kalimat dalam Dialek A atau Dialek O (sebutkan nama, kampung, sekolah, dan cita-cita) beserta terjemahannya.',
  },

  // --- KELAS X GENAP (4 buku) ---
  {
    id: 'lampung_x_genap_bab1',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Biografi Pahlawan: Radin Imba Kesuma',
    theme: 'Dialek A & Semangat Juang Lampung',
    subtitle: 'Menelaah struktur biografi pahlawan Lampung Melinting (Kalianda/Rajabasa 1834–1835) serta nilai juluk adek.',
    minutes: 45,
    palette: 'rose',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas X Genap',
    chips: ['Radin Imba Kesuma', 'Dialek A', 'Keteladanan'],
    objectives: [
      'Memahami struktur teks biografi tokoh pahlawan dalam Bahasa Lampung.',
      'Membaca dan mengartikan teks Radin Imba Kesuma (Dialek A/Api).',
      'Mengaitkan semangat perjuangan tokoh dengan falsafah juluk adek dan nemui nyimah.',
    ],
    summary:
      'Teks biografi menanamkan kebanggaan atas pahlawan asal tanah Lampung seperti Radin Imba Kesuma dan Batin Mangunang sekaligus memperkaya pemahaman struktur naratif Dialek A.',
    sections: [
      {
        heading: '1. Teks Biografi: Radin Imba Kesuma (Dialek A / Api)',
        body: 'Radin Imba Kesuma atau Radin Imba II Kesuma Ratu yaddo salah sai pahlawan anjak Lampung Melinting sai buasal anjak Kalianda. Ia yaddo putera anjak Raden Intan I sai ninggal dunia pada tahun 1825. Radin Imba Kesuma bujuang ngelawan penjajah Belanda di daerah Kalianda ghik sekitegh Gunung Rajabasa pada tahun 1834–1835. Semangat juangni nunjukko sikap juluk adek ghik nemui nyimah sai teguh ngebela tanah kelahiranni.',
        highlights: [
          'Kosakata kunci: buasal (berasal), anjak (dari), ghik (dan), bujuang (berjuang).',
          'Mengisahkan perjuangan heroik di Kalianda dan Gunung Rajabasa tahun 1834–1835.',
          'Menunjukkan hubungan sejarah keluarga pahlawan Raden Intan I dan puteranya.',
        ],
        caption: 'Bacaan autentik Dialek A mengenai kepahlawanan Radin Imba Kesuma.',
      },
      {
        heading: '2. Terjemahan Utuh Bahasa Indonesia',
        body: 'Radin Imba Kesuma adalah pejuang dari Lampung Melinting asal Kalianda yang merupakan putra Raden Intan I (wafat 1825). Ia memimpin perlawanan terhadap Belanda di wilayah Kalianda dan Gunung Rajabasa sekitar tahun 1834 hingga 1835 dengan memegang teguh martabat daerahnya.',
        highlights: [
          'Orientasi biografi memperkenalkan asal-usul dan garis keturunan tokoh.',
          'Bagian peristiwa memuat waktu, lokasi, dan bentuk perjuangan utama.',
          'Bagian penutup (reorientasi) menegaskan nilai keteladanan bagi generasi penerus.',
        ],
        caption: 'Padanan terjemahan untuk membantu pemahaman kosakata Dialek A.',
      },
      {
        heading: '3. Nilai Kepahlawanan & Tokoh Lain',
        body: 'Perjuangan Radin Imba Kesuma sejalan dengan nilai juluk adek (menjaga martabat negeri) dan nemui nyimah. Siswa juga diajak mengenal pahlawan daerah Lampung lainnya seperti Batin Mangunang.',
        highlights: [
          'Berani membela kebenaran adalah bentuk perjuangan yang tetap relevan hari ini.',
          'Pelajar meneruskan perjuangan lewat belajar tekun dan menjaga nama baik daerah.',
          'Riset tokoh lokal memperkaya kebanggaan identitas generasi muda Lampung.',
        ],
        caption: 'Keterkaitan sejarah Radin Imba Kesuma dan Batin Mangunang dengan karakter pelajar.',
      },
    ],
    concepts: [
      ['Radin Imba Kesuma', 'Pahlawan Lampung Melinting asal Kalianda, putra Raden Intan I, pejuang 1834–1835.'],
      ['Batin Mangunang', 'Salah satu tokoh pejuang terkemuka asal tanah Lampung yang patut diteladani.'],
      ['Teks Biografi', 'Karangan yang menceritakan perjalanan hidup, perjuangan, dan teladan seorang tokoh nyata.'],
    ],
    workedExample:
      'Latihan makna kata Dialek A: "sekitegh" = sekitar, "tanah kelahiranni" = tanah kelahirannya, "nunjukko" = menunjukkan.',
    reflections: [
      'Nilai karakter apa dari Radin Imba Kesuma yang paling menginspirasi perjuangan belajarmu?',
      'Bagaimana cara pelajar masa kini mewujudkan sikap membela martabat daerah tanpa kekerasan?',
    ],
    practiceTask:
      'Tuliskan ringkasan 5 baris tentang satu tokoh pejuang atau tokoh pendidikan kebanggaan daerah Lampung lengkap dengan 1 nilai Piil Pesenggiri yang ditunjukkannya.',
  },
  {
    id: 'lampung_x_genap_bab2',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Sesorahan (Pidato) Bahasa Lampung',
    theme: 'Struktur Pembuka, Isi & Penutup',
    subtitle: 'Mempraktikkan pidato santun Dialek O bertema "Pentingnya Pendidikan" lengkap dengan terjemahan dan etika Tabik Pun.',
    minutes: 45,
    palette: 'amber',
    motif: 'lampung_aksara',
    eyebrow: 'Bahasa Lampung · Kelas X Genap',
    chips: ['Sesorahan', 'Dialek O', 'Tabik Pun'],
    objectives: [
      'Mengidentifikasi bagian pembuka, isi, dan penutup teks pidato (sesorahan).',
      'Membaca nyaring pidato "Pentingnya Pendidikan" (Dialek O/Nyo) dengan intonasi santun.',
      'Menyampaikan pesan singkat berbahasa daerah di depan kelas dengan percaya diri.',
    ],
    summary:
      'Sesorahan atau pidato berbahasa Lampung melatih keberanian berbicara santun di hadapan guru dan teman menggunakan salam adat Tabik pun serta ragam bahasa yang tertata.',
    sections: [
      {
        heading: '1. Teks Pidato: Pentingnya Pendidikan (Dialek O / Nyo)',
        body: 'Assalamualaikum wr. wb.\nTabik pun!\nSai sikam hormati Bapak/Ibu Guru, serto rakan-rakan sekamian. Lapah gham panjatko puji syukur haguk Allah SWT sai kak ngejuk kesehatan haguk gham unyin. Rakan-rakan sekamian, pendidikan sinji penting nihan di lom kehuripan. Jama ilmu, gham dapok ngeraih masa depan sai cerah serto ngebangun tiyuh gham. Ulih seno, lapah gham rajin belajar ghik hormat jama guru.\nWassalamualaikum wr. wb.',
        highlights: [
          'Pembuka: salam, sapaan adat "Tabik pun!", penghormatan guru & teman, serta syukur.',
          'Isi: alasan pentingnya pendidikan untuk masa depan cerah dan membangun kampung.',
          'Penutup: ajakan rajin belajar, hormat kepada guru, dan salam penutup.',
        ],
        caption: 'Naskah utuh sesorahan Dialek O tentang pentingnya pendidikan bagi generasi muda.',
      },
      {
        heading: '2. Terjemahan Bahasa Indonesia',
        body: 'Salam hormat untuk Bapak/Ibu Guru serta teman-teman semua. Mari kita panjatkan syukur kepada Tuhan atas nikmat sehat yang diberikan. Teman-teman, pendidikan sangatlah penting dalam hidup karena ilmu membantu kita meraih masa depan cerah dan membangun kampung halaman. Oleh sebab itu, mari giat belajar dan menghormati guru.',
        highlights: [
          'Ungkapan kunci: rakan-rakan sekamian (teman-teman semua), unyin (semua).',
          'Ajakan sopan memakai kata "lapah gham" (mari kita).',
          'Nada penyampaian tenang, ramah, dan penuh rasa hormat.',
        ],
        caption: 'Padanan makna yang memudahkan siswa memahami nuansa santun sesorahan.',
      },
      {
        heading: '3. Kiat Membawakan Sesorahan yang Menarik',
        body: 'Jaga sikap tubuh tegak namun rileks, tatap audiens bergantian, beri jeda napas setelah setiap kalimat penting, dan ucapkan "Tabik pun!" dengan artikulasi mantap.',
        highlights: [
          'Berlatih membaca nyaring dua kali sebelum tampil untuk melancarkan pelafalan.',
          'Gunakan intonasi sedikit naik pada bagian ajakan agar menyemangati pendengar.',
          'Sisipkan senyum wajar sebagai wujud keramahan adat.',
        ],
        caption: 'Panduan intonasi, kontak mata, dan sikap tubuh ketika berpidato berbahasa daerah.',
      },
    ],
    concepts: [
      ['Sesorahan', 'Pidato berbahasa Lampung yang tersusun atas pembuka hormat, isi pesan, dan penutup.'],
      ['Tabik Pun', 'Sapaan permisi dan penghormatan khas adat masyarakat Lampung saat memulai pembicaraan.'],
      ['Lapah Gham', 'Ungkapan ajakan halus dalam Dialek O/A yang bermakna "mari kita".'],
    ],
    workedExample:
      'Variasi kalimat ajakan kebersihan: "Ulih seno, lapah gham jago kebersihan kelas ghik lingkungan sekula gham."',
    reflections: [
      'Bagian mana dari pidato berbahasa daerah yang paling membuatmu bangga saat membacakannya?',
      'Bagaimana pengaruh ucapan "Tabik pun!" terhadap suasana hormat di awal sebuah acara?',
    ],
    practiceTask:
      'Buat naskah sesorahan singkat 1 paragraf (pembuka, isi, penutup) bertema menjaga kebersihan sekolah atau menghormati orang tua dalam Bahasa Lampung.',
  },
  {
    id: 'lampung_x_genap_bab3',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Cerita Rakyat: Asal-Usul Danau Ranau',
    theme: 'Prosa Naratif & Unsur Intrinsik',
    subtitle: 'Membaca legenda Danau Ranau di Pekon Lombok (pohon Ara/Agha) dalam Dialek A beserta analisis nilai moral.',
    minutes: 45,
    palette: 'teal',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas X Genap',
    chips: ['Danau Ranau', 'Pekon Lombok', 'Unsur Intrinsik'],
    objectives: [
      'Membaca dan memahami teks cerita rakyat Asal-Usul Danau Ranau (Dialek A/Api).',
      'Mengidentifikasi unsur intrinsik prosa naratif: latar tempat, alur, dan amanat.',
      'Mengapresiasi kekayaan cerita rakyat dwibahasa khas Provinsi Lampung.',
    ],
    summary:
      'Cerita rakyat menghubungkan keindahan alam Lampung—seperti Danau Ranau di Lampung Barat—dengan imajinasi serta kearifan leluhur melalui bahasa daerah yang indah.',
    sections: [
      {
        heading: '1. Cerita Rakyat: Asal-Usul Danau Ranau (Dialek A / Api)',
        body: 'Danau Ghanau tipik di wilayah Lampung Barat, tepatni di Pekon Lombok. Masyarakat sekitegh percaya bahwa danau sinji buasal jak batang kayu balak sai digelaghi kayu Agha. Suatu ghani, kayu Agha sinji rubuh ghik ninggalko lubang balak di tanoh. Lubang sina laju dipenuhi ulih way deras jak mata way di sekiteghni hingga menjadi danau sai luas.',
        highlights: [
          'Kosakata penting: balak (besar), ghani (hari), tanoh (tanah), way (air).',
          'Bunyi khas Dialek A tampak pada "Ghanau", "Agha", "ghani", dan "sekitegh".',
          'Menjelaskan asal nama danau besar di Lampung Barat secara imajinatif.',
        ],
        caption: 'Teks legenda Asal-Usul Danau Ranau dalam ragam Dialek A/Api.',
      },
      {
        heading: '2. Terjemahan Bahasa Indonesia',
        body: 'Danau Ranau terletak di Pekon Lombok, Lampung Barat. Warga setempat meyakini danau ini berasal dari tumbangnya pohon besar bernama pohon Ara yang menyisakan cekungan raksasa. Cekungan tersebut kemudian terisi aliran mata air di sekitarnya hingga membentuk danau yang luas.',
        highlights: [
          'Latar tempat utama adalah Pekon Lombok, Kabupaten Lampung Barat.',
          'Alur bergerak kronologis dari pohon besar, tumbang, cekungan, hingga menjadi danau.',
          'Mendorong rasa cinta dan kepedulian terhadap kelestarian mata air alam.',
        ],
        caption: 'Terjemahan lengkap cerita rakyat pohon Ara/Agha dan mata air Danau Ranau.',
      },
      {
        heading: '3. Menggali Unsur Intrinsik & Cerita Lain',
        body: 'Melalui legenda ini siswa belajar membedah tema, latar, konflik alam, dan amanat moral. Siswa juga dapat menjelajahi koleksi cerita rakyat dwibahasa lain seperti "Sai Ngugha Si Pemberani" untuk memperkaya perbendaharaan kata.',
        highlights: [
          'Cerita rakyat membantu menjaga ingatan geografis nama tempat (toponimi).',
          'Nilai pelestarian alam tersirat lewat pentingnya menjaga mata air dan pepohonan besar.',
          'Dapat disajikan ulang dalam bentuk komik strip atau buku bergambar kelas.',
        ],
        caption: 'Analisis toponimi, alur, dan amanat ekologis pada legenda daerah Lampung.',
      },
    ],
    concepts: [
      ['Pekon Lombok', 'Desa/kampung di wilayah Lampung Barat yang menjadi latar legenda Danau Ranau.'],
      ['Kayu Agha (Pohon Ara)', 'Pohon besar dalam cerita rakyat yang tumbangnya membentuk cekungan Danau Ranau.'],
      ['Toponimi', 'Asal-usul penamaan suatu tempat atau bentang alam berdasarkan sejarah maupun legenda.'],
    ],
    workedExample:
      'Padanan 4 kosakata alam dari teks: "way deras" = air deras, "mata way" = mata air, "lubang balak" = lubang/cekungan besar, "kayu" = pohon/kayu.',
    reflections: [
      'Menurutmu mengapa pohon besar dan mata air selalu mendapat tempat istimewa dalam cerita rakyat Lampung?',
      'Cerita asal-usul daerah mana lagi di sekitar Way Kanan yang pernah kamu dengar?',
    ],
    practiceTask:
      'Buat ringkasan unsur intrinsik (judul, latar tempat, alur singkat 3 tahap, dan 1 amanat) dari legenda Asal-Usul Danau Ranau atau cerita rakyat Lampung lainnya.',
  },
  {
    id: 'lampung_x_genap_bab4',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Sesikun & Sagata (Pantun Nasihat)',
    theme: 'Peribahasa Kiasan & Bait 4 Baris',
    subtitle: 'Membedah sesikun "Mak dapok ngakuk iwak..." dan sagata "Lapah mit pasar ngebeli gula..." beserta terjemahannya.',
    minutes: 40,
    palette: 'purple',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas X Genap',
    chips: ['Sesikun', 'Sagata', 'Nasihat Hidup'],
    objectives: [
      'Menafsirkan makna kiasan sesikun tradisional Lampung.',
      'Membaca dan menganalisis sampiran serta isi pada sagata (pantun nasihat).',
      'Menciptakan satu bait sagata sederhana bertema pendidikan atau persahabatan.',
    ],
    summary:
      'Sesikun dan sagata adalah permata sastra singkat Lampung yang padat nasihat kehidupan—mengingatkan agar tenang saat menyelesaikan masalah dan rajin menuntut ilmu.',
    sections: [
      {
        heading: '1. Sesikun (Peribahasa): Kejernihan Pikiran',
        body: 'Contoh sesikun Lampung:\n"Mak dapok ngakuk iwak di lom way sai keruh."\n\nArtinya: Tidak bisa mengambil ikan di dalam air yang keruh — bermakna menyelesaikan masalah tidak bisa dilakukan dalam keadaan emosi atau pikiran kacau.',
        highlights: [
          'Kosakata: mak dapok (tidak bisa), ngakuk iwak (mengambil ikan), way keruh (air keruh).',
          'Air keruh melambangkan hati yang sedang panas atau marah.',
          'Tenangkan pikiran terlebih dulu sebelum mengambil keputusan penting.',
        ],
        caption: 'Peribahasa sesikun mengingatkan kebijaksanaan kepala dingin dalam menyelesaikan masalah.',
      },
      {
        heading: '2. Sagata (Pantun Nasihat): Bekal Masa Tua',
        body: 'Lapah mit pasar ngebeli gula, (Pergi ke pasar membeli gula,)\nGula dibeli di pekon sebelah. (Gula dibeli di kampung sebelah.)\nDang lupa gham rajin sekula, (Jangan lupa kita rajin sekolah,)\nGuwai bekal di masa tuha. (Untuk bekal di masa tua.)',
        highlights: [
          'Baris 1–2 merupakan sampiran yang menyiapkan rima dan suasana.',
          'Baris 3–4 memuat isi pesan utama tentang rajin bersekolah.',
          'Pola rima akhir a-b-a-b (gula/sekula, sebelah/tuha) terasa merdu saat dilantunkan.',
        ],
        caption: 'Struktur sampiran dan isi pada sagata nasihat pendidikan khas Lampung.',
      },
      {
        heading: '3. Menulis Sagata Bertema Pelajar',
        body: 'Menulis sagata diawali dari menentukan pesan isi (baris 3–4) lalu mencari sampiran alam atau kegiatan kampung (baris 1–2) dengan rima akhir serasi.',
        highlights: [
          'Gunakan kata sehari-hari yang mudah dipahami teman sekelas.',
          'Sampaikan nasihat dengan jenaka, hangat, dan tidak menggurui.',
          'Bacakan berbalas untuk melatih kelancaran pelafalan.',
        ],
        caption: 'Tips praktis menyusun bait sagata empat baris yang mengalir alami.',
      },
    ],
    concepts: [
      ['Sesikun', 'Peribahasa Lampung bermakna kiasan untuk menyampaikan nasihat secara santun.'],
      ['Sagata', 'Pantun tradisional empat baris Lampung berisi sampiran dan isi dengan rima a-b-a-b.'],
      ['Dang Lupa', 'Ungkapan peringatan lembut dalam Bahasa Lampung yang berarti "jangan lupa".'],
    ],
    workedExample:
      'Latihan makna: saat terjadi salah paham di grup kelas, terapkan pesan "mak dapok ngakuk iwak di lom way sai keruh"—tunggu emosi reda lalu bahas dengan tenang.',
    reflections: [
      'Mengapa perumpamaan "air keruh" sangat tepat menggambarkan pikiran yang sedang emosi?',
      'Pesan apa dari sagata di atas yang paling relevan dengan perjuangan belajarmu sekarang?',
    ],
    practiceTask:
      'Ciptakan satu bait sagata (4 baris berima a-b-a-b) bertema persahabatan atau semangat belajar beserta terjemahannya dalam Bahasa Indonesia.',
  },

  // --- KELAS XI GANJIL (4 buku) ---
  {
    id: 'lampung_xi_ganjil_bab1',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Teks Pungo Pandai',
    theme: 'Profil Tokoh & Keahlian',
    subtitle: 'Memahami asal kata pungo/pungu pandai serta struktur teks informasi atau biografi tokoh berprestasi.',
    minutes: 40,
    palette: 'amber',
    motif: 'lampung_aksara',
    eyebrow: 'Bahasa Lampung · Kelas XI Ganjil',
    chips: ['Pungo/Pungu Pandai', 'Profil Tokoh', 'Struktur Teks'],
    objectives: [
      'Menjelaskan arti harfiah dan makna budaya istilah pungo pandai (Dialek O) / pungu pandai (Dialek A).',
      'Mengidentifikasi struktur pembuka, isi paparan keahlian, dan penutup pada teks pungo pandai.',
      'Menulis profil tokoh berprestasi sekolah dalam format pungo pandai sederhana.',
    ],
    summary:
      'Dalam muatan lokal kelas XI, teks pungo pandai mengangkat kisah orang-orang berbakat serba bisa di masyarakat Lampung sebagai inspirasi ketekunan dan pengabdian.',
    sections: [
      {
        heading: '1. Makna Harfiah Pungo Pandai',
        body: 'Secara harfiah berasal dari kata pungo (Dialek O) atau pungu (Dialek A) yang berarti tangan, dan pandai yang berarti tahu atau serba bisa. Istilah pungo pandai merujuk pada seseorang yang memiliki banyak keahlian atau kepandaian lebih dari satu bidang.',
        highlights: [
          'Dikenal pula sebagai ungkapan pujian untuk sosok terampil atau "tangan pintar".',
          'Menunjukkan penghargaan masyarakat Lampung terhadap kerja keras dan bakat.',
          'Bisa berupa perajin tapis, pemusik gamolan, tokoh adat, maupun pelajar berprestasi.',
        ],
        caption: 'Asal kata pungo/pungu (tangan) dan pandai (serba bisa) dalam tradisi Lampung.',
      },
      {
        heading: '2. Isi dan Ruang Lingkup Bacaan',
        body: 'Bacaan pungo pandai berwujud teks informasi, profil tokoh inspiratif, atau berita berbahasa Lampung yang mengulas prestasi, proses belajar, dan kontribusi nyata seseorang bagi lingkungan sekitar.',
        highlights: [
          'Fokus pada ketekunan dan karya nyata, bukan sekadar gelar atau pujian berlebihan.',
          'Menggunakan bahasa informatif yang tetap santun dan mudah dibaca.',
          'Menumbuhkan rasa percaya diri pelajar mengembangkan lebih dari satu bakat.',
        ],
        caption: 'Teks informasi inspiratif yang menyoroti ketekunan dan manfaat karya tokoh.',
      },
      {
        heading: '3. Struktur Tiga Bagian Teks',
        body: 'Teks pungo pandai tersusun rapi menjadi: (1) Pembuka (pengenalan identitas singkat tokoh), (2) Isi (paparan keahlian, perjalanan karya, atau prestasi), dan (3) Penutup (kesimpulan keteladanan serta pesan bagi pembaca).',
        highlights: [
          'Bagian pembuka langsung menyebut nama dan bidang keahlian utama.',
          'Bagian isi menyajikan bukti konkret karya atau peran masyarakat.',
          'Bagian penutup mengajak pembaca meneladani etos kerja tokoh.',
        ],
        caption: 'Kerangka tiga bagian teks pungo pandai: pembuka, isi keahlian, dan penutup.',
      },
    ],
    concepts: [
      ['Pungo / Pungu Pandai', 'Ungkapan Lampung untuk sosok serba bisa yang menguasai lebih dari satu keahlian.'],
      ['Teks Profil Tokoh', 'Bacaan faktual mengenai identitas, keterampilan, dan prestasi yang patut diteladani.'],
      ['Gamolan / Tapis', 'Contoh bidang seni musik dan kerajinan tenun khas Lampung tempat banyak sosok pungo pandai berkarya.'],
    ],
    workedExample:
      'Kerangka profil perajin tapis: Pembuka (Ibu Sari, perajin kampung Buay Bahuga) → Isi (menguasai sulam benang emas tapis sekaligus mengajar remaja desa menenun) → Penutup (teladan pelestari budaya dan ekonomi keluarga).',
    reflections: [
      'Siapa sosok di sekitarmu yang menurutmu layak disebut pungo pandai?',
      'Bagaimana cara mengasah lebih dari satu keterampilan tanpa mengabaikan pelajaran utama?',
    ],
    practiceTask:
      'Susun teks pungo pandai singkat 3 paragraf (pembuka, isi, penutup) mengenai satu guru, perajin, atau teman berprestasi di lingkungan SMAN 2 Buay Bahuga.',
  },
  {
    id: 'lampung_xi_ganjil_bab2',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Teks Penglaku & Kurir (Kayunan)',
    theme: 'Kerapatan Adat & Utusan Resmi',
    subtitle: 'Mempelajari peran penglaku tuho/meghanai dalam upacara begawi serta tata cara pesan resmi kurir (kayunan).',
    minutes: 45,
    palette: 'rose',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas XI Ganjil',
    chips: ['Penglaku', 'Kayunan / Kurir', 'Sapaan Pun'],
    objectives: [
      'Membedakan peran penglaku tuho (sesepuh) dan penglaku meghanai (bujang-gadis) dalam musyawarah begawi.',
      'Mengenali ragam bahasa resmi/halus dan sapaan hormat "Pun" dalam teks penglaku.',
      'Menjelaskan tata cara penyampaian undangan atau pesan adat resmi oleh kurir (kayunan).',
    ],
    summary:
      'Organisasi upacara adat Lampung berjalan tertib berkat musyawarah kerapatan adat (penglaku) serta ketepatan tutur utusan resmi penyampai pesan (kurir/kayunan).',
    sections: [
      {
        heading: '1. Pengertian dan Pembagian Penglaku',
        body: 'Penglaku adalah panitia yang dibentuk melalui musyawarah kerapatan adat untuk mengatur jalannya upacara adat (begawi). Keanggotaannya dibagi menjadi penglaku tuho (kalangan sesepuh/orang tua) dan penglaku meghanai (panitia muda/bujang-gadis).',
        highlights: [
          'Menunjukkan kolaborasi harmonis lintas generasi dalam adat Lampung.',
          'Penglaku tuho mengarahkan tata krama adat; meghanai menggerakkan operasional acara.',
          'Mencerminkan semangat musyawarah Nengah-Nyappur dan gotong royong Sakai-Sambaiyan.',
        ],
        caption: 'Pembagian tugas panitia adat begawi antara penglaku tuho dan penglaku meghanai.',
      },
      {
        heading: '2. Bahasa Resmi dalam Teks Penglaku',
        body: 'Teks penglaku merupakan naskah pengantar acara dalam kerapatan adat (peghwatin) untuk mengambil keputusan bersama. Ragam yang dipakai adalah Bahasa Lampung resmi/halus yang lazim diawali sapaan hormat "Pun".',
        highlights: [
          'Menjaga ketenangan suasana musyawarah meskipun ada perbedaan usulan.',
          'Setiap perwakilan menyampaikan maksud dengan singkat, jelas, dan beradab.',
          'Keputusan kerapatan adat dicatat dan dijalankan bersama.',
        ],
        caption: 'Tata krama ragam halus dan sapaan "Pun" dalam forum kerapatan adat peghwatin.',
      },
      {
        heading: '3. Teks Kurir (Kayunan): Etika Utusan',
        body: 'Kurir atau kayunan adalah bacaan lanjutan mengenai tata cara penyampaian pesan, undangan, atau utusan resmi dalam tradisi masyarakat Lampung. Seorang utusan harus jujur, rapi tutur katanya, serta menyampaikan amanat persis tanpa mengurangi maksud.',
        highlights: [
          'Dimulai dengan salam hormat sebelum menyebutkan nama pengutus dan tujuan.',
          'Menyampaikan rincian waktu, tempat, dan acara secara tepat.',
          'Menutup dengan ucapan terima kasih dan permohonan maaf atas kekhilafan kata.',
        ],
        caption: 'Disiplin amanat dan kesantunan tutur seorang utusan adat (kurir/kayunan).',
      },
    ],
    concepts: [
      ['Penglaku Tuho & Meghanai', 'Panitia upacara adat begawi yang terdiri dari kelompok orang tua dan bujang-gadis.'],
      ['Peghwatin', 'Kerapatan atau forum musyawarah para tokoh adat untuk menyepakati keputusan bersama.'],
      ['Kayunan (Kurir)', 'Utusan resmi penyampai pesan atau undangan adat dengan tata bahasa halus.'],
    ],
    workedExample:
      'Paralel modern: kepanitiaan pentas seni sekolah meniru semangat penglaku (guru sebagai pengarah, OSIS sebagai pelaksana muda), sedangkan surat/pesan undangan resmi meniru disiplin etika kayunan.',
    reflections: [
      'Mengapa keterlibatan pemuda (meghanai) penting dalam menjaga keberlanjutan upacara adat?',
      'Pelajaran komunikasi apa dari tradisi kayunan yang bisa diterapkan saat mengirim pesan resmi ke guru?',
    ],
    practiceTask:
      'Tulislah bagan singkat perbedaan tugas penglaku tuho, penglaku meghanai, dan kurir (kayunan) beserta 3 etika menyampaikan pesan resmi.',
  },
  {
    id: 'lampung_xi_ganjil_bab3',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Puisi Tradisional & Sastra Way Kanan',
    theme: 'Pepaccur, Segata/Pattun, Hahiwang & Wayak',
    subtitle: 'Menjelajahi ragam sastra puisi Pesisir dan Pepadun termasuk tradisi pattun Way Kanan, hahiwang, dan wayak.',
    minutes: 45,
    palette: 'orange',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas XI Ganjil',
    chips: ['Pepaccur', 'Pattun Way Kanan', 'Hahiwang & Wayak'],
    objectives: [
      'Membedakan karakteristik pepaccur/pepacogh, segata/pattun/adi-adi, hahiwang, dan wayak.',
      'Mengenali kekhasan istilah pattun di masyarakat Pepadun seperti Way Kanan, Abung, dan Menggala.',
      'Menghargai fungsi adat dan ekspresi perasaan dalam tiap ragam puisi Lampung.',
    ],
    summary:
      'Puisi tradisional Lampung sangat kaya warna, menyesuaikan dialek Pesisir/Saibatin maupun Pepadun termasuk wilayah kebanggaan kita di Way Kanan.',
    sections: [
      {
        heading: '1. Pepaccur / Pepacogh dan Segata / Pattun',
        body: 'Pepaccur (Pepacogh) adalah syair sastra lisan berirama yang berisi nasihat, petuah, atau pemberian gelar adat (adok). Sementara Segata / Pattun / Adi-adi berupa pantun empat baris untuk bersukaria dalam acara muda-mudi (kedayek/jagadamagh) atau pelengkap adat cangget.',
        highlights: [
          'Istilah segata umum pada masyarakat Pesisir.',
          'Istilah pattun dipakai di masyarakat Pepadun seperti Way Kanan, Abung, dan Menggala.',
          'Keduanya melatih keluwesan rima serta kecerdasan berbalas pantun.',
        ],
        caption: 'Pemetaan istilah lokal: pepaccur untuk nasihat adok dan pattun Way Kanan untuk sukaria.',
      },
      {
        heading: '2. Hahiwang / Hiwang: Ungkapan Haru',
        body: 'Hahiwang atau hiwang adalah sastra tutur berbentuk puisi yang mengisahkan liku hidup atau ungkapan kesedihan dan dilantunkan dengan nada menyayat penuh penghayatan.',
        highlights: [
          'Berfungsi sebagai ruang mencurahkan rasa rindu, duka, atau nasihat batin.',
          'Kekuatan utamanya terletak pada alunan vokal yang menyentuh pendengar.',
          'Mengajarkan empati terhadap perasaan dan perjalanan hidup orang lain.',
        ],
        caption: 'Ekspresi kedalaman batin dan empati melalui lantunan puisi hahiwang.',
      },
      {
        heading: '3. Wayak: Syair Petuah Kehidupan',
        body: 'Wayak merupakan syair tradisional yang memuat petuah dan nasihat kehidupan bermasyarakat. Melalui rangkaian bait berirama, generasi muda diajak mencerna kebijaksanaan leluhur secara estetis.',
        highlights: [
          'Sering ditampilkan pada momen perpisahan, syukuran, maupun pertemuan keluarga.',
          'Menyatukan keindahan bunyi bahasa dengan tuntunan moral yang jelas.',
          'Menjadi bahan pelestarian seni tutur yang patut direkam dan dipelajari siswa.',
        ],
        caption: 'Wayak sebagai wahana petuah moral turun-temurun masyarakat Lampung.',
      },
    ],
    concepts: [
      ['Pattun / Segata', 'Pantun rakyat 4 baris Lampung; istilah pattun khas dipakai di Way Kanan, Abung, dan Menggala.'],
      ['Pepaccur / Pepacogh', 'Syair lisan berirama berisi petuah atau nasihat saat pemberian gelar adat (adok).'],
      ['Hahiwang & Wayak', 'Puisi tutur bernada haru (hahiwang) dan syair tradisional berisi petuah hidup (wayak).'],
    ],
    workedExample:
      'Klasifikasi cepat: acara muda-mudi bersukaria berbalas 4 baris → Segata/Pattun; pemberian gelar adat → Pepaccur; kisah duka menyayat → Hahiwang.',
    reflections: [
      'Ragam puisi tradisional Lampung mana yang pernah kamu dengar secara langsung di daerahmu?',
      'Mengapa perbedaan istilah seperti segata dan pattun justru memperkaya kebudayaan Lampung?',
    ],
    practiceTask:
      'Buat matriks perbandingan 4 baris (Pepaccur, Segata/Pattun, Hahiwang, Wayak) memuat ciri bentuk, suasana nada, dan kesempatan penggunaannya.',
  },
  {
    id: 'lampung_xi_ganjil_bab4',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Kaidah Aksara & Alih Aksara',
    theme: 'Kelabai & Benah Sughat',
    subtitle: 'Memperdalam kelabai sughat, benah sughat, serta latihan alih aksara wacana pungo pandai, penglaku, dan syair.',
    minutes: 50,
    palette: 'amber',
    motif: 'lampung_aksara',
    eyebrow: 'Bahasa Lampung · Kelas XI Ganjil',
    chips: ['Kelabai Sughat', 'Benah Sughat', 'Alih Aksara'],
    objectives: [
      'Menerapkan 20 huruf induk (kelabai sughat) beserta anak huruf (benah sughat) secara akurat.',
      'Melakukan alih aksara dari huruf Latin ke Had Lampung dan sebaliknya.',
      'Menyunting ketepatan ejaan pada teks pungo pandai, penglaku, atau syair daerah.',
    ],
    summary:
      'Pada kelas XI, literasi aksara beralih dari sekadar mengenal huruf menuju ketelitian alih aksara dua arah terhadap teks-teks budaya Lampung.',
    sections: [
      {
        heading: '1. Kelabai Sughat dan Benah Sughat',
        body: 'Dalam peristilahan tradisi, 20 huruf induk disebut kelabai sughat, sedangkan perangkat anak huruf pengubah bunyi vokal maupun konsonan disebut benah sughat. Ketepatan memadukan keduanya memastikan pembacaan kata daerah tidak meleset.',
        highlights: [
          'Cek dulu bunyi suku kata terbuka/tertutup sebelum menentukan benah sughat.',
          'Bedakan dengan cermat posisi anak huruf di atas, bawah, dan samping.',
          'Tanda mati nengen hanya dipasang bila tidak ada anak huruf konsonan penutup khusus.',
        ],
        caption: 'Ketepatan paduan kelabai sughat (huruf induk) dan benah sughat (anak huruf).',
      },
      {
        heading: '2. Strategi Alih Aksara Latin ↔ Had Lampung',
        body: 'Alih aksara dilakukan per suku kata, bukan huruf demi huruf seperti Latin. Pecah kata menjadi suku kata bunyi, tentukan huruf induk tiap suku, baru tambahkan anak huruf vokal atau penutup konsonan sesuai kaidah ejaan berlaku.',
        highlights: [
          'Contoh pemecahan: "sekula" → se - ku - la.',
          'Uji balik hasil tulisan dengan membacanya nyaring tanpa melihat teks asli.',
          'Latihan menyalin syair pendek melatih konsistensi jarak dan sudut huruf.',
        ],
        caption: 'Metode pemecahan suku kata untuk menghindari salah pasang anak huruf.',
      },
      {
        heading: '3. Menerapkan pada Wacana Budaya',
        body: 'Wacana pungo pandai, cuplikan penglaku, maupun bait sagata menjadi media latihan bermakna sehingga siswa tidak hanya hafal aksara tetapi langsung merawat dokumen budaya.',
        highlights: [
          'Perhatikan perbedaan ejaan Dialek A dan O (misal bunyi gha).',
          'Kerapian garis alas membuat paragraf aksara nyaman dibaca.',
          'Digitalisasi font Had Lampung memperluas pemakaian di poster dan media sekolah.',
        ],
        caption: 'Menjaga kelestarian Had Lampung lewat alih aksara teks sastra dan media digital.',
      },
    ],
    concepts: [
      ['Kelabai Sughat', 'Sebutan tradisional bagi 20 huruf induk aksara Lampung.'],
      ['Benah Sughat', 'Sebutan bagi anak huruf penanda vokal, diftong, dan konsonan penutup pada Had Lampung.'],
      ['Alih Aksara', 'Kegiatan menyalin teks dari sistem huruf Latin ke Had Lampung maupun sebaliknya.'],
    ],
    workedExample:
      'Langkah pemecahan suku kata "Way Kanan": wa+y (dif/penutup i/y) → ka → na+n (anak huruf -n). Periksa kembali tiap suku kata tidak kehilangan tanda bunyi.',
    reflections: [
      'Kesalahan paling umum apa yang kamu temukan saat mengalihaksarakan kata berakhiran konsonan?',
      'Bagaimana teknologi font digital dapat membantu generasi muda lebih akrab dengan Had Lampung?',
    ],
    practiceTask:
      'Pilih satu judul atau kalimat bijak berbahasa Lampung (4–6 kata), pecahkan per suku kata, lalu salin ke Had Lampung beserta daftar nama benah sughat yang digunakan.',
  },

  // --- KELAS XI GENAP (4 buku) ---
  {
    id: 'lampung_xi_genap_bab1',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Segata (Pantun Setimbalan)',
    theme: 'Rima a-b-a-b & Nyambai',
    subtitle: 'Mempraktikkan pantun berbalas setimbalan "Muli sikop makai baju..." dalam Dialek A beserta terjemahannya.',
    minutes: 40,
    palette: 'rose',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas XI Genap',
    chips: ['Setimbalan', 'Nyambai', 'Dialek A'],
    objectives: [
      'Menjelaskan fungsi segata setimbalan dalam acara adat, pergaulan muda-mudi (nyambai), dan hiburan.',
      'Menganalisis sampiran, isi, dan rima a-b-a-b pada contoh bacaan Dialek A.',
      'Menyusun dan memperagakan sepasang bait segata berbalas secara santun.',
    ],
    summary:
      'Segata adalah puisi lama berbentuk pantun berbalas (setimbalan) yang menghidupkan keceriaan acara adat maupun pertemuan muda-mudi (nyambai) dengan penuh tata krama.',
    sections: [
      {
        heading: '1. Ciri dan Fungsi Segata Setimbalan',
        body: 'Tiap bait segata terdiri atas 4 baris bersajak a-b-a-b. Baris pertama dan kedua berfungsi sebagai sampiran, sedangkan baris ketiga dan keempat memuat isi pesan, sapaan akrab, candaan santun, atau nasihat.',
        highlights: [
          'Disampaikan berbalas-balasan antara pihak muli (gadis) dan meghanai (bujang).',
          'Lazim menghiasi acara adat, nyambai, dan hiburan rakyat kampung.',
          'Mengajarkan kecerdasan merangkai kata cepat secara beradab.',
        ],
        caption: 'Tradisi berbalas pantun setimbalan yang mempererat keakraban muda-mudi Lampung.',
      },
      {
        heading: '2. Contoh Bacaan Segata (Dialek A)',
        body: 'Muli sikop makai baju,\nTambah sikop ia bedandan.\nApi kabagh unyin puaghiku,\nSihat seunyinni sina haghopan.\n\nArtinya: Gadis cantik memakai baju, tambah cantik ia berdandan. Apa kabar semua saudaraku, sehat semuanya itulah harapan.',
        highlights: [
          'Rima akhir a-b-a-b terjaga: baju / puaghiku (-u), bedandan / haghopan (-an).',
          'Kosakata indah: muli (gadis), sikop (cantik), puaghiku (saudaraku), haghopan (harapan).',
          'Mengandung doa kesehatan bagi seluruh saudara dan hadirin.',
        ],
        caption: 'Contoh autentik bait segata Dialek A lengkap dengan analisis rima dan arti.',
      },
      {
        heading: '3. Membalas Segata secara Santun',
        body: 'Saat membalas segata, dengarkan pesan penanya di baris 3–4, jawab dengan rima serupa dan nada hangat, serta tetap jaga kesopanan tanpa mengejek kekurangan fisik siapa pun.',
        highlights: [
          'Utamakan doa baik, candaan ringan, dan apresiasi kepada lawan bicara.',
          'Atur irama membaca agar terasa mengalir lembut.',
          'Dapat dipentaskan berpasangan pada acara bulan bahasa sekolah.',
        ],
        caption: 'Etika berbalas pantun segata yang cerdas, ceria, dan menjunjung adab.',
      },
    ],
    concepts: [
      ['Setimbalan', 'Tradisi menyampaikan segata secara sahut-menyahut atau berbalas antar dua pihak.'],
      ['Nyambai', 'Acara pertemuan dan silaturahmi muda-mudi (muli-meghanai) dalam budaya Lampung.'],
      ['Muli & Puaghi', 'Kosakata Dialek A untuk gadis/remaja putri (muli) dan saudara/kerabat (puaghi).'],
    ],
    workedExample:
      'Balasan sederhana untuk bait di atas menekankan syukur atas kesehatan bersama dan mengajak menjaga persaudaraan tetap rukun di sekolah.',
    reflections: [
      'Mengapa budaya berbalas segata efektif membangun keakraban tanpa suasana canggung?',
      'Pasangan kata berima apa dalam Bahasa Lampung yang menurutmu paling indah?',
    ],
    practiceTask:
      'Secara berpasangan, tulis 2 bait segata setimbalan (1 bait sapaan pembuka dan 1 bait balasan) bersajak a-b-a-b lengkap dengan terjemahannya.',
  },
  {
    id: 'lampung_xi_genap_bab2',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Wawaghahan: Kisah Si Pahit Lidah',
    theme: 'Legenda Serunting Sakti (Dialek O)',
    subtitle: 'Membaca kutipan prosa legenda Si Pahit Lidah dalam Dialek O dan menggali pesan menjaga lisan.',
    minutes: 45,
    palette: 'teal',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas XI Genap',
    chips: ['Wawaghahan', 'Si Pahit Lidah', 'Dialek O'],
    objectives: [
      'Memahami ciri wawaghahan/warahan sebagai prosa legenda turun-temurun.',
      'Membaca dan mengartikan kutipan Kisah Si Pahit Lidah (Dialek O).',
      'Menarik pesan moral tentang tanggung jawab menjaga ucapan kepada sesama.',
    ],
    summary:
      'Wawaghahan mewariskan kisah kepahlawanan dan legenda Sumatera bagian selatan seperti Si Pahit Lidah (Serunting Sakti) yang mengajarkan kekuatan luar biasa dari sebuah ucapan.',
    sections: [
      {
        heading: '1. Wawaghahan sebagai Prosa Rakyat',
        body: 'Wawaghahan atau warahan adalah sastra lisan berbentuk prosa maupun cerita rakyat yang diwariskan turun-temurun, misalnya Legenda Danau Ranau dan Kisah Si Pahit Lidah.',
        highlights: [
          'Menyatukan hiburan tutur, jejak sejarah kawasan, dan pelajaran moral.',
          'Gaya bercerita ekspresif mempertahankan perhatian pendengar.',
          'Menghubungkan kekerabatan budaya Lampung dengan wilayah Sumatera Selatan, Jambi, dan Bengkulu.',
        ],
        caption: 'Kedudukan wawaghahan sebagai jembatan cerita lintas generasi dan wilayah.',
      },
      {
        heading: '2. Kutipan Bacaan: Kisah Si Pahit Lidah (Dialek O)',
        body: 'Ughiklah sughang pendikar di jaman ghebbei gelaghno Serunting Sakti. Dairah kekuwasaanno di Sumsel, Jambei, Bengkuleu jamo Lappung. Kehibatanno teletak di pebalahanno. Mulo yo dijulukei Si Pahit Lidah ulah nyo gaweh sai dicawokenno dapek terjadei.',
        highlights: [
          'Kosakata Dialek O: ughiklah (hiduplah), gelaghno (namanya), pebalahanno (ucapannya).',
          'Ciri bunyi akhir "-ei" dan "-no" terdengar kuat (ghebbei, Jambei, julukei).',
          'Menceritakan pendekar sakti yang setiap ucapannya menjadi kenyataan.',
        ],
        caption: 'Kutipan autentik Dialek O legenda Serunting Sakti atau Si Pahit Lidah.',
      },
      {
        heading: '3. Terjemahan & Pelajaran Menjaga Lisan',
        body: 'Artinya: Hiduplah seorang pendekar pada zaman dahulu bernama Serunting Sakti. Daerah kekuasaannya meliputi Sumatera Selatan, Jambi, Bengkulu, dan Lampung. Kehebatannya terletak pada ucapannya. Oleh karena itu ia dijuluki Si Pahit Lidah karena apa saja yang diucapkannya dapat terjadi.\n\nPesan moralnya abadi: setiap ucapan membawa dampak besar, maka bertuturlah hati-hati, jujur, dan membawa kebaikan.',
        highlights: [
          'Kaitkan pesan moral dengan etika berkomunikasi di grup chat dan media sosial.',
          'Ucapan baik membangun semangat; ucapan kasar dapat melukai lama.',
          'Kekuasaan atau pengaruh harus selalu dikawal kebijaksanaan.',
        ],
        caption: 'Amanat abadi menjaga ucapan lisan maupun tulisan di era modern.',
      },
    ],
    concepts: [
      ['Wawaghahan', 'Prosa rakyat atau legenda tradisional Lampung yang diceritakan turun-temurun.'],
      ['Serunting Sakti', 'Nama asli tokoh pendekar Si Pahit Lidah dalam legenda Sumatera bagian selatan dan Lampung.'],
      ['Pebalahanno', 'Kosakata Dialek O yang bermakna "ucapannya" atau "tutur katanya".'],
    ],
    workedExample:
      'Latihan kosakata: "jamo Lappung" = dan Lampung, "nyo gaweh" = apa saja, "dapek terjadei" = dapat terjadi.',
    reflections: [
      'Mengapa kisah Si Pahit Lidah tetap relevan dengan cara kita mengetik komentar di internet hari ini?',
      'Bagaimana cara kamu melatih kebiasaan mengucapkan hal yang menenangkan saat sedang kesal?',
    ],
    practiceTask:
      'Ceritakan kembali kutipan legenda Si Pahit Lidah dalam 5 kalimat Bahasa Indonesia lalu tuliskan 1 nasihat tentang menjaga lisan.',
  },
  {
    id: 'lampung_xi_genap_bab3',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Wawancara Budaya Lampung',
    theme: 'Unggah-Ungguh & Kata Sapaan Santun',
    subtitle: 'Menyusun dan mempraktikkan dialog wawancara budaya Dialek O dengan sapaan Tabik Pun dan bahasa sopan.',
    minutes: 40,
    palette: 'amber',
    motif: 'lampung_aksara',
    eyebrow: 'Bahasa Lampung · Kelas XI Genap',
    chips: ['Wawancara', 'Tabik Pun', 'Begawi & Nyambai'],
    objectives: [
      'Menerapkan unggah-ungguh dan sapaan hormat "Tabik pun!" saat membuka wawancara budaya.',
      'Membaca dan memahami contoh dialog wawancara (Dialek O) mengenai tradisi kampung.',
      'Menyusun pertanyaan wawancara sederhana tentang kearifan lokal Way Kanan.',
    ],
    summary:
      'Wawancara budaya melatih siswa menggali tradisi dari sesepuh kampung atau narasumber menggunakan tata krama Bahasa Lampung yang lembut dan menghormati.',
    sections: [
      {
        heading: '1. Tata Krama Wawancara Adat',
        body: 'Saat mewawancarai tokoh masyarakat atau orang tua, gunakan kata sapaan "Tabik pun!", kata ganti yang santun, pertanyaan singkat dan tidak memotong pembicaraan, serta akhiri dengan ucapan terima kasih.',
        highlights: [
          'Siapkan daftar pertanyaan 5W+1H sebelum mendatangi narasumber.',
          'Catat atau rekam izin terlebih dahulu demi etika jurnalistik yang baik.',
          'Dengarkan cerita narasumber dengan kontak mata hangat.',
        ],
        caption: 'Etika menggali kearifan lokal dari narasumber secara santun.',
      },
      {
        heading: '2. Contoh Dialog Wawancara Budaya (Dialek O)',
        body: '• Pewawancara: Tabik pun! Nyak haga ngelulih cutik soal tradisi di pekon ijo. Tradisi nyo gaweh sai masih dilestariko?\n• Narasumber: Tabik pun! Di pekon ijo masih risok diadako acara begawi adat jamo nyambai kalau wat acara pernikahan.\n\nArtinya: Permisi! Saya ingin bertanya sedikit mengenai tradisi di kampung ini. Tradisi apa saja yang masih dilestarikan? — Permisi! Di kampung ini masih sering diadakan acara begawi adat dan nyambai apabila ada acara pernikahan.',
        highlights: [
          'Kosakata penting: ngelulih cutik (bertanya sedikit), risok (sering), wat (ada).',
          'Kedua pihak membuka percakapan dengan sapaan terhormat "Tabik pun!".',
          'Menunjukkan tradisi begawi dan nyambai yang masih hidup lestari.',
        ],
        caption: 'Dialog wawancara autentik Dialek O tentang tradisi begawi dan nyambai.',
      },
      {
        heading: '3. Menyusun Laporan Singkat Wawancara',
        body: 'Hasil dialog diringkas ke dalam paragraf informatif memuat nama narasumber, tradisi yang dibahas, waktu pelaksanaan, serta makna kebersamaan yang terus dijaga masyarakat kampung.',
        highlights: [
          'Cantumkan nama asli atau sebutan adat narasumber secara benar.',
          'Jaga keaslian kutipan istilah daerah disertai penjelasan Bahasa Indonesia.',
          'Bagikan hasil wawancara pada mading literasi budaya sekolah.',
        ],
        caption: 'Mengubah hasil dialog lisan menjadi catatan dokumentasi budaya sekolah.',
      },
    ],
    concepts: [
      ['Ngelulih Cutik', 'Ungkapan sopan Dialek O untuk izin "bertanya sedikit" kepada narasumber.'],
      ['Begawi Adat', 'Upacara adat besar masyarakat Lampung dalam pernikahan atau pemberian gelar.'],
      ['Unggah-Ungguh', 'Tata krama bertingkat dalam memilih kata dan sikap saat berbicara dengan yang lebih tua.'],
    ],
    workedExample:
      'Tambahan pertanyaan lanjutan: "Nyo pesan Bapak/Ibu guwai generasi muda sai lapah belajar tradisi pekon ijo?" (Apa pesan Bapak/Ibu bagi generasi muda yang ingin mempelajari tradisi kampung ini?).',
    reflections: [
      'Mengapa kita perlu meminta izin terlebih dulu sebelum merekam wawancara budaya?',
      'Tradisi apa di kampungmu yang paling menarik untuk diangkat menjadi proyek wawancara?',
    ],
    practiceTask:
      'Susun 4 pertanyaan wawancara budaya berbahasa Lampung (beserta terjemahannya) yang ingin kamu ajukan kepada orang tua atau tokoh adat di Way Kanan.',
  },
  {
    id: 'lampung_xi_genap_bab4',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Pengayaan Pungo Pandai & Wawancan',
    theme: 'Biografi Singkat & Puisi Nasihat',
    subtitle: 'Mendalami struktur teks profil tokoh tangan pintar serta puisi klasik tanpa sampiran pada upacara pemberian gelar adok.',
    minutes: 40,
    palette: 'purple',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas XI Genap',
    chips: ['Pungo Pandai', 'Wawancan', 'Gelar Adok'],
    objectives: [
      'Menyimpulkan kembali struktur tiga bagian teks pungo pandai (profil diri, deskripsi karya, keteladanan).',
      'Membedakan wawancan (tanpa sampiran, seluruh baris berisi nasihat) dengan segata (pakai sampiran).',
      'Mengenali peran wawancan dalam upacara pemberian gelar adat (adek/adok) saat pernikahan.',
    ],
    summary:
      'Materi pengayaan ini menyatukan dua genre berwibawa dalam sastra Lampung: profil tokoh inspiratif (pungo pandai) dan puisi nasihat murni tanpa sampiran (wawancan).',
    sections: [
      {
        heading: '1. Pungo Pandai: Mengulas Sosok "Tangan Pintar"',
        body: 'Pungo pandai adalah teks biografi singkat mengenai tokoh yang memiliki keahlian atau bakat menonjol. Strukturnya terdiri atas pembuka (profil diri), isi (deskripsi bakat/karya), dan penutup (kesimpulan keteladanan).',
        highlights: [
          'Membantu siswa mengenali potensi diri lewat kisah nyata tokoh sekitar.',
          'Mengedepankan fakta prestasi yang dapat dipertanggungjawabkan.',
          'Dapat ditulis dwibahasa agar menjangkau pembaca lebih luas.',
        ],
        caption: 'Struktur ringkas biografi inspiratif pungo pandai.',
      },
      {
        heading: '2. Wawancan (Pepaccur / Pepaccogh)',
        body: 'Berbeda dengan segata yang memiliki sampiran di dua baris awal, wawancan adalah puisi klasik Lampung tanpa sampiran—seluruh barisnya langsung berisi nasihat adat. Karya ini umumnya dibacakan pada upacara pemberian gelar adat (adek/adok) saat pernikahan.',
        highlights: [
          'Bahasa yang dipakai halus, puitis, dan sarat pesan tanggung jawab.',
          'Meneguhkan komitmen penerima gelar baru untuk menjaga nama baik keluarga.',
          'Ditemui dalam versi penamaan Dialek O (pepaccur), Dialek A (pepaccogh), dan Saibatin (wawancan).',
        ],
        caption: 'Ciri khas wawancan: seluruh baris langsung memuat nasihat adat tanpa sampiran.',
      },
      {
        heading: '3. Menghubungkan Karya dengan Kehidupan Pelajar',
        body: 'Menggabungkan ketekunan berkarya ala pungo pandai dengan kebijaksanaan nasihat wawancan membimbing remaja tumbuh sebagai pribadi terampil sekaligus santun beradat.',
        highlights: [
          'Catat satu nasihat orang tua yang paling kamu pegang sebagai "wawancan pribadi".',
          'Kembangkan keterampilan nyata di bidang seni, sains, olahraga, atau kerajinan.',
          'Bagikan keteladanan baik kepada adik kelas.',
        ],
        caption: 'Perpaduan keahlian nyata dan keluhuran nasihat dalam pembentukan karakter pelajar.',
      },
    ],
    concepts: [
      ['Wawancan', 'Puisi klasik Lampung tanpa sampiran yang seluruh barisnya memuat nasihat adat.'],
      ['Adek / Adok', 'Gelar adat yang disematkan kepada seseorang atau pengantin baru dalam upacara Lampung.'],
      ['Keteladanan', 'Sikap dan karya baik tokoh yang layak dicontoh dalam kehidupan sehari-hari.'],
    ],
    workedExample:
      'Beda cepat: bila baris 1–2 bercerita tentang buah/pasar lalu baris 3–4 nasihat → Segata/Pattun; bila sejak baris 1 hingga akhir langsung berisi petuah hormat → Wawancan/Pepaccur.',
    reflections: [
      'Mengapa pada upacara penting seperti pemberian gelar adat digunakan wawancan tanpa sampiran?',
      'Keahlian apa yang sedang kamu tekuni agar kelak bermanfaat bagi masyarakat kampung?',
    ],
    practiceTask:
      'Buat perbandingan singkat (3 poin) antara segata dan wawancan, lalu tulis 1 bait nasihat 4 baris tanpa sampiran bertema tanggung jawab pelajar.',
  },

  // --- KELAS XII GANJIL (5 buku) ---
  {
    id: 'lampung_xii_ganjil_bab1',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Pepaccur, Pepaccogh & Wawancan',
    theme: 'Puisi Upacara Adok & Dialek',
    subtitle: 'Membandingkan istilah dialek O/A/Saibatin dan memaknai kutipan "Tabik pun ngalimpukha mit sai tuha-tuha...".',
    minutes: 45,
    palette: 'rose',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas XII Ganjil',
    chips: ['Pepaccur', 'Pepaccogh', 'Wawancan'],
    objectives: [
      'Membedakan sebutan pepaccur (Dialek O), pepaccogh (Dialek A), dan wawancan (Saibatin).',
      'Mengidentifikasi ciri teks puisi nasihat 4–6 baris berbahasa halus kiasan.',
      'Membaca dan menafsirkan kutipan pepaccur "Tabik pun ngalimpukha..." secara penuh penghayatan.',
    ],
    summary:
      'Pada kelas XII, siswa mendalami puisi adat yang dilantunkan dalam upacara pemberian gelar (ngamai/ngini adok), cakak pepadun, maupun pernikahan masyarakat Lampung.',
    sections: [
      {
        heading: '1. Perbedaan Istilah Berdasarkan Dialek',
        body: 'Satu tradisi puisi nasihat memiliki tiga penyebutan ramah antar wilayah: masyarakat Dialek O (Nyow) menyebutnya pepaccur, masyarakat Dialek A (Api) menyebutnya pepaccogh, sedangkan masyarakat adat Saibatin menyebutnya wawancan.',
        highlights: [
          'Ditemukan pada upacara ngamai/ngini adok, cakak pepadun, dan pernikahan.',
          'Memperlihatkan kekayaan ragam tutur dalam satu rumpun kebudayaan Lampung.',
          'Semua bentuk bertujuan membekali mempelai atau penerima gelar dengan kebijaksanaan.',
        ],
        caption: 'Kesamaan fungsi adat di balik tiga istilah lokal: pepaccur, pepaccogh, dan wawancan.',
      },
      {
        heading: '2. Ciri-Ciri Teks Puisi Nasihat',
        body: 'Umumnya tersusun atas beberapa bait (masing-masing 4 hingga 6 baris), memakai ragam Bahasa Lampung halus penuh kiasan, dan langsung menyampaikan pesan moral tentang tanggung jawab berumah tangga maupun bermasyarakat.',
        highlights: [
          'Dilantunkan dengan irama khusus agar pesan meresap ke batin hadirin.',
          'Menghormati para tetua sebelum menyampaikan inti petuah.',
          'Kaya metafora tentang ilmu, amanah, dan kerukunan.',
        ],
        caption: 'Ciri bentuk 4–6 baris dan ragam halus kiasan pada puisi upacara adat.',
      },
      {
        heading: '3. Contoh Kutipan Bacaan (Pepaccur)',
        body: 'Tabik pun ngalimpukha\nMit sai tuha-tuha\nGham nyepok ilmu guna\nGuwai bekal di dunia\n\nArtinya: Permisi dan mohon maaf / Kepada para tetua / Kita mencari ilmu yang berguna / Untuk bekal di dunia.',
        highlights: [
          'Baris 1–2 menegaskan adab memohon maaf dan hormat kepada tetua (ngalimpukha).',
          'Baris 3–4 menggarisbawahi tujuan mulia menuntut ilmu bermanfaat.',
          'Cocok dilantunkan juga sebagai pembuka motivasi belajar di kelas XII.',
        ],
        caption: 'Kutipan pepaccur tentang adab menghormati tetua dan kewajiban mencari ilmu berguna.',
      },
    ],
    concepts: [
      ['Ngalimpukha', 'Ungkapan halus memohon maaf dan kerendahan hati sebelum berpetuah.'],
      ['Cakak Pepadun', 'Upacara adat masyarakat Lampung Pepadun terkait pengangkatan dan pemberian gelar kebesaran.'],
      ['Sai Tuha-Tuha', 'Sebutan hormat bagi para tetua, orang tua, atau sesepuh yang dituakan dalam adat.'],
    ],
    workedExample:
      'Latihan pelafalan: bacakan empat baris pepaccur dengan tempo tenang, tekan lembut kata "Tabik pun" dan "ilmu guna", lalu beri jeda sejenak di akhir tiap baris.',
    reflections: [
      'Mengapa permohonan maaf (ngalimpukha) selalu diucapkan di awal pepaccur?',
      'Pesan moral apa yang paling penting bagi siswa kelas XII dalam mencari ilmu sebagai bekal masa depan?',
    ],
    practiceTask:
      'Tulis satu bait pepaccur/pepaccogh 4 baris bertema perpisahan kelas XII atau mencari ilmu berguna lengkap dengan terjemahan Bahasa Indonesianya.',
  },
  {
    id: 'lampung_xii_ganjil_bab2',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Nyeghita: Seni Bercerita Daerah',
    theme: 'Cerita Rakyat Tulang Bawang & Fabel',
    subtitle: 'Menuturkan kembali legenda daerah dan fabel (wawarahan) dengan intonasi, ekspresi, serta kajian nilai budaya.',
    minutes: 45,
    palette: 'teal',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas XII Ganjil',
    chips: ['Nyeghita', 'Tulang Bawang', 'Nilai Budaya'],
    objectives: [
      'Menjelaskan keterampilan nyeghita (nyaghita) dengan intonasi dan ekspresi tepat.',
      'Menganalisis unsur intrinsik cerita rakyat, legenda asal-usul (misal Tulang Bawang), maupun fabel.',
      'Mengidentifikasi nilai kepahlawanan, penghormatan orang tua, dan kearifan lokal.',
    ],
    summary:
      'Nyeghita mengasah keberanian menuturkan kembali legenda daerah dan fabel berbahasa Lampung secara hidup sehingga amanat luhur leluhur terus menginspirasi generasi baru.',
    sections: [
      {
        heading: '1. Pengertian dan Ekspresi Nyeghita',
        body: 'Nyeghita (atau nyaghita) adalah keterampilan menuturkan cerita rakyat, legenda asal-usul daerah (seperti kisah Tulang Bawang), maupun fabel (wawarahan) dengan intonasi, jeda, dan ekspresi wajah yang sesuai suasana.',
        highlights: [
          'Suara memelan saat bagian haru atau tegang dan tegas pada bagian keberanian.',
          'Pandangan menyapa seluruh pendengar di ruang kelas.',
          'Gunakan bahasa daerah yang jelas tanpa terburu-buru.',
        ],
        caption: 'Peran intonasi dan mimik ekspresif menghidupkan tradisi nyeghita.',
      },
      {
        heading: '2. Analisis Unsur Intrinsik',
        body: 'Sebelum bercerita, siswa membedah tema, tokoh dan penokohan, alur cerita, latar tempat/waktu, serta amanat yang terkandung dalam legenda maupun fabel.',
        highlights: [
          'Pemahaman watak tokoh membantu memilih nada suara yang cocok.',
          'Alur runtut mencegah pendengar bingung mengikuti perpindahan adegan.',
          'Amanat disampaikan utuh melalui tindakan tokoh, bukan ceramah panjang.',
        ],
        caption: 'Lima unsur intrinsik pembangun keutuhan cerita rakyat dan wawarahan.',
      },
      {
        heading: '3. Nilai Budaya Lokal dalam Cerita',
        body: 'Kisah rakyat Lampung umumnya menonjolkan nilai kepahlawanan, penghormatan tulus kepada orang tua, kesetiaan janji, dan kearifan hidup selaras alam.',
        highlights: [
          'Menanamkan kepekaan budi pekerti di tengah derasnya hiburan digital.',
          'Memperkaya dokumentasi legenda lokal Way Kanan maupun Tulang Bawang.',
          'Menghubungkan cerita masa lalu dengan pilihan sikap remaja masa kini.',
        ],
        caption: 'Warisan nilai kepahlawanan dan bakti orang tua di dalam legenda daerah.',
      },
    ],
    concepts: [
      ['Nyeghita / Nyaghita', 'Keterampilan bercerita secara lisan berbahasa Lampung dengan ekspresi dan intonasi tepat.'],
      ['Fabel (Wawarahan)', 'Cerita fiksi bertokoh binatang yang membawa pesan moral bagi kehidupan manusia.'],
      ['Amanat', 'Pesan kebaikan atau pelajaran hidup yang ingin disampaikan cerita kepada pendengar.'],
    ],
    workedExample:
      'Persiapan tampil nyeghita 3 menit: catat 3 kartu poin (Awal/Tokoh → Puncak Konflik → Penyelesaian & Amanat) agar bercerita terasa alami tanpa terpaku membaca teks.',
    reflections: [
      'Menurutmu perbedaan apa yang paling terasa antara sekadar membaca cerita datar dan melakukan nyeghita?',
      'Nilai budaya apa yang paling layak dijaga dari legenda daerah asalmu?',
    ],
    practiceTask:
      'Pilih satu legenda Lampung (misal kisah Tulang Bawang atau cerita daerah Way Kanan) lalu susun kerangka 3 babak untuk persiapan praktik nyeghita.',
  },
  {
    id: 'lampung_xii_ganjil_bab3',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Pewara (MC Adat & Resmi)',
    theme: 'Purwaka, Isi & Penutup',
    subtitle: 'Menyusun dan membawakan susunan acara sekolah maupun upacara adat dengan bahasa Lampung santun.',
    minutes: 45,
    palette: 'amber',
    motif: 'lampung_aksara',
    eyebrow: 'Bahasa Lampung · Kelas XII Ganjil',
    chips: ['Pewara / MC', 'Purwaka', 'Susunan Acara'],
    objectives: [
      'Menyusun naskah pewara (MC) berurutan: Purwaka, Isi (susunan acara), dan Penutup.',
      'Menyapa hadirin secara berurutan mulai dari tetua adat, pimpinan, hingga tamu undangan.',
      'Membawakan acara sekolah atau upacara adat dengan wibawa dan ramah.',
    ],
    summary:
      'Kemampuan menjadi pewara (pembawa acara) berbahasa Lampung merupakan kecakapan komunikasi publik berharga untuk acara resmi sekolah, peringatan budaya, maupun pertemuan adat.',
    sections: [
      {
        heading: '1. Purwaka: Salam Pembuka & Penghormatan',
        body: 'Bagian purwaka memuat salam pembuka adat, penghormatan berurutan mulai dari tetua adat, pimpinan sekolah/daerah, hingga tamu undangan ("Sai ikam hormati..."), serta ungkapan puji syukur kepada Tuhan Yang Maha Esa.',
        highlights: [
          'Urutan penyebutan nama dan jabatan wajib benar agar menghormati semua pihak.',
          'Gunakan intonasi ramah, jelas, dan berwibawa sejak kalimat pertama.',
          'Pastikan pelafalan gelar maupun nama tokoh tidak keliru.',
        ],
        caption: 'Adab sapaan berurutan dan rasa syukur dalam bagian pembuka (purwaka).',
      },
      {
        heading: '2. Isi: Memandu Susunan Acara',
        body: 'Bagian inti membacakan urutan mata acara dari pembukaan sampai penutup secara runtut, lalu mempersilakan setiap pengisi acara naik dan menyampaikan ucapan terima kasih seusai tampil.',
        highlights: [
          'Sediakan catatan waktu agar seluruh rangkaian berjalan tepat jadwal.',
          'Jembatani perpindahan mata acara dengan kalimat singkat yang halus.',
          'Tetap tenang dan sigap bila ada penyesuaian jadwal mendadak.',
        ],
        caption: 'Pengaturan alur tertib mata acara dari pembukaan hingga sesi inti.',
      },
      {
        heading: '3. Penutup yang Berkesan',
        body: 'Pewara menutup rangkaian acara dengan permohonan maaf atas kekhilafan kata selama memandu, ucapan terima kasih atas kehadiran hadirin, serta salam penutup santun.',
        highlights: [
          'Sikap rendah hati di penutup mencerminkan keluhuran budaya Lampung.',
          'Tutup dengan nada mantap dan senyum ramah.',
          'Latih pernapasan diafragma agar suara tetap jernih sampai akhir acara.',
        ],
        caption: 'Kerendahan hati permohonan maaf dan salam penutup seorang pewara.',
      },
    ],
    concepts: [
      ['Pewara', 'Pembawa acara (Master of Ceremony) resmi maupun adat dalam Bahasa Lampung.'],
      ['Purwaka', 'Bagian pembuka teks pewara berisi salam, sapaan penghormatan berurutan, dan puji syukur.'],
      ['Sai Ikam Hormati', 'Ungkapan penghormatan sopan kepada para hadirin dan tamu undangan.'],
    ],
    workedExample:
      'Kerangka cepat acara peringatan Hari Pendidikan: (1) Purwaka + "Tabik pun!", (2) Pembacaan urutan 5 mata acara, (3) Pengantar tiap sambutan & penampilan, (4) Permohonan maaf & salam penutup.',
    reflections: [
      'Mengapa urutan menyebut tokoh/tamu undangan sangat diperhatikan dalam budaya adat Lampung?',
      'Sikap apa yang harus dimiliki MC jika tiba-tiba terjadi keterlambatan narasumber?',
    ],
    practiceTask:
      'Susun naskah lengkap pewara (Purwaka, Isi 4 mata acara, dan Penutup) untuk kegiatan perpisahan atau pentas seni kelas XII.',
  },
  {
    id: 'lampung_xii_ganjil_bab4',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Artikel Budaya & Piil Pesenggiri',
    theme: 'Ngudok Juwadah & 4 Pilar Luhur',
    subtitle: 'Menelaah wacana nonfiksi tradisi Ngudok Juwadah pernikahan Saibatin serta pendalaman empat unsur Piil Pesenggiri.',
    minutes: 45,
    palette: 'rose',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas XII Ganjil',
    chips: ['Ngudok Juwadah', 'Nonfiksi', 'Piil Pesenggiri'],
    objectives: [
      'Memahami isi artikel budaya nonfiksi mengenai tradisi Ngudok Juwadah dalam pernikahan Saibatin.',
      'Menganalisis wujud empat pilar Piil Pesenggiri di balik gotong royong tradisi adat.',
      'Menulis ulasan pendek mengenai satu kuliner atau tradisi kampung halaman.',
    ],
    summary:
      'Tradisi gotong royong seperti Ngudok Juwadah memperlihatkan bagaimana falsafah Piil Pesenggiri bukan sekadar teori, melainkan benar-benar hidup di dapur dan balai masyarakat Lampung.',
    sections: [
      {
        heading: '1. Wacana Nonfiksi: Tradisi Ngudok Juwadah',
        body: 'Dalam pernikahan masyarakat adat Saibatin, tradisi Ngudok Juwadah (membuat penganan khas juwadah bersama-sama) mencerminkan kerja sama warga kampung, kegembiraan menyambut keluarga besar, dan penguatan tali silaturahmi lintas generasi.',
        highlights: [
          'Artikel budaya menyajikan fakta prosesi, alat tradisional, dan makna sosialnya.',
          'Pembagian tugas mengaduk, membungkus, dan menyajikan melibatkan banyak kerabat.',
          'Makanan tradisional menjadi simbol syukur serta penghormatan tamu.',
        ],
        caption: 'Semangat kebersamaan warga dalam tradisi pernikahan adat Ngudok Juwadah.',
      },
      {
        heading: '2. Pendalaman Empat Unsur Piil Pesenggiri',
        body: 'Seluruh praktik adat berakar pada empat pilar: Bejuluk Beadek (menjaga nama baik dan perilaku sesuai gelar juluk/adek), Nemui Nyimah (ramah dan murah hati menyambut tamu), Nengah Nyappur (mudah bergaul dan toleran tanpa membeda-bedakan), serta Sakai Sambayan (semangat gotong royong dan solidaritas sosial).',
        highlights: [
          'Juluk disandang saat masa remaja; adek diberikan setelah memasuki pernikahan.',
          'Nemui Nyimah memastikan setiap tamu merasa dihormati dan dimuliakan.',
          'Sakai Sambayan meringankan pekerjaan besar menjadi terasa ringan dan gembira.',
        ],
        caption: 'Integrasi empat pilar Piil Pesenggiri dalam setiap peristiwa sosial masyarakat.',
      },
      {
        heading: '3. Menulis Ulasan Kearifan Lokal',
        body: 'Siswa kelas XII berlatih mendokumentasikan tradisi di sekitarnya ke dalam artikel ringkas agar kearifan lokal Way Kanan dan Lampung tetap terdokumentasi rapi di era digital.',
        highlights: [
          'Gunakan data hasil pengamatan atau cerita sesepuh kampung.',
          'Tutup artikel dengan ajakan generasi muda menjaga nilai baik tradisi.',
          'Dapat diterbitkan sebagai buletin digital sekolah.',
        ],
        caption: 'Dokumentasi tertulis kearifan lokal sebagai warisan berharga bagi generasi mendatang.',
      },
    ],
    concepts: [
      ['Ngudok Juwadah', 'Tradisi gotong royong membuat kue juwadah pada rangkaian pernikahan adat Saibatin.'],
      ['Bejuluk Beadek', 'Prinsip menjaga kehormatan diri sesuai gelar juluk (remaja) dan adek (setelah menikah).'],
      ['Artikel Budaya', 'Tulisan nonfiksi faktual yang membahas tradisi, kesenian, kuliner, atau upacara adat.'],
    ],
    workedExample:
      'Analisis nilai: saat kerabat ramai-ramai membantu mengaduk juwadah untuk pesta tetangga tanpa dibayar, tampak jelas penerapan Sakai Sambayan dan Nengah Nyappur.',
    reflections: [
      'Tradisi gotong royong apa di lingkungan tempat tinggalmu yang masih rutin dilaksanakan?',
      'Bagaimana cara kamu tetap menjaga nilai Nemui Nyimah ketika kelak merantau kuliah atau bekerja?',
    ],
    practiceTask:
      'Tulis satu artikel budaya mini 2–3 paragraf tentang satu kuliner atau tradisi adat di sekitar Way Kanan beserta keterkaitannya dengan Piil Pesenggiri.',
  },
  {
    id: 'lampung_xii_ganjil_bab5',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 5,
    field: 'Bab 5',
    title: 'Had Lampung & Kitab Kuntara Raja Niti',
    theme: 'Naskah Klasik & Aksara Digital',
    subtitle: 'Mengenal kutipan kitab adat Kuntara Raja Niti, 20 kelabai surat, benah surat, dan penerapan aksara digital.',
    minutes: 45,
    palette: 'amber',
    motif: 'lampung_aksara',
    eyebrow: 'Bahasa Lampung · Kelas XII Ganjil',
    chips: ['Kuntara Raja Niti', '20 Kelabai Surat', 'Aksara Digital'],
    objectives: [
      'Mengenal kedudukan kitab adat klasik Kuntara Raja Niti dalam sejarah hukum adat Lampung.',
      'Menerapkan kaidah 20 kelabai surat dan benah surat (atas, bawah, samping) saat menyalin wacana.',
      'Memanfaatkan perangkat aksara Lampung digital untuk melestarikan literasi daerah.',
    ],
    summary:
      'Warisan tulis Lampung tidak hanya tampak pada papan nama kota, melainkan tersimpan dalam kitab hukum adat bersejarah Kuntara Raja Niti dan kini hadir di ruang aksara digital.',
    sections: [
      {
        heading: '1. Mengenal Kitab Kuntara Raja Niti',
        body: 'Kuntara Raja Niti merupakan kitab hukum adat klasik masyarakat Lampung yang memuat tata tertib sosial, sopan santun, dan nilai keadilan adat. Mempelajari kutipannya membantu siswa melihat betapa tingginya peradaban literasi leluhur.',
        highlights: [
          'Membuktikan bahwa masyarakat Lampung telah mengenal tradisi tulis yang maju sejak lampau.',
          'Nilai ketertiban dan penghormatan dalam kitab tetap relevan dipelajari secara historis.',
          'Menjadi kebanggaan naskah kuno Nusantara asal Provinsi Lampung.',
        ],
        caption: 'Kedudukan Kuntara Raja Niti sebagai warisan hukum adat dan literasi klasik Lampung.',
      },
      {
        heading: '2. Penguasaan Kelabai Surat dan Benah Surat',
        body: 'Aksara Lampung terdiri atas 20 huruf induk (kelabai surat) mulai dari Ka, Ga, Nga hingga Gha, dilengkapi anak huruf (benah surat) di atas, bawah, dan samping guna mengubah bunyi vokal maupun menambahkan konsonan akhir.',
        highlights: [
          'Periksa konsistensi vokal akhir pada setiap kata serapan.',
          'Jangan mencampur bentuk goresan cetak dan tulisan tangan secara sembarangan.',
          'Ketelitian letak titik atau garis kecil sangat menentukan bunyi kata.',
        ],
        caption: 'Ketertiban letak benah surat atas, bawah, dan samping pada 20 kelabai surat.',
      },
      {
        heading: '3. Penerapan Aksara Lampung Digital',
        body: 'Di era ponsel dan komputer, font serta papan ketik digital Had Lampung memungkinkan siswa menulis kutipan sastra, poster acara sekolah, hingga ucapan selamat berbahasa daerah secara kreatif.',
        highlights: [
          'Aksara daerah tampil modern dan membanggakan di media sosial.',
          'Pastikan perangkat pembaca mendukung font yang sama atau ekspor sebagai gambar.',
          'Lestarikan ketepatan ejaan meskipun menulis di perangkat digital.',
        ],
        caption: 'Menghidupkan kembali aksara daerah melalui desain grafis dan media digital modern.',
      },
    ],
    concepts: [
      ['Kuntara Raja Niti', 'Kitab adat klasik Lampung yang mendokumentasikan tata aturan dan nilai sosial masyarakat.'],
      ['Kelabai Surat & Benah Surat', '20 aksara induk (Ka–Gha) serta anak huruf pengubah vokal dan konsonan penutup.'],
      ['Aksara Digital', 'Penggunaan font atau papan ketik elektronik untuk menulis dan mempublikasikan Had Lampung.'],
    ],
    workedExample:
      'Gagasan proyek kreatif: desain kartu ucapan kelulusan atau penanda buku bertuliskan pepatah Piil Pesenggiri dalam Had Lampung digital disertai terjemahan Latinnya.',
    reflections: [
      'Bagaimana perasaanmu mengetahui Lampung memiliki kitab adat tertulis klasik seperti Kuntara Raja Niti?',
      'Media digital apa yang paling efektif untuk membuat adik-adik kelas tertarik belajar Had Lampung?',
    ],
    practiceTask:
      'Buat rancangan 1 penanda buku (bookmark) memuat 1 kata nilai adat dalam Had Lampung, ejaan Latin, serta 1 kalimat maknanya.',
  },

  // --- KELAS XII GENAP (5 buku) ---
  {
    id: 'lampung_xii_genap_bab1',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Analisis Artikel Budaya Lampung',
    theme: 'Begawi, Nyambai & Kosakata Adat',
    subtitle: 'Membedah struktur artikel budaya Pepadun/Saibatin serta menganalisis nilai luhur dan kosakata serapan adat.',
    minutes: 45,
    palette: 'amber',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas XII Genap',
    chips: ['Artikel Budaya', 'Pepadun & Saibatin', 'Kosakata Adat'],
    objectives: [
      'Mengidentifikasi struktur artikel budaya: judul, pernyataan umum, deskripsi bagian, dan simpulan nilai moral.',
      'Menganalisis nilai luhur dalam tradisi Ngagudok Juwadah, Begawi, atau Nyambai.',
      'Mengenali dan memaknai kosakata serapan adat dalam bacaan budaya.',
    ],
    summary:
      'Artikel budaya merupakan karangan faktual yang mengulas tradisi, kuliner, maupun upacara adat Lampung agar pembaca memahami proses sekaligus filosofi moral di baliknya.',
    sections: [
      {
        heading: '1. Struktur Empat Bagian Artikel Budaya',
        body: 'Artikel budaya yang utuh tersusun atas: judul yang menarik, pernyataan umum sebagai pengenalan tradisi, deskripsi bagian (prosesi, alat, atau makna filosofis), serta penutup/simpulan nilai moral.',
        highlights: [
          'Judul ringkas langsung menyebut tradisi dan nuansa uniknya.',
          'Deskripsi bagian membantu pembaca membayangkan urutan acara secara jelas.',
          'Simpulan menegaskan pentingnya merawat tradisi bagi generasi muda.',
        ],
        caption: 'Empat bagian baku artikel budaya faktual berbahasa Lampung.',
      },
      {
        heading: '2. Menyelami Nilai Pepadun dan Saibatin',
        body: 'Baik tradisi Ngagudok Juwadah pada masyarakat Saibatin, upacara Begawi, maupun pergaulan santun Nyambai sama-sama memupuk persaudaraan, rasa hormat, dan gotong royong di tengah masyarakat.',
        highlights: [
          'Mengenal perbedaan simbol adat justru memperkaya persatuan warga Lampung.',
          'Setiap prosesi mengandung doa keselamatan dan kerukunan keluarga.',
          'Nilai kesetaraan dan musyawarah terus hidup dalam pertemuan warga.',
        ],
        caption: 'Kearifan nilai gotong royong yang menyatukan tradisi Pepadun dan Saibatin.',
      },
      {
        heading: '3. Mengidentifikasi Kosakata Serapan Adat',
        body: 'Membaca artikel budaya melatih ketelitian menemukan istilah adat spesifik seperti adok, penyimbang, juwadah, dan begawi serta menjelaskan padanannya agar pembaca umum mudah memahami.',
        highlights: [
          'Catat kosakata baru dalam glosarium mini di akhir bacaan.',
          'Pahami konteks kalimat agar arti tidak bergeser.',
          'Gunakan kosakata daerah secara tepat saat menyusun karya tulis.',
        ],
        caption: 'Memperkaya khazanah bahasa melalui identifikasi istilah khas adat Lampung.',
      },
    ],
    concepts: [
      ['Pernyataan Umum', 'Bagian pembuka artikel budaya yang memperkenalkan konteks umum tradisi.'],
      ['Nyambai & Begawi', 'Rangkaian tradisi silaturahmi muda-mudi dan upacara adat besar di masyarakat Lampung.'],
      ['Glosarium Adat', 'Daftar istilah khusus daerah beserta artinya untuk membantu pemahaman pembaca.'],
    ],
    workedExample:
      'Glosarium mini contoh artikel: begawi (upacara adat besar), juwadah (penganan tradisional khas pernikahan), penyimbang (pemimpin/tokoh terhormat dalam struktur adat).',
    reflections: [
      'Bagian mana dari artikel budaya yang paling mudah meyakinkan remaja untuk mencintai tradisinya?',
      'Bagaimana cara kamu menjelaskan makna tradisi Begawi kepada teman dari luar Pulau Sumatera?',
    ],
    practiceTask:
      'Buat kerangka artikel budaya 4 bagian tentang satu tradisi daerah di Way Kanan dilengkapi 3 kosakata adat beserta penjelasannya.',
  },
  {
    id: 'lampung_xii_genap_bab2',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Sastra Lisan & Ngamai/Ngini Adok',
    theme: 'Pepaccur, Paradinei & Sesikun Biduk',
    subtitle: 'Menelaah pepaccur/wawancan, paradinei penyambutan tamu, dan sesikun "Di kedo biduk teminding, di san wai tenimbo".',
    minutes: 45,
    palette: 'rose',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas XII Genap',
    chips: ['Ngamai/Ngini Adok', 'Paradinei', 'Sesikun Biduk'],
    objectives: [
      'Membedakan konteks upacara Ngini Adok (Pepadun) dan Ngamai Adok (Saibatin).',
      'Memahami fungsi pepaccur/wawancan dan paradinei/paghadini dalam pesta pernikahan adat.',
      'Menafsirkan makna kiasan sesikun "Di kedo biduk teminding, di san wai tenimbo."',
    ],
    summary:
      'Menjelang kelulusan, bab ini merangkum puncak keindahan sastra lisan Lampung dalam upacara pemberian gelar adat serta peribahasa penyesuaian diri yang berharga untuk perantauan.',
    sections: [
      {
        heading: '1. Upacara Ngini Adok dan Ngamai Adok',
        body: 'Upacara pemberian gelar adat disebut Ngini Adok pada masyarakat Pepadun dan Ngamai Adok pada masyarakat Saibatin. Di sinilah pepaccur/wawancan dilantunkan sebagai pesan moral kepada kedua mempelai yang baru saja menerima gelar adat.',
        highlights: [
          'Gelar baru membawa harapan tanggung jawab sosial yang lebih dewasa.',
          'Seluruh keluarga besar turut menjadi saksi dan pemberi doa restu.',
          'Meneguhkan kedudukan adat secara terhormat dan terbuka.',
        ],
        caption: 'Prosesi sakral pemberian gelar adat Pepadun (Ngini Adok) dan Saibatin (Ngamai Adok).',
      },
      {
        heading: '2. Paradinei / Paghadini: Sambutan Tamu',
        body: 'Paradinei (Paghadini) adalah puisi sastra lisan yang digunakan dalam upacara penyambutan rombongan tamu pada pesta pernikahan adat. Kehadirannya memperlihatkan keluhuran etika Nemui Nyimah masyarakat Lampung.',
        highlights: [
          'Rombongan tamu dan tuan rumah berbalas salam dengan kalimat penuh hormat.',
          'Menghadirkan suasana agung, hangat, dan penuh kekeluargaan.',
          'Ditutup dengan persilakan masuk dan jamuan bersama.',
        ],
        caption: 'Keanggunan puisi penyambutan rombongan tamu melalui paradinei/paghadini.',
      },
      {
        heading: '3. Sesikun: Pandai Menyesuaikan Diri',
        body: 'Contoh sesikun luhur Lampung:\n"Di kedo biduk teminding, di san wai tenimbo."\n\nArtinya: Di mana sampan berlabuh, di situ air ditimba — bermakna pandai-pandailah menyesuaikan diri dengan adat dan tata krama setempat.',
        highlights: [
          'Sangat tepat menjadi bekal siswa kelas XII yang akan kuliah atau bekerja di kota lain.',
          'Adaptasi sopan menghormati budaya lokal tanpa melupakan jati diri Lampung.',
          'Sejalan dengan semangat pepatah Nusantara "di mana bumi dipijak, di situ langit dijunjung".',
        ],
        caption: 'Bekal merantau lulusan SMA: sesikun tentang kearifan menghormati adat setempat.',
      },
    ],
    concepts: [
      ['Ngini & Ngamai Adok', 'Upacara pemberian gelar adat pada masyarakat Pepadun dan masyarakat Saibatin.'],
      ['Paradinei / Paghadini', 'Puisi sastra lisan untuk menyambut rombongan tamu dalam pernikahan adat Lampung.'],
      ['Biduk Teminding', 'Kiasan sampan berlabuh dalam sesikun Lampung mengenai kearifan beradaptasi di tempat baru.'],
    ],
    workedExample:
      'Refleksi perantauan: saat kelak berkuliah di kota lain, sesikun "Di kedo biduk teminding, di san wai tenimbo" mengingatkan untuk belajar kebiasaan sopan daerah setempat sambil tetap membawa keramahan Lampung.',
    reflections: [
      'Mengapa sesikun tentang sampan dan air sangat cocok menjadi nasihat kelulusan kelas XII?',
      'Bagaimana peran paradinei mencerminkan nilai Nemui Nyimah dalam menyambut tamu?',
    ],
    practiceTask:
      'Tulis satu refleksi singkat 1 paragraf tentang bagaimana kamu akan mengamalkan pesan "Di kedo biduk teminding, di san wai tenimbo" setelah lulus dari SMAN 2 Buay Bahuga.',
  },
  {
    id: 'lampung_xii_genap_bab3',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Praktik Teks Pewara (MC)',
    theme: 'Purwaka, Isi & Panutup',
    subtitle: 'Memantapkan keterampilan berbicara formal berbahasa Lampung menyapa penyimbang, tokoh adat, dan guru.',
    minutes: 40,
    palette: 'amber',
    motif: 'lampung_aksara',
    eyebrow: 'Bahasa Lampung · Kelas XII Genap',
    chips: ['Purwaka', 'Isi Acara', 'Tekhima Kasih'],
    objectives: [
      'Memantapkan penguasaan susunan teks pewara: Purwaka, Isi, dan Panutup.',
      'Menyebutkan sapaan hormat bagi penyimbang, tokoh adat, dan guru secara santun.',
      'Mempraktikkan pembawaan acara formal dengan ucapan permohonan maaf dan tekhima kasih.',
    ],
    summary:
      'Praktik pewara kelas XII memantapkan kelancaran berbicara di depan umum menggunakan susunan acara resmi berbahasa Lampung yang tertata dan berwibawa.',
    sections: [
      {
        heading: '1. Purwaka (Pembuka)',
        body: 'Bagian purwaka dibuka dengan ucapan salam adat (Tabik pun), diikuti penghormatan kepada tamu undangan mulai dari penyimbang, tokoh adat, hingga Bapak/Ibu Guru, lalu ditutup ungkapan puji syukur.',
        highlights: [
          'Tunjukkan penghormatan penuh pada penyimbang dan tokoh adat setempat.',
          'Gunakan tempo tenang agar seluruh hadirin menyimak dengan nyaman.',
          'Berdiri tegak dengan tangan santun di depan atau samping tubuh.',
        ],
        caption: 'Pembukaan acara resmi: salam Tabik pun, hormat tamu undangan, dan puji syukur.',
      },
      {
        heading: '2. Isi (Susunan Acara)',
        body: 'Bagian isi memandu jalannya acara dari awal sampai akhir dengan Bahasa Lampung santun. Setiap pergantian agenda diberi kalimat transisi ramah agar suasana tetap mengalir hidup.',
        highlights: [
          'Sebut jelas nama dan judul acara yang akan ditampilkan.',
          'Jaga kesesuaian durasi setiap sesi sesuai kesepakatan panitia.',
          'Siapkan catatan poin kecil agar tidak kehilangan alur.',
        ],
        caption: 'Kefasihan memandu transisi agenda acara secara rapi dan tepat waktu.',
      },
      {
        heading: '3. Panutup (Penutup)',
        body: 'Pada bagian panutup, pewara menyampaikan permohonan maaf atas kekhilafan kata maupun sikap selama memandu acara, diikuti ucapan terima kasih (tekhima kasih / terima kasih) dan salam penutup.',
        highlights: [
          'Akhiri acara dengan kesan hangat dan penuh rasa syukur.',
          'Evaluasi kejelasan suara dan pelafalan bersama rekan sesudah tampil.',
          'Keterampilan MC ini menjadi bekal berharga di kampus maupun lingkungan masyarakat.',
        ],
        caption: 'Penutup rendah hati: permohonan maaf, tekhima kasih, dan salam hormat.',
      },
    ],
    concepts: [
      ['Penyimbang', 'Pemimpin atau pemangku kehormatan dalam tata masyarakat adat Lampung Pepadun.'],
      ['Panutup', 'Bagian akhir teks pewara berisi permohonan maaf, tekhima kasih, dan salam.'],
      ['Tekhima Kasih', 'Ungkapan terima kasih dalam ragam pelafalan Bahasa Lampung (Dialek A).'],
    ],
    workedExample:
      'Contoh kalimat panutup: "Sikam sebagai pewara ngemohon maaf lamon wat salah cawa ghik sikap. Tekhima kasih atas kehadiran ghik perhatian unyin hadirin."',
    reflections: [
      'Bagian mana saat tampil sebagai pewara yang paling melatih rasa percaya dirimu?',
      'Bagaimana cara menjaga artikulasi tetap jelas saat berbicara menggunakan mikrofon?',
    ],
    practiceTask:
      'Berpasangan dengan seorang teman, simulasikan pembawaan 1 segmen acara perpisahan sekolah (Purwaka → 1 mata acara → Panutup) dan beri umpan balik santun.',
  },
  {
    id: 'lampung_xii_genap_bab4',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Implementasi Piil Pesenggiri',
    theme: 'Pedoman Karakter Lulusan',
    subtitle: 'Menghidupkan Juluk Adok, Nemui Nyimah, Nengah Nyappur, dan Sakai Sambayan saat melangkah ke dunia dewasa.',
    minutes: 40,
    palette: 'rose',
    motif: 'lampung_tapis',
    eyebrow: 'Bahasa Lampung · Kelas XII Genap',
    chips: ['Bejuluk Buadok', 'Nengah Nyappogh', 'Sakai Sembayan'],
    objectives: [
      'Memahami pengayaan ragam istilah dialek keempat pilar Piil Pesenggiri.',
      'Merumuskan rencana pribadi menerapkan Piil Pesenggiri di perguruan tinggi atau tempat kerja.',
      'Menunjukkan rasa bangga menjadi duta budaya Lampung yang ramah dan berintegritas.',
    ],
    summary:
      'Setiap bacaan Bahasa Lampung kelas XII bermuara pada satu tujuan besar: membentuk lulusan yang cakap berilmu sekaligus teguh berkarakter sesuai empat pilar Piil Pesenggiri.',
    sections: [
      {
        heading: '1. Juluk Adok & Nemui Nyimah',
        body: 'Juluk Adok (Bejuluk Buadok / Beadek) menanamkan disiplin menjaga nama baik, kehormatan diri, dan tanggung jawab atas gelar yang disandang. Nemui Nyimah menumbuhkan sikap ramah-tamah, murah hati, dan memuliakan tamu yang datang.',
        highlights: [
          'Kejujuran akademik dan profesional menjaga nama baik alumni SMAN 2 Buay Bahuga.',
          'Keramahan tulus membuka banyak jaringan pertemanan dan peluang karier.',
          'Hormati siapa pun tanpa memandang latar belakang ekonomi atau daerah asal.',
        ],
        caption: 'Bekal kehormatan diri dan keramahan tulus menuju kehidupan pasca-SMA.',
      },
      {
        heading: '2. Nengah Nyappur & Sakai Sambayan',
        body: 'Nengah Nyappur (Nengah Nyampogh / Nyappugh) mendorong sikap terbuka, suka bergaul, dan aktif bermusyawarah di tengah masyarakat. Sakai Sambayan (Sakai Sembayan) menumbuhkan semangat gotong royong, tolong-menolong, serta solidaritas tanpa pamrih.',
        highlights: [
          'Mudah beradaptasi di asrama, kampus, atau lingkungan kerja multikultural.',
          'Menjadi rekan tim yang ringan tangan dan senang berbagi kebaikan.',
          'Siap berkontribusi membangun kemajuan Kabupaten Way Kanan suatu hari nanti.',
        ],
        caption: 'Keterbukaan bergaul dan solidaritas gotong royong sebagai ciri insan Lampung.',
      },
      {
        heading: '3. Menjadi Duta Budaya Lampung',
        body: 'Lulusan yang berkarakter Piil Pesenggiri menjadi cerminan indah Provinsi Lampung di mana pun mereka berpijak—cerdas, sopan, berwibawa, dan saling menjaga persaudaraan.',
        highlights: [
          'Perkenalkan kuliner, tapis, dan sastra Lampung dengan bangga kepada teman baru.',
          'Jadikan akhlak mulia sebagai promosi terbaik daerah asal.',
          'Bawa pulang ilmu dan pengalaman untuk memajukan kampung halaman.',
        ],
        caption: 'Generasi muda Way Kanan sebagai duta nilai luhur Piil Pesenggiri.',
      },
    ],
    concepts: [
      ['Bejuluk Buadok', 'Ragam istilah untuk pilar menjaga nama baik dan martabat sesuai gelar adat maupun peran.'],
      ['Nengah Nyampogh', 'Variasi pengucapan Nengah Nyappur yang menekankan keterbukaan bergaul dan musyawarah.'],
      ['Sakai Sembayan', 'Variasi dialek Sakai Sambayan bermakna solidaritas sosial dan gotong royong tanpa pamrih.'],
    ],
    workedExample:
      'Komitmen alumni: di lingkungan kuliah baru, tetap jujur saat ujian (Juluk Adok), ramah menyapa teman baru (Nemui Nyimah), aktif berdiskusi organisasi (Nengah Nyappur), dan membantu teman kesulitan belajar (Sakai Sambayan).',
    reflections: [
      'Nilai Piil Pesenggiri mana yang menurutmu paling dibutuhkan masyarakat Indonesia saat ini?',
      'Bagaimana cara kamu tetap bangga berbahasa Lampung saat tinggal di lingkungan baru yang berbahasa berbeda?',
    ],
    practiceTask:
      'Tuliskan surat singkat untuk dirimu sendiri 5 tahun ke depan berisi janji menjaga satu kebiasaan baik dari masing-masing pilar Piil Pesenggiri.',
  },
  {
    id: 'lampung_xii_genap_bab5',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 5,
    field: 'Bab 5',
    title: 'Aksara Lampung & Pementasan Drama',
    theme: '20 Induk, 12 Anak Huruf & Pentas',
    subtitle: 'Meninjau ulang 20 kelabai surat, 12 benah surat, alih aksara digital, serta pementasan drama berbahasa Lampung.',
    minutes: 50,
    palette: 'purple',
    motif: 'lampung_aksara',
    eyebrow: 'Bahasa Lampung · Kelas XII Genap',
    chips: ['12 Benah Surat', 'Alih Aksara', 'Drama Lampung'],
    objectives: [
      'Mengulas kembali 20 huruf induk (kelabai surat), 12 anak huruf (benah surat), dan tanda baca Had Lampung.',
      'Menyalin cuplikan artikel budaya ke dalam aksara Lampung secara manual maupun digital.',
      'Memahami unsur intrinsik naskah drama berbahasa Lampung dan mementaskannya secara berkelompok.',
    ],
    summary:
      'Bab penutup Bahasa Lampung SMA memadukan ketuntasan literasi tulis (20 induk + 12 anak huruf Had Lampung) dengan puncak ekspresi lisan melalui pementasan drama bertema sosial maupun cerita rakyat Lampung.',
    sections: [
      {
        heading: '1. Penguasaan Lengkap Had Lampung',
        body: 'Siswa menuntaskan peninjauan 20 huruf induk (kelabai surat), 12 anak huruf (benah surat), tanda baca, serta penerapan penulisan aksara Lampung secara digital maupun alih aksara langsung dari teks artikel budaya.',
        highlights: [
          'Kuasai pemetaan seluruh 12 anak huruf penanda vokal dan konsonan penutup.',
          'Verifikasi ketepatan tanda nengen pada suku kata mati.',
          'Terapkan untuk judul poster pementasan drama kelompok agar tampak autentik.',
        ],
        caption: 'Ketuntasan literasi 20 kelabai surat dan 12 benah surat secara tulis maupun digital.',
      },
      {
        heading: '2. Memahami Naskah Drama Daerah',
        body: 'Naskah drama berbahasa Lampung memadukan unsur intrinsik (tema, tokoh, watak, konflik, latar, amanat) ke dalam dialog alami yang mengangkat masalah kehidupan sosial masa kini maupun legenda rakyat Lampung.',
        highlights: [
          'Sesuaikan ragam dialek tokoh agar terasa hidup dan konsisten.',
          'Sisipkan sapaan santun, sesikun, atau bait sagata di momen yang pas.',
          'Pastikan pesan moral drama mudah dipahami penonton lintas dialek.',
        ],
        caption: 'Struktur dialog dan amanat dalam naskah drama berbahasa Lampung.',
      },
      {
        heading: '3. Pementasan Berkelompok yang Berkesan',
        body: 'Kelompok membagi peran pemain, sutradara, penata kostum sederhana (seperti kain tapis atau selempang adat), serta penata properti lalu mementaskan karya dengan artikulasi jelas, ekspresi kuat, dan kerja sama solid.',
        highlights: [
          'Latih volume suara agar terdengar hingga bangku paling belakang.',
          'Perhatikan posisi menghadap penonton (blocking) saat berdialog.',
          'Rayakan keberhasilan bersama sebagai penutup indah pelajaran Bahasa Lampung SMA.',
        ],
        caption: 'Kolaborasi seni peran dan kebanggaan busana daerah dalam pentas drama penutup.',
      },
    ],
    concepts: [
      ['12 Benah Surat', 'Kelengkapan anak huruf Had Lampung yang memodifikasi bunyi vokal dan konsonan penutup.'],
      ['Blocking Panggung', 'Pengaturan posisi dan perpindahan aktor agar selalu nyaman dilihat oleh penonton.'],
      ['Drama Daerah', 'Karya seni peran berdialog bahasa daerah yang mengangkat kisah sosial atau legenda lokal.'],
    ],
    workedExample:
      'Konsep pementasan 7 menit: adaptasi kisah "Asal-Usul Danau Ranau" atau drama remaja bertema "Sakai Sambayan di Kampung Kita" dengan poster judul beraksara Had Lampung digital.',
    reflections: [
      'Kenangan terbaik apa yang paling membekas selama belajar Bahasa Lampung dari kelas X hingga XII?',
      'Bagaimana cara generasi muda menjaga agar aksara dan sastra Lampung tetap hidup di masa depan?',
    ],
    practiceTask:
      'Susun sinopsis 1 paragraf naskah drama kelompok bertema nilai Piil Pesenggiri atau cerita rakyat Lampung beserta judulnya dalam ejaan Latin dan Had Lampung.',
  },
]);
