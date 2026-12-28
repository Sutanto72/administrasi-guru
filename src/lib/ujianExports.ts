import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  Packer,
  PageOrientation,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from 'docx';
import {
  buildOfficialKopSuratWordTable,
  drawOfficialKopSuratPdf,
  KOP_SURAT_META,
} from './kopSurat';
import {
  LOGO_LAMPUNG_DATA_URL,
  LOGO_LAMPUNG_HEIGHT,
  LOGO_LAMPUNG_WIDTH,
  LOGO_SMAN2_DATA_URL,
  LOGO_SMAN2_HEIGHT,
  LOGO_SMAN2_WIDTH,
} from './kopSuratAssets';
import {
  formatBeritaAcaraOpeningDate,
  formatIndonesianDateFull,
  loadKepalaSekolahStampDataUrl,
  type ExamBeritaAcaraRecord,
  type ExamCardStudent,
  type ExamCommitteeState,
  type ExamResultRecord,
  type ExamScheduleItem,
} from './ujianData';

function triggerDownload(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function safeSlug(text: string): string {
  return text.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 48);
}

function addImageSafe(
  doc: jsPDF,
  dataUrl: string | undefined | null,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  if (!dataUrl || !dataUrl.startsWith('data:image/')) return;
  const format = dataUrl.startsWith('data:image/jpeg') ? 'JPEG' : 'PNG';
  try {
    doc.addImage(dataUrl, format, x, y, w, h, undefined, 'FAST');
  } catch {
    // skip invalid image safely
  }
}

// =============================================================================
// 1. BERITA ACARA UJIAN (PDF & WORD) — Format Halaman 1 PDF Resmi
// =============================================================================
export function buildBeritaAcaraUjianPdfBlob(record: ExamBeritaAcaraRecord): {
  blob: Blob;
  fileName: string;
} {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const marginX = 18;
  let y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 10 });

  const openDate = formatBeritaAcaraOpeningDate(record.dateIso);

  // Judul
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  const titleText = 'BERITA ACARA';
  doc.text(titleText, pageW / 2, y + 3, { align: 'center' });
  const tw = doc.getTextWidth(titleText);
  doc.setLineWidth(0.35);
  doc.line(pageW / 2 - tw / 2, y + 4, pageW / 2 + tw / 2, y + 4);
  y += 12;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  const opening = `Pada hari ini ${record.dayName || openDate.dayName} tanggal ${openDate.dayNumber} bulan ${openDate.monthName} tahun ${openDate.yearWords} (${openDate.yearNumber}),`;
  const openLines = doc.splitTextToSize(opening, pageW - marginX * 2);
  doc.text(openLines, marginX, y);
  y += openLines.length * 5.8 + 3;

  // Poin a.
  const semText = record.semester.toLowerCase();
  const pointA = `a.  Telah diselenggarakan ${record.examTitle || 'Asesmen Sumatif Akhir Semester'} (${record.semester}) dari pukul ${record.startTime} sampai dengan pukul ${record.endTime}`;
  const aLines = doc.splitTextToSize(pointA, pageW - marginX * 2);
  doc.text(aLines, marginX, y);
  y += aLines.length * 5.5 + 2;

  const infoRows: Array<[string, string]> = [
    ['Pada SMA', 'SMAN 2 Buay Bahuga'],
    ['Ruang', record.roomCode || '-'],
    ['Alamat', 'Jl. Ryacudu No. 04 Kampung Suka Agung'],
    ['Kelas', record.className || '-'],
    ['Jumlah peserta seluruhnya', `${record.totalStudents} siswa`],
    ['Hadir', `${record.presentCount} siswa`],
    ['Tidak hadir', `${record.absentCount} siswa`],
  ];

  const labelX = marginX + 6;
  const colonX = marginX + 64;
  const valX = marginX + 68;
  for (const [label, value] of infoRows) {
    doc.text(label, labelX, y);
    doc.text(':', colonX, y);
    doc.setFont('helvetica', label === 'Kelas' || label === 'Ruang' ? 'bold' : 'normal');
    doc.text(value, valX, y);
    doc.setFont('helvetica', 'normal');
    y += 6.2;
  }

  y += 4;

  // Poin b.
  const pointB = `b.  Telah dibuka Asesmen Sumatif Semester ${semText} secara online, Mata pelajaran ${record.subjectName}. Selama berlangsung ujian ini dikeluarkan token oleh pengawas sebanyak ${record.tokenIssuedCount} kali.`;
  const bLines = doc.splitTextToSize(pointB, pageW - marginX * 2);
  doc.text(bLines, marginX, y);
  y += bLines.length * 5.6 + 4;

  // Poin c.
  const notesText = (record.notes || '').trim() || 'Pelaksanaan ujian berlangsung lancar dan tertib.';
  const pointC = `c.  Catatan selama pelaksanaan Asesmen Sumatif Semester ${semText}:`;
  doc.text(pointC, marginX, y);
  y += 6.5;

  const boxWidth = pageW - marginX * 2 - 6;
  const noteLines = doc.splitTextToSize(notesText, boxWidth - 6);
  const boxH = Math.max(22, noteLines.length * 5.5 + 8);
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.25);
  doc.rect(marginX + 6, y - 3.5, boxWidth, boxH);
  doc.text(noteLines, marginX + 9, y + 2);
  y += boxH + 10;

  // Closing & Signature
  doc.setDrawColor(0, 0, 0);
  const sigX = pageW - marginX - 68;
  doc.text('Berita acara ini dibuat dengan sesungguhnya.', sigX, y);
  y += 7;
  doc.text('Pengawas,', sigX, y);
  y += 4;

  if (record.proctorSignatureDataUrl) {
    addImageSafe(doc, record.proctorSignatureDataUrl, sigX + 2, y, 42, 20);
  } else {
    doc.setFontSize(8.5);
    doc.setTextColor(120, 120, 120);
    doc.text('(ttd pengawas)', sigX + 10, y + 11);
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10.5);
  }
  y += 23;

  doc.setFont('helvetica', 'bold');
  const pName = record.proctorName || '-';
  doc.text(pName, sigX, y);
  doc.setLineWidth(0.25);
  doc.line(sigX, y + 0.8, sigX + Math.max(46, doc.getTextWidth(pName)), y + 0.8);
  y += 5.5;
  doc.setFont('helvetica', 'normal');
  const nipVal = (record.proctorNip || '').trim() || '-';
  doc.text(`NIP. ${nipVal}`, sigX, y);

  const fileName = `Berita_Acara_${safeSlug(record.className)}_${safeSlug(record.subjectName)}.pdf`;
  return { blob: doc.output('blob'), fileName };
}

export function exportBeritaAcaraUjianPdf(record: ExamBeritaAcaraRecord) {
  const { blob, fileName } = buildBeritaAcaraUjianPdfBlob(record);
  triggerDownload(blob, fileName);
}

export async function buildBeritaAcaraUjianWordBlob(record: ExamBeritaAcaraRecord): Promise<{
  blob: Blob;
  fileName: string;
}> {
  const openDate = formatBeritaAcaraOpeningDate(record.dateIso);
  const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const sigChildren: Paragraph[] = [
    new Paragraph({
      spacing: { after: 60 },
      children: [new TextRun({ text: 'Berita acara ini dibuat dengan sesungguhnya.', font: 'Arial', size: 21 })],
    }),
    new Paragraph({
      spacing: { after: 80 },
      children: [new TextRun({ text: 'Pengawas,', font: 'Arial', size: 21 })],
    }),
  ];

  if (record.proctorSignatureDataUrl) {
    try {
      sigChildren.push(
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new ImageRun({
              data: dataUrlToUint8Array(record.proctorSignatureDataUrl),
              transformation: { width: 145, height: 68 },
              type: 'png',
            }),
          ],
        }),
      );
    } catch {
      sigChildren.push(new Paragraph({ text: '', spacing: { after: 500 } }));
    }
  } else {
    sigChildren.push(
      new Paragraph({
        spacing: { before: 240, after: 240 },
        children: [new TextRun({ text: '(ttd)', color: '777777', italics: true, size: 18 })],
      }),
    );
  }

  sigChildren.push(
    new Paragraph({
      spacing: { after: 20 },
      children: [
        new TextRun({
          text: record.proctorName || '-',
          font: 'Arial',
          bold: true,
          underline: {},
          size: 21,
        }),
      ],
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: `NIP. ${(record.proctorNip || '').trim() || '-'}`,
          font: 'Arial',
          size: 20,
        }),
      ],
    }),
  );

  const infoRowsData: Array<[string, string]> = [
    ['Pada SMA', 'SMAN 2 Buay Bahuga'],
    ['Ruang', record.roomCode || '-'],
    ['Alamat', 'Jl. Ryacudu No. 04 Kampung Suka Agung'],
    ['Kelas', record.className || '-'],
    ['Jumlah peserta seluruhnya', `${record.totalStudents} siswa`],
    ['Hadir', `${record.presentCount} siswa`],
    ['Tidak hadir', `${record.absentCount} siswa`],
  ];

  const infoTable = new Table({
    width: { size: 95, type: WidthType.PERCENTAGE },
    borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
    rows: infoRowsData.map(
      ([k, v]) =>
        new TableRow({
          children: [
            new TableCell({
              width: { size: 36, type: WidthType.PERCENTAGE },
              borders: { top: none, bottom: none, left: none, right: none },
              children: [new Paragraph({ children: [new TextRun({ text: k, font: 'Arial', size: 21 })] })],
            }),
            new TableCell({
              width: { size: 4, type: WidthType.PERCENTAGE },
              borders: { top: none, bottom: none, left: none, right: none },
              children: [new Paragraph({ children: [new TextRun({ text: ':', font: 'Arial', size: 21 })] })],
            }),
            new TableCell({
              width: { size: 60, type: WidthType.PERCENTAGE },
              borders: { top: none, bottom: none, left: none, right: none },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: v,
                      font: 'Arial',
                      bold: k === 'Kelas' || k === 'Ruang',
                      size: 21,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
    ),
  });

  const doc = new Document({
    sections: [
      {
        properties: { page: { margin: { top: 680, bottom: 720, left: 900, right: 900 } } },
        children: [
          buildOfficialKopSuratWordTable(),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 280, after: 220 },
            children: [
              new TextRun({
                text: 'BERITA ACARA',
                font: 'Arial',
                bold: true,
                underline: {},
                size: 26,
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 160 },
            children: [
              new TextRun({
                text: `Pada hari ini ${record.dayName || openDate.dayName} tanggal ${openDate.dayNumber} bulan ${openDate.monthName} tahun ${openDate.yearWords} (${openDate.yearNumber}),`,
                font: 'Arial',
                size: 21,
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: `a. Telah diselenggarakan ${record.examTitle || 'Asesmen Sumatif Akhir Semester'} (${record.semester}) dari pukul ${record.startTime} sampai dengan pukul ${record.endTime}`,
                font: 'Arial',
                size: 21,
              }),
            ],
          }),
          infoTable,
          new Paragraph({
            spacing: { before: 180, after: 140 },
            children: [
              new TextRun({
                text: `b. Telah dibuka Asesmen Sumatif Semester ${record.semester.toLowerCase()} secara online, Mata pelajaran ${record.subjectName}. Selama berlangsung ujian ini dikeluarkan token oleh pengawas sebanyak ${record.tokenIssuedCount} kali.`,
                font: 'Arial',
                size: 21,
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: `c. Catatan selama pelaksanaan Asesmen Sumatif Semester ${record.semester.toLowerCase()}:`,
                font: 'Arial',
                size: 21,
              }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    margins: { top: 120, bottom: 120, left: 160, right: 160 },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: (record.notes || '').trim() || 'Pelaksanaan ujian berlangsung lancar dan tertib.',
                            font: 'Arial',
                            size: 21,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          new Paragraph({ spacing: { before: 280 }, text: '' }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 52, type: WidthType.PERCENTAGE },
                    borders: { top: none, bottom: none, left: none, right: none },
                    children: [new Paragraph({ text: '' })],
                  }),
                  new TableCell({
                    width: { size: 48, type: WidthType.PERCENTAGE },
                    borders: { top: none, bottom: none, left: none, right: none },
                    children: sigChildren,
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `Berita_Acara_${safeSlug(record.className)}_${safeSlug(record.subjectName)}.docx`;
  return { blob, fileName };
}

export async function exportBeritaAcaraUjianWord(record: ExamBeritaAcaraRecord) {
  const { blob, fileName } = await buildBeritaAcaraUjianWordBlob(record);
  triggerDownload(blob, fileName);
}

// =============================================================================
// 2. ABSENSI ASESMEN SUMATIF AKHIR SEMESTER (PDF & WORD) — Tabel Zig-Zag Hal. 2
// =============================================================================
export function buildAbsensiUjianPdfBlob(record: ExamBeritaAcaraRecord): {
  blob: Blob;
  fileName: string;
} {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const marginX = 15;
  let y = drawOfficialKopSuratPdf(doc, { marginX, topY: 9 });

  const openDate = formatBeritaAcaraOpeningDate(record.dateIso);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(
    `ABSENSI ASESMEN SUMATIF AKHIR SEMESTER ${record.semester.toUpperCase()}`,
    pageW / 2,
    y + 2,
    { align: 'center' },
  );
  doc.text(`TAHUN PELAJARAN ${record.academicYear}`, pageW / 2, y + 7, { align: 'center' });
  y += 13;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(`Kelas`, marginX, y);
  doc.text(`: ${record.className}`, marginX + 26, y);
  doc.text(`Hari/tgl, bln, thn`, pageW / 2 + 8, y);
  doc.text(`: ${openDate.fullShort}`, pageW / 2 + 38, y);
  y += 5;
  doc.text(`Mata pelajaran`, marginX, y);
  doc.text(`: ${record.subjectName}`, marginX + 26, y);
  doc.text(`Pukul`, pageW / 2 + 8, y);
  doc.text(`: ${record.startTime} - ${record.endTime} WIB`, pageW / 2 + 38, y);
  y += 4;

  const rows = record.attendanceRows.length > 0 ? record.attendanceRows : [];
  const body = rows.map((r) => [
    String(r.number),
    r.studentName,
    r.number % 2 === 1 ? `${r.number}.` : '',
    r.number % 2 === 0 ? `${r.number}.` : '',
  ]);

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    head: [
      [
        { content: 'No.', styles: { halign: 'center' } },
        { content: 'Nama Siswa', styles: { halign: 'center' } },
        { content: 'Tanda Tangan', colSpan: 2, styles: { halign: 'center' } },
      ],
    ],
    body,
    theme: 'grid',
    headStyles: {
      fillColor: [241, 245, 249],
      textColor: [0, 0, 0],
      fontStyle: 'bold',
      fontSize: 9,
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
    },
    styles: {
      fontSize: 8.5,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.2,
      minCellHeight: 11,
      valign: 'middle',
      cellPadding: 1.5,
    },
    columnStyles: {
      0: { cellWidth: 11, halign: 'center' },
      1: { cellWidth: 85 },
      2: { cellWidth: 42 },
      3: { cellWidth: 42 },
    },
    didDrawCell: (data) => {
      if (data.section !== 'body') return;
      const rowItem = rows[data.row.index];
      if (!rowItem || !rowItem.signatureDataUrl) return;
      const isOdd = rowItem.number % 2 === 1;
      if ((isOdd && data.column.index === 2) || (!isOdd && data.column.index === 3)) {
        addImageSafe(
          doc,
          rowItem.signatureDataUrl,
          data.cell.x + 7.5,
          data.cell.y + 1,
          28,
          9,
        );
      }
    },
  });

  const finalY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || y + 20;
  let sigY = finalY + 8;
  if (sigY > 250) {
    doc.addPage();
    sigY = 25;
  }

  const sigX = pageW - marginX - 60;
  doc.setFontSize(9.5);
  doc.text(`Buay Bahuga, ${formatIndonesianDateFull(record.dateIso)}`, sigX, sigY);
  doc.text('Pengawas,', sigX, sigY + 5.5);
  if (record.proctorSignatureDataUrl) {
    addImageSafe(doc, record.proctorSignatureDataUrl, sigX + 2, sigY + 7.5, 38, 17);
  }
  doc.setFont('helvetica', 'bold');
  const pName = record.proctorName || '-';
  doc.text(pName, sigX, sigY + 27);
  doc.setLineWidth(0.2);
  doc.line(sigX, sigY + 27.8, sigX + Math.max(42, doc.getTextWidth(pName)), sigY + 27.8);
  doc.setFont('helvetica', 'normal');
  doc.text(`NIP. ${(record.proctorNip || '').trim() || '-'}`, sigX, sigY + 32);

  const fileName = `Absensi_Ujian_${safeSlug(record.className)}_${safeSlug(record.subjectName)}.pdf`;
  return { blob: doc.output('blob'), fileName };
}

export function exportAbsensiUjianPdf(record: ExamBeritaAcaraRecord) {
  const { blob, fileName } = buildAbsensiUjianPdfBlob(record);
  triggerDownload(blob, fileName);
}

export async function buildAbsensiUjianWordBlob(record: ExamBeritaAcaraRecord): Promise<{
  blob: Blob;
  fileName: string;
}> {
  const openDate = formatBeritaAcaraOpeningDate(record.dateIso);
  const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const thin = { style: BorderStyle.SINGLE, size: 4, color: '000000' };

  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      new TableCell({
        width: { size: 7, type: WidthType.PERCENTAGE },
        shading: { fill: 'F1F5F9' },
        verticalAlign: VerticalAlign.CENTER,
        children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'No.', bold: true, size: 19, font: 'Arial' })] })],
      }),
      new TableCell({
        width: { size: 45, type: WidthType.PERCENTAGE },
        shading: { fill: 'F1F5F9' },
        verticalAlign: VerticalAlign.CENTER,
        children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Nama Siswa', bold: true, size: 19, font: 'Arial' })] })],
      }),
      new TableCell({
        columnSpan: 2,
        width: { size: 48, type: WidthType.PERCENTAGE },
        shading: { fill: 'F1F5F9' },
        verticalAlign: VerticalAlign.CENTER,
        children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Tanda Tangan', bold: true, size: 19, font: 'Arial' })] })],
      }),
    ],
  });

  function buildSigCellContent(label: string, sigDataUrl?: string): Paragraph[] {
    if (!sigDataUrl) {
      return [new Paragraph({ children: [new TextRun({ text: label, size: 17, font: 'Arial' })] })];
    }
    try {
      return [
        new Paragraph({
          children: [
            new TextRun({ text: label ? `${label} ` : '', size: 16, font: 'Arial' }),
            new ImageRun({
              data: dataUrlToUint8Array(sigDataUrl),
              transformation: { width: 88, height: 32 },
              type: 'png',
            }),
          ],
        }),
      ];
    } catch {
      return [new Paragraph({ children: [new TextRun({ text: label, size: 17, font: 'Arial' })] })];
    }
  }

  const bodyRows = record.attendanceRows.map((r) => {
    const isOdd = r.number % 2 === 1;
    return new TableRow({
      children: [
        new TableCell({
          borders: { top: thin, bottom: thin, left: thin, right: thin },
          verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: String(r.number), size: 18, font: 'Arial' })] })],
        }),
        new TableCell({
          borders: { top: thin, bottom: thin, left: thin, right: thin },
          verticalAlign: VerticalAlign.CENTER,
          margins: { top: 60, bottom: 60, left: 80, right: 80 },
          children: [new Paragraph({ children: [new TextRun({ text: r.studentName, size: 18, font: 'Arial' })] })],
        }),
        new TableCell({
          width: { size: 24, type: WidthType.PERCENTAGE },
          borders: { top: thin, bottom: thin, left: thin, right: thin },
          verticalAlign: VerticalAlign.CENTER,
          margins: { top: 40, bottom: 40, left: 60, right: 60 },
          children: buildSigCellContent(isOdd ? `${r.number}.` : '', isOdd ? r.signatureDataUrl : undefined),
        }),
        new TableCell({
          width: { size: 24, type: WidthType.PERCENTAGE },
          borders: { top: thin, bottom: thin, left: thin, right: thin },
          verticalAlign: VerticalAlign.CENTER,
          margins: { top: 40, bottom: 40, left: 60, right: 60 },
          children: buildSigCellContent(!isOdd ? `${r.number}.` : '', !isOdd ? r.signatureDataUrl : undefined),
        }),
      ],
    });
  });

  const sigChildren: Paragraph[] = [
    new Paragraph({ children: [new TextRun({ text: `Buay Bahuga, ${formatIndonesianDateFull(record.dateIso)}`, font: 'Arial', size: 19 })] }),
    new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'Pengawas,', font: 'Arial', size: 19 })] }),
  ];
  if (record.proctorSignatureDataUrl) {
    try {
      sigChildren.push(
        new Paragraph({
          children: [
            new ImageRun({
              data: dataUrlToUint8Array(record.proctorSignatureDataUrl),
              transformation: { width: 130, height: 58 },
              type: 'png',
            }),
          ],
        }),
      );
    } catch {
      sigChildren.push(new Paragraph({ text: '', spacing: { after: 450 } }));
    }
  } else {
    sigChildren.push(new Paragraph({ text: '', spacing: { after: 450 } }));
  }
  sigChildren.push(
    new Paragraph({ children: [new TextRun({ text: record.proctorName || '-', bold: true, underline: {}, font: 'Arial', size: 19 })] }),
    new Paragraph({ children: [new TextRun({ text: `NIP. ${(record.proctorNip || '').trim() || '-'}`, font: 'Arial', size: 18 })] }),
  );

  const doc = new Document({
    sections: [
      {
        properties: { page: { margin: { top: 560, bottom: 600, left: 720, right: 720 } } },
        children: [
          buildOfficialKopSuratWordTable(),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 180, after: 40 },
            children: [
              new TextRun({
                text: `ABSENSI ASESMEN SUMATIF AKHIR SEMESTER ${record.semester.toUpperCase()}`,
                bold: true,
                font: 'Arial',
                size: 22,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 140 },
            children: [
              new TextRun({
                text: `TAHUN PELAJARAN ${record.academicYear}`,
                bold: true,
                font: 'Arial',
                size: 22,
              }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
            rows: [
              new TableRow({
                children: [
                  new TableCell({ borders: { top: none, bottom: none, left: none, right: none }, children: [new Paragraph({ children: [new TextRun({ text: `Kelas : ${record.className}`, font: 'Arial', size: 19 })] })] }),
                  new TableCell({ borders: { top: none, bottom: none, left: none, right: none }, children: [new Paragraph({ children: [new TextRun({ text: `Hari/tgl, bln, thn : ${openDate.fullShort}`, font: 'Arial', size: 19 })] })] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ borders: { top: none, bottom: none, left: none, right: none }, children: [new Paragraph({ children: [new TextRun({ text: `Mata pelajaran : ${record.subjectName}`, font: 'Arial', size: 19 })] })] }),
                  new TableCell({ borders: { top: none, bottom: none, left: none, right: none }, children: [new Paragraph({ children: [new TextRun({ text: `Pukul : ${record.startTime} - ${record.endTime} WIB`, font: 'Arial', size: 19 })] })] }),
                ],
              }),
            ],
          }),
          new Paragraph({ spacing: { after: 100 }, text: '' }),
          new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: [headerRow, ...bodyRows] }),
          new Paragraph({ spacing: { before: 240 }, text: '' }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
            rows: [
              new TableRow({
                children: [
                  new TableCell({ width: { size: 58, type: WidthType.PERCENTAGE }, borders: { top: none, bottom: none, left: none, right: none }, children: [new Paragraph({ text: '' })] }),
                  new TableCell({ width: { size: 42, type: WidthType.PERCENTAGE }, borders: { top: none, bottom: none, left: none, right: none }, children: sigChildren }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `Absensi_Ujian_${safeSlug(record.className)}_${safeSlug(record.subjectName)}.docx`;
  return { blob, fileName };
}

export async function exportAbsensiUjianWord(record: ExamBeritaAcaraRecord) {
  const { blob, fileName } = await buildAbsensiUjianWordBlob(record);
  triggerDownload(blob, fileName);
}

// =============================================================================
// 2B. GABUNGAN BERITA ACARA & ABSENSI SISWA (1 KERTAS A4 LANDSCAPE BERSANDINGAN)
//     Lengkap dengan garis putus-putus & gambar gunting potong di bagian tengah.
// =============================================================================
function drawMiniKopSuratPdf(
  doc: jsPDF,
  startX: number,
  width: number,
  topY: number,
): number {
  const logoH = 12.5;
  const leftLogoW = logoH * (LOGO_LAMPUNG_WIDTH / LOGO_LAMPUNG_HEIGHT);
  const rightLogoW = logoH * (LOGO_SMAN2_WIDTH / LOGO_SMAN2_HEIGHT);

  doc.addImage(LOGO_LAMPUNG_DATA_URL, 'PNG', startX, topY, leftLogoW, logoH, 'logo_lampung', 'FAST');
  doc.addImage(
    LOGO_SMAN2_DATA_URL,
    'PNG',
    startX + width - rightLogoW,
    topY,
    rightLogoW,
    logoH,
    'logo_sman2bb',
    'FAST',
  );

  const centerX = startX + width / 2;
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.text(KOP_SURAT_META.governmentLine, centerX, topY + 3.0, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.0);
  doc.text(KOP_SURAT_META.schoolName, centerX, topY + 6.9, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(4.9);
  doc.text(KOP_SURAT_META.addressLine, centerX, topY + 9.6, { align: 'center' });

  const contactSize = 4.9;
  const contactY = topY + 11.7;
  doc.setFontSize(contactSize);
  const prefixText = KOP_SURAT_META.websitePrefix;
  const emailText = KOP_SURAT_META.email;
  const prefixW = doc.getTextWidth(prefixText);
  const emailW = doc.getTextWidth(emailText);
  const contactStart = centerX - (prefixW + emailW) / 2;

  doc.setTextColor(0, 0, 0);
  doc.text(prefixText, contactStart, contactY);
  doc.setTextColor(5, 99, 193);
  doc.text(emailText, contactStart + prefixW, contactY);
  doc.setDrawColor(5, 99, 193);
  doc.setLineWidth(0.12);
  doc.line(contactStart + prefixW, contactY + 0.4, contactStart + prefixW + emailW, contactY + 0.4);

  const lineY = topY + logoH + 1.3;
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.6);
  doc.line(startX, lineY, startX + width, lineY);
  doc.setLineWidth(0.2);
  doc.setTextColor(0, 0, 0);
  return lineY + 3.2;
}

/**
 * Menggambar ikon gunting potong vektor rapi tepat pada sumbu garis potong vertikal (cx, cy).
 * Gagang di sisi atas, bilah silang mengarah ke bawah mengikuti garis putus-putus.
 */
function drawScissorsVectorPdf(doc: jsPDF, cx: number, cy: number, flip = false) {
  const dir = flip ? -1 : 1;
  doc.saveGraphicsState();
  // Latar putih kecil agar ikon gunting menonjol bersih memutus garis
  doc.setFillColor(255, 255, 255);
  doc.rect(cx - 3.6, cy - 4.8, 7.2, 9.6, 'F');

  doc.setDrawColor(30, 41, 59);
  doc.setFillColor(30, 41, 59);
  doc.setLineWidth(0.45);

  // Dua lubang gagang gunting
  doc.ellipse(cx - 1.75, cy - 2.6 * dir, 1.15, 1.45, 'S');
  doc.ellipse(cx + 1.75, cy - 2.6 * dir, 1.15, 1.45, 'S');

  // Bilah silang mengarah ke sumbu potong
  doc.setLineWidth(0.55);
  doc.line(cx - 1.1, cy - 1.3 * dir, cx + 1.8, cy + 4.1 * dir);
  doc.line(cx + 1.1, cy - 1.3 * dir, cx - 1.8, cy + 4.1 * dir);

  // Titik poros/baut gunting
  doc.circle(cx, cy + 0.55 * dir, 0.42, 'F');
  doc.restoreGraphicsState();
}

export function buildBeritaAcaraAbsensiGabungPdfBlob(record: ExamBeritaAcaraRecord): {
  blob: Blob;
  fileName: string;
} {
  // A4 Landscape: 297mm x 210mm
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth(); // 297
  const pageH = doc.internal.pageSize.getHeight(); // 210
  const outerMarginX = 7;
  const topY = 7;
  const centerGap = 12; // jarak total di tengah (6mm kiri + 6mm kanan)
  const panelW = (pageW - outerMarginX * 2 - centerGap) / 2; // 135.5mm masing-masing
  const leftX = outerMarginX;
  const rightX = outerMarginX + panelW + centerGap;
  const cutX = pageW / 2; // 148.5mm

  const openDate = formatBeritaAcaraOpeningDate(record.dateIso);

  // --- GARIS POTONG TENGAH + GAMBAR GUNTING ---
  doc.setDrawColor(71, 85, 105);
  doc.setLineWidth(0.32);
  (doc as unknown as { setLineDashPattern: (p: number[], ph: number) => void }).setLineDashPattern([2.2, 2.0], 0);
  doc.line(cutX, 6, cutX, pageH - 6);
  (doc as unknown as { setLineDashPattern: (p: number[], ph: number) => void }).setLineDashPattern([], 0);

  // Ikon gunting atas & bawah + teks vertikal "POTONG DI SINI"
  drawScissorsVectorPdf(doc, cutX, 15, false);
  drawScissorsVectorPdf(doc, cutX, pageH - 15, true);

  doc.saveGraphicsState();
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.5);
  doc.setTextColor(100, 116, 139);
  doc.text('POTONG DI SINI', cutX + 1.8, pageH / 2 + 12, { angle: 90, align: 'center' });
  doc.restoreGraphicsState();
  doc.setTextColor(0, 0, 0);

  // =========================================================================
  // SISI KIRI: BERITA ACARA
  // =========================================================================
  let ly = drawMiniKopSuratPdf(doc, leftX, panelW, topY);
  const leftCenterX = leftX + panelW / 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  const baTitle = 'BERITA ACARA';
  doc.text(baTitle, leftCenterX, ly + 2.2, { align: 'center' });
  const baTitleW = doc.getTextWidth(baTitle);
  doc.setLineWidth(0.3);
  doc.line(leftCenterX - baTitleW / 2, ly + 3.0, leftCenterX + baTitleW / 2, ly + 3.0);
  ly += 9.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  const opening = `Pada hari ini ${record.dayName || openDate.dayName} tanggal ${openDate.dayNumber} bulan ${openDate.monthName} tahun ${openDate.yearWords} (${openDate.yearNumber}),`;
  const openLines = doc.splitTextToSize(opening, panelW - 4);
  doc.text(openLines, leftX + 2, ly);
  ly += openLines.length * 4.4 + 2.5;

  const semText = record.semester.toLowerCase();
  const pointA = `a.  Telah diselenggarakan ${record.examTitle || 'Asesmen Sumatif Akhir Semester'} (${record.semester}) dari pukul ${record.startTime} sampai dengan pukul ${record.endTime} WIB`;
  const aLines = doc.splitTextToSize(pointA, panelW - 4);
  doc.text(aLines, leftX + 2, ly);
  ly += aLines.length * 4.3 + 2.2;

  const infoRows: Array<[string, string]> = [
    ['Pada SMA', 'SMAN 2 Buay Bahuga'],
    ['Ruang', record.roomCode || '-'],
    ['Alamat', 'Jl. Ryacudu No. 04 Kampung Suka Agung'],
    ['Kelas', record.className || '-'],
    ['Jumlah peserta seluruhnya', `${record.totalStudents} siswa`],
    ['Hadir', `${record.presentCount} siswa`],
    ['Tidak hadir', `${record.absentCount} siswa`],
  ];

  const labelX = leftX + 6;
  const colonX = leftX + 48;
  const valX = leftX + 51;
  for (const [label, value] of infoRows) {
    doc.text(label, labelX, ly);
    doc.text(':', colonX, ly);
    doc.setFont('helvetica', label === 'Kelas' || label === 'Ruang' ? 'bold' : 'normal');
    const vLines = doc.splitTextToSize(value, panelW - 55);
    doc.text(vLines, valX, ly);
    doc.setFont('helvetica', 'normal');
    ly += Math.max(1, vLines.length) * 4.6 + 0.5;
  }

  ly += 3.2;
  const pointB = `b.  Telah dibuka Asesmen Sumatif Semester ${semText} secara online, Mata pelajaran ${record.subjectName}. Selama berlangsung ujian ini dikeluarkan token oleh pengawas sebanyak ${record.tokenIssuedCount} kali.`;
  const bLines = doc.splitTextToSize(pointB, panelW - 4);
  doc.text(bLines, leftX + 2, ly);
  ly += bLines.length * 4.3 + 3.2;

  const notesText = (record.notes || '').trim() || 'Pelaksanaan ujian berlangsung lancar dan tertib.';
  const pointC = `c.  Catatan selama pelaksanaan Asesmen Sumatif Semester ${semText}:`;
  doc.text(pointC, leftX + 2, ly);
  ly += 4.8;

  const boxW = panelW - 8;
  const noteLines = doc.splitTextToSize(notesText, boxW - 5);
  const boxH = Math.max(22, Math.min(36, noteLines.length * 4.2 + 7));
  doc.setDrawColor(100, 116, 139);
  doc.setLineWidth(0.25);
  doc.rect(leftX + 5, ly - 2.8, boxW, boxH);
  doc.text(noteLines, leftX + 7.5, ly + 1.5);
  ly += boxH + 7;

  // Blok tanda tangan Pengawas (kiri)
  doc.setDrawColor(0, 0, 0);
  const baSigX = leftX + panelW - 56;
  const clampedBaSigY = Math.min(ly, pageH - 42);
  doc.setFontSize(8.2);
  doc.text('Berita acara ini dibuat dengan sesungguhnya.', baSigX - 4, clampedBaSigY);
  doc.text('Pengawas,', baSigX, clampedBaSigY + 5);

  if (record.proctorSignatureDataUrl) {
    addImageSafe(doc, record.proctorSignatureDataUrl, baSigX + 1, clampedBaSigY + 6.5, 34, 15);
  } else {
    doc.setFontSize(7);
    doc.setTextColor(120, 120, 120);
    doc.text('(ttd pengawas)', baSigX + 7, clampedBaSigY + 15);
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(8.2);
  }

  doc.setFont('helvetica', 'bold');
  const pName = record.proctorName || '-';
  doc.text(pName, baSigX, clampedBaSigY + 24.5);
  doc.setLineWidth(0.22);
  doc.line(baSigX, clampedBaSigY + 25.2, baSigX + Math.max(38, doc.getTextWidth(pName)), clampedBaSigY + 25.2);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.text(`NIP. ${(record.proctorNip || '').trim() || '-'}`, baSigX, clampedBaSigY + 29.2);

  // =========================================================================
  // SISI KANAN: ABSENSI SISWA (ZIG-ZAG)
  // =========================================================================
  let ry = drawMiniKopSuratPdf(doc, rightX, panelW, topY);
  const rightCenterX = rightX + panelW / 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.4);
  doc.text(
    `ABSENSI ASESMEN SUMATIF AKHIR SEMESTER ${record.semester.toUpperCase()}`,
    rightCenterX,
    ry + 1.4,
    { align: 'center' },
  );
  doc.setFontSize(7.6);
  doc.text(`TAHUN PELAJARAN ${record.academicYear}`, rightCenterX, ry + 5.0, { align: 'center' });
  ry += 8.6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.9);
  doc.text(`Kelas / Ruang`, rightX + 1, ry);
  doc.text(`: ${record.className} / ${record.roomCode || '-'}`, rightX + 20, ry);
  doc.text(`Hari/tgl`, rightX + 72, ry);
  doc.text(`: ${openDate.fullShort}`, rightX + 86, ry);
  ry += 3.7;
  doc.text(`Mata pelajaran`, rightX + 1, ry);
  const subjTrunc = record.subjectName.length > 30 ? `${record.subjectName.slice(0, 29)}…` : record.subjectName;
  doc.text(`: ${subjTrunc}`, rightX + 20, ry);
  doc.text(`Pukul`, rightX + 72, ry);
  doc.text(`: ${record.startTime} - ${record.endTime}`, rightX + 86, ry);
  ry += 2.6;

  const rows = record.attendanceRows.length > 0 ? record.attendanceRows : [];
  const rowCount = Math.max(rows.length, 1);
  // Ruang vertikal yang tersedia untuk tabel agar 1 lembar A4 landscape pas
  const availTableH = pageH - ry - 30;
  const estRowH = availTableH / (rowCount + 1.3);
  const minCellHeight = Math.max(3.4, Math.min(6.4, estRowH));
  const tableFontSize = rowCount <= 20 ? 6.9 : rowCount <= 28 ? 6.2 : rowCount <= 36 ? 5.6 : 5.1;

  const body = rows.map((r) => [
    String(r.number),
    r.studentName,
    r.number % 2 === 1 ? `${r.number}.` : '',
    r.number % 2 === 0 ? `${r.number}.` : '',
  ]);

  autoTable(doc, {
    startY: ry,
    margin: { left: rightX, right: outerMarginX, bottom: 26 },
    tableWidth: panelW,
    head: [
      [
        { content: 'No.', styles: { halign: 'center' } },
        { content: 'Nama Siswa', styles: { halign: 'center' } },
        { content: 'Tanda Tangan', colSpan: 2, styles: { halign: 'center' } },
      ],
    ],
    body,
    theme: 'grid',
    headStyles: {
      fillColor: [241, 245, 249],
      textColor: [0, 0, 0],
      fontStyle: 'bold',
      fontSize: Math.max(6.2, tableFontSize + 0.3),
      lineColor: [0, 0, 0],
      lineWidth: 0.2,
      cellPadding: 1.0,
    },
    styles: {
      fontSize: tableFontSize,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.16,
      minCellHeight,
      valign: 'middle',
      cellPadding: { top: 0.6, right: 1.0, bottom: 0.6, left: 1.0 },
    },
    columnStyles: {
      0: { cellWidth: 8, halign: 'center' },
      1: { cellWidth: 69.5 },
      2: { cellWidth: 29 },
      3: { cellWidth: 29 },
    },
    didDrawCell: (data) => {
      if (data.section !== 'body') return;
      const rowItem = rows[data.row.index];
      if (!rowItem || !rowItem.signatureDataUrl) return;
      const isOdd = rowItem.number % 2 === 1;
      if ((isOdd && data.column.index === 2) || (!isOdd && data.column.index === 3)) {
        const imgH = Math.max(2.6, data.cell.height - 1.2);
        const imgW = Math.min(20, imgH * 2.8);
        addImageSafe(
          doc,
          rowItem.signatureDataUrl,
          data.cell.x + 5.8,
          data.cell.y + (data.cell.height - imgH) / 2,
          imgW,
          imgH,
        );
      }
    },
  });

  const finalY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || ry + 18;
  let absSigY = finalY + 3.5;
  if (absSigY > pageH - 27) {
    absSigY = pageH - 27;
  }

  // Footer ringkas jumlah hadir + TTD pengawas (kanan)
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.text(`Hadir: ${record.presentCount}  |  Tidak Hadir: ${record.absentCount}  |  Total: ${record.totalStudents}`, rightX + 1, absSigY + 4);

  const absSigX = rightX + panelW - 50;
  doc.setFontSize(6.8);
  doc.text(`Buay Bahuga, ${formatIndonesianDateFull(record.dateIso)}`, absSigX, absSigY + 2);
  doc.text('Pengawas,', absSigX, absSigY + 5.4);
  if (record.proctorSignatureDataUrl) {
    addImageSafe(doc, record.proctorSignatureDataUrl, absSigX + 1, absSigY + 6.3, 26, 10.5);
  }
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.text(pName, absSigX, absSigY + 18.8);
  doc.setLineWidth(0.18);
  doc.line(absSigX, absSigY + 19.3, absSigX + Math.max(32, doc.getTextWidth(pName)), absSigY + 19.3);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.4);
  doc.text(`NIP. ${(record.proctorNip || '').trim() || '-'}`, absSigX, absSigY + 22.3);

  const fileName = `Berita_Acara_dan_Absensi_${safeSlug(record.className)}_${safeSlug(record.subjectName)}_A4_Landscape.pdf`;
  return { blob: doc.output('blob'), fileName };
}

export function exportBeritaAcaraAbsensiGabungPdf(record: ExamBeritaAcaraRecord) {
  const { blob, fileName } = buildBeritaAcaraAbsensiGabungPdfBlob(record);
  triggerDownload(blob, fileName);
}

function buildMiniKopSuratWordTable(): Table {
  const lampungBytes = dataUrlToUint8Array(LOGO_LAMPUNG_DATA_URL);
  const schoolBytes = dataUrlToUint8Array(LOGO_SMAN2_DATA_URL);
  const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const bottomThick = { style: BorderStyle.SINGLE, size: 14, color: '000000' };

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: none,
      left: none,
      right: none,
      bottom: bottomThick,
      insideHorizontal: none,
      insideVertical: none,
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 14, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            borders: { top: none, left: none, right: none, bottom: bottomThick },
            children: [
              new Paragraph({
                alignment: AlignmentType.LEFT,
                children: [
                  new ImageRun({
                    data: lampungBytes,
                    transformation: { width: 32, height: Math.round(32 * (LOGO_LAMPUNG_HEIGHT / LOGO_LAMPUNG_WIDTH)) },
                    type: 'png',
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 72, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            borders: { top: none, left: none, right: none, bottom: bottomThick },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 0 },
                children: [new TextRun({ text: KOP_SURAT_META.governmentLine, font: 'Arial', size: 13 })],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 0 },
                children: [new TextRun({ text: KOP_SURAT_META.schoolName, font: 'Arial', bold: true, size: 18 })],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 0 },
                children: [new TextRun({ text: KOP_SURAT_META.addressLine, font: 'Arial', bold: true, size: 9 })],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 30 },
                children: [
                  new TextRun({ text: KOP_SURAT_META.websitePrefix, font: 'Arial', bold: true, size: 9 }),
                  new TextRun({ text: KOP_SURAT_META.email, font: 'Arial', bold: true, size: 9, color: '0563C1', underline: {} }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 14, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            borders: { top: none, left: none, right: none, bottom: bottomThick },
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new ImageRun({
                    data: schoolBytes,
                    transformation: { width: 34, height: Math.round(34 * (LOGO_SMAN2_HEIGHT / LOGO_SMAN2_WIDTH)) },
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

export async function buildBeritaAcaraAbsensiGabungWordBlob(record: ExamBeritaAcaraRecord): Promise<{
  blob: Blob;
  fileName: string;
}> {
  const openDate = formatBeritaAcaraOpeningDate(record.dateIso);
  const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const dashedCut = { style: BorderStyle.DASHED, size: 8, color: '475569' };
  const cellLine = { style: BorderStyle.SINGLE, size: 4, color: '000000' };
  const semText = record.semester.toLowerCase();

  // --- KIRI: BERITA ACARA ---
  const baInfoRows: Array<[string, string]> = [
    ['Pada SMA', 'SMAN 2 Buay Bahuga'],
    ['Ruang', record.roomCode || '-'],
    ['Alamat', 'Jl. Ryacudu No. 04 Kampung Suka Agung'],
    ['Kelas', record.className || '-'],
    ['Jumlah peserta seluruhnya', `${record.totalStudents} siswa`],
    ['Hadir', `${record.presentCount} siswa`],
    ['Tidak hadir', `${record.absentCount} siswa`],
  ];

  const baSigParagraphs: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      spacing: { before: 140, after: 20 },
      children: [new TextRun({ text: 'Berita acara ini dibuat dengan sesungguhnya.', font: 'Arial', size: 15 })],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      spacing: { after: 30 },
      children: [new TextRun({ text: 'Pengawas,                    ', font: 'Arial', size: 15 })],
    }),
  ];
  if (record.proctorSignatureDataUrl) {
    try {
      baSigParagraphs.push(
        new Paragraph({
          alignment: AlignmentType.RIGHT,
          spacing: { after: 20 },
          children: [
            new ImageRun({
              data: dataUrlToUint8Array(record.proctorSignatureDataUrl),
              transformation: { width: 105, height: 46 },
              type: 'png',
            }),
          ],
        }),
      );
    } catch {
      baSigParagraphs.push(new Paragraph({ text: '', spacing: { after: 280 } }));
    }
  } else {
    baSigParagraphs.push(new Paragraph({ text: '', spacing: { before: 180, after: 180 } }));
  }
  baSigParagraphs.push(
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [
        new TextRun({
          text: record.proctorName || '-',
          font: 'Arial',
          bold: true,
          underline: {},
          size: 15,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [
        new TextRun({
          text: `NIP. ${(record.proctorNip || '').trim() || '-'}`,
          font: 'Arial',
          size: 14,
        }),
      ],
    }),
  );

  const leftChildren: Array<Paragraph | Table> = [
    buildMiniKopSuratWordTable(),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 140, after: 110 },
      children: [new TextRun({ text: 'BERITA ACARA', font: 'Arial', bold: true, underline: {}, size: 20 })],
    }),
    new Paragraph({
      spacing: { after: 80 },
      children: [
        new TextRun({
          text: `Pada hari ini ${record.dayName || openDate.dayName} tanggal ${openDate.dayNumber} bulan ${openDate.monthName} tahun ${openDate.yearWords} (${openDate.yearNumber}),`,
          font: 'Arial',
          size: 16,
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 70 },
      children: [
        new TextRun({
          text: `a. Telah diselenggarakan ${record.examTitle || 'Asesmen Sumatif Akhir Semester'} (${record.semester}) dari pukul ${record.startTime} sampai dengan pukul ${record.endTime} WIB`,
          font: 'Arial',
          size: 16,
        }),
      ],
    }),
    new Table({
      width: { size: 96, type: WidthType.PERCENTAGE },
      borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
      rows: baInfoRows.map(
        ([k, v]) =>
          new TableRow({
            children: [
              new TableCell({
                width: { size: 39, type: WidthType.PERCENTAGE },
                borders: { top: none, bottom: none, left: none, right: none },
                children: [new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: k, font: 'Arial', size: 15 })] })],
              }),
              new TableCell({
                width: { size: 4, type: WidthType.PERCENTAGE },
                borders: { top: none, bottom: none, left: none, right: none },
                children: [new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: ':', font: 'Arial', size: 15 })] })],
              }),
              new TableCell({
                width: { size: 57, type: WidthType.PERCENTAGE },
                borders: { top: none, bottom: none, left: none, right: none },
                children: [
                  new Paragraph({
                    spacing: { after: 20 },
                    children: [new TextRun({ text: v, font: 'Arial', bold: k === 'Kelas' || k === 'Ruang', size: 15 })],
                  }),
                ],
              }),
            ],
          }),
      ),
    }),
    new Paragraph({
      spacing: { before: 100, after: 80 },
      children: [
        new TextRun({
          text: `b. Telah dibuka Asesmen Sumatif Semester ${semText} secara online, Mata pelajaran ${record.subjectName}. Selama berlangsung ujian ini dikeluarkan token oleh pengawas sebanyak ${record.tokenIssuedCount} kali.`,
          font: 'Arial',
          size: 16,
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 50 },
      children: [
        new TextRun({
          text: `c. Catatan selama pelaksanaan Asesmen Sumatif Semester ${semText}:`,
          font: 'Arial',
          size: 16,
        }),
      ],
    }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              margins: { top: 80, bottom: 80, left: 100, right: 100 },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: (record.notes || '').trim() || 'Pelaksanaan ujian berlangsung lancar dan tertib.',
                      font: 'Arial',
                      size: 15,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
    ...baSigParagraphs,
  ];

  // --- TENGAH: GARIS GUNTING POTONG ---
  const cutCellChildren: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [new TextRun({ text: '✂', font: 'Segoe UI Symbol', size: 22, color: '334155' })],
    }),
    ...Array.from({ length: 14 }, () =>
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 20 },
        children: [new TextRun({ text: '┆', font: 'Arial', size: 18, color: '64748B' })],
      }),
    ),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 40, after: 40 },
      children: [new TextRun({ text: 'POTONG', font: 'Arial', bold: true, size: 9, color: '64748B' })],
    }),
    ...Array.from({ length: 14 }, () =>
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 20 },
        children: [new TextRun({ text: '┆', font: 'Arial', size: 18, color: '64748B' })],
      }),
    ),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: '✂', font: 'Segoe UI Symbol', size: 22, color: '334155' })],
    }),
  ];

  // --- KANAN: ABSENSI SISWA (ZIG-ZAG) ---
  const absFontSize = record.attendanceRows.length > 28 ? 11 : 12;
  const attRows: TableRow[] = [
    new TableRow({
      tableHeader: true,
      children: [
        new TableCell({
          width: { size: 7, type: WidthType.PERCENTAGE },
          shading: { fill: 'F1F5F9' },
          borders: { top: cellLine, bottom: cellLine, left: cellLine, right: cellLine },
          children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'No.', bold: true, font: 'Arial', size: absFontSize })] })],
        }),
        new TableCell({
          width: { size: 51, type: WidthType.PERCENTAGE },
          shading: { fill: 'F1F5F9' },
          borders: { top: cellLine, bottom: cellLine, left: cellLine, right: cellLine },
          children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Nama Siswa', bold: true, font: 'Arial', size: absFontSize })] })],
        }),
        new TableCell({
          columnSpan: 2,
          width: { size: 42, type: WidthType.PERCENTAGE },
          shading: { fill: 'F1F5F9' },
          borders: { top: cellLine, bottom: cellLine, left: cellLine, right: cellLine },
          children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Tanda Tangan', bold: true, font: 'Arial', size: absFontSize })] })],
        }),
      ],
    }),
  ];

  for (const r of record.attendanceRows) {
    const isOdd = r.number % 2 === 1;
    const makeSigCellContent = (active: boolean): Paragraph[] => {
      if (!active) return [new Paragraph({ text: '' })];
      const runs: Array<TextRun | ImageRun> = [
        new TextRun({ text: `${r.number}. `, font: 'Arial', size: absFontSize - 1 }),
      ];
      if (r.signatureDataUrl) {
        try {
          runs.push(
            new ImageRun({
              data: dataUrlToUint8Array(r.signatureDataUrl),
              transformation: { width: 46, height: 15 },
              type: 'png',
            }),
          );
        } catch {
          // ignore
        }
      }
      return [new Paragraph({ spacing: { before: 10, after: 10 }, children: runs })];
    };

    attRows.push(
      new TableRow({
        children: [
          new TableCell({
            borders: { top: cellLine, bottom: cellLine, left: cellLine, right: cellLine },
            children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 10, after: 10 }, children: [new TextRun({ text: String(r.number), font: 'Arial', size: absFontSize })] })],
          }),
          new TableCell({
            borders: { top: cellLine, bottom: cellLine, left: cellLine, right: cellLine },
            children: [new Paragraph({ spacing: { before: 10, after: 10 }, children: [new TextRun({ text: r.studentName, font: 'Arial', size: absFontSize })] })],
          }),
          new TableCell({
            borders: { top: cellLine, bottom: cellLine, left: cellLine, right: cellLine },
            children: makeSigCellContent(isOdd),
          }),
          new TableCell({
            borders: { top: cellLine, bottom: cellLine, left: cellLine, right: cellLine },
            children: makeSigCellContent(!isOdd),
          }),
        ],
      }),
    );
  }

  const rightChildren: Array<Paragraph | Table> = [
    buildMiniKopSuratWordTable(),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 90, after: 10 },
      children: [
        new TextRun({
          text: `ABSENSI ASESMEN SUMATIF AKHIR SEMESTER ${record.semester.toUpperCase()}`,
          font: 'Arial',
          bold: true,
          size: 16,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
      children: [new TextRun({ text: `TAHUN PELAJARAN ${record.academicYear}`, font: 'Arial', bold: true, size: 14 })],
    }),
    new Paragraph({
      spacing: { after: 20 },
      children: [
        new TextRun({ text: `Kelas/Ruang: ${record.className} / ${record.roomCode || '-'}    |    Hari/tgl: ${openDate.fullShort}`, font: 'Arial', size: 12 }),
      ],
    }),
    new Paragraph({
      spacing: { after: 60 },
      children: [
        new TextRun({ text: `Mapel: ${record.subjectName}    |    Pukul: ${record.startTime} - ${record.endTime} WIB`, font: 'Arial', size: 12 }),
      ],
    }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: attRows,
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      spacing: { before: 80, after: 10 },
      children: [new TextRun({ text: `Buay Bahuga, ${formatIndonesianDateFull(record.dateIso)}`, font: 'Arial', size: 12 })],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      spacing: { after: 15 },
      children: [new TextRun({ text: 'Pengawas,               ', font: 'Arial', size: 12 })],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: record.proctorName || '-', font: 'Arial', bold: true, underline: {}, size: 12 })],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: `NIP. ${(record.proctorNip || '').trim() || '-'}`, font: 'Arial', size: 11 })],
    }),
  ];

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 16838, // A4 landscape width in twips (297mm)
              height: 11906, // A4 landscape height in twips (210mm)
              orientation: PageOrientation.LANDSCAPE,
            },
            margin: { top: 380, bottom: 380, left: 380, right: 380 },
          },
        },
        children: [
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 47.5, type: WidthType.PERCENTAGE },
                    verticalAlign: VerticalAlign.TOP,
                    margins: { right: 120 },
                    borders: { top: none, bottom: none, left: none, right: none },
                    children: leftChildren,
                  }),
                  new TableCell({
                    width: { size: 5, type: WidthType.PERCENTAGE },
                    verticalAlign: VerticalAlign.CENTER,
                    borders: { top: none, bottom: none, left: none, right: none },
                    children: cutCellChildren,
                  }),
                  new TableCell({
                    width: { size: 47.5, type: WidthType.PERCENTAGE },
                    verticalAlign: VerticalAlign.TOP,
                    margins: { left: 100 },
                    borders: { top: none, bottom: none, left: none, right: none },
                    children: rightChildren,
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `Berita_Acara_dan_Absensi_${safeSlug(record.className)}_${safeSlug(record.subjectName)}_A4_Landscape.docx`;
  return { blob, fileName };
}

export async function exportBeritaAcaraAbsensiGabungWord(record: ExamBeritaAcaraRecord) {
  const { blob, fileName } = await buildBeritaAcaraAbsensiGabungWordBlob(record);
  triggerDownload(blob, fileName);
}

// =============================================================================
// 3. JADWAL UJIAN & JADWAL PENGAWAS (PDF & WORD) + Stempel & TTD Kepala Sekolah
// =============================================================================
export async function exportJadwalUjianPdf(state: ExamCommitteeState) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  let y = drawOfficialKopSuratPdf(doc, { marginX: 14, topY: 9 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(
    `JADWAL UJIAN & PENGAWAS — ${state.examTitle.toUpperCase()} (${state.semester.toUpperCase()})`,
    pageW / 2,
    y + 2,
    { align: 'center' },
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(`SMAN 2 Buay Bahuga · Tahun Pelajaran ${state.academicYear}`, pageW / 2, y + 7, { align: 'center' });
  y += 11;

  const sorted = [...state.schedules].sort(
    (a, b) => a.dateIso.localeCompare(b.dateIso) || a.startTime.localeCompare(b.startTime) || a.roomCode.localeCompare(b.roomCode),
  );

  autoTable(doc, {
    startY: y,
    margin: { left: 14, right: 14 },
    head: [['No', 'Hari / Tanggal', 'Pukul (WIB)', 'Kode & Mata Pelajaran', 'Ruang', 'Kelas', 'Kode & Pengawas Ujian', 'NIP']],
    body: sorted.map((s: ExamScheduleItem, idx) => [
      String(idx + 1),
      `${s.dayName}, ${formatIndonesianDateFull(s.dateIso)}`,
      `${s.startTime} - ${s.endTime}`,
      `[${s.subjectCode}] ${s.subjectName}`,
      s.roomCode,
      s.className,
      `[${s.proctorCode}] ${s.proctorName}`,
      s.proctorNip || '-',
    ]),
    theme: 'grid',
    headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontSize: 8.5, halign: 'center' },
    styles: { fontSize: 8, textColor: [15, 23, 42], cellPadding: 2 },
    columnStyles: { 0: { halign: 'center', cellWidth: 9 }, 4: { halign: 'center', cellWidth: 16 }, 5: { halign: 'center', cellWidth: 16 } },
  });

  const finalY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY || y + 20;
  let sigY = finalY + 8;
  if (sigY > 165) {
    doc.addPage();
    sigY = 20;
  }

  const stampDataUrl = await loadKepalaSekolahStampDataUrl();
  const sigX = pageW - 92;
  doc.setFontSize(9.5);
  doc.text(`Buay Bahuga, ${formatIndonesianDateFull(state.cardDateIso)}`, sigX, sigY);
  doc.text('Kepala SMAN 2 Buay Bahuga,', sigX, sigY + 5);
  if (stampDataUrl) {
    addImageSafe(doc, stampDataUrl, sigX - 10, sigY + 6, 46, 26);
  }
  doc.setFont('helvetica', 'bold');
  doc.text(state.officers.principalName, sigX, sigY + 31);
  doc.setFont('helvetica', 'normal');
  doc.text(`NIP. ${state.officers.principalNip}`, sigX, sigY + 35.5);

  triggerDownload(doc.output('blob'), `Jadwal_Ujian_Pengawas_${safeSlug(state.academicYear)}.pdf`);
}

export async function exportJadwalUjianWord(state: ExamCommitteeState) {
  const stampDataUrl = await loadKepalaSekolahStampDataUrl();
  const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const sorted = [...state.schedules].sort(
    (a, b) => a.dateIso.localeCompare(b.dateIso) || a.startTime.localeCompare(b.startTime) || a.roomCode.localeCompare(b.roomCode),
  );

  const tableRows = [
    new TableRow({
      tableHeader: true,
      children: ['No', 'Hari/Tanggal', 'Pukul', 'Mapel', 'Ruang', 'Kelas', 'Pengawas'].map(
        (h) =>
          new TableCell({
            shading: { fill: '0F172A' },
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: h, bold: true, color: 'FFFFFF', size: 17, font: 'Arial' })] })],
          }),
      ),
    }),
    ...sorted.map(
      (s, i) =>
        new TableRow({
          children: [
            String(i + 1),
            `${s.dayName}, ${formatIndonesianDateFull(s.dateIso)}`,
            `${s.startTime}-${s.endTime}`,
            `[${s.subjectCode}] ${s.subjectName}`,
            s.roomCode,
            s.className,
            `[${s.proctorCode}] ${s.proctorName}`,
          ].map((val) => new TableCell({ margins: { top: 45, bottom: 45, left: 60, right: 60 }, children: [new Paragraph({ children: [new TextRun({ text: val, size: 17, font: 'Arial' })] })] })),
        }),
    ),
  ];

  const sigChildren: Paragraph[] = [
    new Paragraph({ children: [new TextRun({ text: `Buay Bahuga, ${formatIndonesianDateFull(state.cardDateIso)}`, size: 18, font: 'Arial' })] }),
    new Paragraph({ children: [new TextRun({ text: 'Kepala SMAN 2 Buay Bahuga,', size: 18, font: 'Arial' })] }),
  ];
  if (stampDataUrl) {
    sigChildren.push(
      new Paragraph({
        children: [new ImageRun({ data: dataUrlToUint8Array(stampDataUrl), transformation: { width: 148, height: 85 }, type: 'png' })],
      }),
    );
  }
  sigChildren.push(
    new Paragraph({ children: [new TextRun({ text: state.officers.principalName, bold: true, underline: {}, size: 18, font: 'Arial' })] }),
    new Paragraph({ children: [new TextRun({ text: `NIP. ${state.officers.principalNip}`, size: 17, font: 'Arial' })] }),
  );

  const doc = new Document({
    sections: [
      {
        children: [
          buildOfficialKopSuratWordTable(),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 180, after: 40 },
            children: [new TextRun({ text: `JADWAL UJIAN & PENGAWAS — ${state.examTitle.toUpperCase()}`, bold: true, size: 24, font: 'Arial' })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 140 },
            children: [new TextRun({ text: `Semester ${state.semester} · Tahun Pelajaran ${state.academicYear}`, size: 19, font: 'Arial' })],
          }),
          new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: tableRows }),
          new Paragraph({ spacing: { before: 220 }, text: '' }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
            rows: [
              new TableRow({
                children: [
                  new TableCell({ width: { size: 58, type: WidthType.PERCENTAGE }, borders: { top: none, bottom: none, left: none, right: none }, children: [new Paragraph({ text: '' })] }),
                  new TableCell({ width: { size: 42, type: WidthType.PERCENTAGE }, borders: { top: none, bottom: none, left: none, right: none }, children: sigChildren }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });
  triggerDownload(await Packer.toBlob(doc), `Jadwal_Ujian_Pengawas_${safeSlug(state.academicYear)}.docx`);
}

// =============================================================================
// 4. KARTU UJIAN SISWA (UKURAN KARTU PELAJAR CR80: 85.6 mm x 54 mm, 8/lembar A4)
//    Lengkap dengan Kop SMANDA, No. Ujian (10-117-XXX), Stempel & TTD Kepsek!
// =============================================================================
export async function exportKartuUjianPdf(
  state: ExamCommitteeState,
  studentsOverride?: ExamCardStudent[],
) {
  const list = studentsOverride || state.cardStudents;
  if (list.length === 0) return;

  const stampDataUrl = await loadKepalaSekolahStampDataUrl();
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // CR80 / Kartu Pelajar Standard Size
  const cardW = 85.6;
  const cardH = 54.0;
  const cols = 2;
  const rows = 4;
  const gapX = 12;
  const gapY = 10;
  const startX = (210 - (cardW * cols + gapX * (cols - 1))) / 2;
  const startY = (297 - (cardH * rows + gapY * (rows - 1))) / 2;
  const cardsPerPage = cols * rows;

  const dateText = formatIndonesianDateFull(state.cardDateIso);

  list.forEach((student, index) => {
    const posInPage = index % cardsPerPage;
    if (index > 0 && posInPage === 0) doc.addPage();

    const col = posInPage % cols;
    const row = Math.floor(posInPage / cols);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    // Outer dashed cut guide
    doc.setDrawColor(148, 163, 184);
    doc.setLineDashPattern([1.2, 1.2], 0);
    doc.setLineWidth(0.2);
    doc.rect(x - 1, y - 1, cardW + 2, cardH + 2);
    doc.setLineDashPattern([], 0);

    // Card frame
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.45);
    doc.roundedRect(x, y, cardW, cardH, 1.8, 1.8, 'FD');

    // Top mini KOP SMANDA header
    const logoH = 8.4;
    const lW = logoH * (LOGO_LAMPUNG_WIDTH / LOGO_LAMPUNG_HEIGHT);
    const rW = logoH * (LOGO_SMAN2_WIDTH / LOGO_SMAN2_HEIGHT);
    doc.addImage(LOGO_LAMPUNG_DATA_URL, 'PNG', x + 2.4, y + 1.8, lW, logoH, 'logo_lampung', 'FAST');
    doc.addImage(LOGO_SMAN2_DATA_URL, 'PNG', x + cardW - 2.4 - rW, y + 1.8, rW, logoH, 'logo_sman2bb', 'FAST');

    const centerX = x + cardW / 2;
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.0);
    doc.text(KOP_SURAT_META.governmentLine, centerX, y + 4.1, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.1);
    doc.text(KOP_SURAT_META.schoolName, centerX, y + 6.9, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(3.9);
    doc.text('Jl. Ryacudu 04, Suka Agung, Kec. Buay Bahuga, Way Kanan', centerX, y + 9.2, { align: 'center' });

    // Divider line
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.45);
    doc.line(x + 2, y + 10.7, x + cardW - 2, y + 10.7);

    // Title strip
    doc.setFillColor(15, 23, 42);
    doc.rect(x + 2, y + 11.7, cardW - 4, 4.4, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.text(
      `KARTU PESERTA ${state.examTitle.toUpperCase()} (${state.semester.toUpperCase()})`,
      centerX,
      y + 14.6,
      { align: 'center', maxWidth: cardW - 6 },
    );

    // Student info block
    doc.setTextColor(15, 23, 42);
    const infoY = y + 20.5;
    const fx = x + 4.0;
    const cx = x + 19.5;
    const vx = x + 21.3;

    doc.setFontSize(6.6);
    doc.setFont('helvetica', 'normal');
    doc.text('Nama', fx, infoY);
    doc.text(':', cx, infoY);
    doc.setFont('helvetica', 'bold');
    const shortName = student.fullName.length > 32 ? `${student.fullName.slice(0, 31)}…` : student.fullName;
    doc.text(shortName, vx, infoY);

    doc.setFont('helvetica', 'normal');
    doc.text('Kelas', fx, infoY + 4.6);
    doc.text(':', cx, infoY + 4.6);
    doc.setFont('helvetica', 'bold');
    doc.text(`${student.className}${student.roomCode ? `   (Ruang ${student.roomCode})` : ''}`, vx, infoY + 4.6);

    doc.setFont('helvetica', 'normal');
    doc.text('No. Ujian', fx, infoY + 9.2);
    doc.text(':', cx, infoY + 9.2);
    doc.setFont('courier', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(180, 83, 9);
    doc.text(student.examNumber, vx, infoY + 9.2);

    // Year / footer left
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.0);
    doc.setTextColor(71, 85, 105);
    doc.text(`T.P. ${state.academicYear}`, fx, y + 48.0);
    doc.text('Kartu wajib dibawa saat ujian', fx, y + 50.8);

    // Right signature + Stempel Kepala Sekolah (proportional overlay!)
    const sx = x + 46.5;
    const sy = y + 34.2;
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.3);
    doc.text(`Buay Bahuga, ${dateText}`, sx, sy);
    doc.text('Kepala Sekolah,', sx, sy + 2.8);

    const shouldShowStamp = state.officers.showPrincipalStamp !== false;
    const activeStampUrl = state.officers.customPrincipalStampDataUrl || stampDataUrl;
    if (shouldShowStamp && activeStampUrl) {
      // Slightly overlapping signature & stamp as on official school cards (441x254 aspect)
      addImageSafe(doc, activeStampUrl, sx - 6.5, sy + 2.2, 26.5, 15.2);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.4);
    doc.text(state.officers.principalName || '-', sx, sy + 15.0);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(4.9);
    doc.text(`NIP. ${state.officers.principalNip || '-'}`, sx, sy + 17.6);
  });

  triggerDownload(doc.output('blob'), `Kartu_Ujian_SMAN2BB_${safeSlug(state.academicYear)}.pdf`);
}

// =============================================================================
// 5. REKAP NILAI UJIAN (EXCEL) & RENCANA KONSUMSI AI (PDF & WORD)
// =============================================================================
export function exportRekapNilaiUjianExcel(results: ExamResultRecord[], label = 'Semua_Mapel') {
  const rows = results.map((r, i) => ({
    No: i + 1,
    'No. Ujian': r.examNumber,
    'Nama Siswa': r.studentName,
    Kelas: r.className,
    'Mata Pelajaran': r.subjectName,
    'Guru Mapel': r.teacherName,
    Semester: r.semester,
    'Tahun Pelajaran': r.academicYear,
    Nilai: r.score,
    'Waktu Kirim': new Date(r.submittedAt).toLocaleString('id-ID'),
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Rekap Nilai');
  XLSX.writeFile(wb, `Rekap_Nilai_Ujian_${safeSlug(label)}.xlsx`);
}

export async function exportKonsumsiUjianPdf(state: ExamCommitteeState) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const marginX = 16;
  let y = drawOfficialKopSuratPdf(doc, { marginX, topY: 10 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('RENCANA & ESTIMASI KONSUMSI PANITIA UJIAN', pageW / 2, y + 3, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(
    `${state.examTitle} (${state.semester}) · T.P. ${state.academicYear}`,
    pageW / 2,
    y + 8,
    { align: 'center' },
  );
  y += 14;

  const estTotal =
    state.konsumsi.committeeCount * state.konsumsi.daysCount * state.konsumsi.budgetPerPersonDay;
  doc.setFontSize(9.5);
  doc.text(
    `Panitia/Pengawas: ${state.konsumsi.committeeCount} orang  |  Durasi: ${state.konsumsi.daysCount} hari (${state.konsumsi.sessionsPerDay} sesi/hari)  |  Estimasi RAB: Rp ${estTotal.toLocaleString('id-ID')}`,
    marginX,
    y,
  );
  y += 7;

  const text = (state.konsumsi.aiPlanText || '').trim() || 'Belum ada rincian menu AI yang dibuat.';
  const lines = doc.splitTextToSize(text, pageW - marginX * 2);
  doc.setFontSize(9.5);
  for (const line of lines) {
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, marginX, y);
    y += 5;
  }

  triggerDownload(doc.output('blob'), `Rencana_Konsumsi_Ujian_${safeSlug(state.academicYear)}.pdf`);
}

export async function exportKonsumsiUjianWord(state: ExamCommitteeState) {
  const estTotal =
    state.konsumsi.committeeCount * state.konsumsi.daysCount * state.konsumsi.budgetPerPersonDay;
  const paragraphs = (state.konsumsi.aiPlanText || 'Belum ada rincian menu AI.')
    .split(/\n+/)
    .map(
      (line) =>
        new Paragraph({
          spacing: { after: 80 },
          children: [new TextRun({ text: line, font: 'Arial', size: 20 })],
        }),
    );

  const doc = new Document({
    sections: [
      {
        children: [
          buildOfficialKopSuratWordTable(),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 220, after: 80 },
            children: [
              new TextRun({
                text: 'RENCANA & ESTIMASI KONSUMSI PANITIA UJIAN',
                bold: true,
                size: 24,
                font: 'Arial',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 160 },
            children: [
              new TextRun({
                text: `${state.examTitle} (${state.semester}) · T.P. ${state.academicYear} · Estimasi Total: Rp ${estTotal.toLocaleString('id-ID')}`,
                size: 18,
                font: 'Arial',
              }),
            ],
          }),
          ...paragraphs,
        ],
      },
    ],
  });
  triggerDownload(await Packer.toBlob(doc), `Rencana_Konsumsi_Ujian_${safeSlug(state.academicYear)}.docx`);
}
