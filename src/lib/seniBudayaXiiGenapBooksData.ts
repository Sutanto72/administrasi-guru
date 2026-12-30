import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Seni Budaya Kelas XII Semester Genap
 * Mata Pelajaran: Seni Budaya
 * Kelas XII · Fase F · Semester Genap · SMAN 2 Buay Bahuga
 *
 * Berfokus pada apresiasi, kritik seni, kreasi tingkat lanjut, serta evaluasi
 * pameran atau pergelaran karya di empat cabang seni utama:
 * 1. Seni Rupa   — Pameran & Kritik Karya Seni Rupa
 * 2. Seni Musik  — Komposisi, Pertunjukan & Ulasan Musik Kreasi
 * 3. Seni Tari   — Evaluasi Rancangan Pergelaran & Kritik Tari
 * 4. Seni Teater — Pergelaran & Kritik Teater
 */
export const SENI_BUDAYA_KELAS_XII_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. SENI RUPA — Pameran & Kritik Karya Seni Rupa (Kelas XII Genap)
  // =========================================================================
  {
    id: 'ba-seni-budaya-xii-genap-rupa',
    subjectName: 'Seni Budaya',
    chapterNumber: 5,
    chapterLabel: 'Buku 1 · Seni Rupa XII (Genap)',
    title: 'Pameran Karya & Kritik Seni Rupa Modern–Kontemporer',
    bookField: 'Seni Rupa',
    bookGrade: 'XII',
    bookTheme: 'Pameran & Kritik Karya Seni Rupa',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Mengenal tujuan, manfaat, dan persiapan pameran sekolah sebagai sarana komunikasi visual, tokoh seni rupa, serta penulisan kritik deskriptif, interpretatif, dan evaluatif.',
    coverKey: 'seni_rupa_xii_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XII',
    learningObjectives: [
      'Menjelaskan tujuan, manfaat, dan fungsi pameran seni rupa sebagai sarana komunikasi visual dan apresiasi publik.',
      'Merancang dan mempersiapkan tahapan pameran seni rupa sekolah secara terstruktur (kepanitiaan, kurasi, tata ruang, dan publikasi).',
      'Menganalisis simbol, jenis, fungsi, nilai estetis karya, serta mengenal kontribusi tokoh seni rupa Indonesia dan dunia.',
      'Menyusun tulisan kritik karya seni rupa secara objektif meliputi tahap deskriptif, interpretatif, dan evaluatif.',
    ],
    summary:
      'Karya seni rupa akan mencapai makna terbaiknya ketika dipertemukan langsung dengan publik dalam sebuah pameran! Di semester genap ini, kamu belajar mengubah ruang kelas atau aula menjadi galeri sekolah yang hangat, tertata, dan komunikatif. Selain merancang pameran, kamu juga berlatih menjadi kritikus seni muda: mengenal tokoh besar seni rupa Nusantara, membaca simbol estetis, lalu menuliskan ulasan kritik yang jujur, mendalam, dan membangun.',
    sections: [
      {
        heading: '1. Tujuan, Manfaat & Fungsi Pameran Sekolah',
        body:
          'Pameran seni rupa adalah kegiatan mempertunjukkan karya 2D maupun 3D agar diapresiasi, didiskusikan, dan dimaknai bersama oleh publik.\n• Tujuan Pameran: Sosial & kemanusiaan (penggalangan dana), komersial (apresiasi pembelian karya), serta pendidikan (pembelajaran estetika di sekolah).\n• Manfaat Pameran: Melatih kerja sama tim, keberanian menampilkan karya, kemampuan berorganisasi, serta rasa percaya diri pencipta karya.\n• Fungsi Utama: Fungsi apresiasi (melatih kepekaan rasa), edukasi (menambah wawasan nilai seni & budaya), rekreasi (menghadirkan hiburan bermutu), dan prestasi (wadah unjuk kualitas karya terbaik).',
        highlights: [
          'Sarana Komunikasi Visual Seniman & Publik',
          'Fungsi Apresiasi, Edukasi, Rekreasi & Prestasi',
          'Melatih Kolaborasi & Kepercayaan Diri',
        ],
        imageCaption: 'Suasana pameran seni rupa sekolah sebagai ruang dialog antara karya dan penonton',
      },
      {
        heading: '2. Tahapan Merencanakan & Mempersiapkan Pameran',
        body:
          'Pameran yang rapi dan berkesan selalu melewati lima tahapan persiapan:\n1. Perencanaan: Menentukan tujuan, tema pameran, waktu, tempat, serta menyusun kepanitiaan (ketua, sekretaris, bendahara, seksi kurasi/karya, tata ruang/display, publikasi, dokumentasi, dan konsumsi).\n2. Pengumpulan & Kurasi Karya: Menyeleksi karya 2D/3D yang siap pamer, memberi bingkai/alas (pedestal), dan membuat label identitas (nama seniman, judul, medium, tahun, ukuran).\n3. Penataan Ruang (Display): Mengatur jarak pandang nyaman, pencahayaan fokus (spotlight), dan alur jalan pengunjung searah agar tidak menumpuk.\n4. Publikasi & Pelaksanaan: Menyebarkan poster/undangan, membuka buku tamu, serta menugaskan pemandu galeri.\n5. Evaluasi & Laporan: Menilai ketercapaian acara, mencatat tanggapan pengunjung, dan menyusun laporan akhir.',
        highlights: [
          'Tema, Kepanitiaan & Jadwal Jelas',
          'Kurasi Karya, Bingkai, Pedestal & Label',
          'Tata Pencahayaan & Alur Pengunjung Nyaman',
          'Publikasi, Buku Tamu & Evaluasi Akhir',
        ],
        imageCaption: 'Siswa meninjau tata ruang pameran sambil mencatat ulasan karya',
      },
      {
        heading: '3. Simbol, Nilai Estetis & Tokoh Seni Rupa',
        body:
          'Karya seni rupa menyimpan simbol visual (warna, bentuk, objek) yang membawa makna melampaui wujud fisiknya. Nilai estetis sebuah karya tampak secara objektif (keterpaduan garis, warna, ruang, proporsi) maupun subjektif (getaran emosi dan pengalaman pribadi penikmatnya).\n\nKenali pula tokoh-tokoh inspiratif seni rupa Indonesia & dunia:\n• Raden Saleh (Pelopor seni lukis modern Indonesia, gaya romantisme dramatis).\n• Affandi (Maestro ekspresionisme dengan teknik melukis langsung dari tube cat).\n• S. Sudjojono (Bapak Seni Lukis Indonesia Modern, penggagas jiwa ketok & realisme kerakyatan).\n• Popo Iskandar (Pelopor abstraksi figuratif yang ikonik dengan lukisan kucing & alam).',
        highlights: [
          'Raden Saleh · Romantisme Dramatis',
          'Affandi · Ekspresionisme Langsung dari Tube',
          'S. Sudjojono · Jiwa Ketok & Realisme',
          'Popo Iskandar · Figuratif Puitis Nusantara',
        ],
        imageCaption: 'Mengenal tokoh besar memperluas referensi saat mengulas karya seni',
      },
      {
        heading: '4. Menulis Kritik Karya Seni Rupa yang Objektif',
        body:
          'Kritik seni bukanlah menjatuhkan karya orang lain, melainkan membantu pencipta dan penonton memahami kelebihan serta potensi pengembangan karya secara arif!\n• Kritik Deskriptif: Memaparkan fakta visual (judul, perupa, tahun, medium, warna dominan, objek utama, dan kondisi teknis).\n• Kritik Interpretatif: Mengungkap makna simbol, gagasan sosial/personal, serta suasana batin yang terasa dari karya tersebut.\n• Kritik Evaluatif (Penilaian): Memberikan pertimbangan objektif atas keberhasilan komposisi, teknik, dan kekuatan pesan—disertai saran konstruktif yang santun.',
        highlights: [
          'Deskriptif: Fakta Visual & Data Karya',
          'Interpretatif: Pembacaan Makna & Simbol',
          'Evaluatif: Penilaian Objektif & Saran Santun',
        ],
        imageCaption: 'Struktur penulisan kritik seni rupa agar jernih, adil, dan edukatif',
      },
    ],
    artCards: [
      {
        badge: 'Kritik 1',
        title: 'Deskriptif',
        detail: 'Uraikan wujud fisik karya: medium, ukuran, warna dominan, komposisi ruang, dan objek utama yang tampak.',
      },
      {
        badge: 'Kritik 2',
        title: 'Interpretatif',
        detail: 'Tafsirkan pesan simbolik, emosi, serta keterkaitan karya dengan pengalaman hidup atau budaya lokal.',
      },
      {
        badge: 'Kritik 3',
        title: 'Evaluatif',
        detail: 'Nilai keberhasilan teknis dan estetis karya secara seimbang, lengkapi apresiasi serta saran pengembangan.',
      },
    ],
    keyConcepts: [
      { term: 'Kurasi Karya', definition: 'Proses memilih, mengelompokkan, dan menata karya terbaik agar selaras dengan tema pameran.' },
      { term: 'Pedestal / Panil', definition: 'Panil adalah papan pajang untuk karya 2D; pedestal adalah penyangga tinggi untuk memamerkan karya 3D seperti patung.' },
      { term: 'Nilai Estetis Objektif & Subjektif', definition: 'Objektif berdasar unsur & prinsip rupa; subjektif berdasar selera, emosi, dan pengalaman penikmat karya.' },
      { term: 'Kritik Seni', definition: 'Tulisan ulasan terstruktur untuk menjelaskan, menafsirkan, serta menilai mutu artistik suatu karya seni.' },
      { term: 'Katalog Pameran', definition: 'Buku/lembar panduan pengunjung berisi tema, daftar karya, nama perupa, dan deskripsi singkat pameran.' },
      { term: 'Jiwa Ketok', definition: 'Konsep S. Sudjojono bahwa karya seni harus mencerminkan kejujuran jiwa dan realitas kehidupan bangsa.' },
    ],
    workedExample:
      'Contoh Kritik Singkat — Patung Keramik "Ibu & Penantian" (Terakota, Tinggi 38 cm):\n• Deskriptif: Patung tiga dimensi dari tanah liat bakar berwarna cokelat bata hangat tanpa glasir mengilap, menampilkan figur perempuan duduk memeluk tempayan kecil.\n• Interpretatif: Tekstur terakota yang kasar dan bahu sedikit menunduk memancarkan kesabaran, ketulusan merawat keluarga, serta kedekatan kuat dengan bumi.\n• Evaluatif: Proporsi tubuh dan ekspresi ketenangan berhasil kuat memikat perhatian dari segala sudut. Untuk pameran berikutnya, penggunaan pedestal warna krem terang dengan sorot lampu dari atas dapat mempertegas bayangan ekspresif pada lipatan kain.',
    reflectionQuestions: [
      'Sebutkan 4 fungsi utama pameran seni rupa sekolah dan jelaskan mana yang paling kamu rasakan!',
      'Apa perbedaan pendekatan deskriptif, interpretatif, dan evaluatif saat menulis kritik karya seni rupa?',
      'Mengapa penataan alur jalan dan pencahayaan ruang pameran sangat memengaruhi pengalaman pengunjung?',
    ],
    practiceTask:
      'Buat rancangan pameran seni rupa mini kelas (tema, susunan panitia, sketsa denah alur pengunjung, dan daftar label karya), lalu pilih 1 karya pameran untuk ditulis kritik lengkapnya dalam 3 paragraf (Deskriptif, Interpretatif, dan Evaluatif).',
  },

  // =========================================================================
  // 2. SENI MUSIK — Komposisi, Pertunjukan & Ulasan Musik Kreasi (XII Genap)
  // =========================================================================
  {
    id: 'ba-seni-budaya-xii-genap-musik',
    subjectName: 'Seni Budaya',
    chapterNumber: 6,
    chapterLabel: 'Buku 2 · Seni Musik XII (Genap)',
    title: 'Komposisi Partitur, Pergelaran & Ulasan Musik Kreasi',
    bookField: 'Seni Musik',
    bookGrade: 'XII',
    bookTheme: 'Musik Kreasi & Pergelaran Konser',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Mengembangkan ide kreatif ke partitur, komposisi, improvisasi, dan aransemen baru, merancang pergelaran musik kreasi, serta mengulas gaya musik yang dibawakan.',
    coverKey: 'seni_musik_xii_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XII',
    learningObjectives: [
      'Mengembangkan ide kreatif musikal ke dalam bentuk partitur sederhana, komposisi, improvisasi, dan aransemen karya baru.',
      'Merancang dan melaksanakan pergelaran musik kreasi secara kompak di hadapan audiens.',
      'Mengulas dan membandingkan gaya musik kreasi yang dibawakan menggunakan istilah musikal yang tepat.',
      'Mengevaluasi keberhasilan artistik maupun teknis (tata suara, keseimbangan instrumen, dan komunikasi panggung).',
    ],
    summary:
      'Dari satu senandung sederhana di kepala, kamu bisa melahirkan pertunjukan konser musik kreasi yang menggetarkan ruang aula! Pada semester genap ini, kamu naik tingkat dari penikmat menjadi pencipta sekaligus penyaji: menuliskan ide ke dalam partitur, meracik improvisasi & aransemen segar, mengatur panggung pergelaran di hadapan audiens, lalu mengulas gaya musik yang tampil secara kritis dan apresiatif.',
    sections: [
      {
        heading: '1. Dari Ide Kreatif Menjadi Komposisi & Partitur',
        body:
          'Mencipta musik kreasi dimulai dari keberanian menangkap ide melodi atau pola ritme sederhana, lalu mengembangkannya secara tertata:\n• Menentukan Tema & Suasana: Riang, khidmat, energik, atau melankolis—sesuaikan tangga nada (mayor/minor/pentatonis Nusantara) dan tempo.\n• Menyusun Motif & Struktur Lagu: Rangkai bagian Intro → Tema A → Tema B / Variasi → Klimaks → Coda (penutup).\n• Menuliskan Partitur Sederhana: Dokumentasikan notasi (not angka atau not balok), progresi akor, tanda dinamika, serta pembagian bagian tiap instrumen agar semua pemain selalu selaras saat latihan!',
        highlights: [
          'Notasi Angka / Balok & Akor Jelas',
          'Struktur: Intro · Tema A/B · Klimaks · Coda',
          'Penanda Tempo & Dinamika pada Partitur',
        ],
        imageCaption: 'Stand partitur membantu seluruh musisi bermain presisi saat pergelaran',
      },
      {
        heading: '2. Improvisasi & Aransemen Karya Musik Baru',
        body:
          'Dua keterampilan kunci yang membuat musik kreasi terdengar segar dan punya identitas khas kelompokmu:\n• Improvisasi: Kemampuan mengembangkan variasi melodi atau isian ritme (fill-in) secara spontan di atas progresi akor/ketukan yang sedang berjalan tanpa keluar dari harmoni.\n• Aransemen: Seni mengolah lagu yang sudah ada (atau melodi dasar buatanmu) dengan warna instrumen baru, pergantian tempo/ritme, harmoni vokal tambahan (suara 1–2–3), atau paduan instrumen tradisional–modern (fusion).',
        highlights: [
          'Improvisasi: Variasi Spontan Selaras Harmoni',
          'Aransemen: Olah Instrumen, Ritme & Harmoni',
          'Fusion Nusantara–Modern Memperkaya Warna',
        ],
        imageCaption: 'Paduan angklung, kendang, gitar, biola, dan keyboard dalam aransemen baru',
      },
      {
        heading: '3. Merancang & Menampilkan Pergelaran Musik Kreasi',
        body:
          'Konser musik sekolah yang sukses menggabungkan musikalitas dan manajemen panggung yang rapi!\n• Susunan Acara (Rundown): Urutkan repertoar dengan gelombang energi yang enak diikuti (pembuka bersemangat → karya syahdu/eksploratif → klimaks penutup).\n• Tata Panggung & Soundcheck: Cek keseimbangan volume (balance) tiap mikrofon dan instrumen agar melodi utama tetap menonjol jelas di telinga penonton.\n• Sikap & Komunikasi Panggung: Beri sapaan hangat, kontak mata antarpemain, transisi rapi, serta penghormatan penutup yang santun kepada audiens.',
        highlights: [
          'Rundown Dinamis & Durasi Terkendali',
          'Soundcheck & Keseimbangan Volume (Balance)',
          'Ekspresi & Komunikasi Hangat dengan Audiens',
        ],
        imageCaption: 'Pertunjukan musik kreasi intim di hadapan audiens yang antusias',
      },
      {
        heading: '4. Mengulas Gaya & Kualitas Pertunjukan Musik',
        body:
          'Setelah pergelaran usai, lakukan ulasan kritis yang mencakup:\n1. Gaya & Genre Musik: Apakah lebih dekat ke etnik-fusion, pop-akustik, balada, orkestrasi mini, atau eksperimental kontemporer?\n2. Kualitas Teknikal: Ketepatan nada (intonasi), kekompakan tempo (presisi), keseimbangan suara, dan kelancaran transisi.\n3. Daya Sentuh Estetis: Bagian mana yang paling membekas bagi audiens dan apa saran penyempurnaan untuk konser berikutnya?',
        highlights: [
          'Identifikasi Gaya & Karakteristik Musik',
          'Intonasi, Tempo & Keseimbangan Instrumen',
          'Daya Sentuh Emosi & Saran Membangun',
        ],
        imageCaption: 'Mengulas gaya musik secara tajam menggunakan bahasa estetika musikal',
      },
    ],
    artCards: [
      {
        badge: 'Langkah 1',
        title: 'Komposisi & Partitur',
        detail: 'Tuliskan melodi pokok, akor pengiring, ritme kendang/perkusi, serta tanda dinamika dalam lembar partitur.',
      },
      {
        badge: 'Langkah 2',
        title: 'Aransemen & Improvisasi',
        detail: 'Padukan suara instrumen berbeda, sisipkan improvisasi solo singkat, dan bangun klimaks yang kuat.',
      },
      {
        badge: 'Langkah 3',
        title: 'Pergelaran & Ulasan',
        detail: 'Lakukan soundcheck, tampil penuh ekspresi, lalu ulas gaya musik, kekompakan, dan respons penonton.',
      },
    ],
    keyConcepts: [
      { term: 'Partitur', definition: 'Naskah tertulis notasi musik yang memuat melodi, iringan, tempo, dinamika, dan pembagian peran instrumen.' },
      { term: 'Komposisi', definition: 'Karya musik orisinal baru hasil ciptaan pemusik yang utuh memiliki awal, pengembangan, dan penutup.' },
      { term: 'Improvisasi', definition: 'Penciptaan variasi nada atau ritme secara spontan saat bermain tanpa keluar dari irama dan harmoni utama.' },
      { term: 'Balance (Keseimbangan Suara)', definition: 'Proporsi volume antarinstrumen agar tidak saling menutupi dan melodi utama terdengar jernih.' },
      { term: 'Soundcheck', definition: 'Pengetesan tata suara, mikrofon, dan monitor panggung sebelum penonton memasuki ruang pertunjukan.' },
      { term: 'Repertoar', definition: 'Daftar urutan lagu atau komposisi yang dipersiapkan dan dibawakan dalam satu sesi pergelaran musik.' },
    ],
    workedExample:
      'Contoh Ulasan Konser Mini — "Harmoni Angklung & Akustik Senja" (Gaya Etnik-Fusion Pop):\n• Repertoar & Aransemen: Mengolah melodi pentatonis daerah ke dalam tempo sedang (moderato) dengan intro petikan gitar akustik, tema utama dibawakan biola dan angklung bersahutan, serta improvisasi kendang 8 birama sebelum klimaks.\n• Evaluasi Teknis & Estetis: Kekompakan ritme sangat solid dan dinamika naik–turun terasa hidup sehingga audiens ikut bertepuk tangan. Saran perbaikan: mikrofon angklung perlu dinaikkan sedikit agar timbre bambunya tidak tertutup keyboard saat bagian klimaks.',
    reflectionQuestions: [
      'Mengapa penulisan partitur sederhana sangat membantu ketika satu kelompok musik terdiri atas 5–7 pemain?',
      'Jelaskan perbedaan antara komposisi orisinal, aransemen, dan improvisasi!',
      'Apa saja aspek utama yang perlu dinilai saat mengulas sebuah pertunjukan musik kreasi?',
    ],
    practiceTask:
      'Rancang lembar konsep konser musik kreasi kelompok: tentukan judul pertunjukan, gaya musik, daftar 2 lagu repertoar, sketsa alur struktur 1 lagu (Intro–Tema–Improvisasi–Klimaks–Coda), tata letak instrumen di panggung, dan kriteria ulasan penonton!',
  },

  // =========================================================================
  // 3. SENI TARI — Evaluasi Rancangan Pergelaran & Kritik Tari (XII Genap)
  // =========================================================================
  {
    id: 'ba-seni-budaya-xii-genap-tari',
    subjectName: 'Seni Budaya',
    chapterNumber: 7,
    chapterLabel: 'Buku 3 · Seni Tari XII (Genap)',
    title: 'Evaluasi Pergelaran Karya & Kritik Seni Tari',
    bookField: 'Seni Tari',
    bookGrade: 'XII',
    bookTheme: 'Evaluasi Pergelaran & Kritik Tari',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Menilai kesiapan materi tarian, menyusun deskripsi karya tari, mengevaluasi kepanitiaan pergelaran, serta menulis kritik tari objektif.',
    coverKey: 'seni_tari_xii_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XII',
    learningObjectives: [
      'Menilai kesiapan materi tarian (wiraga, wirama, wirasa) serta menyusun deskripsi karya tari secara jelas.',
      'Mengevaluasi tugas, koordinasi, dan tanggung jawab kepanitiaan pergelaran tari.',
      'Melakukan pengamatan dan menulis ulasan kritik tari objektif atas gerak, iringan, tata rias/busana, dan pesan karya.',
      'Merumuskan rekomendasi peningkatan mutu artistik dan teknis pergelaran tari berikutnya.',
    ],
    summary:
      'Di balik gerak serempak yang memukau di bawah sorot lampu panggung, ada dua kekuatan besar: latihan penari yang matang serta kerja senyap panitia pergelaran! Buku ini membimbingmu menilai kesiapan pementasan, menyusun deskripsi/sinopsis karya tari bagi penonton, mengevaluasi peran kepanitiaan, sekaligus melatih kepekaan mata untuk menulis kritik tari yang objektif dan membangun.',
    sections: [
      {
        heading: '1. Menilai Kesiapan Materi & Deskripsi Karya Tari',
        body:
          'Sebelum naik panggung, setiap tarian dievaluasi memakai tiga pilar utama tari Nusantara:\n• Wiraga (Teknik Gerak): Ketepatan sikap tubuh, kelenturan, kejelasan transisi, dan kekompakan gerak antarpemaian.\n• Wirama (Keselarasan Irama): Ketepatan gerak mengikuti ketukan, tempo, aksen kendang/musik, dan jeda.\n• Wirasa (Penjiwaan): Kedalaman ekspresi wajah, sorot mata, dan penghayatan emosi sesuai pesan cerita.\n\nLengkapi pula Deskripsi / Sinopsis Karya Tari di buku program (judul, koreografer, jenis tari, jumlah penari, durasi, iringan, dan ringkasan cerita) agar penonton mudah menangkap maksud tarian!',
        highlights: [
          'Wiraga: Ketepatan & Kekompakan Gerak',
          'Wirama: Presisi Ketukan & Tempo Musik',
          'Wirasa: Ekspresi & Kedalaman Penjiwaan',
          'Sinopsis Program Membantu Pemahaman Penonton',
        ],
        imageCaption: 'Evaluasi serempak wiraga, wirama, dan wirasa menjelang pementasan',
      },
      {
        heading: '2. Evaluasi Tugas & Tanggung Jawab Kepanitiaan',
        body:
          'Pergelaran tari melibatkan dua tim besar: Tim Artistik (koreografer, penari, pemusik, penata rias/busana, penata lampu & panggung) dan Tim Non-Artistik / Produksi (pimpinan produksi, sekretaris, bendahara, seksi publikasi, perlengkapan, tiket/buku tamu, dan dokumentasi).\n\nEvaluasi kepanitiaan menilai tiga hal kunci:\n• Kejelasan pembagian tugas & disiplin hadir saat gladi.\n• Kelancaran koordinasi antarseksi di hari H (terutama aba-aba lighting, audio, dan keluar-masuk penari).\n• Ketepatan anggaran, kebersihan area panggung, serta ketepatan waktu rundown.',
        highlights: [
          'Tim Artistik: Karya, Musik, Rias & Lighting',
          'Tim Produksi: Panitia, Dana, Publikasi & Acara',
          'Koordinasi Aba-Aba & Disiplin Waktu Rundown',
        ],
        imageCaption: 'Panitia dan pengamat mengevaluasi kesiapan panggung serta jalannya pertunjukan',
      },
      {
        heading: '3. Menulis Kritik Tari yang Objektif & Membangun',
        body:
          'Kritik tari yang baik mengamati empat unsur utama pertunjukan secara berimbang:\n• Aspek Gerak & Pola Lantai: Keunikan motif gerak, variasi level, dan kerapian pergantian formasi.\n• Aspek Iringan: Kesesuaian irama/dinamika musik dengan suasana tarian (menguatkan, bukan sekadar latar).\n• Aspek Tata Rias, Busana & Properti: Keindahan visual, keserasian warna dengan tata cahaya, serta kenyamanan saat penari bergerak.\n• Penyampaian Pesan: Apakah tema dan emosi karya sampai dengan jelas ke hati penonton?',
        highlights: [
          'Gerak, Level & Pergantian Pola Lantai',
          'Kesesuaian Iringan dengan Dinamika Gerak',
          'Keserasian Rias, Busana, Properti & Cahaya',
          'Kejelasan Pesan & Nilai Estetis Karya',
        ],
        imageCaption: 'Empat aspek pengamatan objektif dalam menyusun tulisan kritik tari',
      },
      {
        heading: '4. Merangkum Catatan Evaluasi untuk Pertunjukan Berikutnya',
        body:
          'Setiap kritik dan evaluasi selalu diakhiri dengan tindak lanjut nyata. Kelompokkan catatan ke dalam tiga kolom praktis: (1) Keunggulan yang wajib dipertahankan, (2) Kendala teknis/artistik yang ditemukan, dan (3) Langkah perbaikan spesifik untuk pementasan berikutnya (misalnya menambah latihan transisi formasi, memperjelas isyarat lampu keluar penari, atau menyetel volume speaker pengiring).',
        highlights: [
          'Pertahankan Kekuatan Utama Karya',
          'Catat Kendala Spesifik Berbasis Fakta',
          'Susun Saran Konkret & Terukur',
        ],
        imageCaption: 'Evaluasi positif membantu penari dan panitia terus berkembang',
      },
    ],
    artCards: [
      {
        badge: 'Aspek 1',
        title: 'Wiraga · Wirama · Wirasa',
        detail: 'Standar penilaian menyeluruh kesiapan penari dari teknik tubuh, ketukan musik, hingga penjiwaan emosi.',
      },
      {
        badge: 'Aspek 2',
        title: 'Evaluasi Panitia',
        detail: 'Pastikan sinergi tim artistik & non-artistik, disiplin rundown, keselamatan panggung, dan koordinasi lighting.',
      },
      {
        badge: 'Aspek 3',
        title: 'Kritik 4 Unsur',
        detail: 'Ulas gerak, iringan, tata rias/busana, serta kejelasan pesan secara jujur, santun, dan berdasar pengamatan.',
      },
    ],
    keyConcepts: [
      { term: 'Wiraga, Wirama, Wirasa', definition: 'Tiga tolok ukur utama penampilan tari: keterampilan gerak, kesesuaian irama, dan penghayatan rasa.' },
      { term: 'Deskripsi / Sinopsis Tari', definition: 'Ringkasan tertulis identitas, gagasan, dan alur suasana karya tari untuk memudahkan apresiasi penonton.' },
      { term: 'Tim Artistik', definition: 'Pelaksana sisi keindahan pertunjukan seperti penari, koreografer, pemusik, penata rias/busana, dan lighting.' },
      { term: 'Tim Non-Artistik (Produksi)', definition: 'Pengelola manajerial pertunjukan meliputi pimpinan produksi, keuangan, perlengkapan, publikasi, dan dokumentasi.' },
      { term: 'Kritik Tari', definition: 'Ulasan objektif terhadap keberhasilan artistik, teknis, dan penyampaian pesan sebuah pergelaran tari.' },
      { term: 'Gladi Kotor & Gladi Bersih', definition: 'Gladi kotor untuk menyusun alur teknis; gladi bersih adalah simulasi penuh menyerupai pementasan resmi.' },
    ],
    workedExample:
      'Contoh Kritik Tari Singkat — "Tari Kreasi Cahaya Siger" (6 Penari, Festival Sekolah):\n• Gerak & Pola Lantai: Transisi dari formasi segitiga ke diagonal berjalan mulus dengan variasi level rendah–tinggi yang dinamis. Namun pada menit ke-2, dua penari barisan belakang sempat terlambat setengah hitungan saat berbalik.\n• Iringan & Busana: Paduan warna merah tua–emas–zamrud tampak menyala di bawah sorot lampu hangat; tabuhan kendang selaras kuat dengan hentakan selendang.\n• Kesan & Saran: Pesan kebanggaan dan keceriaan budaya lokal tersampaikan dengan memikat. Latihan cermin tambahan pada transisi menit ke-2 akan menyempurnakan keserempakan kelompok.',
    reflectionQuestions: [
      'Mengapa seorang penari yang sangat lentur (wiraga bagus) tetap perlu menguatkan wirama dan wirasa?',
      'Sebutkan perbedaan tugas utama antara Tim Artistik dan Tim Non-Artistik dalam pergelaran tari!',
      'Apa saja 4 unsur yang harus diamati saat menulis kritik tari agar ulasan tetap objektif?',
    ],
    practiceTask:
      'Amati 1 video atau pementasan tari kreasi di sekolah. Susun Deskripsi Karya singkat (judul, tema, jumlah penari, iringan), daftar evaluasi 3 tugas panitia penting, serta 1 ulasan kritik tari objektif yang mencakup gerak, iringan, tata rias/busana, dan pesan karya!',
  },

  // =========================================================================
  // 4. SENI TEATER — Pergelaran dan Kritik Teater (Kelas XII Genap)
  // =========================================================================
  {
    id: 'ba-seni-budaya-xii-genap-teater',
    subjectName: 'Seni Budaya',
    chapterNumber: 8,
    chapterLabel: 'Buku 4 · Seni Teater XII (Genap)',
    title: 'Produksi Pergelaran & Kritik Seni Teater',
    bookField: 'Seni Teater',
    bookGrade: 'XII',
    bookTheme: 'Pergelaran & Kritik Teater',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Mengkaji konsep, teknik pemeranan, dan naskah drama dalam produksi pementasan penuh, lalu menilai simbol serta nilai estetis melalui kritik teater.',
    coverKey: 'seni_teater_xii_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas XII',
    learningObjectives: [
      'Mengkaji kesatuan konsep pementasan, naskah drama, dan tata artistik dalam produksi pergelaran teater.',
      'Menganalisis teknik pemeranan aktor (olah tubuh, olah vokal, olah rasa, dan blocking) saat pementasan.',
      'Menafsirkan simbol panggung serta nilai estetis pertunjukan teater secara menyeluruh.',
      'Menyusun tulisan kritik teater yang objektif, berbasis bukti adegan, dan bersifat membangun.',
    ],
    summary:
      'Saat tirai merah terbuka dan sorot lampu menyapu panggung, seluruh kerja keras berbulan-bulan diuji dalam satu pertunjukan langsung tanpa tombol "ulangi"! Di buku penutup ini, kamu mendalami cara menyatukan konsep, naskah, dan teknik pemeranan dalam sebuah produksi pergelaran teater penuh—sekaligus belajar duduk di barisan penonton sebagai kritikus teater yang jeli membaca simbol, akting, serta nilai estetis sebuah lakon.',
    sections: [
      {
        heading: '1. Mengkaji Konsep & Naskah dalam Produksi Pementasan',
        body:
          'Produksi teater penuh dimulai dari satu visi tunggal (konsep garapan) yang dirumuskan sutradara bersama tim produksi:\n• Konsep Naskah & Interpretasi: Memilih lakon yang relevan dengan kehidupan remaja/masyarakat lalu menetapkan gaya pementasan (realis seperti kehidupan sehari-hari, simbolik/absurd, atau teater rakyat modern).\n• Kesatuan Visual & Suasana: Backdrop lukisan, warna kostum, rias karakter, properti utama, dan tata cahaya harus "berbicara" dalam satu bahasa yang sama—tidak saling bertabrakan.\n• Kesiapan Produksi: Manajemen jadwal latihan, buku prompt (pengingat dialog/cue lampu), dan gladi bersih lengkap.',
        highlights: [
          'Konsep Tunggal Menyatukan Semua Unsur',
          'Gaya Realis, Simbolik & Tradisi Modern',
          'Keselarasan Set, Rias, Kostum & Cahaya',
        ],
        imageCaption: 'Kesatuan backdrop simbolik, kostum, dan sorot lampu menghidupkan lakon',
      },
      {
        heading: '2. Teknik Pemeranan (Akting) di Atas Panggung',
        body:
          'Aktor yang meyakinkan membuat penonton lupa bahwa mereka sedang menonton pertunjukan! Empat pilar pemeranan yang diamati dalam pergelaran:\n• Olah Vokal: Artikulasi jelas, proyeksi suara mantap hingga baris belakang, intonasi hidup, serta jeda (pause) tepat guna.\n• Olah Tubuh & Gestur: Postur sesuai usia dan watak tokoh, gerak terukur tanpa gelisah, serta kesadaran posisi menghadap penonton (cheating out).\n• Olah Rasa & Konsentrasi: Mengalirkan emosi asli (bukan sekadar berteriak atau menangis palsu) dan tetap hadir dalam karakter meski sedang tidak mengucapkan dialog (reaksi/listening).\n• Interaksi & Blocking: Hubungan energi antartokoh di panggung dan pemanfaatan ruang depan–belakang secara dinamis.',
        highlights: [
          'Olah Vokal: Artikulasi, Proyeksi & Intonasi',
          'Olah Tubuh: Gestur, Postur & Blocking',
          'Olah Rasa: Emosi Jujur & Reaksi Mendengarkan',
        ],
        imageCaption: 'Bahasa tubuh dan dialog aktor menggerakkan ketegangan dramatik di panggung',
      },
      {
        heading: '3. Membaca Simbol & Nilai Estetis Pertunjukan',
        body:
          'Pementasan teater bermutu menghadirkan berlapis-lapis keindahan simbolik:\n• Simbol Ruang & Latar: Pohon besar di backdrop bisa melambangkan akar tradisi atau perlindungan; jarak renggang antartokoh menandakan retaknya kepercayaan.\n• Simbol Cahaya & Suara: Sorot tajam ke satu tokoh membangun kesendirian; hening total sesaat sebelum konflik meledak membuat penonton menahan napas.\n• Nilai Estetis Terpadu: Keindahan muncul saat cerita yang bermakna, akting yang jujur, dan tata artistik menyatu utuh menjadi pengalaman emosional bagi penonton.',
        highlights: [
          'Jarak Tubuh & Arah Pandang sebagai Simbol',
          'Backdrop, Topeng & Properti Bermakna Ganda',
          'Kontras Cahaya & Bunyi Membangun Emosi',
        ],
        imageCaption: 'Pengamat muda membaca makna tersembunyi di balik simbol panggung',
      },
      {
        heading: '4. Menyusun Tulisan Kritik Teater',
        body:
          'Kritik teater yang baik tidak membocorkan seluruh akhir cerita dengan datar, melainkan membedah kualitas pertunjukan dengan urutan jernih:\n1. Identitas Pertunjukan: Judul lakon, penulis/sutradara, kelompok teater, waktu & tempat pentas.\n2. Deskripsi Singkat & Premis: Ringkasan konflik inti dan gaya pementasan yang dipilih.\n3. Analisis Pemeranan, Naskah & Tata Artistik: Ulas kelebihan dan kekurangan dengan bukti konkret dari adegan tertentu.\n4. Evaluasi & Kesan Estetis: Nilai keberhasilan penyampaian pesan serta berikan catatan apresiasi maupun saran membangun.',
        highlights: [
          'Identitas & Premis Konflik Pementasan',
          'Bukti Konkret dari Adegan Spesifik',
          'Ulasan Seimbang: Apresiasi & Saran Konstruktif',
        ],
        imageCaption: 'Kritik teater membantu seniman panggung tumbuh lebih tajam dan peka',
      },
    ],
    artCards: [
      {
        badge: 'Fokus 1',
        title: 'Konsep & Naskah',
        detail: 'Kaji kecocokan gaya garapan, ketajaman konflik naskah, dan kesatuan visual set panggung dengan tema lakon.',
      },
      {
        badge: 'Fokus 2',
        title: 'Teknik Pemeranan',
        detail: 'Amati artikulasi vokal, ketegasan blocking, kejujuran emosi, serta kekompakan interaksi antarpemeran.',
      },
      {
        badge: 'Fokus 3',
        title: 'Simbol & Kritik',
        detail: 'Tafsirkan makna cahaya, kostum, properti, lalu susun ulasan objektif berbasis bukti adegan nyata.',
      },
    ],
    keyConcepts: [
      { term: 'Konsep Garapan', definition: 'Visi artistik sutradara yang menyatukan gaya lakon, akting, tata panggung, busana, cahaya, dan musik.' },
      { term: 'Proyeksi Vokal', definition: 'Kemampuan melontarkan suara jernih dan bertenaga tanpa berteriak agar terdengar sampai penonton baris belakang.' },
      { term: 'Cue / Buku Prompt', definition: 'Catatan aba-aba teknis kapan dialog penting, perubahan lampu, musik, dan keluar-masuk pemain dieksekusi.' },
      { term: 'Cheating Out', definition: 'Teknik posisi tubuh aktor sedikit menyerong ke arah penonton agar ekspresi wajah dan suara tetap tertangkap jelas.' },
      { term: 'Kritik Teater', definition: 'Penilaian objektif dan tertulis terhadap kualitas pemeranan, naskah, tata artistik, dan makna pertunjukan.' },
      { term: 'Nilai Estetis Terpadu', definition: 'Keindahan menyeluruh yang lahir ketika seluruh unsur teater bekerja selaras dalam menyampaikan pesan lakon.' },
    ],
    workedExample:
      'Contoh Kritik Teater Singkat — Pementasan "Jejak di Balik Tirai" (Teater Sekolah):\n• Konsep & Tata Artistik: Mengusung gaya simbolik dengan backdrop lukisan burung dan pohon besar yang menegaskan tema kebebasan serta akar tradisi. Perpaduan sorot lampu emas hangat saat adegan rekonsiliasi sangat memikat.\n• Pemeranan: Pemeran tokoh ibu tampil memukau berkat jeda vokal hening yang menggugah serta kontak mata kuat. Pada babak kedua, kecepatan dialog dua tokoh pendukung sedikit terburu-buru sehingga beberapa kalimat penting kurang tertangkap di baris belakang.\n• Kesimpulan: Secara keseluruhan produksi berhasil memadukan kekuatan simbol, tata visual, dan emosi yang menyentuh.',
    reflectionQuestions: [
      'Mengapa kemampuan "mendengarkan dan bereaksi" sama pentingnya dengan menghafal dialog bagi seorang aktor?',
      'Sebutkan 3 bukti nyata di atas panggung yang bisa dianalisis dalam sebuah tulisan kritik teater!',
      'Bagaimana peran tata cahaya dan backdrop simbolik dalam memperkuat pesan naskah drama?',
    ],
    practiceTask:
      'Tonton 1 pementasan teater sekolah atau rekaman drama panggung pilihanmu. Tuliskan kritik teater sepanjang 3–4 paragraf yang mencakup: identitas pertunjukan, kajian konsep/naskah, ulasan teknik pemeranan aktor, tafsiran 2 simbol panggung, serta saran konstruktif!',
  },
];
