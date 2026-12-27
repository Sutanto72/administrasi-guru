import type { TugasKelompokSeedSpec } from './tugasKelompokTypes';

/**
 * Bank Acuan Tugas Kelompok Kurikulum Merdeka SMA — Bagian B (Mata Pelajaran 15–27).
 */
export const TUGAS_KELOMPOK_DATA_B: Record<string, TugasKelompokSeedSpec> = {
  'Biologi': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Observasi Ekosistem Mini Sekolah & Model Perbandingan Sel Hewan–Tumbuhan',
      objective: 'Mengidentifikasi interaksi komponen biotik–abiotik serta memvisualisasikan perbedaan organel sel secara akurat.',
      tools: ['Alat tulis & kamera HP', 'Bahan daur ulang/plastisin untuk model sel (opsional)', 'Kertas gambar A3'],
      steps: [
        'Amati satu petak ekosistem sekolah (taman, kolam, atau kebun) dan catat seluruh komponen biotik & abiotik.',
        'Susun minimal 1 rantai makanan dan 1 jaring-jaring makanan dari hasil pengamatan.',
        'Buat gambar/model berlabel perbandingan organel sel hewan dan tumbuhan.',
        'Tuliskan kesimpulan tentang pentingnya menjaga keseimbangan ekosistem.',
      ],
      deliverable: 'Poster/laporan pengamatan ekosistem + diagram/model perbandingan sel.',
      focusCriterion: 'Keakuratan identifikasi organisme & label organel sel',
    },
    presentasi: {
      title: 'Presentasi Ilmiah: Pencegahan Penyakit Berbasis Virus & Solusi Perubahan Lingkungan',
      objective: 'Menjelaskan cara kerja replikasi virus atau dampak pencemaran serta menawarkan solusi preventif realistis.',
      tools: ['Slide presentasi 6 slide', 'Poster pencegahan penyakit/lingkungan'],
      steps: [
        'Pilih 1 topik (pencegahan DBD/influenza atau pengelolaan sampah plastik sekolah).',
        'Jelaskan penyebab biologis, mekanisme penularan/dampak, dan data faktual.',
        'Rancang kampanye 3 langkah pencegahan yang bisa langsung diterapkan siswa.',
        'Presentasikan secara kolaboratif dan jawab pertanyaan audiens.',
      ],
      deliverable: 'Slide presentasi + lembar poin kampanye sehat.',
      focusCriterion: 'Validitas konsep biologi & kelayakan solusi',
    },
  },

  'Fisika': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Praktikum Sederhana Gerak Lurus (GLB/GLBB) & Hukum Newton Sehari-Hari',
      objective: 'Mengukur jarak dan waktu tempuh benda bergerak, menghitung kecepatan/percepatan, dan menyajikannya dalam grafik.',
      tools: ['Kelereng/mobil mainan', 'Penggaris/meteran', 'Stopwatch HP', 'Kertas grafik'],
      steps: [
        'Buat lintasan miring dan lintasan datar sepanjang minimal 1,5 meter.',
        'Ukur waktu tempuh benda pada 4 jarak berbeda dan lakukan pengulangan minimal 2 kali.',
        'Hitung kecepatan rata-rata serta percepatan benda lalu gambar grafik s–t.',
        'Kaitkan hasil pengamatan dengan Hukum I dan II Newton serta sumber galat pengukuran.',
      ],
      deliverable: 'Laporan praktikum berisi tabel data, grafik, perhitungan satuan SI, dan kesimpulan.',
      focusCriterion: 'Ketelitian pengukuran SI & ketepatan analisis grafik',
    },
    presentasi: {
      title: 'Presentasi Konsep: Transformasi & Konservasi Energi di Rumah dan Sekolah',
      objective: 'Menganalisis pemanfaatan usaha, energi kinetik, dan energi potensial serta cara hemat energi listrik.',
      tools: ['Slide presentasi', 'Contoh perhitungan sederhana (watt × jam)'],
      steps: [
        'Pilih 3 peralatan listrik/mekanis di rumah atau sekolah.',
        'Identifikasi perubahan bentuk energi yang terjadi.',
        'Hitung perkiraan penghematan energi jika pemakaian dikurangi 1 jam per hari.',
        'Presentasikan rekomendasi hemat energi untuk kelas.',
      ],
      deliverable: 'Slide presentasi + daftar 5 aksi hemat energi.',
      focusCriterion: 'Kebenaran rumus energi & kejelasan simulasi hemat energi',
    },
  },

  'Ekonomi': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Simulasi Anggaran Bulanan & Analisis Permintaan–Penawaran Produk Kantin',
      objective: 'Menerapkan skala prioritas, biaya peluang, dan pengamatan harga pasar nyata secara sederhana.',
      tools: ['Buku catatan/spreadsheet', 'Daftar harga barang kebutuhan pelajar'],
      steps: [
        'Amati 5 produk populer di kantin/warung sekitar dan catat kisaran harga serta minat pembeli.',
        'Identifikasi faktor yang membuat permintaan naik atau turun (mis. musim hujan/jam istirahat).',
        'Susun simulasi anggaran keuangan pelajar 1 bulan beserta alokasi tabungan minimal 15%.',
        'Tulis analisis singkat mengenai biaya peluang yang paling sering terjadi.',
      ],
      deliverable: 'Laporan mini riset pasar kantin + tabel rencana anggaran 1 bulan.',
      focusCriterion: 'Kelogisan skala prioritas & ketajaman analisis pasar',
    },
    presentasi: {
      title: 'Presentasi Literasi Keuangan: Cerdas Menabung & Waspada Pinjaman/Investasi Ilegal',
      objective: 'Mengedukasi teman sebaya mengenai prinsip pengelolaan uang sehat dan mengenali ciri penipuan keuangan.',
      tools: ['Slide presentasi', 'Contoh infografis perbandingan tabungan aman vs ilegal'],
      steps: [
        'Kumpulkan 3 ciri utama investasi bodong atau pinjaman daring ilegal.',
        'Bandingkan manfaat menabung teratur menggunakan contoh hitungan sederhana.',
        'Susun panduan "5 Kebiasaan Finansial Cerdas Pelajar SMA".',
        'Presentasikan dan fasilitasi diskusi tanya jawab singkat.',
      ],
      deliverable: 'Slide 6 halaman + poster edukasi literasi keuangan.',
      focusCriterion: 'Relevansi edukasi finansial & kejelasan contoh',
    },
  },

  'Geografi': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Pembuatan Peta Sketsa Wilayah & Jalur Evakuasi Bencana Lingkungan Sekolah',
      objective: 'Menerapkan unsur kartografi (judul, orientasi, legenda, skala perkiraan) dan pengetahuan mitigasi bencana.',
      tools: ['Kertas karton A3', 'Penggaris, kompas HP, pensil warna'],
      steps: [
        'Amati tata letak bangunan kelas, lapangan, pintu keluar, dan titik kumpul aman.',
        'Gambar denah/peta sketsa lengkap dengan arah utara, legenda simbol, dan skala perkiraan.',
        'Tandai jalur evakuasi tercepat menuju titik kumpul serta area rawan (mis. dekat kaca/saluran).',
        'Lengkapi dengan 4 langkah utama keselamatan saat gempa atau banjir.',
      ],
      deliverable: '1 peta jalur evakuasi sekolah siap tempel + panduan ringkas mitigasi.',
      focusCriterion: 'Kelengkapan komponen peta & ketepatan jalur evakuasi',
    },
    presentasi: {
      title: 'Presentasi Keruangan: Potensi Sumber Daya Alam & Tantangan Cuaca di Way Kanan',
      objective: 'Menganalisis potensi wilayah menggunakan pendekatan keruangan, kelingkungan, dan kewilayahan.',
      tools: ['Slide presentasi', 'Tangkapan peta digital/citra wilayah umum'],
      steps: [
        'Identifikasi potensi unggulan daerah (pertanian, perkebunan, sungai, atau wisata lokal).',
        'Jelaskan pengaruh siklus hidrologi dan musim terhadap aktivitas masyarakat.',
        'Berikan 2 rekomendasi pelestarian lingkungan agar potensi berkelanjutan.',
        'Presentasikan dengan dukungan visual peta yang rapi.',
      ],
      deliverable: 'Slide presentasi 5–7 halaman + peta lokasi pendukung.',
      focusCriterion: 'Ketepatan penerapan 3 pendekatan geografi',
    },
  },

  'Sosiologi': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Riset Mini Interaksi Sosial & Budaya Gotong Royong di Lingkungan Kelas/Sekolah',
      objective: 'Melatih pengamatan sosiologis sederhana tentang bentuk interaksi asosiatif, norma, dan inklusi sosial.',
      tools: ['Panduan wawancara 5 pertanyaan', 'Buku catatan/tabel rekap'],
      steps: [
        'Susun 5 pertanyaan singkat mengenai kenyamanan berteman dan budaya kerja sama kelas.',
        'Lakukan wawancara/angket ke minimal 10 siswa lintas kelompok pertemanan.',
        'Kelompokkan temuan ke dalam interaksi asosiatif, kendala norma, dan usulan perbaikan.',
        'Sajikan dalam laporan infografis yang santun dan anonim (tidak menyebut nama pribadi).',
      ],
      deliverable: 'Laporan riset mini 2 halaman + infografis rekomendasi kerukunan kelas.',
      focusCriterion: 'Objektivitas data wawancara & etika menjaga anonimitas',
    },
    presentasi: {
      title: 'Presentasi Isu Sosial: Perubahan Sosial Remaja di Era Media Digital',
      objective: 'Menganalisis dampak positif dan tantangan teknologi terhadap interaksi sosial serta cara menjaga kesetaraan.',
      tools: ['Slide presentasi', 'Studi kasus fenomena digital positif/negatif'],
      steps: [
        'Pilih 1 fenomena (mis. tren belajar online, etika komentar, atau filter berita hoaks).',
        'Uraikan dampak terhadap interaksi tatap muka dan norma kesopanan.',
        'Tawarkan 3 kebiasaan digital sehat bagi pelajar.',
        'Presentasikan dan buka sesi tanggapan kelompok lain.',
      ],
      deliverable: 'Slide presentasi + rangkuman rekomendasi budaya digital sehat.',
      focusCriterion: 'Kedalaman analisis sosiologis & sikap bebas stereotip',
    },
  },

  'Bimbingan Konseling': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Papan Inspirasi Karier & Peta Strategi Belajar Efektif (SMART Goals)',
      objective: 'Membantu siswa memetakan minat, bakat, gaya belajar, dan rencana studi/karier pasca-SMA.',
      tools: ['Karton/kertas warna/Canva', 'Spidol & majalah/gambar inspirasi'],
      steps: [
        'Diskusikan gaya belajar dominan (visual/auditori/kinestetik) dan tantangan belajar tiap anggota.',
        'Kumpulkan informasi 3 pilihan jalur pasca-SMA (kampus, vokasi, wirausaha/kerja).',
        'Susun target SMART semester ini untuk setiap anggota secara realistis.',
        'Rangkai menjadi poster peta masa depan yang memotivasi.',
      ],
      deliverable: 'Poster peta karier & strategi belajar kelompok.',
      focusCriterion: 'Kejelasan target SMART & kerja sama saling mendukung',
    },
    presentasi: {
      title: 'Roleplay & Presentasi: Sekolah Ramah Tanpa Perundungan dan Pengelolaan Stres',
      objective: 'Melatih empati, keberanian melapor aman, dan teknik manajemen stres belajar yang sehat.',
      tools: ['Skenario singkat 3 menit', 'Slide poin penting'],
      steps: [
        'Buat skenario pendek bagaimana teman sebaya membantu korban perundungan dengan aman.',
        'Tunjukkan langkah melaporkan ke Wali Kelas atau Guru BK.',
        'Bagikan 3 teknik praktis mengatasi cemas sebelum ujian.',
        'Tampilkan dan diskusikan pesan moralnya bersama kelas.',
      ],
      deliverable: 'Naskah roleplay + slide panduan anti-perundungan & kelola stres.',
      focusCriterion: 'Empati, keamanan solusi, dan keterampilan komunikasi',
    },
  },

  'Matematika Tingkat Lanjut': {
    fase: 'Fase F',
    proyek: {
      title: 'Mini-Modul Solusi Polinomial & Enkripsi Pesan Sederhana dengan Matriks 2×2',
      objective: 'Menunjukkan penerapan nyata Teorema Sisa/Horner serta determinan dan invers matriks ordo 2×2.',
      tools: ['Kertas HVS/slide', 'Kalkulator ilmiah/spreadsheet'],
      steps: [
        'Susun 2 contoh pemfaktoran polinomial berderajat 3 menggunakan skema Horner.',
        'Pilih matriks kunci 2×2 dengan determinan ≠ 0 (mis. det = 1) untuk menyandikan kata 4 huruf.',
        'Hitung invers matriks kunci dan buktikan bahwa pesan asli berhasil dikembalikan.',
        'Rangkum seluruh langkah verifikasi dalam buku/poster mini.',
      ],
      deliverable: 'Mini-modul 3 halaman lengkap bukti perhitungan enkripsi–dekripsi matriks.',
      focusCriterion: 'Ketepatan aljabar polinomial & invers matriks',
    },
    presentasi: {
      title: 'Presentasi Pemecahan Masalah HOTS: Komparasi Metode Horner vs Pembagian Bersusun & SPLDV Matriks',
      objective: 'Menjelaskan keunggulan efisiensi metode aljabar tingkat lanjut secara runtut dan komunikatif.',
      tools: ['Slide/papan tulis', 'Spidol warna'],
      steps: [
        'Pilih 1 soal polinomial dan 1 soal SPLDV berbasis cerita.',
        'Selesaikan dengan dua cara berbeda lalu bandingkan jumlah langkah dan kecepatannya.',
        'Presentasikan tips menghindari kesalahan tanda negatif.',
        'Berikan 1 kuis cepat untuk menguji pemahaman teman.',
      ],
      deliverable: 'Slide pembahasan komparatif + 1 soal uji audiens.',
      focusCriterion: 'Ketelitian langkah pembuktian & kejelasan penyampaian',
    },
  },

  'Prakarya dan Kewirausahaan': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Prototipe Produk Kreatif Lokal, Kemasan Ramah Lingkungan & Perhitungan HPP',
      objective: 'Menghasilkan contoh produk bernilai tambah dari potensi lokal lengkap dengan kemasan, label, dan hitung HPP.',
      tools: ['Bahan baku lokal aman/ekonomis', 'Kemasan kertas/plastik higienis', 'Label produk & catatan biaya'],
      steps: [
        'Tentukan 1 ide produk (kuliner sehat/kerajinan fungsional) beserta analisis SWOT singkat.',
        'Siapkan 1–2 prototipe produk dengan kemasan rapi memuat nama, komposisi, dan harga.',
        'Hitung seluruh biaya tetap dan variabel untuk memperoleh HPP/unit dan harga jual wajar.',
        'Dokumentasikan proses pembuatan dari awal hingga produk siap dipamerkan.',
      ],
      deliverable: 'Prototipe produk + label kemasan + tabel perhitungan HPP & BEP.',
      focusCriterion: 'Kreativitas produk lokal & ketepatan hitungan HPP',
    },
    presentasi: {
      title: 'Pitching Bisnis 5 Menit: Memasarkan Produk Inovasi Pelajar secara Jujur & Digital',
      objective: 'Melatih kemampuan presentasi ide usaha, keunggulan produk, target pasar, dan promosi digital santun.',
      tools: ['Slide pitch deck (5–6 slide)', 'Prototipe atau foto produk asli'],
      steps: [
        'Susun masalah pelanggan yang dijawab oleh produk Anda.',
        'Jelaskan keunggulan unik, rencana harga, dan strategi promosi media sosial.',
        'Tampilkan simulasi penawaran singkat 1 menit.',
        'Jawab pertanyaan "calon pembeli/investor" (teman & guru) dengan percaya diri.',
      ],
      deliverable: 'Pitch deck 5–6 slide + poster promosi digital.',
      focusCriterion: 'Daya tarik value proposition & kejelasan rencana biaya',
    },
  },

  'Bahasa Inggris Tingkat Lanjut': {
    fase: 'Fase F',
    proyek: {
      title: 'Classroom Digital Zine: Critical Reviews & Academic Feature Articles',
      objective: 'Collaborate to write cohesive academic paragraphs using formal transitions and clear evidence.',
      tools: ['Word/Google Docs/Canva', 'Verified reference notes'],
      steps: [
        'Pick an overarching theme (technology in education, climate action, or youth literacy).',
        'Each pair writes 1 short feature article (120–150 words) with topic sentence & transitions.',
        'Peer-edit for grammar, hedging accuracy, and cohesive flow.',
        'Combine all articles into a single neat mini-magazine PDF or poster.',
      ],
      deliverable: '1 collaborative English mini-zine (2–4 pages).',
      focusCriterion: 'Cohesion, formal register & peer-editing quality',
    },
    presentasi: {
      title: 'Balanced Discussion Seminar: Presenting Pros, Cons & Recommendations',
      objective: 'Deliver a fair two-sided discussion essay presentation using academic hedging expressions.',
      tools: ['Slides (5–7 slides)', 'Cue cards'],
      steps: [
        'Select one debatable academic topic (e.g., AI tools in homework or digital textbooks).',
        'Research 2 strong arguments FOR and 2 strong arguments AGAINST.',
        'Use hedging phrases (may, tend to, appears to) for balanced claims.',
        'Present both sides clearly and conclude with a reasoned group recommendation.',
      ],
      deliverable: 'Discussion slides + 7-minute group seminar.',
      focusCriterion: 'Balance of perspectives & academic speaking style',
    },
  },

  'Pendidikan Antikorupsi': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Kit Transparansi Kelas & Kampanye 9 Nilai Integritas Pelajar',
      objective: 'Menerapkan prinsip transparansi, akuntabilitas, dan kejujuran secara nyata di organisasi kelas.',
      tools: ['Kertas karton/map arsip', 'Contoh tabel buku kas transparan', 'Alat tulis'],
      steps: [
        'Rancang template papan transparansi keuangan kelas (tanggal, uraian, masuk, keluar, saldo, bukti nota).',
        'Buat poster kreatif berisi 9 nilai integritas dengan contoh aksi nyata di SMAN 2 Buay Bahuga.',
        'Susun "Pakta Integritas Ujian Jujur" yang siap ditandatangani bersama.',
        'Presentasikan hasil kit untuk dipasang di sudut kelas.',
      ],
      deliverable: 'Template LPJ kas transparan + poster 9 nilai integritas.',
      focusCriterion: 'Kelayakan penerapan transparansi & kejelasan pesan moral',
    },
    presentasi: {
      title: 'Presentasi Studi Kasus: Mengenali Bibit Korupsi Kecil & Keberanian Melapor',
      objective: 'Menganalisis risiko konflik kepentingan dan ketidakjujuran dalam kegiatan siswa serta solusinya.',
      tools: ['Slide presentasi', '2 skenario kasus sederhana di sekolah'],
      steps: [
        'Buat 2 studi kasus (mis. manipulasi nota lomba atau menitip absensi).',
        'Identifikasi nilai integritas yang dilanggar serta dampak jangka panjangnya.',
        'Tunjukkan langkah perbaikan dan pelaporan yang aman dan santun.',
        'Ajak audiens memilih tindakan paling tepat melalui voting kelas.',
      ],
      deliverable: 'Slide studi kasus + lembar diskusi kelas.',
      focusCriterion: 'Ketajaman identifikasi nilai integritas & keberanian solusi',
    },
  },

  'Informatika': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Dashboard Rekap Nilai Spreadsheet & Infografis Keamanan Digital Sekolah',
      objective: 'Mengolah data nyata dengan rumus SUM, AVERAGE, MAX, MIN, IF serta mengkampanyekan keamanan akun.',
      tools: ['Laptop/HP dengan spreadsheet atau kertas tabel', 'Kertas desain/Canva'],
      steps: [
        'Masukkan 10 data nilai simulasi ke tabel spreadsheet.',
        'Terapkan rumus otomatis untuk total, rata-rata, tertinggi, terendah, dan status Tuntas/Remedial.',
        'Tambahkan 1 grafik batang yang mudah dibaca.',
        'Buat 1 infografis tips menghindari phishing dan membuat kata sandi kuat.',
      ],
      deliverable: 'File/foto tabel rumus spreadsheet + grafik + infografis keamanan digital.',
      focusCriterion: 'Ketepatan rumus logika IF & kualitas penyajian visual',
    },
    presentasi: {
      title: 'Presentasi Berpikir Komputasional: Memecah Masalah Sehari-Hari dengan Flowchart',
      objective: 'Menerapkan dekomposisi, pola, abstraksi, dan algoritma untuk merancang solusi terstruktur.',
      tools: ['Slide/karton flowchart', 'Spidol'],
      steps: [
        'Pilih 1 persoalan nyata (mis. antrean kantin, jadwal piket adil, atau sortir sampah otomatis).',
        'Uraikan langkah dekomposisi dan abstraksi masalah tersebut.',
        'Gambarkan diagram alir (flowchart) yang mudah diikuti.',
        'Presentasikan dan uji alur logika bersama pertanyaan kelas.',
      ],
      deliverable: 'Poster/slide flowchart + penjelasan 4 pilar komputasional.',
      focusCriterion: 'Kelogisan alur algoritma & ketepatan simbol flowchart',
    },
  },

  'Sejarah Tingkat Lanjut': {
    fase: 'Fase F',
    proyek: {
      title: 'Mini Riset Historiografi Lokal: Menelusuri Sumber Primer & Sekunder Sekolah/Daerah',
      objective: 'Mempraktikkan 5 tahap penelitian sejarah (heuristik, kritik ekstern/intern, interpretasi, historiografi).',
      tools: ['Daftar pertanyaan wawancara', 'Buku catatan & arsip publik yang sah'],
      steps: [
        'Pilih 1 topik kecil sejarah lokal Way Kanan atau perkembangan fasilitas sekolah.',
        'Kumpulkan minimal 2 sumber primer (wawancara saksi/dokumen asli) dan 2 sumber sekunder.',
        'Catat verifikasi keaslian dan perbandingan antar sumber (kritik ekstern & intern).',
        'Tuliskan narasi sejarah singkat 2 halaman dengan bahasa objektif dan daftar pustaka.',
      ],
      deliverable: 'Laporan mini historiografi 2 halaman + lampiran catatan sumber.',
      focusCriterion: 'Ketelitian verifikasi kritik sumber & objektivitas narasi',
    },
    presentasi: {
      title: 'Simposium Sejarah: Peran Indonesia dalam KAA 1955, GNB & Politik Bebas Aktif',
      objective: 'Menganalisis posisi strategis Indonesia di tengah dinamika geopolitik global.',
      tools: ['Slide presentasi', 'Peta kawasan Asia–Afrika'],
      steps: [
        'Uraikan latar belakang Perang Dingin dan lahirnya solidaritas Asia–Afrika.',
        'Jelaskan 3 poin utama Dasasila Bandung.',
        'Beri contoh nyata relevansi politik bebas aktif saat ini (mis. misi perdamaian PBB).',
        'Presentasikan dalam format simposium singkat dengan moderator kelompok.',
      ],
      deliverable: 'Slide simposium 6–8 slide + ringkasan Dasasila Bandung.',
      focusCriterion: 'Kedalaman analisis geopolitik & kekuatan argumentasi',
    },
  },

  'Koding dan Kecerdasan Artifisial': {
    fase: 'Fase E–F',
    proyek: {
      title: 'Rancangan Pseudocode Aplikasi Sekolah & Panduan Prompting AI yang Etis',
      objective: 'Menyusun algoritma percabangan/perulangan dan menguji prompt AI berkualitas dengan verifikasi fakta.',
      tools: ['Buku catatan/editor teks', 'Template tabel perbandingan prompt'],
      steps: [
        'Rancang alur program sederhana (mis. pengecek status tugas/nilai atau penghitung poin disiplin) dengan input, IF–ELSE, dan loop.',
        'Uji 3 contoh prompt AI dari versi "kurang jelas" menjadi versi "spesifik & kontekstual".',
        'Verifikasi kebenaran fakta keluaran AI menggunakan buku pelajaran/sumber tepercaya.',
        'Susun poster 5 Aturan Etis Memakai AI untuk Pelajar (anti-plagiarisme & jaga privasi data).',
      ],
      deliverable: 'Dokumen pseudocode + tabel eksperimen prompt + poster etika AI.',
      focusCriterion: 'Kelogisan percabangan/loop & ketajaman verifikasi etika AI',
    },
    presentasi: {
      title: 'Demo & Presentasi Kelompok: Mengenal Cara Kerja AI, Bias Data, dan Halusinasi AI',
      objective: 'Menjelaskan prinsip dasar data latih → pola → prediksi agar teman sebaya bijak menggunakan AI.',
      tools: ['Slide presentasi', '1 contoh kasus kekeliruan/bias AI untuk dianalisis'],
      steps: [
        'Jelaskan alur sederhana cara AI belajar dari data dalam bahasa yang ramah remaja.',
        'Tunjukkan 1 contoh mengapa AI bisa salah (halusinasi/bias data).',
        'Demonstrasikan cara memperbaiki prompt agar jawaban lebih akurat.',
        'Tutup dengan sesi tanya jawab mengenai etika akademik.',
      ],
      deliverable: 'Slide presentasi 6 slide + studi kasus verifikasi AI.',
      focusCriterion: 'Kejelasan penjelasan teknis sederhana & kesadaran etika',
    },
  },
};
