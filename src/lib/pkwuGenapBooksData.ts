import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Semester Genap
 * Mata Pelajaran: Prakarya dan Kewirausahaan (PKWU)
 * Kelas X · Fase E · Semester Genap · SMAN 2 Buay Bahuga
 *
 * Setiap buku menyajikan 1 bidang dengan 5 alur kewirausahaan utuh:
 * 1. Karakteristik Wirausahawan & Pemahaman Konsep Bidang
 * 2. Perencanaan Usaha & Analisis Sumber Daya 6M
 * 3. Sistem Produksi (Pembahanan s.d. Finishing / Pengemasan) & K3
 * 4. Perhitungan Biaya Produksi (HPP, Harga Jual, BEP, Proyeksi Laba)
 * 5. Pemasaran Langsung (Direct Selling) dan Evaluasi Usaha
 */
export const PKWU_KELAS_X_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. KERAJINAN — Inspirasi Objek Budaya Lokal (Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-x-genap-buku-kerajinan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 5,
    chapterLabel: 'Buku 1 · Kerajinan (Genap)',
    title: 'Kreativitas Bernilai Ekonomi dari Objek Budaya Lokal',
    bookField: 'Kerajinan',
    bookTheme: 'Inspirasi Objek Budaya Lokal',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mengadaptasi objek budaya dua dimensi dan tiga dimensi daerah menjadi miniatur, benda hiasan, dan produk fungsional bernilai jual.',
    coverKey: 'kerajinan_genap',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas X',
    learningObjectives: [
      'Membedakan jenis objek budaya lokal dua dimensi (relief, motif kain) dan tiga dimensi (bangunan adat, senjata, alat musik).',
      'Mengembangkan ide produk turunan berupa miniatur, benda hiasan, atau produk dengan fungsi baru (misalnya tatakan gelas bermotif pakaian adat).',
      'Merencanakan sumber daya usaha kerajinan melalui analisis 6M (Man, Money, Material, Machine, Method, Market).',
      'Melaksanakan tahapan produksi pembahanan, pembentukan, perakitan, hingga finishing dengan disiplin K3.',
      'Menghitung HPP, harga jual, BEP, dan menyusun strategi pemasaran langsung serta evaluasi usaha.',
    ],
    summary:
      'Kalau di semester ganjil kita terinspirasi oleh budaya takbenda seperti pantun dan cerita rakyat, pada semester genap ini kita mengamati objek budaya lokal yang nyata terlihat dan bisa disentuh! Mulai dari relief candi/dinding, motif kain tapis Lampung, bentuk rumah adat Nuwo Sesat, senjata tradisional seperti badik/keris hias, hingga alat musik gamolan pekhing—semuanya bisa diolah menjadi produk kreatif seperti miniatur, hiasan dinding, atau tatakan gelas bermotif adat yang diminati pasar modern.',
    sections: [
      {
        heading: '1. Mengenal Jenis Objek Budaya Lokal & Jiwa Wirausaha',
        visualKey: 'wirausaha',
        body:
          'Kekayaan objek budaya lokal Indonesia terbagi menjadi dua kelompok besar yang keduanya sarat inspirasi produk:\n• Objek Budaya Dua Dimensi (2D): Hanya memiliki ukuran panjang dan lebar serta dinikmati dari satu arah pandang, seperti relief ukir dinding, motif kain tradisional (tapis, batik, songket), dan ornamen gerbang.\n• Objek Budaya Tiga Dimensi (3D): Memiliki panjang, lebar, tinggi/volume serta bisa dinikmati dari berbagai sisi, seperti bangunan adat (rumah panggung Lampung, Joglo, Gadang), senjata tradisional, dan alat musik daerah (angklung, gambus, gamolan).\n\nBagaimana mengembangkan ide produknya? Wirausahawan kreatif tidak hanya meniru bentuk aslinya, melainkan melakukan adaptasi menjadi:\n1) Miniatur (contoh: miniatur rumah adat dari kayu/stik bambu untuk pajangan meja).\n2) Benda Hiasan (contoh: panel relief bunga khas daerah berbingkai kayu).\n3) Produk Fungsi Baru (contoh: motif pakaian adat Lampung diubah menjadi tatakan gelas/coaster kayu atau kain tenun meja makan!).\n\nDi sinilah sikap percaya diri, fokus pada hasil rapi, berani mencoba inovasi terukur, kepemimpinan kelompok, serta daya kreatif menjadi pembeda antara karya biasa dan produk laris.',
        highlights: [
          'Objek 2D: Relief & Motif Kain Adat',
          'Objek 3D: Bangunan, Senjata & Alat Musik',
          'Adaptasi Jadi Miniatur & Benda Hiasan',
          'Inovasi Fungsi Baru (Tatakan Gelas Adat)',
          'Bangga Mempromosikan Karya Daerah',
        ],
        imageCaption: 'Lima pilar sikap wirausaha dalam mengolah objek budaya lokal 2D dan 3D',
      },
      {
        heading: '2. Perencanaan Usaha & Sumber Daya 6M',
        visualKey: '6m',
        body:
          'Setelah memilih satu objek budaya lokal—misalnya "Set Tatakan Gelas Kayu Bermotif Tapis Lampung" atau "Miniatur Rumah Adat"—langkah wajib berikutnya adalah merencanakan sumber daya usaha memakai kerangka 6M:\n• Man (Manusia): Siapa yang menggambar pola, memotong bahan, melukis/mengukir motif, mengemas, dan mencatat kas?\n• Money (Uang): Berapa modal bahan, peralatan, dan cadangan biaya tak terduga?\n• Material (Bahan): Kayu/MDF tipis, papan gabus/kain kanvas, cat akrilik, lem kayu, vernis pelindung, atau bambu kering.\n• Machine (Peralatan): Gergaji kecil/scroll saw manual, cutter, pahat ukir ringan, kuas halus, amplas, dan penggaris.\n• Method (Cara Kerja): Urutan teknis pembahanan → pembentukan → perakitan → finishing agar hasil seragam.\n• Market (Pasar): Siapa pembeli paling potensial? Misalnya guru, orang tua, kafe lokal, atau toko oleh-oleh daerah.',
        imageCaption: 'Pemetaan 6M untuk perencanaan produksi kerajinan objek budaya lokal',
      },
      {
        heading: '3. Tahapan Produksi (Pembahanan s.d. Finishing) & K3',
        visualKey: 'produksi_k3',
        body:
          'Pembuatan kerajinan objek budaya lokal mengikuti 4 tahapan inti yang sistematis:\n1. Pembahanan: Memilih, membersihkan, mengeringkan, dan menyiapkan bahan agar kuat serta bebas jamur/cacat.\n2. Pembentukan: Memotong, mengukir, membengkokkan, atau melukis pola sesuai bentuk 2D/3D yang dirancang.\n3. Perakitan: Menyambung setiap komponen dengan lem, pasak, atau paku kecil secara presisi hingga kokoh.\n4. Finishing (Tahap Akhir): Mengamplas halus, memberi warna/motif khas adat, melapisi vernis pelindung agar tahan air, serta mengemas rapi.\n\nSeluruh proses harus mematuhi aturan K3: kenakan sarung tangan kerja saat memahat/menggergaji, masker ketika mengamplas serbuk kayu atau memakai vernis, kacamata pelindung bila ada serpihan halus, serta jaga meja kerja tetap rapi tanpa alat tajam berserakan.',
        imageCaption: 'Alur produksi pembahanan, pembentukan, perakitan, finishing, dan K3',
      },
      {
        heading: '4. Perhitungan Biaya Produksi (HPP, Harga Jual & Laba)',
        visualKey: 'hpp',
        body:
          'Menjual produk fungsional seperti satu set tatakan gelas (isi 4 pcs) bermotif kain adat menuntut perhitungan biaya yang cermat agar tetap terjangkau namun tetap menguntungkan kelompok.\n\nCatat seluruh Biaya Tetap (penyusutan pahat, kuas, cetakan pola, dan banner pameran) serta Biaya Variabel (keping kayu/MDF, kain/stiker motif, lapisan gabus antiselip, cat akrilik, vernis tahan panas, kotak kemasan kraft, dan pita/kartu asal motif).\n\nGeser simulasi kalkulator mini di bawah ini untuk melihat langsung bagaimana jumlah set produksi dan margin laba mengubah HPP, harga jual, titik impas (BEP), serta proyeksi laba!',
        imageCaption: 'Simulasi interaktif HPP dan proyeksi laba kerajinan fungsi baru',
      },
      {
        heading: '5. Pemasaran Langsung (Direct Selling) & Evaluasi Usaha',
        visualKey: 'pemasaran',
        body:
          'Produk adaptasi objek budaya lokal sangat cocok dipasarkan secara langsung (direct selling) karena pembeli suka melihat langsung tekstur kayu, kerapian ukiran, serta keunikan fungsi barunya.\n\nTaktik penjualan langsung yang praktis:\n• Tunjukkan perbandingan foto objek budaya asli dengan produk modern hasil kreasi kelompokmu di stan bazar.\n• Tawarkan paket hadiah (gift box) untuk kado guru, tamu sekolah, atau suvenir acara keluarga.\n• Tawarkan kerja sama sederhana kepada kafe/kedai kopi lokal untuk memakai tatakan gelas bermotif daerah.\n\nSetelah selesai berjualan, lakukan evaluasi menyeluruh pada tiga sisi: Pasar (produk motif mana paling cepat habis?), Teknis (apakah lapisan vernis tahan gelas panas/basah dan sambungan kuat?), dan Keuangan (apakah uang kas cocok dengan nota belanja dan laba tercapai?).',
        imageCaption: 'Strategi pemasaran langsung dan evaluasi 3 aspek kerajinan objek budaya',
      },
    ],
    keyConcepts: [
      { term: 'Objek Budaya 2D', definition: 'Karya budaya dengan dimensi panjang dan lebar seperti relief dinding, ukiran datar, dan motif kain tradisional.' },
      { term: 'Objek Budaya 3D', definition: 'Karya budaya bervolume (panjang, lebar, tinggi) seperti rumah adat, senjata tradisional, dan alat musik daerah.' },
      { term: 'Produk Fungsi Baru', definition: 'Pengembangan ide yang mengubah motif/bentuk budaya menjadi benda pakai sehari-hari seperti tatakan gelas, lampu hias, atau tempat pensil.' },
      { term: 'Pembahanan', definition: 'Tahap awal menyiapkan dan menyeleksi bahan mentah agar layak dibentuk dan awet digunakan.' },
      { term: 'Finishing', definition: 'Tahap akhir penghalusan, pewarnaan, pelapisan pelindung (vernis/coating), dan pengemasan produk.' },
      { term: 'BEP (Titik Impas)', definition: 'Jumlah penjualan minimal agar total pemasukan tepat menutup seluruh biaya modal tanpa rugi maupun untung.' },
    ],
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 4–5 siswa: perancang pola 2D/3D, pemotong & perakit, pelukis motif adat, QC finishing, dan pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp450.000 untuk memproduksi 20 set tatakan gelas kayu bermotif pakaian adat (1 set = 4 pcs).' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Kayu pinus/MDF 6 mm, lembaran gabus antiselip, cat akrilik emas/hitam/merah, vernis tahan panas, dan kotak kraft.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Gergaji kecil/cutter presisi, amplas halus, kuas lukis detail, cetakan stensil motif, lem kayu, dan APD.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Pembahanan → pembentukan & pemotongan → perakitan alas antiselip → lukis motif & finishing vernis.' },
      { key: 'Market', label: 'Pasar', detail: 'Guru, orang tua, penggemar dekorasi rumah, kafe lokal sekitar Way Kanan, dan pembeli suvenir pameran sekolah.' },
    ],
    productionSteps: [
      { step: 1, title: 'Pembahanan', detail: 'Pilih papan kayu/MDF kering tanpa retak, potong dasar lembaran, dan bersihkan permukaannya.', k3Note: 'Gunakan sarung tangan agar tangan tidak terkena serpihan kayu.' },
      { step: 2, title: 'Pembentukan', detail: 'Bentuk menjadi persegi/heksagonal/lingkaran ukuran 9,5 cm, haluskan tepi, lalu jiplak pola motif kain adat.', k3Note: 'Pakai masker saat mengamplas debu kayu halus.' },
      { step: 3, title: 'Perakitan', detail: 'Tempelkan lapisan gabus/karet tipis di bagian bawah agar tatakan tidak licin dan melindungi permukaan meja.', k3Note: 'Kerjakan di ruangan berventilasi baik saat menggunakan lem.' },
      { step: 4, title: 'Finishing & Pelapisan', detail: 'Lukis motif dengan teliti, keringkan, lalu lapisi vernis water-based tahan air dan panas.', k3Note: 'Hindari uap pelapis terhirup langsung; jemur di area terbuka.' },
      { step: 5, title: 'Pemeriksaan & Pengemasan', detail: 'Cek kerapian warna dan ketahanan alas, kemas 4 pcs per kotak kraft lengkap dengan kartu sejarah motif.', k3Note: 'Simpan seluruh cutter, pahat, dan gunting ke kotak alat tertutup.' },
    ],
    hppData: {
      unitLabel: 'set (4 pcs)',
      batchSize: 20,
      fixedCost: 110000,
      variableCostPerUnit: 17000,
      marginPerUnit: 13000,
      breakdown: [
        { item: 'Penyusutan kuas detail, cetakan motif & alat potong', amount: 75000, category: 'Tetap' },
        { item: 'Cetak display pameran & papan cerita objek budaya', amount: 35000, category: 'Tetap' },
        { item: 'Keping kayu/MDF siap bentuk (80 pcs / 20 set)', amount: 140000, category: 'Variabel' },
        { item: 'Lembaran gabus antiselip & lem kayu', amount: 60000, category: 'Variabel' },
        { item: 'Cat akrilik warna adat & vernis tahan panas', amount: 70000, category: 'Variabel' },
        { item: 'Kotak kemasan kraft, pita & kartu info motif', amount: 70000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Stan pameran sekolah dengan contoh objek budaya asli (foto rumah/kain adat) di samping produk jadi.',
        'Pre-order paket kado (gift set) ke guru, wali murid, dan keluarga menjelang hari besar.',
        'Penawaran contoh gratis ke 1–2 kafe/kedai minuman lokal untuk kerja sama pesanan rutin.',
        'Katalog foto pencahayaan terang di grup pesan keluarga dan komunitas daerah.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Minat desain & kecepatan terjual', target: '≥ 80% stok terjual saat pameran dengan umpan balik motif favorit.' },
        { aspect: 'Teknis', indicator: 'Ketahanan panas/lembap & presisi tepi', target: 'Cat tidak luntur terkena gelas basah dan tepi kayu halus rata.' },
        { aspect: 'Keuangan', indicator: 'Realisasi laba & ketertiban nota', target: 'Seluruh nota lengkap dan laba bersih sesuai target per set.' },
      ],
    },
    workedExample:
      'Studi Kasus Kelompok Kemala — "Set Tatakan Gelas Motif Tapis Lampung (isi 4 pcs)":\n• Target produksi: 20 set.\n• Biaya tetap = Rp110.000.\n• Biaya variabel = 20 × Rp17.000 = Rp340.000.\n• Total biaya produksi = Rp110.000 + Rp340.000 = Rp450.000.\n• HPP per set = Rp450.000 ÷ 20 = Rp22.500.\n• Margin laba ditetapkan Rp13.000/set → Harga Jual = Rp35.500 (dibulatkan Rp36.000/set).\n• Titik Impas (BEP unit) = Rp450.000 ÷ Rp35.500 ≈ 12,68 → minimal 13 set terjual agar balik modal.\n• Proyeksi laba bila 20 set terjual di harga Rp35.500 = (20 × Rp35.500) − Rp450.000 = Rp260.000.',
    reflectionQuestions: [
      'Sebutkan masing-masing 2 contoh objek budaya lokal dua dimensi dan tiga dimensi yang ada di Provinsi Lampung atau daerah asalmu!',
      'Apa keuntungan mengubah motif pakaian adat menjadi produk fungsional seperti tatakan gelas dibanding hanya memajangnya sebagai lukisan?',
      'Mengapa tahap finishing sangat menentukan apakah pembeli mau membayar harga lebih tinggi?',
    ],
    practiceTask:
      'Pilih 1 objek budaya lokal (2D atau 3D), lalu buat rancangan adaptasi menjadi produk fungsi baru lengkap dengan gambar sketsa, urutan pembahanan–pembentukan–perakitan–finishing, dan analisis 6M.',
  },

  // =========================================================================
  // 2. REKAYASA — Produk Grafika (Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-x-genap-buku-rekayasa',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 6,
    chapterLabel: 'Buku 2 · Rekayasa (Genap)',
    title: 'Berkarya & Berwirausaha melalui Produk Grafika Kreatif',
    bookField: 'Rekayasa',
    bookTheme: 'Produk Grafika',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mengenal 5 teknik cetak (tinggi, dalam, datar, saring/sablon, digital) dan alur wirausaha produk komunikasi visual.',
    coverKey: 'rekayasa_genap',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas X',
    learningObjectives: [
      'Memahami pengertian produk grafika sebagai media komunikasi visual berupa gambar dan teks pada bidang datar.',
      'Membedakan lima metode cetak: cetak tinggi, cetak dalam, cetak datar, cetak saring (sablon), dan cetak digital.',
      'Merencanakan sumber daya usaha grafika dengan kerangka 6M.',
      'Menjalankan alur produksi cetak dari desain grafis hingga finishing dengan standar K3 studio.',
      'Menghitung HPP, harga jual, BEP, serta merancang pemasaran langsung dan evaluasi hasil produk grafika.',
    ],
    summary:
      'Stiker kelas, poster kegiatan OSIS, kartu ucapan, sampul buku, hingga tas kanvas (tote bag) sablon estetik—semua adalah produk grafika! Grafika adalah seni dan rekayasa menyajikan gambar serta teks pada bidang datar untuk menyampaikan pesan, identitas, atau keindahan. Dalam buku ini, kamu akan mengenal lima teknik cetak klasik hingga modern sekaligus belajar mengubah desain di layar menjadi produk nyata yang siap dijual.',
    sections: [
      {
        heading: '1. Mengenal Produk Grafika & 5 Teknik Cetak Utama',
        visualKey: 'wirausaha',
        body:
          'Setiap wirausahawan grafika perlu menguasai karakter media dan metode cetak agar pesan visual tampil tajam, awet, dan sesuai anggaran pembeli. Ada 5 teknik cetak utama dalam rekayasa produk grafika:\n1. Cetak Tinggi (Relief Printing): Bagian desain yang mencetak berada lebih tinggi daripada latar belakang (seperti stempel karet, cukil kayu/linocut, dan cap kentang). Tinta menempel pada permukaan menonjol.\n2. Cetak Dalam (Intaglio): Kebalikan cetak tinggi—tinta masuk ke dalam goresan/cekungan pelat logam atau akrilik yang digores, lalu ditekan kuat ke kertas (contoh: uang kertas dan cetakan seni ukir logam).\n3. Cetak Datar (Offset/Litografi): Permukaan acuan cetak datar rata; tinta hanya menempel di area gambar berdasarkan prinsip tolak-menolak air dan minyak (dipakai untuk buku, majalah, dan brosur jumlah besar).\n4. Cetak Saring (Sablon / Screen Printing): Tinta didorong dengan rakel melewati kain saring (screen) berlubang membentuk pola ke atas kaos, tote bag, kayu, atau kertas.\n5. Cetak Digital (Digital Printing): Desain langsung dicetak dari file komputer ke printer inkjet, laser, atau plotter tanpa membuat acuan pelat (cocok untuk stiker, poster, dan pesanan satuan cepat).\n\nMenggabungkan penguasaan teknik dengan sikap percaya diri, presisi tinggi, berani bereksperimen warna, kerja tim teratur, dan kreativitas visual adalah modal utama sukses di industri kreatif!',
        highlights: [
          'Cetak Tinggi: Permukaan Menonjol (Stempel)',
          'Cetak Dalam: Goresan Cekung (Intaglio)',
          'Cetak Datar: Prinsip Air & Minyak (Offset)',
          'Cetak Saring: Sablon Kain & Tote Bag',
          'Cetak Digital: Langsung dari File Komputer',
        ],
        imageCaption: 'Sikap wirausaha grafika dalam menguasai teknik komunikasi visual',
      },
      {
        heading: '2. Perencanaan Desain & Analisis Sumber Daya 6M',
        visualKey: '6m',
        body:
          'Alur wirausaha grafika dimulai dari perancangan desain grafis: tentukan pesan utama, sasaran pembaca, kombinasi warna kontras agar mudah dibaca, jenis huruf yang serasi, dan ukuran bidang datar (misal tote bag 30×35 cm, poster A3, atau lembar stiker A5).\n\nSetelah desain siap dan disetujui tim, susun analisis 6M agar produksi sablon atau cetak tinggi tidak gagal karena salah tinta atau kekurangan media:\n• Pilih jenis tinta sesuai bahan (tinta berbasis air/rubber untuk kain kanvas, tinta cetak kertas untuk poster/kartu).\n• Pastikan ukuran screen sablon dan kerapatan mesh sesuai detail desain (desain tipis butuh mesh halus).',
        imageCaption: 'Peta 6M usaha produksi produk grafika (sablon tote bag & cetak poster)',
      },
      {
        heading: '3. Alur Produksi Cetak & Keselamatan Kerja (K3) Studio',
        visualKey: 'produksi_k3',
        body:
          'Proses produksi grafika—khususnya sablon (cetak saring) maupun cetak tinggi (linocut)—memerlukan kerapian ekstra agar hasil tidak blobor dan area kerja tetap bersih serta aman.\n\nProtokol K3 wajib di ruang praktik grafika:\n• Gunakan sarung tangan plastik/nitril dan celemek agar tinta sablon atau obat afdruk tidak mengenai kulit dan seragam.\n• Pastikan ventilasi ruangan terbuka bila memakai pengering udara panas, lem semprot, atau cairan pembersih tinta beraroma tajam.\n• Saat mencukil karet/kayu pada cetak tinggi, selalu dorong pisau cukil menjauhi tangan penyangga!\n• Jauhkan kabel alat pengering/heat gun dari air saat mencuci screen sablon.\n• Simpan sisa tinta dalam wadah tertutup rapat di tempat sejuk dan cuci tangan pakai sabun hingga bersih.',
        imageCaption: 'Tahapan produksi produk grafika dari desain hingga finishing & K3',
      },
      {
        heading: '4. Perhitungan Biaya Produksi (HPP, Harga Jual & Laba)',
        visualKey: 'hpp',
        body:
          'Keunggulan produk grafika adalah makin banyak jumlah cetak dari satu acuan (screen/stempel), makin murah biaya cetak per buahnya! Mengapa? Karena Biaya Tetap pembuatan screen sablon, obat afdruk, dan desain terbagi ke lebih banyak produk.\n\n• Biaya Tetap: Penyusutan frame screen & rakel, alat cukil/brayer, serta pembuatan film/desain master.\n• Biaya Variabel: Tote bag kanvas polos, tinta cetak per porsi warna, kertas kemasan/hang tag, dan plastik pelindung.\n\nCoba geser slider Jumlah Produksi di bawah ini dari 15 ke 50 tote bag dan perhatikan bagaimana HPP per tas turun drastis!',
        imageCaption: 'Simulasi interaktif HPP skala produksi cetak saring (sablon)',
      },
      {
        heading: '5. Pemasaran Langsung (Direct Selling) & Evaluasi Hasil',
        visualKey: 'pemasaran',
        body:
          'Produk grafika sangat mudah menarik perhatian mata! Pajang hasil cetakan paling rapi dengan pencahayaan terang di stan pameran agar kualitas garis, ketajaman warna, dan estetika desain terlihat jelas.\n\nStrategi direct selling produk grafika:\n• Jual langsung tote bag sablon, poster kamar, dan kartu ucapan saat bazar sekolah atau pentas seni.\n• Tawarkan jasa cetak saring/digital untuk kebutuhan kelas, ekskul, atau kegiatan OSIS (sistem pre-order tanpa risiko stok menumpuk).\n• Sediakan pilihan bundel hemat (misal 1 tote bag + 1 lembar stiker tematik).\n\nEvaluasi tiga aspek setelah produksi: Pasar (desain warna/tema mana paling cepat habis?), Teknis (apakah sablon rata, tidak pecah saat dicuci, dan teks bebas salah ketik?), dan Keuangan (apakah biaya tinta/kertas gagal cetak sudah ikut tercatat dengan jujur?).',
        imageCaption: 'Pemasaran langsung dan matriks evaluasi mutu produk grafika',
      },
    ],
    keyConcepts: [
      { term: 'Produk Grafika', definition: 'Produk komunikasi visual yang menampilkan gambar dan teks di atas bidang datar seperti kertas, kain, kayu, atau stiker.' },
      { term: 'Cetak Tinggi', definition: 'Teknik cetak dari permukaan acuan yang menonjol; bagian yang tinggi mengantar tinta ke kertas atau kain.' },
      { term: 'Cetak Dalam (Intaglio)', definition: 'Teknik cetak yang tinta cetaknya mengisi goresan cekung pada pelat logam/akrilik sebelum ditekan ke kertas.' },
      { term: 'Cetak Datar (Offset)', definition: 'Teknik cetak berbasis permukaan datar yang memanfaatkan sifat tolak-menolak antara air dan tinta berminyak.' },
      { term: 'Cetak Saring (Sablon)', definition: 'Metode mencetak menggunakan screen berlubang sesuai desain dan rakel untuk mendorong tinta ke berbagai permukaan.' },
      { term: 'Cetak Digital', definition: 'Metode mencetak langsung dari berkas desain komputer menggunakan printer/plotter tanpa membuat pelat atau screen.' },
    ],
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 4–5 siswa: desainer grafis, operator afdruk/acuan, penyablon/pencetak, pengering & QC, serta pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp540.000 untuk mencetak 30 tote bag kanvas sablon satu/dua warna.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Tote bag kanvas polos, tinta sablon berbasis air (water-based), obat afdruk, plastik kemasan, dan hang tag label.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Frame screen kayu, rakel karet, hair dryer/heat gun, meja datar dengan papan alas, gunting, dan APD (sarung tangan/celemek).' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Rancang desain → siapkan acuan/afdruk screen → sablon tinta merata → pengeringan/curing → QC & pengemasan.' },
      { key: 'Market', label: 'Pasar', detail: 'Pelajar SMA, anggota ekskul/OSIS, guru, serta panitia seminar/kegiatan sekolah yang butuh tas ramah lingkungan.' },
    ],
    productionSteps: [
      { step: 1, title: 'Perancangan Desain Grafis', detail: 'Buat sketsa manual atau digital yang bersih, kontras, proporsional, dan periksa ulang seluruh ejaan teks.', k3Note: 'Istirahatkan mata sejenak tiap 30 menit saat menatap layar desain.' },
      { step: 2, title: 'Persiapan Acuan Cetak', detail: 'Cetak film desain lalu afdruk pada screen sablon (atau ukir stempel karet pada cetak tinggi) dengan presisi.', k3Note: 'Pakai sarung tangan saat mencampur obat afdruk; jauhkan mata dari lampu sinar.' },
      { step: 3, title: 'Proses Pencetakan / Penyablonan', detail: 'Pasang alas karton di dalam tote bag, posisikan screen tepat di tengah, lalu tarik rakel dengan tekanan mantap dan merata.', k3Note: 'Gunakan celemek agar tinta tidak menodai pakaian seragam.' },
      { step: 4, title: 'Pengeringan & Penguatan Warna', detail: 'Keringkan cetakan sampai benar-benar kering sentuh lalu setrika suhu sedang (dengan alas kertas) agar tinta mengunci.', k3Note: 'Hati-hati terhadap suhu panas setrika/heat gun dan tata rapi kabel listrik.' },
      { step: 5, title: 'QC & Pengemasan Rapi', detail: 'Periksa ketajaman garis dan kebersihan noda, lipat tote bag seragam, pasang hang tag, dan masukkan plastik pelindung.', k3Note: 'Cuci screen dengan air bersih dan simpan pisau/rakel di tempat kering.' },
    ],
    hppData: {
      unitLabel: 'tote bag',
      batchSize: 30,
      fixedCost: 120000,
      variableCostPerUnit: 14000,
      marginPerUnit: 9000,
      breakdown: [
        { item: 'Pembuatan/penyusutan screen, rakel & afdruk desain', amount: 85000, category: 'Tetap' },
        { item: 'Cetak contoh display & katalog mini', amount: 35000, category: 'Tetap' },
        { item: 'Tote bag kanvas polos ukuran 30×35 cm (30 pcs)', amount: 300000, category: 'Variabel' },
        { item: 'Tinta sablon water-based & bahan cuci', amount: 60000, category: 'Variabel' },
        { item: 'Kertas hang tag, tali & plastik OPP', amount: 60000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Bazar sekolah & pojok kreatif dengan pajangan tote bag, stiker, dan mini poster.',
        'Pre-order desain kelas/ekskul (minimal 10 pcs) agar perputaran modal cepat dan aman.',
        'Bundling hemat: 1 tote bag sablon + 1 lembar stiker tematik dengan potongan kecil.',
        'Contoh foto asli hasil sablon (close-up kerapian tinta) dibagikan ke grup kelas/OSIS.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah pesanan & repeat order ekskul/kelas', target: '≥ 25 dari 30 tote bag terjual atau dipesan dalam 2 minggu.' },
        { aspect: 'Teknis', indicator: 'Ketajaman cetakan & daya tahan cuci', target: 'Tidak ada tinta beleber, desain simetris, warna tidak luntur saat dibilas.' },
        { aspect: 'Keuangan', indicator: 'Efisiensi biaya tinta & pencapaian laba', target: 'Produk cacat ≤ 5% dan laba bersih sesuai target margin.' },
      ],
    },
    workedExample:
      'Studi Kasus Kelompok Grafika X-4 — "Tote Bag Kanvas Sablon Bertema Literasi":\n• Target produksi: 30 tas.\n• Biaya tetap = Rp120.000 (screen, rakel, afdruk & display).\n• Biaya variabel = 30 × Rp14.000 = Rp420.000.\n• Total biaya produksi = Rp120.000 + Rp420.000 = Rp540.000.\n• HPP per tote bag = Rp540.000 ÷ 30 = Rp18.000.\n• Margin laba ditetapkan Rp9.000/tas → Harga Jual = Rp27.000/tas.\n• Titik Impas (BEP unit) = Rp540.000 ÷ Rp27.000 = 20 tas.\n• Proyeksi laba bila semua 30 tas terjual = (30 × Rp27.000) − Rp540.000 = Rp270.000.',
    reflectionQuestions: [
      'Jelaskan perbedaan utama antara cetak tinggi, cetak dalam, cetak datar, cetak saring, dan cetak digital dengan masing-masing 1 contoh produk!',
      'Jika seorang pelanggan hanya ingin memesan 3 lembar poster untuk acara besok, teknik cetak mana yang paling efisien? Mengapa?',
      'Mengapa kita wajib memeriksa ulang ejaan teks dan posisi tengah sebelum memulai proses penyablonan?',
    ],
    practiceTask:
      'Buat 1 rancangan sketsa desain grafis (untuk stiker, poster, atau tote bag bertema sekolah/lingkungan), lalu tentukan metode cetak yang paling sesuai beserta alasan teknis dan estimasi 6M-nya.',
  },

  // =========================================================================
  // 3. BUDIDAYA — Tanaman Hias (Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-x-genap-buku-budidaya',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 7,
    chapterLabel: 'Buku 3 · Budidaya (Genap)',
    title: 'Menumbuhkan Keindahan & Peluang Usaha Tanaman Hias',
    bookField: 'Budidaya',
    bookTheme: 'Tanaman Hias',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mengenal 4 jenis tanaman hias, 8 tahap budidaya lengkap hingga pengendalian OPT, dan peluang usaha bernilai estetika tinggi.',
    coverKey: 'budidaya_genap',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas X',
    learningObjectives: [
      'Membedakan jenis tanaman hias: tanaman hias pot, tanaman potong, tanaman taman, dan bunga tabur.',
      'Menganalisis peluang usaha tanaman hias berdasarkan daya dukung daerah setempat melalui kerangka 6M.',
      'Menerapkan 8 tahap teknik budidaya mulai dari penyediaan sarana produksi, media tanam, pembibitan, hingga panen & pascapanen.',
      'Mengenal pengendalian Organisme Pengganggu Tanaman (OPT) yang aman dan menerapkan K3 kebun.',
      'Menghitung HPP, harga jual, BEP, proyeksi laba, serta mengevaluasi hasil usaha tanaman hias.',
    ],
    summary:
      'Kalau tanaman pangan dinikmati nilai gizinya, tanaman hias dibudidayakan karena pesona keindahan warna daun, bentuk bunga, dan aromanya! Mulai dari menghiasi teras rumah, ruang kerja, taman sekolah, acara pernikahan, hingga tradisi keagamaan—tanaman hias selalu punya penggemar setia. Pada buku ini, kamu akan belajar merawat keindahan sekaligus membaca peluang bisnis tanaman hias sesuai iklim dan potensi lingkungan sekitar Buay Bahuga.',
    sections: [
      {
        heading: '1. Mengenal 4 Jenis Tanaman Hias & Karakter Wirausahawan',
        visualKey: 'wirausaha',
        body:
          'Dalam dunia hortikultura, tanaman hias dibagi menjadi 4 kelompok utama berdasarkan fungsi dan cara menikmatinya:\n1. Tanaman Hias Pot: Ditanam dan dipajang langsung di dalam pot untuk mempercantik meja, ruang tamu, atau teras (contoh: aglaonema, monstera, lidah mertua, kaktus/sukulen).\n2. Tanaman Potong: Dipanen bagian bunga atau daunnya untuk dirangkai di dalam vas maupun buket hadiah (contoh: mawar, krisan, anggrek, sedap malam).\n3. Tanaman Taman: Ditanam langsung di tanah pekarangan untuk membentuk lanskap halaman, sekolah, atau ruang publik (contoh: bougenville, pucuk merah, marigold/kenikir, asoka).\n4. Bunga Tabur: Bunga beraroma harum yang dipetik kelopaknya untuk upacara adat, ziarah, atau pewangi alami (contoh: melati, kenanga, kamboja, mawar tabur).\n\nMerawat tanaman hias agar daun mengilap dan bunga segar membutuhkan ketelitian, rasa estetika, disiplin jadwal penyiraman, kesabaran menghadapi risiko layu/hama, serta kreativitas memadukan warna pot agar bernilai jual lebih tinggi!',
        highlights: [
          'Tanaman Hias Pot (Aglaonema, Sukulen)',
          'Tanaman Potong (Mawar, Anggrek, Krisan)',
          'Tanaman Taman (Bougenville, Marigold)',
          'Bunga Tabur (Melati, Kenanga, Kamboja)',
          'Nilai Estetika Naikkan Harga Jual',
        ],
        imageCaption: 'Sikap wirausahawan dalam membudidayakan dan menata estetika tanaman hias',
      },
      {
        heading: '2. Peluang Usaha Lokal & Analisis Sumber Daya 6M',
        visualKey: '6m',
        body:
          'Sebelum memilih jenis tanaman hias untuk dibudidayakan, perhatikan daya dukung daerah setempat: bagaimana suhu udara dan curah hujan? Apakah tersedia cukup cahaya matahari atau area teduh (paranet)? Dari mana kita bisa mendapatkan sekam bakar, kompos daun, dan pot murah?\n\nDi wilayah tropis hangat seperti Way Kanan, tanaman daun tahan panas/lembap (seperti aglaonema, sansevieria, sirih gading) serta tanaman bunga taman (bougenville, melati, marigold) tumbuh sangat subur dengan perawatan efisien. Susun rencana 6M secara rapi agar modal awal tidak habis hanya untuk membeli pot mahal tanpa memperhitungkan bibit dan media tanam.',
        imageCaption: 'Analisis peluang usaha daerah setempat dan peta 6M tanaman hias',
      },
      {
        heading: '3. Teknik Budidaya (8 Tahap), Pengendalian OPT & K3',
        visualKey: 'produksi_k3',
        body:
          'Teknik budidaya tanaman hias yang profesional mengikuti 8 tahapan utuh:\n1. Penyediaan Sarana Produksi: Menyiapkan benih/bibit sehat, pot/polybag, sekam, tanah, pupuk, dan alat siram.\n2. Persiapan Lahan / Media Tanam: Mencampur tanah gembur, kompos matang, dan sekam bakar agar poros (air tidak menggenang).\n3. Pembibitan: Memperbanyak tanaman lewat stek batang, pemisahan anakan, cangkok, atau semai biji.\n4. Penanaman: Memindahkan bibit dengan hati-hati agar akar tidak putus, lalu siram lembut.\n5. Pemupukan: Memberi pupuk organik/NPK ringan secara berkala sesuai jenis tanaman (daun atau bunga).\n6. Pemeliharaan: Penyiraman terukur, pemangkasan daun kering, dan penempatan intensitas cahaya sesuai kebutuhan.\n7. Pengendalian OPT (Organisme Pengganggu Tanaman): Memantau kutu daun, ulat, atau jamur sejak dini dan mengatasinya secara ramah lingkungan (misal semprot air sabun tipis atau ekstrak bawang putih).\n8. Panen & Pascapanen: Memetik bunga di pagi hari atau membersihkan daun dan mengganti pot tampilan sebelum diserahkan ke pembeli.\n\nDisiplin K3 kebun: pakai sarung tangan saat mencampur media atau memotong batang berduri, gunakan gunting pangkas tajam dengan hati-hati, cuci tangan bersih setelah memegang tanah/pupuk, dan selalu pakai masker bila menyemprot pestisida nabati.',
        imageCaption: 'Tahapan teknik budidaya tanaman hias, pengendalian OPT, dan aturan K3',
      },
      {
        heading: '4. Perhitungan Biaya Produksi (HPP, Harga Jual & Laba)',
        visualKey: 'hpp',
        body:
          'Harga jual tanaman hias sangat dipengaruhi oleh kesehatan tanaman, ukuran rimbun, dan kerapian potnya! Dengan memindahkan tanaman dari polybag hitam biasa ke pot terakota/estetik yang bersih disertai batu hias kecil di permukaan media, nilai jual bisa naik signifikan.\n\n• Biaya Tetap: Penyusutan gunting pangkas, sekop kecil, gembor/sprayer, dan papan nama koleksi.\n• Biaya Variabel: Bibit anakan/stek, pot ukuran sedang, media tanam (tanah + kompos + sekam), pupuk ringan, batu hias/top dressing, dan kartu panduan rawat singkat.\n\nGunakan simulasi kalkulator mini di bawah ini untuk membandingkan biaya modal dan proyeksi keuntungan per pot tanaman hias!',
        imageCaption: 'Kalkulator mini HPP dan proyeksi laba budidaya tanaman hias pot',
      },
      {
        heading: '5. Pemasaran Langsung (Direct Selling) & Evaluasi Usaha',
        visualKey: 'pemasaran',
        body:
          'Pembeli tanaman hias sering kali jatuh cinta pada pandangan pertama! Karena itu, bersihkan daun dari debu agar mengilap alami, buang daun menguning, dan susun tanaman berdasarkan gradasi warna serta tinggi saat berjualan langsung.\n\nTaktik direct selling efektif:\n• Buka pojok taman mini saat pameran sekolah, pembagian rapor, atau bazar lingkungan.\n• Berikan kartu kecil berisi cara merawat (kebutuhan cahaya & frekuensi siram) agar pembeli merasa dibantu.\n• Tawarkan paket penghias ruang kelas/kantor sekolah (misal 3 pot kecil dengan harga hemat).\n\nEvaluasi tiga aspek pasca-penjualan: Pasar (jenis tanaman/warna pot mana paling cepat diminati?), Teknis (berapa persen bibit tumbuh sehat dan adakah serangan OPT?), dan Keuangan (apakah hasil penjualan cukup untuk memutar modal ke pembibitan tahap berikutnya?).',
        imageCaption: 'Strategi pamer estetika dan evaluasi usaha budidaya tanaman hias',
      },
    ],
    keyConcepts: [
      { term: 'Tanaman Hias Pot', definition: 'Tanaman hias yang ditanam dalam pot untuk memperindah ruang dalam maupun teras rumah.' },
      { term: 'Tanaman Potong', definition: 'Tanaman hias yang diambil bunga/daunnya untuk rangkaian vas atau buket.' },
      { term: 'Tanaman Taman', definition: 'Tanaman penghias lanskap terbuka yang tahan kondisi cuaca luar ruangan.' },
      { term: 'Bunga Tabur', definition: 'Bunga harum seperti melati dan kenanga yang digunakan untuk tradisi, upacara adat, atau pewangi.' },
      { term: 'OPT', definition: 'Organisme Pengganggu Tanaman seperti hama serangga, kutu daun, ulat, gulma, dan penyakit jamur.' },
      { term: 'Media Tanam Poros', definition: 'Campuran tanah, kompos, dan sekam yang gembur sehingga air berlebih mudah mengalir dan akar tidak busuk.' },
    ],
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa dengan jadwal piket siram, cek cahaya/OPT, bersih daun, pencatatan pertumbuhan, dan pemasaran.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp400.000 untuk menyiapkan 25 pot tanaman hias daun/bunga siap jual.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Bibit aglaonema/sansevieria/marigold, media tanam (tanah + kompos + sekam bakar), pot estetik, pupuk organik, dan kartu rawat.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Sekop kecil, gunting pangkas, gembor/semprotan air halus, rak peneduh sederhana, dan sarung tangan kebun.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Sarana produksi → olah media → pembibitan → penanaman → pemupukan & rawat → kendali OPT → panen & tampilkan.' },
      { key: 'Market', label: 'Pasar', detail: 'Guru, orang tua siswa, penghobi tanaman hias rumahan, kantor/ruang sekolah, dan pengunjung bazar.' },
    ],
    productionSteps: [
      { step: 1, title: 'Sarana & Media Tanam Poros', detail: 'Siapkan pot berlubang drainase, campur tanah subur, kompos matang, dan sekam bakar perbandingan seimbang (1:1:1).', k3Note: 'Gunakan sarung tangan kebun saat mencampur tanah dan kompos.' },
      { step: 2, title: 'Pembibitan & Penanaman', detail: 'Pilih anakan/stek sehat berakar aktif, tanam di tengah pot dengan kedalaman pas agar batang kokoh berdiri.', k3Note: 'Hati-hati saat memotong stek memakai gunting/pisau pangkas tajam.' },
      { step: 3, title: 'Pemeliharaan & Pemupukan', detail: 'Siram saat media mulai kering, beri pupuk ringan tiap 2–3 minggu, dan atur cahaya sesuai jenis tanaman.', k3Note: 'Hindari genangan air di bawah rak agar tidak menjadi sarang nyamuk.' },
      { step: 4, title: 'Pengendalian OPT Terpadu', detail: 'Periksa balik daun secara rutin; bersihkan kutu/ulat dengan tangan bersarung atau semprot larutan nabati ringan.', k3Note: 'Pakai masker saat menyemprot pengendali OPT dan cuci tangan seusainya.' },
      { step: 5, title: 'Panen & Pascapanen Estetik', detail: 'Lap daun hingga mengilap, rapikan daun tua, tambahkan batu hias tipis di permukaan media, lalu tempel kartu rawat.', k3Note: 'Jaga area pajang tetap bersih, tidak becek, dan aman dilalui pembeli.' },
    ],
    hppData: {
      unitLabel: 'pot siap jual',
      batchSize: 25,
      fixedCost: 75000,
      variableCostPerUnit: 13000,
      marginPerUnit: 9000,
      breakdown: [
        { item: 'Penyusutan gunting pangkas, sekop & sprayer', amount: 55000, category: 'Tetap' },
        { item: 'Papan label koleksi & banner mini', amount: 20000, category: 'Tetap' },
        { item: 'Bibit sehat tanaman hias (25 bibit)', amount: 150000, category: 'Variabel' },
        { item: 'Pot estetik ukuran sedang (25 pcs)', amount: 100000, category: 'Variabel' },
        { item: 'Media tanam poros, kompos & pupuk', amount: 45000, category: 'Variabel' },
        { item: 'Batu hias permukaan & kartu panduan rawat', amount: 30000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Bazar tanaman hias mini saat rapat wali murid, pameran P5, atau kegiatan akhir semester.',
        'Pre-order paket penghias ruang kelas/guru (3 pot kecil dengan bonus media tambahan).',
        'Sertakan kartu panduan rawat singkat di tiap pot untuk membangun kepercayaan pelanggan.',
        'Foto tanaman di pencahayaan pagi alami untuk dibagikan pada grup komunitas pecinta tanaman.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Persentase pot terjual & jenis paling diminati', target: '≥ 80% koleksi terjual dengan umpan balik positif pada kesegaran tanaman.' },
        { aspect: 'Teknis', indicator: 'Tingkat hidup bibit & kesehatan daun', target: 'Minimal 90% tanaman bebas busuk akar dan serangan OPT berat.' },
        { aspect: 'Keuangan', indicator: 'Ketepatan HPP & keuntungan bersih', target: 'Laba bersih sesuai proyeksi margin untuk modal pembibitan baru.' },
      ],
    },
    workedExample:
      'Studi Kasus Kelompok Flora X-6 — "Tanaman Hias Pot Aglaonema / Sansevieria Mini":\n• Target produksi: 25 pot siap jual.\n• Biaya tetap = Rp75.000 (penyusutan alat kebun & label display).\n• Biaya variabel = 25 × Rp13.000 = Rp325.000.\n• Total biaya produksi = Rp75.000 + Rp325.000 = Rp400.000.\n• HPP per pot = Rp400.000 ÷ 25 = Rp16.000.\n• Margin laba ditetapkan Rp9.000/pot → Harga Jual = Rp25.000/pot.\n• Titik Impas (BEP unit) = Rp400.000 ÷ Rp25.000 = 16 pot.\n• Proyeksi laba bila semua 25 pot terjual = (25 × Rp25.000) − Rp400.000 = Rp225.000.',
    reflectionQuestions: [
      'Sebutkan masing-masing 1 contoh tanaman hias pot, tanaman potong, tanaman taman, dan bunga tabur yang cocok tumbuh di Way Kanan!',
      'Mengapa media tanam untuk tanaman hias pot harus bersifat poros dan tidak menggenang?',
      'Bagaimana cara kamu mengatasi serangan kutu daun tanpa merusak keselamatan lingkungan?',
    ],
    practiceTask:
      'Pilih 1 jenis tanaman hias sesuai daya dukung lingkungan rumah atau sekolahmu. Susun rencana budidaya singkat mulai dari 8 tahapan praktik hingga perhitungan harga jual sederhana untuk 10 pot.',
  },

  // =========================================================================
  // 4. PENGOLAHAN — Makanan Awetan dari Bahan Hewani (Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-x-genap-buku-pengolahan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 8,
    chapterLabel: 'Buku 4 · Pengolahan (Genap)',
    title: 'Teknik Pengawetan & Usaha Makanan dari Bahan Hewani',
    bookField: 'Pengolahan',
    bookTheme: 'Makanan Awetan dari Bahan Hewani',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas X Semester Genap — Mengolah ikan, daging, telur, dan susu menjadi produk awetan higienis dengan prinsip pengawetan fisik, biologis, dan kimiawi.',
    coverKey: 'pengolahan_genap',
    fase: 'Fase E',
    semester: 'Genap',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas X',
    learningObjectives: [
      'Mengidentifikasi bahan baku hewani (ikan, daging, telur, susu) dan ragam produk awetannya (ikan asin, telur asin, dendeng, kornet, sosis, keju, yoghurt).',
      'Memahami prinsip pengawetan fisik, biologis, dan kimiawi—termasuk pengeringan sinar matahari/oven serta pengasapan suhu tinggi.',
      'Merencanakan usaha pengolahan pangan hewani menggunakan kerangka 6M.',
      'Melaksanakan proses produksi dan pengemasan yang aman, higienis, dan menarik dengan disiplin K3 pangan.',
      'Menghitung HPP, harga jual, BEP, proyeksi laba, serta mengevaluasi aspek pasar, teknis, dan keuangan.',
    ],
    summary:
      'Dibanding bahan nabati, bahan pangan hewani—seperti ikan segar, daging sapi/ayam, telur, dan susu—kaya akan protein tetapi sangat mudah rusak (perishable) bila dibiarkan di suhu ruang. Tanpa pengawetan yang tepat, bakteri cepat berkembang dan membuat makanan membusuk. Dengan ilmu pengolahan yang benar, bahan hewani bisa berubah menjadi telur asin gurih, dendeng lezat, ikan asin/asap, kornet, sosis, keju, hingga yoghurt segar yang tahan lama dan bernilai ekonomi jauh lebih tinggi!',
    sections: [
      {
        heading: '1. Bahan Baku Hewani, Ragam Produk & Karakter Wirausaha',
        visualKey: 'wirausaha',
        body:
          'Empat sumber bahan baku hewani utama beserta contoh produk awetan yang akrab di kehidupan kita:\n• Ikan: Ikan asin, ikan asap/salai, abon ikan, pindang.\n• Daging: Dendeng manis/balado, kornet, sosis, abon sapi/ayam.\n• Telur: Telur asin (rendam air garam atau balutan abu gosok/bata).\n• Susu: Keju, yoghurt, susu pasteurisasi/sterilisasi.\n\nKarena bahan hewani sangat peka terhadap suhu dan kebersihan, seorang wirausahawan pangan hewani harus menjunjung tinggi sikap jujur (hanya memakai bahan segar layak konsumsi dan bebas pengawet berbahaya!), disiplin takaran garam/bumbu dan suhu, berani melakukan uji ketahanan simpan, bekerja rapi bersama tim, serta kreatif menghadirkan varian rasa (contoh: telur asin rempah atau dendeng pedas manis kemasan praktis).',
        highlights: [
          'Ikan → Ikan Asin, Asap/Salai, Abon',
          'Daging → Dendeng, Kornet, Sosis',
          'Telur → Telur Asin Gurih & Rempah',
          'Susu → Keju & Yoghurt Fermentasi',
          'Jujur, Higienis & Tanpa Bahan Terlarang',
        ],
        imageCaption: 'Sikap jujur dan higienis wirausahawan pangan awetan hewani',
      },
      {
        heading: '2. Prinsip Pengawetan (Fisik, Biologis, Kimiawi) & 6M',
        visualKey: '6m',
        body:
          'Ada tiga prinsip utama memperpanjang daya simpan makanan hewani:\n1. Pengawetan Fisik: Mengendalikan suhu dan kadar air—seperti pengeringan (dijemur sinar matahari tertutup kasa atau dioven), pengasapan suhu tinggi (ikan asap), pemanasan/pasteurisasi, atau pendinginan.\n2. Pengawetan Biologis: Memanfaatkan bakteri baik (fermentasi terkendali) untuk menurunkan keasaman sehingga bakteri pembusuk tidak hidup—contoh utamanya yoghurt dan keju!\n3. Pengawetan Kimiawi (Aman Pangan): Menggunakan bahan alami yang menghambat mikroba—seperti penggaraman (ikan asin & telur asin), penggulaan dan bumbu rempah (dendeng), atau pengasaman alami.\n\nUntuk proyek kelas X yang aman, mudah dikendalikan, dan disukai banyak pembeli, kelompok bisa memilih "Telur Asin Rempah Siap Santap" atau "Dendeng Ayam/Sapi Kering Kemasan Pouch". Rencanakan seluruh kebutuhannya memakai peta 6M di bawah ini.',
        imageCaption: 'Perencanaan 6M untuk produksi makanan awetan dari bahan hewani',
      },
      {
        heading: '3. Alur Produksi, Pengemasan Higienis & K3 Pangan',
        visualKey: 'produksi_k3',
        body:
          'Keselamatan pangan hewani tidak boleh ditawar! Bakteri mudah berpindah dari tangan kotor, peralatan basah, atau kemasan yang tidak rapat.\n\nStandar Pengemasan & Distribusi:\n• Gunakan kemasan food-grade (mika/kotak telur tebal, toples kaca bersih, atau standing pouch vakum/heat sealer) agar melindungi isi dari benturan, debu, dan serangga.\n• Cantumkan label lengkap: Nama Produk, Komposisi, Berat/Isi Bersih, Tanggal Produksi, Tanggal Baik Digunakan, dan Saran Penyimpanan (misal: simpan di tempat sejuk/kulkas).\n\nProtokol K3 & Sanitasi Dapur:\n• Wajib cuci tangan dengan sabun sebelum memegang bahan hewani mentah dan sesudah menyentuhnya (cegah kontaminasi silang!).\n• Pakai celemek bersih, penutup rambut, dan sarung tangan plastik saat mengemas produk matang.\n• Pisahkan talenan/pisau untuk bahan mentah dan makanan matang.\n• Jaga jarak aman dari kompor, air mendidih, dan minyak/oven panas; keringkan lantai bila ada tumpahan air.',
        imageCaption: 'Tahapan produksi, pengemasan aman higienis, dan K3 pangan hewani',
      },
      {
        heading: '4. Perhitungan Biaya Produksi (HPP, Harga Jual & Laba)',
        visualKey: 'hpp',
        body:
          'Dalam usaha makanan awetan hewani—seperti Telur Asin Rempah kemasan kotak isi 4 butir—kita perlu menghitung harga beli bahan mentah (telur bebek segar), bumbu pengawet alami (garam, bawang, rempah), energi masak/rebus, serta kemasan pelindung agar telur tidak pecah saat distribusi.\n\n• Biaya Tetap: Penyusutan panci/toples rendam/timbangan serta cetak banner mini.\n• Biaya Variabel: Telur bebek segar, garam & rempah alami, gas elpiji perebusan, kotak pelindung isi 4 + tatakan kertas, dan stiker label higienis.\n\nUji simulasi jumlah kotak dan target laba pada kalkulator mini berikut untuk mengetahui HPP per kotak, harga jual wajar, titik impas (BEP), dan proyeksi laba!',
        imageCaption: 'Kalkulator mini HPP dan proyeksi laba telur asin rempah siap santap',
      },
      {
        heading: '5. Pemasaran Langsung (Direct Selling) & Evaluasi Usaha',
        visualKey: 'pemasaran',
        body:
          'Karena makanan hewani sangat mengandalkan kepercayaan, sajikan tampilan kemasan yang bersih, rapi, dan meyakinkan. Saat menawarkan langsung (direct selling), jelaskan keunggulan proses higienis serta daya simpan produkmu!\n\nSaluran direct selling yang efektif:\n• Sistem pre-order ke guru, orang tua, dan warga sekitar untuk lauk praktis di rumah.\n• Pembukaan lapak bazar sekolah dengan sampel kecil (tester) untuk produk siap makan seperti telur asin matang atau dendeng kering.\n• Paket oleh-oleh sehat (kemasan kotak isi 4 atau 6 butir telur asin / pouch dendeng).\n\nEvaluasi jujur dari 3 sisi: Pasar (apakah rasa gurih/asin pas di lidah konsumen dan ada pesanan ulang?), Teknis (apakah produk awet sesuai klaim hari simpan tanpa bau aneh atau kemasan pecah?), dan Keuangan (apakah seluruh biaya penyusutan dan produk rusak ikut dihitung dalam laporan kas?).',
        imageCaption: 'Pemasaran langsung berbasis kepercayaan mutu dan evaluasi usaha pangan hewani',
      },
    ],
    keyConcepts: [
      { term: 'Bahan Hewani', definition: 'Bahan pangan berasal dari hewan seperti ikan, daging, telur, dan susu yang kaya protein namun cepat rusak.' },
      { term: 'Pengawetan Fisik', definition: 'Memperpanjang daya simpan dengan mengatur suhu atau kadar air, seperti pengeringan matahari/oven dan pengasapan.' },
      { term: 'Pengawetan Biologis', definition: 'Pengawetan melalui fermentasi bakteri baik seperti pada pembuatan yoghurt dan keju.' },
      { term: 'Pengawetan Kimiawi Alami', definition: 'Pengawetan menggunakan garam, gula, rempah, atau asam alami yang aman dikonsumsi untuk menghambat bakteri pembusuk.' },
      { term: 'Kontaminasi Silang', definition: 'Perpindahan kuman dari bahan mentah atau alat kotor ke makanan matang yang siap dikonsumsi.' },
      { term: 'Kemasan Food-Grade', definition: 'Wadah atau pembungkus yang aman bersentuhan langsung dengan makanan tanpa melepaskan zat berbahaya.' },
    ],
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 4–5 siswa: bagian seleksi & cuci telur, peracik larutan garam/rempah, perebusan, pengemasan & label, dan pemasar.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal bersama Rp480.000 untuk memproduksi 24 kotak telur asin rempah matang (isi 4 butir per kotak).' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Telur bebek segar pilihan (96 butir), garam dapur murni, bawang putih/rempah, air bersih, kotak food-grade, dan stiker label.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Toples kaca/wadah rendam bertutup, kompor, panci besar, tirisan, lap bersih, serta APD (celemek & sarung tangan).' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Seleksi & cuci bersih → rendam larutan garam/rempah 10–14 hari → cuci & rebus matang → dinginkan → kemas & beri label.' },
      { key: 'Market', label: 'Pasar', detail: 'Guru, staf sekolah, keluarga siswa, tetangga, serta warung makan atau koperasi di sekitar Buay Bahuga.' },
    ],
    productionSteps: [
      { step: 1, title: 'Seleksi & Pembersihan Bahan', detail: 'Pilih telur bebek segar (tidak retak, tenggelam saat diuji di air) lalu cuci bersih kotorannya dan tiriskan.', k3Note: 'Cuci tangan dengan sabun sebelum dan sesudah memegang telur mentah.' },
      { step: 2, title: 'Proses Pengawetan (Penggaraman)', detail: 'Rendam telur dalam larutan air garam jenuh & rempah (bawang/cabai/daun salam) selama 10–14 hari di wadah tertutup.', k3Note: 'Pastikan wadah tertutup rapat dan diletakkan di tempat teduh bersih.' },
      { step: 3, title: 'Pemasakan / Perebusan Higienis', detail: 'Bilas telur lalu rebus suhu sedang ±45–60 menit agar kuning telur masir sempurna dan bebas bakteri.', k3Note: 'Hati-hati uap air mendidih; gunakan sarung tangan kain kering saat mengangkat.' },
      { step: 4, title: 'Pendinginan & Uji Mutu', detail: 'Tiriskan dan biarkan benar-benar dingin kering di suhu ruang agar tidak berembun saat dikemas.', k3Note: 'Pisahkan alat matang dari wadah bahan mentah (cegah kontaminasi silang).' },
      { step: 5, title: 'Pengemasan Aman & Labeling', detail: 'Susun 4 butir per kotak kokoh beralas pelindung, tempel stiker komposisi, tanggal produksi, dan saran simpan.', k3Note: 'Wajib gunakan sarung tangan plastik food-grade selama mengemas.' },
    ],
    hppData: {
      unitLabel: 'kotak (isi 4)',
      batchSize: 24,
      fixedCost: 96000,
      variableCostPerUnit: 16000,
      marginPerUnit: 8000,
      breakdown: [
        { item: 'Penyusutan toples rendam, panci & alat masak', amount: 66000, category: 'Tetap' },
        { item: 'Cetak stiker promo & display tester', amount: 30000, category: 'Tetap' },
        { item: 'Telur bebek segar pilihan (96 butir)', amount: 264000, category: 'Variabel' },
        { item: 'Garam murni, bawang, cabai & rempah', amount: 36000, category: 'Variabel' },
        { item: 'Gas elpiji perebusan proporsional', amount: 24000, category: 'Variabel' },
        { item: 'Kotak mika/kraft isi 4 & stiker label higienis', amount: 60000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Pre-order lauk praktis keluarga ke guru, staf TU, dan orang tua siswa.',
        'Stan bazar sekolah dengan tester potongan telur asin matang untuk meyakinkan rasa masir.',
        'Paket hemat 2 kotak untuk oleh-oleh keluarga atau hidangan acara bersama.',
        'Tawarkan pasokan mingguan kecil ke koperasi sekolah atau warung makan sekitar.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah kotak terjual & tingkat repeat order', target: '≥ 85% stok terjual dalam 4 hari dengan testimoni rasa tidak terlalu asin.' },
        { aspect: 'Teknis', indicator: 'Kualitas kuning telur, daya simpan & keamanan kotak', target: 'Tidak ada telur retak saat diantar dan tetap segar sesuai tanggal baik digunakan.' },
        { aspect: 'Keuangan', indicator: 'Akurasi HPP & pencatatan kas penjualan', target: 'Seluruh biaya bahan/risiko pecah tercatat dan target laba tercapai.' },
      ],
    },
    workedExample:
      'Studi Kasus Kelompok Boga X-8 — "Telur Asin Rempah Siap Santap (Kotak Isi 4)":\n• Target produksi: 24 kotak.\n• Biaya tetap = Rp96.000.\n• Biaya variabel = 24 × Rp16.000 = Rp384.000.\n• Total biaya produksi = Rp96.000 + Rp384.000 = Rp480.000.\n• HPP per kotak = Rp480.000 ÷ 24 = Rp20.000.\n• Margin laba ditetapkan Rp8.000/kotak → Harga Jual = Rp28.000/kotak.\n• Titik Impas (BEP unit) = Rp480.000 ÷ Rp28.000 ≈ 17,14 → minimal 18 kotak terjual agar balik modal.\n• Proyeksi laba bila semua 24 kotak terjual = (24 × Rp28.000) − Rp480.000 = Rp192.000.',
    reflectionQuestions: [
      'Kelompokkan contoh produk berikut berdasarkan prinsip pengawetannya (fisik, biologis, atau kimiawi alami): ikan asap, yoghurt, telur asin, dendeng kering!',
      'Mengapa kita wajib memisahkan talenan bahan hewani mentah dari talenan makanan matang?',
      'Sebutkan 3 fungsi penting kemasan food-grade pada proses distribusi makanan awetan hewani!',
    ],
    practiceTask:
      'Pilih 1 bahan baku hewani lokal (ikan, daging, telur, atau susu), tentukan 1 produk awetan dan prinsip pengawetannya, lalu rancang label kemasan higienis beserta estimasi HPP untuk 12 kemasan.',
  },
];
