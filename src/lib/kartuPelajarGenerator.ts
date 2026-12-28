import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { SCHOOL_IDENTITY } from './constants';
import { uploadBlobToUserDrive, type DriveUploadResult } from './googleDrive';

export interface KartuPelajarStudent {
  id: string;
  full_name: string;
  nisn: string;
  birth_place: string;
  birth_date: string;
  gender: 'L' | 'P' | string;
  address: string;
  class_name: string;
}

export type KartuPelajarLayoutMode = 'side-by-side' | 'duplex' | 'front-only' | 'back-only';
export type KartuPelajarPaper = 'a4' | 'f4';

export interface KartuPelajarConfig {
  headerLine1: string;
  headerLine2: string;
  headerLine3: string;
  headerLine4: string;
  headerLine5: string;
  placeLabel: string;
  dateMode: 'auto' | 'manual';
  manualDateText: string;
  principalTitle: string;
  principalName: string;
  principalNip: string;
  showStamp: boolean;
  customStampDataUrl: string | null;
  janjiPelajarTitle: string;
  janjiPelajarItems: string[];
}

export const CARD_WIDTH_MM = 85.6;
export const CARD_HEIGHT_MM = 54;

const SETTINGS_STORAGE_KEY = 'sman2bb_kartu_pelajar_config_v1';

export const DEFAULT_JANJI_PELAJAR: string[] = [
  'Taqwa terhadap Tuhan Yang Maha Esa, abdi terhadap tanah air dan bangsa, setia kepada Pancasila dan UUD 1945.',
  'Adab terhadap orang tua, hormat terhadap guru, serta menjunjung tinggi derajat dan martabat sekolah.',
  'Belajar dengan sungguh-sungguh, sebagai bekal masa depan bangsa.',
  'Berprestasi dalam rangka, mengisi kemerdekaan.',
  'Menjadi warga masyarakat yang baik, dan pemuda Indonesia yang bertanggung jawab.',
];

export const SAMPLE_KARTU_PELAJAR_STUDENT: KartuPelajarStudent = {
  id: 'sample-anjeli',
  full_name: 'ANJELI KIRANA RAMADHANI',
  nisn: '0083354037',
  birth_place: 'GARUT',
  birth_date: '2008-09-04',
  gender: 'P',
  address: 'Desa/Kel. Bumi Harjo, Kec. Buay Bahuga',
  class_name: 'XI',
};

export function formatIndonesianDateFromObj(date: Date): string {
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function getDefaultKartuPelajarConfig(): KartuPelajarConfig {
  return {
    headerLine1: 'PEMERINTAH PROVINSI LAMPUNG',
    headerLine2: 'DINAS PENDIDIKAN DAN KEBUDAYAAN',
    headerLine3: 'SMAN 2 BUAY BAHUGA',
    headerLine4: 'NSS: 301120814020 NPSN: 10810192 AKREDITASI A',
    headerLine5: 'Jl. Ryacudu 04, Kampung Suka Agung, Kec. Buay Bahuga, Kab. Way Kanan, Prov. Lampung',
    placeLabel: 'Way Kanan',
    dateMode: 'auto',
    manualDateText: formatIndonesianDateFromObj(new Date()),
    principalTitle: 'Kepala SMAN 2 BUAY BAHUGA',
    principalName: 'APRIYANI, S.Si., M.M.Pd',
    principalNip: '19720405 200501 2 005',
    showStamp: true,
    customStampDataUrl: null,
    janjiPelajarTitle: 'Janji Pelajar',
    janjiPelajarItems: [...DEFAULT_JANJI_PELAJAR],
  };
}

export function loadKartuPelajarConfig(): KartuPelajarConfig {
  const fallback = getDefaultKartuPelajarConfig();
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<KartuPelajarConfig>;
    return {
      ...fallback,
      ...parsed,
      janjiPelajarItems:
        Array.isArray(parsed.janjiPelajarItems) && parsed.janjiPelajarItems.length > 0
          ? parsed.janjiPelajarItems.slice(0, 8)
          : fallback.janjiPelajarItems,
    };
  } catch {
    return fallback;
  }
}

export function saveKartuPelajarConfig(config: KartuPelajarConfig): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore storage quota errors
  }
}

export function formatGenderLabel(gender: string): string {
  const g = String(gender || '').trim().toUpperCase();
  if (g === 'L' || g.startsWith('LAKI')) return 'Laki-laki';
  if (g === 'P' || g.startsWith('PEREMPUAN') || g.startsWith('WANITA')) return 'Perempuan';
  return gender || '-';
}

export function formatBirthDisplay(birthPlace: string, birthDate: string): string {
  const place = String(birthPlace || '').trim();
  const dateStr = String(birthDate || '').trim();
  if (place && dateStr) return `${place}, ${dateStr}`;
  return place || dateStr || '-';
}

export function resolveCardIssueDate(config: KartuPelajarConfig): string {
  if (config.dateMode === 'manual' && config.manualDateText.trim()) {
    return config.manualDateText.trim();
  }
  return formatIndonesianDateFromObj(new Date());
}

export function buildKartuPelajarQrPayload(student: KartuPelajarStudent): string {
  const ttl = formatBirthDisplay(student.birth_place, student.birth_date);
  const jk = formatGenderLabel(student.gender);
  return [
    `Pelajar ${SCHOOL_IDENTITY.schoolName}`,
    `Nama: ${student.full_name || '-'}`,
    `NISN: ${student.nisn || '-'}`,
    `Tempat, Tgl. Lahir: ${ttl}`,
    `Jenis Kelamin: ${jk}`,
    `Alamat: ${student.address || '-'}`,
  ].join('\n');
}

export async function generateQrDataUrl(text: string, sizePx = 260): Promise<string> {
  return QRCode.toDataURL(text, {
    width: sizePx,
    margin: 1,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#0F172A',
      light: '#FFFFFF',
    },
  });
}

const assetCache = new Map<string, string>();

export async function loadAssetAsDataUrl(url: string): Promise<string | null> {
  if (assetCache.has(url)) return assetCache.get(url) || null;
  try {
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const blob = await resp.blob();
    const dataUrl = await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = String(reader.result || '');
        resolve(res.startsWith('data:image/') ? res : null);
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
    if (dataUrl) assetCache.set(url, dataUrl);
    return dataUrl;
  } catch {
    return null;
  }
}

export function resizeStampFileToDataUrl(file: File, maxW = 500, maxH = 300): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar stempel/TTD.'));
    reader.onload = () => {
      const src = String(reader.result || '');
      if (!src.startsWith('data:image/')) {
        reject(new Error('Format file harus berupa gambar PNG/JPG/WEBP.'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('File gambar tidak valid.'));
      img.onload = () => {
        const ratio = Math.min(1, maxW / Math.max(1, img.width), maxH / Math.max(1, img.height));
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
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/png'));
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

function getImageFormat(dataUrl: string): 'PNG' | 'JPEG' | 'WEBP' {
  if (dataUrl.startsWith('data:image/jpeg') || dataUrl.startsWith('data:image/jpg')) return 'JPEG';
  if (dataUrl.startsWith('data:image/webp')) return 'WEBP';
  return 'PNG';
}

function drawFrontCard(
  doc: jsPDF,
  x: number,
  y: number,
  student: KartuPelajarStudent,
  config: KartuPelajarConfig,
  assets: { logoLeft: string | null; logoRight: string | null; stamp: string | null },
) {
  const w = CARD_WIDTH_MM;
  const h = CARD_HEIGHT_MM;

  // Background gradasi halus biru muda-putih
  doc.setFillColor(246, 249, 253);
  doc.rect(x, y, w, h, 'F');

  // Aksen pita diagonal sudut kanan atas & kiri bawah (serasi depan-belakang)
  doc.setFillColor(18, 62, 114);
  doc.triangle(x + w - 19, y, x + w, y, x + w, y + 11, 'F');
  doc.setFillColor(196, 154, 58);
  doc.triangle(x + w - 21.5, y, x + w - 19, y, x + w, y + 11, 'F');

  doc.setFillColor(18, 62, 114);
  doc.triangle(x, y + h - 10, x, y + h, x + 22, y + h, 'F');
  doc.setFillColor(196, 154, 58);
  doc.triangle(x, y + h - 11.8, x, y + h - 10, x + 22, y + h, 'F');

  // Bingkai halus kartu
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.25);
  doc.rect(x, y, w, h, 'S');

  // Watermark garis tipis lembut di tengah
  doc.setFillColor(235, 242, 250);
  doc.circle(x + w / 2, y + h * 0.62, 14, 'F');

  // Header Kop dengan Logo Kiri & Kanan
  const kopY = y + 2.3;
  if (assets.logoLeft) {
    try {
      doc.addImage(assets.logoLeft, getImageFormat(assets.logoLeft), x + 3.2, kopY, 7.6, 8.8);
    } catch {
      // skip broken asset
    }
  }
  if (assets.logoRight) {
    try {
      doc.addImage(assets.logoRight, getImageFormat(assets.logoRight), x + w - 12.2, kopY + 0.3, 8.8, 8.5);
    } catch {
      // skip broken asset
    }
  }

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.1);
  doc.text(config.headerLine1, x + w / 2, y + 4.4, { align: 'center', maxWidth: w - 26 });
  doc.setFontSize(5.7);
  doc.text(config.headerLine2, x + w / 2, y + 6.7, { align: 'center', maxWidth: w - 26 });
  doc.setFontSize(6.8);
  doc.setTextColor(11, 31, 58);
  doc.text(config.headerLine3, x + w / 2, y + 9.2, { align: 'center', maxWidth: w - 26 });
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(4.5);
  doc.setTextColor(30, 41, 59);
  doc.text(config.headerLine4, x + w / 2, y + 11.2, { align: 'center', maxWidth: w - 24 });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(4.1);
  doc.text(config.headerLine5, x + w / 2, y + 13.0, { align: 'center', maxWidth: w - 6 });

  // Garis Kop Ganda
  doc.setDrawColor(11, 31, 58);
  doc.setLineWidth(0.5);
  doc.line(x + 2.8, y + 13.9, x + w - 2.8, y + 13.9);
  doc.setLineWidth(0.18);
  doc.line(x + 2.8, y + 14.5, x + w - 2.8, y + 14.5);

  // Judul KARTU PELAJAR
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(11, 31, 58);
  doc.text('KARTU PELAJAR', x + w / 2, y + 18.4, { align: 'center' });

  // Biodata Siswa
  const rows: Array<[string, string, boolean]> = [
    ['Nama', student.full_name || '-', true],
    ['NISN', student.nisn || '-', false],
    ['Tempat, Tgl. Lahir', formatBirthDisplay(student.birth_place, student.birth_date), false],
    ['Jenis Kelamin', formatGenderLabel(student.gender), false],
    ['Alamat', student.address || '-', false],
  ];
  const labelX = x + 6.5;
  const colonX = x + 28.0;
  const valX = x + 29.8;
  const maxValW = w - 33.5;
  let curY = y + 22.8;

  for (const [label, value, isBold] of rows) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.7);
    doc.setTextColor(30, 41, 59);
    doc.text(label, labelX, curY);
    doc.text(':', colonX, curY);

    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.setTextColor(15, 23, 42);
    const lines = doc.splitTextToSize(String(value || '-'), maxValW) as string[];
    const limited = lines.slice(0, 2);
    doc.text(limited, valX, curY);
    curY += limited.length > 1 ? 4.8 : 3.25;
  }

  // Blok Tanda Tangan Kepala Sekolah (kanan bawah)
  const issueDate = resolveCardIssueDate(config);
  const sigX = x + 49.5;
  const sigTopY = y + 38.6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(5.0);
  doc.setTextColor(15, 23, 42);
  doc.text(`${config.placeLabel}, ${issueDate}`, sigX, sigTopY);
  doc.text(config.principalTitle, sigX, sigTopY + 2.3);

  // Stempel & Tanda Tangan
  if (config.showStamp && assets.stamp) {
    try {
      doc.addImage(assets.stamp, getImageFormat(assets.stamp), sigX - 5.2, sigTopY + 1.2, 24.5, 11.2);
    } catch {
      // skip
    }
  }

  // Nama & NIP Kepsek
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.0);
  doc.text(config.principalName || '-', sigX, sigTopY + 11.2);
  const nameWidth = doc.getTextWidth(config.principalName || '-');
  doc.setLineWidth(0.18);
  doc.setDrawColor(15, 23, 42);
  doc.line(sigX, sigTopY + 11.7, sigX + Math.max(16, nameWidth), sigTopY + 11.7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(4.6);
  doc.text(`NIP. ${config.principalNip || '-'}`, sigX, sigTopY + 13.5);
}

function drawBackCard(
  doc: jsPDF,
  x: number,
  y: number,
  config: KartuPelajarConfig,
  qrDataUrl: string | null,
) {
  const w = CARD_WIDTH_MM;
  const h = CARD_HEIGHT_MM;

  // Latar lembut
  doc.setFillColor(246, 249, 253);
  doc.rect(x, y, w, h, 'F');

  // Pita diagonal kanan atas & kiri bawah sesuai foto halaman 2 PDF
  doc.setFillColor(18, 62, 114);
  doc.triangle(x + w - 26, y, x + w, y, x + w, y + 18, 'F');
  doc.setFillColor(196, 154, 58);
  doc.triangle(x + w - 28.5, y, x + w - 26, y, x + w, y + 18, 'F');

  doc.setFillColor(18, 62, 114);
  doc.triangle(x, y + h - 19, x, y + h, x + 28, y + h, 'F');
  doc.setFillColor(196, 154, 58);
  doc.triangle(x, y + h - 21.4, x, y + h - 19, x + 28, y + h, 'F');

  // Bingkai
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.25);
  doc.rect(x, y, w, h, 'S');

  // Judul Janji Pelajar
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text(config.janjiPelajarTitle || 'Janji Pelajar', x + 7.2, y + 9.2);

  // Daftar 5 Poin Janji Pelajar
  let curY = y + 14.0;
  const textMaxW = 39.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(5.05);
  doc.setTextColor(15, 23, 42);

  config.janjiPelajarItems.forEach((item, idx) => {
    doc.text(`${idx + 1}.`, x + 7.2, curY);
    const lines = doc.splitTextToSize(item.trim(), textMaxW) as string[];
    doc.text(lines, x + 10.6, curY);
    curY += Math.max(1, lines.length) * 2.55 + 1.15;
  });

  // Kotak QR Code kanan
  const qrSize = 27.5;
  const qrX = x + w - qrSize - 4.8;
  const qrY = y + 14.2;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.2);
  doc.rect(qrX - 1.2, qrY - 1.2, qrSize + 2.4, qrSize + 2.4, 'FD');

  if (qrDataUrl) {
    try {
      doc.addImage(qrDataUrl, 'PNG', qrX, qrY, qrSize, qrSize);
    } catch {
      // skip
    }
  }
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(4.2);
  doc.setTextColor(30, 41, 59);
  doc.text('Scan Data Pelajar', qrX + qrSize / 2, qrY + qrSize + 3.2, { align: 'center' });
}

export interface KartuPelajarSheetLayout {
  paper: KartuPelajarPaper;
  layoutMode: KartuPelajarLayoutMode;
  orientation: 'portrait' | 'landscape';
  pageW: number;
  pageH: number;
  cols: number;
  rows: number;
  gapX: number;
  gapY: number;
  /** Jumlah siswa per lembar (untuk side-by-side = rows; untuk lainnya = cols * rows) */
  studentsPerSheet: number;
  /** Jumlah sisi kartu fisik per lembar (selalu cols * rows) */
  cardSidesPerSheet: number;
  label: string;
}

export function calculateKartuPelajarSheetLayout(
  paper: KartuPelajarPaper,
  layoutMode: KartuPelajarLayoutMode,
): KartuPelajarSheetLayout {
  const baseW = paper === 'f4' ? 215 : 210;
  const baseH = paper === 'f4' ? 330 : 297;
  const marginX = 9;
  const marginTop = 13;
  const marginBottom = 9;
  const gapX = 6;
  const gapY = 6;

  const evaluate = (orientation: 'portrait' | 'landscape') => {
    const pageW = orientation === 'portrait' ? baseW : baseH;
    const pageH = orientation === 'portrait' ? baseH : baseW;
    const usableW = pageW - marginX * 2;
    const usableH = pageH - marginTop - marginBottom;
    const maxCols = Math.max(1, Math.floor((usableW + gapX) / (CARD_WIDTH_MM + gapX)));
    const maxRows = Math.max(1, Math.floor((usableH + gapY) / (CARD_HEIGHT_MM + gapY)));
    const cols = layoutMode === 'side-by-side' ? (maxCols >= 2 ? 2 : 1) : maxCols;
    const rows = maxRows;
    const studentsPerSheet = layoutMode === 'side-by-side' ? (cols >= 2 ? rows : 0) : cols * rows;
    const cardSidesPerSheet = cols * rows;
    return { orientation, pageW, pageH, cols, rows, studentsPerSheet, cardSidesPerSheet };
  };

  const portrait = evaluate('portrait');
  const landscape = evaluate('landscape');
  const best =
    landscape.studentsPerSheet > portrait.studentsPerSheet
      ? landscape
      : portrait.studentsPerSheet > landscape.studentsPerSheet
        ? portrait
        : portrait;

  const paperName = paper === 'f4' ? 'F4/Folio' : 'A4';
  const orientLabel = best.orientation === 'landscape' ? 'Lanskap' : 'Potret';
  const unitLabel =
    layoutMode === 'side-by-side'
      ? `${best.studentsPerSheet} siswa/lembar (${best.cardSidesPerSheet} sisi)`
      : `${best.cardSidesPerSheet} kartu/lembar (${best.cols}×${best.rows})`;

  return {
    paper,
    layoutMode,
    orientation: best.orientation,
    pageW: best.pageW,
    pageH: best.pageH,
    cols: best.cols,
    rows: best.rows,
    gapX,
    gapY,
    studentsPerSheet: Math.max(1, best.studentsPerSheet),
    cardSidesPerSheet: best.cardSidesPerSheet,
    label: `${paperName} ${orientLabel} · ${unitLabel}`,
  };
}

function drawCropMarks(doc: jsPDF, x: number, y: number, w: number, h: number) {
  const offset = 0.8;
  const len = 2.8;
  doc.setDrawColor(100, 116, 139);
  doc.setLineWidth(0.18);
  doc.setLineDashPattern([], 0);

  // Kiri atas
  doc.line(x - offset - len, y, x - offset, y);
  doc.line(x, y - offset - len, x, y - offset);
  // Kanan atas
  doc.line(x + w + offset, y, x + w + offset + len, y);
  doc.line(x + w, y - offset - len, x + w, y - offset);
  // Kiri bawah
  doc.line(x - offset - len, y + h, x - offset, y + h);
  doc.line(x, y + h + offset, x, y + h + offset + len);
  // Kanan bawah
  doc.line(x + w + offset, y + h, x + w + offset + len, y + h);
  doc.line(x + w, y + h + offset, x + w, y + h + offset + len);

  // Garis potong halus di tepi kartu
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.15);
  doc.setLineDashPattern([1, 1], 0);
  doc.rect(x - 0.15, y - 0.15, w + 0.3, h + 0.3, 'S');
  doc.setLineDashPattern([], 0);
}

export async function buildKartuPelajarPdfBlob(
  students: KartuPelajarStudent[],
  config: KartuPelajarConfig,
  layoutMode: KartuPelajarLayoutMode,
  paper: KartuPelajarPaper = 'a4',
  showCropMarks = true,
): Promise<Blob> {
  const safeStudents = students.length > 0 ? students : [SAMPLE_KARTU_PELAJAR_STUDENT];
  const sheet = calculateKartuPelajarSheetLayout(paper, layoutMode);
  const doc = new jsPDF({
    orientation: sheet.orientation,
    unit: 'mm',
    format: [Math.min(sheet.pageW, sheet.pageH), Math.max(sheet.pageW, sheet.pageH)],
  });

  const [logoLeft, logoRight, defaultStamp] = await Promise.all([
    loadAssetAsDataUrl('/assets/logo-lampung.png'),
    loadAssetAsDataUrl('/assets/logo-sman2-buay-bahuga.png'),
    loadAssetAsDataUrl('/assets/stempel-ttd-kepsek.png'),
  ]);
  const stamp = config.customStampDataUrl || defaultStamp;
  const assets = { logoLeft, logoRight, stamp };

  const qrMap = new Map<string, string>();
  if (layoutMode !== 'front-only') {
    await Promise.all(
      safeStudents.map(async (st) => {
        try {
          const url = await generateQrDataUrl(buildKartuPelajarQrPayload(st), 300);
          qrMap.set(st.id, url);
        } catch {
          // ignore single QR error
        }
      }),
    );
  }

  const { pageW, pageH, cols, rows, gapX, gapY } = sheet;
  const gridW = cols * CARD_WIDTH_MM + (cols - 1) * gapX;
  const gridH = rows * CARD_HEIGHT_MM + (rows - 1) * gapY;
  const startX = (pageW - gridW) / 2;
  const startY = Math.max(12, (pageH - gridH) / 2 + 1.5);
  const totalSheets = Math.max(1, Math.ceil(safeStudents.length / sheet.studentsPerSheet));

  const drawPageHeader = (text: string) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(71, 85, 105);
    doc.text(text, pageW / 2, 7.2, { align: 'center' });
  };

  if (layoutMode === 'side-by-side') {
    const perPage = sheet.studentsPerSheet;
    for (let p = 0; p < totalSheets; p++) {
      if (p > 0) doc.addPage();
      drawPageHeader(
        `Kartu Pelajar ${SCHOOL_IDENTITY.schoolName} — ATM/KTP (85,6 × 54 mm) · ${sheet.label} · Hal. ${p + 1}/${totalSheets}${showCropMarks ? ' · Ada Tanda Potong' : ''}`,
      );

      const slice = safeStudents.slice(p * perPage, (p + 1) * perPage);
      const pageStartY = slice.length === 1 ? (pageH - CARD_HEIGHT_MM) / 2 : startY;

      slice.forEach((st, idx) => {
        const y = pageStartY + idx * (CARD_HEIGHT_MM + gapY);
        const frontX = startX;
        const backX = startX + CARD_WIDTH_MM + gapX;

        drawFrontCard(doc, frontX, y, st, config, assets);
        drawBackCard(doc, backX, y, config, qrMap.get(st.id) || null);

        if (showCropMarks) {
          drawCropMarks(doc, frontX, y, CARD_WIDTH_MM, CARD_HEIGHT_MM);
          drawCropMarks(doc, backX, y, CARD_WIDTH_MM, CARD_HEIGHT_MM);
          // Garis lipat/potong tengah + label kecil
          const midX = frontX + CARD_WIDTH_MM + gapX / 2;
          doc.setDrawColor(100, 116, 139);
          doc.setLineDashPattern([1.2, 1.2], 0);
          doc.line(midX, y - 2.6, midX, y + CARD_HEIGHT_MM + 2.6);
          doc.setLineDashPattern([], 0);
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(4.2);
          doc.setTextColor(100, 116, 139);
          doc.text('Potong / Lipat', midX, y - 3.2, { align: 'center' });
        }
      });
    }
  } else if (layoutMode === 'duplex') {
    const perPage = sheet.studentsPerSheet;
    for (let p = 0; p < totalSheets; p++) {
      if (p > 0) doc.addPage();
      const slice = safeStudents.slice(p * perPage, (p + 1) * perPage);

      drawPageHeader(
        `Tampak DEPAN — Kartu Pelajar ${SCHOOL_IDENTITY.schoolName} · ${sheet.label} · Hal. ${p * 2 + 1}/${totalSheets * 2}`,
      );
      slice.forEach((st, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const x = startX + c * (CARD_WIDTH_MM + gapX);
        const y = startY + r * (CARD_HEIGHT_MM + gapY);
        drawFrontCard(doc, x, y, st, config, assets);
        if (showCropMarks) drawCropMarks(doc, x, y, CARD_WIDTH_MM, CARD_HEIGHT_MM);
      });

      // Halaman Belakang (cermin kolom kiri <-> kanan agar akurat saat cetak bolak-balik tepi panjang)
      doc.addPage();
      drawPageHeader(
        `Tampak BELAKANG (Bolak-balik / Flip Long Edge) — ${sheet.label} · Hal. ${p * 2 + 2}/${totalSheets * 2}`,
      );
      slice.forEach((st, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const mirroredCol = cols - 1 - c;
        const x = startX + mirroredCol * (CARD_WIDTH_MM + gapX);
        const y = startY + r * (CARD_HEIGHT_MM + gapY);
        drawBackCard(doc, x, y, config, qrMap.get(st.id) || null);
        if (showCropMarks) drawCropMarks(doc, x, y, CARD_WIDTH_MM, CARD_HEIGHT_MM);
      });
    }
  } else {
    const perPage = sheet.studentsPerSheet;
    for (let p = 0; p < totalSheets; p++) {
      if (p > 0) doc.addPage();
      const slice = safeStudents.slice(p * perPage, (p + 1) * perPage);
      drawPageHeader(
        `${layoutMode === 'front-only' ? 'Tampak DEPAN' : 'Tampak BELAKANG'} — Kartu Pelajar ${SCHOOL_IDENTITY.schoolName} · ${sheet.label} · Hal. ${p + 1}/${totalSheets}`,
      );
      slice.forEach((st, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const x = startX + c * (CARD_WIDTH_MM + gapX);
        const y = startY + r * (CARD_HEIGHT_MM + gapY);
        if (layoutMode === 'front-only') {
          drawFrontCard(doc, x, y, st, config, assets);
        } else {
          drawBackCard(doc, x, y, config, qrMap.get(st.id) || null);
        }
        if (showCropMarks) drawCropMarks(doc, x, y, CARD_WIDTH_MM, CARD_HEIGHT_MM);
      });
    }
  }

  return doc.output('blob');
}

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function buildKartuPelajarHtml(
  students: KartuPelajarStudent[],
  config: KartuPelajarConfig,
  layoutMode: KartuPelajarLayoutMode,
  paper: KartuPelajarPaper = 'a4',
  showCropMarks = true,
): Promise<string> {
  const safeStudents = students.length > 0 ? students : [SAMPLE_KARTU_PELAJAR_STUDENT];
  const sheet = calculateKartuPelajarSheetLayout(paper, layoutMode);
  const [logoLeft, logoRight, defaultStamp] = await Promise.all([
    loadAssetAsDataUrl('/assets/logo-lampung.png'),
    loadAssetAsDataUrl('/assets/logo-sman2-buay-bahuga.png'),
    loadAssetAsDataUrl('/assets/stempel-ttd-kepsek.png'),
  ]);
  const stamp = config.customStampDataUrl || defaultStamp;
  const issueDate = resolveCardIssueDate(config);

  const cardsHtml = await Promise.all(
    safeStudents.map(async (st) => {
      const qr = layoutMode === 'front-only' ? '' : await generateQrDataUrl(buildKartuPelajarQrPayload(st), 260);
      const cropClass = showCropMarks ? ' has-crop' : '';
      const front = `
        <div class="card-wrap${cropClass}">
          <div class="card front">
            <div class="ribbon-tr"></div>
            <div class="ribbon-bl"></div>
            <div class="kop">
              ${logoLeft ? `<img class="logo-l" src="${logoLeft}" alt="Logo Lampung" />` : ''}
              <div class="kop-text">
                <div class="k1">${escapeHtml(config.headerLine1)}</div>
                <div class="k2">${escapeHtml(config.headerLine2)}</div>
                <div class="k3">${escapeHtml(config.headerLine3)}</div>
                <div class="k4">${escapeHtml(config.headerLine4)}</div>
                <div class="k5">${escapeHtml(config.headerLine5)}</div>
              </div>
              ${logoRight ? `<img class="logo-r" src="${logoRight}" alt="Logo Sekolah" />` : ''}
            </div>
            <div class="title">KARTU PELAJAR</div>
            <table class="bio">
              <tr><td>Nama</td><td>:</td><td class="bold">${escapeHtml(st.full_name || '-')}</td></tr>
              <tr><td>NISN</td><td>:</td><td>${escapeHtml(st.nisn || '-')}</td></tr>
              <tr><td>Tempat, Tgl. Lahir</td><td>:</td><td>${escapeHtml(formatBirthDisplay(st.birth_place, st.birth_date))}</td></tr>
              <tr><td>Jenis Kelamin</td><td>:</td><td>${escapeHtml(formatGenderLabel(st.gender))}</td></tr>
              <tr><td>Alamat</td><td>:</td><td>${escapeHtml(st.address || '-')}</td></tr>
            </table>
            <div class="sig">
              <div>${escapeHtml(config.placeLabel)}, ${escapeHtml(issueDate)}</div>
              <div>${escapeHtml(config.principalTitle)}</div>
              ${config.showStamp && stamp ? `<img class="stamp" src="${stamp}" alt="Stempel TTD" />` : '<div class="sig-gap"></div>'}
              <div class="sig-name">${escapeHtml(config.principalName)}</div>
              <div>NIP. ${escapeHtml(config.principalNip)}</div>
            </div>
          </div>
        </div>
      `;
      const back = `
        <div class="card-wrap${cropClass}">
          <div class="card back">
            <div class="ribbon-tr-lg"></div>
            <div class="ribbon-bl-lg"></div>
            <div class="back-grid">
              <div>
                <div class="janji-title">${escapeHtml(config.janjiPelajarTitle)}</div>
                <ol class="janji-list">
                  ${config.janjiPelajarItems.map((it) => `<li>${escapeHtml(it)}</li>`).join('')}
                </ol>
              </div>
              <div class="qr-box">
                ${qr ? `<img src="${qr}" alt="QR Code Pelajar" />` : ''}
                <div class="qr-cap">Scan Data Pelajar</div>
              </div>
            </div>
          </div>
        </div>
      `;
      if (layoutMode === 'front-only') return front;
      if (layoutMode === 'back-only') return back;
      return `<div class="pair">${front}${showCropMarks ? '<div class="fold-cut" title="Garis Lipat / Potong"></div>' : ''}${back}</div>`;
    }),
  );

  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Kartu Pelajar — ${escapeHtml(SCHOOL_IDENTITY.schoolName)}</title>
<style>
  @page { size: ${sheet.pageW}mm ${sheet.pageH}mm; margin: 8mm; }
  * { box-sizing: border-box; }
  body { margin: 0; padding: 14px; font-family: Arial, sans-serif; background: #f1f5f9; color: #0f172a; }
  .toolbar { text-align: center; margin-bottom: 12px; }
  .toolbar p { margin: 4px 0 8px; font-size: 12px; color: #475569; }
  .toolbar button { background: #0b1f3a; color: #fff; border: 0; padding: 8px 18px; border-radius: 6px; font-weight: 700; cursor: pointer; }
  .grid { display: flex; flex-wrap: wrap; justify-content: center; gap: 4mm; }
  .pair { display: flex; flex-wrap: nowrap; align-items: stretch; gap: 2.5mm; break-inside: avoid; page-break-inside: avoid; }
  .fold-cut { width: 0; border-left: 0.35mm dashed #64748b; margin: -0.8mm 0; }
  .card-wrap { position: relative; padding: 0.8mm; break-inside: avoid; page-break-inside: avoid; }
  .card-wrap.has-crop::before, .card-wrap.has-crop::after { content: ''; position: absolute; inset: 0; border: 0.2mm dashed #94a3b8; pointer-events: none; }
  .card { position: relative; width: 85.6mm; height: 54mm; background: linear-gradient(135deg,#f8fbff,#eaf1fb); border: 0.3mm solid #94a3b8; overflow: hidden; padding: 2.2mm 3mm; }
  .ribbon-tr { position: absolute; top:0; right:0; width: 20mm; height: 11mm; background: linear-gradient(210deg,#123e72 0 70%,#c49a3a 70% 80%,transparent 80%); pointer-events:none; }
  .ribbon-bl { position: absolute; bottom:0; left:0; width: 22mm; height: 10mm; background: linear-gradient(28deg,#123e72 0 68%,#c49a3a 68% 78%,transparent 78%); pointer-events:none; }
  .ribbon-tr-lg { position: absolute; top:0; right:0; width: 27mm; height: 18mm; background: linear-gradient(215deg,#123e72 0 66%,#c49a3a 66% 75%,transparent 75%); pointer-events:none; }
  .ribbon-bl-lg { position: absolute; bottom:0; left:0; width: 28mm; height: 19mm; background: linear-gradient(34deg,#123e72 0 66%,#c49a3a 66% 75%,transparent 75%); pointer-events:none; }
  .kop { display: flex; align-items: center; justify-content: space-between; border-bottom: 1.5px double #0b1f3a; padding-bottom: 1mm; position: relative; z-index: 1; }
  .logo-l { width: 7.2mm; height: 8.4mm; object-fit: contain; }
  .logo-r { width: 8.4mm; height: 8.2mm; object-fit: contain; }
  .kop-text { flex: 1; text-align: center; line-height: 1.18; padding: 0 1mm; }
  .k1 { font-size: 5.8pt; font-weight: 700; }
  .k2 { font-size: 5.5pt; font-weight: 700; }
  .k3 { font-size: 6.8pt; font-weight: 800; color: #0b1f3a; }
  .k4 { font-size: 4.3pt; font-weight: 700; }
  .k5 { font-size: 3.9pt; }
  .title { text-align: center; font-weight: 800; font-size: 8.2pt; color: #0b1f3a; margin: 1.4mm 0 1.2mm; position: relative; z-index: 1; letter-spacing: 0.4px; }
  .bio { width: 100%; border-collapse: collapse; font-size: 5.6pt; position: relative; z-index: 1; margin-left: 2mm; }
  .bio td { padding: 0.35mm 0.4mm; vertical-align: top; }
  .bio td:first-child { width: 21mm; }
  .bio td:nth-child(2) { width: 2mm; }
  .bio .bold { font-weight: 700; }
  .sig { position: absolute; right: 3.5mm; bottom: 2mm; width: 35mm; font-size: 4.8pt; line-height: 1.2; z-index: 1; }
  .stamp { position: absolute; left: -5mm; top: 1mm; width: 23mm; height: auto; opacity: 0.9; pointer-events: none; }
  .sig-gap { height: 5.8mm; }
  .sig-name { margin-top: 6mm; font-weight: 700; text-decoration: underline; }
  .back-grid { display: grid; grid-template-columns: 1fr 29mm; gap: 3mm; align-items: center; height: 100%; padding: 2mm 1.5mm; position: relative; z-index: 1; }
  .janji-title { font-size: 9.2pt; font-weight: 800; margin-bottom: 1.6mm; }
  .janji-list { margin: 0; padding-left: 3.6mm; font-size: 4.9pt; line-height: 1.32; }
  .janji-list li { margin-bottom: 0.9mm; }
  .qr-box { background: #fff; border: 0.25mm solid #cbd5e1; padding: 1.2mm; text-align: center; }
  .qr-box img { width: 26mm; height: 26mm; display: block; }
  .qr-cap { font-size: 4pt; font-weight: 700; margin-top: 0.6mm; color: #334155; }
  @media print { body { background: #fff; padding: 0; } .toolbar { display: none; } }
</style>
</head>
<body>
  <div class="toolbar">
    <p>Otomatis: <strong>${escapeHtml(sheet.label)}</strong> · ${safeStudents.length} siswa${showCropMarks ? ' · Dengan tanda potong' : ''}</p>
    <button onclick="window.print()">Cetak Kartu Pelajar (${escapeHtml(paper === 'f4' ? 'F4' : 'A4')})</button>
  </div>
  <div class="grid">${cardsHtml.join('\n')}</div>
</body>
</html>`;
}

export async function saveKartuPelajarPdfToDrive(
  blob: Blob,
  fileName: string,
  description: string,
): Promise<DriveUploadResult> {
  return uploadBlobToUserDrive({
    blob,
    fileName,
    mimeType: 'application/pdf',
    category: 'dokumen',
    description,
  });
}
