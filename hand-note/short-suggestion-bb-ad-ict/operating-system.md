# Operating System — Short Suggestion (Bangladesh Bank AD)

Extracted from `hand-note/operating-system.md` — only the topics from Sir's short suggestion list. Counts are written as **(MCQ count, Written count)**.

## Topics

1. Process Management & Process States (11, 14)
2. Concurrency, Threads & Multithreading (0, 12)
3. CPU Scheduling Algorithms (11, 32)
4. Deadlock & Resource Allocation (6, 25)
5. Memory Management & Paging (3, 17)
6. Virtual Memory & Page Replacement (Thrashing) (10, 17)

---

## Process Management & Process States (11, 14)

A **process** is a program that is actually running — it has its own memory, its own set of resources, and moves through a well-defined sequence of states during its life.

### The five process states

```
New         : the process is being created
Ready        : loaded into memory, waiting only for the CPU to become free
Running      : the CPU is currently executing this process's instructions
Waiting/Blocked : cannot continue -- waiting for an event (e.g. I/O to finish)
Terminated    : execution has completed, and the OS is cleaning it up
```
```mermaid
stateDiagram-v2
    [*] --> New
    New --> Ready
    Ready --> Running : scheduler dispatches
    Running --> Ready : time quantum expires
    Running --> Waiting : I/O or event wait
    Waiting --> Ready : I/O completes
    Running --> Terminated
    Terminated --> [*]
```
"Sleep" and "Old" are **not** real process states — a common exam trap.

### The Process Control Block (PCB)

A data structure the OS keeps **one per process**, holding everything needed to manage and later resume it.
```
Process ID (PID)         : unique identifier
Process state              : new/ready/running/waiting/terminated
Program Counter (PC)        : address of the NEXT instruction to execute
CPU registers                : saved register values
Memory management info        : page tables, base/limit registers
Scheduling information         : priority, scheduling queue pointers
Open file list, I/O status list
```
- The PCB is exactly what a **context switch** saves and restores — switching processes means saving the running one's registers/PC into its PCB, then loading the next one's PCB values back into the CPU.

### Process vs Thread — a frequent comparison

| Point | Process | Thread |
|---|---|---|
| Definition | An independent program in execution | The smallest unit of execution WITHIN a process |
| Memory | Its own separate address space | Shares its process's memory with sibling threads |
| Creation cost | Heavier (new memory space) | Lighter (reuses existing memory) |
| Communication | Needs inter-process communication (IPC) | Fast, via shared memory |
| Crash impact | Isolated — one crash doesn't affect others | A bad thread can crash the whole process |

```mermaid
flowchart LR
    Nw[New] --> Rd[Ready]
    Rd -->|dispatch| Rn[Running]
    Rn -->|I/O wait| Wt[Waiting]
    Wt -->|I/O done| Rd
    Rn -->|quantum ends| Rd
    Rn --> Tm[Terminated]
```
A process spends its whole life moving between these states, and the PCB is simply the OS's running record of exactly where in that cycle each process currently is.

*Source (GfG): States of a Process in Operating Systems, Process Control Block in OS — https://www.geeksforgeeks.org/operating-systems/states-of-a-process-in-operating-systems/, https://www.geeksforgeeks.org/operating-systems/process-control-block-in-os/*

**Previous MCQ questions:**
- **A process needs I/O operations, it switches to _____** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **In Unix operating system, which system call is used for creating a new process?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*
- **Which one of the following statements is true with respect to Printer Daemon process?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*
- **Which is not the state of a process in an Operating System?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
- **The maximum number of processes that can be in ready state in computer system with n CPU's is—** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*
- **In UNIX, processes that have finished execution but have not yet had their status collected are known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **A common representation of process scheduling is -** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **To execute a program, an OS creates a number of ________, each one for, running a different program.** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*
- **Multi-Threaded programs are-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*
- **The main program in an operating system is called:** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*
- **Which of the following is not the state of a process in process Control Block (PCB)?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*

**Previous Written questions:**
- **(b) What is process? Describe different states of a process.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*
- **(c) Define context switch with proper example.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*
- **(খ) Process কী? বিভিন্ন ধরনের Process state এর কাজ বর্ণনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 414 (ET: N/A)]*
- **Explain the process state.** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*
- **(ক) Process কী? একটি Process এর বিভিন্ন ধাপগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*
- **অথবা, (ক) Process Control Block (PCB) কী? এটি একটি Process সংক্রান্ত যে যে তথ্য রাখে সেগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 624 (ET: N/A)]*
- **Write down the name of four information stored in PCB (Process Control Block).** *[RPGCL Assistant Manager (ICT) 2022 compact it 653 (ET: BUET)]*
- **Operating System এর Process state diagram অঙ্কন করুন?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*
- **(i) Operating System এর Process State Transition Diagram আঁকুন ও ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 786 (ET: N/A)]*
- **Operating System এর ক্ষেত্রে নিম্নোক্ত Process State গুলো ব্যবহার করে State Diagram অংকন করুন। [New, ready, Wait, Run, Terminated]** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1040 (ET: DPI)]*
- **(c) What are the difference between process and threads?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1130 (ET: N/A)]*
- **(b) What are the difference between process and thread?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1139 (ET: N/A)]*
- **(b) What is process? Describe different states of a process.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 72-73]]*
- **What are the five states of a process in an operating system?** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 439]]*

## Concurrency, Threads & Multithreading (0, 12)

A **thread** is the smallest unit of execution *within* a process — several threads inside one process share that process's memory and resources, unlike separate processes which each get their own.

### Multithreading vs Multitasking vs Multiprocessing

```
Multithreading   : ONE process runs several threads, sharing its memory,
                    to do multiple things "at once" within that one program
Multitasking      : the OS switches between several SEPARATE programs fast
                    enough that they all appear to run simultaneously
Multiprocessing    : more than one PHYSICAL CPU/core genuinely runs tasks
                    in parallel
```

### Why multithreading is used

```
Faster communication   : threads share memory directly, so no slow
                          inter-process communication (IPC) is needed
Responsiveness           : one thread can keep the UI responsive while
                          another does heavy work in the background
Resource sharing          : lighter than spawning a whole new process --
                          cheaper to create and destroy
Better CPU utilisation      : one thread can run while another waits on I/O
```

### The thread life cycle

```
New -> Runnable -> Running -> (Blocked/Waiting) -> Terminated (Dead)
```
Similar in shape to the process life cycle, but all within one process's boundary.

### The main risk: synchronization problems

Because threads **share memory**, two threads changing the same data at the same time can corrupt it — this is exactly why multithreaded programs are more prone to **race conditions and deadlocks** than single-threaded ones.

### Process vs Thread, revisited

| Point | Process | Thread |
|---|---|---|
| Memory | Separate address space | Shared with sibling threads |
| Creation | Heavier, slower | Lightweight, fast |
| Communication | IPC (slow) | Shared memory (fast) |
| Isolation | Strong — one crash doesn't affect others | Weak — a bad thread can crash the whole process |
| Context switch cost | Higher | Lower |

```mermaid
flowchart TD
    P[One Process] --> T1[Thread 1]
    P --> T2[Thread 2]
    P --> T3[Thread 3]
    T1 -.shares memory.-> T2
    T2 -.shares memory.-> T3
```
All three threads live inside the same process and can see the same data directly — which is exactly what makes multithreading both fast and risky at the same time.

*Source (GfG): Difference between Process and Thread, Multithreading in OS – Different Models — https://www.geeksforgeeks.org/operating-systems/difference-between-process-and-thread/, https://www.geeksforgeeks.org/operating-systems/multithreading-in-operating-system/*

**Previous Written questions:**
- **Multi-threaded processing and distributed computing have become essential.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*
- **What is Multithreading programming? Why Multithreading used in programming?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 296 (ET: BIBM)]*
- **What is Multithreading System?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1460 (ET: N/A)]*
- **What is the output of the following code?** *[BAERA Assistant Engineer (CSE) 2023 compact it 574 (ET: BUET)]*
- **অথবা, (ক) Thread এর সংজ্ঞা দিন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*
- **Write down the thread life cycle.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*
- **What is Multi-threading and multi-tasking? Difference between Multi-threading and Multi-tasking?** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 854 (ET: N/A)]*
- **(c) What is thread? Give some benefits of multi-threaded programming.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 889-890 (ET: N/A)]*
- **(d) Differentiate between thread and process.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 891 (ET: N/A)]*
- **What is multitasking and multithreading? What are the advantage threads over process?** *[Bangladesh Competition Commission Programmer 2019 compact it 1060 (ET: DU)]*
- **Define thread cancellation, target thread. Enumerate the different RAID level.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1106-1107 (ET: AUST)]*
- **Why is multithreading used in programming? Explain the advantages of using multithreads in software development.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 354]]*

## CPU Scheduling Algorithms (11, 32)

**CPU scheduling** is how the OS decides which process in the **ready queue** gets the CPU next. The goal is to keep the CPU as busy as possible while being fair and responsive.

### Key timing terms

```
Arrival time (AT)     : when the process enters the ready queue
Burst time (BT)        : how long the process actually needs the CPU
Completion time (CT)    : when the process finishes
Turnaround time (TAT)   = Completion time - Arrival time
Waiting time (WT)        = Turnaround time - Burst time
Response time            = time of FIRST response - Arrival time
```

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

### Worked example (FCFS vs SJF)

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
SJF gives a lower average waiting time here because the short jobs (P2, P4) no longer wait behind the long job P1.

### Drawing a Gantt chart, step by step

```
1. List each process with arrival + burst time
2. Pick the scheduling rule (FCFS/SJF/RR/Priority) and decide the ORDER
3. Draw a timeline bar for each process in that order (a Gantt chart)
4. Read off each process's Completion Time from the chart
5. TAT = CT - AT,  WT = TAT - BT for every process
6. Average = sum / number of processes
```

| Algorithm | Preemptive? | Best for | Main weakness |
|---|---|---|---|
| FCFS | No | Simplicity | Convoy effect |
| SJF/SRTF | Can be either | Lowest avg. waiting time | Needs future burst time; starvation |
| Priority | Can be either | Urgent tasks first | Starvation (fixed by aging) |
| Round Robin | Always | Interactive/time-sharing systems | Quantum size is a trade-off |

```mermaid
flowchart LR
    R[Ready Queue] --> S{Scheduler}
    S -->|FCFS| P1[Run in arrival order]
    S -->|SJF| P2[Run shortest burst first]
    S -->|RR| P3[Run one time slice each, rotate]
```
Every scheduling algorithm is really just a different rule for picking the *next* process out of the same ready queue.

*Source (GfG): CPU Scheduling in Operating Systems, CPU Scheduling Criteria — https://www.geeksforgeeks.org/operating-systems/cpu-scheduling-in-operating-systems/, https://www.geeksforgeeks.org/operating-systems/cpu-scheduling-criteria/*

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

## Deadlock & Resource Allocation (6, 25)

A **deadlock** is a situation where a group of processes are each waiting for a resource that another process in the same group is holding, so **none of them can ever proceed**.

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

### Banker's Algorithm — worked concept

A **deadlock avoidance** algorithm: before granting a resource request, it checks whether the resulting state is still **safe** (some order exists in which every process can still finish).
```
Need[i] = Max[i] - Allocation[i]      for each process i

A request is granted ONLY IF:
   1. Request <= Need[i]        (the process isn't asking for more than
                                  it declared it might need)
   2. Request <= Available       (enough of the resource is actually free)
   3. The resulting state is still SAFE (some finish-order exists)
```
```
Safe sequence example: <P1, P3, P4, P0, P2> means running the processes in
that order, each one finishing and releasing its resources, never runs out
of any resource for the next one in line.
```

### A quick "is deadlock possible" check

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

```mermaid
flowchart LR
    P1[Process 1] -->|waits for| R2[Resource held by P2]
    P2[Process 2] -->|waits for| R3[Resource held by P3]
    P3[Process 3] -->|waits for| R1[Resource held by P1]
```
A closed loop like this — where every process is waiting on the next — is exactly the circular-wait condition, and it is this cycle that a resource-allocation graph is drawn to detect.

*Source (GfG): Conditions for Deadlock in Operating System, Banker's Algorithm in Operating System — https://www.geeksforgeeks.org/conditions-for-deadlock-in-operating-system/, https://www.geeksforgeeks.org/bankers-algorithm-in-operating-system-2/*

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

## Memory Management & Paging (3, 17)

**Memory management** is how the OS allocates, tracks and protects the RAM shared among many running processes.

### Paging

Divides a process's **logical (virtual) address space** into fixed-size **pages**, and physical RAM into equal-sized **frames**. A **page table** maps each page to whichever frame currently holds it.
```
Logical address = Page Number + Offset

Number of pages = logical address space / page size
Offset bits      = log2(page size)
Page number bits = total address bits - offset bits
```

### Worked example

```
16-bit logical address, page size 1 KB (2^10 bytes)

Logical address space = 2^16 bytes
Number of pages = 2^16 / 2^10 = 2^6 = 64 pages

Offset bits      = log2(2^10) = 10 bits
Page number bits = 16 - 10 = 6 bits     (check: 2^6 = 64 pages, matches)
```
- **Page sizes are always a power of 2** because that makes splitting an address into "page number" and "offset" a trivial bit operation (just slice the binary address), instead of needing actual division.

### Segmentation

Divides a program into **variable-size, logical** chunks — code, data, stack, each matching a natural unit of the program — rather than fixed-size pages.

| Point | Paging | Segmentation |
|---|---|---|
| Block size | Fixed | Variable |
| Decided by | Hardware (fixed size) | The programmer/compiler (logical units) |
| Matches program structure | No | Yes |
| Fragmentation | Internal (wasted space inside the last page) | External (gaps between segments) |
| Address form | Page number + offset | Segment number + offset |

### Fragmentation

```
Internal fragmentation  : wasted space INSIDE an allocated block (e.g. a
                           process needs 1.2 pages but is given 2 whole ones
                           — 0.8 of a page is wasted but unusable by anyone else)
External fragmentation   : wasted space BETWEEN allocated blocks — free
                           memory exists in total, but it's too scattered/
                           small in any one piece to satisfy a new request
```

### Swapping

Moving an entire process **out** of main memory to disk (and back in later) to free up RAM for other processes — a coarser-grained relative of paging.

```mermaid
flowchart LR
    L["Logical address<br/>(page # + offset)"] --> PT[Page Table]
    PT --> F["Physical address<br/>(frame # + offset)"]
```
The page table's whole job is this one lookup — translating the page number a process thinks it's using into the real frame number where that data actually lives in RAM.

*Source (GfG): Paging vs. Segmentation, Memory Management in Operating System — https://www.geeksforgeeks.org/operating-systems/difference-between-paging-and-segmentation/, https://www.geeksforgeeks.org/operating-systems/memory-management-in-operating-system/*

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

## Virtual Memory & Page Replacement (Thrashing) (10, 17)

**Virtual memory** lets a program behave as though it has more memory than the computer actually has, by keeping only the pages currently needed in RAM and leaving the rest on disk.

### Page faults and page replacement

A **page fault** occurs when a program references a page that is **not currently in RAM**, forcing the OS to fetch it from disk. If RAM is full, the OS must first **evict** (replace) some existing page.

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

### Worked example — counting page faults

```
Reference string: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1
3 frames, all initially empty

FIFO   : evict the OLDEST loaded page each time it must replace one
LRU     : evict whichever of the 3 resident pages was used LONGEST ago
Optimal : evict whichever resident page is needed FURTHEST in the future
          (or never again)

-> counted by stepping through the string one reference at a time,
   marking a FAULT whenever the page isn't already in one of the 3 frames
```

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
- Fix: reduce the number of running processes (lower the degree of multiprogramming), or give each process a properly-sized **working set** of frames using the **working-set model**.

| Point | Virtual memory | Physical (main) memory |
|---|---|---|
| Location | Partly on disk (swap) | RAM chips |
| Size | Can exceed physical RAM | Fixed, limited |
| Speed | Slower (disk-backed) | Fast |
| Purpose | Let programs bigger than RAM run | Actual working storage |

```mermaid
flowchart LR
    P[Process references a page] --> C{In RAM?}
    C -->|Yes - hit| Use[Use it directly]
    C -->|No - PAGE FAULT| F[Fetch from disk, evict a page if full]
    F --> Use
```
Every reference either hits directly in RAM, or triggers the whole fetch-and-possibly-evict cycle that page replacement algorithms are designed to make as cheap as possible.

*Source (GfG): Page Replacement Algorithms in Operating Systems, Belady's Anomaly in Page Replacement Algorithms — https://www.geeksforgeeks.org/operating-systems/page-replacement-algorithms-in-operating-systems/, https://www.geeksforgeeks.org/operating-systems/beladys-anomaly-in-page-replacement-algorithms/*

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
