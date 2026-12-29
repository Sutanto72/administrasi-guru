/**
 * Data statis lengkap 114 Surah Al-Qur'an, pemetaan 30 Juz -> Surah/Ayat,
 * materi Tata Cara Baca / Tajwid, daftar nama kelompok bunga,
 * serta helper kompresi foto bukti kegiatan Tadarus Rohis.
 */

export interface SurahMeta {
  number: number;
  name: string;
  arabicName: string;
  meaning: string;
  ayatCount: number;
}

export interface JuzSurahSlice {
  surahNumber: number;
  startAyat: number;
  endAyat: number;
}

export interface JuzMeta {
  juz: number;
  label: string;
  startSummary: string;
  slices: JuzSurahSlice[];
}

export interface TajwidRule {
  name: string;
  letters?: string;
  arabicExample: string;
  latinExample: string;
  explanation: string;
}

export interface TajwidSection {
  id: string;
  title: string;
  summary: string;
  rules: TajwidRule[];
}

export const ROHIS_FLOWER_PRESETS: string[] = [
  'Mawar',
  'Melati',
  'Anggrek',
  'Kenanga',
  'Dahlia',
  'Teratai',
  'Cempaka',
  'Lavender',
  'Kamboja',
  'Bougenville',
  'Seruni',
  'Sakura',
];

export const ROHIS_GROUP_NUMBER_PRESETS: string[] = Array.from(
  { length: 30 },
  (_, idx) => `Kelompok ${idx + 1}`,
);

export const SURAH_LIST: SurahMeta[] = [
  { number: 1, name: 'Al-Fatihah', arabicName: 'الفاتحة', meaning: 'Pembukaan', ayatCount: 7 },
  { number: 2, name: 'Al-Baqarah', arabicName: 'البقرة', meaning: 'Sapi Betina', ayatCount: 286 },
  { number: 3, name: 'Ali Imran', arabicName: 'آل عمران', meaning: 'Keluarga Imran', ayatCount: 200 },
  { number: 4, name: 'An-Nisa', arabicName: 'النساء', meaning: 'Wanita', ayatCount: 176 },
  { number: 5, name: 'Al-Ma\'idah', arabicName: 'المائدة', meaning: 'Hidangan', ayatCount: 120 },
  { number: 6, name: 'Al-An\'am', arabicName: 'الأنعام', meaning: 'Binatang Ternak', ayatCount: 165 },
  { number: 7, name: 'Al-A\'raf', arabicName: 'الأعراف', meaning: 'Tempat Tertinggi', ayatCount: 206 },
  { number: 8, name: 'Al-Anfal', arabicName: 'الأنفال', meaning: 'Rampasan Perang', ayatCount: 75 },
  { number: 9, name: 'At-Taubah', arabicName: 'التوبة', meaning: 'Pengampunan', ayatCount: 129 },
  { number: 10, name: 'Yunus', arabicName: 'يونس', meaning: 'Nabi Yunus', ayatCount: 109 },
  { number: 11, name: 'Hud', arabicName: 'هود', meaning: 'Nabi Hud', ayatCount: 123 },
  { number: 12, name: 'Yusuf', arabicName: 'يوسف', meaning: 'Nabi Yusuf', ayatCount: 111 },
  { number: 13, name: 'Ar-Ra\'d', arabicName: 'الرعد', meaning: 'Guruh', ayatCount: 43 },
  { number: 14, name: 'Ibrahim', arabicName: 'إبراهيم', meaning: 'Nabi Ibrahim', ayatCount: 52 },
  { number: 15, name: 'Al-Hijr', arabicName: 'الحجر', meaning: 'Bukit Batu', ayatCount: 99 },
  { number: 16, name: 'An-Nahl', arabicName: 'النحل', meaning: 'Lebah', ayatCount: 128 },
  { number: 17, name: 'Al-Isra', arabicName: 'الإسراء', meaning: 'Perjalanan Malam', ayatCount: 111 },
  { number: 18, name: 'Al-Kahf', arabicName: 'الكهف', meaning: 'Penghuni Gua', ayatCount: 110 },
  { number: 19, name: 'Maryam', arabicName: 'مريم', meaning: 'Maryam', ayatCount: 98 },
  { number: 20, name: 'Taha', arabicName: 'طه', meaning: 'Taha', ayatCount: 135 },
  { number: 21, name: 'Al-Anbiya', arabicName: 'الأنبياء', meaning: 'Para Nabi', ayatCount: 112 },
  { number: 22, name: 'Al-Hajj', arabicName: 'الحج', meaning: 'Haji', ayatCount: 78 },
  { number: 23, name: 'Al-Mu\'minun', arabicName: 'المؤمنون', meaning: 'Orang-orang Mukmin', ayatCount: 118 },
  { number: 24, name: 'An-Nur', arabicName: 'النور', meaning: 'Cahaya', ayatCount: 64 },
  { number: 25, name: 'Al-Furqan', arabicName: 'الفرقان', meaning: 'Pembeda', ayatCount: 77 },
  { number: 26, name: 'Asy-Syu\'ara', arabicName: 'الشعراء', meaning: 'Penyair', ayatCount: 227 },
  { number: 27, name: 'An-Naml', arabicName: 'النمل', meaning: 'Semut', ayatCount: 93 },
  { number: 28, name: 'Al-Qasas', arabicName: 'القصص', meaning: 'Kisah-kisah', ayatCount: 88 },
  { number: 29, name: 'Al-Ankabut', arabicName: 'العنكبوت', meaning: 'Laba-laba', ayatCount: 69 },
  { number: 30, name: 'Ar-Rum', arabicName: 'الروم', meaning: 'Bangsa Romawi', ayatCount: 60 },
  { number: 31, name: 'Luqman', arabicName: 'لقمان', meaning: 'Luqman', ayatCount: 34 },
  { number: 32, name: 'As-Sajdah', arabicName: 'السجدة', meaning: 'Sujud', ayatCount: 30 },
  { number: 33, name: 'Al-Ahzab', arabicName: 'الأحزاب', meaning: 'Golongan Bersekutu', ayatCount: 73 },
  { number: 34, name: 'Saba', arabicName: 'سبأ', meaning: 'Kaum Saba', ayatCount: 54 },
  { number: 35, name: 'Fatir', arabicName: 'فاطر', meaning: 'Pencipta', ayatCount: 45 },
  { number: 36, name: 'Yasin', arabicName: 'يس', meaning: 'Yasin', ayatCount: 83 },
  { number: 37, name: 'As-Saffat', arabicName: 'الصافات', meaning: 'Yang Bersaf-saf', ayatCount: 182 },
  { number: 38, name: 'Sad', arabicName: 'ص', meaning: 'Sad', ayatCount: 88 },
  { number: 39, name: 'Az-Zumar', arabicName: 'الزمر', meaning: 'Rombongan', ayatCount: 75 },
  { number: 40, name: 'Ghafir', arabicName: 'غافر', meaning: 'Yang Mengampuni', ayatCount: 85 },
  { number: 41, name: 'Fussilat', arabicName: 'فصلت', meaning: 'Yang Dijelaskan', ayatCount: 54 },
  { number: 42, name: 'Asy-Syura', arabicName: 'الشورى', meaning: 'Musyawarah', ayatCount: 53 },
  { number: 43, name: 'Az-Zukhruf', arabicName: 'الزخرف', meaning: 'Perhiasan', ayatCount: 89 },
  { number: 44, name: 'Ad-Dukhan', arabicName: 'الدخان', meaning: 'Kabut', ayatCount: 59 },
  { number: 45, name: 'Al-Jasiyah', arabicName: 'الجاثية', meaning: 'Yang Bertekuk Lutut', ayatCount: 37 },
  { number: 46, name: 'Al-Ahqaf', arabicName: 'الأحقاف', meaning: 'Bukit Pasir', ayatCount: 35 },
  { number: 47, name: 'Muhammad', arabicName: 'محمد', meaning: 'Nabi Muhammad', ayatCount: 38 },
  { number: 48, name: 'Al-Fath', arabicName: 'الفتح', meaning: 'Kemenangan', ayatCount: 29 },
  { number: 49, name: 'Al-Hujurat', arabicName: 'الحجرات', meaning: 'Kamar-kamar', ayatCount: 18 },
  { number: 50, name: 'Qaf', arabicName: 'ق', meaning: 'Qaf', ayatCount: 45 },
  { number: 51, name: 'Az-Zariyat', arabicName: 'الذاريات', meaning: 'Angin yang Menerbangkan', ayatCount: 60 },
  { number: 52, name: 'At-Tur', arabicName: 'الطور', meaning: 'Bukit', ayatCount: 49 },
  { number: 53, name: 'An-Najm', arabicName: 'النجم', meaning: 'Bintang', ayatCount: 62 },
  { number: 54, name: 'Al-Qamar', arabicName: 'القمر', meaning: 'Bulan', ayatCount: 55 },
  { number: 55, name: 'Ar-Rahman', arabicName: 'الرحمن', meaning: 'Yang Maha Pemurah', ayatCount: 78 },
  { number: 56, name: 'Al-Waqi\'ah', arabicName: 'الواقعة', meaning: 'Hari Kiamat', ayatCount: 96 },
  { number: 57, name: 'Al-Hadid', arabicName: 'الحديد', meaning: 'Besi', ayatCount: 29 },
  { number: 58, name: 'Al-Mujadilah', arabicName: 'المجادلة', meaning: 'Wanita yang Mengajukan Gugatan', ayatCount: 22 },
  { number: 59, name: 'Al-Hasyr', arabicName: 'الحشر', meaning: 'Pengusiran', ayatCount: 24 },
  { number: 60, name: 'Al-Mumtahanah', arabicName: 'الممتحنة', meaning: 'Wanita yang Diuji', ayatCount: 13 },
  { number: 61, name: 'As-Saff', arabicName: 'الصف', meaning: 'Satu Barisan', ayatCount: 14 },
  { number: 62, name: 'Al-Jumu\'ah', arabicName: 'الجمعة', meaning: 'Hari Jumat', ayatCount: 11 },
  { number: 63, name: 'Al-Munafiqun', arabicName: 'المنافقون', meaning: 'Orang-orang Munafik', ayatCount: 11 },
  { number: 64, name: 'At-Taghabun', arabicName: 'التغابن', meaning: 'Hari Ditampakkan Kesalahan', ayatCount: 18 },
  { number: 65, name: 'At-Talaq', arabicName: 'الطلاق', meaning: 'Talak', ayatCount: 12 },
  { number: 66, name: 'At-Tahrim', arabicName: 'التحريم', meaning: 'Mengharamkan', ayatCount: 12 },
  { number: 67, name: 'Al-Mulk', arabicName: 'الملك', meaning: 'Kerajaan', ayatCount: 30 },
  { number: 68, name: 'Al-Qalam', arabicName: 'القلم', meaning: 'Pena', ayatCount: 52 },
  { number: 69, name: 'Al-Haqqah', arabicName: 'الحاقة', meaning: 'Hari Kiamat', ayatCount: 52 },
  { number: 70, name: 'Al-Ma\'arij', arabicName: 'المعارج', meaning: 'Tempat Naik', ayatCount: 44 },
  { number: 71, name: 'Nuh', arabicName: 'نوح', meaning: 'Nabi Nuh', ayatCount: 28 },
  { number: 72, name: 'Al-Jinn', arabicName: 'الجن', meaning: 'Jin', ayatCount: 28 },
  { number: 73, name: 'Al-Muzzammil', arabicName: 'المزمل', meaning: 'Orang yang Berselimut', ayatCount: 20 },
  { number: 74, name: 'Al-Muddassir', arabicName: 'المدثر', meaning: 'Orang yang Berkemul', ayatCount: 56 },
  { number: 75, name: 'Al-Qiyamah', arabicName: 'القيامة', meaning: 'Hari Kiamat', ayatCount: 40 },
  { number: 76, name: 'Al-Insan', arabicName: 'الإنسان', meaning: 'Manusia', ayatCount: 31 },
  { number: 77, name: 'Al-Mursalat', arabicName: 'المرسلات', meaning: 'Malaikat yang Diutus', ayatCount: 50 },
  { number: 78, name: 'An-Naba', arabicName: 'النبأ', meaning: 'Berita Besar', ayatCount: 40 },
  { number: 79, name: 'An-Nazi\'at', arabicName: 'النازعات', meaning: 'Malaikat yang Mencabut', ayatCount: 46 },
  { number: 80, name: 'Abasa', arabicName: 'عبس', meaning: 'Ia Bermuka Masam', ayatCount: 42 },
  { number: 81, name: 'At-Takwir', arabicName: 'التكوير', meaning: 'Menggulung', ayatCount: 29 },
  { number: 82, name: 'Al-Infitar', arabicName: 'الانفطار', meaning: 'Terbelah', ayatCount: 19 },
  { number: 83, name: 'Al-Mutaffifin', arabicName: 'المطففين', meaning: 'Orang-orang yang Curang', ayatCount: 36 },
  { number: 84, name: 'Al-Insyiqaq', arabicName: 'الانشقاق', meaning: 'Terbelah', ayatCount: 25 },
  { number: 85, name: 'Al-Buruj', arabicName: 'البروج', meaning: 'Gugusan Bintang', ayatCount: 22 },
  { number: 86, name: 'At-Tariq', arabicName: 'الطارق', meaning: 'Yang Datang di Malam Hari', ayatCount: 17 },
  { number: 87, name: 'Al-A\'la', arabicName: 'الأعلى', meaning: 'Yang Paling Tinggi', ayatCount: 19 },
  { number: 88, name: 'Al-Ghasyiyah', arabicName: 'الغاشية', meaning: 'Hari Pembalasan', ayatCount: 26 },
  { number: 89, name: 'Al-Fajr', arabicName: 'الفجر', meaning: 'Fajar', ayatCount: 30 },
  { number: 90, name: 'Al-Balad', arabicName: 'البلد', meaning: 'Negeri', ayatCount: 20 },
  { number: 91, name: 'Asy-Syams', arabicName: 'الشمس', meaning: 'Matahari', ayatCount: 15 },
  { number: 92, name: 'Al-Lail', arabicName: 'الليل', meaning: 'Malam', ayatCount: 21 },
  { number: 93, name: 'Ad-Duha', arabicName: 'الضحى', meaning: 'Waktu Duha', ayatCount: 11 },
  { number: 94, name: 'Asy-Syarh', arabicName: 'الشرح', meaning: 'Melapangkan', ayatCount: 8 },
  { number: 95, name: 'At-Tin', arabicName: 'التين', meaning: 'Buah Tin', ayatCount: 8 },
  { number: 96, name: 'Al-Alaq', arabicName: 'العلق', meaning: 'Segumpal Darah', ayatCount: 19 },
  { number: 97, name: 'Al-Qadr', arabicName: 'القدر', meaning: 'Kemuliaan', ayatCount: 5 },
  { number: 98, name: 'Al-Bayyinah', arabicName: 'البينة', meaning: 'Pembuktian', ayatCount: 8 },
  { number: 99, name: 'Az-Zalzalah', arabicName: 'الزلزلة', meaning: 'Kegoncangan', ayatCount: 8 },
  { number: 100, name: 'Al-Adiyat', arabicName: 'العاديات', meaning: 'Berlari Kencang', ayatCount: 11 },
  { number: 101, name: 'Al-Qari\'ah', arabicName: 'القارعة', meaning: 'Hari Kiamat', ayatCount: 11 },
  { number: 102, name: 'At-Takasur', arabicName: 'التكاثر', meaning: 'Bermegah-megahan', ayatCount: 8 },
  { number: 103, name: 'Al-Asr', arabicName: 'العصر', meaning: 'Masa', ayatCount: 3 },
  { number: 104, name: 'Al-Humazah', arabicName: 'الهمزة', meaning: 'Pengumpat', ayatCount: 9 },
  { number: 105, name: 'Al-Fil', arabicName: 'الفيل', meaning: 'Gajah', ayatCount: 5 },
  { number: 106, name: 'Quraisy', arabicName: 'قريش', meaning: 'Suku Quraisy', ayatCount: 4 },
  { number: 107, name: 'Al-Ma\'un', arabicName: 'الماعون', meaning: 'Barang-barang yang Berguna', ayatCount: 7 },
  { number: 108, name: 'Al-Kausar', arabicName: 'الكوثر', meaning: 'Nikmat yang Berlimpah', ayatCount: 3 },
  { number: 109, name: 'Al-Kafirun', arabicName: 'الكافرون', meaning: 'Orang-orang Kafir', ayatCount: 6 },
  { number: 110, name: 'An-Nasr', arabicName: 'النصر', meaning: 'Pertolongan', ayatCount: 3 },
  { number: 111, name: 'Al-Lahab', arabicName: 'المسد', meaning: 'Gejolak Api', ayatCount: 5 },
  { number: 112, name: 'Al-Ikhlas', arabicName: 'الإخلاص', meaning: 'Ikhlas', ayatCount: 4 },
  { number: 113, name: 'Al-Falaq', arabicName: 'الفلق', meaning: 'Waktu Subuh', ayatCount: 5 },
  { number: 114, name: 'An-Nas', arabicName: 'الناس', meaning: 'Manusia', ayatCount: 6 },
];

const SURAH_BY_NO = new Map(SURAH_LIST.map((s) => [s.number, s]));

export function getSurahMeta(surahNumber: number): SurahMeta | undefined {
  return SURAH_BY_NO.get(surahNumber);
}

// Batas resmi 30 Juz Al-Qur'an (mushaf Madinah / standar Kemenag RI)
const JUZ_STARTS: Array<{ juz: number; surah: number; ayat: number }> = [
  { juz: 1, surah: 1, ayat: 1 },
  { juz: 2, surah: 2, ayat: 142 },
  { juz: 3, surah: 2, ayat: 253 },
  { juz: 4, surah: 3, ayat: 93 },
  { juz: 5, surah: 4, ayat: 24 },
  { juz: 6, surah: 4, ayat: 148 },
  { juz: 7, surah: 5, ayat: 82 },
  { juz: 8, surah: 6, ayat: 111 },
  { juz: 9, surah: 7, ayat: 88 },
  { juz: 10, surah: 8, ayat: 41 },
  { juz: 11, surah: 9, ayat: 93 },
  { juz: 12, surah: 11, ayat: 6 },
  { juz: 13, surah: 12, ayat: 53 },
  { juz: 14, surah: 15, ayat: 1 },
  { juz: 15, surah: 17, ayat: 1 },
  { juz: 16, surah: 18, ayat: 75 },
  { juz: 17, surah: 21, ayat: 1 },
  { juz: 18, surah: 23, ayat: 1 },
  { juz: 19, surah: 25, ayat: 21 },
  { juz: 20, surah: 27, ayat: 56 },
  { juz: 21, surah: 29, ayat: 46 },
  { juz: 22, surah: 33, ayat: 31 },
  { juz: 23, surah: 36, ayat: 28 },
  { juz: 24, surah: 39, ayat: 32 },
  { juz: 25, surah: 41, ayat: 47 },
  { juz: 26, surah: 46, ayat: 1 },
  { juz: 27, surah: 51, ayat: 31 },
  { juz: 28, surah: 58, ayat: 1 },
  { juz: 29, surah: 67, ayat: 1 },
  { juz: 30, surah: 78, ayat: 1 },
];

export const JUZ_LIST: JuzMeta[] = JUZ_STARTS.map((start, idx) => {
  const next = JUZ_STARTS[idx + 1];
  const endSurah = next ? (next.ayat === 1 ? next.surah - 1 : next.surah) : 114;
  const endAyat = next
    ? next.ayat === 1
      ? (SURAH_BY_NO.get(next.surah - 1)?.ayatCount ?? 1)
      : next.ayat - 1
    : 6;

  const slices: JuzSurahSlice[] = [];
  for (let s = start.surah; s <= endSurah; s++) {
    const meta = SURAH_BY_NO.get(s);
    if (!meta) continue;
    const sStart = s === start.surah ? start.ayat : 1;
    const sEnd = s === endSurah ? Math.min(endAyat, meta.ayatCount) : meta.ayatCount;
    if (sStart <= sEnd) {
      slices.push({ surahNumber: s, startAyat: sStart, endAyat: sEnd });
    }
  }
  const startSurahName = SURAH_BY_NO.get(start.surah)?.name || `Surah ${start.surah}`;
  const endSurahName = SURAH_BY_NO.get(endSurah)?.name || `Surah ${endSurah}`;
  return {
    juz: start.juz,
    label: `Juz ${start.juz}`,
    startSummary:
      start.surah === endSurah
        ? `${startSurahName} ${start.ayat}–${endAyat}`
        : `${startSurahName}:${start.ayat} s.d. ${endSurahName}:${endAyat}`,
    slices,
  };
});

export function getJuzMeta(juz: number): JuzMeta {
  return JUZ_LIST.find((j) => j.juz === juz) || JUZ_LIST[0];
}

export function getSurahOptionsForJuz(juz: number): Array<{
  surahNumber: number;
  name: string;
  arabicName: string;
  startAyat: number;
  endAyat: number;
}> {
  const meta = getJuzMeta(juz);
  return meta.slices.map((sl) => {
    const sm = SURAH_BY_NO.get(sl.surahNumber);
    return {
      surahNumber: sl.surahNumber,
      name: sm?.name || `Surah ${sl.surahNumber}`,
      arabicName: sm?.arabicName || '',
      startAyat: sl.startAyat,
      endAyat: sl.endAyat,
    };
  });
}

export const TAJWID_SECTIONS: TajwidSection[] = [
  {
    id: 'adab',
    title: '1. Adab & Tata Cara Membaca Al-Qur\'an',
    summary: 'Panduan persiapan sebelum, saat, dan sesudah tadarus agar bacaan bernilai ibadah dan khusyuk.',
    rules: [
      {
        name: 'Bersuci & Menghadap Kiblat',
        arabicExample: 'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',
        latinExample: 'Wa rattilil-Qur\'ana tartila',
        explanation: 'Disunahkan berwudhu, mengenakan pakaian bersih & sopan, duduk tenang menghadap kiblat, serta membaca dengan tartil (pelan, jelas makhraj dan tajwidnya).',
      },
      {
        name: 'Ta\'awudz & Basmalah',
        arabicExample: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ • بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        latinExample: 'A\'udzu billahi minasy-syaithanir-rajim • Bismillahir-rahmanir-rahim',
        explanation: 'Awali setiap tadarus dengan Ta\'awudz, lalu Basmalah setiap memulai awal surah (kecuali Surah At-Taubah).',
      },
      {
        name: 'Menutup Bacaan (Tashdiq / Doa)',
        arabicExample: 'صَدَقَ اللَّهُ الْعَظِيمُ',
        latinExample: 'Shadaqallahul-\'azhim',
        explanation: 'Akhiri bacaan dengan sopan, membaca doa khatam/doa setelah tadarus, dan menyimpan mushaf di tempat yang tinggi dan bersih.',
      },
    ],
  },
  {
    id: 'makhraj',
    title: '2. Makharijul Huruf (5 Tempat Keluar Huruf)',
    summary: 'Mengenali lokasi asal bunyi huruf hijaiyah agar tidak salah arti saat membaca Al-Qur\'an.',
    rules: [
      {
        name: 'Al-Jauf (Rongga Mulut & Tenggorokan)',
        letters: 'ا و ي (huruf mad)',
        arabicExample: 'نُوحِيهَا',
        latinExample: 'Nuhiha',
        explanation: 'Huruf mad panjang keluar mengalir dari rongga tenggorokan hingga mulut tanpa hambatan.',
      },
      {
        name: 'Al-Halq (Tenggorokan)',
        letters: 'ء هـ ع ح غ خ',
        arabicExample: 'يَعْمَلُونَ • أَحَدٌ',
        latinExample: 'Ya\'malun • Ahadun',
        explanation: 'Terbagi tiga: pangkal (ء هـ), tengah (ع ح), dan ujung tenggorokan (غ خ).',
      },
      {
        name: 'Al-Lisan (Lidah)',
        letters: '18 huruf (ق ك ج ش ي ض ل ن ر ط د ت ص ز س ظ ذ ث)',
        arabicExample: 'الضَّالِّينَ • الصِّرَاطَ',
        latinExample: 'Adh-dhallin • Ash-shirath',
        explanation: 'Sebagian besar huruf hijaiyah keluar dari pangkal, tengah, tepi, atau ujung lidah.',
      },
      {
        name: 'Asy-Syafatan (Dua Bibir)',
        letters: 'ف ب م و',
        arabicExample: 'الْحَمْدُ • وَبِرَحْمَتِهِ',
        latinExample: 'Al-hamdu • Wa birahmatih',
        explanation: 'Huruf ف dari bibir bawah bertemu gigi atas; ب dan م dengan merapatkan kedua bibir; و dengan membulatkan bibir.',
      },
      {
        name: 'Al-Khaisyum (Rongga Hidung)',
        letters: 'Suara dengung (Ghunnah)',
        arabicExample: 'إِنَّ • ثُمَّ',
        latinExample: 'Inna • Tsumma',
        explanation: 'Seluruh bacaan berdengung (nun/mim bertasydid, idgham bighunnah, ikhfa, iqlab) keluar melalui rongga hidung ±2 harakat.',
      },
    ],
  },
  {
    id: 'nun-mati',
    title: '3. Hukum Nun Mati (نْ) dan Tanwin (ـً ـٍ ـٌ)',
    summary: 'Lima hukum wajib yang paling sering dijumpai di setiap halaman Al-Qur\'an.',
    rules: [
      {
        name: 'Izhar Halqi (Jelas)',
        letters: 'ء هـ ع ح غ خ',
        arabicExample: 'مِنْ خَوْفٍ • عَلِيمٌ حَكِيمٌ',
        latinExample: 'Min khaufin • \'Alimun hakim',
        explanation: 'Dibaca jelas tanpa dengung dan tanpa jeda.',
      },
      {
        name: 'Idgham Bighunnah (Melebur & Dengung)',
        letters: 'ي ن م و',
        arabicExample: 'مَن يَقُولُ • هُدًى لِّلْمُتَّقِينَ (pengecualian Lam)',
        latinExample: 'May-yaqulu',
        explanation: 'Bunyi nun mati/tanwin dilebur ke huruf berikutnya disertai dengung 2 harakat (kecuali dalam satu kata seperti دُنْيَا dibaca Izhar Mutlaq).',
      },
      {
        name: 'Idgham Bilaghunnah (Melebur Tanpa Dengung)',
        letters: 'ل ر',
        arabicExample: 'مِن رَّبِّهِمْ • هُدًى لِّلْمُتَّقِينَ',
        latinExample: 'Mir-rabbihim • Hudal-lilmuttaqin',
        explanation: 'Bunyi nun mati/tanwin langsung melebur ke huruf ل atau ر tanpa dengung.',
      },
      {
        name: 'Iqlab (Berubah Menjadi Mim)',
        letters: 'ب',
        arabicExample: 'مِن بَعْدِ • سَمِيعٌ بَصِيرٌ',
        latinExample: 'Mim-ba\'di • Sami\'um-bashir',
        explanation: 'Bunyi nun mati/tanwin berubah menjadi bunyi mim tipis disertai dengung 2 harakat (bibir merapat ringan).',
      },
      {
        name: 'Ikhfa Haqiqi (Samar & Dengung)',
        letters: '15 huruf sisa (ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك)',
        arabicExample: 'مِن قَبْلِ • إِن كُنتُمْ',
        latinExample: 'Ming-qabli • Ing-kuntum',
        explanation: 'Dibaca samar antara Izhar dan Idgham disertai dengung 2 harakat; menebal sebelum huruf isti\'la (ص ض ط ظ ق).',
      },
    ],
  },
  {
    id: 'mim-mati',
    title: '4. Hukum Mim Mati (مْ)',
    summary: 'Tiga aturan sederhana setiap kali huruf mim sukun bertemu huruf hijaiyah.',
    rules: [
      {
        name: 'Ikhfa Syafawi',
        letters: 'ب',
        arabicExample: 'تَرْمِيهِم بِحِجَارَةٍ',
        latinExample: 'Tarmihim-bihijarah',
        explanation: 'Mim mati bertemu ba: dibaca samar di bibir disertai dengung 2 harakat.',
      },
      {
        name: 'Idgham Mimi (Mutamatsilain)',
        letters: 'م',
        arabicExample: 'لَهُم مَّغْفِرَةٌ',
        latinExample: 'Lahum-maghfirah',
        explanation: 'Mim mati bertemu mim: melebur menjadi satu mim bertasydid disertai dengung 2 harakat.',
      },
      {
        name: 'Izhar Syafawi',
        letters: '26 huruf selain م dan ب',
        arabicExample: 'أَنْعَمْتَ عَلَيْهِمْ',
        latinExample: 'An\'amta \'alaihim',
        explanation: 'Dibaca jelas tanpa dengung (hati-hati jangan didengungkan saat bertemu huruf و dan ف).',
      },
    ],
  },
  {
    id: 'qalqalah-ghunnah',
    title: '5. Ghunnah, Qalqalah & Hukum Bacaan Penting',
    summary: 'Memantulkan huruf qalqalah dan menjaga kadar dengung pada tasydid.',
    rules: [
      {
        name: 'Ghunnah Musyaddadah',
        letters: 'نّ dan مّ',
        arabicExample: 'إِنَّا • عَمَّ يَتَسَاءَلُونَ',
        latinExample: 'Innaa • \'Amma yatasa\'alun',
        explanation: 'Setiap nun atau mim bertasydid wajib didengungkan selama 2 harakat penuh.',
      },
      {
        name: 'Qalqalah Sugra (Pantulan Kecil)',
        letters: 'ق ط ب ج د (sukun di tengah kata)',
        arabicExample: 'يَدْخُلُونَ • أَبْصَارُهُمْ',
        latinExample: 'Yadkhulun • Absharuhum',
        explanation: 'Memantul ringan dan cepat tanpa terputus dari kata.',
      },
      {
        name: 'Qalqalah Kubra (Pantulan Besar)',
        letters: 'ق ط ب ج د (waqaf di akhir kata/ayat)',
        arabicExample: 'قُلْ هُوَ اللَّهُ أَحَدٌ • بِرَبِّ الْفَلَقِ',
        latinExample: 'Qul huwallahu ahad(e) • Birabbil-falaq(e)',
        explanation: 'Memantul lebih jelas dan tegas ketika berhenti (waqaf) pada salah satu huruf qalqalah.',
      },
    ],
  },
  {
    id: 'mad',
    title: '6. Hukum Mad (Panjang Pendek Bacaan)',
    summary: 'Panjang bacaan (harakat) sangat penting agar makna ayat tetap benar.',
    rules: [
      {
        name: 'Mad Thabi\'i (Asli) — 2 Harakat',
        arabicExample: 'قَالَ • يَقُولُ • قِيلَ',
        latinExample: 'Qala • Yaqulu • Qila',
        explanation: 'Fathah diikuti alif, dhammah diikuti wawu sukun, kasrah diikuti ya sukun. Dibaca 2 harakat (1 alif).',
      },
      {
        name: 'Mad Wajib Muttashil — 4–5 Harakat',
        arabicExample: 'جَاءَ • السَّمَاءِ',
        latinExample: 'Ja\'a • As-sama\'i',
        explanation: 'Mad Thabi\'i bertemu hamzah dalam satu kata. Wajib dipanjangkan 4 sampai 5 harakat.',
      },
      {
        name: 'Mad Jaiz Munfashil — 2, 4, atau 5 Harakat',
        arabicExample: 'بِمَا أُنزِلَ • يَا أَيُّهَا',
        latinExample: 'Bima unzila • Ya ayyuha',
        explanation: 'Mad Thabi\'i bertemu hamzah di lain kata. Lazim dibaca 4–5 harakat secara konsisten.',
      },
      {
        name: 'Mad Aridh Lissukun — 2, 4, atau 6 Harakat',
        arabicExample: 'الْعَالَمِينَ • نَسْتَعِينُ',
        latinExample: 'Al-\'alamin • Nasta\'in',
        explanation: 'Mad Thabi\'i diikuti huruf hidup yang dimatikan karena berhenti (waqaf) di akhir ayat.',
      },
      {
        name: 'Mad Lazim — 6 Harakat',
        arabicExample: 'وَلَا الضَّالِّينَ',
        latinExample: 'Wa ladh-dhallin',
        explanation: 'Mad bertemu huruf bertasydid atau sukun asli; wajib dipanjangkan penuh 6 harakat.',
      },
    ],
  },
  {
    id: 'waqaf',
    title: '7. Tanda Waqaf (Berhenti / Terus)',
    summary: 'Mengenal simbol berhenti di mushaf agar napas teratur dan makna ayat terjaga.',
    rules: [
      { name: 'Waqaf Lazim (مـ)', arabicExample: 'مـ', latinExample: 'Harus berhenti', explanation: 'Sangat dianjurkan/wajib berhenti agar makna tidak berubah.' },
      { name: 'Dilarang Berhenti (لا)', arabicExample: 'لا', latinExample: 'Laa (terus)', explanation: 'Jangan berhenti di sini karena kalimat belum selesai maknanya.' },
      { name: 'Waqaf Jaiz (ج)', arabicExample: 'ج', latinExample: 'Boleh berhenti / terus', explanation: 'Seimbang, boleh berhenti untuk mengambil napas maupun disambung.' },
      { name: 'Lebih Utama Berhenti (قلى)', arabicExample: 'قلى', latinExample: 'Al-waqfu aula', explanation: 'Berhenti lebih baik daripada terus.' },
      { name: 'Lebih Utama Terus (صلى)', arabicExample: 'صلى', latinExample: 'Al-washlu aula', explanation: 'Meneruskan bacaan lebih utama, namun boleh berhenti jika napas habis.' },
      { name: 'Waqaf Mu\'anaqah (∴ ... ∴)', arabicExample: '∴ ... ∴', latinExample: 'Berhenti di salah satu', explanation: 'Pilih berhenti di tanda titik tiga pertama atau kedua saja, tidak di keduanya.' },
    ],
  },
];

export function compressRohisProofPhoto(file: File, maxDim = 960, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('File bukti kegiatan harus berupa foto (JPG, PNG, atau WEBP).'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file foto bukti kegiatan.'));
    reader.onload = () => {
      const src = String(reader.result || '');
      const img = new Image();
      img.onerror = () => reject(new Error('Format foto tidak didukung atau file rusak.'));
      img.onload = () => {
        const ratio = Math.min(1, maxDim / Math.max(1, img.width), maxDim / Math.max(1, img.height));
        const w = Math.max(1, Math.round(img.width * ratio));
        const h = Math.max(1, Math.round(img.height * ratio));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const out = canvas.toDataURL('image/jpeg', quality);
        resolve(out);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

export function formatRohisReadingRange(item: {
  juz: number;
  surahName?: string | null;
  ayatStart?: number | null;
  ayatEnd?: number | null;
}): string {
  const base = `Juz ${item.juz}`;
  if (!item.surahName) return base;
  if (item.ayatStart && item.ayatEnd) {
    return `${base} · QS. ${item.surahName}: ${item.ayatStart}–${item.ayatEnd}`;
  }
  if (item.ayatStart) {
    return `${base} · QS. ${item.surahName}: ${item.ayatStart}`;
  }
  return `${base} · QS. ${item.surahName}`;
}
