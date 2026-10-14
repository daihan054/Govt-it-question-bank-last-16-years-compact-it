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

**Real-life analogy:** think of a student studying. The pen in your hand is a *register*, the book open on your desk is the *cache*, the bookshelf in your room is *RAM*, and the city library is the *hard disk*. You keep what you need right now close to you; you go to the library only when you must.

### What is computer memory? (definition first)

- **Memory** is any device that stores data or instructions, temporarily or permanently, so the CPU can use them.
- **Memory organization** means how these memories are arranged (hierarchy), connected (buses) and addressed (each byte has an address).
- **Functions of memory:** (1) store the program being run, (2) store input data and intermediate results, (3) store final output until it is saved or shown, (4) keep the OS and firmware so the computer can boot.

### Why a hierarchy at all?

- No single memory is fast, big **and** cheap at the same time.
- Fast memory (registers, cache) is tiny and costly; big memory (disk, tape) is cheap but slow.
- So we combine them: a little fast memory on top, lots of cheap memory below. Thanks to locality, most accesses still hit the fast layers.
- **Two kinds of locality:**
  - **Temporal locality** — a word used now will likely be used again soon (loop variable).
  - **Spatial locality** — words near a used word will likely be used soon (array elements).

### Levels, fastest to slowest

```
Registers  ->  Cache (L1/L2/L3)  ->  Main memory (RAM)  ->  Secondary storage (SSD/HDD)  ->  Tape/optical (backup)
```

- **Registers** sit inside the CPU itself — the fastest, smallest and most expensive storage, usually 16 to 64 bits each. ALU operands and results of arithmetic/logic operations are held here while the operation runs.
- **Cache memory** is a small block of very fast memory (built from SRAM) between the CPU and RAM, holding copies of frequently used data. Levels: L1 (inside each core, smallest/fastest), L2, L3 (shared, biggest/slowest cache).
- **Main memory (RAM)** holds the programs and data currently running — much bigger than cache, but slower. It is the **primary memory**.
- **Secondary storage** (HDD, SSD) keeps everything permanently, even with the power off, but is far slower to reach.
- **Tertiary/backup storage** (magnetic tape, optical disc) is the slowest and cheapest, used mainly for archiving. Magnetic tape is a **sequential-access** device used as **backup storage**.

As you go down this list: capacity goes up, speed goes down, and cost per byte goes down.

| Level | Speed | Typical size | Volatile? | Built from |
|---|---|---|---|---|
| Register | Fastest (~1 cycle) | Bytes | Yes | Flip-flops inside CPU |
| Cache | Very fast | KB–MB | Yes | SRAM |
| Main memory (RAM) | Fast | GB | Yes | DRAM |
| Secondary storage | Slow | TB | No | Magnetic platters / NAND flash |
| Tape/optical | Slowest | TB+ | No | Magnetic tape, CD/DVD/Blu-ray |

GfG summary of the trend (top → bottom of the pyramid):

| Characteristic | Trend going down |
|---|---|
| Capacity | Increases |
| Access time | Increases (slower) |
| Cost per bit | Decreases |
| Performance | Decreases |

### Internal (primary) vs external (secondary) memory

GfG splits the hierarchy into two groups:

- **Internal / primary memory** — directly accessible by the processor: CPU registers, cache, main memory (RAM and ROM).
- **External / secondary memory** — accessed through an I/O module: magnetic disk, optical disk, magnetic tape, SSD.

| Point | Primary memory | Secondary memory |
|---|---|---|
| Access by CPU | Direct | Through I/O controller (data first loaded to RAM) |
| Speed | Fast | Slow |
| Volatility | RAM volatile (ROM non-volatile) | Non-volatile |
| Capacity | Small (GB) | Large (TB) |
| Cost per bit | High | Low |
| Examples | RAM, ROM, cache, registers | HDD, SSD, CD/DVD, pen drive, tape |
| Also called | Main / internal memory | Auxiliary / backup / external storage |

### RAM (Random Access Memory)

RAM is the computer's temporary working memory. Data can be read, written and erased any number of times, but everything disappears the moment power is cut — it is **volatile**. "Random access" means the CPU can reach any address directly, in the same time, without reading the earlier addresses first.

```
SRAM (Static RAM)              DRAM (Dynamic RAM)
Stores a bit in a flip-flop    Stores a bit as charge on a capacitor
Fast, no refresh needed        Needs refreshing thousands of times/sec
Expensive, low density         Cheaper, higher density
Used for CPU cache             Used for main memory
```

**How SRAM works:** two cross-coupled inverters form a latch (a flip-flop, usually 6 transistors). Access transistors controlled by the *word line* connect it to the bit lines. While power is on, the latch holds its value — no refresh.

**How DRAM works:** one transistor + one capacitor per bit. A charged capacitor = 1, empty = 0. The charge slowly **leaks**, so a refresh circuit must re-read and re-write every row periodically. That is why DRAM is "dynamic".

| Feature | SRAM | DRAM |
|---|---|---|
| Storage element | Flip-flop (group of ~6 transistors) | 1 transistor + 1 capacitor |
| Refresh | Not needed | Needed periodically |
| Speed (access time) | Faster (lower access time) | Slower |
| Cell design | Complex | Simple |
| Chip area per bit | More | Less |
| Density / capacity | Low (MB) | High (GB) |
| Cost per bit | Higher | Lower |
| Power use | Higher (GfG) | Lower (GfG) |
| Temperature tolerance | Better | Limited |
| Used as | CPU cache | Main memory |

**DRAM variants (GfG):**

1. **Asynchronous DRAM (ADRAM)** — timing controlled by a memory controller, not tied to the CPU clock.
2. **Synchronous DRAM (SDRAM)** — access synchronized with the CPU clock.
3. **DDR SDRAM** (Double Data Rate) — transfers data on **both** rising and falling clock edges, so double the rate of SDRAM. Generations: DDR, DDR2, DDR3, DDR4, DDR5.
4. **Rambus DRAM (RDRAM)** — high transfer over a narrow bus with fast signal timing.
5. **Cache DRAM (CDRAM)** — DRAM with a small on-chip SRAM cache as a buffer.

- **LPDDR = Low-Power Double Data Rate** SDRAM — a DDR version with lower voltage, used in mobiles and laptops (not from GfG).

### Memory modules: SIMM vs DIMM, dual channel

RAM chips are mounted on a small board called a **module** that plugs into the motherboard.

| Aspect | SIMM (Single In-line Memory Module) | DIMM (Dual In-line Memory Module) |
|---|---|---|
| Pins | Pins on both sides are connected (act as one row) | Pins on each side are independent |
| Data channel | 32-bit | 64-bit |
| Voltage | 5 V | 3.3 V |
| Common pin count | 30 / 72 pins | 168, 184, 240 pins |
| Capacity | 4 MB – 64 MB | 32 MB – 1 GB (old figures, GfG) |
| Installation | Must be installed in pairs (banks) | Can be installed one at a time |
| Notches | One | Two |
| Era | 486 and early Pentium | Modern PCs |

- **Dual channel RAM:** the memory controller talks to two DIMMs over two independent 64-bit channels at the same time, so the effective bus width becomes 128 bits and bandwidth roughly doubles. Triple- and quad-channel also exist. Install identical sticks in matching coloured slots to enable it.
- **SO-DIMM** (Small Outline DIMM) is the smaller laptop version (not from GfG).

### ROM (Read Only Memory)

ROM is **non-volatile** — it keeps its contents even with the power off — and is normally written once (or rarely) and then only read. It typically holds the BIOS/firmware that boots the machine.

```
Mask ROM : written once at the factory, cannot be changed
PROM     : blank chip the user can burn once
EPROM    : erasable with ultraviolet light, then reprogrammed
EEPROM   : erasable electrically, block by block
Flash    : an EEPROM variant erased in large blocks — used in SSDs, USB drives
```

| Type | Full form | Who programs | How erased | Reprogrammable? |
|---|---|---|---|---|
| MROM | Mask ROM | Manufacturer (during fabrication) | Cannot | No |
| PROM | Programmable ROM | User, once (fuses burnt) | Cannot | No (one-time, OTP) |
| EPROM | Erasable Programmable ROM | User | UV light, whole chip, chip removed | Yes |
| EEPROM / E²PROM | Electrically Erasable Programmable ROM | User | Electrically, byte-by-byte, in the circuit | Yes (~10,000+ times) |
| Flash | (EEPROM family) | User | Electrically, in blocks | Yes |

- **Not reprogrammable:** Mask ROM and PROM.
- EPROM erases the **entire chip** at once; EEPROM can erase a **single byte**.

| Point | RAM | ROM |
|---|---|---|
| Full form | Random Access Memory | Read Only Memory |
| Volatility | Volatile | Non-volatile |
| Read/write | Both | Mostly read only |
| Speed | Faster | Slower |
| Capacity | Larger (GB) | Small (MB) |
| Used for | Running programs and data | Firmware/BIOS, permanent instructions |
| Types | SRAM, DRAM | MROM, PROM, EPROM, EEPROM |
| Cost per bit | Higher | Lower |

### Cache vs Flash memory (BUET favourite)

| Point | Cache memory | Flash memory |
|---|---|---|
| Volatility | Volatile | Non-volatile |
| Technology | SRAM | NAND/NOR floating-gate cells (EEPROM family) |
| Location | Inside / next to CPU | SSD, USB pen drive, memory card, phone storage |
| Speed | Extremely fast (ns) | Much slower than cache and RAM |
| Size | KB–MB | GB–TB |
| Cost per bit | Very high | Low |
| Purpose | Reduce CPU access time for frequently used data | Long-term, portable storage |

### RAM vs Cache (GfG)

| Feature | RAM | Cache |
|---|---|---|
| Size | Larger | Smaller |
| Speed | Slower | Faster |
| Cost | Cheaper | More expensive |
| Access order | Read after cache misses | Checked first |
| Types | SRAM, DRAM | L1, L2, L3 |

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

### MAR and MBR (registers that talk to memory)

- **MAR (Memory Address Register)** holds the **address** of the memory location to be read or written. It drives the address bus.
- **MBR / MDR (Memory Buffer / Data Register)** holds the **data** just read from memory or about to be written. It connects to the data bus.
- Read: CPU puts address in MAR → control unit sends READ → word comes into MBR.
- Write: address in MAR, data in MBR → control sends WRITE → word stored.

### Access time, transfer time and addressable memory (formulas)

- **Access time** = time from giving an address (request) until data is available. For disks: access time = seek time + rotational latency.
- **Transfer time** = time to actually move the data once found = data size ÷ transfer rate.
- **Total time** = access time + transfer time.
- **Maximum addressable memory** = 2^n locations, where n = number of address bits (address bus width). With byte addressing, size = 2^n bytes.

**Worked example 1 — 32-bit system:** n = 32 → 2^32 = 4,294,967,296 bytes = **4 GB**. That is why a 32-bit OS cannot use more than 4 GB of RAM. A 64-bit system can in theory address 2^64 bytes = 16 EB (exabytes).

**Worked example 2 — 8085:** 16 address lines → 2^16 = 65,536 = **64 KB**. 8086: 20 address lines → 2^20 = **1 MB**.

**Worked example 3 — average access time with cache:** hit ratio h = 0.9, cache time Tc = 10 ns, main memory time Tm = 100 ns.
- T_avg = h × Tc + (1 − h) × (Tc + Tm) = 0.9×10 + 0.1×110 = 9 + 11 = **20 ns**.
- If hit ratio falls to 0.8: 0.8×10 + 0.2×110 = 8 + 22 = 30 ns. So **more cache misses (lower hit ratio) increase average memory access time**.

**Worked example 4 — transfer time:** move a 4 MB file at 100 MB/s → transfer time = 4/100 = 0.04 s = 40 ms. If access time is 10 ms, total = 50 ms.

### Ordering by speed (data transfer rate)

```
Register > Cache > RAM > SSD > Flash (pen) drive > Magnetic HDD > DVD/CD > Magnetic tape
```

- Fastest memory that holds information: **register**.
- Fastest *mode* of memory access: **random access** (vs sequential / direct access) — RAM style.
- Data of arithmetic and logical operations during work: kept in **registers** (accumulator / general purpose registers).

### Classification of memory (factors)

Memory can be classified by:

| Factor | Classes |
|---|---|
| Location | Internal (CPU registers, cache, main) / External (disk, tape) |
| Volatility | Volatile (RAM, cache) / Non-volatile (ROM, HDD, SSD, flash) |
| Access method | Random (RAM), Sequential (tape), Direct (disk), Associative (cache/TLB) |
| Technology | Semiconductor (RAM, ROM, flash, SSD), Magnetic (HDD, floppy, tape), Optical (CD, DVD, Blu-ray) |
| Writability | Read/write (RAM) / Read-only (ROM) |
| Capacity & unit | Bit, byte, word, KB, MB, GB… |

**Device classification example:** Semiconductor = RAM, ROM. Optical = CD, DVD. Magnetic = floppy disk, hard disk.

### Why adding RAM makes a PC faster

- More programs and data fit in RAM, so the OS swaps less to the slow disk (less paging / thrashing).
- The CPU waits less for data. Note: RAM size does **not** change the CPU clock itself.
- **Symptoms of a RAM problem:** random reboots, blue screen (BSOD), beeps at POST, programs freezing, files getting corrupted, computer not showing full RAM.
- **Factors affecting processing speed:** clock speed, number of cores, cache size, RAM size/speed, bus width, word size. (Things like monitor size or keyboard type do **not** affect it.)

![The memory hierarchy as a pyramid: level 0 CPU registers at the top, then level 1 cache memory SRAM, level 2 main memory DRAM, level 3 magnetic disk, level 4 optical disk and level 5 magnetic tape, with cost per bit increasing towards the top and capacity and access time increasing towards the bottom](images/memory-hierarchy-gfg.webp)

*Two arrows carry the whole topic. Going **up** the pyramid: **faster, smaller, more expensive per bit**. Going **down**: **bigger, slower, cheaper**. **Registers** live inside the CPU and are measured in bytes, reached in well under a nanosecond; **cache (SRAM)** takes a few ns and comes as **L1, L2, L3** — L1 smallest and nearest the core; **main memory (DRAM)** is ~50-100 ns and **volatile**; then **disk** (SSD in microseconds, HDD in milliseconds), **optical** and **tape**, all **non-volatile**. The exam contrast is **SRAM vs DRAM**: SRAM is built from flip-flops, is **faster, needs no refresh**, is costlier and denser-to-make, and is used for **cache**; DRAM stores a charge in a capacitor, **must be refreshed thousands of times a second**, is cheaper per bit and is used for **main memory**. And the reason this layered trick works at all is **locality of reference** — programs keep touching the same and nearby addresses, so a tiny fast layer satisfies most requests. (Diagram: GeeksforGeeks, "Memory Hierarchy Design and its Characteristics".)*
As the diagram shows, data drifts down this ladder when it is not needed soon, and is pulled back up whenever the CPU asks for it again.

### Advantages and disadvantages of a memory hierarchy (GfG)

- **Advantages:** better performance (hot data in fast memory), cost efficiency, optimized resource use, efficient data management.
- **Disadvantages:** complex design, fast parts are costly, latency when data must come from slow storage, extra management overhead.

### Common exam traps & quick MCQ facts

- Fastest memory: **register**. Slowest: **magnetic tape**.
- Memory that needs refreshing: **DRAM**. Memory using **flip-flops**: **SRAM** (and registers).
- Cache memory is made of **SRAM**; main memory is **DRAM**.
- DRAM = Dynamic RAM; SRAM = Static RAM; EEPROM = Electrically Erasable Programmable ROM.
- LPDDR = Low-Power Double Data Rate (mobile RAM).
- Primary memory = main memory = **RAM** (ROM is also primary/internal). Hard disk is **not** primary.
- Holds data permanently: **secondary storage** (hard disk) / ROM.
- Not non-volatile: SRAM, DRAM, cache. Non-volatile: ROM, HDD, SSD, flash.
- Not reprogrammable: **Mask ROM / PROM**.
- RAM is volatile, so it is unfit for permanent storage (answer to the BTRC Bengali MCQ).
- SSD stores data on instantly accessible **flash memory chips (NAND)**; it has no moving parts, so it survives shock/vibration better than HDD.
- 32-bit address → max **4 GB** memory.
- Magnetic tape = **sequential access**, backup storage.
- Lower cache hit ratio (more misses) → higher average access time.
- "Which is not memory?" — e.g., ALU / CPU / monitor is not a form of memory.
- DIMM = 64-bit, SIMM = 32-bit data path.

### How to answer the previous questions

- **Order by speed (highest → lowest):** Register > Cache > RAM > (SSD > Flash drive) > HDD > DVD > Magnetic tape. Draw the pyramid.
- **Why more RAM improves performance:** fewer page swaps to disk; more apps stay in fast memory.
- **Which isn't memory / internal memory / primary memory / main memory:** use the internal vs external table; main memory = RAM.
- **Fastest memory / fastest access mode / data during ALU operation:** register; random access; registers.
- **What increases average access time with cache:** more misses / lower hit ratio (use the T_avg formula).
- **Non-volatile vs volatile, reprogrammable, refreshing, flip-flop:** use the RAM/ROM type tables (DRAM refresh; SRAM flip-flop; Mask ROM/PROM not reprogrammable).
- **SSD durable / SSD stores on ___ / LPDDR:** no moving parts; flash memory chips; Low-Power DDR.
- **RAM issue symptoms:** random restart, BSOD, POST beeps, freezing.
- **Compare RAM, ROM, cache, secondary storage / register vs cache vs main vs secondary:** one table with speed, size, volatility, cost, usage.
- **SRAM vs DRAM, cache vs flash:** use the two comparison tables (6–8 rows each).
- **DRAM / EEPROM full forms:** Dynamic RAM; Electrically Erasable Programmable ROM.
- **Memory definition, classification, functions, factors:** definition section + classification table + list of functions.
- **Dual channel RAM, SIMM vs DIMM:** dual channel section + SIMM/DIMM table.
- **Primary vs secondary memory with examples:** primary vs secondary table.
- **Arrange by data transfer rate (Flash, SSD, Cache, DVD, RAM, HDD):** Cache > RAM > SSD > Flash drive > HDD > DVD.
- **Semiconductor / optical / magnetic:** RAM, ROM = semiconductor; CD, DVD = optical; floppy, hard disk = magnetic.
- **32-bit max memory:** 2^32 bytes = 4 GB (show the working).
- **Access time vs transfer time:** definitions + example 4.
- **MAR and MBR:** MAR holds address, MBR holds data.

*Source (GfG): Memory Hierarchy Design and Its Characteristics, RAM vs ROM, Virtual Memory in Operating System, SRAM vs DRAM, Different Types of RAM, Different Types of ROM, SIMM vs DIMM, RAM vs Cache — https://www.geeksforgeeks.org/computer-organization-architecture/memory-hierarchy-design-and-its-characteristics/, https://www.geeksforgeeks.org/computer-science-fundamentals/difference-between-ram-and-rom/, https://www.geeksforgeeks.org/operating-systems/virtual-memory-in-operating-system/, https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-sram-and-dram/, https://www.geeksforgeeks.org/computer-organization-architecture/different-types-ram-random-access-memory/, https://www.geeksforgeeks.org/computer-organization-architecture/different-types-of-rom/, https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-simm-and-dimm/, https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-ram-and-cache/*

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

**Real-life analogy:** a restaurant kitchen. The **control unit** is the head chef who reads the order (instruction) and tells everyone what to do. The **ALU** is the cook who actually chops and fries (does the maths and logic). The **registers** are the small plates on the counter holding the ingredients being used right now. **Main memory** is the store-room.

### What the CPU does (main functions)

- **Fetch** the next instruction from memory (address in PC).
- **Decode** it — find out which operation and which operands.
- **Execute** it — ALU computes, or data is moved, or a jump happens.
- **Store** the result in a register or memory, and update flags.
- **Control** all other parts (memory, I/O) with timing and control signals.

This repeating loop is the **instruction cycle** (fetch–decode–execute).

### The three main parts

```
CPU = ALU + Control Unit + Registers
```

- **ALU (Arithmetic Logic Unit)** — a digital circuit that performs arithmetic (add, subtract) and logical (AND, OR, compare) operations. It takes input from registers, processes it, and stores the result back in a register.
- **Control Unit (CU)** — directs the CPU's operation by generating control signals. It fetches, decodes and coordinates execution, telling the ALU, registers and memory what to do and when.
- **Registers** — small, very fast storage locations inside the CPU that hold data, addresses and control information while an instruction is being processed.

In a **microprocessor**, all three (ALU, CU, registers) sit on **one single chip** — so the ALU is in the processing/execution part of that chip (in 8086, inside the **Execution Unit, EU**).

### Block diagram of a computer / CPU

```
              +-------------------- CPU ---------------------+
 Input  --->  |  +-----------+   control   +---------------+ |  ---> Output
 device       |  | Control   |-----------> | ALU           | |       device
              |  | Unit (CU) |             | (+ - AND OR)  | |
              |  +-----+-----+             +-------+-------+ |
              |        |  control signals          | result  |
              |  +-----v---------------------------v-------+ |
              |  | Registers: PC IR MAR MDR ACC SP FLAGS   | |
              |  +--------------------+--------------------+ |
              +-----------------------|----------------------+
                                      | address / data / control bus
                              +-------v--------+
                              |  Main Memory   |
                              +----------------+
```

### ALU in detail — how it works

**Definition:** the ALU is the combinational circuit of the CPU that performs all arithmetic and logical operations on binary data.

**Step by step working:**
1. The control unit selects two **source registers** and sends them as inputs A and B to the ALU.
2. The CU also sends an **operation select code** (opcode bits) telling the ALU which operation to do (e.g., ADD = 000, SUB = 001 …).
3. The ALU circuit (adders, logic gates, shifters) produces the result.
4. The result is stored **immediately in a register** — usually the **accumulator** or a destination register.
5. The ALU updates the **flag (status) register** — Zero, Carry, Sign, Overflow, Parity.

```
      A (n bits)     B (n bits)
          |              |
        +-v--------------v-+
 opcode>|       ALU        |----> Flags (Z, C, S, O, P)
        +--------+---------+
                 |
              Result -> Accumulator / register
```

**Functions of the ALU (GfG):**

| Group | Operations | Use |
|---|---|---|
| Arithmetic | ADD, SUB, INC, DEC (multiply/divide in bigger ALUs) | Calculations |
| Logical | AND, OR, XOR, NOT | Masking, setting, clearing, toggling bits |
| Shift | Logical shift, arithmetic shift, rotate | Fast ×2 / ÷2 |
| Compare | CMP | Equal, greater, less (sets flags) |
| Flag generation | Z, C, S, V (overflow) | Decisions / branches |

**Worked example:** ADD with A = 0101 (5), B = 0011 (3) → result 1000 (8). Carry out of bit 3 = 0 → CF = 0; result non-zero → ZF = 0; one 1-bit → odd parity → PF = 0.

### Control unit in detail

**Functions of the control unit (GfG):**
- Organizes the sequence of data movements inside the processor.
- Translates (decodes) machine instructions into a sequence of operations.
- Manages information flow through the processor.
- Generates timing and control signals for ALU, data buffers, registers, memory and I/O.
- Handles fetching, decoding, executing and result storage.

Note: the control unit does **not** do the calculation itself and does **not** store data permanently — it **directs and coordinates**.

### Control unit design

```
Hardwired CU        : fixed logic circuits (gates, flip-flops) generate control
                       signals directly. Fast, but hard to change once built.
Microprogrammed CU   : control signals come from tiny stored "microinstructions"
                       in a control memory. Slower, but flexible and easy to modify.
```

| Term (microprogrammed CU) | Meaning |
|---|---|
| Control word | A word whose bits are individual control signals |
| Micro-instruction | One control word |
| Micro-routine | Sequence of micro-instructions for one machine instruction |
| Micro-program | All micro-routines, stored in ROM/RAM |
| Control store | Special memory holding the microprograms |

| Point | Hardwired | Microprogrammed |
|---|---|---|
| Signal generation | Logic gates / decoders | Read from control memory |
| Speed | Faster | Slower |
| Modification | Hard (rewire) | Easy (change microcode) |
| Cost / complexity | Complex for big instruction sets | Simpler, systematic |
| Used in | RISC | CISC |

### Registers

**Definition:** a register is a small group of flip-flops inside the CPU that holds one word (8/16/32/64 bits). Registers are the fastest storage in the computer. They quickly **accept, store and transfer** data and instructions that the CPU is using **immediately**.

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
| Flag / CCR | Flag register / Condition Code Register | Status of last operation (zero, carry, overflow…) |

- **Program Counter** is also called the **Sequence Control Register (SCR)** or **Instruction Pointer (IP)** in 8086 (not from GfG for the SCR name).
- The **MDR (MBR)** is the register loaded with the contents of the memory location whose address is in PC/MAR during fetch; from there the instruction is copied into the **IR**.
- **Register width** matters: 8-bit registers suit simple work; 32-bit and 64-bit registers dominate modern processors and let the CPU handle much larger numbers and address far more memory in one step. Special 128/256-bit registers exist for vector (SIMD) work.

**Four types of registers (common written answer):**

1. **Data registers** — Accumulator, general purpose (AX, BX, CX, DX in 8086) — hold operands and results.
2. **Address registers** — MAR, SP, index registers (SI, DI), base pointer (BP) — hold addresses.
3. **Control/instruction registers** — PC, IR — control the instruction flow.
4. **Status register** — Flag register — holds condition flags.

### Fetch cycle using the registers (register transfer)

```
T1:  MAR <- PC                 (address of next instruction)
T2:  MDR <- M[MAR], PC <- PC+1 (read memory, point to next)
T3:  IR  <- MDR                (instruction now in IR)
     decode IR -> execute
```

### The flag (status) register

The flag register is a special register whose individual bits ("flags") record facts about the last ALU operation, used mainly to make decisions (branches). In the **8086** it is a **16-bit** register, of which **9 bits are used**: **6 status flags + 3 control flags**.

```
CF  Carry Flag       — set when addition overflows past the top bit / subtraction borrows
PF  Parity Flag      — set when the result has an even number of 1-bits
AF  Auxiliary Carry  — carry out of the low nibble (used in BCD arithmetic)
ZF  Zero Flag        — set when the result is exactly zero
SF  Sign Flag        — set when the result is negative
OF  Overflow Flag    — set when a signed result overflows its register width
TF/IF/DF — trap, interrupt-enable and direction flags (control flags, not status)
```

8086 flag register bit layout:

```
Bit: 15 14 13 12 11 10  9  8  7  6  5  4  3  2  1  0
      -  -  -  - OF DF IF TF SF ZF  - AF  - PF  - CF
```

**Control flags of 8086 (written question):**

| Flag | Name | Function |
|---|---|---|
| DF | Direction flag | Used by string instructions. DF = 1 → process from high address to low (auto-decrement); DF = 0 → low to high (auto-increment). Set by STD, cleared by CLD. |
| IF | Interrupt flag | IF = 1 → maskable interrupts (INTR) are recognised; IF = 0 → ignored. STI / CLI. |
| TF | Trap flag | TF = 1 → single-step mode: an interrupt after every instruction, used for debugging. |

**Overflow example (GfG):** MOV AL, 50H (0101 0000, positive); MOV BL, 32H (0011 0010, positive); ADD AL, BL → 1000 0010 (82H). Two positives gave a result with sign bit 1 (looks negative), so **OF = 1**. Rule: OF = (carry into bit 7) XOR (carry out of bit 7).

**Parity flag — when and what:** after every arithmetic/logic operation the ALU counts the 1-bits in the lower byte of the result. If the count is **even**, PF = 1; if odd, PF = 0. It is used for simple **error checking** in data communication.

**Uses of the flag register (GfG):** conditional branching (JZ, JC, JNZ…), arithmetic feedback, error detection (overflow, divide by zero), debugging, optimization.

### Worked flag examples

| Operation (8-bit) | Result | CF | ZF | SF | PF | OF |
|---|---|---|---|---|---|---|
| 0000 0011 + 0000 0101 | 0000 1000 | 0 | 0 | 0 | 0 (one 1) | 0 |
| 1111 1111 + 0000 0001 | 0000 0000 (carry 1) | 1 | 1 | 0 | 1 (zero 1s = even) | 0 |
| 0111 1111 + 0000 0001 | 1000 0000 | 0 | 0 | 1 | 0 | 1 |
| 0000 0011 − 0000 0011 | 0000 0000 | 0 | 1 | 0 | 1 | 0 |

**DESCO question:** "one result has an even number of 1s, another result is zero" → first case **PF = 1**; second case **ZF = 1** and also **PF = 1** (zero 1-bits counts as even), SF = 0.

### Internal bus organization (GfG)

| Organization | Idea | Speed |
|---|---|---|
| One bus | Single shared path; only one transfer at a time; needs temp registers | Slow, cheap |
| Two bus | Two paths — e.g., two ALU inputs, or bus-in + bus-out | Medium |
| Three bus | Two buses for ALU inputs + one for output; read two operands and write result in one clock | Fast, more hardware |

### Which operation is fastest in the CPU?

- **Register-to-register** operations are fastest, because no memory access is needed.
- Among arithmetic, **addition / logical (AND, OR)** are faster than multiplication and division (not from GfG).
- Memory access (even cache) is slower than register access.

### Where registers are used / not used

- Used in: CPU, ALU (accumulator), counters, shift registers, I/O ports, control unit.
- **Not used** in passive storage such as hard disk platters, optical discs or magnetic tape — those are storage media, not register circuits.

### Common exam traps & quick MCQ facts

- CPU = **ALU + CU (+ registers)**; memory is **not** part of the CPU proper.
- Temporary storage for ALU operands and results: **registers / accumulator**.
- ALU stores its result immediately in the **accumulator** (a register).
- PC holds the address of the **next** instruction, not the current one.
- PC is also called **Sequence Control Register** / Instruction Pointer.
- Contents of memory pointed by PC → loaded into **MDR**, then **IR**.
- 8086 flag register is **16-bit**, 9 flags used (6 status + 3 control).
- 8086 flags: CF, PF, AF, ZF, SF, OF, TF, IF, DF — anything else (e.g., "Halt flag", "Read flag") is **not** an 8086 flag.
- 8085 flag register: **8-bit**, 5 flags (S, Z, AC, P, CY) — no overflow flag (not from GfG).
- Parity flag = 1 for **even** number of 1s.
- Control unit **directs/coordinates**; it does not perform arithmetic.
- Hardwired = fast, inflexible (RISC); microprogrammed = flexible, slower (CISC).
- ALU is inside the microprocessor (8086: Execution Unit).
- Register-to-register operations are the fastest.

### How to answer the previous questions

- **Temporary storage for arithmetic/logic data / quickly accept, store and transfer data:** registers (accumulator).
- **Register loaded with contents of memory pointed by PC:** MDR (then IR holds the instruction); show the fetch micro-steps.
- **Not a flag of 8086:** list the 9 real flags and eliminate.
- **Sequence Control Register:** Program Counter.
- **Where is ALU in microprocessor:** inside the CPU chip's execution unit.
- **Fastest operation in CPU:** register-to-register (simple add/logic).
- **Register not used in:** storage media like hard disk/tape.
- **ALU stores result in:** accumulator.
- **CPU is a combination of:** ALU + Control Unit (+ registers).
- **Control unit of a microprocessor:** directs and coordinates all operations (generates control/timing signals).
- **ALU কী, কার্যপদ্ধতি চিত্রসহ:** definition + ALU diagram + 5 steps + function table.
- **CPU-এর অংশ / প্রধান কাজ চিত্রসহ / central processing parts with diagram:** block diagram + three parts + fetch–decode–execute.
- **Functions of ALU and CU:** ALU function table + CU functions list.
- **Flag register and 8086 control flags:** definition, bit layout, DF/IF/TF table.
- **Four types of registers / name 5 registers:** data, address, control, status; PC, IR, MAR, MDR, ACC, SP.
- **Parity bit — when and what:** set after every arithmetic/logic op when result has even 1s; used for error checking.
- **8086 flag register size:** 16 bits.
- **Even 1s and zero result → flag status:** PF = 1; ZF = 1 (and PF = 1); use the worked flag table.

*Source (GfG): Different Classes of CPU Registers, Introduction of Control Unit and its Design, Introduction of ALU and Data Path, Flag Register of 8086 Microprocessor — https://www.geeksforgeeks.org/computer-organization-architecture/different-classes-of-cpu-registers/, https://www.geeksforgeeks.org/computer-organization-architecture/introduction-of-control-unit-and-its-design/, https://www.geeksforgeeks.org/computer-organization-architecture/introduction-of-alu-and-data-path/, https://www.geeksforgeeks.org/computer-organization-architecture/flag-register-8086-microprocessor/*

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

## RAID Architecture & Storage (5, 15)

**RAID (Redundant Array of Independent Disks)** combines several physical disks into one logical unit, to boost speed, add fault tolerance, or both. Data is spread across the disks instead of sitting on just one, so drives can work in parallel and, in most levels, survive a drive failure.

**Simple definition (GfG):** RAID is a technique that combines multiple hard drives or SSDs into a single system to improve **performance**, **data safety**, or both. (Older name: Redundant Array of **Inexpensive** Disks.)

**Analogy:** if one person copies a 300-page book, it takes long. If three people each copy 100 pages at the same time, it is 3× faster (**striping**). If two people each copy the whole book, you still have one copy if someone loses theirs (**mirroring**). If you keep a "checksum page" that can rebuild any lost page, you get safety with less extra paper (**parity**).

### Why RAID? (purpose)

- **Performance:** many disks read/write in parallel → higher throughput (MB/s, IOPS).
- **Fault tolerance / availability:** a failed disk does not stop the system; it can be replaced (often **hot-swapped**) and rebuilt.
- **Capacity:** many small disks appear as one big volume.
- **Server / data centre importance:** servers run 24×7; disk failures are common at scale; RAID keeps services (banking, email, databases) up while a disk is replaced.

### The three building blocks

| Technique | What happens | Gives |
|---|---|---|
| **Striping** | Data split into blocks (stripes) written across disks in parallel | Speed |
| **Mirroring** | Exact copy of data on another disk | Redundancy |
| **Parity** | XOR of data blocks stored so a lost block can be recomputed | Redundancy with less wasted space |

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
| RAID 50 | Stripe over RAID-5 groups | 6 | 1 per group | N − (no. of groups) disks | Faster than one RAID 5 |
| RAID 60 | Stripe over RAID-6 groups | 8 | 2 per group | N − 2×(no. of groups) disks | Enterprise, very safe |

(N = number of disks, B = size of one disk.)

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
- **RAID 2** stripes at the **bit** level and uses **Hamming code** disks for error correction — complex, rarely used.
- **RAID 3** stripes at the **byte** level with **one dedicated parity disk** — good for big sequential files, poor for small random I/O.
- **RAID 4** stripes **blocks** with one dedicated parity disk — every write must update that one parity disk, so it becomes a **bottleneck**.
- **RAID 5** stripes data and calculates a **parity block (using XOR)** for each stripe, rotating which disk holds the parity so no single disk becomes a bottleneck. Any one lost disk can be rebuilt from the rest.
- **RAID 6** is RAID 5 with a *second* parity block, so it survives *two* simultaneous disk failures.
- **RAID 10** first mirrors pairs of disks (RAID 1), then stripes across those mirrored pairs (RAID 0) — very fast and safe, but half the capacity is lost to mirroring.

```
RAID 10 (1+0), 4 disks
          RAID 0 stripe
        /               \
   Mirror pair 1     Mirror pair 2
   D0: A1 A3         D2: A2 A4
   D1: A1 A3         D3: A2 A4
```

### Parity with XOR — worked example

XOR rule: 0⊕0 = 0, 1⊕1 = 0, 0⊕1 = 1. Parity P = D1 ⊕ D2 ⊕ D3.

```
D1 = 1010
D2 = 0110
D3 = 1100
P  = 1010 xor 0110 xor 1100 = 0000 xor ... step by step:
     1010 xor 0110 = 1100
     1100 xor 1100 = 0000   -> P = 0000

Disk 2 fails (D2 lost). Rebuild:
D2 = D1 xor D3 xor P = 1010 xor 1100 xor 0000 = 0110   (correct!)
```

GfG example: XOR(0,0,0,1) = 1; XOR(0,1,1,0) = 0.

### Worked capacity examples

1. **RAID 5 with 4 × 2 TB:** usable = (4 − 1) × 2 = **6 TB**; survives 1 failure.
2. **RAID 6 with 6 × 4 TB:** usable = (6 − 2) × 4 = **16 TB**; survives 2 failures.
3. **RAID 10 with 8 × 1 TB:** usable = 8/2 × 1 = **4 TB**.
4. **RAID 1 with 2 × 500 GB:** usable = **500 GB**.
5. **RAID 0 with 3 × 1 TB:** usable = **3 TB**, no protection.

**MRA question (highest capacity 500 GB, two system backups of 30 GB, RAID 1):** total data = 2 × 30 = 60 GB, which fits on one 500 GB disk. RAID 1 needs every block on **two** disks, so **2 storage devices of 500 GB** are enough (usable 500 GB, mirrored). If each backup must sit on its own mirrored set, you would need 2 pairs = 4 disks — state your assumption.

### How to solve a drive failure in RAID (rebuild steps)

1. The controller marks the array **degraded** and raises an alert (LED, email, SNMP).
2. The system keeps running using the mirror copy or parity (except RAID 0).
3. Replace the failed disk — often **hot-swap** (while running) or a pre-installed **hot spare** takes over automatically.
4. The controller **rebuilds** the new disk: copy from the mirror (RAID 1/10) or recompute with XOR parity (RAID 5/6).
5. Monitor until rebuild completes; a second failure during rebuild loses data in RAID 5 → use RAID 6/10 for big arrays.
6. Keep separate **backups** — RAID is not a backup.

### RAID controllers

```
Hardware-based : a dedicated RAID card does the work — fast, independent of the CPU
Software-based : the OS/CPU manages the array — cheaper, but slower
Firmware-based : built into the motherboard BIOS — a middle ground ("fake RAID")
```

### Evaluation metrics (GfG)

- **Reliability** — how many disk faults it tolerates.
- **Availability** — fraction of time the system is usable.
- **Performance** — response time and throughput; parity calculations slow writes.
- **Capacity** — usable space after redundancy.

### RAID 1 vs RAID 5 (very common written question)

| Point | RAID 1 | RAID 5 |
|---|---|---|
| Technique | Mirroring | Block striping + distributed parity |
| Minimum disks | 2 | 3 |
| Usable capacity | 50% | (N−1)/N (e.g., 67% with 3, 75% with 4) |
| Fault tolerance | 1 disk (per pair) | 1 disk |
| Read speed | Good (read from either copy) | Very good (parallel) |
| Write speed | Good (no parity) | Slower (read-modify-write parity) |
| Rebuild | Simple copy, fast | XOR from all disks, slow |
| Cost per usable GB | High | Lower |
| Best for | OS disks, small critical data | File servers, general storage |

**Which one to prefer?** For a small critical system with 2 disks → RAID 1. For larger storage where cost matters → RAID 5. For a busy bank database → **RAID 10** (speed + safety), or RAID 6 for very large arrays.

### Which RAID level is "best"?

There is no single best; it depends on the need:

| Need | Best choice | Why |
|---|---|---|
| Max speed, data not important (temp, video editing scratch) | RAID 0 | Full capacity, fastest |
| Simple safety, 2 disks | RAID 1 | Exact mirror |
| Balanced cost/speed/safety | RAID 5 | One-disk parity |
| Large arrays, high safety | RAID 6 | Two-disk tolerance |
| Databases, high transaction (OLTP, core banking) | **RAID 10** | Fast random write + redundancy, quick rebuild |

**Organization with huge data processing:** choose **RAID 10** if write performance is critical (databases), or **RAID 6 / RAID 60** if capacity and two-disk safety matter more than write speed. Justify with performance + fault tolerance + rebuild time.

### RAID in databases

- **Relevance:** databases need high IOPS and must never lose committed data.
- **Uses:** data files on RAID 10 / RAID 5; transaction logs on RAID 1 or RAID 10 (sequential writes, must be safe); backups on RAID 5/6.
- **Is it possible?** Yes — DBMS just sees one logical disk; the RAID controller or OS handles striping and redundancy.
- Improves **performance** (parallel access) and **protection** (mirroring/parity).

### Advantages and disadvantages of RAID

- **Advantages:** higher performance, fault tolerance, high availability (hot swap), large single volume, data protection without downtime.
- **Disadvantages:** extra disks cost money, parity writes are slower, complex setup, rebuilds stress disks, **not a backup** (does not protect against deletion, virus, ransomware, fire).

RAID is used in database and server storage mainly to **improve performance** (parallel disk access) and to **protect data** (mirroring or parity let a failed disk be replaced without losing anything) — not as a substitute for backups, since it does not protect against accidental deletion or a whole-array disaster.

![RAID striping: strips 1, 2 and 3 are read in parallel from three separate RAID disks through a RAID controller and presented to the I/O subsystem as a single large-capacity disk](images/raid-parallel-gfg.png)

*The idea under every RAID level: the **RAID controller presents several physical disks to the OS as one logical drive**, and because strips are read from all of them **in parallel**, throughput multiplies. The levels then differ only in what they do with the extra space:

| Level | Technique | Min disks | Usable capacity | Survives |
|---|---|---|---|---|
| **RAID 0** | **striping only** | 2 | **100%** | **nothing** — one disk dies and all data is lost |
| **RAID 1** | **mirroring** | 2 | **50%** | one disk per mirror |
| **RAID 5** | striping + **distributed parity** | **3** | **(n−1)/n** | **1** disk |
| **RAID 6** | striping + **double parity** | **4** | **(n−2)/n** | **2** disks |
| **RAID 10** | **mirror then stripe** | **4** | **50%** | fast *and* redundant — the usual database choice |

Two things get asked every time. **RAID 0 provides speed and no redundancy whatever**, despite the name. And **RAID is not a backup** — it protects against a *disk* failing, not against deletion, corruption, ransomware or fire. Parity works by XOR, which is how RAID 5 rebuilds a lost disk from the survivors; the cost is the **write penalty**, since every write must also update parity. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*
The controller decides, level by level, whether to chase speed, safety, or a balance of both.

### Common exam traps & quick MCQ facts

- RAID = Redundant Array of **Independent** (originally Inexpensive) Disks.
- Mirror of all disks: **RAID 1**.
- Fastest read/write and most efficient storage (100% capacity): **RAID 0** — but no fault tolerance.
- Striping with (distributed) parity: **RAID 5**; dedicated parity: RAID 3/4.
- Double parity: **RAID 6** (min 4 disks, survives 2 failures).
- RAID 2 uses **Hamming code**; RAID 3 = byte-level; RAID 4/5 = block-level.
- RAID 10 = mirror then stripe; min **4** disks; 50% capacity.
- RAID 0 is not truly "redundant".
- Parity is computed with **XOR**.
- RAID protects data via **mirroring or parity (redundancy)**.
- RAID is **not a backup**.
- Minimum disks: RAID 0 = 2, RAID 1 = 2, RAID 5 = 3, RAID 6 = 4, RAID 10 = 4.

### How to answer the previous questions

- **Mirror of all disks:** RAID 1.
- **Fastest / most efficient storage:** RAID 0.
- **How RAID protects data:** redundancy — mirroring or parity lets lost data be rebuilt.
- **Why RAID in database storage:** performance (parallel I/O) + fault tolerance/availability.
- **Name the RAID from a picture:** identical disks = RAID 1; blocks alternating with no parity = RAID 0; rotating "P" blocks = RAID 5; two P/Q per stripe = RAID 6; mirrored pairs striped = RAID 10.
- **Which RAID is best and why / huge data organization:** use the "best" table; usually RAID 10 for DB, RAID 5/6 for bulk.
- **Striping with parity:** RAID 5 (distributed); RAID 3/4 (dedicated).
- **Concept, relevance and use in database:** definition + RAID in databases section.
- **Drive failure:** degraded mode → replace/hot-spare → rebuild → monitor.
- **Purpose / importance in data-centre server / advantages:** "Why RAID" list + advantages.
- **Define RAID and types/levels, RAID 0/1/5:** level table + diagrams.
- **RAID 1 vs RAID 5 with illustration:** comparison table + ASCII diagrams.
- **RAID 1 storage count (500 GB, 2×30 GB):** 2 disks (show working and assumption).

*Source (GfG): RAID (Redundant Arrays of Independent Disks) — https://www.geeksforgeeks.org/dbms/raid-redundant-arrays-of-independent-disks/ (rebuild steps, hot spare and "best level by need" guidance: not from GfG)*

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

**Analogy:** a shopkeeper keeps the 20 most-sold items on the front counter (cache) and the rest in the back store-room (RAM). Most customers are served from the counter in seconds; only rare items need a trip to the store-room.

### Key characteristics (GfG)

- Extremely fast buffer between CPU and RAM; built from **SRAM**.
- Holds frequently requested data and instructions for immediate CPU use.
- More expensive per byte than RAM, cheaper than registers.
- Volatile — contents vanish when power is off.
- Managed fully by **hardware** (invisible to the programmer).

### Uses of cache memory / why it is a performance factor

- The CPU is much faster than DRAM. Without cache the CPU would **wait (stall)** on almost every memory access.
- Cache keeps the hot data close, so most accesses finish in a few cycles instead of ~100.
- A higher **hit ratio** directly lowers the average memory access time, which lowers total CPU time. That is why cache size and levels are listed as a performance factor (BTRC question).
- It also reduces traffic on the system bus, leaving bandwidth for I/O and other cores.

### Locality of reference

- **Temporal locality** — a recently used item will likely be used again soon (loop counter, a function called many times). Managed with replacement such as **LRU**.
- **Spatial locality** — items near a recently used address will likely be used soon (next array element, next instruction). That is why a whole **block (line)** is loaded, not just one word.

### Cache levels

```
L1 : built into the CPU core itself — smallest, fastest, checked first
L2 : a bit larger and slightly slower, sometimes per-core, sometimes shared
L3 : larger still, shared by all cores, slower than L1/L2 but far faster than RAM
```

| Level | Typical size | Location | Speed |
|---|---|---|---|
| L1 (split into I-cache + D-cache) | 32–64 KB per core | Inside core | ~1–4 cycles |
| L2 | 256 KB – 2 MB per core | On chip | ~10 cycles |
| L3 | 8 – 64 MB shared | On chip, shared by cores | ~30–50 cycles |
| RAM | GB | Off chip | ~100+ cycles |

(Sizes and cycles are typical figures, not from GfG.)

Other cache kinds (GfG): instruction vs data cache, **unified vs split** cache, **disk cache** (RAM buffer for a hard disk).

### How a cache read works (step by step)

1. CPU issues an address.
2. Cache splits the address into **tag | index (line/set) | offset**.
3. The index selects a line (or set); the stored **tag** is compared with the address tag, and the **valid bit** is checked.
4. **Match + valid → cache hit** → the word at *offset* is sent to the CPU.
5. **No match → cache miss** → the whole block is fetched from RAM, placed in the cache (evicting an old block if needed), then the word is sent to the CPU.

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

**Two ways to write the average access time (GfG):**

- **Hierarchical (look-through)** — check cache first, then memory on a miss:
  `t_avg = h × tc + (1 − h) × (tc + tm) = tc + (1 − h) × tm`
- **Simultaneous (look-aside)** — cache and memory are accessed in parallel:
  `t_avg = h × tc + (1 − h) × tm`
- When the question already gives "time on a miss" as one number, simply use `t_avg = h × T_hit + (1 − h) × T_miss`.

**CPU time** = (CPU execution cycles + memory stall cycles) × clock cycle time.
Memory stall cycles = memory accesses × miss rate × miss penalty.

### Worked example 1 — PGCB (miss time given directly)

Hit = 5 ns, miss = 50 ns, hit ratio = 80%.

```
t_avg = 0.8 x 5 + 0.2 x 50 = 4 + 10 = 14 ns
```

### Worked example 2 — Bangladesh Bank (tm = 100 ns, tc = 50 ns, h = 90%)

```
Simultaneous access : 0.9 x 50 + 0.1 x 100        = 45 + 10 = 55 ns
Hierarchical access : 0.9 x 50 + 0.1 x (50 + 100) = 45 + 15 = 60 ns
```

Write both and state the assumption; most textbooks expect **55 ns** when nothing is said about checking the cache first, and **60 ns** for the hierarchical model.

### Worked example 3 — AMAT form

Hit time 1 ns, miss rate 5%, miss penalty 80 ns → AMAT = 1 + 0.05 × 80 = **5 ns**.

### Types of cache misses (the 4 Cs)

| Miss | Why it happens | How to reduce |
|---|---|---|
| **Compulsory (cold / cold-start)** | First ever access to a block — it was never in cache | Larger blocks, prefetching |
| **Capacity** | Cache is too small to hold the program's whole working set, so blocks are evicted and needed again | Bigger cache |
| **Conflict (collision)** | In direct-mapped / set-associative caches, several blocks compete for the same line/set even though other lines are free | Higher associativity, victim cache |
| **Coherence** | Another processor wrote the block, so this copy was invalidated | Coherence protocol tuning |

**Compulsory vs capacity (asked twice in 2024–2026):**

| Point | Compulsory (cold) miss | Capacity miss |
|---|---|---|
| Cause | Block accessed for the first time | Cache cannot hold all needed blocks |
| Would a bigger cache help? | No (it still must be loaded once) | Yes |
| Would it happen in an infinite cache? | Yes | No |
| Fix | Larger block size, prefetching | Larger cache |
| Example | First iteration of a loop over a new array | Looping over a 1 MB array with a 256 KB cache |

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

**Address fields:**

```
Direct mapped      :  | TAG | LINE (index) | WORD/BYTE OFFSET |
Fully associative  :  |        TAG         | WORD/BYTE OFFSET |
k-way set assoc.   :  | TAG |  SET index   | WORD/BYTE OFFSET |
```

- Offset bits = log2(block size in bytes).
- Index bits = log2(number of lines) (direct) or log2(number of sets) (set-associative). Sets = lines ÷ k.
- Tag bits = address bits − index bits − offset bits.

**GfG example:** 8 memory blocks, 4 cache lines, direct mapped → block 4 goes to line 4 mod 4 = 0 and replaces block 0. In a 2-way set-associative cache with 4 lines there are 2 sets; block 0 → set 0, block 1 → set 1, block 4 → set 0 (can sit beside block 0).

| Feature | Direct | Fully associative | Set-associative |
|---|---|---|---|
| Where a block can go | One fixed line | Any line | Any line in one fixed set |
| Address fields | TAG, LINE, WORD | TAG, WORD | TAG, SET, WORD |
| Comparisons per access | 1 | All lines (parallel) | k (lines in set) |
| Search time | Lowest | Highest | Medium |
| Tag bits | Fewest | Most | Medium |
| Hardware cost | Lowest | Highest | Medium-high |
| Conflict misses | High | None | Low |
| Hit ratio | Lowest | Highest (GfG) | High |

**Advantages / disadvantages (BCIC question):**
- **Direct mapping** — Adv: simple, cheap, fast lookup (one comparison). Disadv: high conflict misses, poor space use, unpredictable performance when two hot blocks share a line.
- **Associative mapping** — Adv: most flexible, no conflict misses, best hit ratio. Disadv: needs a comparator for every line (expensive associative memory), slower search, more power.

### Worked example 4 — direct-mapped cache, 16 KB data, 4-word blocks, 32-bit address

Assume 1 word = 4 bytes (32-bit architecture), byte addressing.

```
Data size  = 16 KB = 2^14 bytes = 2^12 words
Block size = 4 words = 16 bytes      -> offset = log2(16) = 4 bits
                                         (2 bits word-in-block + 2 bits byte-in-word)
Number of blocks (lines) = 2^12 / 4 = 2^10 -> index = 10 bits
Tag = 32 - 10 - 4 = 18 bits
```

**Tag / index / offset = 18 / 10 / 4** (Bangladesh Bank 2023 answer).

**Total bits in the cache (Combined Bank 2024):**

```
Bits per line = data (4 words x 32) + tag + valid
              = 128 + 18 + 1 = 147 bits
Total         = 2^10 x 147 = 150,528 bits  (= 147 Kibit, about 18.4 KB)
```

So the cache needs about 1.15 × the bits of the data alone.

### Worked example 5 — set-associative

64 KB cache, 64-byte blocks, 4-way, 32-bit address: lines = 2^16/2^6 = 2^10; sets = 2^10/4 = 2^8 → set = 8 bits; offset = 6 bits; tag = 32 − 8 − 6 = **18 bits**.

### Replacement and write policies

- **Replacement** (when a set/cache is full): **LRU** (least recently used), FIFO, LFU, random. Direct mapping needs none (only one choice).
- **Write-through:** write to cache **and** RAM every time — simple, consistent, more bus traffic.
- **Write-back:** write only to cache; mark the line **dirty**; write to RAM when evicted — faster, less traffic.

### Cache coherence (in multi-core / multi-processor systems)

When several processors each cache their own copy of the same memory block, their copies can disagree after one of them writes — the **cache coherence problem**. The standard fix is the **MESI protocol**, where every cache line is in one of four states:

```
M (Modified)  : only this cache has the block, and it has been changed
E (Exclusive) : only this cache has the block, unchanged
S (Shared)    : several caches hold identical, unmodified copies
I (Invalid)   : this copy is stale and must not be used
```
When one processor writes to a Shared block, it broadcasts an invalidate signal, so every other cache marks its copy Invalid and must re-fetch the new value on its next read.

### Cache vs main memory

| Point | Cache | Main memory (RAM) |
|---|---|---|
| Technology | SRAM | DRAM |
| Speed | Much faster | Slower |
| Size | KB–MB | GB |
| Cost/bit | Higher | Lower |
| Location | Inside/near CPU | On motherboard |
| Managed by | Hardware | OS + hardware (MMU) |
| Holds | Copies of frequently used blocks | Running programs and data |

### Advantages and disadvantages of cache (GfG)

- **Advantages:** much faster than RAM, reduces program execution time, lower latency, keeps frequently used instructions/data near the CPU.
- **Disadvantages:** costly, small, temporary (volatile), increases system cost; coherence complexity in multi-core.

![How a main memory address is split for cache lookup: the main memory address divides into an index field of s bits and a block offset of n bits, and the cache address divides the index into a tag of s minus r bits and an index of r bits, keeping the same n-bit block offset](images/cache-memory-gfg.webp)

*What actually happens on **"CPU checks L1 first"**. A memory address is not looked up whole — it is **split into three fields**. The **index** picks which cache **line** to look in, the **tag** is stored alongside the data and is compared to confirm this is the right block (many addresses map to the same line), and the **block offset** selects the byte inside the line. A **hit** means the tag matched; a **miss** means the whole **block** is fetched from the next level down and copied up — note it fetches a block, not one byte, which is **spatial locality** being exploited. The three **mapping** schemes differ only in how much freedom a block has: **direct mapped** (each block has exactly **one** permitted line — simplest and fastest, but two hot blocks fighting over one line cause repeated **conflict misses**), **fully associative** (a block may go **anywhere** — fewest misses, but every tag must be compared, which is expensive), and **set associative** (a compromise: **k lines per set**, so "4-way" means four choices — what real CPUs use). **Hit ratio = hits ÷ total accesses**, and **average access time = (h × cache time) + ((1−h) × memory time)**. Write policy is **write-through** (cache and RAM together — safe, slower) or **write-back** (RAM updated later — faster, but data is lost on a crash). (Diagram: GeeksforGeeks, "Cache Memory in Computer Organization".)*
A request climbs down the levels only as far as it must, and the fetched data is copied back up so the next request is faster.

### Common exam traps & quick MCQ facts

- References found in the cache are called **hits** (not found = misses).
- Cache is made of **SRAM**.
- Hit ratio = hits / total accesses; miss ratio = 1 − hit ratio.
- Direct mapping: line = block mod lines. Set-associative: set = block mod sets.
- Fully associative has **no index field** — only tag + offset.
- Direct mapping has the most conflict misses; fully associative has none.
- A 1-way set-associative cache = direct mapped; an N-way cache with N = all lines = fully associative.
- Compulsory misses happen even in an infinite cache.
- Larger block size reduces compulsory misses but can increase conflict misses / miss penalty.
- LRU uses temporal locality; loading whole blocks uses spatial locality.
- MESI = Modified, Exclusive, Shared, Invalid.
- Write-back uses a **dirty bit**; every line also has a **valid bit**.
- L1 is fastest and smallest; L3 is shared by all cores.

### How to answer the previous questions

- **References available in cache are called:** hits.
- **What is cache memory / concepts / use:** definition + locality + levels + hit/miss + "uses" list.
- **Cache hit and cache miss:** definitions + read steps 1–5 + hit ratio formula.
- **Compulsory vs capacity miss:** use the 4 Cs table and the comparison table.
- **Advantages/disadvantages of direct vs associative mapping:** bullet list under the mapping table.
- **Total bits / tag-index-offset for 16 KB direct-mapped, 4-word blocks, 32-bit:** worked example 4 (18/10/4; 147 × 1024 = 150,528 bits).
- **How cache changes / increases performance; why it is a performance factor:** "uses" section + AMAT formula with a number.
- **Average read time numericals:** examples 1–2 (14 ns; 55 or 60 ns).
- **Cache vs main memory:** comparison table.

*Source (GfG): Cache Memory in Computer Organization, Cache Coherence Protocols in Multiprocessor System, Cache Memory Performance, Difference between Direct, Associative and Set-Associative Mapping, Types of Cache Misses — https://www.geeksforgeeks.org/computer-organization-architecture/cache-memory-in-computer-organization/, https://www.geeksforgeeks.org/computer-organization-architecture/cache-coherence-protocols-in-multiprocessor-system/, https://www.geeksforgeeks.org/computer-organization-architecture/cache-memory-performance/, https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-direct-mapping-associative-mapping-set-associative-mapping/, https://www.geeksforgeeks.org/types-of-cache-misses/ (16 KB worked example follows the standard Patterson–Hennessy method: not from GfG)*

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

GfG definition: *"Addressing modes specify how an instruction identifies the data, or operands."* They tell the CPU whether the operand is an immediate value, a register, or something stored in memory.

### Machine code, mnemonics and the assembler

Think of it like this: the CPU only understands numbers (binary). Humans cannot easily remember `10001011 11000011`, so we write a short word like `MOV` instead.

| Point | Machine code | Mnemonic / assembly code |
|---|---|---|
| Form | Binary / hex numbers (e.g. `8B C3`) | Short English-like words (e.g. `MOV AX, BX`) |
| Who reads it | CPU directly | Humans; must be translated first |
| Translator needed | None | **Assembler** (MASM, NASM, TASM) |
| Readability | Very hard | Easy |
| Error-prone | Very | Less |
| Portability | Tied to one CPU | Also tied to one CPU family |

- A **mnemonic** is the short name of an operation: `MOV`, `ADD`, `JMP`. In `START: MOV AX, BX` → `START` is the **label**, `MOV` is the **mnemonic (opcode)**, `AX, BX` are the **operands**.
- The **assembler** converts mnemonics into machine code (opcode bytes). The reverse tool is a **disassembler**.
- Assembly is called a **second-generation language (2GL)**; machine code is **1GL** (not from GfG).

### Basic instruction format

```
[label:]   mnemonic   operand1, operand2   [; comment]

START:     MOV  AX, BX     ; copy BX into AX
```
The **mnemonic** (MOV, ADD, JMP...) is the operation, the **operands** are what it works on, and text after `;` is a comment ignored by the assembler.

### Common rules of 8086 assembly language

1. One instruction per line: `label: mnemonic destination, source ; comment`.
2. In two-operand instructions the **first operand is the destination**, the second is the **source** (`MOV AX, BX` means AX ← BX).
3. **Both operands cannot be memory** — `MOV [1000H], [2000H]` is illegal; go through a register.
4. **The destination can never be an immediate value** (GfG: "destination cannot be immediate").
5. Both operands must be the **same size** (`MOV AX, BL` is illegal: 16-bit vs 8-bit).
6. You cannot load an immediate value straight into a segment register (`MOV DS, 1000H` is illegal; use `MOV AX,1000H` then `MOV DS,AX`) and CS cannot be a destination of MOV (not from GfG).
7. Hex numbers end with `H`; a hex number starting with a letter needs a leading 0 (`0A5H`) (not from GfG).
8. Labels end with a colon; comments start with `;`.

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
11. I/O mode    : port address for IN / OUT — IN AL, 45H
12. Relative    : jump target = IP + 8/16-bit displacement — JNZ label
```
- **Square brackets always mean "the contents of"** in 8086 assembly — `MOV AX, 1234H` loads the number itself (immediate), but `MOV AX, [1234H]` loads whatever is *stored at* address 1234H (direct). Forgetting the brackets is one of the most common beginner mistakes.

#### Each mode in a little more detail (GfG)

| Mode | Where the operand is | Effective address (EA) | GfG examples |
|---|---|---|---|
| Register | In a register | none (no memory) | `MOV AX, BX`, `XOR AX, DX`, `ADD AL, BL` |
| Immediate | Inside the instruction (8 or 16-bit data) | none | `MOV AX, 2000`, `MOV CL, 0A`, `ADD AL, 45`, `AND AX, 0000` |
| Direct (displacement) | Memory | EA = displacement in instruction | `MOV AX, [0500]` |
| Register indirect | Memory | EA = BX, SI or DI | `MOV AX, [DI]`, `ADD AL, [BX]` |
| Based | Memory | EA = BX/BP + displacement | `MOV AL, [BP+0100]` |
| Indexed | Memory | EA = SI/DI + displacement | `MOV AX, [SI+2000]`, `MOV AL, [DI+3000]` |
| Based indexed | Memory | EA = base + index | `MOV AX, [BX+SI]` |
| Based indexed + displacement | Memory | EA = base + index + disp | `MOV AL, [SI+BP+2000]` |
| String | Memory via SI/DI | SI, DI auto-inc/dec using Direction Flag | `MOVSB`, `MOVSW` |
| I/O | I/O port | port number | `IN AL, 45`, `OUT 50, AL` |
| Relative | Code | new IP = IP + displacement | `JNZ label` |

- **Physical address = Segment × 10H + Effective address** (GfG writes "Segment address + Effective address"; the segment value is shifted left by 4 bits first).
- Base registers = **BX, BP**; index registers = **SI, DI** (GfG).
- `[BP]`-based addressing uses the **SS** segment by default; BX/SI/DI use **DS** (not from GfG).

#### Worked example — finding the physical address

Given DS = 2000H, BX = 0100H, SI = 0020H. Instruction: `MOV AX, [BX+SI+05H]` (based indexed with displacement).

1. EA = BX + SI + disp = 0100H + 0020H + 0005H = **0125H**.
2. Physical address = DS × 10H + EA = 20000H + 0125H = **20125H**.
3. AX gets the 16-bit word stored at 20125H (low byte) and 20126H (high byte).

#### Worked example — direct vs immediate vs register

Memory location DS:1234H contains 5678H. BX = 0009H.

| Instruction | Mode | AX after |
|---|---|---|
| `MOV AX, 1234H` | Immediate | 1234H (the number itself) |
| `MOV AX, [1234H]` | Direct | 5678H (what is stored there) |
| `MOV AX, BX` | Register | 0009H |

Speed order: **Register ≈ Immediate (fastest, no memory access) > Direct / Indirect > Based-indexed with displacement (most address computation)**.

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

#### Instructions asked by name in exams

| Instruction | What it does (simple words) | Example |
|---|---|---|
| **ADC** D, S | D = D + S + CF (previous carry). Used to add numbers larger than 16 bits. | `ADC DX, BX` |
| **SBB** D, S | D = D − S − CF (subtract with borrow) | `SBB AX, CX` |
| **CMP** D, S | Computes D − S, **does not save the result**, only sets flags (ZF, CF, SF…) | `CMP AX, BX` |
| **JBE** label | Jump if Below or Equal (unsigned): jumps when **CF = 1 OR ZF = 1**. Same as JNA. | `JBE NEXT` |
| **TEST** D, S | Bitwise AND, result **not stored**, only flags change | `TEST AL, 01H` (is bit 0 set?) |
| **XCHG** D, S | Swaps contents of two registers or register and memory | `XCHG AX, BX` |
| **PUSH** S | SP ← SP − 2, then store S at top of stack | `PUSH DX` |
| **POP** D | Copy top of stack into D, then SP ← SP + 2 | `POP AX` |
| **PUSHF / POPF** | Push / pop the 16-bit **flag register** on the stack | `PUSHF` |
| **JNZ** label | Jump if Not Zero (ZF = 0) | `JNZ LOOP1` |
| **LDS** reg, mem | Load a 32-bit far pointer: reg ← word at mem, **DS** ← word at mem+2 | `LDS SI, [2000H]` |
| **LES** reg, mem | Same as LDS but loads **ES** | `LES DI, [3000H]` |
| **LEA** reg, mem | Load the **effective address (offset)**, not the data | `LEA SI, ARRAY` |
| **CLD / STD** | Clear / set Direction Flag. DF = 0 → string ops **auto-increment** SI/DI | `CLD` |
| **CLC / STC / CMC** | Clear / set / complement the carry flag | `STC` |
| **CLI / STI** | Disable / enable maskable interrupts (IF flag) | `CLI` |
| **LAHF / SAHF** | Load AH from low flag byte / store AH into flags | `LAHF` |
| **XLAT** | AL ← [BX + AL] — table lookup | `XLAT` |
| **LOOP** label | CX ← CX − 1; jump if CX ≠ 0 | `LOOP AGAIN` |
| **HLT / NOP** | Halt the CPU / do nothing for one instruction | `HLT` |

#### Conditional jumps (GfG table)

| Jump | Condition | Used after comparing |
|---|---|---|
| JC / JNC | CF = 1 / CF = 0 | — |
| JZ (JE) / JNZ (JNE) | ZF = 1 / ZF = 0 | equal / not equal |
| JA / JNBE | CF = 0 AND ZF = 0 | unsigned above |
| JAE / JNB | CF = 0 | unsigned above or equal |
| JB / JNAE | CF = 1 | unsigned below (not from GfG table) |
| JBE / JNA | CF = 1 OR ZF = 1 | unsigned below or equal |
| JG / JNLE | ZF = 0 AND SF = OF | signed greater |
| JGE / JNL | SF = OF | signed greater or equal |
| JL / JNGE | SF ≠ OF | signed less |
| JLE / JNG | ZF = 1 OR SF ≠ OF | signed less or equal |
| JCXZ | CX = 0 | — |
| LOOPE / LOOPZ | ZF = 1 AND CX ≠ 0 | — |

Memory trick: **Above/Below = unsigned**, **Greater/Less = signed**.

### Code example — adding two 32-bit numbers with ADC

```
MOV AX, 0FFFFH   ; low word of number 1
MOV DX, 0001H    ; high word of number 1      -> number 1 = 0001FFFFH
ADD AX, 0001H    ; low words: FFFF + 1 = 0000, CF = 1
ADC DX, 0000H    ; high words: 0001 + 0000 + CF(1) = 0002
; result DX:AX = 0002:0000H = 00020000H
```
Line by line: `ADD` produces a carry out of the low word; `ADC` adds that carry into the high word. Without ADC the answer would wrongly be 00010000H.

### Code example — tracing a program fragment

```
MOV AX, 0005H    ; AX = 5
MOV BX, 0003H    ; BX = 3
CMP AX, BX       ; 5 - 3 = 2 -> ZF = 0, CF = 0 ; AX is still 5
JBE SKIP         ; jump only if CF=1 or ZF=1 -> NOT taken
XCHG AX, BX      ; AX = 3, BX = 5
SKIP: PUSH AX    ; stack top = 3
POP CX           ; CX = 3
```
Final: AX = 3, BX = 5, CX = 3. The trick: always track each register and each flag after every line; CMP never changes AX.

### Advantages and disadvantages of many addressing modes (GfG)

- **Advantages:** instructions become more versatile (registers, memory or immediate data); register and indexed modes make loops and array processing efficient; register addressing is fastest because there is no memory access.
- **Disadvantages:** indirect and indexed modes make program logic harder to read and maintain; large displacements add memory overhead; modes are tied to a specific CPU, so code is not portable.

Choosing the right addressing mode matters for speed: immediate and register modes need no memory access and are fastest, while modes that touch memory are slower but essential for working with arrays, records and pointers.

| Mode | Where the operand is | 8086 example | Speed |
|---|---|---|---|
| **Register** | **in a CPU register** | `MOV AX, BX` | **fastest** — no memory access at all |
| **Immediate** | **inside the instruction itself** | `MOV AX, 5000H` | very fast, but the value is fixed at assembly time |
| **Direct** | at an **address given in the instruction** | `MOV AX, [2000H]` | one memory access |
| **Register indirect** | at the address **held in a register** | `MOV AX, [BX]` | one memory access; the address can change at run time |
| **Based** | **base register + displacement** | `MOV AX, [BX+4]` | for **records/structs** — base points at the record, displacement picks the field |
| **Indexed** | **index register + displacement** | `MOV AX, [SI+2]` | for **arrays** — displacement is the array start, index walks the elements |
| **Based-indexed** | **base + index (+ displacement)** | `MOV AX, [BX+SI+4]` | for **2-D arrays and arrays of records** |

**Why so many modes exist** is the real question: they let one instruction reach data whose
location is **not known until the program runs**. Immediate and direct are fixed at assembly
time; everything from register-indirect downwards computes the address **during execution**,
which is what makes loops over arrays possible at all — increment the index register and the
same instruction now reaches the next element.

**The ordering by speed** is also examined: **register > immediate > direct > indirect >
based/indexed**, because each step adds either a memory access or an address calculation.
In the 8086, **BX, BP are the base registers and SI, DI the index registers**; the address
the instruction computes is the **effective address (EA)**, which the BIU then turns into a
**physical address** with `segment × 10H + EA`.
Each mode is suited to a different kind of data: constants, registers, single variables, or structured data like arrays.

### Common exam traps & quick MCQ facts

- In `START: MOV AX, BX`, **MOV is the mnemonic (opcode)**; START is a label; AX, BX are operands.
- "EA = constant + contents of a register" → **indexed / based (displacement) addressing mode**.
- `MOV AX, 1234H` = **immediate**; `MOV AX, [1234H]` = **direct**; `MOV AX, BX` = **register**.
- Destination can never be immediate; memory-to-memory MOV is not allowed.
- **CMP** = SUB without storing; **TEST** = AND without storing.
- **JBE** jumps if CF = 1 or ZF = 1 (unsigned).
- **ADC** adds the carry flag too; **SBB** subtracts the borrow.
- **CLD** makes DF = 0 → SI/DI increment in string instructions; **STD** makes them decrement.
- **LDS** loads a register and **DS**; **LES** loads a register and **ES**; **LEA** loads only the offset.
- **PUSHF** pushes the flag register; PUSH decreases SP by 2.
- Base registers: BX, BP. Index registers: SI, DI.
- Physical address = segment × 16 + offset (20-bit address, 1 MB space).
- The assembler converts mnemonics to machine code.

### How to answer the previous questions

- **"In START: MOV AX, BX, MOV is…"** → the mnemonic / opcode (operation code).
- **"EA = constant + contents of register" mode** → indexed (displacement) addressing; give `MOV AX, [SI+2000]`.
- **"Which is immediate mode in 8086?"** → the option with a constant and no brackets, e.g. `MOV AX, 1234H`.
- **"Consider the following program fragment…"** → trace register and flag values line by line like the traced example above.
- **Mnemonic vs machine code** → use the comparison table; mention the assembler.
- **Direct vs immediate vs register addressing** → definitions + the AX-after table + speed order.
- **Difference between two instructions** (e.g. `MOV AX,1234H` vs `MOV AX,[1234H]`, or `LEA` vs `MOV`, `CMP` vs `SUB`) → state what each stores and where.
- **ADC, CMP, JBE / ADC, XCHG, POP, JNZ / LDS, PUSHF, TEST, CLD** → one row each from the "asked by name" table, plus a one-line example.
- **Four common rules of assembly language** → pick four from the rules list (destination first, no mem-to-mem, no immediate destination, same size). For "types of hazard" → structural, data and control hazards (see the Instruction Pipelining topic).
- **Describe addressing modes of 8086** → list all modes with EA formula and example from the big table, plus the physical address worked example.
- **Propagation vs transmission delay** (appears in this list) → propagation delay = distance / signal speed; transmission delay = packet size / bandwidth (not from GfG; see Computer Networks note).

*Source (GfG): Addressing modes in 8086 microprocessor, 8086 Instruction Set, Program execution transfer instructions in 8086, Data transfer instructions in 8086 — https://www.geeksforgeeks.org/computer-organization-architecture/addressing-modes-8086-microprocessor/, https://www.geeksforgeeks.org/electronics-engineering/8086-instruction-set/, https://www.geeksforgeeks.org/program-execution-transfer-instructions-8086-microprocessor/, https://www.geeksforgeeks.org/data-transfer-instructions-8086-microprocessor/*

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

Real-life analogy: a bus is like a city's main road. Every building (CPU, RAM, I/O) is connected to the same road, so you do not need a private road between every pair of buildings. GfG: a bus *"minimizes the connections needed for component interaction."*

### Key characteristics (GfG)

- Made of physical connections: wires, PCB tracks (circuits) or cables.
- Connects the **CPU, memory and I/O devices**.
- Simplifies data transfer and improves efficiency.
- Only **one device can drive (send on) a shared bus at a time**; others listen (not from GfG).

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
| Control | Both (GfG: bidirectional; some lines one-way) | Read/write/interrupt signals | — |

Together these three form the **system bus**, the main communication path between the processor and everything else.

#### 1. Address bus — in detail

- GfG: it *"transports memory addresses which the processor wants to access in order to read or write data."*
- It flows **only from the CPU outward** (to memory / I/O) → unidirectional.
- Capacity formula: **addressable locations = 2^n**, where n = number of address lines.

| Address lines (n) | 2^n | Memory (byte-addressable) | Example CPU |
|---|---|---|---|
| 4 | 16 | 16 bytes | (GfG example) |
| 16 | 65,536 | 64 KB | 8085 (8-bit CPU) |
| 20 | 1,048,576 | 1 MB | 8086 / 8088 |
| 24 | 16,777,216 | 16 MB | 80286 |
| 32 | 4,294,967,296 | 4 GB | 80386 / 32-bit CPUs |

(CPU examples: not from GfG.)

**Worked example 1.** A CPU has 20 address lines. Max memory = 2^20 = 1,048,576 bytes = **1 MB**.

**Worked example 2.** We need to address 256 KB of memory. 256 KB = 2^8 × 2^10 = 2^18 → **18 address lines**.

**Worked example 3.** A memory chip is 4K × 8. Address lines = log2(4096) = **12**; data lines = **8**.

#### 2. Data bus — in detail

- GfG: it *"transfers instructions coming from or going to the processor"* — a two-way highway.
- Width = number of bits moved at once. **The "n-bit processor" name usually comes from the data bus / register width**: 8085 = 8-bit data bus, 8086 = 16-bit data bus, 8088 = 8-bit external data bus.
- Wider data bus → more data per cycle → higher bandwidth.

**Bandwidth formula (not from GfG):** Bus bandwidth = bus width (bytes) × clock rate × transfers per clock.
Example: 64-bit (8-byte) bus at 100 MHz, 1 transfer per clock → 8 × 100 M = **800 MB/s**.

#### 3. Control bus — in detail

Typical signals (not from GfG): `RD` (memory/IO read), `WR` (write), `IO/M` (memory or I/O), `ALE` (address latch enable), `INTR` / `INTA` (interrupt request / acknowledge), `HOLD` / `HLDA` (DMA bus request / grant), `READY`, `RESET`, `CLK`.

### Connecting CPU with RAM, ROM and I/O through buses

```
            +-------------------- Address Bus (one-way) ------------------+
            |                 |                  |                        |
       +---------+       +---------+        +---------+              +---------+
       |   CPU   |       |   ROM   |        |   RAM   |              |   I/O   |
       +---------+       +---------+        +---------+              +---------+
            |                 |                  |                        |
            +================ Data Bus (two-way) =========================+
            |                 |                  |                        |
            +----------- Control Bus (RD, WR, IO/M, INTR...) --------------+
```
How a memory read works (step by step):
1. CPU puts the address on the **address bus**.
2. A decoder selects the right chip (ROM, RAM or an I/O port) from the high address bits (chip select).
3. CPU activates **RD** (and IO/M) on the **control bus**.
4. The selected chip places the data on the **data bus**.
5. CPU latches the data; for a write, CPU puts data on the data bus and activates **WR** instead.

### Types of buses by location / role (not from GfG)

| Bus | Where | Notes |
|---|---|---|
| Internal (local / processor) bus | Inside the CPU chip | Links ALU, registers, control unit |
| System bus / front-side bus (FSB) | CPU ↔ memory (chipset) | Address + data + control |
| Backside bus | CPU ↔ cache | Very fast |
| Expansion (I/O) bus | Motherboard ↔ add-on cards | ISA, PCI, PCIe, AGP |
| External / peripheral bus | Computer ↔ external devices | USB, SCSI, SATA, FireWire |

- **Serial bus** sends one bit at a time on one line (USB, SATA, PCIe lanes); **parallel bus** sends many bits at once on many lines (old PCI, IDE/PATA, printer port).
- **Synchronous bus** uses a common clock; **asynchronous bus** uses handshaking signals.

### USB (Universal Serial Bus)

USB is the industry-standard serial bus for connecting peripherals (keyboards, storage, phones) to a computer, replacing older serial and parallel ports. It was created in 1994-96 by a group of companies including Intel, Microsoft and IBM, and is largely **self-configuring** — the user does not set IRQs or addresses manually.

GfG definition: *"Universal Serial Bus (USB) is an industry standard that establishes specifications for connectors, cables, and protocols for communication, connection, and power supply."*

```
USB 1.1 : 12 Mbps
USB 2.0 : 480 Mbps (High Speed)
USB 3.0 : 5 Gbps  (SuperSpeed)
USB 3.1 : 10 Gbps
```

| Version (GfG) | Year | Speed | Power |
|---|---|---|---|
| USB 1.x | 1996 | 1.5–12 Mbps | 5 V, 500 mA (2.5 W) |
| USB 2.0 | 2000 | 480 Mbps | 5 V, 500–900 mA |
| USB 3.x | 2008+ | 5–40 Gbps (USB 3.2 up to 40 Gbps per GfG) | up to 20 V, 5 A (100 W) |

**Connectors (GfG):** Mini USB (old cameras), Micro USB (6.85 × 1.8 mm, phones), **USB Type-C** (reversible — plugs in either way). All versions are backward compatible.

#### Components of a USB bus (block diagram)

```
                 +----------------------+
                 |   Host computer      |
                 |  USB Host Controller |   <- only ONE host; it controls all traffic
                 |      Root Hub        |
                 +----------+-----------+
                            |
             +--------------+--------------+
             |                             |
        +---------+                   +---------+
        |  Hub    |                   | Device  |  (function: mouse)
        +---------+                   +---------+
         |       |
   +--------+ +--------+
   | Device | | Device |   (functions: keyboard, flash drive)
   +--------+ +--------+
   Tiered-star topology: up to 127 devices, max 5 m cable per segment
```
- **Host / host controller** — the master; starts every transfer and assigns addresses (not from GfG).
- **Root hub** — built into the host; gives the first ports (not from GfG).
- **Hub** — expands one port into many; up to 7 tiers (not from GfG).
- **Device (function)** — the peripheral. Inside it, **endpoints** are the data channels (IN endpoints send data to the host, OUT endpoints receive from it) and **interfaces** are groups of endpoints for one function (GfG, Android USB article).
- **Cable** — 4 wires in USB 2.0: **VBUS (+5 V), D+, D−, GND** (data is sent differentially on D+/D−) (not from GfG).
- **Transfer types:** control, bulk, interrupt, isochronous (not from GfG).

#### USB advantages and limitations (GfG)

- **Advantages:** self-configuring, **hot-pluggable** (plug/unplug without reboot), standard connectors, minimal user action, supplies power to the device.
- **Limitations:** cable length max **5 m**; **master–slave protocol** — devices cannot talk to each other directly, only via the host; complex protocol; logo licensing fees.

### Other expansion buses

```
PCI / PCIe : connects graphics cards and other high-speed expansion cards
             to the motherboard — PCIe uses point-to-point serial "lanes"
SCSI       : an older bus for connecting drives and other peripherals
```
- **AGP (Accelerated Graphics Port)** — a dedicated bus for the graphics card (and so the monitor) in older PCs; replaced by **PCIe x16** (not from GfG).
- **Southbridge** controls USB, SATA, PCI and BIOS connections; **northbridge** handled CPU–RAM–graphics (GfG, North bridge vs South bridge).

| Bus | Carries | Direction | Width decides |
|---|---|---|---|
| **Address bus** | **where** in memory or which I/O port | **unidirectional** — CPU out only | **how much memory can be addressed: 2ⁿ** |
| **Data bus** | the **actual value** being read or written | **bidirectional** | **how many bits move per transfer** (the "word size") |
| **Control bus** | timing and command signals — **READ, WRITE, CLOCK, INTERRUPT, RESET, bus request/grant** | **mixed** | — |

**The address-bus calculation is the standard numerical question:** **n address lines address
2ⁿ locations**. So **16 lines → 64 KB**, **20 lines → 1 MB** (the 8086), **32 lines → 4 GB**,
**64 lines → 16 EB**. And the direction column is the standard theory question: **the address
bus is unidirectional because only the CPU ever says where; the data bus is bidirectional
because values travel both ways.**

**The 8086 specifically** has a **16-bit data bus and a 20-bit address bus**, and its lines
**AD0-AD15 are multiplexed** — they carry the address first and the data afterwards, which
saves pins but needs an external latch (the **8282**) and the **ALE** signal to separate them.

**External interfaces** build on the same idea. **USB** — Universal Serial Bus — is serial,
**hot-pluggable**, supplies power, and supports **127 devices** through hubs (USB 2.0 480
Mbps, 3.0 5 Gbps, 3.1 10 Gbps). **PCIe** connects expansion cards over **serial lanes (x1,
x4, x16)**, where more lanes means more bandwidth. **SATA** connects drives at up to **6
Gbps (≈600 MB/s)**. Note the industry direction all three show: **parallel buses gave way to
serial ones**, because at high clock speeds the skew between parallel wires becomes the
limiting factor.
The address bus says *where*, the data bus carries *what*, and the control bus says *when and how* — all three must act together for a single memory access to complete.

### Common exam traps & quick MCQ facts

- Address bus is **unidirectional** (CPU → memory); data bus is **bidirectional**.
- Communication path between microprocessor and memory / physical connection between CPU, memory and other parts = **bus (system bus)**.
- "A single communication system that transfers data between major components inside a computer" = **bus**.
- 8086 external address bus = **20 bits** (1 MB); data bus = 16 bits.
- 8-bit microprocessor (8085) has a **16-bit address bus** (64 KB).
- n address lines → 2^n locations; 2^10 = 1 K, 2^20 = 1 M, 2^30 = 1 G.
- USB = **Universal Serial Bus**; USB 2.0 = 480 Mbps; USB 3.0 = 5 Gbps.
- USB supports up to **127 devices**, is hot-pluggable, max cable 5 m.
- Monitor/graphics card bus: **AGP** in old PCs, **PCIe** today (display cable itself: VGA/HDMI/DisplayPort).
- Width of data bus decides word size moved per cycle; width of address bus decides memory size.
- Control bus carries RD, WR, interrupt, clock signals.

### How to answer the previous questions

- **"The address bus flows in…"** → one direction (unidirectional), from CPU to memory/I/O.
- **"Communication path / physical connection / single communication system between microprocessor, memory and other parts"** → bus (system bus).
- **8086 external address bus width** → 20 bits. **Address bits for an 8-bit microprocessor** → 16 bits.
- **USB stands for** → Universal Serial Bus.
- **Bus used to connect the monitor (graphics) to CPU** → AGP (old) / PCIe; pick AGP if offered.
- **"Maximum three words, complete the section"** (bus fill-in) → use short answers: "address bus", "data bus", "control bus", "unidirectional", "bidirectional".
- **Buses in a microcomputer + connection of RAM, ROM, I/O** → draw the ASCII diagram, list the three buses with the table, and give the 5 read/write steps.
- **System bus and its types with figure** → definition + three buses (detail sections) + mermaid/ASCII figure + width formulas.
- **Components of a USB bus with block diagram** → host controller, root hub, hubs, devices (endpoints/interfaces), 4-wire cable; draw the tiered-star diagram.

*Source (GfG): What is a Computer Bus?, What is USB (Universal Serial Bus)?, Understanding USB Communication in Android Apps, Difference between North bridge and South bridge — https://www.geeksforgeeks.org/computer-organization-architecture/what-is-a-computer-bus/, https://www.geeksforgeeks.org/computer-networks/universal-serial-bus-usb/, https://www.geeksforgeeks.org/android/understanding-usb-communication-in-android-apps/, https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-north-bridge-and-south-bridge/*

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

GfG: *"A Microprocessor is a programmable device that takes in input, performs some arithmetic and logical operations over it and produces the desired output."* In simple words, it is a digital device on one chip that can **fetch** instructions from memory, **decode** them and **execute** them. Analogy: it is the "brain" of the computer, but a brain with no hands, eyes or notebook — memory and I/O must be attached from outside.

### What a microprocessor does

```
1. Fetch  : gets the next instruction from memory
2. Decode : figures out what the instruction means
3. Execute: carries it out (an ALU operation, a memory access, a jump, ...)
```
It needs *external* support chips — RAM, ROM, I/O ports — to build a working computer around it.

GfG lists three basic jobs:
1. **Arithmetic & logic operations** — add, subtract, multiply, divide, AND/OR/compare (and floating point in modern chips) using the **ALU**.
2. **Data movement** — moving data between registers and memory locations.
3. **Control & decision making** — the **Program Counter (PC)** holds the address of the next instruction, so the processor can jump and take decisions (branches).

### Basic components (block diagram)

```
                 +-------------------------------------------+
                 |              MICROPROCESSOR               |
                 |                                           |
  Address Bus <--+--[ PC / SP / Address registers ]          |
                 |            |                              |
   Data Bus  <-->+--[ Register array: A, B, C, ... ]         |
                 |            |                              |
                 |     +-------------+     +-----------+     |
                 |     |    ALU      |<--->|  Flags    |     |
                 |     +-------------+     +-----------+     |
                 |            |                              |
                 |  [ Instruction Register + Decoder ]       |
                 |            |                              |
 Control Bus <-->+--[ Timing & Control Unit ] <-- Clock      |
                 +-------------------------------------------+
```

| Component | Job |
|---|---|
| **ALU** (Arithmetic Logic Unit) | Does all arithmetic and logic operations |
| **Register array** | Very fast tiny storage inside the chip (accumulator, general-purpose registers) |
| **Accumulator** | Main register that holds one operand and the ALU result (8085: register A) (not from GfG) |
| **Program Counter (PC)** | Address of the next instruction |
| **Stack Pointer (SP)** | Address of the top of the stack (not from GfG) |
| **Instruction Register + Decoder** | Holds the current instruction and decodes its opcode (not from GfG) |
| **Flag register** | Status bits: Zero, Carry, Sign, Parity, Auxiliary carry, Overflow (not from GfG) |
| **Timing & Control Unit** | Generates control signals and synchronises everything with the clock |
| **Buses** | Address, data and control buses connect it to memory and I/O |

### Basic terms (GfG)

| Term | Meaning |
|---|---|
| Instruction set | Group of instructions the microprocessor can execute — the interface between hardware and software |
| Bus | Carries data, address and control information |
| IPC | Instructions executed per clock cycle |
| Clock speed | Operations per second, measured in MHz or GHz |
| Bandwidth | Number of bits processed in a single instruction |
| Word length | Number of bits the processor handles at once (8, 16, 32, 64-bit) |
| Data types | Binary, ASCII, signed and unsigned numbers |

### Evolution / generations of microprocessors (GfG)

| Generation | Word size | Years | Examples |
|---|---|---|---|
| 1st | 4-bit | 1971–72 | **Intel 4004** (first microprocessor, 1971), Rockwell PPS-4, Intel 8008 |
| 2nd | 8-bit | 1973+ | Intel 8008/8080/**8085**, (8088 has 8-bit external bus) |
| 3rd | 16-bit | 1978+ | **Intel 8086**, 80286 |
| 4th | 32-bit | 1985+ | Intel 80386, 80486 |
| 5th | 64-bit | 1995+ | Pentium Pro onward, Core 2, i3/i5/i7 |

- GfG background: transistor invented in 1947 (Bell Labs); IC in 1958 (Jack Kilby, Texas Instruments); the first microprocessor (4004) came from **Intel** (INTegrated ELectronics).
- Clock speed examples (GfG): 8086 = 4.7–10 MHz; 80386 = 16–33 MHz; Core i7 = 2.66–3.33 GHz.

### Types of microprocessors (GfG)

- **CISC** — one instruction can do many low-level operations; few registers. Examples: Intel 386/486, Pentium, Motorola 68000.
- **RISC** — simple instructions, usually one clock cycle each, heavy pipelining, many registers. Examples: IBM RS6000, DEC Alpha, ARM.
- **EPIC** — the compiler marks parallel instructions; instructions are packed in 128-bit bundles. Example: IA-64 (Itanium).
- Others (not from GfG): **DSP** (digital signal processor), **ASIC** (application-specific), **co-processor** (e.g. 8087 maths co-processor).

See the "RISC vs CISC Architecture" topic for the full comparison table.

### How the invention of the microprocessor advanced ICT

- Put a whole CPU on one cheap chip → **personal computers** became possible (Apple II, IBM PC) and computers moved from labs into homes and offices.
- Huge fall in **size, cost and power**, and huge rise in speed (MHz → GHz, 4-bit → 64-bit).
- Enabled **mobile phones, laptops, tablets, smart cards, ATMs**, digital switches in telecom, routers and modems (GfG applications: telecommunications).
- Enabled the **Internet and networking** devices, digital banking, e-governance, multimedia.
- **Embedded systems**: washing machines, microwave ovens, cars' ECUs, medical devices, industrial automation (GfG applications).
- Basis of IoT, AI accelerators and cloud servers today (not from GfG).

### Microprocessor vs Microcontroller

A **microcontroller** packs a processor core *together with* memory (RAM/ROM) and I/O ports on the *same* chip, purpose-built for one embedded control job rather than general computing.

GfG: a microcontroller is *"a small computer on a single integrated circuit that is designed to control specific tasks"* — CPU + ROM/RAM + I/O ports + **timers** all on one chip.

| Point | Microprocessor | Microcontroller |
|---|---|---|
| Contains | Only the processing unit | Processor + RAM/ROM + I/O ports, all on one chip |
| Needs external memory/IO | Yes | No (mostly self-contained) |
| Purpose | General-purpose computing | One specific control task |
| Cost & power | Higher | Lower |
| Typical architecture | Von Neumann | Harvard |
| Used in | Desktops, laptops, servers | Washing machines, cars, medical devices, IoT |
| Examples | Intel Core, AMD Ryzen | Arduino (AVR), PIC, 8051 |

#### Hardware-related differences (GfG table)

| Aspect | Microprocessor | Microcontroller |
|---|---|---|
| Integration | CPU + external support chips | Highly integrated single chip |
| Memory | External RAM/ROM needed | On-chip ROM/RAM |
| I/O ports | Few | Many on-board ports |
| Peripherals (timers, ADC, serial) | External | Built-in |
| Clock speed | Typically > 1 GHz | Typically < 100 MHz |
| Processing power | High | Lower |
| Power consumption | High | Low (good for battery devices) |
| Size of system | Larger | Small, compact |
| System cost | High | Low |
| Instruction set | More flexible / complex | Fixed, simple (often bit-manipulation instructions) |
| Flexibility | Designer chooses amount of RAM/ROM/I/O | Fixed by the chip |

- A microprocessor is chosen when the job needs real computing power and flexibility (a full OS, many programs). A microcontroller is chosen when the job is fixed and small (read a sensor, control a motor) and every extra cent and milliwatt matters.
- GfG note: modern **SoC (System-on-Chip)** devices (phone chips) blur the line — many parts on one chip but still called processors.

#### Components of a microcontroller (e.g. 8051) (not from GfG)

```
8-bit CPU + 4 KB ROM + 128 bytes RAM + 4 I/O ports (32 pins)
+ 2 timers/counters + 1 serial port (UART) + interrupt controller + oscillator
```

| | **Microprocessor** | **Microcontroller** |
|---|---|---|
| What is on the chip | **the CPU only** — ALU, CU, registers | **a whole computer**: CPU **+ RAM + ROM/Flash + I/O ports + timers + ADC + serial** |
| Needs external chips? | **yes** — RAM, ROM and I/O must be added | **no** — it is a **"system on a chip"** |
| Designed for | **general-purpose computing**, high performance | **one dedicated embedded task**, real-time control |
| Cost and power | higher, and it needs more board space | **cheap and very low power** |
| Clock speed | GHz | typically MHz |
| Architecture | usually **von Neumann** | usually **Harvard** (separate code and data memory) |
| Examples | **Intel 8086, Core i7, AMD Ryzen** | **8051, AVR/Arduino, PIC, ARM Cortex-M, ESP32** |

**The one-line answer:** a **microprocessor is the brain and needs a body built around it; a
microcontroller already is the whole body.** That is why a PC uses a microprocessor — it must
be general, fast and expandable — while a washing machine, a microwave, a car's engine
controller, a TV remote and an IoT sensor use microcontrollers: the task is fixed, the
budget is small, and the power envelope is tiny.

The related word is **embedded system** — a computer built into a larger device to do one
job, almost always built around a microcontroller, and usually with a **real-time**
requirement, which is what the on-chip **timers** and interrupt lines exist for.
The microprocessor needs everything else wired in separately; the microcontroller already has it built in — the core trade-off between flexibility and integration.

### Advantages and disadvantages

| | Microprocessor | Microcontroller |
|---|---|---|
| Advantages | High speed, powerful, flexible, runs full OS and many programs | Cheap, low power, small, self-contained, reliable for one job |
| Disadvantages | Needs many external chips, costly, more power and heat | Limited memory and speed, hard to upgrade, not general purpose |

### Common exam traps & quick MCQ facts

- "A hardware device capable of executing a sequence of instructions" = **microprocessor** (processor/CPU).
- First microprocessor: **Intel 4004 (1971), 4-bit**.
- 8085 = 8-bit; 8086 = 16-bit; 80386 = 32-bit.
- Microcontroller = CPU + memory + I/O + timers on **one chip**.
- Microcontroller → usually **Harvard** architecture; microprocessor → usually **Von Neumann**.
- PC holds the address of the **next** instruction.
- Word length = bits processed at once.
- Clock speed unit = Hz (MHz/GHz); IPC = instructions per cycle.
- 8051, PIC, AVR (Arduino) = microcontrollers; Intel Core, AMD Ryzen = microprocessors.
- EPIC = Explicitly Parallel Instruction Computing (IA-64).

### How to answer the previous questions

- **"Hardware device capable of executing a sequence of instructions"** → microprocessor.
- **What is a microprocessor / its work at a glance** → GfG definition + fetch-decode-execute + the three basic jobs (ALU, data movement, control).
- **Basic components of a microprocessor** → block diagram + component table (ALU, registers, PC, SP, IR/decoder, flags, timing & control, buses).
- **Microprocessor and ICT progress** → definition + "How the invention advanced ICT" bullets (PC revolution, mobile, internet, embedded systems).
- **What is a microcontroller; µP vs µC (2 differences / hardware differences)** → definition + both comparison tables (memory on-chip, I/O ports, peripherals, power, cost, architecture).
- **RISC vs CISC (asked together)** → short types list here + full table in "RISC vs CISC Architecture" topic.

*Source (GfG): What's difference between Microcontroller (µC) and Microprocessor (µP)?, Introduction of Microprocessor, Evolution of Microprocessors — https://www.geeksforgeeks.org/electronics-engineering/whats-difference-between-microcontoller-%c2%b5c-and-microprocessor-%c2%b5p/, https://www.geeksforgeeks.org/electronics-engineering/introduction-of-microprocessor/, https://www.geeksforgeeks.org/computer-organization-architecture/evolution-of-microprocessors/*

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

GfG: *"Pipelining is a mechanism used to improve system performance in which tasks are executed in an overlapping manner."* The pipe is divided into **stages (segments)**; between stages, **buffers called pipeline (interface) registers** hold the intermediate results. All stages move forward together on a **common clock**.

Real-life analogy: washing clothes. Washer → dryer → folding. While load 1 is in the dryer, load 2 is already in the washer. Each load still needs all three steps, but a finished load comes out much more often.

### The classic 5-stage pipeline

```
IF (Fetch) -> ID (Decode) -> EX (Execute) -> MEM (Memory access) -> WB (Write back)

I1 | IF | ID | EX |MEM | WB |
I2      | IF | ID | EX |MEM | WB |
I3           | IF | ID | EX |MEM | WB |
I4                | IF | ID | EX |MEM | WB |
                       ^ from here, one instruction completes every cycle
```

| Stage | What happens (GfG) |
|---|---|
| **IF** – Instruction Fetch | Fetch the instruction from memory using the Program Counter |
| **ID** – Instruction Decode | Decode the opcode and read the register operands |
| **EX** – Execute | ALU does the arithmetic/logic or computes an address |
| **MEM** – Memory Access | Load/store reads or writes data memory |
| **WB** – Write Back | Write the result back to the register file |

- These are also the **5 stages of the DLX pipeline** (DLX is the teaching RISC processor of Hennessy & Patterson; same as MIPS) (not from GfG).
- A simpler **4-stage pipeline** is often taught as: **Fetch (FI) → Decode (DI/DA) → Execute (EX) → Write/Store result (WO)** — or FI, DA (decode + calculate address), FO (fetch operand), EX (not from GfG).

### Single-cycle vs multi-cycle vs pipelined (why modern CPUs pipeline)

| Design | How it works | Clock period | Problem |
|---|---|---|---|
| Single-cycle | Every instruction finishes in ONE long cycle | Set by the **slowest** instruction (e.g. load) | Fast instructions waste time; low clock rate |
| Multi-cycle | Each instruction takes several short cycles, one stage per cycle, no overlap | Set by the slowest **stage** | Only one instruction in flight; hardware idle |
| Pipelined | Multi-cycle stages **plus overlap** | Slowest stage + latch delay | Hazards must be handled |

Why pipelining wins (GfG benefits):
- **Increased throughput** — many instructions in progress at once.
- **Efficient resource utilisation** — every unit is busy almost every cycle.
- **Higher clock frequency** — each stage does less work, so the clock can be faster.
- Single-cycle must stretch its clock to fit the slowest instruction; pipelining makes the clock as short as one stage.

### Performance formulas (GfG)

Let **k** = number of stages, **n** = number of instructions, **Tp** = time of one clock cycle (one stage).

| Quantity | Formula |
|---|---|
| Time, non-pipelined | ET_non = n × k × Tp |
| Time, pipelined | ET_pipe = (k + n − 1) × Tp |
| Speed-up | S = (n × k) / (k + n − 1) → approaches **k** when n >> k |
| Efficiency | E = S / k |
| Throughput | n / [(k + n − 1) × Tp] |
| Latency of one instruction | k × Tp |
| Ideal CPI (large n) | 1 |

- **Speed-up** ≈ number of pipeline stages, for a long enough program: `Speed-up = (n × k) / (k + n − 1)`, which approaches `k` (the stage count) as the number of instructions `n` grows large.
- Pipelining raises **throughput** (instructions finished per second), not the time any *single* instruction takes to finish.
- GfG: a 4-stage pipeline running 2 instructions takes 8 cycles without overlap but only **5 cycles** with overlap (4 + 2 − 1).

#### Worked example 1 — cycles and speed-up

A 5-stage pipeline runs 100 instructions; each stage = 10 ns.
1. Pipelined time = (5 + 100 − 1) × 10 = 104 × 10 = **1040 ns**.
2. Non-pipelined time = 100 × 5 × 10 = **5000 ns**.
3. Speed-up = 5000 / 1040 ≈ **4.81** (close to k = 5).
4. Efficiency = 4.81 / 5 ≈ **96%**. Throughput = 100 / 1040 ns ≈ 96 million instructions/s.

#### Worked example 2 — unequal stages

Stages take 60, 50, 90 and 80 ns; latch delay 10 ns. Pipeline clock = max stage + latch = 90 + 10 = **100 ns**.
- 1000 instructions pipelined: (4 + 1000 − 1) × 100 = 100,300 ns.
- Non-pipelined: each instruction = 60+50+90+80 = 280 ns → 280,000 ns.
- Speed-up = 280,000 / 100,300 ≈ **2.79** (not 4, because the stages are unbalanced) (not from GfG).

#### Worked example 3 — "fetch and execute cycle" with a 2-stage pipeline

Fetch = 1 cycle, execute = 1 cycle, 6 instructions.
```
Cycle:   1    2    3    4    5    6    7
Fetch:  I1   I2   I3   I4   I5   I6
Exec:        I1   I2   I3   I4   I5   I6
```
Total = k + n − 1 = 2 + 6 − 1 = **7 cycles** (non-pipelined: 12 cycles). This is the classic **fetch–execute overlap (instruction prefetch)** used by the 8086's BIU/EU (not from GfG).

### Pipeline hazards

A **hazard** is anything that stops the next instruction from starting exactly on time, forcing a **stall** (a wasted "bubble" cycle). GfG: *"any condition that causes a pipeline to stall or operate inefficiently."*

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

#### Structural hazard (resource conflict) — GfG example

In clock cycle 4, I1 is in MEM (loading data) while I4 is in IF (fetching its instruction) from the **same memory**. Only one can use it, so I4 stalls. Conflicting resources: ALU, memory, registers, buses. **Fix:** duplicate resources / split memory into **instruction memory and data memory** (Harvard style, separate I-cache and D-cache).

#### Data hazard — the three dependency types (GfG)

| Type | Also called | Meaning | Example |
|---|---|---|---|
| **RAW** (Read After Write) | True dependency | Later instruction reads what an earlier one writes | `ADD R1,R2,R3` then `SUB R4,R1,R5` |
| **WAR** (Write After Read) | Anti-dependency | Later instruction writes a register an earlier one still reads | `SUB R4,R1,R5` then `ADD R1,R2,R3` |
| **WAW** (Write After Write) | Output dependency | Both write the same register; order must be kept | `ADD R1,..` then `MUL R1,..` |

- **RAR (Read After Read) is NOT a hazard** — reading twice changes nothing.
- Fixes (GfG): **forwarding / bypassing**, **pipeline interlocks** (hardware detects and inserts stalls), **instruction scheduling** by the compiler. WAR/WAW are removed by **register renaming** (not from GfG).

#### Control (branch) hazard — GfG example

```
BEQ R1, R2, LABEL
ADD R3, R4, R5     ; already fetched
SUB R6, R7, R8     ; already fetched
```
If the branch is taken, ADD and SUB were fetched by mistake and must be **flushed**. Causes: conditional branches, jumps, calls/returns. Fixes: **branch prediction**, **delayed branching** (delay slot), **Branch Target Buffer (BTB)**, **speculative execution**.

Deeper pipelines can reach higher clock speeds, but a wrong branch guess then wastes more cycles — which is why very deep pipelines (like the Pentium 4's 31 stages) were eventually abandoned in favour of shorter, better-balanced ones.

#### Effect of stalls on speed-up (not from GfG)

Speed-up with stalls = pipeline depth / (1 + average stall cycles per instruction).
Example: 5 stages, 20% instructions are branches with 2-cycle penalty → stalls/instr = 0.2 × 2 = 0.4 → speed-up = 5 / 1.4 ≈ **3.57**.

### Superscalar, VLIW and related ideas

- **Superscalar** (GfG): the processor has **multiple execution units** and **issues more than one instruction per clock cycle** → throughput > 1 instruction per cycle (CPI < 1).
- **"Pentium has a superscalar architecture"** means: the 1993 Pentium had **two integer pipelines (U and V pipes)** and could issue **two simple integer instructions in the same clock cycle** (GfG: multi-issue limited to two simple integer instructions).
- Superscalar features (GfG): multiple instruction issue, decoupled dataflow scheduling, speculative execution, out-of-order execution, precise interrupts.
- **VLIW** — the compiler packs several operations into one very long instruction word (GfG has a VLIW article).
- **Superpipelining** — more, shorter stages to raise the clock (not from GfG).

### Opcode and operand (machine code)

- **Opcode** = the part of the instruction that says *what to do* (ADD, MOV, JMP).
- **Operand** = the data or the address the operation works on (register, memory address, immediate value).
- `ADD R1, R2, R3` → opcode = ADD, operands = R1, R2, R3.

### Multiprocessor vs multicomputer & cache coherence (asked together)

| Point | Multiprocessor | Multicomputer |
|---|---|---|
| Memory | **Shared** common memory | Each node has **private** memory |
| Communication | Through shared variables | **Message passing** over a network |
| Coupling | Tightly coupled | Loosely coupled |
| Example | Multi-core PC, SMP server | Cluster, grid (not from GfG) |

- **Shared memory**: all processors read/write one address space; each has its own cache, so copies can disagree → **cache coherence problem**.
- **Two schemes to keep coherence** (not from GfG here; see Cache topic): **write-invalidate** (a write invalidates other copies — MESI) and **write-update / write-broadcast** (a write sends the new value to all copies).
- **Snooping cache**: every cache controller **watches (snoops) the shared bus**; when it sees a write to a block it holds, it invalidates or updates its copy. Good for bus-based systems; large systems use **directory-based** coherence instead.

![Pipelined versus non-pipelined execution compared on a grid of clock cycles: pipelined overlaps the fetch, decode, execute and write stages of consecutive instructions so instruction 2 starts at clock 2 and both finish by clock 5, while non-pipelined runs them one after another and needs 8 clocks](images/pipelining-gfg.webp)

*Count the clock cycles along the bottom — that is the entire argument for pipelining. **Non-pipelined (right):** instruction 2 cannot start until instruction 1 has finished all four stages, so two instructions take **8 clocks**. **Pipelined (left):** as soon as instruction 1 leaves Fetch, instruction 2 enters it, so the stages **overlap** and the same two instructions finish in **5 clocks**. With a k-stage pipeline running n instructions the time is **k + (n−1)** cycles instead of **n × k**, giving an ideal **speed-up of k**. The crucial point for the exam: **pipelining does not make one instruction faster — it increases throughput**, the number of instructions completed per unit time. Three **hazards** stop the ideal being reached. **Structural** — two stages want the same hardware at once (fixed by separate instruction and data caches, i.e. a Harvard split). **Data** — an instruction needs a result not yet written back (fixed by **forwarding/bypassing**, or by stalling with a bubble). **Control** — a **branch** means the wrong instructions were already fetched (fixed by **branch prediction**; a wrong guess means flushing the pipeline). (Diagram: GeeksforGeeks, "Computer Organization and Architecture - Pipelining".)*
Each stage hands its work to the next while starting on a new instruction itself, which is exactly what lets throughput rise even though each instruction's own journey stays the same length.

### Advantages and disadvantages

- **Advantages:** higher throughput, better hardware use, faster clock, CPI close to 1.
- **Disadvantages:** hazards and stalls, more complex control, pipeline registers add delay, latency of one instruction does not drop (may even rise), branch mispredictions cost more in deep pipelines.

### Common exam traps & quick MCQ facts

- The three hazards: **structural, data, control**. Anything else (e.g. "memory hazard", "cache hazard", "logical hazard") is **not** a pipeline hazard.
- RAR is not a hazard; RAW is the true dependency.
- Ideal speed-up of a k-stage pipeline = **k**.
- Pipelined time = (k + n − 1) cycles.
- Pipelining improves **throughput**, not single-instruction latency.
- Forwarding = bypassing; a load followed by its use still needs 1 stall (load-use hazard).
- Pipeline clock = slowest stage (+ latch delay).
- Separate I-cache and D-cache remove the memory structural hazard.
- Superscalar → CPI < 1 (more than one instruction per cycle).
- DLX/MIPS 5 stages: IF, ID, EX, MEM, WB.

### How to answer the previous questions

- **"Which is not a pipeline hazard?"** → pick the option that is not structural, data or control.
- **Why multi-stage pipelines beat single-cycle** → single-cycle clock = slowest instruction; pipeline clock = one stage; overlap gives ~k× throughput; use the comparison table and Example 1.
- **Stages of a multi-cycle datapath / DLX pipeline; what is a data hazard** → list IF, ID, EX, MEM, WB with the stage table; define RAW/WAR/WAW with the ADD/SUB example and give forwarding/stall.
- **What is pipelining; explain 4 stages** → definition + analogy + the 4-stage list (fetch, decode, execute, write-back) + timing diagram.
- **Multiprocessor vs multicomputer, shared memory, two cache-coherence schemes** → the comparison table + write-invalidate vs write-update.
- **How is computer architecture characterised** → by its instruction set (ISA), organisation (pipelining, cache, buses) and hardware/implementation; performance by CPI, clock rate, throughput (not from GfG).
- **"Pentium is superscalar" meaning** → two pipes (U, V), issues two instructions per clock.
- **Calculate fetch and execute cycles using a pipeline** → use k + n − 1 (Example 3) and compare with n × k.
- **Opcode vs operand; snooping cache** → the opcode/operand section + snooping bullet.
- **Fill in the gaps RISC or CISC** → pipelining is easier in RISC (fixed-length, single-cycle instructions); see the RISC vs CISC topic.

*Source (GfG): Basics of Pipelining, Pipeline Hazards, Execution and Throughput (Pipelining Set 1), Superscalar Architecture, What is Pentium? — https://www.geeksforgeeks.org/computer-organization-architecture/basics-of-pipelining/, https://www.geeksforgeeks.org/computer-organization-architecture/pipeline-hazards/, https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-and-architecture-pipelining-set-1-execution-stages-and-throughput/, https://www.geeksforgeeks.org/computer-organization-architecture/superscalar-architecture/, https://www.geeksforgeeks.org/computer-organization-architecture/what-is-pentium/*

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

GfG: the instruction cycle is *"the basic operational process of a computer's CPU, referring to the sequence of steps it follows to fetch, decode, and execute each machine-level instruction."* Analogy: a cook reads the next line of a recipe (fetch), understands it (decode), and does it (execute) — then moves to the next line.

```
1. FETCH   : PC's address goes to MAR -> memory sends the instruction back
             via MDR -> it is placed in the IR -> PC is incremented
2. DECODE  : the Control Unit reads the opcode in IR and works out the
             operation and the operands
3. EXECUTE : the ALU (or memory, or control flow) actually carries it out
```

### Registers used in the instruction cycle (GfG)

| Register | Full form | Job |
|---|---|---|
| **PC** | Program Counter | Holds the address of the **next** instruction; auto-increments after each fetch |
| **IR** | Instruction Register | Holds the instruction currently being executed |
| **MAR** | Memory Address Register | Holds the address being read/written |
| **MDR** (MBR) | Memory Data (Buffer) Register | Holds the data/instruction just read or to be written |

### Fetch cycle step by step (GfG)

1. Copy PC to MAR — `MAR ← PC`
2. Send a **read** signal to memory (control bus).
3. Memory puts the instruction into MDR — `MDR ← M[MAR]`
4. Copy MDR to IR — `IR ← MDR`
5. Increment PC — `PC ← PC + 1`

GfG example: the instruction at address 100 is loaded into IR, then PC becomes 101.

### Decode and execute (GfG)

- **Decode:** the Control Unit examines the opcode, decides the operation type, and identifies the operands/registers. Example: "LOAD 500" means *load data from address 500*.
- **Execute:** the actual work — ALU arithmetic/logic, data transfer, or a change of control flow (jump). Example: move Memory[500] into the Accumulator.

### Full instruction cycle with indirect and interrupt (not from GfG)

```
      +--> FETCH --> DECODE --> (indirect address? -> INDIRECT cycle: fetch operand address)
      |                                   |
      |                               EXECUTE
      |                                   |
      +------- no interrupt <---- INTERRUPT check ---- interrupt pending?
                                          |                 yes
                                          v
                        save PC on stack, load ISR address (INTERRUPT cycle)
```
- **Machine cycle** = one bus operation (memory read, memory write, I/O read…); an instruction cycle = one or more machine cycles.
- **T-state** = one clock period; a machine cycle = several T-states (e.g. 8085 opcode fetch = 4 T-states).

### Clock, clock cycle and GHz

- The **clock** is a crystal oscillator that produces a regular square wave; every CPU action is synchronised to its ticks.
- One **clock cycle** = one tick = time from one rising edge to the next.
- **Clock cycle time T = 1 / frequency.**
- **"Speed 3.5 GHz"** means the clock ticks **3.5 × 10^9 times per second**, so one cycle = 1 / 3.5×10^9 ≈ **0.286 ns**. It does NOT mean 3.5 billion instructions per second — that also depends on CPI and the number of cores.

| Frequency | Cycle time |
|---|---|
| 1 MHz | 1 µs |
| 100 MHz | 10 ns |
| 1 GHz | 1 ns |
| 2 GHz | 0.5 ns |
| 3.5 GHz | 0.286 ns |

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

**CPI (GfG):** *"the average number of clock cycles a processor takes to execute one instruction."* **CPI = total clock cycles / total instructions.** Lower CPI = more efficient. Weighted CPI for an instruction mix = Σ (fraction_i × cycles_i).

### Worked example

```
1 billion instructions, 2 GHz clock
50% take 3 cycles, 30% take 4 cycles, 20% take 5 cycles

CPI = 0.50x3 + 0.30x4 + 0.20x5 = 3.7

Total cycles = 1e9 x 3.7 = 3.7e9
Execution time = 3.7e9 / 2e9 = 1.85 seconds

MIPS = Instruction Count / (time x 10^6) = 1e9 / 1.85e6 = ~540 MIPS
```

#### Worked example 2 — MIPS from an instruction mix (700 MHz)

Clock = 700 MHz; instruction types need 4, 8 and 10 clocks; they appear 30%, 60%, 10%.
1. CPI = 0.30×4 + 0.60×8 + 0.10×10 = 1.2 + 4.8 + 1.0 = **7**
2. MIPS = f / (CPI × 10^6) = 700 × 10^6 / (7 × 10^6) = **100 MIPS**

#### Worked example 3 — which computer is faster?

Computer A: 3.2 GHz, CPI = 2.0. Computer B: 2.4 GHz, CPI = 1.2. Same program (same instruction count I).
1. Time_A = I × 2.0 / 3.2 GHz = **0.625 I ns**
2. Time_B = I × 1.2 / 2.4 GHz = **0.5 I ns**
3. B is faster; speed-up = 0.625 / 0.5 = **1.25 times faster** (25% faster).

Trick: a higher GHz does not guarantee more speed — compare **f / CPI** (instructions per ns): A = 1.6, B = 2.0.

#### Worked example 4 — GfG processor comparison

| Processor | Clock | CPI | Instructions | CPU time |
|---|---|---|---|---|
| A | 2 GHz | 2 | 10^6 | (10^6 × 2) / (2×10^9) = 1 ms |
| B | 3 GHz | 3 | 10^6 | (10^6 × 3) / (3×10^9) = 1 ms |

Same time even though B has the higher clock. GfG simple examples: 2000 cycles / 1000 instructions → CPI = 2; mix of 400×1 + 300×2 + 300×3 = 1900 cycles / 1000 → CPI = 1.9.

### Related formulas

```
Clock cycle time T = 1 / frequency
MIPS  = frequency / (CPI x 10^6)
AMAT  = hit time + miss rate x miss penalty
Amdahl's law : Speed-up = 1 / [ (1-P) + P/S ]
    P = fraction sped up, S = how much that fraction speeds up
```
**Amdahl's Law** matters because it shows a hard ceiling: even an *infinite* speed-up of 60% of a program only gives a 2.5x overall speed-up — the untouched 40% limits everything.

Amdahl example: 80% of a program is made 4× faster → speed-up = 1 / (0.2 + 0.8/4) = 1 / 0.4 = **2.5×**.

Other measures (not from GfG): **IPC = 1 / CPI**; **MFLOPS** = floating-point operations per second / 10^6; **Performance = 1 / execution time**; "X is n times faster than Y" → n = Time_Y / Time_X.

### Factors that decide microprocessor speed

| Factor | Effect |
|---|---|
| Clock speed (GHz) | More cycles per second |
| CPI / IPC (GfG: instruction mix, processor design) | Fewer cycles per instruction = faster |
| Word length / data bus width | More bits per operation |
| Address bus width | More memory reachable |
| Cache size and levels (GfG: memory hierarchy) | Fewer slow RAM accesses |
| Number of cores and threads | More work in parallel |
| Pipelining / superscalar | Overlap and multiple issue lower CPI |
| Branch prediction (GfG) | Fewer pipeline flushes |
| Instruction set (RISC/CISC) and compiler | Changes instruction count |
| RAM speed, FSB / bus speed | Feeds data faster |

GfG also lists modern challenges that raise real CPI above ideal: pipeline hazards, branch mispredictions, instruction-cache misses, ILP limits and resource contention. **Ideal CPI = 1** for a fully pipelined processor; real CPI is higher.

| Phase | What happens | Registers involved |
|---|---|---|
| **1. Fetch** | the address in the **PC** is placed on the address bus and the instruction is read into the **IR**; the **PC is then incremented** to point at the next instruction | **PC → MAR**, memory → **MDR → IR**, **PC = PC + 1** |
| **2. Decode** | the **Control Unit** works out what the opcode means and which operands are needed | **IR**, CU |
| **3. Execute** | the **ALU** performs the operation and the result goes to a register or memory; **flags** are updated | ALU, registers, flags |
| **(4. Store / Write-back)** | the result is written to its destination | |

That loop — the **fetch-decode-execute cycle**, also called the **instruction cycle** or the
**machine cycle** — repeats until the program halts, and it is the single most asked
definition in this topic. Note where the **PC increments: during fetch, not after execute**,
which is why a jump instruction works by *overwriting* the PC during execute.

**The performance formulas that go with it:**

- **CPU time = (instruction count × CPI) ÷ clock rate**
- **CPI** = average **clocks per instruction**; **IPC = 1/CPI**
- **MIPS = clock rate ÷ (CPI × 10⁶)**
- **clock period = 1 ÷ frequency** — so **1 GHz means a 1 ns cycle**
- **Speed-up (Amdahl's law) = 1 ÷ ((1 − p) + p/s)**, where p is the parallelisable fraction

**Amdahl's law is the one with a lesson:** if **20%** of a program is strictly sequential,
then **even with infinite processors the best possible speed-up is 5×**. The sequential part,
not the parallel part, sets the ceiling — which is why adding cores stops helping.
This fetch-decode-execute loop is the CPU's basic heartbeat, and CPU performance is fundamentally about doing this loop faster, or doing more useful work per loop.

### Common exam traps & quick MCQ facts

- The processor reading an instruction from memory = **fetch** (fetch cycle).
- CPU fetches the instruction according to the value of the **Program Counter (PC)**.
- The fetched instruction goes into the **IR**; the address goes through the **MAR**.
- CPU time = IC × CPI / f. MIPS = f(MHz) / CPI.
- Higher GHz alone does not mean faster; compare f / CPI.
- 1 GHz → 1 ns cycle; 2 GHz → 0.5 ns.
- CPI weighted average uses the **percentages** as weights.
- Amdahl's law limits speed-up by the part that is not improved.
- IPC is the inverse of CPI.
- Ideal pipelined CPI = 1; superscalar CPI < 1.

### How to answer the previous questions

- **MIPS with 700 MHz and 4/8/10 clocks at 30/60/10%** → Example 2: CPI = 7, **100 MIPS**.
- **"Processor reads an instruction from memory"** → fetch. **"CPU fetches according to the value of…"** → Program Counter.
- **CPU cycle maths / 1 billion instructions at 2 GHz** → main worked example: CPI 3.7, **1.85 s**.
- **"Operating system math: 700 MHz"** → same as Example 2.
- **Clock cycle; meaning of 3.5 GHz** → clock section: 3.5 billion ticks per second, cycle = 0.286 ns.
- **Computer A (3.2 GHz, CPI 2) vs B (2.4 GHz, CPI 1.2)** → Example 3: B is 1.25× faster.
- **Factors of microprocessor speed** → the factor table (clock, CPI, word length, cache, cores, pipelining, bus).

*Source (GfG): Primary Instruction Cycles, Cycles Per Instruction (CPI) — https://www.geeksforgeeks.org/computer-organization-architecture/different-instruction-cycles/, https://www.geeksforgeeks.org/computer-organization-architecture/cycles-per-instruction-cpi/ (interrupt/indirect cycle diagram, T-states and MIPS/Amdahl examples follow standard textbook formulas: not from GfG)*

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

GfG: *"A processor that has more than one core is called a Multicore Processor while one with a single core is called Unicore Processor or Uniprocessor."* Each core reads and executes instructions independently. Analogy: one kitchen (chip) with several cooks (cores) — each cook can make a different dish at the same time.

```
Single-core -> Dual-core -> Quad-core -> Octa-core ...
```

### Why multi-core happened

- Raising clock speed beyond ~4 GHz made chips too hot and power-hungry (the "power wall") (not from GfG).
- So designers put **more cores** on one die instead of making one core faster.
- GfG advantages: cores on one die give **better cache coherency**, are **energy efficient** (more performance per watt) and create **less bus traffic** than separate chips.
- GfG disadvantages: a dual-core gives only about **60–80%** more speed, not 2×; old OSs/software use only one core; software must be written for parallelism.

### Multicore vs multiprocessor (GfG)

A **multiprocessor system** = *"two or more processors or CPUs present in same computer, sharing system bus, memory and I/O."*

| Aspect | Multicore | Multiprocessor |
|---|---|---|
| Architecture | Many cores inside **one** CPU chip | Two or more **separate** CPU chips |
| Program execution | Runs a single program faster | Runs multiple programs faster |
| Reliability | Less (one chip) | More — one CPU failing does not stop others |
| Traffic | Lower | Higher (chips talk over the bus) |
| Configuration | None needed | Needs some configuration |
| Cost | Cheaper | More expensive |

### Hyper-Threading (Simultaneous Multithreading)

**Hyper-Threading** is Intel's technology that makes *one* physical core present itself to the OS as *two* logical processors, interleaving two threads on the same hardware.

GfG: Hyper-Threading lets *"a single physical processor function as two separate processors"*; each thread behaves like a **logical CPU**. The generic name is **SMT (Simultaneous Multi-Threading)**; AMD also uses SMT (not from GfG).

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

How it works, step by step:
1. The core keeps **two copies of the architectural state** (registers, program counter, flags).
2. The OS sees **two logical processors** and schedules two threads on them.
3. Both threads feed instructions into the **same** execution units, caches and pipeline.
4. When thread 1 waits (e.g. for memory), thread 2's instructions use the free units.

Uses of Hyper-Threading (GfG advantages):
- **Multitasking** — more processes run at once.
- **Better resource utilisation** — execution units stay busy.
- **Responsiveness** — lower response time for the user.

Disadvantages (GfG): **resource contention** (both threads fight for cache and units) and shared-resource delays; some workloads even get slower (not from GfG). Check support: **"Threads per core > 1"** (e.g. in `lscpu`).

| Point | Physical core | Logical (HT) thread |
|---|---|---|
| Hardware | Real, duplicated | Only register state duplicated |
| Parallelism | True | Interleaved on shared hardware |
| Performance gain | Nearly linear per core | ~20–30% |

"2 cores, 4 threads" means 2 real cores, each running 2 threads via Hyper-Threading — genuine parallelism from the cores, extra scheduling flexibility from the threads.

#### Core vs thread

| Core | Thread (hardware thread) |
|---|---|
| Physical hardware unit | Virtual / logical unit (GfG) |
| Has its own ALU, registers, L1 cache | Shares the core's units |
| Adds real parallel computing power | Uses idle time of a core |
| Count fixed by chip design | Usually 2 per core with HT/SMT |
| Example: quad-core = 4 cores | Quad-core with HT = 8 threads |

GfG formula: **logical processors = cores × threads per core** — dual-core with HT = 4 threads; octa-core with HT = 16 threads.

Note: a *software thread* (OS concept) is a unit of execution inside a process; a *hardware thread* is a logical CPU that can run one software thread at a time. "Core vs thread in networking" questions really mean this CPU core vs thread difference.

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

#### Reading model numbers — examples (not from GfG)

| Model | Generation | Meaning |
|---|---|---|
| i7-7700 | **7th** (Kaby Lake) | Desktop |
| i5-8250U | 8th (Kaby Lake R) | **U = ultra-low power** laptop (15 W) |
| i7-8650U | 8th | U = low-power mobile |
| i7-1065G7 | **10th (Ice Lake)** | G7 = graphics level; Ice Lake = 10 nm laptop chips |
| i9-13900K | 13th (Raptor Lake) | K = unlocked for overclocking |

Common suffixes: **K** = unlocked, **F** = no integrated graphics, **U** = ultra-low power, **H/HK** = high-performance mobile, **T** = power-optimised desktop, **Y** = extremely low power, **G1–G7** = integrated graphics tier.

Intel code names by generation (not from GfG): 1st Nehalem/Westmere, 2nd Sandy Bridge, 3rd Ivy Bridge, 4th Haswell, 5th Broadwell, 6th Skylake, **7th Kaby Lake**, 8th/9th Coffee Lake, **10th Comet Lake / Ice Lake**, 11th Tiger Lake / Rocket Lake, 12th Alder Lake, 13th Raptor Lake.

#### Core i5 vs Core i7 — hardware differences (not from GfG)

| Point | Core i5 | Core i7 |
|---|---|---|
| Cores/threads (same gen) | Fewer; HT often off on desktop parts of some gens | More; Hyper-Threading usually on |
| L3 (smart) cache | Smaller | Larger |
| Turbo clock | Lower | Higher |
| Integrated GPU | Usually same or slightly lower | Same or better |
| Price / power | Lower | Higher |
| Use | Office, general use | Heavy multitasking, editing, gaming |

### Multi-core related terms

- **SMP (Symmetric Multiprocessing)** — all cores are equal and share memory; the OS can run any task on any core.
- **Heterogeneous cores (big.LITTLE / P-cores + E-cores)** — fast performance cores plus small efficient cores (Intel 12th gen, ARM phones) (not from GfG).
- **Concurrency vs parallelism** — concurrency = tasks *interleave* on one core; parallelism = tasks *really run at the same time* on many cores.

| Term | What it means |
|---|---|
| **Core** | a **complete independent processing unit** — its own ALU, control unit and L1 cache |
| **Multi-core** | several cores on **one physical chip**, sharing L3 cache and the memory bus |
| **Thread** | one **stream of instructions**; the OS schedules threads onto cores |
| **Hyper-Threading (SMT)** | **one physical core presented to the OS as two logical cores** — it duplicates the *registers and state*, **not** the execution units |
| **Logical processors** | **cores × threads per core** — so a 4-core CPU with HT shows **8** in Task Manager |

**Why Hyper-Threading helps at all, and why it is not two cores**, is the examined point.
A core often **stalls** — waiting on a cache miss, or unable to use every execution unit
because the instruction stream has no independent work. SMT keeps a **second thread's state
ready** so the core can switch to it instantly and fill those idle slots. The gain is real
but partial: **typically 15-30%**, nowhere near the **~100%** a genuine extra core gives,
because the **execution hardware is still shared**.

**Why chips went wide instead of fast:** clock speeds stalled around 3-4 GHz because
**power and heat rise far faster than frequency**, so manufacturers added **cores** instead.
The catch is that **extra cores only help software written to use them** — a single-threaded
program runs no faster on 16 cores than on 4, and by **Amdahl's law** the sequential fraction
caps the benefit anyway.

Related terms: **multiprocessor** means several **separate chips**; **multitasking** is the OS
interleaving processes; **multithreading** is one process split into threads that **share its
memory**, which is what makes communication cheap and **race conditions** possible.
Two physical cores, each split into two logical threads by Hyper-Threading — four threads the OS can schedule work onto, but only two cores' worth of real execution hardware underneath.

### Common exam traps & quick MCQ facts

- Hyper-Threading is **Intel's** name for SMT; 1 core → 2 logical processors.
- HT gives about 20–30% more, not double.
- Logical CPUs = cores × threads per core (2 cores × 2 = 4 threads).
- A core is physical; a thread is logical/virtual.
- 7th gen Intel example: **i7-7700 / i5-7200U (Kaby Lake)**.
- **Ice Lake** = Intel **10th-generation** (10 nm) Core mobile processors.
- In i7-8650U, **U = Ultra-low power** (mobile).
- K = unlocked; F = no integrated GPU; H = high performance mobile.
- Dual-core ≈ 60–80% faster than single-core, not 100%.
- Multiprocessor is more reliable; multicore is cheaper.

### How to answer the previous questions

- **"Which one is a 7th-generation Intel processor?"** → the model whose number starts with 7 after the tier, e.g. Core i7-7700 / i5-7xxx.
- **"Ice Lake is the code name for…"** → Intel 10th-generation Core (10 nm, mainly laptop) processors.
- **"In i7-8650U, U means"** → Ultra-low power (mobile/laptop).
- **Core vs thread** → the core vs thread table + "cores × threads per core".
- **Core i5 vs i7 hardware difference** → the i5 vs i7 table (cores/threads, HT, cache, turbo).
- **What is Hyper-Threading and its use** → definition, the 4 "how it works" steps, uses (multitasking, utilisation, responsiveness).
- **"2 cores and 4 threads"** → 2 physical cores, each with HT giving 2 logical threads = 4 logical processors.
- **Example of a Core i7 generation processor** → i7-7700 (7th gen), i7-8650U (8th), i7-10510U (10th), i7-13700K (13th).

*Source (GfG): What is Hyper-Threading?, Difference between MultiCore and MultiProcessor System, What are Threads in Computer Processor or CPU? — https://www.geeksforgeeks.org/operating-systems/what-is-hyper-threading/, https://www.geeksforgeeks.org/operating-systems/difference-between-multicore-and-multiprocessor-system/, https://www.geeksforgeeks.org/operating-systems/what-are-threads-in-computer-processor-or-cpu/ (Intel model-number suffixes, code names and i5 vs i7 table: not from GfG)*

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

- **RISC = Reduced Instruction Set Computer.** GfG: *"a small, uniform set of instructions"*, each finishing in one clock cycle.
- **CISC = Complex Instruction Set Computer.** GfG: *"a large set of complex, variable-length instructions"* that can do several operations in one command and often need many cycles.

Analogy: RISC is a toolbox with a few simple tools you use very quickly, many times. CISC is a Swiss-army machine with a special tool for every job — fewer steps, but each step is slower and the machine is bigger.

### Why two philosophies exist (GfG history)

- In the early days programmers wrote assembly by hand, and memory was expensive, so designers added **powerful complex instructions** to make programs short → **CISC** (Intel x86, VAX).
- Once **high-level languages and compilers** took over, studies showed most programs use only a few simple instructions → designers made those simple ones very fast → **RISC** (1980s: Berkeley RISC, Stanford MIPS) (dates not from GfG).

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
GfG characteristics of RISC:
1. Simple instruction decoding.
2. One-word (fixed, usually 4-byte) instruction format.
3. One clock cycle per instruction.
4. Many general-purpose registers (register-to-register operations).
5. Simple, few addressing modes.
6. Uniform structure → ideal for **pipelining**.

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
GfG characteristics of CISC:
1. Complex instruction decoding.
2. Multi-word, variable-size instructions (x86: **1–15 bytes**).
3. Many clock cycles per instruction.
4. Fewer general-purpose registers; operations work directly on memory.
5. Many complex addressing modes.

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

Extra rows from GfG (Set 2 table):

| Aspect | CISC | RISC |
|---|---|---|
| Number of instructions | Large (hundreds) | Fewer than ~100 |
| Encoding | Variable 1–15 bytes | Fixed, typically 4 bytes |
| Operand formats | Many addressing formats | Simple base + displacement |
| Operations on | Memory and registers | Registers only |
| Pipeline efficiency | Poor | One instruction per cycle |
| RAM usage | Heavy | More efficient |
| Compiler work | Less | More (compiler does the hard work) |
| Examples (GfG) | Intel, AMD, 80386, VAX | SPARC, PowerPC, ARM, MIPS, RISC-V |

### Performance equation view (GfG)

```
CPU Time = (Instructions / Program) x (Cycles / Instruction) x (Seconds / Cycle)
```
- **CISC** tries to **reduce instructions per program**, accepting more cycles per instruction.
- **RISC** tries to **reduce cycles per instruction**, accepting more instructions per program.

#### Numeric illustration (not from GfG)

Same task, same 1 GHz clock (1 ns per cycle):

| | Instructions | CPI | Time |
|---|---|---|---|
| CISC | 1 complex MULT | 10 | 1 × 10 × 1 ns = 10 ns |
| RISC | 4 simple (LOAD, LOAD, MUL, STORE) | 1 (pipelined) | 4 × 1 × 1 ns = 4 ns |

So **at the same clock speed, RISC usually executes programs faster** (more instructions per second, MIPS higher).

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

GfG's simpler example: adding two 8-bit numbers — CISC uses a single ADD that reads memory directly; RISC needs separate **load, operate, store** steps.

### Advantages and disadvantages (GfG)

| | RISC | CISC |
|---|---|---|
| Advantages | Faster execution (simple instructions); low power → ideal for phones/mobile; simpler, cheaper chip design; easy pipelining | Smaller code; rich instruction set makes assembly programming easier; **backward compatibility** with old software |
| Disadvantages | Larger code size; compilers must do more work; limited built-in support for special complex tasks | Slower for complex instructions; higher power use; complex, costly hardware design |

### Where each is used

- **RISC:** smartphones and tablets (ARM), Apple M-series Macs, Raspberry Pi, routers, embedded systems, IBM POWER servers, RISC-V boards.
- **CISC:** desktop and laptop PCs and servers with Intel/AMD x86-64 processors.
- **EPIC** (GfG): Explicitly Parallel Instruction Computing — tries to combine RISC and CISC ideas with compiler-scheduled parallel instructions (Intel Itanium / IA-64).

- Modern reality: today's x86 chips **decode** CISC instructions internally into small RISC-like **micro-operations**, so they are CISC on the outside but RISC-like inside. RISC still wins decisively on **performance per watt**, which is why ARM (RISC) dominates phones and, via Apple's M-series, now laptops too.

![CISC and RISC controllers compared side by side: the CISC controller has a program counter, program memory, a micro-PC and a microprogram memory feeding the data path, while the RISC controller has a program counter, program memory, an instruction register and a decoder; captions note CISC allows complex instructions where one instruction equals n micro-instructions, while RISC has simple instructions and no micro-programming](images/risc-vs-cisc-gfg.webp)

*The two philosophies, and the picture shows the mechanism rather than just the slogan. **CISC** carries a **microprogram memory**: one machine instruction is expanded by a **μPC** into **n micro-instructions**, which is how a single CISC instruction can do a complex job (fetch from memory, compute, store back) — so instructions are **variable length and take many cycles**, but programs are short and the compiler's job is easy. **RISC** has **no microprogram memory at all**; the instruction goes straight from the **IR into a hardwired decoder**, so instructions are **simple, fixed-length and ideally one cycle each** — which is also what makes RISC easy to **pipeline**. Note the trade-off written on the right: **RISC program memory = N × CISC program memory**, i.e. RISC needs *more* instructions to do the same work, trading code size for speed and simplicity. RISC is **load/store** (only those two instructions touch memory), has **many registers** and **few addressing modes**; CISC is the opposite on all three. Examples: **CISC — Intel x86, 8086**; **RISC — ARM, MIPS, SPARC, RISC-V, Apple M-series**. The same picture also answers "hardwired vs microprogrammed control unit": **hardwired = fixed logic circuits, fast but hard to modify (RISC); microprogrammed = a control-memory lookup, slower but flexible (CISC)**. (Diagram: GeeksforGeeks, "Computer Organization: RISC and CISC".)*
The two philosophies made opposite bets about where to put the complexity — RISC puts it in the compiler, CISC puts it in the hardware.

### Common exam traps & quick MCQ facts

- RISC = **Reduced** Instruction Set **Computer**; CISC = **Complex** Instruction Set Computer.
- At the same clock, a **RISC processor works faster** (executes more instructions per second).
- RISC → **hardwired** control; CISC → **microprogrammed** control.
- RISC → **load/store architecture**; only LOAD and STORE access memory.
- RISC has **more registers**; CISC has fewer.
- RISC instructions are **fixed length**; x86 instructions are 1–15 bytes.
- RISC code is **larger**; CISC code is smaller.
- ARM, MIPS, SPARC, PowerPC, RISC-V = RISC. Intel x86, AMD64, VAX, Motorola 68000 = CISC.
- Pipelining is easier in RISC.
- RISC moves complexity to the **compiler**; CISC keeps it in **hardware**.

### How to answer the previous questions

- **"Compared to CISC, RISC processors at the same clock are / work…"** → faster (higher throughput, CPI ≈ 1); quote the numeric illustration.
- **"RISC stands for…; two characteristics"** → Reduced Instruction Set Computer; fixed-length simple instructions, one cycle per instruction, load/store, many registers.
- **Difference between RISC and CISC** → the side-by-side table (6–8 rows) + the MULT example.
- **What is CISC and RISC (meaning)** → both definitions, characteristics lists, examples, and the performance-equation view.

*Source (GfG): RISC vs CISC, Difference between RISC and CISC Processor (Set 2) — https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-risc-and-cisc/, https://www.geeksforgeeks.org/difference-between-risc-and-cisc-processor-set-2/*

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

**I/O interfacing** = the hardware + rules that connect the CPU/memory to outside devices. Devices are slower than the CPU, use different data formats and signal levels, so an **interface (I/O module / controller)** sits in between to buffer data, convert formats and handle timing (not from GfG).

### Memory-mapped vs isolated (port-mapped) I/O

```
Memory-mapped I/O : device registers share the SAME address space as memory.
                     The CPU uses ORDINARY load/store instructions to talk
                     to a device — no special instructions needed.

Isolated I/O       : devices have their OWN separate address space, reached
                     only by special IN / OUT instructions.
```
GfG: in isolated I/O the CPU uses the same buses for memory and I/O but **separate control signals** say which one it means (e.g. 8085 `IO/M`, or separate `IOR/IOW` and `MEMR/MEMW`); device addresses are called **ports**.

| Aspect (GfG) | Isolated (I/O-mapped) I/O | Memory-mapped I/O |
|---|---|---|
| Address space | Separate for memory and I/O | Shared with memory |
| Memory usage | All addresses available for memory | Some memory addresses reserved for I/O |
| Instructions | Special **IN / OUT** | Same as memory (MOV, LOAD, STORE) |
| I/O addressing | Port numbers (8085: 8-bit port → 256 ports) | Regular memory addresses (16/20-bit) |
| Control signals | Separate IOR / IOW (or IO/M) | Only MEMR / MEMW |
| Programming | More complex | Simpler; all memory instructions work on I/O |
| Speed | Slower (fewer instruction choices) | Faster |
| Hardware | More (extra control logic) | Less |
| Example use | x86 PC ports, microcontrollers | Graphics frame buffer, NICs, ARM systems |

Advantages / disadvantages (GfG):
- **Isolated I/O:** + large independent I/O space, + easy to add/remove devices, + isolated from memory faults; − special slower instructions, − harder programming.
- **Memory-mapped I/O:** + faster, + simple programming with normal instructions, + unified address space; − uses up memory addresses, − slow device can slow memory-bus access.

### Three ways to transfer data: programmed, interrupt, DMA (not from GfG)

| Method | How it works | CPU involvement | Good for |
|---|---|---|---|
| **Programmed I/O (polling)** | CPU keeps checking the device status flag in a loop | 100% busy waiting | Very simple, slow devices |
| **Interrupt-driven I/O** | Device sends an interrupt when ready; CPU moves each byte in an ISR | Per byte/word | Keyboard, mouse |
| **DMA** | DMA controller moves the whole block directly between device and memory | Only at start and end | Disks, network cards, sound, video |

### DMA (Direct Memory Access)

DMA lets a peripheral transfer a block of data directly to/from main memory **without the CPU moving each word itself** — the CPU only sets it up and is freed to do other work while the transfer runs.

GfG: the DMA controller *"generates memory addresses and controls timing"* and *"operates independently to complete the transfer"* after the CPU initialises it.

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

#### DMA transfer step by step

1. Device asks the DMA controller for service (**DMA request, DRQ**).
2. DMA controller asks the CPU for the bus: **Bus Request (BR / HOLD)**.
3. CPU finishes its current bus cycle, floats its buses and replies **Bus Grant (BG / HLDA)**.
4. GfG: when **BG = 0** the CPU can read/write the DMA registers; when **BG = 1** the DMA controller talks directly to memory.
5. DMA controller puts addresses on the address bus, issues RD/WR, and the data moves device ↔ memory. Address register increments, word count decrements.
6. When the word count reaches 0, the DMA releases the bus and sends an **interrupt** to the CPU to say "done".

Three transfer modes:
```
Burst mode          : the whole block moves at once; CPU is paused meanwhile
Cycle stealing mode  : one word at a time, CPU can run between transfers
Transparent mode     : transfers only when the CPU is otherwise idle
```

| Mode (GfG) | Speed of transfer | Effect on CPU | Use |
|---|---|---|---|
| Burst (block) | Fastest | CPU blocked for the whole block | Large disk transfers |
| Cycle stealing | Medium | CPU slowed slightly | Audio/video streaming |
| Transparent | Slowest | No effect (uses idle cycles) | When CPU speed is the priority |

**Why DMA is used for high-speed I/O devices:**
- A disk or network card produces data faster than the CPU can copy it word by word with interrupts — each interrupt costs many cycles (save state, ISR, restore).
- DMA **offloads the transfer** from the CPU, removing that bottleneck (GfG), so the CPU keeps executing programs in parallel.
- Only **two interrupts-worth of CPU work per block** (set-up and completion) instead of one per byte.
- Example DMA chips: Intel **8237** (4-channel), 8257 (not from GfG).

### 8255 PPI (Programmable Peripheral Interface)

The **8255** is a general-purpose chip that gives a microprocessor extra I/O ports to talk to the outside world (keyboards, ADC/DAC, etc.). It has **three 8-bit bidirectional ports** (A, B, C), each of which can be programmed as input or output.

GfG details:
- **40-pin** IC, +5 V supply.
- **Port A** (PA0–PA7): modes 0, 1, 2. **Port B** (PB0–PB7): modes 0, 1. **Port C**: split into **upper (PC4–PC7)** and **lower (PC0–PC3)**; used for BSR mode, mode 0 or handshake signals.
- **Group A** = Port A + Port C upper; **Group B** = Port B + Port C lower.
- Pins: D0–D7 (data), RD', WR', CS', A1, A0, RESET.

| CS' | A1 | A0 | Selected | Example address |
|---|---|---|---|---|
| 0 | 0 | 0 | Port A | 80H |
| 0 | 0 | 1 | Port B | 81H |
| 0 | 1 | 0 | Port C | 82H |
| 0 | 1 | 1 | Control register | 83H |

#### Modes

- **BSR (Bit Set/Reset) mode — D7 = 0:** only individual Port C bits are set or reset.
- **I/O mode — D7 = 1:**
  - **Mode 0 – simple I/O:** every port is plain input or output, no handshake.
  - **Mode 1 – strobed / handshake I/O:** Port A or B does I/O, Port C bits act as handshake (STB, IBF, ACK, OBF, INTR); interrupt support, latched data.
  - **Mode 2 – bidirectional:** only Port A; 5–6 Port C bits used for handshake; Port B in mode 0 or 1.

#### I/O-mode control word (bit layout, not from GfG)

```
D7  D6 D5   D4   D3     D2   D1   D0
1   Mode A  PA   PCU    ModeB PB  PCL      (1 = input, 0 = output for port bits)
    00=M0                0=M0
    01=M1                1=M1
    1x=M2
```

#### Steps to communicate through the 8255

1. Decide the mode and the direction of each port.
2. Build the **control word** (e.g. all ports output in mode 0 → 1000 0000 = **80H**; Port A input, B and C output → 1001 0000 = **90H**).
3. Write the control word to the **control register** address.
4. Read/write the ports with IN/OUT (or MOV for memory-mapped).

```
MVI A, 80H     ; control word: mode 0, all ports output
OUT 83H        ; write to control register
MVI A, 55H
OUT 80H        ; send 55H to Port A (e.g. LEDs)
IN  81H        ; read Port B
```
(8085 code; port addresses from the GfG table; code not from GfG.)

### SPI (Serial Peripheral Interface)

SPI is a simple, fast synchronous serial bus used to connect a microcontroller to nearby chips (sensors, memory, displays) using just a few wires: clock (SCLK), data out (MOSI), data in (MISO) and a select line (SS) for each device.

GfG details:
- **Synchronous**, **full-duplex**, **master–slave** protocol, short distance.
- 4 lines: **MOSI** (Master Out Slave In), **MISO** (Master In Slave Out), **SCK/SCLK** (clock from master), **SS/CS** (slave select, one per slave).
- *"In every clock cycle, one bit of data will be transmitted both from master to slave and from slave to master."*
- 4 modes from **CPOL** (clock polarity) and **CPHA** (clock phase).
- Configurations: **independent slave** (separate SS for each slave) and **daisy chain**.

```
   MASTER                SLAVE 1        SLAVE 2
   SCLK  ------------+--> SCLK    +---> SCLK
   MOSI  ------------+--> MOSI    +---> MOSI
   MISO  <-----------+--- MISO    +---- MISO
   SS1   --------------> SS
   SS2   ------------------------------> SS
```

Advantages of SPI (GfG): high speed, simple hardware, full duplex, multiple slaves, low software overhead, widely supported. Disadvantages: one SS line per slave, short distance only, no acknowledgement or error checking, only one master (last two not from GfG).

#### SPI (serial) vs parallel interface

| Aspect (GfG serial vs parallel) | Serial (SPI) | Parallel |
|---|---|---|
| Wires | Few (4) | Many (8/16/32 + control) |
| Cost | Low | High |
| Long-distance reliability | Good | Skew and crosstalk problems |
| Speed at short distance | Lower per clock | Higher per clock |
| PCB space / pins | Small | Large |
| Examples | SPI, I2C, UART, USB | 8255 ports, old printer port, data bus |

**Advantages of SPI over a parallel interface:** far fewer pins and wires, cheaper, smaller board, no **skew** between bits, easy to add slaves, and high clock rates make it fast enough for sensors, flash memory and displays.

SPI vs I2C vs UART (not from GfG except I2C 2-wire): SPI = 4 wires, full duplex, fastest; **I2C** = 2 wires (SDA, SCL), half duplex, addresses instead of SS lines; **UART** = asynchronous, no clock line (TX, RX).

![DMA controller wiring: the CPU connects to memory by address, data and control buses, and a DMA controller sits on the same three buses, exchanging bus request BR and bus grant BG signals with the CPU and I/O data and I/O control signals with the I/O device](images/dma-gfg.webp)

*Follow the two little signals between the CPU and the DMA controller — **BR (Bus Request)** and **BG (Bus Grant)** — because they are the whole mechanism. Without DMA, every byte from a disk would travel **device → CPU register → memory**, costing the CPU two operations per byte. With DMA, the CPU **programs the controller once** (source, destination, count), the controller raises **BR**, the CPU finishes its current cycle and replies **BG**, surrendering the buses, and the controller then moves the data **directly between the I/O device and memory** while the CPU gets on with other work. When the count reaches zero the controller raises an **interrupt** to say it is done. The CPU is therefore involved **only at the start and the end**, which is why DMA is used for disk, network and sound transfers. Three transfer modes get asked: **burst** (the controller holds the bus until the whole block is moved — fastest, but the CPU is locked out longest), **cycle stealing** (one word at a time, giving the bus back between words) and **transparent** (it uses only cycles when the CPU does not want the bus — no slowdown, but slowest). The term for the CPU pausing while the controller owns the bus is **bus arbitration**. (Diagram: GeeksforGeeks, "Direct Memory Access (DMA) Controller".)*
Once the CPU hands over the bus, the DMA controller moves the whole block on its own — the CPU only gets interrupted again when the job is finished.

### Common exam traps & quick MCQ facts

- Memory-mapped I/O has **no separate IN/OUT instructions and no separate I/O address space / IO-M control signal**.
- Isolated I/O = I/O-mapped I/O = port-mapped I/O; uses IN/OUT.
- In memory-mapped I/O, all memory instructions (arithmetic, logic) can act on I/O ports.
- DMA registers: address, word count, control.
- DMA handshake: HOLD → HLDA (bus request → bus grant).
- Burst mode is fastest; transparent mode never slows the CPU.
- 8255 has **3 ports × 8 bits = 24 I/O lines**, 40 pins.
- 8255 BSR mode: D7 = 0; I/O mode: D7 = 1. Mode 2 (bidirectional) only for Port A.
- Control word 80H = all ports output, mode 0.
- SPI lines: MOSI, MISO, SCLK, SS. SPI is synchronous and full duplex.
- I2C uses 2 wires; SPI uses 4.

### How to answer the previous questions

- **"Feature not applicable / not present in memory-mapped I/O"** → separate IN/OUT instructions, separate I/O address space, or IO/M control line.
- **Steps to communicate through the 8255** → ports & groups, modes, control-word format, the 4 programming steps and the code sample.
- **What is DMA; why used for high-speed I/O** → definition, registers, 6 steps, modes table, and the "why" bullets (CPU free, no per-byte interrupt).
- **What is SPI; advantages over parallel interface** → SPI definition, 4 signals, diagram, then the serial vs parallel table and the advantages paragraph.

*Source (GfG): Direct Memory Access (DMA) Controller in Computer Architecture, Programmable peripheral interface 8255, Memory Mapped I/O and Isolated I/O, What is Serial Peripheral Interface (SPI)?, Serial vs Parallel Communication in Microprocessor — https://www.geeksforgeeks.org/computer-organization-architecture/direct-memory-access-dma-controller-in-computer-architecture/, https://www.geeksforgeeks.org/programmable-peripheral-interface-8255/, https://www.geeksforgeeks.org/computer-organization-architecture/memory-mapped-i-o-and-isolated-i-o/, https://www.geeksforgeeks.org/electronics-engineering/what-is-serial-peripheral-interface-spi/, https://www.geeksforgeeks.org/electronics-engineering/serial-vs-parallel-communication-in-microprocessor/*

**Previous MCQ questions:**
- **Which feature is not applicable for memory mapped I/O?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **In a memory-mapped I/O system, which one is not present?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*

**Previous Written questions:**
- **Explain the necessary steps to communicate through a programmable peripheral interfacing device (8255 Microprocessor).** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 672 (ET: N/A)]*
- **(b) What is DMA? Why it is used for high-speed I/O devices?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1025-1026 (ET: N/A)]*
- **What is SPI (Serial Peripheral Interface)? What are the advantages over parallel interface?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1276 (ET: N/A)]*

## Bit-Width & Speed Comparisons (32-bit vs 64-bit) (1, 3)

A processor's **bit-width** (or word length) is how many bits its registers and internal data paths handle at once — 8-bit, 16-bit, 32-bit or 64-bit. It decides both how much data moves in one step and, crucially, how much memory the processor can address.

**Simple idea:** think of the word length as the width of a road inside the CPU. A 64-lane road moves more cars (bits) per trip than an 8-lane road.

**Technical term (GfG):** *"The number of bits that a microprocessor can process at once is referred to as its word length or word size."* Word length is measured in **bits**.

```
n-bit register/address bus  ->  2^n directly addressable values

32-bit  ->  2^32 = 4,294,967,296 addresses  =  4 GB max RAM
64-bit  ->  2^64 = about 18.4 quintillion addresses (practically unlimited)
```

### Three different "widths" — do not mix them up

| Width | What it means | Decides |
|---|---|---|
| **Word length / data width** | Bits the ALU and registers process in one operation | How big a number is handled in one step |
| **Data bus width** | Wires that carry data between CPU and memory | Bits moved per memory transfer |
| **Address bus width (n)** | Wires that carry the memory address | Max memory = **2^n locations** |

The "8-bit / 16-bit" name of a microprocessor normally refers to its **data width (word length)**, not its address bus. For example the 8085 is called 8-bit but has a 16-bit address bus.

### Word length in general

```
8-bit  : 1 byte  — simple microcontrollers
16-bit : 2 bytes — early PCs, 8086
32-bit : 4 bytes — common desktop/embedded standard for decades
64-bit : 8 bytes — modern desktops, servers, phones
```

GfG table of processor word sizes:

| Processor type | Capability | History / use |
|---|---|---|
| 4-bit | Processes 4 bits; limited speed and memory | Earliest computers, calculators (Intel 4004) |
| 8-bit | Processes 8 bits; more complex operations | Popular 1970s-1980s; still used in low-power apps |
| 16-bit | Processes 16 bits; more powerful operations and graphics | Introduced 1980s; home computers, game consoles |
| 32-bit | Processes 32 bits; better multitasking | Popular since 1990s |
| 64-bit | Processes 64 bits; best operations and memory management | High-end PCs, servers, phones today |

### Data and address widths of classic microprocessors

| Processor | Word / data bus | Address bus | Max memory (2^n) |
|---|---|---|---|
| Intel 4004 | 4-bit | 12-bit (not from GfG) | 4 KB |
| Intel 8085 (8-bit) | **8-bit**, bidirectional | **16-bit**, unidirectional | 2^16 = **64 KB** |
| Intel 8086 (16-bit) | **16-bit** | **20-bit** | 2^20 = **1 MB** |
| Intel 8088 | 16-bit internal, 8-bit external data bus | 20-bit | 1 MB |
| Intel 80386 (32-bit) | 32-bit | 32-bit | 2^32 = 4 GB |
| x86-64 (64-bit) | 64-bit | 48-bit used in practice (not from GfG) | 256 TB |

GfG (8085 bus organization): *"The data bus is an 8-bit bidirectional bus"* and *"the address bus is a 16-bit unidirectional bus"*.

#### Worked example 1 — max memory from address lines
- Address bus = 16 lines → 2^16 = 65,536 locations. Each location holds 1 byte → **64 KB**.
- Address bus = 20 lines → 2^20 = 1,048,576 bytes → **1 MB**.
- Address bus = 32 lines → 2^32 bytes = **4 GB**.

#### Worked example 2 — how many lines are needed?
- To address 256 KB = 2^8 × 2^10 = 2^18 bytes → **18 address lines**.
- To address 16 MB = 2^4 × 2^20 = 2^24 bytes → **24 address lines**.

#### Instruction size is separate from word size (8085, GfG)
Because the 8085 data bus is 8-bit, its instructions are measured in **bytes**:

| Type | Layout | Example | Hex code |
|---|---|---|---|
| 1-byte | opcode + operand in one byte | `MOV B, A` | 47H |
| 2-byte | opcode, then 8-bit data | `MVI A, 32H` | 3E, 32 |
| 3-byte | opcode, then 16-bit address (low byte first) | `LDA 2050H` | 3A, 50, 20 |

### 32-bit vs 64-bit

| Point | 32-bit | 64-bit |
|---|---|---|
| Max. addressable RAM | 4 GB | Effectively unlimited (exabytes) |
| Register/data path width | 32 bits | 64 bits |
| Numbers handled per instruction | Smaller | Larger, in fewer steps |
| Software | 32-bit programs, some 16-bit | 32-bit and 64-bit programs |
| Typical era | 1990s–2000s | Standard since mid-2000s |
| Best for | Older/simple systems | Modern multitasking, large datasets |

GfG adds these rows for the OS comparison:

| Feature (GfG) | 32-bit OS | 64-bit OS |
|---|---|---|
| Memory | Max 4 GB RAM (practically about 3.5 GB usable) | Terabytes of RAM (theoretical about 16 exabytes) |
| Processor | Runs on 32-bit and 64-bit processors | Needs a 64-bit processor |
| Compatibility | Runs 32-bit and 16-bit apps | Runs 32-bit and 64-bit apps (16-bit legacy apps do not run) |
| Security | Limited features | Advanced hardware-level protection |
| Multitasking, gaming, virtualization | Limited | More efficient / better support |
| Price | Less expensive | More expensive |

- A 64-bit processor with a 32-bit operating system cannot use its full addressing power — the OS must also be 64-bit to unlock RAM above ~4 GB.
- Doubling the word width does **not** double raw speed by itself; it mainly raises how much data and how much memory can be handled per instruction, which matters most for large numbers, big datasets and heavy multitasking.

**Example with numbers:** adding two 64-bit numbers takes **1** ADD on a 64-bit CPU but **2** steps (ADD low halves, then ADC high halves with carry) on a 32-bit CPU (not from GfG).

**Advantages of 64-bit (GfG):** smooth multitasking, runs heavy software (modern games, Photoshop, CAD), and multi-core 64-bit chips do more calculations per second.

| | **32-bit** | **64-bit** |
|---|---|---|
| Address space | **2³² = 4 GB** — and in practice ~3.2 GB is usable, the rest going to hardware | **2⁶⁴ = 16 EB** theoretically; current chips implement ~48 bits ≈ **256 TB** |
| Register / word size | 32 bits | **64 bits** — larger integers handled in one operation |
| General-purpose registers (x86) | **8** | **16** — fewer trips to memory |
| Runs 32-bit software? | yes | **yes, backward compatible** |
| Runs 64-bit software? | **no** | yes |

**The 4 GB limit is the whole question.** With **n** address lines a CPU can address **2ⁿ**
bytes, so 32 bits reaches exactly **4,294,967,296 bytes = 4 GB** — which is why a 32-bit
Windows install shows about 3.2 GB even with 8 GB fitted: the top of the address space is
reserved for the graphics card and other hardware, not for RAM.

**Two things the bit-count does *not* mean.** It is **not automatically faster** — a 64-bit
CPU only wins where the extra width is used (large memory, 64-bit arithmetic, encryption,
video), and 64-bit pointers are **twice the size**, so some programs use slightly more memory.
And it is **not only the CPU**: you need a **64-bit CPU, a 64-bit OS and 64-bit software**
together before any of it counts — a 64-bit processor running a 32-bit OS is still capped
at 4 GB.
The width of the address bus, not the clock speed, is what actually sets the ceiling on how much memory a processor can ever use.

### Clock speed — what does "2.40 GHz" mean?

GfG: *"Clock speed, also known as clock rate or clock frequency, is a measure of how fast a computer's CPU can execute instructions."*

- 1 MHz = 1,000,000 cycles per second; 1 GHz = 1,000,000,000 cycles per second.
- **2.40 GHz** = the CPU clock ticks **2.4 billion times per second**.
- One clock period = 1 / f = 1 / (2.4 × 10^9) ≈ **0.417 ns**.
- If an average instruction needs 1 cycle, the CPU can finish up to 2.4 billion instructions per second; if CPI = 2, about 1.2 billion.

Historical milestones (GfG): Altair 8800 (Intel 8080) 2 MHz; Pentium (P5) 100 MHz; AMD first to reach 1 GHz (2000); Pentium 4 first to 3 GHz (2002); record overclock 8.794 GHz (AMD FX-8350, 2012).

| High clock speed (GfG) | |
|---|---|
| Advantages | More instructions per second, better multitasking, faster task completion |
| Disadvantages | More power and heat, higher cost, and it is **only one factor** (cores and architecture also matter) |

Beyond a point you hit a **performance plateau**. **Overclocking** (running above rated speed) and **overvolting** risk heat, instability and crashes.

Comparing two processors purely by *clock speed* is misleading unless they share the same word-width and architecture — a 2.5 GHz 64-bit chip easily beats an old 3.5 GHz 32-bit one on real work.

### Factors that affect the speed of a CPU

GfG performance formula:
```
Execution time = Instruction Count x CPI x Clock cycle time
               = (Instruction Count x CPI) / Clock rate
Performance    = 1 / Execution time
```
- **Instruction Count (IC)** — number of instructions run (depends on ISA and compiler).
- **CPI** — average clock cycles per instruction (depends on hardware design; cache misses raise it).
- **Clock rate** — cycles per second (GHz).

| Factor | Why it matters |
|---|---|
| **Clock speed (GHz)** | More cycles per second |
| **Number of cores** | Several "mini-CPUs" work on different tasks at once (like several chefs in a kitchen) |
| **Cache size and levels (L1/L2/L3)** | Data close to the CPU, fewer slow RAM trips, lower CPI |
| **Word length / bus width** | More bits per operation and per transfer |
| **Address bus / RAM size** | More memory, less swapping to disk |
| **Architecture / CPI** | Pipelining, superscalar, better instruction design |
| **Hyper-Threading** | One core runs two threads |
| **Turbo Boost** | Raises clock temporarily when needed |
| **Front-side / system bus speed** | Speed of CPU-memory communication |
| **Heat / cooling** | Hot CPUs throttle (slow down) (not from GfG) |
| **Storage (SSD vs HDD), software, OS** | GfG lists storage and software optimization as performance factors |

Ways to improve (GfG): decrease CPI (better hardware), decrease clock time (pipelining, shorter propagation delays), decrease instruction count (better ISA/compiler).

#### Worked example 3 — performance comparison
Machine A runs a program in 100 s, machine B in 125 s. Performance A / Performance B = 125 / 100 = **1.25** → A is 1.25 times faster (GfG).

#### Worked example 4 — execution time
IC = 2 × 10^9, CPI = 1.5, clock = 3 GHz. Time = (2 × 10^9 × 1.5) / (3 × 10^9) = **1 second**.

### Intel Core i3 vs i5 vs i7 (GfG, typical desktop chips of that generation)

| Feature | Core i3 | Core i5 | Core i7 |
|---|---|---|---|
| Cores | 2 | 4 | 4 |
| Clock range | 3.4 - 4.2 GHz | 2.4 - 3.8 GHz | 2.9 - 4.2 GHz |
| Turbo Boost | No | Yes | Yes |
| Cache | 3-4 MB | 4-6 MB | 8 MB |
| Hyper-Threading | Yes | No | Yes |
| Threads | 4 | 4 | **8** |
| Target user | Basic office, browsing | Mainstream, gaming | Power users, editing, heavy multitasking |

- **Hyper-Threading** makes the OS see each physical core as two logical cores: a dual-core i3 shows 4 cores, a quad-core i7 shows 8.
- **Turbo Boost** raises clock speed only when needed, so the chip uses less power and heat the rest of the time.
- Exact numbers change every generation; newer i5 chips may have 6+ cores (not from GfG). In the exam, write the trend: i3 < i5 < i7 in cores, cache and performance.

### Why prefer SSD instead of HDD? (short, see the Secondary Storage topic) (not from GfG)

| Point | SSD | HDD |
|---|---|---|
| Technology | Flash memory, no moving parts | Spinning magnetic platters + moving head |
| Speed | Much faster boot and file access | Slower (seek time + rotational delay) |
| Durability | Shock resistant | Fragile moving parts |
| Noise / power / heat | Silent, low power | Noisy, more power |
| Cost per GB | Higher | Lower |

### Common exam traps & quick MCQ facts
- Word length is measured in **bits**.
- Word length = bits processed at once; it is **not** the address bus width.
- 8085: 8-bit data bus, 16-bit address bus → 64 KB.
- 8086: 16-bit data bus, 20-bit address bus → 1 MB.
- 8088: 8-bit **external** data bus, 16-bit internal.
- 32-bit max RAM = 4 GB (2^32 bytes); usable about 3.5 GB on a 32-bit OS (GfG).
- 64-bit theoretical limit about 16 exabytes (2^64 bytes).
- A 64-bit CPU can run a 32-bit OS, but a 32-bit CPU cannot run a 64-bit OS.
- 16-bit legacy programs do not run on a 64-bit OS.
- 1 GHz = 10^9 cycles/second; 2.4 GHz → period ≈ 0.417 ns.
- Higher GHz does not always mean faster — cores, cache, CPI also matter.
- i5 (that generation) has no Hyper-Threading; i3 has no Turbo Boost.
- Max memory = 2^(address lines) × (bytes per location).

### How to answer the previous questions
- **"The word length of a computer is measured in-"** → **bits** (the number of bits the CPU processes at once).
- **"Discuss the factors that affect the speed of a CPU"** → write the formula Execution time = IC × CPI / clock rate, then list clock speed, cores, cache, word length/bus width, RAM, architecture (pipelining), Hyper-Threading/Turbo Boost, cooling, storage.
- **"Difference between 32-bit and 64-bit microprocessor with example"** → give the 32-bit vs 64-bit table (4 GB vs exabytes, register width, software support); examples: Intel 80386 / Pentium (32-bit), Intel Core i-series / AMD Ryzen (64-bit).
- **"Meaning of 2.40 GHz"** → the clock ticks 2.4 × 10^9 times per second; period ≈ 0.417 ns; it shows speed but is only one factor.
- **"Differentiate Core i3, i5, i7"** → use the i3/i5/i7 table: cores, Turbo Boost, cache, Hyper-Threading, threads, target user.
- **"Why prefer SSD instead of HD"** → no moving parts, faster access/boot, durable, silent, low power; only drawback is cost per GB.
- **"8-bit and 16-bit microprocessor data and address widths"** → 8-bit (8085): data 8-bit, address 16-bit (64 KB); 16-bit (8086): data 16-bit, address 20-bit (1 MB).

*Source (GfG): Difference Between 32-bit and 64-bit Operating Systems — https://www.geeksforgeeks.org/operating-systems/32-bit-vs-64-bit-operating-systems/ ; Clock Speed — https://www.geeksforgeeks.org/computer-organization-architecture/clock-speed/ ; Comparing Intel i3, i5 and i7 — https://www.geeksforgeeks.org/techtips/comparing-intel-i3-i5-i7-processors/ ; Instruction Word Size in Microprocessor — https://www.geeksforgeeks.org/computer-organization-architecture/instruction-word-size-in-microprocessor/ ; Performance of Computer — https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-performance-of-computer/*

**Previous MCQ questions:**
- **The word length of a computer is measured in-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*

**Previous Written questions:**
- **Discuss the factors that affect the Speed of a CPU.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 541 (ET: MIST)]*
- **Difference between 32 bit Microprocessor and 64 bit Microprocessor with example. What is the meaning of 2.40GHz Microprocessor? Differentiate among Core Intel i3, i5 and i7 processor. Why do you prefer SSD instead of HD?** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 508 (ET: MIST)]*
- **8-bit microprocessor and 16-bit microprocessor write the data and address widths?** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 864 (ET: BUET)]*

## GPU Architecture (0, 3)

A **GPU (Graphics Processing Unit)** is a processor built for doing *many* simple calculations **in parallel**, unlike a CPU, which is built to do a *few* complex calculations **in sequence**, very fast.

- **Full form:** GPU = **Graphics Processing Unit**.
- **Simple definition (GfG):** *"A GPU is a processor designed to perform many calculations at the same time,"* mainly for graphics rendering and large-scale data processing.
- **Why it exists:** a screen of 1920 × 1080 has about 2 million pixels, and a game redraws them 60+ times per second. Each pixel needs almost the same small calculation. Doing these one by one on a CPU is too slow, so a separate chip with thousands of tiny cores does them all at once.
- **Real-life analogy:** a CPU is a small team of expert engineers; a GPU is a stadium full of students each solving one easy sum at the same moment.

### Function of a GPU (what it does)

GfG: a GPU *"accelerates rendering of images, videos, and animations by handling many calculations in parallel."*

1. **2D / 3D graphics rendering** — turns 3D models into the pixels you see (games, films, CAD).
2. **Video decoding / encoding** — plays and compresses HD/4K video smoothly.
3. **Colour processing** — supports formats like YUV for better image quality.
4. **Frees the CPU** — the CPU hands heavy graphics and maths to the GPU and keeps managing the system.
5. **General-purpose computing (GPGPU)** — AI/ML training, scientific simulation, data science, crypto mining, medical imaging (MRI), VR/AR.

### How a GPU works — step by step

1. The CPU runs the program and sends drawing commands / data to the GPU (through PCIe).
2. Data (vertices, textures) is copied into the GPU's own fast memory, **VRAM (Video RAM)**.
3. The GPU issues **one instruction** to thousands of cores at once — the **SIMD** model (Single Instruction, Multiple Data). NVIDIA calls these cores **CUDA cores**, AMD calls them **stream processors**.
4. Each core works on a different pixel / vertex / matrix element at the same time.
5. Results are written to a frame buffer in VRAM and sent to the monitor (or, for AI, copied back to main memory).

```
CPU : a few expert workers, each able to do any complicated job alone
GPU : thousands of simple workers, all doing the SAME simple job on
      different pieces of data at the same time
```

- A GPU consists of thousands of small **ALUs** grouped into cores, following a **Single Instruction, Multiple Data (SIMD)** model — one instruction is issued once, and applied across thousands of data elements in the same instant.
- This is exactly why GPUs suit **graphics rendering** (millions of similar pixel calculations), **scientific computing**, and modern **AI/machine learning** (matrix multiplication is the core operation, and it parallelises perfectly).
- A GPU is a poor fit for running an operating system or general branching code, which is why a computer still needs a CPU as its "brain" even with a powerful GPU installed.

### Main components of a graphics card (GfG)

| Component | Job |
|---|---|
| **GPU die** | The chip holding all compute units (cores) |
| **VRAM** | High-speed dedicated memory for textures, frame buffer (e.g. GDDR6) |
| **Cooling system** | Fans / heat sink to remove heat |
| **Power regulation & interfaces** | Power delivery, PCIe slot connector, HDMI / DisplayPort outputs |

GfG memory guide: about **4 GB VRAM** for basic tasks, **8 GB or more** for video editing and 3D modeling. A card is typically 230-360 mm long.

### Types of GPU

| Type | Description | Example / use |
|---|---|---|
| **Integrated GPU** | Built into the CPU chip / motherboard, shares system RAM; cannot be upgraded easily | Most laptops, Intel UHD / Iris graphics |
| **Discrete (dedicated) GPU** | Separate graphics card in a PCIe slot with its own VRAM; far better performance | NVIDIA GeForce/RTX, AMD Radeon — gaming, video editing, 3D |
| **APU** (GfG) | CPU + GPU on one chip; budget friendly but limited GPU power | AMD Ryzen with Radeon graphics |
| Mobile / embedded GPU | Low-power GPU inside phone SoCs | ARM Mali, Qualcomm Adreno (not from GfG) |
| Cloud / data-centre GPU | GPUs rented over the cloud for AI training | NVIDIA A100/H100 (not from GfG) |

### CPU vs GPU, architecturally

| Point | CPU | GPU |
|---|---|---|
| Full form | Central Processing Unit | Graphics Processing Unit |
| Core count | Few (4–64), powerful | Hundreds to thousands, simple |
| Design goal | **Latency-oriented** — finish one task fast | **Throughput-oriented** — finish many tasks per second |
| Execution | Mostly sequential (serial) | Massively parallel (SIMD) |
| Control logic | Complex (branching, scheduling) | Simple, repeated across cores |
| Cache | Large (L1/L2/L3) | Small per core; relies on huge memory bandwidth |
| Memory | System RAM | Own VRAM (dedicated GPU) |
| Power use | Lower | Higher under heavy load |
| Role (GfG) | "Host" — the brain, runs OS | "Device" — co-processor |
| Best at | General logic, OS tasks, branching code | Graphics, matrix/vector math, AI training |

**Advantages / disadvantages (GfG):**

| | Advantages | Disadvantages |
|---|---|---|
| CPU | Versatile (runs OS and all apps), strong sequential processing, multitasking with cores/threads | Limited parallel processing, lower throughput on AI/graphics |
| GPU | Massive parallel processing, high throughput, best for AI, image processing, science | Not suitable for general tasks or running an OS, high power use |

**How they work together (GfG):** *"the CPU manages overall tasks, while the GPU handles heavy graphics and calculations, making the computer run faster and more efficiently."*

![A GPU drawn as a very large grid of many hundreds of small identical cores sitting above a wide DRAM block](images/gpu-cores-gfg.webp)

*One picture, one lesson: a GPU is **hundreds or thousands of small, simple cores** laid out in a grid over a **very wide memory (VRAM/DRAM)** — whereas a CPU is **a few large, complex cores**. That single structural difference explains everything else. A **CPU optimises latency**: it makes *one* instruction stream finish as fast as possible, spending its transistor budget on big caches, branch prediction and out-of-order execution, so it is the right choice for **sequential, branchy, decision-heavy work** — running an operating system. A **GPU optimises throughput**: it runs **the same instruction over thousands of data items at once** (**SIMD**, or SIMT in GPU terms), so it is the right choice for work that is **massively parallel and arithmetic-heavy with few branches** — shading pixels, multiplying matrices, and therefore **training neural networks**, which is why the AI boom is a GPU boom. The GPU is a **co-processor**: it cannot run by itself, the **CPU sends it commands and data over PCIe**, and results come back the same way. **VRAM** is kept separate and very wide because thousands of cores starve without enormous memory bandwidth. Relevant terms: **CUDA cores / stream processors**, **frame buffer**, and **GPGPU** for using a GPU on non-graphics work. (Diagram: GeeksforGeeks, "Difference between CPU and GPU".)*
Few strong workers versus a huge crowd of simple ones — the right choice depends entirely on whether the job is sequential logic or massively repeatable math.

#### Worked example — why parallel wins
A 1920 × 1080 frame has 2,073,600 pixels. Suppose each pixel needs 100 simple operations.
- Total = 2,073,600 × 100 ≈ **2.07 × 10^8 operations per frame**.
- A 4-core CPU: each core does about 5.2 × 10^7 operations per frame.
- A GPU with 2,048 cores: each core does only about 1.0 × 10^5 operations per frame — roughly **500 times less work per core**, so 60 frames per second becomes easy. (illustration, not from GfG)

### CPU vs GPU vs APU vs NPU (GfG)

| Processor | Full form | Main job | Typical use |
|---|---|---|---|
| CPU | Central Processing Unit | General computation | OS, applications, multitasking |
| GPU | Graphics Processing Unit | Parallel processing | Gaming, rendering, AI acceleration |
| APU | Accelerated Processing Unit | CPU + GPU on one chip | Budget systems |
| NPU | Neural Processing Unit | AI acceleration (matrix multiply, low power) | Voice assistants, face recognition, phones |

Trend (GfG): unified chips like **Apple M-series** combine CPU, GPU and NPU on one die.

### GPU programming frameworks
- **CUDA** — NVIDIA's platform for GPU programming.
- **OpenCL** — open standard that works on many vendors' GPUs.
- Graphics APIs (not from GfG): OpenGL, DirectX, Vulkan.
- **Ray tracing** (GfG) — real-time photorealistic lighting in modern GPUs.

### Common exam traps & quick MCQ facts
- GPU = **Graphics Processing Unit** (not "General Processing Unit").
- VRAM = **Video RAM**, the GPU's dedicated memory.
- GPU follows **SIMD** (Flynn's taxonomy).
- CPU is latency-oriented; GPU is throughput-oriented.
- GPU has thousands of cores; CPU has about 4-64.
- GPU cache is smaller than CPU cache, but its memory bandwidth is much higher.
- NVIDIA cores = CUDA cores; AMD cores = stream processors.
- Integrated GPU shares system RAM; discrete GPU has its own VRAM.
- APU = CPU + GPU on one chip (AMD term).
- NPU = Neural Processing Unit, for AI.
- A GPU cannot replace the CPU — it cannot run the OS efficiently.
- Graphics cards connect through the **PCIe** slot (older: AGP).
- AI training uses GPUs because matrix multiplication parallelises perfectly.

### How to answer the previous questions
- **"GPU stands for ____"** → **Graphics Processing Unit**.
- **"What is the function of GPU?"** → define GPU, then list functions: rendering 2D/3D graphics and video, offloading the CPU, parallel computing for AI/ML, scientific simulation, data science; mention VRAM and SIMD.
- **"Compare and contrast between CPU and GPU"** → write similarities (both are processors with cores, ALUs, memory) and then the CPU vs GPU table (cores, latency vs throughput, serial vs parallel, control logic, cache, power, use cases); end with "they work together: CPU as host, GPU as co-processor".

*Source (GfG): CPU vs GPU — https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-cpu-and-gpu/ ; What is a Graphics Processing Unit (GPU)? — https://www.geeksforgeeks.org/what-is-a-graphics-processing-unit/ ; APU vs CPU vs GPU vs NPU — https://www.geeksforgeeks.org/techtips/apu-cpu-gpu-npu-differences/*

**Previous Written questions:**
- **b) Compare and contrast between CPU and GPU.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1342 (ET: N/A)]*
- **GPU stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **What is the function of GPU?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*

## 8086/8088 Architecture (1, 2)

The **Intel 8086** is a 16-bit microprocessor from the late 1970s, the founder of the entire x86 processor family that desktop and laptop CPUs still descend from today.

- **Simple definition:** a 16-bit chip — its registers, ALU and data bus are 16 bits wide.
- **Technical facts (GfG):** **CISC** design, 40-pin DIP package, 20-bit address bus (1 MB), 16-bit data bus, segmented memory, two internal units (BIU + EU) working in parallel (early pipelining), clock 5-10 MHz, about 29,000 transistors.
- **Why it matters:** every modern Intel/AMD PC CPU still understands 8086 instructions (backward compatibility of x86).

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

#### Parts of the BIU (GfG)
| Part | Size | Job |
|---|---|---|
| **CS** — Code Segment | 16-bit | Base address of the program code |
| **DS** — Data Segment | 16-bit | Base address of data |
| **SS** — Stack Segment | 16-bit | Base address of the stack |
| **ES** — Extra Segment | 16-bit | Extra data segment (string destination) |
| **IP** — Instruction Pointer | 16-bit | Offset of the next instruction inside CS |
| Address adder (Σ) | — | Builds the 20-bit physical address |
| **6-byte prefetch queue** | 6 bytes, FIFO | Holds upcoming instruction bytes; **flushed on a jump/branch**; BIU refills when at least 2 bytes are free |

#### Parts of the EU (GfG)
| Part | Job |
|---|---|
| **AX (AH/AL)** — Accumulator | Multiply, divide, I/O, string operations |
| **BX (BH/BL)** — Base | Holds offset addresses (indirect addressing) |
| **CX (CH/CL)** — Count | Loop counter, shift/rotate count, string count |
| **DX (DH/DL)** — Data | With AX holds 32-bit result of MUL/DIV; I/O port address |
| **SP** — Stack Pointer | Top of the stack (offset in SS) |
| **BP** — Base Pointer | Offset inside the stack segment |
| **SI** — Source Index | Source offset (DS) in string operations |
| **DI** — Destination Index | Destination offset (ES) in string operations |
| **16-bit ALU** | 8-bit and 16-bit arithmetic/logic |
| Instruction decoder + control circuit | Takes opcodes from the queue, decodes them, sends control signals |
| **Flag register** | 16-bit, 9 flags used |

**Register count:** 4 general-purpose (each splittable into two 8-bit halves → 8 eight-bit registers), 4 pointer/index (SP, BP, SI, DI), 4 segment, IP, FLAGS = **14 registers, all 16-bit**.

#### Worked examples — physical address
1. CS = 4321H, IP = 1000H → 43210H + 1000H = **44210H** (GfG).
2. DS = 2000H, offset = 0050H → 20000H + 0050H = **20050H**.
3. SS = 3000H, SP = FFFEH → 30000H + FFFEH = **3FFFEH**.
4. Range of a segment: base 1000H → 10000H to 1FFFFH (64 KB).

Memory segmentation (GfG): 1 MB is seen as sixteen 64 KB blocks; the 8086 uses **4 active segments** at one time. Segments can overlap.

### How the 8086 executes an instruction (GfG)
1. BIU computes the physical address from CS and IP.
2. Instruction bytes are fetched into the prefetch queue.
3. EU takes the opcode from the queue and decodes it.
4. Control circuit sends signals; operands go from registers to the ALU.
5. ALU executes; the flag register is updated.
6. **At the same time**, the BIU keeps fetching the next instructions (pipelining).

### Flag register of the 8086 (9 flags)

GfG: a 16-bit register that *"contains information about the state of the processor after executing an instruction."* Only 9 of 16 bits are used.

```
Bit : 15 14 13 12 11 10  9  8  7  6  5  4  3  2  1  0
Flag:  -  -  -  - OF DF IF TF SF ZF  - AF  - PF  - CF
```
(bit positions: not from GfG)

| Type | Flag | Set (1) when |
|---|---|---|
| Status | **CF** Carry | Carry/borrow out of the MSB |
| Status | **PF** Parity | Result's low byte has an even number of 1s |
| Status | **AF** Auxiliary carry | Carry from bit 3 to bit 4 (used for BCD) |
| Status | **ZF** Zero | Result is zero |
| Status | **SF** Sign | MSB of result is 1 (negative) |
| Status | **OF** Overflow | Signed result too large for the bits available |
| Control | **TF** Trap | Single-step mode for debugging (interrupt after each instruction) |
| Control | **IF** Interrupt | Maskable interrupts (INTR) are recognised |
| Control | **DF** Direction | String operations go from high to low address (DF = 0 → low to high) |

**Overflow example (GfG):** `MOV AL, 50H` (0101 0000), `MOV BL, 32H` (0011 0010), `ADD AL, BL` → 1000 0010. Positive + positive gave a negative → **OF = 1**. Also SF = 1, ZF = 0, CF = 0.

### Two operating modes
| Minimum mode (MN/MX = 1) | Maximum mode (MN/MX = 0) |
|---|---|
| Single-processor system; 8086 generates control signals itself | Multiprocessor system (e.g. with 8087 coprocessor); bus controller **8288** generates control signals |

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
| Clock (GfG) | 3.2 MHz | 5-10 MHz |
| Flags (GfG) | 5 | 9 |
| Addressing modes (GfG) | 5 | 11 |
| Transistors (GfG) | about 6,500 | about 29,000 |
| MUL / DIV instructions | No | Yes |
| Register design | Accumulator based | General-purpose register based |
| Modes | Single | Minimum and maximum |
| I/O port address | 8-bit (256 ports) | 16-bit (65,536 ports) |

### 8086 vs 8088

The **8088** is internally identical to the 8086 but has only an 8-bit *external* data bus, which let IBM build the original PC with cheaper 8-bit support chips while still running the same 8086 software.

| Aspect (GfG) | 8086 | 8088 |
|---|---|---|
| Year | 1978 | 1979 |
| External data bus | 16-bit | 8-bit |
| Internal registers / ALU | 16-bit | 16-bit (same) |
| Prefetch queue | **6 bytes** | **4 bytes** |
| Memory access | 16 bits per cycle | 8 bits per cycle (16-bit data takes 2 cycles) |
| Address bus | 20-bit (1 MB) | 20-bit (1 MB) |
| Pins | 40 | 40 |
| Speed | Faster | Slightly slower |
| Cost | Higher | Lower (works with cheap 8-bit peripherals) |
| Memory/IO pin | M/IO (high = memory) (not from GfG) | IO/M (high = I/O) (not from GfG) |
| Pin 34 | BHE (Bus High Enable) (not from GfG) | SS0 (not from GfG) |
| Famous use | — | Original IBM PC |

![Block diagram of the 8086 microprocessor: the Bus Interface Unit contains the segment registers CS, SS, DS, ES and the IP, an adder computing the physical address as segment times 10H plus offset, and a 6-byte prefetch queue; the Execution Unit contains the general purpose registers AH/AL through DH/DL forming AX to DX, plus SP, BP, SI, DI, the ALU, operands and flags, with the control unit between them](images/8086-architecture-gfg.jpg)

*The 8086 split into its **two independent units**, which is the point of the design. The **BIU (Bus Interface Unit)** talks to memory: it holds the **segment registers CS, SS, DS, ES** and the **IP**, computes the **physical address as `segment × 10H + offset`** (shown in the adder — that is the 20-bit address giving **1 MB** of addressable memory from a 16-bit processor), and keeps the **6-byte instruction prefetch queue** full. The **EU (Execution Unit)** decodes and executes: it holds the **general-purpose registers AX, BX, CX, DX** — each splittable into **AH/AL** high and low bytes — plus the pointers **SP, BP** and the index registers **SI, DI**, the **ALU** and the **flag register**. The reason for the split is the queue in the middle: **while the EU executes one instruction, the BIU is already fetching the next ones**, so fetching and executing overlap. That is **pipelining in its earliest form**, and it is why the 8086 was so much faster than the 8085. Facts that get asked: **8086 is 16-bit with a 16-bit data bus and 20-bit address bus (1 MB)**, while the **8088 is identical inside but has an 8-bit external data bus** (and a 4-byte queue), which is what IBM used in the first PC. The flag register has **9 flags — 6 status (CF, PF, AF, ZF, SF, OF) and 3 control (TF, IF, DF)**. (Diagram: GeeksforGeeks, "Architecture of 8086".)*
The BIU works ahead of the EU, so fetching the next instruction overlaps with executing the current one instead of waiting for it to finish.

### Advantages and disadvantages (GfG)
| Advantages | Disadvantages |
|---|---|
| Rich instruction set (incl. MUL/DIV, strings) | Assembly programming is complex |
| Segmentation reaches 1 MB with 16-bit registers | Segmented memory is hard to manage |
| BIU + EU overlap (pipelining) | Limited to 1 MB |
| Many registers | No built-in floating point (needs 8087) or virtual memory |
| Backward compatible with 8-bit software | Slow compared to modern CPUs |

### Common exam traps & quick MCQ facts
- 8086 registers are **16-bit**; AX/BX/CX/DX split into 8-bit halves.
- 8086 address bus = 20 bits → 1 MB; data bus = 16 bits.
- Physical address = segment × 10H + offset (shift segment left by 4 bits).
- Two units: **BIU** and **EU**.
- Prefetch queue: 8086 = 6 bytes, 8088 = 4 bytes.
- 8086 has **9 flags**: 6 status (CF, PF, AF, ZF, SF, OF) + 3 control (TF, IF, DF).
- 8085 has 5 flags (S, Z, AC, P, CY).
- 8086 has 117 instructions (GfG count) and 11 addressing modes (GfG).
- Max segment size = 64 KB.
- Trap flag → single stepping; Direction flag → string direction.
- 8086 is CISC, 40 pins, 5-10 MHz.
- Coprocessor for floating point: **8087**.

### How to answer the previous questions
- **"Intel 8086 মাইক্রোপ্রসেসর কত বিট রেজিস্টার থাকে?"** → **16-bit** registers (14 registers, all 16-bit; general-purpose ones split into 8-bit halves).
- **"Name 2 parts from an 8086 diagram"** → **Bus Interface Unit (BIU)** and **Execution Unit (EU)**; you may also name the segment registers, 6-byte queue, ALU, flag register.
- **"Difference between 8086 and 8088"** → use the 8086 vs 8088 table: external data bus 16 vs 8, queue 6 vs 4 bytes, memory access per cycle, speed, cost, M/IO vs IO/M.
- **"Mention the flags of 8086"** → draw the flag-register bit layout and list the 6 status + 3 control flags with one line each.

*Source (GfG): Architecture of 8086, Differences between 8085 and 8086 microprocessor — https://www.geeksforgeeks.org/computer-organization-architecture/architecture-of-8086/, https://www.geeksforgeeks.org/computer-organization-architecture/differences-8085-8086-microprocessor/ ; Differences between 8086 and 8088 — https://www.geeksforgeeks.org/differences-8086-8088-microprocessors/ ; Flag register of 8086 — https://www.geeksforgeeks.org/computer-organization-architecture/flag-register-8086-microprocessor/*

**Previous MCQ questions:**
- **Intel 8086 মাইক্রোপ্রসেসর কত বিট রেজিস্টার থাকে?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*

**Previous Written questions:**
- **8086 microprocessor সম্বলিত একটি ডায়াগ্রাম বা ফিগার হতে ২টি পার্ট এর নাম উল্লেখ কর?** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
- **What are the difference between 8086 and 8088 microprocessors? Mention the flags of 8086 micriprocessor.** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1273-1275 (ET: N/A)]*

## 8085 Microprocessor & Edge Computing (0, 3)

### The 8085 microprocessor

The **Intel 8085** is an 8-bit microprocessor from the mid-1970s, historically important as one of the first widely used microprocessors and still taught as the classic simple architecture.

- **Simple meaning:** "8-bit" = it processes 8 bits (1 byte) of data at a time. It can count from 0 to 2^8 − 1 = 255 in one register.
- **Why "85":** it runs on a single **+5 V** supply (the older 8080 needed several voltages) (not from GfG).
- **Package:** 40-pin DIP, about 6,500 transistors, clock about 3 MHz (3.2 MHz per GfG) (pin/package: not from GfG).

```
Data bus    : 8 bits
Address bus : 16 bits -> can address 2^16 = 64 KB of memory
Registers   : Accumulator (8-bit) + six general-purpose registers
              B, C, D, E, H, L (paired as BC, DE, HL for 16-bit work)
Interrupts  : 5 hardware interrupt lines — TRAP, RST 7.5, RST 6.5, RST 5.5, INTR
```
The 16-bit address bus is why the 8085 can reach exactly 64 KB — its register pairs are 16 bits wide, and that width naturally became the address width too.

### Functional units of the 8085 (GfG)

| Unit | Size | Job |
|---|---|---|
| **ALU** | 8-bit | Add, subtract, increment, decrement, logic, shift/rotate (no MUL/DIV instruction) |
| **Accumulator (A)** | 8-bit | "Heart of the microprocessor"; one operand and the result of most ALU operations |
| **B, C, D, E, H, L** | 8-bit each | General-purpose; pairs BC, DE, HL for 16-bit work |
| **W, Z** | 8-bit | Temporary, used internally only (not available to the programmer) |
| **Program Counter (PC)** | 16-bit | Address of the next instruction |
| **Stack Pointer (SP)** | 16-bit | Top of the stack |
| **Instruction Register** | 8-bit | Holds the opcode being executed |
| **Temporary register** | 8-bit | Holds an operand during ALU operations |
| **Flag register** | 8-bit (5 flags used) | Status of the last result |
| **Timing & control unit** | — | Generates control, DMA, reset and status signals |
| **Interrupt control** | — | Handles 5 interrupts |
| **Serial I/O control** | — | **SID** (serial input) and **SOD** (serial output) pins |

#### Flags of the 8085 (GfG)
```
D7  D6  D5  D4  D3  D2  D1  D0
S   Z   -   AC  -   P   -   CY        (bit layout: not from GfG)
```
| Flag | Set when |
|---|---|
| **S** Sign | Result is negative (D7 = 1) |
| **Z** Zero | Result is zero |
| **AC** Auxiliary carry | Carry from bit 3 to bit 4 (nibble carry) |
| **P** Parity | Result has an even number of 1s |
| **CY** Carry | Arithmetic produced a carry/borrow |

#### Buses (GfG)
- **Address bus:** 16-bit, **unidirectional** → 65,536 locations.
- **Data bus:** 8-bit, **bidirectional**; it is **multiplexed** with the lower 8 address lines (AD0-AD7). The **ALE (Address Latch Enable)** pin tells external hardware when AD0-AD7 carry an address (then an external latch like 74LS373 keeps it) (latch chip: not from GfG).
- **Control bus:** RD, WR, IO/M, interrupt, reset signals.

#### Interrupts (GfG)
Priority: **TRAP > RST 7.5 > RST 6.5 > RST 5.5 > INTR**.

| Interrupt | Maskable? | Vectored? | Vector address (not from GfG) |
|---|---|---|---|
| TRAP | **Non-maskable** | Yes | 0024H |
| RST 7.5 | Maskable | Yes | 003CH |
| RST 6.5 | Maskable | Yes | 0034H |
| RST 5.5 | Maskable | Yes | 002CH |
| INTR | Maskable | Non-vectored | Device supplies the instruction |

### How the 8085 runs an instruction (GfG)
1. PC puts the next address on the bus (AD0-AD7 act as address; ALE = 1).
2. The opcode is fetched from memory into the Instruction Register.
3. The instruction decoder decodes it.
4. Timing & control issue READ/WRITE and MEMORY/IO signals.
5. ALU performs the operation; the flag register is updated.
6. Serial pins (SID/SOD) handle serial data when needed.
7. If an interrupt arrives, the current program pauses and the ISR runs.

### Effective (memory) addressing in register-based access

The 8085 mostly reaches memory **indirectly through a register pair**, most often the **HL pair** used as a pointer: the instruction gives no address at all, only says "use whatever address is currently sitting in HL." This is why HL is informally called the 8085's "memory pointer."

```
MOV A, M      ; A <- the byte at the memory address held in HL
```

#### Small 8085 program — add two numbers (line by line)
```
LXI H, 2050H   ; HL = 2050H (point to first number)
MOV A, M       ; A = [2050H]
INX H          ; HL = 2051H
ADD M          ; A = A + [2051H]; flags updated
STA 2052H      ; store result at 2052H
HLT            ; stop
```
If [2050H] = 25H and [2051H] = 13H → [2052H] = **38H**, CY = 0, Z = 0.

### Maximum physical memory — 8085 vs 8086 (and WHY)

The maximum physical memory depends only on the **number of address lines**: max memory = 2^n bytes.

| Processor | Address lines | Calculation | Max memory | Why |
|---|---|---|---|---|
| 8085 | 16 (A0-A15) | 2^16 = 65,536 | **64 KB** | PC and SP are 16-bit, so 16 address lines |
| 8086 | 20 (A0-A19) | 2^20 = 1,048,576 | **1 MB** | Segment × 10H + offset forms a 20-bit address |

### 8-bit (8085) vs 16-bit (8086) microprocessor (GfG)

| Feature | 8085 | 8086 |
|---|---|---|
| Data bus | 8-bit | 16-bit |
| Address bus | 16-bit | 20-bit |
| Memory | 64 KB | 1 MB |
| Clock | 3.2 MHz | 5-10 MHz |
| Numbers handled at once | up to 2^8 (256) | up to 2^16 (65,536) |
| I/O port address | 8-bit (256 ports) | 16-bit |
| Modes | One | Minimum and maximum |
| Pipelining / queue | No | Yes — BIU + EU, 6-byte queue |
| MUL / DIV instructions | No | Yes |
| Segmentation | No | Yes |
| Design | Accumulator based | General-purpose register based |
| Flags | 5 | 9 |
| Addressing modes | 5 | 11 |
| Transistors | about 6,500 | about 29,000 |
| Strengths | Simple, low power, good for teaching | Faster, more memory, multitasking support |

### 8085 applications (GfG)
Embedded/industrial control, computer peripherals (printers, disk drives), modems, instrumentation, home appliances, education and retro computing.

### Edge computing

**Edge computing** processes data *near where it is generated* — on the device itself, or a nearby local server — instead of always sending it to a distant, centralised cloud data centre.

GfG definition: *"a distributed computing model in which data processing occurs closer to the source of data generation"* rather than in centralized cloud servers.

**Analogy:** instead of posting every exam script to Dhaka for checking, each school checks its own scripts and only sends the final result sheet.

```
Cloud computing : device -> internet -> distant data centre -> back
                  (tens to hundreds of milliseconds)
Edge computing   : device -> local edge node -> decision
                  (a few milliseconds, and can work offline)
```

#### How it works — step by step
1. Sensors / IoT devices generate data (camera video, temperature, GPS).
2. An **edge device or gateway** near them (a small server, router, or the device's own chip) receives the data.
3. The edge node filters and analyses it locally and takes instant decisions.
4. Only useful summaries, alerts or batches go up to the cloud.
5. The cloud does long-term storage, big analytics and model training, and pushes updated models back to the edge.

| Point | Cloud computing | Edge computing |
|---|---|---|
| Where processing happens | Central data centre | Near the data source |
| Latency | High (50–200 ms) | Low (1–10 ms) |
| Bandwidth needed | High | Low |
| Works offline | No | Yes |
| Best for | Heavy analysis, training models | Real-time decisions, filtering |

#### Edge vs fog computing (GfG)
| Aspect | Edge computing | Fog computing |
|---|---|---|
| Processing location | At or very near the data source | Between the edge layer and the cloud |
| Infrastructure | Local devices, gateways, embedded systems | Routers, switches, servers |
| Latency | Extremely low | Low (extra layers) |
| Scope | Device-level | Broader, network-level |
| Relationship | Subset | Fog encompasses edge |

Reasons to use it: **low latency** (a self-driving car cannot wait for a distant server), **less bandwidth** (send only alerts, not the raw video stream), **works without the internet**, and **data privacy** (sensitive data can stay on-site). Cloud and edge are usually **complementary**: the edge handles instant decisions, and the cloud does the heavy long-term analysis and trains the models the edge later runs.

**Applications (GfG):** autonomous vehicles, fleet management, healthcare wearables, smart cities (traffic, utilities), online gaming (lag reduction), enterprise security / surveillance.

| Advantages (GfG) | Disadvantages (GfG) |
|---|---|
| Faster response, low latency | More complex to deploy in many locations |
| Lower bandwidth and storage cost | Edge devices have limited power, storage, bandwidth |
| Better privacy and compliance | Still needs the network for synchronisation |
| Works with unstable/no internet | Many distributed devices = bigger attack surface |

| | **Cloud computing** | **Edge computing** |
|---|---|---|
| Where processing happens | a **distant data centre** | **on or beside the device** that produced the data |
| Latency | **tens to hundreds of ms** — the round trip dominates | **a few ms** |
| Bandwidth used | **high** — all raw data is shipped | **low** — only alerts and summaries go up |
| Works offline? | **no** | **yes**, it keeps deciding locally |
| Privacy | raw data leaves the site | **raw data can stay local** |
| Best for | heavy analytics, long-term storage, model **training** | real-time control, model **inference** |

**Why edge computing exists** is answered by one example: a self-driving car or an industrial
safety cut-off **cannot wait 100 ms** for a server in another country to decide, and it must
keep working when the link drops. A camera generating gigabytes an hour also cannot ship all
of it — so the edge node analyses locally and sends only *"person detected at 14:32"*.

**The two are partners, not rivals:** the usual pattern is **inference at the edge, training
in the cloud** — the edge runs the model and acts instantly, while summaries flow up to the
cloud where the model is retrained and pushed back down. **Fog computing** is the middle
tier (a local gateway or on-premise server) between the two.

This is also what **5G** is for: its **low latency (~1 ms)** and **massive device density**
are precisely the properties edge/IoT deployments need, which is why 5G and edge computing
are always discussed together.
Most of the raw data never leaves the edge node — only the useful conclusions travel on to the cloud.

### Common exam traps & quick MCQ facts
- 8085 = 8-bit data bus, 16-bit address bus → 64 KB.
- 8085 lower address bus is multiplexed with data (AD0-AD7); ALE separates them.
- 8085 has 5 flags: S, Z, AC, P, CY.
- 8085 has 5 hardware interrupts; **TRAP** is the only non-maskable one and has the highest priority.
- INTR is the only non-vectored 8085 interrupt.
- PC and SP are 16-bit; all others in 8085 are 8-bit.
- HL pair = memory pointer (M).
- 8085 has 74 instructions (not from GfG count) and no MUL/DIV.
- SID / SOD = serial input / output pins.
- Edge = processing near the source; fog = middle layer between edge and cloud.
- Edge computing main benefit = **low latency**.

### How to answer the previous questions
- **"Edge Computing এর ধারণা সংক্ষেপে ব্যাখ্যা করুন"** → definition (processing near the data source), the cloud vs edge flow, 4 reasons (latency, bandwidth, offline, privacy), 2-3 examples (self-driving car, smart CCTV, wearables), plus the diagram.
- **"8085 ও 8086-এর সর্বোচ্চ ফিজিক্যাল মেমোরি কত এবং কেন?"** → 8085: 16 address lines → 2^16 = 64 KB; 8086: 20 address lines → 2^20 = 1 MB (via segment × 10H + offset). Reason: max memory = 2^(address lines).
- **"Difference between 8-bit (8085) and 16-bit (8086) microprocessor"** → use the 8085 vs 8086 table (data/address bus, memory, pipelining, MUL/DIV, segmentation, flags, modes).

*Source (GfG): Architecture of 8085 microprocessor, Edge Computing — https://www.geeksforgeeks.org/computer-organization-architecture/architecture-of-8085-microprocessor/, https://www.geeksforgeeks.org/computer-networks/edge-computing/ ; Differences between 8085 and 8086 — https://www.geeksforgeeks.org/computer-organization-architecture/differences-8085-8086-microprocessor/*

**Previous Written questions:**
- **(a) Edge Computing এর ধারণা সংক্ষেপে ব্যাখ্যা করুন।**
- **Intel 8085 ও Intel 8086 Microprocessor-এর সর্বোচ্চ ফিজিক্যাল মেমোরি ক্যাপাসিটি কত এবং কেন?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 697 (ET: DPI)]*
- **What is the difference between 8-bit (8085) and 16-bit (8086) microprocessor?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 865-866 (ET: BUET)]*

## Interrupts & Interrupt Handling (8259 PIC) (0, 0)

An **interrupt** is a signal that tells the CPU to pause whatever it is doing, go handle a more urgent event (a key press, a finished disk transfer, an error), and then resume exactly where it left off. This is far more efficient than the CPU constantly *polling* every device to check if it needs attention.

- **GfG definition:** an interrupt is *"a signal that temporarily suspends the normal execution of a program and redirects the control to a specific interrupt service routine (ISR)."*
- **ISR (Interrupt Service Routine) / interrupt handler:** the small program that runs to serve the interrupt.
- **Analogy:** you are reading (main program); the doorbell rings (interrupt); you put a bookmark (save state), open the door (ISR), and return to the same line (restore state).

```
Normal execution: I1 -> I2 -> I3 -> I4 -> ...
Interrupt occurs after I2:
   I1 -> I2 -> [save state] -> ISR (Interrupt Service Routine) -> [restore state] -> I3 -> I4
```

### Polling vs interrupt

| Point | Polling (programmed I/O) | Interrupt-driven I/O |
|---|---|---|
| Who checks? | CPU keeps asking every device "ready?" | Device tells the CPU when it is ready |
| CPU time | Wasted in busy waiting | Free for other work |
| Response | Depends on loop speed | Quick, event-driven |
| Hardware | Simple | Needs interrupt lines / controller |
| Analogy | Checking the door every minute | Waiting for the doorbell |

### Why exams may ask this

Interrupts sit right next to the I/O topics (DMA, memory-mapped I/O) already common in this bank's questions, and Bangladeshi IT exams frequently ask about the 8259 PIC alongside the 8085/8086, so this is a natural next question once basic microprocessor I/O is covered.

### Types of interrupts

| Classification | Type 1 | Type 2 |
|---|---|---|
| Source | **Hardware** — signal arrives on a CPU pin (keyboard, timer, power fail) | **Software** — an instruction in the program (8085 `RST n`, 8086 `INT n`) |
| Can be disabled? | **Maskable** — can be ignored/disabled (8085 INTR, RST 7.5/6.5/5.5; 8086 INTR) | **Non-maskable (NMI)** — cannot be disabled (8085 TRAP, 8086 NMI) |
| ISR address | **Vectored** — fixed, known ISR address | **Non-vectored** — device supplies the address (8085 INTR) |
| Trigger | **Edge-triggered** (on a rising edge, e.g. RST 7.5) | **Level-triggered** (while the line is high, e.g. RST 6.5, 5.5, INTR) |
| Internal | **Exceptions / traps** — divide by zero, overflow, page fault (not from GfG wording) | — |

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
- **Interrupt latency** = the time from the interrupt request until the ISR starts.
- **Nested interrupts** = a higher-priority interrupt interrupting a running ISR.

### Interrupts of the 8085 (GfG)

| Interrupt | Maskable? | Priority | Vector address | Trigger |
|---|---|---|---|---|
| **TRAP** | Non-maskable | 1 (highest) | 0024H | Edge and level |
| **RST 7.5** | Maskable | 2 | 003CH | Edge (rising) |
| **RST 6.5** | Maskable | 3 | 0034H | Level |
| **RST 5.5** | Maskable | 4 | 002CH | Level |
| **INTR** | Maskable | 5 (lowest) | Non-vectored | Level |

- Hardware interrupts = 5. Software interrupts = **RST 0 - RST 7** (8 instructions), vector = n × 8: RST 0 → 00H, RST 1 → 08H, … RST 7 → 38H.
- Control instructions: **EI** (enable interrupts), **DI** (disable), **SIM** (Set Interrupt Mask — uses bits in A), **RIM** (Read Interrupt Mask — also reads SID).

**Worked example:** vector of RST 5 = 5 × 8 = 40 = **28H**. Vector of RST 5.5 = 5.5 × 8 = 44 = **2CH**.

### Interrupts of the 8086 (GfG)

- Hardware: **NMI** (non-maskable, highest priority, type 2) and **INTR** (maskable, level-triggered, needs IF = 1).
- Software: `INT n`, **256 types (00H-FFH)**.
- **Interrupt Vector Table (IVT):** first 1 KB of memory, **00000H - 003FFH**; each entry is 4 bytes (IP then CS) → 256 × 4 = 1024 bytes.
- ISR address of type n is read from **n × 4**.

| Type | Meaning |
|---|---|
| 0 | Divide by zero |
| 1 | Single step (trap flag) |
| 2 | NMI (power failure) |
| 3 | Breakpoint |
| 4 | Overflow (INTO) |

**8086 response steps (GfG):**
1. Push FLAGS onto the stack (SP decremented by 2).
2. Push CS.
3. Push IP.
4. Load IP from address (type × 4).
5. Load CS from the next word (type × 4 + 2).
6. Clear IF and TF.
7. ISR runs and ends with **IRET**, which pops IP, CS and FLAGS.

**Worked example:** NMI = type 2 → IP from 2 × 4 = 00008H, CS from 0000AH. `INT 21H` → 21H × 4 = **84H** → IP at 00084H, CS at 00086H.

### The 8259 Programmable Interrupt Controller (PIC)

The 8085 and 8086 alone can only manage a handful of hardware interrupt lines. The **8259 PIC** is a chip added specifically to multiply that capacity — it can manage up to **8 interrupt request lines (IRQs)**, and several 8259s can be cascaded for even more.

- **Cascading (GfG):** 1 master + up to 8 slaves → up to **64 interrupt levels**.
- **28-pin** chip, +5 V supply, no clock needed; works with 8085 and 8086.
- Each input can be programmed **edge- or level-triggered** and **masked individually**.

```
IRR (Interrupt Request Register) : records every device currently asking
ISR (In-Service Register)        : records the interrupt currently being handled
IMR (Interrupt Mask Register)    : records which interrupts are temporarily
                                    blocked ("masked")
Priority Resolver                : decides, among pending requests, which one
                                    the CPU should service next
```

#### Block diagram — 8 blocks (GfG)
| Block | Job |
|---|---|
| Data bus buffer | Connects 8259 to CPU data bus D0-D7 (control words, vector opcode) |
| Read/Write logic | Works when CS is low; uses RD, WR, A0 |
| Control logic | INT output to CPU, INTA input from CPU |
| IRR | Stores pending requests IR0-IR7 |
| ISR | Stores interrupts being serviced |
| IMR | Mask bits for each line |
| Priority resolver | Checks IRR, ISR, IMR and picks the winner, sets the ISR bit |
| Cascade buffer/comparator | CAS0-CAS2 lines to link master and slaves; **SP/EN** pin selects master (high) or slave |

Programming (not from GfG): the 8259 is set up with **ICWs** (Initialization Command Words, ICW1-ICW4) and run-time **OCWs** (Operation Command Words, OCW1-OCW3). Priority modes include fully nested (IR0 highest), rotating priority and special mask mode.

![Types of interrupt: interrupts divide into hardware interrupts and software interrupts, and hardware interrupts divide further into maskable and spurious interrupts](images/interrupt-types-gfg.png)

*The classification first, then what the **8259 PIC** is for. A **hardware interrupt** comes from a device outside the CPU (keyboard, disk, timer) and is **asynchronous** — it can arrive at any moment. A **software interrupt** is raised by an instruction in the program itself (`INT n`), so it is **synchronous and predictable**; this is how a program asks the operating system for a service (a **system call**), and an exception such as divide-by-zero is the involuntary version. Hardware interrupts split again into **maskable** — which the CPU may ignore by clearing the interrupt flag (`CLI` disables, `STI` enables) — and **non-maskable (NMI)**, which **cannot be refused** and is reserved for emergencies like a memory parity error or imminent power failure. The **8259 Programmable Interrupt Controller** exists because the 8086 has only **one INTR pin** but a PC has many devices. The PIC takes **8 interrupt lines (IR0-IR7)**, applies **priority** (IR0 highest), and presents only the winner to the CPU on that single pin, then supplies the **interrupt vector number** so the CPU can find the right handler. Two 8259s can be **cascaded** — one master plus slaves — to handle **64** lines; the PC-AT used **two, giving 15 usable IRQs**. The sequence on every interrupt is the same: **finish the current instruction → push the flags and the return address → fetch the vector from the Interrupt Vector Table → run the ISR → `IRET` restores everything**, so the interrupted program never notices. (Diagram: GeeksforGeeks, "Interrupts".)*
The PIC's whole job is to take many devices' requests and hand the CPU only one, in the right priority order, so the CPU never has to watch every device itself.

| 8259 advantages (GfG) | 8259 disadvantages (GfG) |
|---|---|
| Efficient, reliable, programmable | Extra cost (more with cascading) |
| Works with many CPUs | Only 8 inputs per chip |
| Handles many devices, simple interface | Programming is complex; no DMA or error correction |

### Common exam traps & quick MCQ facts
- ISR = Interrupt Service Routine (in 8259 also "In-Service Register" — do not confuse).
- 8085: 5 hardware interrupts; **TRAP** = non-maskable, highest priority, vector 0024H.
- 8085 INTR = the only **non-vectored** interrupt.
- RST n vector = n × 8 (hex).
- 8086: 256 interrupt types; IVT = 00000H-003FFH (1 KB); each vector 4 bytes.
- 8086 NMI = type 2; divide error = type 0; breakpoint = type 3.
- 8086 returns from ISR with **IRET**; 8085 uses **RET**.
- 8259: 8 IRQs per chip, up to 64 with cascading, 28 pins.
- IMR masks inputs; IRR holds requests; priority resolver chooses.
- Maskable interrupts in 8086 are enabled by the **IF** flag (STI sets, CLI clears).
- Interrupts are better than polling because the CPU is not busy waiting.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns and approach:
- **"What is an interrupt? Types?"** → definition + polling vs interrupt + the types table (hardware/software, maskable/NMI, vectored/non-vectored).
- **"Interrupts of 8085 with priority and vector address"** → the 8085 table.
- **"Explain 8259 PIC with block diagram"** → 8 blocks table + IRR/ISR/IMR/priority resolver + cascading to 64.
- **"Steps of interrupt handling in 8086 / IVT"** → 7 steps + IVT size and type × 4 example.

*Source (GfG): 8259 PIC Microcontroller, Block Diagram of 8259 Microprocessor — https://www.geeksforgeeks.org/8259-pic-microprocessor/, https://www.geeksforgeeks.org/computer-organization-architecture/block-diagram-of-8259-microprocessor/ ; Interrupts in 8085 — https://www.geeksforgeeks.org/computer-organization-architecture/interrupts-8085-microprocessor/ ; Interrupts in 8086 — https://www.geeksforgeeks.org/computer-organization-architecture/interrupts-in-8086-microprocessor/*

## Von Neumann vs Harvard Architecture (0, 0)

Every processor is built around one of two basic memory-organisation philosophies, and exams that already ask "what is Von Neumann/Harvard architecture" for the 8085/8086 topic could easily extend to a direct comparison question.

**Simple idea:** the question is just — *do program instructions and data live in the same memory and travel on the same road (bus), or in different ones?*

### Von Neumann architecture

Designed in 1945, this is the classic model where **program instructions and data share the same memory and the same bus**.

- **GfG definition:** *"a computer design where instructions and data are stored in the same memory space."*
- Proposed by mathematician **John von Neumann (1945)**; it popularised the **stored-program concept** — a program is stored in memory like data, so the computer can be re-programmed without rewiring (earlier machines like ENIAC were re-wired with cables).

```
CPU <---one shared bus---> [ Instructions AND Data together in one memory ]
```

#### Components (GfG)
| Component | Parts / job |
|---|---|
| **CPU** | Control Unit (sends control signals, fetches instructions), ALU (arithmetic, logic, shifts), Registers |
| **Memory** | One unified memory holding both program and data |
| **I/O devices** | Keyboard, monitor, storage connected through interfaces |
| **Bus** | A single bus carries data, addresses and control signals |

#### Registers used (GfG)
| Register | Job |
|---|---|
| **PC** — Program Counter | Address of the next instruction |
| **IR / CIR** — (Current) Instruction Register | Instruction being executed |
| **MAR** — Memory Address Register | Address of the memory location to access |
| **MDR** — Memory Data Register (MBR) | Data coming from / going to memory |
| **AC** — Accumulator | Intermediate results of ALU |
| General-purpose registers | Temporary data |

#### How it runs (fetch-decode-execute)
1. PC → MAR (address of the next instruction).
2. Memory reads that address → MDR → IR. PC = PC + 1.
3. Control unit decodes the instruction in IR.
4. If data is needed, its address goes to MAR and the **same bus** brings it into MDR.
5. ALU executes; result goes to the accumulator or back to memory.
6. Repeat.

Steps 2 and 4 both use the one bus, so they **cannot happen at the same time**.

- Advantage: simple, cheap — one memory, one bus.
- Disadvantage: the **Von Neumann bottleneck** — the CPU cannot fetch an instruction and read/write data at exactly the same time, because they compete for the same bus.

GfG: the bottleneck means *"instructions can only be done one at a time and can only be carried out sequentially."* Also, since code and data share memory, a buggy program can **overwrite its own instructions** (memory corruption).

**Ways the bottleneck is reduced (not from GfG):** cache memory (especially split L1 instruction/data caches), prefetching, pipelining, wider buses, and modified Harvard design.

### Harvard architecture

Uses **separate memories and separate buses** for instructions and data, so both can be accessed simultaneously.

- **GfG definition:** *"design based on the concept where there are separate storage and separate buses for instruction and data."*
- Name comes from the **Harvard Mark I** relay computer (1944), which read instructions from punched tape and data from separate counters (not from GfG).

```
CPU <---instruction bus---> [ Instruction Memory ]
CPU <---data bus--------->  [ Data Memory ]
```
- Advantage: faster, since fetch and data-access no longer wait on each other; also safer, since a data bug cannot accidentally corrupt program code.
- Disadvantage: more complex and more expensive, needing double the buses and memory controllers.

GfG features of Harvard: separate memory spaces, fixed instruction length, parallel instruction and data access, memories can have **different sizes / word widths**, well suited to embedded systems, less flexible.

### Modified Harvard architecture (not from GfG)
Modern desktop CPUs are **Von Neumann at main memory** (one RAM for both) but **Harvard inside the CPU**: the L1 cache is split into an **L1 instruction cache** and **L1 data cache**, so the core can fetch an instruction and data in the same cycle. ARM Cortex-M and AVR microcontrollers are also modified Harvard.

### Von Neumann vs Harvard

| Point | Von Neumann | Harvard |
|---|---|---|
| Memory | Shared (code + data) | Separate |
| Bus | One shared bus | Separate instruction/data buses |
| Simultaneous fetch + data access | No | Yes |
| Cycles per instruction (GfG) | Two (fetch, then data) | One (both in parallel) |
| Speed | Slower (bottleneck) | Faster |
| Cost | Lower | Higher |
| Hardware complexity | Simple | Complex |
| Flexibility / memory use | Flexible; free memory usable by either | Fixed split; one memory may sit unused |
| Safety | Code can be overwritten by data | Code protected from data bugs |
| GfG label | Older ("ancient") architecture | Modern architecture |
| Typical use | General-purpose CPUs (desktop, x86) | Microcontrollers, DSPs |
| Examples | PCs (Intel Core, AMD Ryzen at main-memory level), 8085, 8086 | 8051, PIC, AVR (Arduino), DSP chips |

| | Advantages (GfG) | Disadvantages (GfG) |
|---|---|---|
| Von Neumann | Simple, cost-effective, flexible (program can change without changing circuits) | Bottleneck, memory corruption risk, limited parallelism |
| Harvard | Faster, better security, efficient (different memory sizes) | More complex, higher cost, less flexible |

### Why it matters for this bank's microprocessors

The 8086 and most desktop CPUs are Von Neumann-style at the main-memory level, while a microcontroller (already a Group A topic in this bank) is usually Harvard-style internally — which is exactly why this comparison is a natural extension question.

![Von Neumann architecture: input devices such as keyboard, mouse, scanner and joystick feed a central processing unit containing a control unit and an arithmetic/logic unit, which exchanges data with a single memory unit, and results go to output devices such as monitor, printer and speaker](images/von-neumann-gfg.webp)

*The **von Neumann (stored-program) architecture**, and the thing to notice is the **single Memory Unit** with **one path to the CPU**. That is its defining feature: **instructions and data live in the same memory and share the same bus**. Three consequences. First, the great advantage — because a program is just data in memory, the machine is **general-purpose**: you change what it does by loading different bytes, not by rewiring it, which is what makes a computer a computer. Second, the great disadvantage — the CPU **cannot fetch an instruction and read data in the same cycle**, because both must cross one bus; this is the **von Neumann bottleneck**, and it is the reason cache exists. Third, **a program can modify itself**, since code is writable memory — the root of buffer-overflow exploits, which is why modern systems add **DEP/NX** to mark data pages non-executable. **Harvard architecture** is the alternative: **separate memories and separate buses for instructions and data**, so both can be accessed **simultaneously** — faster and safer, used in **microcontrollers and DSPs**. Most modern CPUs are a **modified Harvard**: von Neumann in main memory, but with **split L1 instruction and data caches**, which is how they get the speed without losing the flexibility. The parts named here — **CU, ALU, memory, input, output** — are also the standard "five components of von Neumann" answer. (Diagram: GeeksforGeeks, "Computer Organization: Von Neumann Architecture".)*
One shared road versus two separate ones for the same two kinds of traffic — the entire trade-off in one picture.

#### Worked example — cycle count
A program has 1,000 instructions; every instruction also needs one data access; each memory access = 1 cycle.
- Von Neumann: fetch + data use the same bus → 1,000 × 2 = **2,000 cycles**.
- Harvard: fetch and data happen together → about **1,000 cycles**, i.e. about 2 times faster for this memory-bound program (simplified illustration).

### Common exam traps & quick MCQ facts
- Stored-program concept = **Von Neumann** (1945).
- Von Neumann bottleneck = shared bus for instructions and data.
- Harvard = separate memory **and** separate buses.
- Microcontrollers (8051, PIC, AVR) and DSPs → Harvard.
- PCs → Von Neumann at main memory, modified Harvard in L1 cache.
- MAR holds an **address**, MDR holds **data**.
- Harvard memories can have different word widths (e.g. 14-bit program, 8-bit data in PIC — not from GfG).
- Three main parts of Von Neumann: CPU, memory, I/O (plus bus).
- Cache reduces, but does not remove, the Von Neumann bottleneck.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"What is Von Neumann architecture / stored-program concept?"** → definition, diagram, components, registers (PC, IR, MAR, MDR, AC).
- **"What is the Von Neumann bottleneck? How to reduce it?"** → shared bus explanation + cache, pipelining, modified Harvard.
- **"Difference between Von Neumann and Harvard"** → the comparison table plus one example each.
- **"Which architecture do microcontrollers use?"** → Harvard (or modified Harvard).

*Source (GfG): Difference between Von Neumann and Harvard Architecture — https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-von-neumann-and-harvard-architecture/ ; Von Neumann Architecture — https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-von-neumann-architecture/*

## Flynn's Taxonomy & Parallel Processing (0, 0)

**Flynn's Taxonomy** classifies computer architectures by how many *instruction streams* and how many *data streams* they can process at the same moment — a natural next step once multi-core and GPU topics (already in this bank) raise the idea of parallelism.

- Proposed by **Michael J. Flynn in 1966** (not from GfG).
- **Instruction stream** = the sequence of instructions a processor follows.
- **Data stream** = the sequence of data those instructions work on.
- GfG: Flynn's taxonomy *"classifies computer architectures according to how many instruction streams (processes) and data streams they can process simultaneously."*

### What is parallel processing?

GfG: *"Processing of multiple tasks simultaneously on multiple processors is called parallel processing."*

**Analogy:** one cook making 100 rotis (sequential) vs 10 cooks each making 10 rotis (parallel).

#### Levels of parallelism (not from GfG)
| Level | Idea | Example |
|---|---|---|
| Bit-level | Wider word handles more bits per step | 8-bit → 64-bit CPU |
| Instruction-level (ILP) | Several instructions overlap in one core | Pipelining, superscalar |
| Data-level (DLP) | Same operation on many data items | SIMD, GPU, vector units |
| Thread/task-level (TLP) | Different threads/tasks on different cores | Multi-core, hyper-threading |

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

#### More detail on each (GfG)

**1. SISD**
- Traditional **uniprocessor**; *"machine instructions are processed in a sequential manner"* — called **sequential computers**.
- Speed limited by how fast information moves inside the computer.
- Examples: older IBM PCs, workstations.

**2. SIMD**
- *"A multiprocessor machine capable of executing the same instruction on all the CPUs but operating on different data streams."*
- Very good for **vector and matrix** operations, scientific computing.
- Examples: **Cray vector processors**, GPUs, Intel SSE/AVX and ARM NEON instructions (last two not from GfG).
- Example: add two arrays A[0..7] + B[0..7] with one instruction on 8 processing elements.

**3. MISD**
- *"Executing different instructions on different PEs but all of them operating on the same dataset."*
- GfG example: computing **Z = sin(x) + cos(x) + tan(x)** — three units work on the same x at the same time.
- *"None of them are available commercially."* Used in theory and fault-tolerant designs (e.g. space shuttle flight computers — not from GfG).

**4. MIMD**
- *"Each PE in the MIMD model has separate instruction and data streams"*; PEs work **asynchronously**.
- Suits almost any application.

```
MIMD splits further into:
    Shared-memory MIMD     : all processors see one memory space (easier to
                              program, harder to scale — an ordinary multicore PC)
    Distributed-memory MIMD : each processor has its own memory, linked by a
                              network (scales to huge clusters — a data centre)
```

| MIMD type (GfG) | Coupling | Communication | Plus | Minus |
|---|---|---|---|---|
| Shared memory | **Tightly coupled** | Through the common global memory | Easier programming | Harder to scale; one failure affects all |
| Distributed memory | **Loosely coupled** | Interconnection network (tree, mesh), message passing | Scalable, fault tolerant — better for large HPC | Harder programming |

| Category | Instruction streams | Data streams | Example |
|---|---|---|---|
| SISD | 1 | 1 | Old single-core PC |
| SIMD | 1 | Many | GPU, vector processors |
| MISD | Many | 1 | Rare — fault-tolerant systems |
| MIMD | Many | Many | Multi-core CPU, computer clusters |

**Flynn classifies a machine on two axes — how many instruction streams and how many data
streams it handles at once:**

| | **Single Data** | **Multiple Data** |
|---|---|---|
| **Single Instruction** | **SISD** | **SIMD** |
| **Multiple Instruction** | **MISD** | **MIMD** |

| Class | Meaning | Real example |
|---|---|---|
| **SISD** | one instruction on one datum at a time | the **classic single-core von Neumann** machine |
| **SIMD** | **one instruction applied to many data items simultaneously** | **GPUs**, vector processors, **MMX/SSE/AVX** instructions, array processors |
| **MISD** | many instructions on the same datum | **almost never built** — cited for fault-tolerant systems that run the same input through different units and compare, e.g. flight controllers |
| **MIMD** | **independent processors each running their own program on their own data** | **multi-core CPUs**, clusters, distributed systems |

**SIMD vs MIMD is the comparison that matters.** SIMD is for **data parallelism** — the same
operation over a big array, which is why image processing and neural networks map onto GPUs
so well. MIMD is for **task parallelism** — genuinely different jobs at once, which is what
a multi-core CPU running an OS does.

**MIMD splits again by memory**, and this is the other examined pair: **shared memory
(tightly coupled)** — all processors address one memory, so communication is just reading a
variable, but the memory bus becomes the bottleneck and **cache coherence** must be enforced;
versus **distributed memory (loosely coupled)** — each node has its own memory and they
**exchange messages**, which scales to thousands of nodes but makes programming harder.
Clusters and supercomputers are the second kind.
This classification is simply asking two questions at once: how many things is the machine *doing*, and how many pieces of *data* is it doing them to.

### Amdahl's law — the limit of parallel speedup (GfG)

Proposed by **Gene Amdahl (1967)**: speedup is limited by the part of the program that **cannot** be parallelised.

```
Speedup S = 1 / [ (1 - P) + P/N ]
Maximum (N -> infinity): S_max = 1 / (1 - P)
```
- **P** = fraction of the program that can be parallelised (0 to 1).
- **1 − P** = sequential fraction.
- **N** = number of processors.
- Speedup also = old execution time / new execution time.

#### Worked example 1 (GfG)
P = 0.2, N = 5 → S = 1 / (0.8 + 0.2/5) = 1 / 0.84 ≈ **1.19** → only about 19% faster; the 80% sequential part is the bottleneck.

#### Worked example 2
P = 0.9, N = 10 → S = 1 / (0.1 + 0.09) = 1 / 0.19 ≈ **5.26**. Max with infinite processors = 1 / 0.1 = **10**.

#### Worked example 3
P = 0.75, N = 4 → S = 1 / (0.25 + 0.1875) = 1 / 0.4375 ≈ **2.29**.

#### Worked example 4 — reverse question
A program must reach a speedup of 4 on infinite processors. 1 / (1 − P) = 4 → 1 − P = 0.25 → **P = 0.75** (at least 75% must be parallel).

Amdahl limitations (GfG): assumes the sequential part is fixed, assumes identical processors, ignores communication, synchronisation and load-balancing overhead.

### Parallel computing — advantages and disadvantages (GfG)
| Advantages | Disadvantages |
|---|---|
| Big speedup on complex problems | Programming is complex |
| Scalable for larger data | Communication overhead between processors |
| Fault tolerant (others continue if one fails) | Synchronisation problems (race conditions) |
| Many cheap processors can beat one expensive one | Some designs have limited scalability |
| Great for simulation, analytics, ML | Specialised hardware can be costly |

### Common exam traps & quick MCQ facts
- Flynn's taxonomy classifies by **instruction streams and data streams**.
- Four classes: SISD, SIMD, MISD, MIMD.
- Uniprocessor / von Neumann sequential PC = **SISD**.
- GPU, vector processor, array processor = **SIMD**.
- Multi-core CPU, cluster, multiprocessor = **MIMD**.
- **MISD** is the least used / no commercial machine.
- Shared-memory MIMD = tightly coupled; distributed-memory MIMD = loosely coupled.
- Pipelining is sometimes listed under MISD in some books, but most exams accept "MISD is rare" (not from GfG).
- Amdahl's law: S = 1 / ((1 − P) + P/N); max = 1 / (1 − P).
- Adding processors cannot beat the sequential-part limit.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"Explain Flynn's classification with examples"** → draw the 2 × 2 grid, explain each class in 2 lines with an example, add the MIMD split.
- **"Which category does a GPU / multi-core belong to?"** → GPU = SIMD, multi-core = MIMD.
- **"What is parallel processing? Advantages?"** → GfG definition + levels of parallelism + advantages table.
- **"Calculate speedup using Amdahl's law"** → write the formula, substitute P and N, also give the maximum 1/(1 − P).

*Source (GfG): Flynn's Taxonomy — https://www.geeksforgeeks.org/computer-organization-architecture/computer-architecture-flynns-taxonomy/ ; Hardware architecture (parallel computing) — https://www.geeksforgeeks.org/hardware-architecture-parallel-computing/ ; Amdahl's law — https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-amdahls-law-and-its-proof/*

## Hardwired vs Microprogrammed Control Unit (0, 0)

The control unit is already part of this bank's core CPU-architecture topic; a direct comparison of its two design styles is a natural, commonly asked follow-up.

**Recap — what the control unit (CU) does:** it reads the instruction in the Instruction Register and produces the **control signals** (e.g. "read memory", "load register R1", "ALU add") in the right order, at the right clock tick (T-state), so the datapath executes that instruction. There are two ways to build this signal generator.

**Analogy:** a hardwired CU is a music box — the tune is cut into the metal drum, fast but fixed. A microprogrammed CU is a player reading sheet music from a book — slower, but change the sheet and you get a new tune.

### Hardwired control unit

Built from fixed logic circuits — gates, flip-flops, decoders — wired to produce exactly the control signals each instruction needs, directly implementing Boolean logic in hardware.

GfG: *"The control hardware can be viewed as a state machine that changes from one state to another in every clock cycle,"* depending on the instruction register, condition codes (flags) and external inputs.

#### How it works — step by step
1. The opcode in IR goes to an **instruction decoder**; exactly one decoder output becomes 1 (e.g. "ADD").
2. A **sequence counter + timing decoder** produces T0, T1, T2, … one per clock.
3. **Combinational logic** (AND/OR gates) combines "which instruction" + "which T-state" + flags to switch each control signal on.
   - e.g. `LoadMAR = T0 + (ADD AND T3)` (illustration, not from GfG).
4. After the last step the counter is reset for the next instruction.

```
Advantages    : very fast; no extra memory needed
Disadvantages : hard to modify — changing the instruction set means
                 redesigning the physical circuit
```

#### Design methods of a hardwired CU (GfG)
| Method | Idea | Plus | Minus |
|---|---|---|---|
| **State table** | Table: rows = T-states, columns = instructions, cells = active signals | Simplest; fine for small (RISC) sets | Impractical for big sets; redundant signals |
| **Delay element** ("one-hot") | Flowchart; a **D flip-flop** gives each one-T-state delay; OR gates for multiple entries, AND pairs for decisions | Common signals designed once | Flip-flop count grows with instruction count |
| **Sequence counter** | Counter + decoder (+ SR flip-flop) gives one trigger per T-state | **Most popular**; fewer flip-flops | Still hard to modify |

PLA-based control is another hardwired option (not from GfG).

### Microprogrammed control unit

Control signals come from tiny stored programs called **micro-instructions**, held in a **control memory** (ROM or RAM), and read out step by step almost like a mini program running underneath the real instruction set.

- Idea by **Maurice Wilkes (1951)** (not from GfG).
- GfG: control signals are stored as **control words** in a special memory that the programmer cannot access.

```
Micro-instruction : one control word (one "step")
Micro-routine      : the full sequence of micro-instructions for ONE machine
                       instruction
Control store       : the memory holding all micro-routines
```

#### Terms (GfG)
| Term | Meaning |
|---|---|
| **Control word** | A word whose bits stand for control signals |
| **Micro-instruction** | One control word inside a micro-routine |
| **Micro-routine** | Sequence of control words for one machine instruction |
| **Micro-program** | All micro-instructions stored in control memory (ROM/RAM) |
| **Control store / control memory** | Memory holding micro-routines for the whole instruction set |
| **Control Address Register (CAR)** | Address of the next micro-instruction (not from GfG) |
| **Control Data Register (CDR)** | Holds the fetched micro-instruction (not from GfG) |
| **Sequencer / next-address generator** | Decides the next micro-instruction address (not from GfG) |

#### How it works — step by step (not from GfG wording)
1. The opcode is mapped to the **start address** of its micro-routine.
2. That address goes into the CAR.
3. The micro-instruction at that address is read from control memory.
4. Its bits become the control signals for this T-state.
5. The sequencer picks the next address (CAR + 1, or a branch on flags).
6. At the end of the micro-routine, control returns to the **fetch** micro-routine.

```
Advantages    : flexible — the instruction set can be changed or extended
                 just by rewriting the microcode
Disadvantages : slower, since each step needs an extra fetch from control
                 memory before it can act
```

### Horizontal vs vertical microprogramming (GfG)

Two microprogrammed variants: **horizontal** (each bit is its own signal — fast, but wide and wasteful) and **vertical** (signals are encoded and need a decoder — compact, but a little slower).

| Point | Horizontal | Vertical |
|---|---|---|
| Signal format | Decoded, **1 bit per control signal** | Encoded, **log2(N) bits** for N signals |
| Control word length | Long | Short |
| Decoder needed | No | Yes |
| Parallelism | High — many signals at once | Low — 0 or 1 signal at a time |
| Speed | Faster | Slower |
| Flexibility | More | Less than horizontal |
| Use | Parallel processing | Simple, compact designs |

#### Worked example — control word size
A CPU has **64** control signals.
- Horizontal: **64 bits** per control word.
- Vertical: log2(64) = **6 bits** (only one signal active per word).
If the control memory holds 1,024 micro-instructions: horizontal = 1,024 × 64 = 65,536 bits (8 KB); vertical = 1,024 × 6 = 6,144 bits (768 bytes).

#### Worked example 2
For 100 signals, vertical needs ⌈log2 100⌉ = **7 bits**; horizontal needs 100 bits.

```
Speed ranking: Hardwired > Horizontal microprogrammed > Vertical microprogrammed
```

### Hardwired vs microprogrammed

| Point | Hardwired | Microprogrammed |
|---|---|---|
| Signal generation | Logic circuits (gates, flip-flops, decoders) | Micro-instructions in control memory |
| Speed | Faster | Slower |
| Flexibility | Low — fixed circuit | High — just rewrite microcode |
| Complex instructions | Difficult | Easy to handle |
| Decoding logic | Complex | Simpler |
| Instruction set size | Small | Large |
| Control memory | None | Present |
| Chip area | Small | Larger |
| Design errors | More error-prone | Fewer |
| Cost (GfG) | Costly to design/realise in gates | Less costly to design |
| Typical use | RISC processors | CISC processors |
| Cost to modify | Very high (redesign) | Low (reprogram) |
| Examples (not from GfG) | MIPS, early ARM | Intel 8086, IBM System/360 |

Note: GfG's "Applications" note says microprogrammed CUs need extra control memory (larger chip area and cost), while the hardwired CU is costlier to design for complex sets — answer with context.

| | **Hardwired control unit** | **Microprogrammed control unit** |
|---|---|---|
| How control signals are produced | by **fixed logic circuits** — gates, decoders, flip-flops | by **reading microinstructions from a control memory** |
| Speed | **fast** — signals come straight out of the logic | **slower** — every step costs a control-memory read |
| Changing the instruction set | **requires redesigning the hardware** | **rewrite the microprogram** — no new silicon |
| Design effort | hard and error-prone for a large instruction set | systematic and easy to extend |
| Cost | cheaper to run, dearer to design | needs control memory on the chip |
| Suits | **RISC** — few, simple, regular instructions | **CISC** — many complex, variable-length instructions |

**The trade-off in one line: hardwired buys speed with inflexibility; microprogrammed buys
flexibility with a memory lookup.** That is also why the two map onto RISC and CISC — a RISC
instruction set is small and regular enough to wire directly, while a CISC set is far too
large to wire sensibly, so each machine instruction is instead **expanded into a sequence of
microinstructions**.

The vocabulary: a **microinstruction** holds the control signals for **one clock cycle**; a
**microprogram (microroutine)** is the sequence implementing **one machine instruction**; the
**control memory (control store)** holds them all; and the **μPC / control address register**
points at the next one. **Horizontal** microinstructions have one bit per control signal —
wide, fast, highly parallel; **vertical** ones are encoded — narrow and compact but needing a
decoder. **Maurice Wilkes** proposed microprogramming in 1951.
Hardwired control is a circuit that *is* the logic; microprogrammed control is a circuit that *reads* the logic from memory — the same trade-off between speed and flexibility that shows up everywhere in computing.

### Common exam traps & quick MCQ facts
- Hardwired = faster; microprogrammed = more flexible.
- RISC → hardwired; CISC → microprogrammed.
- Microprograms are stored in **control memory** (usually ROM).
- Micro-routine = micro-instructions for one machine instruction.
- Horizontal = 1 bit per signal, no decoder, more parallel, faster.
- Vertical = encoded, log2(N) bits, needs a decoder, slower.
- Speed: hardwired > horizontal > vertical.
- Most popular hardwired design method = **sequence counter**.
- Delay element method uses D flip-flops (one-hot).
- Microprogramming idea = Maurice Wilkes (not from GfG).
- Modern x86 CPUs use a mix: simple instructions hardwired, complex ones via microcode ROM (not from GfG).

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"Difference between hardwired and microprogrammed CU"** → the comparison table plus one line on RISC/CISC.
- **"Define micro-instruction, micro-routine, control memory"** → the terms table.
- **"Horizontal vs vertical microprogramming"** → table + worked example of bits per control word.
- **"Design methods of hardwired control"** → state table, delay element, sequence counter with one line each.

*Source (GfG): Hardwired and Micro-programmed Control Unit — https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-hardwired-vs-micro-programmed-control-unit/ ; Difference Between Hardwired and Microprogrammed Control Unit — https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-hardwired-and-microprogrammed-control-unit/ ; Designing methods of hardwired control unit — https://www.geeksforgeeks.org/designing-methods-of-hardwired-control-unit/*

## Number Systems, Boolean Algebra & Logic Gates (0, 0)

Every microprocessor topic in this bank ultimately rests on binary logic, and Bangladeshi IT exams frequently include a basic digital-logic or number-system question alongside microprocessor questions, making this a very plausible next topic.

### Why a CPU needs binary, Boolean algebra and gates

- A transistor inside a CPU is basically a tiny switch: **ON (1)** or **OFF (0)**. So every number, letter, address and instruction must be stored as a pattern of 0s and 1s — the **binary number system**.
- **Boolean algebra** is the mathematics of those 0s and 1s. It tells us how to combine them with AND, OR and NOT.
- **Logic gates** are the physical circuits that do Boolean algebra. Millions of gates together make an ALU, registers, decoders and finally a whole microprocessor.
- Real-life analogy: binary is the *alphabet*, Boolean algebra is the *grammar*, and logic gates are the *pen* that actually writes.

### Number systems

```
Binary      base 2  : digits 0,1                 e.g. 1010₂ = 10
Octal       base 8  : digits 0-7                 e.g. 12₈ = 10
Decimal     base 10 : digits 0-9                 the everyday system
Hexadecimal base 16 : digits 0-9, A-F             e.g. A₁₆ = 10
```
Conversion between them is a staple exam question — e.g. converting an address like `A534H` (hex) into binary or decimal.

| System | Base (radix) | Digits | Bits per digit | Where used in a microprocessor |
|---|---|---|---|---|
| Binary | 2 | 0, 1 | 1 | Inside every register, bus and gate |
| Octal | 8 | 0–7 | 3 | Older machines, Unix file permissions |
| Decimal | 10 | 0–9 | — | Human input/output, BCD arithmetic (DAA in 8085/8086) |
| Hexadecimal | 16 | 0–9, A–F | 4 | Memory addresses, opcodes, assembly listings (`MOV AX, 3AH`) |

**Positional value formula** (any base `r`):

```
N = d(n-1)·r^(n-1) + ... + d1·r^1 + d0·r^0 + d(-1)·r^(-1) + d(-2)·r^(-2) + ...
d = digit, r = base (radix), the power = position (0 just left of the point)
```

### How to convert — step by step (GfG method)

1. **Decimal → any base r (integer part):** divide by r again and again, write the remainders, read them **bottom to top**.
2. **Decimal → any base r (fraction part):** multiply the fraction by r again and again, write the integer parts, read them **top to bottom**.
3. **Any base r → decimal:** multiply each digit by r^position and add.
4. **Binary ↔ octal:** group bits in **3s** from the binary point.
5. **Binary ↔ hex:** group bits in **4s** from the binary point.
6. **Octal ↔ hex:** go through binary (octal → binary → hex).

#### Worked example 1 — decimal with fraction to binary, octal and hex (GfG)
(10.25)₁₀:
- Binary integer: 10÷2=5 r0, 5÷2=2 r1, 2÷2=1 r0, 1÷2=0 r1 → read upward → **1010**
- Binary fraction: 0.25×2=0.5 (0), 0.5×2=1.0 (1) → **.01** → **(1010.01)₂**
- Octal: 10÷8=1 r2, 1÷8=0 r1 → 12; 0.25×8=2.0 → .2 → **(12.2)₈**
- Hex: 10 = A; 0.25×16=4 → **(A.4)₁₆**

#### Worked example 2 — back to decimal
- (1010.01)₂ = 1×8 + 0×4 + 1×2 + 0×1 + 0×0.5 + 1×0.25 = **10.25**
- (12.2)₈ = 1×8 + 2×1 + 2×(1/8) = 8 + 2 + 0.25 = **10.25**

#### Worked example 3 — grouping shortcuts (GfG)
- (1111011011)₂ → 0011 | 1101 | 1011 → **(3DB)₁₆**
- (111101101)₂ → 111 | 101 | 101 → **(755)₈**
- (3A)₁₆ → 0011 1010 → **(00111010)₂**
- (153)₈ → 001 101 011 → **(001101011)₂**

#### Worked example 4 — a microprocessor-style address
`A534H` → A=1010, 5=0101, 3=0011, 4=0100 → **1010 0101 0011 0100₂**.
Decimal: 10×4096 + 5×256 + 3×16 + 4 = 40960 + 1280 + 48 + 4 = **42292**.

### Signed numbers — 2's complement (how the ALU stores negatives)

- **1's complement:** flip every bit.
- **2's complement:** flip every bit, then add 1. CPUs use this because subtraction becomes addition (A − B = A + 2's complement of B).
- Range of an n-bit 2's-complement number: **−2^(n−1) to +2^(n−1) − 1**. For 8 bits: −128 to +127.

Example: −5 in 8 bits → +5 = 0000 0101 → flip = 1111 1010 → +1 = **1111 1011**.

### Boolean algebra

Boolean algebra works with variables that hold only two values, **0/false** and **1/true**, combined with the operators **AND**, **OR** and **NOT**. It is the mathematics underneath every digital circuit, from a single gate to a whole CPU.

| Law | OR form | AND form |
|---|---|---|
| Identity | A + 0 = A | A · 1 = A |
| Annulment / Domination | A + 1 = 1 | A · 0 = 0 |
| Idempotent | A + A = A | A · A = A |
| Complement | A + A' = 1 | A · A' = 0 |
| Double negation | (A')' = A | — |
| Commutative | A + B = B + A | A · B = B · A |
| Associative | A + (B + C) = (A + B) + C | A·(B·C) = (A·B)·C |
| Distributive | A + BC = (A + B)(A + C) | A(B + C) = AB + AC |
| Absorption | A + AB = A | A(A + B) = A |
| De Morgan | (A + B)' = A'·B' | (A·B)' = A' + B' |

- **Duality principle:** swap + ↔ · and 0 ↔ 1 in any true law and you get another true law.
- **Consensus theorem:** AB + A'C + BC = AB + A'C.

#### Worked example 5 — simplify
F = AB + AB' + A'B
= A(B + B') + A'B  (distributive)
= A·1 + A'B = A + A'B  (complement, identity)
= (A + A')(A + B) = **A + B**  (distributive OR-form)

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

#### Combined truth table (2 inputs)

| A | B | AND | OR | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

Extra GfG notes:
- NOT is also called an **inverter**; it has one input and one output.
- XOR does **modulo-2 addition**; it is used in comparators, parity/error detection and the sum bit of an adder.
- XNOR is also called the **equivalence gate**.

#### Building other gates from NAND only

| Wanted gate | NAND wiring | Number of NAND gates |
|---|---|---|
| NOT | Tie both NAND inputs together: (A·A)' = A' | 1 |
| AND | NAND followed by a NAND-as-NOT | 2 |
| OR | Invert A and B with NANDs, then NAND them: (A'·B')' = A + B | 3 |
| XOR | Standard 4-NAND circuit | 4 |

(Gate counts are standard textbook values — not from GfG.)

![A two-input AND gate with its standard D-shaped symbol, inputs A and B and output A.B, beside its truth table showing output 1 only when both inputs are 1, and the Boolean expression F = x.y](images/logic-gates-gfg.webp)

*A gate takes one or more binary inputs and produces one binary output, and a **truth table lists every possible input combination** — with **n inputs there are 2ⁿ rows**, so the two-input gate shown has 4. **AND** outputs 1 **only when all inputs are 1** (Boolean `A·B`, like multiplication); **OR** outputs 1 when **any** input is 1 (`A+B`); **NOT** inverts (`A'`), and it is the only one-input gate. **NAND** and **NOR** are their negations, and both are **universal gates** — any circuit whatever can be built from NAND alone or NOR alone, which is why chips are mass-produced from them. **XOR** outputs 1 when the inputs **differ**, which makes it the sum bit of a half-adder and the basis of parity checking and simple encryption; **XNOR** outputs 1 when they are **equal**, so it is a comparator. Laws worth having ready: **A + A' = 1**, **A · A' = 0**, **A + 0 = A**, **A · 1 = A**, and **De Morgan's theorems — (A·B)' = A' + B' and (A+B)' = A'·B'** — which are what let you convert any expression into NAND-only or NOR-only form. (Diagram: GeeksforGeeks, "Logic Gates".)*
A logic gate is simply a tiny circuit that turns one or two binary inputs into one binary output according to a fixed rule — and stacking millions of these together builds an entire processor.

### How this connects to the microprocessor

| Microprocessor part | Built from |
|---|---|
| ALU adder | XOR (sum) + AND (carry) gates |
| Register | Flip-flops (made of NAND/NOR gates) |
| Address decoder | AND + NOT gates |
| Flag register (Zero, Parity) | NOR / XOR trees |
| Control unit (hardwired) | Gates + decoders + counters |

### Common exam traps & quick MCQ facts
- Base of hexadecimal = 16; largest hex digit = F (15).
- 1 hex digit = 4 bits (a **nibble**); 1 octal digit = 3 bits.
- Fraction conversion: multiply and read **top to bottom**; integer conversion: divide and read **bottom to top**.
- (FF)₁₆ = 255; (777)₈ = 511; (1111)₂ = 15.
- 8-bit 2's-complement range = −128 to +127.
- NAND and NOR are **universal gates**; XOR/XNOR are not.
- XOR output 1 when inputs differ; XNOR (equivalence) when they match.
- NOT gate = inverter, single input.
- A + 1 = 1 and A · 0 = 0 (annulment / domination law).
- A + AB = A (absorption) — a favourite "simplify" MCQ.
- De Morgan: (A·B)' = A' + B' — "break the bar, change the sign".
- Minimum NAND gates for OR = 3; for NOT = 1.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"Convert (x)₁₀ to binary/octal/hex"** → repeated division (integer) + repeated multiplication (fraction), as in Example 1.
- **"Convert a hex address to binary/decimal"** → 4-bit expansion + positional formula (Example 4).
- **"Find the 2's complement / represent −n"** → flip bits + 1.
- **"Simplify a Boolean expression"** → apply the laws table step by step (Example 5).
- **"Why are NAND/NOR universal?" / "Draw OR using NAND"** → NAND-only table.
- **"Truth table of XOR/XNOR"** → combined truth table.

*Source (GfG): Logic Gate (AND, OR, XOR, NOT, NAND, NOR and XNOR) — https://www.geeksforgeeks.org/digital-logic/logic-gates/ ; Base Conversions for Number System — https://www.geeksforgeeks.org/digital-logic/number-system-and-base-conversions/ ; Boolean Algebra — https://www.geeksforgeeks.org/digital-logic/boolean-algebra/ ; Properties of Boolean Algebra — https://www.geeksforgeeks.org/maths/properties-of-boolean-algebra-practice-questions/*

## Modern Storage Interfaces (SATA, PCIe, NVMe) (0, 0)

This bank already asks heavily about HDD vs SSD and RAID; the *interface* a drive connects through is the natural next layer, and increasingly common in newer exam sets as NVMe SSDs become standard.

### What a storage interface is

- A **storage interface** is the "road" between a drive (HDD/SSD/optical) and the motherboard. It has two parts:
  - a **physical connector + cable/slot** (SATA port, M.2 slot, PCIe slot), and
  - a **protocol** (the "language" of commands — AHCI for SATA, NVMe for PCIe SSDs).
- Analogy: the drive is a car. A fast car (NAND flash SSD) on a narrow village road (SATA) can never use its top speed. Put it on a highway (PCIe + NVMe) and it flies.
- History in one line: **IDE/PATA (1986, parallel) → SATA (2003, serial) → PCIe/NVMe (2010s, multi-lane serial)**.

### IDE / PATA — the older parallel interface (GfG)

**IDE (Integrated Drive Electronics)**, also called PATA (Parallel ATA), was introduced in **1986** for hard disks and CD/DVD drives.
- Sends many bits side-by-side over a **wide 40/80-wire ribbon cable** (parallel).
- Speed only **100–133 MB/s**.
- Cable max about **18 inches**; wide cable blocks airflow.
- Needs **jumpers** (master/slave) to set up; **no hot plugging**.

### SATA (Serial ATA)

The long-standing standard interface for connecting hard disks and older SSDs to the motherboard. Introduced in **2003** to replace IDE (GfG).

```
SATA I   : 150 MB/s
SATA II  : 300 MB/s
SATA III : 600 MB/s   (the common modern version)
```

- **Serial**: sends one bit at a time on a thin 7-pin data cable, but at a much higher clock — so it is faster than parallel IDE.
- Cable up to about **39 inches (1 m)**, narrow → better airflow (GfG).
- **Hot plugging supported** — a drive can be added/removed while the PC runs (GfG).
- **No jumpers**; separate data and power cables (GfG).
- Raw line rates 1.5 / 3 / 6 Gbit/s; after 8b/10b encoding this gives 150 / 300 / 600 MB/s (not from GfG).
- Uses the **AHCI** protocol, designed for spinning disks: 1 command queue, 32 commands deep (not from GfG).

#### IDE vs SATA (GfG table)

| Aspect | IDE (PATA) | SATA |
|---|---|---|
| Full name | Integrated Drive Electronics | Serial Advanced Technology Attachment |
| Year | 1986 | 2003 |
| Transfer | Parallel | Serial |
| Speed | 100–133 MB/s | 150 / 300 / 600 MB/s |
| Hot plug | No | Yes |
| Cable length | Up to 18 in (wide) | Up to 39 in (narrow) |
| Installation | Jumpers needed | No jumpers |
| Airflow | Restricted | Better |

### PCIe (Peripheral Component Interconnect Express)

A high-speed interface built from independent point-to-point serial **lanes** (x1, x4, x8, x16), used for graphics cards, Wi-Fi cards and modern SSDs. GfG also lists an x32 slot type.

```
PCIe 3.0 : ~985 MB/s per lane
PCIe 4.0 : ~1969 MB/s per lane
PCIe 5.0 : ~63 GB/s over 16 lanes
```

- A **lane** = one pair of wires to send + one pair to receive (full duplex).
- Bandwidth adds up: a x4 link has 4 times the bandwidth of x1.
- Each new generation roughly **doubles** the speed and stays **backward/forward compatible** (GfG).

#### PCIe generations (GfG)

| Generation | Year | Transfer rate | Per-lane speed | Encoding | x16 total (GfG table) |
|---|---|---|---|---|---|
| 1.0a | 2003 | 2.5 GT/s | 250 MB/s | 8b/10b | 8 GB/s |
| 2.0 | 2007 | 5 GT/s | 500 MB/s | 8b/10b | 16 GB/s |
| 3.0 | 2010 | 8 GT/s | 984.6 MB/s | 128b/130b | 32 GB/s |
| 4.0 | 2017 (spec work began 2011) | 16 GT/s | 1969 MB/s | 128b/130b | 64 GB/s |
| 5.0 | 2019 | 32 GT/s | ~3.9 GB/s | 128b/130b | 128 GB/s (63 GB/s one direction) |
| 6.0 | announced 2019 | 64 GT/s | ~7.9 GB/s | PAM-4 + FEC | 128 GB/s per direction |

Note: GfG's "x16 total" column counts both directions; per direction it is half (e.g. PCIe 5.0 x16 ≈ 63 GB/s each way). The PCIe 4.0 final-spec year 2017 is not from GfG (GfG gives 2011 as its announcement).

#### Worked example 1 — bandwidth of a link
An NVMe SSD on **PCIe 3.0 x4**: 4 × 985 MB/s ≈ **3,940 MB/s** maximum. That is why many PCIe 3.0 NVMe drives are rated near 3,500 MB/s.

#### Worked example 2 — how much faster than SATA?
Same SSD on PCIe 4.0 x4: 4 × 1969 ≈ **7,876 MB/s**. SATA III ≈ 600 MB/s → 7876 / 600 ≈ **13 times** faster ceiling.

#### Worked example 3 — encoding overhead
8b/10b means 10 bits are sent for every 8 data bits → 20% overhead. 128b/130b sends 130 bits for 128 data bits → only about 1.5% overhead. This is a big reason PCIe 3.0 nearly doubled 2.0 even though GT/s went only from 5 to 8.

### NVMe (Non-Volatile Memory Express)

NVMe is a *protocol* (not a physical connector) designed specifically for flash storage, running over a PCIe link to unlock far higher speeds than SATA was ever designed for.

```
SATA SSD  : limited by the SATA interface to ~600 MB/s
NVMe SSD  : runs over PCIe, reaching 3,000+ MB/s — several times faster
```

- GfG: NVMe SSDs "work with PCIe to achieve speeds over 3000 MB/s, making them perfect for gamers and high-performance tasks"; many come with **heatsinks** to prevent overheating.
- Up to **64K queues × 64K commands each**, versus AHCI's 1 queue × 32 commands — perfect for many-core CPUs (not from GfG).
- Talks to the CPU directly over PCIe lanes, so **latency is much lower** (not from GfG).

### Form factors vs interfaces (do not mix them up)

| Name | What it is | Notes (not from GfG) |
|---|---|---|
| 2.5-inch / 3.5-inch | Drive size (form factor) | Usually SATA |
| mSATA | Small SATA card | Older laptops, SATA speed |
| **M.2** | Small card slot (form factor) | Can carry **SATA or PCIe/NVMe** — check the "key" (B or M) |
| U.2 | 2.5-inch drive with PCIe | Servers |
| PCIe add-in card | Plugs into a full PCIe slot | Workstations |

Exam trap: **"M.2" does not mean NVMe.** An M.2 SATA SSD is still capped at ~600 MB/s.

| Point | SATA | PCIe / NVMe |
|---|---|---|
| Max realistic speed | ~600 MB/s | 3,000+ MB/s (NVMe) |
| Connector | SATA cable | M.2 slot / PCIe slot |
| Designed for | Spinning disks originally | Flash memory specifically |
| Latency | Higher | Much lower |
| Protocol | AHCI (not from GfG) | NVMe |
| Cost | Cheaper | Slightly costlier |
| Heat | Low | Can need a heatsink |

| | **SATA** | **NVMe over PCIe** |
|---|---|---|
| Peak throughput | **6 Gbps ≈ 600 MB/s** | **PCIe 3.0 x4 ≈ 3,500 MB/s**; 4.0 x4 ≈ 7,000; 5.0 x4 ≈ 14,000 |
| Protocol | **AHCI**, designed for **spinning disks** | **NVMe**, designed for **flash** |
| Command queues | **1 queue, 32 commands** | **65,535 queues × 65,535 commands** |
| Latency | higher | **far lower** |
| Connector | SATA cable, or **M.2 (SATA keying)** | **M.2 (PCIe keying)**, U.2, or an add-in card |

**The point that is actually examined:** the jump from SATA to NVMe is **not a faster cable
— it is a different protocol**. **AHCI was written for mechanical drives**, where the queue
depth hardly mattered because the head could only be in one place anyway. Flash can serve
thousands of requests at once, and AHCI's single 32-command queue became the bottleneck.
**NVMe was designed for flash from the start** and talks **straight over PCIe lanes to the
CPU**, removing the storage controller from the path entirely.

**The M.2 trap** is worth knowing: **M.2 is only a physical slot shape, not a speed**. An M.2
drive may be **SATA** (600 MB/s) or **NVMe** (3,000+ MB/s), and they look nearly identical —
the difference is the **key notch** and what the motherboard slot is wired to. Buying "an M.2
SSD" guarantees nothing about its speed.
The drive's own NAND flash may be identical — it is the interface underneath that decides whether that speed can actually reach the rest of the computer.

### Advantages and disadvantages

| Interface | Advantages | Disadvantages |
|---|---|---|
| IDE | Simple, legacy support | Slow, bulky cable, jumpers, no hot-plug |
| SATA | Cheap, hot-plug, thin cable, universal | Capped at 600 MB/s, AHCI overhead |
| PCIe/NVMe | Huge bandwidth, low latency, parallel queues | Costlier, heat, uses CPU PCIe lanes |

Applications: SATA → bulk HDD storage, budget SSDs, optical drives. NVMe → OS/boot drives, gaming, video editing, databases, servers.

### Common exam traps & quick MCQ facts
- SATA = **Serial** Advanced Technology Attachment; IDE = Integrated Drive Electronics (parallel).
- IDE: 1986; SATA: 2003 (GfG).
- SATA III max = **600 MB/s** (6 Gbit/s).
- SATA supports **hot plugging**; IDE does not.
- PCIe = Peripheral Component Interconnect **Express**; lanes x1, x4, x8, x16 (GfG also lists x32).
- PCIe speed doubles each generation; 3.0 = 8 GT/s, 4.0 = 16 GT/s, 5.0 = 32 GT/s.
- PCIe 1.0/2.0 use 8b/10b; 3.0 onward use 128b/130b; 6.0 uses PAM-4 with FEC.
- NVMe is a **protocol**, not a connector; it runs over **PCIe**.
- NVMe SSDs exceed **3000 MB/s** (GfG).
- M.2 is a **form factor** — it can be SATA or NVMe.
- AHCI = protocol used by SATA (not from GfG).

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"Difference between IDE and SATA"** → the GfG IDE vs SATA table (parallel/serial, speed, hot plug, jumpers).
- **"What is NVMe? Why is it faster than SATA?"** → protocol over PCIe, more lanes, more queues, lower latency; SATA capped at 600 MB/s.
- **"Full form of PCIe/SATA/NVMe"** → quick facts.
- **"Bandwidth of a PCIe 3.0 x4 slot"** → lanes × per-lane speed (Worked example 1).
- **"Is every M.2 drive NVMe?"** → No; form factor vs protocol table.

*Source (GfG): What is PCIe(Peripheral Component Interconnect express)? — https://www.geeksforgeeks.org/computer-networks/what-is-pcieperipheral-component-interconnect-express/ ; Difference between IDE and SATA — https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-ide-and-sata/ ; Introduction to Solid-State Drive (SSD) — https://www.geeksforgeeks.org/computer-organization-architecture/introduction-to-solid-state-drive-ssd/*

## ARM Architecture & Mobile/Embedded Processors (0, 0)

Since this bank's RISC vs CISC and microcontroller topics both mention ARM as the leading real-world RISC example, a dedicated ARM question is a very plausible next step, especially given how dominant ARM has become in phones and now laptops.

### What ARM is

**ARM (Advanced RISC Machine)** is a RISC processor design, first built in the 1980s, now licensed to many companies (Apple, Qualcomm, Samsung) rather than manufactured by one.

- Simple meaning: ARM is a **design (blueprint) for a CPU** that uses few, simple instructions so it can run fast while using very little battery.
- ARM Holdings does **not** usually make chips. It **licenses** the design; other companies build chips from it (Apple A/M-series, Qualcomm Snapdragon, Samsung Exynos, MediaTek).
- Analogy: ARM sells the *recipe*; Apple, Qualcomm and Samsung *cook* their own dishes from it.

### History (GfG)

| Year | Event |
|---|---|
| 1978 | Work starts around Cambridge (Acorn) |
| 1985 | First commercial ARM processor made by **Acorn Computers** |
| 1990 | ARM becomes popular (ARM Ltd formed) |
| 2003 | **Thumb-2** technology introduced |
| 2007 | ARM in **more than 98% of mobile phones** |
| 2020–21 | Apple M1 laptops; **Fugaku** (ARM-based) is the world's fastest supercomputer (as of 2021) |

Original name was "Acorn RISC Machine"; it later became "Advanced RISC Machine" (not from GfG).

### Core architecture features (GfG)

```
Small, uniform instruction set (~25 basic instruction types)
Fixed-length instructions, mostly one cycle each
Large general-purpose register set
Conditional execution built into most instructions
Multiple simple addressing modes
```

- **16-bit/32-bit** system (classic ARM); modern ARMv8/ARMv9 are 64-bit (AArch64) (not from GfG).
- **Register-based operations**: most work happens in registers, not memory.
- **Load/store architecture**: only LDR/STR touch memory; ADD, SUB etc. use registers only (standard RISC idea, not from GfG).
- **Conditional execution**: "every instruction has its own conditions" — e.g. `ADDEQ` runs only if the Zero flag is set. This avoids many branches.
- Classic ARM: **26-bit address** → direct access to **64 MB** of memory (2^26 = 64 MB).
- **Single-cycle execution**, CPI ≈ 1 thanks to fixed-length instructions and pipelining.
- **Stack** is handled manually by the programmer (no dedicated PUSH-only hardware in the original design).
- **MMU** for virtual memory and **MPU** for memory protection/security; **tightly coupled memory** for low latency.
- Multi-core: single-core up to **octa-core** System-on-Chip (SoC).

#### Registers (classic 32-bit ARM, not from GfG)

| Register | Role |
|---|---|
| R0–R12 | General purpose |
| R13 (SP) | Stack pointer |
| R14 (LR) | Link register — return address of a function call |
| R15 (PC) | Program counter |
| CPSR | Current Program Status Register (N, Z, C, V flags + mode bits) |

### Thumb and Thumb-2 (GfG)

- **Thumb** = a compressed **16-bit** version of common ARM instructions → smaller programs (better **code density**), useful when memory is tiny.
- **Thumb-2 (2003)** mixes 16-bit and 32-bit instructions → variable-length set with both good density and good speed.

### ARM pipeline (GfG)

| Core | Stages | Stage names |
|---|---|---|
| ARM7 | 3 | Fetch → Decode → Execute |
| ARM9 | 5 | Fetch → Decode → ALU → LS1 (memory) → LS2 (write) |
| ARM10 | 6 | ARM9 stages + an **Issue** stage (checks if the instruction is ready) |

#### Worked example 1 — pipeline time
Run 100 instructions on a k-stage pipeline, 1 cycle per stage, no stalls:
- ARM7 (k = 3): cycles = k + (n − 1) = 3 + 99 = **102** cycles.
- ARM9 (k = 5): 5 + 99 = **104** cycles, but each cycle is shorter, so the clock can be faster.
- Without pipelining on ARM7: 3 × 100 = 300 cycles → speed-up ≈ 300 / 102 ≈ **2.94**.

#### Worked example 2 — addressable memory
26-bit address bus → 2^26 bytes = 67,108,864 bytes = **64 MB**. A 32-bit address → 2^32 = **4 GB**.

#### Worked example 3 — conditional execution (pseudocode)
```
CMP   R0, R1      ; compare R0 and R1, sets flags
MOVGT R2, R0      ; if R0 > R1 then R2 = R0
MOVLE R2, R1      ; else R2 = R1
```
- Line 1 sets the flags. Lines 2–3 run only if their condition matches.
- Result: R2 = max(R0, R1) **without any branch**, so the pipeline is never flushed.

### ARM processor families (GfG)

| Family | Target | Example use |
|---|---|---|
| Cortex-**A** | Application processors | Smartphones, tablets |
| Cortex-**R** | Real-time | Automotive, robotics, disk controllers |
| Cortex-**M** | Microcontrollers, low power | IoT sensors, wearables, appliances |
| Neoverse | Infrastructure / cloud | Data-centre servers |
| Apple Silicon | Custom ARM | M1, M2 Macs |

Memory trick: **A**pplication, **R**eal-time, **M**icrocontroller.

### Why ARM dominates mobile and embedded devices

| Point | Why it matters |
|---|---|
| Low power consumption | Longer battery life — critical for phones, wearables |
| Small chip size | Fits in compact devices |
| Simple, efficient pipeline | High performance per watt |
| Licensable design | Many companies can build their own ARM-based chips |

- Applications: smartphones, tablets, routers, gaming consoles, set-top boxes, and — via Apple's M-series — modern laptops.
- GfG list also includes: portable media players, camcorders, PDAs, digital cameras, GPS units, televisions, hard drives.
- Limitation: ARM chips are not directly compatible with x86 Windows software, so some older desktop programs need translation/emulation to run on ARM.

### ARM vs x86

| Aspect | ARM | x86 (Intel/AMD) |
|---|---|---|
| Design type | RISC | CISC |
| Instruction length | Fixed (Thumb: 16/32) | Variable (1–15 bytes, not from GfG) |
| Power | Lower | Higher |
| Performance per watt | Higher | Lower |
| Peak performance | Generally lower than top x86 (GfG) | Higher at the top end |
| Business model | Licensed design | Intel/AMD build their own chips |
| Main use | Mobile, embedded, now laptops/servers | Desktops, laptops, servers |

Note: GfG's table says ARM has "fewer registers"; most textbooks say ARM has *more* general-purpose registers (16 in 32-bit ARM, 31 in AArch64) than classic 32-bit x86 (8). In an exam, say ARM has a **large general-purpose register set** (GfG's own feature list) — (verify against your syllabus).

### Advantages and disadvantages (GfG)

| Advantages | Disadvantages |
|---|---|
| Low cost, cheap licensing | Not compatible with x86 (Windows legacy apps) |
| Low power, long battery life | Lower clock frequency / memory bandwidth in small cores |
| High performance per watt | Debugging can be hard |
| Compact, scalable (sensor → supercomputer) | Performance depends a lot on the programmer/compiler |
| Huge ecosystem support | Less efficient scheduling for very complex tasks |

| | **ARM** | **x86 (Intel / AMD)** |
|---|---|---|
| Instruction set | **RISC** — simple, fixed-length, load/store | **CISC** — complex, variable-length |
| Power draw | **very low** — milliwatts to a few watts | tens to over a hundred watts |
| Performance per watt | **excellent** | lower |
| Business model | **ARM Holdings licenses the design**; Apple, Qualcomm, Samsung build their own chips | Intel and AMD **design and manufacture** their own |
| Dominates | **phones, tablets, embedded, IoT**, and increasingly **laptops and servers** | desktops, traditional laptops, servers |
| Examples | **Apple M-series and A-series, Qualcomm Snapdragon, ARM Cortex (A / R / M)**, Raspberry Pi | Core i3/i5/i7/i9, Ryzen, Xeon |

**Why ARM won mobile** follows directly from the RISC row: **simple fixed-length instructions
need far fewer transistors to decode**, so the chip is smaller, cooler and cheaper — and on a
battery, **performance per watt matters more than peak performance**. x86's decoder alone
costs power that a phone cannot spare.

**Why it is now moving up-market:** Apple's **M-series** showed that the same efficiency
advantage scales to laptops and desktops, and the same reasoning applies in data centres,
where **electricity and cooling are the dominant cost** — hence ARM server chips such as AWS
Graviton. The **Cortex families** are worth distinguishing: **Cortex-A** for applications
(phones, laptops), **Cortex-R** for real-time, **Cortex-M** for microcontrollers.

The historical note sometimes asked: **ARM originally stood for Acorn RISC Machine**, later
Advanced RISC Machines, and the company **sells designs rather than chips** — which is why
ARM processors are made by dozens of different manufacturers.
The same simple, power-efficient core design scales from a tiny embedded sensor all the way up to a full laptop CPU.

### Common exam traps & quick MCQ facts
- ARM = **Advanced RISC Machine** (originally Acorn RISC Machine).
- First commercial ARM: **1985, Acorn Computers**.
- ARM is **RISC**; x86 is **CISC**.
- ~**25** basic instruction types (GfG).
- Classic ARM address range: 26-bit → **64 MB**.
- ARM7 = 3-stage, ARM9 = 5-stage, ARM10 = 6-stage pipeline.
- **Thumb** = 16-bit compressed instructions; **Thumb-2** (2003) = 16 + 32-bit mix.
- Cortex-M = microcontrollers; Cortex-A = smartphones; Cortex-R = real-time.
- ARM licenses designs; it does not mainly manufacture chips.
- By 2007 ARM was in >98% of mobile phones.
- Fugaku (ARM-based) — fastest supercomputer as of 2021.
- R15 = PC, R14 = Link Register, R13 = SP (not from GfG).

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"What is ARM? Write its features"** → definition + feature bullets (RISC, load/store, conditional execution, Thumb, pipeline).
- **"Why is ARM used in mobile phones?"** → low power, performance per watt, small size, licensing table.
- **"ARM vs x86 / RISC vs CISC"** → comparison table.
- **"Pipeline stages of ARM7/ARM9"** → pipeline table + worked example 1.
- **"Full form / Cortex series"** → quick facts and family table.

*Source (GfG): Advanced RISC Machine (ARM) Processor — https://www.geeksforgeeks.org/computer-organization-architecture/advanced-risc-machine-arm-processor/ ; ARM processor and its Features — https://www.geeksforgeeks.org/computer-organization-architecture/arm-processor-and-its-features/ ; Pipelining in ARM — https://www.geeksforgeeks.org/digital-logic/pipelining-in-arm/*

## Virtual Memory, Paging & Segmentation (0, 0)

Virtual memory is already touched on in this bank's Memory Hierarchy topic; exams sometimes go one level deeper into *how* it is implemented, making paging and segmentation a plausible dedicated question.

### What virtual memory is

- **Simple idea:** virtual memory lets the OS give every program "the appearance of a large, continuous block of memory … even if the physical memory (RAM) is limited" (GfG).
- The program uses **virtual (logical) addresses**. The **MMU (Memory Management Unit)** converts them into **physical addresses** in RAM at run time.
- Parts of the program that do not fit in RAM wait on disk (swap file / page file) and are brought in only when needed.
- Analogy: a library reading room (RAM) has few seats; the store room (disk) holds all the books. You only bring to your desk the pages you are reading now.
- Two main ways to implement it: **paging** (fixed-size blocks) and **segmentation** (variable-size blocks).

### Paging

Memory is divided into small, **fixed-size** blocks called **pages** (in RAM, "frames"). A **page table** maps each virtual page to its physical frame.

```
Virtual address = Page Number + Offset

Page table:  Page 0 -> Frame 5
             Page 1 -> Frame 2
             Page 2 -> (on disk, not in RAM right now)
```
When a program accesses a page not currently in RAM, a **page fault** occurs, and the OS loads that page in from disk (**demand paging**) — swapping out a less-used page if RAM is full.

#### Paging terms (GfG)

| Term | Meaning |
|---|---|
| Page | Fixed-size block of **logical** memory |
| Frame | Fixed-size block of **physical** memory (same size as a page) |
| Page table | One per process; maps page number → frame number |
| PTE (page table entry) | Frame number + status bits (valid, dirty, protection…) |
| Page number (p) | High bits of the logical address — index into page table |
| Offset (d) | Low bits — position inside the page; copied unchanged |
| Logical address space | All addresses a process can generate |
| Physical address space | All RAM addresses |

#### How address translation works (step by step)

1. CPU generates a logical address and splits it into **page number p** and **offset d**.
2. The MMU looks up p in the **TLB**; if missing, in the **page table** in RAM.
3. It gets the **frame number f**.
4. Physical address = **f joined with d** (GfG: (Frame Number << offset bits) + offset).
5. If the PTE says "not in memory" → **page fault** → OS loads the page from disk, updates the table, restarts the instruction.

#### Key formulas

```
Offset bits      d = log2(page size)
Page number bits p = logical address bits - d
Number of pages     = logical address space / page size
Number of frames    = physical memory size / frame size
Page table size     = number of pages x PTE size
```

#### Worked example 1 — address split (GfG)
Logical address = 13 bits (8K words), physical = 12 bits (4K words), page size = 1K words.
- Offset bits = log2(1K) = **10**.
- Pages = 8K / 1K = **8** → page-number bits = 3.
- Frames = 4K / 1K = **4** → frame-number bits = 2.
- Logical address = 3 + 10 bits; physical address = 2 + 10 bits.

#### Worked example 2 — page table size
32-bit logical address, 4 KB pages, 4-byte PTE.
- Offset = log2(4096) = 12 bits → page number = 20 bits → 2^20 ≈ **1 million pages** (GfG mentions this exact case).
- Page table size = 2^20 × 4 B = **4 MB per process** — too big for registers, so it stays in RAM.

#### Worked example 3 — translate an address
Page size 1 KB (1024). Logical address 2100. Page table: page 2 → frame 5.
- p = 2100 / 1024 = 2, d = 2100 mod 1024 = 52.
- Physical = 5 × 1024 + 52 = **5172**.

### TLB (Translation Lookaside Buffer)

Because looking up the page table in memory on *every* access would be slow, the **TLB** is a small, fast cache inside the CPU that stores the most recently used virtual-to-physical translations, avoiding a full page-table walk most of the time.

- Without TLB every data access needs **2 memory accesses** (page table + data) → EMAT = 2m (GfG).
- TLB is an **associative** memory: it compares the page number with all entries at the same time.
- **TLB hit:** frame number found instantly. **TLB miss:** go to the page table in RAM, then put the new entry into the TLB (replace one using FIFO/LRU if full).

```
EMAT (with TLB) = h(c + m) + (1 - h)(c + 2m)
h = TLB hit ratio, c = TLB access time, m = main memory access time
```

#### Worked example 4 — EMAT
c = 20 ns, m = 100 ns, h = 0.80.
- Hit: 20 + 100 = 120 ns. Miss: 20 + 200 = 220 ns.
- EMAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = **140 ns** (vs 200 ns without TLB).
- If h = 0.98: 0.98 × 120 + 0.02 × 220 = 117.6 + 4.4 = **122 ns**.

#### Worked example 5 — with page faults (GfG formula)
```
Effective access time = p x s + (1 - p) x m
p = page fault rate, s = page fault service time, m = memory access time
```
m = 100 ns, s = 8 ms = 8,000,000 ns, p = 0.001:
EAT = 0.001 × 8,000,000 + 0.999 × 100 = 8000 + 99.9 ≈ **8,100 ns** — even 1 fault in 1000 makes memory 80 times slower. This is why too many page faults (**thrashing**) kill performance.

### Segmentation

Memory is divided into **variable-size** logical **segments** — code, data, stack — each matching a natural part of the program, addressed by a **base** and a **limit**.

```
Segment table: Code segment  -> base 1000H, limit 500H
               Data segment  -> base 2000H, limit 300H
```

- Logical address = **(segment number, offset)**.
- Check: if offset < limit → physical = base + offset; else → **trap (segmentation fault)**.

#### Worked example 6 — segment translation
Data segment base 2000H, limit 300H. Offset 0120H → 0120H < 300H → physical = 2000H + 0120H = **2120H**. Offset 0350H → greater than limit → **segmentation fault**.

The 8086 uses a related idea: physical address = segment × 10H + offset (e.g. 2000H:0120H → 20120H), covered in the 8086 topic.

### Paging vs segmentation (GfG table + basics)

| Point | Paging | Segmentation |
|---|---|---|
| Block size | Fixed | Variable |
| Size decided by | Hardware | User / programmer (compiler) |
| Managed by | OS | Compiler + OS |
| Matches program structure | No | Yes (code/data/stack) |
| Address | Page number + offset | Segment number + offset |
| Table | Page table | Segment table (base, limit) |
| Fragmentation risk | Internal (wasted space inside a page) | External (gaps between segments) |
| Speed | Faster | Slower |
| Visible to programmer | No | Yes |
| Sharing / protection | Harder | Easier |
| Simplicity | Simpler to manage | More natural to the programmer |

Modern systems often **combine** both (segmented paging) (GfG).

![Virtual memory: a long column of virtual memory pages 0 to v maps through a memory map to a much shorter column of physical memory frames, with arrows also running to and from a disk cylinder holding the pages that are not resident in RAM](images/virtual-memory-gfg.webp)

*The picture shows the illusion and how it is maintained. The left column is the process's **virtual address space** — large, contiguous and **private to that process**. The right-hand cylinder is the **disk**. In between, **physical memory is far smaller**, and the **memory map (page table)** records, for each virtual page, either the **frame** it currently occupies or the fact that it is still on disk. So a program can be **larger than the installed RAM**, and every process can believe it owns the whole address space. The mechanics: memory is cut into fixed-size **pages** (virtual side) and equal-sized **frames** (physical side) — typically **4 KB** — and the **MMU** translates every address the CPU issues. If the page is not resident, the MMU raises a **page fault**, the OS fetches the page from disk, evicts another if necessary (by **FIFO, LRU or Optimal**) and restarts the instruction. Because walking the page table would itself cost memory accesses, the MMU caches recent translations in the **TLB (Translation Lookaside Buffer)**; a **TLB hit** needs one memory access, a **TLB miss** needs the page-table walk as well. The failure mode to name is **thrashing** — so little RAM per process that the system spends its time paging instead of executing. **Paging splits memory into equal-sized blocks and suffers internal fragmentation; segmentation splits it into variable-sized logical units (code, stack, data) and suffers external fragmentation.** (Diagram: GeeksforGeeks, "Virtual Memory in Operating System".)*
The MMU's whole job is to make this translation invisible to the running program, which only ever sees its own clean virtual address space.

### Virtual vs physical memory (GfG)

| Aspect | Virtual memory | Physical memory (RAM) |
|---|---|---|
| Speed | Slower (disk involved) | Faster |
| Capacity | Larger | Smaller |
| Cost | Lower | Higher |
| Access | Indirect (paging/swapping) | Direct |

### Advantages and disadvantages (GfG)

| Advantages | Disadvantages |
|---|---|
| Run programs bigger than RAM | Slower when pages move between RAM and disk |
| More programs at once (multiprogramming) | More complex OS |
| Process isolation → security | Needs extra hardware (MMU, TLB) |
| No need for contiguous memory; less external fragmentation | Thrashing if RAM is far too small |

### Common exam traps & quick MCQ facts
- MMU translates virtual → physical addresses.
- Page and frame are the **same size**.
- Paging → **internal** fragmentation; segmentation → **external** fragmentation.
- TLB is an **associative** cache of page-table entries.
- Without TLB: EMAT = **2m**.
- Page fault = page not in RAM; it is handled by the **OS**.
- Demand paging = load a page only when it is first used.
- Thrashing = CPU spends more time swapping pages than running.
- Offset bits = log2(page size); 4 KB page → 12 offset bits.
- Segment table entry = **base + limit**.
- Page replacement policies: FIFO, LRU, Optimal (also MFU for TLB).

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"What is virtual memory / why needed?"** → definition + MMU + advantages table.
- **"Paging vs segmentation"** → comparison table with fragmentation row.
- **"Find number of pages / offset bits / page-table size"** → formulas + Examples 1–2.
- **"Effective memory access time with TLB"** → EMAT formula + Example 4.
- **"What is a page fault / thrashing?"** → step 5 of translation + Example 5.
- **"Translate a logical address"** → Example 3 (paging) or Example 6 (segmentation).

*Source (GfG): Virtual Memory in Operating System — https://www.geeksforgeeks.org/operating-systems/virtual-memory-in-operating-system/ ; Paging in Operating System — https://www.geeksforgeeks.org/paging-in-operating-system/ ; Translation Lookaside Buffer (TLB) in Paging — https://www.geeksforgeeks.org/operating-systems/translation-lookaside-buffer-tlb-in-paging/ ; Difference Between Paging and Segmentation — https://www.geeksforgeeks.org/operating-systems/difference-between-paging-and-segmentation/*

## Power Management & Dynamic Voltage-Frequency Scaling (0, 0)

With multi-core, hyper-threading and processor generations already in this bank, a question on how CPUs manage heat and battery life (turbo boost, throttling) is a plausible practical extension.

### Why power management exists

- Every time a transistor switches 0 → 1 or 1 → 0 it charges a tiny capacitor and burns energy. Billions of transistors switching billions of times per second = **heat** and **battery drain**.
- A CPU therefore must balance three things: **speed**, **power (battery)** and **temperature**.
- Analogy: a car engine. Driving at top speed all the time burns fuel and overheats the engine; a good driver speeds up only when needed. DVFS is that "good driver" inside the CPU.
- GfG names two performance goals: **CPU response time** (important for personal computers) and **throughput** (important for servers).

### The trade-off

```
Performance is roughly proportional to Clock Frequency
Power consumption is roughly proportional to Clock Frequency (and to Voltage²)
```
Running faster needs a higher voltage to stay stable, which raises heat sharply — so a processor cannot simply run at maximum speed forever without overheating.

### Types of power a chip uses (GfG – Power Management in VLSI)

| Type | When it happens | Cause |
|---|---|---|
| **Dynamic (switching) power** | While gates switch | Charging/discharging capacitances |
| **Short-circuit power** | During a transition | PMOS and NMOS both briefly ON → direct path from supply to ground |
| **Static (leakage) power** | Even when idle | Sub-threshold leakage, gate-oxide leakage, junction leakage |

Leakage grows as transistors shrink, so in modern small-node chips it is a major part of standby power.

### The dynamic power formula

```
P_dynamic = α · C · V² · f
α = switching activity factor (fraction of gates switching each cycle)
C = total capacitance being charged/discharged
V = supply voltage (Vdd)
f = clock frequency
```

Because power depends on **V squared**, lowering voltage is the most effective way to save power (GfG).

#### Worked example 1 — lowering only frequency
A core uses 40 W. Frequency is cut by half, voltage unchanged.
P_new = 40 × (1/2) = **20 W** (power halves, speed also roughly halves → energy per task is about the same).

#### Worked example 2 — lowering voltage and frequency together (true DVFS)
Same 40 W core. Frequency × 0.5 and voltage × 0.8.
P_new = 40 × 0.8² × 0.5 = 40 × 0.64 × 0.5 = **12.8 W**. Power drops by about 68%, while speed drops only 50% → real energy saving.

#### Worked example 3 — why two slow cores beat one fast core (GfG "duplication and parallelism")
One core at f, V uses P. Two cores at f/2 can do the same work in the same time. If f/2 allows V × 0.7:
each core uses P × 0.49 × 0.5 = 0.245P → two cores = **0.49P**, about half the power for the same throughput. This is the main reason chips went **multi-core** instead of higher GHz.

### Dynamic Voltage and Frequency Scaling (DVFS)

DVFS continuously adjusts both the clock frequency *and* the supply voltage at runtime, based on the current workload, to balance speed against power and heat.

```
Heavy workload  -> raise frequency/voltage -> more performance, more heat
Light/idle load -> lower frequency/voltage -> power saved, less heat
```

How it works, step by step:
1. The OS or firmware measures the load (CPU utilisation, temperature).
2. A **governor** (policy) picks a target performance state (P-state).
3. When going **up**: raise voltage **first**, then raise frequency (so the circuit stays stable).
4. When going **down**: lower frequency first, then lower voltage.
5. Repeat many times per second.
(Steps 3–4 ordering is standard practice — not from GfG.)

- **DFS** = change only frequency. **DVS** = change only voltage. **DVFS** = both together.

Common scaling strategies (Linux **governors**, GfG):
```
Performance mode  : locked at maximum frequency — fastest, most power-hungry
Powersave mode     : locked at minimum frequency — slowest, most efficient
Conservative mode   : frequency rises gradually only as load actually increases
```
Other Linux governors: *ondemand* (jumps straight to max under load) and *schedutil* (uses scheduler data) (not from GfG).

### Other power-saving techniques (GfG)

| Technique | What it does | Saves |
|---|---|---|
| **Clock gating** | Stops the clock to idle blocks so their flip-flops stop switching | Dynamic power |
| **Power gating** | Sleep transistors cut the power supply to idle blocks completely | Dynamic + leakage power (needs wake-up time, state retention) |
| **DVFS** | Lower V and f when load is light | Dynamic power (V² effect) |
| **Multi-threshold CMOS (MTCMOS)** | High-Vt (low-leak) transistors on non-critical paths, low-Vt where speed matters | Leakage |
| **Body biasing** | Change substrate voltage: forward bias = faster, reverse bias = less leakage | Leakage |
| **Low-power cell libraries** | Cells with lower capacitance and leakage | Both |
| **Parallelism** | Many slow cores instead of one fast core | Dynamic power |

#### CPU sleep states (not from GfG)

| State | Meaning |
|---|---|
| C0 | Active, executing instructions |
| C1 | Halt — clock stopped, quick wake |
| C3 / C6 | Deeper sleep — caches flushed / core power gated, slower wake |
| P-states | Different voltage–frequency levels while active (P0 = fastest) |

### Real-world versions

```
Intel Turbo Boost / Speed Step  : raises clock above base speed briefly, if
                                    there is thermal/power headroom
AMD PowerNow! / Cool'n'Quiet    : AMD's equivalent power-saving technologies
Thermal throttling               : the CPU automatically LOWERS its clock if
                                    it gets too hot, to protect itself
```
This is exactly why a laptop can feel fast for a short burst of heavy work, then noticeably slow down if that heavy work continues for a long time — the chip is protecting itself from overheating.

- Phones also use **big.LITTLE / hybrid cores** (fast big cores + efficient small cores); Intel 12th gen onward uses P-cores + E-cores (not from GfG).
- **ACPI** (Advanced Configuration and Power Interface) is the standard that lets the OS control these states (not from GfG).

**The formula the whole technique rests on:**

> **P ≈ C × V² × f**  — dynamic power is proportional to **capacitance × voltage squared
> × frequency**

| Change | Effect on power |
|---|---|
| Halve the **frequency** | power roughly **halves** (linear) |
| Halve the **voltage** | power drops to about **a quarter** (**squared**) |
| Halve **both together** | power drops to about **one eighth** |

**That squared term is the entire point of DVFS.** Frequency alone buys a linear saving, but
a lower clock also permits a lower voltage — and because voltage enters squared, dropping
both gives a **cubic** improvement. So when the CPU is idle or lightly loaded, the governor
**lowers voltage and frequency together**; under load it raises both.

| Mechanism | What it does |
|---|---|
| **DVFS** | continuously scales **voltage and frequency** to the current workload |
| **Turbo Boost / Precision Boost** | the **opposite direction** — runs *above* base clock while thermal and power headroom allow |
| **C-states** | progressively **shut down an idle core** (clocks, then caches, then power) |
| **P-states** | the **performance levels** DVFS selects between while the core is active |
| **Clock gating / power gating** | stop the clock to, or cut power from, unused blocks |
| **big.LITTLE** | pair **fast power-hungry cores with slow efficient ones** and migrate work between them (ARM; Intel's P-cores and E-cores) |

**Why it matters beyond battery life:** power becomes **heat**, heat forces **thermal
throttling**, and in a data centre the electricity bill and the cooling bill are the dominant
running costs — which is why **performance per watt**, not raw clock speed, is the figure
modern chips are designed around.
DVFS is the processor constantly re-answering one question: how much speed does this exact moment actually need?

### Why too much heat is dangerous (GfG reliability list)
- **Electromigration** — metal atoms drift, creating gaps in wires.
- **Hot-carrier degradation** — strong electric fields damage transistors.
- **IR drop / supply noise** — voltage dips cause timing errors.
- **Thermal runaway** — heat raises leakage, leakage raises heat, loop destroys the chip.

### Advantages and disadvantages of DVFS

| Advantages | Disadvantages |
|---|---|
| Longer battery life | Lower peak performance in power-save modes |
| Less heat, quieter fans | Switching between states takes time (latency) |
| Longer chip life (less thermal stress) | Needs extra hardware (voltage regulators, PLL) and software policy |
| Lower electricity cost in data centres | Wrong policy can make the system feel laggy |

### Common exam traps & quick MCQ facts
- Dynamic power **P = αCV²f** — voltage is squared.
- Halving V alone cuts dynamic power to **one quarter**.
- DVFS = Dynamic Voltage **and** Frequency Scaling.
- Clock gating saves **dynamic** power; power gating saves **leakage** too.
- Performance governor = max frequency; Powersave = min frequency; Conservative = gradual rise.
- Turbo Boost = Intel; PowerNow!/Cool'n'Quiet = AMD.
- Thermal throttling **lowers** clock when the CPU is too hot.
- Static power = leakage power — exists even when idle.
- Short-circuit power appears when PMOS and NMOS conduct together during switching.
- Multi-core at lower clock is more power-efficient than one high-clock core.

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"What is DVFS? Why is it used?"** → definition + workload box + advantages table.
- **"Calculate new power if V/f change"** → P ∝ V²f, Worked examples 1–2.
- **"Clock gating vs power gating"** → techniques table.
- **"Why did CPUs move to multi-core instead of higher GHz?"** → Worked example 3 (V² effect + heat).
- **"What is thermal throttling / Turbo Boost?"** → real-world versions box.

*Source (GfG): Dynamic Frequency Scaling and Dynamic Voltage Scaling — https://www.geeksforgeeks.org/dynamic-frequency-scaling-and-dynamic-voltage-scaling/ ; Power Management in VLSI — https://www.geeksforgeeks.org/electronics-engineering/power-management-in-vlsi/*

## Quantum Computing Architecture Basics (0, 0)

As a forward-looking, increasingly popular exam topic in Bangladeshi IT recruitment (often appearing as a general-knowledge-style question), a basic quantum-computing question is a plausible addition once classical processor architecture is well covered.

### What quantum computing is

- **Simple idea:** a quantum computer uses the rules of quantum physics — **superposition** and **entanglement** — to process information in ways a normal computer cannot.
- A classical CPU with 4 bits can hold one of 16 combinations at a time and "calculates one at a time each combination" (GfG). A quantum computer with 4 qubits can hold a superposition of all 16 at once.
- It is **not** a faster replacement for your laptop. It is a special co-processor that is much faster only for certain problem types (factoring, search, simulation of molecules, optimisation).
- Analogy: a classical bit is a light switch (on/off). A qubit is like a spinning coin — while spinning it is "both" heads and tails; when it lands (is measured) it becomes one.

### Qubits vs classical bits

```
Classical bit : always exactly 0 OR 1
Qubit         : can be 0, 1, or a SUPERPOSITION of both at once
                    state = alpha|0> + beta|1>,  |alpha|^2 + |beta|^2 = 1
```
- **Superposition** lets a qubit represent both possibilities simultaneously until it is measured.
- **Entanglement** links two or more qubits so that measuring one instantly tells you something about the other, no matter the distance between them.
- **Measurement** collapses the qubit to 0 (probability |α|²) or 1 (probability |β|²).
- Physical qubits can be **trapped ions, superconducting circuits or photons** (GfG). Base states: |0⟩ (spin-up) and |1⟩ (spin-down).

#### Worked example 1 — measurement probability
Qubit state = (1/√2)|0⟩ + (1/√2)|1⟩ (this is what a Hadamard gate makes from |0⟩).
P(0) = (1/√2)² = **0.5**, P(1) = **0.5**. Check: 0.5 + 0.5 = 1. ✔

Another: α = 0.6, β = 0.8 → P(0) = 0.36, P(1) = 0.64 → total 1. ✔

#### Worked example 2 — state space size
n qubits describe **2^n** amplitudes at once.
- 3 qubits → 2³ = 8 states; 10 qubits → 1024; 50 qubits → about 10^15 — more than classical simulation can easily track. This exponential growth is the source of quantum speed-up.

| Point | Classical bit | Qubit |
|---|---|---|
| Values | 0 or 1 | 0, 1 or superposition |
| n units represent | One of 2^n states at a time | All 2^n states in superposition |
| Physical form | Transistor voltage | Ion, superconducting loop, photon |
| Reading | Does not change the value | Measurement collapses the state |
| Copying | Easy | Impossible (no-cloning theorem — not from GfG) |
| Operating temperature | Room temperature | Near 0 K for most designs |
| Error rate | Very low | High — needs quantum error correction |

### Quantum gates (GfG)

Quantum gates do on qubits what AND/OR/XOR do on bits.

| Gate | Effect |
|---|---|
| **Hadamard (H)** | Puts a qubit into equal superposition (|0⟩ → 50/50) |
| **Pauli-X** | Quantum NOT: flips |0⟩ ↔ |1⟩ |
| **Pauli-Y** | Flip + phase rotation |
| **Pauli-Z** | Phase flip (|1⟩ → −|1⟩) |
| **CNOT** | 2-qubit gate: flips the target if the control is 1 — creates entanglement |

Quantum gates are **reversible** (unlike AND/OR) (not from GfG).

GfG also shows a small Python **PyQuil** program that simulates an **8-sided die**: apply H to 3 qubits, measure, and the 3 random bits give 0–7. The instructions it produces are in **QUIL (Quantum Instruction Language)** and run on a **QVM (Quantum Virtual Machine)**.

```
from pyquil import Program
from pyquil.gates import H
p = Program(H(0), H(1), H(2))   # 3 qubits in superposition
# measuring gives one of 8 outcomes, each with probability 1/8
```
- Line 3: three Hadamard gates → 2³ = 8 equally likely states.
- Output: a random number from 0 to 7 (like rolling an 8-sided die).
(Short sketch based on the GfG example.)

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

Layer details (GfG):

| Layer | Main jobs |
|---|---|
| 1. Host processor (top) | User interaction and network access; **compiles the quantum algorithm into quantum instructions**; stores them as digital 0/1; collects and processes results; high-bandwidth link to the control processor |
| 2. Control processor | Interface between classical host and quantum hardware; picks the gate operations / Hamiltonian sequence; converts instructions into **low-level analog control signals**; manages measurement |
| 3. Control & measurement | Turns analog signals into **microwave or infrared pulses**; applies them to qubits; amplifiers and detectors read qubit states back |
| 4. Quantum layer (bottom) | Physical qubits + quantum gates; very sensitive to **noise and heat** |

Data flow step by step:
1. User writes an algorithm on the host computer.
2. Host compiles it into quantum instructions.
3. Control processor turns them into control signals.
4. Control & measurement layer fires microwave/laser pulses at the qubits.
5. Qubits evolve through gates; then they are measured.
6. Results go back up to the host, which runs the algorithm many times and averages the answers (because results are probabilistic).

### Why qubits need extreme cold

Qubits are extremely sensitive to their environment — heat, vibration or stray signals disturb ("decohere") them. Most designs run the quantum layer at temperatures near **absolute zero** in a cryogenic chamber, while the host processor layer runs normally at room temperature.

- Room-temperature control: **20–25 °C (68–77 °F)** for the classical electronics (GfG).
- Cryogenic control: close to **0 K (−273.15 °C)** to reduce thermal noise and keep **quantum coherence** (GfG).
- **Decoherence** = the qubit loses its quantum state because of the environment — the biggest practical problem.

| Layer | What it is | Runs at |
|---|---|---|
| **Host processor** | an ordinary **classical computer** — compiles the program, submits the job, post-processes the results | room temperature |
| **Control processor** | turns the quantum circuit into a precise **pulse schedule** | room temperature |
| **Control and measurement electronics** | generates the **microwave/laser pulses** that act as gates, and reads the qubits afterwards | room temperature |
| **Quantum layer** | the **qubits** themselves | **near 0 K (≈15 millikelvin)** — colder than deep space |

**Note what the stack implies: a quantum computer is a co-processor, not a replacement.** A
classical machine drives it, and the quantum part runs only the small kernel of the problem
that benefits — then hands the measured results back.

**The three concepts behind the speed-up:**

- **Superposition** — a classical bit is 0 **or** 1; a **qubit can be in a combination of
  both**, so **n qubits represent 2ⁿ states at once**. 300 qubits exceed the number of atoms
  in the observable universe.
- **Entanglement** — two qubits can be correlated so that measuring one **instantly
  determines** the other, however far apart.
- **Measurement collapses** the superposition to a single classical value — which is why
  quantum algorithms must be designed so the *wanted* answer interferes constructively.

**Why near absolute zero:** qubits lose their quantum state through the slightest heat,
vibration or stray field — **decoherence** — and extreme cold is what keeps them coherent
long enough to compute. Error rates are still the limiting factor, hence **quantum error
correction** and the term **NISQ** (Noisy Intermediate-Scale Quantum) for today's machines.

**The two algorithms always named:** **Shor's**, which factors large integers in polynomial
time and would therefore **break RSA** (the reason **post-quantum cryptography** is being
standardised now), and **Grover's**, which searches an unsorted database in **O(√n)** instead
of O(n).
A quantum computer is really a classical computer with one very special, very cold co-processor bolted on for the parts that benefit from qubits.

### Famous algorithms (not from GfG)

| Algorithm | Problem | Speed-up |
|---|---|---|
| Shor's | Factoring large numbers (breaks RSA) | Exponential |
| Grover's | Searching an unsorted list of N items | Quadratic: about √N steps instead of N |

Worked example 3: searching 1,000,000 items — classical worst case 1,000,000 checks; Grover about √1,000,000 = **1,000** steps.

### Applications (GfG)

| Field | Use |
|---|---|
| Drug discovery | Molecular simulation, drug-design optimisation |
| Cybersecurity | Quantum key distribution, secure communication |
| Finance | Faster risk modelling and fraud detection |
| Logistics | Route optimisation, supply-chain and warehouse design |
| Manufacturing | Process optimisation, defect detection, predictive maintenance |

Industry milestones (GfG, as of 2023): IBM **Eagle 127 qubits (2021)**, IBM **433-qubit** chip (2022), IBM **Condor 1,121 qubits (Dec 2023)**. IBM aims for 1 million qubits by 2030; Google targets a 1M-qubit device by 2029. Companies active: IBM, Google, Microsoft, Amazon (AWS), Intel, Nvidia. (Time-changing — verify.)

### Advantages and challenges (GfG)

| Advantages | Challenges |
|---|---|
| Exponential speed-up for some problem classes | Decoherence from noise and heat |
| Explores many states at once (superposition) | Needs cryogenic cooling near 0 K |
| Correlations via entanglement | Complex quantum error correction |
| Better simulation of chemistry/physics | Limited number of qubits today |
| | Very high build and maintenance cost |

### Common exam traps & quick MCQ facts
- Basic unit of quantum information = **qubit**.
- Qubit state α|0⟩ + β|1⟩ with |α|² + |β|² = **1**.
- **Superposition** = both states at once; **entanglement** = linked qubits.
- **Hadamard gate** creates superposition; **CNOT** creates entanglement; **Pauli-X** = quantum NOT.
- n qubits → **2^n** states.
- Quantum layer runs near **0 K (−273.15 °C)**.
- Loss of quantum state = **decoherence**.
- Four layers: Host → Control processor → Control & measurement → Quantum.
- Shor's algorithm threatens **RSA**; Grover's gives √N search (not from GfG).
- IBM Condor = 1,121 qubits (Dec 2023) (verify for newer chips).

### How to answer the previous questions
No previous questions are listed for this topic yet. Likely patterns:
- **"What is a qubit? Bit vs qubit"** → comparison table + Worked example 1.
- **"Explain superposition and entanglement"** → two bullet definitions + coin analogy.
- **"Layered architecture of a quantum computer"** → four-layer table + data-flow steps.
- **"Why is a quantum computer cooled near absolute zero?"** → decoherence + cryogenic facts.
- **"Applications / limitations of quantum computing"** → applications table + challenges column.

*Source (GfG): Layered Architecture for Quantum Computing — https://www.geeksforgeeks.org/computer-organization-architecture/five-layered-architecture-of-quantum-computing/ ; Classical Computing vs Quantum Computing — https://www.geeksforgeeks.org/classical-computing-vs-quantum-computing/ ; Application of Quantum Computing — https://www.geeksforgeeks.org/artificial-intelligence/application-of-quantum-computing/ ; Introduction to quantum computing — https://www.geeksforgeeks.org/blogs/introduction-quantum-computing/*
