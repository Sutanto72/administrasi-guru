import jsPDF from 'jspdf';
import {
  AlignmentType,
  BorderStyle,
  ExternalHyperlink,
  ImageRun,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from 'docx';
import {
  LOGO_LAMPUNG_DATA_URL,
  LOGO_LAMPUNG_HEIGHT,
  LOGO_LAMPUNG_WIDTH,
  LOGO_SMAN2_DATA_URL,
  LOGO_SMAN2_HEIGHT,
  LOGO_SMAN2_WIDTH,
} from './kopSuratAssets';

/**
 * Metadata resmi Kop Surat sesuai dokumen KOP_SMAN_2_BUAY_BAHUGA_fae40b58.pdf
 */
export const KOP_SURAT_META = {
  governmentLine: 'PEMERINTAH PROVINSI LAMPUNG',
  schoolName: 'SMA NEGERI 2 BUAY BAHUGA',
  addressLine: 'Alamat: Jl. Ryacudu 04, Kampung Suka Agung, Kecamatan Buay Bahuga, Kode Pos 34767',
  websitePrefix: 'Laman : sman2buaybahuga.sch.id, e-mail : ',
  websiteUrl: 'https://sman2buaybahuga.sch.id',
  email: 'sman02buaybahuga@gmail.com',
  fullContactLine: 'Laman : sman2buaybahuga.sch.id, e-mail : sman02buaybahuga@gmail.com',
  logoLampungPath: '/assets/logo-lampung.png',
  logoSchoolPath: '/assets/logo-sman2-buay-bahuga.png',
};

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Menggambar Kop Surat resmi SMAN 2 Buay Bahuga pada dokumen PDF (Portrait maupun Landscape)
 * lengkap dengan Logo Provinsi Lampung (kiri), Logo SMAN 2 Buay Bahuga (kanan),
 * teks resmi, tautan email biru bergaris bawah, dan garis penutup tebal hitam.
 * Mengembalikan posisi koordinat Y berikutnya untuk mulai menulis isi dokumen.
 */
export function drawOfficialKopSuratPdf(
  doc: jsPDF,
  options?: {
    marginX?: number;
    topY?: number;
    compact?: boolean;
  },
): number {
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = options?.marginX ?? (pageWidth > 240 ? 14 : 15);
  const topY = options?.topY ?? (options?.compact ? 7 : 10);
  const compact = Boolean(options?.compact);

  const logoHeight = compact ? 16.5 : 22.5;
  const leftLogoW = logoHeight * (LOGO_LAMPUNG_WIDTH / LOGO_LAMPUNG_HEIGHT);
  const rightLogoW = logoHeight * (LOGO_SMAN2_WIDTH / LOGO_SMAN2_HEIGHT);

  const leftLogoX = marginX;
  const rightLogoX = pageWidth - marginX - rightLogoW;

  // Logo Provinsi Lampung (kiri)
  doc.addImage(LOGO_LAMPUNG_DATA_URL, 'PNG', leftLogoX, topY, leftLogoW, logoHeight, 'logo_lampung', 'FAST');

  // Logo SMAN 2 Buay Bahuga (kanan)
  doc.addImage(
    LOGO_SMAN2_DATA_URL,
    'PNG',
    rightLogoX,
    topY,
    rightLogoW,
    logoHeight,
    'logo_sman2bb',
    'FAST',
  );

  // Titik tengah di antara kedua logo
  const textAreaLeft = leftLogoX + leftLogoW + 3;
  const textAreaRight = rightLogoX - 3;
  const centerX = (textAreaLeft + textAreaRight) / 2;

  const isWide = pageWidth > 240;

  // Baris 1: PEMERINTAH PROVINSI LAMPUNG
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(compact ? 10.5 : isWide ? 14 : 12.5);
  doc.text(KOP_SURAT_META.governmentLine, centerX, topY + (compact ? 4.2 : 5.6), { align: 'center' });

  // Baris 2: SMA NEGERI 2 BUAY BAHUGA
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(compact ? 14.5 : isWide ? 21 : 17.8);
  doc.text(KOP_SURAT_META.schoolName, centerX, topY + (compact ? 9.6 : 12.8), { align: 'center' });

  // Baris 3: Alamat
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(compact ? 6.8 : isWide ? 8.8 : 7.5);
  doc.text(KOP_SURAT_META.addressLine, centerX, topY + (compact ? 13.0 : 17.5), { align: 'center' });

  // Baris 4: Laman + email biru bergaris bawah
  const contactFontSize = compact ? 6.8 : isWide ? 8.8 : 7.5;
  const contactY = topY + (compact ? 15.9 : 21.3);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(contactFontSize);

  const prefixText = KOP_SURAT_META.websitePrefix;
  const emailText = KOP_SURAT_META.email;
  const prefixW = doc.getTextWidth(prefixText);
  const emailW = doc.getTextWidth(emailText);
  const totalW = prefixW + emailW;
  const startX = centerX - totalW / 2;

  doc.setTextColor(0, 0, 0);
  doc.text(prefixText, startX, contactY);

  doc.setTextColor(5, 99, 193);
  doc.text(emailText, startX + prefixW, contactY);
  doc.setDrawColor(5, 99, 193);
  doc.setLineWidth(compact ? 0.18 : 0.22);
  doc.line(startX + prefixW, contactY + 0.65, startX + prefixW + emailW, contactY + 0.65);

  // Garis tebal hitam penutup Kop Surat
  const lineY = topY + logoHeight + (compact ? 1.8 : 2.3);
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(compact ? 0.75 : 0.95);
  doc.line(marginX, lineY, pageWidth - marginX, lineY);

  // Kembalikan state warna default
  doc.setTextColor(0, 0, 0);
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.2);

  return lineY + (compact ? 4.2 : 6.5);
}

/**
 * Membangun tabel Kop Surat resmi SMAN 2 Buay Bahuga untuk dokumen Microsoft Word (.docx)
 * lengkap dengan Logo Provinsi Lampung, Logo SMAN 2 Buay Bahuga, teks resmi,
 * email biru bergaris bawah, dan garis penutup tebal hitam.
 */
export function buildOfficialKopSuratWordTable(): Table {
  const lampungBytes = dataUrlToUint8Array(LOGO_LAMPUNG_DATA_URL);
  const schoolBytes = dataUrlToUint8Array(LOGO_SMAN2_DATA_URL);

  const noneBorder = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const bottomThickBorder = { style: BorderStyle.SINGLE, size: 22, color: '000000' };

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: noneBorder,
      left: noneBorder,
      right: noneBorder,
      insideHorizontal: noneBorder,
      insideVertical: noneBorder,
      bottom: bottomThickBorder,
    },
    rows: [
      new TableRow({
        children: [
          // Logo Provinsi Lampung (kiri)
          new TableCell({
            width: { size: 14, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            borders: { top: noneBorder, left: noneBorder, right: noneBorder, bottom: bottomThickBorder },
            margins: { top: 20, bottom: 110, left: 0, right: 60 },
            children: [
              new Paragraph({
                alignment: AlignmentType.LEFT,
                spacing: { before: 0, after: 0 },
                children: [
                  new ImageRun({
                    data: lampungBytes,
                    transformation: { width: 58, height: 65 },
                    type: 'png',
                  }),
                ],
              }),
            ],
          }),

          // Teks Kop Surat Resmi (tengah)
          new TableCell({
            width: { size: 72, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            borders: { top: noneBorder, left: noneBorder, right: noneBorder, bottom: bottomThickBorder },
            margins: { top: 10, bottom: 110, left: 40, right: 40 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 20 },
                children: [
                  new TextRun({
                    text: KOP_SURAT_META.governmentLine,
                    font: 'Arial',
                    size: 24,
                    color: '000000',
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 35 },
                children: [
                  new TextRun({
                    text: KOP_SURAT_META.schoolName,
                    font: 'Arial',
                    bold: true,
                    size: 34,
                    color: '000000',
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 15 },
                children: [
                  new TextRun({
                    text: KOP_SURAT_META.addressLine,
                    font: 'Arial',
                    bold: true,
                    size: 15,
                    color: '000000',
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 0 },
                children: [
                  new TextRun({
                    text: KOP_SURAT_META.websitePrefix,
                    font: 'Arial',
                    bold: true,
                    size: 15,
                    color: '000000',
                  }),
                  new ExternalHyperlink({
                    link: `mailto:${KOP_SURAT_META.email}`,
                    children: [
                      new TextRun({
                        text: KOP_SURAT_META.email,
                        font: 'Arial',
                        bold: true,
                        size: 15,
                        color: '0563C1',
                        underline: {},
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          // Logo SMAN 2 Buay Bahuga (kanan)
          new TableCell({
            width: { size: 14, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            borders: { top: noneBorder, left: noneBorder, right: noneBorder, bottom: bottomThickBorder },
            margins: { top: 20, bottom: 110, left: 60, right: 0 },
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                spacing: { before: 0, after: 0 },
                children: [
                  new ImageRun({
                    data: schoolBytes,
                    transformation: { width: 64, height: 65 },
                    type: 'png',
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
