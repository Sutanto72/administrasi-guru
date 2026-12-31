import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 3 Buku Bacaan Siswa Bergambar Resmi — PKn (Pendidikan Pancasila dan Kewarganegaraan) Kelas X Semester Genap
 * Mata Pelajaran: Pendidikan Pancasila/PKn (Bernuansa Nilai-Nilai Keislaman)
 * Kelas X · Fase E · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Merawat Kebinekaan sebagai Anugerah dan Modal Sosial
 * - Bab 2: Konstitusi, Hak, dan Kewajiban Warga Negara
 * - Bab 3: Wawasan Nusantara dan Ketahanan Bangsa di Era Digital
 */
export const PKN_KELAS_X_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Merawat Kebinekaan sebagai Anugerah dan Modal Sosial
  // =========================================================================
  {
    id: 'ba-pkn-x-genap-bab1',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · PKn Kelas X (Genap)',
    title: 'Merawat Kebinekaan sebagai Anugerah dan Modal Sosial',
    bookField: 'Bab 1',
    bookGrade: 'X',
    bookTheme: "Bab 1 · Kebinekaan, Piagam Madinah & Ukhuwah",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Genap — Makna Bhinneka Tunggal Ika sebagai modal sosial, pandangan Islam tentang keberagaman (sunnatullah, ta'aruf, tasamuh), tiga ukhuwah, serta teladan Piagam Madinah.",
    coverKey: 'pkn_x_genap_bab1',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas X',
    learningObjectives: [
      "Menjelaskan makna Bhinneka Tunggal Ika sebagai anugerah dan modal sosial pembangunan bangsa.",
      "Menguraikan pandangan Islam bahwa keberagaman adalah sunnatullah untuk saling mengenal (ta'aruf).",
      "Membedakan tiga dimensi persaudaraan: ukhuwah Islamiyah, ukhuwah wathaniyah, dan ukhuwah insaniyah.",
      "Meneladani praktik toleransi (tasamuh) dalam Piagam Madinah sebagai konstitusi tertulis pertama di dunia.",
    ],
    summary:
      "Bayangkan indahnya taman bunga apabila isinya beragam warna dan aroma—itulah Indonesia! Semboyan Bhinneka Tunggal Ika mengajarkan bahwa perbedaan suku, bahasa, adat, dan agama bukanlah penghalang persatuan, melainkan modal sosial yang luar biasa. Islam pun memuliakan keberagaman melalui ta'aruf, tiga lingkaran ukhuwah, dan teladan abadi Piagam Madinah.",
    sections: [
      {
        heading: "1. Makna Bhinneka Tunggal Ika sebagai Modal Sosial",
        body:
          "Bangsa Indonesia tersusun atas ratusan suku, bahasa daerah, adat istiadat, dan agama yang tersebar di seluruh Nusantara. Semboyan Bhinneka Tunggal Ika menegaskan bahwa meski berbeda-beda, bangsa Indonesia tetap satu kesatuan.\n\nKeberagaman ini menjadi modal sosial yang sangat berharga: memperkaya inovasi budaya, memperluas sudut pandang, menumbuhkan tradisi gotong royong, serta membentuk daya tahan bangsa ketika menghadapi krisis bersama.",
        highlights: [
          "Keberagaman Bukan Penghalang, Melainkan Kekuatan",
          "Memperkaya Budaya, Gagasan & Gotong Royong",
          "Modal Sosial untuk Membangun Indonesia Maju",
        ],
        imageCaption: "Siswa dari beragam latar belakang saling berbagi cerita dan belajar dalam kebersamaan",
      },
      {
        heading: "2. Pandangan Islam: Sunnatullah & Tiga Prinsip Ukhuwah",
        body:
          "Dalam ajaran Islam, perbedaan latar belakang manusia adalah ketetapan Allah Swt. (sunnatullah) agar manusia saling mengenal (ta'aruf), bukan saling merendahkan. Prinsip ini diwujudkan melalui tiga lingkaran persaudaraan:\n• Ukhuwah Islamiyah: Persaudaraan erat sesama umat Islam.\n• Ukhuwah Wathaniyah: Persaudaraan sebangsa dan setanah air Indonesia tanpa membedakan suku atau agama.\n• Ukhuwah Insaniyah: Persaudaraan universal sesama umat manusia atas dasar martabat kemanusiaan.",
        highlights: [
          "Ukhuwah Islamiyah · Sesama Muslim",
          "Ukhuwah Wathaniyah · Sesama Anak Bangsa",
          "Ukhuwah Insaniyah · Sesama Umat Manusia",
        ],
        imageCaption: "Tiga lingkaran ukhuwah membangun masyarakat yang hangat, rukun, dan inklusif",
      },
      {
        heading: "3. Teladan Piagam Madinah & Sikap Tasamuh",
        body:
          "Toleransi (tasamuh) menghormati hak beribadah dan keyakinan warga negara lain adalah wujud nyata menjaga kedamaian sosial. Teladan agung ini dipraktikkan langsung oleh Nabi Muhammad saw. melalui Piagam Madinah (Shahifah al-Madinah)—sebuah konstitusi tertulis pertama yang menjamin hak hidup berdampingan secara damai, setara, dan saling melindungi antara kaum Muslim dan non-Muslim di Madinah.\n\nSemangat Piagam Madinah sangat relevan dengan Indonesia modern yang menjadikan Pancasila dan UUD 1945 sebagai perjanjian bersama seluruh warga.",
        highlights: [
          "Piagam Madinah: Konstitusi Tertulis Pertama",
          "Menjamin Hak Hidup Damai Muslim & Non-Muslim",
          "Relevan dengan Semangat Kebangsaan Indonesia",
        ],
        imageCaption: "Piagam Madinah menjadi inspirasi abadi hidup berdampingan secara adil dan damai",
      },
    ],
    artCards: [
      {
        badge: "Modal Sosial",
        title: "Bhinneka Tunggal Ika",
        detail: "Perbedaan suku, bahasa, dan adat menjadi kekayaan yang memperkuat gotong royong.",
      },
      {
        badge: "3 Ukhuwah",
        title: "Lingkaran Persaudaraan",
        detail: "Ukhuwah Islamiyah, wathaniyah, dan insaniyah saling melengkapi menjaga perdamaian.",
      },
      {
        badge: "Teladan",
        title: "Piagam Madinah",
        detail: "Bukti sejarah Islam menjamin toleransi dan kesetaraan hidup warga majemuk.",
      },
    ],
    keyConcepts: [
      { term: "Modal Sosial", definition: "Kekuatan kepercayaan, jejaring, dan gotong royong masyarakat yang mempercepat kemajuan bersama." },
      { term: "Sunnatullah", definition: "Ketetapan atau hukum Allah Swt. yang berlaku tetap, termasuk keberagaman manusia." },
      { term: "Ukhuwah Islamiyah", definition: "Ikatan persaudaraan yang dibangun atas dasar kesamaan iman Islam." },
      { term: "Ukhuwah Wathaniyah", definition: "Persaudaraan sebangsa dan setanah air Indonesia melintasi perbedaan suku dan agama." },
      { term: "Ukhuwah Insaniyah", definition: "Persaudaraan kemanusiaan universal terhadap seluruh umat manusia di dunia." },
      { term: "Piagam Madinah", definition: "Konstitusi tertulis pertama masa Nabi Muhammad saw. yang menjamin kerukunan masyarakat majemuk." },
    ],
    workedExample:
      "Contoh Penerapan Semangat Piagam Madinah di Sekolah:\n• Membuat kesepakatan kelas anti-perundungan yang melindungi setiap siswa tanpa membedakan suku, status ekonomi, atau agama.\n• Mengatur jadwal kerja kelompok dengan menghormati waktu ibadah seluruh anggota.",
    reflectionQuestions: [
      "Mengapa Piagam Madinah sering dibandingkan dengan kesepakatan luhur Pancasila di Indonesia?",
      "Bagaimana tiga prinsip ukhuwah membantumu menjaga pertemanan yang sehat di lingkungan majemuk?",
      "Apa langkah sederhana yang bisa mengubah perbedaan pendapat di kelas menjadi kekuatan tim?",
    ],
    practiceTask:
      "Buatlah infografik ringkas berjudul \"3 Lingkaran Ukhuwah & Teladan Piagam Madinah\" berisi pengertian ukhuwah Islamiyah, wathaniyah, dan insaniyah beserta masing-masing 2 contoh penerapan nyata di SMAN 2 Buay Bahuga.",
  },

  // =========================================================================
  // BAB 2 — Konstitusi, Hak, dan Kewajiban Warga Negara
  // =========================================================================
  {
    id: 'ba-pkn-x-genap-bab2',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · PKn Kelas X (Genap)',
    title: 'Konstitusi, Hak, dan Kewajiban Warga Negara',
    bookField: 'Bab 2',
    bookGrade: 'X',
    bookTheme: "Bab 2 · Keadilan, Amanah & Keseimbangan Hak-Kewajiban",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Genap — Kedudukan konstitusi dan negara hukum, kesetaraan di hadapan hukum, keseimbangan hak dan kewajiban melalui nilai al-'adalah, amanah, dan musyawarah (syura).",
    coverKey: 'pkn_x_genap_bab2',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas X',
    learningObjectives: [
      "Menjelaskan fungsi konstitusi dalam negara hukum Indonesia untuk membatasi kekuasaan dan menjamin hak warga.",
      "Menganalisis keseimbangan hak dan kewajiban warga negara sebagai wujud keadilan sosial.",
      "Menghubungkan kewajiban warga negara (taat hukum, membayar pajak, menjaga ketertiban) dengan nilai amanah dalam Islam.",
      "Menerapkan musyawarah (syura) dalam memperjuangkan hak dan memenuhi tanggung jawab bersama.",
    ],
    summary:
      "Setiap orang tentu ingin haknya dihormati—mendapat pendidikan layak, merasa aman, dan didengarkan pendapatnya. Namun, hak akan berjalan adil hanya apabila setiap warga negara mendahulukan kewajibannya dengan penuh amanah! Bab ini mengulas keseimbangan hak dan kewajiban dalam UUD 1945 yang berpadu indah dengan nilai al-'adalah, amanah, dan syura.",
    sections: [
      {
        heading: "1. Kedudukan Konstitusi & Negara Hukum Indonesia",
        body:
          "Indonesia adalah negara hukum yang berlandaskan Pancasila dan UUD NRI Tahun 1945. Konstitusi berfungsi membatasi kekuasaan pemerintah agar tetap berpihak pada rakyat sekaligus menjamin hak-hak dasar setiap warga negara—mulai dari hak hidup aman, kebebasan beragama, akses pendidikan, hingga persamaan kedudukan di hadapan hukum.\n\nNegara hukum memastikan bahwa bukan kekuasaan atau kekayaan yang menentukan kebenaran, melainkan aturan adil yang berlaku untuk semua.",
        highlights: [
          "Indonesia: Negara Hukum Berlandaskan Pancasila & UUD 1945",
          "Konstitusi Membatasi Kekuasaan & Menjamin Hak Dasar",
          "Semua Warga Setara di Hadapan Hukum",
        ],
        imageCaption: "Budaya musyawarah di lingkungan warga mencerminkan harmoni hukum, hak, dan kewajiban",
      },
      {
        heading: "2. Keseimbangan Hak & Kewajiban dalam Perspektif Islam",
        body:
          "Islam dan konsep kewarganegaraan modern sama-sama mengajarkan keseimbangan antara hak dan kewajiban:\n• Keadilan (Al-'Adalah): Pemimpin dan warga negara wajib menegakkan keadilan tanpa memandang status sosial, jabatan, atau golongan.\n• Amanah & Tanggung Jawab: Menunaikan kewajiban sebagai warga negara—menaati hukum, membayar pajak tepat waktu untuk pembangunan umum, dan menjaga ketertiban—adalah bagian dari amanah. Hak warga akan terpenuhi dengan baik ketika setiap individu menjalankan kewajibannya secara bertanggung jawab.\n• Musyawarah (Syura): Pengambilan keputusan publik dalam demokrasi Pancasila selaras dengan syura, mengutamakan mufakat demi kemaslahatan bersama.",
        highlights: [
          "Al-'Adalah: Keadilan Tanpa Pandang Status Sosial",
          "Amanah: Dahulukan Kewajiban Sebelum Menuntut Hak",
          "Syura: Mufakat untuk Kemaslahatan Bersama",
        ],
        imageCaption: "Kewajiban yang dijalankan dengan amanah membuka pintu terpenuhinya hak seluruh warga",
      },
      {
        heading: "3. Hak & Kewajiban Pelajar di Lingkungan Sekolah",
        body:
          "Di sekolah, keseimbangan ini sangat mudah dipraktikkan:\n• Hak Pelajar: Memperoleh pengajaran bermutu, menggunakan fasilitas belajar, merasa aman dari perundungan, serta menyampaikan pendapat secara santun.\n• Kewajiban Pelajar: Hadir tepat waktu, menghormati guru dan sesama, menjaga kebersihan serta sarana sekolah, jujur saat asesmen, dan menaati tata tertib bersama.",
        highlights: [
          "Hak: Belajar Nyaman, Aman & Didengarkan",
          "Kewajiban: Disiplin, Jujur & Jaga Fasilitas Sekolah",
          "Seimbang Menuju Suasana Belajar Unggul",
        ],
        imageCaption: "Sekolah menjadi aman dan menyenangkan saat guru dan siswa saling menunaikan amanah",
      },
    ],
    artCards: [
      {
        badge: "Negara Hukum",
        title: "UUD NRI 1945",
        detail: "Membatasi kekuasaan pemerintah sekaligus menjamin kesetaraan hak setiap warga.",
      },
      {
        badge: "Nilai Islam",
        title: "Al-'Adalah & Amanah",
        detail: "Hak berjalan adil ketika kewajiban hukum, pajak, dan ketertiban dijalankan bertanggung jawab.",
      },
      {
        badge: "Praktik",
        title: "Prinsip Syura",
        detail: "Mengutamakan musyawarah mufakat dalam setiap pengambilan keputusan bersama.",
      },
    ],
    keyConcepts: [
      { term: "Hak Warga Negara", definition: "Segala sesuatu yang layak diterima dan dilindungi oleh negara sesuai konstitusi." },
      { term: "Kewajiban Warga Negara", definition: "Tanggung jawab hukum dan moral yang harus dilaksanakan warga demi kepentingan bersama." },
      { term: "Al-'Adalah", definition: "Prinsip keadilan menyeluruh tanpa memandang status sosial, kekayaan, atau golongan." },
      { term: "Amanah", definition: "Sikap jujur dan bertanggung jawab dalam menunaikan tugas serta kewajiban." },
      { term: "Syura", definition: "Musyawarah terbuka untuk merumuskan mufakat demi kemaslahatan bersama." },
      { term: "Pajak", definition: "Kontribusi wajib warga negara yang digunakan untuk membiayai fasilitas dan kesejahteraan umum." },
    ],
    workedExample:
      "Studi Kasus — Fasilitas Perpustakaan Sekolah:\n• Setiap siswa berhak meminjam buku dan membaca di ruang yang nyaman.\n• Namun hak itu hanya bisa dirasakan bersama apabila semua siswa menunaikan kewajibannya: merawat buku, menjaga ketenangan, dan mengembalikan tepat waktu.",
    reflectionQuestions: [
      "Apa yang terjadi pada kehidupan masyarakat jika semua orang hanya menuntut hak namun mengabaikan kewajiban?",
      "Mengapa membayar pajak dengan jujur dapat dimaknai sebagai bagian dari amanah warga negara?",
      "Satu kewajiban siswa apa yang paling sering dilupakan dan perlu diperbaiki bersama di kelasmu?",
    ],
    practiceTask:
      "Susunlah \"Piagam Hak dan Kewajiban Kelas\" bersama 2–3 teman kelompokmu berisi 5 hak siswa dan 5 kewajiban siswa yang saling berpasangan secara adil, disertai 1 kesepakatan musyawarah (syura) untuk menjaganya.",
  },

  // =========================================================================
  // BAB 3 — Wawasan Nusantara dan Ketahanan Bangsa di Era Digital
  // =========================================================================
  {
    id: 'ba-pkn-x-genap-bab3',
    subjectName: 'Pendidikan Pancasila/PKn',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · PKn Kelas X (Genap)',
    title: 'Wawasan Nusantara dan Ketahanan Bangsa di Era Digital',
    bookField: 'Bab 3',
    bookGrade: 'X',
    bookTheme: "Bab 3 · Wawasan Nusantara, Tabayyun & Bela Negara",
    bookSubtitle:
      "Buku Bacaan Siswa Kelas X Semester Genap — Menjaga keutuhan NKRI dari ancaman militer dan nonmiliter, tantangan sosial budaya dan digital, serta bela negara pelajar melalui tabayyun, pelestarian lingkungan, dan prestasi.",
    coverKey: 'pkn_x_genap_bab3',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar PKn Bernuansa Islam Kelas X',
    learningObjectives: [
      "Menjelaskan konsep Wawasan Nusantara sebagai satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan.",
      "Mengidentifikasi ancaman nonmiliter terhadap ketahanan bangsa di bidang sosial budaya serta teknologi informasi.",
      "Menerapkan sikap tabayyun di era digital untuk menangkal hoaks, ujaran kebencian, cyberbullying, dan polarisasi.",
      "Merancang aksi bela negara pelajar melalui pelestarian lingkungan (khalifah di bumi) serta prestasi kompetensi.",
    ],
    summary:
      "Dulu penjajahan hadir lewat senjata; kini ancaman persatuan kerap menyusup lewat layar ponsel! Hoaks, ujaran kebencian, perundungan siber, hingga memudarnya gotong royong menguji ketahanan bangsa. Melalui Wawasan Nusantara dan nilai Islam tentang tabayyun, khalifah di bumi, serta etos belajar unggul, pelajar siap menjadi benteng masa depan Indonesia di era digital.",
    sections: [
      {
        heading: "1. Wawasan Nusantara & Ancaman Nonmiliter",
        body:
          "Wawasan Nusantara mengajarkan cara pandang bangsa Indonesia terhadap diri dan lingkungannya sebagai satu kesatuan wilayah politik, ekonomi, sosial budaya, serta pertahanan keamanan. Seluruh pulau, laut, dan ruang udara Indonesia adalah satu rumah utuh.\n\nDi era modern, tantangan keutuhan bangsa tidak hanya berupa ancaman fisik/militer, melainkan juga ancaman nonmiliter:\n• Bidang Sosial Budaya: Masuknya gaya hidup asing yang tidak selaras dengan kepribadian bangsa, sikap individualisme, konsumerisme, dan memudarnya semangat gotong royong.\n• Bidang Teknologi & Informasi: Penyebaran berita bohong (hoaks), ujaran kebencian, perundungan siber (cyberbullying), penipuan daring, dan polarisasi di media sosial.",
        highlights: [
          "Satu Kesatuan Politik, Ekonomi, Sosbud & Hankam",
          "Ancaman Sosbud: Individualisme & Pudarnya Gotong Royong",
          "Ancaman Digital: Hoaks, Ujaran Kebencian & Cyberbullying",
        ],
        imageCaption: "Literasi digital cerdas membentuk perisai perlindungan bagi keutuhan Nusantara",
      },
      {
        heading: "2. Bela Negara Pelajar sebagai Wujud Hubbul Wathan",
        body:
          "Dalam pandangan Islam, warga negara yang baik senantiasa menjaga harmoni hubungan dengan Tuhan, sesama manusia, dan alam lingkungannya. Bagi pelajar, bela negara tidak selalu mengangkat senjata, melainkan diwujudkan lewat tiga aksi nyata:\n• Tabayyun di Era Digital: Memeriksa kebenaran setiap informasi sebelum menyebarkannya agar tidak memicu perpecahan umat dan bangsa.\n• Pelestarian Lingkungan: Menjaga kebersihan, mengurangi sampah plastik, dan merawat alam Indonesia sebagai amanah manusia selaku khalifah di bumi.\n• Kompetensi & Prestasi: Belajar sungguh-sungguh, jujur, dan kreatif agar kelak mampu memajukan kemandirian ekonomi dan teknologi bangsa.",
        highlights: [
          "Tabayyun Digital: Saring Sebelum Sharing",
          "Khalifah di Bumi: Jaga Kebersihan & Alam Indonesia",
          "Belajar Unggul untuk Kemandirian Ekonomi Bangsa",
        ],
        imageCaption: "Memeriksa fakta dan menjaga lingkungan adalah bela negara nyata generasi muda",
      },
      {
        heading: "3. Protokol Cerdas Warga Digital Bermartabat",
        body:
          "Gunakan empat langkah sederhana setiap kali berselancar di dunia maya:\n• Cek Sumber & Tanggal: Pastikan informasi berasal dari media atau lembaga tepercaya.\n• Tahan Emosi: Jangan langsung berkomentar kasar saat membaca konten yang memancing amarah.\n• Lindungi Sesama: Laporkan akun perundungan siber dan beri dukungan kepada korban.\n• Sebarkan Konten Positif: Bagikan ilmu, karya budaya daerah, dan kisah inspiratif Nusantara.",
        highlights: [
          "Verifikasi Fakta & Lembaga Resmi",
          "Jaga Etika Komentar Tanpa Ujaran Kebencian",
          "Produksi Konten Positif tentang Indonesia",
        ],
        imageCaption: "Satu unggahan positif dan akurat dapat menyebarkan keteduhan bagi banyak orang",
      },
    ],
    artCards: [
      {
        badge: "Konsep",
        title: "Wawasan Nusantara",
        detail: "Cara pandang utuh Indonesia sebagai satu kesatuan politik, ekonomi, sosbud, dan hankam.",
      },
      {
        badge: "Tantangan",
        title: "Ancaman Nonmiliter",
        detail: "Hoaks, cyberbullying, polarisasi digital, individualisme, dan pudarnya gotong royong.",
      },
      {
        badge: "Bela Negara",
        title: "Tabayyun & Prestasi",
        detail: "Cek fakta sebelum berbagi, rawat lingkungan sebagai khalifah, dan raih kompetensi unggul.",
      },
    ],
    keyConcepts: [
      { term: "Wawasan Nusantara", definition: "Cara pandang bangsa Indonesia tentang kesatuan wilayah politik, ekonomi, sosial budaya, dan pertahanan keamanan." },
      { term: "Ancaman Nonmiliter", definition: "Gangguan terhadap keutuhan bangsa tanpa senjata fisik, seperti hoaks, perusakan budaya, atau kejahatan siber." },
      { term: "Tabayyun", definition: "Sikap memeriksa dan memverifikasi kebenaran berita secara teliti sebelum mempercayai atau menyebarkannya." },
      { term: "Cyberbullying", definition: "Tindakan perundungan, ejekan, atau intimidasi terhadap seseorang melalui media digital." },
      { term: "Khalifah di Bumi", definition: "Peran mulia manusia sebagai pengelola dan penjaga kelestarian alam semesta ciptaan Allah Swt." },
      { term: "Bela Negara", definition: "Sikap dan aksi nyata warga negara menjaga keutuhan, keamanan, dan kemajuan bangsa sesuai perannya." },
    ],
    workedExample:
      "Tindakan Tabayyun Saat Melihat Pesan Viral di Grup:\n• Tahan diri untuk tidak langsung menekan tombol 'teruskan'.\n• Cari konfirmasi pada kanal resmi pemerintah/media kredibel.\n• Jika terbukti hoaks, ingatkan pengirim dengan bahasa sopan dan sertakan tautan fakta yang benar.",
    reflectionQuestions: [
      "Mengapa berita bohong (hoaks) dapat menjadi ancaman serius bagi keutuhan NKRI?",
      "Bagaimana hubungan antara menjaga kebersihan sekolah dan sungai dengan tugas manusia sebagai khalifah di bumi?",
      "Kompetensi atau keterampilan apa yang ingin kamu kuasai agar kelak bermanfaat bagi kemandirian Indonesia?",
    ],
    practiceTask:
      "Buatlah panduan saku digital bertema \"5 Aturan Tabayyun Pelajar Indonesia\" untuk dipasang di mading atau dibagikan di grup kelas, lengkap dengan contoh 1 aksi pelestarian lingkungan yang bisa dilakukan minggu ini!",
  },
];
