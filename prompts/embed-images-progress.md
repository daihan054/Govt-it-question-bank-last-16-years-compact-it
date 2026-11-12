# RESUME STATE — embedding images into `all-previous-year-answer/written-answers/`

*If context was lost, trust this file over any recollection.*

## The task (user instruction)

> "shob gula written answers er jegula te image add kora dorkar shegula te image
> add koro. Read the answer and fetch relevant image from internet then embed.
> Looping mechanism is same as above, md file → work → commit → push → update
> progress → next md file."

Read every answer in `all-previous-year-answer/written-answers/`. Wherever a real
diagram would make the answer easier to understand, source that diagram and embed
it. One file at a time: work → verify → commit → push → update this file → next.

## Rules (inherited from CLAUDE.md and the elaboration plan)

- **Images are downloaded locally** into `all-previous-year-answer/written-answers/images/`
  and referenced as `images/<name>.<ext>`. **Never** an `https://` image source.
- **`hand-note/images/` is checked first** — 331 GfG images are already downloaded
  and verified there, and the topics overlap heavily. Copy rather than re-download.
- **Only generic concept diagrams get an image.** A structure that belongs to one
  exam question (that question's own ER diagram, its own K-map, its own array)
  stays as the markdown table or ASCII figure it already is.
- **Never embed a wrong-but-available image** just to have one.
- Markdown shape (house convention, 3-space indent to match the answer body):

```
   <short lead-in line>
   ![<full descriptive sentence of what the diagram shows>](images/<name>.webp)

   *<teaching caption>. (Diagram: GeeksforGeeks, "<article title>".)*
```

- **Hard invariants:** question lines byte-identical to baseline `238df65`;
  no `^\d+\.\s` at column 0 inside an answer (Bengali digits count too);
  code fences balanced; headings, counts and TOC untouched.
- **Commits:** `git commit -m "<chapter>.md" -m "Committed by Daihan"`, then push.
  No Claude/AI attribution anywhere.

## Tooling (scratchpad)

| Script | Use |
|---|---|
| `gfg.sh <article-url>` | list full-size `media.geeksforgeeks.org` asset URLs on a GfG page |
| `dl.sh <url> <dest>` | download with referer, verify it really is an image, else delete |
| `insert_img.py <md> <spec>` | insert blocks anchored on a unique existing line (`<<<AFTER <line prefix>`) |
| `verify_answers.py 238df65 <file>` | full invariant check incl. every `images/…` resolving |

## Progress

- Images in `written-answers/images/` at start: **75**
- Image references at start: **136**, in 7 of 24 files

| # | File | Q | imgs before | imgs after | status |
|---|---|---:|---:|---:|---|
| 1 | computer-networks.md | 565 | 0 | **110** | done |
| 2 | data-structure.md | 103 | 0 | **57** | done |
| 3 | dld.md | 158 | 0 | **37** | done |
| 4 | oop.md | 131 | 0 | **45** | done |
| 5 | web-technology.md | 79 | 0 | **28** | done |
| 6 | algorithm.md | 146 | 0 | **66** | done |
| 7 | microprocessor-and-computer-architecture.md | 141 | 0 | **52** | done |
| 8 | c-programming.md | 303 | 0 | **22** | done |
| 9 | computer-fundamental.md | 208 | 4 | **31** | done |
| 10 | electrical-and-electronics.md | 41 | 0 | **12** | done |
| 11 | image-processing.md | 7 | 0 | **5** | done |
| 12 | programming-languages.md | 13 | 0 | **8** | done |
| 13 | compiler-and-toc.md | 26 | 1 | **17** | done |
| 14 | cloud-computing.md | 39 | 6 | **27** | done |
| 15 | ms-office.md | 1 | 0 | 0 | done — none needed |
| 16 | ai-and-ml.md | 70 | 17 | **49** | done |
| 17 | database.md | 312 | 34 | **66** | done |
| 18 | operating-system.md | 217 | 18 | **54** | done |
| 19 | software-engineering.md | 158 | 42 | **106** | done |
| 20 | computer-network-security.md | 205 | 14 | **109** | done |
| 21 | math.md | 100 | 0 | **4** | done |
| 22 | gk.md | 221 | 0 | **2** | done |
| 23 | english.md | 116 | 0 | **0** | done (none needed) |
| 24 | bangla.md | 140 | 0 | **0** | done (none needed) |

## Notes per file

**computer-networks.md** — 110 image references placed (0 before), using 50 distinct
images. 44 copied from `hand-note/images/`, 5 topology diagrams downloaded fresh from
GfG. Covered: OSI stack and encapsulation, TCP/IP model, OSI-vs-TCP/IP, network devices,
all five topologies, TCP three-way handshake, circuit switching, ARP, network types,
client-server, intranet/extranet, DNS resolution, DHCP DORA (4-step), NAT, transmission
media, optical fibre, transmission modes, data-communication components, CRC, SMTP, HTTP,
leaky bucket, STP, multiplexing, routing best path, IoT, Wi-Fi BSS, satellite, PCM, line
coding, AM/FM, DSSS, VLAN, IP fragmentation, tunnelling, HSRP, subnetting, network/host
ID split, stop-and-wait, bandwidth-delay product.
Subnetting *calculations* were deliberately left without images — those are per-question
numeric work, not generic concepts.

**data-structure.md** — 57 image references placed (0 before), 18 distinct images.
15 copied from `hand-note/images/`, 3 downloaded fresh (doubly linked list, circular
linked list, circular queue). Covered: tree terminology, traversals, B-tree, stack
push/pop, stack-vs-queue, queue front/rear, circular queue, singly/doubly/circular
linked lists, array-vs-linked-list memory layout, BST property, max/min heap, heap
array mapping, hash function, separate chaining, linear/non-linear classification.
Expression-conversion and numeric traversal questions were left without images — they
are per-question working, not generic concepts.

**dld.md** — 37 image references placed (0 before), 10 distinct images. 7 copied from
`hand-note/images/`, 3 downloaded fresh (multiplexer, combinational circuit, sequential
circuit). Covered: logic gate symbols and truth tables, universal-gate proofs, number
systems, K-map grid and Gray-code labelling, full adder, multiplexer, De Morgan in gate
form, master-slave flip-flop, shift/ring counter, decade counter, combinational vs
sequential. K-map *simplifications*, base conversions and Boolean *simplifications* were
left without images — each is that question's own working.

**oop.md** — 45 image references placed (0 before), 7 distinct images, all copied from
`hand-note/images/`. Covered: the four pillars (encapsulation, abstraction, inheritance,
polymorphism), the five inheritance types and the diamond problem, overloading vs
overriding, class vs object, constructors, abstract classes and interfaces, JVM/JRE/JDK
layering and JVM internals. Coding exercises and output-tracing questions were left
without images.

**web-technology.md** — 28 image references placed (0 before), 8 distinct images.
3 copied from `hand-note/images/`, 5 downloaded fresh (HTML page structure, CSS box
model, DOM tree, AJAX cycle, REST API). Covered: HTML document structure, CSS box model
(padding vs margin), DOM tree and DOM manipulation, AJAX and the jQuery wrappers,
HTTP request/response, GET vs POST, HTTP vs HTTPS, statelessness, URL-to-page pipeline,
REST APIs and REST vs SOAP, three-tier architecture, client vs server-side scripting,
MVC frameworks. Code-writing questions (HTML tables, JS validation) were left as code.

**algorithm.md** — 66 image references placed (0 before), 22 distinct images, all copied
from `hand-note/images/`. Covered: quick sort partition and recursion tree, merge sort
divide and merge, bubble/selection/insertion/heap/radix sort, BFS vs DFS, topological
sort, Dijkstra, Kruskal MST, asymptotic notation and growth-rate curves, binary vs linear
search, memoisation vs tabulation, fractional knapsack, activity selection, adjacency
matrix vs list, Huffman tree, P/NP classes. Per-question sorting traces and complexity
derivations were left as working.

**microprocessor-and-computer-architecture.md** — 52 image references placed (0 before),
14 distinct images. 11 copied from `hand-note/images/`, 3 downloaded fresh (RAID 0, 1, 5).
Covered: von Neumann CPU organisation, 8086 internal architecture and flag register,
memory hierarchy, cache hit/miss, RAID 0/1/5, instruction pipelining, RISC vs CISC,
CPU vs GPU cores, DMA, system buses, threads vs cores, SSD placement. CPU-cycle and
cache-address calculations were left as working.

**c-programming.md** — 22 image references placed (0 before), 7 distinct images, all
copied from `hand-note/images/`. Deliberately restrained: 280 of the 303 questions are
coding exercises or output traces, where the code **is** the answer and a stock diagram
would add nothing. Images were placed only on the conceptual questions: C data types,
the three loop forms, storage classes and variable scope, the compilation pipeline and
where each class of error is caught, pointers, arrays in memory, strings and the null
terminator, struct vs union.

**computer-fundamental.md** — 31 image references (4 before), 8 distinct images, all from
`hand-note/images/`. Covered: computer functional units, input/output device families,
the boot sequence and where BIOS/UEFI/CMOS act, blockchain hash chaining, cloud service
models, digital signatures, IoT architecture for IR 4.0, system vs application software.
Acronym lists, Bangla/English grammar and GK strays in this file were left alone.

**electrical-and-electronics.md** — 12 image references placed (0 before), 4 distinct
images. 2 copied from `hand-note/images/` (full-wave rectifier, transformer), 2
downloaded fresh (p-n junction diode, BJT as two junctions). Covered: p-n junction and
forward/reverse bias, LED vs laser diode, AC-to-DC chain, transformer turns ratio, BJT
terminals, current gain and the cut-off/active/saturation regions. Circuit-analysis
calculations (Thevenin, Norton, ADC/DAC maths) were left as working.

**image-processing.md** — 5 image references placed (0 before), 3 images downloaded
fresh (raster vs vector, erosion, dilation). Covered: raster/vector scaling behaviour and
morphological erosion/dilation with opening and closing. The Butterworth filter and Canny
questions were left textual — no faithful GfG figure was available for them.

**programming-languages.md** — 8 image references placed (0 before), 4 distinct images.
2 copied from `hand-note/images/` (public-key encryption, RSA worked example), 2
downloaded fresh (.NET component stack, CLR compilation flow). Covered: .NET Framework
components, CLR and JIT compilation, garbage collection, RSA and public-key cryptography.

**compiler-and-toc.md** — 17 image references (1 before), 5 distinct images, all copied
from `hand-note/images/`. Covered: compiler vs interpreter, the six compiler phases and
which phase catches which error, lexical analysis and tokens, parsing, linker vs loader,
derivation trees and grammar ambiguity, the Chomsky hierarchy and DFA/NFA. DFA design
questions keep their own state diagrams as ASCII.

**cloud-computing.md** — 27 image references (6 before), 6 distinct images, all from
`hand-note/images/`. Covered: IaaS/PaaS/SaaS responsibility split, cloud architecture
front end and back end, virtualisation and the hypervisor, type 1 vs type 2 hypervisors,
VM vs container and Docker, load balancing for scalability, elasticity, high availability
and cluster vs grid. The VM resource-allocation calculation was left as working.

**ms-office.md** — reviewed, **no image added**. The file holds one question, an Excel
formula for averaging the best three of four values. The answer is four worked formulas;
no diagram exists that would explain it better than the formulas themselves, and the
rules forbid embedding a loosely related image just to have one.

**ai-and-ml.md** — 49 image references (17 before), 17 distinct images, all from
`hand-note/images/`. Added: ML paradigm tree, k-means, decision tree, AI/ML/DL nesting,
neural network layers, backpropagation, perceptron, overfitting curves, bias-variance
trade-off, reinforcement learning loop, bagging vs boosting, Apriori, AI agent.

**database.md** — 66 image references (34 before), 8 new distinct images copied from
`hand-note/images/`. Added: ACID properties, deadlock and the wait-for graph, the
normal-form hierarchy, B-tree indexing, query processing stages, distributed databases
and fragmentation, the CAP theorem for SQL vs NoSQL vs NewSQL, and the three-level DBMS
architecture. SQL query-writing questions keep their queries as the answer.

- **operating-system.md** — 33 new image blocks, 18 → **54** refs. CPU scheduling (algorithms + scheduling queues), deadlock (resource-allocation graph on 5 questions), paging/page-table/TLB, virtual memory & thrashing, threads + semaphore, OS structure/system call/OS functions, inode, and Linux architecture on the permission and shell questions. Calculation questions (Gantt charts, page-fault traces, Banker's algorithm, specific command outputs) left as tables/ASCII.

- **software-engineering.md** — 44 new image blocks (59 images), 42 → **106** refs. Agile vs waterfall, SDLC phases, software maintenance types, the V-model for verification/validation, black-box testing (9 questions), testing levels, testing types, alpha/beta, UML class relationships + class notation + use-case notation + sequence layout, MVC on 5 more questions, requirement types + requirements-engineering process, coupling/cohesion, COCOMO. Downloaded 6 new GfG images (v-model, agile model, use-case notations, software maintenance, testing types, black-box). A wrong 'coupling-cohesion' asset was fetched and deleted — hand-note's coupling.webp/cohesion.webp used instead. Question-specific drawings (draw the class diagram for X, draw the DFD for Y, function-point calculation) left as ASCII/tables.

- **computer-network-security.md** — 87 image blocks (two passes), 14 → **109** refs. ARP spoofing, DNS poisoning, MitM, DDoS botnet, active/passive attack, phishing, symmetric-vs-asymmetric, public key, RSA, hash function, digital signature, Caesar cipher, firewall, IDS, proxy, malware types, SQL injection, XSS, CSRF, SSL/TLS handshake, CIA triad, VPN tunnel, IPsec architecture + tunnel mode. Downloaded 10 new GfG images; a terminal-screenshot 'SQL injection' asset was fetched and deleted before the right diagram was found. The first pass missed 13 blocks because question numbering restarts inside each `### Theory` sub-heading — re-run with `###` keys.

- **math.md** — only **4** refs, deliberately. Almost every question is a worked calculation whose figure belongs to that question alone, so it stays as the existing step-by-step working. The one genuinely generic diagram is the Venn picture of union and intersection; it goes on the set-definition question and two set-identity questions, where it explains inclusion–exclusion rather than restating one problem's numbers. A disjoint-sets asset was downloaded by mistake and replaced with the correct A ∩ B shading.

- **gk.md** — only **2** refs, deliberately. 218 of the 221 questions are factual recall (who, when, where, how many); the honest illustration for those would be a photograph of a person, place or monument, which is neither a teaching diagram nor safe to redistribute. Two questions do rest on a real concept diagram: radio waves (the electromagnetic spectrum) and the transistor. Both got one.

- **english.md / bangla.md** — **no images added**, and none should be. Every question is language work: focus writing, grammar, translation, idioms, vocabulary, letters, comprehension, সারমর্ম, এক কথায় প্রকাশ. There is no mechanism, structure or process in them for a diagram to show, and a decorative picture would only add weight to the file. Both verify `ok` unchanged.

---

## Task complete — 24 / 24 files

Image references across `all-previous-year-answer/written-answers/`: **136 → ~900**, image files **75 → 310**. Every reference is a local relative path under `written-answers/images/`; no remote image sources anywhere. Four files carry few or no images on purpose — `ms-office.md` (0), `gk.md` (2), `math.md` (4), `english.md` and `bangla.md` (0) — because their questions are recall, calculation or language work rather than mechanisms a diagram can explain.
