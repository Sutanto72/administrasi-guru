import type { VideoSubjectSeedSpec } from './videoPembelajaranTypes';

export const VIDEO_DATA_B: Record<string, VideoSubjectSeedSpec> = {
  Biologi: {
    fase: 'Fase E/F',
    ganjil: {
      title: 'Sel, Keanekaragaman Hayati & Peran Ekosistem',
      durationMinutes: 6,
      summary: 'Mengenal struktur sel tumbuhan-hewan, tingkat keanekaragaman hayati Indonesia, serta jaring-jaring makanan.',
      objectives: ['Membedakan sel hewan dan tumbuhan dari organel utamanya.', 'Menjelaskan pentingnya menjaga keanekaragaman hayati lokal.'],
      hook: {
        points: ['Semua makhluk hidup berawal dari sel', 'Mengapa daun hijau mampu membuat makanan?', 'Kekayaan flora dan fauna Lampung'],
        narration: 'Bayangkan tubuh kita sebagai kota super sibuk dengan jutaan bangunan mungil bernama sel. Di video ini kita mengintip isi sel hingga ekosistem hutan tropis Indonesia.',
      },
      concept: {
        heading: 'Sel & Tingkat Keanekaragaman',
        points: ['Sel tumbuhan punya dinding sel & kloroplas; sel hewan tidak', 'Mitokondria: pusat penghasil energi sel', 'Keanekaragaman tingkat gen, jenis, dan ekosistem'],
        narration: 'Energi matahari masuk ke ekosistem melalui fotosintesis di kloroplas tumbuhan, lalu mengalir ke herbivora, karnivora, hingga pengurai.',
      },
      example: {
        heading: 'Ekosistem Sekitar Way Kanan',
        points: ['Sawah, kebun karet/kopi, sungai, dan taman sekolah', 'Hilangnya satu predator mengganggu keseimbangan populasi', 'Pelestarian satwa endemik menjaga rantai makanan'],
        narration: 'Ketika kita menjaga kebersihan sungai dan menanam pohon di pekarangan, kita sedang merawat tempat tinggal berbagai organisme bermanfaat.',
      },
      tips: {
        points: ['Gunakan tabel perbandingan sel hewan vs tumbuhan', 'Hubungkan tiap organel dengan analogi sehari-hari', 'Catat contoh flora/fauna asli daerahmu'],
        narration: 'Memakai analogi kota atau pabrik membuat fungsi organel sel jauh lebih mudah diingat.',
      },
      takeaways: ['Sel adalah unit struktural dan fungsional kehidupan.', 'Fotosintesis menyokong seluruh rantai makanan.', 'Keanekaragaman hayati menjaga stabilitas alam.'],
      reflection: 'Sebutkan satu contoh interaksi makhluk hidup yang bisa kamu amati di halaman rumah!',
    },
    genap: {
      title: 'Sistem Tubuh Manusia, Virus & Bioteknologi',
      durationMinutes: 6,
      summary: 'Keterkaitan organ tubuh dalam menjaga kesehatan, cara kerja virus vs bakteri, dan pemanfaatan bioteknologi ramah.',
      objectives: ['Membedakan ciri virus dan bakteri secara tepat.', 'Memberi contoh produk bioteknologi konvensional dan modern.'],
      hook: {
        points: ['Mengapa antibiotik tidak mempan untuk flu?', 'Bagaimana tempe dan yoghurt bisa dibuat?', 'Pertahanan alami tubuh melawan infeksi'],
        narration: 'Pernahkah kamu bertanya mengapa dokter tidak selalu memberi antibiotik saat batuk pilek? Jawabannya terletak pada perbedaan virus dan bakteri!',
      },
      concept: {
        heading: 'Imunitas & Bioteknologi',
        points: ['Virus butuh sel inang; antibiotik hanya membunuh bakteri', 'Vaksin melatih sistem imun mengenali patogen lebih awal', 'Bioteknologi: tempe, tape, yoghurt hingga insulin rekombinan'],
        narration: 'Tidak semua mikroorganisme merugikan. Banyak jamur dan bakteri baik membantu pencernaan serta menghasilkan makanan bergizi lewat fermentasi.',
      },
      example: {
        heading: 'Aplikasi Nyata Sehari-hari',
        points: ['Cuci tangan pakai sabun memutus penularan penyakit', 'Fermentasi kedelai dengan Rhizopus menghasilkan tempe', 'Pengomposan sampah organik oleh mikroba'],
        narration: 'Mengetahui cara kerja sistem imun membuat kita lebih bijak menjaga kebersihan, pola makan, dan penggunaan obat sesuai anjuran dokter.',
      },
      tips: {
        points: ['Pahami mekanisme kerja organ, bukan sekadar menghafal nama', 'Buat bagan alur pernapasan atau peredaran darah', 'Cek informasi kesehatan dari sumber tepercaya'],
        narration: 'Bagan alur sederhana sangat membantu memahami sistem tubuh manusia dengan utuh.',
      },
      takeaways: ['Virus berbeda dari bakteri dan cara penanganannya berbeda.', 'Bioteknologi memanfaatkan organisme untuk kesejahteraan.', 'Pencegahan selalu lebih baik daripada pengobatan.'],
      reflection: 'Produk bioteknologi konvensional apa yang paling sering dikonsumsi di rumahmu?',
    },
  },
  Fisika: {
    fase: 'Fase E/F',
    ganjil: {
      title: 'Pengukuran, Gerak Lurus & Hukum Newton',
      durationMinutes: 7,
      summary: 'Ketelitian alat ukur, perbedaan jarak-perpindahan dan GLB-GLBB, serta penerapan tiga Hukum Newton.',
      objectives: ['Membaca ketidakpastian dan angka penting hasil ukur.', 'Menjelaskan peristiwa sehari-hari dengan Hukum I, II, dan III Newton.'],
      hook: {
        points: ['Mengapa tubuh terdorong ke depan saat bus mengerem?', 'Cara mengukur tebal koin lebih akurat', 'Rahasia di balik gaya dorong roket'],
        narration: 'Fisika sebenarnya sedang terjadi setiap kali kamu mengerem sepeda atau melempar bola! Mari kita bedah rahasia gerak melalui Hukum Newton.',
      },
      concept: {
        heading: 'Tiga Hukum Newton & Gerak',
        points: ['Hukum I (Inersia): benda mempertahankan keadaan geraknya', 'Hukum II: ΣF = m · a (gaya sebanding percepatan)', 'Hukum III: gaya aksi = reaksi berlawanan arah'],
        narration: 'Semakin besar massa benda, semakin besar gaya yang dibutuhkan untuk mempercepatnya. Inilah alasan truk membutuhkan jarak pengereman lebih jauh daripada sepeda.',
      },
      example: {
        heading: 'Contoh di Jalan Raya',
        points: ['Sabuk pengaman melawan kelembaman saat rem mendadak', 'Mengayuh sepeda dengan gaya lebih kuat mempercepat laju', 'Kaki mendorong lantai ke belakang saat mulai berlari'],
        narration: 'Semua konsep gerak akan terasa masuk akal ketika kamu langsung menghubungkannya dengan pengalaman berkendara atau berolahraga.',
      },
      tips: {
        points: ['Selalu konversi satuan ke SI (meter, kg, sekon)', 'Gambar diagram gaya sebelum menghitung ΣF', 'Perhatikan arah positif dan negatif'],
        narration: 'Satu diagram panah gaya yang benar sering kali langsung membuka jawaban soal fisika.',
      },
      takeaways: ['Pengukuran teliti membutuhkan satuan baku SI.', 'GLB berkecepatan tetap; GLBB berpercepatan tetap.', 'Tiga Hukum Newton menjelaskan sebab gerak.'],
      reflection: 'Berikan satu contoh Hukum I atau III Newton yang kamu alami pagi ini!',
    },
    genap: {
      title: 'Usaha, Energi, Listrik Dinamis & Energi Terbarukan',
      durationMinutes: 7,
      summary: 'Hukum kekekalan energi mekanik, rangkaian listrik seri-paralel, serta transisi menuju energi surya dan angin.',
      objectives: ['Membedakan energi kinetik dan potensial.', 'Menganalisis keuntungan rangkaian listrik paralel di rumah.'],
      hook: {
        points: ['Mengapa lampu rumah dipasang paralel?', 'Perubahan energi pada pembangkit listrik', 'Mengapa panel surya cocok untuk Lampung?'],
        narration: 'Saat satu lampu kamar dimatikan, mengapa lampu ruang tamu tetap menyala? Jawabannya ada pada desain rangkaian paralel yang kita pelajari hari ini!',
      },
      concept: {
        heading: 'Energi & Rangkaian Listrik',
        points: ['Ek = ½mv² · Ep = mgh · Energi kekal hanya berubah bentuk', 'Hukum Ohm: V = I · R (tegangan, arus, hambatan)', 'Paralel: tegangan sama, jika satu putus lainnya tetap hidup'],
        narration: 'Energi tidak dapat diciptakan atau dimusnahkan, hanya berubah bentuk—dari energi cahaya matahari menjadi listrik pada panel surya.',
      },
      example: {
        heading: 'Hemat Energi di Rumah & Sekolah',
        points: ['Memakai lampu LED hemat daya dibanding lampu pijar', 'Mematikan kipas/AC dan mencabut pengisi daya tak terpakai', 'Memanfaatkan cahaya alami siang hari di ruang kelas'],
        narration: 'Mengetahui rumus daya P = V × I membuat kita sadar betapa besar penghematan biaya listrik bila disiplin mematikan peralatan.',
      },
      tips: {
        points: ['Pastikan suhu, daya, dan waktu dalam satuan tepat', 'Pisahkan perhitungan seri dan paralel bertahap', 'Gunakan Hukum Kekekalan Energi untuk soal jatuh bebas'],
        narration: 'Konsep kekekalan energi sering lebih cepat menyelesaikan soal daripada rumus kinematika panjang.',
      },
      takeaways: ['Energi selalu kekal dan hanya berubah bentuk.', 'Rangkaian paralel menjaga kenyamanan instalasi rumah.', 'Energi terbarukan menjaga kelestarian bumi.'],
      reflection: 'Langkah hemat listrik apa yang paling mudah dilakukan di kelasmu?',
    },
  },
  Ekonomi: {
    fase: 'Fase E/F',
    ganjil: {
      title: 'Kelangkaan, Biaya Peluang & Mekanisme Pasar',
      durationMinutes: 6,
      summary: 'Memahami mengapa manusia harus memilih skala prioritas, hukum permintaan-penawaran, dan terbentuknya harga pasar.',
      objectives: ['Menentukan skala prioritas dan biaya peluang.', 'Menjelaskan faktor yang menggeser permintaan dan penawaran.'],
      hook: {
        points: ['Uang saku terbatas, keinginan tak terbatas!', 'Apa yang dikorbankan saat memilih sesuatu?', 'Mengapa harga cabai naik menjelang hari raya?'],
        narration: 'Setiap hari kita sebenarnya adalah ekonom! Saat memutuskan membeli buku atau jajanan dengan uang saku terbatas, kamu sudah menerapkan ilmu ekonomi.',
      },
      concept: {
        heading: 'Prinsip Dasar & Harga Keseimbangan',
        points: ['Kelangkaan memunculkan pilihan dan biaya peluang', 'Hukum permintaan: harga naik → jumlah diminta turun', 'Harga keseimbangan terbentuk saat permintaan = penawaran'],
        narration: 'Biaya peluang adalah nilai pilihan terbaik yang harus kamu korbankan ketika memilih alternatif lain.',
      },
      example: {
        heading: 'Dinamika Pasar Lokal',
        points: ['Panen raya membuat pasokan melimpah dan harga turun', 'Lonjakan kebutuhan menjelang hari besar menaikkan harga', 'Skala prioritas: kebutuhan pokok dulu, keinginan belakangan'],
        narration: 'Menulis skala prioritas mingguan membantu pelajar mengelola uang saku lebih tenang sekaligus menyisihkan tabungan.',
      },
      tips: {
        points: ['Bedakan kebutuhan vs keinginan sebelum belanja', 'Gambar kurva permintaan turun & penawaran naik', 'Catat pengeluaran harian selama sepekan'],
        narration: 'Kebiasaan mencatat pengeluaran kecil adalah keterampilan finansial berharga seumur hidup.',
      },
      takeaways: ['Biaya peluang membantu mengambil pilihan rasional.', 'Harga pasar digerakkan permintaan dan penawaran.', 'Skala prioritas mencegah pemborosan.'],
      reflection: 'Contoh biaya peluang apa yang pernah kamu alami minggu ini?',
    },
    genap: {
      title: 'Inflasi, Perbankan, Literasi Keuangan & Kewirausahaan',
      durationMinutes: 6,
      summary: 'Mengenali dampak inflasi, fungsi bank dan pembayaran digital aman, serta dasar pencatatan kas usaha kecil.',
      objectives: ['Menjelaskan dampak inflasi terhadap daya beli uang.', 'Menerapkan keamanan dasar transaksi keuangan digital.'],
      hook: {
        points: ['Mengapa harga barang dulu lebih murah daripada sekarang?', 'Waspada pinjaman ilegal & penipuan digital', 'Menabung vs menyisihkan modal usaha'],
        narration: 'Pernah mendengar orang tua bercerita dulu jajanan hanya seratus rupiah? Itulah contoh nyata inflasi—kenaikan harga umum secara terus-menerus.',
      },
      concept: {
        heading: 'Mengelola Uang di Era Digital',
        points: ['Inflasi menurunkan daya beli jika pendapatan tetap', 'Bank menghimpun dana (tabungan) dan menyalurkan kredit', 'Keamanan digital: jaga PIN, OTP, dan hindari tautan asing'],
        narration: 'Menyimpan uang di lembaga resmi yang diawasi serta menghindari tawaran untung cepat tidak masuk akal melindungi keluarga dari penipuan.',
      },
      example: {
        heading: 'Pencatatan Kas Sederhana',
        points: ['Catat semua pemasukan dan pengeluaran secara terpisah', 'Hitung laba = pendapatan total − total biaya produksi', 'Pisahkan uang pribadi dan uang modal usaha'],
        narration: 'Sekecil apa pun usaha bazar siswa, memisahkan uang modal dan uang pribadi membuat usaha tetap sehat dan mudah dievaluasi.',
      },
      tips: {
        points: ['Terapkan pola sisihkan tabungan di awal, bukan sisa', 'Aktifkan verifikasi ganda pada akun pembayaran', 'Bandingkan harga sebelum membeli barang besar'],
        narration: 'Cerdas finansial bukan soal banyaknya uang, melainkan bijaknya pengelolaan.',
      },
      takeaways: ['Inflasi memengaruhi nilai riil tabungan.', 'Keamanan OTP dan PIN wajib dijaga setiap saat.', 'Catatan kas rapi adalah fondasi usaha sehat.'],
      reflection: 'Target tabungan pribadi apa yang ingin kamu capai semester ini?',
    },
  },
  Geografi: {
    fase: 'Fase E/F',
    ganjil: {
      title: 'Konsep Geografi, Peta, Penginderaan Jauh & SIG',
      durationMinutes: 6,
      summary: 'Cara membaca peta dengan benar, memahami prinsip lokasi dan jarak, serta manfaat peta digital/GIS sehari-hari.',
      objectives: ['Mengidentifikasi komponen pokok pada peta.', 'Menjelaskan manfaat citra satelit dan SIG bagi masyarakat.'],
      hook: {
        points: ['Bagaimana aplikasi peta tahu jalan macet?', 'Mengapa skala peta menentukan detail informasi?', 'Mengenal potensi wilayah Way Kanan lewat peta'],
        narration: 'Setiap kali kamu membuka peta navigasi di ponsel, sebenarnya kamu sedang memanfaatkan Sistem Informasi Geografis atau SIG! Yuk pahami cara kerjanya.',
      },
      concept: {
        heading: 'Unsur Peta & Prinsip Spasial',
        points: ['Judul, skala, arah utara, legenda, simbol, koordinat', 'Skala 1:100.000 artinya 1 cm peta = 1 km sebenarnya', 'SIG menggabungkan peta berlapis (jalan, sungai, permukiman)'],
        narration: 'Komponen legenda dan skala wajib diperhatikan supaya kita tidak salah membaca jarak tempuh atau makna warna wilayah pada peta.',
      },
      example: {
        heading: 'Manfaat Citra Satelit di Daerah',
        points: ['Memantau lahan pertanian, hutan, dan aliran sungai', 'Memetakan daerah rawan banjir dan longsor', 'Merencanakan rute angkutan dan fasilitas umum'],
        narration: 'Pemerintah daerah memakai peta tematik untuk menentukan lokasi sekolah, puskesmas, hingga jalur evakuasi bencana secara tepat.',
      },
      tips: {
        points: ['Cek arah mata angin sebelum menafsirkan lokasi', 'Latih konversi cm ke km menggunakan skala peta', 'Amati lapisan data pada peta digital sekitar sekolah'],
        narration: 'Biasakan membaca informasi spasial dengan kritis: di mana, mengapa di sana, dan apa dampaknya?',
      },
      takeaways: ['Peta yang baik memuat judul, skala, arah, dan legenda.', 'Penginderaan jauh merekam permukaan bumi dari jauh.', 'SIG membantu pengambilan keputusan berbasis lokasi.'],
      reflection: 'Masalah lingkungan lokal apa yang terbantu jika dipetakan dengan peta digital?',
    },
    genap: {
      title: 'Dinamika Atmosfer, Hidrosfer & Mitigasi Bencana',
      durationMinutes: 6,
      summary: 'Mengenali siklus air, perubahan iklim lokal, serta langkah kesiapsiagaan menghadapi banjir, angin kencang, dan gempa.',
      objectives: ['Menjelaskan tahapan siklus hidrologi.', 'Menyusun langkah sederhana mitigasi bencana di sekolah.'],
      hook: {
        points: ['Ke mana perginya air hujan setelah jatuh?', 'Mengapa musim kemarau terasa makin panjang?', 'Langkah penyelamatan 30 detik pertama saat gempa'],
        narration: 'Indonesia berada di kawasan tropis sekaligus cincin api. Memahami cuaca, siklus air, dan kesiapsiagaan bencana membantu kita melindungi diri dan keluarga.',
      },
      concept: {
        heading: 'Siklus Air & Kesiapsiagaan Bencana',
        points: ['Evaporasi → Kondensasi → Presipitasi → Infiltrasi', 'Menutup seluruh tanah dengan beton memperbesar banjir', 'Gempa: Lindungi kepala, Jauhi kaca, Turun lewat tangga'],
        narration: 'Saat gempa bumi, ingat langkah aman: merunduk, berlindung di bawah meja kuat, pegang kaki meja, dan jauhi benda yang mudah jatuh.',
      },
      example: {
        heading: 'Mitigasi Praktis di Sekolah & Rumah',
        points: ['Membuat lubang biopori/sumur resapan di halaman', 'Membersihkan selokan sebelum puncak musim hujan', 'Mengenali titik kumpul aman sekolah'],
        narration: 'Pencegahan banjir dimulai dari perilaku kecil: tidak membuang sampah ke selokan dan menjaga pohon tetap tumbuh.',
      },
      tips: {
        points: ['Simpan nomor darurat penting di ponsel', 'Pantau prakiraan cuaca BMKG saat cuaca ekstrem', 'Jangan gunakan lift ketika terjadi gempa'],
        narration: 'Kesiapsiagaan menghilangkan kepanikan dan menyelamatkan nyawa pada momen genting.',
      },
      takeaways: ['Infiltrasi air hujan penting untuk mencegah banjir.', 'Perubahan iklim membutuhkan adaptasi bersama.', 'Mitigasi selalu jauh lebih hemat dibanding pemulihan.'],
      reflection: 'Di mana titik kumpul aman di sekitar kelasmu bila terjadi keadaan darurat?',
    },
  },
  Sosiologi: {
    fase: 'Fase E/F',
    ganjil: {
      title: 'Interaksi Sosial, Nilai, Norma & Sosialisasi',
      durationMinutes: 6,
      summary: 'Memahami syarat interaksi sosial, pembentukan karakter melalui keluarga dan sekolah, serta pentingnya norma sosial.',
      objectives: ['Menjelaskan dua syarat terjadinya interaksi sosial.', 'Membedakan norma agama, kesusilaan, kesopanan, dan hukum.'],
      hook: {
        points: ['Mengapa manusia tidak bisa hidup sendirian?', 'Pengaruh lingkungan teman terhadap kebiasaan kita', 'Norma tak tertulis yang menjaga kenyamanan'],
        narration: 'Setiap obrolan di kantin, pesan di grup kelas, hingga kerja sama piket adalah interaksi sosial. Video ini mengupas bagaimana masyarakat membentuk sikap kita.',
      },
      concept: {
        heading: 'Syarat Interaksi & Agen Sosialisasi',
        points: ['Dua syarat utama: kontak sosial dan komunikasi', 'Agen sosialisasi: keluarga, sekolah, teman sebaya, media', 'Nilai & norma memberi batas perilaku yang pantas'],
        narration: 'Media sosial kini menjadi agen sosialisasi yang kuat. Itulah sebabnya kita perlu menyaring tren agar tetap selaras dengan nilai kebaikan keluarga dan sekolah.',
      },
      example: {
        heading: 'Interaksi Asosiatif vs Disosiatif',
        points: ['Kerja sama & akomodasi memperkuat persatuan kelas', 'Persaingan sehat memacu prestasi bersama', 'Konflik tidak terkendali merusak suasana belajar'],
        narration: 'Ketika muncul perbedaan pendapat di kelas, dialog dan mediasi mengubah potensi konflik menjadi kerja sama yang lebih kuat.',
      },
      tips: {
        points: ['Jaga etika komunikasi tatap muka dan daring', 'Saring tren media sosial secara kritis', 'Hargai kebiasaan baik antar-latar belakang'],
        narration: 'Orang yang dewasa secara sosial mampu menyesuaikan diri tanpa kehilangan prinsip baiknya.',
      },
      takeaways: ['Interaksi membutuhkan kontak dan komunikasi.', 'Norma menjaga keteraturan hidup bersama.', 'Media sosial memengaruhi nilai dan gaya hidup.'],
      reflection: 'Agen sosialisasi mana yang paling berpengaruh membentuk kebiasaan belajarmu?',
    },
    genap: {
      title: 'Keberagaman Sosial, Empati & Pencegahan Konflik',
      durationMinutes: 6,
      summary: 'Mengelola perbedaan budaya, ekonomi, dan pendapat tanpa stereotip, diskriminasi, ataupun perundungan.',
      objectives: ['Mengidentifikasi bahaya prasangka dan stereotip.', 'Merancang sikap inklusif dan mediasi konflik sederhana.'],
      hook: {
        points: ['Mengapa perbedaan justru memperkaya kelas?', 'Bahaya label negatif/mengejek teman', 'Peran mediator netral saat konflik terjadi'],
        narration: 'Masyarakat multikultural seperti di Way Kanan adalah kekuatan besar—asal kita belajar melihat perbedaan dengan empati, bukan prasangka.',
      },
      concept: {
        heading: 'Masyarakat Inklusif & Anti-Perundungan',
        points: ['Stereotip: pelabelan umum yang sering tidak akurat', 'Empati: mencoba memahami sudut pandang orang lain', 'Resolusi konflik: mediasi, negosiasi, dan toleransi'],
        narration: 'Perundungan sering berawal dari candaan yang melampaui batas. Jika seseorang merasa terhina atau takut, itu bukan lagi bercanda.',
      },
      example: {
        heading: 'Menjadi Teman yang Aman di Sekolah',
        points: ['Tidak menyebarkan foto/aib teman ke media sosial', 'Melaporkan kasus perundungan kepada Guru BK/Wali Kelas', 'Mengajak teman yang menyendiri untuk bergabung'],
        narration: 'Menciptakan lingkungan kelas yang aman dan saling menghargai adalah tanggung jawab seluruh siswa, bukan hanya tugas guru.',
      },
      tips: {
        points: ['Pikirkan dampak perasaan sebelum berkomentar', 'Kenali orang secara langsung, bukan dari rumor', 'Dukung penyelesaian konflik secara damai'],
        narration: 'Empati adalah keterampilan sosial paling penting yang dibutuhkan di sekolah maupun dunia kerja nanti.',
      },
      takeaways: ['Stereotip dan prasangka memicu perpecahan.', 'Candaan tidak boleh merendahkan martabat orang lain.', 'Keberagaman menjadi kekuatan melalui sikap inklusif.'],
      reflection: 'Tindakan kecil apa yang membuat semua teman merasa diterima di kelasmu?',
    },
  },
  'Bimbingan Konseling': {
    fase: 'Fase E/F',
    ganjil: {
      title: 'Manajemen Waktu, Fokus Belajar & Anti-Prokrastinasi',
      durationMinutes: 5,
      summary: 'Strategi praktis mengatur jadwal belajar, istirahat, dan waktu bermain gawai agar bebas stres menumpuk tugas.',
      objectives: ['Membuat prioritas tugas penting vs mendesak.', 'Menerapkan teknik belajar fokus 25 menit.'],
      hook: {
        points: ['Mengapa tugas sering dikerjakan mepet tengah malam?', 'Jebakan "scroll 5 menit" yang jadi 2 jam', 'Belajar lebih tenang dengan jadwal realistis'],
        narration: 'Halo pejuang belajar! Menunda tugas bukan karena malas semata, sering kali karena kita kewalahan tidak tahu mulai dari mana. Yuk coba trik sederhana ini!',
      },
      concept: {
        heading: 'Teknik Fokus & Prioritas',
        points: ['Prioritaskan tugas bernilai penting & tenggat dekat', 'Pomodoro: 25 menit fokus penuh, 5 menit istirahat', 'Pecah tugas besar menjadi langkah 10 menit'],
        narration: 'Otak jauh lebih mudah memulai tugas jika targetnya kecil—misalnya "buka buku dan tulis judul dulu", bukan langsung memikirkan 5 halaman selesai.',
      },
      example: {
        heading: 'Jadwal Sore Realistis Pelajar',
        points: ['Istirahat & bantu rumah setelah pulang sekolah', '1 sesi fokus 30–45 menit tanpa notifikasi HP', 'Siapkan tas & seragam sebelum tidur malam'],
        narration: 'Menjauhkan ponsel saat satu sesi belajar selesai jauh lebih ampuh daripada memaksa belajar 3 jam sambil terus mengecek pesan.',
      },
      tips: {
        points: ['Matikan notifikasi grup saat belajar', 'Tidur cukup agar daya ingat optimal', 'Rayakan keberhasilan menyelesaikan 1 tugas'],
        narration: 'Kemajuan kecil yang konsisten mengalahkan rencana sempurna yang tidak pernah dijalankan.',
      },
      takeaways: ['Pecah tugas besar menjadi langkah kecil.', 'Jauhkan gangguan ponsel saat sesi fokus.', 'Istirahat cukup meningkatkan efisiensi belajar.'],
      reflection: 'Gangguan apa yang paling sering memecah fokus belajarmu dan bagaimana menguranginya?',
    },
    genap: {
      title: 'Perencanaan Karier, Jurusan Kuliah & Kesehatan Mental',
      durationMinutes: 5,
      summary: 'Mengenali minat-bakat (RIASEC), pilihan kuliah/vokasi/wirausaha, serta cara mengelola kecemasan secara sehat.',
      objectives: ['Mengidentifikasi minat dan nilai diri untuk rencana masa depan.', 'Mengetahui cara mencari bantuan saat merasa tertekan.'],
      hook: {
        points: ['Bingung memilih jurusan setelah lulus SMA?', 'Bakat bisa diasah, bukan sekadar bawaan lahir', 'Tidak apa-apa meminta bantuan saat lelah'],
        narration: 'Masa SMA adalah waktu terbaik untuk bereksplorasi. Kamu tidak harus memiliki semua jawaban hari ini, cukup kenali arah minat dan jaga kesehatan pikiranmu.',
      },
      concept: {
        heading: 'Kenali Diri & Pilihan Setelah SMA',
        points: ['Minat (suka apa), Bakat (bisa apa), Peluang (dibutuhkan apa)', 'Tiga jalur: Perguruan Tinggi, Kerja/Vokasi, Wirausaha', 'Kesehatan mental: cerita pada orang tua, guru BK, atau teman tepercaya'],
        narration: 'Pilihlah jurusan atau pekerjaan berdasarkan potensi dan rencana dirimu, bukan semata-mata ikut pilihan sahabat agar tidak menyesal kemudian.',
      },
      example: {
        heading: 'Langkah Nyata Kelas X–XII',
        points: ['Diskusikan rencana masa depan di ruang Guru BK', 'Ikuti ekstrakurikuler untuk menguji minat nyata', 'Latih keseimbangan antara target dan istirahat'],
        narration: 'Guru BK hadir sebagai teman diskusi yang aman dan rahasia untuk membantumu menata rencana belajar maupun mengatasi tekanan pribadi.',
      },
      tips: {
        points: ['Buat daftar 3 bidang yang ingin dicari tahu', 'Berhenti membandingkan garis start dengan orang lain', 'Cerita lebih awal sebelum stres menumpuk'],
        narration: 'Setiap orang memiliki jalur dan waktunya masing-masing. Tetap bergerak maju dengan tenang!',
      },
      takeaways: ['Kenali minat, kemampuan, dan peluang secara seimbang.', 'Konseling adalah ruang aman untuk bertumbuh.', 'Merawat kesehatan mental sama pentingnya dengan nilai.'],
      reflection: 'Satu bidang karier atau jurusan apa yang paling membuatmu penasaran saat ini?',
    },
  },
  'Matematika Tingkat Lanjut': {
    fase: 'Fase F',
    ganjil: {
      title: 'Polinomial, Teorema Sisa & Matriks Dasar',
      durationMinutes: 7,
      summary: 'Metode Horner untuk pembagian suku banyak, teorema sisa/faktor, serta operasi dasar dan determinan matriks 2×2.',
      objectives: ['Menggunakan skema Horner secara cepat dan akurat.', 'Menyelesaikan operasi penjumlahan, perkalian, dan determinan matriks.'],
      hook: {
        points: ['Alternatif lebih cepat dari pembagian bersusun', 'Mengapa matriks dipakai dalam grafika komputer?', 'Cek sisa pembagian tanpa membagi panjang!'],
        narration: 'Pada Matematika Tingkat Lanjut, kecepatan dan ketelitian sangat terbantu oleh trik cerdas seperti skema Horner dan struktur matriks. Mari kita pelajari bersama!',
      },
      concept: {
        heading: 'Konsep Inti Polinomial & Matriks',
        points: ['Teorema Sisa: P(x) dibagi (x−k) bersisa P(k)', 'Teorema Faktor: P(k) = 0 → (x−k) adalah faktor', 'Matriks 2×2: det(A) = ad − bc; invers butuh det ≠ 0'],
        narration: 'Untuk mencari sisa pembagian oleh (x−2), cukup substitusi x = 2 ke dalam polinomial—tidak perlu melakukan pembagian bersusun panjang!',
      },
      example: {
        heading: 'Tips Skema Horner Bebas Salah',
        points: ['Urutkan koefisien dari pangkat tertinggi ke konstanta', 'Wajib tulis 0 untuk suku yang tidak muncul', 'Kalikan lalu jumlahkan berturut-turut sampai ujung'],
        narration: 'Kesalahan paling umum pada skema Horner adalah lupa menyisipkan angka nol untuk pangkat yang hilang, misalnya tidak ada suku x².',
      },
      tips: {
        points: ['Cek orde matriks sebelum mengalikan (baris × kolom)', 'Hafal urutan perkalian matriks tidak komutatif (AB ≠ BA)', 'Latih 2 soal pendek setiap selesai bab'],
        narration: 'Periksa kembali tanda minus saat menghitung determinan dan skema Horner agar hasil akhir akurat.',
      },
      takeaways: ['Teorema sisa menghemat banyak langkah hitung.', 'Koefisien nol wajib ditulis pada skema Horner.', 'Perkalian matriks tidak selalu dapat ditukar urutannya.'],
      reflection: 'Di mana kamu biasanya paling teliti atau sering keliru saat mengerjakan matriks?',
    },
    genap: {
      title: 'Vektor, Transformasi Geometri & Limit Fungsi',
      durationMinutes: 7,
      summary: 'Operasi vektor 2D/3D, translasi-rotasi-dilatasi dengan matriks, serta strategi menyelesaikan limit bentuk 0/0.',
      objectives: ['Menghitung panjang vektor dan hasil kali titik (dot product).', 'Menyederhanakan limit aljabar bentuk tak tentu.'],
      hook: {
        points: ['Vektor menentukan arah dan besar kecepatan angin', 'Menggeser & memutar objek animasi pakai matriks', 'Arti limit sebagai pendekatan tanpa harus menyentuh'],
        narration: 'Pernah bermain gim dan melihat karakter berputar atau berpindah posisi? Di baliknya bekerja kombinasi vektor dan transformasi geometri!',
      },
      concept: {
        heading: 'Vektor, Transformasi & Limit',
        points: ['Vektor memiliki besar sekaligus arah; tegak lurus jika a·b = 0', 'Transformasi: translasi (geser), refleksi, rotasi, dilatasi', 'Limit 0/0: faktorkan atau kalikan sekawan sebelum substitusi'],
        narration: 'Jika substitusi langsung menghasilkan 0/0, artinya masih ada faktor sama di pembilang dan penyebut yang harus kita coret terlebih dahulu.',
      },
      example: {
        heading: 'Cek Cepat Sudut Dua Vektor',
        points: ['u·v > 0 → sudut lancip', 'u·v = 0 → saling tegak lurus (90°)', 'u·v < 0 → sudut tumpul'],
        narration: 'Hanya dari tanda positif, nol, atau negatif hasil dot product, kita langsung mengetahui jenis sudut di antara dua vektor.',
      },
      tips: {
        points: ['Gambar vektor pada koordinat Kartesius', 'Periksa pusat rotasi dan arah (searah/berlawanan jarum jam)', 'Jangan lupa menulis notasi lim sebelum substitusi'],
        narration: 'Visualisasi koordinat membuat soal vektor dan transformasi menjadi jauh lebih intuitif.',
      },
      takeaways: ['Dot product nol menandakan vektor tegak lurus.', 'Transformasi memetakan posisi titik secara terukur.', 'Bentuk tak tentu 0/0 disederhanakan dulu sebelum substitusi.'],
      reflection: 'Konsep mana dari vektor atau limit yang paling menantang untuk kamu kuasai?',
    },
  },
  'Prakarya dan Kewirausahaan': {
    fase: 'Fase E/F',
    ganjil: {
      title: 'Menggali Ide Produk Lokal & Analisis Peluang Usaha',
      durationMinutes: 6,
      summary: 'Mengubah potensi bahan lokal Way Kanan menjadi ide kerajinan/kuliner bernilai jual dengan analisis SWOT sederhana.',
      objectives: ['Mengidentifikasi peluang usaha dari potensi lokal sekitar.', 'Menyusun analisis SWOT sederhana untuk satu ide produk.'],
      hook: {
        points: ['Mengapa produk unik lebih cepat diingat?', 'Potensi singkong, pisang, kopi, dan kriya Lampung', 'Mulai usaha tidak selalu butuh modal besar'],
        narration: 'Kewirausahaan dimulai dari kepekaan melihat masalah atau potensi di sekitar kita. Di Way Kanan saja ada banyak bahan lokal yang bisa disulap menjadi produk kekinian!',
      },
      concept: {
        heading: 'Validasi Ide & SWOT',
        points: ['Strength (keunggulan produk), Weakness (keterbatasan)', 'Opportunity (peluang pasar), Threat (pesaing/risiko)', 'Fokus pada nilai tambah, kemasan rapi, dan higienitas'],
        narration: 'Produk sederhana yang dikemas bersih, diberi label menarik, dan sesuai selera pembeli bisa memiliki nilai jual jauh lebih tinggi.',
      },
      example: {
        heading: 'Contoh Ide Usaha Siswa',
        points: ['Olahan keripik/camilan lokal varian rasa kekinian', 'Aksesori atau gantungan kunci bermotif Tapis mini', 'Minuman segar berbahan rempah/buah lokal'],
        narration: 'Uji ide dalam jumlah kecil ke teman kelas lebih dulu untuk mendengar masukan rasa, harga, dan desain kemasan sebelum produksi besar.',
      },
      tips: {
        points: ['Tanyakan: siapa pembeli utama produk ini?', 'Mulai dari sampel 10–20 pcs dulu', 'Hitung biaya bahan + kemasan sebelum mematok harga'],
        narration: 'Jangan jatuh cinta pada ide saja—dengarkan masukan jujur dari calon pembeli.',
      },
      takeaways: ['Bahan lokal bernilai tinggi jika diolah kreatif.', 'SWOT memetakan risiko sebelum keluar modal.', 'Kemasan bersih meningkatkan kepercayaan pembeli.'],
      reflection: 'Potensi bahan lokal apa di sekitarmu yang paling menarik dikembangkan menjadi produk?',
    },
    genap: {
      title: 'Menghitung HPP, Harga Jual & Promosi Digital',
      durationMinutes: 6,
      summary: 'Cara praktis menghitung Harga Pokok Produksi (HPP), menentukan margin keuntungan wajar, dan membuat konten promosi jujur.',
      objectives: ['Menghitung HPP dan titik impas (BEP) sederhana.', 'Merancang pesan promosi yang jelas dan menarik.'],
      hook: {
        points: ['Ramai pembeli tapi uang habis? Waspada salah hitung HPP!', 'Cara menentukan harga jual yang adil', 'Promosi menarik tidak harus mahal'],
        narration: 'Kesalahan paling sering pengusaha pemula adalah menjual produk tanpa menghitung seluruh biaya kemasan, gas, dan tenaga. Yuk berhitung cepat!',
      },
      concept: {
        heading: 'Rumus Praktis Usaha',
        points: ['HPP per unit = Total biaya produksi ÷ Jumlah produk', 'Harga Jual = HPP + Target Keuntungan wajar', 'Promosi: tampilkan foto jelas, manfaat, harga, dan cara pesan'],
        narration: 'Dengan mengetahui HPP, kamu langsung tahu batas harga terendah agar tidak pernah merugi walau memberi diskon promosi.',
      },
      example: {
        heading: 'Simulasi Produksi 50 Bungkus Camilan',
        points: ['Total bahan & kemasan = Rp250.000 → HPP = Rp5.000/pcs', 'Target untung Rp2.000/pcs → Harga jual = Rp7.000/pcs', 'Foto produk dengan cahaya matahari pagi agar segar'],
        narration: 'Cahaya alami di dekat jendela membuat foto makanan atau kerajinan tampak jauh lebih menggoda tanpa perlu peralatan mahal.',
      },
      tips: {
        points: ['Selalu sisihkan dana cadangan untuk bahan rusak', 'Gunakan deskripsi singkat, jujur, dan sopan', 'Catat masukan pelanggan untuk perbaikan berikutnya'],
        narration: 'Pelayanan ramah dan kualitas konsisten adalah promosi terbaik dari mulut ke mulut.',
      },
      takeaways: ['HPP mencegah kerugian tersembunyi.', 'Margin wajar menjaga keberlanjutan usaha.', 'Foto jelas dan kejujuran membangun loyalitas.'],
      reflection: 'Jika kamu menjual 1 produk seharga Rp10.000 dengan HPP Rp7.000, berapa untung dari 20 pcs?',
    },
  },
  'Bahasa Inggris Tingkat Lanjut': {
    fase: 'Fase F',
    ganjil: {
      title: 'Reading Critical Articles & Crafting Strong Essays',
      durationMinutes: 6,
      summary: 'Teknik skimming-scanning artikel akademik, membedakan klaim vs bukti, serta menyusun thesis statement yang tajam.',
      objectives: ['Menemukan ide utama dan argumen tersirat dalam teks panjang.', 'Menulis thesis statement yang fokus dan dapat diuji.'],
      hook: {
        points: ['How to read long English texts faster', 'Spotting author bias and supporting data', 'Building paragraphs that flow logically'],
        narration: 'Welcome back! Pada level lanjut, membaca teks panjang tidak harus menerjemahkan kata demi kata. Gunakan skimming dan scanning untuk menangkap intinya lebih cepat.',
      },
      concept: {
        heading: 'Critical Reading & Essay Structure',
        points: ['Skimming: baca judul + kalimat pertama untuk ide utama', 'Scanning: cari angka, nama, atau istilah spesifik', 'PEEL Paragraph: Point, Evidence, Explanation, Link'],
        narration: 'Setiap paragraf esai yang kuat memiliki satu gagasan pokok, bukti konkret, penjelasan dampak, dan kalimat penghubung ke paragraf berikutnya.',
      },
      example: {
        heading: 'Contoh Penajaman Thesis Statement',
        points: ['Lemah: "Social media has good and bad sides."', 'Kuat: "Structured screen limits improve students’ sleep and focus."', 'Bandingkan kejelasan posisi kedua kalimat tersebut!'],
        narration: 'Thesis statement yang tajam selalu menyatakan sudut pandang spesifik sehingga pembaca langsung tahu arah tulisanmu.',
      },
      tips: {
        points: ['Tandai transisi kontras: however, nevertheless, whereas', 'Ringkas satu paragraf menjadi maksimal 10 kata', 'Hindari plagiarisme dengan parafrasa jujur'],
        narration: 'Parafrasa yang baik membuktikan kamu benar-benar memahami gagasan penulis aslinya.',
      },
      takeaways: ['Skimming dan scanning menghemat waktu membaca.', 'PEEL menjaga konsistensi paragraf esai.', 'Parafrasa melatih integritas akademik.'],
      reflection: 'Rewrite one weak sentence into a sharper English opinion sentence!',
    },
    genap: {
      title: 'Academic Presentations, Discussion & Paraphrasing',
      durationMinutes: 6,
      summary: 'Keterampilan mempresentasikan analisis data, menjawab pertanyaan kritis, dan merangkum sumber dalam Bahasa Inggris.',
      objectives: ['Menggunakan signposting phrases dalam presentasi Bahasa Inggris.', 'Menanggapi pertanyaan audiens secara terstruktur.'],
      hook: {
        points: ['Keeping your audience engaged in English', 'What to say when you need a second to think', 'Natural expressions instead of reading slides'],
        narration: 'Great presenters never read their slides word for word. Video ini membagikan frasa kunci agar presentasi Bahasa Inggrismu terdengar runtut, tenang, dan profesional.',
      },
      concept: {
        heading: 'Signposting & Q&A Techniques',
        points: ['Opening: "Today, I’d like to highlight three key findings."', 'Transition: "Moving on to the next aspect..."', 'Handling Q&A: "That’s a great question. From our data..."'],
        narration: 'Frasa penanda membantu pendengar mengikuti alur presentasimu meskipun menemukan istilah baru.',
      },
      example: {
        heading: 'Memecah Slide agar Ringkas',
        points: ['Maksimal 5–6 kata kunci per baris pada slide', 'Tampilkan grafik atau perbandingan sederhana', 'Jelaskan detailnya secara lisan dengan kontak mata'],
        narration: 'Biarkan slide menjadi pendukung visual sementara suaramu menjelaskan cerita di balik data.',
      },
      tips: {
        points: ['Berlatih rekaman suara 1 menit di ponsel', 'Gunakan jeda singkat setelah menyampaikan poin penting', 'Tutup dengan ajakan refleksi atau simpulan'],
        narration: 'Jeda sejenak membuat bicaramu terdengar lebih percaya diri dan mudah diikuti audiens.',
      },
      takeaways: ['Signposting memperjelas struktur presentasi.', 'Slide ringkas memperkuat fokus pendengar.', 'Q&A efektif diawali dengan mendengarkan penuh.'],
      reflection: 'Frasa signposting mana yang akan kamu gunakan di presentasi Bahasa Inggris berikutnya?',
    },
  },
  'Pendidikan Antikorupsi': {
    fase: 'Fase E/F',
    ganjil: {
      title: '9 Nilai Integritas & Mengenali Bibit Korupsi Kecil',
      durationMinutes: 5,
      summary: 'Memahami sembilan nilai antikorupsi dan mencegah kebiasaan kecil seperti menyontek, titip absen, serta mark-up dana.',
      objectives: ['Menyebutkan 9 nilai integritas antikorupsi.', 'Menganalisis contoh risiko ketidakjujuran di lingkungan sekolah.'],
      hook: {
        points: ['Korupsi besar selalu berawal dari kompromi kecil', 'Apakah titip absen termasuk tidak jujur?', 'Mengapa kejujuran menyelamatkan masa depan bangsa?'],
        narration: 'Antikorupsi bukan hanya urusan pejabat tinggi. Setiap kali kita memilih tidak menyontek dan jujur melaporkan uang kas kelas, kita sedang membangun masa depan Indonesia yang bersih.',
      },
      concept: {
        heading: '9 Nilai Integritas Pelajar',
        points: ['Jujur, Peduli, Mandiri, Disiplin, Tanggung Jawab', 'Kerja Keras, Sederhana, Berani, Adil', 'Menolak kebiasaan menerima/memberi suap kecil'],
        narration: 'Keberanian mengatakan tidak pada ajakan curang memang terasa sulit di awal, tetapi melindungi harga diri dan kepercayaan orang lain padamu.',
      },
      example: {
        heading: 'Integritas di Lingkungan OSIS & Kelas',
        points: ['Melampirkan nota asli setiap pengeluaran kegiatan', 'Tidak menggelembungkan harga beli perlengkapan', 'Mengembalikan sisa dana kas secara terbuka'],
        narration: 'Transparansi sekecil apa pun dalam kepanitiaan sekolah membentuk kebiasaan kepemimpinan yang bersih ketika dewasa nanti.',
      },
      tips: {
        points: ['Biasakan meminta/menyimpan bukti transaksi', 'Tolak gratifikasi atau joki tugas', 'Ajak teman membangun budaya ujian jujur'],
        narration: 'Integritas adalah melakukan hal benar bahkan ketika tidak ada seorang pun yang melihat.',
      },
      takeaways: ['9 nilai integritas menjadi benteng antikorupsi.', 'Kebiasaan kecil menentukan karakter kepemimpinan.', 'Transparansi keuangan mencegah penyalahgunaan.'],
      reflection: 'Nilai integritas mana yang paling menantang untuk dijaga di lingkungan pergaulanmu?',
    },
    genap: {
      title: 'Transparansi, Akuntabilitas & Berani Bersuara',
      durationMinutes: 5,
      summary: 'Menguatkan budaya laporan terbuka di organisasi sekolah, menolak kecurangan akademik, dan etika melaporkan pelanggaran.',
      objectives: ['Memahami arti akuntabilitas dalam kepanitiaan.', 'Mengetahui saluran pelaporan yang santun dan bertanggung jawab.'],
      hook: {
        points: ['Mengapa laporan kegiatan wajib mudah diperiksa?', 'Berani menolak kecurangan tanpa memicu permusuhan', 'Generasi muda agen perubahan Indonesia bersih'],
        narration: 'Keterbukaan bukan tanda tidak percaya, justru wujud rasa hormat kepada semua anggota yang telah mempercayakan dana dan tanggung jawabnya.',
      },
      concept: {
        heading: 'Prinsip Organisasi Bersih',
        points: ['Transparan: laporan dapat diakses bersama', 'Akuntabel: setiap rupiah dapat dipertanggungjawabkan', 'Berani melapor berbasis fakta, bukan fitnah'],
        narration: 'Ketika menemukan dugaan penyimpangan, sampaikan berdasarkan bukti secara santun melalui jalur resmi guru pembina atau kepala sekolah.',
      },
      example: {
        heading: 'Praktik Laporan Terbuka Kelas',
        points: ['Papan atau file rekap kas bulanan yang rapi', 'Tanda tangan dua pihak untuk pengeluaran besar', 'Rapat evaluasi selesai acara bersama anggota'],
        narration: 'Dengan pencatatan ganda dan bukti nota yang rapi, bendahara justru terlindungi dari prasangka buruk.',
      },
      tips: {
        points: ['Pisahkan uang pribadi dan uang organisasi', 'Jangan tanda tangani dokumen kosong', 'Teladani sikap hidup sederhana'],
        narration: 'Gaya hidup sederhana membuat kita merdeka dari godaan mengambil sesuatu yang bukan hak kita.',
      },
      takeaways: ['Transparansi melindungi pengurus dari prasangka.', 'Laporan harus selalu berbasis fakta dan bukti.', 'Kesederhanaan adalah kunci kemerdekaan hati.'],
      reflection: 'Bagaimana cara memastikan pengelolaan uang kas kelasmu tetap jujur dan terbuka?',
    },
  },
  Informatika: {
    fase: 'Fase E/F',
    ganjil: {
      title: 'Berpikir Komputasional, Algoritma & Data',
      durationMinutes: 6,
      summary: 'Empat fondasi berpikir komputasional (dekomposisi, pola, abstraksi, algoritma) untuk memecahkan masalah sehari-hari.',
      objectives: ['Memecah masalah besar menjadi langkah terukur.', 'Menyusun diagram alir (flowchart) sederhana.'],
      hook: {
        points: ['Tidak harus jadi programmer untuk berpikir komputasional', 'Bagaimana aplikasi memfilter ratusan data dalam sekejap?', 'Merancang solusi teratur dengan flowchart'],
        narration: 'Berpikir komputasional adalah keterampilan super untuk memecahkan masalah rumit menjadi langkah sederhana yang bisa dijalankan manusia maupun komputer.',
      },
      concept: {
        heading: 'Empat Pilar Berpikir Komputasional',
        points: ['Dekomposisi: memecah masalah besar jadi bagian kecil', 'Pengenalan pola: mencari kesamaan dari kasus sebelumnya', 'Abstraksi & Algoritma: fokus pada inti lalu susun langkah'],
        narration: 'Sebelum menulis kode atau memakai spreadsheet, pastikan kamu sudah paham alur input, proses, dan output yang diinginkan.',
      },
      example: {
        heading: 'Algoritma Kehidupan Nyata',
        points: ['Mengurutkan daftar absen siswa berdasarkan abjad/nilai', 'Mengatur jadwal piket otomatis agar adil', 'Mencari rute tercepat dari rumah ke sekolah'],
        narration: 'Saat menyusun rumus IF atau FILTER di spreadsheet, kamu sudah menerapkan logika algoritma nyata!',
      },
      tips: {
        points: ['Gambar kotak alur sebelum membuka laptop', 'Uji algoritma dengan kasus batas/ekstrem', 'Gunakan nama variabel dan folder yang rapi'],
        narration: 'Struktur data yang rapi memudahkan siapa pun memeriksa dan memperbaiki kesalahan.',
      },
      takeaways: ['4 pilar mempermudah pemecahan masalah kompleks.', 'Flowchart memperjelas urutan keputusan.', 'Logika selalu mendahului penulisan kode.'],
      reflection: 'Masalah sekolah apa yang dapat dipermudah dengan langkah algoritma sederhana?',
    },
    genap: {
      title: 'Jaringan Internet, Keamanan Siber & Etika Digital',
      durationMinutes: 6,
      summary: 'Cara kerja internet secara ringkas, mengenali phishing, menjaga kata sandi kuat, serta menghargai jejak digital.',
      objectives: ['Mengidentifikasi ciri tautan phishing dan penipuan daring.', 'Menerapkan keamanan akun dengan kata sandi kuat dan 2FA.'],
      hook: {
        points: ['Mengapa tautan hadiah mendadak berbahaya?', 'Apa yang terjadi pada jejak digital kita?', 'Cara kerja enkripsi dasar saat belanja daring'],
        narration: 'Hampir seluruh aktivitas kita kini terhubung internet. Mengetahui cara melindungi akun dan data pribadi sama pentingnya dengan mengunci pintu rumah!',
      },
      concept: {
        heading: 'Keamanan & Etika Warga Digital',
        points: ['Gunakan sandi panjang unik + autentikasi 2 langkah', 'Waspada tautan palsu, file APK asing, dan permintaan OTP', 'Perhatikan ikon gembok HTTPS dan sumber tepercaya'],
        narration: 'OTP adalah kunci brankas akunmu—jangan pernah membagikannya kepada siapa pun, bahkan yang mengaku petugas bank atau admin sekolah!',
      },
      example: {
        heading: 'Cek Sebelum Klik',
        points: ['Periksa ejaan nama domain website dengan teliti', 'Verifikasi pesan minta uang melalui telepon langsung', 'Hargai hak cipta saat memakai gambar/artikel tugas'],
        narration: 'Berhenti 5 detik untuk mengecek ulang alamat tautan dapat menyelamatkan akun pribadimu dari peretasan.',
      },
      tips: {
        points: ['Jangan pakai tanggal lahir sebagai kata sandi', 'Selalu keluar (log out) saat memakai komputer bersama', 'Simpan cadangan file penting di penyimpanan aman'],
        narration: 'Jejak digital bertahan lama—pastikan unggahan dan komentarmu mencerminkan karakter terbaikmu.',
      },
      takeaways: ['OTP dan kata sandi wajib dijaga kerahasiaannya.', 'Phishing sering menyamar lewat pesan mendesak.', 'Etika digital melindungi reputasi jangka panjang.'],
      reflection: 'Langkah keamanan akun apa yang akan segera kamu periksa hari ini?',
    },
  },
  'Sejarah Tingkat Lanjut': {
    fase: 'Fase F',
    ganjil: {
      title: 'Peradaban Besar Dunia & Pengaruhnya bagi Nusantara',
      durationMinutes: 6,
      summary: 'Kajian kritis perkembangan peradaban Asia, Afrika, dan Eropa serta jejak pertukaran budaya dengan Indonesia.',
      objectives: ['Membandingkan ciri khas peradaban maritim dan agraris.', 'Menganalisis pengaruh pemikiran global terhadap Nusantara.'],
      hook: {
        points: ['Mengapa peradaban besar selalu muncul di tepi sungai?', 'Bagaimana teknologi navigasi mengubah dunia?', 'Jejak persinggungan budaya di Sumatra & Lampung'],
        narration: 'Sejarah dunia bukan cerita terpisah dari Indonesia. Sejak zaman kuno, sungai, samudra, dan jalur dagang telah menghubungkan negeri kita dengan peradaban dunia.',
      },
      concept: {
        heading: 'Analisis Perbandingan Peradaban',
        points: ['Sungai besar menyokong pertanian & tumbuhnya kota awal', 'Renaisans & Revolusi Industri memicu ekspansi global', 'Perubahan politik dunia turut memengaruhi Asia Tenggara'],
        narration: 'Sejarawan lanjut selalu membandingkan dua sudut pandang: dampak bagi negara pelopor dan dampak nyata bagi masyarakat yang dikunjungi.',
      },
      example: {
        heading: 'Dampak Revolusi Industri',
        points: ['Kemajuan mesin uap mempercepat pelayaran internasional', 'Meningkatnya kebutuhan bahan baku dari wilayah tropis', 'Lahirnya perubahan sosial dan pendidikan modern'],
        narration: 'Peristiwa yang bermula di Eropa ratusan tahun lalu pada akhirnya ikut membentuk jaringan rel, pelabuhan, dan pendidikan di Asia.',
      },
      tips: {
        points: ['Buat tabel perbandingan sebab, proses, dan dampak', 'Gunakan peta sejarah saat membaca perubahan wilayah', 'Tandai sumber primer vs sumber sekunder'],
        narration: 'Membaca sejarah secara kritis melatih kita tidak menelan informasi tunggal tanpa verifikasi.',
      },
      takeaways: ['Geografi memengaruhi karakter peradaban.', 'Peristiwa dunia saling terhubung lewat perdagangan.', 'Kritik sumber wajib dalam penelitian sejarah.'],
      reflection: 'Penemuan teknologi masa lalu mana yang paling besar pengaruhnya hingga hari ini?',
    },
    genap: {
      title: 'Historiografi, Kritik Sumber & Perang Dingin',
      durationMinutes: 6,
      summary: 'Langkah penelitian sejarah kritis (heuristik, kritik, interpretasi, historiografi) dan dinamika politik global pasca-1945.',
      objectives: ['Menerapkan 4 tahap penelitian sejarah.', 'Menjelaskan peran Indonesia dalam Gerakan Non-Blok.'],
      hook: {
        points: ['Bagaimana sejarawan membedakan fakta dan mitos?', 'Mengapa Indonesia memilih bebas aktif?', 'Pelajaran dari persaingan dua blok dunia'],
        narration: 'Pada era pasca-Perang Dunia II, banyak negara terjebak memilih blok. Namun Indonesia tampil berani memimpin jalan tengah lewat Konferensi Asia-Afrika!',
      },
      concept: {
        heading: 'Metode Sejarah & Bebas Aktif',
        points: ['Heuristik (cari sumber), Kritik (uji keaslian), Interpretasi, Historiografi', 'Perang Dingin: rivalitas ideologi tanpa perang nuklir langsung', 'Politik Bebas Aktif & Gerakan Non-Blok (Bandung 1955)'],
        narration: 'Semangat Dasasila Bandung menunjukkan pentingnya kedaulatan bangsa, kerja sama setara, dan perdamaian dunia.',
      },
      example: {
        heading: 'Riset Mini Sejarah Lokal',
        points: ['Wawancarai tokoh tua/keluarga tentang sejarah sekolah atau desa', 'Bandingkan cerita lisan dengan arsip/foto lama', 'Tulis laporan kronologis yang objektif'],
        narration: 'Setiap desa dan sekolah menyimpan sejarah berharga yang menunggu didokumentasikan secara ilmiah oleh generasi muda.',
      },
      tips: {
        points: ['Simpan catatan tanggal dan nama narasumber', 'Hindari mencampur fakta dengan dugaan pribadi', 'Gunakan beberapa referensi agar sudut pandang adil'],
        narration: 'Kejujuran pada bukti adalah kehormatan terbesar seorang penulis sejarah.',
      },
      takeaways: ['Empat tahap penelitian menjaga keandalan sejarah.', 'Gerakan Non-Blok menegaskan kemandirian Indonesia.', 'Sejarah lokal memperkuat rasa memiliki daerah.'],
      reflection: 'Kisah sejarah lokal apa di sekitarmu yang menurutmu menarik untuk diteliti?',
    },
  },
  'Koding dan Kecerdasan Artifisial': {
    fase: 'Fase E/F',
    ganjil: {
      title: 'Dasar Logika Pemrograman: Variabel, Kondisi & Perulangan',
      durationMinutes: 6,
      summary: 'Pengenalan mudah tentang alur program, percabangan if-else, perulangan loop, dan membaca pesan error dengan tenang.',
      objectives: ['Menjelaskan fungsi variabel, if-else, dan perulangan.', 'Menganalisis alur program sederhana tanpa panik saat error.'],
      hook: {
        points: ['Semua aplikasi hebat dibangun dari 3 blok sederhana', 'Error bukan gagal—error adalah petunjuk!', 'Cara memberi instruksi jelas pada komputer'],
        narration: 'Selamat datang di dunia Koding! Komputer sebenarnya sangat patuh tetapi tidak pandai menebak. Mari kita kenal tiga blok utama yang menggerakkan hampir semua aplikasi.',
      },
      concept: {
        heading: 'Tiga Blok Pondasi Koding',
        points: ['Variabel: kotak penyimpanan data (nama, nilai, skor)', 'Percabangan (if/else): menentukan keputusan berdasarkan syarat', 'Perulangan (loop): mengerjakan tugas berulang secara otomatis'],
        narration: 'Aturan kelulusan "jika nilai ≥ 75 maka Tuntas, selain itu Remedial" adalah contoh sempurna percabangan if-else dalam aplikasi sekolah!',
      },
      example: {
        heading: 'Contoh Logika Penilaian Sederhana',
        points: ['Input: skor siswa (misal 82)', 'Proses: if (skor >= 75) status = "Tuntas"', 'Output: tampilkan pesan ramah dan tindak lanjut'],
        narration: 'Saat menemukan error, baca baris pertama pesan kesalahan—biasanya hanya masalah salah ketik nama variabel atau tanda kurung yang kurang.',
      },
      tips: {
        points: ['Uji kode sedikit demi sedikit, jangan tunggu selesai semua', 'Tulis komentar singkat menjelaskan tujuan blok', 'Mulai dari masalah kecil yang dekat dengan keseharian'],
        narration: 'Kebiasaan memecah program menjadi bagian kecil membuat debugging jauh lebih cepat.',
      },
      takeaways: ['Variabel menyimpan data; if-else mengambil keputusan.', 'Loop menghemat pekerjaan berulang.', 'Membaca pesan error adalah keterampilan inti coder.'],
      reflection: 'Fitur kecil apa di sekolah yang menurutmu seru dibuat dengan logika if-else?',
    },
    genap: {
      title: 'Cara Kerja Kecerdasan Artifisial, Prompting & Etika AI',
      durationMinutes: 6,
      summary: 'Memahami bagaimana AI belajar dari data, menulis instruksi (prompt) efektif, verifikasi fakta, dan penggunaan AI yang jujur.',
      objectives: ['Menjelaskan hubungan data, pelatihan model, dan bias AI.', 'Menerapkan etika verifikasi fakta dan kejujuran akademik saat memakai AI.'],
      hook: {
        points: ['AI pintar merangkum, tapi bisa salah yakin!', 'Perbedaan memakai AI untuk belajar vs menyalin mentah', 'Mengapa data menentukan keadilan hasil AI?'],
        narration: 'Kecerdasan Artifisial adalah asisten belajar yang luar biasa, namun ia bukan pengganti otak kita! Mari pahami cara kerja sekaligus batasan etisnya.',
      },
      concept: {
        heading: 'Literasi AI & Prinsip Aman',
        points: ['AI bekerja mengenali pola statistik dari data latih', 'Halusinasi AI: jawaban terdengar yakin namun keliru fakta', 'Prinsip prompt jelas: Peran + Konteks + Tujuan + Format'],
        narration: 'Jangan pernah memasukkan data pribadi sensitif seperti NIK, kata sandi, atau alamat rumah lengkap ke layanan AI publik.',
      },
      example: {
        heading: 'Memakai AI Secara Cerdas untuk Belajar',
        points: ['Minta AI menjelaskan konsep sulit dengan analogi sederhana', 'Buat latihan soal tambahan lalu cek jawaban dengan buku', 'Verifikasi tanggal, rumus, dan kutipan dari sumber resmi'],
        narration: 'Gunakan AI sebagai teman diskusi untuk memperdalam pemahaman—bukan mesin penyalin tugas tanpa membaca!',
      },
      tips: {
        points: ['Selalu periksa ulang fakta penting di buku/sumber resmi', 'Jaga kejujuran: sebutkan bila terbantu alat AI', 'Lindungi privasi diri dan teman dalam setiap prompt'],
        narration: 'Masa depan milik pelajar yang menguasai teknologi sekaligus tetap berpikir kritis dan berintegritas.',
      },
      takeaways: ['AI belajar dari pola data dan tetap bisa keliru.', 'Prompt yang jelas menghasilkan jawaban lebih terarah.', 'Kritis, jujur, dan jaga privasi saat memakai AI.'],
      reflection: 'Bagaimana caramu memastikan jawaban dari AI benar-benar akurat sebelum dipakai belajar?',
    },
  },
};
