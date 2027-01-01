import { buildCuratedBooks } from './curatedBookBuilder';

const S = 'Pendidikan Jasmani, Olahraga, dan Kesehatan';

export const PJOK_BOOKS = buildCuratedBooks([
  // --- KELAS X GANJIL (4 buku) ---
  {
    id: 'pjok_x_ganjil_bab1',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Permainan Bola Besar',
    theme: 'Invasi & Net',
    subtitle: 'Variasi dan kombinasi teknik dasar sepak bola, bola basket, dan bola voli untuk permainan beregu yang sportif.',
    minutes: 50,
    palette: 'emerald',
    motif: 'pjok_ball',
    eyebrow: 'PJOK · Kelas X Ganjil',
    chips: ['Sepak Bola', 'Bola Basket', 'Bola Voli'],
    objectives: [
      'Mempraktikkan teknik dasar mengumpan, mengontrol, menggiring, menembak, dan menyundul dalam sepak bola.',
      'Menerapkan operan dada, pantul, atas kepala, dribble, shooting, lay-up, dan pivot dalam bola basket.',
      'Melakukan servis, passing bawah dan atas, smash, serta blocking secara benar dalam bola voli.',
    ],
    summary:
      'Permainan bola besar mencakup permainan invasi (sepak bola dan bola basket) serta permainan net (bola voli). Setiap cabang menekankan koordinasi gerak dasar, komunikasi antarpemain, dan penerapan sportivitas dalam situasi beregu.',
    sections: [
      {
        heading: '1. Sepak Bola: Penguasaan dan Serangan',
        body: 'Permainan sepak bola membutuhkan penguasaan bola yang matang melalui lima teknik inti: mengumpan (passing) untuk membangun serangan, mengontrol atau menghentikan bola (controlling) dengan kaki bagian dalam/luar/telapak, menggiring bola (dribbling) guna melewati lawan, menembak ke gawang (shooting) dengan kekuatan dan akurasi, serta menyundul bola (heading) untuk duel udara.',
        highlights: [
          'Passing akurat memakai kaki bagian dalam dengan tumpuan kaki seimbang.',
          'Dribbling terkendali menjaga jarak bola dekat dengan kaki.',
          'Shooting dan heading menuntut koordinasi pandangan dan ayunan tubuh.',
        ],
        caption: 'Lima keterampilan pokok sepak bola: passing, controlling, dribbling, shooting, dan heading.',
      },
      {
        heading: '2. Bola Basket: Operan, Lay-Up, dan Pivot',
        body: 'Dalam bola basket, pemain mengombinasikan teknik melempar dan menangkap bola melalui chest pass (operan dada), bounce pass (operan pantul), dan overhead pass (operan di atas kepala). Penguasaan menggiring bola (dribbling), menembak ke ring (shooting dan lay-up), serta gerak tumpuan satu kaki (pivot) menjaga penguasaan bola tanpa melanggar aturan langkah.',
        highlights: [
          'Chest pass efektif untuk operan cepat jarak pendek dan menengah.',
          'Lay-up memadukan dua langkah ritmis sebelum melompat ke ring.',
          'Pivot melindungi bola dengan satu kaki poros tetap menempel di lantai.',
        ],
        caption: 'Tiga jenis operan utama serta gerak pivot sebagai fondasi serangan bola basket.',
      },
      {
        heading: '3. Bola Voli: Servis hingga Bendungan',
        body: 'Sebagai permainan net, bola voli mengutamakan ketepatan sentuhan dan kerja sama tiga pukulan. Permainan dimulai dengan servis (bawah atau atas), dilanjutkan passing bawah dan atas untuk mengumpan, diakhiri serangan keras (smash) menuju area kosong lawan, serta dicegah melalui bendungan (blocking) di depan net.',
        highlights: [
          'Servis bawah aman untuk pemula; servis atas menghasilkan laju menukik.',
          'Passing bawah membentuk bidang rata di kedua lengan bawah.',
          'Blocking melompat vertikal sejajar net untuk menutup arah smash.',
        ],
        caption: 'Rangkaian taktik dasar bola voli dari servis, passing, smash, hingga blocking.',
      },
    ],
    concepts: [
      ['Passing & Controlling', 'Teknik mengumpan dan menghentikan bola secara akurat dalam sepak bola maupun voli.'],
      ['Pivot', 'Gerak memutar badan bertumpu pada satu kaki sebagai poros sambil memegang bola basket.'],
      ['Blocking', 'Upaya membendung serangan smash lawan tepat di depan net pada bola voli.'],
    ],
    workedExample:
      'Latihan kombinasi basket: pemain A melakukan chest pass ke pemain B, B melakukan pivot menghindari bayangan lawan lalu bounce pass kembali ke A yang mengakhiri dengan lay-up dua langkah.',
    reflections: [
      'Teknik bola besar mana yang paling membutuhkan komunikasi tim menurut pengalaman bermainmu?',
      'Bagaimana cara menjaga sportivitas saat terjadi pelanggaran kecil dalam pertandingan kelas?',
    ],
    practiceTask:
      'Rancang satu drill kombinasi 5 menit bersama 4 teman untuk melatih passing, dribble, dan penyelesaian akhir pada salah satu cabang bola besar.',
  },
  {
    id: 'pjok_x_ganjil_bab2',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Permainan Bola Kecil',
    theme: 'Net & Lapangan',
    subtitle: 'Melatih ketepatan pukulan, koordinasi mata-tangan, serta kelincahan langkah pada bulu tangkis, tenis meja, dan sofbol.',
    minutes: 45,
    palette: 'teal',
    motif: 'pjok_ball',
    eyebrow: 'PJOK · Kelas X Ganjil',
    chips: ['Bulu Tangkis', 'Tenis Meja', 'Sofbol'],
    objectives: [
      'Membedakan pegangan forehand dan backhand serta menerapkan footwork pada bulu tangkis.',
      'Mengenal pegangan shakehand dan penhold serta pukulan push dan drive pada tenis meja.',
      'Mempraktikkan gerak melempar, menangkap, dan memukul bola (batting) dalam sofbol.',
    ],
    summary:
      'Permainan bola kecil menuntut koordinasi mata-tangan yang cepat, akurasi sudut pukulan, serta kelincahan gerak kaki. Materi mencakup bulu tangkis, tenis meja, dan sofbol.',
    sections: [
      {
        heading: '1. Bulu Tangkis: Pegangan dan Variasi Pukulan',
        body: 'Permainan bulu tangkis bertumpu pada cara memegang raket (forehand dan backhand), posisi siap, dan langkah kaki (footwork) menuju empat sudut lapangan. Variasi pukulannya meliputi servis, pukulan melambung (lob), pukulan menukik tajam (smash), serta pukulan tipis di depan net (netting).',
        highlights: [
          'Forehand dipakai untuk sisi dominan; backhand ditopang ibu jari pada bidang lebar.',
          'Footwork yang efisien selalu mengembalikan posisi ke tengah lapangan.',
          'Kombinasi lob dan netting memaksa lawan bergerak maju-mundur.',
        ],
        caption: 'Empat elemen utama bulu tangkis: grip, footwork, pukulan menyerang, dan netting.',
      },
      {
        heading: '2. Tenis Meja: Kecepatan Reaksi di Meja Kecil',
        body: 'Tenis meja berfokus pada teknik memegang bet yakni shakehand grip (seperti berjabat tangan) dan penhold grip (seperti memegang pena). Pukulan dasarnya meliputi servis, pukulan dorong datar (push) untuk mengontrol bola backspin, dan pukulan serang meluncur (drive) untuk mengambil inisiatif reli.',
        highlights: [
          'Shakehand grip memudahkan transisi forehand dan backhand seimbang.',
          'Push menjaga bola tetap rendah dekat net saat bertahan.',
          'Drive memadukan ayunan lengan dan pergelangan tangan ke depan atas.',
        ],
        caption: 'Pilihan pegangan bet dan dua pukulan fundamental tenis meja: push dan drive.',
      },
      {
        heading: '3. Sofbol: Lempar, Tangkap, dan Batting',
        body: 'Sebagai permainan lapangan, sofbol melatih tiga gerak dasar utama: melempar bola dengan tepat ke arah base atau rekan, menangkap bola menggunakan sarung tangan (glove) sambil meredam laju bola, dan memukul bola (batting) dengan ayunan bahu-pinggul yang mantap.',
        highlights: [
          'Melempar membutuhkan koordinasi langkah kaki berlawanan dengan lengan pelempar.',
          'Menangkap selalu dilakukan dengan dua tangan untuk mengunci bola di glove.',
          'Batting dimulai dari sikap siap seimbang dengan pandangan fokus pada bola.',
        ],
        caption: 'Tiga keterampilan inti permainan lapangan sofbol yang menuntut kerja sama pertahanan.',
      },
    ],
    concepts: [
      ['Footwork', 'Pola langkah kaki efisien untuk menjangkau kok di seluruh area lapangan bulu tangkis.'],
      ['Shakehand & Penhold', 'Dua teknik utama memegang bet tenis meja sesuai kenyamanan pemain.'],
      ['Batting', 'Keterampilan memukul bola dengan tongkat pemukul dalam permainan sofbol.'],
    ],
    workedExample:
      'Latihan berpasangan bulu tangkis: satu siswa melambungkan kok ke garis belakang (lob), pasangan merespons dengan pukulan pendek tipis di depan net (netting) secara bergantian selama 3 menit.',
    reflections: [
      'Mengapa kelincahan footwork sama pentingnya dengan kekuatan pukulan smash?',
      'Pegangan bet tenis meja mana yang terasa paling nyaman bagimu, dan apa alasannya?',
    ],
    practiceTask:
      'Lakukan latihan pantulan bola bulu tangkis atau tenis meja selama 30 pukulan beruntun tanpa jatuh dan catat peningkatan konsistensimu pada percobaan pertama hingga ketiga.',
  },
  {
    id: 'pjok_x_ganjil_bab3',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Atletik Dasar',
    theme: 'Jalan, Lari, Lompat & Lempar',
    subtitle: 'Menguasai teknik lari jarak pendek (sprint), empat tahap lompat jauh, dan mekanika tolak peluru.',
    minutes: 45,
    palette: 'orange',
    motif: 'pjok_track',
    eyebrow: 'PJOK · Kelas X Ganjil',
    chips: ['Sprint', 'Lompat Jauh', 'Tolak Peluru'],
    objectives: [
      'Mempraktikkan start jongkok (bersedia, siap, ya), teknik berlari cepat, dan memasuki garis finis pada sprint.',
      'Menjelaskan dan memperagakan empat tahapan lompat jauh: awalan, tolakan, melayang, dan mendarat.',
      'Melakukan cara memegang, meletakkan di leher, menolak peluru, dan gerak lanjutan secara aman.',
    ],
    summary:
      'Atletik adalah induk dari banyak cabang olahraga yang meliputi nomor jalan, lari, lompat, dan lempar. Pada bab ini siswa mempelajari sprint, lompat jauh, dan tolak peluru.',
    sections: [
      {
        heading: '1. Lari Jarak Pendek (Sprint)',
        body: 'Sprint dimulai dari start jongkok dengan tiga aba-aba berurutan: "bersedia" (lutut belakang menempel, tangan di belakang garis), "siap" (pinggul diangkat lebih tinggi dari bahu), dan "ya" (tolakan eksplosif). Selama berlari, langkah cepat diiringi badan condong ke depan dan ayunan lengan ritmis hingga melewati garis finis tanpa melambat.',
        highlights: [
          'Aba-aba "siap" mengarahkan pusat gravitasi condong ke depan.',
          'Fokus lari bertumpu pada ujung telapak kaki dan ayunan siku sekitar 90 derajat.',
          'Garis finis ditembus dengan membusungkan dada atau memiringkan bahu.',
        ],
        caption: 'Tahapan start jongkok dan percepatan maksimal menuju garis finis sprint.',
      },
      {
        heading: '2. Lompat Jauh: Empat Tahapan Berkesinambungan',
        body: 'Lompat jauh memadukan kecepatan horizontal dan daya ledak vertikal melalui empat tahap: awalan berlari cepat di lintasan, tolakan menggunakan satu kaki terkuat tepat di papan tumpu, sikap melayang di udara (gaya jongkok, menggantung, atau berjalan di udara), dan mendarat dengan kedua kaki mengeper di bak pasir.',
        highlights: [
          'Awalan stabil dan konsisten agar kaki tumpu tidak melewati batas papan.',
          'Tolakan mengubah laju lari menjadi lintasan parabola tinggi dan jauh.',
          'Mendarat condong ke depan mencegah tubuh jatuh ke belakang di bak pasir.',
        ],
        caption: 'Empat fase lompat jauh: awalan, tolakan papan tumpu, melayang, dan pendaratan.',
      },
      {
        heading: '3. Tolak Peluru: Mendorong Bukan Melempar',
        body: 'Peluru dipegang pada pangkal jari-jari lalu diletakkan di samping leher tepat di bawah rahang. Dengan sikap awalan menyamping (ortodoks) atau membelakangi sektor tolakan (O\'Brien), atlet melakukan tolakan eksplosif ke depan atas yang diselesaikan gerak lanjutan (follow through) guna menjaga keseimbangan di dalam lingkaran.',
        highlights: [
          'Peluru menempel erat di bawah rahang sampai dorongan dimulai.',
          'Gaya O\'Brien membelakangi arah tolakan untuk memperpanjang lintasan tenaga.',
          'Keluar dari lingkaran hanya melalui bagian belakang agar lemparan sah.',
        ],
        caption: 'Prinsip aman tolak peluru: posisi pangkal jari, sudut tolakan, dan follow through.',
      },
    ],
    concepts: [
      ['Start Jongkok', 'Teknik memulai lari jarak pendek dengan aba-aba bersedia, siap, dan ya.'],
      ['Papan Tumpu', 'Garis tolakan satu kaki terkuat pada nomor lompat jauh sebelum melayang.'],
      ['Follow Through', 'Gerak lanjutan setelah peluru lepas agar tubuh tetap seimbang di dalam sektor.'],
    ],
    workedExample:
      'Simulasi keselamatan tolak peluru: pastikan seluruh teman berdiri di belakang garis sektor tolakan, periksa peluru tidak basah, lalu praktikkan tolakan berpasangan tanpa aba-aba tergesa.',
    reflections: [
      'Gaya melayang lompat jauh mana yang menurutmu paling mudah dikuasai untuk pendaratan aman?',
      'Mengapa pada tolak peluru gerakan disebut "menolak" dan bukan "melempar"?',
    ],
    practiceTask:
      'Catat waktu tempuh dua kali uji sprint 30–60 meter menggunakan start jongkok lalu bandingkan perubahan kecepatanmu saat memperbaiki posisi pinggul pada aba-aba "siap".',
  },
  {
    id: 'pjok_x_ganjil_bab4',
    subjectName: S,
    grade: 'X',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Kebugaran Jasmani Dasar',
    theme: 'Daya Tahan, Kekuatan & Kelenturan',
    subtitle: 'Mengukur dan melatih daya tahan jantung-paru, kekuatan otot, kecepatan, kelincahan, serta kelenturan tubuh.',
    minutes: 45,
    palette: 'blue',
    motif: 'pjok_health',
    eyebrow: 'PJOK · Kelas X Ganjil',
    chips: ['Kardiorespiratori', 'Kekuatan', 'Kelenturan'],
    objectives: [
      'Menjelaskan pengertian kebugaran jasmani dan manfaatnya bagi aktivitas belajar harian.',
      'Mempraktikkan latihan daya tahan jantung-paru, kekuatan otot, kecepatan, kelincahan, dan kelenturan.',
      'Memilih gerakan peregangan dinamis dan statis untuk mencegah risiko cedera otot.',
    ],
    summary:
      'Kebugaran jasmani adalah kemampuan tubuh menjalankan aktivitas sehari-hari secara efisien tanpa kelelahan berlebihan. Semester ini membahas empat komponen kunci beserta cara melatihnya.',
    sections: [
      {
        heading: '1. Daya Tahan Jantung dan Paru-Paru',
        body: 'Daya tahan kardiorespiratori (cardiorespiratory endurance) menunjukkan kemampuan jantung, paru-paru, dan pembuluh darah menyuplai oksigen ke otot selama beraktivitas lama. Latihannya meliputi lari jarak jauh, joging teratur, bersepeda, atau berenang dengan tempo stabil.',
        highlights: [
          'Denyut nadi istirahat cenderung lebih efisien pada individu bugar.',
          'Aktivitas aerobik dilakukan minimal 20–30 menit secara bertahap.',
          'Berbicara singkat masih mungkin dilakukan saat intensitas joging sedang.',
        ],
        caption: 'Latihan aerobik terukur memperkuat kapasitas pompa jantung dan paru-paru.',
      },
      {
        heading: '2. Kekuatan Otot, Kecepatan, dan Kelincahan',
        body: 'Kekuatan otot (muscular strength) dilatih melalui push-up untuk lengan dan dada, sit-up untuk otot perut, pull-up untuk lengan dan bahu, serta squat untuk otot tungkai. Sementara kecepatan (speed) dan kelincahan (agility) diukur dan ditingkatkan melalui sprint 60 meter serta lari bolak-balik (shuttle run).',
        highlights: [
          'Bentuk gerakan (postur) lebih utama daripada jumlah pengulangan yang asal cepat.',
          'Shuttle run melatih deselerasi, putar badan, dan akselerasi berulang.',
          'Istirahat antarset memberi waktu otot memulihkan energi.',
        ],
        caption: 'Ragam latihan kekuatan otot tubuh bagian atas, inti, dan tungkai beserta uji kelincahan.',
      },
      {
        heading: '3. Kelenturan dan Pencegahan Cedera',
        body: 'Kelenturan (flexibility) menjaga rentang gerak sendi agar tubuh luwes dan terhindar dari kram maupun robekan otot. Peregangan dinamis cocok saat pemanasan sebelum olahraga, sedangkan peregangan statis seperti mencium lutut atau sikap kayang tepat dilakukan saat pendinginan.',
        highlights: [
          'Tahan peregangan statis 15–30 detik tanpa memantul-mantulkan badan.',
          'Napas tetap teratur dan hindari memaksa sendi sampai terasa nyeri tajam.',
          'Pemanasan dinamis menaikkan suhu otot secara bertahap.',
        ],
        caption: 'Perbedaan peran peregangan dinamis pada pemanasan dan peregangan statis saat pendinginan.',
      },
    ],
    concepts: [
      ['Cardiorespiratory Endurance', 'Kemampuan jantung dan paru menyuplai oksigen saat aktivitas fisik berlangsung lama.'],
      ['Shuttle Run', 'Lari bolak-balik antar dua titik untuk melatih dan mengukur kelincahan (agility).'],
      ['Flexibility', 'Luas ruang gerak sendi dan elastisitas otot untuk mendukung efisiensi gerak serta mencegah cedera.'],
    ],
    workedExample:
      'Sirkuit kebugaran 12 menit: 30 detik push-up, 30 detik sit-up, 30 detik squat, dan 30 detik lari di tempat dengan jeda istirahat 30 detik; ulangi tiga putaran penuh lalu tutup dengan peregangan statis.',
    reflections: [
      'Komponen kebugaran jasmani mana yang paling perlu kamu tingkatkan semester ini?',
      'Bagaimana kebiasaan kurang bergerak memengaruhi konsentrasi belajar di kelas?',
    ],
    practiceTask:
      'Buat jurnal kebugaran mingguan berisi target push-up, sit-up, joging, serta peregangan statis yang dilakukan tiga kali dalam seminggu.',
  },

  // --- KELAS X GENAP (5 buku) ---
  {
    id: 'pjok_x_genap_bab5',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 5,
    field: 'Bab 5',
    title: 'Permainan Net: Bulutangkis',
    theme: 'Unit 5 · Grip & Akurasi Kok',
    subtitle: 'Pendalaman pegangan forehand/backhand serta variasi pukulan menyerang dan bertahan di lapangan bulu tangkis.',
    minutes: 45,
    palette: 'teal',
    motif: 'pjok_ball',
    eyebrow: 'PJOK · Kelas X Genap',
    chips: ['Grip', 'Lob & Smash', 'Dropshot & Netting'],
    objectives: [
      'Membedakan teknik pegangan forehand dan backhand secara tepat dan bertenaga.',
      'Melakukan pukulan lob, smash, dropshot, dan netting dengan kontrol arah.',
      'Mengatur kecepatan reaksi dan kelincahan footwork dalam situasi reli.',
    ],
    summary:
      'Pada Unit 5, siswa mendalami permainan net bulu tangkis yang mengandalkan kecepatan reaksi, ketepatan langkah kaki (footwork), serta akurasi penempatan kok (shuttlecock) ke ruang kosong lawan.',
    sections: [
      {
        heading: '1. Teknik Pegangan Raket (Grip)',
        body: 'Kualitas pukulan berawal dari pegangan raket yang rileks namun sigap. Pegangan forehand dilakukan layaknya berjabat tangan agar pergelangan bebas berputar, sedangkan pegangan backhand menempelkan ibu jari pada permukaan lebar tangkai raket untuk menghasilkan dorongan bertenaga.',
        highlights: [
          'Jangan menggenggam raket terlalu kencang sebelum saat benturan kok.',
          'Gunakan jari sebagai tuas perpindahan cepat antara forehand dan backhand.',
          'Posisi siap raket selalu berada di depan dada agar respons net lebih sigap.',
        ],
        caption: 'Perbandingan pegangan forehand berjabat tangan dan backhand ibu jari.',
      },
      {
        heading: '2. Pukulan Menyerang: Smash dan Dropshot',
        body: 'Variasi serangan mencegah lawan membaca arah permainan. Smash adalah pukulan menukik tajam dan keras untuk mematikan reli secara langsung, sementara dropshot menjatuhkan kok sedekat mungkin dengan net menggunakan gerak awal yang serupa dengan lob atau smash.',
        highlights: [
          'Kontak smash dilakukan di titik tertinggi di depan bahu pemain.',
          'Dropshot menipu lawan yang bersiap menahan smash di area belakang.',
          'Setelah menyerang, segera kembali ke posisi tengah lapangan.',
        ],
        caption: 'Kombinasi laju tajam smash dan tipuan halus dropshot di dekat net.',
      },
      {
        heading: '3. Pukulan Bertahan: Lob dan Netting',
        body: 'Ketika tertekan, pukulan lob melambungkan kok tinggi hingga ke garis belakang lawan agar memberi waktu mengatur napas dan posisi. Di area depan, netting memainkan kok setipis mungkin melewati net untuk memaksa lawan mengangkat bola kembali.',
        highlights: [
          'Lob bertahan mengarah tinggi dan dalam ke sudut belakang lawan.',
          'Netting membutuhkan lutut ditekuk rendah dan sentuhan pergelangan lembut.',
          'Kombinasikan lob panjang dan netting pendek untuk menguras stamina lawan.',
        ],
        caption: 'Strategi pemulihan posisi melalui lob jauh dan kontrol halus netting.',
      },
    ],
    concepts: [
      ['Shuttlecock', 'Bola bulu tangkis ringan yang sangat dipengaruhi sudut pukul dan hambatan udara.'],
      ['Dropshot', 'Pukulan tipuan dari belakang yang menjatuhkan kok sedekat mungkin dengan net lawan.'],
      ['Lob', 'Pukulan melambung tinggi ke garis belakang lawan untuk menyerang maupun bertahan.'],
    ],
    workedExample:
      'Pola reli 4 sudut: lob ke sudut belakang kiri, lawan mengembalikan pendek, balas dengan dropshot menyilang, lalu tutup reli saat kok terangkat di depan net.',
    reflections: [
      'Kesalahan pegangan raket apa yang paling sering mengurangi akurasi pukulan backhand?',
      'Kapan waktu terbaik memilih dropshot dibanding smash penuh?',
    ],
    practiceTask:
      'Latih target penempatan 10 pukulan lob dan 10 pukulan dropshot ke area kertas/pembatas di lapangan lawan bersama pasangan.',
  },
  {
    id: 'pjok_x_genap_bab6',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 6,
    field: 'Bab 6',
    title: 'Atletik Lanjutan (Unit 6)',
    theme: 'Lari Menengah, Lompat & Tolak',
    subtitle: 'Mengatur ritme napas pada lari jarak menengah serta menyempurnakan fase lompat jauh dan dorongan tolak peluru.',
    minutes: 45,
    palette: 'orange',
    motif: 'pjok_track',
    eyebrow: 'PJOK · Kelas X Genap',
    chips: ['Standing Start', 'Pacing', 'Tolak Peluru'],
    objectives: [
      'Menerapkan start berdiri (standing start) dan pengaturan ritme napas (pacing) pada lari jarak menengah.',
      'Menyempurnakan empat fase berkesinambungan pada lompat jauh.',
      'Melakukan dorongan pinggul, bahu, dan lengan pada tolak peluru tanpa melanggar batas lingkaran.',
    ],
    summary:
      'Unit 6 memperdalam nomor atletik melalui lari jarak menengah dengan fokus stamina, lompat jauh empat fase, serta mekanika dorongan penuh tubuh pada tolak peluru.',
    sections: [
      {
        heading: '1. Lari Jarak Menengah dan Pacing',
        body: 'Berbeda dengan sprint, lari jarak menengah menggunakan start berdiri (standing start). Kunci utamanya adalah pengaturan ritme napas dan kecepatan langkah (pacing) agar energi serta stamina bertahan stabil dari lap pertama hingga sprint akhir melewati garis finis.',
        highlights: [
          'Hindari berlari terlalu cepat di 200 meter pertama agar tidak kehabisan oksigen.',
          'Atur pola napas ritmis misalnya dua langkah tarik napas, dua langkah hembus.',
          'Jaga bahu tetap rileks sepanjang lintasan untuk menghemat tenaga.',
        ],
        caption: 'Pengaturan pacing dan teknik standing start untuk menjaga daya tahan lari menengah.',
      },
      {
        heading: '2. Penyempurnaan Empat Fase Lompat Jauh',
        body: 'Siswa menyatukan empat fase lompat jauh: awalan dengan laju cepat terkontrol, tolakan satu kaki terkuat tepat di papan tolak, sikap melayang di udara (jongkok, menggantung, atau berjalan di udara), dan mendarat bersamaan dengan lutut mengeper.',
        highlights: [
          'Ukur langkah awalan agar titik tumpu konsisten tanpa melirik papan.',
          'Angkat lutut kaki bebas tinggi saat lepas landas untuk daya angkat maksimal.',
          'Dorong kedua tumit ke depan saat menyentuh pasir.',
        ],
        caption: 'Keterpaduan kecepatan awalan dan sudut lepas landas menentukan jauhnya lompatan.',
      },
      {
        heading: '3. Mekanika Dorongan Tolak Peluru',
        body: 'Tolak peluru dilakukan dengan cara menolak (bukan melempar) peluru dari pangkal leher memanfaatkan rangkaian dorongan pinggul, bahu, dan lengan secara berurutan, ditutup gerak ikutan (follow through) supaya tubuh tetap berada di dalam lingkaran tolak.',
        highlights: [
          'Putaran pinggul mendahului dorongan bahu dan ekstensi lengan.',
          'Sudut lepasan optimal berkisar antara 35–42 derajat ke depan atas.',
          'Pastikan kaki tidak menginjak atau melewati balok penahan depan.',
        ],
        caption: 'Urutan transfer tenaga pada tolak peluru: tungkai → pinggul → bahu → lengan.',
      },
    ],
    concepts: [
      ['Standing Start', 'Posisi awal berdiri untuk nomor lari jarak menengah dan jauh.'],
      ['Pacing', 'Strategi menjaga konsistensi kecepatan dan ritme napas sepanjang perlombaan.'],
      ['Sektor Tolakan', 'Daerah berbentuk juring di depan lingkaran tolak tempat peluru sah mendarat.'],
    ],
    workedExample:
      'Latihan pacing 800 meter: bagi lintasan menjadi dua putaran rata, jaga kecepatan putaran pertama nyaman stabil, lalu naikkan ayunan lengan pada 200 meter terakhir.',
    reflections: [
      'Mengapa pelari pemula sering kehabisan napas pada paruh akhir lari jarak menengah?',
      'Bagaimana cara melatih keakuratan langkah awalan sebelum menolak di papan tumpu?',
    ],
    practiceTask:
      'Lakukan uji lari menengah 800 meter atau 1.200 meter sambil mencatat selisih waktu antara paruh pertama dan paruh kedua sebagai evaluasi pacing.',
  },
  {
    id: 'pjok_x_genap_bab7',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 7,
    field: 'Bab 7',
    title: 'Aktivitas Senam Lantai',
    theme: 'Unit 7 · Kelenturan & Keberanian',
    subtitle: 'Teknik aman guling lenting (neckspring), lompat kangkang, serta lompat jongkok menggunakan matras dan peti lompat.',
    minutes: 45,
    palette: 'purple',
    motif: 'pjok_track',
    eyebrow: 'PJOK · Kelas X Genap',
    chips: ['Neckspring', 'Lompat Kangkang', 'Lompat Jongkok'],
    objectives: [
      'Memahami tahapan aman melakukan guling lenting (neckspring) di atas matras.',
      'Membedakan teknik melewati peti lompat pada lompat kangkang dan lompat jongkok.',
      'Menerapkan prinsip keselamatan, pemanasan, dan bantuan teman (spotting).',
    ],
    summary:
      'Unit 7 membahas senam lantai sebagai sarana melatih kekuatan otot inti, keseimbangan, kelenturan, dan keberanian tubuh dengan pengawasan keamanan di atas matras.',
    sections: [
      {
        heading: '1. Guling Lenting (Neckspring)',
        body: 'Guling lenting (neckspring) merupakan gerakan melentingkan tubuh ke depan atas. Gerakan diawali dari sikap setengah guling ke depan, lalu kedua kaki dilecutkan kuat ke depan atas bersamaan dengan tolakan kedua tangan hingga mendarat berdiri seimbang.',
        highlights: [
          'Tumpuan awal berada pada tengkuk, bukan ubun-ubun kepala.',
          'Lecutan tungkai dan tolakan telapak tangan harus berlangsung serempak.',
          'Pinggul melenting membentuk busur sesaat sebelum kaki menyentuh matras.',
        ],
        caption: 'Rangkaian gerak neckspring: guling depan → lecutan kaki → tolakan tangan → mendarat berdiri.',
      },
      {
        heading: '2. Lompat Kangkang di Atas Peti Lompat',
        body: 'Pada lompat kangkang, pelompat memulai dengan awalan lari cepat, tolakan dua kaki di papan tolak, tumpuan kedua tangan di atas peti lompat sambil membuka kedua kaki lebar ke samping, dan diakhiri pendaratan stabil lutut mengeper.',
        highlights: [
          'Dorongan tangan kuat membantu tubuh terangkat lepas dari peti.',
          'Pandangan lurus ke depan menjaga keseimbangan saat membuka tungkai.',
          'Gunakan matras tebal sebagai alas pendaratan.',
        ],
        caption: 'Posisi tungkai membuka lebar ke samping saat melayang di atas peti lompat.',
      },
      {
        heading: '3. Lompat Jongkok dan Prinsip Keselamatan',
        body: 'Lompat jongkok memiliki awalan dan tolakan serupa, namun saat melewati peti lompat kedua lutut ditarik rapat ke dada (jongkok) di antara kedua lengan sebelum diluruskan untuk mendarat stabil. Selalu lakukan pemanasan leher, bahu, dan pergelangan tangan serta hadirkan pendamping (spotter).',
        highlights: [
          'Bahu didorong kuat ke atas agar ujung kaki tidak tersangkut peti.',
          'Dua orang spotter berdiri di samping sisi pendaratan untuk menjaga tubuh.',
          'Mulai latihan dari peti bertingkat rendah sebelum dinaikkan.',
        ],
        caption: 'Tahap menarik lutut ke dada pada lompat jongkok serta peran krusial spotting.',
      },
    ],
    concepts: [
      ['Neckspring', 'Gerak guling depan yang disambung lecutan pinggul dan tolakan tangan hingga berdiri.'],
      ['Peti Lompat', 'Alat bantu senam lantai untuk melatih tolakan dan posisi melayang.'],
      ['Spotting', 'Pendampingan oleh guru atau teman di sisi matras guna mencegah jatuh berbahaya.'],
    ],
    workedExample:
      'Latihan bertahap lompat kangkang: awali dengan tolakan dua kaki di lantai, lanjutkan tumpuan tangan di punggung teman yang membungkuk rendah (dengan pengawasan guru), barulah beralih ke peti lompat.',
    reflections: [
      'Bagian otot mana yang wajib dipanaskan paling serius sebelum berlatih guling lenting?',
      'Bagaimana rasa percaya diri memengaruhi keberhasilan melewati peti lompat?',
    ],
    practiceTask:
      'Susun daftar cek keselamatan 5 poin sebelum kelompokmu melaksanakan praktik senam lantai di atas matras.',
  },
  {
    id: 'pjok_x_genap_bab8',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 8,
    field: 'Bab 8',
    title: 'Aktivitas Gerak Berirama',
    theme: 'Unit 8 · Langkah & Ketukan',
    subtitle: 'Menyelaraskan langkah kaki dasar dan ayunan lengan mengikuti irama musik atau ketukan secara luwes dan kompak.',
    minutes: 45,
    palette: 'rose',
    motif: 'pjok_health',
    eyebrow: 'PJOK · Kelas X Genap',
    chips: ['Looppas', 'Ayunan Lengan', 'Koordinasi'],
    objectives: [
      'Mempraktikkan langkah biasa (looppas), langkah rapat (bijtrekpas), langkah keseimbangan (balanspas), dan langkah silang (kruispas).',
      'Mengombinasikan ayunan satu dan dua lengan ke berbagai arah sesuai ketukan.',
      'Melatih keluwesan, koordinasi tubuh, dan daya tahan jantung-paru melalui senam irama.',
    ],
    summary:
      'Aktivitas gerak berirama memadukan langkah kaki, ayunan lengan, dan keluwesan tubuh mengikuti musik atau ketukan teratur untuk menjaga koordinasi serta kesehatan jantung-paru.',
    sections: [
      {
        heading: '1. Empat Langkah Dasar Kaki',
        body: 'Pondasi gerak berirama terletak pada penguasaan langkah kaki: langkah biasa (looppas) yang mengalir alami, langkah rapat (bijtrekpas) yang menutup kaki setiap ketukan, langkah keseimbangan (balanspas) dengan gerak menahan tubuh, dan langkah silang (kruispas) yang menyilangkan tungkai secara ritmis.',
        highlights: [
          'Jaga lutut selalu memegas lembut agar tidak kaku.',
          'Pertahankan postur tegak, bahu rileks, dan pandangan lurus ke depan.',
          'Mulai latihan dengan hitungan 1–8 sebelum masuk ke musik cepat.',
        ],
        caption: 'Empat ragam langkah kaki klasik pada aktivitas gerak berirama.',
      },
      {
        heading: '2. Ayunan Lengan dan Kombinasi',
        body: 'Keindahan gerak berirama disempurnakan ayunan satu atau dua lengan ke depan, belakang, samping, maupun memutar di samping badan. Semua ayunan harus selaras dengan pergantian tumpuan kaki dan tempo ketukan.',
        highlights: [
          'Ayunan dimulai dari bahu dengan gerakan halus dan tidak terpatah.',
          'Koordinasi lengan berlawanan atau searah melatih fokus otak kanan dan kiri.',
          'Variasi arah lengan menjaga keseragaman formasi kelompok.',
        ],
        caption: 'Penyelarasan arah ayunan lengan terhadap tempo dan perpindahan berat badan.',
      },
      {
        heading: '3. Menyusun Rangkaian Sederhana',
        body: 'Dengan memadukan 4×8 ketukan langkah dasar dan ayunan lengan, kelompok siswa dapat menciptakan rangkaian gerak berirama yang menyenangkan, energik, dan meningkatkan denyut nadi aerobik secara bertahap.',
        highlights: [
          'Gunakan tempo musik sedang (110–130 BPM) untuk latihan inti.',
          'Tutup sesi dengan gerak pelan agar napas kembali teratur.',
          'Kekompakan kelompok dinilai dari kesamaan hitungan dan ekspresi.',
        ],
        caption: 'Pola penyusunan gerak berirama 4×8 ketukan untuk latihan kelompok.',
      },
    ],
    concepts: [
      ['Looppas', 'Langkah biasa yang dilakukan berkesinambungan tanpa hentakan keras.'],
      ['Bijtrekpas', 'Langkah rapat dengan menarik kaki belakang mendekat di samping kaki depan.'],
      ['Balanspas & Kruispas', 'Langkah keseimbangan dan langkah silang untuk memperkaya variasi ritmik.'],
    ],
    workedExample:
      'Kombinasi 2×8 ketukan: 4 hitungan looppas sambil mengayun kedua lengan bergantian depan-belakang, disambung 4 hitungan bijtrekpas dengan tepukan lengan di atas kepala.',
    reflections: [
      'Bagaimana musik atau hitungan membantu menjaga kestabilan tempo selama berolahraga?',
      'Langkah dasar mana yang menurutmu paling sulit diselaraskan dengan ayunan lengan?',
    ],
    practiceTask:
      'Rancang koreografi mini berdurasi 1 menit berisi minimal tiga langkah dasar kaki dan dua variasi ayunan lengan bersama kelompok.',
  },
  {
    id: 'pjok_x_genap_bab9',
    subjectName: S,
    grade: 'X',
    semester: 'Genap',
    chapterNumber: 9,
    field: 'Bab 9',
    title: 'Kebugaran & Budaya Hidup Sehat',
    theme: 'Uji Fisik, Akuatik & Pencegahan NAPZA',
    subtitle: 'Menilai komponen kebugaran, dasar renang tiga gaya, serta membentengi diri dari HIV/AIDS dan penyalahgunaan NAPZA.',
    minutes: 50,
    palette: 'indigo',
    motif: 'pjok_health',
    eyebrow: 'PJOK · Kelas X Genap',
    chips: ['Kebugaran', 'Akuatik', 'Anti-NAPZA & HIV'],
    objectives: [
      'Mengukur komponen kebugaran melalui push-up, sit-up, sprint 50 meter, shuttle run, dan lari jarak jauh.',
      'Menjelaskan koordinasi kaki, lengan, dan pernapasan pada renang gaya bebas, dada, dan punggung.',
      'Memahami pola pergaulan sehat, pencegahan HIV/AIDS, serta dampak buruk NAPZA.',
    ],
    summary:
      'Bab penutup kelas X mengaitkan kebugaran jasmani terukur, keterampilan dasar aktivitas air (renang), dan kesadaran menjaga kesehatan remaja dari bahaya pergaulan berisiko, HIV/AIDS, serta NAPZA.',
    sections: [
      {
        heading: '1. Uji Komponen Kebugaran Jasmani',
        body: 'Pengukuran kebugaran membantu memantau perkembangan fisik secara objektif. Pengujian mencakup kekuatan (push-up dan sit-up), kecepatan (sprint 50 meter), kelincahan (shuttle run), kelenturan sendi, serta daya tahan jantung-paru (lari jarak jauh).',
        highlights: [
          'Lakukan pemanasan minimal 10 menit sebelum memulai seluruh item tes.',
          'Catat hasil awal dan akhir semester untuk menilai kemajuan pribadi.',
          'Tidur cukup dan hidrasi memadai menentukan keakuratan hasil tes.',
        ],
        caption: 'Lima instrumen dasar uji kebugaran pelajar SMA.',
      },
      {
        heading: '2. Aktivitas Akuatik (Renang Dasar)',
        body: 'Aktivitas air melatih seluruh kelompok otot dengan tekanan minimal pada sendi. Materi berfokus pada koordinasi gerak kaki, ayunan lengan, dan ritme pengambilan napas pada renang gaya bebas, gaya dada, atau gaya punggung.',
        highlights: [
          'Posisi tubuh mendatar sejajar air mengurangi hambatan (drag).',
          'Hembuskan napas perlahan di dalam air dan tarik cepat saat kepala muncul.',
          'Patuhi aturan keselamatan kolam dan jangan berenang sendirian.',
        ],
        caption: 'Keterpaduan luncuran kaki, tarikan lengan, dan teknik napas pada tiga gaya renang.',
      },
      {
        heading: '3. Kesehatan Remaja, HIV/AIDS, dan NAPZA',
        body: 'Budaya hidup sehat juga menuntut keputusan moral yang tegas. Siswa dibekali pemahaman pola pergaulan sehat, pencegahan penularan HIV/AIDS, serta dampak buruk penyalahgunaan narkotika, psikotropika, dan zat adiktif (NAPZA) terhadap fisik, mental, dan masa depan.',
        highlights: [
          'NAPZA merusak sistem saraf, melemahkan konsentrasi, dan menimbulkan kecanduan.',
          'Pilih lingkungan pertemanan positif yang mendukung prestasi dan hobi sehat.',
          'Berani berkata tidak secara asertif terhadap ajakan perilaku berisiko.',
        ],
        caption: 'Perlindungan diri remaja melalui pergaulan sehat, literasi HIV/AIDS, dan bebas NAPZA.',
      },
    ],
    concepts: [
      ['NAPZA', 'Singkatan Narkotika, Psikotropika, dan Zat Adiktif lainnya yang berbahaya bila disalahgunakan.'],
      ['HIV/AIDS', 'Infeksi virus yang menyerang sistem kekebalan tubuh dan kumpulan gejala akibat lemahnya imun.'],
      ['Aktivitas Akuatik', 'Olahraga di media air seperti renang gaya bebas, dada, dan punggung.'],
    ],
    workedExample:
      'Skenario penolakan asertif: bila seorang teman mengajak mencoba zat yang tidak jelas, jawab tegas namun sopan, "Terima kasih, saya tidak ikut, saya sedang fokus latihan fisik dan menjaga kesehatan."',
    reflections: [
      'Bagaimana keterkaitan antara kebugaran fisik dan ketahanan mental saat menghadapi tekanan pergaulan?',
      'Langkah kecil apa yang dapat kamu terapkan setiap hari untuk menjauhi gaya hidup berisiko?',
    ],
    practiceTask:
      'Susun poster kampanye sekolah bertema "Pelajar Sehat, Bugar, dan Bebas NAPZA" yang memuat 3 fakta bahaya NAPZA dan 3 kebiasaan hidup sehat.',
  },

  // --- KELAS XI GANJIL (5 buku) ---
  {
    id: 'pjok_xi_ganjil_bab1',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Permainan Invasi Lanjutan',
    theme: 'Bola Basket & Sepak Bola',
    subtitle: 'Penerapan taktik menyerang dan bertahan melalui passing, shooting, rebound, pivot, serta kombinasi sepak bola.',
    minutes: 50,
    palette: 'emerald',
    motif: 'pjok_ball',
    eyebrow: 'PJOK · Kelas XI Ganjil',
    chips: ['Rebound & Pivot', 'Invasi', 'Kerja Tim'],
    objectives: [
      'Menganalisis dan mempraktikkan passing, catching, dribbling, shooting, rebound, dan pivot dalam basket.',
      'Menerapkan variasi menendang, menghentikan, menggiring, dan menyundul bola dalam sepak bola.',
      'Mengembangkan taktik penyerangan dan pertahanan area tim dalam permainan modifikasi.',
    ],
    summary:
      'Permainan invasi menuntut tim menembus pertahanan lawan untuk mencetak poin sekaligus mengamankan area sendiri. Pada kelas XI fokus bergeser pada analisis gerak dan kerja sama taktis.',
    sections: [
      {
        heading: '1. Bola Basket: Rebound dan Transisi',
        body: 'Selain melempar (passing), menangkap (catching), menggiring (dribbling), menembak (shooting), dan pivot, pemain kelas XI menguasai rebound untuk merebut bola pantul dari papan ring. Keberhasilan rebound membuka peluang serangan balik cepat maupun mencegah lawan mendapat kesempatan kedua.',
        highlights: [
          'Lakukan box-out dengan menempatkan tubuh di antara lawan dan ring sebelum melompat.',
          'Tangkap bola rebound di titik tertinggi dengan dua tangan kuat.',
          'Segera alirkan bola ke rekan yang membuka ruang di sisi lapangan.',
        ],
        caption: 'Peran rebound dan pivot sebagai penentu penguasaan bola pada bola basket.',
      },
      {
        heading: '2. Sepak Bola: Variasi Penguasaan Ruang',
        body: 'Dalam sepak bola, siswa menganalisis dan mempraktikkan variasi menendang, menghentikan (controlling), menggiring, serta menyundul bola dalam situasi permainan yang dimodifikasi. Kemampuan membaca posisi lawan menentukan kapan menahan bola atau melakukan umpan terobosan.',
        highlights: [
          'Kontrol bola selalu mengarah ke ruang kosong, bukan menjauh ke kaki lawan.',
          'Kombinasi umpan satu-dua (give and go) memecah pertahanan rapat.',
          'Pertahankan jarak segitiga antar pemain agar selalu ada opsi operan.',
        ],
        caption: 'Penerapan variasi kontrol dan umpan dalam dinamika ruang sepak bola.',
      },
      {
        heading: '3. Etika Bermain dan Keputusan Taktis',
        body: 'Permainan invasi yang dimodifikasi membantu seluruh anggota tim aktif berkontribusi. Pengambilan keputusan cepat saat menekan lawan harus tetap menjunjung keselamatan fisik dan menghargai keputusan wasit.',
        highlights: [
          'Gunakan komunikasi singkat seperti "kanan", "kosong", atau "jaga".',
          'Rotasi posisi dalam permainan melatih pemahaman peran menyerang dan bertahan.',
          'Evaluasi bersama seusai gim lebih efektif daripada saling menyalahkan.',
        ],
        caption: 'Sinergi komunikasi, posisi bertahan, dan sportivitas dalam gim invasi.',
      },
    ],
    concepts: [
      ['Rebound', 'Gerakan melompat menangkap bola pantul dari ring atau papan setelah tembakan meleset.'],
      ['Permainan Invasi', 'Cabang beregu yang bertujuan memasuki area lawan untuk mencetak angka sambil melindungi daerah sendiri.'],
      ['Box-Out', 'Menutup pergerakan lawan dengan posisi tubuh rendah agar unggul meraih bola pantul.'],
    ],
    workedExample:
      'Gim modifikasi basket 3 lawan 3 setengah lapangan: tim wajib menyelesaikan minimal tiga operan dan satu kali pivot sebelum melakukan shooting.',
    reflections: [
      'Bagaimana peran pemain yang tidak memegang bola dalam membuka peluang mencetak angka?',
      'Evaluasi apa yang perlu diperbaiki jika timmu sering kalah dalam perebutan rebound?',
    ],
    practiceTask:
      'Amati 5 menit pertandingan basket atau sepak bola, lalu catat berapa kali tim melakukan transisi bertahan setelah kehilangan bola.',
  },
  {
    id: 'pjok_xi_ganjil_bab2',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Permainan Net: Bola Voli',
    theme: 'Ketepatan & Pertahanan Area',
    subtitle: 'Analisis dan praktik berpasangan maupun berkelompok pada servis, passing, smash (spike), dan block.',
    minutes: 45,
    palette: 'teal',
    motif: 'pjok_ball',
    eyebrow: 'PJOK · Kelas XI Ganjil',
    chips: ['Passing', 'Spike', 'Block'],
    objectives: [
      'Menganalisis perkenaan bola pada servis bawah/atas serta passing bawah/atas.',
      'Menerapkan kombinasi tiga sentuhan: terima servis, umpan toser, dan serangan spike.',
      'Memperagakan bendungan (block) tunggal maupun ganda secara selaras di depan net.',
    ],
    summary:
      'Permainan net bola voli menekankan ketepatan penempatan bola melewati net dan kekompakan mempertahankan area sendiri dari serangan lawan.',
    sections: [
      {
        heading: '1. Servis dan Penerimaan (Passing)',
        body: 'Kualitas serangan berawal dari penerimaan servis yang stabil. Latihan berpasangan maupun berkelompok membiasakan siswa melakukan servis bawah dan atas terarah ke zona sulit lawan sekaligus meredam laju bola dengan passing bawah maupun atas.',
        highlights: [
          'Kunci siku lurus saat passing bawah agar bola memantul terkendali ke atas.',
          'Gunakan bantalan jari lentur saat melakukan passing atas sebagai pengumpan.',
          'Arahkan pandangan mengikuti lintasan bola sejak tangan server bergerak.',
        ],
        caption: 'Ketepatan perkenaan servis dan passing sebagai awal organisasi serangan voli.',
      },
      {
        heading: '2. Kombinasi Serangan Smash (Spike)',
        body: 'Spike efektif lahir dari koordinasi langkah awalan, tolakan vertikal kedua kaki, ayunan lengan memukul di titik tertinggi, dan umpan akurat dari rekan. Variasi arah pukulan lurus maupun menyilang mempersulit pertahanan lawan.',
        highlights: [
          'Hindari melompat terlalu dekat net agar tangan tidak menyentuh net (net touch).',
          'Mendarat dengan kedua kaki mengeper untuk menjaga keamanan lutut.',
          'Umpan melambung stabil memberi waktu spiker menentukan sudut pukul.',
        ],
        caption: 'Rangkaian awalan, loncatan vertikal, dan sudut pukulan smash bola voli.',
      },
      {
        heading: '3. Bendungan (Block) dan Perlindungan Area',
        body: 'Pemain depan melakukan block untuk mempersempit sudut spike lawan, sementara pemain belakang bersiap menutup area kosong di balik block. Kerja sama keduanya membuat pertahanan sulit ditembus.',
        highlights: [
          'Melompat sedikit lebih lambat dari spiker agar posisi tangan tepat mengadang bola.',
          'Tutup jari-jari sejajar kuat dan julurkan tangan melewati bidang atas net.',
          'Pemain lain mengambil posisi cover untuk menjaga bola yang memantul dari block.',
        ],
        caption: 'Koordinasi blocker depan net dan pemain belakang dalam menutup bidang lapangan.',
      },
    ],
    concepts: [
      ['Spike', 'Serangan pukulan keras menukik melewati net untuk mencetak poin langsung.'],
      ['Block', 'Bendungan tangan di atas net guna menahan atau membelokkan serangan spike lawan.'],
      ['Cover', 'Posisi siaga rekan setim di belakang blocker atau spiker untuk menyelamatkan pantulan bola.'],
    ],
    workedExample:
      'Latihan segitiga voli: posisi A servis ke B, B melakukan passing ke C (pengumpan), C mengumpan tinggi kembali untuk diselesaikan dengan spike terarah oleh B atau A.',
    reflections: [
      'Apa penyebab paling umum bola hasil passing bawah melenceng ke samping?',
      'Bagaimana cara menjaga komunikasi saat dua pemain sama-sama berpeluang mengejar bola?',
    ],
    practiceTask:
      'Lakukan tantangan kelompok 3 menit menjaga bola tetap di udara dengan kombinasi passing bawah dan atas tanpa jatuh ke lantai.',
  },
  {
    id: 'pjok_xi_ganjil_bab3',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Permainan Lapangan: Sofbol',
    theme: 'Base, Batting & Penjagaan',
    subtitle: 'Koordinasi gerak melempar, menangkap, memukul (batting), berlari antar-base, dan formasi penjagaan lapangan.',
    minutes: 45,
    palette: 'amber',
    motif: 'pjok_ball',
    eyebrow: 'PJOK · Kelas XI Ganjil',
    chips: ['Batting', 'Lari Base', 'Fielding'],
    objectives: [
      'Mempraktikkan lempar-tangkap cepat dan akurat dalam skenario permainan lapangan.',
      'Melakukan teknik memukul bola (batting) dilanjutkan berlari antar-base secara efektif.',
      'Memahami posisi dan formasi penjagaan pemain (fielding) di lapangan sofbol.',
    ],
    summary:
      'Sofbol adalah permainan lapangan yang melatih kecepatan keputusan, koordinasi memukul bola kecil, serta kekompakan penjagaan antar-base.',
    sections: [
      {
        heading: '1. Melempar dan Menangkap Berkecepatan Tinggi',
        body: 'Permainan sofbol membutuhkan lemparan datar cepat dari jarak dekat maupun lemparan jauh dari area luar (outfield). Keterampilan menangkap dengan glove selalu diikuti gerakan cepat menyiapkan tangan pelempar menuju base sasaran.',
        highlights: [
          'Ambil sikap menyamping menghadap arah sasaran sebelum melepas bola.',
          'Pandangan tidak pernah lepas dari bola sampai terkunci rapat di dalam glove.',
          'Komunikasikan base tujuan agar tidak terjadi lemparan kosong.',
        ],
        caption: 'Integrasi gerak menangkap dan melepas lemparan cepat pada penjagaan sofbol.',
      },
      {
        heading: '2. Memukul (Batting) dan Lari Antar-Base',
        body: 'Pemukul berdiri seimbang di batter\'s box, mengayun tongkat mendatar dengan putaran pinggul, lalu segera meletakkan bat dan berlari maksimal menuju base pertama. Kejelian melihat posisi bola menentukan keputusan lanjut ke base kedua atau bertahan.',
        highlights: [
          'Lepas tongkat dengan aman, jangan melemparnya ke arah catcher atau rekan.',
          'Berlari melewati base pertama secara lurus di garis terluar agar lebih cepat.',
          'Tunggu aba-aba pelatih base saat memutuskan mencuri langkah tambahan.',
        ],
        caption: 'Teknik dasar batting diikuti transisi cepat berlari antar-base.',
      },
      {
        heading: '3. Formasi Penjagaan Lapangan (Fielding)',
        body: 'Tim bertahan tersebar merata antara pitcher, catcher, empat penjaga area dalam (infielders), dan tiga penjaga area luar (outfielders). Formasi teratur mencegah ruang kosong lebar dan memastikan bola selalu punya pengawal cadangan (back-up).',
        highlights: [
          'Infielder siap posisi rendah (ready stance) setiap pitcher mulai melepas bola.',
          'Outfielder mengawal bola pukulan jauh dan mengembalikan lewat relay man.',
          'Setiap penjaga saling melapis apabila rekan gagal menguasai bola.',
        ],
        caption: 'Distribusi peran penjaga area dalam (infield) dan area luar (outfield) sofbol.',
      },
    ],
    concepts: [
      ['Infield & Outfield', 'Pembagian zona penjagaan dalam dekat base dan zona luar lapangan rumput.'],
      ['Batter\'s Box', 'Area berdiri sah pemukul di sisi home plate saat menghadapi lemparan pitcher.'],
      ['Back-up', 'Pergerakan pemain lain melapisi belakang rekan yang sedang menerima atau mengejar bola.'],
    ],
    workedExample:
      'Simulasi ground ball: pemukul mengarahkan bola datar ke shortstop, shortstop menangkap cepat lalu melempar ke penjaga base pertama sebelum pelari mencapai base.',
    reflections: [
      'Mengapa kesabaran membaca arah bola sama pentingnya dengan kekuatan ayunan saat batting?',
      'Bagaimana cara kerja sama infielder dan outfielder meminimalkan poin lawan?',
    ],
    practiceTask:
      'Gambarlah denah lapangan sofbol lengkap dengan 9 posisi penjaga serta tuliskan tugas singkat masing-masing posisi.',
  },
  {
    id: 'pjok_xi_ganjil_bab4',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Atletik & Kebugaran Jasmani',
    theme: 'Estafet & Program Latihan',
    subtitle: 'Teknik pergantian tongkat estafet serta penyusunan program kebugaran sederhana berdasarkan pengukuran objektif.',
    minutes: 45,
    palette: 'blue',
    motif: 'pjok_track',
    eyebrow: 'PJOK · Kelas XI Ganjil',
    chips: ['Estafet', 'Pengukuran', 'Program Fisik'],
    objectives: [
      'Mempraktikkan teknik pergantian tongkat lari estafet (visual dan non-visual) di zona pergantian.',
      'Menjelaskan konsep kekuatan, daya tahan, kelentukan, kecepatan, dan keseimbangan.',
      'Menyusun rancangan program latihan fisik sederhana untuk menjaga kinerja tubuh.',
    ],
    summary:
      'Bab ini menggabungkan efisiensi gerak cabang atletik seperti lari estafet, lompat jauh, atau tolak peluru dengan kemampuan mengukur dan merancang latihan kebugaran jasmani mandiri.',
    sections: [
      {
        heading: '1. Lari Estafet dan Pergantian Tongkat',
        body: 'Kunci kecepatan lari estafet terletak pada mulusnya pergantian tongkat (baton) di zona 20 meter tanpa memperlambat laju. Pelari dapat memakai cara visual (menoleh melihat tongkat) atau non-visual (tangan penerima siap menerima tanpa menoleh) sesuai nomor lintasan.',
        highlights: [
          'Beri aba-aba pendek seperti "hop!" atau "ya!" saat mendekati jangkauan lengan.',
          'Jaga tangan penerima tetap terbuka mantap agar tongkat tidak terjatuh.',
          'Gunakan pelari tercepat atau bertikungan baik pada posisi strategis.',
        ],
        caption: 'Sinkronisasi aba-aba dan kecepatan lari di dalam zona pergantian tongkat estafet.',
      },
      {
        heading: '2. Lima Komponen dan Pengukuran Kebugaran',
        body: 'Kinerja fisik siswa dipetakan lewat lima unsur utama: kekuatan, daya tahan, kelentukan, kecepatan, dan keseimbangan. Pengukuran sederhana menggunakan tes sit-up/push-up, lari jarak sedang, sit-and-reach, sprint, dan berdiri satu kaki.',
        highlights: [
          'Catat skor tes secara jujur agar menjadi baseline program yang tepat.',
          'Perbandingan skor antarminggu jauh lebih penting daripada membandingkan diri dengan orang lain.',
          'Fokuskan latihan tambahan pada komponen dengan skor terendah.',
        ],
        caption: 'Pemetaan baseline kebugaran sebelum menyusun target latihan mingguan.',
      },
      {
        heading: '3. Menyusun Program Latihan Fisik Sederhana',
        body: 'Program kebugaran yang aman dimulai dari pemanasan, latihan inti sesuai sasaran (misalnya daya tahan atau kekuatan), dan pendinginan. Prinsip peningkatan beban dilakukan bertahap supaya tubuh beradaptasi tanpa mengalami kelelahan kronis atau cedera.',
        highlights: [
          'Jadwalkan minimal 3 hari latihan per minggu dengan jeda pemulihan.',
          'Kombinasikan latihan beban tubuh (bodyweight) dan aktivitas aerobik ringan.',
          'Evaluasi denyut nadi istirahat serta rasa bugar saat bangun tidur.',
        ],
        caption: 'Struktur tiga bagian setiap sesi latihan: pemanasan → inti → pendinginan.',
      },
    ],
    concepts: [
      ['Zona Pergantian', 'Ruang sepanjang 20 meter tempat tongkat estafet wajib berpindah tangan secara sah.'],
      ['Non-Visual Exchange', 'Teknik menerima tongkat tanpa menoleh ke belakang agar kecepatan lari tetap maksimal.'],
      ['Baseline Kebugaran', 'Data pengukuran awal kondisi fisik sebagai dasar merancang program latihan.'],
    ],
    workedExample:
      'Rancangan mingguan sederhana: Senin (joging 20 menit + peregangan), Rabu (sirkuit push-up/sit-up/squat 3 set), Jumat (shuttle run + permainan olahraga beregu 45 menit).',
    reflections: [
      'Kesalahan komunikasi apa yang paling sering menggagalkan pergantian tongkat estafet?',
      'Bagaimana cara menjaga konsistensi jadwal olahraga di tengah kesibukan tugas sekolah?',
    ],
    practiceTask:
      'Tuliskan rencana program kebugaran dua minggu milikmu sendiri berdasarkan hasil tes kekuatan, kecepatan, dan daya tahan terbarumu.',
  },
  {
    id: 'pjok_xi_ganjil_bab5',
    subjectName: S,
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 5,
    field: 'Bab 5',
    title: 'Kesehatan & Pola Hidup Sehat',
    theme: 'Gaya Hidup Aktif & Gizi Seimbang',
    subtitle: 'Mengatasi risiko sedentary lifestyle, mengatur pola makan bergizi seimbang, serta mencegah penyakit menular.',
    minutes: 45,
    palette: 'indigo',
    motif: 'pjok_health',
    eyebrow: 'PJOK · Kelas XI Ganjil',
    chips: ['Anti-Sedentari', 'Gizi Seimbang', 'Cegah Penyakit'],
    objectives: [
      'Mengidentifikasi bahaya kesehatan akibat gaya hidup kurang gerak (sedentary lifestyle).',
      'Menerapkan prinsip gizi seimbang untuk menopang aktivitas fisik dan belajar.',
      'Menjelaskan upaya pencegahan penyakit menular seperti HIV/AIDS melalui pergaulan sehat.',
    ],
    summary:
      'Kesehatan jangka panjang dibentuk oleh kebiasaan harian: menjauhi gaya hidup kurang gerak, mengonsumsi gizi seimbang, menjaga waktu istirahat, dan memahami pencegahan penyakit menular.',
    sections: [
      {
        heading: '1. Risiko Gaya Hidup Kurang Gerak (Sedentary Lifestyle)',
        body: 'Kebiasaan duduk atau rebahan berjam-jam di depan gawai disebut sedentary lifestyle. Jika dibiarkan, pola ini meningkatkan risiko obesitas, gangguan postur tulang belakang, melemahnya kapasitas jantung-paru, hingga kelelahan mental.',
        highlights: [
          'Bangun dan lakukan peregangan ringan 2–3 menit setiap 45–60 menit duduk.',
          'Gunakan waktu istirahat sekolah untuk berjalan kaki atau bergerak ringan.',
          'Kurangi waktu layar hiburan menjelang tidur malam.',
        ],
        caption: 'Langkah praktis memutus kebiasaan kurang gerak sepanjang hari sekolah.',
      },
      {
        heading: '2. Pengaturan Pola Makan Bergizi Seimbang',
        body: 'Aktivitas fisik harus ditopang asupan energi yang tepat. Prinsip gizi seimbang memadukan karbohidrat kompleks sebagai bahan bakar, protein pembangun otot, lemak sehat, vitamin dan mineral dari sayur serta buah, serta air minum yang cukup.',
        highlights: [
          'Sarapan bergizi membantu fokus belajar sejak jam pelajaran pertama.',
          'Batasi konsumsi minuman berpemanis tinggi dan makanan ultra-proses.',
          'Minum air putih rutin sebelum, selama, dan setelah berolahraga.',
        ],
        caption: 'Keseimbangan porsi karbohidrat, protein, sayur-buah, dan hidrasi harian.',
      },
      {
        heading: '3. Pencegahan Penyakit Menular & Pergaulan Sehat',
        body: 'Pemahaman ilmiah tentang cara penularan penyakit menular (termasuk edukasi pencegahan HIV/AIDS) membekali remaja untuk menjaga diri secara bijak sekaligus menjauhi stigma tidak berdasar.',
        highlights: [
          'Hindari perilaku berisiko, penyalahgunaan zat, dan jarum suntik bergantian.',
          'Terapkan kebersihan pribadi dasar seperti mencuci tangan dengan sabun.',
          'Cari informasi kesehatan dari sumber medis resmi atau guru PJOK/BK.',
        ],
        caption: 'Edukasi pencegahan penyakit menular dan budaya pergaulan sehat remaja.',
      },
    ],
    concepts: [
      ['Sedentary Lifestyle', 'Pola hidup dengan sangat sedikit aktivitas fisik akibat terlalu lama duduk atau berbaring.'],
      ['Gizi Seimbang', 'Susunan pangan harian yang memuat zat gizi dalam jenis dan jumlah sesuai kebutuhan tubuh.'],
      ['Hidrasi', 'Pemenuhan cairan tubuh terutama air putih guna mendukung metabolisme dan performa fisik.'],
    ],
    workedExample:
      'Audit kebiasaan harian: jika jam belajar daring/duduk mencapai 5 jam, selipkan 3 sesi jalan santai 10 menit dan ganti camilan manis dengan buah segar serta air mineral.',
    reflections: [
      'Berapa jam rata-rata waktu duduk atau layar hiburanmu setiap hari?',
      'Perubahan menu sarapan atau minum air apa yang paling realistis kamu mulai besok?',
    ],
    practiceTask:
      'Catat aktivitas fisik, asupan sayur-buah, dan jumlah gelas air minum selama 3 hari berturut-turut, lalu buat evaluasi singkat.',
  },

  // --- KELAS XI GENAP (5 buku) ---
  {
    id: 'pjok_xi_genap_bab1',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Senam Lantai Lanjutan',
    theme: 'Matras & Peti Lompat',
    subtitle: 'Merangkai gerak dasar guling, kayang, keseimbangan (headstand/handstand), serta lompat jongkok dan kangkang.',
    minutes: 45,
    palette: 'purple',
    motif: 'pjok_track',
    eyebrow: 'PJOK · Kelas XI Genap',
    chips: ['Lompat Peti', 'Kayang', 'Head/Handstand'],
    objectives: [
      'Membedakan teknik melewati peti lompat pada lompat jongkok dan lompat kangkang.',
      'Merangkai gerakan guling depan, guling belakang, dan kayang secara halus.',
      'Melatih sikap keseimbangan terbalik (headstand atau handstand) dengan pengawasan aman.',
    ],
    summary:
      'Senam lantai melatih kekuatan inti, kelenturan tulang belakang, keseimbangan tubuh, serta ketenangan mental saat merangkai berbagai gerakan berkesinambungan di atas matras.',
    sections: [
      {
        heading: '1. Lompat Jongkok dan Lompat Kangkang',
        body: 'Pada lompat jongkok, tubuh melewati atas peti lompat dengan kedua lutut ditarik rapat di dada sebelum mendarat mengeper. Sementara pada lompat kangkang, kedua tungkai dibuka lebar ke samping saat kedua tangan bertumpu kuat di peti lompat.',
        highlights: [
          'Laju awalan menentukan kelancaran pendorongan di atas peti.',
          'Kedua kaki mendarat bersamaan untuk meratakan beban lutut dan pergelangan.',
          'Selalu periksa kekokohan papan tolak dan posisi matras.',
        ],
        caption: 'Dua variasi melewati peti lompat dengan pendaratan lutut mengeper yang aman.',
      },
      {
        heading: '2. Rangkaian Guling dan Kayang',
        body: 'Transisi antar gerakan menjadi inti estetika senam lantai. Rangkaian memadukan guling depan, guling belakang, dan sikap kayang untuk melatih kelenturan bahu serta punggung secara bertahap.',
        highlights: [
          'Dagu dirapatkan ke dada saat melakukan guling depan dan belakang.',
          'Dorongan telapak tangan di samping telinga membantu putaran guling belakang.',
          'Sikap kayang menuntut pemanasan otot punggung dan paha sebelumnya.',
        ],
        caption: 'Kesinambungan alur gerak dasar di atas matras tanpa jeda kaku.',
      },
      {
        heading: '3. Sikap Keseimbangan: Headstand dan Handstand',
        body: 'Gerak terbalik seperti headstand (bertumpu pada kedua tangan dan kepala membentuk segitiga) atau handstand (bertumpu penuh pada kedua telapak tangan) menguji kekuatan bahu, otot inti, dan kendali keseimbangan.',
        highlights: [
          'Latih mula-mula dengan bantuan dinding atau dua orang spotter.',
          'Kencangkan otot perut dan bokong agar garis tubuh tetap lurus vertikal.',
          'Akhiri dengan menekuk lembut atau berguling ke depan bila kehilangan keseimbangan.',
        ],
        caption: 'Pembentukan segitiga tumpuan yang stabil pada headstand dan keseimbangan vertikal handstand.',
      },
    ],
    concepts: [
      ['Headstand', 'Sikap keseimbangan terbalik bertumpu pada kepala bagian dahi dan kedua telapak tangan membentuk segitiga.'],
      ['Handstand', 'Sikap berdiri terbalik bertumpu penuh pada kedua telapak tangan dengan tubuh lurus.'],
      ['Kayang', 'Sikap melengkungkan tubuh ke belakang bertumpu pada telapak tangan dan telapak kaki.'],
    ],
    workedExample:
      'Rangkaian 30 detik di matras: sikap awal berdiri tegak → guling depan → berdiri dengan putaran 180° → guling belakang → tutup sikap keseimbangan satu kaki selama 3 detik.',
    reflections: [
      'Bagaimana cara menjaga napas tetap tenang saat berlatih posisi tubuh terbalik?',
      'Sikap apa yang harus ditunjukkan oleh seorang spotter agar teman merasa aman?',
    ],
    practiceTask:
      'Sketsakan satu alur rangkaian senam lantai berisi 4 gerakan dasar beserta catatan keamanan di setiap transisinya.',
  },
  {
    id: 'pjok_xi_genap_bab2',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Aktivitas Gerak Berirama (Senam Irama)',
    theme: 'Sistematika & Koreografi',
    subtitle: 'Menerapkan tahapan warm-up, inti, dan cooling down serta kombinasi langkah kaki dan ayunan lengan sesuai ketukan.',
    minutes: 45,
    palette: 'rose',
    motif: 'pjok_health',
    eyebrow: 'PJOK · Kelas XI Genap',
    chips: ['Warm-Up', 'Gerak Inti', 'Cooling Down'],
    objectives: [
      'Menerapkan tiga tahapan berurutan senam irama: pemanasan, gerakan inti, dan pendinginan.',
      'Mengombinasikan langkah biasa, langkah rapat, dan langkah keseimbangan dengan variasi ayunan lengan.',
      'Menjaga keselarasan gerak kelompok dengan ketukan atau musik.',
    ],
    summary:
      'Senam irama meningkatkan keluwesan, ketepatan gerak, dan daya tahan jantung-paru melalui rangkaian gerak sistematis yang selaras dengan hitungan maupun irama musik.',
    sections: [
      {
        heading: '1. Sistematika Tiga Tahap Latihan',
        body: 'Setiap sesi gerak berirama wajib mengikuti tiga tahap berurutan: pemanasan (warm-up) untuk menaikkan suhu tubuh dan menyiapkan sendi, gerakan inti yang lebih dinamis untuk menaikkan denyut jantung, serta pendinginan (cooling down) untuk menurunkan denyut nadi secara bertahap.',
        highlights: [
          'Warm-up berlangsung sekitar 5–10 menit dengan tempo musik ringan.',
          'Inti memanfaatkan variasi intensitas menengah hingga energik.',
          'Cooling down memadukan gerak melambat dan peregangan statis lembut.',
        ],
        caption: 'Struktur aman sesi gerak berirama: warm-up → gerakan inti → cooling down.',
      },
      {
        heading: '2. Variasi Langkah Kaki dan Ayunan Lengan',
        body: 'Peserta memadukan langkah biasa, langkah rapat, dan langkah keseimbangan dengan ayunan satu atau dua lengan ke depan, belakang, maupun samping. Seluruh perpindahan arah dihitung agar tepat jatuh pada ketukan kuat musik.',
        highlights: [
          'Pergerakan yang mengikuti aksen ketukan terasa lebih ringan dan bertenaga.',
          'Gunakan perubahan formasi sederhana (baris ke V atau lingkaran) agar menarik.',
          'Jaga jarak aman lengan antar anggota kelompok.',
        ],
        caption: 'Perpaduan langkah kaki dan ayunan lengan membangun keharmonisan ritmik.',
      },
      {
        heading: '3. Evaluasi Kekompakan dan Daya Tahan',
        body: 'Kualitas senam irama dinilai dari ketepatan tempo, keluwesan transisi, semangat ekspresi, dan ketahanan fisik menjaga gerak tetap rapi dari awal hingga pendinginan.',
        highlights: [
          'Latihan di depan cermin atau rekaman membantu menyamakan sudut lengan.',
          'Tetap bernapas normal dan tersenyum saat memasuki bagian inti.',
          'Ukur denyut nadi setelah inti dan 5 menit setelah pendinginan.',
        ],
        caption: 'Indikator keberhasilan gerak berirama: tempo, keluwesan, kekompakan, dan stamina.',
      },
    ],
    concepts: [
      ['Warm-Up', 'Pemanasan awal untuk menaikkan suhu otot dan melumasi sendi sebelum gerak dinamis.'],
      ['Gerakan Inti', 'Tahap puncak senam irama dengan intensitas lebih tinggi untuk melatih kardiorespiratori.'],
      ['Cooling Down', 'Pendinginan bertahap untuk mengembalikan denyut nadi ke kondisi istirahat dengan aman.'],
    ],
    workedExample:
      'Sesi 15 menit: 3 menit warm-up (jalan di tempat + putar bahu), 9 menit inti (variasi 3 langkah kaki dan 3 ayunan lengan), dan 3 menit cooling down (tarik napas panjang + regangan betis dan bahu).',
    reflections: [
      'Apa risiko tubuh jika kita langsung melompat ke gerakan inti tanpa pemanasan?',
      'Bagaimana pengalamanmu mengatur napas sambil mengingat urutan hitungan musik?',
    ],
    practiceTask:
      'Susun panduan senam irama berdurasi 3–5 menit untuk kelompokmu lengkap dengan pembagian tahap warm-up, inti, dan cooling down.',
  },
  {
    id: 'pjok_xi_genap_bab3',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Kebugaran Jasmani: Kesehatan & Keterampilan',
    theme: 'Komponen Ganda & Zig-Zag Run',
    subtitle: 'Membedakan kebugaran terkait kesehatan dan kebugaran terkait keterampilan termasuk uji zig-zag run dan koordinasi.',
    minutes: 45,
    palette: 'blue',
    motif: 'pjok_health',
    eyebrow: 'PJOK · Kelas XI Genap',
    chips: ['Kesehatan', 'Keterampilan', 'Zig-Zag Run'],
    objectives: [
      'Membedakan komponen kebugaran terkait kesehatan dan terkait keterampilan gerak.',
      'Mempraktikkan latihan daya tahan, kekuatan otot, dan kelenturan sendi.',
      'Melatih kecepatan, kelincahan (zig-zag run), keseimbangan, dan koordinasi.',
    ],
    summary:
      'Kebugaran jasmani kelas XI semester genap memisahkan secara jelas komponen yang menopang kesehatan dasar tubuh dan komponen yang meningkatkan ketajaman keterampilan olahraga.',
    sections: [
      {
        heading: '1. Komponen Terkait Kesehatan',
        body: 'Komponen ini menentukan seberapa baik tubuh menjalani rutinitas harian dengan cadangan energi. Latihannya meliputi daya tahan jantung-paru (lari jarak sedang), kekuatan otot (push-up, sit-up, squat), serta kelenturan sendi agar tubuh tetap bebas bergerak.',
        highlights: [
          'Lari jarak sedang meningkatkan stamina aerobik dan kualitas tidur.',
          'Push-up, sit-up, dan squat membangun otot penyangga postur utama.',
          'Kelenturan rutin mengurangi nyeri punggung akibat duduk lama.',
        ],
        caption: 'Tiga pilar utama kebugaran kesehatan: kardiorespiratori, kekuatan otot, dan kelenturan.',
      },
      {
        heading: '2. Komponen Terkait Keterampilan',
        body: 'Untuk berprestasi dalam olahraga, tubuh membutuhkan komponen keterampilan: kecepatan (sprint), kelincahan melalui lari bolak-balik atau zig-zag run, keseimbangan tubuh, dan koordinasi gerak mata-tangan-kaki.',
        highlights: [
          'Zig-zag run melatih kemampuan mengubah arah cepat tanpa kehilangan tumpuan.',
          'Keseimbangan menjaga posisi stabil saat mendarat atau bertabrakan ringan.',
          'Koordinasi menyatukan beberapa gerak terpisah menjadi satu rangkaian mulus.',
        ],
        caption: 'Peran zig-zag run, sprint, keseimbangan, dan koordinasi pada performa olahraga.',
      },
      {
        heading: '3. Menggabungkan Keduanya dalam Latihan',
        body: 'Pelajar sebaiknya tidak hanya fokus pada otot atau lari saja, tetapi meramu kombinasi keduanya secara seimbang. Peningkatan komponen kesehatan akan menjadi fondasi kuat bagi perkembangan kecepatan dan kelincahan.',
        highlights: [
          'Latih kelincahan dan kecepatan saat tubuh masih segar di awal sesi inti.',
          'Akhiri dengan latihan kekuatan otot dan daya tahan sebelum pendinginan.',
          'Catat perkembangan waktu zig-zag run secara berkala setiap bulan.',
        ],
        caption: 'Urutan efisien latihan gabungan keterampilan dan kesehatan dalam satu sesi.',
      },
    ],
    concepts: [
      ['Kebugaran Kesehatan', 'Daya tahan jantung-paru, kekuatan otot, dan kelenturan yang menopang kehidupan sehari-hari.'],
      ['Kebugaran Keterampilan', 'Kecepatan, kelincahan, keseimbangan, dan koordinasi yang menunjang performa gerak olahraga.'],
      ['Zig-Zag Run', 'Latihan dan uji kelincahan berlari melewati deretan rintangan berbelok tajam.'],
    ],
    workedExample:
      'Uji kelincahan sederhana: susun 5 cone berjarak 2 meter membentuk lintasan zig-zag; lakukan 2 kali percobaan terbaik dengan jeda istirahat penuh 2 menit di antaranya.',
    reflections: [
      'Cabang olahraga apa yang paling banyak menuntut kelincahan zig-zag dan keseimbangan?',
      'Mengapa komponen keterampilan sulit berkembang optimal tanpa dasar daya tahan yang baik?',
    ],
    practiceTask:
      'Buat tabel perbandingan 4 latihan untuk kebugaran kesehatan dan 4 latihan untuk kebugaran keterampilan yang dapat dilakukan di halaman sekolah.',
  },
  {
    id: 'pjok_xi_genap_bab4',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Aktivitas Air (Renang)',
    theme: 'Streamline & Koordinasi Tiga Gaya',
    subtitle: 'Analisis efisiensi posisi streamline, kayuhan kaki, ayunan lengan, dan teknik napas pada gaya bebas, dada, dan punggung.',
    minutes: 45,
    palette: 'cyan',
    motif: 'pjok_track',
    eyebrow: 'PJOK · Kelas XI Genap',
    chips: ['Streamline', 'Gaya Bebas', 'Dada & Punggung'],
    objectives: [
      'Menjelaskan pentingnya posisi tubuh sejajar permukaan air (streamline) untuk meminimalkan hambatan.',
      'Menganalisis koordinasi tungkai, lengan, dan napas pada gaya bebas, gaya dada, serta gaya punggung.',
      'Menerapkan disiplin keselamatan diri dan rekan selama berada di lingkungan kolam.',
    ],
    summary:
      'Pada sekolah dengan fasilitas kolam renang, pembelajaran aktivitas air menekankan analisis koordinasi antar gerak tungkai, lengan, streamline, serta napas pada tiga gaya renang dasar.',
    sections: [
      {
        heading: '1. Posisi Streamline yang Efisien',
        body: 'Streamline adalah posisi tubuh lurus memanjang sejajar permukaan air dengan lengan rapat mengapit telinga. Posisi ini memperkecil penampang tubuh terhadap air sehingga laju luncuran jauh lebih panjang tanpa memboroskan tenaga.',
        highlights: [
          'Kencangkan otot inti agar pinggul tidak tenggelam terlalu dalam.',
          'Tatapan mata pada gaya bebas mengarah ke dasar kolam sedikit ke depan.',
          'Lakukan latihan meluncur 5–8 meter setiap pemanasan air.',
        ],
        caption: 'Bentuk tubuh lurus sejajar air (streamline) mengurangi hambatan saat meluncur.',
      },
      {
        heading: '2. Koordinasi Gaya Bebas, Dada, dan Punggung',
        body: 'Gaya bebas memadukan tendangan kaki bergantian (flutter kick) dan ayunan lengan berputar. Gaya dada menyatukan tarikan lengan melingkar dengan dorongan katak tungkai dan jeda luncur. Gaya punggung memudahkan pernapasan karena wajah selalu menghadap ke atas permukaan.',
        highlights: [
          'Pada gaya bebas, miringkan kepala ke samping tanpa mengangkat leher tinggi.',
          'Pada gaya dada, gunakan fase luncur sejenak setelah kaki mendorong.',
          'Pada gaya punggung, jaga dagu sedikit rileks dan kayuh kaki teratur.',
        ],
        caption: 'Perbandingan ritme lengan, kaki, dan pernapasan pada tiga gaya utama renang.',
      },
      {
        heading: '3. Teknik Napas dan Keselamatan Kolam',
        body: 'Pengaturan napas yang panik membuat perenang cepat lelah. Hembuskan udara perlahan lewat hidung atau mulut saat wajah di dalam air, lalu tarik napas cepat ketika mulut berada di atas permukaan. Selalu perhatikan kedalaman kolam.',
        highlights: [
          'Jangan berlari di lantai licin tepi kolam.',
          'Lakukan peregangan betis dan bahu untuk mencegah kram di dalam air.',
          'Berlatihlah secara berpasangan dalam pengawasan guru.',
        ],
        caption: 'Pengaturan siklus napas rileks dan aturan dasar keselamatan aktivitas akuatik.',
      },
    ],
    concepts: [
      ['Streamline', 'Posisi tubuh ramping lurus sejajar permukaan air untuk mengurangi hambatan gerak.'],
      ['Flutter Kick', 'Gerak tungkai naik-turun bergantian dari pangkal paha pada gaya bebas dan punggung.'],
      ['Hambatan Air (Drag)', 'Gaya tahan air yang memperlambat perenang bila posisi tubuh tidak sejajar.'],
    ],
    workedExample:
      'Latihan koordinasi gaya bebas: lakukan 25 meter luncuran streamline dengan papan pelampung sambil mempraktikkan hembusan napas di air setiap 3 kayuhan lengan.',
    reflections: [
      'Gaya renang mana yang terasa paling hemat energi untuk jarak tempuh sedang?',
      'Bagaimana cara mengatasi kram otot betis secara aman bila muncul saat berenang?',
    ],
    practiceTask:
      'Susun bagan perbandingan posisi tubuh, gerak kaki, gerak lengan, dan pengambilan napas untuk gaya bebas, gaya dada, serta gaya punggung.',
  },
  {
    id: 'pjok_xi_genap_bab5',
    subjectName: S,
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 5,
    field: 'Bab 5',
    title: 'Kesehatan: Pencegahan HIV/AIDS',
    theme: 'Ilmiah, Tanpa Stigma & Preventif',
    subtitle: 'Memahami perbedaan HIV dan AIDS, jalur penularan sebenarnya dibanding kontak aman, serta langkah pencegahan remaja.',
    minutes: 45,
    palette: 'indigo',
    motif: 'pjok_health',
    eyebrow: 'PJOK · Kelas XI Genap',
    chips: ['HIV vs AIDS', 'Jalur Penularan', 'Pencegahan'],
    objectives: [
      'Membedakan pengertian ilmiah HIV sebagai virus dan AIDS sebagai kumpulan gejala.',
      'Mengidentifikasi jalur penularan sebenarnya sekaligus mematahkan mitos kontak sosial biasa.',
      'Menerapkan langkah pencegahan sejak dini dan sikap empati tanpa stigma.',
    ],
    summary:
      'Edukasi HIV/AIDS di kelas XI dibangun di atas fakta ilmiah: memahami cara kerja virus, jalur penularan yang tepat, kontak sehari-hari yang aman, serta langkah pencegahan melalui hidup sehat.',
    sections: [
      {
        heading: '1. Hakikat Ilmiah HIV dan AIDS',
        body: 'Human Immunodeficiency Virus (HIV) adalah virus yang menyerang sistem kekebalan tubuh manusia, sedangkan Acquired Immune Deficiency Syndrome (AIDS) adalah sekumpulan gejala penyakit yang muncul akibat menurunnya kekebalan tubuh setelah infeksi HIV yang tidak tertangani.',
        highlights: [
          'HIV melemahkan sel pertahanan tubuh secara perlahan dalam jangka waktu tertentu.',
          'Pengobatan medis modern (ARV) membantu menekan jumlah virus dalam tubuh.',
          'Status infeksi hanya dapat diketahui pasti melalui pemeriksaan kesehatan resmi.',
        ],
        caption: 'Perbedaan definisi HIV sebagai agen virus dan AIDS sebagai sindrom lanjut.',
      },
      {
        heading: '2. Jalur Penularan dan Kontak yang Aman',
        body: 'HIV menular melalui cairan tubuh tertentu: hubungan seksual berisiko, penggunaan jarum suntik secara bergantian, transfusi darah yang tercemar, serta penularan dari ibu pengidap HIV kepada janinnya. Penting dipahami, HIV tidak menular melalui kontak sosial biasa.',
        highlights: [
          'Berjabat tangan, berpelukan, dan duduk bersama di kelas sepenuhnya aman.',
          'Menggunakan alat makan bersama atau toilet umum tidak menularkan HIV.',
          'Meluruskan mitos membantu menghilangkan diskriminasi sosial.',
        ],
        caption: 'Pemisahan jelas antara jalur penularan medis dan aktivitas sosial sehari-hari yang aman.',
      },
      {
        heading: '3. Upaya Pencegahan di Kalangan Remaja',
        body: 'Pencegahan paling efektif dimulai dari diri sendiri dengan menerapkan perilaku hidup sehat, menjauhi pergaulan bebas serta penyalahgunaan narkoba suntik, dan meningkatkan literasi kesehatan reproduksi dari sumber tepercaya.',
        highlights: [
          'Pegangi nilai moral, agama, dan tanggung jawab terhadap masa depan diri.',
          'Salurkan energi remaja pada olahraga, organisasi, dan prestasi sekolah.',
          'Bersikap suportif dan tidak mengucilkan individu yang membutuhkan pendampingan.',
        ],
        caption: 'Empat benteng pencegahan HIV/AIDS bagi pelajar SMA.',
      },
    ],
    concepts: [
      ['HIV', 'Human Immunodeficiency Virus, virus yang menyerang dan melemahkan sistem imun manusia.'],
      ['AIDS', 'Acquired Immune Deficiency Syndrome, kumpulan gejala penyakit akibat turunnya kekebalan tubuh.'],
      ['Stigma', 'Pelabelan negatif atau pengucilan yang tidak berdasar fakta ilmiah terhadap seseorang.'],
    ],
    workedExample:
      'Kuis cek fakta: jika ada teman sekelas yang mengira HIV dapat menular lewat bersin atau pinjam pulpen, luruskan secara sopan bahwa virus hanya berpindah lewat cairan tubuh berisiko seperti darah tercemar atau jarum suntik bersama.',
    reflections: [
      'Mengapa literasi ilmiah penting untuk menghilangkan stigma yang merugikan sesama?',
      'Kegiatan positif apa di sekolah yang paling membantu remaja menjauhi pergaulan berisiko?',
    ],
    practiceTask:
      'Buat infografis satu halaman berisi perbandingan "Fakta vs Mitos Penularan HIV/AIDS" menggunakan bahasa yang jelas, santun, dan akurat.',
  },

  // --- KELAS XII GANJIL (4 buku) ---
  {
    id: 'pjok_xii_ganjil_bab1',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Taktik Permainan Bola Besar',
    theme: 'Strategi Menyerang & Bertahan',
    subtitle: 'Merancang dan mengevaluasi pola switching play, zone defense, fast break, man-to-man, serta taktik set-up dan cover voli.',
    minutes: 50,
    palette: 'emerald',
    motif: 'pjok_ball',
    eyebrow: 'PJOK · Kelas XII Ganjil',
    chips: ['Zone Defense', 'Fast Break', 'Set-Up & Cover'],
    objectives: [
      'Menganalisis pola serangan (switching play, crossing) dan pertahanan (zone defense, tight marking, flat back four) sepak bola.',
      'Merancang serangan fast break maupun berpola serta pertahanan zone dan man-to-man dalam bola basket.',
      'Mengevaluasi variasi smash, set-up, blocking, dan cover area lapangan dalam bola voli.',
    ],
    summary:
      'Pada kelas XII, permainan bola besar tidak lagi sekadar teknik dasar, melainkan merancang, menerapkan, dan mengevaluasi strategi maupun taktik tim menghadapi situasi pertandingan nyata.',
    sections: [
      {
        heading: '1. Strategi Sepak Bola: Serangan & Formasi Belakang',
        body: 'Tim menyerang memanfaatkan variasi switching play (memindahkan sisi serangan cepat) dan crossing dari sektor sayap guna mengoyak pertahanan lawan. Untuk meredamnya, lini belakang menerapkan zone defense (penjagaan area), tight marking (penjagaan ketat lawan), atau formasi sejajar empat bek (flat back four).',
        highlights: [
          'Switching play mengeksploitasi ruang kosong di sisi berlawanan arah bola.',
          'Flat back four menuntut koordinasi garis lurus bek untuk jebakan offside.',
          'Evaluasi jarak antar lini mencegah lawan leluasa menembak dari luar kotak.',
        ],
        caption: 'Integrasi pola serangan sayap serta koordinasi lini belakang sepak bola.',
      },
      {
        heading: '2. Taktik Bola Basket: Fast Break & Penjagaan',
        body: 'Basket modern memadukan serangan kilat (fast break) setelah rebound atau steal dengan serangan berpola (set offense) bila lawan sudah kembali bertahan. Di sisi bertahan, pelatih memilih antara pertahanan daerah (zone defense) atau satu lawan satu (man-to-man).',
        highlights: [
          'Fast break menuntut umpan pembuka cepat ke pemain sayap.',
          'Zone defense efektif menutup area bawah ring dari penetrasi lawan.',
          'Man-to-man defense cocok menghadapi tim dengan penembak jarak jauh akurat.',
        ],
        caption: 'Perbedaan keputusan serangan kilat, set offense, zone defense, dan man-to-man.',
      },
      {
        heading: '3. Taktik Bola Voli: Variasi Set-Up & Cover',
        body: 'Serangan voli dibangun melalui variasi smash dan umpan pengumpan (set-up) seperti quick, open, atau back attack. Saat bertahan, keberhasilan tim ditentukan oleh ketepatan blocking di depan net serta disiplin rekan menutup area kosong (cover area lapangan).',
        highlights: [
          'Set-up cepat mengacaukan waktu loncat blocker lawan.',
          'Blocker mengunci satu sisi arah smash sementara backcourt menjaga sisi lainnya.',
          'Evaluasi efektivitas taktik dilakukan setiap pergantian set pertandingan.',
        ],
        caption: 'Kolaborasi variasi umpan set-up, blocking net, dan rotasi cover lapangan voli.',
      },
    ],
    concepts: [
      ['Switching Play', 'Perubahan arah serangan sepak bola secara cepat dari satu sayap ke sisi lain.'],
      ['Fast Break', 'Serangan balik kilat bola basket sebelum pertahanan lawan sempat tersusun rapi.'],
      ['Flat Back Four', 'Formasi empat bek sejajar dalam sepak bola untuk menjaga kedalaman dan lebar lapangan.'],
    ],
    workedExample:
      'Analisis pertandingan: bila tim lawan unggul postur tinggi di bawah ring basket, beralihlah ke zone defense 2-3 agar area dalam tetap rapat dan rebut rebound secara kolektif.',
    reflections: [
      'Kapan sebuah tim sepak bola sebaiknya memilih tight marking dibanding zone defense?',
      'Bagaimana evaluasi pascapertandingan membantu tim memperbaiki taktik tanpa menyalahkan individu?',
    ],
    practiceTask:
      'Buat diagram taktik sederhana (1 serangan dan 1 pertahanan) untuk salah satu cabang bola besar beserta alasan pemilihan formasinya.',
  },
  {
    id: 'pjok_xii_ganjil_bab2',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Strategi Permainan Bola Kecil',
    theme: 'Net & Lapangan Tingkat Lanjut',
    subtitle: 'Meramu pukulan panjang-pendek, penguasaan tengah lapangan, serta taktik batting dan koordinasi fielding.',
    minutes: 45,
    palette: 'teal',
    motif: 'pjok_ball',
    eyebrow: 'PJOK · Kelas XII Ganjil',
    chips: ['Bulu Tangkis', 'Tenis Meja', 'Softball'],
    objectives: [
      'Menerapkan taktik kombinasi panjang-pendek dan penguasaan tengah lapangan bulu tangkis serta tenis meja.',
      'Merancang strategi batting, lari antar-base, dan koordinasi penjagaan fielding pada softball.',
      'Meningkatkan ketangkasan, koordinasi, dan pengambilan keputusan cepat di bawah tekanan.',
    ],
    summary:
      'Strategi permainan bola kecil melatih ketajaman membaca kelemahan lawan, mengendalikan tempo reli, serta membuat keputusan cepat dalam hitungan detik.',
    sections: [
      {
        heading: '1. Bulu Tangkis: Buka Ruang dan Tengah Lapangan',
        body: 'Kunci kemenangan reli terletak pada penguasaan titik tengah lapangan setelah memukul. Kombinasikan pukulan panjang (lob/drive dalam) dan pendek (dropshot/netting) secara bergantian untuk memaksa lawan keluar posisi sebelum melepas serangan akhir.',
        highlights: [
          'Amati kaki lawan sebelum melepaskan pukulan menyilang atau lurus.',
          'Variasi tempo cepat-lambat menguras konsentrasi lawan.',
          'Dalam permainan ganda, atur rotasi depan-belakang saat menyerang dan sejajar saat bertahan.',
        ],
        caption: 'Penguasaan posisi tengah dan kombinasi panjang-pendek dalam membuka ruang kosong.',
      },
      {
        heading: '2. Tenis Meja: Variasi Putaran dan Sudut',
        body: 'Pada tenis meja, keputusan cepat dibangun dari servis berputaran terukur diikuti pukulan pembuka yang mengarah ke sisi lemah lawan. Pergerakan kecil langkah kaki (side step) menjaga jarak pukul tetap ideal.',
        highlights: [
          'Gunakan kombinasi push pendek lalu drive cepat saat bola terangkat.',
          'Arahkan pukulan ke sudut meja atau tepat ke siku lengan lawan.',
          'Jaga pandangan pada kontak bet lawan untuk membaca arah spin.',
        ],
        caption: 'Strategi pembukaan servis dan perpindahan sudut meja pada reli cepat.',
      },
      {
        heading: '3. Softball: Taktik Menyerang & Fielding',
        body: 'Tim penyerang merancang strategi memukul (batting), mengorbankan pukulan pendek (bunt) bila perlu, serta ketepatan waktu berlari antar-base. Sementara tim bertahan menjaga komunikasi fielding agar bola yang dipukul segera menghentikan pelari terdepan.',
        highlights: [
          'Pilih lemparan ke base terdepan yang paling realistis untuk menghasilkan out.',
          'Pelatih dan rekan memberi tanda suara jelas saat bola melambung tinggi.',
          'Kedisiplinan back-up meminimalkan kesalahan lemparan (error).',
        ],
        caption: 'Sinergi batting, kecermatan lari antar-base, dan koordinasi pertahanan softball.',
      },
    ],
    concepts: [
      ['Penguasaan Tengah', 'Strategi selalu kembali ke pusat jangkauan agar siap bergerak ke segala sudut lapangan.'],
      ['Fielding', 'Rangkaian aksi pertahanan menangkap, melempar, dan melapis rekan dalam permainan softball.'],
      ['Tempo Reli', 'Kecepatan alur pertukaran pukulan yang dapat diatur untuk mengganggu ritme lawan.'],
    ],
    workedExample:
      'Skenario ganda bulu tangkis: setelah smash keras ke sudut, pemain belakang menjaga area tengah-belakang sementara pemain depan menutup net dengan raket terangkat siap menyambar pengembalian datar.',
    reflections: [
      'Bagaimana pengalamanmu mengatasi rasa gugup saat harus mengambil keputusan cepat di poin kritis?',
      'Kelemahan lawan apa yang paling mudah dideteksi dalam reli tenis meja atau bulu tangkis?',
    ],
    practiceTask:
      'Rancang satu skenario taktik 3 pukulan bulu tangkis/tenis meja atau satu skenario pertahanan base softball untuk dipresentasikan singkat kepada kelas.',
  },
  {
    id: 'pjok_xii_ganjil_bab3',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Penyempurnaan Nomor Atletik',
    theme: 'Jalan, Sprint, Lompat & Tolak Peluru',
    subtitle: 'Menyempurnakan efisiensi langkah lintasan, lompat jauh/tinggi, serta perbandingan gaya ortodoks dan O\'Brien.',
    minutes: 45,
    palette: 'orange',
    motif: 'pjok_track',
    eyebrow: 'PJOK · Kelas XII Ganjil',
    chips: ['Sprint', 'Lompat', 'Ortodoks vs O\'Brien'],
    objectives: [
      'Mengevaluasi efisiensi langkah, ayunan lengan, dan start jongkok pada jalan cepat serta sprint.',
      'Menganalisis rangkaian awalan, tolakan satu kaki, melayang, dan mendarat aman pada lompat jauh serta lompat tinggi.',
      'Membandingkan mekanika gaya menyamping (ortodoks) dan membelakangi (O\'Brien) pada tolak peluru.',
    ],
    summary:
      'Cabang olahraga atletik kelas XII diarahkan pada penyempurnaan efisiensi teknik dasar perlombaan di nomor lintasan maupun lapangan beserta analisis perbandingannya.',
    sections: [
      {
        heading: '1. Jalan Cepat dan Lari Jarak Pendek (Sprint)',
        body: 'Pada jalan cepat, minimal satu kaki harus selalu kontak dengan lintasan sementara lutut depan lurus saat menapak. Pada sprint, efisiensi langkah, ayunan lengan terarah, start jongkok eksplosif, dan kemampuan mempertahankan kecepatan puncak hingga finis menjadi penentu waktu.',
        highlights: [
          'Ayunan lengan sprint bergerak lurus depan-belakang, bukan menyilang dada.',
          'Kontrol relaksasi rahang dan bahu membantu mencegah otot kaku di 20 meter akhir.',
          'Evaluasi postur condong tubuh melalui rekaman video singkat bila tersedia.',
        ],
        caption: 'Penyempurnaan biomekanika langkah pada nomor lintasan jalan cepat dan sprint.',
      },
      {
        heading: '2. Lompat Jauh dan Lompat Tinggi',
        body: 'Baik lompat jauh maupun lompat tinggi menekankan rangkaian gerak awalan terukur, tolakan satu kaki yang kuat, sikap melayang untuk melewati jarak atau mistar, dan teknik mendarat aman pada bak pasir atau matras tebal.',
        highlights: [
          'Langkah akhir awalan sedikit dipercepat agar dorongan lepas landas maksimal.',
          'Pada lompat tinggi, arahkan lutut kaki bebas melintasi mistar dengan tenang.',
          'Pastikan matras dan pasir telah diratakan sebelum setiap peserta melompat.',
        ],
        caption: 'Keselarasan awalan dan tolakan satu kaki pada lompat jauh dan lompat tinggi.',
      },
      {
        heading: '3. Tolak Peluru: Ortodoks vs O\'Brien',
        body: 'Siswa menganalisis perbedaan dua gaya lomba utama: gaya menyamping (ortodoks) yang lebih stabil dan mudah dikuasai pemula, serta gaya membelakangi sektor tolakan (O\'Brien) yang memperpanjang lintasan luncur dan menghasilkan daya ledak putaran pinggul lebih besar.',
        highlights: [
          'Ortodoks: cocok untuk memperkuat penguasaan sudut tolakan dan kontrol keseimbangan.',
          'O\'Brien: membutuhkan koordinasi luncuran kaki belakang (glide) dan putaran eksplosif.',
          'Keduanya wajib mematuhi posisi peluru di bawah rahang serta aturan keluar belakang.',
        ],
        caption: 'Perbandingan lintasan tubuh antara gaya ortodoks (menyamping) dan O\'Brien (membelakangi).',
      },
    ],
    concepts: [
      ['Gaya Ortodoks', 'Teknik tolak peluru dengan sikap awal menyamping menghadap arah kiri/kanan sektor.'],
      ['Gaya O\'Brien', 'Teknik tolak peluru modern dengan sikap awal membelakangi sektor untuk dorongan lebih panjang.'],
      ['Jalan Cepat', 'Nomor atletik lintasan dengan aturan satu kaki harus selalu menyentuh permukaan tanah.'],
    ],
    workedExample:
      'Analisis kesalahan umum: bila peluru jatuh terlalu dekat dan rendah, periksa apakah siku kanan turun di bawah garis bahu saat menolak serta apakah pandangan terlalu cepat menunduk ke bawah.',
    reflections: [
      'Gaya tolak peluru mana yang menghasilkan keseimbangan lebih baik bagimu saat ini?',
      'Bagaimana cara meminimalkan ketegangan bahu agar kecepatan sprint tetap stabil hingga finis?',
    ],
    practiceTask:
      'Lakukan pengamatan rekan saat sprint atau tolak peluru lalu tulis 2 hal yang sudah tepat dan 1 saran perbaikan teknis.',
  },
  {
    id: 'pjok_xii_ganjil_bab4',
    subjectName: S,
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Kebugaran & Gaya Hidup Sehat',
    theme: 'Program Mandiri & Kesehatan Mental',
    subtitle: 'Menyusun kebiasaan latihan mandiri guna menjaga jantung, kekuatan, postur, sistem imun, dan mengurangi stres.',
    minutes: 45,
    palette: 'blue',
    motif: 'pjok_health',
    eyebrow: 'PJOK · Kelas XII Ganjil',
    chips: ['Kebugaran', 'Imun & Stres', 'Aktif Teratur'],
    objectives: [
      'Memetakan seluruh komponen kebugaran jasmani mulai dari kardiovaskular hingga koordinasi.',
      'Merancang aktivitas jasmani bermakna secara teratur untuk kesehatan fisik dan mental.',
      'Menjelaskan manfaat olahraga rutin terhadap kontrol berat badan, sistem imun, dan pengelolaan stres.',
    ],
    summary:
      'Menjelang kelulusan, siswa dibekali kesadaran menyusun program latihan mandiri agar tetap bugar, kuat menghadapi tekanan akademik, dan menjaga kualitas kesehatan jangka panjang.',
    sections: [
      {
        heading: '1. Komponen Lengkap Kebugaran Jasmani',
        body: 'Kebugaran jasmani menyeluruh mencakup daya tahan kardiovaskular, kekuatan otot, daya tahan otot, kelenturan, komposisi tubuh, kecepatan, dan koordinasi. Mengenali tiap komponen membantu siswa memilih latihan yang tidak timpang.',
        highlights: [
          'Komposisi tubuh sehat menyeimbangkan massa otot aktif dan lemak esensial.',
          'Daya tahan otot berbeda dengan kekuatan maksimal karena menekankan pengulangan.',
          'Koordinasi tetap terasah bila rutin bermain olahraga maupun aktivitas ritmik.',
        ],
        caption: 'Spektrum lengkap tujuh komponen kebugaran jasmani pelajar SMA.',
      },
      {
        heading: '2. Aktivitas Jasmani Bermakna & Kesehatan Mental',
        body: 'Olahraga teratur memicu pelepasan hormon endorfin yang membantu menurunkan stres menjelang ujian, memperbaiki kualitas tidur, mengontrol berat badan, serta memperkuat daya tahan sistem imun terhadap infeksi ringan.',
        highlights: [
          'Pilih aktivitas yang benar-benar dinikmati agar menjadi kebiasaan jangka panjang.',
          'Berolahraga di luar ruangan pagi hari menambah paparan sinar matahari sehat.',
          'Aktivitas ringan bersama teman juga membangun dukungan sosial positif.',
        ],
        caption: 'Dampak positif gerak aktif terhadap kesehatan jantung, imun, dan penurunan stres.',
      },
      {
        heading: '3. Membangun Rutinitas Mandiri Kelas XII',
        body: 'Di tengah padatnya persiapan kelulusan atau studi lanjut, 25–30 menit latihan terjadwal empat kali seminggu sudah sangat berarti. Kuncinya adalah membuat jadwal sederhana yang realistis dipatuhi.',
        highlights: [
          'Anggap waktu olahraga sama pentingnya seperti jadwal belajar utama.',
          'Siapkan sepatu dan pakaian olahraga malam sebelumnya untuk mengurangi malas.',
          'Catat perubahan fokus belajar sebelum dan sesudah sesi latihan ringan.',
        ],
        caption: 'Strategi menjaga konsistensi aktivitas fisik di tengah jadwal akademik padat.',
      },
    ],
    concepts: [
      ['Komposisi Tubuh', 'Perbandingan antara massa jaringan otot, tulang, air, dan lemak di dalam tubuh.'],
      ['Daya Tahan Otot', 'Kemampuan otot berkontraksi berulang kali dalam jangka waktu lama tanpa cepat lelah.'],
      ['Endorfin', 'Senyawa alami tubuh yang dilepas saat berolahraga dan berperan menimbulkan rasa tenang serta nyaman.'],
    ],
    workedExample:
      'Jadwal anti-stres pekan ujian: sisipkan jalan cepat 20 menit sore hari dan 5 menit peregangan punggung-leher setiap selesai sesi belajar 90 menit.',
    reflections: [
      'Bagaimana perubahan suasana hati dan konsentrasimu pada hari yang diisi olahraga dibanding tanpa gerak?',
      'Aktivitas fisik apa yang paling mungkin terus kamu tekuni setelah lulus SMA?',
    ],
    practiceTask:
      'Susun jadwal rutinitas sehat satu minggu menjelang ujian yang memadukan waktu belajar, olahraga minimal 30 menit, minum cukup air, dan tidur teratur.',
  },

  // --- KELAS XII GENAP (4 buku) ---
  {
    id: 'pjok_xii_genap_bab1',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Rangkaian Senam & Koreografi Ritmik',
    theme: 'Transisi Aman & Evaluasi Gerak',
    subtitle: 'Merancang dan mengevaluasi rangkaian sikap lilin, handstand, meroda, guling, lompat kangkang, serta koreografi irama.',
    minutes: 45,
    palette: 'purple',
    motif: 'pjok_track',
    eyebrow: 'PJOK · Kelas XII Genap',
    chips: ['Meroda & Lilin', 'Koreografi', 'Evaluasi'],
    objectives: [
      'Menganalisis dan merancang rangkaian senam lantai mencakup sikap lilin, handstand, meroda, guling, dan lompat kangkang.',
      'Menyusun koreografi gerak ritmik memadukan langkah kaki, ayunan lengan, ketepatan irama, dan daya tahan.',
      'Mengevaluasi keamanan, keluwesan transisi, serta kekompakan penampilan.',
    ],
    summary:
      'Bab ini menantang siswa memadukan kreativitas koreografi dengan penguasaan teknis gerak senam lantai dan aktivitas ritmik secara aman dan estetis.',
    sections: [
      {
        heading: '1. Merancang Rangkaian Senam Lantai',
        body: 'Siswa menyusun alur gerakan senam lantai yang menyambungkan sikap lilin, handstand, meroda, guling depan/belakang, dan lompat kangkang. Penilaian menitikberatkan pada aspek keselamatan, kendali keseimbangan, dan keluwesan transisi antar-gerakan.',
        highlights: [
          'Rencanakan urutan dari gerakan bertempo lambat ke dinamis dan berakhir tenang.',
          'Pertahankan pandangan dan garis lengan lurus saat melakukan gerak meroda.',
          'Selalu terapkan prosedur pemanasan lengkap serta alas matras yang rapat.',
        ],
        caption: 'Integrasi variasi keseimbangan, putaran, dan tumpuan dalam satu alur senam lantai.',
      },
      {
        heading: '2. Penyusunan Koreografi Gerak Ritmik',
        body: 'Koreografi gerak ritmik mengolah kombinasi langkah kaki, variasi ayunan lengan, serta perpindahan formasi mengikuti musik. Ketepatan irama dan daya tahan selama durasi penuh menunjukkan kualitas persiapan tim.',
        highlights: [
          'Pilih lagu berketukan tegas dengan variasi bagian pembuka, inti, dan penutup.',
          'Sertakan perubahan pola lantai minimal dua kali agar visual tetap dinamis.',
          'Latih transisi hitungan agar tidak ada jeda kosong yang canggung.',
        ],
        caption: 'Perpaduan ketepatan irama, formasi kelompok, dan stamina koreografi ritmik.',
      },
      {
        heading: '3. Rubrik Evaluasi Mandiri dan Sejawat',
        body: 'Kemampuan mengevaluasi gerak sendiri dan rekan melatih ketajaman analisis teknis. Fokuskan ulasan pada kestabilan pendaratan, keserempakan tempo, dan aspek keselamatan sepanjang durasi tampil.',
        highlights: [
          'Catat momen transisi yang paling halus dan bagian yang masih terburu-buru.',
          'Sampaikan umpan balik dengan bahasa membangun dan spesifik.',
          'Gunakan hasil evaluasi untuk penyempurnaan penampilan akhir.',
        ],
        caption: 'Pendekatan evaluasi objektif atas keselamatan, transisi, tempo, dan stamina.',
      },
    ],
    concepts: [
      ['Sikap Lilin', 'Gerak keseimbangan bertumpu pada punggung atas/bahu dengan kedua tungkai lurus vertikal ke atas.'],
      ['Meroda', 'Gerakan memutar tubuh menyamping seperti roda dengan tumpuan bergantian tangan dan kaki.'],
      ['Koreografi Ritmik', 'Rancangan urutan gerak langkah, lengan, dan pola lantai yang selaras dengan musik.'],
    ],
    workedExample:
      'Format penilaian teman sejawat: skor 1–4 untuk (a) keamanan dan pemanasan, (b) keluwesan transisi antar gerak, (c) ketepatan irama musik, dan (d) daya tahan sampai penutup.',
    reflections: [
      'Transisi mana dalam rangkaian senam lantai yang paling membutuhkan kendali otot inti?',
      'Bagaimana cara menyatukan perbedaan kecepatan gerak antaranggota kelompok saat menyusun koreografi?',
    ],
    practiceTask:
      'Rancang naskah koreografi gerak ritmik 2 menit atau denah rangkaian 5 gerak senam lantai lengkap dengan urutan hitungan dan catatan keselamatan.',
  },
  {
    id: 'pjok_xii_genap_bab2',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Aktivitas Air & Keselamatan Perairan',
    theme: 'Empat Gaya & Penyelamatan Diri',
    subtitle: 'Penyempurnaan gaya bebas, dada, punggung, dan kupu-kupu, taktik estafet, serta pertolongan pertama korban tenggelam.',
    minutes: 50,
    palette: 'cyan',
    motif: 'pjok_track',
    eyebrow: 'PJOK · Kelas XII Genap',
    chips: ['4 Gaya Renang', 'Estafet Air', 'Penyelamatan'],
    objectives: [
      'Menyempurnakan teknik empat gaya renang termasuk dasar gaya kupu-kupu serta taktik estafet air.',
      'Menjelaskan prosedur dasar pertolongan pertama di lingkungan perairan.',
      'Memahami prinsip penyelamatan korban tenggelam yang aman bagi penolong maupun korban.',
    ],
    summary:
      'Tingkat akhir aktivitas air memadukan penguasaan lanjutan empat gaya renang dengan literasi keselamatan perairan agar siswa mampu mencegah dan merespons keadaan darurat secara tepat.',
    sections: [
      {
        heading: '1. Keterampilan Renang Lanjutan dan Estafet',
        body: 'Siswa menyempurnakan koordinasi empat gaya renang: gaya bebas, gaya dada, gaya punggung, dan pengenalan gaya kupu-kupu dengan gerak gelombang tubuh (undulasi) serta tendangan lumba-lumba. Keterampilan ini juga diterapkan dalam permainan air dan renang estafet.',
        highlights: [
          'Gaya kupu-kupu menuntut ritme ayunan dua lengan simetris dan dua tendangan kaki.',
          'Pada renang estafet, perenang berikutnya baru boleh melompat saat rekan menyentuh dinding.',
          'Jaga teknik streamline saat keluar dari dorongan dinding kolam.',
        ],
        caption: 'Penguasaan lanjutan empat gaya renang termasuk ritme undulasi kupu-kupu dan estafet.',
      },
      {
        heading: '2. Prinsip Aman Menolong Korban Tenggelam',
        body: 'Aturan emas penyelamatan adalah keselamatan penolong tetap nomor satu. Prioritaskan cara meraih dari tepi kolam (reach) atau melempar alat apung (throw) sebelum mempertimbangkan masuk ke air, serta hindari pendekatan langsung tanpa alat jika tidak terlatih.',
        highlights: [
          'Segera panggil petugas penjaga kolam atau bantuan medis darurat.',
          'Gunakan galah, handuk panjang, atau pelampung lempar agar korban tidak menarik penolong.',
          'Tenangkan korban dengan instruksi suara yang jelas dan singkat.',
        ],
        caption: 'Urutan prioritas keselamatan perairan: panggil bantuan → jangkau/lempar pelampung.',
      },
      {
        heading: '3. Prosedur Dasar Pertolongan Pertama',
        body: 'Setelah korban berada aman di darat, periksa kesadaran dan jalur napas. Bila korban sadar namun terbatuk air, baringkan miring stabil dan hangatkan tubuhnya; jika tidak bernapas normal, segera aktifkan layanan gawat darurat dan beri pertolongan sesuai protokol yang telah dilatih tenaga medis.',
        highlights: [
          'Jauhkan kerumunan agar korban mendapat aliran udara bebas.',
          'Selimuti korban dengan handuk kering untuk mencegah hipotermia.',
          'Kenali rambu kedalaman air dan arus balik sebelum beraktivitas di laut atau sungai.',
        ],
        caption: 'Langkah awal pertolongan pertama seusai mengevakuasi korban dari air.',
      },
    ],
    concepts: [
      ['Gaya Kupu-Kupu', 'Gaya renang simetris yang memadukan ayunan kedua lengan serentak dan tendangan lumba-lumba.'],
      ['Reach & Throw', 'Prinsip menolong korban dengan menjangkau memakai benda panjang atau melempar pelampung dari tepi.'],
      ['Hipotermia', 'Kondisi turunnya suhu inti tubuh secara berbahaya akibat paparan air dingin terlalu lama.'],
    ],
    workedExample:
      'Simulasi tepi kolam: bila teman terlihat panik di air dalam, segera lempar pelampung bertali ke depannya sambil berteriak memanggil guru atau penjaga kolam, tanpa langsung melompat tanpa pelampung.',
    reflections: [
      'Mengapa menolong korban tenggelam secara gegabah dengan berenang langsung sangat berisiko bagi penolong?',
      'Keterampilan apa yang membedakan perenang rekreasi biasa dengan perenang yang sadar keselamatan?',
    ],
    practiceTask:
      'Buat kartu saku 5 langkah aman menghadapi kondisi darurat di kolam renang, sungai, atau pantai.',
  },
  {
    id: 'pjok_xii_genap_bab3',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Perancangan Program Kebugaran (FITT)',
    theme: 'Kesehatan, Keterampilan & Mandiri',
    subtitle: 'Merancang, mempraktikkan, dan mengevaluasi latihan pribadi menggunakan prinsip frekuensi, intensitas, waktu, dan tipe.',
    minutes: 50,
    palette: 'blue',
    motif: 'pjok_health',
    eyebrow: 'PJOK · Kelas XII Genap',
    chips: ['Prinsip FITT', 'Power & Agility', 'Program Pribadi'],
    objectives: [
      'Membedakan komponen kebugaran terkait kesehatan dan enam komponen terkait keterampilan.',
      'Menerapkan prinsip FITT (Frekuensi, Intensitas, Waktu, Tipe) dalam perancangan latihan pribadi.',
      'Mengevaluasi perkembangan kebugaran untuk mencegah risiko penyakit tidak menular.',
    ],
    summary:
      'Bab ini membekali siswa keterampilan merancang program latihan mandiri berbasis prinsip FITT agar siap memelihara kesehatan jangka panjang selepas lulus sekolah.',
    sections: [
      {
        heading: '1. Komponen Kesehatan dan Keterampilan Lengkap',
        body: 'Kebugaran kesehatan mencakup kardiovaskular, kekuatan otot, daya tahan otot, kelenturan (flexibility), dan komposisi tubuh. Adapun kebugaran keterampilan mencakup kecepatan (speed), kelincahan (agility), keseimbangan (balance), koordinasi, daya ledak (power), dan waktu reaksi.',
        highlights: [
          'Power menggabungkan kekuatan dan kecepatan sekaligus, penting pada lompat dan smash.',
          'Waktu reaksi melatih respons cepat tubuh menerima rangsangan visual atau bunyi.',
          'Kelima komponen kesehatan menjadi benteng utama mencegah penyakit tidak menular.',
        ],
        caption: 'Pemetaan utuh 5 komponen kesehatan dan 6 komponen keterampilan kebugaran jasmani.',
      },
      {
        heading: '2. Prinsip FITT dalam Program Mandiri',
        body: 'Program yang terukur diatur lewat empat variabel FITT: Frekuensi (seberapa sering per minggu), Intensitas (seberapa berat beban/denyut nadi), Time/Waktu (durasi latihan), dan Tipe (jenis aktivitas seperti aerobik, kekuatan, atau kelenturan).',
        highlights: [
          'Frekuensi ideal pemula: 3–5 kali seminggu dengan hari pemulihan.',
          'Intensitas sedang ditandai detak jantung meningkat namun masih sanggup berbicara kalimat pendek.',
          'Variasikan tipe latihan agar tidak bosan dan mengurangi cedera berulang.',
        ],
        caption: 'Empat tuas kendali program latihan pribadi: Frekuensi, Intensitas, Time, dan Tipe.',
      },
      {
        heading: '3. Evaluasi dan Pencegahan Penyakit Tidak Menular',
        body: 'Program latihan selalu dievaluasi setiap 4 minggu melalui catatan daya tahan, kekuatan, dan kenyamanan tidur. Rutinitas fisik ini terbukti menekan risiko hipertensi, diabetes tipe 2, dan gangguan jantung di usia dewasa.',
        highlights: [
          'Naikkan beban secara bertahap tidak lebih dari sekitar 10% per minggu.',
          'Sesuaikan jadwal saat sedang sakit ringan atau kurang tidur.',
          'Gabungkan latihan fisik dengan pola makan seimbang dan manajemen stres.',
        ],
        caption: 'Siklus evaluasi empat mingguan guna menjaga keberlanjutan hidup sehat.',
      },
    ],
    concepts: [
      ['FITT', 'Singkatan Frequency (frekuensi), Intensity (intensitas), Time (durasi), dan Type (jenis latihan).'],
      ['Power (Daya Ledak)', 'Kemampuan otot mengerahkan kekuatan maksimal dalam waktu sesingkat mungkin.'],
      ['Waktu Reaksi', 'Jeda waktu antara munculnya rangsangan dan awal respons gerak tubuh.'],
    ],
    workedExample:
      'Contoh FITT daya tahan: F = 3x/minggu, I = intensitas sedang (joging santai-sedang), T = 30 menit per sesi, T = latihan aerobik joging atau bersepeda.',
    reflections: [
      'Variabel FITT mana yang paling sering gagal dijaga saat seseorang baru mulai berolahraga?',
      'Bagaimana caramu menyesuaikan program ketika menghadapi minggu padat ujian?',
    ],
    practiceTask:
      'Susun dokumen program kebugaran pribadi 4 minggu menggunakan tabel FITT lengkap dengan target komponen kesehatan dan keterampilan yang ingin ditingkatkan.',
  },
  {
    id: 'pjok_xii_genap_bab4',
    subjectName: S,
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Kesehatan Reproduksi & Pola Hidup Sehat',
    theme: 'IMS, Anti-NAPZA & Ketahanan Diri',
    subtitle: 'Bekal dewasa muda memahami pencegahan PMS/IMS, HIV/AIDS, konsekuensi NAPZA, serta ketahanan diri dalam pergaulan.',
    minutes: 45,
    palette: 'rose',
    motif: 'pjok_health',
    eyebrow: 'PJOK · Kelas XII Genap',
    chips: ['PMS & HIV/AIDS', 'Anti-NAPZA', 'Ketahanan Diri'],
    objectives: [
      'Memahami kesehatan reproduksi remaja serta langkah pencegahan PMS/IMS dan HIV/AIDS.',
      'Menganalisis dampak fisik, psikologis, maupun konsekuensi hukum penyalahgunaan NAPZA.',
      'Membangun ketahanan diri dan batas sehat menghadapi tekanan pergaulan bebas.',
    ],
    summary:
      'Sebagai penutup pembelajaran PJOK SMA, bab ini membekali siswa pengetahuan kesehatan reproduksi, pencegahan penyakit menular seksual, serta pemahaman hukum dan bahaya NAPZA demi masa depan yang bertanggung jawab.',
    sections: [
      {
        heading: '1. Pencegahan PMS/IMS dan HIV/AIDS',
        body: 'Kesehatan reproduksi remaja berkaitan erat dengan pemahaman tubuh, kebersihan organ reproduksi, bahaya pergaulan bebas, serta pencegahan Infeksi Menular Seksual (IMS/PMS) dan HIV/AIDS. Sikap bertanggung jawab melindungi masa depan diri dan keluarga kelak.',
        highlights: [
          'Kenali bahwa banyak IMS pada tahap awal dapat tidak memunculkan gejala jelas.',
          'Jaga kebersihan pribadi serta cari konsultasi medis resmi bila ada keluhan kesehatan.',
          'Hindari hubungan berisiko dan selalu hormati batas tubuh diri sendiri serta orang lain.',
        ],
        caption: 'Literasi kesehatan reproduksi sebagai pelindung masa depan remaja menuju dewasa muda.',
      },
      {
        heading: '2. Dampak Fisik, Psikologis, dan Hukum NAPZA',
        body: 'Penyalahgunaan narkotika, psikotropika, dan zat adiktif (NAPZA) merusak fungsi otak dan organ vital (dampak fisik), memicu kecemasan, depresi, dan hilangnya kendali diri (dampak psikologis), serta berujung pada sanksi pidana serius sesuai peraturan hukum yang berlaku (konsekuensi hukum).',
        highlights: [
          'Kecanduan mengubah sistem penghargaan otak sehingga sulit berhenti tanpa rehabilitasi.',
          'Catatan hukum penyalahgunaan zat dapat menghambat pendidikan dan karier.',
          'Laporkan peredaran berbahaya di sekitar kepada orang dewasa atau pihak berwenang.',
        ],
        caption: 'Tiga dimensi bahaya penyalahgunaan NAPZA: fisik, psikologis, dan konsekuensi hukum.',
      },
      {
        heading: '3. Membangun Ketahanan Diri dalam Pergaulan',
        body: 'Memasuki dunia kampus maupun kerja, siswa akan bertemu beragam lingkungan sosial. Ketahanan diri dibangun lewat prinsip nilai yang jelas, kemampuan komunikasi asertif menolak ajakan negatif, memilih komunitas positif, dan berani berkonsultasi dengan orang tepercaya.',
        highlights: [
          'Rencanakan tujuan jangka panjang agar keputusan harian tetap terarah.',
          'Pelajari cara keluar dari situasi pergaulan tidak aman tanpa ragu.',
          'Dukungan keluarga, sahabat baik, dan guru menjadi jaring pengaman berharga.',
        ],
        caption: 'Empat pilar ketahanan diri pelajar saat memasuki kehidupan pasca-SMA.',
      },
    ],
    concepts: [
      ['PMS / IMS', 'Penyakit atau Infeksi Menular Seksual yang berpindah melalui kontak berisiko.'],
      ['Konsekuensi Hukum NAPZA', 'Sanksi pidana dan dampak administratif bagi penyalahgunaan maupun peredaran zat terlarang.'],
      ['Ketahanan Diri', 'Kemampuan menjaga prinsip sehat dan menolak tekanan pergaulan yang merugikan masa depan.'],
    ],
    workedExample:
      'Latihan keputusan: jika kamu diajak menghadiri pesta tanpa pengawasan yang berpotensi melibatkan zat terlarang, siapkan alasan keluar langsung, hubungi orang tua atau teman aman, dan tinggalkan lokasi lebih awal.',
    reflections: [
      'Prinsip hidup apa yang paling kuat menjaga kamu tetap membuat keputusan sehat saat jauh dari pengawasan?',
      'Bagaimana peran lingkungan pertemanan dalam menentukan pilihan masa depan seseorang?',
    ],
    practiceTask:
      'Tulislah komitmen pribadi satu paragraf mengenai gaya hidup sehat, bebas NAPZA, dan penghormatan terhadap kesehatan diri setelah lulus dari SMAN 2 Buay Bahuga.',
  },
]);
