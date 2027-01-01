import { buildCuratedBooks } from './curatedBookBuilder';

const S = 'Informatika';

export const INFORMATIKA_BOOKS = buildCuratedBooks([
  // --- KELAS X GANJIL (5 buku) ---
  {
    id: 'info_x_ganjil_bab1',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Informatika & Keterampilan Generik',
    theme: 'Fondasi Komputasi & Kolaborasi',
    subtitle: 'Memahami ruang lingkup ilmu komputasi, kerja tim yang efektif, serta menyajikan ide melalui infografis dan presentasi.',
    minutes: 40,
    palette: 'cyan',
    motif: 'info_code',
    eyebrow: 'Informatika · Kelas X Ganjil',
    chips: ['Ilmu Komputasi', 'Kolaborasi', 'Infografis'],
    objectives: [
      'Menjelaskan pengertian informatika dan ruang lingkup perancangan sistem komputasi.',
      'Menerapkan keterampilan generik berupa kolaborasi dan pembagian peran dalam kelompok.',
      'Mengomunikasikan hasil kerja secara menarik melalui infografis maupun presentasi.',
    ],
    summary:
      'Informatika bukan sekadar memakai komputer, melainkan ilmu mempelajari, merancang, dan membangun sistem komputasi beserta keterampilan generik untuk berkolaborasi dan berkomunikasi.',
    sections: [
      {
        heading: '1. Pengertian dan Ruang Lingkup Informatika',
        body: 'Informatika adalah bidang ilmu yang mengkaji studi, perancangan, dan pembuatan sistem komputasi beserta prinsip-prinsip dasarnya. Ilmu ini melatih pola pikir terstruktur untuk memecahkan masalah dunia nyata dengan memanfaatkan teknologi digital.',
        highlights: [
          'Komputasi memadukan logika matematika, perangkat keras, dan perangkat lunak.',
          'Siswa beralih dari sekadar pengguna pasif menjadi pencipta solusi digital.',
          'Prinsip informatika relevan untuk sains, bisnis, seni, dan layanan publik.',
        ],
        caption: 'Ruang lingkup informatika mencakup perancangan sistem dan pemecahan masalah.',
      },
      {
        heading: '2. Kolaborasi dan Kerja Kelompok',
        body: 'Keterampilan generik utama dalam proyek informatika adalah kolaborasi. Setiap anggota kelompok membagi peran secara adil, menyusun target waktu, saling mendengar gagasan, dan mendokumentasikan kemajuan secara transparan.',
        highlights: [
          'Pembagian peran yang jelas mencegah tugas menumpuk pada satu siswa.',
          'Komunikasi rutin mempercepat penyelesaian kendala teknis.',
          'Gunakan papan tugas sederhana untuk melacak status setiap bagian.',
        ],
        caption: 'Sinergi tim dalam merencanakan, mengerjakan, dan meninjau proyek bersama.',
      },
      {
        heading: '3. Komunikasi Visual: Infografis & Presentasi',
        body: 'Hasil pemikiran komputasional perlu disampaikan agar mudah dipahami pembaca. Infografis meringkas data dan alur penting dengan visual rapi, sedangkan presentasi menekankan poin utama, suara jelas, dan alur cerita terstruktur.',
        highlights: [
          'Gunakan hierarki huruf, warna serasi, dan ruang kosong agar mudah dibaca.',
          'Batasi teks dalam satu slide presentasi agar audiens fokus pada penjelasan.',
          'Cantumkan sumber data atau referensi bila mengutip informasi eksternal.',
        ],
        caption: 'Mengubah temuan teknis menjadi infografis dan presentasi yang komunikatif.',
      },
    ],
    concepts: [
      ['Informatika', 'Bidang ilmu mengenai studi, perancangan, dan pembuatan sistem komputasi beserta prinsip dasarnya.'],
      ['Keterampilan Generik', 'Kecakapan umum lintas disiplin seperti kolaborasi tim, manajemen waktu, dan komunikasi visual.'],
      ['Infografis', 'Penyajian informasi, data, atau alur konsep dalam bentuk visual yang ringkas dan mudah dipahami.'],
    ],
    workedExample:
      'Proyek mini 1 pertemuan: bentuk tim 4 orang (koordinator, periset, desainer, presenter) untuk membuat satu infografis "Jejak Informatika di Sekolah Kita" dan mempresentasikannya 3 menit.',
    reflections: [
      'Peran apa dalam kerja kelompok yang paling sesuai dengan kekuatanmu saat ini?',
      'Apa ciri utama infografis yang membuat pesan langsung dimengerti dalam 5 detik pertama?',
    ],
    practiceTask:
      'Buat rancangan sketsa infografis satu halaman tentang cara kerja salah satu aplikasi yang sering kamu gunakan sehari-hari.',
  },
  {
    id: 'info_x_ganjil_bab2',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Berpikir Komputasional',
    theme: 'Algoritma, Search, Sort & Struktur Data',
    subtitle: 'Memecahkan masalah kompleks lewat algoritma dasar, searching, sorting, Stack (LIFO), dan Queue (FIFO).',
    minutes: 50,
    palette: 'indigo',
    motif: 'info_code',
    eyebrow: 'Informatika · Kelas X Ganjil',
    chips: ['Searching/Sorting', 'Stack LIFO', 'Queue FIFO'],
    objectives: [
      'Menyusun algoritma dasar yang logis dan berurutan untuk menyelesaikan persoalan.',
      'Menjelaskan konsep pencarian (searching) dan pengurutan (sorting) data.',
      'Membedakan cara kerja struktur data tumpukan (Stack LIFO) dan antrean (Queue FIFO).',
    ],
    summary:
      'Berpikir komputasional melatih siswa menyelesaikan masalah kompleks secara sistematis layaknya komputer bekerja melalui algoritma, searching, sorting, serta struktur data Stack dan Queue.',
    sections: [
      {
        heading: '1. Algoritma Dasar yang Logis',
        body: 'Algoritma adalah rangkaian langkah logis, tegas, dan berurutan untuk menyelesaikan suatu persoalan. Algoritma yang baik memiliki titik mulai jelas, tidak menimbulkan tafsir ganda, dan selalu berakhir pada solusi.',
        highlights: [
          'Langkah yang urut mencegah kesalahan hasil (bug logika).',
          'Masalah besar dipecah menjadi sub-langkah kecil yang mudah diuji.',
          'Uji algoritma menggunakan contoh data normal maupun kasus ekstrem.',
        ],
        caption: 'Rangkaian langkah sistematis yang mengubah masukan menjadi solusi terukur.',
      },
      {
        heading: '2. Pencarian (Searching) dan Pengurutan (Sorting)',
        body: 'Searching adalah metode menemukan satu data tertentu di dalam kumpulan data, sedangkan sorting menyusun data berdasarkan aturan tertentu seperti menaik (ascending) atau menurun (descending). Data yang sudah terurut mempercepat proses pencarian secara drastis.',
        highlights: [
          'Searching linear memeriksa satu per satu; pencarian terurut memotong ruang cari.',
          'Sorting merapikan daftar nilai, nomor absen, atau harga barang.',
          'Efisiensi metode sangat terasa ketika jumlah data mencapai ribuan item.',
        ],
        caption: 'Peran pencarian dan pengurutan dalam mengelola kumpulan data besar secara efisien.',
      },
      {
        heading: '3. Struktur Data: Stack (LIFO) dan Queue (FIFO)',
        body: 'Stack (tumpukan) bekerja dengan prinsip Last In, First Out (LIFO): elemen yang terakhir masuk akan pertama keluar, contohnya tumpukan piring atau tombol Undo. Sebaliknya, Queue (antrean) memakai prinsip First In, First Out (FIFO): elemen pertama masuk keluar lebih dulu, seperti antrean kasir.',
        highlights: [
          'Stack memiliki operasi utama push (masuk) dan pop (keluar dari puncak).',
          'Queue menambah di belakang (enqueue) dan melayani dari depan (dequeue).',
          'Pemilihan struktur data yang tepat menyederhanakan alur program.',
        ],
        caption: 'Perbandingan tumpukan Stack (LIFO) dan antrean Queue (FIFO) dalam kehidupan nyata.',
      },
    ],
    concepts: [
      ['Stack (LIFO)', 'Struktur data tumpukan: data terakhir masuk adalah yang pertama keluar (Last In, First Out).'],
      ['Queue (FIFO)', 'Struktur data antrean: data pertama masuk adalah yang pertama keluar (First In, First Out).'],
      ['Sorting & Searching', 'Teknik mengurutkan dan mencari data tertentu di dalam sekumpulan informasi.'],
    ],
    workedExample:
      'Simulasi Stack Undo pada editor teks: ketik "A" → ketik "B" → ketik "C". Ketika pengguna menekan Undo sekali, elemen terakhir masuk ("C") langsung dikeluarkan terlebih dulu.',
    reflections: [
      'Berikan satu contoh nyata lain di sekolah yang mengikuti prinsip Queue (FIFO)!',
      'Mengapa perpustakaan selalu mengurutkan buku berdasarkan kode tertentu sebelum dicari?',
    ],
    practiceTask:
      'Gambarkan urutan isi Stack dan Queue setelah serangkaian 5 perintah masuk dan 2 perintah keluar sesuai pilihanmu.',
  },
  {
    id: 'info_x_ganjil_bab3',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Teknologi Informasi & Komunikasi',
    theme: 'Integrasi Perkantoran & Cloud',
    subtitle: 'Mengoptimalkan Mail Merge, rumus logika, grafik dinamis, daftar isi otomatis, dan kolaborasi berbasis awan.',
    minutes: 45,
    palette: 'blue',
    motif: 'info_network',
    eyebrow: 'Informatika · Kelas X Ganjil',
    chips: ['Mail Merge', 'Rumus Logika', 'Cloud'],
    objectives: [
      'Mengintegrasikan data antara pengolah kata, pengolah angka, dan presentasi termasuk Mail Merge.',
      'Menerapkan fitur lanjut perkantoran seperti rumus logika dan daftar isi otomatis.',
      'Memanfaatkan penyimpanan awan (cloud) untuk kolaborasi dokumen bersama.',
    ],
    summary:
      'TIK memfokuskan pemanfaatan perangkat lunak perkantoran secara terpadu agar pekerjaan penyusunan laporan, surat massal, tabel nilai, dan presentasi berjalan cepat serta akurat.',
    sections: [
      {
        heading: '1. Integrasi Aplikasi dan Mail Merge',
        body: 'Alih-alih mengetik ulang data, pengguna dapat menghubungkan pengolah angka (Excel/Sheets) ke pengolah kata (Word/Docs) melalui Mail Merge untuk mencetak puluhan surat atau sertifikat sekaligus, serta menyisipkan grafik dinamis ke presentasi (PowerPoint/Slides).',
        highlights: [
          'Perubahan angka di tabel sumber otomatis dapat diperbarui pada grafik tertaut.',
          'Mail Merge menghemat waktu dan meminimalkan salah ketik nama penerima.',
          'Pisahkan tabel data mentah dari tata letak dokumen utama.',
        ],
        caption: 'Alur integrasi data antaraplikasi perkantoran guna memangkas kerja berulang.',
      },
      {
        heading: '2. Fitur Lanjut: Rumus Logika & Daftar Isi Otomatis',
        body: 'Pengolah angka menyediakan rumus logika seperti IF untuk mengevaluasi syarat otomatis (misalnya status Lulus/Remedial), sementara pengolah kata memiliki fitur Heading Styles guna membangun daftar isi otomatis dengan nomor halaman selalu akurat.',
        highlights: [
          'Gunakan referensi sel daripada menuliskan angka tetap di dalam rumus.',
          'Terapkan Heading 1, Heading 2, dan Heading 3 secara konsisten sejak awal mengetik.',
          'Perbarui daftar isi otomatis tepat sebelum laporan dicetak atau dikirim.',
        ],
        caption: 'Pemanfaatan rumus logika dan heading terstruktur untuk dokumen profesional.',
      },
      {
        heading: '3. Dokumen Kolaboratif Berbasis Awan (Cloud)',
        body: 'Komputasi awan memungkinkan beberapa siswa menyunting satu berkas secara bersamaan dari perangkat berbeda, melacak riwayat revisi, dan mengatur izin akses (lihat, komentar, atau edit) dengan aman.',
        highlights: [
          'Berikan izin edit hanya kepada anggota tim yang berwenang.',
          'Gunakan fitur komentar untuk memberi masukan tanpa menghapus teks asli.',
          'Simpan cadangan luring berkas penting sebelum batas waktu pengumpulan.',
        ],
        caption: 'Kolaborasi dokumen cloud yang terkendali melalui izin akses dan riwayat versi.',
      },
    ],
    concepts: [
      ['Mail Merge', 'Fitur penggabungan dokumen templat dengan tabel sumber data untuk membuat surat/sertifikat massal.'],
      ['Rumus Logika (IF)', 'Formula pengolah angka yang menghasilkan keluaran berbeda berdasarkan benar atau salahnya suatu kondisi.'],
      ['Cloud Collaboration', 'Penyuntingan dokumen bersama secara daring dengan riwayat revisi tersimpan otomatis.'],
    ],
    workedExample:
      'Contoh rumus logika nilai: =IF(C2>=75; "Tuntas"; "Pendampingan") pada tabel nilai kelas sehingga status seluruh siswa langsung terhitung otomatis.',
    reflections: [
      'Fitur perkantoran mana yang paling menghemat waktumu saat membuat laporan tugas kelompok?',
      'Mengapa pengaturan izin akses pada berkas cloud penting untuk menjaga privasi dokumen?',
    ],
    practiceTask:
      'Susun satu laporan singkat 3 halaman lengkap dengan Heading otomatis dan satu tabel rekap data yang memanfaatkan rumus IF serta grafik batang.',
  },
  {
    id: 'info_x_ganjil_bab4',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Sistem Komputer',
    theme: 'Hardware, Software & OS',
    subtitle: 'Membedah interaksi unit input-proses-output-penyimpanan, perangkat lunak, brainware, dan peran sistem operasi.',
    minutes: 45,
    palette: 'slate',
    motif: 'info_code',
    eyebrow: 'Informatika · Kelas X Ganjil',
    chips: ['Hardware', 'Brainware', 'Sistem Operasi'],
    objectives: [
      'Menjelaskan interaksi antara hardware, software, dan pengguna (brainware).',
      'Mengklasifikasikan perangkat keras sebagai unit input, proses, output, dan penyimpanan.',
      'Menjelaskan peran sistem operasi dalam mengelola sumber daya komputer.',
    ],
    summary:
      'Sistem komputer bekerja berkat kerja sama erat antara perangkat keras fisik, perangkat lunak instruksi, sistem operasi pengelola sumber daya, serta manusia sebagai pengendali (brainware).',
    sections: [
      {
        heading: '1. Hardware, Software, dan Brainware',
        body: 'Setiap sistem komputer memadukan tiga pilar: hardware (unit input seperti papan ketik, proses seperti CPU, output seperti layar, serta penyimpanan seperti SSD), software (aplikasi dan sistem yang memberi instruksi), dan brainware (pengguna atau pengembang yang mengoperasikan sistem).',
        highlights: [
          'Data masuk lewat unit input, diolah CPU/RAM, lalu disajikan di unit output.',
          'Penyimpanan sekunder menjaga data tetap ada meskipun listrik dimatikan.',
          'Tanpa brainware yang bijak, perangkat secanggih apa pun tidak menghasilkan manfaat.',
        ],
        caption: 'Tiga komponen saling bergantung: hardware, software, dan brainware.',
      },
      {
        heading: '2. Sistem Operasi sebagai Pengatur Utama',
        body: 'Sistem operasi (OS) seperti Windows, Linux, macOS, Android, atau iOS bertindak sebagai jembatan antara perangkat keras dan aplikasi. OS mengelola penjadwalan proses CPU, alokasi memori RAM, sistem berkas, serta perangkat terhubung.',
        highlights: [
          'Multitasking diatur OS agar beberapa aplikasi dapat berjalan seolah bersamaan.',
          'Manajemen memori mencegah satu aplikasi menimpa data aplikasi lain.',
          'Antarmuka grafis (GUI) memudahkan manusia memberi perintah dengan ikon dan menu.',
        ],
        caption: 'Peran sistem operasi mengatur sumber daya komputer di balik layar.',
      },
      {
        heading: '3. Mekanisme Internal Sederhana',
        body: 'Ketika pengguna mengklik ikon aplikasi, OS memuat instruksi dari penyimpanan menuju RAM agar cepat diakses CPU. Setelah selesai, keluaran dikirim ke monitor atau audio, sedangkan perubahan data ditulis kembali ke media simpan.',
        highlights: [
          'RAM bersifat sementara (volatile) namun jauh lebih cepat daripada SSD/HDD.',
          'Driver membantu sistem operasi mengenali perangkat luar seperti printer.',
          'Menutup aplikasi yang tidak terpakai membantu membebaskan memori kerja.',
        ],
        caption: 'Alur pembacaan instruksi dari penyimpanan → RAM → CPU → output layar.',
      },
    ],
    concepts: [
      ['CPU & RAM', 'Unit pemroses utama yang menjalankan instruksi dan memori cepat sementara selama komputer aktif.'],
      ['Brainware', 'Manusia yang mengoperasikan, merancang, atau memelihara sistem komputer.'],
      ['Sistem Operasi', 'Perangkat lunak sistem pengelola perangkat keras dan jembatan bagi aplikasi pengguna.'],
    ],
    workedExample:
      'Saat kamu membuka berkas foto di ponsel, layar sentuh berperan sebagai unit input, OS Android memanggil data dari memori internal ke RAM, prosesor mendekode gambar, dan layar AMOLED menjadi unit output.',
    reflections: [
      'Apa yang terjadi jika sebuah komputer memiliki hardware sangat cepat tetapi kapasitas RAM sangat kecil?',
      'Mengapa pembaruan sistem operasi penting dilakukan secara berkala?',
    ],
    practiceTask:
      'Buat diagram blok alur kerja satu aktivitas harian di komputer/ponsel (misalnya mengetik dan mencetak tugas) dengan menandai bagian input, proses, memori, output, dan peran OS.',
  },
  {
    id: 'info_x_ganjil_bab5',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 5,
    field: 'Bab 5',
    title: 'Jaringan Komputer & Internet',
    theme: 'LAN/WAN, Topologi & Keamanan',
    subtitle: 'Memahami jenis jaringan kabel/nirkabel, topologi, pengiriman data ponsel, serta dasar enkripsi dan keamanan akun.',
    minutes: 45,
    palette: 'teal',
    motif: 'info_network',
    eyebrow: 'Informatika · Kelas X Ganjil',
    chips: ['LAN & WAN', 'Topologi', 'Keamanan Akun'],
    objectives: [
      'Membedakan jaringan lokal (LAN) dan jaringan luas (WAN) beserta contoh topologi jaringan.',
      'Menjelaskan cara perangkat terhubung ke internet secara kabel maupun nirkabel.',
      'Menerapkan langkah dasar keamanan data pribadi seperti enkripsi sederhana dan pengamanan akun.',
    ],
    summary:
      'Jaringan komputer menghubungkan berbagai perangkat agar dapat bertukar informasi secara cepat dan aman, dari skala ruang kelas (LAN) hingga internet global (WAN).',
    sections: [
      {
        heading: '1. LAN, WAN, dan Topologi Jaringan',
        body: 'Local Area Network (LAN) menghubungkan perangkat dalam satu gedung seperti laboratorium sekolah, sedangkan Wide Area Network (WAN) menjangkau antar kota hingga negara seperti internet. Susunan fisik atau logisnya dikenal sebagai topologi (misalnya bintang/star, bus, dan mesh).',
        highlights: [
          'Topologi star populer karena gangguan satu kabel tidak mematikan seluruh jaringan.',
          'Router mengarahkan paket data antar jaringan yang berbeda.',
          'Koneksi dapat memanfaatkan kabel tembaga/serat optik atau gelombang nirkabel (Wi-Fi/seluler).',
        ],
        caption: 'Skala jangkauan jaringan lokal (LAN) hingga luas (WAN) dan peran topologi star.',
      },
      {
        heading: '2. Komunikasi Data Ponsel dan Internet',
        body: 'Ponsel mengubah teks, suara, atau gambar menjadi paket data digital lalu mengirimkannya melalui menara seluler atau titik akses Wi-Fi menuju server tujuan. Protokol komunikasi memastikan paket tersusun kembali dengan utuh.',
        highlights: [
          'Gunakan situs berawalan HTTPS agar data selama perjalanan terenkripsi.',
          'Wi-Fi publik terbuka rawan penyadapan bila dipakai untuk transaksi sensitif.',
          'Kualitas sinyal memengaruhi kecepatan dan jeda (latensi) pengiriman.',
        ],
        caption: 'Proses pengubahan pesan menjadi paket data melalui koneksi Wi-Fi maupun seluler.',
      },
      {
        heading: '3. Enkripsi Sederhana dan Keamanan Akun',
        body: 'Perlindungan data pribadi dimulai dari kata sandi kuat dan unik, aktivasi autentikasi dua faktor (2FA), serta kesadaran tidak membagikan kode OTP. Enkripsi menyandikan pesan asli agar hanya pihak pemegang kunci yang dapat membacanya.',
        highlights: [
          'Contoh enkripsi klasik sederhana adalah pergeseran huruf (Caesar cipher).',
          'Hindari memakai tanggal lahir atau kata sandi sama di banyak akun.',
          'Selalu logout setelah mengakses akun dari komputer umum.',
        ],
        caption: 'Benteng dasar privasi daring: sandi kuat, autentikasi dua faktor, dan enkripsi.',
      },
    ],
    concepts: [
      ['LAN & WAN', 'Jaringan skala area lokal (gedung/sekolah) dan jaringan area luas (antarkota/internet).'],
      ['Topologi Jaringan', 'Pola susunan keterhubungan antarperangkat dalam suatu jaringan komputer.'],
      ['Enkripsi', 'Proses mengacak data terbaca menjadi kode sandi agar terlindung saat dikirim atau disimpan.'],
    ],
    workedExample:
      'Enkripsi Caesar geser +1: kata "SMAN" berubah menjadi "TNBO". Untuk membaca kembali pesan asli, penerima cukup menggeser tiap huruf mundur satu langkah (-1).',
    reflections: [
      'Mengapa kita tidak boleh membagikan kode OTP kepada siapa pun termasuk yang mengaku petugas?',
      'Keunggulan apa yang membuat Wi-Fi praktis di sekolah dibanding kabel untuk perangkat ponsel?',
    ],
    practiceTask:
      'Rancang denah sederhana jaringan laboratorium sekolah berisi 12 komputer menggunakan topologi star dan tulis daftar 4 aturan keamanan akun bagi siswa.',
  },

  // --- KELAS X GENAP (4 buku) ---
  {
    id: 'info_x_genap_bab1',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Algoritma & Pemrograman',
    theme: 'Flowchart, C++/Python & Kontrol',
    subtitle: 'Menulis notasi algoritma, variabel, operator, percabangan if-else/switch-case, serta perulangan for/while/do-while.',
    minutes: 50,
    palette: 'indigo',
    motif: 'info_code',
    eyebrow: 'Informatika · Kelas X Genap',
    chips: ['Flowchart', 'If-Else', 'Looping'],
    objectives: [
      'Menyajikan algoritma dalam bahasa natural, pseudocode, dan flowchart bersimbol standar.',
      'Memahami tipe data, variabel, konstanta, dan operator pada bahasa seperti Python atau C++.',
      'Menerapkan struktur sequential, percabangan (if-else/switch-case), dan perulangan (for/while/do-while).',
    ],
    summary:
      'Bab ini melatih logika pemecahan masalah agar dapat diterjemahkan ke dalam notasi algoritma standar hingga kode program prosedural yang dapat dijalankan komputer.',
    sections: [
      {
        heading: '1. Tiga Notasi Algoritma',
        body: 'Sebelum mengetik kode, pemrogram merancang solusi memakai bahasa natural (kalimat deskriptif), pseudocode (kode semu mirip bahasa program), atau flowchart (diagram alir dengan simbol terminator, proses, keputusan, dan input/output).',
        highlights: [
          'Oval/terminator menandai titik mulai dan selesai program.',
          'Jajar genjang untuk input/output; persegi panjang untuk proses hitung.',
          'Belah ketupat dipakai untuk cabang keputusan Ya/Tidak.',
        ],
        caption: 'Standarisasi simbol flowchart untuk memvisualisasikan logika program.',
      },
      {
        heading: '2. Variabel, Tipe Data, dan Operator',
        body: 'Program menyimpan nilai di dalam variabel bertipe data seperti bilangan bulat (integer), desimal (float), teks (string), atau logika benar/salah (boolean). Nilai tetap disimpan dalam konstanta, lalu diolah dengan operator aritmatika, pembanding, dan logika.',
        highlights: [
          'Beri nama variabel yang jelas, misalnya rataRata alih-alih x1.',
          'Operator pembanding (==, !=, <, >) menghasilkan nilai boolean.',
          'Operator logika (AND, OR, NOT) menggabungkan beberapa syarat sekaligus.',
        ],
        caption: 'Pondasi pemrograman prosedural: tipe data, variabel, konstanta, dan operator.',
      },
      {
        heading: '3. Struktur Kontrol: Urut, Cabang, dan Ulang',
        body: 'Alur eksekusi dibagi menjadi sequential (berurutan), percabangan (if-else dan switch-case) untuk memilih jalur berdasarkan syarat, serta perulangan (for, while, do-while) untuk menjalankan instruksi berulang secara otomatis.',
        highlights: [
          'Gunakan for bila jumlah perulangan sudah diketahui sejak awal.',
          'Gunakan while saat perulangan berhenti bergantung pada syarat dinamis.',
          'Hati-hati pada infinite loop jika variabel pengendali tidak pernah berubah.',
        ],
        caption: 'Tiga struktur kontrol utama yang membentuk hampir seluruh program komputer.',
      },
    ],
    concepts: [
      ['Pseudocode', 'Penulisan langkah algoritma semi-formal agar mudah diubah menjadi bahasa pemrograman nyata.'],
      ['Flowchart', 'Diagram alir standar yang menggambarkan urutan proses dan percabangan keputusan.'],
      ['If-Else & Loop', 'Struktur kontrol pemrograman untuk pengambilan keputusan dan pengulangan otomatis.'],
    ],
    workedExample:
      'Pseudocode cek kelulusan:\nINPUT nilai\nIF nilai >= 75 THEN PRINT "Tuntas"\nELSE PRINT "Belajar Ulang"',
    reflections: [
      'Notasi mana yang lebih mudah kamu pahami saat merancang solusi baru: flowchart atau pseudocode?',
      'Mengapa perulangan sangat membantu ketika program harus memproses 500 data siswa?',
    ],
    practiceTask:
      'Gambar flowchart dan tulis pseudocode untuk menghitung rata-rata 5 nilai ulangan lalu menampilkan keterangan "Sangat Baik" jika rata-rata minimal 85.',
  },
  {
    id: 'info_x_genap_bab2',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Dampak Sosial Informatika',
    theme: 'IoT, HAKI, Hoaks & Perlindungan',
    subtitle: 'Menelaah peluang ekonomi kreatif, hak kekayaan intelektual, echo chamber, serta pertahanan firewall, antivirus, dan VPN.',
    minutes: 45,
    palette: 'purple',
    motif: 'info_network',
    eyebrow: 'Informatika · Kelas X Genap',
    chips: ['IoT & HAKI', 'Anti-Hoaks', 'Firewall & VPN'],
    objectives: [
      'Menganalisis transformasi digital dan peluang ekonomi kreatif melalui pemanfaatan IoT.',
      'Menjelaskan perlindungan data pribadi, HAKI, bahaya hoaks, dan ruang gema (echo chamber).',
      'Mengenal perlindungan perangkat dasar menggunakan firewall, antivirus, dan VPN.',
    ],
    summary:
      'Kemajuan informatika membawa manfaat ekonomi kreatif sekaligus tantangan sosial dan keamanan siber yang menuntut etika kewargaan digital matang.',
    sections: [
      {
        heading: '1. Transformasi Digital, Ekonomi Kreatif, dan IoT',
        body: 'Teknologi informasi membuka peluang usaha kreatif baru mulai dari konten edukasi, aplikasi lokal, hingga perangkat pintar berbasis Internet of Things (IoT) yang menghubungkan sensor rumah, pertanian, dan kota ke jaringan internet.',
        highlights: [
          'Karya digital memudahkan pelajar berkreasi dan menjangkau pasar luas.',
          'Sensor IoT membantu menghemat energi serta memantau lingkungan otomatis.',
          'Perubahan cepat menuntut kemauan belajar keterampilan baru sepanjang hayat.',
        ],
        caption: 'Integrasi IoT dan ekonomi kreatif dalam mendorong transformasi masyarakat digital.',
      },
      {
        heading: '2. Kewargaan Digital, HAKI, dan Echo Chamber',
        body: 'Warga digital wajib menghormati Hak Kekayaan Intelektual (HAKI) dengan tidak membajak karya, menjaga data pribadi, serta mewaspadai berita bohong (hoaks) dan efek ruang gema (echo chamber) saat algoritma hanya menampilkan pandangan seragam.',
        highlights: [
          'Selalu periksa sumber resmi sebelum meneruskan pesan berantai.',
          'Cantumkan kredit pembuat saat memakai gambar atau musik berlisensi terbuka.',
          'Baca beragam sudut pandang kredibel untuk keluar dari echo chamber.',
        ],
        caption: 'Etika ruang digital: menghargai HAKI, memverifikasi fakta, dan melawan bias algoritma.',
      },
      {
        heading: '3. Keamanan Informasi Dasar',
        body: 'Ancaman siber seperti malware dan pencurian data ditangkal melalui kombinasi firewall (penyaring lalu lintas jaringan), antivirus (pendeteksi program berbahaya), serta VPN (terowongan terenkripsi saat memakai jaringan publik berisiko).',
        highlights: [
          'Unduh aplikasi hanya dari toko atau situs pengembang resmi.',
          'Firewall bawaan OS sebaiknya selalu dalam kondisi aktif.',
          'Hati-hati terhadap tautan mencurigakan bermodus hadiah atau undangan file APK.',
        ],
        caption: 'Tiga lapisan pertahanan perangkat: firewall, antivirus, dan enkripsi VPN.',
      },
    ],
    concepts: [
      ['HAKI', 'Hak Kekayaan Intelektual yang melindungi karya cipta asli secara hukum.'],
      ['Echo Chamber', 'Kondisi media sosial ketika pengguna terus terpapar opini serupa sehingga sudut pandangnya menyempit.'],
      ['Firewall & VPN', 'Penyaring lalu lintas jaringan berbahaya dan saluran koneksi terenkripsi.'],
    ],
    workedExample:
      'Saat menerima poster beasiswa tanpa nama lembaga resmi yang meminta biaya pendaftaran cepat, cek situs resmi kementerian/kampus terlebih dulu dan jangan klik tautan tidak dikenal.',
    reflections: [
      'Bagaimana algoritma media sosial dapat membentuk ruang gema tanpa kita sadari?',
      'Sikap apa yang harus diambil bila menemukan karya teman diunggah ulang tanpa izin?',
    ],
    practiceTask:
      'Buat panduan singkat 1 halaman "Lima Kebiasaan Aman Bermedia Sosial" untuk siswa kelas X baru.',
  },
  {
    id: 'info_x_genap_bab3',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Praktika Lintas Bidang',
    theme: 'Proyek Kolaboratif & Prototipe',
    subtitle: 'Menjalankan siklus artefak komputasional bersama tim: manajer proyek, desainer, pemrogram, dan penguji.',
    minutes: 50,
    palette: 'emerald',
    motif: 'info_code',
    eyebrow: 'Informatika · Kelas X Genap',
    chips: ['Peran Tim', 'Prototipe', 'Presentasi'],
    objectives: [
      'Membagi peran tim pengembangan secara seimbang: manajer proyek, desainer, pemrogram, dan penguji.',
      'Melaksanakan siklus pengembangan artefak komputasional dari masalah hingga presentasi.',
      'Mengevaluasi umpan balik pengujian untuk menyempurnakan prototipe.',
    ],
    summary:
      'Praktika Lintas Bidang menyatukan seluruh materi informatika dalam satu proyek kelompok nyata untuk menjawab persoalan di lingkungan sekolah maupun masyarakat.',
    sections: [
      {
        heading: '1. Pembagian Peran dalam Tim Proyek',
        body: 'Setiap proyek lintas bidang dijalankan melalui peran saling melengkapi: manajer proyek mengatur jadwal dan komunikasi, desainer merancang tampilan dan alur pengguna, pemrogram membangun logika/sistem, serta penguji memastikan solusi berjalan tanpa galat.',
        highlights: [
          'Keempat peran tetap saling membantu dan berbagi catatan progres mingguan.',
          'Jadwal kerja dibagi menjadi tonggak kecil (milestones) agar mudah dipantau.',
          'Dokumentasi setiap keputusan mencegah kebingungan saat revisi.',
        ],
        caption: 'Empat peran kunci tim: manajer proyek, desainer, pemrogram, dan penguji.',
      },
      {
        heading: '2. Siklus Pengembangan Artefak Komputasional',
        body: 'Tim mulai dari mengamati masalah nyata di sekitar (misalnya jadwal piket, antrean kantin, atau literasi sampah), merancang solusi teknologi, membuat prototipe sederhana, melakukan pengujian bersama calon pengguna, lalu memperbaiki kekurangan.',
        highlights: [
          'Fokus pada solusi paling sederhana yang benar-benar memecahkan inti masalah.',
          'Prototipe awal boleh berupa sketsa layar, lembar kerja interaktif, atau program mini.',
          'Pengujian lapangan sering mengungkap kebutuhan pengguna yang terlewat.',
        ],
        caption: 'Alur berulang proyek: masalah → desain → prototipe → uji → presentasi.',
      },
      {
        heading: '3. Presentasi dan Refleksi Karya',
        body: 'Di akhir proyek, tim mempresentasikan manfaat produk, demonstrasi singkat prototipe, kendala teknis yang dihadapi, serta rencana pengembangan berikutnya secara jujur.',
        highlights: [
          'Tunjukkan perbandingan kondisi sebelum dan sesudah ada solusi.',
          'Beri ruang tanya jawab agar mendapat masukan segar dari kelas lain.',
          'Catat pelajaran terbaik tim untuk bekal proyek kelas XI.',
        ],
        caption: 'Menyampaikan nilai manfaat dan hasil uji prototipe secara meyakinkan.',
      },
    ],
    concepts: [
      ['Artefak Komputasional', 'Produk karya berbasis komputasi seperti aplikasi, simulasi, model data, atau alat bantu digital.'],
      ['Prototipe', 'Versi awal sederhana dari suatu solusi untuk diuji coba sebelum dibuat skala penuh.'],
      ['Penguji (Tester)', 'Anggota tim yang memeriksa bug, alur penggunaan, dan kesesuaian hasil terhadap tujuan.'],
    ],
    workedExample:
      'Ide proyek sekolah: aplikasi spreadsheet pelacak bank sampah kelas dengan grafik otomatis poin daur ulang mingguan untuk memotivasi siswa memilah plastik dan kertas.',
    reflections: [
      'Masalah kecil apa di lingkungan SMAN 2 Buay Bahuga yang layak dipecahkan lewat proyek digital?',
      'Bagaimana cara menyelesaikan perbedaan desain antara anggota tim secara dewasa?',
    ],
    practiceTask:
      'Tulis proposal proyek 1 halaman memuat judul, masalah, pembagian 4 peran tim, jadwal 4 minggu, dan bentuk prototipe yang akan dibuat.',
  },
  {
    id: 'info_x_genap_bab4',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Analisis Data Dasar',
    theme: 'Scraping, Cleaning & Grafik',
    subtitle: 'Mengenal pengumpulan data, pembersihan data kotor (data cleaning), hingga penyajian grafik yang akurat.',
    minutes: 45,
    palette: 'amber',
    motif: 'ai_data',
    eyebrow: 'Informatika · Kelas X Genap',
    chips: ['Web Scraping', 'Data Cleaning', 'Visualisasi'],
    objectives: [
      'Menjelaskan konsep pengumpulan data digital termasuk pengenalan web scraping.',
      'Menerapkan langkah dasar pembersihan data (data cleaning) dari kesalahan format atau duplikasi.',
      'Memilih jenis grafik yang tepat agar tren informasi mudah ditafsirkan.',
    ],
    summary:
      'Pada sejumlah alur belajar kelas X, analisis data melatih siswa mengubah data mentah berantakan menjadi informasi bersih dan grafik yang mendukung pengambilan keputusan.',
    sections: [
      {
        heading: '1. Pengumpulan Data dan Web Scraping',
        body: 'Data dapat dihimpun lewat survei formulir daring, arsip terbuka resmi, maupun pengenalan web scraping—teknik otomatis mengekstrak data terstruktur dari halaman web publik secara etis sesuai izin situs.',
        highlights: [
          'Selalu periksa keabsahan sumber dan izin penggunaan sebelum mengumpulkan data.',
          'Simpan salinan data mentah asli sebagai cadangan sebelum diedit.',
          'Catat tanggal pengambilan data karena informasi daring dapat berubah.',
        ],
        caption: 'Ragam sumber data digital serta etika pengumpulan data publik.',
      },
      {
        heading: '2. Pembersihan Data (Data Cleaning)',
        body: 'Data mentah kerap memuat spasi berlebih, penulisan tidak seragam (misal "Way Kanan" dan "waykanan"), data ganda, atau sel kosong. Data cleaning menertibkan seluruh masalah tersebut sebelum analisis dijalankan.',
        highlights: [
          'Hapus baris duplikat dan seragamkan kapitalisasi serta satuan ukuran.',
          'Tangani nilai kosong dengan tanda jelas, jangan asal mengganti dengan nol bila bermakna lain.',
          'Data yang bersih mencegah grafik menghasilkan kesimpulan keliru.',
        ],
        caption: 'Prinsip utama analisis: data bersih menghasilkan kesimpulan terpercaya.',
      },
      {
        heading: '3. Visualisasi Grafik yang Tepat',
        body: 'Pilih grafik sesuai jenis pesan: grafik batang membandingkan kategori, grafik garis memantau perubahan terhadap waktu, dan diagram lingkaran menampilkan proporsi bagian dari keseluruhan secara sederhana.',
        highlights: [
          'Berikan judul jelas, label sumbu, dan satuan angka yang akurat.',
          'Hindari memasukkan terlalu banyak irisan pada diagram lingkaran.',
          'Tuliskan satu kalimat kesimpulan utama tepat di bawah grafik.',
        ],
        caption: 'Pemilihan jenis grafik agar pola tersembunyi langsung terbaca.',
      },
    ],
    concepts: [
      ['Web Scraping', 'Teknik mengambil informasi terstruktur dari halaman web publik secara otomatis dan etis.'],
      ['Data Cleaning', 'Proses mendeteksi dan memperbaiki data kotor, duplikat, kosong, atau salah format.'],
      ['Visualisasi Data', 'Penyajian hasil olahan angka ke bentuk grafik atau bagan agar cepat dipahami.'],
    ],
    workedExample:
      'Sebelum menghitung rata-rata penjualan kantin dari formulir, seragamkan semua format angka dari "Rp10.000" dan "10000" menjadi numerik murni 10000 lalu hapus catatan ganda.',
    reflections: [
      'Apa akibatnya jika sebuah laporan mengambil keputusan dari data yang belum dibersihkan?',
      'Grafik apa yang paling cocok untuk memantau jumlah kehadiran siswa selama 6 bulan?',
    ],
    practiceTask:
      'Ambil satu tabel survei kecil kelas (minimal 10 baris), bersihkan penulisan yang tidak seragam, lalu sajikan satu grafik perbandingan beserta dua kesimpulan singkat.',
  },

  // --- KELAS XI GANJIL (3 buku) ---
  {
    id: 'info_xi_ganjil_bab1',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Tentang Informatika & Computational-X',
    theme: '8 Elemen & Lintas Disiplin',
    subtitle: 'Memetakan 8 elemen utama informatika, integrasi Bioinformatics hingga Computational Laws, serta literasi fakta.',
    minutes: 45,
    palette: 'cyan',
    motif: 'info_code',
    eyebrow: 'Informatika · Kelas XI Ganjil',
    chips: ['8 Elemen', 'Computational-X', 'Cek Fakta'],
    objectives: [
      'Memahami keterkaitan delapan elemen utama informatika sebagai satu kesatuan sistem.',
      'Menjelaskan contoh informatika lintas bidang (Computational-X) seperti Bioinformatics, Computational Chemistry, dan Computational Laws.',
      'Menerapkan literasi informasi digital untuk memverifikasi kredibilitas sumber secara mandiri.',
    ],
    summary:
      'Sebagai mata pelajaran pilihan kelas XI, Informatika memperdalam delapan pilar pengetahuan serta penerapannya dalam berbagai disiplin ilmu modern (Computational-X).',
    sections: [
      {
        heading: '1. Delapan Elemen Utama Informatika',
        body: 'Seluruh kurikulum informatika saling terhubung dalam delapan elemen: Berpikir Komputasional, TIK, Sistem Komputer, Jaringan Komputer dan Internet, Analisis Data, Algoritma dan Pemrograman, Dampak Sosial Informatika, serta Praktik Lintas Bidang.',
        highlights: [
          'Tidak ada elemen yang berdiri terpisah dalam pengembangan solusi nyata.',
          'Pemahaman jaringan mendukung analisis data cloud dan aplikasi terhubung.',
          'Dampak sosial menjadi kompas etis atas seluruh karya teknologi.',
        ],
        caption: 'Integrasi delapan pilar pengetahuan informatika sebagai satu ekosistem utuh.',
      },
      {
        heading: '2. Informatika Lintas Bidang (Computational-X)',
        body: 'Komputasi kini mendorong terobosan besar di bidang lain: Bioinformatics menganalisis urutan DNA dan protein, Computational Chemistry memodelkan reaksi molekul tanpa uji fisik berulang, sedangkan Computational Laws membantu pengolahan regulasi hukum skala besar.',
        highlights: [
          'Simulasi komputasi mempercepat riset vaksin dan obat-obatan baru.',
          'Ahli lintas bidang sangat dicari karena menjembatani sains dan teknologi.',
          'Hampir setiap profesi masa depan memanfaatkan pengolahan data digital.',
        ],
        caption: 'Kolaborasi ilmu komputer dengan biologi, kimia, dan hukum melalui Computational-X.',
      },
      {
        heading: '3. Literasi Informasi Digital Independen',
        body: 'Siswa dilatih bernavigasi di lautan informasi dengan mengecek kredibilitas penulis, membandingkan sumber resmi, membedakan opini dari data riset, dan menolak menyebarkan klaim tanpa verifikasi.',
        highlights: [
          'Periksa tanggal publikasi dan afiliasi institusi penulis artikel.',
          'Telusuri klaim sensasional ke jurnal atau lembaga resmi terkait.',
          'Catat tautan referensi yang sah untuk setiap tugas ilmiah.',
        ],
        caption: 'Keterampilan bernavigasi kritis dan cek fakta di ekosistem informasi digital.',
      },
    ],
    concepts: [
      ['Bioinformatics', 'Penerapan metode komputasi untuk menganalisis dan memahami data biologis seperti DNA dan protein.'],
      ['Computational-X', 'Integrasi ilmu komputer ke dalam berbagai disiplin ilmu lain guna mempercepat inovasi.'],
      ['Kredibilitas Sumber', 'Tingkat keandalan suatu informasi berdasarkan keahlian penulis, bukti, dan verifikasi.'],
    ],
    workedExample:
      'Kajian contoh: dalam memetakan penyebaran penyakit menular, Bioinformatics memakai algoritma pencocokan urutan genetik untuk melacak mutasi virus jauh lebih cepat dibanding pemeriksaan manual.',
    reflections: [
      'Bidang mata pelajaran apa di SMA yang paling menarik jika digabungkan dengan informatika?',
      'Bagaimana cara membedakan artikel sains kredibel dari artikel promosi terselubung di internet?',
    ],
    practiceTask:
      'Pilih satu bidang minatmu (biologi, ekonomi, geografi, atau seni) lalu tulis esai singkat tentang 2 penerapan komputasi modern di bidang tersebut.',
  },
  {
    id: 'info_xi_ganjil_bab2',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Strategi Algoritmik & Pemrograman',
    theme: 'Rekursi, Greedy & Dynamic Programming',
    subtitle: 'Siklus pengembangan perangkat lunak, strategi optimasi lanjutan, serta struktur data array, char, dan string.',
    minutes: 55,
    palette: 'indigo',
    motif: 'info_code',
    eyebrow: 'Informatika · Kelas XI Ganjil',
    chips: ['Rekursi', 'Greedy & DP', 'Array & String'],
    objectives: [
      'Menjelaskan siklus sistematis pemrograman: analisis masalah, perancangan, coding, dan testing.',
      'Membedakan pendekatan rekursi, algoritma greedy, dan pemrograman dinamis (dynamic programming).',
      'Menggunakan struktur data larik (array), karakter (char), dan string dalam pemrograman.',
    ],
    summary:
      'Bab inti kelas XI ini menjembatani pola pikir komputasional lanjutan dengan penulisan kode efisien menggunakan strategi algoritmik modern dan pengolahan teks/larik.',
    sections: [
      {
        heading: '1. Proses dan Siklus Pemrograman',
        body: 'Pengembangan perangkat lunak yang andal berjalan berurutan: analisis kebutuhan masalah, perancangan algoritma dan struktur data, penulisan kode (coding), serta pengujian (testing) menggunakan berbagai skenario uji untuk menemukan kesalahan sejak dini.',
        highlights: [
          'Merancang lebih dulu di kertas menghemat banyak waktu saat debugging.',
          'Uji kasus batas seperti input kosong, nol, atau nilai maksimum.',
          'Tulis komentar singkat agar kode mudah dibaca kembali.',
        ],
        caption: 'Empat fase kerja pemrogram: analisis → perancangan → coding → testing.',
      },
      {
        heading: '2. Rekursi, Greedy, dan Dynamic Programming',
        body: 'Rekursi menyelesaikan persoalan dengan fungsi yang memanggil dirinya sendiri hingga mencapai kasus dasar (base case). Algoritma Greedy mengambil pilihan paling optimal di setiap langkah saat ini. Pemrograman Dinamis (Dynamic Programming) menyimpan hasil sub-masalah agar tidak dihitung ulang berulang kali.',
        highlights: [
          'Setiap fungsi rekursi wajib punya base case agar tidak berhenti selamanya.',
          'Greedy cepat dipakai misalnya saat menukar koin dengan jumlah lembar paling sedikit.',
          'DP sangat efisien untuk masalah tumpang tindih seperti deret Fibonacci besar.',
        ],
        caption: 'Perbandingan tiga strategi algoritmik untuk masalah kompleks dan optimasi.',
      },
      {
        heading: '3. Struktur Data Larik (Array), Char, dan String',
        body: 'Array menyimpan banyak nilai bertipe sama dalam satu nama variabel berindeks mulai dari 0. Karakter (char) mewakili satu huruf/simbol, sedangkan string adalah untaian karakter yang membentuk kata atau kalimat dalam C/C++ maupun Python.',
        highlights: [
          'Pengaksesan elemen array lewat indeks berjalan sangat cepat.',
          'String dapat diolah untuk menghitung panjang teks, memotong kata, atau mencari pola.',
          'Waspadai akses di luar batas indeks array (out of bounds).',
        ],
        caption: 'Pengorganisasian koleksi nilai dan teks menggunakan array, char, dan string.',
      },
    ],
    concepts: [
      ['Rekursi', 'Teknik pemrograman ketika suatu fungsi memanggil dirinya sendiri menuju kondisi berhenti (base case).'],
      ['Algoritma Greedy', 'Strategi pemecahan masalah dengan memilih opsi terbaik lokal di setiap tahapan.'],
      ['Dynamic Programming', 'Metode optimasi yang menyimpan hasil sub-masalah sebelumnya untuk menghindari hitung ulang.'],
    ],
    workedExample:
      'Contoh Greedy kembalian Rp17.000 dengan pecahan 10k, 5k, 2k, 1k: ambil 10.000 → sisa 7.000 ambil 5.000 → sisa 2.000 ambil 2.000 (total 3 lembar paling optimal).',
    reflections: [
      'Mengapa Dynamic Programming jauh lebih cepat daripada rekursi polos untuk menghitung Fibonacci ke-40?',
      'Bagaimana array mempermudah penyimpanan nilai 36 siswa dalam satu program?',
    ],
    practiceTask:
      'Tuliskan kode atau pseudocode untuk memeriksa apakah suatu string merupakan palindrom (dibaca sama dari depan dan belakang) menggunakan indeks karakter.',
  },
  {
    id: 'info_xi_ganjil_bab3',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Berpikir Kritis & DSI',
    theme: 'Smart Farming & Telemedicine',
    subtitle: 'Mengevaluasi penerapan IoT pertanian dan kecerdasan buatan di bidang kesehatan secara objektif serta etis.',
    minutes: 45,
    palette: 'emerald',
    motif: 'info_network',
    eyebrow: 'Informatika · Kelas XI Ganjil',
    chips: ['Berpikir Kritis', 'Smart Farming', 'Telemedicine'],
    objectives: [
      'Mengevaluasi argumen, mengenali bias informasi, dan mengambil keputusan berbasis data valid.',
      'Menganalisis manfaat dan tantangan sosial-ekonomi smart farming/IoT di bidang pertanian.',
      'Mengkaji inovasi telemedicine, rekam medis elektronik, dan isu privasi pasien di bidang kesehatan.',
    ],
    summary:
      'Kemampuan berpikir kritis melatih siswa menimbang manfaat sekaligus risiko penerapan teknologi komputasi di dua sektor strategis Indonesia: pertanian dan kesehatan.',
    sections: [
      {
        heading: '1. Pengantar Berpikir Kritis Berbasis Data',
        body: 'Berpikir kritis bukan menolak teknologi, melainkan menilai klaim secara seimbang berdasarkan bukti valid, memeriksa kepentingan di balik informasi, serta menimbang siapa yang diuntungkan dan siapa yang mungkin terdampak.',
        highlights: [
          'Pisahkan fakta terukur dari opini pribadi atau jargon pemasaran.',
          'Tanyakan apakah data uji mewakili kondisi masyarakat luas.',
          'Pertimbangkan risiko etis sebelum solusi diterapkan massal.',
        ],
        caption: 'Kerangka evaluasi kritis atas klaim inovasi teknologi digital.',
      },
      {
        heading: '2. Kajian Kritis Bidang Pertanian: Smart Farming',
        body: 'Sensor kelembapan tanah, irigasi otomatis, dan Internet of Things (IoT) membantu petani meningkatkan hasil panen serta menghemat air dan pupuk. Namun, tantangan biaya alat, kestabilan sinyal desa, dan pelatihan petani tetap harus dicermati.',
        highlights: [
          'Data sensor membantu menentukan waktu penyiraman tepat sasaran.',
          'Perlu pendampingan agar teknologi terjangkau bagi petani kecil di daerah.',
          'Pemeliharaan perangkat elektronik di lahan terbuka membutuhkan perhatian ekstra.',
        ],
        caption: 'Peluan produktivitas smart farming beserta tantangan sosial-ekonomi di pedesaan.',
      },
      {
        heading: '3. Kajian Kritis Bidang Kesehatan: AI & Telemedicine',
        body: 'Inovasi rekam medis elektronik, diagnosis berbantuan AI, dan konsultasi telemedicine memperluas akses layanan kesehatan ke daerah jauh. Di sisi lain, keamanan data sensitif pasien, risiko salah diagnosis mesin, dan ketimpangan internet wajib diawasi.',
        highlights: [
          'AI kesehatan berperan sebagai pendukung keputusan, bukan pengganti mutlak dokter.',
          'Kebocoran data rekam medis berdampak serius pada privasi pasien.',
          'Akses telemedicine harus diiringi kepastian layanan obat dan rujukan.',
        ],
        caption: 'Keseimbangan kemudahan telemedicine dan perlindungan privasi pasien.',
      },
    ],
    concepts: [
      ['Smart Farming', 'Penggunaan sensor otomatis, IoT, dan analisis data untuk meningkatkan efisiensi pertanian.'],
      ['Telemedicine', 'Pemberian layanan konsultasi dan pemantauan kesehatan jarak jauh melalui teknologi digital.'],
      ['Bias Informasi', 'Kecenderungan data atau argumen condong ke satu sisi sehingga mengaburkan penilaian objektif.'],
    ],
    workedExample:
      'Diskusi kritis: sebelum menerapkan sistem penyiram otomatis berbasis IoT di kebun singkong atau kopi Way Kanan, tim perlu menghitung biaya alat, sumber daya listrik/surya, dan alternatif manual saat sinyal terputus.',
    reflections: [
      'Menurutmu manfaat terbesar apa dari smart farming bagi petani di Kabupaten Way Kanan?',
      'Mengapa rekam medis digital menuntut standar keamanan lebih ketat dibanding catatan biasa?',
    ],
    practiceTask:
      'Buat matriks pro-kontra (masing-masing 3 poin) tentang pemanfaatan AI diagnosis kesehatan atau irigasi otomatis IoT di daerahmu.',
  },

  // --- KELAS XI GENAP (3 buku) ---
  {
    id: 'info_xi_genap_bab1',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Jaringan Komputer & Internet (JKI)',
    theme: 'OSI 7 Layer, Packet Switching & Cyber Security',
    subtitle: 'Mendalami arsitektur jaringan, enkapsulasi 7 lapisan OSI/TCP-IP, pengalamatan IP, serta kontrol akses jaringan.',
    minutes: 50,
    palette: 'teal',
    motif: 'info_network',
    eyebrow: 'Informatika · Kelas XI Genap',
    chips: ['OSI 7 Layer', 'Packet Switching', 'Cyber Security'],
    objectives: [
      'Menganalisis kelebihan dan kekurangan berbagai topologi serta arsitektur jaringan.',
      'Menjelaskan 7 lapisan model OSI dan kaitannya dengan TCP/IP termasuk proses enkapsulasi.',
      'Memahami mekanisme packet switching, pengalamatan IP, deteksi kesalahan, dan kontrol akses jaringan.',
    ],
    summary:
      'Pada kelas XI semester genap, materi jaringan memasuki pembahasan teknis bagaimana pesan dipecah menjadi paket, melintasi lapisan protokol OSI/TCP-IP, hingga tiba aman di tujuan.',
    sections: [
      {
        heading: '1. Model Referensi OSI dan TCP/IP',
        body: 'Komunikasi jaringan mengikuti 7 lapisan OSI: Physical, Data Link, Network, Transport, Session, Presentation, dan Application. Di sisi pengirim terjadi enkapsulasi (penambahan informasi kontrol di tiap lapis), sedangkan di sisi penerima terjadi dekapsulasi.',
        highlights: [
          'Lapisan Application berinteraksi langsung dengan browser dan aplikasi email.',
          'Lapisan Network mengatur alamat IP dan pemilihan jalur antar jaringan.',
          'Lapisan Physical meneruskan bit data berupa sinyal listrik, cahaya, atau radio.',
        ],
        caption: 'Tujuh lapisan standar OSI yang menyeragamkan komunikasi lintas merek perangkat.',
      },
      {
        heading: '2. Packet Switching dan Deteksi Kesalahan',
        body: 'File besar tidak dikirim sekaligus, melainkan dipecah menjadi paket-paket kecil (packet switching) berlabel alamat IP asal dan tujuan. Paket dapat melewati jalur berbeda lalu disusun ulang secara utuh dengan mekanisme deteksi dan perbaikan error.',
        highlights: [
          'Packet switching membuat jalur internet tetap efisien walau satu ruas sibuk.',
          'Setiap paket memuat nomor urut untuk penyusunan ulang yang benar.',
          'Paket yang rusak atau hilang saat transmisi akan diminta kirim ulang otomatis.',
        ],
        caption: 'Pemecahan pesan menjadi paket berlabel IP dan penyusunan ulang di perangkat tujuan.',
      },
      {
        heading: '3. Konfigurasi Dasar Cyber Security',
        body: 'Keamanan jaringan bertumpu pada tata kelola kontrol akses: hanya pengguna dan perangkat sah yang boleh masuk, kata sandi bawaan router diganti, serta pemisahan jaringan tamu dari jaringan internal.',
        highlights: [
          'Gunakan protokol enkripsi Wi-Fi modern seperti WPA2 atau WPA3.',
          'Batasi hak akses pengguna sesuai kebutuhannya (least privilege).',
          'Pantau perangkat asing yang terhubung ke router sekolah atau rumah.',
        ],
        caption: 'Tata kelola akses dan pengamanan perangkat jaringan dari ancaman peretasan.',
      },
    ],
    concepts: [
      ['Enkapsulasi', 'Proses membungkus data dengan header kontrol pada setiap lapisan OSI saat dikirim.'],
      ['Packet Switching', 'Teknik memecah data menjadi paket kecil untuk dikirim terpisah melalui jalur jaringan.'],
      ['Kontrol Akses', 'Aturan yang menentukan siapa atau perangkat mana yang diizinkan mengakses sumber daya jaringan.'],
    ],
    workedExample:
      'Saat kamu mengunduh gambar 5 MB, server memecahnya menjadi ribuan paket kecil; tiap paket diberi header TCP/IP, melintas melewati beberapa router, lalu dirakit kembali oleh browser menjadi gambar utuh.',
    reflections: [
      'Mengapa pemecahan data menjadi paket kecil lebih tahan gangguan dibanding mengirim satu berkas utuh sekaligus?',
      'Langkah pengamanan apa yang paling sering diabaikan pemilik Wi-Fi rumahan?',
    ],
    practiceTask:
      'Susun tabel ringkas 7 lapisan OSI beserta satu contoh fungsi utama dan satu contoh perangkat atau protokol pada lapisan yang relevan.',
  },
  {
    id: 'info_xi_genap_bab2',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Aplikasi Mobile dengan AI',
    theme: 'MIT App Inventor & LookExtension',
    subtitle: 'Merancang aplikasi seluler berbasis blok visual yang mengintegrasikan pustaka pengenalan gambar kecerdasan artifisial.',
    minutes: 50,
    palette: 'purple',
    motif: 'ai_neural',
    eyebrow: 'Informatika · Kelas XI Genap',
    chips: ['App Inventor', 'Machine Learning', 'LookExtension'],
    objectives: [
      'Menjelaskan cara kerja dasar kecerdasan artifisial dan pembelajaran mesin dalam mengenali pola.',
      'Merancang antarmuka dan logika aplikasi mobile berbasis blok visual seperti MIT App Inventor.',
      'Menyematkan ekstensi AI (misalnya LookExtension) untuk klasifikasi objek visual sederhana.',
    ],
    summary:
      'Bab ini membawa siswa menciptakan aplikasi seluler cerdas yang mampu mengenali gambar nyata menggunakan pustaka AI siap pakai di lingkungan blok visual.',
    sections: [
      {
        heading: '1. Pengenalan Pola dengan Machine Learning',
        body: 'Model pembelajaran mesin dilatih memakai banyak contoh gambar atau suara agar mampu mengenali pola secara otomatis. Semakin beragam dan seimbang contoh latihnya, semakin akurat pula prediksi model saat bertemu objek baru.',
        highlights: [
          'Model mengembalikan label kategori sekaligus tingkat keyakinan (confidence score).',
          'Kualitas pencahayaan dan sudut kamera memengaruhi hasil pengenalan objek.',
          'Selalu uji model pada objek di luar data contoh agar tahu batas akurasinya.',
        ],
        caption: 'Cara kerja model pengenalan gambar menghasilkan label dan nilai keyakinan.',
      },
      {
        heading: '2. Perancangan dengan MIT App Inventor',
        body: 'MIT App Inventor membagi pembuatan aplikasi ke dua ruang: Designer untuk menyusun tombol, layar kamera, dan label teks, serta Blocks untuk merangkai logika interaksi seperti pemrograman puzzle.',
        highlights: [
          'Ikuti siklus terstruktur: analisis masalah, sketsa layar, implementasi blok, dan uji coba.',
          'Beri nama komponen secara deskriptif, misalnya TombolKamera dan LabelHasil.',
          'Uji langsung di ponsel menggunakan aplikasi pendamping.',
        ],
        caption: 'Pengembangan aplikasi seluler visual lewat ruang Designer dan Blocks.',
      },
      {
        heading: '3. Integrasi Pustaka AI (LookExtension)',
        body: 'Dengan menambahkan ekstensi seperti LookExtension, aplikasi dapat memotret objek melalui kamera ponsel lalu langsung menampilkan klasifikasi nama benda beserta terjemahan atau informasi edukasinya kepada pengguna.',
        highlights: [
          'Atur tampilan cadangan bila hasil keyakinan AI masih terlalu rendah.',
          'Hormati privasi pengguna dengan menjelaskan kapan kamera diakses.',
          'Kombinasikan hasil AI dengan tombol baca suara (TextToSpeech) untuk aksesibilitas.',
        ],
        caption: 'Integrasi kamera ponsel dengan LookExtension untuk klasifikasi visual instan.',
      },
    ],
    concepts: [
      ['MIT App Inventor', 'Platform pemrograman blok visual untuk membuat aplikasi Android tanpa mengetik kode panjang.'],
      ['LookExtension', 'Ekstensi pengenalan objek visual berbasis AI yang dapat disematkan ke proyek App Inventor.'],
      ['Confidence Score', 'Angka probabilitas yang menunjukkan seberapa yakin model AI terhadap prediksinya.'],
    ],
    workedExample:
      'Alur blok aplikasi pengenal sampah: saat TombolScan ditekan → ambil gambar → kirim ke LookExtension → jika hasil = "bottle" tampilkan teks "Sampah Plastik — Masukkan Tong Kuning".',
    reflections: [
      'Kegunaan apa yang paling membantu warga sekolah jika dipadukan dengan aplikasi kamera pengenal objek?',
      'Mengapa kita tetap harus menguji ulang keluaran AI sebelum dijadikan keputusan penting?',
    ],
    practiceTask:
      'Gambar sketsa antarmuka (wireframe) satu aplikasi mobile cerdas pilihanmu lengkap dengan daftar komponen dan alur blok logika utamanya.',
  },
  {
    id: 'info_xi_genap_bab3',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Proyek Analisis Data & PLB',
    theme: 'Dataset Lingkungan & Prediksi',
    subtitle: 'Bertindak layaknya data scientist: membersihkan dataset publik deforestasi/lingkungan hingga menyajikan infografis tren.',
    minutes: 50,
    palette: 'amber',
    motif: 'ai_data',
    eyebrow: 'Informatika · Kelas XI Genap',
    chips: ['Dataset Publik', 'Python/Sheet', 'Tren Lingkungan'],
    objectives: [
      'Mencari dan membersihkan dataset publik kredibel seperti data lingkungan atau deforestasi Indonesia.',
      'Mengolah data memakai spreadsheet atau Python untuk menemukan tren dan korelasi.',
      'Menyajikan wawasan analisis menjadi grafik, bagan, dan infografis yang informatif.',
    ],
    summary:
      'Proyek lintas bidang kelas XI menantang siswa mengolah dataset publik nyata untuk mengungkap tren lingkungan, membuat interpretasi objektif, serta menyarankan langkah tindak lanjut.',
    sections: [
      {
        heading: '1. Pengumpulan dan Pembersihan Dataset Publik',
        body: 'Data scientist memulai dari mencari dataset kredibel milik lembaga resmi (misalnya data tutupan hutan, curah hujan, atau kualitas udara). Tahap pembersihan menghapus baris rusak, menyelaraskan format tanggal, dan memeriksa angka anomali.',
        highlights: [
          'Catat metadata: sumber, tahun rilis, satuan, dan wilayah cakupan.',
          'Gunakan salinan lembar kerja terpisah antara data mentah dan data bersih.',
          'Periksa data pencilan (outlier) untuk memastikan bukan salah ketik.',
        ],
        caption: 'Standar ketelitian data scientist menyiapkan dataset publik sebelum diolah.',
      },
      {
        heading: '2. Pencarian Pola dan Korelasi',
        body: 'Dengan spreadsheet maupun bahasa Python, siswa menghitung rata-rata, persentase kenaikan/penurunan, serta hubungan (korelasi) antara dua variabel seperti penurunan luas hutan dan peningkatan kejadian banjir lokal.',
        highlights: [
          'Korelasi menunjukkan keterkaitan pola, bukan otomatis membuktikan sebab-akibat tunggal.',
          'Gunakan perbandingan tahunan agar tren jangka panjang terlihat jelas.',
          'Catat keterbatasan data agar kesimpulan tidak melebihi bukti yang ada.',
        ],
        caption: 'Mengungkap tren tahunan dan korelasi antarvariabel lingkungan.',
      },
      {
        heading: '3. Visualisasi dan Komunikasi Wawasan',
        body: 'Angka rumit diubah menjadi grafik bersih, bagan perbandingan, dan infografis dengan narasi singkat sehingga mudah dipakai guru, siswa, atau masyarakat untuk memahami urgensi kelestarian lingkungan.',
        highlights: [
          'Soroti satu temuan paling penting di judul grafik.',
          'Pastikan sumbu grafik dimulai dari skala jujur agar tidak menyesatkan pembaca.',
          'Sertakan satu rekomendasi aksi nyata yang bisa dijalankan sekolah.',
        ],
        caption: 'Mengubah temuan statistik menjadi cerita visual yang menggerakkan aksi.',
      },
    ],
    concepts: [
      ['Dataset Publik', 'Kumpulan data terbuka dari lembaga resmi yang dapat diunduh dan dianalisis untuk riset.'],
      ['Korelasi', 'Keterkaitan pola perubahan antara dua variabel data secara statistik.'],
      ['Outlier', 'Nilai data yang menyimpang jauh dari sebagian besar data lainnya.'],
    ],
    workedExample:
      'Analisis mini: dari tabel luas tutupan pohon 2018–2024, hitung persentase perubahan per tahun dengan rumus (Tahun Baru - Tahun Lama) / Tahun Lama × 100%, lalu gambarkan dalam grafik garis.',
    reflections: [
      'Mengapa kesimpulan ilmiah wajib menyertakan keterbatasan data yang digunakan?',
      'Isu lingkungan apa di Provinsi Lampung yang menarik dikaji menggunakan dataset publik?',
    ],
    practiceTask:
      'Rancang kerangka laporan proyek analisis data memuat pertanyaan riset, sumber dataset resmi, 3 tahap pembersihan, dan jenis grafik yang akan disajikan.',
  },

  // --- KELAS XII GANJIL (3 buku) ---
  {
    id: 'info_xii_ganjil_bab1',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Informatika Sekarang & Masa Depan',
    theme: 'Industri 4.0 & 4 Pilar Literasi',
    subtitle: 'Menelaah kecakapan, budaya, etika, dan keamanan digital di tengah ekosistem IoT, Big Data, AI, dan Cloud Computing.',
    minutes: 45,
    palette: 'cyan',
    motif: 'info_network',
    eyebrow: 'Informatika · Kelas XII Ganjil',
    chips: ['4 Pilar Digital', 'Industri 4.0', 'Cloud & Big Data'],
    objectives: [
      'Menguatkan pemahaman peran informatika di berbagai sektor kehidupan modern.',
      'Menerapkan empat pilar literasi digital: skills, culture, ethics, dan safety.',
      'Menjelaskan keterkaitan ekosistem Industri 4.0: IoT, Big Data, AI, dan Cloud Computing.',
    ],
    summary:
      'Bab pembuka kelas XII memetakan lanskap teknologi mutakhir yang akan segera dihadapi siswa di dunia kuliah dan kerja sekaligus memperkuat empat pilar literasi digital.',
    sections: [
      {
        heading: '1. Empat Pilar Literasi Digital',
        body: 'Penguasaan teknologi tidak lengkap tanpa keseimbangan empat pilar: digital skills (kecakapan teknis), digital culture (budaya dan wawasan kebangsaan daring), digital ethics (sopan santun dan kejujuran digital), serta digital safety (perlindungan diri dan data).',
        highlights: [
          'Keterampilan tinggi tanpa etika berisiko merugikan masyarakat.',
          'Digital culture menjaga nilai gotong royong dan bahasa santun di ruang maya.',
          'Digital safety melindungi identitas pribadi dari penipuan siber.',
        ],
        caption: 'Empat pilar utama pembentuk warga digital yang cakap dan beretika.',
      },
      {
        heading: '2. Ekosistem Revolusi Industri 4.0',
        body: 'Teknologi mutakhir saling menopang sebagai satu ekosistem: perangkat IoT mengumpulkan data lapangan secara otomatis, Big Data menampung volume raksasa tersebut, AI mengolah pola untuk prediksi cerdas, dan Cloud Computing menyediakan daya komputasi fleksibel lewat internet.',
        highlights: [
          'IoT menjadi indra pengumpul data di pabrik, rumah sakit, hingga perkebunan.',
          'Cloud mengurangi biaya pembelian server fisik bagi usaha rintisan.',
          'AI mempercepat analisis namun tetap membutuhkan pengawasan manusia.',
        ],
        caption: 'Sinergi IoT → Cloud Computing → Big Data → Kecerdasan Artifisial.',
      },
      {
        heading: '3. Kesiapan Siswa Menghadapi Masa Depan',
        body: 'Di era otomatisasi, kemampuan beradaptasi, belajar mandiri, berpikir kritis, dan berkolaborasi lintas bidang menjadi bekal utama agar lulusan SMA mampu menciptakan peluang baru di berbagai profesi.',
        highlights: [
          'Bangun portofolio proyek digital kecil sejak di bangku sekolah.',
          'Latih komunikasi efektif agar mampu menjelaskan solusi teknis kepada non-teknis.',
          'Pahami isu keberlanjutan energi dari pusat data skala besar.',
        ],
        caption: 'Kombinasi kecakapan teknis dan karakter adaptif untuk dunia kerja mendatang.',
      },
    ],
    concepts: [
      ['Digital Ethics & Safety', 'Pilar etika berperilaku santun serta keamanan melindungi data pribadi di ruang digital.'],
      ['Cloud Computing', 'Penyediaan layanan komputasi, penyimpanan, dan aplikasi secara fleksibel melalui internet.'],
      ['Industri 4.0', 'Era transformasi industri yang memadukan otomatisasi, IoT, Big Data, dan AI.'],
    ],
    workedExample:
      'Ekosistem kota cerdas: sensor lalu lintas (IoT) mengirim kepadatan jalan ke server Cloud → Big Data merekam pola harian → AI memprediksi titik macet dan mengatur durasi lampu lalu lintas otomatis.',
    reflections: [
      'Di antara empat pilar literasi digital, pilar mana yang paling sering lemah di pergaulan remaja?',
      'Bagaimana cara kamu menyiapkan diri menghadapi profesi baru yang mungkin belum ada hari ini?',
    ],
    practiceTask:
      'Pilih satu sektor (pertanian, pendidikan, atau UMKM) lalu gambarkan bagaimana IoT, Big Data, AI, dan Cloud dapat saling terhubung untuk meningkatkan efisiensinya.',
  },
  {
    id: 'info_xii_ganjil_bab2',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Sistem Komputer: SBC & Arduino',
    theme: 'Raspberry Pi, GPIO & Simulator',
    subtitle: 'Mengenal komputer papan tunggal Raspberry Pi, mikrokontroler Arduino, pin GPIO, serta simulasi UnoArduSim.',
    minutes: 50,
    palette: 'slate',
    motif: 'info_code',
    eyebrow: 'Informatika · Kelas XII Ganjil',
    chips: ['Raspberry Pi', 'Arduino', 'UnoArduSim'],
    objectives: [
      'Membedakan Single Board Computer (SBC) seperti Raspberry Pi dan mikrokontroler seperti Arduino.',
      'Menjelaskan fungsi pin General Purpose Input Output (GPIO) beserta komponen elektronika penunjang.',
      'Memanfaatkan simulator seperti UnoArduSim untuk merangkai dan menguji program secara aman.',
    ],
    summary:
      'Pada kelas XII, sistem komputer beralih dari teori PC menuju sistem tertanam modern seperti Raspberry Pi dan mikrokontroler Arduino yang menjadi otak perangkat pintar.',
    sections: [
      {
        heading: '1. Single Board Computer (SBC): Raspberry Pi',
        body: 'SBC adalah komputer mini lengkap di dalam satu papan sirkuit yang memuat mikroprosesor, memori, port koneksi, serta pin General Purpose Input Output (GPIO). Raspberry Pi sanggup menjalankan sistem operasi penuh untuk proyek otomasi, server mini, hingga kamera cerdas.',
        highlights: [
          'Pin GPIO memungkinkan program membaca sensor atau menyalakan lampu/motor.',
          'Cocok untuk tugas berat yang memerlukan jaringan, grafis, atau pemrosesan AI ringan.',
          'Tetap perhatikan catu daya stabil agar kartu memori sistem tidak rusak.',
        ],
        caption: 'Arsitektur komputer mini Raspberry Pi beserta antarmuka pin GPIO.',
      },
      {
        heading: '2. Single Board Controller: Arduino',
        body: 'Arduino adalah papan mikrokontroler sederhana yang dirancang khusus membaca masukan sensor dan mengendalikan aktuator secara langsung tanpa sistem operasi berat. Kode program ditulis lewat Arduino IDE lalu diunggah ke papan.',
        highlights: [
          'Sangat hemat daya dan langsung menjalankan satu tugas utama secara stabil.',
          'Terhubung dengan komponen penunjang seperti LED, resistor, buzzer, dan sensor jarak.',
          'Gunakan resistor pembatas arus agar lampu LED tidak terbakar.',
        ],
        caption: 'Peran mikrokontroler Arduino menghubungkan sensor input dan aktuator output.',
      },
      {
        heading: '3. Simulasi Rangkaian dengan UnoArduSim',
        body: 'Sebelum merakit perangkat fisik, simulator seperti UnoArduSim memungkinkan siswa menguji rangkaian elektronika virtual dan jalannya kode program tanpa risiko salah sambung kabel atau komponen rusak.',
        highlights: [
          'Periksa kesalahan logika dan urutan pin virtual secara langsung.',
          'Hemat biaya praktikum dan aman bagi pemula di laboratorium.',
          'Setelah simulasi stabil, barulah pindah ke perakitan papan fisik.',
        ],
        caption: 'Pengujian aman rangkaian mikrokontroler virtual sebelum dirakit secara fisik.',
      },
    ],
    concepts: [
      ['SBC (Single Board Computer)', 'Komputer mini utuh pada satu papan sirkuit seperti Raspberry Pi yang menjalankan OS.'],
      ['GPIO', 'General Purpose Input Output, pin serbaguna untuk menghubungkan papan ke sensor maupun aktuator.'],
      ['UnoArduSim', 'Perangkat lunak simulator untuk menguji rangkaian dan kode Arduino secara virtual.'],
    ],
    workedExample:
      'Rancangan lampu taman otomatis: sensor cahaya LDR dihubungkan ke pin analog input Arduino; jika nilai cahaya turun di bawah ambang batas, pin digital output menyalakan LED.',
    reflections: [
      'Kapan sebuah proyek lebih cocok memakai Arduino dibanding Raspberry Pi?',
      'Mengapa tahap simulasi penting dilakukan sebelum menyalakan rangkaian listrik nyata?',
    ],
    practiceTask:
      'Buat rancangan blok satu proyek Arduino sederhana (input, pemroses, output) lengkap dengan daftar komponen penunjang dan tujuan penggunaannya.',
  },
  {
    id: 'info_xii_ganjil_bab3',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Berpikir Komputasional & Bahasa C Arduino',
    theme: 'Sintaks C, #define, #include & Logika',
    subtitle: 'Pendalaman dekomposisi/abstraksi serta aturan penulisan kode Arduino memakai kurung kurawal, titik koma, variabel, dan operator.',
    minutes: 50,
    palette: 'indigo',
    motif: 'info_code',
    eyebrow: 'Informatika · Kelas XII Ganjil',
    chips: ['Bahasa C', '#define/#include', 'Dekomposisi'],
    objectives: [
      'Menerapkan dekomposisi, pengenalan pola, abstraksi, dan algoritma untuk persoalan logika serta pencarian.',
      'Menjelaskan struktur dasar program bahasa C Arduino beserta fungsi setup() dan loop().',
      'Menulis sintaks benar mencakup titik koma (;), kurung kurawal ({}), #define, #include, variabel, dan operator.',
    ],
    summary:
      'Bab ini mempertemukan strategi berpikir komputasional tingkat lanjut dengan keterampilan menuliskan kode bahasa C Arduino yang disiplin sintaks untuk mengendalikan perangkat keras.',
    sections: [
      {
        heading: '1. Pendalaman Empat Pilar Berpikir Komputasional',
        body: 'Persoalan logika dan pencarian (searching) yang rumit diselesaikan lewat dekomposisi (memecah sistem jadi blok kecil), pengenalan pola (melihat perilaku berulang), abstraksi (mengambil informasi inti), serta perancangan algoritma yang akurat.',
        highlights: [
          'Abstraksi membuang detail yang tidak memengaruhi hasil kontrol sensor.',
          'Pengenalan pola membantu menstandarkan pembacaan beberapa sensor serupa.',
          'Uji logika pencarian menggunakan penelusuran langkah demi langkah (tracing).',
        ],
        caption: 'Empat pilar komputasional dalam merancang algoritma sistem kendali.',
      },
      {
        heading: '2. Struktur dan Aturan Sintaks Bahasa C Arduino',
        body: 'Program Arduino memiliki dua fungsi wajib: setup() yang berjalan satu kali di awal dan loop() yang berulang terus-menerus. Aturan sintaks mencakup titik koma (;) di akhir pernyataan, kurung kurawal ({}) pembatas blok kode, #include untuk memuat pustaka, dan #define untuk konstanta.',
        highlights: [
          'Satu titik koma (;) yang hilang akan memicu galat kompilasi.',
          'Kurung kurawal buka "{" harus selalu memiliki pasangan tutup "}".',
          '#define mengganti nama simbol pin agar kode mudah dirawat.',
        ],
        caption: 'Aturan disiplin sintaks bahasa C Arduino: #include, #define, ";", dan "{}".',
      },
      {
        heading: '3. Variabel, Operator, dan Logika Kontrol',
        body: 'Nilai bacaan sensor disimpan pada variabel bertipe int atau float, dibandingkan memakai operator pembanding (>, <, ==), dan dihubungkan ke perintah digitalWrite() agar lampu, buzzer, atau motor bereaksi otomatis.',
        highlights: [
          'Gunakan konstanta jelas seperti #define PIN_LED 13 di bagian atas kode.',
          'Beri jeda delay() seperlunya agar pembacaan sensor stabil.',
          'Periksa kembali tipe data agar tidak terjadi pembulatan tak diinginkan.',
        ],
        caption: 'Mengolah nilai variabel sensor menjadi aksi kendali aktuator.',
      },
    ],
    concepts: [
      ['#include & #define', 'Direktif pra-pemroses C untuk mengimpor pustaka kode dan mendefinisikan konstanta/pin.'],
      ['setup() & loop()', 'Dua fungsi utama Arduino: konfigurasi awal sekali jalan dan eksekusi berulang selamanya.'],
      ['Tracing', 'Menelusuri nilai variabel baris demi baris untuk memverifikasi kebenaran logika algoritma.'],
    ],
    workedExample:
      'Cuplikan kode C Arduino:\n#define LED 13\nvoid setup() {\n  pinMode(LED, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(LED, HIGH);\n  delay(500);\n  digitalWrite(LED, LOW);\n  delay(500);\n}',
    reflections: [
      'Mengapa kehilangan satu tanda titik koma atau kurung kurawal dapat menghentikan seluruh kompilasi?',
      'Bagaimana cara kerja penamaan pin dengan #define mempermudah revisi saat pindah port?',
    ],
    practiceTask:
      'Tuliskan kode sederhana bahasa C Arduino yang menyalakan LED jika variabel suhu >= 30 dan mematikannya jika di bawah 30.',
  },

  // --- KELAS XII GENAP (3 buku) ---
  {
    id: 'info_xii_genap_bab1',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'JKI Lanjutan: IP, DNS & CIA Triad',
    theme: 'IPv4/IPv6, Routing & Firewall',
    subtitle: 'Memahami alamat IP, mekanisme DNS, routing antarjaringan, konfigurasi firewall, serta prinsip keamanan CIA triad.',
    minutes: 50,
    palette: 'teal',
    motif: 'info_network',
    eyebrow: 'Informatika · Kelas XII Genap',
    chips: ['IPv4/IPv6 & DNS', 'Routing', 'CIA Triad'],
    objectives: [
      'Menjelaskan peran alamat IP (IPv4 dan IPv6), DNS, serta proses routing paket antarjaringan.',
      'Menganalisis ancaman kabel/nirkabel beserta pertahanan enkripsi dan konfigurasi firewall.',
      'Menerapkan prinsip CIA triad (Confidentiality, Integrity, Availability) dan merancang jaringan lokal sederhana.',
    ],
    summary:
      'Semester akhir membahas jaringan skala luas: dari bagaimana nama situs berubah menjadi alamat IP lewat DNS hingga cara menjaga kerahasiaan, keutuhan, dan ketersediaan layanan.',
    sections: [
      {
        heading: '1. IPv4/IPv6, DNS, dan Routing',
        body: 'Setiap perangkat di internet membutuhkan alamat unik berupa IPv4 (32-bit) atau IPv6 (128-bit) yang kapasitasnya jauh lebih besar. Domain Name System (DNS) bertindak sebagai buku telepon yang menerjemahkan nama domain ke alamat IP, lalu router menjalankan proses routing memilih jalur paket.',
        highlights: [
          'IPv6 lahir untuk mengatasi keterbatasan jumlah alamat IPv4 global.',
          'Tanpa DNS, pengguna harus menghafal deretan angka IP tiap situs.',
          'Routing dinamis mencari rute alternatif bila satu jalur putus.',
        ],
        caption: 'Integrasi DNS penerjemah domain, alamat IPv4/IPv6, dan routing paket.',
      },
      {
        heading: '2. Keamanan Lanjutan: Enkripsi, Firewall & CIA Triad',
        body: 'Pertahanan jaringan berpedoman pada CIA triad: Confidentiality (kerahasiaan agar tidak terbaca pihak asing), Integrity (keutuhan agar data tidak diubah diam-diam), dan Availability (ketersediaan layanan agar tetap dapat diakses saat dibutuhkan).',
        highlights: [
          'Enkripsi menjaga Confidentiality; verifikasi hash menjaga Integrity.',
          'Firewall menyaring akses masuk dan keluar berdasarkan aturan port/alamat.',
          'Cadangan data (backup) mendukung Availability pasca gangguan sistem.',
        ],
        caption: 'Tiga prinsip utama keamanan informasi: kerahasiaan, integritas, dan ketersediaan.',
      },
      {
        heading: '3. Perancangan Proposal Jaringan Lokal',
        body: 'Merancang jaringan sekolah atau usaha kecil dimulai dari mendata jumlah perangkat, kebutuhan bandwidth, perangkat keras (switch, router, access point), penempatan kabel rapi, serta estimasi biaya yang realistis.',
        highlights: [
          'Pisahkan VLAN atau jaringan tamu dari jaringan administrasi sekolah.',
          'Pertimbangkan kemudahan perluasan perangkat di masa mendatang.',
          'Buat diagram topologi lengkap dengan label ruang dan alamat IP.',
        ],
        caption: 'Tahap menyusun proposal instalasi jaringan lokal yang aman dan terukur.',
      },
    ],
    concepts: [
      ['DNS', 'Domain Name System yang menerjemahkan nama situs mudah dibaca menjadi alamat IP numerik.'],
      ['IPv4 & IPv6', 'Dua generasi sistem pengalamatan internet dengan panjang 32-bit dan 128-bit.'],
      ['CIA Triad', 'Tiga pilar keamanan informasi: Confidentiality, Integrity, dan Availability.'],
    ],
    workedExample:
      'Ketika kamu membuka portal sekolah, DNS mencari alamat IP server → browser terhubung lewat HTTPS (Confidentiality) → firewall mengizinkan lalu lintas port 443 → halaman tampil utuh tanpa diubah (Integrity).',
    reflections: [
      'Mengapa serangan yang membuat server tidak bisa diakses (DoS) melanggar prinsip Availability?',
      'Keunggulan apa yang paling dirasakan pengguna berkat adanya layanan DNS?',
    ],
    practiceTask:
      'Susun rancangan mini kebutuhan perangkat keras dan topologi jaringan Wi-Fi untuk 3 ruang kelas beserta 3 aturan dasar firewall.',
  },
  {
    id: 'info_xii_genap_bab2',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'DSI Lanjutan: Lateral Reading & Hukum Digital',
    theme: 'Verifikasi Konten, HAKI & UU ITE',
    subtitle: 'Menguasai teknik membaca lateral untuk menangkal disinformasi serta memahami lisensi perangkat lunak dan UU ITE.',
    minutes: 45,
    palette: 'purple',
    motif: 'info_network',
    eyebrow: 'Informatika · Kelas XII Genap',
    chips: ['Lateral Reading', 'HAKI & Lisensi', 'UU ITE'],
    objectives: [
      'Menerapkan empat pilar literasi digital dan teknik lateral reading untuk memverifikasi teks, gambar, serta video.',
      'Memahami HAKI, jenis lisensi perangkat lunak, dan perlindungan data pribadi.',
      'Menjelaskan tanggung jawab hukum di ruang siber sesuai ketentuan UU ITE.',
    ],
    summary:
      'Warga digital dewasa harus mampu memverifikasi keaslian informasi multi-format sekaligus memahami batas hukum yang melindungi hak cipta dan privasi di Indonesia.',
    sections: [
      {
        heading: '1. Peran Digital di Berbagai Sektor',
        body: 'Informatika mengubah layanan pendidikan, ekonomi digital, pelayanan publik, hingga pola interaksi sosial. Kemajuan ini menuntut pelajar menilai dampak jangka panjang secara jernih termasuk kesenjangan akses.',
        highlights: [
          'Layanan publik digital memangkas antrean dan meningkatkan transparansi.',
          'Ekonomi digital memberi peluang bagi produk lokal menembus pasar nasional.',
          'Literasi merata penting agar tidak ada kelompok masyarakat yang tertinggal.',
        ],
        caption: 'Peran transformatif teknologi informasi di pendidikan, ekonomi, dan layanan publik.',
      },
      {
        heading: '2. Lateral Reading dan Verifikasi Konten',
        body: 'Lateral reading berarti meninggalkan sejenak situs yang sedang dibaca untuk membuka tab baru dan mengecek reputasi sumber tersebut lewat media kredibel lain. Teknik ini juga berlaku untuk verifikasi gambar (pencarian balik) dan keaslian video.',
        highlights: [
          'Jangan menilai keabsahan situs hanya dari tampilan grafis yang profesional.',
          'Waspadai potongan video tanpa konteks waktu dan lokasi lengkap.',
          'Bandingkan informasi penting minimal pada dua media tepercaya berbeda.',
        ],
        caption: 'Teknik membaca lateral untuk menangkal disinformasi teks, foto, dan video.',
      },
      {
        heading: '3. HAKI, Lisensi, dan UU ITE',
        body: 'Penggunaan perangkat lunak dan konten wajib mematuhi lisensi (berbayar, freeware, atau open source) serta menghormati HAKI. Di Indonesia, etika dan pelanggaran ruang digital seperti pencemaran nama baik atau penipuan diatur dalam UU ITE.',
        highlights: [
          'Open source bukan berarti tanpa aturan; tetap patuhi ketentuan lisensinya.',
          'Lindungi data pribadi diri sendiri dan jangan menyebarkan data orang lain tanpa izin.',
          'Jejak digital dapat menjadi bukti hukum yang mengikat.',
        ],
        caption: 'Kesadaran hukum digital mencakup lisensi perangkat lunak, privasi, dan UU ITE.',
      },
    ],
    concepts: [
      ['Lateral Reading', 'Teknik verifikasi informasi dengan mengecek reputasi sumber melalui tab atau situs kredibel lain.'],
      ['Lisensi Open Source', 'Izin perangkat lunak yang membuka kode sumber untuk dipelajari atau dimodifikasi sesuai aturan lisensi.'],
      ['UU ITE', 'Undang-Undang Informasi dan Transaksi Elektronik yang mengatur aktivitas serta pelanggaran ruang siber di Indonesia.'],
    ],
    workedExample:
      'Uji lateral reading: menemukan unggahan video "obat herbal instan" tanpa nama peneliti → buka tab baru, cari nama zat dan konfirmasi di laman resmi BPOM atau kementerian kesehatan.',
    reflections: [
      'Mengapa membaca lateral lebih ampuh dibanding hanya membaca ulang isi artikel yang dicurigai?',
      'Bagaimana sikap bertanggung jawab saat menerima unggahan sensitif yang belum tentu benar?',
    ],
    practiceTask:
      'Pilih satu berita viral bertema teknologi/pendidikan lalu praktikkan lateral reading dengan mencatat 3 bukti verifikasi dari sumber tepercaya.',
  },
  {
    id: 'info_xii_genap_bab3',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Proyek Akhir Praktika Lintas Bidang',
    theme: 'Project-Based Learning Terpadu',
    subtitle: 'Menuntaskan karya kelompok lintas disiplin dari observasi lapangan, desain komputasi, prototipe, hingga presentasi.',
    minutes: 55,
    palette: 'emerald',
    motif: 'info_code',
    eyebrow: 'Informatika · Kelas XII Genap',
    chips: ['PLB Kelompok', 'Prototipe Akhir', 'Laporan & Demo'],
    objectives: [
      'Mengintegrasikan berpikir komputasional, pemrograman, atau analisis data untuk memecahkan masalah disiplin ilmu lain.',
      'Menyelesaikan siklus proyek lengkap: observasi, perancangan, pembuatan artefak, pengujian, laporan, dan presentasi.',
      'Menunjukkan kolaborasi tim, etika data, dan refleksi hasil karya akhir.',
    ],
    summary:
      'Sebagai puncak pembelajaran Informatika SMA, proyek berbasis kelompok ini menyatukan seluruh keahlian lintas elemen untuk menciptakan solusi nyata bagi sains, sosial, lingkungan, atau kewirausahaan.',
    sections: [
      {
        heading: '1. Integrasi Lintas Disiplin Ilmu',
        body: 'Tim memilih satu masalah nyata di luar informatika murni—seperti sains, sosial, lingkungan, atau kewirausahaan—lalu memadukan algoritma, pemrograman, jaringan, atau analisis data sebagai alat penyelesaiannya.',
        highlights: [
          'Contoh: dasbor data penjualan UMKM, alat siram tanaman Arduino, atau aplikasi edukasi lokal.',
          'Rumuskan target manfaat yang dapat diukur sebelum mulai membuat kode.',
          'Pastikan seluruh hak cipta aset gambar dan data pihak ketiga dihormati.',
        ],
        caption: 'Informatika sebagai penggerak solusi di bidang sains, sosial, lingkungan, dan usaha.',
      },
      {
        heading: '2. Observasi hingga Pengujian Prototipe',
        body: 'Siklus pengembangan dimulai dengan observasi lapangan dan wawancara calon pengguna, identifikasi inti masalah, perancangan solusi komputasi, pembuatan prototipe/artefak digital, lalu pengujian berulang bersama pengguna nyata.',
        highlights: [
          'Simpan catatan versi pengembangan (log aktivitas) tiap pertemuan.',
          'Catat daftar bug dan perbaiki mulai dari yang paling berdampak.',
          'Uji prototipe di kondisi mendekati pemakaian asli.',
        ],
        caption: 'Alur kerja berbasis proyek dari observasi lapangan sampai pengujian terukur.',
      },
      {
        heading: '3. Laporan Akhir dan Presentasi Karya',
        body: 'Hasil proyek disusun ke dalam laporan terstruktur yang menjelaskan latar belakang, metode, hasil uji, dan refleksi kendala, kemudian dipresentasikan dengan demo langsung kepada guru dan rekan kelas.',
        highlights: [
          'Siapkan demo cadangan (rekaman/tangkapan layar) untuk berjaga jika koneksi terganggu.',
          'Berikan kesempatan setiap anggota menjelaskan kontribusi teknisnya.',
          'Jadikan karya terbaik sebagai portofolio pendidikan lanjutan.',
        ],
        caption: 'Menutup rangkaian belajar informatika SMA dengan laporan dan demonstrasi nyata.',
      },
    ],
    concepts: [
      ['Project-Based Learning', 'Model belajar berbasis penyelesaian proyek nyata secara mendalam dan kolaboratif.'],
      ['Observasi Lapangan', 'Pengumpulan kebutuhan langsung dari situasi nyata dan pengguna sasaran sebelum merancang.'],
      ['Portofolio Digital', 'Kumpulan dokumentasi karya terbaik sebagai bukti kompetensi untuk kuliah atau dunia kerja.'],
    ],
    workedExample:
      'Struktur laporan ringkas proyek akhir: (1) Judul & Latar Belakang Masalah, (2) Perancangan & Alat/Bahasa, (3) Hasil Prototipe & Tangkapan Layar, (4) Hasil Pengujian & Umpan Balik, (5) Kesimpulan & Refleksi Tim.',
    reflections: [
      'Keterampilan informatika apa selama kelas X–XII yang paling terasa manfaatnya dalam proyek akhir ini?',
      'Jika tim diberi tambahan waktu satu bulan, fitur apa yang paling ingin disempurnakan?',
    ],
    practiceTask:
      'Susun dokumen ringkasan eksekutif 1 halaman proyek akhir kelompokmu untuk siap dipresentasikan dalam gelar karya kelas XII.',
  },
]);
