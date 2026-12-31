import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 5 Buku Bacaan Siswa Bergambar Resmi — Pendidikan Agama Islam Kelas XI Semester Genap
 * Mata Pelajaran: Pendidikan Agama Islam (PAI dan Budi Pekerti)
 * Kelas XI · Fase F · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 6: Menguatkan Kerukunan Melalui Toleransi dan Memelihara Kehidupan Manusia
 * - Bab 7: Menguatkan Iman dengan Menjaga Kehormatan, Ikhlas, Malu, dan Zuhud
 * - Bab 8: Adab Menggunakan Media Sosial
 * - Bab 9: Ketentuan Pernikahan dalam Islam
 * - Bab 10: Peradaban Islam pada Masa Modern
 */
export const PAI_KELAS_XI_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 6 — Toleransi & Memelihara Kehidupan Manusia
  // =========================================================================
  {
    id: 'ba-pai-xi-genap-bab6',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 6,
    chapterLabel: 'Bab 6 · PAI Kelas XI (Genap)',
    title: 'Menguatkan Kerukunan Melalui Toleransi dan Memelihara Kehidupan Manusia',
    bookField: 'Bab 6',
    bookGrade: 'XI',
    bookTheme: 'Bab 6 · Tasamuh & Memuliakan Nyawa Manusia',
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XI Semester Genap — Menelaah pesan toleransi (tasamuh) dalam Q.S. Yunus/10: 40–41 dan kemuliaan nyawa manusia dalam Q.S. al-Ma'idah/5: 32, serta pencegahan kekerasan dan perundungan.",
    coverKey: 'pai_xi_genap_bab6',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XI',
    learningObjectives: [
      'Menelaah terjemahan dan kandungan Q.S. Yunus/10: 40–41 tentang sikap toleransi (tasamuh) dalam masyarakat majemuk.',
      "Menjelaskan pesan Q.S. al-Ma'idah/5: 32 mengenai kemuliaan nyawa manusia dan larangan keras tindak kekerasan.",
      'Membedakan toleransi sosial-kemanusiaan dengan sinkretisme/pencampuradukan akidah ibadah.',
      'Menerapkan sikap kendali ego, anti-perundungan (bullying), dan penyelesaian konflik melalui musyawarah damai.',
    ],
    summary:
      'Hidup di Indonesia yang kaya suku, budaya, dan keyakinan adalah anugerah luar biasa yang perlu dirawat dengan lapang dada. Islam mengajarkan kita untuk teguh dalam iman sekaligus lembut menghormati sesama manusia (tasamuh) dan menjunjung tinggi hak hidup setiap insan! Mari kita dalami pesan damai Q.S. Yunus/10: 40–41 dan Q.S. al-Ma’idah/5: 32 di bab ini.',
    sections: [
      {
        heading: '1. Makna Toleransi (Tasamuh) — Q.S. Yunus/10: 40–41',
        body:
          'Dalam Q.S. Yunus/10: 40–41, Allah Swt. menjelaskan kenyataan bahwa di tengah masyarakat selalu ada keragaman sikap dan keyakinan. Kepada Rasul-Nya, Allah mengajarkan kalimat yang penuh hikmah: "Bagiku pekerjaanku dan bagimu pekerjaanmu; kamu tidak bertanggung jawab terhadap apa yang aku kerjakan, dan aku tidak bertanggung jawab terhadap apa yang kamu kerjakan."\n\nBatas & Keindahan Toleransi Islam:\n• Di ranah sosial-kemanusiaan (kerja sama, tolong-menolong, bertetangga, belajar, dan menolong saat bencana): kita wajib bersikap ramah, adil, dan penuh kasih kepada siapa pun.\n• Di ranah akidah dan peribadatan: saling menghormati hak beribadah masing-masing tanpa memaksa dan tanpa mencampuradukkan keyakinan.',
        highlights: [
          'Hargai Perbedaan Keyakinan & Pendapat',
          'Kerja Sama Sosial Luas untuk Kebaikan Bersama',
          'Kokoh dalam Akidah · Ramah dalam Interaksi',
        ],
        imageCaption: 'Toleransi menumbuhkan kerukunan tulus tanpa mengorbankan keyakinan masing-masing',
      },
      {
        heading: "2. Memelihara Kehidupan Manusia — Q.S. al-Ma'idah/5: 32",
        body:
          "Islam menempatkan nyawa manusia pada derajat sangat tinggi. Q.S. al-Ma’idah/5: 32 menegaskan bahwa barang siapa membunuh satu jiwa tanpa alasan yang benar, seakan-akan ia telah membunuh seluruh manusia. Sebaliknya, barang siapa memelihara kehidupan satu manusia, seakan-akan ia telah memelihara kehidupan seluruh manusia!\n\nMakna Luas Memelihara Kehidupan:\n• Menolak segala bentuk kekerasan, perundungan, dan tawuran.\n• Menjaga keselamatan diri serta orang lain (berkendara tertib, kesehatan lingkungan).\n• Menolong korban bencana, berempati pada teman yang kesusahan, dan menjaga kesehatan mental bersama.",
        highlights: [
          'Menyelamatkan 1 Jiwa ≈ Menyelamatkan Seluruh Manusia',
          'Haram Menyakiti, Membunuh & Merundung Sesama',
          'Peduli Keselamatan Fisik & Mental Bersama',
        ],
        imageCaption: 'Merawat nyawa dan lingkungan bersama adalah wujud kasih sayang universal',
      },
      {
        heading: '3. Mengendalikan Ego & Menolak Perundungan',
        body:
          'Banyak konflik kecil di sekolah meledak menjadi perselisihan karena ego enggan mendengar. Membiasakan tasamuh dalam pergaulan berarti:\n• Tidak mengejek fisik, logat daerah, maupun latar belakang ekonomi teman.\n• Menjadi penengah yang adil saat teman berselisih.\n• Mengedepankan musyawarah terbuka dibandingkan menyebarkan sindiran di belakang layar.',
        highlights: [
          'Jauhi Ejekan Fisik, Suku & Latar Sosial',
          'Selesaikan Konflik Melalui Musyawarah Damai',
          'Hentikan Perundungan Sejak dari Ucapan',
        ],
        imageCaption: 'Lapang dada menerima perbedaan membuat sekolah terasa nyaman bagi semua siswa',
      },
      {
        heading: '4. Wujud Kerukunan dalam Kehidupan Bermasyarakat',
        body:
          'Pelajar kelas XI dapat menjadi pelopor kedamaian di lingkungan sekitar:\n• Gotong royong membersihkan saluran air, taman, atau ruang kelas lintas kelompok.\n• Menghormati teman yang sedang menjalankan ibadah maupun hari besarnya dengan ucapan sopan dan sikap menjaga ketenangan.\n• Ikut menyebarkan pesan persatuan bangsa dan menolak ujaran kebencian.',
        highlights: [
          'Gotong Royong Tanpa Memandang Perbedaan',
          'Jaga Ketenangan Saat Sesama Beribadah',
          'Sebarkan Pesan Damai & Persatuan Bangsa',
        ],
        imageCaption: 'Kerukunan dirawat setiap hari lewat senyuman, keadilan, dan kepedulian nyata',
      },
    ],
    artCards: [
      {
        badge: 'Tasamuh',
        title: 'Q.S. Yunus: 40–41',
        detail: 'Saling menghargai perbedaan keyakinan dan pendapat tanpa paksaan maupun permusuhan.',
      },
      {
        badge: 'Hak Hidup',
        title: "Q.S. al-Ma'idah: 32",
        detail: 'Memuliakan nyawa manusia serta menolak segala bentuk kekerasan dan perundungan.',
      },
      {
        badge: 'Praktik',
        title: 'Musyawarah & Damai',
        detail: 'Kendalikan ego, jaga empati, dan bangun kerja sama sosial yang harmonis.',
      },
    ],
    keyConcepts: [
      { term: 'Tasamuh', definition: 'Sikap toleransi, lapang dada, dan saling menghargai perbedaan keyakinan, pendapat, maupun latar belakang.' },
      { term: 'Musyawarah', definition: 'Pembahasan bersama secara tenang untuk mencari kesepakatan adil tanpa kekerasan.' },
      { term: 'Ukhuwah Insaniyah', definition: 'Persaudaraan sesama umat manusia tanpa membedakan suku, ras, atau agama.' },
      { term: 'Ukhuwah Wathaniyah', definition: 'Persaudaraan sebangsa dan setanah air demi persatuan dan kedamaian Indonesia.' },
      { term: 'Sinkretisme', definition: 'Pencampuradukan ajaran ibadah dua agama berbeda yang tidak sesuai prinsip kemurnian akidah.' },
      { term: 'Empati', definition: 'Kemampuan memahami dan ikut merasakan perasaan atau kesulitan yang dialami orang lain.' },
    ],
    workedExample:
      'Sikap Toleran Saat Diskusi Kelompok:\nKetika teman berbeda pandangan mengusulkan ide baru, dengarkan sampai selesai tanpa memotong, ucapkan terima kasih atas masukannya, lalu timbang kelebihan kedua ide bersama-sama sebelum mengambil keputusan mufakat.',
    reflectionQuestions: [
      'Mengapa menghargai perbedaan tidak berarti harus mengorbankan keyakinan diri sendiri?',
      "Apa pelajaran kemanusiaan terbesar yang kamu tangkap dari Q.S. al-Ma'idah/5: 32?",
      'Langkah konkret apa yang akan kamu lakukan jika melihat teman dikucilkan karena perbedaan latar belakang?',
    ],
    practiceTask:
      'Susunlah "Piagam Kerukunan Kelas" berisi 5 komitmen damai siswa dalam menghargai perbedaan, menolak perundungan, dan menjaga keselamatan bersama, disertai 1 alasan hikmah berdasarkan Q.S. Yunus/10: 40–41 atau Q.S. al-Ma’idah/5: 32!',
  },

  // =========================================================================
  // BAB 7 — Menjaga Kehormatan, Ikhlas, Malu & Zuhud
  // =========================================================================
  {
    id: 'ba-pai-xi-genap-bab7',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 7,
    chapterLabel: 'Bab 7 · PAI Kelas XI (Genap)',
    title: 'Menguatkan Iman dengan Menjaga Kehormatan, Ikhlas, Malu, dan Zuhud',
    bookField: 'Bab 7',
    bookGrade: 'XI',
    bookTheme: "Bab 7 · Muru'ah, Ikhlas, Haya' & Zuhud",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas XI Semester Genap — Memperkuat karakter pribadi muslim melalui empat cabang iman utama: menjaga kehormatan diri (muru'ah), memurnikan niat (ikhlas), rasa malu berbuat salah (haya'), dan sikap zuhud.",
    coverKey: 'pai_xi_genap_bab7',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XI',
    learningObjectives: [
      "Menjelaskan pengertian serta pentingnya menjaga kehormatan diri dan keluarga (muru'ah).",
      'Menguraikan ciri keikhlasan dalam beribadah serta beramal tanpa mengharap pujian manusia.',
      "Memahami peran rasa malu (haya') sebagai benteng batin pencegah perbuatan maksiat dan pelanggaran norma.",
      'Menjelaskan makna zuhud yang benar—tidak diperbudak harta duniawi namun tetap bekerja keras dan bermanfaat.',
    ],
    summary:
      'Di balik ketangguhan seorang muslim terdapat empat permata karakter yang berkilau dari dalam jiwa: menjaga kehormatan diri (muru’ah), hati yang jernih tanpa pamrih (ikhlas), rasa malu yang menahan langkah dari keburukan (haya’), serta kebebasan batin dari perbudakan duniawi (zuhud). Mari kita asah keempat permata ini di bab ini!',
    sections: [
      {
        heading: "1. Menjaga Kehormatan Diri (Muru'ah)",
        body:
          "Muru’ah adalah sikap memelihara harga diri, wibawa, dan kesucian perilaku agar tidak terjatuh pada perbuatan yang merendahkan martabat diri sendiri maupun keluarga.\n\nTiga Ruang Penjagaan Muru’ah:\n• Muru’ah terhadap Diri Sendiri: Menjaga kebersihan, pakaian sopan, tutur kata beradab, dan tidak mengemis/mengeluh murahan.\n• Muru’ah terhadap Sesama: Tidak berkhianat, tidak mempermalukan orang lain, serta menjaga etika pergaulan.\n• Muru’ah terhadap Allah Swt.: Menjauhi perbuatan tercela sekalipun tidak ada satu pun manusia yang melihat.",
        highlights: [
          'Pelihara Martabat Diri & Nama Baik Keluarga',
          'Santun dalam Busana, Tutur Kata & Pergaulan',
          'Teguh Berprinsip Baik Walau Sendirian',
        ],
        imageCaption: "Muru'ah adalah mahkota wibawa yang lahir dari kehormatan sikap sehari-hari",
      },
      {
        heading: '2. Ikhlas: Memurnikan Niat Karena Allah',
        body:
          'Ikhlas berarti membersihkan niat beribadah dan berbuat baik semata-mata mengharap rida Allah Swt.—bukan demi pujian, imbalan, atau popularitas.\n\nTanda Keikhlasan yang Nyata:\n• Tetap tenang dan rajin berbuat baik meski tidak ada yang memuji atau memotret.\n• Tidak merasa sakit hati atau kecewa ketika kebaikan kita tidak dibalas orang yang sama.\n• Tetap konsisten menjalankan tugas dengan mutu terbaik baik saat diawasi maupun tidak.',
        highlights: [
          'Niat Lurus Semata Mengharap Rida Allah',
          'Tidak Rapuh oleh Pujian maupun Celaan',
          'Konsisten Berbuat Baik Tanpa Pamrih',
        ],
        imageCaption: 'Amal kecil yang ikhlas bernilai jauh lebih berat dibandingkan amal besar yang riya',
      },
      {
        heading: "3. Rasa Malu (Haya') sebagai Benteng Iman",
        body:
          "Rasulullah saw. bersabda bahwa rasa malu (haya') adalah bagian tak terpisahkan dari iman dan tidak mendatangkan kecuali kebaikan. Haya’ berbeda dengan minder atau takut tampil untuk kebaikan—haya’ adalah rasa tidak nyaman yang sehat ketika hendak melanggar aturan agama maupun norma sosial.\n\nContoh Haya’ yang Mulia:\n• Malu datang terlambat atau menyontek saat ujian.\n• Malu berkata kotor atau melalaikan kewajiban salat.\n• Malu berpakaian atau mengunggah konten yang melampaui batas kesopanan.",
        highlights: [
          'Beda dari Minder: Haya’ Mencegah Keburukan',
          'Benteng Pribadi dari Dosa & Pelanggaran',
          'Mendorong Tutur Kata & Busana Terhormat',
        ],
        imageCaption: 'Rasa malu yang sehat menjadi penjaga nurani di ruang nyata maupun dunia digital',
      },
      {
        heading: '4. Zuhud yang Benar: Dunia di Tangan, Bukan di Hati',
        body:
          'Banyak yang keliru mengira zuhud berarti harus hidup miskin atau malas bekerja. Sesungguhnya, zuhud adalah sikap batin tidak menjadikan harta, jabatan, dan kemewahan sebagai tujuan utama hidup—melainkan sarana untuk beribadah dan berbagi!\n\nBuktinya, sahabat Nabi seperti Abdurrahman bin Auf dan Utsman bin Affan sangat kaya raya, namun hatinya tetap zuhud: dermawan, tidak sombong, dan tidak gelisah ketika hartanya disedekahkan untuk umat.',
        highlights: [
          'Bukan Malas/Miskin, Melainkan Bebas dari Rakus',
          'Letakkan Dunia di Tangan, Akhirat di Hati',
          'Bekerja Keras untuk Berbagi Lebih Luas',
        ],
        imageCaption: 'Sikap zuhud menjadikan seseorang merdeka dari keserakahan dan gaya hidup pamer',
      },
    ],
    artCards: [
      {
        badge: 'Wibawa',
        title: "Muru'ah & Haya'",
        detail: 'Menjaga kehormatan pribadi serta menumbuhkan rasa malu saat hendak berbuat salah.',
      },
      {
        badge: 'Niat',
        title: 'Ikhlas Murni',
        detail: 'Beramal tenang karena Allah tanpa bergantung pada tepuk tangan maupun balasan.',
      },
      {
        badge: 'Merdeka',
        title: 'Zuhud Produktif',
        detail: 'Tetap tekun berkarya dan berprestasi tanpa membiarkan harta memperbudak hati.',
      },
    ],
    keyConcepts: [
      { term: "Muru'ah", definition: 'Sikap menjaga kehormatan, kesucian jiwa, dan keluhuran budi pekerti diri serta keluarga.' },
      { term: 'Ikhlas', definition: 'Kemurnian niat beribadah dan berbuat baik semata-mata karena Allah Swt.' },
      { term: "Haya'", definition: 'Rasa malu positif yang menahan diri dari perbuatan dosa, kasar, dan melanggar norma.' },
      { term: 'Zuhud', definition: 'Sikap tidak terpikat berlebihan oleh kemewahan dunia dan menjadikannya sarana menuju akhirat.' },
      { term: 'Rida Allah', definition: 'Penerimaan dan kasih sayang Allah Swt. sebagai tujuan tertinggi setiap amal seorang muslim.' },
      { term: 'Dermawan', definition: 'Sifat ringan tangan gemar berbagi harta atau bantuan kepada yang membutuhkan.' },
    ],
    workedExample:
      'Membedakan Haya’ (Malu Iman) vs Minder (Kurang Percaya Diri):\n• Minder (Perlu Dilatih): "Saya malu maju presentasi karena takut salah ngomong."\n• Haya’ (Perlu Dijaga): "Saya malu jika maju presentasi memakai hasil menyalin tugas teman tanpa belajar sendiri."',
    reflectionQuestions: [
      'Mengapa seseorang bisa tampak sukses secara materi tetapi tetap tidak memiliki jiwa zuhud?',
      'Bagaimana cara melatih keikhlasan ketika membantu kegiatan sosial atau membersihkan kelas?',
      'Apa perbedaan nyata antara rasa malu yang positif (haya’) dan sikap rendah diri (minder)?',
    ],
    practiceTask:
      "Tulislah catatan refleksi \"4 Permata Karakter Kelas XI\": beri masing-masing 1 contoh nyata di lingkungan sekolah untuk muru'ah, ikhlas, haya', dan zuhud beserta rencana pembiasaanmu selama 1 bulan ke depan!",
  },

  // =========================================================================
  // BAB 8 — Adab Menggunakan Media Sosial
  // =========================================================================
  {
    id: 'ba-pai-xi-genap-bab8',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 8,
    chapterLabel: 'Bab 8 · PAI Kelas XI (Genap)',
    title: 'Adab Menggunakan Media Sosial',
    bookField: 'Bab 8',
    bookGrade: 'XI',
    bookTheme: 'Bab 8 · Tabayyun, Etika Digital & Konten Positif',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Mengaitkan nilai akhlak Islam dengan ruang digital: kewajiban tabayyun cegah hoaks, kesantunan berkomentar, tanggung jawab hukum & akhirat, serta berkarya konten positif.',
    coverKey: 'pai_xi_genap_bab8',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XI',
    learningObjectives: [
      'Menjelaskan kewajiban tabayyun (verifikasi berita) berdasarkan Q.S. al-Hujurat/49: 6 agar terhindar dari fitnah dan hoaks.',
      'Menganalisis pertanggungjawaban moral, hukum negara, dan akhirat atas setiap unggahan serta komentar digital.',
      'Menerapkan adab kesantunan komunikasi di media sosial tanpa ujaran kebencian maupun perundungan siber.',
      'Memanfaatkan media sosial sebagai sarana berbagi ilmu, dakwah kreatif, dan menebar manfaat luas.',
    ],
    summary:
      'Setiap jari yang menekan tombol "kirim" atau "bagikan" meninggalkan jejak panjang—bukan hanya di layar ponsel, melainkan juga dalam catatan amal di hadapan Allah Swt.! Di bab ini, kamu akan mempelajari adab bermedia sosial ala muslim cerdas: teliti memeriksa berita (tabayyun), santun menjaga komentar, sadar tanggung jawab hukum, dan aktif memproduksi konten yang mencerahkan.',
    sections: [
      {
        heading: '1. Kewajiban Tabayyun (Q.S. al-Hujurat/49: 6)',
        body:
          'Allah Swt. berpesan agar apabila seseorang datang membawa suatu berita, kita wajib meneliti kebenarannya terlebih dahulu (tabayyun) supaya tidak menimpakan musibah atau fitnah kepada orang yang tidak bersalah akibat ketidaktahuan.\n\nChecklist Tabayyun Sebelum "Bagikan":\n• Cek Sumber: Apakah berasal dari lembaga resmi/media kredibel atau akun anonim?\n• Cek Judul vs Isi: Jangan tertipu judul sensasional (clickbait).\n• Cek Tanggal & Konteks: Banyak foto/video lama diunggah ulang dengan keterangan keliru.\n• Cek Manfaat: Jika pun benar, apakah pantas dan bermanfaat untuk disebarluaskan?',
        highlights: [
          'Tabayyun: Periksa Sebelum Membagikan',
          'Hindari Fitnah & Berita Bohong (Hoaks)',
          'Tanya: Benar? Bermanfaat? Baik?',
        ],
        imageCaption: 'Sikap tabayyun melindungi ruang digital dari kepanikan, gosip, dan fitnah keji',
      },
      {
        heading: '2. Kesantunan & Pertanggungjawaban Digital',
        body:
          'Apa yang tertulis di kolom komentar mencerminkan akhlak asli kita. Ingat tiga lapis tanggung jawab setiap unggahan:\n• Tanggung Jawab di Hadapan Allah Swt.: Q.S. Qaf/50: 18 menegaskan tiada satu ucapan pun yang terucap melainkan ada malaikat pengawas yang mencatatnya.\n• Tanggung Jawab Sosial: Komentar kasar, ejekan fisik, atau ujaran kebencian dapat melukai mental korban.\n• Tanggung Jawab Hukum Negara: Fitnah, pencemaran nama baik, dan penyebaran hoaks diatur tegas oleh hukum Indonesia (UU ITE).',
        highlights: [
          'Setiap Ketikan Dicatat oleh Malaikat',
          'Hindari Ujaran Kebencian & Cyberbullying',
          'Sadari Konsekuensi Hukum Negara (UU ITE)',
        ],
        imageCaption: 'Menulis dengan santun menjaga kehormatan diri sekaligus keselamatan dari jerat hukum',
      },
      {
        heading: '3. Menjaga Privasi & Batas Waktu Layar',
        body:
          'Pengguna media sosial yang bijak juga pandai melindungi diri sendiri:\n• Jangan mengunggah data sensitif (alamat rumah, nomor KTP/kartu pelajar, jadwal bepergian lengkap, atau kata sandi).\n• Jangan membagikan foto orang lain tanpa izin pemiliknya.\n• Kelola waktu layar (screen time) agar tidak melalaikan salat, belajar, istirahat, serta obrolan hangat bersama keluarga di rumah.',
        highlights: [
          'Lindungi Data Pribadi & Foto Tanpa Izin',
          'Atur Waktu Layar Agar Tidak Lalai Kewajiban',
          'Utamakan Interaksi Nyata Bersama Keluarga',
        ],
        imageCaption: 'Disiplin digital menjaga keseimbangan antara dunia maya dan kehidupan nyata',
      },
      {
        heading: '4. Menebar Konten Positif & Jariyah Digital',
        body:
          'Media sosial dapat berubah menjadi ladang pahala jariyah bila dipakai dengan niat baik! Pelajar dapat membagikan:\n• Ringkasan pelajaran, tips belajar efektif, atau ulasan buku bermanfaat.\n• Poster kampanye lingkungan, literasi, anti-perundungan, dan ajakan kebaikan.\n• Kisah inspiratif, karya seni islami, atau dokumentasi aksi sosial sekolah.',
        highlights: [
          'Jadikan Medsos Ladang Ilmu & Jariyah Digital',
          'Kreatif Membuat Ringkasan & Poster Edukatif',
          'Bangun Jejak Digital yang Membanggakan',
        ],
        imageCaption: 'Konten bermanfaat yang terus menginspirasi menjadi amal kebaikan yang mengalir',
      },
    ],
    artCards: [
      {
        badge: 'Verifikasi',
        title: 'Tabayyun Digital',
        detail: 'Periksa sumber, tanggal, konteks, dan manfaat sebelum meneruskan informasi.',
      },
      {
        badge: 'Adab',
        title: 'Tanggung Jawab',
        detail: 'Setiap unggahan dan komentar dipertanggungjawabkan di hadapan Allah dan hukum.',
      },
      {
        badge: 'Karya',
        title: 'Konten Positif',
        detail: 'Manfaatkan ruang digital untuk berbagi ilmu, motivasi, dan dakwah yang ramah.',
      },
    ],
    keyConcepts: [
      { term: 'Tabayyun', definition: 'Upaya meneliti dan memastikan kebenaran suatu berita sebelum mempercayai atau menyebarkannya.' },
      { term: 'Hoaks', definition: 'Informasi bohong atau rekayasa yang disebarkan seolah-olah fakta untuk menyesatkan pembaca.' },
      { term: 'Jejak Digital', definition: 'Rekaman unggahan, komentar, dan aktivitas daring yang tersimpan dan dapat ditelusuri kembali.' },
      { term: 'Ujaran Kebencian', definition: 'Perkataan atau tulisan yang menyerang, merendahkan, atau memicu permusuhan terhadap pihak lain.' },
      { term: 'Amal Jariyah Digital', definition: 'Konten ilmu atau kebaikan di internet yang terus memberi manfaat dan pahala selama diakses orang.' },
      { term: 'Privasi Daring', definition: 'Perlindungan terhadap data dan informasi pribadi agar tidak disalahgunakan pihak lain.' },
    ],
    workedExample:
      'Uji "3 Saringan" Sebelum Berkomentar atau Mengunggah:\n1. Apakah ini BENAR (sudah tabayyun)?\n2. Apakah ini BAIK & SANTUN (tidak menyakiti/menghina)?\n3. Apakah ini BERMANFAAT (menambah ilmu/semangat)?\nJika belum memenuhi ketiganya, lebih baik urungkan menekan tombol kirim.',
    reflectionQuestions: [
      'Pernahkah kamu menemui berita viral yang ternyata tidak benar? Bagaimana caramu menyadarinya?',
      'Mengapa kesantunan di kolom komentar sama pentingnya dengan kesantunan saat bertemu langsung?',
      'Konten positif apa yang paling ingin kamu mulai bagikan untuk membangun jejak digital baik?',
    ],
    practiceTask:
      'Rancanglah 1 konsep konten edukatif/dakwah ringan (berupa desain poster atau naskah carousel 4 slide) bertema "Adab Bermedia Sosial Pelajar Muslim", lengkap dengan minimal 1 pesan tabayyun dan ajakan berkomentar santun!',
  },

  // =========================================================================
  // BAB 9 — Ketentuan Pernikahan dalam Islam
  // =========================================================================
  {
    id: 'ba-pai-xi-genap-bab9',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 9,
    chapterLabel: 'Bab 9 · PAI Kelas XI (Genap)',
    title: 'Ketentuan Pernikahan dalam Islam',
    bookField: 'Bab 9',
    bookGrade: 'XI',
    bookTheme: 'Bab 9 · Fikih Munakahat & Keluarga Sakinah',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Wawasan fikih munakahat tentang rukun dan syarat sah nikah, daftar mahram dan halangan nikah, hak serta kewajiban suami istri, dan hikmah keluarga sakinah mawaddah wa rahmah.',
    coverKey: 'pai_xi_genap_bab9',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XI',
    learningObjectives: [
      'Menjelaskan pengertian, tujuan, dan landasan hukum pernikahan dalam Islam serta pencatatan resmi negara.',
      'Menyebutkan lima rukun nikah dan syarat sahnya (calon mempelai, wali, dua saksi, serta ijab kabul).',
      'Mengidentifikasi kategori mahram (orang yang haram dinikahi) karena keturunan, persusuan, dan perkawinan.',
      'Menguraikan hak, kewajiban, dan hikmah pernikahan dalam membangun keluarga sakinah, mawaddah, wa rahmah.',
    ],
    summary:
      'Pernikahan dalam Islam bukan sekadar acara meriah, melainkan ikatan suci nan kokoh (mitsaqan ghalizha) untuk membangun rumah tangga yang tenteram, penuh cinta, dan berkah sepanjang masa! Sebagai wawasan masa depan yang sah menurut agama maupun negara, mari kita pahami ketentuan fikih munakahat secara jernih dan bertanggung jawab di bab ini.',
    sections: [
      {
        heading: '1. Makna & Lima Rukun Sah Pernikahan',
        body:
          'Pernikahan (munakahat) adalah akad suci yang menghalalkan hubungan lahir batin antara seorang laki-laki dan seorang perempuan untuk membentuk keluarga yang sakinah, mawaddah, wa rahmah.\n\nLima Rukun Nikah yang Wajib Terpenuhi:\n1. Calon Suami (beragama Islam, bukan mahram, tidak sedang ihram, dan tidak terpaksa).\n2. Calon Istri (beragama Islam, bukan mahram, tidak dalam masa iddah/ikatan nikah).\n3. Wali Nikah (laki-laki muslim yang adil dan memiliki hak perwalian sesuai urutan nasab/wali hakim).\n4. Dua Orang Saksi (laki-laki, muslim, balig, berakal, adil, serta menyaksikan langsung akad).\n5. Ijab dan Kabul (ucapan penyerahan wali dan penerimaan calon suami secara jelas dan berurutan).\n\nPencatatan Resmi: Di Indonesia, pernikahan dicatatkan secara sah di Kantor Urusan Agama (KUA) sesuai ketentuan usia dan hukum negara demi menjamin perlindungan hukum keluarga dan anak.',
        highlights: [
          '5 Rukun: Mempelai · Wali · 2 Saksi · Ijab Kabul',
          'Mitsaqan Ghalizha: Perjanjian yang Sangat Kokoh',
          'Wajib Dicatatkan Resmi di KUA (Hukum Negara)',
        ],
        imageCaption: 'Akad nikah yang sah dan tercatat melindungi hak serta kehormatan keluarga',
      },
      {
        heading: '2. Mahram & Halangan Pernikahan',
        body:
          'Mahram adalah orang-orang yang haram dinikahi menurut syariat Islam. Tiga sebab utama kemahraman selamanya (mu’abbad):\n• Sebab Keturunan (Nasab): Ibu, nenek, anak perempuan, saudara perempuan kandung/seayah/seibu, bibi dari ayah/ibu, dan keponakan.\n• Sebab Persusuan (Radha’ah): Ibu susuan serta saudara sepersusuan sesuai syarat fikih.\n• Sebab Perkawinan (Mushaharah): Ibu mertua, anak tiri (bila sudah bergaul dengan ibunya), menantu, dan ibu tiri.\n\nSelain itu, terdapat larangan sementara (ghairu mu’abbad) seperti menikahi saudara kandung istri sekaligus saat pernikahan masih berjalan atau perempuan dalam masa iddah.',
        highlights: [
          'Nasab (Keturunan) · Radha’ah (Persusuan)',
          'Mushaharah (Hubungan Perkawinan)',
          'Menjaga Keharmonisan & Kesucian Keluarga',
        ],
        imageCaption: 'Pemahaman tentang mahram menjaga adab dan kesucian struktur kekerabatan',
      },
      {
        heading: '3. Hak, Kewajiban & Kemitraan Suami Istri',
        body:
          'Rumah tangga harmonis berdiri di atas prinsip saling melengkapi dan bermusyawarah (mu’asyarah bil ma’ruf):\n• Kewajiban Bersama: Saling menghormati, menjaga rahasia dan kehormatan rumah tangga, berbuat baik kepada kedua keluarga besar, serta mendidik anak penuh kasih.\n• Tanggung Jawab Utama Suami: Memimpin dengan bijaksana, memberi nafkah lahir yang halal dan layak, serta membimbing agama keluarga.\n• Tanggung Jawab Utama Istri: Menjaga kehormatan diri dan amanah rumah tangga, mendukung pasangan dengan kebaikan, serta bekerja sama merawat keluarga.',
        highlights: [
          "Mu'asyarah bil Ma'ruf: Pergaulan yang Baik",
          'Saling Menghormati, Amanah & Bermusyawarah',
          'Kerja Sama Mendidik Generasi Berakhlak',
        ],
        imageCaption: 'Keluarga bahagia tumbuh dari kerja sama, komunikasi hangat, dan saling menghargai',
      },
      {
        heading: '4. Hikmah Keluarga Sakinah, Mawaddah, wa Rahmah',
        body:
          'Melalui Q.S. ar-Rum/30: 21, Allah Swt. melukiskan tiga buah indah pernikahan yang terjaga:\n• Sakinah: Ketenangan hati dan rasa aman di dalam rumah.\n• Mawaddah: Rasa cinta dan kasih sayang yang tulus.\n• Rahmah: Kepedulian lembut dan kesetiaan saling menjaga sepanjang usia.\n\nSelain itu, pernikahan melestarikan keturunan yang sah, menumbuhkan tanggung jawab dewasa, serta memperluas jalinan silaturahmi antar dua keluarga besar.',
        highlights: [
          'Sakinah (Tenang) · Mawaddah (Cinta)',
          'Rahmah (Kasih Sayang Sepanjang Hayat)',
          'Persiapan Ilmu & Kematangan Sejak Muda',
        ],
        imageCaption: 'Kematangan iman, ilmu, dan akhlak menjadi bekal terbaik membangun keluarga kelak',
      },
    ],
    artCards: [
      {
        badge: 'Rukun',
        title: '5 Syarat Utama',
        detail: 'Calon suami, calon istri, wali nikah, dua saksi adil, serta ijab dan kabul yang sah.',
      },
      {
        badge: 'Batasan',
        title: 'Kategori Mahram',
        detail: 'Larangan menikah karena keturunan, persusuan (radha’ah), serta perkawinan (mushaharah).',
      },
      {
        badge: 'Tujuan',
        title: 'Samara (Q.S. ar-Rum: 21)',
        detail: 'Mewujudkan rumah tangga sakinah, mawaddah, wa rahmah yang sah agama & negara.',
      },
    ],
    keyConcepts: [
      { term: 'Mitsaqan Ghalizha', definition: 'Perjanjian suci nan kokoh antara suami istri di hadapan Allah Swt. dalam akad nikah.' },
      { term: 'Ijab Kabul', definition: 'Ucapan penyerahan oleh wali dan penerimaan oleh calon suami yang menjadi inti akad nikah.' },
      { term: 'Mahram', definition: 'Orang-orang yang dilarang dinikahi karena hubungan keturunan, persusuan, atau perkawinan.' },
      { term: 'Sakinah', definition: 'Suasana ketenangan, ketenteraman, dan rasa aman di dalam kehidupan rumah tangga.' },
      { term: 'Mawaddah wa Rahmah', definition: 'Rasa cinta tulus serta kasih sayang penuh kepedulian yang menguatkan pasangan.' },
      { term: 'KUA', definition: 'Kantor Urusan Agama; lembaga resmi negara pencatat pernikahan umat Islam di Indonesia.' },
    ],
    workedExample:
      'Mengapa Pencatatan Pernikahan di KUA Sangat Penting?\nSelain sah secara rukun agama, akta nikah resmi negara melindungi hak istri dan suami, memastikan kejelasan status hukum serta akta kelahiran anak, dan mencegah masalah waris maupun administrasi di masa depan.',
    reflectionQuestions: [
      'Sebutkan lima rukun nikah dalam Islam beserta peran penting dua orang saksi!',
      'Mengapa kematangan emosi, tanggung jawab, dan kesiapan ilmu penting dipersiapkan sejak masa muda?',
      'Bagaimana cara mewujudkan prinsip musyawarah (mu’asyarah bil ma’ruf) dalam keluarga?',
    ],
    practiceTask:
      'Buatlah peta konsep rapi berjudul "Bekal Memahami Pernikahan dalam Islam" yang memuat tiga cabang utama: (1) 5 Rukun Nikah, (2) 3 Sebab Mahram beserta contohnya, dan (3) makna Sakinah, Mawaddah, wa Rahmah!',
  },

  // =========================================================================
  // BAB 10 — Peradaban Islam pada Masa Modern
  // =========================================================================
  {
    id: 'ba-pai-xi-genap-bab10',
    subjectName: 'Pendidikan Agama Islam',
    chapterNumber: 10,
    chapterLabel: 'Bab 10 · PAI Kelas XI (Genap)',
    title: 'Peradaban Islam pada Masa Modern',
    bookField: 'Bab 10',
    bookGrade: 'XI',
    bookTheme: 'Bab 10 · Kebangkitan, Pembaru & Peran Pemuda',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Genap — Menelusuri kebangkitan peradaban Islam sejak abad ke-18, gagasan tokoh pembaru dunia hingga Indonesia, dan pelajaran penguasaan iptek tanpa kehilangan jati diri keislaman.',
    coverKey: 'pai_xi_genap_bab10',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Pendidikan Agama Islam Kelas XI',
    learningObjectives: [
      'Menjelaskan latar belakang munculnya gerakan pembaruan (tajdid) dunia Islam sejak abad ke-18 Masehi.',
      'Mengidentifikasi tokoh pembaru Islam berpengaruh (Muhammad bin Abdul Wahhab, Jamaluddin al-Afghani, Muhammad Abduh, Rasyid Rida) dan pembaruan di Indonesia.',
      'Menganalisis nilai positif keterbukaan terhadap ilmu pengetahuan modern yang tetap berakar pada tauhid dan akhlak.',
      'Mengambil pelajaran nyata bagi generasi muda untuk berprestasi di era global tanpa kehilangan jati diri muslim Indonesia.',
    ],
    summary:
      'Setelah mengalami masa kejayaan sains berabad-abad, dunia Islam sempat tertinggal pada abad ke-18 akibat kemunduran pendidikan dan penjajahan Barat. Namun kesadaran untuk bangkit tidak pernah padam! Di bab penutup kelas XI ini, kamu akan menelusuri gelombang pembaruan (tajdid) dari Timur Tengah hingga Nusantara agar siap menjadi generasi pembangun peradaban masa depan.',
    sections: [
      {
        heading: '1. Latar Belakang Kebangkitan Dunia Islam (Abad ke-18–20)',
        body:
          'Memasuki abad ke-18 Masehi, banyak wilayah Islam mengalami kemunduran internal—seperti melemahnya tradisi riset, kejumudan berpikir, serta perpecahan politik—di saat negara-negara Eropa melonjak berkat Revolusi Industri dan kemudian melakukan kolonialisme.\n\nKesadaran Baru Muncul: Para ulama dan cendekiawan menyadari bahwa umat Islam harus kembali kepada kemurnian Al-Qur’an dan Sunah sekaligus membuka pintu pemikiran rasional (ijtihad) serta penguasaan sains modern agar mampu bangkit bermartabat.',
        highlights: [
          'Tantangan: Kemunduran Riset & Kolonialisme Barat',
          'Kunci Bangkit: Tajdid, Ijtihad & Pendidikan Modern',
          'Menyatukan Nilai Iman dengan Kemajuan Zaman',
        ],
        imageCaption: 'Kesadaran kritis mendorong kebangkitan pendidikan dan literasi di dunia Islam modern',
      },
      {
        heading: '2. Gagasan Tokoh-Tokoh Pembaru Islam Dunia',
        body:
          'Empat tokoh besar yang mewarnai arus pembaruan dunia Islam modern:\n• Muhammad bin Abdul Wahhab (1703–1792): Menekankan pemurnian akidah tauhid dan meninggalkan takhayul.\n• Jamaluddin al-Afghani (1838–1897): Mendorong persatuan dunia Islam (Pan-Islamisme), keberanian melawan penjajahan, dan kebangkitan politik-pendidikan.\n• Muhammad Abduh (1849–1905): Pembaru pendidikan di Mesir (Al-Azhar) yang memadukan ilmu agama dengan sains modern serta menekankan peran akal.\n• Muhammad Rasyid Rida (1865–1935): Murid Abduh yang menyebarkan gagasan pembaruan lewat jurnal terkenal Al-Manar dan mendorong kemajuan umat di berbagai negara.',
        highlights: [
          'Al-Afghani: Persatuan & Lawan Penjajahan',
          'Muhammad Abduh: Modernisasi Pendidikan & Akal',
          'Rasyid Rida: Penyebar Gagasan Lewat Al-Manar',
        ],
        imageCaption: 'Diskusi dan publikasi jurnal mempercepat arus kebangkitan intelektual lintas negara',
      },
      {
        heading: '3. Gelombang Pembaruan Islam di Indonesia',
        body:
          'Semangat pembaruan turut bersemi kuat di Nusantara melalui lahirnya organisasi pendidikan, sosial, dan kebangsaan:\n• Muhammadiyah (1912, KH. Ahmad Dahlan): Mengembangkan sekolah modern, rumah sakit, panti asuhan, dan pencerahan umat.\n• Nahdlatul Ulama / NU (1926, KH. Hasyim Asy’ari): Mengokohkan tradisi keilmuan pesantren, akhlak moderat, dan persatuan nasional.\n• Sarekat Islam, Persis, Al-Irsyad, Perti, Nahdlatul Wathan, dan lainnya: Bersama-sama mencerdaskan rakyat serta mengobarkan semangat kemerdekaan.',
        highlights: [
          'Sekolah Modern, Pesantren & Rumah Sakit',
          'Karya Nyata Pendidikan, Kesehatan & Sosial',
          'Menguatkan Persatuan Menuju Kemerdekaan',
        ],
        imageCaption: 'Organisasi Islam Indonesia mengubah semangat pembaruan menjadi amal nyata bagi bangsa',
      },
      {
        heading: '4. Pelajaran Berharga bagi Generasi Muda',
        body:
          'Apa pesan utama peradaban Islam modern untuk pelajar SMA hari ini?\n• Kuasai Iptek & Bahasa Asing: Jangan takut bersaing di bidang sains, teknologi digital, dan kewirausahaan global.\n• Pegang Teguh Jati Diri: Kemajuan tidak berarti meniru gaya hidup buruk; tetap jaga kejujuran, salat, adab orang tua, dan keramahan Indonesia.\n• Jadilah Pembawa Solusi: Warisi semangat mendirikan sekolah, jurnal, atau karya sosial yang mengangkat kualitas masyarakat sekitar.',
        highlights: [
          'Unggul Sains & Teknologi di Kancah Global',
          'Tetap Berakar pada Iman, Adab & Budaya',
          'Hadirkan Karya Nyata bagi Lingkungan & Bangsa',
        ],
        imageCaption: 'Generasi muda memadukan warisan luhur keislaman dengan inovasi masa depan yang cerah',
      },
    ],
    artCards: [
      {
        badge: 'Sejarah',
        title: 'Latar Kebangkitan',
        detail: 'Kesadaran mengatasi kemunduran pendidikan dan penjajahan melalui tajdid sejak abad ke-18.',
      },
      {
        badge: 'Tokoh',
        title: 'Pembaru Dunia & RI',
        detail: 'Dari Al-Afghani, Abduh, dan Rasyid Rida hingga KH. Ahmad Dahlan & KH. Hasyim Asy’ari.',
      },
      {
        badge: 'Masa Depan',
        title: 'Iman + Inovasi',
        detail: 'Menguasai iptek modern tanpa kehilangan jati diri akhlak dan keislaman.',
      },
    ],
    keyConcepts: [
      { term: 'Tajdid', definition: 'Gerakan pembaruan pemahaman dan praktik sosial-pendidikan agar relevan tanpa meninggalkan ajaran dasar.' },
      { term: 'Ijtihad', definition: 'Pengerahan segenap kemampuan akal secara ilmiah untuk merumuskan solusi hukum persoalan baru.' },
      { term: 'Kolonialisme', definition: 'Penguasaan suatu bangsa atas wilayah dan sumber daya bangsa lain melalui penjajahan.' },
      { term: 'Al-Manar', definition: 'Majalah atau jurnal pembaruan Islam berpengaruh yang diterbitkan Rasyid Rida dan Muhammad Abduh.' },
      { term: 'Modernisasi Pendidikan', definition: 'Pembaruan kurikulum, metode belajar, dan kelembagaan agar memadukan ilmu agama dan sains umum.' },
      { term: 'Jati Diri Muslim', definition: 'Keteguhan memegang nilai tauhid, akhlak mulia, serta identitas budaya di tengah perkembangan zaman.' },
    ],
    workedExample:
      'Menghubungkan Gagasan Muhammad Abduh dengan Pelajar SMA Masa Kini:\nSekolah yang mengajarkan fisika, informatika, bahasa Inggris sekaligus PAI dan akhlak mulia merupakan wujud nyata cita-cita pembaruan pendidikan modern—mencetak generasi cerdas sekaligus berhati bersih.',
    reflectionQuestions: [
      'Menurutmu, mengapa lembaga pendidikan selalu menjadi pintu utama dalam setiap kebangkitan peradaban?',
      'Organisasi sosial/pendidikan Islam apa di daerahmu yang paling terlihat manfaatnya bagi masyarakat?',
      'Bagaimana cara tetap percaya diri menjadi muslim berakhlak di tengah tren global masa kini?',
    ],
    practiceTask:
      'Buatlah tabel ringkasan berisi 4 tokoh pembaru Islam (2 tokoh dunia dan 2 tokoh Indonesia). Cantumkan nama tokoh, gagasan utama pembaruannya, karya atau organisasi yang didirikan, serta 1 pelajaran yang relevan untuk generasi muda masa kini!',
  },
];
