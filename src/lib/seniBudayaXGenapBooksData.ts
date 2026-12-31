import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Seni Budaya Kelas X Semester Genap
 * Mata Pelajaran: Seni Budaya
 * Kelas X · Fase E · Semester Genap · SMAN 2 Buay Bahuga
 *
 * Berfokus pada praktik pameran dan pertunjukan, peragaan gerak tari,
 * kritik seni lintas cabang, serta integrasi teater Kurikulum Merdeka:
 * 1. Seni Rupa   — Pameran & Kritik Karya Seni Rupa
 * 2. Seni Musik  — Pertunjukan & Kritik Musik
 * 3. Seni Tari   — Meragakan Gerak Tari Tradisional & Kritik Tari (Wiraga, Wirama, Wirasa)
 * 4. Seni Teater — Integrasi Seni Teater & Pergelaran Kolaboratif Kurikulum Merdeka
 */
export const SENI_BUDAYA_KELAS_X_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. SENI RUPA — Pameran dan Kritik Karya Seni Rupa
  // =========================================================================
  {
    id: 'ba-seni-budaya-x-genap-rupa',
    subjectName: 'Seni Budaya',
    chapterNumber: 5,
    chapterLabel: 'Buku 1 · Seni Rupa X (Genap)',
    title: 'Pameran Karya & Kritik Seni Rupa: Dari Perencanaan hingga Ulasan',
    bookField: 'Seni Rupa',
    bookGrade: 'X',
    bookTheme: 'Pameran Sekolah & Kritik Karya',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mempelajari pengertian, tujuan, 4 fungsi pameran (apresiasi, edukasi, rekreasi, prestasi), tahapan kepanitiaan sampai evaluasi, serta 4 jenis kritik karya seni rupa.',
    coverKey: 'seni_rupa_x_genap',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas X',
    learningObjectives: [
      'Menjelaskan pengertian, tujuan, manfaat, dan empat fungsi pameran seni rupa (apresiasi, edukasi, rekreasi, prestasi).',
      'Menyusun tahapan pelaksanaan pameran sekolah: kepanitiaan, proposal, kurasi, penataan ruang (display), dan evaluasi.',
      'Menerapkan empat langkah kritik karya seni rupa: mengamati (deskripsi), menganalisis, menafsirkan, dan menilai.',
      'Membedakan empat jenis kritik seni rupa: kritik populer, jurnalis, keilmuan, dan kependidikan.',
    ],
    summary:
      'Karya yang hebat tidak seharusnya hanya tersimpan rapi di dalam map! Saat lukisan, poster, patung, atau keramikmu dipajang dalam pameran sekolah, karya tersebut mulai "berbicara" dengan teman, guru, dan orang tua. Di buku ini, kamu akan belajar seluk-beluk merancang pameran seni rupa kelas X dari nol hingga evaluasi, sekaligus menjadi pengulas seni yang objektif lewat empat jenis kritik karya seni rupa.',
    sections: [
      {
        heading: '1. Pengertian, Tujuan & Empat Fungsi Pameran Seni Rupa',
        body:
          'Pameran karya seni rupa adalah kegiatan menyajikan hasil karya seni visual kepada khalayak agar dapat diamati, diapresiasi, dan didiskusikan bersama. Bagi siswa, pameran melatih kepercayaan diri, kemampuan bekerja dalam tim, serta tanggung jawab merawat karya bersama.\n\nEmpat fungsi utama pameran di sekolah:\n• Fungsi Apresiasi: Mengajak pengunjung menikmati, menghargai, dan memahami pesan di balik karya seniman muda.\n• Fungsi Edukasi: Menambah wawasan pengunjung mengenai teknik berkarya, sejarah, unsur rupa, dan nilai budaya.\n• Fungsi Rekreasi: Memberikan pengalaman visual yang menyegarkan, menyenangkan, dan menghibur bagi warga sekolah.\n• Fungsi Prestasi: Menjadi ruang unjuk karya terbaik sekaligus memotivasi siswa agar terus meningkatkan mutu karyanya.',
        highlights: [
          'Apresiasi: Menghargai Karya & Pesan Seniman',
          'Edukasi: Belajar Teknik & Nilai Budaya',
          'Rekreasi: Hiburan Visual yang Menyegarkan',
          'Prestasi: Ajang Unjuk Karya Terbaik Siswa',
        ],
        imageCaption: 'Empat fungsi utama pameran karya seni rupa di lingkungan sekolah',
      },
      {
        heading: '2. Tahapan Pelaksanaan Pameran Seni Rupa Sekolah',
        body:
          'Agar pameran berjalan rapi, nyaman, dan tepat waktu, panitia kelas perlu menempuh lima tahapan berurutan:\n1. Pembentukan Kepanitiaan: Membagi peran secara jelas (ketua, sekretaris, bendahara, seksi acara, publikasi, kurasi, perlengkapan/display, keamanan, dan dokumentasi).\n2. Penyusunan Proposal: Menuliskan latar belakang, tujuan, tema pameran, daftar karya, jadwal, tempat, anggaran biaya, serta susunan panitia untuk persetujuan sekolah.\n3. Kurasi & Pengumpulan Karya: Mengumpulkan karya siswa, menyeleksi kesesuaian tema dan kerapian, lalu membuat label identitas karya (judul, nama pembuat, kelas, medium, ukuran, tahun).\n4. Penataan Ruang (Display): Mengatur alur jalan pengunjung (sirkulasi), pencahayaan, tinggi gantungan lukisan sejajar pandangan mata, serta pedestal/meja untuk karya 3D.\n5. Pelaksanaan & Evaluasi: Menyambut pengunjung, mencatat buku tamu/kesan pesan, lalu menggelar rapat evaluasi mengenai kelebihan serta catatan perbaikan pameran berikutnya.',
        highlights: [
          '1. Pembentukan Struktur Kepanitiaan',
          '2. Penyusunan Proposal & Rencana Anggaran',
          '3. Kurasi, Seleksi & Label Karya',
          '4. Penataan Ruang (Display) & Pencahayaan',
          '5. Pelaksanaan, Buku Tamu & Evaluasi',
        ],
        imageCaption: 'Lima langkah terstruktur dari pembentukan panitia hingga evaluasi pameran',
      },
      {
        heading: '3. Empat Tahap Kritik Karya Seni Rupa yang Objektif',
        body:
          'Kritik seni bukanlah menjatuhkan karya teman, melainkan proses mengapresiasi dan menilai karya secara objektif agar pembuatnya semakin berkembang! Empat langkah utamanya adalah:\n• Mengamati / Deskripsi: Mencatat fakta yang benar-benar tampak (objek, judul, medium, ukuran, warna, dan tekstur).\n• Menganalisis: Menelaah penerapan unsur rupa (titik, garis, warna, ruang) dan prinsip komposisi (keseimbangan, irama, penekanan, proporsi).\n• Menafsirkan (Interpretasi): Menggali ide pokok, simbol visual, perasaan, dan pesan yang disampaikan karya.\n• Menilai (Evaluasi): Memberikan penilaian menyeluruh atas kekuatan karya, keorisinalan ide, serta saran perbaikan yang membangun dan santun.',
        highlights: [
          'Deskripsi: Catat Fakta Visual Apa Adanya',
          'Analisis: Kaji Unsur & Prinsip Komposisi',
          'Interpretasi: Tafsirkan Makna & Simbol',
          'Evaluasi: Penilaian & Saran Membangun',
        ],
        imageCaption: 'Empat langkah ilmiah membuat ulasan kritik seni yang adil dan objektif',
      },
      {
        heading: '4. Empat Jenis Kritik Karya Seni Rupa',
        body:
          'Tahukah kamu bahwa cara menulis kritik berbeda-beda tergantung siapa pembacanya dan apa tujuannya? Kenali empat jenis kritik seni rupa berikut:\n• Kritik Populer: Ditujukan untuk masyarakat umum dengan bahasa ringan, santai, dan mudah dipahami (sering dijumpai di majalah, blog seni, atau media sosial).\n• Kritik Jurnalis: Ulasan cepat, informatif, dan faktual oleh wartawan/penulis berita budaya yang dimuat di surat kabar atau portal berita daring setelah pameran berlangsung.\n• Kritik Keilmuan (Akademik): Ulasan mendalam berbasis teori sejarah seni, estetika, dan metode penelitian ilmiah oleh akademisi atau kurator ahli.\n• Kritik Kependidikan (Pedagogik): Kritik yang dipakai guru dan siswa di sekolah/kampus untuk melatih kepekaan rasa, pemahaman konsep, serta memberi umpan balik positif demi peningkatan mutu belajar.',
        highlights: [
          'Populer: Bahasa Ringan untuk Umum',
          'Jurnalis: Informatif & Cepat di Media Berita',
          'Keilmuan: Teori Mendalam & Metodologi Ilmiah',
          'Kependidikan: Pembelajaran & Umpan Balik Siswa',
        ],
        imageCaption: 'Empat jenis kritik seni berdasarkan sasaran pembaca dan pendekatannya',
      },
    ],
    artCards: [
      {
        badge: 'Pameran',
        title: '4 Fungsi Utama',
        detail: 'Apresiasi, edukasi, rekreasi, dan prestasi—hadir bersama saat karya siswa dipajang secara tertata.',
      },
      {
        badge: 'Kritik',
        title: '4 Langkah Ulasan',
        detail: 'Deskripsi (amati) → Analisis (bedah unsur/komposisi) → Interpretasi (makna) → Evaluasi (nilai & saran).',
      },
      {
        badge: 'Jenis',
        title: '4 Jenis Kritik',
        detail: 'Populer (umum), jurnalis (berita), keilmuan (akademik/teori), dan kependidikan (umpan balik belajar).',
      },
    ],
    keyConcepts: [
      { term: 'Kurasi Karya', definition: 'Proses menyeleksi, memilih, dan menyusun urutan karya sesuai tema pameran agar pesan pameran kuat dan selaras.' },
      { term: 'Display / Tata Ruang', definition: 'Penataan posisi karya 2D/3D, label identitas, pencahayaan, dan jalur pengunjung agar pameran nyaman dinikmati.' },
      { term: 'Pedestal / Sketsel', definition: 'Pedestal adalah tumpuan/meja untuk karya 3D; sketsel adalah sekat panel dinding tempat menggantung lukisan.' },
      { term: 'Kritik Kependidikan', definition: 'Jenis kritik seni di lingkungan sekolah yang menekankan pembinaan, apresiasi, dan saran membangun bagi siswa.' },
      { term: 'Kritik Jurnalis', definition: 'Ulasan pameran yang ditulis cepat, ringkas, dan faktual untuk pembaca media berita umum.' },
      { term: 'Label Karya', definition: 'Kartu keterangan kecil di dekat karya berisi judul, nama seniman, kelas, medium, ukuran, dan tahun pembuatan.' },
    ],
    workedExample:
      'Contoh Kritik Kependidikan Singkat — Karya Lukisan "Hutan Way Kanan di Pagi Hari" (Cat Air di Kertas A3):\n• Deskripsi: Menampilkan pepohonan hijau berlapis, sinar matahari keemasan menembus kabut tipis, dan sungai kecil berkelok.\n• Analisis: Sapuan transparan cat air berhasil menciptakan nuansa lembut; komposisi seimbang karena aliran sungai mengarahkan mata ke cahaya tengah.\n• Interpretasi: Mengungkapkan ketenangan alam serta ajakan menjaga kelestarian hutan daerah.\n• Evaluasi: Kekuatan utama ada pada gradasi cahaya pagi; saran perbaikan: pertegas sedikit bayangan batang pohon depan agar kedalaman ruang semakin kuat.',
    reflectionQuestions: [
      'Sebutkan 4 fungsi pameran seni rupa bagi siswa dan warga sekolah!',
      'Mengapa tahap kurasi dan penataan alur pengunjung (display) sangat menentukan keberhasilan sebuah pameran?',
      'Apa perbedaan utama antara kritik jurnalis, kritik keilmuan, dan kritik kependidikan?',
    ],
    practiceTask:
      'Susunlah rancangan mini pameran kelasmu pada 1 halaman kertas (tema, susunan 6 peran panitia inti, sketsa tata ruang/display karya 2D & 3D, serta jadwal persiapan), lalu tulis 1 contoh kritik kependidikan (4 langkah) untuk karya gambar temanmu!',
  },

  // =========================================================================
  // 2. SENI MUSIK — Pertunjukan dan Kritik Musik
  // =========================================================================
  {
    id: 'ba-seni-budaya-x-genap-musik',
    subjectName: 'Seni Budaya',
    chapterNumber: 6,
    chapterLabel: 'Buku 2 · Seni Musik X (Genap)',
    title: 'Pertunjukan Musik & Penulisan Kritik: Vokal, Solo hingga Ansambel',
    bookField: 'Seni Musik',
    bookGrade: 'X',
    bookTheme: 'Pertunjukan Sekolah & Kritik Musik',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Memahami konsep dan jenis pertunjukan musik (vokal, instrumen tunggal, ansambel), prosedur persiapan panggung sekolah, serta 4 tahap menulis kritik musik yang tajam.',
    coverKey: 'seni_musik_x_genap',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas X',
    learningObjectives: [
      'Menjelaskan konsep dan jenis pertunjukan musik: penyajian vokal, instrumen tunggal (solo), dan ansambel.',
      'Merancang prosedur serta teknik mempersiapkan pertunjukan musik di lingkungan sekolah secara rapi.',
      'Menerapkan empat tahap penulisan kritik musik: deskripsi, analisis unsur musikal, interpretasi makna, dan evaluasi.',
      'Menyusun ulasan pertunjukan musik sekolah secara objektif, santun, dan berdasarkan bukti bunyi.',
    ],
    summary:
      'Lampu panggung mulai meredup, penonton terdiam, lalu ketukan pertama kendang dan gitar memecah keheningan aula sekolah! Pertunjukan musik selalu terasa magis ketika dipersiapkan dengan matang. Di buku ini, kamu akan mempelajari ragam format pertunjukan musik (dari vokal solo hingga ansambel), langkah menyiapkan konser sekolah yang lancar, serta cara menulis ulasan kritik musik yang profesional.',
    sections: [
      {
        heading: '1. Konsep & Jenis Penyajian Pertunjukan Musik',
        body:
          'Pertunjukan musik adalah penyajian karya bunyi secara langsung kepada penonton—baik untuk tujuan hiburan, edukasi, perayaan sekolah, maupun pelestarian budaya. Berdasarkan format penyajiannya, ada tiga kelompok utama yang sering dipentaskan di sekolah:\n• Penyajian Vokal: Menampilkan keindahan suara manusia, baik vokal solo (1 penyanyi), duet/trio/kuartet, vokal grup (dengan aransemen bebas & koreografi ringan), maupun paduan suara (harmoni pembagian suara sopran, alto, tenor, bas).\n• Instrumen Tunggal (Solo): Seorang pemusik tampil mandiri memamerkan penguasaan teknik dan ekspresi satu alat musik (misalnya gitar klasik solo, piano solo, biola, atau kecapi).\n• Ansambel: Permainan musik bersama oleh beberapa pemain. Terdiri atas ansambel sejenis (semua memainkan alat serupa, misal ansambel angklung atau suling) dan ansambel campuran (memadukan beberapa jenis alat musik seperti gitar, keyboard, biola, angklung, dan kendang).',
        highlights: [
          'Penyajian Vokal: Solo, Grup & Paduan Suara',
          'Instrumen Tunggal: Penguasaan Teknik Mandiri',
          'Ansambel Sejenis: Satu Keluarga Alat Musik',
          'Ansambel Campuran: Harmoni Lintas Instrumen',
        ],
        imageCaption: 'Tiga format utama pertunjukan musik yang kerap hadir di pentas seni sekolah',
      },
      {
        heading: '2. Prosedur & Teknik Persiapan Pertunjukan Sekolah',
        body:
          'Penampilan 5 menit yang mulus adalah hasil persiapan berminggu-minggu! Berikut prosedur inti menyiapkan pertunjukan musik sekolah:\n1. Perencanaan Konsep & Repertoar: Menentukan tema konser, memilih lagu sesuai kemampuan pemain dan suasana acara, serta menyusun urutan tampil (rundown).\n2. Pembagian Peran & Latihan Bertahap: Memisahkan tim pemain (pengisi melodi, harmoni, ritme) dan kru teknis (tata suara/sound system, tata panggung, pencahayaan, dokumentasi).\n3. Pemanasan & Cek Teknis (Soundcheck): Menyesuaikan volume mikrofon, posisi speaker agar tidak berdengung (feedback), serta melakukan stem (menyamakan nada dasar seluruh alat musik).\n4. Gladi Resik (Latihan Umum): Menjalankan seluruh susunan acara seperti hari pentas sesungguhnya untuk mengecek transisi keluar–masuk panggung dan ketepatan durasi.',
        highlights: [
          '1. Pilih Tema, Lagu & Urutan Tampil',
          '2. Bagi Peran Pemain & Kru Tata Suara',
          '3. Stem Instrumen & Cek Sound System',
          '4. Gladi Resik & Evaluasi Akhir',
        ],
        imageCaption: 'Urutan kerja rapi memastikan pertunjukan musik tampil prima tanpa kendala teknis',
      },
      {
        heading: '3. Empat Tahap Penulisan Kritik Musik',
        body:
          'Kritik musik membantu penonton memahami kualitas pertunjukan sekaligus memberi masukan berharga bagi pemain. Empat tahap wajibnya adalah:\n• Tahap 1 — Deskripsi: Tuliskan identitas pertunjukan secara faktual (judul lagu, nama penampil/ansambel, format penyajian, instrumen yang dipakai, jumlah pemain, waktu dan tempat).\n• Tahap 2 — Analisis Unsur Musikal: Bedah kualitas melodi (ketepatan nada/intonasi), ritme (kestabilan ketukan dan tempo), harmoni (keselarasan akor/suara pengiring), dinamika (pengaturan keras–lembut), serta keseimbangan timbre antaralat.\n• Tahap 3 — Interpretasi Makna: Jelaskan suasana, cerita, dan pesan emosional yang berhasil dibangun oleh penampilan tersebut (misal haru, megah, riang, atau membangkitkan semangat).\n• Tahap 4 — Evaluasi Kualitas: Berikan penilaian objektif mengenai kekuatan utama pertunjukan (mis. kekompakan tim, interaksi panggung) serta saran perbaikan konkret untuk latihan berikutnya.',
        highlights: [
          'Deskripsi: Fakta Karya, Format & Instrumen',
          'Analisis: Melodi, Ritme, Harmoni & Dinamika',
          'Interpretasi: Suasana & Makna Pertunjukan',
          'Evaluasi: Kekuatan Utama & Saran Konstruktif',
        ],
        imageCaption: 'Struktur empat tahap membantu siswa menyusun ulasan konser musik secara objektif',
      },
      {
        heading: '4. Etika Menonton & Menilai Pertunjukan Musik',
        body:
          'Penonton yang cerdas turut menentukan kualitas sebuah pertunjukan! Biasakan etika apresiasi musik berikut:\n• Simak dengan tenang selama lagu dimainkan—hindari mengobrol keras atau mengganggu konsentrasi pemain.\n• Berikan tepuk tangan hangat di akhir lagu atau setelah seluruh bagian selesai.\n• Saat menulis kritik, gunakan kalimat santun dan spesifik (contoh baik: "Ketukan kendang pada bagian reff sedikit tergesa sehingga tempo naik", bukan sekadar "kurang bagus").',
        highlights: [
          'Simak Tenang & Hargai Fokus Pemain',
          'Tepuk Tangan Tepat Waktu di Akhir Lagu',
          'Sampaikan Kritik Santun & Spesifik',
        ],
        imageCaption: 'Apresiasi penonton dan kritik yang santun menumbuhkan ekosistem musik sekolah',
      },
    ],
    artCards: [
      {
        badge: 'Format',
        title: '3 Jenis Penyajian',
        detail: 'Vokal (solo/grup/paduan suara), instrumen tunggal (solo), serta ansambel sejenis maupun campuran.',
      },
      {
        badge: 'Persiapan',
        title: 'Kunci Panggung Lancar',
        detail: 'Rundown jelas, stem alat musik, soundcheck bebas feedback, serta gladi resik menyeluruh.',
      },
      {
        badge: 'Kritik',
        title: '4 Tahap Ulasan Musik',
        detail: 'Deskripsi → Analisis unsur (melodi/ritme/harmoni/dinamika) → Interpretasi → Evaluasi.',
      },
    ],
    keyConcepts: [
      { term: 'Ansambel Sejenis', definition: 'Pertunjukan musik bersama menggunakan alat musik dari satu jenis yang sama (misal ansambel angklung atau suling).' },
      { term: 'Ansambel Campuran', definition: 'Pertunjukan musik bersama yang memadukan berbagai jenis alat musik berbeda (melodis, harmonis, ritmis).' },
      { term: 'Soundcheck', definition: 'Uji coba keseimbangan volume mikrofon dan speaker sebelum pertunjukan dimulai agar bunyi terdengar jernih.' },
      { term: 'Stem (Tuning)', definition: 'Menyelaraskan tinggi–rendah nada dasar seluruh instrumen agar tidak terdengar sumbang saat bermain bersama.' },
      { term: 'Gladi Resik', definition: 'Latihan umum terakhir sebelum pentas yang meniru urutan, durasi, serta teknis acara sesungguhnya.' },
      { term: 'Keseimbangan Dinamika', definition: 'Pengaturan volume bunyi antaralat agar melodi utama tetap terdengar jelas dan tidak tertutup pengiring.' },
    ],
    workedExample:
      'Contoh Ulasan Kritik Musik Singkat — Ansambel Campuran Kelas X "Lagu Sang Bumi Ruwa Jurai":\n• Deskripsi: Dibawakan oleh 6 siswa (1 vokal, 1 gitar, 1 biola, 2 angklung, 1 kendang) di aula sekolah.\n• Analisis: Melodi vokal dan biola terdengar tepat nada, tempo stabil sepanjang bait pertama, namun pada bagian puncak volume kendang sedikit menenggelamkan suara angklung. Transisi dinamika lembut–keras berjalan cukup rapi.\n• Interpretasi: Aransemen memadukan unsur modern dan daerah sehingga membangkitkan rasa bangga pada budaya Lampung.\n• Evaluasi: Kekompakan dan ekspresi panggung sangat baik; saran: kurangi jarak mikrofon kendang saat soundcheck agar bunyi angklung lebih seimbang.',
    reflectionQuestions: [
      'Jelaskan perbedaan antara ansambel sejenis dan ansambel campuran beserta contohnya!',
      'Mengapa kegiatan stem instrumen dan gladi resik tidak boleh dilewati sebelum pertunjukan sekolah?',
      'Bagaimana cara mengubah komentar "mainnya kurang kompak" menjadi kalimat kritik musik yang membangun dan jelas?',
    ],
    practiceTask:
      'Amatilah 1 pertunjukan musik (langsung di sekolah atau video pentas pelajar yang sah). Susunlah ulasan kritik musik lengkap 4 paragraf mengikuti tahap Deskripsi, Analisis Unsur Musikal (melodi, ritme, harmoni, dinamika), Interpretasi Makna, dan Evaluasi!',
  },

  // =========================================================================
  // 3. SENI TARI — Gerak Tari Tradisional & Kritik Tari
  // =========================================================================
  {
    id: 'ba-seni-budaya-x-genap-tari',
    subjectName: 'Seni Budaya',
    chapterNumber: 7,
    chapterLabel: 'Buku 3 · Seni Tari X (Genap)',
    title: 'Peragaan Gerak Tari Tradisional & Kritik Wiraga, Wirama, Wirasa',
    bookField: 'Seni Tari',
    bookGrade: 'X',
    bookTheme: 'Gerak Dasar Tari & Kritik Estetis',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Melatih teknik gerak dasar tari tradisional (kepala, badan, tangan, kaki) sesuai hitungan dan iringan berkelompok, serta menyusun kritik tari berbasis wiraga, wirama, dan wirasa.',
    coverKey: 'seni_tari_x_genap',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas X',
    learningObjectives: [
      'Mempraktikkan teknik gerak dasar tari tradisional pada empat bagian tubuh: kepala, badan, tangan, dan kaki.',
      'Merangkai gerak dasar sesuai hitungan dan iringan menjadi penyajian tari berkelompok yang kompak.',
      'Menjelaskan nilai estetis tari tradisional melalui tiga pilar penilaian: wiraga, wirama, dan wirasa.',
      'Menyusun ulasan kritik tari tertulis secara santun, terukur, dan berbasis pengamatan nyata.',
    ],
    summary:
      'Mengamati tarian saja memang indah, tetapi meragakannya langsung bersama teman sekelompok menghadirkan pengalaman yang jauh lebih seru! Di buku semester genap ini, kamu akan diajak mempelajari teknik dasar gerak kepala, badan, tangan, dan kaki sesuai hitungan, menyusun penampilan kelompok yang kompak, lalu mengasah kejelian matamu untuk menulis kritik tari berdasarkan tiga pilar klasik Nusantara: Wiraga, Wirama, dan Wirasa.',
    sections: [
      {
        heading: '1. Teknik Gerak Dasar Tari Tradisional (4 Bagian Tubuh)',
        body:
          'Tari tradisional Nusantara kaya akan detail gerak yang terkoordinasi rapi dari ujung kepala sampai ujung kaki. Empat bagian utama yang perlu kamu latih secara bertahap:\n• Gerak Kepala: Tolehan (menoleh lembut ke kiri/kanan), anggukan, gedeg/gilek (gerak menyamping halus bertumpu leher), serta arah pandang mata yang selalu mengikuti gerak tangan.\n• Gerak Badan: Sikap tegak, mendak/rendah (sedikit menekuk lutut untuk kestabilan), condong ke depan/samping, dan liukan punggung yang menjaga pusat keseimbangan.\n• Gerak Tangan: Beragam sikap jari (seperti ngrayung, nyempurit, ukel/memutar pergelangan tangan, atau mengayun selendang/kipas) yang memberi karakter halus maupun gagah.\n• Gerak Kaki: Melangkah ritmis (trisig, srisig, tanjak, hentakan, atau silang kaki) sebagai pondasi penopang berat tubuh dan pembentuk pola lantai.',
        highlights: [
          'Kepala: Tolehan, Gilek & Fokus Pandangan Mata',
          'Badan: Sikap Tegak, Mendak & Keseimbangan',
          'Tangan: Sikap Jari, Ukel & Ayunan Properti',
          'Kaki: Langkah Ritmis, Tanjak & Penopang Berat',
        ],
        imageCaption: 'Koordinasi kepala, badan, tangan, dan kaki melahirkan gerak tari yang utuh',
      },
      {
        heading: '2. Merangkai Gerak Berkelompok Sesuai Iringan & Hitungan',
        body:
          'Menari bersama dalam kelompok menuntut keserempakan dan kepekaan terhadap sesama penari! Empat langkah merangkai penyajian tari berkelompok:\n1. Penguasaan Hitungan (1×8): Hafalkan setiap ragam gerak memakai hitungan delapan ketukan agar tempo seluruh anggota seragam.\n2. Penyelarasan Iringan Musik: Latih transisi gerak mengikuti aksen kendang, gong, atau tepukan internal sehingga perpindahan ragam tepat pada ketukan jatuh.\n3. Komposisi Pola Lantai: Rancang minimal 2–3 perpindahan formasi (misalnya dari garis lurus → diagonal → setengah lingkaran) agar seluruh penari terlihat jelas.\n4. Keserempakan & Kebersamaan: Gunakan titik fokus arah hadap bersama dan saling memberi ruang aman saat mengayunkan tangan atau properti.',
        highlights: [
          '1. Hafalkan Ragam dengan Hitungan 1×8',
          '2. Ikuti Aksen Iringan Kendang / Ketukan',
          '3. Sisipkan 2–3 Perpindahan Pola Lantai',
          '4. Jaga Keserempakan & Jarak Aman',
        ],
        imageCaption: 'Kekompakan hitungan dan transisi pola lantai menghidupkan tari berkelompok',
      },
      {
        heading: '3. Tiga Pilar Nilai Estetis & Kritik Tari: Wiraga, Wirama, Wirasa',
        body:
          'Dalam tradisi seni tari Indonesia, keindahan sekaligus kualitas sebuah pertunjukan dinilai secara seimbang melalui tiga unsur utama (Tri-Wira):\n• Wiraga (Raga / Gerak): Penguasaan teknik fisik—ketepatan sikap kepala, badan, tangan, kaki, kelenturan, keseimbangan, serta kekompakan formasi kelompok.\n• Wirama (Irama): Kesesuaian gerak dengan ketukan, hitungan, tempo, dan dinamika musik pengiring. Penari yang baik tidak mendahului maupun tertinggal dari irama!\n• Wirasa (Penghayatan / Rasa): Ekspresi wajah, tatapan mata, dan penjiwaan batin penari yang menghidupkan karakter tarian—sehingga penonton ikut merasakan kegembiraan, keagungan, atau keharuan cerita tari.',
        highlights: [
          'Wiraga: Ketepatan Teknik Gerak & Kekompakan Fisik',
          'Wirama: Kesesuaian Ketukan, Tempo & Iringan',
          'Wirasa: Ekspresi Wajah & Penghayatan Karakter',
        ],
        imageCaption: 'Wiraga, wirama, dan wirasa menjadi standar utama penulisan kritik tari Nusantara',
      },
      {
        heading: '4. Langkah Menulis Ulasan Kritik Tari',
        body:
          'Agar tulisan kritik tarimu jelas, terstruktur, dan mudah dibaca, gunakan urutan sederhana berikut:\n1. Identitas Tari: Judul tari, asal daerah/gaya, jumlah penari, properti, dan iringan musik yang dipakai.\n2. Ulasan Wiraga: Jelaskan ragam gerak mana yang paling kuat, kerapian sikap tubuh, serta kekompakan perpindahan pola lantai.\n3. Ulasan Wirama: Catat apakah perpindahan gerak tepat mengikuti tempo cepat/lambat iringan musik.\n4. Ulasan Wirasa & Kesimpulan: Nilai daya tarik ekspresi penari, kesesuaian rias/busana, serta berikan 1–2 saran membangun untuk penyajian selanjutnya.',
        highlights: [
          '1. Identitas Tari, Penari & Busana',
          '2. Tinjauan Wiraga (Teknik & Formasi)',
          '3. Tinjauan Wirama (Tempo & Iringan)',
          '4. Tinjauan Wirasa & Saran Perbaikan',
        ],
        imageCaption: 'Kerangka praktis menulis kritik tari yang objektif dan edukatif',
      },
    ],
    artCards: [
      {
        badge: 'Pilar 1',
        title: 'Wiraga (Raga)',
        detail: 'Ketepatan teknik gerak kepala, badan, tangan, kaki, keseimbangan tubuh, serta kerapian pola lantai.',
      },
      {
        badge: 'Pilar 2',
        title: 'Wirama (Irama)',
        detail: 'Ketepatan penari mengikuti hitungan 1×8, tempo lambat–cepat, dan aksen bunyi musik pengiring.',
      },
      {
        badge: 'Pilar 3',
        title: 'Wirasa (Rasa)',
        detail: 'Kedalaman ekspresi wajah, sorot mata, dan penghayatan karakter agar pesan tari menyentuh penonton.',
      },
    ],
    keyConcepts: [
      { term: 'Wiraga', definition: 'Kemampuan penguasaan teknik gerak tubuh, sikap, kelenturan, dan kekompakan formasi dalam seni tari.' },
      { term: 'Wirama', definition: 'Kemampuan penari menyelaraskan kecepatan dan aksen gerak dengan irama/ketukan musik pengiring.' },
      { term: 'Wirasa', definition: 'Kemampuan menghayati dan menyampaikan rasa, emosi, serta karakter tokoh melalui ekspresi wajah dan jiwa.' },
      { term: 'Sikap Mendak', definition: 'Posisi dasar sedikit menekuk kedua lutut agar tubuh penari stabil, kokoh, dan luwes saat berpindah arah.' },
      { term: 'Hitungan 1×8', definition: 'Satuan delapan ketukan standar untuk menyeragamkan tempo dan perpindahan ragam gerak antarpenari.' },
      { term: 'Ukel', definition: 'Gerakan memutar pergelangan tangan secara halus dan luwes dalam ragam tari tradisional Indonesia.' },
    ],
    workedExample:
      'Contoh Ulasan Kritik Tari Singkat — Penyajian Kelompok Tari Sigeh Penguten (5 Penari):\n• Wiraga: Sikap jari lentik, koordinasi tangan dan tolehan kepala sangat serasi; perpindahan dari pola lantai segitiga ke sejajar berlangsung rapi meski satu penari di sisi kanan sempat agak maju.\n• Wirama: Gerakan sembah pembuka dan ayunan langkah tepat jatuh pada ketukan gong serta perubahan tempo sedang.\n• Wirasa: Senyum ramah dan sorot mata penari berhasil menghadirkan suasana penyambutan tamu khas Lampung yang hangat dan anggun.\n• Saran: Beri tanda titik lantai tipis saat gladi resik agar jarak antarposisi sejajar semakin simetris.',
    reflectionQuestions: [
      'Mengapa arah pandangan mata dan gerak kepala sangat penting meski tangan dan kaki sudah bergerak benar?',
      'Apa jadinya jika seorang penari sangat lentur secara wiraga, tetapi kurang menghayati wirama dan wirasa?',
      'Sebutkan 2 tips agar kelompokmu tetap kompak saat berpindah pola lantai di atas panggung!',
    ],
    practiceTask:
      'Amatilah 1 penampilan tari tradisional berkelompok (live atau video edukasi). Tuliskan ulasan kritik tari sepanjang 3–4 paragraf yang membahas identitas tari serta ketiga pilar penilaian: Wiraga, Wirama, dan Wirasa, diakhiri dengan 1 saran membangun!',
  },

  // =========================================================================
  // 4. SENI TEATER — Integrasi Seni Teater & Kurikulum Merdeka
  // =========================================================================
  {
    id: 'ba-seni-budaya-x-genap-teater',
    subjectName: 'Seni Budaya',
    chapterNumber: 8,
    chapterLabel: 'Buku 4 · Seni Teater X (Genap)',
    title: 'Integrasi Seni Teater: Pemeranan & Pergelaran Kolaboratif',
    bookField: 'Seni Teater',
    bookGrade: 'X',
    bookTheme: 'Teater Terpadu · Kurikulum Merdeka',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mengintegrasikan olah tubuh, olah suara, dan pemeranan dalam pergelaran kolaboratif Kurikulum Merdeka yang memadukan unsur seni rupa, seni musik, dan seni tari.',
    coverKey: 'seni_teater_x_genap',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Seni Budaya Kelas X',
    learningObjectives: [
      'Memahami pendekatan terpadu seni teater dalam Kurikulum Merdeka yang menyatukan unsur rupa, musik, dan tari.',
      'Mengaplikasikan olah tubuh, olah suara, dan pemeranan secara utuh dalam sebuah pergelaran kolaboratif.',
      'Merancang pembagian peran tim artistik dan produksi (pemain, tata panggung/rupa, musik, dan koreografi gerak).',
      'Melakukan evaluasi dan refleksi bersama setelah pementasan pergelaran terpadu di kelas atau sekolah.',
    ],
    summary:
      'Bagaimana jadinya jika pelukis kelas, pemusik sekolah, penari daerah, dan pemeran drama bersatu dalam satu proyek pergelaran akhir semester? Itulah semangat utama integrasi seni teater dalam Kurikulum Merdeka! Di buku ini, kamu akan diajak meramu seluruh ilmu dari semester ganjil—seni rupa, musik, tari, dan pemeranan—menjadi satu pertunjukan kolaboratif yang kreatif, berkarakter Profil Pelajar Pancasila, dan tak terlupakan.',
    sections: [
      {
        heading: '1. Integrasi Seni Teater dalam Kurikulum Merdeka',
        body:
          'Dalam buku siswa terpadu dan semangat Kurikulum Merdeka, seni teater bukan berdiri sendiri sebagai sekadar menghafal dialog! Ia hadir sebagai proyek kolaboratif yang merangkul seluruh bakat siswa:\n• Unsur Seni Rupa: Membangun dekorasi latar panggung (setting), properti tangan, poster promosi pertunjukan, serta tata busana dan tata rias karakter.\n• Unsur Seni Musik: Menyajikan musik pembuka, efek bunyi suasana (suara hujan, ketegangan, langkah kaki), hingga nyanyian atau iringan tradisional/akustik.\n• Unsur Seni Tari: Menghadirkan gerak pembuka yang ritmis, adegan perpindahan kelompok yang artistik, serta pola lantai panggung (blocking) agar komposisi adegan tampak hidup.',
        highlights: [
          'Rupa: Setting Panggung, Properti, Kostum & Poster',
          'Musik: Iringan Suasana, Efek Bunyi & Tembang',
          'Tari: Gerak Ritmis, Koreografi & Blocking',
          'Teater: Dialog, Konflik, Ekspresi & Pesan Cerita',
        ],
        imageCaption: 'Kolaborasi empat cabang seni dalam satu proyek pergelaran akhir semester',
      },
      {
        heading: '2. Pendalaman Olah Tubuh, Olah Suara & Pemeranan Terpadu',
        body:
          'Saat teater bergabung dengan musik, tari, dan tata panggung, tiga keterampilan aktor bekerja makin optimal:\n• Olah Tubuh Terarah (Blocking): Aktor sadar posisi dirinya terhadap teman main, properti, lampu, dan penonton—tidak saling menutupi (masking) dan selalu memanfaatkan level duduk–berdiri–naik panggung kecil.\n• Olah Suara Dinamis: Mengatur artikulasi, intonasi, dan proyeksi agar dialog tetap jernih di atas iringan musik latar.\n• Pemeranan & Kerja Ensembel: Membangun kepekaan mendengar (listening) terhadap lawan main sehingga reaksi emosi terasa alami dan irama adegan mengalir mulus.',
        highlights: [
          'Blocking: Posisi Terbuka & Bebas Saling Menutupi',
          'Vokal Jernih Selaras dengan Musik Latar',
          'Ensembel: Saling Mendengar & Bereaksi Alami',
        ],
        imageCaption: 'Keterampilan pemeranan terpadu memastikan pesan cerita sampai dengan jernih',
      },
      {
        heading: '3. Alur Merancang Pergelaran Kolaboratif di Sekolah',
        body:
          'Gunakan lima langkah praktis ini agar pergelaran terpadu kelasmu berjalan kompak dan bebas panik:\n1. Pilih Tema & Nilai Karakter: Angkat isu dekat kehidupan siswa (persahabatan, gotong royong, menjaga lingkungan, atau legenda daerah Way Kanan/Lampung).\n2. Susun Kerangka Adegan (Sinopsis): Buat alur singkat 3 babak—Pengenalan (situasi awal), Konflik/Klimaks (masalah memuncak), dan Penyelesaian (pesan moral).\n3. Bentuk 4 Tim Kolaborasi: Tim Pemeran & Sutradara, Tim Rupa & Properti, Tim Musik & Efek Bunyi, serta Tim Tari/Koreografi & Publikasi.\n4. Latihan Gabungan (Run-Through): Gabungkan dialog, iringan musik, gerak transisi, dan perpindahan properti secara bertahap.\n5. Pergelaran & Refleksi Bersama: Tampilkan karya di depan kelas/sekolah, lalu diskusikan apa yang berhasil dan hal apa yang dapat ditingkatkan.',
        highlights: [
          '1. Tema Bermakna & Nilai Pancasila',
          '2. Alur 3 Babak: Awal · Klimaks · Akhir',
          '3. Empat Tim: Aktor, Rupa, Musik & Tari',
          '4. Latihan Gabungan & Pergelaran',
          '5. Apresiasi & Refleksi Kelompok',
        ],
        imageCaption: 'Lima langkah menyelenggarakan pertunjukan kolaboratif di ruang kelas atau aula',
      },
      {
        heading: '4. Evaluasi & Apresiasi Pergelaran Terpadu',
        body:
          'Berbeda dari penilaian satu cabang saja, ulasan pergelaran kolaboratif meninjau harmoni kerja seluruh tim:\n• Keterpaduan Cerita & Akting: Apakah pesan cerita jelas, artikulasi terdengar, dan ekspresi aktor meyakinkan?\n• Keserasian Visual (Rupa): Apakah dekorasi, properti, dan kostum mendukung latar tempat dan suasana adegan?\n• Dukungan Bunyi & Gerak (Musik & Tari): Apakah musik latar tidak menutupi dialog dan transisi gerak membuat panggung terasa dinamis?\n• Semangat Gotong Royong: Apakah setiap anggota tim—baik di depan panggung maupun di balik layar—berkontribusi aktif dan saling menghargai?',
        highlights: [
          'Keutuhan Cerita & Daya Yakin Akting',
          'Keserasian Tata Panggung, Kostum & Properti',
          'Harmoni Musik Latar & Transisi Gerak',
          'Gotong Royong Depan & Belakang Panggung',
        ],
        imageCaption: 'Pergelaran terpadu menghargai peran sama penting antara aktor dan kru di balik layar',
      },
    ],
    artCards: [
      {
        badge: 'Kolaborasi',
        title: 'Tim Depan Layar',
        detail: 'Pemeran & penari menghidupkan cerita lewat olah tubuh, olah suara, blocking, dan penghayatan peran.',
      },
      {
        badge: 'Kreatif',
        title: 'Tim Artistik (Rupa & Musik)',
        detail: 'Menyiapkan latar panggung, properti, kostum, poster, iringan musik suasana, dan efek bunyi tepat waktu.',
      },
      {
        badge: 'Refleksi',
        title: 'Profil Pelajar Pancasila',
        detail: 'Melatih gotong royong, bernalar kritis, kreatif, berkebinekaan global, dan mandiri melalui karya bersama.',
      },
    ],
    keyConcepts: [
      { term: 'Blocking', definition: 'Pengaturan posisi dan perpindahan langkah aktor di atas panggung agar komposisi adegan seimbang dan jelas dilihat.' },
      { term: 'Masking', definition: 'Kesalahan posisi di panggung ketika seorang aktor atau properti menghalangi pandangan penonton ke aktor lain.' },
      { term: 'Kerja Ensembel', definition: 'Kesatuan akting dan respons antaraktor sehingga tidak ada yang merasa tampil sendirian di atas panggung.' },
      { term: 'Sinopsis 3 Babak', definition: 'Ringkasan alur cerita yang memuat pengenalan situasi, puncak konflik (klimaks), dan penyelesaian.' },
      { term: 'Efek Bunyi (Sound Effect)', definition: 'Suara pendukung seperti angin, hujan, langkah kaki, atau lonceng yang memperkuat imajinasi suasana adegan.' },
      { term: 'Pergelaran Kolaboratif', definition: 'Pertunjukan terpadu yang memadukan unsur teater, seni rupa, seni musik, dan seni tari dalam satu proyek bersama.' },
    ],
    workedExample:
      'Contoh Konsep Pergelaran Terpadu 7 Menit — "Pesan dari Sungai Bahuga":\n• Tema: Kepedulian lingkungan dan gotong royong pemuda menjaga sungai tetap bersih.\n• Unsur Teater: 4 pemeran berdialog dinamis (warga, ketua pemuda, pedagang, narator) dengan olah vokal lantang.\n• Unsur Seni Rupa: Latar spanduk kertas melukis aliran sungai biru vs sampah plastik (properti daur ulang).\n• Unsur Seni Musik: Iringan gitar akustik lembut saat narasi dan bunyi kentongan bambu (efek bunyi) saat warga berkumpul.\n• Unsur Seni Tari: 3 penari melakukan gerak pembuka dan transisi pembersihan sungai membentuk pola lantai lengkung.',
    reflectionQuestions: [
      'Mengapa peran tim artistik (rupa dan musik) di balik layar sama pentingnya dengan pemeran di atas panggung?',
      'Bagaimana cara mencegah terjadinya "masking" saat banyak pemeran dan properti berada di satu panggung?',
      'Nilai karakter Profil Pelajar Pancasila apa yang paling kamu rasakan saat merancang pergelaran kolaboratif bersama teman?',
    ],
    practiceTask:
      'Buatlah rancangan proyek pergelaran terpadu berdurasi 5–7 menit bersama kelompokmu! Tuliskan judul, pesan moral, sinopsis 3 babak, daftar pembagian peran (aktor, tim rupa/properti, tim musik/efek suara, tim gerak/tari), serta sketsa sederhana tata letak panggungnya!',
  },
];
