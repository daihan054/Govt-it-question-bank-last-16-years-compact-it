# src/data: the question bank for the new site

The Markdown in the repo is the only source. `scripts/build_next_data.py` parses it with `bank.py`,
`notes.py` and `serve.py` (the same parsers as the old site) and writes JSON into `public/data/`
(git-ignored). `expo export` copies that folder to `<site>/data/`; `dataUrl(path)` in
`src/lib/assets.ts` builds the URL. `scripts/build_next.py` runs the data build before the export.

```
python3 live-it-mcq-website/scripts/build_next_data.py     # writes public/data/
python3 live-it-mcq-website/scripts/check_next_data.py     # compares it with bank.py / notes.py, checks images
```

## Files

| File | Content | Load it |
|---|---|---|
| `index.json` (`DataIndex`, ~14 KB gzip) | MCQ topics with name, `general`, subtopics with per-source counts; bank order runs; written topics and subtopics with counts; saved exams; hand-note groups, suggestion and viva lists | at start |
| `ids.json` (`IdIndex`, ~100 KB gzip) | every MCQ id with topic and source, every written id with topic, in bank / written order | when a screen needs to resolve ids it did not load (due counts, favourites, wrong list, history, saved exams) |
| `images.json` (`ImageSizes`, ~20 KB gzip) | `[width, height]` of every image the data shows, keyed by decoded repo-relative path | at start |
| `mcq/<topic>.json` (`Question[]`) | the topic's MCQs, bank.py's fields, no `explanation`; `hasExpl: 1` when there is one | per topic |
| `explanations/<topic>.json` (`TextById`) | `{id: explanation}` | when an explanation is opened |
| `written/<topic>.json` (`WrittenQuestion[]`) | the topic's written questions, no answer | per topic |
| `answers/<topic>.json` (`TextById`) | `{id: model answer}` | when an answer is shown |
| `search.json` (`SearchIndex`, ~660 KB gzip) | `[id, topic, source, q + ' ' + options]` per MCQ, `[id, topic, q]` per written question | search screen only |
| `jobs.json` (`Job[]`) | one row per exam with the ids of its MCQs (`ids`, all sources, bank order) and of its written questions (`w`, written order). An exam tag loses a trailing source note (`habib collection N`, `debug it`, `bscs N`); a tag naming two exams (`A 2017, B 2018`) counts for both; a tag that is not an exam (a practice set, a current-affairs prediction) makes no row. Spellings of one exam that differ only in case, spaces, punctuation, date separators, `Ltd.`/`Limited`/`PLC`, `&`/`and`, `Bank`/`Banks`, `Tech.`/`Technical`, an initials note like `(AP)` or `ICB` spelled out share a row, named by the tidiest spelling; the others are in `aka` so an old `/job/<name>` link still opens it. `added` is the unix time of the first commit that added a question of the exam, read from the git history of the numbered bank folders (left out without history, so CI checks out with `fetch-depth: 0`); the screen can sort by it ("সাম্প্রতিক যোগ") | job solutions screen |
| `exams.json` (`SavedExam[]`) | hand-reviewed saved exams (also inside `index.json`) | rarely needed |
| `handnotes/<id>.json` (`Handnote`) | one hand note (`group` = its group id) | `hn/:group/:id` |
| `suggestions/<id>.json` (`Suggestion`) | one job's suggestion pack: all its documents and images | `sg/:id` |
| `viva/<id>.json` (`Viva`) | one write-up | `vv/:id` |
| `info-panel.md` | the info panel text | `info` |

Question ids are bank.py's and never change: saved progress, bookmarks and results are keyed by them.

Image and file links stay `/repo/...` as bank.py writes them. Pass every Markdown text through
`rewriteRepoLinks()` (`src/lib/assets.ts`) before rendering; the images are served by the old site.
`imageSize(sizes, src)` finds the size for any form of the src.

## Order

app.js kept everything in one array (`BANK`, `WRITTEN`); its tie order and its seeded shuffles (the daily
model tests) depend on that order. To get the same order:

- MCQ: `fetchTopics(topics)` / `fetchAllMcq()` merge topics by `index.mcq.order` (runs of `[topic, source]`).
  A single `mcq/<topic>.json` is already in bank order.
- Written: `fetchWrittenTopics(topics)` / `fetchAllWritten()` merge by `ids.json`'s written order (most asked first).
- Counts: `index` keeps topics and subtopics in order of first appearance; `select.ts` sorts them the way app.js did.

## Counts in index.json

`index.mcq.topics[].subs[]` has pairs indexed by source (`index.sources`: 0 = previous, 1 = practice):
`n` questions, `g` gradable (`answer !== null && options.length > 1`), `e` exam pool (gradable and not `conflict`),
`at` the bank position of the first question (-1 if none). The setting `questionSource`
(`'both' | 'previous' | 'practice'`) decides which sources count; use the helpers in `select.ts`.

## Loaders (`loaders.ts`, plain promises, one request per file shared with the hooks)

- `loadIndex()`, `loadIds()`, `loadTopicMcq(topic)`, `loadExplanations(topic)`, `loadSearchIndex()`, `loadWrittenTopic(topic)`,
  `loadAnswers(topic)`, `loadHandnote(id)`, `loadSuggestion(id)`, `loadViva(id)`, `loadExams()`, `loadJobs()`,
  `loadImageSizes()`, `loadInfoPanel()` (text). A missing explanations / answers / images / info file resolves to `{}` / `''`.
- `fetchTopics(topics)`: MCQs of several topics in bank order (custom exam, quiz master, model tests, "all subjects").
- `fetchAllMcq()`: every MCQ in bank order (app.js's `BANK`).
- `fetchWrittenTopics(topics)`, `fetchAllWritten()`: the same for written (app.js's `WRITTEN`).
- `imageSize(sizes, src)`: `[width, height]` or `undefined`.

## Hooks (`queries.ts`, TanStack Query; the root layout provides the `QueryClient`)

Everything is static, so every query has `staleTime` and `gcTime` `Infinity`.

- `useIndex()`: `DataIndex`
- `useIds()`: `IdIndex`
- `useTopicMcq(topic)`: `Question[]`
- `useExplanations(topic)`: `TextById`
- `useSearchIndex()`: `SearchIndex`
- `useWrittenTopic(topic)`: `WrittenQuestion[]`
- `useAnswers(topic)`: `TextById`
- `useHandnote(id)`, `useSuggestion(id)`, `useViva(id)`: one document
- `useExams()`: `SavedExam[]`
- `useJobs()`: `Job[]`
- `useImageSizes()`: `ImageSizes`
- `useInfoPanel()`: `string`
- `dataKeys`: the query keys, for `prefetchQuery` / `setQueryData`.

The per-topic and per-document hooks stay idle while their argument is `undefined` or `''`.
`queries.ts` re-exports `fetchTopics`, `fetchAllMcq`, `fetchWrittenTopics`, `fetchAllWritten` and `imageSize`.

## Selectors (`select.ts`, pure functions over `DataIndex` / `IdIndex`)

- `mcqTopicCounts(index, src)`: app.js `topics()`, `{key: topic, n}` most first
- `mcqSubCounts(topic, src)`: the subtopic tiles of a topic, most first
- `examSubs(topic, src)`: subtopics with exam-pool questions (for ticks and `topicDone`)
- `visiblePool(pool, src)`: `pool.json` (`usePool()`) as app.js `poolBySub()` ids, `topic + SEP + sub` -> visible gradable ids; a subtopic's tick needs every one of them last answered correctly in a subject exam (`coverage()` in `src/lib/exam.ts`)
- `mcqCount(topic, src)`, `gradableCount(topic, src)`, `visibleMcqCount(index, src)`
- `writtenTopicCounts(index)`: app.js `wTopics()`; `writtenSubCounts(topic)`
- `findMcqTopic(index, topic)`, `findWrittenTopic(index, topic)`
- `mcqIdMap(ids)`: `Map<id, {topic, source}>`; `writtenIdMap(ids)`: `Map<id, topic>`
- `isShown(source, src)`: app.js `isVisible` for a known question

Display names (`name`) and `general` come from app.js's `NAMES` and `GENERAL`, copied into the build script.
