# Microprocessor & Computer Architecture — Hand Note

Source: `all-previous-year-answer/written-answers/microprocessor-and-computer-architecture.md` and `all-previous-year-answer/mcq-answers/microprocessor-and-computer-architecture.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Memory Hierarchy (RAM, ROM & Virtual Memory) (26, 26)](#memory-hierarchy-ram-rom--virtual-memory-26-26)
2. [CPU Architecture, ALU, Control Unit & Registers (11, 11)](#cpu-architecture-alu-control-unit--registers-11-11)
3. [Secondary Storage (HDD, SSD & Optical Media) (12, 10)](#secondary-storage-hdd-ssd--optical-media-12-10)
4. [RAID Architecture & Storage (5, 15)](#raid-architecture--storage-5-15)
5. [Cache Memory & Mapping Techniques (1, 15)](#cache-memory--mapping-techniques-1-15)
6. [Assembly Language & Addressing Modes (8086) (5, 8)](#assembly-language--addressing-modes-8086-5-8)
7. [Bus Architecture & Interfaces (Address, Data, Control, USB) (8, 4)](#bus-architecture--interfaces-address-data-control-usb-8-4)
8. [Microprocessor Fundamentals & Microcontroller (1, 9)](#microprocessor-fundamentals--microcontroller-1-9)
9. [Instruction Pipelining & Hazards (1, 9)](#instruction-pipelining--hazards-1-9)
10. [CPU Performance & Instruction Cycle (3, 6)](#cpu-performance--instruction-cycle-3-6)
11. [Multi-Core, Hyper-Threading & Processor Generations (3, 5)](#multi-core-hyper-threading--processor-generations-3-5)
12. [RISC vs CISC Architecture (2, 4)](#risc-vs-cisc-architecture-2-4)
13. [I/O & Peripheral Interfacing (DMA, PPI, SPI) (2, 3)](#io--peripheral-interfacing-dma-ppi-spi-2-3)
14. [Bit-Width & Speed Comparisons (32-bit vs 64-bit) (1, 3)](#bit-width--speed-comparisons-32-bit-vs-64-bit-1-3)
15. [GPU Architecture (0, 3)](#gpu-architecture-0-3)
16. [8086/8088 Architecture (1, 2)](#80868088-architecture-1-2)
17. [8085 Microprocessor & Edge Computing (0, 3)](#8085-microprocessor--edge-computing-0-3)

# TOPIC which may come in future exam

1. [Interrupts & Interrupt Handling (8259 PIC)](#interrupts--interrupt-handling-8259-pic-0-0)
2. [Von Neumann vs Harvard Architecture](#von-neumann-vs-harvard-architecture-0-0)
3. [Flynn's Taxonomy & Parallel Processing](#flynns-taxonomy--parallel-processing-0-0)
4. [Hardwired vs Microprogrammed Control Unit](#hardwired-vs-microprogrammed-control-unit-0-0)
5. [Number Systems, Boolean Algebra & Logic Gates](#number-systems-boolean-algebra--logic-gates-0-0)
6. [Modern Storage Interfaces (SATA, PCIe, NVMe)](#modern-storage-interfaces-sata-pcie-nvme-0-0)
7. [ARM Architecture & Mobile/Embedded Processors](#arm-architecture--mobileembedded-processors-0-0)
8. [Virtual Memory, Paging & Segmentation](#virtual-memory-paging--segmentation-0-0)
9. [Power Management & Dynamic Voltage-Frequency Scaling](#power-management--dynamic-voltage-frequency-scaling-0-0)
10. [Quantum Computing Architecture Basics](#quantum-computing-architecture-basics-0-0)

---

## Memory Hierarchy (RAM, ROM & Virtual Memory) (26, 26)

The **memory hierarchy** is how a computer arranges its different kinds of memory in layers, so that the CPU almost always finds what it needs in a fast, nearby layer instead of a slow, distant one. The idea rests on **locality of reference** — a program tends to reuse the same data and the same nearby addresses again and again, so keeping recently used data close to the CPU pays off.

### Levels, fastest to slowest

```
Registers  ->  Cache (L1/L2/L3)  ->  Main memory (RAM)  ->  Secondary storage (SSD/HDD)  ->  Tape/optical (backup)
```

- **Registers** sit inside the CPU itself — the fastest, smallest and most expensive storage, usually 16 to 64 bits each.
- **Cache memory** is a small block of very fast memory between the CPU and RAM, holding copies of frequently used data.
- **Main memory (RAM)** holds the programs and data currently running — much bigger than cache, but slower.
- **Secondary storage** (HDD, SSD) keeps everything permanently, even with the power off, but is far slower to reach.
- **Tertiary/backup storage** (magnetic tape, optical disc) is the slowest and cheapest, used mainly for archiving.

As you go down this list: capacity goes up, speed goes down, and cost per byte goes down.

| Level | Speed | Typical size | Volatile? |
|---|---|---|---|
| Register | Fastest (~1 cycle) | Bytes | Yes |
| Cache | Very fast | KB–MB | Yes |
| Main memory (RAM) | Fast | GB | Yes |
| Secondary storage | Slow | TB | No |
| Tape/optical | Slowest | TB+ | No |

### RAM (Random Access Memory)

RAM is the computer's temporary working memory. Data can be read, written and erased any number of times, but everything disappears the moment power is cut — it is **volatile**.

```
SRAM (Static RAM)              DRAM (Dynamic RAM)
Stores a bit in a flip-flop    Stores a bit as charge on a capacitor
Fast, no refresh needed        Needs refreshing thousands of times/sec
Expensive, low density         Cheaper, higher density
Used for CPU cache             Used for main memory
```

### ROM (Read Only Memory)

ROM is **non-volatile** — it keeps its contents even with the power off — and is normally written once (or rarely) and then only read. It typically holds the BIOS/firmware that boots the machine.

```
Mask ROM : written once at the factory, cannot be changed
PROM     : blank chip the user can burn once
EPROM    : erasable with ultraviolet light, then reprogrammed
EEPROM   : erasable electrically, block by block
Flash    : an EEPROM variant erased in large blocks — used in SSDs, USB drives
```

| Point | RAM | ROM |
|---|---|---|
| Volatility | Volatile | Non-volatile |
| Read/write | Both | Mostly read only |
| Speed | Faster | Slower |
| Used for | Running programs and data | Firmware/BIOS, permanent instructions |
| Cost per bit | Higher | Lower |

### Virtual memory

Virtual memory lets a program behave as though it has a large, continuous block of memory, even when physical RAM is smaller and fragmented. It is managed by the **Memory Management Unit (MMU)**, which translates the virtual addresses the CPU generates into real physical addresses.

```
Paging        : memory is split into fixed-size PAGES; unused pages are swapped
                out to disk, and only needed pages are kept in RAM
Segmentation  : memory is split into variable-size SEGMENTS (code, data, stack),
                each with its own base and limit
```

- Advantages: a program need not fit entirely in RAM; unused parts are simply left on disk; it avoids external fragmentation and simplifies memory management for the OS.
- Disadvantages: swapping data between RAM and disk is slow (**thrashing** happens when this swapping dominates); a crash mid-swap risks losing data.

```mermaid
flowchart TD
    A[CPU Registers] --> B[Cache L1/L2/L3]
    B --> C[Main Memory - RAM]
    C --> D[Secondary Storage - SSD/HDD]
    D --> E[Tape / Optical Backup]
```
As the diagram shows, data drifts down this ladder when it is not needed soon, and is pulled back up whenever the CPU asks for it again.

*Source (GfG): Memory Hierarchy Design and Its Characteristics, RAM vs ROM, Virtual Memory in Operating System — https://www.geeksforgeeks.org/computer-organization-architecture/memory-hierarchy-design-and-its-characteristics/, https://www.geeksforgeeks.org/computer-science-fundamentals/difference-between-ram-and-rom/, https://www.geeksforgeeks.org/operating-systems/virtual-memory-in-operating-system/*

**Previous MCQ questions:**
- **Considering computer memory speed, which one is correct order from highest to lowest?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*
- **An increase in a computer's RAM leads to a typical improvement in performance because:** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **Out of all the following, which one isn't a form of memory?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **Which among the following is the fastest memory in a computer that holds information?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*
- **Which mode of memory access is the fastest?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*
- **Which of the following causes the average memory access time to increase in a memory system with cache memory?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **Which of the following is not a nonvolatile storage device?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **SSDs are more durable than HDDs in extreme and harsh environments because** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*
- **The term LPDDR means-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **Which of the following uses the flip-flop circuit in a memory cell?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*
- **কোন বৈশিষ্ট্যের কারণে অজগ স্থায়ী স্মৃতি-স্টোরেজ হিসেবে ব্যবহার অনুপযোগী?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **Which of the following memory devices is not reprogrammable?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*
- **There is a RAM issue on a PC/laptop. Which of the following symptom(s) might be an indication of RAM issue?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **A solid-state drive (SSD) is a newer, faster type of device that stores data on instantly-accessible ________.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **Which factor is not affecting the processing speed of a computer system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*
- **Main Memory কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)]*
- **নিচের কোনটি সবচেয়ে দ্রুত Data transfer করতে পারে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **Arithmetic and Logical operation এর ডাটা কাজের সময় কোথায় রাখা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*
- **Which one can be used for read only?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*
- **Which is the faster memory?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*
- **Which of the following terms is the most closely related to main memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)]*
- **Which unit holds data permanently?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Magnetic tape can serve as—** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **Which of the following is internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*
- **Which of the following memories needs refreshing?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*
- **Which memory is called as primary memory?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*

**Previous Written questions:**
- **Compare RAM, ROM, cache memory, and secondary storage in terms of speed and usage.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Difference between SRAM & DRAM also write Differences Cache Memory vs Flash Memory.** *[BUET Assistant Programmer 21.06.2025 compact it 1434 (ET: BUET)]*
- **DRAM stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **What is stand for EEPROM?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **কম্পিউটার স্মৃতি বলতে কী বোঝায়? কম্পিউটারের স্মৃতির শ্রেণিবিভাগ আলোচনা করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 405 (ET: N/A)]*
- **Write down the difference between RAM and ROM.** *[DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)], [DMLC Assistant Teacher (ICT) 2021 compact it 826 (ET: N/A)]*
- **Differentiate among CPU register, Cache memory, Main memory and Secondary memory.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 510 (ET: MIST)]*
- **What do you mean by memory organization? Write the different between SRAM and DRAM.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 558 (ET: BIBM)]*
- **What is dual channel RAM? Difference between single In-Line and Dual In-Line Memory Module.** *[BITAC Assistant Programmer 27.10.2023 compact it 559 (ET: BUTEX)]*
- **What is the difference between Dynamic RAM and Static RAM?** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 642 (ET: BUET)]*
- **Give classification of memory. Differentiate between RAM and ROM.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 664 (ET: N/A)]*
- **(গ) Primary Memory and Secondary Memory এর উদাহরণসহ তুলনামূলক আলোচনা করুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 705 (ET: N/A)]*
- **Write down the difference between SRAM and DRAM.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 718 (ET: N/A)]*
- **(ক) Data transfer rate এর ভিত্তিতে নিম্নোক্ত memory/storage device গুলোকে বেশী থেকে কম ক্রমানুসারে সাজান। (i) Flash drive (ii) SSD (iii) Cache memory (iv) DVD (v) RAM (vi) Magnetic HD** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*
- **Which of the following is non volatile memory? (a) SRAM (b) DRAM (c) ROM (d) HDD** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **(b) Here are given 4 types of different memory. Which memory is the faster? Write in sequence order in the following figure: Register, Hard disk, Cache, RAM.** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 821 (ET: BUET)]*
- **RAM and ROM difference লিখ?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*
- **(a) Write the difference between: (i) RAM and ROM (ii) Open source software and Proproetary software.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023-1024 (ET: N/A)]*
- **(b) Outline the functions performed by memory. List some factors upon which memory can be classified.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1024 (ET: N/A)]*
- **(c) Given below the list of some memory devices. Identify which are semi-conductor, optical and magnetic memory. CD, RAM, Floppy Disk, Hard Disk, ROM, DVD.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1024 (ET: N/A)]*
- **How Maximum size of memory (RAM) is needed that can be addressed by 32-bit system.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1031 (ET: BUET)]*
- **What is access time and transfer time?** *[Bangladesh Television Assistant Programmer 2019 compact it 1066 (ET: N/A)]*
- **(ক) Memory address register and Memory buffer register কী? Primary memory and Secondary memory-এর মধ্যে পার্থক্য লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1069-1070 (ET: N/A)]*
- **(b) Difference between SRAM and DRAM.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1134-1136 (ET: N/A)]*
- **Write the Memory faster access time memory in top and lowest access time memory is below from the following memory: [Cache Memory, Register Memory, Main Memory, Magnetic Tapes and Magnetic Disks.]** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1153 (ET: RUET)]*
- **Difference between ROM and RAM.** *[ICT Ministry Assistant Programmer 2017 compact it 1240-1241 (ET: N/A)]*

## CPU Architecture, ALU, Control Unit & Registers (11, 11)

The **CPU (Central Processing Unit)** is the "brain" of the computer. It is built from three main parts working together: the **ALU** does the calculations, the **Control Unit** directs everything, and a set of **registers** holds data the CPU is using right now.

### The three main parts

```
CPU = ALU + Control Unit + Registers
```

- **ALU (Arithmetic Logic Unit)** — a digital circuit that performs arithmetic (add, subtract) and logical (AND, OR, compare) operations. It takes input from registers, processes it, and stores the result back in a register.
- **Control Unit (CU)** — directs the CPU's operation by generating control signals. It fetches, decodes and coordinates execution, telling the ALU, registers and memory what to do and when.
- **Registers** — small, very fast storage locations inside the CPU that hold data, addresses and control information while an instruction is being processed.

### Important registers

| Register | Full name | Job |
|---|---|---|
| PC | Program Counter | Holds the address of the *next* instruction to fetch |
| IR | Instruction Register | Holds the instruction currently being decoded/executed |
| MAR | Memory Address Register | Holds the address about to be sent to memory |
| MDR | Memory Data Register | Holds the data being read from or written to memory |
| SP | Stack Pointer | Points to the top of the stack in memory |
| Accumulator | — | Holds one operand for the ALU and receives its result |
| GPRs | General Purpose Registers | Versatile, hold operands/results/addresses (R0, R1, ... Rn) |

- **Register width** matters: 8-bit registers suit simple work; 32-bit and 64-bit registers dominate modern processors and let the CPU handle much larger numbers and address far more memory in one step.

### The flag (status) register

The flag register is a special register whose individual bits ("flags") record facts about the last ALU operation, used mainly to make decisions (branches).

```
CF  Carry Flag       — set when addition overflows past the top bit / subtraction borrows
PF  Parity Flag      — set when the result has an even number of 1-bits
AF  Auxiliary Carry  — carry out of the low nibble (used in BCD arithmetic)
ZF  Zero Flag        — set when the result is exactly zero
SF  Sign Flag        — set when the result is negative
OF  Overflow Flag    — set when a signed result overflows its register width
TF/IF/DF — trap, interrupt-enable and direction flags (control flags, not status)
```

### Control unit design

```
Hardwired CU        : fixed logic circuits (gates, flip-flops) generate control
                       signals directly. Fast, but hard to change once built.
Microprogrammed CU   : control signals come from tiny stored "microinstructions"
                       in a control memory. Slower, but flexible and easy to modify.
```

```mermaid
flowchart LR
    M[Main Memory] -->|instruction| CU[Control Unit]
    CU -->|control signals| ALU
    CU -->|control signals| REG[Registers]
    REG <--> ALU
    ALU -->|result| REG
```
The control unit reads each instruction and steers the ALU and registers through the steps needed to carry it out.

*Source (GfG): Different Classes of CPU Registers, Introduction of Control Unit and its Design, Introduction of ALU and Data Path — https://www.geeksforgeeks.org/computer-organization-architecture/different-classes-of-cpu-registers/, https://www.geeksforgeeks.org/computer-organization-architecture/introduction-of-control-unit-and-its-design/, https://www.geeksforgeeks.org/computer-organization-architecture/introduction-of-alu-and-data-path/*

**Previous MCQ questions:**
- **Which of the following is temporary storage used to hold data that is used for arithmetic and logical operations and storing its results?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*
- **______ are used to quickly accept, store and transfer data and instructions that are being used immediately by the CPU.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*
- **Which of the following registers is loaded with the contents of the memory location pointed by the PC?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*
- **Which one is not the flag of the 8086 Microprocessor?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **Sequence Control Register আর কি নামে পরিচিত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **Microprocessor এর কোন অংশে ALU থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*
- **নিচের কোন Operation টি CPU তে দ্রুত কাজ করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **Register circuit is not use in-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*
- **ALU stores the computed result immediately in** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*
- **Central Processing Unit is combination of-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **The control unit of a microprocessor-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*

**Previous Written questions:**
- **ALU কী? এর কার্যপদ্ধতি চিত্রসহ বর্ণনা করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 405 (ET: N/A)]*
- **CPU এর অর্থ কি? এর কয়টি অংশ ও কি কি?** *[BPSC Computer Operator 2021 compact it 780 (ET: N/A)]*
- **Central Processing Unit (CPU) -এর প্রধান কাজ কী? একটি চিত্রের সাহায্যে CPU-এর বিভিন্ন অংশ বর্ণনা করুন?** *[41th BCS 2021 compact it 884 (ET: N/A)]*
- **Explain the functions of ALU and Control Unit of a Computer.** *[Multiple Ministry Assistant Programmer 2017 compact it 1229 (ET: N/A)]*
- **a) Describe the central processing parts of a computer with a diagram.** *[Ministry of Finance Programmer 2013 compact it 1270 (ET: N/A)]*
- **Flag Register কী? Intel 8086 Microprocessor-এর Control Flag গুলোর কাজ লিখুন।** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 697 (ET: DPI)]*
- **Explain four type of register.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 719 (ET: N/A)]*
- **When does the parity bit occur in the microprocessors? What does it do?** *[SGFL Assistant General Engineer 2021 compact it 937 (ET: BUET)]*
- **১২. 8086 মাইক্রোপ্রসেসর এর Flag Register কত বিটের?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*
- **What is Register? Write down the name of 5 CPU Register.** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1018 (ET: N/A)]*
- **In an arithmetic operation the result has even number of 1s and for another operation the result is zero. Now write the the present status of the flag register.** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1120-1121 (ET: BUET)]*

## Secondary Storage (HDD, SSD & Optical Media) (12, 10)

**Secondary storage** keeps data permanently — even with the power off — unlike RAM. The two dominant types today are the mechanical **hard disk drive (HDD)** and the electronic **solid-state drive (SSD)**, plus older **optical discs**.

### Hard Disk Drive (HDD)

An HDD stores data magnetically on spinning circular **platters**, read and written by a moving **head**.

```
Platter -> divided into concentric TRACKS -> each track divided into SECTORS
A CYLINDER is the set of tracks at the same radius across all platter surfaces
```

- **Seek time** — time to move the head to the right track (the slowest part of an access).
- **Rotational latency** — time waiting for the right sector to spin under the head.
- **Transfer rate** — how fast data streams once the head is positioned; `transfer rate = bytes per track × revolutions per second`.

### Solid State Drive (SSD)

An SSD has no moving parts. It stores bits electrically in **NAND flash** memory, built from **floating-gate transistors** that trap electrons to represent a 0 or 1 with no power needed to hold the charge.

```
SLC : 1 bit/cell   — fastest, most durable, most expensive
MLC : 2 bits/cell
TLC : 3 bits/cell  — common in consumer drives
QLC : 4 bits/cell  — cheapest, slowest, least durable
```

### HDD vs SSD

| Point | HDD | SSD |
|---|---|---|
| Technology | Spinning magnetic platters | NAND flash chips |
| Speed | Slower | Much faster |
| Moving parts | Yes | None |
| Durability/shock resistance | Lower | Higher |
| Noise & power | More noise, more power | Silent, low power |
| Cost per GB | Cheaper | More expensive |
| Best for | Bulk/cheap storage, archives | OS drive, speed-critical work |

### Optical media

CDs, DVDs and Blu-ray discs store data as microscopic **pits and lands** on a spiral track, read by a laser: a transition between a pit and a land is read as a 1, no transition as a 0.

```
CD      : 780 nm infrared laser -> ~700 MB
DVD     : 650 nm red laser      -> 4.7 GB per layer
Blu-ray : 405 nm blue-violet laser -> 25 GB per layer
```
A shorter laser wavelength focuses to a smaller spot, so more pits fit in the same disc area — which is why Blu-ray holds far more than a DVD.

```mermaid
flowchart TD
    A[Secondary Storage] --> B[HDD - magnetic platters]
    A --> C[SSD - NAND flash]
    A --> D[Optical - CD/DVD/Blu-ray]
    B --> E[Cheap, large, slower]
    C --> F[Fast, durable, costlier]
    D --> G[Removable, low capacity]
```
Each branch trades speed and durability against cost and capacity differently.

*Source (GfG): Hard Disk Drive (HDD) vs Solid State Drive (SSD), Introduction to Solid-State Drive (SSD) — https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hard-disk-drive-hdd-and-solid-state-drive-ssd/, https://www.geeksforgeeks.org/computer-organization-architecture/introduction-to-solid-state-drive-ssd/*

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

## RAID Architecture & Storage (5, 15)

**RAID (Redundant Array of Independent Disks)** combines several physical disks into one logical unit, to boost speed, add fault tolerance, or both. Data is spread across the disks instead of sitting on just one, so drives can work in parallel and, in most levels, survive a drive failure.

### The main RAID levels

| Level | Technique | Min. disks | Fault tolerance | Usable capacity | Notes |
|---|---|---|---|---|---|
| RAID 0 | Striping | 2 | None | 100% (N×B) | Fastest, but one failed disk loses everything |
| RAID 1 | Mirroring | 2 | 1 disk (per pair) | 50% | Exact duplicate on each disk |
| RAID 2 | Bit striping + Hamming code | 3+ | 1 disk | (N−p)×B | Rare in practice |
| RAID 3 | Byte striping + dedicated parity | 3+ | 1 disk | (N−1)×B | Good for large sequential transfers |
| RAID 4 | Block striping + dedicated parity | 3+ | 1 disk | (N−1)×B | Parity disk is a bottleneck |
| RAID 5 | Block striping + distributed parity | 3 | 1 disk | (N−1)×B | Most common; parity spread over all disks |
| RAID 6 | Block striping + double distributed parity | 4 | 2 disks | (N−2)×B | Extra safety margin |
| RAID 10 | Mirror + stripe | 4 | 1 per mirrored pair | 50% | Fastest with redundancy; costly |

### How the key ones work

```
RAID 0 (Striping)        RAID 1 (Mirroring)        RAID 5 (Distributed parity)

Disk A: A1 A3 A5          Disk A: A1 A2 A3           Disk A: A1 A2 P3
Disk B: A2 A4 A6          Disk B: A1 A2 A3           Disk B: A4 P2 A5
                          (identical copies)         Disk C: P1 A3 A6
                                                      (parity rotates across disks)
```

- **RAID 0** splits data into blocks spread across all disks — highest speed and full capacity, but **zero redundancy**: one disk failure loses everything.
- **RAID 1** writes the same data to two (or more) disks — an exact mirror, so one disk can fail with no data loss, at the cost of half the raw capacity.
- **RAID 5** stripes data and calculates a **parity block (using XOR)** for each stripe, rotating which disk holds the parity so no single disk becomes a bottleneck. Any one lost disk can be rebuilt from the rest.
- **RAID 6** is RAID 5 with a *second* parity block, so it survives *two* simultaneous disk failures.
- **RAID 10** first mirrors pairs of disks (RAID 1), then stripes across those mirrored pairs (RAID 0) — very fast and safe, but half the capacity is lost to mirroring.

### RAID controllers

```
Hardware-based : a dedicated RAID card does the work — fast, independent of the CPU
Software-based : the OS/CPU manages the array — cheaper, but slower
Firmware-based : built into the motherboard BIOS — a middle ground ("fake RAID")
```

RAID is used in database and server storage mainly to **improve performance** (parallel disk access) and to **protect data** (mirroring or parity let a failed disk be replaced without losing anything) — not as a substitute for backups, since it does not protect against accidental deletion or a whole-array disaster.

```mermaid
flowchart LR
    D1[Disk 1] --- R[RAID Controller]
    D2[Disk 2] --- R
    D3[Disk 3] --- R
    R --> S[Striping - speed]
    R --> M[Mirroring - redundancy]
    R --> P[Parity - recoverable redundancy]
```
The controller decides, level by level, whether to chase speed, safety, or a balance of both.

*Source (GfG): RAID (Redundant Arrays of Independent Disks) — https://www.geeksforgeeks.org/dbms/raid-redundant-arrays-of-independent-disks/*

**Previous MCQ questions:**
- **Which RAID level creates a mirror of all disks for storing data?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*
- **The fastest read/write time and most efficient data storage of any disk array type is:** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*
- **How does RAID provide data protection?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **Why RAID is used in database storage?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*
- **What is the name of below RAID?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*

**Previous Written questions:**
- **Which RAID level is best and why?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 319 (ET: N/A)], [BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **Striping with parity is done in which level of RAID.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **Concept of RAID, Relevance in Database, Uses in Database, is it possible?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 319 (ET: N/A)]*
- **How to solve drive failure in RAID?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1454 (ET: BUET)]*
- **Explain the purpose of RAID.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 564 (ET: N/A)]*
- **What do you mean by RAID? Write the difference types of RAID level.** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 595 (ET: N/A)]*
- **What is RAID technology? Why it's important Server in data center?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 555 (ET: BIBM)]*
- **(a) Compare RAID 1 and RAID 5 levels. Which one you prefer? Why?** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 691 (ET: N/A)]*
- **What is RAID?** *[BKSP Assistant Programmer 03.12.2022 compact it 730 (ET: N/A)]*
- **What is RAID? What is the classification of RAIDs? Difference between RAID 1 and RAID 5 using illustration.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*
- **What is RAID technology? Describe about the advantages of RAID technology.** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 820 (ET: BUET)]*
- **Why necessary to use RAID? If you choose a RAID level for an organization with huge data process. Justify your answer?** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 854 (ET: N/A)]*
- **Your office need some storage device. Highest capacity 500GB. Two system backup of 30GB. Using RAID 1, Explain how many storage devices will need?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*
- **What is RAID level? Write down of RAID level 0, level 1 and level 5?** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1159 (ET: BUET)]*
- **Describe RAID level.** *[Dutch Bangla Bank Ltd. Probationary Officer (Software) 2018 compact it 1199 (ET: N/A)]*

## Cache Memory & Mapping Techniques (1, 15)

**Cache memory** is a small block of very fast memory sitting between the CPU and main memory, holding copies of the data and instructions the CPU has used recently — so the next access to that same data is much quicker. It works because of **locality of reference**: programs tend to reuse the same, or nearby, data repeatedly.

### Cache levels

```
L1 : built into the CPU core itself — smallest, fastest, checked first
L2 : a bit larger and slightly slower, sometimes per-core, sometimes shared
L3 : larger still, shared by all cores, slower than L1/L2 but far faster than RAM
```

### Hits, misses and performance

```
Cache Hit  : the CPU finds the data already in cache -> served instantly
Cache Miss : the data is not in cache -> fetched from slower main memory, and
             a copy is placed in the cache for next time

Hit Ratio  = hits / (hits + misses)
Miss Ratio = 1 - Hit Ratio

AMAT (Average Memory Access Time) = hit time + (miss rate x miss penalty)
```
A small rise in the hit ratio can noticeably speed up the whole system, because a miss can cost tens of times longer than a hit.

### Cache mapping techniques

How a block of main memory is placed into a cache line is decided by the **mapping technique**.

```
1. Direct Mapping
   Each memory block maps to exactly ONE fixed cache line:
        cache line = (block number) MOD (number of cache lines)
   Simple and fast, but two blocks that map to the same line keep evicting
   each other even if other lines are free.

2. Fully Associative Mapping
   A memory block may go into ANY free cache line. Very flexible and gives
   the best hit ratio, but every line's tag must be checked on every access,
   which needs expensive comparison hardware.

3. Set-Associative Mapping
   A middle ground: cache lines are grouped into SETS (say, sets of 2 or 4
   lines); a block maps to one fixed SET, but can sit in any line within
   that set:
        set number = (block number) MOD (number of sets)
   This is what most real CPU caches use, balancing speed and flexibility.
```

### Cache coherence (in multi-core / multi-processor systems)

When several processors each cache their own copy of the same memory block, their copies can disagree after one of them writes — the **cache coherence problem**. The standard fix is the **MESI protocol**, where every cache line is in one of four states:

```
M (Modified)  : only this cache has the block, and it has been changed
E (Exclusive) : only this cache has the block, unchanged
S (Shared)    : several caches hold identical, unmodified copies
I (Invalid)   : this copy is stale and must not be used
```
When one processor writes to a Shared block, it broadcasts an invalidate signal, so every other cache marks its copy Invalid and must re-fetch the new value on its next read.

```mermaid
flowchart TD
    CPU -->|checks first| L1[L1 Cache]
    L1 -->|miss| L2[L2 Cache]
    L2 -->|miss| L3[L3 Cache]
    L3 -->|miss| RAM[Main Memory]
    RAM -->|data copied back up| L1
```
A request climbs down the levels only as far as it must, and the fetched data is copied back up so the next request is faster.

*Source (GfG): Cache Memory in Computer Organization, Cache Coherence Protocols in Multiprocessor System — https://www.geeksforgeeks.org/computer-organization-architecture/cache-memory-in-computer-organization/, https://www.geeksforgeeks.org/computer-organization-architecture/cache-coherence-protocols-in-multiprocessor-system/*

**Previous MCQ questions:**
- **Microprocessor reference that are available in the cache are called ________:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*

**Previous Written questions:**
- **(d) What is cache memory? Explain the concepts of cache memory.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 73-74]]*
- **Explain the difference between a "Compulsory Miss" (Cold Miss) and a "Capacity Miss" in cache memory.** [SO IT 25-07-2026]
- **(d) What is cache memory? Explain the concepts of (i) Cache hit and (ii) Cache miss.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*
- **Write advantage and disadvantage of direct mapping and associative mapping between cache memory and main memory.** *[BCIC Assistant Programmer 14.02.2025 compact it 1330 (ET: BUET)]*
- **How many total bits are required for a direct mapped cache with 16KB of data and 4-word blocks? Assuming a 32 bit address?** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 421 (ET: BIBM)]*
- **6.3 Explain the difference between a "Compulsory Miss" (Cold Miss) and a "Capacity Miss" in cache memory.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **Write Concept of cache memory in computer. How its change performance of computer?** *[BITAC Assistant Programmer 27.10.2023 compact it 559 (ET: BUTEX)]*
- **Suppose we have a 16 KB of data in a direct mapped cache with 4 word blocks. Determine the size of the tag, index and offset fields if we are using a 32-bit architecture.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 439 (ET: BIBM)]*
- **What is the use of cache memory?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*
- **Some of the factors determine the performance of a computer system. Cache memory is one of them. Why cache memory is one of the factors to determine the performance of a computer system?** *[BTRC Assistant Director (Technical) 2021 compact it 807 (ET: IBA)]*
- **Assume that for a certain processor, a read request takes 50 nanoseconds on a cache miss and 5 nanoseconds on a cache hit. Suppose while running a program, it was observed that 80% of the processor's read requests result in a cache hit. The average read access time in nanoseconds is ______.** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 864 (ET: BUET)]*
- **Cache memory কী কাজে ব্যবহৃত হয়? Compiler and Interpreater -এর মধ্যে পার্থক্য লিখুন।** *[41th BCS 2021 compact it 880-881 (ET: N/A)]*
- **(ii) Cache Memory কী? Computer এর main memory-এর সাথে এর পার্থক্য কী?** *[BPSC Assistant Network Engineer 2020 compact it 951-952 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*
- **If main memory access time is 100ns, cache access time is 50 ns, cache hit rate is 90% then what is the average time to read from memory?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1228 (ET: N/A)]*
- **Explain how cache memory is used to increase the processing speed of computer.** *[Multiple Ministry Assistant Programmer 2017 compact it 1230-1231 (ET: N/A)]*

## Assembly Language & Addressing Modes (8086) (5, 8)

**Assembly language** is a low-level, human-readable form of a processor's machine instructions — one assembly line usually becomes one machine instruction. An **addressing mode** is the rule an instruction uses to say *where* its operand actually is.

### Basic instruction format

```
[label:]   mnemonic   operand1, operand2   [; comment]

START:     MOV  AX, BX     ; copy BX into AX
```
The **mnemonic** (MOV, ADD, JMP...) is the operation, the **operands** are what it works on, and text after `;` is a comment ignored by the assembler.

### The 8086's addressing modes

```
1. Immediate    : the operand is a constant written right in the instruction
                       MOV AX, 1234H        ; AX <- 1234H
2. Register     : the operand is inside a CPU register
                       MOV AX, BX           ; AX <- BX
3. Direct       : the instruction carries the memory OFFSET directly
                       MOV AX, [1234H]      ; AX <- contents of memory 1234H
4. Register Indirect : the offset is held inside BX, SI or DI
                       MOV AX, [BX]
5. Based        : base register (BX/BP) plus a displacement
                       MOV AX, [BX+4]
6. Indexed      : index register (SI/DI) plus a displacement
                       MOV AX, [SI+4]
7. Based Indexed : base register plus index register together
                       MOV AX, [BX+SI]
8. Based Indexed with displacement : all three combined
                       MOV AX, [BX+SI+4]
9. Implied      : the operand is understood, not written at all — e.g. CLC
10. String      : uses SI/DI automatically for string instructions — MOVSB
```
- **Square brackets always mean "the contents of"** in 8086 assembly — `MOV AX, 1234H` loads the number itself (immediate), but `MOV AX, [1234H]` loads whatever is *stored at* address 1234H (direct). Forgetting the brackets is one of the most common beginner mistakes.

### Some common 8086 instructions

| Instruction | Meaning |
|---|---|
| `MOV` | Copy a value |
| `ADD` / `SUB` | Add / subtract |
| `ADC` | Add with carry (for numbers wider than one register) |
| `CMP` | Compare (subtract, but only set flags, don't store the result) |
| `TEST` | Bitwise AND, only for setting flags |
| `JMP` / `JE` / `JNZ` | Unconditional / conditional jumps |
| `PUSH` / `POP` | Put on / take off the stack |
| `XCHG` | Swap two operands' values |
| `LOOP` | Decrement CX and jump back while CX ≠ 0 |

Choosing the right addressing mode matters for speed: immediate and register modes need no memory access and are fastest, while modes that touch memory are slower but essential for working with arrays, records and pointers.

```mermaid
flowchart LR
    I[Instruction] --> M{Addressing mode}
    M --> R[Register - fastest]
    M --> Im[Immediate - constant in instruction]
    M --> D[Direct/Indirect - one memory access]
    M --> C[Based/Indexed - arrays & records]
```
Each mode is suited to a different kind of data: constants, registers, single variables, or structured data like arrays.

*Source (GfG): Addressing modes in 8086 microprocessor — https://www.geeksforgeeks.org/computer-organization-architecture/addressing-modes-8086-microprocessor/*

**Previous MCQ questions:**
- **START:MOV AX, BX একটি assembly language instruction এখানে MOV হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of the register?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*
- **Consider the following program fragment in assembly language:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
- **Which is the immediate addressing mode in an 8086 microprocessor?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*
- **What is the difference between mnemonic codes & machine codes?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **(a) চয়ন করুন: (i) Propagation delay; (ii) Transmission delay;**
- **Explain the difference between direct, immediate, and register addressing modes in the 8086 microprocessor.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1424 (ET: E-Zone)]*
- **(খ) নিচের instruction দুটির মাঝে পার্থক্য লিখুন:** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **(b) Explain the operations of the following instructions: (i) ADC (ii) CMP (iii) JBE** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 691 (ET: N/A)]*
- **Assembly Language Instructions এর ক্ষেত্রে নিম্মোক্ত Instructions গুলোর কাজ লিখুন। ADC, XCHG, POP ও JNZ.** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1041 (ET: DPI)]*
- **Write down four common rules of Assembly language. Write different type of hazard.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1104 (ET: AUST)]*
- **Describe addressing mode of 8086 microprocessors.** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1225-1226 (ET: N/A)]*
- **Explain the instructions LDS, PUSHF, TEST and CLD.** *[Multiple Ministry Assistant Programmer 2017 compact it 1235 (ET: N/A)]*

## Bus Architecture & Interfaces (Address, Data, Control, USB) (8, 4)

A **bus** is the shared communication pathway — wires, circuits or cables — that links the CPU, memory and I/O devices, so data does not need a separate dedicated wire between every pair of components.

### The three system buses

```
Address Bus  : UNIDIRECTIONAL — carries the memory address the CPU wants to
               read/write. Its WIDTH decides how much memory can be addressed:
               n address lines -> 2^n addressable locations
                    16-bit address bus -> 64 KB
                    20-bit address bus -> 1 MB

Data Bus     : BIDIRECTIONAL — carries the actual data between CPU, memory
               and I/O. Its WIDTH decides how much data moves per cycle:
               16-bit data bus moves 16 bits at once, 32-bit moves 32, etc.

Control Bus  : carries control/timing signals — read, write, interrupt
               request, clock, bus-grant — that coordinate the other two buses.
```

| Bus | Direction | Carries | Width decides |
|---|---|---|---|
| Address | One-way (CPU → memory/IO) | Memory locations | Max. addressable memory |
| Data | Two-way | Actual data | Data moved per cycle |
| Control | Both | Read/write/interrupt signals | — |

Together these three form the **system bus**, the main communication path between the processor and everything else.

### USB (Universal Serial Bus)

USB is the industry-standard serial bus for connecting peripherals (keyboards, storage, phones) to a computer, replacing older serial and parallel ports. It was created in 1994-96 by a group of companies including Intel, Microsoft and IBM, and is largely **self-configuring** — the user does not set IRQs or addresses manually.

```
USB 1.1 : 12 Mbps
USB 2.0 : 480 Mbps (High Speed)
USB 3.0 : 5 Gbps  (SuperSpeed)
USB 3.1 : 10 Gbps
```

### Other expansion buses

```
PCI / PCIe : connects graphics cards and other high-speed expansion cards
             to the motherboard — PCIe uses point-to-point serial "lanes"
SCSI       : an older bus for connecting drives and other peripherals
```

```mermaid
flowchart LR
    CPU --Address Bus--> MEM[Memory]
    CPU <--Data Bus--> MEM
    CPU --Control Bus--> MEM
    CPU --Control Bus--> IO[I/O Devices]
    CPU <--Data Bus--> IO
```
The address bus says *where*, the data bus carries *what*, and the control bus says *when and how* — all three must act together for a single memory access to complete.

*Source (GfG): What is a Computer Bus?, What is USB (Universal Serial Bus)? — https://www.geeksforgeeks.org/computer-organization-architecture/what-is-a-computer-bus/, https://www.geeksforgeeks.org/computer-networks/universal-serial-bus-usb/*

**Previous MCQ questions:**
- **The address bus flow in——** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*
- **Communication path between a computer microprocessor and main memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*
- **Intel 8086 microprocessor এর বহিঃস্থ Address bus এর width কত bit হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **What is the Address bit for an 8-bit Microprocessor?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*
- **Physical connection between Microprocessor Memory and other parts is called-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*
- **A single communication system that transfers and connects the data between major components inside a computer is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*
- **USB stands for-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*
- **Which bus used to connect the monitor to the CPU?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*

**Previous Written questions:**
- **Maximum three word complete this below section:** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 431 (ET: BUET)]*
- **(খ) Typical মাইক্রোকম্পিউটারে কী কী বাস থাকে। একটি মাইক্রোপ্রসেসর এর সাথে RAM, ROM এবং I/O এর কানেকশন বাস এর মাধ্যমে দেখাও।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 777 (ET: N/A)]*
- **(ক) System bus কী? বিভিন্ন প্রকার System bus সম্পর্কে সচিত্র আলোচনা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1076 (ET: N/A)]*
- **Write down the necessary components of a USB bus with block diagram.** *[ICT Ministry Assistant Programmer 2017 compact it 1237 (ET: N/A)]*

## Microprocessor Fundamentals & Microcontroller (1, 9)

A **microprocessor** is a programmable chip that takes input, performs arithmetic/logic operations, and produces output — it is the CPU of a general-purpose computer, built as a single integrated circuit.

### What a microprocessor does

```
1. Fetch  : gets the next instruction from memory
2. Decode : figures out what the instruction means
3. Execute: carries it out (an ALU operation, a memory access, a jump, ...)
```
It needs *external* support chips — RAM, ROM, I/O ports — to build a working computer around it.

### Microprocessor vs Microcontroller

A **microcontroller** packs a processor core *together with* memory (RAM/ROM) and I/O ports on the *same* chip, purpose-built for one embedded control job rather than general computing.

| Point | Microprocessor | Microcontroller |
|---|---|---|
| Contains | Only the processing unit | Processor + RAM/ROM + I/O ports, all on one chip |
| Needs external memory/IO | Yes | No (mostly self-contained) |
| Purpose | General-purpose computing | One specific control task |
| Cost & power | Higher | Lower |
| Typical architecture | Von Neumann | Harvard |
| Used in | Desktops, laptops, servers | Washing machines, cars, medical devices, IoT |
| Examples | Intel Core, AMD Ryzen | Arduino (AVR), PIC, 8051 |

- A microprocessor is chosen when the job needs real computing power and flexibility (a full OS, many programs). A microcontroller is chosen when the job is fixed and small (read a sensor, control a motor) and every extra cent and milliwatt matters.

```mermaid
flowchart TD
    subgraph Microprocessor
    CPU1[CPU only]
    end
    subgraph Microcontroller
    CPU2[CPU] --- RAM2[RAM]
    CPU2 --- ROM2[ROM]
    CPU2 --- IO2[I/O ports]
    end
```
The microprocessor needs everything else wired in separately; the microcontroller already has it built in — the core trade-off between flexibility and integration.

*Source (GfG): What's difference between Microcontroller (µC) and Microprocessor (µP)? — https://www.geeksforgeeks.org/electronics-engineering/whats-difference-between-microcontoller-%c2%b5c-and-microprocessor-%c2%b5p/*

**Previous MCQ questions:**
- **A hardware device that is capable of executing a sequence of instructions is known as:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*

**Previous Written questions:**
- **ছোট প্রসেসরের (Microprocessor) কাজ এক নজরে এবং কী কী?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **What is Microprocessor?** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*
- **Microprocessor কি? এর আবিষ্কারে তথ্য ও যোগাযোগ প্রযুক্তিতে কি ধরনের অগ্রগতি সাধিত হয়েছে ব্যাখ্যা করুন।** *[DMLC Assistant Teacher (ICT) 2021 compact it 827 (ET: N/A)]*
- **What is Microprocessor? Explain basic component of Microprocessor.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 868-869 (ET: N/A)]*
- **What exactly is a microcontroller? What distinguishes a microprocessor from a microcontroller? Mention the differences between RISC and CISC microprocessors.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 323 (ET: BIBM)]*
- **(ক) Microprocessor এবং Microcontroller এর মাঝে দুইটি পার্থক্য লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **Difference between Microprocessor and Microcontroller.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 870 (ET: N/A)]*
- **Microcontroller এবং Microprocessor এর মধ্যে Hardware Related পার্থক্য গুলো লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1041 (ET: DPI)]*
- **Difference between microprocessor and micro-controller.** *[Multiple Ministry Assistant Programmer 2017 compact it 1233 (ET: N/A)]*

## Instruction Pipelining & Hazards (1, 9)

**Pipelining** splits the execution of an instruction into several stages and overlaps consecutive instructions, so a different instruction occupies each stage at the same moment — like a factory assembly line. This lets a new instruction *finish* every clock cycle, even though each instruction still takes several cycles to pass all the way through.

### The classic 5-stage pipeline

```
IF (Fetch) -> ID (Decode) -> EX (Execute) -> MEM (Memory access) -> WB (Write back)

I1 | IF | ID | EX |MEM | WB |
I2      | IF | ID | EX |MEM | WB |
I3           | IF | ID | EX |MEM | WB |
I4                | IF | ID | EX |MEM | WB |
                       ^ from here, one instruction completes every cycle
```

- **Speed-up** ≈ number of pipeline stages, for a long enough program: `Speed-up = (n × k) / (k + n − 1)`, which approaches `k` (the stage count) as the number of instructions `n` grows large.
- Pipelining raises **throughput** (instructions finished per second), not the time any *single* instruction takes to finish.

### Pipeline hazards

A **hazard** is anything that stops the next instruction from starting exactly on time, forcing a **stall** (a wasted "bubble" cycle).

```
1. Structural hazard  : two instructions need the SAME hardware unit at once
                         (e.g. one instruction fetching from memory while
                         another reads data from the same memory)
   Fix: duplicate the resource — e.g. separate instruction and data caches

2. Data hazard         : an instruction needs a value an earlier instruction
                         hasn't finished computing yet
       ADD R1, R2, R3      ; R1 ready only after WRITE BACK
       SUB R4, R1, R5      ; needs R1 too early!
   Types: RAW (Read-After-Write, the common case), WAR, WAW (mainly in
          out-of-order processors)
   Fix: FORWARDING (send the ALU result straight to the next instruction,
        skipping the register write), or STALLING one cycle when forwarding
        can't help (e.g. right after a LOAD)

3. Control hazard      : a branch's outcome isn't known until partway through
                         the pipeline, so the CPU isn't sure which instruction
                         to fetch next
   Fix: BRANCH PREDICTION (guess, and flush the pipeline if wrong), or
        DELAYED BRANCHING (fill the slot with useful work)
```

| Hazard | Cause | Typical fix |
|---|---|---|
| Structural | Shared hardware resource | Duplicate the resource |
| Data | Result not ready yet | Forwarding, or a stall |
| Control | Branch outcome unknown | Branch prediction, pipeline flush |

Deeper pipelines can reach higher clock speeds, but a wrong branch guess then wastes more cycles — which is why very deep pipelines (like the Pentium 4's 31 stages) were eventually abandoned in favour of shorter, better-balanced ones.

```mermaid
flowchart LR
    IF[Fetch] --> ID[Decode]
    ID --> EX[Execute]
    EX --> MEM[Memory]
    MEM --> WB[Write Back]
```
Each stage hands its work to the next while starting on a new instruction itself, which is exactly what lets throughput rise even though each instruction's own journey stays the same length.

*Source (GfG): Basics of Pipelining, Pipeline Hazards — https://www.geeksforgeeks.org/computer-organization-architecture/basics-of-pipelining/, https://www.geeksforgeeks.org/computer-organization-architecture/pipeline-hazards/*

**Previous MCQ questions:**
- **Which is not pipeline hazard?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*

**Previous Written questions:**
- **Why do modern processor designs favor a multi-stage pipelined approach over a single-cycle implementation?** [SO IT 25-07-2026]
- **Write down the names of different stages of instruction pipelining in a multi-cycle datapath architecture. What is a data-hazard in a pipelined datapath?** *[BPSC (Ministry) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*
- **(c) Fill in the gaps RISC or CISC:** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 416 (ET: BUET)]*
- **Difference between mutliprocessor system and multi computer system, Explain Shared memory; discuss the two schemes to maintain cache coherence. What is pipelining? Explain the 4 stages of the pipeline.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 299 (ET: BIBM)]*
- **6.1 Why do modern processor designs favor a multi-stage pipelined approach over a single-cycle implementation?** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **How computer Architecture is characterized. What are the 5 stages of the DLX pipeline?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1049-1050 (ET: BUET)]*
- **“Pentium processor has a superscalar architecture.” Explain the meaning of statement.** *[Multiple Ministry Assistant Programmer 2017 compact it 1233 (ET: N/A)]*
- **Using pipeline calculate the value of fetch and execution cycle.** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*
- **What is pipelining? What is opcode and operand in machine code? Explain snooping cache.** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1277 (ET: N/A)]*

## CPU Performance & Instruction Cycle (3, 6)

The **instruction cycle** is the repeating sequence of steps a CPU follows to carry out one instruction, happening millions or billions of times a second.

```
1. FETCH   : PC's address goes to MAR -> memory sends the instruction back
             via MDR -> it is placed in the IR -> PC is incremented
2. DECODE  : the Control Unit reads the opcode in IR and works out the
             operation and the operands
3. EXECUTE : the ALU (or memory, or control flow) actually carries it out
```

### The CPU performance equation

```
CPU time = Instruction Count x CPI x Clock Cycle Time

         = (Instruction Count x CPI) / Clock Frequency
```
```
Instruction Count : how many instructions the program runs
CPI                : average Cycles Per Instruction
Clock Cycle Time   : 1 / clock frequency
```
- Improving *any one* of these three terms improves performance — instruction count depends on the compiler/ISA, CPI on the microarchitecture and memory system, and cycle time on the manufacturing/circuit technology.

### Worked example

```
1 billion instructions, 2 GHz clock
50% take 3 cycles, 30% take 4 cycles, 20% take 5 cycles

CPI = 0.50x3 + 0.30x4 + 0.20x5 = 3.7

Total cycles = 1e9 x 3.7 = 3.7e9
Execution time = 3.7e9 / 2e9 = 1.85 seconds

MIPS = Instruction Count / (time x 10^6) = 1e9 / 1.85e6 = ~540 MIPS
```

### Related formulas

```
Clock cycle time T = 1 / frequency
MIPS  = frequency / (CPI x 10^6)
AMAT  = hit time + miss rate x miss penalty
Amdahl's law : Speed-up = 1 / [ (1-P) + P/S ]
    P = fraction sped up, S = how much that fraction speeds up
```
**Amdahl's Law** matters because it shows a hard ceiling: even an *infinite* speed-up of 60% of a program only gives a 2.5x overall speed-up — the untouched 40% limits everything.

```mermaid
flowchart LR
    F[Fetch] --> D[Decode]
    D --> E[Execute]
    E -->|next instruction| F
```
This fetch-decode-execute loop is the CPU's basic heartbeat, and CPU performance is fundamentally about doing this loop faster, or doing more useful work per loop.

*Source (GfG): Primary Instruction Cycles, Cycles Per Instruction (CPI) — https://www.geeksforgeeks.org/computer-organization-architecture/different-instruction-cycles/, https://www.geeksforgeeks.org/computer-organization-architecture/cycles-per-instruction-cpi/*

**Previous MCQ questions:**
- **Suppose, the operating clock frequency of a typical CPU is 700 MHz and the number of clocks required for execution of three different instruction types are 4, 8, and 10. If the corresponding appearance rate of the instructions are 30%, 60% and 10%, respectively, how many MIPS does this CPU perform?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*
- **The processor reads an instruction from memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*
- **CPU fetches the instruction from memory according to value of-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*

**Previous Written questions:**
- **There was a CPU cycle math** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 400 (ET: BUET)]*
- **(খ) Clock cycle কী? একটি মাইক্রো-প্রসেসরের speed 3.5 GHz বলতে কী বোঝায়?** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **A program (or a program task) takes 1 billion instructions to execute on a processor running at 2 GHz. Suppose also that 50% of the instructions execute in 3 clock cycles, 30% execute in 4 clock cycles, and 20% execute in 5 clock cycles. What is the execution time for the program or task?** *[RAKUB Programmer (PO) 12.10.2021 compact it 847 (ET: N/A)]*
- **Operating system math: clock frequency 700MHz.** *[RAKUB Programmer (PO) 12.10.2021 compact it 852 (ET: N/A)]*
- **Computer A has 3.2GHz processing speed and it has 2.0 clock speeds in a program and at the same program Computer B has 2.4 GHz processing speed with 1.2 clock speed. Which computer will run faster and how much faster?** *[DESCO Assistant Engineer (CSE) 2019 compact it 1118-1119 (ET: BUET)]*
- **Write down factor of microprocessor speed?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124-1125 (ET: BREB)]*

## Multi-Core, Hyper-Threading & Processor Generations (3, 5)

A **core** is a real, physical processing unit on the chip, complete with its own ALU, registers and (usually) L1 cache. A **multi-core** processor packs several of these onto one chip so it can genuinely run several programs at the exact same instant.

```
Single-core -> Dual-core -> Quad-core -> Octa-core ...
```

### Hyper-Threading (Simultaneous Multithreading)

**Hyper-Threading** is Intel's technology that makes *one* physical core present itself to the OS as *two* logical processors, interleaving two threads on the same hardware.

```
+----------------------------------------+
|          One physical core              |
|  Thread 1 state     Thread 2 state      |  <- duplicated (registers, PC)
|          \             /                |
|      Shared execution units             |  <- NOT duplicated (ALU, cache)
+----------------------------------------+
```
- Why it helps: a thread often *stalls* (waiting on a cache miss or a mispredicted branch), leaving the core's hardware idle — Hyper-Threading fills those idle slots with the other thread's work.
- Typical gain: about **20–30%**, not 100%, because the two threads still share one core's real hardware.

| Point | Physical core | Logical (HT) thread |
|---|---|---|
| Hardware | Real, duplicated | Only register state duplicated |
| Parallelism | True | Interleaved on shared hardware |
| Performance gain | Nearly linear per core | ~20–30% |

"2 cores, 4 threads" means 2 real cores, each running 2 threads via Hyper-Threading — genuine parallelism from the cores, extra scheduling flexibility from the threads.

### Processor generations (Intel Core tiers)

```
i3 < i5 < i7 < i9   (entry -> mid -> high-end -> enthusiast, by cores/cache/clock)
```
The model number's leading digits give the **generation** (architecture age), which usually matters *more* than the tier: a newer i5 often beats an older i7, because years of architectural improvement outweigh the tier label.

```
i7 - 13   700   K
     ^     ^    ^
     |     |    +-- suffix (K=unlocked, U=low-power laptop, H=high-perf laptop)
     |     +------- SKU number within that generation
     +------------- generation (13 = 13th gen)
```

```mermaid
flowchart LR
    C1[Core 1] --> T1[Thread 1]
    C1 --> T2[Thread 2]
    C2[Core 2] --> T3[Thread 3]
    C2 --> T4[Thread 4]
```
Two physical cores, each split into two logical threads by Hyper-Threading — four threads the OS can schedule work onto, but only two cores' worth of real execution hardware underneath.

*Source (GfG): What is Hyper-Threading?, Difference between MultiCore and MultiProcessor System — https://www.geeksforgeeks.org/operating-systems/what-is-hyper-threading/, https://www.geeksforgeeks.org/operating-systems/difference-between-multicore-and-multiprocessor-system/*

**Previous MCQ questions:**
- **Which one is the 7$^{th}$ Generation intel processor?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 158 (ET: N/A)]*
- **Ice Lake CPU is intel’s code name for the processor of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*
- **In core i7-8650U processor, here U means:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*

**Previous Written questions:**
- **Core vs thread in networking?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*
- **Core i5 and i7 Microprocessor এর মধ্যে হার্ডওয়্যারগত মূল পার্থক্য কী?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*
- **What is Hyper threading? What is the use of it?** *[BOF Assistant Programmer 2022 compact it 733 (ET: MIST)]*
- **Now a day, core i3, i5, i7 and i9 CPUs are aavailable. The higher the number is that means powerful processor. What is hyper threading? What does 2 core and 4 thread means?** *[BTRC Assistant Director (Technical) 2021 compact it 808 (ET: IBA)]*
- **১৩. Core i7 জেনারেশন এর প্রসেসর এর উদাহরণ লিখ?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*

## RISC vs CISC Architecture (2, 4)

**RISC** and **CISC** are the two opposing philosophies for designing a processor's instruction set.

### RISC — Reduced Instruction Set Computer

```
Small set of SIMPLE, FIXED-length instructions
Each completes in about ONE clock cycle
LOAD-STORE architecture: only LOAD/STORE touch memory, everything else works
     on registers
MANY registers (32+)
HARDWIRED control unit (fast, no microcode)
Larger code, but efficient, predictable pipelining
```

### CISC — Complex Instruction Set Computer

```
Large set of COMPLEX, VARIABLE-length instructions
One instruction can do a lot (e.g. load + multiply + store in one instruction)
May take MANY clock cycles
Instructions can operate DIRECTLY on memory
FEWER registers (8-16)
MICROPROGRAMMED control unit (flexible, slower)
Smaller code, but harder to pipeline cleanly
```

### Side-by-side

| Point | RISC | CISC |
|---|---|---|
| Instruction set | Small, simple | Large, complex |
| Instruction length | Fixed | Variable |
| Cycles per instruction | ~1 | Many |
| Memory access | Only load/store | Most instructions |
| Registers | Many (32+) | Few (8–16) |
| Control unit | Hardwired | Microprogrammed |
| Pipelining | Easy | Difficult |
| Code size | Larger | Smaller |
| Power use | Low | Higher |
| Examples | ARM, RISC-V, MIPS | Intel x86, AMD64 |

### A worked comparison

```
Multiply two numbers held in memory:

CISC:  MULT [2:3], [5:2]      one instruction: load, multiply, store

RISC:  LOAD  R1, [2:3]
       LOAD  R2, [5:2]
       MUL   R1, R2
       STORE [2:3], R1        four simple, single-cycle instructions
```
The CISC line is shorter to write but takes many cycles and resists pipelining; the RISC version is longer but every step is one cycle and the pipeline stays full — usually ending up just as fast, or faster.

- Modern reality: today's x86 chips **decode** CISC instructions internally into small RISC-like **micro-operations**, so they are CISC on the outside but RISC-like inside. RISC still wins decisively on **performance per watt**, which is why ARM (RISC) dominates phones and, via Apple's M-series, now laptops too.

```mermaid
flowchart LR
    A[Instruction Set Philosophy] --> R[RISC]
    A --> C[CISC]
    R --> R1[Simple, fixed, 1 cycle]
    C --> C1[Complex, variable, many cycles]
```
The two philosophies made opposite bets about where to put the complexity — RISC puts it in the compiler, CISC puts it in the hardware.

*Source (GfG): RISC vs CISC — https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-risc-and-cisc/*

**Previous MCQ questions:**
- **Compared to CISC and RISC, processors (at the same clock) are -----** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*
- **At the same clock speed compared to CISC, RISC processor works ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 261 (ET: N/A)]*

**Previous Written questions:**
- **RISC stand for __________? Write two characteristics of it's?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **Difference between RISC and CISC.** *[NPCBL Executive Trainee (IT) 2022 compact it 644 (ET: BUET)]*
- **(ক) CISC and RISC processor বলতে কি বোঝেন?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1072 (ET: N/A)]*
- **What is CISC and RISC?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*

## I/O & Peripheral Interfacing (DMA, PPI, SPI) (2, 3)

A computer needs a way for the CPU to talk to peripherals — keyboards, disks, network cards. There are two broad styles, and a special fast path for bulk transfers.

### Memory-mapped vs isolated (port-mapped) I/O

```
Memory-mapped I/O : device registers share the SAME address space as memory.
                     The CPU uses ORDINARY load/store instructions to talk
                     to a device — no special instructions needed.

Isolated I/O       : devices have their OWN separate address space, reached
                     only by special IN / OUT instructions.
```

### DMA (Direct Memory Access)

DMA lets a peripheral transfer a block of data directly to/from main memory **without the CPU moving each word itself** — the CPU only sets it up and is freed to do other work while the transfer runs.

```
DMA controller holds:
    Address Register     : where in memory to read/write
    Word Count Register   : how many words to transfer
    Control Register      : read or write, and the transfer mode
```
```
CPU sets: start address, word count, direction -> gives the "go" signal
DMA controller then talks to memory directly, using the BUS GRANT signal
to take over the address/data bus from the CPU
```

Three transfer modes:
```
Burst mode          : the whole block moves at once; CPU is paused meanwhile
Cycle stealing mode  : one word at a time, CPU can run between transfers
Transparent mode     : transfers only when the CPU is otherwise idle
```

### 8255 PPI (Programmable Peripheral Interface)

The **8255** is a general-purpose chip that gives a microprocessor extra I/O ports to talk to the outside world (keyboards, ADC/DAC, etc.). It has **three 8-bit bidirectional ports** (A, B, C), each of which can be programmed as input or output.

### SPI (Serial Peripheral Interface)

SPI is a simple, fast synchronous serial bus used to connect a microcontroller to nearby chips (sensors, memory, displays) using just a few wires: clock (SCLK), data out (MOSI), data in (MISO) and a select line (SS) for each device.

```mermaid
flowchart LR
    CPU -->|sets up transfer| DMA[DMA Controller]
    DMA -->|direct access, bus granted| MEM[Main Memory]
    IO[I/O Device] <--> DMA
```
Once the CPU hands over the bus, the DMA controller moves the whole block on its own — the CPU only gets interrupted again when the job is finished.

*Source (GfG): Direct Memory Access (DMA) Controller in Computer Architecture, Programmable peripheral interface 8255 — https://www.geeksforgeeks.org/computer-organization-architecture/direct-memory-access-dma-controller-in-computer-architecture/, https://www.geeksforgeeks.org/programmable-peripheral-interface-8255/*

**Previous MCQ questions:**
- **Which feature is not applicable for memory mapped I/O?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **In a memory-mapped I/O system, which one is not present?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*

**Previous Written questions:**
- **Explain the necessary steps to communicate through a programmable peripheral interfacing device (8255 Microprocessor).** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 672 (ET: N/A)]*
- **(b) What is DMA? Why it is used for high-speed I/O devices?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1025-1026 (ET: N/A)]*
- **What is SPI (Serial Peripheral Interface)? What are the advantages over parallel interface?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1276 (ET: N/A)]*

## Bit-Width & Speed Comparisons (32-bit vs 64-bit) (1, 3)

A processor's **bit-width** (or word length) is how many bits its registers and internal data paths handle at once — 8-bit, 16-bit, 32-bit or 64-bit. It decides both how much data moves in one step and, crucially, how much memory the processor can address.

```
n-bit register/address bus  ->  2^n directly addressable values

32-bit  ->  2^32 = 4,294,967,296 addresses  =  4 GB max RAM
64-bit  ->  2^64 = about 18.4 quintillion addresses (practically unlimited)
```

### 32-bit vs 64-bit

| Point | 32-bit | 64-bit |
|---|---|---|
| Max. addressable RAM | 4 GB | Effectively unlimited (exabytes) |
| Register/data path width | 32 bits | 64 bits |
| Numbers handled per instruction | Smaller | Larger, in fewer steps |
| Software | 32-bit programs, some 16-bit | 32-bit and 64-bit programs |
| Typical era | 1990s–2000s | Standard since mid-2000s |
| Best for | Older/simple systems | Modern multitasking, large datasets |

- A 64-bit processor with a 32-bit operating system cannot use its full addressing power — the OS must also be 64-bit to unlock RAM above ~4 GB.
- Doubling the word width does **not** double raw speed by itself; it mainly raises how much data and how much memory can be handled per instruction, which matters most for large numbers, big datasets and heavy multitasking.

### Word length in general

```
8-bit  : 1 byte  — simple microcontrollers
16-bit : 2 bytes — early PCs, 8086
32-bit : 4 bytes — common desktop/embedded standard for decades
64-bit : 8 bytes — modern desktops, servers, phones
```
Comparing two processors purely by *clock speed* is misleading unless they share the same word-width and architecture — a 2.5 GHz 64-bit chip easily beats an old 3.5 GHz 32-bit one on real work.

```mermaid
flowchart LR
    A[32-bit CPU] -->|max| B[4 GB RAM]
    C[64-bit CPU] -->|max| D[Exabytes of RAM]
```
The width of the address bus, not the clock speed, is what actually sets the ceiling on how much memory a processor can ever use.

*Source (GfG): Difference Between 32-bit and 64-bit Operating Systems — https://www.geeksforgeeks.org/operating-systems/32-bit-vs-64-bit-operating-systems/*

**Previous MCQ questions:**
- **The word length of a computer is measured in-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*

**Previous Written questions:**
- **Discuss the factors that affect the Speed of a CPU.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 541 (ET: MIST)]*
- **Difference between 32 bit Microprocessor and 64 bit Microprocessor with example. What is the meaning of 2.40GHz Microprocessor? Differentiate among Core Intel i3, i5 and i7 processor. Why do you prefer SSD instead of HD?** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 508 (ET: MIST)]*
- **8-bit microprocessor and 16-bit microprocessor write the data and address widths?** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 864 (ET: BUET)]*

## GPU Architecture (0, 3)

A **GPU (Graphics Processing Unit)** is a processor built for doing *many* simple calculations **in parallel**, unlike a CPU, which is built to do a *few* complex calculations **in sequence**, very fast.

### CPU vs GPU, architecturally

| Point | CPU | GPU |
|---|---|---|
| Core count | Few (4–64), powerful | Thousands, simple |
| Design goal | Low latency for one task | High throughput for many tasks |
| Execution | Mostly sequential | Massively parallel (SIMD) |
| Control logic | Complex (branching, scheduling) | Simple, repeated across cores |
| Cache | Large (L1/L2/L3) | Small per core; relies on huge memory bandwidth |
| Best at | General logic, OS tasks, branching code | Graphics, matrix/vector math, AI training |

```
CPU : a few expert workers, each able to do any complicated job alone
GPU : thousands of simple workers, all doing the SAME simple job on
      different pieces of data at the same time
```

- A GPU consists of thousands of small **ALUs** grouped into cores, following a **Single Instruction, Multiple Data (SIMD)** model — one instruction is issued once, and applied across thousands of data elements in the same instant.
- This is exactly why GPUs suit **graphics rendering** (millions of similar pixel calculations), **scientific computing**, and modern **AI/machine learning** (matrix multiplication is the core operation, and it parallelises perfectly).
- A GPU is a poor fit for running an operating system or general branching code, which is why a computer still needs a CPU as its "brain" even with a powerful GPU installed.

```mermaid
flowchart TD
    subgraph CPU
    C1[Core] --- C2[Core] --- C3[Core] --- C4[Core]
    end
    subgraph GPU
    G[1000s of small cores in parallel]
    end
```
Few strong workers versus a huge crowd of simple ones — the right choice depends entirely on whether the job is sequential logic or massively repeatable math.

*Source (GfG): CPU vs GPU — https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-cpu-and-gpu/*

**Previous Written questions:**
- **b) Compare and contrast between CPU and GPU.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1342 (ET: N/A)]*
- **GPU stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **What is the function of GPU?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*

## 8086/8088 Architecture (1, 2)

The **Intel 8086** is a 16-bit microprocessor from the late 1970s, the founder of the entire x86 processor family that desktop and laptop CPUs still descend from today.

```
Data bus    : 16 bits
Address bus : 20 bits -> can address 2^20 = 1 MB of memory
```
A 16-bit register alone can only count up to 64 KB, so Intel used **segmentation** to stretch a 16-bit register into a full 20-bit physical address:

```
Physical address = Segment register x 16 + Offset

Example: CS = 1000H, IP = 2000H
         Physical address = 1000H x 10H + 2000H = 12000H
```

### Two internal units

```
BIU (Bus Interface Unit)     EU (Execution Unit)

Fetches instructions          Decodes and executes instructions
Manages the 4 segment         Contains the ALU, general-purpose
  registers (CS, DS, SS, ES)    registers, and the flag register
Calculates physical addresses  Requests memory access FROM the BIU
Holds a 6-byte prefetch queue  (never touches memory directly itself)
```
The BIU keeps fetching upcoming instructions into its 6-byte queue *while* the EU is still executing the current one — an early, simple form of **pipelining** that speeds the 8086 up compared to earlier, purely sequential designs like the 8085.

### 8085 vs 8086

| Point | 8085 (8-bit) | 8086 (16-bit) |
|---|---|---|
| Data bus | 8 bits | 16 bits |
| Address bus | 16 lines | 20 lines |
| Max memory | 64 KB | 1 MB |
| Internal design | Single unit | Split into BIU + EU |
| Instruction queue | None | 6 bytes (pipelining) |
| Segmentation | No | Yes (4 segment registers) |
| Instruction set | 74 instructions | 117 instructions |

The **8088** is internally identical to the 8086 but has only an 8-bit *external* data bus, which let IBM build the original PC with cheaper 8-bit support chips while still running the same 8086 software.

```mermaid
flowchart LR
    BIU[Bus Interface Unit] -->|prefetch queue| EU[Execution Unit]
    BIU -->|address/data| MEM[Memory]
    EU -->|requests access| BIU
```
The BIU works ahead of the EU, so fetching the next instruction overlaps with executing the current one instead of waiting for it to finish.

*Source (GfG): Architecture of 8086, Differences between 8085 and 8086 microprocessor — https://www.geeksforgeeks.org/computer-organization-architecture/architecture-of-8086/, https://www.geeksforgeeks.org/computer-organization-architecture/differences-8085-8086-microprocessor/*

**Previous MCQ questions:**
- **Intel 8086 মাইক্রোপ্রসেসর কত বিট রেজিস্টার থাকে?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*

**Previous Written questions:**
- **8086 microprocessor সম্বলিত একটি ডায়াগ্রাম বা ফিগার হতে ২টি পার্ট এর নাম উল্লেখ কর?** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
- **What are the difference between 8086 and 8088 microprocessors? Mention the flags of 8086 micriprocessor.** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1273-1275 (ET: N/A)]*

## 8085 Microprocessor & Edge Computing (0, 3)

### The 8085 microprocessor

The **Intel 8085** is an 8-bit microprocessor from the mid-1970s, historically important as one of the first widely used microprocessors and still taught as the classic simple architecture.

```
Data bus    : 8 bits
Address bus : 16 bits -> can address 2^16 = 64 KB of memory
Registers   : Accumulator (8-bit) + six general-purpose registers
              B, C, D, E, H, L (paired as BC, DE, HL for 16-bit work)
Interrupts  : 5 hardware interrupt lines — TRAP, RST 7.5, RST 6.5, RST 5.5, INTR
```
The 16-bit address bus is why the 8085 can reach exactly 64 KB — its register pairs are 16 bits wide, and that width naturally became the address width too.

### Effective (memory) addressing in register-based access

The 8085 mostly reaches memory **indirectly through a register pair**, most often the **HL pair** used as a pointer: the instruction gives no address at all, only says "use whatever address is currently sitting in HL." This is why HL is informally called the 8085's "memory pointer."

```
MOV A, M      ; A <- the byte at the memory address held in HL
```

### Edge computing

**Edge computing** processes data *near where it is generated* — on the device itself, or a nearby local server — instead of always sending it to a distant, centralised cloud data centre.

```
Cloud computing : device -> internet -> distant data centre -> back
                  (tens to hundreds of milliseconds)
Edge computing   : device -> local edge node -> decision
                  (a few milliseconds, and can work offline)
```

| Point | Cloud computing | Edge computing |
|---|---|---|
| Where processing happens | Central data centre | Near the data source |
| Latency | High (50–200 ms) | Low (1–10 ms) |
| Bandwidth needed | High | Low |
| Works offline | No | Yes |
| Best for | Heavy analysis, training models | Real-time decisions, filtering |

Reasons to use it: **low latency** (a self-driving car cannot wait for a distant server), **less bandwidth** (send only alerts, not the raw video stream), **works without the internet**, and **data privacy** (sensitive data can stay on-site). Cloud and edge are usually **complementary**: the edge handles instant decisions, and the cloud does the heavy long-term analysis and trains the models the edge later runs.

```mermaid
flowchart LR
    A[IoT device / sensor] --> B[Edge node - local processing]
    B -->|alerts / summaries only| C[Cloud data centre]
    B -->|instant decision| A
```
Most of the raw data never leaves the edge node — only the useful conclusions travel on to the cloud.

*Source (GfG): Architecture of 8085 microprocessor, Edge Computing — https://www.geeksforgeeks.org/computer-organization-architecture/architecture-of-8085-microprocessor/, https://www.geeksforgeeks.org/computer-networks/edge-computing/*

**Previous Written questions:**
- **(a) Edge Computing এর ধারণা সংক্ষেপে ব্যাখ্যা করুন।**
- **Intel 8085 ও Intel 8086 Microprocessor-এর সর্বোচ্চ ফিজিক্যাল মেমোরি ক্যাপাসিটি কত এবং কেন?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 697 (ET: DPI)]*
- **What is the difference between 8-bit (8085) and 16-bit (8086) microprocessor?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 865-866 (ET: BUET)]*

## Interrupts & Interrupt Handling (8259 PIC) (0, 0)

An **interrupt** is a signal that tells the CPU to pause whatever it is doing, go handle a more urgent event (a key press, a finished disk transfer, an error), and then resume exactly where it left off. This is far more efficient than the CPU constantly *polling* every device to check if it needs attention.

```
Normal execution: I1 -> I2 -> I3 -> I4 -> ...
Interrupt occurs after I2:
   I1 -> I2 -> [save state] -> ISR (Interrupt Service Routine) -> [restore state] -> I3 -> I4
```

### Why exams may ask this

Interrupts sit right next to the I/O topics (DMA, memory-mapped I/O) already common in this bank's questions, and Bangladeshi IT exams frequently ask about the 8259 PIC alongside the 8085/8086, so this is a natural next question once basic microprocessor I/O is covered.

### The 8259 Programmable Interrupt Controller (PIC)

The 8085 and 8086 alone can only manage a handful of hardware interrupt lines. The **8259 PIC** is a chip added specifically to multiply that capacity — it can manage up to **8 interrupt request lines (IRQs)**, and several 8259s can be cascaded for even more.

```
IRR (Interrupt Request Register) : records every device currently asking
ISR (In-Service Register)        : records the interrupt currently being handled
IMR (Interrupt Mask Register)    : records which interrupts are temporarily
                                    blocked ("masked")
Priority Resolver                : decides, among pending requests, which one
                                    the CPU should service next
```

### How an interrupt is handled

```
1. Device raises IRQ -> 8259 sets the bit in IRR
2. Priority Resolver picks the highest-priority pending request
3. 8259 signals the CPU (INT line)
4. CPU finishes its current instruction, saves its state (PC, flags) on the stack
5. CPU jumps to the matching Interrupt Service Routine (ISR)
6. ISR runs, handles the device, then executes a "return from interrupt"
7. CPU restores its saved state and resumes exactly where it paused
```

- **Maskable interrupts** can be deliberately ignored ("masked") by the program when it is doing something that must not be disturbed; **non-maskable interrupts (NMI)** cannot be turned off, and are reserved for critical events like a power failure.

```mermaid
flowchart LR
    D1[Device 1] --> PIC[8259 PIC]
    D2[Device 2] --> PIC
    D3[Device 3] --> PIC
    PIC -->|highest priority first| CPU
```
The PIC's whole job is to take many devices' requests and hand the CPU only one, in the right priority order, so the CPU never has to watch every device itself.

*Source (GfG): 8259 PIC Microcontroller, Block Diagram of 8259 Microprocessor — https://www.geeksforgeeks.org/8259-pic-microprocessor/, https://www.geeksforgeeks.org/computer-organization-architecture/block-diagram-of-8259-microprocessor/*

## Von Neumann vs Harvard Architecture (0, 0)

Every processor is built around one of two basic memory-organisation philosophies, and exams that already ask "what is Von Neumann/Harvard architecture" for the 8085/8086 topic could easily extend to a direct comparison question.

### Von Neumann architecture

Designed in 1945, this is the classic model where **program instructions and data share the same memory and the same bus**.

```
CPU <---one shared bus---> [ Instructions AND Data together in one memory ]
```
- Advantage: simple, cheap — one memory, one bus.
- Disadvantage: the **Von Neumann bottleneck** — the CPU cannot fetch an instruction and read/write data at exactly the same time, because they compete for the same bus.

### Harvard architecture

Uses **separate memories and separate buses** for instructions and data, so both can be accessed simultaneously.

```
CPU <---instruction bus---> [ Instruction Memory ]
CPU <---data bus--------->  [ Data Memory ]
```
- Advantage: faster, since fetch and data-access no longer wait on each other; also safer, since a data bug cannot accidentally corrupt program code.
- Disadvantage: more complex and more expensive, needing double the buses and memory controllers.

| Point | Von Neumann | Harvard |
|---|---|---|
| Memory | Shared (code + data) | Separate |
| Bus | One shared bus | Separate instruction/data buses |
| Simultaneous fetch + data access | No | Yes |
| Cost | Lower | Higher |
| Typical use | General-purpose CPUs (desktop, x86) | Microcontrollers, DSPs |

### Why it matters for this bank's microprocessors

The 8086 and most desktop CPUs are Von Neumann-style at the main-memory level, while a microcontroller (already a Group A topic in this bank) is usually Harvard-style internally — which is exactly why this comparison is a natural extension question.

```mermaid
flowchart LR
    subgraph VonNeumann
    CPU1[CPU] <--> M1[Shared Memory]
    end
    subgraph Harvard
    CPU2[CPU] <--> I2[Instruction Memory]
    CPU2 <--> D2[Data Memory]
    end
```
One shared road versus two separate ones for the same two kinds of traffic — the entire trade-off in one picture.

*Source (GfG): Difference between Von Neumann and Harvard Architecture — https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-von-neumann-and-harvard-architecture/*

## Flynn's Taxonomy & Parallel Processing (0, 0)

**Flynn's Taxonomy** classifies computer architectures by how many *instruction streams* and how many *data streams* they can process at the same moment — a natural next step once multi-core and GPU topics (already in this bank) raise the idea of parallelism.

### The four categories

```
              Single Data        Multiple Data
Single Instr.   SISD                SIMD
Multi Instr.    MISD                MIMD
```

- **SISD (Single Instruction, Single Data)** — one instruction, one data stream, processed one after another. A classic single-core, sequential computer.
- **SIMD (Single Instruction, Multiple Data)** — the *same* instruction runs on *many* processing elements at once, each on its own data. This is exactly how a **GPU** works, and how vector/matrix math is sped up.
- **MISD (Multiple Instruction, Single Data)** — several different operations applied to the *same* data stream. Rare in practice; used mainly in fault-tolerant systems that run the same data through several different checks.
- **MIMD (Multiple Instruction, Multiple Data)** — many processors, each running its own instructions on its own data, fully independently. Modern **multi-core** and multi-computer systems are MIMD.

```
MIMD splits further into:
    Shared-memory MIMD     : all processors see one memory space (easier to
                              program, harder to scale — an ordinary multicore PC)
    Distributed-memory MIMD : each processor has its own memory, linked by a
                              network (scales to huge clusters — a data centre)
```

| Category | Instruction streams | Data streams | Example |
|---|---|---|---|
| SISD | 1 | 1 | Old single-core PC |
| SIMD | 1 | Many | GPU, vector processors |
| MISD | Many | 1 | Rare — fault-tolerant systems |
| MIMD | Many | Many | Multi-core CPU, computer clusters |

```mermaid
flowchart TD
    F[Flynn's Taxonomy] --> S1[SISD - one at a time]
    F --> S2[SIMD - same op, many data]
    F --> M1[MISD - rare]
    F --> M2[MIMD - independent processors]
```
This classification is simply asking two questions at once: how many things is the machine *doing*, and how many pieces of *data* is it doing them to.

*Source (GfG): Flynn's Taxonomy — https://www.geeksforgeeks.org/computer-organization-architecture/computer-architecture-flynns-taxonomy/*

## Hardwired vs Microprogrammed Control Unit (0, 0)

The control unit is already part of this bank's core CPU-architecture topic; a direct comparison of its two design styles is a natural, commonly asked follow-up.

### Hardwired control unit

Built from fixed logic circuits — gates, flip-flops, decoders — wired to produce exactly the control signals each instruction needs, directly implementing Boolean logic in hardware.

```
Advantages    : very fast; no extra memory needed
Disadvantages : hard to modify — changing the instruction set means
                 redesigning the physical circuit
```

### Microprogrammed control unit

Control signals come from tiny stored programs called **micro-instructions**, held in a **control memory** (ROM or RAM), and read out step by step almost like a mini program running underneath the real instruction set.

```
Micro-instruction : one control word (one "step")
Micro-routine      : the full sequence of micro-instructions for ONE machine
                       instruction
Control store       : the memory holding all micro-routines
```
```
Advantages    : flexible — the instruction set can be changed or extended
                 just by rewriting the microcode
Disadvantages : slower, since each step needs an extra fetch from control
                 memory before it can act
```

Two microprogrammed variants: **horizontal** (each bit is its own signal — fast, but wide and wasteful) and **vertical** (signals are encoded and need a decoder — compact, but a little slower).

```
Speed ranking: Hardwired > Horizontal microprogrammed > Vertical microprogrammed
```

| Point | Hardwired | Microprogrammed |
|---|---|---|
| Speed | Faster | Slower |
| Flexibility | Low — fixed circuit | High — just rewrite microcode |
| Typical use | RISC processors | CISC processors |
| Cost to modify | Very high (redesign) | Low (reprogram) |

```mermaid
flowchart LR
    I[Instruction] --> H[Hardwired CU]
    I --> M[Microprogrammed CU]
    H --> HS[Fast, fixed circuits]
    M --> MS[Flexible, control memory lookup]
```
Hardwired control is a circuit that *is* the logic; microprogrammed control is a circuit that *reads* the logic from memory — the same trade-off between speed and flexibility that shows up everywhere in computing.

*Source (GfG): Hardwired and Micro-programmed Control Unit — https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-hardwired-vs-micro-programmed-control-unit/*

## Number Systems, Boolean Algebra & Logic Gates (0, 0)

Every microprocessor topic in this bank ultimately rests on binary logic, and Bangladeshi IT exams frequently include a basic digital-logic or number-system question alongside microprocessor questions, making this a very plausible next topic.

### Number systems

```
Binary      base 2  : digits 0,1                 e.g. 1010₂ = 10
Octal       base 8  : digits 0-7                 e.g. 12₈ = 10
Decimal     base 10 : digits 0-9                 the everyday system
Hexadecimal base 16 : digits 0-9, A-F             e.g. A₁₆ = 10
```
Conversion between them is a staple exam question — e.g. converting an address like `A534H` (hex) into binary or decimal.

### Boolean algebra

Boolean algebra works with variables that hold only two values, **0/false** and **1/true**, combined with the operators **AND**, **OR** and **NOT**. It is the mathematics underneath every digital circuit, from a single gate to a whole CPU.

### Logic gates

| Gate | Symbol/expression | Output is 1 when... |
|---|---|---|
| AND | X = A·B | Both inputs are 1 |
| OR | X = A+B | At least one input is 1 |
| NOT | Y = A' | The single input is 0 |
| NAND | X = (A·B)' | Not both inputs are 1 (universal gate) |
| NOR | X = (A+B)' | Neither input is 1 (universal gate) |
| XOR | X = A'B + AB' | The two inputs differ |
| XNOR | Y = AB + A'B' | The two inputs are the same |

**NAND** and **NOR** are called "universal gates" because either one, alone, can be wired together to build every other gate — which is why real chips are built almost entirely from NAND or NOR gates.

```mermaid
flowchart LR
    A((A)) --> G{AND / OR / NOT / ...}
    B((B)) --> G
    G --> O((Output))
```
A logic gate is simply a tiny circuit that turns one or two binary inputs into one binary output according to a fixed rule — and stacking millions of these together builds an entire processor.

*Source (GfG): Logic Gate (AND, OR, XOR, NOT, NAND, NOR and XNOR) — https://www.geeksforgeeks.org/digital-logic/logic-gates/*

## Modern Storage Interfaces (SATA, PCIe, NVMe) (0, 0)

This bank already asks heavily about HDD vs SSD and RAID; the *interface* a drive connects through is the natural next layer, and increasingly common in newer exam sets as NVMe SSDs become standard.

### SATA (Serial ATA)

The long-standing standard interface for connecting hard disks and older SSDs to the motherboard.

```
SATA I   : 150 MB/s
SATA II  : 300 MB/s
SATA III : 600 MB/s   (the common modern version)
```

### PCIe (Peripheral Component Interconnect Express)

A high-speed interface built from independent point-to-point serial **lanes** (x1, x4, x8, x16), used for graphics cards, Wi-Fi cards and modern SSDs.

```
PCIe 3.0 : ~985 MB/s per lane
PCIe 4.0 : ~1969 MB/s per lane
PCIe 5.0 : ~63 GB/s over 16 lanes
```

### NVMe (Non-Volatile Memory Express)

NVMe is a *protocol* (not a physical connector) designed specifically for flash storage, running over a PCIe link to unlock far higher speeds than SATA was ever designed for.

```
SATA SSD  : limited by the SATA interface to ~600 MB/s
NVMe SSD  : runs over PCIe, reaching 3,000+ MB/s — several times faster
```

| Point | SATA | PCIe / NVMe |
|---|---|---|
| Max realistic speed | ~600 MB/s | 3,000+ MB/s (NVMe) |
| Connector | SATA cable | M.2 slot / PCIe slot |
| Designed for | Spinning disks originally | Flash memory specifically |
| Latency | Higher | Much lower |

```mermaid
flowchart LR
    D[SSD] -->|SATA - up to 600 MB/s| M1[Motherboard]
    D2[NVMe SSD] -->|PCIe / NVMe - 3000+ MB/s| M2[Motherboard]
```
The drive's own NAND flash may be identical — it is the interface underneath that decides whether that speed can actually reach the rest of the computer.

*Source (GfG): What is PCIe(Peripheral Component Interconnect express)? — https://www.geeksforgeeks.org/computer-networks/what-is-pcieperipheral-component-interconnect-express/*

## ARM Architecture & Mobile/Embedded Processors (0, 0)

Since this bank's RISC vs CISC and microcontroller topics both mention ARM as the leading real-world RISC example, a dedicated ARM question is a very plausible next step, especially given how dominant ARM has become in phones and now laptops.

### What ARM is

**ARM (Advanced RISC Machine)** is a RISC processor design, first built in the 1980s, now licensed to many companies (Apple, Qualcomm, Samsung) rather than manufactured by one.

```
Small, uniform instruction set (~25 basic instruction types)
Fixed-length instructions, mostly one cycle each
Large general-purpose register set
Conditional execution built into most instructions
Multiple simple addressing modes
```

### Why ARM dominates mobile and embedded devices

| Point | Why it matters |
|---|---|
| Low power consumption | Longer battery life — critical for phones, wearables |
| Small chip size | Fits in compact devices |
| Simple, efficient pipeline | High performance per watt |
| Licensable design | Many companies can build their own ARM-based chips |

- Applications: smartphones, tablets, routers, gaming consoles, set-top boxes, and — via Apple's M-series — modern laptops.
- Limitation: ARM chips are not directly compatible with x86 Windows software, so some older desktop programs need translation/emulation to run on ARM.

```mermaid
flowchart LR
    ARM[ARM RISC Core] --> P[Phones]
    ARM --> T[Tablets]
    ARM --> E[Embedded devices]
    ARM --> L[Modern laptops - Apple M-series]
```
The same simple, power-efficient core design scales from a tiny embedded sensor all the way up to a full laptop CPU.

*Source (GfG): Advanced RISC Machine (ARM) Processor — https://www.geeksforgeeks.org/computer-organization-architecture/advanced-risc-machine-arm-processor/*

## Virtual Memory, Paging & Segmentation (0, 0)

Virtual memory is already touched on in this bank's Memory Hierarchy topic; exams sometimes go one level deeper into *how* it is implemented, making paging and segmentation a plausible dedicated question.

### Paging

Memory is divided into small, **fixed-size** blocks called **pages** (in RAM, "frames"). A **page table** maps each virtual page to its physical frame.

```
Virtual address = Page Number + Offset

Page table:  Page 0 -> Frame 5
             Page 1 -> Frame 2
             Page 2 -> (on disk, not in RAM right now)
```
When a program accesses a page not currently in RAM, a **page fault** occurs, and the OS loads that page in from disk (**demand paging**) — swapping out a less-used page if RAM is full.

### Segmentation

Memory is divided into **variable-size** logical **segments** — code, data, stack — each matching a natural part of the program, addressed by a **base** and a **limit**.

```
Segment table: Code segment  -> base 1000H, limit 500H
               Data segment  -> base 2000H, limit 300H
```

| Point | Paging | Segmentation |
|---|---|---|
| Block size | Fixed | Variable |
| Matches program structure | No | Yes (code/data/stack) |
| Fragmentation risk | Internal (wasted space inside a page) | External (gaps between segments) |
| Simplicity | Simpler to manage | More natural to the programmer |

### TLB (Translation Lookaside Buffer)

Because looking up the page table in memory on *every* access would be slow, the **TLB** is a small, fast cache inside the CPU that stores the most recently used virtual-to-physical translations, avoiding a full page-table walk most of the time.

```mermaid
flowchart LR
    CPU -->|virtual address| MMU[Memory Management Unit]
    MMU -->|checks first| TLB
    TLB -->|hit| RAM
    TLB -->|miss, walk page table| PT[Page Table]
    PT --> RAM
```
The MMU's whole job is to make this translation invisible to the running program, which only ever sees its own clean virtual address space.

*Source (GfG): Virtual Memory in Operating System — https://www.geeksforgeeks.org/operating-systems/virtual-memory-in-operating-system/*

## Power Management & Dynamic Voltage-Frequency Scaling (0, 0)

With multi-core, hyper-threading and processor generations already in this bank, a question on how CPUs manage heat and battery life (turbo boost, throttling) is a plausible practical extension.

### The trade-off

```
Performance is roughly proportional to Clock Frequency
Power consumption is roughly proportional to Clock Frequency (and to Voltage²)
```
Running faster needs a higher voltage to stay stable, which raises heat sharply — so a processor cannot simply run at maximum speed forever without overheating.

### Dynamic Voltage and Frequency Scaling (DVFS)

DVFS continuously adjusts both the clock frequency *and* the supply voltage at runtime, based on the current workload, to balance speed against power and heat.

```
Heavy workload  -> raise frequency/voltage -> more performance, more heat
Light/idle load -> lower frequency/voltage -> power saved, less heat
```

Common scaling strategies:
```
Performance mode  : locked at maximum frequency — fastest, most power-hungry
Powersave mode     : locked at minimum frequency — slowest, most efficient
Conservative mode   : frequency rises gradually only as load actually increases
```

### Real-world versions

```
Intel Turbo Boost / Speed Step  : raises clock above base speed briefly, if
                                    there is thermal/power headroom
AMD PowerNow! / Cool'n'Quiet    : AMD's equivalent power-saving technologies
Thermal throttling               : the CPU automatically LOWERS its clock if
                                    it gets too hot, to protect itself
```
This is exactly why a laptop can feel fast for a short burst of heavy work, then noticeably slow down if that heavy work continues for a long time — the chip is protecting itself from overheating.

```mermaid
flowchart LR
    W[Workload sensed] --> S{Scaling decision}
    S -->|heavy| Up[Raise voltage & frequency]
    S -->|light/idle| Down[Lower voltage & frequency]
    Up --> H[More heat/power]
    Down --> E[Power saved]
```
DVFS is the processor constantly re-answering one question: how much speed does this exact moment actually need?

*Source (GfG): Dynamic Frequency Scaling and Dynamic Voltage Scaling — https://www.geeksforgeeks.org/dynamic-frequency-scaling-and-dynamic-voltage-scaling/*

## Quantum Computing Architecture Basics (0, 0)

As a forward-looking, increasingly popular exam topic in Bangladeshi IT recruitment (often appearing as a general-knowledge-style question), a basic quantum-computing question is a plausible addition once classical processor architecture is well covered.

### Qubits vs classical bits

```
Classical bit : always exactly 0 OR 1
Qubit         : can be 0, 1, or a SUPERPOSITION of both at once
                    state = alpha|0> + beta|1>,  |alpha|^2 + |beta|^2 = 1
```
- **Superposition** lets a qubit represent both possibilities simultaneously until it is measured.
- **Entanglement** links two or more qubits so that measuring one instantly tells you something about the other, no matter the distance between them.

### The layered architecture

```
Host Processor Layer     : an ordinary classical computer — the user
                             interface, translating algorithms into
                             quantum instructions
Control Processor Layer   : converts those instructions into low-level
                             control/analog signals
Control & Measurement     : generates the microwave/laser pulses that act
                             on qubits, and reads their results back
Quantum Layer             : the actual physical qubits and quantum gates —
                             the hardest layer to build and keep stable
```

### Why qubits need extreme cold

Qubits are extremely sensitive to their environment — heat, vibration or stray signals disturb ("decohere") them. Most designs run the quantum layer at temperatures near **absolute zero** in a cryogenic chamber, while the host processor layer runs normally at room temperature.

```mermaid
flowchart TD
    H[Host Processor - classical] --> C[Control Processor]
    C --> M[Control & Measurement]
    M --> Q[Quantum Layer - qubits, near 0 Kelvin]
    Q -->|measurement results| M
```
A quantum computer is really a classical computer with one very special, very cold co-processor bolted on for the parts that benefit from qubits.

*Source (GfG): Layered Architecture for Quantum Computing — https://www.geeksforgeeks.org/computer-organization-architecture/five-layered-architecture-of-quantum-computing/*
