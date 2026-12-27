import type { BahanAjarSeedEntry } from './bahanAjarTypes';

/**
 * Bank Acuan Bahan Ajar Kurikulum Merdeka SMA — Bagian 2 (Mata Pelajaran 10–18).
 */
export const BAHAN_AJAR_PART_2: Record<string, BahanAjarSeedEntry> = {
  'Bahasa Inggris': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Descriptive & Recount Texts: Building Clear Paragraphs in English',
        semester: 'Ganjil',
        estimatedMinutes: 35,
        learningObjectives: [
          'Identify the social function and generic structure of descriptive and recount texts.',
          'Use Simple Present Tense for descriptions and Simple Past Tense for past experiences.',
          'Write a short, coherent paragraph describing a school place or personal event.',
        ],
        summary:
          'Mastering descriptive and recount texts helps students introduce their school, local Lampung culture, and memorable experiences clearly and accurately in English.',
        sections: [
          {
            heading: '1. Descriptive Text Structure',
            body: 'A descriptive text consists of Identification (introducing the person, place, or object) and Description (explaining parts, qualities, and characteristics). It mainly uses Simple Present Tense and vivid adjectives.',
          },
          {
            heading: '2. Recount Text Structure',
            body: 'A recount text retells past events in chronological order: Orientation (who, where, when), Series of Events (what happened step by step), and Re-orientation (personal comment or feeling). Use Simple Past Tense verbs (went, saw, learned) and time connectors (first, then, finally).',
          },
        ],
        keyConcepts: [
          { term: 'Identification', definition: 'Opening part of a descriptive text introducing the specific topic.' },
          { term: 'Simple Past Tense', definition: 'Verb tense used to express completed actions in the past (e.g., visited, enjoyed).' },
          { term: 'Time Connectors', definition: 'Words like first, next, after that, and finally that organize events in order.' },
        ],
        workedExample:
          'Example (Recount): "Last Monday, our class visited the school garden. First, we cleaned the pathways. Then, we planted ten small flowers. Finally, we watered them together and felt very proud."',
        reflectionQuestions: [
          'What is the main tense difference between a descriptive text and a recount text?',
          'Which three time connectors can make your past story easier to follow?',
        ],
        practiceTask:
          'Write 4–5 English sentences describing your favorite spot at SMAN 2 Buay Bahuga using at least three adjectives.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Analytical Exposition & Procedure Texts for Daily Communication',
        semester: 'Genap',
        estimatedMinutes: 35,
        learningObjectives: [
          'Explain the purpose of thesis, arguments, and reiteration in an analytical exposition.',
          'Follow and compose imperative sentences in a procedure text.',
          'Evaluate simple arguments about student habits and digital safety.',
        ],
        summary:
          'Analytical exposition equips students to express reasoned opinions politely, while procedure texts teach clear step-by-step instructions for projects and daily tasks.',
        sections: [
          {
            heading: '1. Analytical Exposition Text',
            body: 'Generic structure: Thesis (stating the main position), Arguments (providing reasons and evidence using Firstly, Furthermore, In addition), and Reiteration (restating the conclusion strongly).',
          },
          {
            heading: '2. Procedure Text',
            body: 'Structure: Goal (what to make/do), Materials/Ingredients (if needed), and Steps (using action verbs/imperatives such as Open, Mix, Click, Check).',
          },
        ],
        keyConcepts: [
          { term: 'Thesis', definition: 'The writer’s main opinion or stance presented in the opening paragraph.' },
          { term: 'Imperative Verb', definition: 'A base-form command verb used in instructions (e.g., Turn on, Save, Select).' },
        ],
        workedExample:
          'Example (Procedure Steps): "1. Prepare your notebook. 2. Read the summary carefully. 3. Highlight three key ideas. 4. Answer the reflection questions honestly."',
        reflectionQuestions: [
          'Why should arguments in an analytical exposition be supported with clear reasons?',
          'How do sequence words improve a procedure text?',
        ],
        practiceTask:
          'Write 3 short arguments in English explaining why reading 15 minutes a day benefits senior high school students.',
      },
    ],
  },

  'Seni Budaya': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Unsur Rupa, Prinsip Desain, dan Apresiasi Karya Nusantara',
        semester: 'Ganjil',
        estimatedMinutes: 30,
        learningObjectives: [
          'Mengidentifikasi unsur dasar seni rupa (titik, garis, bidang, warna, tekstur, gelap-terang).',
          'Menjelaskan prinsip komposisi (keseimbangan, irama, kesatuan, penekanan).',
          'Menulis apresiasi sederhana terhadap karya seni tradisional maupun modern.',
        ],
        summary:
          'Memahami unsur dan prinsip seni rupa melatih kepekaan estetis agar siswa tidak hanya mampu berkarya kreatif, tetapi juga mengapresiasi kekayaan seni budaya Nusantara seperti tapis Lampung.',
        sections: [
          {
            heading: '1. Unsur-Unsur Dasar Seni Rupa',
            body: 'Setiap karya dua maupun tiga dimensi dibangun dari titik, garis, bidang, bentuk, warna (primer, sekunder, tersier), tekstur, ruang, dan gelap-terang (value).',
          },
          {
            heading: '2. Prinsip Desain & Komposisi',
            body: 'Keseimbangan simetris maupun asimetris menjaga stabilitas visual; penekanan (emphasis) memusatkan perhatian penonton; sedangkan irama dan kesatuan membuat karya terasa harmonis.',
          },
        ],
        keyConcepts: [
          { term: 'Apresiasi Seni', definition: 'Proses mengamati, memahami, menilai, dan menghargai makna sebuah karya seni.' },
          { term: 'Komposisi', definition: 'Penataan unsur visual agar menghasilkan kesatuan yang indah dan bermakna.' },
        ],
        workedExample:
          'Contoh apresiasi: Kain Tapis Lampung memadukan garis geometris dan benang emas sebagai pusat perhatian (emphasis) di atas warna dasar gelap yang menciptakan kontras elegan.',
        reflectionQuestions: [
          'Mengapa warna kontras sering digunakan untuk menciptakan titik fokus dalam poster?',
          'Apa keunikan motif seni daerah di sekitar tempat tinggal Anda?',
        ],
        practiceTask:
          'Amati satu benda kerajinan atau poster di sekitar Anda, lalu uraikan warna dominan, bentuk utama, dan kesan yang ditimbulkan.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Seni Musik, Tari, dan Perencanaan Pertunjukan Kreatif',
        semester: 'Genap',
        estimatedMinutes: 30,
        learningObjectives: [
          'Memahami elemen dasar musik (melodi, ritme, harmoni, tempo, dinamika).',
          'Mengidentifikasi unsur utama seni tari (wiraga, wirama, wirasa).',
          'Merancang alur sederhana pementasan seni kolaboratif di sekolah.',
        ],
        summary:
          'Seni pertunjukan menyatukan olah tubuh, suara, emosi, dan kerja sama tim. Melalui pementasan kelas, siswa belajar percaya diri sekaligus melestarikan budaya daerah.',
        sections: [
          {
            heading: '1. Unsur Seni Musik',
            body: 'Tempo menentukan cepat-lambatnya lagu, dinamika mengatur lembut-kerasnya suara, sedangkan harmoni memadukan beberapa nada agar terdengar serasi.',
          },
          {
            heading: '2. Wiraga, Wirama, dan Wirasa dalam Tari',
            body: 'Wiraga berkaitan dengan penguasaan gerak tubuh, wirama dengan ketepatan ketukan musik, dan wirasa dengan penjiwaan ekspresi selama menari.',
          },
        ],
        keyConcepts: [
          { term: 'Dinamika', definition: 'Tingkat keras atau lembutnya volume bunyi dalam penyajian musik.' },
          { term: 'Wirasa', definition: 'Kemampuan penari mengekspresikan perasaan dan makna cerita melalui gerak dan mimik.' },
        ],
        workedExample:
          'Contoh: Saat menampilkan tari kreasi daerah di pentas sekolah, penari memadukan gerak tegas (wiraga), ketukan gendang stabil (wirama), dan senyum ramah (wirasa).',
        reflectionQuestions: [
          'Apa yang terjadi pada pertunjukan tari bila penari menguasai wiraga tetapi kurang dalam wirasa?',
          'Peran apa saja yang dibutuhkan dalam kepanitiaan pentas seni kelas?',
        ],
        practiceTask:
          'Susun konsep singkat pentas seni kelompok (tema, jenis seni, durasi, dan kebutuhan perlengkapan sederhana).',
      },
    ],
  },

  'Bahasa Lampung': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Dialek Api–Nyo, Undak-Usuk Bahasa, dan Falsafah Piil Pesenggiri',
        semester: 'Ganjil',
        estimatedMinutes: 35,
        learningObjectives: [
          'Mengenal perbedaan umum dialek Api (Pesisir) dan dialek Nyo (Pepadun) di Provinsi Lampung.',
          'Memahami lima unsur falsafah hidup masyarakat Lampung: Piil Pesenggiri.',
          'Menggunakan sapaan santun Bahasa Lampung dalam percakapan sehari-hari.',
        ],
        summary:
          'Sebagai pelajar di Way Kanan, Provinsi Lampung, melestarikan Bahasa Lampung dan falsafah Piil Pesenggiri adalah kebanggaan budaya sekaligus pedoman sopan santun bermasyarakat.',
        sections: [
          {
            heading: '1. Ragam Dialek Api dan Nyo',
            body: 'Bahasa Lampung memiliki dua dialek besar yang saling melengkapi: Dialek A (Api) dan Dialek O (Nyo). Di Kabupaten Way Kanan sendiri dikenal kekhasan dialek lokal masyarakat Lampung yang tetap menjunjung tinggi kesantunan tutur.',
          },
          {
            heading: '2. Falsafah Piil Pesenggiri',
            body: 'Piil Pesenggiri mengandung nilai luhur: (1) Juluk Adek (gelar dan kepribadian terpuji); (2) Nemui Nyimah (ramah dan terbuka menerima tamu); (3) Nengah Nyappur (bergaul dan bermusyawarah); serta (4) Sakai Sambayan (tolong-menolong dan gotong royong).',
          },
        ],
        keyConcepts: [
          { term: 'Sakai Sambayan', definition: 'Semangat gotong royong dan tolong-menolong dalam kehidupan masyarakat Lampung.' },
          { term: 'Nemui Nyimah', definition: 'Sikap ramah, sopan, dan murah hati dalam menyambut tamu atau sesama.' },
          { term: 'Nengah Nyappur', definition: 'Aktif bersosialisasi, menghargai perbedaan, dan gemar bermusyawarah.' },
        ],
        workedExample:
          'Contoh penerapan di sekolah: Membersihkan ruang kelas bersama-sama mencerminkan Sakai Sambayan, sedangkan berdiskusi sopan menentukan ketua kelas mencerminkan Nengah Nyappur.',
        reflectionQuestions: [
          'Sebutkan dua contoh perilaku di SMAN 2 Buay Bahuga yang mencerminkan Nemui Nyimah!',
          'Mengapa generasi muda penting tetap mengenal dan memakai Bahasa Lampung?',
        ],
        practiceTask:
          'Tuliskan dialog perkenalan singkat (4 baris) dalam Bahasa Lampung beserta terjemahannya dalam Bahasa Indonesia.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Aksara Had Lampung (Ka-Ga-Nga) dan Sastra Lisan Daerah',
        semester: 'Genap',
        estimatedMinutes: 35,
        learningObjectives: [
          'Mengenal karakter dasar induk huruf Aksara Lampung (Kaganga) berjumlah 20 huruf.',
          'Memahami fungsi anak huruf (tanda bunyi) di atas, bawah, dan belakang aksara.',
          'Mengapresiasi bentuk sastra lisan seperti Pepaccor, Adi-adi, dan Pantun Lampung.',
        ],
        summary:
          'Aksara Had Lampung merupakan warisan literasi Nusantara yang berharga. Mengenal huruf induk dan sastra lisan daerah menjaga identitas budaya Lampung tetap hidup di era digital.',
        sections: [
          {
            heading: '1. Induk Huruf dan Anak Huruf Aksara Lampung',
            body: 'Aksara Lampung terdiri atas 20 induk huruf (ka, ga, nga, pa, ba, ma, ta, da, na, ca, ja, nya, ya, a, la, ra, sa, wa, ha, gha). Setiap induk huruf berbunyi vokal /a/ dan dapat diubah bunyinya menggunakan anak huruf (bitan/tanda vokal dan konsonan akhir).',
          },
          {
            heading: '2. Sastra Lisan dan Pesan Moral',
            body: 'Pepaccor, Adi-adi, dan Pantun daerah biasa dibawakan pada acara adat atau penyambutan tamu. Di dalamnya tersimpan nasihat tentang kerja keras, hormat kepada orang tua, dan kerukunan warga.',
          },
        ],
        keyConcepts: [
          { term: 'Induk Huruf', definition: '20 aksara dasar Lampung yang secara bawaan berakhiran bunyi vokal /a/.' },
          { term: 'Anak Huruf', definition: 'Tanda tambahan pada aksara Lampung untuk mengubah vokal atau memberi bunyi mati.' },
        ],
        workedExample:
          'Contoh: Menambahkan tanda bunyi i (ulan) di atas huruf ka mengubah bunyinya menjadi ki; menambahkan tanda u (bitan) di bawah huruf ma mengubahnya menjadi mu.',
        reflectionQuestions: [
          'Mengapa penempatan anak huruf harus cermat saat menulis Aksara Lampung?',
          'Pesan moral apa yang paling sering muncul dalam sastra lisan masyarakat Lampung?',
        ],
        practiceTask:
          'Tuliskan kembali urutan 10 induk huruf pertama Aksara Lampung di buku catatan Anda dan tuliskan 2 bait pantun bertema persahabatan.',
      },
    ],
  },

  'Pendidikan Jasmani, Olahraga, dan Kesehatan': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Kebugaran Jasmani, Pemanasan Aman, dan Permainan Bola Besar',
        semester: 'Ganjil',
        estimatedMinutes: 30,
        learningObjectives: [
          'Menjelaskan komponen kebugaran jasmani terkait kesehatan (daya tahan, kekuatan, kelenturan).',
          'Memahami pentingnya pemanasan dinamis dan pendinginan untuk mencegah cedera.',
          'Menerapkan nilai sportivitas dalam permainan beregu (sepak bola, voli, basket).',
        ],
        summary:
          'Tubuh yang bugar meningkatkan daya konsentrasi belajar. Latihan fisik teratur yang diawali pemanasan tepat serta diiringi sportivitas membentuk karakter sehat dan tangguh.',
        sections: [
          {
            heading: '1. Komponen Kebugaran Jasmani',
            body: 'Kebugaran meliputi daya tahan jantung-paru (mis. lari jogging), kekuatan otot (push-up/sit-up), kelenturan (peregangan), kecepatan, serta koordinasi gerak.',
          },
          {
            heading: '2. Pemanasan & Pendinginan Anti-Cedera',
            body: 'Pemanasan selama 8–10 menit meningkatkan suhu otot dan aliran darah sehingga mengurangi risiko kram atau terkilir. Pendinginan membantu denyut jantung kembali normal secara bertahap.',
          },
        ],
        keyConcepts: [
          { term: 'Daya Tahan Kardiorespirasi', definition: 'Kemampuan jantung dan paru-paru memasok oksigen saat aktivitas fisik berlangsung lama.' },
          { term: 'Sportivitas', definition: 'Sikap jujur, menaati aturan, menghormati lawan, dan menerima hasil pertandingan dengan lapang dada.' },
        ],
        workedExample:
          'Contoh: Sebelum bermain bola voli, siswa melakukan jogging ringan 3 menit, peregangan bahu serta pergelangan kaki, dan latihan passing berpasangan.',
        reflectionQuestions: [
          'Mengapa peregangan tidak boleh langsung dipaksakan sebelum tubuh hangat?',
          'Bagaimana cara menjaga kerja sama tim saat tertinggal skor dalam pertandingan?',
        ],
        practiceTask:
          'Catat denyut nadi Anda selama 1 menit saat istirahat, lalu lakukan lari di tempat 1 menit dan bandingkan perubahannya.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Pola Hidup Sehat, Gizi Seimbang, dan Pencegahan NAPZA',
        semester: 'Genap',
        estimatedMinutes: 30,
        learningObjectives: [
          'Menerapkan prinsip Isi Piringku dalam menu makan harian pelajar.',
          'Memahami manfaat tidur cukup dan hidrasi air putih bagi fungsi otak.',
          'Menjelaskan bahaya rokok, alkohol, dan NAPZA bagi kesehatan dan masa depan.',
        ],
        summary:
          'Kesehatan bukan hanya bebas dari penyakit, melainkan kondisi bugar fisik, mental, dan sosial. Pilihan makanan bergizi, istirahat cukup, dan menjauhi zat berbahaya menjaga masa depan pelajar.',
        sections: [
          {
            heading: '1. Pedoman Gizi Seimbang',
            body: 'Isi piring sehat memadukan makanan pokok, lauk pauk berprotein, sayuran, dan buah-buahan dengan porsi seimbang, disertai cukup minum air putih dan membatasi gula/garam/lemak berlebih.',
          },
          {
            heading: '2. Melindungi Diri dari Bahaya NAPZA',
            body: 'Rokok dan zat adiktif merusak organ paru-paru, otak, serta menurunkan daya ingat. Mengisi waktu luang dengan olahraga, hobi positif, dan lingkungan pergaulan sehat menjadi benteng terbaik.',
          },
        ],
        keyConcepts: [
          { term: 'Gizi Seimbang', definition: 'Susunan pangan harian yang mengandung zat gizi lengkap dalam jumlah sesuai kebutuhan tubuh.' },
          { term: 'Hidrasi', definition: 'Pemenuhan cairan tubuh yang cukup (umumnya sekitar 8 gelas air per hari sesuai aktivitas).' },
        ],
        workedExample:
          'Contoh sarapan pelajar sehat: nasi atau roti secukupnya, telur/tempe, sayur hijau, dan segelas air putih agar fokus belajar pagi tetap terjaga.',
        reflectionQuestions: [
          'Apa dampak kurang tidur (begadang) terhadap konsentrasi di kelas keesokan harinya?',
          'Bagaimana cara tegas namun sopan menolak ajakan mencoba rokok dari teman?',
        ],
        practiceTask:
          'Evaluasi menu makan Anda hari ini: tuliskan apakah sudah mengandung karbohidrat, protein, sayur/buah, dan cukup air putih.',
      },
    ],
  },

  'Kimia': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Struktur Atom, Sistem Periodik Unsur, dan Kimia Hijau',
        semester: 'Ganjil',
        estimatedMinutes: 40,
        learningObjectives: [
          'Menentukan jumlah proton, neutron, dan elektron dari notasi suatu atom.',
          'Menjelaskan hubungan konfigurasi elektron dengan letak golongan dan periode unsur.',
          'Mengaitkan prinsip kimia hijau dengan pengelolaan limbah sehari-hari.',
        ],
        summary:
          'Segala benda di sekitar kita tersusun dari atom. Memahami struktur atom dan sifat unsur pada tabel periodik memudahkan kita memprediksi reaksi kimia sekaligus menjaga kelestarian lingkungan.',
        sections: [
          {
            heading: '1. Partikel Penyusun Atom',
            body: 'Atom terdiri atas inti bermuatan positif (proton + neutron) dan elektron bermuatan negatif yang bergerak mengelilingi inti. Nomor atom (Z) menyatakan jumlah proton (sama dengan elektron pada atom netral), sedangkan nomor massa (A) = proton + neutron.',
          },
          {
            heading: '2. Tabel Periodik Unsur',
            body: 'Unsur dalam satu golongan (kolom vertikal) memiliki jumlah elektron valensi sama sehingga sifat kimianya mirip. Unsur dalam satu periode (baris mendatar) memiliki jumlah kulit elektron yang sama.',
          },
          {
            heading: '3. Prinsip Kimia Hijau',
            body: 'Kimia hijau mendorong pencegahan limbah sejak awal, penggunaan bahan ramah lingkungan, serta penghematan energi dalam proses produksi.',
          },
        ],
        keyConcepts: [
          { term: 'Nomor Atom (Z)', definition: 'Jumlah proton di dalam inti atom yang menjadi identitas suatu unsur.' },
          { term: 'Elektron Valensi', definition: 'Elektron pada kulit terluar yang menentukan sifat kimia dan ikatan unsur.' },
          { term: 'Isotop', definition: 'Atom-atom unsur sama (nomor atom sama) tetapi memiliki nomor massa/jumlah neutron berbeda.' },
        ],
        workedExample:
          'Contoh: Atom Natrium (Na) memiliki Z = 11 dan A = 23. Maka proton = 11, elektron = 11, dan neutron = 23 − 11 = 12. Konfigurasi kulit: 2, 8, 1 → Golongan IA, Periode 3.',
        reflectionQuestions: [
          'Mengapa atom netral selalu memiliki jumlah proton dan elektron yang sama?',
          'Sebutkan satu contoh penerapan prinsip kimia hijau di rumah Anda!',
        ],
        practiceTask:
          'Tentukan jumlah proton, elektron, neutron, serta golongan dan periode dari atom Magnesium (Z = 12, A = 24) dan Oksigen (Z = 8, A = 16).',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Ikatan Kimia, Hukum Dasar, dan Stoikiometri Sederhana',
        semester: 'Genap',
        estimatedMinutes: 40,
        learningObjectives: [
          'Membedakan ikatan ion dan ikatan kovalen berdasarkan cara atom mencapai kestabilan.',
          'Menerapkan Hukum Kekekalan Massa (Lavoisier) dalam penyetaraan reaksi.',
          'Menghitung jumlah mol sederhana dari massa zat dan massa molar (Mr/Ar).',
        ],
        summary:
          'Atom saling berikatan untuk mencapai kestabilan seperti gas mulia. Hukum dasar kimia dan konsep mol membantu kita menghitung takaran zat secara akurat dalam reaksi kimia.',
        sections: [
          {
            heading: '1. Ikatan Ion vs Ikatan Kovalen',
            body: 'Ikatan ion terbentuk melalui serah terima elektron antara logam dan nonlogam (contoh: NaCl). Ikatan kovalen terbentuk melalui pemakaian bersama pasangan elektron antar sesama nonlogam (contoh: H2O, CO2).',
          },
          {
            heading: '2. Hukum Kekekalan Massa & Konsep Mol',
            body: 'Dalam ruang tertutup, massa zat sebelum dan sesudah reaksi adalah sama (Lavoisier). Untuk menghitung jumlah partikel atau massa reaksi digunakan satuan mol: n = massa (gram) / Mr.',
          },
        ],
        keyConcepts: [
          { term: 'Kaidah Oktet', definition: 'Kecenderungan atom memiliki 8 elektron pada kulit terluar agar stabil.' },
          { term: 'Mol', definition: 'Satuan jumlah zat dalam kimia yang setara dengan 6,02 × 10^23 partikel.' },
        ],
        workedExample:
          'Contoh: Berapa mol 36 gram air (H2O) bila Mr H2O = 18 g/mol? Penyelesaian: n = 36 / 18 = 2 mol.',
        reflectionQuestions: [
          'Mengapa garam dapur (NaCl) tergolong ikatan ion sedangkan air (H2O) ikatan kovalen?',
          'Apa tujuan menyetarakan koefisien pada persamaan reaksi kimia?',
        ],
        practiceTask:
          'Hitung berapa mol 88 gram gas CO2 (Ar C = 12, O = 16) dan klasifikasikan jenis ikatan pada senyawa CO2!',
      },
    ],
  },

  'Biologi': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Keanekaragaman Hayati, Virus, dan Struktur Sel',
        semester: 'Ganjil',
        estimatedMinutes: 40,
        learningObjectives: [
          'Membedakan tingkat keanekaragaman hayati gen, jenis, dan ekosistem.',
          'Menjelaskan ciri umum virus serta upaya pencegahan penyakit menular.',
          'Membandingkan struktur dasar sel prokariotik dan sel eukariotik.',
        ],
        summary:
          'Indonesia merupakan negara megabiodiversitas dengan kekayaan hayati luar biasa. Memahami sel sebagai unit terkecil kehidupan membantu kita mengenali cara kerja organisme dan menjaga kesehatan.',
        sections: [
          {
            heading: '1. Tiga Tingkat Keanekaragaman Hayati',
            body: 'Keanekaragaman gen terjadi dalam satu spesies (mis. variasi warna mawar atau varietas padi). Keanekaragaman jenis membedakan antar spesies (kucing, harimau, singa). Keanekaragaman ekosistem terlihat dari perbedaan lingkungan (hutan hujan, sawah, sungai).',
          },
          {
            heading: '2. Virus dan Pencegahan Penyakit',
            body: 'Virus hanya dapat bereplikasi di dalam sel inang hidup. Cuci tangan, etika batuk, gizi seimbang, serta vaksinasi membantu melindungi tubuh dari infeksi virus.',
          },
          {
            heading: '3. Sel Prokariotik vs Eukariotik',
            body: 'Sel prokariotik (bakteri) tidak memiliki membran inti, sedangkan sel eukariotik (tumbuhan, hewan, jamur) memiliki nukleus bermembran dan organel lengkap seperti mitokondria dan ribosom.',
          },
        ],
        keyConcepts: [
          { term: 'Mitokondria', definition: 'Organel sel tempat berlangsungnya respirasi seluler untuk menghasilkan energi (ATP).' },
          { term: 'Kloroplas', definition: 'Organel khusus sel tumbuhan yang mengandung klorofil untuk fotosintesis.' },
        ],
        workedExample:
          'Contoh perbedaan sel hewan dan tumbuhan: Sel tumbuhan memiliki dinding sel kaku, kloroplas, dan vakuola besar; sel hewan tidak memiliki dinding sel maupun kloroplas.',
        reflectionQuestions: [
          'Mengapa virus tidak dapat disebut sebagai sel utuh?',
          'Apa contoh keanekaragaman hayati tingkat gen yang mudah ditemukan di kebun sekitar sekolah?',
        ],
        practiceTask:
          'Buat tabel perbandingan 3 perbedaan utama antara sel hewan dan sel tumbuhan beserta fungsi organelnya.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Ekosistem, Jaring-Jaring Makanan, dan Perubahan Lingkungan',
        semester: 'Genap',
        estimatedMinutes: 40,
        learningObjectives: [
          'Mengidentifikasi komponen biotik dan abiotik dalam ekosistem.',
          'Menjelaskan aliran energi dari produsen hingga dekomposer.',
          'Menganalisis dampak pencemaran serta solusi pelestarian lingkungan.',
        ],
        summary:
          'Setiap makhluk hidup saling bergantung dalam keseimbangan ekosistem. Gangguan pada satu rantai makanan atau pencemaran air/udara dapat memengaruhi seluruh kehidupan di sekitarnya.',
        sections: [
          {
            heading: '1. Aliran Energi dan Piramida Ekologi',
            body: 'Tumbuhan hijau (produsen) mengubah energi matahari menjadi makanan melalui fotosintesis. Energi mengalir ke konsumen primer, sekunder, puncak, lalu diuraikan kembali menjadi hara oleh dekomposer (bakteri dan jamur).',
          },
          {
            heading: '2. Menjaga Keseimbangan Ekosistem',
            body: 'Pengurangan sampah plastik, pengelolaan limbah rumah tangga, reboisasi, dan hemat energi membantu menahan laju pencemaran serta pemanasan global.',
          },
        ],
        keyConcepts: [
          { term: 'Produsen', definition: 'Organisme autotrof (seperti tumbuhan hijau) yang menghasilkan makanan sendiri.' },
          { term: 'Dekomposer', definition: 'Pengurai sisa organisme mati menjadi zat anorganik yang menyuburkan tanah.' },
        ],
        workedExample:
          'Contoh rantai makanan sawah: Padi (produsen) → Belalang (konsumen I) → Katak (konsumen II) → Ular (konsumen III) → Elang (konsumen puncak).',
        reflectionQuestions: [
          'Apa yang terjadi pada populasi padi jika populasi ular dan elang menurun drastis?',
          'Sebutkan dua tindakan nyata siswa untuk mengurangi pencemaran di lingkungan Way Kanan!',
        ],
        practiceTask:
          'Gambarkan secara tertulis 1 rantai makanan yang terjadi di lingkungan sekitar rumah Anda lengkap dengan peran tiap organismenya.',
      },
    ],
  },

  'Fisika': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Pengukuran, Angka Penting, dan Gerak Lurus (GLB & GLBB)',
        semester: 'Ganjil',
        estimatedMinutes: 40,
        learningObjectives: [
          'Membaca hasil pengukuran dasar dan menuliskannya sesuai satuan SI.',
          'Membedakan Gerak Lurus Beraturan (GLB) dan Gerak Lurus Berubah Beraturan (GLBB).',
          'Menghitung kecepatan, percepatan, dan jarak tempuh menggunakan persamaan kinematika.',
        ],
        summary:
          'Fisika menjelaskan fenomena gerak dan energi secara kuantitatif. Pengukuran teliti dan pemahaman grafik gerak menjadi kunci untuk menganalisis perjalanan benda di sekitar kita.',
        sections: [
          {
            heading: '1. Besaran Pokok dan Satuan SI',
            body: 'Pengukuran ilmiah menggunakan Satuan Internasional (SI) seperti meter (panjang), kilogram (massa), dan sekon (waktu) agar hasil eksperimen konsisten dan dapat dibandingkan di seluruh dunia.',
          },
          {
            heading: '2. GLB vs GLBB',
            body: 'Pada GLB, kecepatan konstan (a = 0) sehingga berlaku s = v · t. Pada GLBB, percepatan konstan sehingga berlaku v = v0 + a·t dan s = v0·t + ½·a·t².',
          },
        ],
        keyConcepts: [
          { term: 'Kecepatan', definition: 'Perpindahan yang ditempuh benda tiap satuan waktu (besaran vektor, m/s).' },
          { term: 'Percepatan (a)', definition: 'Perubahan kecepatan benda tiap satuan waktu (m/s²).' },
        ],
        workedExample:
          'Contoh: Sebuah sepeda motor mula-mula diam (v0 = 0), lalu dipercepat tetap 2 m/s² selama 5 sekon. Berapa kecepatannya? v = 0 + (2)(5) = 10 m/s.',
        reflectionQuestions: [
          'Mengapa kecepatan berbeda dari kelajuan saat membahas arah gerak?',
          'Pada grafik v–t, informasi apakah yang ditunjukkan oleh luas daerah di bawah kurva?',
        ],
        practiceTask:
          'Sebuah mobil melaju dengan kecepatan tetap 20 m/s selama 15 sekon. Hitung jarak total yang ditempuh mobil tersebut!',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Hukum Newton tentang Gerak, Usaha, dan Energi',
        semester: 'Genap',
        estimatedMinutes: 40,
        learningObjectives: [
          'Menjelaskan Hukum I, II, dan III Newton beserta contoh sehari-hari.',
          'Menghitung usaha (W), energi kinetik (Ek), dan energi potensial (Ep).',
          'Menerapkan Hukum Kekekalan Energi Mekanik pada sistem sederhana.',
        ],
        summary:
          'Gaya adalah penyebab perubahan gerak, sedangkan energi tidak dapat diciptakan atau dimusnahkan — hanya berubah bentuk. Prinsip ini mendasari teknologi kendaraan hingga pembangkit listrik.',
        sections: [
          {
            heading: '1. Tiga Hukum Newton',
            body: 'Hukum I (Kelembaman): benda mempertahankan keadaan gerak bila ΣF = 0. Hukum II: percepatan sebanding dengan gaya total dan berbanding terbalik dengan massa (ΣF = m · a). Hukum III: setiap aksi menimbulkan reaksi sama besar dan berlawanan arah.',
          },
          {
            heading: '2. Usaha dan Kekekalan Energi',
            body: 'Usaha W = F · s (joule). Energi potensial Ep = m · g · h dan energi kinetik Ek = ½ · m · v². Pada sistem tanpa gesekan, energi mekanik total (Em = Ep + Ek) bernilai tetap.',
          },
        ],
        keyConcepts: [
          { term: 'Inersia (Kelembaman)', definition: 'Kecenderungan benda mempertahankan keadaan diam atau bergerak lurus beraturan.' },
          { term: 'Energi Mekanik', definition: 'Jumlah energi potensial dan energi kinetik yang dimiliki suatu benda.' },
        ],
        workedExample:
          'Contoh: Benda bermassa 2 kg didorong dengan gaya total 10 N di lantai licin. Percepatannya adalah a = F / m = 10 / 2 = 5 m/s².',
        reflectionQuestions: [
          'Mengapa penumpang terdorong ke depan saat bus direm mendadak?',
          'Pada benda jatuh bebas, bagaimana perubahan nilai Ep dan Ek saat mendekati tanah?',
        ],
        practiceTask:
          'Hitung energi potensial sebuah buku bermassa 0,5 kg yang berada di atas rak setinggi 2 meter (gunakan g = 10 m/s²).',
      },
    ],
  },

  'Ekonomi': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Kelangkaan, Biaya Peluang, dan Sistem Ekonomi',
        semester: 'Ganjil',
        estimatedMinutes: 35,
        learningObjectives: [
          'Memahami hubungan kelangkaan dengan kebutuhan manusia yang tidak terbatas.',
          'Menghitung biaya peluang (opportunity cost) dari suatu pilihan ekonomi.',
          'Membedakan sistem ekonomi tradisional, komando, pasar, dan campuran.',
        ],
        summary:
          'Ilmu ekonomi mengajarkan cara mengambil keputusan bijak di tengah keterbatasan sumber daya. Konsep skala prioritas dan biaya peluang sangat berguna bagi pelajar dalam mengatur uang saku dan waktu.',
        sections: [
          {
            heading: '1. Kelangkaan dan Skala Prioritas',
            body: 'Kelangkaan terjadi karena alat pemuas kebutuhan terbatas sementara keinginan manusia terus bertambah. Skala prioritas membantu kita mendahulukan kebutuhan primer daripada keinginan sesaat.',
          },
          {
            heading: '2. Biaya Peluang (Opportunity Cost)',
            body: 'Biaya peluang adalah nilai alternatif terbaik yang dikorbankan ketika seseorang memilih suatu opsi. Semakin bijak perhitungan kita, semakin optimal manfaat yang diperoleh.',
          },
        ],
        keyConcepts: [
          { term: 'Kelangkaan', definition: 'Kondisi ketika sumber daya yang tersedia tidak cukup untuk memenuhi seluruh kebutuhan manusia.' },
          { term: 'Biaya Peluang', definition: 'Nilai dari pilihan terbaik kedua yang harus dilepaskan saat mengambil keputusan.' },
        ],
        workedExample:
          'Contoh: Ani bisa memilih bekerja paruh waktu (upah Rp50.000/hari) atau mengikuti kursus gratis. Bila ia memilih kursus, maka biaya peluang yang dikorbankannya adalah Rp50.000.',
        reflectionQuestions: [
          'Mengapa pelajar perlu menyusun skala prioritas dalam mengelola uang jajan mingguan?',
          'Apa keunggulan sistem ekonomi campuran dibandingkan sistem pasar bebas murni?',
        ],
        practiceTask:
          'Buat daftar 5 pengeluaran mingguan Anda lalu urutkan dari prioritas tertinggi (kebutuhan pokok) hingga terendah.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Permintaan, Penawaran, Harga Keseimbangan, dan Literasi Keuangan',
        semester: 'Genap',
        estimatedMinutes: 35,
        learningObjectives: [
          'Menjelaskan hukum permintaan dan hukum penawaran di pasar.',
          'Memahami terbentuknya harga keseimbangan (equilibrium).',
          'Menerapkan kebiasaan menabung, mencatat arus kas, dan mewaspadai pinjaman ilegal.',
        ],
        summary:
          'Harga barang di pasar terbentuk dari interaksi keinginan pembeli (permintaan) dan kesediaan penjual (penawaran). Sementara itu, literasi keuangan menjaga masa depan finansial agar tetap sehat.',
        sections: [
          {
            heading: '1. Hukum Permintaan dan Penawaran',
            body: 'Jika faktor lain tetap (ceteris paribus), kenaikan harga menurunkan jumlah barang yang diminta, tetapi mendorong penjual menambah jumlah barang yang ditawarkan.',
          },
          {
            heading: '2. Harga Keseimbangan & Literasi Keuangan',
            body: 'Titik keseimbangan tercapai ketika jumlah barang yang diminta sama dengan jumlah yang ditawarkan. Secara pribadi, membiasakan menabung minimal 10–20% uang saku dan mencatat pengeluaran membantu menghindari utang konsumtif.',
          },
        ],
        keyConcepts: [
          { term: 'Ceteris Paribus', definition: 'Asumsi bahwa faktor-faktor lain selain harga dianggap tetap atau tidak berubah.' },
          { term: 'Equilibrium', definition: 'Kondisi harga dan jumlah barang saat permintaan tepat sama dengan penawaran.' },
        ],
        workedExample:
          'Contoh: Saat panen raya cabai di Lampung, pasokan meningkat tajam sehingga kurva penawaran bergeser ke kanan dan harga cabai cenderung turun.',
        reflectionQuestions: [
          'Apa yang terjadi pada harga bila permintaan tinggi tetapi pasokan barang sedang langka?',
          'Mengapa kita perlu mewaspadai tawaran investasi "untung cepat tanpa risiko"?',
        ],
        practiceTask:
          'Catat simulasi rencana pengelolaan uang saku 1 bulan dengan pembagian: Kebutuhan, Tabungan, dan Sosial/Berbagi.',
      },
    ],
  },

  'Geografi': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Konsep Esensial Geografi, Peta, dan Penginderaan Jauh',
        semester: 'Ganjil',
        estimatedMinutes: 35,
        learningObjectives: [
          'Memahami objek studi geografi dan pendekatan keruangan, kelingkungan, serta kewilayahan.',
          'Membaca komponen peta dasar (skala, legenda, orientasi, simbol).',
          'Menghitung jarak sebenarnya di lapangan dari skala peta.',
        ],
        summary:
          'Geografi mempelajari hubungan timbal balik manusia dan ruang di permukaan bumi. Keterampilan membaca peta dan citra satelit membantu perencanaan wilayah, pertanian, hingga mitigasi bencana.',
        sections: [
          {
            heading: '1. Tiga Pendekatan Geografi',
            body: 'Pendekatan keruangan menelaah sebaran lokasi; pendekatan kelingkungan (ekologi) mengkaji interaksi manusia dengan alam; dan pendekatan kompleks wilayah menganalisis perbedaan serta keterkaitan antar daerah.',
          },
          {
            heading: '2. Skala Peta dan Komponen Kartografi',
            body: 'Skala 1 : 100.000 berarti setiap 1 cm di peta mewakili 100.000 cm (1 km) jarak sebenarnya di permukaan bumi. Peta yang baik selalu memuat judul, arah mata angin, legenda, sumber, dan tahun pembuatan.',
          },
        ],
        keyConcepts: [
          { term: 'Skala Peta', definition: 'Perbandingan jarak pada peta dengan jarak sebenarnya di permukaan bumi.' },
          { term: 'SIG', definition: 'Sistem Informasi Geografis untuk mengolah, menganalisis, dan menampilkan data keruangan.' },
        ],
        workedExample:
          'Contoh: Jarak dua kecamatan pada peta berskala 1 : 50.000 adalah 4 cm. Jarak sebenarnya = 4 × 50.000 cm = 200.000 cm = 2 km.',
        reflectionQuestions: [
          'Mengapa informasi banjir dapat dikaji dengan pendekatan kelingkungan?',
          'Apa manfaat citra satelit bagi sektor pertanian di Kabupaten Way Kanan?',
        ],
        practiceTask:
          'Jika jarak sekolah ke balai kampung pada peta berskala 1 : 25.000 adalah 6 cm, hitung jarak sebenarnya dalam kilometer!',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Dinamika Litosfer, Atmosfer, Hidrosfer, dan Mitigasi Bencana',
        semester: 'Genap',
        estimatedMinutes: 35,
        learningObjectives: [
          'Menjelaskan proses siklus hidrologi serta manfaatnya bagi kehidupan.',
          'Mengidentifikasi potensi bencana alam dan langkah kesiapsiagaan siswa.',
          'Memahami perbedaan cuaca dan iklim.',
        ],
        summary:
          'Indonesia berada di wilayah beriklim tropis dan pertemuan lempeng tektonik aktif. Pengetahuan geosfer dan mitigasi bencana meningkatkan keselamatan diri, sekolah, dan masyarakat.',
        sections: [
          {
            heading: '1. Siklus Hidrologi',
            body: 'Air di bumi terus bersirkulasi melalui evaporasi (penguapan), kondensasi (pembentukan awan), presipitasi (hujan), dan infiltrasi (peresapan ke dalam tanah).',
          },
          {
            heading: '2. Mitigasi Bencana Gempa dan Banjir',
            body: 'Saat gempa di dalam ruang kelas: berlindung di bawah meja kuat, lindungi kepala, menjauh dari kaca, lalu keluar tertib menuju titik kumpul setelah guncangan reda. Untuk mencegah banjir, jaga drainase dan daerah resapan air.',
          },
        ],
        keyConcepts: [
          { term: 'Infiltrasi', definition: 'Proses meresapnya air hujan ke dalam pori-pori tanah menjadi cadangan air tanah.' },
          { term: 'Mitigasi', definition: 'Serangkaian upaya mengurangi risiko dan dampak kerugian akibat bencana.' },
        ],
        workedExample:
          'Contoh mitigasi di sekolah: Mengetahui jalur evakuasi, menjaga selokan bebas sampah, serta melakukan simulasi evakuasi bersama guru.',
        reflectionQuestions: [
          'Mengapa hilangnya pohon di perbukitan memperbesar risiko banjir dan longsor?',
          'Apa perbedaan utama antara cuaca dan iklim?',
        ],
        practiceTask:
          'Tuliskan 3 langkah utama yang harus dilakukan siswa sebelum, saat, dan sesudah terjadi gempa bumi di sekolah.',
      },
    ],
  },
};
