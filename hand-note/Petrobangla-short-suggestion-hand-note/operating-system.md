# Operating Systems (OS) — Short Suggestion Hand-Note

> **Petrobangla Short Suggestion & AD (ICT) Course Fast Revision Note**

### Course Outline Coverage:
- **Lec-01:** CPU Scheduling, HDD Math
- **Lec-02:** Deadlock, RAG, Bankers Algorithm
- **Lec-03:** Virtual Memory, Page Replacement Algorithm
- **Lec-04:** Paging Math, Linux Command

---

## Table of Contents

- [CPU Scheduling Algorithms (Source: `operating-system.md`)](#cpu-scheduling-algorithms)
- [Deadlock & Resource Allocation (RAG & Banker's Algorithm) (Source: `operating-system.md`)](#deadlock-resource-allocation-rag-bankers-algorithm)
- [Virtual Memory & Page Replacement (Source: `operating-system.md`)](#virtual-memory-page-replacement)
- [Memory Management & Paging (Paging Math) (Source: `operating-system.md`)](#memory-management-paging-paging-math)
- [Linux/Unix Commands & Shell Administration (Source: `operating-system.md`)](#linuxunix-commands-shell-administration)
- [Disk Scheduling Algorithms (Source: `operating-system.md`)](#disk-scheduling-algorithms)
- [Secondary Storage (HDD, SSD & Optical Media) — HDD Math & Timing (Source: `microprocessor-and-computer-architecture.md`)](#secondary-storage-hdd-ssd-optical-media-hdd-math-timing)

---

## CPU Scheduling Algorithms

**CPU scheduling** is how the OS decides which process in the **ready queue** gets the CPU next. The goal is to keep the CPU as busy as possible while being fair and responsive.

### Why CPU scheduling is needed
- A CPU core can run **only one process at a time**, but many processes are ready (GfG).
- In **multiprogramming**, when a running process waits for I/O, the CPU would sit idle — the scheduler gives the CPU to another ready process instead.
- **Analogy:** one doctor, many patients in the waiting room. The receptionist (scheduler) decides who goes in next — first come, shortest check-up first, emergency first, or 10 minutes each in turn.
- Reasons / advantages (NTRCA, BARI questions): high **CPU utilization**, more **throughput**, shorter **waiting/response time**, **fairness** among users, support for **multitasking/time-sharing**, priority to urgent work.

### Key timing terms

```
Arrival time (AT)     : when the process enters the ready queue
Burst time (BT)        : how long the process actually needs the CPU
Completion time (CT)    : when the process finishes
Turnaround time (TAT)   = Completion time - Arrival time
Waiting time (WT)        = Turnaround time - Burst time
Response time            = time of FIRST response - Arrival time
```
- **Turnaround time** = interval from **submission/arrival to completion** (MCQ favourite).
- **Burst time** = time during which a job is actually **processed by the CPU** (also called execution/service time).
- If a process does I/O too: WT = TAT − BT − I/O time.

### Scheduling criteria (GfG)
| Criterion | Meaning | Want it |
|---|---|---|
| **CPU utilization** | % of time CPU is busy (real systems 40-90%) | Maximum |
| **Throughput** | Processes finished per unit time | Maximum |
| **Turnaround time** | Arrival → completion | Minimum |
| **Waiting time** | Time spent in the ready queue | Minimum |
| **Response time** | Arrival → first response (key for interactive systems) | Minimum |

### Types of OS schedulers (Sonali & Janata / Bangladesh Bank question)
| Scheduler | Other name | Job | Speed | Effect on multiprogramming |
|---|---|---|---|---|
| **Long-term** | Job scheduler | Moves jobs from the **job queue (disk) to the ready queue (memory)**; chooses a good mix of I/O-bound and CPU-bound jobs | Slowest | **Controls** the degree |
| **Short-term** | CPU scheduler | Picks the next process from the **ready queue** for the CPU, very often (milliseconds) | Fastest | Little control |
| **Medium-term** | Swapper | **Swaps** processes out to disk and back in to free memory | Medium | **Reduces** the degree |
- **Dispatcher** — gives the CPU to the process chosen by the short-term scheduler: does the **context switch**, switches to user mode, jumps to the right instruction. Time taken = **dispatch latency** (GfG).
- Long-term scheduler is almost absent in time-sharing systems like Windows/Unix (GfG).
- The ready queue is usually stored as a **linked list** of PCBs (header points to first and last PCB) (not from GfG).

![Process scheduling queues diagram: new processes enter the job queue, the long-term scheduler admits them to the ready queue, the short-term scheduler dispatches from the ready queue to the CPU, and processes that request I/O move to device queues before returning to the ready queue](../images/scheduling-queues.webp)

*Three schedulers, each at a different point and running at a different speed. The **long-term (job) scheduler** decides **which jobs enter the system at all**, so it controls the **degree of multiprogramming**; it runs rarely (seconds or minutes) and many modern time-sharing systems do not have one. The **short-term (CPU) scheduler** picks which ready process gets the CPU next; it runs **every few milliseconds**, so it must be fast. The **medium-term scheduler** does **swapping** — it removes a blocked or low-priority process from memory to disk and brings it back later, reducing the degree of multiprogramming temporarily. One distinction that gets asked: **the scheduler decides *who* runs next, the dispatcher is what actually hands over the CPU** (context switch, switch to user mode, jump to the right instruction), and the time that handover takes is the **dispatch latency**. (Diagram: GeeksforGeeks, "Process Schedulers in Operating System".)*

### Preemptive vs non-preemptive (GfG)
| Aspect | Preemptive | Non-preemptive |
|---|---|---|
| CPU held | For a limited time; can be taken away | Until the process **finishes or blocks** for I/O |
| Interruption | Yes | No |
| Context-switch overhead | Higher | Lower |
| Average response time | Lower (better) | Higher |
| Implementation | More complex | Easy |
| Examples | **Round Robin, SRTF, preemptive Priority** | **FCFS, SJF, non-preemptive Priority** |
- **SJF is a non-preemptive** algorithm (its preemptive form is SRTF); **Round Robin is preemptive** (BARI questions).

### The main algorithms

```
FCFS (First Come First Served)
    Non-preemptive. Runs processes strictly in arrival order.
    Simple, but a long process at the front makes everyone else wait
    (the "convoy effect").

SJF (Shortest Job First)
    Runs the SHORTEST burst-time process next. Gives the lowest possible
    average waiting time -- but needs to know burst times in ADVANCE,
    which is rarely possible in practice, and can STARVE long processes.
    Preemptive version = Shortest Remaining Time First (SRTF).

Priority Scheduling
    Runs the HIGHEST-priority process next. Can be preemptive or
    non-preemptive. Risk: STARVATION of low-priority processes -- fixed
    by AGING (slowly raising a waiting process's priority over time).

Round Robin (RR)
    Each process gets a fixed TIME QUANTUM, then is moved to the back of
    the queue if not finished. Always preemptive. Fair, and gives good
    RESPONSE TIME for interactive/multi-user systems, but a very small
    quantum wastes time on context switching, and a very large quantum
    behaves just like FCFS.
```
More algorithms (GfG list):
- **SRTF** — preemptive SJF: whenever a new process arrives, run whichever has the **shortest remaining** time.
- **HRRN (Highest Response Ratio Next)** — non-preemptive; pick max **Response Ratio = (W + S) / S** (W = waiting time so far, S = service/burst time). Favours short jobs but also ages long ones → **no starvation** (formula not from GfG).
- **Multilevel Queue (MLQ)** — separate queues (system, interactive, batch), each with its own algorithm; processes never move between queues.
- **Multilevel Feedback Queue (MLFQ)** — processes **move between** queues based on behaviour (CPU-hungry ones go down, waiting ones go up) — the most flexible and complex.

### Algorithm comparison (GfG matrix, simplified)
| Algorithm | Preemptive? | Avg waiting time | Starvation? | Best for / weakness |
|---|---|---|---|---|
| FCFS | No | Large | No | Simple; **convoy effect** |
| SJF | No | **Minimum** (optimal) | Yes | Needs future burst time — practically **impossible to implement exactly** |
| SRTF | Yes | Very small | Yes | Favours short jobs |
| Priority | Either | Small | Yes | Urgent tasks first; fix with **aging** |
| Round Robin | Yes | Larger than SJF | **No** | Time-sharing, best response time |
| MLQ | Usually no | Small | Yes | Different classes of jobs |
| MLFQ | Yes | Often smallest | No (with aging) | General purpose, most complex |
- **Starvation-free** algorithms: **FCFS, Round Robin**, HRRN, MLFQ with aging.
- **Which has the best performance?** For minimum average waiting time **SJF/SRTF** is optimal in theory; for interactive systems **Round Robin**/MLFQ gives the best response time.

### Drawing a Gantt chart, step by step

```
1. List each process with arrival + burst time
2. Pick the scheduling rule (FCFS/SJF/RR/Priority) and decide the ORDER
3. Draw a timeline bar for each process in that order (a Gantt chart)
4. Read off each process's Completion Time from the chart
5. TAT = CT - AT,  WT = TAT - BT for every process
6. Average = sum / number of processes
```

### Worked example 1 (FCFS vs SJF, all arrive at 0)

```
Process  AT  BT
P1       0   15
P2       0   2
P3       0   4
P4       0   2
P5       0   8

FCFS (order P1,P2,P3,P4,P5): average waiting time = 15.2 ms
SJF  (order P2,P4,P3,P5,P1): average waiting time = 6 ms
```
- FCFS waits: P1 0, P2 15, P3 17, P4 21, P5 23 → 76 ÷ 5 = **15.2 ms**.
- SJF waits: P2 0, P4 2, P3 4, P5 8, P1 16 → 30 ÷ 5 = **6 ms**.
SJF gives a lower average waiting time here because the short jobs (P2, P4) no longer wait behind the long job P1.

### Worked example 2 — five jobs A-E (Combined Bank 2025, classic Tanenbaum)
Run times A=10, B=6, C=2, D=4, E=8 minutes; priorities 3, 5, 2, 1, 4 (5 = highest); all arrive at 0. Since AT = 0, TAT = CT.
- **(c) FCFS** (A, B, C, D, E): CT = 10, 16, 18, 22, 30 → sum 96 → mean TAT = **19.2 min**.
- **(d) SJF** (C, D, B, E, A): CT = 2, 6, 12, 20, 30 → sum 70 → mean TAT = **14 min**.
- **(b) Priority** (B5, E4, A3, C2, D1): CT = B 6, E 14, A 24, C 26, D 30 → sum 100 → mean TAT = **20 min**.
- **(a) Round Robin, q = 2** (queue order A, B, C, D, E):
```
| A | B | C | D | E | A | B | D | E | A | B | E | A | E | A |
0   2   4   6   8   10  12  14  16  18  20  22  24  26  28  30
```
  - C finishes at 6, D at 16, B at 22, E at 28, A at 30 → sum 6 + 16 + 22 + 28 + 30 = 102 → mean TAT = **20.4 min**. (Tanenbaum's textbook answer of 20 min assumes ideal processor sharing.)

### Worked example 3 — SJF vs SRTF with different arrival times
| Process | AT | BT |
|---|---|---|
| P1 | 0 | 8 |
| P2 | 1 | 4 |
| P3 | 2 | 9 |
| P4 | 3 | 5 |
- **Non-preemptive SJF**: only P1 present at 0 → P1 runs 0-8; then shortest among P2(4), P4(5), P3(9):
```
| P1 | P2 | P4 | P3 |
0    8    12   17   26
```
  WT: P1 0, P2 8−1 = 7, P4 12−3 = 9, P3 17−2 = 15 → 31 ÷ 4 = **7.75 ms**.
- **Preemptive SJF (SRTF)**: at t = 1, P2 (4) < P1's remaining 7 → preempt.
```
| P1 | P2 | P4 | P1 | P3 |
0    1    5    10   17   26
```
  CT: P1 17, P2 5, P3 26, P4 10. TAT: 17, 4, 24, 7 (avg 13). WT: 9, 0, 15, 2 → 26 ÷ 4 = **6.5 ms** (lower than non-preemptive).

### Worked example 4 — preemptive vs non-preemptive priority (lower number = higher priority)
| Process | AT | BT | Priority |
|---|---|---|---|
| P1 | 0 | 10 | 3 |
| P2 | 1 | 1 | 1 |
| P3 | 2 | 2 | 4 |
| P4 | 3 | 1 | 5 |
| P5 | 4 | 5 | 2 |
- **Preemptive priority**: P2 (pr 1) preempts P1 at 1; P5 (pr 2) preempts P1 at 4.
```
| P1 | P2 | P1 | P5 | P1 | P3 | P4 |
0    1    2    4    9    16   18   19
```
  CT: P1 16, P2 2, P3 18, P4 19, P5 9. TAT = CT − AT: 16, 1, 16, 16, 5. WT = TAT − BT: 6, 0, 14, 15, 0 → 35 ÷ 5 = **7 ms**.
- **Non-preemptive priority**: P1 runs 0-10; then P2, P5, P3, P4.
```
| P1 | P2 | P5 | P3 | P4 |
0    10   11   16   18   19
```
  WT: P1 0, P2 9, P5 7, P3 14, P4 15 → 45 ÷ 5 = **9 ms**.
- Always state the convention (is 1 the highest or lowest priority?) before solving.

### Worked example 5 — Round Robin with arrival times, q = 2 (Cadet College question style)
| Process | AT | BT |
|---|---|---|
| P1 | 0 | 5 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |
- Rule used: a newly arrived process joins the ready queue **before** the process whose quantum just ended.
```
| P1 | P2 | P3 | P1 | P2 | P1 |
0    2    4    5    7    8    9
```
| Process | CT | TAT = CT − AT | WT = TAT − BT | Response = first run − AT |
|---|---|---|---|---|
| P1 | 9 | 9 | 4 | 0 |
| P2 | 8 | 7 | 4 | 1 |
| P3 | 5 | 3 | 2 | 2 |
- Average TAT = 19 ÷ 3 = **6.33**, average WT = 10 ÷ 3 = **3.33**, average response = 1.
- If the quantum is **larger than every burst** (e.g. quantum = 20 with short tasks), RR behaves **exactly like FCFS**.

### Summary table
| Algorithm | Preemptive? | Best for | Main weakness |
|---|---|---|---|
| FCFS | No | Simplicity | Convoy effect |
| SJF/SRTF | Can be either | Lowest avg. waiting time | Needs future burst time; starvation |
| Priority | Can be either | Urgent tasks first | Starvation (fixed by aging) |
| Round Robin | Always | Interactive/time-sharing systems | Quantum size is a trade-off |

![CPU scheduling algorithms split into preemptive — priority scheduling, shortest remaining job first, longest remaining job first and round robin — and non-preemptive — first come first serve, shortest job first, longest job first and highest response ratio next](../images/cpu-scheduling-gfg.png)
Every scheduling algorithm is really just a different rule for picking the *next* process out of the same ready queue.

### Side MCQs listed under this topic
- **Disadvantage of multithreading** — harder to program and **debug**, needs **synchronization** (race conditions, deadlock), and one faulty thread can crash the whole process (not from GfG).
- **Large logical address space → best paging** = **multilevel (hierarchical) paging** or an **inverted/hashed page table** — a single flat page table would be too big (not from GfG).
- **Mounting a file system** = attaching a file system (disk, partition, USB) to a directory (**mount point**) in the existing directory tree so its files become accessible, e.g. `mount /dev/sdb1 /mnt/usb` (not from GfG).

### Common exam traps & quick MCQ facts
- TAT = CT − AT; WT = TAT − BT; Response = first CPU time − AT.
- Submission-to-completion interval = **turnaround time**.
- **FCFS, SJF** = non-preemptive; **RR, SRTF** = preemptive; Priority = either.
- **SJF** gives the **minimum average waiting time** but is "highly improbable to implement" (burst time unknown).
- Starvation possible in **SJF, SRTF, Priority**; cure = **aging**.
- **Convoy effect** belongs to **FCFS**.
- RR with a **very large quantum = FCFS**; very small quantum → too many **context switches**.
- RR is best for **time-sharing/interactive** systems.
- Long-term = job scheduler; short-term = CPU scheduler (fastest); medium-term = swapping.
- **Dispatcher** performs the context switch; its delay = **dispatch latency**.
- HRRN ratio = (W + S) / S.
- Ready queue is commonly implemented as a **linked list** (FIFO queue).

### How to answer the previous questions
- **Numerical (find AWT/ATAT with FCFS, SJF, SRTF, Priority, RR)** — the majority of written questions: copy the table, draw a Gantt chart, then make a CT/TAT/WT table and average it. Follow worked examples 1 (all AT = 0), 2 (A-E jobs), 3 (SJF vs SRTF with arrivals), 4 (preemptive vs non-preemptive priority), 5 (RR with response time). Show every step — marks are for the chart and the table.
- **"Define CPU scheduling / why needed / advantages"** → first two sections + criteria table.
- **"List and define types of OS scheduling"** → long/short/medium-term table + dispatcher.
- **"Explain FCFS, SJF, RR, Priority" / "best performing method"** → algorithm block + comparison table + "SJF optimal for waiting, RR for response".
- **"SJF is a ___ / RR is a ___"** → non-preemptive / preemptive.
- **"Starvation in SJF; starvation-free algorithm"** → SJF starves long jobs; RR/FCFS are starvation-free; aging fixes priority starvation.
- **MCQs** (turnaround, burst time, improbable algorithm, queue stored as linked list, long-term scheduling) → quick facts list.

*Source (GfG): CPU Scheduling in Operating Systems, CPU Scheduling Criteria, Process Schedulers in Operating System, Preemptive and Non-Preemptive Scheduling — https://www.geeksforgeeks.org/operating-systems/cpu-scheduling-in-operating-systems/, https://www.geeksforgeeks.org/operating-systems/cpu-scheduling-criteria/, https://www.geeksforgeeks.org/operating-systems/process-schedulers-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/preemptive-and-non-preemptive-scheduling/*

**Previous MCQ questions:**
- **Which of the following scheduling algorithm is non preemptive?** *[NPCBL Executive Trainee (Software) 2023 compact it 37 (ET: N/A)]*
- **Time during which a job is processed by the Computer is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*
- **Which of the following Process scheduling algorithm is highly improbable to be implemented?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
- **What is the disadvantage of multithreading?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **The time needs from the process arrival to the completion of that process is called** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **Which of the following process scheduling algorithm may lead to starvation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*
- **The scheduling queue is generally stored as-** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*
- **What is long term scheduling?** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*
- **When there is a large logical address space, the best way of paging would be ________.** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*
- **What is the mounting of file system?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*
- **The interval from the time of submission of a process to the time of completion is termed is ________.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*

**Previous Written questions:**
- **A CPU scheduling algorithm must choose a process from the ready queue to execute.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Five jobs A, B, C, D, and E arrive at a compute center at approximately the same time. Their estimated running times are 10, 6, 2, 4, and 8 minutes, respectively. Their (externally defined) priorities are 3, 5, 2, 1, and 4, respectively, with 5 being the highest priority. For each of the following scheduling algorithms, determine the mean process turnaround time. (Ignore process switching overhead.) (a) Round-robin (quantum = 2 minutes), (b) Priority scheduling, (c) First-come, first-served (run in order 10, 6, 2, 4, 8), (d) Shortest job first.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1421 (ET: E-Zone)]*
- **Process CPU burst and Priority given. Calculate Average Waiting time using (i) Preemptive Priority (ii) Non Preemptive priority.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **Calculate Average Waiting time using (i) FCFS (ii) SJF and (iii) RR (Quantum = 2) for the following:** *[BCC Assistant Programmer 18.10.2025 compact it 1443 (ET: BCC)]*
- **(a) Consider the following set of process with the length of CPU burst given in milliseconds-** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1351 (ET: N/A)]*
- **a) Define CPU Scheduling. Draw Gantt charts and find average waiting time for: i) FCFS, ii) SJF (Non-preemptive), iii) Preemptive Priority.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1344 (ET: N/A)]*
- **Process burst time and priority given. Draw Gantt chart and find average waiting time for preemptive priority scheduling.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1339 (ET: N/A)]*
- **Shortest job scheduling (SJF) is a __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Round-robin scheduling (RR) is a __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **(a) FCFS and SJF Scheduling. (b) Find AWT and ATAT.** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 316 (ET: N/A)]*
- **Advantages of CPU Scheduling Algorithm.** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1460 (ET: N/A)]*
- **What type of RR Scheduling Algorithm: Preemtive/ Non-Preemtive?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **(গ) নিচের সারণীটি দেখুন:** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **Consider the following six processes each having its own unique processing time and arrival time.**
- **Find average turnaround time and average waiting time using round robin and FCFS algorithm?**
- **Starvation in SJF, Starvation free scheduling algorithm name. (Question not clear)** *[RPGCL Assistant Manager (ICT) 2022 compact it 654 (ET: BUET)]*
- **Consider the processes P1, P2, P3, P4 given in the below table, arrives for execution in the same order, with Arrival Time 0, and given Burst Time, let's find the average waiting time using the FCFS scheduling algorithm.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 856 (ET: N/A)]*
- **Job arrival time and execution time of Operating system tasks table is given, find out- (i) Average waiting time for FCFS (ii) Preemptive SJF (iii) Round Robin (Quantum time: 3) scheduling algorithm** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 925 (ET: CTI)]*
- **Calculate The Average Waiting Time of SJF scheduling algorithm.** *[Janata Bank Assistant System Administrator 2021 compact it 940 (ET: N/A)]*
- **(a) Define FCFS, SJF and RR algorithm (Quantum=20).** *[National University Assistant Programmer 2020 compact it 977-978 (ET: DU)]*
- **(b) Turnaround time of FCFS and SJF** *[National University Assistant Programmer 2020 compact it 978 (ET: DU)]*
- **Operating system (OS) scheduling is the key concept of multiprogramming. List and briefly define the major types of OS scheduling.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 985-986 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **(c) Explain the following Scheduling algorithm: (i) Round Robin (ii) FCFS (iii) Priority scheduling** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1026 (ET: N/A)]*
- **Calculate the average waiting time and total turn around time in: (i) Non Preemptive SJF (ii) Preemptive SJF** *[Sundharban Gas Assistant Programmer 2020 compact it 1047 (ET: N/A)]*
- **What is turnaround time of a process? Difference between FAT32 and NTFS?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1279 (ET: N/A)]*
- **Write various types of CPU scheduling. Describes a CPU scheduling method which has best performance.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 320]]*
- **A system has three processes with the following arrival times and CPU burst times:** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **(a) নিচের গুলোর Distributed-GPT control and computing এর কার্যকারিতা লিখুন: (b) Clock cycle কী? একটি প্রসেসরের clock speed 3.5 GHz বলতে কী বোঝায়? (c) নিচের সারণীটি দেখুুন:** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **Consider the set of 3 processes whose arrival time and burst time are given below- If the CPU scheduling policy is round robin with time quantum=2, finds out the completion time, turnaround time, waiting time, and response time** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1447 (ET: N/A)]*
- **There are 3 tasks P1, P2, and P3. Apply the round-robin scheduling algorithm with quantum size-20 to schedule the tasks in a single core machine. Calculate the turnaround time for each task.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1338 (ET: N/A)]*
- **Calculate the average waiting time.** *[BCIC Assistant Programmer 14.02.2025 compact it 1328 (ET: BUET)]*
- **(খ) CPU Scheduling কী? যে যে কারণে CPU Scheduling করতে হয় সেগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 624 (ET: N/A)]*

---

## Deadlock & Resource Allocation (RAG & Banker's Algorithm)

### What is a deadlock?

A **deadlock** is a situation where a group of processes are each waiting for a resource that another process in the same group is holding, so **none of them can ever proceed**.

- Analogy: two cars meet on a narrow bridge, neither can go forward or reverse. Or four cars at a crossing, each waiting for the car on its right.
- A deadlocked process stays in the waiting state forever; only outside action (kill a process, take a resource) can break it.

Simple two-process scenario:

1. P1 holds R1. P2 holds R2.
2. P1 now requests R2 (held by P2) so P1 waits.
3. P2 now requests R1 (held by P1) so P2 waits.
4. Neither can continue: **deadlock**.

![Resource allocation graph with deadlock: processes P1, P2 and P3 drawn as circles and resources R1, R2, R3 and R4 drawn as rectangles containing dots for their instances; request arrows run from processes to resources and assignment arrows from resource instances to processes, forming a cycle](../images/resource-allocation-graph.webp)

*Two shapes and two arrow directions, and the whole method follows. A **circle is a process**, a **rectangle is a resource**, and the **dots inside a rectangle are its instances**. An arrow **from a process to a resource is a request edge** ("P1 wants R1"); an arrow **from a resource to a process is an assignment edge** ("R1 is held by P2"). Now the rule, and note the important qualification: **if every resource has only one instance, a cycle means deadlock**. But if some resource has **multiple instances, a cycle is only a possibility of deadlock, not proof** — another holder may still release an instance and break it. That is exactly why the graph above needs checking rather than just eyeballing, and why detection algorithms reduce the graph instead of only looking for cycles. (Diagram: GeeksforGeeks, "Resource Allocation Graph (RAG) in Operating System".)*

Two typical situations where deadlock occurs: (a) two processes each lock two files/printers in opposite order; (b) a database where transaction T1 locks row A and wants B while T2 locks B and wants A.

### The four necessary conditions (Coffman conditions)

All four must hold **at the same time** for a deadlock to be possible.
```
1. Mutual Exclusion   : a resource can be held by only ONE process at a time
2. Hold and Wait       : a process holds one resource while WAITING for another
3. No Preemption        : a resource cannot be forcibly taken away; it must
                         be released voluntarily
4. Circular Wait         : P1 waits for a resource held by P2, P2 waits for
                         one held by P3, ... , which waits for one held by P1
```
- Breaking **any one** of these four conditions prevents deadlock — this is the basis of **deadlock prevention**.
- They are **necessary but not sufficient**. Example showing they are not sufficient: with a resource type that has several instances, a cycle can exist in the graph, yet a process outside the cycle holds a free instance and will release it, so the cycle resolves itself and no deadlock happens. (The word "necessary and sufficient" in some question statements is loose; the safe answer is: the four are *necessary*; for single-instance resources a cycle is *also sufficient*.)
- Can a single process deadlock itself? In the classic model, no: circular wait needs at least two processes. (A process that waits for a resource it already holds and which is non-reentrant is a degenerate self-deadlock, but it is not a Coffman circular wait.)

Characteristics of deadlock: processes wait indefinitely, resources are held but unused, no progress, only external intervention helps.

### Handling strategies

```
Prevention   : design the system so one of the 4 conditions can NEVER hold
Avoidance     : allow all 4 conditions, but check EVERY request in advance
              and refuse any that could lead to an unsafe state (Banker's
              Algorithm)
Detection & Recovery : let deadlock happen, detect it (e.g. with a
              resource-allocation graph cycle check), then recover by
              killing/rolling back a process
Ignore (Ostrich algorithm) : do nothing -- what most general-purpose OSes
              (Linux, Windows) actually do, since deadlocks are rare enough
              that prevention/avoidance overhead isn't worth paying always
```

### Deadlock prevention — attack each condition

| Condition attacked | Method | Drawback |
|---|---|---|
| Mutual exclusion | Make resources sharable (read-only files) | Printers, tape drives cannot be shared |
| Hold and wait | Request ALL resources before start, OR release held resources before asking for new ones | Low resource use, starvation |
| No preemption | If a request fails, release everything held and retry later | Hard for printers; can cause livelock |
| Circular wait | Number all resources; request only in increasing order | Programmers must follow the order |

**Livelock** = processes keep changing state in response to each other but make no progress (unlike deadlock where they are blocked).

### Deadlock detection and recovery

**Resource Allocation Graph (RAG)**: processes = circles, resources = squares (dots = instances). Request edge: process -> resource. Assignment edge: resource -> process.

| RAG situation | Result |
|---|---|
| No cycle | No deadlock |
| Cycle, every resource single-instance | Deadlock certain |
| Cycle, multi-instance resources | Deadlock possible (check further) |

Why RAG for detection? It shows the "who waits for whom" picture; a cycle exposes circular wait immediately. A **wait-for graph** (resources removed) is the simplified form.

**Recovery:**
- Process termination: kill all deadlocked processes, or kill one at a time until the cycle breaks.
- Resource preemption: take a resource from a victim, roll the victim back, avoid starving the same victim.

### Banker's Algorithm — deadlock avoidance

Before granting a resource request, it checks whether the resulting state is still **safe** (some order exists in which every process can still finish).

Data structures (n processes, m resource types):

| Name | Size | Meaning |
|---|---|---|
| Available | m | Free instances of each type |
| Max | n x m | Maximum each process may ever need |
| Allocation | n x m | Currently held |
| Need | n x m | Max - Allocation |

```
Need[i] = Max[i] - Allocation[i]      for each process i

A request is granted ONLY IF:
   1. Request <= Need[i]        (the process isn't asking for more than
                                  it declared it might need)
   2. Request <= Available       (enough of the resource is actually free)
   3. The resulting state is still SAFE (some finish-order exists)
```

**Safety algorithm**: Work = Available; Finish[i] = false for all. Find i with Finish[i] = false and Need[i] <= Work. Then Work = Work + Allocation[i]; Finish[i] = true. Repeat. If all Finish are true, the state is SAFE.

**Safe state** = a safe sequence exists. **Unsafe state** = no safe sequence; deadlock is possible (not certain).

```
Safe sequence example: <P1, P3, P4, P0, P2> means running the processes in
that order, each one finishing and releasing its resources, never runs out
of any resource for the next one in line.
```

#### Worked example 1 (the classic exam snapshot): A=10, B=5, C=7

```
        Allocation    Max        Need (Max-Alloc)
        A B C         A B C      A B C
P0      0 1 0         7 5 3      7 4 3
P1      2 0 0         3 2 2      1 2 2
P2      3 0 2         9 0 2      6 0 0
P3      2 1 1         2 2 2      0 1 1
P4      0 0 2         4 3 3      4 3 1
Available = (3, 3, 2)
```
(This is the common textbook version of the snapshot; some papers use the GfG numbers below. Always recompute from the table given in YOUR question.)

Safety run: Work = (3,3,2).
- P1 need (1,2,2) <= (3,3,2) -> run. Work = (3,3,2)+(2,0,0) = (5,3,2).
- P3 need (0,1,1) <= (5,3,2) -> run. Work = (5,3,2)+(2,1,1) = (7,4,3).
- P4 need (4,3,1) <= (7,4,3) -> run. Work = (7,4,5).
- P0 need (7,4,3) <= (7,4,5) -> run. Work = (7,5,5).
- P2 need (6,0,0) <= (7,5,5) -> run. Work = (10,5,7).
- Safe sequence: **P1, P3, P4, P0, P2**. State is **safe**.

Request check (P1 asks (1,0,2)): Request <= Need (1,2,2) yes; Request <= Available (3,3,2) yes; pretend to grant: Available = (2,3,0), P1 Alloc = (3,0,2), P1 Need = (0,2,0). Run the safety algorithm again; if a safe sequence still exists, grant it.

#### Worked example 2 (GfG version): A=10, B=5, C=7

```
        Allocation    Max        Need
        A B C         A B C      A B C
P0      0 0 1         7 6 3      7 6 2
P1      3 0 0         3 2 2      0 2 2
P2      1 0 1         8 0 2      7 0 1
P3      2 3 2         2 1 2      0 0 0
P4      0 0 3         5 2 3      5 2 0
Available = (2, 3, 2)
```
Safe sequence found by GfG: P1 -> P3 -> P4 -> P0 -> P2.

#### Worked example 3: unsafe state

3 processes, 7 instances of one resource. Allocations P1=2, P2=3, P3=1 (total 6), so Available = 1. Max: P1=4, P2=5, P3=3, so Needs: 2, 2, 2. No process can finish with only 1 free: **unsafe**.

### Quick "is deadlock possible" check

```
For N processes, each needing at most M units of a resource, with R total
units available:

Deadlock is IMPOSSIBLE if:  R >= N(M-1) + 1
```
```
Example: 6 identical resources, each process needs at most 2.
    6 >= N(2-1)+1  =>  N <= 5   -- up to 5 processes are ALWAYS safe.
    Only with 6 processes each holding 1 and wanting 1 more can deadlock occur.
```

More solved examples:

- **6 tape drives, each process may need 3. Max processes guaranteed deadlock free?** 6 >= N(3-1)+1 = 2N+1 -> N <= 2.5 -> **N = 2**.
- **General sufficient condition (n processes, m identical resources, max need S_i):** deadlock cannot occur if **S_1 + S_2 + ... + S_n < m + n** (sum of all maximum needs is less than m + n).
- **P processes, each max m, total r resources (written question):** deadlock free if r >= P(m-1) + 1.
- **12 tape drives; P0 max 10 (holds 5), P1 max 4 (holds 2), P2 max 9 (holds 2).** Available = 12 - 9 = 3. Need: P0=5, P1=2, P2=7. P1 (2<=3) runs -> available 5. P0 (5<=5) runs -> available 10. P2 (7<=10) runs. Safe sequence: **P1, P0, P2**.

### Deadlock in databases (written question)

Three basic techniques to control deadlocks:
1. **Prevention**: lock all items up front, or order the locks; schemes **wait-die** and **wound-wait** use transaction timestamps.
2. **Detection and recovery**: build a **wait-for graph**; a cycle means deadlock; abort a victim transaction (usually the cheapest) and roll it back.
3. **Timeouts**: a transaction that waits too long is aborted and retried.

### Comparison table

| Strategy | When it acts | Cost | Example |
|---|---|---|---|
| Prevention | Design time | Low resource use | Resource ordering |
| Avoidance | At each request | Needs max demand known | Banker's algorithm |
| Detection + recovery | After it happens | Periodic graph check | RAG / wait-for graph |
| Ignore | Never | Zero | Ostrich (Linux, Windows) |

### Common exam traps & quick MCQ facts

- Four conditions: mutual exclusion, hold and wait, no preemption, circular wait. Remove ONE to prevent deadlock.
- **Banker's algorithm = deadlock avoidance** (Dijkstra).
- "Not a deadlock handling strategy": options like "deadlock enforcement/ creation / production" are the odd ones; real ones are prevention, avoidance, detection+recovery, ignoring.
- Unsafe state does not always mean deadlock; deadlock means unsafe state.
- Safe sequence may not be unique.
- Cycle in RAG: single instance = deadlock; multi instance = maybe.
- Deadlock-free formula: R >= N(M-1)+1.
- Starvation is different: a process waits a long time but others progress; deadlock = nobody progresses.
- Request and release of resources are done through **system calls** (answer to the BPSC question).
- Ostrich algorithm = ignore deadlock.
- Resource ordering kills circular wait; "request all at start" kills hold-and-wait.

### How to answer the previous questions

- **Define deadlock / draw its diagram / explain with scenario:** definition, 2-process scenario, the P1-R2-P2-R1 diagram.
- **Four conditions (many variants):** list the four with one line each; add "all four must hold together".
- **Conditions are not sufficient / single process deadlock / necessary and sufficient:** use the note under the four conditions (multi-instance cycle example; single process cannot make a circular wait).
- **Deadlock handling / how to remove deadlock:** prevention, avoidance, detection+recovery, ostrich, with the prevention table and recovery methods.
- **Circular wait explanation:** P1->P2->P3->P1 chain of waits.
- **Why RAG for detection:** cycle = circular wait; single instance cycle = deadlock.
- **Banker's matrix questions (need matrix, safe/unsafe, request check, safe sequence):** Need = Max - Allocation, run the safety algorithm step by step as shown.
- **Resource count questions (6 resources, 6 tapes, P/m/r):** use R >= N(M-1)+1; for "which N could lead to deadlock" pick N above the limit (N=6 in the 6-resource, max-2 case).
- **Scenario with resources A and B and two processes (DPDC):** draw who holds what, check for a cycle; if both end up waiting on each other = deadlock; if one acquires both in order = no deadlock.
- **Database deadlock techniques:** the three techniques above.

*Source (GfG): Conditions for Deadlock in Operating System, Banker's Algorithm in Operating System, Deadlock Prevention, Resource Allocation Graph — https://www.geeksforgeeks.org/conditions-for-deadlock-in-operating-system/, https://www.geeksforgeeks.org/bankers-algorithm-in-operating-system-2/, https://www.geeksforgeeks.org/operating-systems/deadlock-prevention/, https://www.geeksforgeeks.org/operating-systems/resource-allocation-graph-rag-in-operating-system/. Wait-die/wound-wait, textbook snapshot table and S_i sum rule: (not from GfG)*

**Previous MCQ questions:**
- **A system has 6 identical resources and N processes competing for them. Each process can request at most 2 resources. Which one of the following values of N could lead to a deadlock?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*
- **Which one of the following is the deadlock avoidance algorithm?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **Which of the following is not a deadlock handling strategy?** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)]*
- **A system has 12 magnetic tape drives and 3 processes: PO, PI, and P2. Process PO requires 10 tape drives, P1 requires 4 and P2 requires 9 tape drives. The current allocation tape drives of processes P0, PI and P2 is 5, 2, 2, respectively. Which of the following sequence is a safe sequence?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*
- **A computer system has 6 type drives and each process may need 3 type drives. What is the maximum number of processes than is guaranteed to be deadlock free?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*
- **The request and release of resources are-** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*

**Previous Written questions:**
- **What is Deadlock? Given a scenery and find out the process is face deadlock sitiation?** *[IFIC Bank Officer IT 2025 compact it 1448 (ET: IFIC)]*
- **The four conditions that are necessary for a resource deadlock to occur are mutual exclusion, hold and wait, no preemption and circular wait. Give an example to show that these conditions are not sufficient for a resource deadlock to occur.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1364 (ET: BUET)]*
- **(a) Define operating system. Why resource allocation graph used for deadlock detection?** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1446 (ET: N/A)]*
- **What is Deadlock? Write Conditions for Deadlock and also write Deadlock.** *[BUET Assistant Programmer 21.06.2025 compact it 1434 (ET: BUET)]*
- **Banker's Algorithm: 5 processes P_0 through P_4; 3 resource types A (10 instances), B (5 instances), and C (7 instances). (a) Need matrix (b) Safe state or Unsafe. Snapshot at time T_0.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1321 (ET: DU)]*
- **(a) Explain Circular wait deadlock.** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 415 (ET: BUET)]*
- **Give the necessary conditions for deadlock to occur. Is it possible to have deadlock involving only a single process? Explain your answer.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 422 (ET: BIBM)]*
- **Deadlock এর চারটি শর্ত লিখ।** *[BTCL - JAM ( Technical) 05.04.2024 compact it 381 (ET: BUET)]*
- **What is deadlock? Draw its diagram.** *[BKSP Assistant Programmer 13.07.2024 compact it 1457 (ET: N/A)]*
- **(ক) Deadlock কী? Deadlock Handling করার বিভিন্ন উপায়সমূহ আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 413 (ET: N/A)]*
- **What are the four necessary condition of deadlock in an operating system?** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 472 (ET: N/A)]*
- **(a) What is deadlock in operating system (OS)? What are the four necessary and sufficient conditions behind deadlock?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*
- **(b) A system has P processes each needing a maximum of m resources and a total of r resources available. Which conditions must hold to make the system deadlock free?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 492 (ET: N/A)]*
- **Name and define characteristics properties of the Deadlock situation in a computer system.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*
- **(b) What are the conditions for deadlock situations? Explain briefly.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 688 (ET: N/A)]*
- **Banker's Algorithm: 5 processes P_0 through P_4; 3 resource types A (10 instances), B (5 instances), and C (7 instances). Snapshot at time T_0. Check that Request ≤ Available. Executing safety algorithm shows that sequence ⟨P_1, P_3, P_4, P_0, P_2⟩ satisfies safety requirement.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 855 (ET: N/A)]*
- **(a) What is Artificial Intelligence (AI)? What are the necessary conditions for a deadlock in an operating system?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 890 (ET: N/A)]*
- **What is Deadlock? Explain two situations where deadlock condition occurs.** *[Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*
- **A, B two resources. Two processes (P1 and P2) share these resources. When a process request for a resources, if that resource is free then it will be allocated with that resources. If the resources are not free then the process will halt. Now the scenario is:** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 973 (ET: BUET)]*
- **What is Operating Systems Deadlock? কীভাবে Deadlock দূর করা যায়?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*
- **(d) Define Deadlock. Write down the necessary conditions for deadlock.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1026 (ET: N/A)]*
- **Four condition of deadlock in Operating System. Suppose, n processes, P_1, P_2...P_n share m identical resource units which can be reserved and released one at a time. The maximum resources request of process P_i is S_i, where S_i>0. Which one is sufficient condition for ensuring that deadlock doesn't occur?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*
- **(b) What are the conditions for a deadlock situation?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130 (ET: N/A)]*
- **Describe three basic techniques that exist to control deadlocks in databases. (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 312-313]]*
- **What are the four necessary conditions for a deadlock to occur?** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 439]]*

---

## Virtual Memory & Page Replacement

### What is virtual memory?

**Virtual memory** lets a program behave as though it has more memory than the computer actually has, by keeping only the pages currently needed in RAM and leaving the rest on disk.

- Programs use **virtual addresses**; the OS (with the MMU) converts them to **physical addresses** while the program runs.
- Only the needed parts of a program sit in RAM. The rest stay in the **swap space / page file** on the hard disk or SSD.
- Analogy: your desk is RAM (small, fast), the cupboard is the disk (big, slow). You keep on the desk only the books you are using now.

Why virtual memory is needed (written question):
- Run programs **larger than RAM**.
- Run **more programs at once** (higher degree of multiprogramming, better CPU use).
- **Isolation**: each process has its own address space, so one cannot read another's memory.
- Programmers do not worry about how much RAM exists.
- Less need to buy more RAM immediately.

How it works (short): CPU gives a virtual address -> page table lookup -> if the page is in RAM, use it -> if not, a **page fault** brings it from disk.

Two ways to build it:

| Method | Idea |
|---|---|
| Paging | Fixed-size **pages** (virtual) mapped to fixed-size **frames** (RAM); unused pages go to the swap file |
| Segmentation | Variable-size segments tracked by a segment table |

**Relationship between paging and virtual memory:** virtual memory is the concept (illusion of big memory); paging (specifically **demand paging**) is the common technique used to implement it. The memory-management scheme by which a computer stores and retrieves data from secondary storage for use in main memory is **paging**.

**Demand paging:** a page is brought into RAM only when it is first referenced (lazy loading).

| Point | Virtual memory | Physical (main) memory |
|---|---|---|
| Location | Partly on disk (swap) | RAM chips |
| Size | Can exceed physical RAM | Fixed, limited |
| Speed | Slower (disk-backed) | Fast |
| Cost | Cheaper per byte | Costlier |
| Access | Indirect (paging/swapping) | Direct by CPU |
| Purpose | Let programs bigger than RAM run | Actual working storage |

Advantages: bigger programs, more multiprogramming, protection, automatic memory management.
Disadvantages: slower (disk I/O), possible thrashing, extra OS complexity, more disk wear.

Facts for MCQs: virtual memory is located on the **hard disk** (secondary storage); **swap space** exists on the hard disk; the page file/swap partition is used along with RAM as virtual memory.

**Effective Access Time (EAT)** with page fault rate p:
```
EAT = (1 - p) x m + p x s
m = main memory access time, s = page-fault service time
```
Example: m = 200 ns, s = 8 ms = 8,000,000 ns, p = 1/1000. EAT = 0.999 x 200 + 0.001 x 8,000,000 = 199.8 + 8000 = about 8200 ns. A tiny fault rate slows memory about 40 times, so p must be very small.

**Cache memory (short note):** a small, very fast memory between CPU and RAM that holds recently/frequently used data (levels L1, L2, L3). Hit = data found in cache; miss = fetch from RAM. It speeds up access (locality of reference). Virtual memory makes RAM look bigger; cache makes RAM look faster.

### Page faults and page replacement

A **page fault** occurs when a program references a page that is **not currently in RAM**, forcing the OS to fetch it from disk. If RAM is full, the OS must first **evict** (replace) some existing page.

Steps of page-fault handling:
1. CPU references a page; the page-table valid bit says "not in memory" -> trap to OS.
2. OS checks the reference is legal (otherwise terminate the process).
3. OS finds a free frame (or picks a victim page with a replacement algorithm; writes it back if modified/dirty).
4. OS reads the needed page from disk into the frame.
5. Page table is updated; the instruction restarts.

![Virtual memory diagram showing a process's virtual address space mapped by the memory management unit onto physical RAM frames, with pages not currently in RAM held in secondary storage on disk](../images/virtual-memory.webp)

*Virtual memory lets a process **run even though only part of it is in RAM**. Follow a reference: the page is either **present in RAM** (the page table entry's **valid bit** is set) and the access completes, or it is **not**, which raises a **page fault** — the OS then finds the page on disk, loads it into a free frame, updates the page table and **restarts the instruction**. Loading pages only when they are referenced is **demand paging**. If a frame must be freed first, a **page replacement algorithm** chooses the victim: **FIFO** (simple, but suffers **Belady's anomaly** where more frames can mean more faults), **Optimal** (replace the page needed furthest in the future — unimplementable, used as the benchmark) and **LRU** (replace the least recently used, the practical approximation). The effective access time is **(p x page-fault service time) + (1 - p) x memory access time**, so even a tiny fault rate dominates. Too many faults and the system **thrashes** — it spends all its time paging and none computing. (Diagram: GeeksforGeeks, "Virtual Memory in Operating System".)*
Every reference either hits directly in RAM, or triggers the whole fetch-and-possibly-evict cycle that page replacement algorithms are designed to make as cheap as possible.

```
FIFO (First-In-First-Out)
    Evicts the OLDEST page in memory, regardless of how often it's used.
    Simple, but suffers BELADY'S ANOMALY -- adding MORE frames can
    sometimes INCREASE the number of page faults, which is counter-intuitive.

LRU (Least Recently Used)
    Evicts the page that hasn't been used for the LONGEST time. Performs
    much better than FIFO in practice, and does NOT suffer Belady's
    anomaly, but is more expensive to track exactly.

Optimal
    Evicts the page that WON'T BE USED for the longest time in the FUTURE.
    Gives the fewest possible faults -- but is IMPOSSIBLE to implement for
    real, since the OS cannot see the future; used only as a theoretical
    benchmark to judge other algorithms against.
```

Other algorithms: **MRU** (evict most recently used), **Second Chance / Clock** (FIFO plus a reference bit), **NRU** (Not Recently Used, uses reference and modify bits), **LFU** (least frequently used), **Random**.

| Algorithm | Victim | Belady's anomaly? | Practical? |
|---|---|---|---|
| FIFO | Oldest loaded | Yes | Yes, simple |
| LRU | Least recently used | No (stack algorithm) | Yes, needs hardware/counters |
| Optimal | Used farthest in future | No | No (benchmark only) |
| NRU / Clock | Based on reference bits | Clock may (like FIFO) | Yes |

**Belady's anomaly:** with FIFO, more frames can cause MORE faults. Classic string `1 2 3 4 1 2 5 1 2 3 4 5`: FIFO has 9 faults with 3 frames but **10 faults with 4 frames**; LRU has 10 with 3 and 8 with 4 (it behaves normally). The reason: LRU and Optimal are **stack algorithms** (pages in N frames are always a subset of pages in N+1 frames).

### Worked examples — counting page faults (all verified by stepping through)

#### Example 1: reference string `7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1`, 3 frames, initially empty

| Algorithm | Page faults |
|---|---|
| FIFO | **15** |
| LRU | **12** |
| Optimal | **9** |

FIFO walk-through (frames show oldest first): 7 [7] F; 0 [7 0] F; 1 [7 0 1] F; 2 replaces 7 -> [0 1 2] F; 0 hit; 3 replaces 0 -> [1 2 3] F; 0 replaces 1 -> [2 3 0] F; 4 replaces 2 -> [3 0 4] F; 2 replaces 3 -> [0 4 2] F; 3 replaces 0 -> [4 2 3] F; 0 replaces 4 -> [2 3 0] F; 3 hit; 2 hit; 1 replaces 2 -> [3 0 1] F; 2 replaces 3 -> [0 1 2] F; 0 hit; 1 hit; 7 replaces 0 -> [1 2 7] F; 0 replaces 1 -> [2 7 0] F; 1 replaces 2 -> [7 0 1] F. Count = 15.

Method for LRU: at each fault look backward and evict the page whose last use is oldest. Method for Optimal: look forward and evict the page used farthest away (or never).

#### Example 2: reference `1 3 0 3 5 6 3`, 3 frames
- FIFO: 1 F, 3 F, 0 F, 3 hit, 5 F (evict 1), 6 F (evict 3), 3 F (evict 0) = **6 faults**.
- LRU = 6 faults as well? Let us check: 1,3,0 (3 F); 3 hit; 5 evicts 1 (F=4); 6 evicts 0 (least recent: 0 used at t3? order of use 1(t1),0(t3),3(t4)) -> evicts 0 (F=5); 3 hit. LRU = **5 faults**.

#### Example 3: LRU, 3 frames, reference `4 7 6 1 2 7 2`
4 F, 7 F, 6 F -> frames {4,7,6}. 1 F (evict LRU 4) -> {7,6,1}. 2 F (evict LRU 7) -> {6,1,2}. 7 F (7 was evicted, so it is a fault; evict 6) -> {1,2,7}. 2 hit. Total **6 faults**. Always check whether a page was already evicted before calling it a hit.

#### Example 4: LRU, 3 frames, `4 7 6 1 7 6 1 2 7 2`
4 F, 7 F, 6 F, 1 F (evict 4) {7,6,1}; 7 hit; 6 hit; 1 hit; 2 F (evict 7? recency: 7 used before 6 and 1 -> evict 7) {6,1,2}; 7 F (evict 6) {1,2,7}; 2 hit. Faults = **6**.

#### Example 5: FIFO, 3 frames, `1 3 2 1 4 5 2 3 4 5`
1 F, 3 F, 2 F -> {1,3,2}. 1 hit. 4 F (evict 1) -> {3,2,4}. 5 F (evict 3) -> {2,4,5}. 2 hit. 3 F (evict 2) -> {4,5,3}. 4 hit. 5 hit. Faults = 6, so **replacements = 6 - 3 initial fills = 3** (if the question asks for faults, the answer is 6).

#### Example 6: LRU, `1 2 4 5 2 1 2 4`, memory holds 3 pages and already has pages 1 and 2 (1 came first)
1 hit, 2 hit, 4 F (free frame) {1,2,4}; 5 F (evict LRU = 1) {2,4,5}; 2 hit; 1 F (evict 4) {2,5,1}; 2 hit; 4 F (evict 5) {2,1,4}. Page faults = **4**.

#### Example 7: "minimum" (Optimal) policy, 8 frames, pages 1..64 inserted then 64..1
First 64 references are all faults (64). Frames now hold 57..64. In reverse order 64..57 are hits (8 hits), then 56..1 are 56 faults. Total misses = 64 + 56 = **120** (FIFO, LRU and Optimal all give 120 here).

### Thrashing

**Thrashing** happens when the CPU spends *more time* swapping pages in and out than actually running programs — a system in this state can have very high CPU "busy" readings while getting almost no real work done.

```
Cause : too many processes competing for too little RAM, so each process's
        "working set" (the pages it actively needs right now) keeps getting
        evicted before it's used again -> constant page faults -> constant
        disk I/O -> almost no CPU time left for real computation
```
```
Symptom graph:
   CPU utilisation
        |        __
        |       /  \
        |      /    \___________
        |_____/                  (thrashing begins here -- utilisation
        +-------------------->    COLLAPSES as more processes are added)
              degree of multiprogramming
```

How it grows: low CPU use -> OS adds more processes -> each gets fewer frames -> more page faults -> processes wait on disk -> CPU use falls further -> OS adds even more processes (vicious circle).

Causes: high degree of multiprogramming, too few frames per process, global replacement stealing frames, poor locality.

Effects on performance: very low CPU utilization, long response time, low throughput, heavy disk activity.

Handling techniques:
- **Working Set Model:** WSS_i = pages used in the last delta references by process i. Total demand D = sum of WSS_i. If D > m (frames available) thrashing occurs; suspend a process. If D <= m, fine.
- **Page Fault Frequency (PFF):** set upper and lower limits on the fault rate. Above upper limit: give the process more frames. Below lower limit: take frames away.
- Reduce the degree of multiprogramming, use local replacement, add RAM, improve locality.

| Point | Paging | Thrashing |
|---|---|---|
| Meaning | Memory management scheme (pages <-> frames) | Excessive paging activity |
| Effect | Normal operation | CPU mostly idle, system crawls |

### Common exam traps & quick MCQ facts

- Belady's anomaly occurs in **FIFO** (also Second Chance, Random), never in LRU/Optimal.
- Optimal gives the fewest faults but is not implementable.
- With FIFO, increasing frames may increase **or** decrease the faults ("may increase" is the usual answer).
- Page fault = referenced page not in main memory.
- Replacements = page faults - initial fills (when frames start empty).
- Virtual memory resides on the hard disk; swap space is on disk.
- Virtual memory is implemented by paging (demand paging).
- EAT = (1-p)m + p x s.
- Thrashing = more time paging than executing; CPU utilization drops.
- Cure: working-set model, PFF, lower multiprogramming.
- LRU and Optimal are stack algorithms.
- Page = virtual block; frame = physical block; same size.
- Dirty page = modified; must be written back before replacement.

### How to answer the previous questions

- **Which algorithm suffers Belady's anomaly / what happens when FIFO frames increase:** FIFO; faults may increase.
- **Paging vs virtual memory relationship:** paging is the mechanism that implements virtual memory.
- **Count page faults (FIFO/LRU/Optimal, many strings):** draw a table of frames per step, mark F or hit; apply the eviction rule exactly; use the verified answers above for the standard strings.
- **Replacements vs faults:** subtract the frames filled initially.
- **Virtual memory located on / besides RAM / swap space exists in:** hard disk.
- **What is a page fault, when does it occur:** the page-fault definition and 5 steps.
- **Define/explain virtual memory, why needed, working:** definition, why needed list, how it works.
- **Physical vs virtual memory, advantages/disadvantages:** comparison table plus the lists.
- **Thrashing (definition, how it occurs in demand paging, impact on CPU):** the cause/vicious-circle/effect paragraphs and the graph; give the remedies.
- **Paging and thrashing definitions:** paging (pages/frames) and thrashing.
- **Virtual memory and cache memory short note:** both parts above.

*Source (GfG): Virtual Memory in Operating System, Page Replacement Algorithms in Operating Systems, Belady's Anomaly in Page Replacement Algorithms, Techniques to handle Thrashing — https://www.geeksforgeeks.org/operating-systems/virtual-memory-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/page-replacement-algorithms-in-operating-systems/, https://www.geeksforgeeks.org/operating-systems/beladys-anomaly-in-page-replacement-algorithms/, https://www.geeksforgeeks.org/operating-systems/techniques-to-handle-thrashing/. Cache note, EAT numeric example and the 15/12/9 counts: (not from GfG, computed by stepping through)*

**Previous MCQ questions:**
- **Which of the following page replacement algorithms suffers from Belady’s anomaly?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*
- **What is the relationship between Paging and Virtual memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **Consider a virtual memory system with FIFO page replacement policy. For an arbitrary page access pattern, increasing the number of page frames in main memory will–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **Applying the LRU page replacement to the reference string 1 2 4 5 2 1 2 4. The main memory can accommodate pages and it already has pages and 2. Pape I came in before page 2 How many page faults will court?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*
- **Consider a virtual memory system where three pages are allocated for real memory. If the page replacement algorithm used is FIFO, how many page replacements take place for the access sequence: 1, 3, 2, 1, 4, 5, 2, 3, 4, 5?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*
- **Virtual memory located on:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*
- **Virtually memory হিসেবে RAM এর পাশাপাশি কোনটি ব্যবহার হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Memory management scheme by which a computer stores and retrieves data from secondary storage for use in main memory is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*
- **Swap space exists in ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*
- **A page fault occurs ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **What is Thrashing? How does it impact CPU performance and system efficiency?** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 228]]*
- **Consider the following page reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Assuming a system with 3 page frames initially empty, calculate the number of page faults using the following page replacement algorithms: (i) FIFO (First-In, First-Out), (ii) LRU (Least Recently Used), and (iii) Optimal Page Replacement.** *[BSCCPL AME 21-08-2026 (BUET)]*
- **Explain the concept of thrashing in an operating system, describing how it occurs in a demand-paged virtual memory system and how it impacts CPU utilization and overall system performance.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1422 (ET: E-Zone)]*
- **a) Write about notes on i) Virtual memory, and ii) Cache memory.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1343 (ET: N/A)]*
- **Consider a reference string 4,7,6,1,2,7,2 the number of frames in the memory is 3. Using page Replacement Algorithm (LRU), find the number of page fault.** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 391 (ET: BUET)]*
- **Why virtual memory needed?** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 477 (ET: N/A)]*
- **Consider page reference string 1, 3, 0, 3, 5, 6, 3 with 3 page frames. Find the number of page faults.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 493 (ET: N/A)]*
- **Difference between physical memory and virtual memory, also describe the advantages and disadvantages of virtual memory.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 553 (ET: BIBM)]*
- **(c) Define paging and trashing in the context of OS.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*
- **What is page fault in computing systems? What does it occur?** *[BICIC Assistant Programmer 2022 compact it 632 (ET: BUET)]*
- **Write short note on Virtual Memory and Cache memory.** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*
- **(ii) Virtual Memory এর প্রয়োজনীয়তা কি ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 786 (ET: N/A)]*
- **A system uses 3 page frames for storing process pages in main memory. It uses the Least Recently Used (LRU) page replacement policy. Assume that all the page frames are initially empty. What is the total number of page faults that will occur while processing the page reference string given below? 4, 7, 6, 1, 7, 6, 1, 2, 7, 2.** *[BPDB Assistant Engineer (CSE) 2021 compact it 817 (ET: BUET)]*
- **Briefly explain the concept of ‘Thrashing’ in terms of OS.** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 822 (ET: BUET)]*
- **(a) What do you mean by virtual memory?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 895 (ET: N/A)]*
- **A system uses 8 page frames to store process pages in main memory. It uses the minimum page replacement policy. Assume that all page frames are initially blank. 64 separate pages were inserted and then the pages were inserted in reverse order. How many pages will be miss?** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*
- **(খ) Virtual Memory বলতে কী বোঝায়? এর কার্যপদ্ধতি সংক্ষেপে বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1093 (ET: N/A)]*

---

## Memory Management & Paging (Paging Math)

### What is memory management?

**Memory management** is how the OS allocates, tracks and protects the RAM shared among many running processes.

Goals: let many processes live in RAM together (multiprogramming), protect one process from another, use RAM efficiently, and let programs run even if bigger than RAM (virtual memory).

Memory hierarchy (written: draw and explain):

```
        fastest, smallest, costliest
              [ Registers ]        inside CPU
              [ Cache (L1/L2/L3) ]
              [ Main memory RAM ]
              [ Secondary: SSD / HDD ]
              [ Tertiary: tape, optical ]
        slowest, largest, cheapest
```
Going down: capacity increases, cost per byte drops, speed drops.

Address types: **logical (virtual) address** is generated by the CPU; **physical address** is the real RAM location; the **MMU** (Memory Management Unit) converts one into the other.

### Allocation techniques

| Technique | Idea | Problem |
|---|---|---|
| Single contiguous | OS + one user process | No multiprogramming |
| Fixed partitions | RAM split into fixed-size parts | Internal fragmentation |
| Variable partitions | Partition created to fit each process | External fragmentation |
| Paging | Fixed-size pages in any free frames (non-contiguous) | Internal fragmentation (last page) |
| Segmentation | Variable-size logical segments (non-contiguous) | External fragmentation |
| Segmentation with paging | Segments divided into pages | More complex |

#### Placement algorithms for contiguous allocation

| Algorithm | Rule |
|---|---|
| First fit | First hole big enough |
| Best fit | Smallest hole that fits (least leftover) |
| Worst fit | Largest hole (biggest leftover) |
| Next fit | First fit, but start searching from the last allocation point |

**Worked example (Janata Bank question):** Jobs: J1 = 90k, J2 = 20k, J3 = 50k, J4 = 200k. Blocks: B1 = 50k, B2 = 100k, B3 = 90k, B4 = 200k, B5 = 50k.

| Job | First fit | Best fit | Worst fit |
|---|---|---|---|
| J1 90k | B2 (10k left) | B3 (0 left) | B4 (110k left) |
| J2 20k | B1 (30k left) | B1 (30k left) | B4 (90k left) |
| J3 50k | B3 (40k left) | B5 (0 left) | B2 (50k left) |
| J4 200k | B4 (0 left) | B4 (0 left) | **cannot be placed** (largest free hole is 90k) |

Result: first fit and best fit place all 4 jobs; worst fit fails for J4. Best fit leaves the least wasted space here.

### Fragmentation

```
Internal fragmentation  : wasted space INSIDE an allocated block (e.g. a
                           process needs 1.2 pages but is given 2 whole ones
                           — 0.8 of a page is wasted but unusable by anyone else)
External fragmentation   : wasted space BETWEEN allocated blocks — free
                           memory exists in total, but it's too scattered/
                           small in any one piece to satisfy a new request
```

| Point | Internal | External |
|---|---|---|
| Where | Inside an allocated block | Between blocks |
| Cause | Fixed-size blocks / paging | Variable-size blocks / segmentation |
| Cure | Smaller pages, variable partitions | **Compaction**, paging |
| Example | 10 KB process in a 12 KB partition wastes 2 KB | Holes 5K+6K+4K free, but a 10K process cannot fit |

### Paging

Divides a process's **logical (virtual) address space** into fixed-size **pages**, and physical RAM into equal-sized **frames**. A **page table** maps each page to whichever frame currently holds it. Page size = frame size.
```
Logical address = Page Number + Offset

Number of pages = logical address space / page size
Offset bits      = log2(page size)
Page number bits = total address bits - offset bits
```

Steps of address translation:
1. CPU produces logical address (p, d).
2. Use p as an index in the page table -> frame number f (check the valid bit).
3. Physical address = (f, d): the offset d stays the same.
4. If the page is not in memory -> page fault (load it from disk).

![Paging in an operating system: the logical address generated by the CPU is split into a page number and an offset; the page number indexes the page table to find the frame number, which is combined with the offset to form the physical address in main memory](../images/paging-working.webp)

*Follow the address through the picture. The CPU produces a **logical address** which is split in two: the **page number (p)** and the **offset (d)**. The page number is used as an **index into the page table**, which returns the **frame number (f)**. The physical address is then simply **frame number + the same offset**, because **pages and frames are the same size**, so the offset never changes. Two consequences worth remembering: paging removes **external fragmentation** entirely (any free frame will do, pages need not be contiguous) but creates **internal fragmentation** in the last page of each process. The cost is that **every memory access now needs two** — one to read the page table, one for the data — which is why a cache called the **TLB (Translation Lookaside Buffer)** exists. (Diagram: GeeksforGeeks, "Paging in Operating System".)*
The page table's whole job is this one lookup — translating the page number a process thinks it's using into the real frame number where that data actually lives in RAM.

**Page table** (one per process): one entry per page; each entry has the frame number plus control bits (valid/invalid, protection, dirty, reference). Example: page 0 -> frame 5, page 1 -> frame 2, page 2 -> frame 7. Page table is kept in main memory; the **TLB** (Translation Lookaside Buffer) is a small fast cache of recent page-table entries. Without TLB every access takes 2 memory reads (page table + data): EAT = m + m = 2m.

TLB effective access time: EAT = h x (t + m) + (1 - h) x (t + 2m) where h = hit ratio, t = TLB time, m = memory time.

The OS also keeps a **frame table** that records how many frames exist, which are allocated and which are free (answer to "to keep track of how many frames have been allocated, how many are there, and how many are available").

Logical memory is broken into blocks of the same size called **pages** (physical memory into **frames**).

**Demand paging:** load a page only when it is needed (first reference causes a page fault). Saves memory and I/O; pure demand paging starts with no pages in memory.

### Worked examples (calculation styles)

#### Example 1: 16-bit logical address, page size 1 KB
```
16-bit logical address, page size 1 KB (2^10 bytes)

Logical address space = 2^16 bytes
Number of pages = 2^16 / 2^10 = 2^6 = 64 pages

Offset bits      = log2(2^10) = 10 bits
Page number bits = 16 - 10 = 6 bits     (check: 2^6 = 64 pages, matches)
```

#### Example 2: 512 pages, 2 KB page size, 128 frames
- Offset bits = log2(2 KB) = log2(2^11) = 11.
- Logical address bits = log2(512) + 11 = 9 + 11 = **20 bits** (logical space = 1 MB).
- Physical address bits = log2(128) + 11 = 7 + 11 = **18 bits** (physical memory = 256 KB).
- Page table has 512 entries; each entry needs at least 7 bits for the frame number.

#### Example 3: total pages for 32-bit address space, 4 KB pages
Page size 4 KB = 2^12. Pages = 2^32 / 2^12 = 2^20 = **1,048,576 pages**. Offset = 12 bits, page number = 20 bits.

#### Example 4: TLB tag size
32-bit virtual address, 4 KB pages, TLB with 128 entries, 4-way set associative.
- Offset = 12 bits -> virtual page number = 32 - 12 = 20 bits.
- Number of sets = 128 / 4 = 32 = 2^5 -> index = 5 bits.
- Tag = 20 - 5 = **15 bits**.

#### Example 5: effective access time with page table in memory
m = 100 ns. Without TLB: 100 + 100 = 200 ns. With TLB (t = 10 ns), hit ratio 90%: EAT = 0.9 x (10+100) + 0.1 x (10+200) = 99 + 21 = **120 ns**.

**Why page sizes are always a power of 2:** an address then splits into page number and offset just by slicing bits (high bits = page, low bits = offset), with no division or modulus; hardware stays simple and fast, and the page count is exact.

### Segmentation

Divides a program into **variable-size, logical** chunks — code, data, stack, each matching a natural unit of the program — rather than fixed-size pages.

- Logical address = (segment number s, offset d).
- **Segment table** entry = **base** (start address) + **limit** (size). Physical address = base + offset, but only if offset < limit; otherwise a **segmentation fault / trap**.
- Advantages: matches the programmer's view, no internal fragmentation, easy sharing/protection per segment.
- Disadvantages: external fragmentation, variable-size management, harder than paging.

| Point | Paging | Segmentation |
|---|---|---|
| Block size | Fixed | Variable |
| Decided by | Hardware (fixed size) | The programmer/compiler (logical units) |
| Matches program structure | No | Yes |
| Fragmentation | Internal (wasted space inside the last page) | External (gaps between segments) |
| Address form | Page number + offset | Segment number + offset |
| Table | Page table | Segment table (base + limit) |
| Visible to user | No | Yes |
| Speed | Faster | Slower |

### Swapping

Moving an entire process **out** of main memory to disk (and back in later) to free up RAM for other processes — a coarser-grained relative of paging.

- Swap out: a low-priority or blocked process goes to the **backing store**; swap in: it is brought back when needed.
- Done by the **swapper** (the medium-term scheduler). Used when RAM is full, to raise the degree of multiprogramming, and in priority scheduling (roll out lower priority, roll in higher).
- Cost: disk transfer is slow.

Difference swapping vs paging: swapping moves a whole process; paging moves individual pages.

### Common exam traps & quick MCQ facts

- Pages = logical blocks; frames = physical blocks; same size.
- Paging: internal fragmentation only. Segmentation: external fragmentation only (classic answer).
- Compaction removes external fragmentation.
- Best fit = smallest sufficient hole; worst fit = largest hole.
- Page size is a power of 2 (cheap bit-slicing).
- Offset bits = log2(page size); page-number bits = address bits - offset bits.
- Number of pages = logical address space / page size.
- Segment table has base and limit; page table has frame numbers.
- TLB = cache for page-table entries; reduces the 2-access penalty.
- Frame table tracks which frames are free/allocated.
- The swapper swaps processes in and out.
- Demand paging = lazy loading of pages.
- Logical (CPU) address vs physical (RAM) address; MMU converts.

### How to answer the previous questions

- **Page/address calculation (16-bit, 1 KB; 512 pages 2 KB 128 frames; 32-bit with 4 KB; CS specification questions):** write the formulas, compute offset bits, page-number bits, number of pages/frames, as in Examples 1-3. For a TLB tag question follow Example 4.
- **Paging vs segmentation:** the comparison table (6-8 rows).
- **Swapping + internal vs external fragmentation:** swapping section, fragmentation table with one numerical example each.
- **Memory hierarchy with diagram:** the hierarchy diagram plus the speed/cost trend.
- **Demand paging:** definition above plus page-fault idea.
- **First/best/worst fit job allocation (Janata Bank):** use the table above and state which fits best.
- **Page table with example:** the page 0 -> frame 5 example and the translation steps.
- **Why page sizes are powers of 2:** bit slicing answer.
- **"The ____ swaps process in and out":** swapper.
- **Frames allocated/available tracking:** frame table.

*Source (GfG): Paging in Operating Systems, Memory Management in Operating System, Segmentation in Operating System, Paging vs. Segmentation — https://www.geeksforgeeks.org/operating-systems/paging-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/memory-management-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/segmentation-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/difference-between-paging-and-segmentation/. Memory hierarchy sketch, TLB EAT formula and numeric examples: (not from GfG)*

**Previous MCQ questions:**
- **To keep track of how many frames have been allocated, how many are there, and how many are available, operating system maintain a—** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*
- **Logical Memory is broken into blocks of the same size called-** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*
- **A CPU generates 32-bit virtual addresses. The page size is 4 KB. The processor has a translation look-aside buffer (TLB) which can hold a total of 128 page table entries and is 4-way set associative. The minimum size of the TLB tag is:** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*

**Previous Written questions:**
- **A system uses 16 bit logical address and a page size of 1 KB.**
- **Consider a logical address space of 512 pages, each of 2-KB page size, mapped onto a physical memory containing 128 frames.**
- **(a) Consider a computer system with the following specifications:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1351 (ET: N/A)]*
- **Compare “Paging” and “Segmentation” memory management technique?** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*
- **The __________ swaps process in and out of the memory.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Difference between Paging and Segmentation.** *[BTCL - JAM ( Technical) 05.04.2024 compact it 383 (ET: BUET)]*
- **(ক) Swapping কী? Internal এবং External Fragmentation এর মধ্যে পার্থক্য লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 414 (ET: N/A)]*
- **Find out total number of pages, when page size 4KB and address space 32 bit.** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 588 (ET: BUET)]*
- **(ক) Paging এবং Segmentation এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 609 (ET: N/A)]*
- **(খ) Operating System-এর Memory hierarchy সচিত্র বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 611 (ET: N/A)]*
- **(খ) Internal এবং External fragmentation এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*
- **(a) What is demand paging?** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 821 (ET: BUET)]*
- **In the given example, let us assume the jobs and the memory requirements as the following: Job1=90k, Job2=20k, Job3=50k, Job4=200k. Let the free pace memory allocation blocks are: Block1=50k, Block2=100k, Block3=90k, Block4=200k, Block5=50k.** *[Janata Bank Assistant System Administrator 2021 compact it 939-940 (ET: N/A)]*
- **(ক) অপারেটিং সিস্টেম এর ক্ষেত্রে Swapping কী? কোন ক্ষেত্রে এটি ব্যবহৃত হয় লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094 (ET: N/A)]*
- **(a) What do you mean by page table for memory management? Explain with example.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1129 (ET: N/A)]*
- **Why page are sizes always powers of 2?** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*
- **(a) Consider a computer system with the following specifications: 2+2=4** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 72]]*

---

## Linux/Unix Commands & Shell Administration

Linux/Unix command questions are the single biggest slice of this bank's OS chapter, and the most practical: they ask you to *write* the exact command for a task, not just describe it.

### Basics you must know first
- **Linux** is a free, open-source, Unix-like operating system. Everything is controlled by typing **commands** in a **terminal**.
- General command shape: `command [options] [arguments]` → e.g. `ls -l /home` (command `ls`, option `-l`, argument `/home`).
- Options usually start with `-` (short, `-a`) or `--` (long, `--all`); several short options can be joined: `ls -la` = `ls -l -a`.
- Linux is **case-sensitive**: `File.txt` and `file.txt` are two different files.
- Special path symbols:
| Symbol | Meaning | Example |
|---|---|---|
| `/` | Root directory (top of the tree) | `cd /` |
| `~` | Your home directory (e.g. `/home/rahim`) | `cd ~` |
| `.` | Current directory | `./script.sh` |
| `..` | Parent directory | `cd ..` |
| `*` | Wildcard — any characters | `ls *.txt` |
| `\|` | Pipe — output of left command goes into right command | `ls \| wc -l` |
| `>` / `>>` | Redirect output to a file (overwrite / append) | `ls > list.txt` |

### Absolute vs relative path (EGCB question)
- **Absolute path** starts with `/` — it is measured from the root, so it works from anywhere: `cd /user/desk/home`.
- **Relative path** has no leading `/` — it is measured from where you are now: `cd usr/desk/home` goes into `usr` **inside the current directory**.
- `cd` alone (no argument) → goes to your **home directory**.
| Command | Meaning |
|---|---|
| `cd` | Go to home directory (`~`) |
| `cd usr/desk/home` | Relative: `./usr/desk/home` under the current directory |
| `cd /user/desk/home` | Absolute: start from root `/` |

### File and directory commands

```
ls           list files                    ls -la     list ALL (incl. hidden), long format
pwd          print working directory       cd <dir>   change directory
mkdir <dir>  make a new directory          rmdir      remove an EMPTY directory
cp <a> <b>   copy a file/folder            cp -r      copy a folder AND its contents
mv <a> <b>   move OR rename                rm <f>     remove (delete) a file
rm -r <dir>  remove a folder recursively   ln -s      create a symbolic link
```
More you will need (GfG cheat sheet):
```
touch f.txt          create an empty file (or update its timestamp)
cat > f.txt          create a file and type content; Ctrl+D to save
echo "hi" > f.txt    create a file containing "hi"
mkdir -p a/b/c       make nested folders in one go (parents too)
ls -a                show hidden files (names starting with a dot)
ls -lh               long listing with human-readable sizes (K, M, G)
rm -rf dir           force-remove a folder and everything inside (careful!)
find / -name f.txt   search for a file by name starting from /
locate f.txt         fast search using a prebuilt database
```
- **Hidden file** = a name that starts with `.` (e.g. `.bashrc`); plain `ls` does not show it, `ls -a` does.
- **Rename** a file = **move** it to a new name: `mv myFile DPDC2.txt` (there is no separate rename command in basic Linux).
- `rmdir` deletes only an **empty** folder; for a folder with files use `rm -r`.
- **Links**: `ln -s target linkname` makes a **symbolic (soft) link** — a shortcut; `ln target linkname` makes a **hard link** — another name for the same inode (not from GfG).

### Viewing and searching file content

```
cat <f>          print the whole file
head -n 10 <f>    first 10 lines            tail -n 10 <f>   last 10 lines
tail -f <f>       keep showing NEW lines as a log file grows (continuously updating)
grep "text" <f>   search for a pattern inside a file
wc <f>            word/line/character count -> wc -lw counts lines AND words
```
| `wc` option | Counts |
|---|---|
| `-l` | lines |
| `-w` | words |
| `-c` | bytes (characters for plain ASCII) |
| `-m` | characters |
| `grep` option | Meaning |
|---|---|
| `-i` | ignore case |
| `-n` | show line numbers |
| `-r` | search recursively in folders |
| `-v` | show lines that do **not** match |
| `-c` | count matching lines |
- `less f` / `more f` — view a long file page by page.
- `sed -n '10,15p' f` — print only lines 10 to 15 (not from GfG).
- `sort`, `uniq`, `cut`, `awk`, `tr` — text processing tools (GfG list).

### Permissions and ownership

```
chmod <mode> <f>    change permission -   chmod 755 file    (owner rwx, group/others r-x)
                                            chmod a+rx file   (add read+execute for ALL)
chown user:group <f>  change owner and group
```
```
Permission string:  -rwxr-xr--
                       ^ owner  ^ group  ^ others
                       r=read w=write x=execute
```
- The **three user categories** on a Linux file are **owner, group, and others** (everyone else).
- First character of `ls -l` output: `-` = regular file, `d` = directory, `l` = symbolic link.

#### Octal (number) mode — GfG
- **r = 4, w = 2, x = 1**; add them per category. rwx = 7, rw- = 6, r-x = 5, r-- = 4, --- = 0.
| Mode | Owner | Group | Others | Typical use (GfG) |
|---|---|---|---|---|
| 777 | rwx | rwx | rwx | Everyone can read, write, execute |
| 755 | rwx | r-x | r-x | Common: everyone runs, owner edits |
| 750 | rwx | r-x | --- | Team-only executable |
| 744 | rwx | r-- | r-- | Owner edits/runs; others read |
| 700 | rwx | --- | --- | Private (only owner) |
| 644 | rw- | r-- | r-- | Normal text file |
| 444 | r-- | r-- | r-- | Read-only for all |

#### Symbolic mode
- Who: `u` (user/owner), `g` (group), `o` (others), `a` (all). Action: `+` add, `-` remove, `=` set exactly.
- `chmod u+x s.sh` (owner may execute), `chmod go-rwx f` (remove all rights from group and others), `chmod a=r f` (everyone read-only).
- `-R` = **recursive**: apply to a folder and **everything inside it**.

#### Worked example 1 — permission questions from this bank
| Task | Command |
|---|---|
| Make all files and sub-directories in `progs` executable by all users | `chmod -R a+x progs` |
| Give everyone read, write, execute on `apscl.txt` | `chmod 777 apscl.txt` (or `chmod a+rwx apscl.txt`) |
| Revoke permission from everyone **except** the owner on `jdcl.txt` | `chmod go-rwx jdcl.txt` (or `chmod 700 jdcl.txt`) |
| Make folder `A` with read permission only | `mkdir A && chmod 444 A` (or `chmod a=r A`) |
| Change owner and group | `chown rahim:staff file` ; group only: `chgrp staff file` |
- Calculation check: `chmod 754 f` → 7 = rwx (owner), 5 = r-x (group), 4 = r-- (others) → `-rwxr-xr--`.

### Users, groups and passwords
```
useradd rahim        create a new user          passwd rahim   set/change his password
userdel rahim        delete a user              whoami         show current user name
groupadd team1       create a group             usermod -aG team1 rahim   add user to group
groups rahim         show groups of a user      su - / sudo cmd   act as root
```
- `adduser` is a friendlier interactive script on Debian/Ubuntu (not from GfG).
- **Groups** let several users share the same rights: USER150 and USER153 in one group, USER151 and USER152 in another → **two groups** were created.
- **Where passwords live** (GfG): `/etc/passwd` holds user info with an `x` in the password field; the real **hashed (encrypted) passwords are stored in `/etc/shadow`**, readable only by **root**. A `!` or `*` in that field means a **locked** account.
- `/etc/group` holds group definitions (not from GfG).

### Process, network and system info commands

```
ps            list running processes        top / htop   live CPU/memory/process view
kill <pid>    stop a process by its ID       df -h        disk usage, human-readable
free -h       show RAM and swap usage        du -sh <dir> size of a directory
ifconfig / ip addr   show the IP address     ping <host>  test network connectivity
traceroute <host>    show the path packets take to reach a site
netstat / ss   show active network connections
```
| Task | Command |
|---|---|
| Check whether a website/host is reachable | `ping www.titasgas.org.bd` (Ctrl+C to stop; `ping -c 4 host` sends 4 packets) |
| Show IP address | `ip addr` or `ifconfig` (Windows: `ipconfig`) |
| Path that data travels to a site | `traceroute www.bicic.gov.bd` (Windows: `tracert`) |
| Remote login securely | `ssh user@192.168.1.10` |
| Copy file to another machine | `scp f.txt user@host:/tmp` |
| Download a file | `wget URL` or `curl -O URL` |
| Disk space human readable | `df -h` |
| Page size of memory | `getconf PAGESIZE` (usually 4096 bytes) (not from GfG) |
| Kernel / OS info | `uname -a` |
| Kill by force | `kill -9 PID` |
- Windows NT question: to check whether IP information has been assigned, use **`ipconfig`** (`ipconfig /all` for full details).

### Printing (BPSC question)
- `lp file.txt` (System V) or `lpr file.txt` (BSD) sends a file to the printer; `lpq` shows the print queue; `lprm` removes a job (not from GfG).

### Command history
```bash
history                 # list recently used commands with numbers
history | grep ssh      # find previous commands that contained "ssh"
!45                     # run command number 45 again
```
- Ctrl+R also searches history interactively (GfG shortcut list).

### Scheduling and shell scripting

```
crontab -e     edit a user's scheduled ("cron") jobs, to run a command at fixed
               times/intervals
at             run a command ONCE at a specified future time
```
- A job that runs **periodically** at fixed times = a **cron job**; the daemon is **cron**, the table is **crontab**.
- Crontab line = **5 time fields + command** (GfG): `MIN HOUR DOM MON DOW CMD`.
| Field | Range |
|---|---|
| Minute | 0-59 |
| Hour | 0-23 |
| Day of month | 1-31 |
| Month | 1-12 |
| Day of week | 0-7 (0 and 7 = Sunday) |
```
30 08 10 06 * /home/u/backup.sh     # 10 June, 08:30
*/10 * * * *  /home/u/check.sh      # every 10 minutes
00 09-18 * * 1-5 /home/u/job.sh     # every hour 9 AM-6 PM, Monday-Friday
```
- `crontab -l` list jobs, `crontab -r` remove all jobs, `@daily`/`@reboot` shortcuts (GfG).
- `at 10:30 PM` → type the command → Ctrl+D: runs **once** (not from GfG). Use **`at`** when the question says "at a specified time (once)", **`cron`** when it says "periodically".

```bash
#!/bin/bash
# a simple loop script - adds a line to the top of every .txt file
for f in *.txt; do
    { echo "This is my file"; cat "$f"; } > temp && mv temp "$f"
done
```
- Line 1 `#!/bin/bash` (shebang) — run with bash. Line 3 loops over every `.txt` file. Line 4 prints the new line, then the old content, into `temp`, and then renames `temp` back over the original → old content now starts from line 2.
- Pattern script (MRA question type):
```bash
#!/bin/bash
for i in 1 2 3 4 5; do        # rows
    for ((j=1; j<=i; j++)); do # columns
        echo -n "* "
    done
    echo                       # new line
done
```
Output:
```
*
* *
* * *
* * * *
* * * * *
```

### Boot, run levels and system files
- After the kernel loads, **init** (process ID 1) starts. It reads **`/etc/inittab`** to find the **default run level** (GfG). Modern systemd systems use `systemctl get-default` instead.
| Run level | Meaning (GfG) |
|---|---|
| 0 | Halt (shutdown) |
| 1 | Single-user mode (maintenance) |
| 2 | Multi-user, no networking |
| 3 | Multi-user with networking (text mode) |
| 4 | User-definable |
| 5 | Multi-user with GUI (X11) |
| 6 | Reboot |
- Change run level: `init 3` or `telinit 3`.
- Login prompt / pre-login message is in **`/etc/issue`**; message after login is in **`/etc/motd`** (not from GfG).

### Inode and maximum file size (Sonali Bank MCQ)
- An **inode** stores a file's metadata — owner UID/GID, size, type, permissions, timestamps and **pointers to data blocks** — but **not the file name** (GfG).
- Typical inode: **12 direct** pointers + 1 **single indirect** + 1 **double indirect** + 1 **triple indirect** (GfG).
- Pointers per block = **block size ÷ pointer size** (GfG formula).
- **Max file size = (direct + P + P² + P³) × block size**, where P = pointers per block.

#### Worked example 2 — block 4 KB, pointer 4 bytes
- P = 4096 ÷ 4 = **1024** pointers per block.
- Direct: 12 × 4 KB = 48 KB.
- Single: 1024 × 4 KB = 4 MB.
- Double: 1024² × 4 KB = 4 GB.
- Triple: 1024³ × 4 KB = **4 TB**.
- Total ≈ 4 TB + 4 GB + 4 MB + 48 KB ≈ **4 TB** (with only 12 direct + single + double, GfG GATE answer = about **4 GB**).

### Combining commands with pipes — written-question solutions
| Question | Command |
|---|---|
| Characters and words in the first 10 lines of `wasacustomers.txt` | `head -n 10 wasacustomers.txt \| wc -mw` |
| Last 10 lines of a log that keeps updating | `tail -f /var/log/syslog` (or `tail -n 10 -f file`) |
| Total number of lines of all `.c` and `.h` files | `wc -l *.c *.h` (last line shows total) or `cat *.c *.h \| wc -l` |
| List home dir with details and human sizes, show only lines 10-15 | `cd ~ && ls -lh \| head -n 15 \| tail -n 6` |
| Show all files incl. hidden in home | `ls -a ~` (or `ls -la ~`) |
| Search a string in a file | `grep "error" app.log` |
| Search starting from a specific line (e.g. line 20) | `tail -n +20 f.txt \| grep "word"` |
| Make directory `PSC` | `mkdir PSC` |
| Copy a directory with all contents into `/home/admin` | `cp -r dir /home/admin` |
| Copy folder `A` into sibling folder `P` | `cp -r A/* P/` (or `cp -r A P/`) |
| Create folder inside a sub-directory | `mkdir -p parent/child/newfolder` |
| Create link `SGFL-Link` to `SGFL` in home | `ln -s ~/SGFL ~/SGFL-Link` |
| Create file `apscl.txt`; read first 7 lines; delete | `touch apscl.txt` ; `head -n 7 apscl.txt` ; `rm apscl.txt` |
| Create files (ways) | `touch f`, `cat > f`, `echo "x" > f`, `vi f` / `nano f` |
| Rename `myFile` to `DPDC2.txt` | `mv myFile DPDC2.txt` |
| Remove folder | `rm -r foldername` (empty: `rmdir foldername`) |
| Move a file | `mv a.txt /tmp/` |

### What bash and the kernel each are

```
Kernel  : the CORE of the OS - talks directly to the hardware, manages
          processes/memory/devices
Shell   : the PROGRAM that reads what you type and asks the kernel to do it
          (bash is the most common Linux shell)
```
- The **shell is a user-facing interpreter on top of the kernel** — it is *not* the kernel itself, and a system can have several different shells (bash, zsh, sh) all talking to the same one kernel.
- **bash** = **Bourne Again SHell**, the GNU replacement for the original Bourne shell (`sh`); default shell on most Linux distributions (not from GfG).

![System call diagram showing a user program in user mode making a request that traps into kernel mode, where the operating system executes the service and then returns the result to the user program](../images/system-call.webp)

*The key event here is the **mode switch**. A user program runs in **user mode** and cannot touch hardware; when it needs a service it issues a **system call**, which causes a **trap** — a software interrupt — and the CPU switches to **kernel mode** to run the handler. When the kernel finishes it switches back and returns the result. A **hardware interrupt (IRQ)** works the same way but is triggered **externally by a device** rather than by the program: the CPU **saves its state**, looks up the **interrupt vector table** to find the right **ISR (Interrupt Service Routine)**, runs it, then restores the state and resumes exactly where it left off. The three causes of a switch into the kernel are worth naming: **interrupt** (device), **trap/system call** (deliberate request) and **exception** (an error such as divide-by-zero). The main system-call categories are **process control, file management, device management, information maintenance and communication**. (Diagram: GeeksforGeeks, "Introduction of System Call".)*
The shell is the middleman: it turns what you type into the low-level requests the kernel actually understands.

### Common exam traps & quick MCQ facts
- Periodic scheduled job = **cron job**; one-time job = **`at`**.
- Hashed passwords → **`/etc/shadow`**; user list → **`/etc/passwd`**.
- `rm` removes files; `rmdir` only empty folders; `rm -r` folders with content.
- `mv` both **moves** and **renames**.
- `ls -a` shows hidden files; `ls -l` long format; `ls -lh` human sizes.
- `chmod 777` = rwx for all; r=4, w=2, x=1.
- `-R` (capital) = recursive for chmod/chown; `-r` for cp/rm.
- `tail -f` follows a growing file.
- `traceroute` (Linux) = `tracert` (Windows); `ifconfig`/`ip addr` (Linux) = `ipconfig` (Windows).
- Three permission classes: **owner (user), group, others**.
- init reads **`/etc/inittab`** for the default run level; run level 6 = reboot, 0 = halt.
- Pointers per block = block size / pointer size.
- **bash = Bourne Again SHell**; the kernel is not the shell.
- A wrong-syntax MCQ usually hides a missing argument or wrong option order, e.g. `cp file` (no destination) or `chmod file 755` (mode must come first).

### How to answer the previous questions
- **"Write a Linux command for X"** (most written questions) → find X in the solution tables above (file, permission, network, pipes); always write the full command with the real file name from the question.
- **Permission questions** (progs, jdcl.txt, apscl.txt, folder A, "ownership and group") → worked example 1 + octal table; mention owner/group/others.
- **Cron / scheduled job / at** → scheduling section: periodic = cron (`crontab -e`, 5 fields), once = `at`.
- **Passwords stored / login prompt file / init default run level** → `/etc/shadow`, `/etc/issue`, `/etc/inittab`.
- **Max file size with block size and pointer size** → worked example 2 (P = block/pointer, sum of direct + P + P² + P³).
- **Groups question (USER150…)** → two **groups** created.
- **cd difference** → absolute vs relative table.
- **history + grep** → `history | grep word`.
- **Shell script (add line at top, pattern)** → the two scripts with line-by-line notes.
- **ls, grep, ssh with example / define bash** → command tables + bash definition.
- **Print command** → `lp` / `lpr`; **IP/connectivity** → `ip addr`, `ping`; **Windows NT IP** → `ipconfig`.
- **User creation** → `useradd name` then `passwd name`.

*Source (GfG): Linux Commands Cheat Sheet: Beginner to Advanced, Basic Linux Commands, chmod command in Linux, Crontab in Linux with Examples, Inode in Operating System, Understanding the /etc/passwd File, Run Levels in Linux — https://www.geeksforgeeks.org/linux-unix/linux-commands-cheat-sheet/, https://www.geeksforgeeks.org/linux-unix/basic-linux-commands/, https://www.geeksforgeeks.org/linux-unix/chmod-command-linux/, https://www.geeksforgeeks.org/linux-unix/crontab-in-linux-with-examples/, https://www.geeksforgeeks.org/operating-systems/inode-in-operating-system/, https://www.geeksforgeeks.org/linux-unix/understanding-the-etc-passwd-file/, https://www.geeksforgeeks.org/run-levels-linux/ (last two summarised from search results)*

**Previous MCQ questions:**
- **A job which is schedule to run periodically at fixed times or intervals is known as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 99 (ET: N/A)]*
- **User passwords in Linux are stored as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*
- **Which of the following Linux command has incorrect syntax?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*
- **What is the maximum size of a file allowed in Linux with the following data Block Size = 4KB, inode data pointer size = 4 byte?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*
- **Which UNIX/Linux command is used to make all files and sub-directories in the directory "progs" executable by all users?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
- **USER150, USER153 can do certain tasks and USER151, USER152 can also do certain tasks as depicted in the picture. For this reason, two ________ have been created.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 179 (ET: N/A)]*
- **In UNIX, the login prompt can be changed by changing the content of the file-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **Which of the following UNIX commands allows scheduling a program to be executed at specifies time?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **What command is used to remove files UNIX?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*
- **You need to determine whether IP information has been assigned to your Windows NT. Which utility should you use?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*

**Previous Written questions:**
- **Write Linux command:** *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 compact it 1331 (ET: BUET)]*
- **Write a Linux command to count the total number of characters and words from the first 10 lines of a file named "wasacustomers.txt".** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1437 (ET: BUET)]*
- **Linux command:** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1361 (ET: BUET)], [GTCL Assistant Engineer (CSE) 2022 compact it 685 (ET: BUET)], [PGCB Sub-Assistant Engineer (CSE) 2020 compact it 1046 (ET: BUET)]*
- **Write Linux command:** *[BCIC Assistant Programmer 14.02.2025 compact it 1324 (ET: BUET)]*
- **ফাইল Rename করার Linux কমান্ড কি?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Which file is need by init to get the default run level?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **Show last 10 lines of log file which is continuously updating in Linux command?** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 417 (ET: BUET)]*
- **Linux Command in ownership and group permission.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 567 (ET: N/A)]*
- **UNIX command with example: File move, Change Directory and search from a specific line.** *[NPCBL Executive Trainee (Software) 26.05.2023 compact it 500 (ET: IBA)]*
- **Write appropriate linux command:**
- **Write Linux command to find out the following question:** *[BTCL Assistant Manager (Technical) 2023 compact it 592 (ET: BUET)]*
- **Write down the names of the three users who can access a file on directory on Linux.** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 447 (ET: BUET)]*
- **You need to find the total number of linux of the .c and .h file in the current directory formulas the linux commands to display this......... (Approximate)** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 448 (ET: BUET)]*
- **Find the possible path to know how data on the internet treavels from your mechine to the site www.bicic.gov.bd. Write down the necessary command to accomplish this.** *[BICIC Assistant Programmer 2022 compact it 633 (ET: BUET)]*
- **You want to run some specific commands at some price schedules time. Which command will have to be used for this.** *[BICIC Assistant Programmer 2022 compact it 633 (ET: BUET)]*
- **Linux Command লিখ:** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
- **UNIX command (directory listing with hidden files).** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 662 (ET: N/A)]*
- **Difference between below 3 linux command: cd, cd usr/desk/home, cd/user/desk/home** *[EGCB Assistant Engineer (CSE) 2022 compact it 717 (ET: BUET)]*
- **Linux Command: Write down the linux command: All hidden flies, remove a file, permission of a file, search for a string.** *[Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)], [MGMCL Assistant Manager (ICT) 20.05.2022 compact it 651 (ET: BUET)]*
- **(b) Write Linux commands to: (i) Make a directory named PSC (ii) Copy a directory with all its Contents into a directory name/home/admin.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 799 (ET: N/A)]*
- **In Linux, History is a very useful command to show you all of the last commands that have been recently used. Grep is a Linux command-line tool used to search for a string of characters in a specified file. Write grep and history command to find previous commands in Linux.** *[BCC Assistant Programmer 12.02.2021 compact it 813 (ET: BUET)]*
- **Write down a shell script program that would add the line “This is my file” at the top of each file having the extention ‘txt’ in the current directory. Note that all the other contents of the .txt file(s) would remain unchanged and start from the second line.** *[BPDB Assistant Engineer (CSE) 2021 compact it 818 (ET: BUET)]*
- **Write the following UNIX command with example: (a) ls (b) grep (c) ssh** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 820 (ET: BUET)]*
- **(a) Check if the website of ‘TGTDCL’. (b) How to create folder in sub-directory?** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 823 (ET: BUET)]*
- **Write a Linux command to revoke permission from no user but owner from a file “jdcl.txt”.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 859 (ET: N/A)]*
- **Linux এর ক্ষেত্রে User Creation এর কমান্ড লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 866 (ET: BUET)]*
- **Write Linux command for following question: a) Create a file apscl.txt in current location. b) Given permission to all read write and execute to the file apscl.txt c) Read first 7 lines from apscl.txt file d) Delete the file apscl.txt** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 867-868 (ET: BUET)]*
- **How do you define bash?** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 875 (ET: BUET)]*
- **Linux Command: Write a code for listing home directory files with all details and human readable size got to Home directory, list directory files with 10-15 are display only 10^{\text{th}} to 15^{\text{th}} lines of words of them. Write the instructions in a way that they execute together and shows the result.** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 878 (ET: BUET)]*
- **(i) Linux command for showing all files including the hidden files inside the home directory.** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*
- **(ii) Linux command for showing page size, disk space in a human-readable format.** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*
- **A home directory called SGFL exists on your computer. Write a Linux command to create a link called “SGFL-Link” in the home directory.** *[SGFL Assistant General Engineer 2021 compact it 937 (ET: BUET)]*
- **Write Shell command which make a folder name ‘A’ with read permission access only.** *[Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*
- **Write Shell command which copy folder ‘A’ all information into folder ‘P’. Folder ‘A’ and folder ‘P’s parent folder is same.** *[Janata Bank Assistant System Administrator 2021 compact it 938-939 (ET: N/A)]*
- **৩. লিনাক্স এর প্রিন্ট কমান্ডটি লিখ?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **৬. ফোল্ডার রিমুভ করার জন্য নিচেরর কোনটি লিনাক্স কমান্ড হিসেবে ব্যবহৃত হয়?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **৭. ফাইল কপি করার জন্য লিনাক্স কমান্ড কোনটি?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **ফাইল কপি করার লিনাক্স/ইউনিক্স কমান্ড কি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*
- **২. নেটওয়ার্ক কানেক্টিভিটি টেস্ট করার জন্য লিনাক্স কমান্ড লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 946 (ET: BUET)]*
- **৩. IP Address বের করার জন্য লিনাক্স কমান্ড লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 946 (ET: BUET)]*
- **Write down Linux command: i. Display current directory folder and file. ii. Create a folder name “DPDC”. iii. Remove a file like as “DPDC2”. iv. A file name is “myFile”; Rename the file name to “DPDC2.txt”. v. Give permission to a file so that anyone can read, write and executive that file.** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975 (ET: BUET)]*
- **A bash shell script using for loop to give output of given pattern:** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1035 (ET: BUET)]*
- **Answer the following linux command:** *[DESCO Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*
- **Write Linux command: (i) File permission (ii) Remove file or folder (iii) Show IP address** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*
- **Linux এ file তৈরির জন্য কি কি Command ব্যবহৃত হয়? পূর্ণ Command লিখ।** *[NPCBL Junior Technical Engineer 2019 compact it 1149 (ET: BUET)]*
- **A question on Linux file permission commands:** *[BPDB Assistant Engineer (CSE) 2018 compact it 1214 (ET: N/A)]*
- **Linux Command:** *[BTCL Assistant Manager (Technical) 2017 compact it 1255-1256 (ET: N/A)]*
- **Answer the following Linux Command.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5\*8=40 [bitbox it book 386]]*

---

## Disk Scheduling Algorithms

Since this bank already tests file systems and disk I/O utilisation calculations, disk scheduling — how the OS orders competing requests to a mechanical hard disk's read/write head — is a natural, closely related topic. It is also called **I/O scheduling**.

### Why disk scheduling matters

A hard disk has platters divided into **tracks (cylinders)** and **sectors**. The arm must move to the right track before data can be read. The OS usually has many pending requests, and the **order** in which it serves them decides the total head movement.

**Disk access time = Seek time + Rotational latency + Transfer time**

| Part | Meaning |
|---|---|
| Seek time | Time to move the arm to the target track (the slowest part) |
| Rotational latency | Time for the wanted sector to rotate under the head (average = half a rotation) |
| Transfer time | Time to actually read/write the data |

**Goals**: minimise seek time, maximise throughput, keep response time low, be fair (no starvation).

Note: SSDs have no moving head, so these algorithms matter mainly for mechanical HDDs.

### The algorithms

```
FCFS  : serve requests in ARRIVAL order. Simple, fair, no starvation, but lots of
        useless back-and-forth movement.
SSTF  : Shortest Seek Time First - serve the request NEAREST the current head position.
        Low average seek; but far-away requests may STARVE and variance is high.
SCAN  : "elevator". Head moves in one direction serving requests, goes to the END of
        the disk, then reverses and serves on the way back.
C-SCAN: Circular SCAN. Serve in one direction only; at the end, JUMP back to the other
        end (no service on the return) and continue. More uniform waiting time.
LOOK  : like SCAN but go only as far as the LAST request in that direction, then reverse.
C-LOOK: like C-SCAN but go only to the last request, then jump to the first request
        at the other end.
```
Others: **LIFO** (newest first, good locality, can starve old requests), **RSS** (random), **N-Step SCAN** (queue split into groups of N, no starvation), **F-SCAN** (two queues: serve one while the other fills).

### Worked example (same data for all algorithms)

Head starts at **50**, disk tracks 0-199, requests in arrival order: **82, 170, 43, 140, 24, 16, 190**. Head moving toward higher numbers for the directional ones.

**FCFS** (with the request list 82,170,43,140,24,16,190):
```
50->82 = 32
82->170 = 88
170->43 = 127
43->140 = 97
140->24 = 116
24->16 = 8
16->190 = 174
Total = 642 tracks
```

**SSTF**: order 50 -> 43 -> 24 -> 16 -> 82 -> 140 -> 170 -> 190
```
7 + 19 + 8 + 66 + 58 + 30 + 20 = 208 tracks
```

**SCAN** (towards higher): 50 -> 82 -> 140 -> 170 -> 190 -> 199 (end) -> back 43 -> 24 -> 16
```
(199 - 50) + (199 - 16) = 149 + 183 = 332 tracks
```

**C-SCAN** (towards higher): go up to 199, jump to 0, then up to 43
```
(199 - 50) + (199 - 0) + (43 - 0) = 149 + 199 + 43 = 391 tracks
(The jump is counted here, as GfG does; some books do not count the return jump.)
```

**LOOK**: 50 up to 190, then back down to 16
```
(190 - 50) + (190 - 16) = 140 + 174 = 314 tracks
```

**C-LOOK**: 50 up to 190, jump to 16, then up to 43
```
(190 - 50) + (190 - 16) + (43 - 16) = 140 + 174 + 27 = 341 tracks
```

| Algorithm | Total movement | Starvation? |
|---|---|---|
| FCFS | 642 | No |
| SSTF | 208 (best here) | Yes |
| SCAN | 332 | No |
| C-SCAN | 391 | No |
| LOOK | 314 | No |
| C-LOOK | 341 | No |

**Second small example:** head at 53, requests 98, 183, 37, 122, 14, 124, 65, 67 (disk 0-199).
- FCFS: 45+85+146+85+108+110+59+2 = **640**.
- SSTF order 65, 67, 37, 14, 98, 122, 124, 183 = 12+2+30+23+84+24+2+59 = **236**.

### How to compute (steps)

1. Write the head position and the request list.
2. Decide the order of service (arrival, nearest, or sweep).
3. Sum the absolute differences of consecutive positions (include the end track 0 or max for SCAN/C-SCAN; stop at the last request for LOOK/C-LOOK).
4. Average seek = total / number of requests (if asked).

### Advantages and disadvantages

| Algorithm | Advantage | Disadvantage |
|---|---|---|
| FCFS | Fair, simple | Long seeks, poor performance |
| SSTF | Low average seek | Starvation, high variance |
| SCAN | High throughput, no starvation | Goes to disk end needlessly; middle tracks served more often |
| C-SCAN | Uniform wait time | Extra jump, wasted time at light load |
| LOOK / C-LOOK | No useless trip to the end | Slightly more complex; new requests may wait |

![SCAN disk scheduling diagram: the disk head starts at a track, sweeps in one direction servicing every request it passes until it reaches the end of the disk, then reverses and sweeps back servicing the remaining requests](../images/disk-scan.jpg)

***SCAN is the "elevator" algorithm** — the head sweeps to one end of the disk servicing every request it passes, then reverses and sweeps back, exactly like a lift that goes to the top floor before coming down. Compare the family. **FCFS** serves requests in arrival order, which causes wild head movement. **SSTF** always picks the nearest request, which is efficient but **starves** far-away requests. **SCAN** fixes starvation by guaranteeing every track is reached each sweep, but it travels all the way to the physical end even if no request is there — which is what **LOOK** corrects by turning around at the **last request** instead. **C-SCAN** and **C-LOOK** go one step further: after reaching the end they **jump straight back to the start without servicing on the return**, which gives a more **uniform wait time** for every track. (Diagram: GeeksforGeeks, "Disk Scheduling Algorithms".)*

### Common exam traps & quick MCQ facts

- Seek time is the **dominant** part of disk access time.
- **SSTF** can cause starvation; **FCFS** cannot.
- **SCAN = elevator algorithm**.
- C-SCAN gives a more **uniform** waiting time than SCAN.
- LOOK and C-LOOK do **not** travel to the physical end of the disk.
- Average rotational latency = **half** of one rotation time.
- Rotation time for 7200 rpm = 60/7200 s = 8.33 ms; average latency = 4.17 ms.
- Disk scheduling is useful only when **several requests are pending** (with one request all algorithms are equal).
- Choose SSTF or LOOK for general use; SCAN/C-SCAN for heavy load.
- FCFS is the baseline against which others are compared.

### How exam questions on this topic look

- **"Find total head movement using FCFS/SSTF/SCAN..."**: follow the computation steps and show a track-by-track sum.
- **"Which algorithm can cause starvation?"**: SSTF (and LIFO).
- **"Which is called the elevator algorithm?"**: SCAN.
- **"Difference between SCAN and C-SCAN / SCAN and LOOK"**: use the descriptions above.
- **"Define seek time, rotational latency, transfer time"**: use the table at the top.

*Source (GfG): Disk Scheduling Algorithms — https://www.geeksforgeeks.org/operating-systems/disk-scheduling-algorithms/*

---

## Secondary Storage (HDD, SSD & Optical Media) — HDD Math & Timing

**Secondary storage** keeps data permanently — even with the power off — unlike RAM. The two dominant types today are the mechanical **hard disk drive (HDD)** and the electronic **solid-state drive (SSD)**, plus older **optical discs**.

**Simple definition:** secondary (auxiliary / external) storage is the place where a large amount of data is stored **outside the CPU** and main memory, permanently. The CPU cannot run data directly from it; data is first copied into RAM.

**Analogy:** RAM is your study table (fast, but cleared every night). Secondary storage is your cupboard (big, slow to open, but your things stay there for years).

### Why we need secondary storage

- RAM is **volatile** and small; secondary storage is **non-volatile** and large (TB).
- Stores the OS, applications, user files, databases and backups.
- Much cheaper per GB than RAM.

### Classification of secondary storage

| Technology | Examples | How data is stored |
|---|---|---|
| Magnetic | HDD, floppy disk, magnetic tape | Magnetised spots on a coated surface |
| Optical | CD, DVD, Blu-ray | Pits and lands read by a laser |
| Semiconductor (flash) | SSD, USB pen drive, SD card | Charge trapped in floating-gate transistors |

- **Removable storage media:** CD/DVD, pen drive, memory card, external HDD, floppy, tape.
- **Fixed (non-removable):** internal HDD/SSD.

### Hard Disk Drive (HDD)

An HDD stores data magnetically on spinning circular **platters**, read and written by a moving **head**.

```
Platter -> divided into concentric TRACKS -> each track divided into SECTORS
A CYLINDER is the set of tracks at the same radius across all platter surfaces
```

**Parts of an HDD:**
- **Platters** — aluminium/glass discs coated with magnetic material; each has 2 surfaces.
- **Spindle motor** — spins the platters (5400, 7200, 10,000, 15,000 RPM).
- **Read/write heads** — one per surface, float a few nanometres above it.
- **Actuator arm** — moves all heads together across the tracks.
- **Controller (disk drive electronics)** — talks to the computer (SATA/SAS), buffers data.

```
        side view                       top view of one surface
   head ->  ======  platter 1          .-~~~~~~~~~-.     outer track
   head ->  ======  (2 surfaces)      /  .-~~~~~-.  \    inner track
   head ->  ======  platter 2        |  |   (o)   |  |   (o) = spindle
   head ->  ======                    \  '-~~~~~-'  /    pie slice of a track = sector
            ||  spindle               '-~~~~~~~~~-'
```

**How an HDD reads data (step by step):**
1. The OS asks for a block (logical block address).
2. The controller converts it to cylinder–head–sector.
3. The actuator moves the head to the correct track → **seek time**.
4. The drive waits for the sector to rotate under the head → **rotational latency**.
5. The head senses the magnetic changes and reads bits → **transfer time**.
6. Data goes to the drive buffer, then over the bus to RAM.

**What does the disk drive do?** It **reads and writes** data on the disk (rotates the disk and moves the head).

**Formatting:** before a disk can be used to store data it must be **formatted** — low-level formatting creates tracks and sectors; high-level formatting creates the file system (FAT32, NTFS, ext4). Formatting adds overhead bytes per sector (headers, ECC), so **formatted capacity < unformatted capacity**.

### HDD performance characteristics and formulas

- **Seek time** — time to move the head to the right track (the slowest part of an access). Ts = n × S (n tracks moved, S time per track).
- **Rotational latency** — time waiting for the right sector to spin under the head. **Average = ½ revolution time.**
- **Transfer rate** — how fast data streams once the head is positioned; `transfer rate = bytes per track × revolutions per second`.
- **Transfer time** Tt = block size ÷ transfer rate.
- **Total access time** T = Ts + Tr + Tt (+ controller time).
- **Disk capacity** = surfaces × tracks per surface × sectors per track × bytes per sector.
- Revolution time = 60 / RPM seconds.

**Performance characteristics are:** seek time, rotational latency, access time, transfer rate (and RPM). Things like colour, weight, brand or "capacity" are not timing/performance characteristics.

**Major part of disk access time = seek time** (mechanical arm movement).

### Worked example 1 — MCQ disk capacity

32 surfaces, 128 tracks/surface, 256 sectors/track, 1024 bytes/sector.

```
Capacity = 32 x 128 x 256 x 1024
         = 2^5 x 2^7 x 2^8 x 2^10 = 2^30 bytes = 1 GB
```

### Worked example 2 — disk pack (capacity, formatted space, transfer rate)

16 surfaces, 128 tracks/surface, 256 sectors/track, 512 bytes/sector, format overhead 32 bytes/sector, 3600 RPM.

```
(a) Capacity = 16 x 128 x 256 x 512 = 2^4 x 2^7 x 2^8 x 2^9 = 2^28 B = 256 MB

(b) Usable bytes per sector = 512 - 32 = 480
    Total sectors = 16 x 128 x 256 = 524,288
    Formatted space = 524,288 x 480 = 251,658,240 B = 240 MB

(c) 3600 RPM = 60 revolutions per second
    Bytes per track = 256 x 512 = 131,072 B
    Transfer rate = 131,072 x 60 = 7,864,320 B/s = 7.5 MB/s
```

### Worked example 3 — zoned disk (BPSC)

16 heads, 400 cylinders, four zones of 100 cylinders each with 160, 200, 240, 280 sectors per track, 512 bytes/sector, 7200 RPM.

```
(a) Each cylinder has 16 tracks (one per head).
    Sectors in all tracks of one "surface stack" =
      100 x (160 + 200 + 240 + 280) = 100 x 880 = 88,000 sectors per head
    Capacity = 16 x 88,000 x 512 = 720,896,000 B  ~ 721 MB (~687.5 MiB)

(b) Max transfer rate is on the outer zone (280 sectors/track).
    7200 RPM = 120 rev/s
    Bytes per track = 280 x 512 = 143,360 B
    Max rate = 143,360 x 120 = 17,203,200 B/s ~ 17.2 MB/s (one head reading)
```

The seek time (1 ms per adjacent cylinder) is not needed for (a) and (b); it would be used for access-time questions.

### Worked example 4 — access time

7200 RPM disk, average seek 8 ms, read one 4 KB block at 100 MB/s.

```
Rotation time = 60/7200 s = 8.33 ms  -> average latency = 4.17 ms
Transfer time = 4 KB / 100 MB/s ~ 0.04 ms
Access time   = 8 + 4.17 + 0.04 ~ 12.2 ms
```

### Solid State Drive (SSD)

An SSD has no moving parts. It stores bits electrically in **NAND flash** memory, built from **floating-gate transistors** that trap electrons to represent a 0 or 1 with no power needed to hold the charge.

**Definition (GfG):** an SSD is a non-volatile storage device that stores data without using any moving parts, unlike HDDs.

**Working principle (step by step):**
1. The host sends a read/write request over SATA, PCIe or NVMe.
2. The **controller chip** (the SSD's own processor) maps the logical address to a physical NAND page (Flash Translation Layer).
3. For a **write**, voltage pushes electrons through a thin oxide into the **floating gate**, where they stay trapped. Data is written in **pages**, but erased only in larger **blocks**.
4. For a **read**, the controller applies a voltage to the control gate; whether current flows depends on the trapped charge → bit value.
5. Background tasks: **wear leveling** (spread writes evenly), **garbage collection / block consolidation**, **TRIM** (OS tells the drive which blocks are free), **ECC** error correction, compression.

**How a floating-gate transistor stores 0 and 1:**

```
   Control gate
   ------------   <- oxide
   Floating gate  (electrons trapped here or not)
   ------------   <- thin tunnel oxide
 Source ===== channel ===== Drain
```

- Electrons trapped in the floating gate **raise the threshold voltage**; the cell does not conduct at the read voltage → read as **0** (programmed).
- No trapped electrons → the cell conducts → read as **1** (erased).
- The oxide insulates the floating gate, so the charge stays **without power** → non-volatile.
- MLC/TLC/QLC store several charge levels per cell to hold 2/3/4 bits.

```
SLC : 1 bit/cell   — fastest, most durable, most expensive
MLC : 2 bits/cell
TLC : 3 bits/cell  — common in consumer drives
QLC : 4 bits/cell  — cheapest, slowest, least durable
3D NAND (V-NAND): cells stacked vertically -> more density, speed, lifespan
```

**SSD types (GfG):** SATA SSD, PCIe SSD, **NVMe SSD** (> 3000 MB/s), flash DIMMs, hybrid DRAM-flash.

**Characteristics of SSD (any two):** no moving parts; very fast boot/load; silent; low power; shock and vibration resistant; no fragmentation slowdown; wider operating temperature range; limited write cycles.

**Uses of SSD:** OS/boot drive, laptops, gaming, database servers (core banking), cache tier in servers.

**Why SSDs are more durable in harsh environments:** no spinning platter or moving head that can crash; flash chips tolerate shock, vibration and heat better.

### HDD vs SSD

| Point | HDD | SSD |
|---|---|---|
| Technology | Spinning magnetic platters | NAND flash chips |
| Speed | Slower | Much faster |
| Moving parts | Yes | None |
| Durability/shock resistance | Lower | Higher |
| Noise & power | More noise, more power | Silent, low power |
| Cost per GB | Cheaper | More expensive |
| Fragmentation | Slows it down | No effect |
| Lifespan limit | Mechanical wear, head crash | Limited write/erase cycles |
| Long unpowered storage | Better (GfG) | Data may fade if unpowered > 1 year (GfG) |
| Best for | Bulk/cheap storage, archives | OS drive, speed-critical work |

**Bank scenario (2026 question):** Server A (core banking database) → **SSD/NVMe**: high IOPS, low latency, many random reads/writes. Server B (10 years of immutable archive) → **HDD** (or tape): cheap per TB, large capacity, better for long unpowered retention; speed matters less.

### Optical media

CDs, DVDs and Blu-ray discs store data as microscopic **pits and lands** on a spiral track, read by a laser: a transition between a pit and a land is read as a 1, no transition as a 0.

**How an optical disc reads data:**
1. The disc spins; a low-power laser focuses on the spiral track.
2. **Lands** reflect light strongly; **pits** scatter it, so less light returns.
3. A photodetector senses the change in reflected light at each pit/land edge.
4. Edge = 1, no edge = 0; the electronics rebuild the bit stream.

**How it writes:**
- **CD-R/DVD-R:** a stronger laser burns dark spots into an organic dye layer (write once).
- **CD-RW/DVD-RW:** a phase-change alloy is switched between crystalline (reflective) and amorphous (dull) states, so it can be erased and rewritten.

```
CD      : 780 nm infrared laser -> ~700 MB
DVD     : 650 nm red laser      -> 4.7 GB per layer
Blu-ray : 405 nm blue-violet laser -> 25 GB per layer
```
A shorter laser wavelength focuses to a smaller spot, so more pits fit in the same disc area — which is why Blu-ray holds far more than a DVD.

| Type | Meaning |
|---|---|
| CD-ROM / DVD-ROM | Data stored by manufacturer; read only |
| CD-R / DVD-R | User writes once |
| CD-RW / DVD-RW | Rewritable many times |

- CD: 12 cm, one spiral track (~20,000 windings), ~700 MB.
- DVD (Digital Versatile/Video Disc): 4.7 GB (single layer) to 17 GB (double-sided double-layer).
- Blu-ray: 25 GB/layer, up to ~128 GB (BDXL). **Blu-ray stores more data than DVD.**
- Compact disk technology = **optical (laser)** technology.

**Optical: pros/cons (GfG):** low cost per bit, portable, good for sequential data (music); but slower than magnetic disks and ROM types cannot be reused.

### Magnetic vs optical disk

| Point | Magnetic disk (HDD) | Optical disk |
|---|---|---|
| Read by | Magnetic head | Laser |
| Tracks | Concentric circles | One spiral |
| Access speed | Faster | Slower |
| Removable | Usually fixed | Removable |
| Capacity | TB | MB–GB |

| | **HDD** | **SSD** | **Optical (CD/DVD/Blu-ray)** |
|---|---|---|---|
| Stores data on | **spinning magnetic platters** read by a moving head | **NAND flash** cells, no moving parts | a **laser** burning/reading pits on a disc |
| Access time | **milliseconds** (seek + rotational latency) | **microseconds** | slowest |
| Moving parts | **yes** — fragile, noisy, uses more power | **none** — shock-proof and silent | the disc spins |
| Cost per GB | **cheapest** | costlier | cheap per disc, tiny capacity |
| Capacity | very large (TBs) | large | **CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB** per layer |
| Weakness | mechanical failure, slow seeks | **limited write cycles** (wear levelling spreads them) | removable, slow, easily scratched |

**The numbers worth memorising** are the optical capacities above — they are asked directly.
**HDD timing** is the other calculation: **access time = seek time + rotational latency +
transfer time**, and **average rotational latency is half a revolution**, so a **7200 rpm**
drive gives 60/7200 s per revolution ≈ 8.33 ms, hence **≈4.17 ms** average latency.

**Why SSDs are faster is structural, not incremental**: an HDD must physically move a head
to the right track and wait for the platter to bring the sector round, so **random access is
far slower than sequential**; an SSD addresses any cell electronically, so **random and
sequential speeds are close**. The HDD's geometry terms — **platter, track, sector, cylinder,
head** — and the fact that a **sector is traditionally 512 bytes** (4 KB on modern drives)
round out the topic. All three are **non-volatile**, which is what makes them secondary
storage rather than memory.
Each branch trades speed and durability against cost and capacity differently.

### Common exam traps & quick MCQ facts

- Tracks are subdivided into **sectors**; same-radius tracks across platters = **cylinder**.
- Largest part of disk access time = **seek time**.
- Average rotational latency = **half a revolution** (7200 RPM → 4.17 ms).
- Disk must be **formatted** before use.
- Hard disk capacity unit: **Gigabyte / Terabyte** (Hz is a frequency unit, not storage).
- CD uses **optical / laser** technology; Blu-ray uses a **405 nm blue-violet** laser.
- Blu-ray > DVD > CD in capacity.
- SSD stores data in **NAND flash** chips made of **floating-gate transistors**.
- SSD has **no moving parts** → shock resistant, silent, fast.
- Magnetic tape is sequential access — good for backup only.
- Storage outside CPU for large data = **secondary / auxiliary storage**.
- Removable media: CD, DVD, pen drive, memory card, floppy (not internal RAM).
- Formatted capacity is always **less** than raw capacity.
- 1 KB = 2^10 B, 1 MB = 2^20 B, 1 GB = 2^30 B — use powers of 2 to speed up capacity sums.

### How to answer the previous questions

- **Tracks are divided into ___:** sectors.
- **Disk capacity numericals (MCQ/BPSC/Rupali):** capacity = surfaces × tracks × sectors × bytes; formatted = subtract overhead per sector; transfer rate = bytes/track × rev/s (see examples 1–3).
- **More data than DVD:** Blu-ray.
- **Major part of disk access time:** seek time.
- **Large data outside CPU:** secondary storage.
- **Not performance characteristics of HDD:** anything other than seek time, latency, access time, transfer rate.
- **Disk must be ___ before use:** formatted.
- **Technology in CD:** optical / laser.
- **Storage device / removable media / what disk drive does:** use classification table; drive reads and writes data.
- **HDD vs SSD for core banking vs archive:** comparison table + bank scenario paragraph.
- **Define SSD, working principle, characteristics, uses:** definition + 5 working steps + characteristics list.
- **Floating gate 0/1:** trapped electrons = 0, no electrons = 1, held by oxide without power.
- **Unit of HDD:** Gigabyte.
- **Optical disk read/write:** pits/lands, laser reflection steps, burning dye / phase-change for writing.

*Source (GfG): Hard Disk Drive (HDD) vs Solid State Drive (SSD), Introduction to Solid-State Drive (SSD), Disk Access Time in OS, Optical Storage Systems — https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hard-disk-drive-hdd-and-solid-state-drive-ssd/, https://www.geeksforgeeks.org/computer-organization-architecture/introduction-to-solid-state-drive-ssd/, https://www.geeksforgeeks.org/operating-systems/disk-access-time-in-os/, https://www.geeksforgeeks.org/computer-organization-architecture/optical-storage-systems/ (floating-gate threshold-voltage detail and CD-R/RW writing method: not from GfG)*

**Previous MCQ questions:**
- **A hard disk is divided into tracks which are further subdivided into ______** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*
- **Consider a magnetic disk packed with 32 surfaces. Each surface is divided into 128 tracks while 256 sectors per track. If the size of a sector is 1024 bytes, then what is the total capacity of the disk?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **DVD এর চেয়ে বেশী Data store করা যায় কোনটিতে?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*
- **Which of the following is major part of time taken when accessing data on the disk?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **Place where large amount of data is stored outside central processing unit is called** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*
- **Which are not performance characteristics of hard disk?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **Before a disk can be used to store data, it must be-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Which technology is used in Compact disks?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Which of the following is a storage device?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **What does the disk drive of computer do?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **Which of the items below are considered removable storage media?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **A hard disk is divided into tracks which are further subdivided into ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **Storage technology selection directly impacts banking operations. Server A will host the Core Banking Database. Server B will host 10 years of immutable archive data. Compare Hard Disk Drives (HDD) and Solid State Drives (SSD).** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **a) Define the term "SSD". Briefly describe the working principle of "SSD".** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1342 (ET: N/A)]*
- **Write two SSD characteristics?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **How can you define SSD?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*
- **(খ) Solid State Drives (SSD) এর কার্যপ্রণালী ও ব্যবহার লিখুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*
- **In a solid state drive data is sarved to a pool of NAND flash. NAND itself is made up of what are called floating gate transmission. How does floating gate transmission store 0 and 1?** *[BTRC Assistant Director (Technical) 2021 compact it 808-809 (ET: IBA)]*
- **Which of the following is the unit of Hard Disk Drive? (a) Megaharz (b) Kiloharz (c) Gigabyte (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **Consider a magnetic disk consisting of 16 heads and 400 cylinders. This disk has four 100-cylinder zones with the cylinders in different zones containing 160, 200, 240. and 280 sectors, respectively. Assume that each sector contains 512 bytes, average seek time between adjacent cylinders is 1 msec, and the disk rotates at 7200 RPM. Calculate the (a) disk capacity (b) maximum data transfer rate.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*
- **Consider a disk pack with the following specifications- 16 surfaces, 128 tracks per surface, 256 sectors per track and 512 bytes per sector. Answer the following questions: (a) What is the capacity of disk pack? (b) If the format overhead is 32 bytes per sector, what is the formatted disk space? (c) If the disk is rotating at 3600 rpm, what is the data transfer rate?** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 924-925 (ET: CTI)]*
- **(i) Optical disk কীভাবে data Read/Write করে বর্ণনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 951 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*
Each branch trades speed and durability against cost and capacity differently.

### Common exam traps & quick MCQ facts

- Tracks are subdivided into **sectors**; same-radius tracks across platters = **cylinder**.
- Largest part of disk access time = **seek time**.
- Average rotational latency = **half a revolution** (7200 RPM → 4.17 ms).
- Disk must be **formatted** before use.
- Hard disk capacity unit: **Gigabyte / Terabyte** (Hz is a frequency unit, not storage).
- CD uses **optical / laser** technology; Blu-ray uses a **405 nm blue-violet** laser.
- Blu-ray > DVD > CD in capacity.
- SSD stores data in **NAND flash** chips made of **floating-gate transistors**.
- SSD has **no moving parts** → shock resistant, silent, fast.
- Magnetic tape is sequential access — good for backup only.
- Storage outside CPU for large data = **secondary / auxiliary storage**.
- Removable media: CD, DVD, pen drive, memory card, floppy (not internal RAM).
- Formatted capacity is always **less** than raw capacity.
- 1 KB = 2^10 B, 1 MB = 2^20 B, 1 GB = 2^30 B — use powers of 2 to speed up capacity sums.

### How to answer the previous questions

- **Tracks are divided into ___:** sectors.
- **Disk capacity numericals (MCQ/BPSC/Rupali):** capacity = surfaces × tracks × sectors × bytes; formatted = subtract overhead per sector; transfer rate = bytes/track × rev/s (see examples 1–3).
- **More data than DVD:** Blu-ray.
- **Major part of disk access time:** seek time.
- **Large data outside CPU:** secondary storage.
- **Not performance characteristics of HDD:** anything other than seek time, latency, access time, transfer rate.
- **Disk must be ___ before use:** formatted.
- **Technology in CD:** optical / laser.
- **Storage device / removable media / what disk drive does:** use classification table; drive reads and writes data.
- **HDD vs SSD for core banking vs archive:** comparison table + bank scenario paragraph.
- **Define SSD, working principle, characteristics, uses:** definition + 5 working steps + characteristics list.
- **Floating gate 0/1:** trapped electrons = 0, no electrons = 1, held by oxide without power.
- **Unit of HDD:** Gigabyte.
- **Optical disk read/write:** pits/lands, laser reflection steps, burning dye / phase-change for writing.

*Source (GfG): Hard Disk Drive (HDD) vs Solid State Drive (SSD), Introduction to Solid-State Drive (SSD), Disk Access Time in OS, Optical Storage Systems — https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hard-disk-drive-hdd-and-solid-state-drive-ssd/, https://www.geeksforgeeks.org/computer-organization-architecture/introduction-to-solid-state-drive-ssd/, https://www.geeksforgeeks.org/operating-systems/disk-access-time-in-os/, https://www.geeksforgeeks.org/computer-organization-architecture/optical-storage-systems/ (floating-gate threshold-voltage detail and CD-R/RW writing method: not from GfG)*

**Previous MCQ questions:**
- **A hard disk is divided into tracks which are further subdivided into ______** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*
- **Consider a magnetic disk packed with 32 surfaces. Each surface is divided into 128 tracks while 256 sectors per track. If the size of a sector is 1024 bytes, then what is the total capacity of the disk?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **DVD এর চেয়ে বেশী Data store করা যায় কোনটিতে?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*
- **Which of the following is major part of time taken when accessing data on the disk?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **Place where large amount of data is stored outside central processing unit is called** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*
- **Which are not performance characteristics of hard disk?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **Before a disk can be used to store data, it must be-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Which technology is used in Compact disks?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Which of the following is a storage device?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **What does the disk drive of computer do?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **Which of the items below are considered removable storage media?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **A hard disk is divided into tracks which are further subdivided into ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **Storage technology selection directly impacts banking operations. Server A will host the Core Banking Database. Server B will host 10 years of immutable archive data. Compare Hard Disk Drives (HDD) and Solid State Drives (SSD).** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **a) Define the term "SSD". Briefly describe the working principle of "SSD".** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1342 (ET: N/A)]*
- **Write two SSD characteristics?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **How can you define SSD?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*
- **(খ) Solid State Drives (SSD) এর কার্যপ্রণালী ও ব্যবহার লিখুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*
- **In a solid state drive data is sarved to a pool of NAND flash. NAND itself is made up of what are called floating gate transmission. How does floating gate transmission store 0 and 1?** *[BTRC Assistant Director (Technical) 2021 compact it 808-809 (ET: IBA)]*
- **Which of the following is the unit of Hard Disk Drive? (a) Megaharz (b) Kiloharz (c) Gigabyte (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **Consider a magnetic disk consisting of 16 heads and 400 cylinders. This disk has four 100-cylinder zones with the cylinders in different zones containing 160, 200, 240. and 280 sectors, respectively. Assume that each sector contains 512 bytes, average seek time between adjacent cylinders is 1 msec, and the disk rotates at 7200 RPM. Calculate the (a) disk capacity (b) maximum data transfer rate.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 915 (ET: N/A)]*
- **Consider a disk pack with the following specifications- 16 surfaces, 128 tracks per surface, 256 sectors per track and 512 bytes per sector. Answer the following questions: (a) What is the capacity of disk pack? (b) If the format overhead is 32 bytes per sector, what is the formatted disk space? (c) If the disk is rotating at 3600 rpm, what is the data transfer rate?** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 924-925 (ET: CTI)]*
- **(i) Optical disk কীভাবে data Read/Write করে বর্ণনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 951 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*
