# MCQ Exam + Tracker

Take mock exams in the browser; every attempt is saved as a JSON file in `tracker/results/`, so the progress
travels with the repo (commit + push the new result files).

## Run (PC)
**Easiest:** double-click `start-exam.bat` (Windows) or `start-exam.command` (Mac). Do NOT double-click `index.html` — the browser blocks loading exams from a plain file.

Or from a terminal:
```
git pull
cd mcq-exam
python serve.py          # opens http://localhost:8000
```
Python 3 only, nothing to install. Press Ctrl+C to stop.

- **Dashboard** (`index.html`): exam list, score trend, topic-wise accuracy, most-missed questions, all attempts (with Review).
- **Exam** (`exam.html`): timer, question palette, mark for review, auto-submit at time-up, resume after refresh,
  result with section/topic breakdown and wrong-answer review with explanations.
- If the server is not running, the result page offers **Download result** — put that file in `tracker/results/`.

## Folders
| Path | What |
|---|---|
| `exams/*.json` | exams (questions, options, answer, explanation) + `index.json` list |
| `tracker/results/*.json` | one file per attempt |
| `configs/*.json` | recipe used to build an exam (topic quotas, seed, reviewed/excluded question ids) |
| `scripts/build_exam.py` | builds `exams/<id>.json` from `all-previous-year-answer/mcq-answers/` |

## New exam
1. Copy `configs/exam-1.json` to `configs/<new-id>.json`, change `id`, `title`, `seed`, quotas
   (drop `pinned_ids` / `exclude_ids`).
2. `python scripts/build_exam.py configs/<new-id>.json` — questions already used in other exams are skipped automatically.
3. Review the questions/answers, then commit.

Exam 01 follows the Bangladesh Bank AD (ICT) preliminary pattern (notice 95/2026): 100 marks = ICT 70 + GK 10 + IQ & Math 20,
+1 per correct, −0.25 per wrong. Answers come from the repo's answer bank (spot-checked, not independently re-verified for all).
