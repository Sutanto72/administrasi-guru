import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — Bahasa Indonesia Kelas X Semester Ganjil
 * Mata Pelajaran: Bahasa Indonesia
 * Kelas X · Fase E · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Mengungkap Fakta Alam secara Objektif (Teks Laporan Hasil Observasi / LHO)
 * - Bab 2: Mengungkapkan Kritik Lewat Senyuman (Teks Anekdot)
 * - Bab 3: Menyusuri Nilai dalam Cerita Lintas Zaman (Hikayat)
 */
export const BAHASA_INDONESIA_KELAS_X_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Teks Laporan Hasil Observasi (LHO)
  // =========================================================================
  {
    id: 'ba-bindo-x-ganjil-bab1',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Bahasa Indonesia X (Ganjil)',
    title: 'Mengungkap Fakta Alam secara Objektif (Teks Laporan Hasil Observasi)',
    bookField: 'Bab 1',
    bookGrade: 'X',
    bookTheme: 'Bab 1 · Teks Laporan Hasil Observasi (LHO)',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mempelajari pengertian, ciri objektif-keilmuan, tiga struktur inti (pernyataan umum, deskripsi bagian, deskripsi manfaat), serta contoh bacaan LHO "Kunang-Kunang".',
    coverKey: 'bindo_x_ganjil_bab1',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian dan ciri kebahasaan Teks Laporan Hasil Observasi (LHO) yang objektif dan berdasarkan fakta pengamatan.',
      'Mengidentifikasi tiga struktur utama teks LHO: pernyataan umum (klasifikasi), deskripsi bagian, dan deskripsi manfaat (simpulan).',
      'Membedakan kalimat fakta objektif dengan opini subjektif dalam laporan pengamatan.',
      'Menyusun teks LHO sederhana dari hasil pengamatan langsung terhadap flora, fauna, atau lingkungan sekolah.',
    ],
    summary:
      'Pernahkah kamu takjub melihat cahaya keemasan kunang-kunang menari di semak saat malam hari, lalu penasaran dari mana cahaya itu berasal? Dalam pelajaran Bahasa Indonesia, rasa ingin tahu semacam itu bisa dituangkan menjadi Teks Laporan Hasil Observasi (LHO)! Teks ini mengajakmu menulis laporan ilmiah yang jujur, objektif, dan bebas opini pribadi berdasarkan pengamatan langsung di alam maupun lingkungan sekitar.',
    sections: [
      {
        heading: '1. Pengertian & Sifat Objektif Teks LHO',
        body:
          'Teks Laporan Hasil Observasi (LHO) adalah teks yang memberikan informasi secara umum tentang suatu objek—baik makhluk hidup, benda, fenomena alam, maupun peristiwa sosial—berdasarkan fakta dari hasil pengamatan langsung.\n\nTiga ciri utama teks LHO yang membedakannya dari cerita fiksi atau karangan bebas:\n• Faktual & Teruji: Setiap informasi benar-benar sesuai kenyataan yang dapat diamati dan dibuktikan siapa saja.\n• Objektif (Tidak Memihak): Penulis menyajikan data apa adanya tanpa menyelipkan perasaan suka/tidak suka atau opini pribadi.\n• Sudut Pandang Keilmuan: Bahasa yang digunakan baku, jelas, lugas, dan sering memanfaatkan istilah ilmiah (misalnya nama latin, klasifikasi, atau satuan ukur).',
        highlights: [
          'Faktual: Berasal dari Pengamatan Langsung',
          'Objektif: Bebas Opini & Tidak Memihak',
          'Keilmuan: Bahasa Baku & Istilah Tepat',
        ],
        imageCaption: 'Pengamatan langsung dan pencatatan fakta menjadi dasar teks LHO yang objektif',
      },
      {
        heading: '2. Tiga Struktur Utama Teks LHO',
        body:
          'Agar informasi tersampaikan rapi dan mudah dipahami pembaca, teks LHO disusun mengikuti tiga bagian struktur berurutan:\n1. Pernyataan Umum (Klasifikasi): Berisi kalimat pembuka, definisi umum, atau pengelompokan objek yang diamati (contoh: "Kunang-kunang adalah serangga penghasil sinar dingin alami...").\n2. Deskripsi Bagian: Berisi rincian lebih dalam mengenai bagian-bagian tubuh, ciri fisik, ukuran, habitat, makanan, atau perilaku objek yang diamati.\n3. Deskripsi Manfaat (Simpulan): Berisi kegunaan, fungsi ekologis, peran bagi manusia maupun lingkungan, atau simpulan umum dari hasil observasi.',
        highlights: [
          '1. Pernyataan Umum (Definisi & Klasifikasi)',
          '2. Deskripsi Bagian (Ciri Fisik, Habitat & Perilaku)',
          '3. Deskripsi Manfaat (Kegunaan & Simpulan)',
        ],
        imageCaption: 'Tiga blok struktur menjaga alur laporan tetap sistematis dan informatif',
      },
      {
        heading: '3. Bacaan Contoh: "Kunang-Kunang"',
        body:
          'Bacalah teks LHO singkat berikut lalu amati perpindahan tiap bagian strukturnya:\n\n• Pernyataan Umum:\nKunang-kunang adalah serangga penghasil sinar dingin alami tanpa kandungan sinar ultraviolet yang tersebar di kawasan lembap beriklim tropis.\n\n• Deskripsi Bagian:\nUkuran tubuh serangga malam ini sekitar dua sentimeter dengan tiga bagian utama, yaitu kepala, dada, dan perut. Hewan bertelur ratusan butir ini memakan cairan tumbuhan, siput kecil, atau cacing.\n\n• Deskripsi Manfaat:\nCahaya tubuhnya menarik pasangan sekaligus mengecoh pemangsa, sementara kehadirannya menandakan lingkungan sehat dan membantu penyerbukan.',
        highlights: [
          'Definisi: Serangga Penghasil Sinar Dingin Alami',
          'Ciri: ±2 cm · Kepala, Dada & Perut',
          'Makanan: Cairan Tumbuhan, Siput Kecil & Cacing',
          'Manfaat: Indikator Lingkungan Sehat & Penyerbukan',
        ],
        imageCaption: 'Kunang-kunang memancarkan cahaya alami di habitat tropis yang bersih dan lembap',
      },
      {
        heading: '4. Ciri Kebahasaan & Tips Menulis LHO',
        body:
          'Saat menyusun teks LHO sendiri, perhatikan kaidah kebahasaan khas berikut:\n• Kalimat Definisi: Biasanya ditandai kata penghubung adalah, ialah, merupakan, atau yaitu.\n• Kalimat Deskripsi: Menjelaskan ciri fisik atau perilaku secara rinci dengan angka/ukuran yang jelas.\n• Kata Benda (Nomina) & Verba Relasional: Menyebut objek secara umum (bukan nama hewan peliharaan pribadi).\n• Imbuhan Pengelompokan & Data: Gunakan istilah yang netral—ganti kalimat opini seperti "kunang-kunang sangat lucu dan cantik" menjadi kalimat objektif seperti "kunang-kunang memancarkan cahaya kuning kehijauan pada malam hari".',
        highlights: [
          'Kalimat Definisi: adalah · merupakan · yaitu',
          'Kalimat Deskripsi: Ukuran, Warna & Perilaku Jelas',
          'Hindari Kata Opini ("Lucu", "Seram", "Terbaik")',
        ],
        imageCaption: 'Bahasa baku dan kalimat objektif membuat laporan observasi terpercaya',
      },
    ],
    artCards: [
      {
        badge: 'Struktur 1',
        title: 'Pernyataan Umum',
        detail: 'Memperkenalkan definisi umum dan klasifikasi ilmiah objek yang diamati.',
      },
      {
        badge: 'Struktur 2',
        title: 'Deskripsi Bagian',
        detail: 'Merinci bagian fisik, ukuran, makanan, habitat, serta perilaku khas objek.',
      },
      {
        badge: 'Struktur 3',
        title: 'Deskripsi Manfaat',
        detail: 'Menjelaskan fungsi, kegunaan bagi manusia/alam, dan simpulan pengamatan.',
      },
    ],
    keyConcepts: [
      { term: 'Objektif', definition: 'Sikap menyampaikan informasi berdasarkan fakta nyata tanpa dipengaruhi perasaan atau pendapat pribadi.' },
      { term: 'Kalimat Definisi', definition: 'Kalimat yang menjelaskan pengertian umum suatu objek, umumnya memakai kata adalah, ialah, atau merupakan.' },
      { term: 'Klasifikasi', definition: 'Pengelompokan objek ke dalam kategori tertentu berdasarkan kesamaan ciri atau sifat ilmiahnya.' },
      { term: 'Deskripsi Bagian', definition: 'Bagian teks LHO yang memerinci komponen fisik, ukuran, makanan, serta perilaku objek.' },
      { term: 'Fakta vs Opini', definition: 'Fakta dapat dibuktikan kebenarannya (berukuran ±2 cm); opini berupa penilaian subjektif (sangat cantik).' },
      { term: 'Indikator Lingkungan', definition: 'Makhluk hidup yang kehadirannya menandakan kondisi kualitas udara, air, atau ekosistem sekitarnya.' },
    ],
    workedExample:
      'Membedakan Kalimat Fakta (LHO) vs Opini Pribadi:\n• Kalimat Opini (Hindari): "Menurut saya, kunang-kunang adalah serangga paling indah dan menakjubkan di malam hari."\n• Kalimat Objektif LHO (Tepat): "Kunang-kunang menghasilkan cahaya dingin alami tanpa kandungan sinar ultraviolet untuk menarik pasangan dan mengecoh pemangsa."',
    reflectionQuestions: [
      'Mengapa teks Laporan Hasil Observasi (LHO) wajib ditulis secara objektif dan tidak memihak?',
      'Tuliskan kembali kalimat yang termasuk bagian Deskripsi Manfaat dari bacaan "Kunang-Kunang"!',
      'Apa perbedaan antara kalimat definisi dan kalimat deskripsi dalam teks LHO?',
    ],
    practiceTask:
      'Amatilah 1 objek di lingkungan sekolah atau rumahmu (mis. pohon mangga, kupu-kupu, tanaman lidah buaya, atau kantin sekolah). Tuliskan teks LHO singkat 3 paragraf lengkap dengan ketiga strukturnya: (1) Pernyataan Umum, (2) Deskripsi Bagian, dan (3) Deskripsi Manfaat—pastikan bebas dari kalimat opini!',
  },

  // =========================================================================
  // BAB 2 — Teks Anekdot
  // =========================================================================
  {
    id: 'ba-bindo-x-ganjil-bab2',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Bahasa Indonesia X (Ganjil)',
    title: 'Mengungkapkan Kritik Lewat Senyuman (Teks Anekdot)',
    bookField: 'Bab 2',
    bookGrade: 'X',
    bookTheme: 'Bab 2 · Teks Anekdot & Kritik Sosial',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Memahami fungsi kritik halus yang lucu dan santun, lima struktur teks anekdot (abstraksi, orientasi, krisis, reaksi, koda), serta bedah teks "Kursi Empuk Sang Dosen".',
    coverKey: 'bindo_x_ganjil_bab2',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 35,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian dan tujuan teks anekdot sebagai humor yang memuat kritik sosial atau sindiran halus.',
      'Mengidentifikasi lima struktur teks anekdot: abstraksi, orientasi, krisis, reaksi, dan koda.',
      'Menganalisis makna tersirat serta pesan sosial di balik kelucuan cerita anekdot.',
      'Menulis teks anekdot singkat yang santun, lucu, kreatif, dan menggugah kesadaran positif.',
    ],
    summary:
      'Tahukah kamu bahwa kritik terhadap kebiasaan kurang baik atau layanan publik tidak harus disampaikan dengan amarah? Lewat teks anekdot, sebuah sindiran bisa hadir lewat cerita singkat yang jenaka—membuat pembaca tertawa sekaligus merenung! Di bab ini, kamu akan membedah lima struktur pembangun anekdot melalui bacaan "Kursi Empuk Sang Dosen" dan belajar meramu humor cerdas yang tetap santun.',
    sections: [
      {
        heading: '1. Pengertian & Tujuan Teks Anekdot',
        body:
          'Teks anekdot adalah cerita singkat yang lucu dan menarik, biasanya digunakan untuk menyampaikan kritik sosial atau sindiran secara halus terhadap fenomena masyarakat, kebiasaan sehari-hari, maupun layanan publik.\n\nBerbeda dengan lelucon (humor biasa) yang semata-mata bertujuan menghibur agar orang tertawa, anekdot selalu menyimpan pesan bermakna atau refleksi moral di balik kelucuannya. Tokohnya dapat berupa orang terkenal, pejabat, tokoh publik, atau tokoh rekaan yang dekat dengan keseharian pembaca.',
        highlights: [
          'Cerita Singkat yang Lucu & Menggelitik',
          'Menyimpan Kritik Sosial / Sindiran Halus',
          'Tetap Santun & Tidak Menyerang Fisik',
          'Beda dari Humor Biasa: Ada Pesan Moral',
        ],
        imageCaption: 'Kritik sosial yang disampaikan lewat senyuman lebih mudah diterima dan direnungkan',
      },
      {
        heading: '2. Lima Struktur Utama Teks Anekdot',
        body:
          'Sebuah anekdot yang utuh dan "kena" punchline-nya umumnya terdiri atas lima bagian:\n1. Abstraksi: Kalimat pembuka atau gambaran awal yang memancing rasa penasaran pembaca.\n2. Orientasi: Pengenalan latar tempat, waktu, suasana, dan tokoh-tokoh yang terlibat dalam cerita.\n3. Krisis: Bagian puncak masalah, kejanggalan, atau kelucuan yang memuat inti sindiran.\n4. Reaksi: Tanggapan atau tindakan tokoh (tertawa, terkejut, tersindir, atau membalas kata) terhadap situasi konyol tersebut.\n5. Koda: Penutup cerita yang menegaskan pesan, simpulan, atau makna tersirat bagi pembaca.',
        highlights: [
          '1. Abstraksi (Gambaran Awal)',
          '2. Orientasi (Latar & Tokoh)',
          '3. Krisis (Puncak Kelucuan & Sindiran)',
          '4. Reaksi (Tanggapan Tokoh)',
          '5. Koda (Penutup & Makna Tersirat)',
        ],
        imageCaption: 'Lima tahap berurutan membangun humor menuju sindiran cerdas pada bagian krisis',
      },
      {
        heading: '3. Bacaan Contoh: "Kursi Empuk Sang Dosen"',
        body:
          'Simak teks anekdot singkat berikut dan perhatikan setiap bagian strukturnya:\n\n• Abstraksi:\nDua mahasiswa mengobrol di kantin kampus tentang kebiasaan unik dosen mata kuliah politik mereka.\n\n• Orientasi:\nPada suatu siang, Budi bertanya heran mengapa dosen tersebut selalu duduk dan tidak pernah berdiri saat mengajar di kelas.\n\n• Krisis:\nAndi menimpali bahwa kebiasaan itu muncul karena sang dosen juga merangkap jabatan di pemerintahan. Jika berdiri sebentar saja, sang dosen khawatir kursinya langsung direbut orang lain.\n\n• Reaksi:\nBudi pun tertawa kecut memahami sindiran soal pejabat yang enggan melepas jabatannya.\n\n• Koda:\nMereka kemudian kembali menyeduh es teh sambil berharap pemimpin di masa depan lebih mementingkan pengabdian daripada sekadar menjaga "kursi".',
        highlights: [
          'Latar: Obrolan Dua Mahasiswa di Kantin',
          'Metafora "Kursi": Jabatan / Kekuasaan',
          'Sindiran Halus: Pejabat Enggan Melepas Jabatan',
          'Humor Cerdas & Tetap Etis',
        ],
        imageCaption: 'Analogi "kursi empuk" menyindir secara jenaka fenomena jabatan tanpa menyebut nama',
      },
      {
        heading: '4. Kaidah Kebahasaan & Etika Menyusun Kritik Lucu',
        body:
          'Ciri kebahasaan yang sering muncul pada teks anekdot antara lain:\n• Kalimat Masa Lampau & Konjungsi Waktu: Pada suatu hari, kemudian, akhirnya, ketika.\n• Pertanyaan Retoris: Pertanyaan yang sebenarnya tidak butuh jawaban karena sindirannya sudah jelas (contoh: "Apa tidak lelah duduk terus, Pak?").\n• Majas Sindiran (Ironi / Sinisme / Metafora): Menggunakan perbandingan halus seperti "kursi empuk" untuk jabatan.\n• Etika Kritik: Arahkan sindiran pada perilaku atau sistem—bukan menghina fisik, suku, agama, atau martabat pribadi seseorang.',
        highlights: [
          'Konjungsi Waktu: Kemudian · Ketika · Akhirnya',
          'Pertanyaan Retoris & Majas Ironi/Metafora',
          'Kritik Perilaku/Sistem, Bukan Fisik Pribadi',
        ],
        imageCaption: 'Anekdot yang baik menyentil nurani tanpa menyakiti martabat sesama',
      },
    ],
    artCards: [
      {
        badge: 'Awal',
        title: 'Abstraksi & Orientasi',
        detail: 'Memancing rasa ingin tahu pembaca lalu memperkenalkan tokoh, tempat, dan waktu kejadian.',
      },
      {
        badge: 'Inti',
        title: 'Krisis (Sindiran)',
        detail: 'Menghadirkan kejanggalan atau plesetan cerdas yang menjadi inti kritik sosial dalam cerita.',
      },
      {
        badge: 'Akhir',
        title: 'Reaksi & Koda',
        detail: 'Respons tokoh terhadap kelucuan diikuti penutup yang meninggalkan pesan bermakna.',
      },
    ],
    keyConcepts: [
      { term: 'Anekdot', definition: 'Cerita singkat jenaka yang bertujuan menghibur sekaligus menyampaikan kritik sosial secara halus.' },
      { term: 'Krisis', definition: 'Bagian paling menentukan dalam anekdot yang memunculkan kejanggalan, kelucuan, sekaligus sindiran utama.' },
      { term: 'Makna Tersirat', definition: 'Pesan kritik atau moral yang tidak diucapkan secara langsung melainkan diselipkan melalui analogi/humor.' },
      { term: 'Pertanyaan Retoris', definition: 'Pertanyaan yang tidak memerlukan jawaban karena maksudnya sudah dipahami atau bersifat menyindir.' },
      { term: 'Majas Ironi', definition: 'Gaya bahasa sindiran halus dengan mengucapkan kata yang berlawanan dari makna sebenarnya.' },
      { term: 'Koda', definition: 'Bagian penutup opsional dalam anekdot yang merangkum suasana akhir dan pesan tersirat cerita.' },
    ],
    workedExample:
      'Membedah Makna Tersirat "Kursi Empuk Sang Dosen":\n• Makna Harfiah (Tersurat): Dosen takut kursi duduknya di kelas dipakai orang lain kalau ia berdiri.\n• Makna Kritik (Tersirat): Metafora "kursi" melambangkan jabatan publik. Sindiran ini mengkritik fenomena pejabat yang terlalu nyaman dengan kekuasaan hingga takut kehilangan jabatannya.',
    reflectionQuestions: [
      'Apa perbedaan utama antara teks humor biasa dengan teks anekdot?',
      'Sebutkan lima struktur teks anekdot secara berurutan dan jelaskan bagian mana yang memuat inti sindiran!',
      'Apa makna tersirat dari ungkapan "khawatir kursinya langsung direbut orang lain" pada cerita di atas?',
    ],
    practiceTask:
      'Buatlah 1 teks anekdot singkat (150–250 kata) bertema kehidupan sekolah atau layanan publik (mis. antrean kantin, kebiasaan buang sampah sembarangan, atau ketepatan waktu rapat). Tandai kelima strukturnya: Abstraksi, Orientasi, Krisis, Reaksi, dan Koda—serta tuliskan 1 kalimat makna tersiratnya di bawah cerita!',
  },

  // =========================================================================
  // BAB 3 — Cerita Rakyat (Hikayat)
  // =========================================================================
  {
    id: 'ba-bindo-x-ganjil-bab3',
    subjectName: 'Bahasa Indonesia',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Bahasa Indonesia X (Ganjil)',
    title: 'Menyusuri Nilai dalam Cerita Lintas Zaman (Hikayat)',
    bookField: 'Bab 3',
    bookGrade: 'X',
    bookTheme: 'Bab 3 · Cerita Rakyat / Hikayat Melayu',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Ganjil — Mengenal sastra Melayu lama, lima ciri utama hikayat (kemustahilan, kesaktian, istana sentris, anonim, bahasa arkais), nilai moral lintas zaman, serta contoh hikayat populer Nusantara.',
    coverKey: 'bindo_x_ganjil_bab3',
    fase: 'Fase E',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Bahasa Indonesia Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian dan fungsi hikayat sebagai sastra Melayu lama (pelipur lara dan pewaris nilai moral).',
      'Mengidentifikasi lima ciri khas hikayat: kemustahilan, kesaktian tokoh, istana sentris, anonim, dan bahasa arkais.',
      'Menemukan nilai-nilai kehidupan (moral, sosial, budaya, religius, edukasi) yang masih relevan hingga masa kini.',
      'Mengadaptasi pesan hikayat klasik menjadi cerita pendek modern berbahasa Indonesia masa kini.',
    ],
    summary:
      'Bayangkan seekor burung bayan yang sangat bijaksana mampu bercerita setiap malam demi mencegah perbuatan buruk, atau seorang putri lahir dari bunga kemuning yang harum! Inilah pesona Hikayat—harta karun sastra Melayu lama yang bukan hanya menghibur sebagai pelipur lara, tetapi juga menyimpan nasihat moral, kebijaksanaan, dan budi pekerti luhur yang tetap relevan bagi remaja masa kini.',
    sections: [
      {
        heading: '1. Pengertian & Fungsi Hikayat dalam Sastra Nusantara',
        body:
          'Hikayat adalah karya sastra Melayu lama berbentuk prosa (karangan bebas) yang mengisahkan kehidupan keluarga istana, kaum bangsawan, atau tokoh-tokoh heroik dengan kesaktian luar biasa.\n\nPada masa lampau, hikayat memiliki dua fungsi besar:\n• Pelipur Lara: Dibacakan atau dituturkan secara lisan untuk menghibur masyarakat, melepas penat, dan menumbuhkan imajinasi.\n• Pewaris Nilai Moral: Di balik kisah ajaibnya, hikayat menyelipkan ajaran kejujuran, bakti kepada orang tua, kebijaksanaan pemimpin, keberanian membela kebenaran, serta kesetiaan kepada sahabat.',
        highlights: [
          'Sastra Melayu Lama Berbentuk Prosa',
          'Kisah Istana, Bangsawan & Kesaktian',
          'Fungsi 1: Pelipur Lara / Hiburan Rakyat',
          'Fungsi 2: Sarana Pewarisan Nilai Moral',
        ],
        imageCaption: 'Hikayat lisan dan naskah klasik menjadi penjaga kearifan budaya Nusantara',
      },
      {
        heading: '2. Lima Ciri Khas Utama Hikayat',
        body:
          'Untuk mengenali sebuah teks termasuk hikayat atau bukan, periksa lima ciri khas berikut:\n1. Kemustahilan: Terdapat kejadian di luar nalar manusia biasa—misalnya burung bayan yang pandai menasihati seperti manusia atau tokoh yang lahir dari benda ajaib.\n2. Kesaktian Tokoh: Tokoh utama memiliki kekuatan gaib luar biasa untuk menaklukkan raksasa, mengatasi malapetaka, atau mengalahkan musuh.\n3. Istana Sentris: Latar cerita hampir selalu berpusat di lingkungan kerajaan, puri, istana, atau taman raja beserta bangsawannya.\n4. Anonim: Nama pengarang aslinya tidak diketahui karena dahulu hikayat dituturkan dari mulut ke mulut secara turun-temurun.\n5. Bahasa Arkais: Menggunakan kosakata Melayu klasik yang jarang dipakai hari ini, seperti hatta (lalu/kemudian), sebermula (pada mulanya), syahdan (selanjutnya), alkisah (ceritanya), dan titah (perintah raja).',
        highlights: [
          'Kemustahilan (Kejadian di Luar Nalar)',
          'Kesaktian Tokoh (Kekuatan Luar Biasa)',
          'Istana Sentris (Berlatar Kerajaan)',
          'Anonim (Pengarang Tidak Diketahui)',
          'Bahasa Arkais (Hatta, Sebermula, Syahdan, Titah)',
        ],
        imageCaption: 'Lima penanda khas yang langsung membedakan hikayat dari cerpen modern',
      },
      {
        heading: '3. Empat Judul Hikayat Populer Nusantara',
        body:
          'Beberapa judul hikayat terkenal yang kaya nilai keteladanan untuk bahan bacaan dan diskusi kelas X:\n• Hikayat Bayan Budiman: Kisah burung bayan cerdas yang setiap malam bercerita penuh hikmah agar seorang istri tetap setia dan bijaksana.\n• Hikayat Hang Tuah: Kisah kepahlawanan, kesetiaan, dan persaudaraan ksatria Melayu dalam membela keadilan negeri.\n• Hikayat Panji Semirang: Petualangan penuh penyamaran dan keteguhan hati dalam mencari kebenaran serta cinta yang tulus.\n• Hikayat Bunga Kemuning: Kisah seorang putri bungsu yang rendah hati, tulus berbakti, dan selalu menebar kebaikan bagi ayahnya.',
        highlights: [
          'Hikayat Bayan Budiman (Kecerdasan & Kesetiaan)',
          'Hikayat Hang Tuah (Keberanian & Pengabdian)',
          'Hikayat Panji Semirang (Keteguhan Hati)',
          'Hikayat Bunga Kemuning (Kerendahan Hati)',
        ],
        imageCaption: 'Tokoh bijaksana dan pesan moral dalam hikayat klasik tetap hidup hingga kini',
      },
      {
        heading: '4. Menggali Nilai Lintas Zaman & Mengubah ke Cerpen',
        body:
          'Meski berlatar kerajaan masa lalu, nilai-nilai dalam hikayat tetap cocok dengan kehidupan pelajar masa kini:\n• Nilai Moral: Jujur, rendah hati, menepati janji, tidak serakah.\n• Nilai Sosial: Gotong royong, setia kawan, adil kepada yang lemah.\n• Nilai Budaya & Religius: Menghormati orang tua, bersyukur, serta memohon petunjuk Tuhan saat menghadapi ujian.\n• Nilai Edukasi: Menuntut ilmu, berpikir cerdas, dan berunding sebelum bertindak.\n\nSalah satu latihan seru di kelas X adalah mengubah penggalan hikayat menjadi cerita pendek modern—menghilangkan kata arkais, mengganti alur panjang dengan dialog ringkas, namun tetap mempertahankan nilai moral utamanya!',
        highlights: [
          'Nilai: Moral · Sosial · Budaya · Religius · Edukasi',
          'Relevan untuk Karakter Pelajar Era Modern',
          'Adaptasi: Ubah Kata Arkais ke Bahasa Baku Kini',
        ],
        imageCaption: 'Pesan moral hikayat dapat dihidupkan kembali lewat format cerpen atau komik modern',
      },
    ],
    artCards: [
      {
        badge: 'Ciri 1–3',
        title: 'Mustahil · Sakti · Istana',
        detail: 'Memuat kejadian ajaib di luar nalar, tokoh berkekuatan luar biasa, dan latar kehidupan kerajaan.',
      },
      {
        badge: 'Ciri 4–5',
        title: 'Anonim & Arkais',
        detail: 'Pengarang tak dikenal (tradisi lisan) dan memakai kata klasik seperti hatta, sebermula, syahdan, titah.',
      },
      {
        badge: 'Relevansi',
        title: 'Nilai Lintas Zaman',
        detail: 'Kejujuran, kerendahan hati, kesetiaan, dan kebijaksanaan tetap bermakna bagi generasi sekarang.',
      },
    ],
    keyConcepts: [
      { term: 'Hatta / Syahdan', definition: 'Kata arkais penghubung antarperistiwa dalam hikayat yang bermakna "lalu", "kemudian", atau "selanjutnya".' },
      { term: 'Sebermula / Alkisah', definition: 'Kata pembuka cerita dalam sastra Melayu klasik yang berarti "pada mulanya" atau "diceritakan bahwa".' },
      { term: 'Titah', definition: 'Kosakata arkais yang berarti perintah resmi atau ucapan raja kepada rakyat dan pengawalnya.' },
      { term: 'Istana Sentris', definition: 'Ciri latar hikayat yang selalu berpusat pada kehidupan raja, permaisuri, pangeran, dan lingkungan istana.' },
      { term: 'Anonim', definition: 'Karya sastra yang tidak mencantumkan nama pengarang asli karena diwariskan secara lisan lintas generasi.' },
      { term: 'Majas Arkais / Klasik', definition: 'Penggunaan kosakata dan ungkapan Melayu lama untuk membangun suasana agung khas cerita rakyat.' },
    ],
    workedExample:
      'Contoh Pengubahan Bahasa Arkais ke Bahasa Modern:\n• Kalimat Arkais: "Sebermula maka hatta sang raja pun bertitah kepada segala menteri agar berlaku adil."\n• Kalimat Modern: "Pada awalnya, sang raja lalu memerintahkan seluruh menterinya supaya bersikap adil kepada rakyat."',
    reflectionQuestions: [
      'Sebutkan lima ciri khas hikayat yang membedakannya dari cerita pendek modern!',
      'Apa arti kata arkais hatta, sebermula, syahdan, dan titah dalam bahasa Indonesia masa kini?',
      'Mengapa nilai moral dari hikayat seperti kejujuran dan kerendahan hati masih relevan bagi kehidupan pelajar SMA sekarang?',
    ],
    practiceTask:
      'Pilih salah satu hikayat populer (Hikayat Bayan Budiman, Hang Tuah, Panji Semirang, atau Bunga Kemuning). Bacalah ringkasannya lalu tuliskan: (1) 2 bukti ciri khas hikayat yang ditemukan, (2) 3 nilai kehidupan yang masih relevan hari ini, dan (3) adaptasi 1 paragraf adegan hikayat tersebut ke dalam bahasa cerita pendek modern!',
  },
];
