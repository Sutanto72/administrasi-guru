import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 5 Buku Bacaan Siswa Bergambar Resmi — Pendidikan Agama Islam Kelas X Semester Ganjil
 * Mata Pelajaran: Pendidikan Agama Islam (PAI dan Budi Pekerti)
 * Kelas X · Fase E · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Meraih Kesuksesan dengan Kompetisi dalam Kebaikan dan Etos Kerja
 * - Bab 2: Memahami Hakikat dan Mewujudkan Ketauhidan dengan Syu'abul Iman
 * - Bab 3: Menjalani Hidup Penuh Manfaat dengan Menghindari Perilaku Tercela
 * - Bab 4: Asuransi, Bank, dan Koperasi Syariah untuk Perekonomian Umat
 * - Bab 5: Meneladani Peran Ulama Penyebar Ajaran Islam di Indonesia
 */
export const PAI_KELAS_X_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Kompetisi dalam Kebaikan & Etos Kerja
  // =========================================================================
  {
    id: 'ba-pai-x-ganjil-bab1',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · PAI Kelas X (Ganjil)',
    title: 'Meraih Kesuksesan dengan Kompetisi dalam Kebaikan dan Etos Kerja',
    bookField: 'Bab 1',
    bookGrade: 'X',
    bookTheme: 'Bab 1 · Fastabiqul Khairat & Etos Kerja',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Menelaah Q.S. al-Maidah/5: 48 dan Q.S. at-Taubah/9: 105 tentang berlomba dalam kebaikan (fastabiqul khairat), semangat bekerja keras yang jujur, optimis, serta keseimbangan ikhtiar dan tawakal.',
    coverKey: 'pai_x_ganjil_bab1',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas X',
    learningObjectives: [
      'Membaca, memahami terjemahan, dan menelaah kandungan Q.S. al-Maidah/5: 48 tentang kompetisi dalam kebaikan (fastabiqul khairat).',
      'Membaca, memahami terjemahan, dan menelaah kandungan Q.S. at-Taubah/9: 105 tentang etos kerja dan tanggung jawab berkarya.',
      'Menjelaskan kedudukan Al-Qur’an sebagai pembenar (mushaddiq) dan batu ujian/pedoman utama (muhaimin) bagi kehidupan.',
      'Membiasakan sikap optimis, jujur, disiplin, saling mendukung dalam kebaikan, serta menyeimbangkan ikhtiar dengan tawakal.',
    ],
    summary:
      'Persaingan dalam hidup tidak seharusnya melahirkan permusuhan atau rasa iri. Dalam ajaran Islam, persaingan terbaik adalah fastabiqul khairat—berlomba-lomba menebar kebaikan, menuntut ilmu, dan menghasilkan karya yang bermanfaat! Di bab ini, kamu akan menelaah dua ayat mulia sebagai kompas kesuksesan pelajar: Q.S. al-Maidah/5: 48 dan Q.S. at-Taubah/9: 105.',
    sections: [
      {
        heading: '1. Dalil Utama: Fastabiqul Khairat (Q.S. al-Maidah/5: 48)',
        body:
          'Allah Swt. menurunkan Al-Qur’an dengan membawa kebenaran sebagai pembenar kitab-kitab terdahulu (mushaddiq) sekaligus sebagai penjaga/batu ujian kebenaran (muhaimin). Dalam ayat tersebut, Allah menegaskan agar manusia tidak berpecah karena perbedaan, melainkan berlomba-lomba dalam kebajikan (fastabiqul khairat).\n\nInti Pesan Q.S. al-Maidah/5: 48:\n• Berpegang pada Al-Qur’an: Jadikan tuntunan wahyu sebagai standar menilai benar dan salah.\n• Menghargai Perbedaan: Keberagaman merupakan kehendak Allah untuk menguji siapa yang paling baik amalnya.\n• Berlomba dalam Kebaikan: Segeralah berbuat baik tanpa menunda, dengan niat tulus mengharap rida Allah Swt.',
        highlights: [
          'Al-Qur’an sebagai Mushaddiq & Muhaimin',
          'Fastabiqul Khairat: Berlomba dalam Amal Saleh',
          'Bersegera Berbuat Baik Tanpa Menunggu',
        ],
        imageCaption: 'Berlomba dalam kebaikan mengubah persaingan menjadi kolaborasi penuh manfaat',
      },
      {
        heading: '2. Semangat Etos Kerja Islami (Q.S. at-Taubah/9: 105)',
        body:
          'Islam memuliakan tangan yang bekerja keras, belajar sungguh-sungguh, dan berkarya secara jujur. Melalui Q.S. at-Taubah/9: 105, Allah Swt. berfirman: "Bekerjalah kamu, maka Allah akan melihat pekerjaanmu, begitu juga Rasul-Nya dan orang-orang mukmin, dan kamu akan dikembalikan kepada (Allah) Yang Mengetahui yang gaib dan yang nyata..."\n\nMakna Penting bagi Pelajar:\n• Setiap Karya Dicatat & Diperhatikan: Tidak hanya nilai rapor yang dilihat guru, tetapi kesungguhan dan kejujuranmu selalu disaksikan Allah Swt.\n• Bekerja Bernilai Ibadah: Belajar tekun, merawat lingkungan, dan membantu orang tua menjadi amal saleh bila diniatkan karena Allah.\n• Orientasi Akhirat: Semua usaha akan dipertanggungjawabkan kelak, sehingga kecurangan bukan pilihan.',
        highlights: [
          'Etos Kerja Tinggi, Jujur & Bertanggung Jawab',
          'Allah Menyaksikan Proses dan Niat Usaha',
          'Belajar & Berkarya Bernilai Ibadah',
        ],
        imageCaption: 'Ketekunan belajar dan bekerja jujur merupakan wujud syukur atas potensi diri',
      },
      {
        heading: '3. Sikap Optimis, Ikhtiar & Tawakal',
        body:
          'Etos kerja muslim yang tangguh selalu bertumpu pada tiga pilar karakter:\n• Optimis & Pantang Menyerah: Meyakini bahwa setiap kesulitan disertai kemudahan dan rahmat Allah Swt.\n• Ikhtiar Maksimal: Merencanakan target dengan rapi, membagi waktu belajar secara disiplin, serta terus mengasah keterampilan.\n• Tawakal yang Sehat: Menyerahkan hasil akhir sepenuhnya kepada Allah Swt. setelah ikhtiar terbaik dilakukan—bukan pasrah tanpa usaha.',
        highlights: [
          'Optimis Menghadapi Ujian & Tantangan',
          'Ikhtiar: Usaha Terencana & Disiplin',
          'Tawakal: Lapang Dada Setelah Berusaha Maksimal',
        ],
        imageCaption: 'Keseimbangan antara usaha sungguh-sungguh dan doa melahirkan ketenangan batin',
      },
      {
        heading: '4. Praktik Nyata di Lingkungan Sekolah',
        body:
          'Bagaimana menerapkan fastabiqul khairat dan etos kerja sejak duduk di bangku kelas X?\n• Datang tepat waktu, menuntaskan tugas sendiri tanpa menyontek, dan berani mengingatkan teman dengan santun.\n• Aktif dalam kerja bakti, penghijauan sekolah, perpustakaan, serta kegiatan sosial berbagi buku atau sedekah.\n• Menjadikan prestasi teman sebagai penyemangat untuk ikut bertumbuh—bukan alasan untuk iri atau menjatuhkan.',
        highlights: [
          'Jujur Saat Ujian & Mandiri Mengerjakan Tugas',
          'Berbagi Ilmu & Membantu Teman Kesulitan',
          'Berprestasi Tanpa Menjatuhkan Orang Lain',
        ],
        imageCaption: 'Aksi kebaikan sederhana setiap hari membentuk kebiasaan unggul sepanjang hayat',
      },
    ],
    artCards: [
      {
        badge: 'Dalil 1',
        title: 'Q.S. al-Maidah: 48',
        detail: 'Al-Qur’an sebagai muhaimin dan perintah berlomba-lomba dalam kebajikan (fastabiqul khairat).',
      },
      {
        badge: 'Dalil 2',
        title: 'Q.S. at-Taubah: 105',
        detail: 'Perintah bekerja keras, berkarya jujur, dan bertanggung jawab karena Allah Maha Melihat.',
      },
      {
        badge: 'Karakter',
        title: 'Ikhtiar & Tawakal',
        detail: 'Optimisme yang memadukan usaha disiplin maksimal dengan kepasrahan hati kepada Allah.',
      },
    ],
    keyConcepts: [
      { term: 'Fastabiqul Khairat', definition: 'Semangat berlomba-lomba dan bersegera dalam melakukan amal saleh serta kebajikan.' },
      { term: 'Muhaimin', definition: 'Kedudukan Al-Qur’an sebagai penjaga, pemelihara, dan tolok ukur kebenaran kitab-kitab sebelumnya.' },
      { term: 'Etos Kerja', definition: 'Sikap mental dan kebiasaan kerja yang tekun, disiplin, jujur, kreatif, serta bertanggung jawab.' },
      { term: 'Ikhtiar', definition: 'Usaha sungguh-sungguh dan terencana yang dilakukan manusia untuk mencapai tujuan baik.' },
      { term: 'Tawakal', definition: 'Sikap menyerahkan hasil akhir sepenuhnya kepada Allah Swt. setelah berikhtiar dan berdoa maksimal.' },
      { term: 'Optimis', definition: 'Sikap selalu berprasangka baik dan memiliki harapan positif dalam menghadapi masa depan.' },
    ],
    workedExample:
      'Penerapan Ikhtiar dan Tawakal Saat Menghadapi Penilaian Akhir:\n• Ikhtiar: Membuat jadwal belajar bertahap 2 pekan sebelumnya, berdiskusi dengan teman, dan mengerjakan soal secara jujur.\n• Tawakal: Berdoa memohon kemudahan sebelum ujian, tetap tenang saat membaca soal, dan menerima hasil terbaik dengan rasa syukur sembari mengevaluasi bagian yang perlu ditingkatkan.',
    reflectionQuestions: [
      'Apa perbedaan antara persaingan sehat (fastabiqul khairat) dan persaingan yang tidak sehat?',
      'Mengapa Q.S. at-Taubah/9: 105 menegaskan bahwa kita akan dikembalikan kepada Allah yang mengetahui yang gaib dan nyata?',
      'Kebiasaan belajar atau berkarya apa yang ingin segera kamu tingkatkan mulai minggu ini?',
    ],
    practiceTask:
      'Buatlah "Peta Komitmen Fastabiqul Khairat & Etos Kerja" untuk 1 semester ini: tuliskan 3 target amal kebaikan sosial di sekolah/rumah, 3 target kebiasaan belajar jujur & disiplin, serta 1 kutipan hikmah dari Q.S. al-Maidah/5: 48 atau Q.S. at-Taubah/9: 105 yang paling memotivasimu!',
  },

  // =========================================================================
  // BAB 2 — Ketauhidan dengan Syu'abul Iman
  // =========================================================================
  {
    id: 'ba-pai-x-ganjil-bab2',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · PAI Kelas X (Ganjil)',
    title: "Memahami Hakikat dan Mewujudkan Ketauhidan dengan Syu'abul Iman",
    bookField: 'Bab 2',
    bookGrade: 'X',
    bookTheme: "Bab 2 · Tauhid & 77 Cabang Iman (Syu'abul Iman)",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Ganjil — Memahami makna keimanan yang utuh melalui 77 cabang Syu'abul Iman dalam ranah hati, lisan, dan anggota badan, serta membiasakan kejujuran, amanah, dan rasa malu berbuat maksiat.",
    coverKey: 'pai_x_ganjil_bab2',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas X',
    learningObjectives: [
      "Menjelaskan pengertian iman dan konsep 77 cabang keimanan (syu'abul iman) berdasarkan hadis Nabi Muhammad saw.",
      "Mengelompokkan cabang-cabang iman ke dalam tiga ranah: amalan hati (qalb), amalan lisan, dan amalan anggota badan (arkan).",
      'Menguraikan pentingnya menjaga kemurnian tauhid dengan menjauhi segala bentuk perbuatan syirik.',
      'Mewujudkan buah keimanan dalam perilaku sehari-hari seperti jujur, amanah, dan rasa malu (haya’) berbuat keburukan.',
    ],
    summary:
      "Iman bukan sekadar pengakuan di dalam hati, melainkan pohon rindang yang berakar pada tauhid, berbatang ucapan jujur, dan berbuah perbuatan nyata! Rasulullah saw. menjelaskan bahwa iman memiliki lebih dari tujuh puluh cabang (syu'abul iman)—dari ucapan tauhid tertinggi hingga menyingkirkan duri dari jalan. Mari kita kenali tiga ranah cabang iman di bab ini!",
    sections: [
      {
        heading: "1. Hakikat Iman & Konsep Syu'abul Iman",
        body:
          "Secara bahasa, iman berarti percaya atau membenarkan dengan sepenuh hati. Secara istilah syariat, para ulama merumuskan tiga unsur menyatu: diyakini dalam hati (tashdiq bil qalbi), diucapkan dengan lisan (iqrar bil lisan), dan diamalkan dengan perbuatan ('amalun bil arkan).\n\nPara ulama seperti Imam al-Baihaqi menghimpun hadis tentang cabang-cabang iman (syu'abul iman) hingga berjumlah 77 cabang. Artinya, seluruh aspek hidup seorang muslim—ibadah, etika bicara, adab bertetangga, hingga kebersihan lingkungan—merupakan bagian dari iman!",
        highlights: [
          'Iman: Hati · Lisan · Perbuatan Nyata',
          '77 Cabang Iman Menurut Penghimpunan Ulama',
          'Menyingkirkan Gangguan di Jalan Termasuk Iman',
        ],
        imageCaption: 'Iman diibaratkan pohon rindang yang memancarkan kebaikan melalui hati, lisan, dan tindakan',
      },
      {
        heading: '2. Tiga Ranah Besar Cabang-Cabang Iman',
        body:
          "Agar mudah diamalkan sehari-hari, 77 cabang syu'abul iman dikelompokkan ke dalam tiga ranah utama:\n\n1. Ma'rifatun bil Qalbi (Amalan Hati — ±30 cabang): Iman kepada Allah, malaikat, kitab, rasul, hari akhir, takdir, ikhlas, cinta Allah & Rasul, khauf, raja', syukur, sabar, dan tawakal.\n2. Iqrarun bil Lisan (Amalan Lisan — ±7 cabang): Mengucapkan kalimat thayyibah (tauhid), membaca Al-Qur’an, menuntut & mengajarkan ilmu, berdoa, berzikir, serta menjauhi ucapan dusta/sia-sia.\n3. 'Amalun bil Arkan (Amalan Anggota Badan — ±40 cabang): Bersuci, salat, zakat, puasa, haji, berbakti kepada orang tua, menjaga amanah, berkata jujur, menghormati tamu, dan menjaga lingkungan.",
        highlights: [
          "Ma'rifatun bil Qalbi: ±30 Cabang (Amalan Hati)",
          'Iqrarun bil Lisan: ±7 Cabang (Amalan Lisan)',
          "'Amalun bil Arkan: ±40 Cabang (Perbuatan)",
        ],
        imageCaption: 'Keselarasan hati, ucapan, dan perbuatan menjadikan keimanan kokoh dan menyejukkan',
      },
      {
        heading: '3. Menjaga Ketauhidan & Menjauhi Syirik',
        body:
          'Tauhid—mengesakan Allah Swt. dalam keyakinan, ibadah, dan doa—adalah akar dari seluruh cabang iman. Lawan dari tauhid adalah syirik, yaitu menyekutukan Allah Swt. dengan sesuatu pun.\n\nWaspadai dua bentuk syirik:\n• Syirik Besar (Jali): Menyembah atau memohon pertolongan gaib selain kepada Allah Swt.\n• Syirik Kecil (Khafi): Contohnya riya’ (beramal karena ingin dipuji manusia) atau menggantungkan nasib pada jimat, ramalan, dan takhayul.',
        highlights: [
          'Tauhid: Akar Seluruh Cabang Iman',
          'Hindari Takhayul, Jimat & Ramalan Nasib',
          'Jaga Kemurnian Niat Hanya untuk Allah',
        ],
        imageCaption: 'Ketauhidan yang jernih membebaskan manusia dari ketakutan semu dan takhayul',
      },
      {
        heading: '4. Buah Iman: Jujur, Amanah & Malu (Haya’)',
        body:
          'Keimanan yang hidup pasti membuahkan akhlak mulia yang langsung dirasakan orang-orang di sekitar kita:\n• Jujur (Ash-Shidq): Kesesuaian ucapan dengan fakta dan perbuatan, termasuk saat tidak ada yang mengawasi.\n• Amanah: Menjaga kepercayaan, titipan barang, rahasia teman, serta tanggung jawab sebagai pelajar.\n• Haya’ (Rasa Malu Berbuat Maksiat): Benteng batin yang menahan diri dari perbuatan buruk, berkata kasar, atau melanggar aturan meski sedang sendirian.',
        highlights: [
          'Jujur: Selaras Antara Hati, Kata & Kenyataan',
          'Amanah: Terpercaya Menjaga Tugas & Titipan',
          'Haya’: Malu Berbuat Buruk Karena Allah Melihat',
        ],
        imageCaption: 'Rasa malu berbuat salah (haya’) adalah penjaga kehormatan yang lahir dari iman',
      },
    ],
    artCards: [
      {
        badge: 'Hati',
        title: "Ma'rifatun bil Qalbi",
        detail: 'Keyakinan tauhid, keikhlasan, sabar, syukur, tawakal, dan cinta kepada Allah Swt.',
      },
      {
        badge: 'Lisan',
        title: 'Iqrarun bil Lisan',
        detail: 'Kalimat tauhid, tilawah Al-Qur’an, zikir, doa, dan menjaga tutur kata santun jujur.',
      },
      {
        badge: 'Tindakan',
        title: "'Amalun bil Arkan",
        detail: 'Ibadah mahdhah, amanah, bakti orang tua, menolong sesama, dan merawat kebersihan.',
      },
    ],
    keyConcepts: [
      { term: "Syu'abul Iman", definition: 'Cabang-cabang keimanan yang meliputi dimensi hati, lisan, dan anggota badan.' },
      { term: 'Tauhid', definition: 'Keyakinan teguh bahwa Allah Swt. Maha Esa dan satu-satunya Dzat yang berhak disembah.' },
      { term: 'Syirik', definition: 'Perbuatan menyekutukan Allah Swt. dengan makhluk atau sesuatu selain-Nya.' },
      { term: 'Amanah', definition: 'Sifat dapat dipercaya dalam menjalankan tugas, janji, serta menjaga titipan orang lain.' },
      { term: 'Haya’', definition: 'Rasa malu yang mencegah seorang muslim melakukan maksiat atau perbuatan tercela.' },
      { term: 'Istikamah', definition: 'Keteguhan hati untuk terus konsisten berada di jalan iman dan amal kebaikan.' },
    ],
    workedExample:
      "Contoh Mengelompokkan Perilaku Sehari-hari ke 3 Ranah Syu'abul Iman:\n• Bersyukur saat mendapat nilai memuaskan → Ranah Hati (ma'rifatun bil qalbi).\n• Mengucapkan salam dan bertutur kata jujur → Ranah Lisan (iqrarun bil lisan).\n• Mengembalikan dompet yang ditemukan di halaman sekolah → Ranah Anggota Badan ('amalun bil arkan).",
    reflectionQuestions: [
      'Mengapa seseorang belum disebut beriman secara sempurna jika hanya meyakini dalam hati tanpa membuktikannya lewat perbuatan?',
      'Sebutkan masing-masing 2 contoh penerapan cabang iman ranah hati, lisan, dan anggota badan di sekolah!',
      'Bagaimana rasa malu (haya’) dapat membentengi seorang pelajar dari perilaku menyontek atau berkata kasar?',
    ],
    practiceTask:
      "Buatlah jurnal evaluasi diri \"7 Hari Mewujudkan Syu'abul Iman\": catat minimal 1 amal hati, 1 amal lisan, dan 1 amal anggota badan yang berhasil kamu lakukan dengan sungguh-sungguh setiap hari, lengkap dengan 1 kalimat refleksi singkat di akhir pekan!",
  },

  // =========================================================================
  // BAB 3 — Menghindari Perilaku Tercela
  // =========================================================================
  {
    id: 'ba-pai-x-ganjil-bab3',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · PAI Kelas X (Ganjil)',
    title: 'Menjalani Hidup Penuh Manfaat dengan Menghindari Perilaku Tercela',
    bookField: 'Bab 3',
    bookGrade: 'X',
    bookTheme: "Bab 3 · Jauhi Israf, Riya', Sum'ah, Takabur & Hasad",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Ganjil — Mengenali dan mengendalikan penyakit hati (akhlak madzmumah): hidup berfoya-foya (israf dan tabdzir), riya' dan sum'ah, serta takabur dan hasad agar hidup lebih tenteram dan bermanfaat.",
    coverKey: 'pai_x_ganjil_bab3',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas X',
    learningObjectives: [
      "Menjelaskan pengertian serta dalil larangan perilaku berfoya-foya (israf/tabdzir), riya', sum'ah, takabur, dan hasad.",
      'Mengidentifikasi ciri serta dampak buruk kelima penyakit hati tersebut bagi diri sendiri dan masyarakat.',
      'Merumuskan langkah pengendalian diri (mujahadah) untuk mengganti sifat tercela dengan sifat syukur, ikhlas, dan tawadhu.',
      'Membiasakan gaya hidup sederhana, rendah hati, dan tulus dalam beribadah maupun membantu sesama.',
    ],
    summary:
      'Hati manusia ibarat cermin: jika dibiarkan berdebu oleh sifat boros, pamer, sombong, dan iri dengki, cahaya kebaikan akan sulit memantul! Di bab ini, kamu akan belajar mengenali tiga kelompok penyakit hati yang paling sering menghampiri remaja masa kini—berfoya-foya, riya’/sum’ah, serta takabur/hasad—lengkap dengan cara menjauhinya agar hidup terasa lebih ringan dan bermakna.',
    sections: [
      {
        heading: '1. Menghindari Hidup Berfoya-foya (Israf dan Tabdzir)',
        body:
          'Gaya hidup konsumtif kerap membuat seseorang membeli barang demi gengsi, bukan kebutuhan. Islam melarang keras dua sikap berlebihan:\n• Israf: Sikap melampaui batas kewajaran dalam menggunakan harta, waktu, makanan, atau kesenangan (sekalipun untuk hal yang halal).\n• Tabdzir: Menghambur-hamburkan harta untuk hal yang tidak berguna atau mengandung maksiat (Q.S. al-Isra’/17: 27 menyebut pemboros sebagai saudara setan).\n\nPenawarnya: Biasakan hidup sederhana (qana’ah), catat skala prioritas kebutuhan vs keinginan, menabung, dan menyisihkan sebagian uang saku untuk sedekah.',
        highlights: [
          'Israf: Berlebihan Melampaui Batas Wajar',
          'Tabdzir: Menghamburkan Harta Tanpa Manfaat',
          'Penawar: Qana’ah, Hemat & Gemar Berbagi',
        ],
        imageCaption: 'Kesederhanaan menjaga harta tetap berkah sekaligus menumbuhkan empati bagi sesama',
      },
      {
        heading: "2. Menjaga Keikhlasan dari Riya' dan Sum'ah",
        body:
          "Kebaikan besar dapat hangus nilainya apabila niatnya tidak tulus karena Allah Swt. Waspadai dua pencuri pahala ini:\n• Riya’: Melakukan ibadah atau kebaikan dengan maksud ingin dilihat dan dipuji orang lain.\n• Sum’ah: Menceritakan atau memperdengarkan amal kebaikan yang sudah dilakukan agar memperoleh sanjungan maupun popularitas.\n\nPenawarnya: Luruskan niat sebelum, saat, dan sesudah beramal; biasakan memiliki amal kebaikan rahasia yang hanya diketahui dirimu dan Allah Swt.",
        highlights: [
          'Riya’: Beramal Agar Dilihat & Dipuji',
          'Sum’ah: Menceritakan Amal Demi Sanjungan',
          'Penawar: Perbanyak Amal Saleh Tersembunyi',
        ],
        imageCaption: 'Lentera keikhlasan menjaga amal tetap bersinar meski tanpa tepuk tangan manusia',
      },
      {
        heading: '3. Menjauhi Takabur dan Hasad',
        body:
          'Dua penyakit hati ini kerap memutus persaudaraan dan menggerus kedamaian batin:\n• Takabur (Sombong): Merasa diri lebih unggul lalu merendahkan orang lain atau menolak kebenaran—padahal segala kelebihan sejatinya titipan Allah Swt.\n• Hasad (Iri Dengki): Merasa tidak senang melihat nikmat pada orang lain dan berharap nikmat tersebut lenyap darinya.\n\nPenawarnya: Tanamkan tawadhu (rendah hati) dan biasakan mendoakan keberkahan ketika melihat teman berhasil (ucapan masyaallah, tabarakallah).',
        highlights: [
          'Takabur: Merendahkan Orang & Menolak Kebenaran',
          'Hasad: Tidak Suka Nikmat Orang Lain',
          'Penawar: Tawadhu & Ikut Bahagia atas Kebaikan',
        ],
        imageCaption: 'Rendah hati (tawadhu) mengangkat derajat seseorang tanpa perlu merendahkan orang lain',
      },
      {
        heading: '4. Merawat Hati di Era Media Sosial',
        body:
          'Ruang digital memudahkan kita membandingkan hidup dengan orang lain sekaligus menggoda kita untuk memamerkan pencapaian. Kiat sederhana merawat hati:\n• Sebelum mengunggah foto kebaikan atau belanja, tanyakan: "Ini untuk menginspirasi atau sekadar mencari pujian?"\n• Kurangi kebiasaan membanding-bandingkan hidup dengan unggahan orang lain agar terhindar dari hasad.\n• Syukuri nikmat kecil setiap hari dan fokus memperbaiki kualitas diri.',
        highlights: [
          'Tanya Niat Sebelum Mengunggah di Medsos',
          'Hindari Membandingkan Nikmat Orang Lain',
          'Fokus Syukur & Perbaikan Diri Sendiri',
        ],
        imageCaption: 'Kebijaksanaan bermedia sosial membantu menjaga hati tetap bersih dan tenang',
      },
    ],
    artCards: [
      {
        badge: 'Gaya Hidup',
        title: 'Israf & Tabdzir',
        detail: 'Jauhi sikap boros dan berlebihan; utamakan kesederhanaan, hemat, serta berbagi.',
      },
      {
        badge: 'Niat',
        title: "Riya' & Sum'ah",
        detail: 'Jaga keikhlasan hati agar ibadah tidak ternoda keinginan dipuji atau viral.',
      },
      {
        badge: 'Akhlak',
        title: 'Takabur & Hasad',
        detail: 'Tumbuhkan tawadhu dan rasa senang atas keberhasilan teman demi hidup damai.',
      },
    ],
    keyConcepts: [
      { term: 'Israf', definition: 'Perilaku melampaui batas kewajaran dalam membelanjakan harta atau memenuhi keinginan.' },
      { term: 'Tabdzir', definition: 'Pemborosan harta untuk hal yang tidak bermanfaat atau bertentangan dengan syariat.' },
      { term: "Riya'", definition: 'Melakukan amal kebaikan dengan tujuan ingin dilihat dan mendapatkan pujian manusia.' },
      { term: "Sum'ah", definition: 'Menceritakan kebaikan yang telah dilakukan agar orang lain mendengar dan memujinya.' },
      { term: 'Takabur', definition: 'Sifat sombong yang menolak kebenaran dan memandang rendah orang lain.' },
      { term: 'Hasad', definition: 'Rasa iri dengki terhadap nikmat orang lain disertai harapan nikmat itu hilang.' },
    ],
    workedExample:
      'Membedakan Ghibthah (Boleh) vs Hasad (Tercela):\n• Ghibthah (Iri Positif): "Masyaallah, teman saya rajin menghafal Al-Qur’an dan jadi juara. Semoga saya juga dimampukan tekun sepertinya." → Mendorong semangat tanpa merugikan.\n• Hasad (Dengki): "Kesal sekali dia terus yang juara; semoga besok nilainya turun." → Merusak hati dan persaudaraan.',
    reflectionQuestions: [
      'Apa perbedaan mendasar antara israf dan tabdzir dalam kehidupan pelajar sehari-hari?',
      'Bagaimana cara melatih hati agar tetap ikhlas meski kebaikan yang kita lakukan tidak dipuji siapa pun?',
      'Mengapa sikap tawadhu justru membuat seseorang lebih dihormati dibandingkan sikap takabur?',
    ],
    practiceTask:
      'Tulislah tabel "Penawar Penyakit Hati" berisi 5 baris (israf/tabdzir, riya’, sum’ah, takabur, hasad). Pada tiap baris, tuliskan 1 contoh godaan yang mungkin kamu temui di sekolah/media sosial dan 1 aksi nyata sederhana untuk menghindarinya!',
  },

  // =========================================================================
  // BAB 4 — Asuransi, Bank, dan Koperasi Syariah
  // =========================================================================
  {
    id: 'ba-pai-x-ganjil-bab4',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · PAI Kelas X (Ganjil)',
    title: 'Asuransi, Bank, dan Koperasi Syariah untuk Perekonomian Umat',
    bookField: 'Bab 4',
    bookGrade: 'X',
    bookTheme: 'Bab 4 · Fikih Muamalah & Keuangan Syariah',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengenal prinsip transaksi syariah bebas riba, gharar, dan maisir serta memahami mekanisme akad pada asuransi syariah (takaful), bank syariah, dan koperasi syariah.',
    coverKey: 'pai_x_ganjil_bab4',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian serta tujuan fikih muamalah dalam membangun keadilan dan keberkahan ekonomi umat.',
      'Mengidentifikasi tiga larangan utama transaksi dalam Islam: riba, gharar, dan maisir.',
      'Membedakan prinsip kerja asuransi syariah (takaful), perbankan syariah, dan koperasi syariah.',
      'Menguraikan contoh akad populer seperti mudharabah, musyarakah, murabahah, wadi’ah, dan qardh.',
    ],
    summary:
      'Agama Islam tidak hanya mengatur ibadah di masjid, tetapi juga memberi pedoman adil dan berkah saat kita menabung, berdagang, maupun tolong-menolong menghadapi musibah! Di bab ini, kamu akan menjelajahi dunia keuangan syariah modern—asuransi, bank, dan koperasi syariah—yang meniadakan bunga (riba), ketidakjelasan (gharar), dan perjudian (maisir) demi kesejahteraan bersama.',
    sections: [
      {
        heading: '1. Tiga Larangan Utama dalam Transaksi Syariah',
        body:
          'Ekonomi Islam menegakkan asas kerelaan, transparansi, dan keadilan. Karena itu, tiga praktik ini dilarang tegas:\n• Riba: Tambahan atau bunga yang disyaratkan secara zalim dalam transaksi utang-piutang maupun penukaran barang sejenis.\n• Gharar: Ketidakjelasan dalam akad—baik mengenai objek barang, harga, takaran, maupun waktu serah terima—yang berpotensi memicu perselisihan.\n• Maisir: Unsur perjudian atau untung-untungan yang membuat satu pihak memperoleh keuntungan besar di atas kerugian pihak lain.',
        highlights: [
          'Riba: Tambahan / Bunga Utang yang Zalim',
          'Gharar: Ketidakjelasan Objek atau Harga',
          'Maisir: Spekulasi / Unsur Perjudian',
        ],
        imageCaption: 'Transaksi syariah mengedepankan kejujuran, kejelasan akad, dan manfaat dua pihak',
      },
      {
        heading: '2. Asuransi Syariah (Takaful)',
        body:
          'Asuransi syariah (takaful) dibangun di atas semangat tolong-menolong (ta’awun) dalam kebaikan. Peserta menyetorkan dana kontribusi (premi) ke dalam kumpulan dana kebajikan bersama (dana tabarru’)—bukan memindahkan risiko secara jual-beli.\n\nPerbedaan Utama dengan Asuransi Konvensional:\n• Konsep: Sharing of risk (saling menanggung risiko sesama peserta), bukan transfer of risk.\n• Akad: Akad tabarru’ (hibah/tolong-menolong) dan wakalah bil ujrah (perwakilan pengelolaan).\n• Pengelolaan Dana: Hanya diinvestasikan pada sektor halal yang diawasi Dewan Pengawas Syariah (DPS).',
        highlights: [
          'Asas Ta’awun: Saling Menanggung Risiko',
          'Dana Tabarru’ (Kumpulan Dana Kebajikan)',
          'Diawasi Dewan Pengawas Syariah (DPS)',
        ],
        imageCaption: 'Takaful menerjemahkan nilai persaudaraan menjadi perlindungan finansial bersama',
      },
      {
        heading: '3. Perbankan Syariah & Ragam Akad Utamanya',
        body:
          'Bank syariah berperan menghimpun dan menyalurkan dana masyarakat tanpa bunga, melainkan melalui skema bagi hasil, jual beli transparan, atau sewa.\n\nAkad-Akad Utama Bank Syariah:\n• Wadi’ah: Titipan amanah uang (biasa dipakai pada tabungan simpanan tanpa bunga).\n• Mudharabah: Kerja sama modal 100% dari pemilik dana (shahibul maal) dan keahlian usaha dari pengelola (mudharib); keuntungan dibagi sesuai nisbah.\n• Musyarakah: Kerja sama patungan modal dan pengelolaan bersama oleh dua pihak atau lebih.\n• Murabahah: Jual beli barang dengan menyebutkan harga pokok dan margin keuntungan yang disepakati di awal.\n• Qardh: Pinjaman kebajikan tanpa tambahan imbalan.',
        highlights: [
          'Mudharabah: Bagi Hasil (100% Modal vs Pengelola)',
          'Musyarakah: Kerja Sama Patungan Modal',
          'Murabahah: Jual Beli dengan Margin Transparan',
        ],
        imageCaption: 'Bank syariah menggerakkan sektor usaha riil secara transparan dan saling menguntungkan',
      },
      {
        heading: '4. Koperasi Syariah & Perannya bagi Pelajar/Warga',
        body:
          'Koperasi syariah (sering berbentuk KSPPS atau BMT — Baitul Maal wat Tamwil) merupakan lembaga ekonomi kerakyatan berbasis kekeluargaan dan prinsip syariah. Selain menghimpun simpanan dan membiayai usaha mikro secara halal (tamwil), lembaga ini juga mengelola dana sosial zakat, infak, dan sedekah (maal) untuk memberdayakan masyarakat kecil.\n\nDi lingkungan sekolah, siswa dapat mempraktikkan prinsip koperasi syariah lewat kantin kejujuran, koperasi siswa transparan, atau tabungan bersama tanpa bunga.',
        highlights: [
          'BMT: Fungsi Bisnis (Tamwil) & Sosial (Maal)',
          'Menguatkan Usaha Mikro & Ekonomi Warga',
          'Transparan, Kekeluargaan & Bebas Riba',
        ],
        imageCaption: 'Koperasi syariah membantu pelaku usaha kecil tumbuh tanpa jeratan bunga tinggi',
      },
    ],
    artCards: [
      {
        badge: 'Prinsip',
        title: 'Bebas 3 Larangan',
        detail: 'Menolak riba (bunga zalim), gharar (ketidakjelasan), dan maisir (judi/spekulasi).',
      },
      {
        badge: 'Perlindungan',
        title: 'Takaful (Asuransi)',
        detail: 'Gotong royong saling menanggung risiko melalui dana tabarru’ halal dan transparan.',
      },
      {
        badge: 'Akad',
        title: 'Bank & Koperasi',
        detail: 'Skema wadi’ah, mudharabah, musyarakah, murabahah, dan pemberdayaan umat.',
      },
    ],
    keyConcepts: [
      { term: 'Riba', definition: 'Tambahan atau bunga yang diambil secara tidak adil dalam transaksi utang-piutang atau tukar-menukar.' },
      { term: 'Gharar', definition: 'Ketidakpastian atau ketidakjelasan barang, harga, atau syarat akad yang dapat merugikan salah satu pihak.' },
      { term: 'Maisir', definition: 'Aktivitas spekulatif atau perjudian yang menggantungkan keuntungan pada nasib semata.' },
      { term: 'Takaful', definition: 'Sistem asuransi syariah berbasis prinsip saling menolong dan saling menanggung risiko.' },
      { term: 'Mudharabah', definition: 'Akad kerja sama bagi hasil antara pemilik modal penuh dan pengelola usaha profesional.' },
      { term: 'Murabahah', definition: 'Akad jual beli di mana penjual menyebutkan harga beli dan keuntungan yang disepakati bersama.' },
    ],
    workedExample:
      'Simulasi Sederhana Bagi Hasil (Mudharabah):\nSeorang pemilik modal menyetorkan Rp2.000.000 kepada siswa pengelola usaha kue sehat dengan nisbah bagi hasil 40% (pemilik modal) : 60% (pengelola).\nBila keuntungan bersih bulan tersebut Rp500.000:\n• Pemilik modal memperoleh 40% × Rp500.000 = Rp200.000.\n• Pengelola usaha memperoleh 60% × Rp500.000 = Rp300.000.\nAdil karena pembagian didasarkan pada hasil nyata usaha, bukan bunga tetap!',
    reflectionQuestions: [
      'Mengapa praktik gharar (ketidakjelasan barang/harga) dilarang dalam jual beli daring maupun luring?',
      'Apa perbedaan utama akad mudharabah dengan akad murabahah?',
      'Bagaimana cara pelajar memanfaatkan prinsip keuangan syariah untuk mengelola uang saku secara bijak?',
    ],
    practiceTask:
      'Buatlah bagan perbandingan singkat antara transaksi konvensional dan transaksi syariah pada 3 lembaga: (1) Asuransi, (2) Bank, dan (3) Koperasi. Tuliskan pula 1 contoh akad yang cocok digunakan untuk modal usaha kantin sekolah!',
  },

  // =========================================================================
  // BAB 5 — Peran Ulama Penyebar Ajaran Islam di Indonesia
  // =========================================================================
  {
    id: 'ba-pai-x-ganjil-bab5',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 5,
    chapterLabel: 'Bab 5 · PAI Kelas X (Ganjil)',
    title: 'Meneladani Peran Ulama Penyebar Ajaran Islam di Indonesia',
    bookField: 'Bab 5',
    bookGrade: 'X',
    bookTheme: 'Bab 5 · Sejarah Masuk & Dakwah Damai Nusantara',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengulas sejarah masuknya Islam ke Nusantara melalui jalur perdagangan, pernikahan, pendidikan pesantren, serta akulturasi budaya yang damai dan santun.',
    coverKey: 'pai_x_ganjil_bab5',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas X',
    learningObjectives: [
      'Menjelaskan sejarah dan teori-teori masuknya ajaran Islam ke wilayah Nusantara secara damai.',
      'Mengidentifikasi jalur penyebaran Islam: perdagangan, pernikahan, pendidikan pesantren, tasawuf, dan seni-budaya.',
      'Meneladani kegigihan, kebijaksanaan, serta sikap toleran para ulama awal dan Wali Songo dalam berdakwah.',
      'Mengambil inspirasi dakwah santun yang menghargai kearifan lokal untuk kehidupan masyarakat majemuk masa kini.',
    ],
    summary:
      'Islam hadir di Indonesia bukan lewat pedang atau paksaan, melainkan melalui layar kapal dagang yang ramah, pernikahan penuh kasih, ruang belajar pesantren, serta alunan seni budaya yang merangkul hati! Di bab penutup Semester Ganjil ini, kamu akan menelusuri jejak damai para ulama Nusantara dan memetik keteladanan mereka dalam menjaga persatuan bangsa.',
    sections: [
      {
        heading: '1. Jalur Damai Masuknya Islam ke Nusantara',
        body:
          'Sejak abad ke-7 hingga ke-13 Masehi, pelabuhan-pelabuhan Nusantara (seperti Barus, Samudera Pasai, Gresik, dan Banten) menjadi titik temu pedagang dari Arab, Persia, Gujarat, hingga Tiongkok.\n\nLima Saluran Utama Penyebaran Islam:\n• Perdagangan: Pedagang muslim berinteraksi dengan akhlak jujur, ramah, dan terpercaya sehingga memikat masyarakat pesisir.\n• Pernikahan: Terjalin ikatan keluarga antara saudagar/ulama muslim dengan keluarga masyarakat maupun bangsawan lokal.\n• Pendidikan (Pesantren/Surau): Berdiri lembaga pengajaran Al-Qur’an dan ilmu agama yang melahirkan kader ulama pribumi.\n• Tasawuf: Pendekatan spiritual yang lembut dan menyentuh hati masyarakat.\n• Seni & Budaya: Akulturasi tradisi seperti arsitektur masjid atap tumpang, kaligrafi, sastra hikayat, wayang, dan tembang.',
        highlights: [
          'Perdagangan Jujur & Pernikahan Harmonis',
          'Pendidikan Pesantren & Surau Nusantara',
          'Akulturasi Seni & Budaya yang Lembut',
        ],
        imageCaption: 'Kapal niaga dan pesantren pesisir menjadi jembatan masuknya Islam secara damai',
      },
      {
        heading: '2. Pertumbuhan Kerajaan & Pusat Keilmuan Islam',
        body:
          'Seiring meluasnya penerimaan masyarakat, bermunculan kesultanan Islam yang turut melindungi dakwah dan ilmu pengetahuan: Samudera Pasai di Aceh, Demak dan Cirebon di Jawa, Banten, Mataram Islam, Gowa-Tallo di Sulawesi, Ternate-Tidore di Maluku, hingga Kesultanan Banjar di Kalimantan.\n\nPara ulama seperti Hamzah Fansuri, Nuruddin ar-Raniri, Syekh Yusuf al-Makassari, hingga Wali Songo menjadi mercusuar keilmuan sekaligus teladan akhlak moderat.',
        highlights: [
          'Samudera Pasai · Demak · Banten · Gowa-Tallo',
          'Ternate-Tidore · Banjar · Cirebon',
          'Ulama Memadukan Ilmu, Adab & Kepedulian',
        ],
        imageCaption: 'Jaringan ulama lintas pulau memperkuat ukhuwah dan tradisi literasi keagamaan',
      },
      {
        heading: '3. Sikap Santun & Penghargaan terhadap Kearifan Lokal',
        body:
          'Keberhasilan para ulama Nusantara berakar pada metode dakwah yang bijak: tidak menghapus tradisi baik masyarakat secara kasar, melainkan mengisinya dengan nilai tauhid dan budi pekerti.\n\nContoh Akulturasi Positif:\n• Arsitektur masjid tradisional beratap limas tumpang dan menara khas lokal (seperti Masjid Agung Demak dan Menara Kudus).\n• Tembang macapat, syair, dan pertunjukan seni yang membawa pesan akhlak mulia.\n• Semangat gotong royong serta menghormati tetangga dari beragam latar belakang.',
        highlights: [
          'Menghargai Budaya Lokal Tanpa Mengubah Tauhid',
          'Dakwah Ramah Menumbuhkan Rasa Saling Percaya',
          'Contoh: Masjid Demak & Menara Kudus',
        ],
        imageCaption: 'Akulturasi arsitektur masjid mencerminkan keharmonisan Islam dengan budaya Nusantara',
      },
      {
        heading: '4. Meneladani Ulama di Era Modern',
        body:
          'Semangat para ulama masa lalu tetap sangat relevan bagi pelajar masa kini:\n• Jadilah Duta Kebaikan: Tunjukkan keindahan Islam lewat kejujuran, kerendahan hati, prestasi, dan sikap menghormati sesama.\n• Cinta Ilmu & Literasi: Para ulama gemar menulis kitab dan berdiskusi; teruslah rajin membaca dan menyebarkan informasi bermanfaat.\n• Jaga Persatuan (Ukhuwah): Utamakan dialog hangat dan toleransi di tengah masyarakat Indonesia yang majemuk.',
        highlights: [
          'Berakhlak Jujur & Ramah sebagai Teladan',
          'Rajin Membaca, Menulis & Menyebar Ilmu',
          'Merawat Toleransi & Persatuan Bangsa',
        ],
        imageCaption: 'Nilai dakwah damai diteruskan oleh generasi pelajar yang berilmu dan berakhlak mulia',
      },
    ],
    artCards: [
      {
        badge: 'Saluran',
        title: '5 Jalur Damai',
        detail: 'Perdagangan, pernikahan, pendidikan pesantren, tasawuf, serta seni-budaya lokal.',
      },
      {
        badge: 'Jaringan',
        title: 'Ulama Nusantara',
        detail: 'Peran Samudera Pasai, Demak, Banten, Gowa-Tallo, hingga ulama besar lintas pulau.',
      },
      {
        badge: 'Teladan',
        title: 'Santun & Moderat',
        detail: 'Merangkul tradisi baik masyarakat tanpa paksaan serta mengutamakan persatuan.',
      },
    ],
    keyConcepts: [
      { term: 'Akulturasi', definition: 'Perpaduan harmonis dua unsur kebudayaan tanpa menghilangkan identitas asli masing-masing.' },
      { term: 'Pesantren', definition: 'Lembaga pendidikan Islam tradisional di Indonesia tempat membina ilmu agama dan karakter.' },
      { term: 'Tasawuf', definition: 'Pendekatan pendalaman spiritual Islam untuk menyucikan hati dan mendekatkan diri kepada Allah.' },
      { term: 'Moderat (Wasathiyah)', definition: 'Sikap beragama yang adil, seimbang, santun, toleran, dan menjauhi sikap ekstrem.' },
      { term: 'Ukhuwah', definition: 'Semangat persaudaraan, kepedulian, dan kerukunan antarsesama umat maupun sesama warga bangsa.' },
      { term: 'Wali Songo', definition: 'Sembilan tokoh ulama penyebar Islam yang berpengaruh besar di Pulau Jawa dengan metode damai.' },
    ],
    workedExample:
      'Mengapa Jalur Perdagangan Begitu Efektif dalam Penyebaran Islam?\nKarena kejujuran timbangan, ketepatan janji, dan keramahan saudagar muslim menjadi "dakwah dengan perbuatan" (dakwah bil hal) yang langsung disaksikan masyarakat lokal—jauh lebih menyentuh hati dibandingkan sekadar ucapan.',
    reflectionQuestions: [
      'Menurutmu, mengapa Islam dapat berkembang luas di Indonesia secara damai tanpa peperangan?',
      'Berikan contoh akulturasi budaya Islam dengan tradisi lokal yang masih bisa kamu jumpai di daerahmu!',
      'Sikap teladan ulama Nusantara mana yang paling ingin kamu terapkan dalam pergaulan sehari-hari?',
    ],
    practiceTask:
      'Buatlah linimasa (timeline) atau ringkasan profil 1 tokoh ulama penyebar Islam di Nusantara (mis. Maulana Malik Ibrahim, Sunan Kudus, Syekh Yusuf al-Makassari, atau Hamzah Fansuri). Tuliskan asal daerah, media dakwah yang digunakan, serta 2 nilai keteladanan yang relevan bagi pelajar masa kini!',
  },
];
