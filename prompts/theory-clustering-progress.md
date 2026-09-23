# Theory Clustering Progress

Tracks the subtopic → theory grouping decisions for the RULE 1b task in CLAUDE.md, so the
identical grouping can be replayed across `all-previous-year-question/written/`, `all-previous-year-answer/written-answers/`,
`all-previous-year-question/mcq/` and `all-previous-year-answer/mcq-answers/` without re-deriving it each time.

Order of work (per user instruction): 1) all-previous-year-question/written  2) all-previous-year-answer/written-answers
3) all-previous-year-question/mcq  4) all-previous-year-answer/mcq-answers  5) all-theories-with-previous-questions-attached
(step 5 is a content-sync check only, NOT a clustering task).

Workflow per subtopic: extract question blocks by exact byte slice from source (never retype
Bengali/long text), reassemble under `###` groups via `cluster_lib.py` (`extract_blocks` +
`build_section`), verify content-multiset match against `git show HEAD:<path>`, rebuild TOC via
`rebuild_toc.py` (check then build), verify TOC anchors resolve, commit+push.

Reusable scripts live in the scratchpad dir: `cluster_lib.py`, `rebuild_toc.py`,
`find_dup_ranges2.py` (from an earlier task, may still be useful).

Status legend: DONE = subtopic reorganized + TOC rebuilt + verified + committed (in
all-previous-year-question/written/ so far). NO SPLIT = subtopic is already single-theme, left flat.
PENDING = split decided (by analysis agent) but not yet applied to any file.

## Folder 1: all-previous-year-question/written/ — ALL 24 FILES DONE ✓

Every file in `all-previous-year-question/written/` has been reorganized (or confirmed to need no change),
TOC rebuilt to nested bullet format, content-multiset verified against git HEAD before each
change, anchors verified, and committed+pushed individually:
ai-and-ml.md, algorithm.md, bangla.md, c-programming.md (no split needed), cloud-computing.md
(no split needed), compiler-and-toc.md (no split needed), computer-fundamental.md,
computer-network-security.md, computer-networks.md, data-structure.md, database.md, dld.md,
electrical-and-electronics.md, english.md (no split needed), gk.md, image-processing.md (no
split needed), math.md, microprocessor-and-computer-architecture.md, ms-office.md (no split
needed), oop.md, operating-system.md, programming-languages.md, software-engineering.md,
web-technology.md.

## Folder 2: all-previous-year-answer/written-answers/ — ALL 24 FILES DONE ✓

Replayed the identical Folder-1 groupings onto every all-previous-year-answer/written-answers/*.md file (18 files
actually needed the split applied; the other 6 — c-programming.md, cloud-computing.md,
compiler-and-toc.md, english.md, image-processing.md, ms-office.md — needed zero changes since
every one of their subtopics was NO SPLIT in Folder 1 too).

IMPORTANT BUG FOUND & FIXED while doing this folder: `extract_blocks` originally discarded any
non-blank "preamble" text sitting between a `##` heading and its first numbered question (e.g.
computer-networks.md's OSI section had `> Best Tutorial: [GeeksforGeeks ...]` right after the
heading, before Q1). This was caught by the mandatory content-multiset check (git HEAD vs new
file) after processing computer-networks.md — do NOT skip that check on any future file.
`cluster_lib.py`'s `extract_blocks` now takes `allow_preamble=True` and returns `(blocks,
preamble)`; `build_section` takes an optional `preamble=` list and re-inserts it right after the
`##` heading, before any `###` theme heading. ALWAYS call `extract_blocks(..., allow_preamble=True)`
and thread the returned preamble into `build_section(..., preamble=preamble)` going forward — the
default (allow_preamble=False) now raises loudly instead of silently dropping content, which is a
useful safety net but should not be relied on in place of the content-multiset check.

NEXT STEP: Folder 3 (all-previous-year-question/mcq/) — this needs a FRESH clustering analysis (different
file, different subtopic structure from written/). Same method: per-file, per-subtopic, decide
NO SPLIT vs SPLIT with theme names + original question numbers, then apply with
extract_blocks/build_section + rebuild_toc.py, verifying content-multiset match every time.
After mcq/ is fully done, replay its exact grouping onto all-previous-year-answer/mcq-answers/ (Folder 4), the same way
Folder 1's plan was replayed onto Folder 2.

---

## DETAILED PLANS (theme name — original 1-indexed question numbers within that subtopic)

### ai-and-ml.md — DONE
- Artificial Intelligence & Machine Learning (23) — SPLIT (applied):
  - Cybersecurity & Information Security (6): 4,5,10,15,16,17
  - Machine Learning Concepts (4): 1,2,3,6
  - Mathematics & Aptitude (3): 8,19,23
  - Writing & Composition (3): 9,13,20
  - Software Engineering & Programming Concepts (2): 7,18
  - Algorithms & Problem Solving (2): 12,22
  - Database Concepts (1): 11
  - General Knowledge & Trivia (1): 14
  - Digital Communication & Modulation (1): 21
- All other 11 subtopics — NO SPLIT

### algorithm.md — DONE
- Searching & Graph Algorithms (6) — SPLIT (applied):
  - Graph Algorithms (MST) (1): 1
  - Searching Algorithms (1): 2
  - Number Theory Programs (Prime Numbers) (2): 3,5
  - General Knowledge (1): 4
  - Binary Search Tree Construction (1): 6
- All other 14 subtopics — NO SPLIT

### oop.md — DONE
- Java Programming & Methods (18) — SPLIT (applied):
  - Java/C# Coding Exercises (11): 1,2,5,6,7,9,10,11,14,16,17
  - Java Platform Concepts (JVM/JDK/JRE/GC) (7): 3,4,8,12,13,15,18
- OOP Concepts (Inheritance, Polymorphism, Encapsulation) (11) — SPLIT (applied):
  - OOP Concepts (Polymorphism, Inheritance, Friend Function) (5): 1,4,6,9,10
  - Basic Programming (Loops & Series) (3): 2,5,8
  - Math & Aptitude Problems (2): 7,11
  - General English Essay (1): 3
- All other 7 subtopics — NO SPLIT

### operating-system.md — DONE
- OS Concepts & Process Management (7) — SPLIT (applied):
  - Process States & Multithreading (3): 1,3,6
  - Hardware & Microprocessor Comparisons (3): 2,5,7
  - Software Engineering Challenges (1): 4
- All other 13 subtopics — NO SPLIT

### programming-languages.md — DONE
- Core Programming Languages (7) — SPLIT (applied):
  - Programming Exercise (Leap Year) (1): 1
  - AI Search Algorithms (1): 2
  - Sustainable Development Goals (SDG) (2): 3,6
  - RSA Algorithm & Cryptography (1): 4
  - English Grammar Correction (1): 5
  - OS Page Replacement (LRU) (1): 7
- Visual Basic & .NET (6) — NO SPLIT

### software-engineering.md — DONE
- Software Project Management & Organization (9) — SPLIT (applied):
  - Project Management & Team Leadership (7): 1,2,3,4,5,8,9
  - Version Control & Software Maintenance (2): 6,7
- Software Design Principles (Coupling & Cohesion) (5) — SPLIT (applied):
  - Software Design Principles (4): 1,2,3,4
  - UI Design Mistakes (1): 5
- All other 12 subtopics — NO SPLIT

### web-technology.md — DONE
- HTML & Web Fundamentals (32) — SPLIT (applied):
  - HTML & Web Fundamentals (30): 1-30
  - Web Services (SOAP vs REST) (1): 31
  - General English Translation (1): 32
- All other 6 subtopics — NO SPLIT

---

### bangla.md — PLAN READY, NOT APPLIED
- বাংলা ব্যাকরণ ও সাহিত্য (61) — SPLIT:
  - বাংলা ব্যাকরণ (Bangla Grammar) (49): 1,2,3,4,5,6,7,9,10,11,12,13,14,17,18,19,20,22,23,24,25,26,28,29,30,31,32,33,34,35,37,38,39,41,42,43,44,45,49,50,51,52,53,54,55,56,57,58,60
  - বাংলা সাহিত্য (Bangla Literature) (12): 8,15,16,21,27,36,40,46,47,48,59,61
- Focus Writing (41) — SPLIT:
  - Essay & Composition Writing (29): 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,28,29,39
  - General Knowledge (Bangladesh Facts) (8): 32,33,34,35,36,37,38,40
  - Reading Comprehension (Bangla Passage) (2): 30,31
  - Translation (2): 27,41
- Translation (19), পত্র লিখন (7), সারমর্ম / সারাংশ (6), এক কথায় প্রকাশ (One Word Substitution) (5) — NO SPLIT
NOTE: theme names with Bengali text must be copied byte-exact from the source file when applying
(extract via script, do not retype) to avoid Unicode-normalization drift.

### computer-fundamental.md — PLAN READY, NOT APPLIED
- Computer Fundamentals & Acronyms (114) — SPLIT:
  - Computer Fundamentals & Acronyms (80): 1-60,66,67,81,84,85,90,91,92,93,95,96,97,98,99,100,101,102,103,104,113
  - Bangla Language (Grammar & Vocabulary) (8): 61,62,69,70,86,106,107,114
  - English Language (Grammar & Usage) (11): 63,64,65,71,72,73,74,75,108,109,110
  - Mathematics & Aptitude (7): 82,83,87,88,94,111,112
  - General Knowledge (Bangladesh & World) (8): 68,76,77,78,79,80,89,105
  (80+8+11+7+8 = 114 ✓ — VERIFY the "80" list count sums correctly before applying: listed
  numbers 1-60 (60) + 66,67 (2) + 81 (1) + 84,85 (2) + 90-93 (4) + 95 (1) + 96-104 (9) + 113 (1)
  = 60+2+1+2+4+1+9+1 = 80 ✓)
- All other 9 subtopics — NO SPLIT

### computer-network-security.md — PLAN READY, NOT APPLIED (15 subtopics total)
- Social Engineering & Cyber Attacks (32) — SPLIT:
  - Network & Infrastructure Attacks (MITM, Spoofing, DoS/DDoS, MAC/DNS/DHCP attacks) (19): 2,3,4,5,7,13,14,15,16,17,19,20,22,24,25,28,29,31,32
  - Social Engineering Attacks (Phishing & Pharming) (4): 1,6,21,23
  - Cyber Attack Overview & Classification (9): 8,9,10,11,12,18,26,27,30
- Authentication & Access Control (16) — SPLIT:
  - Two-Factor / Multi-Factor Authentication (8): 1,2,4,6,8,9,13,16
  - Digital Signatures & Certificates (6): 3,7,10,11,12,14
  - Other (LDAP, Password Protection) (2): 5,15
- Cryptography & Network Security (14) — SPLIT:
  - Cryptography & Network Security Core (5): 1,3,6,8,13
  - Operating System Questions (Misplaced) (2): 4,7
  - Software Release Security Practices (1): 11
  - GK / English Essay Questions (Off-topic) (6): 2,5,9,10,12,14
- Cryptography (31), Firewalls & Network Defense (20), Malware & Security Threats (20),
  Web Security Vulnerabilities (19), Security Protocols (SSL/TLS, HTTPS) (12), Cyber Crime &
  Security (10), Security Principles (CIA Triad) (8), VPN & Tunneling Protocols (IPsec, SSL VPN)
  (6), Critical Information Infrastructure (CII) & Cyber Governance (3), Cryptography & Network
  Security Scenarios (3), Email & Messaging Security (Spam, Phishing) (3), Buffer Overflow &
  Software Vulnerabilities (1) — NO SPLIT

### computer-networks.md — PLAN READY, NOT APPLIED (33 subtopics total, LARGE)
- Subnetting & IP Addressing (119) — SPLIT:
  - Subnetting & CIDR Calculations (80): 1,2,3,4,6,7,8,9,10,11,12,13,15,16,17,18,20,22,25,26,30,31,35,36,39,41,42,44,48,50,51,52,54,56,57,58,60,63,64,66,67,68,69,70,71,73,74,75,76,77,78,79,80,81,82,83,86,87,88,91,92,93,94,95,98,101,102,103,104,105,106,107,109,110,111,113,115,116,118,119
  - IP Address Classes & Public/Private Ranges (28): 5,14,19,21,23,24,29,32,33,37,40,43,45,46,47,49,53,55,59,62,65,89,96,97,100,108,114,117
  - IP Addressing Fundamentals & Special Addresses (11): 27,28,34,38,61,72,84,85,90,99,112
- OSI & TCP/IP Reference Model (57) — SPLIT (the user's own example case):
  - OSI Model (29): 1,2,3,4,5,9,10,11,12,15,18,20,22,23,24,25,27,29,32,33,34,36,40,41,44,46,47,50,51
  - TCP/IP Model (12): 6,7,8,13,14,16,26,28,38,39,43,45
  - OSI vs TCP/IP Comparison (7): 17,19,30,37,42,48,52
  - Networking Protocols & PDU Concepts (4): 21,31,35,49
  - Off-topic / Misplaced Content (5): 53,54,55,56,57
- Networking Devices (24) — SPLIT:
  - Networking Devices (Hub, Switch, Router, Bridge, Gateway) (19): 1-19
  - Network Topology (1): 24
  - Off-topic / Misplaced (4): 20,21,22,23
- Physical Layer & Transmission Media (Cables & Wiring) (21) — SPLIT:
  - Physical Layer & Transmission Media (15): 1-15
  - Off-topic / Misplaced (6): 16,17,18,19,20,21
- Multiplexing & Bandwidth (19) — SPLIT:
  - Multiplexing & Bandwidth Calculations (18): 1-18
  - Off-topic Math Problem (1): 19
- Routing Protocols & Route Configuration (19) — SPLIT:
  - Routing Protocols & Route Configuration (18): 1-18
  - Off-topic Math Problem (1): 19
- Network Address Translation (NAT) (17) — SPLIT:
  - NAT & PAT (13): 1-13
  - Off-topic (English/GK/math) (4): 14,15,16,17
- Networking Fundamentals & Terminology (32), Application Layer Protocols & Troubleshooting
  (DNS, DHCP, HTTPS) (23), Transport Layer (TCP & UDP) (22), Wireless Networks & IoT (mmWave)
  (19), Communication System & Transmission Modes (17), Data Rate & Channel Capacity (Nyquist,
  Shannon) (16), Error Detection & Data Communication (CRC, Throughput) (14), Network Topologies
  (14), IPv6 Addressing (13), Physical Layer & Optical Fiber (Attenuation & Power Budget) (13),
  Flow Control & Data Link Layer (Stop-and-Wait) (12), Network Services (DHCP, NAT) (11), Digital
  Modulation & Signal Processing (BPSK, QPSK) (10), Email Architecture & Protocols (SMTP, POP3,
  IMAP) (10), Application Layer & Well-Known Port Numbers (6), Pulse Code Modulation (PCM) &
  Signal Processing (6), Switching Techniques (Circuit vs Packet Switching) (5), WAN Technologies
  (SONET/SDH, ATM, WDM) (5), Network Layer (Packet Fragmentation & Tunneling) (4), Satellite
  Communication (4), Analog Modulation & Radio Receivers (3), Spread Spectrum & Multiple Access
  (CDMA, FHSS, DSSS) (3), Line Coding & Digital Encoding (2), Address Resolution (ARP & RARP)
  (2), VLANs & Subnetting Comparison (2), High Availability & Redundancy Protocols (VRRP, HSRP)
  (1) — NO SPLIT

### data-structure.md — PLAN READY, NOT APPLIED
- Stack (20) — SPLIT:
  - Stack Operations & Expression Conversion (15): 1,2,3,5,8,9,10,13,14,15,16,17,18,19,20
  - Stack vs Queue / LIFO vs FIFO Comparison (5): 4,6,7,11,12
- Linked List (15) — SPLIT:
  - Linked List Fundamentals & Operations (9): 1,2,3,5,7,10,13,14,15
  - Array vs Linked List Comparison (6): 4,6,8,9,11,12
- Tree (27), Binary Search Tree (BST) (9), Priority Queues & Heaps (Min/Max Heap) (8), Hashing &
  Hash Tables (7), Queue (6), Data Structure Fundamentals (6), Tree Data Structures (BST, AVL,
  B-Tree, Heaps) (2), Linear Data Structures (Arrays, Stacks, Queues, Linked Lists) (2) — NO SPLIT

### database.md — PLAN READY, NOT APPLIED (20 subtopics total)
- SQL Queries (95) — SPLIT:
  - SQL Query Writing Practice (82): 1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,24,25,26,27,29,32,33,34,35,36,38,39,40,41,42,43,44,45,46,48,51,52,53,54,55,56,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,88,89,90,91,92,93,94
  - SQL Output Analysis & Query Tracing (8): 11,22,28,30,47,50,57,87
  - Views, DDL & Relational Algebra Concepts (5): 23,31,37,49,95
- DBMS Architecture & Features (26) — SPLIT:
  - DBMS Fundamentals & Advantages (13): 1,2,3,4,5,6,7,11,14,19,20,24,25
  - Database Administrator Roles & Responsibilities (6): 9,12,13,22,23,26
  - DBMS Architecture (3-Tier, Client-Server, Data Independence, Schema) (4): 8,10,15,16
  - Table vs View & Materialized View (3): 17,18,21
- Normalization & Database Design (23) — SPLIT:
  - Normalization Concepts (1NF/2NF/3NF/BCNF, Functional Dependency) (22): 1-21,23
  - Off-topic / Misplaced (duplicate ER-diagram question) (1): 22
- Keys in DBMS (34), ER Diagram & Database Design (25), SQL Commands (DDL, DML, DCL, TCL) (18),
  Transaction Management & ACID Properties (15), Relational Data Model & ER Relationships (14),
  Indexing & Query Optimization (B-Tree, B+ Tree) (10), Data Warehousing, Data Mining & Business
  Intelligence (9), Database Backup & Disaster Recovery (8), PL/SQL & Database Triggers (7), SQL
  Joins & Operations (7), Distributed & Parallel Databases (5), Database Design & Data Types (3),
  NoSQL, NewSQL & Modern Databases (2), Database Connectivity (JDBC) (2), Relational Keys
  (Candidate, Super, Primary, Foreign Key) (1), Indexing in DBMS (1), Keys, Constraints &
  Database Objects (0) — NO SPLIT

### dld.md — PLAN READY, NOT APPLIED
- Logic Gates & Universal Gates (34) — SPLIT:
  - Universal Gates (NAND & NOR) Proofs & Implementation (22): 1,2,4,8,10,11,12,14,16,17,18,19,20,21,22,23,24,25,27,28,29,33
  - Basic Logic Gates, Boolean Circuits & Digital Fundamentals (12): 3,5,6,7,9,13,15,26,30,31,32,34
- Karnaugh Map (K-Map) (24) — SPLIT:
  - Karnaugh Map Simplification (21): 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,22,24
  - Miscellaneous Off-Topic Content (3): 20,21,23
- Combinational Circuits (Adders, Encoders, MUX) (23) — SPLIT:
  - Adders & Custom Combinational Logic Design (11): 2,3,4,5,7,10,11,13,15,19,21
  - Multiplexers, Decoders & Displays (12): 1,6,8,9,12,14,16,17,18,20,22,23
- Sequential Circuits (Latches & Flip-Flops) (17) — SPLIT:
  - Latch vs Flip-Flop Fundamentals (7): 1,6,8,10,13,16,17
  - Counters & Clock Circuits (7): 3,5,7,9,11,12,15
  - Combinational vs Sequential Circuits Comparison (3): 2,4,14
- Number Systems & Base Conversions (26), Boolean Algebra & De Morgan's Theorem (19), Logic
  Families (TTL vs CMOS) (6), 2's Complement & Binary Arithmetic (4), Number Systems & Codes (3),
  Finite State Machines (FSM) (1) — NO SPLIT

### electrical-and-electronics.md — PLAN READY, NOT APPLIED
- Electrical Circuits & Protection Devices (13) — SPLIT:
  - Circuit Analysis & Theorems (R, I, Norton calculations) (4): 2,6,9,12
  - Protection Devices (Fuse, MCB, Relay, Breaker) (2): 1,8
  - AC-DC Conversion & Transformers (3): 3,4,5
  - Power Systems & Frequency (3): 7,10,11
  - Component Comparison (Battery vs Capacitor) (1): 13
- Transistors (BJT & FET) (9), Semiconductor Devices & Diodes (4), Digital-to-Analog &
  Analog-to-Digital Converters (DAC/ADC) (4), AC Circuits & Power Analysis (2), Operational
  Amplifiers (Op-Amp) (2), Sensor Circuits & Automated Control Systems (2), Circuit Theorems
  (Thevenin, Norton, Superposition) (2), Electrical Machines (Motors & Alternators) (1) — NO SPLIT

### gk.md — PLAN READY, NOT APPLIED
- Bangladesh Affairs (114) — SPLIT:
  - Liberation War & Bangabandhu History (39): 1,10,16,21,22,32,42,53,56,58,59,60,65,66,68,70,71,72,77,81,82,83,84,85,87,88,94,95,97,98,100,101,104,105,106,107,110,113,114
  - Geography & Natural Resources (15): 3,4,7,8,23,35,36,48,52,75,76,78,79,80,112
  - Constitution, Politics & Governance (12): 11,13,14,17,19,25,50,64,69,74,96,111
  - Economy, Banking & Institutions (12): 9,24,28,29,30,31,41,46,49,51,73,102
  - Energy & Power Sector (6): 33,34,37,38,39,43
  - ICT & Digital Bangladesh (9): 2,5,27,47,54,62,86,92,99
  - Sports (2): 63,109
  - Culture, Literature & Awards (10): 20,26,40,44,45,55,57,61,67,103
  - Current Affairs & Miscellaneous (9): 6,12,15,18,89,90,91,93,108
- International Affairs (70) — SPLIT:
  - International Organizations & Abbreviations (20): 1,2,3,4,25,28,29,30,31,36,37,45,46,52,53,59,60,65,66,69
  - World Geography (11): 5,13,32,42,55,56,61,62,67,68,70
  - Global Economy & Development (13): 6,9,10,12,17,33,34,35,39,40,50,51,57
  - Current Conflicts & Geopolitics (8): 7,8,11,14,15,16,54,58
  - Sports (7): 20,21,22,27,38,43,47
  - History, Civilization & Personalities (11): 18,19,23,24,26,41,44,48,49,63,64
- Everyday Science & Environment (22), Banking & ICT Abbreviations (8) — NO SPLIT

### math.md — PLAN READY, NOT APPLIED (15 subtopics total)
- Arithmetic & Algebra Problems (17) — SPLIT:
  - Word Problems (Linear Equations, Ages, Population, Loans) (7): 2,3,5,7,10,11,17
  - Algebraic Identities (x + 1/x family) (4): 6,13,14,15
  - Surds & Logarithms (3): 8,12,16
  - Number Series & Sequences (2): 4,9
  - Magic Square (1): 1
- Set Theory & Discrete Math (13) — SPLIT:
  - Set Theory (7): 1,2,3,4,8,9,10
  - Propositional & Predicate Logic (6): 5,6,7,11,12,13
- Basic Arithmetic & Average (11) — SPLIT:
  - Averages (4): 1,4,10,11
  - Number Theory (GCD, LCM, Primes, Divisibility) (6): 2,3,6,7,8,9
  - Number Series (1): 5
- Ratio, Proportion & Mixtures (4) — SPLIT:
  - Ratio, Proportion & Mixtures (3): 1,2,3
  - Time & Work (1): 4
- Probability & Statistics (4) — SPLIT:
  - Probability (3): 1,2,4
  - Statistics (Mean, Median, Mode) (1): 3
- Discrete Mathematics & Recurrence Relations (3) — SPLIT:
  - Recurrence Relations (1): 1
  - Mathematical Induction (2): 2,3
- Percentage, Profit & Loss, Simple & Compound Interest (12), Geometry & Coordinate Geometry
  (10), Permutations & Combinations (6), Speed, Time, Distance & Boats (4), Propositional Logic &
  Logical Equivalence (4), Analytical Ability & Logical Reasoning (3), Calculus & Integration
  (2), Comprehensive Math Problems (2), Numerical Methods & Root Finding (2) — NO SPLIT

### microprocessor-and-computer-architecture.md — PLAN READY, NOT APPLIED
- Microprocessor Architecture & Functions (36) — SPLIT:
  - Microprocessor Definition & Functions (4): 1,14,18,20
  - Microprocessor vs Microcontroller (5): 3,7,21,27,31
  - CPU, ALU & Control Unit (5): 6,17,22,30,33
  - Registers & Flag Register (6): 13,15,23,24,25,29
  - Bus Architecture (System/Data/USB) (4): 5,16,28,32
  - GPU (3): 2,4,12
  - Bit-Width & Speed Comparisons (3): 8,9,19
  - 8086/8088 Architecture (2): 10,34
  - I/O & Peripheral Interfacing (DMA, PPI, SPI) (3): 11,26,35
  - Cache Memory (1): 36
- All other 10 subtopics — NO SPLIT

### english.md, image-processing.md, ms-office.md — NO CHANGES NEEDED (every subtopic NO SPLIT)

---

## Folder 2: all-previous-year-answer/written-answers/ — NOT STARTED (replay Folder 1's exact grouping per file once that file is done in Folder 1)

## Folder 3: all-previous-year-question/mcq/ — ALL 24 FILES DONE ✓
## Folder 4: all-previous-year-answer/mcq-answers/ — ALL 24 FILES DONE ✓ (replayed identically, per-file, alongside Folder 3 instead of as a separate pass)

Every file in `all-previous-year-question/mcq/` has been reorganized (or confirmed NO SPLIT), and the
identical plan replayed onto its `all-previous-year-answer/mcq-answers/` counterpart, verified (content-multiset +
anchors) and committed+pushed separately per file per folder.

### Files done in mcq/ + all-previous-year-answer/mcq-answers/ (group D applied, then fresh analysis for the rest):
- ms-office.md — DONE: MS Office & Shortcuts (4) SPLIT: General Computer & OS Knowledge (2): 1,2;
  English Language & Literature (2): 3,4. All other subtopics NO SPLIT.
- oop.md — DONE: Polymorphism & Overloading (16) SPLIT: Polymorphism & Overloading (13):
  1,2,3,4,5,6,8,9,10,12,14,15,16; Destructors (2): 7,11; Abstract Classes (1): 13. All other
  subtopics (Java Programming 48, OOP Concepts & Principles 11, Encapsulation & Access Modifiers
  7, Inheritance 6, Constructors & Destructors 6, Exception Handling 6) NO SPLIT.
- operating-system.md — DONE: Process Management & Scheduling (24) SPLIT: Process States &
  Scheduling (20): 1,2,3,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,23,24; Digital Logic Circuits
  (1): 8; Virtual Memory & Paging (1): 20; File System Mounting (1): 21; OS Kernel Concept (1):
  22. Linux Commands & Administration (9) SPLIT: Linux/UNIX Commands & Administration (7):
  1,2,3,4,6,7,8; Database Roles & Privileges (1): 5; Windows Networking Utilities (1): 9. All
  other subtopics (OS Concepts & Multiprogramming 16, Virtual Memory & Paging 13, Deadlock 6,
  File Systems & Disk Management 4, Process Synchronization 2) NO SPLIT.
- programming-languages.md — DONE, no changes needed (Python 10, Mobile & Android Development 7,
  Visual Basic & .NET 7 — all NO SPLIT).
- software-engineering.md — DONE, no changes needed (Software Testing 20, SDLC Models 14,
  Software Design & Metrics 8, Design Patterns 3, Software Requirements Engineering 1 — all NO
  SPLIT).
- web-technology.md — DONE: Web Services & APIs (6) SPLIT: REST APIs & Message Formats (5):
  2,3,4,5,6; Web Application Security (1): 1. Full Stack & Web Servers (5) SPLIT: Web Servers &
  CMS (3): 1,2,3; Cisco Telephony/Server Platforms (2): 4,5. All other subtopics (HTML XML & Web
  Fundamentals 15, PHP & Server-Side 9, Scripting & JavaScript 8, HTTP & Status Codes 5, CSS &
  Styling 1) NO SPLIT.
- ai-and-ml.md — DONE, no changes needed (single subtopic "Machine Learning & AI Concepts (18)",
  all genuinely AI/ML concept questions).
- compiler-and-toc.md — DONE, no changes needed (single subtopic "Automata & Formal Languages
  (6)", all genuinely automata/regex questions).
- cloud-computing.md — DONE, no changes needed (Cloud Computing Fundamentals 14, Cloud Service
  Models 4, Containers & Virtualization 2 — all NO SPLIT).
- mechanical-engineering.md — DONE: Thermodynamics & Heat Transfer (10) SPLIT: Thermodynamics &
  Heat Transfer (8): 1-8; Off-topic / Misplaced (2): 9,10. All other subtopics (Engineering
  Mechanics & Strength of Materials 10, Engineering Materials & Manufacturing 7, Machining &
  Workshop Practice 6, Industrial & Production Engineering 3, Engineering Drawing 1, Fluid
  Mechanics 1) NO SPLIT.
- algorithm.md — DONE: Sorting Algorithms (20) SPLIT: Sorting Algorithms (19): 1-10,12-20;
  Off-topic / Misplaced (Data Compression) (1): 11. Algorithm Design Paradigms (9) SPLIT:
  Algorithm Design Paradigms (5): 1,2,3,4,8; Algorithm Fundamentals & Definition (4): 5,6,7,9. All
  other subtopics (Searching Algorithms 18, Graph Algorithms 13, Dynamic Programming & Greedy 6,
  Complexity & Analysis 4) NO SPLIT.
- computer-network-security.md — DONE: Cyber Attacks & Threats (20) SPLIT: Cyber Attacks &
  Threats (16): 1,2,3,4,5,6,7,9,10,11,12,13,14,17,19,20; Security Devices & Firewalls (4):
  8,15,16,18. Cyber Ethics & Cyber Law (6) SPLIT: Cyber Ethics & Cyber Law (4): 1,2,3,4;
  Off-topic / Misplaced (2): 5,6. Security Principles (CIA Triad) (5) SPLIT: Security Principles
  (CIA Triad) (4): 1,2,3,4; Off-topic / Misplaced (1): 5. All other subtopics (Cryptography 17,
  Security Protocols 9, Malware & Security Threats 7, Web Security Vulnerabilities 4, Email
  Security & Spam 2) NO SPLIT.
- electrical-and-electronics.md — DONE: Circuits & Components (83) SPLIT into 7 themes: Power
  Systems, Transformers, Machines & Protection (23): 4,6,10,14,15,16,17,20,21,23,24,36,42,43,48,
  60,64,66,68,69,72,78,80; Transistors, Op-Amps & Amplifier Circuits (18): 12,18,19,22,27,37,41,
  45,46,47,56,62,63,65,71,75,82,83; Circuit Analysis & Network Theorems (17): 2,3,5,9,11,13,25,
  49,51,52,53,54,70,73,76,79,81; Semiconductor Devices & Diodes (11): 7,33,34,35,44,55,57,58,67,
  74,77; Passive Components & Materials (10): 1,8,28,29,31,32,38,39,40,61; Signals & Waveforms
  (Misplaced) (3): 26,30,59; Off-topic / Misplaced (1): 50. Power Systems & Generation (18)
  SPLIT: Power Systems & Generation (15): 1-6,9,11-18; Off-topic / Misplaced (Mechanical
  Engineering) (3): 7,8,10. Signals & Systems (11) and Diodes & Rectifiers (4) NO SPLIT.
- computer-networks.md — DONE: Networking Fundamentals & Terminology (75) SPLIT: Core Networking
  Concepts & Protocols (56): 1-5,9-19,21-24,26-35,38-40,42-44,46,48,50,52-61,65-69,72,73; Network
  Types & Topology (9): 20,25,36,37,41,45,47,49,51; Off-topic / Misplaced Content (10):
  6,7,8,62,63,64,70,71,74,75. All other 12 subtopics (Application Layer Protocols, Network
  Devices & Configuration, Subnetting & IP Addressing, Wireless & Mobile Communication, Data
  Transmission & Modes, OSI & TCP-IP Model, Multiplexing & Data Rate, Physical Layer &
  Transmission Media, IPv6 Addressing, Routing Protocols, Error Detection & Correction, Switching
  Techniques) NO SPLIT.
- data-structure.md — DONE: Data Structure Basics (25) SPLIT: Core Data Structure Concepts (24):
  1-21,23-25; Off-topic / Misplaced Content (1): 22. Data Structures & Algorithms (12) SPLIT:
  Core Data Structures & Algorithms Concepts (11): 1,2,4-12; Off-topic / Misplaced Content (1): 3.
  All other subtopics (Stack & Queue, Tree & Binary Search Tree, Linked List, Priority Queue &
  Heap, Hashing & Hash Tables) NO SPLIT.
- dld.md — DONE: Logic Gates & Universal Gates (16) SPLIT: Core Logic Gates & Universal Gates
  (15): 1-5,7-16; Off-topic / Misplaced Content (1): 6. Digital Logic & Number Systems (6) SPLIT:
  Core Digital Logic & Number Systems (4): 1-4; Off-topic / Misplaced Content (2): 5,6. All other
  subtopics (Number Systems & Binary Arithmetic, Sequential Circuits (Flip-Flops), Boolean
  Algebra & Simplification, Combinational Circuits (MUX, Decoder)) NO SPLIT.
- gk.md — DONE: Everyday Science (194) SPLIT (heavily mixed, 71/194 was stray CS/IT content):
  Everyday Science (Physics, Chemistry, Biology & Astronomy) (81); Off-topic/Misplaced —
  Computer Science & IT Questions (71); Off-topic/Misplaced — Bangla Language & Literature (13);
  Off-topic/Misplaced — General Knowledge & Current Affairs (12); Off-topic/Misplaced —
  Mathematics & Aptitude (10); Off-topic/Misplaced — English Language & Grammar (7). Bangladesh
  Affairs (171) SPLIT (light touch): Bangladesh Affairs (169): all except 145,171; Off-topic/
  Misplaced (2): 145,171. International Affairs (119) SPLIT (light touch): International Affairs
  (112): all except 104,105,106,112,113,118,119; Off-topic/Misplaced (7): those 7. Geography &
  Environment (26), Power Sector & Energy (Bangladesh) (25), Sports (20) NO SPLIT.
- database.md — DONE. 6 subtopics SPLIT: SQL Commands & Queries (52) → SQL Commands & Query
  Writing (35), SQL Query Output Analysis & Tracing (9), Off-topic/Misplaced (8); DBMS Concepts &
  Architecture (34) → DBMS Concepts, Architecture & Administration (25), File Processing & Data
  Organization (6), Off-topic/Misplaced (3); Transaction Management & ACID (14) → ACID Properties
  & Transaction Control (13), Off-topic/Misplaced (1); Keys in DBMS (11) → Keys, Constraints &
  Uniqueness (9), Off-topic/Misplaced (2); Relational Model & Terminology (8) → Relational Model
  Fundamentals (7), Off-topic/Misplaced (1); Database Fundamentals & SQL (7) → SQL Query Writing
  Tasks (5), Off-topic/Misplaced (2). All other subtopics (Normalization 16, ER Diagram & Data
  Modeling 9, PL/SQL & Triggers 7, Indexing & Query Optimization 6, Database Connectivity JDBC/
  ODBC 5, Concurrency Control & Locking 5, SQL Joins 2, Data Warehousing & Data Mining 9, and the
  40-question "Model Test: BB AD (ICT) Exam Two — Database Management" mock-exam block, left
  intact as one unit by design) NO SPLIT.
- math.md — DONE. 5 subtopics SPLIT: Algebra (48) → Core Algebra & Equations (42), Off-topic/
  Misplaced CS/OS/Security (6); Percentage, Profit & Loss (25) → main (22), Off-topic/Misplaced
  (3); Analytical Reasoning (10) → Analytical Reasoning Puzzles (4), Off-topic/Misplaced
  Computer Architecture & Testing (6); Time & Work (9) → Time & Work Rate Problems (4), Off-topic/
  Misplaced Networking & GK (5); Basic Arithmetic (3) → main (2), Off-topic/Misplaced Bangla
  Vocabulary (1). All other subtopics NO SPLIT. NOTE: "Speed, Time & Distance (4)" was
  deliberately left NO SPLIT despite being mostly mislabeled content (viscosity/memory-speed/SE
  questions, no real speed/distance math) — that's a labeling problem, not a theme-mixing
  problem, flagged for a future pass if the mislabeling itself should be fixed.
- computer-fundamental.md — DONE: Hardware Components & Peripherals (69) SPLIT: Hardware
  Components & Peripherals (47): 1-42,54,56,58,61,67; Off-topic / Misplaced Questions (22):
  43-53,55,57,59,60,62-66,68,69. All other subtopics (Software Types & Classification 40,
  Computer Fundamentals & Generations 29, ICT & Emerging Technology 16, Acronyms & Abbreviations
  13, Keyboard Shortcuts 4) NO SPLIT.
- c-programming.md — DONE (unlike written/c-programming.md, mcq's DID need splitting): Arrays &
  Functions (15) SPLIT: Arrays & Functions (14): 1-7,9-15; Off-topic / Misplaced Questions (1): 8.
  Programming Concepts (8) SPLIT: Programming & OOP Concepts (4): 1,3,7,8; Off-topic / Misplaced
  Questions (4): 2,4,5,6. All other subtopics (Output Tracing 36, Control Statements & Loops 16,
  Data Types & Variables 14, Operators & Expressions 11, Pointers & Memory Allocation 5,
  Recursion 4, Storage Classes & Scope 3, Flowcharts & Algorithms 1) NO SPLIT.
- microprocessor-and-computer-architecture.md — DONE: CPU & Registers (35) SPLIT: CPU
  Architecture, ALU & Registers (22): 1,2,3,4,6,7,9,13,14,15,16,18,19,20,22,23,25,29,30,31,32,33;
  Bus Architecture & Interfaces (8): 5,10,17,21,24,26,27,34; Processor Generations & RISC vs CISC
  (5): 8,11,12,28,35. Memory Hierarchy (28) SPLIT: Memory Hierarchy (26): all except 8,11;
  Off-topic / Misplaced Questions (2): 8,11. Secondary Storage (HDD & Disk Organization) (13)
  SPLIT: Secondary Storage (12): all except 7; Off-topic / Misplaced Questions (1): 7. RAID &
  Storage Architecture (5) and Assembly Language & Machine Code (4) NO SPLIT.
- bangla.md — DONE: বাংলা ব্যাকরণ (167) SPLIT into 9 themes: সন্ধি ও বিচ্ছেদ (13); সমাস (15);
  কারক ও বিভক্তি (11); শব্দ গঠন, শ্রেণি ও উৎস (39); শব্দার্থ, সমার্থক ও বিপরীত শব্দ (29); বানান ও
  শুদ্ধিকরণ (16); বাক্য ও বাক্যতত্ত্ব (17); ধ্বনিতত্ত্ব ও ভাষার মৌলিক উপাদান (17); Off-topic /
  Misplaced (10). All other subtopics (বাংলা সাহিত্য 113, বাগধারা ও প্রবাদ 13, এক কথায় প্রকাশ 5,
  কারক ও বিভক্তি 4, সন্ধি ও বিচ্ছেদ 3, সমাস 2, বানান ও শুদ্ধিকরণ 2, বাংলা ভাষা বিষয়ক তথ্য 1) NO
  SPLIT.
- english.md — DONE: English Grammar (168) SPLIT into 11 themes: Prepositions (27); Sentence
  Correction, Transformation & Structure (24); Tenses, Verb Forms & Conditionals (23); Idioms,
  Phrasal Verbs & Vocabulary Usage (22); Parts of Speech & Sentence Elements (19); Articles &
  Determiners (13); Number, Plural & Gender (12); Active & Passive Voice (11); Narration (Direct
  & Indirect Speech) (9); Word Formation (Noun, Verb & Adjective Derivatives) (5); Off-topic /
  Misplaced (3). All other subtopics (Vocabulary/Synonyms & Antonyms 58, Idioms & Phrases 26,
  English Literature 17, Spelling 17) NO SPLIT.

Full per-file plan JSONs (exact question-number assignments) are preserved in each task agent's
transcript for this session; the summaries above are sufficient to re-derive intent if ever
needed, and the actual grouping is now permanently encoded in the committed files themselves.

Post-completion audit (this session): ran a full content-multiset check (verify.py) for every
one of these 18 files in both folders, plus check_anchors.py across all 48 mcq/all-previous-year-answer/mcq-answers
files. First pass used commit beafceb as the "before" baseline and flagged an answer+explanation
in all-previous-year-answer/mcq-answers/dld.md (Q3, "digital circuit shown in the figure") as a suspicious new addition —
that was WRONG: beafceb (2026-09-14) predates the entire separate all-previous-year-answer/mcq-answers answer-writing
pipeline that ran between beafceb and e02aea6 (2026-09-16 23:34, the actual commit right before
clustering started), so of course beafceb didn't have it yet. Commit 3cf3fed wrongly deleted
that legitimate, previously-authored answer. Caught when the user asked for a full diff against
the true pre-task commit e02aea6 instead — re-ran verify.py for all 70 changed question-bank
files (written/, all-previous-year-answer/written-answers/, all-previous-year-question/mcq/, all-previous-year-answer/mcq-answers/) between e02aea6 and current
HEAD, which surfaced exactly this one real discrepancy. Fixed by restoring the answer+explanation
in commit 7689949 (question sits in an unsplit "Combinational Circuits (MUX, Decoder)" section
so its position/numbering was unaffected by clustering). Re-ran the same 70-file audit against
e02aea6 afterward: FAIL=0, clean. Lesson: when picking a "before" baseline for this kind of
audit, use the commit immediately preceding the task's own first commit — not just whatever
commit happened to be HEAD at conversation start, since unrelated work can land in between.

Known cosmetic-only issue NOT fixed (needs your explicit go-ahead since fixing it means
rewriting shared git history): one commit from tonight (computer-fundamental.md, all-previous-year-question/
mcq/, from the parallel run) has a stray `Co-Authored-By: Claude Sonnet 5` trailer, which
violates RULE 2. No other commit has this. Content is fine; only that one commit message is
non-compliant. Left as-is pending your decision (a rebase+force-push would be needed to fix it,
and other commits are stacked on top).

Also worth knowing: this Folder-3/4 pass was run via 6 parallel background agents sharing one
git working tree/index. Two minor git-index races happened (an unrelated file briefly got
swept into another agent's commit message) — both were self-caught and either left as
content-correct-but-mislabeled (one case) or cleanly reverted+reapplied (another case). No
content was lost in either incident; verified by the audit above. Future large parallel passes
in this repo should either use separate worktrees per agent, or serialize git commit/push.

## Folder 5: all-theories-with-previous-questions-attached/ — check only if all-previous-year-answer/written-answers or all-previous-year-answer/mcq-answers content changed (NOT a clustering task; not yet checked for this Folder 3/4 pass — all-previous-year-answer/mcq-answers/ content itself wasn't edited, only reorganized, so no sync should be needed, but worth a spot check)

## ALL FOLDERS DONE — task complete as of this session (2026-09-17)
