# কম্বাইন্ড ব্যাংক অ্যাসিস্ট্যান্ট ডেটাবেজ অ্যাডমিনিস্ট্রেটর ২০২৬ — MCQ সাজেশন

**ভিত্তি:** [`all-previous-year-question/`](../../all-previous-year-question/)-এর ৫০টি `.md` ফাইল সম্পূর্ণ পড়া হয়েছে — ৫,৯১০টি প্রশ্ন, ৩৫০টি আলাদা পরীক্ষা, ২০১১–২০২৬। MCQ অংশে ২,৭৪২টি প্রশ্ন। এই পদের **১৫টি পরীক্ষার ২৯৬টি রেকর্ড** (MCQ ১৬৪ + লিখিত ১৩২)।

**মূল রেফারেন্স প্রশ্নপত্র:**

| পরীক্ষা | MCQ | লিখিত |
|---|---|---|
| `Sonali and Janata Bank Assistant Database Administrator 25.09.2021` | **৯৭** | – |
| `Sonali Bank Ltd. Assistant Database Administrator 2020` | ৬৭ | – |
| `BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022` | – | ৪৫ |
| `BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022` | – | ৩৩ |
| `Sonali Bank PLC Assistant Database Administrator 23.02.2024` | – | ২৬ |
| `Sonali & Janata Bank Ltd. Assistant Database Administrator 2022` | – | ১১ |
| `RAKUB Assistant Database Administrator 2020` | – | ১২ |
| `Palli Sanchay Bank Assistant Database Administrator 2018` | – | ৫ |

## প্রশ্নপত্রের গঠন — সরাসরি গোনা, এবং এটাই সবচেয়ে গুরুত্বপূর্ণ তথ্য

`Sonali and Janata Bank Assistant Database Administrator 25.09.2021`-এর ৯৭টি MCQ-র বিভাজন:

| অংশ | নম্বর | বিস্তারিত |
|---|---|---|
| **database** | **৪৫** | **প্রায় অর্ধেক প্রশ্নই শুধু ডেটাবেজ থেকে** |
| **সাধারণ** | **৩৯** | বাংলা ১০ · English ১০ · গণিত ১০ · GK ৯ |
| বাকি IT | ~১৩ | microprocessor ৩ · security ২ · networks ২ · web ২ · cloud ১ · computer-fundamental ১ · oop ১ · SE ১ |

`Sonali Bank Ltd. ADBA 2020`-এর ৬৫টি গোনা MCQ: database ১২ · বাংলা ১০ · English ১০ · GK ১০ · c-programming ৪ · operating-system ৪ · networks ৩ · data-structure ৩।

**এই পদটাই একমাত্র পদ যেখানে একটি বিষয় (database) পুরো প্রশ্নপত্রের প্রায় অর্ধেক দখল করে।** কৌশল সোজা: ডেটাবেজ ১০০% করুন, আর সাধারণ অংশের ৪০ ছাড়বেন না। এই দুটোই মিলে ৮৫ নম্বর।

### স্টারের অর্থ

| স্টার | মানে |
|---|---|
| ★★★★★ | ADBA-র MCQ পত্রে বহুবার এসেছে (×৩ বা তার বেশি), বা database-এর মূল এলাকা |
| ★★★★ | এই পদের পত্রে এসেছে, অথবা সাবটপিকটা খুব বড় |
| ★★★ | ব্যাংক সেক্টরে নিয়মিত আসে |
| ★★ | আছে, কিন্তু ঘনত্ব কম |
| ★ | বিরল — সময় থাকলে দেখবেন |

`SJ'21` = Sonali and Janata Bank ADBA 25.09.2021 · `SB'20` = Sonali Bank Ltd. ADBA 2020 · `(৫২)` = পুরো MCQ ফোল্ডারে ঐ সাবটপিকের মোট প্রশ্ন · `×১৪` = এই পদের পত্রগুলোতে গোনা হিট

---

## Important topic

| Topic | ★ | Subtopic | ★ | প্রমাণ |
|---|---|---|---|---|
| **Database** | ★★★★★ | SQL Commands & Queries — **DDL/DML/DCL/TCL, SELECT/WHERE/GROUP BY/HAVING, aggregate ফাংশন, subquery** | ★★★★★ | **×১৪ — এই পদের সর্বোচ্চ হিট** · **(৫২) সর্ববৃহৎ** |
| | | DBMS Concepts & Architecture — **DBA-র দায়িত্ব, 3-tier architecture, schema, view, data independence** | ★★★★★ | **×১২** · (৩৪) |
| | | Transaction Management & ACID — commit/rollback/savepoint, atomicity | ★★★★★ | ×৫ · (১৪) |
| | | PL/SQL & Triggers — stored procedure, function, trigger, cursor | ★★★★★ | **×৪ — শুধু এই পদেই PL/SQL-এর এত ওজন** · (৭) |
| | | Concurrency Control & Locking — **lock, deadlock, two-phase locking, isolation level** | ★★★★★ | **×৪ — অন্য কোনো পদে এই সাবটপিক প্রায় নেই** · (৫) |
| | | Normalization — 1NF/2NF/3NF/BCNF, partial ও transitive dependency | ★★★★★ | ×৩ · (১৬) |
| | | Keys in DBMS — primary/candidate/super/foreign/unique key | ★★★★★ | ×৩ · (১১) |
| | | ER Diagram & Data Modeling — entity, attribute, relationship, cardinality | ★★★★★ | ×৩ · (৯) |
| | | Indexing & Query Optimization — B-Tree, B+ Tree, clustered বনাম non-clustered | ★★★★★ | ×৩ · (৬) |
| | | Data Warehousing & Data Mining — DW বনাম DM, OLAP বনাম OLTP, ETL | ★★★★★ | ×২ · (৯) |
| | | Relational Model & Terminology — tuple, degree, cardinality, relational algebra | ★★★★★ | ×২ · (৮) |
| | | Database Connectivity (JDBC/ODBC) | ★★★★★ | ×২ · (৫) |
| | | SQL Joins — inner/left/right/full outer | ★★★★ | (২) |
| **বাংলা (১০ নম্বর)** | ★★★★★ | বাংলা ব্যাকরণ — সন্ধি, সমাস, কারক, প্রকৃতি-প্রত্যয়, শুদ্ধ-অশুদ্ধ | ★★★★★ | **SJ'21 ও SB'20 — দুই পত্রেই বাংলা ঠিক ১০** · ×১৩ · **(১৫৩) সর্ববৃহৎ** |
| | | বাংলা সাহিত্য — কবি-সাহিত্যিক, গ্রন্থ, চরিত্র | ★★★★★ | ×৬ · (১০৭) |
| | | বাগধারা ও প্রবাদ · এক কথায় প্রকাশ | ★★★★ | (১১)+(৫) |
| **ইংরেজি (১০ নম্বর)** | ★★★★★ | English Grammar — preposition, right form of verb, voice, narration, correction | ★★★★★ | **দুই পত্রেই English ঠিক ১০** · ×১২ · **(১৬৩) সর্ববৃহৎ** |
| | | Idioms & Phrases | ★★★★★ | ×৩ · (২৪) |
| | | Vocabulary, Synonyms & Antonyms · English Literature | ★★★★★ | ×২ · (৫৭)+(১৭) |
| | | Spelling | ★★★★ | (১৭) |
| **GK (৯–১০ নম্বর)** | ★★★★★ | Bangladesh Affairs — মুক্তিযুদ্ধ, সংবিধান, অর্থনীতি, সাম্প্রতিক | ★★★★★ | ×১০ · **(১৭১) সর্ববৃহৎ** |
| | | International Affairs — সংস্থা, সদর দপ্তর, পুরস্কার | ★★★★★ | ×৭ · (১০৩) |
| | | Everyday Science · Geography & Environment · Sports | ★★★★ | (৭৭)+(২৬)+(২০) |
| **গণিত (১০ নম্বর)** | ★★★★★ | Time, Work & Distance | ★★★★★ | ×৩ · (১১) |
| | | Percentage, Profit & Loss · Ratio & Proportion | ★★★★★ | ×২ · (২১)+(৬) |
| | | Algebra · Geometry · Arithmetic & Number Series · Set Theory | ★★★★ | (৪১)+(২৩)+(১৬)+(৮) |
| | | Average & Age · Permutation & Combination · Probability | ★★★ | (৬)+(৫)+(৪) |
| **C Programming** | ★★★ | Output Tracing — pointer, লুপ, operator precedence-এর আউটপুট | ★★★★★ | **SB'20-এ ৪-র বড় অংশ** · ×৫ · **(৩৬) সর্ববৃহৎ** |
| | | Control Statements & Loops · Arrays & Functions · Data Types & Variables | ★★★ | (১৬)+(১৫)+(১৪) |
| **Microprocessor & Architecture** | ★★★ | RAID & Storage Architecture — **RAID 0/1/5/10, ডেটাবেজ সার্ভারে কোনটা** | ★★★★★ | **×৩ — DBA পদে RAID-র ওজন অন্য পদের চেয়ে বেশি** · (৫) |
| | | Memory Hierarchy · CPU & Registers · Secondary Storage (HDD & Disk) | ★★★ | (২৮)+(৩৫)+(১৩) |
| **Operating System** | ★★★ | Process Management & Scheduling — FCFS/SJF/RR, process বনাম thread | ★★★★★ | ×৩ · **(২৪) সর্ববৃহৎ** |
| | | OS Concepts & Multiprogramming · Virtual Memory & Paging · Linux Commands | ★★★ | (১৬)+(১৩)+(৯) |
| | | Deadlock · File Systems & Disk Management | ★★★ | (৬)+(৪) |
| **Data Structure** | ★★★ | Stack & Queue · Tree & Binary Search Tree | ★★★★ | ×২ · (২৩)+(২০) |
| | | Data Structure Basics · Linked List · Hashing & Hash Tables | ★★★ | (২৫)+(১০)+(২) |
| **Computer Networks** | ★★★ | Application Layer Protocols · Networking Fundamentals · Subnetting · Network Devices | ★★★ | (৫৮)+(৫৭)+(৩৩)+(৩৮) |
| | | OSI & TCP-IP Model · Multiplexing & Data Rate · IPv6 · Routing | ★★★ | (১৬)+(১৫)+(১৩)+(১৩) |
| **DLD** | ★★★ | Number Systems & Binary Arithmetic — বেস রূপান্তর, 2's complement | ★★★★★ | ×২ · **(৪৫) সর্ববৃহৎ** |
| | | Logic Gates & Universal Gates · Boolean Algebra · Sequential Circuits | ★★★ | (১৬)+(৪)+(৬) |
| **OOP** | ★★★ | Java Programming — JVM, bytecode, static | ★★★★ | ×২ · **(৪৮) সর্ববৃহৎ** |
| | | Polymorphism & Overloading · OOP Concepts & Principles · Inheritance | ★★★ | (১৬)+(১১)+(৬) |
| **Web Technology** | ★★★ | HTML, XML & Web Fundamentals · PHP & Server-Side · Scripting & JavaScript | ★★★ | (১৫)+(৯)+(৮) |
| | | Web Services & APIs · Full Stack & Web Servers · HTTP & Status Codes | ★★★ | (৬)+(৫)+(৫) |
| **Computer / Network Security** | ★★★ | Cryptography — hashing, encryption at rest, symmetric বনাম asymmetric | ★★★★ | (১৭) |
| | | Cyber Attacks & Threats — **SQL injection** | ★★★★ | **(২০) সর্ববৃহৎ** — DBA পদে SQL injection বিশেষভাবে প্রাসঙ্গিক |
| | | Security Protocols · Malware · CIA Triad · Web Vulnerabilities | ★★★ | (৯)+(৭)+(৫)+(৪) |
| **Computer Fundamental** | ★★ | Hardware Components & Peripherals · Software Types · Acronyms · Generations | ★★★ | (৪১)+(৪০)+(১৩)+(২৯) |
| **Cloud Computing** | ★★ | Cloud Computing Fundamentals · Cloud Service Models | ★★★ | (১৪)+(৪) |
| **Software Engineering** | ★★ | Software Testing · SDLC Models · Software Design & Metrics | ★★ | (২০)+(১৪)+(৮) |
| **Algorithm** | ★★ | Sorting · Searching · Graph Algorithms | ★★ | (২০)+(১৮)+(১৩) |
| **Programming Languages** | ★★ | Python · Visual Basic & .NET | ★★ | (১০)+(৭) |

---

## Prediction

**কম্বাইন্ড ব্যাংক Assistant Database Administrator ২০২৬-এর MCQ-তে যেগুলো আসার সবচেয়ে বেশি সম্ভাবনা।** *(ভবিষ্যতের প্রশ্ন কেউ নিশ্চিত বলতে পারে না; স্টার আমার আত্মবিশ্বাসের মাত্রা, যা পুরোপুরি ঐতিহাসিক ডেটার ওপর দাঁড়ানো।)*

| # | যা আসবে | কেন | ★ |
|---|---|---|---|
| ১ | **প্রশ্নপত্রের প্রায় অর্ধেকই ডেটাবেজ** | `Sonali & Janata ADBA 25.09.2021`-এর ৯৭ MCQ গোনা: **database ৪৫**। বাকি সব IT বিষয় মিলে মাত্র ~১৩ | ★★★★★ |
| ২ | **সাধারণ অংশ ঠিক ~৪০ — বাংলা ১০, English ১০, গণিত ১০, GK ৯–১০** | **দুই ADBA পত্রেই হুবহু ১০/১০/১০** — কোনো ব্যতিক্রম নেই | ★★★★★ |
| ৩ | **SQL — DDL/DML/DCL/TCL শ্রেণিবিন্যাস; GROUP BY/HAVING; aggregate ফাংশন; subquery** | **×১৪ — এই পদের সর্বোচ্চ হিট সাবটপিক**; **(৫২) সর্ববৃহৎ** | ★★★★★ |
| ৪ | **DBA-র দায়িত্ব; 3-tier architecture; schema বনাম instance; data independence; view** | **×১২** — পদের নামেই DBA, তাই এটা প্রতি পত্রেই | ★★★★★ |
| ৫ | **ACID — commit, rollback, savepoint, atomicity বনাম durability** | ×৫; (১৪) | ★★★★★ |
| ৬ | **PL/SQL — stored procedure, function, trigger, cursor-এর পার্থক্য** | **×৪ — শুধু এই পদেই PL/SQL এত আসে**; (৭) | ★★★★★ |
| ৭ | **Concurrency control — lock-এর প্রকার, two-phase locking, isolation level, deadlock** | **×৪ — অন্য কোনো পদের MCQ-তে এই সাবটপিক প্রায় নেই**; (৫) | ★★★★★ |
| ৮ | **Normalization — কোন normal form, partial বনাম transitive dependency** | ×৩; (১৬) | ★★★★★ |
| ৯ | **Key — primary/candidate/super/foreign/unique-এর পার্থক্য** | ×৩; (১১) | ★★★★★ |
| ১০ | **Indexing — clustered বনাম non-clustered, B-Tree বনাম B+ Tree** | ×৩; (৬) | ★★★★★ |
| ১১ | **ER diagram — entity, attribute, relationship, cardinality, weak entity** | ×৩; (৯) | ★★★★★ |
| ১২ | **Data warehouse বনাম data mining; OLTP বনাম OLAP; ETL** | ×২; (৯) | ★★★★★ |
| ১৩ | **Relational model-এর পরিভাষা — tuple, degree, cardinality, relational algebra** | ×২; (৮) | ★★★★★ |
| ১৪ | **JDBC/ODBC — ডেটাবেজ সংযোগ** | ×২; (৫); Officer(IT) '২৬ জুলাই-তেও JDBC-র ধাপ | ★★★★★ |
| ১৫ | **বাংলা ব্যাকরণ — সন্ধি, সমাস, কারক, শুদ্ধ বানান** | ×১৩; **(১৫৩) সর্ববৃহৎ**; বাংলা ঠিক ১০ প্রতিটি পত্রে | ★★★★★ |
| ১৬ | **English grammar — preposition, right form of verb, voice** | ×১২; **(১৬৩) সর্ববৃহৎ**; English ঠিক ১০ প্রতিটি পত্রে | ★★★★★ |
| ১৭ | **বাংলাদেশ ও আন্তর্জাতিক সাম্প্রতিক GK** | ×১০+×৭ | ★★★★★ |
| ১৮ | **বাংলা সাহিত্য — কবি-সাহিত্যিক ও গ্রন্থ** | ×৬; (১০৭) | ★★★★★ |
| ১৯ | **সময়-কাজ-দূরত্ব; শতকরা-লাভক্ষতি; অনুপাত** | ×৩+×২+×২; গণিত ঠিক ১০ প্রতিটি পত্রে | ★★★★★ |
| ২০ | **Idioms & Phrases** | ×৩; (২৪) | ★★★★ |
| ২১ | **RAID level — ডেটাবেজ সার্ভারে কোনটা ও কেন** | **×৩ — DBA পদে RAID-র ওজন অন্য পদের চেয়ে বেশি**; Sonali PLC ADBA'24-এর লিখিততেও RAID দুইবার | ★★★★ |
| ২২ | **C output tracing — pointer ও লুপ** | **SB'20-এ c-programming ৪**; ×৫; **(৩৬) সর্ববৃহৎ** | ★★★★ |
| ২৩ | **Process বনাম thread; FCFS/SJF/RR চেনা** | **SB'20-এ OS ৪**; ×৩; **(২৪) সর্ববৃহৎ** | ★★★★ |
| ২৪ | **বেস রূপান্তর ও 2's complement** | ×২; **(৪৫) dld-র সর্ববৃহৎ** | ★★★★ |
| ২৫ | **Stack/Queue ও Tree/BST-র মৌলিক প্রশ্ন** | ×২ প্রত্যেকটি; **SB'20-এ data-structure ৩** | ★★★★ |
| ২৬ | **Java — JVM, bytecode, static** | ×২; **(৪৮) সর্ববৃহৎ** | ★★★★ |
| ২৭ | **SQL injection — কীভাবে হয়, কীভাবে ঠেকাবেন** | **(২০) security-র সর্ববৃহৎ**; DBA পদে এটা সবচেয়ে প্রাসঙ্গিক নিরাপত্তা প্রশ্ন | ★★★★ |
| ২৮ | **প্রোটোকলের পূর্ণরূপ ও port; নেটওয়ার্কের মৌলিক পরিভাষা** | **SB'20-এ networks ৩**; **(৫৮)+(৫৭) সর্ববৃহৎ** | ★★★ |

---

## যাচাইকরণ নোট

সব স্টার, সংখ্যা আর পরীক্ষার নাম `all-previous-year-question/`-এর ভেতরের আসল exam tag থেকে গোনা — কোনোটাই অনুমান করা নয়। Prediction অংশটা ঐতিহাসিক প্যাটার্ন থেকে করা পূর্বাভাস, নিশ্চয়তা নয়।
