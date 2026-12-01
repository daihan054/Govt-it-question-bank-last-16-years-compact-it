# বাংলাদেশ ব্যাংক সহকারী পরিচালক (ICT) ২০২৬ — MCQ সাজেশন

**ভিত্তি:** [`all-previous-year-question/`](../../all-previous-year-question/)-এর ৫০টি `.md` ফাইল সম্পূর্ণ পড়া হয়েছে — ৫,৯১০টি প্রশ্ন, ৩৫০টি আলাদা পরীক্ষা, ২০১১–২০২৬। MCQ অংশে ২,৭৪২টি প্রশ্ন। বাংলাদেশ ব্যাংকের ১৫টি পরীক্ষার ৩৫৯টি রেকর্ড (MCQ ২২৫ + লিখিত ১৩৪)।

**মূল রেফারেন্স:**
1. `Bangladesh Bank Assistant Director (ICT) 07.02.2025 (ET: DU)` — মার্জ হওয়া পদের একমাত্র প্রশ্নপত্র। মোট ৫৬ রেকর্ড = **৪৫টি MCQ + ১১টি লিখিত**।
2. ভাণ্ডারের অন্যান্য `ET: DU` MCQ পরীক্ষা: `Combined 4 Bank Assistant Programmer (AP) 2020 (ET: DU)` ও `Combined Bank Senior Officer (IT) 2018 (ET: DU)`।
3. **DU IIT সিলেবাস রেফারেন্স:** DU IIT-র *BSSE Curriculum (2022–2023)* — ২০২৬-এর পরীক্ষক **DU IIT** হওয়ায় তাদের মূল কোর্স ও পাঠ্যবই (Silberschatz, Kurose & Ross, Pressman, Sommerville, Gamma, Stallings, Schildt, CLRS) থেকে অতিরিক্ত সম্ভাব্য টপিক নিচে যোগ করা হয়েছে।

**DU IIT নোট:** DU IIT-র BSSE সিলেবাসে **Software Engineering, Testing, Design Patterns/SOLID, Security & IT Law, Database, Networking (Kurose & Ross), OS, DLD/Architecture, DS/Algo, C/Java OOP** সবচেয়ে বেশি গুরুত্ব পায়। তবে সতর্কতা: `AD'25 (ET: DU)`-এ **Electrical & Electronics** (Diodes/Rectifiers/Zener, Circuits, Inductance) থেকে ৬+ MCQ এসেছিল যদিও এটা BSSE সিলেবাসে নেই — তাই ওটা বাদ দেওয়া যাবে না।

**মার্ক ডিস্ট্রিবিউশন:** MCQ ১ ঘণ্টায় ১০০ = **IT ৭৫ + Non-IT ২৫ (Math ১৫ + GK ১০)**। MCQ পাশ না করলে লিখিত খাতা দেখা হয় না।

### স্টারের অর্থ

| স্টার | মানে |
|---|---|
| ★★★★★ | AD(ICT) ২০২৫-এ এসেছে (বিশেষত একই পত্রে দুইবার), বা একাধিক পরীক্ষায় হুবহু repeat |
| ★★★★ | বাংলাদেশ ব্যাংকের অন্য পরীক্ষায় এসেছে, অথবা সাবটপিকটা খুব বড় |
| ★★★ | ব্যাংক সেক্টরে নিয়মিত আসে |
| ★★ | আছে, কিন্তু ঘনত্ব কম |
| ★ | বিরল — সময় থাকলে দেখবেন |

`AD'25` = Bangladesh Bank Assistant Director (ICT) 07.02.2025 · `(৫২)` = ঐ সাবটপিকে মোট প্রশ্ন সংখ্যা

---

## Important topic

| Topic | ★ | Subtopic | ★ | প্রমাণ |
|---|---|---|---|---|
| **Database** | ★★★★★ | SQL Commands & Queries — DDL/DML/DCL, clause order | ★★★★★ | AD'25 ×৩ · (৫২) সর্ববৃহৎ |
| | | Transaction Management & ACID | ★★★★★ | AD'25 ×১ · ৮ পরীক্ষা |
| | | Indexing & Query Optimization | ★★★★ | AD'25 ×১ · (৬) |
| | | Normalization — 1NF/2NF/3NF/BCNF, partial ও transitive dependency | ★★★★ | (১৬) · BB AP'16 |
| | | Keys in DBMS — primary/candidate/super/foreign | ★★★★ | (১১) · BB AP'11 |
| | | ER Diagram & Data Modeling | ★★★ | (৯) · ৩ পরীক্ষায় হুবহু |
| | | DBMS Concepts & Architecture | ★★★ | (৩৪) |
| | | Data Warehousing & Data Mining | ★★★ | (৯) · BB AME'23 ×৪ |
| | | Relational Model & Terminology (tuple, degree) | ★★ | (৮) |
| | | PL/SQL & Triggers | ★★ | (৭) |
| | | Concurrency Control & Locking | ★★ | (৫) |
| | | SQL Joins — outer join কখন | ★★ | (২) |
| | | Database Connectivity (JDBC/ODBC) | ★ | (৫) · BB AP'11 |
| **Electrical & Electronics** | ★★★★★ | Diodes & Rectifiers — AC→DC, Zener reverse breakdown | ★★★★★ | **(৪)-এর ৪টিই AD'25** |
| | | Circuits & Components — series/parallel, inductance, transformer | ★★★★★ | AD'25 ×২ · (৮৩) সর্ববৃহৎ |
| | | Transistor / BJT / MOSFET / Op-amp | ★★★ | BB AME'13 ×২ · BB AD(IT)'16 |
| | | Signals & Systems — filter, transfer function | ★★ | (১১) |
| | | Power Systems & Generation | ★★ | (১৮) · বেশিরভাগ BPSC/BREB |
| **Computer Networks** | ★★★★★ | Subnetting & IP Addressing — CIDR, mask, host count | ★★★★★ | AD'25 ×১ · MCQ (৩৩) + লিখিত (১০৯) |
| | | Private / loopback / class-নির্ণয় | ★★★★★ | ৫ পরীক্ষায় হুবহু |
| | | Application Layer Protocols — SMTP/POP3/FTP/HTTP + port | ★★★★ | (৫৮) সর্ববৃহৎ · BB AME'11 |
| | | OSI & TCP-IP Model — layer, PDU | ★★★★ | (১৬) · BB AP'16, BB AME'13 |
| | | IPv6 Addressing — ১২৮ bit, tunneling | ★★★★ | ৩ পরীক্ষায় হুবহু · BB AP'23 |
| | | Network Devices — hub/switch/router/bridge, collision domain | ★★★★ | (৩৮) · BB AME'23 ×৩ |
| | | DHCP / DNS | ★★★ | (১৫)+(১৭) · একাধিক repeat |
| | | Routing Protocols — OSPF/RIP/BGP, Dijkstra | ★★★ | (১৩) · BB AME'23 |
| | | Multiplexing & Data Rate — Nyquist, Shannon | ★★★ | (১৫) · BB AME'13 |
| | | Data Transmission & Modes — simplex/duplex, PCM, modulation | ★★★ | (১৬) |
| | | Physical Layer & Media — fiber, UTP/STP, coaxial | ★★★ | (১৪) |
| | | Wireless & Mobile — Wi-Fi/Bluetooth/LTE/5G | ★★ | (২৩) · BB AME'11, '13 |
| | | Error Detection — CRC, parity | ★★ | (৩) |
| | | Switching Techniques — circuit vs packet | ★★ | (৩) · BB AME'11 |
| **DLD (ডিজিটাল লজিক)** | ★★★★★ | Number Systems & Binary Arithmetic — 2's complement, base conversion | ★★★★★ | AD'25 ×১ · **(৪৫) DLD-র সর্ববৃহৎ** · BB AME'23 |
| | | Logic Gates & Universal Gates — NAND/NOR | ★★★★★ | AD'25 ×১ · **৪ পরীক্ষায় হুবহু** · BB AME'11 |
| | | Boolean Algebra & Simplification | ★★★ | (৪) · ২ পরীক্ষায় হুবহু |
| | | Sequential Circuits — flip-flop, counter | ★★★ | (৬) · BB AME'23 |
| | | Combinational Circuits — MUX, decoder | ★★★ | (২) · BB AME'23 |
| **Data Structure** | ★★★★★ | Priority Queue & Heap | ★★★★★ | **(৩)-এর ২টিই AD'25** |
| | | Stack & Queue — LIFO, push/pop, infix→postfix | ★★★★★ | AD'25 ×১ · (২৩) · BB AP'16 ×৩ |
| | | Linked List — sorted insertion Θ(n²) | ★★★★★ | AD'25 ×১ · ৩ পরীক্ষায় হুবহু |
| | | Tree & Binary Search Tree — traversal, node সংখ্যা | ★★★★ | (২০) |
| | | Data Structure Basics — linear vs non-linear | ★★★ | (২৫) · BB AP'16 ×২ |
| | | Hashing & Hash Tables — load factor | ★★★ | (২) |
| **Computer / Network Security** | ★★★★★ | Cryptography — digital signature, symmetric vs asymmetric, RSA | ★★★★★ | **AD'25 ×৩** · (১৭) |
| | | Email Security & Spam — TLS in transit | ★★★★★ | **(২)-এর ১টি AD'25** |
| | | Cyber Attacks & Threats — DoS/MITM/phishing/rootkit | ★★★ | (২০) |
| | | Security Protocols — SSL/TLS/HTTPS/SSH/SFTP | ★★★ | (৯) |
| | | Security Principles (CIA Triad) | ★★★ | (৫) |
| | | Malware — virus/worm/trojan/ransomware | ★★★ | (৭) · BB AME'11 |
| | | Web Security — SQL injection, XSS | ★★★ | (৪) · ২ পরীক্ষায় হুবহু |
| | | Cyber Ethics & Cyber Law | ★★ | (৬) · BB AME'23 |
| **গণিত (Math)** | ★★★★★ | Percentage, Profit & Loss | ★★★★★ | AD'25 ×১ · (২১) |
| | | Time, Work & Distance — পাইপ/ট্যাংক, ট্রেন | ★★★★★ | AD'25 ×১ · (১১) |
| | | Average & Age Problems | ★★★★★ | AD'25 ×১ · (৬) |
| | | Analytical Reasoning — দিক, ওজন-ধাঁধা | ★★★★★ | **AD'25 ×২** · (৩) |
| | | Algebra — সরলীকরণ, factorization, log | ★★★★ | (৪১) সর্ববৃহৎ |
| | | Arithmetic & Number Series — মৌলিক সংখ্যা, ধারা | ★★★★ | (১৬) |
| | | Geometry — ত্রিভুজ, বৃত্ত, ঘড়ির কোণ | ★★★ | (২৩) |
| | | Set Theory | ★★★ | (৮) · ২ পরীক্ষায় হুবহু |
| | | Ratio & Proportion | ★★★ | (৬) |
| | | Permutation & Combination | ★★ | (৫) |
| | | Probability & Statistics | ★★ | (৪) |
| | | Trigonometry | ★★ | (৪) |
| **GK** | ★★★★★ | International Affairs — নোবেল, সংস্থার সদর দপ্তর, দেশ/শহর | ★★★★★ | **AD'25 ×২** · (১০৩) |
| | | Bangladesh Affairs — মুক্তিযুদ্ধ, সংবিধান, ভূগোল, অর্থনীতি | ★★★★★ | AD'25 ×১ · (১৭১) সর্ববৃহৎ |
| | | Geography & Environment — প্রণালী, খাল, মহাদেশ | ★★★★ | AD'25 ×১ · (২৬) |
| | | Sports — বিশ্বকাপ, অলিম্পিক | ★★★★ | AD'25 ×১ · (২০) |
| | | Everyday Science | ★★★ | (৭৭) |
| | | Recent banking terms — NPSB, RTGS, BEFTN, MFS | ★★★★ | লিখিত GK-তে BB SO(IT)'24 |
| | | Power Sector & Energy | ★ | (২৫) · প্রায় সবই BREB/EGCB |
| **Software Engineering** | ★★★★ | Software Testing — unit/integration/alpha/beta/regression | ★★★★★ | **AD'25 ×২** · (২০) সর্ববৃহৎ |
| | | SDLC Models — waterfall-এর অসুবিধা, agile | ★★★★★ | AD'25 ×১ · BB AME'23 |
| | | Software Design & Metrics — coupling, cohesion, cyclomatic | ★★★ | (৮) · BB AP'23 |
| | | Design Patterns | ★★ | (৩) · BB AP'23 |
| | | Requirements Engineering (SRS) | ★★ | (১) |
| **C Programming** | ★★★★ | Output Tracing — `++`/`--`, integer division, `%c` vs `%d` | ★★★★★ | **AD'25 ×২** · (৩৬) সর্ববৃহৎ · BB AP'23 ×৩ |
| | | Operators & Expressions — precedence, bitwise, logical | ★★★★ | (১১) · BB AP'11 ×২ |
| | | Data Types & Variables — valid identifier, 32-bit range | ★★★ | (১৪) |
| | | Control Statements & Loops — do-while, switch, break | ★★★ | (১৬) · BB AP'16 |
| | | Arrays & Functions — array pass = base address | ★★★ | (১৫) · BB AP'11 |
| | | Pointers & Memory — malloc/calloc, `int (*a)[10]` | ★★★ | (৫) · BB AP'11 |
| | | Recursion | ★★★ | (৪) · ২ পরীক্ষায় হুবহু |
| | | Storage Classes & Scope | ★★ | (৩) |
| **OOP** | ★★★★ | Encapsulation & Access Modifiers — global variable ভাঙে | ★★★★★ | AD'25 ×১ · (৭) · BB DEO'20 |
| | | Polymorphism & Overloading — কোন operator overload হয় না | ★★★★★ | AD'25 ×১ · (১৬) · BB AP'23, BB AP'11 |
| | | Java Programming — `new`, bytecode, JVM/JDK/JRE, Runnable | ★★★★ | (৪৮) সর্ববৃহৎ · **৫ পরীক্ষায় হুবহু** · BB AP'11 ×২ |
| | | OOP Concepts — চার স্তম্ভ, "কোনটি বৈশিষ্ট্য নয়" | ★★★★ | (১১) · BB AME'23 |
| | | Inheritance — সাব/সুপার ক্লাস, default access | ★★★ | (৬) |
| | | Constructors & Destructors | ★★★ | (৬) · BB AP'11 |
| | | Exception Handling — try/catch/finally | ★★ | (৬) |
| **Microprocessor & Computer Architecture** | ★★★★ | Memory Hierarchy — Register>Cache>RAM>SSD>HDD, SRAM vs DRAM | ★★★★★ | (২৮) · **BB AD(IT)'16 ×৫** |
| | | CPU & Registers — PC, IR, MAR, Accumulator, ALU, bus | ★★★★ | (৩৫) সর্ববৃহৎ · BB AD(IT)'16 ×৩ |
| | | Secondary Storage — track/sector, disk capacity | ★★★★ | (১৩) · **BB AD(IT)'16 ×৬** · BB AME'11 |
| | | RAID & Storage Architecture | ★★★ | (৫) |
| | | Assembly & Addressing Modes — 8086, MOV | ★★★ | (৪) · BB AME'11 |
| | | RISC vs CISC | ★★★ | BB AME'13 · ২ পরীক্ষায় হুবহু |
| | | Pipeline Hazard | ★★ | (১) |
| **Operating System** | ★★★★ | Process Management & Scheduling — state, turnaround, FCFS/SJF/RR | ★★★★★ | AD'25 ×১ · (২৪) সর্ববৃহৎ |
| | | Virtual Memory & Paging — page fault, LRU, Belady | ★★★ | (১৩) · BB AME'11 |
| | | Deadlock — Banker's algorithm, safe sequence | ★★★ | (৬) |
| | | OS Concepts — kernel, bootstrap, multiprogramming | ★★★ | (১৬) · BB AME'11 |
| | | Linux Commands — chmod, cron, grep | ★★★ | (৯) |
| | | Process Synchronization — semaphore, critical section | ★★ | (২) |
| | | File Systems & Disk — extension, recycle bin | ★★ | (৪) · BB AME'11 ×২ |
| **Algorithm** | ★★★★ | Searching — linear vs binary, complexity | ★★★★★ | AD'25 ×১ · (১৮) · BB AP'23, BB AME'13 |
| | | Sorting — কোন শর্তে কোন sort, complexity | ★★★★ | (২০) সর্ববৃহৎ · BB AP'23 ×২, BB AP'16 |
| | | Algorithm Design Paradigms — D&C, NP-complete | ★★★ | (৯) · BB AP'23, BB AME'13 |
| | | Graph Algorithms — MST, Dijkstra, topological sort | ★★★ | (১৩) |
| | | Dynamic Programming & Greedy — memoization | ★★★ | (৬) · BB AP'23 |
| | | Complexity & Analysis — Θ/O/Ω | ★★★ | (৪) · BB AP'23 |
| **Web Technology** | ★★★ | HTTP & Status Codes — 500/403/200/503 | ★★★★★ | AD'25 ×১ · (৫) · BB SO(IT)'24 |
| | | Full Stack & Web Servers — Apache/Tomcat/Jetty/Tornado | ★★★★ | AD'25 ×১ · (৫) |
| | | HTML, XML & Web Fundamentals — tag, URL | ★★★ | (১৫) · BB AP'11 |
| | | Web Services & APIs — REST, JSON | ★★★ | (৬) · ৩ পরীক্ষায় হুবহু |
| | | PHP & Server-Side | ★★ | (৯) · BB AP'11 ×৪, BB AP'16 ×২ |
| | | Scripting & JavaScript | ★★ | (৮) · BB AP'11 ×৩, BB AP'16 ×২ |
| | | CSS & Styling | ★ | (১) |
| **Cloud Computing** | ★★★ | Containers & Virtualization — Docker vs Docker Hub | ★★★★★ | **(২)-এর ১টি AD'25** |
| | | Cloud Computing Fundamentals — virtualization = resource pooling | ★★★★ | (১৪) · **BB AME'23 ×৩** |
| | | Cloud Service Models — IaaS/PaaS/SaaS | ★★★★ | (৪) · **BB AME'23 ×২** |
| **Computer Fundamental** | ★★★ | Hardware Components & Peripherals — BIOS, printer, monitor | ★★★ | (৪১) · BB AME'11 ×৮, BB AD(IT)'16 ×২ |
| | | Software Types — compiler/interpreter, machine language | ★★★ | (৪০) · BB AME'11 |
| | | Computer Fundamentals & Generations — ENIAC, Unicode, প্রজন্ম | ★★★ | (২৯) · BB AD(IT)'16 ×৬, BB DEO'20 ×৪ |
| | | ICT & Emerging Tech — blockchain, IoT, AR/VR, Smart Bangladesh | ★★★ | (১৬) |
| | | Acronyms & Abbreviations | ★★★ | (১৩) · BB AD(IT)'16, BB AME'11 |
| | | Keyboard Shortcuts | ★★ | (৪) |
| **AI & ML** | ★★ | Machine Learning & AI Concepts — supervised/unsupervised/reinforcement | ★★ | (১৮) · কোনো BB hit নেই |
| **Programming Languages** | ★★ | Visual Basic & .NET | ★★ | (৭) · **BB AP'11 ×৫** |
| | | Python — `9//2`, list, DRY | ★★ | (১০) · BB AP'23 |
| | | Mobile & Android | ★ | (৭) |
| **MS Office** | ★★ | MS Excel — formula, shortcut | ★★ | (১০) · **BB AP'11 ×৩** |
| | | MS Word / PowerPoint / Access | ★★ | (৯) · BB AP'11 ×৪ |
| **Compiler & TOC** | ★ | Automata & Formal Languages — regular expression, PDA | ★ | (৬) · কোনো BB hit নেই |
| **বাংলা / ইংরেজি MCQ** | ★ | ব্যাকরণ, সাহিত্য, vocabulary | ★ | AD'25-এ **০টি** · মার্ক বিভাজনে নেই (IT ৭৫ + Math ১৫ + GK ১০) |
| **Mechanical Engineering** | ★ | — | ★ | (৩৬)-এর সবই BPSC Senior Instructor (MEW) 2021 · BB-তে কখনো আসেনি |

---

## Prediction

**BB AD(ICT) ২০২৬-এর MCQ-তে যেগুলো আসার সবচেয়ে বেশি সম্ভাবনা।** প্রতিটার পাশে কেন — সেই প্রমাণ দেওয়া। *(ভবিষ্যতের প্রশ্ন কেউ নিশ্চিত করে বলতে পারে না; স্টার দিয়ে আমার আত্মবিশ্বাসের মাত্রা বোঝানো হয়েছে, যেটা পুরোপুরি ঐতিহাসিক ডেটার ওপর দাঁড়ানো।)*

| # | যা আসবে | কেন | ★ |
|---|---|---|---|
| ১ | **Digital signature কোন অ্যালগরিদম / কোন key** → RSA, asymmetric; sign হয় প্রেরকের private key-তে | AD'25-এ **দুইবার**। পুরো MCQ ফোল্ডারে digital signature-এর ৪টা প্রশ্নের ২টাই এই এক পত্রে | ★★★★★ |
| ২ | **Rectifier AC→DC / Zener reverse breakdown region-এ** | *Diodes & Rectifiers* সাবটপিকের **৪টার ৪টাই AD'25-এর**, আর rectifier ও Zener দুটোই দুইবার | ★★★★★ |
| ৩ | **DDL / DML / DCL / TCL কোনটা কোনটা** | AD'25-এ **দুইবার** + আরও ৮ পরীক্ষা। সবচেয়ে বেশি নিশ্চিত ডেটাবেজ আইটেম | ★★★★★ |
| ৪ | **Priority queue → Heap** | *Priority Queue & Heap*-এর **৩টার ২টাই AD'25-এর** | ★★★★★ |
| ৫ | **Universal gate = NAND / NOR** | AD'25 + Probashi Kallyan'18 + Combined Bank ME'18 + Sonali'16 — **৪ পরীক্ষায় হুবহু** | ★★★★★ |
| ৬ | **ইমেইল transit-এ TLS; email security-তে AES+RSA+SHA** | AD'25-এ **দুইবার**; *Email Security* সাবটপিকে মোট ২টা প্রশ্ন | ★★★★★ |
| ৭ | **2's complement + base conversion** (dec↔bin↔oct↔hex) | AD'25 + BB AME'23 + আরও ৩ পরীক্ষা; সাবটপিকে **৪৫টা** প্রশ্ন — DLD-র বৃহত্তম | ★★★★★ |
| ৮ | **Subnetting — নির্দিষ্ট host-এর জন্য mask/CIDR** (/24=২৫৪, /26=৬২, /27=৩০, /28=১৪) | AD'25 + BB AP'23 ×২ + BB AME'23 + BB AP'16; MCQ ৩৩ + লিখিত ১০৯ = ভাণ্ডারের সবচেয়ে ঘন টপিক | ★★★★★ |
| ৯ | **ACID — ব্যাংক ট্রান্সফার দৃশ্যপটে Atomicity** | AD'25-এ ঠিক এই মোড়কেই এসেছে; ACID ৮ পরীক্ষায় ফিরে এসেছে | ★★★★★ |
| ১০ | **Stack: LIFO, function call, expression evaluation, infix→postfix** | AD'25 + BB AP'16 ×৩ + BB AP'23; সাবটপিকে ২৩টা প্রশ্ন | ★★★★★ |
| ১১ | **Private IP range (10/8, 172.16/12, 192.168/16) ও loopback 127.0.0.1** | ৫টা আলাদা ব্যাংক পরীক্ষায় হুবহু + AD'25-এ class-নির্ণয় | ★★★★★ |
| ১২ | **Integration testing = interface পরীক্ষা; unit vs integration** | AD'25-এ এই এক প্রশ্নেই ট্যাগ **দুইবার**; *Software Testing* SE-র বৃহত্তম সাবটপিক | ★★★★★ |
| ১৩ | **Waterfall model-এর অসুবিধা / ধাপ সংখ্যা** | AD'25 + BB AME'23 | ★★★★★ |
| ১৪ | **Global variable encapsulation ভাঙে** | AD'25 + BPSC AP'20 + **BB DEO(IT)'20** + BCC AP'23 | ★★★★★ |
| ১৫ | **Linked list-এ sorted insertion = Θ(n²)** | AD'25 + 6 Banks & FI'21 + Janata ANE'20 — **৩ পরীক্ষায় হুবহু** | ★★★★★ |
| ১৬ | **Linear search-এর সুবিধা / binary search-এর শর্ত ও O(log n)** | AD'25 + BB AP'23 + BB AME'13 + ২ পরীক্ষার repeat | ★★★★★ |
| ১৭ | **HTTP status 500 (+ 403, 404, 200, 503)** | AD'25 + লিখিত অংশে BB SO(IT)'24 → SO IT'26-এ পুনর্ব্যবহৃত | ★★★★ |
| ১৮ | **Series/parallel রোধ → মোট current বা equivalent রোধ** | AD'25 + BB AME'23 + BTRC'21 + BTRC'19 + BPSC'21 | ★★★★ |
| ১৯ | **Inductance কীসের ওপর নির্ভর করে (turns, permeability, ক্ষেত্রফল)** | AD'25 + BDCCL'22-এ উল্টো রূপে দুইবার | ★★★★ |
| ২০ | **C output tracing — `++`/`--`, `int a = 5*10.5+5.0`, `printf("%c", 100)`** | AD'25 ×২ + BB AP'23 ×৩ + BB AP'11; সাবটপিকে ৩৬টা প্রশ্ন | ★★★★ |
| ২১ | **Process I/O চাইলে → Waiting (Blocked); turnaround time-এর সংজ্ঞা** | AD'25 + ৩টা ব্যাংক পরীক্ষা | ★★★★ |
| ২২ | **Indexing read দ্রুত করে (normalization নয়)** | AD'25 + Sonali & Janata DBA'21 ×৩ + Combined Bank ME'18 | ★★★★ |
| ২৩ | **SQL clause execution order — প্রথমে FROM** | AD'25; সাথে WHERE vs HAVING (Combined 3 Bank AP'18) | ★★★★ |
| ২৪ | **Docker = container platform, Docker Hub = image repository; IaaS/PaaS/SaaS** | AD'25 + **BB AME'23 ×৫** (cloud ফাইলে একক পরীক্ষার সর্বোচ্চ ঘনত্ব) | ★★★★ |
| ২৫ | **কোনটি web server নয়** (PHP নয়; Apache Tomcat/Jetty/Tornado হলো) | AD'25 | ★★★★ |
| ২৬ | **Memory-র গতিক্রম + SRAM vs DRAM (refresh)** | **BB AD(IT)'16 একাই ৫টা memory প্রশ্ন দিয়েছে** + ২ পরীক্ষার repeat | ★★★★ |
| ২৭ | **Operator overloading — কোনটা overload হয় না (`::`, `.`, `?:`, `sizeof`)** | AD'25 + BB AP'23 + Sonali & Janata'19 ×৩ + BB AP'11 | ★★★★ |
| ২৮ | **IPv6 = ১২৮ bit, broadcast নেই, IPv4-in-IPv6 = tunneling** | ৩ পরীক্ষায় হুবহু + BB AP'23 | ★★★★ |
| ২৯ | **OSI ৭ layer / TCP-IP layer সংখ্যা / কোন layer-এ কোন device** | (১৬) + BB AP'16 + BB AME'13 + BB AME'23 + ২ পরীক্ষার repeat | ★★★★ |
| ৩০ | **Java-তে `new` দিয়ে object; source → bytecode; JVM/JDK/JRE** | **৫ পরীক্ষায় হুবহু** + BB AP'11 ×২ | ★★★★ |
| ৩১ | **Alpha vs Beta vs Regression vs Usability testing** | ৭+ পরীক্ষা (Pubali SQA'23 একাই ৫টা) | ★★★★ |
| ৩২ | **Normalization: 2NF = partial dependency, 3NF = transitive** | (১৬) + BB AP'16; "partial dependency সরাতে কোনটা" ৩ পরীক্ষায় | ★★★★ |
| ৩৩ | **Key: primary candidate key থেকে বাছা হয়; super/candidate/foreign-এর পার্থক্য** | (১১) + BB AP'11 + BPSC'22 ×২ + Combined Bank SO'18 | ★★★★ |
| ৩৪ | **Network device: hub vs switch vs router, collision vs broadcast domain** | (৩৮) + BB AME'23 ×৩ + BB AME'11 + BB AP'11 | ★★★★ |
| ৩৫ | **Port number: HTTP 80, HTTPS 443, FTP 21, SSH 22, Telnet 23, SMTP 25, DNS 53** | ৫টা আলাদা পরীক্ষা | ★★★ |
| ৩৬ | **Flip-flop ১ bit রাখে; latch vs flip-flop; D flip-flop** | BB AME'23 + লিখিত অংশে **BB AME'17** | ★★★ |
| ৩৭ | **MUX-এ select line সংখ্যা (8 input → 3); decoder-এ output সংখ্যা** | BB AME'23 + Combined Bank Officer'24 ×২ | ★★★ |
| ৩৮ | **CIA triad; SQL injection প্রতিরোধ = input validation** | (৫)+(৪); SQLi প্রতিরোধ ২ পরীক্ষায় হুবহু | ★★★ |
| ৩৯ | **কোন শর্তে কোন sort** (১ GB ডেটা ১০০ MB RAM → merge sort) | (২০) + BB AP'23 ×২ + BB AP'16 | ★★★ |
| ৪০ | **Pointer: malloc/calloc-এর header `stdlib.h`; `int (*a)[10]`** | BB AP'11 ×২ + BB AP'23 + BPSC AME'19 | ★★★ |

### DU IIT সিলেবাস-ভিত্তিক অতিরিক্ত Prediction (BSSE 2022–23 থেকে)

*(এগুলো DU IIT-র BSSE সিলেবাসের মূল কোর্স `SE 1206`, `SE 2215`, `SE 3115`, `SE 4117`, `SE 4203`, `SE 4215`, `CSE 1211`, `CSE 2111`, `CSE 3119` থেকে নেওয়া — পরীক্ষক DU IIT হওয়ায় এগুলো থেকে প্রশ্ন আসার সম্ভাবনা বেশি।)*

| # | যা আসতে পারে | DU IIT-র কোন কোর্স / কেন | ★ |
|---|---|---|---|
| ৪১ | **Black-box (Boundary Value Analysis, Equivalence Partitioning) vs White-box (Basis Path, Mutation); V&V** | `SE 3115` (Software Testing & QA) — DU IIT-র মূল ফোকাস; AD'25-এও testing ২ বার এসেছে | ★★★★★ |
| ৪২ | **Design Patterns (Singleton, Factory, Adapter, Decorator, Observer, Strategy — কোনটা Creational/Structural/Behavioral) ও SOLID নীতি** | `SE 2215` (Design Patterns) + `SE 1206` (OOP) — DU IIT-র আলাদা ৩ ক্রেডিট/১.৫ ক্রেডিট কোর্স | ★★★★ |
| ৪৩ | **Java OOP: `Is-a` (Inheritance) vs `Has-a` (Composition), Checked vs Unchecked Exception, Serialization, Thread (`wait`/`notify`/`sleep`)** | `SE 1206` ও `SE 1206L` (Java: Schildt / Bloch) | ★★★★ |
| ৪৪ | **Web & Software Security: XSS, CSRF, SQL Injection, Buffer Overflow; Access Control (DAC vs RBAC); AAA vs CIA** | `SE 4215` (Software Security) + `CSE 3119` (Cryptography & Security) | ★★★★ |
| ৪৫ | **IT Law & Bank InfoSec: ICT Act 2006 / Digital Security Act 2018; ব্যাংকিং ও আর্থিক প্রতিষ্ঠানের তথ্য নিরাপত্তা নীতি** | `SE 4117` (IT Laws & Ethics) — সিলেবাসে সরাসরি ব্যাংক InfoSec নীতি আছে | ★★★ |
| ৪৬ | **Software Project Management: PERT vs CPM, Critical Path, WBS, Gantt chart** | `SE 4203` (Software Project Management) | ★★★ |
| ৪৭ | **Computer Org & I/O: Programmed vs Interrupt vs DMA I/O; Cache mapping (direct/associative); CISC vs RISC** | `CSE 1211` (Computer Organization — Patterson/Stallings) | ★★★★ |
| ৪৮ | **Networking (Kurose & Ross): SDN, OSPF (Link State) vs BGP, TCP Congestion Control** | `CSE 2111` (Computer Networking) | ★★★ |

### গণিত — যে ৫ ধরন AD'25-এ এসেছিল (১৫ নম্বর)

| # | ধরন | AD'25-এর আসল প্রশ্ন | ★ |
|---|---|---|---|
| ১ | শতকরা — বেতনের অংশ বাদ দিয়ে অবশিষ্ট | ৩০%+২০%+১০% খরচের পর বাকি ১২,০০০ → মোট বেতন | ★★★★★ |
| ২ | পাইপ ও ট্যাংক | ৪ ঘণ্টা + ৬ ঘণ্টা একসাথে → ২.৪ ঘণ্টা | ★★★★★ |
| ৩ | বয়স | বাবা ৩৬, ছেলে ১৬ → কত বছর আগে বাবা ৩ গুণ ছিল | ★★★★★ |
| ৪ | দিক নির্ণয় (Pythagoras) | ৫ মি উত্তর + ৩ মি পূর্ব + ২ মি দক্ষিণ → ৪.২৪ মি | ★★★★★ |
| ৫ | ওজন-ধাঁধা | ৮ বলের ১টা ভারী → সর্বনিম্ন ২ বার ওজন | ★★★★★ |
| ৬ | লাভ-ক্ষতি, সুদ, অনুপাত, ধারা, সেট, ঘড়ির কোণ | AD'25-এ আসেনি, কিন্তু ব্যাংক-ম্যাথের প্রমিত অংশ | ★★★★ |

### GK — যে ৫টা AD'25-এ এসেছিল (১০ নম্বর) ও ২০২৬-এর জন্য প্যাটার্ন

| # | প্যাটার্ন | AD'25-এর আসল প্রশ্ন | ★ |
|---|---|---|---|
| ১ | সাম্প্রতিক নোবেল | শান্তিতে নোবেল ২০২৪ → Nihon Hidankyo | ★★★★★ |
| ২ | বাংলাদেশের শ্রেষ্ঠত্ব / ভূগোল | সর্বোচ্চ চূড়া → Saka Haphong | ★★★★★ |
| ৩ | আন্তর্জাতিক শহর/দেশ | Strasbourg → ফ্রান্স | ★★★★★ |
| ৪ | প্রণালী / খাল | সুয়েজ খাল → ভূমধ্যসাগর ও লোহিত সাগর | ★★★★★ |
| ৫ | খেলা — "প্রথম/সর্বোচ্চ" | প্রথম ICC ODI বিশ্বকাপজয়ী অধিনায়ক → Clive Lloyd | ★★★★★ |
| ৬ | ব্যাংকিং টার্ম (NPSB, RTGS, BEFTN, MFS) | AD'25-এর MCQ-তে আসেনি, কিন্তু **BB SO(IT)'24**-এর লিখিত GK-তে NPSB এসেছে | ★★★★ |

---

## যাচাইকরণ নোট

সব স্টার, সংখ্যা আর পরীক্ষার নাম `all-previous-year-question/`-এর ভেতরের আসল exam tag থেকে গোনা — কোনোটাই অনুমান করা নয়। Prediction ৪১–৪৮ DU IIT-র *BSSE Curriculum (2022–2023)* (`1705208336BSSECurriculum2022-2023.pdf`) বিশ্লেষণ করে যোগ করা হয়েছে। Prediction অংশটা ঐতিহাসিক প্যাটার্ন ও সিলেবাস থেকে করা পূর্বাভাস, নিশ্চয়তা নয়।
