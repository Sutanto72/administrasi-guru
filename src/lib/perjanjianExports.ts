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

export interface SuratPerjanjianData {
  id: string;
  studentName: string;
  className: string;
  nisn: string;
  parentName: string;
  agreementDate: string;
  agreementLevel: string;
  materaiInfo: string;
  pointsAtAgreement: string;
  violationSummary: string;
  statementPoints: string;
  sanctionClause: string;
  witnesses: string;
  kesiswaanName: string;
  principalName: string;
  rawTranscript?: string;
  photoLinks?: Array<{ name: string; url: string; fileId?: string }>;
  photoDataUrls?: string[];
  driveMetaFileId?: string;
  driveMetaUrl?: string;
  updatedAt: string;
}

function makeFileSlug(name: string, date: string): string {
  const cleanName = (name || 'siswa')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 36);
  const cleanDate = (date || new Date().toISOString().slice(0, 10)).replace(/[^0-9-]/g, '');
  return `surat_perjanjian_${cleanName}_${cleanDate}`;
}

export function buildPerjanjianPdfBlob(
  data: SuratPerjanjianData,
  options?: { includePhotos?: boolean },
): { blob: Blob; fileName: string } {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi SMAN 2 Buay Bahuga
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 10 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('SURAT PERJANJIAN PESERTA DIDIK (BERMATERAI)', pageWidth / 2, afterKopY + 4, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.text(
    `${data.agreementLevel || 'Surat Perjanjian Pembinaan'} · Tahun Pelajaran ${SCHOOL_IDENTITY.defaultAcademicYear}`,
    pageWidth / 2,
    afterKopY + 9.5,
    { align: 'center' },
  );

  // Identitas Siswa & Orang Tua
  autoTable(doc, {
    startY: afterKopY + 14,
    margin: { left: 15, right: 15 },
    theme: 'grid',
    styles: { fontSize: 9.2, cellPadding: 2.1, textColor: [20, 20, 20], lineColor: [148, 163, 184] },
    columnStyles: {
      0: { cellWidth: 48, fontStyle: 'bold', fillColor: [241, 245, 249] },
      1: { cellWidth: pageWidth - 78 },
    },
    body: [
      ['Nama Peserta Didik', data.studentName || '-'],
      ['Kelas / NISN', `${data.className || '-'} / ${data.nisn || '-'}`],
      ['Nama Orang Tua / Wali', data.parentName || '-'],
      ['Tanggal Perjanjian', data.agreementDate || formatIndonesianDateOnly()],
      ['Akumulasi Poin Saat Perjanjian', data.pointsAtAgreement ? `${data.pointsAtAgreement} poin` : '-'],
      ['Status Materai', data.materaiInfo || 'Materai Rp 10.000'],
    ],
  });

  let y = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 105) + 7;

  const sections: Array<{ heading: string; content: string }> = [
    { heading: 'I. LATAR BELAKANG / PERMASALAHAN', content: data.violationSummary || '-' },
    { heading: 'II. ISI PERNYATAAN & PERJANJIAN TERTULIS', content: data.statementPoints || '-' },
    {
      heading: 'III. KONSEKUENSI / SANKSI APABILA MELANGGAR KEMBALI',
      content:
        data.sanctionClause ||
        'Apabila di kemudian hari peserta didik melanggar isi perjanjian ini, maka siap menerima sanksi sesuai Tata Tertib SMAN 2 Buay Bahuga hingga dikembalikan kepada Orang Tua / Wali.',
    },
    { heading: 'IV. SAKSI / PEMBINA YANG MENDAMPINGI', content: data.witnesses || 'Wali Kelas, Guru BK, Waka Kesiswaan' },
  ];

  for (const sec of sections) {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(11, 31, 58);
    doc.text(sec.heading, 15, y);
    doc.setTextColor(0, 0, 0);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.6);
    const wrapped = doc.splitTextToSize(sec.content, pageWidth - 30);
    for (const line of wrapped) {
      if (y > 272) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, 15, y);
      y += 4.8;
    }
    y += 4.5;
  }

  // Blok Tanda Tangan + Kotak Materai Rp 10.000
  if (y > 205) {
    doc.addPage();
    y = 22;
  } else {
    y += 4;
  }
  doc.setFontSize(9.2);
  doc.text(`Buay Bahuga, ${data.agreementDate || formatIndonesianDateOnly()}`, pageWidth - 78, y);
  y += 6;
  doc.text('Orang Tua / Wali Murid,', 22, y);
  doc.text('Yang Membuat Perjanjian,', pageWidth - 78, y);
  doc.text('Peserta Didik', pageWidth - 78, y + 4.5);

  // Kotak materai pada sisi siswa
  doc.setLineDashPattern([1.2, 1.2], 0);
  doc.rect(pageWidth - 78, y + 7, 30, 14);
  doc.setLineDashPattern([], 0);
  doc.setFontSize(7);
  doc.setTextColor(100, 100, 100);
  doc.text('Materai', pageWidth - 63, y + 13, { align: 'center' });
  doc.text('Rp 10.000', pageWidth - 63, y + 17, { align: 'center' });
  doc.setTextColor(0, 0, 0);

  y += 26;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.text(data.parentName || '________________________', 22, y);
  doc.text(data.studentName || '________________________', pageWidth - 78, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.text('Orang Tua / Wali', 22, y + 4.5);
  doc.text(`Kelas ${data.className || '-'}`, pageWidth - 78, y + 4.5);

  y += 12;
  doc.setFontSize(9.2);
  doc.text('Mengetahui,', 22, y);
  doc.text('Kesiswaan,', pageWidth - 78, y);
  doc.text('Kepala SMAN 2 Buay Bahuga', 22, y + 4.5);
  y += 22;
  doc.setFont('helvetica', 'bold');
  doc.text(data.principalName || TATIB_2026_META.principalName, 22, y);
  doc.text(data.kesiswaanName || TATIB_2026_META.kesiswaanName, pageWidth - 78, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.text(`NIP. ${TATIB_2026_META.principalNip}`, 22, y + 4.5);
  doc.text(`NIP. ${TATIB_2026_META.kesiswaanNip}`, pageWidth - 78, y + 4.5);

  // Opsional Lampiran Foto Surat Perjanjian Bermaterai Asli
  if (options?.includePhotos && data.photoDataUrls && data.photoDataUrls.length > 0) {
    data.photoDataUrls.forEach((dataUrl, idx) => {
      if (!dataUrl.startsWith('data:image/')) return;
      doc.addPage();
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(`LAMPIRAN ${idx + 1}: FOTO SURAT PERJANJIAN BERMATERAI ASLI`, pageWidth / 2, 16, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.text(`${data.studentName} (${data.className}) · ${data.agreementDate}`, pageWidth / 2, 22, { align: 'center' });
      try {
        const format = dataUrl.includes('image/png') ? 'PNG' : 'JPEG';
        doc.addImage(dataUrl, format, 15, 28, pageWidth - 30, 240, undefined, 'FAST');
      } catch {
        doc.text('(Gambar tidak dapat disematkan otomatis)', 15, 36);
      }
    });
  }

  const fileName = `${makeFileSlug(data.studentName, data.agreementDate)}.pdf`;
  return { blob: doc.output('blob'), fileName };
}

export function exportPerjanjianPdf(data: SuratPerjanjianData, options?: { includePhotos?: boolean }) {
  const { blob, fileName } = buildPerjanjianPdfBlob(data, options);
  const handled = publishExportedDocument({
    title: `Surat Perjanjian Bermaterai — ${data.studentName}`,
    subtitle: `Kelas ${data.className} · ${data.agreementDate}`,
    fileName,
    mimeType: 'application/pdf',
    blob,
    summaryText: (data.violationSummary || data.statementPoints || '').slice(0, 180),
  });
  if (!handled) {
    saveAs(blob, fileName);
  }
}

export async function buildPerjanjianWordBlob(data: SuratPerjanjianData): Promise<{ blob: Blob; fileName: string }> {
  const metaRows = [
    ['Nama Peserta Didik', data.studentName || '-'],
    ['Kelas / NISN', `${data.className || '-'} / ${data.nisn || '-'}`],
    ['Nama Orang Tua / Wali', data.parentName || '-'],
    ['Tanggal Perjanjian', data.agreementDate || formatIndonesianDateOnly()],
    ['Akumulasi Poin', data.pointsAtAgreement ? `${data.pointsAtAgreement} poin` : '-'],
    ['Status Materai', data.materaiInfo || 'Materai Rp 10.000'],
  ].map(
    ([label, value]) =>
      new TableRow({
        children: [
          new TableCell({
            width: { size: 34, type: WidthType.PERCENTAGE },
            shading: { fill: 'F1F5F9' },
            children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, size: 20 })] })],
          }),
          new TableCell({
            width: { size: 66, type: WidthType.PERCENTAGE },
            children: [new Paragraph({ children: [new TextRun({ text: value, size: 20 })] })],
          }),
        ],
      }),
  );

  const textBlocks = (text: string): Paragraph[] =>
    (text || '-')
      .split(/\r?\n/)
      .map(
        (line) =>
          new Paragraph({
            spacing: { after: 85 },
            children: [new TextRun({ text: line, size: 21 })],
          }),
      );

  const children: Array<Paragraph | Table> = [
    buildOfficialKopSuratWordTable(),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 40 },
      children: [new TextRun({ text: 'SURAT PERJANJIAN PESERTA DIDIK (BERMATERAI)', bold: true, color: '0B1F3A' })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: `${data.agreementLevel || 'Surat Perjanjian Pembinaan'} · Tahun Pelajaran ${SCHOOL_IDENTITY.defaultAcademicYear}`,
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
      spacing: { before: 240, after: 70 },
      children: [new TextRun({ text: 'I. LATAR BELAKANG / PERMASALAHAN', bold: true, size: 21, color: '0B1F3A' })],
    }),
    ...textBlocks(data.violationSummary),
    new Paragraph({
      spacing: { before: 180, after: 70 },
      children: [new TextRun({ text: 'II. ISI PERNYATAAN & PERJANJIAN TERTULIS', bold: true, size: 21, color: '0B1F3A' })],
    }),
    ...textBlocks(data.statementPoints),
    new Paragraph({
      spacing: { before: 180, after: 70 },
      children: [new TextRun({ text: 'III. KONSEKUENSI / SANKSI APABILA MELANGGAR KEMBALI', bold: true, size: 21, color: '0B1F3A' })],
    }),
    ...textBlocks(
      data.sanctionClause ||
        'Apabila di kemudian hari peserta didik melanggar isi perjanjian ini, maka siap menerima sanksi sesuai Tata Tertib SMAN 2 Buay Bahuga hingga dikembalikan kepada Orang Tua / Wali.',
    ),
    new Paragraph({
      spacing: { before: 180, after: 70 },
      children: [new TextRun({ text: 'IV. SAKSI / PEMBINA', bold: true, size: 21, color: '0B1F3A' })],
    }),
    ...textBlocks(data.witnesses || 'Wali Kelas, Guru BK, Waka Kesiswaan'),
    new Paragraph({
      spacing: { before: 300, after: 90 },
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: `Buay Bahuga, ${data.agreementDate || formatIndonesianDateOnly()}`, size: 20 })],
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
                new Paragraph({ spacing: { after: 640 }, children: [new TextRun({ text: 'Orang Tua / Wali Murid,', size: 20 })] }),
                new Paragraph({ children: [new TextRun({ text: data.parentName || '________________________', bold: true, size: 20 })] }),
              ],
            }),
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              children: [
                new Paragraph({ children: [new TextRun({ text: 'Yang Membuat Perjanjian,', size: 20 })] }),
                new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: 'Peserta Didik', size: 20 })] }),
                new Paragraph({ spacing: { after: 260 }, children: [new TextRun({ text: '[ Materai Rp 10.000 ]', italics: true, color: '64748B', size: 18 })] }),
                new Paragraph({ children: [new TextRun({ text: data.studentName || '________________________', bold: true, size: 20 })] }),
                new Paragraph({ children: [new TextRun({ text: `Kelas ${data.className || '-'}`, size: 18 })] }),
              ],
            }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              children: [
                new Paragraph({ spacing: { before: 260 }, children: [new TextRun({ text: 'Mengetahui,', size: 20 })] }),
                new Paragraph({ spacing: { after: 640 }, children: [new TextRun({ text: 'Kepala SMAN 2 Buay Bahuga', size: 20 })] }),
                new Paragraph({ children: [new TextRun({ text: data.principalName || TATIB_2026_META.principalName, bold: true, size: 20 })] }),
                new Paragraph({ children: [new TextRun({ text: `NIP. ${TATIB_2026_META.principalNip}`, size: 18 })] }),
              ],
            }),
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              children: [
                new Paragraph({ spacing: { before: 260 }, children: [new TextRun({ text: ' ', size: 20 })] }),
                new Paragraph({ spacing: { after: 640 }, children: [new TextRun({ text: 'Kesiswaan,', size: 20 })] }),
                new Paragraph({ children: [new TextRun({ text: data.kesiswaanName || TATIB_2026_META.kesiswaanName, bold: true, size: 20 })] }),
                new Paragraph({ children: [new TextRun({ text: `NIP. ${TATIB_2026_META.kesiswaanNip}`, size: 18 })] }),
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
  const fileName = `${makeFileSlug(data.studentName, data.agreementDate)}.docx`;
  return { blob, fileName };
}

export async function exportPerjanjianWord(data: SuratPerjanjianData) {
  const { blob, fileName } = await buildPerjanjianWordBlob(data);
  const handled = publishExportedDocument({
    title: `Surat Perjanjian Bermaterai — ${data.studentName}`,
    subtitle: `Kelas ${data.className} · ${data.agreementDate}`,
    fileName,
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    blob,
    summaryText: (data.violationSummary || data.statementPoints || '').slice(0, 180),
  });
  if (!handled) {
    saveAs(blob, fileName);
  }
}
