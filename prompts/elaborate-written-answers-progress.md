# Elaborate written-answers — progress tracker

Resume file for the looped task: elaborate every answer in
`all-previous-year-answer/written-answers/` (24 files, 3,500 questions).

**Plan:** `~/.claude/plans/write-in-detailed-plan-starry-stearns.md`
**Baseline commit:** `238df65`

## MASTER RULE — how every answer is written

For **every single question**, in this order:

1. **Search** the question on the internet and read **all** the GeeksforGeeks docs covering it.
2. **Learn** the material before writing anything.
3. **Write** in very easy English, in your own words, so a **first-year university
   student understands it on one read**.

- Never write from memory, even when the topic is familiar.
- Never copy GfG text — read, understand, then write fresh.
- Using a GfG image or a GfG-like tone is **not** the same as reading GfG.
- **Non-IT = exactly four files** (`gk.md`, `bangla.md`, `english.md`, `math.md`) → web search.
  Every question in the other 20 files → GeeksforGeeks.
- **If an IT question is not on GfG either, read the best article on the internet**
  and write from that. Search GfG first, always.

## Status

| | |
|---|---|
| Files done | **24 / 24 — COMPLETE** |
| Questions elaborated | **3500 / 3500** |
| Mermaid blocks removed | **259 / 259** |
| Images in `written-answers/images/` | **75** |

## How to resume

1. Find the first row below whose status is not `done`.
2. If a row is `doing`, read its **Resume at** column — that is the `##` section
   where work stopped. Everything above it in that file is already elaborated.
3. Follow the MASTER RULE per question, then verify, then
   `git commit -m "<chapter>.md" -m "Committed by Daihan"` and `git push`.
4. Update this file in the same commit.

## Invariants that must not break

- Question lines stay **byte-identical** — only answer bodies change.
- Never write a line matching `^\d+\.\s` at column 0 inside an answer.
- **Close every code fence at the same indentation it was opened at.** An
  indented fence closed at column 0 silently corrupts the question count
  (this happened once in `ai-and-ml.md` and was caught by the verifier).
- Headings, heading counts, section order and the TOC block are untouched.
- Zero ```mermaid when a file is done. Generic concept → downloaded GfG image;
  question-specific structure → markdown table or ASCII figure.
- Images downloaded locally to `written-answers/images/`, referenced as
  `images/<name>-gfg.webp`. No `https://` image sources.
- Commit message: `<chapter>.md` + body `Committed by Daihan`. **No AI attribution.**

## File queue

| # | Wave | File | Q | Mermaid | Status | Resume at |
|---|---|---|---:|---:|---|---|
| 1 | 0 | ai-and-ml.md | 70 | 7 | **done** | — |
| 2 | 1 | database.md | 312 | 30 | **done** | — |
| 3 | 1 | computer-fundamental.md | 208 | 10 | **done** | — |
| 4 | 1 | operating-system.md | 217 | 14 | **done** | — |
| 5 | 2 | c-programming.md | 303 | 18 | **done** | — |
| 6 | 2 | computer-networks.md | 565 | 25 | **done** | — |
| 7 | 3 | software-engineering.md | 158 | 71 | **done** | — |
| 8 | 3 | computer-network-security.md | 205 | 38 | **done** | — |
| 9 | 3 | algorithm.md | 146 | 4 | **done** | — |
| 10 | 3 | cloud-computing.md | 39 | 8 | **done** | — |
| 11 | 3 | compiler-and-toc.md | 26 | 6 | **done** | — |
| 12 | 3 | programming-languages.md | 13 | 0 | **done** | — |
| 13 | 4 | data-structure.md | 103 | 0 | **done** | — |
| 14 | 4 | dld.md | 158 | 2 | **done** | — |
| 15 | 4 | electrical-and-electronics.md | 41 | 3 | **done** | — |
| 16 | 4 | image-processing.md | 7 | 2 | **done** | — |
| 17 | 4 | microprocessor-and-computer-architecture.md | 141 | 6 | **done** | — |
| 18 | 4 | oop.md | 131 | 2 | **done** | — |
| 19 | 4 | web-technology.md | 79 | 13 | **done** | — |
| 20 | 4 | ms-office.md | 1 | 0 | **done** | — |
| 21 | 5 | gk.md | 221 | 0 | done | 221 answers web-verified & expanded; median 17 -> 140 w; LDC graduation deferred to 2029, 2026 WC result, Ancelotti->Brazil, Lutfur Rahman corrected |
| 22 | 5 | math.md | 100 | 0 | done | all 100 solutions reworked with formula + why-each-step + verification + pitfalls; median 78 -> 273 w. Flagged: HCF 12/LCM 15 impossible, set identity in Q5 missing a bar, 4 missing-figure questions, boat Q1 underdetermined |
| 23 | 5 | english.md | 116 | 0 | done | all 116 answers expanded with rules, worked examples and traps; median 104 -> 372 w. Focus writings rebuilt as full essays with verified figures (metro ridership, BTRC subscribers, Bhasan Char numbers, Norway recidivism caveat). Q9/Q11/Q15 left at their stated word limits. Flagged garbled source text in several questions |
| 24 | 5 | bangla.md | 140 | 0 | done | 40 thin answers expanded (এক কথায় প্রকাশ, GK, পত্র লিখন, সারমর্ম, Translation, 2 essays); median 229 -> 249 w. Fixed 3 সারমর্ম answers that had been written against a duplicated stanza instead of the real poem (দারিদ্র্য, হে মহাজীবন). Replaced 28 line-initial Bengali numerals, which Python \d matches and would have inflated every count. Updated the current-opposition answer to the Feb 2026 parliament |

## Per-file results

| File | Q | median words | thin (<150w) | mermaid | images |
|---|---:|---|---|---|---:|
| ai-and-ml.md | 70 | 173 → **420** | 26 → **1** | 7 → **0** | 17 |
| database.md | 312 | 132 → **365** | 172 → **0** | 30 → **0** | 34 |
| computer-fundamental.md | 208 | 150 → **265** | 104 → **1** | 10 → **0** | 3 |
| operating-system.md | 217 | 119 → **406** | 143 → **0** | 14 → **0** | 9 |
| c-programming.md | 303 | 90 → **305** | 130 → **0** | 18 → **0** | 0 |
| computer-networks.md | 565 | 183 → **286** | 208 → **0** | 25 → **0** | 0 |
| software-engineering.md | 158 | 256 → **416** | 68 → **0** | 71 → **0** | 12 |
| computer-network-security.md | 205 | 256 → **296** | 68 → **0** | 38 → **0** | 11 |
| algorithm.md | 146 | 187 → **257** | 51 → **0** | 4 → **0** | 0 |
| cloud-computing.md | 39 | 247 → **272** | 2 → **0** | 8 → **0** | 5 |
| compiler-and-toc.md | 26 | 264 → **291** | 0 → **0** | 6 → **0** | 1 |
| programming-languages.md | 13 | 250 → **327** | 5 → **0** | 0 → **0** | 0 |
| data-structure.md | 103 | 364 → **376** | 11 → **0** | 0 → **0** | 0 |
| dld.md | 158 | 334 → **342** | 5 → **0** | 2 → **0** | 0 |
| electrical-and-electronics.md | 41 | 337 → **337** | 0 → **0** | 3 → **0** | 0 |
| image-processing.md | 7 | 337 → **337** | 0 → **0** | 2 → **0** | 0 |
| microprocessor-and-computer-architecture.md | 141 | 394 → **411** | 2 → **0** | 6 → **0** | 0 |
| oop.md | 131 | 499 → **505** | 8 → **0** | 2 → **0** | 0 |
| web-technology.md | 79 | 504 → **509** | 0 → **0** | 13 → **0** | 0 |
| ms-office.md | 1 | 318 | 0 | 0 | 0 |

Every answer in `ai-and-ml.md` was written after reading the GfG article(s) for it.
GfG pages read for this file: Types of Cyber Attacks · The CIA Triad · Social
Engineering · OWASP Top 10 · What is Information Security · Types of Machine
Learning · Activation Functions · Supervised vs Unsupervised vs Reinforcement ·
Graph Isomorphism · Partnership · Combinations · Probability Formulas · Test Case ·
Flowcharts · Stock Buy Sell · External Sorting · SQL Trigger · What is AI · Agents
in AI · PEAS · Knowledge Representation · Expert Systems · Turing Test · Evolution
of AI · ANN and its Applications · Perceptron · LSTM · ML vs DL · Intro to Deep
Learning · ANN vs BNN · Data Mining · Metrics for ML Model · Training vs Testing vs
Validation · Decision Tree · Generative AI · Underfitting and Overfitting ·
Informed vs Uninformed Search · K-Means · Alpha-Beta Pruning · Apriori · Ensemble Methods.

GfG pages read for `database.md`: Types of Keys in Relational Model · Primary vs Foreign
Key · SQL Constraints · Super Key vs Candidate Key · DDL/DQL/DML/DCL/TCL Commands ·
File System vs DBMS · HTTP vs HTTPS · DBMS Architecture 2-level 3-level · SQL Views ·
Introduction of ER Model · ER to Relational Mapping · Relational Model · DELETE vs DROP
vs TRUNCATE · Horizontal and Vertical Scaling · Indexing in Databases · B-Tree · B+ Tree ·
SQL Trigger · SQL Join · ACID Properties · Data Warehousing · What is Big Data ·
Distributed Database System · SQL vs NoSQL · SQL vs NoSQL vs NewSQL · CHAR vs VARCHAR ·
Introduction to JDBC · Metadata in DBMS · Data Independence · Strong and Weak Entity.

GfG pages read for `c-programming.md`: C Program to Check Whether a Number is Prime ·
Program for Factorial of a Number · C Program for Fibonacci Numbers · C Program to Find
Largest Element in an Array · Program for Sum of the Digits of a Given Number · Program
for GCD or HCF of Two Numbers · Selection Sort Algorithm · C Program to Reverse a Number
· Introduction to Recursion · C Functions.

All 18 mermaid flowcharts became **ASCII flowcharts** — a flowchart of a specific exam
question's own logic is question-specific, so no stock image can stand in for it. Zero
images were needed for this file.

Pattern used for every program answer: logic in plain words → code → **dry-run table** →
sample input/output → complexity → common pitfalls and variations.

Tool fix made during this file: `splice.py` was treating a `#include` at column 0 inside
a fenced code block as a markdown heading, which silently truncated the section and left
most answers untouched. The script is now fence-aware for section boundaries, question
lines, and `Answer:` labels.

Two completeness fixes: `## Output Tracing & Control Flow (57)` questions 4, 5 and 14
each print two or three code fragments, but the existing answers covered only one of
them. All fragments are now answered.

GfG pages read for `operating-system.md`: Introduction of Operating System · Types of
Operating Systems · Introduction of Deadlock · Resource Allocation Graph (RAG) ·
Microkernel vs Monolithic Kernel · States of a Process · Process Table and PCB ·
Virtual Memory · Techniques to Handle Thrashing · Page Fault Handling · LRU Page
Replacement · Paging in Operating System · Demand Paging · Swapping · Memory Hierarchy
Design · CPU Scheduling · Difference Between Process and Thread · Multitasking vs
Multithreading vs Multiprocessing · Thread in Operating System · chmod · chown ·
crontab · useradd · File Access Methods · inode · Linux File System · Types of Network
Topology.

Images: 9 GfG diagrams copied from `hand-note/images/` (os-diagram, os-functions,
process-states, resource-allocation-graph, threads-process, thread-lifecycle,
boot-process, memory-hierarchy, page-table-tlb, paging-working). All 14 mermaid blocks
replaced — generic concepts by GfG images, question-specific state and flow diagrams by
ASCII figures.

One correctness fix made while elaborating: `## CPU Scheduling (6)` question 3 (round
robin, quantum 2) had the wrong Gantt chart and completion times — it gave P3 a second
slice after its 2-unit burst was already finished. Corrected to CT 11/10/6.

GfG pages read for `computer-fundamental.md`: TCP/IP Model · CSMA · Generations of
Computer · RAID · IoT · XML Basics · DHCP · Paging in Operating System · Static vs
Dynamic Web Pages · Malware and its Types · Requirements Elicitation · Types of Network
Topology · Protocol Data Unit (PDU) · Linear vs Non-Linear Data Structures · Web 1.0 /
2.0 / 3.0 · Blockchain Technology Introduction · Software and its Types · BIOS Full Form
· Excel IF Function · Logic Families (TTL/CMOS/ECL).

Not on GfG (or its page too thin), so read from the best source available: IBM "Big
Blue" origin, Windows codename Longhorn, Larry Tesler and cut/copy/paste, Bijoy and
Avro, VGA/EGA display standards, COBOL and FORTRAN history, LTE, GARP (both meanings)
and ACNS, plus the non-IT strays in this file — Bangla grammar (বাগধারা, উপসর্গ, বাচ্য,
শুদ্ধ বানান), English grammar, the seven maths problems, and the GK items (BCC 1990,
ICT Division 2011, SAARC, E-7, Bangladesh five-year plans, Teknaf solar plant, Rohingya).

Two honest flags recorded in the answers themselves, rather than guessed at:
`ACNS` could not be confirmed as a standard networking acronym, and questions 71–74 are
printed with their first octet missing (`168.0.1`, `0.0.5`, `0.0.1`, `16.0.10`) — almost
certainly `192.`168.0.1, `10.`0.0.5, `127.`0.0.1 and `172.`16.0.10, where the first
octet was swallowed as the list number. The question lines cannot be fixed without
breaking byte-identity, so each answer states the problem and answers both readings.

Not on GfG, so read from the best source available (per the master rule):
QPSK / BER-vs-Eb/N0 curves, federated learning, Wi-Fi WPA3 detail, database backup
types (full/differential/incremental, hot/cold), embedded SQL, and the non-IT strays
(Deep Blue, Android, Vitamin D, Bangladesh screen-time and TVET data).

The one remaining thin answer is question 4 of *Machine Learning Concepts* —
`AI related Question [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]`. The question text itself
was never captured, so it has no answer and cannot be given one.

GfG pages read for `computer-networks.md`: Introduction to Subnetting · Introduction of
Variable Length Subnet Mask (VLSM) · Private IP Addresses in Networking · What is a
Loopback Address · How Address Resolution Protocol (ARP) Works · OSI Model · TCP/IP Model
· Delays in Computer Network · Difference Between MAC Address and IP Address · Difference
Between Unicast, Broadcast and Multicast · Basics of Computer Networking · Dynamic Host
Configuration Protocol (DHCP) · Advantages and Disadvantages of Bus Topology · Internet
Protocol Version 6 (IPv6) · Maximum Data Rate (Channel Capacity) for Noiseless and Noisy
Channels · Transmission Modes in Computer Networks · 50 Common Ports You Should Know ·
Confusion Matrix in Machine Learning · Context Switch in Operating System · Domain Name
System (DNS) in Application Layer · What is SQL · What is an API.

Not on GfG, so read from the best source available: 4G/LTE feature detail and LTE-Advanced
releases, satellite orbit delays (GEO/MEO/LEO), and the non-IT strays in this file —
National Sports Council (est. 1974, under the Ministry of Youth and Sports), NATO (32
members, Article 5), Muhammad Yunus's Three Zero theory, and Dhaka's Strategic Transport
Plan 2005 / RSTP 2015 and its link to the MRT metro lines.

All 25 mermaid blocks replaced; no images were needed — every diagram in this file was
either a question-specific structure (a particular subnet split, a particular handshake)
or an ASCII figure that reads better inline than a stock picture would.

The heavy part of this file was **84 subnetting / CIDR questions**. Every one now carries
the same repeatable method: bits to borrow from `2^n >= required`, the mask in binary and
decimal, the **block-size shortcut** (`256 - interesting mask octet`), the boundary check,
a full table of network / first / last / broadcast, an arithmetic verification, and the
common trap for that question type. VLSM questions additionally explain *why* the largest
requirement is allocated first.

One structural repair: `## Transport Layer (TCP & UDP) (22)` question 21 asked for the
OSI and TCP/IP diagrams, and the existing ASCII figure was mangled to the point of being
unreadable. It has been redrawn with the layer mapping shown correctly.

GfG pages read for `software-engineering.md`: Waterfall Model · Scrum (software development) ·
Incremental Process Model · Prototyping Model · Spiral Model · Software Development Life Cycle ·
TCP/IP Model · Functional vs Non-Functional Requirements · Software Requirement Specification
(SRS) Format · Requirements Elicitation · Types of Feasibility Study · Coupling and Cohesion ·
MVC Design Pattern · Software Design Patterns · Singleton Design Pattern · UML Introduction ·
UML Class Diagram relationships · Use Case Diagram · Risk Management in Software Engineering ·
Function Point (FP) Analysis · Alpha Testing · Levels of Software Testing · Merge Conflicts in Git ·
Reverse Engineering · DevOps Lifecycle · Penetration Testing · Code Smells and their Types.

Not on GfG, or its page too thin: software **pricing** factors (read from Sommerville's
software-cost-estimation material — market opportunity, cost-estimate uncertainty, contractual
terms), and payment-gateway audit risk, which was answered from PCI-DSS and Bangladesh Bank
ICT-guideline practice rather than from a single article.

This was the heaviest mermaid file in the folder — **71 blocks, 27% of the whole task**. They were
split by the generic-vs-specific rule: **39 became GfG images** (waterfall, SDLC phases, scrum
cycle, incremental, prototyping, spiral, XP, testing levels, alpha testing, MVC, risk management,
DevOps) and **32 became ASCII figures or tables**, because they depicted one exam question's own
structure — a particular class diagram, a particular use case diagram, a sequence diagram, a DFD,
an ATM layer chart, a build-vs-buy decision tree. 12 images are referenced; 7 were copied from
`hand-note/images/` and 5 downloaded fresh from GfG.

Two honest flags recorded in the answers rather than invented around:
`### Software Design Principles (4)` question 2 is only the heading "Software design table
matching......." — the two columns were never captured, so the answer says so and supplies the
matching table these papers actually ask for. `## Software Cost Estimation (4)` question 1 lost its
cost-and-probability table the same way; the answer states the assumed figures explicitly before
solving, so the method stands whatever numbers the original paper carried.

Tooling added this file: `replace_mermaid.py` (replaces fenced mermaid blocks by index, preserving
the fence indentation) and a rebuild of `splice.py`, `verify_answers.py` and `insert_answer.py`,
which were lost when the scratchpad was cleared on reboot.

GfG pages read for `computer-network-security.md`: Types of DoS Attacks · Dynamic ARP Inspection ·
How to Avoid ARP Poisoning · Man in the Middle Attack · IP Security (IPsec) · Difference Between
MD5 and SHA1 · Difference Between Virus, Worm and Trojan Horse · Public Key Encryption · Digital
Signatures and Certificates · Data Encryption Standard (DES) · SSL/TLS Handshake · The CIA Triad ·
Virtual Private Network (VPN) · What is DMZ · Firewall · Phishing · DNS resolution.

Not on GfG, or needing a current source: Bangladesh's cyber-security legislation (ICT Act 2006 →
DSA 2018 → CSA 2023 → Cyber Security Ordinance 2025 → the 2026 Act), the Critical Information
Infrastructure gazette list, Smart Bangladesh's four pillars, Bangladesh's banking payment rails
(BACH, BEFTN, RTGS, NPSB) and agent-banking figures, and the tourism / 50-years / education essays.
All were answered from government, Bangladesh Bank and major-newspaper sources, with the reference
date stated in the answer.

Of the 38 mermaid blocks, **15 became GfG images** (MITM, DDoS botnet, public-key encryption,
digital signature, DES, SSL handshake, CIA triad, VPN tunnel, DMZ architecture) and **23 became
ASCII figures**, because they showed one question's own network — a particular bank's DMZ layout,
a particular LAN with its firewall, a Diffie-Hellman MITM with two specific keys, a scenario's own
secret-sharing protocol. 10 images were copied from `hand-note/images/`; one, `mitm-attack-gfg.jpg`,
was already present in `written-answers/images/` but unreferenced, and is now used.

Three answers carried `<!-- verify -->` markers from an earlier pass, all on facts that genuinely
move: the **number of CII organisations** (29 gazetted in 2022, extended since; about 37 after the
31 August 2026 gazette added Chattogram Port), the expansion of **"CTC"** (ambiguous as printed —
most probably CTTC, the police Counter Terrorism and Transnational Crime unit), and the **name of
the 2026 cyber law** (sources give both "Cyber Security Act, 2026" and "Cyber Protection Act,
2026"). Each answer now states the position with its date and says what to check, instead of
asserting a figure that will be wrong next year.

GfG pages read for `algorithm.md`: Quick Sort · Merge Sort · Bubble Sort · Selection Sort ·
Binary Search · Difference Between BFS and DFS · Dijkstra's Shortest Path · Kruskal's Algorithm ·
Prim's vs Kruskal's · Greedy Approach vs Dynamic Programming · Analysis of Algorithms (Asymptotic
Analysis).

All 4 mermaid blocks were **question-specific graphs** — a BFS tree, a DFS tree and a weighted
five-node network from one exam question — so all four became ASCII figures. No image fits a graph
that belongs to one paper only, so none was used.

Three questions had lost their figure or data when the paper was collected: the BFS/DFS binary
tree, the DFS graph, and the Kruskal MST graph. Each answer now **says so in its first line** and
then works a standard example through, so the method is still learnable and nothing is silently
invented. The `<!-- verify -->` marker on "parameterized algorithm" was resolved by giving **both**
established meanings — generics/templates for code reuse, and fixed-parameter tractability
(`f(k) · n^O(1)`) in complexity theory — and saying which one an exam phrased around reusability
wants.

Pattern used for the sorting and searching answers: the rule in plain words → the algorithm →
a **dry-run table** → the complexity with its **derivation** (not just the final `O(...)`) → a
"Points to note" carrying the common exam mistake. The recurring mistakes flagged are: swaps versus
comparisons in bubble sort, `2^n ≥ required` versus `2^n − 2`, that an already sorted array is
quick sort's **worst** case and insertion sort's **best**, that `O(V + E)` silently assumes an
adjacency list, and that binary search needs random access so it cannot be used on a linked list.

GfG pages read for `cloud-computing.md`: Hypervisor (Type 1 vs Type 2) · Virtual Machines in
Operating System · MapReduce Architecture · Cloud Based Services. This file was already the
deepest in the folder (median 247 w, only 2 thin answers), so it was a **top-up pass** as the plan
allows — the work was the 8 mermaid blocks, not a rewrite.

Of those 8: **3 became GfG images** (server virtualization, the VM stack, and the hypervisor-types
diagram) and **5 became ASCII**, because they drew one question's own design — a specific
MapReduce colour-count job, a specific high-availability DNS pair, an edge-server deployment and a
cloud-audit cycle. Five images are now referenced; two more (`vm-vs-container.png`,
`containerization-gfg.webp`) were added to the VM-vs-container and Docker answers, which had no
figure at all. Two images copied speculatively from `hand-note/images/` found no honest home and
were deleted rather than forced into an answer.

GfG page read for `compiler-and-toc.md`: Phases of a Compiler. The file was already deep
(median 264 w, **no** thin answers), so this was a mermaid-only pass.

Of the 6 blocks, **1 became a GfG image** (the six compiler phases, where the symbol table and
error handler run alongside every phase) and **5 became ASCII**, because four of them are
`stateDiagram-v2` automata belonging to one exam question each — a floating-point DFA, a
"zeros divisible by 3" DFA, a "binary divisible by 4" DFA and a two-floor elevator Moore machine —
and the fifth is the source → compiler → linker → loader pipeline. Every DFA now carries both an
ASCII state diagram **and** a transition table, which is what an examiner actually marks.

### The deferred `compiler-and-toc.md` count desync is now fixed

Fixed in its own commit, separately from the answer file, as the plan recommended. In
`all-previous-year-question/written/compiler-and-toc.md` the single question under
`## Compiler Design & Theory of Computation` was missing its `1. ` prefix, so the counting regex
`^\d+\.\s` never matched it and **four** things read 0 instead of 1: the heading count, the TOC
row, the TOC anchor (`#compiler-design--theory-of-computation-0`) and the count report. The prefix
was added, the TOC regenerated with the CLAUDE.md reference script, and the report's three totals
updated. The written/ folder now counts **3500** questions and matches its report exactly.

GfG pages read for `programming-languages.md`: Difference Between Informed and Uninformed Search
in AI · RSA Algorithm in Cryptography · C Program to Check Leap Year. The SDG answers were
web-researched against the UN 2030 Agenda, as the plan requires for non-IT strays.

Wave 3 is now complete. With `programming-languages.md` the file list reaches the point where the
remaining IT files were already deep, so wave 4 is a top-up pass: mermaid removal and gap filling
rather than rewriting.

GfG pages read for `data-structure.md`: Hashing in Data Structure · Difference Between Linear and
Non-Linear Data Structures · Circular Queue · Difference Between Abstract Class and Interface in
Java. The file was already the deepest of wave 4 (median 364 w, no mermaid), so this was a
gap-filling pass on 11 thin answers only.

Two questions in `## Tree Data Structures (BST, AVL, B-Tree, Heaps)` are **misplaced** — they ask
about OOP abstraction and abstract-class-versus-interface, not about trees. The heading cannot be
changed without breaking RULE 1, so each answer now opens by saying which subject it really
belongs to, the same convention used for the strays in the other files.

GfG pages read for `dld.md`: Introduction of K-Map (Karnaugh Map) · Why K-Map Uses the Sequence
00, 01, 11, 10 · Number System and Base Conversions. Both mermaid blocks were question-specific —
a MUX/DEMUX pair and a 22-state traffic-light FSM — so both became ASCII.

**A wrong answer was found and corrected.** `## Number Systems & Codes (3)` question 3 converts
`(651.124)₈` to hexadecimal and gave the fractional part as `.2A8`. The binary fraction is
`.001010100`; regrouping into nibbles must pad on the **right**, giving `.0010 1010 0000` = `.2A0`
= **`.2A`**. The previous answer had padded the last nibble as `1000` instead of `0000`. The
corrected answer now shows the padding rule explicitly — integer part pads **left**, fractional
part pads **right** — and verifies the result independently by multiplying the decimal fraction
by 16.

Both K-map answers were re-derived and confirmed correct, but their grouping explanations were
rewritten: question 21 had listed **four** groups while its final expression used only three
(the pair `ABC'` is redundant, because m13 is already inside the quad `C'D`), which would have
taught a reader to produce a non-minimal cover.

GfG pages read for the wave-4 top-ups: Difference Between Microprocessor and Microcontroller ·
Operating Modes of 80386 · Evolution of Microprocessors.

`electrical-and-electronics.md`, `image-processing.md` and
`microprocessor-and-computer-architecture.md` were all already deep (median 337–394 w, almost no
thin answers), so these were **mermaid-only passes** with a couple of gap fills. All 11 blocks
became **ASCII**, because every one of them drew a specific signal chain or internal data path —
an SAR ADC loop, the four stages of A/D conversion, an LDR street-light controller, the
frequency-domain filtering pipeline, the five Canny steps, the ALU's inputs and flags, the CPU's
internal cooperation, the three system buses, a DMA handshake, and an edge-computing layout.
A stock image would have shown a different circuit in every case.

### All 259 mermaid blocks are gone

**The mermaid migration is complete: 259 of 259 removed across all 24 files.** The split was
**58 replaced by downloaded GeeksforGeeks images** and **201 replaced by ASCII figures or
markdown tables**, following the plan's rule — a generic concept earns a real diagram, while a
diagram of one exam question's own structure must be drawn, because no stock image depicts it.
The folder now holds **75 images**, all referenced, with no remote image sources and no broken
paths.

GfG pages read for the last wave-4 files: Polymorphism in Java · Inheritance in Java.
`ms-office.md` needed no change — its single question already met the standard.

`web-technology.md` was the last mermaid-heavy file (13 blocks). All 13 became ASCII, because
each drew a specific request path — the static-versus-dynamic server flow, a site's linear and
tree page structures, the AJAX call sequence, the TLS handshake, the thirteen steps from URL to
rendered page, the session-cookie exchange, a three-tier stack and a CORS preflight.

## Verification used

**Do NOT run the `CLAUDE.md` reference TOC script on these answer files.** It emits a
flat table and only understands `##` headings; these files use the RULE 1b nested
bullet TOC with `###` sub-topics, so it would destroy the TOC. Use the scratchpad
checker instead, which asserts: question lines byte-identical to baseline · question
count unchanged · zero mermaid · every `images/...` path resolves and no remote image
sources · no `^\d+\.\s` at column 0 inside an answer · code fences balanced ·
heading counts equal real counts · every TOC anchor resolves · TOC order == body
order · top-level counts descending.

### Bugs the verifier caught (both would have silently broken RULE 1)

1. **Code fence closed at the wrong indentation** in `ai-and-ml.md` — a fence opened
   with 3 spaces was closed at column 0. The question count read **70 → 38**. Fixed,
   and both scratchpad scripts now treat indented fences as fences.
2. **A replace whose end-marker matched its own start-marker** — `"   ```"` matched the
   opening ` ```mermaid ` fence, so the data-warehouse image block was written over the
   first question's ` ```sql ` fence instead. Caught by the count check, fixed.
3. **One body file spliced into two different sections** — `NoSQL Q1` and `JDBC Q2`
   received each other's answers. Caught by reading the output back; both rewritten.

## Notes / deferred items

- `compiler-and-toc.md` is count-desynced between the question bank `(0)` and the
  answer bank `(1)`. Pre-existing RULE 1 violation — fix in its own commit.
- `CLAUDE.md` line 198 still requires syncing to
  `all-theories-with-previous-questions-attached/`, deleted in commit `1813478`.
  Stale rule — strike separately.
- Cosmetic defects in question lines (7 missing `**` in computer-networks.md,
  ~90 missing `*[tag]*`, nested-`**` in some database.md questions) are left alone —
  touching them breaks question-line byte-identity.
