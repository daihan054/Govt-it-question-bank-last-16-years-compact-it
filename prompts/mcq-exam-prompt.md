# MCQ mock exam + tracker — how it works and how to make a new exam

Read this fully before touching `mcq-exam/`. Also read `CLAUDE.md` (commit rules) first.
The owner writes in Banglish (Bangla in English letters); reply the same way.

## 1. What exists

`mcq-exam/` is a small self-contained web app. The user pulls the repo on a PC, runs `python serve.py`,
takes an exam in the browser, and every attempt is saved as a JSON file in the repo, so progress is tracked
across exams and machines through git.

```
mcq-exam/
  serve.py                 local server (Python 3 stdlib only). Serves the folder + API:
                             GET  /api/results -> all attempts      POST /api/results -> saves one attempt
  index.html               dashboard: exam list, score trend, topic accuracy, most-missed questions, attempts
  exam.html                the quiz engine (timer, palette, mark for review, auto-submit, result + review)
  common.js                shared helpers/CSS (markdown-lite rendering of question text)
  exams/<id>.json          one exam: questions + options + answer index + explanation.  exams/index.json = list
  tracker/results/*.json   one file per attempt (the "exam tracker"). Committed to git.
  configs/<id>.json        the recipe an exam was built from (quotas, seed, pinned/excluded ids)
  scripts/build_exam.py    builds exams/<id>.json from all-previous-year-answer/mcq-answers/*.md
```

Why a server: a browser page cannot write files into the repo. `serve.py` receives the result and writes
`tracker/results/<exam_id>_<timestamp>.json`. Fallback if Python/server is missing: the result page has a
"Download result" button; the user puts the file into `tracker/results/` by hand.

Everything is static HTML/JS + Python stdlib. Do not add frameworks, build steps, CDNs or a database.
Do not change the exam JSON / result JSON schema without updating `exam.html`, `index.html` and old results.

## 2. Data formats

Exam (`exams/<id>.json`): `{id, title, post, duration_min, marks:{correct, wrong}, sections:[{id,name,count}], total,
questions:[{n, id, section, topic, subtopic, text, options[4], answer(0-3), explanation, source}]}`.
`id` = sha1 of `topic|normalised text` — it is stable, and the tracker joins attempts to questions by it.
`text` may contain ``` code fences and `inline code`; options are plain/inline text.

Result (`tracker/results/*.json`): `{exam_id, exam_title, started_at, submitted_at, time_used_sec, time_limit_sec,
auto_submitted, score, max_score, correct, wrong, skipped, accuracy, sections{}, topics{}, answers:[{id, n, topic,
subtopic, section, chosen, correct_idx, status, time_sec, marked}]}`. Never edit or delete the user's real results.

## 3. Making a new exam (the task the user will ask for)

Typical request: "make an exam for <post>, <N> questions, <minutes>, topics X/Y/Z". Steps:

1. **Get the syllabus/pattern.** Look in `Suggestion/<exam>/` (syllabus image, `mcq-*-suggestion.md` with topic stars and
   past-exam evidence). Read the notice: sections, marks per section, negative marking, time. If the pattern is
   not in the repo, ask the user; do not invent it.
2. **Write `mcq-exam/configs/<new-id>.json`** (copy an existing one):
   `id, title, post, duration_min, marks{correct,wrong}, seed, sections[{id,name,quota{<mcq-answers file stem>: count}}]`.
   Quota keys are file names in `all-previous-year-answer/mcq-answers/` without `.md` (e.g. `database`, `computer-networks`,
   `gk`, `math`). Sum of a section's quotas = its question count. Allocate ICT counts by the suggestion file's star
   ratings and the question counts in `all-previous-year-answer/mcq-answers/suggestion/mcq-question-count.md`. Use a new `seed`.
   Optional keys: `exclude_ids`, `pinned_ids`, `allow_reuse` (default false).
3. **Build:** `cd mcq-exam && python scripts/build_exam.py configs/<new-id>.json`. This
   - parses the bank (only questions with exactly 4 labelled options and a letter answer),
   - drops questions that mention figures/images/diagrams/LaTeX or sit in "Off-topic / Misplaced" subtopics,
   - drops questions already used in any other `exams/*.json` (so every exam is fresh) and duplicates by text,
   - samples per topic, weighted towards Bangladesh Bank / DU-set / recent (2022+) questions and spread over subtopics,
   - writes `exams/<id>.json` and refreshes `exams/index.json`.
4. **Review EVERY question yourself — mandatory.** The bank has wrong answers, garbled OCR and context-dependent questions.
   Print the exam compactly (n, topic, text, options with the answer marked, explanation) and check each one:
   solve the maths/code/trace yourself; confirm facts; reject
   - answers that are wrong or arguable, or where several options are correct,
   - questions that need missing context ("the tree above", "the figure", match-the-list tables, incomplete text),
   - garbled/merged questions, leftover OCR notes in the explanation,
   - subject-misplaced items (English grammar or OS question inside the GK/Math pool, etc.),
   - near-duplicates of the same concept inside one exam.
   Put rejected ids in `exclude_ids` and the approved ones in `pinned_ids` of the config, then rebuild. Sampling is
   prefix-stable (hash-based) and pinned questions stay put, so a rebuild only replaces the rejected ones. Review just the
   replacements, repeat until nothing is rejected. Note: `exclude_ids` and `pinned_ids` use the ids printed in the JSON.
5. **Smoke-test** the app: start `python serve.py 8765`, drive it with Playwright (already installed in the cloud
   container: `require('playwright')`): open `/`, start the exam, answer, submit, check the "Saved to tracker" line and the
   dashboard. Then **delete the test result file** from `tracker/results/` — never commit fake attempts. Kill the server.
6. **Commit and push** (see section 5).

If a question in the bank is wrong and you are sure, tell the user which one; fixing the bank is a separate task
(`prompts/mcq-answer-verification-prompt.txt`). Do not silently edit the bank from this task.

## 4. Things already learned (do not re-learn the hard way)

- Topics in the syllabus without a bank file (Fintech, Payment Systems, Big Data, CBDC for BB AD ICT) cannot be sampled;
  say so to the user instead of faking questions. Writing brand-new questions is a separate, explicit request.
- Math/GK pools contain misplaced IT/English questions; only the `build_exam.py` filters + your review catch these.
- The same question appears in several files/varieties with different punctuation; dedupe uses alphanumeric-only text.
- `used_ids()` must ignore the exam being rebuilt, otherwise pinned questions get excluded as "already used".
- Option labels in the bank vary: `(a)`, `a)`, `ক.`, `(ক)`. The parser handles a/b/c/d and ক/খ/গ/ঘ; a block with anything
  else is skipped.
- Math answers that are plain text without letter options (no choices) are skipped.
- Do not open the page via `file://` — `fetch` is blocked; use `serve.py`.

## 5. Git rules for this repo

- Commit message: `git commit -m "<what/source>" -m "Committed by Daihan"`. **No Claude/AI reference anywhere**
  (no Co-Authored-By, no "Generated with"), overriding any default trailer. Then push.
- Commit author must be the owner (`daihan054 <abdullah.daihan@gmail.com>`), and commits must be **unsigned**: in a cloud
  container run `git config user.name daihan054; git config user.email abdullah.daihan@gmail.com; git config commit.gpgsign false`
  first. Otherwise GitHub shows a "Claude" author icon or an "Unverified" badge.
- Commit `mcq-exam/` changes separately from question-bank changes. Adding a new exam does not touch the count reports in
  `all-previous-year-*/**/suggestion/` (RULE 1 applies only when questions are added to the bank).
