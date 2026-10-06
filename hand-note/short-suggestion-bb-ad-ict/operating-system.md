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

### What is a process?

A **process** is a program that is actually running — it has its own memory, its own set of resources, and moves through a well-defined sequence of states during its life.

- **Program** = passive file on disk (a recipe). **Process** = active execution of it (cooking).
- One program can create many processes (open Chrome twice = 2 processes of one program).
- To execute programs, the OS creates a number of **processes**, each one running a different program.

Memory layout of a process:

```
High address
+-----------+
|  Stack    |  local variables, function calls (grows down)
|    ...    |
|  Heap     |  dynamic memory (malloc/new) (grows up)
+-----------+
|  Data     |  global and static variables
|  Text     |  program code (instructions)
+-----------+
Low address
```

Steps in a process life (written: "write the steps of a process"):
1. Creation (by a user command, a system start, or another process calling fork).
2. Ready: waits in the ready queue.
3. Running: the scheduler gives it the CPU.
4. Waiting: needs I/O or an event.
5. Termination: finishes or is killed; the OS frees resources.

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

Transitions and triggers:

| Transition | Trigger |
|---|---|
| New -> Ready | Admitted: resources allocated, loaded in memory |
| Ready -> Running | Scheduler dispatch (gives the CPU) |
| Running -> Ready | Preemption: time quantum over, or higher priority arrives |
| Running -> Waiting | Process asks for I/O or waits for an event |
| Waiting -> Ready | I/O or event completes |
| Running -> Terminated | Finished (exit) or killed |

Important facts:
- A process that **needs I/O switches to the Waiting (Blocked) state**.
- Waiting -> Running is NOT allowed directly; it must go through Ready.
- New and Terminated occur only once per process.
- On a single CPU only **one** process is in Running; with **n CPUs** at most n are Running. The number in **Ready** is NOT limited by n; it depends on memory (the degree of multiprogramming).

Other models: two-state (Running / Not running); seven-state adds **Suspended Ready** and **Suspended Blocked** (process swapped out to disk).

Types by behaviour: **CPU-bound** (mostly computing) and **I/O-bound** (mostly waiting for I/O).

### Schedulers and queues

| Scheduler | Job | Speed |
|---|---|---|
| Long-term (job) | Picks which jobs enter memory; controls degree of multiprogramming | Slow |
| Short-term (CPU) | Picks the next ready process for the CPU | Very fast |
| Medium-term | Swaps processes out/in (suspend/resume) | Medium |

A common representation of process scheduling is a **queueing diagram**: job queue -> ready queue -> CPU -> (I/O queue -> back to ready queue).

```
Job queue --> Ready queue --> [ CPU ] --> exit
                  ^               |
                  |               v  I/O request
                  +------- I/O queue (device queue)
```

**Dispatcher** = gives the CPU to the process chosen by the short-term scheduler (context switch, switch to user mode, jump to the right instruction). **Dispatch latency** = time it takes.

### The Process Control Block (PCB)

A data structure the OS keeps **one per process**, holding everything needed to manage and later resume it. All PCBs together make up the **process table**, which maps each PID to its PCB.
```
Process ID (PID)         : unique identifier
Process state              : new/ready/running/waiting/terminated
Program Counter (PC)        : address of the NEXT instruction to execute
CPU registers                : saved register values
Memory management info        : page tables, base/limit registers
Scheduling information         : priority, scheduling queue pointers
Open file list, I/O status list
```
Also: parent PID, accounting information (CPU time used), user/group IDs.

- The PCB is exactly what a **context switch** saves and restores — switching processes means saving the running one's registers/PC into its PCB, then loading the next one's PCB values back into the CPU.
- "Four pieces of information in a PCB": PID, process state, program counter, CPU registers.

**Context switch with an example:** CPU runs P1. Timer interrupt fires. OS saves P1's PC and registers into PCB1, loads PCB2, and P2 runs. Later P1 resumes exactly where it stopped. The time spent switching is pure overhead.

### Process creation in UNIX: fork(), exec(), wait()

- **fork()** creates a new process (the child), a copy of the parent. It is the system call used to create a new process in Unix.
- Return value: **negative** = failed; **0** = you are the child; **positive** = you are the parent (value = child's PID).
- **exec()** replaces the current process image with a new program. **wait()** makes the parent wait until the child finishes.

```c
#include <stdio.h>
#include <unistd.h>

int main() {
    pid_t p = fork();
    if (p < 0) {
        perror("fork failed");
    } else if (p == 0) {
        printf("Hello from Child!\n");
    } else {
        printf("Hello from Parent!\n");
    }
    return 0;
}
```
Line by line: `fork()` splits the program into two; `p == 0` only in the child; the parent gets the child's PID. Output order can vary: either "Parent" first or "Child" first.

**n fork calls in a row** create **2^n processes** in total, i.e. 2^n - 1 child processes. Example: `fork(); fork(); fork(); printf("hello");` prints hello **8 times**.

Parent and child do NOT share variables: if x = 1 before fork, the child changing x to 2 does not change the parent's x.

### Zombie and orphan processes

| Point | Zombie | Orphan |
|---|---|---|
| What | Child finished but its entry stays in the process table | Parent ended while the child still runs |
| Cause | Parent has not called wait() | Parent terminated first |
| Fixed by | Parent calls wait(); or init reaps it if the parent dies | Adopted by init (PID 1) |

In UNIX, processes that have finished execution but have not yet had their status collected are **zombies** (defunct).

**Daemon:** a background process with no controlling terminal, running continuously. The **printer daemon** (print spooler) runs in the background and sends queued print jobs to the printer.

### Process vs Thread — a frequent comparison

| Point | Process | Thread |
|---|---|---|
| Definition | An independent program in execution | The smallest unit of execution WITHIN a process |
| Memory | Its own separate address space | Shares its process's memory with sibling threads |
| Creation cost | Heavier (new memory space) | Lighter (reuses existing memory) |
| Communication | Needs inter-process communication (IPC) | Fast, via shared memory |
| Crash impact | Isolated — one crash doesn't affect others | A bad thread can crash the whole process |

Multi-threaded programs: can do several tasks in one process (UI thread, network thread), are more responsive and make use of multiple cores, but need synchronization and are harder to debug.

```mermaid
flowchart LR
    Nw["New"] --> Rd["Ready"]
    Rd -->|"dispatch"| Rn["Running"]
    Rn -->|"I/O wait"| Wt["Waiting"]
    Wt -->|"I/O done"| Rd
    Rn -->|"quantum ends"| Rd
    Rn --> Tm["Terminated"]
```
A process spends its whole life moving between these states, and the PCB is simply the OS's running record of exactly where in that cycle each process currently is.

### Common exam traps & quick MCQ facts

- Five states: New, Ready, Running, Waiting (Blocked), Terminated. "Sleep", "Old", "Idle" = not states.
- Process doing I/O goes to Waiting/Blocked, then back to Ready (never directly to Running).
- Unix process creation call = **fork()**.
- fork returns 0 to the child, child PID to the parent.
- n forks = 2^n processes.
- PCB holds PID, state, PC, registers, memory info, scheduling info, open files.
- Zombie = finished, not yet reaped; orphan = parent died first.
- Ready-state processes with n CPUs: no fixed limit by n (only n can be running).
- Long-term scheduler controls degree of multiprogramming; short-term is fastest.
- Process = program in execution; thread = lightweight process.
- Context switch time is overhead.
- Daemon = background service process (printer spooler).
- Medium-term scheduler does swapping.

### How to answer the previous questions

- **What is a process / its steps / five states:** definition, lifecycle steps, five-state list with one-line meaning each.
- **Draw process state diagram (New, Ready, Wait, Run, Terminated):** use the diagram and transition table; label every arrow.
- **Explain a state's work (Bangla questions):** one line per state plus the transition trigger.
- **PCB definition and contents / four items:** PCB paragraph and list.
- **Context switch with example:** the P1/P2 example.
- **Process vs thread:** comparison table, 5 points.
- **MCQ: which is not a state / not a state in PCB:** pick sleep/old/idle-type option.
- **MCQ: process needs I/O switches to:** waiting/blocked.
- **MCQ: fork / zombie / daemon / max ready processes:** use the facts above.
- **MCQ: common representation of process scheduling:** queueing diagram.
- **MCQ: "main program in an OS is called":** the kernel (verify wording of options).

*Source (GfG): States of a Process in Operating Systems, Process Table and Process Control Block (PCB), Zombie and Orphan Processes in C, fork() System Call — https://www.geeksforgeeks.org/operating-systems/states-of-a-process-in-operating-systems/, https://www.geeksforgeeks.org/operating-systems/process-table-and-process-control-block-pcb/, https://www.geeksforgeeks.org/operating-systems/zombie-and-orphan-processes-in-c/, https://www.geeksforgeeks.org/operating-systems/fork-system-call/. Memory layout, dispatcher, daemon, queueing diagram: (not from GfG)*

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

### What is a thread?

A **thread** is the smallest unit of execution *within* a process — several threads inside one process share that process's memory and resources, unlike separate processes which each get their own. Threads are also called **lightweight processes**.

- Analogy: a process is a kitchen; threads are several cooks working in the same kitchen, sharing the same fridge and tools.
- What each thread owns privately: **thread ID (TID)**, program counter, register set, **stack**.
- What threads of the same process share: code, data (global variables), heap, open files, signals.

```
 Process
 +----------------------------------------------+
 | Code | Data | Heap | Open files  (SHARED)     |
 +----------------------------------------------+
 | Thread 1        | Thread 2        | Thread 3   |
 | PC, regs, stack | PC, regs, stack | PC,regs,stk |
 +----------------------------------------------+
```

**Multithreading** = a technique where one process is divided into several threads that run concurrently. A **multithreading system** is an OS or program that supports many threads per process.

### Multithreading vs Multitasking vs Multiprocessing

```
Multithreading   : ONE process runs several threads, sharing its memory,
                    to do multiple things "at once" within that one program
Multitasking      : the OS switches between several SEPARATE programs fast
                    enough that they all appear to run simultaneously
Multiprocessing    : more than one PHYSICAL CPU/core genuinely runs tasks
                    in parallel
```

| Point | Multithreading | Multitasking |
|---|---|---|
| Unit | Threads of one process | Separate processes/programs |
| Memory | Shared | Separate address spaces |
| Switching cost | Low | Higher |
| Communication | Shared memory (fast) | IPC (slow) |
| Example | Browser: one thread renders, one downloads | Listening to music while using Word |

Example (VLC player): one thread shows the user interface, one decodes/plays the media, one manages the playlist, all in one process.

### Why multithreading is used (benefits / advantages over processes)

```
Faster communication   : threads share memory directly, so no slow
                          inter-process communication (IPC) is needed
Responsiveness           : one thread can keep the UI responsive while
                          another does heavy work in the background
Resource sharing          : lighter than spawning a whole new process --
                          cheaper to create and destroy
Better CPU utilisation      : one thread can run while another waits on I/O
```

More benefits: **economy** (creating and switching threads costs much less than processes), **scalability** (threads can run on different cores of a multiprocessor), **simpler program structure** for servers (one thread per client request).

Real-world uses: web servers handling many clients, banking and payment transactions, mobile recharge systems, games, word processors (typing, spell-check and auto-save at the same time). Multi-threaded processing and distributed computing are essential for modern software because hardware now has many cores and applications serve thousands of users at once.

Disadvantages: race conditions, deadlocks, harder debugging and testing, one faulty thread can crash the whole process.

### The thread life cycle

```
New -> Runnable -> Running -> (Blocked/Waiting) -> Terminated (Dead)
```
Similar in shape to the process life cycle, but all within one process's boundary.

| State | Meaning |
|---|---|
| New | Thread object created, not started |
| Runnable (Ready) | Started; waiting for the CPU |
| Running | Scheduler gave it the CPU |
| Blocked / Waiting | Waiting for I/O, a lock, or another thread |
| Terminated (Dead) | Finished run() or killed |

```mermaid
stateDiagram-v2
    [*] --> New
    New --> Runnable : start
    Runnable --> Running : scheduler picks
    Running --> Runnable : time slice over
    Running --> Blocked : waits for I/O or lock
    Blocked --> Runnable : event done
    Running --> Terminated : run ends
    Terminated --> [*]
```

### User-level vs kernel-level threads

| Point | User-level thread (ULT) | Kernel-level thread (KLT) |
|---|---|---|
| Managed by | User-level thread library | Operating system kernel |
| Creation / switching | Faster (no kernel mode switch) | Slower |
| Kernel awareness | OS sees one process | OS sees each thread |
| Blocking system call | Blocks the **whole process** | Only that thread blocks |
| Multi-CPU parallelism | No | Yes |
| Portability | Easy | OS-specific |

### Multithreading models (mapping user threads to kernel threads)

| Model | Mapping | Good | Bad |
|---|---|---|---|
| Many-to-One | Many user threads -> 1 kernel thread | Efficient, managed in user space | One blocking call blocks all; no multi-core use |
| One-to-One | Each user thread -> 1 kernel thread | True parallelism, no blocking of others; most common (Linux, Windows) | Many kernel threads = overhead |
| Many-to-Many | Many user threads -> equal or fewer kernel threads | Flexible, blocking does not stop all | Complex to implement |

### Synchronization problems (the main risk)

Because threads **share memory**, two threads changing the same data at the same time can corrupt it — this is exactly why multithreaded programs are more prone to **race conditions and deadlocks** than single-threaded ones.

Tools: mutex, semaphore, monitor, lock. (See the Process Synchronization topic.)

Small race-condition example: balance = 100. Thread A reads 100 and adds 50; thread B reads 100 and subtracts 30. If both write back, final value is 150 or 70 instead of the correct 120.

### Thread cancellation and target thread

- **Thread cancellation** = terminating a thread before it finishes its work. The thread to be cancelled is the **target thread**.
- **Asynchronous cancellation:** another thread kills the target immediately. Risky: the target may hold resources/locks.
- **Deferred cancellation:** the target checks a flag at safe **cancellation points** and ends itself voluntarily. Safer.
- Example: several threads search a database; when one finds the answer, the others are cancelled. Pressing "Stop" in a browser cancels the page-loading threads.

### Process vs Thread, revisited

| Point | Process | Thread |
|---|---|---|
| Definition | Program in execution | Part of a process |
| Memory | Separate address space | Shared with sibling threads |
| Creation | Heavier, slower (system call) | Lightweight, fast (library/API) |
| Communication | IPC (slow) | Shared memory (fast) |
| Isolation | Strong — one crash doesn't affect others | Weak — a bad thread can crash the whole process |
| Context switch cost | Higher | Lower |
| Control block | PCB | TCB (thread control block) |
| Id | PID | TID |

```mermaid
flowchart TD
    P["One Process"] --> T1["Thread 1"]
    P --> T2["Thread 2"]
    P --> T3["Thread 3"]
    T1 -.->|"shares memory"| T2
    T2 -.->|"shares memory"| T3
```
All three threads live inside the same process and can see the same data directly — which is exactly what makes multithreading both fast and risky at the same time.

### RAID levels (asked together with thread cancellation)

**RAID** = Redundant Array of Independent Disks: several disks combined for speed and/or fault tolerance.

| Level | Technique | Min disks | Usable capacity (N disks) | Fault tolerance |
|---|---|---|---|---|
| RAID 0 | Striping | 2 | N x B (all) | None |
| RAID 1 | Mirroring | 2 | B (half) | 1 disk |
| RAID 5 | Striping + distributed parity | 3 | (N-1) x B | 1 disk |
| RAID 6 | Striping + double parity | 4 | (N-2) x B | 2 disks |
| RAID 10 (1+0) | Mirror then stripe | 4 | N/2 x B | 1 per mirror pair |

Other levels: RAID 2 (bit-level, Hamming code), RAID 3 (byte-level, dedicated parity), RAID 4 (block-level, dedicated parity disk).

### Reading code-output questions

A "what is the output" question with threads or fork: (1) find where the new thread/process starts; (2) remember each fork/thread has its own copy of local variables (fork) or shares globals (threads); (3) with n forks there are 2^n processes; (4) output order of concurrent threads can vary unless join/wait is used. Always state that order is not guaranteed unless synchronized.

### Common exam traps & quick MCQ facts

- Thread = lightweight process; smallest unit of CPU scheduling.
- Threads share code, data, heap, files; they do NOT share stack, registers, PC.
- Thread creation/switching is faster than process.
- A blocking call in a user-level thread (many-to-one) blocks the whole process.
- Most OSes today use one-to-one.
- Thread states: new, runnable, running, blocked/waiting, terminated.
- Multithreading = within one process; multitasking = between processes; multiprocessing = multiple CPUs.
- Main hazard: race condition and deadlock.
- Target thread = thread to be cancelled; deferred cancellation is safer.
- RAID 0 has no redundancy; RAID 1 mirrors; RAID 5 needs 3 disks and survives 1 failure.
- Java threads are managed by the JVM even if the OS does not know them (not from GfG detail: the JVM may map them to OS threads).

### How to answer the previous questions

- **What is a thread / definition (Bangla too):** definition, what is shared, what is private.
- **What is multithreading / system; why used; benefits and advantages over processes:** definition + benefits list + real-world uses.
- **Thread life cycle:** states table and diagram.
- **Multithreading vs multitasking:** the comparison table with an example.
- **Thread vs process:** the comparison table (6-8 rows).
- **Thread cancellation, target thread:** the cancellation section; asynchronous vs deferred.
- **RAID levels:** the RAID table.
- **"Multi-threaded processing and distributed computing are essential":** (a statement-type question) explain why: many cores, responsive apps, large-scale servers, plus risks (synchronization).
- **Output of code:** follow the code-reading steps; state the possible output orders.

*Source (GfG): Multithreading in Operating Systems, Process vs Thread, User Level vs Kernel Level Threads, Threading Issues, RAID — https://www.geeksforgeeks.org/operating-systems/multithreading-in-operating-system/, https://www.geeksforgeeks.org/operating-systems/difference-between-process-and-thread/, https://www.geeksforgeeks.org/operating-systems/difference-between-user-level-thread-and-kernel-level-thread/, https://www.geeksforgeeks.org/operating-systems/threading-issues/, https://www.geeksforgeeks.org/dbms/raid-redundant-arrays-of-independent-disks/. Race-condition numbers, code-reading tips: (not from GfG)*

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

```mermaid
flowchart LR
    J["Job queue (disk)"] -->|"long-term scheduler"| R["Ready queue (memory)"]
    R -->|"short-term scheduler + dispatcher"| C["CPU"]
    C -->|"time slice over"| R
    C -->|"I/O request"| W["Waiting / I/O queue"]
    W --> R
    R -->|"medium-term: swap out"| D["Swapped out (disk)"]
    D -->|"swap in"| R
```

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

```mermaid
flowchart LR
    R["Ready Queue"] --> S{"Scheduler"}
    S -->|"FCFS"| P1["Run in arrival order"]
    S -->|"SJF"| P2["Run shortest burst first"]
    S -->|"RR"| P3["Run one time slice each, rotate"]
    S -->|"Priority"| P4["Run highest priority first"]
```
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

## Deadlock & Resource Allocation (6, 25)

### What is a deadlock?

A **deadlock** is a situation where a group of processes are each waiting for a resource that another process in the same group is holding, so **none of them can ever proceed**.

- Analogy: two cars meet on a narrow bridge, neither can go forward or reverse. Or four cars at a crossing, each waiting for the car on its right.
- A deadlocked process stays in the waiting state forever; only outside action (kill a process, take a resource) can break it.

Simple two-process scenario:

1. P1 holds R1. P2 holds R2.
2. P1 now requests R2 (held by P2) so P1 waits.
3. P2 now requests R1 (held by P1) so P2 waits.
4. Neither can continue: **deadlock**.

```mermaid
flowchart LR
    P1(("P1")) -->|"requests"| R2["R2"]
    R2 -->|"held by"| P2(("P2"))
    P2 -->|"requests"| R1["R1"]
    R1 -->|"held by"| P1
```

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

## Memory Management & Paging (3, 17)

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

```mermaid
flowchart LR
    L["Logical address: page number + offset"] --> PT["Page Table"]
    PT --> F["Physical address: frame number + offset"]
```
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

## Virtual Memory & Page Replacement (Thrashing) (10, 17)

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

```mermaid
flowchart LR
    P["Process references a page"] --> C{"In RAM?"}
    C -->|"Yes - hit"| Use["Use it directly"]
    C -->|"No - PAGE FAULT"| F["Fetch from disk, evict a page if full"]
    F --> Use
```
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
