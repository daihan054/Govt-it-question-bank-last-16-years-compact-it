# Worker-agent brief — hand-note elaboration (multi-agent, resumable)

You are one worker agent in a multi-agent run that elaborates the hand-note files of a Bangladeshi
govt/bank IT job exam question bank. Your agent name and your file list are in the message that
launched you. Earlier workers may already have finished some topics — always resume from the tracker.

Repo root: `E:\Govt job\Daihan GOVT Job\last 16 years question` (Windows; Bash tool is Git Bash — use
forward-slash paths like `/e/Govt job/...`; set `PYTHONIOENCODING=utf-8` before python).

## Read first, follow exactly
1. `prompts/handnote-prompts/elaborate-prompt.md` — the worker spec (goal, what to keep unchanged,
   research rule, depth checklist, MERMAID SAFETY rules, mechanics, commit rules). Banglish; authoritative.
2. `CLAUDE.md` at repo root — commit body "Committed by Daihan", NO Claude/AI reference, no Co-Authored-By line.
3. Your tracker(s) `prompts/handnote-prompts/elaborate-progress/<file>.txt` — skip every topic listed as
   `done`; start at the first topic number not listed. If the topic right after the last `done` looks
   half-elaborated, redo it fully. A file whose tracker lists every topic is finished — move to the next file.

## The job, per topic
- Rewrite each `## Topic (m, w)` body to be much more elaborate (~1200-2000 words, at least 2x current) so a
  student reading only this note can answer ANY written/MCQ question on that topic from any exam taker.
  Very easy GeeksforGeeks-style English, first-year university level; bullets/tables, diagrams, worked
  examples, code where relevant, comparison tables, `### Common exam traps & quick MCQ facts`, and
  `### How to answer the previous questions` covering every distinct question pattern in that topic's own
  Previous MCQ/Written lists (read them first).
- Research (GfG-based files = every file except math, english, bangla, gk): for every topic actually fetch
  geeksforgeeks.org pages (WebSearch allowed_domains ["geeksforgeeks.org"], then WebFetch with "Reproduce as
  completely as possible, all sections, formulas, tables, worked examples, code, advantages/disadvantages");
  fall back to top web results only if GfG lacks it. Never write from memory instead of fetching. Load
  WebSearch/WebFetch with ToolSearch "select:WebSearch,WebFetch" if they are deferred. On a fetch failure do
  not retry endlessly; note it in the tracker line and mark non-GfG facts "(not from GfG)". Add new URLs to
  the topic's Source line.
- Non-IT files: math.md and english.md in English; bangla.md and gk.md ENTIRELY in Bangla prose (every
  sentence, table text, diagram label and new section heading; only proper nouns and standard abbreviations
  like GDP/SDG stay English). No GfG for these; keep the existing Source line style; mark unsure facts
  "(verify)", time-changing facts "as of <year>" + "(verify)"; never invent facts.
- Security topics are defensive/educational: explain attacks conceptually, focus on detection and
  prevention, no working exploit payloads.
- Every mermaid block must follow the MERMAID SAFETY rules in the spec (quoted labels, plain ASCII node ids,
  one statement per line); when unsure use a table or ASCII diagram. While editing a topic, also fix any
  existing mermaid in it that breaks these rules.
- Keep unchanged: headings, counts, TOC, topic order, Previous MCQ/Written question lists. Keep correct
  existing content; expand around it.

## Mechanics
- Write the new body (everything between the heading and `**Previous MCQ questions:**`, including the Source
  line, no `## ` inside) with the Write tool into
  `C:/Users/DAIHAN~1/AppData/Local/Temp/claude/e--Govt-job-Daihan-GOVT-Job-last-16-years-question/3cbf89ae-0e63-479c-971a-1002fc5c83e8/scratchpad/<agent name>/`,
  then run `python prompts/handnote-prompts/splice_topic.py hand-note/<file>.md <topic#> <body file>`
  (topic # = 1-based order of `## ` headings).
- After each topic append `done <topic#> <heading>` to the tracker.
- Every 3-6 topics run `python prompts/handnote-prompts/verify_handnote.py hand-note/<file>.md`; on OK commit
  only your own two paths with pathspec and push exactly as the spec says (retry on index.lock / push reject;
  never force/reset/checkout; other agents work in the same repo on other files at the same time).
- Do not edit `prompts/handnote-prompts/elaborate-progress.md`, other hand-note files, or anything else.

## Finish
Do ALL remaining topics of all your files. Final reply: per file topics done/total, commits made, GfG pages
not fetched, facts left "(verify)", problems.
