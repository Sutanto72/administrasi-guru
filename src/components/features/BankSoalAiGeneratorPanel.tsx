import { useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Plus,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import type {
  BankSoalOptionKey,
  BankSoalPresetId,
  BankSoalQuestion,
} from '../../lib/bankSoalTypes';
import { AiAssistantBox } from '../ui/AiAssistantBox';
import { NoticeBanner } from '../ui/NoticeBanner';

interface BankSoalAiGeneratorPanelProps {
  selectedSubject: string;
  selectedGrade: 'X' | 'XI' | 'XII';
  selectedSemester: 'Ganjil' | 'Genap';
  presetId: BankSoalPresetId;
  presetLabel: string;
  targetClassesLabel?: string;
  authorName?: string;
  authorNip?: string;
  onApplyQuestions: (
    newQuestions: BankSoalQuestion[],
    mode: 'append' | 'replace',
    publishImmediately: boolean,
  ) => Promise<void> | void;
  onClose: () => void;
}

const OPTION_KEYS: BankSoalOptionKey[] = ['A', 'B', 'C', 'D', 'E'];

interface ExtractApiResponse {
  questions: BankSoalQuestion[];
  sourceSummary: string;
}

export function BankSoalAiGeneratorPanel({
  selectedSubject,
  selectedGrade,
  selectedSemester,
  presetId,
  presetLabel,
  targetClassesLabel,
  authorName,
  authorNip,
  onApplyQuestions,
  onClose,
}: BankSoalAiGeneratorPanelProps) {
  const [rawAiText, setRawAiText] = useState('');
  const [applyMode, setApplyMode] = useState<'append' | 'replace'>('append');
  const [extracting, setExtracting] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [parsedQuestions, setParsedQuestions] = useState<BankSoalQuestion[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [notice, setNotice] = useState<{
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
  } | null>(null);

  async function extractStructuredQuestions(sourceText: string): Promise<BankSoalQuestion[]> {
    const res = await apiFetch<ExtractApiResponse>('/api/bank-soal/extract', {
      method: 'POST',
      body: JSON.stringify({
        mode: 'text',
        rawText: sourceText,
        sourceName: `Hasil AI ${presetLabel} - ${selectedSubject}`,
        subjectName: selectedSubject,
        gradeLevel: selectedGrade,
        presetId,
        presetLabel,
        semester: selectedSemester,
        maxQuestions: 30,
      }),
    });
    return (res.questions || []).map((q) => ({
      ...q,
      subjectName: selectedSubject,
      semesterTag: q.semesterTag || selectedSemester,
      isAiGenerated: true,
    }));
  }

  async function handleProcessAi(publishRightAway: boolean) {
    if (!rawAiText.trim()) {
      setNotice({
        variant: 'warning',
        message: 'Klik "Buat dengan AI" terlebih dahulu untuk menghasilkan draf soal.',
      });
      return;
    }
    setExtracting(true);
    setNotice(null);
    try {
      const items = await extractStructuredQuestions(rawAiText.trim());
      if (items.length === 0) {
        setNotice({
          variant: 'warning',
          message: 'Belum ditemukan butir soal terstruktur dari hasil AI. Pastikan hasil memuat nomor soal dan pilihan A–E atau soal uraian.',
        });
        return;
      }

      if (publishRightAway) {
        setPublishing(true);
        await onApplyQuestions(items, applyMode, true);
        setParsedQuestions([]);
        setSelectedIds(new Set());
        return;
      }

      setParsedQuestions(items);
      setSelectedIds(new Set(items.map((q) => q.id)));
      setNotice({
        variant: 'success',
        message: `${items.length} butir soal berhasil diolah otomatis lengkap dengan kunci & pembahasan. Tinjau di bawah lalu klik Tambahkan atau Publikasikan ke Ruang Murid.`,
      });
    } catch (err) {
      setNotice({
        variant: 'error',
        message: err instanceof Error ? err.message : 'Gagal mengolah hasil soal AI secara otomatis.',
      });
    } finally {
      setExtracting(false);
      setPublishing(false);
    }
  }

  async function handleApplyPreview(publishImmediately: boolean) {
    const chosen = parsedQuestions.filter((q) => selectedIds.has(q.id));
    if (chosen.length === 0) {
      setNotice({ variant: 'warning', message: 'Centang minimal 1 butir soal hasil olahan.' });
      return;
    }
    setPublishing(true);
    try {
      await onApplyQuestions(chosen, applyMode, publishImmediately);
      setParsedQuestions([]);
      setSelectedIds(new Set());
    } finally {
      setPublishing(false);
    }
  }

  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function updateItem(id: string, patch: Partial<BankSoalQuestion>) {
    setParsedQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  }

  return (
    <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-200/70 pb-3">
        <div>
          <h4 className="flex items-center gap-1.5 text-sm font-bold text-navy-900">
            <Sparkles className="h-4 w-4 text-indigo-700" />
            <span>Buat Soal {presetLabel} — {selectedSubject} dengan AI &amp; Publikasikan Langsung</span>
          </h4>
          <p className="text-xs text-slate-600">
            Susun soal dengan AI, lalu olah otomatis menjadi format ujian terstruktur (PG/Uraian + kunci + pembahasan) dan langsung publikasikan ke <strong>Ruang Murid</strong>
            {targetClassesLabel ? ` (${targetClassesLabel})` : ''}.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
          <span>Tutup</span>
        </button>
      </div>

      <AiAssistantBox
        key={`${selectedSubject}-${selectedGrade}-${selectedSemester}-${presetId}`}
        taskType="bank_soal"
        title={`Generator Soal AI — ${presetLabel} (${selectedSubject})`}
        placeholder="Tentukan sub-materi, tingkat kesulitan, atau jumlah butir soal..."
        defaultPrompt={`Buatkan 5 soal latihan untuk paket ${presetLabel} mata pelajaran ${selectedSubject}, Kelas ${selectedGrade}, Semester ${selectedSemester}, format Pilihan Ganda A-E lengkap dengan nomor soal, kunci jawaban, dan pembahasan singkat.`}
        exportTitle={`Bank Soal AI ${presetLabel} - ${selectedSubject}`}
        exportSubtitle={`Kelas ${selectedGrade} · Semester ${selectedSemester}`}
        authorName={authorName}
        authorNip={authorNip}
        onResult={(content) => {
          setRawAiText(content);
          setParsedQuestions([]);
          setSelectedIds(new Set());
          setNotice({
            variant: 'info',
            message: 'Hasil AI siap diolah otomatis! Klik "Olah Otomatis & Publikasikan ke Ruang Murid" untuk menerbitkan langsung, atau "Olah Otomatis & Tinjau Dulu" untuk memeriksa kunci jawaban.',
          });
        }}
      />

      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {rawAiText && (
        <div className="rounded-lg border border-emerald-200 bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-bold text-navy-900">Mode Simpan ke Paket:</span>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                name="banksoal-ai-mode"
                checked={applyMode === 'append'}
                onChange={() => setApplyMode('append')}
              />
              <span>Tambahkan ke paket saat ini</span>
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                name="banksoal-ai-mode"
                checked={applyMode === 'replace'}
                onChange={() => setApplyMode('replace')}
              />
              <span>Ganti seluruh isi paket</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={extracting || publishing}
              onClick={() => void handleProcessAi(false)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-navy-900 bg-white px-3.5 py-2 text-xs font-bold text-navy-900 hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
            >
              {extracting && !publishing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )}
              <span>Olah Otomatis &amp; Tinjau Dulu</span>
            </button>
            <button
              type="button"
              disabled={extracting || publishing}
              onClick={() => void handleProcessAi(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
            >
              {publishing || extracting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>Olah Otomatis &amp; Publikasikan ke Ruang Murid</span>
            </button>
          </div>
        </div>
      )}

      {parsedQuestions.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <p className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Hasil Olahan Otomatis ({selectedIds.size}/{parsedQuestions.length} soal dipilih)</span>
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={publishing}
                onClick={() => void handleApplyPreview(false)}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-60 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{applyMode === 'replace' ? 'Ganti Isi Paket' : 'Tambahkan ke Paket'}</span>
              </button>
              <button
                type="button"
                disabled={publishing}
                onClick={() => void handleApplyPreview(true)}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
              >
                {publishing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                <span>Publikasikan ke Ruang Murid</span>
              </button>
            </div>
          </div>

          <div className="max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
            {parsedQuestions.map((q, idx) => (
              <div
                key={q.id}
                className={`rounded-lg border p-3 text-xs space-y-2 ${
                  selectedIds.has(q.id) ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-slate-50 opacity-70'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-2 font-bold text-navy-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(q.id)}
                      onChange={() => toggleSelect(q.id)}
                    />
                    <span>#{idx + 1} · {q.type} · {q.difficulty}</span>
                  </label>
                  {q.type === 'PG' && (
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-slate-600">Kunci:</span>
                      <select
                        value={q.correctAnswer || 'A'}
                        onChange={(e) =>
                          updateItem(q.id, { correctAnswer: e.target.value as BankSoalOptionKey })
                        }
                        className="rounded border border-emerald-400 bg-white px-2 py-0.5 text-xs font-bold text-emerald-800"
                      >
                        {OPTION_KEYS.map((k) => (
                          <option key={k} value={k}>
                            {k}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
                <p className="text-slate-900 whitespace-pre-wrap">{q.questionText}</p>
                {q.type === 'PG' && q.options && (
                  <div className="grid gap-1 sm:grid-cols-2">
                    {q.options.map((opt) => (
                      <div
                        key={opt.key}
                        className={`rounded border px-2 py-1 text-[11px] ${
                          q.correctAnswer === opt.key
                            ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-900'
                            : 'border-slate-200 bg-white text-slate-700'
                        }`}
                      >
                        <strong>{opt.key}.</strong> {opt.text}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
