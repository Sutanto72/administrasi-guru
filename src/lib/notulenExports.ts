import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { saveAs } from 'file-saver';
import { formatIndonesianDateOnly, SCHOOL_IDENTITY } from './constants';
import { publishExportedDocument } from './exportShareBridge';
import { TATIB_2026_META } from './tatib2026';
import { buildOfficialKopSuratWordTable, drawOfficialKopSuratPdf } from './kopSurat';

export interface NotulenRapatData {
  id: string;
  title: string;
  meetingType: string;
  meetingDate: string;
  meetingTime: string;
  location: string;
  chairperson: string;
  secretary: string;
  participants: string;
  pembahasan: string;
  keputusan: string;
  tindakLanjut: string;
  rawTranscript?: string;
  photoLinks?: Array<{ name: string; url: string; fileId?: string }>;
  photoDataUrls?: string[];
  driveMetaFileId?: string;
  driveMetaUrl?: string;
  updatedAt: string;
}

function makeFileSlug(title: string, date: string): string {
  const cleanTitle = (title || 'notulen_rapat')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 42);
  const cleanDate = (date || new Date().toISOString().slice(0, 10)).replace(/[^0-9-]/g, '');
  return `notulen_${cleanTitle}_${cleanDate}`;
}

export function buildNotulenPdfBlob(
  data: NotulenRapatData,
  options?: { includePhotos?: boolean },
): { blob: Blob; fileName: string } {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi SMAN 2 Buay Bahuga
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 10 });

  // Judul Notulen
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('NOTULEN RAPAT', pageWidth / 2, afterKopY + 4, { align: 'center' });
  doc.setFontSize(10.5);
  doc.text((data.title || 'Rapat Sekolah').toUpperCase(), pageWidth / 2, afterKopY + 10, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`${data.meetingType} · Tahun Ajaran ${SCHOOL_IDENTITY.defaultAcademicYear}`, pageWidth / 2, afterKopY + 15.5, {
    align: 'center',
  });

  // Tabel Identitas Rapat
  autoTable(doc, {
    startY: afterKopY + 20,
    margin: { left: 15, right: 15 },
    theme: 'grid',
    styles: { fontSize: 9.2, cellPadding: 2.2, textColor: [20, 20, 20], lineColor: [148, 163, 184] },
    columnStyles: {
      0: { cellWidth: 44, fontStyle: 'bold', fillColor: [241, 245, 249] },
      1: { cellWidth: pageWidth - 74 },
    },
    body: [
      ['Hari / Tanggal', data.meetingDate || formatIndonesianDateOnly()],
      ['Waktu', data.meetingTime || '-'],
      ['Tempat', data.location || `Ruang Rapat ${SCHOOL_IDENTITY.schoolName}`],
      ['Pimpinan Rapat', data.chairperson || TATIB_2026_META.principalName],
      ['Notulis', data.secretary || '-'],
      ['Peserta / Daftar Hadir', data.participants || '-'],
    ],
  });

  let y = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 110) + 8;

  const sections: Array<{ heading: string; content: string }> = [
    { heading: 'I. PEMBAHASAN / JALANNYA RAPAT', content: data.pembahasan || '-' },
    { heading: 'II. KEPUTUSAN / KESIMPULAN RAPAT', content: data.keputusan || '-' },
    { heading: 'III. TINDAK LANJUT & PENANGGUNG JAWAB', content: data.tindakLanjut || '-' },
  ];

  for (const sec of sections) {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(11, 31, 58);
    doc.text(sec.heading, 15, y);
    doc.setTextColor(0, 0, 0);
    y += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    const wrapped = doc.splitTextToSize(sec.content, pageWidth - 30);
    for (const line of wrapped) {
      if (y > 272) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, 15, y);
      y += 4.9;
    }
    y += 5;
  }

  // Blok Tanda Tangan
  if (y > 228) {
    doc.addPage();
    y = 24;
  } else {
    y += 6;
  }
  doc.setFontSize(9.8);
  doc.text(`Buay Bahuga, ${data.meetingDate || formatIndonesianDateOnly()}`, pageWidth - 82, y);
  y += 6;
  doc.text('Mengetahui,', 20, y);
  doc.text('Notulis Rapat,', pageWidth - 82, y);
  y += 5;
  doc.text('Kepala SMAN 2 Buay Bahuga', 20, y);
  y += 22;
  doc.setFont('helvetica', 'bold');
  doc.text(data.chairperson || TATIB_2026_META.principalName, 20, y);
  doc.text(data.secretary || '______________________', pageWidth - 82, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.text(`NIP. ${TATIB_2026_META.principalNip}`, 20, y + 5);
  doc.text('SMAN 2 Buay Bahuga', pageWidth - 82, y + 5);

  // Opsional Lampiran Foto Buku Rapat Asli
  if (options?.includePhotos && data.photoDataUrls && data.photoDataUrls.length > 0) {
    data.photoDataUrls.forEach((dataUrl, idx) => {
      if (!dataUrl.startsWith('data:image/')) return;
      doc.addPage();
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(`LAMPIRAN ${idx + 1}: FOTO BUKU NOTULEN RAPAT ASLI`, pageWidth / 2, 16, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.text(`${data.title} · ${data.meetingDate}`, pageWidth / 2, 22, { align: 'center' });
      try {
        const format = dataUrl.includes('image/png') ? 'PNG' : 'JPEG';
        doc.addImage(dataUrl, format, 15, 28, pageWidth - 30, 240, undefined, 'FAST');
      } catch {
        doc.text('(Gambar tidak dapat disematkan otomatis)', 15, 36);
      }
    });
  }

  const fileName = `${makeFileSlug(data.title, data.meetingDate)}.pdf`;
  return { blob: doc.output('blob'), fileName };
}

export function exportNotulenPdf(data: NotulenRapatData, options?: { includePhotos?: boolean }) {
  const { blob, fileName } = buildNotulenPdfBlob(data, options);
  const handled = publishExportedDocument({
    title: `Notulen: ${data.title}`,
    subtitle: `${data.meetingType} · ${data.meetingDate}`,
    fileName,
    mimeType: 'application/pdf',
    blob,
    summaryText: (data.keputusan || data.pembahasan || '').slice(0, 180),
  });
  if (!handled) {
    saveAs(blob, fileName);
  }
}

export async function buildNotulenWordBlob(data: NotulenRapatData): Promise<{ blob: Blob; fileName: string }> {
  const metaRows = [
    ['Hari / Tanggal', data.meetingDate || formatIndonesianDateOnly()],
    ['Waktu', data.meetingTime || '-'],
    ['Tempat', data.location || `Ruang Rapat ${SCHOOL_IDENTITY.schoolName}`],
    ['Pimpinan Rapat', data.chairperson || TATIB_2026_META.principalName],
    ['Notulis', data.secretary || '-'],
    ['Peserta / Daftar Hadir', data.participants || '-'],
  ].map(
    ([label, value]) =>
      new TableRow({
        children: [
          new TableCell({
            width: { size: 30, type: WidthType.PERCENTAGE },
            shading: { fill: 'F1F5F9' },
            children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, size: 20 })] })],
          }),
          new TableCell({
            width: { size: 70, type: WidthType.PERCENTAGE },
            children: [new Paragraph({ children: [new TextRun({ text: value, size: 20 })] })],
          }),
        ],
      }),
  );

  const paragraphsFromText = (text: string): Paragraph[] =>
    (text || '-')
      .split(/\r?\n/)
      .map(
        (line) =>
          new Paragraph({
            spacing: { after: 90 },
            children: [new TextRun({ text: line, size: 21 })],
          }),
      );

  const children: Array<Paragraph | Table> = [
    buildOfficialKopSuratWordTable(),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { before: 220, after: 40 },
      children: [new TextRun({ text: 'NOTULEN RAPAT', bold: true, color: '0B1F3A' })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [new TextRun({ text: (data.title || 'Rapat Sekolah').toUpperCase(), bold: true, size: 22 })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 220 },
      children: [
        new TextRun({
          text: `${data.meetingType} · Tahun Ajaran ${SCHOOL_IDENTITY.defaultAcademicYear}`,
          italics: true,
          size: 18,
        }),
      ],
    }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: metaRows,
    }),
    new Paragraph({
      spacing: { before: 260, after: 80 },
      children: [new TextRun({ text: 'I. PEMBAHASAN / JALANNYA RAPAT', bold: true, size: 22, color: '0B1F3A' })],
    }),
    ...paragraphsFromText(data.pembahasan),
    new Paragraph({
      spacing: { before: 200, after: 80 },
      children: [new TextRun({ text: 'II. KEPUTUSAN / KESIMPULAN RAPAT', bold: true, size: 22, color: '0B1F3A' })],
    }),
    ...paragraphsFromText(data.keputusan),
    new Paragraph({
      spacing: { before: 200, after: 80 },
      children: [new TextRun({ text: 'III. TINDAK LANJUT & PENANGGUNG JAWAB', bold: true, size: 22, color: '0B1F3A' })],
    }),
    ...paragraphsFromText(data.tindakLanjut),
    new Paragraph({
      spacing: { before: 380, after: 80 },
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: `Buay Bahuga, ${data.meetingDate || formatIndonesianDateOnly()}`, size: 21 })],
    }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        top: { style: BorderStyle.NONE },
        bottom: { style: BorderStyle.NONE },
        left: { style: BorderStyle.NONE },
        right: { style: BorderStyle.NONE },
        insideHorizontal: { style: BorderStyle.NONE },
        insideVertical: { style: BorderStyle.NONE },
      },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              children: [
                new Paragraph({ children: [new TextRun({ text: 'Mengetahui,', size: 20 })] }),
                new Paragraph({
                  spacing: { after: 680 },
                  children: [new TextRun({ text: 'Kepala SMAN 2 Buay Bahuga', size: 20 })],
                }),
                new Paragraph({
                  children: [new TextRun({ text: data.chairperson || TATIB_2026_META.principalName, bold: true, size: 20 })],
                }),
                new Paragraph({ children: [new TextRun({ text: `NIP. ${TATIB_2026_META.principalNip}`, size: 18 })] }),
              ],
            }),
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              children: [
                new Paragraph({ children: [new TextRun({ text: ' ', size: 20 })] }),
                new Paragraph({
                  spacing: { after: 680 },
                  children: [new TextRun({ text: 'Notulis Rapat,', size: 20 })],
                }),
                new Paragraph({
                  children: [new TextRun({ text: data.secretary || '______________________', bold: true, size: 20 })],
                }),
                new Paragraph({ children: [new TextRun({ text: 'SMAN 2 Buay Bahuga', size: 18 })] }),
              ],
            }),
          ],
        }),
      ],
    }),
  ];

  const doc = new Document({
    sections: [{ properties: {}, children }],
  });
  const blob = await Packer.toBlob(doc);
  const fileName = `${makeFileSlug(data.title, data.meetingDate)}.docx`;
  return { blob, fileName };
}

export async function exportNotulenWord(data: NotulenRapatData) {
  const { blob, fileName } = await buildNotulenWordBlob(data);
  const handled = publishExportedDocument({
    title: `Notulen: ${data.title}`,
    subtitle: `${data.meetingType} · ${data.meetingDate}`,
    fileName,
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    blob,
    summaryText: (data.keputusan || data.pembahasan || '').slice(0, 180),
  });
  if (!handled) {
    saveAs(blob, fileName);
  }
}
