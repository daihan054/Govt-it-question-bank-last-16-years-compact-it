## Hand-note ELABORATION — worker spec (one topic batch per iteration)

GOAL
`hand-note/*.md` er protita `## Topic` section ke aro elaborate kora, jate shudhu ei note pore
jekono IT/govt job exam (written + MCQ, jekono exam taker — BUET, DU, BIBM, IBA, AUST, MIST…) er
oi topic-er JEKONO question answer kora jay. Language: GeeksforGeeks style, KHUB SOHOJ English,
first-year university student bujhte parbe emon.

PROGRESS (multi-agent run)
- Overall tracker `prompts/handnote-prompts/elaborate-progress.md` — shudhu ORCHESTRATOR edit kore.
- Prottek file-er nijer tracker `prompts/handnote-prompts/elaborate-progress/<file>.txt` — oi file-er
  worker agent-i shudhu edit kore. Protita topic shesh hole ek line jog koro:
  `done <topic#> <heading>` (fetch fail hole: `done <topic#> <heading> | NOTE: <kon page fetch hoy ni>`).
- Shuru-te ei tracker pore porer pending topic theke continue koro (agent restart hole resume).

WHAT TO KEEP UNCHANGED (strict)
- `## Topic (m, w)` heading, TOC, topic order, counts — kichu bodlabe na.
- `**Previous MCQ questions:**` / `**Previous Written questions:**` list hubhu thakbe.
- Existing correct content muchbe na; shudhu expand / fix / reorganize korbe.
- Existing mermaid diagram rakho (dorkar hole improve).
- Source line thakbe; notun URL gulo oi line-e jog koro.

RESEARCH (IT file — CLAUDE memory rule, mandatory)
- Protita topic-e ashol geeksforgeeks.org fetch koro (WebSearch allowed_domains ["geeksforgeeks.org"]
  → WebFetch, prompt: "Reproduce as completely as possible, all sections, formulas, tables, worked
  examples, code, advantages/disadvantages"). 1-4 ta page; GfG-te na thakle top web result.
- Nijer memory theke GfG-r jaygay likhbe na. Fetch fail hole retry/workaround na; progress file-e
  note koro. GfG-te nai emon fact dile "(not from GfG)".
- GfG-based file: math, english, bangla, gk BADE shob (mechanical-engineering, image-processing,
  ms-office soho).
- Non-IT (math, english, bangla, gk): GfG lagbe na (original prompt-er moto own knowledge, source line
  `*Source: own knowledge (not GfG)*` jemon ache temon), kintu fact sure na hole "(verify)" likho;
  GK-te change-hoy emon fact-e "as of <year>" + "(verify)". Math-e protita topic-e formula +
  3-4 step-by-step solved example + shortcut + common mistake.
- Language: `gk.md`, `bangla.md` → shompurno Bangla prose. `math.md` → English (proyojone Bangla term).
  `english.md` → English.

DEPTH (what "elaborate" means)
Protita topic-e target ~1200-2000 words (boro Group A topic e beshi; current word count-er kom
kore 2x). Must contain, jeta topic-e khate:
1. Definition (simple first, then technical term) + why it exists / real-life analogy.
2. How it works — numbered step-by-step.
3. Types / variants — each with 2-4 lines + example.
4. Formula(s) with every symbol explained + at least 2 fully worked numeric examples
   (calculation topics: 3-4 examples of DIFFERENT question styles seen in the previous-question list).
5. Code / command / query / circuit where relevant (C, Java, SQL, Linux, pseudocode) with
   line-by-line explanation and expected output.
6. Comparison table(s) with close concepts (X vs Y — exam favourite).
7. Advantages / disadvantages / applications.
8. `### Common exam traps & quick MCQ facts` — 8-15 one-line facts (numbers, full forms, defaults,
   "which is not…" style).
9. `### How to answer the previous questions` — topic-er question list pore, protita DISTINCT
   question PATTERN (not every duplicate) er jonno 1-4 line answer/approach. Question gulo-r answer
   jeno note-er content theke pawa jay — na gele content expand koro.
- Sub-heading shudhu `###` / `####` (never `##` inside a topic).
- Mermaid / table / ASCII diagram; image link na. Code fence always closed.
- MERMAID SAFETY (GitHub "Unable to render rich display" error ekhan thekei ashe):
  - Node id shudhu ASCII letter/digit (`A`, `n1`, `step2`); id hishebe `end`, `graph`, `style`,
    `class`, `subgraph` na.
  - Protita label double quote-e: `A["Stack (LIFO)"]`, `B{"x > 0?"}`, edge label `-->|"yes"|`.
    Label-er bhitore `"` dorkar hole `#quot;` likho. Label-e `[ ] { } ( ) | < > ; # &` thakle quote chara chalabe na.
  - Ek line-e ek statement; `;` diye line jora na. Bangla label-o quote-e.
  - Flowchart-e `flowchart TD` / `flowchart LR` use koro; `sequenceDiagram`/`stateDiagram-v2`
    hole oi diagram-er syntax mene choli (participant nam-e space thakle `participant A as "..."`).
  - Shondeho hole mermaid bad diye markdown table ba ``` ASCII diagram dao.
- Bullet/table beshi, wall of text na. Choto bakko.

MECHANICS
- Topic body edit: scratchpad-e `<file>__<n>.md` e notun body likho, tarpor splice script
  (`prompts/handnote-prompts/splice_topic.py`) diye heading theke `**Previous MCQ questions:**`
  (ba porer `## `) porjonto replace koro. Count/TOC change hobe na.
- Verify after each file batch: heading set unchanged, TOC anchors resolve, question-list lines
  unchanged (multiset), no `## ` added, fences balanced.

COMMIT (CLAUDE.md RULE 2) — onek agent ek-i repo-te parallel kaj korche, tai:
- Prottek 3-6 topic batch shesh hole verify script chalao, pass korle SHUDHU nijer duita path commit koro
  (pathspec diye, jate onno agent-er stage kora file na jay):
  `git add hand-note/<file>.md prompts/handnote-prompts/elaborate-progress/<file>.txt`
  `git commit -m "hand-note/<file>.md" -m "Committed by Daihan" -- hand-note/<file>.md prompts/handnote-prompts/elaborate-progress/<file>.txt`
  tarpor `git push`. Kono Claude/AI reference na (Co-Authored-By ba "Generated with" kichui na).
- `index.lock` / push reject error hole 20-40 sec opekkha kore abar chesta koro (5 bar porjonto);
  push reject hole `git pull --rebase` tarpor push. Kokhono `--force`, `reset --hard`, `checkout --`
  ba onno agent-er file touch korbe na.
- Onno kono file edit korbe na (overall tracker, onno hand-note file, prompts er onno file).
