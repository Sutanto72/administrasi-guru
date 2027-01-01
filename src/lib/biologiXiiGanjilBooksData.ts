import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 2 Buku Bacaan Siswa Bergambar Resmi — Biologi Kelas XII Semester Ganjil
 * Mata Pelajaran: Biologi
 * Kelas XII · Fase F · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 * Tema Semester: Enzim, Metabolisme, Genetika & Pewarisan Sifat
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Enzim dan Metabolisme
 * - Bab 2: Genetika dan Pewarisan Sifat
 */
export const BIOLOGI_KELAS_XII_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Enzim dan Metabolisme
  // =========================================================================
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
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Menjelajahi cara kerja enzim sebagai biokatalisator, jalur pembongkaran energi (respirasi aerob, anaerob, fermentasi), serta perakitan glukosa dalam fotosintesis dan kemosintesis.',
    coverKey: 'biologi_xii_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 55,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XII',
    learningObjectives: [
      'Menjelaskan struktur komponen enzim (apoenzim, kofaktor, koenzim), sifat-sifatnya, serta teori kerja enzim.',
      'Menganalisis faktor-faktor yang memengaruhi aktivitas enzim (suhu, pH, konsentrasi enzim/substrat, dan inhibitor).',
      'Membandingkan tahapan respirasi aerob (glikolisis, dekarboksilasi oksidatif, siklus Krebs, transpor elektron) dengan fermentasi alkohol dan asam laktat.',
      'Menguraikan mekanisme reaksi terang dan reaksi gelap (siklus Calvin) pada fotosintesis beserta perbedaannya pada tumbuhan C3, C4, dan CAM.',
    ],
    summary:
      'Pernahkah kamu heran mengapa sepiring nasi bisa berubah menjadi tenaga untuk lari sore, sementara daun singkong di halaman sekolah mampu "memasak" gula hanya dari air dan cahaya matahari? Semua keajaiban biokimia itu dikendalikan oleh satu tim pekerja supercepat bernama enzim. Mari bedah mesin energi kehidupan di dalam sel!',
    sections: [
      {
        heading: '1. Enzim: Biokatalisator Supercepat di Dalam Sel',
        body:
          'Tanpa enzim, reaksi pencernaan satu potong roti bisa memakan waktu bertahun-tahun! Enzim adalah biokatalisator protein yang mempercepat laju reaksi kimia dengan menurunkan energi aktivasi (Ea), tanpa ikut habis bereaksi.\n\nStruktur enzim lengkap (holoenzim) tersusun atas:\n• Apoenzim: bagian protein yang menentukan kekhasan enzim terhadap substrat dan peka terhadap panas (denaturasi).\n• Gugus Prostetik (nonprotein): dapat berupa kofaktor (ion anorganik seperti Fe²⁺, Mg²⁺, Zn²⁺) atau koenzim (molekul organik seperti vitamin B, NAD⁺, FAD).\n\nDua teori cara kerja enzim:\n• Lock and Key (Gembok & Kunci — Emil Fischer): sisi aktif enzim berbentuk kaku dan pas sempurna hanya untuk satu jenis substrat.\n• Induced Fit (Kecocokan Terinduksi — Daniel Koshland): sisi aktif fleksibel dan sedikit menyesuaikan bentuk saat substrat menempel.',
        highlights: [
          'Enzim Menurunkan Energi Aktivasi (Ea)',
          'Holoenzim = Apoenzim + Kofaktor/Koenzim',
          'Kerja Spesifik: Lock & Key vs Induced Fit',
        ],
        imageCaption: 'Enzim mengikat substrat layaknya kunci pas dan menghasilkan produk tanpa ikut rusak',
      },
      {
        heading: '2. Faktor yang Memengaruhi Kerja Enzim & Inhibitor',
        body:
          'Karena sebagian besar berupa protein, aktivitas enzim sangat dipengaruhi kondisi lingkungan:\n• Suhu: reaksi melaju cepat hingga suhu optimum (pada manusia ~37 °C). Bila terlalu panas (>50 °C), protein terdenaturasi (rusak permanen); bila terlalu dingin, enzim tidak aktif sementara.\n• Derajat Keasaman (pH): tiap enzim punya pH optimum berbeda—pepsin lambung bekerja di pH ~2 (asam), amilase air liur di pH ~7 (netral), dan tripsin usus di pH ~8 (basa).\n• Konsentrasi Enzim & Substrat: semakin banyak substrat, laju reaksi meningkat hingga semua sisi aktif jenuh (kecepatan maksimum / Vmax).\n• Inhibitor (Zat Penghambat): inhibitor kompetitif berebut masuk ke sisi aktif (bisa diatasi dengan menambah substrat), sedangkan inhibitor nonkompetitif menempel di sisi alosterik sehingga mengubah bentuk sisi aktif.',
        highlights: [
          'Suhu Tinggi Menyebabkan Denaturasi Permanen',
          'pH Optimum: Pepsin (2) · Amilase (7) · Tripsin (8)',
          'Inhibitor Kompetitif vs Nonkompetitif',
        ],
        imageCaption: 'Grafik aktivitas enzim membentuk kurva lonceng tajam pada suhu dan pH optimumnya',
      },
      {
        heading: '3. Katabolisme: Respirasi Aerob vs Fermentasi Anaerob',
        body:
          'Katabolisme memecah molekul kompleks (seperti glukosa C₆H₁₂O₆) menjadi molekul sederhana untuk melepaskan energi dalam bentuk ATP.\n\nA. Respirasi Aerob (memerlukan O₂) — menghasilkan ~36–38 ATP per glukosa melalui 4 tahap:\n1. Glikolisis (sitoplasma): 1 glukosa → 2 asam piruvat + 2 ATP + 2 NADH.\n2. Dekarboksilasi Oksidatif (matriks mitokondria): 2 piruvat → 2 Asetil-KoA + 2 CO₂ + 2 NADH.\n3. Siklus Krebs (matriks mitokondria): menghasilkan 4 CO₂ + 2 ATP + 6 NADH + 2 FADH₂.\n4. Transpor Elektron (krista mitokondria): oksidasi NADH & FADH₂ menghasilkan ~32–34 ATP + H₂O (O₂ sebagai akseptor elektron terakhir).\n\nB. Respirasi Anaerob / Fermentasi (tanpa O₂) — hanya menghasilkan 2 ATP:\n• Fermentasi Alkohol (ragi Saccharomyces cerevisiae pada pembuatan tapai/roti): glukosa → 2 etanol + 2 CO₂ + 2 ATP.\n• Fermentasi Asam Laktat (otot manusia saat olahraga berat): glukosa → 2 asam laktat + 2 ATP (memicu rasa pegal).',
        highlights: [
          'Aerob: Glikolisis → DO → Krebs → Transpor Elektron (~36–38 ATP)',
          'Oksigen Adalah Penerima Elektron Terakhir',
          'Fermentasi Alkohol (Tapai) vs Asam Laktat (Otot Lelah)',
        ],
        imageCaption: 'Mitokondria menjadi pembangkit listrik sel yang mengubah glukosa menjadi puluhan molekul ATP',
      },
      {
        heading: '4. Anabolisme: Fotosintesis & Adaptasi C3, C4, CAM',
        body:
          'Anabolisme menyusun molekul kompleks dari bahan sederhana dengan menyerap energi. Contoh utamanya adalah fotosintesis di kloroplas:\n6 CO₂ + 6 H₂O + cahaya → C₆H₁₂O₆ + 6 O₂.\n\n• Reaksi Terang (membran tilakoid/grana): klorofil menyerap cahaya matahari untuk fotolisis air (melepas O₂) serta menghasilkan ATP dan NADPH. Berjalan lewat fosforilasi siklik (hanya ATP) dan nonsiklik (ATP + NADPH + O₂).\n• Reaksi Gelap / Siklus Calvin (stroma): memfiksasi CO₂ menggunakan ATP & NADPH dari reaksi terang melalui fase fiksasi, reduksi, dan regenerasi RuBP untuk membentuk glukosa.\n\nAdaptasi tumbuhan terhadap iklim kering/panas:\n• C3 (padi, kedelai): fiksasi CO₂ oleh Rubisco menjadi PGA (3C).\n• C4 (tebu, jagung — banyak di kebun Lampung!): fiksasi awal oleh PEP karboksilase di mesofil lalu siklus Calvin di sel seludang pembuluh agar hemat air.\n• CAM (kaktus, nanas): stomata membuka di malam hari untuk menangkap CO₂ dan menutup di siang terik.',
        highlights: [
          'Reaksi Terang di Tilakoid: Air → O₂ + ATP + NADPH',
          'Siklus Calvin di Stroma: CO₂ → Glukosa',
          'C3 (Padi) · C4 (Tebu/Jagung) · CAM (Nanas/Kaktus)',
        ],
        imageCaption: 'Kloroplas menangkap cahaya matahari pada tilakoid dan merakit gula di dalam stroma',
      },
    ],
    artCards: [
      {
        badge: 'Biokatalis',
        title: 'Gembok-Kunci & Kecocokan Terinduksi',
        detail: 'Enzim menurunkan energi aktivasi agar reaksi sel berlangsung ribuan kali lebih cepat.',
      },
      {
        badge: 'Pembangkit ATP',
        title: '4 Tahap Respirasi Aerob',
        detail: 'Glikolisis di sitoplasma berlanjut ke matriks dan krista mitokondria menghasilkan hingga 38 ATP.',
      },
      {
        badge: 'Energi Surya',
        title: 'Reaksi Terang & Siklus Calvin',
        detail: 'Fotolisis air melepas oksigen, lalu energi ATP/NADPH merakit CO₂ menjadi karbohidrat.',
      },
    ],
    keyConcepts: [
      { term: 'Energi Aktivasi', definition: 'Energi minimum yang harus dilampaui agar suatu reaksi kimia mulai berlangsung.' },
      { term: 'Denaturasi', definition: 'Perubahan bentuk ruang protein enzim akibat panas berlebih atau pH ekstrem hingga kehilangan fungsi.' },
      { term: 'ATP', definition: 'Adenosin trifosfat, molekul mata uang energi utama yang langsung dipakai sel untuk beraktivitas.' },
      { term: 'Glikolisis', definition: 'Tahap pemecahan 1 molekul glukosa (6C) menjadi 2 asam piruvat (3C) di sitoplasma.' },
      { term: 'Fotolisis', definition: 'Pemecahan molekul air (H₂O) dengan bantuan cahaya matahari pada reaksi terang fotosintesis.' },
      { term: 'Kemosintesis', definition: 'Anabolisme penyusunan zat organik oleh bakteri menggunakan energi reaksi kimia anorganik (contoh: bakteri nitrifikasi).' },
    ],
    workedExample:
      'Studi Kasus Laboratorium — Uji Enzim Katalase pada Ekstrak Hati Ayam:\nSiswa meneteskan H₂O₂ ke 4 tabung ekstrak hati segar:\n• Tabung A (suhu ruang, pH 7): gelembung sangat banyak, bara api menyala terang.\n• Tabung B (dipanaskan 80 °C): tidak ada gelembung, bara mati.\n• Tabung C (ditambah HCl, pH 2): gelembung sangat sedikit.\n• Tabung D (ditambah NaOH, pH 11): gelembung sangat sedikit.\n\nPembahasan:\nKatalase menguraikan racun H₂O₂ menjadi 2 H₂O + O₂ (terbukti bara menyala). Pada 80 °C enzim mengalami denaturasi, sedangkan pada pH terlalu asam atau basa aktivitasnya anjlok drastis.',
    reflectionQuestions: [
      'Mengapa demam tinggi di atas 41 °C sangat berbahaya bagi kerja enzim di otak manusia?',
      'Saat berlari sprint 100 meter, mengapa otot betis terasa nyeri dan pegal beberapa menit setelahnya?',
      'Mengapa tebu dan jagung di daerah panas Way Kanan tetap tumbuh subur dibanding tumbuhan C3 saat kemarau?',
    ],
    practiceTask:
      'Buat peta perbandingan satu halaman antara Respirasi Aerob, Fermentasi Alkohol, Fermentasi Asam Laktat, dan Fotosintesis (cantumkan: tempat berlangsung, bahan baku, hasil akhir, dan contoh penerapannya di lingkungan rumah atau sekolahmu).',
  },

  // =========================================================================
  // BAB 2 — Genetika dan Pewarisan Sifat
  // =========================================================================
  {
    id: 'ba-biologi-xii-ganjil-bab2',
    subjectName: 'Biologi',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Biologi Kelas XII (Ganjil)',
    title: 'Genetika dan Pewarisan Sifat',
    bookField: 'Bab 2',
    bookGrade: 'XII',
    bookTheme: 'Bab 2 · DNA/RNA, Sintesis Protein, Pembelahan Sel, Hukum Mendel & Mutasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Membongkar cetak biru kehidupan DNA & RNA, proses sintesis protein, mitosis-meiosis, persilangan Mendel beserta penyimpangannya, pola hereditas manusia, hingga mutasi.',
    coverKey: 'biologi_xii_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 60,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XII',
    learningObjectives: [
      'Mendeskripsikan struktur kromosom, gen, DNA untai ganda, RNA untai tunggal, serta tahapan replikasi DNA.',
      'Menjelaskan alur ekspresi gen (sintesis protein) mulai dari transkripsi di nukleus hingga translasi di ribosom.',
      'Membedakan tahap dan hasil pembelahan sel secara mitosis dan meiosis (termasuk gametogenesis).',
      'Menyelesaikan perhitungan persilangan Hukum Mendel, penyimpangan semu, pewarisan sifat manusia (golongan darah, buta warna, hemofilia), dan jenis mutasi.',
    ],
    summary:
      'Mengapa bentuk wajah, lesung pipi, warna mata, atau golongan darahmu bisa mirip ayah dan ibu, namun tetap unik tidak ada yang 100% sama? Jawabannya tersimpan rapat di dalam heliks ganda DNA sepanjang ~2 meter yang tergulung rapi di inti setiap sel tubuhmu. Ayo baca kode rahasia pewarisan sifat!',
    sections: [
      {
        heading: '1. Materi Genetik: Kromosom, Gen, DNA & RNA',
        body:
          'Urutan organisasi genetik dari besar ke kecil adalah: Sel → Nukleus → Kromosom → DNA → Gen.\nManusia memiliki 46 kromosom (23 pasang): 22 pasang autosom (kromosom tubuh) dan 1 pasang gonosom (kelamin: XX perempuan, XY laki-laki).\n\nPerbandingan DNA vs RNA:\n• DNA (Deoxyribonucleic Acid): untai ganda (double helix), gula deoksiribosa, basa nitrogen Adenin (A)–Timin (T) dan Sitosin (C)–Guanin (G). Letaknya di nukleus, mitokondria, dan kloroplas. Kadarnya tetap.\n• RNA (Ribonucleic Acid): untai tunggal, gula ribosa, basa nitrogen Urasil (U) menggantikan Timin. Terdiri dari mRNA (pembawa pesan), tRNA (penerjemah asam amino), dan rRNA (penyusun ribosom).\n\nReplikasi DNA bersifat semikonservatif (setiap molekul DNA baru mewarisi 1 untai lama sebagai cetakan dan 1 untai baru).',
        highlights: [
          'Manusia: 46 Kromosom (44A + XX / 44A + XY)',
          'Pasangan Basa DNA: A=T dan C≡G',
          'Replikasi Semikonservatif (1 Lama + 1 Baru)',
        ],
        imageCaption: 'Heliks ganda DNA menyimpan instruksi genetik lewat urutan empat huruf basa nitrogen',
      },
      {
        heading: '2. Sintesis Protein: Dari Kode DNA Menjadi Karakter',
        body:
          'Protein (enzim, hormon, keratin rambut, hemoglobin) dibuat mengikuti "Dogma Sentral Biologi": DNA → RNA → Protein.\n\n1. Transkripsi (di Nukleus): enzim RNA polimerase menyalin untai cetakan DNA (template / antisense) menjadi mRNA (kodon). Ingat aturan pasangan: DNA A→U, T→A, C→G, G→C.\n2. Modifikasi & Keluar Nukleus: mRNA matang keluar lewat pori nukleus menuju sitoplasma.\n3. Translasi (di Ribosom): ribosom membaca kodon mRNA per 3 basa (kodon start AUG = metionin). Setiap tRNA membawa antikodon yang cocok beserta asam amino spesifik.\n4. Terminasi: proses berhenti ketika ribosom bertemu kodon stop (UAA, UAG, atau UGA) dan rantai polipeptida dilepaskan.',
        highlights: [
          'Transkripsi (Nukleus): DNA Template → mRNA',
          'Translasi (Ribosom): Kodon → Rantai Asam Amino',
          'Start: AUG · Stop: UAA, UAG, UGA',
        ],
        imageCaption: 'Pabrik ribosom menerjemahkan deretan tiga basa mRNA menjadi rangkaian asam amino penyusun protein',
      },
      {
        heading: '3. Pembelahan Sel: Mitosis & Meiosis',
        body:
          'Agar sifat diwariskan dengan akurat, sel membelah melalui dua mekanisme:\n• Mitosis (sel tubuh/somatik): 1 sel induk diploid (2n) → 2 sel anak identik diploid (2n). Berfungsi untuk pertumbuhan dan perbaikan jaringan. Tahapan: Profase – Metafase – Anafase – Telofase (PMAT).\n• Meiosis (sel kelamin/gamet): berlangsung 2 tahap (Meiosis I & II) tanpa replikasi ulang. 1 sel induk (2n) → 4 sel anak haploid (n) yang bervariasi akibat pindah silang (crossing over) pada Profase I. Menjaga agar jumlah kromosom anak tetap 46 setelah fertilisasi.\n\nPada manusia, spermatogenesis menghasilkan 4 sperma fungsional, sedangkan oogenesis menghasilkan 1 ovum fungsional dan 3 badan polar.',
        highlights: [
          'Mitosis: 1(2n) → 2(2n) Identik (Pertumbuhan)',
          'Meiosis: 1(2n) → 4(n) Bervariasi (Gamet)',
          'Pindah Silang di Profase I Memicu Keragaman',
        ],
        imageCaption: 'Meiosis membagi dua jumlah kromosom agar sperma dan ovum bersatu kembali menjadi zigot diploid',
      },
      {
        heading: '4. Hukum Mendel, Hereditas Manusia & Mutasi',
        body:
          'Gregor Mendel menemukan dua hukum dasar melalui persilangan kacang ercis:\n• Hukum I (Segregasi Bebas): pasangan alel memisah secara bebas saat pembentukan gamet (rasio fenotipe F2 monohibrid dominan penuh = 3 : 1).\n• Hukum II (Asortasi Bebas): gen-gen pada kromosom berbeda mengelompok secara bebas (rasio F2 dihibrid = 9 : 3 : 3 : 1).\n\nPenyimpangan semu Mendel (epistasis, kriptomeri, atavisme, polimeri, komplementer) tetap mengikuti pola 9:3:3:1 yang termodifikasi rasio fenotipenya (misal 9:3:4 atau 12:3:1).\n\nContoh hereditas manusia:\n• Golongan darah ABO (alel ganda Iᴬ, Iᴮ, i): Iᴬ dan Iᴮ kodominan, keduanya dominan terhadap i.\n• Terpaut kromosom X (resesif): buta warna (Xᵇ) dan hemofilia (Xʰ) — lebih sering diderita laki-laki karena hanya memiliki satu kromosom X.\n\nMutasi adalah perubahan materi genetik (mutasi gen: substitusi, insersi, delesi; atau mutasi kromosom: delesi, duplikasi, inversi, translokasi, aneuploidi seperti Sindrom Down 47,XX+21). Tidak semua mutasi merugikan; sebagian memunculkan variasi unggul seperti semangka tanpa biji.',
        highlights: [
          'Mendel: Monohibrid 3:1 · Dihibrid 9:3:3:1',
          'Buta Warna & Hemofilia Terpaut Kromosom X',
          'Mutasi Gen & Kromosom Sumber Variasi Genetik',
        ],
        imageCaption: 'Diagram kotak Punnett dan peta silsilah keluarga membantu memprediksi peluang pewarisan sifat',
      },
    ],
    artCards: [
      {
        badge: 'Kode Rahasia',
        title: 'Dogma Sentral DNA → RNA → Protein',
        detail: 'Urutan basa nitrogen diterjemahkan menjadi ribuan protein penentu ciri dan fungsi tubuh.',
      },
      {
        badge: 'Pewarisan',
        title: 'Hukum Mendel & Peta Silsilah',
        detail: 'Menghitung peluang fenotipe keturunan dari persilangan monohibrid, dihibrid, hingga terpaut seks.',
      },
      {
        badge: 'Perubahan',
        title: 'Mutasi Gen & Kromosom',
        detail: 'Perubahan urutan basa atau jumlah kromosom yang memicu kelainan genetik sekaligus variasi baru.',
      },
    ],
    keyConcepts: [
      { term: 'Alel', definition: 'Variasi atau pasangan bentuk gen yang menempati lokus sama pada kromosom homolog.' },
      { term: 'Genotipe & Fenotipe', definition: 'Genotipe adalah susunan gen (contoh: Bb); fenotipe adalah sifat yang tampak (contoh: biji bulat).' },
      { term: 'Kodon', definition: 'Tiga basa nitrogen berurutan pada mRNA yang menyandikan satu jenis asam amino.' },
      { term: 'Kodominan', definition: 'Keadaan kedua alel sama-sama diekspresikan penuh (contoh: golongan darah AB dengan alel IᴬIᴮ).' },
      { term: 'Crossing Over', definition: 'Pertukaran segmen kromatid pada Profase I meiosis yang menciptakan kombinasi genetik baru.' },
      { term: 'Aneuploidi', definition: 'Perubahan jumlah kromosom individual (misal trisomi 21 pada Sindrom Down).' },
    ],
    workedExample:
      'Latihan Persilangan Terpaut Seks (Buta Warna):\nSeorang perempuan normal pembawa sifat (carrier, XᴮXᵇ) menikah dengan laki-laki bermata normal (XᴮY). Berapa persen kemungkinan anak laki-laki mereka buta warna?\n\nGamet ibu: Xᴮ, Xᵇ  |  Gamet ayah: Xᴮ, Y\nHasil keturunan:\n• XᴮXᴮ (perempuan normal)\n• XᴮXᵇ (perempuan normal carrier)\n• XᴮY (laki-laki normal)\n• XᵇY (laki-laki buta warna)\n\nKesimpulan: 25% dari seluruh anak (atau 50% jika khusus anak laki-laki) berpeluang mengalami buta warna.',
    reflectionQuestions: [
      'Jika terjadi satu kesalahan huruf (delesi basa tunggal) di tengah untai mRNA, mengapa dampaknya bisa jauh lebih besar dibanding substitusi satu basa?',
      'Mengapa seorang ayah penderita buta warna tidak akan mewariskan sifat buta warna kepada anak laki-lakinya?',
      'Mengapa dua saudara kandung dari ayah dan ibu yang sama tetap memiliki wajah dan sifat yang berbeda?',
    ],
    practiceTask:
      'Gunakan contoh urutan DNA cetakan: 3′-TAC-GGA-CTT-AAA-ACT-5′. Tuliskan: (a) untai DNA pasangannya (sense), (b) urutan kodon mRNA hasil transkripsi, (c) antikodon tRNA, dan (d) jumlah asam amino yang terbentuk sebelum kodon stop!',
  },
];
