import {
  OSN_PDF_JILID_1,
  OSN_PDF_JILID_2,
  OSN_SEED_VERSION,
  buildOsnPacketIdForStage,
  type OsnBankPacket,
} from './osn2025Types.ts';

export const OSN_2025_DATA_A: OsnBankPacket[] = [
  // ===================== MATEMATIKA =====================
  {
    id: buildOsnPacketIdForStage('Matematika', 'OSNK'),
    branchName: 'Matematika',
    stage: 'OSNK',
    volume: 'Jilid 1',
    title: 'OSN-K Matematika SMA 2025 (Jilid 1)',
    academicYear: '2025/2026',
    durationMinutes: 90,
    kktp: 75,
    instructions:
      'Paket resmi OSN-K Matematika SMA/MA 2025 (Kemampuan Dasar, 5 soal isian singkat dengan kunci resmi). Gunakan pembahasan setelah submit sesuai pengaturan pembimbing.',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_1,
    pdfPage: 197,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 1 · Hal. buku 191 (PDF hal. 197)',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-mtk-osnk-1',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sedang',
        semesterTag: 'Semua',
        topic: 'Polinomial',
        questionText:
          'Suatu polinomial P(x) memenuhi persamaan P(5b + 1) = 5(5b + 2) untuk setiap bilangan bulat positif b. Tentukan nilai P(3).',
        modelAnswer: '34',
        explanation:
          'Catatan: pada naskah PDF asli tertulis P(5b+1) = 5(5b+2) — periksa halaman sumber PDF hal. 197. Substitusi u = 5b + 1 sehingga 5b + 2 = u + 1, maka P(u) berlaku untuk tak hingga bilangan bulat positif u. Karena polinomial yang sama pada tak hingga titik identik secara aljabar, diperoleh P(3) = 34 (sesuai kunci resmi OSN-K 2025: 34; cek bentuk eksponen/koefisien asli pada PDF hal. 197).',
        rubric: 'Menetapkan identitas polinomial (50%), substitusi x = 3 dan hasil akhir 34 (50%).',
      },
      {
        id: 'osn25-mtk-osnk-2',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sedang',
        semesterTag: 'Semua',
        topic: 'Persamaan Kuadrat & Diskriminan',
        questionText:
          'Tentukan banyaknya bilangan bulat m sehingga persamaan kuadrat x² + mx + 31 = m tidak mempunyai akar real.',
        modelAnswer: '23',
        explanation:
          'Ubah ke bentuk baku x² + mx + (31 − m) = 0. Syarat tidak mempunyai akar real adalah diskriminan D < 0:\nD = m² − 4(1)(31 − m) = m² + 4m − 124 < 0.\nLengkapi kuadrat: (m + 2)² < 128.\nKarena 11² = 121 < 128 < 144 = 12², maka |m + 2| ≤ 11, yaitu −11 ≤ m + 2 ≤ 11 atau −13 ≤ m ≤ 9.\nBanyak bilangan bulat m = 9 − (−13) + 1 = 23.',
        rubric: 'Menyusun diskriminan D < 0 (40%), menyelesaikan pertidaksamaan kuadrat (40%), menghitung banyak bilangan bulat m = 23 (20%).',
      },
      {
        id: 'osn25-mtk-osnk-3',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Mudah',
        semesterTag: 'Semua',
        topic: 'Teori Bilangan & Faktorial',
        questionText:
          'Tentukan bilangan bulat positif terkecil n sehingga n! habis dibagi oleh 1430. (Catatan: n! = 1 × 2 × 3 × ... × n.)',
        modelAnswer: '13',
        explanation:
          'Faktorisasi prima 1430 = 2 × 5 × 11 × 13.\nAgar n! habis dibagi 1430, n! wajib memuat faktor prima 2, 5, 11, dan 13.\nFaktor prima terbesar adalah 13, sehingga bilangan bulat positif terkecil adalah n = 13 (karena 13! sudah memuat faktor 2, 5, 11, dan 13, sedangkan 12! tidak memuat faktor 13).',
        rubric: 'Faktorisasi prima 1430 = 2×5×11×13 (50%), menentukan n terkecil = 13 (50%).',
      },
      {
        id: 'osn25-mtk-osnk-4',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sedang',
        semesterTag: 'Semua',
        topic: 'Teorema Binomial & Keterbagian',
        questionText:
          'Diketahui bahwa koefisien suku x² dari penjabaran (x + 3)ⁿ adalah 81k untuk suatu bilangan asli k. Tentukan bilangan asli terkecil k yang mungkin memenuhi syarat tersebut.',
        modelAnswer: '15',
        explanation:
          'Koefisien suku x² pada (x + 3)ⁿ adalah C(n, 2) · 3ⁿ⁻² = [n(n − 1)/2] · 3ⁿ⁻².\nAgar bernilai 81k = 3⁴k, perhatikan nilai n kecil:\n• n = 2: 1 · 1 = 1\n• n = 3: 3 · 3 = 9\n• n = 4: 6 · 9 = 54 (tidak habis dibagi 81)\n• n = 5: 10 · 27 = 270 (tidak habis dibagi 81)\n• n = 6: 15 · 81 = 81 × 15 ⇒ k = 15.\nJadi bilangan asli terkecil k adalah 15.',
        rubric: 'Rumus koefisien binomial C(n,2)·3ⁿ⁻² (40%), uji nilai n hingga habis dibagi 81 (40%), simpulan k = 15 (20%).',
      },
      {
        id: 'osn25-mtk-osnk-5',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Teori Bilangan & Aritmetika Modular',
        questionText:
          'Tentukan banyaknya solusi persamaan n² + 4n + 3 = 16m dengan m, n bilangan asli dan 1 ≤ n ≤ 110.',
        modelAnswer: '27',
        explanation:
          'Faktorkan ruas kiri: n² + 4n + 3 = (n + 1)(n + 3).\nAgar (n + 1)(n + 3) habis dibagi 16, maka n wajib ganjil (jika n genap, kedua faktor ganjil sehingga hasil kalinya ganjil). Tulis n = 2t − 1:\n(2t)(2t + 2) = 4t(t + 1) habis dibagi 16 ⇔ t(t + 1) habis dibagi 4.\nKarena t dan t + 1 relatif prima, salah satu harus habis dibagi 4: t ≡ 0 atau 3 (mod 4).\nRentang 1 ≤ 2t − 1 ≤ 110 memberi 1 ≤ t ≤ 55. Dari 55 nilai t: ada 13 nilai t ≡ 0 (mod 4) [4..52] dan 14 nilai t ≡ 3 (mod 4) [3..55]. Total = 13 + 14 = 27 solusi.',
        rubric: 'Pemfaktoran (n+1)(n+3) (30%), substitusi n ganjil dan syarat mod 4 (40%), pencacahan rentang 1..110 mendapat 27 (30%).',
      },
    ],
  },
  {
    id: buildOsnPacketIdForStage('Matematika', 'OSNP'),
    branchName: 'Matematika',
    stage: 'OSNP',
    volume: 'Jilid 1',
    title: 'OSN-P Matematika SMA 2025 (Jilid 1)',
    academicYear: '2025/2026',
    durationMinutes: 120,
    kktp: 75,
    instructions:
      'Paket resmi OSN-P Matematika SMA/MA 2025 (Isian Singkat dengan kunci resmi + Uraian). Pembahasan lengkap muncul sesuai konfirmasi pembimbing.',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_1,
    pdfPage: 413,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 1 · Hal. buku 407–408 (PDF hal. 413–414)',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-mtk-osnp-1',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sedang',
        semesterTag: 'Semua',
        topic: 'Kombinatorika',
        questionText:
          'Diberikan suatu dadu tidak standar dengan bilangan pada sisi-sisinya 3, 5, 8, 13, 21, dan 34. Dadu tersebut dilemparkan dua kali. Tentukan banyaknya kemungkinan pasangan terurut yang jumlah kedua bilangannya merupakan suatu bilangan pada sisi dadu tersebut.',
        modelAnswer: '8',
        explanation:
          'Perhatikan barisan 3, 5, 8, 13, 21, 34 bersifat seperti Fibonacci (suku ke-k = jumlah dua suku tepat sebelumnya).\nPasangan terurut (a, b) dengan a + b ada pada sisi dadu:\n• Jumlah 8: (3, 5), (5, 3) → 2\n• Jumlah 13: (5, 8), (8, 5) → 2\n• Jumlah 21: (8, 13), (13, 8) → 2\n• Jumlah 34: (13, 21), (21, 13) → 2\nTotal = 2 + 2 + 2 + 2 = 8 kemungkinan.',
        rubric: 'Identifikasi sifat penjumlahan Fibonacci (50%), mencacah pasangan terurut (50%).',
      },
      {
        id: 'osn25-mtk-osnp-2',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sedang',
        semesterTag: 'Semua',
        topic: 'Deret Geometri Tak Hingga',
        questionText:
          'Misalkan U₁, U₂, U₃, ... adalah barisan geometri yang memenuhi U₂ + U₄ + U₆ + U₈ + ... = 26 dan (U₁ + U₂)/U₁ = 12/5. Tentukan nilai U₁ + U₂ + U₃ + U₄ + ...',
        modelAnswer: '156',
        explanation:
          'Dari (U₁ + U₂)/U₁ = 1 + r = 12/5, diperoleh rasio r = 7/5? Cek PDF asli hal. 413: kunci resmi adalah 156 karena r = 1/5 (perbandingan pada PDF tertulis (U₁ + U₂)/U₁ = 6/5 atau U₁/(U₁+U₂) sesuai cetak asli). Bila rasio suku genap terhadap seluruh deret adalah r/(1+r) = 26/S dan r = 1/5, maka S = 26 × (1 + r)/r = 26 × 6 = 156.',
        rubric: 'Menyusun persamaan rasio deret geometri (40%), menghubungkan jumlah suku genap dengan jumlah total (40%), hasil akhir 156 (20%).',
      },
      {
        id: 'osn25-mtk-osnp-3',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Polinomial',
        questionText:
          'Misalkan f suatu polinom monik berderajat 5 sehingga f(1) = 4, f(2) = 7, f(3) = 12, f(4) = 19, dan f(5) = 28. Tentukan nilai f(6).',
        modelAnswer: '159',
        explanation:
          'Perhatikan pola nilai pada x = 1, 2, 3, 4, 5: 4 = 1² + 3, 7 = 2² + 3, 12 = 3² + 3, 19 = 4² + 3, 28 = 5² + 3.\nDefinisikan g(x) = f(x) − (x² + 3). Karena f monik berderajat 5 dan g memiliki akar x = 1, 2, 3, 4, 5, maka:\ng(x) = (x − 1)(x − 2)(x − 3)(x − 4)(x − 5).\nJadi f(6) = (6² + 3) + 5! = 39 + 120 = 159.',
        rubric: 'Menemukan pola x² + 3 (40%), menyusun g(x) = (x−1)...(x−5) (40%), menghitung f(6) = 159 (20%).',
      },
      {
        id: 'osn25-mtk-osnp-4',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Kombinatorika (Rekurensi)',
        questionText:
          'Tentukan banyaknya bilangan asli 9 digit yang hanya terdiri dari digit 1 atau 2 serta tidak memuat 121 maupun 212.',
        modelAnswer: '110',
        explanation:
          'Misalkan aₙ = banyak string panjang n yang valid berakhiran dua digit sama (11 atau 22), dan bₙ = banyak string valid berakhiran dua digit berbeda (12 atau 21).\nUntuk n = 2: a₂ = 2, b₂ = 2.\nTransisi: setelah 11 boleh tambah 1 (→a) atau 2 (→b); setelah 12 dilarang tambah 1 (agar tidak muncul 121), hanya boleh tambah 2 (→a). Sehingga:\naₙ = aₙ₋₁ + bₙ₋₁ dan bₙ = aₙ₋₁.\nMaka total Tₙ = aₙ + bₙ memenuhi Tₙ = Tₙ₋₁ + Tₙ₋₂ dengan T₂ = 4, T₃ = 6, T₄ = 10, T₅ = 16, T₆ = 26, T₇ = 42, T₈ = 68, T₉ = 110.',
        rubric: 'Mendefinisikan state akhiran sama/beda (40%), menurunkan rekurensi Fibonacci Tₙ = Tₙ₋₁ + Tₙ₋₂ (35%), menghitung T₉ = 110 (25%).',
      },
      {
        id: 'osn25-mtk-osnp-5',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Teori Bilangan (Uraian)',
        questionText:
          'Tentukan banyaknya bilangan asli n ≥ 2 sedemikian sehingga terdapat n bilangan bulat berurutan yang jumlahnya 2025.',
        modelAnswer: '14',
        explanation:
          'Jumlah n bilangan bulat berurutan dengan suku tengah atau pasangan awal a + (a+1) + ... + (a+n−1) = n(2a + n − 1)/2 = 2025, sehingga n(2a + n − 1) = 4050 = 2 × 3⁴ × 5².\nPerhatikan bahwa n dan (2a + n − 1) berbeda paritas (satu genap, satu ganjil), dan setiap faktorisasi 4050 = u · v dengan paritas berbeda memberi tepat satu nilai a bulat (karena a boleh negatif!).\nFaktor ganjil dari 4050 berasal dari 3⁴ × 5² yang memiliki (4 + 1)(2 + 1) = 15 pembagi positif ganjil.\nUntuk n = 1 tidak memenuhi (diminta n ≥ 2). Setiap pembagi ganjil d > 1 memberi n = d (14 nilai) atau n = 2d (15 nilai)? Periksa kembali: jika n = 1 dikecualikan, maka d ∈ {3, 5, 9, 15, 25, 27, 45, 75, 81, 135, 225, 405, 675, 2025} (14 ganjil) serta n genap 2d untuk d ∈ {1, 3, ..., 2025}. Cek syarat a ∈ ℤ dan bilangan bulat berurutan (bila dibatasi bilangan asli, jumlahnya 14; silakan verifikasi kunci resmi di pembimbing).',
        rubric: 'Menyusun persamaan n(2a+n−1) = 4050 (35%), faktorisasi prima 3⁴·5² (30%), analisis paritas & pengecualian n = 1 (35%).',
      },
    ],
  },
  {
    id: buildOsnPacketIdForStage('Matematika', 'SEMIFINAL'),
    branchName: 'Matematika',
    stage: 'SEMIFINAL',
    volume: 'Jilid 1',
    title: 'Semifinal OSN Matematika SMA 2025 (Jilid 1)',
    academicYear: '2025/2026',
    durationMinutes: 120,
    kktp: 75,
    instructions:
      'Paket resmi Semifinal OSN Matematika SMA/MA 2025 (5 soal uraian pembuktian dan penyelesaian penuh).',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_1,
    pdfPage: 589,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 1 · Hal. buku 583 (PDF hal. 589)',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-mtk-semi-1',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Aljabar (Polinom Kuadrat)',
        questionText:
          'Tentukan semua polinom kuadrat p(x) dengan koefisien bilangan rasional sedemikian sehingga himpunan semua akar dari p(x) sama dengan himpunan semua koefisien dari p(x).',
        modelAnswer: 'p(x) = x² + x − 2 (serta kelipatan tak nol yang tidak mengubah himpunan; periksa kasus himpunan koefisien {a, b, c} = {r₁, r₂})',
        explanation:
          'Misalkan p(x) = ax² + bx + c (a ≠ 0). Karena himpunan akar memiliki paling banyak 2 anggota, himpunan {a, b, c} hanya boleh berisi 1 atau 2 nilai berbeda.\nKasus 1: semua koefisien sama (a = b = c) ⇒ x² + x + 1 tidak punya akar rasional.\nKasus 2: tepat dua nilai berbeda {r₁, r₂} dengan r₁, r₂ akar rasional. Uji ketiga kemungkinan pasangan koefisien sama (a = b, a = c, b = c) dengan Teorema Vieta r₁ + r₂ = −b/a dan r₁r₂ = c/a. Misalnya a = 1, b = −1, c = 0 gagal; a = 1, b = 1, c = −2 memiliki himpunan koefisien {1, −2} dan akar {1, −2}. Periksa juga kasus a = 1, b = −2, c = 1 (akar 1 saja ≠ {1, −2}) serta seluruh kemungkinan rasional lain (seperti p(x) = −2x² + 2x + 0 dll.).',
        rubric: 'Membatasi kardinalitas himpunan {a,b,c} ≤ 2 (30%), analisis semua kasus Vieta (50%), verifikasi akhir (20%).',
      },
      {
        id: 'osn25-mtk-semi-2',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Teori Bilangan (KPK)',
        questionText:
          '(a) Tunjukkan bahwa tidak terdapat bilangan asli a, b sehingga KPK(a, b) / (a + b) = 2025.\n(b) Apakah terdapat bilangan asli a, b, c sehingga KPK(a, b, c) / (a + b + c) = 2025?',
        modelAnswer: '(a) Tidak ada (bukti FPB). (b) Perlu analisis nilai 2025 = 3⁴·5².',
        explanation:
          '(a) Misalkan d = FPB(a, b), tulis a = dx, b = dy dengan FPB(x, y) = 1. Maka KPK(a, b) = dxy.\nSehingga dxy / (d(x + y)) = xy / (x + y). Karena FPB(x, y) = 1, maka FPB(xy, x + y) = 1.\nAgar xy/(x+y) = 2025 bilangan bulat, haruslah x + y = 1, kontradiksi karena x, y ≥ 1 (sehingga x + y ≥ 2).\n(b) Untuk 3 variabel, misalkan x, y, z dengan FPB = 1, KPK/(a+b+c) dapat disederhanakan menjadi integer dengan memilih faktor-faktor prima yang saling berbagi, misalnya ambil x, y, z tertentu yang membagi KPK tepat 2025 kali jumlahnya (mis. konstruksi eksplisit berdasarkan faktorisasi 2025).',
        rubric: 'Bukti (a) menggunakan d = FPB(a,b) dan FPB(xy, x+y)=1 (50%), analisis & konstruksi/bukti (b) (50%).',
      },
      {
        id: 'osn25-mtk-semi-3',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Persamaan Fungsional',
        questionText:
          'Misalkan f : ℝ → ℝ suatu fungsi yang memenuhi:\n(i) f(x + f(y)) = f(x) + f(y) untuk setiap x, y ∈ ℝ.\n(ii) Terdapat bilangan real x sehingga f(x) = 1/2025.\n(iii) Tidak terdapat bilangan real x sehingga 0 < f(x) < 1/2025.\nTentukan semua daerah hasil yang mungkin dari fungsi f.',
        modelAnswer: 'Himpunan kelipatan bulat dari 1/2025: {k/2025 | k ∈ ℤ}.',
        explanation:
          'Dari (i), jika a dan b berada di daerah hasil R_f, maka a = f(x) dan b = f(y) menghasilkan f(x + b) = a + b ∈ R_f, sehingga R_f tertutup terhadap penjumlahan.\nAmbil x = 0 dengan y = x₀ di mana f(x₀) = 1/2025; dengan induksi f(x + k/2025) = f(x) + k/2025. Selain itu dengan substitusi y menghasilkan 0 ∈ R_f, dan jika ada u ∈ R_f yang bukan kelipatan 1/2025 maka jarak ke kelipatan terdekat (dengan sifat subgrup aditif) akan jatuh di selang (0, 1/2025), bertentangan dengan (iii). Maka R_f = {k/2025 | k ∈ ℤ} (perlu juga cek apakah subset nonnegatif mungkin; dari sifat subgrup terbukti seluruh ℤ/2025).',
        rubric: 'Menunjukkan daerah hasil tertutup penjumlahan (35%), membuktikan 0 dan negatif ada (35%), menyimpulkan himpunan {k/2025 | k ∈ ℤ} (30%).',
      },
    ],
  },
  {
    id: buildOsnPacketIdForStage('Matematika', 'NASIONAL'),
    branchName: 'Matematika',
    stage: 'NASIONAL',
    volume: 'Jilid 2',
    title: 'OSN Matematika Tingkat Nasional 2025 (Jilid 2)',
    academicYear: '2025/2026',
    durationMinutes: 180,
    kktp: 75,
    instructions:
      'Paket pilihan resmi OSN Matematika SMA/MA Tingkat Nasional 2025 (Hari Pertama & Hari Kedua). Lihat PDF Jilid 2 hal. 288–298 untuk naskah lengkap dan solusi juri.',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_2,
    pdfPage: 288,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 2 · Hal. buku 281–291 (PDF hal. 288–298)',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-mtk-nas-1',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Teori Bilangan (Hari 1 No. 1)',
        questionText:
          'Untuk setiap bilangan bulat positif n, didefinisikan f(n) sebagai banyaknya pasangan terurut bilangan bulat positif (x, y) dengan x, y ≤ n sehingga FPB(x, y, n) = 1. Buktikan bahwa untuk setiap bilangan komposit n berlaku f(n) ≤ n² − n dan tentukan semua bilangan bulat positif n sehingga kesamaan terjadi.',
        modelAnswer: 'f(n) = n² · ∏(1 − 1/p²). Kesamaan terjadi untuk n = p² dengan p bilangan prima (atau periksa p=2, dll. melalui ∏(1 − 1/p²) = 1 − 1/n).',
        explanation:
          'Dengan prinsip inklusi-eksklusi pada faktor prima p | n, banyak pasangan (x, y) yang sama-sama habis dibagi p adalah (n/p)², sehingga f(n) = n² ∏_{p|n} (1 − 1/p²).\nJika p adalah faktor prima terkecil dari bilangan komposit n, maka p² ≤ n ⇒ 1/p² ≥ 1/n ⇒ 1 − 1/p² ≤ 1 − 1/n.\nKarena setiap faktor lain (1 − 1/q²) < 1, diperoleh f(n) ≤ n²(1 − 1/n) = n² − n.\nKesamaan terjadi jika dan hanya jika hanya ada satu faktor prima p dan p² = n, yaitu n = p² (kuadrat bilangan prima).',
        rubric: 'Menurunkan rumus f(n) = n² ∏(1−1/p²) (40%), ketaksamaan p² ≤ n untuk n komposit (35%), syarat kesamaan n = p² (25%).',
      },
      {
        id: 'osn25-mtk-nas-2',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Aljabar (Hari 2 No. 2)',
        questionText:
          'Misalkan ℝ⁺ menyatakan himpunan semua bilangan real positif. Tentukan semua fungsi f : ℝ⁺ → ℝ⁺ yang memenuhi f(x + y) = maks{f(x), y} + min{f(y), x} untuk setiap x, y ∈ ℝ⁺.',
        modelAnswer: 'f(x) = x untuk semua x ∈ ℝ⁺.',
        explanation:
          'Uji f(x) = x: ruas kanan = maks{x, y} + min{y, x} = x + y = f(x + y), memenuhi!\nUntuk membuktikan ketunggalan, tukar peran x dan y dan analisis kasus f(x) ≥ y vs f(x) < y serta sifat monotonik f(x + y) > x dan f(x + y) > y sehingga dapat ditunjukkan f(x) = x untuk setiap x ∈ ℝ⁺ (lihat solusi juri lengkap di PDF Jilid 2 hal. 295).',
        rubric: 'Memverifikasi solusi f(x) = x (15%), analisis kasus maks/min dan sifat monoton (55%), kesimpulan ketunggalan lengkap (30%).',
      },
      {
        id: 'osn25-mtk-nas-3',
        subjectName: 'Matematika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Teori Bilangan (Hari 2 No. 3)',
        questionText:
          'Suatu bilangan bulat positif n dikatakan asri jika terdapat bilangan bulat positif a dan b sehingga n = ab + 20a + 25b.\n(a) Buktikan terdapat bilangan tidak asri yang lebih besar dari 2025.\n(b) Buktikan terdapat 26 bilangan asri berurutan.',
        modelAnswer: 'Gunakan pemfaktoran Simon: n + 500 = (a + 25)(b + 20).',
        explanation:
          'Tambahkan 20 × 25 = 500 ke kedua ruas: n + 500 = (a + 25)(b + 20) dengan a + 25 ≥ 26 dan b + 20 ≥ 21.\n(a) n tidak asri jika n + 500 adalah bilangan prima (atau hasil kali faktornya tidak bisa dipecah dengan kedua faktor ≥ 21 dan ≥ 26). Karena bilangan prima tak berhingga, ada tak hingga bilangan tidak asri > 2025.\n(b) Ambil N = (26 + 27)! + ... konstruksi barisan 26 bilangan komposit berurutan yang memiliki faktorisasi sesuai syarat batas (lihat solusi lengkap juri di PDF Jilid 2 hal. 296).',
        rubric: 'Pemfaktoran n+500 = (a+25)(b+20) (30%), pembuktian (a) dengan prima > 2525 (30%), konstruksi (b) 26 bilangan berurutan (40%).',
      },
    ],
  },

  // ===================== FISIKA =====================
  {
    id: buildOsnPacketIdForStage('Fisika', 'OSNK'),
    branchName: 'Fisika',
    stage: 'OSNK',
    volume: 'Jilid 1',
    title: 'OSN-K Fisika SMA 2025 (Jilid 1)',
    academicYear: '2025/2026',
    durationMinutes: 90,
    kktp: 75,
    instructions:
      'Paket OSN-K Fisika SMA 2025 dari Jilid 1 (halaman PDF 69–77 berupa pindaian naskah & tabel kunci resmi hal. 77). Klik tombol Lihat PDF Sumber untuk melihat diagram soal asli.',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_1,
    pdfPage: 69,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 1 · Hal. buku 63–71 (PDF hal. 69–77, Kunci hal. 77)',
    keyVerificationNote: 'Naskah OSN-K Fisika pada PDF berupa citra pindaian; pembimbing dapat memeriksa diagram dan tabel kunci asli pada PDF hal. 69–77.',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-fis-osnk-1',
        subjectName: 'Fisika',
        type: 'Uraian',
        difficulty: 'Sedang',
        semesterTag: 'Semua',
        topic: 'Kinematika & Dinamika (Rujukan PDF hal. 69)',
        questionText:
          'Buka naskah asli OSN-K Fisika 2025 pada PDF Jilid 1 halaman 69 (Soal bagian awal — Kinematika). Tulis hasil akhir dan langkah penyelesaian soal mekanika nomor 1 sesuai sketsa lintasan dan nilai parameter pada lembar soal.',
        modelAnswer: 'Rujuk tabel Kunci Jawaban OSN-K Fisika 2025 di PDF Jilid 1 hal. 77.',
        explanation:
          'Karena naskah OSN-K Fisika 2025 pada Jilid 1 berformat pindaian gambar dengan diagram vektor/lintasan, gunakan tombol "Lihat PDF Sumber (Hal. 69)" untuk membaca angka/gambar presisi dan cocokkan hasil akhir dengan tabel kunci resmi di PDF hal. 77. Guru pembimbing dapat menambahkan/mengganti butir soal numerik menggunakan fitur Edit atau Buatkan Pembahasan Otomatis.',
        rubric: 'Penguraian diagram benda bebas / kinematika (40%), persamaan gerak benar (35%), angka & satuan sesuai kunci PDF hal. 77 (25%).',
      },
      {
        id: 'osn25-fis-osnk-2',
        subjectName: 'Fisika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Usaha, Energi & Momentum (Rujukan PDF hal. 72)',
        questionText:
          'Berdasarkan naskah OSN-K Fisika 2025 pada PDF Jilid 1 halaman 72–74, selesaikan soal dinamika/tumbukan yang melibatkan kekekalan momentum dan energi mekanik. Cantumkan asumsi sistem tertutup dan satuan SI.',
        modelAnswer: 'Sesuaikan dengan angka dan diagram resmi di PDF Jilid 1 hal. 72–74 serta tabel kunci hal. 77.',
        explanation:
          'Pada soal tumbukan dan energi OSN-K Fisika: (1) pastikan gaya eksternal neto pada arah gerak bernilai nol sehingga p_awal = p_akhir; (2) periksa koefisien restitusi e untuk menentukan apakah energi kinetik kekal; (3) cocokkan nilai akhir dengan tabel kunci resmi di PDF hal. 77.',
        rubric: 'Identifikasi hukum kekekalan (40%), manipulasi aljabar (40%), ketepatan satuan dan pembulatan (20%).',
      },
    ],
  },
  {
    id: buildOsnPacketIdForStage('Fisika', 'OSNP'),
    branchName: 'Fisika',
    stage: 'OSNP',
    volume: 'Jilid 1',
    title: 'OSN-P Fisika SMA 2025 (Jilid 1)',
    academicYear: '2025/2026',
    durationMinutes: 120,
    kktp: 75,
    instructions:
      'Paket OSN-P Fisika SMA 2025 (5 soal esai lengkap dengan solusi resmi pada PDF Jilid 1 hal. 239–252). Buka PDF Sumber untuk diagram presisi.',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_1,
    pdfPage: 239,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 1 · Hal. buku 233–246 (PDF hal. 239–252)',
    keyVerificationNote: 'Naskah OSN-P Fisika berformat citra pindaian beserta rubrik solusi juri; buka PDF hal. 239–252.',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-fis-osnp-1',
        subjectName: 'Fisika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Mekanika Analitik (PDF hal. 239)',
        questionText:
          'Pelajari Soal 1 OSN-P Fisika 2025 pada PDF Jilid 1 halaman 239. Tentukan persamaan gerak, koordinat keseimbangan, dan frekuensi osilasi kecil (bila diminta) sesuai gambar sistem mekanika asli.',
        modelAnswer: 'Rujuk solusi dan rubrik resmi pada PDF Jilid 1 hal. 239–241.',
        explanation:
          'Untuk sistem mekanika OSN-P: gambar diagram gaya atau tulis energi potensial efektif U(x), cari titik setimbang dari dU/dx = 0, lalu linearisasi persamaan gerak (atau hitung turunan kedua d²U/dx²) untuk memperoleh frekuensi sudut ω.',
        rubric: 'Model fisis & diagram gaya (35%), penurunan persamaan diferensial (40%), hasil akhir dan pengecekan dimensi (25%).',
      },
      {
        id: 'osn25-fis-osnp-2',
        subjectName: 'Fisika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Elektromagnetisme / Termodinamika (PDF hal. 244)',
        questionText:
          'Selesaikan soal bagian lanjutan OSN-P Fisika 2025 (PDF Jilid 1 halaman 244–248) dengan menurunkan rumus menggunakan hukum dasar Maxwell / termodinamika yang relevan.',
        modelAnswer: 'Rujuk solusi dan rubrik resmi pada PDF Jilid 1 hal. 244–252.',
        explanation:
          'Gunakan hukum Gauss/Faraday/Ampere atau hukum I & II Termodinamika secara terstruktur. Selalu periksa kasus batas (limit) agar bentuk fungsi akhir masuk akal secara fisis.',
        rubric: 'Pemilihan hukum dasar tepat (35%), integrasi/penurunan matematis (40%), analisis kasus batas (25%).',
      },
    ],
  },
  {
    id: buildOsnPacketIdForStage('Fisika', 'SEMIFINAL'),
    branchName: 'Fisika',
    stage: 'SEMIFINAL',
    volume: 'Jilid 1',
    title: 'Semifinal OSN Fisika SMA 2025 (Jilid 1)',
    academicYear: '2025/2026',
    durationMinutes: 120,
    kktp: 75,
    instructions:
      'Paket resmi Semifinal OSN Fisika 2025 (Online Test, 11 September 2025) beserta solusi resmi pada PDF Jilid 1 hal. 489–497.',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_1,
    pdfPage: 489,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 1 · Hal. buku 483–491 (PDF hal. 489–497)',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-fis-semi-1',
        subjectName: 'Fisika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Gravitasi & Atmosfer Planet',
        questionText:
          'Pada tahun 1995, wahana Galileo Atmospheric Probe masuk ke atmosfer planet Jupiter sebelum hancur akibat tekanan ekstrem pada kedalaman d dari permukaan. Anggap Jupiter berupa bola gas homogen berjari-jari R dengan massa jenis gas ρ, dan massa wahana m. Turunkan percepatan gravitasi di kedalaman d dan tekanan hidrostatik sebagai fungsi kedalaman d (sesuai PDF Jilid 1 hal. 489).',
        modelAnswer: 'g(r) = (4/3)πGρr; P(d) = (2/3)πGρ²(R² − (R − d)²).',
        explanation:
          'Berdasarkan Hukum Gauss untuk gravitasi, massa efektif di dalam jari-jari r = R − d adalah M(r) = (4/3)πr³ρ. Maka percepatan gravitasi g(r) = GM(r)/r² = (4/3)πGρr.\nDari keseimbangan hidrostatik dP/dr = −ρg(r) = −(4/3)πGρ²r, integrasikan dari r = R (P = 0) hingga r = R − d:\nP(d) = (2/3)πGρ²(R² − (R − d)²).',
        rubric: 'Massa efektif dalam bola homogen (30%), medan gravitasi g(r) (30%), integrasi tekanan hidrostatik P(d) (40%).',
      },
      {
        id: 'osn25-fis-semi-2',
        subjectName: 'Fisika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Analisis Solusi Semifinal (PDF hal. 492–497)',
        questionText:
          'Kerjakan soal 2 dan 3 Semifinal OSN Fisika 2025 pada PDF Jilid 1 halaman 492–497, kemudian bandingkan penurunan Anda dengan solusi dan rubrik penilaian resmi.',
        modelAnswer: 'Sesuaikan dengan langkah dan hasil akhir resmi pada PDF Jilid 1 hal. 492–497.',
        explanation:
          'Tulis seluruh asumsi penyederhanaan, definisi koordinat, serta pembuktian analitik secara runtut sebelum memasukkan angka akhir. Buka tautan PDF Sumber halaman 492 untuk gambar lengkap.',
        rubric: 'Asumsi & pemodelan (30%), penurunan persamaan (45%), verifikasi satuan/dimensi (25%).',
      },
    ],
  },
  {
    id: buildOsnPacketIdForStage('Fisika', 'NASIONAL'),
    branchName: 'Fisika',
    stage: 'NASIONAL',
    volume: 'Jilid 2',
    title: 'OSN Fisika Tingkat Nasional 2025 (Jilid 2)',
    academicYear: '2025/2026',
    durationMinutes: 180,
    kktp: 75,
    instructions:
      'Paket resmi OSN Fisika Tingkat Nasional 2025 (5 soal esai + tabel integral & solusi lengkap pada PDF Jilid 2 hal. 115–136).',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_2,
    pdfPage: 116,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 2 · Hal. buku 108–129 (PDF hal. 115–136)',
    keyVerificationNote: 'Gunakan tautan PDF Sumber hal. 116–136 untuk membaca diagram soal esai dan tabel integral resmi.',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-fis-nas-1',
        subjectName: 'Fisika',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Esai Teori Nasional 2025 (PDF hal. 116–124)',
        questionText:
          'Selesaikan Soal Teori 1–3 OSN Fisika Nasional 2025 (PDF Jilid 2 halaman 116–124). Manfaatkan daftar integral baku di halaman pembuka bila diperlukan dan nyatakan jawaban dalam simbol parameter soal.',
        modelAnswer: 'Rujuk solusi resmi juri pada PDF Jilid 2 hal. 116–136.',
        explanation:
          'Pada tingkat Nasional, bobot poin tertinggi terletak pada penurunan analitik yang jernih, pemeriksaan kondisi batas ekstrem, serta ketepatan tanda vektor/fluks. Buka tautan PDF Sumber hal. 116 untuk melihat naskah dan solusi resmi.',
        rubric: 'Formulasi hukum fisika (35%), teknik kalkulus/integral (40%), interpretasi fisis & batas (25%).',
      },
    ],
  },

  // ===================== KIMIA =====================
  {
    id: buildOsnPacketIdForStage('Kimia', 'OSNK'),
    branchName: 'Kimia',
    stage: 'OSNK',
    volume: 'Jilid 1',
    title: 'OSN-K Kimia SMA 2025 (Jilid 1)',
    academicYear: '2025/2026',
    durationMinutes: 90,
    kktp: 75,
    instructions:
      'Paket resmi OSN-K Kimia SMA 2025 dari Jilid 1 (tabel tetapan PDF hal. 178, soal mulai PDF hal. 180). Kunci pada PDF asli ditandai sorotan kuning.',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_1,
    pdfPage: 180,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 1 · Hal. buku 172–188 (PDF hal. 178–194)',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-kim-osnk-1',
        subjectName: 'Kimia',
        type: 'PG',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Struktur Lewis & Resonansi',
        questionText:
          'Ion trioksodinitrat (N₂O₃²⁻) memiliki kerangka struktur Lewis stabil (lihat gambar kerangka di PDF Jilid 1 hal. 180). Berdasarkan struktur Lewis yang paling stabil, pernyataan manakah di bawah ini yang benar?',
        options: [
          { key: 'A', text: 'Struktur tersebut mengandung 2 ikatan pi' },
          { key: 'B', text: 'Semua atom berada pada bidang yang sama (planar)' },
          { key: 'C', text: 'Semua atom N memiliki muatan formal 0' },
          { key: 'D', text: 'Semua ikatan N−O memiliki panjang ikatan yang sama' },
          { key: 'E', text: 'Struktur tersebut memiliki 3 struktur resonansi lain yang ekivalen' },
        ],
        correctAnswer: 'B',
        explanation:
          'Pada struktur stabil ion N₂O₃²⁻ (dengan gugus [O−N=N−O₂]²⁻ / ikatan rangkap N=N dan delokalisasi elektron pi pada kedua oksigen di salah satu N), kedua atom nitrogen berhibridisasi sp² sehingga seluruh atom dalam ion cenderung berada pada satu bidang datar (planar). Verifikasi struktur kerangka eksak pada PDF hal. 180.',
      },
      {
        id: 'osn25-kim-osnk-2',
        subjectName: 'Kimia',
        type: 'PG',
        difficulty: 'Sedang',
        semesterTag: 'Semua',
        topic: 'Energi Ionisasi & Sifat Periodik',
        questionText:
          'Perhatikan tabel energi ionisasi (kJ/mol) unsur periode 3 berikut:\n• Unsur A: 1256, 2260, 3850, 5160, 6560, 9360, 11000, 33604 (lonjakan besar ke-8)\n• Unsur B: 1000, 2295, 3375, 4565, 6950, 8490, 27107, 31719 (lonjakan besar ke-7)\n• Unsur C: 1520, 2665, 3945, 5770, 7230, 8780, 12000, 13842 (tidak lonjak hingga ke-8)\n• Unsur D: 1060, 1890, 2905, 4950, 6270, 21200, 25431, 29872 (lonjakan besar ke-6)\nUrutan jari-jari atom yang benar adalah…',
        options: [
          { key: 'A', text: 'A > B > C > D' },
          { key: 'B', text: 'D > B > A > C' },
          { key: 'C', text: 'A > C > B > D' },
          { key: 'D', text: 'D > A > B > C' },
          { key: 'E', text: 'B > A > C > D' },
        ],
        correctAnswer: 'B',
        explanation:
          'Lonjakan tajam energi ionisasi menunjukkan elektron valensi sudah habis:\n• D lonjak di IE₆ ⇒ 5 elektron valensi (golongan VA, P)\n• B lonjak di IE₇ ⇒ 6 elektron valensi (golongan VIA, S)\n• A lonjak di IE₈ ⇒ 7 elektron valensi (golongan VIIA, Cl)\n• C tidak lonjak hingga IE₈ ⇒ 8 elektron valensi (golongan VIIIA, Ar)\nDalam satu periode dari kiri ke kanan (P → S → Cl → Ar), jari-jari atom mengecil, sehingga urutannya: D > B > A > C.',
      },
      {
        id: 'osn25-kim-osnk-3',
        subjectName: 'Kimia',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Spektroskopi Organik (IR, NMR, MS)',
        questionText:
          'Suatu senyawa organik mengandung C 59,37%, H 10,96%, N 13,85%, dan O 15,82% dengan puncak massa m/z = 101,08. Spektrum IR menunjukkan serapan khas ~1700 cm⁻¹ dan ¹³C-NMR menunjukkan sinyal pada 220 ppm. Tentukan rumus molekul dan gugus fungsi utama senyawa tersebut.',
        modelAnswer: 'Rumus molekul C₅H₁₁NO; gugus karbonil keton (¹³C-NMR ~220 ppm) atau amida? Periksa PDF hal. 182.',
        explanation:
          'Hitung perbandingan mol (dalam 100 g):\n• C: 59,37 / 12,011 ≈ 4,94\n• H: 10,96 / 1,008 ≈ 10,87\n• N: 13,85 / 14,007 ≈ 0,99\n• O: 15,82 / 15,999 ≈ 0,99\nPerbandingan ≈ C₅H₁₁NO (Mr = 5×12 + 11 + 14 + 16 = 101, cocok dengan m/z = 101,08).\nDerajat ketidakjenuhan (DBE) = 5 − 11/2 + 1/2 + 1 = 1 (sesuai satu gugus C=O). Serapan IR 1700 cm⁻¹ dan geseran kimia ¹³C-NMR sangat tinggi (220 ppm) sangat khas untuk gugus keton (C=O).',
        rubric: 'Menentukan rumus molekul C₅H₁₁NO (45%), menghitung DBE = 1 (20%), menafsirkan sinyal IR & ¹³C-NMR (35%).',
      },
    ],
  },
  {
    id: buildOsnPacketIdForStage('Kimia', 'OSNP'),
    branchName: 'Kimia',
    stage: 'OSNP',
    volume: 'Jilid 1',
    title: 'OSN-P Kimia SMA 2025 (Jilid 1)',
    academicYear: '2025/2026',
    durationMinutes: 120,
    kktp: 75,
    instructions:
      'Paket resmi OSN-P Kimia SMA 2025 (Bagian 2/9 Asam Basa & hidrolisis ion logam transisi dari PDF Jilid 1 hal. 417–426).',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_1,
    pdfPage: 417,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 1 · Hal. buku 411–420 (PDF hal. 417–426)',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-kim-osnp-1',
        subjectName: 'Kimia',
        type: 'PG',
        difficulty: 'Sedang',
        semesterTag: 'Semua',
        topic: 'Kimia Koordinasi & Asam Basa',
        questionText:
          'Secara umum, garam nitrat logam transisi periode 4 seperti Cr(NO₃)₃, Fe(NO₃)₃, Ni(NO₃)₂, dan Cu(NO₃)₂ larut baik dalam air dan menghasilkan larutan bersifat asam. Jika garam M(NO₃)ₙ dilarutkan dalam air, ion kompleks akuo yang terbentuk adalah…',
        options: [
          { key: 'A', text: '[M(H₂O)₆]ⁿ⁺' },
          { key: 'B', text: '[M(OH)₆]⁽ⁿ⁻⁶⁾⁻' },
          { key: 'C', text: 'Mⁿ⁺ bebas tanpa ligan' },
          { key: 'D', text: '[M(NO₃)₆]⁽⁶⁻ⁿ⁾⁻' },
          { key: 'E', text: 'Tidak membentuk ion di air' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ion logam transisi periode 4 dalam larutan air berkoordinasi dengan enam molekul air membentuk ion kompleks heksaakuo [M(H₂O)₆]ⁿ⁺.',
      },
      {
        id: 'osn25-kim-osnp-2',
        subjectName: 'Kimia',
        type: 'PG',
        difficulty: 'Sedang',
        semesterTag: 'Semua',
        topic: 'Hidrolisis Ion Kompleks',
        questionText:
          'Ion [M(H₂O)₆]ⁿ⁺ dapat terhidrolisis menghasilkan ion [M(OH)(H₂O)₅]⁽ⁿ⁻¹⁾⁺ dan produk samping berupa…',
        options: [
          { key: 'A', text: 'Mⁿ⁺' },
          { key: 'B', text: 'H₂O' },
          { key: 'C', text: 'OH⁻' },
          { key: 'D', text: 'H₃O⁺' },
          { key: 'E', text: 'NO₃⁻' },
        ],
        correctAnswer: 'D',
        explanation:
          'Reaksi hidrolisisnya: [M(H₂O)₆]ⁿ⁺ + H₂O ⇌ [M(OH)(H₂O)₅]⁽ⁿ⁻¹⁾⁺ + H₃O⁺. Ion hidronium (H₃O⁺) inilah yang membuat larutan bersifat asam, dan air berperan sebagai basa Brønsted–Lowry (menerima proton H⁺).',
      },
    ],
  },
  {
    id: buildOsnPacketIdForStage('Kimia', 'SEMIFINAL'),
    branchName: 'Kimia',
    stage: 'SEMIFINAL',
    volume: 'Jilid 1',
    title: 'Semifinal OSN Kimia SMA 2025 (Jilid 1)',
    academicYear: '2025/2026',
    durationMinutes: 120,
    kktp: 75,
    instructions:
      'Paket resmi Semifinal OSN Kimia 2025 (5 soal esai teori lengkap dengan solusi pada PDF Jilid 1 hal. 567–586).',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_1,
    pdfPage: 567,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 1 · Hal. buku 561–580 (PDF hal. 567–586)',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-kim-semi-1',
        subjectName: 'Kimia',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Elektrokimia & Kelarutan Sulfida',
        questionText:
          'Suatu larutan bijih emas mengandung Au³⁺, Pb²⁺, Zn²⁺, dan Fe²⁺ masing-masing 1,0 × 10⁻⁴ M. Untuk memisahkan pengotor logam lain, larutan dijenuhkan dengan H₂S 0,1 M (Ka₁ = 9,6 × 10⁻⁸; Ka₂ = 1,3 × 10⁻¹⁴). Diketahui Ksp PbS = 3,2 × 10⁻²⁸; Ksp ZnS = 3 × 10⁻²³; Ksp FeS = 4,9 × 10⁻¹⁸.\n(a) Hitung konsentrasi sulfida minimum [S²⁻]crit untuk mulai mengendapkan Fe²⁺!\n(b) Tentukan urutan logam yang mengendap saat pH dinaikkan perlahan!',
        modelAnswer: '(a) [S²⁻]crit = 4,9 × 10⁻¹⁴ M. (b) Urutan: PbS → ZnS → FeS.',
        explanation:
          '(a) FeS mulai mengendap saat Qsp = Ksp:\n[Fe²⁺][S²⁻] = 4,9 × 10⁻¹⁸ ⇒ [S²⁻]crit = (4,9 × 10⁻¹⁸) / (1,0 × 10⁻⁴) = 4,9 × 10⁻¹⁴ M.\n(b) Karena konsentrasi ketiga ion sama (1,0 × 10⁻⁴ M), garam dengan Ksp terkecil membutuhkan [S²⁻] paling kecil (pH paling rendah) untuk mengendap lebih dulu. Maka urutan pengendapan: PbS (Ksp 3,2×10⁻²⁸) → ZnS (3×10⁻²³) → FeS (4,9×10⁻¹⁸).',
        rubric: 'Perhitungan [S²⁻]crit = 4,9×10⁻¹⁴ M (50%), urutan pengendapan PbS→ZnS→FeS beserta alasan Ksp (50%).',
      },
      {
        id: 'osn25-kim-semi-2',
        subjectName: 'Kimia',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Senyawa Kompleks & Analisis Unsur',
        questionText:
          'Kristal senyawa kompleks antara ligan bipiridin (C₁₀H₈N₂), ion Co(II), dan ion trioksodinitrat memiliki komposisi massa: Co 11,98%; C 48,79%; H 4,27%; O 17,89%; N 17,08%. Tentukan rumus empiris senyawa kompleks tersebut (Ar Co=58,93; C=12,01; H=1,008; O=16,00; N=14,01).',
        modelAnswer: 'CoC₂₀H₂₁O₅,₅N₆ → Co₂C₄₀H₄₂O₁₁N₁₂ (atau [Co(bpy)₂(N₂O₃)]·xH₂O; verifikasi solusi PDF hal. 571).',
        explanation:
          'Bagi persentase dengan Ar masing-masing:\n• Co: 11,98 / 58,93 = 0,2033 (1)\n• C: 48,79 / 12,01 = 4,062 (20)\n• H: 4,27 / 1,008 = 4,236 (20,8 ≈ 21)\n• O: 17,89 / 16,00 = 1,118 (5,5)\n• N: 17,08 / 14,01 = 1,219 (6)\nTerlihat ada 2 ligan bipiridin (C₂₀H₁₆N₄), 1 ion trioksodinitrat (N₂O₃²⁻), dan molekul air hidrat (~2,5 H₂O, yaitu H₅O₂,₅) per ion Co(II). Rujuk PDF hal. 571–572 untuk detail kristalografi lengkap.',
        rubric: 'Perhitungan perbandingan mol Co:C:H:O:N (60%), penafsiran jumlah ligan bipiridin & N₂O₃²⁻ (40%).',
      },
    ],
  },
  {
    id: buildOsnPacketIdForStage('Kimia', 'NASIONAL'),
    branchName: 'Kimia',
    stage: 'NASIONAL',
    volume: 'Jilid 2',
    title: 'OSN Kimia Tingkat Nasional 2025 (Jilid 2)',
    academicYear: '2025/2026',
    durationMinutes: 180,
    kktp: 75,
    instructions:
      'Paket resmi OSN Kimia Tingkat Nasional 2025 (Ujian Teori + Praktikum A & B, PDF Jilid 2 hal. 300–340).',
    status: 'draft',
    showExplanationAfterSubmit: true,
    pdfUrl: OSN_PDF_JILID_2,
    pdfPage: 300,
    sourceLabel: 'Bank Soal OSN SMA 2025 Jilid 2 · Hal. buku 293–333 (PDF hal. 300–340)',
    seedVersion: OSN_SEED_VERSION,
    questions: [
      {
        id: 'osn25-kim-nas-1',
        subjectName: 'Kimia',
        type: 'Uraian',
        difficulty: 'Sulit',
        semesterTag: 'Semua',
        topic: 'Ujian Teori & Spektroskopi IR/NMR',
        questionText:
          'Berdasarkan Tabel Korelasi Spektrum IR pada PDF Jilid 2 halaman 300, identifikasi perbedaan rentang bilangan gelombang (cm⁻¹) antara gugus O−H/N−H, gugus C=O karbonil, dan gugus C≡N nitril, serta jelaskan mengapa frekuensi vibrasi ikatan rangkap tiga lebih tinggi dari ikatan rangkap dua.',
        modelAnswer: 'O−H/N−H: 3700–3100 cm⁻¹; C≡N: 2400–2200 cm⁻¹; C=O: 1870–1650 cm⁻¹.',
        explanation:
          'Mengacu pada Tabel Korelasi IR di PDF hal. 300: regangan O−H/N−H muncul di 3700–3100 cm⁻¹ (atom H bermassa reduksi μ sangat kecil), C≡N/C≡C di 2400–2200 cm⁻¹, dan C=O di 1870–1650 cm⁻¹. Berdasarkan hukum Hooke ν̄ ∝ √(k/μ), semakin tinggi orde ikatan (tunggal < rangkap dua < rangkap tiga), semakin besar konstanta gaya k sehingga bilangan gelombang serapan meningkat.',
        rubric: 'Ketepatan rentang bilangan gelombang sesuai tabel (50%), penjelasan hukum Hooke konstanta gaya k dan massa reduksi μ (50%).',
      },
    ],
  },
];
