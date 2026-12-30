import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Kelas XII Semester Ganjil
 * Mata Pelajaran: Prakarya dan Kewirausahaan (PKWU)
 * Kelas XII · Fase F · Semester Ganjil · SMAN 2 Buay Bahuga
 *
 * Alur Inti Kewirausahaan Kelas XII (4 Tahapan Utama):
 * 1. Observasi & Eksplorasi Peluang Usaha (pasar lokal, bahan baku setempat, SWOT)
 * 2. Perancangan & Perencanaan Usaha (sketsa, rasionalisasi teknis, prototype, proposal, 6M)
 * 3. Produksi, Pengemasan 3 Lapis (Primer · Sekunder · Tersier + Label), & Biaya (Bahan Baku + Tenaga Kerja + Overhead, BEP)
 * 4. Pemasaran, Promosi (Cetak & Digital), Konsinyasi (Titip Jual), & Evaluasi Kelayakan Usaha
 */
export const PKWU_KELAS_XII_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. KERAJINAN — Wirausaha Produk Kerajinan untuk Pasar Lokal (XII Ganjil)
  // =========================================================================
  {
    id: 'ba-pkwu-xii-ganjil-buku-kerajinan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 17,
    chapterLabel: 'Buku 1 · Kerajinan XII (Ganjil)',
    title: 'Wirausaha Produk Kerajinan untuk Pasar Lokal yang Siap Bersaing',
    bookField: 'Kerajinan',
    bookGrade: 'XII',
    bookTheme: 'Produk Kerajinan untuk Pasar Lokal',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Merintis usaha kerajinan fungsional & hias dari material lokal (kayu, serat, logam, plastik, kain) lengkap dengan proposal, kemasan 3 lapis, BEP, dan konsinyasi.',
    coverKey: 'kerajinan_xii_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 55,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XII',
    learningObjectives: [
      'Menganalisis kebutuhan konsumen pasar lokal, potensi bahan baku setempat, serta menyusun matriks analisis SWOT.',
      'Merancang desain produk kerajinan (sketsa, rasionalisasi teknis, prototyping) dan menyusun proposal usaha lengkap dengan 6M.',
      'Melaksanakan tahapan produksi (pembahanan, pembentukan, perakitan, finishing) berstandar K3 serta kemasan 3 lapis berlabel.',
      'Menghitung total biaya produksi (bahan baku + tenaga kerja + overhead), HPP, margin laba, dan BEP secara tepat.',
      'Menjalankan promosi cetak & digital, sistem penjualan langsung maupun konsinyasi (titip jual), serta evaluasi kelayakan usaha.',
    ],
    summary:
      'Memasuki kelas XII, kamu bukan sekadar membuat karya untuk nilai praktik—kamu belajar merintis usaha kerajinan nyata untuk pasar lokal di sekitar Way Kanan dan daerahmu! Mulai dari membaca kebutuhan rumah tangga, kantor, atau kafe setempat hingga memilih bahan lokal seperti kayu, serat alam, logam, kain, atau plastik daur ulang. Buku ini memandumu langkah demi langkah dari observasi peluang, pembuatan proposal dan prototipe, pengemasan 3 lapis, perhitungan biaya lengkap, sampai titip jual (konsinyasi) ke toko mitra.',
    sections: [
      {
        heading: '1. Observasi & Eksplorasi Peluang Usaha Pasar Lokal',
        visualKey: 'wirausaha',
        body:
          'Pasar lokal adalah segmen konsumen terdekat di lingkungan sekolah, rumah tangga, warung kopi, kantor desa, hingga toko oleh-oleh di sekitar Buay Bahuga. Produk kerajinan yang paling cepat laku adalah produk yang menjawab kebutuhan nyata—bisa bersifat fungsional (baki saji, tempat tisu, keranjang serbaguna, lampu meja) maupun hias (hiasan dinding kayu, makrame, vas serat alam).\n\nSebelum menentukan ide, lakukan observasi singkat:\n• Wawancarai 5–10 calon pembeli lokal tentang produk yang sering dicari tapi sulit ditemukan.\n• Cek ketersediaan bahan baku setempat: potongan kayu mahoni/jati belanda, serat pandan/eceng gondok, logam kuningan/besi ringan, kain tenun/perca, atau plastik daur ulang.\n• Petakan Kekuatan, Kelemahan, Peluang, dan Ancaman menggunakan analisis SWOT agar usahamu realistis.',
        highlights: [
          'Fokus Kebutuhan Pasar Lokal & Komunitas Terdekat',
          'Material Lokal: Kayu, Serat, Logam, Kain & Plastik',
          'Produk Fungsional & Hias Bernilai Tambah',
          'Riset Mini Kebutuhan Konsumen Setempat',
          'Analisis SWOT Jujur Sebelum Produksi',
        ],
        imageCaption: 'Sikap wirausaha dan pemetaan peluang pasar lokal untuk kerajinan kelas XII',
      },
      {
        heading: '2. Perancangan, Prototype & Proposal Perencanaan Usaha (6M)',
        visualKey: '6m',
        body:
          'Rancangan produk kerajinan yang matang melewati tiga tahap desain: (1) Sketsa ide beberapa alternatif bentuk, (2) Rasionalisasi teknis (memastikan ukuran ergonomis, sambungan kuat, dan bahan mudah didapat), serta (3) Prototyping / studi model berskala 1:1 untuk diuji langsung.\n\nSetelah prototipe disetujui tim, tuangkan rencana ke dalam Proposal Usaha yang memuat latar belakang, profil tim, administrasi perizinan sederhana, target modal, jadwal kerja, serta pemetaan sumber daya 6M berikut ini.',
        imageCaption: 'Pemetaan sumber daya 6M sebagai isi inti proposal perencanaan usaha kerajinan',
      },
      {
        heading: '3. Produksi Berstandar K3 & Pengemasan 3 Lapis',
        visualKey: 'produksi_k3',
        body:
          'Proses produksi kerajinan profesional dibagi empat tahapan baku: Pembahanan (memilih, mengeringkan, dan memotong bahan), Pembentukan (menghaluskan, mengukir, atau menganyam), Perakitan (menggabungkan komponen utama dan aksesoris), serta Finishing (pengamplasan halus, pewarnaan, atau pelapisan vernis food-safe). Seluruh tahap wajib mematuhi prinsip Kesehatan dan Keselamatan Kerja (K3).\n\nAgar produk aman dikirim ke toko mitra maupun luar kecamatan, gunakan sistem kemasan 3 lapis lengkap dengan label identitas usaha (nama produk, ukuran, bahan, cara rawat, nama produsen, dan kontak).',
        imageCaption: 'Alur produksi kerajinan pasar lokal dan sistem pengemasan 3 lapis',
      },
      {
        heading: '4. Penghitungan Biaya Produksi, Harga Jual & BEP',
        visualKey: 'hpp',
        body:
          'Pada jenjang kelas XII, biaya produksi dihitung secara utuh dari tiga komponen utama:\n• Biaya Bahan Baku (kayu, gagang kuningan, vernis, lem).\n• Biaya Tenaga Kerja (upah perakitan dan finishing per unit/batch).\n• Biaya Overhead (listrik bengkel, amplas habis pakai, transportasi belanja, serta kemasan).\n\nDari total biaya tersebut kamu mendapatkan HPP per unit, menambahkan margin keuntungan wajar untuk menentukan Harga Jual, lalu menguji keamanan usaha dengan rumus titik impas:\nBEP (unit) = Biaya Tetap ÷ (Harga Jual per unit − Biaya Variabel per unit)',
        imageCaption: 'Simulasi interaktif biaya bahan baku, tenaga kerja, overhead, dan BEP kerajinan',
      },
      {
        heading: '5. Promosi, Penjualan Konsinyasi & Evaluasi Kelayakan',
        visualKey: 'pemasaran',
        body:
          'Gunakan kombinasi promosi cetak (brosur, kartu nama, katalog mini di meja kafe) dan digital/media sosial (foto estetis pencahayaan alami, video proses pembuatan reels/TikTok, status WhatsApp Bisnis).\n\nSelain penjualan langsung, kerajinan pasar lokal sangat cocok dipasarkan lewat sistem konsinyasi (titip jual): produk dititipkan ke toko dekorasi, koperasi sekolah, atau kedai kopi dengan nota serah terima dan kesepakatan komisi (misalnya 15–20%). Lakukan evaluasi kelayakan secara berkala dan susun laporan usaha lengkap!',
        imageCaption: 'Saluran promosi cetak–digital, sistem konsinyasi, dan panduan laporan usaha',
      },
    ],
    packagingLevels: {
      primer: 'Kertas tisu pelindung & plastik wrap/bubble wrap tipis yang melekat langsung menjaga permukaan kayu agar tidak tergores.',
      sekunder: 'Kotak karton kraft berjendela atau sleeve kardus untuk satu unit baki beserta kartu ucapan & petunjuk perawatan.',
      tersier: 'Kardus master bergelombang tebal berisi 10 kotak sekunder dengan sekat pengaman untuk distribusi ke toko konsinyasi.',
      labelInfo: 'Nama merek & produk, dimensi, jenis material, petunjuk perawatan kayu, logo usaha siswa, kontak WhatsApp & akun IG.',
    },
    keyConcepts: [
      { term: 'Pasar Lokal', definition: 'Kelompok konsumen di wilayah sekitar sekolah/daerah yang menjadi sasaran utama penjualan produk kerajinan.' },
      { term: 'Rasionalisasi Teknis', definition: 'Evaluasi sketsa untuk memastikan bentuk, sambungan, bahan, dan biaya benar-benar realistis untuk diproduksi.' },
      { term: 'Prototyping (Studi Model)', definition: 'Pembuatan contoh produk awal untuk menguji kenyamanan, kekuatan, dan daya tarik sebelum produksi massal.' },
      { term: 'Biaya Overhead', definition: 'Biaya pendukung di luar bahan baku dan upah langsung, seperti listrik, penyusutan alat, amplas, dan kemasan.' },
      { term: 'Kemasan 3 Lapis', definition: 'Sistem proteksi produk terdiri atas kemasan primer (langsung), sekunder (satuan/kelompok kecil), dan tersier (distribusi).' },
      { term: 'Konsinyasi (Titip Jual)', definition: 'Kerja sama menitipkan produk di toko mitra; pembayaran diterima sesuai jumlah barang terjual setelah dipotong komisi.' },
    ],
    swotData: {
      strength: [
        'Material kayu lokal dan serat alam mudah diperoleh dengan tekstur unik alami.',
        'Desain baki multifungsi cocok dipakai rumah tangga, kafe, maupun hantaran acara.',
      ],
      weakness: [
        'Waktu finishing dan pengeringan vernis relatif lebih lama saat musim hujan.',
        'Peralatan bengkel sekolah terbatas sehingga kapasitas per minggu belum besar.',
      ],
      opportunity: [
        'Bertumbuhnya kafe lokal, acara hajatan, dan kado kantor yang menyukai produk kerajinan kayu.',
        'Peluang kerja sama konsinyasi dengan koperasi sekolah dan toko oleh-oleh Way Kanan.',
      ],
      threat: [
        'Persaingan harga dengan baki plastik pabrikasi yang dijual murah.',
        'Perubahan cuaca lembap berisiko membuat kayu melengkung bila kurang kering.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: perancang & prototipe, operator potong/amplas, perakit/finishing, pengemas & QC, serta admin pemasaran.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal awal Rp900.000 per batch 20 unit dari patungan kelompok yang dicatat pada kas proposal usaha.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Papan kayu lokal kering, gagang kuningan/besi ringan, lem kayu, vernis water-based food-safe, dan bahan kemasan 3 lapis.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Gergaji, mesin amplas/kertas amplas, bor tangan, obeng, klem penjepit, kuas halus, serta perlengkapan APD.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Observasi & SWOT → sketsa & prototipe → pembahanan → pembentukan → perakitan → finishing → kemasan 3 lapis.' },
      { key: 'Market', label: 'Pasar', detail: 'Ibu rumah tangga, guru, kafe lokal, pemesan suvenir, serta mitra toko konsinyasi di tingkat kecamatan.' },
    ],
    productionSteps: [
      { step: 1, title: 'Pembahanan & Seleksi Material', detail: 'Pilih papan kayu kering bebas retak, ukur sesuai pola prototipe, lalu potong dengan toleransi rapi.', k3Note: 'Gunakan kacamata pelindung dan masker debu saat menggergaji kayu.' },
      { step: 2, title: 'Pembentukan & Penghalusan', detail: 'Bentuk sudut ergonomis, haluskan permukaan dengan amplas bertahap (grit 120 hingga 400), dan buat lubang gagang.', k3Note: 'Gunakan sarung tangan kerja dan pastikan sirkulasi udara bengkel lancar.' },
      { step: 3, title: 'Perakitan Komponen', detail: 'Rekatkan rangka alas dan dinding baki memakai lem kuat serta klem hingga siku 90°, lalu pasang gagang logam.', k3Note: 'Periksa kestabilan penjepit/klem agar kayu tidak tergelincir saat dibor.' },
      { step: 4, title: 'Finishing & Uji Kualitas', detail: 'Oleskan 2 lapis vernis food-safe, keringkan sempurna, lalu uji kekuatan saat menahan gelas/piring saji.', k3Note: 'Hindari kontak kulit langsung; gunakan masker di area berventilasi.' },
      { step: 5, title: 'Pengemasan 3 Lapis & Pelabelan', detail: 'Bungkus kertas pelindung (primer), masukkan dus kraft + kartu rawat (sekunder), dan susun ke karton master (tersier).', k3Note: 'Rapikan serpihan kayu, paku/sekrup sisa, dan bersihkan meja kerja.' },
    ],
    hppData: {
      unitLabel: 'unit baki kayu',
      batchSize: 20,
      fixedCost: 200000,
      variableCostPerUnit: 35000,
      marginPerUnit: 20000,
      breakdown: [
        { item: 'Penyusutan gergaji, bor, klem & alat ukur', amount: 120000, category: 'Tetap' },
        { item: 'Administrasi proposal, banner & display pameran', amount: 80000, category: 'Tetap' },
        { item: 'Bahan baku (kayu lokal, gagang logam, lem & vernis)', amount: 420000, category: 'Variabel' },
        { item: 'Biaya tenaga kerja (perakitan & finishing 20 unit)', amount: 160000, category: 'Variabel' },
        { item: 'Overhead (listrik, amplas habis pakai & kemasan 3 lapis)', amount: 120000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Promosi cetak: katalog mini & brosur untuk guru, staf kantor, dan pemilik kafe di sekitar sekolah.',
        'Promosi digital: foto estetis & video proses pengerjaan di Instagram, TikTok, dan WhatsApp Bisnis.',
        'Penjualan langsung di bazar sekolah, pameran karya kelas XII, serta sistem pre-order kustom grafir nama.',
        'Sistem konsinyasi (titip jual) di toko dekorasi rumah/koperasi dengan nota stok dan komisi 15%.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Unit terjual & perputaran toko konsinyasi', target: '≥ 16 dari 20 unit terjual per batch; minimal 2 toko mitra aktif.' },
        { aspect: 'Teknis', indicator: 'Kerapian sambungan, kelembapan kayu & kemasan', target: '0 produk cacat atau lecet selama pengiriman tersier.' },
        { aspect: 'Keuangan', indicator: 'Pelampauan BEP & kelengkapan nota konsinyasi', target: 'Melampaui BEP 7 unit dengan laba bersih Rp400.000/batch.' },
      ],
    },
    reportChecklist: [
      'Ringkasan Eksekutif & Profil Usaha (nama merek, visi, struktur tim)',
      'Hasil Observasi Pasar Lokal & Matriks SWOT',
      'Desain Produk (sketsa, rasionalisasi teknis, dan foto prototipe)',
      'Perencanaan Sumber Daya 6M & Administrasi Sederhana',
      'Laporan Produksi, K3 & Desain Kemasan 3 Lapis + Label',
      'Rincian Biaya (Bahan Baku + Tenaga Kerja + Overhead), HPP & BEP',
      'Bukti Promosi, Surat Perjanjian Konsinyasi & Evaluasi Kelayakan Usaha',
    ],
    workedExample:
      'Studi Kasus Kelompok XII-1 — "Baki Kayu Saji Gagang Kuningan (Pasar Lokal)":\n• Target produksi: 20 unit.\n• Biaya Tetap (FC) = Rp200.000.\n• Total Biaya Variabel (Bahan Baku Rp420.000 + Tenaga Kerja Rp160.000 + Overhead & Kemasan Rp120.000) = Rp700.000 → VC/unit = Rp35.000.\n• Total Biaya Produksi = Rp200.000 + Rp700.000 = Rp900.000 → HPP/unit = Rp45.000.\n• Harga Jual (P) ditetapkan Rp65.000/unit (margin Rp20.000).\n• BEP Unit = Rp200.000 ÷ (Rp65.000 − Rp35.000) = Rp200.000 ÷ Rp30.000 = 6,67 → minimal 7 unit terjual!\n• Jika 20 unit terjual habis, laba bersih = (20 × Rp65.000) − Rp900.000 = Rp400.000.',
    reflectionQuestions: [
      'Mengapa observasi kebutuhan pasar lokal dan pembuatan prototipe penting dilakukan sebelum memproduksi banyak unit?',
      'Jelaskan fungsi masing-masing kemasan primer, sekunder, dan tersier pada produk kerajinan kayu!',
      'Hitung berapa minimal unit yang harus terjual (BEP) bila Biaya Tetap Rp240.000, Biaya Variabel Rp30.000/unit, dan Harga Jual Rp60.000/unit!',
    ],
    practiceTask:
      'Susun ringkasan Proposal Usaha Kerajinan Pasar Lokal (1 produk pilihanmu dari kayu, serat, logam, kain, atau plastik): sertakan sketsa produk, SWOT, konsep kemasan 3 lapis berlabel, simulasi biaya lengkap (bahan baku + tenaga kerja + overhead), serta rencana 1 lokasi titip jual (konsinyasi).',
  },

  // =========================================================================
  // 2. REKAYASA — Wirausaha Jasa Profesi dan Profesionalisme (XII Ganjil)
  // =========================================================================
  {
    id: 'ba-pkwu-xii-ganjil-buku-rekayasa',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 18,
    chapterLabel: 'Buku 2 · Rekayasa XII (Ganjil)',
    title: 'Wirausaha Jasa Profesi dan Profesionalisme Berbasis Teknologi',
    bookField: 'Rekayasa',
    bookGrade: 'XII',
    bookTheme: 'Jasa Profesi dan Profesionalisme',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Membangun usaha jasa teknis (servis elektronik, perakitan PC, desain grafis, instalasi TTG) berstandar SOP, etika profesi, proposal usaha, dan perhitungan BEP.',
    coverKey: 'rekayasa_xii_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 55,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XII',
    learningObjectives: [
      'Mengidentifikasi peluang usaha jasa profesi & rekayasa di lingkungan sekitar lengkap dengan analisis SWOT.',
      'Merancang SOP layanan, skema alur kerja/prototipe solusi, dan proposal perencanaan usaha berbasis 6M.',
      'Menerapkan etika kerja, profesionalisme, K3 kelistrikan, serta kemasan serah-terima dokumen/unit 3 lapis.',
      'Menghitung biaya layanan (bahan habis pakai + tenaga kerja teknisi + overhead), HPP, tarif jasa, dan BEP.',
      'Menyusun strategi promosi cetak/digital, kemitraan rujukan (konsinyasi kupon/agen layanan), serta evaluasi kepuasan pelanggan.',
    ],
    summary:
      'Tidak semua usaha rekayasa harus menjual benda jadi—jasa keahlian justru memiliki margin tinggi dan modal awal lebih ringan! Jasa servis elektronik ringan, perawatan/perakitan komputer, instalasi jaringan & teknologi tepat guna (TTG), hingga desain grafis & dokumentasi digital sangat dibutuhkan sekolah, UMKM, dan warga sekitar. Buku ini mengajarkan cara mengemas keahlianmu menjadi usaha jasa profesi yang terpercaya, berstandar SOP, aman secara K3, dan menguntungkan.',
    sections: [
      {
        heading: '1. Observasi Peluang Jasa Profesi & Analisis SWOT',
        visualKey: 'wirausaha',
        body:
          'Peluang jasa profesi lahir dari masalah teknis yang sering dialami warga sekitar: laptop lemot sebelum ujian, kipas/lampu mati di rumah, UMKM yang butuh desain kemasan/menu digital, atau kebutuhan instalasi alat tepat guna (seperti pengatur waktu lampu otomatis).\n\nKunci utama usaha jasa bukanlah sekadar "bisa memperbaiki", melainkan PROFESIONALISME:\n• Kompetensi teknis yang jujur dan terus diasah.\n• Tepat waktu sesuai estimasi pengerjaan.\n• Transparan soal tarif dan pergantian komponen.\n• Sopan, komunikatif, serta menjaga kerahasiaan data pelanggan.',
        highlights: [
          'Servis Elektronik & Perawatan Laptop/PC',
          'Desain Grafis & Kebutuhan Digital UMKM',
          'Instalasi Teknologi Tepat Guna (TTG)',
          'Standar SOP, Jujur & Tepat Waktu',
          'Analisis SWOT Layanan Jasa Lokal',
        ],
        imageCaption: 'Lima pilar karakter wirausaha jasa profesi dan standar profesionalisme',
      },
      {
        heading: '2. Perancangan SOP, Prototyping Solusi & Proposal Usaha (6M)',
        visualKey: '6m',
        body:
          'Dalam bisnis jasa, "desain produk" berbentuk Standar Operasional Prosedur (SOP) layanan dan contoh portofolio (mock-up desain atau demo perakitan). Buatlah formulir penerimaan unit (ticketing), estimasi biaya awal, tanda tangan persetujuan pelanggan, serta bukti uji fungsi.\n\nMasukkan seluruh alur tersebut ke Proposal Usaha lengkap dengan perhitungan modal peralatan dan pemetaan sumber daya 6M agar timmu siap melayani pelanggan pertama dengan rapi.',
        imageCaption: 'Peta sumber daya 6M untuk operasional usaha jasa profesi rekayasa',
      },
      {
        heading: '3. Alur Layanan Berstandar K3 & Serah Terima 3 Lapis',
        visualKey: 'produksi_k3',
        body:
          'Tahapan pengerjaan jasa teknis terdiri dari: (1) Penerimaan & diagnosis awal, (2) Estimasi biaya & persetujuan pelanggan, (3) Eksekusi servis/perakitan/desain sesuai SOP, (4) Quality Control & uji beban, serta (5) Serah terima lengkap dengan nota dan garansi servis.\n\nKeselamatan Kerja (K3) kelistrikan adalah harga mati! Dan meski berupa jasa, pengemasan serah-terima 3 lapis tetap berlaku untuk menjaga perangkat pelanggan maupun hasil cetak/file tetap aman, bersih, dan terkesan profesional.',
        imageCaption: 'SOP pengerjaan jasa teknis, K3 kelistrikan, dan standar pengemasan serah terima',
      },
      {
        heading: '4. Perhitungan Biaya Jasa, Tarif Layanan & BEP',
        visualKey: 'hpp',
        body:
          'Banyak teknisi pemula merugi karena lupa menghitung waktu kerja dan biaya pendukung! Tetapkan tarif secara terukur dari:\n• Biaya Bahan/Suku Cadang Habis Pakai (thermal paste, timah solder, cleaner, tinta/kertas).\n• Biaya Tenaga Kerja Teknisi (nilai jam kerja keahlian per paket layanan).\n• Biaya Overhead (listrik, internet cloud, sewa/penyusutan toolkit, map invoice & kemasan antar).\n\nGunakan simulasi di bawah untuk mengetahui berapa paket layanan minimal agar usaha mencapai BEP (Biaya Tetap ÷ (Tarif Jasa − Biaya Variabel/paket)).',
        imageCaption: 'Simulasi interaktif tarif paket layanan jasa, biaya overhead, dan BEP',
      },
      {
        heading: '5. Promosi, Kemitraan Agen/Konsinyasi & Evaluasi',
        visualKey: 'pemasaran',
        body:
          'Kepercayaan adalah aset terbesar bisnis jasa. Gunakan promosi cetak (kartu nama teknisi, stiker nomor layanan di meja sekolah/kantor) dan digital (portofolio before–after, ulasan pelanggan asli di Google Business/WhatsApp Bisnis, edukasi tips perawatan gratis di media sosial).\n\nSistem konsinyasi dalam jasa dapat diterapkan lewat titip kupon/voucher layanan atau kerja sama drop-point di toko ATK/konter pulsa mitra dengan komisi per order masuk. Evaluasi kepuasan pelanggan dan susun laporan kegiatan usaha!',
        imageCaption: 'Strategi promosi berbasis kepercayaan, drop-point mitra, dan evaluasi layanan',
      },
    ],
    packagingLevels: {
      primer: 'Sarung antistatik (ESD bag) / plastik pelindung komponen & map transparan berisi lembar laporan diagnosis serta kartu garansi.',
      sekunder: 'Bubble wrap pelindung unit laptop/perangkat elektronik & sleeve kraft berlogo bengkel siswa untuk serah terima aman.',
      tersier: 'Kotak karton kokoh berlapis busa sudut bila perangkat atau alat TTG dikirim/diantar ke lokasi pelanggan luar sekolah.',
      labelInfo: 'Nomor tiket layanan, nama pemilik, daftar tindakan/spare part, masa garansi (mis. 14–30 hari), kontak teknisi & QR ulasan.',
    },
    keyConcepts: [
      { term: 'Jasa Profesi', definition: 'Usaha berbasis keahlian teknis, pengetahuan, dan keterampilan khusus yang menghasilkan solusi bernilai bagi pelanggan.' },
      { term: 'Profesionalisme', definition: 'Sikap kerja konsisten yang mengutamakan mutu, SOP, kejujuran tarif, ketepatan waktu, dan tanggung jawab.' },
      { term: 'SOP Layanan', definition: 'Prosedur tertulis berurutan mulai dari penerimaan pesanan, pengerjaan, uji mutu, hingga serah terima bergaransi.' },
      { term: 'SLA (Service Level Agreement)', definition: 'Janji standar waktu pengerjaan dan cakupan garansi yang disepakati bersama pelanggan sejak awal.' },
      { term: 'K3 Kelistrikan & ESD', definition: 'Prosedur kerja aman dari sengatan listrik, panas solder, serta pelepasan listrik statis (ESD) yang bisa merusak komponen.' },
      { term: 'Drop-Point Mitra', definition: 'Penerapan sistem konsinyasi/titip terima order jasa melalui toko mitra dengan bagi hasil per transaksi.' },
    ],
    swotData: {
      strength: [
        'Keterampilan servis ringan, instalasi perangkat lunak, dan desain grafis dikuasai tim.',
        'Modal kerja relatif ringan karena tidak menumpuk stok barang jadi.',
      ],
      weakness: [
        'Jam operasional terbatas di luar jam pelajaran sekolah.',
        'Perbaikan tingkat kerusakan berat (IC/motherboard) belum dapat ditangani mandiri.',
      ],
      opportunity: [
        'Banyak pelajar, guru, dan UMKM lokal membutuhkan jasa perawatan laptop & desain promosi cepat.',
        'Peluang kerja sama perawatan berkala lab sekolah atau toko mitra sekitar.',
      ],
      threat: [
        'Persaingan dengan konter servis besar yang sudah memiliki stok suku cadang lengkap.',
        'Risiko keluhan pelanggan bila estimasi waktu atau kualitas garansi tidak dijaga.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 4 siswa: koordinator & front office, teknisi hardware/TTG, spesialis software/desain, serta QC & keuangan.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal awal Rp800.000 untuk melengkapi toolkit, bahan habis pakai, serta materi cetak invoice & banner.' },
      { key: 'Material', label: 'Bahan Habis Pakai', detail: 'Thermal paste, contact cleaner, timah solder, kabel tis, stiker segel garansi, serta map & kemasan ESD.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Set obeng presisi, multimeter, solder/blower aman, gelang antistatik, flashdisk diagnostik, dan laptop kerja.' },
      { key: 'Method', label: 'Metode (SOP)', detail: 'Ticketing → diagnosis & estimasi → pengerjaan berstandar K3 → QC & uji fungsi → serah terima bergaransi.' },
      { key: 'Market', label: 'Pasar', detail: 'Warga sekolah (guru/siswa), perkantoran desa, UMKM lokal, dan pelanggan rumah tangga sekitar Buay Bahuga.' },
    ],
    productionSteps: [
      { step: 1, title: 'Penerimaan & Diagnosis Awal', detail: 'Catat kondisi awal unit/kebutuhan desain pada lembar tiket, foto fisik perangkat, dan tentukan akar masalah.', k3Note: 'Jaga kerahasiaan file/data pelanggan serta cabut arus listrik sebelum pengecekan.' },
      { step: 2, title: 'Rasionalisasi Biaya & Persetujuan', detail: 'Sampaikan estimasi waktu, rincian tarif jasa, dan opsi suku cadang secara transparan sebelum mulai dikerjakan.', k3Note: 'Dokumentasikan persetujuan tertulis agar tidak timbul sengketa biaya.' },
      { step: 3, title: 'Eksekusi Layanan Sesuai SOP', detail: 'Lakukan pembersihan/perakitan/instalasi/desain sesuai alur standar tanpa melompati tahapan keselamatan.', k3Note: 'Pakai gelang antistatik (ESD), matikan daya utama, dan waspadai ujung solder panas.' },
      { step: 4, title: 'Uji Fungsi & Quality Control', detail: 'Uji suhu kerja, kestabilan daya, kelancaran software, atau ketajaman hasil cetak desain sebelum diserahkan.', k3Note: 'Pastikan baut/casing terpasang rapat dan tidak ada kabel terbuka atau berpotensi korsleting.' },
      { step: 5, title: 'Serah Terima 3 Lapis & Garansi', detail: 'Serahkan perangkat lengkap dengan invoice, stiker segel, panduan pemakaian, dan kartu garansi resmi tim.', k3Note: 'Bersihkan meja kerja dan pilah limbah elektronik/sisa komponen secara aman.' },
    ],
    hppData: {
      unitLabel: 'paket layanan',
      batchSize: 20,
      fixedCost: 300000,
      variableCostPerUnit: 25000,
      marginPerUnit: 25000,
      breakdown: [
        { item: 'Penyusutan toolkit obeng presisi, multimeter & solder', amount: 180000, category: 'Tetap' },
        { item: 'Cetak banner, kartu nama, formulir SOP & administrasi', amount: 120000, category: 'Tetap' },
        { item: 'Bahan habis pakai (pasta termal, cleaner, timah, segel)', amount: 220000, category: 'Variabel' },
        { item: 'Biaya tenaga kerja teknisi (20 paket layanan)', amount: 180000, category: 'Variabel' },
        { item: 'Overhead (listrik, internet cloud, invoice & kemasan 3 lapis)', amount: 100000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Promosi cetak: kartu nama, poster SOP & daftar tarif transparan di mading sekolah serta kantor desa.',
        'Promosi digital: konten tips merawat laptop/desain UMKM di Instagram, TikTok, dan status WhatsApp.',
        'Program paket hemat perawatan berkala untuk guru, lab sekolah, dan pemilik usaha lokal.',
        'Kemitraan drop-point / titip voucher layanan di toko ATK & konter sekitar dengan komisi 10–15% per order.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah order & tingkat kepuasan pelanggan', target: '≥ 18 dari 20 paket terlayani dengan rating kepuasan ≥ 4,5/5.' },
        { aspect: 'Teknis', indicator: 'Ketepatan SLA waktu & rasio klaim ulang', target: '≥ 95% tepat waktu dan klaim garansi ulang < 5%.' },
        { aspect: 'Keuangan', indicator: 'Pelampauan BEP & arus kas transparan', target: 'Melampaui BEP 8 paket dengan laba bersih Rp500.000/siklus.' },
      ],
    },
    reportChecklist: [
      'Profil Usaha Jasa, Bidang Keahlian & Kode Etik Profesi Tim',
      'Hasil Observasi Kebutuhan Pasar & Analisis SWOT',
      'SOP Layanan, Formulir Ticketing & Contoh Portofolio/Prototipe Solusi',
      'Rencana Sumber Daya 6M, Jadwal Operasional & K3 Kelistrikan',
      'Standar Kemasan Serah Terima 3 Lapis, Invoice & Kartu Garansi',
      'Rincian Biaya (Bahan Habis Pakai + Tenaga Kerja + Overhead), HPP & BEP',
      'Rekap Promosi, Bukti Kemitraan Drop-Point & Survei Kepuasan Pelanggan',
    ],
    workedExample:
      'Studi Kasus Kelompok XII-2 — "Layanan Perawatan Laptop & Desain Kilat":\n• Target bulanan: 20 paket layanan.\n• Biaya Tetap (FC) = Rp300.000.\n• Biaya Variabel Total (Bahan habis pakai Rp220.000 + Tenaga kerja teknisi Rp180.000 + Overhead & kemasan Rp100.000) = Rp500.000 → VC/paket = Rp25.000.\n• Total Biaya = Rp300.000 + Rp500.000 = Rp800.000 → HPP/paket = Rp40.000.\n• Tarif Jasa (P) ditetapkan Rp65.000/paket (margin Rp25.000).\n• BEP = Rp300.000 ÷ (Rp65.000 − Rp25.000) = Rp300.000 ÷ Rp40.000 = 7,5 → minimal 8 paket!\n• Laba bersih jika 20 paket terpenuhi = (20 × Rp65.000) − Rp800.000 = Rp500.000.',
    reflectionQuestions: [
      'Mengapa etika profesi, kejujuran tarif, dan kerahasiaan data pelanggan menentukan keberlangsungan usaha jasa?',
      'Sebutkan minimal 3 risiko K3 saat mengerjakan servis elektronik beserta cara pencegahannya!',
      'Hitung BEP bila Biaya Tetap Rp320.000, Biaya Variabel Rp20.000/paket, dan Tarif Jasa Rp60.000/paket!',
    ],
    practiceTask:
      'Rancang 1 ide usaha jasa profesi rekayasa pilihan tim (servis elektronik, perakitan PC, desain grafis, atau instalasi TTG). Buat SOP 5 langkah, kode etik singkat, lembar invoice berlabel garansi, serta simulasi BEP untuk 15 paket layanan.',
  },

  // =========================================================================
  // 3. BUDI DAYA — Wirausaha Produk Budi Daya Unggas Petelur (XII Ganjil)
  // =========================================================================
  {
    id: 'ba-pkwu-xii-ganjil-buku-budidaya',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 19,
    chapterLabel: 'Buku 3 · Budi Daya XII (Ganjil)',
    title: 'Wirausaha Produk Budi Daya Unggas Petelur Siap Pasar',
    bookField: 'Budidaya',
    bookGrade: 'XII',
    bookTheme: 'Budi Daya Unggas Petelur',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Mengelola usaha telur ayam ras, bebek, atau puyuh mulai dari perencanaan kandang, bibit unggul, pakan, biosekuriti, panen, kemasan 3 lapis, hingga konsinyasi.',
    coverKey: 'budidaya_xii_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 55,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XII',
    learningObjectives: [
      'Menganalisis kebutuhan telur di pasar lokal, memilih komoditas unggas petelur (ayam ras, bebek, atau puyuh), dan menyusun SWOT.',
      'Merancang tata letak kandang (sketsa/prototipe), manajemen bibit unggul, serta proposal usaha berbasis sumber daya 6M.',
      'Melaksanakan manajemen pakan, kesehatan/biosekuriti, pemanenan higienis, serta pengemasan telur 3 lapis berlabel.',
      'Menghitung biaya produksi (pakan/bahan baku + tenaga kerja + overhead), HPP per pack, margin laba, dan BEP.',
      'Menjalankan promosi cetak & digital, sistem konsinyasi (titip jual) ke warung/toko sembako, serta evaluasi kelayakan usaha.',
    ],
    summary:
      'Telur adalah sumber protein hewani yang dibeli hampir setiap hari oleh rumah tangga, warung makan, toko kue, dan kantin sekolah! Artinya, permintaan pasar lokal terhadap telur ayam ras, telur bebek, maupun telur puyuh sangat stabil sepanjang tahun. Di buku ini, kamu belajar merancang kandang sehat, memilih bibit unggul, mengatur pakan & biosekuriti harian, memanen telur bebas retak, mengemasnya secara aman dalam 3 lapis, dan memasarkannya secara langsung maupun konsinyasi.',
    sections: [
      {
        heading: '1. Observasi Pasar Telur Lokal & Pemilihan Unggas Petelur',
        visualKey: 'wirausaha',
        body:
          'Bandingkan tiga komoditas unggas petelur populer sebelum memulai usaha:\n• Ayam Ras Petelur: Produksi stabil (±280–300 butir/ekor/tahun), pasar rumah tangga & toko kue sangat luas.\n• Itik / Bebek Petelur: Cocok di wilayah berlahan lembap/dekat sumber air; nilai tambah tinggi bila diolah menjadi telur asin.\n• Burung Puyuh Petelur: Lahan kandang sangat ringkas, cepat mulai bertelur (umur ±45 hari), digemari warung soto/bubur dan katering.\n\nLakukan observasi harga telur di 3 warung terdekat dan susun analisis SWOT agar modal, lokasi kandang, dan target pasar selaras.',
        highlights: [
          'Ayam Ras: Permintaan Harian Sangat Stabil',
          'Bebek Petelur: Potensi Telur Asin Nilai Tambah',
          'Puyuh: Lahan Hemat & Cepat Mulai Produksi',
          'Observasi Harga & Kebutuhan Warung Sekitar',
          'Analisis SWOT Kandang & Pasokan Pakan',
        ],
        imageCaption: 'Sikap wirausaha dan pemilihan jenis unggas petelur sesuai potensi lokal',
      },
      {
        heading: '2. Desain Kandang, Bibit Unggul & Proposal Usaha (6M)',
        visualKey: '6m',
        body:
          'Kandang yang baik tidak harus mahal, tetapi wajib memiliki ventilasi udara lancar, pencahayaan cukup (14–16 jam/hari untuk menjaga rangsangan bertelur), lantai mudah dibersihkan, serta perlindungan dari hujan dan predator.\n\nBuat sketsa/studi model tata letak kandang, pilih bibit unggul (pullet sehat, aktif, mata jernih, bobot seragam, dan riwayat vaksin jelas), lalu susun Proposal Usaha lengkap dengan pemetaan sumber daya 6M.',
        imageCaption: 'Peta pengelolaan sumber daya 6M untuk budi daya unggas petelur',
      },
      {
        heading: '3. Manajemen Pakan, Biosekuriti K3, Panen & Kemasan 3 Lapis',
        visualKey: 'produksi_k3',
        body:
          'Kunci produktivitas telur harian terletak pada disiplin pakan terukur (pagi dan sore), ketersediaan air minum bersih sepanjang waktu, serta biosekuriti ketat untuk mencegah penyakit (sanitasi kandang, penyemprotan desinfektan, karantina unggas sakit, dan cuci tangan/ganti alas kaki petugas).\n\nPanen dilakukan secara lembut setiap pagi dan sore, lalu telur disortir berdasarkan ukuran, kebersihan, dan keutuhan cangkang sebelum masuk ke sistem kemasan 3 lapis antipecah.',
        imageCaption: 'Tahapan pemeliharaan harian, biosekuriti K3, panen, dan kemasan telur aman',
      },
      {
        heading: '4. Penghitungan Biaya Produksi, HPP Telur & BEP',
        visualKey: 'hpp',
        body:
          'Dalam usaha peternakan, sekitar 65–75% biaya variabel berasal dari pakan! Karena itu pencatatan konsumsi pakan harian (Feed Conversion Ratio/FCR) menentukan untung atau ruginya usaha.\n\nHitung total biaya dari:\n• Bahan Baku (pakan konsentrat, jagung giling, vitamin/mineral).\n• Tenaga Kerja (perawatan harian, pembersihan kandang, panen & sortir).\n• Overhead (listrik kandang, desinfektan, serta kemasan mika/dus 3 lapis).\n\nGunakan kalkulator interaktif untuk mensimulasikan BEP dalam satuan pack telur!',
        imageCaption: 'Simulasi interaktif biaya pakan, tenaga kerja, overhead, dan BEP telur petelur',
      },
      {
        heading: '5. Promosi, Konsinyasi Warung/Toko & Evaluasi Kelayakan',
        visualKey: 'pemasaran',
        body:
          'Tonjolkan keunggulan telur segar harian langsung dari kandang lokal, cangkang bersih, dan tanggal panen jelas pada label kemasan. Promosikan lewat kartu langganan/brosur untuk ibu rumah tangga serta grup WhatsApp RT, sekolah, dan pemilik usaha kue.\n\nGunakan sistem konsinyasi (titip jual) di warung sembako dan minimarket lokal dengan pergantian stok berkala agar telur selalu segar. Catat tingkat produksi harian (Hen Day Production/HDP), angka retak, dan laba bersih pada laporan usaha.',
        imageCaption: 'Strategi pemasaran telur segar, konsinyasi toko lokal, dan evaluasi HDP',
      },
    ],
    packagingLevels: {
      primer: 'Egg tray mika bening/karton cetak isi 10 butir yang mengunci tiap butir agar tidak saling berbenturan.',
      sekunder: 'Sleeve kertas kraft/stiker pengikat di sekeliling 1–2 tray mika lengkap dengan label tanggal panen dan mutu telur.',
      tersier: 'Dus karton tebal bersekat penyangga (kapasitas 10 pack / 100 butir) bertanda "PECAH BELAH / ATAS" untuk distribusi.',
      labelInfo: 'Jenis telur (ayam/bebek/puyuh), jumlah butir/berat bersih, tanggal panen, saran simpan sejuk, nama peternakan siswa & kontak.',
    },
    keyConcepts: [
      { term: 'Pullet', definition: 'Unggas petelur remaja siap produksi yang dipilih berdasarkan bobot ideal, kesehatan, dan kelengkapan vaksinasi.' },
      { term: 'Biosekuriti', definition: 'Serangkaian prosedur kebersihan dan pencegahan penyakit untuk melindungi unggas dari virus, bakteri, dan hama.' },
      { term: 'HDP (Hen Day Production)', definition: 'Persentase produktivitas telur harian: (Jumlah telur panen ÷ Jumlah unggas aktif) × 100%.' },
      { term: 'FCR (Rasio Konversi Pakan)', definition: 'Perbandingan jumlah kilogram pakan yang dihabiskan untuk menghasilkan 1 kg telur; makin rendah makin efisien.' },
      { term: 'Sorting & Grading', definition: 'Pemilahan telur hasil panen menurut keutuhan cangkang, kebersihan, dan ukuran/berat untuk menjaga kepercayaan pembeli.' },
      { term: 'Konsinyasi Stok Segar', definition: 'Titip jual telur di warung mitra dengan pengecekan tanggal panen dan penarikan unit retak/kedaluwarsa secara berkala.' },
    ],
    swotData: {
      strength: [
        'Kebutuhan telur harian tinggi dan berulang di rumah tangga, kantin, dan usaha kue.',
        'Pemeliharaan puyuh/ayam skala edukasi mudah dibagi jadwal piket antarsiswa.',
      ],
      weakness: [
        'Harga pakan pabrikan fluktuatif sehingga membutuhkan manajemen takaran ketat.',
        'Produk mudah pecah bila penanganan panen atau kemasan kurang kokoh.',
      ],
      opportunity: [
        'Layanan langganan mingguan telur segar langsung antar ke guru dan warga sekolah.',
        'Diversifikasi produk lanjutan seperti telur asin atau telur omega herbal.',
      ],
      threat: [
        'Risiko penyakit unggas saat pergantian musim hujan ke kemarau.',
        'Keluhan bau kandang bila pembersihan kotoran tidak rutin dilakukan.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim piket 5 siswa: petugas pakan & air, sanitasi/biosekuriti, pemanen & sortir, pengemas, serta pencatat kas/HDP.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal operasional mingguan Rp1.000.000 per siklus 50 pack (500 butir) di luar aset kandang jangka panjang.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Unggas sehat siap produksi, pakan konsentrat, jagung giling, air bersih, vitamin/probiotik, dan kemasan 3 lapis.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Kandang baterai/liter berventilasi, tempat pakan & minum otomatis/manual, timbangan telur, dan alat semprot desinfektan.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Pembersihan → pemberian pakan terukur → cek kesehatan → panen lembut → sortir → kemasan 3 lapis → pencatatan.' },
      { key: 'Market', label: 'Pasar', detail: 'Rumah tangga sekitar, guru & kantin sekolah, pembuat kue lokal, warung sembako, serta mitra konsinyasi.' },
    ],
    productionSteps: [
      { step: 1, title: 'Persiapan Kandang & Biosekuriti', detail: 'Bersihkan kandang, semprot desinfektan, cek sirkulasi udara dan lampu, serta siapkan bak celup kaki di pintu masuk.', k3Note: 'Gunakan masker dan sarung tangan saat menyemprot desinfektan maupun membersihkan kotoran.' },
      { step: 2, title: 'Pemberian Pakan & Air Bersih', detail: 'Berikan pakan sesuai takaran umur unggas (pagi & sore) dan pastikan air minum selalu segar serta bebas lumut.', k3Note: 'Simpan karung pakan di tempat kering beralas palet agar tidak berjamur.' },
      { step: 3, title: 'Pemantauan Kesehatan Harian', detail: 'Amati keaktifan unggas, nafsu makan, warna kotoran, dan segera pisahkan unggas yang tampak lesu ke kandang karantina.', k3Note: 'Cuci tangan dengan sabun antiseptik setiap selesai menangani unggas.' },
      { step: 4, title: 'Pemanenan & Penyortiran Higienis', detail: 'Kumpulkan telur pagi & sore menggunakan wadah bersih, pisahkan yang retak/kotor, lalu timbang dan kelompokkan ukuran.', k3Note: 'Hindari menumpuk telur terlalu tinggi agar cangkang tidak retak tertekan.' },
      { step: 5, title: 'Pengemasan 3 Lapis & Pengiriman', detail: 'Susun ke tray mika (primer), segel sleeve berlabel tanggal panen (sekunder), dan tata ke dus karton tebal (tersier).', k3Note: 'Beri label "JANGAN DIBANTING" dan simpan di tempat sejuk jauh dari bau menyengat.' },
    ],
    hppData: {
      unitLabel: 'pack (10 butir)',
      batchSize: 50,
      fixedCost: 400000,
      variableCostPerUnit: 12000,
      marginPerUnit: 8000,
      breakdown: [
        { item: 'Penyusutan kandang, tempat pakan/minum & timbangan', amount: 320000, category: 'Tetap' },
        { item: 'Administrasi buku HDP, papan nama & promosi cetak', amount: 80000, category: 'Tetap' },
        { item: 'Pakan konsentrat, jagung giling & vitamin (50 pack)', amount: 400000, category: 'Variabel' },
        { item: 'Tenaga kerja pemeliharaan harian, panen & sortir', amount: 100000, category: 'Variabel' },
        { item: 'Overhead (listrik, desinfektan & kemasan 3 lapis)', amount: 100000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Promosi cetak: brosur paket langganan mingguan untuk guru, warga RT, dan kantin sekolah.',
        'Promosi digital: update panen harian segar melalui status WhatsApp Bisnis & grup komunitas lokal.',
        'Penjualan langsung dengan sistem pre-order mingguan (antar setiap Senin/Kamis).',
        'Sistem konsinyasi (titip jual) di warung sembako & toko kue dengan label tanggal panen transparan.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah pack terjual & pelanggan langganan tetap', target: '≥ 45 dari 50 pack terjual dalam 3 hari pascapanen.' },
        { aspect: 'Teknis', indicator: 'Tingkat HDP harian & rasio telur retak', target: 'HDP ≥ 75% dan telur retak/rusak < 2%.' },
        { aspect: 'Keuangan', indicator: 'Efisiensi pakan & pelampauan BEP', target: 'Melampaui BEP 25 pack dengan laba bersih Rp400.000/siklus.' },
      ],
    },
    reportChecklist: [
      'Profil Usaha Peternakan, Jenis Unggas Pilihan & Lokasi Kandang',
      'Observasi Harga Pasar Telur Lokal & Matriks Analisis SWOT',
      'Sketsa/Model Tata Letak Kandang & Standar Pemilihan Bibit Unggul',
      'Pemetaan Sumber Daya 6M & Jadwal Piket Biosekuriti/K3',
      'Rekap HDP Harian, Penanganan Panen & Desain Kemasan 3 Lapis Berlabel',
      'Rincian Biaya (Pakan + Tenaga Kerja + Overhead), HPP & BEP',
      'Bukti Promosi, Perjanjian Konsinyasi Warung & Evaluasi Kelayakan',
    ],
    workedExample:
      'Studi Kasus Kelompok XII-3 — "Telur Segar Lokal Kemasan Mika 10 Butir":\n• Target produksi siklus mingguan: 50 pack (500 butir).\n• Biaya Tetap (FC) = Rp400.000.\n• Total Biaya Variabel (Pakan & vitamin Rp400.000 + Tenaga kerja Rp100.000 + Overhead & kemasan 3 lapis Rp100.000) = Rp600.000 → VC/pack = Rp12.000.\n• Total Modal = Rp400.000 + Rp600.000 = Rp1.000.000 → HPP/pack = Rp20.000.\n• Harga Jual (P) ditetapkan Rp28.000/pack (margin Rp8.000).\n• BEP = Rp400.000 ÷ (Rp28.000 − Rp12.000) = Rp400.000 ÷ Rp16.000 = tepat 25 pack!\n• Laba bersih bila seluruh 50 pack terjual = (50 × Rp28.000) − Rp1.000.000 = Rp400.000.',
    reflectionQuestions: [
      'Mengapa manajemen pakan dan biosekuriti menjadi penentu utama keuntungan pada usaha unggas petelur?',
      'Bagaimana cara kerja kemasan primer, sekunder, dan tersier dalam mencegah telur retak saat distribusi?',
      'Jika Biaya Tetap Rp360.000, Biaya Variabel Rp15.000/pack, dan Harga Jual Rp27.000/pack, berapa minimal pack agar BEP?',
    ],
    practiceTask:
      'Buat rancangan usaha budi daya unggas petelur pilihanmu (ayam ras, bebek, atau puyuh). Gambar sketsa kandang sehat beserta sirkulasi udaranya, susun jadwal piket pakan & biosekuriti 7 hari, desain label kemasan telur, dan hitung BEP untuk 40 pack.',
  },

  // =========================================================================
  // 4. PENGOLAHAN — Makanan Khas Daerah yang Dimodifikasi (XII Ganjil)
  // =========================================================================
  {
    id: 'ba-pkwu-xii-ganjil-buku-pengolahan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 20,
    chapterLabel: 'Buku 4 · Pengolahan XII (Ganjil)',
    title: 'Wirausaha Makanan Khas Daerah yang Dimodifikasi & Modern',
    bookField: 'Pengolahan',
    bookGrade: 'XII',
    bookTheme: 'Makanan Khas Daerah yang Dimodifikasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Ganjil — Inovasi rasa, bentuk, teknik higienis, dan kemasan 3 lapis vakum pada kuliner khas Lampung/daerah agar bernilai tambah tinggi, awet, dan siap titip jual.',
    coverKey: 'pengolahan_xii_ganjil',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 55,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XII',
    learningObjectives: [
      'Menganalisis peluang inovasi makanan khas daerah (nabati & hewani) serta menyusun matriks analisis SWOT.',
      'Merancang modifikasi rasa, bentuk, tekstur, daya simpan, serta proposal perencanaan usaha berbasis 6M.',
      'Menerapkan pengolahan higienis berstandar K3 dapur dan kemasan 3 lapis (vakum primer, sleeve sekunder, karton tersier) berlabel.',
      'Menghitung biaya produksi (bahan baku + tenaga kerja + overhead), HPP per pouch, margin keuntungan, dan BEP.',
      'Menjalankan promosi cetak & digital, sistem konsinyasi toko oleh-oleh, serta evaluasi kelayakan rasa & penjualan.',
    ],
    summary:
      'Kuliner khas daerah seperti sambal tempoyak/seruit Lampung, keripik pisang kepok, pempek, atau rendang lokal punya cita rasa istimewa yang akrab di lidah masyarakat. Tantangannya: makanan tradisional sering cepat basi, kemasannya seadanya, dan kurang menarik bagi generasi muda atau pembeli luar daerah. Melalui modifikasi rasa, bentuk, teknik pengolahan higienis, dan kemasan 3 lapis vakum, kamu bisa menaikkan nilai jual serta memperpanjang daya simpan makanan khas daerah!',
    sections: [
      {
        heading: '1. Observasi Pasar & Peluang Modifikasi Makanan Khas Daerah',
        visualKey: 'wirausaha',
        body:
          'Modifikasi makanan khas daerah berarti mempertahankan identitas rasa lokal sambil memperbarui tampilan, variasi rasa, tekstur, atau kepraktisannya! Empat arah inovasi paling diminati:\n• Modifikasi Rasa: Menambah varian level pedas, baluran cokelat/keju, atau paduan rempah modern tanpa menghilangkan ciri khas.\n• Modifikasi Bentuk & Porsi: Menjadikan sajian besar menjadi ukuran sekali santap (bite-size / travel pouch) yang praktis dibawa.\n• Modifikasi Teknik & Higienitas: Mengeringkan minyak dengan spinner, menyangrai, atau mengemas vakum agar lebih sehat dan tahan lama.\n• Modifikasi Bahan Baku: Mengombinasikan pangan nabati & hewani lokal setempat agar gizi meningkat dan biaya lebih terkendali.',
        highlights: [
          'Inovasi Rasa, Bentuk & Porsi Travel-Friendly',
          'Perpaduan Bahan Pangan Nabati & Hewani Lokal',
          'Peningkatan Higienitas & Daya Simpan Lebih Lama',
          'Riset Selera Konsumen & Tester Rasa',
          'Analisis SWOT Kuliner Oleh-Oleh Modern',
        ],
        imageCaption: 'Sikap kreatif dan inovatif dalam memodifikasi makanan khas daerah',
      },
      {
        heading: '2. Perancangan Resep, Uji Organoleptik & Proposal Usaha (6M)',
        visualKey: '6m',
        body:
          'Sebelum memproduksi puluhan bungkus, lakukan tahap "prototyping kuliner" yaitu uji coba resep skala kecil diikuti uji organoleptik (penilaian rasa, aroma, tekstur, warna, dan tingkat kepedasan oleh 5–10 panelis teman/guru).\n\nCatat takaran gramasi yang sudah baku (agar rasa selalu konsisten di setiap batch!), lalu susun Proposal Usaha lengkap dengan rincian modal, desain label, rencana administrasi (persiapan PIRT/Halal bila dikembangkan), serta peta 6M.',
        imageCaption: 'Pemetaan sumber daya 6M dalam proposal usaha pengolahan makanan modifikasi',
      },
      {
        heading: '3. Produksi Higienis, K3 Dapur & Kemasan 3 Lapis Vakum',
        visualKey: 'produksi_k3',
        body:
          'Mutu dan keamanan pangan adalah syarat mutlak usaha makanan! Pastikan seluruh peralatan bersih, bahan segar, pengolah memakai celemek/penutup kepala/sarung tangan food-grade, serta proses pemasakan mencapai suhu matang merata.\n\nSesudah produk benar-benar dingin, kemas segera memakai kemasan 3 lapis (seperti tampak pada ilustrasi sampul buku): pouch vakum kedap udara (primer), kotak sleeve kraft berdesain rapi (sekunder), dan kardus distribusi kokoh (tersier) lengkap dengan label komposisi serta tanggal kedaluwarsa.',
        imageCaption: 'Tahapan produksi higienis, K3 dapur, dan sistem pengemasan 3 lapis vakum',
      },
      {
        heading: '4. Penghitungan Biaya Produksi, Harga Jual & BEP',
        visualKey: 'hpp',
        body:
          'Hitung setiap gram bahan dan setiap rupiah kemasan agar harga jual tidak menebak-nebak:\n• Biaya Bahan Baku (ikan asap/teri, cabai, tempoyak/rempah, minyak, bumbu).\n• Biaya Tenaga Kerja (upah persiapan, pemasakan, dan pengemasan per batch).\n• Biaya Overhead (gas LPG, listrik vacuum sealer, air bersih, dan kemasan 3 lapis lengkap).\n\nGeser simulasi di bawah untuk melihat berapa pouch minimal terjual agar balik modal (BEP = Biaya Tetap ÷ (Harga Jual − Biaya Variabel/pouch)).',
        imageCaption: 'Simulasi interaktif HPP dan perhitungan BEP kuliner modifikasi kemasan vakum',
      },
      {
        heading: '5. Promosi, Konsinyasi Toko Oleh-Oleh & Evaluasi Kelayakan',
        visualKey: 'pemasaran',
        body:
          'Makanan yang menggugah selera sangat mudah viral bila difoto/divideo saat baru dibuka, dituangkan hangat, atau dipadukan dengan nasi putih! Kombinasikan promosi cetak (tester di bazar, flyer promo bundel) dan promosi digital (video unboxing kemasan vakum & testimoni di TikTok/IG/WA).\n\nSelain penjualan langsung, pasarkan produk secara konsinyasi (titip jual) di toko oleh-oleh, kantin sekolah, minimarket lokal, atau kedai kopi. Evaluasi daya simpan nyata, umpan balik rasa, dan profitabilitas pada laporan usaha.',
        imageCaption: 'Strategi promosi menggugah selera, konsinyasi oleh-oleh, dan evaluasi usaha',
      },
    ],
    packagingLevels: {
      primer: 'Pouch plastik vakum food-grade kedap udara & uap air (200 gr) yang menjaga aroma rempah dan memperpanjang masa simpan.',
      sekunder: 'Kotak/sleeve kertas kraft tercetak motif modern yang melindungi pouch dari cahaya serta menampilkan identitas merek yang menarik.',
      tersier: 'Kardus karton distribusi berisi 20 kotak sekunder bersekat rapi untuk pengiriman ke toko oleh-oleh & mitra konsinyasi.',
      labelInfo: 'Nama produk & varian rasa, komposisi, berat bersih (netto), kode produksi, baik digunakan sebelum, saran simpan & kontak pesan.',
    },
    keyConcepts: [
      { term: 'Modifikasi Kuliner', definition: 'Inovasi pada makanan khas daerah melalui pembaruan rasa, bentuk, porsi, teknik pengolahan, atau kemasan tanpa menghilangkan ciri khasnya.' },
      { term: 'Uji Organoleptik', definition: 'Penilaian kualitas makanan memakai pancaindra (rasa, aroma, warna, tekstur) untuk menyempurnakan resep baku.' },
      { term: 'Gramasi Baku', definition: 'Takaran tepat tiap bahan (gram/mL) agar cita rasa produk tetap sama setiap kali produksi ulang.' },
      { term: 'Pengemasan Vakum', definition: 'Teknik mengeluarkan udara dari kemasan primer sebelum disegel untuk memperlambat oksidasi dan pertumbuhan jamur.' },
      { term: 'Label Informasi Pangan', definition: 'Keterangan wajib meliputi nama produk, komposisi, berat bersih, tanggal kedaluwarsa, cara simpan, dan identitas produsen.' },
      { term: 'PIRT & Sertifikasi Halal', definition: 'Legalitas keamanan pangan dan kehalalan yang penting direncanakan saat usaha rumah tangga naik kelas.' },
    ],
    swotData: {
      strength: [
        'Resep khas Lampung/daerah memiliki karakter rasa kuat yang mudah dikenali pembeli.',
        'Kemasan vakum 3 lapis membuat produk tampak premium, rapi, dan tahan kirim luar kota.',
      ],
      weakness: [
        'Ketahanan produk sangat bergantung pada kekeringan minyak/air sebelum disegel vakum.',
        'Harga bahan cabai dan rempah segar sering berubah mengikuti musim.',
      ],
      opportunity: [
        'Tingginya minat oleh-oleh praktis, lauk instan anak kos, dan perantau daerah.',
        'Mudah dititip jual (konsinyasi) di toko oleh-oleh, koperasi, dan kedai makan lokal.',
      ],
      threat: [
        'Persaingan dengan produk sambal/camilan bermerek besar di ritel modern.',
        'Produk tanpa pengawet kimia berisiko cepat rusak bila terkena udara lembap.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: peramu resep & bumbu, operator masak, QC & uji daya simpan, pengemas vakum, serta pemasar/admin.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal awal Rp960.000 per batch 40 pouch termasuk kemasan 3 lapis dan label identitas tercetak.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Bahan hewani & nabati segar lokal (ikan asap/teri, cabai, tempoyak/rempah, bawang, minyak) serta pouch food-grade.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Kompor gas, wajan antikarat, blender/ulekan, timbangan digital, vacuum sealer, termometer/tisu minyak, dan APD.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Sortasi & cuci bersih → masak matang sesuai gramasi → dinginkan → segel vakum → kemasan sekunder/tersier.' },
      { key: 'Market', label: 'Pasar', detail: 'Siswa/guru, keluarga sekitar, perantau pecinta kuliner daerah, toko oleh-oleh, dan pembeli online lokal.' },
    ],
    productionSteps: [
      { step: 1, title: 'Sortasi, Sanitasi & Penimbangan', detail: 'Pilih bahan segar tanpa bau menyimpang, cuci bersih di air mengalir, lalu timbang tepat sesuai gramasi resep baku.', k3Note: 'Wajib cuci tangan pakai sabun, gunakan celemek, penutup kepala, dan pisahkan talenan mentah–matang.' },
      { step: 2, title: 'Pengolahan & Modifikasi Rasa', detail: 'Masak bertahap dengan api terkendali hingga kadar air berkurang optimal agar aroma rempah keluar dan lebih awet.', k3Note: 'Hati-hati percikan minyak panas; gunakan sarung tangan tahan panas dan ventilasi dapur baik.' },
      { step: 3, title: 'Pendinginan & Uji Organoleptik', detail: 'Dinginkan produk pada wadah tertutup beralas tisu food-grade lalu cicipi sampel batch untuk memastikan rasa konsisten.', k3Note: 'Jangan menyegel makanan saat masih panas karena uap air dapat memicu jamur cepat tumbuh.' },
      { step: 4, title: 'Pengemasan Vakum (Primer)', detail: 'Isi 200 gram per pouch dengan timbangan digital, keluarkan udara dengan vacuum sealer, dan cek kerapian segel.', k3Note: 'Jauhkan jari dari batang pemanas mesin sealer dan pastikan kabel kering.' },
      { step: 5, title: 'Kemasan Sekunder, Tersier & Label', detail: 'Masukkan pouch ke kotak kraft berlabel tanggal kedaluwarsa, lalu susun rapi ke dus karton distribusi siap kirim.', k3Note: 'Bersihkan area dapur, buang sisa minyak terpisah, dan simpan sampel di tempat sejuk.' },
    ],
    hppData: {
      unitLabel: 'pouch (200 gr)',
      batchSize: 40,
      fixedCost: 240000,
      variableCostPerUnit: 18000,
      marginPerUnit: 10000,
      breakdown: [
        { item: 'Penyusutan vacuum sealer, kompor, wajan & timbangan', amount: 180000, category: 'Tetap' },
        { item: 'Administrasi proposal, desain label & tester bazar', amount: 60000, category: 'Tetap' },
        { item: 'Bahan baku lokal (ikan/teri, cabai, tempoyak & rempah)', amount: 440000, category: 'Variabel' },
        { item: 'Biaya tenaga kerja (pengolahan & pengemasan 40 pouch)', amount: 120000, category: 'Variabel' },
        { item: 'Overhead (gas, listrik, air & kemasan 3 lapis vakum)', amount: 160000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Promosi cetak: sesi tester gratis di bazar sekolah, flyer katalog rasa, dan kartu saran penyajian.',
        'Promosi digital: video pendek cara penyajian & ulasan jujur di TikTok, Instagram Reels, serta WhatsApp Bisnis.',
        'Penjualan langsung paket bundel (mis. Beli 3 varian rasa lebih hemat) untuk guru dan acara keluarga.',
        'Sistem konsinyasi (titip jual) di toko oleh-oleh, koperasi sekolah, dan warung makan dengan komisi 15–20%.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Penjualan per batch & minat repeat order', target: '≥ 34 dari 40 pouch terjual; ≥ 30% pembeli memesan ulang.' },
        { aspect: 'Teknis', indicator: 'Kerapatan segel vakum & ketahanan aroma/rasa', target: '0 pouch menggelembung/bocor selama masa simpan uji.' },
        { aspect: 'Keuangan', indicator: 'Ketepatan HPP & pelampauan BEP', target: 'Melampaui BEP 15 pouch dengan laba bersih Rp400.000/batch.' },
      ],
    },
    reportChecklist: [
      'Identitas Produk Kuliner Khas Daerah & Alasan Modifikasi',
      'Hasil Observasi Konsumen, Uji Organoleptik & Matriks SWOT',
      'Gramasi Resep Baku, Sketsa Penyajian & Pemetaan 6M',
      'Dokumentasi Pengolahan Higienis, K3 Dapur & Kemasan 3 Lapis Vakum',
      'Desain Label Informasi Pangan (Netto, Komposisi & Kedaluwarsa)',
      'Rincian Biaya (Bahan Baku + Tenaga Kerja + Overhead), HPP & BEP',
      'Bukti Promosi Cetak/Digital, Nota Konsinyasi & Evaluasi Kelayakan Usaha',
    ],
    workedExample:
      'Studi Kasus Kelompok XII-4 — "Sambal Seruit & Tempoyak Modifikasi Vakum (200 gr)":\n• Target produksi: 40 pouch.\n• Biaya Tetap (FC) = Rp240.000.\n• Total Biaya Variabel (Bahan baku Rp440.000 + Tenaga kerja Rp120.000 + Overhead & kemasan 3 lapis Rp160.000) = Rp720.000 → VC/pouch = Rp18.000.\n• Total Modal = Rp240.000 + Rp720.000 = Rp960.000 → HPP/pouch = Rp24.000.\n• Harga Jual (P) ditetapkan Rp34.000/pouch (margin Rp10.000).\n• BEP = Rp240.000 ÷ (Rp34.000 − Rp18.000) = Rp240.000 ÷ Rp16.000 = tepat 15 pouch!\n• Laba bersih jika 40 pouch terjual habis = (40 × Rp34.000) − Rp960.000 = Rp400.000.',
    reflectionQuestions: [
      'Sebutkan 3 cara memodifikasi makanan khas daerahmu agar lebih menarik namun tetap mempertahankan ciri khas lokal!',
      'Mengapa makanan wajib didinginkan terlebih dahulu sebelum disegel pada kemasan vakum primer?',
      'Hitung BEP bila Biaya Tetap Rp300.000, Biaya Variabel Rp15.000/pouch, dan Harga Jual Rp30.000/pouch!',
    ],
    practiceTask:
      'Pilih 1 makanan khas daerahmu untuk dimodifikasi. Tuliskan resep gramasi baku, lakukan uji rasa sederhana kepada 5 orang, rancang desain kemasan 3 lapis lengkap dengan label informasi pangan, hitung BEP untuk 30 pouch, dan tentukan 1 mitra toko konsinyasi!',
  },
];
