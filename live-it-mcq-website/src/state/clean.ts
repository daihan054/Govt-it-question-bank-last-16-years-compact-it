import type { ProgressLike } from './merge';

export const MAX_IMPORT_CHARS = 20_000_000;

const FILE = /^[A-Za-z0-9_.-]{1,200}\.json$/;
const BAD_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const RESULT_NUMBERS = ['score', 'max_score', 'correct', 'wrong', 'skipped', 'time_used_sec', 'time_limit_sec'];
const GRADES = new Set(['no', 'part', 'ok']);

type Obj = Record<string, unknown>;

const isObj = (x: unknown): x is Obj => !!x && typeof x === 'object' && !Array.isArray(x);
const isNum = (x: unknown) => typeof x === 'number' && Number.isFinite(x);
const optional = (x: unknown, ok: (v: unknown) => boolean) => x === undefined || x === null || ok(x);

function entries(o: Obj): [string, unknown][] {
  return Object.keys(o).filter(k => !BAD_KEYS.has(k)).map(k => [k, o[k]]);
}

function pick(o: unknown, keep: (v: unknown) => boolean): Obj {
  const out: Obj = {};
  if (isObj(o)) for (const [k, v] of entries(o)) if (keep(v)) out[k] = v;
  return out;
}

const list = (x: unknown, keep: (v: unknown) => boolean): unknown[] => (Array.isArray(x) ? x.filter(keep) : []);

function goodResult(r: unknown): boolean {
  if (!isObj(r) || typeof r.file !== 'string' || !FILE.test(r.file)) return false;
  if (!optional(r.answers, a => Array.isArray(a) && a.every(isObj))) return false;
  if (!optional(r.exam_id, v => typeof v === 'string')) return false;
  if (!optional(r.exam_title, v => typeof v === 'string')) return false;
  return RESULT_NUMBERS.every(k => optional(r[k], isNum));
}

const goodEvent = (e: unknown) => isObj(e) && typeof e.id === 'string' && typeof e.at === 'string';

const goodClass = (c: unknown) =>
  isObj(c) && optional(c.t, isNum) && optional(c.d, isNum) && optional(c.done, v => typeof v === 'boolean') && optional(c.at, v => typeof v === 'string');

/* Progress that came from outside this browser (an imported file, the cloud copy): keep only entries of the
   shape the app writes, so a crafted file cannot break the screens or delete results under odd names. */
export function cleanProgress(raw: unknown): ProgressLike | null {
  if (!isObj(raw)) return null;
  const out: ProgressLike = {};
  if ('results' in raw) out.results = list(raw.results, goodResult) as ProgressLike['results'];
  if ('writtenResults' in raw) out.writtenResults = list(raw.writtenResults, goodResult) as ProgressLike['writtenResults'];
  if ('practice' in raw) out.practice = list(raw.practice, goodEvent) as ProgressLike['practice'];
  if ('written' in raw) out.written = list(raw.written, w => goodEvent(w) && GRADES.has((w as Obj).grade as string)) as ProgressLike['written'];
  if ('bookmarks' in raw) out.bookmarks = list(raw.bookmarks, b => typeof b === 'string') as string[];
  if ('drafts' in raw) out.drafts = pick(raw.drafts, v => typeof v === 'string') as ProgressLike['drafts'];
  if ('settings' in raw) out.settings = pick(raw.settings, v => v === null || ['string', 'number', 'boolean'].includes(typeof v)) as ProgressLike['settings'];
  if ('course' in raw) out.course = pick(raw.course, goodClass) as ProgressLike['course'];
  if ('deleted' in raw) out.deleted = list(raw.deleted, f => typeof f === 'string' && FILE.test(f)) as string[];
  return out;
}

/* How many of the results now in the store an import would delete through its "deleted" list */
export function importDeletes(current: { results?: { file?: string }[] | null; writtenResults?: { file?: string }[] | null }, incoming: ProgressLike | null): number {
  const gone = new Set(incoming?.deleted || []);
  if (!gone.size) return 0;
  return [...(current.results || []), ...(current.writtenResults || [])].filter(r => r.file && gone.has(r.file)).length;
}
