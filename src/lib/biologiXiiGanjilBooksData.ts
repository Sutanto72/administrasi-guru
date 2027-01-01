import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — Biologi Kelas XII Semester Ganjil
 * Diperbarui sesuai panduan PDF (Fase F Kurikulum Merdeka):
 * - Bab 1: Enzim dan Metabolisme
 * - Bab 2: Genetika dan Pewarisan Sifat
 * - Bab 3: Pertumbuhan dan Perkembangan (Topik Tambahan)
 */
export const BIOLOGI_KELAS_XII_GANJIL_BOOKS: BahanAjarModule[] = [
  {
    id: 'ba-biologi-xii-ganjil-bab1',
    subjectName: 'Biologi',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Biologi Kelas XII (Ganjil)',
    title: 'Enzim dan Metabolisme',
    bookField: 'Bab 1',
    bookGrade: 'XII',
    bookTheme: 'Bab 1 · Biokatalisator, Katabolisme (Respirasi) & Anabolisme (Fotosintesis)',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Mengupas enzim sebagai biokatalisator (apoenzim, kofaktor, koenzim), respirasi aerob & anaerob, serta reaksi terang dan siklus Calvin fotosintesis.',
    coverKey: 'biologi_xii_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 55,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XII',
    learningObjectives: [
      'Menjelaskan struktur komponen enzim (apoenzim, kofaktor, koenzim) serta teori lock and key dan induced fit.',
      'Menganalisis pengaruh suhu, pH, konsentrasi enzim/substrat, dan inhibitor terhadap laju reaksi enzim.',
      'Membandingkan tahapan respirasi aerob (glikolisis, dekarboksilasi oksidatif, siklus Krebs, transpor elektron) dengan fermentasi.',
      'Menguraikan reaksi terang di tilakoid dan reaksi gelap (siklus Calvin) di stroma kloroplas.',
    ],
    summary:
      'Metabolisme adalah seluruh reaksi kimia di dalam sel makhluk hidup untuk mempertahankan kehidupan. Semua proses ini berjalan cepat berkat enzim—biokatalisator superpresisi yang menurunkan energi aktivasi tanpa ikut habis bereaksi!',
    sections: [
      {
        heading: '1. Enzim sebagai Biokatalisator',
        body:
          'Enzim tersusun atas komponen protein (apoenzim) yang peka terhadap panas dan komponen nonprotein berupa gugus prostetik (kofaktor ion logam seperti Fe²⁺, Mg²⁺, Zn²⁺ atau koenzim organik seperti vitamin B, NAD⁺, FAD).\n\nDua teori kerja enzim:\n• Lock and Key (Gembok & Kunci): sisi aktif berbentuk kaku dan pas khusus untuk satu substrat.\n• Induced Fit (Kecocokan Terinduksi): sisi aktif lentur menyesuaikan bentuk saat substrat menempel.\n\nKinerja enzim dipengaruhi suhu (optimum ~37 °C pada manusia; terlalu panas memicu denaturasi), pH (pepsin pH ~2, amilase pH ~7, tripsin pH ~8), konsentrasi enzim dan substrat, serta inhibitor kompetitif maupun nonkompetitif.',
        highlights: [
          'Apoenzim + Kofaktor / Koenzim',
          'Lock & Key vs Induced Fit',
          'Dipengaruhi Suhu, pH & Inhibitor',
        ],
        imageCaption: 'Enzim menurunkan energi aktivasi agar reaksi metabolisme berjalan cepat tanpa ikut rusak',
      },
      {
        heading: '2. Katabolisme (Respirasi Seluler)',
        body:
          'Katabolisme memecah molekul kompleks (glukosa) menjadi molekul sederhana untuk menghasilkan ATP.\n\nRespirasi Aerob (butuh O₂, menghasilkan ~36–38 ATP) melalui 4 tahap:\n1. Glikolisis (sitoplasma): glukosa → 2 asam piruvat + 2 ATP + 2 NADH.\n2. Dekarboksilasi Oksidatif (matriks mitokondria): piruvat → Asetil-KoA + CO₂ + NADH.\n3. Siklus Krebs (matriks mitokondria): menghasilkan CO₂, 2 ATP, 6 NADH, dan 2 FADH₂.\n4. Transpor Elektron (krista mitokondria): menghasilkan ~32–34 ATP + H₂O dengan O₂ sebagai penerima elektron terakhir.\n\nRespirasi Anaerob / Fermentasi (tanpa O₂, hanya 2 ATP): fermentasi alkohol oleh ragi pada tapai/roti dan fermentasi asam laktat pada otot manusia saat olahraga berat.',
        highlights: [
          '4 Tahap Aerob (~36–38 ATP)',
          'Fermentasi Alkohol (Ragi & Tapai)',
          'Fermentasi Asam Laktat (Otot Pegal)',
        ],
        imageCaption: 'Mitokondria mengubah energi kimia glukosa menjadi puluhan molekul ATP bagi aktivitas sel',
      },
      {
        heading: '3. Anabolisme (Fotosintesis)',
        body:
          'Anabolisme menyusun senyawa organik kompleks dari senyawa sederhana dengan menyerap energi: 6 CO₂ + 6 H₂O + cahaya → C₆H₁₂O₆ + 6 O₂.\n\n• Reaksi Terang (membran tilakoid/grana): klorofil menangkap cahaya untuk fotolisis air (melepas O₂) serta membentuk ATP dan NADPH.\n• Reaksi Gelap / Siklus Calvin (stroma): mengikat CO₂ memakai ATP dan NADPH melalui fase fiksasi, reduksi, dan regenerasi RuBP untuk membentuk glukosa.\n\nAdaptasi tumbuhan: C3 (padi), C4 (tebu dan jagung yang tahan panas), serta CAM (nanas dan kaktus yang membuka stomata malam hari).',
        highlights: [
          'Reaksi Terang: Fotolisis Air → O₂',
          'Siklus Calvin di Stroma → Glukosa',
          'Adaptasi Tumbuhan C3, C4 & CAM',
        ],
        imageCaption: 'Kloroplas menangkap energi cahaya matahari untuk merakit glukosa dari CO₂ dan air',
      },
    ],
    artCards: [
      { badge: 'Biokatalis', title: 'Struktur & Cara Kerja Enzim', detail: 'Apoenzim plus kofaktor mempercepat reaksi dengan menurunkan energi aktivasi.' },
      { badge: 'Katabolisme', title: 'Respirasi Aerob & Fermentasi', detail: 'Pemecahan glukosa di sitoplasma dan mitokondria menghasilkan energi ATP.' },
      { badge: 'Anabolisme', title: 'Reaksi Terang & Siklus Calvin', detail: 'Fotosintesis di kloroplas menghasilkan oksigen dan glukosa bagi ekosistem.' },
    ],
    keyConcepts: [
      { term: 'Energi Aktivasi', definition: 'Energi minimum yang harus dilampaui agar reaksi kimia mulai terjadi.' },
      { term: 'Denaturasi', definition: 'Kerusakan struktur protein enzim permanen akibat suhu tinggi atau pH ekstrem.' },
      { term: 'ATP', definition: 'Adenosin trifosfat, sumber energi siap pakai di dalam sel.' },
      { term: 'Fotolisis', definition: 'Pemecahan molekul air (H₂O) oleh energi cahaya menjadi O₂, proton, dan elektron.' },
    ],
    workedExample:
      'Uji Enzim Katalase Ekstrak Hati Ayam:\nKetika ditetesi H₂O₂ pada suhu ruang (pH 7), muncul banyak gelembung dan bara api menyala terang (membuktikan gas O₂). Ketika dipanaskan 80 °C, tidak muncul gelembung karena enzim terdenaturasi.',
    reflectionQuestions: [
      'Mengapa demam di atas 41 °C berbahaya bagi kerja enzim di otak?',
      'Mengapa otot terasa pegal seusai lari cepat 100 meter?',
      'Mengapa tanaman jagung dan tebu di Lampung tetap kuat saat musim kemarau panas?',
    ],
    practiceTask:
      'Buat bagan ringkas perbandingan Respirasi Aerob, Fermentasi Alkohol, Fermentasi Asam Laktat, dan Fotosintesis (tempat, bahan, hasil, contoh sehari-hari).',
  },
  {
    id: 'ba-biologi-xii-ganjil-bab2',
    subjectName: 'Biologi',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Biologi Kelas XII (Ganjil)',
    title: 'Genetika dan Pewarisan Sifat',
    bookField: 'Bab 2',
    bookGrade: 'XII',
    bookTheme: 'Bab 2 · Substansi Genetik, Sintesis Protein, Pembelahan Sel, Mendel & Mutasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Membahas kromosom, DNA double helix & RNA, transkripsi-translasi, mitosis-meiosis, Hukum Mendel beserta penyimpangannya, dan mutasi gen/kromosom.',
    coverKey: 'biologi_xii_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 60,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XII',
    learningObjectives: [
      'Membedakan struktur DNA rantai ganda (A–T, G–C) dan RNA rantai tunggal (U pengganti T).',
      'Menguraikan tahapan sintesis protein (transkripsi di nukleus dan translasi di ribosom).',
      'Membandingkan hasil pembelahan sel mitosis (2n → 2×2n) dan meiosis (2n → 4×n).',
      'Menyelesaikan persilangan Hukum Mendel I & II, penyimpangan semu, dan mengenal jenis mutasi.',
    ],
    summary:
      'Informasi sifat makhluk hidup tersimpan rapi dalam untaian DNA di dalam kromosom, diterjemahkan menjadi protein penentu ciri tubuh, lalu diwariskan ke generasi berikutnya melalui pembelahan sel yang presisi!',
    sections: [
      {
        heading: '1. Substansi Materi Genetik (DNA & RNA)',
        body:
          'Kromosom membawa untaian DNA (Deoxyribonucleic Acid), dan segmen DNA pengode sifat tertentu disebut gen. DNA berstruktur rantai ganda (double helix) dengan pasangan basa nitrogen Adenin (A) = Timin (T) dan Guanin (G) ≡ Sitosin (C). Sementara itu, RNA (Ribonucleic Acid) berantai tunggal dan memiliki basa Urasil (U) sebagai pengganti Timin.',
        highlights: ['DNA: Double Helix (A–T, G–C)', 'RNA: Untai Tunggal (U Pengganti T)', 'Gen = Segmen Pengode Sifat'],
        imageCaption: 'Kode genetik tersusun rapi dalam urutan empat basa nitrogen pada heliks ganda DNA',
      },
      {
        heading: '2. Sintesis Protein: Transkripsi & Translasi',
        body:
          'Penerjemahan kode genetik menjadi protein melalui dua tahap utama:\n1. Transkripsi (di nukleus): pencetakan mRNA (RNA duta) dari salah satu pita DNA cetakan oleh enzim RNA polimerase.\n2. Translasi (di ribosom): penerjemahan urutan kodon mRNA (per 3 basa, dimulai AUG) oleh tRNA pembawa antikodon dan asam amino spesifik hingga bertemu kodon stop (UAA, UAG, UGA).',
        highlights: ['Transkripsi di Nukleus → mRNA', 'Translasi di Ribosom → Protein', 'Start AUG · Stop UAA/UAG/UGA'],
        imageCaption: 'Ribosom membaca deretan kodon mRNA untuk merakit rantai asam amino menjadi protein',
      },
      {
        heading: '3. Pembelahan Sel: Mitosis & Meiosis',
        body:
          '• Mitosis: menghasilkan 2 sel anak identik secara genetik (2n) untuk pertumbuhan dan perbaikan jaringan (Profase–Metafase–Anafase–Telofase).\n• Meiosis: terjadi pada pembentukan sel kelamin (gametogenesis), menghasilkan 4 sel anak dengan jumlah kromosom separuh induknya (n) melalui dua kali pembelahan (Meiosis I & II) sehingga menjaga jumlah kromosom spesies tetap konstan.',
        highlights: ['Mitosis: 1(2n) → 2(2n) Identik', 'Meiosis: 1(2n) → 4(n) Gamet', 'Tahapan PMAT Berurutan'],
        imageCaption: 'Mitosis memperbanyak sel tubuh sedangkan meiosis menyiapkan sel gamet haploid',
      },
      {
        heading: '4. Pola Pewarisan Sifat & Mutasi',
        body:
          'Pewarisan sifat mengikuti Hukum Mendel I (segregasi bebas, monohibrid F2 = 3:1) dan Hukum Mendel II (pengelompokan bebas, dihibrid F2 = 9:3:3:1), serta penyimpangan semunya (atavisme, kriptomeri, polimeri, epistasis-hipostasis). Perubahan susunan materi genetik disebut mutasi—baik tingkat gen (mutasi titik: substitusi, insersi, delesi) maupun tingkat kromosom (perubahan struktur atau jumlah kromosom).',
        highlights: ['Mendel I (3:1) & II (9:3:3:1)', 'Penyimpangan Semu (Kriptomeri/Epistasis)', 'Mutasi Gen & Kromosom'],
        imageCaption: 'Hukum Mendel dan analisis mutasi menjelaskan keragaman sifat di antara makhluk hidup',
      },
    ],
    artCards: [
      { badge: 'DNA/RNA', title: 'Arsip Informasi Genetik', detail: 'DNA untai ganda dan RNA untai tunggal menyimpan serta menyalurkan kode sifat.' },
      { badge: 'Sintesis', title: 'Transkripsi & Translasi', detail: 'Kode basa diterjemahkan menjadi ribuan jenis protein fungsional tubuh.' },
      { badge: 'Hereditas', title: 'Hukum Mendel & Mutasi', detail: 'Menghitung peluang keturunan serta memahami sumber variasi genetik baru.' },
    ],
    keyConcepts: [
      { term: 'Kodon', definition: 'Tiga basa nitrogen berurutan pada mRNA yang menyandikan satu asam amino.' },
      { term: 'Segregasi Bebas', definition: 'Pemisahan pasangan alel secara bebas saat pembentukan sel gamet (Hukum Mendel I).' },
      { term: 'Epistasis-Hipostasis', definition: 'Interaksi gen ketika satu gen menutupi ekspresi gen lain yang bukan alelnya.' },
      { term: 'Mutasi Titik', definition: 'Perubahan satu atau beberapa pasangan basa pada tingkat gen.' },
    ],
    workedExample:
      'Persilangan DNA → mRNA:\nDNA cetakan: 3′-TAC-GGA-CTT-ATT-5′\n→ Kodon mRNA: 5′-AUG-CCU-GAA-UAA-3′ (AUG start, UAA stop).\nTerbentuk rantai pendek 3 asam amino (Met–Pro–Glu).',
    reflectionQuestions: [
      'Mengapa penghapusan satu basa (delesi) di awal gen berakibat lebih fatal daripada penggantian satu basa?',
      'Bagaimana meiosis mencegah jumlah kromosom manusia berlipat ganda setiap generasi?',
    ],
    practiceTask:
      'Buat diagram alur sintesis protein berwarna (DNA → mRNA → tRNA → asam amino) lalu kerjakan satu contoh persilangan dihibrid kacang ercis (BbKk × BbKk).',
  },
  {
    id: 'ba-biologi-xii-ganjil-bab3',
    subjectName: 'Biologi',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Biologi Kelas XII (Ganjil)',
    title: 'Pertumbuhan dan Perkembangan',
    bookField: 'Bab 3',
    bookGrade: 'XII',
    bookTheme: 'Topik Tambahan Pembuka · Konsep Dasar, Fitohormon & Faktor Lingkungan',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Mengenal perbedaan pertumbuhan (kuantitatif, irreversible) dan perkembangan (kualitatif), hormon tumbuhan (auksin, giberelin, sitokinin, asam absisat, etilen), serta faktor lingkungan.',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XII',
    illustration: {
      palette: 'emerald',
      motif: 'bio_growth',
      eyebrow: 'Biologi XII · Ganjil · Topik Tambahan',
      headline: 'Pertumbuhan dan Perkembangan',
      chips: ['Irreversible', 'Fitohormon', 'Faktor Eksternal'],
    },
    learningObjectives: [
      'Membedakan pertumbuhan (kuantitatif, irreversible) dan perkembangan (kualitatif menuju dewasa).',
      'Menjelaskan peran faktor internal (gen dan 5 hormon utama tumbuhan: auksin, giberelin, sitokinin, asam absisat, etilen).',
      'Menganalisis pengaruh faktor eksternal (cahaya, suhu, air, kelembapan, nutrisi) terhadap perkecambahan dan pertumbuhan.',
    ],
    summary:
      'Sebutir biji kacang hijau mungil bisa tumbuh menjulang menjadi tanaman berbuah hanya dalam hitungan minggu. Pada bab pembuka ini, kamu memahami perbedaan pertumbuhan dan perkembangan serta cara hormon dan lingkungan mengendalikannya!',
    sections: [
      {
        heading: '1. Konsep Dasar Pertumbuhan vs Perkembangan',
        body:
          '• Pertumbuhan: proses pertambahan ukuran, volume, tinggi, dan jumlah sel yang bersifat kuantitatif (dapat diukur angka) serta tidak dapat kembali ke bentuk semula (irreversible).\n• Perkembangan: proses menuju kedewasaan atau pematangan fungsi organ yang bersifat kualitatif (tidak dapat diukur angka langsung), misalnya munculnya bunga pada tanaman atau kematangan organ reproduksi hewan/manusia.\n\nPada tumbuhan, perkecambahan terbagi menjadi epigeal (kotiledon terangkat ke atas tanah, misal kacang hijau) dan hipogeal (kotiledon tetap di bawah tanah, misal jagung dan kacang ercis).',
        highlights: ['Pertumbuhan: Kuantitatif & Irreversible', 'Perkembangan: Kualitatif Menuju Dewasa', 'Epigeal vs Hipogeal'],
        imageCaption: 'Pertumbuhan mengukur pertambahan ukuran sel, sedangkan perkembangan mematangkan fungsi organ',
      },
      {
        heading: '2. Faktor Internal: Gen dan Lima Hormon Tumbuhan',
        body:
          'Gen mewariskan cetak biru sifat tumbuhan, sementara fitohormon bekerja sebagai pengatur kimia:\n• Auksin: memacu pemanjangan sel, dominansi apikal, dan fototropisme (rusak oleh cahaya sehingga batang membelok ke arah sinar).\n• Giberelin: merangsang pembungaan, pemecahan dormansi biji, dan buah tanpa biji (partenokarpi).\n• Sitokinin: memacu pembelahan sel (sitokinesis) dan menunda penuaan daun.\n• Asam Absisat (ABA): menghambat pertumbuhan, memicu dormansi biji, dan menutup stomata saat kekeringan.\n• Gas Etilen: mempercepat pematangan buah (seperti pemeraman pisang/mangga!).',
        highlights: ['Auksin: Fototropisme & Akar', 'Giberelin & Sitokinin: Pemacu Tumbuh', 'Etilen: Pematang Buah · ABA: Dormansi'],
        imageCaption: 'Keseimbangan lima fitohormon menentukan arah tumbuh batang, bunga, akar, dan pematangan buah',
      },
      {
        heading: '3. Faktor Eksternal Lingkungan',
        body:
          'Pertumbuhan optimal membutuhkan keseimbangan lingkungan:\n• Cahaya: dibutuhkan untuk fotosintesis; kekurangan cahaya menyebabkan etiolasi (batang tinggi kurus pucat).\n• Air & Kelembapan: mengaktifkan enzim perkecambahan dan menjaga tekanan turgor sel.\n• Suhu: memengaruhi kecepatan kerja enzim pertumbuhan.\n• Nutrisi (Unsur Hara): unsur makro (N, P, K, C, H, O, S, Ca, Mg) dan mikro (Fe, Zn, Mn, dll.) sangat penting untuk klorofil dan pembelahan sel.',
        highlights: ['Kurang Cahaya → Etiolasi', 'Air Mengaktifkan Enzim Kecambah', 'Hara Makro (NPK) & Mikro'],
        imageCaption: 'Cahaya, air, suhu, dan unsur hara bekerja sama mewujudkan pertumbuhan tanaman yang sehat',
      },
    ],
    artCards: [
      { badge: 'Konsep', title: 'Kuantitatif vs Kualitatif', detail: 'Membedakan kenaikan ukuran sel dari kematangan fungsi reproduksi.' },
      { badge: 'Internal', title: '5 Fitohormon Utama', detail: 'Auksin, giberelin, sitokinin, asam absisat, dan gas etilen mengatur siklus hidup.' },
      { badge: 'Eksternal', title: 'Etiolasi & Unsur Hara', detail: 'Peran cahaya, air, suhu, kelembapan, dan nutrisi makro-mikro.' },
    ],
    keyConcepts: [
      { term: 'Irreversible', definition: 'Sifat perubahan yang tidak dapat kembali ke ukuran semula.' },
      { term: 'Etiolasi', definition: 'Pertumbuhan batang memanjang cepat namun lemah dan pucat karena kekurangan cahaya.' },
      { term: 'Dormansi', definition: 'Masa istirahat biji sebelum kondisi lingkungan cocok untuk berkecambah.' },
    ],
    workedExample:
      'Eksperimen Perkecambahan Kacang Hijau:\nPot A diletakkan di tempat gelap tumbuh lebih cepat (tinggi 12 cm dalam 5 hari) namun batang pucat kurus; Pot B di tempat terang tumbuh 6 cm berdaun hijau kekar. Penyebab: auksin bekerja maksimal tanpa cahaya sehingga terjadi etiolasi.',
    reflectionQuestions: [
      'Mengapa menyimpan pisang matang bersama pisang mentah dalam plastik tertutup mempercepat pematangan?',
      'Bagaimana cara petani Lampung mengatasi etiolasi pada bibit cabai atau tomat?',
    ],
    practiceTask:
      'Lakukan pengamatan perkecambahan kacang hijau di kapas basah (1 gelas terang, 1 gelas gelap) selama 5 hari. Catat tinggi batang setiap hari dalam tabel dan grafik sederhana!',
  },
];
