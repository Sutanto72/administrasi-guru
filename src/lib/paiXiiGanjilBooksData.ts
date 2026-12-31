import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 5 Buku Bacaan Siswa Bergambar Resmi — Pendidikan Agama Islam Kelas XII Semester Ganjil
 * Mata Pelajaran: Pendidikan Agama Islam (PAI dan Budi Pekerti)
 * Kelas XII · Fase F · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Sabar dalam Menghadapi Musibah dan Ujian
 * - Bab 2: Indahnya Kehidupan Bermakna
 * - Bab 3: Munafik dan Keras Hati Tak Akan Pernah Maju
 * - Bab 4: Kewarisan dan Kearifan dalam Islam
 * - Bab 5: Perkembangan Peradaban Islam di Dunia
 */
export const PAI_KELAS_XII_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Sabar dalam Menghadapi Musibah dan Ujian
  // =========================================================================
  {
    id: 'ba-pai-xii-ganjil-bab1',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · PAI Kelas XII (Ganjil)',
    title: 'Sabar dalam Menghadapi Musibah dan Ujian',
    bookField: 'Bab 1',
    bookGrade: 'XII',
    bookTheme: "Bab 1 · Ketangguhan Mental, Sabar & Istirja'",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Tadabbur Q.S. Al-Baqarah/2: 155–156 dan Q.S. Ibrahim/14: 9, hakikat serta tiga pembagian sabar, hingga hubungan sabar, ikhtiar, husnuzan, dan tawakal.",
    coverKey: 'pai_xii_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XII',
    learningObjectives: [
      "Membaca, memahami hukum tajwid dasar, arti per kata, dan kandungan Q.S. Al-Baqarah/2: 155–156 serta Q.S. Ibrahim/14: 9.",
      "Menjelaskan hakikat sabar dan kalimat istirja' sebagai penenang jiwa saat ditimpa musibah.",
      "Mengidentifikasi tiga pembagian sabar: sabar dalam ketaatan, menjauhi kemaksiatan, dan menerima takdir serta musibah.",
      "Menghubungkan sikap sabar, ikhtiar sungguh-sungguh, husnuzan, dan tawakal untuk meningkatkan derajat keimanan.",
    ],
    summary:
      "Hidup tidak selamanya langit cerah; ada kalanya badai ujian datang menguji ketangguhan hati. Melalui tadabbur Q.S. Al-Baqarah/2: 155–156 dan Q.S. Ibrahim/14: 9, bab ini mengajakmu memaknai sabar bukan sebagai sikap pasrah lemah, melainkan kekuatan spiritual dan mental yang melahirkan ketenangan, harapan, serta kematangan iman.",
    sections: [
      {
        heading: "1. Tadabbur Q.S. Al-Baqarah/2: 155–156 & Q.S. Ibrahim/14: 9",
        body:
          "Dalam Q.S. Al-Baqarah/2: 155–156, Allah Swt. menegaskan bahwa setiap manusia pasti diuji dengan sedikit rasa takut (al-khauf), kelaparan (al-ju'), kekurangan harta (naqshun minal-amwal), kehilangan jiwa (al-anfus), dan kekurangan buah-buahan/hasil usaha (ats-tsamarat). Namun, Allah langsung menyampaikan kabar gembira bagi orang-orang yang sabar, yakni mereka yang saat tertimpa musibah mengucapkan kalimat istirja': \"Inna lillahi wa inna ilaihi raji'un\" (sesungguhnya kami milik Allah dan kepada-Nya kami kembali).\n\nSementara itu, Q.S. Ibrahim/14: 9 mengingatkan kita pada kisah keteguhan umat-umat terdahulu—kaum Nuh, 'Ad, dan Tsamud—serta para nabi yang menghadapi ujian penolakan dan kesulitan berat dengan hati yang teguh. Dari sisi tajwid, perhatikan bacaan mad thabi'i, ghunnah pada nun bertasydid (inna), idgham bighunnah, serta qalqalah agar bacaan tartil dan penuh perenungan.",
        highlights: [
          "5 Bentuk Ujian dalam Al-Baqarah/2: 155",
          "Kalimat Istirja': Inna lillahi wa inna ilaihi raji'un",
          "Q.S. Ibrahim/14: 9: Ibrah Keteguhan Umat Terdahulu",
        ],
        imageCaption: "Cahaya fajar yang menembus awan mendung melambangkan ketenangan jiwa dalam kesabaran",
      },
      {
        heading: "2. Hakikat Sabar & Sikap Rida",
        body:
          "Secara bahasa, sabar berasal dari kata shabara yang berarti menahan atau teguh. Secara istilah, sabar adalah menahan diri dari keluh kesah yang berlebihan, amarah yang meluap, dan keputusasaan, lalu mengembalikan seluruh urusan kepada Allah Swt. dengan hati yang rida dan ikhlas.\n\nSabar bukan berarti diam tanpa tindakan. Orang yang sabar tetap merasakan sedih sebagai manusia normal, tetapi tidak membiarkan kesedihan itu meruntuhkan akidah, merusak akhlak, atau menghentikan langkah baiknya.",
        highlights: [
          "Menahan Amarah, Keluh Kesah & Putus Asa",
          "Mengembalikan Urusan dengan Rida & Ikhlas",
          "Tetap Teguh Melangkah Meski Hati Teruji",
        ],
        imageCaption: "Kesabaran menjaga pikiran tetap jernih sehingga mampu mencari jalan keluar terbaik",
      },
      {
        heading: "3. Tiga Pembagian Utama Sabar",
        body:
          "Para ulama membagi sabar ke dalam tiga ranah yang saling melengkapi:\n• Sabar dalam Ketaatan (Shabr 'ala ath-Tha'ah): Konsisten menjalankan perintah Allah seperti salat lima waktu, berbakti kepada orang tua, jujur saat ujian sekolah, dan menuntut ilmu walau terasa lelah.\n• Sabar Menjauhi Kemaksiatan (Shabr 'an al-Ma'shiyah): Kuat menahan godaan hawa nafsu, pergaulan buruk, kecurangan, maupun perilaku menyimpang.\n• Sabar Menerima Takdir & Musibah (Shabr 'ala al-Mushibah): Lapang dada menghadapi kehilangan, sakit, kegagalan, atau musibah alam sambil tetap mencari hikmah di baliknya.",
        highlights: [
          "Sabar dalam Ketaatan (Istiqamah Ibadah)",
          "Sabar Menjauhi Maksiat (Kendali Diri)",
          "Sabar Menerima Musibah & Takdir",
        ],
        imageCaption: "Tiga pilar sabar membentuk karakter muslim yang tangguh di segala keadaan",
      },
      {
        heading: "4. Hubungan Sabar, Ikhtiar, Husnuzan & Tawakal",
        body:
          "Dalam Islam, ujian adalah sarana Allah untuk membersihkan jiwa dan menaikkan derajat keimanan seseorang. Karena itu, sabar selalu berjalan beriringan dengan tiga sikap mulia:\n• Ikhtiar: Berusaha secara maksimal dengan akal sehat dan langkah nyata (misalnya belajar ulang saat nilai turun atau berobat saat sakit).\n• Husnuzan: Berprasangka baik kepada Allah bahwa di balik kesulitan pasti tersimpan kemudahan dan pelajaran berharga.\n• Tawakal: Menyerahkan hasil akhir sepenuhnya kepada ketetapan Allah setelah ikhtiar terbaik dilakukan.",
        highlights: [
          "Ujian Sebagai Sarana Naik Derajat Iman",
          "Ikhtiar Nyata Sebelum Berserah Diri",
          "Husnuzan & Tawakal Menumbuhkan Optimisme",
        ],
        imageCaption: "Perpaduan sabar, ikhtiar, dan tawakal melahirkan ketenangan batin menghadapi masa depan",
      },
    ],
    artCards: [
      {
        badge: "Dalil",
        title: "Istirja' & Keteguhan",
        detail: "Q.S. Al-Baqarah/2: 155–156 dan Q.S. Ibrahim/14: 9 meneguhkan hati saat diuji.",
      },
      {
        badge: "3 Aspek",
        title: "Pilar Kesabaran",
        detail: "Sabar dalam ketaatan, menjauhi kemaksiatan, dan menghadapi takdir musibah.",
      },
      {
        badge: "Sinergi",
        title: "Ikhtiar & Tawakal",
        detail: "Berusaha sungguh-sungguh, berprasangka baik kepada Allah, lalu menyerahkan hasil.",
      },
    ],
    keyConcepts: [
      { term: "Sabar", definition: "Menahan diri dari keluh kesah, amarah, dan putus asa serta teguh menghadapi ujian dengan rida." },
      { term: "Istirja'", definition: "Ucapan 'Inna lillahi wa inna ilaihi raji'un' sebagai pengakuan bahwa segala sesuatu milik dan kembali kepada Allah." },
      { term: "Husnuzan", definition: "Berprasangka baik kepada Allah Swt. bahwa setiap ujian membawa hikmah dan kebaikan." },
      { term: "Tawakal", definition: "Menyerahkan hasil akhir usaha sepenuhnya kepada Allah setelah berikhtiar secara maksimal." },
      { term: "Ikhtiar", definition: "Usaha nyata dan sungguh-sungguh yang dilakukan manusia dengan cara yang halal dan bijaksana." },
      { term: "Rida", definition: "Sikap lapang dada dan menerima ketetapan Allah Swt. dengan hati tenang tanpa menggerutu." },
    ],
    workedExample:
      "Studi Kasus — Bangkit Setelah Gagal Seleksi Beasiswa:\n• Tahap 1 (Istirja' & Sabar): Menenangkan diri, tidak menyalahkan takdir atau orang lain.\n• Tahap 2 (Evaluasi & Ikhtiar): Memetakan materi yang masih lemah dan menyusun jadwal latihan baru.\n• Tahap 3 (Husnuzan & Tawakal): Meyakini Allah menyiapkan jalan terbaik pada waktu yang tepat sambil terus berkarya.",
    reflectionQuestions: [
      "Mengapa ucapan istirja' mampu menenangkan hati seseorang ketika menghadapi kehilangan atau musibah?",
      "Dari ketiga pembagian sabar, aspek mana yang paling menantang bagimu sebagai pelajar kelas XII saat ini?",
      "Bagaimana cara menyeimbangkan rasa sedih yang wajar dengan sikap husnuzan kepada Allah Swt.?",
    ],
    practiceTask:
      "Tuliskan jurnal refleksi satu halaman tentang satu pengalaman sulit yang pernah kamu hadapi. Ceritakan bagaimana sikap sabar, ikhtiar, dan dukungan keluarga membantumu bangkit, lalu kutip satu penggalan arti Q.S. Al-Baqarah/2: 155–156 yang paling menguatkanmu.",
  },

  // =========================================================================
  // BAB 2 — Indahnya Kehidupan Bermakna
  // =========================================================================
  {
    id: 'ba-pai-xii-ganjil-bab2',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · PAI Kelas XII (Ganjil)',
    title: 'Indahnya Kehidupan Bermakna',
    bookField: 'Bab 2',
    bookGrade: 'XII',
    bookTheme: "Bab 2 · Sinergi Iman, Islam & Ihsan",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Tadabbur Q.S. Ali 'Imran/3: 19, Q.S. Al-Anfal/8: 2–4, Q.S. Fatir/35: 32, dan Hadis Jibril tentang kesatuan iman, Islam, dan ihsan.",
    coverKey: 'pai_xii_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XII',
    learningObjectives: [
      "Menelaah kandungan Q.S. Ali 'Imran/3: 19, Q.S. Al-Anfal/8: 2–4, Q.S. Fatir/35: 32, serta Hadis Jibril tentang tiga pilar agama.",
      "Menjelaskan hakikat iman, Islam, dan ihsan secara utuh dan proporsional.",
      "Menganalisis hubungan sinergis antara keyakinan hati, ketaatan ibadah, dan akhlak mulia.",
      "Merancang pembiasaan hidup bermakna yang membawa manfaat bagi diri sendiri, keluarga, dan masyarakat.",
    ],
    summary:
      "Apa yang membuat hidup terasa benar-benar indah, tenang, dan bermakna? Islam menjawabnya lewat keselarasan tiga pilar utama: Iman sebagai fondasi keyakinan hati, Islam sebagai wujud ketundukan amal lahiriah, dan Ihsan sebagai puncak kualitas pengabdian. Ketika ketiganya menyatu, lahirlah pribadi muslim yang berintegritas dan menebar rahmat bagi sesama.",
    sections: [
      {
        heading: "1. Dalil Naqli Utama & Hadis Jibril",
        body:
          "Q.S. Ali 'Imran/3: 19 menegaskan bahwa agama yang diridai di sisi Allah adalah Islam—jalan ketundukan penuh yang membawa kedamaian. Selanjutnya, Q.S. Al-Anfal/8: 2–4 menggambarkan ciri orang beriman sejati: hatinya bergetar saat nama Allah disebut, imannya bertambah ketika ayat-ayat-Nya dibacakan, bertawakal, mendirikan salat, dan menginfakkan sebagian rezeki.\n\nAdapun Q.S. Fatir/35: 32 mengelompokkan penerima Al-Qur'an menjadi tiga: yang masih menzalimi diri sendiri, yang pertengahan, dan yang bersegera dalam kebaikan (sabiqun bil-khairat). Seluruh prinsip ini dirangkum secara memikat dalam Hadis Jibril riwayat Muslim, ketika Malaikat Jibril datang bertanya kepada Nabi Muhammad saw. tentang Iman, Islam, dan Ihsan.",
        highlights: [
          "Ali 'Imran/3: 19: Islam Jalan Ketundukan & Damai",
          "Al-Anfal/8: 2–4: Ciri Hati Orang Beriman Sejati",
          "Fatir/35: 32: Bersegera dalam Kebaikan",
        ],
        imageCaption: "Iman, Islam, dan Ihsan ibarat tiga lingkaran konsentris yang saling menguatkan",
      },
      {
        heading: "2. Hakikat Iman sebagai Fondasi Hati",
        body:
          "Iman adalah keyakinan kokoh dalam hati (tashdiq bil-qalb), diucapkan dengan lisan (iqrar bil-lisan), dan dibuktikan lewat amal perbuatan (amal bil-arkan). Fondasinya berpijak pada enam Rukun Iman: beriman kepada Allah, malaikat, kitab-kitab, rasul-rasul, hari akhir, serta qada dan qadar.\n\nTanpa fondasi iman yang kuat, ibadah mudah terasa hambar atau sekadar rutinitas tanpa arah. Iman pula yang menjaga manusia tetap lurus saat tidak ada orang lain yang melihat.",
        highlights: [
          "Tashdiq bil-Qalb · Iqrar bil-Lisan · Amal bil-Arkan",
          "Berlandaskan Enam Rukun Iman",
          "Menjaga Arah Hidup & Integritas Batin",
        ],
        imageCaption: "Akar iman yang kokoh menumbuhkan ibadah dan akhlak yang berbuah manfaat",
      },
      {
        heading: "3. Hakikat Islam & Ihsan dalam Keseharian",
        body:
          "Islam adalah ketundukan lahiriah kepada Allah Swt. melalui pelaksanaan lima Rukun Islam: syahadat, salat, zakat, puasa, dan haji bagi yang mampu. Ia mengatur hubungan harmonis dengan Allah (hablun minallah) sekaligus tanggung jawab sosial kepada sesama (hablun minannas).\n\nSementara itu, ihsan adalah puncak kualitas pengabdian: beribadah kepada Allah seolah-olah kita melihat-Nya, dan jika tidak mampu melihat-Nya, kita yakin sepenuhnya bahwa Allah senantiasa melihat kita (muraqabah). Kesadaran ini melahirkan ketulusan, kejujuran, kerja berkualitas, dan empati tulus.",
        highlights: [
          "Islam: Lima Rukun Ibadah Lahir & Sosial",
          "Ihsan: Merasa Senantiasa Diawasi Allah (Muraqabah)",
          "Menghasilkan Amal yang Tulus & Bermutu",
        ],
        imageCaption: "Kesadaran ihsan membuat setiap perbuatan kecil bernilai ibadah tinggi",
      },
      {
        heading: "4. Sinergi Ketiganya untuk Hidup Bermakna",
        body:
          "Iman, Islam, dan ihsan tidak dapat dipisahkan layaknya pohon yang sehat: iman adalah akar yang menghujam kuat, Islam adalah batang dan ranting yang tampak nyata dalam ibadah, dan ihsan adalah buah manis yang dinikmati sesama.\n\nPelajar yang menghayati sinergi ini tidak hanya rajin beribadah secara pribadi, tetapi juga ramah, anti-perundungan, jujur dalam berkarya, disiplin waktu, dan ringan tangan membantu lingkungan sekolah maupun masyarakat.",
        highlights: [
          "Akar (Iman) · Batang (Islam) · Buah (Ihsan)",
          "Ibadah Ritual Mengalir Menjadi Kepedulian Sosial",
          "Menuju Kategori Sabiqun bil-Khairat",
        ],
        imageCaption: "Kehidupan yang bermakna terukur dari seberapa besar manfaat kita bagi sesama",
      },
    ],
    artCards: [
      {
        badge: "Fondasi",
        title: "Iman (Akidah)",
        detail: "Keyakinan hati yang berlandaskan Rukun Iman dan menjaga integritas diri.",
      },
      {
        badge: "Wujud",
        title: "Islam (Syariat)",
        detail: "Ketundukan lahiriah melalui Rukun Islam dan amal saleh yang nyata.",
      },
      {
        badge: "Puncak",
        title: "Ihsan (Akhlak)",
        detail: "Kesadaran diawasi Allah yang melahirkan karya terbaik dan manfaat bagi sesama.",
      },
    ],
    keyConcepts: [
      { term: "Iman", definition: "Keyakinan dalam hati, ikrar lisan, dan pembuktian amal perbuatan sesuai Rukun Iman." },
      { term: "Islam", definition: "Sikap berserah diri dan tunduk secara lahiriah kepada Allah melalui pelaksanaan Rukun Islam." },
      { term: "Ihsan", definition: "Beribadah seolah-olah melihat Allah, atau meyakini bahwa Allah senantiasa mengawasi setiap langkah kita." },
      { term: "Muraqabah", definition: "Kesadaran batin bahwa Allah Maha Melihat dan mengetahui seluruh perbuatan maupun niat manusia." },
      { term: "Sabiqun bil-Khairat", definition: "Golongan orang yang bersegera dan berlomba-lomba melakukan amal kebaikan." },
      { term: "Hadis Jibril", definition: "Hadis riwayat Muslim yang memuat dialog Nabi Muhammad saw. dengan Malaikat Jibril tentang Iman, Islam, dan Ihsan." },
    ],
    workedExample:
      "Contoh Sinergi Iman, Islam, dan Ihsan di Sekolah:\n• Iman: Meyakini Allah Maha Melihat sehingga tidak mencontek meski pengawas lengah.\n• Islam: Menunaikan salat Zuhur tepat waktu dan menyisihkan uang jajan untuk infak Jumat.\n• Ihsan: Menjalankan tugas piket serta proyek kelompok dengan rapi, tulus, dan penuh tanggung jawab.",
    reflectionQuestions: [
      "Mengapa pelaksanaan Rukun Islam belum sempurna tanpa didasari iman dan ihsan?",
      "Bagaimana perasaan muraqabah (merasa diawasi Allah) memengaruhi cara kamu menggunakan waktu dan media sosial?",
      "Kebaikan nyata apa yang ingin kamu lakukan secara konsisten agar termasuk sabiqun bil-khairat?",
    ],
    practiceTask:
      "Buatlah peta konsep atau bagan kreatif bertema \"Pohon Kehidupan Bermakna\" yang menggambarkan keterkaitan Iman (akar), Islam (batang), dan Ihsan (buah), lengkap dengan minimal 3 contoh tindakan nyata di lingkungan sekolahmu.",
  },

  // =========================================================================
  // BAB 3 — Munafik dan Keras Hati Tak Akan Pernah Maju
  // =========================================================================
  {
    id: 'ba-pai-xii-ganjil-bab3',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · PAI Kelas XII (Ganjil)',
    title: 'Munafik dan Keras Hati Tak Akan Pernah Maju',
    bookField: 'Bab 3',
    bookGrade: 'XII',
    bookTheme: "Bab 3 · Menjaga Integritas & Kelembutan Hati",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Kajian Q.S. An-Nisa/4: 142, Q.S. Al-Munafiqun/63: 4, Q.S. Az-Zumar/39: 22, ciri sifat munafik (nifaq) serta keras hati (qaswah al-qalb), dan cara menghindarinya.",
    coverKey: 'pai_xii_ganjil_bab3',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XII',
    learningObjectives: [
      "Membaca dan menelaah kandungan Q.S. An-Nisa/4: 142, Q.S. Al-Munafiqun/63: 4, serta Q.S. Az-Zumar/39: 22.",
      "Mengidentifikasi pengertian nifaq dan tiga ciri utama orang munafik berdasarkan hadis riwayat Bukhari dan Muslim.",
      "Menjelaskan dampak buruk sifat keras hati (qaswah al-qalb) terhadap kemajuan pribadi maupun kehidupan sosial.",
      "Menerapkan upaya nyata menghindari munafik dan keras hati melalui kejujuran, amanah, zikir, dan lingkungan saleh.",
    ],
    summary:
      "Mengapa seseorang bisa tampak sukses secara luar, tetapi batinnya gelisah dan hubungannya dengan sesama mudah retak? Dua penyakit hati yang paling berbahaya adalah munafik (nifaq) dan keras hati (qaswah al-qalb). Bab ini mengajakmu bercermin dengan jujur agar terbebas dari sikap bermuka dua serta menjaga hati tetap lembut, empati, dan terbuka pada kebenaran.",
    sections: [
      {
        heading: "1. Peringatan Al-Qur'an tentang Nifaq & Keras Hati",
        body:
          "Allah Swt. memperingatkan sifat munafik dalam Q.S. An-Nisa/4: 142 yang melukiskan orang-orang yang berpura-pura taat, bermalas-malasan saat mendirikan salat, serta ingin dilihat manusia (riya'). Dalam Q.S. Al-Munafiqun/63: 4, penampilan dan ucapan mereka tampak menawan, namun di baliknya tersembunyi ketidaktulusan.\n\nSementara itu, Q.S. Az-Zumar/39: 22 mengingatkan celakanya orang yang berhati keras dari mengingat Allah (qaswah al-qalb): hati mereka tertutup dari cahaya petunjuk sehingga sulit menerima kebenaran yang menyelamatkan.",
        highlights: [
          "An-Nisa/4: 142: Ibadah Malas & Riya'",
          "Al-Munafiqun/63: 4: Indah di Luar, Rapuh di Dalam",
          "Az-Zumar/39: 22: Bahaya Hati yang Keras dari Zikir",
        ],
        imageCaption: "Ketidaksesuaian antara ucapan dan hati meruntuhkan kepercayaan serta kedamaian hidup",
      },
      {
        heading: "2. Sifat Munafik (Nifaq) & Tiga Ciri Utamanya",
        body:
          "Nifaq adalah ketidaksesuaian antara ucapan atau penampilan luar dengan keyakinan dan niat di dalam hati. Secara garis besar terbagi menjadi nifaq i'tiqadi (menyembunyikan kekufuran dalam hati) dan nifaq 'amali (kemunafikan dalam perilaku sehari-hari).\n\nRasulullah saw. dalam hadis riwayat Bukhari dan Muslim menjelaskan tiga ciri utama sifat munafik:\n• Apabila berkata, ia berdusta.\n• Apabila berjanji, ia mengingkari.\n• Apabila dipercaya (diberi amanah), ia berkhianat.",
        highlights: [
          "Berkata → Berdusta",
          "Berjanji → Mengingkari",
          "Dipercaya → Berkhianat",
        ],
        imageCaption: "Tiga tanda munafik menjadi alarm muhasabah agar kita selalu menjaga kejujuran",
      },
      {
        heading: "3. Bahaya Keras Hati (Qaswah al-Qalb)",
        body:
          "Qaswah al-qalb adalah kondisi hati yang membatu sehingga mati rasa terhadap nasihat kebenaran, lalai berzikir, dan tumpul empatinya kepada penderitaan orang lain. Keras hati membuat seseorang mudah meremehkan dosa, enggan meminta maaf, sulit menerima kritik membangun, serta merasa paling benar sendiri.\n\nDalam kehidupan bermasyarakat, gabungan munafik dan keras hati menghambat kemajuan bersama karena hilangnya rasa saling percaya (trust) dan semangat gotong royong.",
        highlights: [
          "Sulit Menerima Nasihat & Kebenaran",
          "Lalai Mengingat Allah & Kehilangan Empati",
          "Merusak Kepercayaan & Kemajuan Sosial",
        ],
        imageCaption: "Hati yang keras menghambat pertumbuhan pribadi dan merenggangkan persaudaraan",
      },
      {
        heading: "4. Terapi & Upaya Menjaga Hati Tetap Lembut",
        body:
          "Agar terhindar dari sifat munafik dan keras hati, biasakan empat langkah pembiasaan berikut:\n• Menjaga Kejujuran & Amanah: Selaraskan perkataan, janji, dan perbuatan mulai dari hal kecil di sekolah.\n• Memperbanyak Zikir & Tadabbur Al-Qur'an: Hati yang rutin disirami kalimat Allah akan tetap lembut dan hidup.\n• Melatih Empati & Muhasabah: Biasakan peduli pada kesulitan sesama dan mengevaluasi kesalahan diri sebelum tidur.\n• Bergaul dengan Lingkungan Saleh: Teman yang baik menjadi cermin yang mengingatkan kita ketika mulai lengah.",
        highlights: [
          "Jujur dalam Kata · Amanah dalam Tugas",
          "Zikir & Tadabbur Melembutkan Jiwa",
          "Empati Sosial & Lingkungan Pertemanan Saleh",
        ],
        imageCaption: "Integritas, zikir, dan lingkungan yang baik menjaga hati tetap bening serta bertumbuh",
      },
    ],
    artCards: [
      {
        badge: "Waspada",
        title: "Nifaq (Munafik)",
        detail: "Ucapan dan tampilan luar tidak sejalan dengan isi hati: dusta, ingkar janji, khianat.",
      },
      {
        badge: "Penyakit Hati",
        title: "Qaswah al-Qalb",
        detail: "Hati yang membatu, jauh dari zikir, enggan dinasihati, dan minim empati.",
      },
      {
        badge: "Solusi",
        title: "Integritas & Zikir",
        detail: "Jujur, menepati amanah, tadabur Al-Qur'an, dan bergaul dengan orang saleh.",
      },
    ],
    keyConcepts: [
      { term: "Nifaq (Munafik)", definition: "Ketidaksesuaian antara ucapan atau penampilan lahiriah dengan isi hati yang sebenarnya." },
      { term: "Qaswah al-Qalb", definition: "Kondisi keras hati sehingga sulit menerima kebenaran dan kehilangan kepekaan empati." },
      { term: "Riya'", definition: "Melakukan ibadah atau amal kebaikan semata-mata agar dilihat dan dipuji manusia." },
      { term: "Amanah", definition: "Sikap jujur dan bertanggung jawab dalam menjaga kepercayaan yang diberikan orang lain." },
      { term: "Muhasabah", definition: "Introspeksi atau evaluasi diri atas ucapan, niat, dan perbuatan agar terus membaik." },
      { term: "Empati", definition: "Kemampuan merasakan dan peduli terhadap kondisi emosional maupun kesulitan sesama." },
    ],
    workedExample:
      "Menjaga Amanah dalam Organisasi Sekolah:\n• Jika berjanji hadir rapat pukul 14.00, datang tepat waktu atau mengabari lebih awal bila ada uzur.\n• Mengelola uang kas kegiatan secara transparan dengan bukti nota lengkap.\n• Menerima masukan teman dengan lapang dada tanpa merasa paling benar.",
    reflectionQuestions: [
      "Mengapa kepercayaan (trust) dalam tim langsung runtuh apabila salah satu anggota terbiasa ingkar janji?",
      "Kebiasaan kecil apa yang sering tidak disadari membuat hati perlahan menjadi keras dan kurang peka?",
      "Bagaimana peran teman dekat dalam menjagamu tetap jujur dan berhati lembut?",
    ],
    practiceTask:
      "Lakukan tantangan \"7 Hari Jujur & Amanah\": catat setiap janji kecil dan tugas yang kamu terima selama sepekan, lalu beri tanda centang jika berhasil menepatinya tepat waktu. Akhiri dengan satu paragraf refleksi perubahan yang kamu rasakan.",
  },

  // =========================================================================
  // BAB 4 — Kewarisan dan Kearifan dalam Islam
  // =========================================================================
  {
    id: 'ba-pai-xii-ganjil-bab4',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · PAI Kelas XII (Ganjil)',
    title: 'Kewarisan dan Kearifan dalam Islam',
    bookField: 'Bab 4',
    bookGrade: 'XII',
    bookTheme: "Bab 4 · Ilmu Mawaris, Faraid & Keadilan Keluarga",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Dasar hukum Q.S. An-Nisa/4: 7, 11, 12, dan 176, rukun serta syarat waris, pembagian Ashabul Furud dan Asabah, hingga hikmah keadilan mawaris.",
    coverKey: 'pai_xii_ganjil_bab4',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XII',
    learningObjectives: [
      "Memahami dasar hukum ilmu mawaris (faraid) dalam Q.S. An-Nisa/4: 7, 11, 12, dan 176.",
      "Menjelaskan rukun waris, syarat waris, sebab mendapatkan waris, serta penghalang hak waris.",
      "Membedakan ahli waris Ashabul Furud (bagian pasti 1/2, 1/4, 1/8, 2/3, 1/3, 1/6) dan Asabah (penerima sisa).",
      "Menganalisis hikmah pembagian waris Islam dalam mencegah konflik keluarga dan mewujudkan keadilan ekonomi.",
    ],
    summary:
      "Harta peninggalan sering kali memicu perselisihan jika tidak diatur dengan adil dan jelas. Islam melalui ilmu faraid (ilmu mawaris) menghadirkan pedoman pembagian warisan yang sangat terperinci dalam Al-Qur'an. Dengan memahami ketentuan ini, setiap keluarga dapat menjaga kerukunan, menjamin hak ekonomi setiap anggota, dan menumbuhkan kearifan dalam mengelola harta.",
    sections: [
      {
        heading: "1. Dasar Hukum Ilmu Mawaris (Faraid)",
        body:
          "Ilmu mawaris atau ilmu faraid adalah ilmu yang mengatur ketentuan dan tata cara pembagian harta peninggalan (tirkah) seseorang yang telah wafat kepada ahli waris yang berhak.\n\nAllah Swt. menetapkannya secara langsung dalam Al-Qur'an agar tidak ada pihak yang dirugikan:\n• Q.S. An-Nisa/4: 7: Menegaskan hak bagian warisan bagi laki-laki maupun perempuan sesuai kadarnya.\n• Q.S. An-Nisa/4: 11: Mengatur bagian anak laki-laki, anak perempuan, dan orang tua.\n• Q.S. An-Nisa/4: 12: Mengatur bagian suami, istri, dan saudara seibu.\n• Q.S. An-Nisa/4: 176: Mengatur ketentuan waris bagi kalalah (orang yang wafat tanpa meninggalkan orang tua dan anak).",
        highlights: [
          "An-Nisa/4: 7: Hak Waris Laki-Laki & Perempuan",
          "An-Nisa/4: 11–12: Bagian Anak, Orang Tua, Suami/Istri",
          "An-Nisa/4: 176: Ketentuan Ahli Waris Kalalah",
        ],
        imageCaption: "Timbangan keadilan dan mushaf melambangkan ketelitian hukum waris Islam",
      },
      {
        heading: "2. Rukun, Syarat, Sebab & Penghalang Waris",
        body:
          "Sebelum harta dibagikan, biaya pengurusan jenazah, pelunasan utang pewaris, dan wasiat (maksimal 1/3 harta) wajib diselesaikan terlebih dahulu. Setelah itu, perhatikan ketentuan dasar waris:\n• Tiga Rukun Waris: Pewaris (al-muwarrits), ahli waris (al-warits), dan harta warisan bersih (al-mauruts).\n• Tiga Syarat Waris: Pewaris terbukti meninggal, ahli waris dipastikan masih hidup saat pewaris wafat, dan jelas hubungan keduanya.\n• Sebab Mendapatkan Waris: Hubungan darah/nasab, pernikahan yang sah, dan wala' (memerdekakan budak).\n• Penghalang Hak Waris (Mawani'ul Irts): Pembunuhan terhadap pewaris, perbedaan agama antara pewaris dan ahli waris, serta perbudakan.",
        highlights: [
          "Selesaikan: Jenazah → Utang → Wasiat (maks. 1/3)",
          "Rukun: Pewaris, Ahli Waris & Harta Bersih",
          "Penghalang: Pembunuhan & Beda Agama",
        ],
        imageCaption: "Kewajiban pelunasan utang dan wasiat didahulukan sebelum pembagian waris",
      },
      {
        heading: "3. Ashabul Furud dan Asabah",
        body:
          "Ahli waris utama dibagi menjadi dua kelompok:\n• Ashabul Furud (Dzawil Furud): Ahli waris yang menerima bagian pecahan pasti sesuai Al-Qur'an, yaitu 1/2, 1/4, 1/8, 2/3, 1/3, dan 1/6. Contohnya: suami mendapat 1/2 (jika tanpa anak) atau 1/4 (jika ada anak); istri mendapat 1/4 (tanpa anak) atau 1/8 (ada anak); ibu dan ayah masing-masing bisa mendapat 1/6 saat ada anak.\n• Asabah: Ahli waris yang menerima sisa harta setelah bagian Ashabul Furud dibagikan (atau seluruh harta bila tidak ada Ashabul Furud). Contohnya adalah anak laki-laki (asabah bin-nafsi) yang juga menarik anak perempuan bersama-sama dengan perbandingan 2:1 (asabah bil-ghair).",
        highlights: [
          "Pecahan Pasti: 1/2 · 1/4 · 1/8 · 2/3 · 1/3 · 1/6",
          "Asabah: Penerima Sisa Harta Warisan",
          "Prinsip Keseimbangan Tanggung Jawab Keluarga",
        ],
        imageCaption: "Perhitungan pecahan yang rapi menjamin hak setiap ahli waris diterima secara utuh",
      },
      {
        heading: "4. Hikmah Mawaris & Kearifan Keluarga",
        body:
          "Hukum waris Islam bukan sekadar hitungan matematika, melainkan wujud kasih sayang untuk menjaga keutuhan keluarga:\n• Mencegah konflik dan perpecahan akibat rebutan harta peninggalan.\n• Melindungi hak ekonomi perempuan, anak yatim, dan orang tua yang dahulu sering diabaikan pada masa jahiliah.\n• Menumbuhkan kesadaran bahwa harta adalah titipan Allah yang harus dikelola secara adil, transparan, dan penuh kearifan.",
        highlights: [
          "Mencegah Konflik & Putusnya Silaturahmi",
          "Melindungi Hak Perempuan, Anak & Orang Tua",
          "Kearifan Mengelola Harta sebagai Amanah",
        ],
        imageCaption: "Keadilan mawaris menjaga silaturahmi keluarga besar tetap hangat lintas generasi",
      },
    ],
    artCards: [
      {
        badge: "Prasyarat",
        title: "Hak Sebelum Waris",
        detail: "Biaya jenazah, pelunasan utang pewaris, dan wasiat maksimal 1/3 dari harta.",
      },
      {
        badge: "Pecahan",
        title: "Ashabul Furud",
        detail: "Bagian pasti yang ditetapkan Al-Qur'an: 1/2, 1/4, 1/8, 2/3, 1/3, dan 1/6.",
      },
      {
        badge: "Penerima Sisa",
        title: "Asabah",
        detail: "Ahli waris yang menerima sisa harta setelah Ashabul Furud terpenuhi.",
      },
    ],
    keyConcepts: [
      { term: "Ilmu Mawaris (Faraid)", definition: "Ilmu yang mengatur tata cara dan besaran pembagian harta warisan secara syariat Islam." },
      { term: "Tirkah", definition: "Seluruh harta peninggalan pewaris sebelum dikurangi biaya jenazah, utang, dan wasiat." },
      { term: "Ashabul Furud", definition: "Ahli waris yang bagian warisannya sudah ditentukan secara pasti berupa pecahan (1/2, 1/4, 1/8, 2/3, 1/3, 1/6)." },
      { term: "Asabah", definition: "Ahli waris yang menerima sisa harta setelah dibagikan kepada Ashabul Furud." },
      { term: "Kalalah", definition: "Seseorang yang wafat tanpa meninggalkan orang tua maupun keturunan (anak)." },
      { term: "Hijab", definition: "Terhalangnya sebagian atau seluruh hak waris seorang kerabat karena ada ahli waris yang lebih dekat." },
    ],
    workedExample:
      "Simulasi Sederhana Pembagian Waris:\nSeseorang wafat meninggalkan harta bersih Rp240.000.000 (setelah biaya jenazah, utang, dan wasiat lunas). Ahli warisnya: seorang istri, seorang ibu, dan satu anak laki-laki.\n• Istri (ada anak): 1/8 × Rp240.000.000 = Rp30.000.000\n• Ibu (ada anak): 1/6 × Rp240.000.000 = Rp40.000.000\n• Anak laki-laki (Asabah/sisa): Rp240.000.000 − Rp70.000.000 = Rp170.000.000.",
    reflectionQuestions: [
      "Mengapa pelunasan utang pewaris wajib didahulukan sebelum harta warisan dibagi kepada ahli waris?",
      "Bagaimana prinsip waris Islam menunjukkan keberpihakan dan perlindungan kepada hak perempuan dibandingkan tradisi jahiliah?",
      "Sikap kearifan apa yang perlu dijaga keluarga agar pembagian warisan selalu mempererat silaturahmi?",
    ],
    practiceTask:
      "Buatlah satu soal cerita simulasi waris sederhana dengan harta bersih Rp120.000.000 dan ahli waris terdiri atas suami, ayah, dan seorang anak laki-laki. Hitung bagian masing-masing secara runtut dan sertakan alasan bagiannya!",
  },

  // =========================================================================
  // BAB 5 — Perkembangan Peradaban Islam di Dunia
  // =========================================================================
  {
    id: 'ba-pai-xii-ganjil-bab5',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 5,
    chapterLabel: 'Bab 5 · PAI Kelas XII (Ganjil)',
    title: 'Perkembangan Peradaban Islam di Dunia',
    bookField: 'Bab 5',
    bookGrade: 'XII',
    bookTheme: "Bab 5 · Jejak Peradaban, Sains & Ibrah Dunia",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XII Semester Ganjil — Persebaran peradaban Islam di Asia, Eropa, Afrika, Amerika, dan Australia, kontribusi ilmuwan muslim, serta ibrah kemajuan dan kemundurannya.",
    coverKey: 'pai_xii_ganjil_bab5',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XII',
    learningObjectives: [
      "Menelusuri persebaran dan perkembangan peradaban Islam di lima benua (Asia, Eropa, Afrika, Amerika, dan Australia/Pasifik).",
      "Mengidentifikasi kontribusi besar ilmuwan muslim di bidang kedokteran, matematika, astronomi, filsafat, dan arsitektur.",
      "Menganalisis faktor pendorong kemajuan dan penyebab kemunduran peradaban Islam di dunia.",
      "Memetik ibrah (pelajaran) sejarah untuk membangun semangat menuntut ilmu, toleransi, dan persatuan masa kini.",
    ],
    summary:
      "Dari perpustakaan megah Baghdad, istana dan observatorium Andalusia, universitas tertua di Maroko, hingga masjid-masjid berarsitektur kayu di Nusantara—peradaban Islam pernah menerangi dunia selama berabad-abad! Bab ini mengajakmu menjelajahi jejak global tersebut agar kamu bangga berilmu, terbuka, dan siap berkontribusi bagi kemajuan peradaban modern.",
    sections: [
      {
        heading: "1. Persebaran Peradaban Islam di Lima Benua",
        body:
          "Islam berkembang menjadi peradaban global yang menyentuh seluruh penjuru dunia:\n• Asia: Berawal dari Timur Tengah (Makkah, Madinah, Baghdad, Damaskus), meluas ke Asia Selatan (India, Pakistan) hingga Asia Tenggara (Indonesia, Malaysia, Brunei) melalui perdagangan dan dakwah damai.\n• Eropa: Mencapai masa keemasan di Andalusia/Spanyol (Cordoba, Granada) dengan arsitektur Alhambra dan Masjid Cordoba, serta menyebar ke kawasan Balkan (Bosnia, Albania).\n• Afrika: Berpusat di Mesir (Kairo, Universitas Al-Azhar), Afrika Utara (Maroko dengan Universitas Al-Qarawiyyin, Tunisia), dan Afrika Sub-Sahara (Mali/Timbuktu).\n• Amerika & Australia/Pasifik: Tumbuh lewat migrasi sejarah, pelaut Nusantara (seperti nelayan Makassar yang berinteraksi dengan suku Aborigin Australia), hingga komunitas muslim modern yang aktif dalam pendidikan dan sosial.",
        highlights: [
          "Asia & Timur Tengah: Baghdad, India & Nusantara",
          "Eropa: Kejayaan Andalusia & Balkan",
          "Afrika, Amerika & Australia: Al-Azhar, Timbuktu & Diaspora",
        ],
        imageCaption: "Jejak arsitektur Andalusia, Timur Tengah, dan Nusantara terhubung oleh cahaya keilmuan",
      },
      {
        heading: "2. Kontribusi Ilmuwan Muslim bagi Dunia Modern",
        body:
          "Para ilmuwan muslim tidak hanya menjaga warisan ilmu klasik, tetapi juga menciptakan metode eksperimen dan penemuan baru yang menjadi fondasi sains modern:\n• Kedokteran: Ibnu Sina (Avicenna) menulis Al-Qanun fi ath-Thibb yang berabad-abad menjadi rujukan di Eropa; Ar-Razi merintis pemisahan cacar dan campak.\n• Matematika & Optik: Al-Khawarizmi melahirkan aljabar dan algoritma; Ibnu al-Haitsam menemukan prinsip kamera obskura dan optik modern.\n• Astronomi & Geografi: Al-Biruni, Al-Battani, serta Al-Idrisi memetakan bintang dan dunia dengan akurasi mengagumkan.\n• Filsafat & Sejarah: Al-Farabi, Ibnu Rusyd, serta Ibnu Khaldun (perintis sosiologi dan sejarah modern).\n• Arsitektur & Seni: Taj Mahal, Masjid Cordoba, Kubah Batu, hingga Masjid Agung Demak yang memadukan seni lokal.",
        highlights: [
          "Kedokteran: Ibnu Sina & Ar-Razi",
          "Matematika & Optik: Al-Khawarizmi & Ibnu al-Haitsam",
          "Sejarah & Sosiologi: Ibnu Khaldun · Arsitektur Global",
        ],
        imageCaption: "Astrolabe dan manuskrip klasik menjadi jembatan menuju sains serta teknologi modern",
      },
      {
        heading: "3. Faktor Kemajuan & Penyebab Kemunduran",
        body:
          "Peradaban Islam mencapai puncak kejayaan ketika ditopang oleh:\n• Semangat menuntut ilmu dan tradisi literasi tinggi (gerakan penerjemahan dan perpustakaan umum).\n• Keterbukaan intelektual, toleransi antarumat, serta dukungan negara terhadap riset.\n• Persatuan umat dan etos kerja unggul.\n\nSebaliknya, kemunduran terjadi akibat:\n• Perpecahan internal dan konflik perebutan kekuasaan.\n• Melemahnya semangat riset, sikap taklid buta, dan jauhnya umat dari nilai-nilai Al-Qur'an.\n• Ketidakmampuan beradaptasi terhadap perubahan zaman serta serangan eksternal.",
        highlights: [
          "Maju Karena Literasi, Toleransi & Persatuan",
          "Mundur Karena Konflik Internal & Lemahnya Etos Ilmu",
          "Pelajaran Besar bagi Generasi Muda",
        ],
        imageCaption: "Sejarah membuktikan persatuan dan cinta ilmu selalu menjadi kunci kebangkitan",
      },
      {
        heading: "4. Ibrah untuk Pelajar Indonesia Masa Kini",
        body:
          "Belajar sejarah bukan untuk sekadar bernostalgia, melainkan mengambil api semangatnya. Generasi muslim Indonesia saat ini dapat menghidupkan kembali tradisi emas peradaban Islam dengan rajin membaca, menguasai sains dan teknologi, menjaga persatuan dalam keberagaman, bersikap jujur, serta berkarya nyata demi kemajuan bangsa dan kemanusiaan.",
        highlights: [
          "Nyalakan Kembali Tradisi Membaca & Riset",
          "Kuasai Sains Tanpa Kehilangan Akhlak",
          "Jaga Persatuan & Kontribusi Nyata bagi Bangsa",
        ],
        imageCaption: "Setiap pelajar dapat menjadi penerus estafet keilmuan yang membawa manfaat dunia",
      },
    ],
    artCards: [
      {
        badge: "5 Benua",
        title: "Jejak Global Islam",
        detail: "Asia, Eropa (Andalusia/Balkan), Afrika, Amerika, serta Australia/Pasifik.",
      },
      {
        badge: "Sains",
        title: "Ilmuwan Pionir",
        detail: "Ibnu Sina, Al-Khawarizmi, Ibnu al-Haitsam, Ibnu Khaldun, dan para arsitek agung.",
      },
      {
        badge: "Ibrah",
        title: "Kunci Kebangkitan",
        detail: "Semangat ilmu, keterbukaan, toleransi, dan persatuan membangun peradaban unggul.",
      },
    ],
    keyConcepts: [
      { term: "Baitul Hikmah", definition: "Pusat keilmuan, penerjemahan, dan perpustakaan besar pada masa kejayaan Dinasti Abbasiyah di Baghdad." },
      { term: "Andalusia", definition: "Kawasan Semenanjung Iberia (Spanyol-Portugal) yang menjadi pusat peradaban Islam gemilang di Eropa." },
      { term: "Aljabar & Algoritma", definition: "Cabang matematika dan logika komputasi modern yang berakar dari karya Al-Khawarizmi." },
      { term: "Astrolabe", definition: "Instrumen astronomi klasik untuk mengukur posisi bintang, navigasi laut, dan penentuan waktu ibadah." },
      { term: "Ibrah", definition: "Pelajaran dan hikmah berharga yang dipetik dari peristiwa sejarah untuk pedoman masa kini." },
      { term: "Taklid Buta", definition: "Mengikuti suatu pendapat atau tradisi tanpa mau berpikir kritis maupun memahami alasannya." },
    ],
    workedExample:
      "Jejak Ilmuwan Muslim dalam Teknologi Hari Ini:\n• Setiap kali kamu membuka aplikasi ponsel atau komputer, sistemnya bekerja memakai konsep algoritma dari Al-Khawarizmi.\n• Setiap kali kamu memotret dengan kamera ponsel, prinsip lensa dan cahaya tersebut dikembangkan sejak eksperimen optik Ibnu al-Haitsam.",
    reflectionQuestions: [
      "Mengapa toleransi dan keterbukaan terhadap ilmu pengetahuan asing justru mempercepat kemajuan peradaban Islam klasik?",
      "Apa bahaya terbesar dari perpecahan internal bagi kemajuan sebuah komunitas atau bangsa?",
      "Langkah kecil apa yang dapat kamu mulai hari ini untuk menghidupkan kembali tradisi literasi dan riset?",
    ],
    practiceTask:
      "Pilih satu ilmuwan muslim atau satu peninggalan peradaban Islam di dunia (misalnya Cordoba, Al-Azhar, Al-Qarawiyyin, atau Timbuktu). Buatlah infografik ringkas berisi lokasi, masa kejayaan, kontribusi utama, dan satu ibrah bagi pelajar masa kini.",
  },
];
