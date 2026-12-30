import * as XLSX from 'xlsx';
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
import {
  DAYS_LIST,
  getTeacherByCode,
  JADWAL_CLASSES,
  SUBJECT_CODES,
  summarizeTeachersFromState,
  type DayKey,
  type PembagianTugasState,
} from './pembagianTugasData';
import { TATIB_2026_META } from './tatib2026';

export function buildJadwalMasterPdfBlob(state: PembagianTugasState): {
  blob: Blob;
  fileName: string;
} {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const modeLabel = state.activeScheduleMode === 'ramadhan' ? ' (JADWAL KHUSUS RAMADHAN)' : '';
  const times = state.activeScheduleMode === 'ramadhan' ? state.ramadhanTimes : state.regularTimes;

  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 10, topY: 6, compact: true });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(
    `JADWAL PELAJARAN SEMESTER ${state.semesterLabel.toUpperCase()} TP. ${state.academicYear}${modeLabel}`,
    pageWidth / 2,
    afterKopY + 1.5,
    { align: 'center' },
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(185, 28, 28);
  doc.text(
    `Kode Revisi: ${state.revisionCode} (Sel & nama guru berwarna merah menandakan perubahan revisi)`,
    pageWidth - 10,
    afterKopY + 1.5,
    { align: 'right' },
  );
  doc.setTextColor(0, 0, 0);

  // Build rows across all 5 days
  const headRow = ['HARI', 'JAM', 'WAKTU', ...JADWAL_CLASSES];
  const bodyRows: string[][] = [];
  const revisedCellCoords = new Set<string>();

  let rowIdx = 0;
  for (const day of DAYS_LIST) {
    const daySlots = times[day];
    for (const slot of daySlots) {
      if (slot.kind === 'break' || (slot.kind === 'activity' && slot.slotIndex <= 0) || (day === 'Senin' && slot.slotIndex === 1)) {
        bodyRows.push([
          day.slice(0, 3).toUpperCase(),
          slot.label,
          `${slot.startTime}-${slot.endTime}`,
          slot.activityText || '',
          ...Array(JADWAL_CLASSES.length - 1).fill(''),
        ]);
        rowIdx++;
        continue;
      }

      const period = slot.slotIndex;
      const row: string[] = [day.slice(0, 3).toUpperCase(), slot.label, `${slot.startTime}-${slot.endTime}`];
      JADWAL_CLASSES.forEach((cls, colOffset) => {
        const cell = state.timetable[day][period]?.[cls];
        if (!cell) {
          row.push('');
        } else {
          row.push(`${cell.teacherCode}${cell.subjectCode}`);
          if (cell.isRevised) {
            revisedCellCoords.add(`${rowIdx}:${colOffset + 3}`);
          }
        }
      });
      bodyRows.push(row);
      rowIdx++;
    }
  }

  autoTable(doc, {
    startY: afterKopY + 4,
    margin: { left: 6, right: 6 },
    head: [headRow],
    body: bodyRows,
    theme: 'grid',
    styles: {
      fontSize: 4.5,
      cellPadding: 0.55,
      halign: 'center',
      valign: 'middle',
      lineWidth: 0.12,
      lineColor: [90, 90, 90],
      textColor: [15, 23, 42],
    },
    headStyles: {
      fillColor: [11, 31, 58],
      textColor: 255,
      fontSize: 4.7,
      fontStyle: 'bold',
      cellPadding: 0.7,
    },
    columnStyles: {
      0: { cellWidth: 7.5, fontStyle: 'bold' },
      1: { cellWidth: 5.5 },
      2: { cellWidth: 12.5 },
    },
    didParseCell(data) {
      if (data.section !== 'body') return;
      const rawRow = bodyRows[data.row.index];
      const isActivity =
        rawRow && rawRow[3] && (rawRow[3].includes('ISTIRAHAT') || rawRow[3].includes('UPACARA') || rawRow[3].includes('KITAB') || rawRow[3].includes('TADARUS') || rawRow[3].includes('APEL') || rawRow[3].includes('SOLAT') || rawRow[3].includes('PESANTREN'));
      if (isActivity) {
        if (data.column.index === 3) {
          data.cell.colSpan = JADWAL_CLASSES.length;
          data.cell.styles.fillColor = [241, 245, 249];
          data.cell.styles.fontStyle = 'bold';
          data.cell.styles.fontSize = 4.6;
        } else if (data.column.index > 3) {
          data.cell.text = [''];
        }
      }
      if (revisedCellCoords.has(`${data.row.index}:${data.column.index}`)) {
        data.cell.styles.textColor = [220, 38, 38];
        data.cell.styles.fontStyle = 'bold';
        data.cell.styles.fillColor = [254, 242, 242];
      }
    },
  });

  // Halaman 2: Kode Guru 1–56 & Legenda Kode Mata Pelajaran A–W + Tanda Tangan
  doc.addPage('a4', 'landscape');
  const y2 = drawOfficialKopSuratPdf(doc, { marginX: 12, topY: 7, compact: true });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(`DAFTAR KODE GURU (1–${state.teachers.length}) & MATA PELAJARAN (A–W) — REVISI ${state.revisionCode}`, pageWidth / 2, y2 + 2, {
    align: 'center',
  });

  const teacherCols = 3;
  const perCol = Math.ceil(state.teachers.length / teacherCols);
  const teacherRows: string[][] = [];
  for (let i = 0; i < perCol; i++) {
    const r: string[] = [];
    for (let c = 0; c < teacherCols; c++) {
      const t = state.teachers[i + c * perCol];
      r.push(t ? String(t.code) : '', t ? t.name : '');
    }
    teacherRows.push(r);
  }

  autoTable(doc, {
    startY: y2 + 5,
    margin: { left: 12, right: 12 },
    head: [['Kode', 'Nama Guru', 'Kode', 'Nama Guru', 'Kode', 'Nama Guru']],
    body: teacherRows,
    theme: 'grid',
    styles: { fontSize: 6.5, cellPadding: 1.0, textColor: [20, 20, 20] },
    headStyles: { fillColor: [11, 31, 58], textColor: 255, fontSize: 6.8 },
    columnStyles: {
      0: { cellWidth: 10, halign: 'center', fontStyle: 'bold' },
      1: { cellWidth: 81 },
      2: { cellWidth: 10, halign: 'center', fontStyle: 'bold' },
      3: { cellWidth: 81 },
      4: { cellWidth: 10, halign: 'center', fontStyle: 'bold' },
      5: { cellWidth: 81 },
    },
    didParseCell(data) {
      if (data.section !== 'body') return;
      if (data.column.index % 2 === 1) {
        const codeVal = Number(teacherRows[data.row.index]?.[data.column.index - 1]);
        if (codeVal && state.revisedTeacherCodes.includes(codeVal)) {
          data.cell.styles.textColor = [220, 38, 38];
          data.cell.styles.fontStyle = 'bold';
        }
      }
    },
  });

  const afterTeachersY = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 130) + 5;

  const subjPerCol = Math.ceil(SUBJECT_CODES.length / 4);
  const subjRows: string[][] = [];
  for (let i = 0; i < subjPerCol; i++) {
    const r: string[] = [];
    for (let c = 0; c < 4; c++) {
      const s = SUBJECT_CODES[i + c * subjPerCol];
      r.push(s ? s.code : '', s ? s.name : '');
    }
    subjRows.push(r);
  }

  autoTable(doc, {
    startY: afterTeachersY,
    margin: { left: 12, right: 12 },
    head: [['Kode', 'Mata Pelajaran', 'Kode', 'Mata Pelajaran', 'Kode', 'Mata Pelajaran', 'Kode', 'Mata Pelajaran']],
    body: subjRows,
    theme: 'grid',
    styles: { fontSize: 6.2, cellPadding: 0.9 },
    headStyles: { fillColor: [30, 58, 95], textColor: 255, fontSize: 6.4 },
    columnStyles: {
      0: { cellWidth: 9, halign: 'center', fontStyle: 'bold' },
      1: { cellWidth: 59 },
      2: { cellWidth: 9, halign: 'center', fontStyle: 'bold' },
      3: { cellWidth: 59 },
      4: { cellWidth: 9, halign: 'center', fontStyle: 'bold' },
      5: { cellWidth: 59 },
      6: { cellWidth: 9, halign: 'center', fontStyle: 'bold' },
      7: { cellWidth: 59 },
    },
  });

  const sigY = Math.min(
    ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 170) + 7,
    182,
  );
  const wakaKur = getTeacherByCode(
    state.teachers,
    state.wakaAssignments.find((w) => w.role === 'Waka Kurikulum')?.teacherCode || null,
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('Mengetahui,', 24, sigY);
  doc.text(`Buay Bahuga, ${formatIndonesianDateOnly()}`, pageWidth - 82, sigY);
  doc.text('Kepala SMAN 2 Buay Bahuga', 24, sigY + 4);
  doc.text('Waka Bidang Kurikulum', pageWidth - 82, sigY + 4);
  doc.setFont('helvetica', 'bold');
  doc.text(TATIB_2026_META.principalName, 24, sigY + 18);
  doc.text(wakaKur?.name || '______________________', pageWidth - 82, sigY + 18);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.text(`NIP. ${TATIB_2026_META.principalNip}`, 24, sigY + 22);
  doc.text(`NIP. ${wakaKur?.nip || '____________________'}`, pageWidth - 82, sigY + 22);

  const fileName = `Jadwal_Pelajaran_${state.semesterLabel}_${state.revisionCode}_${state.activeScheduleMode}_SMAN2BB.pdf`.replace(
    /\s+/g,
    '_',
  );
  return { blob: doc.output('blob'), fileName };
}

export function exportJadwalMasterPdf(state: PembagianTugasState) {
  const { blob, fileName } = buildJadwalMasterPdfBlob(state);
  const handled = publishExportedDocument({
    title: `Jadwal Pelajaran ${state.semesterLabel} TP ${state.academicYear} (Revisi ${state.revisionCode})`,
    subtitle: `Mode: ${state.activeScheduleMode === 'ramadhan' ? 'Ramadhan' : 'Reguler'} · ${state.teachers.length} guru · ${JADWAL_CLASSES.length} kelas`,
    fileName,
    mimeType: 'application/pdf',
    blob,
  });
  if (!handled) {
    saveAs(blob, fileName);
  }
}

export function exportJadwalMasterExcel(state: PembagianTugasState) {
  const times = state.activeScheduleMode === 'ramadhan' ? state.ramadhanTimes : state.regularTimes;
  const rows: Array<Record<string, string>> = [];

  for (const day of DAYS_LIST) {
    for (const slot of times[day]) {
      const base: Record<string, string> = {
        Hari: day,
        Jam: slot.label,
        Waktu: `${slot.startTime}-${slot.endTime}`,
      };
      if (slot.kind !== 'lesson') {
        base[JADWAL_CLASSES[0]] = slot.activityText || '';
      } else {
        for (const cls of JADWAL_CLASSES) {
          const cell = state.timetable[day][slot.slotIndex]?.[cls];
          base[cls] = cell ? `${cell.teacherCode}${cell.subjectCode}${cell.isRevised ? ' (REV)' : ''}` : '';
        }
      }
      rows.push(base);
    }
  }

  const teacherSummaryRows = summarizeTeachersFromState(state).map((s) => ({
    Kode: s.teacherCode,
    Nama_Guru: s.name,
    NIP: s.nip || '-',
    Total_Jam: s.totalHours,
    Mata_Pelajaran: s.subjectNames.join(', '),
    Kelas_Diajar: s.classNames.join(', '),
    Wali_Kelas: s.homeroomClass || '-',
    Jabatan_Waka: s.wakaRoles.join(', ') || '-',
    Hari_Piket: s.piketDays.join(', ') || '-',
  }));

  const subjectRows = SUBJECT_CODES.map((s) => ({ Kode: s.code, Mata_Pelajaran: s.name }));

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), `Jadwal_${state.revisionCode}`);
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(teacherSummaryRows), 'Rekap_Guru');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(subjectRows), 'Kode_Mapel');

  const fileName = `Jadwal_Pembagian_Tugas_${state.revisionCode}_${state.activeScheduleMode}.xlsx`;
  const ab = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  const blob = new Blob([ab], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const handled = publishExportedDocument({
    title: `Excel Pembagian Tugas & Jadwal (${state.revisionCode})`,
    subtitle: `${state.teachers.length} guru · ${state.activeScheduleMode === 'ramadhan' ? 'Ramadhan' : 'Reguler'}`,
    fileName,
    mimeType: blob.type,
    blob,
  });
  if (!handled) {
    XLSX.writeFile(wb, fileName);
  }
}

export async function exportTugasTambahanPdf(state: PembagianTugasState) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const afterKopY = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 10 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.text('PEMBAGIAN TUGAS TAMBAHAN GURU', pageWidth / 2, afterKopY + 4, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(
    `Semester ${state.semesterLabel} TP ${state.academicYear} · Revisi ${state.revisionCode}`,
    pageWidth / 2,
    afterKopY + 9.5,
    { align: 'center' },
  );

  // A. Wakil Kepala Sekolah
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('A. WAKIL KEPALA SEKOLAH', 15, afterKopY + 18);
  autoTable(doc, {
    startY: afterKopY + 20.5,
    margin: { left: 15, right: 15 },
    head: [['No', 'Jabatan', 'Kode', 'Nama Guru', 'NIP']],
    body: state.wakaAssignments.map((w, i) => {
      const t = getTeacherByCode(state.teachers, w.teacherCode);
      return [i + 1, w.role, t ? String(t.code) : '-', t?.name || '-', t?.nip || '-'];
    }),
    headStyles: { fillColor: [11, 31, 58] },
    styles: { fontSize: 8.5, cellPadding: 2 },
  });

  // B. Wali Kelas
  let y = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || 80) + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('B. WALI KELAS', 15, y);
  autoTable(doc, {
    startY: y + 2.5,
    margin: { left: 15, right: 15 },
    head: [['No', 'Kelas', 'Kode', 'Nama Wali Kelas', 'NIP']],
    body: state.homeroomAssignments
      .filter((h) => h.teacherCode !== null)
      .map((h, i) => {
        const t = getTeacherByCode(state.teachers, h.teacherCode);
        return [i + 1, h.className, t ? String(t.code) : '-', t?.name || '-', t?.nip || '-'];
      }),
    headStyles: { fillColor: [11, 31, 58] },
    styles: { fontSize: 8.2, cellPadding: 1.6 },
  });

  // C. Guru Piket
  doc.addPage();
  const y2 = drawOfficialKopSuratPdf(doc, { marginX: 15, topY: 10 });
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('C. DAFTAR PETUGAS GURU PIKET (SENIN – JUMAT)', 15, y2 + 4);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.text('Kepala Sekolah (Kode 1) tidak dijadwalkan sebagai petugas piket harian.', 15, y2 + 9);

  autoTable(doc, {
    startY: y2 + 12,
    margin: { left: 15, right: 15 },
    head: [['Hari', 'Daftar Nama Petugas Guru Piket']],
    body: state.piketAssignments.map((p) => [
      p.day.toUpperCase(),
      p.teacherCodes
        .map((code, idx) => {
          const t = getTeacherByCode(state.teachers, code);
          return `${idx + 1}. ${t ? `${t.name} (Kode ${t.code})` : `Kode ${code}`}`;
        })
        .join('\n'),
    ]),
    headStyles: { fillColor: [11, 31, 58] },
    styles: { fontSize: 8.5, cellPadding: 2.5, valign: 'top' },
    columnStyles: { 0: { cellWidth: 32, fontStyle: 'bold' } },
  });

  const fileName = `Pembagian_Tugas_Tambahan_SMAN2BB_${state.revisionCode}.pdf`;
  const handled = publishExportedDocument({
    title: `Pembagian Tugas Tambahan Guru (${state.revisionCode})`,
    subtitle: `Waka, Wali Kelas, & Guru Piket · ${SCHOOL_IDENTITY.schoolName}`,
    fileName,
    mimeType: 'application/pdf',
    blob: doc.output('blob'),
  });
  if (!handled) {
    doc.save(fileName);
  }
}

export async function exportTugasTambahanWord(state: PembagianTugasState) {
  const mkTable = (headers: string[], rows: string[][]) =>
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: headers.map(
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
        ...rows.map(
          (r) =>
            new TableRow({
              children: r.map(
                (val) =>
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: val, size: 18 })] })],
                  }),
              ),
            }),
        ),
      ],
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
            children: [new TextRun({ text: 'PEMBAGIAN TUGAS TAMBAHAN GURU', bold: true, color: '0B1F3A' })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: `Semester ${state.semesterLabel} TP ${state.academicYear} · Revisi ${state.revisionCode}`,
                italics: true,
                size: 19,
              }),
            ],
          }),
          new Paragraph({
            spacing: { before: 140, after: 60 },
            children: [new TextRun({ text: 'A. Wakil Kepala Sekolah', bold: true, size: 21 })],
          }),
          mkTable(
            ['No', 'Jabatan', 'Kode', 'Nama Guru', 'NIP'],
            state.wakaAssignments.map((w, i) => {
              const t = getTeacherByCode(state.teachers, w.teacherCode);
              return [String(i + 1), w.role, t ? String(t.code) : '-', t?.name || '-', t?.nip || '-'];
            }),
          ),
          new Paragraph({
            spacing: { before: 220, after: 60 },
            children: [new TextRun({ text: 'B. Wali Kelas', bold: true, size: 21 })],
          }),
          mkTable(
            ['No', 'Kelas', 'Kode', 'Nama Wali Kelas', 'NIP'],
            state.homeroomAssignments
              .filter((h) => h.teacherCode !== null)
              .map((h, i) => {
                const t = getTeacherByCode(state.teachers, h.teacherCode);
                return [String(i + 1), h.className, t ? String(t.code) : '-', t?.name || '-', t?.nip || '-'];
              }),
          ),
          new Paragraph({
            spacing: { before: 220, after: 60 },
            children: [new TextRun({ text: 'C. Daftar Petugas Guru Piket', bold: true, size: 21 })],
          }),
          mkTable(
            ['Hari', 'Petugas Guru Piket'],
            state.piketAssignments.map((p) => [
              p.day,
              p.teacherCodes
                .map((c, i) => {
                  const t = getTeacherByCode(state.teachers, c);
                  return `${i + 1}. ${t ? t.name : `Kode ${c}`}`;
                })
                .join('; '),
            ]),
          ),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `Pembagian_Tugas_Tambahan_SMAN2BB_${state.revisionCode}.docx`;
  const handled = publishExportedDocument({
    title: `Pembagian Tugas Tambahan Guru (${state.revisionCode})`,
    subtitle: 'Dokumen Microsoft Word',
    fileName,
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    blob,
  });
  if (!handled) {
    saveAs(blob, fileName);
  }
}

export function buildJadwalWhatsAppMessage(state: PembagianTugasState): string {
  const modeLabel = state.activeScheduleMode === 'ramadhan' ? 'Jadwal Khusus Ramadhan' : 'Jadwal Reguler';
  const revList = state.revisedTeacherCodes
    .map((c) => {
      const t = getTeacherByCode(state.teachers, c);
      return t ? `${t.code}. ${t.name}` : `Kode ${c}`;
    })
    .join(', ');
  const latestLog = state.revisionHistory[state.revisionHistory.length - 1];
  return [
    `*PEMBARUAN JADWAL & PEMBAGIAN TUGAS GURU*`,
    `SMAN 2 BUAY BAHUGA — TP ${state.academicYear} (${state.semesterLabel})`,
    `Mode: ${modeLabel}`,
    `Kode Revisi: *${state.revisionCode}*`,
    latestLog ? `Catatan: ${latestLog.summary}` : '',
    revList ? `Guru terdampak revisi (warna merah): ${revList}` : '',
    ``,
    `Mohon seluruh Bapak/Ibu Guru memeriksa jadwal mengajar & tugas tambahan terbaru (Waka, Wali Kelas, Guru Piket) melalui aplikasi Administrasi Guru SMAN 2 Buay Bahuga.`,
  ]
    .filter(Boolean)
    .join('\n');
}
