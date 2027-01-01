import { buildCuratedBooks } from './curatedBookBuilder';

export const MATEMATIKA_LANJUT_BOOKS = buildCuratedBooks([
  // === KELAS XI GANJIL (4 buku) ===
  {
    id: 'matlan_xi_ganjil_bab1',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Polinomial (Suku Banyak)',
    theme: 'Operasi, Metode Horner, Teorema Sisa, dan Teorema Faktor',
    subtitle: 'Menguasai struktur dan pembagian polinomial berderajat tinggi',
    palette: 'indigo',
    motif: 'math_algebra',
    eyebrow: 'MAT. LANJUT XI · GANJIL',
    chips: ['Metode Horner', 'Teorema Sisa', 'Teorema Faktor'],
    minutes: 55,
    objectives: [
      'Mengidentifikasi derajat, koefisien, dan bentuk umum polinomial.',
      'Melakukan pembagian polinomial dengan cara bersusun maupun skema Horner.',
      'Menerapkan teorema sisa dan teorema faktor untuk menentukan akar rasional.',
    ],
    summary:
      'Polinomial memperluas fungsi kuadrat ke pangkat bulat non-negatif lebih tinggi. Bab ini mengupas operasi aljabar, pembagian bersusun dan metode Horner yang cepat, serta teorema sisa dan faktor.',
    sections: [
      {
        heading: '1. Bentuk Umum dan Operasi Aljabar',
        body: 'Polinomial berderajat n berbentuk P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀ dengan aₙ ≠ 0 dan pangkat berupa bilangan bulat tak negatif. Penjumlahan dan pengurangan dilakukan pada suku sejenis, sedangkan perkalian menggunakan sifat distributif. Dua polinomial identik bila semua koefisien berpangkat sama bernilai sama.',
        highlights: [
          'Pangkat variabel wajib bilangan cacah (0, 1, 2, ...).',
          'Derajat adalah pangkat tertinggi dengan koefisien bukan nol.',
          'Identitas polinomial: koefisien pangkat sejenis pasti sama.',
        ],
        caption: 'Anatomi suku, koefisien utama, derajat, dan konstanta polinomial.',
      },
      {
        heading: '2. Pembagian Bersusun & Metode Horner',
        body: 'Untuk membagi P(x) dengan (x − k), metode bersusun tetap dapat dipakai tetapi skema Horner jauh lebih ringkas dan minim salah hitung. Tuliskan seluruh koefisien dari derajat tertinggi (beri 0 bila ada suku hilang), lalu lakukan pola turun-kali-tambah secara beruntun hingga angka terakhir menjadi sisa pembagian S.',
        highlights: [
          'Wajib tulis 0 untuk pangkat yang tidak muncul.',
          'Angka terakhir pada bagan Horner adalah sisa bagi P(k).',
          'Sisa deretan kiri adalah koefisien hasil bagi H(x).',
        ],
        caption: 'Skema Horner mempercepat pembagian suku banyak dibanding cara bersusun.',
      },
      {
        heading: '3. Teorema Sisa dan Teorema Faktor',
        body: 'Teorema Sisa menyatakan: sisa pembagian P(x) oleh (x − k) sama dengan P(k), dan oleh (ax + b) sama dengan P(−b/a). Teorema Faktor menyatakan: (x − k) adalah faktor dari P(x) jika dan hanya jika sisa P(k) = 0. Prinsip ini menjadi kunci utama memfaktorkan persamaan pangkat tiga atau lebih.',
        highlights: [
          'Sisa bagi P(x) oleh (x − k) langsung = P(k).',
          'Faktor ⇔ sisa pembagian tepat nol (P(k) = 0).',
          'Uji faktor rasional dari pembagi konstanta a₀.',
        ],
        caption: 'Hubungan langsung antara nilai P(k), sisa pembagian, dan faktorisasi.',
      },
    ],
    concepts: [
      ['Derajat Polinomial', 'Pangkat tertinggi variabel x dalam suatu suku banyak.'],
      ['Skema Horner', 'Teknik tabel cepat untuk menghitung nilai dan pembagian polinomial.'],
      ['Teorema Sisa', 'Nilai sisa bagi P(x) oleh (x − k) tepat sama dengan P(k).'],
      ['Teorema Faktor', '(x − k) merupakan faktor P(x) jika dan hanya jika P(k) = 0.'],
    ],
    workedExample:
      'Tentukan sisa pembagian P(x) = x³ − 2x² + 5x − 4 oleh (x − 2).\nMenurut Teorema Sisa:\nP(2) = 2³ − 2(2²) + 5(2) − 4 = 8 − 8 + 10 − 4 = 6.\nJadi sisanya adalah 6 (berarti (x − 2) bukan faktor dari P(x)).',
    reflections: [
      'Mengapa pada skema Horner suku yang hilang wajib diisi koefisien 0?',
      'Bagaimana metode pembagian membantu mengecek apakah akar x = 1 merupakan solusi persamaan kubik?',
    ],
    practiceTask:
      'Faktorkan secara lengkap polinomial P(x) = x³ − 6x² + 11x − 6 menggunakan teorema faktor dan bagan Horner hingga ditemukan ketiga akarnya.',
  },
  {
    id: 'matlan_xi_ganjil_bab2',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Matriks',
    theme: 'Operasi Aljabar, Determinan, dan Invers Matriks Persegi',
    subtitle: 'Menata dan mengolah susunan bilangan baris-kolom secara presisi',
    palette: 'blue',
    motif: 'math_algebra',
    eyebrow: 'MAT. LANJUT XI · GANJIL',
    chips: ['Operasi Matriks', 'Determinan', 'Invers A⁻¹'],
    minutes: 55,
    objectives: [
      'Memahami jenis matriks, kesamaan dua matriks, serta transpos.',
      'Melakukan penjumlahan, pengurangan, perkalian skalar, dan perkalian antarmatriks.',
      'Menghitung determinan dan invers matriks persegi ordo 2×2 dan 3×3.',
    ],
    summary:
      'Matriks adalah susunan bilangan berbentuk persegi panjang yang dikelola per baris dan kolom—fondasi utama pemrograman grafis, kecerdasan artifisial, dan sistem persamaan linear skala besar.',
    sections: [
      {
        heading: '1. Konsep Dasar dan Kesamaan Matriks',
        body: 'Ordo matriks ditulis m × n (m baris, n kolom). Jenis pentingnya meliputi matriks baris, kolom, persegi, diagonal, identitas (I), nol, dan transpos (Aᵀ). Dua matriks A dan B dikatakan sama apabila memiliki ordo yang persis sama dan seluruh elemen yang seletak bernilai sama.',
        highlights: [
          'Ordo selalu dibaca baris × kolom (m × n).',
          'Matriks identitas I memiliki angka 1 pada diagonal utama.',
          'Transpos Aᵀ menukar baris menjadi kolom.',
        ],
        caption: 'Struktur elemen baris-kolom dan contoh transpos matriks.',
      },
      {
        heading: '2. Operasi dan Perkalian Antarmatriks',
        body: 'Penjumlahan dan pengurangan hanya dapat dilakukan jika ordonya sama. Perkalian skalar mengalikan setiap elemen dengan bilangan tersebut. Untuk perkalian antarmatriks A(m×p) · B(p×n), banyak kolom A wajib sama dengan banyak baris B; hasilnya berordo m × n. Ingat: perkalian matriks umumnya tidak komutatif (A·B ≠ B·A).',
        highlights: [
          'Syarat kali A·B: kolom A = baris B.',
          'Gunakan pola "baris kali kolom" secara teratur.',
          'Tidak komutatif: A·B umumnya berbeda dengan B·A.',
        ],
        caption: 'Skema perkalian baris matriks pertama dengan kolom matriks kedua.',
      },
      {
        heading: '3. Determinan dan Invers Matriks',
        body: 'Untuk matriks persegi A = [[a, b], [c, d]], determinannya det(A) = ad − bc. Matriks singular (det(A) = 0) tidak mempunyai invers. Jika det(A) ≠ 0, inversnya adalah A⁻¹ = (1/(ad − bc)) · [[d, −b], [−c, a]], dan berlaku A · A⁻¹ = A⁻¹ · A = I. Invers juga dapat dipakai menyelesaikan SPL: AX = B → X = A⁻¹B.',
        highlights: [
          'det(A) = ad − bc untuk ordo 2×2.',
          'det(A) = 0 → matriks singular (tak punya invers).',
          'Tukar a–d dan negasikan b–c untuk membentuk adjoin 2×2.',
        ],
        caption: 'Rumus cepat determinan dan invers matriks persegi ordo 2×2.',
      },
    ],
    concepts: [
      ['Ordo (m × n)', 'Ukuran matriks yang menyatakan banyak baris (m) dan kolom (n).'],
      ['Transpos (Aᵀ)', 'Matriks hasil menukar seluruh baris menjadi kolom.'],
      ['Determinan', 'Skalar penentu sifat matriks persegi (det(A) = ad − bc untuk 2×2).'],
      ['Matriks Singular', 'Matriks persegi dengan determinan nol sehingga tidak memiliki invers.'],
    ],
    workedExample:
      'Diketahui A = [[4, 3], [2, 2]]. Hitung det(A) dan A⁻¹!\n• det(A) = (4)(2) − (3)(2) = 8 − 6 = 2.\n• A⁻¹ = (1/2) [[2, −3], [−2, 4]] = [[1, −1,5], [−1, 2]].\nCek: A · A⁻¹ = [[1, 0], [0, 1]].',
    reflections: [
      'Mengapa perkalian matriks tidak bersifat komutatif seperti bilangan biasa?',
      'Di aplikasi digital apa saja (misal filter foto atau gim 3D) matriks digunakan?',
    ],
    practiceTask:
      'Selesaikan SPLDV 2x + y = 7 dan x + 3y = 11 menggunakan metode invers matriks AX = B, lalu buktikan hasilnya dengan substitusi biasa.',
  },
  {
    id: 'matlan_xi_ganjil_bab3',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Transformasi Geometri',
    theme: 'Translasi, Refleksi, Rotasi, Dilatasi, dan Matriksnya',
    subtitle: 'Menghubungkan geometri bidang Kartesius dengan perkalian matriks',
    palette: 'purple',
    motif: 'math_geometry',
    eyebrow: 'MAT. LANJUT XI · GANJIL',
    chips: ['Matriks 2×2', 'Rotasi', 'Komposisi'],
    minutes: 50,
    objectives: [
      'Memodelkan translasi, refleksi, rotasi, dan dilatasi dalam notasi matriks.',
      'Menghitung bayangan titik dan garis akibat transformasi geometri.',
      'Menyusun matriks tunggal dari komposisi dua transformasi.',
    ],
    summary:
      'Bab ini mengintegrasikan geometri koordinat dengan aljabar matriks sehingga setiap pergeseran, pencerminan, perputaran, dan penskalaan dapat dihitung seragam dan elegan.',
    sections: [
      {
        heading: '1. Translasi dan Refleksi Berbasis Koordinat',
        body: 'Translasi oleh vektor (a, b) memetakan (x, y) → (x + a, y + b) menggunakan penjumlahan matriks kolom. Refleksi terhadap garis khusus dapat diwakili matriks 2×2: sumbu-X [[1,0],[0,−1]], sumbu-Y [[−1,0],[0,1]], garis y = x [[0,1],[1,0]], dan garis y = −x [[0,−1],[−1,0]].',
        highlights: [
          'Translasi menggunakan penjumlahan matriks kolom.',
          'Refleksi sumbu-X mengubah y → −y.',
          'Refleksi y = x menukar posisi x dan y.',
        ],
        caption: 'Pemetaan titik asal ke bayangan melalui penjumlahan dan matriks refleksi.',
      },
      {
        heading: '2. Rotasi dan Dilatasi',
        body: 'Rotasi sebesar sudut θ berlawanan arah jarum jam terhadap pusat O(0, 0) diwakili matriks [[cos θ, −sin θ], [sin θ, cos θ]]. Sementara dilatasi dengan faktor skala k berpusat di O(0, 0) menggunakan matriks [[k, 0], [0, k]]. Determinan matriks transformasi menyatakan faktor perubahan luas bayangan.',
        highlights: [
          'Rotasi 90° berlawanan jarum jam: (x, y) → (−y, x).',
          'Dilatasi pusat O faktor k: (x, y) → (kx, ky).',
          'Luas bayangan = |det(M)| × Luas awal.',
        ],
        caption: 'Perubahan sudut rotasi dan faktor skala dilatasi sebagai matriks 2×2.',
      },
      {
        heading: '3. Komposisi Transformasi',
        body: 'Jika sebuah titik mengalami transformasi T₁ dilanjutkan oleh transformasi T₂, maka matriks komposisinya adalah M = M₂ · M₁ (hati-hati urutan penulisannya terbalik dari urutan pelaksanaan!). Perhitungan ini menghemat banyak langkah saat mencari bayangan suatu kurva.',
        highlights: [
          'T₁ dulu baru T₂ → kalikan M₂ di sebelah kiri M₁.',
          'Urutan matriks sangat memengaruhi hasil akhir.',
          'Bayangan garis diperoleh dengan menyubstitusikan x, y dalam x′, y′.',
        ],
        caption: 'Komposisi T₂ ∘ T₁ menyatukan dua gerak geometri menjadi satu matriks.',
      },
    ],
    concepts: [
      ['Matriks Transformasi', 'Matriks 2×2 yang mengalikan vektor titik untuk menghasilkan bayangan.'],
      ['Rotasi (θ)', 'Perputaran titik sebesar sudut θ terhadap titik pusat putar.'],
      ['Faktor Luas', 'Nilai mutlak determinan |det(M)| yang mengalikan luas bangun awal.'],
      ['Komposisi T₂ ∘ T₁', 'Pelaksanaan T₁ terlebih dahulu diikuti T₂ pada hasilnya.'],
    ],
    workedExample:
      'Titik A(3, 1) diputar 90° berlawanan arah jarum jam terhadap O(0, 0), lalu dicerminkan terhadap sumbu-X.\n• Rotasi 90°: M₁ = [[0, −1], [1, 0]] → (3, 1) → (−1, 3).\n• Refleksi sumbu-X: M₂ = [[1, 0], [0, −1]] → (−1, 3) → (−1, −3).\nCek komposisi: M₂·M₁ = [[0, −1], [−1, 0]] × [3, 1]ᵀ = [−1, −3]ᵀ.',
    reflections: [
      'Mengapa pada komposisi T₂ ∘ T₁ matriks M₂ berada di sebelah kiri M₁?',
      'Bagaimana faktor skala k = 3 mengubah luas segitiga? Berapa kali lipat?',
    ],
    practiceTask:
      'Ambil segitiga dengan titik sudut (1,1), (4,1), dan (1,3). Hitung bayangannya setelah dilatasi k = 2 diikuti rotasi 180°, lalu bandingkan luas awal dan luas bayangannya!',
  },
  {
    id: 'matlan_xi_ganjil_bab4',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XI',
    semester: 'Ganjil',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Bilangan Kompleks',
    theme: 'Kartesius, Polar, Eksponen, Konjugat, dan Modulus',
    subtitle: 'Memperluas sistem bilangan dengan satuan imajiner i = √(−1)',
    palette: 'cyan',
    motif: 'math_algebra',
    eyebrow: 'MAT. LANJUT XI · GANJIL',
    chips: ['a + bi', 'Modulus |z|', 'Bentuk Polar'],
    minutes: 55,
    objectives: [
      'Memahami konsep bilangan imajiner i² = −1 dan bentuk kartesius z = a + bi.',
      'Menyajikan bilangan kompleks dalam bentuk kartesius, polar, dan eksponen.',
      'Menghitung operasi aritmetika, konjugat, modulus, dan argumen.',
    ],
    summary:
      'Saat menyelesaikan x² + 1 = 0, bilangan real tidak lagi cukup. Bilangan kompleks z = a + bi membuka pintu menuju analisis listrik arus bolak-balik (AC), pengolahan sinyal, hingga mekanika kuantum.',
    sections: [
      {
        heading: '1. Bentuk Kartesius dan Operasi Aritmetika',
        body: 'Bilangan imajiner didefinisikan oleh i = √(−1) sehingga i² = −1. Bilangan kompleks berbentuk z = a + bi, dengan a bagian real (Re(z)) dan b bagian imajiner (Im(z)). Penjumlahan dan pengurangan dilakukan per komponen real dan imajiner, sedangkan perkalian memakai aturan distributif dengan mengganti i² = −1.',
        highlights: [
          'Aturan emas: i² = −1, i³ = −i, i⁴ = 1.',
          'Pembagian bilangan kompleks dirasionalkan memakai konjugat.',
          'Bidang Argand: sumbu-x (Real), sumbu-y (Imajiner).',
        ],
        caption: 'Representasi titik z = a + bi pada bidang kompleks (Argand).',
      },
      {
        heading: '2. Konjugat, Modulus, dan Argumen',
        body: 'Konjugat dari z = a + bi adalah z̄ = a − bi (cermin terhadap sumbu real). Modulus (panjang vektor dari titik asal) adalah r = |z| = √(a² + b²). Sudut arah θ dari sumbu real positif disebut argumen utama (tan θ = b/a, sesuaikan kuadrannya!).',
        highlights: [
          'Konjugat: z̄ = a − bi; hasil kali z · z̄ = a² + b² (real!).',
          'Modulus: |z| = √(a² + b²).',
          'Argumen θ harus disesuaikan dengan kuadran titik (a, b).',
        ],
        caption: 'Geometri konjugat, modulus |z|, dan sudut argumen θ pada bidang kompleks.',
      },
      {
        heading: '3. Bentuk Polar dan Eksponen',
        body: 'Selain kartesius (a + bi), bilangan kompleks dapat ditulis dalam bentuk polar z = r(cos θ + i sin θ) atau bentuk eksponen Euler z = r · e^(iθ). Kedua bentuk ini membuat perkalian dan pemangkatan bilangan kompleks menjadi sangat cepat.',
        highlights: [
          'Bentuk polar: z = r(cos θ + i sin θ).',
          'Bentuk Euler: z = r · e^(iθ).',
          'Saat dikalikan, modulus dikalikan dan sudut dijumlahkan.',
        ],
        caption: 'Tiga wajah bilangan kompleks: Kartesius, Polar, dan Eksponen Euler.',
      },
    ],
    concepts: [
      ['Satuan Imajiner (i)', 'Bilangan khusus yang memenuhi i² = −1.'],
      ['Konjugat (z̄)', 'Pasangan z = a + bi dengan tanda bagian imajiner berlawanan (a − bi).'],
      ['Modulus |z|', 'Jarak titik z ke titik asal: √(a² + b²).'],
      ['Argumen (θ)', 'Sudut arah vektor kompleks terhadap sumbu real positif.'],
    ],
    workedExample:
      'Diketahui z = 1 + i√3. Tentukan modulus, argumen, dan bentuk polarnya!\n• Modulus: r = √(1² + (√3)²) = √(1 + 3) = 2.\n• Karena di kuadran I dan tan θ = √3/1 = √3 → θ = 60° (π/3).\n• Bentuk polar: z = 2(cos 60° + i sin 60°) = 2 · e^(iπ/3).',
    reflections: [
      'Mengapa perkalian z dengan konjugatnya z̄ selalu menghasilkan bilangan real non-negatif?',
      'Bagaimana bentuk polar memudahkan perhitungan z¹⁰ dibanding mengalikan kartesius 10 kali?',
    ],
    practiceTask:
      'Hitunglah (2 + 3i) + (4 − i), (2 + 3i)(1 − 2i), serta tentukan konjugat dan modulus dari z = 3 − 4i.',
  },

  // === KELAS XI GENAP (4 buku) ===
  {
    id: 'matlan_xi_genap_bab1',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Fungsi Trigonometri',
    theme: 'Lingkaran Satuan, Identitas, Aturan Sinus/Cosinus, dan Grafik',
    subtitle: 'Memperluas rasio trigonometri menuju analisis gelombang periodik',
    palette: 'teal',
    motif: 'math_geometry',
    eyebrow: 'MAT. LANJUT XI · GENAP',
    chips: ['Lingkaran Satuan', 'Identitas', 'Gelombang Sin'],
    minutes: 55,
    objectives: [
      'Menentukan nilai perbandingan trigonometri di berbagai kuadran lewat lingkaran satuan.',
      'Membuktikan dan menyederhanakan ekspresi memakai identitas trigonometri.',
      'Menggambar grafik sinus, cosinus, dan tangen beserta amplitudo, periode, dan fasenya.',
    ],
    summary:
      'Bab ini menghubungkan rasio segitiga dengan lingkaran satuan berjari-jari 1, memperkuat keterampilan identitas trigonometri, aturan sinus/cosinus pada segitiga sembarang, serta analisis grafik fungsi periodik.',
    sections: [
      {
        heading: '1. Lingkaran Satuan dan Kuadran',
        body: 'Pada lingkaran satuan (r = 1), setiap sudut θ menghasilkan koordinat (cos θ, sin θ). Tanda nilai trigonometri mengikuti kuadran: Kuadran I semua positif; Kuadran II sin positif; Kuadran III tan positif; Kuadran IV cos positif. Ini memungkinkan kita menghitung sudut sembarang termasuk sudut negatif dan lebih dari 360°.',
        highlights: [
          'Koordinat lingkaran satuan: x = cos θ, y = sin θ.',
          'Rumus hafalan kuadran: Semua–Sin–Tan–Cos positif.',
          'Identitas utama: sin²θ + cos²θ = 1.',
        ],
        caption: 'Lingkaran satuan menunjukkan tanda trigonometri pada keempat kuadran.',
      },
      {
        heading: '2. Identitas & Aturan Sinus/Cosinus',
        body: 'Identitas penting mencakup jumlah/selisih dua sudut (misal sin(α ± β) = sin α cos β ± cos α sin β) dan sudut rangkap (sin 2α = 2 sin α cos α; cos 2α = cos²α − sin²α). Untuk segitiga sembarang berlaku Aturan Sinus (a/sin A = b/sin B = c/sin C) dan Aturan Cosinus (a² = b² + c² − 2bc cos A).',
        highlights: [
          'Sinus sudut rangkap: sin 2α = 2 sin α cos α.',
          'Aturan Sinus untuk pasangan sisi–sudut berhadapan.',
          'Aturan Cosinus untuk sisi–sudut–sisi (SAS) atau tiga sisi (SSS).',
        ],
        caption: 'Ringkasan identitas kunci dan segitiga sembarang untuk pengukuran jarak.',
      },
      {
        heading: '3. Grafik Fungsi Trigonometri',
        body: 'Fungsi umum y = A sin(kx + φ) + D memiliki amplitudo |A| (simpangan terjauh dari garis tengah), periode T = 360°/|k| (atau 2π/|k|), pergeseran fase −φ/k, dan garis tengah y = D. Analisis grafik ini mendasari studi bunyi, gelombang laut, dan arus bolak-balik.',
        highlights: [
          'Amplitudo = |A| (tinggi gelombang dari sumbu tengah).',
          'Periode = 360°/|k| (panjang satu siklus penuh).',
          'Grafik tangen memiliki asimtot tegak di kelipatan ganjil 90°.',
        ],
        caption: 'Komponen amplitudo, periode, dan pergeseran fase pada kurva sinus.',
      },
    ],
    concepts: [
      ['Lingkaran Satuan', 'Lingkaran berjari-jari 1 berpusat di O dengan titik (cos θ, sin θ).'],
      ['Amplitudo', 'Simpangan vertikal maksimum gelombang dari garis kesetimbangan.'],
      ['Periode (T)', 'Interval sudut agar grafik mengulang tepat satu gelombang penuh.'],
      ['Aturan Cosinus', 'Perluasan teorema Pythagoras untuk segitiga sembarang.'],
    ],
    workedExample:
      'Tentukan amplitudo, periode, nilai maksimum, dan minimum dari y = 3 sin(2x) + 1!\n• Amplitudo = |3| = 3.\n• Periode = 360° / 2 = 180°.\n• Nilai maks = 1 + 3 = 4; nilai min = 1 − 3 = −2.',
    reflections: [
      'Mengapa sin²θ + cos²θ = 1 sebenarnya adalah teorema Pythagoras pada lingkaran satuan?',
      'Fenomena alam apa yang paling mirip dengan bentuk grafik sinus?',
    ],
    practiceTask:
      'Gambarlah satu periode penuh grafik y = 2 cos(x − 30°) dengan tabel nilai sudut istimewa, lalu tandai titik maksimum, minimum, dan titik potong sumbu-x.',
  },
  {
    id: 'matlan_xi_genap_bab2',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Vektor (Edisi Revisi)',
    theme: 'Ruang ℝ²/ℝ³, Modulus, Dot Product, dan Proyeksi Ortogonal',
    subtitle: 'Besaran berarah yang menyatukan geometri, fisika, dan aljabar',
    palette: 'blue',
    motif: 'math_geometry',
    eyebrow: 'MAT. LANJUT XI · GENAP',
    chips: ['Vektor ℝ²/ℝ³', 'Dot Product', 'Proyeksi'],
    minutes: 55,
    objectives: [
      'Merepresentasikan vektor secara geometris dan komponen di bidang (ℝ²) maupun ruang (ℝ³).',
      'Menghitung operasi penjumlahan, pengurangan, perkalian skalar, modulus, dan vektor satuan.',
      'Menentukan sudut antarvektor serta proyeksi skalar dan vektor ortogonal.',
    ],
    summary:
      'Dalam Buku Siswa Matematika Tingkat Lanjut Edisi Revisi, vektor diajarkan di kelas XI untuk menopang langsung konsep gaya, kecepatan, dan geometri ruang 3 dimensi.',
    sections: [
      {
        heading: '1. Konsep dan Representasi Vektor',
        body: 'Vektor adalah besaran yang memiliki besar (panjang) dan arah. Secara geometris digambarkan sebagai ruas garis berarah (panah); secara aljabar ditulis sebagai vektor kolom atau kombinasi basis i, j, k di ruang ℝ² dan ℝ³. Vektor nol memiliki panjang 0 tanpa arah tertentu.',
        highlights: [
          'Di ℝ²: v = (x, y) = xi + yj.',
          'Di ℝ³: v = (x, y, z) = xi + yj + zk.',
          'Vektor posisi AB = B − A (ujung dikurang pangkal).',
        ],
        caption: 'Vektor posisi pada sistem koordinat 2D dan 3D.',
      },
      {
        heading: '2. Operasi, Modulus & Vektor Satuan',
        body: 'Penjumlahan dan pengurangan dilakukan per komponen seletak. Modulus (panjang) vektor v = (x, y, z) adalah |v| = √(x² + y² + z²). Vektor satuan (panjang tepat 1) yang searah dengan v dirumuskan v̂ = v / |v|.',
        highlights: [
          'Modulus: |v| = √(x² + y² + z²).',
          'Vektor satuan searah: v̂ = v / |v|.',
          'Syarat segaris (kolinear): u = k · v.',
        ],
        caption: 'Normalisasi vektor menjadi vektor satuan sepanjang 1 unit.',
      },
      {
        heading: '3. Dot Product, Sudut, dan Proyeksi',
        body: 'Perkalian skalar (dot product) didefinisikan u · v = u₁v₁ + u₂v₂ + u₃v₃ = |u||v|cos θ. Dua vektor saling tegak lurus jika dan hanya jika u · v = 0. Proyeksi skalar ortogonal u pada v adalah (u · v)/|v|, sedangkan proyeksi vektornya adalah ((u · v)/|v|²) · v.',
        highlights: [
          'Tegak lurus (ortogonal) ⇔ u · v = 0.',
          'Mencari sudut: cos θ = (u · v) / (|u||v|).',
          'Proyeksi skalar u pada v = (u · v) / |v|.',
        ],
        caption: 'Gambaran bayangan proyeksi ortogonal vektor u di atas vektor v.',
      },
    ],
    concepts: [
      ['Modulus |v|', 'Panjang ruas garis berarah vektor v di bidang atau ruang.'],
      ['Vektor Satuan', 'Vektor dengan panjang tepat 1 satuan (v/|v|).'],
      ['Dot Product', 'Perkalian titik dua vektor yang menghasilkan nilai skalar.'],
      ['Proyeksi Ortogonal', 'Bayangan tegak lurus suatu vektor terhadap vektor acuan.'],
    ],
    workedExample:
      'Diketahui u = (3, 4) dan v = (4, −3).\n• u · v = (3)(4) + (4)(−3) = 12 − 12 = 0 → artinya u dan v saling tegak lurus (90°).\n• Panjang |u| = √(3² + 4²) = 5; vektor satuan û = (3/5, 4/5).',
    reflections: [
      'Sebutkan perbedaan utama besaran vektor dan skalar dalam contoh fisika sehari-hari!',
      'Mengapa dot product menjadi kunci penting dalam perhitungan usaha W = F · s dan mesin AI?',
    ],
    practiceTask:
      'Untuk titik A(1, 2, 0), B(3, 4, 1), dan C(2, 0, 3), hitung vektor AB dan AC, tentukan besar sudut ∠BAC, serta proyeksi skalar AB pada AC.',
  },
  {
    id: 'matlan_xi_genap_bab3',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Transformasi Geometri (Pendalaman Matriks)',
    theme: 'Representasi Matriks 2×2 dan Pemetaan Kurva',
    subtitle: 'Memetakan garis serta parabola dengan perkalian matriks berurutan',
    palette: 'purple',
    motif: 'math_geometry',
    eyebrow: 'MAT. LANJUT XI · GENAP',
    chips: ['Pemetaan Kurva', 'Invers Matriks', 'Komposisi'],
    minutes: 50,
    objectives: [
      'Menyajikan seluruh transformasi dasar dalam matriks 2×2 kecuali translasi.',
      'Menentukan persamaan bayangan garis maupun kurva menggunakan invers matriks.',
      'Menganalisis hasil komposisi dua atau lebih transformasi.',
    ],
    summary:
      'Bab ini memperdalam kaitan geometri bidang Kartesius dengan aljabar matriks, berfokus pada pemetaan bukan hanya titik tunggal melainkan juga persamaan garis dan kurva secara umum.',
    sections: [
      {
        heading: '1. Jenis Transformasi & Kolom Basis',
        body: 'Untuk menemukan matriks transformasi M apa pun cukup perhatikan bayangan dua vektor satuan basis: e₁ = (1, 0) menjadi kolom pertama M dan e₂ = (0, 1) menjadi kolom kedua M. Prinsip sederhana ini bekerja untuk refleksi, rotasi, dilatasi, hingga transformasi geser (shear).',
        highlights: [
          'Kolom 1 matriks = bayangan (1, 0).',
          'Kolom 2 matriks = bayangan (0, 1).',
          'Translasi tetap memakai penjumlahan vektor kolom.',
        ],
        caption: 'Cara cepat menurunkan matriks 2×2 dari pergeseran dua vektor basis.',
      },
      {
        heading: '2. Pemetaan Kurva Menggunakan Invers',
        body: 'Untuk mencari persamaan bayangan kurva y = f(x) oleh matriks M, tulis [x′, y′]ᵀ = M[x, y]ᵀ lalu balikkan: [x, y]ᵀ = M⁻¹[x′, y′]ᵀ. Substitusikan ekspresi x dan y tersebut ke persamaan kurva awal, lalu hilangkan tanda aksen.',
        highlights: [
          'Nyatakan x dan y lama dalam x′ dan y′ baru.',
          'Substitusikan ke persamaan kurva semula.',
          'Sederhanakan dan tulis kembali memakai x dan y.',
        ],
        caption: 'Tiga langkah mengubah persamaan kurva lama menjadi persamaan bayangan.',
      },
      {
        heading: '3. Komposisi Multi-Transformasi',
        body: 'Rangkaian transformasi berurutan T₁ lalu T₂ lalu T₃ dapat dipadatkan menjadi satu matriks M = M₃ · M₂ · M₁. Di industri animasi 3D dan CAD, ribuan transformasi objek digabung menjadi satu perkalian matriks demi kecepatan komputasi.',
        highlights: [
          'Tulis matriks berurutan dari kanan ke kiri.',
          'Matriks gabungan mempercepat perhitungan banyak titik.',
          'Cek determinan akhir untuk mengetahui perubahan luas.',
        ],
        caption: 'Penggabungan beberapa langkah transformasi dalam satu matriks tunggal.',
      },
    ],
    concepts: [
      ['Vektor Basis', 'Pasangan e₁(1,0) dan e₂(0,1) penentu kolom matriks transformasi.'],
      ['Transformasi Geser (Shear)', 'Menggeser koordinat sejajar salah satu sumbu secara proporsional.'],
      ['Bayangan Kurva', 'Persamaan baru himpunan titik hasil transformasi kurva asal.'],
      ['Invers Transformasi', 'M⁻¹ mengembalikan titik bayangan ke titik asal semula.'],
    ],
    workedExample:
      'Tentukan bayangan garis 2x + y = 4 oleh refleksi terhadap garis y = x.\nMatriksnya M = [[0, 1], [1, 0]] (inversnya sama). Jadi x = y′ dan y = x′.\nSubstitusi: 2(y′) + x′ = 4 → persamaan bayangannya adalah x + 2y = 4.',
    reflections: [
      'Mengapa menukar posisi titik sudut e₁ dan e₂ menghasilkan seluruh matriks 2×2 secara instan?',
      'Bagaimana transformasi geser (shear) mengubah persegi panjang menjadi jajargenjang?',
    ],
    practiceTask:
      'Tentukan persamaan bayangan parabola y = x² setelah ditransformasikan oleh rotasi 90° berlawanan arah jarum jam lalu translasi (2, −1).',
  },
  {
    id: 'matlan_xi_genap_bab4',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XI',
    semester: 'Genap',
    chapterNumber: 4,
    field: 'Bab 4',
    title: 'Fungsi dan Pemodelannya',
    theme: 'Periodik, Rasional, Akar, Eksponen, Logaritma, dan Asimtot',
    subtitle: 'Membaca perilaku fungsi non-aljabar pada fenomena dunia nyata',
    palette: 'emerald',
    motif: 'math_stats',
    eyebrow: 'MAT. LANJUT XI · GENAP',
    chips: ['Asimtot', 'Pemodelan Periodik', 'Domain/Range'],
    minutes: 50,
    objectives: [
      'Memodelkan fenomena berulang (pasang surut, bunyi, pegas) dengan fungsi trigonometri.',
      'Menganalisis domain, range, dan asimtot pada fungsi rasional dan akar.',
      'Menggunakan fungsi eksponen dan logaritma untuk masalah pertumbuhan dan skala.',
    ],
    summary:
      'Bab ini melatih kemampuan membaca karakteristik berbagai fungsi non-aljabar dan mengaplikasikannya langsung untuk memahami pasang surut air laut, batas pertumbuhan, maupun peluruhan zat.',
    sections: [
      {
        heading: '1. Pemodelan Periodik',
        body: 'Fenomena yang berulang secara teratur—seperti pasang surut air laut, gelombang bunyi, suhu harian, atau gerak harmonik sederhana pada pegas—sangat akurat dimodelkan dengan y = A cos(ωt + φ) + D. Garis tengah D menunjukkan rata-rata fenomena, A simpangan maksimum, dan 2π/ω periode pengulangannya.',
        highlights: [
          'Identifikasi nilai maks & min → D = (maks+min)/2, A = (maks−min)/2.',
          'Periode T adalah lama satu siklus penuh.',
          'Pilih cos bila dimulai di puncak/lembah, sin bila di garis tengah.',
        ],
        caption: 'Grafik tinggi pasang surut air laut mengikuti model gelombang sinusoida.',
      },
      {
        heading: '2. Fungsi Rasional dan Akar',
        body: 'Pada fungsi rasional f(x) = P(x)/Q(x), penyebut Q(x) tidak boleh nol—pembuat nol penyebut sering menghasilkan asimtot tegak. Perbandingan derajat pembilang dan penyebut menentukan asimtot datar. Sementara pada fungsi akar f(x) = √(g(x)), domainnya dibatasi oleh syarat g(x) ≥ 0.',
        highlights: [
          'Syarat fungsi rasional: penyebut Q(x) ≠ 0.',
          'Asimtot: garis yang didekati grafik tapi tak pernah tersentuh.',
          'Syarat fungsi akar genap: ekspresi di dalam akar ≥ 0.',
        ],
        caption: 'Garis putus-putus asimtot tegak dan datar memandu kurva fungsi rasional.',
      },
      {
        heading: '3. Fungsi Eksponen & Logaritma Terapan',
        body: 'Pertumbuhan populasi, penyebaran informasi, dan bunga majemuk mengikuti fungsi eksponen. Sebaliknya, skala intensitas bunyi (desibel), kekuatan gempa (Richter), dan tingkat keasaman (pH) menggunakan fungsi logaritma untuk memampatkan rentang angka raksasa menjadi skala praktis yang mudah dibaca.',
        highlights: [
          'Eksponen & logaritma adalah pasangan invers simetris terhadap y = x.',
          'Asimtot datar f(x) = aˣ adalah sumbu-x (y = 0).',
          'Asimtot tegak g(x) = ᵃlog x adalah sumbu-y (x = 0).',
        ],
        caption: 'Aplikasi skala logaritmik pada intensitas gempa, bunyi, dan pH.',
      },
    ],
    concepts: [
      ['Asimtot', 'Garis batas yang didekati kurva tanpa batas tetapi tidak berpotongan di jauh sana.'],
      ['Domain', 'Himpunan semua nilai input x yang membuat fungsi terdefinisi secara real.'],
      ['Fungsi Periodik', 'Fungsi yang nilainya berulang identik setiap selang periode T.'],
      ['Skala Logaritmik', 'Skala berbasis logaritma untuk memampatkan rentang besaran sangat lebar.'],
    ],
    workedExample:
      'Tinggi air laut di pelabuhan berayun antara 2 m (surut) dan 6 m (pasang) setiap 12 jam.\n• Garis tengah D = (6 + 2)/2 = 4 m.\n• Amplitudo A = (6 − 2)/2 = 2 m.\n• Periode T = 12 jam → k = 360°/12 = 30°/jam.\nModel: h(t) = 2 cos(30°t) + 4 (jika pasang terjadi pada t = 0).',
    reflections: [
      'Mengapa fungsi rasional 1/x memiliki asimtot tegak tepat di x = 0?',
      'Bagaimana skala desibel membantu manusia membicarakan bunyi bisikan sampai suara jet?',
    ],
    practiceTask:
      'Tentukan domain, range, asimtot tegak, dan asimtot datar dari f(x) = (2x + 1)/(x − 3), lalu sketsakan bentuk kurvanya.',
  },

  // === KELAS XII GANJIL (3 buku) ===
  {
    id: 'matlan_xii_ganjil_bab1',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Geometri Analitik (Irisan Kerucut)',
    theme: 'Lingkaran, Parabola, Elips, dan Hiperbola pada Kartesius',
    subtitle: 'Menghubungkan persamaan kuadrat dua variabel dengan lintasan satelit',
    palette: 'indigo',
    motif: 'math_geometry',
    eyebrow: 'MAT. LANJUT XII · GANJIL',
    chips: ['Lingkaran', 'Elips & Parabola', 'Hiperbola'],
    minutes: 55,
    objectives: [
      'Menyusun persamaan lingkaran berpusat di O(0,0) maupun P(a,b) dan garis singgungnya.',
      'Menguji posisi titik dan garis terhadap lingkaran menggunakan diskriminan D = b² − 4ac.',
      'Mengenali persamaan baku parabola, elips, dan hiperbola beserta fokus dan direktriksnya.',
    ],
    summary:
      'Irisan kerucut lahir ketika sebuah bidang memotong kerucut ganda pada sudut berbeda—menghasilkan lingkaran, parabola, elips, dan hiperbola yang menjadi bentuk lintasan planet, satelit, hingga cermin teleskop.',
    sections: [
      {
        heading: '1. Persamaan dan Kedudukan Lingkaran',
        body: 'Lingkaran berpusat di O(0, 0) berjari-jari r memenuhi x² + y² = r². Jika berpusat di P(a, b) maka (x − a)² + (y − b)² = r². Kedudukan garis terhadap lingkaran diuji dengan menyubstitusikan garis ke lingkaran lalu menghitung diskriminan D = b² − 4ac: D > 0 memotong di 2 titik, D = 0 menyinggung, D < 0 tidak memotong.',
        highlights: [
          'Pusat O(0,0): x² + y² = r²; Pusat P(a,b): (x−a)² + (y−b)² = r².',
          'Uji garis: D > 0 (potong), D = 0 (singgung), D < 0 (lepas).',
          'Jarak titik ke garis < r berarti titik/garis memotong lingkaran.',
        ],
        caption: 'Kedudukan titik dan garis terhadap lingkaran pada bidang koordinat.',
      },
      {
        heading: '2. Parabola dan Elips',
        body: 'Parabola adalah tempat kedudukan titik berjarak sama terhadap titik fokus (F) dan garis direktriks (persamaan baku y² = 4px atau x² = 4py). Elips adalah himpunan titik dengan jumlah jarak ke dua titik fokus selalu tetap (x²/a² + y²/b² = 1), merupakan bentuk lintasan planet mengelilingi Matahari menurut Hukum Kepler.',
        highlights: [
          'Parabola (y² = 4px) digunakan pada reflektor lampu & antena parabola.',
          'Elips (x²/a² + y²/b² = 1) memodelkan orbit planet & satelit.',
          'Fokus elips terletak pada sumbu mayor dengan c² = |a² − b²|.',
        ],
        caption: 'Titik fokus, pusat, sumbu simetri, dan direktriks pada parabola & elips.',
      },
      {
        heading: '3. Hiperbola dan Aplikasi',
        body: 'Hiperbola adalah himpunan titik dengan selisih jarak ke dua titik fokus selalu tetap (x²/a² − y²/b² = 1). Ia memiliki dua cabang simetris serta sepasang garis asimtot y = ±(b/a)x. Prinsip hiperbola digunakan dalam sistem navigasi radio dan lintasan komet cepat yang hanya melintasi Matahari satu kali.',
        highlights: [
          'Persamaan baku horizontal: x²/a² − y²/b² = 1.',
          'Hubungan fokus hiperbola: c² = a² + b².',
          'Asimtot diagonal memandu kedua cabang hiperbola.',
        ],
        caption: 'Dua cabang hiperbola beserta sepasang asimtot dan titik fokusnya.',
      },
    ],
    concepts: [
      ['Irisan Kerucut', 'Empat kurva klasik: lingkaran, parabola, elips, dan hiperbola.'],
      ['Titik Fokus (F)', 'Titik khusus yang memusatkan sifat jarak maupun pantulan kurva.'],
      ['Direktriks', 'Garis acuan tetap pada definisi jarak parabola dan irisan kerucut.'],
      ['Eksentrisitas (e)', 'Ukuran kelonjongan irisan: e=0 lingkaran, 0<e<1 elips, e=1 parabola, e>1 hiperbola.'],
    ],
    workedExample:
      'Tentukan pusat dan jari-jari lingkaran x² + y² − 6x + 4y − 12 = 0!\nKelompokkan: (x² − 6x) + (y² + 4y) = 12.\nLengkapi kuadrat: (x − 3)² − 9 + (y + 2)² − 4 = 12.\n(x − 3)² + (y + 2)² = 25 → Pusat P(3, −2), jari-jari r = √25 = 5.',
    reflections: [
      'Mengapa antena satelit dirancang berbentuk parabola bukan lingkaran?',
      'Bagaimana perbedaan tanda + dan − antara persamaan elips dan hiperbola?',
    ],
    practiceTask:
      'Uji apakah garis y = x + 1 memotong, menyinggung, atau tidak memotong lingkaran x² + y² = 9 dengan metode diskriminan D.',
  },
  {
    id: 'matlan_xii_ganjil_bab2',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Kalkulus: Limit dan Turunan Fungsi',
    theme: 'Laju Perubahan Sesaat, Aturan Rantai, dan Optimasi',
    subtitle: 'Fondasi kalkulus diferensial dari limit hingga titik stasioner',
    palette: 'rose',
    motif: 'math_calculus',
    eyebrow: 'MAT. LANJUT XII · GANJIL',
    chips: ['Limit & Kontinu', 'Aturan Rantai', 'Optimasi'],
    minutes: 55,
    objectives: [
      'Menghitung limit aljabar, trigonometri, limit tak hingga, dan memeriksa kontinuitas.',
      'Menurunkan fungsi menggunakan sifat dasar dan aturan rantai.',
      'Mengaplikasikan turunan untuk gradien garis singgung, titik stasioner, dan optimasi.',
    ],
    summary:
      'Kalkulus diferensial mempelajari perubahan. Limit memungkinkan kita mendekati nilai yang tampak mustahil (0/0), sementara turunan mengukur kecepatan sesaat dan menemukan nilai maksimum atau minimum paling optimal.',
    sections: [
      {
        heading: '1. Limit dan Kontinuitas',
        body: 'Limit limₓ→c f(x) menanyakan nilai yang didekati f(x) saat x mendekati c. Untuk bentuk tak tentu 0/0, faktorkan atau kalikan sekawan; untuk limit trigonometri gunakan limₓ→0 (sin x)/x = 1. Untuk x → ∞, bagi dengan pangkat tertinggi penyebut. Fungsi f kontinu di c jika f(c) ada, limit ada, dan keduanya sama.',
        highlights: [
          'Bentuk 0/0 bukan hasil akhir → faktorkan/sekawan.',
          'Limit trig dasar: limₓ→0 (sin x)/x = 1 dan (tan x)/x = 1.',
          'Tiga syarat kontinu: f(c) ada, limit ada, limit = f(c).',
        ],
        caption: 'Konsep mendekati nilai c dari kiri dan kanan pada grafik kontinu.',
      },
      {
        heading: '2. Turunan dan Aturan Rantai',
        body: 'Turunan f′(x) = limₕ→0 (f(x + h) − f(x))/h menyatakan laju perubahan sesaat sekaligus gradien garis singgung kurva di titik x. Untuk fungsi pangkat: (axⁿ)′ = n·axⁿ⁻¹. Untuk fungsi komposisi f(g(x)) gunakan Aturan Rantai: f′(g(x)) · g′(x). Turunan sin x adalah cos x, dan cos x adalah −sin x.',
        highlights: [
          'Aturan pangkat: d/dx (xⁿ) = n·xⁿ⁻¹.',
          'Aturan rantai: turunkan luar dulu, kali turunan dalam.',
          'Gradien garis singgung di x = a tepat = f′(a).',
        ],
        caption: 'Kemiringan garis singgung kurva sebagai interpretasi geometris turunan.',
      },
      {
        heading: '3. Fungsi Naik/Turun, Stasioner & Optimasi',
        body: 'Jika f′(x) > 0 kurva naik; jika f′(x) < 0 kurva turun; jika f′(x) = 0 tercapai titik stasioner (kandidat maksimum, minimum, atau belok). Dalam masalah optimasi (misal memaksimalkan volume kotak atau meminimalkan biaya pagar), ubah sasaran ke satu variabel lalu selesaikan f′(x) = 0.',
        highlights: [
          'Naik: f′(x) > 0; Turun: f′(x) < 0; Stasioner: f′(x) = 0.',
          'Uji turunan kedua: f″(c) < 0 (maksimum), f″(c) > 0 (minimum).',
          'Kunci optimasi: buat model satu variabel lalu turunkan = 0.',
        ],
        caption: 'Diagram titik stasioner puncak (maksimum) dan lembah (minimum).',
      },
    ],
    concepts: [
      ['Limit', 'Nilai yang didekati fungsi saat input mendekati suatu titik tertentu.'],
      ['Kontinuitas', 'Grafik tersambung tanpa lompatan atau lubang di titik uji.'],
      ['Aturan Rantai', 'Cara menurunkan fungsi komposisi secara berlapis dari luar ke dalam.'],
      ['Titik Stasioner', 'Titik mendatar kurva tempat gradien f′(x) = 0.'],
    ],
    workedExample:
      'Sebuah peluru diluncurkan dengan tinggi h(t) = 40t − 5t² meter. Berapa tinggi maksimumnya?\nTurunkan untuk mencari kecepatan nol: h′(t) = 40 − 10t = 0 → t = 4 detik.\nSubstitusi t = 4: h(4) = 40(4) − 5(4²) = 160 − 80 = 80 meter.',
    reflections: [
      'Apa hubungan antara posisi s(t), kecepatan v(t), dan percepatan a(t) dalam kalkulus?',
      'Mengapa pada titik tertinggi lemparan bola, kecepatannya tepat sama dengan nol?',
    ],
    practiceTask:
      'Panjang kawat 40 meter dipakai memagari taman persegi panjang. Dengan turunan, tentukan ukuran panjang dan lebar agar luas taman maksimum!',
  },
  {
    id: 'matlan_xii_ganjil_bab3',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XII',
    semester: 'Ganjil',
    chapterNumber: 3,
    field: 'Bab 3',
    title: 'Kalkulus: Integral (Dasar & Luas)',
    theme: 'Antiturunan, Teorema Dasar Kalkulus, dan Volume Benda Putar',
    subtitle: 'Menghitung akumulasi luas di bawah kurva dan benda putar',
    palette: 'amber',
    motif: 'math_calculus',
    eyebrow: 'MAT. LANJUT XII · GANJIL',
    chips: ['Antiturunan', 'TDK', 'Luas & Volume'],
    minutes: 55,
    objectives: [
      'Menentukan integral tak tentu sebagai kebalikan (antiturunan) dari turunan.',
      'Menghitung integral tentu memakai Teorema Dasar Kalkulus.',
      'Menghitung luas daerah di bawah kurva dan volume benda putar.',
    ],
    summary:
      'Jika turunan memecah kurva menjadi laju perubahan, integral justru menyatukan kembali perubahan-perubahan kecil itu menjadi luas, jarak tempuh, dan volume benda putar.',
    sections: [
      {
        heading: '1. Integral Tak Tentu (Antiturunan)',
        body: 'Integral tak tentu mencari kembali fungsi asal F(x) jika turunannya f(x) diketahui: ∫xⁿ dx = (1/(n+1))xⁿ⁺¹ + C (untuk n ≠ −1). Konstanta integrasi C selalu ditambahkan karena turunan konstanta sembarang bernilai nol.',
        highlights: [
          'Aturan pangkat integral: tambah 1 pangkat, bagi pangkat baru.',
          'Jangan lupa menambahkan konstanta + C pada integral tak tentu.',
          'Sifat linear: konstanta dapat dikeluarkan dari tanda integral.',
        ],
        caption: 'Integral tak tentu sebagai operasi pembalik dari turunan.',
      },
      {
        heading: '2. Integral Tentu & Teorema Dasar Kalkulus',
        body: 'Teorema Dasar Kalkulus (TDK) menjembatani integral tak tentu dan integral tentu: ∫ₐᵇ f(x) dx = F(b) − F(a). Berbeda dari integral tak tentu, hasil integral tentu adalah suatu bilangan pasti (tanpa konstanta C).',
        highlights: [
          'Rumus TDK: ∫ₐᵇ f(x) dx = F(b) − F(a).',
          'Batas atas b dimasukkan dulu, lalu dikurangi batas bawah a.',
          'Tukar batas bawah dan atas akan membalik tanda hasil integral.',
        ],
        caption: 'Pita-pita di bawah kurva y = f(x) antara x = a sampai x = b.',
      },
      {
        heading: '3. Luas Daerah & Volume Benda Putar',
        body: 'Luas daerah positif di bawah kurva y = f(x) dari x = a ke b adalah L = ∫ₐᵇ f(x) dx. Jika kurva berada di bawah sumbu-x, beri tanda mutlak agar luas tetap positif. Apabila daerah tersebut diputar 360° mengelilingi sumbu-x, volume benda putarnya adalah V = π ∫ₐᵇ [f(x)]² dx.',
        highlights: [
          'Luas: integralkan fungsi batas atas dikurang batas bawah.',
          'Volume putar sumbu-x: V = π ∫ₐᵇ y² dx.',
          'Selalu sketsakan batas kurva sebelum menyusun integral.',
        ],
        caption: 'Silinder cakram kecil pembentuk volume benda putar 360°.',
      },
    ],
    concepts: [
      ['Antiturunan', 'Fungsi F(x) yang turunannya sama dengan f(x).'],
      ['Konstanta C', 'Konstanta sembarang karena d/dx(C) = 0.'],
      ['TDK', 'Teorema Dasar Kalkulus yang menghubungkan turunan dan integral tentu.'],
      ['Metode Cakram', 'Rumus volume benda putar π ∫ y² dx hasil iris cakram tipis.'],
    ],
    workedExample:
      'Hitung luas daerah di bawah kurva y = x² pada selang 0 ≤ x ≤ 3!\nL = ∫₀³ x² dx = [ (1/3)x³ ]₀³ = (1/3)(3³) − (1/3)(0³) = 27/3 = 9 satuan luas.\nVolume putar sumbu-x: V = π ∫₀³ (x²)² dx = π [x⁵/5]₀³ = 243π/5 satuan volume.',
    reflections: [
      'Mengapa nilai integral tentu tidak lagi memerlukan konstanta + C?',
      'Di bidang apa kita membutuhkan integral untuk menghitung volume benda melengkung?',
    ],
    practiceTask:
      'Hitung integral tak tentu ∫(6x² − 4x + 5) dx dan tentukan luas daerah antara garis y = 2x + 1, sumbu-x, x = 0, dan x = 4 (verifikasi dengan rumus luas trapesium!).',
  },

  // === KELAS XII GENAP (2 buku) ===
  {
    id: 'matlan_xii_genap_bab1',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 1,
    field: 'Bab 1',
    title: 'Integral (Riemann & Terapan)',
    theme: 'Jumlah Riemann, Luas Antar Kurva, dan Aplikasi Ekonomi/Fisika',
    subtitle: 'Pendalaman integral tentu untuk menyelesaikan masalah terapan',
    palette: 'teal',
    motif: 'math_calculus',
    eyebrow: 'MAT. LANJUT XII · GENAP',
    chips: ['Jumlah Riemann', 'Antar Kurva', 'Aplikasi'],
    minutes: 55,
    objectives: [
      'Memahami ide jumlah Riemann sebagai dasar definisi integral tentu.',
      'Menghitung luas bidang datar di bawah maupun di antara dua kurva.',
      'Menerapkan integral tentu pada masalah ekonomi, bisnis, dan fisika.',
    ],
    summary:
      'Bab ini memperdalam makna fisis integral dari penjumlahan persegi panjang tipis Riemann hingga penerapan nyata pada luas antar kurva, biaya total ekonomi, serta jarak tempuh fisika.',
    sections: [
      {
        heading: '1. Integral Tak Tentu & Sifat Aljabar',
        body: 'Sebagai kebalikan turunan, integral tak tentu menguasai sifat penjumlahan/pengurangan ∫(f(x) ± g(x)) dx = ∫f(x) dx ± ∫g(x) dx serta aturan substitusi sederhana untuk bentuk (ax + b)ⁿ. Teknik ini memuluskan perhitungan fungsi aljabar gabungan.',
        highlights: [
          '∫ k · f(x) dx = k ∫ f(x) dx.',
          'Substitusi menyederhanakan fungsi komposisi rumit.',
          'Selalu uji balik hasil dengan menurunkannya.',
        ],
        caption: 'Verifikasi integral dengan menurunkan kembali hasil antiturunan.',
      },
      {
        heading: '2. Jumlah Riemann & Integral Tentu',
        body: 'Jumlah Riemann membagi selang [a, b] menjadi n persegi panjang tipis selebar Δx dengan tinggi f(xᵢ). Saat n → ∞ (lebar mendekati nol), jumlah luas persegi panjang itu tepat menjadi integral tentu ∫ₐᵇ f(x) dx. Sifat penting: ∫ₐᶜ + ∫ᶜᵇ = ∫ₐᵇ dan ∫ₐᵃ f(x) dx = 0.',
        highlights: [
          'Makin banyak partisi n, makin akurat taksiran luasnya.',
          'Limit jumlah Riemann mendefinisikan integral tentu.',
          'Sifat aditif interval mempermudah kurva yang berpotongan.',
        ],
        caption: 'Approksimasi luas kurva menggunakan deretan persegi panjang Riemann.',
      },
      {
        heading: '3. Penerapan Luas Antar Kurva, Ekonomi & Fisika',
        body: 'Luas antara kurva atas y₁ dan kurva bawah y₂ pada [a, b] adalah L = ∫ₐᵇ (y₁ − y₂) dx. Di fisika, integral kecepatan terhadap waktu memberi perpindahan. Di ekonomi/bisnis, integral biaya marjinal (MC) memberi fungsi biaya total dan dapat menghitung surplus konsumen maupun produsen.',
        highlights: [
          'Luas antar kurva = ∫ (Kurva Atas − Kurva Bawah) dx.',
          'Fisika: Δs = ∫ v(t) dt.',
          'Ekonomi: Biaya Total = ∫ Biaya Marjinal dq.',
        ],
        caption: 'Menghitung luas daerah tertutup di antara dua kurva saling berpotongan.',
      },
    ],
    concepts: [
      ['Jumlah Riemann', 'Aproksimasi luas kurva sebagai jumlah luas persegi panjang tipis.'],
      ['Luas Antar Kurva', 'Selisih integral fungsi atas dikurangi fungsi bawah pada batas potongnya.'],
      ['Biaya Marjinal (MC)', 'Turunan biaya total yang dapat diintegralkan kembali ke fungsi biaya.'],
      ['Perpindahan (Δs)', 'Integral tentu dari fungsi kecepatan v(t) selama selang waktu [t₁, t₂].'],
    ],
    workedExample:
      'Hitung luas daerah yang dibatasi kurva y = x² dan garis y = 2x!\n• Cari titik potong: x² = 2x → x(x − 2) = 0 → x = 0 dan x = 2.\n• Di [0, 2], garis y = 2x berada di atas y = x².\n• L = ∫₀² (2x − x²) dx = [x² − x³/3]₀² = (4 − 8/3) − 0 = 4/3 satuan luas.',
    reflections: [
      'Mengapa semakin tipis persegi panjang Riemann, kesalahan taksiran luas semakin hilang?',
      'Bagaimana mengintegralkan kecepatan negatif bila benda sempat berbalik arah?',
    ],
    practiceTask:
      'Sebuah benda bergerak dengan kecepatan v(t) = 3t² + 2t m/s. Hitunglah jarak tempuh benda antara t = 1 detik hingga t = 3 detik menggunakan integral tentu.',
  },
  {
    id: 'matlan_xii_genap_bab2',
    subjectName: 'Matematika Tingkat Lanjut',
    grade: 'XII',
    semester: 'Genap',
    chapterNumber: 2,
    field: 'Bab 2',
    title: 'Analisis Data dan Peluang',
    theme: 'Variabel Acak, Distribusi Binomial, dan Distribusi Normal Baku (Z)',
    subtitle: 'Menuju statistika inferensial berbasis kurva lonceng Gauss',
    palette: 'cyan',
    motif: 'math_stats',
    eyebrow: 'MAT. LANJUT XII · GENAP',
    chips: ['Binomial', 'Normal Baku Z', 'Ekspektasi'],
    minutes: 55,
    objectives: [
      'Membedakan variabel acak diskrit dan kontinu serta distribusi seragam.',
      'Menghitung peluang, ekspektasi, dan ragam pada distribusi binomial Bernoulli.',
      'Mentransformasi data ke skor Z pada distribusi normal baku dan menghitung peluangnya.',
    ],
    summary:
      'Bab penutup Matematika Tingkat Lanjut memperkenalkan statistika inferensial melalui variabel acak, distribusi binomial untuk percobaan sukses-gagal, serta kurva lonceng distribusi normal baku (Z).',
    sections: [
      {
        heading: '1. Variabel Acak & Distribusi Seragam',
        body: 'Variabel acak memetakan setiap hasil percobaan ke sebuah bilangan. Variabel acak diskrit dapat dihitung satu per satu (banyak sisi gambar koin), sedangkan kontinu berupa rentang ukuran (tinggi badan, waktu). Pada distribusi seragam, setiap hasil memiliki peluang kemunculan yang tepat sama besar.',
        highlights: [
          'Diskrit: nilai terpisah (0, 1, 2, ...).',
          'Kontinu: nilai berkesinambungan dalam suatu interval.',
          'Total peluang (diskrit) atau luas di bawah kurva (kontinu) = 1.',
        ],
        caption: 'Perbedaan visual batang peluang diskrit dan kurva mulus kontinu.',
      },
      {
        heading: '2. Distribusi Binomial (Percobaan Bernoulli)',
        body: 'Percobaan binomial terdiri dari n ulangan saling bebas, tiap ulangan hanya memiliki dua hasil (sukses peluang p, gagal q = 1 − p), dan peluang p konstan. Peluang tepat x sukses: P(X = x) = C(n, x) · pˣ · qⁿ⁻ˣ. Nilai harapan (rata-rata) E(X) = n · p dan ragam Var(X) = n · p · q.',
        highlights: [
          '4 syarat binomial: n tetap, saling bebas, 2 hasil, p konstan.',
          'Rumus: P(X = x) = C(n, x) · pˣ · (1 − p)ⁿ⁻ˣ.',
          'Ekspektasi μ = n·p dan simpangan baku σ = √(n·p·q).',
        ],
        caption: 'Contoh distribusi binomial untuk n = 10 lemparan koin seimbang.',
      },
      {
        heading: '3. Distribusi Normal dan Skor Z',
        body: 'Distribusi normal berbentuk kurva lonceng simetris terhadap rata-rata (μ) dengan lebar sebaran ditentukan simpangan baku (σ). Untuk membaca tabel peluang normal baku N(0, 1), lakukan transformasi skor baku Z = (X − μ) / σ. Sekitar 68% data berada di μ ± 1σ, 95% di μ ± 2σ, dan 99,7% di μ ± 3σ.',
        highlights: [
          'Kurva lonceng simetris: mean = median = modus = μ.',
          'Rumus transformasi baku: Z = (X − μ) / σ.',
          'Aturan empiris 68%–95%–99,7% pada selang σ.',
        ],
        caption: 'Kurva lonceng distribusi normal dengan pita 68%–95%–99,7%.',
      },
    ],
    concepts: [
      ['Variabel Acak Diskrit', 'Variabel yang nilainya berupa bilangan cacah hasil pencacahan.'],
      ['Distribusi Binomial', 'Model peluang tepat x sukses dari n ulangan Bernoulli independen.'],
      ['Distribusi Normal', 'Kurva lonceng kontinu simetris dengan parameter rata-rata μ dan simpangan baku σ.'],
      ['Skor Z', 'Nilai baku Z = (X − μ)/σ yang mengukur jarak data dari mean dalam satuan σ.'],
    ],
    workedExample:
      'Sebuah koin setimbang (p = 0,5) dilempar 4 kali. Peluang tepat 3 kali muncul gambar:\nP(X = 3) = C(4, 3) · (0,5)³ · (0,5)¹ = 4 × 1/16 = 4/16 = 0,25.\nEkspektasi: E(X) = 4 × 0,5 = 2.\n\nContoh Z: Jika nilai ujian μ = 70 dan σ = 10, siswa dengan nilai 85 memiliki skor Z = (85 − 70)/10 = +1,5.',
    reflections: [
      'Mengapa nilai skor Z memudahkan membandingkan dua nilai ujian dari mata pelajaran yang berbeda?',
      'Sebutkan satu situasi sehari-hari yang TIDAK memenuhi syarat distribusi binomial.',
    ],
    practiceTask:
      'Sebuah tes pilihan ganda punya 5 soal dengan 4 opsi jawaban tiap soal (p = 0,25 menebak benar). Hitung peluang seorang siswa yang menebak acak mendapat tepat 3 benar dan peluang minimal 1 benar.',
  },
]);
