## hand note prompt — ONE CHAPTER (worker spec)

SUBJECT = ai-and-ml   (IT chapter — GfG-based, RULE 1 projojjo)

TASK
"all-previous-year-answer/written-answers/ai-and-ml.md" ar "all-previous-year-answer/mcq-answers/ai-and-ml.md" ke ekta "chapter" hisebe dhore,
ekta hand-note banate hobe: "hand-note/ai-and-ml.md"
("hand-note/computer-networks.md" already ache — SEITA-I REFERENCE. Age oita pore nao,
format, depth, style hubhu oi-rokom hobe. Oi file er kono kichu edit korbe na.)

CHAPTER-SPECIFIC NOTE (ai-and-ml)
- mcq file-e prai shob question genuine AI/ML concept (~18). written file-e kintu
  "Artificial Intelligence & Machine Learning" section-e onek stray question ache
  (cybersecurity, math/aptitude, essay/composition, database, GK, modulation ityadi).
  Section-er nam-er upor bharosha na kore protita question nijer chokhe dekho;
  genuine AI/ML na hole BAAD dao (RULE 3).
- Written-er onno section gulo (jemon Expert Systems, Neural Networks, Search etc.)
  real AI/ML topic hole unify koro.
- Topic-er example: Supervised/Unsupervised/Reinforcement Learning, Regression,
  Classification, Overfitting/Underfitting, Neural Networks, Expert Systems, AI Search,
  Evaluation Metrics, Clustering, NLP/Computer Vision — file dekhe ashol list banao.
- GROUP B: ML/AI-er emon topic jegulo ekhono question-e ashe ni kintu ashte pare
  (jemon Decision Tree, SVM, K-Means, Gradient Descent, Bias-Variance, CNN/RNN,
  Generative AI/LLM) — question pattern dekhe nije decide koro.
Onno kono file touch korbe na. all-previous-year-answer/written-answers/ ar all-previous-year-answer/mcq-answers/ er kono question/answer/
heading/count change hobe na — shudhu PORA hobe.

GOAL
Note pore student jeno oi topic-er JEKONO question (notun angle theke holeo) answer korte pare.
Tai short teaser na — protita topic-er details hobe boro, self-contained, exam-ready.

NON-IT CHAPTER (math, gk, bangla) — ei section shudhu ei 3 chapter-er jonno
- Ei chapter-e GfG fetch korbe NA, GfG source line dibe na. Nijer knowledge diye likhbe.
- Baki sob niyom (topic unify, stray baad, count, Group A/B, format, script build, verify,
  question list first line hubhu) IT chapter-er moto-i.
- Depth ar language: protita topic-e ekta question-er jekono angle answer korar moto detail
  (rule, formula, shortcut, worked example, table, exception, common trap). Sohoj bhasha.
  Bhasha: question jei bhashay (Bangla chapter-e Bangla, GK/Math-e English + proyojone Bangla term),
  ekdom sohoj.
- Fact sure na hole (date, name, number, statistic — GK-te beshi risk) likhe dao "(verify)".
  Mone theke fact banabe na. Sure hole "verify" dibe na.
- Math-e: protita topic-e formula + step-by-step solved example + shortcut/trick + common mistake.
- Bangla-te: grammar rule / sahityo (lekhok-boi-shal) / bhasha-andolon ityadi topic, protitay
  rule, udahoron, exception.
- GK-te: Bangladesh affairs, International, Science-Tech, etc. topic; protitay key facts table,
  timeline/list. Purano/change-hoy emon fact (rekord, pod-dhari) e "as of <year>" + "(verify)".
- Diagram ekhane optional: table/timeline/mermaid jeta helpful. Source line: "*Source: own
  knowledge (not GfG)*".
- Group B (future topics) ekhaneo ache: question pattern dekhe je topic ashar shombhabona.

RULE 1 — SOURCE (IT chapter; shob-cheye important)
- Protita topic-er jonno ASHOL geeksforgeeks.org fetch koro (WebSearch allowed_domains
  ["geeksforgeeks.org"] diye URL khuje, tarpor WebFetch diye main article poro).
  WebFetch-er prompt-e lekho: "Reproduce as completely as possible, all sections, formulas,
  tables, worked examples, advantages/disadvantages" — noile shortcut summary ashe.
- Protita topic-e 1-4 ta GfG page poro. GfG-te na thakle ba kom thakle internet search-er
  top result e fallback.
- Nijer knowledge diye GfG-r jaygay likhbe NA. Jodi kono page fetch block hoy (permission
  denied), ABAR chesta korbe na, kono workaround korbe na; oi topic-e search summary ba
  onno page use koro, ar note-e + final reply-te spashto bole dao kon page fetch hoy ni.
- GfG-te nai emon exam-relevant fact nijer theke dile oi paragraph-e "(not from GfG)" likhe dao.
- Hubhu copy na — nijer bhashay.

RULE 2 — DEPTH ar LANGUAGE
- Protita topic-e GfG article-er ~70% content cover korte hobe: definition, kivabe kaj kore
  (step by step), types, table, formula, worked example, advantages, disadvantages,
  comparison table, common exam facts. Word limit nai; ~400-1000 words per topic normal.
- Language: first-year university student level, kintu KHUB SOHOJ English. Choto bakko,
  ek bakko-e ek idea, definition age tarpor technical term. Bhari academic shobdo bad.
- Bullet/table beshi, wall-of-text na.
- Diagram: protita topic-e ekta choto mermaid (5-8 node, label English) + 1-2 line explanation.
  Mermaid-e na hole markdown table / ``` ASCII. Image link korbe na.
- Topic details-er bhitore sub-heading shudhu ### use koro (## na! ## shudhu topic-er jonno,
  noile parser bhenge jabe).
- Protita topic-er sheshe ekta source line: *Source (GfG): page-names — URL*

RULE 3 — TOPIC UNIFY (tricky step)
written ar mcq file alada-alada RULE 1b onujayi cluster kora, granularity mele na.
- File-er heading structure na, ASHOL real CS topic list banao (jemon "Stack", "Queue",
  "Hashing" ...) — non-redundant, clean.
- "Off-topic / Misplaced" bucket-er protita question alada kore dekho: asholei
  subject-er real topic hole oi topic-e merge koro.
- Jegulo shotti subject-er baire (English/GK/Math/onno subject-er code, output-of-program,
  ML metrics ityadi stray) — BAAD dao, kono topic-e gonbe na. Baad deoa question-er
  list o final reply-te dekhao.
- Written-e "section-er nam" er upor bharosha korbe na: nam vul thakte pare (jemon
  Network Services section-e NAT question, Applications section-e ICMP). Protita question
  nijer chokhe dekhe topic assign koro. Ek question = ek topic, duplicate na.
- Baad diye MCQ_total + Written_total = source total − excluded; eta miliye dekho.

RULE 4 — COUNT ar GROUP
Protita topic: (mcq_count, written_count).
GROUP A "TOPIC which has previous year questions": mcq+written >= 1, combined count
DESCENDING (stable), TOC-o ei order-e.
GROUP B "TOPIC which may come in future exam": 10-12 ta topic je ei subject-e
kono/prai question ashe ni, kintu question pattern dekhe ashar shombhabona ache
(shombhabona beshi gulo age). Protitay 1-2 line "why it may come in exams" dao.
Protita B topic-e ekhon-o 0,0 — question list thakbe na. B-r details-o GfG theke, same depth.

RULE 5 — OUTPUT FORMAT (exact)
File-er shurute TOC. TOC-te GROUP A-r topic gulo combined count (mcq + written)
DESCENDING order-e thakbe (beshi question-wala topic sobar upore, tie hole stable).
Section gulo-o file-e TOC-er ekoi order-e thakbe:
  # TOPIC which has previous year questions
  1. [Topic (mcq, written)](#anchor)
  ...
  # TOPIC which may come in future exam
  1. [Topic](#anchor-of-"Topic (0, 0)")
Tarpor GROUP A section:
  ## <Topic> (<mcq>, <written>)
  <details ...>
  *Source (GfG): page-names — URL*
  **Previous MCQ questions:**   (topic-er SHESHE, source line-er pore)
  - <question ta hubhu, first line, exam tag shoho, plain text, hyperlink na>
  **Previous Written questions:**
  - ...
Tarpor GROUP B section: ## <Topic> (0, 0) + details (question sub-section nai).
Anchor = GitHub slug of full heading incl. "(m, w)" (CLAUDE.md-r slug rule).

RULE 6 — KIVABE BANABE (manual likhe hater kaj korbe na, script use koro)
1. Python script diye duita file parse koro: line ^\d+\.\s (fenced code block-er bhitore na)
   = question. Prottektar section/theory, first line, id save koro. Section heading count
   ar tomar parsed count miliye dekho.
2. Vague/misc question-er full body pore topic decide koro; assignment ekta script/dict-e
   rakho (id -> topic). Kono id assign hoy ni kina check koro (missing = error).
3. Topic details alada text file-e (@@key|Title format) lekho, tarpor build script
   TOC + sections + question lists auto generate koro. Count hand-edit korbe na.
4. Windows: print-e UnicodeEncodeError hole file-e UTF-8 likhe Read tool diye poro;
   boro python heredoc bash-e bhenge gele Write tool diye script file banao.
5. Temp/scratch file gulo scratchpad directory-te rakho (chapter-er nam-er folder-e),
   repo-te na.

VERIFY (commit-er age, script diye)
- protita topic-e bullet-count == heading-er (mcq, written).
- Group A combined count descending; Group B shob (0, 0).
- Sum(mcq) + Sum(written) == source total − excluded; kono real question BAAD pore ni.
- Excluded/stray question hand-note-e nai.
- Protita topic-e mermaid ache, source line ache; ## heading shudhu topic-er.
- TOC anchor gulo real heading-er sathe mele.

COMMIT (CLAUDE.md RULE 2)
- Single-chapter run-e: shudhu hand-note/<chapter>.md commit koro (prompts/ er untracked
  file ba onno kichu na).
- git commit -m "hand-note/<chapter>.md" -m "Committed by Daihan"
- Claude/AI-er kono reference thakbe na (Co-Authored-By, Generated with... kichu na).
- Push kore dao.
- Multi-agent run-e (hand-note-multi-agent-prompt.md) worker COMMIT/PUSH KORBE NA;
  shudhu orchestrator commit korbe, ar SHOB chapter lekha shesh hole ekdom shesh-e.

FINAL REPLY-te bolbe (shotti kotha)
- Koyta topic (A, B), MCQ/Written total, koyta stray baad gelo (ki ki).
- Kon GfG page fetch hoy ni / block hoyechilo, kon topic-e search summary use hoyeche.
- Kon jaygay "not from GfG" fact ache.
- Jekono judgement call (kon question kon topic-e gelo bole ashonka).
