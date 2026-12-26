import { createStore, type StoreApi } from 'zustand/vanilla';
import { ymd } from '../lib/dates';
import { resultFileName, writtenFileName } from '../lib/exam';
import { cleanProgress, MAX_IMPORT_CHARS } from './clean';
import { mergeProgress, removeResults, type ProgressLike } from './merge';
import {
  KEEP,
  LS_KEY,
  type Change,
  type Grade,
  type KVStorage,
  type NewResult,
  type NewWrittenResult,
  type PracticeEvent,
  type Progress,
  type Settings,
  type WrittenGrade,
} from './types';

export type Mode = 'static' | 'local';
export type Remote = (change: Change, full: Progress) => Promise<{ saved?: string } | void>;
export type CloudPush = (full: Progress) => void;
export type ImportOutcome = 'ok' | 'bad-file' | 'failed';

export interface ProgressActions {
  saveResult(res: NewResult): Promise<string>;
  saveWrittenResult(res: NewWrittenResult): Promise<string>;
  answerPractice(id: string, status: PracticeEvent['status']): Promise<boolean>;
  toggleBookmark(id: string): Promise<boolean>;
  saveSettings(change: Settings): Promise<boolean>;
  gradeWritten(id: string, grade: Grade, examId?: string): Promise<boolean>;
  saveDraft(id: string, text: string): void;
  markClass(v: number | string, change: Progress['course'][string]): void;
  saveCourse(now?: boolean): Promise<boolean> | void;
  deleteResults(files: string[], written?: string[]): Promise<void>;
  mergeIn(other: ProgressLike | null | undefined): void;
  importProgress(text: string): Promise<ImportOutcome>;
  exportProgress(): { fileName: string; text: string };
  replaceAll(raw: ProgressLike | null | undefined): void;
  flushPending(): Promise<void>;
  clearLocal(): void;
}

export interface ProgressState extends Progress, ProgressActions {
  hydrated: boolean;
  mode: Mode;
}

export interface ProgressStoreConfig {
  mode?: Mode;
  storage?: KVStorage | null;
  remote?: Remote | null;
  cloud?: CloudPush | null;
  onSaveError?: ((e: unknown) => void) | null;
  hydrated?: boolean;
}

export interface ProgressStoreOptions extends ProgressStoreConfig {
  now?: () => Date;
}

export type ProgressStoreApi = StoreApi<ProgressState> & { configure(config: ProgressStoreConfig): void };

export const progressOnly = (s: Progress): Progress =>
  Object.fromEntries(KEEP.map(k => [k, (s as unknown as Record<string, unknown>)[k]])) as unknown as Progress;

export const serialize = (s: Progress): string => JSON.stringify(progressOnly(s));

export function normalize(raw: ProgressLike | null | undefined): Progress {
  const s = Object.assign({ results: [], practice: [], bookmarks: [], settings: {} }, raw || {}) as Record<string, unknown>;
  s.written = s.written || [];
  s.writtenResults = s.writtenResults || [];
  s.drafts = s.drafts || {};
  s.course = s.course || {};
  return progressOnly(s as unknown as Progress);
}

export function readStorage(storage: KVStorage | null | undefined): ProgressLike {
  if (!storage) return {};
  try {
    return JSON.parse(storage.getItem(LS_KEY) as string) || {};
  } catch (e) {
    return {};
  }
}

export const DRAFT_SAVE_DELAY_MS = 600;
export const COURSE_SAVE_DELAY_MS = 4000;

export function createProgressStore(opts: ProgressStoreOptions = {}): ProgressStoreApi {
  let mode: Mode = opts.mode || 'static';
  let storage: KVStorage | null = opts.storage || null;
  let remote: Remote | null = opts.remote || null;
  let cloud: CloudPush | null = opts.cloud || null;
  let onSaveError: (e: unknown) => void = opts.onSaveError || (() => {});
  const now = opts.now || (() => new Date());
  const timers = new Map<string, { id: ReturnType<typeof setTimeout>; run: () => Promise<boolean> }>();

  const api = createStore<ProgressState>()((set, get) => {
    const writeLocal = () => {
      if (storage) storage.setItem(LS_KEY, serialize(get()));
    };

    async function post(change: Change): Promise<{ saved?: string }> {
      if (mode === 'static') {
        writeLocal();
        if (cloud) cloud(progressOnly(get()));
        return {};
      }
      if (!remote) throw new Error('no local server');
      return (await remote(change, progressOnly(get()))) || {};
    }

    const soft = (change: () => Change): Promise<boolean> =>
      post(change()).then(
        () => true,
        e => {
          onSaveError(e);
          return false;
        },
      );

    const later = (key: string, delay: number, change: () => Change) => {
      const old = timers.get(key);
      if (old) clearTimeout(old.id);
      const run = () => {
        timers.delete(key);
        return soft(change);
      };
      timers.set(key, { id: setTimeout(run, delay), run });
    };

    async function saveNamed<R extends { file?: string }>(key: 'results' | 'writtenResults', url: '/api/results' | '/api/written-results', res: R, name: () => string): Promise<string> {
      const list = () => get()[key] as unknown as R[];
      const put = (xs: R[]) => set({ [key]: xs } as unknown as Partial<ProgressState>);
      const r: R = mode === 'static' ? { ...res, file: name() } : { ...res };
      put([...list(), r]);
      try {
        const { saved } = await post({ url, data: r } as unknown as Change);
        if (mode === 'static') return r.file as string;
        if (!saved) throw new Error('no file name');
        const done = { ...r, file: saved };
        put(list().map(x => (x === r ? done : x)));
        return saved;
      } catch (e) {
        put(list().filter(x => x !== r));
        onSaveError(e);
        throw e;
      }
    }

    return {
      ...normalize(readStorage(storage)),
      hydrated: opts.hydrated !== false,
      mode,

      saveResult: res => saveNamed('results', '/api/results', res, () => resultFileName(res.exam_id, now())),

      saveWrittenResult: res => saveNamed('writtenResults', '/api/written-results', res, () => writtenFileName(now())),

      answerPractice(id, status) {
        const event: PracticeEvent = { id, status, at: now().toISOString() };
        set({ practice: [...get().practice, event] });
        return soft(() => ({ url: '/api/practice', data: [event] }));
      },

      toggleBookmark(id) {
        const s = new Set(get().bookmarks);
        if (s.has(id)) s.delete(id);
        else s.add(id);
        set({ bookmarks: [...s] });
        return soft(() => ({ url: '/api/bookmarks', data: get().bookmarks }));
      },

      saveSettings(change) {
        set({ settings: Object.assign({}, get().settings, change) });
        return soft(() => ({ url: '/api/settings', data: get().settings }));
      },

      gradeWritten(id, grade, examId) {
        const e: WrittenGrade = { id, grade, at: now().toISOString() };
        if (examId) e.exam = examId;
        set({ written: [...get().written, e] });
        return soft(() => ({ url: '/api/written-grade', data: [e] }));
      },

      saveDraft(id, text) {
        const drafts = { ...(get().drafts || {}) };
        if (text.trim()) drafts[id] = text;
        else delete drafts[id];
        set({ drafts });
        later('drafts', DRAFT_SAVE_DELAY_MS, () => ({ url: '/api/drafts', data: get().drafts }));
      },

      markClass(v, change) {
        const course = get().course || {};
        set({ course: Object.assign({}, course, { [v]: Object.assign({}, course[v] || {}, change, { at: now().toISOString() }) }) });
      },

      saveCourse(immediately) {
        const change = (): Change => ({ url: '/api/course', data: get().course });
        if (immediately) {
          const old = timers.get('course');
          if (old) clearTimeout(old.id);
          timers.delete('course');
          return soft(change);
        }
        later('course', COURSE_SAVE_DELAY_MS, change);
      },

      async deleteResults(files, written = []) {
        const s = get();
        const next = removeResults(s, files, written);
        if (!next) return;
        const before = { results: s.results, writtenResults: s.writtenResults, deleted: s.deleted };
        set({ results: next.results, writtenResults: next.writtenResults, deleted: next.deleted });
        try {
          await post({ url: '/api/delete-results', data: { files: [...new Set([...files, ...written])] } });
        } catch (e) {
          set(before);
          onSaveError(e);
          throw e;
        }
      },

      mergeIn(other) {
        set(mergeProgress(progressOnly(get()), other));
        if (mode === 'static') writeLocal();
      },

      async importProgress(text) {
        let data: ProgressLike | null;
        try {
          data = text.length > MAX_IMPORT_CHARS ? null : cleanProgress(JSON.parse(text));
        } catch (e) {
          return 'bad-file';
        }
        if (!data) return 'bad-file';
        set(mergeProgress(progressOnly(get()), data));
        data = data || {};
        try {
          if (mode === 'static') {
            writeLocal();
            if (cloud) cloud(progressOnly(get()));
          } else {
            const st = get();
            const gone = new Set(st.deleted);
            for (const r of data.results || []) {
              if (r.file && !gone.has(r.file) && !st.results.some(x => x !== r && x.file === r.file)) await post({ url: '/api/results', data: r });
            }
            for (const r of data.writtenResults || []) if (!gone.has(r.file)) await post({ url: '/api/written-results', data: r });
            if ((st.deleted || []).length) await post({ url: '/api/delete-results', data: { files: st.deleted as string[] } });
            if ((data.practice || []).length) await post({ url: '/api/practice', data: data.practice as PracticeEvent[] });
            if ((data.written || []).length) await post({ url: '/api/written-grade', data: data.written as WrittenGrade[] });
            await post({ url: '/api/bookmarks', data: st.bookmarks });
            await post({ url: '/api/drafts', data: st.drafts });
            await post({ url: '/api/settings', data: st.settings });
            await post({ url: '/api/course', data: st.course });
          }
        } catch (e) {
          onSaveError(e);
          return 'failed';
        }
        return 'ok';
      },

      exportProgress() {
        return { fileName: 'livemcq-progress-' + ymd(now()) + '.json', text: JSON.stringify(progressOnly(get()), null, 1) };
      },

      replaceAll(raw) {
        set({ ...normalize(raw), hydrated: true });
      },

      async flushPending() {
        const runs = [...timers.values()];
        runs.forEach(t => clearTimeout(t.id));
        await Promise.all(runs.map(t => t.run()));
      },

      clearLocal() {
        if (storage) storage.removeItem(LS_KEY);
      },
    };
  });

  return Object.assign(api, {
    configure(config: ProgressStoreConfig) {
      if (config.mode) mode = config.mode;
      if (config.storage !== undefined) storage = config.storage;
      if (config.remote !== undefined) remote = config.remote;
      if (config.cloud !== undefined) cloud = config.cloud;
      if (config.onSaveError !== undefined) onSaveError = config.onSaveError || (() => {});
      const patch: Partial<ProgressState> = { mode };
      if (config.hydrated !== undefined) patch.hydrated = config.hydrated;
      api.setState(patch);
    },
  });
}

