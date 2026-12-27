import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table } from 'docx';
import { saveAs } from 'file-saver';
import { formatIndonesianDateOnly, SCHOOL_IDENTITY } from './constants';
import { publishExportedDocument } from './exportShareBridge';
import { buildOfficialKopSuratWordTable, drawOfficialKopSuratPdf } from './kopSurat';

export interface ParsedStudentRow {
  full_name: string;
  nisn: string;
  class_name: string;
  isDuplicate?: boolean;
  error?: string;
}

export function downloadStudentTemplateExcel() {
  const templateRows = [
    {
      Nama: 'Contoh: Budi Santoso (Hapus baris contoh ini)',
      NISN: '0012345678',
      Kelas: 'X1',
    },
  ];
  const ws = XLSX.utils.json_to_sheet(templateRows);
  ws['!cols'] = [
    { wch: 40 },
    { wch: 16 },
    { wch: 12 },
  ];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Template Siswa');
  XLSX.writeFile(wb, 'Template_Import_Siswa_SMAN2_Buay_Bahuga.xlsx');
}

function pickExactOrPartial(
  row: Record<string, unknown>,
  exactKeys: string[],
  includeKeys: string[],
  excludeKeys: string[] = []
): string {
  const keys = Object.keys(row);
  for (const k of keys) {
    const nk = k.toLowerCase().trim();
    if (exactKeys.includes(nk)) {
      return String(row[k] ?? '').trim();
    }
  }
  for (const k of keys) {
    const nk = k.toLowerCase().trim();
    if (excludeKeys.some((ex) => nk.includes(ex))) continue;
    if (includeKeys.some((inc) => nk.includes(inc))) {
      return String(row[k] ?? '').trim();
    }
  }
  return '';
}

function normalizeStudentRawRows(rawRows: Array<Record<string, unknown>>): ParsedStudentRow[] {
  const seenNisn = new Set<string>();
  return rawRows
    .map((row) => {
      const full_name = pickExactOrPartial(
        row,
        ['nama lengkap', 'nama siswa', 'nama'],
        ['nama lengkap', 'nama siswa', 'nama'],
        ['orang tua', 'wali', 'ibu', 'ayah', 'sekolah', 'guru']
      );
      const nisnRaw = pickExactOrPartial(row, ['nisn'], ['nisn']);
      const nisn = nisnRaw.replace(/\D/g, '');
      const class_name = pickExactOrPartial(
        row,
        ['kelas', 'rombel', 'nama kelas'],
        ['kelas', 'rombel']
      )
        .toUpperCase()
        .replace(/\s+/g, '');

      let error: string | undefined;
      let isDuplicate = false;
      if (!full_name) error = 'Nama wajib diisi';
      else if (!/^\d{10}$/.test(nisn))
        error = `NISN harus 10 digit angka (terbaca ${nisn.length} digit)`;
      else if (!class_name) error = 'Kelas wajib diisi';
      else if (seenNisn.has(nisn)) isDuplicate = true;

      if (!error && nisn) seenNisn.add(nisn);

      return {
        full_name,
        nisn,
        class_name,
        isDuplicate,
        error,
      };
    })
    .filter((r) => r.full_name || r.nisn || r.class_name);
}

export async function parseExcelOrCsvFile(file: File): Promise<ParsedStudentRow[]> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array', cellDates: false });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
    defval: '',
    raw: false,
  });
  return normalizeStudentRawRows(json);
}

export function parsePastedExcelText(text: string): ParsedStudentRow[] {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return [];
  const firstCols = lines[0].split('\t').map((c) => c.trim().toLowerCase());
  const hasHeader =
    firstCols.some((c) => c.includes('nama')) ||
    firstCols.some((c) => c.includes('nisn')) ||
    firstCols.some((c) => c.includes('kelas'));
  const dataLines = hasHeader ? lines.slice(1) : lines;

  // Detect column order from header if present; default order: Nama | NISN | Kelas
  let nameIdx = 0;
  let nisnIdx = 1;
  let classIdx = 2;
  if (hasHeader) {
    const foundName = firstCols.findIndex((c) => c.includes('nama') && !c.includes('wali') && !c.includes('orang tua'));
    const foundNisn = firstCols.findIndex((c) => c.includes('nisn'));
    const foundClass = firstCols.findIndex((c) => c.includes('kelas') || c.includes('rombel'));
    if (foundName >= 0) nameIdx = foundName;
    if (foundNisn >= 0) nisnIdx = foundNisn;
    if (foundClass >= 0) classIdx = foundClass;
  }

  const rawRows: Array<Record<string, unknown>> = [];
  for (const line of dataLines) {
    const cols = line.split('\t').map((c) => c.trim());
    rawRows.push({
      Nama: cols[nameIdx] || '',
      NISN: cols[nisnIdx] || '',
      Kelas: cols[classIdx] || '',
    });
  }
  return normalizeStudentRawRows(rawRows);
}

export function exportDataToExcel(filename: string, sheetName: string, rows: Array<Record<string, unknown>>) {
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName.slice(0, 31));
  XLSX.writeFile(wb, filename.endsWith('.xlsx') ? filename : `${filename}.xlsx`);
}

export interface DocumentExportMeta {
  place?: string;
  dateText?: string;
  teacherName?: string;
  teacherNip?: string;
  principalName?: string;
  principalNip?: string;
  isAiAssisted?: boolean;
}

export function exportDocumentToPdf(
  title: string,
  subtitle: string,
  contentText: string,
  meta: DocumentExportMeta = {}
) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi SMAN 2 Buay Bahuga
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 10 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(title, pageWidth / 2, afterKopY + 4, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(subtitle, pageWidth / 2, afterKopY + 10, { align: 'center' });

  let y = afterKopY + 18;
  if (meta.isAiAssisted) {
    doc.setFontSize(8.5);
    doc.setTextColor(120, 80, 0);
    doc.text('Catatan: Dibuat dengan bantuan AI, memerlukan verifikasi guru/pejabat berwenang.', 15, y);
    doc.setTextColor(0, 0, 0);
    y += 7;
  }

  doc.setFontSize(10);
  const lines = doc.splitTextToSize(contentText, pageWidth - 30);
  for (const line of lines) {
    if (y > 265) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, 15, y);
    y += 5.2;
  }

  // Blok tanda tangan
  if (y > 225) {
    doc.addPage();
    y = 25;
  } else {
    y += 12;
  }
  const place = meta.place || 'Buay Bahuga';
  const dateText = meta.dateText || formatIndonesianDateOnly();
  doc.text(`${place}, ${dateText}`, pageWidth - 78, y);
  y += 6;
  doc.text('Mengetahui,', 22, y);
  doc.text('Guru Mata Pelajaran / Penyusun,', pageWidth - 78, y);
  y += 5;
  doc.text('Kepala Sekolah', 22, y);
  y += 20;
  doc.setFont('helvetica', 'bold');
  doc.text(meta.principalName || '____________________________', 22, y);
  doc.text(meta.teacherName || '____________________________', pageWidth - 78, y);
  doc.setFont('helvetica', 'normal');
  y += 5;
  doc.text(`NIP. ${meta.principalNip || '____________________'}`, 22, y);
  doc.text(`NIP. ${meta.teacherNip || '____________________'}`, pageWidth - 78, y);

  const safeName = title.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 48);
  const fileName = `${safeName}_sman2_buay_bahuga.pdf`;
  const pdfBlob = doc.output('blob');
  publishExportedDocument({
    title,
    subtitle,
    fileName,
    mimeType: 'application/pdf',
    blob: pdfBlob,
  });
  doc.save(fileName);
}

export async function exportDocumentToWord(
  title: string,
  subtitle: string,
  contentText: string,
  meta: DocumentExportMeta = {}
) {
  const place = meta.place || 'Buay Bahuga';
  const dateText = meta.dateText || formatIndonesianDateOnly();
  const paragraphs: Array<Paragraph | Table> = [
    buildOfficialKopSuratWordTable(),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { before: 240, after: 40 },
      children: [new TextRun({ text: title, bold: true })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 240 },
      children: [new TextRun({ text: subtitle, italics: true, size: 20 })],
    }),
  ];

  if (meta.isAiAssisted) {
    paragraphs.push(
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({
            text: 'Catatan: Dibuat dengan bantuan AI, memerlukan verifikasi guru/pejabat berwenang.',
            italics: true,
            size: 18,
            color: '8A5A00',
          }),
        ],
      })
    );
  }

  contentText.split(/\r?\n/).forEach((line) => {
    paragraphs.push(
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun({ text: line, size: 22 })],
      })
    );
  });

  paragraphs.push(
    new Paragraph({
      spacing: { before: 400 },
      children: [new TextRun({ text: `${place}, ${dateText}`, size: 22 })],
    }),
    new Paragraph({
      spacing: { after: 500 },
      children: [
        new TextRun({
          text: 'Mengetahui, Kepala Sekolah                                     Penyusun / Guru Mata Pelajaran',
          size: 22,
        }),
      ],
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: `${meta.principalName || '_______________________'} (NIP. ${meta.principalNip || '_____________'})          ${meta.teacherName || '_______________________'} (NIP. ${meta.teacherNip || '_____________'})`,
          bold: true,
          size: 20,
        }),
      ],
    })
  );

  const doc = new Document({
    sections: [{ properties: {}, children: paragraphs }],
  });
  const blob = await Packer.toBlob(doc);
  const safeName = title.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 48);
  const fileName = `${safeName}_sman2_buay_bahuga.docx`;
  publishExportedDocument({
    title,
    subtitle,
    fileName,
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    blob,
  });
  saveAs(blob, fileName);
}

export function exportParentSummonsPdf(summons: {
  letterNumber?: string | null;
  parentName: string;
  studentName: string;
  className: string;
  reason: string;
  meetingDate?: string | null;
  meetingTime?: string | null;
  meetingPlace?: string | null;
  signatoryName?: string | null;
  signatoryNip?: string | null;
}) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi SMAN 2 Buay Bahuga
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 18, topY: 10 });

  doc.setFontSize(10.5);
  doc.text(`Nomor   : ${summons.letterNumber || '[NOMOR SURAT RESMI]'}`, 20, afterKopY + 5);
  doc.text('Perihal : Panggilan Orang Tua / Wali Murid', 20, afterKopY + 11);
  doc.text(`Buay Bahuga, ${formatIndonesianDateOnly()}`, pageWidth - 70, afterKopY + 5);

  doc.text('Kepada Yth.', 20, afterKopY + 24);
  doc.setFont('helvetica', 'bold');
  doc.text(`Bapak/Ibu Orang Tua/Wali dari ${summons.studentName}`, 20, afterKopY + 30);
  doc.setFont('helvetica', 'normal');
  doc.text(`(${summons.parentName}) — di Tempat`, 20, afterKopY + 36);

  const body = `Dengan hormat,\n\nSehubungan dengan catatan kehadiran dan pembinaan peserta didik di SMAN 2 Buay Bahuga, kami mengundang Bapak/Ibu untuk hadir pada pertemuan koordinasi terkait:`;
  doc.text(doc.splitTextToSize(body, pageWidth - 40), 20, afterKopY + 48);

  autoTable(doc, {
    startY: afterKopY + 70,
    margin: { left: 20, right: 20 },
    theme: 'grid',
    head: [['Keterangan', 'Rincian']],
    body: [
      ['Nama Siswa', summons.studentName],
      ['Kelas', summons.className],
      ['Alasan Pemanggilan', summons.reason],
      ['Hari / Tanggal', summons.meetingDate || '[Diisi Petugas]'],
      ['Waktu', summons.meetingTime || '[Diisi Petugas]'],
      ['Tempat', summons.meetingPlace || 'Ruang BK / Wali Kelas SMAN 2 Buay Bahuga'],
    ],
    headStyles: { fillColor: [11, 37, 69] },
  });

  const finalY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 180;
  doc.text(
    doc.splitTextToSize(
      'Mengingat pentingnya hal tersebut demi kebaikan dan perkembangan belajar siswa, kami sangat mengharapkan kehadiran Bapak/Ibu tepat pada waktunya.',
      pageWidth - 40
    ),
    20,
    finalY + 12
  );

  doc.text('Hormat kami,', pageWidth - 75, finalY + 32);
  doc.text('Pejabat Penandatangan,', pageWidth - 75, finalY + 38);
  doc.setFont('helvetica', 'bold');
  doc.text(summons.signatoryName || '___________________________', pageWidth - 75, finalY + 60);
  doc.setFont('helvetica', 'normal');
  doc.text(`NIP. ${summons.signatoryNip || '____________________'}`, pageWidth - 75, finalY + 66);

  const fileName = `Surat_Panggilan_${summons.studentName.replace(/[^a-zA-Z0-9]+/g, '_')}.pdf`;
  publishExportedDocument({
    title: `Surat Panggilan Orang Tua — ${summons.studentName}`,
    subtitle: `Kelas ${summons.className}`,
    fileName,
    mimeType: 'application/pdf',
    blob: doc.output('blob'),
    summaryText: summons.reason,
  });
  doc.save(fileName);
}

export function exportLeavePermissionPdf(permit: {
  studentName: string;
  nisn?: string | null;
  className: string;
  purpose: string;
  destination: string;
  leaveDate: string;
  leaveTime: string;
  returnTime?: string | null;
  dutyTeacherName: string;
  notes?: string | null;
}) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi SMAN 2 Buay Bahuga
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 18, topY: 10 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('SURAT IZIN PULANG / MENINGGALKAN SEKOLAH', pageWidth / 2, afterKopY + 5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Tahun Ajaran ${SCHOOL_IDENTITY.defaultAcademicYear}`, pageWidth / 2, afterKopY + 11, { align: 'center' });

  doc.text(
    doc.splitTextToSize(
      'Yang bertanda tangan di bawah ini, Guru Piket SMAN 2 Buay Bahuga memberikan izin kepada peserta didik berikut untuk meninggalkan lingkungan sekolah:',
      pageWidth - 40,
    ),
    20,
    afterKopY + 21,
  );

  autoTable(doc, {
    startY: afterKopY + 34,
    margin: { left: 20, right: 20 },
    theme: 'grid',
    head: [['Data / Keterangan', 'Rincian']],
    body: [
      ['Nama Siswa', permit.studentName],
      ['NISN', permit.nisn || '-'],
      ['Kelas', permit.className],
      ['Hari / Tanggal', permit.leaveDate],
      ['Jam Keluar (Otomatis)', `${permit.leaveTime} WIB`],
      ['Estimasi Jam Kembali', permit.returnTime ? `${permit.returnTime} WIB` : 'Tidak kembali (pulang)'],
      ['Keperluan', permit.purpose],
      ['Tujuan', permit.destination],
      ['Guru Piket Pemberi Izin', permit.dutyTeacherName],
      ['Catatan Tambahan', permit.notes || '-'],
    ],
    headStyles: { fillColor: [11, 31, 58] },
    columnStyles: { 0: { cellWidth: 62, fontStyle: 'bold' } },
  });

  const finalY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 165;
  doc.setFontSize(9.5);
  doc.text(
    doc.splitTextToSize(
      'Demikian surat izin ini dibuat sebagai bukti fisik resmi yang wajib ditunjukkan kepada petugas keamanan/gerbang sekolah dan diserahkan kembali bila siswa kembali ke sekolah.',
      pageWidth - 40,
    ),
    20,
    finalY + 10,
  );

  const sigY = finalY + 26;
  doc.setFontSize(9.5);
  doc.text(`Buay Bahuga, ${permit.leaveDate}`, pageWidth - 78, sigY);
  doc.text('Siswa yang Bersangkutan,', 22, sigY + 8);
  doc.text('Satpam / Pos Gerbang,', pageWidth / 2 - 18, sigY + 8);
  doc.text('Guru Piket Pemberi Izin,', pageWidth - 78, sigY + 8);

  doc.setFont('helvetica', 'bold');
  doc.text(permit.studentName, 22, sigY + 30);
  doc.text('__________________', pageWidth / 2 - 18, sigY + 30);
  doc.text(permit.dutyTeacherName, pageWidth - 78, sigY + 30);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(`Kelas ${permit.className}`, 22, sigY + 35);
  doc.text(`Jam keluar: ${permit.leaveTime} WIB`, pageWidth / 2 - 18, sigY + 35);
  doc.text('Guru Piket SMAN 2 Buay Bahuga', pageWidth - 78, sigY + 35);

  const safeName = permit.studentName.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 40);
  const fileName = `Surat_Izin_Pulang_${safeName}_${permit.leaveDate}.pdf`;
  publishExportedDocument({
    title: `Surat Izin Pulang — ${permit.studentName}`,
    subtitle: `Kelas ${permit.className} · ${permit.leaveDate}`,
    fileName,
    mimeType: 'application/pdf',
    blob: doc.output('blob'),
    summaryText: `Keperluan: ${permit.purpose} (${permit.destination})`,
  });
  doc.save(fileName);
}

export function exportAgreementOrMinutesPdf(docData: {
  docTitle: string;
  studentName: string;
  nisn?: string | null;
  className: string;
  dateText: string;
  bodyText: string;
  dutyTeacherName: string;
  isAiAssisted?: boolean;
}) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi SMAN 2 Buay Bahuga
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 18, topY: 10 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(docData.docTitle.toUpperCase(), pageWidth / 2, afterKopY + 5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(
    `Siswa: ${docData.studentName} · Kelas ${docData.className} · NISN: ${docData.nisn || '-'}`,
    pageWidth / 2,
    afterKopY + 11,
    { align: 'center' },
  );

  let y = afterKopY + 19;
  if (docData.isAiAssisted) {
    doc.setFontSize(8.5);
    doc.setTextColor(120, 80, 0);
    doc.text('Catatan: Draf disusun dengan bantuan AI, telah diperiksa oleh Guru Piket/Pejabat berwenang.', 18, y);
    doc.setTextColor(0, 0, 0);
    y += 7;
  }

  doc.setFontSize(10);
  const lines = doc.splitTextToSize(docData.bodyText, pageWidth - 36);
  for (const line of lines) {
    if (y > 240) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, 18, y);
    y += 5.2;
  }

  if (y > 210) {
    doc.addPage();
    y = 24;
  } else {
    y += 12;
  }

  doc.setFontSize(9.5);
  doc.text(`Buay Bahuga, ${docData.dateText}`, pageWidth - 78, y);
  y += 8;
  doc.text('Orang Tua / Wali Murid,', 22, y);
  doc.text('Siswa yang Bersangkutan,', pageWidth / 2 - 18, y);
  doc.text('Guru Piket / Pembina,', pageWidth - 78, y);
  y += 22;
  doc.setFont('helvetica', 'bold');
  doc.text('____________________', 22, y);
  doc.text(docData.studentName, pageWidth / 2 - 18, y);
  doc.text(docData.dutyTeacherName, pageWidth - 78, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('Nama Jelas & Tanda Tangan', 22, y + 5);
  doc.text(`Kelas ${docData.className}`, pageWidth / 2 - 18, y + 5);
  doc.text('SMAN 2 Buay Bahuga', pageWidth - 78, y + 5);

  const safeName = docData.studentName.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 40);
  const fileName = `${docData.docTitle.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 28)}_${safeName}.pdf`;
  publishExportedDocument({
    title: `${docData.docTitle} — ${docData.studentName}`,
    subtitle: `Kelas ${docData.className} · ${docData.dateText}`,
    fileName,
    mimeType: 'application/pdf',
    blob: doc.output('blob'),
  });
  doc.save(fileName);
}
