import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatIndonesianDateOnly, SCHOOL_IDENTITY } from './constants';
import { ESCALATION_STEPS, getEscalationStatus, TATIB_2026_META } from './tatib2026';
import { publishExportedDocument } from './exportShareBridge';
import { drawOfficialKopSuratPdf } from './kopSurat';

export interface KartuKendaliPointRow {
  record_date: string;
  category: 'Pelanggaran' | 'Prestasi';
  title: string;
  points: number;
  follow_up?: string | null;
  recorded_by_name?: string | null;
  description?: string | null;
}

/**
 * Cetak Kartu Kendali Pelanggaran Siswa resmi sesuai format dokumen
 * SMAN 2 Buay Bahuga TP. 2026–2027 (Halaman 1 TATIB_2026_3726c16e.pdf)
 */
export function exportKartuKendaliPdf(params: {
  studentName: string;
  className: string;
  nisn?: string | null;
  waliKelas?: string | null;
  records: KartuKendaliPointRow[];
}) {
  const { studentName, className, nisn, waliKelas, records } = params;
  const violations = records
    .filter((r) => r.category === 'Pelanggaran')
    .sort((a, b) => a.record_date.localeCompare(b.record_date));
  const totalViolationPoints = violations.reduce((sum, r) => sum + Number(r.points || 0), 0);
  const esc = getEscalationStatus(totalViolationPoints);

  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'landscape' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi di bagian atas halaman
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 12, topY: 6, compact: true });

  // Kolom Kiri: Kartu Kendali Pelanggaran Siswa
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('KARTU KENDALI PELANGGARAN SISWA', 88, afterKopY + 1.5, { align: 'center' });
  doc.setFontSize(8.5);
  doc.text(`${TATIB_2026_META.academicYear}`, 88, afterKopY + 6, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`NAMA SISWA`, 12, afterKopY + 11.5);
  doc.text(`: ${studentName}`, 38, afterKopY + 11.5);
  doc.text(`KELAS`, 12, afterKopY + 15.5);
  doc.text(`: ${className}`, 38, afterKopY + 15.5);
  doc.text(`NISN`, 12, afterKopY + 19.5);
  doc.text(`: ${nisn || '-'}`, 38, afterKopY + 19.5);
  doc.text(`WALI KELAS / PA`, 12, afterKopY + 23.5);
  doc.text(`: ${waliKelas || '.................................'}`, 38, afterKopY + 23.5);

  const tableRows: Array<Array<string | number>> = [];
  for (let i = 0; i < 20; i++) {
    const rec = violations[i];
    tableRows.push(
      rec
        ? [
            i + 1,
            rec.record_date,
            rec.title,
            rec.points,
            rec.follow_up || '-',
            rec.recorded_by_name || '-',
            rec.description || '',
          ]
        : [i + 1, '', '', '', '', '', ''],
    );
  }

  autoTable(doc, {
    startY: afterKopY + 26.5,
    margin: { left: 12, right: pageWidth - 166 },
    head: [['No', 'Hari/Tgl', 'Jenis Pelanggaran', 'Point', 'Penanganan', 'TTD/Petugas', 'Ket']],
    body: tableRows,
    theme: 'grid',
    styles: {
      fontSize: 6.2,
      cellPadding: 1.1,
      textColor: [20, 20, 20],
      lineColor: [60, 60, 60],
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: [235, 240, 248],
      textColor: [15, 23, 42],
      fontStyle: 'bold',
      halign: 'center',
    },
    columnStyles: {
      0: { cellWidth: 7, halign: 'center' },
      1: { cellWidth: 16, halign: 'center' },
      2: { cellWidth: 50 },
      3: { cellWidth: 10, halign: 'center' },
      4: { cellWidth: 32 },
      5: { cellWidth: 22 },
      6: { cellWidth: 17 },
    },
  });

  const leftFooterY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 180;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.text(`Total Poin Pelanggaran: ${totalViolationPoints} poin`, 12, Math.min(leftFooterY + 5, 198));
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(`Status Pembinaan Aktif: ${esc.statusLabel}`, 12, Math.min(leftFooterY + 9.5, 203));

  // Kolom Kanan: Langkah-Langkah Pembinaan Resmi
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('LANGKAH – LANGKAH PEMBINAAN', 228, afterKopY + 1.5, { align: 'center' });

  const escRows = ESCALATION_STEPS.map((s) => [
    s.callLabel.replace(' (Rapat dewan guru', '\n(Rapat dewan guru'),
    s.threshold,
    s.handlerLabel,
    s.actionText,
  ]);

  autoTable(doc, {
    startY: afterKopY + 5,
    margin: { left: 172, right: 12 },
    head: [['Tahapan', 'Poin', 'Pembina', 'Tindakan']],
    body: escRows,
    theme: 'grid',
    styles: {
      fontSize: 5.9,
      cellPadding: 1.0,
      textColor: [20, 20, 20],
      lineColor: [60, 60, 60],
      lineWidth: 0.2,
      valign: 'middle',
    },
    headStyles: {
      fillColor: [235, 240, 248],
      textColor: [15, 23, 42],
      fontStyle: 'bold',
      halign: 'center',
    },
    columnStyles: {
      0: { cellWidth: 27 },
      1: { cellWidth: 10, halign: 'center', fontStyle: 'bold' },
      2: { cellWidth: 27 },
      3: { cellWidth: 49 },
    },
    didParseCell(data) {
      if (data.section === 'body' && esc.step) {
        const stepThreshold = ESCALATION_STEPS[data.row.index]?.threshold;
        if (stepThreshold === esc.step.threshold) {
          data.cell.styles.fillColor = [254, 243, 199];
          data.cell.styles.fontStyle = 'bold';
        }
      }
    },
  });

  const rightEndY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 160;
  const sigY = Math.min(rightEndY + 5.5, 176);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('Mengetahui,', 176, sigY);
  doc.text(TATIB_2026_META.issuedLocationDate, 236, sigY);
  doc.text('Kepala SMAN 2 Buay Bahuga', 176, sigY + 4.5);
  doc.text('Kesiswaan', 236, sigY + 4.5);

  doc.setFont('helvetica', 'bold');
  doc.text(TATIB_2026_META.principalName, 176, sigY + 20);
  doc.text(TATIB_2026_META.kesiswaanName, 236, sigY + 20);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.text(`NIP. ${TATIB_2026_META.principalNip}`, 176, sigY + 24);
  doc.text(`NIP. ${TATIB_2026_META.kesiswaanNip}`, 236, sigY + 24);

  const safeName = studentName.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 32);
  const fileName = `kartu_kendali_${safeName}_sman2bb.pdf`;
  const handled = publishExportedDocument({
    title: `Kartu Kendali Pelanggaran — ${studentName}`,
    subtitle: `Kelas ${className} · Total ${totalViolationPoints} poin`,
    fileName,
    mimeType: 'application/pdf',
    blob: doc.output('blob'),
    summaryText: `Status Pembinaan: ${esc.statusLabel}`,
  });
  if (!handled) {
    doc.save(fileName);
  }
}

/**
 * Cetak Surat Panggilan Orang Tua / Peringatan (SP I / II / III / Pengembalian)
 * otomatis berdasarkan tahapan resmi Proses 1–5.
 */
export function exportSuratPembinaanPdf(params: {
  studentName: string;
  className: string;
  nisn?: string | null;
  totalViolationPoints: number;
  meetingDate?: string | null;
  notes?: string | null;
}) {
  const { studentName, className, nisn, totalViolationPoints, meetingDate, notes } = params;
  const esc = getEscalationStatus(totalViolationPoints);
  const step = esc.step;
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Kop Surat Resmi SMAN 2 Buay Bahuga
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 10 });

  const suratHeading =
    step?.warningLevel === 'SP I'
      ? 'SURAT PANGGILAN ORANG TUA & PERINGATAN I'
      : step?.warningLevel === 'SP II'
        ? 'SURAT PANGGILAN ORANG TUA & PERINGATAN II'
        : step?.warningLevel === 'SP III'
          ? 'SURAT PERINGATAN KE III (RAPAT DEWAN GURU)'
          : step?.warningLevel === 'Dikembalikan'
            ? 'SURAT KEPUTUSAN PENGEMBALIAN SISWA KEPADA ORANG TUA'
            : 'SURAT PANGGILAN PEMBINAAN SISWA';

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.text(suratHeading, pageWidth / 2, afterKopY + 4, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('Nomor: [NOMOR SURAT] / SMAN2BB / [BULAN] / ' + new Date().getFullYear(), pageWidth / 2, afterKopY + 10, {
    align: 'center',
  });

  let y = afterKopY + 22;
  doc.setFontSize(10.5);
  doc.text('Kepada Yth.', 20, y);
  y += 6;
  doc.text('Orang Tua / Wali Peserta Didik', 20, y);
  y += 6;
  doc.text('di Tempat', 20, y);
  y += 10;

  doc.text('Dengan hormat,', 20, y);
  y += 7;

  const opening = `Berdasarkan catatan Kartu Kendali Pelanggaran Siswa ${SCHOOL_IDENTITY.schoolName} Tahun Pelajaran ${SCHOOL_IDENTITY.defaultAcademicYear}, kami menginformasikan bahwa peserta didik berikut telah mencapai tahapan pembinaan sekolah:`;
  const openLines = doc.splitTextToSize(opening, pageWidth - 40);
  doc.text(openLines, 20, y);
  y += openLines.length * 5.5 + 5;

  const details = [
    ['Nama Peserta Didik', studentName],
    ['Kelas / NISN', `${className} / ${nisn || '-'}`],
    ['Akumulasi Poin Pelanggaran', `${totalViolationPoints} poin`],
    ['Tahapan Pembinaan', step ? `${step.prosesLabel} — ${step.callLabel}` : 'Terpantau'],
    ['Unit Pembina', step ? step.handlerLabel : 'Wali Kelas'],
    ['Tindakan / Sanksi Resmi', step ? step.actionText : 'Pembinaan lisan dan tertulis'],
    ['Jadwal Pertemuan / Rapat', meetingDate || '[Tentukan tanggal & jam hadir]'],
  ];

  autoTable(doc, {
    startY: y,
    margin: { left: 20, right: 20 },
    body: details,
    theme: 'plain',
    styles: { fontSize: 10, cellPadding: 2 },
    columnStyles: {
      0: { cellWidth: 58, fontStyle: 'bold' },
      1: { cellWidth: pageWidth - 98 },
    },
  });

  y = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || y + 40) + 7;

  if (notes) {
    const noteLines = doc.splitTextToSize(`Catatan Tambahan / Hasil Pembinaan: ${notes}`, pageWidth - 40);
    doc.text(noteLines, 20, y);
    y += noteLines.length * 5.5 + 5;
  }

  const closing =
    'Demikian pemberitahuan ini disampaikan. Kehadiran dan kerja sama Bapak/Ibu sangat kami harapkan demi kelancaran pembinaan karakter peserta didik. Atas perhatiannya diucapkan terima kasih.';
  const closeLines = doc.splitTextToSize(closing, pageWidth - 40);
  doc.text(closeLines, 20, y);
  y += closeLines.length * 5.5 + 14;

  const dateText = formatIndonesianDateOnly();
  doc.text(`Buay Bahuga, ${dateText}`, pageWidth - 82, y);
  y += 6;
  doc.text('Mengetahui,', 22, y);
  doc.text('Kesiswaan,', pageWidth - 82, y);
  y += 5;
  doc.text('Kepala Sekolah,', 22, y);
  y += 22;
  doc.setFont('helvetica', 'bold');
  doc.text(TATIB_2026_META.principalName, 22, y);
  doc.text(TATIB_2026_META.kesiswaanName, pageWidth - 82, y);
  doc.setFont('helvetica', 'normal');
  y += 5;
  doc.text(`NIP. ${TATIB_2026_META.principalNip}`, 22, y);
  doc.text(`NIP. ${TATIB_2026_META.kesiswaanNip}`, pageWidth - 82, y);

  const safeName = studentName.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 32);
  const fileName = `surat_pembinaan_${safeName}_sman2bb.pdf`;
  const handled = publishExportedDocument({
    title: `${suratHeading} — ${studentName}`,
    subtitle: `Kelas ${className} · Total ${totalViolationPoints} poin`,
    fileName,
    mimeType: 'application/pdf',
    blob: doc.output('blob'),
    summaryText: step ? `${step.prosesLabel} — ${step.callLabel} (${step.handlerLabel})` : 'Pembinaan Siswa',
  });
  if (!handled) {
    doc.save(fileName);
  }
}
