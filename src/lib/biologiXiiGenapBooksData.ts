import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — Biologi Kelas XII Semester Genap
 * Diperbarui sesuai panduan PDF (Fase F Kurikulum Merdeka + Referensi K13):
 * - Bab 1: Evolusi
 * - Bab 2: Inovasi Bioteknologi
 * - Bab 3: Genetika dan Pewarisan Sifat (Pengayaan Hereditas Manusia & Mutasi)
 */
export const BIOLOGI_KELAS_XII_GENAP_BOOKS: BahanAjarModule[] = [
  {
    id: 'ba-biologi-xii-genap-bab3',
    subjectName: 'Biologi',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Biologi Kelas XII (Genap)',
    title: 'Evolusi',
    bookField: 'Bab 1',
    bookGrade: 'XII',
    bookTheme: 'Bab 1 · Lamarck-Darwin-Weismann, Mekanisme, Bukti & Hardy-Weinberg',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Mengulas perkembangan teori evolusi, mekanisme perubahan frekuensi gen, bukti fosil/homologi/DNA, serta hukum Hardy-Weinberg dan spesiasi.',
    coverKey: 'biologi_xii_genap_bab3',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XII',
    learningObjectives: [
      'Membandingkan teori evolusi Jean-Baptiste Lamarck, Charles Darwin/Alfred Russel Wallace, dan eksperimen August Weismann.',
      'Menganalisis pemicu evolusi: mutasi, seleksi alam, rekombinasi gen, aliran gen (gene flow), dan hanyutan genetik (genetic drift).',
      'Mengidentifikasi petunjuk evolusi: fosil, homologi-analogi, embriologi, dan biokimia/DNA.',
      'Menerapkan persamaan Hardy-Weinberg serta menjelaskan terjadinya spesiasi.',
    ],
    summary:
      'Evolusi adalah perubahan sifat terwariskan dalam populasi makhluk hidup secara perlahan dalam jangka waktu panjang. Bukti fosil, anatomi, dan DNA mengungkap sejarah keragaman hayati di Bumi!',
    sections: [
      {
        heading: '1. Perkembangan Teori Evolusi',
        body:
          '• Jean-Baptiste Lamarck ("Use and Disuse"): perubahan organ karena sering/jarang dipakai dianggap diwariskan.\n• Charles Darwin & Alfred Russel Wallace (Seleksi Alam): individu yang memiliki variasi adaptif paling sesuai dengan lingkungannya berpeluang lebih besar bertahan hidup dan bereproduksi.\n• August Weismann: membuktikan lewat eksperimen ekor tikus bahwa sifat yang diwariskan berasal dari sel kelamin (gamet), bukan sel tubuh.',
        highlights: ['Lamarck: Use and Disuse', 'Darwin & Wallace: Seleksi Alam', 'Weismann: Pewarisan Lewat Gamet'],
        imageCaption: 'Seleksi alam menyaring variasi paling adaptif dalam populasi dari generasi ke generasi',
      },
      {
        heading: '2. Mekanisme & Bukti Evolusi',
        body:
          'Pemicu perubahan frekuensi gen: mutasi gen/kromosom, seleksi alam, rekombinasi gen, aliran gen (gene flow / migrasi), dan hanyutan genetik (genetic drift pada populasi kecil).\n\nBukti ilmiah evolusi: catatan fosil berlapisan bumi, homologi (asal embrio sama, fungsi berbeda: tangan manusia & sirip paus) vs analogi (asal berbeda, fungsi sama: sayap burung & kupu-kupu), embriologi perbandingan, serta kemiripan urutan biokimia/DNA.',
        highlights: ['5 Pemicu Perubahan Frekuensi Gen', 'Homologi vs Analogi Organ', 'Fosil, Embriologi & DNA'],
        imageCaption: 'Lapisan fosil purba dan kemiripan DNA saling melengkapi pohon kekerabatan makhluk hidup',
      },
      {
        heading: '3. Hukum Hardy-Weinberg & Spesiasi',
        body:
          'Pada populasi ideal tanpa evolusi berlaku: p + q = 1 dan p² + 2pq + q² = 1 (syarat: populasi besar, kawin acak, tanpa mutasi, tanpa migrasi, tanpa seleksi alam).\n\nSpesiasi (terbentuknya spesies baru) terjadi akibat isolasi geografis (alopatrik) yang dilanjutkan isolasi reproduksi hingga kedua populasi tidak lagi dapat menghasilkan keturunan fertil.',
        highlights: ['p + q = 1 dan p² + 2pq + q² = 1', 'Isolasi Geografis → Reproduksi', 'Deteksi Evolusi Populasi'],
        imageCaption: 'Hambatan geografis dan waktu panjang melahirkan spesies-spesies baru yang unik',
      },
    ],
    artCards: [
      { badge: 'Teori', title: 'Lamarck, Darwin & Weismann', detail: 'Perbandingan gagasan klasik menuju genetika populasi modern.' },
      { badge: 'Bukti', title: 'Fosil, Homologi & DNA', detail: 'Ragam bukti lintas disiplin tentang perubahan makhluk hidup.' },
      { badge: 'Statistik', title: 'Hardy-Weinberg & Spesiasi', detail: 'Menghitung frekuensi alel dan proses lahirnya spesies baru.' },
    ],
    keyConcepts: [
      { term: 'Seleksi Alam', definition: 'Keunggulan bertahan hidup dan bereproduksi bagi individu bervariasi adaptif.' },
      { term: 'Genetic Drift', definition: 'Perubahan acak frekuensi alel pada populasi berukuran kecil.' },
      { term: 'Homologi', definition: 'Struktur tubuh dengan asal embrio sama namun fungsi berbeda.' },
      { term: 'Spesiasi', definition: 'Proses pembentukan spesies baru akibat isolasi geografis dan reproduksi.' },
    ],
    workedExample:
      'Dalam populasi 10.000 jiwa terdapat 100 penderita albino (aa).\nq² = 100/10.000 = 0,01 → q = 0,1 → p = 0,9.\nFrekuensi pembawa sifat (Aa) = 2pq = 2(0,9)(0,1) = 0,18 (1.800 orang).',
    reflectionQuestions: [
      'Mengapa bakteri cepat menjadi kebal terhadap antibiotik bila tidak dihabiskan sesuai resep?',
      'Sebutkan satu contoh organ homologi dan satu contoh organ analogi!',
    ],
    practiceTask:
      'Susun tabel perbandingan teori evolusi Lamarck, Darwin, dan Weismann lengkap dengan bukti eksperimen yang menguji masing-masing teori.',
  },
  {
    id: 'ba-biologi-xii-genap-bab4',
    subjectName: 'Biologi',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Biologi Kelas XII (Genap)',
    title: 'Inovasi Bioteknologi',
    bookField: 'Bab 2',
    bookGrade: 'XII',
    bookTheme: 'Bab 2 · Bioteknologi Konvensional, Modern (DNA Rekombinan) & Dampaknya',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Dari fermentasi tempe (Rhizopus), tapai, dan nata de coco hingga rekayasa genetika insulin, kultur jaringan, kloning, vaksin, antibodi monoklonal, serta isu bioetika.',
    coverKey: 'biologi_xii_genap_bab4',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XII',
    learningObjectives: [
      'Membedakan bioteknologi konvensional (fermentasi utuh, non-steril) dan bioteknologi modern (rekayasa DNA, steril).',
      'Mengidentifikasi mikroorganisme pada tempe (Rhizopus oryzae), tapai, nata de coco (Acetobacter xylinum), dan yogurt.',
      'Menjelaskan DNA rekombinan (insulin), kultur jaringan, kloning, vaksin, dan antibodi monoklonal.',
      'Menganalisis manfaat dan risiko dampak ekologi, keanekaragaman hayati, serta etika bioteknologi.',
    ],
    summary:
      'Bioteknologi memanfaatkan makhluk hidup (bakteri, jamur, virus) atau produknya (enzim, antibiotik) untuk menghasilkan barang dan jasa bermanfaat bagi manusia—mulai dari dapur rumah hingga laboratorium medis canggih!',
    sections: [
      {
        heading: '1. Bioteknologi Konvensional',
        body:
          'Menggunakan mikroorganisme secara utuh dan langsung melalui fermentasi sederhana dalam kondisi tidak steril. Contoh produk populer:\n• Tempe: kedelai + Rhizopus oryzae.\n• Tapai singkong/ketan: ragi Saccharomyces cerevisiae.\n• Nata de coco: air kelapa + Acetobacter xylinum.\n• Yogurt: susu + Lactobacillus bulgaricus.',
        highlights: ['Mikroba Utuh & Fermentasi Alami', 'Rhizopus oryzae → Tempe', 'Acetobacter xylinum → Nata de Coco'],
        imageCaption: 'Fermentasi tradisional menjadi produk pangan bernilai gizi dan ekonomi tinggi di Indonesia',
      },
      {
        heading: '2. Bioteknologi Modern',
        body:
          'Memanfaatkan teknik rekayasa genetika dan manipulasi materi genetik (DNA) secara steril dan terukur. Penerapannya meliputi:\n• Teknologi DNA Rekombinan: memotong gen insulin dengan enzim restriksi, menyambung ke plasmid dengan ligase, memproduksi insulin massal lewat bakteri E. coli.\n• Kultur Jaringan Tumbuhan: memperbanyak bibit seragam bebas penyakit dari sel totipoten.\n• Kloning, Vaksin Rekombinan & Antibodi Monoklonal (teknologi hibridoma).',
        highlights: ['DNA Rekombinan: Insulin E. coli', 'Kultur Jaringan Bibit Unggul', 'Kloning, Vaksin & Antibodi'],
        imageCaption: 'Bioreaktor steril memproduksi obat, hormon, dan bibit unggul dalam skala besar',
      },
      {
        heading: '3. Dampak & Etika Bioteknologi',
        body:
          '• Manfaat Besar: peningkatan pangan (tanaman transgenik tahan hama), kesehatan (insulin, vaksin), dan lingkungan (bioremediasi pengolah limbah).\n• Risiko yang Harus Dikelola: potensi gangguan keseimbangan ekosistem, berkurangnya keanekaragaman hayati akibat monokultur, serta isu keamanan pangan dan bioetika.',
        highlights: ['Pangan, Medis & Bioremediasi', 'Waspadai Erosi Keanekaragaman', 'Uji Keamanan Hayati & Bioetika'],
        imageCaption: 'Inovasi bioteknologi harus seimbang dengan keselamatan lingkungan dan nilai kemanusiaan',
      },
    ],
    artCards: [
      { badge: 'Konvensional', title: 'Fermentasi Nusantara', detail: 'Tempe, tapai, nata de coco, dan yogurt tanpa rekayasa DNA.' },
      { badge: 'Modern', title: 'Rekayasa Genetika & Kultur', detail: 'Produksi insulin, vaksin, antibodi monoklonal, dan kultur jaringan.' },
      { badge: 'Bioetika', title: 'Manfaat vs Risiko', detail: 'Menjaga keseimbangan ekosistem dan keanekaragaman hayati.' },
    ],
    keyConcepts: [
      { term: 'Plasmid', definition: 'DNA melingkar kecil bakteri yang menjadi vektor pemindah gen.' },
      { term: 'Kultur Jaringan', definition: 'Perbanyakan bibit seragam dari potongan jaringan tanaman pada media steril.' },
      { term: 'Bioremediasi', definition: 'Pemanfaatan mikroba untuk menguraikan limbah dan pencemar lingkungan.' },
    ],
    workedExample:
      'Mengapa kedelai rebus untuk tempe wajib didinginkan dan ditiriskan sebelum ditaburi ragi? Agar jamur Rhizopus oryzae tidak mati terkena panas dan bakteri pembusuk tidak berkembang di lingkungan terlalu basah.',
    reflectionQuestions: [
      'Menurutmu, apakah produk GMO wajib diberi label jelas di kemasan? Berikan alasanmu!',
      'Bagaimana pemanfaatan limbah singkong atau air kelapa di Way Kanan lewat bioteknologi?',
    ],
    practiceTask:
      'Inventarisasi 5 produk bioteknologi di sekitar rumahmu dalam tabel berisi: nama produk, mikroorganisme, jenis bioteknologi, dan manfaatnya.',
  },
  {
    id: 'ba-biologi-xii-genap-bab5',
    subjectName: 'Biologi',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Biologi Kelas XII (Genap)',
    title: 'Genetika dan Pewarisan Sifat (Hereditas Manusia & Mutasi)',
    bookField: 'Bab 3',
    bookGrade: 'XII',
    bookTheme: 'Pengayaan K13 / Referensi · Hukum Mendel, Pedigree & Mutasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Pendalaman persilangan monohibrid-dihibrid, tautan gen & pindah silang, peta silsilah (pedigree) kelainan genetik manusia (hemofilia, buta warna, albino), serta mutasi.',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XII',
    illustration: {
      palette: 'indigo',
      motif: 'bio_heredity',
      eyebrow: 'Biologi XII · Genap · Pengayaan',
      headline: 'Hereditas Manusia & Mutasi',
      chips: ['Peta Silsilah', 'Tautan & Pindah Silang', 'Mutasi Kromosom'],
    },
    learningObjectives: [
      'Menganalisis persilangan monohibrid, dihibrid, dan penyimpangan semu Hukum Mendel.',
      'Menjelaskan peristiwa tautan gen, pindah silang (crossing over), dan gagal berpisah (nondisjunction).',
      'Membaca peta silsilah (pedigree) kelainan genetik manusia seperti hemofilia, buta warna, dan albino.',
      'Membedakan penyebab serta dampak mutasi gen dan mutasi kromosom.',
    ],
    summary:
      'Pada bagian pengayaan akhir SMA ini, kita memperdalam penerapan genetika langsung pada manusia: mulai dari membaca pohon silsilah keluarga (pedigree) untuk melacak hemofilia, buta warna, dan albino hingga memahami mutasi!',
    sections: [
      {
        heading: '1. Pola Hereditas, Tautan Gen & Gagal Berpisah',
        body:
          'Persilangan Mendel mencakup monohibrid (3:1), dihibrid (9:3:3:1), dan penyimpangan semu (epistasis-hipostasis, polimeri, kriptomeri). Bila dua gen terletak berdekatan pada kromosom yang sama, keduanya cenderung diwariskan bersama (tautan gen / linkage). Sebaliknya, pindah silang (crossing over) memunculkan kombinasi rekombinan baru, sedangkan gagal berpisah (nondisjunction) saat meiosis mengubah jumlah kromosom gamet (misal Sindrom Down trisomi 21).',
        highlights: ['Linkage (Tautan Gen)', 'Pindah Silang → Rekombinan', 'Gagal Berpisah → Aneuploidi'],
        imageCaption: 'Interaksi antarkromosom selama meiosis memengaruhi peluang kombinasi sifat anak',
      },
      {
        heading: '2. Hereditas pada Manusia & Peta Silsilah (Pedigree)',
        body:
          'Karena penelitian persilangan tidak boleh dilakukan pada manusia, ilmuwan memakai peta silsilah (pedigree) dengan simbol kotak (laki-laki) dan lingkaran (perempuan):\n• Terpaut autosom resesif: albino (aa), thalassemia.\n• Terpaut kromosom X resesif: hemofilia (Xʰ — darah sukar membeku) dan buta warna (Xᵇ — kesulitan membedakan warna merah/hijau).\n• Golongan darah ABO: diatur alel ganda Iᴬ, Iᴮ, dan i.',
        highlights: ['Pedigree: Kotak Pria · Lingkaran Wanita', 'Albino: Autosom Resesif (aa)', 'Hemofilia & Buta Warna: Terpaut X'],
        imageCaption: 'Peta silsilah membantu dokter memprediksi peluang penyakit turunan dalam sebuah keluarga',
      },
      {
        heading: '3. Mutasi Gen & Mutasi Kromosom',
        body:
          'Mutasi dapat terjadi akibat mutagen fisika (sinar UV, radiasi X), kimia (benzopiren), atau biologi (virus tertentu):\n• Mutasi gen: perubahan basa DNA (transisi, transversi, insersi, delesi) seperti pada anemia sel sabit.\n• Mutasi kromosom: perubahan struktur (delesi, duplikasi, inversi, translokasi) maupun jumlah (euploidi & aneuploidi).',
        highlights: ['Mutagen Fisika, Kimia & Biologi', 'Mutasi Gen: Substitusi & Frameshift', 'Mutasi Kromosom: Struktur & Jumlah'],
        imageCaption: 'Mutasi memicu variasi baru sekaligus risiko kelainan genetik bila mengenai sel gamet',
      },
    ],
    artCards: [
      { badge: 'Meiosis', title: 'Tautan, Pindah Silang & Gagal Berpisah', detail: 'Menjelaskan penyimpangan rasio akibat posisi gen pada kromosom.' },
      { badge: 'Pedigree', title: 'Kelainan Genetik Manusia', detail: 'Melacak hemofilia, buta warna, dan albino lewat pohon keluarga.' },
      { badge: 'Mutasi', title: 'Mutasi Gen & Kromosom', detail: 'Jenis perubahan materi genetik beserta mutagen pemicunya.' },
    ],
    keyConcepts: [
      { term: 'Pedigree', definition: 'Diagram silsilah keluarga untuk menelusuri pewarisan sifat genetik lintas generasi.' },
      { term: 'Nondisjunction', definition: 'Kegagalan kromosom homolog atau kromatid berpisah saat meiosis.' },
      { term: 'Carrier', definition: 'Individu normal secara fenotipe namun membawa satu alel resesif kelainan.' },
    ],
    workedExample:
      'Ibu normal carrier buta warna (XᴮXᵇ) × Ayah normal (XᴮY) menghasilkan: XᴮXᴮ, XᴮXᵇ, XᴮY, XᵇY. Sebanyak 25% total anak (atau 50% anak laki-laki) berpeluang mengalami buta warna.',
    reflectionQuestions: [
      'Mengapa penderita hemofilia jauh lebih banyak ditemukan pada laki-laki daripada perempuan?',
      'Mengapa pernikahan sedarah meningkatkan risiko munculnya penyakit resesif seperti albino?',
    ],
    practiceTask:
      'Gambar satu peta silsilah 3 generasi untuk pewarisan golongan darah ABO atau sifat lesung pipi di keluarga contoh, lengkap dengan genotipe tiap individu.',
  },
];
