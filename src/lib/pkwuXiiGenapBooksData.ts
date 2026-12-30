import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Kelas XII Semester Genap
 * Mata Pelajaran: Prakarya dan Kewirausahaan (PKWU)
 * Kelas XII · Fase F · Semester Genap · SMAN 2 Buay Bahuga
 *
 * Melengkapi seri 24 buku bacaan bergambar PKWU (Kelas X, XI, XII · Ganjil & Genap):
 * 1. Kerajinan — Produk Fungsional & Hiasan Pasar Lokal hingga Industri Kreatif
 * 2. Rekayasa — Teknologi Terapan & Elektronika Praktis Pemecah Masalah
 * 3. Budi Daya — Pemeliharaan & Pembibitan Komoditas Unggul Bernilai Jual Tinggi
 * 4. Pengolahan — Makanan Fungsional (Legalitas PIRT/Merek/NPWP, 4 Bauran Promosi, & Konsinyasi Konsinor–Konsinyi)
 */
export const PKWU_KELAS_XII_GENAP_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // 1. KERAJINAN — Pasar Lokal & Industri Kreatif (Kelas XII Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-xii-genap-buku-kerajinan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 21,
    chapterLabel: 'Buku 1 · Kerajinan XII (Genap)',
    title: 'Wirausaha Kerajinan Pasar Lokal Menuju Industri Kreatif',
    bookField: 'Kerajinan',
    bookGrade: 'XII',
    bookTheme: 'Pasar Lokal & Industri Kreatif',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Menciptakan produk fungsional & hiasan berorientasi pasar lokal dan industri kreatif lengkap dengan sistem produksi, energi, K3, kemasan, bazar, dan simulasi wirausaha.',
    coverKey: 'kerajinan_xii_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 55,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XII',
    learningObjectives: [
      'Menganalisis kebutuhan pasar lokal dan peluang pengembangan kerajinan ke arah industri kreatif.',
      'Mengelola unsur sistem produksi secara utuh: bahan baku, alat, tenaga kerja, energi, serta standar K3.',
      'Merancang kemasan pelindung berdaya tarik tinggi serta strategi promosi pameran dan bazar.',
      'Menghitung biaya produksi, HPP, harga jual kompetitif, dan Break Even Point (BEP).',
      'Menjalankan simulasi wirausaha nyata dan menyusun evaluasi kelayakan usaha secara menyeluruh.',
    ],
    summary:
      'Pada semester akhir ini, kamu mengintegrasikan seluruh ilmu kerajinan kelas X–XII ke dalam simulasi wirausaha sesungguhnya! Produk fungsional dan hiasan seperti tas anyam rotan, lampu meja serat alam, hingga keranjang dekoratif tak hanya berhenti di pasar lokal—tetapi juga bisa berkembang menjadi produk industri kreatif kebanggaan daerah Lampung. Pelajari cara menata sistem produksi (termasuk efisiensi energi!), analisis pasar sekitar, pengemasan estetik, dan promosi bazar yang memikat pembeli.',
    sections: [
      {
        heading: '1. Analisis Pasar Lokal & Peluang Industri Kreatif',
        visualKey: 'wirausaha',
        body:
          'Pasar lokal adalah batu loncatan sebelum produkmu menembus pasar yang lebih luas (kabupaten, provinsi, hingga industri kreatif nasional). Identifikasi kebutuhan sekitar dengan menggali tiga hal:\n• Selera & Daya Beli Konsumen: Apa produk fungsional atau hiasan yang benar-benar dipakai harian (lampu tidur estetik, tas belanja/santun rotan, keranjang organizer)?\n• Kekayaan Sumber Daya Daerah: Manfaatkan serat alam, rotan, bambu, kayu lokal, serta sentuhan motif tradisional Lampung agar produk punya ciri khas kuat.\n• Peluang Industri Kreatif: Cerita di balik produk (storytelling), desain ramah lingkungan, dan kualitas rapi membuat konsumen rela membayar lebih tinggi!',
        highlights: [
          'Produk Fungsional & Hiasan Bernilai Seni',
          'Mengolah Sumber Daya Daerah Jadi Ikon Kreatif',
          'Analisis Kebutuhan, Selera & Daya Beli Lokal',
          'Storytelling Budaya Meningkatkan Nilai Jual',
          'SWOT Menuju Skala Industri Kreatif',
        ],
        imageCaption: 'Kompas jiwa wirausaha untuk mengembangkan kerajinan lokal ke industri kreatif',
      },
      {
        heading: '2. Perencanaan Sumber Daya Usaha (6M)',
        visualKey: '6m',
        body:
          'Agar usaha kerajinan berjalan mulus saat pameran atau bazar, susun pemetaan 6M secara realistis. Pastikan pembagian peran anggota tim jelas, ketersediaan bahan dan modal cukup untuk satu siklus produksi, serta jadwal selesai lebih awal untuk tahap QC dan penataan stan.',
        imageCaption: 'Peta sumber daya 6M dalam simulasi wirausaha kerajinan kelas XII',
      },
      {
        heading: '3. Sistem Produksi, Efisiensi Energi, K3 & Pengemasan',
        visualKey: 'produksi_k3',
        body:
          'Sistem produksi kerajinan bukan sekadar merakit bahan, melainkan menyelaraskan lima unsur utama:\n• Bahan Baku: Serat alam/rotan kering bebas jamur, kayu alas rapi, dan komponen pendukung bermutu.\n• Alat: Pisau raut, bor mini, amplas, lem tembak, gunting, serta alat ukur presisi.\n• Tenaga Kerja: Pembagian tugas terampil (pembahanan, penganyaman, instalasi listrik kecil, finishing).\n• Energi: Listrik bengkel, panas alat, serta tenaga surya/pencahayaan alami untuk efisiensi biaya.\n• Standar K3: Ventilasi udara baik, sarung tangan, kacamata pelindung, serta kerapian kabel.\n\nTutup produksi dengan sistem kemasan 3 lapis yang melindungi barang rapuh sekaligus tampil menawan di meja bazar.',
        imageCaption: 'Integrasi bahan baku, alat, tenaga kerja, energi, K3, dan kemasan 3 lapis',
      },
      {
        heading: '4. Perhitungan HPP, Harga Jual & BEP Simulasi Usaha',
        visualKey: 'hpp',
        body:
          'Pada simulasi wirausaha, setiap biaya energi, tenaga kerja, display bazar, hingga kemasan wajib dihitung transparan agar harga jual tidak terlalu murah (merugi) maupun terlalu mahal (sulit laku). Gunakan rumus BEP:\nBEP (unit) = Biaya Tetap ÷ (Harga Jual/unit − Biaya Variabel/unit)',
        imageCaption: 'Simulasi interaktif biaya produksi, HPP, harga jual, dan titik impas kerajinan',
      },
      {
        heading: '5. Strategi Pameran/Bazar, Promosi & Evaluasi Usaha',
        visualKey: 'pemasaran',
        body:
          'Pameran dan bazar sekolah adalah panggung nyata menguji daya tarik produkmu! Buat tata letak stan yang rapi dengan pencahayaan hangat, kartu cerita bahan baku lokal, label harga jelas, serta sampel produk yang bisa disentuh langsung oleh pengunjung.\n\nLengkapi promosi tatap muka dengan katalog digital (QR code ke Instagram/WhatsApp Bisnis), pencatatan penjualan real-time, dan laporan evaluasi pascabazar.',
        imageCaption: 'Strategi promosi pameran/bazar dan panduan evaluasi akhir simulasi wirausaha',
      },
    ],
    packagingLevels: {
      primer: 'Kertas tisu bebas asam & bubble wrap tipis pembungkus rangka anyaman lampu/tas agar tidak tergores atau berdebu.',
      sekunder: 'Kotak kraft lipat bertali rami dengan hang-tag cerita pengrajin lokal & petunjuk perawatan produk.',
      tersier: 'Kardus master bergelombang bersekat penyangga (isi 10 kotak sekunder) untuk pengiriman ke pameran atau pembeli luar kota.',
      labelInfo: 'Nama merek kreatif, dimensi, bahan alam lokal, tips perawatan, kisah singkat produk, logo tim, dan QR kontak pesan.',
    },
    keyConcepts: [
      { term: 'Industri Kreatif', definition: 'Kegiatan ekonomi yang bertumpu pada ide, desain, keterampilan tangan, dan nilai budaya untuk menghasilkan produk bernilai tambah tinggi.' },
      { term: 'Sistem Produksi', definition: 'Kesatuan terpadu antara bahan baku, peralatan, tenaga kerja, energi, metode, dan K3 dalam menghasilkan barang jadi.' },
      { term: 'Efisiensi Energi', definition: 'Penggunaan listrik, panas, dan pencahayaan seperlunya selama produksi agar biaya overhead terkendali dan ramah lingkungan.' },
      { term: 'Display Pameran / Bazar', definition: 'Penataan stan, pencahayaan, dan properti pendukung agar pengunjung tertarik berhenti, mencoba, dan membeli produk.' },
      { term: 'Storytelling Produk', definition: 'Penyampaian kisah asal bahan lokal, filosofi motif, dan proses buatan tangan untuk memperkuat daya tarik emosional.' },
      { term: 'Simulasi Wirausaha', definition: 'Praktik menjalankan siklus bisnis nyata secara utuh mulai dari modal, produksi, promosi bazar, hingga pembukuan laba/rugi.' },
    ],
    swotData: {
      strength: [
        'Produk buatan tangan berbahan rotan/serat alam memiliki tekstur hangat yang bernilai seni tinggi.',
        'Dapat dipersonalisasi menjadi lampu meja, tas santai, atau bingkisan kreatif.',
      ],
      weakness: [
        'Kerapian anyaman membutuhkan jam terbang sehingga kecepatan produksi awal terbatas.',
        'Pengiriman luar kota membutuhkan pelindung ekstra agar tidak penyok.',
      ],
      opportunity: [
        'Event bazar sekolah, pameran UMKM, dan kafe lokal menyukai dekorasi bernuansa alami.',
        'Tren belanja produk ramah lingkungan (eco-craft) terus meningkat di kalangan anak muda.',
      ],
      threat: [
        'Persaingan visual dengan dekorasi buatan pabrik berharga miring.',
        'Perubahan kelembapan udara bisa memicu jamur bila penyimpanan kurang kering.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: desainer, penganyam & perakit, teknisi lampu LED/finishing, pengemas & display bazar, serta kasir/pembukuan.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal simulasi Rp1.020.000 untuk memproduksi 20 unit lampu meja anyaman & perlengkapan stan bazar.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Rotan/serat alam kering, kayu alas, modul lampu LED hangat hemat energi, sakelar, lem, vernis, dan kemasan 3 lapis.' },
      { key: 'Machine', label: 'Peralatan & Energi', detail: 'Pisau raut, gunting dahan/serat, bor tangan, amplas, lem tembak, sumber listrik aman, serta pencahayaan alami siang hari.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Riset pasar → desain → pembahanan → penganyaman → perakitan LED → uji fungsi → kemasan 3 lapis → pameran bazar.' },
      { key: 'Market', label: 'Pasar', detail: 'Pengunjung bazar sekolah, keluarga siswa, guru, pemilik kafe lokal, dan kolektor kerajinan ramah lingkungan.' },
    ],
    productionSteps: [
      { step: 1, title: 'Persiapan Bahan & Energi', detail: 'Pilih rotan/serat bersih berkadar air rendah, potong kayu alas, dan tata meja kerja dekat jendela untuk hemat energi.', k3Note: 'Jauhkan bahan kering dari percikan api/pemanas dan gunakan sarung tangan kerja.' },
      { step: 2, title: 'Penganyaman & Pembentukan', detail: 'Anyam kap lampu atau bodi tas mengikuti pola ukuran baku agar simetris, kokoh, dan bernilai estetika.', k3Note: 'Hati-hati ujung serat/rotan tajam serta arah mata pisau raut menjauh dari tubuh.' },
      { step: 3, title: 'Perakitan Komponen & Finishing', detail: 'Pasang rangka ke alas kayu, rangkai lampu LED hemat energi beserta sakelar, lalu beri lapisan pelindung antijamur.', k3Note: 'Pastikan sambungan kabel terisolasi rapat dan teruji sebelum dicolokkan ke sumber daya.' },
      { step: 4, title: 'Uji Nyala, Estetika & QC', detail: 'Nyalakan seluruh unit untuk memeriksa hangat cahaya, kestabilan alas, dan kerapian sambungan anyaman.', k3Note: 'Biarkan lampu sejenak untuk memastikan tidak ada bagian panas berlebih.' },
      { step: 5, title: 'Pengemasan & Penataan Bazar', detail: 'Bungkus kemasan 3 lapis berlabel storytelling, lalu siapkan unit contoh menyala pada meja pameran bazar.', k3Note: 'Tata kabel roll pameran rapi di belakang meja agar pengunjung tidak tersandung.' },
    ],
    hppData: {
      unitLabel: 'unit lampu anyam',
      batchSize: 20,
      fixedCost: 220000,
      variableCostPerUnit: 40000,
      marginPerUnit: 24000,
      breakdown: [
        { item: 'Penyusutan alat anyam, bor, amplas & lem tembak', amount: 140000, category: 'Tetap' },
        { item: 'Dekorasi stan bazar, banner & katalog cetak', amount: 80000, category: 'Tetap' },
        { item: 'Bahan baku (rotan/serat, alas kayu, LED & sakelar)', amount: 480000, category: 'Variabel' },
        { item: 'Tenaga kerja (penganyaman, perakitan & finishing)', amount: 180000, category: 'Variabel' },
        { item: 'Overhead (energi listrik, lem, vernis & kemasan 3 lapis)', amount: 140000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Stan pameran / bazar sekolah dengan pencahayaan hangat untuk menonjolkan motif anyaman.',
        'Kartu cerita produk (storytelling asal bahan lokal) dan QR code menuju katalog WhatsApp/Instagram.',
        'Bundling hadiah spesial (Lampu Anyam + Kotak Kraft + Kartu Ucapan) untuk kado guru/keluarga.',
        'Penawaran kemitraan dekorasi ke kafe, homestay, dan ruang baca lokal.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah pengunjung bazar & unit terjual', target: '≥ 16 dari 20 unit terjual dan ≥ 30 kontak calon pemesan.' },
        { aspect: 'Teknis', indicator: 'Keamanan sambungan LED & kekuatan rangka', target: '100% unit lolos uji nyala dan 0 keluhan kerusakan kemasan.' },
        { aspect: 'Keuangan', indicator: 'Pencapaian BEP & laba bersih simulasi', target: 'Melampaui BEP 7 unit dengan proyeksi laba Rp480.000.' },
      ],
    },
    reportChecklist: [
      'Profil Merek & Konsep Pengembangan Pasar Lokal ke Industri Kreatif',
      'Hasil Analisis Pasar Sekitar & Matriks SWOT',
      'Uraian Sistem Produksi (Bahan Baku, Alat, Tenaga Kerja, Energi & K3)',
      'Desain Kemasan 3 Lapis & Hang-Tag Storytelling',
      'Rincian Biaya, HPP, Harga Jual & BEP',
      'Dokumentasi Pameran/Bazar, Bukti Promosi & Rekap Transaksi',
      'Evaluasi Simulasi Wirausaha & Rencana Skala Usaha Berikutnya',
    ],
    workedExample:
      'Studi Kasus Simulasi Bazar XII-1 — "Lampu Meja Anyaman Rotan & Serat Alam":\n• Target produksi: 20 unit.\n• Biaya Tetap (FC) = Rp220.000.\n• Total Biaya Variabel (Bahan baku Rp480.000 + Tenaga kerja Rp180.000 + Overhead/energi & kemasan Rp140.000) = Rp800.000 → VC/unit = Rp40.000.\n• Total Modal = Rp220.000 + Rp800.000 = Rp1.020.000 → HPP/unit = Rp51.000.\n• Harga Jual (P) ditetapkan Rp75.000/unit (margin Rp24.000).\n• BEP = Rp220.000 ÷ (Rp75.000 − Rp40.000) = Rp220.000 ÷ Rp35.000 = 6,28 → minimal 7 unit terjual!\n• Laba bersih bila 20 unit terjual habis = (20 × Rp75.000) − Rp1.020.000 = Rp480.000.',
    reflectionQuestions: [
      'Mengapa unsur energi dan K3 wajib diperhitungkan di dalam sistem produksi kerajinan?',
      'Bagaimana storytelling bahan lokal dapat membantu kerajinan pasar lokal naik kelas ke industri kreatif?',
      'Hitung BEP bila Biaya Tetap Rp280.000, Biaya Variabel Rp35.000/unit, dan Harga Jual Rp75.000/unit!',
    ],
    practiceTask:
      'Rancang konsep stan pameran/bazar untuk 1 produk kerajinan pilihanmu: gambar tata letak meja display, susun uraian 5 unsur sistem produksi (bahan, alat, tenaga kerja, energi, K3), buat draf hang-tag cerita produk, dan hitung BEP simulasi bazar untuk 15 unit.',
  },

  // =========================================================================
  // 2. REKAYASA — Teknologi Terapan & Elektronika Praktis (Kelas XII Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-xii-genap-buku-rekayasa',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 22,
    chapterLabel: 'Buku 2 · Rekayasa XII (Genap)',
    title: 'Wirausaha Produk Teknologi Terapan & Elektronika Praktis',
    bookField: 'Rekayasa',
    bookGrade: 'XII',
    bookTheme: 'Teknologi Terapan & Elektronika Praktis',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Merancang dan merakit perangkat elektronika praktis pemecah masalah sehari-hari (lampu taman surya otomatis, sensor praktis) lengkap dengan HPP, BEP, dan strategi pemasaran.',
    coverKey: 'rekayasa_xii_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 55,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XII',
    learningObjectives: [
      'Mengeksplorasi masalah teknis di lingkungan sekitar yang dapat dipecahkan oleh perangkat teknologi terapan.',
      'Merancang skema rangkaian, desain casing/housing, dan merakit komponen elektronika hingga berfungsi optimal.',
      'Menerapkan prosedur pengujian alat (multimeter), standar K3 solder/kelistrikan, serta kemasan pelindung 3 lapis.',
      'Menghitung Harga Pokok Penjualan (HPP) dari komponen biaya tetap dan biaya variabel hingga menetapkan harga jual kompetitif.',
      'Menjalankan strategi promosi berbasis demonstrasi alat dan menyusun evaluasi simulasi wirausaha.',
    ],
    summary:
      'Bayangkan halaman rumah atau lorong sekolah otomatis menyala hangat saat malam tiba menggunakan tenaga matahari—tanpa menarik kabel listrik PLN yang rumit! Itulah wujud nyata teknologi terapan dan elektronika praktis. Dalam buku ini kamu belajar mengenali kebutuhan teknis sekitar, menggambar skema alat, menyolder dan merakit komponen hingga stabil, mengujinya dengan multimeter, lalu menghitung HPP & harga jual secara akurat agar produkmu siap bersaing di pasar.',
    sections: [
      {
        heading: '1. Eksplorasi Masalah & Peluang Teknologi Terapan',
        visualKey: 'wirausaha',
        body:
          'Produk rekayasa terbaik berawal dari masalah nyata sehari-hari yang sederhana namun sering dialami banyak orang! Contoh peluang perangkat elektronika praktis skala pelajar:\n• Lampu Taman Tenaga Surya Otomatis (sensor cahaya LDR + panel surya mini + baterai isi ulang).\n• Alarm Pintu / Penjaga Loker Sederhana (sensor magnet reed switch atau buzzer).\n• Pengingat Siram Tanaman / Sensor Kelembapan Tanah untuk pot rumah & greenhouse.\n• Charger Darurat / Lampu Belajar Portable hemat daya.\n\nNilai utama yang kamu jual adalah FUNGSI, KEAMANAN, dan KEHEMATAN bagi pengguna akhir.',
        highlights: [
          'Berawal dari Masalah Teknis Sehari-hari',
          'Hemat Energi (Tenaga Surya / Daya Rendah)',
          'Rancangan Praktis, Ringkas & Mudah Dipakai',
          'Teruji Aman Sebelum Dijual ke Konsumen',
          'Analisis SWOT Produk Elektronika Lokal',
        ],
        imageCaption: 'Sikap kreatif dan pemecahan masalah dalam merancang produk teknologi terapan',
      },
      {
        heading: '2. Desain Skema Rangkaian & Sumber Daya 6M',
        visualKey: '6m',
        body:
          'Sebelum menyalakan solder, gambar terlebih dahulu diagram blok sistem (Masukan → Proses → Keluaran), skema pengkabelan, daftar komponen (Bill of Materials / BoM), dan ukuran casing tahan cuaca. Rancangan rapi menghemat biaya percobaan gagal dan memudahkan pemetaan 6M untuk produksi batch kecil.',
        imageCaption: 'Peta sumber daya 6M dan Bill of Materials produk elektronika praktis',
      },
      {
        heading: '3. Perakitan Komponen, Uji Fungsi, K3 & Kemasan',
        visualKey: 'produksi_k3',
        body:
          'Tahap perakitan menuntut ketelitian solder, polaritas komponen (positif–negatif LED/baterai/panel surya), serta penutupan isolasi yang aman dari hujan ringan atau kelembapan.\n\nProsedur K3 wajib di meja rekayasa:\n• Jangan menyentuh mata solder panas; selalu letakkan di dudukan besi.\n• Gunakan kipas penghisap/ventilasi terbuka agar asap timah solder tidak terhirup langsung.\n• Ukur tegangan dan arus memakai multimeter sebelum menyambungkan baterai lithium agar tidak terjadi korsleting.\n• Bungkus produk dengan kemasan 3 lapis antigoncangan lengkap buku panduan pemakaian.',
        imageCaption: 'Alur perakitan, pengujian multimeter, K3 elektronika, dan kemasan 3 lapis',
      },
      {
        heading: '4. Perhitungan HPP, Biaya Tetap/Variabel & Harga Jual Kompetitif',
        visualKey: 'hpp',
        body:
          'Menetapkan harga jual alat elektronika wajib memperhitungkan seluruh biaya tetap (penyusutan solder, multimeter, tang, cetak panduan & banner demo) serta biaya variabel (harga semua komponen di BoM, tenaga kerja perakitan, timah/listrik, dan kemasan).\n\nBandingkan hasil hitung HPP dan harga jualmu dengan produk serupa di pasaran agar tetap kompetitif sekaligus memberi margin sehat! Rumus BEP:\nBEP (unit) = Biaya Tetap ÷ (Harga Jual/unit − Biaya Variabel/unit)',
        imageCaption: 'Simulasi interaktif HPP komponen elektronika, harga jual kompetitif, dan BEP',
      },
      {
        heading: '5. Promosi Demo Langsung, Garansi & Evaluasi',
        visualKey: 'pemasaran',
        body:
          'Pembeli produk teknologi selalu ingin "melihat bukti nyala"! Buat video demonstrasi 30 detik (misalnya menutupi sensor cahaya sehingga lampu langsung menyala otomatis!) untuk promosi media sosial dan tampilkan unit demo aktif di meja pameran.\n\nBerikan lembar panduan pemakaian berbahasa sederhana dan garansi tukar/servis singkat (mis. 14–30 hari) untuk membangun kepercayaan tinggi.',
        imageCaption: 'Strategi promosi demo produk, layanan garansi, dan evaluasi kelayakan usaha',
      },
    ],
    packagingLevels: {
      primer: 'Plastik ESD / bubble wrap pelindung casing & panel surya beserta busa penahan goncangan serta lembar panduan ringkas.',
      sekunder: 'Kotak karton cetak desain teknis modern berisi 1 unit lengkap dengan tiang/bracket pemasangan dan kartu garansi.',
      tersier: 'Dus distribusi kokoh berisi 10 kotak sekunder bersekat pengaman bertanda "BARANG ELEKTRONIKA / ATAS".',
      labelInfo: 'Nama alat, spesifikasi singkat (panel/baterai/durasi nyala), cara pasang, peringatan keamanan, masa garansi & kontak teknisi.',
    },
    keyConcepts: [
      { term: 'Teknologi Terapan', definition: 'Penerapan prinsip sains dan elektronika ke dalam alat praktis yang langsung memecahkan masalah sehari-hari.' },
      { term: 'Bill of Materials (BoM)', definition: 'Daftar rinci nama, spesifikasi, jumlah, dan harga satuan seluruh komponen pembentuk 1 unit alat.' },
      { term: 'Sensor LDR', definition: 'Light Dependent Resistor—komponen yang resistansinya berubah mengikuti cahaya sehingga dapat menyalakan lampu otomatis saat gelap.' },
      { term: 'Multimeter', definition: 'Alat ukur wajib untuk mengecek tegangan, arus, hambatan, dan kesinambungan jalur rangkaian sebelum uji daya.' },
      { term: 'Harga Pokok Penjualan (HPP)', definition: 'Total biaya tetap dan variabel yang dibagi jumlah unit produksi untuk menjadi dasar penentuan harga jual kompetitif.' },
      { term: 'Housing / Casing', definition: 'Rumah pelindung rangkaian elektronika agar aman dari debu, percikan air, benturan, serta tampil rapi di mata pembeli.' },
    ],
    swotData: {
      strength: [
        'Memakai tenaga surya bebas biaya listrik bulanan dan mudah dipasang tanpa tarik kabel PLN.',
        'Rancangan modular memudahkan penggantian baterai atau servis ringan.',
      ],
      weakness: [
        'Harga komponen eceran lokal lebih tinggi dibanding pembelian grosir pabrikan.',
        'Pengujian durasi nyala malam penuh membutuhkan waktu 1–2 hari per batch.',
      ],
      opportunity: [
        'Kebutuhan penerangan taman rumah, jalan desa, dan area sekolah yang hemat energi terus meningkat.',
        'Tampilan demo menyala otomatis sangat menarik perhatian pada pameran/bazar.',
      ],
      threat: [
        'Persaingan lampu surya impor berharga sangat murah di marketplace.',
        'Kerusakan akibat rembesan air hujan bila sambungan casing kurang kedap.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 4 siswa: perancang skema & BoM, teknisi solder/rakit, penguji multimeter/QC, serta pemasar demo & pembukuan.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal awal Rp1.110.000 untuk memproduksi 15 unit lampu taman surya otomatis termasuk kemasan 3 lapis.' },
      { key: 'Material', label: 'Bahan & Komponen', detail: 'Panel surya mini, baterai isi ulang, LED hangat, sensor LDR, modul kontroler, casing tahan percikan, dan kemasan ESD.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Solder & dudukan, multimeter digital, tang potong/kupas kabel, bor kecil, lem tembak/silikon, dan alat APD.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Riset masalah → skema & BoM → uji breadboard → solder & casing → QC tegangan/durasi → kemasan 3 lapis.' },
      { key: 'Market', label: 'Pasar', detail: 'Pemilik rumah, sekolah/fasilitas umum desa, kafe outdoor, dan penggemar gadget ramah lingkungan.' },
    ],
    productionSteps: [
      { step: 1, title: 'Rancangan Skema & Seleksi Komponen', detail: 'Susun diagram blok, daftar BoM, serta uji tiap baterai dan panel surya memakai multimeter sebelum dirakit.', k3Note: 'Perhatikan polaritas (+) dan (−) agar baterai tidak panas atau rusak seketika.' },
      { step: 2, title: 'Penyolderan Rangkaian Utama', detail: 'Rakit sensor cahaya, modul charger, dan LED di PCB rapi dengan sambungan timah mengilap dan kuat.', k3Note: 'Gunakan ventilasi terbuka/kipas agar tidak menghirup asap timah dan simpan solder di dudukan.' },
      { step: 3, title: 'Pemasangan Casing & Isolasi Cuaca', detail: 'Masukkan rangkaian ke housing, rekatkan tepi dengan sealant rapi agar aman dari debu dan percikan hujan.', k3Note: 'Gunakan kacamata pelindung saat mengebor atau merapikan lubang casing.' },
      { step: 4, title: 'Uji Fungsi Otomatis & Durasi', detail: 'Jemur panel surya lalu uji respons otomatis saat sensor ditutup; pastikan lampu menyala stabil sesuai spesifikasi.', k3Note: 'Pastikan suhu baterai tetap normal dan tidak ada bau kabel panas.' },
      { step: 5, title: 'Pengemasan 3 Lapis & Kartu Garansi', detail: 'Bungkus unit dengan bubble/ESD, sisipkan panduan pasang & kartu garansi, lalu tata rapi dalam kotak karton.', k3Note: 'Kumpulkan potongan kaki komponen & limbah timah pada wadah terpisah.' },
    ],
    hppData: {
      unitLabel: 'unit lampu surya',
      batchSize: 15,
      fixedCost: 285000,
      variableCostPerUnit: 55000,
      marginPerUnit: 31000,
      breakdown: [
        { item: 'Penyusutan solder, multimeter, tang & bor mini', amount: 195000, category: 'Tetap' },
        { item: 'Cetak panduan pasang, banner demo & administrasi', amount: 90000, category: 'Tetap' },
        { item: 'Komponen elektronika & casing (BoM 15 unit)', amount: 570000, category: 'Variabel' },
        { item: 'Tenaga kerja perakitan, penyolderan & pengujian QC', amount: 150000, category: 'Variabel' },
        { item: 'Overhead (timah, listrik, sealant & kemasan 3 lapis)', amount: 105000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Video demo singkat (tutup sensor → lampu menyala otomatis) di TikTok, Instagram Reels & WhatsApp.',
        'Stan demo langsung di bazar sekolah/pameran karya dengan kotak gelap mini penguji sensor.',
        'Penawaran paket pemasangan hemat (Beli 4 unit gratis 1) untuk halaman rumah, RT, atau taman sekolah.',
        'Garansi servis ringan 30 hari untuk membedakan produk siswa dari barang impor tanpa layanan.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Unit terjual & minat pre-order pascademo', target: '≥ 12 dari 15 unit terjual dalam 2 minggu promosi.' },
        { aspect: 'Teknis', indicator: 'Akurasi sensor & ketahanan casing', target: '100% unit lolos uji otomatis dan 0 korsleting.' },
        { aspect: 'Keuangan', indicator: 'Ketepatan BoM, HPP & BEP', target: 'Melampaui BEP 6 unit dengan proyeksi laba Rp465.000.' },
      ],
    },
    reportChecklist: [
      'Identifikasi Masalah Teknis & Ide Solusi Teknologi Terapan',
      'Diagram Blok, Skema Rangkaian & Bill of Materials (BoM)',
      'Analisis SWOT & Pemetaan Sumber Daya 6M',
      'Dokumentasi Perakitan, Uji Multimeter & Standar K3 Elektronika',
      'Desain Kemasan 3 Lapis, Panduan Pemakaian & Kartu Garansi',
      'Perhitungan Biaya Tetap, Biaya Variabel, HPP, Harga Jual & BEP',
      'Bukti Demo Promosi, Rekap Penjualan & Evaluasi Kelayakan Usaha',
    ],
    workedExample:
      'Studi Kasus Kelompok XII-2 — "Lampu Taman Tenaga Surya Otomatis":\n• Target produksi: 15 unit.\n• Biaya Tetap (FC) = Rp285.000.\n• Total Biaya Variabel (Komponen BoM Rp570.000 + Tenaga kerja Rp150.000 + Overhead & kemasan Rp105.000) = Rp825.000 → VC/unit = Rp55.000.\n• Total Modal = Rp285.000 + Rp825.000 = Rp1.110.000 → HPP/unit = Rp74.000.\n• Harga Jual Kompetitif (P) = Rp105.000/unit (margin Rp31.000).\n• BEP = Rp285.000 ÷ (Rp105.000 − Rp55.000) = Rp285.000 ÷ Rp50.000 = 5,7 → minimal 6 unit terjual!\n• Laba bersih bila 15 unit terjual habis = (15 × Rp105.000) − Rp1.110.000 = Rp465.000.',
    reflectionQuestions: [
      'Mengapa Bill of Materials (BoM) dan pengujian multimeter sangat penting sebelum menjual perangkat elektronika?',
      'Bagaimana cara menetapkan harga jual kompetitif bila di pasar sudah ada produk impor serupa?',
      'Hitung BEP bila Biaya Tetap Rp300.000, Biaya Variabel Rp60.000/unit, dan Harga Jual Rp110.000/unit!',
    ],
    practiceTask:
      'Pilih 1 perangkat teknologi terapan sederhana (mis. lampu surya otomatis, alarm pintu, atau sensor kelembapan tanah). Gambar diagram blok sistem, susun daftar BoM beserta estimasi harga komponen, tuliskan 3 aturan K3 perakitan, dan hitung HPP serta BEP untuk 10 unit.',
  },

  // =========================================================================
  // 3. BUDI DAYA — Pemeliharaan & Pembibitan Komoditas Unggul (XII Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-xii-genap-buku-budidaya',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 23,
    chapterLabel: 'Buku 3 · Budi Daya XII (Genap)',
    title: 'Wirausaha Pembibitan & Budi Daya Komoditas Unggul Lokal',
    bookField: 'Budidaya',
    bookGrade: 'XII',
    bookTheme: 'Pemeliharaan & Pembibitan Komoditas Unggul',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Mengelola usaha pemeliharaan atau pembibitan komoditas bernilai jual tinggi dari persiapan sarana, bibit unggul, pengendalian OPT, panen, pascapanen, hingga distribusi.',
    coverKey: 'budidaya_xii_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 55,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XII',
    learningObjectives: [
      'Memilih komoditas pemeliharaan atau pembibitan bernilai jual tinggi sesuai potensi wilayah setempat.',
      'Merencanakan persiapan sarana (greenhouse/lahan/kandang), pemilihan bibit unggul, dan pemetaan 6M.',
      'Melaksanakan pemeliharaan rutin serta pengendalian hama/penyakit terpadu secara aman dan berstandar K3.',
      'Menentukan standar waktu panen, penanganan pascapanen bermutu, dan alur distribusi ke konsumen.',
      'Menghitung HPP, harga jual, BEP, serta menjalankan simulasi wirausaha dan evaluasinya.',
    ],
    summary:
      'Usaha budi daya bernilai jual tinggi bukan hanya tentang menanam atau memelihara sampai panen—justru pembibitan unggul dan penanganan pascapanen yang rapi adalah sumber keuntungan terbesar! Di Way Kanan dan wilayah agraris sekitar, bibit cabai/sayur/buah unggul siap tanam maupun hasil panen segar dari greenhouse sangat dicari petani, rumah tangga, dan warung makan. Buku ini membimbingmu mengelola siklus penuh dari persiapan sarana hingga produk sampai segar di tangan pembeli.',
    sections: [
      {
        heading: '1. Pemilihan Komoditas Unggul & Potensi Wilayah',
        visualKey: 'wirausaha',
        body:
          'Pilih komoditas pemeliharaan atau pembibitan yang memenuhi tiga kriteria: (1) cocok dengan iklim, tanah, dan ketersediaan air setempat; (2) siklus panen/siap jual tidak terlalu lama untuk skala simulasi kelas; dan (3) permintaan pasar lokal stabil atau harganya tinggi.\n\nContoh peluang unggulan:\n• Pembibitan Sayur & Cabai/Tomat/Buah Unggul Siap Tanam (margin tinggi, lahan ringkas di greenhouse bambu/paranet).\n• Budi Daya Sayur Segar & Rempah Dapur (selada, pakcoy, tomat ceri, jahe merah).\n• Pemeliharaan Komoditas Bernilai Tinggi Lainnya sesuai potensi desa (jamur tiram, lele bioflok, atau unggas pedaging KUB).',
        highlights: [
          'Sesuaikan Komoditas dengan Iklim & Air Lokal',
          'Pembibitan Unggul Margin Lebih Tinggi',
          'Siklus Jelas & Permintaan Pasar Stabil',
          'Standar Mutu Bibit & Hasil Panen Segar',
          'SWOT Lahan, Cuaca & Distribusi Lokal',
        ],
        imageCaption: 'Sikap wirausaha dan pemilihan komoditas unggul bernilai jual tinggi',
      },
      {
        heading: '2. Persiapan Sarana, Bibit Unggul & Sumber Daya 6M',
        visualKey: '6m',
        body:
          'Keberhasilan budi daya ditentukan sejak awal: sarana bersih & ternaungi (greenhouse bambu/paranet atau bedengan berdrainase baik), media tanam gembur steril, serta bibit unggul bersertifikat dengan daya kecambah tinggi dan bebas penyakit.\n\nPetakan seluruh kebutuhan manusia, modal, bahan, peralatan, metode perawatan, dan pasar pada tabel 6M di bawah ini.',
        imageCaption: 'Pemetaan sumber daya 6M dalam usaha pembibitan dan budi daya unggul',
      },
      {
        heading: '3. Pemeliharaan, Pengendalian OPT, Panen & Pascapanen',
        visualKey: 'produksi_k3',
        body:
          'Perawatan rutin mencakup penyiraman terukur (pagi/sore), pemupukan berimbang (utamakan organik), pemantauan hama & penyakit sejak dini (OPT: ulat, kutu daun, jamur layu), serta penerapan pengendalian ramah lingkungan.\n\nStandar waktu panen & pascapanen menentukan kualitas jual:\n• Panen pagi hari saat suhu sejuk agar bibit maupun sayur/buah tetap segar dan tidak layu.\n• Lakukan sortasi ukuran, bersihkan sisa tanah, dan pisahkan produk cacat.\n• Kemas dalam keranjang bambu beralas kertas atau dus distribusi berventilasi agar tidak memar atau kepanasan di perjalanan!',
        imageCaption: 'Tahapan perawatan rutin, pengendalian hama, standar panen, dan distribusi aman',
      },
      {
        heading: '4. Perhitungan HPP, Harga Jual & BEP',
        visualKey: 'hpp',
        body:
          'Catat seluruh modal tetap (penyusutan greenhouse/rak semai/sprayer, promosi & buku catatan) serta biaya variabel (benih/bibit, media tanam, pupuk organik, tenaga kerja perawatan, dan kemasan/distribusi). Uji kelayakan usaha dengan rumus:\nBEP (unit) = Biaya Tetap ÷ (Harga Jual/unit − Biaya Variabel/unit)',
        imageCaption: 'Simulasi interaktif biaya pembibitan/budi daya, HPP, dan BEP panen',
      },
      {
        heading: '5. Alur Distribusi, Promosi & Evaluasi Usaha',
        visualKey: 'pemasaran',
        body:
          'Produk pertanian segar berpacu dengan waktu! Rancang alur distribusi sesingkat mungkin: panen pagi → sortir & kemas → langsung antar ke pembeli pre-order, warung sayur, pasar pagi, atau kios bibit mitra.\n\nPromosikan perkembangan pertumbuhan tanaman sejak minggu pertama lewat foto/video media sosial agar calon pembeli sudah memesan bahkan sebelum panen tiba! Tutup siklus dengan laporan evaluasi pertumbuhan, tingkat hidup bibit, dan laba bersih.',
        imageCaption: 'Strategi alur distribusi segar, promosi pra-panen, dan evaluasi kelayakan',
      },
    ],
    packagingLevels: {
      primer: 'Polibag/pot biodegradable berisi media lembap (untuk bibit) atau kertas/plastik food-grade berlubang sirkulasi udara (untuk hasil panen).',
      sekunder: 'Keranjang anyaman bambu / krat bersekat rapi lengkap dengan label varietas, umur bibit, atau tanggal panen segar.',
      tersier: 'Dus karton tebal berventilasi (bertanda "TANAMAN HIDUP / ATAS") agar suhu terjaga saat distribusi ke kios atau pembeli.',
      labelInfo: 'Nama komoditas & varietas unggul, tanggal semai/panen, petunjuk perawatan awal/simpan, nama kebun siswa & kontak pesan.',
    },
    keyConcepts: [
      { term: 'Bibit Unggul', definition: 'Benih/anakan bermutu tinggi yang cepat tumbuh, seragam, tahan hama penyakit, dan menghasilkan panen melimpah.' },
      { term: 'OPT (Organisme Pengganggu Tanaman)', definition: 'Hama (ulat, kutu, tikus) dan penyakit (jamur, bakteri, virus) yang dapat menurunkan mutu serta jumlah hasil panen.' },
      { term: 'Standar Waktu Panen', definition: 'Indikator kesiapan jual (umur hari, warna, ukuran, atau jumlah daun sejati pada bibit) agar kualitas maksimal.' },
      { term: 'Penanganan Pascapanen', definition: 'Rangkaian kegiatan setelah panen (sortasi, pembersihan, pendinginan, pengemasan) untuk menekan susut dan kerusakan.' },
      { term: 'Rantai Distribusi', definition: 'Alur penyaluran produk segar dari lokasi budi daya hingga tangan konsumen dengan jeda waktu sependek mungkin.' },
      { term: 'Tingkat Hidup (Survival Rate)', definition: 'Persentase bibit/komoditas yang tumbuh sehat hingga siap jual dibanding jumlah awal yang dibudidayakan.' },
    ],
    swotData: {
      strength: [
        'Greenhouse bambu/paranet melindungi bibit dan sayur dari hujan deras serta hama terbang.',
        'Bibit unggul lokal sudah beradaptasi dengan iklim sekitar sehingga mudah tumbuh saat dipindahkan pembeli.',
      ],
      weakness: [
        'Ketergantungan tinggi pada kedisiplinan jadwal penyiraman setiap hari termasuk akhir pekan.',
        'Hasil panen segar cepat layu bila distribusi tertunda lebih dari 1–2 hari.',
      ],
      opportunity: [
        'Tren berkebun pekarangan rumah (urban/home farming) meningkatkan permintaan bibit siap tanam.',
        'Warung makan, katering, dan guru sekolah menyukai pasokan sayur segar bebas pestisida keras.',
      ],
      threat: [
        'Serangan jamur layu atau kutu daun saat kelembapan musim hujan meningkat.',
        'Fluktuasi harga sayur di pasar tradisional ketika panen raya serentak.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: penyemai & penyiap media, petugas siram/pupuk, pengendali OPT, pemanen/sortir, dan pemasar/kas.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal simulasi Rp920.000 per siklus 40 paket bibit unggul & hasil panen segar.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Benih unggul bersertifikat, tanah humus/kompos/cocopeat, polibag/pot, pupuk organik, dan keranjang/dus distribusi.' },
      { key: 'Machine', label: 'Sarana & Alat', detail: 'Greenhouse bambu/paranet, rak semai, gembor, sprayer, gunting panen, sekop kecil, dan perlengkapan APD.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Persiapan sarana → semai bibit → perawatan & cek OPT → panen pagi → sortir → kemasan berventilasi → distribusi.' },
      { key: 'Market', label: 'Pasar', detail: 'Petani/pekebun hobi, rumah tangga sekitar, guru & warga sekolah, warung sayur, serta kios tanaman mitra.' },
    ],
    productionSteps: [
      { step: 1, title: 'Persiapan Sarana & Media Steril', detail: 'Bersihkan area greenhouse/bedengan, siapkan rak semai berdrainase baik, dan campur media tanam gembur subur.', k3Note: 'Gunakan sarung tangan dan sepatu kerja untuk melindungi diri dari duri/kotoran tanah.' },
      { step: 2, title: 'Pemilihan & Penyemaian Bibit Unggul', detail: 'Gunakan benih bersertifikat utuh, semai pada tray/polibag sesuai jarak ideal, dan beri label tanggal semai.', k3Note: 'Simpan sisa benih di tempat kering tertutup dan cuci tangan usai bekerja.' },
      { step: 3, title: 'Pemeliharaan & Pengendalian OPT', detail: 'Siram terukur pagi/sore, beri pupuk organik cair berkala, dan kendalikan hama sejak dini dengan pestisida nabati.', k3Note: 'Gunakan masker & kacamata saat menyemprot larutan nabati dan perhatikan arah angin.' },
      { step: 4, title: 'Panen Sesuai Standar & Sortasi', detail: 'Panen pagi hari saat suhu sejuk; seleksi bibit tegap berdaun sehat atau sayur segar bebas memar/busuk.', k3Note: 'Gunakan gunting panen bersih agar batang tidak luka dan terhindar dari infeksi.' },
      { step: 5, title: 'Pengemasan & Distribusi Cepat', detail: 'Tata rapi ke keranjang bambu/dus berventilasi dengan label varietas, lalu antarkan segera ke pembeli/kios mitra.', k3Note: 'Hindari menumpuk krat terlalu tinggi dan lindungi dari terik matahari langsung saat diangkut.' },
    ],
    hppData: {
      unitLabel: 'paket bibit/panen',
      batchSize: 40,
      fixedCost: 320000,
      variableCostPerUnit: 15000,
      marginPerUnit: 12000,
      breakdown: [
        { item: 'Penyusutan greenhouse bambu, rak semai & sprayer', amount: 240000, category: 'Tetap' },
        { item: 'Papan nama kebun, buku OPT & promosi cetak', amount: 80000, category: 'Tetap' },
        { item: 'Benih unggul, media kompos, polibag & pupuk organik', amount: 360000, category: 'Variabel' },
        { item: 'Tenaga kerja perawatan harian, OPT & panen', amount: 120000, category: 'Variabel' },
        { item: 'Overhead (air, pestisida nabati & kemasan/distribusi)', amount: 120000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Pre-order sejak masa semai/tanam lewat grup WhatsApp warga sekolah, RT, dan komunitas tani.',
        'Foto & video progres pertumbuhan harian di Instagram/TikTok untuk meyakinkan kualitas rawatan.',
        'Penjualan langsung di bazar sekolah/hari panen bersama dengan paket edukasi tanam mini.',
        'Distribusi titip jual ke kios tanaman hias, toko pertanian, atau warung sayur lokal terdekat.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah paket terjual & kecepatan habis', target: '≥ 34 dari 40 paket terjual dalam 2 hari pascapanen.' },
        { aspect: 'Teknis', indicator: 'Tingkat hidup bibit / kesegaran panen', target: 'Survival rate ≥ 90% dan susut rusak pascapanen < 5%.' },
        { aspect: 'Keuangan', indicator: 'Pelampauan BEP & keuntungan bersih', target: 'Melampaui BEP 16 paket dengan proyeksi laba Rp480.000.' },
      ],
    },
    reportChecklist: [
      'Profil Komoditas Unggul Pilihan & Alasan Kesesuaian Potensi Wilayah',
      'Perencanaan Sarana, Standar Bibit Unggul & Pemetaan 6M',
      'Jadwal Pemeliharaan Rutin & Laporan Pengendalian Hama/Penyakit (OPT)',
      'Standar Waktu Panen, Sortasi Pascapanen & Kemasan Berventilasi',
      'Peta Alur Distribusi Singkat dari Kebun ke Konsumen',
      'Rincian Biaya, HPP, Harga Jual & BEP',
      'Dokumentasi Promosi, Tingkat Hidup/Panen & Evaluasi Usaha',
    ],
    workedExample:
      'Studi Kasus Kelompok XII-3 — "Paket Bibit Unggul & Sayur Segar Greenhouse":\n• Target siklus: 40 paket siap jual.\n• Biaya Tetap (FC) = Rp320.000.\n• Total Biaya Variabel (Bahan baku benih/media/pupuk Rp360.000 + Tenaga kerja Rp120.000 + Overhead & kemasan distribusi Rp120.000) = Rp600.000 → VC/paket = Rp15.000.\n• Total Modal = Rp320.000 + Rp600.000 = Rp920.000 → HPP/paket = Rp23.000.\n• Harga Jual (P) ditetapkan Rp35.000/paket (margin Rp12.000).\n• BEP = Rp320.000 ÷ (Rp35.000 − Rp15.000) = Rp320.000 ÷ Rp20.000 = tepat 16 paket!\n• Laba bersih bila 40 paket terjual habis = (40 × Rp35.000) − Rp920.000 = Rp480.000.',
    reflectionQuestions: [
      'Apa saja risiko bila penyortiran dan penanganan pascapanen diabaikan sebelum produk didistribusikan?',
      'Mengapa panen pada pagi hari lebih disarankan untuk komoditas segar dan bibit tanaman?',
      'Hitung BEP bila Biaya Tetap Rp360.000, Biaya Variabel Rp12.000/paket, dan Harga Jual Rp30.000/paket!',
    ],
    practiceTask:
      'Pilih 1 komoditas pembibitan atau pemeliharaan bernilai jual tinggi di sekitarmu. Susun jadwal pemeliharaan & cek OPT mingguan, tentukan indikator waktu panen, gambar alur distribusi ke minimal 2 saluran pembeli, dan hitung BEP untuk 30 paket.',
  },

  // =========================================================================
  // 4. PENGOLAHAN — Makanan Fungsional (Kelas XII Genap)
  // =========================================================================
  {
    id: 'ba-pkwu-xii-genap-buku-pengolahan',
    subjectName: 'Prakarya dan Kewirausahaan',
    chapterNumber: 24,
    chapterLabel: 'Buku 4 · Pengolahan XII (Genap)',
    title: 'Wirausaha Makanan Fungsional, Legalitas & Sistem Konsinyasi',
    bookField: 'Pengolahan',
    bookGrade: 'XII',
    bookTheme: 'Makanan Fungsional, Legalitas & Konsinyasi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XII Semester Genap — Mengolah pangan fungsional berkhasiat kesehatan lengkap dengan pengenalan PIRT, merek, NPWP, 4 bauran promosi, serta perjanjian konsinyasi (konsinor–konsinyi).',
    coverKey: 'pengolahan_xii_genap',
    fase: 'Fase F',
    semester: 'Genap',
    estimatedMinutes: 60,
    sourceLabel: 'Buku Bacaan Bergambar PKWU Kelas XII',
    learningObjectives: [
      'Memahami konsep makanan fungsional (pangan bernilai tambah kesehatan) berbasis bahan herbal/nabati lokal.',
      'Mengenal legalitas usaha pangan (PIRT, pendaftaran merek, NPWP) serta merencanakan kapasitas produksi dan bahan baku.',
      'Melaksanakan pengolahan higienis berstandar K3 dapur dan kemasan 3 lapis kedap udara berlabel lengkap.',
      'Menghitung biaya produksi, HPP, harga jual, dan BEP dengan mempertimbangkan komisi mitra toko.',
      'Menerapkan 4 ragam promosi (periklanan, promosi penjualan, publisitas, penjualan pribadi) serta sistem konsinyasi (konsinor–konsinyi) beserta bagi hasil dan pemantauan kedaluwarsa.',
    ],
    summary:
      'Tren hidup sehat membuat masyarakat kini tidak hanya mencari makanan yang enak, tetapi juga menyehatkan—inilah yang disebut MAKANAN FUNGSIONAL! Contoh dekat di Indonesia adalah wedang jahe merah instan, jamu kunyit asam/temulawak modern, teh serai madu, atau camilan tinggi serat. Di buku pamungkas ini, kamu mempelajari pengolahan higienis sekaligus aspek bisnis profesional: pengenalan legalitas (PIRT, merek, NPWP), 4 strategi promosi, serta aturan lengkap titip jual (konsinyasi) antara konsinor dan konsinyi!',
    sections: [
      {
        heading: '1. Konsep Makanan Fungsional & Peluang Pasar Kesehatan',
        visualKey: 'wirausaha',
        body:
          'Makanan fungsional adalah pangan olahan yang—selain memberi zat gizi dasar—memiliki manfaat tambahan bagi kesehatan dan kebugaran tubuh (seperti menghangatkan badan, menjaga daya tahan, membantu pencernaan, atau kaya antioksidan). Rempah khas Nusantara seperti jahe merah, kunyit, temulawak, serai, kayu manis, dan madu adalah bahan baku emas yang melimpah!\n\nDengan mengemas rempah tersebut menjadi serbuk instan siap seduh, sirup herbal, atau camilan fungsional rendah gula, produkmu menjadi praktis, higienis, dan digemari pelajar hingga orang tua.',
        highlights: [
          'Manfaat Tambahan Kesehatan & Daya Tahan Tubuh',
          'Bahan Emas Lokal: Jahe Merah, Kunyit, Temulawak, Madu',
          'Praktis Siap Seduh & Higienis Tanpa Pengawet Keras',
          'Target Pasar: Keluarga, Pekerja, Lansia & Anak Muda',
          'SWOT Produk Herbal Modern vs Minuman Pabrikan',
        ],
        imageCaption: 'Inovasi wirausaha makanan dan minuman fungsional berbasis rempah lokal',
      },
      {
        heading: '2. Legalitas Usaha, Kapasitas Produksi & Sumber Daya 6M',
        visualKey: '6m',
        body:
          'Saat produk pangan siap dipasarkan secara luas, LEGALITAS membangun rasa aman pembeli dan membuka pintu toko ritel!\n• PIRT (Pangan Industri Rumah Tangga): Izin edar untuk produk pangan olahan kering/tahan simpan skala rumah tangga dari Dinas Kesehatan.\n• Pendaftaran Merek (HAKI): Melindungi nama dan logo produk agar tidak ditiru pihak lain.\n• NPWP (Nomor Pokok Wajib Pajak): Identitas administrasi resmi pelaku usaha yang taat aturan.\n\nRencanakan pula kapasitas produksi realistis (berapa boks per minggu sesuai alat & pasokan rempah segar) serta petakan sumber daya 6M berikut ini.',
        imageCaption: 'Legalitas usaha (PIRT, merek, NPWP), kapasitas produksi, dan pemetaan 6M',
      },
      {
        heading: '3. Produksi Higienis, K3 Dapur & Kemasan 3 Lapis Kedap Lembap',
        visualKey: 'produksi_k3',
        body:
          'Produk fungsional berbasis rempah bubuk atau herbal sangat sensitif terhadap uap air dan aroma luar. Pastikan pencucian rimpang bersih dari tanah, pemasakan hingga kering/mengkristal sempurna, pendinginan higienis, lalu segera disegel dalam sachet aluminium foil (primer) agar khasiat dan aromanya awet!\n\nTambahkan kotak karton kraft modern (sekunder) dan dus pengiriman (tersier) lengkap dengan label komposisi, manfaat umum (tanpa klaim obat berlebihan!), dan tanggal kedaluwarsa yang jelas.',
        imageCaption: 'Tahapan pengolahan minuman fungsional higienis, K3 dapur, dan kemasan 3 lapis',
      },
      {
        heading: '4. Perhitungan HPP, Margin Komisi Konsinyasi & BEP',
        visualKey: 'hpp',
        body:
          'Penting! Jika produkmu dititip jual ke toko mitra (konsinyasi), perhitungkan komisi toko (umumnya 15–20%) saat merancang harga jual agar margin bersih usahamu tetap aman. Gunakan simulasi interaktif di bawah ini untuk memantau HPP per boks, BEP, dan proyeksi laba!',
        imageCaption: 'Simulasi interaktif HPP, BEP, dan margin produk makanan fungsional',
      },
      {
        heading: '5. Empat Ragam Promosi & Sistem Konsinyasi (Konsinor–Konsinyi)',
        visualKey: 'pemasaran',
        body:
          'Kuasai 4 ragam promosi terpadu agar produk cepat dikenal:\n1. Periklanan (Advertising): Poster cetak, brosur edukasi rempah, dan iklan digital/media sosial.\n2. Promosi Penjualan (Sales Promotion): Diskon perdana, beli 2 gratis 1, atau kupon tester.\n3. Publisitas (Publicity): Liputan kegiatan sekolah, konten edukasi manfaat jahe/kunyit tanpa kesan memaksa.\n4. Penjualan Pribadi (Personal Selling): Menyapa dan menawarkan langsung sampel seduh hangat di bazar.\n\nPahami juga aturan resmi KONSINYASI (titip jual):\n• Konsinor = Pemilik barang / produsen (tim siswa).\n• Konsinyi = Pihak toko / penjual yang menerima titipan barang.\n• Wajib dibuat surat perjanjian tertulis berisi jumlah barang, harga jual, persentase bagi hasil/komisi, jadwal pembayaran, penanganan retur rusak, dan pemantauan TANGGAL KEDALUWARSA (sistem FEFO: First Expired, First Out!).',
        imageCaption: 'Empat strategi promosi dan mekanisme perjanjian konsinyasi (konsinor–konsinyi)',
      },
    ],
    packagingLevels: {
      primer: 'Sachet aluminium foil food-grade kedap udara & lembap (isi serbuk jahe/rempah instan) agar aroma serta khasiat tetap utuh.',
      sekunder: 'Kotak karton kraft/hijau modern isi 5 sachet dilengkapi info saran seduh, nomor edukasi PIRT, logo merek & segel rapi.',
      tersier: 'Kardus master berisi 25 boks sekunder bersekat rapi untuk pengiriman dan stok rak toko konsinyasi.',
      labelInfo: 'Nama produk & merek, komposisi rempah, netto, saran penyajian, kode produksi, TANGGAL KEDALUWARSA, ruang izin PIRT/Halal & kontak.',
    },
    keyConcepts: [
      { term: 'Makanan Fungsional', definition: 'Pangan olahan yang mengandung komponen bioaktif alami sehingga memberi manfaat tambahan bagi kesehatan tubuh.' },
      { term: 'PIRT', definition: 'Sertifikat Produksi Pangan Industri Rumah Tangga sebagai izin edar resmi untuk produk pangan tahan simpan skala mikro/kecil.' },
      { term: 'Pendaftaran Merek & NPWP', definition: 'Merek melindungi identitas nama/logo usaha; NPWP adalah nomor administrasi pajak bagi pelaku usaha resmi.' },
      { term: 'Konsinor', definition: 'Pemilik barang atau produsen yang menitipkan produknya kepada pihak toko untuk dijualkan.' },
      { term: 'Konsinyi', definition: 'Pihak toko atau penjual penerima titipan barang yang memperoleh komisi/bagi hasil dari barang yang terjual.' },
      { term: 'FEFO (First Expired, First Out)', definition: 'Aturan penataan stok rak konsinyasi: barang dengan tanggal kedaluwarsa lebih dekat diletakkan paling depan.' },
    ],
    swotData: {
      strength: [
        'Jahe merah, kunyit, temulawak, dan serai mudah diperoleh segar di pasar lokal.',
        'Rasa hangat alami disukai semua usia serta dikemas praktis sekali seduh.',
      ],
      weakness: [
        'Proses kristalisasi gula/serbuk instan membutuhkan kontrol api teliti agar tidak gosong.',
        'Pengurusan izin edar PIRT/merek asli membutuhkan waktu dan biaya saat usaha diseriusi.',
      ],
      opportunity: [
        'Kesadaran masyarakat menjaga imunitas tubuh membuka pasar rutin sepanjang tahun.',
        'Sangat cocok ditempatkan di rak konsinyasi apotek lokal, toko herbal, dan minimarket.',
      ],
      threat: [
        'Persaingan dengan merek jamu instan pabrikan berskala nasional.',
        'Kerusakan gumpal/jamur bila segel sachet tidak kedap udara atau melewati tanggal kedaluwarsa.',
      ],
    },
    sixMData: [
      { key: 'Man', label: 'Manusia', detail: 'Tim 5 siswa: peramu herbal, operator ekstraksi/kristalisasi, QC & kontrol kedaluwarsa, pengemas, dan admin konsinyasi.' },
      { key: 'Money', label: 'Uang / Modal', detail: 'Modal simulasi Rp1.150.000 untuk memproduksi 50 boks wedang jahe merah & rempah fungsional siap titip jual.' },
      { key: 'Material', label: 'Bahan Baku', detail: 'Jahe merah, kunyit, temulawak, serai, madu/gula aren pilihan, serta kemasan 3 lapis kedap lembap.' },
      { key: 'Machine', label: 'Peralatan', detail: 'Kompor gas, wajan antikarat, blender/parutan, saringan halus, ayakan, timbangan digital, dan heat sealer.' },
      { key: 'Method', label: 'Metode Kerja', detail: 'Sortasi & cuci → ekstraksi & saring → kristalisasi kering → ayak halus → dinginkan → segel sachet → distribusi FEFO.' },
      { key: 'Market', label: 'Pasar', detail: 'Guru, keluarga, toko oleh-oleh, warung kopi/teh, koperasi sekolah, serta mitra toko konsinyi lokal.' },
    ],
    productionSteps: [
      { step: 1, title: 'Sortasi & Sanitasi Rimpang Segar', detail: 'Pilih rimpang jahe merah, kunyit, dan temulawak segar tak busuk, kupas seperlunya, lalu sikat bersih di air mengalir.', k3Note: 'Gunakan celemek, penutup kepala, sarung tangan, dan pisahkan talenan dari bahan lain.' },
      { step: 2, title: 'Ekstraksi & Penyaringan', detail: 'Haluskan rimpang dengan sedikit air matang lalu peras/saring ampasnya agar dihasilkan sari rempah murni.', k3Note: 'Pastikan tangan jauh dari pisau blender dan kabel listrik tetap kering.' },
      { step: 3, title: 'Kristalisasi & Pengeringan Serbuk', detail: 'Masak sari bersama gula/madu sambil diaduk konstan hingga mengering menjadi serbuk halus berwarna cerah.', k3Note: 'Awas uap dan cairan gula panas; gunakan sarung tangan tahan panas serta spatula panjang.' },
      { step: 4, title: 'Pendinginan, Pengayakan & Uji Rasa', detail: 'Ayak serbuk agar rata lembut, dinginkan sempurna, lalu seduh sampel untuk uji aroma dan kepekatan rasa.', k3Note: 'Jangan memasukkan serbuk hangat ke dalam sachet agar tidak berembun dan menggumpal.' },
      { step: 5, title: 'Segel 3 Lapis, Label & Distribusi FEFO', detail: 'Kemas ke sachet foil (primer), boks berlabel kedaluwarsa (sekunder), dan dus distribusi (tersier) ke toko konsinyi.', k3Note: 'Catat kode batch, tanggal kedaluwarsa, dan jumlah stok pada buku serah terima konsinyasi.' },
    ],
    hppData: {
      unitLabel: 'boks (5 sachet)',
      batchSize: 50,
      fixedCost: 350000,
      variableCostPerUnit: 16000,
      marginPerUnit: 12000,
      breakdown: [
        { item: 'Penyusutan kompor, wajan, blender, ayakan & sealer', amount: 200000, category: 'Tetap' },
        { item: 'Pengenalan legalitas, desain merek & cetak promosi', amount: 150000, category: 'Tetap' },
        { item: 'Bahan baku rempah (jahe merah, kunyit, temulawak, madu)', amount: 450000, category: 'Variabel' },
        { item: 'Tenaga kerja pengolahan, kristalisasi & pengemasan', amount: 150000, category: 'Variabel' },
        { item: 'Overhead (gas, listrik, air & kemasan 3 lapis foil)', amount: 200000, category: 'Variabel' },
      ],
    },
    marketingData: {
      channels: [
        'Periklanan: poster cetak & konten edukasi singkat manfaat rempah Nusantara di Instagram/WhatsApp.',
        'Promosi penjualan: paket hemat beli 2 boks diskon 10% atau bonus 1 sachet tester varian baru.',
        'Publisitas & penjualan pribadi: sediakan cangkir seduh hangat gratis di bazar sekolah agar pengunjung mencicipi langsung.',
        'Konsinyasi resmi (konsinor–konsinyi): surat perjanjian bagi hasil 15% di toko lokal, koperasi, dan kedai herbal dengan kontrol FEFO.',
      ],
      evaluation: [
        { aspect: 'Pasar', indicator: 'Jumlah boks terjual & kinerja rak konsinyasi', target: '≥ 42 dari 50 boks terjual di minimal 3 titik konsinyi aktif.' },
        { aspect: 'Teknis', indicator: 'Kekeringan serbuk, segel sachet & masa simpan', target: '0 sachet menggumpal/bocor dan label kedaluwarsa tertera jelas.' },
        { aspect: 'Keuangan', indicator: 'Kesesuaian pembayaran konsinyi & BEP', target: 'Melampaui BEP 19 boks dengan proyeksi laba Rp600.000.' },
      ],
    },
    reportChecklist: [
      'Konsep Produk Makanan Fungsional & Manfaat Bahan Lokal',
      'Pengenalan Legalitas Usaha (PIRT, Pendaftaran Merek & NPWP)',
      'Perencanaan Kapasitas Produksi, Bahan Baku & Pemetaan 6M',
      'Dokumentasi Pengolahan Higienis, K3 & Kemasan 3 Lapis Kedap Lembap',
      'Rincian Biaya, HPP, Harga Jual (Termasuk Komisi) & BEP',
      'Rencana 4 Ragam Promosi (Iklan, Sales Promo, Publisitas, Personal Selling)',
      'Draf Surat Perjanjian Konsinyasi (Konsinor–Konsinyi, Bagi Hasil & Kedaluwarsa)',
    ],
    workedExample:
      'Studi Kasus Kelompok XII-4 — "Wedang Jahe Merah & Kunyit Temulawak Instan (5 Sachet/Boks)":\n• Kapasitas batch: 50 boks.\n• Biaya Tetap (FC) = Rp350.000.\n• Total Biaya Variabel (Bahan rempah Rp450.000 + Tenaga kerja Rp150.000 + Overhead & kemasan 3 lapis Rp200.000) = Rp800.000 → VC/boks = Rp16.000.\n• Total Modal = Rp350.000 + Rp800.000 = Rp1.150.000 → HPP/boks = Rp23.000.\n• Harga Jual (P) ditetapkan Rp35.000/boks (margin kotor Rp12.000; jika titip konsinyi komisi 15% = Rp5.250 maka margin bersih tetap sehat!).\n• BEP = Rp350.000 ÷ (Rp35.000 − Rp16.000) = Rp350.000 ÷ Rp19.000 = 18,42 → minimal 19 boks terjual!\n• Laba penjualan langsung bila 50 boks terjual = (50 × Rp35.000) − Rp1.150.000 = Rp600.000.',
    reflectionQuestions: [
      'Jelaskan perbedaan peran konsinor dan konsinyi, serta mengapa tanggal kedaluwarsa wajib dicantumkan di surat perjanjian!',
      'Apa fungsi PIRT, pendaftaran merek, dan NPWP saat usaha makanan fungsional ingin berkembang lebih besar?',
      'Hitung BEP bila Biaya Tetap Rp380.000, Biaya Variabel Rp15.000/boks, dan Harga Jual Rp35.000/boks!',
    ],
    practiceTask:
      'Susun rancangan usaha 1 makanan/minuman fungsional pilihanmu: sebutkan bahan rempah lokal & manfaatnya, jelaskan langkah pengenalan legalitas (PIRT, merek, NPWP), susun 4 ide promosi (periklanan, promosi penjualan, publisitas, penjualan pribadi), dan buat draf ringkas surat perjanjian konsinyasi antara konsinor dan konsinyi.',
  },
];
