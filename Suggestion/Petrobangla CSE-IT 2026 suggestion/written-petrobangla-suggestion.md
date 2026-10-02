# পেট্রোবাংলা CSE/IT ২০২৬ — লিখিত (ডিপার্টমেন্টাল ৪০ নম্বর) সাজেশন

**পরীক্ষার কাঠামো (আপনার দেওয়া তথ্য):** একটাই পরীক্ষা, ২৫টি পদ। মোট ১০০ = **ডিপার্টমেন্টাল লিখিত ৪০** + **নন-ডিপার্টমেন্টাল MCQ ৬০** (বাংলা ১৫ · ইংরেজি ১৫ · গণিত ১৫ · GK ১৫)। প্রশ্নকর্তা **BUET**। MCQ অংশের সাজেশন: [mcq-petrobangla-suggestion.md](mcq-petrobangla-suggestion.md)।

**ভিত্তি:** [`all-previous-year-question/`](../../all-previous-year-question/) ভাণ্ডারে `(ET: BUET)` ট্যাগ করা **৫৬৬টি লিখিত রেকর্ড** (২১টি টপিক ফাইল জুড়ে) এবং পেট্রোবাংলার নিজের **চারটা আগের পরীক্ষা**। BUET-ট্যাগের গণনা স্ক্রিপ্ট দিয়ে করা, আন্দাজে নয়।

> **যা যাচাই করা যায়নি:** আপনার দেওয়া YouTube ভিডিওর (`quJdolwJp30`) transcript আমি পাইনি — পেজ থেকে শুধু শিরোনাম এল (*BUET Pattern CSE/IT Job Exam Preparation | Petrobangla | NESCO | PGCB*)। তাই ভিডিওর কোনো কথা এই শিটে ধরা নেই। ওয়েবে একটা অনলাইন ট্র্যাকার দেখলাম যেটা লিখছে লিখিত ৪০ নম্বর আর MCQ-তে বাংলা/ইংরেজি/গণিত/GK ১০ করে — এটা অফিসিয়াল সার্কুলারের সঙ্গে মেলেনি, আপনার দেওয়া ১৫ করে ভাগটাই ধরেছি। সার্কুলার PDF-এর সিলেবাস অংশ একবার মিলিয়ে নিন।

---

## পেট্রোবাংলার নিজের আগের চারটা পরীক্ষা

| সংক্ষেপ | পরীক্ষা | প্রশ্নকর্তা | ভাণ্ডারে কী আছে |
|---|---|---|---|
| **PB'22** | Petrobangla Assistant Manager (IT) 16.09.2022 | BUET | ৮টি লিখিত প্রশ্ন |
| **PB'24** | Petrobangla Assistant Manager (CSE/IT) 2024 | BUET | ৯টি লিখিত প্রশ্ন |
| **SAE'24** | Petrobangla Sub Assistant Engineer 07.06.2024 | BUET (MCQ ২০ + লিখিত ৪০) | ৮টি প্রশ্ন (ভুল ফাইলে ঢুকে আছে — `mcq/gk.md`, `mcq/math.md`, `mcq/database.md`) |
| **AE'22** | Petrobangla Assistant Engineer 16/12/2022 | ট্যাগে N/A | ১২টি MCQ (বাংলা ৫, ইংরেজি ২, গণিত ৪, GK ১) |

### PB'22 ও PB'24-এ আসলে কী এসেছিল (সবচেয়ে গুরুত্বপূর্ণ ডেটা)

| পরীক্ষা | প্রশ্ন | সাবটপিক |
|---|---|---|
| PB'22 | Negative weight cycle থাকলে single source shortest path কীভাবে বের করবেন? | Algorithm — Graph (Bellman-Ford) |
| PB'22 | Binary search-এর C/C++ প্রোগ্রাম | Algorithm — Searching |
| PB'22 | Binary search-এর recurrence equation লিখে solve করা | Algorithm — Complexity |
| PB'22 | IP 168.20.96.63, mask 255.255.192.0 — network, broadcast, host সংখ্যা | Networks — Subnetting |
| PB'22 | K-map দিয়ে simplify + logic circuit | DLD — K-Map |
| PB'22 | সার্কিট থেকে R ও I বের করা | EEE — Circuit Analysis |
| PB'22 | ADC circuit আঁকা | EEE — ADC/DAC |
| PB'22 | Black-box testing, equivalence class ও boundary value test case (0–5000 sqrt) | SE — Testing |
| PB'24 | First element pivot, array আগে থেকেই sorted হলে quicksort-এর complexity | Algorithm — Sorting |
| PB'24 | Edge server-এর প্রয়োজন কী? | Cloud — Edge/Fog |
| PB'24 | IoT-তে mmWave-এর ব্যবহার কী? | Networks — Wireless/IoT |
| PB'24 | Post-order থেকে binary tree আঁকা + array representation | Data Structure — Tree |
| PB'24 | ট্রাফিক সিগন্যাল FSM (RED ১০০s, YELLOW ৪০s, GREEN ৮০s) | DLD — FSM |
| PB'24 | RAID-এ drive failure কীভাবে সামলায়? | Computer Architecture — RAID |
| PB'24 | Java access specifier (public/private/protected) — Y/N টেবিল | OOP — Encapsulation |
| PB'24 | Shell আর kernel-এর পার্থক্য | OS — Concepts |
| PB'24 | Unit/Regression/Smoke/Integration/Load test — নাম ও functional/non-functional | SE — Testing |

**এখান থেকে তিনটা সিদ্ধান্ত:**

1. **পেট্রোবাংলা BUET প্রতিবার ৮–৯টি আলাদা টপিক থেকে একটা করে প্রশ্ন করেছে।** একই টপিক থেকে দুটি প্রশ্ন প্রায় আসেনি (শুধু PB'22-এর Algorithm থেকে তিনটা)। মানে গভীরে একটা টপিক শেষ করার চেয়ে **২৫–৩০টা সাবটপিকের ভিত্তি ঠিক রাখা** বেশি কাজের।
2. **দুই বছরে একই প্রশ্ন হুবহু আসেনি, কিন্তু একই সাবটপিক ফিরে এসেছে** — Software Testing (দুই বছরেই), Algorithm/Complexity, DLD (K-map → FSM), EEE (শুধু PB'22), Subnetting (শুধু PB'22)। তাই সাবটপিক ধরে পড়ুন, প্রশ্ন মুখস্থ নয়।
3. **PB'24-এ আধুনিক টপিক ঢুকেছে** — edge server, mmWave/IoT, RAID। এগুলো ভাণ্ডারে ছোট সাবটপিক (১–১৫ প্রশ্ন), কিন্তু BUET এখান থেকেই ছোট conceptual প্রশ্ন বানাচ্ছে।

---

## BUET কী ধরনের প্রশ্ন করে (৬৭টি BUET পরীক্ষা ঘেঁটে)

- **"লিখো" ধরনের ছোট কাজ:** Linux command লেখো, SQL query লেখো, C/Java প্রোগ্রাম লেখো — এটাই সবচেয়ে বেশি। Linux command একাই **২৬টি আলাদা BUET পরীক্ষায়** এসেছে।
- **হিসাবের প্রশ্ন, ছোট কিন্তু নির্ভুল হতে হয়:** subnetting (২৩ পরীক্ষা), K-map, base conversion, PCM/SNR, ADC output, Thevenin/Norton।
- **আঁকা:** tree আঁকা (traversal থেকে), FSM state diagram, logic circuit, ADC circuit, 3-way handshake diagram।
- **Scenario-ভিত্তিক:** "এই অবস্থায় কোন algorithm নেবেন, কেন?" (pathfinding robot → Dijkstra), "এই test কোন ধরনের?"
- **এক লাইনের concept:** "shell vs kernel", "edge server কেন", "CLI কী", "HTTP vs HTTPS", "DNS-এর port কত"।
- **২০২৪–২৫-এর BUET প্রবণতা:** web security (XSS, CSRF, SQL injection — আলাদা তিনটা পরীক্ষায়), NGFW vs WAF, CI/CD, MVC, NoSQL/NewSQL, supervised vs unsupervised, ML দিয়ে diabetic prediction ধরনের scenario। অর্থাৎ পুরনো টেক্সটবুক টপিকের সঙ্গে একটু আধুনিক জিনিসও আসে।
- **EEE অংশ BUET-এ গুরুত্বপূর্ণ।** PB'22-তে ২টি, DESCO/WASA-তে নিয়মিত। CSE প্রার্থীদের এখানেই সবচেয়ে বেশি নম্বর হারাতে দেখা যায়, তাই ছোট একটা সময় রাখুন।

---

### স্টারের অর্থ

| স্টার | মানে |
|---|---|
| ★★★★★ | PB'22 বা PB'24-এ এসেছে, **অথবা** ≥ ১০টি আলাদা BUET পরীক্ষায় এসেছে |
| ★★★★ | ৫–৯টি BUET পরীক্ষায় এসেছে, অথবা SAE'24-এ এসেছে, অথবা গ্যাস কোম্পানি গ্রুপের (Titas/BGDCL/SGFL/BAPEX…) BUET পরীক্ষায় একাধিকবার |
| ★★★ | ৩–৪টি BUET পরীক্ষা |
| ★★ | ২টি BUET পরীক্ষা |
| ★ | ১টি BUET পরীক্ষা বা শুধু অন্য প্রশ্নকর্তা |

`PB'22` / `PB'24` / `SAE'24` = ওপরের টেবিলের পেট্রোবাংলা পরীক্ষা · `BUET ২৬প/৩১` = ২৬টি আলাদা BUET পরীক্ষায় ৩১টি প্রশ্ন · `(৪৭)` = ভাণ্ডারে ঐ সাবটপিকে মোট প্রশ্ন

---

## Important topic

| Topic | ★ | Subtopic | Hand-note | ★ | প্রমাণ |
|---|---|---|---|---|---|
| **Operating System & Linux** | ★★★★★ | Linux / Unix Commands — ls/grep/chmod/find/tail/wc/ln/cron/ping, shell script | `hand-note/operating-system.md/Linux/Unix Commands & Shell Administration`<br>`hand-note/operating-system.md/Shell Scripting & Automation` | ★★★★★ | **BUET ২৬প/৩১** (সবচেয়ে বেশি) · (৪৭) · গ্যাস গ্রুপে ৯ |
|  |  | OS Concepts — shell vs kernel, system software | `hand-note/operating-system.md/OS Concepts & System Software` | ★★★★★ | **PB'24** · BUET ৪প/৪ |
|  |  | Deadlock & Resource Allocation | `hand-note/operating-system.md/Deadlock & Resource Allocation` | ★★★★ | BUET ৬প/৬ · ২৪-২৫-এ ৪ |
|  |  | Virtual Memory & Page Replacement (Thrashing) | `hand-note/operating-system.md/Virtual Memory & Page Replacement (Thrashing)` | ★★★★ | BUET ৫প/৫ |
|  |  | Memory Management & Paging | `hand-note/operating-system.md/Memory Management & Paging` | ★★★ | BUET ৩প/৩ |
| **Computer Networks** | ★★★★★ | Subnetting & IP Addressing — network/broadcast/host/usable range, VLSM, CIDR | `hand-note/computer-networks.md/Subnetting, CIDR & VLSM`<br>`hand-note/computer-networks.md/IPv4 Addressing (Classes, Private/Public, Loopback)` | ★★★★★ | **PB'22** · **BUET ২৩প/২৭** · (১২০) ভাণ্ডারের সবচেয়ে বড় |
|  |  | Wireless Networks & IoT — mmWave, 5G, Wi-Fi | `hand-note/computer-networks.md/IoT & mmWave`<br>`hand-note/computer-networks.md/Wi-Fi, Bluetooth & WiMAX`<br>`hand-note/computer-networks.md/Cellular Networks (GSM, GPRS, LTE, 4G, 5G)`<br>`hand-note/computer-networks.md/5G Architecture, Network Slicing & Edge Computing` | ★★★★★ | **PB'24** · BUET ২প |
|  |  | OSI & TCP/IP Reference Model | `hand-note/computer-networks.md/OSI Model`<br>`hand-note/computer-networks.md/TCP/IP Model`<br>`hand-note/computer-networks.md/OSI vs TCP/IP Comparison` | ★★★★ | BUET ৭প/৮ · (৫৭) |
|  |  | Networking Fundamentals & Terminology | `hand-note/computer-networks.md/Networking Basics, Internet & Protocols` | ★★★★ | BUET ৫প |
|  |  | Data Rate & Channel Capacity — Nyquist, Shannon | `hand-note/computer-networks.md/Bandwidth, Data Rate, Delay & Noise (Nyquist, Shannon)` | ★★★★ | BUET ৪প/৫ · গ্যাস গ্রুপে ৩ |
|  |  | Physical Layer & Optical Fiber — attenuation, power budget | `hand-note/computer-networks.md/Optical Fiber Communication`<br>`hand-note/computer-networks.md/Transmission Media & Cabling` | ★★★★ | BUET ৩প/৫ · ২৪-২৫-এ BSCPLC |
|  |  | Application Layer (DNS, DHCP, HTTPS), port number | `hand-note/computer-networks.md/DNS (Domain Name System)`<br>`hand-note/computer-networks.md/DHCP & APIPA`<br>`hand-note/computer-networks.md/Port Numbers & Sockets`<br>`hand-note/computer-networks.md/Web & File Transfer Protocols (HTTP, HTTPS, FTP, Telnet, SSH)` | ★★★ | BUET ৪প |
|  |  | Transport Layer — TCP vs UDP, 3-way handshake | `hand-note/computer-networks.md/TCP & UDP (Transport Layer)` | ★★★ | BUET ৪প |
|  |  | Routing Protocols — static, OSPF, VRRP | `hand-note/computer-networks.md/Routing & Routing Protocols`<br>`hand-note/computer-networks.md/First-Hop Redundancy (VRRP & HSRP)` | ★★★ | BUET ৩প · ২৪-২৫-এ ২ |
|  |  | Error Detection & Data Communication — CRC, throughput, congestion | `hand-note/computer-networks.md/Error Detection (Parity, Checksum, CRC)`<br>`hand-note/computer-networks.md/Data Communication Basics & Transmission Modes`<br>`hand-note/computer-networks.md/Data Link Layer, Flow Control & Congestion Control` | ★★★ | BUET ৩প · ২৪-২৫-এ ৩ |
|  |  | IPv6 · Networking Devices · Switching (circuit vs packet) | `hand-note/computer-networks.md/IPv6 Addressing`<br>`hand-note/computer-networks.md/Networking Devices (Hub, Switch, Router, Bridge, Gateway, Modem)`<br>`hand-note/computer-networks.md/Switching (Circuit vs Packet)` | ★★★ | প্রত্যেকটি BUET ৩প বা ২প |
|  |  | PCM & Digital Modulation — SNR, BPSK/QPSK | `hand-note/computer-networks.md/PCM & Sampling`<br>`hand-note/computer-networks.md/Signals & Modulation (AM, FM, ASK, FSK, PSK, QAM)` | ★★ | BUET ২প |
| **Database** | ★★★★★ | SQL Queries — join, group by, subquery, duplicate খোঁজা, LIKE | `hand-note/database.md/SQL SELECT Queries (Aggregate Functions, Subqueries, GROUP BY/HAVING, LIKE)`<br>`hand-note/database.md/SQL Joins (Inner, Outer, Self, Natural)`<br>`hand-note/database.md/SQL Query Output Tracing & Analysis` | ★★★★★ | **SAE'24** (LIKE 'A%y') · **BUET ২৪প/২৪** · (৯৬) |
|  |  | ER Diagram & Database Design | `hand-note/database.md/ER Diagram & Database Design (Entities, Attributes, Relationships, Weak Entity)` | ★★★★ | BUET ৪প · গ্যাস গ্রুপে ৩ |
|  |  | Relational Keys — candidate/super key গণনা | `hand-note/database.md/Keys in DBMS (Candidate, Super, Primary, Foreign, Composite, Unique)` | ★★★ | BUET ১প (Employee টেবিলে super key/candidate key কয়টা) |
|  |  | Indexing & Query Optimization · SQL Commands (DDL/DML/DCL) | `hand-note/database.md/Indexing & Query Optimization (B-Tree, B+ Tree)`<br>`hand-note/database.md/SQL Commands: DDL, DML, DCL, TCL, Views & Data Types` | ★★★ | BUET ১–২প · ২৪-২৫-এ Satcom |
|  |  | NoSQL/NewSQL · Backup & Restore | `hand-note/database.md/NoSQL, NewSQL & Modern Databases`<br>`hand-note/database.md/Database Backup Types & Disaster Recovery` | ★★ | BUET ১প করে · ২৪-২৫ |
| **Algorithm** | ★★★★★ | Sorting & Complexity — best/worst/avg, quicksort | `hand-note/algorithm.md/Quick Sort`<br>`hand-note/algorithm.md/Sorting Algorithms Overview (Complexity, Stability, In-place, Choosing)`<br>`hand-note/algorithm.md/Bubble, Selection & Insertion Sort`<br>`hand-note/algorithm.md/Merge Sort` | ★★★★★ | **PB'24** · BUET ৭প/৭ · (৪০) |
|  |  | Graph — Shortest Path (Dijkstra, Bellman-Ford) ও MST | `hand-note/algorithm.md/Shortest Path (Dijkstra, Bellman-Ford, Floyd-Warshall)`<br>`hand-note/algorithm.md/Minimum Spanning Tree (Kruskal & Prim)` | ★★★★★ | **PB'22** · BUET ৭প/৭ · (১৫) ছোট কিন্তু ঘন |
|  |  | Searching — binary search code | `hand-note/algorithm.md/Binary Search` | ★★★★★ | **PB'22** · BUET ২প |
|  |  | Algorithm Analysis — recurrence, asymptotic notation | `hand-note/algorithm.md/Algorithm Complexity & Asymptotic Notation (Time, Space, Big-O)`<br>`hand-note/algorithm.md/Recurrence Relations (Substitution & Recursion Tree)`<br>`hand-note/algorithm.md/Master Theorem (Solving Divide & Conquer Recurrences)` | ★★★★★ | **PB'22** · BUET ৩প |
|  |  | BFS & DFS | `hand-note/algorithm.md/BFS & DFS (Graph Traversal)` | ★★★★ | BUET ৫প · গ্যাস গ্রুপে ৩ |
|  |  | Divide & Conquer · DP & Greedy · NP-Completeness | `hand-note/algorithm.md/Divide & Conquer (incl. Matrix Multiplication, Strassen)`<br>`hand-note/algorithm.md/Dynamic Programming (Memoization, Tabulation, Fibonacci, Kadane)`<br>`hand-note/algorithm.md/Greedy Algorithms (Activity Selection, Fractional Knapsack)`<br>`hand-note/algorithm.md/NP-Hard, NP-Complete & Reduction` | ★★ | BUET ২প করে |
| **Data Structure** | ★★★★★ | Tree — traversal থেকে আঁকা, array representation, প্রমাণ | `hand-note/data-structure.md/Tree Data Structures (General Tree, Binary Tree)` | ★★★★★ | **PB'24** · **BUET ১০প/১০** · ২৪-২৫-এ ৬ |
|  |  | Stack — balanced parentheses, queue দিয়ে stack | `hand-note/data-structure.md/Stack (LIFO, Expression Conversion, Stack vs Queue)`<br>`hand-note/data-structure.md/Queue (FIFO, Circular Queue, Deque, Priority Queue)` | ★★★★ | BUET ৪প |
|  |  | BST — insert/delete/traversal | `hand-note/data-structure.md/Binary Search Tree (BST)` | ★★★ | BUET ৩প · গ্যাস গ্রুপে ২ |
|  |  | Linked List · Heap/Priority Queue | `hand-note/data-structure.md/Linked List (Singly, Doubly, Circular, vs Array)`<br>`hand-note/data-structure.md/Priority Queue & Heap (Min-Heap, Max-Heap)` | ★★★ | BUET ৩প করে |
| **Software Engineering** | ★★★★★ | Software Testing — black-box (equivalence/BVA), test type | `hand-note/software-engineering.md/Software Testing & Evaluation`<br>`hand-note/software-engineering.md/Test-Driven Development (TDD) & BDD` | ★★★★★ | **PB'22 + PB'24 দুইবারই** · BUET ৮প/৮ |
|  |  | SDLC Phases & Models | `hand-note/software-engineering.md/SDLC Phases & Models` | ★★★★ | BUET ৪প · (৪৮) |
|  |  | MVC / Design Patterns · Coupling & Cohesion | `hand-note/software-engineering.md/Software Architecture & Design Patterns (MVC)`<br>`hand-note/software-engineering.md/Software Design Principles (Coupling & Cohesion)` | ★★★ | BUET ৩প করে · ২৪-২৫-এ Satcom, IBBL |
|  |  | CI/CD & DevOps | `hand-note/software-engineering.md/CI/CD & DevOps Methodologies` | ★★ | ২৪-২৫-এ IBBL |
| **DLD** | ★★★★★ | Karnaugh Map | `hand-note/dld.md/Karnaugh Map (K-Map) Simplification` | ★★★★★ | **PB'22** · BUET ৪প |
|  |  | FSM (traffic signal ধরনের) | `hand-note/dld.md/Sequential Circuits (Latches, Flip-Flops, Counters)` | ★★★★★ | **PB'24** |
|  |  | Logic Gates — NAND/NOR দিয়ে AND/OR | `hand-note/dld.md/Logic Gates (AND, OR, NOT, NAND, NOR, XOR, XNOR) & Universal Gates` | ★★★★ | BUET ৭প/৭ |
|  |  | Combinational Circuits — adder, encoder, MUX | `hand-note/dld.md/Combinational Circuits (Half/Full Adder, Multiplexer, Decoder, Encoder)`<br>`hand-note/dld.md/Encoders & Priority Encoders` | ★★★★ | BUET ৬প/৭ · WASA'25 (NAND দিয়ে full adder) |
|  |  | Number Systems & Base Conversion | `hand-note/dld.md/Number Systems, Base Conversions, 2's Complement & Codes` | ★★★★ | BUET ৫প/৬ |
|  |  | Boolean Algebra & De Morgan | `hand-note/dld.md/Boolean Algebra, Laws & De Morgan's Theorem` | ★★★★ | BUET ৬প |
|  |  | Sequential Circuits — latch vs flip-flop | `hand-note/dld.md/Sequential Circuits (Latches, Flip-Flops, Counters)` | ★★★ | BUET ৩প |
| **EEE** | ★★★★★ | Circuit Analysis — R ও I বের করা | `hand-note/electrical-and-electronics.md/Circuit Analysis & Network Theorems (Thevenin, Norton, Superposition)` | ★★★★★ | **PB'22** · BUET ৩প (Thevenin/Norton) |
|  |  | ADC / DAC — circuit আঁকা, output code | `hand-note/electrical-and-electronics.md/DAC & ADC (Digital-Analog Conversion)` | ★★★★★ | **PB'22** · BUET ১–২প |
|  |  | AC Power · Diode · BJT/MOSFET | `hand-note/electrical-and-electronics.md/AC Circuits & Power Analysis (RLC, Power Factor)`<br>`hand-note/electrical-and-electronics.md/Diodes & Rectifiers (PN Junction, Zener, LED)`<br>`hand-note/electrical-and-electronics.md/Transistors (BJT & FET)` | ★★ | WASA'25 · শুধু ২৪-২৫-এ |
| **Programming (C/Java)** | ★★★★★ | C — Output Tracing & Control Flow | `hand-note/c-programming.md/Output Tracing & Control Flow` | ★★★★★ | **BUET ১৮প/২১** · (৫৭) |
|  |  | C — Basic Programs (max in array, leap year, series sum, quadratic) | `hand-note/c-programming.md/Loops & Control Statements (for, while, do-while, if-else, switch, break/continue)`<br>`hand-note/c-programming.md/Arrays & Multidimensional Arrays (1D, 2D matrices)`<br>`hand-note/c-programming.md/Algorithms, Flowcharts & Pseudocode` | ★★★★★ | **BUET ১৬প/১৭** · (১৩৪) |
|  |  | Recursion & Functions · String (palindrome, str→int) | `hand-note/c-programming.md/Recursion (Base Case, Recursive Case, Tower of Hanoi)`<br>`hand-note/c-programming.md/Functions, Parameters & Call by Value/Reference`<br>`hand-note/c-programming.md/Strings & String Library Functions` | ★★★★ | BUET ৬প/৬, ৩প/৪ |
|  |  | OOP — Encapsulation & Access Modifier | `hand-note/oop.md/Encapsulation & Access Modifiers` | ★★★★★ | **PB'24** |
|  |  | OOP — Inheritance & Polymorphism · Java Methods | `hand-note/oop.md/Inheritance (Types & Diamond Problem)`<br>`hand-note/oop.md/Polymorphism (Method Overloading & Overriding)`<br>`hand-note/oop.md/Java Programming Language (Syntax, Platform & Output Tracing)` | ★★★★ | BUET ৩প, ৩প |
| **Security** | ★★★★ | Web Security — XSS, CSRF, SQL injection ও প্রতিরোধ | `hand-note/computer-network-security.md/Web Vulnerabilities (SQL Injection, XSS, CSRF, Web Server Security)` | ★★★★★ | **SAE'24** (SQL injection) · BUET ৬প/৭ · ২৪-২৫-এ ৪ |
|  |  | Firewalls & Network Defense — NGFW vs WAF, DMZ | `hand-note/computer-network-security.md/Firewall, DMZ, Proxy, Blacklist/Whitelist, ACL` | ★★★★ | BUET ৫প |
|  |  | Social Engineering & Attacks · Malware · Cryptography | `hand-note/computer-network-security.md/Phishing, Cyber Attack Types & Hackers`<br>`hand-note/computer-network-security.md/Network Attacks (MITM, Spoofing, DoS/DDoS, ARP/DHCP/MAC/DNS, Sniffing, Session Hijacking)`<br>`hand-note/computer-network-security.md/Malware, Virus, Worm, Trojan, Rootkit, Ransomware & Antivirus`<br>`hand-note/computer-network-security.md/Cryptography Basics (Encryption, Symmetric/Asymmetric, Ciphers, DES/AES)` | ★★★ | BUET ৫প, ৩প, ৪প |
|  |  | SSL/TLS & HTTPS | `hand-note/computer-network-security.md/SSL/TLS, HTTPS, Secure Protocols (SSH, SFTP, SCP, 802.1x)` | ★★★ | BUET ৩প |
| **Computer Architecture** | ★★★★★ | RAID — level ও drive failure | `hand-note/microprocessor-and-computer-architecture.md/RAID Architecture & Storage` | ★★★★★ | **PB'24** · BUET ৪প |
|  |  | Microprocessor Architecture · Memory Hierarchy | `hand-note/microprocessor-and-computer-architecture.md/CPU Architecture, ALU, Control Unit & Registers`<br>`hand-note/microprocessor-and-computer-architecture.md/Microprocessor Fundamentals & Microcontroller`<br>`hand-note/microprocessor-and-computer-architecture.md/Memory Hierarchy (RAM, ROM & Virtual Memory)` | ★★★★ | BUET ৫প করে |
| **Cloud & Modern** | ★★★★ | Edge Computing & Fog | `hand-note/cloud-computing.md/Edge Computing & Fog Computing` | ★★★★★ | **PB'24** |
|  |  | Cloud Security · Machine Learning (supervised/unsupervised, overfitting) | `hand-note/cloud-computing.md/Cloud Security, Audits & Compliance`<br>`hand-note/ai-and-ml.md/Supervised, Unsupervised & Reinforcement Learning`<br>`hand-note/ai-and-ml.md/Overfitting & Underfitting` | ★★★ | BUET ২প, ১১ রেকর্ড |
| **Computer Fundamental** | ★★★★ | Computer Fundamentals & Acronyms (HTTP, SMTP, ASCII, DHCP, ICMP) | `hand-note/computer-fundamental.md/Computer Acronyms & Full Forms`<br>`hand-note/computer-fundamental.md/Keyboard Shortcuts, Function Keys & User Interfaces (CLI vs GUI)` | ★★★★ | BUET ৯প/১১ |
| **Web Technology** | ★★★ | JavaScript & jQuery (DOM, validation) | `hand-note/web-technology.md/JavaScript & jQuery (DOM, AJAX, Validation)` | ★★★ | BUET ৪প |
| **Compiler/TOC** | ★★★ | Regular Expression & Finite Automata | `hand-note/compiler-and-toc.md/Regular Expressions & Regular Languages`<br>`hand-note/compiler-and-toc.md/Finite Automata: DFA, NFA & Design Problems` | ★★★ | BUET ৩প |

---

## Prediction

### ক. প্রায় নিশ্চিত — পেট্রোবাংলায় এসেছে বা BUET ১০+ পরীক্ষায় এসেছে

1. **Subnetting** — একটা IP + mask দিয়ে network address, broadcast address, host সংখ্যা, usable range। এছাড়া "১০.১০.০.০/১৬ কে ৮টি সমান subnet-এ ভাগ করো", "১০.১২.২.০ থেকে ১০.১২.৩.২৫৫ কোন CIDR prefix?"। (PB'22 · ২৩টি BUET পরীক্ষা)
2. **Linux command** — `ls -la`, hidden file, `grep`, `chmod` (read/write/execute), `tail -f` (চলমান log), `wc` (প্রথম ১০ লাইনের word/char), `ln -s`, `find`, `cron`, `ping`/`ip addr`/`traceroute`, user তৈরি, `.txt ফাইলের শুরুতে লাইন` (shell script), `cd`-এর তিন ধরন (relative vs absolute)। (২৬টি BUET পরীক্ষা)
3. **SQL query** — ২ টেবিলের join + `GROUP BY`/`AVG`, duplicate name (`HAVING COUNT(*) > 1`), `LIKE 'A%y'` (SAE'24), minimum price subquery, Inner/Left/Right/Full join-এ কয় row। (২৪টি BUET পরীক্ষা)
4. **Tree** — Preorder+Postorder বা Inorder+Postorder দিয়ে tree আঁকা, array representation (PB'24), BST-তে insert → postorder → delete → আবার আঁকা, "proper binary tree-তে internal node এক বেশি" প্রমাণ।
5. **Software Testing** — scenario দিয়ে test type চেনা (unit/regression/smoke/integration/load) + functional কি non-functional (PB'24); black-box equivalence class ও boundary value (PB'22)। দুই বছরেই এসেছে — এটা ছাড়া যাবে না।
6. **Algorithm** — quicksort worst case O(n²) কেন (PB'24); best/worst/avg table (merge, quick, heap, bubble); binary search code + recurrence `T(n)=T(n/2)+1`; negative cycle হলে কেন Dijkstra চলে না, Bellman-Ford (PB'22)।
7. **C output tracing ও ছোট প্রোগ্রাম** — digit reverse/palindrome (১২২১, ৩৪৫৬ ধরনের), array-র max, leap year, string palindrome, `sin x` series sum।
8. **DLD** — K-map (SOP ৪ চলকে), FSM (traffic signal ধরনের — state table + diagram), NAND/NOR দিয়ে gate বানানো, full adder।
9. **EEE** — Thevenin/Norton, R ও I বের করা, ADC output code (8-bit, 2.56V), ADC circuit আঁকা।

### খ. খুব বেশি সম্ভাবনা — BUET বারবার করে, সাবটপিক বড় বা ঘন

- **OS:** shell vs kernel (PB'24), deadlock-এর ৪ শর্ত ও prevention, page replacement (FIFO/LRU hit-miss), thrashing, paging।
- **Networks:** OSI vs TCP/IP layer-wise, TCP 3-way handshake (diagram), UDP কখন, circuit vs packet switching, DNS port ৫৩, DHCP কাজ, OSPF, IPv4 vs IPv6 ও NAT, Nyquist/Shannon হিসাব, optical fiber power budget, mmWave ও 5G-র ব্যবহার (PB'24)।
- **Security:** XSS, CSRF, SQL injection + প্রতিরোধ (SAE'24), NGFW vs WAF, DMZ ও sandbox, HTTP vs HTTPS, MITM।
- **Data Structure:** stack দিয়ে balanced parenthesis, দুই queue দিয়ে stack, singly linked list, heap।
- **Algorithm:** BFS/DFS, Dijkstra (pathfinding robot ধরনের scenario), MST (Kruskal/Prim)।
- **Programming:** recursion (factorial, fibonacci), string→int বিল্ট-ইন ছাড়া, Java/C++ access specifier টেবিল (PB'24), inheritance/polymorphism।
- **DLD:** base conversion (CDAB₁₆ → octal, 423₁₀ → octal/hex), De Morgan, MUX/decoder দিয়ে adder।

### গ. আধুনিক ও ছোট সাবটপিক — PB'24-এর ধাঁচ, এক লাইনে লিখে ফেলা যায়

- **Edge/Fog:** edge server কেন, cloud-এর সঙ্গে পার্থক্য।
- **RAID:** RAID 0/1/5/6/10, drive failure হলে কী হয়, parity।
- **mmWave / IoT / 5G:** ব্যবহার, সুবিধা-অসুবিধা, কেন কম range।
- **Machine Learning:** supervised vs unsupervised, overfitting/underfitting, market-basket (association rule)।
- **Software:** MVC কেন দরকার, coupling vs cohesion, CI/CD, SDLC (waterfall বনাম agile)।
- **Database:** indexing কীভাবে query দ্রুত করে, NoSQL vs NewSQL, ER diagram, super key গণনা।
- **Computer Fundamental:** HTTP, SMTP, ASCII, DHCP, ICMP-র full form, CLI কী।

### ঘ. গ্যাস কোম্পানি গ্রুপের BUET পরীক্ষা — অতিরিক্ত ইঙ্গিত

Titas AE (২০২১, ২০২৪), BGDCL (২০২১, ২০২৪), SGFL (২০২১, ২০২৩), BAPEX (২০২৩), GTCL (২০২২), RPGCL (২০২২), MGMCL (২০২২), PGCL (২০২১) — সবগুলোই BUET-এর, এবং এদের প্রশ্ন এই শিটের টপিকের মধ্যেই পড়ে। উল্লেখযোগ্য: Titas'24-এ **`tail`-এ চলমান log দেখা**, BGDCL'21-এ **`bash` কী** + home directory-র ফাইল ১০–১৫ নম্বর পর্যন্ত দেখা, SGFL'21-এ **symbolic link তৈরি**। অর্থাৎ গ্যাস গ্রুপে Linux অংশটা সবসময় আছে।

---

## দ্রুত প্রস্তুতির ক্রম (১০ দিন)

BUET ৪০ নম্বরে একই প্রশ্ন আসে ছোট আকারে, তাই **আগে "লিখে অভ্যাস করা" টপিক**, শেষে concept।

| দিন | কী পড়বেন | কেন |
|---|---|---|
| ১ | Subnetting (১০টি অঙ্ক নিজে কষুন) | PB'22 + ২৩টি পরীক্ষা, ভুল হলে পুরো নম্বর যায় |
| ২ | Linux command (২০টি command হাতে লিখুন) | ২৬টি পরীক্ষা |
| ৩ | SQL (join/group by/subquery) + ER | ২৪টি পরীক্ষা |
| ৪ | Tree + BST + Stack | PB'24 + ১০টি পরীক্ষা |
| ৫ | Algorithm: sorting complexity, binary search + recurrence, Dijkstra/Bellman-Ford | PB'22 + PB'24 |
| ৬ | C output tracing + ১০টা ছোট প্রোগ্রাম, OOP access modifier | ২১ + ১৭ প্রশ্ন |
| ৭ | DLD: K-map, FSM, gate/adder, base conversion | PB'22 + PB'24 |
| ৮ | EEE: Thevenin/Norton, ADC, diode; RAID, memory hierarchy | PB'22 (EEE ২টি) + PB'24 (RAID) |
| ৯ | Software Testing, SDLC, OS (deadlock/paging/shell-kernel), Security (XSS/CSRF/SQLi/firewall) | PB'22 + PB'24 + SAE'24 |
| ১০ | Networks concept (OSI, TCP, mmWave, IPv6), Edge/Cloud/ML এক লাইনের উত্তর, শেষে নিজের পুরনো ভুলগুলো | বাকি ★★★ টপিক |

**সময় কম থাকলে:** ★★★★★ শুধু — ক-তালিকার ৯টি আইটেম + DLD FSM/K-map + RAID/edge/mmWave এক লাইন। এটুকু হলেই ৪০-এর ২৫–৩০ নম্বরের জায়গা কভার হওয়ার কথা।

**হাতের নোট:** [hand-note/](../../hand-note/) এবং [hand-note/short-suggestion-bb-ad-ict/](../../hand-note/short-suggestion-bb-ad-ict/) (algorithm, c-programming, computer-networks, data-structure, database, dld, oop, operating-system, software-engineering, computer-network-security, cloud-computing, ai-and-ml) — এই টপিকগুলোর সংক্ষিপ্ত নোট আগে থেকেই আছে।

### উত্তর লেখার অভ্যাস

- **Subnetting/K-map/ADC-তে ধাপ দেখান।** শুধু উত্তর লিখলে BUET-এ আংশিক নম্বরও কম পাওয়া যায়।
- **Linux command-এ flag-সহ লিখুন** (`ls -la`, `tail -f`)। শুধু `ls` লিখলে অসম্পূর্ণ।
- **Tree/FSM/circuit আঁকুন, তারপর বর্ণনা।** ছবি ছাড়া এই প্রশ্নের নম্বর কমে।
- **Concept প্রশ্নে ২–৩ লাইন + একটা উদাহরণ** (shell vs kernel, edge server)।
- ৪০ নম্বরে প্রায় ৮–৯টা প্রশ্ন ধরলে প্রতিটায় গড়ে **৪–৫ নম্বর, ৫–৭ মিনিট** — একটা প্রশ্নে আটকে থাকবেন না।

---

## যাচাইকরণ নোট

- BUET-ট্যাগ গণনা: `(ET: BUET)` চিহ্নিত লাইন, `all-previous-year-question/written/*.md` থেকে। একই প্রশ্ন একাধিক পরীক্ষায় থাকলে প্রতিটা আলাদা রেকর্ড।
- PB'22/PB'24-এর প্রশ্নগুলো ভাণ্ডারের লেখা হুবহু। PB'24-এর ইংরেজি তারিখ ভাণ্ডারে "31.06.2024" লেখা — জুন ৩০ দিনের, তাই তারিখটা ভুল হতে পারে, পরীক্ষার নাম ঠিক আছে।
- SAE'24-এর প্রশ্নগুলো ভাণ্ডারে ভুল ফাইলে (GK/Math ফাইলে) ঢুকে আছে বলে ঐ টপিকের মোট প্রশ্নসংখ্যায় ধরা পড়ে না।
- ★ রেটিং ভাণ্ডারের পরিসংখ্যান থেকে; ২০২৬-এর প্রশ্নপত্র কেমন হবে তার নিশ্চয়তা কেউ দিতে পারে না, এটা সম্ভাবনার তালিকা।
- আপনার দেওয়া সার্কুলারের সিলেবাস/বিজ্ঞপ্তি আমি দেখিনি; কোনো টপিক সিলেবাসের বাইরে থাকলে সেটা বাদ দিন।
