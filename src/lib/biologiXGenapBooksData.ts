import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Biologi Kelas X Semester Genap
 * Mata Pelajaran: Biologi
 * Kelas X · Fase E · Semester Genap · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 * Tema Semester: Dunia Makhluk Hidup Kompleks, Ekosistem, dan Lingkungan
 *
 * Setiap buku mengulas 1 topik/BAB utama:
 * - Bab 6: Kingdom Protista dan Fungi (Jamur)
 * - Bab 7: Dunia Tumbuhan (Plantae) dan Dunia Hewan (Animalia)
 * - Bab 8: Ekosistem dan Interaksi Komponennya
 * - Bab 9: Perubahan Lingkungan dan Pemanasan Global
 */
export const BIOLOGI_KELAS_X_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 6 — Kingdom Protista dan Fungi (Jamur)
  // =========================================================================
  {
    id: 'ba-biologi-x-genap-bab6',
    subjectName: 'Biologi',
    chapterNumber: 6,
    chapterLabel: 'Bab 6 · Biologi Kelas X (Genap)',
    title: 'Kingdom Protista dan Fungi (Jamur)',
    bookField: 'Bab 6',
    bookGrade: 'X',
    bookTheme: 'Bab 6 · Protozoa, Alga, Hifa, Dekomposer & Antibiotik',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mengenal organisme eukariotik sederhana (Protista mirip hewan, tumbuhan, jamur) serta dunia Fungi yang heterotrof, tersusun atas hifa, berperan sebagai dekomposer, pangan, dan obat.',
    coverKey: 'biologi_x_genap_bab6',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 40,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas X',
    learningObjectives: [
      'Membedakan tiga kelompok Protista: mirip hewan (Protozoa), mirip tumbuhan (Alga), dan mirip jamur.',
      'Menjelaskan ciri utama Fungi (eukariotik, heterotrof, dinding kitin, tidak berklorofil, tersusun atas hifa/miselium).',
      'Menganalisis peran menguntungkan Fungi dan Alga sebagai dekomposer, bahan pangan, dan penghasil obat (penisilin).',
      'Mengidentifikasi contoh Protista dan Fungi yang merugikan serta cara mencegahnya.',
    ],
    summary:
      'Setetes air kolam jernih ternyata penuh dengan "kota mikro" berisi amoeba dan alga hijau yang berpendar indah, sementara di batang kayu lembap jamur mengurai sisa alam menjadi tanah subur! Bab ini mempertemukan kita dengan dua kingdom eukariotik yang luar biasa unik.',
    sections: [
      {
        heading: '1. Protista: Eukariotik Sederhana Tiga Wajah',
        body:
          'Berbeda dengan Monera, sel Protista sudah EUKARIOTIK (memiliki membran inti sel dan organel). Protista dikelompokkan berdasarkan kemiripan cara hidupnya:\n\n• Mirip Hewan (Protozoa): heterotrof & aktif bergerak (Amoeba dengan kaki semu, Paramecium dengan silia, Euglena/Trypanosoma dengan flagela, Plasmodium penyebab malaria).\n• Mirip Tumbuhan (Alga/Ganggang): berklorofil & berfotosintesis (Chlorella, Spirogyra, rumput laut Eucheuma penghasil agar-agar).\n• Mirip Jamur: jamur lendir & jamur air (misal Phytophthora infestans penyebab busuk kentang).',
        highlights: [
          'Eukariotik (Sudah Bermembran Inti)',
          'Protozoa (Hewan) · Alga (Tumbuhan)',
          'Alga = Produsen Oksigen Utama Perairan',
        ],
        imageCaption: 'Alga hijau spiral dan protozoa berenang bebas menghuni perairan jernih sebagai bagian penting rantai makanan',
      },
      {
        heading: '2. Ciri & Struktur Tubuh Fungi (Jamur)',
        body:
          'Fungi (jamur) BUKAN tumbuhan karena tidak memiliki klorofil dan tidak bisa membuat makanannya sendiri. Ciri utamanya:\n• Eukariotik heterotrof (menyerap nutrisi dari luar secara saprofit, parasit, atau mutualisme).\n• Dinding sel tersusun atas zat KITIN (bukan selulosa seperti tumbuhan).\n• Tubuh jamur multiseluler tersusun atas benang-benang halus bernama HIFA; jalinan hifa membentuk MISELIUM.\n• Bereproduksi menggunakan spora (aseksual maupun seksual).',
        highlights: [
          'Tidak Berklorofil & Bersifat Heterotrof',
          'Dinding Sel Kitin · Tersusun atas Hifa/Miselium',
          'Berkembang Biak dengan Spora',
        ],
        imageCaption: 'Benang-benang hifa dan miselium jamur menjalar di kayu lembap untuk menyerap sari organik',
      },
      {
        heading: '3. Peran Besar Fungi: Pangan, Obat & Dekomposer',
        body:
          'Di alam, jamur bersama bakteri bertindak sebagai DEKOMPOSER utama yang mencegah Bumi tertimbun sampah daun dan kayu mati.\n\nManfaat bagi manusia:\n• Bahan pangan bergizi: jamur tiram (Pleurotus), jamur merang (Volvariella), jamur kancing.\n• Fermentasi pangan: Rhizopus oryzae (tempe), Saccharomyces cerevisiae (ragi roti & tapai), Aspergillus wentii (kecap).\n• Dunia medis: Penicillium notatum menghasilkan antibiotik PENISILIN yang menyelamatkan jutaan nyawa!',
        highlights: [
          'Dekomposer Penjaga Daur Materi Hutan',
          'Pangan: Tempe, Roti, Jamur Tiram & Kecap',
          'Obat: Penicillium Penghasil Penisilin',
        ],
        imageCaption: 'Tubuh buah jamur yang berwarna hangat muncul dari jalinan miselium pengurai di atas kayu lapuk',
      },
      {
        heading: '4. Simbiosis Unik & Contoh Merugikan',
        body:
          'Jamur juga mampu bersimbiosis mutualisme hebat:\n• Lichen (lumut kerak): simbiosis jamur + alga hijau (bioindikator udara bersih!).\n• Mikoriza: simbiosis jamur + akar pohon yang memperluas penyerapan air dan mineral.\n\nContoh yang perlu diwaspadai: jamur penyebab panu/kadas/kurap di kulit lembap, Aspergillus flavus (racun aflatoksin pada kacang berjamur), serta Plasmodium (protozoa penyebab malaria lewat gigitan nyamuk Anopheles).',
        highlights: [
          'Lichen = Indikator Udara Bersih',
          'Mikoriza Bantu Penyerapan Akar Pohon',
          'Jaga Kebersihan Kulit & Hindari Pangan Berjamur',
        ],
        imageCaption: 'Keseimbangan ekosistem sangat terbantu oleh simbiosis jamur dengan alga dan akar tumbuhan',
      },
    ],
    artCards: [
      {
        badge: 'Protista',
        title: '3 Kelompok Utama',
        detail: 'Protozoa (mirip hewan), Alga penghasil oksigen (mirip tumbuhan), dan jamur lendir/air.',
      },
      {
        badge: 'Fungi',
        title: 'Heterotrof & Hifa',
        detail: 'Eukariotik tanpa klorofil berdinding kitin dengan tubuh berupa anyaman benang hifa (miselium).',
      },
      {
        badge: 'Manfaat',
        title: 'Tempe hingga Penisilin',
        detail: 'Dekomposer hutan, bahan pangan lezat, fermentasi tradisional, dan sumber antibiotik bersejarah.',
      },
    ],
    keyConcepts: [
      { term: 'Eukariotik', definition: 'Sel yang sudah memiliki membran inti sel dan organel bermembran lengkap.' },
      { term: 'Protozoa', definition: 'Protista mirip hewan bersel satu yang heterotrof dan mampu bergerak bebas.' },
      { term: 'Alga (Ganggang)', definition: 'Protista mirip tumbuhan berklorofil yang menjadi produsen utama di perairan.' },
      { term: 'Hifa & Miselium', definition: 'Benang penyusun tubuh jamur (hifa) yang saling menjalin membentuk jaringan miselium.' },
      { term: 'Kitin', definition: 'Zat polisakarida kuat penyusun dinding sel jamur (juga ditemukan pada rangka serangga).' },
      { term: 'Penisilin', definition: 'Antibiotik pertama di dunia yang ditemukan Alexander Fleming dari jamur Penicillium.' },
    ],
    workedExample:
      'Mengapa Tempe Lebih Mudah Dicerna daripada Kedelai Rebus Biasa?\nJamur tempe (Rhizopus oryzae) menumbuhkan jalinan hifa putih yang mengikat biji kedelai sekaligus menghasilkan enzim protease, amilase, dan lipase. Enzim-enzim ini menguraikan protein kompleks kedelai menjadi asam amino sederhana yang lebih lembut, harum, dan mudah diserap tubuh!',
    reflectionQuestions: [
      'Mengapa jamur tidak dimasukkan ke dalam Dunia Tumbuhan (Plantae) meski sama-sama tumbuh menempel di tanah/kayu?',
      'Bagaimana cara membedakan penyakit malaria (Protista) dengan demam berdarah (Virus)?',
      'Mengapa hutan yang subur selalu memiliki banyak jamur tumbuh di lantai hutannya?',
    ],
    practiceTask:
      'Amati sepotong tempe segar dengan kaca pembesar atau kamera ponsel mode makro. Gambarkan struktur serabut putih (hifa/miselium) yang mengikat biji kedelai, lalu jelaskan perbedaan cara jamur mendapatkan makanan dibanding tanaman hijau di halaman rumah.',
  },

  // =========================================================================
  // BAB 7 — Dunia Tumbuhan (Plantae) dan Dunia Hewan (Animalia)
  // =========================================================================
  {
    id: 'ba-biologi-x-genap-bab7',
    subjectName: 'Biologi',
    chapterNumber: 7,
    chapterLabel: 'Bab 7 · Biologi Kelas X (Genap)',
    title: 'Dunia Tumbuhan (Plantae) dan Dunia Hewan (Animalia)',
    bookField: 'Bab 7',
    bookGrade: 'X',
    bookTheme: 'Bab 7 · Lumut-Paku-Berbiji & Invertebrata-Vertebrata',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mengenal tumbuhan eukariotik multiseluler autotrof (Bryophyta, Pteridophyta, Spermatophyta) serta hewan heterotrof (Invertebrata dan Vertebrata).',
    coverKey: 'biologi_x_genap_bab7',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas X',
    learningObjectives: [
      'Membedakan tiga kelompok besar Plantae: lumut (Bryophyta), paku (Pteridophyta), dan tumbuhan berbiji (Spermatophyta).',
      'Membandingkan tumbuhan berbiji terbuka (Gymnospermae) dengan berbiji tertutup (Angiospermae: monokotil & dikotil).',
      'Mengklasifikasikan kelompok hewan tidak bertulang belakang (Invertebrata) utama.',
      'Membedakan lima kelas hewan bertulang belakang (Vertebrata): Pisces, Amphibia, Reptilia, Aves, dan Mamalia.',
    ],
    summary:
      'Dunia hijau tumbuhan memberi kita oksigen dan pangan, sedangkan ragam satwa darat, laut, dan udara menghidupkan ekosistem planet ini! Mari menjelajahi keanekaragaman Plantae dari lumut mungil hingga pohon beringin, serta Animalia dari kupu-kupu hingga elang perkasa.',
    sections: [
      {
        heading: '1. Plantae: Lumut & Paku-Pakuan',
        body:
          'Kingdom Plantae terdiri atas organisme eukariotik, multiseluler, berdinding selulosa, dan AUTOTROF (berfotosintesis dengan klorofil). Dua kelompok awal yang berkembang biak dengan SPORA:\n\n• Lumut (Bryophyta): belum punya akar, batang, dan daun sejati (talus/rizoid) serta belum punya pembuluh angkut (xilem & floem). Hidup di tempat lembap & teduh.\n• Paku-Pakuan (Pteridophyta): sudah punya akar, batang, daun sejati, serta pembuluh angkut! Ciri khasnya daun muda menggulung dan memiliki sorus spora di bawah daun.',
        highlights: [
          'Autotrof Berfotosintesis & Dinding Selulosa',
          'Lumut (Bryophyta): Belum Berpembuluh',
          'Paku (Pteridophyta): Berpembuluh & Berspora',
        ],
        imageCaption: 'Lumut hijau di bebatuan lembap dan daun paku berjajar menghiasi lantai hutan tropis',
      },
      {
        heading: '2. Plantae: Tumbuhan Berbiji (Spermatophyta)',
        body:
          'Tumbuhan paling beragam dan dominan di darat ini berkembang biak dengan BIJI:\n\n• Gymnospermae (Berbiji Terbuka): biji tak dilindungi daun buah (berupa strobilus/runjung), contoh: pinus, pakis haji, melinjo.\n• Angiospermae (Berbiji Tertutup): memiliki BUNGA sejati dan buah pelindung biji. Terbagi menjadi:\n  - Monokotil (1 keping biji, akar serabut, tulang daun sejajar): padi, jagung, kelapa, pisang.\n  - Dikotil (2 keping biji, akar tunggang, tulang daun menyirip/menjari): mangga, singkong, kacang tanah, beringin.',
        highlights: [
          'Gymnospermae: Biji Terbuka (Pinus, Melinjo)',
          'Angiospermae: Berbunga & Biji Tertutup',
          'Monokotil (1 Keping) vs Dikotil (2 Keping)',
        ],
        imageCaption: 'Tumbuhan berbunga menopang pangan dunia sekaligus menyediakan nektar bagi penyerbuk',
      },
      {
        heading: '3. Animalia: Kelompok Invertebrata',
        body:
          'Kingdom Animalia bersifat eukariotik, multiseluler, tidak berdinding sel, umumnya aktif bergerak, dan HETEROTROF. Lebih dari 95% spesies hewan adalah Invertebrata (tidak bertulang belakang), di antaranya:\n\n• Porifera (hewan berpori/spons laut) · Coelenterata (ubur-ubur & anemon).\n• Cacing: Platyhelminthes (pipih), Nemathelminthes (gilig), Annelida (bersegmen, cacing tanah).\n• Mollusca (bertubuh lunak: siput, cumi, kerang).\n• Echinodermata (berkulit duri: bintang laut, bulu babi).\n• Arthropoda (berbuku-buku & rangka luar: serangga/kupu-kupu/kumbang, laba-laba, udang, kepiting).',
        highlights: [
          'Heterotrof Tanpa Dinding Sel',
          'Invertebrata = Tanpa Tulang Belakang (>95%)',
          'Arthropoda = Filum Terbesar di Bumi',
        ],
        imageCaption: 'Kupu-kupu, kumbang berwarna, dan terumbu karang menampilkan kecanggihan dunia invertebrata',
      },
      {
        heading: '4. Animalia: Lima Kelas Vertebrata',
        body:
          'Vertebrata memiliki tulang belakang sejati (subfilum dari Chordata) yang terbagi menjadi 5 kelas:\n\n1) Pisces (Ikan): bernapas insang, sisik, bersirip, berdarah dingin (poikiloterm).\n2) Amphibia (Katak/Salamander): hidup di air & darat, kulit lembap, metamorfosis.\n3) Reptilia (Ular/Kadal/Buaya/Penyu): sisik kering zat tanduk, bernapas paru-paru.\n4) Aves (Burung/Elang): tubuh berbulu, sayap, berdarah panas (homoioterm), bertelur.\n5) Mamalia (Kucing/Sapi/Gajah/Paus/Manusia): berambut, memiliki kelenjar susu, berdarah panas.',
        highlights: [
          'Poikiloterm: Pisces, Amphibia & Reptilia',
          'Homoioterm: Aves & Mamalia',
          'Mamalia: Berambut & Menyusui Anaknya',
        ],
        imageCaption: 'Ikan karang, burung elang, dan satwa darat menunjukkan adaptasi hebat tulang belakang di air, udara, dan darat',
      },
    ],
    artCards: [
      {
        badge: 'Plantae',
        title: 'Lumut, Paku, Berbiji',
        detail: 'Evolusi dari tak berpembuluh berspora (lumut) menuju tumbuhan berbunga penghasil buah.',
      },
      {
        badge: 'Invertebrata',
        title: 'Tanpa Tulang Belakang',
        detail: 'Dari spons, ubur-ubur, cacing, siput, bintang laut, hingga serangga (Arthropoda).',
      },
      {
        badge: 'Vertebrata',
        title: '5 Kelas Bertulang Belakang',
        detail: 'Pisces, Amphibia, Reptilia (berdarah dingin), serta Aves dan Mamalia (berdarah panas).',
      },
    ],
    keyConcepts: [
      { term: 'Autotrof', definition: 'Kemampuan organisme membuat makanannya sendiri, misalnya melalui fotosintesis.' },
      { term: 'Xilem & Floem', definition: 'Jaringan pembuluh angkut air-mineral (xilem) dan hasil fotosintesis (floem).' },
      { term: 'Monokotil & Dikotil', definition: 'Pembagian tumbuhan berbunga berdasarkan jumlah keping biji (1 vs 2).' },
      { term: 'Invertebrata', definition: 'Hewan yang tidak memiliki susunan tulang belakang sejati.' },
      { term: 'Arthropoda', definition: 'Filum hewan terbesar dengan kaki beruas-ruas dan rangka luar (eksoskeleton).' },
      { term: 'Homoioterm', definition: 'Hewan berdarah panas yang suhu tubuhnya relatif stabil (Aves dan Mamalia).' },
    ],
    workedExample:
      'Cara Cepat Membedakan Jagung (Monokotil) dan Mangga (Dikotil):\n• Jagung: akar serabut, batang tak bercabang, tulang daun sejajar, keping biji 1 → MONOKOTIL.\n• Mangga: akar tunggang, batang berkambium & bercabang, tulang daun menyirip, keping biji 2 → DIKOTIL.',
    reflectionQuestions: [
      'Mengapa tumbuhan paku dan lumut lebih banyak ditemukan di tempat teduh dan lembap dibanding padang pasir?',
      'Mengapa paus dan lumba-lumba dikelompokkan sebagai Mamalia, bukan Pisces (ikan)?',
      'Apa peran penting serangga (seperti lebah dan kumbang) bagi kelangsungan hidup tumbuhan berbunga?',
    ],
    practiceTask:
      'Kelilingi halaman sekolah atau rumahmu, lalu catat minimal 1 lumut atau paku, 2 tumbuhan monokotil, 2 dikotil, 3 hewan invertebrata, dan 2 hewan vertebrata. Tulis ciri paling mudah dikenali dari masing-masing temuanmu.',
  },

  // =========================================================================
  // BAB 8 — Ekosistem dan Interaksi Komponennya
  // =========================================================================
  {
    id: 'ba-biologi-x-genap-bab8',
    subjectName: 'Biologi',
    chapterNumber: 8,
    chapterLabel: 'Bab 8 · Biologi Kelas X (Genap)',
    title: 'Ekosistem dan Interaksi Komponennya',
    bookField: 'Bab 8',
    bookGrade: 'X',
    bookTheme: 'Bab 8 · Biotik-Abiotik, Rantai Makanan & Daur Biogeokimia',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Interaksi komponen biotik dan abiotik, aliran energi melalui rantai & jaring-jaring makanan, piramida ekologi, serta daur karbon, nitrogen, dan air.',
    coverKey: 'biologi_x_genap_bab8',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas X',
    learningObjectives: [
      'Membedakan peran komponen biotik (produsen, konsumen, dekomposer) dan abiotik dalam ekosistem.',
      'Menganalisis aliran energi pada rantai makanan, jaring-jaring makanan, dan piramida ekologi.',
      'Mengidentifikasi bentuk interaksi antarorganisme (simbiosis, kompetisi, predasi, netralisme).',
      'Menjelaskan daur biogeokimia utama: siklus air, karbon, dan nitrogen dalam menjaga keseimbangan alam.',
    ],
    summary:
      'Tidak ada satu pun makhluk hidup di Bumi yang mampu bertahan seorang diri! Pohon, rusa, ikan sungai, bakteri tanah, sinar matahari, dan air bekerja bersama membentuk simfoni raksasa bernama ekosistem. Jika satu simpul rusak, seluruh jaringan ikut terguncang.',
    sections: [
      {
        heading: '1. Komponen Biotik & Abiotik',
        body:
          'Ekosistem tersusun atas dua komponen yang saling memengaruhi:\n\n• Biotik (makhluk hidup):\n  - Produsen (tumbuhan hijau, alga): membuat makanan sendiri via fotosintesis.\n  - Konsumen (hewan/manusia): herbivora, karnivora, omnivora.\n  - Dekomposer (bakteri & jamur): mengurai sisa organik menjadi hara tanah.\n• Abiotik (tak hidup): cahaya matahari, air, tanah, suhu, udara (O₂/CO₂), kelembapan, dan pH.',
        highlights: [
          'Biotik: Produsen → Konsumen → Dekomposer',
          'Abiotik: Cahaya, Air, Tanah, Suhu & Udara',
          'Saling Bergantung Tanpa Henti',
        ],
        imageCaption: 'Ekosistem sungai memadukan pohon, rusa, ikan, tumbuhan air, bebatuan, dan cahaya matahari',
      },
      {
        heading: '2. Aliran Energi: Rantai & Jaring-Jaring Makanan',
        body:
          'Energi Matahari masuk ke ekosistem melalui produsen lalu mengalir satu arah:\n• Rantai Makanan: Padi → Belalang → Katak → Ular → Elang (lalu diurai dekomposer).\n• Jaring-Jaring Makanan: gabungan banyak rantai makanan yang saling terhubung—semakin kompleks jaringnya, semakin stabil ekosistem tersebut!\n• Hukum 10%: hanya sekitar 10% energi yang diteruskan ke tingkat trofik berikutnya; sisanya hilang sebagai kalor respirasi dan aktivitas gerak.',
        highlights: [
          'Aliran Energi Satu Arah (Matahari → Konsumen)',
          'Jaring Makanan Kompleks = Ekosistem Stabil',
          'Efisiensi Trofik ± 10% Tiap Tingkat',
        ],
        imageCaption: 'Interaksi makan-dimakan menjaga keseimbangan jumlah populasi di darat maupun perairan',
      },
      {
        heading: '3. Pola Interaksi Antarorganisme',
        body:
          'Di dalam komunitas berlangsung berbagai hubungan:\n• Mutualisme (+/+): saling menguntungkan (lebah & bunga; Rhizobium & akar kacang).\n• Komensalisme (+/0): satu untung, satu tak dirugikan (anggrek menempel di pohon besar).\n• Parasitisme (+/−): satu untung, satu dirugikan (benalu & inang; cacing pita).\n• Predasi: pemangsa & mangsa (elang & tikus).\n• Kompetisi: persaingan memperebutkan makanan, cahaya, atau wilayah.',
        highlights: [
          'Mutualisme (+/+) · Komensalisme (+/0)',
          'Parasitisme (+/−) · Predasi & Kompetisi',
          'Mengendalikan Populasi Secara Alami',
        ],
        imageCaption: 'Setiap hubungan antarspesies ikut menentukan daya dukung lingkungan',
      },
      {
        heading: '4. Daur Biogeokimia (Karbon, Nitrogen & Air)',
        body:
          'Berbeda dengan energi yang mengalir satu arah, materi berputar dalam siklus tertutup:\n\n• Daur Air: evaporasi → kondensasi (awan) → presipitasi (hujan) → infiltrasi & aliran sungai kembali ke laut.\n• Daur Karbon: CO₂ diserap tumbuhan (fotosintesis) → berpindah ke hewan → kembali ke udara via respirasi, dekomposisi, dan pembakaran.\n• Daur Nitrogen: fiksasi nitrogen (bakteri & petir) → amonifikasi → nitrifikasi → diserap tanaman → denitrifikasi kembali ke atmosfer.',
        highlights: [
          'Air: Evaporasi → Kondensasi → Hujan',
          'Karbon: Fotosintesis ↔ Respirasi',
          'Nitrogen: Fiksasi Bakteri → Hara Tanaman',
        ],
        imageCaption: 'Daur biogeokimia memastikan air, karbon, dan nitrogen selalu tersedia bagi generasi berikutnya',
      },
    ],
    artCards: [
      {
        badge: 'Struktur',
        title: 'Biotik & Abiotik',
        detail: 'Produsen, konsumen, dan dekomposer berinteraksi erat dengan cahaya, air, tanah, dan udara.',
      },
      {
        badge: 'Energi',
        title: 'Jaring Makanan',
        detail: 'Energi matahari mengalir satu arah melalui tingkat trofik mengikuti perkiraan Hukum 10%.',
      },
      {
        badge: 'Siklus',
        title: 'Biogeokimia',
        detail: 'Air, karbon, dan nitrogen berputar terus-menerus menjaga kesuburan dan keseimbangan planet.',
      },
    ],
    keyConcepts: [
      { term: 'Produsen', definition: 'Organisme autotrof (tumbuhan/alga) penyedia energi pertama dalam ekosistem.' },
      { term: 'Dekomposer', definition: 'Pengurai sisa makhluk hidup (bakteri dan jamur) menjadi zat hara anorganik.' },
      { term: 'Jaring-Jaring Makanan', definition: 'Sekumpulan rantai makanan yang saling tumpang tindih dalam suatu ekosistem.' },
      { term: 'Tingkat Trofik', definition: 'Posisi suatu organisme dalam alur perpindahan energi makanan.' },
      { term: 'Simbiosis', definition: 'Hubungan hidup berdampingan erat antara dua spesies berbeda (mutualisme, komensalisme, parasitisme).' },
      { term: 'Daur Biogeokimia', definition: 'Perputaran unsur kimia penting (C, N, H₂O) melewati komponen biotik dan abiotik.' },
    ],
    workedExample:
      'Analisis Gangguan Rantai Makanan Sawah:\nRantai: Padi → Tikus → Ular → Elang.\nJika populasi ular terus diburu hingga hampir punah, apa dampaknya?\n1) Populasi tikus MELEDAK karena kehilangan predator utamanya.\n2) Hasil panen padi turun drastis karena diserang hama tikus.\n3) Populasi elang ikut menurun karena berkurangnya mangsa ular.\nItulah alasan penting menjaga keseimbangan predator alami di ekosistem!',
    reflectionQuestions: [
      'Mengapa jumlah produsen di ekosistem alami selalu jauh lebih banyak dibanding jumlah predator puncak?',
      'Bagaimana peran dekomposer memastikan bumi tidak tertutup tumpukan daun kering dan bangkai?',
      'Mengapa penebangan hutan di hulu sungai dapat mengganggu daur air dan memicu banjir di hilir?',
    ],
    practiceTask:
      'Pilih satu ekosistem di sekitar sekolah (sawah, kebun, kolam ikan, atau tepi sungai). Daftar minimal 6 komponen biotik dan 4 abiotiknya, lalu gambar 1 jaring-jaring makanan sederhana yang menghubungkan seluruh organisme tersebut.',
  },

  // =========================================================================
  // BAB 9 — Perubahan Lingkungan dan Pemanasan Global
  // =========================================================================
  {
    id: 'ba-biologi-x-genap-bab9',
    subjectName: 'Biologi',
    chapterNumber: 9,
    chapterLabel: 'Bab 9 · Biologi Kelas X (Genap)',
    title: 'Perubahan Lingkungan dan Pemanasan Global',
    bookField: 'Bab 9',
    bookGrade: 'X',
    bookTheme: 'Bab 9 · Pencemaran, Gas Rumah Kaca, Mitigasi & Bioteknologi Hijau',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Dampak pencemaran udara, air, dan tanah, emisi gas rumah kaca pemicu pemanasan global, pengelolaan limbah, energi alternatif, serta bioteknologi ramah lingkungan.',
    coverKey: 'biologi_x_genap_bab9',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas X',
    learningObjectives: [
      'Mengidentifikasi penyebab dan dampak pencemaran udara, air, dan tanah terhadap makhluk hidup.',
      'Menjelaskan hubungan penumpukan gas rumah kaca dengan pemanasan global dan krisis keanekaragaman hayati.',
      'Menerapkan prinsip 3R (Reduce, Reuse, Recycle) dan pengelolaan limbah ramah lingkungan.',
      'Menjelaskan contoh energi alternatif dan bioteknologi ramah lingkungan (bioremediasi, bioplastik, kompos).',
    ],
    summary:
      'Lingkungan yang sehat adalah hak sekaligus tanggung jawab kita bersama! Melalui pemahaman biologi tentang pencemaran, pemanasan global, dan bioteknologi hijau, generasi muda dapat menjadi agen perubahan nyata demi Bumi yang tetap lestari.',
    sections: [
      {
        heading: '1. Pencemaran Udara, Air & Tanah',
        body:
          'Pencemaran (polusi) terjadi ketika zat pencemar (polutan) masuk melebihi batas daya lenting lingkungan:\n\n• Udara: asap kendaraan (CO, NOₓ), pabrik/PLTU (SO₂, PM2.5), serta CFC perusak ozon.\n• Air: limbah domestik deterjen, pestisida pertanian (memicu eutrofikasi / ledakan alga yang menghabiskan oksigen ikan), dan limbah logam berat industri.\n• Tanah: tumpukan sampah plastik sulit terurai, limbah B3, dan bahan kimia berlebih yang mematikan mikroba tanah.',
        highlights: [
          'Udara: CO, SO₂, PM2.5 & CFC',
          'Air: Eutrofikasi Deterjen & Limbah Pabrik',
          'Tanah: Plastik & Limbah B3 Berbahaya',
        ],
        imageCaption: 'Menyeimbangkan kembali ekosistem dari pencemaran menuju lingkungan hijau membutuhkan aksi kolektif',
      },
      {
        heading: '2. Gas Rumah Kaca & Pemanasan Global',
        body:
          'Aktivitas manusia (pembakaran fosil, pembukaan lahan, pembakaran sampah, peternakan intensif) meningkatkan konsentrasi gas rumah kaca (CO₂, CH₄, N₂O). Dampaknya bagi biologi planet:\n\n• Kenaikan suhu global mengganggu pola migrasi, musim berbunga, dan reproduksi satwa.\n• Pemutihan terumbu karang akibat menghangat & mengasamnya laut.\n• Penyebaran penyakit tular vektor (seperti nyamuk DBD) meluas ke wilayah baru.\n• Kenaikan permukaan laut mengancam hutan mangrove dan ekosistem pesisir.',
        highlights: [
          'CO₂, CH₄ & N₂O Pertebal Efek Rumah Kaca',
          'Pemutihan Karang & Perubahan Habitat',
          'Ancaman Nyata bagi Keanekaragaman Hayati',
        ],
        imageCaption: 'Daur karbon terganggu saat emisi berlebih tak seimbang dengan daya serap hutan dan lautan',
      },
      {
        heading: '3. Pengelolaan Limbah & Energi Alternatif',
        body:
          'Strategi mitigasi & adaptasi praktis di kehidupan sehari-hari:\n• Prinsip 3R (Reduce kurangi, Reuse pakai ulang, Recycle daur ulang) + pemilahan sampah organik & anorganik.\n• Pembuatan kompos & eco-enzyme dari sisa buah/sayur dapur.\n• Beralih ke energi alternatif bersih: panel surya, mikrohidro, angin, dan biogas limbah ternak.\n• Adaptasi: reboisasi, ruang terbuka hijau, biopori resapan air hujan, dan pelestarian mangrove.',
        highlights: [
          'Prinsip 3R + Pilah Sampah Sejak Rumah',
          'Energi Alternatif Tekan Emisi Karbon',
          'Biopori, Kompos & Penghijauan',
        ],
        imageCaption: 'Pengelolaan limbah cerdas mengubah masalah sampah menjadi sumber daya berguna',
      },
      {
        heading: '4. Bioteknologi Ramah Lingkungan',
        body:
          'Ilmu biologi modern melahirkan solusi hijau yang menakjubkan:\n\n• Bioremediasi: menggunakan bakteri atau jamur tertentu (misalnya Pseudomonas) untuk mengurai tumpahan minyak dan limbah beracun di tanah/air secara alami.\n• Fitoremediasi: memanfaatkan tumbuhan (seperti eceng gondok atau bunga matahari) untuk menyerap logam berat.\n• Bioplastik (plastik ramah lingkungan dari pati singkong/jagung) & Biofuel (biodiesel, bioetanol, biogas).',
        highlights: [
          'Bioremediasi: Mikroba Pembersih Polusi',
          'Fitoremediasi: Tumbuhan Penyerap Racun',
          'Bioplastik & Biogas Ramah Bumi',
        ],
        imageCaption: 'Bioteknologi hijau memanfaatkan kekuatan alami mikroba dan tanaman untuk memulihkan lingkungan',
      },
    ],
    artCards: [
      {
        badge: 'Polusi',
        title: 'Udara, Air & Tanah',
        detail: 'Memahami bahaya polutan, eutrofikasi perairan, sampah plastik, dan rusaknya mikroba tanah.',
      },
      {
        badge: 'Iklim',
        title: 'Dampak Ekologis',
        detail: 'Emisi rumah kaca memicu pemutihan karang, pergeseran habitat, dan cuaca ekstrem.',
      },
      {
        badge: 'Solusi',
        title: '3R & Bioteknologi Hijau',
        detail: 'Kompos, biogas, energi bersih, bioremediasi mikroba, fitoremediasi, dan bioplastik.',
      },
    ],
    keyConcepts: [
      { term: 'Polutan', definition: 'Zat atau energi yang masuk ke lingkungan dan menimbulkan gangguan atau pencemaran.' },
      { term: 'Eutrofikasi', definition: 'Ledakan pertumbuhan alga/tumbuhan air akibat limbah pupuk/deterjen yang memicu kurangnya oksigen.' },
      { term: 'Pemanasan Global', definition: 'Kenaikan suhu rata-rata Bumi akibat akumulasi gas rumah kaca di atmosfer.' },
      { term: 'Prinsip 3R', definition: 'Reduce (mengurangi), Reuse (menggunakan ulang), dan Recycle (mendaur ulang) sampah.' },
      { term: 'Bioremediasi', definition: 'Pemulihan tanah atau air tercemar memanfaatkan aktivitas mikroorganisme alami.' },
      { term: 'Bioplastik', definition: 'Plastik mudah terurai secara hayati yang terbuat dari pati nabati seperti singkong atau jagung.' },
    ],
    workedExample:
      'Studi Kasus — Mengatasi Limbah Cair Kantin Sekolah:\nMasalah: sisa makanan dan air cucian menumpuk di selokan menimbulkan bau tak sedap.\nSolusi Biologi Ramah Lingkungan:\n1) Pisahkan sisa sayur/kulit buah untuk dijadikan KOMPOS atau eco-enzyme (pengurai alami).\n2) Saring minyak jelantah untuk didaur ulang jadi sabun atau biodiesel.\n3) Buat lubang resapan biopori di taman sekolah agar air hujan meresap sekaligus menyuburkan tanah.',
    reflectionQuestions: [
      'Bagaimana pencemaran deterjen di sungai (eutrofikasi) bisa berakhir menyebabkan ikan mati massal?',
      'Mengapa bioplastik dari pati singkong jauh lebih aman bagi lingkungan dibanding plastik konvensional?',
      'Langkah 3R apa yang paling mudah dilakukan bersama seluruh warga kelas X di sekolah?',
    ],
    practiceTask:
      'Rancang satu aksi "Sekolah Hijau" sederhana yang bisa dijalankan kelasmu selama satu minggu (misal: bebas botol sekali pakai, pemilahan sampah organik-anorganik, atau membuat eco-enzyme mini). Catat hasil dan foto perubahannya sebagai laporan singkat!',
  },
];
