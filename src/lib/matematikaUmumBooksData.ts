import { buildCuratedBooks } from './curatedBookBuilder';

export const MATEMATIKA_UMUM_BOOKS = buildCuratedBooks([
  // === KELAS X GANJIL (2 buku) ===
  {
    id: 'matum_x_ganjil_bab1',
    subjectName: 'Matematika Umum',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Eksponen dan Logaritma',
    theme: 'Pertumbuhan, Peluruhan, dan Invers Perpangkatan',
    subtitle: 'Sifat bilangan berpangkat, bentuk akar, fungsi eksponen, dan logaritma',
    palette: 'indigo',
    motif: 'math_algebra',
    eyebrow: 'MATEMATIKA X · GANJIL',
    chips: ['Sifat Eksponen', 'Bentuk Akar', 'Logaritma'],
    minutes: 55,
    objectives: [
      'Menyederhanakan ekspresi bilangan berpangkat dan bentuk akar menggunakan sifat-sifat eksponen.',
      'Memodelkan fenomena pertumbuhan dan peluruhan eksponensial dalam kehidupan nyata.',
      'Mengubah bentuk eksponen ke logaritma dan menerapkan sifat dasar logaritma.',
    ],
    summary:
      'Bab ini membahas bilangan berpangkat (eksponen), bentuk akar, fungsi eksponen, dan kebalikannya (logaritma) yang sering dipakai untuk memodelkan pertumbuhan penduduk, bunga majemuk, pembelahan sel, hingga peluruhan zat radioaktif.',
    sections: [
      {
        heading: '1. Eksponen (Bilangan Berpangkat)',
        body: 'Jika a adalah bilangan real dan n adalah bilangan bulat positif, maka aⁿ merupakan perkalian berulang bilangan a sebanyak n faktor (aⁿ = a × a × ... × a). Bilangan a disebut bilangan pokok (basis) dan n disebut pangkat (eksponen). Dengan a, b ≠ 0 berlaku sifat: aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ / aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐ·ⁿ, (a · b)ⁿ = aⁿ · bⁿ, (a/b)ⁿ = aⁿ/bⁿ, a⁰ = 1, dan a⁻ⁿ = 1/aⁿ.',
        highlights: [
          'Perkalian basis sama → pangkat dijumlahkan: aᵐ · aⁿ = aᵐ⁺ⁿ.',
          'Pembagian basis sama → pangkat dikurangkan: aᵐ / aⁿ = aᵐ⁻ⁿ.',
          'Pangkat nol dan negatif: a⁰ = 1 dan a⁻ⁿ = 1/aⁿ.',
        ],
        caption: 'Infografik aturan dasar eksponen untuk menyederhanakan operasi aljabar.',
      },
      {
        heading: '2. Bentuk Akar dan Fungsi Eksponen',
        body: 'Bentuk akar menyatakan bilangan berpangkat pecahan, yakni aᵐ/ⁿ = ⁿ√(aᵐ). Penyebut pecahan yang memuat tanda akar dapat disederhanakan dengan merasionalkan penyebut memakai perkalian akar sekawan. Sementara itu, fungsi eksponen dinyatakan dalam f(x) = k · aˣ dengan a > 0 dan a ≠ 1. Jika a > 1, grafiknya menunjukkan pertumbuhan eksponensial (pembelahan sel, bunga majemuk). Jika 0 < a < 1, grafiknya menunjukkan peluruhan eksponensial (peluruhan radioaktif, penyusutan nilai barang).',
        highlights: [
          'Konversi pangkat pecahan: aᵐ/ⁿ = ⁿ√(aᵐ).',
          'a > 1 → pertumbuhan eksponensial yang menanjak cepat.',
          '0 < a < 1 → peluruhan eksponensial yang melandai mendekati nol.',
        ],
        caption: 'Perbandingan kurva pertumbuhan (a > 1) dan peluruhan (0 < a < 1).',
      },
      {
        heading: '3. Logaritma dan Sifat-Sifatnya',
        body: 'Logaritma adalah operasi kebalikan (invers) dari perpangkatan. Untuk a > 0, a ≠ 1, dan b > 0 berlaku: ᵃlog b = c ⇔ aᶜ = b. Sifat dasar logaritma memudahkan perhitungan bilangan sangat besar seperti skala Richter gempa atau pH larutan: ᵃlog(x · y) = ᵃlog x + ᵃlog y; ᵃlog(x/y) = ᵃlog x − ᵃlog y; ᵃlog xⁿ = n · ᵃlog x; ᵃlog b = (ᶜlog b)/(ᶜlog a); dan ᵃlog b · ᵇlog c = ᵃlog c.',
        highlights: [
          'Definisi kunci: ᵃlog b = c ⇔ aᶜ = b.',
          'Kali jadi tambah, bagi jadi kurang dalam logaritma.',
          'Perubahan basis: ᵃlog b = (ᶜlog b)/(ᶜlog a).',
        ],
        caption: 'Jembatan invers antara perpangkatan (eksponen) dan logaritma.',
      },
    ],
    concepts: [
      ['Basis & Eksponen', 'Bilangan pokok (a) dan banyak perkalian berulang (n) pada bentuk aⁿ.'],
      ['Bentuk Akar', 'Penulisan lain pangkat pecahan aᵐ/ⁿ = ⁿ√(aᵐ).'],
      ['Pertumbuhan Eksponensial', 'Kenaikan berlipat ganda pada f(x) = k · aˣ saat a > 1.'],
      ['Logaritma', 'Operasi invers eksponen yang mencari pangkat: ᵃlog b = c ⇔ aᶜ = b.'],
    ],
    workedExample:
      'Sederhanakan: ²log 24 + ²log 2 − ²log 6.\nPenyelesaian:\n= ²log((24 × 2) / 6)\n= ²log(48 / 6)\n= ²log 8\nKarena 2³ = 8, maka ²log 8 = 3.\nContoh eksponen: (2³ · 2⁴) / 2⁵ = 2⁷⁻⁵ = 2² = 4.',
    reflections: [
      'Mengapa pada definisi logaritma disyaratkan basis a > 0 dan a ≠ 1?',
      'Sebutkan satu contoh nyata di Way Kanan yang mengikuti pola pertumbuhan atau peluruhan eksponensial!',
    ],
    practiceTask:
      'Sebuah koloni bakteri berjumlah 100 sel membelah dua kali lipat setiap jam. Susun rumus fungsi f(t), hitung jumlah bakteri setelah 6 jam, dan tentukan jam ke berapa jumlahnya mencapai 3.200 sel menggunakan logaritma.',
  },
  {
    id: 'matum_x_ganjil_bab2',
    subjectName: 'Matematika Umum',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Barisan dan Deret',
    theme: 'Pola Aritmetika, Geometri, dan Deret Tak Hingga',
    subtitle: 'Menghitung suku ke-n dan jumlah n suku pertama dengan cepat',
    palette: 'blue',
    motif: 'math_algebra',
    eyebrow: 'MATEMATIKA X · GANJIL',
    chips: ['Aritmetika', 'Geometri', 'Tak Hingga'],
    minutes: 50,
    objectives: [
      'Membedakan barisan aritmetika (beda tetap) dan geometri (rasio tetap).',
      'Menghitung suku ke-n dan jumlah n suku pertama pada deret aritmetika dan geometri.',
      'Menentukan jumlah deret geometri tak hingga yang konvergen.',
    ],
    summary:
      'Bab ini mempelajari pola susunan bilangan yang teratur beserta cara menghitung jumlah seluruh sukunya secara efisien, mulai dari pola selisih tetap (aritmetika), rasio tetap (geometri), hingga deret geometri tak hingga.',
    sections: [
      {
        heading: '1. Barisan dan Deret Aritmetika',
        body: 'Barisan aritmetika adalah susunan bilangan dengan selisih (beda, b) antarsuku berurutan selalu tetap: b = Uₙ − Uₙ₋₁. Suku ke-n dirumuskan Uₙ = a + (n − 1)b dengan a = U₁ sebagai suku pertama. Deret aritmetika adalah penjumlahan suku-sukunya: Sₙ = (n/2)(a + Uₙ) atau Sₙ = (n/2)(2a + (n − 1)b).',
        highlights: [
          'Beda tetap: b = Uₙ − Uₙ₋₁.',
          'Rumus suku ke-n: Uₙ = a + (n − 1)b.',
          'Jumlah n suku: Sₙ = (n/2)(a + Uₙ).',
        ],
        caption: 'Ilustrasi tangga bilangan aritmetika dengan loncatan beda b yang konstan.',
      },
      {
        heading: '2. Barisan dan Deret Geometri',
        body: 'Barisan geometri memiliki perbandingan (rasio, r) antarsuku berurutan yang selalu tetap: r = Uₙ / Uₙ₋₁. Suku ke-n dirumuskan Uₙ = a · rⁿ⁻¹. Untuk jumlah n suku pertama deret geometri berlaku Sₙ = a(rⁿ − 1)/(r − 1) jika r > 1, atau Sₙ = a(1 − rⁿ)/(1 − r) jika r < 1.',
        highlights: [
          'Rasio tetap: r = Uₙ / Uₙ₋₁.',
          'Rumus suku ke-n: Uₙ = a · rⁿ⁻¹.',
          'Pilih rumus Sₙ sesuai nilai r > 1 atau r < 1 agar penyebut positif.',
        ],
        caption: 'Lonjakan berlipat ganda pada barisan geometri dengan rasio r.',
      },
      {
        heading: '3. Deret Geometri Tak Hingga',
        body: 'Penjumlahan suku-suku geometri hingga tak terhingga banyaknya tetap dapat memiliki nilai jumlah tertentu (konvergen) asalkan memenuhi syarat −1 < r < 1. Rumusnya sangat ringkas: S∞ = a / (1 − r). Contoh populernya adalah menghitung total panjang lintasan bola yang memantul hingga berhenti.',
        highlights: [
          'Syarat konvergen: −1 < r < 1 (|r| < 1).',
          'Rumus: S∞ = a / (1 − r).',
          'Jika |r| ≥ 1, deret bersifat divergen (tak terhingga).',
        ],
        caption: 'Pantulan bola membentuk deret geometri tak hingga yang menuju titik henti.',
      },
    ],
    concepts: [
      ['Beda (b)', 'Selisih tetap antara dua suku berurutan pada barisan aritmetika.'],
      ['Rasio (r)', 'Perbandingan tetap antara dua suku berurutan pada barisan geometri.'],
      ['Deret Konvergen', 'Deret tak hingga yang jumlahnya menuju nilai tertentu karena −1 < r < 1.'],
      ['Suku Pertama (a)', 'Nilai awal U₁ yang menjadi pangkal perhitungan barisan dan deret.'],
    ],
    workedExample:
      'Tabungan awal Riko Rp50.000. Setiap minggu ia menambah Rp10.000 lebih besar dari minggu sebelumnya (50.000, 60.000, 70.000, ...). Berapa total tabungan setelah 10 minggu?\nDiketahui: a = 50.000, b = 10.000, n = 10.\nS₁₀ = (10/2)(2(50.000) + (10 − 1)(10.000)) = 5(100.000 + 90.000) = Rp950.000.\nUntuk deret geometri 8 + 4 + 2 + 1 + ... → S∞ = 8 / (1 − 1/2) = 16.',
    reflections: [
      'Kapan kamu harus memilih model aritmetika dibanding model geometri saat membaca soal cerita?',
      'Mengapa bola karet yang dijatuhkan dari ketinggian 2 meter akhirnya berhenti meskipun secara teori memantul tak hingga kali?',
    ],
    practiceTask:
      'Rancang simulasi tabungan 12 minggu dengan dua skenario (aritmetika vs geometri sederhana), sajikan dalam tabel perbandingan, dan tulis kesimpulan selisih hasilnya.',
  },

  // === KELAS X GENAP (4 buku) ===
  {
    id: 'matum_x_genap_bab4',
    subjectName: 'Matematika Umum',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Sistem Persamaan dan Pertidaksamaan Linear',
    theme: 'Pemodelan Masalah Kontekstual dengan SPLTV & SPtLDV',
    subtitle: 'Metode eliminasi, substitusi, dan daerah himpunan penyelesaian',
    palette: 'cyan',
    motif: 'math_algebra',
    eyebrow: 'MATEMATIKA X · GENAP',
    chips: ['SPLTV', 'SPtLDV', 'Uji Titik'],
    minutes: 50,
    objectives: [
      'Memodelkan persoalan sehari-hari ke dalam bentuk SPLTV dan SPtLDV.',
      'Menyelesaikan SPLTV menggunakan metode eliminasi, substitusi, atau gabungan.',
      'Menentukan daerah himpunan penyelesaian (DHP) dari SPtLDV pada bidang koordinat.',
    ],
    summary:
      'Bab ini melatih keterampilan menerjemahkan situasi nyata seperti belanja paket barang atau batas kapasitas produksi ke dalam Sistem Persamaan Linear Tiga Variabel (SPLTV) serta Sistem Pertidaksamaan Linear Dua Variabel (SPtLDV).',
    sections: [
      {
        heading: '1. Pemodelan Matematika Kontekstual',
        body: 'Langkah pertama menyelesaikan masalah linear adalah mendefinisikan variabel (misal x, y, z) secara jelas beserta satuannya. Selanjutnya ubah setiap kalimat syarat atau informasi harga/jumlah menjadi persamaan (=) atau pertidaksamaan (≤, ≥, <, >) yang akurat.',
        highlights: [
          'Tentukan variabel x, y, z dengan jelas dan konsisten.',
          'Kata "paling banyak" berarti ≤, "minimal/paling sedikit" berarti ≥.',
          'Periksa kembali apakah satuan di ruas kiri dan kanan sama.',
        ],
        caption: 'Tahapan menerjemahkan cerita harian menjadi sistem persamaan atau pertidaksamaan.',
      },
      {
        heading: '2. Menyelesaikan SPLTV',
        body: 'Sistem Persamaan Linear Tiga Variabel memuat tiga variabel berpangkat satu. Penyelesaiannya dilakukan secara bertahap dengan metode eliminasi (menghilangkan satu variabel dari dua pasang persamaan sehingga menjadi SPLDV), metode substitusi (mengganti variabel dari persamaan yang paling sederhana), atau gabungan keduanya.',
        highlights: [
          'Eliminasi satu variabel dua kali agar tersisa SPLDV.',
          'Selesaikan SPLDV untuk memperoleh dua nilai variabel.',
          'Substitusikan kembali untuk menemukan variabel ketiga lalu cek kebenarannya.',
        ],
        caption: 'Alur mereduksi SPLTV menjadi SPLDV hingga ditemukan himpunan penyelesaian (x, y, z).',
      },
      {
        heading: '3. Daerah Penyelesaian SPtLDV',
        body: 'Pada SPtLDV, setiap pertidaksamaan digambar sebagai garis batas pada bidang Kartesius (garis utuh untuk ≤/≥, garis putus-putus untuk </>). Lakukan uji titik (paling mudah titik (0, 0) bila tidak dilalui garis) untuk menentukan sisi yang memenuhi pertidaksamaan. Irisan semua wilayah yang memenuhi adalah Daerah Himpunan Penyelesaian (DHP).',
        highlights: [
          'Garis utuh untuk ≤ dan ≥; garis putus-putus untuk < dan >.',
          'Gunakan titik uji (0, 0) untuk menentukan arah arsiran.',
          'DHP merupakan irisan semua syarat pertidaksamaan.',
        ],
        caption: 'Visualisasi grafik arsiran daerah himpunan penyelesaian SPtLDV.',
      },
    ],
    concepts: [
      ['SPLTV', 'Sistem yang terdiri atas tiga persamaan linear dengan tiga variabel.'],
      ['Eliminasi', 'Metode menghilangkan salah satu variabel dengan menjumlah/mengurang persamaan.'],
      ['Substitusi', 'Metode mengganti satu variabel dengan bentuk ekuivalen dari persamaan lain.'],
      ['DHP', 'Daerah Himpunan Penyelesaian berupa irisan grafik pertidaksamaan pada bidang Kartesius.'],
    ],
    workedExample:
      'Selesaikan SPLTV:\n(1) x + y + z = 6\n(2) 2x − y + z = 3\n(3) x + 2y − z = 2\nJumlahkan (1) dan (3): 2x + 3y = 8.\nJumlahkan (2) dan (3): 3x + y = 5 → y = 5 − 3x.\nSubstitusi ke 2x + 3(5 − 3x) = 8 → 2x + 15 − 9x = 8 → −7x = −7 → x = 1.\nMaka y = 5 − 3(1) = 2, dan z = 6 − 1 − 2 = 3. HP = {(1, 2, 3)}.',
    reflections: [
      'Dalam kehidupan sehari-hari, situasi apa yang paling cocok dimodelkan sebagai SPtLDV?',
      'Mengapa kita selalu dianjurkan memeriksa hasil (x, y, z) ke ketiga persamaan semula?',
    ],
    practiceTask:
      'Amati daftar harga paket makanan/alat tulis di kantin atau koperasi sekolah. Susun satu soal SPLTV berbasis 3 jenis barang, lalu selesaikan lengkap dengan langkah eliminasi-substitusi.',
  },
  {
    id: 'matum_x_genap_bab5',
    subjectName: 'Matematika Umum',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 5,
    field: 'Bab 5',
    title: 'Persamaan dan Fungsi Kuadrat',
    theme: 'Karakteristik Parabola, Titik Puncak, dan Diskriminan',
    subtitle: 'Menggambar grafik f(x) = ax² + bx + c dan menganalisis pergeserannya',
    palette: 'purple',
    motif: 'math_geometry',
    eyebrow: 'MATEMATIKA X · GENAP',
    chips: ['Parabola', 'Titik Puncak', 'Diskriminan'],
    minutes: 50,
    objectives: [
      'Mengidentifikasi unsur-unsur grafik parabola dari f(x) = ax² + bx + c.',
      'Menentukan sumbu simetri, nilai ekstrem/titik puncak, dan pergeseran grafik.',
      'Menganalisis pengaruh diskriminan D = b² − 4ac terhadap titik potong sumbu-x.',
    ],
    summary:
      'Bab ini mengupas bentuk umum fungsi kuadrat f(x) = ax² + bx + c, teknik menggambar kurva parabola, mencari titik puncak dan sumbu simetri, serta menggunakan diskriminan untuk memprediksi posisi kurva terhadap sumbu-x.',
    sections: [
      {
        heading: '1. Bentuk Umum dan Arah Kurva Parabola',
        body: 'Fungsi kuadrat memiliki bentuk umum f(x) = ax² + bx + c dengan a ≠ 0. Nilai koefisien a menentukan arah bukaan parabola: jika a > 0 maka parabola terbuka ke atas (memiliki nilai minimum), sedangkan jika a < 0 parabola terbuka ke bawah (memiliki nilai maksimum). Konstanta c menunjukkan titik potong kurva pada sumbu-y di (0, c).',
        highlights: [
          'a > 0 → terbuka ke atas (lembah/titik minimum).',
          'a < 0 → terbuka ke bawah (gunung/titik maksimum).',
          'c menentukan titik potong dengan sumbu-y di (0, c).',
        ],
        caption: 'Perubahan koefisien a dan c menggeser serta membalik arah parabola.',
      },
      {
        heading: '2. Sumbu Simetri dan Titik Puncak',
        body: 'Parabola selalu simetris terhadap satu garis vertikal yang disebut sumbu simetri: xₚ = −b / (2a). Nilai maksimum atau minimum tercapai tepat di titik puncak P(xₚ, yₚ) dengan yₚ = −D / (4a) atau cukup menyubstitusikan xₚ ke f(x). Pengetahuan ini sangat berguna untuk menghitung tinggi maksimum lintasan bola atau keuntungan maksimum usaha.',
        highlights: [
          'Sumbu simetri: xₚ = −b / (2a).',
          'Nilai optimum: yₚ = f(xₚ) = −D / (4a).',
          'Titik puncak menjadi pusat simetri dan nilai ekstrem.',
        ],
        caption: 'Anatomi grafik parabola: titik puncak, sumbu simetri, dan titik potong sumbu.',
      },
      {
        heading: '3. Diskriminan dan Titik Potong Sumbu-x',
        body: 'Nilai diskriminan D = b² − 4ac bertindak sebagai "pendeteksi" banyak titik potong parabola dengan sumbu-x. Bila D > 0, grafik memotong sumbu-x di dua titik berbeda. Bila D = 0, grafik hanya menyinggung sumbu-x di satu titik. Bila D < 0, grafik melayang tanpa memotong sumbu-x sama sekali (definit positif bila a > 0, definit negatif bila a < 0).',
        highlights: [
          'D > 0 → memotong sumbu-x di 2 titik berbeda.',
          'D = 0 → menyinggung sumbu-x di 1 titik.',
          'D < 0 → tidak memotong maupun menyinggung sumbu-x.',
        ],
        caption: 'Tiga kemungkinan posisi parabola terhadap sumbu-x berdasarkan nilai D.',
      },
    ],
    concepts: [
      ['Parabola', 'Kurva simetris berbentuk huruf U (atau U terbalik) grafik fungsi kuadrat.'],
      ['Sumbu Simetri', 'Garis vertikal x = −b/(2a) yang membagi parabola menjadi dua bagian sama besar.'],
      ['Titik Puncak', 'Titik ekstrem maksimum atau minimum parabola pada koordinat (xₚ, yₚ).'],
      ['Diskriminan (D)', 'Nilai D = b² − 4ac penentu jumlah akar real dan titik potong sumbu-x.'],
    ],
    workedExample:
      'Analisis fungsi f(x) = x² − 4x + 3.\n1. a = 1 > 0 (terbuka ke atas).\n2. Titik potong sumbu-y: (0, 3).\n3. D = (−4)² − 4(1)(3) = 16 − 12 = 4 > 0 (memotong sumbu-x di 2 titik: x = 1 dan x = 3).\n4. Sumbu simetri: xₚ = 4/2 = 2, yₚ = 2² − 4(2) + 3 = −1 → Puncak (2, −1).',
    reflections: [
      'Bagaimana bentuk lintasan air mancur atau tendangan bola jika digambarkan dengan fungsi kuadrat?',
      'Apa perbedaan arti fisis nilai puncak saat a > 0 versus saat a < 0?',
    ],
    practiceTask:
      'Sketsakan grafik f(x) = −x² + 6x − 5 lengkap dengan arah bukaan, titik potong sumbu-x dan sumbu-y, sumbu simetri, serta koordinat titik puncaknya.',
  },
  {
    id: 'matum_x_genap_bab6',
    subjectName: 'Matematika Umum',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 6,
    field: 'Bab 6',
    title: 'Statistika',
    theme: 'Visualisasi Data, Ukuran Pemusatan, dan Penyebaran',
    subtitle: 'Histogram, scatter plot, box plot, mean/median/modus, serta kuartil',
    palette: 'teal',
    motif: 'math_stats',
    eyebrow: 'MATEMATIKA X · GENAP',
    chips: ['Histogram', 'Box Plot', 'Kuartil'],
    minutes: 50,
    objectives: [
      'Menyajikan dan membaca data dalam histogram, scatter plot, dan box plot.',
      'Menghitung ukuran pemusatan data (mean, median, modus).',
      'Menentukan ukuran penyebaran data (jangkauan, kuartil, dan jangkauan interkuartil).',
    ],
    summary:
      'Bab ini membekali siswa keterampilan membaca dan mengevaluasi laporan statistika melalui grafik modern seperti histogram, diagram pencar (scatter plot), dan diagram kotak garis (box plot), dilengkapi ukuran pemusatan serta penyebaran data.',
    sections: [
      {
        heading: '1. Penyajian Data Visual',
        body: 'Data kuantitatif berkelompok sangat tepat disajikan dengan histogram (batang saling berdempetan sesuai interval kelas). Untuk melihat pola hubungan dua variabel gunakan diagram pencar (scatter plot). Sementara itu, diagram kotak garis (box plot) merangkum lima ukuran penting sekaligus: nilai minimum, kuartil bawah (Q₁), median (Q₂), kuartil atas (Q₃), dan nilai maksimum.',
        highlights: [
          'Histogram menyajikan distribusi frekuensi data berkelompok.',
          'Scatter plot menampilkan hubungan/tren dua variabel.',
          'Box plot menampilkan sebaran lima serangkai data dengan jelas.',
        ],
        caption: 'Ragam grafik statistika modern untuk memahami cerita di balik angka.',
      },
      {
        heading: '2. Ukuran Pemusatan Data',
        body: 'Mean (rata-rata, x̄) adalah jumlah seluruh nilai dibagi banyak data. Median (Q₂) adalah nilai tengah setelah data diurutkan dan tahan terhadap nilai ekstrem (pencilan). Modus adalah nilai atau kelas yang paling sering muncul. Evaluasi yang baik selalu memilih ukuran pemusatan sesuai konteks data—misal median lebih adil daripada mean bila ada satu nilai ekstrem sangat tinggi.',
        highlights: [
          'Mean peka terhadap nilai ekstrem (outlier).',
          'Median stabil sebagai representasi nilai tengah data terurut.',
          'Modus menunjukkan kategori atau nilai terpopuler.',
        ],
        caption: 'Perbandingan kapan menggunakan mean, median, atau modus secara tepat.',
      },
      {
        heading: '3. Ukuran Penyebaran Data',
        body: 'Dua kelas bisa memiliki rata-rata sama tetapi sebaran nilai sangat berbeda. Jangkauan (range) = Xₘₐₖₛ − Xₘᵢₙ. Kuartil membagi data terurut menjadi empat bagian sama besar (Q₁, Q₂, Q₃). Jangkauan interkuartil (IQR = Q₃ − Q₁) mengukur lebar sebaran 50% data bagian tengah sehingga bebas gangguan pencilan ekstrem.',
        highlights: [
          'Jangkauan = Nilai Maksimum − Nilai Minimum.',
          'Kuartil Q₁ (25%), Q₂ (50%), Q₃ (75%) membagi data terurut.',
          'Jangkauan Interkuartil (IQR) = Q₃ − Q₁.',
        ],
        caption: 'Mengukur seberapa rapat atau menyebar sekumpulan data di sekitar tengahnya.',
      },
    ],
    concepts: [
      ['Histogram', 'Grafik batang berdempetan untuk menampilkan distribusi data berkelompok.'],
      ['Box Plot', 'Diagram kotak garis yang menunjukkan min, Q₁, median, Q₃, dan maks.'],
      ['Median (Q₂)', 'Nilai tengah sekumpulan data setelah diurutkan dari kecil ke besar.'],
      ['IQR (Q₃ − Q₁)', 'Jangkauan interkuartil yang mencerminkan sebaran 50% data tengah.'],
    ],
    workedExample:
      'Data nilai kuis 7 siswa (terurut): 60, 65, 70, 75, 80, 85, 95.\nMean = (60+65+70+75+80+85+95)/7 = 530/7 ≈ 75,7.\nMedian (Q₂) = 75 (data ke-4).\nQ₁ = 65, Q₃ = 85.\nJangkauan = 95 − 60 = 35; Jangkauan Interkuartil (IQR) = 85 − 65 = 20.',
    reflections: [
      'Mengapa laporan gaji rata-rata sering kurang akurat dibanding gaji median?',
      'Bagaimana cara mendeteksi apakah sebuah grafik berita sengaja memanipulasi persepsi pembaca?',
    ],
    practiceTask:
      'Kumpulkan data tinggi badan atau waktu perjalanan ke sekolah dari 15 teman sekelas. Buat tabel frekuensi, hitung mean, median, modus, Q₁, Q₃, serta gambar box plot sederhana.',
  },
  {
    id: 'matum_x_genap_bab7',
    subjectName: 'Matematika Umum',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 7,
    field: 'Bab 7',
    title: 'Peluang',
    theme: 'Ruang Sampel, Distribusi Peluang, dan Kejadian Majemuk',
    subtitle: 'Frekuensi harapan serta aturan penjumlahan dan perkalian peluang',
    palette: 'amber',
    motif: 'math_stats',
    eyebrow: 'MATEMATIKA X · GENAP',
    chips: ['Ruang Sampel', 'Saling Lepas', 'Saling Bebas'],
    minutes: 45,
    objectives: [
      'Menentukan ruang sampel, titik sampel, dan distribusi peluang suatu percobaan.',
      'Menghitung frekuensi harapan dari kejadian berulang.',
      'Menerapkan aturan penjumlahan pada kejadian saling lepas/tidak saling lepas dan aturan perkalian kejadian saling bebas.',
    ],
    summary:
      'Bab ini mengenalkan dasar teori peluang untuk mengukur ketidakpastian secara logis—mulai dari ruang sampel, distribusi peluang, frekuensi harapan, hingga kejadian saling lepas, tidak saling lepas, dan saling bebas.',
    sections: [
      {
        heading: '1. Ruang Sampel dan Distribusi Peluang',
        body: 'Ruang sampel (S) adalah himpunan semua hasil yang mungkin terjadi dalam suatu percobaan, sedangkan setiap anggotanya disebut titik sampel. Peluang kejadian A dirumuskan P(A) = n(A)/n(S) dengan nilai selalu di antara 0 (mustahil) sampai 1 (pasti). Distribusi peluang merangkum pasangan setiap hasil beserta peluangnya dengan total jumlah seluruh peluang tepat sama dengan 1.',
        highlights: [
          '0 ≤ P(A) ≤ 1 untuk setiap kejadian A.',
          'Jumlah semua peluang dalam distribusi peluang selalu = 1.',
          'Frekuensi harapan: Fₕ = P(A) × N (banyak percobaan).',
        ],
        caption: 'Peta ruang sampel dan distribusi peluang pada pelemparan dua dadu.',
      },
      {
        heading: '2. Kejadian Saling Lepas & Tidak Saling Lepas',
        body: 'Dua kejadian A dan B disebut saling lepas bila keduanya tidak mungkin terjadi bersamaan (A ∩ B = ∅), sehingga aturan penjumlahannya: P(A ∪ B) = P(A) + P(B). Bila keduanya masih mungkin terjadi bersamaan (ada irisan), maka berlaku aturan penjumlahan umum: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) agar irisan tidak dihitung dua kali.',
        highlights: [
          'Kata kunci "ATAU" merujuk pada gabungan (∪).',
          'Saling lepas: P(A ∪ B) = P(A) + P(B).',
          'Tidak saling lepas: kurangi irisan P(A ∩ B).',
        ],
        caption: 'Diagram Venn perbandingan kejadian saling lepas dan tidak saling lepas.',
      },
      {
        heading: '3. Kejadian Saling Bebas',
        body: 'Dua kejadian A dan B disebut saling bebas apabila terjadinya kejadian A tidak memengaruhi peluang terjadinya kejadian B (misal melempar sebuah dadu dan sebuah koin bersamaan). Peluang keduanya terjadi bersama-sama (irisan, kata kunci "DAN") dihitung dengan perkalian: P(A ∩ B) = P(A) × P(B).',
        highlights: [
          'Kata kunci "DAN" merujuk pada irisan (∩).',
          'Saling bebas: P(A ∩ B) = P(A) × P(B).',
          'Contoh klasik: lempar koin & dadu, atau ambil bola dengan pengembalian.',
        ],
        caption: 'Pohon peluang menunjukkan perkalian cabang untuk kejadian saling bebas.',
      },
    ],
    concepts: [
      ['Ruang Sampel (S)', 'Himpunan seluruh kemungkinan hasil suatu percobaan acak.'],
      ['Frekuensi Harapan', 'Perkiraan berapa kali suatu kejadian muncul dalam N kali percobaan.'],
      ['Saling Lepas', 'Dua kejadian yang tidak memiliki titik sampel persekutuan (A ∩ B = ∅).'],
      ['Saling Bebas', 'Dua kejadian yang kemunculannya tidak saling memengaruhi satu sama lain.'],
    ],
    workedExample:
      'Satu dadu dan satu koin dilempar bersamaan. Berapa peluang muncul mata dadu genap DAN gambar?\nP(genap) = 3/6 = 1/2.\nP(gambar) = 1/2.\nKarena saling bebas: P(genap ∩ gambar) = 1/2 × 1/2 = 1/4.\nJika percobaan dilakukan 80 kali, frekuensi harapannya Fₕ = 1/4 × 80 = 20 kali.',
    reflections: [
      'Apakah mengundi dua siswa secara berurutan tanpa pengembalian termasuk saling bebas? Jelaskan.',
      'Bagaimana peluang membantu kita mengambil keputusan bijak terkait cuaca atau asuransi?',
    ],
    practiceTask:
      'Lakukan percobaan melempar satu dadu sebanyak 60 kali. Catat frekuensi tiap mata dadu, bandingkan hasilnya dengan frekuensi harapan teoretis (10 kali per sisi), lalu tulis refleksi singkat.',
  },

  // === KELAS XI GANJIL (2 buku) ===
  {
    id: 'matum_xi_ganjil_bab1',
    subjectName: 'Matematika Umum',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Komposisi Fungsi dan Fungsi Invers',
    theme: 'Rangkaian Mesin Fungsi dan Kebalikannya',
    subtitle: 'Notasi (f ∘ g)(x), sifat tidak komutatif, dan langkah mencari f⁻¹(x)',
    palette: 'indigo',
    motif: 'math_algebra',
    eyebrow: 'MATEMATIKA XI · GANJIL',
    chips: ['Komposisi', 'Bijektif', 'Fungsi Invers'],
    minutes: 50,
    objectives: [
      'Memahami domain, kodomain, dan range pada sebuah fungsi.',
      'Menentukan nilai dan rumus komposisi dua fungsi (f ∘ g)(x).',
      'Menentukan syarat dan rumus fungsi invers f⁻¹(x).',
    ],
    summary:
      'Bayangkan fungsi seperti mesin penggiling kopi: biji kopi adalah domain, mesinnya adalah fungsi, dan bubuk kopi yang keluar adalah range. Bab ini mempelajari bagaimana menggabungkan dua mesin fungsi secara berurutan (komposisi) dan cara membalik prosesnya (invers).',
    sections: [
      {
        heading: '1. Konsep Dasar Fungsi',
        body: 'Fungsi adalah aturan yang memasangkan setiap anggota himpunan daerah asal (domain) dengan tepat satu anggota himpunan daerah kawan (kodomain). Himpunan seluruh hasil pemetaan disebut daerah hasil (range). Analogi sederhana: biji kopi yang masuk adalah domain, mesin penggiling kopi adalah fungsi, dan bubuk kopi yang keluar adalah range.',
        highlights: [
          'Domain: daerah asal (input).',
          'Kodomain: daerah kawan (calon output).',
          'Range: daerah hasil nyata (output).',
        ],
        caption: 'Analogi mesin penggiling kopi untuk memetakan domain ke range.',
      },
      {
        heading: '2. Komposisi Fungsi',
        body: 'Komposisi fungsi adalah penggabungan operasi dua fungsi secara berurutan sehingga menghasilkan fungsi baru. Notasinya (f ∘ g)(x) = f(g(x)) dibaca "f bundaran g dari x", artinya x diproses terlebih dahulu oleh g, lalu hasilnya dimasukkan ke f. Sifat penting: pada umumnya komposisi fungsi tidak bersifat komutatif, sehingga (f ∘ g)(x) ≠ (g ∘ f)(x).',
        highlights: [
          'Kerjakan dari fungsi paling dalam/kanan: g(x) dulu, baru f.',
          'Tidak komutatif: (f ∘ g)(x) umumnya berbeda dari (g ∘ f)(x).',
          'Bersifat asosiatif: (f ∘ g) ∘ h = f ∘ (g ∘ h).',
        ],
        caption: 'Diagram alur input x melewati mesin g kemudian diteruskan ke mesin f.',
      },
      {
        heading: '3. Fungsi Invers (Fungsi Kebalikan)',
        body: 'Jika fungsi f memetakan x ke y atau y = f(x), maka fungsi invers (f⁻¹) memetakan kembali y ke x atau x = f⁻¹(y). Syarat utama: fungsi f memiliki invers jika dan hanya jika f berkorespondensi satu-satu (bijektif). Langkah mencari f⁻¹(x): (1) ubah f(x) menjadi y, (2) nyatakan persamaan dalam bentuk x, (3) ganti x menjadi f⁻¹(x) dan ganti y menjadi x.',
        highlights: [
          'Syarat eksistensi invers: fungsi harus bijektif (satu-satu).',
          'Ubah y = f(x) → pisahkan x → tukar x menjadi f⁻¹(x) dan y menjadi x.',
          'Berlaku sifat (f ∘ f⁻¹)(x) = x.',
        ],
        caption: 'Alur pembalikan fungsi dari y ke x untuk memperoleh f⁻¹(x).',
      },
    ],
    concepts: [
      ['Komposisi (f ∘ g)', 'Penggabungan berurutan g terlebih dulu lalu f: f(g(x)).'],
      ['Tidak Komutatif', 'Menukar urutan fungsi umumnya mengubah hasil akhir.'],
      ['Bijektif', 'Fungsi korespondensi satu-satu dan pada (syarat punya invers).'],
      ['Fungsi Invers (f⁻¹)', 'Fungsi kebalikan yang mengembalikan output y ke input asal x.'],
    ],
    workedExample:
      'Contoh 1: Diketahui f(x) = 2x + 3 dan g(x) = x² − 1. Tentukan (f ∘ g)(2)!\n1. Hitung g(2) = 2² − 1 = 3.\n2. Masukkan ke f: f(3) = 2(3) + 3 = 9. Jadi (f ∘ g)(2) = 9.\n\nContoh 2: Tentukan invers dari f(x) = 3x − 6.\n1. y = 3x − 6 → y + 6 = 3x → x = (y + 6)/3.\n2. Jadi f⁻¹(x) = (x + 6)/3.',
    reflections: [
      'Berikan contoh dua aktivitas harian yang jika urutannya dibalik memberikan hasil berbeda (analogi tidak komutatif)!',
      'Mengapa fungsi kuadrat f(x) = x² pada seluruh bilangan real tidak langsung memiliki invers?',
    ],
    practiceTask:
      'Sebuah toko memberikan diskon 20% lalu potongan tambahan Rp15.000. Modelkan f(x) dan g(x), hitung harga akhir barang Rp200.000 untuk kedua urutan (f ∘ g) dan (g ∘ f), lalu tentukan urutan mana yang lebih menguntungkan pembeli.',
  },
  {
    id: 'matum_xi_ganjil_bab2',
    subjectName: 'Matematika Umum',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Lingkaran',
    theme: 'Sudut Pusat, Busur, Juring, dan Garis Singgung',
    subtitle: 'Hubungan sudut keliling, perbandingan juring, dan garis singgung persekutuan',
    palette: 'blue',
    motif: 'math_geometry',
    eyebrow: 'MATEMATIKA XI · GANJIL',
    chips: ['Sudut Pusat', 'Busur & Juring', 'Garis Singgung'],
    minutes: 55,
    objectives: [
      'Menerapkan sifat hubungan sudut pusat dan sudut keliling lingkaran.',
      'Menghitung panjang busur dan luas juring berdasarkan sudut pusat.',
      'Menghitung panjang garis singgung persekutuan luar dan dalam dua lingkaran.',
    ],
    summary:
      'Pada jenjang kelas XI, pembahasan lingkaran menekankan sifat-sifat sudut pusat dan sudut keliling, perbandingan panjang busur dan luas juring, serta rumus Pythagoras pada garis singgung persekutuan dua lingkaran.',
    sections: [
      {
        heading: '1. Sudut Pusat dan Sudut Keliling',
        body: 'Sudut pusat memiliki titik sudut tepat di pusat lingkaran, sedangkan sudut keliling memiliki titik sudut pada keliling lingkaran dengan kaki-kaki berupa tali busur. Hubungan utama: jika menghadap busur yang sama, Sudut Pusat = 2 × Sudut Keliling. Selain itu, semua sudut keliling yang menghadap busur yang sama pasti memiliki besar sudut yang sama.',
        highlights: [
          'Sudut Pusat = 2 × Sudut Keliling (busur sama).',
          'Sudut keliling menghadap diameter selalu siku-siku (90°).',
          'Semua sudut keliling pada busur sama bernilai sama besar.',
        ],
        caption: 'Hubungan geometris sudut pusat dan sudut keliling yang menghadap busur sama.',
      },
      {
        heading: '2. Panjang Busur dan Luas Juring',
        body: 'Perbandingan antara sudut pusat (α) dengan satu putaran penuh (360°) sebanding dengan perbandingan panjang busur terhadap keliling lingkaran (2πr), serta sebanding dengan luas juring terhadap luas lingkaran (πr²). Rumus proporsinya: α/360° = Panjang Busur/(2πr) = Luas Juring/(πr²).',
        highlights: [
          'Panjang Busur = (α/360°) × 2πr.',
          'Luas Juring = (α/360°) × πr².',
          'Sudut pusat menjadi faktor pembanding tunggal untuk keduanya.',
        ],
        caption: 'Proporsi sudut pusat α terhadap busur, keliling, juring, dan luas lingkaran.',
      },
      {
        heading: '3. Garis Singgung Lingkaran',
        body: 'Garis singgung memotong lingkaran tepat di satu titik dan selalu tegak lurus (90°) dengan jari-jari di titik singgungnya. Untuk dua lingkaran berjari-jari R dan r dengan jarak kedua titik pusat p: Garis Singgung Persekutuan Luar l = √(p² − (R − r)²), sedangkan Garis Singgung Persekutuan Dalam d = √(p² − (R + r)²).',
        highlights: [
          'Garis singgung selalu tegak lurus (90°) terhadap jari-jari.',
          'Persekutuan Luar: l = √(p² − (R − r)²).',
          'Persekutuan Dalam: d = √(p² − (R + r)²).',
        ],
        caption: 'Konstruksi segitiga siku-siku untuk garis singgung persekutuan luar dan dalam.',
      },
    ],
    concepts: [
      ['Sudut Keliling', 'Sudut yang titik sudutnya terletak pada keliling lingkaran.'],
      ['Busur', 'Garis lengkung pada keliling lingkaran di antara dua titik.'],
      ['Juring', 'Daerah yang dibatasi dua jari-jari dan satu busur lingkaran.'],
      ['Garis Singgung', 'Garis lurus yang menyentuh lingkaran di satu titik dan tegak lurus jari-jari.'],
    ],
    workedExample:
      'Dua lingkaran memiliki jari-jari R = 7 cm dan r = 2 cm. Jika jarak kedua titik pusatnya p = 13 cm, berapa panjang garis singgung persekutuan luarnya?\nPenyelesaian:\nl = √(13² − (7 − 2)²)\n  = √(169 − 25)\n  = √144\n  = 12 cm.',
    reflections: [
      'Di mana prinsip garis singgung persekutuan luar dimanfaatkan pada mesin atau sepeda?',
      'Mengapa perbandingan busur dan juring dapat langsung ditulis sebagai satu deret pecahan setara?',
    ],
    practiceTask:
      'Sebuah rantai menghubungkan dua gir sepeda berjari-jari 10 cm dan 4 cm dengan jarak antarporos 20 cm. Hitung panjang lintasan garis singgung luar pada satu sisi rantai tersebut!',
  },

  // === KELAS XI GENAP (1 buku) ===
  {
    id: 'matum_xi_genap_bab1',
    subjectName: 'Matematika Umum',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Statistika Regresi',
    theme: 'Diagram Pencar, Regresi Linear, dan Analisis Korelasi',
    subtitle: 'Memodelkan hubungan dua variabel kuantitatif dengan metode kuadrat terkecil',
    palette: 'teal',
    motif: 'math_stats',
    eyebrow: 'MATEMATIKA XI · GENAP',
    chips: ['Scatter Plot', 'Regresi Linear', 'Korelasi r'],
    minutes: 50,
    objectives: [
      'Memetakan data bivariat pada diagram pencar (scatter plot) dan membaca arah trennya.',
      'Menyusun persamaan garis regresi linear terbaik ŷ = a + bx.',
      'Menafsirkan koefisien korelasi Pearson (r) dan koefisien determinasi (r²).',
    ],
    summary:
      'Fokus utama Matematika Umum kelas XI semester genap adalah Statistika Regresi untuk mengidentifikasi, memodelkan, dan mengukur seberapa kuat hubungan linear antara dua variabel kuantitatif (data bivariat).',
    sections: [
      {
        heading: '1. Diagram Pencar (Scatter Plot)',
        body: 'Diagram pencar memetakan pasangan data dua variabel (variabel bebas/independen x dan variabel terikat/dependen y) pada bidang koordinat Kartesius. Dari sebaran titiknya, kita dapat mengamati tren hubungan: linear positif (x naik, y naik), linear negatif (x naik, y turun), hubungan lengkung (non-linear), atau tidak berkorelasi sama sekali.',
        highlights: [
          'Sumbu-x: variabel bebas (faktor pemicu/prediktor).',
          'Sumbu-y: variabel terikat (hasil yang diprediksi).',
          'Pola titik menunjukkan arah positif, negatif, atau acak.',
        ],
        caption: 'Contoh pola korelasi positif, negatif, dan tidak berkorelasi pada scatter plot.',
      },
      {
        heading: '2. Regresi Linear (Line of Best Fit)',
        body: 'Regresi linear menentukan persamaan garis lurus terbaik (line of best fit) dengan bentuk ŷ = a + bx menggunakan metode kuadrat terkecil (least square). Metode ini meminimalkan jumlah kuadrat selisih antara data aktual (y) dan nilai prediksi garis (ŷ), sehingga model dapat dipakai untuk meramalkan nilai y pada x tertentu.',
        highlights: [
          'Persamaan regresi: ŷ = a + bx.',
          'Gradien b menunjukkan besar perubahan y tiap kenaikan 1 satuan x.',
          'Hati-hati melakukan ekstrapolasi jauh di luar rentang data.',
        ],
        caption: 'Garis regresi memotong tengah awan titik dengan residu kuadrat terkecil.',
      },
      {
        heading: '3. Analisis Korelasi & Determinasi',
        body: 'Tingkat keeratan hubungan linear antarvariabel diukur dengan koefisien korelasi Pearson (r) yang bernilai dari −1 hingga +1. Makin dekat ke +1 atau −1 makin erat hubungannya; mendekati 0 berarti lemah. Sementara koefisien determinasi (r²) menyatakan persentase variasi variabel y yang dapat dijelaskan oleh variabel x (sisanya oleh faktor lain).',
        highlights: [
          'Rentang korelasi Pearson: −1 ≤ r ≤ 1.',
          'r² × 100% menunjukkan persentase pengaruh x terhadap y.',
          'Korelasi kuat tidak selalu berarti sebab-akibat langsung!',
        ],
        caption: 'Skala interpretasi keeratan korelasi Pearson (r) dari −1 hingga +1.',
      },
    ],
    concepts: [
      ['Data Bivariat', 'Kumpulan data berpasangan (x, y) dari dua variabel kuantitatif.'],
      ['Regresi Linear', 'Model garis lurus terbaik ŷ = a + bx berbasis least square.'],
      ['Korelasi Pearson (r)', 'Ukuran arah dan kekuatan hubungan linear antara −1 hingga 1.'],
      ['Determinasi (r²)', 'Persentase keragaman variabel terikat yang dijelaskan oleh variabel bebas.'],
    ],
    workedExample:
      'Hasil survei jam belajar (x) dan nilai ujian (y) menghasilkan persamaan regresi ŷ = 55 + 6x dengan korelasi r = 0,85.\n• Prediksi nilai siswa yang belajar 5 jam: ŷ = 55 + 6(5) = 85.\n• Koefisien determinasi: r² = (0,85)² = 0,7225 = 72,25% (artinya 72,25% variasi nilai dijelaskan oleh durasi belajar, sisanya 27,75% oleh faktor lain).',
    reflections: [
      'Berikan contoh dua hal yang berkorelasi kuat tetapi belum tentu saling menyebabkan!',
      'Apa arti gradien b = 6 pada persamaan ŷ = 55 + 6x dalam bahasa sehari-hari?',
    ],
    practiceTask:
      'Ambil 10 pasang data sederhana (misal tinggi badan dan panjang telapak tangan teman). Buat scatter plot di kertas berpetak, gambar garis tren manual terbaik, lalu tafsirkan arah korelasinya.',
  },

  // === KELAS XII GANJIL (4 buku) ===
  {
    id: 'matum_xii_ganjil_bab1',
    subjectName: 'Matematika Umum',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Barisan, Deret, dan Bunga',
    theme: 'Matematika Keuangan: Investasi, Tabungan, dan Pinjaman',
    subtitle: 'Bunga tunggal, bunga majemuk, serta sistem pembayaran anuitas',
    palette: 'amber',
    motif: 'math_algebra',
    eyebrow: 'MATEMATIKA XII · GANJIL',
    chips: ['Bunga Tunggal', 'Bunga Majemuk', 'Anuitas'],
    minutes: 50,
    objectives: [
      'Menerapkan barisan aritmetika dan geometri pada perhitungan keuangan.',
      'Membedakan rumus bunga tunggal dan bunga majemuk.',
      'Memahami mekanisme cicilan tetap pada sistem anuitas.',
    ],
    summary:
      'Bab ini mengaplikasikan pola barisan dan deret pada literasi keuangan sehari-hari: mulai dari pertumbuhan linear bunga tunggal, pertumbuhan eksponensial bunga majemuk, hingga perencanaan angsuran anuitas.',
    sections: [
      {
        heading: '1. Pola Aritmetika & Geometri Keuangan',
        body: 'Dalam perhitungan keuangan, kenaikan tetap per periode mengikuti barisan aritmetika (Uₙ = a + (n − 1)b dan Sₙ = (n/2)(a + Uₙ)), sedangkan pertumbuhan berbasis persentase tetap mengikuti barisan geometri (Uₙ = a · rⁿ⁻¹) termasuk deret geometri tak hingga untuk nilai tunai jangka panjang.',
        highlights: [
          'Nominal tetap tiap periode → model aritmetika.',
          'Persentase tetap tiap periode → model geometri.',
          'Gunakan satuan waktu bunga dan periode n secara seragam.',
        ],
        caption: 'Perbandingan kurva linear (aritmetika) dan kurva melengkung (geometri) tabungan.',
      },
      {
        heading: '2. Bunga Tunggal vs Bunga Majemuk',
        body: 'Bunga tunggal hanya dihitung dari modal awal M₀ saja sehingga membentuk barisan aritmetika: Mₙ = M₀(1 + n · i). Sebaliknya, bunga majemuk dihitung dari modal awal ditambah akumulasi bunga periode sebelumnya sehingga membentuk pola barisan geometri: Mₙ = M₀(1 + i)ⁿ. Dalam jangka panjang, bunga majemuk tumbuh jauh lebih cepat.',
        highlights: [
          'Bunga tunggal: Mₙ = M₀(1 + n · i).',
          'Bunga majemuk: Mₙ = M₀(1 + i)ⁿ.',
          'Efek bunga berbunga membuat tabungan melesat di tahun-tahun akhir.',
        ],
        caption: 'Selisih pertumbuhan modal Rp10 juta antara bunga tunggal dan bunga majemuk.',
      },
      {
        heading: '3. Anuitas (Cicilan Tetap)',
        body: 'Anuitas adalah sistem pembayaran atau penerimaan secara berkala dengan jumlah total (A) yang sama besar di setiap periode. Setiap pembayaran anuitas terdiri atas dua komponen: angsuran pokok (aₙ) dan bunga periode tersebut (bₙ), dengan A = aₙ + bₙ. Seiring waktu, porsi bunga menurun sedangkan porsi angsuran pokok semakin besar.',
        highlights: [
          'Total bayar tiap periode tetap: A = aₙ + bₙ.',
          'Awal pinjaman: porsi bunga besar, angsuran kecil.',
          'Akhir pinjaman: porsi bunga mengecil, angsuran membesar.',
        ],
        caption: 'Komposisi batang anuitas yang berubah antara porsi pokok dan porsi bunga.',
      },
    ],
    concepts: [
      ['Bunga Tunggal', 'Bunga tetap yang dihitung hanya berdasarkan modal awal M₀.'],
      ['Bunga Majemuk', 'Bunga yang dihitung atas modal awal plus akumulasi bunga sebelumnya.'],
      ['Anuitas', 'Pembayaran berkala berjumlah tetap gabungan angsuran pokok dan bunga.'],
      ['Periode (n)', 'Banyak interval perhitungan bunga selama masa simpan atau pinjam.'],
    ],
    workedExample:
      'Modal Rp2.000.000 ditabung dengan bunga 10% per tahun selama 3 tahun.\n• Bunga Tunggal: M₃ = 2.000.000(1 + 3 × 0,1) = 2.000.000(1,3) = Rp2.600.000.\n• Bunga Majemuk: M₃ = 2.000.000(1 + 0,1)³ = 2.000.000(1,331) = Rp2.662.000.\nSelisih keuntungan majemuk = Rp62.000.',
    reflections: [
      'Mengapa menabung lebih dini di usia muda sangat diuntungkan oleh prinsip bunga majemuk?',
      'Bagaimana pengetahuan anuitas melindungimu saat kelak mengambil cicilan kendaraan atau rumah?',
    ],
    practiceTask:
      'Bandingkan modal Rp5.000.000 selama 5 tahun pada suku bunga 8%/tahun antara bunga tunggal dan bunga majemuk tahunan. Buat tabel perkembangan saldo tiap tahunnya.',
  },
  {
    id: 'matum_xii_ganjil_bab2',
    subjectName: 'Matematika Umum',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Transformasi Fungsi',
    theme: 'Pergeseran, Pencerminan, Dilatasi, dan Rotasi Grafik',
    subtitle: 'Memahami perubahan posisi, arah, dan skala grafik y = f(x)',
    palette: 'purple',
    motif: 'math_geometry',
    eyebrow: 'MATEMATIKA XII · GANJIL',
    chips: ['Translasi', 'Refleksi', 'Dilatasi'],
    minutes: 45,
    objectives: [
      'Menentukan persamaan bayangan fungsi akibat translasi horizontal dan vertikal.',
      'Menentukan hasil refleksi grafik terhadap sumbu-X dan sumbu-Y.',
      'Menjelaskan efek dilatasi dan rotasi terhadap bentuk dan posisi grafik fungsi.',
    ],
    summary:
      'Transformasi fungsi mempelajari bagaimana mengubah posisi, arah, maupun ukuran grafik fungsi asal y = f(x) pada bidang koordinat Kartesius secara sistematis.',
    sections: [
      {
        heading: '1. Translasi (Pergeseran)',
        body: 'Translasi menggeser seluruh titik grafik fungsi tanpa mengubah bentuk maupun orientasinya. Pergeseran horizontal sejauh a satuan ke kanan dan vertikal sejauh b satuan ke atas mengubah fungsi asal y = f(x) menjadi y = f(x − a) + b. Bila digeser ke kiri atau ke bawah, nilai a atau b bernilai negatif.',
        highlights: [
          'Geser kanan a, atas b → y = f(x − a) + b.',
          'Geser kiri a, bawah b → y = f(x + a) − b.',
          'Bentuk kurva identik, hanya titik acuan yang berpindah.',
        ],
        caption: 'Pergeseran kurva y = x² menuju bayangan y = (x − 2)² + 1.',
      },
      {
        heading: '2. Refleksi (Pencerminan)',
        body: 'Refleksi membalikkan posisi grafik terhadap sebuah sumbu cermin. Mencerminkan grafik y = f(x) terhadap sumbu-X mengubah tanda seluruh nilai y menjadi y = −f(x). Mencerminkan terhadap sumbu-Y mengubah tanda input x menjadi y = f(−x).',
        highlights: [
          'Cermin sumbu-X → y = −f(x) (terbalik atas-bawah).',
          'Cermin sumbu-Y → y = f(−x) (terbalik kiri-kanan).',
          'Jarak titik asal dan bayangan ke sumbu cermin selalu sama.',
        ],
        caption: 'Pencerminan grafik fungsi terhadap sumbu-X dan sumbu-Y.',
      },
      {
        heading: '3. Dilatasi dan Rotasi',
        body: 'Dilatasi (perkalian/skala) memperbesar atau memperkecil ukuran grafik secara vertikal (y = k · f(x)) maupun horizontal (y = f(k · x)) terhadap faktor skala k. Sementara itu, rotasi (perputaran) memutar posisi grafik fungsi terhadap titik pusat koordinat O(0, 0) sebesar sudut tertentu (misal 90°, 180°, atau 270°).',
        highlights: [
          'Dilatasi vertikal y = k · f(x) meregangkan/menekan tinggi kurva.',
          'Dilatasi horizontal y = f(k · x) mengubah lebar/periode kurva.',
          'Rotasi memutar setiap titik grafik sebesar sudut tertentu terhadap pusat.',
        ],
        caption: 'Perubahan skala vertikal dan horizontal pada grafik fungsi.',
      },
    ],
    concepts: [
      ['Translasi', 'Pergeseran grafik secara sejajar horizontal maupun vertikal.'],
      ['Refleksi', 'Pencerminan grafik terhadap garis cermin seperti sumbu-X atau sumbu-Y.'],
      ['Dilatasi', 'Peregangan atau penyusutan grafik dengan faktor skala tertentu.'],
      ['Rotasi', 'Perputaran posisi grafik terhadap titik pusat sebesar sudut putar.'],
    ],
    workedExample:
      'Diketahui f(x) = x². Tentukan persamaan bayangannya setelah digeser 3 satuan ke kanan, dicerminkan terhadap sumbu-X, lalu digeser 2 satuan ke atas!\n1. Geser kanan 3: g(x) = (x − 3)².\n2. Cermin sumbu-X: h(x) = −(x − 3)².\n3. Geser atas 2: k(x) = −(x − 3)² + 2.',
    reflections: [
      'Mengapa geser ke kanan ditulis x − a bukan x + a? Coba uji dengan titik puncak (0, 0)!',
      'Di bidang animasi atau desain grafis, di mana transformasi fungsi diterapkan?',
    ],
    practiceTask:
      'Gambarlah grafik dasar y = |x|, lalu dalam satu bidang koordinat buat tiga bayangannya: y = |x + 2|, y = −|x|, dan y = 2|x| − 1 dengan warna berbeda.',
  },
  {
    id: 'matum_xii_ganjil_bab3',
    subjectName: 'Matematika Umum',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Busur dan Juring Lingkaran',
    theme: 'Pendalaman Geometri Lingkaran dan Tembereng',
    subtitle: 'Perhitungan panjang busur, luas juring, dan luas tembereng terapan',
    palette: 'cyan',
    motif: 'math_geometry',
    eyebrow: 'MATEMATIKA XII · GANJIL',
    chips: ['Panjang Busur', 'Luas Juring', 'Tembereng'],
    minutes: 45,
    objectives: [
      'Menghitung panjang busur untuk berbagai sudut pusat dalam derajat maupun radian.',
      'Menghitung luas juring secara akurat.',
      'Menghitung luas tembereng sebagai selisih luas juring dan luas segitiga.',
    ],
    summary:
      'Bab ini memperdalam aplikasi unsur-unsur lingkaran dalam desain arsitektur, kipas, potongan kue, maupun taman melingkar melalui perhitungan panjang busur, luas juring, dan luas tembereng.',
    sections: [
      {
        heading: '1. Panjang Busur',
        body: 'Panjang busur adalah bagian dari keliling lingkaran yang dibatasi oleh dua titik pada lingkaran. Nilainya sebanding dengan rasio sudut pusat θ terhadap satu putaran penuh (360°): Busur = (θ/360°) × 2πr. Bila sudut θ dinyatakan dalam satuan radian, rumusnya menjadi lebih ringkas: Busur = θ · r.',
        highlights: [
          'Dalam derajat: Busur = (θ/360°) × 2πr.',
          'Dalam radian: Busur = θ × r.',
          'Ingat konversi: π rad = 180°.',
        ],
        caption: 'Menghitung panjang lengkungan busur menggunakan sudut pusat.',
      },
      {
        heading: '2. Luas Juring',
        body: 'Juring adalah daerah di dalam lingkaran yang dibatasi oleh dua buah jari-jari dan satu busur. Luasnya dihitung dengan perbandingan sudut pusat terhadap 360°: Luas Juring = (θ/360°) × πr². Dalam satuan radian: Luas Juring = (1/2) · θ · r².',
        highlights: [
          'Dalam derajat: L = (θ/360°) × πr².',
          'Dalam radian: L = (1/2) · θ · r².',
          'Dapat juga ditulis: L = (1/2) × Panjang Busur × r.',
        ],
        caption: 'Visualisasi juring sebagai irisan sudut θ dari keseluruhan luas lingkaran.',
      },
      {
        heading: '3. Luas Tembereng',
        body: 'Tembereng adalah daerah yang dibatasi oleh sebuah tali busur dan busur lingkarannya. Untuk mencari luas tembereng minor, kita cukup mengurangkan luas segitiga sama kaki (yang dibentuk dua jari-jari dan tali busur) dari luas juringnya: Luas Tembereng = Luas Juring − Luas Segitiga.',
        highlights: [
          'Batas tembereng: satu tali busur + satu busur.',
          'Luas Tembereng = L. Juring − L. Segitiga.',
          'Luas segitiga dapat dihitung dengan (1/2) · r² · sin θ.',
        ],
        caption: 'Potongan geometris tembereng: juring dikurangi segitiga pusat.',
      },
    ],
    concepts: [
      ['Busur', 'Bagian keliling lingkaran antara dua titik ujung sudut pusat.'],
      ['Juring', 'Daerah berbentuk irisan kue yang dibatasi dua jari-jari dan satu busur.'],
      ['Tembereng', 'Daerah yang dibatasi oleh tali busur dan busur lingkarannya.'],
      ['Radian', 'Satuan sudut di mana panjang busur sama dengan panjang jari-jari (π rad = 180°).'],
    ],
    workedExample:
      'Sebuah lingkaran berjari-jari r = 14 cm memiliki sudut pusat 90°. Hitung panjang busur, luas juring, dan luas temberengnya! (π = 22/7)\n• Panjang busur = (90°/360°) × 2 × (22/7) × 14 = 1/4 × 88 = 22 cm.\n• Luas juring = (90°/360°) × (22/7) × 14 × 14 = 1/4 × 616 = 154 cm².\n• Luas segitiga = 1/2 × 14 × 14 = 98 cm².\n• Luas tembereng = 154 − 98 = 56 cm².',
    reflections: [
      'Bagaimana cara menghitung keliling total sebuah juring lingkaran (jangan lupa kedua jari-jarinya)?',
      'Di benda nyata apa saja kita bisa menemukan bentuk tembereng?',
    ],
    practiceTask:
      'Sebuah taman berbentuk juring sudut 120° dengan jari-jari 21 m akan dipasangi pagar keliling dan rumput. Hitung panjang pagar total dan luas rumput yang dibutuhkan.',
  },
  {
    id: 'matum_xii_ganjil_bab4',
    subjectName: 'Matematika Umum',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Kombinatorik dan Peluang Majemuk',
    theme: 'Pengisian Tempat, Permutasi, Kombinasi, dan Peluang Bersyarat',
    subtitle: 'Menghitung kemungkinan susunan serta peluang lebih dari satu peristiwa',
    palette: 'rose',
    motif: 'math_stats',
    eyebrow: 'MATEMATIKA XII · GANJIL',
    chips: ['Filling Slots', 'Permutasi/Kombinasi', 'Bersyarat'],
    minutes: 55,
    objectives: [
      'Membedakan penggunaan pengisian tempat, permutasi, dan kombinasi.',
      'Menghitung peluang kejadian saling lepas dan saling bebas.',
      'Menerapkan konsep peluang kejadian bersyarat dalam kasus nyata.',
    ],
    summary:
      'Bab ini melatih ketelitian menghitung banyak kemungkinan susunan objek (kombinatorik) dan menganalisis peluang terjadinya lebih dari satu peristiwa secara bersamaan maupun berurutan.',
    sections: [
      {
        heading: '1. Kaidah Pencacahan',
        body: 'Untuk menghitung banyaknya susunan tanpa mendaftar satu per satu digunakan aturan pengisian tempat (filling slots), permutasi (memperhatikan urutan, menggunakan faktorial n!), dan kombinasi (tidak memperhatikan urutan). Pastikan membaca soal dengan cermat apakah posisi AB dianggap berbeda dengan BA.',
        highlights: [
          'Filling slots: kalikan banyak pilihan tiap posisi.',
          'Permutasi: urutan diperhatikan (ketua-sekretaris-bendahara).',
          'Kombinasi: urutan tidak diperhatikan (tim delegasi).',
        ],
        caption: 'Peta keputusan memilih aturan filling slots, permutasi, atau kombinasi.',
      },
      {
        heading: '2. Kejadian Saling Lepas & Saling Bebas',
        body: 'Dua kejadian A dan B yang tidak mungkin terjadi bersamaan disebut saling lepas: P(A ∪ B) = P(A) + P(B). Dua kejadian yang kemunculannya tidak saling memengaruhi disebut saling bebas: P(A ∩ B) = P(A) · P(B).',
        highlights: [
          'Saling lepas (A ∩ B = ∅): P(A ∪ B) = P(A) + P(B).',
          'Saling bebas: P(A ∩ B) = P(A) · P(B).',
          'Tandai kata hubung "atau" vs "dan" pada soal.',
        ],
        caption: 'Perbedaan logika penjumlahan dan perkalian pada peluang majemuk.',
      },
      {
        heading: '3. Peluang Kejadian Bersyarat',
        body: 'Peluang bersyarat P(B|A) menyatakan peluang terjadinya kejadian B setelah kejadian A dipastikan terjadi lebih dahulu. Misalnya mengambil kelereng kedua dari kantong tanpa mengembalikan kelereng pertama sehingga jumlah ruang sampel berkurang satu.',
        highlights: [
          'Notasi P(B|A): peluang B dengan syarat A telah terjadi.',
          'Rumus: P(B|A) = P(A ∩ B) / P(A).',
          'Umum muncul pada pengambilan objek tanpa pengembalian.',
        ],
        caption: 'Diagram pohon peluang yang memperbarui penyebut tanpa pengembalian.',
      },
    ],
    concepts: [
      ['Filling Slots', 'Teknik pengisian kotak posisi berdasarkan banyak pilihan tiap tahap.'],
      ['Faktorial (n!)', 'Hasil kali bilangan asli dari n turun hingga 1 (dengan 0! = 1).'],
      ['Permutasi vs Kombinasi', 'Permutasi peduli urutan, kombinasi hanya peduli anggota terpilih.'],
      ['Peluang Bersyarat', 'Peluang peristiwa kedua setelah peristiwa pertama terjadi lebih dulu.'],
    ],
    workedExample:
      'Dalam kotak terdapat 4 bola merah dan 6 bola biru. Diambil 2 bola satu per satu TANPA pengembalian. Berapa peluang keduanya merah?\nP(M₁) = 4/10.\nP(M₂|M₁) = 3/9 (karena 1 bola merah sudah terambil).\nP(M₁ ∩ M₂) = (4/10) × (3/9) = 12/90 = 2/15.',
    reflections: [
      'Bagaimana kesalahan menganggap urutan penting/tidak penting bisa membuat jawaban meleset jauh?',
      'Kapan peluang bersyarat dipakai dalam dunia medis atau uji kualitas produk?',
    ],
    practiceTask:
      'Dari 10 anggota OSIS, hitunglah: (a) banyak cara memilih Ketua, Sekretaris, dan Bendahara; serta (b) banyak cara memilih 3 perwakilan lomba tanpa jabatan. Jelaskan mengapa kedua angkanya berbeda!',
  },

  // === KELAS XII GENAP (2 buku) ===
  {
    id: 'matum_xii_genap_bab1',
    subjectName: 'Matematika Umum',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Kaidah Pencacahan (Kombinatorik)',
    theme: 'Aturan Penjumlahan, Perkalian, Permutasi, dan Kombinasi',
    subtitle: 'Metode sistematis menghitung susunan, unsur kembar, dan susunan siklis',
    palette: 'indigo',
    motif: 'math_algebra',
    eyebrow: 'MATEMATIKA XII · GENAP',
    chips: ['Permutasi', 'Siklis', 'Kombinasi'],
    minutes: 55,
    objectives: [
      'Menerapkan aturan penjumlahan dan aturan perkalian dengan tepat.',
      'Menghitung permutasi biasa, permutasi unsur sama, dan permutasi siklis.',
      'Menghitung kombinasi C(n, r) untuk masalah pemilihan tanpa urutan.',
    ],
    summary:
      'Kaidah pencacahan adalah metode sistematis untuk menghitung banyaknya kemungkinan susunan atau pilihan tanpa harus mendaftar satu per satu. Ini menjadi materi penutup esensial sebelum menghadapi ujian akhir maupun seleksi masuk perguruan tinggi.',
    sections: [
      {
        heading: '1. Aturan Penjumlahan dan Aturan Perkalian',
        body: 'Aturan Penjumlahan dipakai untuk dua kejadian yang tidak dapat terjadi bersamaan (saling lepas): jika pilihan A ada m cara dan B ada n cara, totalnya m + n cara. Aturan Perkalian (Pengisian Tempat) dipakai untuk tahapan berurutan/bersamaan: jika tahap pertama m cara dan tahap kedua n cara, totalnya m × n cara. Selalu dahulukan posisi yang memiliki syarat paling ketat!',
        highlights: [
          'Kejadian saling lepas (pilihan alternatif) → m + n cara.',
          'Tahapan berurutan (pengisian tempat) → m × n cara.',
          'Isi kotak yang memiliki syarat khusus terlebih dahulu.',
        ],
        caption: 'Contoh strategi kotak pengisian tempat untuk menyusun bilangan ratusan ganjil.',
      },
      {
        heading: '2. Permutasi (Memperhatikan Urutan)',
        body: 'Pada permutasi, susunan AB dianggap berbeda dengan BA. Permutasi r objek dari n objek berbeda: P(n, r) = n! / (n − r)! dengan 0! = 1. Jika ada objek kembar sebanyak k₁, k₂, k₃, ... (seperti huruf pada kata "MATEMATIKA"), gunakan P = n! / (k₁! · k₂! · k₃! · ...). Untuk objek duduk melingkar (permutasi siklis) berlaku Pₛᵢₖₗᵢₛ = (n − 1)!.',
        highlights: [
          'Permutasi biasa: P(n, r) = n! / (n − r)!.',
          'Unsur sama: P = n! / (k₁! · k₂! · ...).',
          'Melingkar (siklis): Pₛᵢₖₗᵢₛ = (n − 1)!.',
        ],
        caption: 'Tiga jenis permutasi: baris lurus, huruf kembar, dan meja bundar (siklis).',
      },
      {
        heading: '3. Kombinasi (Tidak Memperhatikan Urutan)',
        body: 'Kombinasi adalah pemilihan objek yang tidak memperhatikan urutan (pilihan AB dianggap sama dengan BA). Rumus memilih r objek dari n objek tersedia adalah C(n, r) = n! / (r! · (n − r)!). Rumus ini banyak dipakai pada pembentukan tim, jabat tangan, diagonal bangun datar, dan pengambilan kartu.',
        highlights: [
          'Rumus: C(n, r) = n! / (r!(n − r)!).',
          'Sifat simetri: C(n, r) = C(n, n − r).',
          'Banyak jabat tangan dari n orang = C(n, 2) = n(n − 1)/2.',
        ],
        caption: 'Perbedaan visual permutasi (6 susunan) vs kombinasi (1 kelompok) dari 3 objek.',
      },
    ],
    concepts: [
      ['Permutasi P(n, r)', 'Susunan r objek dari n objek yang memperhatikan urutan posisi.'],
      ['Permutasi Unsur Sama', 'Membagi n! dengan faktorial jumlah masing-masing elemen kembar.'],
      ['Permutasi Siklis', 'Banyak susunan n objek pada posisi melingkar sebesar (n − 1)!.'],
      ['Kombinasi C(n, r)', 'Pemilihan r objek dari n objek tanpa memedulikan urutan.'],
    ],
    workedExample:
      'Contoh 1 (Pengisian Tempat): Banyak bilangan ratusan ganjil dari angka 1, 2, 3, 4, 5 tanpa pengulangan:\n• Satuan (ganjil): 1, 3, atau 5 → 3 cara.\n• Ratusan (sisa angka): 4 cara.\n• Puluhan (sisa angka): 3 cara.\nTotal = 3 × 4 × 3 = 36 bilangan.\n\nContoh 2 (Kombinasi): Memilih 3 dari 8 siswa untuk tim cerdas cermat:\nC(8, 3) = 8! / (3! · 5!) = (8 × 7 × 6) / (3 × 2 × 1) = 56 cara.',
    reflections: [
      'Berapa banyak susunan huruf berbeda yang dapat dibentuk dari kata "MATEMATIKA"? (Petunjuk: n=10, M=2, A=3, T=2).',
      'Mengapa permutasi siklis memakai (n − 1)! bukan n!?',
    ],
    practiceTask:
      'Hitunglah (1) banyak susunan duduk 6 pengurus di meja bundar, (2) banyak kata acak dari namamu sendiri, dan (3) banyak cara memilih 2 warna dari 7 warna pelangi untuk desain poster kelas.',
  },
  {
    id: 'matum_xii_genap_bab2',
    subjectName: 'Matematika Umum',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Peluang Kejadian',
    theme: 'Peluang Tunggal, Komplemen, Harapan, dan Kejadian Majemuk',
    subtitle: 'Mengukur tingkat kemungkinan peristiwa secara analitis',
    palette: 'emerald',
    motif: 'math_stats',
    eyebrow: 'MATEMATIKA XII · GENAP',
    chips: ['Komplemen', 'Frekuensi Harapan', 'P(B|A)'],
    minutes: 50,
    objectives: [
      'Menghitung peluang kejadian tunggal, komplemen, dan frekuensi harapan.',
      'Menganalisis peluang kejadian saling lepas dan tidak saling lepas.',
      'Menghitung peluang saling bebas dan peluang bersyarat P(B|A).',
    ],
    summary:
      'Peluang mengukur tingkat kemungkinan terjadinya suatu peristiwa dalam ruang sampel tertentu. Bab penutup ini merangkum rumus lengkap peluang tunggal, komplemen, frekuensi harapan, hingga kejadian majemuk bersyarat.',
    sections: [
      {
        heading: '1. Peluang Tunggal, Komplemen & Frekuensi Harapan',
        body: 'Peluang kejadian A adalah perbandingan banyak titik sampel A terhadap ruang sampel S: P(A) = n(A)/n(S) dengan 0 ≤ P(A) ≤ 1. Peluang komplemen (bukan A) dirumuskan P(Aᶜ) = 1 − P(A), sangat ampuh untuk soal "paling sedikit satu". Frekuensi harapan memperkirakan banyak kejadian muncul dalam N kali percobaan: Fₕ(A) = P(A) × N.',
        highlights: [
          'P(A) = n(A) / n(S), rentang 0 ≤ P(A) ≤ 1.',
          'Komplemen: P(Aᶜ) = 1 − P(A).',
          'Frekuensi harapan: Fₕ(A) = P(A) × N.',
        ],
        caption: 'Rangkuman rumus inti peluang tunggal dan komplemen.',
      },
      {
        heading: '2. Kejadian Saling Lepas & Tidak Saling Lepas',
        body: 'Kejadian majemuk menggabungkan dua atau lebih kejadian tunggal. Jika A dan B saling lepas (A ∩ B = ∅, kata hubung "atau"), maka P(A ∪ B) = P(A) + P(B). Jika tidak saling lepas (memiliki irisan), rumusnya P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
        highlights: [
          'Saling lepas: tidak bisa terjadi bersama → jumlahkan saja.',
          'Tidak saling lepas: bisa terjadi bersama → kurangi irisan.',
          'Cek dulu apakah kedua syarat memiliki anggota yang sama!',
        ],
        caption: 'Identifikasi irisan untuk menentukan apakah perlu dikurangi P(A ∩ B).',
      },
      {
        heading: '3. Saling Bebas dan Bersyarat',
        body: 'Saling bebas (kata hubung "dan", misal lempar dadu & koin atau bola dikembalikan): P(A ∩ B) = P(A) × P(B). Bersyarat (kejadian B dipengaruhi kejadian A, misal tanpa pengembalian): P(B|A) = P(A ∩ B)/P(A), atau ekuivalen P(A ∩ B) = P(A) × P(B|A).',
        highlights: [
          'Dengan pengembalian → saling bebas.',
          'Tanpa pengembalian → kejadian bersyarat.',
          'Rumus perkalian bersyarat: P(A ∩ B) = P(A) × P(B|A).',
        ],
        caption: 'Alur keputusan memilih rumus peluang saling bebas atau bersyarat.',
      },
    ],
    concepts: [
      ['Komplemen (Aᶜ)', 'Kejadian bukan A dengan peluang tepat 1 − P(A).'],
      ['Frekuensi Harapan', 'Nilai ekspektasi kemunculan kejadian dalam N kali ulangan.'],
      ['Tidak Saling Lepas', 'Dua kejadian yang masih mungkin terjadi serentak pada satu titik sampel.'],
      ['P(B|A)', 'Peluang terjadinya B apabila A telah dipastikan terjadi lebih dulu.'],
    ],
    workedExample:
      'Satu kartu diambil acak dari 52 kartu remi. Berapa peluang terambil kartu As ATAU kartu Hati?\n• P(As) = 4/52, P(Hati) = 13/52.\n• Irisan (As Hati) = 1/52.\n• Karena tidak saling lepas: P(As ∪ Hati) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.',
    reflections: [
      'Bagaimana cara menghitung peluang muncul "paling sedikit satu gambar" saat melempar 3 koin memakai komplemen?',
      'Sebutkan contoh pengambilan keputusan modern yang mengandalkan perhitungan peluang!',
    ],
    practiceTask:
      'Susun 3 soal peluang lengkap beserta pembahasannya yang masing-masing mewakili: (1) komplemen, (2) tidak saling lepas, dan (3) peluang bersyarat tanpa pengembalian.',
  },
]);
