import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Loader2,
  Plus,
  Send,
  Trash2,
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { normalizeSafeUrl } from '../../lib/mediaLinks';
import type { AuthUser } from '../../types/app';
import { NoticeBanner } from '../ui/NoticeBanner';

interface TugasSiswaPanelProps {
  mode: 'teacher' | 'student';
  user: AuthUser | null;
  dbConnected: boolean;
  selectedClass?: string;
  selectedSubject: string;
  onOpenLogin: () => void;
}

interface SubmissionItem {
  id: string;
  assignment_id: string;
  file_url: string;
  submission_text?: string | null;
  score?: number | null;
  feedback?: string | null;
  submitted_at: string;
  students?: { full_name: string; nisn: string; class_name: string } | null;
}

interface AssignmentRow {
  id: string;
  subject_name: string;
  class_name: string;
  category: string;
  title: string;
  instructions?: string | null;
  due_date?: string | null;
  is_published: boolean;
  created_by?: string | null;
  created_by_name?: string | null;
  my_submission?: SubmissionItem | null;
}

const CATEGORIES = ['Individu', 'Proyek/Praktik', 'Presentasi', 'Remedial', 'Pengayaan'] as const;

export function TugasSiswaPanel({
  mode,
  user,
  dbConnected,
  selectedClass = 'X1',
  selectedSubject,
  onOpenLogin,
}: TugasSiswaPanelProps) {
  const [assignments, setAssignments] = useState<AssignmentRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ variant: 'success' | 'error' | 'warning' | 'info'; message: string } | null>(null);

  // Teacher create form
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Individu');
  const [instructions, setInstructions] = useState('');
  const [dueDate, setDueDate] = useState('');

  // Teacher view submissions
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionItem[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(false);
  const [gradeDraft, setGradeDraft] = useState<Record<string, { score: string; feedback: string }>>({});

  // Student submit form
  const [submitDraft, setSubmitDraft] = useState<Record<string, { url: string; note: string }>>({});

  const isStaff = Boolean(user && user.roles.some((r) => r !== 'murid'));

  const loadAssignments = useCallback(async () => {
    if (!dbConnected) return;
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (selectedSubject) qs.set('subject', selectedSubject);
      if (mode === 'teacher' && selectedClass) qs.set('className', selectedClass);
      const res = await apiFetch<{ data: AssignmentRow[] }>(`/api/assignments?${qs.toString()}`);
      setAssignments(res.data || []);
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memuat daftar tugas.' });
    } finally {
      setLoading(false);
    }
  }, [dbConnected, mode, selectedClass, selectedSubject]);

  useEffect(() => {
    void loadAssignments();
  }, [loadAssignments]);

  async function handleCreateAssignment(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/assignments', {
        method: 'POST',
        body: JSON.stringify({
          subject_name: selectedSubject,
          class_name: selectedClass,
          category,
          title: title.trim(),
          instructions: instructions.trim() || null,
          due_date: dueDate || null,
          is_published: true,
        }),
      });
      setTitle('');
      setInstructions('');
      setDueDate('');
      setNotice({ variant: 'success', message: res.message });
      await loadAssignments();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal membuat tugas.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteAssignment(id: string) {
    try {
      const res = await apiFetch<{ message: string }>(`/api/assignments/${id}`, { method: 'DELETE' });
      setAssignments((prev) => prev.filter((a) => a.id !== id));
      if (expandedId === id) setExpandedId(null);
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menghapus tugas.' });
    }
  }

  async function handleToggleSubmissions(assignmentId: string) {
    if (expandedId === assignmentId) {
      setExpandedId(null);
      return;
    }
    setExpandedId(assignmentId);
    setLoadingSubs(true);
    try {
      const res = await apiFetch<{ data: SubmissionItem[] }>(`/api/assignments/${assignmentId}/submissions`);
      const list = res.data || [];
      setSubmissions(list);
      const nextDraft: Record<string, { score: string; feedback: string }> = {};
      for (const s of list) {
        nextDraft[s.id] = {
          score: s.score !== null && s.score !== undefined ? String(s.score) : '',
          feedback: s.feedback || '',
        };
      }
      setGradeDraft(nextDraft);
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal memuat tugas terkumpul.' });
    } finally {
      setLoadingSubs(false);
    }
  }

  async function handleGradeSubmission(submissionId: string) {
    const draft = gradeDraft[submissionId];
    if (!draft || draft.score.trim() === '') {
      setNotice({ variant: 'warning', message: 'Isi nilai (0–100) terlebih dahulu.' });
      return;
    }
    const score = Number(draft.score);
    if (Number.isNaN(score) || score < 0 || score > 100) {
      setNotice({ variant: 'warning', message: 'Nilai harus di antara 0 dan 100.' });
      return;
    }
    try {
      const res = await apiFetch<{ message: string }>(`/api/submissions/${submissionId}/grade`, {
        method: 'PATCH',
        body: JSON.stringify({ score, feedback: draft.feedback.trim() || null }),
      });
      setSubmissions((prev) =>
        prev.map((s) => (s.id === submissionId ? { ...s, score, feedback: draft.feedback.trim() || null } : s)),
      );
      setNotice({ variant: 'success', message: res.message });
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal menyimpan nilai.' });
    }
  }

  async function handleStudentSubmit(assignmentId: string) {
    if (!user) {
      onOpenLogin();
      return;
    }
    const draft = submitDraft[assignmentId] || { url: '', note: '' };
    const safeUrl = normalizeSafeUrl(draft.url);
    if (!safeUrl) {
      setNotice({ variant: 'warning', message: 'Masukkan link tugas yang valid (diawali https:// atau http://).' });
      return;
    }
    setSaving(true);
    setNotice(null);
    try {
      const res = await apiFetch<{ message: string }>(`/api/assignments/${assignmentId}/submissions`, {
        method: 'POST',
        body: JSON.stringify({
          file_url: safeUrl,
          submission_text: draft.note.trim() || null,
        }),
      });
      setNotice({ variant: 'success', message: res.message });
      await loadAssignments();
    } catch (err) {
      setNotice({ variant: 'error', message: err instanceof Error ? err.message : 'Gagal mengumpulkan tugas.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      {notice && <NoticeBanner variant={notice.variant} message={notice.message} />}

      {mode === 'teacher' && isStaff && (
        <form onSubmit={handleCreateAssignment} className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
          <div className="flex items-center gap-2 text-navy-900">
            <ClipboardList className="h-4 w-4 text-gold-500" />
            <h3 className="text-sm font-bold">
              Buat Tugas Baru — {selectedSubject} (Kelas {selectedClass})
            </h3>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Judul tugas..."
              className="rounded-md border border-slate-300 px-3 py-1.5 text-xs lg:col-span-2"
              required
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as (typeof CATEGORIES)[number])}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              title="Batas waktu pengumpulan"
              className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
            />
          </div>
          <textarea
            rows={2}
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="Petunjuk pengerjaan & format pengumpulan (mis. tautan Google Drive PDF/foto)..."
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
              <span>Bagikan Tugas ke Kelas</span>
            </button>
          </div>
        </form>
      )}

      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
          <h3 className="text-sm font-bold text-navy-900">
            {mode === 'teacher'
              ? `Daftar Tugas Kelas ${selectedClass} — ${selectedSubject}`
              : `Tugas & Pengumpulan — ${selectedSubject}`}
          </h3>
          <span className="text-[11px] font-medium text-slate-500">{assignments.length} tugas</span>
        </div>

        {loading ? (
          <p className="p-6 text-center text-xs text-slate-500">Memuat daftar tugas...</p>
        ) : assignments.length === 0 ? (
          <p className="p-6 text-center text-xs text-slate-500">
            Belum ada tugas aktif untuk mata pelajaran ini.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {assignments.map((a) => {
              const canDel =
                mode === 'teacher' &&
                (a.created_by === user?.id ||
                  user?.roles.some((r) => r === 'admin_sekolah' || r === 'waka_kurikulum'));
              const subDraft = submitDraft[a.id] || {
                url: a.my_submission?.file_url || '',
                note: a.my_submission?.submission_text || '',
              };
              const safeMyUrl = a.my_submission?.file_url ? normalizeSafeUrl(a.my_submission.file_url) : null;
              return (
                <div key={a.id} className="p-4 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-800">
                          {a.category}
                        </span>
                        <span className="text-sm font-bold text-navy-900">{a.title}</span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Kelas {a.class_name} · Guru: {a.created_by_name || 'Guru Mapel'}
                        {a.due_date ? ` · Batas: ${a.due_date.slice(0, 10)}` : ''}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {mode === 'teacher' && isStaff && (
                        <button
                          type="button"
                          onClick={() => void handleToggleSubmissions(a.id)}
                          className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                        >
                          {expandedId === a.id ? 'Tutup Koreksi' : 'Lihat & Nilai'}
                        </button>
                      )}
                      {canDel && (
                        <button
                          type="button"
                          onClick={() => void handleDeleteAssignment(a.id)}
                          className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Hapus</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {a.instructions && (
                    <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-wrap">{a.instructions}</p>
                  )}

                  {/* Mode Murid: status pengumpulan & form kirim link */}
                  {mode === 'student' && (
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-3 space-y-2.5">
                      {a.my_submission && (
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-800">
                          <span className="inline-flex items-center gap-1.5 font-semibold">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Sudah dikumpulkan ({a.my_submission.submitted_at.slice(0, 10)})
                          </span>
                          <div className="flex items-center gap-3">
                            {safeMyUrl && (
                              <a
                                href={safeMyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 underline text-sky-700"
                              >
                                <span>Lihat Link</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                            {a.my_submission.score !== null && a.my_submission.score !== undefined && (
                              <span className="font-mono font-bold text-navy-900">
                                Nilai: {a.my_submission.score}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                      {a.my_submission?.feedback && (
                        <p className="text-xs text-slate-700 bg-white border border-slate-200 rounded px-2.5 py-1.5">
                          <strong>Catatan Guru:</strong> {a.my_submission.feedback}
                        </p>
                      )}

                      {!user ? (
                        <button
                          type="button"
                          onClick={onOpenLogin}
                          className="rounded-md bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                        >
                          Masuk Akun Murid untuk Mengumpulkan
                        </button>
                      ) : (
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <input
                            value={subDraft.url}
                            onChange={(e) =>
                              setSubmitDraft((prev) => ({
                                ...prev,
                                [a.id]: { ...subDraft, url: e.target.value },
                              }))
                            }
                            placeholder="Tempel link tugas (Google Drive / PDF / foto)..."
                            className="flex-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                          />
                          <input
                            value={subDraft.note}
                            onChange={(e) =>
                              setSubmitDraft((prev) => ({
                                ...prev,
                                [a.id]: { ...subDraft, note: e.target.value },
                              }))
                            }
                            placeholder="Catatan singkat (opsional)"
                            className="sm:w-44 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => void handleStudentSubmit(a.id)}
                            disabled={saving}
                            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                          >
                            <Send className="h-3.5 w-3.5" />
                            <span>{a.my_submission ? 'Perbarui' : 'Kumpulkan'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Mode Guru: panel koreksi pengumpulan siswa */}
                  {mode === 'teacher' && expandedId === a.id && (
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-3 space-y-2">
                      {loadingSubs ? (
                        <p className="text-xs text-slate-500">Memuat pengumpulan siswa...</p>
                      ) : submissions.length === 0 ? (
                        <p className="text-xs text-slate-500">Belum ada murid yang mengumpulkan tugas ini.</p>
                      ) : (
                        submissions.map((sub) => {
                          const gd = gradeDraft[sub.id] || { score: '', feedback: '' };
                          const safeLink = normalizeSafeUrl(sub.file_url);
                          return (
                            <div key={sub.id} className="rounded border border-slate-200 bg-white p-3 space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <div>
                                  <span className="font-bold text-navy-900">{sub.students?.full_name || 'Siswa'}</span>{' '}
                                  <span className="font-mono text-slate-500">({sub.students?.class_name || '-'} · {sub.submitted_at.slice(0, 10)})</span>
                                </div>
                                {safeLink && (
                                  <a
                                    href={safeLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:underline"
                                  >
                                    <span>Buka Tugas</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                )}
                              </div>
                              {sub.submission_text && <p className="text-xs text-slate-600">{sub.submission_text}</p>}
                              <div className="flex flex-col gap-2 sm:flex-row">
                                <input
                                  type="number"
                                  min={0}
                                  max={100}
                                  value={gd.score}
                                  onChange={(e) =>
                                    setGradeDraft((prev) => ({
                                      ...prev,
                                      [sub.id]: { ...gd, score: e.target.value },
                                    }))
                                  }
                                  placeholder="Nilai (0-100)"
                                  className="w-28 rounded border border-slate-300 px-2 py-1 text-xs font-mono"
                                />
                                <input
                                  value={gd.feedback}
                                  onChange={(e) =>
                                    setGradeDraft((prev) => ({
                                      ...prev,
                                      [sub.id]: { ...gd, feedback: e.target.value },
                                    }))
                                  }
                                  placeholder="Catatan perbaikan / apresiasi untuk siswa..."
                                  className="flex-1 rounded border border-slate-300 px-2 py-1 text-xs"
                                />
                                <button
                                  type="button"
                                  onClick={() => void handleGradeSubmission(sub.id)}
                                  className="rounded-md bg-emerald-700 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer whitespace-nowrap"
                                >
                                  Simpan Nilai
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
