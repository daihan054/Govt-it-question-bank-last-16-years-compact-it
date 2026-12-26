/* Shapes of the JSON files that scripts/build_next_data.py writes into public/data/ (served at <base>/data/).
   Field names are exactly the JSON's. Question fields are bank.py's, unchanged. */

export type Source = 'previous' | 'practice';
/* index 0 = previous, 1 = practice (DataIndex.sources) */
export type SourceIndex = 0 | 1;
export type PerSource = [number, number];

/* mcq/<topic>.json: Question[] in bank order */
export interface Question {
  id: string;
  topic: string;
  source: Source;
  sub: string;
  theory: string;
  q: string;
  options: string[];
  answer: number | null;
  answerText: string;
  tag: string;
  exams: string[];
  conflict?: true;
  hasExpl?: 1;
}

/* explanations/<topic>.json, answers/<topic>.json: {id: markdown} */
export type TextById = Record<string, string>;

/* written/<topic>.json: WrittenQuestion[] in written order (most asked first) */
export interface WrittenQuestion {
  id: string;
  topic: string;
  sub: string;
  theory: string;
  q: string;
  tag: string;
  exams: string[];
  asked: number;
}

export interface McqSub {
  sub: string;
  n: PerSource;  /* questions */
  g: PerSource;  /* gradable: answer !== null && options.length > 1 */
  e: PerSource;  /* exam pool: gradable && !conflict */
  at: PerSource; /* position of the first question in bank order, -1 if none */
}

export interface McqTopic {
  topic: string;
  name: string;
  general: boolean;
  subs: McqSub[]; /* in order of first appearance */
}

export interface WrittenTopic {
  topic: string;
  name: string;
  general: boolean;
  n: number;
  subs: { sub: string; n: number }[]; /* in order of first appearance */
}

/* exams.json and DataIndex.exams */
export interface SavedExam {
  id: string;
  title: string;
  minutes: number;
  ids: string[];
}

export interface HandnoteRef {
  id: string;
  topic: string;
  title: string;
}

export interface HandnoteGroup {
  id: string; /* 'topic' | 'petrobangla' | 'focus' */
  title: string;
  intro?: string;
  docs: HandnoteRef[];
}

/* handnotes/<id>.json */
export interface Handnote extends HandnoteRef {
  body: string;
  group: string;
}

export interface SuggestionRef {
  id: string;
  title: string;
  docCount: number;
  imageCount: number;
}

/* suggestions/<id>.json: one job's pack */
export interface Suggestion {
  id: string;
  title: string;
  docs: { id: string; title: string; body: string }[];
  images: string[]; /* /repo/... */
}

export interface VivaRef {
  id: string;
  title: string;
}

/* viva/<id>.json */
export interface Viva extends VivaRef {
  body: string;
}

/* index.json */
/* pool.json: topic -> sub -> [previous ids, practice ids] of its gradable MCQs, in bank order */
export type Pool = Record<string, Record<string, [string[], string[]]>>;

export interface DataIndex {
  sources: [Source, Source];
  mcq: {
    count: number;
    order: [string, Source][]; /* (topic, source) runs: bank order = these runs one after another */
    topics: McqTopic[];        /* in order of first appearance */
  };
  written: {
    count: number;
    repeat: number; /* asked > 1 */
    topics: WrittenTopic[];
  };
  exams: SavedExam[];
  handnotes: HandnoteGroup[];
  suggestions: SuggestionRef[];
  viva: { intro: string; items: VivaRef[] };
}

/* ids.json: topic as an index into `topics`, in bank / written order */
export interface IdIndex {
  topics: string[];
  mcq: [id: string, topic: number, source: SourceIndex][];
  written: [id: string, topic: number][];
}

/* search.json, in bank / written order. MCQ text is q + ' ' + options.join(' '), as the old search matched it. */
export interface SearchIndex {
  mcq: [id: string, topic: string, source: Source, text: string][];
  written: [id: string, topic: string, q: string][];
}

/* jobs.json: one row per exam in first-seen order; tags that spell the same exam differently share a row (see scripts/build_next_data.py job_key) */
export interface Job {
  name: string;
  ids: string[]; /* MCQ ids, bank order */
  w: string[];   /* written ids, written order */
  aka?: string[]; /* the other spellings merged into this row, so an old /job/<name> link still finds it */
  added?: number; /* unix seconds of the first commit that added a question of this exam (absent without git history) */
}

/* images.json: decoded repo-relative path -> [width, height] */
export type ImageSizes = Record<string, [number, number]>;
