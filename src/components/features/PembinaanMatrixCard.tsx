import { ExternalLink, FileText, ShieldAlert } from 'lucide-react';
import { ESCALATION_STEPS, TATIB_2026_META } from '../../lib/tatib2026';

interface PembinaanMatrixCardProps {
  highlightProses?: number;
}

const PROSES_META: Array<{
  proses: 1 | 2 | 3 | 4 | 5;
  title: string;
  role: string;
  range: string;
  tone: string;
}> = [
  { proses: 1, title: 'Proses 1', role: 'Wali Kelas', range: '50 / 75 / 100 poin', tone: 'border-sky-200 bg-sky-50/70 text-sky-900' },
  { proses: 2, title: 'Proses 2', role: 'Bimbingan Konseling (BK)', range: '125 / 150 / 175 poin', tone: 'border-amber-200 bg-amber-50/70 text-amber-900' },
  { proses: 3, title: 'Proses 3', role: 'Waka Kesiswaan (SP I)', range: '200 / 225 / 250 poin', tone: 'border-orange-200 bg-orange-50/70 text-orange-900' },
  { proses: 4, title: 'Proses 4', role: 'Kepala Sekolah (SP II)', range: '300 / 325 / 350 poin', tone: 'border-rose-200 bg-rose-50/70 text-rose-900' },
  { proses: 5, title: 'Proses 5', role: 'Rapat Dewan Guru (SP III / Keluar)', range: '375 / 400 / 425 / 450 poin', tone: 'border-red-300 bg-red-50 text-red-950' },
];

export function PembinaanMatrixCard({ highlightProses }: PembinaanMatrixCardProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-navy-900 shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-navy-900">
              Alur Langkah-Langkah Pembinaan Resmi ({TATIB_2026_META.academicYear})
            </h4>
            <p className="text-[11px] text-slate-600">
              Terhubung otomatis antara Wali Kelas → BK → Waka Kesiswaan → Kepala Sekolah → Rapat Dewan Guru
            </p>
          </div>
        </div>
        <a
          href={TATIB_2026_META.sourcePdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-100"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Lihat PDF Resmi Tatib</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* Ringkasan Alur 5 Tahap */}
      <div className="grid gap-2 p-4 sm:grid-cols-2 lg:grid-cols-5">
        {PROSES_META.map((p) => {
          const active = highlightProses === p.proses;
          return (
            <div
              key={p.proses}
              className={`rounded-md border p-3 ${p.tone} ${active ? 'ring-2 ring-navy-900' : ''}`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wide">{p.title}</p>
              <p className="mt-0.5 text-xs font-bold">{p.role}</p>
              <p className="mt-1 font-mono text-[11px] font-semibold">{p.range}</p>
            </div>
          );
        })}
      </div>

      {/* Tabel Rinci */}
      <div className="overflow-x-auto border-t border-slate-200">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-[11px] font-semibold text-slate-600">
            <tr>
              <th className="px-4 py-2">Proses</th>
              <th className="px-4 py-2">Tahapan</th>
              <th className="px-4 py-2 text-center">Jumlah Poin</th>
              <th className="px-4 py-2">Pembina / Ruang Terkait</th>
              <th className="px-4 py-2">Tindakan Resmi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ESCALATION_STEPS.map((s) => (
              <tr
                key={`${s.prosesNumber}-${s.threshold}`}
                className={highlightProses === s.prosesNumber ? 'bg-amber-50/70' : 'hover:bg-slate-50/70'}
              >
                <td className="px-4 py-2 font-semibold text-navy-900 whitespace-nowrap">{s.prosesLabel}</td>
                <td className="px-4 py-2 whitespace-nowrap">{s.callLabel}</td>
                <td className="px-4 py-2 text-center font-mono font-bold text-rose-800">{s.threshold}</td>
                <td className="px-4 py-2 font-medium text-slate-800 whitespace-nowrap">{s.handlerLabel}</td>
                <td className="px-4 py-2 text-slate-700">{s.actionText}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4 border-t border-slate-200 bg-slate-50/70 px-5 py-3 text-[11px] text-slate-600">
        <p className="max-w-xl">{TATIB_2026_META.nbNote}</p>
        <div className="text-right">
          <p className="font-semibold text-navy-900">Kepala Sekolah: {TATIB_2026_META.principalName}</p>
          <p>NIP. {TATIB_2026_META.principalNip}</p>
          <p className="mt-1 font-semibold text-navy-900">Kesiswaan: {TATIB_2026_META.kesiswaanName}</p>
          <p>NIP. {TATIB_2026_META.kesiswaanNip}</p>
        </div>
      </div>
    </section>
  );
}
