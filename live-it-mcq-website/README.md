# Live IT Written & MCQ Test

A Live MCQ style study site built from this repo's Markdown. It runs online on GitHub Pages
(**https://daihan054.github.io/Govt-it-BD-question-bank-encyclopedia/**) and on your own PC.

The site is an Expo (React Native for web) app: `src/`, `app.json`, `package.json`. The first version, a single
`app.js`, is kept in `legacy/` for one release. `ARCHITECTURE.md` explains how the whole site works: start there
before changing or debugging it.

## Run on your PC
The local app keeps your progress in `tracker/` instead of the browser. It needs Python 3, and Node 22 or newer
to build the app once:

```
cd live-it-mcq-website
npm ci
python3 scripts/build_next.py dist
```

Then start it as below; it opens `http://localhost:8000/Govt-it-BD-question-bank-encyclopedia/`. Run
`python3 scripts/build_next.py dist` again after `git pull` to get new or corrected questions. Without `dist/`
(or with `python3 serve.py --legacy`) the start scripts open the old app from `legacy/` at `http://localhost:8000`,
which reads the questions from the Markdown each time it starts.

## Run (Windows)
1. Install Python 3 once (tick "Add python.exe to PATH").
2. Double-click `start-exam.bat`. The browser opens the app.
3. Keep the black window open while studying; close it to stop.

## Run (Mac)
1. Python 3 is usually there already. If not, install it from python.org or run `xcode-select --install`.
2. Double-click `start-exam.command` in Finder. Terminal opens and the browser opens the app.
3. Keep the Terminal window open while studying; close it or press Ctrl+C to stop.

If macOS says the file "cannot be opened because it is from an unidentified developer" (this happens when the
repo was downloaded as a ZIP), right-click `start-exam.command` → Open → Open, once. Or run in Terminal:
`xattr -d com.apple.quarantine start-exam.command`. If it says you do not have permission, run
`chmod +x start-exam.command` in the `EXAM` folder.

Linux, or from any terminal: `python3 serve.py`. It works offline.

## MCQ
- Daily IT test and General test (the same paper all day), full model tests, custom exam, saved exams
- Timer, negative marking, auto-submit; a refresh does not lose answers
- Topic / subtopic practice, job solution by exam name (sorted by exam date, or "সাম্প্রতিক যোগ": the exams most recently added to the bank first), search, favourites
- Wrong and skipped questions come back after 1 day, then 3, 7 and 21 days
- **Quiz Master** — build a quiz from chosen subjects/subtopics with a live question count, by type
  (all / unseen / wrong+skipped / favourites) and your own negative marking
- In-exam question navigator + All/Answered/Unanswered filter; **audio read-aloud** (browser voice)
- **ব্যাখ্যা** opens in a focused pop-up (tap an image to zoom); each reviewed question shows your own history
- **Compass** — a readiness % and a topic heat map (green = strong, red = weak), from your own answers
- **Awards** — daily streak and badges; **তথ্য প্যানেল** — current-affairs notes you keep in `info-panel.md`

## Written
3,527 previous-year written questions, each with a model answer. A written answer cannot be auto-marked, so
the app makes you attempt it first and then grade yourself honestly — that grade is what schedules the revision.

- **Practice** — a topic or subtopic page lists all its questions, 20 a page, like the MCQ list. Under each
  question a collapsible "উত্তর লিখুন ও দেখুন" block holds the draft box and the model answer: read it, jot your
  points (or write on paper), reveal the model answer, then pick পারিনি / আংশিক / ভালো পেরেছি. পারিনি returns in 1 day, আংশিক in 3, ভালো in 7 then 21, then it is done.
- **Written exam** — daily (5 questions, 45 min), half (8 / 90 min), full (10 / 3 h, 2 of them general).
  The paper has a timer and a print button; you write on paper, then mark each answer against the model one.
  The result gives the score, the topic breakdown and every grade.
- **Reading mode** — question and answer together, like a book.
- **Priority** — inside a topic the subtopics are sorted by how many questions came from them, so the top ones
  are what the examiners actually ask. "বারবার আসা প্রশ্ন" lists the questions that appeared in more than one exam.
- Drafts you type are kept in `tracker/written-drafts.json`.

There is no merit list: this is a single-user app.

## Online (GitHub Pages)
Live site: **https://daihan054.github.io/Govt-it-BD-question-bank-encyclopedia/**

`.github/workflows/exam-site.yml` runs on every push to `main`: the unit tests (`npm test`), then
`scripts/build_next.py _site` (the question data as JSON, the app, and the question images under `repo/`), the
data check, the headless Chrome tests in `tests/`, and the GitHub Pages deploy. New or corrected questions appear
online about ten minutes after the push.

Old `#/topic/...` links of the first version keep working: they open the same page. The `/next/...` address
used while the new version was being built is gone; such a link shows "এই পাতাটা নেই".

- One-time setup: make the repo public, then Settings → Pages → Source: **GitHub Actions**.
- Online, progress is kept in the browser (localStorage). Settings → **Progress export / import** moves it
  between the local app, browsers and devices.
- **Google sign-in** (optional): create a Firebase project, enable Authentication → Google, create a
  Firestore database, paste `firestore.rules` into its Rules, add `<your-name>.github.io` under
  Authentication → Settings → Authorized domains, and put the web app's config into
  `src/state/sync/firebaseConfig.ts`. Signed-in users get their progress saved to their own account.
- Try the online build on your PC: `python3 scripts/build_next.py _site`, then `npm run test:server -- --site _site`
  serves it like GitHub Pages at `http://127.0.0.1:8775/Govt-it-BD-question-bank-encyclopedia/`.

## Your data
Everything is saved under `tracker/` (`results/`, `practice/`, `written/`, `written-results/`,
`written-drafts.json`, `bookmarks.json`, `settings.json`).
Commit and push it to keep progress across PCs. An unfinished exam is kept only in the browser.

## Files
| Path | What |
|---|---|
| `src/` | the app: routes in `src/app/`, components, state, data loaders (each folder has a README) |
| `scripts/build_next.py` | builds the site (data, app, images) into a folder: `_site` online, `dist` locally |
| `scripts/build_next_data.py`, `scripts/check_next_data.py` | the question data as JSON, and its check against the Markdown |
| `serve.py` | local server: the app from `dist/` plus the `/api/` endpoints that save to `tracker/` |
| `firestore.rules`, `src/state/sync/` | Google sign-in and cloud progress |
| `bank.py`, `notes.py` | read the questions and notes from the Markdown (`python bank.py` prints the counts) |
| `tests/` | headless Chrome tests of the built site (`tests/README.md`) |
| `legacy/` | the first version (`index.html`, `app.js`, `app.css`, `cloud.js`, `vendor/`), for one release; `scripts/build_site.py` builds it |
| `exams/`, `configs/`, `scripts/build_exam.py` | hand-reviewed saved exams |

MCQ questions are read from `1. All-previous-year-answer/mcq-answers/` (previous year) and
`3. Practice-answer-only/mcq-answer/` (practice) — the folders that carry the answers; Settings can leave the
practice ones out of exams. Written questions come from `1. All-previous-year-answer/written-answers/`,
`2. All-previous-year-question/written/` (previous year) and `3. Practice-answer-only/written-answer/` (practice).

Question-only mirrors for human reading (no answers, not read by the site) live in
`4. Practice-question-only/mcq-question/` and `4. Practice-question-only/written-question/`.

Questions without options are shown for reading only. Questions whose two copies disagree on the answer are marked
with a warning and left out of exams.
