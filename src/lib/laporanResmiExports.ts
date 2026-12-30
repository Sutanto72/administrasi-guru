import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  AlignmentType,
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
import { buildOfficialKopSuratWordTable, drawOfficialKopSuratPdf } from './kopSurat';
import { LOGO_SMAN2_DATA_URL } from './kopSuratAssets';
import {
  getTeacherByCode,
  OFFICIAL_GURU_PIKET_DUTIES,
  OFFICIAL_WALI_KELAS_DUTIES,
  type PembagianTugasState,
} from './pembagianTugasData';
import { TATIB_2026_META } from './tatib2026';

export interface LaporanWaliKelasData {
  className: string;
  academicYear: string;
  semester: string;
  teacherName: string;
  teacherNip: string;
  principalName: string;
  principalNip: string;
  wakaKesiswaanName: string;
  pembinaOsisName: string;
  studentCount: string;
  kataPengantar: string;
  latarBelakang: string;
  dasarHukum: string;
  tujuan: string;
  strategi: string;
  target: string;
  ketuaKelas: string;
  wakilKetuaKelas: string;
  sekretaris: string;
  bendahara: string;
  seksiBidang: string;
  programAwal: string;
  programHarian: string;
  programMingguan: string;
  programBulanan: string;
  programSemester: string;
  penutup: string;
}

export interface PiketPhotoItem {
  dutyIndex: number;
  label: string;
  dataUrl: string;
  name: string;
}

export interface LaporanGuruPiketData {
  title: string;
  academicYear: string;
  semester: string;
  periodLabel: string;
  coordinatorName: string;
  coordinatorNip: string;
  principalName: string;
  principalNip: string;
  skNumber: string;
  skDate: string;
  pendahuluan: string;
  tantangan: string;
  rencanaTindakLanjut: string;
  photos: PiketPhotoItem[];
}

export function buildLaporanWaliKelasPdfBlob(data: LaporanWaliKelasData): {
  blob: Blob;
  fileName: string;
} {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pw = doc.internal.pageSize.getWidth();

  // HALAMAN 1: COVER RESMI
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text('LAPORAN PROGRAM KERJA WALI KELAS', pw / 2, 42, { align: 'center' });
  doc.setFontSize(18);
  doc.text(`KELAS ${data.className.toUpperCase()}`, pw / 2, 52, { align: 'center' });
  doc.setFontSize(14);
  doc.text('SMAN 2 BUAY BAHUGA', pw / 2, 62, { align: 'center' });
  doc.setFontSize(12);
  doc.text(`TAHUN PELAJARAN ${data.academicYear}`, pw / 2, 71, { align: 'center' });

  doc.addImage(LOGO_SMAN2_DATA_URL, 'PNG', pw / 2 - 28, 92, 56, 57, 'cover_logo_walas', 'FAST');

  doc.setFontSize(12);
  doc.text(`WALI KELAS : ${data.teacherName.toUpperCase()}`, pw / 2, 178, { align: 'center' });
  if (data.teacherNip) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.text(`NIP. ${data.teacherNip}`, pw / 2, 185, { align: 'center' });
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.text('DINAS PENDIDIKAN DAN KEBUDAYAAN', pw / 2, 248, { align: 'center' });
  doc.text('PROVINSI LAMPUNG', pw / 2, 256, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('Kecamatan Buay Bahuga, Kabupaten Way Kanan', pw / 2, 264, { align: 'center' });

  // Helper add section page with official Kop Surat
  const writeParagraphs = (text: string, startY: number, left = 18, width = pw - 36): number => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    let y = startY;
    for (const block of text.split(/\r?\n/)) {
      const wrapped = doc.splitTextToSize(block || ' ', width);
      for (const line of wrapped) {
        if (y > 272) {
          doc.addPage();
          y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9.8);
        }
        doc.text(line, left, y);
        y += 4.9;
      }
      y += 1.5;
    }
    return y;
  };

  // HALAMAN 2: KATA PENGANTAR & DAFTAR ISI
  doc.addPage();
  let y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.text('KATA PENGANTAR', pw / 2, y, { align: 'center' });
  y = writeParagraphs(data.kataPengantar, y + 8);
  y += 6;
  doc.text(`Buay Bahuga, ${formatIndonesianDateOnly()}`, pw - 78, Math.min(y, 245));
  doc.text('Wali Kelas,', pw - 78, Math.min(y + 5, 250));
  doc.setFont('helvetica', 'bold');
  doc.text(data.teacherName, pw - 78, Math.min(y + 22, 267));
  doc.setFont('helvetica', 'normal');
  doc.text(`NIP. ${data.teacherNip || '____________________'}`, pw - 78, Math.min(y + 27, 272));

  // HALAMAN 3: BAB I PENDAHULUAN
  doc.addPage();
  y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('BAB I', pw / 2, y, { align: 'center' });
  doc.text('PENDAHULUAN', pw / 2, y + 6, { align: 'center' });
  y += 14;

  const bab1: Array<[string, string]> = [
    ['1. Latar Belakang', data.latarBelakang],
    ['2. Dasar Hukum', data.dasarHukum],
    ['3. Maksud dan Tujuan', data.tujuan],
    ['4. Strategi Pencapaian', data.strategi],
    ['5. Target Pencapaian', data.target],
  ];
  for (const [heading, content] of bab1) {
    if (y > 255) {
      doc.addPage();
      y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text(heading, 18, y);
    y = writeParagraphs(content, y + 5.5);
    y += 3;
  }

  // HALAMAN 4: BAB II PENGORGANISASIAN KELAS
  doc.addPage();
  y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('BAB II', pw / 2, y, { align: 'center' });
  doc.text('PENGORGANISASIAN KELAS', pw / 2, y + 6, { align: 'center' });
  y += 12;

  autoTable(doc, {
    startY: y,
    margin: { left: 18, right: 18 },
    head: [['Jabatan / Struktur', 'Nama']],
    body: [
      ['Kepala Sekolah', data.principalName],
      ['Wakasek Bidang Kesiswaan', data.wakaKesiswaanName],
      ['Pembina OSIS', data.pembinaOsisName || '-'],
      [`Wali Kelas ${data.className}`, data.teacherName],
      ['Jumlah Peserta Didik', data.studentCount || '-'],
      ['Ketua Kelas', data.ketuaKelas || '-'],
      ['Wakil Ketua Kelas', data.wakilKetuaKelas || '-'],
      ['Sekretaris', data.sekretaris || '-'],
      ['Bendahara', data.bendahara || '-'],
    ],
    headStyles: { fillColor: [11, 31, 58] },
    styles: { fontSize: 9, cellPadding: 2 },
  });

  y = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 120) + 7;
  if (data.seksiBidang.trim()) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('Seksi Bidang Kepengurusan Kelas:', 18, y);
    y = writeParagraphs(data.seksiBidang, y + 5);
  }

  y += 4;
  if (y > 235) {
    doc.addPage();
    y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
  }
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('Rincian Tugas Wali Kelas:', 18, y);
  y = writeParagraphs(
    OFFICIAL_WALI_KELAS_DUTIES.map((d, idx) => `${idx + 1}. ${d}`).join('\n'),
    y + 5.5,
  );

  // HALAMAN 5: BAB III PROGRAM KERJA & BAB IV PENUTUP
  doc.addPage();
  y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('BAB III', pw / 2, y, { align: 'center' });
  doc.text('PROGRAM KERJA WALI KELAS', pw / 2, y + 6, { align: 'center' });
  y += 12;

  autoTable(doc, {
    startY: y,
    margin: { left: 18, right: 18 },
    head: [['Kelompok Program', 'Uraian Kegiatan']],
    body: [
      ['A. Kegiatan Awal', data.programAwal],
      ['B.1 Program Harian', data.programHarian],
      ['B.2 Program Mingguan', data.programMingguan],
      ['B.3 Program Bulanan', data.programBulanan],
      ['B.4 Program Semester / Tahunan', data.programSemester],
    ],
    headStyles: { fillColor: [11, 31, 58] },
    styles: { fontSize: 8.8, cellPadding: 2.2, valign: 'top' },
    columnStyles: { 0: { cellWidth: 48, fontStyle: 'bold' } },
  });

  y = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 140) + 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('BAB IV PENUTUP', pw / 2, y, { align: 'center' });
  y = writeParagraphs(data.penutup, y + 7);

  if (y > 225) {
    doc.addPage();
    y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 10;
  } else {
    y += 10;
  }
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.8);
  doc.text('Mengetahui,', 22, y);
  doc.text(`Buay Bahuga, ${formatIndonesianDateOnly()}`, pw - 82, y);
  doc.text('Kepala SMAN 2 Buay Bahuga', 22, y + 5);
  doc.text(`Wali Kelas ${data.className}`, pw - 82, y + 5);
  doc.setFont('helvetica', 'bold');
  doc.text(data.principalName, 22, y + 24);
  doc.text(data.teacherName, pw - 82, y + 24);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.text(`NIP. ${data.principalNip}`, 22, y + 29);
  doc.text(`NIP. ${data.teacherNip || '____________________'}`, pw - 82, y + 29);

  const fileName = `Laporan_Wali_Kelas_${data.className.replace(/[^a-zA-Z0-9]+/g, '_')}_${data.academicYear.replace(/\//g, '-')}.pdf`;
  return { blob: doc.output('blob'), fileName };
}

export function exportLaporanWaliKelasPdf(data: LaporanWaliKelasData) {
  const { blob, fileName } = buildLaporanWaliKelasPdfBlob(data);
  const handled = publishExportedDocument({
    title: `Laporan Wali Kelas ${data.className}`,
    subtitle: `${data.teacherName} · TP ${data.academicYear}`,
    fileName,
    mimeType: 'application/pdf',
    blob,
  });
  if (!handled) {
    saveAs(blob, fileName);
  }
}

export async function buildLaporanWaliKelasWordBlob(data: LaporanWaliKelasData): Promise<{
  blob: Blob;
  fileName: string;
}> {
  const para = (text: string, opts?: { bold?: boolean; size?: number; after?: number; center?: boolean }) =>
    new Paragraph({
      alignment: opts?.center ? AlignmentType.CENTER : AlignmentType.LEFT,
      spacing: { after: opts?.after ?? 90 },
      children: [new TextRun({ text, bold: opts?.bold, size: opts?.size ?? 20 })],
    });

  const blocks = (text: string) =>
    text.split(/\r?\n/).map((line) => para(line, { size: 20, after: 60 }));

  const doc = new Document({
    sections: [
      {
        children: [
          buildOfficialKopSuratWordTable(),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { before: 220, after: 40 },
            children: [
              new TextRun({ text: `LAPORAN PROGRAM KERJA WALI KELAS ${data.className}`, bold: true, color: '0B1F3A' }),
            ],
          }),
          para(`Tahun Pelajaran ${data.academicYear} · Semester ${data.semester} · Wali Kelas: ${data.teacherName}`, {
            center: true,
            size: 19,
            after: 200,
          }),
          para('KATA PENGANTAR', { bold: true, size: 22, center: true }),
          ...blocks(data.kataPengantar),
          para('BAB I PENDAHULUAN', { bold: true, size: 22, center: true }),
          para('1. Latar Belakang', { bold: true }),
          ...blocks(data.latarBelakang),
          para('2. Dasar Hukum', { bold: true }),
          ...blocks(data.dasarHukum),
          para('3. Maksud dan Tujuan', { bold: true }),
          ...blocks(data.tujuan),
          para('4. Strategi Pencapaian', { bold: true }),
          ...blocks(data.strategi),
          para('5. Target Pencapaian', { bold: true }),
          ...blocks(data.target),
          para('BAB II PENGORGANISASIAN KELAS', { bold: true, size: 22, center: true }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              ['Kepala Sekolah', data.principalName],
              ['Wakasek Bidang Kesiswaan', data.wakaKesiswaanName],
              [`Wali Kelas ${data.className}`, data.teacherName],
              ['Ketua Kelas', data.ketuaKelas || '-'],
              ['Wakil Ketua Kelas', data.wakilKetuaKelas || '-'],
              ['Sekretaris', data.sekretaris || '-'],
              ['Bendahara', data.bendahara || '-'],
            ].map(
              ([k, v]) =>
                new TableRow({
                  children: [
                    new TableCell({ width: { size: 40, type: WidthType.PERCENTAGE }, children: [para(k, { bold: true, after: 20 })] }),
                    new TableCell({ width: { size: 60, type: WidthType.PERCENTAGE }, children: [para(v, { after: 20 })] }),
                  ],
                }),
            ),
          }),
          para('Seksi Bidang:', { bold: true }),
          ...blocks(data.seksiBidang || '-'),
          para('Rincian Tugas Wali Kelas:', { bold: true }),
          ...OFFICIAL_WALI_KELAS_DUTIES.map((d, i) => para(`${i + 1}. ${d}`, { size: 19, after: 40 })),
          para('BAB III PROGRAM KERJA WALI KELAS', { bold: true, size: 22, center: true }),
          para('A. Kegiatan Awal', { bold: true }),
          ...blocks(data.programAwal),
          para('B.1 Program Harian', { bold: true }),
          ...blocks(data.programHarian),
          para('B.2 Program Mingguan', { bold: true }),
          ...blocks(data.programMingguan),
          para('B.3 Program Bulanan', { bold: true }),
          ...blocks(data.programBulanan),
          para('B.4 Program Semester / Tahunan', { bold: true }),
          ...blocks(data.programSemester),
          para('BAB IV PENUTUP', { bold: true, size: 22, center: true }),
          ...blocks(data.penutup),
          para(`Buay Bahuga, ${formatIndonesianDateOnly()}`, { after: 40 }),
          para(`Mengetahui Kepala Sekolah: ${data.principalName} (NIP. ${data.principalNip})`),
          para(`Wali Kelas ${data.className}: ${data.teacherName} (NIP. ${data.teacherNip || '-'})`, { bold: true }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `Laporan_Wali_Kelas_${data.className.replace(/[^a-zA-Z0-9]+/g, '_')}_${data.academicYear.replace(/\//g, '-')}.docx`;
  return { blob, fileName };
}

export async function exportLaporanWaliKelasWord(data: LaporanWaliKelasData) {
  const { blob, fileName } = await buildLaporanWaliKelasWordBlob(data);
  const handled = publishExportedDocument({
    title: `Laporan Wali Kelas ${data.className}`,
    subtitle: `${data.teacherName} · Word`,
    fileName,
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    blob,
  });
  if (!handled) {
    saveAs(blob, fileName);
  }
}

// =============================================================================
// LAPORAN GURU PIKET (PDF & WORD) — Sesuai Laporan_Guru_Piket_compressed.pdf
// =============================================================================
export function buildLaporanGuruPiketPdfBlob(
  data: LaporanGuruPiketData,
  tugasState: PembagianTugasState,
): { blob: Blob; fileName: string } {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pw = doc.internal.pageSize.getWidth();

  // HALAMAN 1: COVER RESMI
  doc.setFillColor(11, 31, 58);
  doc.rect(0, 0, pw, 22, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('PEMERINTAH PROVINSI LAMPUNG · SMA NEGERI 2 BUAY BAHUGA', pw / 2, 13.5, { align: 'center' });
  doc.setTextColor(0, 0, 0);

  doc.addImage(LOGO_SMAN2_DATA_URL, 'PNG', pw / 2 - 28, 52, 56, 57, 'cover_logo_piket', 'FAST');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(data.title.toUpperCase(), pw / 2, 135, { align: 'center' });
  doc.setFontSize(15);
  doc.text('SMAN 2 BUAY BAHUGA', pw / 2, 146, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.text(`${data.periodLabel} · Tahun Pelajaran ${data.academicYear}`, pw / 2, 155, { align: 'center' });

  doc.setFontSize(10.5);
  doc.setTextColor(55, 65, 81);
  doc.text('Menjaga ketertiban, keamanan, kerapihan, dan keharmonisan di lingkungan sekolah.', pw / 2, 178, {
    align: 'center',
  });
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'bold');
  doc.text(`Koordinator / Penyusun: ${data.coordinatorName}`, pw / 2, 232, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`NIP. ${data.coordinatorNip || '____________________'}`, pw / 2, 239, { align: 'center' });

  const writeText = (text: string, startY: number): number => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    let y = startY;
    for (const block of text.split(/\r?\n/)) {
      const wrapped = doc.splitTextToSize(block || ' ', pw - 34);
      for (const line of wrapped) {
        if (y > 270) {
          doc.addPage();
          y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9.8);
        }
        doc.text(line, 17, y);
        y += 5;
      }
      y += 1.5;
    }
    return y;
  };

  // HALAMAN 2: PENDAHULUAN & 8 TUGAS GURU PIKET
  doc.addPage();
  let y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.text('PENDAHULUAN', pw / 2, y, { align: 'center' });
  y = writeText(data.pendahuluan, y + 8) + 8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('TUGAS GURU PIKET', pw / 2, y, { align: 'center' });
  y = writeText(
    OFFICIAL_GURU_PIKET_DUTIES.map((d, i) => `${i + 1}. ${d}`).join('\n'),
    y + 7,
  );

  // HALAMAN FOTO DOKUMENTASI (2 foto per halaman)
  if (data.photos.length > 0) {
    for (let i = 0; i < data.photos.length; i += 2) {
      doc.addPage();
      let py = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11.5);
      doc.text('PELAKSANAAN TUGAS GURU PIKET (DOKUMENTASI FOTO)', pw / 2, py, { align: 'center' });
      py += 7;
      for (const photo of data.photos.slice(i, i + 2)) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.text(photo.label, 18, py);
        py += 3;
        try {
          const fmt = photo.dataUrl.includes('image/png') ? 'PNG' : 'JPEG';
          doc.addImage(photo.dataUrl, fmt, 18, py, pw - 36, 92, undefined, 'FAST');
        } catch {
          doc.setFont('helvetica', 'normal');
          doc.text('(Foto tidak dapat disematkan)', 18, py + 15);
        }
        py += 102;
      }
    }
  }

  // HALAMAN TANTANGAN & TINDAK LANJUT
  doc.addPage();
  y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('TANTANGAN DAN RENCANA TINDAK LANJUT', pw / 2, y, { align: 'center' });
  y += 10;
  doc.setFontSize(10.5);
  doc.text('Tantangan dalam Pelaksanaan Tugas:', 17, y);
  y = writeText(data.tantangan, y + 6) + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('Rencana Tindak Lanjut:', 17, y);
  y = writeText(data.rencanaTindakLanjut, y + 6);

  // HALAMAN LAMPIRAN SK & DAFTAR PETUGAS GURU PIKET (otomatis dari Waka Kurikulum!)
  doc.addPage();
  y = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 9 }) + 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('DAFTAR PETUGAS GURU PIKET SMAN 2 BUAY BAHUGA', pw / 2, y, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.text(
    `SK Kepala Sekolah Nomor: ${data.skNumber || '[NOMOR SK]'} · Tanggal: ${data.skDate || formatIndonesianDateOnly()}`,
    pw / 2,
    y + 5.5,
    { align: 'center' },
  );

  autoTable(doc, {
    startY: y + 9,
    margin: { left: 15, right: 15 },
    head: [['No', 'Hari', 'Nama Petugas Guru Piket', 'Ringkasan Tugas']],
    body: tugasState.piketAssignments.map((p, idx) => [
      idx + 1,
      p.day.toUpperCase(),
      p.teacherCodes
        .map((c, i) => {
          const t = getTeacherByCode(tugasState.teachers, c);
          return `${i + 1}. ${t ? t.name : `Kode ${c}`}`;
        })
        .join('\n'),
      OFFICIAL_GURU_PIKET_DUTIES.map((d, i) => `${i + 1}. ${d}`).join('\n'),
    ]),
    headStyles: { fillColor: [11, 31, 58] },
    styles: { fontSize: 6.7, cellPadding: 1.6, valign: 'top' },
    columnStyles: {
      0: { cellWidth: 7, halign: 'center' },
      1: { cellWidth: 18, fontStyle: 'bold' },
      2: { cellWidth: 62 },
      3: { cellWidth: 93 },
    },
  });

  const sigY = Math.min(
    ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 225) + 7,
    252,
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Mengetahui,', 22, sigY);
  doc.text(`Buay Bahuga, ${formatIndonesianDateOnly()}`, pw - 78, sigY);
  doc.text('Kepala SMAN 2 Buay Bahuga', 22, sigY + 4.5);
  doc.text('Koordinator Guru Piket', pw - 78, sigY + 4.5);
  doc.setFont('helvetica', 'bold');
  doc.text(data.principalName || TATIB_2026_META.principalName, 22, sigY + 20);
  doc.text(data.coordinatorName, pw - 78, sigY + 20);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.text(`NIP. ${data.principalNip || TATIB_2026_META.principalNip}`, 22, sigY + 24.5);
  doc.text(`NIP. ${data.coordinatorNip || '____________________'}`, pw - 78, sigY + 24.5);

  const fileName = `Laporan_Guru_Piket_${data.periodLabel.replace(/[^a-zA-Z0-9]+/g, '_')}_${data.academicYear.replace(/\//g, '-')}.pdf`;
  return { blob: doc.output('blob'), fileName };
}

export function exportLaporanGuruPiketPdf(data: LaporanGuruPiketData, tugasState: PembagianTugasState) {
  const { blob, fileName } = buildLaporanGuruPiketPdfBlob(data, tugasState);
  const handled = publishExportedDocument({
    title: `${data.title} — ${data.periodLabel}`,
    subtitle: `${data.coordinatorName} · TP ${data.academicYear}`,
    fileName,
    mimeType: 'application/pdf',
    blob,
  });
  if (!handled) {
    saveAs(blob, fileName);
  }
}

export async function buildLaporanGuruPiketWordBlob(
  data: LaporanGuruPiketData,
  tugasState: PembagianTugasState,
): Promise<{ blob: Blob; fileName: string }> {
  const p = (text: string, opts?: { bold?: boolean; size?: number; after?: number; center?: boolean }) =>
    new Paragraph({
      alignment: opts?.center ? AlignmentType.CENTER : AlignmentType.LEFT,
      spacing: { after: opts?.after ?? 80 },
      children: [new TextRun({ text, bold: opts?.bold, size: opts?.size ?? 20 })],
    });

  const doc = new Document({
    sections: [
      {
        children: [
          buildOfficialKopSuratWordTable(),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { before: 200, after: 40 },
            children: [new TextRun({ text: data.title.toUpperCase(), bold: true, color: '0B1F3A' })],
          }),
          p(`${data.periodLabel} · Tahun Pelajaran ${data.academicYear}`, { center: true, size: 19, after: 180 }),
          p('PENDAHULUAN', { bold: true, size: 22, center: true }),
          ...data.pendahuluan.split(/\r?\n/).map((line) => p(line, { size: 20, after: 60 })),
          p('TUGAS GURU PIKET', { bold: true, size: 22, center: true }),
          ...OFFICIAL_GURU_PIKET_DUTIES.map((d, i) => p(`${i + 1}. ${d}`, { size: 19, after: 40 })),
          p('TANTANGAN DAN RENCANA TINDAK LANJUT', { bold: true, size: 22, center: true }),
          p('Tantangan:', { bold: true }),
          ...data.tantangan.split(/\r?\n/).map((line) => p(line, { size: 20, after: 50 })),
          p('Rencana Tindak Lanjut:', { bold: true }),
          ...data.rencanaTindakLanjut.split(/\r?\n/).map((line) => p(line, { size: 20, after: 50 })),
          p('LAMPIRAN DAFTAR PETUGAS GURU PIKET (OTOMATIS DARI WAKA KURIKULUM)', { bold: true, size: 21, center: true }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: ['Hari', 'Daftar Petugas Piket'].map(
                  (h) =>
                    new TableCell({
                      shading: { fill: '0B1F3A' },
                      children: [
                        new Paragraph({
                          children: [new TextRun({ text: h, bold: true, color: 'FFFFFF', size: 19 })],
                        }),
                      ],
                    }),
                ),
              }),
              ...tugasState.piketAssignments.map(
                (item) =>
                  new TableRow({
                    children: [
                      new TableCell({ width: { size: 22, type: WidthType.PERCENTAGE }, children: [p(item.day, { bold: true, after: 20 })] }),
                      new TableCell({
                        width: { size: 78, type: WidthType.PERCENTAGE },
                        children: [
                          p(
                            item.teacherCodes
                              .map((c, idx) => `${idx + 1}. ${getTeacherByCode(tugasState.teachers, c)?.name || `Kode ${c}`}`)
                              .join('; '),
                            { size: 18, after: 20 },
                          ),
                        ],
                      }),
                    ],
                  }),
              ),
            ],
          }),
          p(`Mengetahui Kepala Sekolah: ${data.principalName} (NIP. ${data.principalNip})`, { after: 30 }),
          p(`Koordinator Guru Piket: ${data.coordinatorName} (NIP. ${data.coordinatorNip || '-'})`, { bold: true }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `Laporan_Guru_Piket_${data.periodLabel.replace(/[^a-zA-Z0-9]+/g, '_')}_${data.academicYear.replace(/\//g, '-')}.docx`;
  return { blob, fileName };
}

export async function exportLaporanGuruPiketWord(data: LaporanGuruPiketData, tugasState: PembagianTugasState) {
  const { blob, fileName } = await buildLaporanGuruPiketWordBlob(data, tugasState);
  const handled = publishExportedDocument({
    title: `${data.title} — ${data.periodLabel}`,
    subtitle: `${data.coordinatorName} · Word`,
    fileName,
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    blob,
  });
  if (!handled) {
    saveAs(blob, fileName);
  }
}

export function getDefaultWaliKelasName(state: PembagianTugasState, className: string): {
  name: string;
  nip: string;
} {
  const homeroom = state.homeroomAssignments.find((h) => h.className === className);
  const t = getTeacherByCode(state.teachers, homeroom?.teacherCode || null);
  return { name: t?.name || SCHOOL_IDENTITY.initiatorName, nip: t?.nip || '' };
}
