import type { TugasKelompokSeedSpec } from './tugasKelompokTypes';

/**
 * Bank Acuan Tugas Kelompok Kurikulum Merdeka SMA — Bagian A (Mata Pelajaran 1–14).
 * Setiap mata pelajaran memiliki 1 Tugas Proyek/Praktik & 1 Tugas Presentasi siap pakai.
 */
export const TUGAS_KELOMPOK_DATA_A: Record<string, TugasKelompokSeedSpec> = {
  'Pendidikan Agama Islam': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Aksi Kampanye Kejujuran & Berbagi (Infak Produktif) Lingkungan Sekolah',
      objective: 'Mengamalkan nilai fastabiqul khairat, muraqabah, dan kepedulian sosial melalui aksi nyata terukur di sekolah.',
      tools: ['Kertas karton/media desain Canva', 'Kotak donasi/buku catatan kas transparan', 'Alat tulis & dokumentasi foto HP'],
      steps: [
        'Tentukan 1 tema aksi (misalnya gerakan jujur ujian, kebersihan musala, atau infak sosial kelas).',
        'Rancang poster edukasi dilengkapi ayat/hadis rujukan beserta pesan praktis untuk pelajar.',
        'Laksanakan aksi selama 1 minggu dan catat seluruh kegiatan secara transparan.',
        'Susun laporan ringkas berisi foto bukti, kendala, serta refleksi manfaat bagi warga sekolah.',
      ],
      deliverable: 'Poster kampanye + laporan kegiatan 2 halaman + catatan kas/dokumentasi foto.',
      focusCriterion: 'Keautentikan aksi & ketepatan nilai Al-Qur’an/Hadis',
    },
    presentasi: {
      title: 'Seminar Kelas: Penerapan Etika Muamalah & Anti-Riba di Era Transaksi Digital',
      objective: 'Menganalisis studi kasus jual beli daring/dompet digital dari sudut pandang prinsip keadilan dan an-taradhin.',
      tools: ['Slide presentasi (5–7 slide) / kertas plano', 'Contoh kasus transaksi daring', 'Catatan dalil rujukan'],
      steps: [
        'Pilih 1 kasus nyata (mis. jual beli online, paylater, atau diskon bersyarat).',
        'Analisis kesesuaiannya dengan syarat sah jual beli, larangan gharar, dan riba.',
        'Siapkan rekomendasi transaksi aman dan halal bagi pelajar SMA.',
        'Presentasikan 8 menit lalu buka sesi tanya jawab dengan kelompok lain.',
      ],
      deliverable: 'Materi tayang 5–7 slide + ringkasan tanya jawab kelompok.',
      focusCriterion: 'Ketajaman analisis syariah & kejelasan dalil',
    },
  },

  'Pendidikan Agama Kristen': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Proyek Kasih & Keutuhan Ciptaan: Pojok Hijau Ramah Sekolah',
      objective: 'Mewujudkan tanggung jawab penatalayanan alam dan kasih kepada sesama melalui aksi nyata kelompok.',
      tools: ['Botol bekas/pot daur ulang', 'Bibit tanaman hias/obat', 'Tanah & alat siram sederhana'],
      steps: [
        'Tentukan sudut kelas atau sekolah yang dapat dihijaukan bersama.',
        'Siapkan media tanam ramah lingkungan dari barang daur ulang.',
        'Tanam dan beri label nama tanaman beserta pesan singkat menjaga ciptaan.',
        'Buat jadwal piket penyiraman 2 minggu dan laporkan perkembangannya.',
      ],
      deliverable: 'Mini taman/pojok hijau kelas + foto dokumentasi sebelum–sesudah & refleksi.',
      focusCriterion: 'Keberlanjutan aksi & kerja sama pelayanan',
    },
    presentasi: {
      title: 'Diskusi Panel: Resolusi Konflik Damai, Kasih Agape, dan Pengampunan di Kalangan Remaja',
      objective: 'Menjelaskan cara menerapkan kasih dan pengampunan saat menghadapi perbedaan atau salah paham di kelas.',
      tools: ['Slide/papan tulis', 'Skenario drama mini 2 menit (opsional)', 'Ayat Alkitab pendukung'],
      steps: [
        'Susun 1 skenario konflik sederhana di lingkungan sekolah (mis. salah paham grup kelas).',
        'Tampilkan dua alternatif respons: reaktif vs penuh pengampunan dan dialog.',
        'Kaitkan dengan nilai kasih agape dan rekonsiliasi.',
        'Presentasikan dan fasilitasi tanggapan kelas.',
      ],
      deliverable: 'Tayangan presentasi 5–6 slide + skenario refleksi.',
      focusCriterion: 'Kedalaman pesan kasih & kualitas komunikasi',
    },
  },

  'Pendidikan Agama Katolik': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Buletin Bela Rasa: Kampanye Anti-Perundungan & Hormat Martabat Sesama',
      objective: 'Menghayati keluhuran martabat manusia dengan membangun kesadaran anti-perundungan di sekolah.',
      tools: ['Kertas A3/aplikasi desain digital', 'Alat gambar/warna', 'Spidol & dokumentasi'],
      steps: [
        'Lakukan wawancara singkat kepada 5 teman tentang suasana kelas yang aman dan ramah.',
        'Rangkum temuan menjadi buletin mini atau infografis bertema hormat martabat sesama.',
        'Cantumkan 5 ajakan konkret anti-perundungan dan kontak bantuan (Guru BK/Wali Kelas).',
        'Tempel di mading kelas atau bagikan versi digitalnya.',
      ],
      deliverable: '1 buletin/infografis siap tempel + catatan hasil wawancara mini.',
      focusCriterion: 'Kekuatan pesan bela rasa & kreativitas visual',
    },
    presentasi: {
      title: 'Presentasi Reflektif: Dialog Antarumat & Merawat Rumah Bersama',
      objective: 'Menyajikan contoh kerja sama lintas perbedaan dalam menjaga kerukunan dan kelestarian lingkungan.',
      tools: ['Slide presentasi / kertas plano', 'Klippings/contoh kisah nyata kerukunan'],
      steps: [
        'Temukan 1 contoh aksi nyata kerukunan atau pelestarian alam di Indonesia/Lampung.',
        'Jelaskan nilai persaudaraan sejati dan ekologi integral di balik kisah tersebut.',
        'Susun 3 aksi yang bisa ditiru siswa SMAN 2 Buay Bahuga.',
        'Presentasikan secara bergiliran seluruh anggota kelompok.',
      ],
      deliverable: 'Presentasi 5–7 slide + lembar kesimpulan kelompok.',
      focusCriterion: 'Relevansi contoh nyata & sikap inklusif',
    },
  },

  'Pendidikan Agama Buddha': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Jurnal Praktik Brahmavihara & Perhatian Penuh (Sati) Selama 7 Hari',
      objective: 'Melatih cinta kasih (Metta), welas asih (Karuna), simpati (Mudita), dan ketenangan batin dalam rutinitas belajar.',
      tools: ['Buku/lembar jurnal kelompok', 'Pena warna/template Canva'],
      steps: [
        'Setiap anggota mempraktikkan 1 ucapan ramah dan 1 tindakan menolong setiap hari.',
        'Lakukan latihan jeda pernapasan tenang 3 menit sebelum belajar.',
        'Catat perubahan suasana hati dan fokus belajar dalam jurnal.',
        'Rangkum pengalaman terbaik menjadi poster refleksi kelompok.',
      ],
      deliverable: 'Jurnal kelompok 7 hari + poster ringkasan nilai Brahmavihara.',
      focusCriterion: 'Konsistensi praktik & kejujuran refleksi',
    },
    presentasi: {
      title: 'Presentasi Tematik: Hukum Sebab-Akibat & Etika Ucapan Benar di Media Sosial',
      objective: 'Mengaitkan ajaran Ucapan Benar dengan pencegahan hoaks dan komentar negatif daring.',
      tools: ['Slide presentasi', 'Contoh kasus komentar media sosial (anonim/edukatif)'],
      steps: [
        'Kumpulkan 2 contoh situasi komunikasi daring yang sering memicu salah paham.',
        'Analisis akibat yang ditimbulkan berdasarkan prinsip sebab-akibat.',
        'Tawarkan panduan 4 langkah "Saring Sebelum Berbagi & Berkata Benar".',
        'Sampaikan di depan kelas dan ajak teman berdiskusi.',
      ],
      deliverable: 'Presentasi 5–6 slide + panduan saku etika digital.',
      focusCriterion: 'Kejelasan analisis sebab-akibat & solusi praktis',
    },
  },

  'Pendidikan Agama Hindu': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Aksi Nyata Tri Hita Karana: Kebersihan, Kerukunan & Penghijauan Kelas',
      objective: 'Mengimplementasikan keseimbangan Parahyangan, Pawongan, dan Palemahan di lingkungan sekolah.',
      tools: ['Peralatan kebersihan', 'Kantong sampah pilah', 'Dokumentasi foto'],
      steps: [
        'Susun pembagian tugas kelompok yang mencerminkan tiga unsur Tri Hita Karana.',
        'Laksanakan aksi kebersihan/penghijauan kelas serta sapaan ramah lintas teman.',
        'Dokumentasikan proses dan hasil sebelum–sesudah.',
        'Tuliskan refleksi singkat keterkaitan harmoni dengan kenyamanan belajar.',
      ],
      deliverable: 'Laporan dokumentasi Tri Hita Karana + daftar rencana rawat kelas.',
      focusCriterion: 'Keseimbangan ketiga unsur & kekompakan tim',
    },
    presentasi: {
      title: 'Presentasi Kelompok: Tri Kaya Parisudha & Tat Twam Asi sebagai Budaya Sekolah',
      objective: 'Menjelaskan keselarasan pikiran, ucapan, dan perbuatan dalam membangun empati remaja.',
      tools: ['Slide presentasi / peta konsep karton'],
      steps: [
        'Petakan contoh konkret Manacika, Wacika, dan Kayika di sekolah.',
        'Hubungkan konsep Tat Twam Asi dengan pencegahan ejekan dan perundungan.',
        'Susun 1 komitmen bersama yang bisa ditempel di kelas.',
        'Presentasikan selama 7–10 menit diikuti sesi tanya jawab.',
      ],
      deliverable: 'Peta konsep / slide presentasi + naskah komitmen kelas.',
      focusCriterion: 'Ketepatan konsep filosofis & contoh terapan',
    },
  },

  'Pendidikan Pancasila/PKn': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Simulasi Musyawarah & Penyusunan Piagam Kesepakatan Kelas Berbasis Pancasila',
      objective: 'Menerapkan nilai dasar, instrumental, dan praksis Pancasila dalam perumusan aturan bersama yang adil.',
      tools: ['Kertas karton/papan tulis', 'Sticky notes', 'Spidol warna'],
      steps: [
        'Lakukan curah pendapat mengenai kebutuhan kelas (kebersihan, disiplin, sopan santun, penggunaan HP).',
        'Klasifikasikan usulan sesuai keterkaitannya dengan sila-sila Pancasila.',
        'Musyawarahkan dan sepakati 6 poin kesepakatan kelas beserta konsekuensi edukatifnya.',
        'Desain rapi menjadi piagam kelas dan minta persetujuan seluruh siswa.',
      ],
      deliverable: 'Piagam Kesepakatan Kelas + notulen proses musyawarah.',
      focusCriterion: 'Partisipasi demokratis & kesesuaian nilai Pancasila',
    },
    presentasi: {
      title: 'Sidang Mini: Keseimbangan Hak & Kewajiban Warga Negara di Era Digital',
      objective: 'Menganalisis kasus aktual kebebasan berpendapat vs tanggung jawab hukum di media sosial.',
      tools: ['Slide presentasi', 'Contoh kasus berita/regulasi ringkas'],
      steps: [
        'Pilih 1 isu warga negara (mis. etika bermedia sosial, ketertiban lalu lintas pelajar, atau hak pendidikan).',
        'Identifikasi hak, kewajiban, dan pasal UUD NRI 1945 yang relevan.',
        'Presentasikan posisi kelompok secara santun berbasis fakta.',
        'Jawab pertanyaan audiens dengan argumen konstitusional.',
      ],
      deliverable: 'Slide presentasi 6–8 halaman + lembar rangkuman solusi.',
      focusCriterion: 'Ketepatan rujukan konstitusi & etika berdebat',
    },
  },

  'Bahasa Indonesia': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Penyusunan Booklet Laporan Hasil Observasi (LHO) Lingkungan SMAN 2 Buay Bahuga',
      objective: 'Menulis teks observasi faktual yang terstruktur, baku sesuai EYD V, dan menarik secara visual.',
      tools: ['Buku catatan observasi', 'Kamera HP untuk dokumentasi', 'Kertas HVS/aplikasi Canva'],
      steps: [
        'Pilih 1 objek observasi (perpustakaan, taman sekolah, kantin, laboratorium, atau tanaman obat).',
        'Lakukan pengamatan langsung dan catat minimal 8 data fakta objektif.',
        'Susun menjadi struktur LHO lengkap: Pernyataan Umum, Deskripsi Bagian, Deskripsi Manfaat.',
        'Sunting kalimat efektif dan ejaan EYD V sebelum dijilid/didesain menjadi booklet.',
      ],
      deliverable: '1 booklet mini LHO (3–4 halaman) lengkap foto observasi asli.',
      focusCriterion: 'Keakuratan fakta objektif & kerapian EYD V',
    },
    presentasi: {
      title: 'Debat Santun & Presentasi Teks Argumentasi Isu Pendidikan Remaja',
      objective: 'Menyampaikan klaim, bukti data, dan penalaran logis secara lisan dengan bahasa Indonesia yang efektif.',
      tools: ['Lembar catatan argumen', 'Slide pendukung (opsional)', 'Timer presentasi'],
      steps: [
        'Pilih mosi isu sekolah (mis. literasi digital, pengurangan plastik, atau jadwal belajar mandiri).',
        'Susun 3 argumen utama lengkap dengan fakta/contoh nyata.',
        'Antisipasi 2 sanggahan lawan dan siapkan jawaban berbasis logika.',
        'Presentasikan secara runtut dengan intonasi jelas dan sikap saling menghargai.',
      ],
      deliverable: 'Kerangka teks argumentasi + penampilan presentasi/debat kelompok.',
      focusCriterion: 'Kekuatan bukti logis & keefektifan bahasa lisan',
    },
  },

  'Matematika Umum': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Proyek Statistika Nyata: Survei Kebiasaan Belajar & Pengukuran Tinggi Objek Sekolah',
      objective: 'Mengumpulkan data asli, mengolah ukuran pemusatan data, serta menerapkan trigonometri dasar di lapangan.',
      tools: ['Meteran pita/penggaris', 'Klinometer sederhana (busur + benang)', 'Kalkulator/spreadsheet'],
      steps: [
        'Lakukan survei sederhana ke 20 teman (mis. durasi membaca/jam tidur/uang saku) dan hitung mean, median, modus.',
        'Pilih 1 objek tinggi (tiang bendera/pohon) dan ukur jarak serta sudut elevasi menggunakan klinometer.',
        'Hitung perkiraan tinggi objek dengan rumus tan θ dan cantumkan gambar sketsa.',
        'Susun seluruh hasil dalam laporan rapi lengkap tabel dan grafik batang.',
      ],
      deliverable: 'Laporan proyek berisi tabel data, perhitungan lengkap, grafik, dan sketsa pengukuran.',
      focusCriterion: 'Ketelitian perhitungan matematis & interpretasi data',
    },
    presentasi: {
      title: 'Klinik Pemecahan Masalah: Aplikasi Barisan Aritmetika & Eksponen dalam Tabungan/Pertumbuhan',
      objective: 'Mempresentasikan langkah penyelesaian soal kontekstual secara sistematis agar mudah dipahami kelas.',
      tools: ['Kertas plano/slide presentasi', 'Spidol warna'],
      steps: [
        'Buat 1 soal cerita orisinal tentang rencana tabungan atau pola pertumbuhan.',
        'Tunjukkan langkah terstruktur: Diketahui → Ditanya → Rumus → Hitung → Kesimpulan.',
        'Bandingkan dua skenario (mis. tabungan tetap vs bertambah setiap bulan).',
        'Presentasikan di depan kelas dan berikan 1 soal tantangan singkat untuk audiens.',
      ],
      deliverable: 'Slide/poster penyelesaian langkah demi langkah + 1 soal latihan audiens.',
      focusCriterion: 'Kebenaran konsep & kejelasan alur penjelasan',
    },
  },

  'Sejarah': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Pameran Garis Waktu (Timeline) Perjuangan Pergerakan Nasional & Sejarah Lokal Lampung',
      objective: 'Mengaplikasikan cara berpikir diakronis dan menyusun kronologi sejarah dari sumber tepercaya.',
      tools: ['Kertas manila/karton panjang', 'Cetak gambar arsip/ilustrasi', 'Spidol & lem'],
      steps: [
        'Pilih rentang masa (mis. 1908–1945 atau sejarah perkembangan daerah Way Kanan).',
        'Kumpulkan minimal 8 peristiwa penting beserta tahun, tokoh, dan dampaknya.',
        'Susun secara kronologis menjadi poster garis waktu yang informatif dan rapi.',
        'Cantumkan daftar sumber rujukan (minimal 2 sumber buku/artikel resmi).',
      ],
      deliverable: 'Poster garis waktu (timeline) siap pajang + daftar sumber sejarah.',
      focusCriterion: 'Akurasi kronologi diakronis & validitas sumber',
    },
    presentasi: {
      title: 'Presentasi Tokoh & Nilai Keteladanan Pergerakan Nasional',
      objective: 'Menganalisis peran tokoh bangsa secara sinkronis-diakronis dan mengaitkannya dengan tantangan pelajar masa kini.',
      tools: ['Slide presentasi (5–7 slide)', 'Ringkasan narasi lisan'],
      steps: [
        'Pilih 1 tokoh atau peristiwa penting (Sumpah Pemuda, KAA, atau Proklamasi).',
        'Jelaskan latar belakang, strategi perjuangan, dan nilai moral utama.',
        'Tarik 3 pelajaran relevan bagi generasi muda SMAN 2 Buay Bahuga.',
        'Presentasikan dengan teknik bercerita yang menarik dan interaktif.',
      ],
      deliverable: 'Slide presentasi + rangkuman keteladanan tokoh 1 halaman.',
      focusCriterion: 'Kedalaman konteks sejarah & relevansi nilai',
    },
  },

  'Bahasa Inggris': {
    fase: 'Fase E–F',
    proyek: {
      title: 'School & Lampung Mini Travel Brochure (Descriptive Text Project)',
      objective: 'Produce an attractive English brochure describing SMAN 2 Buay Bahuga or a local Way Kanan landmark using accurate descriptive language.',
      tools: ['A4 folded paper or Canva', 'Original photos/sketches', 'English dictionary'],
      steps: [
        'Choose one location (school garden, library, or a Lampung cultural/tourism icon).',
        'Write an Identification paragraph and two Description paragraphs using Simple Present Tense.',
        'Add at least 8 vivid adjectives and 3 helpful visitor tips.',
        'Design cleanly as a tri-fold brochure ready for classroom display.',
      ],
      deliverable: '1 printed or digital English brochure (tri-fold/2 pages).',
      focusCriterion: 'Grammar accuracy (Present Tense) & vocabulary richness',
    },
    presentasi: {
      title: 'Mini Talkshow / Story Presentation: Recounting Memorable School Moments',
      objective: 'Speak confidently in English using Simple Past Tense and clear time connectors.',
      tools: ['Cue cards/notes', '2–3 supporting photos or slides'],
      steps: [
        'Select one memorable group/class experience.',
        'Outline Orientation, Series of Events (3–4 steps), and Re-orientation.',
        'Practice pronunciation and smooth turn-taking among all members.',
        'Deliver a 5–7 minute English presentation followed by 2 audience questions.',
      ],
      deliverable: 'Presentation slides + spoken performance using cue cards.',
      focusCriterion: 'Fluency, pronunciation & Past Tense accuracy',
    },
  },

  'Seni Budaya': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Kreasi Karya Rupa Terinspirasi Motif Tapis Lampung / Kearifan Lokal',
      objective: 'Menerapkan unsur rupa dan prinsip komposisi dalam menciptakan karya kreatif dua dimensi bernilai budaya.',
      tools: ['Kertas gambar A3/karton', 'Pensil, penggaris, cat/krayon/spidol'],
      steps: [
        'Amati satu motif khas Lampung (seperti motif geometris atau pucuk rebung Tapis).',
        'Kembangkan sketsa desain baru dengan memperhatikan keseimbangan dan titik fokus warna.',
        'Warnai secara rapi menggunakan paduan warna harmonis/kontras.',
        'Sertakan kartu penjelasan singkat tentang makna karya kelompok.',
      ],
      deliverable: '1 karya rupa A3 siap pamer + label konsep karya.',
      focusCriterion: 'Harmoni komposisi visual & orisinalitas motif',
    },
    presentasi: {
      title: 'Apresiasi & Mini Showcase Musik/Tari Tradisional Nusantara',
      objective: 'Menampilkan atau mengulas elemen musik (tempo, dinamika) dan tari (wiraga, wirama, wirasa) di depan kelas.',
      tools: ['Audio referensi/alat musik sederhana', 'Slide ulasan singkat'],
      steps: [
        'Pilih 1 lagu daerah atau tari tradisional Nusantara/Lampung.',
        'Ulas asal daerah, makna, unsur irama/gerak, dan propertinya.',
        'Peragakan cuplikan pola ritme atau gerak dasar 1–2 menit.',
        'Ajak audiens memberikan apresiasi positif.',
      ],
      deliverable: 'Slide apresiasi + peragaan singkat kelompok.',
      focusCriterion: 'Ketepatan analisis unsur seni & ekspresi penampilan',
    },
  },

  'Bahasa Lampung': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Poster Kaligrafi Aksara Had Lampung & Kamus Mini Ungkapan Santun',
      objective: 'Melestarikan Aksara Lampung (Ka-Ga-Nga) dan membiasakan kosakata santun sehari-hari di lingkungan sekolah.',
      tools: ['Kertas karton A3/HVS tebal', 'Penggaris, pena tinta hitam, pewarna', 'Buku pedoman Aksara Lampung'],
      steps: [
        'Pilih 5 kalimat sapaan/peribahasa Lampung berisi nilai Piil Pesenggiri.',
        'Tuliskan dalam huruf Latin sekaligus Aksara Had Lampung secara teliti.',
        'Periksa kembali penempatan anak huruf (tanda vokal & huruf mati).',
        'Hias poster dengan ornamen khas Lampung untuk dipajang di kelas.',
      ],
      deliverable: '1 poster Aksara Lampung lengkap terjemahan Bahasa Indonesia.',
      focusCriterion: 'Ketepatan penulisan induk & anak huruf Aksara Lampung',
    },
    presentasi: {
      title: 'Pentas Mini Dialog & Sastra Lisan Daerah (Pantun/Pepaccor)',
      objective: 'Melatih kelancaran berbicara santun dalam Bahasa Lampung dan memahami pesan moral sastra daerah.',
      tools: ['Naskah dialog 1 halaman', 'Catatan arti dalam Bahasa Indonesia'],
      steps: [
        'Susun dialog singkat (tamu datang/kegiatan sekolah) yang memuat nilai Nemui Nyimah atau Sakai Sambayan.',
        'Sisipkan minimal 1 bait pantun atau ungkapan adat daerah.',
        'Latih pelafalan dan intonasi sopan antar anggota kelompok.',
        'Tampilkan di depan kelas dan jelaskan maknanya bagi audiens.',
      ],
      deliverable: 'Naskah dialog + penampilan lisan kelompok.',
      focusCriterion: 'Kesantunan tutur & kelancaran pelafalan Bahasa Lampung',
    },
  },

  'Pendidikan Jasmani, Olahraga, dan Kesehatan': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Program & Video/Panduan Latihan Kebugaran Jasmani Aman 15 Menit',
      objective: 'Menyusun rangkaian pemanasan dinamis, latihan inti kebugaran, dan pendinginan yang aman untuk pelajar.',
      tools: ['Stopwatch/HP', 'Matras/area lapangan datar', 'Lembar catatan denyut nadi'],
      steps: [
        'Susun 3 tahap latihan: pemanasan (3 mnt), 4 gerakan inti (9 mnt), dan pendinginan (3 mnt).',
        'Uji coba bersama kelompok sambil mencatat perubahan denyut nadi sebelum–sesudah.',
        'Tuliskan manfaat tiap gerakan beserta tips mencegah cedera.',
        'Sajikan dalam panduan bergambar atau video singkat demonstrasi.',
      ],
      deliverable: 'Panduan latihan tertulis/poster + catatan hasil uji denyut nadi (atau video opsional).',
      focusCriterion: 'Keamanan teknik gerak & ketepatan komponen kebugaran',
    },
    presentasi: {
      title: 'Kampanye Kesehatan Remaja: Isi Piringku, Tidur Cukup & Sekolah Bebas NAPZA',
      objective: 'Mengedukasi teman sebaya tentang pola hidup sehat dan cara menolak zat adiktif secara tegas.',
      tools: ['Slide presentasi / poster infografis', 'Contoh menu makan sehat harian'],
      steps: [
        'Rancang contoh menu seimbang 1 hari versi pelajar dengan biaya terjangkau.',
        'Susun fakta bahaya rokok/NAPZA dan tips menjaga kesehatan mental.',
        'Latih simulasi kalimat tegas namun sopan untuk menolak ajakan negatif.',
        'Presentasikan 7 menit diikuti kuis singkat 3 pertanyaan untuk kelas.',
      ],
      deliverable: 'Infografis/slide kampanye kesehatan + 3 pertanyaan kuis kelas.',
      focusCriterion: 'Keakuratan informasi kesehatan & daya persuasi',
    },
  },

  'Kimia': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Praktik Kimia Hijau & Model 3D Struktur Atom dari Bahan Daur Ulang',
      objective: 'Memvisualisasikan partikel penyusun atom serta menerapkan prinsip kimia hijau menggunakan bahan aman.',
      tools: ['Kardus/kawat/bola kertas bekas', 'Lem & cat warna', 'Tabel Periodik Unsur'],
      steps: [
        'Pilih 1 unsur penting (mis. C, N, O, Na, Mg, atau Cl) dari Tabel Periodik.',
        'Hitung jumlah proton, neutron, elektron, dan konfigurasi kulitnya.',
        'Buat model 3D atom berlabel rapi menggunakan bahan ramah lingkungan.',
        'Sertakan kartu informasi kegunaan unsur dan prinsip kimia hijau terkait.',
      ],
      deliverable: 'Model 3D atom + lembar perhitungan partikel subatomik & refleksi.',
      focusCriterion: 'Akurasi jumlah partikel/konfigurasi & pemanfaatan bahan daur ulang',
    },
    presentasi: {
      title: 'Presentasi Analisis: Ikatan Kimia & Stoikiometri dalam Produk Sehari-Hari',
      objective: 'Menghubungkan konsep ikatan ion/kovalen dan perhitungan mol dengan zat yang akrab di rumah.',
      tools: ['Slide presentasi', 'Kemasan produk aman (garam, air mineral, gula) sebagai alat peraga'],
      steps: [
        'Pilih 2 zat sehari-hari (mis. NaCl garam dapur dan H2O air/C12H22O11 gula).',
        'Jelaskan jenis ikatan kimia, sifat fisis, dan perhitungan mol dari takaran contoh.',
        'Tunjukkan cara aman menyimpan dan mengelola limbah kemasannya.',
        'Presentasikan dengan bahasa ilmiah yang mudah dicerna.',
      ],
      deliverable: 'Slide 6 slide + lembar contoh perhitungan mol.',
      focusCriterion: 'Ketepatan konsep ikatan/mol & contoh kontekstual',
    },
  },
};
