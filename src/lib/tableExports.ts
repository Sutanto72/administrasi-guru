import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatIndonesianDateOnly } from './constants';
import { publishExportedDocument } from './exportShareBridge';
import { drawOfficialKopSuratPdf } from './kopSurat';

export function exportRowsToExcel(
  filename: string,
  sheetName: string,
  rows: Array<Record<string, string | number>>,
) {
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName.slice(0, 31));
  const outName = filename.endsWith('.xlsx') ? filename : `${filename}.xlsx`;
  const arrayBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  const blob = new Blob([arrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const handled = publishExportedDocument({
    title: sheetName,
    subtitle: `${rows.length} baris data`,
    fileName: outName,
    mimeType: blob.type,
    blob,
  });
  if (!handled) {
    XLSX.writeFile(wb, outName);
  }
}

export function exportTableToPdf(options: {
  filename: string;
  title: string;
  subtitle: string;
  head: string[];
  body: Array<Array<string | number>>;
  footerNote?: string;
}) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 14, topY: 7, compact: true });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(options.title, 14, afterKopY + 2);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`${options.subtitle} · Dicetak: ${formatIndonesianDateOnly()}`, 14, afterKopY + 7);

  autoTable(doc, {
    startY: afterKopY + 11,
    head: [options.head],
    body: options.body,
    styles: { fontSize: 8.5, cellPadding: 2.5 },
    headStyles: { fillColor: [11, 31, 58], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    margin: { left: 14, right: 14 },
  });

  if (options.footerNote) {
    const finalY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 180;
    doc.setFontSize(8.5);
    doc.setTextColor(100);
    doc.text(options.footerNote, 14, Math.min(finalY + 8, 198));
  }

  const outName = options.filename.endsWith('.pdf') ? options.filename : `${options.filename}.pdf`;
  const handled = publishExportedDocument({
    title: options.title,
    subtitle: options.subtitle,
    fileName: outName,
    mimeType: 'application/pdf',
    blob: doc.output('blob'),
  });
  if (!handled) {
    doc.save(outName);
  }
}

export function buildRowsExcelBlob(
  sheetName: string,
  rows: Array<Record<string, string | number>>,
): Blob {
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName.slice(0, 31));
  const arrayBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  return new Blob([arrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}

export function buildTablePdfBlob(options: {
  title: string;
  subtitle: string;
  head: string[];
  body: Array<Array<string | number>>;
  footerNote?: string;
}): Blob {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 14, topY: 7, compact: true });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(options.title, 14, afterKopY + 2);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`${options.subtitle} · Dicetak: ${formatIndonesianDateOnly()}`, 14, afterKopY + 7);

  autoTable(doc, {
    startY: afterKopY + 11,
    head: [options.head],
    body: options.body,
    styles: { fontSize: 8.5, cellPadding: 2.5 },
    headStyles: { fillColor: [11, 31, 58], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    margin: { left: 14, right: 14 },
  });

  if (options.footerNote) {
    const finalY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 180;
    doc.setFontSize(8.5);
    doc.setTextColor(100);
    doc.text(options.footerNote, 14, Math.min(finalY + 8, 198));
  }

  return doc.output('blob');
}

