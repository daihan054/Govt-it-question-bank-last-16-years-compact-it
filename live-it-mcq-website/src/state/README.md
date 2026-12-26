# User state, sync and logic

Ported from the old `app.js` / `cloud.js`. Saved data must stay readable by both sites, so the store, the merge rules and the cloud layout behave exactly like the old code (quirks included, listed at the end).

## Tests

```
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./src/lib/node-test-hooks.mjs --test 'src/state/**/*.test.ts' 'src/lib/**/*.test.ts'
```

Node 22.18+ runs the TypeScript directly. `node-test-hooks.mjs` lets Node resolve the extensionless imports that Metro and `tsc` use. Test files start with `/// <reference types="node" />` because TypeScript 6 no longer loads `@types/node` by default. Many tests run the real `app.js` / `cloud.js` functions next to the ports and compare the output (`src/lib/legacyApp.testutil.ts` pulls top-level functions out of `app.js`). Pure modules import nothing from React Native and use `import type` for types only.

## Files

| File | What |
|---|---|
| `types.ts` | `Progress` and its parts, `Change` (one per old `/api/...` POST), `RunningExam`, `RunningWritten`, `LS_KEY`, `KEEP` |
| `merge.ts` | `mergeProgress`, `mergeCourse`, `removeResults` |
| `progressStore.ts` | `createProgressStore()`: the Zustand vanilla store with all actions; `normalize`, `serialize`, `progressOnly` |
| `store.ts` | the app's store instance `progressStore`, hooks `useProgress`, `useSettings`, plus `getSettings`, `downloadProgress` |
| `session.ts` | the running MCQ exam (`livemcq-running`), running written exam (`livemcq-written-running`), dark flag (`livemcq-dark`) |
| `messages.ts` | the old alert and confirm texts |
| `useSync.ts` | `useSync()`, `startSync()`, `useSyncStatus`, `useAccount`, `signIn`, `signOut`, `toggleSignIn` |
| `sync/types.ts` | `SyncProvider`, `Account`, `SyncStatus`, `SavedExam` |
| `sync/connect.ts` | the startup flow (local server or static + Firebase) |
| `sync/firebase.ts`, `sync/cloudDocs.ts`, `sync/firebaseConfig.ts` | the Firestore provider (cloud.js) |
| `sync/localServer.ts` | the `serve.py` provider |

## Store

`localStorage['livemcq-state-v1']` holds exactly what the old site writes: `JSON.stringify` of the `KEEP` fields in this order, with no Zustand wrapper:

```ts
{
  results: Result[];             // MCQ exams, see Result in types.ts; file = "<exam_id>_<yyyymmddhhmmssmmm>.json"
  practice: PracticeEvent[];     // { id, status: 'correct' | 'wrong', at }
  written: WrittenGrade[];       // { id, grade: 'no' | 'part' | 'ok', at, exam? }
  writtenResults: WrittenResult[]; // file = "written_<stamp>.json"
  drafts: Record<questionId, string>;
  bookmarks: string[];           // MCQ and written ids
  settings: Settings;            // only what the user changed; read it through useSettings()/withDefaults()
  course: Record<classNumber, { t?, d?, done?, at? }>;
  deleted?: string[];            // tombstones: absent until the first delete or merge, like the old site
}
```

Both sites share the key while both are live. The new store loads an old snapshot unchanged and writes it back byte for byte (tested with real snapshots from the old site in `fixtures/`). When another tab (old or new site) writes the key, the store reloads it (`storage` event).

The state also has `hydrated` (false only on `localhost` until the local-server check is done) and `mode` (`'static'` or `'local'`).

### Reading

```ts
const results = useProgress(s => s.results);
const marked = useProgress(s => s.bookmarks.includes(id));
const settings = useSettings();          // withDefaults(): correct 1, wrong 0.25, cut 50, examDate '', questionSource 'both', perQSec 36
progressStore.getState()                 // outside React
```

Never select a freshly built object (`useProgress(s => ({...}))`); select the parts, or use `useMemo`.

### Actions (`progressStore.getState().<name>` or `useProgress(s => s.<name>)`)

| Action | Old code | Notes |
|---|---|---|
| `saveResult(res): Promise<file>` | `finish()` | names the file, appends, saves. On failure: rolled back, alert shown, rejects (keep the running exam then, like the old code) |
| `saveWrittenResult(res): Promise<file>` | `writtenGrade()` done | same |
| `answerPractice(id, 'correct' \| 'wrong')` | practice option click | resolves `false` after showing the alert if saving failed |
| `toggleBookmark(id)` | star click | |
| `saveSettings(change)` | `saveSettings()` | merges into `settings` |
| `gradeWritten(id, grade, examId?)` | `gradeWritten()` | |
| `saveDraft(id, text)` | `saveDraft()` | saved 600 ms later; blank text removes the draft |
| `markClass(v, change)` | `markClass()` | stamps `at`; does not save |
| `saveCourse(now?)` | `saveCourse()` | 4 s later, or at once with `true` |
| `deleteResults(files, writtenFiles?)` | `deleteResults()` | removes, adds tombstones; rolled back and rejects on failure |
| `exportProgress(): { fileName, text }` / `downloadProgress()` | `exportProgress()` | `livemcq-progress-<ymd>.json`, `JSON.stringify(_, null, 1)` |
| `importProgress(text): 'ok' \| 'bad-file' \| 'failed'` | `importProgress()` | show `MSG.importOk` / `MSG.importBadFile` yourself; failures already alerted |
| `mergeIn(other)` | `LIVEMCQ.merge` | used by sync |
| `replaceAll(raw)`, `flushPending()`, `clearLocal()` | | sync internals; pending saves are flushed on `pagehide` / tab hidden |

Failures of every save call `alert(MSG.saveFailedStatic | MSG.saveFailedLocal)` once, as `failed()` did. Callers do not alert again.

### Running exams

`session.ts`: `running()`, `keepRunning(S)`, `dropRunning()`, `wRunning()`, `keepWRunning(S)`, `dropWRunning()`, `isDark()`, `setDark(b)`. Same keys and JSON as the old site, so an exam started on one site continues on the other. Build the objects with `startExamState` / `startWrittenState` from `src/lib`.

## Sync

Call `useSync()` once in the root layout (it starts `startSync()`); it returns `SyncStatus`:

```ts
{ mode: 'static' | 'local' | null, ready: boolean, account: Account, exams: SavedExam[] | null }
Account = { signedIn, name?, email?, photo?, syncing?, ok? }   // same as the old LIVEMCQ.account
```

- On `localhost` / `127.0.0.1` it first asks `/api/state`. A JSON answer means `serve.py`: mode `local`, the store is replaced by the server state (no `localStorage`), every action POSTs to the same endpoint app.js used, and `status.exams` holds the server's saved exams. In static mode the saved exams come from `data/exams.json` (data loaders).
- Otherwise mode `static`: `localStorage`, plus Firebase loaded lazily (its SDK is in separate chunks). On sign-in: download `users/<uid>`, `mergeProgress` into the store, upload the merged copy, then every save is uploaded 1.5 s later, only the documents that changed. `account.syncing` / `account.ok` show progress like the old button (`⏳` / `⚠️`).
- `signIn()` (popup, falls back to redirect when the popup is blocked), `signOut()` (asks `MSG.signOutConfirm`, signs out, removes the browser copy, reloads), `toggleSignIn()`. In local mode `signIn()` shows `MSG.signInOff`.

Firestore layout (unchanged, see `firestore.rules`): `users/<uid>` `{json: {bookmarks, settings, drafts, course, deleted}}`, `users/<uid>/results/<file>`, `writtenResults/<file>`, `practice/<yyyy-mm-dd>`, `written/<yyyy-mm-dd>`; each document is `{json: <string>, at: serverTimestamp}`. Every tombstone deletes `results/<file>` and `writtenResults/<file>` once per session.

```ts
interface SyncProvider {
  kind: 'firebase' | 'local';
  account: Account;
  load(): Promise<LoadedProgress>;
  save(change: Change | null, full: Progress): Promise<{ saved?: string } | void>; // local: POST change.url; firebase: debounced upload of full
  flush(full: Progress): Promise<void>;                                          // firebase: upload now
  deleteResults(files, written, full): Promise<void>;
  onAuthChange(cb): () => void;
  signIn(): Promise<void>;
  signOut(): Promise<void>;
}
```

A Supabase provider can be added later behind the same interface.

## Pure helpers in `src/lib`

All take the question lists and progress as parameters; nothing reads global state.

- `dates.ts`: `ymd` (local day), `days`, `addDays`, `fmtTime`, `r2`, `fileStamp`
- `bn.ts`: `NAMES`, `tn`, `LETTERS`, `GENERAL`, `isGeneral`, `IT_TOPIC`. The old site shows Latin digits in numbers it computes (Bengali digits only inside fixed strings), so there is no digit converter.
- `settings.ts`: `withDefaults`, `perQSec`, `examMinutes`, `gradable`, `isVisible`, `visibleBank`, `examPool`
- `exam.ts`: `rng`, `shuffle`, `scale`, `IT_QUOTA`, `PRESETS`, `pick`, `presetExam`, `customExam`, `practiceAsExam`, `quizBase` / `quizTree` / `quizExam` / `quizSubKey`, `startExamState`, `toggleAnswer`, `secondsLeft`, `finishExam`, `resultFileName`, `writtenFileName`, `resultPct`, `resultTopics`, `SEP`, `TITLE_SEP`, `ALL_QUESTIONS`, `subKey`, `scopeTitle`, `scopeOf`, `scopeResults`, `examinedSubs`, `examSubs`, `topicDone`, `topicCounts`, `subCounts`, `examDateKey`, `examList`
- `history.ts`: `GAPS`, `progress` (MCQ spaced revision), `pending`, `dueToday`, `qStat`, `weakTopics`
- `written.ts`: `WGAPS`, `GRADES`, `writtenProgress`, `writtenDue`, `writtenWeak`, `writtenSeenCount`, `writtenRepeat`, `writtenNew`, `wTopics`, `WPRESETS`, `pickWritten`, `itWrittenTopics`, `presetWritten`, `presetWrittenExam`, `startWrittenState`, `writtenTimeUsed`, `gradeMarks`, `gradeFromInput`, `finishWritten`, `writtenResultTopics`, `writtenSubRows`
- `stats.ts`: `topicMastery`, `heatCls`, `compassStats`, `activityDays`, `streakDays`, `answeredCount`, `bestScore`, `awards`, `profileStats`, `homeCounts`
- `course.ts`: `courseLessons`, `cstat`, `courseDone`, `coursePct`, `courseSections`, `resumeLesson`, `classPct`, `watchChange`, `ENDED_CHANGE`, `youtubeStart`, `videoResumeAt`, save timings. The lesson list (`LESSONS`) and `YT_IDS` are data and are passed in.

Not ported here: the routine planner (`routine`, `lessonUnits`, `generalItems`), `LESSONS` / `YT_IDS`, Markdown rendering, explanation and answer loading.

## Quirks kept on purpose

1. `deleted` is missing from a snapshot until the first delete or merge; after any merge it is always present (maybe `[]`).
2. Merge: the other copy's `settings` win, the local `drafts` win; a result from the other copy without `file` is dropped; for the same file the local result wins; practice/written events are keyed by `id|at`.
3. `mergeCourse` adds `d: 0` / `t: 0` / `done: false` when both copies have the class; `at` stays missing if neither had one.
4. Compass accuracy is `NaN` once anything has been answered: app.js sums `t.correct`, which `topicMastery` never returns (`compassStats().acc`). The old page shows `NaN%`. Fix it in one place (`stats.ts`) if wanted.
5. `gradable` only excludes `answer === null`; `undefined` counts as gradable.
6. File names use the save time, not `submitted_at`; the local server names files its own way (`custom_2026-12-26T101530123456.json`).
7. Local-mode import POSTs every written result, practice and written event again (the server appends, so they repeat), and imported results get new server file names while memory keeps the old ones.
8. `progress()` sorts with a comparator that never returns 0.
9. Daily presets are seeded with `<key>-<ymd>`, so the day's exam is the same everywhere; other picks put unseen questions first.
10. Quiz Master with 0 negative marks stores `wrong: -0` (written as `0`).
11. `ymd` uses the local time zone, `addDays` works in UTC.

Two small additions that do not change saved data: pending draft/course saves are flushed when the tab is hidden or closed (the old site lost a draft typed in the last 600 ms), and a write by another tab reloads the store.
