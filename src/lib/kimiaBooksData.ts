import { buildCuratedBooks } from './curatedBookBuilder';

export const KIMIA_BOOKS = buildCuratedBooks([
  // === KELAS X GANJIL (4 buku) ===
  {
    id: 'kimia_x_ganjil_bab1',
    subjectName: 'Kimia',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Hakikat Ilmu Kimia dan Kimia Hijau',
    theme: 'Metode Ilmiah, Keselamatan Kerja, dan Green Chemistry',
    subtitle: 'Memahami susunan materi serta merancang proses kimia ramah lingkungan',
    palette: 'emerald',
    motif: 'chem_green',
    eyebrow: 'KIMIA X · GANJIL',
    chips: ['Metode Ilmiah', 'Alat Lab & K3', 'Kimia Hijau'],
    minutes: 45,
    objectives: [
      'Menjelaskan ruang lingkup ilmu kimia serta perannya dalam kehidupan sehari-hari.',
      'Menguasai tahapan metode ilmiah, alat laboratorium dasar, dan simbol bahaya.',
      'Menerapkan prinsip Kimia Hijau (Green Chemistry) untuk mencegah limbah dan pemanasan global.',
    ],
    summary:
      'Ilmu kimia mempelajari susunan, struktur, sifat, serta perubahan materi beserta energi yang menyertainya—hadir mulai dari obat-obatan, pupuk pertanian, makanan, hingga energi bersih masa depan.',
    sections: [
      {
        heading: '1. Peran Ilmu Kimia di Sekitar Kita',
        body: 'Kimia berperan vital dalam kesehatan (obat-obatan dan vaksin), pertanian (pupuk dan pestisida ramah lingkungan), industri pangan (pengawet alami dan kemasan aman), serta energi alternatif (baterai dan sel surya). Memahami kimia membuat kita menjadi konsumen dan warga yang kritis.',
        highlights: [
          'Kimia mengkaji struktur, sifat, perubahan materi, dan energinya.',
          'Terhubung erat dengan kesehatan, pangan, pertanian, dan energi.',
          'Menjadi jembatan antara ilmu fisika dan biologi.',
        ],
        caption: 'Jejak ilmu kimia dalam produk harian di rumah dan lingkungan sekolah.',
      },
      {
        heading: '2. Metode Ilmiah dan Keselamatan Kerja',
        body: 'Penyelidikan kimia berjalan sistematis: merumuskan masalah → menyusun hipotesis → merancang dan melakukan eksperimen → mengolah data → menarik kesimpulan. Di laboratorium, siswa wajib mengenal fungsi alat (gelas ukur, pipet tetes, labu Erlenmeyer) dan mematuhi simbol bahaya: mudah terbakar, korosif, beracun, serta iritasi.',
        highlights: [
          'Gunakan jas lab, kacamata pelindung, dan sarung tangan saat praktikum.',
          'Kenali fungsi alat: gelas ukur (volume), Erlenmeyer (titrasi/reaksi).',
          'Baca label simbol GHS (korosif, beracun, mudah terbakar) sebelum memakai zat.',
        ],
        caption: 'Peralatan kaca laboratorium standar dan simbol keselamatan bahan kimia.',
      },
      {
        heading: '3. Kimia Hijau (Green Chemistry)',
        body: 'Kimia hijau adalah pendekatan perancangan produk dan proses kimia guna mengurangi atau menghilangkan penggunaan zat berbahaya bagi manusia dan alam. Prinsip intinya meliputi pencegahan limbah sejak awal, penggunaan bahan baku terbarukan, efisiensi energi, katalis ramah lingkungan, dan pengurangan emisi gas rumah kaca.',
        highlights: [
          'Mencegah limbah jauh lebih baik daripada mengolahnya.',
          'Utamakan bahan baku terbarukan dan pelarut aman seperti air.',
          'Hemat energi dengan merancang reaksi pada suhu/tekanan ruang.',
        ],
        caption: 'Pilar kimia hijau untuk menekan limbah berbahaya dan pemanasan global.',
      },
    ],
    concepts: [
      ['Ilmu Kimia', 'Cabang IPA yang mempelajari susunan, struktur, sifat, perubahan materi, dan energinya.'],
      ['Hipotesis', 'Dugaan ilmiah sementara yang akan diuji melalui eksperimen terkontrol.'],
      ['Korosif', 'Sifat bahan kimia yang dapat merusak jaringan kulit atau logam.'],
      ['Kimia Hijau', 'Desain proses kimia berkelanjutan yang meminimalkan zat berbahaya.'],
    ],
    workedExample:
      'Studi Kasus: Pembuatan sabun cuci tangan ramah lingkungan. Alih-alih memakai surfaktan sulfat keras dari minyak bumi dan pewangi sintetis berlebihan, pendekatan kimia hijau memanfaatkan minyak nabati terbarukan, soda api secukupnya secara stoikiometris (minim sisa basa), dan minyak atsiri alami.',
    reflections: [
      'Mengapa simbol bahaya bahan kimia dibuat seragam secara internasional?',
      'Sebutkan satu kebiasaan di rumah yang sudah menerapkan prinsip kimia hijau!',
    ],
    practiceTask:
      'Amati 3 produk rumah tangga (deterjen, pemutih, cairan pembersih). Catat komposisi utama, peringatan bahaya pada kemasan, lalu tulis ide pengganti ramah lingkungan menurut prinsip kimia hijau.',
  },
  {
    id: 'kimia_x_ganjil_bab2',
    subjectName: 'Kimia',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Struktur Atom dan Nanoteknologi',
    theme: 'Evolusi Model Atom, Notasi Nuklida, dan Skala Nano',
    subtitle: 'Dari bola pejal Dalton hingga mekanika kuantum dan material 10⁻⁹ m',
    palette: 'cyan',
    motif: 'chem_atom',
    eyebrow: 'KIMIA X · GANJIL',
    chips: ['5 Model Atom', 'Isotop/Isobar', 'Nanoteknologi'],
    minutes: 50,
    objectives: [
      'Menjelaskan perkembangan model atom dari Dalton hingga Mekanika Kuantum.',
      'Menentukan jumlah proton, neutron, elektron serta membedakan isotop, isobar, dan isoton.',
      'Mengenali pemanfaatan nanoteknologi pada skala 10⁻⁹ meter.',
    ],
    summary:
      'Atom adalah partikel penyusun dasar materi yang tersusun atas proton (+), neutron (0), dan elektron (−). Pemahaman atom modern melahirkan nanoteknologi yang mengubah wajah energi surya, filter air, dan pengobatan presisi.',
    sections: [
      {
        heading: '1. Perkembangan Lima Model Atom',
        body: 'Dalton menggambarkan atom sebagai bola pejal tak terbagi. Thomson mengusulkan bola bermuatan positif dengan elektron tersebar (roti kismis). Rutherford menemukan inti kecil bermuatan positif di pusat atom dikelilingi elektron di ruang hampa. Bohr menyempurnakan bahwa elektron mengorbit pada kulit tingkat energi tetap. Mekanika Kuantum menyatakan posisi pasti elektron tidak diketahui, hanya peluang menemukannya di dalam orbital.',
        highlights: [
          'Dalton (pejal) → Thomson (roti kismis) → Rutherford (inti atom).',
          'Bohr memperkenalkan lintasan/kulit energi diskrit.',
          'Mekanika kuantum memperkenalkan konsep daerah peluang (orbital).',
        ],
        caption: 'Evolusi visual lima model atom sepanjang sejarah sains.',
      },
      {
        heading: '2. Notasi Atom: Isotop, Isobar, dan Isoton',
        body: 'Susunan atom ditulis dengan lambang ᴬ_Z X: Z adalah nomor atom (jumlah proton; pada atom netral = jumlah elektron), A adalah nomor massa (proton + neutron). Jadi jumlah neutron = A − Z. Unsur-unsur dapat dikelompokkan menjadi isotop (proton sama), isobar (nomor massa A sama), dan isoton (jumlah neutron sama).',
        highlights: [
          'Nomor atom Z = p⁺ (netral: p⁺ = e⁻).',
          'Nomor massa A = p⁺ + n⁰ → n⁰ = A − Z.',
          'Isotop (p sama), Isobar (A sama), Isoton (n sama).',
        ],
        caption: 'Cara cepat membaca nomor atom, nomor massa, dan jumlah neutron.',
      },
      {
        heading: '3. Aplikasi dalam Nanoteknologi',
        body: 'Nanoteknologi merekayasa material pada skala nanometer (10⁻⁹ m, sekitar 100.000 kali lebih tipis dari sehelai rambut!). Pada skala nano, rasio luas permukaan terhadap volume melonjak drastis sehingga memunculkan sifat baru—diterapkan pada sel surya efisien, membran filter air bersih, serta penghantaran obat tepat sasaran ke sel kanker.',
        highlights: [
          'Skala nano: 1 nm = 10⁻⁹ meter (1 hingga 100 nm).',
          'Luas permukaan besar membuat material nano sangat reaktif.',
          'Aplikasi nyata: filter air nano, panel surya, obat presisi.',
        ],
        caption: 'Perbandingan ukuran atom, nanopartikel, bakteri, dan rambut manusia.',
      },
    ],
    concepts: [
      ['Proton/Neutron/Elektron', 'Tiga partikel subatom: p⁺ (+), n⁰ (netral), dan e⁻ (−).'],
      ['Orbital', 'Daerah di sekitar inti dengan kebolehjadian tertinggi menemukan elektron.'],
      ['Isotop', 'Atom-atom unsur sama (nomor atom Z sama) tetapi nomor massa berbeda.'],
      ['Nanometer (nm)', 'Satuan panjang 10⁻⁹ meter tempat rekayasa nanoteknologi bekerja.'],
    ],
    workedExample:
      'Tentukan jumlah proton, elektron, dan neutron pada atom karbon ¹⁴₆C!\n• Z = 6 → proton = 6, elektron = 6 (atom netral).\n• A = 14 → neutron = A − Z = 14 − 6 = 8.\nBandingkan dengan ¹²₆C (6 proton, 6 neutron): keduanya adalah ISOTOP karbon.',
    reflections: [
      'Mengapa eksperimen lempeng emas Rutherford membuktikan sebagian besar atom adalah ruang hampa?',
      'Potensi apa yang dimiliki nanoteknologi untuk membantu penyediaan air bersih di daerah pedesaan?',
    ],
    practiceTask:
      'Tentukan jumlah p⁺, e⁻, dan n⁰ untuk pasangan atom ¹⁴₇N, ¹⁴₆C, ¹⁵₇N, dan ¹⁶₈O. Kelompokkan mana yang merupakan pasangan isotop, isobar, dan isoton.',
  },
  {
    id: 'kimia_x_ganjil_bab3',
    subjectName: 'Kimia',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Konfigurasi Elektron dan Tabel Periodik',
    theme: 'Kulit 2n², Aufbau, Pauli, Hund, dan Sifat Keperiodikan',
    subtitle: 'Memprediksi letak dan sifat unsur dari susunan elektron terluarnya',
    palette: 'blue',
    motif: 'chem_atom',
    eyebrow: 'KIMIA X · GANJIL',
    chips: ['Aufbau/Hund', 'Periode & Gol.', 'Sifat Periodik'],
    minutes: 50,
    objectives: [
      'Menulis konfigurasi elektron berdasarkan model kulit Bohr maupun subkulit kuantum.',
      'Menentukan letak periode dan golongan unsur dalam Sistem Periodik Unsur (SPU).',
      'Menganalisis tren jari-jari atom, energi ionisasi, afinitas elektron, dan keelektronegatifan.',
    ],
    summary:
      'Peta rahasia kimia terletak pada Sistem Periodik Unsur (SPU). Dengan membaca konfigurasi elektron terluar (valensi), kita dapat memprediksi apakah suatu unsur bersifat logam reaktif, gas mulia stabil, atau nonlogam kuat.',
    sections: [
      {
        heading: '1. Penulisan Konfigurasi Elektron',
        body: 'Menurut Bohr, elektron mengisi kulit K, L, M, N dengan kapasitas maksimum 2n² (2, 8, 18, 32). Berdasarkan mekanika kuantum, pengisian subkulit mengikuti Aturan Aufbau (dari tingkat energi terendah: 1s, 2s, 2p, 3s, 3p, 4s, 3d, ...), Larangan Pauli (maksimal 2 elektron per orbital dengan spin berlawanan), dan Aturan Hund (isi orbital setingkat satu per satu sebelum berpasangan).',
        highlights: [
          'Kapasitas kulit Bohr: K=2, L=8, M=18, N=32 (2n²).',
          'Urutan Aufbau: 1s → 2s → 2p → 3s → 3p → 4s → 3d.',
          'Aturan Hund mencegah elektron berpasangan terlalu dini.',
        ],
        caption: 'Diagram tangga pengisian subkulit berdasarkan aturan Aufbau.',
      },
      {
        heading: '2. Hubungan dengan Tabel Periodik (SPU)',
        body: 'Elektron di kulit terluar disebut elektron valensi yang menentukan sifat kimia unsur. Dalam SPU modern, jumlah kulit yang terisi menunjukkan nomor periode (baris horizontal), sedangkan jumlah elektron valensi menunjukkan nomor golongan (kolom vertikal). Unsur segolongan umumnya memiliki sifat kimia mirip.',
        highlights: [
          'Periode = jumlah kulit utama terbesar (n maks).',
          'Golongan = susunan elektron valensi.',
          'Unsur segolongan memiliki pola reaksi kimia yang seragam.',
        ],
        caption: 'Pemetaan blok s, p, d, dan f pada Sistem Periodik Unsur modern.',
      },
      {
        heading: '3. Sifat Keperiodikan Unsur',
        body: 'Keempat sifat utama berubah teratur di SPU: Jari-jari atom makin besar dari atas ke bawah (kulit bertambah) dan makin kecil dari kiri ke kanan (tarikan inti menguat). Sebaliknya, Energi Ionisasi (energi melepas elektron), Afinitas Elektron (energi menyerap elektron), dan Keelektronegatifan (tarik elektron ikatan) cenderung makin besar dari kiri ke kanan dan makin kecil ke bawah.',
        highlights: [
          'Jari-jari atom: ↓ membesar, → mengecil.',
          'Energi ionisasi & keelektronegatifan: ↓ mengecil, → membesar.',
          'Fluorin (F) merupakan unsur paling elektronegatif di SPU.',
        ],
        caption: 'Arah panah tren empat sifat keperiodikan unsur di tabel periodik.',
      },
    ],
    concepts: [
      ['Elektron Valensi', 'Elektron di kulit terluar yang berperan dalam ikatan kimia.'],
      ['Asas Aufbau', 'Pengisian elektron dimulai dari subkulit berenergi paling rendah.'],
      ['Energi Ionisasi', 'Energi minimum untuk melepas satu elektron terluar dari atom gas.'],
      ['Keelektronegatifan', 'Kecenderungan atom menarik pasangan elektron dalam ikatan kimia.'],
    ],
    workedExample:
      'Tentukan konfigurasi, periode, dan golongan dari ₁₇Cl!\n• Bohr: 2 · 8 · 7 → 3 kulit (Periode 3), 7 valensi (Golongan VIIA).\n• Subkulit: 1s² 2s² 2p⁶ 3s² 3p⁵ (blok p, valensi 3s² 3p⁵ → Golongan VIIA, Periode 3).',
    reflections: [
      'Mengapa jari-jari atom dalam satu periode justru mengecil saat nomor atom bertambah dari kiri ke kanan?',
      'Mengapa unsur golongan VIIIA (gas mulia) sangat sulit bereaksi?',
    ],
    practiceTask:
      'Tuliskan konfigurasi elektron subkulit serta tentukan letak periode dan golongan untuk unsur ₁₁Na, ₁₂Mg, ₈O, dan ₂₀Ca. Urutkan keempatnya dari jari-jari atom terkecil ke terbesar.',
  },
  {
    id: 'kimia_x_ganjil_bab4',
    subjectName: 'Kimia',
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Ikatan Kimia dan Persamaan Reaksi',
    theme: 'Ikatan Ion, Kovalen, Logam, dan Simbol Persamaan Kimia',
    subtitle: 'Bagaimana atom bergabung mencapai kestabilan duplet dan oktet',
    palette: 'purple',
    motif: 'chem_bond',
    eyebrow: 'KIMIA X · GANJIL',
    chips: ['Ikatan Ion', 'Kovalen', 'Persamaan Reaksi'],
    minutes: 50,
    objectives: [
      'Membedakan mekanisme pembentukan ikatan ion, kovalen, dan ikatan logam.',
      'Menjelaskan aturan duplet/oktet pada pembentukan senyawa stabil.',
      'Menulis dan membaca persamaan reaksi lengkap dengan simbol wujud zat.',
    ],
    summary:
      'Atom-atom berinteraksi melalui ikatan kimia agar mencapai susunan elektron stabil seperti gas mulia (kaidah duplet 2 atau oktet 8). Bab ini juga memperkenalkan tata tulis persamaan reaksi kimia.',
    sections: [
      {
        heading: '1. Ikatan Ion (Serah Terima Elektron)',
        body: 'Ikatan ion terbentuk akibat serah terima elektron antara atom logam (melepas elektron membentuk kation positif, misal Na⁺) dan atom nonlogam (menerima elektron membentuk anion negatif, misal Cl⁻). Gaya tarik elektrostatik membentuk kristal ionik keras bertitik leleh tinggi seperti garam dapur NaCl.',
        highlights: [
          'Logam + nonlogam → serah terima elektron.',
          'Kation (+) dan anion (−) tarik-menarik secara elektrostatik.',
          'Contoh khas: NaCl, MgO, CaF₂.',
        ],
        caption: 'Transfer satu elektron dari atom natrium (Na) ke atom klorin (Cl).',
      },
      {
        heading: '2. Ikatan Kovalen & Ikatan Logam',
        body: 'Ikatan kovalen terbentuk melalui pemakaian bersama pasangan elektron antaratom nonlogam—berupa ikatan tunggal (H₂O), rangkap dua (O₂), rangkap tiga (N₂), maupun kovalen koordinasi (salah satu atom menyumbang pasangan elektron). Sementara itu, ikatan logam terjadi antara ion-ion positif logam dengan "lautan" elektron valensi yang bebas bergerak sehingga logam lentur dan menghantarkan listrik.',
        highlights: [
          'Kovalen: nonlogam + nonlogam (pakai bersama elektron).',
          'Logam: kation logam dikelilingi lautan elektron bebas.',
          'Lautan elektron membuat logam mudah ditempa & konduktor baik.',
        ],
        caption: 'Perbandingan ikatan kovalen (berbagi pasangan elektron) dan lautan elektron logam.',
      },
      {
        heading: '3. Pengenalan Persamaan Reaksi',
        body: 'Perubahan kimia ditulis dengan zat pereaksi (reaktan) di kiri dan zat hasil reaksi (produk) di kanan, dipisahkan tanda panah (→). Setiap zat dilengkapi simbol wujud: padat (s), cair murni (l), gas (g), dan larutan berair (aq). Jumlah atom tiap unsur di kiri dan kanan wajib disetarakan memakai koefisien.',
        highlights: [
          'Format: Reaktan → Produk.',
          'Simbol wujud: (s) padat, (l) cair, (g) gas, (aq) larutan air.',
          'Setarakan dengan koefisien di depan rumus, bukan mengubah indeks!',
        ],
        caption: 'Anatomi persamaan reaksi setara lengkap dengan simbol wujud zat.',
      },
    ],
    concepts: [
      ['Kaidah Oktet/Duplet', 'Kecenderungan atom memiliki 8 elektron valensi (atau 2 untuk H/He) agar stabil.'],
      ['Ikatan Ion', 'Ikatan hasil gaya tarik kation dan anion akibat serah terima elektron.'],
      ['Ikatan Kovalen', 'Ikatan hasil pemakaian bersama pasangan elektron antar nonlogam.'],
      ['Reaktan & Produk', 'Zat mula-mula (kiri) dan zat baru hasil reaksi (kanan panah).'],
    ],
    workedExample:
      'Setarakan reaksi pembakaran metana:\nCH₄(g) + O₂(g) → CO₂(g) + H₂O(g)\n1. Setarakan H: di kiri 4 H → beri koefisien 2 di H₂O.\n2. Hitung O di kanan: 2 + 2 = 4 O → beri koefisien 2 di O₂.\nHasil setara: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g).',
    reflections: [
      'Mengapa garam dapur padat (NaCl) keras namun rapuh bila dipukul palu, berbeda dengan tembaga yang mudah dibengkokkan?',
      'Mengapa indeks pada rumus H₂O tidak boleh diubah menjadi H₂O₂ saat menyetarakan reaksi?',
    ],
    practiceTask:
      'Klasifikasikan jenis ikatan pada KBr, CO₂, NH₃, Fe, dan O₂, lalu setarakan reaksi: N₂(g) + H₂(g) → NH₃(g) dan Fe(s) + O₂(g) → Fe₂O₃(s).',
  },

  // === KELAS X GENAP (4 buku) ===
  {
    id: 'kimia_x_genap_bab1',
    subjectName: 'Kimia',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Bentuk Molekul dan Interaksi Antar Molekul',
    theme: 'Teori VSEPR, Van der Waals, dan Ikatan Hidrogen',
    subtitle: 'Bagaimana tolakan pasangan elektron merancang wujud 3D molekul',
    palette: 'purple',
    motif: 'chem_bond',
    eyebrow: 'KIMIA X · GENAP',
    chips: ['VSEPR', 'Van der Waals', 'Ikatan Hidrogen'],
    minutes: 45,
    objectives: [
      'Memprediksi geometri molekul dasar berdasarkan teori tolakan domain elektron (VSEPR).',
      'Membedakan gaya Van der Waals (dipol-dipol dan London) dengan ikatan hidrogen.',
      'Menjelaskan mengapa air (H₂O) memiliki titik didih tinggi akibat ikatan hidrogen.',
    ],
    summary:
      'Wujud tiga dimensi molekul dan sifat fisis seperti titik didih tidak terjadi secara kebetulan, melainkan ditentukan oleh tolakan pasangan elektron (VSEPR) dan gaya tarik antarmolekul.',
    sections: [
      {
        heading: '1. Teori Domain Elektron (VSEPR)',
        body: 'Teori VSEPR menyatakan bahwa pasangan elektron di sekitar atom pusat akan saling menolak untuk menempati posisi terjauh sehingga tolakannya minimum. Urutan kekuatan tolakan dari terbesar: PEB–PEB > PEB–PEI > PEI–PEI (PEB = Pasangan Elektron Bebas, PEI = Pasangan Elektron Ikatan).',
        highlights: [
          'Tolakan terbesar: PEB–PEB menekan sudut ikatan lebih sempit.',
          '2 domain: linear (180°); 3 domain: segitiga datar (120°).',
          '4 domain: tetrahedral (109,5°), piramida trigonal, atau bentuk V.',
        ],
        caption: 'Bentuk dasar 3D molekul berdasarkan jumlah PEI dan PEB di atom pusat.',
      },
      {
        heading: '2. Gaya Van der Waals',
        body: 'Di antara molekul-molekul netral bekerja gaya tarik lemah bernama gaya Van der Waals. Ini mencakup gaya dipol-dipol (tarikan antarmolekul polar yang memiliki kutub parsial δ⁺ dan δ⁻) serta gaya dispersi London (tarikan sesaat pada molekul nonpolar akibat dipol sesaat—makin besar massa molekul makin kuat).',
        highlights: [
          'Gaya dipol-dipol terjadi di antara molekul polar.',
          'Gaya London muncul di semua molekul, terutama molekul nonpolar.',
          'Massa molekul relatif (Mᵣ) besar → gaya London lebih kuat.',
        ],
        caption: 'Ilustrasi gaya tarik dipol-dipol dan dipol sesaat (London).',
      },
      {
        heading: '3. Ikatan Hidrogen',
        body: 'Ikatan hidrogen adalah gaya tarik antarmolekul yang sangat kuat antara atom H yang terikat langsung pada atom sangat elektronegatif (F, O, atau N) dengan PEB atom F, O, atau N molekul lain. Inilah alasan air (H₂O) berwujud cair pada suhu ruang dengan titik didih 100°C—jauh lebih tinggi daripada H₂S.',
        highlights: [
          'Kata kunci ikatan hidrogen: atom H bertemu F, O, atau N.',
          'Lebih kuat daripada Van der Waals, namun lebih lemah dari kovalen.',
          'Menjelaskan titik didih tinggi air, es mengapung, & struktur DNA.',
        ],
        caption: 'Jaringan ikatan hidrogen antarmolekul air (H₂O) yang menaikkan titik didih.',
      },
    ],
    concepts: [
      ['VSEPR', 'Teori penentu bentuk 3D molekul melalui tolakan minimum pasangan elektron.'],
      ['PEB vs PEI', 'Pasangan elektron bebas (tak berikatan) vs pasangan elektron ikatan.'],
      ['Gaya London', 'Gaya tarik lemah sementara akibat dipol sesaat pada molekul nonpolar.'],
      ['Ikatan Hidrogen', 'Gaya tarik kuat antarmolekul melibatkan H dengan F, O, atau N.'],
    ],
    workedExample:
      'Prediksi bentuk CH₄ (4 PEI, 0 PEB), NH₃ (3 PEI, 1 PEB), dan H₂O (2 PEI, 2 PEB):\nKetiganya punya 4 domain elektron, tetapi karena tolakan PEB makin besar:\n• CH₄ → Tetrahedral (109,5°)\n• NH₃ → Piramida trigonal (~107°)\n• H₂O → Bentuk V/bengkok (~104,5°).',
    reflections: [
      'Bagaimana ikatan hidrogen ikut menjaga stabilitas untai ganda DNA di dalam sel?',
      'Mengapa CO₂ bersifat nonpolar meskipun memiliki ikatan C=O yang polar?',
    ],
    practiceTask:
      'Bandingkan titik didih H₂O, NH₃, HF, dan CH₄. Jelaskan perbedaan titik didih tersebut menggunakan konsep polaritas, gaya London, dan ikatan hidrogen.',
  },
  {
    id: 'kimia_x_genap_bab2',
    subjectName: 'Kimia',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Daya Hantar Listrik pada Larutan',
    theme: 'Elektrolit Kuat, Lemah, dan Nonelektrolit',
    subtitle: 'Bagaimana ion bebas menentukan nyala lampu dan gelembung uji',
    palette: 'amber',
    motif: 'chem_reaction',
    eyebrow: 'KIMIA X · GENAP',
    chips: ['Kuat α = 1', 'Lemah 0 < α < 1', 'Nonelektrolit'],
    minutes: 45,
    objectives: [
      'Membedakan larutan elektrolit kuat, lemah, dan nonelektrolit berdasarkan pengamatan alat uji.',
      'Menghubungkan derajat ionisasi (α) dengan banyaknya ion bebas di dalam larutan.',
      'Menyebutkan contoh senyawa ionik dan kovalen polar dalam tiap golongan larutan.',
    ],
    summary:
      'Tidak semua cairan bening dapat menghantarkan listrik. Kehadiran ion-ion yang bergerak bebas menentukan apakah sebuah larutan menyalakan lampu uji dengan terang, redup, atau tetap padam.',
    sections: [
      {
        heading: '1. Larutan Elektrolit Kuat (α = 1)',
        body: 'Zat elektrolit kuat terionisasi sempurna (derajat ionisasi α = 1) di dalam air menghasilkan banyak ion bebas. Pada alat uji elektrolit, lampu menyala terang dan muncul banyak gelembung gas. Contohnya asam kuat (HCl, H₂SO₄), basa kuat (NaOH, KOH), serta garam mudah larut (NaCl).',
        highlights: [
          'Terionisasi sempurna (α = 1).',
          'Gejala: lampu terang + banyak gelembung gas.',
          'Contoh: HCl, H₂SO₄, NaOH, NaCl.',
        ],
        caption: 'Rangkaian alat uji daya hantar listrik larutan elektrolit kuat.',
      },
      {
        heading: '2. Larutan Elektrolit Lemah (0 < α < 1)',
        body: 'Zat elektrolit lemah hanya terionisasi sebagian (0 < α < 1), sehingga ion bebas yang terbentuk sedikit. Akibatnya daya hantar listriknya lemah: lampu menyala redup atau padam, tetapi masih muncul sedikit gelembung gas pada elektrode. Contohnya asam cuka (CH₃COOH) dan larutan amonia (NH₄OH).',
        highlights: [
          'Terionisasi sebagian (0 < α < 1).',
          'Gejala: lampu redup/mati + sedikit gelembung gas.',
          'Contoh: CH₃COOH (cuka) dan NH₄OH.',
        ],
        caption: 'Perbandingan jumlah ion bebas pada elektrolit kuat dan lemah.',
      },
      {
        heading: '3. Larutan Nonelektrolit (α = 0)',
        body: 'Zat nonelektrolit tidak terionisasi sama sekali (α = 0) dan tetap berupa molekul netral di dalam air sehingga tidak dapat menghantarkan arus listrik. Lampu tetap padam dan tidak ada gelembung gas. Contohnya larutan gula (C₁₂H₂₂O₁₁), urea, dan alkohol.',
        highlights: [
          'Tidak terionisasi (α = 0), tetap molekul netral.',
          'Gejala: lampu mati + tanpa gelembung gas.',
          'Contoh: gula, urea, alkohol.',
        ],
        caption: 'Molekul netral gula di air tidak dapat mengalirkan muatan listrik.',
      },
    ],
    concepts: [
      ['Derajat Ionisasi (α)', 'Rasio jumlah mol zat yang terionisasi terhadap jumlah mol mula-mula.'],
      ['Elektrolit Kuat', 'Larutan dengan α = 1 yang menghantarkan listrik sangat baik.'],
      ['Elektrolit Lemah', 'Larutan dengan 0 < α < 1 yang menghantarkan listrik lemah.'],
      ['Nonelektrolit', 'Larutan bermolekul netral (α = 0) yang tidak menghantarkan listrik.'],
    ],
    workedExample:
      'Mengapa kristal garam NaCl padat TIDAK menghantarkan listrik, tetapi larutannya atau lelehannya menghantarkan kuat?\nPada bentuk padat, ion Na⁺ dan Cl⁻ terkunci rapat dalam kisi kristal sehingga tidak bebas bergerak. Saat dilarutkan atau dilelehkan, ion-ion tersebut bebas bergerak membawa muatan listrik.',
    reflections: [
      'Mengapa air hujan dan air keran dapat menyetrum saat terjadi banjir, padahal air murni suling bersifat isolator?',
      'Bagaimana peran elektrolit di tubuh manusia (natrium, kalium) dalam olahraga?',
    ],
    practiceTask:
      'Buat tabel klasifikasi untuk 8 larutan berikut: air gula, air garam, cuka dapur, larutan HCl, larutan urea, air aki (H₂SO₄), etanol, dan air sabun (basa), lengkap dengan prediksi nyala lampu dan gelembung.',
  },
  {
    id: 'kimia_x_genap_bab3',
    subjectName: 'Kimia',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Reaksi Reduksi dan Oksidasi (Redoks)',
    theme: 'Oksigen, Elektron, Biloks, dan Tata Nama Senyawa',
    subtitle: 'Mengenali oksidator, reduktor, dan aturan angka Romawi IUPAC',
    palette: 'orange',
    motif: 'chem_reaction',
    eyebrow: 'KIMIA X · GENAP',
    chips: ['3 Konsep Redoks', 'Oksidator', 'Tata Nama'],
    minutes: 50,
    objectives: [
      'Menjelaskan tiga konsep reaksi redoks (oksigen, elektron, dan bilangan oksidasi).',
      'Mengidentifikasi oksidator dan reduktor dalam suatu persamaan reaksi.',
      'Menuliskan tata nama senyawa ionik dan kovalen berbasis bilangan oksidasi.',
    ],
    summary:
      'Reaksi redoks ada di balik perkaratan besi, pembakaran bahan bakar, baterai ponsel, hingga respirasi sel di tubuh kita. Bab ini menyatukan tiga cara mengenali redoks beserta aturan tata nama senyawanya.',
    sections: [
      {
        heading: '1. Tiga Konsep Perkembangan Redoks',
        body: '1) Pengikatan/pelepasan oksigen: oksidasi mengikat O, reduksi melepas O. 2) Serah terima elektron: oksidasi melepas elektron, reduksi mengikat elektron. 3) Perubahan bilangan oksidasi (biloks): oksidasi terjadi saat biloks naik, reduksi saat biloks turun. Konsep biloks adalah yang paling luas cakupannya.',
        highlights: [
          'Oksigen: Oksidasi (+O), Reduksi (−O).',
          'Elektron: Oksidasi (lepas e⁻), Reduksi (terima e⁻).',
          'Biloks: Oksidasi (biloks ↑), Reduksi (biloks ↓).',
        ],
        caption: 'Tiga tangga definisi redoks dari oksigen menuju bilangan oksidasi.',
      },
      {
        heading: '2. Oksidator dan Reduktor',
        body: 'Ingat pasangan terbaliknya! Oksidator (pengoksidasi) adalah zat yang mengoksidasi zat lain, sehingga dirinya sendiri mengalami REDUKSI. Sebaliknya, reduktor (pereduksi) adalah zat yang mereduksi zat lain, sehingga dirinya sendiri mengalami OKSIDASI.',
        highlights: [
          'Oksidator = mengalami reduksi (biloks turun).',
          'Reduktor = mengalami oksidasi (biloks naik).',
          'Hasil oksidasi & hasil reduksi berada di ruas kanan (produk).',
        ],
        caption: 'Alur transfer elektron dari reduktor ke oksidator dalam reaksi redoks.',
      },
      {
        heading: '3. Tata Nama Senyawa Memakai Biloks',
        body: 'Untuk logam yang mempunyai lebih dari satu bilangan oksidasi (seperti Fe, Cu, Sn), angka Romawi ditulis dalam tanda kurung untuk mencegah salah sebut: FeCl₂ adalah Besi(II) klorida, sedangkan FeCl₃ adalah Besi(III) klorida. Pada senyawa kovalen biner digunakan awalan Yunani (mono, di, tri, tetra, penta).',
        highlights: [
          'FeCl₃ → Besi(III) klorida (biloks Fe = +3).',
          'CuO → Tembaga(II) oksida; Cu₂O → Tembaga(I) oksida.',
          'Kovalen biner: CO₂ (karbon dioksida), N₂O₄ (dinitrogen tetraoksida).',
        ],
        caption: 'Panduan penamaan senyawa ionik transisi dan kovalen biner.',
      },
    ],
    concepts: [
      ['Biloks', 'Muatan formal sebuah atom dalam senyawa mengikuti aturan elektronegativitas.'],
      ['Oksidasi', 'Proses kenaikan bilangan oksidasi (pelepasan elektron).'],
      ['Reduksi', 'Proses penurunan bilangan oksidasi (penerimaan elektron).'],
      ['Oksidator', 'Zat pengoksidasi yang dirinya sendiri mengalami reduksi.'],
    ],
    workedExample:
      'Analisis reaksi: Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)\n• Biloks Zn naik dari 0 → +2 (Oksidasi; Zn = REDUKTOR).\n• Biloks H turun dari +1 → 0 (Reduksi; HCl = OKSIDATOR).\nHasil oksidasi: ZnCl₂; hasil reduksi: H₂.',
    reflections: [
      'Mengapa irisan apel yang dibiarkan di udara berubah warna kecokelatan?',
      'Mengapa besi membutuhkan angka Romawi dalam namanya, sedangkan natrium tidak?',
    ],
    practiceTask:
      'Tentukan biloks semua unsur dalam H₂SO₄, KMnO₄, dan Fe₂O₃, serta berikan nama IUPAC resmi untuk CuSO₄, PbO₂, SO₃, dan Fe(NO₃)₃.',
  },
  {
    id: 'kimia_x_genap_bab4',
    subjectName: 'Kimia',
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Hukum Dasar Kimia dan Stoikiometri',
    theme: '5 Hukum Dasar, Konsep Mol, dan Pereaksi Pembatas',
    subtitle: 'Perhitungan kuantitatif zat di dalam reaksi kimia',
    palette: 'teal',
    motif: 'chem_reaction',
    eyebrow: 'KIMIA X · GENAP',
    chips: ['5 Hukum Dasar', 'Konsep Mol', 'Pembatas'],
    minutes: 55,
    objectives: [
      'Menjelaskan lima hukum dasar kimia (Lavoisier, Proust, Dalton, Gay-Lussac, Avogadro).',
      'Mengonversi mol dengan massa, jumlah partikel, dan volume gas STP.',
      'Menentukan pereaksi pembatas untuk menghitung hasil maksimum suatu reaksi.',
    ],
    summary:
      'Stoikiometri adalah "resep pasti" ilmu kimia yang menghitung secara kuantitatif berapa gram bahan dibutuhkan dan berapa liter gas dihasilkan dalam suatu reaksi kimia.',
    sections: [
      {
        heading: '1. Lima Hukum Dasar Kimia',
        body: '1) Kekekalan Massa (Lavoisier): massa total sebelum dan sesudah reaksi dalam ruang tertutup selalu sama. 2) Perbandingan Tetap (Proust): perbandingan massa unsur dalam senyawa selalu tetap. 3) Perbandingan Berganda (Dalton): dua unsur membentuk lebih dari satu senyawa dengan kelipatan bulat sederhana. 4) Perbandingan Volume (Gay-Lussac): perbandingan volume gas setara koefisien reaksi pada P, T sama. 5) Hipotesis Avogadro: gas bervolume sama pada P, T sama memuat jumlah molekul sama.',
        highlights: [
          'Lavoisier: massa kekal; Proust: rasio massa senyawa konstan.',
          'Dalton: kelipatan bulat sederhana pada pasangan senyawa (CO & CO₂).',
          'Gay-Lussac & Avogadro: rasio volume gas = rasio koefisien.',
        ],
        caption: 'Lima hukum dasar yang menjadi fondasi seluruh hitungan stoikiometri.',
      },
      {
        heading: '2. Konsep Mol dan Jembatan Konversi',
        body: 'Mol (n) adalah satuan jumlah zat kimia yang setara dengan 6,02 × 10²³ partikel (Bilangan Avogadro, L). Rumus konversi kunci: n = m / (Aᵣ atau Mᵣ) = X / (6,02 × 10²³) = V / 22,4 L (pada keadaan standar STP 0°C, 1 atm).',
        highlights: [
          'n = Massa (g) / Mᵣ (g/mol).',
          'n = Jumlah Partikel / (6,02 × 10²³).',
          'n = Volume gas STP (L) / 22,4 L.',
        ],
        caption: 'Peta jembatan mol menghubungkan massa, jumlah partikel, dan volume STP.',
      },
      {
        heading: '3. Reaksi Setara & Pereaksi Pembatas',
        body: 'Sebelum menghitung zat, setarakan koefisien reaksi karena rasio koefisien = rasio mol. Jika jumlah mol kedua reaktan diketahui, bagi masing-masing mol dengan koefisiennya—hasil bagi terkecil adalah pereaksi pembatas (habis bereaksi lebih dulu) dan menjadi patokan seluruh perhitungan produk.',
        highlights: [
          'Langkah 1: Setarakan persamaan reaksi.',
          'Langkah 2: Ubah semua diketahui menjadi mol.',
          'Langkah 3: Hasil bagi mol/koefisien terkecil = pereaksi pembatas.',
        ],
        caption: 'Analogi roti & keju menjelaskan konsep pereaksi pembatas dalam reaksi kimia.',
      },
    ],
    concepts: [
      ['Mol (n)', 'Satuan jumlah zat sebanyak 6,02 × 10²³ partikel (Bilangan Avogadro).'],
      ['STP', 'Keadaan standar suhu 0°C dan tekanan 1 atm (1 mol gas = 22,4 L).'],
      ['Pereaksi Pembatas', 'Reaktan yang habis lebih dulu sehingga membatasi jumlah produk.'],
      ['Massa Molar (Mᵣ)', 'Massa satu mol senyawa dalam satuan gram/mol.'],
    ],
    workedExample:
      'Reaksi: N₂(g) + 3H₂(g) → 2NH₃(g). Jika tersedia 2 mol N₂ dan 3 mol H₂, berapa mol NH₃ terbentuk?\n• Bagi mol dengan koefisien: N₂ = 2/1 = 2; H₂ = 3/3 = 1 (lebih kecil → H₂ pereaksi pembatas!).\n• Patokan H₂: mol NH₃ = (2/3) × 3 mol = 2 mol. Sisa N₂ = 1 mol.',
    reflections: [
      'Mengapa perbandingan massa selalu tetap pada Proust meskipun sampel air diambil dari sungai maupun hujan?',
      'Bagaimana konsep pereaksi pembatas dipakai industri agar bahan baku mahal tidak terbuang sia-sia?',
    ],
    practiceTask:
      'Hitung massa CO₂ dan volume H₂O (STP bila uap dianggap ideal) hasil pembakaran sempurna 8 gram gas metana CH₄ (Aᵣ C=12, H=1, O=16) dengan oksigen berlebih.',
  },

  // === KELAS XI GANJIL (3 buku) ===
  {
    id: 'kimia_xi_ganjil_bab1',
    subjectName: 'Kimia',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Struktur Atom dan SPU (Kuantum)',
    theme: 'Empat Bilangan Kuantum dan Blok s, p, d, f',
    subtitle: 'Memetakan koordinat orbital elektron secara presisi modern',
    palette: 'indigo',
    motif: 'chem_atom',
    eyebrow: 'KIMIA XI · GANJIL',
    chips: ['n, l, m, s', 'Blok s/p/d/f', 'Keperiodikan'],
    minutes: 55,
    objectives: [
      'Menentukan keempat bilangan kuantum (n, l, m, s) bagi elektron terakhir suatu atom.',
      'Menerapkan Asas Aufbau, Larangan Pauli, dan Aturan Hund secara tepat.',
      'Menentukan golongan (blok s, p, d, f) serta periode dari konfigurasi subkulit.',
    ],
    summary:
      'Model mekanika kuantum tidak lagi melacak lintasan melingkar, melainkan memberi setiap elektron alamat unik berupa empat bilangan kuantum: n, l, m, dan s.',
    sections: [
      {
        heading: '1. Empat Bilangan Kuantum',
        body: 'Bilangan kuantum utama (n = 1, 2, 3, ...) menyatakan kulit/tingkat energi. Azimut (l: s=0, p=1, d=2, f=3) menyatakan bentuk subkulit orbital. Magnetik (m = −l hingga +l) menyatakan orientasi ruang orbital. Spin (s = +½ atau −½) menyatakan arah rotasi spin elektron.',
        highlights: [
          'n: kulit utama (ukuran & energi orbital).',
          'l: subkulit (s=0, p=1, d=2, f=3).',
          'm: orientasi (−l s.d. +l); s: spin (+½ atau −½).',
        ],
        caption: 'Empat koordinat kuantum yang mendefinisikan alamat unik tiap elektron.',
      },
      {
        heading: '2. Aturan Pengisian Orbital',
        body: 'Asas Aufbau mengisi orbital dari energi terendah ke tertinggi. Larangan Pauli menegaskan tidak ada dua elektron dalam satu atom yang memiliki keempat bilangan kuantum persis sama (sehingga 1 orbital maksimal 2 elektron berlawanan spin). Aturan Hund mengisi setiap orbital setingkat satu per satu searah spin sebelum berpasangan.',
        highlights: [
          'Pauli: maksimal 2 elektron per orbital (↑↓).',
          'Hund: isi sejajar (↑ ↑ ↑) dulu sebelum berpasangan.',
          'Subkulit setengah penuh (d⁵) dan penuh (d¹⁰) relatif lebih stabil.',
        ],
        caption: 'Diagram kotak orbital yang mematuhi aturan Aufbau, Pauli, dan Hund.',
      },
      {
        heading: '3. Konfigurasi Blok s, p, d, f dan Tren',
        body: 'Letak elektron terakhir menentukan blok unsur (s, p, d, atau f) sekaligus golongannya (Golongan A dari blok s/p, Golongan B transisi dari blok d). Nilai n terbesar menentukan periode. Pola keperiodikan (jari-jari, energi ionisasi, afinitas elektron, keelektronegatifan) menjelaskan sifat logam dan nonlogam.',
        highlights: [
          'Blok s & p → Golongan Utama (A).',
          'Blok d → Golongan Transisi (B).',
          'Pengecualian stabilitas: ₂₄Cr [Ar] 4s¹ 3d⁵, ₂₉Cu [Ar] 4s¹ 3d¹⁰.',
        ],
        caption: 'Pembagian blok warna s, p, d, f pada tabel periodik unsur.',
      },
    ],
    concepts: [
      ['Bilangan Kuantum Utama (n)', 'Menunjukkan kulit energi tempat elektron berada.'],
      ['Bilangan Azimut (l)', 'Menunjukkan jenis subkulit dan bentuk geometri orbital (s, p, d, f).'],
      ['Larangan Pauli', 'Tidak boleh ada dua elektron dalam satu atom dengan 4 bilangan kuantum sama.'],
      ['Aturan Hund', 'Elektron menempati orbital setingkat secara tunggal dulu sebelum berpasangan.'],
    ],
    workedExample:
      'Tentukan 4 bilangan kuantum elektron terakhir atom ₈O!\nKonfigurasi: 1s² 2s² 2p⁴.\nElektron ke-4 pada 2p mengisi kotak pertama (m = −1) dengan arah ke bawah (↓).\nJadi: n = 2, l = 1, m = −1, s = −½.',
    reflections: [
      'Mengapa ₂₄Cr lebih suka konfigurasi 4s¹ 3d⁵ daripada 4s² 3d⁴?',
      'Bagaimana pengetahuan bilangan kuantum menjelaskan warna nyala berbeda dari logam?',
    ],
    practiceTask:
      'Tentukan konfigurasi elektron disingkat (gas mulia), letak periode/golongan, serta keempat bilangan kuantum elektron terakhir bagi ₁₅P, ₂₂Ti, dan ₂₆Fe.',
  },
  {
    id: 'kimia_xi_ganjil_bab2',
    subjectName: 'Kimia',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Ikatan Kimia dan Bentuk Molekul',
    theme: 'VSEPR, Hibridisasi Orbital, dan Gaya Antarmolekul',
    subtitle: 'Pendalaman geometri 3D, kepolaran, dan interaksi antarmolekul',
    palette: 'purple',
    motif: 'chem_bond',
    eyebrow: 'KIMIA XI · GANJIL',
    chips: ['Hibridisasi', 'VSEPR', 'Kepolaran'],
    minutes: 50,
    objectives: [
      'Menganalisis jenis ikatan ion, kovalen koordinasi, dan logam beserta sifat fisisnya.',
      'Menentukan bentuk molekul menggunakan VSEPR dan hibridisasi (sp, sp², sp³).',
      'Menghubungkan gaya London, dipol-dipol, dan ikatan hidrogen dengan titik didih.',
    ],
    summary:
      'Bab ini memperdalam pemahaman mengenai ikatan kimia dengan teori hibridisasi orbital serta merangkai hubungan antara bentuk tiga dimensi molekul, kepolaran, dan kekuatan gaya antarmolekul.',
    sections: [
      {
        heading: '1. Penguatan Jenis Ikatan Kimia',
        body: 'Senyawa ion (serah terima elektron) umumnya padat kristal dan larut di pelarut polar. Senyawa kovalen (berbagi elektron, termasuk tunggal, rangkap 2/3, dan koordinasi) hadir sebagai gas, cair, atau padatan lunak. Ikatan logam menghasilkan sifat mengilap, lentur, dan daya hantar listrik/panas tinggi.',
        highlights: [
          'Kovalen koordinasi: satu atom menyumbang kedua elektron ikatan.',
          'Senyawa ion menghantarkan listrik saat cair/larutan.',
          'Kovalen polar (HCl) ikut menghantarkan listrik bila terionisasi di air.',
        ],
        caption: 'Struktur Lewis ikatan kovalen tunggal, rangkap, dan koordinasi.',
      },
      {
        heading: '2. Teori VSEPR dan Hibridisasi',
        body: 'Selain tolakan PEB–PEI (VSEPR), orbital atom dapat melebur membentuk orbital hibrida setara energi: sp (linear), sp² (segitiga planar), sp³ (tetrahedral), sp³d (bipiramida trigonal), dan sp³d² (oktahedral). Bentuk simetris tanpa PEB biasanya nonpolar, sedangkan bentuk asimetris ber-PEB cenderung polar.',
        highlights: [
          'sp → linear; sp² → trigonal planar; sp³ → tetrahedral.',
          'Simetri penuh (CH₄, BF₃, CCl₄) meniadakan momen dipol → nonpolar.',
          'Asimetris ber-PEB (H₂O, NH₃) → polar.',
        ],
        caption: 'Peleburan orbital s dan p membentuk hibridisasi sp, sp², dan sp³.',
      },
      {
        heading: '3. Gaya Antarmolekul & Sifat Fisis',
        body: 'Titik didih, titik leleh, dan kelarutan dikendalikan oleh kekuatan gaya antarmolekul: gaya London (dipol sesaat pada molekul nonpolar), gaya dipol-dipol (antar molekul polar), dan ikatan hidrogen (H terikat F, O, atau N). Prinsip kelarutan emas: "like dissolves like" (polar larut di polar, nonpolar di nonpolar).',
        highlights: [
          'Urutan kuat umum (Mᵣ setara): Ikatan H > Dipol-dipol > London.',
          'Like dissolves like: minyak (nonpolar) tidak larut dalam air (polar).',
          'Makin bercabang rantai hidrokarbon, makin rendah titik didihnya.',
        ],
        caption: 'Skala kekuatan relatif tiga jenis gaya antarmolekul.',
      },
    ],
    concepts: [
      ['Hibridisasi', 'Pencampuran orbital atom berbeda menghasilkan orbital hibrida setara energi.'],
      ['Momen Dipol', 'Ukuran kepolaran bersih suatu ikatan atau molekul.'],
      ['Kovalen Koordinasi', 'Ikatan kovalen di mana pasangan elektron berasal dari salah satu atom saja.'],
      ['Like Dissolves Like', 'Zat cenderung larut dalam pelarut yang memiliki kepolaran serupa.'],
    ],
    workedExample:
      'Tentukan hibridisasi dan kepolaran BF₃ (nomor atom B=5, F=9)!\nAtom B punya 3 elektron valensi membentuk 3 PEI dengan F (0 PEB).\n• Domain = 3 → Hibridisasi sp², bentuk segitiga planar (120°).\n• Karena simetris sempurna tanpa PEB, momen dipol saling meniadakan → molekul nonpolar.',
    reflections: [
      'Mengapa sabun mampu melarutkan minyak di dalam air sekaligus?',
      'Bagaimana hibridisasi atom karbon pada berlian (sp³) berbeda dengan grafit (sp²)?',
    ],
    practiceTask:
      'Buat tabel untuk BeCl₂, BCl₃, CCl₄, NH₃, H₂O, dan SF₆ yang berisi: jumlah PEI, PEB, hibridisasi, nama bentuk molekul VSEPR, dan kepolarannya.',
  },
  {
    id: 'kimia_xi_ganjil_bab3',
    subjectName: 'Kimia',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Stoikiometri Lanjutan',
    theme: 'Molaritas, Rumus Empiris/Molekul, dan Persentase Hasil',
    subtitle: 'Perhitungan presisi larutan dan efisiensi sintesis kimia (yield)',
    palette: 'teal',
    motif: 'chem_reaction',
    eyebrow: 'KIMIA XI · GANJIL',
    chips: ['Molaritas', 'Empiris/Molekul', 'Yield %'],
    minutes: 55,
    objectives: [
      'Menghitung molaritas larutan (M = n/V) serta pengenceran (M₁V₁ = M₂V₂).',
      'Menentukan rumus empiris dan rumus molekul dari data persentase massa.',
      'Menghitung pereaksi pembatas serta persentase hasil (yield) reaksi nyata.',
    ],
    summary:
      'Stoikiometri kelas XI memadukan konsep mol dengan konsentrasi larutan (molaritas), penentuan rumus kimia senyawa baru dari analisis unsur, serta perhitungan efisiensi hasil reaksi (yield).',
    sections: [
      {
        heading: '1. Konsep Mol dan Molaritas Larutan',
        body: 'Selain n = m/Mᵣ dan n = V/22,4 L (STP), di laboratorium sebagian besar reaksi memakai larutan dengan konsentrasi molaritas: M = n / Vₗᵢₜₑᵣ. Untuk mengencerkan larutan pekat ke konsentrasi lebih rendah berlaku hukum kekekalan mol zat terlarut: M₁ · V₁ = M₂ · V₂.',
        highlights: [
          'Molaritas M = n / V (V wajib dalam liter!).',
          'Pengenceran: M₁V₁ = M₂V₂.',
          'n = M × V memudahkan stoikiometri langsung dari data larutan.',
        ],
        caption: 'Hubungan volume, jumlah mol, dan kepekatan warna larutan (molaritas).',
      },
      {
        heading: '2. Rumus Empiris dan Rumus Molekul',
        body: 'Rumus empiris menyatakan perbandingan bilangan bulat paling sederhana dari atom-atom penyusun senyawa (diperoleh dari rasio mol tiap unsur). Rumus molekul menyatakan jumlah atom sesungguhnya: (Rumus Empiris)ₓ = Mᵣ senyawa.',
        highlights: [
          'Langkah: ubah % ke gram → bagi Aᵣ → bulatkan rasio terkecil.',
          'Cari faktor pengali x = Mᵣ molekul / Mᵣ empiris.',
          'Contoh: empiris glukosa CH₂O → molekul C₆H₁₂O₆ (x = 6).',
        ],
        caption: 'Alur analisis laboratorium mengubah persen massa menjadi rumus molekul.',
      },
      {
        heading: '3. Pereaksi Pembatas & Persentase Hasil (Yield)',
        body: 'Pada praktikum maupun industri, hasil nyata sering lebih kecil daripada hasil teoretis akibat reaksi samping atau kehilangan saat penyaringan. Efisiensi diukur lewat persentase hasil: % Yield = (Hasil Nyata / Hasil Teoretis) × 100%.',
        highlights: [
          'Pereaksi pembatas menentukan hasil teoretis maksimum.',
          'Hasil nyata ≤ hasil teoretis (idealnya mendekati 100%).',
          'Yield tinggi menghemat biaya produksi dan menekan limbah.',
        ],
        caption: 'Perbandingan hasil teoretis hitungan dengan hasil nyata praktikum.',
      },
    ],
    concepts: [
      ['Molaritas (M)', 'Jumlah mol zat terlarut dalam tepat 1 liter larutan (mol/L).'],
      ['Rumus Empiris', 'Perbandingan mol/atom bulat paling sederhana dalam suatu senyawa.'],
      ['Rumus Molekul', 'Kelipatan bulat rumus empiris yang sesuai massa molar Mᵣ sebenarnya.'],
      ['Yield (%)', 'Persentase perbandingan produk nyata yang diperoleh terhadap teori.'],
    ],
    workedExample:
      'Suatu senyawa organik terdiri atas 40% C, 6,7% H, dan 53,3% O dengan Mᵣ = 180. (Aᵣ C=12, H=1, O=16)\n• Rasio mol C : H : O = 40/12 : 6,7/1 : 53,3/16 = 3,33 : 6,7 : 3,33 ≈ 1 : 2 : 1.\n• Rumus empiris = CH₂O (Mᵣ = 30).\n• Faktor x = 180 / 30 = 6 → Rumus molekul = C₆H₁₂O₆ (glukosa!).',
    reflections: [
      'Mengapa volume larutan dalam rumus molaritas harus selalu diubah ke satuan liter?',
      'Sebutkan tiga faktor teknis penyebab yield eksperimen laboratorium jarang tepat 100%.',
    ],
    practiceTask:
      'Berapa mililiter larutan H₂SO₄ 2 M yang dibutuhkan untuk membuat 500 mL larutan H₂SO₄ 0,4 M? Selanjutnya, hitung massa CaCO₃ yang bereaksi habis dengan 100 mL HCl 1 M.',
  },

  // === KELAS XI GENAP (7 buku) ===
  {
    id: 'kimia_xi_genap_bab1',
    subjectName: 'Kimia',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Kinetika Kimia (Laju Reaksi)',
    theme: 'Teori Tumbukan, Orde Reaksi, dan Katalis',
    subtitle: 'Mengendalikan seberapa cepat suatu reaksi berlangsung',
    palette: 'orange',
    motif: 'chem_reaction',
    eyebrow: 'KIMIA XI · GENAP',
    chips: ['Tumbukan', 'Orde Reaksi', 'Katalis'],
    minutes: 50,
    objectives: [
      'Menjelaskan teori tumbukan efektif dan peran energi aktivasi (Eₐ).',
      'Menentukan persamaan laju dan orde reaksi dari data percobaan.',
      'Menganalisis pengaruh konsentrasi, suhu, luas permukaan, dan katalis.',
    ],
    summary:
      'Mengapa petasan meledak sekejap sementara besi berkarat bertahun-tahun? Kinetika kimia mengupas kecepatan reaksi, energi aktivasi, dan cara mempercepat atau memperlambatnya.',
    sections: [
      {
        heading: '1. Konsep Laju dan Teori Tumbukan',
        body: 'Laju reaksi adalah perubahan konsentrasi reaktan berkurang atau produk bertambah per satuan waktu (M/s). Reaksi hanya terjadi bila partikel bertumbukan secara efektif: memiliki orientasi tepat dan energi kinetik minimal melampaui energi aktivasi (Eₐ).',
        highlights: [
          'Tumbukan efektif = arah tepat + energi ≥ Eₐ.',
          'Energi aktivasi (Eₐ) adalah "bukit rintangan" energi minimum.',
          'Reaksi lambat memiliki bukit Eₐ tinggi.',
        ],
        caption: 'Diagram energi tumbukan menunjukkan tinggi energi aktivasi reaksi.',
      },
      {
        heading: '2. Persamaan Laju & Orde Reaksi',
        body: 'Untuk reaksi aA + bB → produk, persamaan lajunya v = k [A]ᵐ [B]ⁿ dengan m dan n adalah orde reaksi yang wajib dicari dari data eksperimen (bukan dari koefisien!). Orde total = m + n, sedangkan k adalah tetapan laju reaksi.',
        highlights: [
          'Orde 0: perubahan konsentrasi tidak memengaruhi laju.',
          'Orde 1: konsentrasi 2× → laju 2×.',
          'Orde 2: konsentrasi 2× → laju 4× (kuadrat!).',
        ],
        caption: 'Pola grafik laju terhadap konsentrasi untuk orde 0, 1, dan 2.',
      },
      {
        heading: '3. Empat Faktor Pemercepat Laju',
        body: '1) Konsentrasi lebih besar → tumbukan lebih rapat. 2) Suhu dinaikkan → energi kinetik naik sehingga makin banyak partikel melewati Eₐ. 3) Luas permukaan diperbesar (serbuk) → bidang sentuh makin luas. 4) Katalis → membuka jalur alternatif dengan Eₐ lebih rendah tanpa ikut habis bereaksi.',
        highlights: [
          'Katalis menurunkan Eₐ, tidak mengubah entalpi ΔH.',
          'Gula halus lebih cepat larut/bereaksi daripada gula bongkah.',
          'Kenaikan suhu tiap 10°C sering mempercepat laju sekitar 2×.',
        ],
        caption: 'Perbandingan jalur energi reaksi tanpa katalis vs dengan katalis.',
      },
    ],
    concepts: [
      ['Energi Aktivasi (Eₐ)', 'Energi minimum yang harus dimiliki partikel agar tumbukan menghasilkan reaksi.'],
      ['Orde Reaksi', 'Pangkat konsentrasi pada persamaan laju yang ditentukan secara eksperimen.'],
      ['Katalis', 'Zat pemercepat laju yang menurunkan Eₐ tanpa habis secara permanen.'],
      ['Tumbukan Efektif', 'Tabrakan partikel berarah tepat dan berenergi cukup untuk memutus ikatan.'],
    ],
    workedExample:
      'Setiap kenaikan suhu 10°C, laju reaksi naik 2 kali lipat. Jika pada 25°C reaksi selesai dalam 40 menit, berapa lama pada 45°C?\nΔT = 45 − 25 = 20°C → 2 langkah kenaikan.\nLaju naik 2² = 4× lebih cepat → waktu = 40 / 4 = 10 menit.',
    reflections: [
      'Mengapa menyimpan sayur di kulkas memperlambat pembusukan?',
      'Bagaimana peran enzim di tubuh kita sebagai katalis hayati?',
    ],
    practiceTask:
      'Cari 3 contoh reaksi kimia yang sengaja dipercepat (memakai suhu/katalis/serbuk) dan 2 reaksi yang sengaja diperlambat (korosi/pembusukan) dalam kehidupan sehari-hari.',
  },
  {
    id: 'kimia_xi_genap_bab2',
    subjectName: 'Kimia',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Kesetimbangan Kimia',
    theme: 'Tetapan Kc/Kp dan Pergeseran Asas Le Chatelier',
    subtitle: 'Ketika laju reaksi maju tepat sama dengan laju reaksi balik',
    palette: 'blue',
    motif: 'chem_reaction',
    eyebrow: 'KIMIA XI · GENAP',
    chips: ['Kc & Kp', 'Reversibel', 'Le Chatelier'],
    minutes: 50,
    objectives: [
      'Memahami ciri kesetimbangan dinamis pada reaksi bolak-balik (reversibel).',
      'Menulis dan menghitung tetapan kesetimbangan konsentrasi (Kc) dan tekanan (Kp).',
      'Memprediksi arah pergeseran kesetimbangan berdasarkan Asas Le Chatelier.',
    ],
    summary:
      'Reaksi reversibel tidak berhenti saat mencapai kesetimbangan, melainkan terus berlangsung bolak-balik dengan laju sama cepat (dinamis). Bab ini juga mengungkap rahasia industri pupuk memaksimalkan hasil panen amonia.',
    sections: [
      {
        heading: '1. Kesetimbangan Dinamis Reversibel',
        body: 'Pada sistem tertutup reaksi bolak-balik (⇌), kesetimbangan tercapai saat laju reaksi maju = laju reaksi balik. Konsentrasi zat tidak harus sama, tetapi nilainya tetap konstan secara makroskopis meski di tingkat partikel reaksi terus berjalan.',
        highlights: [
          'Syarat: sistem tertutup dan reaksi dapat balik (⇌).',
          'vₘₐⱼᵤ = v_bₐₗᵢₖ; konsentrasi tetap konstan.',
          'Tersusun atas homogen (satu fasa) dan heterogen (beda fasa).',
        ],
        caption: 'Kurva laju reaksi bertemu dan konsentrasi mendatar pada titik setimbang.',
      },
      {
        heading: '2. Tetapan Kesetimbangan Kc dan Kp',
        body: 'Untuk aA(g) + bB(g) ⇌ cC(g) + dD(g): Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ) dan Kp = (P_Cᶜ · P_Dᵈ) / (P_Aᵃ · P_Bᵇ). Padatan (s) dan cairan murni (l) TIDAK dimasukkan ke rumus Kc; untuk Kp hanya fasa gas (g) yang ikut dihitung. Hubungannya: Kp = Kc · (RT)^Δn.',
        highlights: [
          'Kc hanya memasukkan fasa (g) dan (aq).',
          'Kp hanya memasukkan fasa gas (g).',
          'Nilai Kc & Kp hanya berubah jika suhu berubah!',
        ],
        caption: 'Aturan penulisan pembilang produk dan penyebut reaktan pada Kc/Kp.',
      },
      {
        heading: '3. Asas Le Chatelier',
        body: 'Jika suatu sistem setimbang diberi gangguan, sistem akan bergeser untuk mengurangi gangguan tersebut: 1) Tambah reaktan → geser ke kanan (produk). 2) Suhu naik → geser ke reaksi endoterm (ΔH > 0). 3) Tekanan naik (volume turun) → geser ke ruas jumlah koefisien gas terkecil. Katalis TIDAK menggeser kesetimbangan, hanya mempercepat tercapainya.',
        highlights: [
          'Suhu ↑ → geser ke endoterm; Suhu ↓ → eksoterm.',
          'Tekanan ↑ / Volume ↓ → geser ke mol gas lebih sedikit.',
          'Katalis mempercepat tercapainya setimbang tanpa mengubah Kc.',
        ],
        caption: 'Peta arah pergeseran reaksi akibat perubahan konsentrasi, suhu, dan tekanan.',
      },
    ],
    concepts: [
      ['Kesetimbangan Dinamis', 'Keadaan laju reaksi maju sama dengan laju reaksi balik di sistem tertutup.'],
      ['Kc / Kp', 'Rasio hasil kali konsentrasi atau tekanan parsial produk terhadap reaktan.'],
      ['Asas Le Chatelier', 'Kecenderungan sistem setimbang melawan gangguan luar untuk setimbang kembali.'],
      ['Δn Gas', 'Selisih jumlah koefisien gas kanan dikurangi kiri.'],
    ],
    workedExample:
      'Sintesis amonia Haber-Bosch: N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = −92 kJ, eksoterm).\n• Kiri = 4 mol gas; Kanan = 2 mol gas.\n• Untuk memperbanyak NH₃: naikkan tekanan (geser ke 2 mol), turunkan suhu secara terkontrol (geser ke eksoterm), dan tambahkan N₂/H₂.',
    reflections: [
      'Mengapa pabrik amonia tidak menggunakan suhu terlalu rendah meskipun itu menggeser ke kanan?',
      'Mengapa botol minuman bersoda yang ditutup rapat tetap berbuih, tetapi cepat hilang gasnya saat dibuka?',
    ],
    practiceTask:
      'Untuk reaksi PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) (ΔH = +88 kJ), tuliskan rumus Kc & Kp serta prediksi arah geser saat: (a) tekanan diperbesar, (b) suhu dinaikkan, (c) Cl₂ ditambahkan, (d) katalis ditambahkan.',
  },
  {
    id: 'kimia_xi_genap_bab3',
    subjectName: 'Kimia',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Larutan Asam dan Basa',
    theme: 'Arrhenius, Brønsted-Lowry, Lewis, pH, dan Titrasi',
    subtitle: 'Mengukur derajat keasaman Kₐ/K_b serta kurva titrasi netralisasi',
    palette: 'rose',
    motif: 'chem_reaction',
    eyebrow: 'KIMIA XI · GENAP',
    chips: ['3 Teori', 'Skala pH', 'Titrasi'],
    minutes: 55,
    objectives: [
      'Membedakan teori asam-basa Arrhenius, Brønsted-Lowry, dan Lewis.',
      'Menghitung pH larutan asam/basa kuat dan lemah memakai Kₐ, K_b, dan K_w.',
      'Menganalisis kurva titrasi asam-basa dan pemilihan indikator yang tepat.',
    ],
    summary:
      'Dari rasa masam jeruk hingga sabun cuci tangan, bab ini membahas definisi ilmiah asam-basa, pengukuran derajat keasaman (pH), dan teknik penentuan kadar larutan melalui titrasi.',
    sections: [
      {
        heading: '1. Tiga Teori Asam-Basa',
        body: 'Arrhenius: di air, asam melepas H⁺ dan basa melepas OH⁻. Brønsted-Lowry: asam adalah donor proton (H⁺) dan basa akseptor proton (membentuk pasangan konjugasi). Lewis (paling luas): asam adalah akseptor pasangan elektron bebas, basa adalah donor pasangan elektron bebas.',
        highlights: [
          'Arrhenius: H⁺ (asam) vs OH⁻ (basa) di pelarut air.',
          'Brønsted-Lowry: donor H⁺ vs akseptor H⁺.',
          'Lewis: akseptor PEB vs donor PEB.',
        ],
        caption: 'Perbandingan cakupan teori Arrhenius, Brønsted-Lowry, dan Lewis.',
      },
      {
        heading: '2. Tetapan Ionisasi dan Skala pH',
        body: 'Tetapan ionisasi air pada 25°C adalah K_w = [H⁺][OH⁻] = 10⁻¹⁴ sehingga pH + pOH = 14. Untuk asam kuat: [H⁺] = a · Mₐ; asam lemah: [H⁺] = √(Kₐ · Mₐ). Untuk basa kuat: [OH⁻] = b · M_b; basa lemah: [OH⁻] = √(K_b · M_b). Nilai pH = −log[H⁺]: pH < 7 asam, pH = 7 netral, pH > 7 basa.',
        highlights: [
          'pH = −log[H⁺]; pH + pOH = 14 (pada 25°C).',
          'Asam/basa lemah melibatkan √(Kₐ · M) atau √(K_b · M).',
          'Makin kecil Kₐ, makin lemah asam tersebut.',
        ],
        caption: 'Pita skala warna pH 0 sampai 14 dengan contoh zat harian.',
      },
      {
        heading: '3. Indikator dan Titrasi Asam-Basa',
        body: 'Indikator alami (kunyit, kol ungu) maupun buatan (lakmus, fenolftalein/PP) berubah warna pada rentang pH tertentu. Titrasi dipakai menentukan konsentrasi larutan tak diketahui memakai larutan standar hingga titik ekuivalen: a · Mₐ · Vₐ = b · M_b · V_b.',
        highlights: [
          'Titik ekuivalen: mol H⁺ tepat sama dengan mol OH⁻.',
          'Rumus titrasi: valensi × Mₐ × Vₐ = valensi × M_b × V_b.',
          'Pilih indikator yang rentang warnanya melingkupi titik ekuivalen.',
        ],
        caption: 'Rangkaian buret titrasi dan lonjakan pH pada titik ekuivalen.',
      },
    ],
    concepts: [
      ['Asam Konjugasi', 'Basa yang telah menerima satu proton H⁺ (Brønsted-Lowry).'],
      ['pH', 'Derajat keasaman logaritmik: −log[H⁺] pada skala 0–14.'],
      ['Kₐ / K_b', 'Tetapan ionisasi penentu kekuatan asam lemah atau basa lemah.'],
      ['Titrasi', 'Teknik analisis volumetrik untuk menentukan kadar asam atau basa.'],
    ],
    workedExample:
      '1. Hitung pH HCl 0,01 M (asam kuat, a = 1): [H⁺] = 10⁻² → pH = 2.\n2. Hitung pH CH₃COOH 0,1 M (Kₐ = 10⁻⁵): [H⁺] = √(10⁻⁵ × 10⁻¹) = √10⁻⁶ = 10⁻³ → pH = 3.\n3. Titrasi 25 mL HCl ditetesi 25 mL NaOH 0,1 M → M HCl = (1×0,1×25)/(1×25) = 0,1 M.',
    reflections: [
      'Mengapa tanah pertanian yang terlalu asam sering ditaburi kapur (CaCO₃)?',
      'Mengapa HCl 0,01 M punya pH lebih rendah daripada cuka 0,1 M meski konsentrasinya lebih kecil?',
    ],
    practiceTask:
      'Hitunglah pH dari: (a) H₂SO₄ 0,005 M, (b) NaOH 0,01 M, dan (c) NH₃ 0,1 M jika diketahui K_b = 10⁻⁵.',
  },
  {
    id: 'kimia_xi_genap_bab4',
    subjectName: 'Kimia',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Larutan Penyangga (Buffer)',
    theme: 'Penjaga Stabilitas pH di Darah dan Industri',
    subtitle: 'Pasangan asam/basa lemah dan konjugasinya yang tahan perubahan pH',
    palette: 'emerald',
    motif: 'chem_reaction',
    eyebrow: 'KIMIA XI · GENAP',
    chips: ['Buffer Asam', 'Buffer Basa', 'pH Darah'],
    minutes: 45,
    objectives: [
      'Menjelaskan cara kerja larutan penyangga saat ditambah sedikit asam, basa, atau air.',
      'Membedakan komponen buffer asam dan buffer basa.',
      'Menghitung pH larutan penyangga menggunakan rasio mol komponennya.',
    ],
    summary:
      'Darah manusia harus selalu stabil pada pH 7,35–7,45 agar tidak fatal! Rahasianya ada pada larutan penyangga (buffer) yang mampu mempertahankan nilai pH meski kemasukan sedikit asam, basa, maupun air.',
    sections: [
      {
        heading: '1. Komponen Larutan Penyangga',
        body: 'Buffer asam terdiri atas asam lemah + basa konjugasinya/garamnya (misal CH₃COOH + CH₃COONa). Buffer basa terdiri atas basa lemah + asam konjugasinya/garamnya (misal NH₃ + NH₄Cl). Buffer dapat dibuat langsung atau lewat reaksi asam/basa lemah BERLEBIH dengan basa/asam kuat.',
        highlights: [
          'Buffer asam: asam lemah + garamnya (basa konjugasi).',
          'Buffer basa: basa lemah + garamnya (asam konjugasi).',
          'Syarat campuran reaksi: komponen lemah harus tersisa!',
        ],
        caption: 'Pasangan komponen penyeimbang pada larutan buffer asam dan basa.',
      },
      {
        heading: '2. Perhitungan pH Buffer',
        body: 'Rumus Henderson-Hasselbalch memudahkan hitung pH buffer tanpa perlu mengubah mol ke molaritas (karena volume saling mencoret): Buffer asam [H⁺] = Kₐ · (mol asam lemah / mol basa konjugasi); Buffer basa [OH⁻] = K_b · (mol basa lemah / mol asam konjugasi).',
        highlights: [
          '[H⁺] = Kₐ × (mol asam / mol konjugasi).',
          'Pengenceran (tambah air) praktis tidak mengubah pH buffer!',
          'pH = pKₐ saat rasio mol asam dan garamnya tepat 1 : 1.',
        ],
        caption: 'Pengaruh rasio mol terhadap kestabilan nilai pH larutan penyangga.',
      },
      {
        heading: '3. Peran Buffer dalam Tubuh & Industri',
        body: 'Dalam darah bekerja sistem penyangga karbonat (H₂CO₃/HCO₃⁻) serta fosfat (H₂PO₄⁻/HPO₄²⁻) di dalam sel. Di industri, buffer menjaga pH obat tetes mata, sampo agar ramah kulit, limbah pabrik sebelum dibuang, dan media pertumbuhan kultur bakteri.',
        highlights: [
          'Darah dijaga ketat pada pH 7,35–7,45 oleh H₂CO₃/HCO₃⁻.',
          'Penurunan pH darah berbahaya (asidosis), naiknya (alkalosis).',
          'Penting pada obat suntik, tetes mata, dan industri pangan.',
        ],
        caption: 'Ilustrasi sistem buffer menjaga stabilitas pH darah manusia.',
      },
    ],
    concepts: [
      ['Larutan Penyangga', 'Larutan yang mempertahankan pH konstan saat ditambah sedikit asam/basa/air.'],
      ['Asam Karbonat/Bikarbonat', 'Pasangan buffer alami H₂CO₃/HCO₃⁻ penjaga pH darah.'],
      ['Kapasitas Buffer', 'Kemampuan maksimum buffer menahan perubahan pH sebelum komponennya habis.'],
      ['Rasio Mol', 'Perbandingan mol lemah dan konjugasinya yang menentukan pH buffer.'],
    ],
    workedExample:
      'Campuran 100 mL CH₃COOH 0,2 M (20 mmol, Kₐ = 10⁻⁵) dengan 100 mL CH₃COONa 0,2 M (20 mmol).\n• [H⁺] = 10⁻⁵ × (20 / 20) = 10⁻⁵ M → pH = 5.\nBandingkan bila ditambah air 500 mL: rasio tetap 20/20 = 1 → pH tetap 5!',
    reflections: [
      'Apa yang terjadi jika suatu buffer diberi asam kuat dalam jumlah sangat besar hingga seluruh basa konjugasinya habis?',
      'Mengapa tetes mata wajib mengandung larutan penyangga?',
    ],
    practiceTask:
      'Hitung pH campuran 50 mL NH₃ 0,2 M (K_b = 10⁻⁵) dengan 50 mL HCl 0,1 M. Tunjukkan dahulu mengapa campuran ini membentuk buffer basa.',
  },
  {
    id: 'kimia_xi_genap_bab5',
    subjectName: 'Kimia',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 5,
    field: 'Bab 5',
    title: 'Hidrolisis Garam',
    theme: 'Penguraian Ion Garam oleh Air dan Penentuan pH',
    subtitle: 'Mengapa tidak semua larutan garam bersifat netral (pH = 7)',
    palette: 'cyan',
    motif: 'chem_reaction',
    eyebrow: 'KIMIA XI · GENAP',
    chips: ['Garam Asam', 'Garam Basa', 'Parsial/Total'],
    minutes: 45,
    objectives: [
      'Menentukan sifat asam, basa, atau netral suatu larutan garam dari asalnya.',
      'Membedakan hidrolisis parsial, hidrolisis total, dan garam tidak terhidrolisis.',
      'Menghitung pH larutan garam asam maupun garam basa menggunakan K_w/Kₐ atau K_w/K_b.',
    ],
    summary:
      'Ketika asam dan basa tepat habis bereaksi membentuk garam, sifat larutannya tidak selalu netral! Hanya ion dari asam lemah atau basa lemah yang dapat terhidrolisis (bereaksi dengan air) mengubah pH larutan.',
    sections: [
      {
        heading: '1. Konsep & Empat Jenis Garam',
        body: 'Hidrolisis adalah reaksi penguraian ion garam oleh molekul air. Garam dari Asam Kuat + Basa Kuat (NaCl) TIDAK terhidrolisis (netral, pH = 7). Garam Asam Kuat + Basa Lemah (NH₄Cl) terhidrolisis parsial → bersifat ASAM (pH < 7). Garam Basa Kuat + Asam Lemah (CH₃COONa) terhidrolisis parsial → bersifat BASA (pH > 7). Garam Lemah + Lemah mengalami hidrolisis total (pH bergantung Kₐ vs K_b).',
        highlights: [
          'Kuat + Kuat → tidak hidrolisis (pH = 7).',
          'Ikut yang KUAT: AK+BL = asam; BK+AL = basa.',
          'Lemah + Lemah → hidrolisis total.',
        ],
        caption: 'Tabel cepat menentukan sifat pH keempat kelompok garam.',
      },
      {
        heading: '2. Rumus Perhitungan pH Hidrolisis',
        body: 'Ingat konstanta hidrolisis K_h = K_w / K_lemah. Untuk garam asam (berasal dari basa lemah): [H⁺] = √((K_w / K_b) × M_kation). Untuk garam basa (dari asam lemah): [OH⁻] = √((K_w / Kₐ) × M_anion). Untuk hidrolisis total: [H⁺] = √((K_w × Kₐ) / K_b).',
        highlights: [
          'Perhatikan valensi garam! Misal (CH₃COO)₂Ca → M_anion = 2 × M garam.',
          'Garam asam pakai K_b; garam basa pakai Kₐ.',
          'Rumus hanya berlaku tepat saat asam dan basa habis bereaksi.',
        ],
        caption: 'Perbedaan cepat antara soal buffer (ada sisa lemah) vs hidrolisis (habis).',
      },
      {
        heading: '3. Contoh Nyata dalam Kehidupan',
        body: 'Pupuk ZA ((NH₄)₂SO₄) bersifat agak asam di tanah. Soda kue (NaHCO₃) dan pemutih pakaian (NaClO) adalah garam bersifat basa. Sementara garam dapur (NaCl) bersifat netral di air.',
        highlights: [
          'NaCl (dapur) → netral.',
          'NaClO (pemutih) → basa.',
          'NH₄Cl / (NH₄)₂SO₄ (pupuk) → asam.',
        ],
        caption: 'Garam-garam rumah tangga dan pertanian dengan variasi nilai pH berbeda.',
      },
    ],
    concepts: [
      ['Hidrolisis Garam', 'Reaksi antara ion garam (dari komponen lemah) dengan molekul air.'],
      ['Hidrolisis Parsial', 'Hanya salah satu ion garam (kation atau anion) yang bereaksi dengan air.'],
      ['Hidrolisis Total', 'Baik kation maupun anion berasal dari komponen lemah dan bereaksi dengan air.'],
      ['Konstanta K_h', 'Tetapan hidrolisis yang nilainya K_w dibagi Kₐ atau K_b.'],
    ],
    workedExample:
      'Hitung pH larutan CH₃COONa 0,1 M (Kₐ = 10⁻⁵, K_w = 10⁻¹⁴)!\n• Garam dari BK (NaOH) + AL (CH₃COOH) → bersifat BASA.\n• [OH⁻] = √((10⁻¹⁴ / 10⁻⁵) × 0,1) = √10⁻¹⁰ = 10⁻⁵ → pOH = 5 → pH = 14 − 5 = 9.',
    reflections: [
      'Bagaimana caramu cepat membedakan soal larutan penyangga dengan soal hidrolisis garam?',
      'Mengapa garam dapur NaCl tidak mengubah warna kertas lakmus?',
    ],
    practiceTask:
      'Tentukan sifat (asam/basa/netral) dan tulis ion yang terhidrolisis untuk: K₂SO₄, NH₄NO₃, NaF, BaCl₂, dan CH₃COOK. Hitung pH NH₄Cl 0,1 M bila K_b NH₃ = 10⁻⁵.',
  },
  {
    id: 'kimia_xi_genap_bab6',
    subjectName: 'Kimia',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 6,
    field: 'Bab 6',
    title: 'Kelarutan dan Hasil Kali Kelarutan (Ksp)',
    theme: 'Kesetimbangan Garam Sukar Larut, Ion Senama, dan Pengendapan',
    subtitle: 'Memprediksi kapan suatu garam larut jernih atau mengendap di dasar',
    palette: 'indigo',
    motif: 'chem_reaction',
    eyebrow: 'KIMIA XI · GENAP',
    chips: ['Ksp & s', 'Ion Senama', 'Prediksi Endapan'],
    minutes: 50,
    objectives: [
      'Menghubungkan kelarutan molar (s) dengan tetapan hasil kali kelarutan (Ksp).',
      'Menganalisis pengaruh ion senama dan pH terhadap penurunan/kenaikan kelarutan.',
      'Memprediksi terbentuknya endapan dengan membandingkan Qc terhadap Ksp.',
    ],
    summary:
      'Mengapa batu kapur dan gigi sulit larut, sedangkan garam dapur cepat lenyap? Bab ini mempelajari batas kelarutan garam sukar larut melalui tetapan Ksp dan aturan prediksi endapan.',
    sections: [
      {
        heading: '1. Kelarutan (s) dan Rumus Ksp',
        body: 'Kelarutan (s) menyatakan jumlah maksimum zat terlarut dalam 1 liter larutan jenuh (mol/L). Untuk garam sukar larut AₓBᵧ(s) ⇌ xAʸ⁺(aq) + yBˣ⁻(aq), berlaku Ksp = [Aʸ⁺]ˣ[Bˣ⁻]ʸ. Contoh: AgCl (s · s = s²); PbI₂ (s · (2s)² = 4s³); Ca₃(PO₄)₂ ((3s)³ · (2s)² = 108s⁵).',
        highlights: [
          'Tipe AB: Ksp = s²; AB₂/A₂B: Ksp = 4s³.',
          'Tipe AB₃/A₃B: Ksp = 27s⁴; A₃B₂: Ksp = 108s⁵.',
          'Makin kecil Ksp (tipe sama), makin sukar larut.',
        ],
        caption: 'Kesetimbangan dinamis antara endapan padat di dasar dan ion terlarut.',
      },
      {
        heading: '2. Pengaruh Ion Senama dan pH',
        body: 'Sesuai Asas Le Chatelier, menambahkan ion senama (ion yang sudah ada pada garam sukar larut) menggeser kesetimbangan ke kiri (padatan), sehingga KELARUTAN MENURUN drastis. Sebaliknya, pada basa sukar larut seperti Mg(OH)₂, suasana asam (pH rendah) menetralkan OH⁻ sehingga kelarutannya justru meningkat.',
        highlights: [
          'Ion senama selalu memperkecil kelarutan garam.',
          'Basa sukar larut makin mudah larut pada pH rendah (asam).',
          'Nilai Ksp tetap selama suhu tidak berubah.',
        ],
        caption: 'Pergeseran kesetimbangan kelarutan ke arah endapan akibat ion senama.',
      },
      {
        heading: '3. Memprediksi Terbentuknya Endapan (Qc vs Ksp)',
        body: 'Dengan mengalikan konsentrasi ion-ion yang dicampurkan diperoleh hasil kali ion (Qc). Bandingkan dengan Ksp: Qc < Ksp berarti belum jenuh (larut jernih); Qc = Ksp berarti tepat jenuh; Qc > Ksp berarti lewat jenuh sehingga TERBENTUK ENDAPAN.',
        highlights: [
          'Qc < Ksp → belum jenuh (tidak mengendap).',
          'Qc = Ksp → tepat jenuh.',
          'Qc > Ksp → lewat jenuh (terbentuk endapan!).',
        ],
        caption: 'Tiga kondisi kelarutan berdasarkan perbandingan Qc dan Ksp.',
      },
    ],
    concepts: [
      ['Kelarutan Molar (s)', 'Konsentrasi maksimum zat terlarut dalam larutan jenuh (mol/L).'],
      ['Ksp', 'Tetapan hasil kali konsentrasi ion-ion garam sukar larut dalam larutan jenuh.'],
      ['Ion Senama', 'Ion sejenis yang menurunkan kelarutan karena menggeser kesetimbangan.'],
      ['Qc (Qsp)', 'Hasil kali konsentrasi ion pada kondisi nyata untuk uji pengendapan.'],
    ],
    workedExample:
      'Kelarutan AgCl di air murni adalah 10⁻⁵ M → Ksp = s² = 10⁻¹⁰.\nJika dilarutkan dalam NaCl 0,1 M (ion senama [Cl⁻] = 0,1 M):\ns = [Ag⁺] = Ksp / [Cl⁻] = 10⁻¹⁰ / 10⁻¹ = 10⁻⁹ M (turun 10.000 kali lebih kecil!).',
    reflections: [
      'Bagaimana prinsip Ksp menjelaskan pembentukan kerak kapur di ketel air atau batu ginjal?',
      'Mengapa gigi berlubang lebih cepat akibat sisa makanan bersifat asam?',
    ],
    practiceTask:
      'Diketahui Ksp Mg(OH)₂ = 4 × 10⁻¹². Hitunglah: (a) kelarutannya dalam air murni, (b) pH larutan jenuhnya, dan (c) kelarutannya di dalam larutan NaOH 0,01 M.',
  },
  {
    id: 'kimia_xi_genap_bab7',
    subjectName: 'Kimia',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 7,
    field: 'Bab 7',
    title: 'Sistem Koloid',
    theme: 'Jenis Koloid, Efek Tyndall, Gerak Brown, dan Pembuatannya',
    subtitle: 'Campuran antara larutan sejati dan suspensi di susu, kabut, dan asap',
    palette: 'amber',
    motif: 'chem_green',
    eyebrow: 'KIMIA XI · GENAP',
    chips: ['8 Jenis Koloid', 'Tyndall & Brown', 'Koagulasi'],
    minutes: 45,
    objectives: [
      'Membedakan larutan sejati, sistem koloid, dan suspensi kasar.',
      'Mengelompokkan jenis koloid (aerosol, sol, emulsi, buih, gel) beserta contohnya.',
      'Menjelaskan sifat khas koloid (efek Tyndall, gerak Brown, adsorpsi, koagulasi) dan cara pembuatannya.',
    ],
    summary:
      'Susu, santan, kabut, asap, dan jeli bukan larutan sejati maupun suspensi biasa—semuanya adalah koloid. Bab ini mengupas rahasia partikel berukuran 1–100 nm di sekitar kita.',
    sections: [
      {
        heading: '1. Larutan, Koloid, Suspensi & 8 Jenisnya',
        body: 'Partikel koloid berukuran 1–100 nm (tampak homogen secara kasatmata tetapi heterogen di mikroskop ultra). Berdasarkan fase terdispersi dan pendispersinya, koloid terbagi atas aerosol (kabut, asap), sol (cat, tinta), emulsi (susu, santan, keju), buih (busa sabun, batu apung), dan gel/emulsi padat (agar-agar, mentega).',
        highlights: [
          'Ukuran: Larutan < 1 nm; Koloid 1–100 nm; Suspensi > 100 nm.',
          'Emulsi = cair dalam cair (susu, santan); Aerosol = gas pendispersi.',
          'Koloid tidak dapat disaring kertas biasa, hanya membran semipermeabel.',
        ],
        caption: 'Matriks delapan jenis koloid beserta contoh nyata sehari-hari.',
      },
      {
        heading: '2. Sifat-Sifat Khas Koloid',
        body: 'Efek Tyndall menghamburkan cahaya (seberkas cahaya senter terlihat menembus kabut). Gerak Brown adalah gerak zig-zag acak yang menjaga partikel tidak mengendap. Adsorpsi menyerap ion di permukaan sehingga partikel bermuatan. Koagulasi adalah penggumpalan koloid akibat pemanasan atau penambahan elektrolit (contoh: delta sungai, pembuatan tahu).',
        highlights: [
          'Efek Tyndall: berkas cahaya terlihat jelas dihamburkan.',
          'Gerak Brown: tumbukan acak membuat koloid stabil.',
          'Koagulasi: penggumpalan (misal tawas menjernihkan air keruh).',
        ],
        caption: 'Perbedaan lintasan berkas sinar senter di larutan sejati vs koloid (Tyndall).',
      },
      {
        heading: '3. Cara Pembuatan Koloid',
        body: 'Pembuatan koloid dilakukan dengan dua arah: Kondensasi (menggabungkan partikel larutan kecil menjadi ukuran koloid melalui reaksi redoks, hidrolisis, atau penggantian pelarut) dan Dispersi (memecah partikel kasar menjadi ukuran koloid secara mekanik, peptisasi, atau busur Bredig).',
        highlights: [
          'Kondensasi: kecil → sedang (reaksi kimia).',
          'Dispersi: besar → sedang (gerus mekanik, peptisasi).',
          'Dialisis memurnikan koloid dari ion pengganggu.',
        ],
        caption: 'Dua jalur pembuatan koloid: kondensasi dan dispersi.',
      },
    ],
    concepts: [
      ['Efek Tyndall', 'Hamburan berkas cahaya oleh partikel koloid sehingga jejak sinar terlihat.'],
      ['Gerak Brown', 'Gerak zig-zag acak partikel koloid akibat tumbukan molekul pendispersi.'],
      ['Adsorpsi', 'Penyerapan ion atau molekul di permukaan partikel koloid.'],
      ['Koagulasi', 'Penggumpalan partikel koloid akibat penetralan muatan atau pemanasan.'],
    ],
    workedExample:
      'Mengapa sorot lampu mobil terlihat terang sebagai berkas putih saat berkabut di malam hari?\nKarena kabut adalah koloid jenis aerosol cair (tetesan air terdispersi dalam gas udara) yang menghamburkan cahaya lampu mobil (Efek Tyndall).',
    reflections: [
      'Bagaimana tawas dan pasir membantu menjernihkan air sungai keruh menjadi air bersih?',
      'Mengapa pasien gagal ginjal menjalani cuci darah (dialisis)?',
    ],
    practiceTask:
      'Lakukan pengamatan di rumah menggunakan senter kecil terhadap 3 gelas: (1) air garam, (2) air susu encer, (3) air kopi bubuk. Catat mana yang menunjukkan efek Tyndall dan apakah mengendap.',
  },

  // === KELAS XII GANJIL (2 buku) ===
  {
    id: 'kimia_xii_ganjil_bab1',
    subjectName: 'Kimia',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Larutan, Sifat Koligatif, dan Koloid',
    theme: 'Kesetimbangan Larutan, ΔP, ΔTb, ΔTf, π, dan Faktor van ’t Hoff',
    subtitle: 'Integrasi kekuatan asam-basa, buffer, Ksp, koligatif, dan koloid',
    palette: 'blue',
    motif: 'chem_reaction',
    eyebrow: 'KIMIA XII · GANJIL',
    chips: ['Sifat Koligatif', 'van ’t Hoff', 'Asam/Buffer/Ksp'],
    minutes: 55,
    objectives: [
      'Mengintegrasikan konsep pH asam-basa, buffer, hidrolisis, dan Ksp dalam pemecahan soal.',
      'Menghitung sifat koligatif larutan (ΔP, ΔTb, ΔTf, π) untuk nonelektrolit maupun elektrolit.',
      'Menganalisis sifat dan manfaat koloid (Tyndall, Brown, elektroforesis, koagulasi).',
    ],
    summary:
      'Bab pembuka kelas XII merangkum konsep inti larutan sekaligus memperdalam sifat koligatif larutan—mengapa garam mencairkan es salju di jalan dan mengapa infus medis harus isotonik dengan darah.',
    sections: [
      {
        heading: '1. Penguatan Asam-Basa, Buffer, Hidrolisis & Ksp',
        body: 'Keseimbangan di dalam larutan melibatkan empat pilar terhubung: kekuatan asam-basa (Arrhenius, Brønsted-Lowry, Lewis, pH), larutan penyangga (menjaga pH tubuh/industri), hidrolisis garam (penguraian ion lemah oleh air), serta kelarutan dan hasil kali kelarutan (Ksp) untuk memprediksi pengendapan.',
        highlights: [
          'Asam/basa lemah: derajat ionisasi kecil, ada Kₐ/K_b.',
          'Buffer tahan pH; hidrolisis terjadi di titik ekuivalen.',
          'Qc > Ksp → terbentuk endapan.',
        ],
        caption: 'Peta konsep terpadu empat kesetimbangan penting dalam larutan.',
      },
      {
        heading: '2. Sifat Koligatif Larutan & Faktor van ’t Hoff',
        body: 'Sifat koligatif hanya bergantung pada JUMLAH partikel zat terlarut (bukan jenisnya): penurunan tekanan uap (ΔP = P° · Xₜ), kenaikan titik didih (ΔTb = m · Kb), penurunan titik beku (ΔTf = m · Kf), dan tekanan osmotik (π = M · R · T). Untuk larutan elektrolit kalikan dengan faktor van ’t Hoff: i = 1 + (n − 1)α.',
        highlights: [
          'Molalitas m = mol terlarut / kg pelarut.',
          'Nonelektrolit: i = 1; Elektrolit kuat: i ≈ jumlah ion n.',
          'Aplikasi: garam pencair salju, radiator mobil, cairan infus isotonik.',
        ],
        caption: 'Diagram fasa P–T menunjukkan pelebaran daerah cair akibat zat terlarut.',
      },
      {
        heading: '3. Aplikasi Sistem Koloid',
        body: 'Pemahaman sistem koloid di kelas XII menyoroti efek Tyndall, gerak Brown, elektroforesis (pemisahan partikel koloid bermuatan di medan listrik—dasar pembersih cerobong Cottrell), koagulasi (penggumpalan karet lateks dengan asam semut), serta pembuatan koloid industri.',
        highlights: [
          'Elektroforesis dipakai untuk menyaring debu asap pabrik.',
          'Koagulasi mengolah lateks dan limbah cair.',
          'Koloid pelindung menstabilkan es krim (gelatin) dan tinta.',
        ],
        caption: 'Prinsip kerja alat elektroforesis Cottrell menekan polusi asap industri.',
      },
    ],
    concepts: [
      ['Sifat Koligatif', 'Sifat fisik larutan yang bergantung pada banyak partikel zat terlarut saja.'],
      ['Faktor van ’t Hoff (i)', 'Faktor pengali jumlah partikel elektrolit: 1 + (n − 1)α.'],
      ['Tekanan Osmotik (π)', 'Tekanan untuk mencegah aliran pelarut melalui membran semipermeabel.'],
      ['Elektroforesis', 'Pergerakan partikel koloid bermuatan di bawah pengaruh medan listrik.'],
    ],
    workedExample:
      'Hitung titik didih larutan 11,7 gram NaCl (Mᵣ = 58,5) dalam 500 gram air (Kb = 0,52°C/m, α = 1).\n• Mol NaCl = 11,7 / 58,5 = 0,2 mol → m = 0,2 / 0,5 kg = 0,4 m.\n• NaCl → Na⁺ + Cl⁻ (n = 2) → i = 2.\n• ΔTb = m · Kb · i = 0,4 × 0,52 × 2 = 0,416°C → Tb = 100 + 0,416 = 100,416°C.',
    reflections: [
      'Mengapa menambahkan garam saat memasak tidak drastis menaikkan suhu air kecuali jumlahnya banyak?',
      'Mengapa ikan laut dan ikan air tawar tidak bisa langsung ditukar habitatnya (kaitkan dengan osmosis)?',
    ],
    practiceTask:
      'Bandingkan titik beku 0,1 m glukosa (nonelektrolit), 0,1 m NaCl, dan 0,1 m MgCl₂ dalam air (Kf = 1,86°C/m). Tentukan mana yang paling efektif mencairkan es!',
  },
  {
    id: 'kimia_xii_ganjil_bab2',
    subjectName: 'Kimia',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Elektrokimia',
    theme: 'Sel Volta, Deret Volta, Elektrolisis, dan Hukum Faraday',
    subtitle: 'Mengubah energi kimia menjadi listrik pada baterai, aki, dan penyepuhan',
    palette: 'amber',
    motif: 'chem_atom',
    eyebrow: 'KIMIA XII · GANJIL',
    chips: ['Sel Volta E°', 'Elektrolisis', 'Faraday I & II'],
    minutes: 55,
    objectives: [
      'Menyetarakan reaksi redoks dengan metode bilangan oksidasi dan setengah reaksi.',
      'Menghitung potensial sel (E°sel) dari data potensial elektrode standar serta deret Volta.',
      'Menerapkan Hukum Faraday I & II pada elektrolisis, penyepuhan, dan pencegahan korosi.',
    ],
    summary:
      'Elektrokimia adalah jantung teknologi modern: dari baterai ponsel dan aki kendaraan (Sel Volta) hingga penyepuhan emas, pemurnian logam, dan perlindungan besi dari karat (Elektrolisis).',
    sections: [
      {
        heading: '1. Penyetaraan Redoks & Sel Volta',
        body: 'Sel Volta (Galvani) mengubah energi kimia menjadi energi listrik secara spontan (E°sel > 0). Anode adalah elektrode negatif tempat OKSIDASI, katode positif tempat REDUKSI (ingat: K-Red, A-Ox). Potensial sel dihitung: E°sel = E°katode − E°anode. Pada deret Volta, logam di kiri lebih mudah teroksidasi (reduktor kuat) dan mendesak ion logam di kanannya.',
        highlights: [
          'K-Red (Katode = Reduksi), A-Ox (Anode = Oksidasi).',
          'Sel Volta spontan ⇔ E°sel = E°reduksi − E°oksidasi > 0.',
          'Notasi sel: Anode | Ion Anode || Ion Katode | Katode.',
        ],
        caption: 'Rangkaian Sel Volta Zn–Cu dengan jembatan garam dan voltmeter.',
      },
      {
        heading: '2. Sel Elektrolisis & Hukum Faraday',
        body: 'Sel elektrolisis justru menggunakan arus listrik untuk memicu reaksi redoks tak spontan (di sini katode bermuatan negatif, anode positif). Hukum Faraday I: massa zat terendap w = (e · i · t) / 96.500 (dengan e = Aᵣ/valensi, i = arus A, t = detik). Hukum Faraday II untuk dua sel seri: w₁/e₁ = w₂/e₂.',
        highlights: [
          'Rumus Faraday I: w = (e × i × t) / 96.500.',
          'Faraday II (seri): w₁/e₁ = w₂/e₂.',
          '1 Faraday = 1 mol elektron = 96.500 Coulomb.',
        ],
        caption: 'Proses penyepuhan sendok besi dengan lapisan perak menggunakan sel elektrolisis.',
      },
      {
        heading: '3. Penyepuhan Logam & Pencegahan Korosi',
        body: 'Penyepuhan (electroplating) menempatkan benda yang akan dilapisi di katode dan logam pelapis di anode. Korosi (perkaratan besi akibat O₂ dan H₂O) dapat dicegah dengan pengecatan, pelapisan seng (galvanisasi), pelumuran oli, hingga perlindungan katodik menggunakan logam lebih reaktif seperti magnesium pada pipa bawah tanah.',
        highlights: [
          'Penyepuhan: benda dilapisi di Katode (−), pelapis di Anode (+).',
          'Korosi besi dipercepat oleh air, oksigen, asam, dan garam.',
          'Perlindungan katodik: pasang logam E° lebih negatif (Mg, Zn).',
        ],
        caption: 'Perlindungan katodik dengan anoda korban magnesium mencegah karat pipa.',
      },
    ],
    concepts: [
      ['Sel Volta', 'Sel elektrokimia yang menghasilkan listrik dari reaksi redoks spontan.'],
      ['Deret Volta', 'Urutan logam berdasarkan potensial elektrode standar dari E° paling negatif ke positif.'],
      ['Elektrolisis', 'Penguraian elektrolit memakai arus listrik searah dari sumber luar.'],
      ['Korosi', 'Oksidasi tak diinginkan pada logam (seperti perkaratan besi).'],
    ],
    workedExample:
      'Elektrolisis larutan CuSO₄ dengan arus 10 A selama 965 detik (Aᵣ Cu = 63,5; valensi Cu²⁺ = 2):\n• e = 63,5 / 2 = 31,75.\n• w = (31,75 × 10 × 965) / 96.500 = 31,75 / 10 = 3,175 gram tembaga mengendap di katode.',
    reflections: [
      'Mengapa pada Sel Volta katode bermuatan positif, sedangkan pada Elektrolisis katode bermuatan negatif?',
      'Mengapa pagar besi di daerah pantai lebih cepat berkarat dibanding di pegunungan kering?',
    ],
    practiceTask:
      'Diketahui E° Zn²⁺|Zn = −0,76 V dan E° Ag⁺|Ag = +0,80 V. Tentukan anode, katode, reaksi sel, notasi sel, dan hitung E°sel-nya!',
  },

  // === KELAS XII GENAP (4 buku) ===
  {
    id: 'kimia_xii_genap_bab1',
    subjectName: 'Kimia',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Gugus Fungsi Senyawa Karbon',
    theme: 'Alkohol, Eter, Aldehida, Keton, Asam Karboksilat, Ester & Lainnya',
    subtitle: 'Pusat reaktivitas yang menentukan sifat khas molekul organik',
    palette: 'emerald',
    motif: 'chem_organic',
    eyebrow: 'KIMIA XII · GENAP',
    chips: ['Isomer Fungsi', 'Esterifikasi', 'Fehling/Tollens'],
    minutes: 55,
    objectives: [
      'Mengenali struktur dan rumus umum enam gugus fungsi utama turunan alkana.',
      'Membedakan pasangan isomer fungsi beserta uji reaksi kimianya.',
      'Mengidentifikasi peran haloalkana, amina, dan amida dalam kehidupan.',
    ],
    summary:
      'Gugus fungsi adalah atom atau sekelompok atom yang menjadi pusat reaktivitas senyawa karbon—menentukan apakah senyawa itu beraroma buah manis (ester), tajam (asam cuka), atau pelarut menguap (eter).',
    sections: [
      {
        heading: '1. Alkohol (–OH) dan Eter (–O–)',
        body: 'Keduanya berisomer fungsi dengan rumus umum CₙH₂ₙ₊₂O. Alkohol (seperti etanol) memiliki ikatan hidrogen sehingga titik didihnya tinggi dan larut dalam air. Eter (seperti dietil eter) tidak punya ikatan hidrogen antarmolekul sehingga mudah menguap dan banyak dipakai sebagai pelarut organik.',
        highlights: [
          'Rumus umum sama: CₙH₂ₙ₊₂O.',
          'Alkohol (–OH) titik didih tinggi & bereaksi dengan logam Na.',
          'Eter (–O–) mudah menguap & tidak bereaksi dengan Na.',
        ],
        caption: 'Struktur pasangan isomer fungsi etanol (alkohol) dan dimetil eter.',
      },
      {
        heading: '2. Aldehida (–CHO), Keton (–CO–), Karboksilat & Ester',
        body: 'Aldehida dan keton berisomer fungsi (CₙH₂ₙO): aldehida positif bereaksi dengan Fehling (endapan merah bata) dan Tollens (cermin perak), sedangkan keton (aseton) tidak. Asam karboksilat (–COOH) dan ester (–COO–) berisomer fungsi (CₙH₂ₙO₂): reaksi asam karboksilat + alkohol menghasilkan ester beraroma buah dan air (reaksi esterifikasi).',
        highlights: [
          'Aldehida (+Fehling/Tollens) vs Keton (−).',
          'Esterifikasi: Asam karboksilat + Alkohol ⇌ Ester + H₂O.',
          'Ester memberi aroma alami pisang, apel, jeruk, dan nanas.',
        ],
        caption: 'Reaksi pembeda aldehida-keton dan reaksi esterifikasi penghasil aroma buah.',
      },
      {
        heading: '3. Haloalkana, Amina, dan Amida',
        body: 'Haloalkana (–X; F, Cl, Br, I) dipakai pada obat bius maupun pendingin (CFC yang merusak ozon). Amina (–NH₂) bersifat basa lemah karena pasangan elektron bebas pada atom N. Amida (–CONH₂) menjadi tulang punggung ikatan peptida yang menyambungkan asam amino membentuk protein.',
        highlights: [
          'Haloalkana mengandung halogen (F, Cl, Br, I).',
          'Amina memiliki PEB pada N → basa lemah.',
          'Amida merupakan penyusun ikatan peptida pada protein.',
        ],
        caption: 'Peta gugus fungsi penting nitrogen dan halogen dalam kimia organik.',
      },
    ],
    concepts: [
      ['Gugus Fungsi', 'Bagian reaktif molekul organik yang menentukan sifat fisik dan kimianya.'],
      ['Isomer Fungsi', 'Senyawa berumus molekul sama tetapi memiliki gugus fungsi berbeda.'],
      ['Esterifikasi', 'Reaksi antara asam karboksilat dan alkohol menghasilkan ester dan air.'],
      ['Uji Tollens', 'Pereaksi pembeda aldehida (cermin perak) dari keton.'],
    ],
    workedExample:
      'Suatu senyawa berumus C₃H₆O tidak bereaksi dengan pereaksi Fehling maupun Tollens, dan biasa dipakai sebagai pembersih cat kuku.\nKarena rumus CₙH₂ₙO dan negatif terhadap Fehling/Tollens → gugus fungsinya KETON, yaitu propanon (aseton): CH₃–CO–CH₃.',
    reflections: [
      'Mengapa etanol mendidih di 78°C sementara isomernya dimetil eter sudah mendidih di −24°C?',
      'Mengapa penggunaan CFC pada pendingin lama digantikan oleh bahan yang lebih ramah ozon?',
    ],
    practiceTask:
      'Buat kartu ringkasan 8 gugus fungsi utama (nama, rumus gugus, satu contoh senyawa, dan kegunaannya di rumah atau industri).',
  },
  {
    id: 'kimia_xii_genap_bab2',
    subjectName: 'Kimia',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Benzena dan Turunannya',
    theme: 'Cincin Aromatik C₆H₆, Resonansi, dan Substitusi Elektrofilik',
    subtitle: 'Rahasia kestabilan cincin segi enam datar dari fenol hingga aspirin',
    palette: 'purple',
    motif: 'chem_organic',
    eyebrow: 'KIMIA XII · GENAP',
    chips: ['C₆H₆ Resonansi', 'Substitusi', 'Turunan'],
    minutes: 45,
    objectives: [
      'Menjelaskan struktur resonansi cincin benzena dan kestabilannya.',
      'Menyebutkan jenis reaksi substitusi elektrofilik utama pada benzena.',
      'Mengenali kegunaan turunan benzena penting seperti fenol, toluena, anilina, dan aspirin.',
    ],
    summary:
      'Benzena (C₆H₆) adalah molekul aromatik berbentuk cincin segi enam datar dengan enam elektron π terdelokalisasi. Kestabilan luar biasa ini menjadi kerangka dasar obat pereda nyeri, pengawet pangan, antiseptik, hingga pewarna.',
    sections: [
      {
        heading: '1. Kestabilan Resonansi Benzena',
        body: 'Berbeda dari alkena biasa yang mudah diadisi, enam elektron π dalam cincin benzena terus berputar merata (delokalisasi/resonansi) membentuk cincin stabil. Akibatnya benzena sukar mengalami adisi dan lebih menyukai reaksi substitusi elektrofilik agar kestabilan aromatiknya tetap utuh.',
        highlights: [
          'Rumus molekul C₆H₆ berbentuk heksagon datar simetris.',
          'Delokalisasi 6 elektron π memberi energi stabilisasi tinggi.',
          'Cenderung mengalami reaksi substitusi, bukan adisi.',
        ],
        caption: 'Struktur resonansi Kekulé dan lambang cincin delokalisasi benzena.',
      },
      {
        heading: '2. Reaksi Substitusi Elektrofilik Utama',
        body: 'Empat reaksi substitusi khas menggantikan satu atom H pada cincin: 1) Halogenasi (dengan Cl₂/Br₂ dan katalis FeCl₃), 2) Nitrasi (HNO₃/H₂SO₄ → nitrobenzena), 3) Sulfonasi (H₂SO₄ pekat), dan 4) Alkilasi Friedel-Crafts (R–Cl/AlCl₃ → alkilbenzena).',
        highlights: [
          'Halogenasi: butuh katalis FeCl₃/FeBr₃.',
          'Nitrasi: campuran asam nitrat dan asam sulfat pekat.',
          'Alkilasi: menambah rantai karbon baru ke cincin benzena.',
        ],
        caption: 'Peta empat jalur substitusi elektrofilik pada cincin aromatik.',
      },
      {
        heading: '3. Turunan Benzena Bernilai Tinggi',
        body: 'Penggantian satu atau lebih atom H melahirkan produk bermanfaat: fenol (antiseptik dan bahan resin), toluena (pelarut cat dan bahan baku TNT), anilina (zat warna dan obat), asam benzoat (pengawet makanan dan minuman), serta asam salisilat (bahan baku obat aspirin).',
        highlights: [
          'Fenol (–OH): antiseptik; Toluena (–CH₃): pelarut.',
          'Asam benzoat (–COOH): pengawet makanan.',
          'Asam salisilat: prekursor aspirin & obat jerawat.',
        ],
        caption: 'Struktur dan manfaat lima turunan utama benzena dalam industri.',
      },
    ],
    concepts: [
      ['Aromatik', 'Senyawa siklik datar berdelokalisasi elektron π sangat stabil.'],
      ['Resonansi', 'Penyebaran merata pasangan elektron π di seluruh cincin karbon.'],
      ['Substitusi Elektrofilik', 'Reaksi penggantian atom H pada benzena oleh spesi pencinta elektron.'],
      ['Turunan Benzena', 'Senyawa benzena dengan satu atau lebih atom H diganti gugus lain.'],
    ],
    workedExample:
      'Jika dua substituen terikat pada cincin benzena, posisinya diberi nama:\n• Posisi 1,2 → orto (o-)\n• Posisi 1,3 → meta (m-)\n• Posisi 1,4 → para (p-).\nContoh: p-klorofenol berarti atom –Cl berada tepat berseberangan (posisi 4) dari gugus –OH (posisi 1).',
    reflections: [
      'Mengapa benzena jauh lebih stabil dan tahan adisi dibandingkan sikloheksena?',
      'Mengapa penanganan benzena murni di laboratorium wajib di lemari asam (karena toksisitasnya)?',
    ],
    practiceTask:
      'Gambarlah struktur fenol, toluena, anilina, asam benzoat, dan o-diklorobenzena, lalu sebutkan satu kegunaan atau peringatan keamanannya masing-masing.',
  },
  {
    id: 'kimia_xii_genap_bab3',
    subjectName: 'Kimia',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Polimer',
    theme: 'Polimerisasi Adisi, Kondensasi, Termoplas, dan Termoset',
    subtitle: 'Rantai panjang molekul raksasa pembentuk plastik, nilon, dan teflon',
    palette: 'cyan',
    motif: 'chem_green',
    eyebrow: 'KIMIA XII · GENAP',
    chips: ['Adisi', 'Kondensasi', 'Termoplas/Set'],
    minutes: 45,
    objectives: [
      'Membedakan mekanisme polimerisasi adisi dan kondensasi.',
      'Menyebutkan contoh monomer dan kegunaan plastik umum (PE, PP, PVC, teflon, nilon).',
      'Membedakan plastik termoplas (daur ulang) dan termoset (tahan panas permanen).',
    ],
    summary:
      'Polimer adalah makromolekul raksasa yang tersusun dari pengulangan unit-unit kecil (monomer)—hadir sebagai botol minum, pipa PVC, wajan antilengket teflon, hingga serat baju nilon.',
    sections: [
      {
        heading: '1. Polimerisasi Adisi',
        body: 'Polimerisasi adisi terjadi pada monomer yang memiliki ikatan rangkap (alkena) yang saling membuka dan menyambung panjang tanpa menghasilkan molekul sampingan. Contohnya: polietilena (kantong plastik), polipropilena (tali/botol), PVC (pipa air), dan teflon (pelapis wajan antilengket).',
        highlights: [
          'Ciri monomer: wajib memiliki ikatan rangkap dua (C=C).',
          'Tidak ada molekul kecil yang dilepaskan.',
          'Contoh: PE, PP, PVC, PS, Teflon.',
        ],
        caption: 'Pembukaan ikatan rangkap etena membentuk rantai panjang polietilena.',
      },
      {
        heading: '2. Polimerisasi Kondensasi',
        body: 'Polimerisasi kondensasi terjadi pada monomer yang memiliki minimal dua gugus fungsi reaktif dan melepaskan molekul kecil sampingan seperti H₂O atau HCl setiap kali sambungan terbentuk. Contohnya: nilon (serat pakaian/jaring), dakron/PET (botol minuman dan kain), dan bakelit (gagang panci/stopkontak).',
        highlights: [
          'Monomer memiliki ≥ 2 gugus fungsi (–OH, –COOH, –NH₂).',
          'Melepas molekul sampingan seperti H₂O atau HCl.',
          'Contoh: nilon, dakron/PET, bakelit.',
        ],
        caption: 'Penggabungan monomer kondensasi yang disertai pelepasan molekul air.',
      },
      {
        heading: '3. Termoplas vs Termoset',
        body: 'Berdasarkan sifat termalnya, plastik terbagi menjadi termoplas (rantai lurus/bercabang, melunak saat dipanaskan sehingga dapat didaur ulang, misal PE, PP, PET) dan termoset (memiliki ikatan silang 3D, tetap keras saat dipanaskan dan tidak dapat dibentuk ulang, misal bakelit dan melamin).',
        highlights: [
          'Termoplas: dapat dilelehkan dan didaur ulang.',
          'Termoset: kaku tahan panas, hangus bukan meleleh.',
          'Bijak memilih kode daur ulang plastik untuk menjaga lingkungan.',
        ],
        caption: 'Perbedaan struktur rantai termoplas yang lentur dan ikatan silang termoset.',
      },
    ],
    concepts: [
      ['Monomer', 'Molekul kecil tunggal pembentuk rantai panjang polimer.'],
      ['Polimerisasi Adisi', 'Penggabungan monomer berikatan rangkap tanpa hasil samping.'],
      ['Polimerisasi Kondensasi', 'Penggabungan monomer bergugus fungsi yang melepas H₂O/HCl.'],
      ['Termoplas vs Termoset', 'Plastik dapat dilelehkan ulang vs plastik berikatan silang permanen.'],
    ],
    workedExample:
      'Gagang wajan atau stopkontak listrik sengaja dibuat dari bakelit (termoset), bukan polietilena (termoplas). Mengapa? Karena struktur ikatan silang tiga dimensi bakelit mencegahnya meleleh saat terkena panas tinggi atau percikan listrik.',
    reflections: [
      'Bagaimana sampah plastik yang sangat stabil justru menjadi tantangan besar bagi lingkungan laut dan tanah?',
      'Kode segitiga daur ulang nomor berapa yang paling sering kamu temui pada botol minum?',
    ],
    practiceTask:
      'Audit 5 benda plastik di rumah/sekolah. Identifikasi dugaan jenis polimernya (PE, PP, PVC, PET, melamin/bakelit), apakah adisi/kondensasi, serta termoplas/termoset.',
  },
  {
    id: 'kimia_xii_genap_bab4',
    subjectName: 'Kimia',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Makromolekul Organik (Biopolimer)',
    theme: 'Karbohidrat, Protein, Denaturasi, dan Lipid',
    subtitle: 'Polimer alami penyusun sel dan sumber energi kehidupan',
    palette: 'emerald',
    motif: 'chem_organic',
    eyebrow: 'KIMIA XII · GENAP',
    chips: ['Karbohidrat', 'Protein', 'Lipid'],
    minutes: 50,
    objectives: [
      'Menggolongkan karbohidrat menjadi monosakarida, disakarida, dan polisakarida.',
      'Menjelaskan struktur asam amino, ikatan peptida, fungsi protein, dan denaturasi.',
      'Membedakan lemak (jenuh/padat) dan minyak (tak jenuh/cair) sebagai lipid.',
    ],
    summary:
      'Bab penutup kimia SMA mempertemukan kimia organik dengan biologi: tiga biopolimer alami—karbohidrat, protein, dan lipid—yang menyusun tubuh serta menjalankan metabolisme seluruh makhluk hidup.',
    sections: [
      {
        heading: '1. Karbohidrat (Sumber Energi Utama)',
        body: 'Karbohidrat tersusun atas unsur C, H, dan O. Dibagi atas tiga golongan: monosakarida (unit tunggal: glukosa, fruktosa, galaktosa), disakarida (2 unit: sukrosa/gula tebu, laktosa/susu, maltosa), dan polisakarida (rantai panjang: amilum/pati, glikogen cadangan hewan, dan selulosa penyusun dinding sel tumbuhan).',
        highlights: [
          'Monosakarida (glukosa/fruktosa) cepat diserap jadi energi.',
          'Disakarida: sukrosa = glukosa + fruktosa.',
          'Amilum positif biru-ungu dengan uji iodin.',
        ],
        caption: 'Tingkatan rantai gula dari monosakarida, disakarida, hingga polisakarida.',
      },
      {
        heading: '2. Protein dan Denaturasi',
        body: 'Protein adalah polimer dari monomer asam amino yang dihubungkan oleh ikatan peptida (–CO–NH–). Perannya amat vital: enzim (katalis hayati), pembangun jaringan otot, antibodi imun, serta pengangkut oksigen (hemoglobin). Protein dapat mengalami denaturasi (rusaknya struktur lipatan 3D) akibat suhu ekstrem atau perubahan pH drastis (misal putih telur memadat saat direbus).',
        highlights: [
          'Monomer protein adalah asam amino yang punya gugus –NH₂ dan –COOH.',
          'Uji Biuret positif ungu menandakan adanya ikatan peptida.',
          'Denaturasi memutus lipatan 3D sehingga enzim kehilangan fungsi.',
        ],
        caption: 'Pembentukan ikatan peptida dan perubahan lipatan protein saat denaturasi.',
      },
      {
        heading: '3. Lipid (Lemak dan Minyak)',
        body: 'Lipid merupakan ester yang terbentuk dari gliserol dan tiga molekul asam lemak (trigliserida). Lemak umumnya tersusun atas asam lemak jenuh (tanpa ikatan rangkap, berwujud padat di suhu ruang seperti lemak sapi/mentega), sedangkan minyak tersusun atas asam lemak tak jenuh (berikatan rangkap, berwujud cair seperti minyak zaitun/jagung).',
        highlights: [
          'Lemak = asam lemak jenuh → padat pada suhu ruang.',
          'Minyak = asam lemak tak jenuh → cair pada suhu ruang.',
          'Lipid berfungsi cadangan energi tinggi, pelindung organ, & membran sel.',
        ],
        caption: 'Perbedaan rantai lurus lemak jenuh dan rantai bengkok minyak tak jenuh.',
      },
    ],
    concepts: [
      ['Polisakarida', 'Polimer gula panjang seperti amilum, glikogen, dan selulosa.'],
      ['Ikatan Peptida', 'Ikatan amida penghubung gugus karboksil dan amina antar asam amino.'],
      ['Denaturasi', 'Kerusakan struktur 3D protein akibat panas ekstrem, asam/basa, atau logam berat.'],
      ['Trigliserida', 'Molekul lemak/minyak hasil esterifikasi gliserol dan tiga asam lemak.'],
    ],
    workedExample:
      'Mengapa susu cair langsung menggumpal saat ditetesi air perasan jeruk nipis?\nAsam sitrat menurunkan pH susu sehingga protein kasein di dalam susu mengalami denaturasi dan koagulasi—prinsip serupa yang dipakai dalam pembuatan keju maupun yogurt.',
    reflections: [
      'Mengapa konsumsi makanan dengan gizi seimbang (karbohidrat, protein, lipid sehat) tidak dapat digantikan oleh satu jenis makromolekul saja?',
      'Mengapa manusia dapat mencerna pati (amilum) tetapi tidak dapat mencerna selulosa sayuran menjadi glukosa?',
    ],
    practiceTask:
      'Analisis menu makan siangmu hari ini: kelompokkan setiap lauk ke dalam sumber karbohidrat, protein, atau lipid, serta tuliskan uji kimia laboratorium yang sesuai untuk membuktikannya (Iodin/Fehling/Biuret).',
  },
]);
