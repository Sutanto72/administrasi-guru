import { buildCuratedBooks } from './curatedBookBuilder';

const S = 'Koding dan Kecerdasan Artifisial';

export const KKA_BOOKS = buildCuratedBooks([
  // --- KELAS X GANJIL (3 buku) ---
  {
    id: 'kka_x_ganjil_bab1',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Berpikir Komputasional & Pondasi KA',
    theme: '4 Pilar & Graf Rute Tercepat',
    subtitle: 'Memecah masalah lewat dekomposisi, pola, abstraksi, algoritma, simulasi graf, serta pengantar cara kerja AI.',
    minutes: 45,
    palette: 'indigo',
    motif: 'ai_neural',
    eyebrow: 'KKA · Kelas X Ganjil',
    chips: ['4 Pilar BK', 'Graf Rute', '4 Konsep AI'],
    objectives: [
      'Menerapkan empat pilar berpikir komputasional: dekomposisi, pengenalan pola, abstraksi, dan algoritma.',
      'Menyelesaikan simulasi graf pencarian rute tercepat secara logis.',
      'Mengenali bagaimana kecerdasan artifisial memadukan perception, representation, reasoning, dan learning.',
    ],
    summary:
      'Bab pembuka Koding dan Kecerdasan Artifisial (Fase E) melatih pemecahan masalah sistematis dengan empat pilar berpikir komputasional serta gambaran awal empat komponen utama sistem cerdas.',
    sections: [
      {
        heading: '1. Empat Pilar Pemecahan Masalah',
        body: 'Persoalan rumit menjadi ringan jika diselesaikan dengan dekomposisi (memecah masalah besar menjadi bagian kecil), pengenalan pola (menemukan kesamaan berulang), abstraksi (menyaring informasi penting), dan penyusunan algoritma langkah demi langkah.',
        highlights: [
          'Dekomposisi membuat proyek tim mudah dibagi ke tiap anggota.',
          'Abstraksi membantu mengabaikan detail tidak relevan seperti warna peta.',
          'Algoritma memastikan langkah dapat dijalankan ulang dengan hasil konsisten.',
        ],
        caption: 'Empat pilar utama berpikir komputasional untuk membedah persoalan kompleks.',
      },
      {
        heading: '2. Simulasi Graf Rute Tercepat',
        body: 'Peta jalan dapat dimodelkan sebagai graf yang terdiri atas simpul (lokasi/persimpangan) dan sisi berbobot (jarak atau waktu tempuh). Dengan menelusuri total bobot setiap lintasan, siswa dapat menentukan rute paling efisien tanpa menebak-nebak.',
        highlights: [
          'Sisi dengan jumlah langkah sedikit belum tentu memiliki total waktu tercepat.',
          'Aplikasi navigasi GPS memanfaatkan konsep graf berbobot setiap detik.',
          'Bandingkan alternatif jalur bila salah satu ruas sedang padat.',
        ],
        caption: 'Pemodelan jalan raya ke dalam simpul dan sisi berbobot untuk mencari jalur tercepat.',
      },
      {
        heading: '3. Pengenalan Empat Gagasan Inti KA',
        body: 'Kecerdasan artifisial mengintegrasikan empat kemampuan dasar: persepsi (perception: membaca sensor/kamera/teks), representasi data (representation: menyusun informasi terstruktur), penalaran (reasoning: menarik kesimpulan logis), dan pembelajaran (learning: membaik dari data).',
        highlights: [
          'Perception mengubah suara atau gambar dunia nyata menjadi angka digital.',
          'Representation membentuk peta pengetahuan atau tabel fitur.',
          'Learning memampukan sistem mengenali pola baru tanpa ditulis aturan satu per satu.',
        ],
        caption: 'Empat blok dasar sistem cerdas: perception, representation, reasoning, dan learning.',
      },
    ],
    concepts: [
      ['Graf Berbobot', 'Struktur data jaringan simpul dan sisi yang tiap sisinya memiliki nilai jarak atau biaya.'],
      ['Abstraksi', 'Proses memusatkan perhatian pada informasi inti dan menyisihkan detail yang tidak relevan.'],
      ['Perception & Reasoning', 'Kemampuan sistem AI membaca masukan dunia nyata lalu bernalar menentukan respons.'],
    ],
    workedExample:
      'Rute graf dari Rumah (R) ke Sekolah (S): Jalur R→A→S berbobot 4 + 6 = 10 menit, sedangkan R→B→C→S berbobot 2 + 3 + 3 = 8 menit. Maka jalur dengan lebih banyak simpul justru tercepat.',
    reflections: [
      'Pilar berpikir komputasional mana yang paling sering kamu pakai tanpa sadar dalam kehidupan sehari-hari?',
      'Bagaimana contoh penerapan perception dan learning pada fitur kamera ponselmu?',
    ],
    practiceTask:
      'Gambarkan graf sederhana 5 lokasi dari rumah menuju sekolah lengkap dengan perkiraan waktu tempuh lalu tandai rute paling cepat.',
  },
  {
    id: 'kka_x_ganjil_bab2',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Algoritma & Pemrograman Lanjut',
    theme: 'Flowchart, Search, Sort & Python',
    subtitle: 'Merancang nested if/loop, larik (array), sequential & binary search, selection & insertion sort dalam Python.',
    minutes: 55,
    palette: 'cyan',
    motif: 'info_code',
    eyebrow: 'KKA · Kelas X Ganjil',
    chips: ['Search & Sort', 'Nested If/Loop', 'Python'],
    objectives: [
      'Merancang flowchart memuat sequence, percabangan bersarang (nested if), dan perulangan bersarang (nested loop).',
      'Menggunakan struktur data larik (array/list) untuk menyimpan sekumpulan nilai.',
      'Membandingkan sequential vs binary search serta selection vs insertion sort dan menerjemahkannya ke Python.',
    ],
    summary:
      'Bab ini mengasah keterampilan logika tingkat lanjut mulai dari diagram alir terstruktur hingga algoritma pencarian dan pengurutan klasik dalam bahasa pemrograman Python.',
    sections: [
      {
        heading: '1. Flowchart Runtunan, Nested If, dan Nested Loop',
        body: 'Diagram alir memodelkan tiga alur utama: runtunan (sequence), percabangan bersarang (nested if) untuk evaluasi syarat bertingkat, dan perulangan bersarang (nested loop) untuk mengolah data dua dimensi seperti tabel atau matriks.',
        highlights: [
          'Indentasi yang konsisten di Python menggantikan kurung kurawal blok kode.',
          'Gunakan nested if secukupnya agar alur keputusan tetap mudah diikuti.',
          'Nested loop cocok untuk mencetak pola tabel baris dan kolom.',
        ],
        caption: 'Struktur kontrol bersarang pada flowchart sebelum diterjemahkan ke kode Python.',
      },
      {
        heading: '2. Sequential Search dan Binary Search',
        body: 'Sequential search memeriksa elemen array satu per satu dari awal hingga akhir (berlaku untuk data acak). Binary search jauh lebih cepat karena terus membagi dua ruang pencarian di tengah, namun mensyaratkan data harus sudah terurut lebih dulu.',
        highlights: [
          'Pada 1.000 data terurut, binary search menemukan target maksimal sekitar 10 langkah.',
          'Sequential search sederhana namun melambat drastis untuk data raksasa.',
          'Selalu periksa kondisi indeks awal <= indeks akhir pada binary search.',
        ],
        caption: 'Perbandingan pencarian berurutan (sequential) dan bagi-dua (binary search).',
      },
      {
        heading: '3. Selection Sort dan Insertion Sort',
        body: 'Selection sort berulang kali mencari nilai terkecil pada sisa daftar lalu menukarnya ke posisi depan. Insertion sort bekerja seperti menyusun kartu di tangan: mengambil elemen baru lalu menyisipkannya ke posisi tepat pada bagian kiri yang sudah terurut.',
        highlights: [
          'Selection sort melakukan sedikit pertukaran elemen namun selalu memindai sisa daftar.',
          'Insertion sort sangat cepat bila daftar sudah hampir terurut.',
          'Daftar (list) di Python memudahkan penulisan dan pengujian kedua algoritma.',
        ],
        caption: 'Mekanisme pengurutan daftar dengan selection sort dan insertion sort.',
      },
    ],
    concepts: [
      ['Binary Search', 'Algoritma pencarian cepat dengan membagi dua area cari pada sekumpulan data terurut.'],
      ['Selection Sort', 'Metode pengurutan dengan memilih elemen terkecil lalu menempatkannya secara bertahap di depan.'],
      ['Insertion Sort', 'Metode pengurutan dengan menyisipkan tiap elemen baru ke posisi sesuai di sisi yang sudah rapi.'],
    ],
    workedExample:
      'Cuplikan Python sequential search:\ndata = [12, 25, 37, 41]\ntarget = 37\nfor i in range(len(data)):\n    if data[i] == target:\n        print("Ditemukan di indeks", i)',
    reflections: [
      'Kapan sequential search masih lebih tepat digunakan daripada binary search?',
      'Analogi kehidupan nyata apa yang paling mudah menjelaskan insertion sort?',
    ],
    practiceTask:
      'Telusuri secara manual langkah demi langkah insertion sort untuk mengurutkan daftar angka [29, 10, 14, 37, 13] hingga rapi menaik.',
  },
  {
    id: 'kka_x_ganjil_bab3',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Pengantar Literasi & Etika KA',
    theme: 'Rule-Based vs ML & Tanggung Jawab',
    subtitle: 'Membedakan program berbasis aturan dan machine learning serta menjaga etika, bias data, dan hak cipta.',
    minutes: 40,
    palette: 'purple',
    motif: 'ai_neural',
    eyebrow: 'KKA · Kelas X Ganjil',
    chips: ['Rule-Based vs ML', 'Bias Data', 'Hak Cipta'],
    objectives: [
      'Membedakan pemrograman berbasis aturan (rule-based) dengan pembelajaran mesin (machine learning).',
      'Mengidentifikasi contoh penerapan AI di kehidupan sehari-hari siswa.',
      'Menjelaskan tanggung jawab etis terkait bias data dan hak cipta dalam pemanfaatan AI.',
    ],
    summary:
      'Literasi awal KA membantu siswa memahami bagaimana mesin cerdas berbeda dari program biasa sekaligus menanamkan sikap etis, kritis terhadap bias, dan menghormati karya cipta.',
    sections: [
      {
        heading: '1. Rule-Based vs Machine Learning',
        body: 'Pada pemrograman rule-based, manusia menuliskan aturan eksplisit ("jika suhu > 30, nyalakan kipas"). Sebaliknya, pada machine learning, mesin diberikan banyak data contoh dan label agar menemukan sendiri pola pemisah yang terlalu rumit bila ditulis manual.',
        highlights: [
          'Rule-based unggul bila aturan pasti, sederhana, dan transparan.',
          'Machine learning unggul mengenali gambar, suara, serta bahasa alami.',
          'Kualitas prediksi ML sangat bergantung pada mutu data latih.',
        ],
        caption: 'Perbedaan mendasar aturan eksplisit (rule-based) dan belajar dari data (ML).',
      },
      {
        heading: '2. AI di Sekitar Kehidupan Sehari-hari',
        body: 'Sistem cerdas hadir dalam rekomendasi video dan musik, filter pesan spam, penerjemah bahasa otomatis, koreksi ejaan, hingga fitur pengenalan wajah pada kamera ponsel.',
        highlights: [
          'AI bekerja membantu menyaring informasi agar waktu pengguna lebih hemat.',
          'Selalu sadar bahwa rekomendasi bertujuan mempertahankan perhatian layar.',
          'Gunakan AI sebagai pendamping belajar, bukan pengganti proses berpikir.',
        ],
        caption: 'Penerapan teknologi cerdas yang akrab dengan rutinitas digital pelajar.',
      },
      {
        heading: '3. Etika, Bias Data, dan Hak Cipta',
        body: 'Jika data latih tidak mewakili keberagaman kelompok masyarakat, keluaran AI dapat menjadi bias dan tidak adil. Selain itu, penggunaan AI generatif tidak boleh melanggar hak cipta atau dijadikan sarana plagiarisme tugas sekolah.',
        highlights: [
          'Verifikasi fakta penting karena mesin bisa menyusun kalimat meyakinkan namun keliru.',
          'Akui bantuan AI secara jujur bila diminta dalam pedoman tugas.',
          'Hormati karya asli seniman, penulis, dan pemrogram.',
        ],
        caption: 'Kompas etis pelajar: adil bebas bias, jujur akademik, dan hormat hak cipta.',
      },
    ],
    concepts: [
      ['Rule-Based System', 'Program komputer yang keputusannya mengikuti aturan pasti yang ditulis langsung oleh manusia.'],
      ['Machine Learning', 'Cabang AI tempat sistem mempelajari pola dari data contoh untuk membuat prediksi.'],
      ['Bias Data', 'Ketimpangan pada data latih yang membuat keputusan sistem AI menjadi kurang adil atau tidak akurat.'],
    ],
    workedExample:
      'Studi singkat: aplikasi deteksi buah hanya dilatih foto apel merah mulus. Saat diberi foto apel hijau, model salah mengenalnya karena data latih kurang beragam (bias sampel).',
    reflections: [
      'Di mana batas wajar penggunaan AI saat mengerjakan esai atau latihan soal di sekolah?',
      'Mengapa keragaman data latih penting agar sistem AI berlaku adil bagi semua orang?',
    ],
    practiceTask:
      'Buat daftar 3 contoh sistem AI yang kamu temui hari ini, kelompokkan apakah lebih dekat ke rule-based atau machine learning, lalu tulis 1 potensi risikonya.',
  },

  // --- KELAS X GENAP (4 buku) ---
  {
    id: 'kka_x_genap_bab1',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Pemrograman Lanjutan Python',
    theme: 'If/Elif/Else, Fungsi def & Library',
    subtitle: 'Menulis program modular yang rapi memakai percabangan, perulangan, fungsi def, serta modul math dan random.',
    minutes: 50,
    palette: 'cyan',
    motif: 'info_code',
    eyebrow: 'KKA · Kelas X Genap',
    chips: ['if/elif/else', 'Fungsi def', 'math & random'],
    objectives: [
      'Menerapkan percabangan dinamis (if, elif, else) dan perulangan (for, while) pada Python.',
      'Memecah program besar menjadi fungsi modular menggunakan kata kunci def.',
      'Memanfaatkan pustaka (library) Python seperti math dan random untuk menghemat penulisan kode.',
    ],
    summary:
      'Pada semester genap kelas X, siswa melangkah ke penulisan kode Python yang lebih dinamis, rapi, mudah dirawat lewat fungsi modular, dan diperkaya pustaka bawaan.',
    sections: [
      {
        heading: '1. Percabangan dan Perulangan Dinamis',
        body: 'Struktur if, elif, dan else memungkinkan program mengambil keputusan bercabang sesuai kondisi nyata, sementara perulangan for dan while menjalankan instruksi berulang otomatis tanpa menyalin kode berkali-kali.',
        highlights: [
          'Urutan syarat if/elif penting karena Python berhenti di cabang benar pertama.',
          'Gunakan range() pada for untuk mengulang tepat sejumlah hitungan.',
          'Pastikan ada kondisi berhenti yang pasti dicapai pada perulangan while.',
        ],
        caption: 'Pengendalian alur dinamis Python dengan if/elif/else dan perulangan for/while.',
      },
      {
        heading: '2. Fungsi dan Modularisasi (def)',
        body: 'Fungsi (def) membungkus satu tugas spesifik menjadi blok kode terpisah yang dapat dipanggil ulang kapan saja. Modularisasi membuat program besar lebih rapi, mudah dibaca, dan gampang diperbaiki saat terjadi error.',
        highlights: [
          'Gunakan parameter masukan dan return agar fungsi fleksibel dipakai ulang.',
          'Satu fungsi idealnya fokus menyelesaikan satu pekerjaan jelas.',
          'Perbaikan cukup dilakukan di satu tempat bila rumus di dalam fungsi berubah.',
        ],
        caption: 'Memecah program panjang menjadi fungsi-fungsi def yang bersih dan modular.',
      },
      {
        heading: '3. Pemanfaatan Pustaka (Library)',
        body: 'Pemrogram tidak perlu membangun semua fitur dari nol berkat pustaka eksternal/bawaan. Di Python, impor modul math menyediakan akar kuadrat, konstanta pi, dan pembulatan, sementara modul random membantu simulasi dadu maupun kuis acak.',
        highlights: [
          'Tulis perintah import di baris paling atas berkas program.',
          'Baca dokumentasi singkat untuk mengetahui nama fungsi dan tipe keluarannya.',
          'Pustaka yang teruji mengurangi kesalahan hitung manual.',
        ],
        caption: 'Mempercepat pengembangan aplikasi dengan modul bawaan math dan random.',
      },
    ],
    concepts: [
      ['Modularisasi', 'Teknik memecah program kompleks menjadi fungsi-fungsi kecil independen agar mudah dikelola.'],
      ['def', 'Kata kunci Python untuk mendefinisikan sebuah fungsi baru.'],
      ['Library (Pustaka)', 'Kumpulan fungsi siap pakai seperti math atau random yang dapat diimpor ke dalam program.'],
    ],
    workedExample:
      'Contoh fungsi Python:\nimport math\ndef luas_lingkaran(r):\n    return round(math.pi * r * r, 2)\nprint(luas_lingkaran(7))  # 153.94',
    reflections: [
      'Bagaimana fungsi def mempermudah kerja sama tim saat membangun satu aplikasi besar?',
      'Fitur sederhana apa yang bisa kamu buat menggunakan kombinasi while dan modul random?',
    ],
    practiceTask:
      'Buat rancangan kode Python mini permainan tebak angka (1–20) menggunakan import random, perulangan while, dan percabangan if/elif/else.',
  },
  {
    id: 'kka_x_genap_bab2',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Analisis Data & Basis Data (SQL)',
    theme: 'Relasional, DDL/DML & Missing Value',
    subtitle: 'Menyusun tabel record/field, menjalankan SQL CREATE/SELECT/INSERT/UPDATE/DELETE, serta membersihkan data kosong.',
    minutes: 50,
    palette: 'amber',
    motif: 'ai_data',
    eyebrow: 'KKA · Kelas X Genap',
    chips: ['Record & Field', 'SQL DDL/DML', 'Missing Value'],
    objectives: [
      'Menjelaskan konsep basis data relasional berbentuk tabel berisi baris (record) dan kolom (field).',
      'Menulis perintah dasar SQL: DDL (CREATE) dan DML (SELECT, INSERT, UPDATE, DELETE).',
      'Menangani data kosong (missing value) dan format tidak seragam sebelum membuat grafik.',
    ],
    summary:
      'Data adalah bahan bakar utama kecerdasan artifisial. Bab ini mengajarkan penyimpanan data terstruktur menggunakan basis data relasional, bahasa SQL dasar, dan pembersihan data.',
    sections: [
      {
        heading: '1. Konsep Dasar Basis Data Relasional',
        body: 'Basis data (database) menyimpan informasi terorganisasi supaya mudah diakses, dikelola, dan diperbarui. Dalam basis data relasional, data disimpan dalam tabel terdiri atas baris (record — mewakili satu entitas) dan kolom (field — mewakili atribut).',
        highlights: [
          'Setiap tabel sebaiknya memiliki pengenal unik seperti nis atau id_buku.',
          'Memisahkan entitas ke tabel berbeda mencegah pengulangan data berlebihan.',
          'DBMS menjaga keamanan dan keteraturan pembacaan data serentak.',
        ],
        caption: 'Struktur tabel relasional yang tersusun atas field (kolom) dan record (baris).',
      },
      {
        heading: '2. Operasi Dasar SQL: DDL dan DML',
        body: 'Structured Query Language (SQL) dipakai untuk berkomunikasi dengan DBMS. DDL seperti CREATE membentuk struktur tabel, sedangkan DML meliputi SELECT (membaca), INSERT (menambah), UPDATE (mengubah), dan DELETE (menghapus baris data).',
        highlights: [
          'Selalu sertakan klausa WHERE pada UPDATE dan DELETE agar tidak mengubah seluruh tabel.',
          'SELECT dapat dilengkapi filter WHERE dan pengurutan ORDER BY.',
          'Gunakan tipe data tepat saat menulis perintah CREATE TABLE.',
        ],
        caption: 'Lima perintah fundamental SQL: CREATE, SELECT, INSERT, UPDATE, dan DELETE.',
      },
      {
        heading: '3. Pembersihan Missing Value dan Visualisasi',
        body: 'Data mentah sering memiliki kekurangan seperti nilai kosong (missing value) atau format penulisan campur aduk. Setelah dibersihkan dengan hati-hati, data siap divisualisasikan menjadi grafik atau diagram agar pola utamanya terbaca jelas.',
        highlights: [
          'Periksa apakah nilai kosong sebaiknya diisi rata-rata, median, atau ditandai terpisah.',
          'Standarkan format tanggal dan satuan angka di seluruh baris.',
          'Pilih diagram batang atau garis sesuai sifat perbandingan data.',
        ],
        caption: 'Alur pengolahan dari data mentah berlubang menuju grafik informatif.',
      },
    ],
    concepts: [
      ['Record & Field', 'Baris mewakili satu data utuh (misal satu siswa) dan kolom mewakili jenis atributnya.'],
      ['SQL DDL & DML', 'Perintah pembuat struktur tabel (CREATE) serta pengelola isi baris (SELECT, INSERT, UPDATE, DELETE).'],
      ['Missing Value', 'Nilai yang hilang atau belum tercatat dalam suatu tabel data mentah.'],
    ],
    workedExample:
      'Contoh kueri SQL:\nCREATE TABLE siswa (nis INT, nama VARCHAR(80), kelas VARCHAR(10));\nINSERT INTO siswa VALUES (101, \'Rani\', \'X-1\');\nSELECT nama FROM siswa WHERE kelas = \'X-1\';',
    reflections: [
      'Mengapa mengetik DELETE FROM tabel tanpa WHERE sangat berbahaya pada basis data nyata?',
      'Bagaimana basis data perpustakaan lebih rapi dibanding menyimpan daftar pinjaman di chat grup?',
    ],
    practiceTask:
      'Rancang satu tabel SQL sederhana untuk mencatat buku bacaan kelas (4 kolom) lalu tulis masing-masing satu contoh perintah CREATE, INSERT, SELECT, UPDATE, dan DELETE.',
  },
  {
    id: 'kka_x_genap_bab3',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Cara Kerja KA & Prompt Engineering',
    theme: 'Machine Learning & KA Generatif',
    subtitle: 'Memahami pola belajar mesin pada rekomendasi/spam/wajah serta menyusun prompt jelas, spesifik, dan kontekstual.',
    minutes: 45,
    palette: 'purple',
    motif: 'ai_neural',
    eyebrow: 'KKA · Kelas X Genap',
    chips: ['Machine Learning', 'KA Generatif', 'Prompting'],
    objectives: [
      'Menjelaskan pengertian kecerdasan artifisial dan perbedaannya dengan program tradisional.',
      'Mengenali cara kerja machine learning pada rekomendasi video, filter spam, dan pengenalan wajah.',
      'Menerapkan prinsip prompt engineering yang jelas, spesifik, dan kontekstual pada KA generatif.',
    ],
    summary:
      'Bab ini mengupas inti kerja teknologi AI yang ditemui sehari-hari serta membekali siswa keterampilan menyusun instruksi (prompt) efektif untuk menghasilkan keluaran yang relevan.',
    sections: [
      {
        heading: '1. Apa Itu Kecerdasan Artifisial?',
        body: 'Kecerdasan Artifisial (KA) adalah cabang ilmu komputer yang berfokus merancang sistem mampu meniru aspek kecerdasan manusia: mengenali pola, memahami bahasa, belajar dari pengalaman data, serta membantu mengambil keputusan.',
        highlights: [
          'KA tidak memiliki kesadaran atau perasaan seperti manusia.',
          'Kemampuan utamanya berasal dari perhitungan statistik skala besar.',
          'Cakupannya meliputi teks, citra, audio, hingga kendali robotika.',
        ],
        caption: 'Ruang lingkup kecerdasan artifisial dari pengenalan pola hingga pendukung keputusan.',
      },
      {
        heading: '2. Cara Kerja Machine Learning',
        body: 'Berbeda dari program tradisional yang aturannya ditulis manual, machine learning melatih model menggunakan data dalam jumlah besar agar mesin menemukan pola sendiri. Contoh populernya mencakup sistem rekomendasi video, filter email spam, dan pengenalan wajah.',
        highlights: [
          'Makin bersih dan relevan data latih, makin baik performa prediksi.',
          'Filter spam membandingkan ciri kata dan tautan pesan mencurigakan.',
          'Sistem rekomendasi mempelajari riwayat interaksi pengguna sebelumnya.',
        ],
        caption: 'Tiga contoh akrab machine learning: rekomendasi, filter spam, dan pengenalan wajah.',
      },
      {
        heading: '3. KA Generatif dan Prompt Engineering',
        body: 'KA generatif sanggup menghasilkan teks, gambar, kode, maupun audio baru. Agar hasil keluaran akurat dan berguna, siswa mempraktikkan prompt engineering: menyusun instruksi yang jelas, spesifik, menyertakan konteks, dan format hasil yang diharapkan.',
        highlights: [
          'Prompt jelas memuat: tujuan tugas, audiens, konteks, dan batasan format.',
          'Berikan contoh keluaran singkat jika menginginkan gaya penulisan tertentu.',
          'Evaluasi dan perbaiki prompt secara bertahap bila hasil belum sesuai.',
        ],
        caption: 'Formula menyusun instruksi efektif pada perangkat KA generatif.',
      },
    ],
    concepts: [
      ['KA Generatif', 'Model AI yang mampu menciptakan konten baru berupa teks, gambar, kode, atau audio berdasarkan pola latih.'],
      ['Prompt Engineering', 'Keterampilan menyusun instruksi jelas, spesifik, dan kontekstual agar keluaran AI akurat.'],
      ['Filter Spam', 'Contoh klasifikasi ML yang memisahkan pesan sah dari pesan penipuan atau promosi sampah.'],
    ],
    workedExample:
      'Bandingkan prompt kurang spesifik ("Jelaskan osmosis") dengan prompt kontekstual ("Jelaskan proses osmosis untuk siswa kelas XI SMA dalam 3 poin sederhana beserta 1 contoh pada sayuran segar di dapur").',
    reflections: [
      'Mengapa dua orang yang mengetik pertanyaan berbeda pada KA generatif bisa memperoleh kualitas jawaban yang jauh berbeda?',
      'Sebutkan satu cara kamu memanfaatkan KA generatif untuk memahami pelajaran tanpa menyalin mentah.',
    ],
    practiceTask:
      'Tulis satu pasangan perbandingan prompt lemah dan prompt spesifik (dilengkapi peran, audiens, konteks, dan format) untuk satu topik mata pelajaran favoritmu.',
  },
  {
    id: 'kka_x_genap_bab4',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Literasi, Etika & Dampak KA',
    theme: 'Bias, Halusinasi, Privasi & Karier',
    subtitle: 'Mewaspadai halusinasi AI, menjaga NIK/alamat/kata sandi, menghormati hak cipta, dan menyiapkan karier masa depan.',
    minutes: 45,
    palette: 'rose',
    motif: 'ai_neural',
    eyebrow: 'KKA · Kelas X Genap',
    chips: ['Halusinasi KA', 'Privasi Data', 'Masa Depan'],
    objectives: [
      'Menjelaskan penyebab bias data dan fenomena halusinasi pada KA generatif.',
      'Melindungi data pribadi sensitif seperti NIK, alamat, dan kata sandi saat memakai platform AI publik.',
      'Menganalisis dampak otomatisasi AI terhadap perubahan karier dan kolaborasi manusia-mesin.',
    ],
    summary:
      'Penguasaan teknologi cerdas harus diimbangi tanggung jawab moral, kewaspadaan terhadap kekeliruan mesin (halusinasi), perlindungan privasi pribadi, serta kesiapan adaptasi karier.',
    sections: [
      {
        heading: '1. Bias Data dan Halusinasi KA',
        body: 'Bila data latih mengandung prasangka atau ketimpangan, keputusan KA bisa tidak adil (bias). Selain itu, KA generatif kadang memproduksi jawaban yang terdengar sangat meyakinkan padahal faktanya keliru (halusinasi), sehingga verifikasi silang wajib dilakukan.',
        highlights: [
          'Jangan pernah mengutip angka statistik atau nama buku dari AI tanpa mengecek sumber asli.',
          'Tanyakan rujukan utama dan cocokkan dengan buku teks resmi sekolah.',
          'Sadari keterbatasan pengetahuan model pada isu sangat lokal atau terbaru.',
        ],
        caption: 'Dua keterbatasan utama KA: ketidakadilan bias data dan informasi keliru (halusinasi).',
      },
      {
        heading: '2. Privasi Data, Keamanan, dan Hak Cipta',
        body: 'Platform KA publik berpotensi menyimpan riwayat percakapan pengguna. Oleh karena itu, dilarang keras memasukkan data sensitif seperti NIK, alamat rumah lengkap, foto KTP, maupun kata sandi. Hormati pula HAKI agar terhindar dari plagiarisme.',
        highlights: [
          'Anonimkan nama atau data pribadi sebelum meminta bantuan merangkum catatan.',
          'Pahami kebijakan privasi setiap aplikasi sebelum mengunggah dokumen sekolah.',
          'Gunakan hasil AI sebagai bahan olah lanjut, bukan salin-tempel langsung.',
        ],
        caption: 'Melindungi identitas pribadi dan etika hak cipta di platform AI publik.',
      },
      {
        heading: '3. Dampak Sosial dan Masa Depan Karier',
        body: 'Perkembangan KA mengotomatisasi tugas rutin berulang, namun di saat bersamaan melahirkan profesi dan peluang baru yang menuntut kolaborasi kreativitas manusia, empati sosial, serta kecakapan mengendalikan teknologi.',
        highlights: [
          'Profesi yang memadukan keahlian bidang, komunikasi, dan literasi AI terus bertumbuh.',
          'Empati, kepemimpinan, dan pertimbangan moral tetap menjadi keunggulan manusia.',
          'Belajar lintas disiplin menjadi strategi paling aman menghadapi perubahan cepat.',
        ],
        caption: 'Kolaborasi manusia dan kecerdasan artifisial dalam membentuk masa depan dunia kerja.',
      },
    ],
    concepts: [
      ['Halusinasi KA', 'Kondisi ketika KA generatif menghasilkan pernyataan keliru namun tersusun seolah meyakinkan.'],
      ['Data Pribadi Sensitif', 'Informasi rahasia seperti NIK, kata sandi, alamat lengkap, atau data keuangan yang wajib dilindungi.'],
      ['Otomatisasi', 'Pengambilalihan pekerjaan berulang tertentu oleh sistem cerdas atau perangkat lunak.'],
    ],
    workedExample:
      'Pemeriksaan privasi: alih-alih menempelkan daftar nilai lengkap berisi NISN dan nama asli siswa ke chatbot publik, hapus kolom identitas terlebih dahulu agar hanya angka anonim yang diproses.',
    reflections: [
      'Pernahkah kamu menemukan jawaban AI yang terdengar pintar namun ternyata salah? Bagaimana cara kamu mengetahuinya?',
      'Keterampilan manusia apa yang menurutmu paling sulit digantikan oleh kecerdasan artifisial?',
    ],
    practiceTask:
      'Buat daftar periksa 5 aturan aman menggunakan KA generatif untuk ditempel pada papan informasi kelasmu.',
  },

  // --- KELAS XI GANJIL (5 buku) ---
  {
    id: 'kka_xi_ganjil_bab1',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Berpikir Komputasional Tingkat Lanjut',
    theme: 'Analisis & Prediksi Kompleks',
    subtitle: 'Menerapkan dekomposisi, abstraksi, pengenalan pola, dan algoritma untuk analisis serta prediksi masalah nyata.',
    minutes: 45,
    palette: 'indigo',
    motif: 'ai_data',
    eyebrow: 'KKA · Kelas XI Ganjil',
    chips: ['Dekomposisi Lanjut', 'Pola Kompleks', 'Prediksi'],
    objectives: [
      'Memecahkan masalah kompleks di lingkungan sekitar menggunakan strategi berpikir komputasional terpadu.',
      'Mengubah masalah terbuka menjadi model input, aturan proses, dan indikator prediksi terukur.',
      'Mengevaluasi efisiensi serta batasan solusi algoritmik yang dirancang.',
    ],
    summary:
      'Pada kelas XI, berpikir komputasional naik tingkat dari soal teka-teki sederhana menuju analisis masalah lingkungan nyata untuk menghasilkan model prediksi dan solusi algoritmik.',
    sections: [
      {
        heading: '1. Dekomposisi Masalah Dunia Nyata',
        body: 'Persoalan nyata seperti kemacetan, pengelolaan sampah sekolah, atau jadwal irigasi dipecah menjadi sub-masalah independen: pengumpulan fakta, identifikasi hambatan utama, perancangan aturan keputusan, serta evaluasi dampak.',
        highlights: [
          'Pisahkan gejala permukaan dari akar penyebab masalah.',
          'Fokuskan solusi awal pada satu sub-masalah yang paling berdampak besar.',
          'Dokumentasikan asumsi agar solusi mudah ditinjau ulang bersama tim.',
        ],
        caption: 'Membedah persoalan terbuka lingkungan sekitar menjadi modul kecil yang terukur.',
      },
      {
        heading: '2. Pengenalan Pola untuk Prediksi',
        body: 'Dengan mengamati data historis (misalnya pola konsumsi listrik mingguan atau jumlah kunjungan perpustakaan), siswa membangun perkiraan tren sederhana yang membantu perencanaan lebih tepat.',
        highlights: [
          'Bandingkan pola musiman (misal pekan ujian vs pekan biasa).',
          'Satu kejadian luar biasa tidak boleh langsung dijadikan patokan umum.',
          'Uji ketepatan perkiraan dengan data pekan berikutnya.',
        ],
        caption: 'Memanfaatkan konsistensi pola masa lalu untuk menyusun prediksi masuk akal.',
      },
      {
        heading: '3. Abstraksi dan Desain Solusi Algoritmik',
        body: 'Model yang baik menyederhanakan kompleksitas dunia nyata tanpa menghilangkan variabel penentu. Algoritma akhir disusun jelas sehingga dapat diimplementasikan dengan spreadsheet, Python, maupun alur layanan.',
        highlights: [
          'Pilih hanya 3–5 variabel paling berpengaruh pada tahap awal.',
          'Cantumkan kondisi pengecualian agar sistem tetap tangguh.',
          'Evaluasi apakah solusi hemat waktu dan mudah dipakai warga sekolah.',
        ],
        caption: 'Menjembatani abstraksi masalah dengan desain algoritma yang siap diterapkan.',
      },
    ],
    concepts: [
      ['Analisis Prediktif', 'Penggunaan pola data masa lalu dan algoritma untuk memperkirakan kejadian mendatang.'],
      ['Asumsi Model', 'Anggapan penyederhanaan yang ditetapkan saat memodelkan persoalan dunia nyata.'],
      ['Sub-Masalah', 'Bagian lebih kecil hasil dekomposisi persoalan besar agar mudah dipecahkan.'],
    ],
    workedExample:
      'Studi kantin sekolah: pecah masalah antrean menjadi (a) waktu tunggu pesan, (b) waktu bayar, (c) menu favorit jam istirahat. Pola menunjukkan 70% transaksi terjadi dalam 10 menit pertama sehingga solusi pra-pesan meringankan antrean.',
    reflections: [
      'Mengapa menyederhanakan masalah lewat abstraksi perlu dilakukan secara hati-hati?',
      'Bagaimana cara memastikan prediksi sederhana kita tetap adil terhadap kelompok pengguna berbeda?',
    ],
    practiceTask:
      'Pilih satu masalah kecil di sekolah, lakukan dekomposisi menjadi 4 sub-masalah, lalu tulis 3 variabel data utama untuk memprediksi atau memperbaikinya.',
  },
  {
    id: 'kka_xi_ganjil_bab2',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Literasi Digital & Kolaborasi Konten',
    theme: 'Produksi, Editing & Reputasi Daring',
    subtitle: 'Mengolah teks, gambar, audio, dan video berbantuan AI secara kolaboratif dengan menjaga keamanan siber dan reputasi.',
    minutes: 45,
    palette: 'purple',
    motif: 'info_network',
    eyebrow: 'KKA · Kelas XI Ganjil',
    chips: ['Produksi Media', 'Kolaborasi AI', 'Reputasi Daring'],
    objectives: [
      'Merancang produksi dan editing konten multi-format (teks, gambar, audio, video) secara kolaboratif.',
      'Memanfaatkan alat bantu AI secara etis untuk meningkatkan mutu diseminasi informasi.',
      'Menjaga keamanan siber dan reputasi daring saat mempublikasikan karya digital.',
    ],
    summary:
      'Penguasaan konten digital tingkat lanjut menuntut siswa mampu merancang, menyunting, dan menyebarkan karya bernilai edukatif bersama tim tanpa mengorbankan keamanan maupun etika.',
    sections: [
      {
        heading: '1. Produksi dan Editing Konten Multi-Format',
        body: 'Karya informasi modern memadukan kekuatan teks ringkas, ilustrasi tajam, audio jernih, dan video pendek. Kolaborasi tim memanfaatkan pembagian tugas penulis naskah, penyunting visual, pengisi suara, serta pemeriksa fakta.',
        highlights: [
          'Tentukan satu pesan utama sebelum mulai merekam atau mendesain.',
          'Gunakan berkas beresolusi sesuai kebutuhan agar cepat dimuat di ponsel.',
          'Pastikan seluruh font, foto, dan musik bebas pelanggaran hak cipta.',
        ],
        caption: 'Integrasi teks, gambar, audio, dan video dalam ekosistem produksi konten tim.',
      },
      {
        heading: '2. Kolaborasi dengan Perangkat AI',
        body: 'Perangkat kecerdasan artifisial dapat mempercepat pembuatan kerangka naskah, transkripsi takarir (subtitle), hingga perbaikan kebisingan audio. Meski demikian, keputusan akhir editorial dan verifikasi fakta tetap berada di tangan tim.',
        highlights: [
          'Periksa kembali takarir otomatis untuk istilah lokal atau nama daerah.',
          'Beri penanda jujur bila suatu aset visual merupakan buatan AI.',
          'Selaraskan gaya bahasa dengan budaya santun pelajar Indonesia.',
        ],
        caption: 'Pemanfaatan AI sebagai asisten kreatif tanpa menggantikan kontrol editorial manusia.',
      },
      {
        heading: '3. Keamanan Siber dan Reputasi Daring',
        body: 'Setiap publikasi digital membentuk rekam jejak jangka panjang yang dapat dilihat kampus maupun calon pemberi kerja. Terapkan verifikasi izin tayang, lindungi akun kreator dengan 2FA, dan kelola komentar dengan bijak.',
        highlights: [
          'Minta persetujuan teman sebelum mengunggah foto atau video mereka.',
          'Hindari memperlihatkan lokasi sensitif atau atribut identitas pribadi secara utuh.',
          'Gunakan kata sandi pengelola kanal yang berbeda dari akun pribadi.',
        ],
        caption: 'Menjaga jejak reputasi positif dan keamanan akun pada tahap diseminasi karya.',
      },
    ],
    concepts: [
      ['Diseminasi Konten', 'Penyebaran karya informasi ke audiens sasaran melalui saluran digital yang tepat.'],
      ['Reputasi Daring', 'Citra dan kredibilitas seseorang atau tim yang terbentuk dari jejak unggahan di internet.'],
      ['Takarir (Subtitle)', 'Teks terjemahan atau transkrip audio pada video untuk meningkatkan keterbacaan dan aksesibilitas.'],
    ],
    workedExample:
      'Alur tim produksi video edukasi 90 detik: riset fakta → skrip 3 bagian (pembuka-isi-ajak aksi) → rekam & edit audio/visual → cek hak cipta & persetujuan wajah → unggah dengan takarir rapi.',
    reflections: [
      'Mengapa kita perlu meminta izin teman sebelum mempublikasikan wajahnya dalam konten publik?',
      'Konten edukatif apa dari sekolah kita yang layak disebarluaskan kepada masyarakat?',
    ],
    practiceTask:
      'Susun storyboard 6 panel untuk kampanye digital bertema "Karya Cerdas & Aman di Dunia Maya" lengkap dengan catatan pembagian peran tim.',
  },
  {
    id: 'kka_xi_ganjil_bab3',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Struktur Data Lanjut: Tree & Graph',
    theme: 'Hierarki & Jaringan Relasi',
    subtitle: 'Memodelkan relasi non-linear kompleks seperti struktur organisasi, folder, dan peta jaringan memakai tree dan graph.',
    minutes: 50,
    palette: 'teal',
    motif: 'info_code',
    eyebrow: 'KKA · Kelas XI Ganjil',
    chips: ['Tree Hierarki', 'Graph Jaringan', 'Non-Linear'],
    objectives: [
      'Membedakan struktur data linear (array/stack/queue) dengan non-linear (tree dan graph).',
      'Menjelaskan istilah dasar tree: root, parent, child, dan leaf.',
      'Memodelkan relasi kompleks seperti pertemanan atau jalur transportasi menggunakan graph.',
    ],
    summary:
      'Tidak semua data tersusun berurutan lurus. Struktur data non-linear seperti pohon (tree) dan graf (graph) memampukan komputer merepresentasikan hierarki dan jaringan relasi kompleks.',
    sections: [
      {
        heading: '1. Dari Linear Menuju Non-Linear',
        body: 'Array, stack, dan queue menyusun elemen dalam satu garis berurutan. Sebaliknya, tree dan graph mengizinkan satu elemen terhubung ke banyak cabang sekaligus sehingga cocok memodelkan struktur dunia nyata yang kompleks.',
        highlights: [
          'Tree tidak memiliki siklus tertutup (setiap anak punya satu induk).',
          'Graph bebas membentuk hubungan melingkar antar banyak simpul.',
          'Pemilihan struktur tepat mempercepat pencarian dan navigasi data.',
        ],
        caption: 'Perbedaan keterhubungan bercabang pada struktur data tree dan graph.',
      },
      {
        heading: '2. Tree: Struktur Data Hierarkis',
        body: 'Tree bermula dari satu simpul puncak bernama root (akar), bercabang ke simpul anak (child) melalui simpul induk (parent), hingga berhenti pada daun (leaf) yang tidak memiliki cabang. Contoh nyatanya adalah folder komputer, bagan OSIS, dan HTML DOM.',
        highlights: [
          'Binary tree membatasi setiap simpul induk maksimal punya dua anak.',
          'Kedalaman tree menentukan seberapa cepat pencarian hierarki dilakukan.',
          'Penelusuran tree sangat cocok memanfaatkan teknik rekursi.',
        ],
        caption: 'Anatomi pohon data: root, parent, child, cabang, dan leaf.',
      },
      {
        heading: '3. Graph: Jaringan Relasi Bebas',
        body: 'Graph tersusun dari himpunan simpul (vertices/nodes) dan sisi penghubung (edges). Graph dapat berarah (directed, misalnya mengikuti akun media sosial) maupun tak berarah (undirected, misalnya jalur dua arah antarkota).',
        highlights: [
          'Graph dapat direpresentasikan memakai matriks ketetanggaan atau daftar ketetanggaan.',
          'Algoritma traversal seperti BFS dan DFS dipakai menelusuri seluruh simpul.',
          'Media sosial, sistem rekomendasi, dan jaringan internet semuanya bertumpu pada graph.',
        ],
        caption: 'Perbedaan graph berarah dan tak berarah dalam memodelkan hubungan jaringan.',
      },
    ],
    concepts: [
      ['Root & Leaf', 'Simpul puncak awal pada sebuah tree (root) dan simpul ujung tanpa cabang anak (leaf).'],
      ['Directed Graph', 'Graf dengan sisi berarah satu tujuan sehingga hubungan A→B tidak selalu berarti B→A.'],
      ['Traversal', 'Proses mengunjungi setiap simpul di dalam tree atau graph secara sistematis.'],
    ],
    workedExample:
      'Representasi daftar ketetanggaan graph pertemanan:\nA: [B, C]\nB: [A, D]\nC: [A]\nD: [B]\nTerlihat A terhubung langsung dengan B dan C, sedangkan D hanya terhubung ke B.',
    reflections: [
      'Berikan satu contoh struktur hierarki di sekolah yang lebih tepat dimodelkan dengan tree daripada array!',
      'Mengapa fitur "teman yang mungkin Anda kenal" membutuhkan struktur data graph?',
    ],
    practiceTask:
      'Gambarlah satu tree struktur folder proyek sekolahmu (minimal 3 tingkat) dan satu graph tak berarah 5 kota di Provinsi Lampung.',
  },
  {
    id: 'kka_xi_ganjil_bab4',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'PBO (OOP) & Aplikasi Interaktif',
    theme: 'Class, Objek, Enkapsulasi & GUI',
    subtitle: 'Merancang cetak biru class, membuat objek, melindungi data dengan enkapsulasi, serta membangun antarmuka GUI/web.',
    minutes: 55,
    palette: 'blue',
    motif: 'info_code',
    eyebrow: 'KKA · Kelas XI Ganjil',
    chips: ['Class & Objek', 'Enkapsulasi', 'GUI / Web'],
    objectives: [
      'Menjelaskan konsep dasar Pemrograman Berorientasi Objek (OOP): class, objek, atribut, dan method.',
      'Menerapkan prinsip enkapsulasi untuk menjaga keutuhan data internal objek.',
      'Menghubungkan logika OOP dengan pengembangan antarmuka interaktif (GUI Python atau web responsif).',
    ],
    summary:
      'Pemrograman Berorientasi Objek (PBO/OOP) menata kode berskala besar agar meniru objek nyata melalui cetak biru class, pengemasan atribut-perilaku, dan perlindungan data enkapsulasi.',
    sections: [
      {
        heading: '1. Class, Objek, Atribut, dan Method',
        body: 'Class ibarat cetakan rumah, sedangkan objek adalah rumah nyata yang dibuat darinya. Setiap objek memiliki atribut (data ciri seperti nama dan saldo) serta method (fungsi aksi seperti setor atau tampilkan info).',
        highlights: [
          'Satu class dapat melahirkan banyak objek dengan nilai atribut berbeda.',
          'Di Python, metode __init__ menginisialisasi atribut saat objek dibuat.',
          'Desain OOP membuat kode jauh lebih terstruktur untuk aplikasi besar.',
        ],
        caption: 'Hubungan cetak biru class dengan objek-objek nyata beserta atribut dan method-nya.',
      },
      {
        heading: '2. Enkapsulasi dan Keamanan State',
        body: 'Enkapsulasi membungkus data dan perilaku dalam satu unit class sekaligus membatasi akses langsung ke atribut sensitif agar hanya dapat diubah lewat method tervalidasi (misalnya mencegah saldo tabungan menjadi negatif).',
        highlights: [
          'Gunakan method khusus untuk memeriksa syarat sebelum mengubah data.',
          'Enkapsulasi mencegah bagian kode lain merusak isi objek secara tak sengaja.',
          'Prinsip ini menyederhanakan perawatan perangkat lunak tim.',
        ],
        caption: 'Melindungi integritas data internal objek melalui antarmuka method yang tervalidasi.',
      },
      {
        heading: '3. Antarmuka Grafis (GUI) & Web Responsif',
        body: 'Agar nyaman digunakan masyarakat luas, objek-objek backend dihubungkan ke antarmuka interaktif—baik jendela GUI Python (misalnya Tkinter) maupun halaman web responsif yang rapi dibuka pada layar ponsel maupun laptop.',
        highlights: [
          'Pisahkan logika bisnis OOP dari tampilan tombol dan warna.',
          'Tombol, kotak input, dan label responsif meminimalkan kesalahan pengguna.',
          'Uji tampilan antarmuka pada ukuran layar sempit dan lebar.',
        ],
        caption: 'Integrasi logika objek OOP dengan antarmuka pengguna GUI maupun web responsif.',
      },
    ],
    concepts: [
      ['Class & Objek', 'Cetak biru rancangan (class) dan wujud instan nyatanya (objek) dalam pemrograman berorientasi objek.'],
      ['Enkapsulasi', 'Pengemasan data dan method serta pembatasan akses langsung guna menjaga konsistensi state objek.'],
      ['GUI (Graphical User Interface)', 'Antarmuka visual berbasis tombol, ikon, dan formulir agar pengguna mudah berinteraksi.'],
    ],
    workedExample:
      'Contoh class Python:\nclass Buku:\n    def __init__(self, judul, tersedia=True):\n        self.judul = judul\n        self._tersedia = tersedia\n    def pinjam(self):\n        if self._tersedia:\n            self._tersedia = False\n            return "Berhasil dipinjam"\n        return "Sedang dipinjam"',
    reflections: [
      'Mengapa kita sebaiknya tidak membiarkan kode luar langsung mengubah nilai atribut saldo tanpa validasi?',
      'Sebutkan 3 atribut dan 2 method yang tepat jika kamu membuat class SiswaSMAN2.',
    ],
    practiceTask:
      'Tuliskan rancangan class Python untuk mencatat anggota klub ekstrakurikuler (minimal 3 atribut dan 2 method tervalidasi) beserta sketsa formulir antarmukanya.',
  },
  {
    id: 'kka_xi_ganjil_bab5',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 5,
    field: 'Bab 5',
    title: 'Fondasi Integrasi Data & KA',
    theme: 'Engineering Process, Encoding & NLP',
    subtitle: 'Menyiapkan data encoding, siklus rekayasa sistem, serta pengantar pemodelan ML dan pemrosesan bahasa alami (NLP).',
    minutes: 50,
    palette: 'amber',
    motif: 'ai_data',
    eyebrow: 'KKA · Kelas XI Ganjil',
    chips: ['Data Encoding', 'Engineering', 'Pengantar NLP'],
    objectives: [
      'Menjelaskan tahapan rekayasa proses (engineering process) dalam membangun sistem data.',
      'Menerapkan pengodean data (data encoding) agar kategori teks dapat dibaca model matematika.',
      'Mengenal ruang lingkup pemodelan machine learning dan pemrosesan bahasa alami (NLP).',
    ],
    summary:
      'Sebelum melatih model cerdas, komputer membutuhkan data yang telah diubah ke bentuk numerik terstruktur lewat data encoding dalam alur engineering process yang disiplin.',
    sections: [
      {
        heading: '1. Siklus Rekayasa Proses (Engineering Process)',
        body: 'Pengembangan sistem data berjalan berulang: merumuskan kebutuhan masalah, merancang alur data, membangun prototipe, mengevaluasi performa, lalu menyempurnakan berdasarkan masukan lapangan.',
        highlights: [
          'Pendekatan terstruktur mencegah pembuatan model rumit yang tidak dibutuhkan.',
          'Catat parameter eksperimen agar hasil dapat diulang secara jujur.',
          'Validasi setiap perubahan pada data uji terpisah.',
        ],
        caption: 'Alur berulang engineering process dalam menyiapkan sistem kecerdasan artifisial.',
      },
      {
        heading: '2. Pengodean Data (Data Encoding)',
        body: 'Algoritma AI hanya mengerti angka, bukan kata seperti "Pagi" atau "Sore". Data encoding menerjemahkan kategori teks ke format numerik, misalnya Label Encoding (angka berurutan) atau One-Hot Encoding (kolom biner 0 dan 1).',
        highlights: [
          'One-Hot Encoding mencegah model mengira satu kategori "lebih besar" dari lainnya.',
          'Teks panjang pun dipecah menjadi token angka sebelum diproses.',
          'Pengodean yang salah dapat membiaskan prediksi secara serius.',
        ],
        caption: 'Transformasi label kategori menjadi angka biner agar siap dibaca algoritma ML.',
      },
      {
        heading: '3. Pengantar Machine Learning dan NLP',
        body: 'Fondasi encoding membuka jalan ke dua cabang utama AI: pemodelan machine learning (prediksi angka maupun klasifikasi kategori) dan Natural Language Processing (NLP) yang memampukan mesin memahami, menerjemahkan, serta meringkas bahasa manusia.',
        highlights: [
          'Contoh NLP: analisis sentimen ulasan, chatbot layanan, dan koreksi ejaan.',
          'Bahasa daerah atau slang memerlukan korpus data khusus agar dipahami baik.',
          'Uji coba tetap mempertimbangkan konteks budaya pengguna.',
        ],
        caption: 'Peralihan dari data terenkode menuju model prediksi dan pemahaman bahasa (NLP).',
      },
    ],
    concepts: [
      ['Data Encoding', 'Proses mengubah data kategorikal atau teks menjadi angka agar dapat diproses algoritma AI.'],
      ['One-Hot Encoding', 'Teknik mengubah tiap kategori menjadi kolom biner terpisah bernilai 0 atau 1.'],
      ['NLP', 'Natural Language Processing, cabang AI yang mengolah dan memahami bahasa tulis maupun lisan manusia.'],
    ],
    workedExample:
      'One-Hot Encoding cuaca:\n- Cerah → [1, 0, 0]\n- Berawan → [0, 1, 0]\n- Hujan → [0, 0, 1]\nSetiap kategori berdiri setara tanpa urutan bobot semu.',
    reflections: [
      'Mengapa menomori "Merah=1, Kuning=2, Hijau=3" bisa menyesatkan model klasifikasi tertentu?',
      'Aplikasi NLP apa yang menurutmu paling bermanfaat untuk pelestarian Bahasa Lampung?',
    ],
    practiceTask:
      'Ubah satu tabel mini 4 baris dengan kolom kategori (misal jenis ekstrakurikuler) menjadi format One-Hot Encoding.',
  },

  // --- KELAS XI GENAP (3 buku — Bab 4, 5, 6 sesuai PDF hal. 85) ---
  {
    id: 'kka_xi_genap_bab4',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Data Encoding & Integrasi Basis Data',
    theme: 'Representasi Data & Mahadata',
    subtitle: 'Mendalami pengodean data, konsep dasar mahadata (big data), serta menghubungkan basis data ke aplikasi.',
    minutes: 50,
    palette: 'amber',
    motif: 'ai_data',
    eyebrow: 'KKA · Kelas XI Genap',
    chips: ['Encoding', 'Konsep Big Data', 'Integrasi DB'],
    objectives: [
      'Menerapkan teknik representasi dan pengodean data yang tepat untuk aplikasi maupun model AI.',
      'Menjelaskan karakteristik awal mahadata (big data) dan kebutuhannya dibanding tabel biasa.',
      'Mengintegrasikan aplikasi perangkat lunak dengan penyimpanan basis data secara konsisten.',
    ],
    summary:
      'Bab 4 semester genap memperdalam jembatan antara data yang tersimpan aman di basis data, teknik pengodean numerik, serta pengenalan skala mahadata untuk aplikasi modern.',
    sections: [
      {
        heading: '1. Representasi dan Pengodean Data Terstruktur',
        body: 'Data dapat berwujud teks, angka, gambar piksel, maupun gelombang suara. Pengodean konsisten (UTF-8 untuk teks, format ISO untuk tanggal, dan normalisasi rentang angka) menjamin data bebas benturan lintas sistem.',
        highlights: [
          'Normalisasi menyetarakan skala data seperti gaji (jutaan) dan usia (puluhan).',
          'Encoding karakter konsisten mencegah munculnya simbol rusak pada nama orang.',
          'Dokumentasikan kamus data agar anggota tim tahu arti tiap kolom.',
        ],
        caption: 'Standarisasi format dan normalisasi data untuk menjamin interoperabilitas sistem.',
      },
      {
        heading: '2. Pengenalan Konsep Mahadata (Big Data)',
        body: 'Ketika ukuran data melampaui kapasitas satu komputer biasa karena aliran sensor, transaksi, dan media sosial yang deras, muncul kebutuhan teknologi mahadata (big data) yang mampu menyimpan dan menganalisis secara terdistribusi.',
        highlights: [
          'Data modern tidak hanya berupa tabel rapi, tetapi juga foto, suara, dan log klik.',
          'Kecepatan aliran data menuntut pemrosesan cepat atau mendekati waktu nyata.',
          'Ukuran besar baru bernilai bila menghasilkan wawasan akurat dan bermanfaat.',
        ],
        caption: 'Transisi dari basis data skala sekolah menuju ekosistem mahadata terdistribusi.',
      },
      {
        heading: '3. Integrasi Basis Data ke dalam Aplikasi',
        body: 'Aplikasi tidak menyimpan data penting hanya di memori sementara, melainkan membaca dan menulis ke basis data melalui konektor resmi atau antarmuka API dengan parameter kueri aman.',
        highlights: [
          'Gunakan kueri berparameter untuk mencegah celah keamanan SQL injection.',
          'Tangani kondisi gagal koneksi agar aplikasi menampilkan pesan ramah pengguna.',
          'Pisahkan kredensial basis data di sisi server, bukan di kode tampilan publik.',
        ],
        caption: 'Alur aman koneksi aplikasi → lapisan API/server → basis data.',
      },
    ],
    concepts: [
      ['Normalisasi Data', 'Penyetaraan rentang nilai angka agar tidak ada satu kolom yang mendominasi perhitungan model.'],
      ['Mahadata (Big Data)', 'Kumpulan data bervolume raksasa, cepat berubah, dan beragam format yang butuh pengolahan khusus.'],
      ['SQL Injection', 'Serangan yang menyisipkan perintah SQL berbahaya lewat input pengguna yang tidak divalidasi.'],
    ],
    workedExample:
      'Kueri berparameter aman: alih-alih menggabung teks input pengguna langsung ke string SQL, kirim perintah SELECT * FROM buku WHERE judul = ? dengan nilai input sebagai parameter terpisah.',
    reflections: [
      'Apa risikonya jika sebuah aplikasi langsung menyimpan data transaksi hanya di variabel RAM?',
      'Mengapa normalisasi penting saat membandingkan tinggi badan dalam cm dan massa dalam kg?',
    ],
    practiceTask:
      'Buat kamus data 5 kolom untuk aplikasi peminjaman alat laboratorium lengkap dengan tipe data, contoh nilai, dan aturan validasinya.',
  },
  {
    id: 'kka_xi_genap_bab5',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 5,
    field: 'Bab 5',
    title: 'Literasi & Etika KA Lanjutan',
    theme: 'Transparansi, Bias & Keamanan Siber',
    subtitle: 'Mengkritisi cara kerja algoritma cerdas, mencegah bias data, menjaga privasi pengguna, dan etika AI.',
    minutes: 45,
    palette: 'purple',
    motif: 'ai_neural',
    eyebrow: 'KKA · Kelas XI Genap',
    chips: ['Cara Kerja AI', 'Anti-Bias', 'Privasi Siber'],
    objectives: [
      'Menganalisis cara kerja algoritma kecerdasan artifisial dalam mengambil rekomendasi atau klasifikasi.',
      'Mengevaluasi risiko bias data, ancaman keamanan siber, dan kebocoran privasi.',
      'Merumuskan prinsip tanggung jawab etis pengembang maupun pengguna teknologi AI.',
    ],
    summary:
      'Bab 5 mengajak siswa meninjau AI tidak hanya sebagai pengguna, melainkan calon perancang yang bertanggung jawab atas keamanan, keadilan, dan privasi masyarakat.',
    sections: [
      {
        heading: '1. Membongkar Cara Kerja Algoritma Cerdas',
        body: 'Sistem AI menghasilkan keputusan berdasarkan korelasi statistik dari fitur masukan. Memahami batas model—termasuk kapan model bisa keliru karena data baru berada di luar pola latih—mencegah ketergantungan buta.',
        highlights: [
          'Model prediksi bekerja berbasis probabilitas, bukan kepastian mutlak 100%.',
          'Pengujian lapangan perlu mencakup beragam skenario dan kelompok pengguna.',
          'Catat kesalahan terburuk model agar perbaikan fokus pada titik lemahnya.',
        ],
        caption: 'Evaluasi kritis cara kerja model prediksi beserta batas keakuratannya.',
      },
      {
        heading: '2. Bias Data, Privasi, dan Keamanan Siber',
        body: 'Bias dapat menyusup saat pengambilan sampel tidak merata atau aturan penilaian masa lalu sudah tidak adil. Di sisi keamanan, sistem AI rentan terhadap pencurian data latih maupun manipulasi masukan (adversarial input).',
        highlights: [
          'Audit keterwakilan kelompok pada dataset sebelum model dilatih.',
          'Enkripsi data pengguna selama penyimpanan dan transmisi.',
          'Sediakan saluran bagi pengguna untuk mengoreksi keputusan mesin yang keliru.',
        ],
        caption: 'Tiga risiko utama sistem AI modern: bias keputusan, kebocoran privasi, dan manipulasi.',
      },
      {
        heading: '3. Tanggung Jawab Etis Penggunaan AI',
        body: 'Pengembang dan pengguna wajib menempatkan keselamatan, kejujuran, dan martabat manusia di atas kemudahan teknis. AI harus memperluas kemampuan manusia, bukan merugikan pihak yang rentan.',
        highlights: [
          'Jelas sampaikan kepada pengguna kapan mereka berinteraksi dengan bot AI.',
          'Tolak penggunaan AI untuk perundungan, pemalsuan suara, atau penipuan.',
          'Libatkan beragam pihak saat mengevaluasi dampak sosial produk cerdas.',
        ],
        caption: 'Etika sebagai pondasi agar inovasi AI tetap adil, transparan, dan aman.',
      },
    ],
    concepts: [
      ['Audit Bias', 'Pemeriksaan menyeluruh atas dataset dan keluaran model untuk mendeteksi ketidakadilan pada kelompok tertentu.'],
      ['Probabilitas Prediksi', 'Nilai peluang yang menunjukkan tingkat kepastian perhitungan AI terhadap suatu hasil.'],
      ['Adversarial Input', 'Masukan yang sengaja dimanipulasi halus agar mengecoh model kecerdasan artifisial.'],
    ],
    workedExample:
      'Kasus audit: sebuah sistem seleksi beasiswa otomatis dilatih dari data 10 tahun lalu yang didominasi satu wilayah. Audit bias menemukan siswa berprestasi dari daerah terpencil mendapat skor lebih rendah, sehingga model harus dikalibrasi ulang dan ditinjau panitia manusia.',
    reflections: [
      'Apakah keputusan penting seperti kelulusan atau layanan kesehatan boleh diserahkan 100% ke AI tanpa pengawas manusia?',
      'Bagaimana cara kamu menjelaskan arti transparansi AI dengan bahasa sederhana kepada orang tua?',
    ],
    practiceTask:
      'Pilih satu skenario pemakaian AI di sekolah atau layanan publik, lalu tulis 3 pertanyaan audit etika yang harus dijawab sebelum sistem tersebut diluncurkan.',
  },
  {
    id: 'kka_xi_genap_bab6',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 6,
    field: 'Bab 6',
    title: 'Rekayasa Sistem & Pengembangan Model KA',
    theme: 'OOP Lanjut, IoT & Model ML',
    subtitle: 'Memadukan siklus rekayasa, OOP lanjut, aplikasi IoT, dan pelatihan model machine learning sederhana.',
    minutes: 55,
    palette: 'emerald',
    motif: 'ai_neural',
    eyebrow: 'KKA · Kelas XI Genap',
    chips: ['OOP Lanjut', 'Aplikasi IoT', 'Model ML'],
    objectives: [
      'Menerapkan siklus engineering process dari perumusan masalah hingga pengujian solusi.',
      'Mengintegrasikan pemrograman OOP tingkat lanjut dengan sistem kompleks atau perangkat IoT.',
      'Membangun dan melatih model machine learning sederhana untuk memecahkan masalah nyata di masyarakat.',
    ],
    summary:
      'Bab 6 menyatukan seluruh kemampuan kelas XI ke dalam pengembangan prototipe cerdas yang menggabungkan OOP, sensor/IoT, serta model machine learning sederhana.',
    sections: [
      {
        heading: '1. Siklus Rekayasa dan OOP Tingkat Lanjut',
        body: 'Pengembangan aplikasi cerdas memisahkan modul pengambil data, pengolah model AI, dan tampilan antarmuka dalam class yang rapi sehingga tiap bagian mudah diganti atau diperbarui tanpa merusak keseluruhan sistem.',
        highlights: [
          'Pewarisan (inheritance) membantu berbagi sifat umum antar beberapa class serupa.',
          'Uji tiap modul terpisah (unit test) sebelum digabungkan bersama.',
          'Gunakan penamaan berkas dan riwayat revisi yang teratur.',
        ],
        caption: 'Arsitektur modular OOP yang menjaga sistem kompleks tetap mudah dirawat.',
      },
      {
        heading: '2. Melatih Model Machine Learning Sederhana',
        body: 'Alur pelatihan model mencakup: membagi data menjadi data latih (training) dan data uji (testing), memilih metode sesuai tujuan (klasifikasi/regresi), melatih model, lalu mengukur akurasinya pada data uji yang belum pernah dilihat.',
        highlights: [
          'Jangan menilai keakuratan model hanya dari data latihnya sendiri (hindari overfitting).',
          'Mulai dari model sederhana sebelum mencoba arsitektur yang sangat rumit.',
          'Visualisasikan kesalahan prediksi untuk menemukan pola data yang kurang.',
        ],
        caption: 'Pemisahan data latih dan uji untuk menilai kemampuan generalisasi model ML.',
      },
      {
        heading: '3. Menghubungkan Model dengan Aplikasi & IoT',
        body: 'Model terlatih baru bermanfaat bila ditanamkan ke produk nyata seperti aplikasi ponsel, dasbor web, atau perangkat IoT pemantau kelembapan lahan dan kualitas udara lokal.',
        highlights: [
          'Pastikan ukuran model cukup ringan untuk perangkat berdaya terbatas.',
          'Sediakan mekanisme pencatatan log agar perilaku di lapangan dapat dievaluasi.',
          'Uji bersama calon pengguna untuk menyempurnakan kemudahan pakai.',
        ],
        caption: 'Menghadirkan hasil riset ML menjadi layanan terpakai bagi masyarakat sekitar.',
      },
    ],
    concepts: [
      ['Training & Testing Data', 'Pembagian dataset menjadi data belajar model dan data terpisah untuk menguji ketepatannya.'],
      ['Overfitting', 'Kondisi ketika model terlalu menghafal data latih sehingga gagal memprediksi data baru dengan baik.'],
      ['Pewarisan (Inheritance)', 'Fitur OOP yang membolehkan class baru mewarisi atribut dan method dari class induk.'],
    ],
    workedExample:
      'Proyek klasifikasi daun sehat vs sakit: kumpulkan 100 foto seimbang → sisihkan 80 foto latih dan 20 foto uji → latih model visual sederhana → uji 20 foto baru → catat berapa yang tepat terklasifikasi.',
    reflections: [
      'Mengapa model yang mendapat skor 100% pada data latih belum tentu unggul di dunia nyata?',
      'Masalah lokal apa di sekitar kita yang paling terbantu oleh kombinasi sensor IoT dan ML sederhana?',
    ],
    practiceTask:
      'Susun desain sistem satu halaman (input data, proses pelatihan ML, pembagian train/test, dan bentuk keluaran aplikasi/IoT) untuk satu masalah komunitas.',
  },

  // --- KELAS XII GANJIL (4 buku) ---
  {
    id: 'kka_xii_ganjil_bab1',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'BK & Prediksi Berbasis Data',
    theme: 'Dekomposisi Industri & Pola',
    subtitle: 'Memecah persoalan kompleks masyarakat/industri dan merancang algoritma prediksi pola berbasis data.',
    minutes: 45,
    palette: 'indigo',
    motif: 'ai_data',
    eyebrow: 'KKA · Kelas XII Ganjil',
    chips: ['Skala Industri', 'Prediksi Data', 'Algoritma'],
    objectives: [
      'Mendekomposisi persoalan kompleks skala masyarakat maupun industri secara terstruktur.',
      'Merancang algoritma prediksi pola berbasis data historis dan variabel penentu.',
      'Mengevaluasi keandalan hasil prediksi beserta risiko ketidakpastiannya.',
    ],
    summary:
      'Memasuki kelas XII, siswa menerapkan berpikir komputasional pada masalah multi-variabel di dunia masyarakat dan industri untuk merancang prediksi yang bertanggung jawab.',
    sections: [
      {
        heading: '1. Dekomposisi Masalah Skala Industri',
        body: 'Berbagai tantangan nyata seperti rantai pasok pangan, pemetaan energi harian, maupun perkiraan stok produk dipecah menjadi aliran data masukan, batasan sumber daya, aturan optimasi, serta tolok ukur keberhasilan.',
        highlights: [
          'Identifikasi variabel yang dapat dikendalikan vs faktor luar seperti cuaca.',
          'Rumuskan pertanyaan bisnis atau sosial yang tajam sebelum memilih data.',
          'Libatkan perspektif pengguna agar indikator kinerja relevan.',
        ],
        caption: 'Menyederhanakan persoalan multi-variabel industri menjadi diagram blok terukur.',
      },
      {
        heading: '2. Merancang Algoritma Prediksi Pola',
        body: 'Algoritma prediksi mengolah deret waktu maupun hubungan antarvariabel untuk menghasilkan estimasi terarah. Validasi dilakukan dengan membandingkan nilai perkiraan terhadap realisasi sebenarnya (mengukur tingkat galat).',
        highlights: [
          'Semakin kecil rata-rata selisih prediksi, semakin andal model tersebut.',
          'Perbarui data secara berkala karena kebiasaan masyarakat terus berubah.',
          'Sertakan rentang perkiraan (estimasi bawah–atas) alih-alih satu angka kaku.',
        ],
        caption: 'Proses iteratif membangun, menguji galat, dan memperbarui model prediksi.',
      },
      {
        heading: '3. Pengambilan Keputusan di Bawah Ketidakpastian',
        body: 'Tidak ada model yang mampu meramal masa depan secara sempurna. Karena itu, pengambil keputusan menggabungkan saran algoritma dengan pertimbangan pengalaman manusia dan rencana cadangan.',
        highlights: [
          'Siapkan skenario alternatif bila kondisi berubah mendadak.',
          'Komunikasikan risiko secara jujur kepada pemangku kepentingan.',
          'Hindari menukar keselamatan demi sekadar efisiensi biaya sempit.',
        ],
        caption: 'Sinergi proyeksi kuantitatif data dan kebijaksanaan keputusan manusia.',
      },
    ],
    concepts: [
      ['Deret Waktu (Time Series)', 'Urutan data yang dicatat berdasarkan periode waktu teratur seperti harian atau bulanan.'],
      ['Galat Prediksi (Error)', 'Selisih antara nilai yang diperkirakan model dan nilai kenyataan di lapangan.'],
      ['Rantai Pasok', 'Alur perpindahan bahan baku, produksi, hingga distribusi barang kepada konsumen.'],
    ],
    workedExample:
      'Estimasi stok kantin: jika rata-rata permintaan roti hari Senin adalah 40 buah dengan variasi ±6 buah, siapkan sekitar 42–46 buah untuk meminimalkan kehabisan stok maupun sisa terbuang.',
    reflections: [
      'Mengapa rentang perkiraan (misal 40–46 unit) lebih jujur dibanding angka tunggal?',
      'Faktor tak terduga apa yang dapat mengacaukan prediksi penjualan di lingkungan sekolah?',
    ],
    practiceTask:
      'Amati satu data sederhana selama 1 minggu (misal pengunjung perpustakaan atau porsi menu kantin) lalu tulis perkiraan minggu depan beserta 2 faktor risikonya.',
  },
  {
    id: 'kka_xii_ganjil_bab2',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Produksi & Diseminasi Konten Lanjut',
    theme: 'Optimasi Aset & Antarmuka Cerdas',
    subtitle: 'Mengoptimalkan aset multimedia dan konten digital untuk mendukung antarmuka serta peluncuran aplikasi cerdas.',
    minutes: 45,
    palette: 'purple',
    motif: 'info_network',
    eyebrow: 'KKA · Kelas XII Ganjil',
    chips: ['Aset Digital', 'UI/UX', 'Diseminasi'],
    objectives: [
      'Mengoptimalkan ukuran, format, dan keterbacaan aset multimedia pada aplikasi digital.',
      'Merancang konten antarmuka yang mendukung pengalaman pengguna (UX) aplikasi cerdas.',
      'Menyusun strategi diseminasi konten edukasi maupun produk secara etis dan profesional.',
    ],
    summary:
      'Aplikasi cerdas tidak hanya kuat di sisi algoritma, tetapi juga membutuhkan optimasi aset digital, kejelasan bahasa antarmuka, dan strategi publikasi yang menarik serta ringan.',
    sections: [
      {
        heading: '1. Optimasi Aset Multimedia',
        body: 'Gambar, ikon vektor, audio, dan video harus dioptimalkan format serta ukurannya (misalnya SVG untuk ikon, WebP/JPEG terkompresi untuk foto) agar aplikasi cepat dimuat di perangkat siswa dengan kuota terbatas.',
        highlights: [
          'Aset vektor tetap tajam di layar ponsel maupun proyektor tanpa membengkakkan ukuran.',
          'Gunakan palet warna serasi dan kontras teks yang nyaman dibaca.',
          'Berikan teks alternatif (alt text) pada setiap gambar penting.',
        ],
        caption: 'Keseimbangan kualitas visual tinggi dan efisiensi ukuran aset digital.',
      },
      {
        heading: '2. Konten Digital untuk Antarmuka Aplikasi Cerdas',
        body: 'Pesan mikro pada tombol, panduan kosong (empty state), serta penjelasan hasil AI (mengapa sistem menyarankan hal tersebut) sangat menentukan rasa percaya dan kemudahan pengguna saat memakai aplikasi.',
        highlights: [
          'Gunakan kata kerja aktif dan singkat pada setiap label tombol.',
          'Tampilkan indikator proses yang tenang saat model sedang menganalisis.',
          'Sediakan penjelasan ramah apabila terjadi kesalahan jaringan.',
        ],
        caption: 'Peran microcopy dan tata letak jernih membangun kepercayaan pada aplikasi cerdas.',
      },
      {
        heading: '3. Diseminasi Profesional dan Portofolio',
        body: 'Publikasi hasil proyek dilakukan melalui landing page ringkas, video demo 2 menit, atau poster digital yang menyoroti masalah, solusi, hasil uji, serta cara pengguna mencoba karya.',
        highlights: [
          'Utamakan kejelasan manfaat nyata dibanding istilah teknis berlebihan.',
          'Cantumkan lisensi, nama anggota tim, dan sumber data yang dipakai.',
          'Terima ulasan pengguna sebagai bahan penyempurnaan versi berikutnya.',
        ],
        caption: 'Menampilkan karya teknologi secara komunikatif kepada masyarakat luas.',
      },
    ],
    concepts: [
      ['Optimasi Aset', 'Penyesuaian format dan kompresi gambar/media agar ringan dimuat namun tetap jernih.'],
      ['Microcopy', 'Teks pendek di dalam antarmuka (tombol, petunjuk, pesan galat) yang memandu interaksi pengguna.'],
      ['Aksesibilitas', 'Kemudahan penggunaan produk digital bagi beragam kondisi pengguna termasuk lewat teks alternatif.'],
    ],
    workedExample:
      'Perbaikan pesan galat: ubah "Error 500 JSON fail" menjadi "Maaf, analisis belum berhasil dimuat. Periksa koneksi internetmu lalu tekan Coba Lagi."',
    reflections: [
      'Mengapa kecepatan muat halaman sangat menentukan kenyamanan pengguna ponsel?',
      'Bagaimana microcopy yang jujur membantu pengguna memahami batas kerja fitur AI?',
    ],
    practiceTask:
      'Rancang lembar panduan aset digital untuk satu aplikasi sekolah: palet warna, format ikon/foto, 4 label tombol utama, dan 1 contoh pesan galat yang ramah.',
  },
  {
    id: 'kka_xii_ganjil_bab3',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Algoritma Lanjut, OOP & IoT',
    theme: 'Arsitektur Perangkat Lunak & Sensor',
    subtitle: 'Menerapkan OOP dan engineering process dalam merancang perangkat lunak kompleks maupun sistem IoT terhubung.',
    minutes: 55,
    palette: 'cyan',
    motif: 'info_code',
    eyebrow: 'KKA · Kelas XII Ganjil',
    chips: ['OOP Kompleks', 'Sistem IoT', 'Arsitektur'],
    objectives: [
      'Menerapkan prinsip OOP dan modularisasi untuk mengelola kode perangkat lunak berskala besar.',
      'Merancang keterhubungan perangkat IoT antara sensor, mikrokontroler, protokol komunikasi, dan server.',
      'Menerapkan pengujian keandalan serta penanganan gangguan koneksi pada sistem IoT.',
    ],
    summary:
      'Bab ini memperlihatkan bagaimana rekayasa perangkat lunak berorientasi objek bertemu dunia fisik melalui perangkat IoT yang memantau dan mengendalikan lingkungan secara cerdas.',
    sections: [
      {
        heading: '1. Arsitektur Perangkat Lunak dengan OOP',
        body: 'Saat aplikasi tumbuh besar, pemrograman berorientasi objek membagi tanggung jawab ke lapisan terpisah: model data, layanan pemroses algoritma, pengatur perangkat, dan antarmuka pengguna.',
        highlights: [
          'Pemisahan lapisan memudahkan pergantian sensor atau database di kemudian hari.',
          'Kontrak antarmuka (interface) memastikan antar modul berbicara dengan format sama.',
          'Dokumentasikan alur komunikasi antar-class menggunakan diagram sederhana.',
        ],
        caption: 'Pembagian tanggung jawab antar lapisan pada perangkat lunak modern.',
      },
      {
        heading: '2. Integrasi Sensor dan Sistem IoT',
        body: 'Sistem IoT merangkai node sensor (suhu, kelembapan, gas, jarak) dengan mikrokontroler pengirim data ke server melalui Wi-Fi, Bluetooth, atau jaringan hemat daya untuk ditampilkan dan dianalisis di aplikasi.',
        highlights: [
          'Perhatikan konsumsi baterai dan perlindungan fisik sensor di luar ruang.',
          'Gunakan format pertukaran data ringan seperti JSON.',
          'Tambahkan stempel waktu (timestamp) pada setiap pengiriman bacaan.',
        ],
        caption: 'Rantai kerja IoT: sensor fisik → mikrokontroler → jaringan → server & aplikasi.',
      },
      {
        heading: '3. Keandalan dan Penanganan Error',
        body: 'Perangkat lapangan dapat mengalami gangguan sinyal atau pembacaan sensor melonjak aneh. Engineering process memastikan sistem memiliki penyaring nilai ekstrem, antrean simpan sementara, dan pengiriman ulang aman.',
        highlights: [
          'Sediakan mode cadangan manual bila listrik atau internet mati.',
          'Amankan perangkat IoT dengan kata sandi unik dan komunikasi terenkripsi.',
          'Pantau kesehatan perangkat secara berkala melalui pesan heartbeat sederhana.',
        ],
        caption: 'Strategi ketahanan perangkat IoT menghadapi gangguan jaringan dunia nyata.',
      },
    ],
    concepts: [
      ['JSON', 'Format teks ringan berbasis pasangan kunci-nilai yang umum dipakai bertukar data API dan IoT.'],
      ['Node Sensor', 'Unit perangkat keras kecil yang membaca kondisi fisik lingkungan lalu mengirim datanya.'],
      ['Timestamp', 'Penanda tanggal dan waktu tepat saat sebuah peristiwa atau pembacaan sensor direkam.'],
    ],
    workedExample:
      'Format paket JSON dari sensor ruang server sekolah:\n{ "ruang": "Lab-1", "suhuC": 27.4, "kelembapan": 58, "waktu": "2027-01-01T08:15:00Z" }',
    reflections: [
      'Mengapa sistem pemantau otomatis seperti irigasi kebun wajib tetap memiliki kendali manual?',
      'Masalah apa yang dapat timbul jika sensor IoT dipasang tanpa kata sandi dan enkripsi?',
    ],
    practiceTask:
      'Buat diagram arsitektur satu sistem IoT sekolah lengkap dengan daftar class/modul perangkat lunak dan contoh satu pesan JSON data sensornya.',
  },
  {
    id: 'kka_xii_ganjil_bab4',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Analisis Data, DB & Mahadata',
    theme: 'Encoding & Integrasi Skala Besar',
    subtitle: 'Memadukan pengodean data, integrasi basis data pada aplikasi, serta konsep dasar teknologi mahadata (big data).',
    minutes: 50,
    palette: 'amber',
    motif: 'ai_data',
    eyebrow: 'KKA · Kelas XII Ganjil',
    chips: ['Data Encoding', 'Integrasi DB', 'Mahadata'],
    objectives: [
      'Menghubungkan tahapan data encoding dengan kesiapan dataset di dalam basis data.',
      'Menjelaskan alur integrasi basis data ke dalam aplikasi analitik maupun layanan cerdas.',
      'Menguraikan peran fundamental teknologi mahadata dalam menghadapi pertumbuhan data modern.',
    ],
    summary:
      'Bab penutup semester ganjil kelas XII mematangkan kesiapan data: mengodekan informasi secara konsisten, menyimpannya dalam basis data terintegrasi, dan memahami arsitektur mahadata.',
    sections: [
      {
        heading: '1. Jalur Data: Dari Sumber ke Basis Data',
        body: 'Data mentah melewati jalur terstruktur (pipeline) sebelum siap dipakai: pengumpulan, pembersihan, pengodean (encoding), lalu pemuatan rapi ke tabel basis data sesuai skema yang telah disepakati.',
        highlights: [
          'Validasi tipe data di pintu masuk mencegah masuknya angka rusak.',
          'Pisahkan tabel transaksi harian dari tabel ringkasan analitik bila data membesar.',
          'Jadwalkan pencadangan rutin agar histori tetap aman.',
        ],
        caption: 'Pipeline data terpadu dari pengumpulan mentah hingga tersimpan terstruktur.',
      },
      {
        heading: '2. Integrasi Basis Data dalam Aplikasi',
        body: 'Layanan aplikasi mengambil cuplikan data terarah melalui kueri efisien, menggunakan indeks pada kolom yang sering dicari, dan memperbarui catatan secara atomik agar tidak terjadi data setengah tersimpan.',
        highlights: [
          'Indeks basis data mempercepat pencarian seperti daftar isi sebuah buku.',
          'Transaksi menjaga konsistensi bila dua pengguna memperbarui data bersamaan.',
          'Batasi hak akses akun aplikasi hanya pada tabel yang diperlukan.',
        ],
        caption: 'Efisiensi kueri, indeks pencarian, dan keamanan transaksi pada basis data aplikasi.',
      },
      {
        heading: '3. Pondasi Teknologi Mahadata',
        body: 'Saat volume dan kecepatan data melampaui batas server tunggal, arsitektur mahadata membagi penyimpanan dan perhitungan ke banyak mesin secara paralel untuk menghasilkan analitik cepat.',
        highlights: [
          'Pemrosesan paralel memotong waktu hitung dari berjam-jam menjadi hitungan menit.',
          'Arsitektur cloud memungkinkan kapasitas bertambah saat beban naik.',
          'Pengelolaan biaya dan hemat energi tetap menjadi pertimbangan utama.',
        ],
        caption: 'Prinsip pemrosesan terdistribusi yang mendasari teknologi mahadata modern.',
      },
    ],
    concepts: [
      ['Data Pipeline', 'Rangkaian langkah otomatis memindahkan, membersihkan, mengodekan, dan memuat data.'],
      ['Indeks Basis Data', 'Struktur bantu pencari agar kueri pada kolom tertentu berjalan jauh lebih cepat.'],
      ['Pemrosesan Paralel', 'Pembagian beban perhitungan besar ke beberapa mesin atau inti prosesor sekaligus.'],
    ],
    workedExample:
      'Saat aplikasi rekap presensi sekolah menampung puluhan ribu baris per tahun, penambahan indeks pada kolom tanggal dan nama_kelas memangkas waktu muat laporan secara signifikan.',
    reflections: [
      'Mengapa kita tidak selalu membutuhkan teknologi mahadata jika ukuran dataset sekolah masih puluhan ribu baris?',
      'Tahap pipeline mana yang paling menentukan kualitas akhir keputusan berbasis data?',
    ],
    practiceTask:
      'Gambarkan diagram pipeline data sederhana untuk aplikasi kantin atau perpustakaan sekolah dari pencatatan transaksi sampai laporan grafik bulanan.',
  },

  // --- KELAS XII GENAP (3 buku — Bab 1, 2, 3 sesuai PDF hal. 86–87) ---
  {
    id: 'kka_xii_genap_bab1',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'SQL, NoSQL, API & Mahadata 5V',
    theme: 'Basis Data Modern & Big Data',
    subtitle: 'Membandingkan SQL berelasi (PK/FK), NoSQL JSON/graf/key-value, integrasi API, dan karakteristik 5V mahadata.',
    minutes: 50,
    palette: 'amber',
    motif: 'ai_data',
    eyebrow: 'KKA · Kelas XII Genap',
    chips: ['SQL & NoSQL', 'API & Driver', 'Mahadata 5V'],
    objectives: [
      'Membedakan basis data relasional (SQL dengan primary key dan foreign key) serta non-relasional (NoSQL).',
      'Menjelaskan integrasi aplikasi dengan basis data melalui API atau pustaka driver.',
      'Menguraikan karakteristik 5V mahadata: Volume, Velocity, Variety, Veracity, dan Value.',
    ],
    summary:
      'Bab ini merangkum arsitektur penyimpanan aplikasi modern mulai dari tabel relasional SQL ketat, fleksibilitas dokumen NoSQL, koneksi API, hingga lima karakteristik utama mahadata (5V).',
    sections: [
      {
        heading: '1. Basis Data SQL vs NoSQL',
        body: 'Basis data relasional (SQL) menyimpan data dalam tabel terhubung memakai kunci utama (primary key) dan kunci tamu (foreign key), ideal bagi transaksi yang butuh konsistensi tinggi. Basis data NoSQL menyimpan data tak/semi-terstruktur seperti dokumen JSON, graf, atau pasangan kunci-nilai untuk skala fleksibel.',
        highlights: [
          'Primary key memastikan tiap baris unik; foreign key merajut hubungan antartabel.',
          'NoSQL dokumen cocok untuk katalog produk atau profil dinamis yang strukturnya beragam.',
          'Banyak sistem nyata memadukan keduanya sesuai kebutuhan tiap fitur.',
        ],
        caption: 'Pemilihan tepat antara konsistensi SQL relasional dan keluwesan NoSQL.',
      },
      {
        heading: '2. Integrasi Aplikasi melalui API dan Driver',
        body: 'Program membaca serta menulis data menuju basis data menggunakan Antarmuka Pemrograman Aplikasi (API) atau pustaka penghubung (driver). Lapisan ini mengatur validasi masukan, autentikasi, serta format balasan standar.',
        highlights: [
          'API mencegah aplikasi klien mengakses langsung struktur dalam database.',
          'Terapkan pemeriksaan hak akses pada setiap endpoint baca/tulis.',
          'Format JSON umum dipakai sebagai bahasa komunikasi lintas platform.',
        ],
        caption: 'Peran lapisan API/driver menjembatani aplikasi antarmuka dan penyimpanan data.',
      },
      {
        heading: '3. Lima Karakteristik Utama Mahadata (5V)',
        body: 'Mahadata dikenali lewat 5V: Volume (ukuran terabita hingga petabita), Velocity (kecepatan aliran data waktu nyata), Variety (ragam teks, angka, gambar, audio, video), Veracity (keakuratan dan kebersihan data), serta Value (nilai guna atau wawasan strategis).',
        highlights: [
          'Volume besar tanpa Veracity hanya memperbesar kesalahan analisis.',
          'Velocity penting pada deteksi transaksi curang atau peringatan bencana dini.',
          'Tujuan akhir seluruh investasi data adalah melahirkan Value nyata.',
        ],
        caption: 'Lima pilar mahadata: Volume, Velocity, Variety, Veracity, dan Value.',
      },
    ],
    concepts: [
      ['Primary & Foreign Key', 'Kunci pengenal unik tiap baris tabel dan kunci penghubung relasi ke tabel lain pada SQL.'],
      ['NoSQL', 'Sistem basis data non-relasional berbentuk JSON, graf, atau key-value untuk data fleksibel berskala besar.'],
      ['5V Mahadata', 'Volume, Velocity, Variety, Veracity, dan Value sebagai ciri utama big data.'],
    ],
    workedExample:
      'Contoh sistem toko buku: gunakan SQL untuk mencatat transaksi pembayaran & stok (butuh konsistensi ketat), dan NoSQL dokumen untuk menyimpan ulasan bebas serta tag minat pembaca.',
    reflections: [
      'Di antara kelima huruf V pada mahadata, mengapa Veracity sering menjadi tantangan paling berat?',
      'Kapan kita sebaiknya memilih tabel SQL daripada dokumen NoSQL?',
    ],
    practiceTask:
      'Buat tabel perbandingan SQL vs NoSQL (struktur, kunci/relasi, contoh penggunaan) serta beri 1 contoh nyata tiap unsur 5V mahadata di Indonesia.',
  },
  {
    id: 'kka_xii_genap_bab2',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Dampak, Etika & Human-Centered AI',
    theme: 'Explainability, Akuntabilitas & Kendali Manusia',
    subtitle: 'Menelaah transformasi kerja, bias, deepfake, serta tiga prinsip Human-Centered AI: transparansi, akuntabilitas, dan Human-in-the-Loop.',
    minutes: 50,
    palette: 'rose',
    motif: 'ai_neural',
    eyebrow: 'KKA · Kelas XII Genap',
    chips: ['Deepfake & Bias', 'Explainability', 'Human-in-the-Loop'],
    objectives: [
      'Menganalisis dampak sosial-ekonomi AI terhadap otomatisasi pekerjaan dan efisiensi industri.',
      'Mewaspadai tantangan etis seperti bias algoritma, kebocoran privasi, dan disinformasi/deepfake.',
      'Menerapkan prinsip Human-Centered AI: Explainability, Akuntabilitas, dan Human-in-the-Loop.',
    ],
    summary:
      'Teknologi cerdas terbaik selalu menempatkan martabat manusia di pusat kendali. Bab ini menegaskan tiga prinsip Human-Centered AI untuk menghadapi risiko bias, privasi, dan deepfake.',
    sections: [
      {
        heading: '1. Dampak Sosial-Ekonomi Kecerdasan Artifisial',
        body: 'Otomatisasi mengambil alih tugas rutin berulang sekaligus meningkatkan efisiensi sektor kesehatan, pertanian, pendidikan, dan keuangan. Di sisi lain, muncul permintaan tinggi bagi profesi baru seperti data analyst, AI engineer, dan auditor etika AI.',
        highlights: [
          'Keahlian menilai konteks dan berempati tetap sulit digantikan mesin.',
          'Efisiensi teknologi harus diikuti pemerataan manfaat bagi pekerja dan daerah.',
          'Belajar berkelanjutan menjadi kunci melewati perubahan lanskap karier.',
        ],
        caption: 'Transformasi dunia kerja dan lahirnya peran baru pendamping sistem cerdas.',
      },
      {
        heading: '2. Bias Algoritma, Privasi, dan Deepfake',
        body: 'Bias algoritma menghasilkan keputusan tidak adil ketika data latih tidak mewakili populasi. Kebocoran data pribadi mengancam keamanan warga, sementara disinformasi dan deepfake memalsukan suara, wajah, atau tulisan agar tampak asli.',
        highlights: [
          'Selalu verifikasi video atau rekaman suara kontroversial lewat sumber resmi.',
          'Lindungi kumpulan data besar dengan enkripsi dan regulasi akses ketat.',
          'Audit ketidakadilan keluaran model secara berkala.',
        ],
        caption: 'Tiga tantangan utama era AI generatif: bias, kebocoran privasi, dan deepfake.',
      },
      {
        heading: '3. Tiga Prinsip Human-Centered AI',
        body: 'Pendekatan Human-Centered AI bertumpu pada: (1) Explainability (alasan di balik keputusan AI harus dapat dipahami dan diaudit), (2) Akuntabilitas (pengembang dan institusi bertanggung jawab atas dampak sistem), serta (3) Human-in-the-Loop (AI adalah alat bantu, bukan pengganti mutlak pertimbangan moral manusia).',
        highlights: [
          'Sistem kotak hitam tanpa penjelasan tidak layak menentukan keputusan berisiko tinggi.',
          'Manusia wajib memegang tombol henti dan wewenang tinjau akhir.',
          'Keselamatan masyarakat selalu lebih utama daripada kecepatan otomatisasi.',
        ],
        caption: 'Tiga jangkar kendali manusia: Explainability, Akuntabilitas, dan Human-in-the-Loop.',
      },
    ],
    concepts: [
      ['Deepfake', 'Konten palsu hasil AI generatif yang meniru wajah, suara, atau gaya tulis seseorang secara meyakinkan.'],
      ['Explainability', 'Kemampuan sistem AI menyajikan alasan keputusan yang dapat dipahami dan diaudit manusia.'],
      ['Human-in-the-Loop', 'Prinsip yang memastikan manusia tetap dilibatkan sebagai pengawas dan pengambil keputusan akhir.'],
    ],
    workedExample:
      'Penerapan Human-in-the-Loop di rumah sakit: AI membantu menandai area mencurigakan pada citra medis agar lebih cepat diperiksa, namun diagnosis akhir dan rencana terapi tetap diputuskan dokter.',
    reflections: [
      'Menurutmu, siapa yang seharusnya bertanggung jawab jika sebuah sistem AI publik merugikan warga?',
      'Ciri halus apa yang perlu diperiksa ketika mencurigai sebuah video atau rekaman suara adalah deepfake?',
    ],
    practiceTask:
      'Susun piagam mini 5 poin "Prinsip AI Berpusat pada Manusia" versi kelasmu beserta satu contoh kasus nyata pelaksanaannya.',
  },
  {
    id: 'kka_xii_genap_bab3',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Proyek Akhir Solusi Digital Berbasis KA',
    theme: '5 Tahap Pengembangan Prototipe',
    subtitle: 'Merancang solusi nyata dari identifikasi masalah, pra-pemrosesan data, pelatihan model, integrasi, hingga evaluasi etis.',
    minutes: 60,
    palette: 'emerald',
    motif: 'ai_neural',
    eyebrow: 'KKA · Kelas XII Genap',
    chips: ['5 Tahap Proyek', 'Model & UI', 'Evaluasi Etis'],
    objectives: [
      'Mengintegrasikan berpikir komputasional, OOP, basis data, dan model KA dalam satu prototipe nyata.',
      'Menjalankan lima tahap sistematis pengembangan solusi digital berbasis KA.',
      'Menyajikan evaluasi keandalan, potensi bias, dokumentasi teknis, dan presentasi karya.',
    ],
    summary:
      'Proyek akhir kelas XII memuncaki pembelajaran Koding dan Kecerdasan Artifisial melalui lima tahap pengembangan solusi digital nyata yang aman, berguna, dan teruji etis.',
    sections: [
      {
        heading: '1. Tahap 1–2: Masalah & Pra-Pemrosesan Data',
        body: 'Tim memulai dari (1) Identifikasi Masalah nyata di lingkungan sekolah atau masyarakat yang layak dibantu otomatisasi/prediksi, dilanjutkan (2) Pengumpulan dan Pra-pemrosesan Data (pembersihan data rusak serta data encoding agar siap dibaca mesin).',
        highlights: [
          'Pastikan dataset dikumpulkan dengan izin dan tidak memuat data sensitif terbuka.',
          'Catat jumlah baris sebelum dan sesudah proses pembersihan data.',
          'Tetapkan ukuran keberhasilan proyek sejak awal.',
        ],
        caption: 'Pondasi proyek akhir: perumusan masalah tajam dan dataset bersih terenkode.',
      },
      {
        heading: '2. Tahap 3–4: Model KA & Integrasi Antarmuka',
        body: 'Pada tahap (3) Pemilihan dan Pelatihan Model KA, tim memilih metode sesuai masalah (klasifikasi, regresi, NLP, atau visi komputer) lalu menguji akurasinya. Tahap (4) Integrasi Sistem menghubungkan model ke basis data dan antarmuka web, seluler, atau IoT.',
        highlights: [
          'Bandingkan akurasi model dasar dan model hasil perbaikan.',
          'Rancang antarmuka bersih yang menampilkan hasil sekaligus tingkat keyakinan.',
          'Uji coba jalur cadangan bila input pengguna di luar perkiraan.',
        ],
        caption: 'Menghubungkan model terlatih ke dalam aplikasi web, seluler, maupun perangkat IoT.',
      },
      {
        heading: '3. Tahap 5: Evaluasi, Etika & Presentasi',
        body: 'Tahap penutup meliputi pengujian keandalan sistem, evaluasi aspek etika serta potensi bias keluaran, penyusunan dokumentasi teknis lengkap, dan presentasi demo solusi di hadapan guru serta rekan sekolah.',
        highlights: [
          'Laporkan keterbatasan sistem secara jujur agar pengguna tahu batas pakainya.',
          'Jelaskan bagaimana tim menerapkan prinsip Human-in-the-Loop.',
          'Simpan proyek sebagai bagian dari portofolio kelulusan.',
        ],
        caption: 'Uji keandalan, audit bias, dokumentasi teknis, dan gelar karya akhir.',
      },
    ],
    concepts: [
      ['Pra-Pemrosesan Data', 'Pembersihan, penyeimbangan, dan pengodean dataset mentah sebelum masuk tahap pelatihan model.'],
      ['Visi Komputer', 'Bidang AI yang memungkinkan mesin memahami dan mengklasifikasikan informasi dari gambar atau video.'],
      ['Dokumentasi Teknis', 'Catatan terstruktur arsitektur, data, hasil uji, dan panduan pakai suatu sistem perangkat lunak.'],
    ],
    workedExample:
      'Ringkasan 5 tahap proyek akhir: (1) Masalah: kesulitan memilah jenis sampah kertas/plastik/organik → (2) Dataset: 300 foto berlabel terbersihkan → (3) Model: klasifikasi visi komputer → (4) UI: aplikasi web kamera sederhana → (5) Evaluasi: uji akurasi cahaya redup & pesan saran daur ulang.',
    reflections: [
      'Bagian mana dari kelima tahap proyek yang paling menantang dan pelajaran apa yang kamu peroleh?',
      'Bagaimana karyamu tetap menjunjung prinsip keadilan, privasi, dan kendali manusia?',
    ],
    practiceTask:
      'Susun dokumen proposal 1 halaman proyek akhir KKA memuat nama proyek, deskripsi masalah, rencana dataset, pilihan pendekatan ML, arsitektur antarmuka, dan rencana audit bias.',
  },
]);
