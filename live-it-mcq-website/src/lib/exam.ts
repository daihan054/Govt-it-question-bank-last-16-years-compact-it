import type { Marks, NewResult, Result, ResultAnswer, RunningExam, Scope } from '../state/types';
import { NAMES, tn } from './bn';
import { fileStamp, r2, ymd } from './dates';
import type { QHistory } from './history';
import { examMinutes, gradable, type FullSettings, type QuestionLike } from './settings';

export type Random = () => number;

export function rng(seed: string): Random {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export const shuffle = <T>(a: T[], r: Random = Math.random): T[] => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export function scale(quota: Record<string, number>, total: number): Record<string, number> {
  const sum = Object.values(quota).reduce((a, b) => a + b, 0), out: Record<string, number> = {};
  const parts = Object.entries(quota).map(([k, v]): [string, number] => [k, (v * total) / sum]);
  parts.forEach(([k, v]) => (out[k] = Math.floor(v)));
  let left = total - Object.values(out).reduce((a, b) => a + b, 0);
  parts.sort((a, b) => (b[1] % 1) - (a[1] % 1)).forEach(([k]) => {
    if (left > 0) {
      out[k]++;
      left--;
    }
  });
  return out;
}

export const IT_QUOTA: Record<string, number> = {
  database: 8, 'computer-networks': 7, 'operating-system': 6, 'data-structure': 6, 'software-engineering': 6,
  algorithm: 5, oop: 5, 'computer-network-security': 5, 'web-technology': 4, 'microprocessor-and-computer-architecture': 4,
  dld: 4, 'c-programming': 3, 'computer-fundamental': 2, 'cloud-computing': 2, 'ai-and-ml': 2, 'electrical-and-electronics': 1,
};

export interface Preset {
  title: string;
  minutes: number;
  quota: Record<string, number>;
  daily?: boolean;
}

export const PRESETS: Record<string, Preset> = {
  daily: { title: 'আজকের IT Model Test', minutes: 40, quota: scale(IT_QUOTA, 50), daily: true },
  general: { title: 'আজকের General Test', minutes: 25, quota: { gk: 10, bangla: 8, english: 8, math: 4 }, daily: true },
  bbad: { title: 'Full Model Test — BB AD (ICT) pattern', minutes: 100, quota: Object.assign({}, IT_QUOTA, { gk: 10, math: 20 }) },
  mixed: { title: 'Full Model Test — Govt IT mixed', minutes: 90, quota: Object.assign(scale(IT_QUOTA, 60), { bangla: 10, english: 10, gk: 10, math: 10 }) },
};

export interface ExamSpec<Q> {
  id: string;
  title: string;
  minutes?: number;
  questions: Q[];
  marks?: Marks;
  scope?: Scope | null;
}

const unseenFirst = (hist: Map<string, QHistory>) => (a: { id: string }, b: { id: string }) =>
  (hist.has(a.id) ? 1 : 0) - (hist.has(b.id) ? 1 : 0);

export function pick<Q extends QuestionLike>(quota: Record<string, number>, pool: Q[], seed: string | null, hist: Map<string, QHistory> | null, random: Random = Math.random): Q[] {
  const r = seed ? rng(seed) : random, h = seed ? null : hist, out: Q[] = [];
  for (const [topic, k] of Object.entries(quota)) {
    const list = shuffle(pool.filter(q => q.topic === topic), r);
    if (h) list.sort(unseenFirst(h));
    out.push(...list.slice(0, k));
  }
  return out;
}

export function presetExam<Q extends QuestionLike>(key: string, pool: Q[], hist: Map<string, QHistory> | null, today: string = ymd(), random: Random = Math.random): ExamSpec<Q> {
  const p = PRESETS[key], id = p.daily ? `${key}-${today}` : key;
  return { id, title: p.daily ? `${p.title} (${today})` : p.title, minutes: p.minutes, questions: pick(p.quota, pool, p.daily ? id : null, hist, random) };
}

export function customExam<Q extends QuestionLike>(chosen: string[], n: number, pool: Q[], hist: Map<string, QHistory>, random: Random = Math.random): ExamSpec<Q> {
  const qs = shuffle(pool.filter(q => chosen.includes(q.topic)), random).sort(unseenFirst(hist)).slice(0, n);
  return { id: 'custom', title: 'Custom: ' + chosen.map(tn).join(', '), questions: shuffle(qs, random) };
}

export function practiceAsExam<Q extends QuestionLike>(title: string, list: Q[], scope: Scope | null, random: Random = Math.random): ExamSpec<Q> {
  return { id: 'custom', title, questions: shuffle(list.filter(gradable), random), scope };
}

export const quizSubKey = (q: { topic: string; sub?: string }): string => q.topic + '|' + (q.sub || 'অন্যান্য');

export type QuizType = 'all' | 'unseen' | 'wrongskip' | 'fav';

export function quizBase<Q extends QuestionLike>(pool: Q[], src: 'all' | 'previous', type: QuizType, hist: Map<string, QHistory>, bookmarks: string[]): Q[] {
  let p = pool;
  if (src === 'previous') p = p.filter(q => q.source === 'previous');
  if (type === 'unseen') p = p.filter(q => !hist.has(q.id));
  else if (type === 'wrongskip') p = p.filter(q => hist.has(q.id) && (hist.get(q.id) as QHistory).wrong > 0);
  else if (type === 'fav') {
    const b = new Set(bookmarks);
    p = p.filter(q => b.has(q.id));
  }
  return p;
}

export function quizTree<Q extends QuestionLike>(base: Q[]): [string, [string, number][], number][] {
  const byTopic = new Map<string, Map<string, number>>();
  base.forEach(q => {
    const s = q.sub || 'অন্যান্য';
    if (!byTopic.has(q.topic)) byTopic.set(q.topic, new Map());
    const m = byTopic.get(q.topic) as Map<string, number>;
    m.set(s, (m.get(s) || 0) + 1);
  });
  const sum = (m: Map<string, number>) => [...m.values()].reduce((a, b) => a + b, 0);
  return [...byTopic]
    .sort((a, b) => sum(b[1]) - sum(a[1]))
    .map(([t, subs]): [string, [string, number][], number] => [t, [...subs].sort((a, b) => b[1] - a[1]), sum(subs)]);
}

export function quizExam<Q extends QuestionLike>(base: Q[], selected: Set<string>, type: QuizType, n: number, neg: number, s: FullSettings, hist: Map<string, QHistory>, random: Random = Math.random): ExamSpec<Q> | null {
  let qs = base.filter(q => selected.has(quizSubKey(q)));
  if (!qs.length) return null;
  qs = shuffle(qs, random);
  if (type === 'unseen') qs = qs.sort(unseenFirst(hist));
  qs = qs.slice(0, Math.max(1, +n || 25));
  return { id: 'quiz', title: 'Quiz Master', questions: shuffle(qs, random), marks: { correct: +s.correct, wrong: -Math.abs(+neg || 0) } };
}

export function startExamState<Q extends QuestionLike>(exam: ExamSpec<Q>, s: FullSettings, nowMs: number = Date.now()): RunningExam {
  const marks = exam.marks || { correct: +s.correct, wrong: -Math.abs(+s.wrong) };
  return {
    id: exam.id, title: exam.title, minutes: examMinutes(exam.questions.length, s), ids: exam.questions.map(q => q.id),
    marks, startedAt: nowMs, answers: {}, scope: exam.scope || null,
  };
}

export function toggleAnswer(S: RunningExam, id: string, i: number): RunningExam {
  const answers = { ...S.answers };
  if (answers[id] === i) delete answers[id];
  else answers[id] = i;
  return { ...S, answers };
}

export const secondsLeft = (S: { minutes: number; startedAt: number }, nowMs: number = Date.now()): number =>
  S.minutes * 60 - (nowMs - S.startedAt) / 1000;

export function finishExam<Q extends QuestionLike & { q: string }>(S: RunningExam, qs: Q[], auto: boolean, now: Date = new Date()): NewResult {
  const answers: ResultAnswer[] = qs.map((q, i) => {
    const chosen = S.answers[q.id] === undefined ? null : S.answers[q.id];
    return {
      id: q.id, n: i + 1, topic: q.topic, chosen, correct_idx: q.answer,
      status: chosen === null ? 'skipped' : chosen === q.answer ? 'correct' : 'wrong', q: q.q, options: q.options,
    };
  });
  const count = (st: string) => answers.filter(a => a.status === st).length;
  const correct = count('correct'), wrong = count('wrong');
  const res: NewResult = {
    exam_id: S.id, exam_title: S.title, submitted_at: now.toISOString(),
    time_used_sec: Math.round(Math.min(S.minutes * 60, (now.getTime() - S.startedAt) / 1000)), time_limit_sec: S.minutes * 60,
    auto_submitted: auto, marks: S.marks, score: r2(correct * S.marks.correct + wrong * S.marks.wrong),
    max_score: r2(qs.length * S.marks.correct), correct, wrong, skipped: count('skipped'), answers,
  };
  if (S.scope) res.scope = S.scope;
  return res;
}

export const resultFileName = (examId: string, now: Date = new Date()): string =>
  (String(examId).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60) || 'exam') + '_' + fileStamp(now) + '.json';

export const writtenFileName = (now: Date = new Date()): string => 'written_' + fileStamp(now) + '.json';

export const resultPct = (res: { score: number; max_score: number }): number =>
  res.max_score ? Math.round((res.score / res.max_score) * 100) : 0;

export function resultTopics(res: Result): [string, { n: number; ok: number }][] {
  const topics: Record<string, { n: number; ok: number }> = {};
  res.answers.forEach(a => {
    const t = topics[a.topic] || (topics[a.topic] = { n: 0, ok: 0 });
    t.n++;
    if (a.status === 'correct') t.ok++;
  });
  return Object.entries(topics).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
}

export const SEP = '\u0000';
export const TITLE_SEP = ' — ';
export const ALL_QUESTIONS = 'সব প্রশ্ন';
export const subKey = (topic: string, sub: string): string => topic + SEP + sub;

export const scopeTitle = (topic: string, sub: string | undefined): string => `${tn(topic)}${TITLE_SEP}${sub || ALL_QUESTIONS}`;

type ScopedResult = Pick<Result, 'exam_id' | 'exam_title'> & { scope?: Scope };

export function scopeOf(r: ScopedResult): Scope | null {
  if (r.scope) return r.scope;
  if (r.exam_id !== 'custom') return null;
  const t = Object.keys(NAMES).find(k => (r.exam_title || '').startsWith(tn(k) + TITLE_SEP));
  if (!t) return null;
  const s = r.exam_title.slice(tn(t).length + TITLE_SEP.length);
  return { topic: t, sub: s === ALL_QUESTIONS ? '' : s };
}

export const scopeResults = <R extends ScopedResult>(results: R[], sc: Scope): R[] =>
  results.filter(r => {
    const x = scopeOf(r);
    return !!x && x.topic === sc.topic && x.sub === sc.sub;
  });

export function examinedSubs(results: ScopedResult[]): Map<string, number> {
  const m = new Map<string, number>();
  results.forEach(r => {
    const x = scopeOf(r);
    if (x && x.sub) m.set(subKey(x.topic, x.sub), (m.get(subKey(x.topic, x.sub)) || 0) + 1);
  });
  return m;
}

export const examSubs = (topic: string, visible: QuestionLike[]): string[] => [
  ...new Set(visible.filter(q => q.topic === topic && gradable(q) && !q.conflict).map(q => q.sub)),
];

type AnsweredResult = ScopedResult & {
  submitted_at?: string;
  answers?: { id: string; chosen?: number | null; correct_idx?: number | null; status?: string }[];
};

/* topic -> question id -> its latest answer (true = correct) in that subject's exams, oldest exam first; a skip keeps the
   answer before it */
export function answeredByTopic(results: AnsweredResult[]): Map<string, Map<string, boolean>> {
  const m = new Map<string, Map<string, boolean>>();
  [...results].sort((a, b) => (a.submitted_at || '').localeCompare(b.submitted_at || '')).forEach(r => {
    const x = scopeOf(r);
    if (!x) return;
    if (!m.has(x.topic)) m.set(x.topic, new Map());
    (r.answers || []).forEach(a => {
      if (a.chosen === null || a.chosen === undefined) return;
      m.get(x.topic)!.set(a.id, a.status ? a.status === 'correct' : a.chosen === a.correct_idx);
    });
  });
  return m;
}

/* app.js poolBySub(), as ids: topic + SEP + sub -> ids of its gradable questions, in bank order */
export function poolBySub(visible: QuestionLike[]): Map<string, string[]> {
  const m = new Map<string, string[]>();
  visible.forEach(q => {
    if (!gradable(q)) return;
    const k = subKey(q.topic, q.sub);
    if (!m.has(k)) m.set(k, []);
    m.get(k)!.push(q.id);
  });
  return m;
}

export interface Coverage {
  total: number;
  done: number;
  left: string[];
  wrong: number;
  untouched: number;
}

/* a subtopic's (sub '' = the whole subject's) gradable questions: done = last answered correctly in an exam, left = the
   rest in bank order: last answered wrong (wrong) or never answered (untouched) */
export function coverage(topic: string, sub: string, seen: Map<string, Map<string, boolean>>, pool: Map<string, string[]>): Coverage {
  const got = seen.get(topic) || new Map<string, boolean>();
  const all = sub ? pool.get(subKey(topic, sub)) || [] : [...pool].filter(([k]) => k.startsWith(topic + SEP)).flatMap(([, v]) => v);
  const left = all.filter(id => got.get(id) !== true);
  const wrong = left.filter(id => got.has(id)).length;
  return { total: all.length, done: all.length - left.length, left, wrong, untouched: left.length - wrong };
}

export const subDone = (topic: string, sub: string, seen: Map<string, Map<string, boolean>>, pool: Map<string, string[]>): boolean => {
  const c = coverage(topic, sub, seen, pool);
  return c.total > 0 && !c.left.length;
};

export const topicDone = (topic: string, visible: QuestionLike[], seen: Map<string, Map<string, boolean>>, pool: Map<string, string[]>): boolean => {
  const subs = examSubs(topic, visible);
  return subs.length > 0 && subs.every(s => subDone(topic, s, seen, pool));
};

export const coverNote = (c: Coverage | null): string => (c && c.done && c.left.length ? ` · পরীক্ষায় সঠিক ${c.done}/${c.total}` : '');

/* the retake message and button for the wrong and untouched questions of a scope */
export function leftNote(c: { wrong: number; untouched: number }): string {
  const parts = [c.untouched ? `${c.untouched} টি প্রশ্ন ধরা হয়নি` : '', c.wrong ? `${c.wrong} টি ভুল হয়েছে` : ''].filter(Boolean);
  return `গত পরীক্ষায় ${parts.join(', ')} — এগুলো দিয়ে পরীক্ষা দিন আর সবুজ ✓ পান`;
}

export const leftButton = (c: { wrong: number; untouched: number }): string =>
  `${c.wrong && c.untouched ? 'ভুল ও বাকি' : c.wrong ? 'ভুল' : 'বাকি'} ${c.wrong + c.untouched} টি দিয়ে পরীক্ষা দিন`;

export const LEFT_TAG = ' (বাকি প্রশ্ন)';
export const leftTitle = (title: string): string => title.replace(LEFT_TAG, '') + LEFT_TAG;

export function topicCounts(visible: { topic: string }[]): [string, number][] {
  const m = new Map<string, number>();
  visible.forEach(q => m.set(q.topic, (m.get(q.topic) || 0) + 1));
  return [...m].sort((a, b) => b[1] - a[1]);
}

export function subCounts(list: { topic: string; sub: string }[]): Map<string, number> {
  const m = new Map<string, number>();
  list.forEach(q => m.set(subKey(q.topic, q.sub), (m.get(subKey(q.topic, q.sub)) || 0) + 1));
  return m;
}

export function examDateKey(name: string): string {
  let x = name.match(/(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4}|\d{2})\b/);
  if (x) return `${x[3].length === 2 ? '20' + x[3] : x[3]}-${x[2].padStart(2, '0')}-${x[1].padStart(2, '0')}`;
  const y = name.match(/\b20\d\d\b/g);
  return y ? y[y.length - 1] + '-00-00' : '';
}

export function examList<Q extends { exams: string[] }>(visible: Q[]): [string, Q[]][] {
  const m = new Map<string, Q[]>();
  visible.forEach(q => q.exams.forEach(e => {
    if (!m.has(e)) m.set(e, []);
    (m.get(e) as Q[]).push(q);
  }));
  return [...m].sort((a, b) => examDateKey(b[0]).localeCompare(examDateKey(a[0])) || a[0].localeCompare(b[0]));
}
