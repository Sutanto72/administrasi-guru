import type { BahanAjarSeedEntry } from './bahanAjarTypes';

/**
 * Bank Acuan Bahan Ajar Kurikulum Merdeka SMA — Bagian 3 (Mata Pelajaran 19–27).
 */
export const BAHAN_AJAR_PART_3: Record<string, BahanAjarSeedEntry> = {
  'Sosiologi': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Interaksi Sosial, Nilai dan Norma, serta Sosialisasi',
        semester: 'Ganjil',
        estimatedMinutes: 35,
        learningObjectives: [
          'Menjelaskan syarat terjadinya interaksi sosial (kontak sosial dan komunikasi).',
          'Membedakan bentuk interaksi asosiatif (kerja sama, akomodasi) dan disosiatif (konflik).',
          'Mengidentifikasi peran keluarga dan sekolah sebagai agen sosialisasi utama.',
        ],
        summary:
          'Manusia adalah makhluk sosial yang hidup saling terhubung melalui nilai, norma, dan komunikasi. Memahami interaksi sosial membantu siswa membangun pergaulan sehat dan menyelesaikan konflik secara damai.',
        sections: [
          {
            heading: '1. Syarat dan Bentuk Interaksi Sosial',
            body: 'Interaksi sosial terjadi bila ada kontak sosial dan komunikasi bermakna. Interaksi asosiatif memperkuat persatuan (kerja sama, gotong royong, akomodasi), sedangkan disosiatif dapat memicu persaingan atau konflik bila tidak dikelola bijak.',
          },
          {
            heading: '2. Fungsi Nilai dan Norma di Sekolah',
            body: 'Nilai adalah ukuran baik-buruk yang dijunjung bersama, sedangkan norma adalah aturan konkret untuk mewujudkannya—misalnya tata tertib sekolah, sopan santun kepada guru, dan saling menghormati antar teman.',
          },
        ],
        keyConcepts: [
          { term: 'Sosialisasi', definition: 'Proses individu belajar memahami nilai, norma, dan peran di masyarakat.' },
          { term: 'Akomodasi', definition: 'Upaya meredakan ketegangan atau konflik sosial agar tercapai keseimbangan kembali.' },
        ],
        workedExample:
          'Contoh: Mediasi oleh Wali Kelas dan Guru BK saat dua siswa berselisih paham adalah bentuk akomodasi damai untuk memulihkan persahabatan.',
        reflectionQuestions: [
          'Mengapa grup chat kelas tetap termasuk bentuk interaksi sosial tidak langsung?',
          'Norma tidak tertulis apa saja yang membuat suasana kelas terasa nyaman?',
        ],
        practiceTask:
          'Tuliskan masing-masing 2 contoh interaksi asosiatif dan 1 contoh penyelesaian konflik secara damai di sekolah Anda.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Keberagaman Sosial, Kesetaraan, dan Perubahan Sosial',
        semester: 'Genap',
        estimatedMinutes: 35,
        learningObjectives: [
          'Menjelaskan pentingnya sikap toleran dan inklusif dalam masyarakat multikultural.',
          'Mengidentifikasi faktor pendorong perubahan sosial di era digital.',
          'Menerapkan prinsip kesetaraan dalam pergaulan tanpa stereotip.',
        ],
        summary:
          'Masyarakat terus berubah seiring kemajuan teknologi dan pendidikan. Sikap terbuka terhadap perbedaan serta kecerdasan menyaring budaya baru menjaga harmoni sosial.',
        sections: [
          {
            heading: '1. Harmoni dalam Masyarakat Multikultural',
            body: 'Perbedaan suku, bahasa daerah, agama, dan profesi memperkaya kehidupan bangsa. Menghindari prasangka dan stereotip adalah syarat terciptanya kesetaraan sosial.',
          },
          {
            heading: '2. Perubahan Sosial di Era Digital',
            body: 'Internet mempercepat pertukaran informasi dan cara belajar. Dampak positifnya meliputi kemudahan akses ilmu, sementara tantangannya adalah penyebaran hoaks dan kurangnya interaksi tatap muka.',
          },
        ],
        keyConcepts: [
          { term: 'Multikultural', definition: 'Keberagaman budaya dalam satu masyarakat yang hidup berdampingan secara setara.' },
          { term: 'Stereotip', definition: 'Penilaian seragam atau generalisasi yang belum tentu benar terhadap suatu kelompok.' },
        ],
        workedExample:
          'Contoh: Di SMAN 2 Buay Bahuga, siswa dari beragam latar belakang daerah bekerja sama dalam OSIS dan ekstrakurikuler tanpa membeda-bedakan asal.',
        reflectionQuestions: [
          'Apa dampak positif dan negatif perubahan digital terhadap kebiasaan belajar remaja?',
          'Mengapa kita perlu menghindari stereotip saat berkenalan dengan teman baru?',
        ],
        practiceTask:
          'Amati satu perubahan sosial positif di lingkungan Anda akibat teknologi, lalu tuliskan penjelasan singkat 4–5 kalimat.',
      },
    ],
  },

  'Bimbingan Konseling': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Manajemen Diri, Gaya Belajar Efektif, dan Anti-Perundungan',
        semester: 'Ganjil',
        estimatedMinutes: 25,
        learningObjectives: [
          'Mengenali gaya belajar dominan (visual, auditori, kinestetik) untuk belajar efektif.',
          'Mengatur waktu belajar, istirahat, dan penggunaan gawai secara seimbang.',
          'Mengidentifikasi bentuk perundungan serta langkah melapor yang aman.',
        ],
        summary:
          'Keberhasilan di SMA tidak hanya ditentukan oleh kecerdasan, tetapi juga kebiasaan mengelola waktu, emosi, dan relasi sosial yang saling menghargai.',
        sections: [
          {
            heading: '1. Strategi Belajar Sesuai Gaya Belajar',
            body: 'Pelajar visual terbantu dengan peta konsep dan warna; auditori dengan diskusi dan membaca nyaring; kinestetik dengan praktik langsung dan ringkasan mandiri. Teknik Pomodoro (25 menit fokus, 5 menit jeda) efektif mencegah jenuh.',
          },
          {
            heading: '2. Sekolah Aman Tanpa Perundungan',
            body: 'Perundungan bisa berbentuk fisik, verbal (ejekan), sosial (mengucilkan), maupun siber (komentar merendahkan daring). Jangan diam — dukung teman yang terdampak dan laporkan kepada Wali Kelas atau Guru BK.',
          },
        ],
        keyConcepts: [
          { term: 'Regulasi Diri', definition: 'Kemampuan mengatur pikiran, emosi, waktu, dan kebiasaan demi mencapai tujuan belajar.' },
          { term: 'Empati', definition: 'Kemampuan memahami dan ikut merasakan perasaan orang lain secara tulus.' },
        ],
        workedExample:
          'Contoh: Mengatur jadwal tidur cukup sebelum pukul 22.00 dan menjauhkan ponsel saat belajar 45 menit mampu meningkatkan daya ingat secara signifikan.',
        reflectionQuestions: [
          'Kebiasaan mana yang paling sering mengganggu fokus belajar Anda di rumah?',
          'Siapa orang dewasa tepercaya di sekolah yang dapat Anda hubungi bila menyaksikan perundungan?',
        ],
        practiceTask:
          'Susun jadwal belajar mandiri mingguan (hari Senin–Sabtu) beserta satu target kecil yang realistis.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Eksplorasi Minat, Bakat, dan Perencanaan Karier Pasca-SMA',
        semester: 'Genap',
        estimatedMinutes: 25,
        learningObjectives: [
          'Memetakan minat, kemampuan akademik, dan nilai pribadi sebagai dasar rencana studi.',
          'Mengenal pilihan jalur pasca-SMA (PTN/PTS, vokasi, wirausaha, dunia kerja).',
          'Menetapkan tujuan belajar jangka pendek dan menengah (metode SMART).',
        ],
        summary:
          'Mempersiapkan masa depan dimulai dari mengenali kekuatan diri sejak dini. Tujuan yang spesifik dan terukur membantu siswa memilih mata pelajaran pilihan serta jalur karier dengan lebih percaya diri.',
        sections: [
          {
            heading: '1. Merencanakan Masa Depan dengan Tujuan SMART',
            body: 'Tujuan SMART bersifat Specific (jelas), Measurable (terukur), Achievable (realistis), Relevant (sesuai minat), dan Time-bound (memiliki batas waktu).',
          },
          {
            heading: '2. Mengenal Ragam Jalur Masa Depan',
            body: 'Lulusan SMA dapat melanjutkan ke perguruan tinggi akademik, pendidikan vokasi/politeknik, pelatihan kerja bersertifikat, maupun membangun usaha mandiri sesuai potensi.',
          },
        ],
        keyConcepts: [
          { term: 'Minat', definition: 'Ketertarikan kuat terhadap bidang aktivitas atau pengetahuan tertentu.' },
          { term: 'Tujuan SMART', definition: 'Kerangka penetapan target agar jelas, terukur, realistis, dan berbatas waktu.' },
        ],
        workedExample:
          'Contoh target SMART: "Meningkatkan rata-rata nilai Matematika dari 74 menjadi 82 pada akhir semester ini dengan berlatih 3 soal setiap Selasa dan Kamis."',
        reflectionQuestions: [
          'Dua bidang atau profesi apa yang paling membuat Anda penasaran saat ini?',
          'Keterampilan apa yang perlu Anda latih sejak kelas X–XII untuk mendukung cita-cita tersebut?',
        ],
        practiceTask:
          'Tuliskan 1 cita-cita/rencana pasca-SMA Anda beserta 2 langkah persiapan konkret untuk semester ini.',
      },
    ],
  },

  'Matematika Tingkat Lanjut': {
    fase: 'Fase F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Polinomial (Suku Banyak) dan Teorema Sisa',
        semester: 'Ganjil',
        estimatedMinutes: 45,
        learningObjectives: [
          'Melakukan operasi penjumlahan, pengurangan, perkalian, dan pembagian polinomial.',
          'Menerapkan skema Horner untuk menghitung nilai dan sisa pembagian suku banyak.',
          'Menggunakan Teorema Sisa dan Teorema Faktor untuk memfaktorkan polinomial.',
        ],
        summary:
          'Polinomial memperluas fungsi aljabar linear dan kuadrat ke derajat lebih tinggi. Teknik Horner dan Teorema Sisa mempercepat analisis akar persamaan secara elegan.',
        sections: [
          {
            heading: '1. Bentuk Umum dan Nilai Polinomial',
            body: 'Polinomial berderajat n berbentuk P(x) = a_n x^n + a_(n−1)x^(n−1) + ... + a_1 x + a_0 dengan a_n ≠ 0. Nilai P(k) dapat dihitung lewat substitusi langsung maupun skema Horner.',
          },
          {
            heading: '2. Teorema Sisa dan Teorema Faktor',
            body: 'Jika P(x) dibagi (x − k), maka sisanya adalah S = P(k). Khususnya, (x − k) merupakan faktor dari P(x) jika dan hanya jika P(k) = 0.',
          },
        ],
        keyConcepts: [
          { term: 'Derajat Polinomial', definition: 'Pangkat tertinggi dari variabel x dengan koefisien tidak nol.' },
          { term: 'Teorema Faktor', definition: '(x − k) membagi habis P(x) tepat ketika P(k) = 0.' },
        ],
        workedExample:
          'Contoh: Tentukan sisa pembagian P(x) = x³ − 2x² + 3x − 1 oleh (x − 2).\nSisa = P(2) = 8 − 8 + 6 − 1 = 5.',
        reflectionQuestions: [
          'Mengapa skema Horner sering lebih cepat daripada pembagian bersusun panjang?',
          'Bagaimana cara memastikan bahwa (x + 1) adalah faktor dari suatu suku banyak?',
        ],
        practiceTask:
          'Hitung sisa pembagian P(x) = 2x³ + x² − 5x + 3 oleh (x − 1) menggunakan substitusi maupun skema Horner.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Matriks, Determinan, dan Invers Ordo 2×2',
        semester: 'Genap',
        estimatedMinutes: 45,
        learningObjectives: [
          'Menjalankan operasi dasar matriks (penjumlahan, skalar, perkalian).',
          'Menghitung determinan dan invers matriks ordo 2×2.',
          'Menyelesaikan sistem persamaan linear dua variabel dengan matriks.',
        ],
        summary:
          'Matriks menyusun data dan koefisien secara terstruktur. Aplikasi matriks sangat luas dalam grafika komputer, ekonomi, enkripsi data, dan pemodelan teknik.',
        sections: [
          {
            heading: '1. Perkalian Matriks',
            body: 'Dua matriks A (m×n) dan B (n×p) dapat dikalikan jika jumlah kolom A sama dengan jumlah baris B. Perlu diingat bahwa pada umumnya perkalian matriks tidak komutatif (A·B ≠ B·A).',
          },
          {
            heading: '2. Determinan dan Invers 2×2',
            body: 'Untuk A = [[a, b], [c, d]], determinannya det(A) = ad − bc. Jika det(A) ≠ 0, matriks memiliki invers A^(−1) = (1 / (ad − bc)) · [[d, −b], [−c, a]].',
          },
        ],
        keyConcepts: [
          { term: 'Matriks Singular', definition: 'Matriks persegi dengan determinan nol sehingga tidak memiliki invers.' },
          { term: 'Matriks Identitas (I)', definition: 'Matriks diagonal utama bernilai 1 dan elemen lainnya 0.' },
        ],
        workedExample:
          'Contoh: Untuk A = [[3, 2], [1, 1]], det(A) = 3(1) − 2(1) = 1, sehingga A^(−1) = [[1, −2], [−1, 3]].',
        reflectionQuestions: [
          'Mengapa matriks dengan determinan 0 tidak memiliki invers?',
          'Berikan satu contoh data sekolah yang cocok disusun dalam bentuk matriks!',
        ],
        practiceTask:
          'Tentukan determinan dan invers dari matriks B = [[4, 3], [2, 2]] lalu uji hasil kali B · B^(−1)!',
      },
    ],
  },

  'Prakarya dan Kewirausahaan': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Menggali Peluang Usaha Lokal dan Analisis SWOT Sederhana',
        semester: 'Ganjil',
        estimatedMinutes: 35,
        learningObjectives: [
          'Mengidentifikasi potensi bahan lokal di Way Kanan/Lampung menjadi produk bernilai tambah.',
          'Menyusun analisis SWOT (Strength, Weakness, Opportunity, Threat) sederhana.',
          'Merancang sketsa kemasan produk yang rapi, higienis, dan informatif.',
        ],
        summary:
          'Wirausaha dimulai dari kepekaan melihat kebutuhan sekitar dan keberanian mengolah potensi lokal menjadi produk kreatif yang bermanfaat bagi pelanggan.',
        sections: [
          {
            heading: '1. Mengubah Potensi Lokal Menjadi Nilai Tambah',
            body: 'Hasil bumi atau limbah rumah tangga dapat diolah menjadi kuliner khas, kerajinan dekorasi, maupun produk fungsional yang menarik pasar pelajar dan keluarga.',
          },
          {
            heading: '2. Analisis SWOT Sebelum Memulai Usaha',
            body: 'Kekuatan dan kelemahan berasal dari internal tim/produk, sedangkan peluang dan ancaman berasal dari luar (tren pasar, pesaing, ketersediaan bahan baku).',
          },
        ],
        keyConcepts: [
          { term: 'Nilai Tambah', definition: 'Peningkatan nilai guna dan harga jual bahan mentah melalui proses pengolahan atau desain.' },
          { term: 'SWOT', definition: 'Alat analisis usaha mencakup Kekuatan, Kelemahan, Peluang, dan Ancaman.' },
        ],
        workedExample:
          'Contoh: Mengolah pisang lokal menjadi keripik rasa unik dalam kemasan kedap udara berlabel jelas sehingga tahan lama dan siap dipasarkan di bazar sekolah.',
        reflectionQuestions: [
          'Mengapa informasi label (nama produk, komposisi, tanggal produksi) penting pada kemasan makanan?',
          'Apa risiko bila wirausahawan meniru produk orang lain tanpa inovasi?',
        ],
        practiceTask:
          'Pilih 1 ide usaha kecil untuk lingkungan sekolah, lalu tuliskan masing-masing 1 poin S, W, O, dan T.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Menghitung Harga Pokok Produksi (HPP) dan Promosi Digital',
        semester: 'Genap',
        estimatedMinutes: 35,
        learningObjectives: [
          'Membedakan biaya tetap (fixed cost) dan biaya variabel (variable cost).',
          'Menghitung HPP per unit dan harga jual sederhana.',
          'Menyusun strategi promosi digital santun dan jujur.',
        ],
        summary:
          'Produk bagus tetap membutuhkan perhitungan biaya yang tepat agar usaha tidak merugi. Pencatatan HPP dan promosi jujur menjadi fondasi usaha berkelanjutan.',
        sections: [
          {
            heading: '1. Rumus Sederhana HPP & Harga Jual',
            body: 'HPP per unit = (Total Biaya Produksi) / (Jumlah Unit yang Dihasilkan). Harga jual ditentukan dengan menambahkan margin keuntungan wajar di atas HPP serta membandingkan daya beli konsumen.',
          },
          {
            heading: '2. Etika Promosi Digital',
            body: 'Gunakan foto produk asli, sebutkan harga transparan, dan soroti keunggulan nyata produk tanpa klaim berlebihan.',
          },
        ],
        keyConcepts: [
          { term: 'HPP', definition: 'Total biaya langsung untuk menghasilkan produk sebelum ditambah laba.' },
          { term: 'BEP (Titik Impas)', definition: 'Jumlah penjualan saat total pendapatan tepat sama dengan total biaya (belum untung/rugi).' },
        ],
        workedExample:
          'Contoh: Total biaya membuat 20 bungkus camilan adalah Rp120.000. Maka HPP/bungkus = Rp6.000. Bila margin laba Rp2.000, harga jualnya Rp8.000/bungkus.',
        reflectionQuestions: [
          'Apa akibatnya jika penjual menetapkan harga jual di bawah HPP?',
          'Media promosi sederhana apa yang paling efektif untuk bazar sekolah?',
        ],
        practiceTask:
          'Buat simulasi perhitungan HPP sederhana untuk 10 porsi minuman/makanan ringan pilihan Anda.',
      },
    ],
  },

  'Bahasa Inggris Tingkat Lanjut': {
    fase: 'Fase F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Critical Reading & Academic Paragraphing',
        semester: 'Ganjil',
        estimatedMinutes: 40,
        learningObjectives: [
          'Distinguish explicit facts, implicit inferences, and the author’s tone in academic texts.',
          'Write a unified paragraph with a clear topic sentence, supporting details, and concluding sentence.',
          'Use formal transitions such as however, therefore, consequently, and moreover.',
        ],
        summary:
          'Advanced English empowers students to read international sources critically and write clear, persuasive paragraphs suitable for university and global communication.',
        sections: [
          {
            heading: '1. Main Idea, Inference, and Tone',
            body: 'A main idea states the central message directly or implicitly. An inference combines textual clues with logical reasoning. Tone reflects the author’s attitude (objective, encouraging, critical, or cautionary).',
          },
          {
            heading: '2. Building Cohesion with Transitions',
            body: 'Use "moreover/furthermore" to add ideas, "however/nevertheless" to show contrast, and "therefore/consequently" to present results.',
          },
        ],
        keyConcepts: [
          { term: 'Inference', definition: 'A logical conclusion drawn from text evidence and prior reasoning.' },
          { term: 'Topic Sentence', definition: 'The key sentence expressing the controlling idea of a paragraph.' },
        ],
        workedExample:
          'Example: "Renewable energy reduces carbon emissions; consequently, more schools are adopting solar-powered lighting to lower costs and protect the environment."',
        reflectionQuestions: [
          'How does identifying an author’s tone help prevent misunderstanding a passage?',
          'Why is a clear topic sentence essential before adding examples?',
        ],
        practiceTask:
          'Write one formal English paragraph (5–6 sentences) discussing one benefit of digital literacy for Indonesian students using at least two transition words.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Discussion Essays & Balanced Argumentation',
        semester: 'Genap',
        estimatedMinutes: 40,
        learningObjectives: [
          'Structure a discussion essay presenting both supporting and opposing viewpoints fairly.',
          'Use hedging language (may, tend to, appears to) for balanced academic claims.',
          'Conclude with a reasoned personal recommendation.',
        ],
        summary:
          'Unlike one-sided debates, discussion essays teach intellectual fairness by weighing multiple perspectives before reaching a thoughtful conclusion.',
        sections: [
          {
            heading: '1. Balanced Essay Structure',
            body: 'Include: Issue (introducing the debate), Arguments For (pros with evidence), Arguments Against (cons with evidence), and Conclusion/Recommendation.',
          },
          {
            heading: '2. Hedging for Precision',
            body: 'Academic writing avoids sweeping generalizations. Verbs like "may", "can", or "tend to" make claims more accurate and credible.',
          },
        ],
        keyConcepts: [
          { term: 'Hedging', definition: 'Cautious academic language that avoids overstating certainty.' },
          { term: 'Counterargument', definition: 'A viewpoint that challenges or qualifies the main argument.' },
        ],
        workedExample:
          'Example: "While smartphones may distract students during lessons, structured educational apps can significantly boost vocabulary review when properly guided."',
        reflectionQuestions: [
          'Why is presenting a counterargument a sign of strong academic writing?',
          'Which phrase sounds more objective: "AI always ruins learning" or "Unchecked AI use may reduce independent effort"?',
        ],
        practiceTask:
          'List 2 pros and 2 cons in English regarding the topic: "Should homework be reduced on weekends?"',
      },
    ],
  },

  'Pendidikan Antikorupsi': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Sembilan Nilai Integritas Antikorupsi dalam Kehidupan Pelajar',
        semester: 'Ganjil',
        estimatedMinutes: 30,
        learningObjectives: [
          'Menyebutkan 9 nilai antikorupsi (jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, adil).',
          'Mengidentifikasi bentuk bibit perilaku koruptif kecil di lingkungan sekolah.',
          'Menunjukkan komitmen berperilaku jujur dan transparan dalam organisasi siswa.',
        ],
        summary:
          'Pencegahan korupsi dimulai dari kebiasaan kecil sehari-hari: jujur saat mengelola uang kas kelas, tidak mencontek, disiplin waktu, serta berani menolak kecurangan.',
        sections: [
          {
            heading: '1. Tiga Kelompok Nilai Integritas',
            body: 'Nilai inti: Jujur, Disiplin, Tanggung Jawab. Nilai etos kerja: Mandiri, Kerja Keras, Sederhana. Nilai sikap: Peduli, Berani, Adil. Seluruh nilai ini membentuk karakter pemimpin masa depan yang bersih.',
          },
          {
            heading: '2. Mengenali Bibit Korupsi Sejak Dini',
            body: 'Memanipulasi kuitansi kegiatan OSIS, menyalahgunakan dana kas kelas, menitip absensi, atau mencontek merupakan bibit perilaku tidak jujur yang wajib dicegah bersama.',
          },
        ],
        keyConcepts: [
          { term: 'Integritas', definition: 'Keselarasan antara pikiran, ucapan, dan perbuatan yang jujur bahkan saat tidak diawasi.' },
          { term: 'Transparansi', definition: 'Keterbukaan laporan dan informasi agar dapat diperiksa dan dipercaya semua pihak.' },
        ],
        workedExample:
          'Contoh: Bendahara kelas menempelkan rekap pemasukan dan pengeluaran kas lengkap dengan nota asli setiap akhir bulan di papan informasi kelas.',
        reflectionQuestions: [
          'Mengapa menitip absen atau mencontek termasuk bentuk ketidakjujuran yang merusak integritas?',
          'Dari 9 nilai antikorupsi, nilai mana yang paling menantang untuk konsisten diterapkan?',
        ],
        practiceTask:
          'Tuliskan 3 komitmen pribadi antikorupsi yang siap Anda terapkan selama menjadi siswa SMAN 2 Buay Bahuga.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Transparansi, Akuntabilitas, dan Keberanian Melaporkan Kecurangan',
        semester: 'Genap',
        estimatedMinutes: 30,
        learningObjectives: [
          'Memahami prinsip transparansi dan akuntabilitas dalam pengelolaan kegiatan siswa.',
          'Membedakan gratifikasi yang tidak patut dengan ungkapan terima kasih wajar.',
          'Menunjukkan keberanian moral membela kebenaran secara santun.',
        ],
        summary:
          'Kepercayaan publik lahir dari transparansi dan akuntabilitas. Ketika laporan keuangan dan proses pengambilan keputusan dilakukan terbuka, ruang untuk penyalahgunaan semakin tertutup.',
        sections: [
          {
            heading: '1. Akuntabilitas Laporan Kegiatan',
            body: 'Setiap kegiatan OSIS atau kepanitiaan kelas wajib ditutup dengan laporan pertanggungjawaban (LPJ) yang jujur, lengkap bukti nota, dan disampaikan kepada anggota.',
          },
          {
            heading: '2. Berani Bersikap Benar',
            body: 'Menolak memberi atau menerima suap kecil demi keuntungan nilai/jabatan serta berani melapor kecurangan lewat jalur resmi sekolah adalah bentuk kepedulian terhadap keadilan bersama.',
          },
        ],
        keyConcepts: [
          { term: 'Akuntabilitas', definition: 'Kewajiban mempertanggungjawabkan hasil dan proses amanah yang dipercayakan.' },
          { term: 'Konflik Kepentingan', definition: 'Situasi saat kepentingan pribadi berpotensi memengaruhi keadilan suatu keputusan.' },
        ],
        workedExample:
          'Contoh: Panitia lomba sekolah tidak memilih temannya sendiri sebagai pemenang, melainkan menilai murni berdasarkan rubrik objektif yang diumumkan sejak awal.',
        reflectionQuestions: [
          'Mengapa laporan keuangan kelas perlu diketahui oleh seluruh anggota kelas?',
          'Apa langkah bijak bila Anda menemukan dugaan ketidakjujuran dalam kepanitiaan siswa?',
        ],
        practiceTask:
          'Susun daftar 4 item wajib yang harus ada dalam laporan keuangan kegiatan kelas yang transparan dan akuntabel.',
      },
    ],
  },

  'Informatika': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Berpikir Komputasional, Algoritma, dan Literasi Keamanan Digital',
        semester: 'Ganjil',
        estimatedMinutes: 40,
        learningObjectives: [
          'Menerapkan empat pilar berpikir komputasional (dekomposisi, pola, abstraksi, algoritma).',
          'Menyusun alur penyelesaian masalah menggunakan langkah runtut (flowchart/pseudocode).',
          'Mengidentifikasi ancaman phishing, kata sandi lemah, dan jejak digital negatif.',
        ],
        summary:
          'Informatika melatih pola pikir sistematis dalam memecahkan masalah rumit menjadi langkah terukur sekaligus membekali siswa agar aman, etis, dan cerdas di dunia digital.',
        sections: [
          {
            heading: '1. Empat Pilar Berpikir Komputasional',
            body: 'Dekomposisi memecah masalah besar menjadi bagian kecil; Pengenalan Pola mencari kesamaan kasus; Abstraksi menyaring detail penting; dan Algoritma menyusun langkah penyelesaian urut.',
          },
          {
            heading: '2. Keamanan Akun dan Etika Digital',
            body: 'Gunakan kata sandi kuat dan unik, aktifkan verifikasi dua langkah, jangan klik tautan mencurigakan (phishing), dan selalu verifikasi sumber berita sebelum membagikan.',
          },
        ],
        keyConcepts: [
          { term: 'Dekomposisi', definition: 'Memecah persoalan kompleks menjadi sub-masalah kecil agar mudah diselesaikan.' },
          { term: 'Phishing', definition: 'Upaya penipuan daring untuk mencuri kata sandi atau data pribadi melalui tautan palsu.' },
        ],
        workedExample:
          'Contoh dekomposisi acara pentas seni: dibagi menjadi sub-tugas kepanitiaan, jadwal latihan, anggaran, publikasi, dan perlengkapan panggung.',
        reflectionQuestions: [
          'Apa ciri-ciri utama pesan penipuan (phishing) yang sering masuk lewat chat atau email?',
          'Mengapa jejak digital di media sosial penting dijaga sejak masa SMA?',
        ],
        practiceTask:
          'Tuliskan algoritma 5–6 langkah berurutan untuk menghitung rata-rata nilai 3 mata pelajaran dan menentukan status Tuntas (≥75) atau Remedial.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Analisis Data dengan Spreadsheet dan Jaringan Komputer Dasar',
        semester: 'Genap',
        estimatedMinutes: 40,
        learningObjectives: [
          'Menggunakan rumus dasar spreadsheet (SUM, AVERAGE, MAX, MIN, IF).',
          'Membedakan fungsi perangkat jaringan dasar (router, switch, modem, kabel/Wi-Fi).',
          'Menyajikan informasi data sederhana dalam bentuk tabel atau grafik yang mudah dibaca.',
        ],
        summary:
          'Kemampuan mengolah data dengan spreadsheet menghemat waktu analisis tugas sekolah maupun usaha, sementara pemahaman jaringan membantu kita memahami cara internet bekerja.',
        sections: [
          {
            heading: '1. Rumus Praktis Pengolah Angka',
            body: 'Fungsi =SUM(A1:A10) menjumlahkan rentang sel; =AVERAGE(A1:A10) menghitung rata-rata; dan =IF(B2>=75,"Tuntas","Remedial") mengambil keputusan otomatis berbasis syarat.',
          },
          {
            heading: '2. Cara Kerja Jaringan Sekolah',
            body: 'Modem menghubungkan sekolah ke penyedia internet (ISP), router mengatur lalu lintas dan alamat IP lokal, sedangkan switch/access point menyebarkan koneksi ke komputer maupun gawai siswa.',
          },
        ],
        keyConcepts: [
          { term: 'Fungsi IF', definition: 'Rumus logika spreadsheet untuk menampilkan hasil berbeda sesuai kondisi tertentu.' },
          { term: 'Router', definition: 'Perangkat jaringan yang mengarahkan paket data antar jaringan berbeda.' },
        ],
        workedExample:
          'Contoh: Bila nilai di sel B2 adalah 82, rumus =IF(B2>=75,"Tuntas","Remedial") akan otomatis menghasilkan teks "Tuntas".',
        reflectionQuestions: [
          'Kapan sebaiknya memakai grafik batang dibandingkan tabel angka panjang?',
          'Mengapa jaringan Wi-Fi publik tanpa kata sandi kurang aman untuk membuka akun penting?',
        ],
        practiceTask:
          'Tuliskan rumus spreadsheet untuk menghitung total, nilai tertinggi, nilai terendah, dan rata-rata dari data pada sel C2 sampai C11.',
      },
    ],
  },

  'Sejarah Tingkat Lanjut': {
    fase: 'Fase F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Metodologi Penelitian Sejarah dan Historiografi',
        semester: 'Ganjil',
        estimatedMinutes: 45,
        learningObjectives: [
          'Mengurutkan lima tahapan penelitian sejarah (pemilihan topik, heuristik, verifikasi, interpretasi, historiografi).',
          'Membedakan kritik ekstern (keaslian fisik) dan kritik intern (kredibilitas isi) sumber.',
          'Menghindari bias subjektif saat menulis laporan sejarah.',
        ],
        summary:
          'Sejarawan bekerja layaknya detektif ilmiah: mengumpulkan sumber, menguji keasliannya, menafsirkan keterkaitan sebab-akibat, lalu menuliskannya menjadi kisah sejarah yang objektif.',
        sections: [
          {
            heading: '1. Heuristik hingga Historiografi',
            body: 'Heuristik adalah pencarian dan pengumpulan sumber; Verifikasi menguji keaslian dan kebenaran informasi; Interpretasi merangkai fakta menjadi analisis sebab-akibat; dan Historiografi adalah penulisan kisah sejarah yang runtut.',
          },
          {
            heading: '2. Kritik Ekstern dan Intern',
            body: 'Kritik ekstern memeriksa keaslian bahan, kertas, stempel, atau bahasa sezaman. Kritik intern menilai apakah saksi mata jujur, tidak memihak, dan konsisten dengan sumber pembanding lainnya.',
          },
        ],
        keyConcepts: [
          { term: 'Heuristik', definition: 'Tahap mencari, menemukan, dan menghimpun jejak atau sumber sejarah.' },
          { term: 'Historiografi', definition: 'Tahap akhir penyusunan dan penulisan hasil penelitian sejarah.' },
        ],
        workedExample:
          'Contoh: Memeriksa jenis kertas dan tinta pada surat tahun 1945 termasuk kritik ekstern; membandingkan isi surat itu dengan arsip lain termasuk kritik intern.',
        reflectionQuestions: [
          'Mengapa tahapan interpretasi rentan dipengaruhi sudut pandang penulis?',
          'Mengapa sejarah lisan perlu dicocokkan dengan dokumen atau saksi lain?',
        ],
        practiceTask:
          'Pilih 1 topik sejarah lokal di Lampung/Way Kanan, lalu tuliskan rencana 2 sumber primer dan 2 sumber sekunder yang mungkin dicari.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Dinamika Geopolitik Global, Perang Dingin, dan Peran Indonesia',
        semester: 'Genap',
        estimatedMinutes: 45,
        learningObjectives: [
          'Menjelaskan latar belakang persaingan Blok Barat dan Blok Timur pada Perang Dingin.',
          'Menganalisis peran strategis Indonesia dalam Konferensi Asia Afrika (KAA) 1955.',
          'Memahami makna politik luar negeri bebas aktif hingga era modern.',
        ],
        summary:
          'Di tengah ketegangan blok kekuatan dunia, Indonesia mengambil posisi bermartabat lewat diplomasi damai, solidaritas bangsa Asia-Afrika, serta prinsip bebas aktif.',
        sections: [
          {
            heading: '1. KAA 1955 dan Gerakan Non-Blok',
            body: 'Penyelenggaraan KAA di Bandung melahirkan Dasasila Bandung yang menyerukan perdamaian dunia, penghormatan kedaulatan, serta penolakan kolonialisme dalam segala bentuk.',
          },
          {
            heading: '2. Relevansi Politik Bebas Aktif',
            body: 'Bebas berarti tidak memihak blok militer mana pun; aktif berarti ikut serta menciptakan perdamaian, keadilan, dan kerja sama internasional demi kepentingan nasional.',
          },
        ],
        keyConcepts: [
          { term: 'Dasasila Bandung', definition: 'Sepuluh prinsip perdamaian dan kerja sama bangsa Asia-Afrika hasil KAA 1955.' },
          { term: 'Bebas Aktif', definition: 'Landasan politik luar negeri Indonesia yang mandiri sekaligus aktif memperjuangkan perdamaian.' },
        ],
        workedExample:
          'Contoh: Keterlibatan Indonesia dalam pasukan penjaga perdamaian PBB (Kontingen Garuda) merupakan wujud nyata politik luar negeri aktif.',
        reflectionQuestions: [
          'Mengapa Bandung 1955 menjadi tonggak penting bagi negara-negara berkembang?',
          'Bagaimana nilai kerja sama antarbangsa tetap relevan dalam menghadapi isu iklim global?',
        ],
        practiceTask:
          'Tuliskan 1 paragraf evaluasi mengenai mengapa politik bebas aktif masih sangat penting bagi Indonesia saat ini.',
      },
    ],
  },

  'Koding dan Kecerdasan Artifisial': {
    fase: 'Fase E–F',
    modules: [
      {
        chapterNumber: 1,
        chapterLabel: 'Bab 1 · Semester Ganjil',
        title: 'Dasar Pemrograman Logika: Variabel, Percabangan, dan Perulangan',
        semester: 'Ganjil',
        estimatedMinutes: 40,
        learningObjectives: [
          'Memahami konsep variabel, tipe data (teks, angka, boolean), dan input/output.',
          'Menulis logika percabangan (IF–ELSE) untuk mengambil keputusan dalam program.',
          'Menjelaskan manfaat perulangan (loop) untuk menghemat penulisan kode.',
        ],
        summary:
          'Pemrograman mengajarkan cara memberi instruksi tepat dan logis kepada komputer. Dengan menguasai variabel, percabangan, dan perulangan, siswa siap membangun solusi digital sederhana.',
        sections: [
          {
            heading: '1. Variabel & Tipe Data',
            body: 'Variabel ibarat wadah bernama untuk menyimpan data. Tipe string menyimpan teks (nama), integer/float menyimpan angka (nilai/skor), dan boolean menyimpan nilai benar/salah (true/false).',
          },
          {
            heading: '2. Percabangan dan Perulangan',
            body: 'Struktur IF–ELSE menjalankan perintah berbeda tergantung kondisi (mis. jika skor >= 75 tampilkan "Tuntas"). Struktur loop (for/while) mengulang aksi tertentu secara otomatis hingga syarat selesai.',
          },
        ],
        keyConcepts: [
          { term: 'Algoritma', definition: 'Urutan langkah logis dan terhingga untuk menyelesaikan sebuah permasalahan.' },
          { term: 'Debugging', definition: 'Proses mencari, melacak, dan memperbaiki kesalahan (bug) dalam program.' },
        ],
        workedExample:
          'Contoh pseudocode:\nskor = input()\nJIKA skor >= 75 MAKA\n  tampilkan "Lulus / Pengayaan"\nSELAINNYA\n  tampilkan "Perlu Remedial"',
        reflectionQuestions: [
          'Mengapa kesalahan kecil pada syarat kondisi IF bisa mengubah seluruh hasil program?',
          'Sebutkan satu aktivitas sehari-hari yang mirip dengan konsep perulangan (loop)!',
        ],
        practiceTask:
          'Buat pseudocode sederhana (5–7 baris) yang meminta input jumlah buku yang dipinjam dan menampilkan peringatan jika lebih dari 3 buku.',
      },
      {
        chapterNumber: 2,
        chapterLabel: 'Bab 2 · Semester Genap',
        title: 'Cara Kerja Kecerdasan Artifisial (AI), Prompting, dan Etika Penggunaan',
        semester: 'Genap',
        estimatedMinutes: 40,
        learningObjectives: [
          'Memahami prinsip dasar pembelajaran mesin (data latih → pola → prediksi).',
          'Menyusun prompt yang jelas, spesifik, dan kontekstual saat memanfaatkan AI.',
          'Menerapkan verifikasi fakta, anti-plagiarisme, dan perlindungan privasi saat memakai AI.',
        ],
        summary:
          'Kecerdasan Artifisial (AI) bekerja dengan mempelajari pola dari data dalam jumlah besar. AI adalah asisten belajar hebat bila dipakai secara kritis, jujur, dan selalu diverifikasi oleh manusia.',
        sections: [
          {
            heading: '1. Data Berkualitas Menentukan Kualitas AI',
            body: 'Model AI mengenali pola berdasarkan data latihnya. Jika data tidak lengkap atau bias, hasil keluaran AI pun dapat keliru (halusinasi). Oleh karena itu, manusia tetap pemegang kendali verifikasi.',
          },
          {
            heading: '2. Etika AI bagi Pelajar',
            body: 'Gunakan AI untuk memahami konsep, berlatih soal, dan mencari ide — bukan untuk menyalin mentah jawaban ujian tanpa belajar. Jangan pernah memasukkan kata sandi, NIK, atau data pribadi sensitif ke dalam prompt.',
          },
        ],
        keyConcepts: [
          { term: 'Halusinasi AI', definition: 'Jawaban AI yang terdengar meyakinkan tetapi secara faktual keliru atau tidak akurat.' },
          { term: 'Bias Data', definition: 'Ketidakseimbangan data latih yang membuat prediksi AI menjadi tidak adil atau kurang tepat.' },
        ],
        workedExample:
          'Contoh prompt efektif: "Jelaskan perbedaan mitosis dan meiosis untuk siswa SMA kelas XI dalam tabel singkat 3 baris, disertai 1 contoh sederhana di tubuh manusia."',
        reflectionQuestions: [
          'Mengapa kita tidak boleh memasukkan data pribadi sensitif saat menggunakan chatbot AI?',
          'Apa langkah terbaik untuk memverifikasi jawaban faktual yang diberikan AI?',
        ],
        practiceTask:
          'Perbaiki prompt umum "Jelaskan fisika" menjadi 1 prompt spesifik, terukur, dan sesuai tingkat SMA untuk membantu Anda belajar!',
      },
    ],
  },
};
