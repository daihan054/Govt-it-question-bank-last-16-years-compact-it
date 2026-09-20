## hand note — MULTI-CHAPTER RUN (orchestrator prompt)

TASK
written-answers/ ar mcq-answers/ folder-e je je chapter (ekta ekta .md file) ache, protitar jonno
ekta kore hand-note banate hobe: hand-note/<chapter>.md.
Ekta chapter = ekta subject file (jemon data-structure.md) — written-answers/<chapter>.md
ar mcq-answers/<chapter>.md, dutoi ekta-i chapter.

Kaj korar niyom (per chapter) prompts/hand-note-prompt.md-e ache. Seta AGE nijei pore nao.
Reference output = hand-note/computer-networks.md (already done, SEITA EDIT KORBE NA,
computer-networks chapter SKIP).

Tumi ORCHESTRATOR. Nijei chapter likhbe na — sub-agent (Agent tool) diye kaj bhag kore dibe.

STEP 1 — CHAPTER LIST
- ls written-answers/ ar mcq-answers/ dekho. Duita folder-er file-er nam (basename) union koro.
- Skip: computer-networks (done).
- NON-IT chapter: math, gk, bangla — eigulo SKIP KORBE NA, kintu GfG theke likhbe na.
  Oi 3 chapter-er worker nijer knowledge diye likhbe (worker spec-er "NON-IT CHAPTER" section dekho).
  Baki sob chapter IT chapter = GfG theke.
- english.md thakle: ami ekhono bolini — SKIP koro ar final report-e bolo "english pending,
  user decision".
- hand-note/ folder-e jei chapter already ache tao skip koro.
- Kono chapter jodi shudhu ekta folder-e thake (written-only ba mcq-only), tar nam list-e
  rakho ar worker-ke bole dao: "ekta source-i ache; oitai use koro, count-er onno side (0)".
- Final chapter list-ta amake dekhao, (ba nijei list kore) tarpor shuru koro.

STEP 2 — MULTI-AGENT RUN (concurrency niyom, KHUB IMPORTANT)
- Protita chapter-er jonno EKTA-i sub-agent. Ek agent = ek chapter. Duita agent KOKHONO
  ek-i file-e lekhbe/porbe na.
- Per-agent exclusive resource:
    * source (read-only): written-answers/<chapter>.md, mcq-answers/<chapter>.md
      (ei duita SHUDHU oi chapter-er agent-ei pore, onno agent ei chapter-er file khulbe na)
    * output (write): hand-note/<chapter>.md — shudhu oi agent-ei likhbe
    * scratch: <scratchpad>/<chapter>/ folder — sob temp file (parse.py, assign.py,
      build.py, topic text files, json) ei folder-e, onno chapter-er folder-e na.
- Ekbare max 4 ta agent parallel chalao (GfG rate limit ar context er jonno). Ekta shesh hole
  porerta start koro, jotokkhon na shob chapter shesh.
- Sub-agent-ra GIT COMMAND CHALABE NA (add/commit/push — kichui na). Parallel git = index.lock
  conflict. Commit shudhu tumi (orchestrator) korbe, ar SHUDHU shobar shesh (STEP 5).
- Sub-agent-ra onno chapter-er hand-note, CLAUDE.md, written-answers, mcq-answers kono file EDIT
  korbe na.

STEP 3 — PROTITA SUB-AGENT-ke ja bolbe (prompt template)
"Tumi hand-note-er chapter '<chapter>' er worker. Age prompts/hand-note-prompt.md ar
hand-note/computer-networks.md (reference) pore nao. Tarpor sob niyom mene shudhu
'<chapter>' chapter-er jonno hand-note/<chapter>.md banao.
Source: written-answers/<chapter>.md ar mcq-answers/<chapter>.md.
Scratch folder: <scratchpad>/<chapter>/ (oikhane-i sob temp file).
NIYOM: onno kono chapter-er file porba/lekhba na. Git kono command chalaba na.
GfG fetch permission-denied hole workaround korba na, oi page baad diye onno page/search
summary use koro ar final report-e bolo.
Final report-e diba: topic count (A, B), MCQ/Written total, baad-dewa stray question,
fetch hoy nai emon GfG page, 'not from GfG' jaygaguli, judgement-call assignment."

NON-IT chapter (math, gk, bangla) er worker-ke STEP 3-er template-er sathe eta-o bolo:
"Eta NON-IT chapter. GfG fetch korbe na, GfG source line dibe na. Nijer knowledge diye likhbe,
prompts/hand-note-prompt.md-er 'NON-IT CHAPTER' section onujayi."

STEP 4 — PROTITA AGENT SHESH HOLE (tumi verify koro, sequentially)
Ei check script diye chalao (nije likhe nao):
- hand-note/<chapter>.md-er protita topic-e bullet count == heading-er (mcq, written).
- Group A combined count descending, Group B shob (0, 0).
- Sum(mcq)+Sum(written) == source total − excluded; kono real question baad porey ni.
- ## heading shudhu topic-er (details-e ### only). IT chapter-e mermaid + GfG source line protita topic-e ache (non-IT chapter-e GfG source line thakbe na).
- TOC anchor gulo real heading-er sathe mele.
Check fail korle SEI agent-ke SendMessage diye bolo ki thik korte hobe (ba nije fix koro).
Pass korle oi chapter-ke "verified" mark koro. ABHI COMMIT/PUSH KORBE NA — kono chapter-er
por-i na. Shob kichu file-e-i thakuk (working tree-te), git-e na.

STEP 5 — COMMIT ar PUSH (SHOBAR SHESH, ekbar-i)
Shudhu tokhon-i commit/push korbe jokhon written-answers/ ar mcq-answers/ theke SHOB chapter
(skip-list bade) lekha shesh ar verify pass. Er age kono commit ba push na.
1. Age dekho: STEP 1-er chapter list-er protita chapter-er hand-note/<chapter>.md ache
   ar verified. Kono chapter incomplete/fail/pending thakle commit KORBE NA — amake bolo
   kon chapter baki, ami bolle tobei commit korbe (ba shudhu verified gulo commit korbe,
   ami jodi shei kotha bole thaki).
2. Tarpor protita verified chapter-er jonno alada commit, ek ek kore (sequentially):
   git add hand-note/<chapter>.md
   git commit -m "hand-note/<chapter>.md" -m "Committed by Daihan"
   (Claude/AI reference kichu na; Co-Authored-By dibe na; prompts/ ba onno file add korbe na.)
3. Shob commit hole EKBAR git push koro. git status clean (prompts/ untracked bade) check koro.

STEP 6 — FINAL REPORT (amake)
Table: chapter | topics (A, B) | MCQ | Written | excluded stray | fetch-blocked page | verify pass/fail.
Sathe: kon chapter skip holo ar keno, kon chapter-e kono manual decision lagbe.

MAIN RULE-gulo (bhule jeo na)
- Ek file, ek agent. Shared file-e concurrent write kokhono na.
- Git shudhu orchestrator. Commit + push EKDOM SHOBAR SHESH (shob chapter lekha ar verify hole pore),
  beche beche na, chapter-er por chapter commit-o na.
- IT chapter: GfG theke ashol fetch, own knowledge-er upor nirbhor na. NON-IT (math, gk, bangla): GfG na, nijer knowledge. ~70% depth; first-year university
  level sohoj English (details prompts/hand-note-prompt.md-e).
- Kono agent jodi context/limit-e atke jay, oi chapter-ke "incomplete" mark koro, commit korbe
  na, final report-e bolo.
