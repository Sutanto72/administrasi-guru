import type { BahanAjarModule } from './bahanAjarTypes';

/**
 * 4 Buku Bacaan Siswa Bergambar Resmi — Biologi Kelas XI Semester Ganjil
 * Mata Pelajaran: Biologi
 * Kelas XI · Fase F · Semester Ganjil · Kurikulum Merdeka · SMAN 2 Buay Bahuga
 * Tema Semester: Unit Dasar Kehidupan, Mekanisme Seluler, Tumbuhan & Pemrosesan Zat Manusia
 *
 * Setiap buku mengulas 1 BAB utama:
 * - Bab 1: Menjelajah Sel
 * - Bab 2: Pergerakan Zat melalui Membran Sel
 * - Bab 3: Proses Pengaturan pada Tumbuhan
 * - Bab 4: Transpor dan Pertukaran Zat pada Manusia
 */
export const BIOLOGI_KELAS_XI_GANJIL_BOOKS: BahanAjarModule[] = [
  // =========================================================================
  // BAB 1 — Menjelajah Sel
  // =========================================================================
  {
    id: 'ba-biologi-xi-ganjil-bab1',
    subjectName: 'Biologi',
    chapterNumber: 1,
    chapterLabel: 'Bab 1 · Biologi Kelas XI (Ganjil)',
    title: 'Menjelajah Sel',
    bookField: 'Bab 1',
    bookGrade: 'XI',
    bookTheme: 'Bab 1 · Sejarah, Pengamatan, Jenis & Organel Sel',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Mengulas sejarah penemuan sel, pengamatan mikroskopis, perbedaan sel prokariotik dan eukariotik, serta struktur dan fungsi organel sel hewan maupun tumbuhan.',
    coverKey: 'biologi_xi_ganjil_bab1',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XI',
    learningObjectives: [
      'Menjelaskan sejarah penemuan sel serta tiga prinsip utama teori sel.',
      'Membandingkan cara kerja dan hasil pengamatan mikroskop cahaya dengan mikroskop elektron.',
      'Membedakan struktur dasar sel prokariotik dan sel eukariotik beserta contoh organismenya.',
      'Mengidentifikasi organel-organel utama serta perbedaan sel hewan dan sel tumbuhan.',
    ],
    summary:
      'Tubuh manusia tersusun dari sekitar 37 triliun sel yang bekerja tanpa henti layaknya kota mikroskopik super sibuk. Pada bab ini, kamu diajak menelusuri jejak para penemu sel, mengintip kehidupan melalui lensa mikroskop, lalu membedah organel penyusun sel hewan dan tumbuhan!',
    sections: [
      {
        heading: '1. Sejarah Penemuan Sel & Teori Sel',
        body:
          'Pada tahun 1665, Robert Hooke mengamati sayatan tipis gabus di bawah mikroskop buatannya dan menemukan ruang-ruang kosong kecil yang ia sebut "cellula" (sel). Tak lama kemudian, Antonie van Leeuwenhoek melihat sel hidup (bakteri dan protozoa) dalam air kolam.\n\nPengetahuan ini berkembang menjadi Teori Sel klasik yang dicetuskan Matthias Schleiden (tumbuhan tersusun dari sel), Theodor Schwann (hewan tersusun dari sel), dan Rudolf Virchow (omnis cellula e cellula — setiap sel berasal dari sel sebelumnya).\n• Sel adalah unit struktural terkecil penyusun makhluk hidup.\n• Sel adalah unit fungsional tempat reaksi kehidupan berlangsung.\n• Sel adalah unit hereditas pembawa informasi genetik ke generasi berikutnya.',
        highlights: [
          'Hooke (1665): Istilah Sel pada Gabus',
          'Leeuwenhoek: Penemu Sel Hidup',
          'Schleiden, Schwann & Virchow: Teori Sel',
        ],
        imageCaption: 'Perkembangan mikroskop membuka rahasia ruang-ruang kecil penyusun semua makhluk hidup',
      },
      {
        heading: '2. Pengamatan Sel: Mikroskop Cahaya vs Elektron',
        body:
          'Karena ukuran sel umumnya 1–100 mikrometer (µm), kita memerlukan alat bantu dengan perbesaran dan daya pisah (resolusi) tinggi:\n\n• Mikroskop Cahaya (LM): memakai berkas cahaya tampak dan lensa kaca. Perbesaran efektif hingga ~1.000×–1.500×. Keunggulannya mampu mengamati sel hidup, misalnya pengamatan sel bawang merah atau epitel pipi dengan pewarna metilen biru.\n• Mikroskop Elektron (EM): memakai berkas elektron dalam ruang hampa sehingga resolusinya jauh melampaui cahaya (perbesaran hingga ratusan ribu kali). Terbagi menjadi TEM (Transmission Electron Microscope) untuk melihat irisan dalam organel dan SEM (Scanning Electron Microscope) untuk citra permukaan 3D.',
        highlights: [
          'Mikroskop Cahaya: Amati Sel Hidup (~1.000×)',
          'TEM: Detail Struktur Dalam Organel',
          'SEM: Citra Permukaan Tiga Dimensi',
        ],
        imageCaption: 'Pemilihan mikroskop menentukan seberapa halus detail organel sel yang dapat diamati',
      },
      {
        heading: '3. Sel Prokariotik vs Sel Eukariotik',
        body:
          'Berdasarkan keberadaan membran inti (nukleus), sel terbagi menjadi dua kelompok besar:\n\n• Sel Prokariotik (tanpa membran inti sejati): DNA berbentuk melingkar berada di area nukleoid. Ukuran kecil (0,1–5 µm), tidak memiliki organel bermembran seperti mitokondria atau retikulum endoplasma. Contoh: Bakteri dan Archaea.\n• Sel Eukariotik (memiliki membran inti sejati): DNA tersusun dalam kromosom di dalam nukleus. Ukuran lebih besar (10–100 µm) dan memiliki sistem organel bermembran yang terorganisasi rapi. Contoh: sel tumbuhan, hewan, jamur, dan protista.',
        highlights: [
          'Prokariotik: Nukleoid Tanpa Membran Inti',
          'Eukariotik: Nukleus Bermembran & Organel Lengkap',
          'Keduanya Punya Membran, Sitoplasma, Ribosom & DNA',
        ],
        imageCaption: 'Meski berbeda kompleksitas, sel prokariotik dan eukariotik berbagi perangkat dasar genetik yang sama',
      },
      {
        heading: '4. Organel Sel Hewan & Sel Tumbuhan',
        body:
          'Organel bekerja sama seperti divisi pabrik modern:\n• Nukleus: pusat kendali genetik (DNA) dan perakitan ribosom (nukleolus).\n• Ribosom: tempat sintesis protein.\n• RE Kasar & RE Halus: jalur pemrosesan protein (kasar) serta sintesis lipid dan detoksifikasi (halus).\n• Badan Golgi: memodifikasi, mengemas, dan mendistribusikan produk sel ke dalam vesikula.\n• Mitokondria: pembangkit energi utama (ATP) melalui respirasi seluler.\n\nCiri pembeda utama:\n• Sel Tumbuhan memiliki dinding sel (selulosa), kloroplas (fotosintesis), vakuola tengah besar (turgor), dan plasmodesmata.\n• Sel Hewan memiliki sentriol/sentrosom (pembelahan sel), lisosom aktif (pencernaan intraseluler), dan vakuola kecil.',
        highlights: [
          'Pusat Energi: Mitokondria & Kloroplas',
          'Jalur Protein: Nukleus → Ribosom → RE → Golgi',
          'Khas Tumbuhan: Dinding Sel, Kloroplas & Vakuola Besar',
        ],
        imageCaption: 'Ilustrasi berdampingan sel hewan (bulat fleksibel) dan sel tumbuhan (kaku bersegi)',
      },
    ],
    artCards: [
      {
        badge: 'Sejarah',
        title: '3 Pilar Teori Sel',
        detail: 'Sel sebagai unit struktural, fungsional, sekaligus unit pewarisan sifat semua organisme.',
      },
      {
        badge: 'Klasifikasi',
        title: 'Prokariotik vs Eukariotik',
        detail: 'Membedakan sel bakteri tanpa membran inti dari sel kompleks bermembran inti sejati.',
      },
      {
        badge: 'Anatomi Sel',
        title: 'Organel Hewan & Tumbuhan',
        detail: 'Kolaborasi nukleus, mitokondria, RE, Golgi, kloroplas, dinding sel, dan vakuola pusat.',
      },
    ],
    keyConcepts: [
      { term: 'Teori Sel', definition: 'Prinsip bahwa semua makhluk hidup tersusun atas sel dan setiap sel berasal dari sel sebelumnya.' },
      { term: 'Resolusi', definition: 'Kemampuan mikroskop memisahkan dua titik yang berdekatan agar tampak jelas.' },
      { term: 'Nukleoid', definition: 'Wilayah konsentrasi DNA pada sel prokariotik yang tidak diselubungi membran inti.' },
      { term: 'Mitokondria', definition: 'Organel bermembran ganda penghasil ATP melalui proses respirasi seluler.' },
      { term: 'Kloroplas', definition: 'Plastida hijau pada sel tumbuhan tempat berlangsungnya fotosintesis.' },
      { term: 'Lisosom', definition: 'Kantung enzim hidrolitik pada sel hewan untuk mencerna zat atau organel rusak.' },
    ],
    workedExample:
      'Studi Kasus — Mengidentifikasi Sel Misterius:\nDi bawah mikroskop tampak sel berbentuk segi enam kaku, memiliki butiran hijau lonjong di pinggir sitoplasma, dan ruang bening besar di tengahnya.\nAnalisis:\n1) Bentuk kaku menandakan adanya dinding sel selulosa.\n2) Butiran hijau adalah kloroplas (tempat fotosintesis).\n3) Ruang bening besar adalah vakuola sentral.\nKesimpulan: Preparat tersebut adalah sel tumbuhan eukariotik (misalnya sel daun Elodea atau Hydrilla).',
    reflectionQuestions: [
      'Mengapa sel otot jantung memiliki jumlah mitokondria jauh lebih banyak dibanding sel lemak?',
      'Apa keunggulan utama mikroskop cahaya dibanding mikroskop elektron saat mengamati paramecium?',
      'Mengapa sel hewan tetap mampu mempertahankan bentuknya meski tidak mempunyai dinding sel?',
    ],
    practiceTask:
      'Buat tabel perbandingan sel hewan dan sel tumbuhan pada 6 ciri utama (dinding sel, kloroplas, ukuran vakuola, lisosom, sentriol, dan bentuk sel). Tambahkan sketsa sederhana salah satu sel lengkap dengan label 6 organel!',
  },

  // =========================================================================
  // BAB 2 — Pergerakan Zat melalui Membran Sel
  // =========================================================================
  {
    id: 'ba-biologi-xi-ganjil-bab2',
    subjectName: 'Biologi',
    chapterNumber: 2,
    chapterLabel: 'Bab 2 · Biologi Kelas XI (Ganjil)',
    title: 'Pergerakan Zat melalui Membran Sel',
    bookField: 'Bab 2',
    bookGrade: 'XI',
    bookTheme: 'Bab 2 · Membran Plasma, Transpor Pasif & Transpor Aktif',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Mengulas arsitektur membran plasma yang selektif permeabel serta lalu lintas zat melalui difusi, osmosis, pompa ion, endositosis, dan eksositosis.',
    coverKey: 'biologi_xi_ganjil_bab2',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 45,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XI',
    learningObjectives: [
      'Mendeskripsikan model mosaik fluida penyusun membran plasma dan sifat selektif permeabelnya.',
      'Membedakan mekanisme difusi sederhana, difusi terfasilitasi, dan osmosis tanpa energi ATP.',
      'Memprediksi nasib sel hewan dan tumbuhan dalam larutan hipotonik, isotonik, dan hipertonik.',
      'Menjelaskan proses transpor aktif (pompa ion, endositosis, dan eksositosis) yang membutuhkan ATP.',
    ],
    summary:
      'Membran sel bukan sekadar tembok pasif, melainkan gerbang pintar yang terus menyaring molekul apa saja yang boleh masuk atau keluar. Ayo pelajari rahasia lalu lintas zat — mulai dari yang mengalir santai mengikuti gradien hingga yang dipompa melawan arus dengan energi ATP!',
    sections: [
      {
        heading: '1. Model Mosaik Fluida Membran Plasma',
        body:
          'Membran sel tersusun dari lapisan ganda fosfolipid (lipid bilayer): kepala fosfat bersifat hidrofilik (suka air) menghadap ke luar dan dalam sel, sedangkan ekor asam lemak bersifat hidrofobik (takut air) bersembunyi di bagian tengah.\n\nDi antara fosfolipid tertanam berbagai komponen dinamis:\n• Protein integral (transmembran) yang membentuk saluran/pompa zat.\n• Protein perifer yang menempel di permukaan membran.\n• Kolesterol yang menjaga kestabilan kelenturan membran hewan.\n• Glikoprotein dan glikolipid yang berperan sebagai antena pengenal sel.\nStruktur ini menjadikan membran bersifat selektif permeabel (semipermeabel).',
        highlights: [
          'Fosfolipid Bilayer: Kepala Hidrofilik & Ekor Hidrofobik',
          'Protein Transmembran: Saluran & Pompa Molekul',
          'Selektif Permeabel: Menyaring Zat Masuk/Keluar',
        ],
        imageCaption: 'Lapisan ganda fosfolipid membentuk perisai cair-dinamis tempat protein kanal dan pompa bertengger',
      },
      {
        heading: '2. Transpor Pasif: Difusi & Difusi Terfasilitasi',
        body:
          'Transpor pasif berlangsung spontan dari konsentrasi tinggi ke rendah (menuruni gradien konsentrasi) tanpa memerlukan energi ATP:\n\n• Difusi Sederhana: molekul kecil tak bermuatan dan nonpolar (seperti O₂, CO₂, dan hormon steroid) langsung menembus celah fosfolipid bilayer.\n• Difusi Terfasilitasi: ion atau molekul polar agak besar (seperti glukosa, Na⁺, Cl⁻) tidak dapat melewati ekor hidrofobik secara bebas, sehingga dibantu oleh protein kanal (channel protein) atau protein pembawa (carrier protein) yang membuka jalur khusus.',
        highlights: [
          'Tanpa ATP: Mengikuti Gradien Konsentrasi',
          'Difusi Sederhana: O₂ & CO₂ Menembus Bilayer',
          'Difusi Terfasilitasi: Dibantu Protein Kanal/Pembawa',
        ],
        imageCaption: 'Perbedaan jalur difusi sederhana langsung dan difusi terfasilitasi melalui protein membran',
      },
      {
        heading: '3. Osmosis & Pengaruh Kepekatan Larutan',
        body:
          'Osmosis adalah perpindahan molekul pelarut (air) melalui membran semipermeabel dari larutan encer (hipotonik / potensial air tinggi) menuju larutan pekat (hipertonik / potensial air rendah). Dampaknya sangat nyata pada sel:\n\n• Larutan Hipotonik: air masuk ke sel. Sel hewan bisa membengkak lalu pecah (lisis), sedangkan sel tumbuhan menjadi kaku segar (turgid) berkat dinding sel.\n• Larutan Isotonik: arus air masuk dan keluar seimbang. Bentuk sel tetap normal.\n• Larutan Hipertonik: air keluar dari sel. Sel hewan mengkerut (krenasi), sedangkan sitoplasma sel tumbuhan lepas dari dinding sel (plasmolisis).',
        highlights: [
          'Hipotonik → Air Masuk (Lisis / Turgid)',
          'Isotonik → Seimbang (Normal)',
          'Hipertonik → Air Keluar (Krenasi / Plasmolisis)',
        ],
        imageCaption: 'Dinding sel tumbuhan mencegah pecahnya sel saat kelebihan air di lingkungan hipotonik',
      },
      {
        heading: '4. Transpor Aktif: Pompa Ion, Endositosis & Eksositosis',
        body:
          'Saat sel perlu memindahkan zat melawan gradien konsentrasi (dari rendah ke tinggi) atau mengangkut partikel berukuran raksasa, sel wajib membakar energi ATP:\n\n• Pompa Ion (mis. Pompa Na⁺/K⁺): memompa 3 ion Na⁺ keluar dan memasukkan 2 ion K⁺ ke dalam sel menggunakan ATP — vital bagi impuls saraf dan keseimbangan otot.\n• Endositosis: membran melekuk ke dalam membentuk vesikula untuk "menelan" zat luar. Terdiri dari fagositosis (partikel padat, mis. makrofag menelan bakteri) dan pinositosis (tetesan cairan).\n• Eksositosis: vesikula dari badan Golgi menyatu dengan membran plasma untuk mengeluarkan hormon, enzim, atau zat sisa ke luar sel.',
        highlights: [
          'Membutuhkan ATP: Melawan Gradien Konsentrasi',
          'Pompa Na⁺/K⁺: 3 Na⁺ Keluar, 2 K⁺ Masuk',
          'Endositosis (Masuk) & Eksositosis (Keluar)',
        ],
        imageCaption: 'Vesikula memungkinkan sel menelan bakteri atau melepaskan hormon dalam jumlah besar sekaligus',
      },
    ],
    artCards: [
      {
        badge: 'Struktur',
        title: 'Mosaik Fluida',
        detail: 'Fosfolipid bilayer lentur berhiaskan protein kanal, pompa, kolesterol, dan glikoprotein.',
      },
      {
        badge: 'Pasif',
        title: 'Difusi & Osmosis',
        detail: 'Perpindahan molekul dan air menuruni gradien konsentrasi tanpa menguras ATP.',
      },
      {
        badge: 'Aktif',
        title: 'Pompa Ion & Vesikula',
        detail: 'Pompa Na⁺/K⁺, endositosis, dan eksositosis bekerja aktif memakai energi ATP.',
      },
    ],
    keyConcepts: [
      { term: 'Selektif Permeabel', definition: 'Sifat membran yang hanya mengizinkan zat tertentu melintas bebas.' },
      { term: 'Difusi', definition: 'Perpindahan zat terlarut dari konsentrasi tinggi ke konsentrasi rendah.' },
      { term: 'Osmosis', definition: 'Difusi air melintasi membran semipermeabel dari hipotonik ke hipertonik.' },
      { term: 'Plasmolisis', definition: 'Lepasnya membran plasma dari dinding sel tumbuhan akibat kehilangan air di larutan hipertonik.' },
      { term: 'Pompa Na⁺/K⁺', definition: 'Protein transpor aktif yang menukar 3 Na⁺ keluar dan 2 K⁺ masuk memakai ATP.' },
      { term: 'Fagositosis', definition: 'Endositosis untuk menangkap dan menelan partikel padat besar seperti bakteri.' },
    ],
    workedExample:
      'Prediksi Eksperimen — Potongan Kentang dalam Larutan Garam:\nDua silinder kentang (panjang awal 5,0 cm) direndam 30 menit:\n• Gelas A (air suling / hipotonik): air berosmosis masuk ke sel kentang → sel turgid → panjang naik menjadi 5,3 cm dan terasa keras.\n• Gelas B (larutan garam 20% / hipertonik): air keluar dari sel kentang → terjadi plasmolisis → panjang menyusut menjadi 4,5 cm dan terasa layu lembek.',
    reflectionQuestions: [
      'Mengapa sayuran layu di pasar menjadi segar kembali setelah disemprot air bersih?',
      'Mengapa cairan infus pasien di rumah sakit harus bersifat isotonik terhadap darah manusia?',
      'Apa perbedaan mendasar antara difusi terfasilitasi dengan transpor aktif pompa ion?',
    ],
    practiceTask:
      'Lakukan pengamatan sederhana di rumah: rendam dua potong mentimun atau wortel berukuran sama masing-masing di gelas air tawar dan gelas air garam pekat selama 45 menit. Catat perubahan kelenturan serta ukur panjang akhirnya, lalu jelaskan menggunakan konsep osmosis!',
  },

  // =========================================================================
  // BAB 3 — Proses Pengaturan pada Tumbuhan
  // =========================================================================
  {
    id: 'ba-biologi-xi-ganjil-bab3',
    subjectName: 'Biologi',
    chapterNumber: 3,
    chapterLabel: 'Bab 3 · Biologi Kelas XI (Ganjil)',
    title: 'Proses Pengaturan pada Tumbuhan',
    bookField: 'Bab 3',
    bookGrade: 'XI',
    bookTheme: 'Bab 3 · Jaringan, Organ, Transpor, Reproduksi & Iritabilitas',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Mempelajari jaringan dan organ tumbuhan, mekanisme pengangkutan xilem dan floem, reproduksi, serta respons iritabilitas tumbuhan terhadap lingkungan.',
    coverKey: 'biologi_xi_ganjil_bab3',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XI',
    learningObjectives: [
      'Mengklasifikasikan jaringan meristem dan jaringan dewasa beserta fungsi utamanya pada tumbuhan.',
      'Membandingkan struktur organ akar, batang, dan daun pada tumbuhan monokotil dan dikotil.',
      'Menjelaskan mekanisme transportasi air-mineral (xilem) serta translokasi hasil fotosintesis (floem).',
      'Mengidentifikasi jenis reproduksi tumbuhan serta gerak iritabilitas (tropisme, nasti, dan taksis).',
    ],
    summary:
      'Meski tidak punya jantung atau kaki, pohon raksasa mampu mengangkat air puluhan meter ke pucuk daun dan mengarahkan batangnya menuju cahaya matahari! Bab ini membongkar kecerdikan sistem jaringan, pembuluh angkut, reproduksi, dan respons gerak pada dunia tumbuhan.',
    sections: [
      {
        heading: '1. Jaringan Meristem & Jaringan Dewasa',
        body:
          'Jaringan tumbuhan terbagi atas jaringan muda yang aktif membelah (meristem) dan jaringan yang telah terdiferensiasi (dewasa):\n\n• Meristem Apikal (ujung akar/batang → tumbuh memanjang), Interkalar (ruas rumput), dan Lateral/Kambium (tumbuh melebar pada dikotil).\n• Jaringan Dewasa:\n  – Epidermis: pelindung terluar (dapat bermodifikasi menjadi stomata, trikoma, rambut akar).\n  – Parenkim: jaringan dasar (fotosintesis mesofil & penyimpanan cadangan makanan).\n  – Kolenkim & Sklerenkim: penyokong elastis (tangkai muda) dan penyokong keras berlignin (tempurung kelapa).\n  – Pengangkut: xilem dan floem.',
        highlights: [
          'Meristem: Aktif Membelah (Primer & Sekunder)',
          'Epidermis & Parenkim: Pelindung & Fotosintesis',
          'Kolenkim/Sklerenkim: Rangka Penyokong Tumbuhan',
        ],
        imageCaption: 'Kombinasi meristem dan jaringan dewasa membuat tumbuhan mampu terus tumbuh sepanjang hidupnya',
      },
      {
        heading: '2. Struktur Organ: Akar, Batang & Daun',
        body:
          'Ketiga organ vegetatif utama memiliki ciri berbeda pada monokotil dan dikotil:\n\n• Akar: menyerap air dan menambatkan tumbuhan. Dikotil berakar tunggang dengan xilem berbentuk bintang di tengah; monokotil berakar serabut dengan pembuluh melingkar berselang-seling.\n• Batang: penopang daun dan jalur angkut. Pada dikotil berkas pengangkut tersusun teratur melingkar dan berkambium (membentuk lingkaran tahun); pada monokotil tersebar.\n• Daun: dapur fotosintesis. Tersusun atas kutikula, epidermis, mesofil palisade (kaya kloroplas), mesofil spons, berkas pembuluh, serta stomata untuk pertukaran CO₂, O₂, dan uap air.',
        highlights: [
          'Akar: Tunggang (Dikotil) vs Serabut (Monokotil)',
          'Batang: Melingkar Berkambium vs Tersebar',
          'Daun: Palisade, Spons & Stomata Fotosintesis',
        ],
        imageCaption: 'Susunan berkas pengangkut pada batang memudahkan identifikasi kelompok monokotil dan dikotil',
      },
      {
        heading: '3. Transpor Xilem & Translokasi Floem',
        body:
          'Dua jalur transportasi berjalan berlawanan arah secara efisien:\n\n• Xilem (Air & Mineral dari Akar → Daun): satu arah ke atas. Digerakkan oleh tiga tenaga sekaligus: daya tekan akar, kapilaritas pembuluh sempit, serta daya isap daun akibat penguapan air (transpirasi) lewat stomata.\n• Floem (Hasil Fotosintesis / Sukrosa dari Daun → Seluruh Tubuh): dua arah (atas ke pucuk bunga/buah, bawah ke umbi/akar) melalui mekanisme aliran tekanan (pressure flow) dari sumber (source) menuju tempat penyimpanan (sink).',
        highlights: [
          'Xilem: Air & Mineral Naik Satu Arah',
          'Tiga Tenaga: Tekan Akar, Kapilaritas & Transpirasi',
          'Floem: Translokasi Sukrosa Dua Arah',
        ],
        imageCaption: 'Aliran biru (xilem) naik membawa air dan aliran emas (floem) menyalurkan energi glukosa ke seluruh bagian',
      },
      {
        heading: '4. Reproduksi & Iritabilitas (Gerak Tumbuhan)',
        body:
          'Tumbuhan mempertahankan kelestariannya melalui reproduksi vegetatif (alami: rimpang, stolon, umbi; buatan: cangkok, stek, okulasi) dan generatif (penyerbukan benang sari ke putik diikuti pembuahan ganda pada Angiospermae membentuk zigot dan endosperma).\n\nTumbuhan juga peka terhadap rangsangan lingkungan (iritabilitas) dengan gerak:\n• Tropisme (arah gerak dipengaruhi arah rangsang): fototropisme (menuju cahaya), geotropisme (akar ke bawah), tigmotropisme (sulur melilit).\n• Nasti (arah gerak tidak tergantung arah rangsang): seismonasti (putri malu mengatup disentuh), niktinasti (daun lamtoro menutup malam hari).\n• Taksis (berpindah tempat seluruh sel): fototaksis alga hijau menuju cahaya.',
        highlights: [
          'Vegetatif (Klon Identik) vs Generatif (Biji/Bunga)',
          'Tropisme: Searah/Menjauhi Rangsang',
          'Nasti: Respons Tidak Bergantung Arah Rangsang',
        ],
        imageCaption: 'Kepekaan fototropisme dan seismonasti membuktikan tumbuhan terus beradaptasi dengan lingkungannya',
      },
    ],
    artCards: [
      {
        badge: 'Anatomi',
        title: 'Jaringan & Organ',
        detail: 'Peran meristem, epidermis, parenkim, penyokong serta perbedaan dikotil dan monokotil.',
      },
      {
        badge: 'Distribusi',
        title: 'Xilem & Floem',
        detail: 'Naiknya air melalui transpirasi di xilem dan translokasi sukrosa dua arah di floem.',
      },
      {
        badge: 'Adaptasi',
        title: 'Reproduksi & Gerak',
        detail: 'Pembuahan ganda, perbanyakan vegetatif, serta gerak tropisme, nasti, dan taksis.',
      },
    ],
    keyConcepts: [
      { term: 'Meristem', definition: 'Jaringan embrional tumbuhan yang sel-selnya aktif membelah untuk pertumbuhan.' },
      { term: 'Kambium', definition: 'Meristem lateral pada dikotil yang menghasilkan xilem sekunder dan floem sekunder.' },
      { term: 'Stomata', definition: 'Pori kecil di epidermis daun yang diapit sel penjaga untuk pertukaran gas dan transpirasi.' },
      { term: 'Transpirasi', definition: 'Penguapan air melalui stomata daun yang menciptakan daya tarik air dari akar.' },
      { term: 'Translokasi', definition: 'Pengangkutan senyawa organik hasil fotosintesis melalui floem ke seluruh organ.' },
      { term: 'Seismonasti', definition: 'Gerak bagian tumbuhan akibat rangsangan sentuhan/getaran, misalnya daun putri malu.' },
    ],
    workedExample:
      'Analisis Eksperimen — Batang Seledri dalam Air Berwarna:\nSaat tangkai seledri direndam dalam air pewarna biru selama beberapa jam, penampang melintang batangnya menunjukkan titik-titik biru yang tersusun rapi.\nPenjelasan: Titik biru tersebut adalah berkas pembuluh xilem tempat air dan zat warna terangkat akibat kapilaritas dan daya isap transpirasi daun seledri.',
    reflectionQuestions: [
      'Mengapa pohon mangga yang dicangkok harus dikelupas kulit batangnya (termasuk floem) tetapi tidak sampai memutus xilem?',
      'Bagaimana cara kaktus mengurangi laju transpirasi agar tahan hidup di lingkungan panas dan kering?',
      'Jelaskan mengapa gerak mengatupnya daun putri malu saat disentuh termasuk nasti, bukan tropisme!',
    ],
    practiceTask:
      'Amati dua tanaman berbeda di lingkungan sekitar sekolah/rumah (satu monokotil seperti jagung/rumput dan satu dikotil seperti mangga/cabai). Bandingkan bentuk tulang daun, sistem akar, dan kelopak bunganya, lalu lengkapi dengan 1 contoh gerak tumbuhan yang pernah kamu amati!',
  },

  // =========================================================================
  // BAB 4 — Transpor dan Pertukaran Zat pada Manusia
  // =========================================================================
  {
    id: 'ba-biologi-xi-ganjil-bab4',
    subjectName: 'Biologi',
    chapterNumber: 4,
    chapterLabel: 'Bab 4 · Biologi Kelas XI (Ganjil)',
    title: 'Transpor dan Pertukaran Zat pada Manusia',
    bookField: 'Bab 4',
    bookGrade: 'XI',
    bookTheme: 'Bab 4 · Pencernaan, Pernapasan, Sirkulasi & Ekskresi',
    bookSubtitle:
      'Buku Bacaan Siswa Kelas XI Semester Ganjil — Menjelaskan keterkaitan sistem pencernaan, pernapasan, sirkulasi darah, dan ekskresi dalam menjaga homeostasis tubuh manusia.',
    coverKey: 'biologi_xi_ganjil_bab4',
    fase: 'Fase F',
    semester: 'Ganjil',
    estimatedMinutes: 50,
    sourceLabel: 'Buku Bacaan Bergambar Biologi Kelas XI',
    learningObjectives: [
      'Mendeskripsikan organ, enzim pencernaan, serta penyerapan sari makanan di usus halus.',
      'Menjelaskan mekanisme pernapasan dada/perut serta pertukaran O₂ dan CO₂ di alveolus.',
      'Menguraikan komponen darah, ruang jantung, serta lintasan peredaran darah kecil dan besar.',
      'Menghubungkan peran ginjal (nefron), kulit, hati, dan paru-paru dalam sistem ekskresi.',
    ],
    summary:
      'Setiap suap makanan dan helaan napasmu masuk ke jaringan kerja sama organ yang menakjubkan. Di bab ini, kamu akan melihat bagaimana sistem pencernaan, pernapasan, sirkulasi darah, dan ekskresi saling terhubung menjaga tubuh tetap bertenaga dan bersih!',
    sections: [
      {
        heading: '1. Sistem Pencernaan: Mengolah & Menyerap Energi',
        body:
          'Pencernaan mengubah molekul makanan besar menjadi molekul kecil yang siap diserap darah:\n• Mulut: mekanis (gigi) & kimiawi oleh enzim amilase/ptialin (amilum → maltosa).\n• Lambung: asam HCl membunuh kuman & enzim pepsin (protein → pepton).\n• Usus Halus (duodenum, jejunum, ileum): dibantu getah pankreas (amilase, tripsin, lipase) dan empedu hati (emulsi lemak). Di dinding ileum terdapat jutaan vili dan mikrovili untuk menyerap glukosa, asam amino, dan asam lemak.\n• Usus Besar: menyerap air dan garam mineral serta memadatkan feses dengan bantuan bakteri baik.',
        highlights: [
          'Mulut (Amilase) → Lambung (HCl & Pepsin)',
          'Usus Halus: Enzim Pankreas & Penyerapan Vili',
          'Usus Besar: Reabsorpsi Air & Pembentukan Feses',
        ],
        imageCaption: 'Vili halus di usus memperluas bidang penyerapan sari makanan ke kapiler darah',
      },
      {
        heading: '2. Sistem Pernapasan: Pertukaran Gas O₂ & CO₂',
        body:
          'Saluran napas berjalan berurutan: rongga hidung (penyaringan & penghangatan) → faring → laring → trakea → bronkus → bronkiolus → alveolus.\n\n• Inspirasi (menarik napas): otot antartulang rusuk dan diafragma berkontraksi → rongga dada membesar → tekanan udara paru turun → udara masuk.\n• Ekspirasi (mengembuskan napas): otot relaksasi → rongga dada mengecil → udara kaya CO₂ keluar.\n• Pertukaran Gas: di alveolus yang berdinding tipis dan dikelilingi kapiler, O₂ berdifusi masuk mengikat hemoglobin (oksihemoglobin), sedangkan CO₂ berdifusi keluar untuk diembuskan.',
        highlights: [
          'Alur: Hidung → Trakea → Bronkus → Alveolus',
          'Inspirasi (Kontraksi) vs Ekspirasi (Relaksasi)',
          'Difusi O₂ & CO₂ di Dinding Tipis Alveolus',
        ],
        imageCaption: 'Jutaan kantung alveolus menjadi gerbang pertukaran oksigen dan karbon dioksida setiap detik',
      },
      {
        heading: '3. Sistem Sirkulasi: Jalan Tol Darah & Jantung',
        body:
          'Darah mengangkut nutrisi, O₂, hormon, dan zat sisa melalui pembuluh:\n• Komponen Darah: plasma (55%), eritrosit/sel darah merah (hemoglobin pengangkut O₂), leukosit (pertahanan), dan trombosit (pembekuan darah).\n• Jantung 4 Ruang: serambi kanan-kiri (atrium) menerima darah; bilik kanan-kiri (ventrikel) memompa darah. Ventrikel kiri berdinding paling tebal karena memompa ke seluruh tubuh.\n• Peredaran Ganda:\n  – Kecil (Pulmonalis): ventrikel kanan → paru-paru → atrium kiri.\n  – Besar (Sistemik): ventrikel kiri → seluruh tubuh (aorta) → atrium kanan.',
        highlights: [
          'Eritrosit (O₂), Leukosit (Imun), Trombosit (Beku)',
          'Arteri (Keluar Jantung) vs Vena (Kembali)',
          'Peredaran Kecil (Paru) & Besar (Seluruh Tubuh)',
        ],
        imageCaption: 'Jantung memompa darah kaya oksigen (merah) dan miskin oksigen (biru) tanpa henti seumur hidup',
      },
      {
        heading: '4. Sistem Ekskresi: Menyaring Limbah Metabolisme',
        body:
          'Reaksi sel menghasilkan zat sisa yang wajib dibuang agar tidak meracuni tubuh:\n• Ginjal (nefron) → urine: melewati 3 tahap yaitu Filtrasi (penyaringan darah di glomerulus menghasilkan urine primer), Reabsorpsi (penyerapan ulang glukosa & air di tubulus proksimal menghasilkan urine sekunder), dan Augmentasi (penambahan zat sisa di tubulus distal menghasilkan urine sesungguhnya).\n• Paru-paru → CO₂ dan uap air (H₂O).\n• Kulit → keringat (air, garam, sedikit urea).\n• Hati → cairan empedu (hasil perombakan eritrosit tua) & penetral racun/urea.',
        highlights: [
          'Nefron Ginjal: Filtrasi → Reabsorpsi → Augmentasi',
          'Kulit (Keringat) & Paru-paru (CO₂ + H₂O)',
          'Hati: Detoksifikasi Racun & Empedu',
        ],
        imageCaption: 'Keempat organ ekskresi bekerja sama menjaga keseimbangan air, garam, dan pH darah (homeostasis)',
      },
    ],
    artCards: [
      {
        badge: 'Energi',
        title: 'Pencernaan & Vili',
        detail: 'Penguraian makanan oleh enzim hingga penyerapan glukosa dan asam amino ke darah.',
      },
      {
        badge: 'Gas',
        title: 'Alveolus & Sirkulasi',
        detail: 'Oksigen berdifusi ke darah lalu dipompa jantung melewati jalur pulmonalis dan sistemik.',
      },
      {
        badge: 'Keseimbangan',
        title: '4 Organ Ekskresi',
        detail: 'Ginjal, hati, kulit, dan paru-paru membuang limbah sisa metabolisme secara terpadu.',
      },
    ],
    keyConcepts: [
      { term: 'Vili', definition: 'Tonjolan mirip jari pada dinding usus halus untuk memperluas area penyerapan nutrisi.' },
      { term: 'Alveolus', definition: 'Kantung udara mikroskopik di paru-paru tempat berlangsungnya difusi gas O₂ dan CO₂.' },
      { term: 'Hemoglobin', definition: 'Protein berzat besi dalam eritrosit yang berfungsi mengikat dan mengangkut oksigen.' },
      { term: 'Arteri & Vena', definition: 'Arteri mengalirkan darah keluar jantung; vena mengembalikan darah menuju jantung.' },
      { term: 'Filtrasi', definition: 'Penyaringan darah di glomerulus nefron menghasilkan urine primer tanpa sel darah dan protein besar.' },
      { term: 'Homeostasis', definition: 'Kemampuan tubuh menjaga kondisi internal tetap stabil meski lingkungan berubah.' },
    ],
    workedExample:
      'Sinergi Empat Sistem Saat Berlari:\n1) Pencernaan sebelumnya telah menyuplai glukosa ke aliran darah.\n2) Pernapasan meningkatkan frekuensi napas untuk memasok lebih banyak O₂ ke alveolus.\n3) Sirkulasi mempercepat denyut jantung agar O₂ dan glukosa cepat tiba di otot kaki.\n4) Ekskresi bekerja membuang kelebihan CO₂ lewat napas, serta panas & garam lewat keringat.',
    reflectionQuestions: [
      'Mengapa seseorang yang terkena gangguan ginjal sering ditemukan glukosa atau protein dalam urinenya?',
      'Mengapa dinding otot bilik kiri jantung jauh lebih tebal dibandingkan dinding bilik kanan?',
      'Bagaimana keterkaitan langsung antara kebiasaan merokok dengan penurunan efisiensi pertukaran gas di alveolus?',
    ],
    practiceTask:
      'Buat diagram alur satu halaman yang menunjukkan perjalanan 1 molekul glukosa dan 1 molekul oksigen sejak masuk tubuh (mulut/hidung) hingga tiba di sel otot lengan, lalu tunjukkan organ apa saja yang membuang zat sisa pembakarannya!',
  },
];
